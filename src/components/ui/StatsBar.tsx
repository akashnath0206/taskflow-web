import type { Task } from '@/types';

interface StatsBarProps {
  tasks: Task[];
  total: number;
}

export default function StatsBar({ tasks, total }: StatsBarProps) {
  const completed = tasks.filter((t) => t.status === 'COMPLETED').length;
  const inProgress = tasks.filter((t) => t.status === 'IN_PROGRESS').length;
  const pending = tasks.filter((t) => t.status === 'PENDING').length;

  const stats = [
    { label: 'Total', value: total, color: 'bg-slate-200', text: 'text-slate-700' },
    { label: 'Pending', value: pending, color: 'bg-amber-100', text: 'text-amber-700' },
    { label: 'In Progress', value: inProgress, color: 'bg-blue-100', text: 'text-blue-700' },
    { label: 'Completed', value: completed, color: 'bg-green-100', text: 'text-green-700' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.map((s) => (
        <div key={s.label} className={`card p-4 ${s.color}`}>
          <p className={`text-2xl font-bold ${s.text}`}>{s.value}</p>
          <p className="text-xs font-medium text-slate-500 mt-0.5">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
