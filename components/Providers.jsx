'use client';
import { useEffect } from 'react';
import { I18nProvider } from '@/lib/i18n';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

function ServiceWorker() {
  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
    if (process.env.NODE_ENV !== 'production') return;
    const register = () => {
      navigator.serviceWorker.register(`${BASE}/sw.js`, { scope: `${BASE}/` }).catch(() => {});
    };
    if (document.readyState === 'complete') register();
    else window.addEventListener('load', register);
    return () => window.removeEventListener('load', register);
  }, []);
  return null;
}

export default function Providers({ children }) {
  return (
    <I18nProvider>
      <a className="skip-link" href="#main">
        تخطي إلى المحتوى
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <ServiceWorker />
    </I18nProvider>
  );
}
