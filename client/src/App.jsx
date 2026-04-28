import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import Dashboard from './pages/Dashboard'
import Analytics from './pages/Analytics'
import Alerts from './pages/Alerts'
import Reports from './pages/Reports'
import LiveLocation from './pages/LiveLocation'
import Navbar from './components/Navbar'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <div className="min-h-screen">
                  <Navbar />
                  <Dashboard />
                </div>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/analytics"
            element={
              <ProtectedRoute>
                <div className="min-h-screen">
                  <Navbar />
                  <Analytics />
                </div>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/alerts"
            element={
              <ProtectedRoute>
                <div className="min-h-screen">
                  <Navbar />
                  <Alerts />
                </div>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/reports"
            element={
              <ProtectedRoute>
                <div className="min-h-screen">
                  <Navbar />
                  <Reports />
                </div>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/live-location"
            element={
              <ProtectedRoute>
                <div className="min-h-screen">
                  <Navbar />
                  <LiveLocation />
                </div>
              </ProtectedRoute>
            }
          />
          
          {/* Redirect root to login */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          
          {/* Catch all - redirect to login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
