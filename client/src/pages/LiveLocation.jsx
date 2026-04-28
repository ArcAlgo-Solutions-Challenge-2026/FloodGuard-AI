import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, AlertTriangle, Download, RefreshCw, Loader, CheckCircle, XCircle, FileText, Clock, Shield } from 'lucide-react';
import liveLocationService from '../services/liveLocationService';
import floodPredictionService from '../services/floodPredictionService';

export default function LiveLocation() {
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [nearestCity, setNearestCity] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [report, setReport] = useState(null);
  const [error, setError] = useState(null);
  const [locationPermission, setLocationPermission] = useState('prompt');

  useEffect(() => {
    checkLocationPermission();
  }, []);

  const checkLocationPermission = async () => {
    if (navigator.permissions) {
      try {
        const result = await navigator.permissions.query({ name: 'geolocation' });
        setLocationPermission(result.state);
        
        result.addEventListener('change', () => {
          setLocationPermission(result.state);
        });
      } catch (error) {
        console.error('Error checking permission:', error);
      }
    }
  };

  const analyzeCurrentLocation = async () => {
    try {
      setLoading(true);
      setAnalyzing(true);
      setError(null);

      // Get current location
      const location = await liveLocationService.getCurrentLocation();
      setCurrentLocation(location);

      // Find nearest city
      const nearest = await liveLocationService.findNearestCity(
        location.latitude,
        location.longitude
      );
      setNearestCity(nearest);

      // Get prediction
      if (nearest.success) {
        const pred = await floodPredictionService.predictLocation(nearest.nearest_city);
        setPrediction(pred);
      }

      setAnalyzing(false);
    } catch (error) {
      console.error('Error analyzing location:', error);
      setError(error.message || 'Failed to analyze location');
      setAnalyzing(false);
    } finally {
      setLoading(false);
    }
  };

  const generateReport = async () => {
    try {
      setLoading(true);
      setError(null);

      const reportData = await liveLocationService.generateLiveReport();
      
      if (reportData.success) {
        setReport(reportData.report);
      }
    } catch (error) {
      console.error('Error generating report:', error);
      setError('Failed to generate report');
    } finally {
      setLoading(false);
    }
  };

  const downloadReport = () => {
    if (!report) return;

    const reportText = `
FLOOD RISK ANALYSIS REPORT
${report.report_type}
Generated: ${new Date(report.generated_at).toLocaleString()}
Report ID: ${report.report_id}

═══════════════════════════════════════════════════════════

LOCATION INFORMATION
────────────────────────────────────────────────────────────
Your Coordinates: ${report.location_info.user_coordinates.latitude.toFixed(4)}, ${report.location_info.user_coordinates.longitude.toFixed(4)}
Nearest City: ${report.location_info.nearest_city}, ${report.location_info.state}
Distance to City: ${report.location_info.distance_to_city} km
City Coordinates: ${report.location_info.city_coordinates.latitude.toFixed(4)}, ${report.location_info.city_coordinates.longitude.toFixed(4)}

═══════════════════════════════════════════════════════════

RISK ASSESSMENT
────────────────────────────────────────────────────────────
Risk Level: ${report.risk_assessment.risk_level}
Flood Probability: ${(report.risk_assessment.flood_probability * 100).toFixed(1)}%
Confidence: ${report.risk_assessment.confidence}

═══════════════════════════════════════════════════════════

RISK FACTORS
────────────────────────────────────────────────────────────
${Object.entries(report.risk_factors).map(([key, value]) => 
  `${key.replace(/_/g, ' ').toUpperCase()}: ${value}/10`
).join('\n')}

═══════════════════════════════════════════════════════════

SUMMARY
────────────────────────────────────────────────────────────
${report.summary}

═══════════════════════════════════════════════════════════

IMMEDIATE ACTIONS
────────────────────────────────────────────────────────────
${report.recommendations.immediate_actions.map((action, i) => `${i + 1}. ${action}`).join('\n')}

PRECAUTIONS
────────────────────────────────────────────────────────────
${report.recommendations.precautions.map((precaution, i) => `${i + 1}. ${precaution}`).join('\n')}

═══════════════════════════════════════════════════════════

EMERGENCY CONTACTS
────────────────────────────────────────────────────────────
${report.recommendations.emergency_contacts.map(contact => 
  `${contact.name}: ${contact.number}`
).join('\n')}

═══════════════════════════════════════════════════════════

NEARBY CITIES
────────────────────────────────────────────────────────────
${report.nearby_cities.map((city, i) => 
  `${i + 1}. ${city.location}, ${city.state} - ${city.distance.toFixed(2)} km away`
).join('\n')}

═══════════════════════════════════════════════════════════

This report is generated by FloodGuard AI using machine learning
models trained on 200 Indian locations with 35 risk factors.

For emergency assistance, contact local authorities immediately.

Report generated at: ${new Date().toLocaleString()}
    `.trim();

    const blob = new Blob([reportText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FloodRisk_Report_${report.report_id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-gray-900 text-4xl font-bold mb-2">Live Location Analysis</h1>
          <p className="text-gray-600 text-sm font-medium">
            Real-time flood risk assessment based on your current location
          </p>
        </motion.div>

        {/* Main Action Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-8 border border-gray-200 card-shadow-lg mb-6"
        >
          <div className="text-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block gradient-ocean p-6 rounded-full mb-4"
            >
              <Navigation className="w-12 h-12 text-white" />
            </motion.div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Analyze Your Current Location
            </h2>
            <p className="text-gray-600 mb-6">
              Get instant flood risk assessment and safety recommendations
            </p>

            {locationPermission === 'denied' && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                <p className="text-red-800 text-sm">
                  Location access denied. Please enable location permissions in your browser settings.
                </p>
              </div>
            )}

            <div className="flex justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={analyzeCurrentLocation}
                disabled={loading || locationPermission === 'denied'}
                className="gradient-ocean text-white px-8 py-3 rounded-xl font-semibold shadow-lg flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {analyzing ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <MapPin className="w-5 h-5" />
                    <span>Analyze Now</span>
                  </>
                )}
              </motion.button>

              {prediction && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={generateReport}
                  disabled={loading}
                  className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg flex items-center space-x-2 disabled:opacity-50"
                >
                  <FileText className="w-5 h-5" />
                  <span>Generate Report</span>
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-center space-x-3"
            >
              <XCircle className="w-5 h-5 text-red-600" />
              <p className="text-red-800">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Current Location Info */}
        <AnimatePresence>
          {currentLocation && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6"
            >
              {/* Your Location */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 card-shadow">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="gradient-primary p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Your Location</h3>
                    <p className="text-sm text-gray-600">Current GPS coordinates</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Latitude:</span>
                    <span className="font-mono font-bold text-gray-900">
                      {currentLocation.latitude.toFixed(6)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Longitude:</span>
                    <span className="font-mono font-bold text-gray-900">
                      {currentLocation.longitude.toFixed(6)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Accuracy:</span>
                    <span className="font-bold text-gray-900">
                      ±{Math.round(currentLocation.accuracy)}m
                    </span>
                  </div>
                </div>
              </div>

              {/* Nearest City */}
              {nearestCity && nearestCity.success && (
                <div className="bg-white rounded-xl p-6 border border-gray-200 card-shadow">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="gradient-success p-3 rounded-lg">
                      <Navigation className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">Nearest City</h3>
                      <p className="text-sm text-gray-600">Closest monitored location</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">City:</span>
                      <span className="font-bold text-gray-900">{nearestCity.nearest_city}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">State:</span>
                      <span className="font-bold text-gray-900">{nearestCity.nearest_state}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Distance:</span>
                      <span className="font-bold text-gray-900">{nearestCity.distance_km} km</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Risk Level:</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${getRiskColor(nearestCity.risk_level)}`}>
                        {nearestCity.risk_level}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Prediction Results */}
        <AnimatePresence>
          {prediction && prediction.success && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="bg-white rounded-xl p-6 border border-gray-200 card-shadow-lg mb-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="gradient-warning p-3 rounded-lg">
                    <AlertTriangle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Risk Assessment</h3>
                    <p className="text-sm text-gray-600">AI-powered flood risk analysis</p>
                  </div>
                </div>
                <div className={`px-6 py-3 rounded-xl border-2 ${getRiskColor(prediction.risk_level)}`}>
                  <span className="text-2xl font-bold">{prediction.risk_level}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-600 text-sm mb-1">Flood Probability</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {(prediction.flood_probability * 100).toFixed(1)}%
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
                    <div
                      className={`h-3 rounded-full ${
                        prediction.risk_level === 'CRITICAL' ? 'bg-red-500' :
                        prediction.risk_level === 'HIGH' ? 'bg-orange-500' :
                        prediction.risk_level === 'MEDIUM' ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`}
                      style={{ width: `${prediction.flood_probability * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-600 text-sm mb-1">Location</p>
                  <p className="text-xl font-bold text-gray-900">{prediction.location}</p>
                  <p className="text-gray-600">{prediction.state}</p>
                </div>
              </div>

              <h4 className="font-bold text-gray-900 mb-3">Risk Factors</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {Object.entries(prediction.factors).map(([key, value]) => (
                  <div key={key} className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-gray-600 text-xs capitalize mb-1">
                      {key.replace(/_/g, ' ')}
                    </p>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-indigo-600 h-2 rounded-full"
                          style={{ width: `${(value / 10) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-bold text-gray-900">{value}/10</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Generated Report */}
        <AnimatePresence>
          {report && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="bg-white rounded-xl p-6 border border-gray-200 card-shadow-lg"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="gradient-royal p-3 rounded-lg">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Comprehensive Report</h3>
                    <p className="text-sm text-gray-600">Report ID: {report.report_id}</p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={downloadReport}
                  className="gradient-success text-white px-6 py-2 rounded-lg font-semibold flex items-center space-x-2"
                >
                  <Download className="w-5 h-5" />
                  <span>Download Report</span>
                </motion.button>
              </div>

              {/* Summary */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h4 className="font-bold text-gray-900 mb-2">Executive Summary</h4>
                <p className="text-gray-700 whitespace-pre-line">{report.summary}</p>
              </div>

              {/* Recommendations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-3 flex items-center space-x-2">
                    <Shield className="w-5 h-5 text-red-600" />
                    <span>Immediate Actions</span>
                  </h4>
                  <ul className="space-y-2">
                    {report.recommendations.immediate_actions.map((action, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-3 flex items-center space-x-2">
                    <AlertTriangle className="w-5 h-5 text-orange-600" />
                    <span>Precautions</span>
                  </h4>
                  <ul className="space-y-2">
                    {report.recommendations.precautions.map((precaution, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{precaution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Emergency Contacts */}
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h4 className="font-bold text-red-900 mb-3">Emergency Contacts</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {report.recommendations.emergency_contacts.map((contact, i) => (
                    <div key={i} className="flex justify-between items-center bg-white rounded p-3">
                      <span className="text-gray-700 font-medium">{contact.name}</span>
                      <span className="text-red-600 font-bold">{contact.number}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
