import { api, setAccessToken, clearAccessToken } from './api';
import type { User } from '@/types';

export async function register(email: string, username: string, password: string) {
  const { data } = await api.post('/auth/register', { email, username, password });
  return data.data.user as User;
}

export async function login(email: string, password: string) {
  const { data } = await api.post('/auth/login', { email, password });
  setAccessToken(data.data.accessToken as string);
  return data.data.user as User;
}

export async function logout() {
  try {
    await api.post('/auth/logout');
  } finally {
    clearAccessToken();
  }
}

export async function getMe() {
  const { data } = await api.get('/auth/me');
  return data.data.user as User;
}
