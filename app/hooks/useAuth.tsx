import AsyncStorage from '@react-native-async-storage/async-storage'
import React, { createContext, useContext, useEffect, useState } from 'react'

type User = {
  email: string
}

type AuthContextShape = {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const STORAGE_KEY = 'APP_AUTH_TOKEN_V1'

const AuthContext = createContext<AuthContextShape | undefined>(undefined)

function createToken(email: string) {
  const exp = Math.floor(Date.now() / 1000) + 60 * 60
  const payload = { email, exp }
  const json = JSON.stringify(payload)
  const b64 = encodeURIComponent(json)
  const signature = Math.random().toString(36).slice(2, 10)
  return `${b64}.${signature}`
}

async function getStoredToken() {
  try {
    const t = await AsyncStorage.getItem(STORAGE_KEY)
    return t
  } catch (e) {
    return null
  }
}

function parseToken(token: string | null) {
  if (!token) return null
  try {
    const [b64] = token.split('.')
    const json = decodeURIComponent(b64)
    const payload = JSON.parse(json) as { email: string; exp: number }
    if (payload.exp < Math.floor(Date.now() / 1000)) return null
    return { email: payload.email }
  } catch (e) {
    return null
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        const token = await getStoredToken()
        const u = parseToken(token)
        if (mounted) setUser(u)
      } catch (e) {
        // ignore
      } finally {
        if (mounted) setIsLoading(false)
      }
    })()
    return () => {
      mounted = false
    }
  }, [])

  const login = async (email: string, password: string) => {
    const token = createToken(email)
    await AsyncStorage.setItem(STORAGE_KEY, token)
    setUser({ email })
  }

  const logout = async () => {
    await AsyncStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
