const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

function revealFolder(targetPath) {
  try {
    const full = path.resolve(targetPath);
    const isFile = fs.existsSync(full) && fs.statSync(full).isFile();
    const args = isFile ? [`/select,${full}`] : [full];
    spawn("explorer.exe", args, { detached: true, stdio: "ignore" }).unref();
  } catch {}
}
module.exports = { revealFolder };