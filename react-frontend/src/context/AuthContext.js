import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../config/api';

const STORAGE_KEYS = {
  user: 'lms_admin_user',
  token: 'lms_admin_token',
};

const AuthContext = createContext({
  user: null,
  token: null,
  authLoading: false,
  isAuthenticated: false,
  login: async () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.user);
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEYS.token));
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    if (token) {
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
      localStorage.setItem(STORAGE_KEYS.token, token);
    } else {
      delete api.defaults.headers.common.Authorization;
      localStorage.removeItem(STORAGE_KEYS.token);
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.user);
    }
  }, [user]);

  const login = async (identifier, password) => {
    setAuthLoading(true);
    try {
      const { data } = await api.post('/auth/login', { identifier, password });
      setUser(data.user);
      setToken(data.token);
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Unable to login';
      return { success: false, message };
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  const value = useMemo(() => ({
    user,
    token,
    authLoading,
    isAuthenticated: Boolean(user && token),
    login,
    logout,
  }), [user, token, authLoading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);


