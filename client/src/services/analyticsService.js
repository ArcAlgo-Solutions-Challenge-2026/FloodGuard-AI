import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

class AnalyticsService {
  /**
   * Get analytics data for charts
   */
  async getAnalyticsData() {
    try {
      const [stats, locations, highRisk] = await Promise.all([
        axios.get(`${API_BASE_URL}/stats`),
        axios.get(`${API_BASE_URL}/locations`),
        axios.get(`${API_BASE_URL}/high-risk?threshold=0.5`)
      ]);

      return {
        stats: stats.data.stats,
        locations: locations.data.locations,
        highRisk: highRisk.data.locations
      };
    } catch (error) {
      console.error('Error fetching analytics data:', error);
      throw error;
    }
  }

  /**
   * Get risk distribution by state
   */
  async getRiskByState() {
    try {
      const response = await axios.get(`${API_BASE_URL}/analytics/risk-by-state`);
      return response.data;
    } catch (error) {
      console.error('Error fetching risk by state:', error);
      throw error;
    }
  }

  /**
   * Get monthly trends (simulated for now)
   */
  getMonthlyTrends() {
    return {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      datasets: [
        {
          label: 'High Risk Locations',
          data: [45, 52, 48, 65, 78, 95, 120, 115, 98, 85, 72, 58],
          borderColor: 'rgb(239, 68, 68)',
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          tension: 0.4
        },
        {
          label: 'Medium Risk Locations',
          data: [25, 28, 32, 35, 38, 42, 45, 48, 42, 38, 32, 28],
          borderColor: 'rgb(251, 146, 60)',
          backgroundColor: 'rgba(251, 146, 60, 0.1)',
          tension: 0.4
        }
      ]
    };
  }

  /**
   * Get risk factor comparison
   */
  getRiskFactorComparison(locations) {
    const factors = {
      'Monsoon Intensity': 0,
      'Urbanization': 0,
      'Climate Change': 0,
      'Drainage Systems': 0,
      'Deforestation': 0
    };

    // This would come from actual data
    return {
      labels: Object.keys(factors),
      datasets: [{
        label: 'Average Score',
        data: [7.2, 6.8, 7.5, 5.4, 6.1],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(251, 146, 60, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(236, 72, 153, 0.8)'
        ]
      }]
    };
  }

  /**
   * Get top 10 high-risk cities
   */
  getTopRiskCities(locations) {
    const sorted = [...locations].sort((a, b) => b.FloodProbability - a.FloodProbability);
    const top10 = sorted.slice(0, 10);

    return {
      labels: top10.map(loc => loc.location),
      datasets: [{
        label: 'Flood Probability (%)',
        data: top10.map(loc => (loc.FloodProbability * 100).toFixed(1)),
        backgroundColor: top10.map(loc => {
          if (loc.FloodProbability >= 0.7) return 'rgba(239, 68, 68, 0.8)';
          if (loc.FloodProbability >= 0.5) return 'rgba(251, 146, 60, 0.8)';
          return 'rgba(234, 179, 8, 0.8)';
        })
      }]
    };
  }

  /**
   * Get state-wise distribution
   */
  getStateDistribution(locations) {
    const stateCounts = {};
    locations.forEach(loc => {
      stateCounts[loc.state] = (stateCounts[loc.state] || 0) + 1;
    });

    const sorted = Object.entries(stateCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);

    return {
      labels: sorted.map(([state]) => state),
      datasets: [{
        label: 'Number of Cities',
        data: sorted.map(([, count]) => count),
        backgroundColor: 'rgba(99, 102, 241, 0.8)'
      }]
    };
  }

  /**
   * Get risk level distribution (Pie chart)
   */
  getRiskDistribution(stats) {
    return {
      labels: ['Critical', 'High', 'Medium', 'Low'],
      datasets: [{
        data: [
          stats.risk_distribution.CRITICAL,
          stats.risk_distribution.HIGH,
          stats.risk_distribution.MEDIUM,
          stats.risk_distribution.LOW
        ],
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',
          'rgba(251, 146, 60, 0.8)',
          'rgba(234, 179, 8, 0.8)',
          'rgba(34, 197, 94, 0.8)'
        ],
        borderWidth: 2,
        borderColor: '#fff'
      }]
    };
  }

  /**
   * Get probability distribution (Histogram)
   */
  getProbabilityDistribution(locations) {
    const ranges = {
      '0-20%': 0,
      '20-40%': 0,
      '40-60%': 0,
      '60-80%': 0,
      '80-100%': 0
    };

    locations.forEach(loc => {
      const prob = loc.FloodProbability * 100;
      if (prob < 20) ranges['0-20%']++;
      else if (prob < 40) ranges['20-40%']++;
      else if (prob < 60) ranges['40-60%']++;
      else if (prob < 80) ranges['60-80%']++;
      else ranges['80-100%']++;
    });

    return {
      labels: Object.keys(ranges),
      datasets: [{
        label: 'Number of Locations',
        data: Object.values(ranges),
        backgroundColor: 'rgba(139, 92, 246, 0.8)'
      }]
    };
  }
}

export default new AnalyticsService();
