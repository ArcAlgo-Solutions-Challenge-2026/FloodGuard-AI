import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import json

class FloodDataProcessor:
    """Process and clean flood/rainfall datasets"""
    
    def __init__(self, file_path):
        self.file_path = file_path
        self.df = None
        
    def load_data(self):
        """Load data from CSV, JSON, or Excel"""
        if self.file_path.endswith('.csv'):
            self.df = pd.read_csv(self.file_path)
        elif self.file_path.endswith('.json'):
            self.df = pd.read_json(self.file_path)
        elif self.file_path.endswith(('.xlsx', '.xls')):
            self.df = pd.read_excel(self.file_path)
        else:
            raise ValueError("Unsupported file format")
        
        print(f"✅ Loaded {len(self.df)} records")
        return self.df
    
    def clean_data(self):
        """Clean and preprocess data"""
        # Remove duplicates
        self.df = self.df.drop_duplicates()
        
        # Handle missing values
        self.df = self.df.fillna(method='ffill')
        
        # Convert date column
        if 'date' in self.df.columns:
            self.df['date'] = pd.to_datetime(self.df['date'])
        
        print(f"✅ Cleaned data: {len(self.df)} records remaining")
        return self.df
    
    def feature_engineering(self):
        """Create new features for ML"""
        if 'date' in self.df.columns:
            self.df['month'] = self.df['date'].dt.month
            self.df['day_of_year'] = self.df['date'].dt.dayofyear
            self.df['is_monsoon'] = self.df['month'].isin([6, 7, 8, 9]).astype(int)
        
        # Rolling averages
        if 'rainfall' in self.df.columns:
            self.df['rainfall_7day_avg'] = self.df['rainfall'].rolling(7).mean()
            self.df['rainfall_30day_avg'] = self.df['rainfall'].rolling(30).mean()
        
        print("✅ Feature engineering complete")
        return self.df
    
    def calculate_risk(self):
        """Calculate flood risk based on conditions"""
        def get_risk_level(row):
            rainfall = row.get('rainfall', 0)
            water_level = row.get('water_level', 0)
            
            if rainfall > 70 or water_level > 4:
                return 'HIGH'
            elif rainfall > 40 or water_level > 2.5:
                return 'MEDIUM'
            else:
                return 'LOW'
        
        self.df['risk_level'] = self.df.apply(get_risk_level, axis=1)
        print("✅ Risk levels calculated")
        return self.df
    
    def get_statistics(self):
        """Get statistical summary"""
        stats = {
            'total_records': len(self.df),
            'date_range': {
                'start': str(self.df['date'].min()) if 'date' in self.df.columns else None,
                'end': str(self.df['date'].max()) if 'date' in self.df.columns else None
            },
            'rainfall': {
                'mean': float(self.df['rainfall'].mean()) if 'rainfall' in self.df.columns else None,
                'max': float(self.df['rainfall'].max()) if 'rainfall' in self.df.columns else None,
                'min': float(self.df['rainfall'].min()) if 'rainfall' in self.df.columns else None
            },
            'risk_distribution': self.df['risk_level'].value_counts().to_dict() if 'risk_level' in self.df.columns else None
        }
        return stats
    
    def export_processed_data(self, output_path):
        """Export processed data"""
        self.df.to_csv(output_path, index=False)
        print(f"✅ Exported to {output_path}")
    
    def get_location_summary(self):
        """Get summary by location"""
        if 'location' in self.df.columns:
            summary = self.df.groupby('location').agg({
                'rainfall': ['mean', 'max', 'count'],
                'risk_level': lambda x: x.value_counts().to_dict()
            }).to_dict()
            return summary
        return None

# Example usage
if __name__ == "__main__":
    # Process your dataset
    processor = FloodDataProcessor('../data/flood_data.csv')
    
    # Load and process
    processor.load_data()
    processor.clean_data()
    processor.feature_engineering()
    processor.calculate_risk()
    
    # Get statistics
    stats = processor.get_statistics()
    print("\n📊 Dataset Statistics:")
    print(json.dumps(stats, indent=2))
    
    # Export processed data
    processor.export_processed_data('../data/processed_flood_data.csv')
    
    print("\n✅ Data processing complete!")
