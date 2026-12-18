const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const ROOT = "G:\\האחסון שלי\\AI_LIFE_OS_KIT";
const ARCH_DIR = path.join(ROOT, "ARCHIVE");

function saveChatArchive(task, model, text) {
  try {
    if (!fs.existsSync(ARCH_DIR)) fs.mkdirSync(ARCH_DIR, { recursive: true });
    const entry = { date: new Date().toLocaleString("he-IL"), task: String(task || ""), model: String(model || ""), result: String(text || "") };
    fs.writeFileSync(path.join(ARCH_DIR, "CHAT_" + Date.now() + ".json"), JSON.stringify(entry, null, 2), "utf8");
  } catch {}
}

function searchArchive(q) {
  try {
    if (!fs.existsSync(ARCH_DIR)) return [];
    const term = String(q || "").toLowerCase().trim();
    const files = fs.readdirSync(ARCH_DIR).filter(f => f.endsWith(".json")).sort().reverse();
    const out = [];
    for (const f of files) {
      try {
        const j = JSON.parse(fs.readFileSync(path.join(ARCH_DIR, f), "utf8"));
        if (!term || JSON.stringify(j).toLowerCase().includes(term)) out.push(j);
        if (out.length >= 25) break;
      } catch {}
    }
    return out;
  } catch { return []; }
}

function startRemoteTunnel() {
  const scriptPath = path.join(ROOT, "START_REMOTE_TUNNEL.ps1");
  spawn("powershell.exe", ["-NoExit", "-ExecutionPolicy", "Bypass", "-File", scriptPath], { detached: true, stdio: "ignore" }).unref();
}

module.exports = { saveChatArchive, searchArchive, startRemoteTunnel };