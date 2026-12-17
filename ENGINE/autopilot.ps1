$last = Get-Clipboard -Raw -ErrorAction SilentlyContinue
Write-Host "🛡️ AI_LIFE_OS_KIT Auto-Pilot v4 Active! (Auto-Exec + E2E Gatekeeper + Auto-Rollback + GitHub Sync)" -ForegroundColor Green
while ($true) {
    $clip = Get-Clipboard -Raw -ErrorAction SilentlyContinue
    if ($clip -and $clip -ne $last -and $clip -match "(?m)^\s*# AI_OS_EXEC") {
        $last = $clip
        Write-Host "`n⚡ Executing patch with E2E Gatekeeper protection..." -ForegroundColor Cyan
        # שמירת גיבוי לפני השינוי
        if (Test-Path "ENGINE\.backup") { Remove-Item "ENGINE\.backup" -Recurse -Force }
        New-Item -ItemType Directory -Path "ENGINE\.backup" -Force | Out-Null
        Copy-Item "ENGINE\*.js","ENGINE\*.html" "ENGINE\.backup\" -Force -ErrorAction SilentlyContinue
        
        try {
            Invoke-Expression $clip
            node ENGINE\verify_all.js
            if ($LASTEXITCODE -eq 0) {
                Write-Host "✅ E2E Gatekeeper PASSED! Syncing to GitHub..." -ForegroundColor Green
                $tsSync = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
                git add -A 2>$null
                git commit -m "Verified Auto-Sync: $tsSync" 2>$null
                git push origin local-sync 2>$null
                [console]::beep(1200, 350)
            } else {
                throw "Gatekeeper verification failed!"
            }
        } catch {
            Write-Host "❌ ERROR DETECTED: $_ — Rolling back to last working state!" -ForegroundColor Red
            Copy-Item "ENGINE\.backup\*" "ENGINE\" -Force -ErrorAction SilentlyContinue
            Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
            Start-Process -NoNewWindow -FilePath "node" -ArgumentList "ENGINE/server.js"
            [console]::beep(400, 200); [console]::beep(400, 200)
        }
    }
    Start-Sleep -Milliseconds 600
}
