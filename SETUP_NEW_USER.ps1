# AI LIFE OS - Full Visual Plug & Play Installer (v5.0)
$ErrorActionPreference = "Stop"
Write-Host "=== AI LIFE OS: DUAL-TRACK INSTALLER ===" -ForegroundColor Cyan

$NewUser = Read-Host "Enter your first name (English recommended) and press Enter"
if ([string]::IsNullOrWhiteSpace($NewUser)) { $NewUser = "User" }

Write-Host "`nChoose your installation track:" -ForegroundColor Yellow
Write-Host "1. End-User (משתמש קצה) - Clean installation: VS Code + Cline extension only, plus life folders 02-04 (Mental/Health, Home/Family, Finance), without GitHub/CLI/Creator tools."
Write-Host "2. Creator (מפתח מוצרים) - Full system including Node.js, Gemini CLI, VS Code, Cline, and folder 01_WORK_AND_BIZ (plus 02-04)."
$TrackChoice = Read-Host "Enter track number (1 or 2) [Default: 1]"
if ([string]::IsNullOrWhiteSpace($TrackChoice)) { $TrackChoice = "1" }

$ScriptRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$DataDir = Join-Path $ScriptRoot "MY_DATA"

if ($TrackChoice -eq "2") {
    $Folders = @(
        "$DataDir",
        "$DataDir\01_WORK_AND_BIZ\ARCHIVE",
        "$DataDir\02_HEALTH_AND_SPORT\ARCHIVE",
        "$DataDir\03_HOME_DIY_SHOPPING\ARCHIVE",
        "$DataDir\04_LIFE_AND_IDEAS\ARCHIVE"
    )
} else {
    $Folders = @(
        "$DataDir",
        "$DataDir\02_HEALTH_AND_SPORT\ARCHIVE",
        "$DataDir\03_HOME_DIY_SHOPPING\ARCHIVE",
        "$DataDir\04_LIFE_AND_IDEAS\ARCHIVE"
    )
}

foreach ($f in $Folders) { New-Item -ItemType Directory -Force -Path $f | Out-Null }

$Profile = @{ OwnerName = $NewUser; CreatedDate = (Get-Date -Format "yyyy-MM-dd"); MonthlyBudgetILS = 0; Track = if ($TrackChoice -eq "2") { "Creator" } else { "End-User" } } | ConvertTo-Json
Set-Content -Path "$DataDir\USER_PROFILE.json" -Value $Profile -Encoding UTF8

if ($TrackChoice -eq "2") {
    Set-Content -Path "$DataDir\01_WORK_AND_BIZ\CURRENT.md" -Value "# ACTIVE PROJECT: AI ONE FOCAL POINT`n- Installed for $NewUser (Creator Track - 0 ILS Tier)." -Encoding UTF8
}
Set-Content -Path "$DataDir\02_HEALTH_AND_SPORT\CURRENT.md" -Value "# HEALTH & SPORT`n- Ready for goals and tracking." -Encoding UTF8
Set-Content -Path "$DataDir\03_HOME_DIY_SHOPPING\CURRENT.md" -Value "# HOME, DIY & SHOPPING`n- Ready for active tasks." -Encoding UTF8
Set-Content -Path "$DataDir\04_LIFE_AND_IDEAS\CURRENT.md" -Value "# LIFE & IDEAS`n- Ready for notes and ideas." -Encoding UTF8

# Install VS Code
if (-not (Get-Command code -ErrorAction SilentlyContinue)) {
    winget install Microsoft.VisualStudioCode --accept-package-agreements --accept-source-agreements
}

if ($TrackChoice -eq "2") {
    # Creator Track: Install Node.js & Gemini CLI
    if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
        winget install OpenJS.NodeJS.LTS --accept-package-agreements --accept-source-agreements
    }
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
    Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned -Force
    npm install -g @google/gemini-cli@latest
}

# Install Cline extension for both tracks as the sole visual AI interface
code --install-extension saoudrizwan.claude-dev --force

Write-Host "=== SETUP COMPLETE FOR $NewUser ($(if ($TrackChoice -eq "2") { "Creator Track" } else { "End-User Track" }))! Double-click OPEN_AI_WORKSPACE.code-workspace to start ===" -ForegroundColor Green

