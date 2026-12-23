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
      if (p.runner === 'new_user_setup') {
        const bp = path.join(__dirname, 'BRAND_CONFIG.json');
        let cfg = {}; try { cfg = JSON.parse(fs.readFileSync(bp, 'utf8')); } catch {}
        cfg.workspaceMode = p.workspaceMode || 'dual';
        fs.writeFileSync(bp, JSON.stringify(cfg, null, 2), 'utf8');
        logs.push('Workspace mode: ' + cfg.workspaceMode);
        for (const f of ['SECRETS.json', 'SECRETS_ENTERPRISE.json', 'TASKS_DB.json']) {
          const fp = path.join(dataDir, f);
          if (!fs.existsSync(fp)) fs.writeFileSync(fp, f.includes('TASKS') ? '[]' : '{}', 'utf8');
        }
        logs.push('Personal & Enterprise vaults verified');
        const info = require('./adapters/notebooklm_bridge').buildNotebookLmBundle(rootDir);
        logs.push('LIVE_CONTEXT built: ' + info.lines + ' lines');
        const sync = await require('./adapters/github_api_sync').pushFilesToGitHub(['ENGINE/BRAND_CONFIG.json', 'DOCS/AI_LIFE_OS_LIVE_CONTEXT.md'], 'New User Setup Runner');
        logs.push('GitHub Sync: ' + (sync.ok ? '200 OK' : 'Local'));
      } else if (p.runner === 'brain_sync') {
        const info = require('./adapters/notebooklm_bridge').buildNotebookLmBundle(rootDir);
        logs.push('Brain built: ' + info.lines + ' lines');
        const sync = await require('./adapters/github_api_sync').pushFilesToGitHub(['DOCS/AI_LIFE_OS_LIVE_CONTEXT.md'], 'Full Brain Sync Runner');
        logs.push('GitHub Sync: ' + (sync.ok ? '200 OK' : 'Local'));
      } else if (p.runner === 'gdoc_sync_existing') {
        const sf = path.join(dataDir, 'SECRETS.json');
        const sec = JSON.parse(fs.readFileSync(sf, 'utf8'));
        if (!sec.GDRIVE_CREDENTIALS_JSON) throw new Error('Key missing — run Step 1 first');
        process.env.GDRIVE_CREDENTIALS_JSON = sec.GDRIVE_CREDENTIALS_JSON;
        if (sec.GDOC_ID) process.env.GDOC_ID = sec.GDOC_ID;
        const out = execFileSync(process.execPath, [path.join(__dirname, 'scripts', 'push_to_gdoc.js')], { timeout: 25000 }).toString();
        logs.push('Google Doc updated automatically: ' + out.trim());
      } else if (p.runner === 'gdoc_connect') {
        if (!p.credsJson) throw new Error('Missing JSON credentials');
        JSON.parse(p.credsJson);
        const sf = path.join(dataDir, 'SECRETS.json');
        let sec = {}; try { sec = JSON.parse(fs.readFileSync(sf, 'utf8')); } catch {}
        sec.GDRIVE_CREDENTIALS_JSON = p.credsJson;
        fs.writeFileSync(sf, JSON.stringify(sec, null, 2), 'utf8');
        process.env.GDRIVE_CREDENTIALS_JSON = p.credsJson;
        if (sec.GDOC_ID) process.env.GDOC_ID = sec.GDOC_ID;
        const out = execFileSync(process.execPath, [path.join(__dirname, 'scripts', 'push_to_gdoc.js')], { timeout: 25000 }).toString();
        logs.push('Google Doc synced: ' + out.trim());
      } else { throw new Error('Unknown runner'); }
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: true, logs }));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: false, error: err.message, logs }));
    }
  });
};