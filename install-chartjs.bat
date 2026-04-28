@echo off
echo ========================================
echo   Installing Chart.js Dependencies
echo ========================================
echo.

cd client

echo Installing chart.js and react-chartjs-2...
call npm install chart.js react-chartjs-2

echo.
echo ========================================
echo   Installation Complete!
echo ========================================
echo.
echo Chart.js has been installed successfully.
echo You can now use the Analytics dashboard.
echo.
pause
