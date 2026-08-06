import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// Envolve páginas que exigem login. Se não houver usuário logado,
// redireciona para a tela de entrada, lembrando de onde veio.
export default function RequireAuth({ children }) {
  const { user, loaded } = useAuth()
  const location = useLocation()

  if (!loaded) return null // espera carregar a sessão

  if (!user) {
    return <Navigate to="/entrar" state={{ from: location.pathname }} replace />
  }
  return children
}
