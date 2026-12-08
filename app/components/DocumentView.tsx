'use client';

import { useTranslationStore } from '../../i18n/store';
import { getAge, withAge } from '../lib/age';
import { PROJECTS, STATUS_LABELS } from '../lib/projects';
import { SKILL_GROUPS } from '../lib/skills';
import { EMAIL, SOCIALS } from '../lib/socials';
import { TOOLS } from './ToolsSection';

const LOCALES = ['en', 'ru', 'uz'] as const;

const LABELS = {
  en: {
    bar: 'Curriculum vitae',
    print: 'Print / Save PDF',
    back: 'Back to site',
    summary: 'Summary',
    projects: 'Selected projects',
    skills: 'Technical skills',
    tools: 'Tooling',
    languages: 'Languages',
    contact: 'Contact',
    updated: 'Updated December 2026',
    role: 'Full-stack developer · Tashkent, Uzbekistan',
    location: 'Tashkent, Uzbekistan (UTC+5)',
    languageList: ['Uzbek (native)', 'Russian (fluent)', 'English (professional)'],
  },
  ru: {
    bar: 'Резюме',
    print: 'Печать / PDF',
    back: 'Вернуться на сайт',
    summary: 'О себе',
    projects: 'Избранные проекты',
    skills: 'Технические навыки',
    tools: 'Инструменты',
    languages: 'Языки',
    contact: 'Контакты',
    updated: 'Обновлено: декабрь 2026',
    role: 'Full-stack разработчик · Ташкент, Узбекистан',
    location: 'Ташкент, Узбекистан (UTC+5)',
    languageList: ['Узбекский (родной)', 'Русский (свободно)', 'Английский (профессиональный)'],
  },
  uz: {
    bar: 'Rezyume',
    print: 'Çop etiş / PDF',
    back: 'Saytga qaytiş',
    summary: 'Özim haqimda',
    projects: 'Tanlangan loyihalar',
    skills: 'Texnik könikmalar',
    tools: 'Asboblar',
    languages: 'Tillar',
    contact: 'Aloqa',
    updated: 'Yangilangan: dekabr 2026',
    role: 'Full-stack dasturçi · Toşkent, Özbekiston',
    location: 'Toşkent, Özbekiston (UTC+5)',
    languageList: ['Özbek (ona tili)', 'Rus (erkin)', 'Ingliz (kasbiy)'],
  },
};

export default function DocumentView({ onExit }: { onExit: () => void }) {
  const { t, locale, setLocale } = useTranslationStore();
  const labels = LABELS[locale];
  const age = getAge();

  const contactLinks = SOCIALS.filter((social) => !social.mail).slice(0, 4);

  return (
    <div className="doc-root">
      <div className="doc-bar">
        <div className="doc-bar-inner">
          <span className="doc-bar-label">{labels.bar}</span>
          <div className="doc-actions">
            <div className="doc-langs" role="group" aria-label="Language">
              {LOCALES.map((code) => (
                <button
                  key={code}
                  type="button"
                  className="doc-lang"
                  data-active={locale === code}
                  aria-pressed={locale === code}
                  onClick={() => setLocale(code)}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
            <button type="button" className="doc-btn" onClick={() => window.print()}>
              {labels.print}
            </button>
            <button type="button" className="doc-btn doc-btn-primary" onClick={onExit}>
              {labels.back}
            </button>
          </div>
        </div>
      </div>

      <main className="doc-page">
        <header className="doc-header">
          <h1 className="doc-name">Asadbek Asadov</h1>
          <p className="doc-role">{labels.role}</p>
          <div className="doc-contact">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href="https://t.me/aasad_tg" target="_blank" rel="noreferrer">
              t.me/aasad_tg
            </a>
            <a href="https://github.com/Asadov-A" target="_blank" rel="noreferrer">
              github.com/Asadov-A
            </a>
            <a href="https://asadovdev.uz">asadovdev.uz</a>
          </div>
        </header>

        <section className="doc-section">
          <h2>{labels.summary}</h2>
          <p>{withAge(t.hero.description, age)}</p>
          <p>{t.about.p2}</p>
          <p>{t.about.p3}</p>
        </section>

        <section className="doc-section">
          <h2>{labels.projects}</h2>
          <ul className="doc-list">
            {PROJECTS.map((project) => (
              <li key={project.id}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0 }}>
                    <span className="doc-item-name">{project.name}</span>
                    {' · '}
                    <span>{project.category[locale]}</span>
                    <span className="doc-item-desc">{project.description[locale]}</span>
                  </p>
                  {project.link && (
                    <p className="doc-item-desc" style={{ marginTop: 4 }}>
                      <a href={project.link} target="_blank" rel="noreferrer">
                        {project.link.replace(/^https?:\/\//, '')}
                      </a>
                    </p>
                  )}
                </div>
                <span className="doc-item-meta">{STATUS_LABELS[project.status][locale]}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="doc-section">
          <h2>{labels.skills}</h2>
          <dl>
            {SKILL_GROUPS.map((group) => (
              <div key={group.id} className="doc-skill-row">
                <dt>{group.category[locale]}</dt>
                <dd>{group.skills.map((skill) => skill.name).join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="doc-section">
          <h2>{labels.tools}</h2>
          <ul className="doc-inline">
            {TOOLS.map((tool) => (
              <li key={tool.name}>{tool.name}</li>
            ))}
          </ul>
        </section>

        <section className="doc-section">
          <h2>{labels.languages}</h2>
          <ul className="doc-inline">
            {labels.languageList.map((language) => (
              <li key={language}>{language}</li>
            ))}
          </ul>
        </section>

        <section className="doc-section">
          <h2>{labels.contact}</h2>
          <p>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            {' · '}
            {contactLinks.map((social) => (
              <span key={social.name}>
                <a href={social.url} target="_blank" rel="noreferrer">
                  {social.name}
                </a>
                {' · '}
              </span>
            ))}
            {labels.location}
          </p>
        </section>

        <footer className="doc-foot">
          <span>© {new Date().getFullYear()} Asadbek Asadov</span>
          <span>{labels.updated}</span>
        </footer>
      </main>
    </div>
  );
}
