import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import random

def generate_sample_flood_dataset(num_records=1000, output_path='../data/flood_data.csv'):
    """Generate sample flood dataset for testing"""
    
    print(f"🔄 Generating {num_records} sample records...")
    
    # Locations in Delhi
    locations = [
        {'name': 'South Delhi', 'lat': 28.5355, 'lng': 77.3910},
        {'name': 'North Delhi', 'lat': 28.7041, 'lng': 77.1025},
        {'name': 'East Delhi', 'lat': 28.6692, 'lng': 77.4538},
        {'name': 'West Delhi', 'lat': 28.6517, 'lng': 77.0364},
        {'name': 'Central Delhi', 'lat': 28.6139, 'lng': 77.2090}
    ]
    
    # Generate data
    data = []
    start_date = datetime(2020, 1, 1)
    
    for i in range(num_records):
        date = start_date + timedelta(days=i % 365)
        location = random.choice(locations)
        
        # Monsoon season (June-September) has higher rainfall
        is_monsoon = date.month in [6, 7, 8, 9]
        
        # Generate realistic values
        if is_monsoon:
            rainfall = np.random.gamma(5, 15)  # Higher rainfall
            humidity = np.random.normal(80, 10)
        else:
            rainfall = np.random.gamma(2, 5)   # Lower rainfall
            humidity = np.random.normal(60, 15)
        
        temperature = np.random.normal(28, 5)
        water_level = rainfall / 30 + np.random.normal(0, 0.5)
        
        # Determine flood occurrence
        flood_occurred = 1 if (rainfall > 70 and water_level > 3) else 0
        
        # Calculate risk level
        if rainfall > 70 or water_level > 4:
            risk_level = 'HIGH'
        elif rainfall > 40 or water_level > 2.5:
            risk_level = 'MEDIUM'
        else:
            risk_level = 'LOW'
        
        data.append({
            'date': date.strftime('%Y-%m-%d'),
            'location': location['name'],
            'latitude': location['lat'],
            'longitude': location['lng'],
            'rainfall': round(max(0, rainfall), 2),
            'water_level': round(max(0, water_level), 2),
            'temperature': round(temperature, 1),
            'humidity': round(max(0, min(100, humidity)), 1),
            'flood_occurred': flood_occurred,
            'risk_level': risk_level
        })
    
    # Create DataFrame
    df = pd.DataFrame(data)
    
    # Save to CSV
    df.to_csv(output_path, index=False)
    
    print(f"✅ Generated dataset saved to: {output_path}")
    print(f"\n📊 Dataset Summary:")
    print(f"   Total Records: {len(df)}")
    print(f"   Date Range: {df['date'].min()} to {df['date'].max()}")
    print(f"   Locations: {df['location'].nunique()}")
    print(f"   Flood Events: {df['flood_occurred'].sum()}")
    print(f"\n   Risk Distribution:")
    print(df['risk_level'].value_counts())
    print(f"\n   Rainfall Stats:")
    print(f"   Mean: {df['rainfall'].mean():.2f}mm")
    print(f"   Max: {df['rainfall'].max():.2f}mm")
    print(f"   Min: {df['rainfall'].min():.2f}mm")
    
    return df

if __name__ == "__main__":
    import os
    
    # Create data directory if it doesn't exist
    os.makedirs('../data', exist_ok=True)
    
    # Generate sample dataset
    df = generate_sample_flood_dataset(num_records=1000)
    
    print("\n✅ Sample dataset generation complete!")
    print("📁 You can now use this dataset to train your ML models")
    print("🚀 Run: python data_processor.py")
