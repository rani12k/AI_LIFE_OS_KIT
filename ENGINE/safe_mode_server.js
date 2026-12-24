// CORE FAIL-SAFE: Emergency Safe Mode Server (Boots if main server fails)
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = process.env.PORT || 3456;
const root = path.resolve(__dirname, '..');

function startSafeMode(errReason) {
  http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/safe-restore') {
      let b = ''; req.on('data', c => b += c);
      req.on('end', () => {
        try {
          const { snapId } = JSON.parse(b || '{}');
          const r = require('./backup_manager').restoreSystemSnapshot(root, snapId);
          res.writeHead(200, {'Content-Type':'application/json'});
          res.end(JSON.stringify(r));
          setTimeout(() => process.exit(0), 500);
        } catch (e) { res.writeHead(400); res.end(JSON.stringify({ ok: false, error: e.message })); }
      });
      return;
    }
    const snaps = fs.existsSync(path.join(root, 'MY_DATA', 'system_backups'))
      ? fs.readdirSync(path.join(root, 'MY_DATA', 'system_backups')).filter(x => x.startsWith('SNAP_')).sort().reverse() : [];
    res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'});
    res.end('<html dir="rtl"><body style="background:#0f172a;color:#f8fafc;font-family:sans-serif;padding:24px;max-width:680px;margin:auto;">' +
      '<h2 style="color:#f59e0b;">🛡️ AI Life OS — מצב בטוח (Safe Mode Recovery)</h2>' +
      '<p style="color:#fca5a5;">השרת הראשי נתקל בשגיאה ועלה במצב התאוששות מוגן:<br><code>' + String(errReason || '').replace(/</g,'&lt;') + '</code></p>' +
      '<h3>בחר נקודת גיבוי לשחזור מיידי:</h3>' +
      snaps.map(s => '<div style="background:#1e293b;padding:10px;border-radius:8px;margin-bottom:8px;display:flex;justify-content:space-between;"><span>' + s.replace('.json','') + '</span><button onclick="fetch(\'/safe-restore\',{method:\'POST\',body:JSON.stringify({snapId:\'' + s.replace('.json','') + '\'})}).then(()=>location.reload())" style="background:#10b981;border:none;color:#fff;padding:5px 12px;border-radius:6px;cursor:pointer;">♻️ שחזר ואתחל</button></div>').join('') +
      '</body></html>');
  }).listen(PORT, '0.0.0.0', () => console.log('[SAFE MODE] Emergency Recovery UI running on ' + PORT));
}

try {
  require('./server.js');
} catch (err) {
  console.error('[CRITICAL] Main server failed, entering Safe Mode:', err);
  startSafeMode(err.stack || err.message);
}
