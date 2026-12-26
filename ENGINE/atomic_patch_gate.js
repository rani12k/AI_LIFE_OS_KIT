// NODE: atomic_patch_gate.js
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execSync } = require('child_process');
const { scanPatch } = require('./conflict_scanner');

const STATE_FILE = path.join(__dirname, '..', 'MY_DATA', 'circuit_breaker_state.json');
const MAX_REPEATS = 3;
const WINDOW_MS = 5 * 60 * 1000;

function loadState() {
  try {
    if (fs.existsSync(STATE_FILE)) return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
  } catch {}
  return { history: [], tripped: false, trippedReason: '', trippedAt: null };
}

function saveState(st) {
  try {
    fs.mkdirSync(path.dirname(STATE_FILE), { recursive: true });
    fs.writeFileSync(STATE_FILE, JSON.stringify(st, null, 2), 'utf8');
  } catch {}
}

function resetCircuitBreaker() {
  const st = { history: [], tripped: false, trippedReason: '', trippedAt: null };
  saveState(st);
  return st;
}

function prePatchSafetyCheck(allowedBranches = ['stable-v2-org', 'main']) {
  try {
    const branch = execSync('git branch --show-current', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    if (branch && !allowedBranches.includes(branch)) {
      return { ok: false, error: 'Branch Guard: blocked execution on branch ' + branch };
    }
    return { ok: true, branch: branch || 'cloud-runtime' };
  } catch {
    return { ok: true, branch: 'cloud-runtime' };
  }
}

function evaluatePatch(code, meta = {}) {
  const raw = String(code || '');
  const hash = crypto.createHash('sha256').update(raw.trim()).digest('hex').slice(0, 16);
  const now = Date.now();
  const st = loadState();

  st.history = (st.history || []).filter(item => (now - item.ts) < WINDOW_MS);

  if (st.tripped && !meta.forceReset) {
    return {
      ok: false,
      circuitBreakerOpen: true,
      hash,
      error: 'ANTI-LOOP CIRCUIT BREAKER OPEN: ' + (st.trippedReason || 'Repeated patch loop detected (3x in 5m). Reset required.')
    };
  }
  if (meta.forceReset) {
    st.tripped = false;
    st.trippedReason = '';
  }

  const branchCheck = prePatchSafetyCheck();
  if (!branchCheck.ok) {
    return { ok: false, error: branchCheck.error, hash };
  }

  const scan = scanPatch(raw, meta.targetFile);
  if (!scan.ok) {
    st.history.push({ hash, ts: now, status: 'BLOCKED', reason: scan.issues[0]?.msg });
    const sameCount = st.history.filter(x => x.hash === hash).length;
    if (sameCount >= MAX_REPEATS) {
      st.tripped = true;
      st.trippedReason = 'Identical failing patch blocked ' + sameCount + ' times (' + hash + ')';
      st.trippedAt = new Date(now).toISOString();
    }
    saveState(st);
    return {
      ok: false,
      circuitBreakerOpen: st.tripped,
      hash,
      error: scan.issues.map(i => i.msg).join(' | ')
    };
  }

  const repeatRuns = st.history.filter(x => x.hash === hash).length;
  if (repeatRuns >= MAX_REPEATS) {
    st.tripped = true;
    st.trippedReason = 'Loop detected: patch ' + hash + ' executed ' + repeatRuns + ' times within 5 minutes';
    st.trippedAt = new Date(now).toISOString();
    saveState(st);
    return {
      ok: false,
      circuitBreakerOpen: true,
      hash,
      error: 'ANTI-LOOP CIRCUIT BREAKER OPEN: ' + st.trippedReason
    };
  }

  st.history.push({ hash, ts: now, status: 'ALLOWED', branch: branchCheck.branch });
  saveState(st);
  return { ok: true, hash, branch: branchCheck.branch, warnings: scan.issues.filter(i => i.level === 'WARN') };
}

function getGateHealth() {
  const st = loadState();
  return {
    active: true,
    circuitBreakerOpen: Boolean(st.tripped),
    trippedReason: st.trippedReason || null,
    recentRuns5m: (st.history || []).filter(x => (Date.now() - x.ts) < WINDOW_MS).length
  };
}

module.exports = { evaluatePatch, resetCircuitBreaker, getGateHealth, prePatchSafetyCheck };
