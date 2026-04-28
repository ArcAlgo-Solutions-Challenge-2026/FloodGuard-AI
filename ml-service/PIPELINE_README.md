# 🔄 ML Data Pipeline

Complete end-to-end data pipeline for flood prediction ML tasks.

## 📁 Pipeline Structure

```
ml-service/
├── pipeline/
│   ├── __init__.py
│   ├── config.py                  # Configuration parameters
│   ├── data_ingestion.py          # Load data from multiple sources
│   ├── data_validation.py         # Validate data quality
│   ├── data_transformation.py     # Clean and transform data
│   ├── feature_engineering.py     # Create advanced features
│   ├── model_trainer.py           # Train ML models
│   └── model_evaluator.py         # Evaluate and compare models
├── pipeline_runner.py             # Main pipeline orchestrator
├── outputs/                       # Generated outputs
└── models/                        # Saved models
```

## 🚀 Quick Start

### Run Complete Pipeline

```bash
cd ml-service
python pipeline_runner.py
```

### Run Individual Steps

```python
from pipeline import DataIngestion, DataTransformation, ModelTrainer

# Load data
ingestion = DataIngestion('../data')
data = ingestion.load_flood_data()

# Transform data
transformer = DataTransformation(data)
transformer.handle_missing_values()
processed = transformer.get_transformed_data()

# Train model
trainer = ModelTrainer(processed)
trainer.prepare_data()
trainer.train_all_models()
```

## 📊 Pipeline Steps

### 1. Data Ingestion
- Load flood probability data
- Load weather data
- Load population data
- Merge multiple sources

### 2. Data Validation
- Check missing values
- Detect duplicates
- Identify outliers
- Validate data types
- Generate validation report

### 3. Data Transformation
- Handle missing values (mean/median/forward fill)
- Remove duplicates
- Handle outliers (clip/remove)
- Scale features (standard/minmax)
- Encode categorical variables

### 4. Feature Engineering
- **Interaction features**: Monsoon × Drainage, Urban × Deforestation
- **Aggregated scores**: Natural risk, Human risk, Infrastructure score
- **Polynomial features**: Squared terms for key variables
- **Ratio features**: Dam/Siltation, Watershed/Wetland ratios
- **Risk categories**: LOW, MEDIUM, HIGH, CRITICAL

### 5. Model Training
- Random Forest Regressor
- Gradient Boosting Regressor
- Linear Regression
- Cross-validation
- Feature importance analysis

### 6. Model Evaluation
- RMSE, MAE, R², MAPE metrics
- Model comparison
- Prediction intervals
- Best model selection

## 📈 Output Files

```
outputs/
├── validation_report.json      # Data quality report
├── processed_data.csv          # Cleaned dataset
├── feature_importance.csv      # Top features
├── model_comparison.csv        # Model performance
└── evaluation_report.json      # Final evaluation

models/
└── best_model.pkl             # Trained model
```

## ⚙️ Configuration

Edit `pipeline/config.py`:

```python
# Data processing
MISSING_VALUE_STRATEGY = 'mean'
OUTLIER_METHOD = 'clip'

# Model parameters
RANDOM_FOREST_PARAMS = {
    'n_estimators': 100,
    'max_depth': 10
}

# Feature engineering
TOP_N_FEATURES = 15
```

## 🔧 Advanced Usage

### Custom Pipeline

```python
from pipeline_runner import MLPipeline

pipeline = MLPipeline(data_dir='../data', output_dir='custom_outputs')

# Run specific steps
pipeline.run_ingestion()
pipeline.run_validation()
pipeline.run_transformation()
pipeline.run_feature_engineering()
models, trainer = pipeline.run_model_training()
report = pipeline.run_evaluation(trainer)
```

### Load Trained Model

```python
import joblib

model = joblib.load('models/best_model.pkl')
prediction = model.predict([[5, 8, 6, 7, ...]])  # 20 features
```

## 📊 Feature List

**Original Features (20):**
- MonsoonIntensity, TopographyDrainage, RiverManagement
- Deforestation, Urbanization, ClimateChange
- DamsQuality, Siltation, AgriculturalPractices
- Encroachments, IneffectiveDisasterPreparedness
- DrainageSystems, CoastalVulnerability, Landslides
- Watersheds, DeterioratingInfrastructure
- PopulationScore, WetlandLoss, InadequatePlanning
- PoliticalFactors

**Engineered Features:**
- environmental_risk, infrastructure_score, human_impact
- monsoon_drainage_interaction, urban_deforest_interaction
- natural_risk_score, human_risk_score
- Polynomial features (squared terms)
- Ratio features

## 🎯 Model Performance

Expected metrics:
- **RMSE**: < 0.05
- **R²**: > 0.85
- **MAE**: < 0.04

## 🔍 Validation Checks

- Missing values: < 5%
- Duplicates: 0
- Outliers: Handled via clipping
- Data types: Validated
- Feature correlations: Analyzed

## 📝 Logging

Pipeline logs all steps:
```
2024-01-15 10:30:00 - INFO - STEP 1: DATA INGESTION
2024-01-15 10:30:01 - INFO - Loaded 1000 records
2024-01-15 10:30:02 - INFO - STEP 2: DATA VALIDATION
...
```

## 🐛 Troubleshooting

**Issue**: FileNotFoundError
- Ensure data files exist in `../data/` directory

**Issue**: Missing columns
- Check if dataset has required features
- Pipeline adapts to available columns

**Issue**: Low model performance
- Increase n_estimators
- Tune hyperparameters in config.py
- Add more training data

## 🔄 Integration with Flask API

```python
# In app.py
import joblib

model = joblib.load('models/best_model.pkl')

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    features = [data[col] for col in FEATURE_COLUMNS]
    prediction = model.predict([features])[0]
    return jsonify({'flood_probability': float(prediction)})
```

## 📦 Dependencies

```
pandas
numpy
scikit-learn
joblib
```

## 🎓 Best Practices

1. **Always validate data** before training
2. **Save validation reports** for audit trails
3. **Use cross-validation** for robust evaluation
4. **Monitor feature importance** to understand model
5. **Version control models** with timestamps
6. **Document hyperparameters** in config

## 🚀 Next Steps

- Add deep learning models (LSTM, Neural Networks)
- Implement automated hyperparameter tuning
- Add real-time prediction API
- Create visualization dashboard
- Implement model versioning
- Add A/B testing framework
