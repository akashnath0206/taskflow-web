import { ClipboardList } from 'lucide-react';

interface EmptyStateProps {
  hasFilters: boolean;
  onAdd: () => void;
}

export default function EmptyState({ hasFilters, onAdd }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
        <ClipboardList className="w-8 h-8 text-slate-400" />
      </div>
      {hasFilters ? (
        <>
          <h3 className="text-slate-700 font-semibold mb-1">No tasks match your filters</h3>
          <p className="text-sm text-slate-400">Try adjusting your search or filter criteria.</p>
        </>
      ) : (
        <>
          <h3 className="text-slate-700 font-semibold mb-1">No tasks yet</h3>
          <p className="text-sm text-slate-400 mb-4">Create your first task to get started.</p>
          <button className="btn-primary" onClick={onAdd}>
            + Create task
          </button>
        </>
      )}
    </div>
  );
}
