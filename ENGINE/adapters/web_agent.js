const path = require('path');
const fs = require('fs');
const depsPath = path.join(process.env.LOCALAPPDATA || '', 'AI_LIFE_OS_DEPS', 'node_modules', 'puppeteer-core');
const profileDir = path.join(process.env.LOCALAPPDATA || '', 'AI_LIFE_OS_DEPS', 'chrome_profile');
let activeBrowser = null;

function getBrowserExe() {
  return ['C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'].find(p => fs.existsSync(p));
}
function releaseProfileLock() {
  try { require('child_process').execSync('powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \'Name=\\\"chrome.exe\\\"\' | Where-Object { $_.CommandLine -like \'*AI_LIFE_OS_DEPS*\' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }"', { windowsHide: true, stdio: 'ignore' }); } catch {}
  for (const f of ['SingletonLock', 'SingletonCookie', 'SingletonSocket']) { try { fs.unlinkSync(path.join(profileDir, f)); } catch {} }
}

async function openLoginSession(url, pos = {}) {
  if (activeBrowser) { try { await activeBrowser.close(); } catch {} activeBrowser = null; }
  releaseProfileLock();
  const exe = getBrowserExe(); if (!exe) throw new Error('Chrome/Edge not found');
  const { spawn } = require('child_process');
  const child = spawn(exe, ['--new-window', '--no-first-run', '--no-default-browser-check', '--disable-blink-features=AutomationControlled', '--user-data-dir=' + profileDir, '--window-position=' + Math.round(pos.x||0) + ',' + Math.round(pos.y||0), '--window-size=' + Math.round(pos.w||600) + ',' + Math.round(pos.h||900), url], { detached: true, stdio: 'ignore' });
  child.unref();
  return true;
}

async function askConsumerWeb(target, prompt) {
  const puppeteer = require(depsPath), exe = getBrowserExe();
  if (!exe) throw new Error('Chrome/Edge not found');
  if (!activeBrowser) {
    releaseProfileLock();
    activeBrowser = await puppeteer.launch({ executablePath: exe, userDataDir: profileDir, headless: 'new', ignoreDefaultArgs: ['--enable-automation'], args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--disable-blink-features=AutomationControlled'] });
  }
  const page = await activeBrowser.newPage();
  try {
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36');
    await page.setRequestInterception(true);
    page.on('request', r => ['image', 'font', 'media'].includes(r.resourceType()) ? r.abort() : r.continue());
    const aiModeUrl = ['https:/', 'www.' + 'google.' + 'com', 'search?udm=50&hl=iw&q=' + encodeURIComponent((prompt.includes('הודעה נוכחית:') ? prompt.split('הודעה נוכחית:').pop() : prompt).trim().slice(0, 1100))].join('/');
    await page.goto(aiModeUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });

        let lastText = '', stable = 0;
    for (let i = 0; i < 65; i++) {
      await new Promise(r => setTimeout(r, 300));
      const res = await page.evaluate(() => {
        const root = document.querySelector('[data-container-id="main-col"], #rcnt, main') || document.body;
        const out = [], seen = new Set();
        const junk = /^(Google|מצב AI|הכל|תמונות|סרטונים|חדשות|עוד|הגדרות|כניסה|משוב|תוצאות חיפוש|טוען|התשובה הזו סוכמה|יצורף עותק|יכול להיות ש-?Google|מידע נוסף)/i;
        root.querySelectorAll('table, [role="table"], p, li, h2, h3, [data-attrid], div').forEach(el => {
          if (el.closest('nav, header, footer, [role="navigation"], [aria-hidden="true"]')) return;
          if (el.tagName === 'TABLE' || el.getAttribute('role') === 'table') {
            const trs = [...el.querySelectorAll('tr, [role="row"]')];
            const rows = trs.map(tr => '| ' + [...tr.querySelectorAll('th, td, [role="columnheader"], [role="cell"]')].map(c => c.innerText.replace(/\s+/g, ' ').trim()).filter(Boolean).join(' | ') + ' |').filter(r => r.length > 6);
            if (rows.length > 1) {
              const cols = (rows[0].match(/\|/g) || []).length - 1;
              rows.splice(1, 0, '| ' + Array(Math.max(1, cols)).fill('---').join(' | ') + ' |');
              const tbl = rows.join('\n');
              if (!seen.has(tbl)) { seen.add(tbl); out.push(tbl); }
            }
            return;
          }
          if (el.closest('table, [role="table"]')) return;
          if (el.tagName === 'DIV' && [...el.children].some(c => ['DIV','P','TABLE','UL','OL','H2','H3'].includes(c.tagName))) return;
          const t = el.innerText.replace(/\s+/g, ' ').trim();
          if (t.length > 24 && !seen.has(t) && !junk.test(t) && !/יצורף עותק של השיחה|לקבלת מידע עדכני|למידע העדכני ביותר|ניתן לעיין באתר|ניתן לפנות לאתר|אין באפשרותי לציין/.test(t)) {
            seen.add(t);
            out.push(el.tagName.startsWith('H') ? `### ${t}` : (el.tagName === 'LI' ? `• ${t}` : t));
          }
        });
                const links = [], seenUrls = new Set();
        document.querySelectorAll('a[href^="http"]').forEach(a => {
          if (a.closest('nav, header, footer') || a.href.includes('google.') || a.href.includes('gstatic.') || seenUrls.has(a.href)) return;
          let label = (a.getAttribute('aria-label') || a.innerText || '').replace(/\[תחילת ההדגשה\]|\[סוף ההדגשה\]/g, '').replace(/\s+/g, ' ').trim();
          if (!label || label.length < 3) { try { label = new URL(a.href).hostname.replace('www.', ''); } catch {} }
          if (label && label.length < 85) { seenUrls.add(a.href); links.push(`• [${label}](${a.href})`); }
        });
        if (!out.length) return '';
        const cleanOut = out.join('\n\n').replace(/\[תחילת ההדגשה\]|\[סוף ההדגשה\]/g, '');
        return cleanOut + (links.length ? '\n\n### 🔗 מקורות מידע\n' + links.slice(0, 6).join('\n') : '');
      });
      const textOnlyLen = res.split("### 🔗 מקורות מידע")[0].trim().length; if (res && res === lastText && textOnlyLen > 18) { stable++; if (stable >= 3) break; } else { lastText = res; stable = 0; }
    }
    if (!lastText) throw new Error('Google AI Mode לא החזיר תשובה — ודא התחברות לחשבון Google באשף');
    return lastText;
  } finally {
    await page.close();
  }
}

module.exports = { openLoginSession, askConsumerWeb };













