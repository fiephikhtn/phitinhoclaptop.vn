'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { CLASS_IDS } from '../data/classes';
import Logo from './Logo';
import NavLinks from './NavLinks';
import LanguageSwitcher from './LanguageSwitcher';
import AccountDropdown from './AccountDropdown';
import { SearchIcon } from './NavIcons';
import { useLanguage } from '../lang/LanguageProvider';
import { classPath, isClassAreaPath, simplePath } from '../lang/paths';

export default function Header() {
  const path = usePathname();
  const router = useRouter();
  const { lang, t } = useLanguage();

  const currentClass = CLASS_IDS.find((id) => isClassAreaPath(path, id));

  return (
    <header className="site-header">
      <div className="bar">
        <Link className="brand" href="/" aria-label={t.header.subtitle}>
          <Logo />
        </Link>
        <select
          className="class-dropdown"
          aria-label={t.header.goToClass}
          value={currentClass ? String(currentClass) : ''}
          onChange={(event) => {
            if (event.target.value) router.push(classPath(lang, event.target.value));
          }}
        >
          <option value="">{t.header.chooseClass}</option>
          {CLASS_IDS.map((id) => <option key={id} value={id}>{t.header.classPrefix} {id}</option>)}
        </select>
        <form className="search" role="search" action={simplePath(lang, 'search')} method="get">
          <input name="q" type="search" placeholder={t.search.placeholder} aria-label={t.search.placeholder} autoComplete="off" />
          <button className="search-button" type="submit" aria-label={t.nav.search} title={t.nav.search}>
            <SearchIcon />
          </button>
        </form>
        <div className="header-actions">
          <AccountDropdown />
          <LanguageSwitcher />
        </div>
        <NavLinks />
      </div>
    </header>
  );
}
