import sys
import pandas as pd
import numpy as np
from pathlib import Path
import logging

# Add pipeline to path
sys.path.append(str(Path(__file__).parent))

from pipeline.data_ingestion import DataIngestion
from pipeline.data_validation import DataValidator
from pipeline.data_transformation import DataTransformation
from pipeline.feature_engineering import FeatureEngineering
from pipeline.model_trainer import ModelTrainer
from pipeline.model_evaluator import ModelEvaluator

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

class IndiaFloodModelTrainer:
    """Train model specifically for Indian location data"""
    
    def __init__(self, data_path='../data/india_flood_data_200_locations.csv'):
        self.data_path = data_path
        self.df = None
        self.processed_df = None
        self.trainer = None
        self.models = None
        
    def load_data(self):
        """Load Indian location data"""
        logger.info("="*60)
        logger.info("LOADING INDIAN LOCATION DATA")
        logger.info("="*60)
        
        self.df = pd.read_csv(self.data_path)
        logger.info(f"Loaded {len(self.df)} locations from {self.data_path}")
        logger.info(f"States covered: {self.df['state'].nunique()}")
        logger.info(f"Columns: {list(self.df.columns)}")
        
        return self.df
    
    def validate_data(self):
        """Validate data quality"""
        logger.info("="*60)
        logger.info("VALIDATING DATA")
        logger.info("="*60)
        
        validator = DataValidator(self.df)
        report = validator.validate()
        
        logger.info(f"Total records: {report['total_records']}")
        logger.info(f"Duplicates: {report['duplicates']}")
        
        return report
    
    def preprocess_data(self):
        """Preprocess and engineer features"""
        logger.info("="*60)
        logger.info("PREPROCESSING DATA")
        logger.info("="*60)
        
        # Keep location info separate and drop from training data
        location_info = self.df[['id', 'location', 'state', 'latitude', 'longitude']].copy()
        
        # Drop non-numeric columns for training
        training_df = self.df.drop(columns=['location', 'state', 'latitude', 'longitude'], errors='ignore')
        
        # Transform data
        transformer = DataTransformation(training_df)
        transformer.handle_missing_values(strategy='mean')
        transformer.remove_duplicates()
        transformer.handle_outliers(method='clip')
        transformer.create_flood_features()
        
        self.processed_df = transformer.get_transformed_data()
        
        # Engineer features
        engineer = FeatureEngineering(self.processed_df)
        engineer.create_interaction_features()
        engineer.create_aggregated_features()
        engineer.create_polynomial_features(degree=2)
        engineer.create_ratio_features()
        
        self.processed_df = engineer.get_engineered_data()
        
        logger.info(f"Features after engineering: {len(self.processed_df.columns)}")
        
        # Save location mapping
        self.location_info = location_info
        
        return self.processed_df
    
    def train_models(self):
        """Train ML models"""
        logger.info("="*60)
        logger.info("TRAINING MODELS")
        logger.info("="*60)
        
        # Prepare trainer
        self.trainer = ModelTrainer(self.processed_df, target_col='FloodProbability')
        
        # Prepare data
        self.trainer.prepare_data(test_size=0.2)
        
        logger.info(f"Training samples: {len(self.trainer.X_train)}")
        logger.info(f"Testing samples: {len(self.trainer.X_test)}")
        
        # Train all models
        self.models = self.trainer.train_all_models()
        
        return self.models
    
    def evaluate_models(self):
        """Evaluate and compare models"""
        logger.info("="*60)
        logger.info("EVALUATING MODELS")
        logger.info("="*60)
        
        evaluator = ModelEvaluator(self.models, self.trainer.X_test, self.trainer.y_test)
        
        # Evaluate all
        results = evaluator.evaluate_all_models()
        
        # Compare
        comparison = evaluator.compare_models()
        logger.info(f"\nModel Comparison:\n{comparison}")
        
        # Get best model
        best_name, best_metrics = evaluator.get_best_model()
        logger.info(f"\nBest Model: {best_name}")
        logger.info(f"RMSE: {best_metrics['rmse']:.4f}")
        logger.info(f"R2: {best_metrics['r2']:.4f}")
        logger.info(f"MAE: {best_metrics['mae']:.4f}")
        
        return comparison, best_name, best_metrics
    
    def save_model(self):
        """Save trained model"""
        logger.info("="*60)
        logger.info("SAVING MODEL")
        logger.info("="*60)
        
        # Create directories
        Path('models').mkdir(exist_ok=True)
        Path('outputs').mkdir(exist_ok=True)
        
        # Save best model
        import joblib
        model_path = 'models/india_flood_model.pkl'
        joblib.dump(self.trainer.best_model, model_path)
        logger.info(f"Model saved to: {model_path}")
        
        # Save feature importance
        importance = self.trainer.get_feature_importance(top_n=15)
        if importance is not None:
            importance.to_csv('outputs/india_feature_importance.csv', index=False)
            logger.info("Feature importance saved")
            logger.info(f"\nTop 10 Features:\n{importance.head(10)}")
        
        # Save processed data sample
        sample = self.processed_df.head(20)
        sample.to_csv('outputs/india_processed_sample.csv', index=False)
        logger.info("Processed data sample saved")
        
        return model_path
    
    def test_predictions(self):
        """Test predictions on sample locations"""
        logger.info("="*60)
        logger.info("TESTING PREDICTIONS")
        logger.info("="*60)
        
        # Get test predictions
        test_indices = self.trainer.X_test.index[:10]
        X_sample = self.trainer.X_test.iloc[:10]
        y_actual = self.trainer.y_test.iloc[:10]
        y_pred = self.trainer.best_model.predict(X_sample)
        
        # Get location info
        results = []
        for idx, (actual, pred) in enumerate(zip(y_actual, y_pred)):
            test_idx = test_indices[idx]
            if test_idx < len(self.location_info):
                loc_info = self.location_info.iloc[test_idx]
                results.append({
                    'location': loc_info['location'],
                    'state': loc_info['state'],
                    'actual_probability': round(actual, 3),
                    'predicted_probability': round(pred, 3),
                    'error': round(abs(actual - pred), 3)
                })
        
        results_df = pd.DataFrame(results)
        logger.info(f"\nSample Predictions:\n{results_df.to_string(index=False)}")
        
        results_df.to_csv('outputs/india_sample_predictions.csv', index=False)
        logger.info("Sample predictions saved")
        
        return results_df
    
    def run_complete_training(self):
        """Run complete training pipeline"""
        logger.info("\n" + "="*60)
        logger.info("INDIA FLOOD MODEL TRAINING - COMPLETE PIPELINE")
        logger.info("="*60 + "\n")
        
        try:
            # Step 1: Load data
            self.load_data()
            
            # Step 2: Validate
            self.validate_data()
            
            # Step 3: Preprocess
            self.preprocess_data()
            
            # Step 4: Train
            self.train_models()
            
            # Step 5: Evaluate
            comparison, best_name, best_metrics = self.evaluate_models()
            
            # Step 6: Save
            model_path = self.save_model()
            
            # Step 7: Test
            self.test_predictions()
            
            logger.info("\n" + "="*60)
            logger.info("TRAINING COMPLETED SUCCESSFULLY")
            logger.info("="*60)
            
            logger.info(f"\nSummary:")
            logger.info(f"  Locations trained: 200 Indian cities")
            logger.info(f"  Best model: {best_name}")
            logger.info(f"  RMSE: {best_metrics['rmse']:.4f}")
            logger.info(f"  R2 Score: {best_metrics['r2']:.4f}")
            logger.info(f"  Model saved: {model_path}")
            logger.info(f"\nOutputs:")
            logger.info(f"  - models/india_flood_model.pkl")
            logger.info(f"  - outputs/india_feature_importance.csv")
            logger.info(f"  - outputs/india_processed_sample.csv")
            logger.info(f"  - outputs/india_sample_predictions.csv")
            
            return {
                'status': 'success',
                'best_model': best_name,
                'metrics': best_metrics,
                'model_path': model_path
            }
            
        except Exception as e:
            logger.error(f"Training failed: {str(e)}")
            import traceback
            traceback.print_exc()
            return {
                'status': 'failed',
                'error': str(e)
            }

if __name__ == '__main__':
    trainer = IndiaFloodModelTrainer()
    result = trainer.run_complete_training()
    
    if result['status'] == 'success':
        print("\n" + "="*60)
        print("SUCCESS! Model trained for 200 Indian locations")
        print("="*60)
    else:
        print(f"\nFAILED: {result['error']}")
