import pandas as pd
import numpy as np
import logging

logger = logging.getLogger(__name__)

class DataValidator:
    """Validate data quality and integrity"""
    
    def __init__(self, df):
        self.df = df
        self.issues = []
        
    def check_missing_values(self):
        """Check for missing values"""
        missing = self.df.isnull().sum()
        missing_pct = (missing / len(self.df)) * 100
        
        for col, pct in missing_pct[missing_pct > 0].items():
            self.issues.append(f"{col}: {pct:.2f}% missing")
            logger.warning(f"Missing values in {col}: {pct:.2f}%")
        
        return missing_pct
    
    def check_duplicates(self):
        """Check for duplicate rows"""
        duplicates = self.df.duplicated().sum()
        if duplicates > 0:
            self.issues.append(f"{duplicates} duplicate rows found")
            logger.warning(f"Found {duplicates} duplicate rows")
        return duplicates
    
    def check_outliers(self, columns=None):
        """Detect outliers using IQR method"""
        if columns is None:
            columns = self.df.select_dtypes(include=[np.number]).columns
        
        outliers = {}
        for col in columns:
            Q1 = self.df[col].quantile(0.25)
            Q3 = self.df[col].quantile(0.75)
            IQR = Q3 - Q1
            lower = Q1 - 1.5 * IQR
            upper = Q3 + 1.5 * IQR
            
            outlier_count = ((self.df[col] < lower) | (self.df[col] > upper)).sum()
            if outlier_count > 0:
                outliers[col] = outlier_count
                logger.info(f"Outliers in {col}: {outlier_count}")
        
        return outliers
    
    def check_data_types(self):
        """Validate data types"""
        dtypes = self.df.dtypes.to_dict()
        logger.info(f"Data types: {dtypes}")
        return dtypes
    
    def validate(self):
        """Run all validation checks"""
        logger.info("Starting data validation...")
        
        missing = self.check_missing_values()
        duplicates = self.check_duplicates()
        outliers = self.check_outliers()
        dtypes = self.check_data_types()
        
        report = {
            'total_records': len(self.df),
            'missing_values': missing.to_dict(),
            'duplicates': int(duplicates),
            'outliers': outliers,
            'data_types': {k: str(v) for k, v in dtypes.items()},
            'issues': self.issues
        }
        
        logger.info("Validation complete")
        return report
