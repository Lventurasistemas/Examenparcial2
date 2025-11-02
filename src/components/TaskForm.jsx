import { useDispatch } from 'react-redux'
import { addTask } from '../redux/actions'

export default function TaskForm() {
  const dispatch = useDispatch()

  function handleSubmit(e) {
    e.preventDefault()
    const titulo = e.target.titulo.value
    dispatch(addTask(titulo))
    e.target.reset()
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
      <input
        name="titulo"
        placeholder="Nueva tarea"
        aria-label="Nueva tarea"
        autoComplete="off"
      />
      <button type="submit">Agregar</button>
    </form>
  )
}
