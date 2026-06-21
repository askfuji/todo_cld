import { useRef, type KeyboardEvent } from 'react';

interface Props {
  hasItems: boolean;
  allCompleted: boolean;
  onAdd: (title: string) => void;
  onToggleAll: () => void;
}

export function TodoHeader({ hasItems, allCompleted, onAdd, onToggleAll }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      const value = inputRef.current?.value.trim() ?? '';
      if (value) {
        onAdd(value);
        inputRef.current!.value = '';
      }
    }
  }

  return (
    <div className="flex items-center border-b border-gray-100">
      {hasItems && (
        <button
          onClick={onToggleAll}
          className={`pl-4 pr-2 py-4 text-xl transition-colors duration-150 ${
            allCompleted ? 'text-gray-500' : 'text-gray-300 hover:text-gray-400'
          }`}
          aria-label="全て完了にする"
        >
          ❯
        </button>
      )}
      <input
        ref={inputRef}
        type="text"
        placeholder="タスクを追加..."
        onKeyDown={handleKeyDown}
        className={`flex-1 py-4 text-xl text-gray-700 placeholder-gray-300 outline-none bg-transparent ${
          hasItems ? 'pl-2' : 'pl-4'
        } pr-4`}
        autoFocus
      />
    </div>
  );
}
