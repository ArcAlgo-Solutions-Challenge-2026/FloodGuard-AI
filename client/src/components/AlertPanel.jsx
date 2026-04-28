import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, Info, X, Clock, Zap } from 'lucide-react'

export default function AlertPanel({ alerts }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-gray-900 text-xl font-bold">Active Alerts</h3>
          <p className="text-gray-600 text-sm mt-1">{alerts.length} notifications</p>
        </div>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="gradient-warning p-2 rounded-lg shadow-md"
        >
          <Zap className="w-5 h-5 text-white" />
        </motion.div>
      </div>
      
      <div className="space-y-3">
        <AnimatePresence>
          {alerts.map((alert, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.02, x: 5 }}
              className={`p-4 rounded-xl border-l-4 bg-gradient-to-r ${
                alert.type === 'HIGH' 
                  ? 'from-rose-50 to-red-50 border-rose-500 hover:from-rose-100 hover:to-red-100' 
                  : 'from-amber-50 to-orange-50 border-amber-500 hover:from-amber-100 hover:to-orange-100'
              } transition-all duration-300 cursor-pointer`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 10, -10, 0]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {alert.type === 'HIGH' ? (
                      <div className="gradient-danger p-2 rounded-lg mt-0.5 shadow-lg">
                        <AlertTriangle className="w-4 h-4 text-white" />
                      </div>
                    ) : (
                      <div className="gradient-warning p-2 rounded-lg mt-0.5 shadow-lg">
                        <Info className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </motion.div>
                  <div className="flex-1">
                    <p className={`font-semibold text-sm ${
                      alert.type === 'HIGH' ? 'text-rose-700' : 'text-amber-700'
                    }`}>{alert.title}</p>
                    <p className="text-gray-600 text-xs mt-1 leading-relaxed">{alert.message}</p>
                    <div className="flex items-center space-x-1 mt-2">
                      <Clock className="w-3 h-3 text-gray-500" />
                      <p className="text-gray-500 text-xs">{alert.time}</p>
                    </div>
                  </div>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.2, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-400 hover:text-gray-700 transition ml-2"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
