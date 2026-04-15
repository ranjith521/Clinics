# Quick Network Status Check
Write-Host "`nTruCare Clinics - Network Status" -ForegroundColor Cyan
Write-Host "================================`n" -ForegroundColor Cyan

# Get IP
$ip = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object {$_.IPAddress -like "192.168.*"} | Select-Object -First 1).IPAddress
Write-Host "Your IP Address: $ip" -ForegroundColor Green

# Check Firewall
$fw1= Get-NetFirewallRule -DisplayName "TruCare Backend" -ErrorAction SilentlyContinue
$fw2 = Get-NetFirewallRule -DisplayName "TruCare Frontend" -ErrorAction SilentlyContinue

Write-Host "`nFirewall Status:" -ForegroundColor Yellow
if ($fw1) { Write-Host "  Port 8000: ALLOWED" -ForegroundColor Green } else { Write-Host "  Port 8000: BLOCKED" -ForegroundColor Red }
if ($fw2) { Write-Host "  Port 4200: ALLOWED" -ForegroundColor Green } else { Write-Host "  Port 4200: BLOCKED" -ForegroundColor Red }

# Check Ports
$p1 = Get-NetTCPConnection -LocalPort 8000 -ErrorAction SilentlyContinue
$p2 = Get-NetTCPConnection -LocalPort 4200| -ErrorAction SilentlyContinue

Write-Host "`nServer Status:" -ForegroundColor Yellow
if ($p1) { Write-Host "  Backend (8000): RUNNING" -ForegroundColor Green } else { Write-Host "  Backend (8000): NOT RUNNING" -ForegroundColor Red }
if ($p2) { Write-Host "  Frontend (4200): RUNNING" -ForegroundColor Green } else { Write-Host "  Frontend (4200): NOT RUNNING" -ForegroundColor Red }

Write-Host "`nMobile Access URL:" -ForegroundColor Cyan
Write-Host "  http://$ip:4200" -ForegroundColor Green
Write-Host ""
