import { API_BASE_URL, API_TIMEOUT_MS, buildApiUrl } from '../config/api.js';

const TOKEN_STORAGE_KEY = 'eventra_auth_token_v1';

let unauthorizedListener = null;

export function registerUnauthorizedHandler(handler) {
  unauthorizedListener = typeof handler === 'function' ? handler : null;
}

export function getAuthToken() {
  try {
    return (
      localStorage.getItem(TOKEN_STORAGE_KEY) ||
      sessionStorage.getItem(TOKEN_STORAGE_KEY) ||
      null
    );
  } catch {
    return null;
  }
}

export function setAuthToken(token, rememberMe = true) {
  try {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    if (token) {
      const storage = rememberMe ? localStorage : sessionStorage;
      storage.setItem(TOKEN_STORAGE_KEY, token);
    }
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function clearAuthToken() {
  try {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export class ApiError extends Error {
  constructor(message, { status = 0, code = 'API_ERROR', details = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function normalizeApiError(err) {
  if (err instanceof ApiError) return err;

  if (err?.name === 'AbortError') {
    return new ApiError('Request timed out while waiting for the server.', {
      status: 408,
      code: 'TIMEOUT',
    });
  }

  if (err instanceof TypeError) {
    return new ApiError(
      'Unable to reach the backend server. Check your internet connection, backend availability, or CORS configuration.',
      { status: 0, code: 'NETWORK_OR_CORS' }
    );
  }

  if (err?.message?.includes('VITE_API_BASE_URL')) {
    return new ApiError(err.message, { status: 0, code: 'CONFIGURATION' });
  }

  return new ApiError(err?.message || 'Unexpected error communicating with the server.', {
    status: err?.status || 500,
    code: 'UNKNOWN',
  });
}

async function request(endpoint, options = {}) {
  const {
    method = 'GET',
    body,
    headers = {},
    timeoutMs = API_TIMEOUT_MS,
    signal: externalSignal,
    baseUrl = API_BASE_URL,
    skipAuth = false,
  } = options;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  if (externalSignal) {
    if (externalSignal.aborted) controller.abort();
    else externalSignal.addEventListener('abort', () => controller.abort(), { once: true });
  }

  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  const finalHeaders = new Headers(headers);

  if (!isFormData && body !== undefined && !finalHeaders.has('Content-Type')) {
    finalHeaders.set('Content-Type', 'application/json');
  }

  if (!skipAuth) {
    const token = getAuthToken();
    if (token && !finalHeaders.has('Authorization')) {
      finalHeaders.set('Authorization', `Bearer ${token}`);
    }
  }

  try {
    const response = await fetch(buildApiUrl(endpoint, baseUrl), {
      method,
      headers: finalHeaders,
      body:
        body === undefined
          ? undefined
          : isFormData
          ? body
          : typeof body === 'string'
          ? body
          : JSON.stringify(body),
      signal: controller.signal,
    });

    const contentType = response.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');
    const payload = isJson
      ? await response.json().catch(() => null)
      : await response.text().catch(() => '');

    if (!response.ok) {
      if (response.status === 401 && unauthorizedListener) {
        clearAuthToken();
        unauthorizedListener();
      }
      if (response.status === 401 && typeof window !== 'undefined') {
        window.dispatchEvent(new Event('eventra:unauthorized'));
      }
      const message =
        (payload && typeof payload === 'object' && (payload.message || payload.error)) ||
        (typeof payload === 'string' && payload.trim()) ||
        `Server responded with status ${response.status}.`;
      throw new ApiError(message, {
        status: response.status,
        code: response.status === 401 ? 'UNAUTHORIZED' : 'HTTP_ERROR',
        details: payload,
      });
    }

    return payload;
  } catch (err) {
    throw normalizeApiError(err);
  } finally {
    clearTimeout(timer);
  }
}

export const apiClient = {
  request,
  get: (endpoint, options) => request(endpoint, { ...options, method: 'GET' }),
  post: (endpoint, body, options) => request(endpoint, { ...options, method: 'POST', body }),
  put: (endpoint, body, options) => request(endpoint, { ...options, method: 'PUT', body }),
  patch: (endpoint, body, options) => request(endpoint, { ...options, method: 'PATCH', body }),
  del: (endpoint, options) => request(endpoint, { ...options, method: 'DELETE' }),
};
