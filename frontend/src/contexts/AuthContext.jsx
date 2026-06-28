import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [userType, setUserType] = useState(null) // 'retailer' | 'supplier'
  const [profile, setProfile] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('shoplink_user')
    if (stored) {
      const parsed = JSON.parse(stored)
      setUser(parsed.user)
      setUserType(parsed.userType)
      setProfile(parsed.profile)
      setToken(parsed.token || null)
    }
    setLoading(false)
  }, [])

  const login = (userData, type, profileData, authToken) => {
    setUser(userData)
    setUserType(type)
    setProfile(profileData)
    setToken(authToken || null)
    localStorage.setItem('shoplink_user', JSON.stringify({
      user: userData,
      userType: type,
      profile: profileData,
      token: authToken || null,
    }))
  }

  const logout = () => {
    setUser(null)
    setUserType(null)
    setProfile(null)
    setToken(null)
    localStorage.removeItem('shoplink_user')
  }

  const updateProfile = (newProfile) => {
    setProfile(newProfile)
    const stored = JSON.parse(localStorage.getItem('shoplink_user') || '{}')
    localStorage.setItem('shoplink_user', JSON.stringify({ ...stored, profile: newProfile }))
  }

  return (
    <AuthContext.Provider value={{ user, userType, profile, token, loading, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
