import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { isSeedDataEnabled } from '../config/env';
import { registerUnauthorizedHandler } from '../services/apiClient';
import {
  readStoredSession,
  ensureSeedUsers,
  loginRequest,
  signupRequest,
  verifySessionRequest,
  logoutRequest,
} from '../services/authService';

/**
 * Authentication Context supporting:
 * - Seed Mode (VITE_ENABLE_SEED_DATA=true): local frontend demo sessions
 * - Backend Mode (VITE_ENABLE_SEED_DATA=false): token-based backend API auth
 */
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStoredSession());
  const [loading, setLoading] = useState(() => !isSeedDataEnabled());
  const [sessionExpired, setSessionExpired] = useState(false);

  useEffect(() => {
    if (isSeedDataEnabled()) {
      ensureSeedUsers();
      setLoading(false);
      return;
    }

    let cancelled = false;
    verifySessionRequest().then((res) => {
      if (cancelled) return;
      if (!res.ok) {
        setUser(null);
        setSessionExpired(true);
      } else if (res.data?.user) {
        setUser(res.data.user);
      }
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    registerUnauthorizedHandler(() => {
      setUser(null);
      setSessionExpired(true);
    });
    return () => registerUnauthorizedHandler(null);
  }, []);

  const login = useCallback(async ({ email, password, rememberMe = true }) => {
    setSessionExpired(false);
    const res = await loginRequest({ email, password, rememberMe });
    if (res.ok) {
      setUser(res.data.user);
    }
    return res;
  }, []);

  const signup = useCallback(async ({ fullName, email, password }) => {
    setSessionExpired(false);
    const res = await signupRequest({ fullName, email, password });
    if (res.ok) {
      setUser(res.data.user);
    }
    return res;
  }, []);

  const logout = useCallback(async () => {
    setSessionExpired(false);
    await logoutRequest();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        loading,
        sessionExpired,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
