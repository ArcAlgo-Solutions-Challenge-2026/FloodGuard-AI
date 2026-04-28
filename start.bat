@echo off
echo Starting AI Flood Warning System...
echo.

echo [1/3] Starting ML Service on port 8000...
start "ML Service" cmd /k "cd ml-service && python app.py"
timeout /t 3 /nobreak > nul

echo [2/3] Starting Backend Server on port 5000...
start "Backend Server" cmd /k "cd server && npm run dev"
timeout /t 3 /nobreak > nul

echo [3/3] Starting Frontend on port 3000...
start "Frontend" cmd /k "cd client && npm run dev"

echo.
echo ========================================
echo All services are starting!
echo ========================================
echo ML Service:  http://localhost:8000
echo Backend:     http://localhost:5000
echo Frontend:    http://localhost:3000
echo ========================================
echo.
echo Press any key to close this window...
pause > nul
