'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../lang/LanguageProvider';
import { useAuth } from './AuthProvider';
import { studentPath } from '../lang/paths';
import NavDropdown from './NavDropdown';
import { StudentNavIcon, UserNavIcon, DownloadNavIcon } from './NavIcons';

export default function AccountDropdown() {
  const path = usePathname();
  const { lang, t } = useLanguage();
  const { user, logout } = useAuth();
  const active = path.startsWith('/hoc-sinh/') || path.startsWith('/student/');

  if (user) {
    const initial = (user.name || '?').trim().charAt(0).toUpperCase();
    return (
      <NavDropdown icon={<span className="account-avatar" aria-hidden="true">{initial}</span>} label={`${t.nav.student} (${user.name})`} active={active} className="nav-hide-scrolled account-dropdown">
        <div className="account-dropdown-info">
          <span className="account-avatar account-avatar--lg" aria-hidden="true">{initial}</span>
          <div className="account-dropdown-text">
            <span className="account-dropdown-name">{user.name}</span>
            <span className="account-dropdown-email">{user.email}</span>
            <span className="account-dropdown-role">{user.role}</span>
          </div>
        </div>
        <Link className="has-icon" href={studentPath(lang, 'profile')} aria-current={path.startsWith('/hoc-sinh/thong-tin') || path.startsWith('/student/profile') ? 'page' : undefined}>
          <StudentNavIcon />
          {t.nav.profile}
        </Link>
        <Link className="has-icon" href={studentPath(lang, 'downloads')} aria-current={path.startsWith('/hoc-sinh/tai-lieu') || path.startsWith('/student/downloads') ? 'page' : undefined}>
          <DownloadNavIcon />
          {t.nav.downloads}
        </Link>
        <button className="has-icon account-logout" onClick={logout} aria-label="Đăng xuất">
          <StudentNavIcon />
          {t.nav.logout}
        </button>
      </NavDropdown>
    );
  }

  return (
    <NavDropdown icon={<UserNavIcon />} label={t.nav.student} active={active} className="nav-hide-scrolled account-dropdown">
      <Link className="has-icon" href={studentPath(lang, 'login')} aria-current={path.startsWith('/hoc-sinh/login') || path.startsWith('/student/login') ? 'page' : undefined}>
        <StudentNavIcon />
        {t.nav.login}
      </Link>
      <Link className="has-icon" href={studentPath(lang, 'register')} aria-current={path.startsWith('/hoc-sinh/register') || path.startsWith('/student/register') ? 'page' : undefined}>
        <StudentNavIcon />
        {t.nav.register}
      </Link>
    </NavDropdown>
  );
}
