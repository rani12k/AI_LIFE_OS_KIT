const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { buildNotebookLmBundle } = require('../adapters/notebooklm_bridge');
async function run() {
  const gdocId = process.env.GDOC_ID, credsRaw = process.env.GDRIVE_CREDENTIALS_JSON;
  if (!gdocId || !credsRaw) throw new Error('Missing GDOC_ID or GDRIVE_CREDENTIALS_JSON');
  const creds = JSON.parse(credsRaw);
  const rootDir = path.resolve(__dirname, '../..');
  const info = buildNotebookLmBundle(rootDir);
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const unsigned = b64({ alg: 'RS256', typ: 'JWT' }) + '.' + b64({ iss: creds.client_email, scope: 'https://googleapis.com', aud: 'https://googleapis.com', exp: now + 3600, iat: now });
  const sig = crypto.sign('RSA-SHA256', Buffer.from(unsigned), creds.private_key).toString('base64url');
  const tRes = await fetch('https://googleapis.com', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=' + unsigned + '.' + sig });
  const { access_token } = await tRes.json();
  if (!access_token) throw new Error('OAuth failed');
  const boundary = 'nblm_' + Date.now();
  const body = '--' + boundary + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + JSON.stringify({ mimeType: 'application/vnd.google-apps.document' }) + '\r\n--' + boundary + '\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\n' + info.text + '\r\n--' + boundary + '--';
  const up = await fetch('https://googleapis.com' + gdocId + '?uploadType=multipart', { method: 'PATCH', headers: { Authorization: 'Bearer ' + access_token, 'Content-Type': 'multipart/related; boundary=' + boundary }, body });
  console.log('Google Doc Updated:', up.status, 'Lines:', info.lines);
  if (!up.ok) process.exit(1);
}
run();
