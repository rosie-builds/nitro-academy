import './globals.css';
import Providers from '@/components/Providers';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const metadata = {
  title: 'Nitro Academy — أكاديمية نايترو | محمد نايترو',
  description:
    'منصة تعليمية لمحمد نايترو: مسارات عملية في البرمجة وSaaS والذكاء الاصطناعي وVibe Coding، بالعربي والإنجليزي.',
  applicationName: 'Nitro Academy',
  manifest: `${BASE}/manifest.webmanifest`,
  icons: {
    icon: [{ url: `${BASE}/icons/icon-192.png`, sizes: '192x192', type: 'image/png' }],
    apple: [{ url: `${BASE}/icons/apple-touch-icon.png`, sizes: '180x180' }],
  },
  openGraph: {
    title: 'Nitro Academy — أكاديمية نايترو',
    description: 'مسارات عملية في البرمجة وSaaS والذكاء الاصطناعي وVibe Coding مع محمد نايترو.',
    type: 'website',
  },
};

export const viewport = {
  themeColor: '#07070A',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preload" href={`${BASE}/fonts/IBMPlexSansArabic-400-arabic.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href={`${BASE}/fonts/ElMessiri-700-arabic.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="stylesheet" href={`${BASE}/fonts/fonts.css`} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
