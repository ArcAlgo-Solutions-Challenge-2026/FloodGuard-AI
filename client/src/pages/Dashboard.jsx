import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import RiskCard from '../components/RiskCard'
import FloodMap from '../components/FloodMap'
import RainfallChart from '../components/RainfallChart'
import AlertPanel from '../components/AlertPanel'
import { MapPin, Activity, CloudRain, Waves, TrendingUp, Users } from 'lucide-react'
import CountUp from 'react-countup'
import floodPredictionService from '../services/floodPredictionService'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [highRiskLocations, setHighRiskLocations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      const [statsData, highRiskData] = await Promise.all([
        floodPredictionService.getStats(),
        floodPredictionService.getHighRiskLocations(0.6)
      ])

      if (statsData.success) {
        setStats(statsData.stats)
      }

      if (highRiskData.success) {
        setHighRiskLocations(highRiskData.locations.slice(0, 10))
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  // Convert high-risk locations to map format
  const mapLocations = highRiskLocations.slice(0, 5).map(loc => ({
    lat: loc.latitude,
    lng: loc.longitude,
    name: loc.location,
    risk: loc.risk_level,
    rainfall: Math.round(loc.FloodProbability * 100),
    radius: loc.risk_level === 'CRITICAL' ? 3000 : loc.risk_level === 'HIGH' ? 2500 : 2000
  }))

  // Convert to risk cards
  const riskData = highRiskLocations.slice(0, 3).map(loc => ({
    level: loc.risk_level,
    location: `${loc.location}, ${loc.state}`,
    rainfall: Math.round(loc.FloodProbability * 100),
    lastUpdate: '5 min ago'
  }))

  const [chartData] = useState([
    { day: 'Mon', rainfall: 25 },
    { day: 'Tue', rainfall: 45 },
    { day: 'Wed', rainfall: 85 },
    { day: 'Thu', rainfall: 65 },
    { day: 'Fri', rainfall: 40 },
    { day: 'Sat', rainfall: 30 },
    { day: 'Sun', rainfall: 20 }
  ])

  const [alerts] = useState([
    { type: 'HIGH', title: 'Severe Flood Warning', message: 'Heavy rainfall expected. Avoid low-lying areas.', time: '2 min ago' },
    { type: 'MEDIUM', title: 'Moderate Risk Alert', message: 'Rainfall increasing. Stay updated.', time: '8 min ago' }
  ])

  const dashboardStats = stats ? [
    { icon: MapPin, label: 'Monitored Areas', value: stats.total_locations, gradient: 'gradient-ocean' },
    { icon: Activity, label: 'Critical Alerts', value: stats.risk_distribution.CRITICAL, gradient: 'gradient-danger' },
    { icon: CloudRain, label: 'High Risk', value: stats.risk_distribution.HIGH, gradient: 'gradient-warning' },
    { icon: Waves, label: 'Avg Risk', value: Math.round(stats.avg_flood_probability * 100), suffix: '%', gradient: 'gradient-primary' },
    { icon: TrendingUp, label: 'States Covered', value: stats.states_covered, gradient: 'gradient-success' },
    { icon: Users, label: 'Medium Risk', value: stats.risk_distribution.MEDIUM, gradient: 'gradient-royal' }
  ] : []

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-gray-900 text-4xl font-bold mb-2 tracking-tight">
            Flood Monitoring Dashboard
          </h1>
          <p className="text-gray-600 text-sm font-medium">Real-time flood risk analysis powered by AI</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8"
        >
          {dashboardStats.map((stat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-2xl p-5 border border-gray-200 card-shadow-lg cursor-pointer group overflow-hidden relative"
            >
              {/* Animated background */}
              <motion.div 
                className={`absolute inset-0 ${stat.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              />
              
              <div className="relative z-10">
                <motion.div 
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`${stat.gradient} p-2.5 rounded-xl shadow-lg mb-3 inline-block`}
                >
                  <stat.icon className="w-5 h-5 text-white" />
                </motion.div>
                <p className="text-gray-600 text-xs font-medium mb-1">{stat.label}</p>
                <p className="text-gray-900 text-2xl font-bold">
                  <CountUp 
                    end={stat.value} 
                    duration={2} 
                    decimals={stat.suffix === 'm' ? 1 : 0}
                    suffix={stat.suffix || ''}
                  />
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Risk Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {riskData.map((data, idx) => (
            <RiskCard key={idx} {...data} index={idx} />
          ))}
        </div>

        {/* Map and Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg"
            >
              <div className="mb-4">
                <motion.h3 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-gray-900 text-xl font-bold"
                >
                  Live Flood Risk Map
                </motion.h3>
                <p className="text-gray-600 text-sm mt-1">Interactive visualization of risk zones</p>
              </div>
              <FloodMap locations={mapLocations} />
            </motion.div>
          </div>
          <div>
            <AlertPanel alerts={alerts} />
          </div>
        </div>

        {/* Chart */}
        <div className="mb-8">
          <RainfallChart data={chartData} />
        </div>

        {/* Footer Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-gray-600 text-sm mb-2">Last Updated</p>
              <p className="text-gray-900 text-lg font-bold">2 min ago</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-2">System Status</p>
              <div className="flex items-center justify-center space-x-2">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 bg-emerald-500 rounded-full shadow-lg shadow-emerald-400/50"
                />
                <p className="text-gray-900 text-lg font-bold">Online</p>
              </div>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-2">Data Sources</p>
              <p className="text-gray-900 text-lg font-bold">5 Active</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-2">Accuracy</p>
              <p className="text-gray-900 text-lg font-bold">94.5%</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
