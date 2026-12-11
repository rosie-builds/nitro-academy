'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useI18n, asset } from '@/lib/i18n';

const links = [
  { href: '/', key: 'home' },
  { href: '/courses/', key: 'courses' },
  { href: '/about/', key: 'about' },
  { href: '/pricing/', key: 'pricing' },
  { href: '/free/', key: 'free' },
  { href: '/contact/', key: 'contact' },
];

export default function SiteHeader() {
  const { t, lang, toggle } = useI18n();
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href) => {
    const clean = pathname.replace(/\/$/, '') || '/';
    if (href === '/') return clean === '' || clean === '/';
    return clean.startsWith(href.replace(/\/$/, ''));
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label={t('brand')}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="26" height="26" fill="none">
              <path d="M7 25V7l18 18V7" stroke="currentColor" strokeWidth="3.2" strokeLinecap="square" />
            </svg>
          </span>
          <span className="brand-text">
            <strong>NITRO</strong>
            <em>{lang === 'ar' ? 'أكاديمية' : 'ACADEMY'}</em>
          </span>
        </Link>

        <nav className="main-nav" aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`nav-link ${isActive(l.href) ? 'is-active' : ''}`}>
              {t(`nav.${l.key}`)}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <button type="button" className="lang-toggle" onClick={toggle} aria-label={t('common.languageToggle')}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
              <path d="M3.5 12h17M12 3c2.6 3 2.6 15 0 18M12 3c-2.6 3-2.6 15 0 18" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            <span>{lang === 'ar' ? 'EN' : 'ع'}</span>
          </button>
          <Link href="/free/" className="btn btn-primary btn-sm header-cta">
            {t('common.startFree')}
          </Link>
          <button
            type="button"
            className="menu-btn"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={t('common.openMenu')}
          >
            <span className={`menu-icon ${open ? 'is-open' : ''}`} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={reduce ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            <div className="container mobile-menu-inner">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className={`mobile-link ${isActive(l.href) ? 'is-active' : ''}`}>
                  {t(`nav.${l.key}`)}
                </Link>
              ))}
              <Link href="/free/" className="btn btn-primary mobile-cta">
                {t('common.startFree')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
