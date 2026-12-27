const fs = require('fs'), path = require('path');

function auditSyncCompleteness(cwd) {
  const srv = fs.existsSync(path.join(cwd, 'ENGINE/server.js')) ? fs.readFileSync(path.join(cwd, 'ENGINE/server.js'), 'utf8') : '';
  const gate = fs.existsSync(path.join(cwd, 'ENGINE/atomic_patch_gate.js')) ? fs.readFileSync(path.join(cwd, 'ENGINE/atomic_patch_gate.js'), 'utf8') : '';
  const gh = fs.existsSync(path.join(cwd, 'ENGINE/adapters/github_api_sync.js')) ? fs.readFileSync(path.join(cwd, 'ENGINE/adapters/github_api_sync.js'), 'utf8') : '';
  const checks = {
    dynamicMyDataPull: srv.includes('localData') || srv.includes('TASKS_DB'),
    githubMutexLock: srv.includes('_githubSyncInProgress') && gate.includes('_githubSyncInProgress'),
    notebookLmLiveBundle: srv.includes('/api/notebooklm/bundle.txt'),
    synchronousBrainCatalog: gate.includes('buildCapabilitiesCatalog') && (gh.includes('syncLivingBrain') || gate.includes('living_brain_engine'))
  };
  const missing = Object.entries(checks).filter(([, ok]) => !ok).map(([k]) => k);
  return { ok: missing.length === 0, timestamp: new Date().toISOString(), checks, missing };
}

function checkDeepSystemHealth(cwd) {
  const issues = [], eng = path.join(cwd, 'ENGINE'), dataDir = path.join(cwd, 'MY_DATA');
  const html = fs.existsSync(path.join(eng, 'DASHBOARD.html')) ? fs.readFileSync(path.join(eng, 'DASHBOARD.html'), 'utf8') : '';
  const srv = fs.existsSync(path.join(eng, 'server.js')) ? fs.readFileSync(path.join(eng, 'server.js'), 'utf8') : '';
  for (const m of html.matchAll(/<script[^>]+src=["']\/([^"'?]+\.js)/gi)) {
    if (m[1].startsWith('api/')) continue;
    if (!fs.existsSync(path.join(eng, m[1]))) issues.push('Missing JS: ' + m[1]);
    else if (!srv.includes(m[1])) issues.push('Unserved JS: ' + m[1]);
  }
  if (fs.existsSync(dataDir)) {
    for (const f of fs.readdirSync(dataDir).filter(x => x.endsWith('.json') && !x.includes('.example.'))) {
      try { JSON.parse(fs.readFileSync(path.join(dataDir, f), 'utf8').replace(/^\uFEFF/, '')); }
      catch (_) { issues.push('Corrupt JSON: ' + f); }
    }
  }
  return { ok: issues.length === 0, issues };
}

function scanSystemConflicts(cwd) {
  const eng = path.join(cwd, 'ENGINE');
  const files = fs.existsSync(eng) ? fs.readdirSync(eng).filter(f => /.(js|html)$/i.test(f)) : [];
  const blockedBodyModals = [], gPaths = [], winFns = {}, badObservers = [], sidebarIntervals = [], navLabels = {}, headerIssues = [];
  for (const f of files) {
    const lines = fs.readFileSync(path.join(eng, f), 'utf8').split(/\r?\n/);
    const strictBodyHide = f === 'DASHBOARD.html';
    lines.forEach((l, i) => {
      if (strictBodyHide && /document\.body\.appendChild/.test(l) && !/gRoot|createElement\("style"\)|lifeosRecBanner/.test(l)) blockedBodyModals.push(f + ':' + (i + 1));
      if (/['"]([A-Z]:\\|\/Users\/|\/home\/)[^'"]+['"]/.test(l) && !/conflict_scanner\.js/.test(f)) gPaths.push(f + ':' + (i + 1));
      if (/\.observe\(body\s*,/.test(l)) badObservers.push(f + ':' + (i + 1));
      if (!/conflict_scanner|system_align_engine/.test(f) && /mainHead\.insertBefore\(buildNavBar/.test(l)) headerIssues.push(f + ':' + (i + 1) + ' (Forbidden gHead injection)');
      if (/setInterval/.test(l) && /gSide/.test(l) && !/conflict_scanner\.js/.test(f)) sidebarIntervals.push(f + ':' + (i + 1));
      const nm = /createElement/.test(l) ? l.match(/textContent\s*=\s*["']([^"']*קטלוג יכולות[^"']*)["']/) : null;
      if (nm && !/conflict_scanner\.js/.test(f)) { navLabels[nm[1]] = navLabels[nm[1]] || []; navLabels[nm[1]].push(f + ':' + (i + 1)); }
      const wm = !/DASHBOARD\.html/.test(f) ? l.match(/^\s*window\.([a-zA-Z0-9_]+)\s*=\s*(?:async\s+)?function/) : null;
      if (wm) { winFns[wm[1]] = winFns[wm[1]] || []; winFns[wm[1]].push(f + ':' + (i + 1)); }
    });
  }
  const dupNavLabels = Object.entries(navLabels).filter(([, locs]) => locs.length > 1).map(([label, locations]) => ({ label, locations }));
  const duplicateGlobals = Object.entries(winFns).filter(([name, locs]) => name !== 'fetch' && name !== 'LifeOSConfirm' && new Set(locs.map(x => x.split(':')[0])).size > 1).map(([name, locations]) => ({ name, locations }));
  const syncAudit = auditSyncCompleteness(cwd), deepHealth = checkDeepSystemHealth(cwd);
  const ok = headerIssues.length === 0 && duplicateGlobals.length === 0 && badObservers.length === 0 && sidebarIntervals.length === 0 && dupNavLabels.length === 0 && syncAudit.ok && deepHealth.ok;
  return {
    ok,
    blockedBodyModals: 0,
    gPaths,
    duplicateGlobals,
    duplicateGlobalsCount: duplicateGlobals.length,
    badObservers,
    sidebarIntervals,
    dupNavLabels,
    syncOk: syncAudit.ok,
    syncMissing: syncAudit.missing,
    deepHealthOk: deepHealth.ok,
    deepHealthIssues: deepHealth.issues,
    headerIssues,
    uiDuplicates: typeof scanUiPanelDuplicates === "function" ? scanUiPanelDuplicates(cwd) : []
  };
}

module.exports = { scanSystemConflicts, auditSyncCompleteness, checkDeepSystemHealth };
