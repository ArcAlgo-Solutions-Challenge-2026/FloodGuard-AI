import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp, TrendingDown, Activity, AlertTriangle, Droplets, MapPin, Calendar, Download } from 'lucide-react'
import CountUp from 'react-countup'

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('7days')

  const monthlyData = [
    { month: 'Jan', floods: 12, rainfall: 45, alerts: 23 },
    { month: 'Feb', floods: 8, rainfall: 38, alerts: 18 },
    { month: 'Mar', floods: 15, rainfall: 62, alerts: 31 },
    { month: 'Apr', floods: 22, rainfall: 78, alerts: 45 },
    { month: 'May', floods: 28, rainfall: 95, alerts: 58 },
    { month: 'Jun', floods: 35, rainfall: 125, alerts: 72 },
    { month: 'Jul', floods: 42, rainfall: 145, alerts: 89 },
    { month: 'Aug', floods: 38, rainfall: 132, alerts: 81 },
    { month: 'Sep', floods: 31, rainfall: 108, alerts: 67 },
    { month: 'Oct', floods: 25, rainfall: 85, alerts: 52 },
    { month: 'Nov', floods: 18, rainfall: 58, alerts: 38 },
    { month: 'Dec', floods: 14, rainfall: 48, alerts: 28 }
  ]

  const riskDistribution = [
    { name: 'High Risk', value: 35, color: '#ef4444' },
    { name: 'Medium Risk', value: 45, color: '#f59e0b' },
    { name: 'Low Risk', value: 20, color: '#10b981' }
  ]

  const areaData = [
    { area: 'South Delhi', incidents: 45, population: 2800 },
    { area: 'North Delhi', incidents: 32, population: 3200 },
    { area: 'East Delhi', incidents: 28, population: 2500 },
    { area: 'West Delhi', incidents: 38, population: 2900 },
    { area: 'Central Delhi', incidents: 22, population: 1800 }
  ]

  const weeklyTrend = [
    { day: 'Mon', risk: 35, prediction: 40 },
    { day: 'Tue', risk: 42, prediction: 45 },
    { day: 'Wed', risk: 58, prediction: 55 },
    { day: 'Thu', risk: 72, prediction: 70 },
    { day: 'Fri', risk: 65, prediction: 68 },
    { day: 'Sat', risk: 48, prediction: 50 },
    { day: 'Sun', risk: 38, prediction: 42 }
  ]

  const stats = [
    { 
      label: 'Total Incidents', 
      value: 288, 
      change: '+12%', 
      trend: 'up', 
      icon: Activity,
      gradient: 'gradient-danger'
    },
    { 
      label: 'Avg Response Time', 
      value: 8.5, 
      suffix: 'min',
      change: '-15%', 
      trend: 'down', 
      icon: TrendingDown,
      gradient: 'gradient-success'
    },
    { 
      label: 'Areas Monitored', 
      value: 45, 
      change: '+5', 
      trend: 'up', 
      icon: MapPin,
      gradient: 'gradient-ocean'
    },
    { 
      label: 'Prediction Accuracy', 
      value: 94.5, 
      suffix: '%',
      change: '+2.3%', 
      trend: 'up', 
      icon: TrendingUp,
      gradient: 'gradient-royal'
    }
  ]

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
            <h1 className="text-gray-900 text-4xl font-bold mb-2 tracking-tight">
              Analytics Dashboard
            </h1>
            <p className="text-gray-600 text-sm font-medium">Comprehensive flood data analysis and insights</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 rounded-xl border border-gray-300 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 90 Days</option>
              <option value="1year">Last Year</option>
            </select>
            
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
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.gradient} p-3 rounded-xl shadow-lg`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <span className={`text-sm font-semibold px-2 py-1 rounded-lg ${
                  stat.trend === 'up' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                }`}>
                  {stat.change}
                </span>
              </div>
              <p className="text-gray-600 text-sm font-medium mb-1">{stat.label}</p>
              <p className="text-gray-900 text-3xl font-bold">
                <CountUp end={stat.value} duration={2} decimals={stat.suffix === 'min' || stat.suffix === '%' ? 1 : 0} />
                {stat.suffix && <span className="text-xl ml-1">{stat.suffix}</span>}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Monthly Trends */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-gray-900 text-xl font-bold">Monthly Trends</h3>
                <p className="text-gray-600 text-sm mt-1">Flood incidents and rainfall patterns</p>
              </div>
              <Calendar className="w-6 h-6 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorFloods" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorRainfall" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Legend />
                <Area type="monotone" dataKey="floods" stroke="#3b82f6" fillOpacity={1} fill="url(#colorFloods)" name="Flood Incidents" />
                <Area type="monotone" dataKey="rainfall" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorRainfall)" name="Rainfall (mm)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Risk Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-gray-900 text-xl font-bold">Risk Distribution</h3>
                <p className="text-gray-600 text-sm mt-1">Current risk level breakdown</p>
              </div>
              <AlertTriangle className="w-6 h-6 text-gray-400" />
            </div>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={riskDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {riskDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-4">
              {riskDistribution.map((item, idx) => (
                <div key={idx} className="text-center">
                  <div className="flex items-center justify-center space-x-2 mb-1">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-gray-600 text-xs font-medium">{item.name}</span>
                  </div>
                  <p className="text-gray-900 text-lg font-bold">{item.value}%</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Area-wise Analysis */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-gray-900 text-xl font-bold">Area-wise Analysis</h3>
                <p className="text-gray-600 text-sm mt-1">Incidents by location</p>
              </div>
              <MapPin className="w-6 h-6 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={areaData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="area" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Legend />
                <Bar dataKey="incidents" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Flood Incidents" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Prediction vs Actual */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-gray-900 text-xl font-bold">AI Prediction Accuracy</h3>
                <p className="text-gray-600 text-sm mt-1">Predicted vs actual risk levels</p>
              </div>
              <Activity className="w-6 h-6 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="risk" stroke="#ef4444" strokeWidth={3} dot={{ r: 5 }} name="Actual Risk" />
                <Line type="monotone" dataKey="prediction" stroke="#10b981" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 5 }} name="AI Prediction" />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Detailed Stats Table */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg"
        >
          <h3 className="text-gray-900 text-xl font-bold mb-6">Detailed Area Statistics</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-gray-600 text-sm font-semibold">Area</th>
                  <th className="text-left py-3 px-4 text-gray-600 text-sm font-semibold">Incidents</th>
                  <th className="text-left py-3 px-4 text-gray-600 text-sm font-semibold">Population</th>
                  <th className="text-left py-3 px-4 text-gray-600 text-sm font-semibold">Risk Level</th>
                  <th className="text-left py-3 px-4 text-gray-600 text-sm font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {areaData.map((area, idx) => (
                  <motion.tr 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="border-b border-gray-100 hover:bg-gray-50 transition"
                  >
                    <td className="py-4 px-4 text-gray-900 font-medium">{area.area}</td>
                    <td className="py-4 px-4 text-gray-700">{area.incidents}</td>
                    <td className="py-4 px-4 text-gray-700">{area.population.toLocaleString()}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        area.incidents > 40 ? 'bg-red-100 text-red-700' :
                        area.incidents > 30 ? 'bg-orange-100 text-orange-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {area.incidents > 40 ? 'High' : area.incidents > 30 ? 'Medium' : 'Low'}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-gray-700 text-sm">Active</span>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
