@echo off
echo ========================================
echo   India Flood Model Training
echo ========================================
echo.

cd ml-service

echo [1/2] Generating data for 200 Indian locations...
python generate_india_data.py

echo.
echo [2/2] Training model...
python train_india_model.py

echo.
echo ========================================
echo   Training Complete!
echo ========================================
echo.
echo Model saved: ml-service\models\india_flood_model.pkl
echo Data saved: data\india_flood_data_200_locations.csv
echo.
echo To make predictions, run:
echo   cd ml-service
echo   python predict_india_locations.py
echo.
pause
