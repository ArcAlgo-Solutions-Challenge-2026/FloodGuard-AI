import joblib
import pandas as pd
import numpy as np

class IndiaFloodPredictor:
    """Predict flood risk for Indian locations"""
    
    def __init__(self, model_path='models/india_flood_model.pkl'):
        self.model = joblib.load(model_path)
        print(f"Loaded model from {model_path}")
        
        # Load location data for reference
        try:
            self.locations_df = pd.read_csv('../data/india_flood_data_200_locations.csv')
            print(f"Loaded {len(self.locations_df)} location references")
        except:
            self.locations_df = None
    
    def predict_location(self, location_name):
        """Predict flood risk for a specific Indian location"""
        if self.locations_df is None:
            print("Location data not available")
            return None
        
        # Find location
        loc_data = self.locations_df[self.locations_df['location'].str.lower() == location_name.lower()]
        
        if loc_data.empty:
            print(f"Location '{location_name}' not found")
            print("Available locations:", self.locations_df['location'].head(10).tolist())
            return None
        
        loc_data = loc_data.iloc[0]
        
        # Prepare features (20 original features)
        features = [
            loc_data['MonsoonIntensity'],
            loc_data['TopographyDrainage'],
            loc_data['RiverManagement'],
            loc_data['Deforestation'],
            loc_data['Urbanization'],
            loc_data['ClimateChange'],
            loc_data['DamsQuality'],
            loc_data['Siltation'],
            loc_data['AgriculturalPractices'],
            loc_data['Encroachments'],
            loc_data['IneffectiveDisasterPreparedness'],
            loc_data['DrainageSystems'],
            loc_data['CoastalVulnerability'],
            loc_data['Landslides'],
            loc_data['Watersheds'],
            loc_data['DeterioratingInfrastructure'],
            loc_data['PopulationScore'],
            loc_data['WetlandLoss'],
            loc_data['InadequatePlanning'],
            loc_data['PoliticalFactors']
        ]
        
        # Engineer features (matching training pipeline)
        engineered = self._engineer_features(features)
        
        # Predict
        probability = self.model.predict([engineered])[0]
        risk_level = self._get_risk_level(probability)
        
        result = {
            'location': loc_data['location'],
            'state': loc_data['state'],
            'latitude': loc_data['latitude'],
            'longitude': loc_data['longitude'],
            'flood_probability': round(probability, 3),
            'risk_level': risk_level,
            'actual_probability': loc_data['FloodProbability']
        }
        
        return result
    
    def _engineer_features(self, base_features):
        """Engineer features matching training pipeline"""
        # Base features
        features = base_features.copy()
        
        # Composite scores
        environmental_risk = (
            base_features[0] * 0.3 +  # MonsoonIntensity
            base_features[3] * 0.2 +  # Deforestation
            base_features[5] * 0.3 +  # ClimateChange
            base_features[4] * 0.2    # Urbanization
        )
        
        infrastructure_score = (
            base_features[11] * 0.4 +  # DrainageSystems
            base_features[2] * 0.3 +   # RiverManagement
            base_features[6] * 0.3     # DamsQuality
        )
        
        human_impact = base_features[16] * base_features[4]  # PopulationScore * Urbanization
        
        features.extend([environmental_risk, infrastructure_score, human_impact])
        
        # Interaction features
        monsoon_drainage = base_features[0] / (base_features[11] + 1)
        urban_deforest = base_features[4] * base_features[3]
        climate_coastal = base_features[5] * base_features[12]
        
        features.extend([monsoon_drainage, urban_deforest, climate_coastal])
        
        # Aggregated scores
        natural_factors = [base_features[0], base_features[5], base_features[13], base_features[12]]
        human_factors = [base_features[3], base_features[4], base_features[16], base_features[9]]
        infra_factors = [base_features[11], base_features[6], base_features[2], base_features[15]]
        
        natural_risk = np.mean(natural_factors)
        human_risk = np.mean(human_factors)
        infra_score = np.mean(infra_factors)
        
        features.extend([natural_risk, human_risk, infra_score])
        
        # Polynomial features
        features.extend([
            base_features[0] ** 2,  # MonsoonIntensity^2
            base_features[4] ** 2,  # Urbanization^2
            base_features[5] ** 2   # ClimateChange^2
        ])
        
        # Ratio features
        dam_siltation = base_features[6] / (base_features[7] + 1)
        watershed_wetland = base_features[14] / (base_features[17] + 1)
        
        features.extend([dam_siltation, watershed_wetland])
        
        return features
    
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
    
    def predict_multiple(self, location_names):
        """Predict for multiple locations"""
        results = []
        for loc in location_names:
            result = self.predict_location(loc)
            if result:
                results.append(result)
        return pd.DataFrame(results)
    
    def get_high_risk_locations(self, threshold=0.6):
        """Get all high-risk locations"""
        if self.locations_df is None:
            return None
        
        high_risk = self.locations_df[self.locations_df['FloodProbability'] >= threshold]
        return high_risk[['location', 'state', 'FloodProbability']].sort_values('FloodProbability', ascending=False)

if __name__ == '__main__':
    print("="*60)
    print("INDIA FLOOD RISK PREDICTOR")
    print("="*60)
    
    predictor = IndiaFloodPredictor()
    
    # Test predictions for major cities
    test_cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 
                   'Hyderabad', 'Pune', 'Ahmedabad']
    
    print("\nPredicting flood risk for major Indian cities:")
    print("-"*60)
    
    for city in test_cities:
        result = predictor.predict_location(city)
        if result:
            print(f"\n{result['location']}, {result['state']}")
            print(f"  Predicted Probability: {result['flood_probability']:.3f}")
            print(f"  Risk Level: {result['risk_level']}")
            print(f"  Actual Probability: {result['actual_probability']:.3f}")
            print(f"  Error: {abs(result['flood_probability'] - result['actual_probability']):.3f}")
    
    # Show high-risk locations
    print("\n" + "="*60)
    print("TOP 10 HIGH-RISK LOCATIONS")
    print("="*60)
    high_risk = predictor.get_high_risk_locations(threshold=0.6)
    if high_risk is not None:
        print(high_risk.head(10).to_string(index=False))
    
    print("\n" + "="*60)
    print("Prediction complete!")
    print("="*60)
