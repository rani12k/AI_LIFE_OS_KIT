function withTimeout(p, ms, msg) {
  let t;
  return Promise.race([Promise.resolve(p).finally(() => clearTimeout(t)), new Promise((_, rej) => { t = setTimeout(() => rej(new Error(msg)), ms); })]);
}
const fs = require("fs"), path = require("path"), { execSync } = require("child_process");
const { revealFolder } = require("./modules/folder_focus");
const { getRelevantContexts, upsertTopicMemory } = require("./dev_memory");

const ROOT = "G:\\האחסון שלי\\AI_LIFE_OS_KIT";
const ENGINE = path.join(ROOT, "ENGINE");
const BACKUP = path.join(ENGINE, "BACKUP");

function safeParseDevJson(raw) {
  const m = String(raw).match(/\{[\s\S]*\}/);
  if (!m) return null;
  try { return JSON.parse(m[0]); } catch {
    try { return JSON.parse(m[0].replace(/[\u0000-\u0019]+/g, " ")); } catch { return null; }
  }
}

function backupFile(p) {
  if (!fs.existsSync(p)) return null;
  if (!fs.existsSync(BACKUP)) fs.mkdirSync(BACKUP, { recursive: true });
  const b = path.join(BACKUP, `${path.basename(p)}.${Date.now()}.bak`);
  fs.copyFileSync(p, b);
  return b;
}

function getSystemContext() {
  return ["DASHBOARD.html", "dashboard.js", "server.js", "dev_agent.js", "adapters/storage.js", "dev_memory.js"]
    .map(f => fs.existsSync(path.join(ENGINE, f)) ? `\n=== FILE: ${f} ===\n` + fs.readFileSync(path.join(ENGINE, f), "utf8") : "")
    .join("");
}

function smartReplace(c, f, r) {
  const nc = c.replace(/\r\n/g, "\n"), nf = f.replace(/\r\n/g, "\n"), nr = r.replace(/\r\n/g, "\n");
  if (nc.includes(nf)) return nc.replace(nf, nr);
  const tf = nf.trim();
  if (tf && nc.includes(tf)) return nc.replace(tf, nr.trim());
  const rx = new RegExp(tf.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+"));
  return rx.test(nc) ? nc.replace(rx, nr.trim()) : null;
}

function appendSysTaskToDb(t, statusVal = "הושלם") {
  try {
    const st = require("./adapters/storage");
    const l = st.readJson("TASKS_DB.json", []);
    const m = l.filter(x => String(x.id).startsWith("SYS-")).reduce((a, b) => Math.max(a, parseInt(String(b.id).split("-")[1]) || 0), 0);
    l.push({ id: "SYS-" + String(m + 1).padStart(3, "0"), type: "admin", domain: "מערכת", title: String(t).slice(0, 110), priority: "גבוהה", date: new Date().toISOString().split("T")[0], status: statusVal, tool: "Dev Agent" });
    st.writeJson("TASKS_DB.json", l);
  } catch {}
}

function syncToGitHub() {
  try {
    execSync("git add -A", { cwd: ROOT, stdio: "ignore", timeout: 15000 });
    execSync('git commit -m "Dev Agent Auto-Sync"', { cwd: ROOT, stdio: "ignore", timeout: 15000 });
    execSync("git push origin HEAD:local-sync", { cwd: ROOT, stdio: "ignore", timeout: 15000 });
    return true;
  } catch { return false; }
}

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
  const topicMem = getRelevantContexts(taskPrompt, history);
  const lessonsPath = path.join(ENGINE, "DEV_LESSONS.json");
  const lessonsTxt = fs.existsSync(lessonsPath) ? "\n--- לקחי שגיאות עבר (חובה לציית) ---\n" + JSON.parse(fs.readFileSync(lessonsPath, "utf8").replace(/^\uFEFF/, "")).map(x => "• " + x.rule).join("\n") + "\n" : "";
  const histText = (history || []).slice(-6).map(h => `${h.role === "user" ? "משתמש" : "סוכן"}: ${h.text}`).join("\n");
  const fullP = `אתה סוכן הפיתוח של AI_LIFE_OS_KIT.\nקבצי המערכת:\n${getSystemContext()}\n${textAttachments}\nהיסטוריית שיחה:\n${topicMem}${lessonsTxt}${histText}\n\nהודעת המשתמש:\n${taskPrompt}\n\nהוראות:\n- אם המשתמש מתייעץ או שואל ללא בקשה לשנות קוד: החזר JSON עם מערך edits ריק ותשובה מלאה בעברית בתוך summary.\n- אם המשתמש מבקש לבצע שינוי: החזר JSON עם summary ומערך edits.\nהחזר JSON בלבד:\n{"summary":"התשובה בעברית","edits":[{"file":"dashboard.js","find":"קטע מדויק","replace":"קטע חדש"}]}`;

  let lastErr = "", plan = null, applied = [];
  for (let attempt = 1; attempt <= 2; attempt++) {
    const retryNote = attempt > 1 ? `\n\nשגיאה בניסיון קודם: ${lastErr}. החזר JSON מתוקן עם קטע find מדויק.` : "";
    const rawAi = await withTimeout(callAiFn(fullP + retryNote, partsExtra), 90000, "חריגת זמן (Timeout) בהמתנה למודל");
    plan = safeParseDevJson(rawAi);
    if (!plan) return { summary: String(rawAi).replace(/```json|```/g, "").trim(), appliedFiles: [] };
    applied = [];
    const baks = [];
    try {
      for (const e of (plan.edits || [])) {
        if (!e || !e.file || !e.find) continue;
        const rel = e.file.replace(/^ENGINE[\\/]/i, ""), tp = path.join(ENGINE, rel);
        if (!fs.existsSync(tp)) continue;
        const upd = smartReplace(fs.readFileSync(tp, "utf8"), e.find, e.replace || "");
        if (upd === null) throw new Error(`לא נמצאה התאמה בקובץ ${rel}`);
        const b = backupFile(tp); if (b) baks.push({ tp, b });
        fs.writeFileSync(tp, upd, "utf8");
        revealFolder(path.dirname(tp));
        if (tp.endsWith(".js")) execSync(`node --check "${tp}"`, { timeout: 10000 }); execSync("node ENGINE\\\\verify_all.js", { cwd: ROOT, stdio: "ignore", timeout: 15000 });
        applied.push(rel);
      }
      break;
    } catch (err) {
      for (const b of baks) if (fs.existsSync(b.b)) fs.copyFileSync(b.b, b.tp);
      lastErr = err.message;
      if (attempt === 2) throw err;
    }
  }
  upsertTopicMemory(taskPrompt, plan.summary || "", applied);
  if (applied.length) appendSysTaskToDb(plan.summary || taskPrompt, "הושלם");
  const synced = applied.length ? syncToGitHub() : false;
  return { summary: (plan.summary || "בוצע") + (synced ? " | 🚀 סונכרן ל-GitHub" : ""), appliedFiles: applied };
}

module.exports = { backupFile, getSystemContext, runAutonomousDevTask };