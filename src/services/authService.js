import { isSeedDataEnabled } from '../config/env.js';
import { API_ENDPOINTS } from '../config/api.js';
import { apiClient, setAuthToken, clearAuthToken, getAuthToken } from './apiClient.js';

const SESSION_KEY = 'eventra_demo_session_v1';
const USERS_KEY = 'eventra_demo_users_v1';

const DEFAULT_DEMO_USERS = [
  {
    id: 'usr-demo-1',
    fullName: 'Aarav Mehta',
    email: 'demo@eventra.in',
    password: 'eventra123',
    role: 'Event Explorer',
  },
];

function readStoredUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return DEFAULT_DEMO_USERS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_DEMO_USERS;
  } catch {
    return DEFAULT_DEMO_USERS;
  }
}

export function readStoredSession() {
  try {
    const raw =
      localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function writeStoredSession(sessionUser, rememberMe = true) {
  try {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    if (sessionUser) {
      const target = rememberMe ? localStorage : sessionStorage;
      target.setItem(SESSION_KEY, JSON.stringify(sessionUser));
    }
  } catch {
    // Safe fallback in memory
  }
}

export function ensureSeedUsers() {
  if (!isSeedDataEnabled()) return;
  try {
    if (!localStorage.getItem(USERS_KEY)) {
      localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_DEMO_USERS));
    }
  } catch {
    // Ignore storage failures
  }
}

export async function loginRequest({ email, password, rememberMe = true }) {
  const normalizedEmail = email.trim().toLowerCase();

  if (isSeedDataEnabled()) {
    const users = readStoredUsers();
    const existing = users.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (existing) {
      if (existing.password !== password) {
        return {
          ok: false,
          error: 'Incorrect password for this demo account.',
        };
      }
      const sessionUser = {
        id: existing.id,
        fullName: existing.fullName,
        email: existing.email,
      };
      writeStoredSession(sessionUser, rememberMe);
      return { ok: true, data: { user: sessionUser } };
    }

    const derivedName = normalizedEmail
      .split('@')[0]
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

    const newDemoUser = {
      id: `usr-${Date.now()}`,
      fullName: derivedName || 'Guest Explorer',
      email: normalizedEmail,
      password,
    };

    try {
      localStorage.setItem(USERS_KEY, JSON.stringify([...users, newDemoUser]));
    } catch {
      // Ignore storage failure
    }

    const sessionUser = {
      id: newDemoUser.id,
      fullName: newDemoUser.fullName,
      email: newDemoUser.email,
    };
    writeStoredSession(sessionUser, rememberMe);
    return { ok: true, data: { user: sessionUser } };
  }

  // Live backend mode
  try {
    const res = await apiClient.post(
      API_ENDPOINTS.AUTH.LOGIN,
      { email: normalizedEmail, password },
      { skipAuth: true }
    );
    const token = res?.token || res?.accessToken;
    const apiUser = res?.user || res?.data?.user || { email: normalizedEmail, fullName: normalizedEmail };
    if (token) setAuthToken(token, rememberMe);
    writeStoredSession(apiUser, rememberMe);
    return { ok: true, data: { user: apiUser, token } };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

export async function signupRequest({ fullName, email, password }) {
  const normalizedEmail = email.trim().toLowerCase();

  if (isSeedDataEnabled()) {
    const users = readStoredUsers();
    const alreadyExists = users.some(
      (u) => u.email.toLowerCase() === normalizedEmail
    );

    if (alreadyExists) {
      return {
        ok: false,
        error: 'An account with this email already exists. Please log in instead.',
      };
    }

    const newUser = {
      id: `usr-${Date.now()}`,
      fullName: fullName.trim(),
      email: normalizedEmail,
      password,
    };

    try {
      localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    } catch {
      // Ignore storage failure
    }

    const sessionUser = {
      id: newUser.id,
      fullName: newUser.fullName,
      email: newUser.email,
    };
    writeStoredSession(sessionUser, true);
    return { ok: true, data: { user: sessionUser } };
  }

  // Live backend mode
  try {
    const res = await apiClient.post(
      API_ENDPOINTS.AUTH.SIGNUP,
      { fullName: fullName.trim(), email: normalizedEmail, password },
      { skipAuth: true }
    );
    const token = res?.token || res?.accessToken;
    const apiUser = res?.user || res?.data?.user || { fullName: fullName.trim(), email: normalizedEmail };
    if (token) setAuthToken(token, true);
    writeStoredSession(apiUser, true);
    return { ok: true, data: { user: apiUser, token } };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

export async function verifySessionRequest() {
  if (isSeedDataEnabled()) {
    return { ok: true, data: { user: readStoredSession() } };
  }
  const token = getAuthToken();
  if (!token) {
    return { ok: true, data: { user: null } };
  }
  try {
    const res = await apiClient.get(API_ENDPOINTS.AUTH.ME);
    const apiUser = res?.user || res?.data?.user || res;
    writeStoredSession(apiUser, true);
    return { ok: true, data: { user: apiUser } };
  } catch (err) {
    clearAuthToken();
    writeStoredSession(null);
    return { ok: false, error: err.message };
  }
}

export async function logoutRequest() {
  if (!isSeedDataEnabled() && getAuthToken()) {
    try {
      await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    } catch {
      // Clear local session regardless of logout endpoint errors
    }
  }
  clearAuthToken();
  writeStoredSession(null);
}
