import { createContext, useContext, useState, useEffect } from 'react'
import { loginUser, registerUser, logoutUser, getMe } from '../api/auth.api'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // check if user already logged in on app start
  useEffect(() => {
    const token = localStorage.getItem('accessToken')
    if (token) {
      getMe()
        .then(res => {
          setUser(res.data)
          setIsLoggedIn(true)
        })
        .catch(() => {
          localStorage.removeItem('accessToken')
          localStorage.removeItem('refreshToken')
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  // ── Login ──
  const login = async (email, password) => {
    setError(null)
    try {
      const res = await loginUser({ email, password })
      const { user, accessToken, refreshToken } = res.data

      localStorage.setItem('accessToken', accessToken)
      localStorage.setItem('refreshToken', refreshToken)

      setUser(user)
      setIsLoggedIn(true)
      return { success: true }
    } catch (err) {
      const msg = err?.response?.data?.message || 'Login failed'
      setError(msg)
      return { success: false, message: msg }
    }
  }

  // ── Register ──
  const register = async (name, email, password) => {
    setError(null)
    try {
      const res = await registerUser({ name, email, password })
      const { user, accessToken, refreshToken } = res.data

      localStorage.setItem('accessToken', accessToken)
      localStorage.setItem('refreshToken', refreshToken)

      setUser(user)
      setIsLoggedIn(true)
      return { success: true }
    } catch (err) {
      const msg = err?.response?.data?.message || 'Registration failed'
      setError(msg)
      return { success: false, message: msg }
    }
  }

  // ── Logout ──
  const logout = async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken')
      await logoutUser({ refresh_token: refreshToken })
    } catch (e) {
      console.log(e)
    } finally {
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
      setUser(null)
      setIsLoggedIn(false)
    }
  }

  return (
    <AuthContext.Provider value={{
      user,
      isLoggedIn,
      loading,
      error,
      login,
      register,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}