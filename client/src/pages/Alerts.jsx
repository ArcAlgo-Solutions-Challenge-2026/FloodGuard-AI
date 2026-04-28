import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, Bell, CheckCircle, XCircle, Clock, MapPin, Droplets, Wind, ThermometerSun, Filter, Search, Download, AlertCircle, Info } from 'lucide-react'
import { format } from 'date-fns'

export default function Alerts() {
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedAlert, setSelectedAlert] = useState(null)

  const alerts = [
    {
      id: 1,
      type: 'CRITICAL',
      title: 'Severe Flood Warning - South Delhi',
      message: 'Heavy rainfall expected in the next 2 hours. Water level rising rapidly. Immediate evacuation recommended for low-lying areas.',
      location: 'South Delhi',
      coordinates: { lat: 28.5355, lng: 77.3910 },
      timestamp: new Date(Date.now() - 5 * 60000),
      status: 'active',
      rainfall: 95,
      waterLevel: 4.2,
      affectedPopulation: 15000,
      severity: 'high'
    },
    {
      id: 2,
      type: 'HIGH',
      title: 'Flash Flood Alert - North Delhi',
      message: 'Moderate to heavy rainfall detected. Water accumulation in multiple areas. Avoid travel if possible.',
      location: 'North Delhi',
      coordinates: { lat: 28.7041, lng: 77.1025 },
      timestamp: new Date(Date.now() - 15 * 60000),
      status: 'active',
      rainfall: 72,
      waterLevel: 3.5,
      affectedPopulation: 8500,
      severity: 'high'
    },
    {
      id: 3,
      type: 'MEDIUM',
      title: 'Moderate Risk - East Delhi',
      message: 'Rainfall intensity increasing. Monitor conditions closely. Stay alert for further updates.',
      location: 'East Delhi',
      coordinates: { lat: 28.6692, lng: 77.4538 },
      timestamp: new Date(Date.now() - 30 * 60000),
      status: 'active',
      rainfall: 48,
      waterLevel: 2.8,
      affectedPopulation: 5200,
      severity: 'medium'
    },
    {
      id: 4,
      type: 'LOW',
      title: 'Weather Advisory - West Delhi',
      message: 'Light to moderate rainfall expected. No immediate threat. Continue normal activities with caution.',
      location: 'West Delhi',
      coordinates: { lat: 28.6517, lng: 77.0880 },
      timestamp: new Date(Date.now() - 45 * 60000),
      status: 'active',
      rainfall: 25,
      waterLevel: 1.5,
      affectedPopulation: 2100,
      severity: 'low'
    },
    {
      id: 5,
      type: 'HIGH',
      title: 'Flood Warning Cleared - Central Delhi',
      message: 'Water levels have receded. Situation under control. Normal activities can resume.',
      location: 'Central Delhi',
      coordinates: { lat: 28.6139, lng: 77.2090 },
      timestamp: new Date(Date.now() - 2 * 60 * 60000),
      status: 'resolved',
      rainfall: 15,
      waterLevel: 1.2,
      affectedPopulation: 0,
      severity: 'low'
    },
    {
      id: 6,
      type: 'MEDIUM',
      title: 'Drainage System Alert - Dwarka',
      message: 'Drainage system operating at capacity. Minor waterlogging reported in some areas.',
      location: 'Dwarka',
      coordinates: { lat: 28.5921, lng: 77.0460 },
      timestamp: new Date(Date.now() - 60 * 60000),
      status: 'monitoring',
      rainfall: 38,
      waterLevel: 2.1,
      affectedPopulation: 3500,
      severity: 'medium'
    }
  ]

  const stats = [
    { label: 'Active Alerts', value: alerts.filter(a => a.status === 'active').length, icon: Bell, color: 'text-red-600', bg: 'bg-red-100' },
    { label: 'Monitoring', value: alerts.filter(a => a.status === 'monitoring').length, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-100' },
    { label: 'Resolved Today', value: alerts.filter(a => a.status === 'resolved').length, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'People Affected', value: alerts.filter(a => a.status === 'active').reduce((sum, a) => sum + a.affectedPopulation, 0).toLocaleString(), icon: MapPin, color: 'text-blue-600', bg: 'bg-blue-100' }
  ]

  const filterOptions = [
    { value: 'all', label: 'All Alerts', count: alerts.length },
    { value: 'active', label: 'Active', count: alerts.filter(a => a.status === 'active').length },
    { value: 'monitoring', label: 'Monitoring', count: alerts.filter(a => a.status === 'monitoring').length },
    { value: 'resolved', label: 'Resolved', count: alerts.filter(a => a.status === 'resolved').length }
  ]

  const filteredAlerts = alerts.filter(alert => {
    const matchesFilter = selectedFilter === 'all' || alert.status === selectedFilter
    const matchesSearch = alert.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         alert.location.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const getAlertIcon = (type) => {
    switch(type) {
      case 'CRITICAL': return AlertTriangle
      case 'HIGH': return AlertCircle
      case 'MEDIUM': return Info
      case 'LOW': return Bell
      default: return Bell
    }
  }

  const getAlertColor = (type) => {
    switch(type) {
      case 'CRITICAL': return 'from-red-500 to-rose-600'
      case 'HIGH': return 'from-orange-500 to-amber-600'
      case 'MEDIUM': return 'from-yellow-500 to-orange-500'
      case 'LOW': return 'from-blue-500 to-cyan-600'
      default: return 'from-gray-500 to-gray-600'
    }
  }

  const getStatusBadge = (status) => {
    switch(status) {
      case 'active':
        return <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700 flex items-center space-x-1">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          <span>Active</span>
        </span>
      case 'monitoring':
        return <span className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-700 flex items-center space-x-1">
          <Clock className="w-3 h-3" />
          <span>Monitoring</span>
        </span>
      case 'resolved':
        return <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 flex items-center space-x-1">
          <CheckCircle className="w-3 h-3" />
          <span>Resolved</span>
        </span>
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-center justify-between"
        >
          <div>
            <h1 className="text-gray-900 text-4xl font-bold mb-2 tracking-tight flex items-center space-x-3">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Bell className="w-10 h-10 text-red-500" />
              </motion.div>
              <span>Alerts & Notifications</span>
            </h1>
            <p className="text-gray-600 text-sm font-medium">Real-time flood alerts and emergency notifications</p>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="gradient-ocean text-white px-4 py-2 rounded-xl text-sm font-medium shadow-lg flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </motion.button>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.bg} p-3 rounded-xl`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
              <p className="text-gray-600 text-sm font-medium mb-1">{stat.label}</p>
              <p className="text-gray-900 text-3xl font-bold">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg mb-6"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            {/* Filter Buttons */}
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <div className="flex space-x-2">
                {filterOptions.map((option) => (
                  <motion.button
                    key={option.value}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedFilter(option.value)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      selectedFilter === option.value
                        ? 'gradient-ocean text-white shadow-lg'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {option.label} ({option.count})
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search alerts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-64"
              />
            </div>
          </div>
        </motion.div>

        {/* Alerts List */}
        <div className="space-y-4">
          <AnimatePresence>
            {filteredAlerts.map((alert, idx) => {
              const AlertIcon = getAlertIcon(alert.type)
              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ scale: 1.01 }}
                  onClick={() => setSelectedAlert(alert)}
                  className="bg-white rounded-2xl border border-gray-200 card-shadow-lg overflow-hidden cursor-pointer group"
                >
                  <div className="flex">
                    {/* Color Bar */}
                    <div className={`w-2 bg-gradient-to-b ${getAlertColor(alert.type)}`} />
                    
                    {/* Content */}
                    <div className="flex-1 p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start space-x-4">
                          {/* Icon */}
                          <motion.div
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.5 }}
                            className={`bg-gradient-to-br ${getAlertColor(alert.type)} p-3 rounded-xl shadow-lg`}
                          >
                            <AlertIcon className="w-6 h-6 text-white" />
                          </motion.div>
                          
                          {/* Title and Message */}
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="text-gray-900 text-lg font-bold group-hover:text-blue-600 transition">
                                {alert.title}
                              </h3>
                              {getStatusBadge(alert.status)}
                            </div>
                            <p className="text-gray-600 text-sm mb-3">{alert.message}</p>
                            
                            {/* Metadata */}
                            <div className="flex flex-wrap items-center gap-4 text-sm">
                              <div className="flex items-center space-x-1 text-gray-500">
                                <MapPin className="w-4 h-4" />
                                <span>{alert.location}</span>
                              </div>
                              <div className="flex items-center space-x-1 text-gray-500">
                                <Clock className="w-4 h-4" />
                                <span>{format(alert.timestamp, 'MMM dd, HH:mm')}</span>
                              </div>
                              <div className="flex items-center space-x-1 text-gray-500">
                                <Droplets className="w-4 h-4" />
                                <span>{alert.rainfall}mm rainfall</span>
                              </div>
                              <div className="flex items-center space-x-1 text-gray-500">
                                <Wind className="w-4 h-4" />
                                <span>{alert.waterLevel}m water level</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Alert Type Badge */}
                        <span className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${getAlertColor(alert.type)}`}>
                          {alert.type}
                        </span>
                      </div>
                      
                      {/* Progress Bar for Active Alerts */}
                      {alert.status === 'active' && (
                        <div className="mt-4">
                          <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                            <span>Affected Population</span>
                            <span className="font-semibold">{alert.affectedPopulation.toLocaleString()} people</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${(alert.affectedPopulation / 15000) * 100}%` }}
                              transition={{ duration: 1, delay: idx * 0.1 }}
                              className={`h-full bg-gradient-to-r ${getAlertColor(alert.type)} rounded-full`}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        {/* No Results */}
        {filteredAlerts.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-12 border border-gray-200 card-shadow-lg text-center"
          >
            <Bell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Alerts Found</h3>
            <p className="text-gray-600">No alerts match your current filters</p>
          </motion.div>
        )}

        {/* Alert Detail Modal */}
        <AnimatePresence>
          {selectedAlert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAlert(null)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 50 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto card-shadow-lg"
              >
                {/* Modal Header */}
                <div className={`bg-gradient-to-r ${getAlertColor(selectedAlert.type)} p-6 text-white`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      {(() => {
                        const Icon = getAlertIcon(selectedAlert.type)
                        return <Icon className="w-8 h-8" />
                      })()}
                      <div>
                        <h2 className="text-2xl font-bold">{selectedAlert.title}</h2>
                        <p className="text-white/80 text-sm mt-1">{format(selectedAlert.timestamp, 'MMMM dd, yyyy HH:mm')}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedAlert(null)}
                      className="text-white hover:bg-white/20 p-2 rounded-lg transition"
                    >
                      <XCircle className="w-6 h-6" />
                    </button>
                  </div>
                </div>

                {/* Modal Content */}
                <div className="p-6">
                  <div className="mb-6">
                    <h3 className="text-gray-900 font-bold mb-2">Alert Details</h3>
                    <p className="text-gray-700">{selectedAlert.message}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="flex items-center space-x-2 text-gray-600 mb-2">
                        <MapPin className="w-5 h-5" />
                        <span className="text-sm font-medium">Location</span>
                      </div>
                      <p className="text-gray-900 font-bold">{selectedAlert.location}</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="flex items-center space-x-2 text-gray-600 mb-2">
                        <Droplets className="w-5 h-5" />
                        <span className="text-sm font-medium">Rainfall</span>
                      </div>
                      <p className="text-gray-900 font-bold">{selectedAlert.rainfall}mm</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="flex items-center space-x-2 text-gray-600 mb-2">
                        <Wind className="w-5 h-5" />
                        <span className="text-sm font-medium">Water Level</span>
                      </div>
                      <p className="text-gray-900 font-bold">{selectedAlert.waterLevel}m</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="flex items-center space-x-2 text-gray-600 mb-2">
                        <AlertTriangle className="w-5 h-5" />
                        <span className="text-sm font-medium">Affected</span>
                      </div>
                      <p className="text-gray-900 font-bold">{selectedAlert.affectedPopulation.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 gradient-ocean text-white py-3 rounded-xl font-semibold"
                    >
                      View on Map
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition"
                    >
                      Share Alert
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
