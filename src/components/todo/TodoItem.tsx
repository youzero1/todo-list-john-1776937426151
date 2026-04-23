import { useState } from 'react';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import type { Todo } from '@/types';
import { cn } from '@/lib/utils';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

const priorityStyles: Record<string, string> = {
  low: 'bg-emerald-100 text-emerald-700',
  medium: 'bg-amber-100 text-amber-700',
  high: 'bg-rose-100 text-rose-700',
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  function handleSave() {
    if (editText.trim()) {
      onEdit(todo.id, editText);
    }
    setEditing(false);
  }

  function handleCancel() {
    setEditText(todo.text);
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') handleCancel();
  }

  return (
    <div
      className={cn(
        'group flex items-center gap-3 px-4 py-3 rounded-xl border transition-all',
        todo.completed
          ? 'bg-gray-50 border-gray-100'
          : 'bg-white border-gray-200 hover:border-indigo-200 hover:shadow-xs'
      )}
    >
      <button
        onClick={() => onToggle(todo.id)}
        className={cn(
          'shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors',
          todo.completed
            ? 'bg-indigo-500 border-indigo-500 text-white'
            : 'border-gray-300 hover:border-indigo-400'
        )}
      >
        {todo.completed && <Check size={13} strokeWidth={3} />}
      </button>

      {editing ? (
        <input
          autoFocus
          value={editText}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 px-2 py-1 rounded-lg border border-indigo-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-300 text-sm"
        />
      ) : (
        <span
          className={cn(
            'flex-1 text-sm',
            todo.completed ? 'line-through text-gray-400' : 'text-gray-700'
          )}
        >
          {todo.text}
        </span>
      )}

      <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', priorityStyles[todo.priority])}>
        {todo.priority}
      </span>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {editing ? (
          <>
            <button
              onClick={handleSave}
              className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 transition"
            >
              <Check size={15} />
            </button>
            <button
              onClick={handleCancel}
              className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 transition"
            >
              <X size={15} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setEditing(true)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-500 hover:bg-indigo-50 transition"
            >
              <Pencil size={15} />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-rose-500 hover:bg-rose-50 transition"
            >
              <Trash2 size={15} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
