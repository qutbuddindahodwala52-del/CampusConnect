
import { createContext, useContext, useEffect, useState } from 'react'
import API from '../services/api'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getUser = async () => {
      const token = localStorage.getItem('token')

      if (!token) {
        setLoading(false)
        return
      }

      try {
        const response = await API.get('/auth/me')
        setUser(response.data.user)
      } catch (error) {
        localStorage.removeItem('token')
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    getUser()
  }, [])

  const login = async (email, password) => {
    const response = await API.post('/auth/login', {
      email,
      password
    })

    localStorage.setItem('token', response.data.token)
    setUser(response.data.user)

    return response.data
  }

  const register = async (name, email, password) => {
    const response = await API.post('/auth/register', {
      name,
      email,
      password
    })

    localStorage.setItem('token', response.data.token)
    setUser(response.data.user)

    return response.data
  }

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
