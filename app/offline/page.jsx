'use client';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';

export default function OfflinePage() {
  const { t } = useI18n();
  return (
    <section className="state-page">
      <div className="container state-inner">
        <span className="state-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none">
            <path d="M3 8.5a14 14 0 0118 0M6 12a10 10 0 0112 0M9 15.5a5.6 5.6 0 016 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="12" cy="19" r="1.4" fill="currentColor" />
          </svg>
        </span>
        <h1>{t('offline.title')}</h1>
        <p>{t('offline.lead')}</p>
        <div className="hero-actions">
          <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
            {t('offline.retry')}
          </button>
          <Link href="/" className="btn btn-ghost">
            {t('nav.home')}
          </Link>
        </div>
      </div>
    </section>
  );
}
