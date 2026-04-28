import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier, GradientBoostingRegressor
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.metrics import accuracy_score, classification_report, mean_squared_error, r2_score
import joblib
import json
import os
from datetime import datetime

class FloodPredictionSystem:
    """Complete Flood Prediction System with Real Data"""
    
    def __init__(self):
        self.flood_model = None
        self.weather_model = None
        self.scaler = StandardScaler()
        self.label_encoders = {}
        self.feature_importance = {}
        
    def load_flood_data(self):
        """Load and preprocess flood prediction dataset"""
        print("📊 Loading Flood Prediction Dataset...")
        df = pd.read_csv('../data/flood.csv')
        print(f"✅ Loaded {len(df)} flood records")
        print(f"   Features: {df.shape[1]}")
        print(f"   Columns: {list(df.columns)}")
        return df
    
    def load_weather_data(self):
        """Load and preprocess weather dataset"""
        print("\n📊 Loading Weather Dataset...")
        df = pd.read_csv('../data/Project 1 - Weather Dataset.csv')
        print(f"✅ Loaded {len(df)} weather records")
        print(f"   Date Range: {df['Date/Time'].iloc[0]} to {df['Date/Time'].iloc[-1]}")
        return df
    
    def prepare_flood_features(self, df):
        """Prepare features for flood prediction"""
        print("\n🔧 Preparing Flood Features...")
        
        # Separate features and target
        X = df.drop('FloodProbability', axis=1)
        y = df['FloodProbability']
        
        # Create risk categories
        y_class = pd.cut(y, bins=[0, 0.4, 0.6, 1.0], labels=['LOW', 'MEDIUM', 'HIGH'])
        
        print(f"   Features shape: {X.shape}")
        print(f"   Target distribution:")
        print(y_class.value_counts())
        
        return X, y, y_class
    
    def train_flood_classifier(self, X, y_class):
        """Train flood risk classification model"""
        print("\n🤖 Training Flood Risk Classifier...")
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X, y_class, test_size=0.2, random_state=42, stratify=y_class
        )
        
        # Scale features
        X_train_scaled = self.scaler.fit_transform(X_train)
        X_test_scaled = self.scaler.transform(X_test)
        
        # Train model
        self.flood_model = RandomForestClassifier(
            n_estimators=200,
            max_depth=15,
            min_samples_split=5,
            random_state=42,
            n_jobs=-1
        )
        
        self.flood_model.fit(X_train_scaled, y_train)
        
        # Evaluate
        y_pred = self.flood_model.predict(X_test_scaled)
        accuracy = accuracy_score(y_test, y_pred)
        
        print(f"✅ Model Accuracy: {accuracy * 100:.2f}%")
        print("\n📊 Classification Report:")
        print(classification_report(y_test, y_pred))
        
        # Feature importance
        importance_df = pd.DataFrame({
            'feature': X.columns,
            'importance': self.flood_model.feature_importances_
        }).sort_values('importance', ascending=False)
        
        print("\n🎯 Top 10 Most Important Features:")
        print(importance_df.head(10))
        
        self.feature_importance['flood'] = importance_df.to_dict('records')
        
        return accuracy
    
    def train_flood_regressor(self, X, y):
        """Train flood probability regression model"""
        print("\n🤖 Training Flood Probability Regressor...")
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Train model
        regressor = GradientBoostingRegressor(
            n_estimators=200,
            max_depth=10,
            learning_rate=0.1,
            random_state=42
        )
        
        regressor.fit(X_train, y_train)
        
        # Evaluate
        y_pred = regressor.predict(X_test)
        mse = mean_squared_error(y_test, y_pred)
        rmse = np.sqrt(mse)
        r2 = r2_score(y_test, y_pred)
        
        print(f"✅ Model RMSE: {rmse:.4f}")
        print(f"✅ Model R² Score: {r2:.4f}")
        
        return regressor, rmse, r2
    
    def prepare_weather_features(self, df):
        """Prepare weather features"""
        print("\n🔧 Preparing Weather Features...")
        
        # Convert date
        df['Date/Time'] = pd.to_datetime(df['Date/Time'])
        df['Month'] = df['Date/Time'].dt.month
        df['Hour'] = df['Date/Time'].dt.hour
        df['DayOfYear'] = df['Date/Time'].dt.dayofyear
        
        # Encode weather conditions
        le = LabelEncoder()
        df['Weather_Encoded'] = le.fit_transform(df['Weather'].fillna('Clear'))
        self.label_encoders['weather'] = le
        
        # Select features
        feature_cols = ['Temp_C', 'Dew Point Temp_C', 'Rel Hum_%', 
                       'Wind Speed_km/h', 'Visibility_km', 'Press_kPa',
                       'Month', 'Hour', 'Weather_Encoded']
        
        X = df[feature_cols].fillna(df[feature_cols].mean())
        
        print(f"   Weather features shape: {X.shape}")
        
        return X, df
    
    def save_models(self):
        """Save all trained models"""
        print("\n💾 Saving Models...")
        
        os.makedirs('models', exist_ok=True)
        
        if self.flood_model:
            joblib.dump(self.flood_model, 'models/flood_classifier.pkl')
            print("✅ Saved flood classifier")
        
        if self.scaler:
            joblib.dump(self.scaler, 'models/scaler.pkl')
            print("✅ Saved scaler")
        
        if self.label_encoders:
            joblib.dump(self.label_encoders, 'models/label_encoders.pkl')
            print("✅ Saved label encoders")
        
        # Save feature importance
        with open('models/feature_importance.json', 'w') as f:
            json.dump(self.feature_importance, f, indent=2)
        print("✅ Saved feature importance")
    
    def predict_flood_risk(self, features_dict):
        """Predict flood risk from input features"""
        if not self.flood_model:
            print("⚠️ Model not trained yet")
            return None
        
        # Convert dict to DataFrame
        features_df = pd.DataFrame([features_dict])
        
        # Scale features
        features_scaled = self.scaler.transform(features_df)
        
        # Predict
        risk_class = self.flood_model.predict(features_scaled)[0]
        probabilities = self.flood_model.predict_proba(features_scaled)[0]
        
        # Get class names
        classes = self.flood_model.classes_
        
        result = {
            'risk_level': risk_class,
            'confidence': float(max(probabilities)),
            'probabilities': {
                str(cls): float(prob) 
                for cls, prob in zip(classes, probabilities)
            }
        }
        
        return result
    
    def generate_statistics(self, flood_df, weather_df):
        """Generate comprehensive statistics"""
        print("\n📈 Generating Statistics...")
        
        stats = {
            'flood_data': {
                'total_records': len(flood_df),
                'avg_flood_probability': float(flood_df['FloodProbability'].mean()),
                'max_flood_probability': float(flood_df['FloodProbability'].max()),
                'min_flood_probability': float(flood_df['FloodProbability'].min()),
                'high_risk_count': int((flood_df['FloodProbability'] > 0.6).sum()),
                'medium_risk_count': int(((flood_df['FloodProbability'] > 0.4) & 
                                         (flood_df['FloodProbability'] <= 0.6)).sum()),
                'low_risk_count': int((flood_df['FloodProbability'] <= 0.4).sum())
            },
            'weather_data': {
                'total_records': len(weather_df),
                'avg_temperature': float(weather_df['Temp_C'].mean()),
                'avg_humidity': float(weather_df['Rel Hum_%'].mean()),
                'avg_wind_speed': float(weather_df['Wind Speed_km/h'].mean()),
                'weather_conditions': weather_df['Weather'].value_counts().head(10).to_dict()
            },
            'model_info': {
                'training_date': datetime.now().isoformat(),
                'model_type': 'Random Forest Classifier',
                'features_count': 20
            }
        }
        
        # Save statistics
        with open('models/dataset_statistics.json', 'w') as f:
            json.dump(stats, f, indent=2)
        
        print("✅ Statistics saved")
        
        return stats

def main():
    """Main execution function"""
    print("=" * 60)
    print("🌊 FLOOD PREDICTION SYSTEM - DATA INTEGRATION")
    print("=" * 60)
    
    # Initialize system
    system = FloodPredictionSystem()
    
    try:
        # Load datasets
        flood_df = system.load_flood_data()
        weather_df = system.load_weather_data()
        
        # Prepare flood features
        X_flood, y_flood, y_class = system.prepare_flood_features(flood_df)
        
        # Train flood classifier
        accuracy = system.train_flood_classifier(X_flood, y_class)
        
        # Train flood regressor
        regressor, rmse, r2 = system.train_flood_regressor(X_flood, y_flood)
        
        # Prepare weather features
        X_weather, weather_processed = system.prepare_weather_features(weather_df)
        
        # Generate statistics
        stats = system.generate_statistics(flood_df, weather_df)
        
        # Save models
        system.save_models()
        
        # Test prediction
        print("\n🧪 Testing Prediction...")
        test_features = {
            'MonsoonIntensity': 8,
            'TopographyDrainage': 5,
            'RiverManagement': 6,
            'Deforestation': 7,
            'Urbanization': 8,
            'ClimateChange': 7,
            'DamsQuality': 5,
            'Siltation': 6,
            'AgriculturalPractices': 5,
            'Encroachments': 7,
            'IneffectiveDisasterPreparedness': 8,
            'DrainageSystems': 4,
            'CoastalVulnerability': 5,
            'Landslides': 6,
            'Watersheds': 5,
            'DeterioratingInfrastructure': 7,
            'PopulationScore': 8,
            'WetlandLoss': 7,
            'InadequatePlanning': 8,
            'PoliticalFactors': 6
        }
        
        result = system.predict_flood_risk(test_features)
        print("\n📊 Prediction Result:")
        print(json.dumps(result, indent=2))
        
        print("\n" + "=" * 60)
        print("✅ DATA INTEGRATION COMPLETE!")
        print("=" * 60)
        print(f"\n📊 Summary:")
        print(f"   • Flood Records: {len(flood_df):,}")
        print(f"   • Weather Records: {len(weather_df):,}")
        print(f"   • Model Accuracy: {accuracy * 100:.2f}%")
        print(f"   • RMSE: {rmse:.4f}")
        print(f"   • R² Score: {r2:.4f}")
        print(f"\n📁 Models saved in: ml-service/models/")
        print(f"   • flood_classifier.pkl")
        print(f"   • scaler.pkl")
        print(f"   • label_encoders.pkl")
        print(f"   • feature_importance.json")
        print(f"   • dataset_statistics.json")
        
    except Exception as e:
        print(f"\n❌ Error: {str(e)}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    main()
