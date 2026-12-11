'use client';
import { useState } from 'react';
import { useI18n } from '@/lib/i18n';

export default function NewsletterForm({ compact = false }) {
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setDone(true);
  };

  if (done) {
    return (
      <p className="newsletter-done" role="status">
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <path d="M4 10.5l4 4 8-8.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {t('home.ctaDone')}
      </p>
    );
  }

  return (
    <form className={`newsletter ${compact ? 'is-compact' : ''}`} onSubmit={submit}>
      <label className="sr-only" htmlFor="nl-email">
        {t('home.ctaPlaceholder')}
      </label>
      <input
        id="nl-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t('home.ctaPlaceholder')}
        autoComplete="email"
      />
      <button type="submit" className="btn btn-primary">
        {t('home.ctaButton')}
      </button>
    </form>
  );
}
