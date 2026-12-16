'use client';

import { useLanguage } from '../lang/LanguageProvider';
import { USFlagIcon, VietnamFlagIcon } from './NavIcons';

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="lang-switcher" role="group" aria-label={t.language.label}>
      <button
        type="button"
        className="lang-button"
        aria-pressed={lang === 'vi'}
        aria-label={t.language.vi}
        title={t.language.vi}
        onClick={() => setLang('vi')}
      >
        <VietnamFlagIcon />
      </button>
      <button
        type="button"
        className="lang-button"
        aria-pressed={lang === 'en'}
        aria-label={t.language.en}
        title={t.language.en}
        onClick={() => setLang('en')}
      >
        <USFlagIcon />
      </button>
    </div>
  );
}
