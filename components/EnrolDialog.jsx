'use client';
import { useState } from 'react';
import Dialog from './Dialog';
import { useI18n } from '@/lib/i18n';

export default function EnrolDialog({ open, onClose, course }) {
  const { t, tr } = useI18n();
  const [sent, setSent] = useState(false);
  const [ref, setRef] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const code = 'NA-' + Math.random().toString(36).slice(2, 7).toUpperCase();
    setRef(code);
    setSent(true);
  };

  const close = () => {
    onClose();
    window.setTimeout(() => {
      setSent(false);
      setName('');
      setEmail('');
    }, 250);
  };

  return (
    <Dialog open={open} onClose={close} title={`${t('course.enrolTitle')} ${tr(course.title)}`}>
      {sent ? (
        <div className="dialog-done">
          <div className="done-check" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
              <path d="M5 12.5l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="done-title">
            {t('course.enrolDone')} <strong>{ref}</strong>
          </p>
          <p className="done-note">{t('course.enrolDoneNote')}</p>
          <button type="button" className="btn btn-primary" onClick={close}>
            {t('common.close')}
          </button>
        </div>
      ) : (
        <form className="form" onSubmit={submit}>
          <label className="field">
            <span>{t('course.formName')}</span>
            <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </label>
          <label className="field">
            <span>{t('course.formEmail')}</span>
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          </label>
          <p className="form-note">{t('course.enrolNote')}</p>
          <button type="submit" className="btn btn-primary btn-block">
            {t('course.formSubmit')}
          </button>
        </form>
      )}
    </Dialog>
  );
}
