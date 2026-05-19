const BASE = '/api/auth';

async function request<T>(path: string, body: object): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data as T;
}

export interface AuthResponse {
  token: string;
  email: string;
}

export const register = (email: string, password: string) =>
  request<AuthResponse>('/register', { email, password });

export const login = (email: string, password: string) =>
  request<AuthResponse>('/login', { email, password });

export const forgotPassword = (email: string) =>
  request<{ message: string }>('/forgot-password', { email });

export const resetPassword = (token: string, password: string) =>
  request<{ message: string }>('/reset-password', { token, password });
