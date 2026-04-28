import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, Download, Calendar, Filter, TrendingUp, MapPin, Droplets, AlertTriangle, Users, Clock, Eye, Printer, Share2, File } from 'lucide-react'
import { format, subDays } from 'date-fns'
import CountUp from 'react-countup'

export default function Reports() {
  const [selectedReport, setSelectedReport] = useState(null)
  const [dateRange, setDateRange] = useState('7days')
  const [reportType, setReportType] = useState('all')

  const reportTemplates = [
    {
      id: 1,
      title: 'Daily Flood Summary',
      description: 'Comprehensive daily report of all flood incidents, alerts, and responses',
      icon: FileText,
      color: 'gradient-ocean',
      frequency: 'Daily',
      lastGenerated: new Date(Date.now() - 2 * 60 * 60000),
      size: '2.4 MB',
      pages: 12,
      category: 'summary'
    },
    {
      id: 2,
      title: 'Weekly Analytics Report',
      description: 'Detailed analysis of flood patterns, trends, and predictions for the week',
      icon: TrendingUp,
      color: 'gradient-success',
      frequency: 'Weekly',
      lastGenerated: new Date(Date.now() - 24 * 60 * 60000),
      size: '5.8 MB',
      pages: 28,
      category: 'analytics'
    },
    {
      id: 3,
      title: 'Area-wise Risk Assessment',
      description: 'Location-based risk analysis with population impact and infrastructure data',
      icon: MapPin,
      color: 'gradient-warning',
      frequency: 'On-demand',
      lastGenerated: new Date(Date.now() - 3 * 24 * 60 * 60000),
      size: '3.2 MB',
      pages: 18,
      category: 'risk'
    },
    {
      id: 4,
      title: 'Alert Response Report',
      description: 'Analysis of alert effectiveness, response times, and resolution statistics',
      icon: AlertTriangle,
      color: 'gradient-danger',
      frequency: 'Weekly',
      lastGenerated: new Date(Date.now() - 5 * 24 * 60 * 60000),
      size: '1.9 MB',
      pages: 15,
      category: 'alerts'
    },
    {
      id: 5,
      title: 'Rainfall & Weather Data',
      description: 'Meteorological data compilation with rainfall measurements and forecasts',
      icon: Droplets,
      color: 'gradient-royal',
      frequency: 'Daily',
      lastGenerated: new Date(Date.now() - 6 * 60 * 60000),
      size: '4.1 MB',
      pages: 22,
      category: 'weather'
    },
    {
      id: 6,
      title: 'Population Impact Report',
      description: 'Demographic analysis of affected populations and evacuation statistics',
      icon: Users,
      color: 'gradient-pink',
      frequency: 'Monthly',
      lastGenerated: new Date(Date.now() - 7 * 24 * 60 * 60000),
      size: '2.7 MB',
      pages: 16,
      category: 'impact'
    }
  ]

  const recentReports = [
    {
      id: 101,
      name: 'Flood_Summary_Dec_15_2024.pdf',
      type: 'PDF',
      date: new Date(Date.now() - 2 * 60 * 60000),
      size: '2.4 MB',
      downloads: 45,
      status: 'completed'
    },
    {
      id: 102,
      name: 'Weekly_Analytics_Dec_08_2024.xlsx',
      type: 'Excel',
      date: new Date(Date.now() - 24 * 60 * 60000),
      size: '5.8 MB',
      downloads: 32,
      status: 'completed'
    },
    {
      id: 103,
      name: 'Risk_Assessment_South_Delhi.pdf',
      type: 'PDF',
      date: new Date(Date.now() - 3 * 24 * 60 * 60000),
      size: '3.2 MB',
      downloads: 28,
      status: 'completed'
    },
    {
      id: 104,
      name: 'Alert_Response_Nov_2024.json',
      type: 'JSON',
      date: new Date(Date.now() - 5 * 24 * 60 * 60000),
      size: '1.9 MB',
      downloads: 15,
      status: 'completed'
    }
  ]

  const stats = [
    { label: 'Total Reports', value: 156, icon: FileText, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'This Month', value: 24, icon: Calendar, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Total Downloads', value: 1248, icon: Download, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Avg Generation Time', value: 3.5, suffix: 'min', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-100' }
  ]

  const categories = [
    { value: 'all', label: 'All Reports', count: reportTemplates.length },
    { value: 'summary', label: 'Summary', count: reportTemplates.filter(r => r.category === 'summary').length },
    { value: 'analytics', label: 'Analytics', count: reportTemplates.filter(r => r.category === 'analytics').length },
    { value: 'risk', label: 'Risk', count: reportTemplates.filter(r => r.category === 'risk').length },
    { value: 'alerts', label: 'Alerts', count: reportTemplates.filter(r => r.category === 'alerts').length },
    { value: 'weather', label: 'Weather', count: reportTemplates.filter(r => r.category === 'weather').length },
    { value: 'impact', label: 'Impact', count: reportTemplates.filter(r => r.category === 'impact').length }
  ]

  const filteredReports = reportType === 'all' 
    ? reportTemplates 
    : reportTemplates.filter(r => r.category === reportType)

  const getFileIcon = (type) => {
    switch(type) {
      case 'PDF': return FileText
      case 'Excel': return FileText
      case 'JSON': return File
      default: return FileText
    }
  }

  const getFileColor = (type) => {
    switch(type) {
      case 'PDF': return 'text-red-600'
      case 'Excel': return 'text-green-600'
      case 'JSON': return 'text-blue-600'
      default: return 'text-gray-600'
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
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <FileText className="w-10 h-10 text-blue-600" />
              </motion.div>
              <span>Reports & Documentation</span>
            </h1>
            <p className="text-gray-600 text-sm font-medium">Generate, view, and download comprehensive flood reports</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <select 
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 rounded-xl border border-gray-300 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 90 Days</option>
              <option value="1year">Last Year</option>
            </select>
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
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.bg} p-3 rounded-xl`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
              <p className="text-gray-600 text-sm font-medium mb-1">{stat.label}</p>
              <p className="text-gray-900 text-3xl font-bold">
                <CountUp end={stat.value} duration={2} decimals={stat.suffix ? 1 : 0} />
                {stat.suffix && <span className="text-xl ml-1">{stat.suffix}</span>}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg mb-6"
        >
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="w-5 h-5 text-gray-400" />
            <h3 className="text-gray-900 font-bold">Filter by Category</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <motion.button
                key={cat.value}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setReportType(cat.value)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  reportType === cat.value
                    ? 'gradient-ocean text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat.label} ({cat.count})
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Report Templates */}
        <div className="mb-8">
          <h2 className="text-gray-900 text-2xl font-bold mb-6">Report Templates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReports.map((report, idx) => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
                className="bg-white rounded-2xl border border-gray-200 card-shadow-lg overflow-hidden cursor-pointer group"
                onClick={() => setSelectedReport(report)}
              >
                {/* Header */}
                <div className={`${report.color} p-6 text-white`}>
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="bg-white/20 p-3 rounded-xl inline-block mb-4"
                  >
                    <report.icon className="w-8 h-8" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-2">{report.title}</h3>
                  <p className="text-white/80 text-sm">{report.description}</p>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-gray-600 text-xs mb-1">Frequency</p>
                      <p className="text-gray-900 font-semibold">{report.frequency}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-xs mb-1">Size</p>
                      <p className="text-gray-900 font-semibold">{report.size}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-xs mb-1">Pages</p>
                      <p className="text-gray-900 font-semibold">{report.pages}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-xs mb-1">Last Generated</p>
                      <p className="text-gray-900 font-semibold">{format(report.lastGenerated, 'MMM dd')}</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 gradient-ocean text-white py-2 rounded-xl text-sm font-semibold flex items-center justify-center space-x-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>Generate</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-gray-100 text-gray-700 p-2 rounded-xl hover:bg-gray-200 transition"
                    >
                      <Eye className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent Reports */}
        <div>
          <h2 className="text-gray-900 text-2xl font-bold mb-6">Recent Reports</h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-gray-200 card-shadow-lg overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-4 px-6 text-gray-600 text-sm font-semibold">Report Name</th>
                    <th className="text-left py-4 px-6 text-gray-600 text-sm font-semibold">Type</th>
                    <th className="text-left py-4 px-6 text-gray-600 text-sm font-semibold">Date</th>
                    <th className="text-left py-4 px-6 text-gray-600 text-sm font-semibold">Size</th>
                    <th className="text-left py-4 px-6 text-gray-600 text-sm font-semibold">Downloads</th>
                    <th className="text-left py-4 px-6 text-gray-600 text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentReports.map((report, idx) => {
                    const FileIcon = getFileIcon(report.type)
                    return (
                      <motion.tr
                        key={report.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="border-b border-gray-100 hover:bg-gray-50 transition"
                      >
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-3">
                            <FileIcon className={`w-5 h-5 ${getFileColor(report.type)}`} />
                            <span className="text-gray-900 font-medium">{report.name}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            report.type === 'PDF' ? 'bg-red-100 text-red-700' :
                            report.type === 'Excel' ? 'bg-green-100 text-green-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {report.type}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-gray-700">{format(report.date, 'MMM dd, yyyy')}</td>
                        <td className="py-4 px-6 text-gray-700">{report.size}</td>
                        <td className="py-4 px-6 text-gray-700">{report.downloads}</td>
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-2">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition"
                              title="Download"
                            >
                              <Download className="w-4 h-4" />
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition"
                              title="View"
                            >
                              <Eye className="w-4 h-4" />
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition"
                              title="Share"
                            >
                              <Share2 className="w-4 h-4" />
                            </motion.button>
                          </div>
                        </td>
                      </motion.tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>

        {/* Report Detail Modal */}
        <AnimatePresence>
          {selectedReport && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedReport(null)}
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
                <div className={`${selectedReport.color} p-6 text-white`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <selectedReport.icon className="w-8 h-8" />
                      <div>
                        <h2 className="text-2xl font-bold">{selectedReport.title}</h2>
                        <p className="text-white/80 text-sm mt-1">{selectedReport.frequency} Report</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedReport(null)}
                      className="text-white hover:bg-white/20 p-2 rounded-lg transition"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                {/* Modal Content */}
                <div className="p-6">
                  <div className="mb-6">
                    <h3 className="text-gray-900 font-bold mb-2">Description</h3>
                    <p className="text-gray-700">{selectedReport.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-gray-600 text-sm mb-1">Frequency</p>
                      <p className="text-gray-900 font-bold">{selectedReport.frequency}</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-gray-600 text-sm mb-1">File Size</p>
                      <p className="text-gray-900 font-bold">{selectedReport.size}</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-gray-600 text-sm mb-1">Pages</p>
                      <p className="text-gray-900 font-bold">{selectedReport.pages}</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-gray-600 text-sm mb-1">Last Generated</p>
                      <p className="text-gray-900 font-bold">{format(selectedReport.lastGenerated, 'MMM dd, HH:mm')}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-gray-900 font-bold mb-3">Export Format</h3>
                    <div className="grid grid-cols-3 gap-3">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center justify-center space-x-2 p-3 rounded-xl border-2 border-red-200 hover:border-red-400 transition"
                      >
                        <FileText className="w-5 h-5 text-red-600" />
                        <span className="text-sm font-semibold text-gray-700">PDF</span>
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center justify-center space-x-2 p-3 rounded-xl border-2 border-green-200 hover:border-green-400 transition"
                      >
                        <FileText className="w-5 h-5 text-green-600" />
                        <span className="text-sm font-semibold text-gray-700">Excel</span>
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center justify-center space-x-2 p-3 rounded-xl border-2 border-blue-200 hover:border-blue-400 transition"
                      >
                        <File className="w-5 h-5 text-blue-600" />
                        <span className="text-sm font-semibold text-gray-700">JSON</span>
                      </motion.button>
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 gradient-ocean text-white py-3 rounded-xl font-semibold flex items-center justify-center space-x-2"
                    >
                      <Download className="w-5 h-5" />
                      <span>Generate Report</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-gray-100 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition flex items-center space-x-2"
                    >
                      <Printer className="w-5 h-5" />
                      <span>Print</span>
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
