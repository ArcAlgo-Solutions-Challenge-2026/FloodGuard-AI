@echo off
echo ========================================
echo   FloodGuard AI - Complete System
echo ========================================
echo.

echo Starting ML Backend Service...
start "ML Backend" cmd /k "cd ml-service && python app.py"

timeout /t 3 /nobreak > nul

echo Starting Frontend...
start "Frontend" cmd /k "cd client && npm run dev"

echo.
echo ========================================
echo   System Starting...
echo ========================================
echo.
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
echo.
echo Press any key to stop all services...
pause > nul

taskkill /FI "WindowTitle eq ML Backend*" /T /F
taskkill /FI "WindowTitle eq Frontend*" /T /F

echo.
echo All services stopped.
pause
