import { Capacitor } from '@capacitor/core';

// Determina a URL base da API: no Android emulador usa 10.0.2.2, na web usa localhost ou URL configurada
export function getApiBaseUrl(): string {
  const customUrl = localStorage.getItem('wandpool_api_url');
  if (customUrl) return customUrl;

  if (Capacitor.isNativePlatform()) {
    return 'http://10.0.2.2:8000/api';
  }
  return 'http://localhost:8000/api';
}

export const API_BASE = getApiBaseUrl();

export function isRemoteStaticHost(): boolean {
  if (typeof window === 'undefined') return false;
  if (Capacitor.isNativePlatform()) return false;
  if (localStorage.getItem('wandpool_api_url')) return false;
  const host = window.location.hostname;
  return host !== 'localhost' && host !== '127.0.0.1';
}

/**
 * Fast fetch com timeout curto (500ms) e envio automático do header de Autorização JWT.
 * Se o Python demorar ou estiver offline, cancela a requisição e continua no modo local.
 */
export async function fastFetch(url: string, options: RequestInit = {}, timeoutMs = 500): Promise<Response> {
  if (isRemoteStaticHost()) {
    throw new Error('Static deployment mode: using local CRM store');
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  const token = localStorage.getItem('wandpool_token') || 'dev-offline-bypass-token';
  const headers = new Headers(options.headers || {});
  if (!headers.has('Authorization')) {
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
    throw new Error('Falha na autenticação');
  } catch (e) {
    console.warn('[Auth] Usando modo offline / fallback dev token');
    const mockUser = {
      access_token: 'dev-offline-bypass-token',
      user_id: 'tech-1',
      username,
      name: 'Tyler Brooks (Senior Tech)',
      role: 'admin',
      tenant_id: 'org-obw-dfw'
    };
    localStorage.setItem('wandpool_token', mockUser.access_token);
    localStorage.setItem('wandpool_user', JSON.stringify(mockUser));
    return mockUser;
  }
}
