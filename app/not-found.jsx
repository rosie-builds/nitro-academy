'use client';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';

export default function NotFound() {
  const { t } = useI18n();
  return (
    <section className="state-page">
      <div className="container state-inner">
        <span className="state-code">404</span>
        <h1>{t('notFound.title')}</h1>
        <p>{t('notFound.lead')}</p>
        <div className="hero-actions">
          <Link href="/courses/" className="btn btn-primary">
            {t('notFound.cta')}
          </Link>
          <Link href="/" className="btn btn-ghost">
            {t('nav.home')}
          </Link>
        </div>
      </div>
    </section>
  );
}
