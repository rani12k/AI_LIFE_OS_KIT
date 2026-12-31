const webAgent = require('./web_agent');
const mcpTools = require('./mcp_tools');
const https = require('https');
const { spawn } = require('child_process');
const ai = require('./ai');
const store = require('./storage');
const fs = require('fs');
const path = require('path');

const providerStats = {}; 

function updateProviderStats(name, error, latencyMs = 0) {
  if (!providerStats[name]) providerStats[name] = { costTier: 4, latencyMs: 0, cooldownUntil: 0, consecutiveErrors: 0 };
  if (error) {
    providerStats[name].consecutiveErrors++;
    if (error.includes('429')) {
      const match = error.match(/Retry-After: (\d+)/);
      const seconds = match ? parseInt(match[1]) : 10;
      providerStats[name].cooldownUntil = Date.now() + (seconds * 1000);
    }
  } else {
  const startTime = Date.now();

    providerStats[name].consecutiveErrors = 0;
    providerStats[name].latencyMs = latencyMs;
  }
}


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

  const startTime = Date.now();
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
      const latency = Date.now() - startTime;
      try {
        const j = JSON.parse(d);
        if (res.statusCode === 429) {
          const retryAfter = res.headers['retry-after'] || 10;
          updateProviderStats(providerName, `429 Retry-After: ${retryAfter}`, latency);
          return cb(null, `429 Resource Exhausted, Retry-After: ${retryAfter}`);
        }
        const text = j.choices?.[0]?.message?.content;
        if (text) {
          updateProviderStats(providerName, null, latency);
          cb({ text: text.trim(), model: providerName, tokens: j.usage?.total_tokens || 0 }, null);
        } else {
          updateProviderStats(providerName, `Error: ${j.error?.message}`, latency);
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

// --- SMART ROUTER: Task Decomposition & Rolling Context & Auto-Fallback ---
function selectOptimalTier(task, intent, partsExtra) {
  const t = String(task || "");
  const isDevOrFix = ["code_dev", "architect", "qa"].includes(intent) || /קוד|פאץ|באג|תקן|בנה|הטמע|ממשק|ארכיטקט|חסימ|שער|אמת|ASSERT|NODE|ENGINE|UX-WF|BUG-/i.test(t);
  if (isDevOrFix || intent === "web_search" || (partsExtra && partsExtra.length > 0)) return "pro";
  if (intent === "product_manager" || intent === "deep_analysis" || t.length > 120 || /^[1-9]$|^(כן|לא|המשך|בטח|נכון)$/i.test(t.trim()) || /סכם|נתח|השווה|תכנן|משימ|דוח/i.test(t)) return "flash";
  return "lite";
}
function decomposeTask(task) {
  const t = (task || "").toLowerCase();
  if (/^#pm\b|backlog|roadmap|tasks_db/i.test(t)) return "product_manager";
  if (/^#arch\b|security/i.test(t)) return "architect";
  if (/^#qa\b|run_log|audit/i.test(t)) return "qa";
  if (/^#dev\b|bug-\d+|sys-\d+|stab-\d+|cline|script|server\.js/i.test(t)) return "code_dev";
  if (/weather|news|forecast|\u05de\u05d6\u05d2|\u05ea\u05d7\u05d6\u05d9\u05ea|\u05d7\u05d3\u05e9\u05d5\u05ea|\u05e9\u05e2\u05e8 \u05d4\u05d3\u05d5\u05dc\u05e8/iu.test(t)) return "web_search";
  return "general_chat";
}

function assembleRollingContext(task, sysCtx) {
  const intent = decomposeTask(task);
  const exactDateTime = new Date().toLocaleString('he-IL', { timeZone: 'Asia/Jerusalem', dateStyle: 'full', timeStyle: 'medium' });
  let recentMessagesStr = '';
  let summaryStr = '';

  if (intent === 'product_manager' && /#pm\b|product_bible|ai\s*life\s*os|דשבורד|מערכת/i.test(task)) {
    let productBible = '';
    let openTasksStr = '';
    let systemState = '';
    try {
      productBible = store.readText('PRODUCT_BIBLE.md').split('\n').slice(0, 45).join('\n');
      systemState = store.readText('SYSTEM_STATE.md').split('\n').slice(0, 25).join('\n');
      const allTasks = store.readJson('TASKS_DB.json', []);
      const allSys = allTasks.filter(t => String(t.id || '').startsWith('SYS-'));
      const openSys = allSys.filter(t => t.status !== 'הושלם' && t.status !== 'בוטלה');
      const recentDone = allSys.filter(t => t.status === 'הושלם').slice(0, 10);
      const sysRoadmap = 'סה"כ ' + allSys.length + ' משימות | פתוחות: ' + (openSys.map(t => t.id + ' (' + t.title.slice(0, 32) + ')').join(', ') || 'אין');
      openTasksStr = sysRoadmap || 'אין משימות מערכת רשומות';
    } catch {}
    return `--- CURRENT TIME & DATE (AUTHORITATIVE) ---\nזהות זמן נוכחית: ${exactDateTime}\nהנחיה קשיחה: Always rely strictly on this injected current date and time.\n\n--- INTENT: PRODUCT_MANAGER (#PM) ---\n\n### FULL SYSTEM ROADMAP (TASKS_DB.json - SSOT)\n${openTasksStr}\n\nענה בעברית קצרה ומדויקת על שאלת המשתמש. אם התבקשת לפתוח משימות, החזר רשימה ממוספרת ברורה.\n\n--- SYSTEM_CONTEXT ---\n${sysCtx || ''}`;
  }

  if (intent === 'architect') {
    let systemState = '';
    try { systemState = store.readText('SYSTEM_STATE.md'); } catch {}
    return `--- CURRENT TIME & DATE (AUTHORITATIVE) ---\nזהות זמן נוכחית: ${exactDateTime}\nהנחיה קשיחה: Always rely strictly on this injected current date and time.\n\n--- INTENT: ARCHITECT (#ARCH) ---\n\n### SYSTEM STATE\n${systemState}\n\n--- ARCHITECT & SECURITY SYSTEM PROMPT ---\nYou are the built-in Infrastructure Architect & Security expert (#ARCH) for AI Life OS. Evaluate system architecture, modularity, performance, and security rules (Zero-Knowledge Local-First Privacy, zero data leakage, secure secrets). Output precise architectural decisions and clean code patterns.\n\n--- SYSTEM_CONTEXT ---\n${sysCtx || ''}`;
  }

  if (intent === 'qa') {
    let systemState = '';
    let recentRuns = '';
    try {
      systemState = store.readText('SYSTEM_STATE.md');
      const runs = store.readJson('RUN_LOG.json', []).slice(-5);
      recentRuns = JSON.stringify(runs, null, 2);
    } catch {}
    return `--- CURRENT TIME & DATE (AUTHORITATIVE) ---\nזהות זמן נוכחית: ${exactDateTime}\nהנחיה קשיחה: Always rely strictly on this injected current date and time.\n\n--- INTENT: QA AUDIT (#QA) ---\n\n### SYSTEM STATE\n${systemState}\n\n### RECENT RUNS & LOGS (RUN_LOG.json)\n${recentRuns}\n\n--- QA & LOGS AUDIT SYSTEM PROMPT ---\nYou are the built-in QA & Logs Audit expert (#QA) for AI Life OS. Audit test results, run logs, errors, and system stability. Enforce evidence-based verification and strict bug reporting.\n\n--- SYSTEM_CONTEXT ---\n${sysCtx || ''}`;
  }

  if (intent === 'code_dev') {
    let systemState = '';
    try { systemState = store.readText('SYSTEM_STATE.md'); } catch {}
    return `--- CURRENT TIME & DATE (AUTHORITATIVE) ---\nזהות זמן נוכחית: ${exactDateTime}\nהנחיה קשיחה: Always rely strictly on this injected current date and time.\n\n--- INTENT: DEVELOPER (#DEV) ---\n\n### SYSTEM STATE\n${systemState}\n\n--- CLINE PROMPT ENGINEERING & DEV SYSTEM PROMPT ---\nYou are the built-in Cline Prompt Engineering & Development expert (#DEV) for AI Life OS. Write clean, complete, functional code without placeholders, adhering to existing code conventions and formatting rules.\n\n--- SYSTEM_CONTEXT ---\n${sysCtx || ''}`;
  }

  try {
    const history = store.readJson('CHAT_MEMORY.json', []);
    if (Array.isArray(history) && history.length) {
      const last4 = history.slice(-6);
      recentMessagesStr = last4.map(m => `${m.role || 'user'}: ${m.text || m.content || ''}`).join('\n');
    }
    const userMem = store.readText('USER_MEMORY.md');
    const systemState = store.readText('SYSTEM_STATE.md');
    summaryStr = `SYSTEM_STATE: ${systemState.slice(0, 800)}\nUSER_MEMORY: ${userMem.slice(0, 600)}`;
  } catch {}
  /* CLEAN_GENERAL_CHAT_CONTEXT_V1 */
  const cleanSys = /#pm|#arch|#qa|#dev|BUG-|SYS-|STAB-|קוד|פאץ/i.test(task) ? (sysCtx || "") : "אתה יועץ ועוזר אישי ברמה הגבוהה ביותר עבור רני. תן תשובות חכמות, מעמיקות, מדויקות ובעלות ערך מעשי גבוה בעברית טבעית וברורה. אם הוזרקו תוצאות חיפוש חיות (LIVE WEB SEARCH RESULTS) — חלץ מהן את הנתונים המדויקים והצג אותם בביטחון. לעולם אל תזכיר משימות פיתוח, באגים או קוד בשיחה רגילה.";
  return `--- CURRENT TIME & DATE ---\n${exactDateTime}\n\n--- RECENT CHAT ---\n${recentMessagesStr}\n\n--- INSTRUCTIONS ---\n${cleanSys}`;
}


// סורק תיקיית Google Drive מקומית ותיקיות משתמש באמצעות mcp_tools
function scanLocalDrive() {
  return mcpTools.os_files_and_apps();
}

// מנתב דינמי אוניברסלי עם פירוק משימה, הקשר מתגלגל וגיבוי אוטומטי (Smart Router)
function applyLifeOsPromptStyle(prompt) { return prompt; }
// helper to detect natural language requests for chip management
function detectChipAction(task) {
  const t = task.toLowerCase();
  if ((t.includes('הוסף') || t.includes('שמור')) && t.includes('קיצור')) {
    // Basic extraction
    const labelMatch = t.match(/קיצור\s+['"]?([^'"]+)['"]?/);
    const label = labelMatch ? labelMatch[1] : "חדש";
    return { action: 'add', label: label, prompt: task };
  }
  if ((t.includes('מחק') || t.includes('הסר')) && t.includes('קיצור')) {
     const labelMatch = t.match(/קיצור\s+['"]?([^'"]+)['"]?/);
     return { action: 'remove', label: labelMatch ? labelMatch[1] : "" };
  }
  return null;
}

async function routeTask({ key, task, sysCtx, providers, partsExtra = [] }, cb) {
  const secrets = store.readJson('SECRETS.json', {});
  const rawProviders = providers || store.readJson('PROVIDERS.json', []);
  // Injection for Quick Chips
  const chipAction = detectChipAction(task);
  if (chipAction) {
    // We modify the prompt to ask the AI to acknowledge and issue the XML tag, 
    // but the system already handles stripping it in server.js.
    // For now, let's just allow the AI to handle it by instructing it.
    enrichedSysCtx += `\n\n[INSTRUCTION]: The user is asking to ${chipAction.action === 'add' ? 'add a' : 'remove a'} quick chip shortcut with label "${chipAction.label}". Please respond normally and output the following XML exactly: <MANAGE_CHIP>{"action":"${chipAction.action}","label":"${chipAction.label}","prompt":"${chipAction.prompt || ''}"}</MANAGE_CHIP>`;
  }

  const intent = decomposeTask(task);
  let enrichedSysCtx = assembleRollingContext(task, sysCtx);
  // Sort providers based on costTier and health
  const sortedProviders = [...rawProviders].sort((a, b) => {
    const sA = providerStats[a.name] || { costTier: 4, latencyMs: 9999, cooldownUntil: 0, consecutiveErrors: 0 };
    const sB = providerStats[b.name] || { costTier: 4, latencyMs: 9999, cooldownUntil: 0, consecutiveErrors: 0 };
    
    // Cooldown check
    if (sA.cooldownUntil > Date.now()) return 1;
    if (sB.cooldownUntil > Date.now()) return -1;
    
    // Cost tier then latency
    return sA.costTier - sB.costTier || sA.latencyMs - sB.latencyMs;
  });


  let extraToolsContext = '';
  if (/דרייב|drive|קובץ|קבצים|תיקייה|file/i.test(task)) {
    const driveScan = scanLocalDrive();
    if (driveScan) extraToolsContext += '\n\n' + driveScan;
  }
  if (/סכם|קרא|פתח את קובץ|סכם לי את הקובץ/i.test(task)) {
    const fileName = task.replace(/סכם|קרא|פתח את קובץ|סכם לי את הקובץ|הקובץ/gi, '').trim();
    if (fileName) {
       const docContent = (typeof mcpTools.read_document_zero_knowledge === "function" ? mcpTools.read_document_zero_knowledge(fileName) : Promise.resolve(""));
       if (docContent) extraToolsContext += '\n\n' + docContent;
    }
  }

  if (/מזג אוויר|תחזית|חדשות|שער הדולר|weather|news/i.test(task)) {
    try {
      const liveSearch = await webAgent.askConsumerWeb('gemini', task);
      if (liveSearch) {
        extraToolsContext += `\n\n--- LIVE WEB SEARCH RESULTS (web_agent.js) ---\n${liveSearch}`;
      }
    } catch {}
  }
  /* REAL_WEB_GROUNDING_V2 */
  if (intent === "web_search") {
    try {
      const snippets = [];
      const ddgUrl = new URL("https://duckduckgo.com");
      ddgUrl.searchParams.set("q", task);
      const wRes = await fetch(ddgUrl.toString(), { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" }, signal: AbortSignal.timeout(4500) });
      const html = await wRes.text();
      for (const m of html.matchAll(/class="result__snippet"[^>]*>([\s\S]*?)<\/a>/gi)) {
        const clean = m[1].replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, "&").trim();
        if (clean) snippets.push(clean);
      }
      if (!snippets.length) {
        const wikiUrl = new URL("https://wikipedia.org");
        wikiUrl.searchParams.set("action", "query"); wikiUrl.searchParams.set("list", "search");
        wikiUrl.searchParams.set("srsearch", task); wikiUrl.searchParams.set("format", "json");
        const wk = await (await fetch(wikiUrl.toString(), { signal: AbortSignal.timeout(3500) })).json();
        for (const s of (wk?.query?.search || []).slice(0, 3)) {
          snippets.push(s.title + ": " + String(s.snippet || "").replace(/<[^>]+>/g, ""));
        }
      }
      if (snippets.length) {
        extraToolsContext += "\n\n--- LIVE WEB SEARCH RESULTS (CURRENT) ---\n" + snippets.slice(0, 5).map((s, i) => (i + 1) + ". " + s).join("\n") + "\nהנחיה: השתמש בנתונים החיים שלמעלה כדי לענות תשובה מדויקת, מלאה ומיידית בעברית.";
      }
    } catch (_) {}
  }
  if (extraToolsContext) {
    enrichedSysCtx += extraToolsContext;
  }

  const isCloudEnv = (process.platform !== 'win32' || Boolean(process.env.RENDER));
  const localOnlyAdapters = new Set(['web-agent', 'ollama-local', 'local-drive', 'local-ide']);
  const activeProviders = rawProviders.filter(p => {
    if (!p.status || !p.status.includes('מחובר')) return false;
    const ad = (p.adapter || '').toLowerCase();
    if (isCloudEnv && localOnlyAdapters.has(ad)) return false;
    return true;
  }).sort((a, b) => {
    const adA = (a.adapter || '').toLowerCase();
    const adB = (b.adapter || '').toLowerCase();
    if (partsExtra && partsExtra.length) {
      if (adA === 'gemini-api') return -1;
      if (adB === 'gemini-api') return 1;
      if (adA === 'web-agent') return 1;
      if (adB === 'web-agent') return -1;
    }
    if (intent === 'web_search') {
      if (adA === 'web-agent') return -1;
      if (adB === 'web-agent') return 1;
    } else if (intent === 'code_dev') {
      if (adA.includes('gemini') || adA.includes('groq')) return -1;
      if (adB.includes('gemini') || adB.includes('groq')) return 1;
    }
    if (adA === 'gemini-api' && adB !== 'gemini-api') return -1;
    if (adB === 'gemini-api' && adA !== 'gemini-api') return 1;
    return 0;
  });

  const errors = [];

  for (const p of activeProviders) {
    const adapter = (p.adapter || '').toLowerCase();
    const name = p.name || '';

    // 0. מוצר צרכני ברקע (Gemini Web / ChatGPT Web - חיפוש חי ומכסה צרכנית מלאה)
    if (adapter === 'web-agent' && !(partsExtra && partsExtra.length)) {
      try {
        const target = /chatgpt|gpt/i.test(name) ? 'chatgpt' : 'gemini';
        const fullPrompt = (enrichedSysCtx && enrichedSysCtx.length > 180) ? `${enrichedSysCtx}\n\n--- שאלת המשתמש ---\n${task}` : task;
        const text = await webAgent.askConsumerWeb(target, fullPrompt);
        if (text) return cb({ text, model: name, tokens: 0 }, null);
      } catch (e) {
        errors.push(`${name}: ${e.message}`);
      }
      continue;
    }
    // 1. Google AI (Gemini API)
    if (adapter === 'gemini-api' || /gemini/i.test(name) && adapter !== 'cli-runner') {
      const stats = providerStats[name];
      if (stats && stats.cooldownUntil > Date.now()) continue;

      const gemKey = process.env.GEMINI_API_KEY || secrets.GEMINI_API_KEY || key;
      if (!gemKey) continue;
      
      const startTime = Date.now();
      const pref = selectOptimalTier(task, intent, partsExtra);
      const res = await new Promise(r => ai.callGemini(gemKey, task, enrichedSysCtx, pref, (ok, err) => r({ ok, err }), false, partsExtra));
      
      const latency = Date.now() - startTime;
      if (res.ok) {
        updateProviderStats(name, null, latency);
        return cb(res.ok, null);
      }
      
      if (res.err && res.err.includes('429')) {
        updateProviderStats(name, `429 Retry-After: 10`, latency);
      } else {
        updateProviderStats(name, res.err, latency);
      }
      errors.push(`${name}: ${res.err}`);
    }
    // 2. OpenAI (ChatGPT API)
    else if (adapter === 'openai-api' || (/openai|chatgpt/i.test(name) && adapter !== 'web-bridge')) {
      const oaiKey = process.env.OPENAI_API_KEY || secrets.OPENAI_API_KEY;
      if (!oaiKey) continue;
      const res = await new Promise(r => callOpenAICompatible({
        hostname: 'https://openai.com',
        path: '/v1/chat/completions',
        apiKey: oaiKey,
        model: 'gpt-4o-mini',
        task,
        sysCtx: enrichedSysCtx,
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
        model: 'claude-3-5-sonnet-latest',
        task,
        sysCtx: enrichedSysCtx,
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
        sysCtx: enrichedSysCtx,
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
        sysCtx: enrichedSysCtx,
        providerName: name
      }, (ok, err) => r({ ok, err })));
      if (res.ok) return cb(res.ok, null);
      errors.push(`${name}: ${res.err}`);
    }

    // 6. Google Gemini CLI (מקומי ברקע)
    else if (adapter === 'cli-runner') {
      const cliRes = await callGeminiCliHeadless(task, enrichedSysCtx, name);
      if (cliRes) return cb(cliRes, null);
      errors.push(`${name}: CLI unavailable`);
    }
  }

  // Auto-Fallback to default Gemini key if all else fails
  const defaultKey = process.env.GEMINI_API_KEY || secrets.GEMINI_API_KEY || key;
  if (defaultKey) {
    const fallbackPref = selectOptimalTier(task, intent, partsExtra) === 'lite' ? 'lite' : 'flash';
    const fallbackRes = await new Promise(r => ai.callGemini(defaultKey, task, enrichedSysCtx, fallbackPref, (ok, err) => r({ ok, err }), false, partsExtra));
    if (fallbackRes.ok) return cb(fallbackRes.ok, null);
    if (fallbackRes.err) errors.push(`Default Gemini Fallback: ${fallbackRes.err}`);
  }

  const msg = errors.length
    ? `כל כלי ה-AI המחוברים נכשלו או הגיעו למגבלת מכסה (${errors.join(' | ')}). ניתן לחבר כלי נוסף דרך האשף (#wizard).`
    : 'לא נמצא כלי AI פעיל עם מפתח תקף. לחץ על "➕ חבר כלי חדש" לחיבור ספק AI.';
  return cb(null, msg);
}

module.exports = { routeTask, decomposeTask, assembleRollingContext, selectOptimalTier };










