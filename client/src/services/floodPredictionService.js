import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

class FloodPredictionService {
  /**
   * Get all Indian locations with flood risk data
   */
  async getAllLocations() {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations`);
      return response.data;
    } catch (error) {
      console.error('Error fetching locations:', error);
      throw error;
    }
  }

  /**
   * Predict flood risk for a specific location
   * @param {string} locationName - Name of the Indian city
   */
  async predictLocation(locationName) {
    try {
      const response = await axios.post(`${API_BASE_URL}/predict/location`, {
        location: locationName
      });
      return response.data;
    } catch (error) {
      console.error('Error predicting location:', error);
      throw error;
    }
  }

  /**
   * Predict flood risk with custom parameters
   * @param {object} parameters - Flood risk factors
   */
  async predictCustom(parameters) {
    try {
      const response = await axios.post(`${API_BASE_URL}/predict/custom`, parameters);
      return response.data;
    } catch (error) {
      console.error('Error predicting custom:', error);
      throw error;
    }
  }

  /**
   * Get high-risk locations
   * @param {number} threshold - Minimum flood probability (0-1)
   */
  async getHighRiskLocations(threshold = 0.6) {
    try {
      const response = await axios.get(`${API_BASE_URL}/high-risk`, {
        params: { threshold }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching high-risk locations:', error);
      throw error;
    }
  }

  /**
   * Get overall statistics
   */
  async getStats() {
    try {
      const response = await axios.get(`${API_BASE_URL}/stats`);
      return response.data;
    } catch (error) {
      console.error('Error fetching stats:', error);
      throw error;
    }
  }

  /**
   * Check API health
   */
  async checkHealth() {
    try {
      const response = await axios.get('http://localhost:8000/health');
      return response.data;
    } catch (error) {
      console.error('Error checking health:', error);
      throw error;
    }
  }

  /**
   * Get risk color based on level
   */
  getRiskColor(riskLevel) {
    const colors = {
      'CRITICAL': 'red',
      'HIGH': 'orange',
      'MEDIUM': 'yellow',
      'LOW': 'green'
    };
    return colors[riskLevel] || 'gray';
  }

  /**
   * Get risk gradient based on level
   */
  getRiskGradient(riskLevel) {
    const gradients = {
      'CRITICAL': 'gradient-danger',
      'HIGH': 'gradient-warning',
      'MEDIUM': 'gradient-ocean',
      'LOW': 'gradient-success'
    };
    return gradients[riskLevel] || 'gradient-primary';
  }
}

export default new FloodPredictionService();
