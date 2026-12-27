const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
module.exports = function handleGdocConnect(req, res) {
  let raw = ''; req.on('data', x => raw += x);
  req.on('end', () => {
    try {
      const p = JSON.parse(raw || '{}'), cj = (p.credsJson || '').trim();
      if (!cj) throw new Error('בחר תחילה קובץ הרשאה (JSON)');
      JSON.parse(cj);
      const sf = path.join(path.resolve(__dirname, '..'), 'MY_DATA', 'SECRETS.json');
      let sec = {}; try { sec = JSON.parse(fs.readFileSync(sf, 'utf8')); } catch {}
      sec.GDRIVE_CREDENTIALS_JSON = cj;
      fs.writeFileSync(sf, JSON.stringify(sec, null, 2), 'utf8');
      process.env.GDRIVE_CREDENTIALS_JSON = cj;
      if (sec.GDOC_ID) process.env.GDOC_ID = sec.GDOC_ID;
      const out = execFileSync(process.execPath, [path.join(__dirname, 'scripts', 'push_to_gdoc.js')], { windowsHide: true, timeout: 25000 }).toString();
      const m = out.match(/GDOC_READY_ID=([a-zA-Z0-9_-]+)/);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: true, docId: m ? m[1] : '' }));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: false, error: err.message }));
    }
  });
};