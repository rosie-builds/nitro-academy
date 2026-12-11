'use client';
import Link from 'next/link';
import { useState } from 'react';
import Reveal from './Reveal';
import CourseCard from './CourseCard';
import Curriculum from './Curriculum';
import EnrolDialog from './EnrolDialog';
import LessonPreview from './LessonPreview';
import { ArrowIcon, CheckIcon } from './Icons';
import { useI18n, asset } from '@/lib/i18n';
import { getCourse, courses, TRACKS, LEVELS, LANGUAGES, courseHours, courseLessons, courseMinutes } from '@/lib/courses';

export default function CourseView({ slug }) {
  const { t, tr, lang } = useI18n();
  const course = getCourse(slug);
  const [enrol, setEnrol] = useState(false);
  const [preview, setPreview] = useState(false);

  if (!course) {
    return (
      <section className="page-hero">
        <div className="container">
          <h1>{t('notFound.title')}</h1>
          <Link href="/courses/" className="btn btn-primary">
            {t('notFound.cta')}
          </Link>
        </div>
      </section>
    );
  }

  const track = TRACKS.find((x) => x.id === course.track);
  const level = LEVELS.find((x) => x.id === course.level);
  const language = LANGUAGES.find((x) => x.id === course.lang);
  const related = courses.filter((c) => c.slug !== course.slug && c.track === course.track).slice(0, 3);
  const fallbackRelated = courses.filter((c) => c.slug !== course.slug).slice(0, 3);
  const shown = related.length ? related : fallbackRelated;

  const faq =
    lang === 'ar'
      ? [
          { q: 'الكورس مناسب لمين؟', a: `لكل حد مستواه ${tr(level.label)} وعايز يبني حاجة كاملة، مش يحفظ أوامر. لو مش متأكد، جرّب اختيار المسار في الصفحة الرئيسية.` },
          { q: 'المحتوى بالعربي ولا إنجليزي؟', a: `الشرح ${tr(language.label)}، وأسماء الأدوات والكود بالإنجليزي زي الشغل الحقيقي.` },
          { q: 'فيه مشروع في الآخر؟', a: 'أيوه، كل وحدة بتضيف جزء شغال على مشروع واحد بتسلّمه في آخر المسار.' },
        ]
      : [
          { q: 'Who is this course for?', a: `Anyone at the ${tr(level.label).toLowerCase()} level who wants to build something complete, not memorise commands. Unsure? Try the track finder on the home page.` },
          { q: 'Is it in Arabic or English?', a: `Teaching is in ${tr(language.label)}, with tool names and code in English as they are at work.` },
          { q: 'Is there a final project?', a: 'Yes. Each module adds a working piece to one project you deliver at the end of the track.' },
        ];

  return (
    <>
      <section className="course-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="breadcrumb">
            <Link href="/courses/">{t('nav.courses')}</Link>
            <span aria-hidden="true">/</span>
            <span>{tr(track.title)}</span>
          </nav>
          <div className="course-hero-grid">
            <div>
              <div className="chip-row chip-row-static">
                <span className="chip chip-solid">{tr(track.title)}</span>
                <span className="chip">{tr(level.label)}</span>
                <span className="chip">{tr(language.label)}</span>
              </div>
              <h1>{tr(course.title)}</h1>
              <p className="lead">{tr(course.summary)}</p>
              <div className="course-facts">
                <div>
                  <strong>{courseHours(course)}</strong>
                  <span>{t('common.hours')}</span>
                </div>
                <div>
                  <strong>{courseLessons(course)}</strong>
                  <span>{t('common.lessons')}</span>
                </div>
                <div>
                  <strong>{course.modules.length}</strong>
                  <span>{t('common.modules')}</span>
                </div>
                <div>
                  <strong>{course.rating}</strong>
                  <span>{lang === 'ar' ? 'تقييم (نموذج)' : 'rating (sample)'}</span>
                </div>
              </div>
              <div className="hero-actions">
                <button type="button" className="btn btn-primary" onClick={() => setEnrol(true)}>
                  {t('common.enroll')}
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => setPreview(true)}>
                  {t('common.watchPreview')}
                </button>
              </div>
            </div>

            <aside className="price-card">
              <div className="price-art">
                <img src={asset(`/images/${course.art}.jpg`)} alt="" width="1400" height="933" />
                <span className="price-play" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <path d="M8 5.5v13l11-6.5z" />
                  </svg>
                </span>
              </div>
              <div className="price-head">
                {course.oldPrice && <s>{course.oldPrice.toLocaleString('en-US')}</s>}
                <strong>{course.price.toLocaleString('en-US')}</strong>
                <em>{t('common.egp')}</em>
              </div>
              <ul className="price-list">
                {t('course.includesList').map((item) => (
                  <li key={item}>
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>
              <button type="button" className="btn btn-primary btn-block" onClick={() => setEnrol(true)}>
                {t('common.enrollNow')}
              </button>
              <p className="form-note">{t('course.enrolNote')}</p>
            </aside>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container course-body-grid">
          <div className="course-main">
            <Reveal>
              <h2 className="h2-sm">{t('course.outcomes')}</h2>
              <ul className="outcome-grid">
                {tr(course.outcomes).map((o) => (
                  <li key={o}>
                    <span className="outcome-check" aria-hidden="true">
                      <CheckIcon />
                    </span>
                    {o}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal>
              <div className="curriculum-head">
                <h2 className="h2-sm">{t('course.curriculum')}</h2>
                <span className="curriculum-total">
                  {course.modules.length} {t('common.modules')} · {courseLessons(course)} {t('common.lessons')} · {courseMinutes(course)} {t('common.minutes')}
                </span>
              </div>
              <Curriculum course={course} onPreview={() => setPreview(true)} />
            </Reveal>

            <Reveal>
              <h2 className="h2-sm">{t('course.faqTitle')}</h2>
              <div className="faq">
                {faq.map((item) => (
                  <details key={item.q} className="faq-item">
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>

          <aside className="course-side">
            <Reveal className="instructor-card">
              <div className="instructor-head">
                <img src={asset('/images/portrait.jpg')} alt={lang === 'ar' ? 'محمد نايترو' : 'Mohamed Nitro'} width="900" height="1200" />
                <div>
                  <span className="eyebrow-sm">{t('course.instructor')}</span>
                  <strong>Mohamed Nitro</strong>
                  <em>{lang === 'ar' ? 'مبرمج مستقل — مصر' : 'Freelance programmer — Egypt'}</em>
                </div>
              </div>
              <p>{t('course.instructorBio')}</p>
              <Link href="/about/" className="link-arrow">
                {t('course.instructorCta')}
                <ArrowIcon size={14} />
              </Link>
            </Reveal>

            <Reveal className="tools-card">
              <span className="eyebrow-sm">{lang === 'ar' ? 'الأدوات في الكورس' : 'Tools in this course'}</span>
              <ul className="tool-list">
                {course.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal className="section-head">
            <h2>{t('course.related')}</h2>
          </Reveal>
          <div className="course-grid">
            {shown.map((c) => (
              <CourseCard key={c.slug} course={c} />
            ))}
          </div>
        </div>
      </section>

      <EnrolDialog open={enrol} onClose={() => setEnrol(false)} course={course} />
      <LessonPreview open={preview} onClose={() => setPreview(false)} course={course} />
    </>
  );
}
