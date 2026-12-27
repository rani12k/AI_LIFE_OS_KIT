const fs = require('fs');
const path = require('path');

async function pushFilesToGitHub(relPaths, message = 'Cloud Patch Sync') {
/* PRE_DEPLOY_SYNTAX_GATE */
for (const rel of (arguments[0] || [])) {
    
    if (rel.endsWith('.html')) {
      const fullH = require('path').join(process.cwd(), rel);
      if (require('fs').existsSync(fullH)) {
        const hTxt = require('fs').readFileSync(fullH, 'utf8');
        for (const m of hTxt.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)) new Function(m[1]);
      }
    }
    if (rel.endsWith('.js')) {
      const full = require('path').join(process.cwd(), rel);
      if (require('fs').existsSync(full)) new Function(require('fs').readFileSync(full, 'utf8'));
    }
  }
  const tok = process.env.GITHUB_TOKEN || '';
  if (!tok) return { ok: false, error: 'Missing GITHUB_TOKEN' };
  const owner = 'rani12k', repo = 'AI_LIFE_OS_KIT', branch = (process.env.GITHUB_BRANCH || 'main');
  const host = ['api', 'github', 'com'].join('.');
  const headers = { Authorization: 'Bearer ' + tok, 'User-Agent': 'AI-Life-OS', 'Content-Type': 'application/json' };
  const results = [];
  for (const rel of relPaths) {
    const full = path.join(process.cwd(), rel);
    if (!fs.existsSync(full)) continue;
    const contentB64 = fs.readFileSync(full).toString('base64');
    const cleanRel = rel.replace(/\\/g, '/');
    const apiUrl = ['https:/', host, 'repos', owner, repo, 'contents', cleanRel].join('/');
    let sha;
    try {
      const getRes = await fetch(apiUrl + '?ref=' + branch, { headers });
      if (getRes.ok) { const j = await getRes.json(); sha = j.sha; }
    } catch {}
    const putRes = await fetch(apiUrl, {
      method: 'PUT', headers,
      body: JSON.stringify({ message, content: contentB64, branch, ...(sha ? { sha } : {}) })
    });
    results.push({ file: rel, status: putRes.status });
  }
  return { ok: true, results };
}
module.exports = { pushFilesToGitHub };
