import pandas as pd
import numpy as np
import logging

logger = logging.getLogger(__name__)

class FeatureEngineering:
    """Advanced feature engineering for flood prediction"""
    
    def __init__(self, df):
        self.df = df.copy()
        
    def create_interaction_features(self):
        """Create interaction features between important variables"""
        if 'MonsoonIntensity' in self.df.columns and 'DrainageSystems' in self.df.columns:
            self.df['monsoon_drainage_interaction'] = (
                self.df['MonsoonIntensity'] / (self.df['DrainageSystems'] + 1)
            )
        
        if 'Urbanization' in self.df.columns and 'Deforestation' in self.df.columns:
            self.df['urban_deforest_interaction'] = (
                self.df['Urbanization'] * self.df['Deforestation']
            )
        
        if 'ClimateChange' in self.df.columns and 'CoastalVulnerability' in self.df.columns:
            self.df['climate_coastal_risk'] = (
                self.df['ClimateChange'] * self.df['CoastalVulnerability']
            )
        
        logger.info("Created interaction features")
        return self.df
    
    def create_aggregated_features(self):
        """Create aggregated risk scores"""
        natural_factors = ['MonsoonIntensity', 'ClimateChange', 'Landslides', 'CoastalVulnerability']
        human_factors = ['Deforestation', 'Urbanization', 'PopulationScore', 'Encroachments']
        infrastructure_factors = ['DrainageSystems', 'DamsQuality', 'RiverManagement', 'DeterioratingInfrastructure']
        
        available_natural = [col for col in natural_factors if col in self.df.columns]
        available_human = [col for col in human_factors if col in self.df.columns]
        available_infra = [col for col in infrastructure_factors if col in self.df.columns]
        
        if available_natural:
            self.df['natural_risk_score'] = self.df[available_natural].mean(axis=1)
        
        if available_human:
            self.df['human_risk_score'] = self.df[available_human].mean(axis=1)
        
        if available_infra:
            self.df['infrastructure_score'] = self.df[available_infra].mean(axis=1)
        
        logger.info("Created aggregated risk scores")
        return self.df
    
    def create_polynomial_features(self, columns=None, degree=2):
        """Create polynomial features"""
        if columns is None:
            columns = ['MonsoonIntensity', 'Urbanization', 'ClimateChange']
            columns = [col for col in columns if col in self.df.columns]
        
        for col in columns:
            if col in self.df.columns:
                self.df[f'{col}_squared'] = self.df[col] ** degree
        
        logger.info(f"Created polynomial features (degree={degree})")
        return self.df
    
    def create_ratio_features(self):
        """Create ratio-based features"""
        if 'DamsQuality' in self.df.columns and 'Siltation' in self.df.columns:
            self.df['dam_siltation_ratio'] = (
                self.df['DamsQuality'] / (self.df['Siltation'] + 1)
            )
        
        if 'Watersheds' in self.df.columns and 'WetlandLoss' in self.df.columns:
            self.df['watershed_wetland_ratio'] = (
                self.df['Watersheds'] / (self.df['WetlandLoss'] + 1)
            )
        
        logger.info("Created ratio features")
        return self.df
    
    def create_risk_categories(self):
        """Create categorical risk levels"""
        if 'FloodProbability' in self.df.columns:
            self.df['risk_category'] = pd.cut(
                self.df['FloodProbability'],
                bins=[0, 0.3, 0.5, 0.7, 1.0],
                labels=['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']
            )
        
        logger.info("Created risk categories")
        return self.df
    
    def select_top_features(self, target_col='FloodProbability', n_features=15):
        """Select top correlated features"""
        if target_col not in self.df.columns:
            logger.warning(f"Target column {target_col} not found")
            return self.df
        
        numeric_cols = self.df.select_dtypes(include=[np.number]).columns
        correlations = self.df[numeric_cols].corrwith(self.df[target_col]).abs()
        top_features = correlations.nlargest(n_features).index.tolist()
        
        logger.info(f"Top {n_features} features: {top_features}")
        return top_features
    
    def get_engineered_data(self):
        """Get dataframe with engineered features"""
        return self.df
