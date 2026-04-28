import pandas as pd
import joblib
import numpy as np
import logging
from pathlib import Path

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class BatchPredictor:
    """Make batch predictions on new data"""
    
    def __init__(self, model_path='models/best_model.pkl'):
        self.model = joblib.load(model_path)
        logger.info(f"Loaded model from {model_path}")
        
    def predict_from_csv(self, input_path, output_path=None):
        """Predict flood probability from CSV file"""
        df = pd.read_csv(input_path)
        logger.info(f"Loaded {len(df)} records from {input_path}")
        
        # Make predictions
        predictions = self.model.predict(df)
        
        # Add predictions to dataframe
        df['predicted_flood_probability'] = predictions
        df['risk_level'] = df['predicted_flood_probability'].apply(self._get_risk_level)
        
        # Save results
        if output_path:
            df.to_csv(output_path, index=False)
            logger.info(f"Saved predictions to {output_path}")
        
        return df
    
    def predict_single(self, features_dict):
        """Predict for single data point"""
        features = list(features_dict.values())
        prediction = self.model.predict([features])[0]
        risk = self._get_risk_level(prediction)
        
        return {
            'flood_probability': float(prediction),
            'risk_level': risk,
            'confidence': self._get_confidence(prediction)
        }
    
    def _get_risk_level(self, probability):
        """Convert probability to risk level"""
        if probability >= 0.7:
            return 'CRITICAL'
        elif probability >= 0.5:
            return 'HIGH'
        elif probability >= 0.3:
            return 'MEDIUM'
        else:
            return 'LOW'
    
    def _get_confidence(self, probability):
        """Calculate confidence score"""
        if probability < 0.3 or probability > 0.7:
            return 'HIGH'
        elif probability < 0.4 or probability > 0.6:
            return 'MEDIUM'
        else:
            return 'LOW'

if __name__ == '__main__':
    predictor = BatchPredictor('models/best_model.pkl')
    
    # Example: Predict from test data
    test_path = '../data/test.csv'
    if Path(test_path).exists():
        results = predictor.predict_from_csv(test_path, 'outputs/predictions.csv')
        print(f"\n✅ Predictions complete!")
        print(f"Risk distribution:\n{results['risk_level'].value_counts()}")
