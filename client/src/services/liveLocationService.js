import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

class LiveLocationService {
  /**
   * Get user's current location using browser geolocation API
   */
  async getCurrentLocation() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by your browser'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp
          });
        },
        (error) => {
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 30000,
          maximumAge: 0
        }
      );
    });
  }

  /**
   * Find nearest Indian city to given coordinates
   */
  async findNearestCity(latitude, longitude) {
    try {
      const response = await axios.post(`${API_BASE_URL}/nearest-city`, {
        latitude,
        longitude
      });
      return response.data;
    } catch (error) {
      console.error('Error finding nearest city:', error);
      throw error;
    }
  }

  /**
   * Analyze flood risk for current location
   */
  async analyzeCurrentLocation() {
    try {
      // Get current location
      const location = await this.getCurrentLocation();
      
      // Find nearest city
      const nearestCity = await this.findNearestCity(
        location.latitude,
        location.longitude
      );

      if (!nearestCity.success) {
        throw new Error('Could not find nearest city');
      }

      // Get prediction for nearest city
      const prediction = await axios.post(`${API_BASE_URL}/predict/location`, {
        location: nearestCity.nearest_city
      });

      return {
        success: true,
        current_location: location,
        nearest_city: nearestCity,
        prediction: prediction.data,
        analysis_timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error analyzing current location:', error);
      throw error;
    }
  }

  /**
   * Generate report for current location
   */
  async generateLiveReport() {
    try {
      const analysis = await this.analyzeCurrentLocation();
      
      const response = await axios.post(`${API_BASE_URL}/generate-report`, {
        location_data: analysis.current_location,
        nearest_city: analysis.nearest_city,
        prediction: analysis.prediction,
        timestamp: analysis.analysis_timestamp
      });

      return response.data;
    } catch (error) {
      console.error('Error generating report:', error);
      throw error;
    }
  }

  /**
   * Get reverse geocoding (address from coordinates)
   */
  async reverseGeocode(latitude, longitude) {
    try {
      // Using OpenStreetMap Nominatim API (free)
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
      );
      return response.data;
    } catch (error) {
      console.error('Error reverse geocoding:', error);
      return null;
    }
  }

  /**
   * Calculate distance between two coordinates (Haversine formula)
   */
  calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in km
    const dLat = this.toRad(lat2 - lat1);
    const dLon = this.toRad(lon2 - lon1);
    
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(lat1)) * Math.cos(this.toRad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    
    return distance; // in kilometers
  }

  toRad(degrees) {
    return degrees * (Math.PI / 180);
  }

  /**
   * Watch location continuously
   */
  watchLocation(callback, errorCallback) {
    if (!navigator.geolocation) {
      errorCallback(new Error('Geolocation not supported'));
      return null;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        callback({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: position.timestamp
        });
      },
      errorCallback,
      {
        enableHighAccuracy: true,
        timeout: 30000,
        maximumAge: 0
      }
    );

    return watchId;
  }

  /**
   * Stop watching location
   */
  stopWatchingLocation(watchId) {
    if (watchId && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchId);
    }
  }
}

export default new LiveLocationService();
