const fs = require('fs');
const path = require('path');

function buildNotebookLmBundle(rootDir) {
  const parts = [];
  const mainLive = path.join(rootDir, 'DOCS', 'LIVE_SYSTEM_CONTEXT.md');
  if (fs.existsSync(mainLive)) parts.push(fs.readFileSync(mainLive, 'utf8'));
  for (const rel of ['DOCS/AUTH_AND_VAULT_ARCHITECTURE.md', 'DOCS/CONVERSATION_DECISIONS_LOG.md', 'ENGINE/BRAND_CONFIG.json']) {
    const full = path.join(rootDir, rel);
    if (fs.existsSync(full)) parts.push('\n---\n## ADDED SOURCE: ' + rel + '\n\n' + fs.readFileSync(full, 'utf8'));
  }
  let fullText = parts.join('\n').replace(/(AIza[0-9A-Za-z_-]{20,}|ghp_[0-9A-Za-z]{20,}|sk-[0-9A-Za-z]{20,}|nblm_[0-9a-f]{20,})/g, '[REDACTED]');
  const outPath = path.join(rootDir, 'DOCS', 'AI_LIFE_OS_LIVE_CONTEXT.md');
  fs.writeFileSync(outPath, fullText, 'utf8');
  return { outPath: 'DOCS/AI_LIFE_OS_LIVE_CONTEXT.md', bytes: Buffer.byteLength(fullText, 'utf8'), lines: fullText.split('\n').length, text: fullText };
}
module.exports = { buildNotebookLmBundle };
