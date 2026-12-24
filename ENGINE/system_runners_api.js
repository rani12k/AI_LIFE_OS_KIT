const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
module.exports = function handleRunnerExec(req, res) {
  let raw = ''; req.on('data', x => raw += x);
  req.on('end', async () => {
    const logs = [];
    try {
      const p = JSON.parse(raw || '{}');
      const rootDir = path.resolve(__dirname, '..');
      const dataDir = path.join(rootDir, 'MY_DATA');
      fs.mkdirSync(dataDir, { recursive: true });
      const sf = path.join(dataDir, 'SECRETS.json');
      let sec = {}; try { sec = JSON.parse(fs.readFileSync(sf, 'utf8')); } catch {}

      if (p.runner === 'new_user_setup') {
        const bp = path.join(__dirname, 'BRAND_CONFIG.json');
        let cfg = {}; try { cfg = JSON.parse(fs.readFileSync(bp, 'utf8')); } catch {}
        cfg.workspaceMode = p.workspaceMode || 'dual';
        fs.writeFileSync(bp, JSON.stringify(cfg, null, 2), 'utf8');
        logs.push('Workspace mode: ' + cfg.workspaceMode);
        const info = require('./adapters/notebooklm_bridge').buildNotebookLmBundle(rootDir);
        logs.push('LIVE_CONTEXT built: ' + info.lines + ' lines');
        const sync = await require('./adapters/github_api_sync').pushFilesToGitHub(['ENGINE/BRAND_CONFIG.json', 'DOCS/AI_LIFE_OS_LIVE_CONTEXT.md'], 'New User Setup Runner');
        logs.push('GitHub Sync: ' + (sync.ok ? '200 OK' : 'Local'));
        return res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' }), res.end(JSON.stringify({ ok: true, logs }));
      }

      if (p.runner === 'save_json_key' || p.runner === 'gdoc_connect') {
        const creds = JSON.parse(p.credsJson || '{}');
        if (!creds.client_email || !creds.private_key) throw new Error('Invalid JSON key file');
        sec.GDRIVE_CREDENTIALS_JSON = p.credsJson;
        fs.writeFileSync(sf, JSON.stringify(sec, null, 2), 'utf8');
        logs.push('Key saved for: ' + creds.client_email);
        return res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' }), res.end(JSON.stringify({ ok: true, clientEmail: creds.client_email, logs }));
      }

      if (p.runner === 'bind_gdoc_and_sync') {
        const m = (p.gdocUrl || '').match(/\/d\/([a-zA-Z0-9_-]+)/);
        const docId = m ? m[1] : (p.gdocUrl || '').trim();
        if (!docId) throw new Error('אנא הדבק קישור תקין למסמך Google Doc');
        if (!sec.GDRIVE_CREDENTIALS_JSON) throw new Error('חסר מפתח JSON — טען אותו תחילה');
        sec.GDOC_ID = docId;
        fs.writeFileSync(sf, JSON.stringify(sec, null, 2), 'utf8');
        process.env.GDOC_ID = docId;
        process.env.GDRIVE_CREDENTIALS_JSON = sec.GDRIVE_CREDENTIALS_JSON;
        const out = execFileSync(process.execPath, [path.join(__dirname, 'scripts', 'push_to_gdoc.js')], { timeout: 25000 }).toString();
        logs.push('Synced to Google Doc: ' + out.trim());
        return res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' }), res.end(JSON.stringify({ ok: true, logs }));
      }

      if (p.runner === 'gdoc_sync_existing') {
        if (!sec.GDRIVE_CREDENTIALS_JSON || !sec.GDOC_ID) throw new Error('השלם תחילה את שלב 1');
        process.env.GDOC_ID = sec.GDOC_ID;
        process.env.GDRIVE_CREDENTIALS_JSON = sec.GDRIVE_CREDENTIALS_JSON;
        const out = execFileSync(process.execPath, [path.join(__dirname, 'scripts', 'push_to_gdoc.js')], { timeout: 25000 }).toString();
        logs.push('Google Doc updated: ' + out.trim());
        return res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' }), res.end(JSON.stringify({ ok: true, logs }));
      }

      throw new Error('Unknown runner');
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: false, error: err.message, logs }));
    }
  });
};