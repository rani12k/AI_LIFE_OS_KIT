$last = Get-Clipboard -Raw -ErrorAction SilentlyContinue
Write-Host "🤖 AI_LIFE_OS_KIT Auto-Pilot v3 Active! (Auto-Exec + Auto-GitHub Sync)" -ForegroundColor Green
while ($true) {
    $clip = Get-Clipboard -Raw -ErrorAction SilentlyContinue
    if ($clip -and $clip -ne $last -and $clip -match "(?m)^\s*# AI_OS_EXEC") {
        $last = $clip
        Write-Host "`n⚡ Executing patch automatically..." -ForegroundColor Cyan
        try {
            Invoke-Expression $clip
            Write-Host "✅ Patch applied! Running GitHub Auto-Sync..." -ForegroundColor Green
            $tsSync = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
            git add -A 2>$null
            git commit -m "Auto-sync: $tsSync" 2>$null
            git push origin local-sync 2>$null
            if ($LASTEXITCODE -eq 0) {
                Write-Host "☁️ GitHub Auto-Sync completed (branch: local-sync)!" -ForegroundColor Cyan
            }
        } catch {
            Write-Host "❌ Execution error: $_" -ForegroundColor Red
        }
    }
    Start-Sleep -Milliseconds 600
}
