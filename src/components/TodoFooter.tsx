import type { FilterType } from '../types/todo';

interface Props {
  activeCount: number;
  completedCount: number;
  filter: FilterType;
  onSetFilter: (f: FilterType) => void;
  onClearCompleted: () => void;
}

const FILTERS: { key: FilterType; label: string }[] = [
  { key: 'all', label: '全て' },
  { key: 'active', label: '未完了' },
  { key: 'completed', label: '完了' },
];

export function TodoFooter({ activeCount, completedCount, filter, onSetFilter, onClearCompleted }: Props) {
  return (
    <div className="flex items-center justify-between px-4 py-3 text-sm text-gray-400 border-t border-gray-100">
      <span className="w-24">
        {activeCount} 件残り
      </span>

      <div className="flex gap-1">
        {FILTERS.map(f => (
          <button
            key={f.key}
            onClick={() => onSetFilter(f.key)}
            className={`px-2 py-0.5 rounded transition-colors duration-150 ${
              filter === f.key
                ? 'border border-indigo-300 text-indigo-500'
                : 'hover:text-gray-600'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="w-24 text-right">
        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="hover:text-gray-600 transition-colors duration-150"
          >
            完了を削除
          </button>
        )}
      </div>
    </div>
  );
}
