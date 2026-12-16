'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CLASS_IDS } from '../data/classes';
import { useLanguage } from '../lang/LanguageProvider';
import { canonicalSegment, classPath, isClassAreaPath, salePath, simplePath, studentPath } from '../lang/paths';
import NavDropdown from './NavDropdown';
import { ClassNavIcon, ContactNavIcon, DeviceNavIcon, HomeNavIcon, LaptopNavIcon, StudentNavIcon } from './NavIcons';

export default function NavLinks() {
  const path = usePathname();
  const { lang, t } = useLanguage();
  const currentClass = CLASS_IDS.find((id) => isClassAreaPath(path, id));
  // Canonical (EN) form of the pathname so active-state checks work on
  // both the EN and VI route trees.
  const canonPath = `/${path.split('/').filter(Boolean).map(canonicalSegment).join('/')}/`;

  return (
    <nav className="main-nav" aria-label="Site navigation">
      <Link className="has-icon nav-home-link" href="/" aria-current={path === '/' ? 'page' : undefined}>
        <HomeNavIcon />
        <span className="nav-label">{t.nav.home}</span>
      </Link>
      <NavDropdown
        icon={<ClassNavIcon />}
        label={`${t.nav.class}${currentClass ? ' ' + currentClass : ''}`}
        active={Boolean(currentClass)}
        menuClassName="nav-dropdown-menu--classes"
      >
        {CLASS_IDS.map((n) => (
          <Link
            className="has-icon"
            key={n}
            href={classPath(lang, n)}
            aria-current={canonPath === `/class/${n}/` ? 'page' : undefined}
          >
            <ClassNavIcon />
            {t.nav.class} {n}
          </Link>
        ))}
      </NavDropdown>
      <NavDropdown className="nav-hide-scrolled" icon={<StudentNavIcon />} label={t.nav.student} active={canonPath.startsWith('/student/')}>
        <Link className="has-icon" href={studentPath(lang, 'login')} aria-current={canonPath.startsWith('/student/login') ? 'page' : undefined}>
          <StudentNavIcon />
          {t.nav.login}
        </Link>
        <Link className="has-icon" href={studentPath(lang, 'register')} aria-current={canonPath.startsWith('/student/register') ? 'page' : undefined}>
          <StudentNavIcon />
          {t.nav.register}
        </Link>
      </NavDropdown>
      <NavDropdown label={t.nav.sale} icon={<LaptopNavIcon />} active={canonPath.startsWith('/sale/')} alignEnd>
        <Link className="has-icon" href={salePath(lang, 'laptops')} aria-current={canonPath.startsWith('/sale/laptops') ? 'page' : undefined}>
          <LaptopNavIcon />
          {t.nav.laptops}
        </Link>
        <Link className="has-icon" href={salePath(lang, 'devices')} aria-current={canonPath.startsWith('/sale/devices') ? 'page' : undefined}>
          <DeviceNavIcon />
          {t.nav.devices}
        </Link>
      </NavDropdown>
      <Link className="has-icon nav-hide-scrolled" href={simplePath(lang, 'contact')} aria-current={canonPath.startsWith('/contact') ? 'page' : undefined}>
        <ContactNavIcon />
        <span className="nav-label">{t.nav.contact}</span>
      </Link>
    </nav>
  );
}
