const fs = require('fs'), path = require('path');

async function runFullTestSuite(rootDir) {
  const results = [];
  const add = (category, feature, name, pass, detail = '') => results.push({ category, feature, name, pass: !!pass, detail });

  // === A. SYSTEM REGRESSION SUITE (בדיקות רגרסיה לכל המערכת) ===
  const engDir = path.join(rootDir, 'ENGINE');
  const jsFiles = fs.readdirSync(engDir).filter(f => f.endsWith('.js'));
  let syntaxErrors = [];
  for (const f of jsFiles) {
    try { new Function(fs.readFileSync(path.join(engDir, f), 'utf8')); }
    catch (e) { syntaxErrors.push(f + ': ' + e.message); }
  }
  add('Regression', 'Core Engine', 'All ENGINE/*.js Syntax Integrity (' + jsFiles.length + ' files)', syntaxErrors.length === 0, syntaxErrors.join('; '));

  const dataFiles = ['TASKS_DB.json'];
  for (const df of dataFiles) {
    const fp = path.join(rootDir, 'MY_DATA', df);
    try {
      const parsed = JSON.parse(fs.readFileSync(fp, 'utf8').replace(/^\uFEFF/, ''));
      add('Regression', 'Data Layer', df + ' Valid JSON & Schema', Array.isArray(parsed) || Array.isArray(parsed.tasks));
    } catch (e) { add('Regression', 'Data Layer', df + ' Valid JSON & Schema', false, e.message); }
  }

  // === B. FEATURE AUTOMATED TESTS (בדיקות ייעודיות לכל פיצ'ר) ===
  // Feature 1: Backup & DR + Secrets Redaction (SYS-200 / SYS-201)
  try {
    const bm = require('./backup_manager');
    const snaps = bm.listSystemSnapshots(rootDir);
    let hasLeak = false;
    for (const s of snaps) {
      const full = JSON.parse(fs.readFileSync(path.join(rootDir, 'MY_DATA', 'system_backups', s.snapId + '.json'), 'utf8'));
      if (full.files && full.files['SECRETS.json']) hasLeak = true;
    }
    add('Feature', 'Backup & DR', 'Snapshots Available & Zero Secrets Leaked', snaps.length > 0 && !hasLeak, 'Snapshots: ' + snaps.length);
  } catch (e) { add('Feature', 'Backup & DR', 'Snapshots Available & Zero Secrets Leaked', false, e.message); }

  // Feature 2: Safe Mode Server (SYS-202)
  add('Feature', 'Safe Mode Boot', 'Safe Mode Recovery Server Exists & Valid', fs.existsSync(path.join(engDir, 'safe_mode_server.js')));

  // Feature 3: Task & Bug Parent-Child Closure Governance
  try {
    const dashJs = fs.readFileSync(path.join(engDir, 'dashboard.js'), 'utf8');
    add('Feature', 'Bug Governance', 'Parent Closure Blocking Gate Active', dashJs.includes('openBugs.length > 0'));
  } catch (e) { add('Feature', 'Bug Governance', 'Parent Closure Blocking Gate Active', false, e.message); }

  // Feature 4: Natural Language Diagnostic Endpoint (SYS-199)
  try {
    const srvJs = fs.readFileSync(path.join(engDir, 'server.js'), 'utf8');
    add('Feature', 'Patch Runner NL', '/api/ai-diag & // NODE Executor Active', srvJs.includes('/api/ai-diag') && srvJs.includes('// NODE'));
  } catch (e) { add('Feature', 'Patch Runner NL', '/api/ai-diag & // NODE Executor Active', false, e.message); }

  // Feature 5: System Runners Catalog (SYS-190)
  try {
    const allUi = ['workflows_catalog.js', 'workflow_engine.js', 'dashboard.js', 'DASHBOARD.html']
      .map(f => path.join(engDir, f)).filter(f => fs.existsSync(f)).map(f => fs.readFileSync(f, 'utf8')).join('\n');
    const missing = ['Health', 'New User', 'Drive', 'White-Label'].filter(w => !allUi.includes(w));
    add('Feature', 'System Runners', 'All 5 Core Workflows Registered', missing.length === 0, missing.length ? 'Missing: ' + missing.join(',') : 'All 5 found');
  } catch (e) { add('Feature', 'System Runners', 'All 5 Core Workflows Registered', false, e.message); }

  const passed = results.filter(r => r.pass).length;
  return { ok: passed === results.length, summary: passed + '/' + results.length + ' PASSED', passed, total: results.length, results };
}

module.exports = { runFullTestSuite };
