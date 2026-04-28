import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import random

# Indian cities and states
INDIAN_LOCATIONS = [
    # Major cities
    ("Mumbai", "Maharashtra", 19.0760, 72.8777),
    ("Delhi", "Delhi", 28.7041, 77.1025),
    ("Bangalore", "Karnataka", 12.9716, 77.5946),
    ("Hyderabad", "Telangana", 17.3850, 78.4867),
    ("Chennai", "Tamil Nadu", 13.0827, 80.2707),
    ("Kolkata", "West Bengal", 22.5726, 88.3639),
    ("Pune", "Maharashtra", 18.5204, 73.8567),
    ("Ahmedabad", "Gujarat", 23.0225, 72.5714),
    ("Surat", "Gujarat", 21.1702, 72.8311),
    ("Jaipur", "Rajasthan", 26.9124, 75.7873),
    ("Lucknow", "Uttar Pradesh", 26.8467, 80.9462),
    ("Kanpur", "Uttar Pradesh", 26.4499, 80.3319),
    ("Nagpur", "Maharashtra", 21.1458, 79.0882),
    ("Indore", "Madhya Pradesh", 22.7196, 75.8577),
    ("Thane", "Maharashtra", 19.2183, 72.9781),
    ("Bhopal", "Madhya Pradesh", 23.2599, 77.4126),
    ("Visakhapatnam", "Andhra Pradesh", 17.6869, 83.2185),
    ("Pimpri-Chinchwad", "Maharashtra", 18.6298, 73.7997),
    ("Patna", "Bihar", 25.5941, 85.1376),
    ("Vadodara", "Gujarat", 22.3072, 73.1812),
    ("Ghaziabad", "Uttar Pradesh", 28.6692, 77.4538),
    ("Ludhiana", "Punjab", 30.9010, 75.8573),
    ("Agra", "Uttar Pradesh", 27.1767, 78.0081),
    ("Nashik", "Maharashtra", 19.9975, 73.7898),
    ("Faridabad", "Haryana", 28.4089, 77.3178),
    ("Meerut", "Uttar Pradesh", 28.9845, 77.7064),
    ("Rajkot", "Gujarat", 22.3039, 70.8022),
    ("Kalyan-Dombivali", "Maharashtra", 19.2403, 73.1305),
    ("Vasai-Virar", "Maharashtra", 19.4612, 72.7985),
    ("Varanasi", "Uttar Pradesh", 25.3176, 82.9739),
    ("Srinagar", "Jammu and Kashmir", 34.0837, 74.7973),
    ("Aurangabad", "Maharashtra", 19.8762, 75.3433),
    ("Dhanbad", "Jharkhand", 23.7957, 86.4304),
    ("Amritsar", "Punjab", 31.6340, 74.8723),
    ("Navi Mumbai", "Maharashtra", 19.0330, 73.0297),
    ("Allahabad", "Uttar Pradesh", 25.4358, 81.8463),
    ("Ranchi", "Jharkhand", 23.3441, 85.3096),
    ("Howrah", "West Bengal", 22.5958, 88.2636),
    ("Coimbatore", "Tamil Nadu", 11.0168, 76.9558),
    ("Jabalpur", "Madhya Pradesh", 23.1815, 79.9864),
    ("Gwalior", "Madhya Pradesh", 26.2183, 78.1828),
    ("Vijayawada", "Andhra Pradesh", 16.5062, 80.6480),
    ("Jodhpur", "Rajasthan", 26.2389, 73.0243),
    ("Madurai", "Tamil Nadu", 9.9252, 78.1198),
    ("Raipur", "Chhattisgarh", 21.2514, 81.6296),
    ("Kota", "Rajasthan", 25.2138, 75.8648),
    ("Chandigarh", "Chandigarh", 30.7333, 76.7794),
    ("Guwahati", "Assam", 26.1445, 91.7362),
    ("Solapur", "Maharashtra", 17.6599, 75.9064),
    ("Hubli-Dharwad", "Karnataka", 15.3647, 75.1240),
    ("Mysore", "Karnataka", 12.2958, 76.6394),
    ("Tiruchirappalli", "Tamil Nadu", 10.7905, 78.7047),
    ("Bareilly", "Uttar Pradesh", 28.3670, 79.4304),
    ("Aligarh", "Uttar Pradesh", 27.8974, 78.0880),
    ("Tiruppur", "Tamil Nadu", 11.1085, 77.3411),
    ("Moradabad", "Uttar Pradesh", 28.8389, 78.7378),
    ("Jalandhar", "Punjab", 31.3260, 75.5762),
    ("Bhubaneswar", "Odisha", 20.2961, 85.8245),
    ("Salem", "Tamil Nadu", 11.6643, 78.1460),
    ("Warangal", "Telangana", 17.9689, 79.5941),
    ("Guntur", "Andhra Pradesh", 16.3067, 80.4365),
    ("Bhiwandi", "Maharashtra", 19.3009, 73.0643),
    ("Saharanpur", "Uttar Pradesh", 29.9680, 77.5460),
    ("Gorakhpur", "Uttar Pradesh", 26.7606, 83.3732),
    ("Bikaner", "Rajasthan", 28.0229, 73.3119),
    ("Amravati", "Maharashtra", 20.9374, 77.7796),
    ("Noida", "Uttar Pradesh", 28.5355, 77.3910),
    ("Jamshedpur", "Jharkhand", 22.8046, 86.2029),
    ("Bhilai", "Chhattisgarh", 21.2095, 81.3784),
    ("Cuttack", "Odisha", 20.4625, 85.8830),
    ("Firozabad", "Uttar Pradesh", 27.1591, 78.3957),
    ("Kochi", "Kerala", 9.9312, 76.2673),
    ("Bhavnagar", "Gujarat", 21.7645, 72.1519),
    ("Dehradun", "Uttarakhand", 30.3165, 78.0322),
    ("Durgapur", "West Bengal", 23.5204, 87.3119),
    ("Asansol", "West Bengal", 23.6739, 86.9524),
    ("Nanded", "Maharashtra", 19.1383, 77.3210),
    ("Kolhapur", "Maharashtra", 16.7050, 74.2433),
    ("Ajmer", "Rajasthan", 26.4499, 74.6399),
    ("Akola", "Maharashtra", 20.7002, 77.0082),
    ("Gulbarga", "Karnataka", 17.3297, 76.8343),
    ("Jamnagar", "Gujarat", 22.4707, 70.0577),
    ("Ujjain", "Madhya Pradesh", 23.1765, 75.7885),
    ("Loni", "Uttar Pradesh", 28.7520, 77.2864),
    ("Siliguri", "West Bengal", 26.7271, 88.3953),
    ("Jhansi", "Uttar Pradesh", 25.4484, 78.5685),
    ("Ulhasnagar", "Maharashtra", 19.2183, 73.1382),
    ("Jammu", "Jammu and Kashmir", 32.7266, 74.8570),
    ("Sangli-Miraj", "Maharashtra", 16.8524, 74.5815),
    ("Mangalore", "Karnataka", 12.9141, 74.8560),
    ("Erode", "Tamil Nadu", 11.3410, 77.7172),
    ("Belgaum", "Karnataka", 15.8497, 74.4977),
    ("Ambattur", "Tamil Nadu", 13.1143, 80.1548),
    ("Tirunelveli", "Tamil Nadu", 8.7139, 77.7567),
    ("Malegaon", "Maharashtra", 20.5579, 74.5287),
    ("Gaya", "Bihar", 24.7955, 85.0002),
    ("Jalgaon", "Maharashtra", 21.0077, 75.5626),
    ("Udaipur", "Rajasthan", 24.5854, 73.7125),
    ("Maheshtala", "West Bengal", 22.5093, 88.2477),
    ("Davanagere", "Karnataka", 14.4644, 75.9218),
    ("Kozhikode", "Kerala", 11.2588, 75.7804),
    ("Kurnool", "Andhra Pradesh", 15.8281, 78.0373),
    ("Rajpur Sonarpur", "West Bengal", 22.4497, 88.3903),
    ("Rajahmundry", "Andhra Pradesh", 17.0005, 81.8040),
    ("Bokaro", "Jharkhand", 23.6693, 86.1511),
    ("South Dumdum", "West Bengal", 22.6089, 88.4115),
    ("Bellary", "Karnataka", 15.1394, 76.9214),
    ("Patiala", "Punjab", 30.3398, 76.3869),
    ("Gopalpur", "West Bengal", 22.6157, 88.4142),
    ("Agartala", "Tripura", 23.8315, 91.2868),
    ("Bhagalpur", "Bihar", 25.2425, 86.9842),
    ("Muzaffarnagar", "Uttar Pradesh", 29.4727, 77.7085),
    ("Bhatpara", "West Bengal", 22.8697, 88.4019),
    ("Panihati", "West Bengal", 22.6939, 88.3743),
    ("Latur", "Maharashtra", 18.4088, 76.5604),
    ("Dhule", "Maharashtra", 20.9042, 74.7749),
    ("Rohtak", "Haryana", 28.8955, 76.6066),
    ("Korba", "Chhattisgarh", 22.3595, 82.7501),
    ("Bhilwara", "Rajasthan", 25.3407, 74.6408),
    ("Brahmapur", "Odisha", 19.3150, 84.7941),
    ("Muzaffarpur", "Bihar", 26.1225, 85.3906),
    ("Ahmednagar", "Maharashtra", 19.0948, 74.7480),
    ("Mathura", "Uttar Pradesh", 27.4924, 77.6737),
    ("Kollam", "Kerala", 8.8932, 76.6141),
    ("Avadi", "Tamil Nadu", 13.1067, 80.1100),
    ("Kadapa", "Andhra Pradesh", 14.4673, 78.8242),
    ("Kamarhati", "West Bengal", 22.6710, 88.3742),
    ("Sambalpur", "Odisha", 21.4669, 83.9812),
    ("Bilaspur", "Chhattisgarh", 22.0797, 82.1409),
    ("Shahjahanpur", "Uttar Pradesh", 27.8801, 79.9050),
    ("Satara", "Maharashtra", 17.6805, 74.0183),
    ("Bijapur", "Karnataka", 16.8302, 75.7100),
    ("Rampur", "Uttar Pradesh", 28.8152, 79.0256),
    ("Shivamogga", "Karnataka", 13.9299, 75.5681),
    ("Chandrapur", "Maharashtra", 19.9615, 79.2961),
    ("Junagadh", "Gujarat", 21.5222, 70.4579),
    ("Thrissur", "Kerala", 10.5276, 76.2144),
    ("Alwar", "Rajasthan", 27.5530, 76.6346),
    ("Bardhaman", "West Bengal", 23.2324, 87.8615),
    ("Kulti", "West Bengal", 23.7307, 86.8454),
    ("Kakinada", "Andhra Pradesh", 16.9891, 82.2475),
    ("Nizamabad", "Telangana", 18.6725, 78.0941),
    ("Parbhani", "Maharashtra", 19.2608, 76.7611),
    ("Tumkur", "Karnataka", 13.3392, 77.1006),
    ("Khammam", "Telangana", 17.2473, 80.1514),
    ("Ozhukarai", "Puducherry", 11.9570, 79.7737),
    ("Bihar Sharif", "Bihar", 25.1980, 85.5226),
    ("Panipat", "Haryana", 29.3909, 76.9635),
    ("Darbhanga", "Bihar", 26.1542, 85.8918),
    ("Bally", "West Bengal", 22.6522, 88.3409),
    ("Aizawl", "Mizoram", 23.7271, 92.7176),
    ("Dewas", "Madhya Pradesh", 22.9676, 76.0534),
    ("Ichalkaranji", "Maharashtra", 16.6989, 74.4603),
    ("Karnal", "Haryana", 29.6857, 76.9905),
    ("Bathinda", "Punjab", 30.2110, 74.9455),
    ("Jalna", "Maharashtra", 19.8347, 75.8800),
    ("Eluru", "Andhra Pradesh", 16.7107, 81.0952),
    ("Kirari Suleman Nagar", "Delhi", 28.7519, 77.0300),
    ("Barasat", "West Bengal", 22.7210, 88.4853),
    ("Purnia", "Bihar", 25.7771, 87.4753),
    ("Satna", "Madhya Pradesh", 24.6005, 80.8322),
    ("Mira-Bhayandar", "Maharashtra", 19.2952, 72.8544),
    ("Farrukhabad", "Uttar Pradesh", 27.3882, 79.5801),
    ("Durg", "Chhattisgarh", 21.1900, 81.2849),
    ("Imphal", "Manipur", 24.8170, 93.9368),
    ("Ratlam", "Madhya Pradesh", 23.3315, 75.0367),
    ("Hapur", "Uttar Pradesh", 28.7296, 77.7761),
    ("Arrah", "Bihar", 25.5561, 84.6633),
    ("Karimnagar", "Telangana", 18.4386, 79.1288),
    ("Anantapur", "Andhra Pradesh", 14.6819, 77.6006),
    ("Etawah", "Uttar Pradesh", 26.7855, 79.0215),
    ("Ambernath", "Maharashtra", 19.1972, 73.1978),
    ("North Dumdum", "West Bengal", 22.6550, 88.4149),
    ("Bharatpur", "Rajasthan", 27.2173, 77.4900),
    ("Begusarai", "Bihar", 25.4182, 86.1272),
    ("New Delhi", "Delhi", 28.6139, 77.2090),
    ("Gandhidham", "Gujarat", 23.0752, 70.1327),
    ("Baranagar", "West Bengal", 22.6431, 88.3712),
    ("Tiruvottiyur", "Tamil Nadu", 13.1600, 80.3000),
    ("Puducherry", "Puducherry", 11.9416, 79.8083),
    ("Sikar", "Rajasthan", 27.6119, 75.1397),
    ("Thoothukudi", "Tamil Nadu", 8.7642, 78.1348),
    ("Raurkela", "Odisha", 22.2497, 84.8644),
    ("Nellore", "Andhra Pradesh", 14.4426, 79.9865),
    ("Ajmer", "Rajasthan", 26.4499, 74.6399),
    ("Tirupati", "Andhra Pradesh", 13.6288, 79.4192),
    ("Gurgaon", "Haryana", 28.4595, 77.0266),
    ("Shimla", "Himachal Pradesh", 31.1048, 77.1734),
    ("Gangtok", "Sikkim", 27.3389, 88.6065),
    ("Shillong", "Meghalaya", 25.5788, 91.8933),
    ("Itanagar", "Arunachal Pradesh", 27.0844, 93.6053),
    ("Kohima", "Nagaland", 25.6747, 94.1086),
    ("Port Blair", "Andaman and Nicobar", 11.6234, 92.7265),
]

def generate_flood_data_for_locations(num_locations=200):
    """Generate flood prediction data for Indian locations"""
    
    np.random.seed(42)
    random.seed(42)
    
    # Select 200 locations (repeat if needed)
    locations = []
    while len(locations) < num_locations:
        locations.extend(INDIAN_LOCATIONS)
    locations = locations[:num_locations]
    
    data = []
    
    for idx, (city, state, lat, lon) in enumerate(locations):
        # Generate realistic flood risk factors based on location characteristics
        
        # Coastal cities have higher coastal vulnerability
        is_coastal = state in ["Maharashtra", "Gujarat", "Tamil Nadu", "Kerala", 
                               "Andhra Pradesh", "Odisha", "West Bengal", "Karnataka"]
        
        # Monsoon-prone regions
        high_monsoon = state in ["Maharashtra", "Kerala", "Karnataka", "Goa", 
                                 "West Bengal", "Assam", "Meghalaya"]
        
        # Highly urbanized cities
        metro_cities = ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", 
                       "Kolkata", "Pune", "Ahmedabad"]
        
        # Generate features
        monsoon_intensity = np.random.randint(3, 10) if high_monsoon else np.random.randint(1, 7)
        topography_drainage = np.random.randint(2, 10)
        river_management = np.random.randint(2, 9)
        deforestation = np.random.randint(1, 9)
        urbanization = np.random.randint(6, 10) if city in metro_cities else np.random.randint(2, 8)
        climate_change = np.random.randint(4, 10)
        dams_quality = np.random.randint(2, 9)
        siltation = np.random.randint(2, 8)
        agricultural_practices = np.random.randint(2, 8)
        encroachments = np.random.randint(3, 9) if city in metro_cities else np.random.randint(1, 6)
        ineffective_disaster = np.random.randint(2, 9)
        drainage_systems = np.random.randint(3, 9) if city in metro_cities else np.random.randint(2, 7)
        coastal_vulnerability = np.random.randint(5, 10) if is_coastal else np.random.randint(1, 5)
        landslides = np.random.randint(1, 8)
        watersheds = np.random.randint(2, 9)
        deteriorating_infra = np.random.randint(3, 9)
        population_score = np.random.randint(5, 10) if city in metro_cities else np.random.randint(2, 7)
        wetland_loss = np.random.randint(2, 9)
        inadequate_planning = np.random.randint(3, 9)
        political_factors = np.random.randint(2, 9)
        
        # Calculate flood probability based on factors
        risk_factors = [
            monsoon_intensity * 0.15,
            (10 - topography_drainage) * 0.08,
            (10 - river_management) * 0.07,
            deforestation * 0.06,
            urbanization * 0.08,
            climate_change * 0.10,
            (10 - dams_quality) * 0.05,
            siltation * 0.04,
            agricultural_practices * 0.03,
            encroachments * 0.05,
            ineffective_disaster * 0.06,
            (10 - drainage_systems) * 0.08,
            coastal_vulnerability * 0.05,
            landslides * 0.03,
            (10 - watersheds) * 0.03,
            deteriorating_infra * 0.04,
            population_score * 0.05,
            wetland_loss * 0.04,
            inadequate_planning * 0.05,
            political_factors * 0.03
        ]
        
        flood_probability = sum(risk_factors) / 10
        flood_probability = min(max(flood_probability + np.random.normal(0, 0.05), 0.1), 0.95)
        
        data.append({
            'id': idx,
            'location': city,
            'state': state,
            'latitude': lat,
            'longitude': lon,
            'MonsoonIntensity': monsoon_intensity,
            'TopographyDrainage': topography_drainage,
            'RiverManagement': river_management,
            'Deforestation': deforestation,
            'Urbanization': urbanization,
            'ClimateChange': climate_change,
            'DamsQuality': dams_quality,
            'Siltation': siltation,
            'AgriculturalPractices': agricultural_practices,
            'Encroachments': encroachments,
            'IneffectiveDisasterPreparedness': ineffective_disaster,
            'DrainageSystems': drainage_systems,
            'CoastalVulnerability': coastal_vulnerability,
            'Landslides': landslides,
            'Watersheds': watersheds,
            'DeterioratingInfrastructure': deteriorating_infra,
            'PopulationScore': population_score,
            'WetlandLoss': wetland_loss,
            'InadequatePlanning': inadequate_planning,
            'PoliticalFactors': political_factors,
            'FloodProbability': round(flood_probability, 3)
        })
    
    return pd.DataFrame(data)

if __name__ == '__main__':
    print("Generating flood data for 200 Indian locations...")
    
    # Generate data
    df = generate_flood_data_for_locations(200)
    
    # Save to CSV
    output_path = '../data/india_flood_data_200_locations.csv'
    df.to_csv(output_path, index=False)
    
    print(f"Generated {len(df)} records")
    print(f"Saved to: {output_path}")
    
    # Display statistics
    print("\nDataset Statistics:")
    print(f"Total Locations: {len(df)}")
    print(f"States Covered: {df['state'].nunique()}")
    print(f"\nFlood Probability Distribution:")
    print(f"  Mean: {df['FloodProbability'].mean():.3f}")
    print(f"  Min: {df['FloodProbability'].min():.3f}")
    print(f"  Max: {df['FloodProbability'].max():.3f}")
    
    # Risk distribution
    df['risk_category'] = pd.cut(df['FloodProbability'], 
                                  bins=[0, 0.3, 0.5, 0.7, 1.0],
                                  labels=['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'])
    print(f"\nRisk Distribution:")
    print(df['risk_category'].value_counts().sort_index())
    
    # Top 10 high-risk locations
    print(f"\nTop 10 High-Risk Locations:")
    top_risk = df.nlargest(10, 'FloodProbability')[['location', 'state', 'FloodProbability', 'risk_category']]
    print(top_risk.to_string(index=False))
    
    print("\nData generation complete!")
