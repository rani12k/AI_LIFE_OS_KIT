/* GLOBAL_WINDOWS_HIDE_HOOK */
(() => {
  const cp = require('child_process');
  if (cp.__windowsHidePatched) return;
  cp.__windowsHidePatched = true;
  const wrapOpts = (opts) => (opts && typeof opts === 'object' ? { windowsHide: true, ...opts } : { windowsHide: true });
  for (const fn of ['exec', 'execSync', 'execFile', 'execFileSync', 'spawn', 'spawnSync']) {
    const orig = cp[fn];
    if (typeof orig !== 'function') continue;
    cp[fn] = function(...args) {
      if (fn === 'exec' || fn === 'execSync') {
        if (typeof args[1] === 'function') args.splice(1, 0, { windowsHide: true });
        else args[1] = wrapOpts(args[1]);
      } else {
        if (Array.isArray(args[1])) {
          if (typeof args[2] === 'function') args.splice(2, 0, { windowsHide: true });
          else args[2] = wrapOpts(args[2]);
        } else if (typeof args[1] === 'function') {
          args.splice(1, 0, { windowsHide: true });
        } else {
          args[1] = wrapOpts(args[1]);
        }
      }
      return orig.apply(this, args);
    };
  }
})();
const fs = require("fs"), path = require("path"), { execSync } = require("child_process");
const { revealFolder } = require("./modules/folder_focus");
const { getRelevantContexts, upsertTopicMemory } = require("./dev_memory");
const { enforceRolePolicy } = require("./adapters/enterprise");

const ROOT = "G:\\האחסון שלי\\AI_LIFE_OS_KIT";
const ENGINE = path.join(ROOT, "ENGINE");
const BACKUP = path.join(ENGINE, "BACKUP");

function withTimeout(p, ms, msg) {
  let t;
  return Promise.race([Promise.resolve(p).finally(() => clearTimeout(t)), new Promise((_, rej) => { t = setTimeout(() => rej(new Error(msg)), ms); })]);
}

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

function getSystemContext(query = "") {
  const keys = String(query).toLowerCase().split(/[^a-z0-9_א-ת]+/).filter(w => w.length > 2);
  return ["DASHBOARD.html", "dashboard.js", "server.js", "dev_agent.js", "adapters/storage.js", "dev_memory.js"].map(f => {
    const p = path.join(ENGINE, f);
    if (!fs.existsSync(p)) return "";
    const txt = fs.readFileSync(p, "utf8");
    if (txt.length <= 5000) return `\n=== FILE: ${f} ===\n${txt}`;
    const lines = txt.split(/\r?\n/);
    const hits = new Set();
    lines.forEach((l, idx) => {
      const low = l.toLowerCase();
      if (keys.some(k => low.includes(k))) {
        for (let j = Math.max(0, idx - 12); j <= Math.min(lines.length - 1, idx + 18); j++) hits.add(j);
      }
    });
    const sliceLines = hits.size ? [...hits].sort((a,b)=>a-b).slice(0, 140).map(i => lines[i]).join("\n") : lines.slice(-90).join("\n");
    return `\n=== FILE (RELEVANT EXCERPT): ${f} ===\n${sliceLines}`;
  }).join("");
}

function smartReplace(c, f, r) {
  const nc = c.replace(/\r\n/g, "\n"), nf = f.replace(/\r\n/g, "\n"), nr = r.replace(/\r\n/g, "\n");
  if (nc.includes(nf)) return nc.replace(nf, nr);
  const tf = nf.trim();
  if (tf && nc.includes(tf)) return nc.replace(tf, nr.trim());
  const rx = new RegExp(tf.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+"));
  return rx.test(nc) ? nc.replace(rx, nr.trim()) : null;
}

function manageSysTask(idOrNull, title, statusVal) {
  try {
    const st = require("./adapters/storage");
    const l = st.readJson("TASKS_DB.json", []);
    if (!idOrNull) {
      const m = l.filter(x => String(x.id).startsWith("SYS-")).reduce((a, b) => Math.max(a, parseInt(String(b.id).split("-")[1]) || 0), 0);
      const nextId = "SYS-" + String(m + 1).padStart(3, "0");
      l.push({ id: nextId, type: "admin", domain: "מערכת", title: String(title).slice(0, 110), priority: "גבוהה", date: new Date().toISOString().split("T")[0], createdAt: new Date().toISOString().split("T")[0], completedAt: statusVal === "הושלם" ? new Date().toISOString().split("T")[0] : "", status: statusVal, tool: "Dev Agent" });
      st.writeJson("TASKS_DB.json", l);
      return nextId;
    } else {
      const item = l.find(x => x.id === idOrNull);
      if (item) { item.status = statusVal; if (statusVal === "הושלם") item.completedAt = new Date().toISOString().split("T")[0]; if (title) item.title = String(title).slice(0, 110); }
      st.writeJson("TASKS_DB.json", l);
      return idOrNull;
    }
  } catch { return idOrNull; }
}

function writeAuditLog(entry) {
  try {
    const ap = path.join(ENGINE, "DEV_AUDIT_LOG.json");
    const arr = fs.existsSync(ap) ? JSON.parse(fs.readFileSync(ap, "utf8").replace(/^\uFEFF/, "")) : [];
    arr.unshift({ timestamp: new Date().toLocaleString("he-IL"), ...entry });
    fs.writeFileSync(ap, JSON.stringify(arr.slice(0, 100), null, 2), "utf8");
  } catch {}
}

function syncToGitHub() {
  try {
    execSync("git add -A", { windowsHide: true, cwd: ROOT, stdio: "ignore", timeout: 15000 });
    execSync('git commit -m "Dev Agent Verified Sync"', { windowsHide: true, cwd: ROOT, stdio: "ignore", timeout: 15000 });
    execSync("git push origin HEAD:local-sync", { windowsHide: true, cwd: ROOT, stdio: "ignore", timeout: 15000 });
    return true;
  } catch { return false; }
}

async function runAutonomousDevTask(taskPrompt, callAiFn, attachments = [], history = [], roleId = null) {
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

  const isQuestionOnly = /\?$/.test(taskPrompt.trim()) && !/תקן|שנה|הוסף|הסר|עדכן|בנה|צור|הקטן|הגדל/i.test(taskPrompt);
  const taskId = isQuestionOnly ? null : manageSysTask(null, taskPrompt, "בביצוע");

  const topicMem = getRelevantContexts(taskPrompt, history);
  const sysRules = fs.existsSync(path.join(ENGINE, "SYSTEM_RULES.md")) ? "\n=== ???? ????? ?????? ===\n" + fs.readFileSync(path.join(ENGINE, "SYSTEM_RULES.md"), "utf8") + "\n" : "";
  const lessonsPath = path.join(ENGINE, "DEV_LESSONS.json");
  const lessonsTxt = fs.existsSync(lessonsPath) ? "\n--- חוקי מתודולוגיית הפיתוח (אכיפה קשיחה) ---\n" + JSON.parse(fs.readFileSync(lessonsPath, "utf8").replace(/^\uFEFF/, "")).map(x => "• " + x.rule).join("\n") + "\n" : "";
  const histText = (history || []).slice(-6).map(h => `${h.role === "user" ? "משתמש" : "סוכן"}: ${h.text}`).join("\n");
  const fullP = `אתה סוכן הפיתוח של AI_LIFE_OS_KIT.\nקבצי המערכת:\n${getSystemContext(taskPrompt)}\n${textAttachments}\nהיסטוריית שיחה:\n${sysRules}${topicMem}${lessonsTxt}${histText}\n\nהודעת המשתמש:\n${taskPrompt}\n\nהוראות מחייבות:\n- חובה לאבחן עובדתית מתוך הקבצים הגלויים בלבד. אסור לנחש.\n- אם זו שאלה/ייעוץ ללא שינוי קוד: החזר edits ריק.\n- אם נדרש שינוי קוד: חובה למלא שדה evidence עם ציטוט מדויק של שורות הקוד הקיימות בקובץ לפני העריכה!\nהחזר JSON בלבד:\n{"evidence":"ציטוט שורות הקוד הקיימות מהקובץ","summary":"הסבר מבוסס עובדות בעברית","edits":[{"file":"dashboard.js","find":"קטע מדויק","replace":"קטע חדש"}]}`;

  let lastErr = "", plan = null, applied = [];
  for (let attempt = 1; attempt <= 2; attempt++) {
    const retryNote = attempt > 1 ? `\n\nשגיאה בניסיון קודם: ${lastErr}. חובה להביא evidence מדויק מתוך הקובץ.` : "";
    const rawAi = await withTimeout(callAiFn(fullP + retryNote, partsExtra), 90000, "חריגת זמן (Timeout) בהמתנה למודל");
    plan = safeParseDevJson(rawAi);
    if (!plan) {
      if (taskId) manageSysTask(taskId, taskPrompt, "ממתין");
      return { summary: String(rawAi).replace(/```json|```/g, "").trim(), appliedFiles: [] };
    }
    applied = [];
    const baks = [];
    try {
      const edits = plan.edits || [];
      if (edits.length > 0 && (!plan.evidence || String(plan.evidence).trim().length < 8)) {
        throw new Error("חסימת מתודולוגיה: חסר אבחון עובדתי (evidence) מתוך הקובץ לפני ביצוע שינוי");
      }
      for (const e of edits) {
        if (!e || !e.file || !e.find) continue;
        const rel = e.file.replace(/^ENGINE[\\/]/i, ""), tp = path.join(ENGINE, rel);
        if (!fs.existsSync(tp)) continue;
        const origTxt = fs.readFileSync(tp, "utf8");
        const upd = smartReplace(origTxt, e.find, e.replace || "");
        if (upd === null) throw new Error(`לא נמצאה התאמה בקובץ ${rel}`);
        const relCheck = path.relative(ROOT, tp).replace(/\\/g, "/");
        if (roleId) {
          const policy = enforceRolePolicy(roleId, "code_editor", relCheck);
          if (!policy.allowed) throw new Error(policy.reason);
        }
        const b = backupFile(tp); if (b) baks.push({ tp, b });
        fs.writeFileSync(tp, upd, "utf8");
        revealFolder(tp);
        if (tp.endsWith(".js")) execSync(`node --check "${tp}"`, { windowsHide: true, timeout: 10000 });
        applied.push(rel);
      }
      break;
    } catch (err) {
      for (const b of baks) if (fs.existsSync(b.b)) fs.copyFileSync(b.b, b.tp);
      lastErr = err.message;
      if (attempt === 2) {
        if (taskId) manageSysTask(taskId, taskPrompt, "ממתין");
        writeAuditLog({ taskId, action: taskPrompt, evidence: plan?.evidence || "", status: "FAILED", error: lastErr });
        throw err;
      }
    }
  }

  upsertTopicMemory(taskPrompt, plan.summary || "", applied);
  if (taskId) manageSysTask(taskId, plan.summary || taskPrompt, applied.length ? "הושלם" : "ממתין");
  writeAuditLog({ taskId, action: taskPrompt, evidence: plan.evidence || "שאלה/ייעוץ", filesChanged: applied, status: "PASSED" });
  if (applied.length) setTimeout(syncToGitHub, 200);
  const tag = taskId ? `[${taskId}] ` : "";
  return { summary: tag + (plan.summary || "בוצע") + (applied.length ? " | 🚀 סונכרן ל-GitHub" : ""), appliedFiles: applied };
}

module.exports = { backupFile, getSystemContext, runAutonomousDevTask };