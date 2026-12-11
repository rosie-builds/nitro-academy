'use client';
import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n';

const SLOTS = ['10:00', '12:00', '14:00', '16:00', '18:00', '20:00'];

export default function BookingForm() {
  const { t, lang } = useI18n();
  const [days, setDays] = useState([]);
  const [done, setDone] = useState(false);
  const [ref, setRef] = useState('');
  const [form, setForm] = useState({ topic: 0, day: 0, slot: '12:00', message: '', email: '' });

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
    const list = [];
    for (let i = 1; i <= 6; i += 1) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      list.push({ label: fmt.format(d), value: d.toISOString().slice(0, 10) });
    }
    setDays(list);
  }, [lang]);

  const submit = (e) => {
    e.preventDefault();
    setRef('BK-' + Math.random().toString(36).slice(2, 7).toUpperCase());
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
        <p className="done-title">
          {t('contact.done')} <strong>{ref}</strong>
        </p>
        <p className="done-note">{t('contact.doneNote')}</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit}>
      <label className="field">
        <span>{t('contact.topic')}</span>
        <select value={form.topic} onChange={(e) => setForm({ ...form, topic: Number(e.target.value) })}>
          {t('contact.topics').map((topic, i) => (
            <option key={topic} value={i}>
              {topic}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>{t('free.email')}</span>
        <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" />
      </label>
      <div className="field">
        <span>{t('contact.date')}</span>
        <div className="day-chips">
          {days.map((d, i) => (
            <button
              key={d.value}
              type="button"
              className={`day-chip ${form.day === i ? 'is-active' : ''}`}
              onClick={() => setForm({ ...form, day: i })}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>
      <div className="field">
        <span>{t('contact.time')}</span>
        <div className="slot-grid">
          {SLOTS.map((s) => (
            <button
              key={s}
              type="button"
              className={`slot ${form.slot === s ? 'is-active' : ''}`}
              onClick={() => setForm({ ...form, slot: s })}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <label className="field">
        <span>{t('contact.message')}</span>
        <textarea
          rows={4}
          placeholder={t('contact.messagePlaceholder')}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </label>
      <button type="submit" className="btn btn-primary btn-block">
        {t('contact.button')}
      </button>
      <p className="form-note">{t('contact.doneNote')}</p>
    </form>
  );
}
