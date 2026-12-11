'use client';
import Reveal from '@/components/Reveal';
import SignupForm from '@/components/SignupForm';
import { CheckIcon } from '@/components/Icons';
import { useI18n, asset } from '@/lib/i18n';

export default function FreePage() {
  const { t, lang } = useI18n();
  return (
    <>
      <section className="page-hero">
        <div className="container free-grid">
          <div>
            <h1>{t('free.title')}</h1>
            <p className="lead">{t('free.lead')}</p>
            <ul className="free-points">
              {t('free.points').map((p) => (
                <li key={p}>
                  <CheckIcon />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <Reveal className="free-video">
            <img src={asset('/images/cover-mobile.jpg')} alt="" width="1400" height="933" />
            <span className="free-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            </span>
            <span className="free-duration">20:00</span>
            <span className="free-label">{lang === 'ar' ? 'الدرس كامل' : 'Full lesson'}</span>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container free-form-wrap">
          <Reveal className="form-card">
            <h2>{t('free.formTitle')}</h2>
            <SignupForm />
          </Reveal>
          <Reveal delay={0.08} className="free-side">
            <h3>{lang === 'ar' ? 'إيه اللي هتتعلمه في الدرس' : 'What the lesson covers'}</h3>
            <ol className="free-steps">
              {(lang === 'ar'
                ? ['تنصيب Flutter في ٤ دقايق', 'شاشة كاملة من widgets بسيطة', 'تخطيط بيدعم العربي والإنجليزي', 'تشغيل على موبايلك بسرعة']
                : ['Installing Flutter in four minutes', 'A full screen from simple widgets', 'A layout that handles Arabic and English', 'Running it on your phone quickly']
              ).map((s, i) => (
                <li key={s}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {s}
                </li>
              ))}
            </ol>
            <p className="form-note">{t('free.formNote')}</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
