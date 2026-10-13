'use client';

import { useTranslationStore } from '../../i18n/store';
import {
  SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiVuedotjs, SiNuxt, SiTailwindcss,
  SiNodedotjs, SiExpress, SiPostgresql, SiSqlite, SiPython,
  SiUnity, SiSharp, SiGit, SiVercel, SiFigma, SiRender, SiHtml5, SiCss
} from 'react-icons/si';
import { IconType } from 'react-icons';

interface Skill {
  name: string;
  icon: IconType;
  color: string;
}

interface SkillCategory {
  category: string;
  icon: string;
  skills: Skill[];
}

// Icons whose brand color is white need a dark chip behind them,
// otherwise they disappear in light theme.
const needsDarkChip = (color: string) => color.toLowerCase() === '#ffffff';

export default function SkillsSection() {
  const { t, locale } = useTranslationStore();

  const SKILLS: SkillCategory[] = [
    {
      category: locale === 'ru' ? 'Фронтенд' : locale === 'uz' ? 'Frontend' : 'Frontend',
      icon: '🎨',
      skills: [
        { name: 'HTML', icon: SiHtml5, color: '#E34F26' },
        { name: 'CSS', icon: SiCss, color: '#1572B6' },
        { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
        { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
        { name: 'React', icon: SiReact, color: '#61DAFB' },
        { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
        { name: 'Vue.js', icon: SiVuedotjs, color: '#42B883' },
        { name: 'Nuxt.js', icon: SiNuxt, color: '#00DC82' },
        { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
      ]
    },
    {
      category: locale === 'ru' ? 'Бэкенд и Базы данных' : locale === 'uz' ? "Backend va Ma'lumotlar bazasi" : 'Backend & Database',
      icon: '⚙️',
      skills: [
        { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
        { name: 'Express', icon: SiExpress, color: '#ffffff' },
        { name: 'Python', icon: SiPython, color: '#3776AB' },
        { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
        { name: 'LiteSQL', icon: SiSqlite, color: '#003B57' },
      ]
    },
    {
      category: locale === 'ru' ? 'Инструменты и Геймдев' : locale === 'uz' ? 'Asboblar va GameDev' : 'Tools & GameDev',
      icon: '🛠️',
      skills: [
        { name: 'Unity', icon: SiUnity, color: '#ffffff' },
        { name: 'C#', icon: SiSharp, color: '#239120' },
        { name: 'Git', icon: SiGit, color: '#F05032' },
        { name: 'Vercel', icon: SiVercel, color: '#ffffff' },
        { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
        { name: 'Render', icon: SiRender, color: '#46E3B7' },
      ]
    }
  ];

  return (
    <section id="skills" className="section relative">
      <div className="section-container">
        <h2 className="section-title text-center mb-4">
          {t.skills.title} <span className="gradient-text">{t.skills.titleAccent}</span>
        </h2>
        <p className="text-center text-muted max-w-xl mx-auto mb-12" style={{ color: 'var(--text-muted)' }}>
          {locale === 'ru'
            ? 'Набор инструментов и технологий, на которых я специализируюсь при создании приложений.'
            : locale === 'uz'
            ? 'Ilovalar yaratishda foydalanadigan asosiy texnologiyalarim va asboblarim.'
            : 'A curated collection of tools and technologies that I specialize in for engineering digital solutions.'}
        </p>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {SKILLS.map((cat) => (
            <div key={cat.category} className="skill-category-card">
              <div className="skill-category-header">
                <span className="skill-category-icon">{cat.icon}</span>
                <h3 className="skill-category-title">{cat.category}</h3>
              </div>
              <div className="skill-grid">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="skill-item"
                    style={{ '--skill-color': skill.color } as React.CSSProperties}
                  >
                    <div
                      className="skill-item-icon"
                      style={{
                        backgroundColor: needsDarkChip(skill.color) ? 'rgba(24,24,28,0.92)' : `${skill.color}15`,
                      }}
                    >
                      <skill.icon aria-hidden="true" focusable="false" style={{ color: skill.color, fontSize: '1.1rem' }} />
                    </div>
                    <span className="skill-item-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}