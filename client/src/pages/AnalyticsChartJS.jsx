import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  RadialLinearScale
} from 'chart.js'
import { Line, Bar, Pie, Doughnut, Radar, PolarArea } from 'react-chartjs-2'
import { TrendingUp, TrendingDown, Activity, AlertTriangle, Download, RefreshCw, BarChart3, PieChart as PieChartIcon, LineChart as LineChartIcon } from 'lucide-react'
import CountUp from 'react-countup'
import analyticsService from '../services/analyticsService'
import floodPredictionService from '../services/floodPredictionService'

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  RadialLinearScale
)

export default function Analytics() {
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState(null)
  const [locations, setLocations] = useState([])
  const [timeRange, setTimeRange] = useState('year')

  useEffect(() => {
    loadAnalyticsData()
  }, [])

  const loadAnalyticsData = async () => {
    try {
      setLoading(true)
      const [statsData, locationsData] = await Promise.all([
        floodPredictionService.getStats(),
        floodPredictionService.getAllLocations()
      ])

      if (statsData.success) {
        setStats(statsData.stats)
      }

      if (locationsData.success) {
        setLocations(locationsData.locations)
      }
    } catch (error) {
      console.error('Error loading analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  // Chart.js options
  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 15,
          font: {
            size: 12,
            family: "'Inter', sans-serif"
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleFont: {
          size: 14
        },
        bodyFont: {
          size: 13
        },
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1
      }
    }
  }

  // Risk Distribution (Pie Chart)
  const riskDistributionData = stats ? {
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
      borderColor: [
        'rgb(239, 68, 68)',
        'rgb(251, 146, 60)',
        'rgb(234, 179, 8)',
        'rgb(34, 197, 94)'
      ],
      borderWidth: 2
    }]
  } : null

  // Top 10 High-Risk Cities (Bar Chart)
  const topRiskCitiesData = {
    labels: locations
      .sort((a, b) => b.FloodProbability - a.FloodProbability)
      .slice(0, 10)
      .map(loc => loc.location),
    datasets: [{
      label: 'Flood Probability (%)',
      data: locations
        .sort((a, b) => b.FloodProbability - a.FloodProbability)
        .slice(0, 10)
        .map(loc => (loc.FloodProbability * 100).toFixed(1)),
      backgroundColor: locations
        .sort((a, b) => b.FloodProbability - a.FloodProbability)
        .slice(0, 10)
        .map(loc => {
          if (loc.FloodProbability >= 0.7) return 'rgba(239, 68, 68, 0.8)'
          if (loc.FloodProbability >= 0.5) return 'rgba(251, 146, 60, 0.8)'
          return 'rgba(234, 179, 8, 0.8)'
        }),
      borderColor: locations
        .sort((a, b) => b.FloodProbability - a.FloodProbability)
        .slice(0, 10)
        .map(loc => {
          if (loc.FloodProbability >= 0.7) return 'rgb(239, 68, 68)'
          if (loc.FloodProbability >= 0.5) return 'rgb(251, 146, 60)'
          return 'rgb(234, 179, 8)'
        }),
      borderWidth: 2
    }]
  }

  // Monthly Trends (Line Chart)
  const monthlyTrendsData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'High Risk Locations',
        data: [45, 52, 48, 65, 78, 95, 120, 115, 98, 85, 72, 58],
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Medium Risk Locations',
        data: [25, 28, 32, 35, 38, 42, 45, 48, 42, 38, 32, 28],
        borderColor: 'rgb(251, 146, 60)',
        backgroundColor: 'rgba(251, 146, 60, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  }

  // State Distribution (Horizontal Bar)
  const stateDistribution = {}
  locations.forEach(loc => {
    stateDistribution[loc.state] = (stateDistribution[loc.state] || 0) + 1
  })
  const topStates = Object.entries(stateDistribution)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)

  const stateDistributionData = {
    labels: topStates.map(([state]) => state),
    datasets: [{
      label: 'Number of Cities',
      data: topStates.map(([, count]) => count),
      backgroundColor: 'rgba(99, 102, 241, 0.8)',
      borderColor: 'rgb(99, 102, 241)',
      borderWidth: 2
    }]
  }

  // Probability Distribution (Doughnut)
  const probabilityRanges = {
    '0-20%': 0,
    '20-40%': 0,
    '40-60%': 0,
    '60-80%': 0,
    '80-100%': 0
  }
  locations.forEach(loc => {
    const prob = loc.FloodProbability * 100
    if (prob < 20) probabilityRanges['0-20%']++
    else if (prob < 40) probabilityRanges['20-40%']++
    else if (prob < 60) probabilityRanges['40-60%']++
    else if (prob < 80) probabilityRanges['60-80%']++
    else probabilityRanges['80-100%']++
  })

  const probabilityDistData = {
    labels: Object.keys(probabilityRanges),
    datasets: [{
      data: Object.values(probabilityRanges),
      backgroundColor: [
        'rgba(34, 197, 94, 0.8)',
        'rgba(234, 179, 8, 0.8)',
        'rgba(251, 146, 60, 0.8)',
        'rgba(239, 68, 68, 0.8)',
        'rgba(127, 29, 29, 0.8)'
      ],
      borderColor: [
        'rgb(34, 197, 94)',
        'rgb(234, 179, 8)',
        'rgb(251, 146, 60)',
        'rgb(239, 68, 68)',
        'rgb(127, 29, 29)'
      ],
      borderWidth: 2
    }]
  }

  // Risk Factors Radar
  const riskFactorsData = {
    labels: ['Monsoon', 'Urbanization', 'Climate', 'Drainage', 'Deforestation'],
    datasets: [{
      label: 'Average Risk Score',
      data: [7.2, 6.8, 7.5, 5.4, 6.1],
      backgroundColor: 'rgba(99, 102, 241, 0.2)',
      borderColor: 'rgb(99, 102, 241)',
      borderWidth: 2,
      pointBackgroundColor: 'rgb(99, 102, 241)',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: 'rgb(99, 102, 241)'
    }]
  }

  const statsCards = stats ? [
    {
      label: 'Total Locations',
      value: stats.total_locations,
      change: '+200',
      trend: 'up',
      icon: Activity,
      gradient: 'gradient-ocean'
    },
    {
      label: 'Critical Alerts',
      value: stats.risk_distribution.CRITICAL,
      change: `${((stats.risk_distribution.CRITICAL / stats.total_locations) * 100).toFixed(1)}%`,
      trend: 'up',
      icon: AlertTriangle,
      gradient: 'gradient-danger'
    },
    {
      label: 'States Covered',
      value: stats.states_covered,
      change: '32 states',
      trend: 'up',
      icon: TrendingUp,
      gradient: 'gradient-success'
    },
    {
      label: 'Avg Risk',
      value: (stats.avg_flood_probability * 100).toFixed(1),
      suffix: '%',
      change: '+5.2%',
      trend: 'up',
      icon: BarChart3,
      gradient: 'gradient-warning'
    }
  ] : []

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading analytics...</p>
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
          className="mb-8 flex items-center justify-between"
        >
          <div>
            <h1 className="text-gray-900 text-4xl font-bold mb-2">Analytics Dashboard</h1>
            <p className="text-gray-600 text-sm font-medium">
              Comprehensive flood data analysis with Chart.js
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={loadAnalyticsData}
              className="bg-white text-gray-700 px-4 py-2 rounded-xl text-sm font-medium shadow-lg flex items-center space-x-2 border border-gray-200"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Refresh</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="gradient-ocean text-white px-4 py-2 rounded-xl text-sm font-medium shadow-lg flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Export</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsCards.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.gradient} p-3 rounded-xl shadow-lg`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-semibold px-2 py-1 rounded-lg bg-emerald-100 text-emerald-700">
                  {stat.change}
                </span>
              </div>
              <p className="text-gray-600 text-sm font-medium mb-1">{stat.label}</p>
              <p className="text-gray-900 text-3xl font-bold">
                <CountUp end={stat.value} duration={2} decimals={stat.suffix ? 1 : 0} />
                {stat.suffix && <span className="text-xl ml-1">{stat.suffix}</span>}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Monthly Trends - Line Chart */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-gray-900 text-xl font-bold">Monthly Trends</h3>
                <p className="text-gray-600 text-sm mt-1">Risk levels over time</p>
              </div>
              <LineChartIcon className="w-6 h-6 text-gray-400" />
            </div>
            <div style={{ height: '300px' }}>
              <Line data={monthlyTrendsData} options={commonOptions} />
            </div>
          </motion.div>

          {/* Risk Distribution - Pie Chart */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-gray-900 text-xl font-bold">Risk Distribution</h3>
                <p className="text-gray-600 text-sm mt-1">Current risk breakdown</p>
              </div>
              <PieChartIcon className="w-6 h-6 text-gray-400" />
            </div>
            <div style={{ height: '300px' }}>
              {riskDistributionData && <Pie data={riskDistributionData} options={commonOptions} />}
            </div>
          </motion.div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Top 10 Cities - Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-gray-900 text-xl font-bold">Top 10 High-Risk Cities</h3>
                <p className="text-gray-600 text-sm mt-1">Highest flood probabilities</p>
              </div>
              <BarChart3 className="w-6 h-6 text-gray-400" />
            </div>
            <div style={{ height: '300px' }}>
              <Bar 
                data={topRiskCitiesData} 
                options={{
                  ...commonOptions,
                  indexAxis: 'y',
                  scales: {
                    x: {
                      beginAtZero: true,
                      max: 100
                    }
                  }
                }} 
              />
            </div>
          </motion.div>

          {/* State Distribution - Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-gray-900 text-xl font-bold">Top 10 States</h3>
                <p className="text-gray-600 text-sm mt-1">Cities monitored per state</p>
              </div>
              <Activity className="w-6 h-6 text-gray-400" />
            </div>
            <div style={{ height: '300px' }}>
              <Bar data={stateDistributionData} options={commonOptions} />
            </div>
          </motion.div>
        </div>

        {/* Charts Row 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Probability Distribution - Doughnut */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-gray-900 text-xl font-bold">Probability Distribution</h3>
                <p className="text-gray-600 text-sm mt-1">Locations by probability range</p>
              </div>
              <PieChartIcon className="w-6 h-6 text-gray-400" />
            </div>
            <div style={{ height: '300px' }}>
              <Doughnut data={probabilityDistData} options={commonOptions} />
            </div>
          </motion.div>

          {/* Risk Factors - Radar Chart */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-gray-900 text-xl font-bold">Risk Factors Analysis</h3>
                <p className="text-gray-600 text-sm mt-1">Average scores across factors</p>
              </div>
              <Activity className="w-6 h-6 text-gray-400" />
            </div>
            <div style={{ height: '300px' }}>
              <Radar data={riskFactorsData} options={commonOptions} />
            </div>
          </motion.div>
        </div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg"
        >
          <h3 className="text-gray-900 text-xl font-bold mb-6">Summary Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-2">Total Locations</p>
              <p className="text-gray-900 text-3xl font-bold">{stats?.total_locations}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-2">Avg Probability</p>
              <p className="text-gray-900 text-3xl font-bold">
                {(stats?.avg_flood_probability * 100).toFixed(1)}%
              </p>
            </div>
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-2">Max Probability</p>
              <p className="text-gray-900 text-3xl font-bold">
                {(stats?.max_flood_probability * 100).toFixed(1)}%
              </p>
            </div>
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-2">Min Probability</p>
              <p className="text-gray-900 text-3xl font-bold">
                {(stats?.min_flood_probability * 100).toFixed(1)}%
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
