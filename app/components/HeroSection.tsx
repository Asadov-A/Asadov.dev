'use client';

import Image from 'next/image';
import { useTranslationStore } from '../../i18n/store';
import { getAge, withAge } from '../lib/age';

export default function HeroSection() {
  const { t } = useTranslationStore();
  const age = getAge();

  return (
    <section id="hero" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-main">
          <p className="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            {t.hero.kicker}
          </p>
          <h1 className="hero-title">
            {t.hero.title}
            <br />
            <span>{t.hero.titleAccent}</span>
          </h1>
          <p className="hero-lede">{withAge(t.hero.description, age)}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn">
              {t.hero.ctaProjects}
              <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M2 7h10M8 3l4 4-4 4" />
              </svg>
            </a>
            <a href="#contact" className="btn btn-ghost">
              {t.hero.ctaContact}
            </a>
          </div>
        </div>

        <aside className="hero-side">
          <figure className="portrait">
            <div className="portrait-frame">
              <Image
                src="/images/me.jpg"
                alt="Asadbek Asadov"
                fill
                sizes="(max-width: 900px) 116px, 256px"
                priority
                style={{ objectFit: 'cover' }}
              />
            </div>
            <figcaption className="portrait-tag">
              <span className="portrait-name">{t.hero.portraitName}</span>
              <strong>{t.hero.portraitCaption}</strong>
            </figcaption>
          </figure>
        </aside>
      </div>

      <div className="wrap">
        <dl className="hero-meta">
          <div>
            <dt>{t.hero.metaLocation}</dt>
            <dd>{t.hero.metaLocationValue}</dd>
          </div>
          <div>
            <dt>{t.hero.metaFocus}</dt>
            <dd>{t.hero.metaFocusValue}</dd>
          </div>
          <div>
            <dt>{t.hero.metaStatus}</dt>
            <dd>{t.hero.metaStatusValue}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
