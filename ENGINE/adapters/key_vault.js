const fs = require('fs'), path = require('path');
const DATA_DIR = path.join(__dirname, '..', '..', 'MY_DATA');
const LEDGER_PATH = path.join(DATA_DIR, 'KEY_VAULT_LEDGER.json');
const SECRETS_PATH = fs.existsSync(path.join(DATA_DIR, 'SECRETS.json')) ? path.join(DATA_DIR, 'SECRETS.json') : path.join(__dirname, '..', '..', 'SECRETS.json');
function maskKey(v) { return (!v || typeof v !== 'string') ? 'לא מוגדר' : (v.length <= 8 ? '****' : v.slice(0,4) + '••••' + v.slice(-4)); }
function readSec() { try { return JSON.parse(fs.readFileSync(SECRETS_PATH, 'utf8')); } catch { return {}; } }
function readLedger() {
  let l = []; try { l = JSON.parse(fs.readFileSync(LEDGER_PATH, 'utf8')); } catch {}
  const sec = readSec();
  [{ keyName: 'GEMINI_API_KEY', purpose: 'מנוע AI ראשי (Gemini Cloud)', whereUsed: 'מחשב מקומי + Render Cloud', rotatedAt: '2026-12-23', flagExposed: true },
   { keyName: 'GITHUB_TOKEN', purpose: 'פריסה אוטומטית (CI/CD)', whereUsed: 'מחשב מקומי -> GitHub', rotatedAt: '2026-12-22', flagExposed: false }]
   .forEach(d => { if (!l.find(x => x.keyName === d.keyName)) l.push(d); });
  return l.map(it => { const val = process.env[it.keyName] || sec[it.keyName] || ''; const days = it.rotatedAt ? Math.floor((Date.now() - new Date(it.rotatedAt).getTime()) / 86400000) : 999; return { ...it, fingerprint: maskKey(val), hasValue: Boolean(val), daysOld: days, needsRotation: Boolean(it.flagExposed) || days > 90 || !val }; });
}
function rotateKey({ keyName, newValue, purpose, whereUsed }) {
  let l = []; try { l = JSON.parse(fs.readFileSync(LEDGER_PATH, 'utf8')); } catch {}
  const today = new Date().toISOString().slice(0, 10);
  if (newValue && newValue.trim()) { const sec = readSec(); sec[keyName] = newValue.trim(); fs.writeFileSync(SECRETS_PATH, JSON.stringify(sec, null, 2), 'utf8'); process.env[keyName] = newValue.trim(); }
  const idx = l.findIndex(x => x.keyName === keyName);
  const ent = { keyName, purpose: purpose || (idx >= 0 ? l[idx].purpose : 'מפתח שירות'), whereUsed: whereUsed || (idx >= 0 ? l[idx].whereUsed : 'מקומי + ענן'), rotatedAt: (newValue && newValue.trim()) ? today : (idx >= 0 ? l[idx].rotatedAt : today), flagExposed: false };
  if (idx >= 0) l[idx] = ent; else l.push(ent);
  fs.writeFileSync(LEDGER_PATH, JSON.stringify(l, null, 2), 'utf8');
  return readLedger();
}
module.exports = { readLedger, rotateKey };