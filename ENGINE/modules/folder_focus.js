const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

function revealFolder(targetPath) {
  try {
    const full = path.resolve(targetPath);
    const isFile = fs.existsSync(full) && fs.statSync(full).isFile();
    const args = isFile ? [`/select,${full}`] : [full];
    // Auto-popup of explorer.exe disabled by user preference
  } catch {}
}
module.exports = { revealFolder };