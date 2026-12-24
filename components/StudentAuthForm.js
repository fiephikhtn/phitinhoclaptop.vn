'use client';

import { useState } from 'react';
import { useAuth } from './AuthProvider';
import { useLanguage } from '../lang/LanguageProvider';
import { studentPath } from '../lang/paths';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { getRedirect, clearRedirect } from './redirectStore';
import { validateForm } from './validation';
import FieldError from './FieldError';
import { useNotification } from './NotificationProvider';
import notifications from '../data/notifications.json';

export default function StudentAuthForm({ mode }) {
  const isRegister = mode === 'register';
  const { login, register, logout, user, loading, error } = useAuth();
  const { lang, t } = useLanguage();
  const { notify } = useNotification();
  const router = useRouter();
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState('error');
  const [fieldErrors, setFieldErrors] = useState({});
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (user) {
      setMessage(`Chào mừng ${user.name}! Bạn đã đăng nhập với tư cách ${user.role}. / Welcome ${user.name}! You are logged in as ${user.role}.`);
      setMessageType('success');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [user]);

  const getMessage = (key) => {
    const segments = key.split('.');
    let node = t;
    for (const seg of segments) {
      if (node == null || typeof node !== 'object') return key;
      node = node[seg];
    }
    if (typeof node === 'function') return node;
    return node == null ? key : String(node);
  };

  const resolveNotification = (lang, key) => {
    const segments = key.split('.');
    let node = notifications[lang] || notifications.en;
    for (const seg of segments) {
      if (node == null || typeof node !== 'object') return key;
      node = node[seg];
    }
    return node == null ? key : String(node);
  };

  const fieldRules = {
    email: [{ type: 'required' }, { type: 'email' }],
    password: [{ type: 'required' }],
    ...(isRegister ? { name: [{ type: 'required' }], password: [{ type: 'required' }, { type: 'minLength', min: 6 }] } : {}),
  };

  const clearFieldError = (field) => {
    setFieldErrors((prev) => {
      if (!(field in prev)) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage(null);
    setFieldErrors({});

    const values = isRegister ? { name, email, password } : { email, password };
    const { errors, valid } = validateForm(values, fieldRules, lang, getMessage);

    if (!valid) {
      setFieldErrors(errors);
      notify(resolveNotification(lang, 'form.validationError'), {
        type: 'error',
        title: resolveNotification(lang, 'form.validationError'),
      });
      return;
    }

    if (isRegister) {
      const ok = register(name, email, password);
      if (ok) router.push('/');
      return;
    }
    // Login: delegate to auth, which fires a system notification on success/failure.
    const ok = login(email, password);
    if (ok) {
      const target = getRedirect();
      clearRedirect();
      router.push(target || studentPath(lang, 'downloads'));
    }
  };

  const handleLogout = () => {
    logout();
    setMessage(null);
  };

  if (user) {
    return (
      <section>
        <h1>{t.pageTitle.login}</h1>
        <p>{message}</p>
        <button className="auth-button" type="button" onClick={handleLogout}>
          Đăng xuất / Log out
        </button>
        <p className="auth-notice" role="note">
          Tài khoản được lưu trong trình duyệt (localStorage) chỉ làm demo. / Accounts are stored in the browser (localStorage) for demo only.
        </p>
      </section>
    );
  }

  const heading = isRegister ? t.pageTitle.register : t.pageTitle.login;

  return (
    <>
      <section>
        <h1>{heading}</h1>
        <p>Đăng ký hoặc đăng nhập để truy cập trang tải về tài liệu riêng. / Register or sign in to access the private download page.</p>
        {message && (
          <p className={`auth-notice ${messageType}`} role="note">{message}</p>
        )}
        {!message && error && (
          <p className="auth-notice error" role="alert">{error}</p>
        )}
      </section>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {isRegister && (
          <label>
            {t.contactForm.name}
            <input
              name="name"
              type="text"
              autoComplete="off"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                clearFieldError('name');
              }}
              disabled={loading}
              aria-invalid={!!fieldErrors.name}
              aria-describedby={fieldErrors.name ? 'error-name' : undefined}
            />
            <FieldError id="error-name" message={fieldErrors.name} />
          </label>
        )}
        <label>
          {t.contactForm.email}
          <input
            name="email"
            type="email"
            autoComplete="off"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError('email');
            }}
            disabled={loading}
            aria-invalid={!!fieldErrors.email}
            aria-describedby={fieldErrors.email ? 'error-email' : undefined}
          />
          <FieldError id="error-email" message={fieldErrors.email} />
        </label>
        <label>
          Mật khẩu / Password
          <span className="auth-password-field">
            <input
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="off"
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                clearFieldError('password');
              }}
              disabled={loading}
              aria-invalid={!!fieldErrors.password}
              aria-describedby={fieldErrors.password ? 'error-password' : undefined}
            />
            <button
              type="button"
              className="auth-password-toggle"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Ẩn mật khẩu / Hide password' : 'Hiện mật khẩu / Show password'}
              aria-pressed={showPassword}
            >
              {showPassword ? (
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 5c-5 0-9 4-9 7 0 1.5.4 2.9 1.1 4.1l1.4 1.4c1.1-1 2.2-2.1 3.3-2.9M12 5c2 0 3.9.7 5.5 1.9l2 1.7c.9.8 1.5 1.9 1.9 3.1 0 3-4 7-9 7-1.4 0-2.7-.3-3.9-.8l-1.4-1.4c1.1-1 2.2-2.1 3.3-2.9M12 8a4 4 0 0 0-4 4c0 1.3.6 2.5 1.6 3.3M12 8a4 4 0 0 1 4 4c0 1.3-.6 2.5-1.6 3.3M2 2l20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><circle cx="12" cy="12" r="2.8" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
              )}
            </button>
          </span>
          <FieldError id="error-password" message={fieldErrors.password} />
        </label>
        <button className="auth-button" type="submit" disabled={loading}>
          {isRegister ? 'Tạo tài khoản / Create account' : 'Đăng nhập / Log in'}
        </button>
        {!isRegister && (
          <p className="auth-notice" role="note">
            Chưa có tài khoản? <a href={studentPath(lang, 'register')}>Đăng ký tại đây / Register here</a>.
          </p>
        )}
        {isRegister && (
          <p className="auth-notice" role="note">
            Đã có tài khoản? <a href={studentPath(lang, 'login')}>Đăng nhập tại đây / Log in here</a>.
          </p>
        )}
      </form>
    </>
  );
}
