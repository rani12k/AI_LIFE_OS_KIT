const http = require('http'), fs = require('fs'), path = require('path'), { exec } = require('child_process');
const store = require('./adapters/storage'), ai = require('./adapters/ai'), gh = require('./adapters/github'), router = require('./adapters/router');
const PORT = 3456;
const getKey = () => process.env.GEMINI_API_KEY || store.readJson('SECRETS.json', {}).GEMINI_API_KEY || '';

function getSysCtx() {
  let ctx = "You are Rani's personal AI Life OS Orchestrator (0 ILS budget). CRITICAL: Always provide a comprehensive, detailed, well-structured response in Hebrew. Never reply with just a greeting.\n";
  ctx += 'If user shares a new fact/preference, append at end: <MEM>Fact in Hebrew</MEM>\n';
  ctx += 'If user asks to add a task, append at end: <UPDATE>{"type":"admin|life","domain":"מערכת|עבודה (01)|בריאות (02)|בית (03)|חיים (04)","title":"...","priority":"גבוהה|בינונית|נמוכה"}</UPDATE>\n';
  ctx += 'If user asks to register a new tool/provider, append at end: <PROVIDER>{"name":"...","category":"...","role":"...","status":"🟢 מחובר","adapter":"web-bridge"}</PROVIDER>\n\n';
  ctx += "--- USER_PROFILE ---\n" + store.readText('USER_PROFILE.json') + "\n--- SYSTEM_STATE ---\n" + store.readText('SYSTEM_STATE.md') + "\n--- USER_MEMORY ---\n" + store.readText('USER_MEMORY.md') + "\n";
  return ctx;
}

function saveResponse(taskText, toolUsed, tokens, ms, raw) {
  let clean = raw;
  const mMem = clean.match(/<MEM>([\s\S]*?)<\/MEM>/);
  if (mMem) { clean = clean.replace(/<MEM>[\s\S]*?<\/MEM>/, '').trim(); store.appendText('USER_MEMORY.md', `\n- [${new Date().toISOString().split('T')[0]}] ${mMem[1].trim()}`); }
  const mUpd = clean.match(/<UPDATE>([\s\S]*?)<\/UPDATE>/);
  if (mUpd) {
    clean = clean.replace(/<UPDATE>[\s\S]*?<\/UPDATE>/, '').trim();
    try {
      const u = JSON.parse(mUpd[1]), list = store.readJson('TASKS_DB.json', []), pfx = u.type === 'admin' ? 'SYS' : 'LIFE';
      const maxNum = list.filter(t => t.id.startsWith(pfx)).reduce((m, t) => Math.max(m, parseInt(t.id.split('-')[1]) || 0), 0);
      list.push({ id: `${pfx}-${String(maxNum + 1).padStart(3, '0')}`, type: u.type || 'life', domain: u.domain || 'חיים (04)', title: u.title || taskText, priority: u.priority || 'בינונית', date: new Date().toISOString().split('T')[0], status: 'ממתין', tool: toolUsed });
      store.writeJson('TASKS_DB.json', list);
    } catch {}
  }
  const mPrv = clean.match(/<PROVIDER>([\s\S]*?)<\/PROVIDER>/);
  if (mPrv) {
    clean = clean.replace(/<PROVIDER>[\s\S]*?<\/PROVIDER>/, '').trim();
    try {
      const p = JSON.parse(mPrv[1]), list = store.readJson('PROVIDERS.json', []);
      list.push({ id: `TOOL-${String(list.length + 1).padStart(2, '0')}`, name: p.name, category: p.category || '🌐 כלי חיצוני', role: p.role || '', cost: '0.00 ₪', status: p.status || '🟢 מחובר', adapter: p.adapter || 'web-bridge' });
      store.writeJson('PROVIDERS.json', list);
    } catch {}
  }
  const runs = store.readJson('RUN_LOG.json', []);
  const runEntry = { runId: `RUN-${String(runs.length + 1).padStart(3, '0')}`, timestamp: new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Jerusalem' }), task: taskText, tool: toolUsed, durationMs: ms, tokens, cost: 0, result: clean };
  runs.unshift(runEntry); store.writeJson('RUN_LOG.json', runs);
  return { clean, runEntry };
}

http.createServer((req, res) => {
  const u = new URL(req.url, `http://${req.headers.host}`);
  const jRes = (code, obj) => { res.writeHead(code, {'Content-Type':'application/json; charset=utf-8'}); res.end(JSON.stringify(obj)); };
  if (req.method === 'GET' && u.pathname === '/dashboard.js') return fs.readFile(path.join(__dirname, 'dashboard.js'), (e, d) => { res.writeHead(e?500:200, {'Content-Type':'application/javascript; charset=utf-8'}); res.end(e?'':d); });
  if (req.method === 'GET' && u.pathname === '/') return fs.readFile(path.join(__dirname, 'DASHBOARD.html'), (e, d) => { res.writeHead(e?500:200, {'Content-Type':'text/html; charset=utf-8'}); res.end(e?'Not found':d); });
  if (req.method === 'GET' && u.pathname === '/api/clipboard') return exec('powershell -NoProfile -Command "Get-Clipboard"', (_, out) => jRes(200, {text:(out||'').trim()}));
  if (req.method === 'GET' && u.pathname === '/api/runs') return jRes(200, store.readJson('RUN_LOG.json', []));
  if (req.method === 'GET' && (u.pathname === '/api/tasks' || u.pathname === '/api/board')) return jRes(200, store.readJson('TASKS_DB.json', []));
  if (req.method === 'POST' && u.pathname === '/api/providers') { let b = ''; req.on('data', c => b += c); req.on('end', () => { const p = JSON.parse(b), list = store.readJson('PROVIDERS.json', []); list.push({ id: 'TOOL-' + String(list.length + 1).padStart(2, '0'), name: p.name, category: p.category || '🌐 כלי חיצוני', role: p.role || '', cost: '0.00 ₪', status: p.status || '🟢 מחובר', adapter: p.adapter || 'web-bridge' }); store.writeJson('PROVIDERS.json', list); jRes(200, list); }); return; }
    if (req.method === 'POST' && u.pathname === '/api/providers/toggle') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const { id } = JSON.parse(b);
      const list = store.readJson('PROVIDERS.json', []).map(p => {
        if (p.id === id) p.status = (p.status && p.status.includes('מושבת')) ? '🟢 מחובר' : '⏸️ מושבת';
        return p;
      });
      store.writeJson('PROVIDERS.json', list); jRes(200, list);
    }); return;
  }
  if (req.method === 'POST' && u.pathname === '/api/providers/move') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const { index, dir } = JSON.parse(b), list = store.readJson('PROVIDERS.json', []);
      const target = index + (dir === 'up' ? -1 : 1);
      if (index >= 0 && target >= 0 && target < list.length) {
        [list[index], list[target]] = [list[target], list[index]];
        list.forEach((item, i) => item.priority = i + 1);
        store.writeJson('PROVIDERS.json', list);
      }
      jRes(200, list);
    }); return;
  }
  if (req.method === 'POST' && u.pathname === '/api/providers/disconnect') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const { id } = JSON.parse(b), list = store.readJson('PROVIDERS.json', []);
      const item = list.find(p => p.id === id);
      if (item) {
        const sec = store.readJson('SECRETS.json', {});
        const adp = (item.adapter || '').toLowerCase();
        const nm = (item.name || '').toLowerCase();
        if (adp.includes('gemini') || nm.includes('gemini')) delete sec.GEMINI_API_KEY;
        if (adp.includes('openai') || nm.includes('openai') || nm.includes('chatgpt')) delete sec.OPENAI_API_KEY;
        if (adp.includes('anthropic') || nm.includes('claude')) delete sec.ANTHROPIC_API_KEY;
        if (adp.includes('groq') || nm.includes('groq')) delete sec.GROQ_API_KEY;
        if (adp.includes('openrouter') || nm.includes('openrouter')) delete sec.OPENROUTER_API_KEY;
        if (nm.includes('github')) delete sec.GITHUB_TOKEN;
        store.writeJson('SECRETS.json', sec);
      }
      const updated = list.filter(p => p.id !== id);
      store.writeJson('PROVIDERS.json', updated); jRes(200, updated);
    }); return;
  }
  if (req.method === 'GET' && u.pathname === '/api/providers') return jRes(200, store.readJson('PROVIDERS.json', []));
  if (req.method === 'GET' && u.pathname === '/api/key') { const s = store.readJson('SECRETS.json', {}); const hasAny = !!(getKey() || s.OPENAI_API_KEY || s.ANTHROPIC_API_KEY || s.GROQ_API_KEY || s.OPENROUTER_API_KEY); return jRes(200, {hasKey: hasAny}); }
  if (req.method === 'POST' && u.pathname === '/api/tasks/toggle') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const { id } = JSON.parse(b), ord = ['ממתין', 'בביצוע', 'הושלם'];
      const list = store.readJson('TASKS_DB.json', []).map(t => { if (t.id === id) t.status = ord[(ord.indexOf(t.status) + 1) % ord.length]; return t; });
      store.writeJson('TASKS_DB.json', list); jRes(200, list);
    }); return;
  }
  if (req.method === 'POST' && (u.pathname === '/api/key' || u.pathname === '/api/validate-key')) {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const { apiKey = '' } = JSON.parse(b);
      if (u.pathname === '/api/key') { const { keyName = 'GEMINI_API_KEY', providerName, category, role, adapter } = JSON.parse(b); const sec = store.readJson('SECRETS.json', {}); if (apiKey) sec[keyName] = apiKey; store.writeJson('SECRETS.json', sec); if (providerName) { const list = store.readJson('PROVIDERS.json', []); const ex = list.find(x => x.name === providerName); if (ex) { ex.status = '🟢 מחובר'; } else { list.push({ id: 'TOOL-' + String(list.length + 1).padStart(2, '0'), name: providerName, category: category || '🧠 מודל AI', role: role || 'חיבור API מאומת', cost: '0.00 ₪', status: '🟢 מחובר', adapter: adapter || 'api-adapter' }); } store.writeJson('PROVIDERS.json', list); } if (keyName === 'GITHUB_TOKEN' && apiKey) { gh.syncRepoAndCICD(apiKey).then(url => jRes(200, {success:true, repoUrl:url})).catch(e => jRes(400, {success:false, error:e.message})); return; } return jRes(200, {success:true}); }
      ai.callGemini(apiKey, "hi", null, "lite", (_, e) => jRes(e?400:200, e?{success:false,error:e}:{success:true}));
    }); return;
  }
  if (req.method === 'POST' && (u.pathname === '/api/run' || u.pathname === '/api/task')) {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      try {
        const p = JSON.parse(b), task = p.task || p.prompt || '', t0 = Date.now();
        const providers = store.readJson('PROVIDERS.json', []);
        router.routeTask({ key: getKey(), task, sysCtx: getSysCtx(), providers }, (r, err) => {
          const ms = Date.now() - t0;
          if (err) { const { runEntry } = saveResponse(task, 'Router-Fallback', 0, ms, "❌ " + err); jRes(500, {success:false, run:runEntry, tool:'Router-Fallback', error:err}); }
          else { const { clean, runEntry } = saveResponse(task, r.model, r.tokens, ms, r.text); jRes(200, {success:true, run:runEntry, tool:r.model, cost:"0.00 ₪", result:clean, output:clean}); }
        });
      } catch (e) { jRes(400, {success:false, error:e.message}); }
    }); return;
  }
  res.writeHead(404); res.end('Not Found');
}).listen(PORT, '127.0.0.1', () => console.log(`[VERIFIED] Modular Orchestrator running on ${PORT}`));




