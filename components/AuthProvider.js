'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY_USERS = 'site-users';
const STORAGE_KEY_SESSION = 'site-session';

const ROLE_RANK = { student: 0, teacher: 1, admin: 2 };

function rankOf(role) {
  return ROLE_RANK[role] ?? -1;
}

export function canAccess(userRole, requiredRole) {
  if (!userRole || !requiredRole) return false;
  return rankOf(userRole) >= rankOf(requiredRole);
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = () => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY_USERS);
        const sessionRaw = window.localStorage.getItem(STORAGE_KEY_SESSION);
        const storedUsers = raw ? JSON.parse(raw) : [];
        setUsers(storedUsers);
        if (sessionRaw) {
          const session = JSON.parse(sessionRaw);
          const found = storedUsers.find((u) => u.email === session.email);
          if (found) setUser(found);
        }
      } catch (e) {
        // ignore malformed storage
      }
      setLoading(false);
    };
    load();
  }, []);

  useEffect(() => {
    if (!loading && user) {
      window.localStorage.setItem(STORAGE_KEY_SESSION, JSON.stringify(user));
    }
  }, [loading, user]);

  const register = (name, email, password) => {
    setError(null);
    if (!name || !email || !password) {
      setError('Vui lòng điền đầy đủ thông tin. / Please fill in all fields.');
      return false;
    }
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      setError('Email đã được đăng ký. / Email already registered.');
      return false;
    }
    const newUser = { id: 'u-' + Date.now(), name, email, password, role: 'student', createdAt: new Date().toISOString() };
    const next = [...users, newUser];
    setUsers(next);
    window.localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(next));
    setUser(newUser);
    return true;
  };

  const login = (email, password) => {
    setError(null);
    if (!email || !password) {
      setError('Vui lòng nhập email và mật khẩu. / Please enter email and password.');
      return false;
    }
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!found || found.password !== password) {
      setError('Email hoặc mật khẩu không đúng. / Invalid email or password.');
      return false;
    }
    setUser(found);
    return true;
  };

  const logout = () => {
    setUser(null);
    window.localStorage.removeItem(STORAGE_KEY_SESSION);
  };

  const value = useMemo(
    () => ({ user, users, loading, error, login, register, logout, canAccess }),
    [user, users, loading, error, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
