'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import toast from 'react-hot-toast';
import { Plus, Search, Filter, X, SortDesc } from 'lucide-react';
import DashboardHeader from '@/components/ui/DashboardHeader';
import StatsBar from '@/components/ui/StatsBar';
import TaskCard from '@/components/tasks/TaskCard';
import TaskModal from '@/components/tasks/TaskModal';
import DeleteConfirmModal from '@/components/tasks/DeleteConfirmModal';
import EmptyState from '@/components/tasks/EmptyState';
import PaginationBar from '@/components/tasks/PaginationBar';
import TaskSkeleton from '@/components/ui/TaskSkeleton';
import { fetchTasks, createTask, updateTask, deleteTask, toggleTask } from '@/lib/tasks';
import type {
  Task,
  TaskStatus,
  Pagination,
  CreateTaskInput,
  UpdateTaskInput,
} from '@/types';
import { cn } from '@/lib/utils';

const STATUS_OPTIONS: { label: string; value: TaskStatus | '' }[] = [
  { label: 'All statuses', value: '' },
  { label: 'Pending', value: 'PENDING' },
  { label: 'In Progress', value: 'IN_PROGRESS' },
  { label: 'Completed', value: 'COMPLETED' },
];

const SORT_OPTIONS = [
  { label: 'Newest first', value: 'createdAt', order: 'desc' as const },
  { label: 'Oldest first', value: 'createdAt', order: 'asc' as const },
  { label: 'Due date', value: 'dueDate', order: 'asc' as const },
  { label: 'Title A–Z', value: 'title', order: 'asc' as const },
  { label: 'Priority', value: 'priority', order: 'desc' as const },
];

export default function DashboardPage() {
  // Data
  const [tasks, setTasks] = useState<Task[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [status, setStatus] = useState<TaskStatus | ''>('');
  const [page, setPage] = useState(1);
  const [sortIdx, setSortIdx] = useState(0);

  // Modals
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);

  // Debounce search
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 400);
    return () => clearTimeout(debounceRef.current);
  }, [search]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const sort = SORT_OPTIONS[sortIdx];
      const result = await fetchTasks({
        page,
        limit: 10,
        status: status || undefined,
        search: debouncedSearch || undefined,
        sortBy: sort.value,
        order: sort.order,
      });
      setTasks(result.tasks);
      setPagination(result.pagination);
    } catch {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [page, status, debouncedSearch, sortIdx]);

  useEffect(() => { load(); }, [load]);

  // Reset page when filters change
  useEffect(() => { setPage(1); }, [status, sortIdx]);

  // ─── Handlers ──────────────────────────────────────────────────────────────

  function openCreate() {
    setEditingTask(null);
    setTaskModalOpen(true);
  }

  function openEdit(task: Task) {
    setEditingTask(task);
    setTaskModalOpen(true);
  }

  async function handleSave(data: CreateTaskInput | UpdateTaskInput) {
    if (editingTask) {
      const updated = await updateTask(editingTask.id, data as UpdateTaskInput);
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
      toast.success('Task updated!');
    } else {
      const created = await createTask(data as CreateTaskInput);
      setTasks((prev) => [created, ...prev]);
      setPagination((p) => p ? { ...p, total: p.total + 1 } : p);
      toast.success('Task created!');
    }
  }

  async function handleToggle(task: Task) {
    const updated = await toggleTask(task.id);
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    toast.success(updated.status === 'COMPLETED' ? '✅ Marked complete' : 'Marked pending');
  }

  async function handleDelete() {
    if (!deletingTask) return;
    await deleteTask(deletingTask.id);
    setTasks((prev) => prev.filter((t) => t.id !== deletingTask.id));
    setPagination((p) => p ? { ...p, total: p.total - 1 } : p);
    toast.success('Task deleted');
  }

  const hasFilters = !!(status || debouncedSearch);

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Page title */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">My Tasks</h2>
            <p className="text-sm text-slate-500 mt-0.5">
              {pagination ? `${pagination.total} task${pagination.total !== 1 ? 's' : ''}` : '…'}
            </p>
          </div>
          <button className="btn-primary" onClick={openCreate}>
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New task</span>
            <span className="sm:hidden">New</span>
          </button>
        </div>

        {/* Stats */}
        {tasks.length > 0 && <StatsBar tasks={tasks} total={pagination?.total ?? 0} />}

        {/* Filter bar */}
        <div className="card p-4 flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              className="input pl-9 pr-8"
              placeholder="Search tasks…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Status filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
            <select
              className="input !py-2 pr-8"
              value={status}
              onChange={(e) => setStatus(e.target.value as TaskStatus | '')}
            >
              {STATUS_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <SortDesc className="w-4 h-4 text-slate-400 flex-shrink-0" />
            <select
              className="input !py-2 pr-8"
              value={sortIdx}
              onChange={(e) => setSortIdx(Number(e.target.value))}
            >
              {SORT_OPTIONS.map((o, i) => (
                <option key={i} value={i}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Active filters chips */}
        {hasFilters && (
          <div className="flex items-center gap-2 flex-wrap animate-fade-in">
            <span className="text-xs text-slate-500 font-medium">Filtering by:</span>
            {debouncedSearch && (
              <span className="inline-flex items-center gap-1 text-xs bg-brand-100 text-brand-700 px-2.5 py-1 rounded-full font-medium">
                &ldquo;{debouncedSearch}&rdquo;
                <button onClick={() => setSearch('')}><X className="w-3 h-3" /></button>
              </span>
            )}
            {status && (
              <span className="inline-flex items-center gap-1 text-xs bg-brand-100 text-brand-700 px-2.5 py-1 rounded-full font-medium">
                {STATUS_OPTIONS.find((o) => o.value === status)?.label}
                <button onClick={() => setStatus('')}><X className="w-3 h-3" /></button>
              </span>
            )}
          </div>
        )}

        {/* Task list */}
        <div className={cn('space-y-3', loading && 'opacity-60 pointer-events-none')}>
          {loading && tasks.length === 0 ? (
            <TaskSkeleton />
          ) : tasks.length === 0 ? (
            <EmptyState hasFilters={hasFilters} onAdd={openCreate} />
          ) : (
            tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={openEdit}
                onDelete={setDeletingTask}
                onToggle={handleToggle}
              />
            ))
          )}
        </div>

        {/* Pagination */}
        {pagination && pagination.totalPages > 1 && (
          <PaginationBar pagination={pagination} onPage={setPage} />
        )}
      </main>

      {/* Modals */}
      <TaskModal
        open={taskModalOpen}
        onClose={() => setTaskModalOpen(false)}
        onSave={handleSave}
        task={editingTask}
      />
      <DeleteConfirmModal
        open={!!deletingTask}
        taskTitle={deletingTask?.title ?? ''}
        onClose={() => setDeletingTask(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
