Write-Host "=== AI_LIFE_OS_KIT: התקנה נקייה וללא תלויות חסומות ===" -ForegroundColor Cyan
$depsDir = "$env:LOCALAPPDATA\AI_LIFE_OS_DEPS"
if (-not (Test-Path "$depsDir\node_modules\puppeteer-core")) {
  Write-Host "⏳ מתקין מתאם דפדפן צרכני (חד-פעמי)..." -ForegroundColor Yellow
  New-Item -ItemType Directory -Force -Path $depsDir | Out-Null
  npm install --prefix $depsDir puppeteer-core --no-fund --no-audit
}
if (-not (Test-Path "MY_DATA\SECRETS.json")) { Copy-Item "MY_DATA\SECRETS.example.json" "MY_DATA\SECRETS.json" }
if (-not (Test-Path "MY_DATA\PROVIDERS.json")) { Copy-Item "MY_DATA\PROVIDERS.example.json" "MY_DATA\PROVIDERS.json" }
if (-not (Test-Path "MY_DATA\TASKS_DB.json")) { Copy-Item "MY_DATA\TASKS_DB.example.json" "MY_DATA\TASKS_DB.json" }
if (-not (Test-Path "MY_DATA\USER_PROFILE.json")) { Copy-Item "MY_DATA\USER_PROFILE.example.json" "MY_DATA\USER_PROFILE.json" }
if (-not (Test-Path "MY_DATA\USER_MEMORY.md")) { Copy-Item "MY_DATA\USER_MEMORY.example.md" "MY_DATA\USER_MEMORY.md" }
if (-not (Test-Path "MY_DATA\RUN_LOG.json")) { Set-Content "MY_DATA\RUN_LOG.json" "[]" -Encoding UTF8 }

taskkill /F /IM node.exe 2>$null
Start-Process node "ENGINE\server.js" -WindowStyle Hidden
Start-Sleep -Seconds 1
Start-Process "http://127.0.0.1:3456"
Write-Host "✅ המערכת מוכנה! בחר כלי AI באשף החיבור בדפדפן." -ForegroundColor Green
