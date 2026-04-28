import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle, AlertCircle, TrendingUp, Droplets } from 'lucide-react'

export default function RiskCard({ level, location, rainfall, lastUpdate, index = 0 }) {
  const config = {
    HIGH: { 
      gradient: 'gradient-sunset',
      bg: 'from-rose-50 to-orange-50', 
      border: 'border-rose-300',
      icon: AlertTriangle, 
      iconBg: 'gradient-danger',
      text: 'High Risk',
      textColor: 'text-rose-700',
      subtextColor: 'text-rose-600',
      glowColor: 'shadow-rose-500/50'
    },
    MEDIUM: { 
      gradient: 'gradient-warning',
      bg: 'from-amber-50 to-yellow-50', 
      border: 'border-amber-300',
      icon: AlertCircle, 
      iconBg: 'gradient-warning',
      text: 'Medium Risk',
      textColor: 'text-amber-700',
      subtextColor: 'text-amber-600',
      glowColor: 'shadow-amber-500/50'
    },
    LOW: { 
      gradient: 'gradient-forest',
      bg: 'from-emerald-50 to-teal-50', 
      border: 'border-emerald-300',
      icon: CheckCircle, 
      iconBg: 'gradient-success',
      text: 'Low Risk',
      textColor: 'text-emerald-700',
      subtextColor: 'text-emerald-600',
      glowColor: 'shadow-emerald-500/50'
    }
  }

  const { gradient, bg, border, icon: Icon, iconBg, text, textColor, subtextColor, glowColor } = config[level]

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, type: 'spring', stiffness: 100 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`bg-white bg-gradient-to-br ${bg} border-2 ${border} rounded-2xl p-6 card-shadow-lg hover:card-shadow-xl transition-all duration-300 cursor-pointer overflow-hidden relative group`}
    >
      {/* Animated background gradient */}
      <motion.div 
        className={`absolute inset-0 ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
        animate={{ 
          background: [
            'linear-gradient(135deg, transparent 0%, transparent 100%)',
            'linear-gradient(135deg, currentColor 0%, transparent 100%)',
            'linear-gradient(135deg, transparent 0%, transparent 100%)'
          ]
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <motion.div 
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className={`${iconBg} p-3 rounded-xl shadow-lg ${glowColor}`}
          >
            <Icon className="w-6 h-6 text-white" />
          </motion.div>
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-600 text-xs font-medium bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full border border-gray-200"
          >
            {lastUpdate}
          </motion.span>
        </div>
        
        <motion.h3 
          className={`${textColor} text-xl font-bold mb-1`}
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {text}
        </motion.h3>
        
        <p className={`${subtextColor} text-sm font-medium mb-4 flex items-center space-x-1`}>
          <Droplets className="w-4 h-4" />
          <span>{location}</span>
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div>
            <p className="text-gray-500 text-xs mb-1">Rainfall</p>
            <motion.p 
              className="text-gray-900 text-2xl font-bold"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
            >
              {rainfall}<span className="text-sm">mm</span>
            </motion.p>
          </div>
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <TrendingUp className={`w-6 h-6 ${textColor}`} />
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
