'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CLASS_IDS } from '../data/classes';
import { useLanguage } from '../lang/LanguageProvider';
import {
  canonicalSegment,
  classPath,
  isClassAreaPath,
  salePath,
  simplePath,
  segment,
} from '../lang/paths';
import NavDropdown from './NavDropdown';
import { HomeNavIcon } from './NavIcons';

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
      <NavDropdown label={t.nav.sale} active={canonPath.startsWith('/sale/')} alignEnd>
        <Link className="has-icon" href={salePath(lang, 'laptops')} aria-current={canonPath.startsWith('/sale/laptops') ? 'page' : undefined}>
          {t.nav.laptops}
        </Link>
        <Link
          className="has-icon"
          href={`${salePath(lang, 'laptops')}${segment(lang, 'categories')}/`}
          aria-current={
            canonPath.startsWith('/sale/laptops/categories/') ||
            canonPath.startsWith('/ban-hang/laptop/danh-muc/')
              ? 'page'
              : undefined
          }
        >
          {t.nav.categories}
        </Link>
        <Link className="has-icon" href={salePath(lang, 'devices')} aria-current={canonPath.startsWith('/sale/devices') ? 'page' : undefined}>
          {t.nav.devices}
        </Link>
      </NavDropdown>
      <NavDropdown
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
            {t.nav.class} {n}
          </Link>
        ))}
      </NavDropdown>
      <NavDropdown label={t.nav.programming} active={canonPath === simplePath(lang, 'aiBeginner') || canonPath === simplePath(lang, 'demoAgentCourse') || canonPath === simplePath(lang, 'aiBuildAutogen') ? 'page' : undefined}>
        <Link className="has-icon" href={simplePath(lang, 'aiBeginner')} aria-current={canonPath === simplePath(lang, 'aiBeginner') ? 'page' : undefined}>
          {t.nav.aiBeginner}
        </Link>
        <Link className="has-icon" href={simplePath(lang, 'demoAgentCourse')} aria-current={canonPath === simplePath(lang, 'demoAgentCourse') ? 'page' : undefined}>
          {t.nav.demoAgentCourse}
        </Link>
        <Link className="has-icon" href={simplePath(lang, 'aiBuildAutogen')} aria-current={canonPath === simplePath(lang, 'aiBuildAutogen') ? 'page' : undefined}>
          {t.nav.aiBuildAutogen}
        </Link>
      </NavDropdown>
      <Link className="has-icon nav-hide-scrolled" href={simplePath(lang, 'contact')} aria-current={canonPath.startsWith('/contact') ? 'page' : undefined}>
        <span className="nav-label">{t.nav.contact}</span>
      </Link>
    </nav>
  );
}
