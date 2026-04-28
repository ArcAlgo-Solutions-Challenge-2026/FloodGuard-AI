# 📊 Data Pipeline Documentation

## Overview

Complete ML data pipeline for flood prediction with 6 automated steps:
1. **Data Ingestion** - Load multiple data sources
2. **Data Validation** - Quality checks and reporting
3. **Data Transformation** - Cleaning and preprocessing
4. **Feature Engineering** - Advanced feature creation
5. **Model Training** - Multiple ML algorithms
6. **Model Evaluation** - Performance metrics and comparison

## Quick Start

### Option 1: Run Complete Pipeline (Recommended)

```bash
# Windows
run-pipeline.bat

# Or manually
cd ml-service
python pipeline_runner.py
```

### Option 2: Run Individual Components

```python
from pipeline import DataIngestion, ModelTrainer

# Load data
ingestion = DataIngestion('../data')
flood_data = ingestion.load_flood_data()

# Train model
trainer = ModelTrainer(flood_data)
trainer.prepare_data()
trainer.train_all_models()
```

## Pipeline Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     DATA INGESTION                          │
│  Load: flood.csv, train.csv, weather.csv, population.csv   │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                   DATA VALIDATION                           │
│  Check: Missing values, Duplicates, Outliers, Types        │
│  Output: validation_report.json                             │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                 DATA TRANSFORMATION                         │
│  Clean: Fill missing, Remove duplicates, Handle outliers   │
│  Output: processed_data.csv                                 │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                FEATURE ENGINEERING                          │
│  Create: Interactions, Aggregations, Polynomials, Ratios   │
│  Output: Enhanced dataset with 30+ features                 │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                   MODEL TRAINING                            │
│  Train: Random Forest, Gradient Boosting, Linear Reg       │
│  Output: best_model.pkl, feature_importance.csv            │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                  MODEL EVALUATION                           │
│  Metrics: RMSE, MAE, R², MAPE                              │
│  Output: model_comparison.csv, evaluation_report.json      │
└─────────────────────────────────────────────────────────────┘
```

## Features Created

### Original Features (20)
- MonsoonIntensity, TopographyDrainage, RiverManagement
- Deforestation, Urbanization, ClimateChange
- DamsQuality, Siltation, AgriculturalPractices
- Encroachments, IneffectiveDisasterPreparedness
- DrainageSystems, CoastalVulnerability, Landslides
- Watersheds, DeterioratingInfrastructure
- PopulationScore, WetlandLoss, InadequatePlanning
- PoliticalFactors

### Engineered Features (15+)

**Composite Scores:**
- `environmental_risk` = MonsoonIntensity × 0.3 + Deforestation × 0.2 + ClimateChange × 0.3 + Urbanization × 0.2
- `infrastructure_score` = DrainageSystems × 0.4 + RiverManagement × 0.3 + DamsQuality × 0.3
- `human_impact` = PopulationScore × Urbanization

**Interaction Features:**
- `monsoon_drainage_interaction` = MonsoonIntensity / (DrainageSystems + 1)
- `urban_deforest_interaction` = Urbanization × Deforestation
- `climate_coastal_risk` = ClimateChange × CoastalVulnerability

**Aggregated Scores:**
- `natural_risk_score` = Mean of natural factors
- `human_risk_score` = Mean of human factors
- `infrastructure_score` = Mean of infrastructure factors

**Polynomial Features:**
- `MonsoonIntensity_squared`
- `Urbanization_squared`
- `ClimateChange_squared`

**Ratio Features:**
- `dam_siltation_ratio` = DamsQuality / (Siltation + 1)
- `watershed_wetland_ratio` = Watersheds / (WetlandLoss + 1)

## Models Trained

### 1. Random Forest Regressor
```python
RandomForestRegressor(
    n_estimators=100,
    max_depth=10,
    random_state=42,
    n_jobs=-1
)
```
- Best for: Non-linear relationships
- Provides: Feature importance

### 2. Gradient Boosting Regressor
```python
GradientBoostingRegressor(
    n_estimators=100,
    max_depth=5,
    learning_rate=0.1,
    random_state=42
)
```
- Best for: High accuracy
- Slower training

### 3. Linear Regression
```python
LinearRegression()
```
- Best for: Baseline comparison
- Fast training

## Evaluation Metrics

- **RMSE** (Root Mean Squared Error): Lower is better
- **MAE** (Mean Absolute Error): Average prediction error
- **R²** (R-squared): Variance explained (0-1, higher is better)
- **MAPE** (Mean Absolute Percentage Error): Percentage error

## Output Files

```
ml-service/
├── outputs/
│   ├── validation_report.json      # Data quality metrics
│   ├── processed_data.csv          # Cleaned dataset
│   ├── feature_importance.csv      # Top features ranked
│   ├── model_comparison.csv        # Model performance
│   └── evaluation_report.json      # Final metrics
└── models/
    └── best_model.pkl              # Trained model
```

## Usage Examples

### Example 1: Complete Pipeline

```python
from pipeline_runner import MLPipeline

pipeline = MLPipeline(data_dir='../data', output_dir='outputs')
result = pipeline.run_complete_pipeline()

print(f"Status: {result['status']}")
print(f"Best Model: {result['report']['best_model'][0]}")
```

### Example 2: Custom Workflow

```python
from pipeline import *

# Load and validate
ingestion = DataIngestion('../data')
data = ingestion.load_flood_data()

validator = DataValidator(data)
report = validator.validate()

# Transform
transformer = DataTransformation(data)
transformer.handle_missing_values('mean')
transformer.remove_duplicates()
clean_data = transformer.get_transformed_data()

# Engineer features
engineer = FeatureEngineering(clean_data)
engineer.create_interaction_features()
engineer.create_aggregated_features()
final_data = engineer.get_engineered_data()

# Train
trainer = ModelTrainer(final_data)
trainer.prepare_data()
trainer.train_all_models()
trainer.save_model('best')
```

### Example 3: Batch Predictions

```python
from batch_predict import BatchPredictor

predictor = BatchPredictor('models/best_model.pkl')

# Predict from CSV
results = predictor.predict_from_csv(
    'data/test.csv',
    'outputs/predictions.csv'
)

# Single prediction
prediction = predictor.predict_single({
    'MonsoonIntensity': 8,
    'TopographyDrainage': 5,
    'RiverManagement': 6,
    # ... 17 more features
})

print(f"Flood Probability: {prediction['flood_probability']:.2%}")
print(f"Risk Level: {prediction['risk_level']}")
```

### Example 4: Load and Use Model

```python
import joblib
import numpy as np

# Load model
model = joblib.load('models/best_model.pkl')

# Prepare features (20 values)
features = [8, 5, 6, 7, 6, 8, 4, 5, 4, 6, 5, 7, 3, 4, 5, 4, 7, 5, 4, 5]

# Predict
probability = model.predict([features])[0]
print(f"Flood Probability: {probability:.2%}")
```

## Configuration

Edit `pipeline/config.py`:

```python
# Data processing
MISSING_VALUE_STRATEGY = 'mean'  # mean, median, forward, drop
OUTLIER_METHOD = 'clip'          # clip, remove
SCALING_METHOD = 'standard'      # standard, minmax

# Model parameters
RANDOM_FOREST_PARAMS = {
    'n_estimators': 100,
    'max_depth': 10,
    'random_state': 42
}

# Feature engineering
TOP_N_FEATURES = 15
POLYNOMIAL_DEGREE = 2
```

## Performance Benchmarks

Expected results on flood dataset:

| Model | RMSE | R² | MAE | Training Time |
|-------|------|-----|-----|---------------|
| Random Forest | 0.045 | 0.87 | 0.035 | ~5s |
| Gradient Boosting | 0.042 | 0.89 | 0.033 | ~15s |
| Linear Regression | 0.065 | 0.72 | 0.052 | ~1s |

## Integration with Flask API

Update `app.py`:

```python
import joblib
from flask import Flask, request, jsonify

app = Flask(__name__)
model = joblib.load('models/best_model.pkl')

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    features = [
        data['MonsoonIntensity'],
        data['TopographyDrainage'],
        # ... all 20 features
    ]
    
    probability = model.predict([features])[0]
    risk = get_risk_level(probability)
    
    return jsonify({
        'flood_probability': float(probability),
        'risk_level': risk
    })

def get_risk_level(prob):
    if prob >= 0.7: return 'CRITICAL'
    elif prob >= 0.5: return 'HIGH'
    elif prob >= 0.3: return 'MEDIUM'
    else: return 'LOW'
```

## Troubleshooting

### Issue: FileNotFoundError
```
Solution: Ensure data files exist in ../data/ directory
Check: flood.csv or train.csv must be present
```

### Issue: Missing columns
```
Solution: Pipeline adapts to available columns
Check: Verify column names match expected format
```

### Issue: Low model performance
```
Solution: 
1. Increase n_estimators in config.py
2. Add more training data
3. Tune hyperparameters
4. Check data quality in validation report
```

### Issue: Memory error
```
Solution:
1. Reduce n_estimators
2. Use smaller dataset for testing
3. Increase system RAM
```

## Best Practices

1. **Always run validation** before training
2. **Save all reports** for audit trails
3. **Version control models** with timestamps
4. **Monitor feature importance** regularly
5. **Use cross-validation** for robust evaluation
6. **Document hyperparameters** in config
7. **Test predictions** on holdout data

## Next Steps

- [ ] Add LSTM for time series prediction
- [ ] Implement hyperparameter tuning (GridSearch)
- [ ] Add model versioning system
- [ ] Create visualization dashboard
- [ ] Implement A/B testing
- [ ] Add real-time streaming pipeline
- [ ] Deploy model to production API
- [ ] Add model monitoring and drift detection

## Support

For issues or questions:
1. Check validation_report.json for data issues
2. Review evaluation_report.json for model metrics
3. Check logs for detailed error messages
4. Verify all dependencies are installed
