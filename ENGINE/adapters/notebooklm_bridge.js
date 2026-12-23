const fs = require('fs');
const path = require('path');

function buildNotebookLmBundle(rootDir) {
  const parts = ['# AI LIFE OS & PROD-001 — UNIFIED SYSTEM BRAIN (LIVE CONTEXT)\nGenerated: ' + new Date().toISOString() + '\n'];
  const addFile = (rel) => {
    const full = path.join(rootDir, rel);
    if (fs.existsSync(full) && fs.statSync(full).isFile()) {
      parts.push('\n---\n### [SOURCE: ' + rel + ']\n\n' + fs.readFileSync(full, 'utf8'));
    }
  };

  ['GEMINI.md', 'MY_DATA/PRODUCT_BIBLE.md', 'MY_DATA/SYSTEM_STATE.md', 'MY_DATA/ADMIN_ROADMAP.md', 'MY_DATA/RUN_LOG.md', 'ENGINE/BRAND_CONFIG.json'].forEach(addFile);

  const scanDir = (relDir, exts) => {
    const abs = path.join(rootDir, relDir);
    if (!fs.existsSync(abs)) return;
    for (const f of fs.readdirSync(abs)) {
      if (f.startsWith('.') || f.includes('LIVE_CONTEXT') || f.includes('NOTEBOOKLM_MASTER')) continue;
      if (exts.some(e => f.endsWith(e))) addFile(relDir + '/' + f);
    }
  };

  scanDir('DOCS', ['.md']);
  scanDir('ENGINE', ['.js', '.html', '.md']);
  scanDir('ENGINE/adapters', ['.js']);

  let fullText = parts.join('\n').replace(/(AIza[0-9A-Za-z_-]{20,}|ghp_[0-9A-Za-z]{20,}|sk-[0-9A-Za-z]{20,}|nblm_[0-9a-f]{20,})/g, '[REDACTED]');
  const outPath = path.join(rootDir, 'DOCS', 'AI_LIFE_OS_LIVE_CONTEXT.md');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, fullText, 'utf8');
  return { outPath: 'DOCS/AI_LIFE_OS_LIVE_CONTEXT.md', bytes: Buffer.byteLength(fullText, 'utf8'), lines: fullText.split('\n').length, text: fullText };
}

module.exports = { buildNotebookLmBundle };
