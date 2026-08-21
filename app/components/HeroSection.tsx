'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useTranslationStore } from '../../i18n/store';
import { getAge, withAge } from '../lib/age';

const ROLES = ['Frontend Developer', 'Backend Engineer', 'Game Developer', 'Always Iterating'];

export default function HeroSection() {
  const age = getAge();
  const [typedText, setTypedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const { t } = useTranslationStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const type = () => {
      const currentRole = ROLES[roleIndex];

      if (!deleting) {
        setTypedText(currentRole.slice(0, charIndex + 1));
        charIndex++;
        if (charIndex >= currentRole.length) {
          deleting = true;
          timeoutId = setTimeout(type, 2000);
          return;
        }
        timeoutId = setTimeout(type, 80 + Math.random() * 40);
      } else {
        setTypedText(currentRole.slice(0, charIndex - 1));
        charIndex--;
        if (charIndex <= 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % ROLES.length;
          timeoutId = setTimeout(type, 500);
          return;
        }
        timeoutId = setTimeout(type, 40);
      }
    };

    timeoutId = setTimeout(type, 1000);
    const cursorInterval = setInterval(() => setShowCursor((p) => !p), 530);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(cursorInterval);
    };
  }, []);

  useEffect(() => {
    let ticking = false;
    const DESKTOP_BREAKPOINT = 1024;

    const applyParallax = () => {
      if (contentRef.current) {
        if (window.innerWidth < DESKTOP_BREAKPOINT) {
          contentRef.current.style.transform = 'none';
          contentRef.current.style.opacity = '1';
        } else {
          const scroll = window.scrollY;
          contentRef.current.style.transform = `translateY(${scroll * 0.15}px)`;
          contentRef.current.style.opacity = `${Math.max(0, 1 - scroll / 800)}`;
        }
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(applyParallax);
        ticking = true;
      }
    };

    applyParallax();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    const wrap = imageWrapRef.current;
    if (!wrap) return;

    const handleMove = (e: MouseEvent) => {
      const rect = wrap.getBoundingClientRect();
      const relX = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const relY = (e.clientY - rect.top - rect.height / 2) / rect.height;
      wrap.style.transform = `perspective(800px) rotateY(${relX * 8}deg) rotateX(${-relY * 8}deg)`;
    };

    const handleLeave = () => {
      wrap.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg)';
    };

    wrap.addEventListener('mousemove', handleMove);
    wrap.addEventListener('mouseleave', handleLeave);
    return () => {
      wrap.removeEventListener('mousemove', handleMove);
      wrap.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-12 md:py-20"
    >
      <div
        className="absolute animate-float pointer-events-none"
        style={{
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(108, 92, 231, 0.12), transparent 70%)',
          top: '-10%',
          left: '-10%',
          filter: 'blur(80px)',
        }}
      />
      <div
        className="absolute animate-float pointer-events-none"
        style={{
          width: '450px',
          height: '450px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 210, 255, 0.08), transparent 70%)',
          bottom: '-5%',
          right: '-5%',
          filter: 'blur(80px)',
          animationDelay: '1.5s',
        }}
      />

      <div ref={contentRef} className="relative z-10 max-w-[1200px] mx-auto px-6 w-full will-change-transform">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-12 items-center">
          
          <div className="text-left space-y-6 w-full">
            <p
              className="text-accent text-lg md:text-xl font-semibold tracking-wide animate-fade-in-up"
              style={{ animationDelay: '0.1s' }}
            >
              {t.hero.subtitle}
            </p>

            <h1
              className="animate-fade-in-up"
              style={{
                fontSize: 'clamp(2.3rem, 5vw, 4.2rem)',
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
              }}
            >
              <span style={{ color: 'var(--text-primary)' }}>{t.hero.title} </span>
              <br className="hidden sm:inline" />
              <span className="gradient-text">{t.hero.titleAccent}</span> 
            </h1>

            <div
              className="animate-fade-in-up"
              style={{
                animationDelay: '0.2s',
                fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-mono)',
                minHeight: '1.5em',
              }}
            >
              <span style={{ color: 'var(--accent)' }}>{'> '}</span>
              <span style={{ color: 'var(--text-secondary)' }}>{typedText}</span>
              <span
                aria-hidden
                style={{
                  borderRight: '2px solid',
                  borderColor: showCursor ? 'var(--accent)' : 'transparent',
                  marginLeft: '2px',
                  transition: 'border-color 0.1s',
                }}
              >
                &nbsp;
              </span>
            </div>

            <p
              className="animate-fade-in-up"
              style={{
                animationDelay: '0.3s',
                color: 'var(--text-secondary)',
                fontSize: '1.05rem',
                lineHeight: 1.6,
              }}
            >
              {withAge(t.hero.description, age)}
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-in-up pt-2" style={{ animationDelay: '0.4s' }}>
              <a href="#projects" className="btn btn-primary group">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
                {t.hero.ctaProjects}
              </a>
              <a href="#contact" className="btn btn-outline group">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                {t.hero.ctaContact}
              </a>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end animate-fade-in w-full" style={{ animationDelay: '0.5s' }}>
            <div
              ref={imageWrapRef}
              className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-3xl glow-border p-1.5 shadow-2xl bg-surface/30 backdrop-blur-sm transition-transform duration-200 ease-out"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-inner">
                <Image
                  src="/images/me.jpg"
                  alt="Asadbek Asadov"
                  fill
                  sizes="(max-width: 768px) 256px, (max-width: 1024px) 320px, 384px"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  priority
                  quality={90}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/40 via-transparent to-transparent pointer-events-none" />
              </div>

              <div
                className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 rounded-2xl border border-default px-3 py-1.5 sm:px-4 sm:py-2 glass shadow-lg text-xs font-mono font-bold z-20"
                style={{ color: 'var(--accent-secondary)' }}
              >
                {age} y.o. Developer
              </div>

              <div
                className="absolute -top-3 -right-3 rounded-full border border-default w-10 h-10 sm:w-11 sm:h-11 glass shadow-lg flex items-center justify-center z-20"
                style={{ color: 'var(--accent)' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}