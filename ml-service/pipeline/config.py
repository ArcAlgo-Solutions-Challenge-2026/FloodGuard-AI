"""
Pipeline Configuration
"""

# Data paths
DATA_DIR = '../data'
OUTPUT_DIR = 'outputs'
MODEL_DIR = 'models'

# Data processing
MISSING_VALUE_STRATEGY = 'mean'  # mean, median, forward, drop
OUTLIER_METHOD = 'clip'  # clip, remove
SCALING_METHOD = 'standard'  # standard, minmax

# Feature engineering
CREATE_INTERACTION_FEATURES = True
CREATE_POLYNOMIAL_FEATURES = True
POLYNOMIAL_DEGREE = 2
TOP_N_FEATURES = 15

# Model training
TARGET_COLUMN = 'FloodProbability'
TEST_SIZE = 0.2
RANDOM_STATE = 42

# Model hyperparameters
RANDOM_FOREST_PARAMS = {
    'n_estimators': 100,
    'max_depth': 10,
    'random_state': 42,
    'n_jobs': -1
}

GRADIENT_BOOSTING_PARAMS = {
    'n_estimators': 100,
    'max_depth': 5,
    'learning_rate': 0.1,
    'random_state': 42
}

# Evaluation
CROSS_VALIDATION_FOLDS = 5
CONFIDENCE_LEVEL = 0.95

# Feature columns
FLOOD_FEATURE_COLUMNS = [
    'MonsoonIntensity',
    'TopographyDrainage',
    'RiverManagement',
    'Deforestation',
    'Urbanization',
    'ClimateChange',
    'DamsQuality',
    'Siltation',
    'AgriculturalPractices',
    'Encroachments',
    'IneffectiveDisasterPreparedness',
    'DrainageSystems',
    'CoastalVulnerability',
    'Landslides',
    'Watersheds',
    'DeterioratingInfrastructure',
    'PopulationScore',
    'WetlandLoss',
    'InadequatePlanning',
    'PoliticalFactors'
]

# Risk thresholds
RISK_THRESHOLDS = {
    'LOW': (0.0, 0.3),
    'MEDIUM': (0.3, 0.5),
    'HIGH': (0.5, 0.7),
    'CRITICAL': (0.7, 1.0)
}
