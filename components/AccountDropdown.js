'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../lang/LanguageProvider';
import { studentPath } from '../lang/paths';
import NavDropdown from './NavDropdown';
import { StudentNavIcon, UserNavIcon } from './NavIcons';

export default function AccountDropdown() {
  const path = usePathname();
  const { lang, t } = useLanguage();
  const active = path.startsWith('/hoc-sinh/') || path.startsWith('/student/');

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
