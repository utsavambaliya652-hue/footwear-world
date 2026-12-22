import { useMemo, useState } from 'react'
import { AuthContext } from './contexts'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === 'admin',
      login: (userData) => setUser(userData),
      register: (userData) => setUser({ ...userData, role: 'user' }),
      logout: () => setUser(null),
      updateProfile: (updates) =>
        setUser((prev) => (prev ? { ...prev, ...updates } : prev)),
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
