Write-Host "Starting secure remote tunnel to http://localhost:3456 ..." -ForegroundColor Cyan
if (Get-Command cloudflared -ErrorAction SilentlyContinue) {
    cloudflared tunnel --url http://localhost:3456
} elseif (Get-Command tailscale -ErrorAction SilentlyContinue) {
    tailscale funnel 3456
} else {
    Write-Host "Installing cloudflared via winget..." -ForegroundColor Yellow
    winget install --id Cloudflare.cloudflared -e --accept-source-agreements --accept-package-agreements
    cloudflared tunnel --url http://localhost:3456
}