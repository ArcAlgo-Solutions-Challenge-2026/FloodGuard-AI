# 🚀 ML Pipeline - Quick Reference

## ⚡ Quick Start

```bash
# Run complete pipeline
run-pipeline.bat

# Or manually
cd ml-service
python pipeline_runner.py
```

## 📦 What's Included

### Pipeline Modules (6 Steps)

1. **data_ingestion.py** - Load flood, weather, population data
2. **data_validation.py** - Quality checks, missing values, outliers
3. **data_transformation.py** - Clean, scale, encode data
4. **feature_engineering.py** - Create 15+ advanced features
5. **model_trainer.py** - Train 3 ML models (RF, GB, LR)
6. **model_evaluator.py** - Compare models, select best

### Support Files

- **pipeline_runner.py** - Main orchestrator
- **batch_predict.py** - Production predictions
- **config.py** - Configuration parameters
- **PIPELINE_README.md** - Detailed documentation

## 📊 Data Flow

```
Raw Data (CSV) 
    ↓
Data Ingestion (Load)
    ↓
Data Validation (Check Quality)
    ↓
Data Transformation (Clean)
    ↓
Feature Engineering (Create Features)
    ↓
Model Training (Train 3 Models)
    ↓
Model Evaluation (Select Best)
    ↓
Saved Model (best_model.pkl)
```

## 🎯 Key Features

### Input Data
- **flood.csv / train.csv** - 20 flood risk factors
- **Weather data** - Temperature, humidity, rainfall
- **Population data** - Demographics

### Engineered Features (15+)
- environmental_risk
- infrastructure_score
- human_impact
- monsoon_drainage_interaction
- urban_deforest_interaction
- natural_risk_score
- human_risk_score
- Polynomial features (squared)
- Ratio features

### Models Trained
1. **Random Forest** - Best for non-linear patterns
2. **Gradient Boosting** - Highest accuracy
3. **Linear Regression** - Fast baseline

### Output Files
```
outputs/
├── validation_report.json
├── processed_data.csv
├── feature_importance.csv
├── model_comparison.csv
└── evaluation_report.json

models/
└── best_model.pkl
```

## 💻 Usage Examples

### Run Complete Pipeline
```python
from pipeline_runner import MLPipeline

pipeline = MLPipeline()
result = pipeline.run_complete_pipeline()
```

### Make Predictions
```python
from batch_predict import BatchPredictor

predictor = BatchPredictor('models/best_model.pkl')
prediction = predictor.predict_single({
    'MonsoonIntensity': 8,
    'TopographyDrainage': 5,
    # ... 18 more features
})
```

### Load Model
```python
import joblib

model = joblib.load('models/best_model.pkl')
probability = model.predict([features])[0]
```

## ⚙️ Configuration

Edit `pipeline/config.py`:

```python
MISSING_VALUE_STRATEGY = 'mean'
OUTLIER_METHOD = 'clip'
TEST_SIZE = 0.2
RANDOM_FOREST_PARAMS = {'n_estimators': 100}
```

## 📈 Expected Performance

- **RMSE**: < 0.05
- **R²**: > 0.85
- **Training Time**: 5-20 seconds
- **Features**: 35+ (20 original + 15 engineered)

## 🔧 Customization

### Add Custom Features
```python
# In feature_engineering.py
def create_custom_features(self):
    self.df['my_feature'] = self.df['col1'] * self.df['col2']
```

### Add New Model
```python
# In model_trainer.py
def train_my_model(self):
    model = MyModel()
    model.fit(self.X_train, self.y_train)
    # Evaluate and save
```

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| FileNotFoundError | Check data files in ../data/ |
| Missing columns | Pipeline adapts automatically |
| Low performance | Tune hyperparameters in config.py |
| Memory error | Reduce n_estimators |

## 📚 Documentation

- **PIPELINE_README.md** - Complete pipeline guide
- **DATA_PIPELINE_GUIDE.md** - Detailed usage examples
- **pipeline/config.py** - All configuration options

## 🎓 Pipeline Benefits

✅ **Automated** - End-to-end workflow
✅ **Modular** - Use individual components
✅ **Configurable** - Easy parameter tuning
✅ **Production-Ready** - Batch predictions included
✅ **Well-Documented** - Comprehensive guides
✅ **Validated** - Quality checks at each step
✅ **Reproducible** - Fixed random seeds

## 🚀 Next Steps

1. Run pipeline: `run-pipeline.bat`
2. Check outputs in `ml-service/outputs/`
3. Review model performance in `model_comparison.csv`
4. Use model for predictions with `batch_predict.py`
5. Integrate with Flask API in `app.py`

## 📞 Integration Points

### With Backend (Node.js)
```javascript
// Call ML service
const response = await axios.post('http://localhost:8000/predict', {
    rainfall: 85,
    temperature: 28,
    humidity: 75
});
```

### With Frontend (React)
```javascript
// Display predictions
const prediction = await floodService.predictRisk(data);
setRiskLevel(prediction.risk);
```

## 🎯 Success Metrics

- ✅ Data loaded and validated
- ✅ Features engineered (35+)
- ✅ Models trained (3)
- ✅ Best model selected
- ✅ Model saved for production
- ✅ Reports generated

---

**Ready to start?** Run `run-pipeline.bat` and check the outputs!
