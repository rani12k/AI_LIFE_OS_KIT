function safeParseDevJson(raw){const m=String(raw).match(/\{[\s\S]*\}/);if(!m)return null;try{return JSON.parse(m[0]);}catch{try{const cleaned=m[0].replace(/[\u0000-\u0019]+/g," ");return JSON.parse(cleaned);}catch{return null;}}}
const { revealFolder } = require("./modules/folder_focus");
const { getRelevantContexts, upsertTopicMemory } = require('./dev_memory');
const fs = require("fs"), path = require("path"), { execSync } = require("child_process");
const ROOT = "G:\\האחסון שלי\\AI_LIFE_OS_KIT", ENGINE = path.join(ROOT, "ENGINE"), BACKUP = path.join(ENGINE, "BACKUP");
function backupFile(p) { if (!fs.existsSync(p)) return null; if (!fs.existsSync(BACKUP)) fs.mkdirSync(BACKUP, { recursive: true }); const b = path.join(BACKUP, `${path.basename(p)}.${Date.now()}.bak`); fs.copyFileSync(p, b); return b; }
function getSystemContext() { return ["DASHBOARD.html", "dashboard.js", "server.js", "dev_agent.js"].map(f => fs.existsSync(path.join(ENGINE, f)) ? `\n=== FILE: ${f} ===\n` + fs.readFileSync(path.join(ENGINE, f), "utf8") : "").join(""); }
function smartReplace(c, f, r) { const nc = c.replace(/\r\n/g, "\n"), nf = f.replace(/\r\n/g, "\n"), nr = r.replace(/\r\n/g, "\n"); if (nc.includes(nf)) return nc.replace(nf, nr); const tf = nf.trim(); if (tf && nc.includes(tf)) return nc.replace(tf, nr.trim()); const rx = new RegExp(tf.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+")); return rx.test(nc) ? nc.replace(rx, nr.trim()) : null; }
function updateRoadmap(t) { const p = fs.existsSync(path.join(ROOT, "ADMIN_ROADMAP.md")) ? path.join(ROOT, "ADMIN_ROADMAP.md") : path.join(ROOT, "MY_DATA", "ADMIN_ROADMAP.md"); if (fs.existsSync(p)) { const txt = fs.readFileSync(p, "utf8"); if (!txt.includes(t)) fs.writeFileSync(p, txt.trimEnd() + `\n- [x] **Dev Agent:** ${t}\n`, "utf8"); } }
function syncToGitHub(s) { try { execSync("git add -A", { cwd: ROOT, stdio: "ignore" }); execSync(`git commit -m "DevAgent: ${String(s).replace(/"/g, "'").slice(0, 60)}"`, { cwd: ROOT, stdio: "ignore" }); execSync("git push origin HEAD:local-sync", { cwd: ROOT, stdio: "ignore" }); return true; } catch { return false; } }
async function runAutonomousDevTask(taskPrompt, callAiFn, attachments = [], history = []) {
  const partsExtra = [];
  let textAttachments = "";
  for (const att of (attachments || [])) {
    if (att.dataUrl && att.dataUrl.startsWith("data:")) {
      const m = att.dataUrl.match(/^data:([^;]+);base64,(.+)$/);
      if (m) partsExtra.push({ inlineData: { mimeType: m[1], data: m[2] } });
    } else if (att.textContent) {
      textAttachments += `\n--- קובץ מצורף: ${att.name} ---\n${att.textContent}\n`;
    }
  }
  const topicMem = getRelevantContexts(taskPrompt, history); const histText = (history || []).slice(-6).map(h => `${h.role === 'user' ? 'משתמש' : 'סוכן'}: ${h.text}`).join("\n");
  const fullP = `אתה סוכן הפיתוח, העיצוב והניתוח של AI_LIFE_OS_KIT.\nקבצי המערכת:\n${getSystemContext()}\n${textAttachments}\nהיסטוריית שיחה:\n${topicMem}${histText}\n\nהודעת המשתמש:\n${taskPrompt}\n\nהוראות:\n- אם המשתמש שואל שאלה, מבקש הסבר על קובץ/צילום מסך, או מתייעץ ללא בקשה לשנות קוד: החזר JSON עם מערך edits ריק ותשובה מלאה בעברית בתוך summary.\n- אם המשתמש מבקש לבצע שינוי עיצוב או קוד: החזר JSON עם summary ומערך edits.\nהחזר JSON בלבד במבנה (ודא ש-find מועתק מילה במילה מהקובץ הנכון, ושעריכות UI/מודלים מבוצעות ב-dashboard.js או DASHBOARD.html ולא ב-dev_memory.js):\n{"summary":"התשובה או ההסבר בעברית","edits":[]}`;
  let lastErr = ''; for (let attempt = 1; attempt <= 2; attempt++) { try { const retryNote = attempt > 1 ? \n\nשגיאה בניסיון קודם: . החזר JSON מתוקן עם קטע find מדויק מתוך הקובץ. : ''; const rawAi = await callAiFn(fullP + retryNote, partsExtra);
  const m = String(rawAi).match(/\{[\s\S]*\}/);
  if (!m) return { summary: String(rawAi).trim() || "לא התקבלה תשובה", appliedFiles: [] };
  let plan;
  plan = safeParseDevJson(rawAi); if (!plan) return { summary: String(rawAi).replace(/```json|```/g,"").trim(), appliedFiles: [] };
  const applied = [], baks = [];
  try {
    for (const e of (plan.edits || [])) {
      if (!e || !e.file || !e.find) continue;
      const rel = e.file.replace(/^ENGINE[\\/]/i, ""), tp = path.join(ENGINE, rel);
      if (!fs.existsSync(tp)) continue;
      const upd = smartReplace(fs.readFileSync(tp, "utf8"), e.find, e.replace || "");
      if (upd === null) throw new Error(`לא נמצאה התאמה בקובץ ${rel}`);
      const b = backupFile(tp); if (b) baks.push({ tp, b });
      fs.writeFileSync(tp, upd, "utf8"); revealFolder(path.dirname(tp));
      if (tp.endsWith(".js")) execSync(`node --check "${tp}"`);
      applied.push(rel);
    }
  } catch (err) { for (const b of baks) if (fs.existsSync(b.b)) fs.copyFileSync(b.b, b.tp); lastErr = err.message; if (attempt === 2) throw err; continue; } break; }
  upsertTopicMemory(taskPrompt, plan.summary || "", applied); const synced = applied.length ? (updateRoadmap(taskPrompt.slice(0, 80)), syncToGitHub(plan.summary || taskPrompt)) : false;
  return { summary: (plan.summary || "בוצע") + (synced ? " | 🚀 סונכרן ל-GitHub" : ""), appliedFiles: applied };
}
module.exports = { backupFile, getSystemContext, updateRoadmap, runAutonomousDevTask };