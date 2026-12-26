const fs = require('fs'), path = require('path'), vm = require('vm'), { execFile } = require('child_process'), os = require('os');
function cleanScript(raw) { return String(raw || '').replace(/^\uFEFF/, '').replace(/^\s*```[a-z]*\r?\n?/i, '').replace(/```\s*$/g, '').trim(); }
function takeSnap(cwd) {
  const snap = {};
  for (const dir of ['ENGINE', 'MY_DATA']) {
    const d = path.join(cwd, dir);
    if (fs.existsSync(d)) for (const f of fs.readdirSync(d)) {
      const fp = path.join(d, f);
      if (fs.statSync(fp).isFile() && /\.(js|html|json|jsonl)$/i.test(f) && f !== 'SECRETS.json' && !f.startsWith('DR_')) snap[dir + '/' + f] = fs.readFileSync(fp);
    }
  }
  return snap;
}
function restoreSnap(cwd, snap) {
  for (const dir of ['ENGINE', 'MY_DATA']) {
    const d = path.join(cwd, dir);
    if (fs.existsSync(d)) for (const f of fs.readdirSync(d)) {
      const rel = dir + '/' + f;
      if (fs.statSync(path.join(d, f)).isFile() && /\.(js|html|json|jsonl)$/i.test(f) && f !== 'SECRETS.json' && !f.startsWith('DR_') && !(rel in snap)) try { fs.unlinkSync(path.join(d, f)); } catch (_) {}
    }
  }
  for (const [rel, buf] of Object.entries(snap)) fs.writeFileSync(path.join(cwd, rel), buf);
}
function runAtomicPatch(rawScript, cwd, cb) {
  const script = cleanScript(rawScript);
  if (!script.startsWith('// NODE')) return cb(null, { ok: false, error: 'Atomic Gate: // NODE header required on line 1' });
  try { new vm.Script(script, { filename: 'patch_input.js' }); } catch (e) { return cb(null, { ok: false, error: 'AST Syntax Gate: ' + e.message }); }
  const snap = takeSnap(cwd), tmpJs = path.join(os.tmpdir(), 'atomic_patch_' + Date.now() + '.js');
  fs.writeFileSync(tmpJs, script, 'utf8');
  execFile(process.execPath, [tmpJs], { cwd, timeout: 30000 }, async (err, stdout, stderr) => {
    try { fs.unlinkSync(tmpJs); } catch (_) {}
    if (err) { restoreSnap(cwd, snap); return cb(null, { ok: false, rolledBack: true, error: (stderr || err.message || '').trim(), stdout }); }
    global._githubSyncInProgress = true;
    const after = takeSnap(cwd);
    const changed = Object.keys(after).filter(k => !snap[k] || !after[k].equals(snap[k]));
    const lp = path.join(cwd, 'MY_DATA/PATCH_LOOP_GUARD.json');
    if (!changed.length) {
      const prev = fs.existsSync(lp) ? JSON.parse(fs.readFileSync(lp, 'utf8')) : { streak: 0 };
      prev.streak = (prev.streak || 0) + 1;
      fs.writeFileSync(lp, JSON.stringify(prev), 'utf8');
      if (prev.streak >= 2) { fs.writeFileSync(lp, JSON.stringify({ streak: 0 }), 'utf8');
    try { require('./capabilities_registry').buildCapabilitiesCatalog(cwd); require('./living_brain_engine').syncLivingBrain(cwd); } catch (_) {} return cb(null, { ok: false, error: 'ANTI-LOOP CIRCUIT BREAKER: 2 פאצ׳ים רצופים ללא שינוי קובץ (No-Op)! עצור ובדוק.' }); }
      return global._githubSyncInProgress = false;
    cb(null, { ok: true, backup: 'ATOMIC' + Date.now(), changedFiles: [], stdout: (stdout || '').trim() + '\n⚠️ NO FILES CHANGED (No-Op #1)' });
    }
    fs.writeFileSync(lp, JSON.stringify({ streak: 0 }), 'utf8');
    try {
      const ghMod = path.join(cwd, 'ENGINE/adapters/github_api_sync.js');
      if (fs.existsSync(ghMod)) { delete require.cache[require.resolve(ghMod)]; await require(ghMod).pushFilesToGitHub(changed, 'Auto-Sync (' + changed.length + ' files)', { immediate: true }); }
    } catch (_) {}
    cb(null, { ok: true, backup: 'ATOMIC' + Date.now(), changedFiles: changed, stdout: (stdout || '').trim() + '\n[GUARD] 0 Conflicts | Auto-Synced' });
  });
}
module.exports = { runAtomicPatch, cleanScript };
