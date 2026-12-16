import './globals.css';
import { Be_Vietnam_Pro } from 'next/font/google';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Breadcrumbs from '../components/Breadcrumbs';
import BackToTop from '../components/BackToTop';
import Calendar from '../components/Calendar';
import { LanguageProvider } from '../lang/LanguageProvider';

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
  variable: '--font-be-vietnam',
});

const SITE_URL = 'https://phitinhoclaptop.info';
const SITE_NAME = 'Đặng Phi Tin học Laptop';
const SITE_DESCRIPTION = 'Đặng Phi chia sẻ kiến thức tin học cho học sinh tham khảo và dịch vụ sửa chửa mua bán laptop.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  keywords: [
    'tin học',
    'toán',
    'tiếng anh',
    'lớp 1',
    'lớp 2',
    'lớp 3',
    'lớp 4',
    'lớp 5',
    'lớp 6',
    'lớp 7',
    'informatics',
    'mathematics',
    'english',
    'quiz',
    'mock exams',
    'laptop',
  ],
  authors: [{ name: 'Đặng Phi', url: `${SITE_URL}/` }],
  creator: 'Đặng Phi',
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [{ url: '/images/logo.svg', type: 'image/svg+xml' }],
    shortcut: '/images/logo.svg',
    apple: '/images/logo.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: '/',
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/images/banner.svg',
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: ['/images/banner.svg'],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  inLanguage: 'vi',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/search/?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <LanguageProvider>
          <Header />
          <div className="page-with-sidebar">
            <main>
              <Breadcrumbs />
              {children}
            </main>
            <aside className="page-sidebar" aria-label="Lịch">
              <Calendar />
            </aside>
          </div>
          <BackToTop />
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
