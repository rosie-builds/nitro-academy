'use client';
import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { TRACKS } from '@/lib/courses';

export default function SignupForm() {
  const { t, tr } = useI18n();
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', interest: TRACKS[0].id, newsletter: true });

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setDone(true);
  };

  if (done) {
    return (
      <div className="form-done" role="status">
        <div className="done-check" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
            <path d="M5 12.5l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="done-title">{t('free.done')}</p>
        <p className="done-note">{t('free.doneNote')}</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit}>
      <label className="field">
        <span>{t('free.name')}</span>
        <input required value={form.name} onChange={set('name')} autoComplete="name" />
      </label>
      <label className="field">
        <span>{t('free.email')}</span>
        <input required type="email" value={form.email} onChange={set('email')} autoComplete="email" />
      </label>
      <label className="field">
        <span>{t('free.interest')}</span>
        <select value={form.interest} onChange={set('interest')}>
          {TRACKS.map((track) => (
            <option key={track.id} value={track.id}>
              {tr(track.title)}
            </option>
          ))}
        </select>
      </label>
      <label className="check">
        <input type="checkbox" checked={form.newsletter} onChange={set('newsletter')} />
        <span>{t('free.newsletter')}</span>
      </label>
      <p className="form-note">{t('free.formNote')}</p>
      <button type="submit" className="btn btn-primary btn-block">
        {t('free.button')}
      </button>
    </form>
  );
}
