import { useState, useRef, useEffect, type KeyboardEvent } from 'react';
import type { Todo } from '../types/todo';

interface Props {
  todo: Todo;
  onToggle: () => void;
  onDelete: () => void;
  onEdit: (title: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.title);
  const editRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) {
      editRef.current?.focus();
      editRef.current?.select();
    }
  }, [editing]);

  function startEdit() {
    setEditValue(todo.title);
    setEditing(true);
  }

  function commitEdit() {
    onEdit(editValue);
    setEditing(false);
  }

  function cancelEdit() {
    setEditValue(todo.title);
    setEditing(false);
  }

  function handleEditKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') commitEdit();
    if (e.key === 'Escape') cancelEdit();
  }

  return (
    <li className="group flex items-center gap-3 px-4 py-3 border-b border-gray-100 last:border-0">
      <button
        onClick={onToggle}
        className="flex-none w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        style={{
          borderColor: todo.completed ? '#6366f1' : '#d1d5db',
          backgroundColor: todo.completed ? '#6366f1' : 'transparent',
        }}
        aria-label={todo.completed ? '未完了にする' : '完了にする'}
      >
        {todo.completed && (
          <svg className="w-3 h-3 text-white" viewBox="0 0 12 10" fill="none">
            <path
              d="M1 5l3.5 3.5L11 1"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      {editing ? (
        <input
          ref={editRef}
          value={editValue}
          onChange={e => setEditValue(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={handleEditKeyDown}
          className="flex-1 text-base text-gray-700 outline-none border-b border-indigo-400 bg-transparent"
        />
      ) : (
        <span
          onDoubleClick={startEdit}
          className={`flex-1 text-base cursor-default select-none transition-colors duration-150 ${
            todo.completed ? 'line-through text-gray-400' : 'text-gray-700'
          }`}
        >
          {todo.title}
        </span>
      )}

      <button
        onClick={onDelete}
        className="flex-none text-gray-300 hover:text-red-400 transition-colors duration-150 opacity-0 group-hover:opacity-100 focus:opacity-100 w-6 h-6 flex items-center justify-center text-xl leading-none"
        aria-label="削除"
      >
        ×
      </button>
    </li>
  );
}
