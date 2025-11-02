import { ADD_TASK, TOGGLE_TASK, DELETE_TASK } from './actions'

const initialState = { tasks: [] }

export default function taskReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TASK:
      if (!action.payload?.titulo) return state // evita agregar vacíos
      return { ...state, tasks: [...state.tasks, action.payload] }

    case TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload
            ? { ...task, completada: !task.completada }
            : task
        )
      }

    case DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload)
      }

    default:
      return state
  }
}
