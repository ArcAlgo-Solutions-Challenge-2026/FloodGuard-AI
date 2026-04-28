import { motion } from 'framer-motion'
import { Droplets, Bell, Settings, Zap, Menu, Search, User, LogOut } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [notifications] = useState(2)
  const { userType, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const navItems = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Live Location', path: '/live-location' },
    { name: 'Analytics', path: '/analytics' },
    { name: 'Alerts', path: '/alerts' },
    { name: 'Reports', path: '/reports' }
  ]

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100 }}
      className="bg-white/95 backdrop-blur-xl border-b border-gray-200 sticky top-0 z-50 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
          <motion.div 
            className="flex items-center space-x-4"
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <motion.div 
              className="gradient-ocean p-3 rounded-2xl shadow-xl relative overflow-hidden"
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="absolute inset-0 bg-white/20"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 0, 0.5]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <Droplets className="w-7 h-7 text-white relative z-10" />
            </motion.div>
            <div>
              <h1 className="text-gray-900 text-xl font-bold tracking-tight flex items-center space-x-2">
                <span>FloodGuard</span>
                <span className="gradient-ocean text-transparent bg-clip-text">AI</span>
              </h1>
              <p className="text-gray-600 text-xs font-medium flex items-center space-x-1">
                <motion.span
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-1.5 h-1.5 bg-emerald-500 rounded-full"
                />
                <span>Early Warning System</span>
              </p>
            </div>
          </motion.div>

          {/* Center Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <motion.button
                key={item.name}
                onClick={() => navigate(item.path)}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  location.pathname === item.path
                    ? 'gradient-ocean text-white shadow-lg' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {item.name}
              </motion.button>
            ))}
          </div>
          
          {/* Right Actions */}
          <div className="flex items-center space-x-2">
            {/* Search */}
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="hidden sm:flex p-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition"
            >
              <Search className="w-5 h-5 text-gray-700" />
            </motion.button>

            {/* Notifications */}
            <motion.button 
              whileHover={{ scale: 1.1, rotate: [0, -10, 10, -10, 0] }}
              whileTap={{ scale: 0.95 }}
              className="relative p-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition group"
            >
              <Bell className="w-5 h-5 text-gray-700" />
              {notifications > 0 && (
                <>
                  <motion.span 
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full"
                  />
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 gradient-pink text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg"
                  >
                    {notifications}
                  </motion.span>
                </>
              )}
            </motion.button>
            
            {/* Settings */}
            <motion.button 
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.95 }}
              className="hidden sm:flex p-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition"
            >
              <Settings className="w-5 h-5 text-gray-700" />
            </motion.button>

            {/* User Profile with Dropdown */}
            <div className="relative group">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden sm:flex items-center space-x-2 pl-3 pr-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition"
              >
                <div className="w-8 h-8 gradient-royal rounded-full flex items-center justify-center shadow-md">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="text-left">
                  <span className="text-gray-700 text-sm font-medium block">{userType === 'admin' ? 'Admin' : 'User'}</span>
                  <span className="text-gray-500 text-xs">{userType === 'admin' ? 'Administrator' : 'Member'}</span>
                </div>
              </motion.button>
              
              {/* Dropdown Menu */}
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-2">
                  <a href="#" className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    <User className="w-4 h-4" />
                    <span>Profile</span>
                  </a>
                  <a href="#" className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    <Settings className="w-4 h-4" />
                    <span>Settings</span>
                  </a>
                  <hr className="my-2" />
                  <button 
                    onClick={handleLogout}
                    className="flex items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </div>
            
            {/* Live Status Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="gradient-success rounded-xl text-white font-semibold text-sm shadow-lg px-4 py-2.5 flex items-center space-x-2"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Zap className="w-4 h-4" />
              </motion.div>
              <span className="hidden sm:inline">Live</span>
            </motion.button>

            {/* Mobile Menu */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="md:hidden p-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition"
            >
              <Menu className="w-5 h-5 text-gray-700" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Animated bottom border */}
      <motion.div
        className="h-1 gradient-ocean"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      />
    </motion.nav>
  )
}
