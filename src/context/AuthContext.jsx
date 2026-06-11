import { createContext, useContext, useState, useEffect } from 'react'
import { loginAdmin, verifyAdmin } from '../services/api'

const AuthContext = createContext()
export const useAuth = () => useContext(AuthContext)

export default function AuthProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('admin_token')
    if (!token) { setLoading(false); return }
    verifyAdmin()
      .then(() => setIsAdmin(true))
      .catch(() => localStorage.removeItem('admin_token'))
      .finally(() => setLoading(false))
  }, [])

  const login = async (email, password) => {
    const res = await loginAdmin({ email, password })
    localStorage.setItem('admin_token', res.token)
    setIsAdmin(true)
  }

  const logout = () => {
    localStorage.removeItem('admin_token')
    setIsAdmin(false)
  }

  return (
    <AuthContext.Provider value={{ isAdmin, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
