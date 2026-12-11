'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { dict } from './dict';

export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const asset = (p) => `${BASE}${p}`;

const I18nCtx = createContext(null);

export function I18nProvider({ children }) {
  const [lang, setLang] = useState('ar');

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('nitro-lang');
      if (stored === 'en' || stored === 'ar') setLang(stored);
    } catch (e) {}
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem('nitro-lang', lang);
    } catch (e) {}
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggle: () => setLang((l) => (l === 'ar' ? 'en' : 'ar')),
      t: (path) => {
        const out = path.split('.').reduce((o, k) => (o == null ? o : o[k]), dict[lang]);
        return out == null ? path : out;
      },
      tr: (obj) => (obj == null ? '' : obj[lang] != null ? obj[lang] : obj.ar != null ? obj.ar : obj.en),
      dir: lang === 'ar' ? 'rtl' : 'ltr',
    }),
    [lang]
  );

  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>;
}

export const useI18n = () => useContext(I18nCtx);
