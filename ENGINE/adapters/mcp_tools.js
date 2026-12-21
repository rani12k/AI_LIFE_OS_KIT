const fs = require('fs');
const path = require('path');
const store = require('./storage');
const webAgent = require('./web_agent');

function os_files_and_apps() {
  const recentDir = path.join(process.env.APPDATA || '', 'Microsoft', 'Windows', 'Recent');
  const entries = [];
  const seenPaths = new Set();
  const junk = ['desktop.ini', 'NTUSER.DAT', '~$', '.tmp'];

  try {
    const files = fs.readdirSync(recentDir);
    for (const file of files) {
      if (junk.some(j => file.includes(j))) continue;
      if (!file.endsWith('.lnk')) continue;

      const fullPath = path.join(recentDir, file);
      try {
        const buffer = fs.readFileSync(fullPath);
        // Basic .lnk format scan for target path (very rough approach)
        let target = '';
        for (let i = 0; i < buffer.length - 20; i++) {
            if (buffer[i] === 0x43 && buffer[i+1] === 0x3A && buffer[i+2] === 0x5C) { // Starts with C:\
                let end = i;
                while (end < buffer.length && buffer[end] !== 0x00) end++;
                target = buffer.toString('utf16le', i, end);
                break;
            }
        }
        
        if (target && !seenPaths.has(target)) {
          seenPaths.add(target);
          const stat = fs.statSync(target);
          entries.push({
            name: path.basename(target),
            path: target,
            mtimeMs: stat.mtimeMs,
            timeStr: new Date(stat.mtimeMs).toLocaleString('he-IL')
          });
        }
      } catch {}
    }
  } catch {}

  entries.sort((a, b) => b.mtimeMs - a.mtimeMs);
  const top10 = entries.slice(0, 10);
  if (!top10.length) return '--- OS RECENT FILES (LNK) ---\nלא נמצאו קבצים אחרונים.';
  return '--- OS RECENT FILES (LNK) ---\n' + top10.map(e => `• ${e.name} (${e.timeStr}) - ${e.path}`).join('\n');
}

async function smart_home_webhook({ domain = 'homeassistant', service = 'turn_on', entity_id, data = {} }) {
  const secrets = store.readJson('SECRETS.json', {});
  const haUrl = secrets.HOME_ASSISTANT_URL || process.env.HOME_ASSISTANT_URL;
  const haToken = secrets.HOME_ASSISTANT_TOKEN || process.env.HOME_ASSISTANT_TOKEN;

  if (!haUrl || !haToken) {
    return { success: false, error: 'Home Assistant URL or Token not configured in SECRETS.json' };
  }

  const endpoint = `${haUrl.replace(/\/$/, '')}/api/services/${domain}/${service}`;
  const payload = JSON.stringify({ entity_id, ...data });

  return new Promise(resolve => {
    const urlObj = new URL(endpoint);
    const client = urlObj.protocol === 'https:' ? require('https') : require('http');
    
    const req = client.request({
      hostname: urlObj.hostname,
      port: urlObj.port || (urlObj.protocol === 'https:' ? 443 : 8123),
      path: urlObj.pathname + urlObj.search,
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${haToken}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      }
    }, res => {
      let d = '';
      res.on('data', chunk => d += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(d);
          resolve({ success: res.statusCode >= 200 && res.statusCode < 300, statusCode: res.statusCode, data: json });
        } catch {
          resolve({ success: res.statusCode >= 200 && res.statusCode < 300, statusCode: res.statusCode, raw: d });
        }
      });
    });

    req.on('error', e => resolve({ success: false, error: e.message }));
    req.write(payload);
    req.end();
  });
}

async function web_search(query) {
  try {
    return await webAgent.askConsumerWeb('gemini', query);
  } catch (e) {
    return `שגיאה בחיפוש רשת: ${e.message}`;
  }
}

function read_document_zero_knowledge(filePathOrName) {
  const userProfile = process.env.USERPROFILE || '';
  const searchDirs = [
    'G:/האחסון שלי',
    path.join(userProfile, 'Documents'),
    path.join(userProfile, 'Desktop')
  ];

  let foundPath = null;
  if (fs.existsSync(filePathOrName)) {
      foundPath = filePathOrName;
  } else {
      for (const dir of searchDirs) {
          if (!fs.existsSync(dir)) continue;
          try {
              const files = fs.readdirSync(dir);
              const match = files.find(f => f.includes(filePathOrName));
              if (match) { foundPath = path.join(dir, match); break; }
          } catch {}
      }
  }

  if (!foundPath) return `שגיאה: הקובץ "${filePathOrName}" לא נמצא.`;

  try {
    const content = fs.readFileSync(foundPath, 'utf8');
    const preview = content.slice(0, 4000);
    return `--- DOCUMENT PREVIEW: ${path.basename(foundPath)} ---\n${preview}${content.length > 4000 ? '\n\n... (הקובץ קוצץ לצורכי חיסכון בטוקנים)' : ''}`;
  } catch (e) {
    return `שגיאה בקריאת הקובץ: ${e.message}`;
  }
}

async function executeTool(toolName, args) {
  if (toolName === 'os_files_and_apps') return os_files_and_apps();
  if (toolName === 'read_document_zero_knowledge') return read_document_zero_knowledge(args.filePathOrName || args);
  if (toolName === 'smart_home_webhook') return await smart_home_webhook(args || {});
  if (toolName === 'web_search') return await web_search(args?.query || args);
  return { success: false, error: `Unknown tool: ${toolName}` };
}

module.exports = { os_files_and_apps, smart_home_webhook, web_search, executeTool , read_document_zero_knowledge };
