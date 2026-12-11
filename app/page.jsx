'use client';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import Reveal from '@/components/Reveal';
import Counter from '@/components/Counter';
import CourseCard from '@/components/CourseCard';
import PathFinder from '@/components/PathFinder';
import Testimonials from '@/components/Testimonials';
import NewsletterForm from '@/components/NewsletterForm';
import { TrackIcon, ArrowIcon } from '@/components/Icons';
import { useI18n, asset } from '@/lib/i18n';
import { TRACKS, featuredCourses, platformStats, courses } from '@/lib/courses';

export default function HomePage() {
  const { t, tr, lang } = useI18n();
  const reduce = useReducedMotion();

  const stats = [
    { value: platformStats.courses, label: t('home.statCourses'), suffix: '' },
    { value: platformStats.lessons, label: t('home.statLessons'), suffix: '+' },
    { value: platformStats.hours, label: t('home.statHours'), suffix: '+' },
    { value: platformStats.students, label: t('home.statStudents'), suffix: '+' },
  ];

  const methods = [
    { t: lang === 'ar' ? 'اتفرج' : 'Watch', d: lang === 'ar' ? 'درس قصير ومركّز، بلا حشو.' : 'Short, focused lessons with no filler.' },
    { t: lang === 'ar' ? 'طبّق' : 'Build', d: lang === 'ar' ? 'كل وحدة بتخلص بجزء شغال في مشروعك.' : 'Every module ends with a working piece in your project.' },
    { t: lang === 'ar' ? 'راجع' : 'Review', d: lang === 'ar' ? 'أسئلة ومراجعة كود مع المحاضر.' : 'Questions and code review with the instructor.' },
    { t: lang === 'ar' ? 'سلّم' : 'Ship', d: lang === 'ar' ? 'تنشر المشروع وتوريه لعميل أو على متجر.' : 'Publish the project and show a client or a store.' },
  ];

  return (
    <>
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: `url(${asset('/images/hero-bg.jpg')})` }} aria-hidden="true" />
        <div className="container hero-inner">
          <motion.div
            className="hero-copy"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={reduce ? {} : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow">
              <i aria-hidden="true" />
              {t('home.eyebrow')}
            </span>
            <h1>{t('home.title')}</h1>
            <p className="lead">{t('home.lead')}</p>
            <div className="hero-actions">
              <Link href="/courses/" className="btn btn-primary">
                {t('common.browse')}
                <ArrowIcon />
              </Link>
              <Link href="/free/" className="btn btn-ghost">
                {t('common.startFree')}
              </Link>
            </div>
            <dl className="hero-stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt>
                    <Counter value={s.value} suffix={s.suffix} />
                  </dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            className="hero-card"
            initial={reduce ? false : { opacity: 0, y: 26, scale: 0.98 }}
            animate={reduce ? {} : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="player">
              <div className="player-media">
                <img src={asset('/images/portrait.jpg')} alt={lang === 'ar' ? 'محمد نايترو' : 'Mohamed Nitro'} width="900" height="1200" />
                <span className="player-shade" aria-hidden="true" />
                <span className="player-badge">
                  <i aria-hidden="true" />
                  {t('home.playerBadge')}
                </span>
                <Link href="/free/" className="play-btn" aria-label={t('common.watchPreview')}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                    <path d="M8 5.5v13l11-6.5z" />
                  </svg>
                </Link>
              </div>
              <div className="player-bar">
                <div>
                  <strong>{t('home.playerTitle')}</strong>
                  <span>{t('home.playerMeta')}</span>
                </div>
                <span className="player-progress">
                  <i style={{ width: '18%' }} />
                </span>
              </div>
            </div>
            <div className="code-chip" dir="ltr">
              <span className="dot r" />
              <span className="dot y" />
              <span className="dot g" />
              <code>
                <em>const</em> career = <em>await</em> build(idea);
              </code>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section" id="tracks">
        <div className="container">
          <Reveal className="section-head">
            <h2>{t('home.tracksTitle')}</h2>
            <p>{t('home.tracksLead')}</p>
          </Reveal>
          <div className="track-grid">
            {TRACKS.map((track, i) => {
              const count = courses.filter((c) => c.track === track.id).length;
              return (
                <Reveal key={track.id} delay={i * 0.06}>
                  <Link href={`/courses/?track=${track.id}`} className={`track-card accent-${track.accent}`}>
                    <span className="track-icon">
                      <TrackIcon id={track.id} />
                    </span>
                    <h3>{tr(track.title)}</h3>
                    <p>{tr(track.blurb)}</p>
                    <span className="track-foot">
                      {count} {t('common.results')}
                      <ArrowIcon size={14} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal className="section-head section-head-row">
            <div>
              <h2>{t('home.featuredTitle')}</h2>
              <p>{t('home.featuredLead')}</p>
            </div>
            <Link href="/courses/" className="btn btn-ghost btn-sm">
              {t('home.featuredCta')}
              <ArrowIcon size={14} />
            </Link>
          </Reveal>
          <div className="course-grid">
            {featuredCourses.slice(0, 3).map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container finder-layout">
          <Reveal className="finder-copy">
            <h2>{t('home.finderTitle')}</h2>
            <p>{t('home.finderLead')}</p>
            <ul className="finder-facts">
              <li>{lang === 'ar' ? 'بيوصلك لكورس واحد محدد، مش قائمة' : 'It lands on one specific course, not a list'}</li>
              <li>{lang === 'ar' ? 'بيفرق مع المستوى والوقت المتاح' : 'It weighs your level and the time you have'}</li>
              <li>{lang === 'ar' ? 'تقدر تجرب تاني في أي وقت' : 'You can restart it any time'}</li>
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <PathFinder />
          </Reveal>
        </div>
      </section>

      <section className="stats-band">
        <div className="container">
          <h2 className="stats-title">{t('home.statsTitle')}</h2>
          <div className="stats-grid">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.05} className="stat">
                <strong>
                  <Counter value={s.value} suffix={s.suffix} />
                </strong>
                <span>{s.label}</span>
              </Reveal>
            ))}
          </div>
          <p className="stats-note">{t('home.proofNote')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <h2>{t('home.methodTitle')}</h2>
            <p>{t('home.methodLead')}</p>
          </Reveal>
          <div className="method-grid">
            {methods.map((m, i) => (
              <Reveal key={m.t} delay={i * 0.06} className="method-step">
                <span className="method-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{m.t}</h3>
                <p>{m.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal className="section-head">
            <h2>{t('home.testimonialsTitle')}</h2>
            <p>{t('home.testimonialsLead')}</p>
          </Reveal>
          <Testimonials />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="cta-band">
            <div>
              <h2>{t('home.ctaTitle')}</h2>
              <p>{t('home.ctaLead')}</p>
            </div>
            <NewsletterForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
