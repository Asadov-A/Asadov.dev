'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslationStore } from '../../i18n/store';

const SOCIALS = [
  {
    name: 'GitHub',
    handle: '@Asadov-A',
    url: 'https://github.com/Asadov-A',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    ),
  },
  {
    name: 'Telegram',
    handle: '@aasad_tg',
    url: 'https://t.me/aasad_tg',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    handle: 'Asadbek Asadov',
    url: 'https://www.linkedin.com/in/asadbek-asadov-a99a1a396/',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    handle: '@aasad_inst',
    url: 'https://www.instagram.com/aasad_inst/',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'Twitter ( X )',
    handle: '@aasad_x',
    url: 'https://x.com/aasad_x',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.37-7.09-4.284 7.09H.544l8.387-9.54L0 2.25h7.548l4.775 6.263L18.244 2.25zM8.188 18.01l.696-.947L16.86 4.75h2.266L8.188 18.01z" />
      </svg>
    ),
  },
  {
    name: 'Email',
    handle: 'asatovjam@gmail.com',
    url: 'mailto:asatovjam@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
];

const EMAIL = 'asatovjam@gmail.com';

function SocialCard({ social, index }: { social: (typeof SOCIALS)[number]; index: number }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [copied, setCopied] = useState(false);
  const isEmail = social.name === 'Email';

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isEmail) return;
    e.preventDefault();
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <motion.a
      ref={cardRef}
      key={social.name}
      href={social.url}
      target={isEmail ? undefined : '_blank'}
      rel="noreferrer"
      onMouseMove={handleMouseMove}
      onClick={handleClick}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, scale: 1.015 }}
      className="relative p-5 rounded-2xl glass border-default hover:border-[var(--border-accent)] transition-colors duration-300 group shadow-sm flex items-center gap-4 overflow-hidden"
      style={{
        // @ts-expect-error CSS custom properties are not part of React.CSSProperties.
        '--mouse-x': '50%',
        '--mouse-y': '50%',
      }}
    >
      <span
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(180px circle at var(--mouse-x) var(--mouse-y), rgba(108,92,231,0.16), transparent 70%)',
        }}
      />

      <div className="relative w-11 h-11 rounded-xl flex items-center justify-center bg-[rgba(108,92,231,0.1)] text-[var(--accent)] shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
        {social.icon}
      </div>

      <div className="relative text-left min-w-0">
        <h3 className="text-xs md:text-sm font-bold text-[var(--text-primary)] uppercase tracking-wider truncate">
          {social.name}
        </h3>
        <p className="text-xs text-[var(--text-secondary)] font-mono mt-1 group-hover:text-[var(--accent)] transition-colors truncate">
          {isEmail && copied ? 'Скопировано ✓' : social.handle}
        </p>
      </div>

      <svg
        className="relative ml-auto w-4 h-4 shrink-0 text-[var(--text-secondary)] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M7 17L17 7M17 7H8M17 7V16" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </motion.a>
  );
}

export default function ContactSection() {
  const { t, locale } = useTranslationStore();

  return (
    <section id="contact" className="section relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          className="absolute top-1/3 left-1/4 w-72 h-72 rounded-full bg-[var(--accent)] opacity-[0.07] blur-[100px]"
          animate={{ scale: [1, 1.15, 1], x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-[var(--accent)] opacity-[0.05] blur-[100px]"
          animate={{ scale: [1.1, 1, 1.1], x: [0, -20, 0], y: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="section-container max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center mb-4"
        >
          <h2 className="section-title text-center text-[var(--text-primary)]">
            {t.contact.title} <span className="gradient-text">{t.contact.titleAccent}</span>
          </h2>
          <p className="text-center text-[var(--text-secondary)] max-w-xl mx-auto mt-4">
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mt-12">
          {SOCIALS.map((social, i) => (
            <SocialCard key={social.name} social={social} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-16 pt-8 border-t border-[var(--border-subtle)]"
        >
          <p className="text-sm md:text-base text-[var(--text-secondary)]">
            {locale === 'ru'
              ? 'Есть интересный проект? Давайте создадим что-то эпическое вместе.'
              : locale === 'uz'
              ? 'Qiziqarli loyihangiz bormi? Keling, birgalikda ajoyib narsa yarataylik.'
              : "Have an interesting project? Let's build something epic together."}
          </p>
        </motion.div>
      </div>
    </section>
  );
}