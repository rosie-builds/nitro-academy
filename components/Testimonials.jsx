'use client';
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import { TESTIMONIALS } from '@/lib/courses';

export default function Testimonials() {
  const { tr, t } = useI18n();
  const reduce = useReducedMotion();
  const pages = [TESTIMONIALS.slice(0, 3), TESTIMONIALS.slice(3, 6)];
  const [page, setPage] = useState(0);

  const go = (dir) => setPage((p) => (p + dir + pages.length) % pages.length);

  return (
    <div className="testimonials">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={page}
          className="testimonial-grid"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={reduce ? {} : { opacity: 1, y: 0 }}
          exit={reduce ? {} : { opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {pages[page].map((item) => (
            <figure className="testimonial" key={item.name.en}>
              <div className="quote-mark" aria-hidden="true">
                ”
              </div>
              <blockquote>{tr(item.quote)}</blockquote>
              <figcaption>
                <span className="avatar" aria-hidden="true">
                  {tr(item.name).trim().charAt(0)}
                </span>
                <span>
                  <strong>{tr(item.name)}</strong>
                  <em>{tr(item.role)}</em>
                </span>
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </AnimatePresence>

      <div className="testimonial-controls">
        <button type="button" className="round-btn" onClick={() => go(-1)} aria-label={t('common.prev')}>
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
            <path d="M16 10H4M9 5L4 10l5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="dots">
          {pages.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`dot ${i === page ? 'is-active' : ''}`}
              onClick={() => setPage(i)}
              aria-label={`${t('common.next')} ${i + 1}`}
            />
          ))}
        </div>
        <button type="button" className="round-btn" onClick={() => go(1)} aria-label={t('common.next')}>
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
            <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
