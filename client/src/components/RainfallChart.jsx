import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { CloudRain } from 'lucide-react'

export default function RainfallChart({ data }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      whileHover={{ scale: 1.01 }}
      className="bg-white rounded-2xl p-6 border border-gray-200 card-shadow-lg"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <motion.h3 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-900 text-xl font-bold"
          >
            Rainfall Forecast
          </motion.h3>
          <p className="text-gray-600 text-sm mt-1">Next 7 days prediction</p>
        </div>
        <motion.div 
          className="flex items-center space-x-2 gradient-ocean px-4 py-2 rounded-xl backdrop-blur-sm shadow-lg"
          whileHover={{ scale: 1.05 }}
        >
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <CloudRain className="w-4 h-4 text-white" />
          </motion.div>
          <span className="text-white text-sm font-medium">Rainfall (mm)</span>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
      >
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorRainfall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                <stop offset="50%" stopColor="#0ea5e9" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="day" 
              stroke="#6b7280" 
              style={{ fontSize: '12px', fontWeight: '500' }} 
            />
            <YAxis 
              stroke="#6b7280" 
              style={{ fontSize: '12px', fontWeight: '500' }} 
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #e5e7eb', 
                borderRadius: '12px',
                boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
                color: '#111827'
              }}
              labelStyle={{ color: '#111827', fontWeight: 'bold' }}
            />
            <Area 
              type="monotone" 
              dataKey="rainfall" 
              stroke="#06b6d4" 
              strokeWidth={3} 
              fill="url(#colorRainfall)"
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  )
}
