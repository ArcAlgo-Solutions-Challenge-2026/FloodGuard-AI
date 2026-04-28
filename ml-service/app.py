from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import pandas as pd
import joblib
import os
from pathlib import Path

app = Flask(__name__)
CORS(app)

# Load trained India flood model
try:
    model_path = Path(__file__).parent / 'models' / 'india_flood_model.pkl'
    india_model = joblib.load(model_path)
    print(f"✅ Loaded India flood model from {model_path}")
except Exception as e:
    print(f"⚠️ Could not load India model: {e}")
    india_model = None

# Load India locations data
try:
    data_path = Path(__file__).parent.parent / 'data' / 'india_flood_data_200_locations.csv'
    india_locations = pd.read_csv(data_path)
    print(f"✅ Loaded {len(india_locations)} Indian locations")
except Exception as e:
    print(f"⚠️ Could not load locations data: {e}")
    india_locations = None

def engineer_features(base_features):
    """Engineer features matching training pipeline"""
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
    
    human_impact = base_features[16] * base_features[4]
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
        base_features[0] ** 2,
        base_features[4] ** 2,
        base_features[5] ** 2
    ])
    
    # Ratio features
    dam_siltation = base_features[6] / (base_features[7] + 1)
    watershed_wetland = base_features[14] / (base_features[17] + 1)
    features.extend([dam_siltation, watershed_wetland])
    
    return features

def get_risk_level(probability):
    """Convert probability to risk level"""
    if probability >= 0.7:
        return 'CRITICAL'
    elif probability >= 0.5:
        return 'HIGH'
    elif probability >= 0.3:
        return 'MEDIUM'
    else:
        return 'LOW'

@app.route('/api/locations', methods=['GET'])
def get_locations():
    """Get all Indian locations"""
    try:
        if india_locations is None:
            return jsonify({'success': False, 'error': 'Locations data not available'}), 500
        
        locations = india_locations[['location', 'state', 'latitude', 'longitude', 'FloodProbability']].to_dict('records')
        
        # Add risk levels
        for loc in locations:
            loc['risk_level'] = get_risk_level(loc['FloodProbability'])
        
        return jsonify({
            'success': True,
            'count': len(locations),
            'locations': locations
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/predict/location', methods=['POST'])
def predict_location():
    """Predict flood risk for a specific location"""
    try:
        if india_model is None or india_locations is None:
            return jsonify({'success': False, 'error': 'Model or data not available'}), 500
        
        data = request.json
        location_name = data.get('location', '')
        
        # Find location
        loc_data = india_locations[india_locations['location'].str.lower() == location_name.lower()]
        
        if loc_data.empty:
            return jsonify({'success': False, 'error': f'Location {location_name} not found'}), 404
        
        loc_data = loc_data.iloc[0]
        
        # Prepare features
        base_features = [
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
        
        # Engineer features
        engineered = engineer_features(base_features)
        
        # Predict
        probability = india_model.predict([engineered])[0]
        risk_level = get_risk_level(probability)
        
        return jsonify({
            'success': True,
            'location': loc_data['location'],
            'state': loc_data['state'],
            'latitude': float(loc_data['latitude']),
            'longitude': float(loc_data['longitude']),
            'flood_probability': round(float(probability), 3),
            'risk_level': risk_level,
            'factors': {
                'monsoon_intensity': int(loc_data['MonsoonIntensity']),
                'urbanization': int(loc_data['Urbanization']),
                'drainage_systems': int(loc_data['DrainageSystems']),
                'climate_change': int(loc_data['ClimateChange'])
            }
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/predict/custom', methods=['POST'])
def predict_custom():
    """Predict flood risk with custom parameters"""
    try:
        if india_model is None:
            return jsonify({'success': False, 'error': 'Model not available'}), 500
        
        data = request.json
        
        # Extract features
        base_features = [
            data.get('MonsoonIntensity', 5),
            data.get('TopographyDrainage', 5),
            data.get('RiverManagement', 5),
            data.get('Deforestation', 5),
            data.get('Urbanization', 5),
            data.get('ClimateChange', 5),
            data.get('DamsQuality', 5),
            data.get('Siltation', 5),
            data.get('AgriculturalPractices', 5),
            data.get('Encroachments', 5),
            data.get('IneffectiveDisasterPreparedness', 5),
            data.get('DrainageSystems', 5),
            data.get('CoastalVulnerability', 5),
            data.get('Landslides', 5),
            data.get('Watersheds', 5),
            data.get('DeterioratingInfrastructure', 5),
            data.get('PopulationScore', 5),
            data.get('WetlandLoss', 5),
            data.get('InadequatePlanning', 5),
            data.get('PoliticalFactors', 5)
        ]
        
        # Engineer features
        engineered = engineer_features(base_features)
        
        # Predict
        probability = india_model.predict([engineered])[0]
        risk_level = get_risk_level(probability)
        
        return jsonify({
            'success': True,
            'flood_probability': round(float(probability), 3),
            'risk_level': risk_level
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/high-risk', methods=['GET'])
def get_high_risk():
    """Get high-risk locations"""
    try:
        if india_locations is None:
            return jsonify({'success': False, 'error': 'Data not available'}), 500
        
        threshold = float(request.args.get('threshold', 0.6))
        
        high_risk = india_locations[india_locations['FloodProbability'] >= threshold]
        high_risk = high_risk.sort_values('FloodProbability', ascending=False)
        
        locations = high_risk[['location', 'state', 'latitude', 'longitude', 'FloodProbability']].to_dict('records')
        
        for loc in locations:
            loc['risk_level'] = get_risk_level(loc['FloodProbability'])
        
        return jsonify({
            'success': True,
            'count': len(locations),
            'threshold': threshold,
            'locations': locations
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/stats', methods=['GET'])
def get_stats():
    """Get overall statistics"""
    try:
        if india_locations is None:
            return jsonify({'success': False, 'error': 'Data not available'}), 500
        
        stats = {
            'total_locations': len(india_locations),
            'states_covered': india_locations['state'].nunique(),
            'avg_flood_probability': round(float(india_locations['FloodProbability'].mean()), 3),
            'max_flood_probability': round(float(india_locations['FloodProbability'].max()), 3),
            'min_flood_probability': round(float(india_locations['FloodProbability'].min()), 3),
            'risk_distribution': {
                'CRITICAL': int((india_locations['FloodProbability'] >= 0.7).sum()),
                'HIGH': int(((india_locations['FloodProbability'] >= 0.5) & (india_locations['FloodProbability'] < 0.7)).sum()),
                'MEDIUM': int(((india_locations['FloodProbability'] >= 0.3) & (india_locations['FloodProbability'] < 0.5)).sum()),
                'LOW': int((india_locations['FloodProbability'] < 0.3).sum())
            }
        }
        
        return jsonify({
            'success': True,
            'stats': stats
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/nearest-city', methods=['POST'])
def find_nearest_city():
    """Find nearest Indian city to given coordinates"""
    try:
        if india_locations is None:
            return jsonify({'success': False, 'error': 'Data not available'}), 500
        
        data = request.json
        user_lat = float(data.get('latitude'))
        user_lon = float(data.get('longitude'))
        
        # Calculate distance to all cities
        def calculate_distance(row):
            lat1, lon1 = user_lat, user_lon
            lat2, lon2 = row['latitude'], row['longitude']
            
            # Haversine formula
            R = 6371  # Earth's radius in km
            dLat = np.radians(lat2 - lat1)
            dLon = np.radians(lon2 - lon1)
            
            a = (np.sin(dLat / 2) * np.sin(dLat / 2) +
                 np.cos(np.radians(lat1)) * np.cos(np.radians(lat2)) *
                 np.sin(dLon / 2) * np.sin(dLon / 2))
            
            c = 2 * np.arctan2(np.sqrt(a), np.sqrt(1 - a))
            distance = R * c
            
            return distance
        
        india_locations['distance'] = india_locations.apply(calculate_distance, axis=1)
        nearest = india_locations.nsmallest(1, 'distance').iloc[0]
        
        # Get top 5 nearest cities
        nearest_5 = india_locations.nsmallest(5, 'distance')[['location', 'state', 'distance']].to_dict('records')
        
        return jsonify({
            'success': True,
            'user_location': {
                'latitude': user_lat,
                'longitude': user_lon
            },
            'nearest_city': nearest['location'],
            'nearest_state': nearest['state'],
            'distance_km': round(float(nearest['distance']), 2),
            'city_coordinates': {
                'latitude': float(nearest['latitude']),
                'longitude': float(nearest['longitude'])
            },
            'flood_probability': float(nearest['FloodProbability']),
            'risk_level': get_risk_level(nearest['FloodProbability']),
            'nearby_cities': nearest_5
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/generate-report', methods=['POST'])
def generate_report():
    """Generate comprehensive flood risk report for location"""
    try:
        if india_model is None or india_locations is None:
            return jsonify({'success': False, 'error': 'Model or data not available'}), 500
        
        data = request.json
        location_data = data.get('location_data', {})
        nearest_city_data = data.get('nearest_city', {})
        prediction_data = data.get('prediction', {})
        timestamp = data.get('timestamp')
        
        # Get detailed prediction if not provided
        if not prediction_data or not prediction_data.get('success'):
            city_name = nearest_city_data.get('nearest_city')
            if city_name:
                pred_response = predict_location()
                prediction_data = pred_response.get_json()
        
        # Generate report
        report = {
            'report_id': f"RPT-{int(pd.Timestamp.now().timestamp())}",
            'generated_at': timestamp or pd.Timestamp.now().isoformat(),
            'report_type': 'Live Location Analysis',
            
            'location_info': {
                'user_coordinates': {
                    'latitude': location_data.get('latitude'),
                    'longitude': location_data.get('longitude'),
                    'accuracy': location_data.get('accuracy', 'N/A')
                },
                'nearest_city': nearest_city_data.get('nearest_city'),
                'state': nearest_city_data.get('nearest_state'),
                'distance_to_city': nearest_city_data.get('distance_km'),
                'city_coordinates': nearest_city_data.get('city_coordinates')
            },
            
            'risk_assessment': {
                'flood_probability': prediction_data.get('flood_probability'),
                'risk_level': prediction_data.get('risk_level'),
                'confidence': 'HIGH' if prediction_data.get('flood_probability', 0) > 0.6 else 'MEDIUM'
            },
            
            'risk_factors': prediction_data.get('factors', {}),
            
            'recommendations': generate_recommendations(
                prediction_data.get('risk_level', 'MEDIUM'),
                prediction_data.get('flood_probability', 0.5)
            ),
            
            'nearby_cities': nearest_city_data.get('nearby_cities', []),
            
            'summary': generate_summary(
                nearest_city_data.get('nearest_city'),
                nearest_city_data.get('nearest_state'),
                prediction_data.get('flood_probability', 0),
                prediction_data.get('risk_level', 'MEDIUM')
            )
        }
        
        return jsonify({
            'success': True,
            'report': report
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

def generate_recommendations(risk_level, probability):
    """Generate safety recommendations based on risk level"""
    recommendations = {
        'immediate_actions': [],
        'precautions': [],
        'emergency_contacts': [
            {'name': 'National Disaster Response Force', 'number': '011-26105763'},
            {'name': 'State Emergency Operations Center', 'number': '1070'},
            {'name': 'Police Emergency', 'number': '100'},
            {'name': 'Ambulance', 'number': '102'}
        ]
    }
    
    if risk_level == 'CRITICAL':
        recommendations['immediate_actions'] = [
            'Evacuate to higher ground immediately',
            'Move to upper floors if evacuation not possible',
            'Avoid walking or driving through flood water',
            'Keep emergency kit ready',
            'Stay tuned to local news and weather updates'
        ]
        recommendations['precautions'] = [
            'Do not return home until authorities declare it safe',
            'Avoid contact with flood water (may be contaminated)',
            'Turn off electricity and gas if instructed',
            'Document damage with photos for insurance',
            'Boil water before drinking'
        ]
    elif risk_level == 'HIGH':
        recommendations['immediate_actions'] = [
            'Prepare emergency evacuation kit',
            'Identify safe evacuation routes',
            'Move valuables to higher floors',
            'Monitor weather updates closely',
            'Charge all electronic devices'
        ]
        recommendations['precautions'] = [
            'Avoid low-lying areas',
            'Keep important documents in waterproof container',
            'Stock up on essential supplies',
            'Know location of nearest shelter',
            'Inform family members of emergency plan'
        ]
    elif risk_level == 'MEDIUM':
        recommendations['immediate_actions'] = [
            'Stay alert to weather conditions',
            'Review emergency evacuation plan',
            'Check drainage systems around property',
            'Keep emergency supplies accessible'
        ]
        recommendations['precautions'] = [
            'Avoid unnecessary travel during heavy rain',
            'Clear gutters and drains',
            'Keep emergency contact numbers handy',
            'Monitor local news for updates'
        ]
    else:  # LOW
        recommendations['immediate_actions'] = [
            'Stay informed about weather conditions',
            'Maintain emergency preparedness kit'
        ]
        recommendations['precautions'] = [
            'Regular maintenance of drainage systems',
            'Keep emergency supplies updated',
            'Know your area\'s flood history'
        ]
    
    return recommendations

def generate_summary(city, state, probability, risk_level):
    """Generate executive summary of the report"""
    prob_percent = round(probability * 100, 1)
    
    summary = f"""Flood Risk Analysis Report for {city}, {state}

Risk Level: {risk_level}
Flood Probability: {prob_percent}%

Based on AI analysis of 20 environmental and infrastructure factors, the current flood risk for {city} is classified as {risk_level}. 

"""
    
    if risk_level == 'CRITICAL':
        summary += f"""IMMEDIATE ACTION REQUIRED: The flood probability of {prob_percent}% indicates severe risk. Residents should prepare for immediate evacuation and follow all emergency protocols."""
    elif risk_level == 'HIGH':
        summary += f"""HIGH ALERT: With a {prob_percent}% flood probability, residents should remain vigilant and prepared for potential evacuation. Monitor weather updates continuously."""
    elif risk_level == 'MEDIUM':
        summary += f"""MODERATE RISK: The {prob_percent}% flood probability suggests moderate risk. Residents should stay informed and maintain emergency preparedness."""
    else:
        summary += f"""LOW RISK: Current conditions indicate low flood risk ({prob_percent}%). Continue normal activities while maintaining basic emergency preparedness."""
    
    return summary

@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        'status': 'healthy',
        'model_loaded': india_model is not None,
        'data_loaded': india_locations is not None
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000, debug=True)
