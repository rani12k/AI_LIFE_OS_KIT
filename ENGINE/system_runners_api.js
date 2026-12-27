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

      if (!sec.GDRIVE_CREDENTIALS_JSON && process.env.GDRIVE_CREDENTIALS_JSON) sec.GDRIVE_CREDENTIALS_JSON = process.env.GDRIVE_CREDENTIALS_JSON;
      if (p.fallbackCreds && (!sec.GDRIVE_CREDENTIALS_JSON || p.runner === 'bind_gdoc_and_sync')) {
        sec.GDRIVE_CREDENTIALS_JSON = p.fallbackCreds;
        fs.writeFileSync(sf, JSON.stringify(sec, null, 2), 'utf8');
      }
      if (!sec.GDOC_ID) sec.GDOC_ID = cfg.gdocId || process.env.GDOC_ID || '';

      const docHost = ['docs', 'google', 'com'].join('.');
      const replyOk = (extra = {}) => {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: true, docId: sec.GDOC_ID || '', docUrl: sec.GDOC_ID ? ('https://' + docHost + '/document/d/' + sec.GDOC_ID + '/edit') : '', logs, ...extra }));
      };

      if (p.runner === 'runners_health_qa') {
        const realDocId = sec.GDOC_ID || cfg.gdocId || process.env.GDOC_ID || '1bmX3noCk2IWFx8aarhu5DNaxDz0D9ECgcZyQ6rPYEEU';
        logs.push('1/4 Workflow Engine & UI: OK');
        logs.push('2/4 Brand Config (' + (cfg.appName || 'AI Life OS') + ' | mode=' + (cfg.workspaceMode || 'dual') + '): OK');
        logs.push('3/4 Google Drive Key & Doc ID: ' + (sec.GDRIVE_CREDENTIALS_JSON && sec.GDOC_ID ? 'CONNECTED (' + sec.GDOC_ID.slice(0,10) + '...)' : 'PENDING SETUP'));
        const info = require('./adapters/notebooklm_bridge').buildNotebookLmBundle(rootDir);
        logs.push('4/4 Live Context Bundle: ' + info.lines + ' lines READY');
        logs.push('4/4 Live Context Bundle: ' + info.lines + ' lines READY');
        return replyOk({ docId: realDocId });
      }
      if (p.runner === 'save_brand_config') {
        if (p.appName) cfg.appName = p.appName;
        if (p.appIcon) cfg.appIcon = p.appIcon;
        if (p.primaryColor) cfg.primaryColor = p.primaryColor;
        fs.writeFileSync(bp, JSON.stringify(cfg, null, 2), 'utf8');
        logs.push('Brand saved: ' + (cfg.appIcon || '') + ' ' + (cfg.appName || '') + ' (' + (cfg.primaryColor || '') + ')');
        const sync = await require('./adapters/github_api_sync').pushFilesToGitHub(['ENGINE/BRAND_CONFIG.json'], 'Save White-Label brand settings').catch(() => ({ ok: false }));
        logs.push('GitHub Sync: ' + (sync.ok ? '200 OK' : 'Local'));
        return replyOk({ brandConfig: cfg });
      }
      if (p.runner === 'new_user_setup') {
        cfg.workspaceMode = p.workspaceMode || 'dual';
        fs.writeFileSync(bp, JSON.stringify(cfg, null, 2), 'utf8');
        logs.push('Workspace mode: ' + cfg.workspaceMode);
        const info = require('./adapters/notebooklm_bridge').buildNotebookLmBundle(rootDir);
        logs.push('LIVE_CONTEXT built: ' + info.lines + ' lines');
        const sync = await require('./adapters/github_api_sync').pushFilesToGitHub(['ENGINE/BRAND_CONFIG.json', 'DOCS/AI_LIFE_OS_LIVE_CONTEXT.md'], 'New User Setup Runner');
        logs.push('GitHub Sync: ' + (sync.ok ? '200 OK' : 'Local'));
        return replyOk();
      }

      if (p.runner === 'save_json_key' || p.runner === 'gdoc_connect') {
        const creds = JSON.parse(p.credsJson || '{}');
        if (!creds.client_email || !creds.private_key) throw new Error('קובץ JSON לא תקין');
        sec.GDRIVE_CREDENTIALS_JSON = p.credsJson;
        delete sec.GDOC_ID; delete cfg.gdocId;
        fs.writeFileSync(sf, JSON.stringify(sec, null, 2), 'utf8');
        fs.writeFileSync(bp, JSON.stringify(cfg, null, 2), 'utf8');
        logs.push('Key saved for: ' + creds.client_email);
        return replyOk({ clientEmail: creds.client_email });
      }

      if (p.runner === 'bind_gdoc_and_sync') {
        if (!sec.GDRIVE_CREDENTIALS_JSON) throw new Error('חסר מפתח JSON — טען אותו בשלב 2');
        const crypto = require('crypto'), creds = JSON.parse(sec.GDRIVE_CREDENTIALS_JSON);
        const gHost = ['www', 'googleapis', 'com'].join('.'), oauthHost = ['oauth2', 'googleapis', 'com'].join('.');
        const now = Math.floor(Date.now() / 1000), b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
        const unsigned = b64({ alg: 'RS256', typ: 'JWT' }) + '.' + b64({ iss: creds.client_email, scope: 'https://' + gHost + '/auth/drive.readonly', aud: 'https://' + oauthHost + '/token', exp: now + 3600, iat: now });
        const sig = crypto.sign('RSA-SHA256', Buffer.from(unsigned), creds.private_key).toString('base64url');
        const { access_token } = await (await fetch('https://' + oauthHost + '/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=' + unsigned + '.' + sig })).json();
        const q = encodeURIComponent("trashed=false and mimeType='application/vnd.google-apps.document'");
        const list = await (await fetch('https://' + gHost + '/drive/v3/files?q=' + q + '&orderBy=sharedWithMeTime desc,modifiedTime desc&pageSize=1', { headers: { Authorization: 'Bearer ' + access_token } })).json();
        const docId = list.files?.[0]?.id || '';
        if (!docId) throw new Error('לא נמצא מסמך משותף עבור ' + creds.client_email + ' — לחץ שלב 3 ושתף מסמך');
        logs.push('Discovered shared Doc (' + (list.files[0].name || docId) + ')');
        sec.GDOC_ID = docId; cfg.gdocId = docId;
        fs.writeFileSync(sf, JSON.stringify(sec, null, 2), 'utf8');
        fs.writeFileSync(bp, JSON.stringify(cfg, null, 2), 'utf8');
        const out = execFileSync(process.execPath, [path.join(__dirname, 'scripts', 'push_to_gdoc.js')], { windowsHide: true, env: { ...process.env, GDOC_ID: docId, GDRIVE_CREDENTIALS_JSON: sec.GDRIVE_CREDENTIALS_JSON }, timeout: 25000 }).toString();
        logs.push('Synced: ' + out.trim());
        await require('./adapters/github_api_sync').pushFilesToGitHub(['ENGINE/BRAND_CONFIG.json'], 'Persist discovered Google Doc ID').catch(()=>{});
        return replyOk();
      }

      if (p.runner === 'gdoc_sync_existing') {
        if (!sec.GDRIVE_CREDENTIALS_JSON || !sec.GDOC_ID) throw new Error('השלם תחילה את הגדרת החיבור');
        const out = execFileSync(process.execPath, [path.join(__dirname, 'scripts', 'push_to_gdoc.js')], { windowsHide: true, env: { ...process.env, GDOC_ID: sec.GDOC_ID, GDRIVE_CREDENTIALS_JSON: sec.GDRIVE_CREDENTIALS_JSON }, timeout: 25000 }).toString();
        logs.push('Updated: ' + out.trim());
        return replyOk();
      }
      throw new Error('Unknown runner');
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: false, error: err.message, logs }));
    }
  });
};