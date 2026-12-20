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
    return (
      <NavDropdown icon={<UserNavIcon />} label={`${t.nav.student} (${user.role})`} active={active} className="nav-hide-scrolled account-dropdown">
        <Link className="has-icon" href={studentPath(lang, 'downloads')} aria-current={path.startsWith('/hoc-sinh/tai-lieu') || path.startsWith('/student/downloads') ? 'page' : undefined}>
          <DownloadNavIcon />
          {t.nav.downloads}
        </Link>
        <button className="has-icon" onClick={logout} aria-label="Đăng xuất">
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
