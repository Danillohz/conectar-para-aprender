/**
 * db.js — Camada de persistência local.
 *
 * Em produção, estas funções fariam requisições HTTP a uma API em Node.js
 * que, por sua vez, consultaria um banco MySQL. Para que a plataforma funcione
 * inteiramente no navegador (e possa ser publicada no GitHub Pages sem servidor),
 * usamos o localStorage do navegador como armazenamento persistente.
 *
 * A "forma" dos dados (usuários, progresso) é a mesma que seria usada nas tabelas
 * do MySQL, então a migração para um backend real exigiria trocar apenas o corpo
 * destas funções por chamadas fetch().
 */

const USERS_KEY = 'cpa_users'
const SESSION_KEY = 'cpa_session'
const PROGRESS_KEY = 'cpa_progress'

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

/* ---------------- Usuários ---------------- */
export function listUsers() {
  return read(USERS_KEY, [])
}

export function registerUser({ nome, email, senha }) {
  const users = listUsers()
  const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase())
  if (exists) {
    return { ok: false, error: 'Já existe uma conta com este e-mail.' }
  }
  const user = {
    id: Date.now(),
    nome: nome.trim(),
    email: email.trim().toLowerCase(),
    senha, // NOTA: em um backend real a senha seria criptografada (hash) no servidor.
    criadoEm: new Date().toISOString(),
  }
  users.push(user)
  write(USERS_KEY, users)
  return { ok: true, user: safe(user) }
}

export function loginUser({ email, senha }) {
  const users = listUsers()
  const user = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase())
  if (!user) return { ok: false, error: 'E-mail não cadastrado.' }
  if (user.senha !== senha) return { ok: false, error: 'Senha incorreta.' }
  return { ok: true, user: safe(user) }
}

function safe(user) {
  // Nunca devolve a senha para a aplicação.
  const { senha, ...rest } = user
  return rest
}

/* ---------------- Sessão ---------------- */
export function saveSession(user) {
  write(SESSION_KEY, user)
}
export function getSession() {
  return read(SESSION_KEY, null)
}
export function clearSession() {
  localStorage.removeItem(SESSION_KEY)
}

/* ---------------- Progresso de aulas ---------------- */
// Estrutura: { [userId]: { [courseId]: [lessonId, lessonId, ...] } }
export function getProgress(userId, courseId) {
  const all = read(PROGRESS_KEY, {})
  return all[userId]?.[courseId] ?? []
}

export function toggleLesson(userId, courseId, lessonId) {
  const all = read(PROGRESS_KEY, {})
  if (!all[userId]) all[userId] = {}
  if (!all[userId][courseId]) all[userId][courseId] = []
  const list = all[userId][courseId]
  const idx = list.indexOf(lessonId)
  if (idx >= 0) list.splice(idx, 1)
  else list.push(lessonId)
  write(PROGRESS_KEY, all)
  return [...list]
}
