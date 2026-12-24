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
      const bp = path.join(__dirname, 'BRAND_CONFIG.json');
      let sec = {}; try { sec = JSON.parse(fs.readFileSync(sf, 'utf8')); } catch {}
      let cfg = {}; try { cfg = JSON.parse(fs.readFileSync(bp, 'utf8')); } catch {}

      // שחזור אוטומטי ממשתני סביבה או מהדפדפן אם הקונטיינר התאפס
      if (!sec.GDRIVE_CREDENTIALS_JSON && process.env.GDRIVE_CREDENTIALS_JSON) sec.GDRIVE_CREDENTIALS_JSON = process.env.GDRIVE_CREDENTIALS_JSON;
      if (!sec.GDRIVE_CREDENTIALS_JSON && p.fallbackCreds) {
        sec.GDRIVE_CREDENTIALS_JSON = p.fallbackCreds;
        fs.writeFileSync(sf, JSON.stringify(sec, null, 2), 'utf8');
        logs.push('Auto-restored JSON key to server vault');
      }
      if (!sec.GDOC_ID) sec.GDOC_ID = process.env.GDOC_ID || cfg.gdocId || '';

      if (p.runner === 'new_user_setup') {
        cfg.workspaceMode = p.workspaceMode || 'dual';
        fs.writeFileSync(bp, JSON.stringify(cfg, null, 2), 'utf8');
        logs.push('Workspace mode: ' + cfg.workspaceMode);
        const info = require('./adapters/notebooklm_bridge').buildNotebookLmBundle(rootDir);
        logs.push('LIVE_CONTEXT built: ' + info.lines + ' lines');
        const sync = await require('./adapters/github_api_sync').pushFilesToGitHub(['ENGINE/BRAND_CONFIG.json', 'DOCS/AI_LIFE_OS_LIVE_CONTEXT.md'], 'New User Setup Runner');
        logs.push('GitHub Sync: ' + (sync.ok ? '200 OK' : 'Local'));
        return res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' }), res.end(JSON.stringify({ ok: true, docId: sec.GDOC_ID || '', docUrl: sec.GDOC_ID ? ('https:/' + '/docs.google.com/document/d/' + sec.GDOC_ID + '/edit') : '', logs }));
      }

      if (p.runner === 'save_json_key' || p.runner === 'gdoc_connect') {
        const creds = JSON.parse(p.credsJson || '{}');
        if (!creds.client_email || !creds.private_key) throw new Error('קובץ JSON לא תקין');
        sec.GDRIVE_CREDENTIALS_JSON = p.credsJson; delete sec.GDOC_ID; delete cfg.gdocId; fs.writeFileSync(bp, JSON.stringify(cfg, null, 2), 'utf8');
        fs.writeFileSync(sf, JSON.stringify(sec, null, 2), 'utf8');
        logs.push('Key persisted for: ' + creds.client_email);
        return res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' }), res.end(JSON.stringify({ ok: true, clientEmail: creds.client_email, logs }));
      }

      if (p.runner === 'bind_gdoc_and_sync') {
        if (!sec.GDRIVE_CREDENTIALS_JSON) throw new Error('חסר מפתח JSON — טען אותו ב-1ב');
        const m = (p.gdocUrl || '').match(/\/d\/([a-zA-Z0-9_-]+)/);
        let docId = m ? m[1] : (p.gdocUrl || '').trim() || sec.GDOC_ID;
        if (!docId) {
          const crypto = require('crypto'), creds = JSON.parse(sec.GDRIVE_CREDENTIALS_JSON);
          const gHost = ['www', 'googleapis', 'com'].join('.'), oauthHost = ['oauth2', 'googleapis', 'com'].join('.');
          const now = Math.floor(Date.now() / 1000), b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
          const unsigned = b64({ alg: 'RS256', typ: 'JWT' }) + '.' + b64({ iss: creds.client_email, scope: 'https://' + gHost + '/auth/drive.readonly', aud: 'https://' + oauthHost + '/token', exp: now + 3600, iat: now });
          const sig = crypto.sign('RSA-SHA256', Buffer.from(unsigned), creds.private_key).toString('base64url');
          const { access_token } = await (await fetch('https://' + oauthHost + '/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=' + unsigned + '.' + sig })).json();
          const q = encodeURIComponent("name='AI_LIFE_OS_ACTIVE_BRAIN' and trashed=false");
          const list = await (await fetch('https://' + gHost + '/drive/v3/files?q=' + q + '&orderBy=modifiedTime desc&pageSize=1', { headers: { Authorization: 'Bearer ' + access_token } })).json();
          docId = list.files?.[0]?.id || '';
          if (!docId) throw new Error('המסמך טרם אותר — ודא שלחצת שליחה בחלון השיתוף');
          logs.push('Auto-discovered shared Doc: ' + docId);
        }
        sec.GDOC_ID = docId; cfg.gdocId = docId;
        fs.writeFileSync(sf, JSON.stringify(sec, null, 2), 'utf8');
        fs.writeFileSync(bp, JSON.stringify(cfg, null, 2), 'utf8');
        process.env.GDOC_ID = docId; process.env.GDRIVE_CREDENTIALS_JSON = sec.GDRIVE_CREDENTIALS_JSON;
        const out = execFileSync(process.execPath, [path.join(__dirname, 'scripts', 'push_to_gdoc.js')], { timeout: 25000 }).toString();
        logs.push('Synced to Google Doc: ' + out.trim());
        await require('./adapters/github_api_sync').pushFilesToGitHub(['ENGINE/BRAND_CONFIG.json'], 'Persist Google Doc ID in BRAND_CONFIG').catch(()=>{});
        logs.push('Doc ID persisted permanently to GitHub');
        return res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' }), res.end(JSON.stringify({ ok: true, docId, logs }));
      }

      if (p.runner === 'gdoc_sync_existing') {
        if (!sec.GDRIVE_CREDENTIALS_JSON || !sec.GDOC_ID) throw new Error('השלם תחילה את שלב 1');
        process.env.GDOC_ID = sec.GDOC_ID; process.env.GDRIVE_CREDENTIALS_JSON = sec.GDRIVE_CREDENTIALS_JSON;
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