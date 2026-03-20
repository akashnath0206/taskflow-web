import { api } from './api';
import type { Task, TaskFilters, TasksResponse, CreateTaskInput, UpdateTaskInput } from '@/types';

export async function fetchTasks(filters: TaskFilters = {}): Promise<TasksResponse> {
  const params: Record<string, string | number> = {};
  if (filters.status) params.status = filters.status;
  if (filters.search) params.search = filters.search;
  if (filters.page) params.page = filters.page;
  if (filters.limit) params.limit = filters.limit;
  if (filters.sortBy) params.sortBy = filters.sortBy;
  if (filters.order) params.order = filters.order;

  const { data } = await api.get('/tasks', { params });
  return data.data as TasksResponse;
}

export async function fetchTask(id: string): Promise<Task> {
  const { data } = await api.get(`/tasks/${id}`);
  return data.data.task as Task;
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
  const { data } = await api.post('/tasks', input);
  return data.data.task as Task;
}

export async function updateTask(id: string, input: UpdateTaskInput): Promise<Task> {
  const { data } = await api.patch(`/tasks/${id}`, input);
  return data.data.task as Task;
}

export async function deleteTask(id: string): Promise<void> {
  await api.delete(`/tasks/${id}`);
}

export async function toggleTask(id: string): Promise<Task> {
  const { data } = await api.patch(`/tasks/${id}/toggle`);
  return data.data.task as Task;
}
