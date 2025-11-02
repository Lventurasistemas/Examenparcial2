// Tipos de acción
export const ADD_TASK = 'ADD_TASK'
export const TOGGLE_TASK = 'TOGGLE_TASK'
export const DELETE_TASK = 'DELETE_TASK'

// Action creators
export const addTask = (titulo) => ({
  type: ADD_TASK,
  payload: { id: Date.now(), titulo: titulo.trim(), completada: false }
})

export const toggleTask = (id) => ({
  type: TOGGLE_TASK,
  payload: id
})

export const deleteTask = (id) => ({
  type: DELETE_TASK,
  payload: id
})
