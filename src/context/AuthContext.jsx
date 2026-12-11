import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { isSeedDataEnabled } from '../config/env.js';
import { loginRequest, signupRequest, verifySessionRequest, logoutRequest, ensureSeedUsers, readStoredSession } from '../services/authService.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStoredSession());
  const [loading, setLoading] = useState(!isSeedDataEnabled());

  useEffect(() => {
    const handleUnauthorized = () => {
      setUser(null);
      setLoading(false);
    };
    window.addEventListener('eventra:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('eventra:unauthorized', handleUnauthorized);
  }, []);

  useEffect(() => {
    let active = true;
    ensureSeedUsers();
    if (isSeedDataEnabled()) { setLoading(false); return () => { active = false; }; }
    verifySessionRequest().then((result) => {
      if (!active) return;
      setUser(result.ok ? result.data.user : null);
      setLoading(false);
    });
    return () => { active = false; };
  }, []);

  const login = useCallback(async (credentials) => {
    const result = await loginRequest(credentials);
    if (result.ok) setUser(result.data.user);
    return result.ok ? { ok: true, user: result.data.user } : result;
  }, []);

  const signup = useCallback(async (details) => {
    const result = await signupRequest(details);
    if (result.ok) setUser(result.data.user);
    return result.ok ? { ok: true, user: result.data.user } : result;
  }, []);

  const logout = useCallback(async () => {
    await logoutRequest();
    setUser(null);
  }, []);

  return <AuthContext.Provider value={{ user, isAuthenticated: Boolean(user), loading, login, signup, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside an AuthProvider');
  return context;
}
