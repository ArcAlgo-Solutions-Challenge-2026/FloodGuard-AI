import sys
import logging
from pathlib import Path
import json
import joblib

from pipeline.data_ingestion import DataIngestion
from pipeline.data_validation import DataValidator
from pipeline.data_transformation import DataTransformation
from pipeline.feature_engineering import FeatureEngineering
from pipeline.model_trainer import ModelTrainer
from pipeline.model_evaluator import ModelEvaluator

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

class MLPipeline:
    """Complete ML pipeline orchestrator"""
    
    def __init__(self, data_dir='../data', output_dir='outputs'):
        self.data_dir = data_dir
        self.output_dir = Path(output_dir)
        self.output_dir.mkdir(exist_ok=True)
        
        self.raw_data = None
        self.processed_data = None
        self.models = None
        self.best_model = None
        
    def run_ingestion(self):
        """Step 1: Data Ingestion"""
        logger.info("=" * 50)
        logger.info("STEP 1: DATA INGESTION")
        logger.info("=" * 50)
        
        ingestion = DataIngestion(self.data_dir)
        data = ingestion.load_all()
        
        # Use flood data as primary dataset
        self.raw_data = data['flood']
        
        if self.raw_data is None:
            raise ValueError("No flood data loaded")
        
        logger.info(f"Loaded {len(self.raw_data)} records")
        return self.raw_data
    
    def run_validation(self):
        """Step 2: Data Validation"""
        logger.info("=" * 50)
        logger.info("STEP 2: DATA VALIDATION")
        logger.info("=" * 50)
        
        validator = DataValidator(self.raw_data)
        report = validator.validate()
        
        # Save validation report
        with open(self.output_dir / 'validation_report.json', 'w') as f:
            json.dump(report, f, indent=2, default=str)
        
        logger.info("Validation report saved")
        return report
    
    def run_transformation(self):
        """Step 3: Data Transformation"""
        logger.info("=" * 50)
        logger.info("STEP 3: DATA TRANSFORMATION")
        logger.info("=" * 50)
        
        transformer = DataTransformation(self.raw_data)
        
        # Apply transformations
        transformer.handle_missing_values(strategy='mean')
        transformer.remove_duplicates()
        transformer.handle_outliers(method='clip')
        transformer.create_flood_features()
        
        self.processed_data = transformer.get_transformed_data()
        
        # Save processed data
        self.processed_data.to_csv(self.output_dir / 'processed_data.csv', index=False)
        logger.info("Processed data saved")
        
        return self.processed_data
    
    def run_feature_engineering(self):
        """Step 4: Feature Engineering"""
        logger.info("=" * 50)
        logger.info("STEP 4: FEATURE ENGINEERING")
        logger.info("=" * 50)
        
        engineer = FeatureEngineering(self.processed_data)
        
        # Create features
        engineer.create_interaction_features()
        engineer.create_aggregated_features()
        engineer.create_polynomial_features()
        engineer.create_ratio_features()
        engineer.create_risk_categories()
        
        self.processed_data = engineer.get_engineered_data()
        
        # Get top features
        top_features = engineer.select_top_features(n_features=15)
        
        logger.info(f"Total features: {len(self.processed_data.columns)}")
        return self.processed_data
    
    def run_model_training(self):
        """Step 5: Model Training"""
        logger.info("=" * 50)
        logger.info("STEP 5: MODEL TRAINING")
        logger.info("=" * 50)
        
        trainer = ModelTrainer(self.processed_data, target_col='FloodProbability')
        
        # Prepare data
        trainer.prepare_data(test_size=0.2)
        
        # Train all models
        self.models = trainer.train_all_models()
        self.best_model = trainer.best_model
        
        # Get feature importance
        importance = trainer.get_feature_importance(top_n=10)
        if importance is not None:
            importance.to_csv(self.output_dir / 'feature_importance.csv', index=False)
        
        # Save best model
        trainer.save_model('best', output_dir='models')
        
        return self.models, trainer
    
    def run_evaluation(self, trainer):
        """Step 6: Model Evaluation"""
        logger.info("=" * 50)
        logger.info("STEP 6: MODEL EVALUATION")
        logger.info("=" * 50)
        
        evaluator = ModelEvaluator(self.models, trainer.X_test, trainer.y_test)
        
        # Evaluate all models
        results = evaluator.evaluate_all_models()
        
        # Compare models
        comparison = evaluator.compare_models()
        comparison.to_csv(self.output_dir / 'model_comparison.csv')
        
        # Generate report
        report = evaluator.generate_report()
        
        with open(self.output_dir / 'evaluation_report.json', 'w') as f:
            json.dump(report, f, indent=2, default=str)
        
        logger.info("Evaluation complete")
        return report
    
    def run_complete_pipeline(self):
        """Run complete ML pipeline"""
        logger.info("\n" + "=" * 50)
        logger.info("STARTING COMPLETE ML PIPELINE")
        logger.info("=" * 50 + "\n")
        
        try:
            # Run all steps
            self.run_ingestion()
            self.run_validation()
            self.run_transformation()
            self.run_feature_engineering()
            models, trainer = self.run_model_training()
            report = self.run_evaluation(trainer)
            
            logger.info("\n" + "=" * 50)
            logger.info("PIPELINE COMPLETED SUCCESSFULLY")
            logger.info("=" * 50)
            
            logger.info(f"\nOutputs saved to: {self.output_dir}")
            logger.info(f"Best model: {report['best_model'][0]}")
            logger.info(f"Best RMSE: {report['best_model'][1]['rmse']:.4f}")
            
            return {
                'status': 'success',
                'report': report,
                'output_dir': str(self.output_dir)
            }
            
        except Exception as e:
            logger.error(f"Pipeline failed: {str(e)}")
            return {
                'status': 'failed',
                'error': str(e)
            }

if __name__ == '__main__':
    pipeline = MLPipeline(data_dir='../data', output_dir='outputs')
    result = pipeline.run_complete_pipeline()
    
    if result['status'] == 'success':
        print("\n✅ Pipeline completed successfully!")
    else:
        print(f"\n❌ Pipeline failed: {result['error']}")
