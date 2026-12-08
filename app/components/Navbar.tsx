'use client';

import { useEffect, useRef, useState } from 'react';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslationStore } from '../../i18n/store';
import { EMAIL } from '../lib/socials';

const SECTION_IDS = ['hero', 'about', 'projects', 'skills', 'tools', 'contact'];

export default function Navbar({ onDocumentView }: { onDocumentView: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const [headerHeight, setHeaderHeight] = useState(72);
  const { t } = useTranslationStore();

  const links = [
    { id: 'hero', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'projects', label: t.nav.projects },
    { id: 'skills', label: t.nav.skills },
    { id: 'tools', label: t.nav.tools },
    { id: 'contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const measure = () => setHeaderHeight(headerRef.current?.getBoundingClientRect().height ?? 72);
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    const observers = SECTION_IDS.map((id) => {
      const element = document.getElementById(id);
      if (!element) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
      );
      observer.observe(element);
      return observer;
    });
    return () => observers.forEach((observer) => observer?.disconnect());
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1120) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const goTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header ref={headerRef} className="header" data-solid={scrolled || menuOpen}>
      <div className="header-inner">
        <a
          href="#hero"
          className="brand"
          onClick={(event) => {
            event.preventDefault();
            goTo('hero');
          }}
          aria-label="AsadovDev — back to top"
        >
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 18 18" shapeRendering="crispEdges">
              <rect x="6" y="0" width="6" height="3" fill="#eef4fb" />
              <rect x="3" y="3" width="3" height="6" fill="#eef4fb" />
              <rect x="12" y="3" width="3" height="6" fill="#eef4fb" />
              <rect x="3" y="9" width="12" height="3" fill="#e2b264" />
              <rect x="0" y="12" width="3" height="6" fill="#eef4fb" />
              <rect x="15" y="12" width="3" height="6" fill="#eef4fb" />
            </svg>
          </span>
          <span className="brand-name">
            ASADOV<span>DEV</span>.UZ
          </span>
        </a>

        <nav className="nav" aria-label="Main">
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              className="nav-link"
              data-active={active === link.id}
              aria-current={active === link.id ? 'true' : undefined}
              onClick={() => goTo(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button type="button" className="mode-btn" onClick={onDocumentView} title={t.nav.document}>
            <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <rect x="2" y="1" width="10" height="12" />
              <path d="M4.5 4.5h5M4.5 7h5M4.5 9.5h3" />
            </svg>
            <span>{t.nav.document}</span>
          </button>
          <LanguageSwitcher />
          <button type="button" className="btn btn-small header-cta" onClick={() => goTo('contact')}>
            {t.nav.contact}
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className="mobile-menu" data-open={menuOpen} style={{ maxHeight: `calc(100svh - ${headerHeight}px)` }}>
        <div className="mobile-menu-inner">
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              className="nav-link"
              data-active={active === link.id}
              onClick={() => goTo(link.id)}
            >
              {link.label}
            </button>
          ))}
          <a className="mobile-menu-mail" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </div>
      </div>
    </header>
  );
}
