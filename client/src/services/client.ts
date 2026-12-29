import { Capacitor } from '@capacitor/core';

export function getApiBaseUrl(): string {
  const envUrl = (import.meta.env.VITE_API_BASE_URL || '').trim();
  if (envUrl) return envUrl.replace(/\/+$/, '');

  if (import.meta.env.DEV) {
    const customUrl = localStorage.getItem('wandpool_api_url');
    if (customUrl) return customUrl.replace(/\/+$/, '');
    if (Capacitor.isNativePlatform()) {
      return 'http://10.0.2.2:8000/api';
    }
    return 'http://localhost:8000/api';
  }

  return '';
}

export const API_BASE = getApiBaseUrl();

export function isRemoteStaticHost(): boolean {
  if (!API_BASE) return true;
  if (typeof window === 'undefined') return false;
  if (Capacitor.isNativePlatform()) return false;
  if (import.meta.env.DEV && localStorage.getItem('wandpool_api_url')) return false;
  const host = window.location.hostname;
  return host !== 'localhost' && host !== '127.0.0.1';
}

export function getStoredAuthToken(): string | null {
  try {
    const token = localStorage.getItem('wandpool_token');
    if (!token) return null;
    if (!import.meta.env.DEV && token === 'dev-offline-bypass-token') {
      localStorage.removeItem('wandpool_token');
      localStorage.removeItem('wandpool_user');
      return null;
    }
    return token;
  } catch {
    return null;
  }
}

export function logoutUser(): void {
  try {
    localStorage.removeItem('wandpool_token');
    localStorage.removeItem('wandpool_user');
  } catch {
    // ignore
  }
}

/**
 * Fast fetch com timeout curto e envio automático do header de Autorização JWT quando autenticado.
 */
export async function fastFetch(url: string, options: RequestInit = {}, timeoutMs = 1500): Promise<Response> {
  if (!API_BASE || isRemoteStaticHost()) {
    throw new Error('Static deployment mode: API URL not configured');
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  const token = getStoredAuthToken();
  const headers = new Headers(options.headers || {});
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  if (!headers.has('Content-Type') && options.body && typeof options.body === 'string') {
    headers.set('Content-Type', 'application/json');
  }

  try {
    const res = await fetch(url, {
      ...options,
      headers,
      signal: controller.signal
    });
    clearTimeout(timer);
    return res;
  } catch (err) {
    clearTimeout(timer);
    throw err;
  }
}

export async function loginUser(username: string, password: string): Promise<any> {
  if (!API_BASE) {
    if (import.meta.env.DEV) {
      const devUser = {
        access_token: 'dev-offline-bypass-token',
        user_id: 'tech-1',
        username,
        name: 'Tyler Brooks (Dev Offline)',
        role: 'admin',
        tenant_id: 'org-obw-dfw'
      };
      localStorage.setItem('wandpool_token', devUser.access_token);
      localStorage.setItem('wandpool_user', JSON.stringify(devUser));
      return devUser;
    }
    throw new Error('API server not configured for production authentication.');
  }

  try {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    if (res.ok) {
      const data = await res.json();
      if (data.access_token) {
        localStorage.setItem('wandpool_token', data.access_token);
        localStorage.setItem('wandpool_user', JSON.stringify(data));
      }
      return data;
    }

    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.detail || 'Invalid email or password.');
  } catch (err) {
    if (import.meta.env.DEV && err instanceof TypeError) {
      console.warn('[Auth] Backend local indisponível — usando sessão DEV local');
      const devUser = {
        access_token: 'dev-offline-bypass-token',
        user_id: 'tech-1',
        username,
        name: 'Tyler Brooks (Dev Offline)',
        role: 'admin',
        tenant_id: 'org-obw-dfw'
      };
      localStorage.setItem('wandpool_token', devUser.access_token);
      localStorage.setItem('wandpool_user', JSON.stringify(devUser));
      return devUser;
    }
    throw err instanceof Error ? err : new Error('Authentication failed.');
  }
}
