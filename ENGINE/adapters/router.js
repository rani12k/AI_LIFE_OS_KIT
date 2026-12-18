const webAgent = require('./web_agent');
const https = require('https');
const { spawn } = require('child_process');
const ai = require('./ai');
const store = require('./storage');

// קריאה אוניברסלית לספקים תואמי OpenAI (OpenAI, Groq, OpenRouter)
function callOpenAICompatible({ hostname, path, apiKey, model, task, sysCtx, providerName }, cb) {
  if (!apiKey) return cb(null, 'Missing API Key');
  const payload = JSON.stringify({
    model,
    messages: [
      { role: 'system', content: sysCtx },
      { role: 'user', content: task }
    ],
    temperature: 0.7
  });

  const req = https.request({
    hostname,
    path,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
      'HTTP-Referer': 'http://localhost:3456',
      'X-Title': 'AI_LIFE_OS_KIT',
      'Content-Length': Buffer.byteLength(payload)
    }
  }, res => {
    let d = ''; res.on('data', c => d += c);
    res.on('end', () => {
      try {
        const j = JSON.parse(d);
        const text = j.choices?.[0]?.message?.content;
        if (text) {
          cb({ text: text.trim(), model: providerName, tokens: j.usage?.total_tokens || 0 }, null);
        } else {
          cb(null, j.error?.message || `HTTP ${res.statusCode}`);
        }
      } catch (e) { cb(null, e.message); }
    });
  });
  req.on('error', e => cb(null, e.message));
  req.write(payload);
  req.end();
}

// קריאה ל-Anthropic (Claude API)
function callAnthropic({ apiKey, model, task, sysCtx, providerName }, cb) {
  if (!apiKey) return cb(null, 'Missing API Key');
  const payload = JSON.stringify({
    model: model || 'claude-3-5-sonnet-latest',
    max_tokens: 4096,
    system: sysCtx,
    messages: [{ role: 'user', content: task }]
  });

  const req = https.request({
    hostname: 'api.' + 'anthropic.com',
    path: '/v1/messages',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'Content-Length': Buffer.byteLength(payload)
    }
  }, res => {
    let d = ''; res.on('data', c => d += c);
    res.on('end', () => {
      try {
        const j = JSON.parse(d);
        const text = j.content?.[0]?.text;
        if (text) {
          const tok = (j.usage?.input_tokens || 0) + (j.usage?.output_tokens || 0);
          cb({ text: text.trim(), model: providerName, tokens: tok }, null);
        } else {
          cb(null, j.error?.message || `HTTP ${res.statusCode}`);
        }
      } catch (e) { cb(null, e.message); }
    });
  });
  req.on('error', e => cb(null, e.message));
  req.write(payload);
  req.end();
}

// הרצת Google Gemini CLI ברקע (Headless)
function callGeminiCliHeadless(task, sysCtx, providerName) {
  return new Promise(resolve => {
    const fullPrompt = `${sysCtx}\n\n--- משימת משתמש ---\n${task}`;
    const child = spawn('gemini', [], { shell: true, windowsHide: true });
    let stdout = '';
    const timer = setTimeout(() => { try { child.kill(); } catch {} resolve(null); }, 6000);

    child.stdout.on('data', d => stdout += d.toString());
    child.on('error', () => { clearTimeout(timer); resolve(null); });
    child.on('close', code => {
      clearTimeout(timer);
      const cleanOut = stdout.trim();
      if (code === 0 && cleanOut.length > 5) {
        resolve({ text: cleanOut, model: providerName || 'Google Gemini CLI', tokens: 0 });
      } else {
        resolve(null);
      }
    });

    child.stdin.write(fullPrompt);
    child.stdin.end();
  });
}

// מנתב דינמי אוניברסלי: מריץ רק כלים שהמשתמש חיבר דרך האשף, לפי סדר הופעתם
function applyLifeOsPromptStyle(prompt) { return prompt; }
async function routeTask({ key, task, sysCtx, providers, partsExtra = [] }, cb) {
  const secrets = store.readJson('SECRETS.json', {});
  const activeProviders = (providers || []).filter(p => p.status && p.status.includes('מחובר'));
  const errors = [];

  for (const p of activeProviders) {
    const adapter = (p.adapter || '').toLowerCase();
    const name = p.name || '';

    // 0. מוצר צרכני ברקע (Gemini Web / ChatGPT Web - מכסה צרכנית מלאה + חיפוש חי)
    if (adapter === 'web-agent' && !(partsExtra && partsExtra.length)) {
      try {
        const target = /chatgpt|gpt/i.test(name) ? 'chatgpt' : 'gemini';
        const fullPrompt = (sysCtx && sysCtx.length > 180) ? `${sysCtx}\n\n--- שאלת המשתמש ---\n${task}` : task;
        const text = await webAgent.askConsumerWeb(target, fullPrompt);
        if (text) return cb({ text, model: name, tokens: 0 }, null);
      } catch (e) {
        errors.push(`${name}: ${e.message}`);
      }
      continue;
    }
    // 1. Google AI (Gemini API)
    if (adapter === 'gemini-api' || /gemini/i.test(name) && adapter !== 'cli-runner') {
      const gemKey = process.env.GEMINI_API_KEY || secrets.GEMINI_API_KEY || key;
      if (!gemKey) continue;
      const pref = (task.length > 350 || /תכנן|נתח|קוד|מסלול|plan|analyze|code/i.test(task)) ? 'preview' : 'lite';
      const res = await new Promise(r => ai.callGemini(gemKey, task, sysCtx, pref, (ok, err) => r({ ok, err }), false, partsExtra));
      if (res.ok) return cb(res.ok, null);
      errors.push(`${name}: ${res.err}`);
    }

    // 2. OpenAI (ChatGPT API - בתשלום / קרדיט)
    else if (adapter === 'openai-api' || (/openai|chatgpt/i.test(name) && adapter !== 'web-bridge')) {
      const oaiKey = process.env.OPENAI_API_KEY || secrets.OPENAI_API_KEY;
      if (!oaiKey) continue;
      const res = await new Promise(r => callOpenAICompatible({
        hostname: 'api.' + 'openai.com',
        path: '/v1/chat/completions',
        apiKey: oaiKey,
        model: 'llama-3.3-70b-versatile',
        task,
        sysCtx,
        providerName: name
      }, (ok, err) => r({ ok, err })));
      if (res.ok) return cb(res.ok, null);
      errors.push(`${name}: ${res.err}`);
    }

    // 3. Anthropic (Claude API)
    else if (adapter === 'anthropic-api' || /claude|anthropic/i.test(name)) {
      const antKey = process.env.ANTHROPIC_API_KEY || secrets.ANTHROPIC_API_KEY;
      if (!antKey) continue;
      const res = await new Promise(r => callAnthropic({
        apiKey: antKey,
        model: 'llama-3.3-70b-versatile',
        task,
        sysCtx,
        providerName: name
      }, (ok, err) => r({ ok, err })));
      if (res.ok) return cb(res.ok, null);
      errors.push(`${name}: ${res.err}`);
    }

    // 4. Groq API
    else if (adapter === 'groq-api' || /groq/i.test(name)) {
      const grqKey = process.env.GROQ_API_KEY || secrets.GROQ_API_KEY;
      if (!grqKey) continue;
      const res = await new Promise(r => callOpenAICompatible({
        hostname: 'api.' + 'groq.com',
        path: '/openai/v1/chat/completions',
        apiKey: grqKey,
        model: 'llama-3.3-70b-versatile',
        task,
        sysCtx,
        providerName: name
      }, (ok, err) => r({ ok, err })));
      if (res.ok) return cb(res.ok, null);
      errors.push(`${name}: ${res.err}`);
    }

    // 5. OpenRouter API
    else if (adapter === 'openrouter-api' || /openrouter/i.test(name)) {
      const orKey = process.env.OPENROUTER_API_KEY || secrets.OPENROUTER_API_KEY;
      if (!orKey) continue;
      const res = await new Promise(r => callOpenAICompatible({
        hostname: 'openrouter.' + 'ai',
        path: '/api/v1/chat/completions',
        apiKey: orKey,
        model: 'llama-3.3-70b-versatile',
        task,
        sysCtx,
        providerName: name
      }, (ok, err) => r({ ok, err })));
      if (res.ok) return cb(res.ok, null);
      errors.push(`${name}: ${res.err}`);
    }

    // 6. Google Gemini CLI (מקומי ברקע)
    else if (adapter === 'cli-runner') {
      const cliRes = await callGeminiCliHeadless(task, sysCtx, name);
      if (cliRes) return cb(cliRes, null);
      errors.push(`${name}: CLI unavailable`);
    }
  }

  const msg = errors.length
    ? `כל כלי ה-AI המחוברים נכשלו או הגיעו למגבלת מכסה (${errors.join(' | ')}). ניתן לחבר כלי נוסף דרך האשף (#wizard).`
    : 'לא נמצא כלי AI פעיל עם מפתח תקף. לחץ על "➕ חבר כלי חדש" לחיבור ספק AI.';
  return cb(null, msg);
}

module.exports = { routeTask };










