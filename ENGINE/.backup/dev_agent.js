const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const ROOT = "G:\\האחסון שלי\\AI_LIFE_OS_KIT";
const ENGINE = path.join(ROOT, "ENGINE");
const BACKUP = path.join(ENGINE, "BACKUP");

function backupFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  if (!fs.existsSync(BACKUP)) fs.mkdirSync(BACKUP, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  fs.copyFileSync(filePath, path.join(BACKUP, `${path.basename(filePath)}.${stamp}.bak`));
}

function getSystemContext() {
  const files = ["DASHBOARD.html", "dashboard.js", "server.js", "dev_agent.js"];
  let ctx = "";
  for (const f of files) {
    const full = path.join(ENGINE, f);
    if (fs.existsSync(full)) {
      ctx += `\n=== FILE: ${f} ===\n` + fs.readFileSync(full, "utf8");
    }
  }
  return ctx;
}

function updateRoadmap(taskTitle, status = "x") {
  const rmPath = path.join(ROOT, "ADMIN_ROADMAP.md");
  const target = fs.existsSync(rmPath) ? rmPath : path.join(ENGINE, "ADMIN_ROADMAP.md");
  if (!fs.existsSync(target)) return;
  let txt = fs.readFileSync(target, "utf8");
  const line = `- [${status}] **Dev Agent (${new Date().toLocaleDateString('he-IL')}):** ${taskTitle}`;
  if (!txt.includes(taskTitle)) {
    fs.writeFileSync(target, txt.trimEnd() + "\n" + line + "\n", "utf8");
  }
}

async function runAutonomousDevTask(taskPrompt, callAiFn) {
  const sysContext = getSystemContext();
  const fullInstruction = `אתה סוכן הפיתוח האוטונומי של AI_LIFE_OS_KIT.
להלן קבצי המערכת המלאים כפי שהם שמורים כעת בדיסק:
${sysContext}

המשימה של המשתמש:
${taskPrompt}

החזר אך ורק JSON תקין במבנה הבא (ללא טקסט מסביב):
{
  "summary": "הסבר קצר בעברית מה בוצע",
  "edits": [
    {
      "file": "dashboard.js",
      "find": "קטע הקוד המדויק הקיים בקובץ להחלפה",
      "replace": "קטע הקוד החדש"
    }
  ]
}`;

  const rawAi = await callAiFn(fullInstruction);
  const jsonMatch = String(rawAi).match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("המודל לא החזיר פורמט שינויים תקין");
  const plan = JSON.parse(jsonMatch[0]);

  const applied = [];
  for (const edit of (plan.edits || [])) {
    const rel = edit.file.replace(/^ENGINE[\\/]/i, "");
    const targetPath = path.join(ENGINE, rel);
    if (!fs.existsSync(targetPath)) continue;
    let content = fs.readFileSync(targetPath, "utf8");
    if (!edit.find || !content.includes(edit.find)) {
      throw new Error(`לא נמצאה התאמה מדויקת בקובץ ${rel}`);
    }
    backupFile(targetPath);
    const updated = content.replace(edit.find, edit.replace);
    fs.writeFileSync(targetPath, updated, "utf8");
    if (targetPath.endsWith(".js")) {
      execSync(`node --check "${targetPath}"`);
    }
    applied.push(rel);
  }

  if (applied.length > 0) {
    updateRoadmap(taskPrompt.slice(0, 90), "x");
  }
  let syncMsg = ""; if (applied.length > 0) { try { execSync("git add -A && git commit -m \"DevAgent: auto-sync\" && git push origin HEAD:local-sync", { cwd: ROOT, stdio: "ignore" }); syncMsg = " | 🚀 סונכרן ל-GitHub"; } catch {} } return { summary: (plan.summary || "המשימה הושלמה") + syncMsg, appliedFiles: applied };
}

module.exports = { backupFile, getSystemContext, updateRoadmap, runAutonomousDevTask };
