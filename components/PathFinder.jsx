'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import { getCourse, courseHours, courseLessons } from '@/lib/courses';

const recommend = (a, b) => {
  const start = a === 0;
  if (b === 0) return start ? 'vibe-coding' : 'flutter-apps';
  if (b === 1) return a === 2 ? 'freelance-clients' : 'nextjs-product';
  if (b === 2) return start ? 'vibe-coding' : 'saas-launch';
  return start ? 'vibe-coding' : 'ai-builders';
};

export default function PathFinder() {
  const { t, tr } = useI18n();
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);

  const questions = useMemo(
    () => [
      { q: t('finder.q1'), options: t('finder.q1a') },
      { q: t('finder.q2'), options: t('finder.q2a') },
      { q: t('finder.q3'), options: t('finder.q3a') },
    ],
    [t]
  );

  const done = answers.length === 3;
  const pick = getCourse(done ? recommend(answers[0], answers[1]) : '');

  const choose = (index) => {
    const next = [...answers.slice(0, step), index];
    setAnswers(next);
    if (step < 2) setStep(step + 1);
  };

  const restart = () => {
    setAnswers([]);
    setStep(0);
  };

  const progress = Math.round(((done ? 3 : step) / 3) * 100);

  return (
    <div className="finder">
      <div className="finder-bar">
        <span className="finder-progress" style={{ width: `${Math.max(progress, 6)}%` }} />
      </div>
      <AnimatePresence mode="wait" initial={false}>
        {!done ? (
          <motion.div
            key={`q-${step}`}
            initial={reduce ? false : { opacity: 0, x: 12 }}
            animate={reduce ? {} : { opacity: 1, x: 0 }}
            exit={reduce ? {} : { opacity: 0, x: -12 }}
            transition={{ duration: 0.25 }}
            className="finder-body"
          >
            <div className="finder-step">
              {t('finder.step')} {step + 1} {t('finder.of')} 3
            </div>
            <h3>{questions[step].q}</h3>
            <div className="finder-options">
              {questions[step].options.map((opt, i) => (
                <button key={opt} type="button" className="finder-option" onClick={() => choose(i)}>
                  <span>{opt}</span>
                  <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
                    <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              ))}
            </div>
            {step > 0 && (
              <button type="button" className="finder-back" onClick={() => setStep(step - 1)}>
                {t('common.back')}
              </button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={reduce ? {} : { opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="finder-body finder-result"
          >
            <div className="finder-step">{t('finder.result')}</div>
            <h3>{tr(pick.title)}</h3>
            <p>{tr(pick.tagline)}</p>
            <ul className="finder-meta">
              <li>
                {courseHours(pick)} {t('common.hours')}
              </li>
              <li>
                {courseLessons(pick)} {t('common.lessons')}
              </li>
              <li>{pick.price.toLocaleString('en-US')} {t('common.egp')}</li>
            </ul>
            <div className="finder-actions">
              <Link href={`/courses/${pick.slug}/`} className="btn btn-primary btn-sm">
                {t('common.viewCourse')}
              </Link>
              <button type="button" className="btn btn-ghost btn-sm" onClick={restart}>
                {t('finder.restart')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
