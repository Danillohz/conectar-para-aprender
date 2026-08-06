import { createContext, useContext, useEffect, useState } from 'react'
import {
  registerUser,
  loginUser,
  saveSession,
  getSession,
  clearSession,
} from '../data/db.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loaded, setLoaded] = useState(false)

  // Ao abrir a aplicação, recupera a sessão salva (se existir).
  useEffect(() => {
    setUser(getSession())
    setLoaded(true)
  }, [])

  function signup(dados) {
    const res = registerUser(dados)
    if (res.ok) {
      saveSession(res.user)
      setUser(res.user)
    }
    return res
  }

  function login(dados) {
    const res = loginUser(dados)
    if (res.ok) {
      saveSession(res.user)
      setUser(res.user)
    }
    return res
  }

  function logout() {
    clearSession()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loaded, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth precisa estar dentro de <AuthProvider>')
  return ctx
}
