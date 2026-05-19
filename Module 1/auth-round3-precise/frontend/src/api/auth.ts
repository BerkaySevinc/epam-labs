const API_BASE = 'http://localhost:4000/api/auth';

interface AuthResponse {
  token: string;
  user: { id: number; email: string };
}

interface ApiResult<T> {
  data?: T;
  error?: string;
}

async function request<T>(path: string, body: unknown): Promise<ApiResult<T>> {
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    if (!response.ok) {
      return { error: data?.message || 'Server error' };
    }
    return { data };
  } catch (error) {
    return { error: 'Network error. Check backend availability.' };
  }
}

export function register(email: string, password: string) {
  return request<AuthResponse>('/register', { email, password });
}

export function login(email: string, password: string) {
  return request<AuthResponse>('/login', { email, password });
}

export function requestPasswordReset(email: string) {
  return request<{ message: string }>('/password-reset/request', { email });
}

export function confirmPasswordReset(token: string, password: string) {
  return request<{ message: string }>('/password-reset/confirm', { token, password });
}
