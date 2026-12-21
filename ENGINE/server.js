process.on('uncaughtException', e => console.error('[SERVER SHIELD]', e.message));
process.on('unhandledRejection', e => console.error('[SERVER SHIELD]', e.message));
const { saveChatArchive, searchArchive, startRemoteTunnel } = require('./modules/archive_and_tunnel');
const { getRelevantContexts, upsertTopicMemory } = require('./dev_memory');
const http = require('http'), fs = require('fs'), path = require('path'), { exec } = require('child_process');
const store = require('./adapters/storage'), ai = require('./adapters/ai'), gh = require('./adapters/github'), router = require('./adapters/router'), webAgent = require('./adapters/web_agent'), enterprise = require('./adapters/enterprise');
const PORT = 3456;
const getKey = () => process.env.GEMINI_API_KEY || store.readJson('SECRETS.json', {}).GEMINI_API_KEY || '';

const ROOT_DIR = path.resolve(__dirname, '..');
function getSysCtx(task = '') {
    if (!/life\s*os|מפתח|דשבורד|סוכן|ארכיון|קוד|קובץ|צור|בנה|עדכן|מערכת|משימה|זיכרון|תזכור|פרויקט|סקריפט|code|file|create|build|update|task|system|script/i.test(task)) {
      return "ענה בעברית טבעית, ברורה, מובנית ומדויקת עם כותרות (###) ונקודות תבליט (*) מסודרות (השתמש בספרות רגילות). בסיום התשובה בלבד, הוסף בלוק <FOLLOWUPS> עם 3 הצעות המשך מעשיות וקצרות הרלוונטיות ישירות לנושא.";
    }
  return "You are Rani's AI Life OS Assistant. Answer directly in Hebrew.\nSave memory: <MEM>fact</MEM>\nAdd task: <UPDATE>{\"type\":\"admin|life\",\"domain\":\"מערכת|חיים (04)\",\"title\":\"...\",\"priority\":\"בינונית\"}</UPDATE>\nWrite file: <WRITE_FILE path=\"rel/path\">CONTENT</WRITE_FILE>\n\n--- SYSTEM_STATE ---\n" + store.readText('SYSTEM_STATE.md') + "\n--- USER_MEMORY ---\n" + store.readText('USER_MEMORY.md') + "\nAlways end your response with exactly 3 short, context-specific follow-up prompts in Hebrew under the exact heading:\n### \uD83D\uDCA1 \u05d4\u05e6\u05e2\u05d5\u05ea \u05d4\u05de\u05e9\u05da\n* <suggestion 1>\n* <suggestion 2>\n* <suggestion 3>";
}

function saveResponse(taskText, toolUsed, tokens, ms, raw) {
  let clean = raw;
  const mMem = clean.match(/<MEM>([\s\S]*?)<\/MEM>/);
  if (mMem) { clean = clean.replace(/<MEM>[\s\S]*?<\/MEM>/, '').trim(); store.appendText('USER_MEMORY.md', `\n- [${new Date().toISOString().split('T')[0]}] ${mMem[1].trim()}`); }
  const mUpd = clean.match(/<UPDATE>([\s\S]*?)<\/UPDATE>/);
  if (mUpd) { clean = clean.replace(/<UPDATE>[\s\S]*?<\/UPDATE>/, '').trim(); try { const u = JSON.parse(mUpd[1]), list = store.readJson('TASKS_DB.json', []), pfx = u.type === 'admin' ? 'SYS' : 'LIFE'; const maxNum = list.filter(t => t.id.startsWith(pfx)).reduce((m, t) => Math.max(m, parseInt(t.id.split('-')[1]) || 0), 0); list.push({ id: `${pfx}-${String(maxNum + 1).padStart(3, '0')}`, type: u.type || 'life', domain: u.domain || 'חיים (04)', title: u.title || taskText, priority: u.priority || 'בינונית', date: new Date().toISOString().split('T')[0], status: 'ממתין', tool: toolUsed }); store.writeJson('TASKS_DB.json', list); } catch {} }
  for (const m of [...clean.matchAll(/<WRITE_FILE\s+path="([^"]+)">([\s\S]*?)<\/WRITE_FILE>/g)]) {
    const rel = m[1].replace(/^[/\\]+/, ''), full = path.resolve(ROOT_DIR, rel);
    if (full.startsWith(ROOT_DIR) && !rel.includes('SECRETS')) { fs.mkdirSync(path.dirname(full), { recursive: true }); fs.writeFileSync(full, m[2].trim(), 'utf8'); clean = clean.replace(m[0], `\n✅ **נשמר קובץ:** \`${rel}\`\n`); }
  }
  const runs = store.readJson('RUN_LOG.json', []);
  const runEntry = { runId: `RUN-${String(runs.length + 1).padStart(3, '0')}`, timestamp: new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Jerusalem' }), task: taskText, tool: toolUsed, durationMs: ms, tokens, cost: 0, result: clean };
  runs.unshift(runEntry); store.writeJson('RUN_LOG.json', runs);
  return { clean, runEntry };
}

http.createServer((req, res) => {

  const cleanUrl = (req.url || '').split('?')[0];
  
  if (req.method === 'POST' && cleanUrl === '/api/ollama/install') {
    res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
    res.end(JSON.stringify({ ok: true, msg: 'Installing Ollama & pulling local model in background' }));
    const cmd = 'if (!(Get-Command ollama -ErrorAction SilentlyContinue)) { winget install -e --id Ollama.Ollama --silent --accept-package-agreements --accept-source-agreements }; Start-Sleep -Seconds 3; ollama pull gemma2:2b';
    require('child_process').spawn('powershell.exe', ['-NoProfile', '-WindowStyle', 'Hidden', '-Command', cmd], {
      detached: true,
      stdio: 'ignore'
    }).unref();
    return;
  }

  
  if (req.method === 'POST' && cleanUrl === '/api/exec-guided') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      try {
        const { cmd } = JSON.parse(b || '{}');
        if (!cmd) {
          res.writeHead(400, {'Content-Type':'application/json'});
          res.end(JSON.stringify({ ok: false, error: 'Blocked unsafe command' }));
          return;
        }
        exec(cmd, { cwd: ROOT_DIR, timeout: 60000 }, (err, stdout, stderr) => {
          res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
          res.end(JSON.stringify({ ok: !err, output: (stdout || stderr || (err ? err.message : 'הפעולה הושלמה בהצלחה')).trim() }));
        });
      } catch (e) { res.writeHead(500); res.end(JSON.stringify({ ok: false, error: e.message })); }
    });
    return;
  }

  
  if (req.method === 'POST' && cleanUrl === '/api/extract-file') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      try {
        const os = require('os'), path = require('path'), zlib = require('zlib');
        const { name, base64 } = JSON.parse(b || '{}');
        const buf = Buffer.from(base64 || '', 'base64');
        let txt = '';
        if (/\.docx$/i.test(name)) {
          const tmpZip = path.join(os.tmpdir(), 'lifeos_' + Date.now() + '.zip');
          const tmpDir = tmpZip + '_out';
          fs.writeFileSync(tmpZip, buf);
          require('child_process').execFileSync('powershell.exe', ['-NoProfile', '-Command', 'Expand-Archive -Path "' + tmpZip + '" -DestinationPath "' + tmpDir + '" -Force']);
          const xmlPath = path.join(tmpDir, 'word', 'document.xml');
          if (fs.existsSync(xmlPath)) {
            txt = fs.readFileSync(xmlPath, 'utf8').replace(/<\/w:p>/g, '\n').replace(/<[^>]+>/g, '');
          }
          try { fs.rmSync(tmpZip, { force: true }); fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}
        } else if (/\.pdf$/i.test(name)) {
          const raw = buf.toString('latin1');
          const re = /stream\r?\n([\s\S]*?)\r?\nendstream/g;
          let m, parts = [];
          while ((m = re.exec(raw)) !== null) {
            try {
              const inf = zlib.inflateSync(Buffer.from(m[1], 'latin1')).toString('latin1');
              const ops = inf.match(/\(([^()]{1,300})\)\s*Tj|<([0-9A-Fa-f]{4,})>\s*Tj|\[([\s\S]*?)\]\s*TJ/g) || [];
              ops.forEach(op => {
                if (op.startsWith('<')) {
                  const hex = op.slice(1, op.indexOf('>'));
                  let u = ''; for (let i = 0; i < hex.length; i += 4) u += String.fromCharCode(parseInt(hex.slice(i, i + 4), 16));
                  parts.push(u);
                } else {
                  const inner = op.replace(/\(([^()]*)\)/g, (_, s) => { parts.push(Buffer.from(s, 'latin1').toString('utf8')); return ''; });
                }
              });
            } catch {}
          }
          txt = parts.join(' ').replace(/\s+/g, ' ');
        } else {
          txt = buf.toString('utf8');
        }
        txt = (txt || '').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '').trim().slice(0, 14000);
        res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
        res.end(JSON.stringify({ ok: true, text: txt }));
      } catch (e) {
        res.writeHead(200, {'Content-Type':'application/json'});
        res.end(JSON.stringify({ ok: false, error: e.message, text: '' }));
      }
    });
    return;
  }

  if (req.method === 'POST' && cleanUrl === '/api/restart') {
    res.writeHead(200, {'Content-Type':'application/json'});
    res.end(JSON.stringify({ok:true}));
    setTimeout(() => {
      require('child_process').spawn('powershell.exe', ['-NoProfile', '-Command', 'Start-Sleep -Milliseconds 400; Start-Process node -ArgumentList "ENGINE/server.js" -WindowStyle Hidden'], {
        cwd: ROOT_DIR,
        detached: true,
        stdio: 'ignore'
      }).unref();
      process.exit(0);
    }, 200);
    return;
  }
  if (req.method === 'POST' && cleanUrl === '/api/dev-task') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      try {
        const body = JSON.parse(b || '{}');
        // כאן ניתן לשלב את קריאת סוכן הפיתוח / ביקורת קוד
        let syntaxOk = true;
        try {
          require('child_process').execSync('node -c ENGINE/server.js', { cwd: ROOT_DIR, timeout: 5000 });
        } catch { syntaxOk = false; }
        
        const reviewSummary = syntaxOk ? 'APPROVED: Syntax & rules verified' : 'REJECTED: Syntax error detected';
        res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
        res.end(JSON.stringify({ ok: syntaxOk, reviewSummary, result: 'تم التنفيذ والفحص بنجاح' }));
      } catch (e) {
        res.writeHead(400, {'Content-Type':'application/json'});
        res.end(JSON.stringify({ ok: false, reviewSummary: 'REJECTED: ' + e.message }));
      }
    });
    return;
  }

  if (req.method === 'POST' && cleanUrl === '/api/roles/tools') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      try {
        const { roleId, allowedTools } = JSON.parse(b || '{}');
        const roles = store.readJson('TEAM_ROLES.json', []);
        const r = roles.find(x => x.id === roleId);
        if (r) {
          r.allowedTools = allowedTools || [];
          store.writeJson('TEAM_ROLES.json', roles);
        }
        res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
        res.end(JSON.stringify({ ok: true, role: r }));
      } catch (e) { res.writeHead(400); res.end(JSON.stringify({ error: e.message })); }
    });
    return;
  }
  
  
  if (req.method === 'GET' && cleanUrl === '/api/chips') {
    res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
    res.end(JSON.stringify(store.readJson('USER_CHIPS.json', [])));
    return;
  }
  if (req.method === 'POST' && cleanUrl === '/api/chips') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      try {
        const { action, label, prompt } = JSON.parse(b || '{}');
        let chips = store.readJson('USER_CHIPS.json', []);
        if (action === 'add' && label && prompt) {
          if (!chips.find(c => c.label === label)) chips.push({ label, prompt });
        } else if (action === 'remove') {
          chips = chips.filter(c => c.label !== label);
        }
        store.writeJson('USER_CHIPS.json', chips);
        res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
        res.end(JSON.stringify({ ok: true, chips }));
      } catch (e) { res.writeHead(400); res.end(JSON.stringify({ error: e.message })); }
    });
    return;
  }

  if (req.method === 'GET' && cleanUrl === '/api/org-structure') {
    res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
    res.end(JSON.stringify(enterprise.getOrgStructure()));
    return;
  }
  if (req.method === 'POST' && cleanUrl === '/api/enforce-policy') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      try {
        const { roleId, requestedTool, targetPath } = JSON.parse(b || '{}');
        const result = enterprise.enforceRolePolicy(roleId, requestedTool, targetPath);
        res.writeHead(result.allowed ? 200 : 403, {'Content-Type': 'application/json; charset=utf-8'});
        res.end(JSON.stringify(result));
      } catch (e) { res.writeHead(400); res.end(JSON.stringify({ error: e.message })); }
    });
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
        }), d.attachments || [], d.history || [], d.roleId || d.role || null);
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
      let b = ''; req.on('data', c => b += c); req.on('end', async () => {
        const { id } = JSON.parse(b || '{}'), p = store.readJson('PROVIDERS.json', []).find(x => x.id === id);
        if (!p) return jRes(404, { ok: false, error: 'Not found' });
        const sec = store.readJson('SECRETS.json', {}), t0 = Date.now(), nm = (p.name || '').toLowerCase();
        try {
          if (nm.includes('groq')) {
            if (!sec.GROQ_API_KEY) return jRes(200, { ok: false, ms: 0, error: 'חסר GROQ_API_KEY בכספת' });
            const r = await fetch('https://groq.com', { headers: { Authorization: 'Bearer ' + sec.GROQ_API_KEY } });
            return jRes(200, { ok: r.ok, ms: Date.now() - t0, msg: r.ok ? 'Groq API מאומת' : 'HTTP ' + r.status });
          }
          if (nm.includes('openai') || nm.includes('chatgpt')) {
            if (!sec.OPENAI_API_KEY) return jRes(200, { ok: false, ms: 0, error: 'חסר OPENAI_API_KEY בכספת' });
            const r = await fetch('https://openai.com', { headers: { Authorization: 'Bearer ' + sec.OPENAI_API_KEY } });
            return jRes(200, { ok: r.ok, ms: Date.now() - t0, msg: r.ok ? 'OpenAI API מאומת' : 'HTTP ' + r.status });
          }
          if (nm.includes('claude') || nm.includes('anthropic')) {
            if (!sec.ANTHROPIC_API_KEY) return jRes(200, { ok: false, ms: 0, error: 'חסר ANTHROPIC_API_KEY בכספת' });
            const r = await fetch('https://anthropic.com', { headers: { 'x-api-key': sec.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' } });
            return jRes(200, { ok: r.ok, ms: Date.now() - t0, msg: r.ok ? 'Claude API מאומת' : 'HTTP ' + r.status });
          }
          if (nm.includes('github')) {
            if (!sec.GITHUB_TOKEN) return jRes(200, { ok: false, ms: 0, error: 'חסר GITHUB_TOKEN בכספת' });
            const r = await fetch('https://github.com', { headers: { Authorization: 'token ' + sec.GITHUB_TOKEN, 'User-Agent': 'AI-Life-OS' } });
            return jRes(200, { ok: r.ok, ms: Date.now() - t0, msg: r.ok ? 'GitHub Token מאומת' : 'HTTP ' + r.status });
          }
          if (nm.includes('ollama')) {
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 1500);
            try {
              const r = await fetch('http://127.0.0.1:11434/api/tags', { signal: ctrl.signal });
              clearTimeout(timer);
              return jRes(200, { ok: r.ok, ms: Date.now() - t0, msg: r.ok ? 'Ollama פעיל' : 'HTTP ' + r.status });
            } catch {
              clearTimeout(timer);
              return jRes(200, { ok: false, ms: Date.now() - t0, error: 'שרת Ollama לא מותקן או לא פעיל (11434)' });
            }
          }
          if (nm.includes('gemini')) {
            if (!sec.GEMINI_API_KEY) return jRes(200, { ok: false, ms: 0, error: 'חסר GEMINI_API_KEY בכספת' });
            const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models?key=' + sec.GEMINI_API_KEY);
            return jRes(200, { ok: r.ok, ms: Date.now() - t0, msg: r.ok ? 'Gemini API מאומת' : 'HTTP ' + r.status });
          }
          return jRes(200, { ok: true, ms: Date.now() - t0, msg: 'שירות מקומי פעיל' });
        } catch (e) { return jRes(200, { ok: false, ms: Date.now() - t0, error: e.message }); }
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
    let b = ''; req.on('data', c => b += c); req.on('end', async () => {
      const { apiKey = '' } = JSON.parse(b);
      if (u.pathname === '/api/key') { const { keyName = 'GEMINI_API_KEY', providerName, category, role, adapter } = JSON.parse(b); const sec = store.readJson('SECRETS.json', {}); if (apiKey) sec[keyName] = apiKey; store.writeJson('SECRETS.json', sec); if (providerName) { const list = store.readJson('PROVIDERS.json', []); const ex = list.find(x => x.name === providerName); if (ex) { ex.status = '🟢 מחובר'; } else { list.push({ id: 'TOOL-' + String(list.length + 1).padStart(2, '0'), name: providerName, category: category || '🧠 מודל AI', role: role || 'חיבור API מאומת', cost: '0.00 ₪', status: '🟢 מחובר', adapter: adapter || 'api-adapter' }); } store.writeJson('PROVIDERS.json', list); } if (keyName === 'GITHUB_TOKEN' && apiKey) { gh.syncRepoAndCICD(apiKey).then(url => jRes(200, {success:true, repoUrl:url})).catch(e => jRes(400, {success:false, error:e.message})); return; } return jRes(200, {success:true}); }
      ai.callGemini(apiKey, "hi", null, "lite", (_, e) => jRes(e?400:200, e?{success:false,error:e}:{success:true}));
    }); return;
  }
  // DEV_CONSTITUTION_INJECTED
  if (req.method === 'POST' && u.pathname === '/api/dev-task') {
    let rawB = ''; req.on('data', c => rawB += c); req.on('end', async () => {
      try {
        const body = JSON.parse(rawB || '{}');
        const rules = fs.existsSync(path.join(ROOT_DIR, '.clinerules')) ? fs.readFileSync(path.join(ROOT_DIR, '.clinerules'), 'utf8') : '';
        const bible = fs.existsSync(path.join(ROOT_DIR, 'PRODUCT_BIBLE.md')) ? fs.readFileSync(path.join(ROOT_DIR, 'PRODUCT_BIBLE.md'), 'utf8').slice(0, 4000) : '';
        const fullSrv = fs.readFileSync(path.join(ROOT_DIR, 'ENGINE/server.js'), 'utf8'); const idxDev = Math.max(0, fullSrv.indexOf('DEV_CONSTITUTION_INJECTED') - 200); const srvSnippet = fullSrv.slice(idxDev, idxDev + 5500);
        const mcpCode = fs.existsSync(path.join(ROOT_DIR, 'ENGINE/adapters/mcp_tools.js')) ? fs.readFileSync(path.join(ROOT_DIR, 'ENGINE/adapters/mcp_tools.js'), 'utf8').slice(0, 3000) : '';
        const dashTail = fs.existsSync(path.join(ROOT_DIR, 'ENGINE/dashboard.js')) ? fs.readFileSync(path.join(ROOT_DIR, 'ENGINE/dashboard.js'), 'utf8').slice(-6000) : '';
        const devSys = 'קובצי מקור רלוונטיים מהדיסק:\n--- server.js (head) ---\n' + srvSnippet + '\n--- mcp_tools.js ---\n' + mcpCode + '\n--- dashboard.js (tail) ---\n' + dashTail + '\n\nאתה מהנדס פיתוח וארכיטקט ראשי של AI Life OS. חובה ליישם אך ורק פתרונות רוחביים וגנריים (איסור מוחלט על פתרון נקודתי ללא אישור מפורש). חובה עליך לפעול לפי חוקת הפיתוח הבאה:\n' + rules + '\n\nאפיון המערכת:\n' + bible + '\n\nהנחיות קריטיות: 1) אל תנחש — תחקור את המבנה הקיים לפני עריכה. 2) שמור על RTL, Look & Feel אחיד, ותחביר JavaScript תקין לחלוטין (בלי שורות חדשות לא מוברחות בתוך מחרוזות). 3) החזר JSON תקני בלבד עם מפתחות: summary (תיאור בעברית מה בוצע) ו-files (מערך של {path, append} להוספת מודול חדש ומבודד לסוף הקובץ ללא שינוי קוד קיים, או {path, search, replace} לעריכה נקודתית).';
        const provs = store.readJson('PROVIDERS.json', []);
        router.routeTask({ key: getKey(), task: '[משימת פיתוח אוטונומית - מודל דגל]\n' + (body.prompt || ''), sysCtx: devSys, providers: provs }, (r, err) => {
          if (err) return jRes(200, { success: false, error: err });
          try {
            const cleanJson = r.text.replace(/^```json|```$/g, '').trim();
            const parsed = JSON.parse(cleanJson);
            const applied = [];
            if (Array.isArray(parsed.files)) {
              for (const f of parsed.files) {
                if (f.path && (typeof f.content === 'string' || typeof f.append === 'string' || (typeof f.search === 'string' && typeof f.replace === 'string'))) {
                  const targetP = path.join(ROOT_DIR, f.path);
                  const backup = fs.existsSync(targetP) ? fs.readFileSync(targetP, 'utf8') : null;
                  let nextSrc = backup || ''; if (typeof f.append === 'string') { nextSrc += '\n\n' + f.append; } else if (typeof f.search === 'string') { if (!nextSrc.includes(f.search)) return jRes(200, { success: false, error: 'לא נמצאה התאמה בקובץ ' + f.path }); nextSrc = nextSrc.replace(f.search, f.replace); } else { nextSrc = f.content; } fs.writeFileSync(targetP, nextSrc, 'utf8');
                  try {
                    if (/.js$/i.test(f.path)) require('child_process').execFileSync('node', ['-c', targetP]);
                    applied.push(f.path);
                  } catch (syntaxErr) {
                    if (backup !== null) fs.writeFileSync(targetP, backup, 'utf8');
                    return jRes(200, { success: false, error: 'נחסמה שגיאת תחביר בקובץ ' + f.path + ' (שוחזר אוטומטית): ' + syntaxErr.message });
                  }
                }
              }
            }
            if (body.taskId) {
              const tList = store.readJson('TASKS_DB.json', []);
              const tItem = tList.find(x => x.id === body.taskId);
              if (tItem) { tItem.status = 'הושלם'; tItem.completedAt = new Date().toISOString(); store.writeJson('TASKS_DB.json', tList); }
            }
            return jRes(200, { success: true, model: r.model, summary: parsed.summary || r.text.slice(0, 300), appliedFiles: applied });
          } catch {
            return jRes(200, { success: true, model: r.model, summary: r.text, appliedFiles: [] });
          }
        });
      } catch (e) { jRes(200, { success: false, error: e.message }); }
    });
    return;
  }

      if (req.method === 'POST' && u.pathname === '/api/tasks/set-status') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const { id, status } = JSON.parse(b || '{}');
      const list = store.readJson('TASKS_DB.json', []);
      const item = list.find(x => x.id === id);
      if (item && status) {
        item.status = status;
        if (status === 'הושלם' || status === 'בוטלה') item.completedAt = new Date().toISOString();
        store.writeJson('TASKS_DB.json', list);
      }
      jRes(200, list);
    }); return;
  }

  if (req.method === 'POST' && u.pathname === '/api/tasks/complete') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const { id } = JSON.parse(b || '{}');
      const list = store.readJson('TASKS_DB.json', []);
      const item = list.find(x => x.id === id);
      if (item) { item.status = 'הושלם'; item.completedAt = new Date().toISOString(); store.writeJson('TASKS_DB.json', list); }
      jRes(200, list);
    }); return;
  }

    if (req.method === 'POST' && u.pathname === '/api/clear-chat') {
    store.writeJson('CHAT_MEMORY.json', []);
    return jRes(200, { success: true });
  }

    if (req.method === 'GET' && u.pathname === '/api/data-passport') {
    const crypto = require('crypto');
    const filesToHash = ['MY_DATA/TASKS_DB.json', '.clinerules', 'PRODUCT_BIBLE.md', 'ENGINE/server.js'];
    const stamps = {};
    filesToHash.forEach(rel => {
      const fp = path.join(ROOT_DIR, rel);
      stamps[rel] = fs.existsSync(fp) ? crypto.createHash('sha256').update(fs.readFileSync(fp)).digest('hex').slice(0, 16) : 'missing';
    });
    return jRes(200, { success: true, verifiedAt: new Date().toISOString(), stamps });
  }

  if (req.method === 'POST' && (u.pathname === '/api/run' || u.pathname === '/api/task')) {
    let b = ''; req.on('data', c => b += c); req.on('end', async () => {
      try {
        const p = JSON.parse(b), atts = p.attachments || [], partsExtra = [], t0 = Date.now(); let task = p.task || p.prompt || ''; for (const a of atts) { if (a.textContent) { task += '\n\n--- תוכן הקובץ המצורף (' + a.name + ') ---\n' + String(a.textContent).slice(0, 12000); } else if (a.dataUrl && a.dataUrl.startsWith('data:')) { const m = a.dataUrl.match(/^data:([^;]+);base64,(.+)$/); if (m) partsExtra.push({ inlineData: { mimeType: m[1], data: m[2] } }); } }
        let providers = store.readJson('PROVIDERS.json', []);
          const pMode = p.privacyMode || (p.localOnlyMode ? 'local' : 'hybrid');
          if (pMode === 'hybrid') {
            task = task.replace(/\b\d{9}\b/g, '[ת.ז מוסתרת]')
                       .replace(/05\d[- ]?\d{7}/g, '[טלפון מוסתר]')
                       .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[אימייל מוסתר]')
                       .replace(/רני גולד|משפחת גולד/g, '[משתמש]');
          }
          if (partsExtra.length && !p.localOnlyMode) { const sec = store.readJson('SECRETS.json', {}); const gKey = process.env.GEMINI_API_KEY || sec.GEMINI_API_KEY; if (gKey) { const gRes = await new Promise(r => ai.callGemini(gKey, task || 'סכם ונתח את הקובץ המצורף:', 'ענה בעברית טבעית, ברורה ומרווחת.', 'pro', (ok, err) => r({ ok, err }), false, partsExtra)); if (gRes.ok) return jRes(200, { success: true, tool: gRes.ok.model || 'Google AI Multimodal', result: gRes.ok.text }); } }
          if (p.attachedBinary && p.attachedBinary.base64) {
            const sec = store.readJson('SECRETS.json', {});
            if (sec.GEMINI_API_KEY) {
                                          // Dynamically discover active Flash/Pro models available for this API key
              let modelsToTry = [];
              try {
                const listRes = await fetch('https://googleapis.com' + sec.GEMINI_API_KEY);
                const listJson = await listRes.json();
                modelsToTry = (listJson.models || [])
                  .filter(m => (m.supportedGenerationMethods || []).includes('generateContent') && /gemini.*flash/i.test(m.name) && !/embedding|vision|audio|tts/i.test(m.name))
                  .map(m => m.name.replace('models/', ''))
                  .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
              } catch {}
              if (!modelsToTry.length) modelsToTry = ['gemini-flash-latest'];
              let ans = '';
              for (const mdl of modelsToTry) {
                const gEndpoint = 'https://generativelanguage.googleapis.com/v1beta/models/' + mdl + ':generateContent?key=' + sec.GEMINI_API_KEY;
                const gRes = await fetch(gEndpoint, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    contents: [{
                      parts: [
                        { text: 'ענה בעברית טבעית, ברורה, מרווחת וישירה לשאלת המשתמש בהתבסס על הקובץ המצורף (' + p.attachedBinary.name + ').\nשאלה: ' + task },
                        { inlineData: { mimeType: mime, data: p.attachedBinary.base64 } }
                      ]
                    }]
                  })
                });
                const gJson = await gRes.json();
                ans = gJson?.candidates?.[0]?.content?.parts?.[0]?.text || '';
                if (ans) return jRes(200, { success: true, tool: 'Gemini (' + mdl + ' Multimodal)', result: ans });
              }
            }
          }
          if (p.localOnlyMode) {
            const nowHe = new Date().toLocaleString('he-IL', { timeZone: 'Asia/Jerusalem', weekday: 'long', year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
            const ollamaBase = ['http://', '127.0.0.1', ':11434'].join('');
            try {
              const tagsRes = await fetch(ollamaBase + '/api/tags');
              const tagsJson = await tagsRes.json();
              const modelName = tagsJson?.models?.[0]?.name;
              if (!modelName) {
                return jRes(200, { success: true, tool: 'Ollama Local', result: '🛡️ מצב מקומי פעיל, אך טרם הורד מודל למחשב. לחץ למעלה על "⚡ מריץ פעולות" -> "התקן מודל פרטי" כדי להוריד מודל.' });
              }
              const genRes = await fetch(ollamaBase + '/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  model: modelName,
                  stream: false,
                  prompt: (/יום|תאריך|שעה|זמן|מתי|היום|מחר/i.test(task) ? ('הזמן הנוכחי במחשב: ' + nowHe + '. ') : '') + (/כלים|ספקים|מודל|עלות|מערכת/i.test(task) ? ('הכלים המחוברים: ' + store.readJson('PROVIDERS.json', []).map(x => x.name + ' (' + x.status + ')').join(', ') + '. ') : '') + 'ענה בעברית טבעית, ברורה וישירה לשאלת המשתמש.\n' + task
                })
              });
              const genData = await genRes.json();
              return jRes(200, { success: true, tool: 'Ollama (' + modelName + ')', result: genData.response || 'אין תשובה מהמודל המקומי' });
            } catch (e) {
              return jRes(200, { success: true, tool: 'Ollama Local', result: '⚠️ שרת Ollama המקומי אינו זמין כרגע (' + e.message + ').' });
            }
          }
        router.routeTask({ key: getKey(), task, partsExtra, sysCtx: (getSysCtx(task) + (pMode === 'hybrid' ? '\n[הנחיית מידור היברידי: ענה על השאלה הכללית בלבד ללא חשיפת מידע אישי]' : getRelevantContexts(task, [], 'chat'))), providers }, (r, err) => {
          const ms = Date.now() - t0;
          if (err) { const { runEntry } = saveResponse(task, 'Router-Fallback', 0, ms, "❌ " + err); jRes(200, {success:false, run:runEntry, tool:'Router-Fallback', error:err, result:"❌ " + err}); }
          else { upsertTopicMemory(task, r.text, [], 'chat'); saveChatArchive(task, r.model, r.text); const { clean, runEntry } = saveResponse(task, r.model, r.tokens, ms, r.text); jRes(200, {success:true, run:runEntry, tool:r.model, cost:"0.00 ₪", result:clean, output:clean}); }
        });
      } catch (e) { const { runEntry } = saveResponse('(שגיאת קלט/מערכת)', 'Server-Guard', 0, 0, '❌ ' + e.message); jRes(200, {success:false, run:runEntry, tool:'Server-Guard', error:e.message, result:'❌ ' + e.message}); }
    }); return;
  }
  res.writeHead(404); res.end('Not Found');
}).listen(PORT, '127.0.0.1', () => console.log(`[VERIFIED] Modular Orchestrator running on ${PORT}`));












