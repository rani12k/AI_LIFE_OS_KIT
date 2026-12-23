const fs = require('fs');
const path = require('path');

function buildNotebookLmBundle(rootDir) {
  const listDir = (dir) => fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => !f.startsWith('.')) : [];
  const sections = [
    '# AI Life OS & PROD-001 — LIVE_SYSTEM_CONTEXT & Master Knowledge',
    'Generated: ' + new Date().toISOString(),
    '',
    '## 1. LIVE_SYSTEM_CONTEXT (Module & File Tree)',
    '- ENGINE: ' + listDir(path.join(rootDir, 'ENGINE')).join(', '),
    '- ADAPTERS: ' + listDir(path.join(rootDir, 'ENGINE', 'adapters')).join(', '),
    '- DOCS: ' + listDir(path.join(rootDir, 'DOCS')).join(', '),
    ''
  ];

  // סיכום משימות פעילות (ללא נתונים רגישים)
  try {
    const tRaw = JSON.parse(fs.readFileSync(path.join(rootDir, 'MY_DATA', 'TASKS_DB.json'), 'utf8'));
    const tasks = (Array.isArray(tRaw) ? tRaw : (tRaw.tasks || [])).filter(t => !t.done).slice(0, 15);
    if (tasks.length) {
      sections.push('## 2. Active System Tasks', ...tasks.map(t => '- [' + (t.category || 'General') + '] ' + (t.title || t.text)), '');
    }
  } catch {}

  const fixed = ['LIVE_SYSTEM_CONTEXT.md', 'DOCS/LIVE_SYSTEM_CONTEXT.md', 'SYSTEM_STATE.md', 'PRODUCT_BIBLE.md', 'ENGINE/BRAND_CONFIG.json'];
  const docs = listDir(path.join(rootDir, 'DOCS')).filter(f => f.endsWith('.md') && !f.startsWith('NOTEBOOKLM_MASTER')).map(f => 'DOCS/' + f);

  for (const rel of Array.from(new Set([...fixed, ...docs]))) {
    const full = path.join(rootDir, rel);
    if (fs.existsSync(full)) {
      sections.push('---', '## SOURCE: ' + rel, '', fs.readFileSync(full, 'utf8'), '');
    }
  }

  let bundle = sections.join('\n').replace(/(AIza[0-9A-Za-z_-]{20,}|ghp_[0-9A-Za-z]{20,}|sk-[0-9A-Za-z]{20,})/g, '[REDACTED]');
  const outTxt = path.join(rootDir, 'DOCS', 'AI_LIFE_OS_LIVE_CONTEXT.txt');
  fs.writeFileSync(outTxt, bundle, 'utf8');
  return { outPath: 'DOCS/AI_LIFE_OS_LIVE_CONTEXT.txt', bytes: Buffer.byteLength(bundle, 'utf8'), text: bundle };
}

module.exports = { buildNotebookLmBundle };
