// NODE: conflict_scanner.js
const vm = require('vm');
const fs = require('fs');

function scanPatch(code, targetFile) {
  const issues = [];
  const raw = String(code || '');
  if (!raw.trim()) {
    issues.push({ level: 'BLOCK', msg: 'Empty patch payload' });
    return { ok: false, issues };
  }
  if (!/^\s*\/\/\s*NODE/i.test(raw)) {
    issues.push({ level: 'BLOCK', msg: 'Atomic Gate: // NODE header required on line 1' });
  }
  try {
    new vm.Script(raw, { filename: targetFile || 'patch.js' });
  } catch (e) {
    issues.push({ level: 'BLOCK', msg: 'SyntaxError: ' + e.message });
  }
  if (targetFile && fs.existsSync(targetFile)) {
    const existing = fs.readFileSync(targetFile, 'utf8');
    if (existing.length > 5000 && raw.length < 200 && /writeFileSync/.test(raw) && !/readFileSync/.test(raw)) {
      issues.push({ level: 'WARN', msg: 'Potential full overwrite of large file without read-merge' });
    }
  }
  const blocked = issues.some(i => i.level === 'BLOCK');
  return { ok: !blocked, issues };
}

module.exports = { scanPatch };
