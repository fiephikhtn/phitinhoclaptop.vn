'use client';

import Link from 'next/link';
import Logo from './Logo';
import NavLinks from './NavLinks';
import LanguageSwitcher from './LanguageSwitcher';
import AccountDropdown from './AccountDropdown';
import { SearchIcon } from './NavIcons';
import { CartIcon } from './CartIcon';
import { useLanguage } from '../lang/LanguageProvider';
import { simplePath } from '../lang/paths';

export default function Header() {
  const { lang, t } = useLanguage();

  return (
    <header className="site-header">
      <div className="bar">
        <Link className="brand" href="/" aria-label={t.header.subtitle}>
          <Logo />
        </Link>
        <form className="search" role="search" action={simplePath(lang, 'search')} method="get">
          <input name="q" type="search" placeholder={t.search.placeholder} aria-label={t.search.placeholder} autoComplete="off" />
          <button className="search-button" type="submit" aria-label={t.nav.search} title={t.nav.search}>
            <SearchIcon />
          </button>
        </form>
        <div className="header-actions">
          <LanguageSwitcher />
          <CartIcon />
          <AccountDropdown />
        </div>
        <NavLinks />
      </div>
    </header>
  );
}
