const fs = require('fs'), path = require('path'), store = require('./storage'), webAgent = require('./web_agent'), enterprise = require('./enterprise');
const ROOT_DIR = path.resolve(__dirname, '../..');
function os_files_and_apps() {
  const recentDir = path.join(process.env.APPDATA || '', 'Microsoft', 'Windows', 'Recent');
  const entries = [], seen = new Set(), junk = ['desktop.ini', 'NTUSER.DAT', '~$', '.tmp'];
  try { for (const f of fs.readdirSync(recentDir)) {
    if (junk.some(j => f.includes(j)) || !f.endsWith('.lnk')) continue;
    try { const buf = fs.readFileSync(path.join(recentDir, f)); let t = '';
      for (let i = 0; i < buf.length - 20; i++) { if (buf[i] === 0x43 && buf[i+1] === 0x3A && buf[i+2] === 0x5C) { let e = i; while (e < buf.length && buf[e] !== 0x00) e++; t = buf.toString('utf16le', i, e); break; } }
      if (t && !seen.has(t)) { seen.add(t); const st = fs.statSync(t); entries.push({ name: path.basename(t), path: t, mtimeMs: st.mtimeMs, timeStr: new Date(st.mtimeMs).toLocaleString('he-IL') }); }
    } catch {} } } catch {}
  entries.sort((a, b) => b.mtimeMs - a.mtimeMs); const top = entries.slice(0, 10);
  return top.length ? '--- OS RECENT FILES ---\n' + top.map(e => '• ' + e.name + ' (' + e.timeStr + ') - ' + e.path).join('\n') : 'לא נמצאו קבצים אחרונים.';
}
async function smart_home_webhook({ domain = 'homeassistant', service = 'turn_on', entity_id, data = {} }) {
  const s = store.readJson('SECRETS.json', {}), haUrl = s.HA_URL || s.HOME_ASSISTANT_URL, haToken = s.HA_TOKEN || s.HOME_ASSISTANT_TOKEN;
  if (!haUrl || !haToken) return { success: false, error: 'HA not configured' };
  const r = await fetch(haUrl.replace(/\/$/, '') + '/api/services/' + domain + '/' + service, { method: 'POST', headers: { 'Authorization': 'Bearer ' + haToken, 'Content-Type': 'application/json' }, body: JSON.stringify({ entity_id, ...data }) });
  return { success: r.ok, statusCode: r.status, data: await r.text() };
}
async function web_search(q) { try { return await webAgent.askConsumerWeb('gemini', q); } catch (e) { return 'שגיאה בחיפוש: ' + e.message; } }
function read_document_zero_knowledge(f) {
  const up = process.env.USERPROFILE || '', dirs = [ROOT_DIR, path.join(up, 'Documents'), path.join(up, 'Desktop')];
  let p = fs.existsSync(f) ? f : null;
  if (!p) { for (const d of dirs) { if (!fs.existsSync(d)) continue; try { const m = fs.readdirSync(d).find(x => x.includes(f)); if (m) { p = path.join(d, m); break; } } catch {} } }
  if (!p) return 'קובץ לא נמצא.'; if (path.basename(p).toUpperCase().includes('SECRETS')) return 'נחסם (SECRETS).';
  try { return '--- ' + path.basename(p) + ' ---\n' + fs.readFileSync(p, 'utf8').slice(0, 6000); } catch (e) { return 'שגיאה: ' + e.message; }
}
function manage_tasks({ action = 'list', title, type = 'life', domain = 'חיים (04)', priority = 'בינונית', id }) {
  const list = store.readJson('TASKS_DB.json', []);
  if (action === 'add' && title) { const pfx = type === 'admin' ? 'SYS' : 'LIFE', max = list.filter(t => String(t.id).startsWith(pfx)).reduce((m, t) => Math.max(m, parseInt(t.id.split('-')[1]) || 0), 0); const nt = { id: pfx + '-' + String(max + 1).padStart(3, '0'), type, domain, title, priority, date: new Date().toISOString().split('T')[0], status: 'ממתין' }; list.unshift(nt); store.writeJson('TASKS_DB.json', list); return { success: true, task: nt }; }
  if (action === 'complete' && id) { const it = list.find(t => t.id === id); if (!it) return { success: false, error: 'Not found' }; it.status = 'הושלם'; it.completedAt = new Date().toISOString().split('T')[0]; store.writeJson('TASKS_DB.json', list); return { success: true, task: it }; }
  return list.filter(t => t.status !== 'הושלם' && t.status !== 'בוטלה');
}
async function executeTool(n, a = {}) {
  if (n === 'os_files_and_apps') return os_files_and_apps();
  if (n === 'read_document_zero_knowledge') return read_document_zero_knowledge(a.filePathOrName || a);
  if (n === 'smart_home_webhook') return await smart_home_webhook(a);
  if (n === 'web_search') return await web_search(a?.query || a);
  if (n === 'manage_tasks') return manage_tasks(a);
  return { success: false, error: 'Unknown tool: ' + n };
}
const MCP_TOOLS = [
  { name: 'manage_tasks', description: 'קריאה, הוספה או סגירה של משימות במערכת', inputSchema: { type: 'object', properties: { action: { type: 'string', enum: ['list', 'add', 'complete'] }, title: { type: 'string' }, type: { type: 'string', enum: ['life', 'admin'] }, priority: { type: 'string' }, id: { type: 'string' } }, required: ['action'] } },
  { name: 'read_document_zero_knowledge', description: 'קריאת קבצים ומסמכים בסביבת העבודה', inputSchema: { type: 'object', properties: { filePathOrName: { type: 'string' } }, required: ['filePathOrName'] } },
  { name: 'smart_home_webhook', description: 'שליטה במכשירי Home Assistant', inputSchema: { type: 'object', properties: { domain: { type: 'string' }, service: { type: 'string' }, entity_id: { type: 'string' } }, required: ['entity_id'] } },
  { name: 'os_files_and_apps', description: 'שליפת קבצים אחרונים במערכת ההפעלה', inputSchema: { type: 'object', properties: {} } },
  { name: 'web_search', description: 'ביצוע חיפוש רשת עדכני', inputSchema: { type: 'object', properties: { query: { type: 'string' } }, required: ['query'] } }
];
const MCP_RESOURCES = [
  { uri: 'lifeos://system/live-context', name: 'Live System Context', mimeType: 'text/markdown' },
  { uri: 'lifeos://data/tasks', name: 'Tasks Database', mimeType: 'application/json' },
  { uri: 'lifeos://data/memory', name: 'User Memory', mimeType: 'text/markdown' }
];
function readResource(uri) {
  if (uri === 'lifeos://system/live-context') { const p = path.join(ROOT_DIR, 'DOCS', 'LIVE_SYSTEM_CONTEXT.md'); return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : (store.readText('SYSTEM_STATE.md') || ''); }
  if (uri === 'lifeos://data/tasks') return JSON.stringify(store.readJson('TASKS_DB.json', []), null, 2);
  if (uri === 'lifeos://data/memory') return store.readText('USER_MEMORY.md') || '';
  throw new Error('Resource not found: ' + uri);
}
async function handleMcpRpc(req) {
  const { jsonrpc, id, method, params = {} } = req || {};
  if (jsonrpc !== '2.0' || !method) return { jsonrpc: '2.0', id: id ?? null, error: { code: -32600, message: 'Invalid JSON-RPC 2.0' } };
  if (method.startsWith('notifications/')) return null;
  try {
    if (method === 'initialize') return { jsonrpc: '2.0', id, result: { protocolVersion: '2025-03-26', capabilities: { tools: {}, resources: {} }, serverInfo: { name: 'AI-Life-OS-MCP', version: '1.0.0' } } };
    if (method === 'ping') return { jsonrpc: '2.0', id, result: {} };
    if (method === 'tools/list') return { jsonrpc: '2.0', id, result: { tools: MCP_TOOLS } };
    if (method === 'tools/call') {
      const { name, arguments: a = {} } = params;
      if (enterprise && typeof enterprise.enforceRolePolicy === 'function') {
        const pol = enterprise.enforceRolePolicy('external_mcp_agent', name, a.filePathOrName || '');
        if (pol && pol.allowed === false) return { jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: 'Access Denied: ' + (pol.reason || '') }], isError: true } };
      }
      const out = await executeTool(name, a);
      return { jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: typeof out === 'string' ? out : JSON.stringify(out, null, 2) }], isError: !!(out && out.error) } };
    }
    if (method === 'resources/list') return { jsonrpc: '2.0', id, result: { resources: MCP_RESOURCES } };
    if (method === 'resources/read') return { jsonrpc: '2.0', id, result: { contents: [{ uri: params.uri, mimeType: 'text/plain', text: readResource(params.uri) }] } };
    return { jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found: ' + method } };
  } catch (e) { return { jsonrpc: '2.0', id, error: { code: -32603, message: e.message } }; }
}
module.exports = { os_files_and_apps, smart_home_webhook, web_search, executeTool, read_document_zero_knowledge, handleMcpRpc };