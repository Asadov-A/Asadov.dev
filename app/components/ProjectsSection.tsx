'use client';

import { useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import { motion } from 'framer-motion';
import { useTranslationStore } from '../../i18n/store';
import Dachago from '../../public/images/dachago.png';
import Cortex from '../../public/images/cortex.png';
import Ishchi24 from '../../public/images/ishchi24.png';
import Formo from '../../public/images/formo.png';

type Stage = 'dev' | 'planning' | 'idea' | 'cancelled';

interface Project {
  title: string;
  logo: StaticImageData;
  fit?: string;
  gradient: string;
  description: string;
  tags: string[];
  link: string;
  role: string;
  stage: Stage;
  features: string;
}

export default function ProjectsSection() {
  const { t, locale } = useTranslationStore();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const getTranslation = (ru: string, uz: string, en: string) => {
    if (locale === 'ru') return ru;
    if (locale === 'uz') return uz;
    return en;
  };

  const PROJECTS: Project[] = [
    {
      title: 'Formo',
      logo: Formo,
      fit: 'object-contain p-3',
      gradient: 'linear-gradient(135deg, #101010, #2b2b2b)',
      description: getTranslation(
        'Платформа индивидуального пошива: заказы, швейные цеха и мобильное приложение.',
        'Individual tikuv platformasi: buyurtmalar, tikuv sexlari va mobil ilova.',
        'A custom tailoring platform MVP: orders, sewing factories, and a mobile app.'
      ),
      tags: ['NestJS', 'React', 'React Native', 'Prisma', 'PostgreSQL', 'Expo'],
      link: 'https://github.com/akmaljonmordayev/Formo',
      role: getTranslation('Full-stack разработка', 'Full-stack işlab çiqiş', 'Full-stack development'),
      stage: 'planning',
      features: getTranslation(
        'Заказы · Ателье · Мобильное приложение',
        'Buyurtmalar · Sexlar · Mobil ilova',
        'Orders · Workshops · Mobile App'
      )
    },
    {
      title: 'ishchi24',
      logo: Ishchi24,
      gradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
      description: getTranslation(
        'Платформа для соединения работодателей и работников с системой заявок и профилей.',
        'Iş beruvçilar va işçilarni boğlovçi platforma.',
        'A platform connecting employers and workers with requests, profiles, and communication tools.'
      ),
      tags: ['Next.js', 'Tailwind CSS', 'Express', 'Node.js', 'PostgreSQL', 'LiteSQL'],
      link: '',
      role: getTranslation('Системный дизайн', 'Tizim dizayni', 'System Design'),
      stage: 'dev',
      features: getTranslation(
        'Профили · Заявки · Чат',
        'Profil · Sörovlar · Çat',
        'Profiles · Requests · Chat'
      )
    },
    {
      title: 'DachaGO',
      logo: Dachago,
      gradient: 'linear-gradient(135deg, #00d2ff, #6c5ce7)',
      description: getTranslation(
        'Платформа для поиска и аренды загородной недвижимости с фильтрацией, картой и системой бронирования.',
        'Qişloq uylarini qidiriş va ijaraga olish platformasi.',
        'A platform for discovering and renting country houses with filtering, maps, and booking capabilities.'
      ),
      tags: ['React', 'Tailwind CSS', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'LiteSQL'],
      link: 'https://github.com/akmaljonmordayev/dachago.uz',
      role: getTranslation('Full-stack разработка', 'Full-stack işlab çiqiş', 'Full-stack development'),
      stage: 'cancelled',
      features: getTranslation(
        'Фильтрация · Карты · Бронирование',
        'Filtr · Xarita · Bron qiliş',
        'Filtering · Maps · Booking'
      )
    },
    {
      title: 'Cortex',
      logo: Cortex,
      gradient: 'linear-gradient(135deg, #a855f7, #6c5ce7)',
      description: getTranslation(
        'Психологическая хоррор-игра с нелинейным повествованием.',
        'Nolinear syujetga ega psixologik horror öyin.',
        'A psychological horror game featuring nonlinear storytelling and AI-driven mechanics.'
      ),
      tags: ['Unity', 'C#', 'Game AI'],
      link: '',
      role: getTranslation('Гейм-дизайн', 'Öyin dizayni', 'Game Design'),
      stage: 'idea',
      features: getTranslation(
        'Нелинейный сюжет · ИИ · Хоррор',
        'Nolinear syujet · AI · Horror',
        'Nonlinear Story · AI · Horror'
      )
    }
  ];

  const getStageColor = (stage: Stage) => {
    switch (stage) {
      case 'dev': return '#3b82f6';
      case 'planning': return '#f59e0b';
      case 'idea': return '#a855f7';
      case 'cancelled': return '#9ca3af';
      default: return '#6b7280';
    }
  };

  const getStatusText = (stage: Stage) => {
    switch (stage) {
      case 'dev': return getTranslation('В разработке', 'Işlab çiqilmoqda', 'In Development');
      case 'planning': return getTranslation('Планирование', 'Rejalaştırilmoqda', 'Planning');
      case 'cancelled': return getTranslation('Отменен', 'Bekor qilingan', 'Cancelled');
      default: return getTranslation('Идея', 'Ğoya', 'Idea');
    }
  };

  const getStageIcon = (stage: Stage) => {
    if (stage === 'dev') return '◉';
    if (stage === 'planning') return '◐';
    if (stage === 'cancelled') return '✕';
    return '◯';
  };

  return (
    <section id="projects" className="section bg-secondary/30 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          className="absolute top-10 left-1/3 w-96 h-96 rounded-full bg-[var(--accent)] opacity-[0.06] blur-[120px]"
          animate={{ scale: [1, 1.15, 1], x: [0, 25, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-10 right-1/4 w-72 h-72 rounded-full bg-[var(--accent-secondary)] opacity-[0.05] blur-[110px]"
          animate={{ scale: [1.1, 1, 1.1], x: [0, -25, 0], y: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="section-container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="section-title text-center mb-4"
        >
          {t.projects.title} <span className="gradient-text">{t.projects.titleAccent}</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="text-center text-muted max-w-xl mx-auto mb-12"
          style={{ color: 'var(--text-muted)' }}
        >
          {locale === 'ru'
            ? 'Проекты, над которыми я работаю — от идеи до релиза.'
            : locale === 'uz'
            ? 'Ustida işlayotgan loyihalarim — ğoyadan relizgacha.'
            : 'Projects I\'m working on — from idea to release.'}
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-12">
          {PROJECTS.map((proj, idx) => {
            const stageColor = getStageColor(proj.stage);
            return (
              <motion.div
                key={proj.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="project-card-enhanced group"
                style={{
                  opacity: proj.stage === 'cancelled' ? 0.7 : proj.stage !== 'dev' ? 0.85 : 1,
                }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <div
                  className="project-logo-area"
                  style={{ background: proj.gradient, position: 'relative', overflow: 'hidden' }}
                >
                  <div
                    className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{ position: 'relative', width: '100%', height: '100%' }}
                  >
                    <Image
                      src={proj.logo}
                      alt={`${proj.title} logo`}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className={proj.fit ?? 'object-cover'}
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div
                    className="project-status-badge"
                    style={{ backgroundColor: `${stageColor}20`, color: stageColor, borderColor: `${stageColor}40` }}
                  >
                    <span className="text-[10px]">{getStageIcon(proj.stage)}</span>
                    <span className="text-[10px] font-bold">{getStatusText(proj.stage)}</span>
                  </div>

                  <div className={`project-hover-overlay ${hoveredIdx === idx ? 'visible' : ''}`}>
                    <span className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.9)' }}>
                      {proj.features}
                    </span>
                  </div>
                </div>

                <div className="project-card-body">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-secondary)' }}>
                      {proj.role}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mb-3 transition-colors duration-300 group-hover:text-[var(--accent)]" style={{ color: 'var(--text-primary)' }}>
                    {proj.title}
                  </h3>
                  <p className="text-sm mb-5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {proj.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {proj.tags.map((tag) => (
                      <span key={tag} className="skill-badge transition-transform duration-300 hover:scale-105">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-subtle">
                    {proj.link ? (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-bold transition-colors"
                        style={{ color: 'var(--accent)' }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                        </svg>
                        GitHub Repository
                        <span className="transition-transform group-hover:translate-x-0.5">↗</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium italic" style={{ color: 'var(--text-muted)' }}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
                        {getTranslation('Ожидается релиз', 'Reliz kutilmoqda', 'Release expected soon')}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}