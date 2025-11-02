// src/components/TaskList.jsx
import { useSelector } from 'react-redux'
import TaskItem from './TaskItem'

export default function TaskList() {
  const tasks = useSelector((state) => state.tasks)

  if (!tasks.length) {
    return <p className="empty">No hay tareas. ¡Agrega la primera! ✍️</p>
  }

  // 1) Separar activas y completadas
  const active = tasks.filter(t => !t.completada)
  const completed = tasks.filter(t => t.completada)

  // 2) Unir: activas primero, completadas después
  const ordered = [...active, ...completed]

  return (
    <ul className="tasks">
      {ordered.map((t) => (
        <TaskItem key={t.id} task={t} />
      ))}
    </ul>
  )
}
