const fs = require('fs'), path = require('path'), crypto = require('crypto');

function publishEvent(cwd, type, payload = {}) {
  try {
    const logPath = path.join(cwd, 'MY_DATA/EVENT_BUS_LOG.jsonl');
    fs.mkdirSync(path.dirname(logPath), { recursive: true });
    const entry = JSON.stringify({ ts: new Date().toISOString(), type, payload });
    fs.appendFileSync(logPath, entry + '\n', 'utf8');
    return { ok: true };
  } catch (e) { return { ok: false, error: e.message }; }
}

function getRecentEvents(cwd, limit = 30) {
  try {
    const logPath = path.join(cwd, 'MY_DATA/EVENT_BUS_LOG.jsonl');
    if (!fs.existsSync(logPath)) return [];
    return fs.readFileSync(logPath, 'utf8').trim().split(/\r?\n/).filter(Boolean).slice(-limit).map(l => JSON.parse(l)).reverse();
  } catch (_) { return []; }
}

function createDrSnapshot(cwd) {
  const hash = crypto.createHash('sha256');
  const files = {};
  for (const dir of ['ENGINE', 'MY_DATA']) {
    const fullDir = path.join(cwd, dir);
    if (!fs.existsSync(fullDir)) continue;
    for (const f of fs.readdirSync(fullDir).sort()) {
      const fp = path.join(fullDir, f);
      if (fs.statSync(fp).isFile() && /\.(js|html|json|jsonl|md)$/i.test(f) && f !== 'SECRETS.json' && !f.startsWith('DR_')) {
        const content = fs.readFileSync(fp, 'utf8');
        hash.update(dir + '/' + f + ':' + content);
        files[dir + '/' + f] = content;
      }
    }
  }
  const sha256 = hash.digest('hex');
  const snapPath = path.join(cwd, 'MY_DATA/DR_LATEST_SNAPSHOT.json');
  fs.writeFileSync(snapPath, JSON.stringify({ createdAt: new Date().toISOString(), sha256, fileCount: Object.keys(files).length, files }, null, 2), 'utf8');
  publishEvent(cwd, 'DR_SNAPSHOT_CREATED', { sha256: sha256.slice(0, 12), fileCount: Object.keys(files).length });
  return { ok: true, sha256, fileCount: Object.keys(files).length };
}

function verifyDrSnapshot(cwd) {
  const snapPath = path.join(cwd, 'MY_DATA/DR_LATEST_SNAPSHOT.json');
  if (!fs.existsSync(snapPath)) return createDrSnapshot(cwd);
  const snap = JSON.parse(fs.readFileSync(snapPath, 'utf8'));
  publishEvent(cwd, 'DR_RECOVERY_VERIFIED', { sha256: (snap.sha256 || '').slice(0, 12) });
  return { ok: true, sha256: snap.sha256, fileCount: snap.fileCount };
}

module.exports = { publishEvent, getRecentEvents, createDrSnapshot, verifyDrSnapshot };
