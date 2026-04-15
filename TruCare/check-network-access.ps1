# TruCare Clinics - Mobile Access Troubleshooting Guide

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "TruCare Clinics - Network Access Check" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

# Get IP Address
Write-Host "1. Checking IP Address..." -ForegroundColor Yellow
$ipAddress = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object {$_.IPAddress -like "192.168.*" -or $_.IPAddress -like "10.*"} | Select-Object -First 1).IPAddress
Write-Host "   Your IP: $ipAddress" -ForegroundColor Green

# Check Firewall Rules
Write-Host "`n2. Checking Firewall Rules..." -ForegroundColor Yellow
$rule8000 = Get-NetFirewallRule -DisplayName "TruCare Backend" -ErrorAction SilentlyContinue
$rule4200 = Get-NetFirewallRule -DisplayName "TruCare Frontend" -ErrorAction SilentlyContinue

if ($rule8000) {
    Write-Host "   ✓ Port 8000 (Backend) - Firewall rule exists" -ForegroundColor Green
} else {
    Write-Host "   ✗ Port 8000 (Backend) - Missing firewall rule" -ForegroundColor Red
    Write-Host "     Run: New-NetFirewallRule -DisplayName 'TruCare Backend' -Direction Inbound -LocalPort 8000 -Protocol TCP -Action Allow" -ForegroundColor Yellow
}

if ($rule4200) {
    Write-Host "   ✓ Port 4200 (Frontend) - Firewall rule exists" -ForegroundColor Green
} else {
    Write-Host "   ✗ Port 4200 (Frontend) - Missing firewall rule" -ForegroundColor Red
    Write-Host "     Run: New-NetFirewallRule -DisplayName 'TruCare Frontend' -Direction Inbound -LocalPort 4200 -Protocol TCP -Action Allow" -ForegroundColor Yellow
}

# Check if ports are listening
Write-Host "`n3. Checking if servers are running..." -ForegroundColor Yellow
$port8000 = Get-NetTCPConnection -LocalPort 8000 -ErrorAction SilentlyContinue
$port4200 = Get-NetTCPConnection -LocalPort 4200 -ErrorAction SilentlyContinue

if ($port8000) {
    Write-Host "   ✓ Backend running on port 8000" -ForegroundColor Green
} else {
    Write-Host "   ✗ Backend NOT running on port 8000" -ForegroundColor Red
    Write-Host "     Start backend: cd backend; .\.venv\Scripts\Activate.ps1; uvicorn main:app --host 0.0.0.0 --port 8000 --reload" -ForegroundColor Yellow
}

if ($port4200) {
    Write-Host "   ✓ Frontend running on port 4200" -ForegroundColor Green
} else {
    Write-Host "   ✗ Frontend NOT running on port 4200" -ForegroundColor Red
    Write-Host "     Start frontend: cd frontend; npx ng serve --host 0.0.0.0 --port 4200 --disable-host-check" -ForegroundColor Yellow
}

# Check WiFi status
Write-Host "`n4. Checking WiFi Connection..." -ForegroundColor Yellow
$wifi = Get-NetAdapter | Where-Object {$_.Status -eq "Up" -and $_.InterfaceDescription -like "*Wi-Fi*"}
if ($wifi) {
    Write-Host "   ✓ WiFi is connected" -ForegroundColor Green
} else {
    Write-Host "   ⚠ WiFi status unclear - ensure you're connected to WiFi" -ForegroundColor Yellow
}

# Summary
Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "Access URLs from Mobile Device" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "`nMake sure your mobile is on the SAME WiFi network!`n" -ForegroundColor Yellow
Write-Host "Frontend: http://$ipAddress:4200" -ForegroundColor Green
Write-Host "Backend:  http://$ipAddress:8000/docs`n" -ForegroundColor Green

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Troubleshooting Steps" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

Write-Host "If mobile still can't access:" -ForegroundColor Yellow
Write-Host "1. Ensure mobile is on SAME WiFi network as this computer" -ForegroundColor White
Write-Host "2. Restart both servers with --host 0.0.0.0 flag" -ForegroundColor White
Write-Host "3. Check Windows Firewall (see above)" -ForegroundColor White
Write-Host "4. Try accessing from mobile browser: http://$ipAddress:4200" -ForegroundColor White
Write-Host "5. If using VPN, disable it temporarily" -ForegroundColor White
Write-Host "6. Check router does not have AP isolation enabled" -ForegroundColor White
Write-Host ""

Write-Host "Current Server Status:" -ForegroundColor Yellow
Write-Host "- Backend should show: Uvicorn running on http://0.0.0.0:8000" -ForegroundColor White
Write-Host "- Frontend should show: Angular Live Development Server is listening on 0.0.0.0:4200" -ForegroundColor White
Write-Host ""
