import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { courses } from '../data/courses.js'
import '../styles/pages.css'

const cats = ['Todos', 'Informática', 'Internet', 'Office']

export default function Home() {
  const [filter, setFilter] = useState('Todos')
  const navigate = useNavigate()
  const list = filter === 'Todos' ? courses : courses.filter((c) => c.cat === filter)

  return (
    <>
      <Navbar />

      <section className="hero">
        <div>
          <div className="pill">
            <span className="dot" /> Projeto comunitário • Vila Nova União, Ponta Grossa - PR
          </div>
          <h1>
            Tecnologia que <em>aproxima</em> e abre portas para todos.
          </h1>
          <p>
            Aulas gratuitas de informática e internet para quem nunca teve a
            oportunidade de aprender. Estude no seu ritmo, com o apoio de
            voluntários da comunidade.
          </p>
          <div className="hero-actions">
            <button className="btn btn-solid" onClick={() => navigate('/entrar?modo=cadastro')}>
              Começar a estudar
            </button>
            <button className="btn btn-ghost" onClick={() => navigate('/cursos')}>
              Ver as aulas ▶
            </button>
          </div>
          <div className="stats">
            <div><div className="n">100%</div><div className="l">Gratuito, sempre</div></div>
            <div><div className="n">45+</div><div className="l">Videoaulas</div></div>
            <div><div className="n">12</div><div className="l">Voluntários</div></div>
          </div>
        </div>

        <div className="hero-art">
          <div className="hero-card hc1">
            <div className="thumb" />
            <h4>Primeiros Passos no Computador</h4>
            <div className="meta">Aula 3 de 8 • 8 min</div>
          </div>
          <div className="hero-card hc2">
            <div className="thumb alt" />
            <h4>Escrevendo Textos no Word</h4>
            <div className="meta">Novo curso disponível</div>
          </div>
        </div>
      </section>

      <section className="section" id="cursos">
        <div className="sec-head">
          <div>
            <h2>Cursos disponíveis</h2>
            <p>Escolha um tema e comece agora — sem custo e sem pré-requisitos.</p>
          </div>
          <div className="filters">
            {cats.map((c) => (
              <button
                key={c}
                className={'chip' + (filter === c ? ' active' : '')}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid">
          {list.map((c) => (
            <button key={c.id} className="course" onClick={() => navigate(`/curso/${c.id}`)}>
              <div className="cover" style={{ background: c.cor }}>
                <span className="cat">{c.cat}</span>
                <span className="free">GRÁTIS</span>
                {c.icon}
              </div>
              <div className="body">
                <h3>{c.title}</h3>
                <div className="desc">{c.desc}</div>
                <div className="foot">
                  <span>{c.lessons.length} aulas</span>
                  <span className="play">Assistir ▶</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ---------- SOBRE O PROJETO ---------- */}
      <section className="about" id="sobre">
        <div className="about-inner">
          <div className="about-eyebrow">Sobre o projeto</div>
          <h2>Uma ponte entre a exclusão e a oportunidade</h2>
          <p>
            O <b>Conectar para Aprender</b> nasceu como uma Atividade Extensionista
            do curso de Análise e Desenvolvimento de Sistemas da UNINTER, com um
            propósito simples: usar a tecnologia para reduzir a desigualdade de
            acesso ao conhecimento na comunidade da Vila Nova União, em Ponta
            Grossa (PR).
          </p>
          <p>
            A plataforma oferece cursos gratuitos de informática básica, internet e
            ferramentas do dia a dia, pensados para pessoas que nunca tiveram a
            oportunidade de aprender. Tudo é leve, simples e feito para funcionar
            mesmo com pouca internet.
          </p>
          <div className="about-cards">
            <div className="about-card">
              <div className="about-ic">🎯</div>
              <h4>Nosso objetivo</h4>
              <p>Promover a inclusão digital e ampliar oportunidades de aprendizagem para quem mais precisa.</p>
            </div>
            <div className="about-card">
              <div className="about-ic">💡</div>
              <h4>Como funciona</h4>
              <p>Videoaulas gratuitas, no ritmo de cada aluno, com acompanhamento de progresso e apoio de voluntários.</p>
            </div>
            <div className="about-card">
              <div className="about-ic">🌱</div>
              <h4>Nosso impacto</h4>
              <p>Autonomia digital, mais acesso a serviços públicos online e novas portas para trabalho e estudo.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SEJA VOLUNTÁRIO ---------- */}
      <section className="volunteer" id="voluntario">
        <div className="volunteer-inner">
          <div>
            <div className="about-eyebrow" style={{ color: 'var(--accent)' }}>Seja voluntário</div>
            <h2>Compartilhe o que você sabe</h2>
            <p>
              Você não precisa ser professor para transformar a vida de alguém. Se
              você tem conhecimento em informática, internet ou ferramentas de
              trabalho, pode gravar videoaulas e ajudar a manter o projeto vivo.
            </p>
            <ul className="vol-list">
              <li>Grave aulas curtas e simples, no seu tempo</li>
              <li>Ajude a revisar e organizar os conteúdos</li>
              <li>Apoie os alunos tirando dúvidas na comunidade</li>
            </ul>
            <button className="btn btn-accent" onClick={() => navigate('/entrar?modo=cadastro')}>
              Quero ser voluntário
            </button>
          </div>
          <div className="volunteer-quote">
            <div className="vq-mark">“</div>
            <p>
              Ensinar alguém a usar o computador pela primeira vez é ver, na hora, a
              tecnologia deixando de ser um muro e virando uma porta.
            </p>
            <span>— Equipe Conectar para Aprender</span>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
