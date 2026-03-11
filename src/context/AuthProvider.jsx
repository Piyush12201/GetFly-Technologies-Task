import { useMemo, useState } from 'react'
import { AuthContext } from './authContext'

const MOCK_CREDENTIALS = {
  email: 'test@test.com',
  password: '123456',
}

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const login = ({ email, password }) => {
    const isValid =
      email.toLowerCase() === MOCK_CREDENTIALS.email &&
      password === MOCK_CREDENTIALS.password

    if (isValid) {
      setIsAuthenticated(true)
      return { success: true }
    }

    return {
      success: false,
      message: 'Invalid email or password. Please try test@test.com / 123456.',
    }
  }

  const logout = () => {
    setIsAuthenticated(false)
  }

  const value = useMemo(
    () => ({
      isAuthenticated,
      login,
      logout,
    }),
    [isAuthenticated],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
