import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { courses } from '../data/courses.js'
import { useAuth } from '../context/AuthContext.jsx'
import { getProgress } from '../data/db.js'
import '../styles/pages.css'

const cats = ['Todos', 'Informática', 'Internet', 'Office']

export default function Courses() {
  const [filter, setFilter] = useState('Todos')
  const navigate = useNavigate()
  const { user } = useAuth()
  const list = filter === 'Todos' ? courses : courses.filter((c) => c.cat === filter)

  return (
    <>
      <Navbar />
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="sec-head">
          <div>
            <h2>Todos os cursos</h2>
            <p>
              {user
                ? `Olá, ${user.nome.split(' ')[0]}! Continue de onde parou ou comece um novo curso.`
                : 'Escolha um tema e comece agora — sem custo e sem pré-requisitos.'}
            </p>
          </div>
          <div className="filters">
            {cats.map((c) => (
              <button key={c} className={'chip' + (filter === c ? ' active' : '')} onClick={() => setFilter(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid">
          {list.map((c) => {
            const done = user ? getProgress(user.id, c.id).length : 0
            const pct = Math.round((done / c.lessons.length) * 100)
            return (
              <button key={c.id} className="course" onClick={() => navigate(`/curso/${c.id}`)}>
                <div className="cover" style={{ background: c.cor }}>
                  <span className="cat">{c.cat}</span>
                  <span className="free">GRÁTIS</span>
                  {c.icon}
                </div>
                <div className="body">
                  <h3>{c.title}</h3>
                  <div className="desc">{c.desc}</div>
                  {user && done > 0 && (
                    <div className="bar"><i style={{ width: pct + '%' }} /></div>
                  )}
                  <div className="foot">
                    <span>
                      {c.lessons.length} aulas{user && done > 0 ? ` • ${pct}%` : ''}
                    </span>
                    <span className="play">Assistir ▶</span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </section>
      <Footer />
    </>
  )
}
