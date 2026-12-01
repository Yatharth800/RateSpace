import { useMemo } from 'react'
import { AuthContext } from './authContext.js'

// Authentication flows are intentionally not enabled in Phase 1.
export function AuthProvider({ children }) {
  const value = useMemo(() => ({ user: null, isAuthenticated: false }), [])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
