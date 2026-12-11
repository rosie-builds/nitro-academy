'use client';
import Dialog from './Dialog';
import { useI18n } from '@/lib/i18n';

export default function LessonPreview({ open, onClose, course }) {
  const { t, tr } = useI18n();
  const points = tr(course.preview.points) || [];
  return (
    <Dialog open={open} onClose={onClose} title={tr(course.preview.title)}>
      <div className="preview-body">
        <div className="preview-screen">
          <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/${course.art}.jpg`} alt="" width="1400" height="933" />
          <span className="preview-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
          </span>
          <span className="preview-label">{t('common.preview')}</span>
        </div>
        <ul className="preview-points">
          {(Array.isArray(points) ? points : []).map((p) => (
            <li key={p}>
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                <path d="M3 8.5l3.2 3.2L13 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {p}
            </li>
          ))}
        </ul>
        <p className="form-note">{t('common.demoNote')}</p>
      </div>
    </Dialog>
  );
}
