Write-Host "=== AI_LIFE_OS_KIT: התקנה נקייה וללא תלויות חסומות ===" -ForegroundColor Cyan
if (-not (Test-Path "MY_DATA\SECRETS.json")) { Copy-Item "MY_DATA\SECRETS.example.json" "MY_DATA\SECRETS.json" }
if (-not (Test-Path "MY_DATA\USER_PROFILE.json")) { Copy-Item "MY_DATA\USER_PROFILE.example.json" "MY_DATA\USER_PROFILE.json" }
if (-not (Test-Path "MY_DATA\USER_MEMORY.md")) { Copy-Item "MY_DATA\USER_MEMORY.example.md" "MY_DATA\USER_MEMORY.md" }
if (-not (Test-Path "MY_DATA\RUN_LOG.json")) { Set-Content "MY_DATA\RUN_LOG.json" "[]" -Encoding UTF8 }
Start-Process node "ENGINE\server.js" -WindowStyle Hidden
Start-Sleep -Seconds 1
Start-Process "http://127.0.0.1:3456"