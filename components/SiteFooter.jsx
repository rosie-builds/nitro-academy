'use client';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';

export default function SiteFooter() {
  const { t, lang } = useI18n();
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="brand brand-footer">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="26" height="26" fill="none">
                <path d="M7 25V7l18 18V7" stroke="currentColor" strokeWidth="3.2" strokeLinecap="square" />
              </svg>
            </span>
            <span className="brand-text">
              <strong>NITRO</strong>
              <em>{lang === 'ar' ? 'أكاديمية' : 'ACADEMY'}</em>
            </span>
          </div>
          <p>{t('footer.tagline')}</p>
          <a className="footer-portfolio" href="https://mohamed-nitro.vercel.app/" target="_blank" rel="noreferrer noopener">
            mohamed-nitro.vercel.app
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
              <path d="M4 12L12 4M12 4H6M12 4v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </a>
        </div>

        <div className="footer-col">
          <h4>{t('footer.learn')}</h4>
          <Link href="/courses/">{t('nav.courses')}</Link>
          <Link href="/free/">{t('nav.free')}</Link>
          <Link href="/pricing/">{t('nav.pricing')}</Link>
        </div>

        <div className="footer-col">
          <h4>{t('footer.about')}</h4>
          <Link href="/about/">{t('nav.about')}</Link>
          <Link href="/contact/">{t('nav.contact')}</Link>
        </div>

        <div className="footer-col">
          <h4>{t('footer.contact')}</h4>
          <a href="https://mohamed-nitro.vercel.app/" target="_blank" rel="noreferrer noopener">
            {t('contact.portfolio')}
          </a>
          <Link href="/contact/">{t('contact.formTitle')}</Link>
        </div>
      </div>

      <div className="container footer-demo">
        <strong>{t('common.sampleData')}</strong>
        <p>{t('common.demoNote')}</p>
      </div>

      <div className="container footer-bottom">
        <span>
          © {year} Mohamed Nitro. {t('footer.rights')}
        </span>
        <span className="footer-built">{t('footer.builtBy')}</span>
      </div>
    </footer>
  );
}
