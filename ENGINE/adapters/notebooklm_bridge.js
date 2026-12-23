const fs = require('fs');
const path = require('path');

function buildNotebookLmBundle(rootDir) {
  const listDir = (dir) => fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => !f.startsWith('.')) : [];
  const sections = [
    '# AI Life OS & PROD-001 — LIVE_SYSTEM_CONTEXT & Master Knowledge',
    'Generated: ' + new Date().toISOString(),
    '',
    '## 1. LIVE_SYSTEM_CONTEXT (System Topology)',
    '- ENGINE: ' + listDir(path.join(rootDir, 'ENGINE')).join(', '),
    '- ADAPTERS: ' + listDir(path.join(rootDir, 'ENGINE', 'adapters')).join(', '),
    '- DOCS: ' + listDir(path.join(rootDir, 'DOCS')).join(', '),
    ''
  ];

  try {
    const tRaw = JSON.parse(fs.readFileSync(path.join(rootDir, 'MY_DATA', 'TASKS_DB.json'), 'utf8'));
    const tasks = (Array.isArray(tRaw) ? tRaw : (tRaw.tasks || [])).filter(t => !t.done).slice(0, 20);
    if (tasks.length) {
      sections.push('## 2. Active System Tasks', ...tasks.map(t => '- [' + (t.category || 'General') + '] ' + (t.title || t.text)), '');
    }
  } catch {}

  const realSources = ['GEMINI.md', 'MY_DATA/PRODUCT_BIBLE.md', 'MY_DATA/SYSTEM_STATE.md', 'MY_DATA/ADMIN_ROADMAP.md', 'ENGINE/BRAND_CONFIG.json'];
  const docs = listDir(path.join(rootDir, 'DOCS')).filter(f => f.endsWith('.md') && !f.startsWith('NOTEBOOKLM_MASTER') && !f.startsWith('AI_LIFE_OS_LIVE')).map(f => 'DOCS/' + f);

  for (const rel of Array.from(new Set([...realSources, ...docs]))) {
    const full = path.join(rootDir, rel);
    if (fs.existsSync(full)) sections.push('---', '## SOURCE: ' + rel, '', fs.readFileSync(full, 'utf8'), '');
  }

  let bundle = sections.join('\n').replace(/(AIza[0-9A-Za-z_-]{20,}|ghp_[0-9A-Za-z]{20,}|sk-[0-9A-Za-z]{20,}|nblm_[0-9a-f]{20,})/g, '[REDACTED]');
  const outMd = path.join(rootDir, 'DOCS', 'AI_LIFE_OS_LIVE_CONTEXT.md');
  fs.writeFileSync(outMd, bundle, 'utf8');
  return { outPath: 'DOCS/AI_LIFE_OS_LIVE_CONTEXT.md', bytes: Buffer.byteLength(bundle, 'utf8'), text: bundle };
}

module.exports = { buildNotebookLmBundle };
