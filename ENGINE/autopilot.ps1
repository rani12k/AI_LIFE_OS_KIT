$last = Get-Clipboard -Raw -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Path "ENGINE\_TMP","ENGINE\BACKUP" -Force | Out-Null
Write-Host "AI_LIFE_OS_KIT Auto-Pilot v5 Active! (Snapshots + E2E Gatekeeper + GitHub Sync)" -ForegroundColor Green
while ($true) {
    $clip = Get-Clipboard -Raw -ErrorAction SilentlyContinue
    if ($clip -and $clip -ne $last -and $clip -match "(?m)^\s*# AI_OS_EXEC") {
        $last = $clip
        $Error.Clear()
        Remove-Item "ENGINE\_TMP\last_warning.txt" -Force -ErrorAction SilentlyContinue
        $snapDir = "ENGINE\BACKUP\SNAP_" + (Get-Date -Format "yyyyMMdd_HHmmss")
        New-Item -ItemType Directory -Path "$snapDir\adapters" -Force | Out-Null
        Copy-Item "ENGINE\*.js","ENGINE\*.html" "$snapDir\" -Force -ErrorAction SilentlyContinue
        Copy-Item "ENGINE\adapters\*.js" "$snapDir\adapters\" -Force -ErrorAction SilentlyContinue
        Write-Host "`nExecuting patch (Snapshot: $snapDir)..." -ForegroundColor Cyan
        try {
            Invoke-Expression $clip
            node ENGINE\verify_all.js
            if ($LASTEXITCODE -eq 0) {
                if ($Error.Count -gt 0) {
                    $wTxt = ($Error | ForEach-Object { $_.ToString() }) -join "`n---`n"
                    [System.IO.File]::WriteAllText("ENGINE\_TMP\last_warning.txt", $wTxt, (New-Object System.Text.UTF8Encoding $false))
                    [console]::beep(600, 200); [console]::beep(400, 300)
                }
                Write-Host "E2E Gatekeeper PASSED! Syncing to GitHub..." -ForegroundColor Green
                $tsSync = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
                git add -A 2>$null
                git commit -m "Verified Auto-Sync: $tsSync" 2>$null
                git push origin local-sync 2>$null
                [console]::beep(1200, 350)
            } else {
                throw "Gatekeeper verification failed!"
            }
        } catch {
            Write-Host "ERROR DETECTED: $_ - Rolling back to $snapDir" -ForegroundColor Red
            Copy-Item "$snapDir\*.js","$snapDir\*.html" "ENGINE\" -Force -ErrorAction SilentlyContinue
            Copy-Item "$snapDir\adapters\*.js" "ENGINE\adapters\" -Force -ErrorAction SilentlyContinue
            Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
            Start-Process -WindowStyle Hidden -FilePath "node" -ArgumentList "ENGINE\server.js"
            [console]::beep(400, 200); [console]::beep(400, 200)
        }
    }
    Start-Sleep -Milliseconds 600
}