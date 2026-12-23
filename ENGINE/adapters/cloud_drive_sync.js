const fs = require('fs'), path = require('path'), crypto = require('crypto'), store = require('./storage');
const ROOT_DIR = path.resolve(__dirname, '../..');
function encryptBuffer(buf, pass) {
  const key = crypto.createHash('sha256').update(pass).digest();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const enc = Buffer.concat([cipher.update(buf), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), enc]).toString('base64');
}
async function syncVaultToDrive() {
  const sec = store.readJson('SECRETS.json', {});
  const token = process.env.GOOGLE_DRIVE_TOKEN || sec.GOOGLE_DRIVE_TOKEN;
  const vaultSecret = process.env.MCP_ACCESS_TOKEN || sec.MCP_ACCESS_TOKEN || 'lifeos-default-key';
  const files = ['MY_DATA/TASKS_DB.json', 'MY_DATA/USER_MEMORY.md', 'DOCS/LIVE_SYSTEM_CONTEXT.md', 'DOCS/ROADMAP.md'];
  const bundle = {};
  for (const rel of files) { const full = path.join(ROOT_DIR, rel); if (fs.existsSync(full)) bundle[rel] = fs.readFileSync(full, 'utf8'); }
  const encData = encryptBuffer(Buffer.from(JSON.stringify(bundle), 'utf8'), vaultSecret);
  const snapDir = path.join(ROOT_DIR, 'MY_DATA', 'vault_snapshots');
  fs.mkdirSync(snapDir, { recursive: true });
  fs.writeFileSync(path.join(snapDir, 'VAULT_LATEST.enc'), encData, 'utf8');
  if (!token) return { ok: true, mode: 'local-encrypted-snapshot', file: 'MY_DATA/vault_snapshots/VAULT_LATEST.enc' };
  const meta = JSON.stringify({ name: 'AI_LIFE_OS_VAULT.enc', mimeType: 'application/octet-stream' });
  const bnd = 'lifeos_sync_' + Date.now();
  const body = '--' + bnd + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + meta + '\r\n--' + bnd + '\r\nContent-Type: text/plain\r\n\r\n' + encData + '\r\n--' + bnd + '--';
  const r = await fetch('https://googleapis.com', { method: 'POST', headers: { 'Authorization': 'Bearer ' + token, 'Content-Type': 'multipart/related; boundary=' + bnd }, body });
  return { ok: r.ok, status: r.status, mode: 'google-drive-encrypted-sync' };
}
module.exports = { syncVaultToDrive, encryptBuffer };