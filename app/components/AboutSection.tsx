'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslationStore } from '../../i18n/store';

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useTranslationStore();

  const stats = [
    { value: t.about.stats.frontend, desc: t.about.stats.frontendDesc },
    { value: t.about.stats.backend, desc: t.about.stats.backendDesc },
    { value: t.about.stats.gamedev, desc: t.about.stats.gamedevDesc },
  ];

  return (
    <section id="about" ref={sectionRef} className="section bg-secondary/20 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          className="absolute top-0 right-1/4 w-80 h-80 rounded-full bg-[var(--accent)] opacity-[0.06] blur-[110px]"
          animate={{ scale: [1, 1.2, 1], x: [0, -30, 0], y: [0, 25, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-0 left-1/5 w-64 h-64 rounded-full bg-[var(--accent-secondary)] opacity-[0.05] blur-[100px]"
          animate={{ scale: [1.1, 1, 1.1], x: [0, 20, 0], y: [0, -15, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="section-container">
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-start">
          <div className="space-y-6 text-left">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="section-title"
            >
              {t.about.title} <span className="gradient-text">{t.about.titleAccent}</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4 leading-relaxed text-sm md:text-base"
              style={{ color: 'var(--text-secondary)' }}
            >
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
              <p>{t.about.p4}</p>
              <p className="font-semibold text-accent">{t.about.languages}</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 text-center">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: 0.25 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="relative p-4 rounded-2xl glass border-subtle hover:border-accent transition-colors duration-300 group overflow-hidden"
                >
                  <span className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(120px_circle_at_50%_0%,rgba(108,92,231,0.14),transparent_70%)]" />
                  <div className="relative text-xl font-bold text-muted group-hover:text-accent transition-colors duration-300">
                    {stat.value}
                  </div>
                  <div className="relative text-xs text-muted mt-1">{stat.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="space-y-6 lg:pl-6"
          >
            <div className="p-8 rounded-3xl border border-default bg-surface/40 backdrop-blur-sm shadow-xl space-y-6 relative overflow-hidden group">
              <span className="pointer-events-none absolute -inset-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(240px_circle_at_var(--mx,50%)_var(--my,0%),rgba(108,92,231,0.1),transparent_70%)]" />

              <h3 className="relative text-lg font-bold text-muted tracking-tight flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
                </span>
                {t.about.focusTitle}
              </h3>

              <ul className="relative space-y-4">
                {t.about.focusItems.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.08 }}
                    className="flex gap-3 text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <span className="text-accent font-bold font-mono">0{index + 1}.</span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="relative pt-4 border-t border-subtle flex items-center justify-between text-xs text-muted font-mono">
                <span className="inline-flex items-center gap-1.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  uzbekistan_tashkent
                </span>
                <span>UTC+5</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}