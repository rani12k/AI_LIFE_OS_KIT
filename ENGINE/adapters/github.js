const https = require('https'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');

function assertSafePath(filePath) {
  const norm = String(filePath || '').replace(/\\/g, '/');
  if (/SECRETS\.json|BACKUPS\/|\.env|API_KEY|key/i.test(norm)) {
    throw new Error(`[SECURITY VIOLATION] GitHub sync strictly blocked for sensitive path: ${filePath}`);
  }
}

function ghReq(token, method, apiPath, body) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : '';
    const req = https.request({
      hostname: 'api.' + 'github.com', path: apiPath, method,
      headers: { 'User-Agent': 'AI-LIFE-OS-KIT', 'Authorization': `token ${token}`, 'Accept': 'application/vnd.github.v3+json', 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) }
    }, res => {
      let d = ''; res.on('data', c => d += c);
      res.on('end', () => { try { resolve({ status: res.statusCode, data: d ? JSON.parse(d) : {} }); } catch { resolve({ status: res.statusCode, data: {} }); } });
    });
    req.on('error', reject); if (data) req.write(data); req.end();
  });
}

async function syncRepoAndCICD(token) {
  const u = await ghReq(token, 'GET', '/user');
  if (u.status !== 200) throw new Error('Invalid GitHub Token');
  const owner = u.data.login, repo = 'AI_LIFE_OS_KIT';
  await ghReq(token, 'POST', '/user/repos', { name: repo, private: true, description: 'AI Life OS Orchestrator (0 ILS)' });
  const files = ['INSTALL_KIT.ps1', '.gitignore', 'ENGINE/server.js', 'ENGINE/DASHBOARD.html', 'ENGINE/adapters/storage.js', 'ENGINE/adapters/ai.js', 'ENGINE/adapters/github.js', 'MY_DATA/SECRETS.example.json', 'MY_DATA/USER_PROFILE.example.json', 'MY_DATA/USER_MEMORY.example.md', 'MY_DATA/PROVIDERS.json'];
  for (const f of files) {
    assertSafePath(f);
    const fp = path.join(ROOT, f);
    if (!fs.existsSync(fp)) continue;
    const content = fs.readFileSync(fp).toString('base64');
    const ex = await ghReq(token, 'GET', `/repos/${owner}/${repo}/contents/${f}`);
    await ghReq(token, 'PUT', `/repos/${owner}/${repo}/contents/${f}`, { message: `Sync ${f} via AI Life OS WF`, content, sha: ex.data?.sha });
  }
  const cicd = Buffer.from("name: AI Life OS CI/CD\non:\n  push:\n    branches: [ main, dev ]\njobs:\n  verify:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: '20'\n      - run: node -c ENGINE/server.js && node -c ENGINE/adapters/ai.js\n").toString('base64');
  const exWf = await ghReq(token, 'GET', `/repos/${owner}/${repo}/contents/.github/workflows/cicd.yml`);
  await ghReq(token, 'PUT', `/repos/${owner}/${repo}/contents/.github/workflows/cicd.yml`, { message: 'Setup DEV/PROD CI/CD', content: cicd, sha: exWf.data?.sha });
  return `https://github.com/${owner}/${repo}`;
}

/* DYNAMIC_HTTPS_FILE_SYNC */
async function syncFilesViaHttps(token, relPaths) {
  if (!token) return { ok: false, reason: "Missing GITHUB_TOKEN" };
  const u = await ghReq(token, "GET", "/user");
  if (u.status !== 200 || !u.data || !u.data.login) return { ok: false, reason: "GitHub auth failed" };
  const owner = u.data.login;
  const chk = await ghReq(token, "GET", `/repos/${owner}/ai_life_os_kit`);
  const repo = chk.status === 200 ? "ai_life_os_kit" : "AI_LIFE_OS_KIT";
  const targets = Array.from(new Set(Array.isArray(relPaths) ? relPaths : [])).filter(rel => {
    const c = String(rel || "").replace(/\\/g, "/");
    return c && !/SECRETS\.json|BACKUPS\/|\.env|API_KEY|key/i.test(c) && fs.existsSync(path.join(ROOT, c)) && !fs.statSync(path.join(ROOT, c)).isDirectory();
  });
  let synced = 0;
  await Promise.all(targets.map(async rel => {
    const cleanRel = String(rel).replace(/\\/g, "/");
    const content = fs.readFileSync(path.join(ROOT, cleanRel)).toString("base64");
    const ex = await ghReq(token, "GET", `/repos/${owner}/${repo}/contents/${cleanRel}`);
    const putRes = await ghReq(token, "PUT", `/repos/${owner}/${repo}/contents/${cleanRel}`, {
      message: `Auto-sync ${cleanRel} via AI Life OS`,
      content,
      sha: ex.data && ex.data.sha ? ex.data.sha : undefined
    });
    if (putRes.status === 200 || putRes.status === 201) synced++;
  }));
  return { ok: true, owner, repo, synced };
}
module.exports = { syncRepoAndCICD, assertSafePath , syncFilesViaHttps };
