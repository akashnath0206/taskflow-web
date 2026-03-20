'use client';

import { format, isPast, isToday } from 'date-fns';
import { Calendar, CheckCircle2, Circle, Clock, Edit2, Loader2, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import type { Task, Priority, TaskStatus } from '@/types';

const priorityConfig: Record<Priority, { label: string; className: string }> = {
  LOW: { label: 'Low', className: 'bg-slate-100 text-slate-600' },
  MEDIUM: { label: 'Medium', className: 'bg-amber-100 text-amber-700' },
  HIGH: { label: 'High', className: 'bg-red-100 text-red-700' },
};

const statusConfig: Record<TaskStatus, { label: string; className: string }> = {
  PENDING: { label: 'Pending', className: 'bg-slate-100 text-slate-600' },
  IN_PROGRESS: { label: 'In Progress', className: 'bg-blue-100 text-blue-700' },
  COMPLETED: { label: 'Completed', className: 'bg-green-100 text-green-700' },
};

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onToggle: (task: Task) => Promise<void>;
}

export default function TaskCard({ task, onEdit, onDelete, onToggle }: TaskCardProps) {
  const [toggling, setToggling] = useState(false);
  const isCompleted = task.status === 'COMPLETED';

  async function handleToggle() {
    setToggling(true);
    try {
      await onToggle(task);
    } finally {
      setToggling(false);
    }
  }

  const due = task.dueDate ? new Date(task.dueDate) : null;
  const dueOverdue = due && !isCompleted && isPast(due) && !isToday(due);
  const dueSoon = due && !isCompleted && isToday(due);

  return (
    <div
      className={cn(
        'card p-4 flex gap-3 transition-all hover:shadow-md group',
        isCompleted && 'opacity-70',
      )}
    >
      {/* Toggle button */}
      <button
        onClick={handleToggle}
        disabled={toggling}
        className={cn(
          'mt-0.5 flex-shrink-0 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2',
          isCompleted ? 'text-green-500 hover:text-slate-400' : 'text-slate-300 hover:text-brand-500',
        )}
        title={isCompleted ? 'Mark pending' : 'Mark complete'}
      >
        {toggling ? (
          <Loader2 className="w-5 h-5 animate-spin text-slate-400" />
        ) : isCompleted ? (
          <CheckCircle2 className="w-5 h-5" />
        ) : (
          <Circle className="w-5 h-5" />
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3
            className={cn(
              'text-sm font-semibold text-slate-800 leading-snug',
              isCompleted && 'line-through text-slate-400',
            )}
          >
            {task.title}
          </h3>

          {/* Action buttons — shown on hover */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
            <button
              onClick={() => onEdit(task)}
              className="p-1.5 rounded-md text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition-all"
              title="Edit"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onDelete(task)}
              className="p-1.5 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all"
              title="Delete"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {task.description && (
          <p className="text-xs text-slate-500 mt-1 line-clamp-2">{task.description}</p>
        )}

        <div className="flex flex-wrap items-center gap-2 mt-2.5">
          {/* Status badge */}
          <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', statusConfig[task.status].className)}>
            {statusConfig[task.status].label}
          </span>

          {/* Priority badge */}
          <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', priorityConfig[task.priority].className)}>
            {priorityConfig[task.priority].label}
          </span>

          {/* Due date */}
          {due && (
            <span
              className={cn(
                'flex items-center gap-1 text-xs',
                dueOverdue ? 'text-red-600 font-medium' : dueSoon ? 'text-amber-600 font-medium' : 'text-slate-400',
              )}
            >
              {dueOverdue ? (
                <Clock className="w-3 h-3" />
              ) : (
                <Calendar className="w-3 h-3" />
              )}
              {dueOverdue ? 'Overdue · ' : dueSoon ? 'Due today · ' : ''}
              {format(due, 'MMM d, yyyy')}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
