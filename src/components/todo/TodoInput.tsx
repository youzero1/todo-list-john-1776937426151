import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { Priority } from '@/types';
import { cn } from '@/lib/utils';

type TodoInputProps = {
  onAdd: (text: string, priority: Priority) => void;
};

const priorityOptions: { value: Priority; label: string }[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onAdd(text, priority);
    setText('');
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        value={text}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
        placeholder="Add a new task..."
        className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-400 transition"
      />
      <select
        value={priority}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setPriority(e.target.value as Priority)}
        className="px-3 py-3 rounded-xl border border-gray-200 bg-white text-gray-700 focus:outline-hidden focus:ring-2 focus:ring-indigo-400 transition"
      >
        {priorityOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <button
        type="submit"
        disabled={!text.trim()}
        className={cn(
          'flex items-center gap-1 px-5 py-3 rounded-xl font-semibold text-white transition',
          text.trim()
            ? 'bg-indigo-500 hover:bg-indigo-600 cursor-pointer'
            : 'bg-indigo-300 cursor-not-allowed'
        )}
      >
        <Plus size={18} />
        Add
      </button>
    </form>
  );
}
