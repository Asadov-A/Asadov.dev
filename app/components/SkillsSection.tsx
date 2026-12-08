'use client';

import { useTranslationStore } from '../../i18n/store';
import { useReveal } from '../lib/useReveal';
import { SKILL_GROUPS } from '../lib/skills';

export default function SkillsSection() {
  const { t, locale } = useTranslationStore();
  const revealRef = useReveal<HTMLElement>(0.1);

  return (
    <section id="skills" ref={revealRef} className="section">
      <div className="wrap">
        <header className="section-head reveal-item">
          <div>
            <p className="kicker">03 / Stack</p>
            <h2 className="section-title">
              {t.skills.title} <span>{t.skills.titleAccent}</span>
            </h2>
          </div>
          <p className="section-note">{t.skills.lead}</p>
        </header>

        <div className="skill-groups">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className="skill-group reveal-item">
              <h3>{group.category[locale]}</h3>
              <div className="skill-grid">
                {group.skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div key={skill.name} className="skill-tile">
                      <Icon style={{ color: skill.color }} aria-hidden="true" />
                      <span>{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
