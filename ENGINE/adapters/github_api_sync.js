// DUAL_BRANCH_SYNC_ACTIVE_1798362429007
// DUAL_BRANCH_PARALLEL_SYNC_VERIFIED
const fs = require('fs');
const path = require('path');

async function pushSingleBranch(relPaths, message, branch, tok) {
  const owner = 'rani12k', repo = 'AI_LIFE_OS_KIT';
  const host = ['api', 'github', 'com'].join('.');
  const headers = { Authorization: 'Bearer ' + tok, 'User-Agent': 'AI-Life-OS', 'Content-Type': 'application/json' };
  const valid = (relPaths || []).filter(r => fs.existsSync(path.join(process.cwd(), r)));
  const results = await Promise.all(valid.map(async (rel) => {
    const full = path.join(process.cwd(), rel);
    const contentB64 = fs.readFileSync(full).toString('base64');
    const cleanRel = rel.replace(/\\/g, '/');
    const apiUrl = ['https:/', host, 'repos', owner, repo, 'contents', cleanRel].join('/');
    let sha;
    try { const g = await fetch(apiUrl + '?ref=' + branch, { headers }); if (g.ok) sha = (await g.json()).sha; } catch {}
    const p = await fetch(apiUrl, { method: 'PUT', headers, body: JSON.stringify({ message: message || 'Auto-Sync', content: contentB64, branch, ...(sha ? { sha } : {}) }) });
    if (!p.ok) { const errTxt = await p.text().catch(() => p.statusText); return { ok: false, status: p.status, error: 'GitHub API ' + p.status + ': ' + errTxt.slice(0, 180) }; }
    return { file: rel, status: p.status };
  }));
  return { ok: true, results };
}

async function pushFilesToGitHub(relPaths, message, targetBranch) {
  const tok = process.env.GITHUB_TOKEN || '';
  if (!tok) return { ok: false, error: 'Missing GITHUB_TOKEN' };
  if (targetBranch) return pushSingleBranch(relPaths, message, targetBranch, tok);
  const rMain = await pushSingleBranch(relPaths, message, 'main', tok);
  const rOrg = await pushSingleBranch(relPaths, message, 'stable-v2-org', tok);
  return { ok: Boolean(rMain?.ok && rOrg?.ok), main: rMain, stableOrg: rOrg };
}

module.exports = { pushFilesToGitHub };