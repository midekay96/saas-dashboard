import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

// Fake credentials for portfolio demo
const DEMO_USER = {
  email: 'admin@saas.com',
  password: 'admin123',
  name: 'Admin User',
  role: 'Admin',
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')

  function login(email, password) {
    if (email === DEMO_USER.email && password === DEMO_USER.password) {
      setUser(DEMO_USER)
      setError('')
      return true
    }
    setError('Invalid email or password')
    return false
  }

  function logout() {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, error }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}