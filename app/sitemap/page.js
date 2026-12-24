'use client';

import Link from 'next/link';
import { CLASS_IDS } from '@/data/classes';
import { useLanguage } from '@/lang/LanguageProvider';
import { classPath, simplePath, subjectPath, salePath, studentPath } from '@/lang/paths';
import '@/app/styles/sitemap.css';

export default function SitemapPage() {
  const { t } = useLanguage();

  return (
    <main className="sitemap-page">
      <h1>{t.footer.sitemap.title}</h1>

      <section className="sitemap-section">
        <h2>{t.footer.sitemap.learn}</h2>
        <ul className="sitemap-list">
          {CLASS_IDS.map((n) => (
            <li key={`class-${n}`}>
              <Link href={classPath(t.code, n)}>{t.footer.sitemap.class} {n}</Link>
            </li>
          ))}
          <li>
            <Link href={subjectPath(t.code, '1', 'informatics')}>
              {t.footer.sitemap.programming}
            </Link>
          </li>
          <li>
            <Link href={simplePath(t.code, 'search')}>
              {t.footer.sitemap.practice}
            </Link>
          </li>
        </ul>
      </section>

      <section className="sitemap-section">
        <h2>{t.footer.sitemap.shop}</h2>
        <ul className="sitemap-list">
          <li>
            <Link href={salePath(t.code, 'laptops')}>
              {t.footer.sitemap.laptops}
            </Link>
          </li>
          <li>
            <Link href={salePath(t.code, 'devices')}>
              {t.footer.sitemap.devices}
            </Link>
          </li>
        </ul>
      </section>

      <section className="sitemap-section">
        <h2>{t.footer.sitemap.support}</h2>
        <ul className="sitemap-list">
          <li>
            <Link href={simplePath(t.code, 'contact')}>
              {t.footer.sitemap.contact}
            </Link>
          </li>
          <li>
            <Link href={simplePath(t.code, 'search')}>
              {t.footer.sitemap.search}
            </Link>
          </li>
        </ul>
      </section>

      <section className="sitemap-section">
        <h2>{t.footer.sitemap.support}</h2>
        <ul className="sitemap-list">
          <li>
            <Link href={studentPath(t.code, 'login')}>
              {t.footer.sitemap.login}
            </Link>
          </li>
          <li>
            <Link href={studentPath(t.code, 'register')}>
              {t.footer.sitemap.register}
            </Link>
          </li>
        </ul>
      </section>
    </main>
  );
}