const { spawn } = require("child_process");
const path = require("path");

function revealFolder(targetPath) {
  try {
    const dir = path.resolve(targetPath);
    const ps = `$p='${dir.replace(/'/g, "''")}';$u=[Uri]::new($p).AbsoluteUri;$sh=New-Object -ComObject Shell.Application;$w=$sh.Windows()|Where-Object{$_.LocationURL -eq $u}|Select-Object -First 1;if($w){Add-Type -MemberDefinition '[DllImport("user32.dll")]public static extern bool SetForegroundWindow(IntPtr h);[DllImport("user32.dll")]public static extern bool ShowWindow(IntPtr h,int n);' -Name W32 -Namespace Win -EA SilentlyContinue;[Win.W32]::ShowWindow([IntPtr]$w.HWND,9);[Win.W32]::SetForegroundWindow([IntPtr]$w.HWND)}else{Start-Process explorer.exe $p}`;
    spawn("powershell.exe", ["-NoProfile", "-WindowStyle", "Hidden", "-Command", ps], { detached: true, stdio: "ignore" }).unref();
  } catch {}
}
module.exports = { revealFolder };