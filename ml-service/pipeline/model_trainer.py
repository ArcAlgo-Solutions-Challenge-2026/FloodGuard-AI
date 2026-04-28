import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor, RandomForestClassifier
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.metrics import mean_squared_error, r2_score, accuracy_score, classification_report
import joblib
import logging

logger = logging.getLogger(__name__)

class ModelTrainer:
    """Train and evaluate ML models"""
    
    def __init__(self, df, target_col='FloodProbability'):
        self.df = df
        self.target_col = target_col
        self.models = {}
        self.best_model = None
        self.X_train = None
        self.X_test = None
        self.y_train = None
        self.y_test = None
        
    def prepare_data(self, test_size=0.2, feature_cols=None):
        """Prepare train/test split"""
        if feature_cols is None:
            feature_cols = [col for col in self.df.columns if col != self.target_col and col != 'id']
        
        X = self.df[feature_cols]
        y = self.df[self.target_col]
        
        self.X_train, self.X_test, self.y_train, self.y_test = train_test_split(
            X, y, test_size=test_size, random_state=42
        )
        
        logger.info(f"Train: {len(self.X_train)}, Test: {len(self.X_test)}")
        return self.X_train, self.X_test, self.y_train, self.y_test
    
    def train_random_forest(self, n_estimators=100):
        """Train Random Forest model"""
        logger.info("Training Random Forest...")
        
        model = RandomForestRegressor(
            n_estimators=n_estimators,
            max_depth=10,
            random_state=42,
            n_jobs=-1
        )
        model.fit(self.X_train, self.y_train)
        
        y_pred = model.predict(self.X_test)
        rmse = np.sqrt(mean_squared_error(self.y_test, y_pred))
        r2 = r2_score(self.y_test, y_pred)
        
        self.models['random_forest'] = {
            'model': model,
            'rmse': rmse,
            'r2': r2
        }
        
        logger.info(f"Random Forest - RMSE: {rmse:.4f}, R2: {r2:.4f}")
        return model, rmse, r2
    
    def train_gradient_boosting(self, n_estimators=100):
        """Train Gradient Boosting model"""
        logger.info("Training Gradient Boosting...")
        
        model = GradientBoostingRegressor(
            n_estimators=n_estimators,
            max_depth=5,
            learning_rate=0.1,
            random_state=42
        )
        model.fit(self.X_train, self.y_train)
        
        y_pred = model.predict(self.X_test)
        rmse = np.sqrt(mean_squared_error(self.y_test, y_pred))
        r2 = r2_score(self.y_test, y_pred)
        
        self.models['gradient_boosting'] = {
            'model': model,
            'rmse': rmse,
            'r2': r2
        }
        
        logger.info(f"Gradient Boosting - RMSE: {rmse:.4f}, R2: {r2:.4f}")
        return model, rmse, r2
    
    def train_linear_regression(self):
        """Train Linear Regression model"""
        logger.info("Training Linear Regression...")
        
        model = LinearRegression()
        model.fit(self.X_train, self.y_train)
        
        y_pred = model.predict(self.X_test)
        rmse = np.sqrt(mean_squared_error(self.y_test, y_pred))
        r2 = r2_score(self.y_test, y_pred)
        
        self.models['linear_regression'] = {
            'model': model,
            'rmse': rmse,
            'r2': r2
        }
        
        logger.info(f"Linear Regression - RMSE: {rmse:.4f}, R2: {r2:.4f}")
        return model, rmse, r2
    
    def train_all_models(self):
        """Train all available models"""
        self.train_random_forest()
        self.train_gradient_boosting()
        self.train_linear_regression()
        
        # Select best model
        best_name = min(self.models.items(), key=lambda x: x[1]['rmse'])[0]
        self.best_model = self.models[best_name]['model']
        
        logger.info(f"Best model: {best_name}")
        return self.models
    
    def get_feature_importance(self, top_n=10):
        """Get feature importance from best model"""
        if self.best_model is None:
            logger.warning("No model trained yet")
            return None
        
        if hasattr(self.best_model, 'feature_importances_'):
            importance = pd.DataFrame({
                'feature': self.X_train.columns,
                'importance': self.best_model.feature_importances_
            }).sort_values('importance', ascending=False).head(top_n)
            
            logger.info(f"Top {top_n} features:\n{importance}")
            return importance
        
        return None
    
    def cross_validate(self, model_name='random_forest', cv=5):
        """Perform cross-validation"""
        if model_name not in self.models:
            logger.warning(f"Model {model_name} not found")
            return None
        
        model = self.models[model_name]['model']
        scores = cross_val_score(model, self.X_train, self.y_train, cv=cv, scoring='r2')
        
        logger.info(f"Cross-validation scores: {scores}")
        logger.info(f"Mean R2: {scores.mean():.4f} (+/- {scores.std():.4f})")
        
        return scores
    
    def save_model(self, model_name='best', output_dir='models'):
        """Save trained model"""
        import os
        os.makedirs(output_dir, exist_ok=True)
        
        if model_name == 'best':
            model = self.best_model
        else:
            model = self.models[model_name]['model']
        
        path = f"{output_dir}/{model_name}_model.pkl"
        joblib.dump(model, path)
        logger.info(f"Model saved to {path}")
        
        return path
    
    def predict(self, X):
        """Make predictions using best model"""
        if self.best_model is None:
            logger.warning("No model trained yet")
            return None
        
        return self.best_model.predict(X)
