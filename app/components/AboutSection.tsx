'use client';

import { useTranslationStore } from '../../i18n/store';
import { useReveal } from '../lib/useReveal';

export default function AboutSection() {
  const { t } = useTranslationStore();
  const revealRef = useReveal<HTMLElement>();

  const stats = [
    { label: t.about.stats.frontend, value: t.about.stats.frontendDesc },
    { label: t.about.stats.backend, value: t.about.stats.backendDesc },
    { label: t.about.stats.gamedev, value: t.about.stats.gamedevDesc },
  ];

  const facts = [
    { label: t.about.factRole, value: t.about.factRoleValue },
    { label: t.about.factBased, value: t.about.factBasedValue },
    { label: t.about.factFocus, value: t.about.factFocusValue },
    { label: t.about.factLanguages, value: t.about.factLanguagesValue },
  ];

  return (
    <section id="about" ref={revealRef} className="section">
      <div className="wrap">
        <header className="section-head reveal-item">
          <div>
            <p className="kicker">01 / Profile</p>
            <h2 className="section-title">
              {t.about.title} <span>{t.about.titleAccent}</span>
            </h2>
          </div>
          <p className="section-note">{t.about.lead}</p>
        </header>

        <div className="about-grid">
          <div className="about-body reveal-item">
            <p>{t.about.p2}</p>
            <p>{t.about.p3}</p>
            <p>{t.about.p4}</p>
            <p className="about-languages">{t.about.languages}</p>

            <dl className="about-stats">
              {stats.map((stat) => (
                <div key={stat.label} className="stat-card">
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="reveal-item">
            <div className="facts">
              <p className="facts-head">{t.about.factsTitle}</p>
              <dl>
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="focus">
              <h3>{t.about.focusTitle}</h3>
              <ul>
                {t.about.focusItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
