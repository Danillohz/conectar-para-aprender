import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  function sair() {
    logout()
    navigate('/')
  }

  // Rola até uma seção da Home. Se não estiver na Home, navega até lá primeiro.
  function irParaSecao(e, id) {
    e.preventDefault()
    const rolar = () => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(rolar, 120)
    } else {
      rolar()
    }
  }

  const iniciais = user
    ? user.nome.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()
    : ''

  return (
    <nav className="nav">
      <Link to="/" className="brand">
        <div className="logo">C</div>
        <div>
          Conectar para Aprender
          <small>Inclusão Digital</small>
        </div>
      </Link>

      <div className="nav-links">
        <NavLink to="/" end>Início</NavLink>
        <NavLink to="/cursos">Cursos</NavLink>
        <a href="#sobre" onClick={(e) => irParaSecao(e, 'sobre')}>Sobre o Projeto</a>
        <a href="#voluntario" onClick={(e) => irParaSecao(e, 'voluntario')}>Seja Voluntário</a>
      </div>

      {user ? (
        <div className="nav-user">
          <div className="nav-avatar" title={user.nome}>{iniciais}</div>
          <button className="btn btn-ghost" onClick={sair}>Sair</button>
        </div>
      ) : (
        <div className="nav-cta">
          <Link to="/entrar" className="btn btn-ghost">Entrar</Link>
          <Link to="/entrar?modo=cadastro" className="btn btn-accent">Criar conta grátis</Link>
        </div>
      )}
    </nav>
  )
}
