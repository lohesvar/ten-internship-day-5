import { useEffect, useMemo, useState } from 'react'
import { authApi, getErrorMessage } from '../services/api'
import AuthContext from './authContextInstance'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    authApi.me()
      .then((response) => {
        if (active) setUser(response.data.data.user)
      })
      .catch(() => {
        if (active) setUser(null)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [])

  const login = async (payload) => {
    setError('')
    try {
      const response = await authApi.login(payload)
      setUser(response.data.data.user)
      return response.data.data.user
    } catch (requestError) {
      const message = getErrorMessage(requestError)
      setError(message)
      throw requestError
    }
  }

  const register = async (payload) => {
    setError('')
    try {
      const response = await authApi.register(payload)
      setUser(response.data.data.user)
      return response.data.data.user
    } catch (requestError) {
      const message = getErrorMessage(requestError)
      setError(message)
      throw requestError
    }
  }

  const logout = async () => {
    try {
      await authApi.logout()
    } finally {
      setUser(null)
      setError('')
    }
  }

  const value = useMemo(() => ({ user, loading, error, login, register, logout }),
    [user, loading, error])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

