@echo off
echo ========================================
echo   Opening FloodGuard AI in Browser
echo ========================================
echo.

echo Checking if services are running...
timeout /t 2 /nobreak > nul

echo Opening application...
start http://localhost:3000

echo.
echo ========================================
echo   Browser opened!
echo ========================================
echo.
echo If the page doesn't load:
echo 1. Make sure backend is running (port 8000)
echo 2. Make sure frontend is running (port 3000)
echo 3. Run start-all.bat to start both services
echo.
pause
