'use client';

import { useLanguage } from '../lang/LanguageProvider';

export default function LaptopPageIntro() {
  const { t } = useLanguage();

  return (
    <>
      <h1>{t.pageTitle.laptops}</h1>
      <p>{t.pageTitle.laptopsHint}</p>
    </>
  );
}