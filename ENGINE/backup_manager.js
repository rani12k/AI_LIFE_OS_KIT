const fs = require('fs'), path = require('path'), crypto = require('crypto');

function createSystemSnapshot(rootDir, reason = 'manual') {
  const dataDir = path.join(rootDir, 'MY_DATA');
  const backupDir = path.join(dataDir, 'system_backups');
  fs.mkdirSync(backupDir, { recursive: true });

  const files = {};
  for (const f of fs.readdirSync(dataDir)) {
    const full = path.join(dataDir, f);
    if (fs.statSync(full).isFile() && f !== 'SECRETS.json' && !f.startsWith('_tmp') && !f.startsWith('_chk')) {
      files[f] = fs.readFileSync(full, 'utf8');
    }
  }

  const payload = JSON.stringify(files);
  const checksum = crypto.createHash('sha256').update(payload).digest('hex');
  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  const snapId = 'SNAP_' + ts;
  const snapObj = { snapId, createdAt: new Date().toISOString(), reason, fileCount: Object.keys(files).length, checksum, files };

  const relPath = 'MY_DATA/system_backups/' + snapId + '.json';
  fs.writeFileSync(path.join(rootDir, relPath), JSON.stringify(snapObj, null, 2), 'utf8');

  // שמירת מקסימום 15 גיבויים מקומיים אחרונים
  const all = fs.readdirSync(backupDir).filter(x => x.startsWith('SNAP_')).sort();
  while (all.length > 15) {
    try { fs.unlinkSync(path.join(backupDir, all.shift())); } catch (_) {}
  }
  return { snapId, relPath, fileCount: snapObj.fileCount, checksum };
}

function listSystemSnapshots(rootDir) {
  const backupDir = path.join(rootDir, 'MY_DATA', 'system_backups');
  if (!fs.existsSync(backupDir)) return [];
  return fs.readdirSync(backupDir).filter(x => x.startsWith('SNAP_') && x.endsWith('.json')).sort().reverse().map(f => {
    try {
      const d = JSON.parse(fs.readFileSync(path.join(backupDir, f), 'utf8'));
      return { snapId: d.snapId, createdAt: d.createdAt, reason: d.reason, fileCount: d.fileCount, checksum: d.checksum };
    } catch (_) { return null; }
  }).filter(Boolean);
}


function restoreSystemSnapshot(rootDir, snapId) {
  const dataDir = path.join(rootDir, 'MY_DATA');
  const snapFile = path.join(dataDir, 'system_backups', snapId + '.json');
  if (!fs.existsSync(snapFile)) throw new Error('Snapshot not found: ' + snapId);

  const snapObj = JSON.parse(fs.readFileSync(snapFile, 'utf8'));
  const calcHash = crypto.createHash('sha256').update(JSON.stringify(snapObj.files || {})).digest('hex');
  if (snapObj.checksum && calcHash !== snapObj.checksum) {
    throw new Error('DR INTEGRITY BLOCKED: SHA-256 checksum mismatch for ' + snapId);
  }

  // יצירת גיבוי הצלה אוטומטי לפני דריסת הקבצים
  const safetySnap = createSystemSnapshot(rootDir, 'pre_restore_safety');

  const restored = [];
  for (const [fname, content] of Object.entries(snapObj.files || {})) {
    if (fname.includes('..') || fname.includes('/') || fname.includes('\\')) continue;
    fs.writeFileSync(path.join(dataDir, fname), content, 'utf8');
    restored.push(fname);
  }
  return { ok: true, snapId, restoredCount: restored.length, safetySnapId: safetySnap.snapId };
}

module.exports = { createSystemSnapshot, listSystemSnapshots, restoreSystemSnapshot };

