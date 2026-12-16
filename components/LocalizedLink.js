'use client';

import Link from 'next/link';
import { useLanguage } from '../lang/LanguageProvider';
import { buildPath } from '../lang/paths';

// Link whose href follows the current language (EN or VI route tree).
export default function LocalizedLink({ to, href, ...props }) {
  const { lang } = useLanguage();
  return <Link href={href ?? buildPath(lang, to)} {...props} />;
}
