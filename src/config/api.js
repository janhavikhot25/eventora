import { ENV_CONFIG } from './env.js';

export const API_BASE_URL = ENV_CONFIG.apiBaseUrl;
export const API_TIMEOUT_MS = ENV_CONFIG.apiTimeoutMs;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    SIGNUP: '/auth/signup',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
  },
  EVENTS: {
    LIST: '/events',
    DETAIL: (eventId) => `/events/${encodeURIComponent(eventId)}`,
  },
  SAVED: {
    LIST: '/saved-events',
    TOGGLE: (eventId) => `/saved-events/${encodeURIComponent(eventId)}/toggle`,
  },
  BOOKINGS: {
    LIST: '/bookings',
    CREATE: '/bookings',
    DELETE: (bookingId) => `/bookings/${encodeURIComponent(bookingId)}`,
  },
  PAYMENTS: {
    PROCESS: '/payments/process',
  },
  TRANSACTIONS: {
    LIST: '/transactions',
  },
};

export function buildApiUrl(endpoint, baseUrl = API_BASE_URL) {
  const cleanBase = String(baseUrl || '').replace(/\/+$/, '');
  if (!cleanBase) throw new Error('VITE_API_BASE_URL must be set when seed data is disabled.');
  const cleanPath = String(endpoint || '').startsWith('/')
    ? endpoint
    : `/${endpoint}`;
  return `${cleanBase}${cleanPath}`;
}
