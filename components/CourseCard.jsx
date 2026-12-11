'use client';
import Link from 'next/link';
import { useI18n, asset } from '@/lib/i18n';
import { TRACKS, LEVELS, LANGUAGES, courseHours, courseLessons } from '@/lib/courses';

export default function CourseCard({ course }) {
  const { tr, t } = useI18n();
  const track = TRACKS.find((x) => x.id === course.track);
  const level = LEVELS.find((x) => x.id === course.level);
  const language = LANGUAGES.find((x) => x.id === course.lang);

  return (
    <Link href={`/courses/${course.slug}/`} className={`course-card accent-${course.accent}`}>
      <div className="course-art">
        <img src={asset(`/images/${course.art}.jpg`)} alt="" loading="lazy" width="1400" height="933" />
        <div className="course-art-shade" />
        <span className="chip chip-track">{tr(track.title)}</span>
        <span className="chip chip-ghost">{tr(level.label)}</span>
      </div>
      <div className="course-body">
        <h3>{tr(course.title)}</h3>
        <p>{tr(course.tagline)}</p>
        <ul className="course-meta">
          <li>
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="6.4" stroke="currentColor" strokeWidth="1.3" />
              <path d="M8 4.6V8l2.4 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            {courseHours(course)} {t('common.hours')}
          </li>
          <li>
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
              <path d="M3 3.5h10v9H3z" stroke="currentColor" strokeWidth="1.3" />
              <path d="M5.5 6.5h5M5.5 9.5h3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            {courseLessons(course)} {t('common.lessons')}
          </li>
          <li className="course-lang">{tr(language.label)}</li>
        </ul>
        <div className="course-foot">
          <span className="course-price">
            {course.oldPrice && <s>{course.oldPrice.toLocaleString('en-US')}</s>}
            <strong>{course.price.toLocaleString('en-US')}</strong>
            <em>{t('common.egp')}</em>
          </span>
          <span className="course-arrow" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
              <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
