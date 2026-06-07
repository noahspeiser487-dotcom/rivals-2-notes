import { createContext, useContext, useState, useCallback } from 'react'
import { getData, setData, removeData } from '../utils/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const n = getData('username')
    return n ? { username: n } : null
  })

  const login = useCallback((u) => {
    setData('username', u.trim())
    setUser({ username: u.trim() })
  }, [])

  const updateAvatar = useCallback(() => {}, [])
  const logout = useCallback(() => {
    removeData('username')
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading: false, login, logout, updateAvatar }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
