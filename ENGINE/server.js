const { saveChatArchive, searchArchive, startRemoteTunnel } = require('./modules/archive_and_tunnel');
const { getRelevantContexts, upsertTopicMemory } = require('./dev_memory');
const http = require('http'), fs = require('fs'), path = require('path'), { exec, spawn } = require('child_process');
const store = require('./adapters/storage'), ai = require('./adapters/ai'), gh = require('./adapters/github'), router = require('./adapters/router'), webAgent = require('./adapters/web_agent'), backup = require('./adapters/backup');
const PORT = 3456;
const getKey = () => process.env.GEMINI_API_KEY || store.readJson('SECRETS.json', {}).GEMINI_API_KEY || '';

backup.createBackup();

const ROOT_DIR = path.resolve(__dirname, '..');
function getSysCtx(task = '') {
  const assistantPersona = "אתה עוזר אישי ביצועי (Executive Assistant) חד, חם, טבעי ותכליתי לחלוטין בעברית. ענה ישירות, בקצרה ובחמימות לעניין, ללא הסברים רובוטיים, ללא התנצלויות וללא אזכור של קבצי מערכת או הגבלות טכניות.\n\n";
  if (!/life\s*os|מפתח|דשבורד|סוכן|ארכיון|קוד|קובץ|צור|בנה|עדכן|מערכת|משימה|זיכרון|תזכור|פרויקט|סקריפט|code|file|create|build|update|task|system|script/i.test(task)) {
    return assistantPersona + "ענה בפסקה טבעית, ברורה וקריאה בעברית מלאה (תרגם מידות ומונחים לעברית, ללא מילים באנגלית וללא פלט גולמי). אל תשאל שאלות הבהרה ואל תכתוב הקדמות.\n\nסיים תמיד את תשובתך בבדיוק 3 הצעות המשך קצרות ורלוונטיות להקשר בעברית תחת הכותרת המדויקת:\n### 💡 הצעות המשך\n* <הצעה 1>\n* <הצעה 2>\n* <הצעה 3>";
  }
  return assistantPersona + "You are Rani's Executive Assistant. Answer directly in Hebrew.\nSave memory: <MEM>fact</MEM>\nAdd task: <UPDATE>{\"type\":\"admin|life\",\"domain\":\"מערכת|חיים (04)\",\"title\":\"...\",\"priority\":\"בינונית\"}</UPDATE>\nWrite file: <WRITE_FILE path=\"rel/path\">CONTENT</WRITE_FILE>\n\n--- SYSTEM_STATE ---\n" + store.readText('SYSTEM_STATE.md') + "\n--- USER_MEMORY ---\n" + store.readText('USER_MEMORY.md') + "\nAlways end your response with exactly 3 short, context-specific follow-up prompts in Hebrew under the exact heading:\n### \uD83D\uDCA1 \u05d4\u05e6\u05e2\u05d5\u05ea \u05d4\u05de\u05e9\u05da\n* <suggestion 1>\n* <suggestion 2>\n* <suggestion 3>";
}

function saveResponse(taskText, toolUsed, tokens, ms, raw) {
  let clean = raw;
  const mMem = clean.match(/<MEM>([\s\S]*?)<\/MEM>/);
  if (mMem) { clean = clean.replace(/<MEM>[\s\S]*?<\/MEM>/, '').trim(); store.appendText('USER_MEMORY.md', `\n- [${new Date().toISOString().split('T')[0]}] ${mMem[1].trim()}`); }
  const mUpd = clean.match(/<UPDATE>([\s\S]*?)<\/UPDATE>/);
  if (mUpd) { clean = clean.replace(/<UPDATE>[\s\S]*?<\/UPDATE>/, '').trim(); try { const u = JSON.parse(mUpd[1]), list = store.readJson('TASKS_DB.json', []), pfx = u.type === 'admin' ? 'SYS' : 'LIFE'; const maxNum = list.filter(t => t.id.startsWith(pfx)).reduce((m, t) => Math.max(m, parseInt(t.id.split('-')[1]) || 0), 0); list.push({ id: `${pfx}-${String(maxNum + 1).padStart(3, '0')}`, type: u.type || 'life', domain: u.domain || 'חיים (04)', title: u.title || taskText, priority: u.priority || 'בינונית', date: new Date().toISOString().split('T')[0], status: 'ממתין', tool: toolUsed }); store.writeJson('TASKS_DB.json', list); } catch {} }
  const mQueue = clean.match(/<QUEUE_TASK>([\s\S]*?)<\/QUEUE_TASK>/);
  if (mQueue) {
    clean = clean.replace(/<QUEUE_TASK>[\s\S]*?<\/QUEUE_TASK>/, '').trim();
    try {
      const q = JSON.parse(mQueue[1]);
      const list = store.readJson('TASKS_DB.json', []);
      const pfx = 'SYS';
      const maxNum = list.filter(t => t.id.startsWith(pfx)).reduce((m, t) => Math.max(m, parseInt(t.id.split('-')[1]) || 0), 0);
      const newId = `${pfx}-${String(maxNum + 1).padStart(3, '0')}`;
      list.unshift({
        id: newId,
        type: 'admin',
        domain: 'מערכת',
        title: q.title || taskText,
        priority: q.priority || 'גבוהה',
        date: new Date().toISOString().split('T')[0],
        createdAt: new Date().toISOString().split('T')[0],
        completedAt: '',
        status: 'ממתין',
        tool: toolUsed,
        prompt: q.prompt || ''
      });
      store.writeJson('TASKS_DB.json', list);
    } catch (e) {}
  }

  let triggerWizard = null;
  const mWizard = clean.match(/<TRIGGER_WIZARD>(.*?)<\/TRIGGER_WIZARD>/);
  if (mWizard) {
    clean = clean.replace(/<TRIGGER_WIZARD>.*?<\/TRIGGER_WIZARD>/g, '').trim();
    triggerWizard = mWizard[1];
  }

  for (const m of [...clean.matchAll(/<WRITE_FILE\s+path="([^"]+)">([\s\S]*?)<\/WRITE_FILE>/g)]) {
    const rel = m[1].replace(/^[/\\]+/, ''), full = path.resolve(ROOT_DIR, rel);
    if (full.startsWith(ROOT_DIR) && !rel.includes('SECRETS')) { fs.mkdirSync(path.dirname(full), { recursive: true }); fs.writeFileSync(full, m[2].trim(), 'utf8'); clean = clean.replace(m[0], `\n✅ **נשמר קובץ:** \`${rel}\`\n`); }
  }
  const runs = store.readJson('RUN_LOG.json', []);
  const runEntry = { runId: `RUN-${String(runs.length + 1).padStart(3, '0')}`, timestamp: new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Jerusalem' }), task: taskText, tool: toolUsed, durationMs: ms, tokens, cost: 0, result: clean };
  runs.unshift(runEntry); store.writeJson('RUN_LOG.json', runs);
  return { clean, runEntry, triggerWizard };
}

function processResponse(taskText, toolUsed, tokens, ms, raw) {
    return saveResponse(taskText, toolUsed, tokens, ms, raw);
}

http.createServer((req, res) => {
  const cleanUrl = (req.url || '').split('?')[0];

  // --- Quick Chip API Endpoints ---
  if (req.method === 'GET' && cleanUrl === '/api/chips') {
    const chips = store.readJson('USER_CHIPS.json', []);
    res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
    res.end(JSON.stringify(chips));
    return;
  }
  if (req.method === 'POST' && cleanUrl === '/api/chips') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      try {
        const { action, label, prompt } = JSON.parse(b);
        let chips = store.readJson('USER_CHIPS.json', []);
        if (action === 'add') {
          if (!chips.find(c => c.label === label)) chips.push({ label, prompt });
        } else if (action === 'remove') {
          chips = chips.filter(c => c.label !== label);
        }
        store.writeJson('USER_CHIPS.json', chips);
        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({ok: true, refreshChips: true}));
      } catch (e) { res.writeHead(500); res.end(JSON.stringify({error: e.message})); }
    });
    return;
  }

  if (req.method === 'POST' && cleanUrl === '/api/restart') {
    res.writeHead(200, {'Content-Type':'application/json'});
    res.end(JSON.stringify({ok:true}));
    setTimeout(() => {
      spawn('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-File', path.join(ROOT_DIR, 'START_LIFE_OS.ps1')], {
        detached: true,
        shell: true,
        windowsHide: true,
        stdio: 'ignore'
      }).unref();
      process.exit(0);
    }, 500);
    return;
  }
  if (req.method === 'GET' && cleanUrl === '/api/autopilot-log') { const lp = path.join(__dirname, 'autopilot.log'); const txt = fs.existsSync(lp) ? fs.readFileSync(lp, 'utf8').split(/\r?\n/).slice(-12).join('\n') : 'הטייס האוטומטי פעיל וממתין לפקודות.'; res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'}); res.end(JSON.stringify({log: txt})); return; }
  if (req.method === 'GET' && cleanUrl === '/api/memory-topics') {
    const dm = require('./dev_memory');
    res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
    res.end(JSON.stringify({ dev: dm.loadTopics('dev'), chat: dm.loadTopics('chat') }));
    return;
  }
  if (req.method === 'POST' && cleanUrl === '/api/memory-topics/status') { let rb = ''; req.on('data', c => rb += c); req.on('end', () => { try { const { ns = 'dev', index = -1, status = 'ארכיון' } = JSON.parse(rb || '{}'); const fp = path.join(ROOT_DIR, ns === 'chat' ? 'CHAT_MEMORY.json' : 'DEV_MEMORY.json'); if (fs.existsSync(fp)) { const arr = JSON.parse(fs.readFileSync(fp, 'utf8')); if (arr[index]) { arr[index].status = status; fs.writeFileSync(fp, JSON.stringify(arr, null, 2), 'utf8'); } } res.writeHead(200, {'Content-Type':'application/json'}); res.end(JSON.stringify({ok:true})); } catch (e) { res.writeHead(500, {'Content-Type':'application/json'}); res.end(JSON.stringify({error:e.message})); } }); return; }
  if (req.method === 'POST' && cleanUrl === '/api/memory-topics/delete') {
    let rb = ''; req.on('data', c => rb += c);
    req.on('end', () => {
      try {
        const { ns = 'dev', index = -1 } = JSON.parse(rb || '{}');
        const fp = path.join(ROOT_DIR, ns === 'chat' ? 'CHAT_MEMORY.json' : 'DEV_MEMORY.json');
        if (fs.existsSync(fp)) {
          const arr = JSON.parse(fs.readFileSync(fp, 'utf8'));
          if (index >= 0 && index < arr.length) { arr.splice(index, 1); fs.writeFileSync(fp, JSON.stringify(arr, null, 2), 'utf8'); }
        }
        res.writeHead(200, {'Content-Type':'application/json'}); res.end(JSON.stringify({ok:true}));
      } catch (e) { res.writeHead(500, {'Content-Type':'application/json'}); res.end(JSON.stringify({error:e.message})); }
    });
    return;
  }
  if (req.method === 'GET' && cleanUrl === '/api/exec-warning') { const wp = path.join(__dirname, '_TMP', 'last_warning.txt'); const w = fs.existsSync(wp) ? fs.readFileSync(wp, 'utf8') : ''; res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'}); res.end(JSON.stringify({warning: w})); return; }
  if (req.method === 'POST' && cleanUrl === '/api/exec-warning/clear') { const wp = path.join(__dirname, '_TMP', 'last_warning.txt'); if (fs.existsSync(wp)) fs.unlinkSync(wp); res.writeHead(200, {'Content-Type':'application/json'}); res.end(JSON.stringify({ok:true})); return; }
    if (req.method === 'GET' && cleanUrl === '/api/archive-search') { const q = (new URL(req.url, 'http://localhost')).searchParams.get('q') || ''; res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'}); res.end(JSON.stringify(searchArchive(q))); return; }
  if (req.method === 'GET' && cleanUrl === '/api/vault-data') {
    res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
    res.end(JSON.stringify({
      entities: store.readJson('ENTITY_REGISTRY.json', []),
      engagements: store.readJson('ENGAGEMENTS_ARCHIVE.json', []),
      lineage: store.readJson('DATA_LINEAGE_LEDGER.json', []),
      contracts: store.readJson('LEGAL_CONTRACTS.json', []),
      auditLog: store.readJson('REGULATORY_AUDIT_LOG.json', [])
    }));
    return;
  }
  if (req.method === 'GET' && cleanUrl === '/api/org-structure') {
    res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
    res.end(JSON.stringify({
      orgs: store.readJson('ORGS_DB.json', []),
      teams: store.readJson('TEAMS_DB.json', []),
      roles: store.readJson('TEAM_ROLES.json', []),
      assignments: store.readJson('STAFF_ASSIGNMENTS.json', [])
    }));
    return;
  }
  if (req.method === 'POST' && cleanUrl === '/api/vault/revoke') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      try {
        const { itemId, entityId } = JSON.parse(b);
        let lineage = store.readJson('DATA_LINEAGE_LEDGER.json', []);
        lineage = lineage.map(item => {
          if (item.itemId === itemId || item.id === itemId) {
            item.futureAllowedExposure = (item.futureAllowedExposure || []).filter(e => e !== entityId);
            item.revokedAt = new Date().toISOString();
          }
          return item;
        });
        store.writeJson('DATA_LINEAGE_LEDGER.json', lineage);
        res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
        res.end(JSON.stringify({ok: true, lineage}));
      } catch (e) {
        res.writeHead(500, {'Content-Type': 'application/json; charset=utf-8'});
        res.end(JSON.stringify({error: e.message}));
      }
    });
    return;
  }
  if (req.method === 'POST' && cleanUrl === '/api/remote-tunnel') { startRemoteTunnel(); res.writeHead(200, {'Content-Type':'application/json'}); res.end(JSON.stringify({ok:true})); return; }
  if (req.method === 'POST' && cleanUrl === '/api/dev-task') {
    let rawBody = '';
    req.on('data', chunk => { rawBody += chunk; });
    req.on('end', async () => {
      try {
        const d = JSON.parse(rawBody || '{}');
        const { runAutonomousDevTask } = require('./dev_agent');
        const out = await runAutonomousDevTask(d.prompt || '', (fullP, partsExtra) => new Promise((resolve, reject) => {
          const aiMod = require('./adapters/ai');
          const storageMod = require('./adapters/storage');
          const sec = storageMod.readJson ? storageMod.readJson('SECRETS.json', {}) : {};
          const key = sec.GEMINI_API_KEY || process.env.GEMINI_API_KEY;
          if (!key) return reject(new Error('Missing GEMINI_API_KEY'));
          aiMod.callGemini(key, fullP, null, 'preview', (r, e) => e ? reject(new Error(String(e))) : resolve(r?.text || ''), false, partsExtra || []);
        }), d.attachments || [], d.history || []);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ success: true, ...out }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
    });
    return;
  }


  const u = new URL(req.url, `http://${req.headers.host}`);
  const jRes = (code, obj) => { res.writeHead(code, {'Content-Type':'application/json; charset=utf-8'}); res.end(JSON.stringify(obj)); };
  if (req.method === 'GET' && u.pathname === '/dashboard.js') return fs.readFile(path.join(__dirname, 'dashboard.js'), (e, d) => { res.writeHead(e?500:200, {'Content-Type':'application/javascript; charset=utf-8'}); res.end(e?'':d); });
  if (req.method === 'GET' && u.pathname === '/') return fs.readFile(path.join(__dirname, 'DASHBOARD.html'), (e, d) => { res.writeHead(e?500:200, {'Content-Type':'text/html; charset=utf-8'}); res.end(e?'Not found':d); });
  if (req.method === 'GET' && u.pathname === '/api/clipboard') return exec('powershell -NoProfile -Command "Get-Clipboard"', (_, out) => jRes(200, {text:(out||'').trim()}));
  if (req.method === 'GET' && u.pathname === '/api/runs') return jRes(200, store.readJson('RUN_LOG.json', []));
  if (req.method === 'GET' && (u.pathname === '/api/tasks' || u.pathname === '/api/board')) return jRes(200, store.readJson('TASKS_DB.json', []));
  if (req.method === 'POST' && u.pathname === '/api/providers') { let b = ''; req.on('data', c => b += c); req.on('end', () => { const p = JSON.parse(b), list = store.readJson('PROVIDERS.json', []); list.push({ id: 'TOOL-' + String(list.length + 1).padStart(2, '0'), name: p.name, category: p.category || '🌐 כלי חיצוני', role: p.role || '', cost: '0.00 ₪', status: p.status || '🟢 מחובר', adapter: p.adapter || 'web-bridge' }); store.writeJson('PROVIDERS.json', list); jRes(200, list); }); return; }
      if (req.method === 'POST' && u.pathname === '/api/providers/test') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const { id } = JSON.parse(b), p = store.readJson('PROVIDERS.json', []).find(x => x.id === id);
      if (!p) return jRes(404, { ok: false, error: 'Not found' });
      const t0 = Date.now();
      if (['node-core', 'local-drive', 'local-ide', 'api-adapter'].includes(p.adapter)) {
        return jRes(200, { ok: true, ms: Date.now() - t0, msg: 'שירות מערכת פעיל' });
      }
      router.routeTask({ key: getKey(), task: 'בדיקת חיבור: ענה במילה אחת בלבד "תקין"', sysCtx: '', providers: [p] }, (r, err) => {
        const ms = Date.now() - t0;
        if (err) jRes(200, { ok: false, ms, error: err });
        else jRes(200, { ok: true, ms, msg: (r.text || '').slice(0, 40) });
      });
    }); return;
  }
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
    if (req.method === 'POST' && u.pathname === '/api/providers/reorder') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const { from, to } = JSON.parse(b), list = store.readJson('PROVIDERS.json', []);
      if (from >= 0 && to >= 0 && from < list.length && to < list.length) {
        const [moved] = list.splice(from, 1); list.splice(to, 0, moved);
        list.forEach((item, i) => item.priority = i + 1);
        store.writeJson('PROVIDERS.json', list);
      }
      jRes(200, list);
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
  if (req.method === 'POST' && u.pathname === '/api/web-login') { let b = ''; req.on('data', c => b += c); req.on('end', () => { const { url, pos } = JSON.parse(b); webAgent.openLoginSession(url, pos).then(() => jRes(200, {success:true})).catch(e => jRes(500, {success:false, error:e.message})); }); return; }
    if (req.method === 'POST' && u.pathname === '/api/prefs/mode') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const { mode } = JSON.parse(b), prof = store.readJson('USER_PROFILE.json', {});
      prof.defaultRespMode = mode; store.writeJson('USER_PROFILE.json', prof);
      jRes(200, { ok: true, mode });
    }); return;
  }
  if (req.method === 'GET' && u.pathname === '/api/prefs/mode') {
    return jRes(200, { mode: store.readJson('USER_PROFILE.json', {}).defaultRespMode || 'tldr_full' });
  }
  if (req.method === 'GET' && u.pathname === '/api/key') { const s = store.readJson('SECRETS.json', {}); const hasAny = !!(getKey() || s.OPENAI_API_KEY || s.ANTHROPIC_API_KEY || s.GROQ_API_KEY || s.OPENROUTER_API_KEY || store.readJson('PROVIDERS.json', []).some(p => p.adapter === 'web-agent' && p.status?.includes('מחובר'))); return jRes(200, {hasKey: hasAny}); }
  if (req.method === 'POST' && u.pathname === '/api/tasks/toggle') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const { id } = JSON.parse(b), ord = ['ממתין', 'בביצוע', 'הושלם'];
      const list = store.readJson('TASKS_DB.json', []).map(t => { if (t.id === id) { t.status = ord[(ord.indexOf(t.status) + 1) % ord.length]; const td = new Date().toISOString().split('T')[0]; if (!t.createdAt) t.createdAt = t.date || td; t.completedAt = t.status === 'הושלם' ? td : ''; } return t; });
      store.writeJson('TASKS_DB.json', list); jRes(200, list);
    }); return;
  }
  if (req.method === 'POST' && (u.pathname === '/api/key' || u.pathname === '/api/validate-key')) {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const parsed = JSON.parse(b || '{}');
      const apiKey = parsed.apiKey || '';
      if (u.pathname === '/api/key') {
        const { keyName = 'GEMINI_API_KEY', providerName = '', category = '', role = '', adapter = 'api-adapter', connectionMethod = 'API', extraSecrets = {} } = parsed;
        const sec = store.readJson('SECRETS.json', {});
        if (apiKey) sec[keyName] = apiKey;
        for (const [k, v] of Object.entries(extraSecrets)) {
          if (v) sec[k] = v;
        }
        store.writeJson('SECRETS.json', sec);
        if (providerName) {
          const list = store.readJson('PROVIDERS.json', []);
          const lowerAdp = String(adapter || '').toLowerCase();
          const lowerName = String(providerName || '').toLowerCase();
          
          let ex = list.find(x => {
            const xAdp = String(x.adapter || '').toLowerCase();
            const xName = String(x.name || '').toLowerCase();
            if (lowerAdp === 'custom' || lowerName.includes('custom') || lowerName.includes('מותאם אישית')) {
              return false;
            }
            return (
              (lowerAdp && xAdp.includes(lowerAdp.replace(/-api|-local|-bridge/g, ''))) ||
              (xAdp && lowerAdp.includes(xAdp.replace(/-api|-local|-bridge/g, ''))) ||
              (lowerName.includes('groq') && xName.includes('groq')) ||
              (lowerName.includes('gemini') && xName.includes('gemini')) ||
              (lowerName.includes('openai') && xName.includes('openai')) ||
              (lowerName.includes('ollama') && xName.includes('ollama')) ||
              (lowerName.includes('gmail') && xName.includes('gmail')) ||
              (lowerName.includes('drive') && xName.includes('drive'))
            );
          });
          
          const today = new Date().toISOString().split('T')[0];
          if (ex) {
            ex.status = '🟢 מחובר';
            ex.connectionMethod = connectionMethod || ex.connectionMethod || 'API';
            ex.connectedAt = today;
            if (providerName && !ex.name.includes('Custom')) ex.name = providerName;
          } else {
            list.push({
              id: 'TOOL-' + String(list.length + 1).padStart(2, '0'),
              name: providerName,
              category: category || '📂 מקורות מידע אישיים וכלים מחוברים (Gmail, Drive, Custom)',
              role: role || 'חיבור מאומת',
              cost: '0.00 ₪',
              status: '🟢 מחובר',
              adapter: adapter || 'api-adapter',
              connectionMethod: connectionMethod || 'API',
              connectedAt: today
            });
          }
          store.writeJson('PROVIDERS.json', list);
        }
        if (keyName === 'GITHUB_TOKEN' && apiKey) {
          gh.syncRepoAndCICD(apiKey).then(url => jRes(200, {success:true, repoUrl:url})).catch(e => jRes(400, {success:false, error:e.message}));
          return;
        }
        return jRes(200, {success:true});
      }
      ai.callGemini(apiKey, "hi", null, "lite", (_, e) => jRes(e?400:200, e?{success:false,error:e}:{success:true}));
    }); return;
  }
  if (req.method === 'POST' && (u.pathname === '/api/run' || u.pathname === '/api/task')) {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      try {
        const p = JSON.parse(b), atts = p.attachments || [], partsExtra = [], t0 = Date.now(); let task = p.task || p.prompt || ''; for (const a of atts) { if (a.textContent) { task += '\n\n--- תוכן הקובץ המצורף (' + a.name + ') ---\n' + String(a.textContent).slice(0, 12000); } else if (a.dataUrl && a.dataUrl.startsWith('data:')) { const m = a.dataUrl.match(/^data:([^;]+);base64,(.+)$/); if (m) partsExtra.push({ inlineData: { mimeType: m[1], data: m[2] } }); } }
        const providers = store.readJson('PROVIDERS.json', []);
        router.routeTask({ key: getKey(), task, partsExtra, sysCtx: (getSysCtx(task) + getRelevantContexts(task, [], 'chat')), providers }, (r, err) => {
          const ms = Date.now() - t0;
          if (err) { const { runEntry } = saveResponse(task, 'Router-Fallback', 0, ms, "❌ " + err); jRes(500, {success:false, run:runEntry, tool:'Router-Fallback', error:err}); }
          else { 
            upsertTopicMemory(task, r.text, [], 'chat'); 
            saveChatArchive(task, r.model, r.text); 
            const { clean, runEntry, triggerWizard } = saveResponse(task, r.model, r.tokens, ms, r.text); 
            
            jRes(200, {success:true, run:runEntry, tool:r.model, cost:"0.00 ₪", result:clean, output:clean, triggerWizard: triggerWizard}); 
          }

          if (err) { const { runEntry } = saveResponse(task, 'Router-Fallback', 0, ms, "❌ " + err); jRes(500, {success:false, run:runEntry, tool:'Router-Fallback', error:err}); }
          else { upsertTopicMemory(task, r.text, [], 'chat'); saveChatArchive(task, r.model, r.text); const { clean, runEntry } = saveResponse(task, r.model, r.tokens, ms, r.text); jRes(200, {success:true, run:runEntry, tool:r.model, cost:"0.00 ₪", result:clean, output:clean}); }
        });
      } catch (e) { jRes(400, {success:false, error:e.message}); }
    }); return;
  }
  res.writeHead(404); res.end('Not Found');
}).listen(PORT, '127.0.0.1', () => console.log(`[VERIFIED] Modular Orchestrator running on ${PORT}`));












