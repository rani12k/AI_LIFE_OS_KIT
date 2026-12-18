const { spawn } = require("child_process");
const path = require("path");

function revealFolder(targetPath) {
  try {
    const dir = path.resolve(targetPath);
    const folderName = path.basename(dir);
    const ps = `$p='${dir.replace(/'/g, "''")}';$n='${folderName.replace(/'/g, "''")}';$ws=New-Object -ComObject WScript.Shell;if(-not $ws.AppActivate($n)){Start-Process explorer.exe $p;Start-Sleep -Milliseconds 300;[void]$ws.AppActivate($n)}`;
    spawn("powershell.exe", ["-NoProfile", "-WindowStyle", "Hidden", "-Command", ps], { detached: true, stdio: "ignore" }).unref();
  } catch {}
}
module.exports = { revealFolder };