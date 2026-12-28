import { createContext, useCallback, useContext, useState } from 'react';

const SESSION_KEY = 'sgr_session_v1';

const loadSession = () => {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY) || window.sessionStorage.getItem(SESSION_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Ignore storage read errors
  }
  return null;
};

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(loadSession);

  const login = useCallback((account, remember = true) => {
    const sessionUser = {
      id: account.id,
      name: account.name,
      email: account.email,
      role: account.role,
      departmentId: account.departmentId ?? null,
    };
    setUser(sessionUser);
    try {
      const serialized = JSON.stringify(sessionUser);
      if (remember) {
        window.localStorage.setItem(SESSION_KEY, serialized);
        window.sessionStorage.removeItem(SESSION_KEY);
      } else {
        window.sessionStorage.setItem(SESSION_KEY, serialized);
        window.localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const updateSessionUser = useCallback((updates) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...updates };
      try {
        const serialized = JSON.stringify(next);
        if (window.localStorage.getItem(SESSION_KEY)) {
          window.localStorage.setItem(SESSION_KEY, serialized);
        } else {
          window.sessionStorage.setItem(SESSION_KEY, serialized);
        }
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try {
      window.localStorage.removeItem(SESSION_KEY);
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        updateSessionUser,
        isAuthenticated: Boolean(user),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
