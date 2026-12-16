'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { vi } from './vi';
import { en } from './en';

const DICTS = { vi, en };
const STORAGE_KEY = 'site-lang';

const LanguageContext = createContext({ lang: 'vi', setLang: () => {}, t: vi });

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState('vi');

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'vi') setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => {
    const setLang = (code) => {
      if (code !== 'vi' && code !== 'en') return;
      setLangState(code);
      window.localStorage.setItem(STORAGE_KEY, code);
    };
    return { lang, setLang, t: DICTS[lang] };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
