$root = "G:\האחסון שלי\AI_LIFE_OS_KIT"
Set-Location $root
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like "*autopilot.ps1*" -and $_.ProcessId -ne $PID } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Start-Sleep -Milliseconds 600
node --check "ENGINE\server.js" 2>$null
if ($LASTEXITCODE -ne 0) { git checkout -- ENGINE/server.js }
node --check "ENGINE\dashboard.js" 2>$null
if ($LASTEXITCODE -ne 0) { git checkout -- ENGINE/dashboard.js }
Start-Process node -ArgumentList "ENGINE\server.js" -WorkingDirectory $root -WindowStyle Hidden
Start-Process powershell -ArgumentList "-NoProfile", "-ExecutionPolicy", "Bypass", "-WindowStyle", "Hidden", "-Command", "& '$root\ENGINE\autopilot.ps1' *>&1 | Tee-Object -FilePath '$root\ENGINE\autopilot.log'" -WorkingDirectory $root
for ($i = 0; $i -lt 15; $i++) {
    try {
        $r = Invoke-WebRequest -Uri "http://localhost:3456" -UseBasicParsing -TimeoutSec 1
        if ($r.StatusCode -eq 200) { break }
    } catch { Start-Sleep -Milliseconds 400 }
}
Start-Process "http://localhost:3456"