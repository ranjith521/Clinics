# Start TruCare Frontend Server for Network Access
# This allows other devices on the same WiFi to access the application

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Starting TruCare Clinics Frontend Server" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Network Access Enabled!" -ForegroundColor Green
Write-Host "Frontend will be accessible at:" -ForegroundColor Yellow
Write-Host "  - Local:   http://localhost:4200" -ForegroundColor White
Write-Host "  - Network: http://192.168.0.3:4200" -ForegroundColor White
Write-Host ""
Write-Host "Access from your mobile device:" -ForegroundColor Green
Write-Host "  http://192.168.0.3:4200" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

# Start Angular dev server with network access
npx ng serve --host 0.0.0.0 --port 4200 --disable-host-check
