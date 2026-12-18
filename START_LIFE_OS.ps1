$ErrorActionPreference = "Continue"
$root = "G:\האחסון שלי\AI_LIFE_OS_KIT"
Set-Location $root

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  AI_LIFE_OS_KIT - Launcher & Watchdog" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan

Write-Host "[1/4] Cleaning old processes..." -ForegroundColor Yellow
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like "*autopilot.ps1*" -and $_.ProcessId -ne $PID } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Start-Sleep -Seconds 1

Write-Host "[2/4] Checking core JS files..." -ForegroundColor Yellow
node --check "ENGINE\server.js" 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "[!] Restoring server.js from Git..." -ForegroundColor Red
    git checkout -- ENGINE/server.js
}
node --check "ENGINE\dashboard.js" 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "[!] Restoring dashboard.js from Git..." -ForegroundColor Red
    git checkout -- ENGINE/dashboard.js
}

Write-Host "[3/4] Starting Server (Port 3456)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$root'; node ENGINE\server.js"
Start-Sleep -Seconds 2

Write-Host "[4/4] Starting Auto-Pilot (PowerShell)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-ExecutionPolicy", "Bypass", "-Command", "Set-Location '$root'; .\ENGINE\autopilot.ps1"

Start-Process "http://localhost:3456"
Write-Host "`n[OK] System started! Closing launcher in 3 seconds..." -ForegroundColor Green
Start-Sleep -Seconds 3