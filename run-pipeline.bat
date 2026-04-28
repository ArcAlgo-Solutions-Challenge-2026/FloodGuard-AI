@echo off
echo ========================================
echo   ML Data Pipeline - Quick Start
echo ========================================
echo.

cd ml-service

echo [1/3] Checking Python installation...
python --version
if errorlevel 1 (
    echo ERROR: Python not found!
    pause
    exit /b 1
)

echo.
echo [2/3] Installing dependencies...
pip install -r requirements.txt

echo.
echo [3/3] Running ML Pipeline...
python pipeline_runner.py

echo.
echo ========================================
echo   Pipeline Complete!
echo ========================================
echo.
echo Check outputs in: ml-service\outputs\
echo Check models in: ml-service\models\
echo.
pause
