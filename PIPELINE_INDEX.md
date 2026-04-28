# 📋 ML Data Pipeline - Complete Index

## 🎯 Overview

Complete end-to-end ML data pipeline for flood prediction with automated data processing, feature engineering, model training, and evaluation.

## 📁 File Structure

```
Solutions Challenge 2026/
│
├── ml-service/
│   ├── pipeline/                          # Core pipeline modules
│   │   ├── __init__.py                   # Package initialization
│   │   ├── config.py                     # Configuration parameters
│   │   ├── data_ingestion.py            # Load multiple data sources
│   │   ├── data_validation.py           # Quality checks and validation
│   │   ├── data_transformation.py       # Data cleaning and preprocessing
│   │   ├── feature_engineering.py       # Advanced feature creation
│   │   ├── model_trainer.py             # Train multiple ML models
│   │   └── model_evaluator.py           # Model evaluation and comparison
│   │
│   ├── pipeline_runner.py                # Main pipeline orchestrator
│   ├── batch_predict.py                  # Batch prediction script
│   ├── app.py                            # Flask API (existing)
│   ├── requirements.txt                  # Python dependencies
│   │
│   ├── outputs/                          # Generated outputs (created on run)
│   │   ├── validation_report.json
│   │   ├── processed_data.csv
│   │   ├── feature_importance.csv
│   │   ├── model_comparison.csv
│   │   └── evaluation_report.json
│   │
│   └── models/                           # Saved models (created on run)
│       └── best_model.pkl
│
├── data/                                  # Input datasets
│   ├── flood.csv
│   ├── train.csv
│   ├── test.csv
│   ├── Project 1 - Weather Dataset.csv
│   └── world_population.csv
│
├── run-pipeline.bat                       # Quick start script (Windows)
├── PIPELINE_QUICK_START.md               # Quick reference guide
├── DATA_PIPELINE_GUIDE.md                # Detailed documentation
└── PIPELINE_README.md                    # Complete pipeline guide
```

## 🚀 Getting Started

### Step 1: Install Dependencies
```bash
cd ml-service
pip install -r requirements.txt
```

### Step 2: Run Pipeline
```bash
# Option A: Use batch script (Windows)
run-pipeline.bat

# Option B: Run directly
cd ml-service
python pipeline_runner.py
```

### Step 3: Check Outputs
```bash
# View results
cd ml-service/outputs
dir

# Check model
cd ../models
dir
```

## 📚 Documentation Files

| File | Purpose | Audience |
|------|---------|----------|
| **PIPELINE_QUICK_START.md** | Quick reference, commands, examples | All users |
| **DATA_PIPELINE_GUIDE.md** | Detailed usage, integration, troubleshooting | Developers |
| **PIPELINE_README.md** | Technical details, architecture, API | Advanced users |
| **pipeline/config.py** | Configuration parameters | Customization |

## 🔧 Pipeline Modules

### 1. Data Ingestion (`data_ingestion.py`)
**Purpose**: Load data from multiple sources
- Load flood probability data (flood.csv, train.csv)
- Load weather data (Weather Dataset.csv)
- Load population data (world_population.csv)
- Merge and prepare datasets

**Key Methods**:
- `load_flood_data()` - Load flood dataset
- `load_weather_data()` - Load weather dataset
- `load_population_data()` - Load population dataset
- `load_all()` - Load all datasets

### 2. Data Validation (`data_validation.py`)
**Purpose**: Validate data quality and integrity
- Check missing values
- Detect duplicates
- Identify outliers (IQR method)
- Validate data types
- Generate validation report

**Key Methods**:
- `check_missing_values()` - Find missing data
- `check_duplicates()` - Find duplicate rows
- `check_outliers()` - Detect outliers
- `validate()` - Run all checks

### 3. Data Transformation (`data_transformation.py`)
**Purpose**: Clean and preprocess data
- Handle missing values (mean/median/forward fill)
- Remove duplicates
- Handle outliers (clip/remove)
- Scale features (standard/minmax)
- Encode categorical variables
- Create flood-specific features

**Key Methods**:
- `handle_missing_values()` - Fill missing data
- `remove_duplicates()` - Remove duplicate rows
- `handle_outliers()` - Process outliers
- `scale_features()` - Normalize data
- `create_flood_features()` - Domain features

### 4. Feature Engineering (`feature_engineering.py`)
**Purpose**: Create advanced features for ML
- Interaction features (Monsoon × Drainage)
- Aggregated risk scores (Natural, Human, Infrastructure)
- Polynomial features (squared terms)
- Ratio features (Dam/Siltation)
- Risk categories (LOW, MEDIUM, HIGH, CRITICAL)

**Key Methods**:
- `create_interaction_features()` - Feature interactions
- `create_aggregated_features()` - Composite scores
- `create_polynomial_features()` - Polynomial terms
- `create_ratio_features()` - Ratio calculations
- `select_top_features()` - Feature selection

### 5. Model Trainer (`model_trainer.py`)
**Purpose**: Train and compare ML models
- Random Forest Regressor
- Gradient Boosting Regressor
- Linear Regression
- Cross-validation
- Feature importance analysis

**Key Methods**:
- `prepare_data()` - Train/test split
- `train_random_forest()` - Train RF model
- `train_gradient_boosting()` - Train GB model
- `train_all_models()` - Train all models
- `save_model()` - Save trained model

### 6. Model Evaluator (`model_evaluator.py`)
**Purpose**: Evaluate and compare models
- Calculate RMSE, MAE, R², MAPE
- Compare model performance
- Select best model
- Generate evaluation report

**Key Methods**:
- `evaluate_model()` - Evaluate single model
- `evaluate_all_models()` - Evaluate all models
- `compare_models()` - Compare performance
- `get_best_model()` - Select best model

## 🎯 Key Features

### Input Features (20)
1. MonsoonIntensity
2. TopographyDrainage
3. RiverManagement
4. Deforestation
5. Urbanization
6. ClimateChange
7. DamsQuality
8. Siltation
9. AgriculturalPractices
10. Encroachments
11. IneffectiveDisasterPreparedness
12. DrainageSystems
13. CoastalVulnerability
14. Landslides
15. Watersheds
16. DeterioratingInfrastructure
17. PopulationScore
18. WetlandLoss
19. InadequatePlanning
20. PoliticalFactors

### Engineered Features (15+)
- environmental_risk
- infrastructure_score
- human_impact
- monsoon_drainage_interaction
- urban_deforest_interaction
- climate_coastal_risk
- natural_risk_score
- human_risk_score
- infrastructure_score
- MonsoonIntensity_squared
- Urbanization_squared
- ClimateChange_squared
- dam_siltation_ratio
- watershed_wetland_ratio
- risk_category

## 📊 Output Files

### outputs/validation_report.json
```json
{
  "total_records": 1000,
  "missing_values": {...},
  "duplicates": 0,
  "outliers": {...},
  "data_types": {...}
}
```

### outputs/model_comparison.csv
```
model_name,rmse,mae,r2,mape
random_forest,0.045,0.035,0.87,4.2
gradient_boosting,0.042,0.033,0.89,3.8
linear_regression,0.065,0.052,0.72,6.5
```

### outputs/feature_importance.csv
```
feature,importance
MonsoonIntensity,0.18
DrainageSystems,0.15
ClimateChange,0.12
...
```

## 💻 Usage Examples

### Example 1: Run Complete Pipeline
```python
from pipeline_runner import MLPipeline

pipeline = MLPipeline(data_dir='../data', output_dir='outputs')
result = pipeline.run_complete_pipeline()

print(f"Status: {result['status']}")
print(f"Best Model: {result['report']['best_model'][0]}")
print(f"RMSE: {result['report']['best_model'][1]['rmse']:.4f}")
```

### Example 2: Custom Workflow
```python
from pipeline import *

# Step 1: Load data
ingestion = DataIngestion('../data')
data = ingestion.load_flood_data()

# Step 2: Validate
validator = DataValidator(data)
report = validator.validate()

# Step 3: Transform
transformer = DataTransformation(data)
transformer.handle_missing_values('mean')
clean_data = transformer.get_transformed_data()

# Step 4: Engineer features
engineer = FeatureEngineering(clean_data)
engineer.create_interaction_features()
final_data = engineer.get_engineered_data()

# Step 5: Train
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
    '../data/test.csv',
    'outputs/predictions.csv'
)

print(f"Predictions: {len(results)}")
print(results['risk_level'].value_counts())
```

### Example 4: Single Prediction
```python
from batch_predict import BatchPredictor

predictor = BatchPredictor('models/best_model.pkl')

prediction = predictor.predict_single({
    'MonsoonIntensity': 8,
    'TopographyDrainage': 5,
    'RiverManagement': 6,
    # ... 17 more features
})

print(f"Flood Probability: {prediction['flood_probability']:.2%}")
print(f"Risk Level: {prediction['risk_level']}")
print(f"Confidence: {prediction['confidence']}")
```

## ⚙️ Configuration

Edit `pipeline/config.py` to customize:

```python
# Data paths
DATA_DIR = '../data'
OUTPUT_DIR = 'outputs'

# Processing strategies
MISSING_VALUE_STRATEGY = 'mean'  # mean, median, forward, drop
OUTLIER_METHOD = 'clip'          # clip, remove
SCALING_METHOD = 'standard'      # standard, minmax

# Model parameters
TEST_SIZE = 0.2
RANDOM_STATE = 42

RANDOM_FOREST_PARAMS = {
    'n_estimators': 100,
    'max_depth': 10,
    'random_state': 42
}
```

## 🔗 Integration

### With Flask API (app.py)
```python
import joblib
from flask import Flask, request, jsonify

model = joblib.load('models/best_model.pkl')

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    features = [data[col] for col in FEATURE_COLUMNS]
    probability = model.predict([features])[0]
    
    return jsonify({
        'flood_probability': float(probability),
        'risk_level': get_risk_level(probability)
    })
```

### With Node.js Backend
```javascript
const axios = require('axios');

async function predictFloodRisk(features) {
    const response = await axios.post('http://localhost:8000/predict', features);
    return response.data;
}
```

## 📈 Performance Metrics

Expected results:
- **RMSE**: 0.042 - 0.065
- **R²**: 0.72 - 0.89
- **MAE**: 0.033 - 0.052
- **Training Time**: 5-20 seconds
- **Features**: 35+ (20 original + 15 engineered)

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| FileNotFoundError | Ensure data files in ../data/ |
| Missing columns | Pipeline adapts to available columns |
| Low performance | Tune hyperparameters in config.py |
| Memory error | Reduce n_estimators or dataset size |
| Import errors | Run `pip install -r requirements.txt` |

## 📞 Support

1. Check **PIPELINE_QUICK_START.md** for quick reference
2. Read **DATA_PIPELINE_GUIDE.md** for detailed examples
3. Review **PIPELINE_README.md** for technical details
4. Check logs for error messages
5. Review validation_report.json for data issues

## 🎓 Best Practices

✅ Always run validation before training
✅ Save all reports for audit trails
✅ Version control models with timestamps
✅ Monitor feature importance regularly
✅ Use cross-validation for robust evaluation
✅ Document hyperparameters in config
✅ Test predictions on holdout data

## 🚀 Next Steps

1. ✅ Run pipeline: `run-pipeline.bat`
2. ✅ Check outputs in `ml-service/outputs/`
3. ✅ Review model performance
4. ✅ Use model for predictions
5. ✅ Integrate with Flask API
6. ✅ Deploy to production

---

**Created**: Complete ML data pipeline for flood prediction
**Components**: 6 pipeline modules + orchestrator + batch predictor
**Documentation**: 3 comprehensive guides
**Ready**: Production-ready with full automation
