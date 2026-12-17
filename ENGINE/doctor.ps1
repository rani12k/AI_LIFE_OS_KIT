# AI LIFE OS - Plug & Play System Health Check (doctor.ps1)
Write-Host "=== AI LIFE OS: SYSTEM HEALTH & READINESS CHECK ===" -ForegroundColor Cyan

$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$Checks = @(
    @{ Name = "Core Master OS (00_MASTER_OS.md)"; Path = "$Root\ENGINE\00_MASTER_OS.md" },
    @{ Name = "Cost Ledger (TOOLS_AND_COSTS.csv)"; Path = "$Root\ENGINE\TOOLS_AND_COSTS.csv" },
    @{ Name = "User Profile (USER_PROFILE.json)"; Path = "$Root\MY_DATA\USER_PROFILE.json" },
    @{ Name = "Active Infra Project (CURRENT.md)"; Path = "$Root\MY_DATA\01_WORK_AND_BIZ\CURRENT.md" }
)

foreach ($c in $Checks) {
    if (Test-Path $c.Path) {
        Write-Host "[VERIFIED] $($c.Name)" -ForegroundColor Green
    } else {
        Write-Host "[BLOCKED] Missing: $($c.Name)" -ForegroundColor Red
    }
}

if (Get-Command node -ErrorAction SilentlyContinue) {
    Write-Host "[VERIFIED] Node.js installed: $(node -v)" -ForegroundColor Green
} else {
    Write-Host "[BLOCKED] Node.js is missing" -ForegroundColor Red
}

if (Get-Command gemini -ErrorAction SilentlyContinue) {
    Write-Host "[VERIFIED] Gemini CLI installed" -ForegroundColor Green
} else {
    Write-Host "[BLOCKED] Gemini CLI is missing" -ForegroundColor Red
}

Write-Host "=== HEALTH CHECK COMPLETE ===" -ForegroundColor Cyan
