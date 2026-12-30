/* GLOBAL_TASKS_DEDUP_NORMALIZER */
function normalizeTasksPayload(payload) {
  const isArr = Array.isArray(payload);
  const list = isArr ? payload : (payload && Array.isArray(payload.tasks) ? payload.tasks : null);
  if (!list) return payload;
  const rank = { "הושלם": 5, "DONE": 5, "בוטלה": 4, "CANCELED": 4, "בבדיקת QA": 3, "בתהליך": 2, "פתוח": 1 };
  const byId = new Map();
  const result = [];
  for (const item of list) {
    if (!item || typeof item !== "object") continue;
    if (!item.id) { result.push(item); continue; }
    if (!byId.has(item.id)) {
      byId.set(item.id, item);
      result.push(item);
    } else {
      const prev = byId.get(item.id);
      const rPrev = rank[String(prev.status || "").trim()] || 0;
      const rCurr = rank[String(item.status || "").trim()] || 0;
      const winner = rCurr >= rPrev ? Object.assign({}, prev, item) : Object.assign({}, item, prev);
      byId.set(item.id, winner);
      const idx = result.indexOf(prev);
      if (idx !== -1) result[idx] = winner;
    }
  }
  return isArr ? result : Object.assign({}, payload, { tasks: result });
}

// === DEBOUNCED AUTO-VAULT SYNC (5s) ===
let _syncTimer = null;
function scheduleVaultSync() {
  clearTimeout(_syncTimer);
  _syncTimer = setTimeout(() => {
    try { require('./cloud_drive_sync').syncVaultToDrive().catch(() => {}); } catch {}
    try {
      const gh = require('./github');
      const tok = process.env.GITHUB_TOKEN || module.exports.readJson('SECRETS.json', {}).GITHUB_TOKEN;
      if (tok && typeof gh.syncFilesViaHttps === 'function') {
        gh.syncFilesViaHttps(tok, ['MY_DATA/TASKS_DB.json', 'MY_DATA/USER_MEMORY.md', 'MY_DATA/CHAT_MEMORY.json', 'MY_DATA/LESSONS_LEARNED.json', 'MY_DATA/SYSTEM_STATE.md']).catch(() => {});
      }
    } catch {}
  }, 800);
}
const fs = require('fs'), path = require('path');
const DATA = path.join(__dirname, '..', '..', 'MY_DATA');
const clean = s => s.replace(/^\uFEFF/, '');

// === SOFT-DELETE / ARCHIVE POLICY (ROAD-001) ===
function softDeleteToArchive(relPath) {
  const fs = require('fs'), path = require('path');
  const baseDir = path.resolve(__dirname, '../../MY_DATA');
  const src = path.resolve(baseDir, relPath);
  if (!fs.existsSync(src)) return false;
  const archDir = path.join(baseDir, 'archive');
  fs.mkdirSync(archDir, { recursive: true });
  const dest = path.join(archDir, Date.now() + '_' + path.basename(src));
  fs.renameSync(src, dest);
  return dest;
}
/* UNIFIED_TASKS_READER_SSOT */
function normalizeTasksList(data) {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.tasks)) return data.tasks;
  return [];
}
function getOpenTasks() {
  const closed = new Set(["הושלם", "DONE", "בוטלה", "בוטל", "CANCELED", "מושהה (PAUSED)"]);
  return normalizeTasksList(module.exports.readJson("TASKS_DB.json", [])).filter(t => t && !closed.has(String(t.status || "").trim()));
}
module.exports = { getOpenTasks, normalizeTasksList, softDeleteToArchive,
  readJson: (f, fb) => {
    try {
      const p = path.join(DATA, f);
      const fileData = fs.existsSync(p) ? JSON.parse(clean(fs.readFileSync(p, 'utf8'))) : fb;
      if (f === 'SECRETS.json' && fileData && typeof fileData === 'object' && !Array.isArray(fileData)) {
        const envOverlay = {};
        for (const k of ['GEMINI_API_KEY', 'OPENAI_API_KEY', 'GROQ_API_KEY', 'ANTHROPIC_API_KEY', 'GITHUB_TOKEN', 'MCP_ACCESS_TOKEN']) {
          if (process.env[k] && String(process.env[k]).trim()) envOverlay[k] = String(process.env[k]).trim();
        }
        const cleanFile = {};
        for (const [k, v] of Object.entries(fileData)) {
          if (v !== '' && v !== null && v !== undefined) cleanFile[k] = v;
        }
        return Object.assign(envOverlay, cleanFile);
      }
      return fileData;
    } catch { return fb; }
  },
  writeJson: (f, d) => { const outData = f === 'TASKS_DB.json' ? normalizeTasksPayload(d) : d; fs.writeFileSync(path.join(DATA, f), JSON.stringify(outData, null, 2), 'utf8'); if (f !== 'SECRETS.json') scheduleVaultSync(); },
  readText: (f) => { try { const p = path.join(DATA, f); return fs.existsSync(p) ? clean(fs.readFileSync(p, 'utf8')) : ''; } catch { return ''; } },
  appendText: (f, t) => { try { fs.appendFileSync(path.join(DATA, f), t, 'utf8'); scheduleVaultSync(); } catch {} }
};
