// DUAL_BRANCH_SYNC_ACTIVE_1798362429007
// DUAL_BRANCH_PARALLEL_SYNC_VERIFIED_V2_1798478975919
const fs = require('fs');
const path = require('path');

function getGitHubToken(cwd) {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  try {
    const svPath = path.join(cwd, 'ENGINE', 'security_vault.js');
    const secPath = path.join(cwd, 'MY_DATA', 'SECRETS.json');
    if (fs.existsSync(svPath)) {
      delete require.cache[require.resolve(svPath)];
      const sv = require(svPath);
      if (typeof sv.getSecret === 'function') {
        const t = sv.getSecret('GITHUB_TOKEN');
        if (t && !String(t).startsWith('ENC:')) return t;
      }
      if (fs.existsSync(secPath)) {
        const raw = JSON.parse(fs.readFileSync(secPath, 'utf8')).GITHUB_TOKEN;
        if (raw && typeof sv.decryptSecret === 'function') return sv.decryptSecret(raw);
        if (raw && typeof sv.decrypt === 'function') return sv.decrypt(raw);
      }
    }
    if (fs.existsSync(secPath)) {
      const raw = JSON.parse(fs.readFileSync(secPath, 'utf8')).GITHUB_TOKEN;
      if (raw && !String(raw).startsWith('ENC:')) return raw;
    }
  } catch (_) {}
  return '';
}

async function pushSingleBranch(relPaths, message, branch, tok) {
  const owner = 'rani12k', repo = 'AI_LIFE_OS_KIT';
  const host = ['api', 'github', 'com'].join('.');
  const headers = { Authorization: 'Bearer ' + tok, 'User-Agent': 'AI-Life-OS', 'Content-Type': 'application/json' };
  const valid = (relPaths || []).filter(r => fs.existsSync(path.join(process.cwd(), r)));
  const results = [];
  for (const rel of valid) {
    const full = path.join(process.cwd(), rel);
    const contentB64 = fs.readFileSync(full).toString('base64');
    const cleanRel = rel.replace(/\\/g, '/');
    const apiUrl = ['https:/', host, 'repos', owner, repo, 'contents', cleanRel].join('/');
    let pushed = false, lastErr = null, lastStatus = 0;
    for (let attempt = 0; attempt < 3 && !pushed; attempt++) {
      let sha;
      try { const g = await fetch(apiUrl + '?ref=' + branch + '&t=' + Date.now(), { headers }); if (g.ok) sha = (await g.json()).sha; } catch {}
      const p = await fetch(apiUrl, { method: 'PUT', headers, body: JSON.stringify({ message: message || 'Auto-Sync', content: contentB64, branch, ...(sha ? { sha } : {}) }) });
      lastStatus = p.status;
      if (p.ok) {
        pushed = true;
        results.push({ ok: true, file: rel, status: p.status });
      } else {
        const errTxt = await p.text().catch(() => p.statusText);
        lastErr = 'GitHub API ' + p.status + ': ' + errTxt.slice(0, 180);
        if (p.status === 409) await new Promise(r => setTimeout(r, 350));
      }
    }
    if (!pushed) results.push({ ok: false, file: rel, status: lastStatus, error: lastErr });
  }
  const allOk = results.every(r => r.ok === true);
  return { ok: allOk, results };
}

async function pushFilesToGitHub(relPaths, message, targetBranch) {
  const tok = getGitHubToken(process.cwd());
  if (!tok) return { ok: false, error: 'Missing GITHUB_TOKEN' };
  if (targetBranch) return pushSingleBranch(relPaths, message, targetBranch, tok);
  const rMain = await pushSingleBranch(relPaths, message, 'main', tok);
  const rOrg = await pushSingleBranch(relPaths, message, 'stable-v2-org', tok);
  return { ok: Boolean(rMain?.ok && rOrg?.ok), main: rMain, stableOrg: rOrg };
}

async function pullTasksFromGitHub(cwd) {
  const tok = getGitHubToken(cwd || process.cwd());
  const owner = 'rani12k', repo = 'AI_LIFE_OS_KIT';
  const host = ['api', 'github', 'com'].join('.');
  const headers = {
    'Accept': 'application/vnd.github.v3+json',
    'User-Agent': 'AI-Life-OS-' + Date.now(),
    'Cache-Control': 'no-cache',
    ...(tok ? { Authorization: 'Bearer ' + tok } : {})
  };
  const apiUrl = ['https:/', host, 'repos', owner, repo, 'contents', 'MY_DATA', 'TASKS_DB.json'].join('/') + '?ref=main&t=' + Date.now();
  const r = await fetch(apiUrl, { headers, cache: 'no-store' });
  if (!r.ok) return { ok: false, status: r.status };
  const j = await r.json();
  if (!j || !j.content) return { ok: false, error: 'Empty content' };
  const remoteRaw = JSON.parse(Buffer.from(j.content, 'base64').toString('utf8').replace(/^\uFEFF/, ''));
  const rList = Array.isArray(remoteRaw) ? remoteRaw : (remoteRaw.tasks || []);
  const locPath = path.join(cwd || process.cwd(), 'MY_DATA', 'TASKS_DB.json');
  const locRaw = JSON.parse(fs.readFileSync(locPath, 'utf8').replace(/^\uFEFF/, ''));
  const lList = Array.isArray(locRaw) ? locRaw : (locRaw.tasks || []);
  let merged = 0;
  for (const rt of rList) {
    const lt = lList.find(x => x.id === rt.id);
    if (!lt) { lList.unshift(rt); merged++; }
    else if (rt.updatedAt && (!lt.updatedAt || rt.updatedAt > lt.updatedAt)) { Object.assign(lt, rt); merged++; }
  }
  if (merged > 0) fs.writeFileSync(locPath, JSON.stringify(locRaw, null, 2), 'utf8');
  return { ok: true, merged };
}

module.exports = { pushFilesToGitHub, pullTasksFromGitHub };
