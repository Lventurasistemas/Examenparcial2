import { createStore } from 'redux'
import taskReducer from './reducer'

// Cargar estado desde localStorage (si existe)
const load = () => {
  try {
    const raw = localStorage.getItem('taskboard_state')
    return raw ? JSON.parse(raw) : undefined
  } catch {
    return undefined
  }
}

// Habilitar DevTools si está disponible
const devtools =
  typeof window !== 'undefined' && window.__REDUX_DEVTOOLS_EXTENSION__
    ? window.__REDUX_DEVTOOLS_EXTENSION__()
    : undefined

// Crear store con estado precargado
const store = createStore(taskReducer, load(), devtools)

// Guardar en localStorage cuando cambie el estado
store.subscribe(() => {
  try {
    localStorage.setItem('taskboard_state', JSON.stringify(store.getState()))
  } catch {}
})

export default store

