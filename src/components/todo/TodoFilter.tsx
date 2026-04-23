import type { Filter } from '@/types';
import { cn } from '@/lib/utils';

type TodoFilterProps = {
  filter: Filter;
  onFilterChange: (f: Filter) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
};

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export default function TodoFilter({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}: TodoFilterProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
      <div className="flex gap-1">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={cn(
              'px-4 py-1.5 rounded-lg text-sm font-medium transition',
              filter === f.value
                ? 'bg-indigo-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3 text-sm text-gray-500">
        <span>{activeCount} left</span>
        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="text-rose-400 hover:text-rose-600 transition"
          >
            Clear completed
          </button>
        )}
      </div>
    </div>
  );
}
