const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { buildNotebookLmBundle } = require('../adapters/notebooklm_bridge');

async function run() {
  let gdocId = process.env.GDOC_ID || '';
  const credsRaw = process.env.GDRIVE_CREDENTIALS_JSON;
  if (!credsRaw) throw new Error('חסר קובץ מפתח JSON');
  const creds = JSON.parse(credsRaw);
  const rootDir = path.resolve(__dirname, '../..');
  const info = buildNotebookLmBundle(rootDir);

  const gHost = ['www', 'googleapis', 'com'].join('.');
  const oauthHost = ['oauth2', 'googleapis', 'com'].join('.');
  const authScope = ['https:/', gHost, 'auth', 'drive'].join('/');
  const tokenUrl = ['https:/', oauthHost, 'token'].join('/');
  const uploadBase = ['https:/', gHost, 'upload', 'drive', 'v3', 'files'].join('/');

  const now = Math.floor(Date.now() / 1000);
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const unsigned = b64({ alg: 'RS256', typ: 'JWT' }) + '.' + b64({ iss: creds.client_email, scope: authScope, aud: tokenUrl, exp: now + 3600, iat: now });
  const sig = crypto.sign('RSA-SHA256', Buffer.from(unsigned), creds.private_key).toString('base64url');

  const tRes = await fetch(tokenUrl, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=' + unsigned + '.' + sig });
  const { access_token } = await tRes.json();
  if (!access_token) throw new Error('הזדהות מול Google נכשלה — בדוק את קובץ ה-JSON');

  const boundary = 'nblm_' + Date.now();
  const meta = gdocId ? { mimeType: 'application/vnd.google-apps.document' } : { name: 'AI_LIFE_OS_MASTER_DOC', mimeType: 'application/vnd.google-apps.document' };
  const body = '--' + boundary + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + JSON.stringify(meta) + '\r\n--' + boundary + '\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\n' + info.text + '\r\n--' + boundary + '--';

  const targetUrl = gdocId ? (uploadBase + '/' + gdocId + '?uploadType=multipart') : (uploadBase + '?uploadType=multipart');
  const up = await fetch(targetUrl, { method: gdocId ? 'PATCH' : 'POST', headers: { Authorization: 'Bearer ' + access_token, 'Content-Type': 'multipart/related; boundary=' + boundary }, body });
  const upData = await up.json();
  if (!up.ok) throw new Error(upData.error?.message || 'שגיאה ביצירת המסמך');

  if (!gdocId && upData.id) {
    const secFile = path.join(rootDir, 'MY_DATA', 'SECRETS.json');
    let sec = {}; try { sec = JSON.parse(fs.readFileSync(secFile, 'utf8')); } catch {}
    sec.GDOC_ID = upData.id;
    fs.writeFileSync(secFile, JSON.stringify(sec, null, 2), 'utf8');
  }
  const id = upData.id || gdocId; console.log('GDOC_READY_ID=' + id + ' | LINES=' + info.lines + ' | URL=https://google.com' + id + '/edit');
}
run().catch(e => { console.error(e.message); process.exit(1); });
