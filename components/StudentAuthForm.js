'use client';

import { useState } from 'react';
import { useAuth } from './AuthProvider';
import { useLanguage } from '../lang/LanguageProvider';
import { studentPath } from '../lang/paths';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function StudentAuthForm({ mode }) {
  const isRegister = mode === 'register';
  const { login, register, logout, user, loading } = useAuth();
  const { lang, t } = useLanguage();
  const router = useRouter();
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState('error');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (user) {
      setMessage(`Chào mừng ${user.name}! Bạn đã đăng nhập với tư cách ${user.role}. / Welcome ${user.name}! You are logged in as ${user.role}.`);
      setMessageType('success');
    }
  }, [user]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage(null);
    let ok;
    if (isRegister) {
      ok = register(name, email, password);
    } else {
      ok = login(email, password);
    }
    if (ok) {
      router.push(studentPath(lang, 'downloads'));
    }
  };

  const handleLogout = () => {
    logout();
    setMessage(null);
  };

  if (user) {
    return (
      <section className="hero">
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
      <section className="hero">
        <h1>{heading}</h1>
        <p>Đăng ký hoặc đăng nhập để truy cập trang tải về tài liệu riêng. / Register or sign in to access the private download page.</p>
        {message && (
          <p className={`auth-notice ${messageType}`} role="note">{message}</p>
        )}
      </section>
      <form className="auth-form" onSubmit={handleSubmit}>
        {isRegister && (
          <label>
            {t.contactForm.name}
            <input name="name" type="text" autoComplete="off" required value={name} onChange={(e) => setName(e.target.value)} disabled={loading} />
          </label>
        )}
        <label>
          {t.contactForm.email}
          <input name="email" type="email" autoComplete="off" required value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading} />
        </label>
        <label>
          Mật khẩu / Password
          <input name="password" type="password" autoComplete="off" required value={password} onChange={(e) => setPassword(e.target.value)} disabled={loading} />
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
