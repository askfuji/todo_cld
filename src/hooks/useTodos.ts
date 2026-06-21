import { useReducer, useEffect } from 'react';
import type { Todo, TodoId, FilterType } from '../types/todo';

type State = {
  todos: Todo[];
  filter: FilterType;
};

type Action =
  | { type: 'ADD'; title: string }
  | { type: 'TOGGLE'; id: TodoId }
  | { type: 'DELETE'; id: TodoId }
  | { type: 'EDIT'; id: TodoId; title: string }
  | { type: 'CLEAR_COMPLETED' }
  | { type: 'TOGGLE_ALL' }
  | { type: 'SET_FILTER'; filter: FilterType }
  | { type: 'LOAD'; todos: Todo[] };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD':
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            id: crypto.randomUUID(),
            title: action.title.trim(),
            completed: false,
            createdAt: Date.now(),
          },
        ],
      };
    case 'TOGGLE':
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === action.id ? { ...t, completed: !t.completed } : t,
        ),
      };
    case 'DELETE':
      return {
        ...state,
        todos: state.todos.filter(t => t.id !== action.id),
      };
    case 'EDIT': {
      const trimmed = action.title.trim();
      if (!trimmed) {
        return { ...state, todos: state.todos.filter(t => t.id !== action.id) };
      }
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === action.id ? { ...t, title: trimmed } : t,
        ),
      };
    }
    case 'CLEAR_COMPLETED':
      return { ...state, todos: state.todos.filter(t => !t.completed) };
    case 'TOGGLE_ALL': {
      const allCompleted = state.todos.every(t => t.completed);
      return {
        ...state,
        todos: state.todos.map(t => ({ ...t, completed: !allCompleted })),
      };
    }
    case 'SET_FILTER':
      return { ...state, filter: action.filter };
    case 'LOAD':
      return { ...state, todos: action.todos };
    default:
      return state;
  }
}

const STORAGE_KEY = 'todo-cld:todos';

export function useTodos() {
  const [state, dispatch] = useReducer(reducer, { todos: [], filter: 'all' });

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        dispatch({ type: 'LOAD', todos: JSON.parse(raw) as Todo[] });
      } catch {
        // ignore malformed data
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.todos));
  }, [state.todos]);

  const filteredTodos = state.todos.filter(t => {
    if (state.filter === 'active') return !t.completed;
    if (state.filter === 'completed') return t.completed;
    return true;
  });

  const activeCount = state.todos.filter(t => !t.completed).length;
  const completedCount = state.todos.filter(t => t.completed).length;
  const allCompleted = state.todos.length > 0 && state.todos.every(t => t.completed);

  return {
    todos: filteredTodos,
    totalCount: state.todos.length,
    filter: state.filter,
    activeCount,
    completedCount,
    allCompleted,
    dispatch,
  };
}
