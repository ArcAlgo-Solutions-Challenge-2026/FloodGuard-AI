import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler, MinMaxScaler, LabelEncoder
import logging

logger = logging.getLogger(__name__)

class DataTransformation:
    """Transform and engineer features"""
    
    def __init__(self, df):
        self.df = df.copy()
        self.scaler = None
        self.encoders = {}
        
    def handle_missing_values(self, strategy='mean'):
        """Handle missing values"""
        numeric_cols = self.df.select_dtypes(include=[np.number]).columns
        
        if strategy == 'mean':
            self.df[numeric_cols] = self.df[numeric_cols].fillna(self.df[numeric_cols].mean())
        elif strategy == 'median':
            self.df[numeric_cols] = self.df[numeric_cols].fillna(self.df[numeric_cols].median())
        elif strategy == 'forward':
            self.df = self.df.fillna(method='ffill')
        elif strategy == 'drop':
            self.df = self.df.dropna()
        
        logger.info(f"Handled missing values using {strategy} strategy")
        return self.df
    
    def remove_duplicates(self):
        """Remove duplicate rows"""
        before = len(self.df)
        self.df = self.df.drop_duplicates()
        after = len(self.df)
        logger.info(f"Removed {before - after} duplicate rows")
        return self.df
    
    def handle_outliers(self, columns=None, method='clip'):
        """Handle outliers"""
        if columns is None:
            columns = self.df.select_dtypes(include=[np.number]).columns
        
        for col in columns:
            Q1 = self.df[col].quantile(0.25)
            Q3 = self.df[col].quantile(0.75)
            IQR = Q3 - Q1
            lower = Q1 - 1.5 * IQR
            upper = Q3 + 1.5 * IQR
            
            if method == 'clip':
                self.df[col] = self.df[col].clip(lower, upper)
            elif method == 'remove':
                self.df = self.df[(self.df[col] >= lower) & (self.df[col] <= upper)]
        
        logger.info(f"Handled outliers using {method} method")
        return self.df
    
    def scale_features(self, columns=None, method='standard'):
        """Scale numerical features"""
        if columns is None:
            columns = self.df.select_dtypes(include=[np.number]).columns
        
        if method == 'standard':
            self.scaler = StandardScaler()
        elif method == 'minmax':
            self.scaler = MinMaxScaler()
        
        self.df[columns] = self.scaler.fit_transform(self.df[columns])
        logger.info(f"Scaled features using {method} scaler")
        return self.df
    
    def encode_categorical(self, columns=None):
        """Encode categorical variables"""
        if columns is None:
            columns = self.df.select_dtypes(include=['object']).columns
        
        for col in columns:
            self.encoders[col] = LabelEncoder()
            self.df[col] = self.encoders[col].fit_transform(self.df[col].astype(str))
        
        logger.info(f"Encoded {len(columns)} categorical columns")
        return self.df
    
    def create_flood_features(self):
        """Create flood-specific features"""
        if 'MonsoonIntensity' in self.df.columns and 'Deforestation' in self.df.columns:
            self.df['environmental_risk'] = (
                self.df['MonsoonIntensity'] * 0.3 +
                self.df['Deforestation'] * 0.2 +
                self.df.get('ClimateChange', 0) * 0.3 +
                self.df.get('Urbanization', 0) * 0.2
            )
        
        if 'DrainageSystems' in self.df.columns and 'RiverManagement' in self.df.columns:
            self.df['infrastructure_score'] = (
                self.df['DrainageSystems'] * 0.4 +
                self.df['RiverManagement'] * 0.3 +
                self.df.get('DamsQuality', 0) * 0.3
            )
        
        if 'PopulationScore' in self.df.columns and 'Urbanization' in self.df.columns:
            self.df['human_impact'] = self.df['PopulationScore'] * self.df['Urbanization']
        
        logger.info("Created flood-specific features")
        return self.df
    
    def create_weather_features(self):
        """Create weather-specific features"""
        if 'Date/Time' in self.df.columns:
            self.df['Date/Time'] = pd.to_datetime(self.df['Date/Time'])
            self.df['month'] = self.df['Date/Time'].dt.month
            self.df['day_of_year'] = self.df['Date/Time'].dt.dayofyear
            self.df['is_monsoon'] = self.df['month'].isin([6, 7, 8, 9]).astype(int)
        
        if 'Temp_C' in self.df.columns and 'Dew Point Temp_C' in self.df.columns:
            self.df['temp_dewpoint_diff'] = self.df['Temp_C'] - self.df['Dew Point Temp_C']
        
        if 'Rel Hum_%' in self.df.columns and 'Temp_C' in self.df.columns:
            self.df['heat_index'] = self.df['Temp_C'] + (0.5 * self.df['Rel Hum_%'])
        
        logger.info("Created weather-specific features")
        return self.df
    
    def get_transformed_data(self):
        """Get transformed dataframe"""
        return self.df
