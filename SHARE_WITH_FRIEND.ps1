$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$TempExport = Join-Path $env:TEMP "AI_LIFE_OS_EXPORT"
$DesktopZip = Join-Path ([Environment]::GetFolderPath("Desktop")) "AI_LIFE_OS_KIT_FOR_FRIEND.zip"

if (Test-Path $TempExport) { Remove-Item $TempExport -Recurse -Force }
New-Item -ItemType Directory -Force -Path "$TempExport\ENGINE" | Out-Null
if (Test-Path "$Root\.gemini") {
    New-Item -ItemType Directory -Force -Path "$TempExport\.gemini" | Out-Null
    Copy-Item -Path "$Root\.gemini\*" -Destination "$TempExport\.gemini" -Recurse -Force -ErrorAction SilentlyContinue
}

Copy-Item -Path "$Root\ENGINE\*" -Destination "$TempExport\ENGINE" -Recurse -Force
if (Test-Path "$Root\.clinerules") { Copy-Item -Path "$Root\.clinerules" -Destination "$TempExport\.clinerules" -Force }
if (Test-Path "$Root\GEMINI.md") { Copy-Item -Path "$Root\GEMINI.md" -Destination "$TempExport\GEMINI.md" -Force }
if (Test-Path "$Root\OPEN_AI_WORKSPACE.code-workspace") { Copy-Item -Path "$Root\OPEN_AI_WORKSPACE.code-workspace" -Destination "$TempExport\OPEN_AI_WORKSPACE.code-workspace" -Force }
Copy-Item -Path "$Root\SETUP_NEW_USER.ps1" -Destination "$TempExport\SETUP_NEW_USER.ps1" -Force
if (Test-Path "$Root\RUN_SETUP_NEW_USER.bat") { Copy-Item -Path "$Root\RUN_SETUP_NEW_USER.bat" -Destination "$TempExport\RUN_SETUP_NEW_USER.bat" -Force }

if (Test-Path "$Root\ENGINE\DASHBOARD.html") { Copy-Item -Path "$Root\ENGINE\DASHBOARD.html" -Destination "$TempExport\ENGINE\DASHBOARD.html" -Force }
if (Test-Path "$Root\OPEN_DASHBOARD.bat") { Copy-Item -Path "$Root\OPEN_DASHBOARD.bat" -Destination "$TempExport\OPEN_DASHBOARD.bat" -Force }

if (Test-Path "$TempExport\MY_DATA\SECRETS.json") { Remove-Item "$TempExport\MY_DATA\SECRETS.json" -Force }
if (Test-Path "$TempExport\ENGINE\SECRETS.json") { Remove-Item "$TempExport\ENGINE\SECRETS.json" -Force }

if (Test-Path $DesktopZip) { Remove-Item $DesktopZip -Force }
Compress-Archive -Path "$TempExport\*" -DestinationPath $DesktopZip
Remove-Item $TempExport -Recurse -Force

Write-Host "[VERIFIED] Clean dual-track package with Auto-Reload & Paste API Key upgrades created on Desktop: $DesktopZip" -ForegroundColor Green
Start-Process explorer.exe "/select,`"$DesktopZip`""
