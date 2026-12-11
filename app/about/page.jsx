'use client';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { ArrowIcon } from '@/components/Icons';
import { useI18n, asset } from '@/lib/i18n';

const PROJECTS = [
  { n: 'EduCenter', d: { ar: 'لوحة تحكم لمراكز تعليمية: طلاب، كورسات، جداول، امتحانات ومدفوعات.', en: 'Dashboard for education centres: students, courses, schedules, exams and payments.' }, tags: ['Next.js', 'Node.js', 'PostgreSQL'] },
  { n: 'CareClinic', d: { ar: 'نظام إدارة عيادة بالعربي: مواعيد، مرضى، أطباء وملفات طبية.', en: 'Arabic clinic management: appointments, patients, doctors and medical records.' }, tags: ['Desktop', 'Arabic UI'] },
  { n: 'Nitro Code', d: { ar: 'مساعد برمجة بالذكاء الاصطناعي: محادثة، وكلاء، قوالب وتبديل موديلات.', en: 'AI coding assistant: chat, agents, templates and model switching.' }, tags: ['Next.js', 'OpenAI', 'Postgres'] },
  { n: 'LumiBet Store', d: { ar: 'متجر إضاءة عربي RTL بفلاتر وصفحات منتج وسلة سلسة.', en: 'Arabic RTL lighting store with filters, product pages and a smooth cart.' }, tags: ['React', 'Stripe'] },
  { n: 'WorkFlow HR', d: { ar: 'نظام موارد بشرية: موظفين، حضور، إجازات ورواتب.', en: 'HR system: employees, attendance, leave and payroll.' }, tags: ['React', 'PostgreSQL'] },
  { n: 'RealHomes', d: { ar: 'بوابة عقارات عربية ببحث متقدم وقوائم ومشاريع.', en: 'Arabic real-estate portal with search, listings and projects.' }, tags: ['Next.js', 'Maps API'] },
];

export default function AboutPage() {
  const { t, tr, lang } = useI18n();
  return (
    <>
      <section className="about-hero">
        <div className="container about-hero-grid">
          <Reveal>
            <span className="eyebrow">
              <i aria-hidden="true" />
              Mohamed Nitro
            </span>
            <h1>{t('about.title')}</h1>
            <p className="lead">{t('about.lead')}</p>
            <div className="hero-actions">
              <Link href="/courses/" className="btn btn-primary">
                {t('common.browse')}
                <ArrowIcon />
              </Link>
              <a className="btn btn-ghost" href="https://mohamed-nitro.vercel.app/" target="_blank" rel="noreferrer noopener">
                {t('about.portfolioCta')}
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="about-portrait">
            <img src={asset('/images/portrait.jpg')} alt={lang === 'ar' ? 'محمد نايترو' : 'Mohamed Nitro'} width="900" height="1200" />
            <figcaption>{t('about.portraitCaption')}</figcaption>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container about-story">
          <Reveal>
            <h2>{t('about.storyTitle')}</h2>
          </Reveal>
          <Reveal delay={0.06} className="story-body">
            {t('about.story').map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal className="section-head">
            <h2>{t('about.principlesTitle')}</h2>
          </Reveal>
          <div className="principle-grid">
            {t('about.principles').map((p, i) => (
              <Reveal key={p.t} delay={i * 0.05} className="principle">
                <span className="principle-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <h2>{t('about.builtTitle')}</h2>
            <p>{t('about.builtLead')}</p>
          </Reveal>
          <div className="project-grid">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.04} className="project-card">
                <h3>{p.n}</h3>
                <p>{tr(p.d)}</p>
                <ul>
                  {p.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <p className="form-note project-note">{t('common.demoNote')}</p>
        </div>
      </section>
    </>
  );
}
