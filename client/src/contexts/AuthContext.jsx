import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userType, setUserType] = useState(null) // 'user' or 'admin'
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is already logged in
    const authStatus = localStorage.getItem('isAuthenticated')
    const storedUserType = localStorage.getItem('userType')
    const storedUser = localStorage.getItem('user')

    if (authStatus === 'true') {
      setIsAuthenticated(true)
      setUserType(storedUserType)
      if (storedUser) {
        setUser(JSON.parse(storedUser))
      }
    }
    setLoading(false)
  }, [])

  const login = (userData, type = 'user') => {
    setUser(userData)
    setIsAuthenticated(true)
    setUserType(type)
    localStorage.setItem('isAuthenticated', 'true')
    localStorage.setItem('userType', type)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    setUserType(null)
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('userType')
    localStorage.removeItem('user')
  }

  const value = {
    user,
    isAuthenticated,
    userType,
    loading,
    login,
    logout
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
