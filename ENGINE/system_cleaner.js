const fs = require('fs'), path = require('path');
function cleanUnusedSystemArtifacts(rootDir) {
  const report = { removedFiles: [], cleanedUiBlocks: [] };
  const junkPatterns = [/^\.tmp_/, /^update_task.*\.js$/, /^finalize_task\.js$/, /^merge_tasks\.js$/, /_patch\.json$/];
  for (const f of fs.readdirSync(rootDir)) {
    if (junkPatterns.some(rx => rx.test(f))) {
      try { fs.unlinkSync(path.join(rootDir, f)); report.removedFiles.push(f); } catch (_) {}
    }
  }
  const htmlPath = path.join(rootDir, 'ENGINE', 'DASHBOARD.html');
  let html = fs.readFileSync(htmlPath, 'utf8');
  const wizStart = html.indexOf('<div id="wizard"');
  const wizEnd = html.indexOf('<div id="gHdr"');
  if (wizStart !== -1 && wizEnd > wizStart) {
    html = html.slice(0, wizStart) + html.slice(wizEnd);
    report.cleanedUiBlocks.push('Removed dead #wizard onboarding HTML block');
  }
  html = html.replace(/<button[^>]*>\s*Legacy\s*<\/button>/gi, '');
  if (!html.includes('HIDE_LEGACY_BTN')) {
    html = html.replace('</style>', '/* HIDE_LEGACY_BTN */ [data-mode="legacy"], #gLegacyBtn { display: none !important; }\n</style>');
  }
  for (const m of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)) new Function(m[1]);
  fs.writeFileSync(htmlPath, html, 'utf8');
  return report;
}
module.exports = { cleanUnusedSystemArtifacts };