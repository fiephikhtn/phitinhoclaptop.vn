'use client';

import { useLanguage } from '../lang/LanguageProvider';
import { useAuth, canAccess } from './AuthProvider';
import documents from '../data/documents.json';

const ROLE_LABEL = {
  student: { en: 'Student', vi: 'Học sinh' },
  teacher: { en: 'Teacher', vi: 'Giáo viên' },
  admin: { en: 'Admin', vi: 'Quản trị' },
};

export default function DocumentList() {
  const { lang, t } = useLanguage();
  const { user, login, error } = useAuth();

  const textOf = (value) => (typeof value === 'string' ? value : value[lang] || value.en || '');

  const formatUpdated = (value) => {
    if (!value) return '';
    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat(lang === 'vi' ? 'vi-VN' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
  };

  const roleLabel = (role) => {
    const entry = ROLE_LABEL[role];
    return entry ? (entry[lang] || entry.en) : role;
  };

  const handleDownload = (fileUrl, requiredRole) => {
    if (!user) {
      // Not logged in: surface login requirement on the page via error state.
      return;
    }
    if (!canAccess(user.role, requiredRole)) return;
    window.location.href = fileUrl;
  };

  return (
    <section className="hero">
      <h1>{t.pageTitle.downloads}</h1>
      <p>Tài liệu PDF cho học sinh, giáo viên và quản trị. / PDF documents for students, teachers and administrators.</p>
      {!user && (
        <>
          <p className="auth-notice" role="alert" style={{ color: 'var(--quiz-wrong)' }}>
            {error || 'Bạn cần đăng nhập để tải tài liệu. / Please sign in to download documents.'}
          </p>
          <p className="auth-notice" role="note">
            <a href={'/student/login/'}>Đăng nhập / Log in</a> hoặc{' '}
            <a href={'/student/register/'}>đăng ký / register</a> để tiếp tục.
          </p>
        </>
      )}
      {user && !error && (
        <>
          <p className="auth-notice" role="note" style={{ color: 'var(--quiz-correct)' }}>
            Xin chào, {user.name} — vai trò: {roleLabel(user.role)}. / Hello, {user.name} — role: {roleLabel(user.role)}.
          </p>
          <div className="document-grid">
            {documents.map((doc) => {
              const allowed = canAccess(user.role, doc.requiredRole);
              return (
                <article key={doc.id} className="document-card">
                  <div className="document-info">
                    <h3>{textOf(doc.title)}</h3>
                    <p className="document-desc">{textOf(doc.description)}</p>
                    <div className="document-meta">
                      <span className="document-category">{textOf(doc.category)}</span>
                      {doc.classId && <span className="document-class">Lớp {doc.classId} / Class {doc.classId}</span>}
                      <span className="document-size">{doc.size}</span>
                      <span className="document-updated">
                        {formatUpdated(doc.updatedAt)}
                      </span>
                      <span className={`document-role ${allowed ? 'allowed' : 'denied'}`}>
                        Cần: {roleLabel(doc.requiredRole)} / Required: {roleLabel(doc.requiredRole)}
                      </span>
                    </div>
                  </div>
                  <div className="document-actions">
                    {!allowed ? (
                      <button className="auth-button" disabled title={`Không đủ quyền. Cần vai trò ${roleLabel(doc.requiredRole)}.`}>
                        Không đủ quyền / No access
                      </button>
                    ) : (
                      <a href={doc.file} className="auth-button" target="_blank" rel="noopener noreferrer" title={`Tải ${textOf(doc.title)}`}>
                        Tải về / Download
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
