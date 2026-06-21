import { useTodos } from './hooks/useTodos';
import { TodoHeader } from './components/TodoHeader';
import { TodoList } from './components/TodoList';
import { TodoFooter } from './components/TodoFooter';

export default function App() {
  const { todos, totalCount, filter, activeCount, completedCount, allCompleted, dispatch } = useTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-indigo-50 flex flex-col items-center pt-16 pb-32 px-4">
      <h1 className="text-7xl font-thin text-indigo-200 mb-8 tracking-widest select-none">
        todos
      </h1>

      <div className="w-full max-w-lg bg-white rounded-lg shadow-xl shadow-gray-200/80">
        <TodoHeader
          hasItems={totalCount > 0}
          allCompleted={allCompleted}
          onAdd={title => dispatch({ type: 'ADD', title })}
          onToggleAll={() => dispatch({ type: 'TOGGLE_ALL' })}
        />

        <TodoList
          todos={todos}
          onToggle={id => dispatch({ type: 'TOGGLE', id })}
          onDelete={id => dispatch({ type: 'DELETE', id })}
          onEdit={(id, title) => dispatch({ type: 'EDIT', id, title })}
        />

        {totalCount > 0 && (
          <TodoFooter
            activeCount={activeCount}
            completedCount={completedCount}
            filter={filter}
            onSetFilter={f => dispatch({ type: 'SET_FILTER', filter: f })}
            onClearCompleted={() => dispatch({ type: 'CLEAR_COMPLETED' })}
          />
        )}
      </div>

      {totalCount > 0 && (
        <p className="mt-6 text-xs text-gray-400">
          ダブルクリックで編集 · Enter で確定 · Esc でキャンセル
        </p>
      )}
    </div>
  );
}
