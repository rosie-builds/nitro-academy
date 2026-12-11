'use client';
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useI18n } from '@/lib/i18n';

export default function Curriculum({ course, onPreview }) {
  const { t, tr, lang } = useI18n();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(0);
  let counter = 0;

  return (
    <div className="curriculum">
      {course.modules.map((mod, mi) => {
        const minutes = mod.lessons.reduce((s, l) => s + l.m, 0);
        const isOpen = open === mi;
        return (
          <div className={`module ${isOpen ? 'is-open' : ''}`} key={mi}>
            <button
              type="button"
              className="module-head"
              onClick={() => setOpen(isOpen ? -1 : mi)}
              aria-expanded={isOpen}
            >
              <span className="module-index">{String(mi + 1).padStart(2, '0')}</span>
              <span className="module-title">{tr(mod.title)}</span>
              <span className="module-meta">
                {mod.lessons.length} {t('common.lessons')} · {minutes} {t('common.minutes')}
              </span>
              <span className="module-chevron" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
                  <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.ul
                  className="lesson-list"
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={reduce ? {} : { height: 'auto', opacity: 1 }}
                  exit={reduce ? {} : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                >
                  {mod.lessons.map((lesson, li) => {
                    counter += 1;
                    const free = mi === 0 && li === 0;
                    return (
                      <li className="lesson-row" key={li}>
                        <span className="lesson-num">{String(counter).padStart(2, '0')}</span>
                        <span className="lesson-title">
                          {tr(lesson.t)}
                          {free && <em className="lesson-free">{t('course.lessonFree')}</em>}
                        </span>
                        <span className="lesson-time">{lesson.m}{lang === 'ar' ? 'د' : 'm'}</span>
                        {free ? (
                          <button type="button" className="lesson-play is-free" onClick={onPreview} aria-label={t('common.watchPreview')}>
                            <svg viewBox="0 0 20 20" width="12" height="12" fill="currentColor" aria-hidden="true">
                              <path d="M6.5 4.5v11l9-5.5z" />
                            </svg>
                          </button>
                        ) : (
                          <span className="lesson-lock" aria-hidden="true">
                            <svg viewBox="0 0 16 16" width="12" height="12" fill="none">
                              <rect x="3.4" y="7" width="9.2" height="6.2" rx="1.4" stroke="currentColor" strokeWidth="1.2" />
                              <path d="M5.6 7V5.4a2.4 2.4 0 014.8 0V7" stroke="currentColor" strokeWidth="1.2" />
                            </svg>
                          </span>
                        )}
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
