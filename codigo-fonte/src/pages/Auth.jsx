import { useState } from 'react'
import { Link, useNavigate, useSearchParams, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Toast from '../components/Toast.jsx'
import '../styles/pages.css'

export default function Auth() {
  const [params] = useSearchParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { login, signup } = useAuth()

  const [tab, setTab] = useState(params.get('modo') === 'cadastro' ? 'cadastro' : 'login')
  const [form, setForm] = useState({ nome: '', email: '', senha: '' })
  const [errors, setErrors] = useState({})
  const [toast, setToast] = useState(null)

  const destino = location.state?.from || '/cursos'

  function set(campo, valor) {
    setForm((f) => ({ ...f, [campo]: valor }))
    setErrors((e) => ({ ...e, [campo]: undefined }))
  }

  function validar() {
    const e = {}
    if (tab === 'cadastro' && form.nome.trim().length < 3)
      e.nome = 'Informe seu nome completo.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Informe um e-mail válido.'
    if (form.senha.length < 6)
      e.senha = 'A senha precisa ter ao menos 6 caracteres.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function enviar(ev) {
    ev.preventDefault()
    if (!validar()) return

    const res = tab === 'cadastro' ? signup(form) : login(form)
    if (res.ok) {
      setToast({ type: 'ok', msg: tab === 'cadastro' ? 'Conta criada com sucesso!' : 'Bem-vindo de volta!' })
      setTimeout(() => navigate(destino), 700)
    } else {
      setToast({ type: 'err', msg: res.error })
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-art">
        <Link to="/" className="back-home">← Voltar ao início</Link>
        <div className="brand" style={{ color: '#fff' }}>
          <div className="logo" style={{ background: 'rgba(255,255,255,.18)' }}>C</div>
          <div style={{ color: '#fff' }}>
            Conectar para Aprender
            <small style={{ color: 'var(--accent)' }}>Inclusão Digital</small>
          </div>
        </div>
        <div className="q">
          Toda pessoa merece a chance de <span>aprender</span> e fazer parte do
          mundo digital.
        </div>
        <div className="auth-feat">
          <div><div className="ic">🎓</div> Cursos 100% gratuitos e no seu ritmo</div>
          <div><div className="ic">📶</div> Conteúdo leve, feito para pouca internet</div>
          <div><div className="ic">🤝</div> Apoio de voluntários da comunidade</div>
        </div>
      </div>

      <div className="auth-form">
        <form className="auth-box" onSubmit={enviar} noValidate>
          <h2>{tab === 'cadastro' ? 'Crie sua conta' : 'Bem-vindo de volta'}</h2>
          <div className="sub">
            {tab === 'cadastro'
              ? 'É rápido, gratuito e abre todas as aulas.'
              : 'Entre para continuar de onde parou.'}
          </div>

          <div className="tabs">
            <button type="button" className={tab === 'login' ? 'active' : ''} onClick={() => setTab('login')}>
              Entrar
            </button>
            <button type="button" className={tab === 'cadastro' ? 'active' : ''} onClick={() => setTab('cadastro')}>
              Cadastrar
            </button>
          </div>

          {tab === 'cadastro' && (
            <div className={'field' + (errors.nome ? ' error' : '')}>
              <label>Nome completo</label>
              <input
                value={form.nome}
                onChange={(e) => set('nome', e.target.value)}
                placeholder="Como você quer ser chamado(a)"
              />
              {errors.nome && <div className="msg">{errors.nome}</div>}
            </div>
          )}

          <div className={'field' + (errors.email ? ' error' : '')}>
            <label>E-mail</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => set('email', e.target.value)}
              placeholder="seuemail@exemplo.com"
            />
            {errors.email && <div className="msg">{errors.email}</div>}
          </div>

          <div className={'field' + (errors.senha ? ' error' : '')}>
            <label>Senha</label>
            <input
              type="password"
              value={form.senha}
              onChange={(e) => set('senha', e.target.value)}
              placeholder="••••••••"
            />
            {errors.senha && <div className="msg">{errors.senha}</div>}
          </div>

          <button type="submit" className="btn btn-solid btn-full">
            {tab === 'cadastro' ? 'Criar minha conta grátis' : 'Entrar na plataforma'}
          </button>

          <div className="auth-alt">
            {tab === 'cadastro' ? 'Já tem conta? ' : 'Ainda não tem conta? '}
            <button type="button" onClick={() => setTab(tab === 'cadastro' ? 'login' : 'cadastro')}>
              {tab === 'cadastro' ? 'Entrar' : 'Cadastre-se grátis'}
            </button>
          </div>
        </form>
      </div>

      <Toast message={toast?.msg} type={toast?.type} onDone={() => setToast(null)} />
    </div>
  )
}
