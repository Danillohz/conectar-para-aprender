import { useState } from 'react'
import { useParams, useNavigate, Navigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import Toast from '../components/Toast.jsx'
import { findCourse } from '../data/courses.js'
import { useAuth } from '../context/AuthContext.jsx'
import { getProgress, toggleLesson } from '../data/db.js'
import '../styles/pages.css'

export default function Lesson() {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const course = findCourse(courseId)

  // Aula selecionada (índice)
  const [current, setCurrent] = useState(0)
  const [toast, setToast] = useState(null)
  // Progresso vem do "banco"; mantém em estado para re-renderizar ao marcar.
  const [done, setDone] = useState(() =>
    user ? getProgress(user.id, courseId) : []
  )

  if (!course) return <Navigate to="/cursos" replace />

  const lesson = course.lessons[current]
  const isDone = done.includes(lesson.id)
  const pct = Math.round((done.length / course.lessons.length) * 100)

  function marcar() {
    if (!user) {
      navigate('/entrar', { state: { from: `/curso/${courseId}` } })
      return
    }
    const novo = toggleLesson(user.id, courseId, lesson.id)
    setDone(novo)
    setToast({
      type: 'ok',
      msg: novo.includes(lesson.id) ? 'Aula marcada como concluída!' : 'Marcação removida.',
    })
  }

  const iniciais = course.professor.split(' ').map((p) => p[0]).slice(0, 2).join('')

  return (
    <>
      <Navbar />
      <div className="player">
        <div>
          <div className="crumb">
            Cursos <b>›</b> {course.cat} <b>›</b> <b>{course.title}</b>
          </div>

          <div className="screen">
            <div className="grain" />
            <div className="lesson-tag">
              AULA {current + 1} • {lesson.t}
            </div>
            <button className="play-btn" onClick={() => setToast({ type: 'ok', msg: 'Reproduzindo a videoaula…' })}>
              ▶
            </button>
            <div className="controls">
              <span>00:00</span>
              <div className="pbar"><i style={{ width: isDone ? '100%' : '0%' }} /></div>
              <span>{lesson.d}</span>
              <span style={{ marginLeft: 8 }}>⚙ HD</span>
              <span>⛶</span>
            </div>
          </div>

          <div className="lesson-info">
            <h1>{lesson.t}</h1>
            <div className="by">
              <div className="av">{iniciais}</div>
              <div>
                Prof. voluntário <b style={{ color: 'var(--ink)' }}>{course.professor}</b> • atualizado esta semana
              </div>
            </div>
            <p>
              Nesta aula você vai aprender, com calma e exemplos práticos, o conteúdo de
              “{lesson.t.toLowerCase()}”. Não se preocupe em decorar — o importante é
              praticar junto com o vídeo. Ao final, marque a aula como concluída para
              acompanhar o seu progresso no curso.
            </p>
            <button
              className={'btn ' + (isDone ? 'btn-ghost' : 'btn-solid')}
              style={{ marginTop: 18 }}
              onClick={marcar}
            >
              {isDone ? '✓ Concluída — desmarcar' : 'Marcar como concluída'}
            </button>
          </div>
        </div>

        <div className="playlist">
          <div className="ph">
            <h4>Conteúdo do curso · {course.lessons.length} aulas</h4>
            <div className="prog-label">
              <span>Seu progresso</span>
              <span>{pct}%</span>
            </div>
            <div className="bar"><i style={{ width: pct + '%' }} /></div>
          </div>

          {course.lessons.map((l, i) => {
            const d = done.includes(l.id)
            const active = i === current
            return (
              <button
                key={l.id}
                className={'pl-item' + (active ? ' active' : '') + (d ? ' done' : '')}
                onClick={() => setCurrent(i)}
              >
                <div className="pl-num">{d ? '✓' : i + 1}</div>
                <div className="pl-meta">
                  <h5>{l.t}</h5>
                  <span>{active ? '▶ Assistindo agora • ' : ''}{l.d}</span>
                </div>
              </button>
            )
          })}

          <button
            className="btn btn-accent mark-btn"
            onClick={() => setCurrent((c) => Math.min(c + 1, course.lessons.length - 1))}
          >
            Próxima aula →
          </button>
        </div>
      </div>

      <Toast message={toast?.msg} type={toast?.type} onDone={() => setToast(null)} />
      <Footer />
    </>
  )
}
