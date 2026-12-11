'use client';
import Reveal from '@/components/Reveal';
import BookingForm from '@/components/BookingForm';
import { useI18n } from '@/lib/i18n';

export default function ContactPage() {
  const { t, lang } = useI18n();
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>{t('contact.title')}</h1>
          <p className="lead">{t('contact.lead')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <Reveal className="form-card">
            <h2>{t('contact.formTitle')}</h2>
            <BookingForm />
          </Reveal>
          <Reveal delay={0.08} className="contact-side">
            <h3>{t('contact.direct')}</h3>
            <a className="contact-link" href="https://mohamed-nitro.vercel.app/" target="_blank" rel="noreferrer noopener">
              <span className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
                  <path d="M4 5.5h12v9H4z" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M4.5 6l5.5 4.5L15.5 6" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </span>
              <span>
                <strong>{t('contact.portfolio')}</strong>
                <em>mohamed-nitro.vercel.app</em>
              </span>
            </a>
            <a className="contact-link" href="https://mohamed-nitro.vercel.app/" target="_blank" rel="noreferrer noopener">
              <span className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
                  <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M3.4 10h13.2M10 3c2.2 2.4 2.2 11.6 0 14M10 3c-2.2 2.4-2.2 11.6 0 14" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </span>
              <span>
                <strong>{lang === 'ar' ? 'الموقع الشخصي' : 'Personal site'}</strong>
                <em>{lang === 'ar' ? 'أعمال ومشاريع' : 'Work and projects'}</em>
              </span>
            </a>
            <p className="form-note">{lang === 'ar' ? 'المنصة دي نسخة عرض، مفيش بيانات تواصل حقيقية غير البورتفوليو.' : 'This is a demo build, so the only real contact route shown is the portfolio.'}</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
