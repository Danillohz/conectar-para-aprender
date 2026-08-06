import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Auth from './pages/Auth.jsx'
import Courses from './pages/Courses.jsx'
import Lesson from './pages/Lesson.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/entrar" element={<Auth />} />
      <Route path="/cursos" element={<Courses />} />
      <Route path="/curso/:courseId" element={<Lesson />} />
    </Routes>
  )
}
