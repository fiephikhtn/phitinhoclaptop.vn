'use client';

import Link from 'next/link';
import { useLanguage } from '../lang/LanguageProvider';
import { BUSINESS_LICENSE_NO, CONTACT_EMAIL, TAX_ID } from '../data/contact';
import { simplePath } from '../lang/paths';
import FooterEndLogo from './FooterEndLogo';
import '@/app/styles/footer.css';

const SHOP_ADDRESS = '905, ấp Bình Thuận, xã Hưng Nhượng, Vĩnh Long, đường HL 11';
const SHOP_COORDINATES = '10.1338777,106.4966577';
const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(SHOP_COORDINATES)}&output=embed`;

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-details">
          <p className="footer-title">
            © {new Date().getFullYear()}{' '}
            <img className="footer-logo" src="/images/logo_footer.svg" alt="Đặng Phi" width={285} height={104} loading="lazy" />
          </p>
          <p>{t.footer.tagline}</p>
          <p className="footer-legal">
            {t.footer.license}: {BUSINESS_LICENSE_NO || t.footer.updating}
            <br />
            {t.footer.taxId}: {TAX_ID || t.footer.updating}
          </p>
          <nav className="footer-sitemap" aria-label={t.footer.sitemap.title}>
            <div className="footer-sitemap-cta">
              <Link className="sitemap-button" href={simplePath(t.code, 'sitemap')}>
                {t.footer.sitemap.viewAll}
              </Link>
            </div>
          </nav>
        </div>
        <div className="footer-contact">
          <p className="footer-heading">{t.footer.contactHeading}</p>
          <address>
            <span className="footer-contact-row">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span>{SHOP_ADDRESS}</span>
            </span>
            <a className="footer-contact-row" href="tel:0779860942">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 16.5v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.8 2 2 0 0 1 3.1 1.6h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7 9.6a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.1 1 .4 2 .7 2.9a2 2 0 0 1 1.7 2Z" />
              </svg>
              <span>0779860942</span>
            </a>
            <a className="footer-contact-row" href={`mailto:${CONTACT_EMAIL}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m3 6 9 7 9-7" />
              </svg>
              <span>{CONTACT_EMAIL}</span>
            </a>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SHOP_COORDINATES)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.footer.openMaps}
            </a>
          </address>
        </div>
        <iframe
          className="footer-map"
          title={t.footer.mapTitle}
          src={`https://www.google.com/maps?q=${encodeURIComponent(SHOP_COORDINATES)}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <FooterEndLogo />
    </footer>
  );
}
