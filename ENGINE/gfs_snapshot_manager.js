const fs = require('fs'), path = require('path');
const TIERS = [
  { name: 'RECENT', count: 5, minMs: 2 * 60 * 1000 },
  { name: 'HOURLY', count: 8, minMs: 60 * 60 * 1000 },
  { name: 'DAILY', count: 7, minMs: 24 * 60 * 60 * 1000 },
  { name: 'BIWEEKLY', count: 2, minMs: 14 * 24 * 60 * 60 * 1000 },
  { name: 'MONTHLY', count: 2, minMs: 30 * 24 * 60 * 60 * 1000 },
  { name: 'QUARTERLY', count: 1, minMs: 90 * 24 * 60 * 60 * 1000 },
  { name: 'YEARLY', count: 1, minMs: 365 * 24 * 60 * 60 * 1000 }
];
function writeLayerInPlace(layerDir, filesMap) {
  fs.mkdirSync(layerDir, { recursive: true });
  for (const [rel, content] of Object.entries(filesMap)) {
    const dest = path.join(layerDir, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, content);
  }
}
function recordGfsSnapshot(cwd, summary, changedFiles, healthy = true) {
  const baseDir = path.join(cwd, 'MY_DATA/SNAPSHOTS');
  fs.mkdirSync(baseDir, { recursive: true });
  const idxPath = path.join(baseDir, 'INDEX.json');
  const index = fs.existsSync(idxPath) ? JSON.parse(fs.readFileSync(idxPath, 'utf8')) : { architecture: 'SEPARATED_APP_AND_DATA_GFS_7TIER', lastTierTs: {}, slots: {} };
  const now = Date.now(), iso = new Date(now).toISOString();
  const appMap = {}, dataMap = {};
  for (const f of fs.readdirSync(path.join(cwd, 'ENGINE'))) { if (/\.(js|html)$/i.test(f)) appMap['ENGINE/' + f] = fs.readFileSync(path.join(cwd, 'ENGINE', f)); }
  for (const mf of ['TASKS_DB.json', 'CAPABILITIES_CATALOG.json', 'LESSONS_LEARNED.json', 'SYSTEM_GRAPH.json']) { const p = path.join(cwd, 'MY_DATA', mf); if (fs.existsSync(p)) dataMap['MY_DATA/' + mf] = fs.readFileSync(p); }
  const updatedSlots = [];
  for (const t of TIERS) {
    const last = index.lastTierTs[t.name] || 0;
    if (now - last >= t.minMs) {
      const ptrKey = t.name + '_PTR';
      const nextNum = ((index.lastTierTs[ptrKey] || 0) % t.count) + 1;
      const slotId = t.name + '_' + String(nextNum).padStart(2, '0');
      const slotRoot = path.join(baseDir, slotId);
      writeLayerInPlace(path.join(slotRoot, 'APP_CODE'), appMap);
      writeLayerInPlace(path.join(slotRoot, 'USER_DATA'), dataMap);
      index.lastTierTs[t.name] = now;
      index.lastTierTs[ptrKey] = nextNum;
      index.slots[slotId] = { slotId, tier: t.name, timestamp: iso, epochMs: now, healthy, summary: summary || 'System Checkpoint', appFilesCount: Object.keys(appMap).length, dataFilesCount: Object.keys(dataMap).length, changedFiles: changedFiles || [] };
      updatedSlots.push(slotId);
    }
  }
  fs.writeFileSync(idxPath, JSON.stringify(index, null, 2), 'utf8');
  return updatedSlots;
}
function recommendRestorePoint(cwd, targetIsoOrMs) {
  const idxPath = path.join(cwd, 'MY_DATA/SNAPSHOTS/INDEX.json');
  if (!fs.existsSync(idxPath)) return { ok: false, error: 'No snapshots index found' };
  const index = JSON.parse(fs.readFileSync(idxPath, 'utf8'));
  const targetMs = targetIsoOrMs ? new Date(targetIsoOrMs).getTime() : Date.now();
  const all = Object.values(index.slots || {}).filter(s => s.healthy !== false).sort((a, b) => b.epochMs - a.epochMs);
  const beforeTarget = all.filter(s => s.epochMs <= targetMs);
  return { ok: true, defaultMode: 'CODE_ONLY (Preserves 100% of current USER_DATA)', idealRecommendation: beforeTarget[0] || all[0] || null, alternatives: all.slice(0, 12) };
}
function restoreFromSlot(cwd, slotId, mode = 'CODE_ONLY') {
  const slotRoot = path.join(cwd, 'MY_DATA/SNAPSHOTS', slotId);
  if (!fs.existsSync(slotRoot)) throw new Error('Slot not found: ' + slotId);
  recordGfsSnapshot(cwd, 'Pre-Restore Safety Backup before ' + slotId, [], true);
  const restored = [];
  if (mode === 'CODE_ONLY' || mode === 'FULL_RESTORE') {
    const appDir = path.join(slotRoot, 'APP_CODE/ENGINE');
    if (fs.existsSync(appDir)) { for (const f of fs.readdirSync(appDir)) { fs.copyFileSync(path.join(appDir, f), path.join(cwd, 'ENGINE', f)); restored.push('ENGINE/' + f); } }
  }
  if (mode === 'DATA_ONLY' || mode === 'FULL_RESTORE') {
    const dataDir = path.join(slotRoot, 'USER_DATA/MY_DATA');
    if (fs.existsSync(dataDir)) { for (const f of fs.readdirSync(dataDir)) { fs.copyFileSync(path.join(dataDir, f), path.join(cwd, 'MY_DATA', f)); restored.push('MY_DATA/' + f); } }
  }
  return { ok: true, slotId, mode, userDataPreserved: mode === 'CODE_ONLY', restoredCount: restored.length };
}
module.exports = { recordGfsSnapshot, recommendRestorePoint, restoreFromSlot, TIERS };
