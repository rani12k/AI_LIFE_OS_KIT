const fs = require('fs');
const path = require('path');

function buildNotebookLmBundle(rootDir) {
  const sections = [
    '# AI Life OS & PROD-001 Blueprint — Master Knowledge Base for NotebookLM',
    'Generated at: ' + new Date().toISOString(),
    ''
  ];
  const candidates = [
    'DOCS/AUTH_AND_VAULT_ARCHITECTURE.md',
    'DOCS/CONVERSATION_DECISIONS_LOG.md',
    'DOCS/APP_BLUEPRINT_TEMPLATE.md',
    'PRODUCT_BIBLE.md',
    'SYSTEM_STATE.md',
    'ENGINE/BRAND_CONFIG.json'
  ];
  for (const rel of candidates) {
    const full = path.join(rootDir, rel);
    if (fs.existsSync(full)) {
      sections.push('---', '## SOURCE FILE: ' + rel, '', fs.readFileSync(full, 'utf8'), '');
    }
  }
  const outPath = path.join(rootDir, 'DOCS', 'NOTEBOOKLM_MASTER_KNOWLEDGE.md');
  const bundle = sections.join('\n');
  fs.writeFileSync(outPath, bundle, 'utf8');
  fs.writeFileSync(path.join(rootDir, 'DOCS', 'NOTEBOOKLM_MASTER_KNOWLEDGE.txt'), bundle, 'utf8'); return { outPath: 'DOCS/NOTEBOOKLM_MASTER_KNOWLEDGE.txt', bytes: Buffer.byteLength(bundle, 'utf8') };
}

module.exports = { buildNotebookLmBundle };
