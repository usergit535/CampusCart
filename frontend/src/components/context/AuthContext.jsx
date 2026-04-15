import { createContext, useContext, useState } from 'react'
import { mockUser } from '../../products'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // login — right now uses mockUser
  // later replace mockUser with real API response
  const login = () => {
    setUser(mockUser)
    setIsLoggedIn(true)
  }

  // logout
  const logout = () => {
    setUser(null)
    setIsLoggedIn(false)
  }

  return (
    <AuthContext.Provider value={{
      user,
      isLoggedIn,
      login,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}