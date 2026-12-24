'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from './AuthProvider';
import { useLanguage } from '../lang/LanguageProvider';

export default function ProfileInfo({ loginHref }) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (loading) return;
    if (!user) router.push(loginHref);
  }, [router, loginHref, user, loading]);

  if (loading || !user) return null;

  const roleLabel = user.role === 'admin' ? 'Quản trị viên / Administrator'
    : user.role === 'teacher' ? 'Giáo viên / Teacher'
    : 'Học sinh / Student';

  return (
    <section className="hero">
      <h1>Thông tin tài khoản / Account Information</h1>
      <p>Chi tiết hồ sơ của bạn. / Your account details.</p>
      <div className="document-grid">
        <article className="document-card">
          <div className="document-info">
            <h3>{user.name}</h3>
            <p className="document-desc">{roleLabel}</p>
            <div className="document-meta">
              <span className="document-role allowed">{user.role}</span>
              <span className="document-class">{user.email}</span>
              {user.id && <span className="document-size">ID: {user.id}</span>}
              {user.createdAt && <span className="document-size">Tham gia: {new Date(user.createdAt).toLocaleDateString()}</span>}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
