@echo off
echo ========================================
echo Starting AI Flood Warning System
echo ========================================
echo.

echo [1/3] Starting ML Service on port 8000...
start "ML Service" cmd /k "cd ml-service && python app.py"
timeout /t 3 /nobreak > nul

echo [2/3] Starting Backend Server on port 5000...
start "Backend Server" cmd /k "cd server && npm run dev"
timeout /t 5 /nobreak > nul

echo [3/3] Starting Frontend on port 3000...
start "Frontend" cmd /k "cd client && npm run dev"
timeout /t 8 /nobreak > nul

echo.
echo ========================================
echo Opening browser...
echo ========================================
start http://localhost:3000

echo.
echo ========================================
echo All services started!
echo ========================================
echo.
echo Frontend:    http://localhost:3000
echo Backend:     http://localhost:5000
echo ML Service:  http://localhost:8000
echo.
echo Login Credentials:
echo User:  user@test.com / password123
echo Admin: admin@test.com / admin123
echo.
echo Press any key to close this window...
pause > nul
