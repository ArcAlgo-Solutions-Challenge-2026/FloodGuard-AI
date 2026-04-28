import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import accuracy_score, classification_report, mean_squared_error
import joblib
import json

class FloodMLModel:
    """Train ML models for flood prediction"""
    
    def __init__(self, data_path):
        self.data_path = data_path
        self.df = None
        self.classifier = None
        self.regressor = None
        self.scaler = StandardScaler()
        
    def load_data(self):
        """Load processed data"""
        self.df = pd.read_csv(self.data_path)
        print(f"✅ Loaded {len(self.df)} records for training")
        return self.df
    
    def prepare_features(self):
        """Prepare features for ML"""
        # Select features
        feature_columns = ['rainfall', 'temperature', 'humidity', 
                          'rainfall_7day_avg', 'rainfall_30day_avg', 
                          'month', 'is_monsoon']
        
        # Filter available columns
        available_features = [col for col in feature_columns if col in self.df.columns]
        
        if not available_features:
            # Use basic features if advanced ones not available
            available_features = ['rainfall']
            if 'temperature' in self.df.columns:
                available_features.append('temperature')
            if 'humidity' in self.df.columns:
                available_features.append('humidity')
        
        X = self.df[available_features].fillna(0)
        
        return X, available_features
    
    def train_risk_classifier(self):
        """Train flood risk classification model"""
        print("\n🤖 Training Risk Classification Model...")
        
        X, features = self.prepare_features()
        
        # Target variable
        if 'risk_level' not in self.df.columns:
            print("⚠️ No risk_level column found. Creating from rainfall...")
            self.df['risk_level'] = self.df['rainfall'].apply(
                lambda x: 'HIGH' if x > 70 else ('MEDIUM' if x > 40 else 'LOW')
            )
        
        y = self.df['risk_level']
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Scale features
        X_train_scaled = self.scaler.fit_transform(X_train)
        X_test_scaled = self.scaler.transform(X_test)
        
        # Train model
        self.classifier = RandomForestClassifier(
            n_estimators=100,
            max_depth=10,
            random_state=42
        )
        self.classifier.fit(X_train_scaled, y_train)
        
        # Evaluate
        y_pred = self.classifier.predict(X_test_scaled)
        accuracy = accuracy_score(y_test, y_pred)
        
        print(f"✅ Model Accuracy: {accuracy * 100:.2f}%")
        print("\n📊 Classification Report:")
        print(classification_report(y_test, y_pred))
        
        # Feature importance
        importance = pd.DataFrame({
            'feature': features,
            'importance': self.classifier.feature_importances_
        }).sort_values('importance', ascending=False)
        
        print("\n🎯 Feature Importance:")
        print(importance)
        
        return accuracy
    
    def train_rainfall_predictor(self):
        """Train rainfall prediction model"""
        print("\n🤖 Training Rainfall Prediction Model...")
        
        if 'rainfall' not in self.df.columns:
            print("⚠️ No rainfall column found")
            return None
        
        # Create sequences for time series
        X, features = self.prepare_features()
        y = self.df['rainfall']
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Train model
        self.regressor = RandomForestRegressor(
            n_estimators=100,
            max_depth=10,
            random_state=42
        )
        self.regressor.fit(X_train, y_train)
        
        # Evaluate
        y_pred = self.regressor.predict(X_test)
        mse = mean_squared_error(y_test, y_pred)
        rmse = np.sqrt(mse)
        
        print(f"✅ Model RMSE: {rmse:.2f}mm")
        
        return rmse
    
    def save_models(self):
        """Save trained models"""
        if self.classifier:
            joblib.dump(self.classifier, 'models/flood_classifier.pkl')
            print("✅ Saved classifier model")
        
        if self.regressor:
            joblib.dump(self.regressor, 'models/rainfall_predictor.pkl')
            print("✅ Saved regressor model")
        
        if self.scaler:
            joblib.dump(self.scaler, 'models/scaler.pkl')
            print("✅ Saved scaler")
    
    def predict_risk(self, rainfall, temperature=28, humidity=65):
        """Predict flood risk for new data"""
        if not self.classifier:
            print("⚠️ Model not trained yet")
            return None
        
        # Prepare input
        input_data = np.array([[rainfall, temperature, humidity]])
        input_scaled = self.scaler.transform(input_data)
        
        # Predict
        risk = self.classifier.predict(input_scaled)[0]
        probability = self.classifier.predict_proba(input_scaled)[0]
        
        return {
            'risk_level': risk,
            'confidence': float(max(probability)),
            'probabilities': {
                'HIGH': float(probability[0]) if len(probability) > 0 else 0,
                'LOW': float(probability[1]) if len(probability) > 1 else 0,
                'MEDIUM': float(probability[2]) if len(probability) > 2 else 0
            }
        }

# Example usage
if __name__ == "__main__":
    import os
    
    # Create models directory
    os.makedirs('models', exist_ok=True)
    
    # Train models
    model = FloodMLModel('../data/processed_flood_data.csv')
    
    try:
        model.load_data()
        
        # Train classification model
        accuracy = model.train_risk_classifier()
        
        # Train regression model
        rmse = model.train_rainfall_predictor()
        
        # Save models
        model.save_models()
        
        # Test prediction
        print("\n🧪 Testing Prediction:")
        result = model.predict_risk(rainfall=85, temperature=28, humidity=75)
        print(json.dumps(result, indent=2))
        
        print("\n✅ Model training complete!")
        
    except FileNotFoundError:
        print("⚠️ Data file not found. Please process your dataset first.")
    except Exception as e:
        print(f"❌ Error: {str(e)}")
