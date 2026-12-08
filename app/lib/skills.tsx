import type { IconType } from 'react-icons';
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiVuedotjs,
  SiNuxt,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiSqlite,
  SiPython,
  SiSupabase,
  SiUnity,
  SiSharp,
  SiGit,
  SiVercel,
  SiFigma,
  SiRender,
  SiHtml5,
  SiCss,
} from 'react-icons/si';
import type { Localized } from './projects';

export interface Skill {
  name: string;
  icon: IconType;
  color: string;
}

export interface SkillGroup {
  id: string;
  category: Localized;
  skills: Skill[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    category: { en: 'Frontend', ru: 'Фронтенд', uz: 'Frontend' },
    skills: [
      { name: 'HTML', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS', icon: SiCss, color: '#1572B6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#E9C46A' },
      { name: 'TypeScript', icon: SiTypescript, color: '#4C8FD1' },
      { name: 'React', icon: SiReact, color: '#5FB8D8' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#E6EDF5' },
      { name: 'Vue.js', icon: SiVuedotjs, color: '#4FB98C' },
      { name: 'Nuxt.js', icon: SiNuxt, color: '#3FBF8F' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#4FB0C6' },
    ],
  },
  {
    id: 'backend',
    category: { en: 'Backend & data', ru: 'Бэкенд и данные', uz: "Backend va ma'lumotlar" },
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#5EA06E' },
      { name: 'Express', icon: SiExpress, color: '#D6DFE8' },
      { name: 'Python', icon: SiPython, color: '#5A8FC0' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#6C8BD8' },
      { name: 'SQLite', icon: SiSqlite, color: '#6FA6C4' },
      { name: 'Supabase', icon: SiSupabase, color: '#4FBF93' },
    ],
  },
  {
    id: 'tools',
    category: { en: 'Tools & game dev', ru: 'Инструменты и геймдев', uz: 'Asboblar va geymdev' },
    skills: [
      { name: 'Unity', icon: SiUnity, color: '#D6DFE8' },
      { name: 'C#', icon: SiSharp, color: '#7FA98A' },
      { name: 'Git', icon: SiGit, color: '#D08A76' },
      { name: 'Vercel', icon: SiVercel, color: '#D6DFE8' },
      { name: 'Figma', icon: SiFigma, color: '#D08A76' },
      { name: 'Render', icon: SiRender, color: '#6FB99A' },
    ],
  },
];
