import pandas as pd
import numpy as np
from pathlib import Path
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class DataIngestion:
    """Load and merge multiple data sources"""
    
    def __init__(self, data_dir='../data'):
        self.data_dir = Path(data_dir)
        self.flood_data = None
        self.weather_data = None
        self.population_data = None
        
    def load_flood_data(self):
        """Load flood probability dataset"""
        try:
            flood_path = self.data_dir / 'flood.csv'
            train_path = self.data_dir / 'train.csv'
            
            if train_path.exists():
                self.flood_data = pd.read_csv(train_path)
                logger.info(f"Loaded train.csv: {len(self.flood_data)} records")
            elif flood_path.exists():
                self.flood_data = pd.read_csv(flood_path)
                logger.info(f"Loaded flood.csv: {len(self.flood_data)} records")
            
            return self.flood_data
        except Exception as e:
            logger.error(f"Error loading flood data: {e}")
            return None
    
    def load_weather_data(self):
        """Load weather dataset"""
        try:
            weather_path = self.data_dir / 'Project 1 - Weather Dataset.csv'
            if weather_path.exists():
                self.weather_data = pd.read_csv(weather_path)
                logger.info(f"Loaded weather data: {len(self.weather_data)} records")
            return self.weather_data
        except Exception as e:
            logger.error(f"Error loading weather data: {e}")
            return None
    
    def load_population_data(self):
        """Load population dataset"""
        try:
            pop_path = self.data_dir / 'world_population.csv'
            if pop_path.exists():
                self.population_data = pd.read_csv(pop_path)
                logger.info(f"Loaded population data: {len(self.population_data)} records")
            return self.population_data
        except Exception as e:
            logger.error(f"Error loading population data: {e}")
            return None
    
    def load_all(self):
        """Load all datasets"""
        self.load_flood_data()
        self.load_weather_data()
        self.load_population_data()
        return {
            'flood': self.flood_data,
            'weather': self.weather_data,
            'population': self.population_data
        }
