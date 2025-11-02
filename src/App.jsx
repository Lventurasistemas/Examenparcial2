// src/App.jsx
import { useSelector } from 'react-redux'   // 👈 importa useSelector
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

export default function App() {
  // Lee todas las tareas desde Redux
  const tasks = useSelector(state => state.tasks)
  const total = tasks.length
  const completadas = tasks.filter(t => t.completada).length

  return (
    <main className="container" role="main">
      <header>
        <h1 style={{ margin: 0, lineHeight: 1.2 }}>
          <span style={{ display: 'block', fontWeight: 800, fontSize: '46px' }}>
            Institución Académica Parcial 2
          </span>
          <span style={{ display: 'block', marginTop: 4, fontWeight: 500, fontSize: '18px', color: '#64748b' }}>
            por Luis Fernando Ventura
          </span>
        </h1>

        <h2>TaskBoard</h2>
        <p className="sub">Agrega, completa y elimina tareas (Estado global con Redux)</p>

        {/* 👇 Contador global de completadas */}
        <p aria-live="polite">
          <strong>Completadas:</strong> {completadas} / {total}
        </p>
      </header>

      <section aria-labelledby="tareas">
        <h3 id="tareas" className="sr-only">Lista de tareas</h3>
        <TaskForm />
        <TaskList />
      </section>
    </main>
  )
}
