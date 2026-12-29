import '@/app/globals.css';
import '@/app/styles/auth.css';
import { Inter } from 'next/font/google';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Breadcrumbs from '../components/Breadcrumbs';
import BackToTop from '../components/BackToTop';
import DocumentTitle from '../components/DocumentTitle';
import Calendar from '../components/CalendarClient';
import { LanguageProvider } from '../lang/LanguageProvider';
import AuthProvider from '../components/AuthProvider';
import NotificationProvider from '../components/NotificationProvider';
import CartProvider from '../components/CartProvider';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const SITE_URL = 'https://phitinhoclaptop.info.vn';
const SITE_NAME = 'Đặng Phi - Tin học - Laptop';
const SITE_DESCRIPTION = 'Dịch vụ sửa chửa mua bán laptop và chia sẻ kiến thức tin học.';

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
    icon: [
      { url: '/images/favicon/favicon.ico', sizes: 'any' },
      { url: '/images/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/images/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/images/favicon/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/images/favicon/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/images/favicon/favicon.ico',
    apple: '/images/favicon/apple-touch-icon.png',
  },
  manifest: '/images/favicon/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}/images/og/og-image.png`,
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      },
      {
        url: `${SITE_URL}/images/og/og-image.svg`,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [`${SITE_URL}/images/og/og-image.png`],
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
    <html lang="vi" className={inter.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      <LanguageProvider>
        <DocumentTitle />
        <NotificationProvider>
          <AuthProvider>
            <CartProvider>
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
            </CartProvider>
          </AuthProvider>
        </NotificationProvider>
      </LanguageProvider>
      </body>
    </html>
  );
}
