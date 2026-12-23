param([string]$CloudUrl = "https://ai-life-os-kit.onrender.com", [string]$WorkspaceMode = "dual")
Write-Host "=== AI Life OS: End-to-End System Runner ===" -ForegroundColor Cyan
$Body = @{ runner = "new_user_setup"; workspaceMode = $WorkspaceMode } | ConvertTo-Json -Depth 3
$Res = Invoke-RestMethod -Uri "$CloudUrl/api/runners/exec" -Method Post -ContentType "application/json" -Body $Body
Write-Host ("Status: " + $Res.ok) -ForegroundColor Green
$Res.logs | ForEach-Object { Write-Host ("  -> " + $_) }
