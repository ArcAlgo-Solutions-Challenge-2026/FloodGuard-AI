import pandas as pd
import numpy as np
from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score
import matplotlib.pyplot as plt
import logging

logger = logging.getLogger(__name__)

class ModelEvaluator:
    """Evaluate and compare ML models"""
    
    def __init__(self, models_dict, X_test, y_test):
        self.models = models_dict
        self.X_test = X_test
        self.y_test = y_test
        self.results = {}
        
    def evaluate_model(self, model_name):
        """Evaluate single model"""
        if model_name not in self.models:
            logger.warning(f"Model {model_name} not found")
            return None
        
        model = self.models[model_name]['model']
        y_pred = model.predict(self.X_test)
        
        metrics = {
            'rmse': np.sqrt(mean_squared_error(self.y_test, y_pred)),
            'mae': mean_absolute_error(self.y_test, y_pred),
            'r2': r2_score(self.y_test, y_pred),
            'mape': np.mean(np.abs((self.y_test - y_pred) / self.y_test)) * 100
        }
        
        self.results[model_name] = metrics
        logger.info(f"{model_name} metrics: {metrics}")
        
        return metrics
    
    def evaluate_all_models(self):
        """Evaluate all models"""
        for model_name in self.models.keys():
            self.evaluate_model(model_name)
        
        return self.results
    
    def compare_models(self):
        """Compare all models"""
        if not self.results:
            self.evaluate_all_models()
        
        comparison = pd.DataFrame(self.results).T
        comparison = comparison.sort_values('rmse')
        
        logger.info(f"Model comparison:\n{comparison}")
        return comparison
    
    def get_best_model(self, metric='rmse'):
        """Get best model based on metric"""
        if not self.results:
            self.evaluate_all_models()
        
        if metric in ['rmse', 'mae', 'mape']:
            best = min(self.results.items(), key=lambda x: x[1][metric])
        else:
            best = max(self.results.items(), key=lambda x: x[1][metric])
        
        logger.info(f"Best model by {metric}: {best[0]}")
        return best[0], best[1]
    
    def calculate_prediction_intervals(self, model_name, confidence=0.95):
        """Calculate prediction intervals"""
        if model_name not in self.models:
            return None
        
        model = self.models[model_name]['model']
        y_pred = model.predict(self.X_test)
        
        residuals = self.y_test - y_pred
        std_residuals = np.std(residuals)
        
        z_score = 1.96 if confidence == 0.95 else 2.576
        margin = z_score * std_residuals
        
        lower_bound = y_pred - margin
        upper_bound = y_pred + margin
        
        return {
            'predictions': y_pred,
            'lower_bound': lower_bound,
            'upper_bound': upper_bound,
            'confidence': confidence
        }
    
    def generate_report(self):
        """Generate comprehensive evaluation report"""
        if not self.results:
            self.evaluate_all_models()
        
        report = {
            'summary': self.compare_models().to_dict(),
            'best_model': self.get_best_model(),
            'total_models': len(self.models),
            'test_samples': len(self.X_test)
        }
        
        return report
