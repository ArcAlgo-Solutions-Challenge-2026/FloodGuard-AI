import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Search, Filter, TrendingUp, AlertTriangle, Info } from 'lucide-react';
import floodPredictionService from '../services/floodPredictionService';

export default function IndiaLocations() {
  const [locations, setLocations] = useState([]);
  const [filteredLocations, setFilteredLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRisk, setFilterRisk] = useState('ALL');
  const [stats, setStats] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterLocations();
  }, [searchTerm, filterRisk, locations]);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load locations and stats
      const [locationsData, statsData] = await Promise.all([
        floodPredictionService.getAllLocations(),
        floodPredictionService.getStats()
      ]);

      if (locationsData.success) {
        setLocations(locationsData.locations);
        setFilteredLocations(locationsData.locations);
      }

      if (statsData.success) {
        setStats(statsData.stats);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterLocations = () => {
    let filtered = locations;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(loc =>
        loc.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        loc.state.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Risk filter
    if (filterRisk !== 'ALL') {
      filtered = filtered.filter(loc => loc.risk_level === filterRisk);
    }

    setFilteredLocations(filtered);
  };

  const handleLocationClick = async (locationName) => {
    try {
      const result = await floodPredictionService.predictLocation(locationName);
      if (result.success) {
        setSelectedLocation(result);
      }
    } catch (error) {
      console.error('Error predicting location:', error);
    }
  };

  const getRiskColor = (level) => {
    const colors = {
      'CRITICAL': 'bg-red-100 text-red-800 border-red-300',
      'HIGH': 'bg-orange-100 text-orange-800 border-orange-300',
      'MEDIUM': 'bg-yellow-100 text-yellow-800 border-yellow-300',
      'LOW': 'bg-green-100 text-green-800 border-green-300'
    };
    return colors[level] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const getRiskIcon = (level) => {
    if (level === 'CRITICAL' || level === 'HIGH') {
      return <AlertTriangle className="w-4 h-4" />;
    }
    return <Info className="w-4 h-4" />;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading Indian locations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-gray-900 text-4xl font-bold mb-2">India Flood Risk Monitor</h1>
          <p className="text-gray-600 text-sm font-medium">
            AI-powered flood predictions for 200 Indian cities
          </p>
        </motion.div>

        {/* Stats Cards */}
        {stats && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8"
          >
            <div className="bg-white rounded-xl p-4 border border-gray-200 card-shadow">
              <p className="text-gray-600 text-xs mb-1">Total Locations</p>
              <p className="text-gray-900 text-2xl font-bold">{stats.total_locations}</p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-gray-200 card-shadow">
              <p className="text-gray-600 text-xs mb-1">States Covered</p>
              <p className="text-gray-900 text-2xl font-bold">{stats.states_covered}</p>
            </div>
            <div className="bg-red-50 rounded-xl p-4 border border-red-200 card-shadow">
              <p className="text-red-600 text-xs mb-1">Critical Risk</p>
              <p className="text-red-900 text-2xl font-bold">{stats.risk_distribution.CRITICAL}</p>
            </div>
            <div className="bg-orange-50 rounded-xl p-4 border border-orange-200 card-shadow">
              <p className="text-orange-600 text-xs mb-1">High Risk</p>
              <p className="text-orange-900 text-2xl font-bold">{stats.risk_distribution.HIGH}</p>
            </div>
            <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-200 card-shadow">
              <p className="text-yellow-600 text-xs mb-1">Medium Risk</p>
              <p className="text-yellow-900 text-2xl font-bold">{stats.risk_distribution.MEDIUM}</p>
            </div>
          </motion.div>
        )}

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-xl p-4 border border-gray-200 card-shadow mb-6"
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by city or state..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            {/* Filter */}
            <div className="flex gap-2">
              {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map((risk) => (
                <button
                  key={risk}
                  onClick={() => setFilterRisk(risk)}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                    filterRisk === risk
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {risk}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 text-sm text-gray-600">
            Showing {filteredLocations.length} of {locations.length} locations
          </div>
        </motion.div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredLocations.map((location, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.02 }}
              whileHover={{ scale: 1.02, y: -5 }}
              onClick={() => handleLocationClick(location.location)}
              className="bg-white rounded-xl p-5 border border-gray-200 card-shadow cursor-pointer hover:border-indigo-300 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-indigo-600" />
                  <div>
                    <h3 className="text-gray-900 font-bold text-lg">{location.location}</h3>
                    <p className="text-gray-600 text-sm">{location.state}</p>
                  </div>
                </div>
                <div className={`flex items-center space-x-1 px-3 py-1 rounded-full border ${getRiskColor(location.risk_level)}`}>
                  {getRiskIcon(location.risk_level)}
                  <span className="text-xs font-bold">{location.risk_level}</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-sm">Flood Probability</span>
                  <span className="text-gray-900 font-bold">
                    {(location.FloodProbability * 100).toFixed(1)}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      location.risk_level === 'CRITICAL' ? 'bg-red-500' :
                      location.risk_level === 'HIGH' ? 'bg-orange-500' :
                      location.risk_level === 'MEDIUM' ? 'bg-yellow-500' :
                      'bg-green-500'
                    }`}
                    style={{ width: `${location.FloodProbability * 100}%` }}
                  ></div>
                </div>

                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>Lat: {location.latitude.toFixed(2)}</span>
                  <span>Lng: {location.longitude.toFixed(2)}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Selected Location Modal */}
        {selectedLocation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedLocation(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedLocation.location}</h2>
                  <p className="text-gray-600">{selectedLocation.state}</p>
                </div>
                <button
                  onClick={() => setSelectedLocation(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className={`p-4 rounded-xl border-2 mb-4 ${getRiskColor(selectedLocation.risk_level)}`}>
                <div className="flex items-center justify-between">
                  <span className="font-bold">Risk Level: {selectedLocation.risk_level}</span>
                  <span className="text-2xl font-bold">
                    {(selectedLocation.flood_probability * 100).toFixed(1)}%
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-gray-600 text-sm">Latitude</p>
                  <p className="text-gray-900 font-bold">{selectedLocation.latitude.toFixed(4)}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-gray-600 text-sm">Longitude</p>
                  <p className="text-gray-900 font-bold">{selectedLocation.longitude.toFixed(4)}</p>
                </div>
              </div>

              <h3 className="font-bold text-gray-900 mb-3">Risk Factors</h3>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(selectedLocation.factors).map(([key, value]) => (
                  <div key={key} className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-gray-600 text-xs capitalize">
                      {key.replace(/_/g, ' ')}
                    </p>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-indigo-600 h-2 rounded-full"
                          style={{ width: `${(value / 10) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-gray-900 font-bold text-sm">{value}/10</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
