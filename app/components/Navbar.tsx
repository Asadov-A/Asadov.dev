'use client';
import { useState, useEffect, useRef } from 'react';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslationStore } from '../../i18n/store';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const [headerH, setHeaderH] = useState(72);
  const { t } = useTranslationStore();

  const NAV_ITEMS = [
    { id: 'hero', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'skills', label: t.nav.skills },
    { id: 'projects', label: t.nav.projects },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);


  useEffect(() => {
    const update = () => {
      const h = headerRef.current?.getBoundingClientRect().height ?? 72;
      setHeaderH(h);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    const allIds = [...NAV_ITEMS.map(i => i.id), 'contact'];
    const observers: IntersectionObserver[] = [];
    allIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveId(id); },
        { threshold: 0.4 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);


  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>

      <header
        ref={headerRef}
        className="fixed top-0 left-0 w-full z-50 transition-[padding] duration-300"
        style={{ padding: scrolled ? '10px 0' : '20px 0' }}
      >

        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: scrolled ? 1 : 0,
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            backgroundColor: 'var(--bg-primary)',
            maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        />

        <nav className="relative max-w-[1200px] mx-auto px-7 flex items-center justify-between gap-4">

          <a href="#hero" onClick={() => scrollTo('hero')} className="group flex items-center gap-2.5 flex-shrink-0">
            <div
              className="w-9 h-9 rounded-[10px] flex items-center justify-center font-extrabold text-white text-xs relative overflow-hidden transition-all duration-200 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(99,102,241,0.45)]"
              style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}
            >
              <span className="relative z-10">{'</>'}</span>
              <span className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
            </div>
            <span className="font-extrabold text-[17px] tracking-tight leading-none text-[var(--text-primary)]">
              Asadov<span className="gradient-text">.dev</span>
            </span>
          </a>


          <div className="hidden md:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative px-3.5 py-1.5 text-[13.5px] font-medium rounded-lg cursor-pointer transition-all duration-200 ${activeId === item.id
                    ? 'text-white bg-indigo-500/15'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.06]'
                  }`}
              >
                {item.label}
                {activeId === item.id && (
                  <span className="absolute bottom-[-1px] left-1/2 -translate-x-1/2 w-3.5 h-0.5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-400" />
                )}
              </button>
            ))}
          </div>


          <div className="hidden md:flex items-center gap-1.5 flex-shrink-0">
            <LanguageSwitcher />
            <ThemeToggle />
            <button
              onClick={() => scrollTo('contact')}
              className="relative overflow-hidden ml-1 px-4 py-1.5 text-[13.5px] font-medium text-white rounded-[9px] cursor-pointer transition-all duration-200 hover:-translate-y-px hover:shadow-[0_4px_20px_rgba(99,102,241,0.45)] active:translate-y-0"
              style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}
            >
              <span className="absolute inset-0 bg-gradient-to-br from-white/15 to-transparent pointer-events-none" />
              {t.nav.contact}
            </button>
          </div>


          <div className="md:hidden flex items-center gap-1.5">
            <LanguageSwitcher />
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="w-9 h-9 flex flex-col items-center justify-center gap-[5px] rounded-lg border border-white/[0.09] bg-white/[0.04] cursor-pointer hover:bg-white/10 hover:border-white/[0.18] transition-all duration-200"
            >
              <span className={`block w-[18px] h-px bg-[var(--text-primary)] transition-all duration-200 origin-center ${mobileOpen ? 'rotate-45 translate-y-[6px]' : ''}`} />
              <span className={`block w-[18px] h-px bg-[var(--text-primary)] transition-all duration-200 ${mobileOpen ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`block w-[18px] h-px bg-[var(--text-primary)] transition-all duration-200 origin-center ${mobileOpen ? '-rotate-45 -translate-y-[6px]' : ''}`} />
            </button>
          </div>
        </nav>
      </header>


      <div
        className="md:hidden fixed left-0 w-full z-40 transition-all duration-300 ease-in-out"
        style={{
          top: `${headerH}px`,
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? 'auto' : 'none',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          backgroundColor: 'var(--bg-primary)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div
          className="transition-all duration-300 ease-in-out overflow-hidden"
          style={{ maxHeight: mobileOpen ? '288px' : '0px' }}
        >
          <div className="px-7 py-4 flex flex-col gap-1">
            {[...NAV_ITEMS, { id: 'contact', label: t.nav.contact }].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-left px-3 py-2 text-sm font-medium rounded-lg cursor-pointer transition-all duration-150 ${activeId === item.id
                    ? 'text-white bg-indigo-500/15'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.05]'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}