'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../lang/LanguageProvider';
import { studentPath } from '../lang/paths';
import { useNotification } from './NotificationProvider';
import { canAccess, ROLE_RANK, rankOf } from './authUtils';

import seedUsers from '../data/user.json';
import notifications from '../data/notifications.json';

// Re-exported so existing imports from './AuthProvider' keep working.
export { canAccess, ROLE_RANK, rankOf };

const STORAGE_KEY_USERS = 'site-users';
const STORAGE_KEY_SESSION = 'site-session';

function resolveNotifyMessage(lang, key, params = {}) {
  const segments = key.split('.');
  let node = notifications[lang] || notifications.en;
  for (const seg of segments) {
    if (node == null || typeof node !== 'object') return key;
    node = node[seg];
  }
  if (node == null) return key;
  let message = typeof node === 'function' ? node() : String(node);
  for (const [k, v] of Object.entries(params)) {
    message = message.replace(new RegExp(`{${k}}`, 'g'), v);
  }
  return message;
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const router = useRouter();
  const { lang } = useLanguage();
  const { notify } = useNotification();
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = () => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY_USERS);
        const sessionRaw = window.localStorage.getItem(STORAGE_KEY_SESSION);
        const storedUsers = raw ? JSON.parse(raw) : null;
        const byEmail = new Map();
        seedUsers.forEach((u) => byEmail.set(u.email.toLowerCase(), u));
        (storedUsers || []).forEach((u) => {
          if (!byEmail.has(u.email.toLowerCase())) byEmail.set(u.email.toLowerCase(), u);
        });
        const usersList = Array.from(byEmail.values());
        setUsers(usersList);
        window.localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(usersList));
        if (sessionRaw) {
          const session = JSON.parse(sessionRaw);
          const found = usersList.find((u) => u.email.toLowerCase() === session.email.toLowerCase());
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
      setError(resolveNotifyMessage(lang, 'auth.missingFields'));
      notify(resolveNotifyMessage(lang, 'auth.missingFields'), { type: 'error', title: resolveNotifyMessage(lang, 'form.validationError') });
      return false;
    }
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      setError(resolveNotifyMessage(lang, 'auth.emailAlreadyRegistered'));
      notify(resolveNotifyMessage(lang, 'auth.emailAlreadyRegistered'), { type: 'error', title: resolveNotifyMessage(lang, 'form.validationError') });
      return false;
    }
    const newUser = { id: 'u-' + Date.now(), name, email, password, role: 'student', createdAt: new Date().toISOString() };
    const next = [...users, newUser];
    setUsers(next);
    window.localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(next));
    setUser(newUser);
    notify(resolveNotifyMessage(lang, 'auth.registerSuccess'), { type: 'success', title: resolveNotifyMessage(lang, 'form.success') });
    return true;
  };

  const login = (email, password) => {
    setError(null);
    if (!email || !password) {
      setError(resolveNotifyMessage(lang, 'auth.missingFields'));
      notify(resolveNotifyMessage(lang, 'auth.missingFields'), { type: 'error', title: resolveNotifyMessage(lang, 'form.validationError') });
      return false;
    }
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!found || found.password !== password) {
      setError(resolveNotifyMessage(lang, 'auth.invalidCredentials'));
      notify(resolveNotifyMessage(lang, 'auth.invalidCredentials'), { type: 'error', title: resolveNotifyMessage(lang, 'form.validationError') });
      return false;
    }
    setUser(found);
    notify(resolveNotifyMessage(lang, 'auth.loginSuccess'), { type: 'success', title: resolveNotifyMessage(lang, 'form.success') });
    return true;
  };

  const logout = () => {
    setUser(null);
    window.localStorage.removeItem(STORAGE_KEY_SESSION);
    router.push(studentPath(lang, 'login'));
    notify(resolveNotifyMessage(lang, 'auth.logout'), { type: 'info', title: resolveNotifyMessage(lang, 'form.success') });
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
