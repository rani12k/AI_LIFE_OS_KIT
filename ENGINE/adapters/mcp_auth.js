const crypto = require('crypto'), store = require('./storage'), authCodes = new Map();
function getBaseUrl(req) {
  if (process.env.PUBLIC_URL) return process.env.PUBLIC_URL.replace(/\/$/, '');
  return (req.headers['x-forwarded-proto'] || 'http') + '://' + (req.headers['x-forwarded-host'] || req.headers.host || 'localhost:3456');
}
function ensureMasterToken() {
  if (process.env.MCP_ACCESS_TOKEN) return process.env.MCP_ACCESS_TOKEN;
  const sec = store.readJson('SECRETS.json', {});
  if (!sec.MCP_ACCESS_TOKEN) { sec.MCP_ACCESS_TOKEN = 'mcp_' + crypto.randomBytes(24).toString('hex'); store.writeJson('SECRETS.json', sec); }
  return sec.MCP_ACCESS_TOKEN;
}
function signStatelessToken(obj) {
  const b = Buffer.from(JSON.stringify(obj)).toString('base64url');
  return 'mcp_jwt_' + b + '.' + crypto.createHmac('sha256', ensureMasterToken()).update(b).digest('base64url');
}
function verifyStatelessToken(tok) {
  if (!tok || !tok.startsWith('mcp_jwt_')) return null;
  const p = tok.slice(8).split('.');
  if (p.length !== 2 || p[1] !== crypto.createHmac('sha256', ensureMasterToken()).update(p[0]).digest('base64url')) return null;
  try { const o = JSON.parse(Buffer.from(p[0], 'base64url').toString('utf8')); return (o.exp && o.exp < Date.now()) ? null : o; } catch { return null; }
}
function verifyPkce(v, c, m) { if (!c) return true; if (!v) return false; return m === 'plain' ? v === c : crypto.createHash('sha256').update(v).digest('base64url') === c; }
function validateBearer(req) {
  const h = req.headers['authorization'] || ''; if (!h.startsWith('Bearer ')) return { valid: false, reason: 'Missing Bearer' };
  const t = h.slice(7).trim(); if (t === ensureMasterToken()) return { valid: true, clientId: 'master', scope: 'mcp:full' };
  const c = verifyStatelessToken(t); return c ? { valid: true, clientId: c.clientId, scope: c.scope } : { valid: false, reason: 'Invalid token' };
}
function sendJson(res, st, data) { res.writeHead(st, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type, Authorization, Mcp-Session-Id', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS' }); res.end(JSON.stringify(data)); }
function handleAuthRoutes(req, res, pathname, queryObj) {
  const baseUrl = getBaseUrl(req); ensureMasterToken();
  if (req.method === 'GET' && pathname === '/.well-known/oauth-protected-resource') { sendJson(res, 200, { resource: baseUrl + '/mcp', authorization_servers: [baseUrl], scopes_supported: ['mcp:read', 'mcp:tools', 'mcp:full'], bearer_methods_supported: ['header'] }); return true; }
  if (req.method === 'GET' && pathname === '/.well-known/oauth-authorization-server') { sendJson(res, 200, { issuer: baseUrl, authorization_endpoint: baseUrl + '/oauth/authorize', token_endpoint: baseUrl + '/oauth/token', registration_endpoint: baseUrl + '/oauth/register', response_types_supported: ['code'], grant_types_supported: ['authorization_code'], code_challenge_methods_supported: ['S256', 'plain'], token_endpoint_auth_methods_supported: ['none'], scopes_supported: ['mcp:full'] }); return true; }
  if (req.method === 'POST' && pathname === '/oauth/register') { let b = ''; req.on('data', c => b += c); req.on('end', () => { const d = JSON.parse(b || '{}'); sendJson(res, 201, { client_id: 'mcp_' + crypto.randomBytes(8).toString('hex'), client_name: d.client_name || 'MCP', redirect_uris: d.redirect_uris || [], grant_types: ['authorization_code'], response_types: ['code'], token_endpoint_auth_method: 'none' }); }); return true; }
  if (req.method === 'GET' && pathname === '/oauth/authorize') { const q = queryObj || {}; if (!q.redirect_uri) { sendJson(res, 400, { error: 'invalid_request' }); return true; } const code = 'auth_' + crypto.randomBytes(16).toString('hex'); authCodes.set(code, { clientId: q.client_id || 'client', redirectUri: q.redirect_uri, codeChallenge: q.code_challenge || '', codeChallengeMethod: q.code_challenge_method || 'S256', scope: q.scope || 'mcp:full', expiresAt: Date.now() + 300000 }); res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end('<form method="GET" action="' + q.redirect_uri + '"><input type="hidden" name="code" value="' + code + '"><input type="hidden" name="state" value="' + (q.state || '') + '"><button type="submit">Approve MCP</button></form>'); return true; }
  if (req.method === 'POST' && pathname === '/oauth/token') { let b = ''; req.on('data', c => b += c); req.on('end', () => { const p = b.trim().startsWith('{') ? JSON.parse(b) : Object.fromEntries(new URLSearchParams(b)); const e = authCodes.get(p.code); if (!e || e.expiresAt < Date.now() || !verifyPkce(p.code_verifier, e.codeChallenge, e.codeChallengeMethod)) return sendJson(res, 400, { error: 'invalid_grant' }); authCodes.delete(p.code); sendJson(res, 200, { access_token: signStatelessToken({ clientId: e.clientId, scope: e.scope, exp: Date.now() + 2592000000 }), token_type: 'Bearer', expires_in: 2592000, scope: e.scope }); }); return true; }
  return false;
}
module.exports = { handleAuthRoutes, validateBearer, ensureMasterToken, getBaseUrl, signStatelessToken, verifyStatelessToken };