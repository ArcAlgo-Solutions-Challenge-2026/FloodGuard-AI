@echo off
echo ========================================
echo Restarting Frontend Server
echo ========================================
echo.

echo Step 1: Stopping all Node processes...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak > nul

echo Step 2: Clearing cache...
cd client
if exist node_modules\.vite rmdir /s /q node_modules\.vite
if exist dist rmdir /s /q dist

echo Step 3: Starting frontend server...
echo.
start "FloodGuard Frontend" cmd /k "npm run dev"

echo Step 4: Waiting for server to start...
timeout /t 10 /nobreak > nul

echo Step 5: Opening browser...
start http://localhost:3000

echo.
echo ========================================
echo Frontend Restarted!
echo ========================================
echo.
echo URL: http://localhost:3000
echo.
echo Login Credentials:
echo   User:  user@test.com / password123
echo   Admin: admin@test.com / admin123
echo.
echo After login, click "Reports" in navbar
echo to see the new Reports page!
echo.
echo Press any key to close...
pause > nul
