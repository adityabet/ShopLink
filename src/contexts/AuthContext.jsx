import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [userType, setUserType] = useState(null) // 'retailer' | 'supplier'
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('shoplink_user')
    if (stored) {
      const parsed = JSON.parse(stored)
      setUser(parsed.user)
      setUserType(parsed.userType)
      setProfile(parsed.profile)
    }
    setLoading(false)
  }, [])

  const login = (userData, type, profileData) => {
    setUser(userData)
    setUserType(type)
    setProfile(profileData)
    localStorage.setItem('shoplink_user', JSON.stringify({
      user: userData,
      userType: type,
      profile: profileData
    }))
  }

  const logout = () => {
    setUser(null)
    setUserType(null)
    setProfile(null)
    localStorage.removeItem('shoplink_user')
  }

  const updateProfile = (newProfile) => {
    setProfile(newProfile)
    const stored = JSON.parse(localStorage.getItem('shoplink_user') || '{}')
    localStorage.setItem('shoplink_user', JSON.stringify({ ...stored, profile: newProfile }))
  }

  return (
    <AuthContext.Provider value={{ user, userType, profile, loading, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
