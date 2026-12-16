'use client';

import Link from 'next/link';
import { CLASSES, CLASS_IDS } from '../data/classes';
import { useLanguage } from '../lang/LanguageProvider';
import { classPath } from '../lang/paths';
import HeroCarousel from '../components/HeroCarousel';
import LaptopCarousel from '../components/LaptopCarousel';
import ContactForm from '../components/ContactForm';

export default function Home() {
  const { lang, t } = useLanguage();
  return (
    <div className="home-page">
      <section className="hero home-hero">
        <div className="home-hero-copy">
          <h1>{t.home.heroTitleLead}{' '}<span className="mark">{t.home.heroTitleMark}</span></h1>
          <p>{t.home.heroText}</p>
        </div>
        <div className="home-hero-art">
          <HeroCarousel />
        </div>
      </section>
      <LaptopCarousel />
      <section className="home-classes" aria-labelledby="home-classes-heading">
        <div className="home-section-heading">
          <p id="home-classes-heading">{t.home_box_class.title}</p>

        </div>
        <div className="grid home-class-grid">
          {CLASS_IDS.map((n) => (
            <Link key={n} className="tile home-class-card" href={classPath(lang, n)}>
              <span className="home-class-number">{t.home_box_class.class} {String(n).padStart(2, '0')}</span>
              <h3>{t.home_box_class.class} {n}</h3>
              <p>{CLASSES[n].topic}</p>
              <span className="home-card-arrow" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="home-contact" aria-labelledby="home-contact-heading">
        <h2 id="home-contact-heading" className="home-contact-title">{t.contactForm.title}</h2>
        <ContactForm />
      </section>
    </div>
  );
}
