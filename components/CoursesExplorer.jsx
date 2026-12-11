'use client';
import { useEffect, useMemo, useState } from 'react';
import CourseCard from './CourseCard';
import { useI18n } from '@/lib/i18n';
import { courses, TRACKS, LEVELS, LANGUAGES } from '@/lib/courses';

export default function CoursesExplorer() {
  const { t, tr } = useI18n();
  const [q, setQ] = useState('');
  const [track, setTrack] = useState('all');
  const [level, setLevel] = useState('all');
  const [language, setLanguage] = useState('all');
  const [sort, setSort] = useState('popular');

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('track');
    if (param && TRACKS.some((item) => item.id === param)) setTrack(param);
  }, []);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let out = courses.filter((c) => {
      if (track !== 'all' && c.track !== track) return false;
      if (level !== 'all' && c.level !== level) return false;
      if (language !== 'all' && c.lang !== language && c.lang !== 'both') return false;
      if (!needle) return true;
      const hay = [c.title.ar, c.title.en, c.tagline.ar, c.tagline.en, ...c.tools].join(' ').toLowerCase();
      return hay.includes(needle);
    });
    if (sort === 'popular') out = [...out].sort((a, b) => b.students - a.students);
    if (sort === 'price') out = [...out].sort((a, b) => a.price - b.price);
    if (sort === 'new') out = [...out].reverse();
    return out;
  }, [q, track, level, language, sort]);

  const reset = () => {
    setQ('');
    setTrack('all');
    setLevel('all');
    setLanguage('all');
    setSort('popular');
  };

  const active = q || track !== 'all' || level !== 'all' || language !== 'all';

  return (
    <div className="explorer">
      <div className="explorer-top">
        <div className="search-wrap">
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
            <circle cx="9" cy="9" r="5.6" stroke="currentColor" strokeWidth="1.6" />
            <path d="M13.2 13.2L17 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('common.search')}
            aria-label={t('common.search')}
          />
        </div>
        <label className="sort">
          <span>{t('courses.sortLabel')}</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="popular">{t('courses.sortPopular')}</option>
            <option value="new">{t('courses.sortNew')}</option>
            <option value="price">{t('courses.sortPrice')}</option>
          </select>
        </label>
      </div>

      <div className="chip-row" role="group" aria-label={t('common.track')}>
        <button type="button" className={`filter-chip ${track === 'all' ? 'is-active' : ''}`} onClick={() => setTrack('all')}>
          {t('courses.trackAll')}
        </button>
        {TRACKS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`filter-chip ${track === item.id ? 'is-active' : ''}`}
            onClick={() => setTrack(item.id)}
          >
            {tr(item.title)}
          </button>
        ))}
      </div>

      <div className="explorer-filters">
        <label className="mini-select">
          <span>{t('common.level')}</span>
          <select value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="all">{t('courses.levelAll')}</option>
            {LEVELS.map((item) => (
              <option key={item.id} value={item.id}>
                {tr(item.label)}
              </option>
            ))}
          </select>
        </label>
        <label className="mini-select">
          <span>{t('common.language')}</span>
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="all">{t('courses.langAll')}</option>
            {LANGUAGES.map((item) => (
              <option key={item.id} value={item.id}>
                {tr(item.label)}
              </option>
            ))}
          </select>
        </label>
        <div className="results-count" aria-live="polite">
          <strong>{list.length}</strong> {t('courses.count')}
        </div>
        {active && (
          <button type="button" className="reset-btn" onClick={reset}>
            {t('courses.reset')}
          </button>
        )}
      </div>

      {list.length === 0 ? (
        <div className="empty-state">
          <p>{t('courses.empty')}</p>
          <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>
            {t('common.clear')}
          </button>
        </div>
      ) : (
        <div className="course-grid">
          {list.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
