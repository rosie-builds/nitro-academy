'use client';
import CoursesExplorer from '@/components/CoursesExplorer';
import { useI18n } from '@/lib/i18n';

export default function CoursesPage() {
  const { t } = useI18n();
  return (
    <section className="page-hero">
      <div className="container">
        <h1>{t('courses.title')}</h1>
        <p className="lead">{t('courses.lead')}</p>
      </div>
      <div className="container">
        <CoursesExplorer />
      </div>
    </section>
  );
}
