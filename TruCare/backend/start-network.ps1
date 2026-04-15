# Start TruCare Backend Server for Network Access
# This allows other devices on the same WiFi to access the backend

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Starting TruCare Clinics Backend Server" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Network Access Enabled!" -ForegroundColor Green
Write-Host "Backend will be accessible at:" -ForegroundColor Yellow
Write-Host "  - Local:   http://localhost:8000" -ForegroundColor White
Write-Host "  - Network: http://192.168.0.3:8000" -ForegroundColor White
Write-Host "  - API Docs: http://192.168.0.3:8000/docs" -ForegroundColor White
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

# Activate virtual environment
& .\.venv\Scripts\Activate.ps1

# Start server with network access
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
