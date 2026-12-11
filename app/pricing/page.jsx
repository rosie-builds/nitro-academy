'use client';
import Link from 'next/link';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { CheckIcon } from '@/components/Icons';
import { useI18n } from '@/lib/i18n';

export default function PricingPage() {
  const { t, lang } = useI18n();
  const [yearly, setYearly] = useState(false);
  const plans = t('pricing.plans');

  const priceFor = (plan, index) => {
    if (index === 1) return yearly ? 4990 : plan.price;
    return plan.price;
  };
  const unitFor = (plan, index) => {
    if (index === 1) return yearly ? (lang === 'ar' ? 'سنويًا' : 'per year') : plan.unit;
    return plan.unit;
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>{t('pricing.title')}</h1>
          <p className="lead">{t('pricing.lead')}</p>
          <div className="billing-toggle" role="group" aria-label={t('pricing.title')}>
            <button type="button" className={!yearly ? 'is-active' : ''} onClick={() => setYearly(false)}>
              {t('pricing.monthly')}
            </button>
            <button type="button" className={yearly ? 'is-active' : ''} onClick={() => setYearly(true)}>
              {t('pricing.yearly')}
              <span>{t('pricing.yearlyNote')}</span>
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container plan-grid">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.06} className={`plan-card ${plan.popular ? 'is-popular' : ''}`}>
              {plan.popular && <span className="plan-badge">{t('common.popular')}</span>}
              <h2>{plan.name}</h2>
              <p className="plan-desc">{plan.desc}</p>
              <div className="plan-price">
                <strong>{priceFor(plan, i).toLocaleString('en-US')}</strong>
                <em>{t('common.egp')}</em>
                <span>{unitFor(plan, i)}</span>
              </div>
              <ul className="plan-features">
                {plan.features.map((f) => (
                  <li key={f}>
                    <CheckIcon />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href={i === 0 ? '/courses/' : '/free/'} className={`btn ${plan.popular ? 'btn-primary' : 'btn-ghost'} btn-block`}>
                {plan.cta}
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="container">
          <p className="form-note pricing-note">{t('common.demoNote')}</p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal className="section-head">
            <h2>{t('pricing.faqTitle')}</h2>
          </Reveal>
          <div className="faq faq-wide">
            {t('pricing.faq').map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
