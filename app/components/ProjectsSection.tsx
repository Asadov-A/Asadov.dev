'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import ProjectLogo from './ProjectLogos';
import { useTranslationStore } from '../../i18n/store';
import { useReveal } from '../lib/useReveal';
import { PROJECTS, STATUS_LABELS, STATUS_TONE, type Project } from '../lib/projects';

const LOOPED = [...PROJECTS, ...PROJECTS, ...PROJECTS];

export default function ProjectsSection() {
  const { t, locale } = useTranslationStore();
  const revealRef = useReveal<HTMLElement>(0.08);
  const [selected, setSelected] = useState<Project | null>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const setWidthRef = useRef(0);
  const frameRef = useRef(0);

  const close = useCallback(() => setSelected(null), []);

  // Measure one full set once and keep it cached: reading scrollWidth inside the
  // scroll handler forces a layout on every frame and is what made the rail stutter.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const measure = () => {
      const first = rail.children[0] as HTMLElement | undefined;
      const next = rail.children[PROJECTS.length] as HTMLElement | undefined;
      if (first && next) {
        setWidthRef.current = next.offsetLeft - first.offsetLeft;
      } else {
        setWidthRef.current = rail.scrollWidth / 3;
      }
    };

    measure();
    rail.scrollLeft = setWidthRef.current;

    let lastWidth = rail.clientWidth;
    const observer = new ResizeObserver(() => {
      // Only re-centre on a real width change, never on mobile height shifts.
      if (rail.clientWidth === lastWidth) return;
      lastWidth = rail.clientWidth;
      measure();
      rail.scrollLeft = setWidthRef.current;
    });
    observer.observe(rail);

    return () => {
      observer.disconnect();
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const loopRail = useCallback(() => {
    if (frameRef.current) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0;
      const rail = railRef.current;
      const setWidth = setWidthRef.current;
      if (!rail || !setWidth) return;
      if (rail.scrollLeft < setWidth * 0.5) rail.scrollLeft += setWidth;
      else if (rail.scrollLeft > setWidth * 1.5) rail.scrollLeft -= setWidth;
    });
  }, []);

  const scrollRail = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>('.project-card');
    const step = card ? card.offsetWidth + 16 : rail.clientWidth * 0.8;
    rail.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null);
        return;
      }
      if (event.key !== 'Tab') return;
      const dialog = document.querySelector<HTMLElement>('.dialog');
      if (!dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('button, a[href]')).filter(
        (element) => element.offsetParent !== null
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    const frame = requestAnimationFrame(() => closeRef.current?.focus());
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      cancelAnimationFrame(frame);
      triggerRef.current?.focus();
    };
  }, [selected]);

  return (
    <section id="projects" ref={revealRef} className="section">
      <div className="wrap">
        <header className="section-head reveal-item">
          <div>
            <p className="kicker">02 / Work</p>
            <h2 className="section-title">
              {t.projects.title} <span>{t.projects.titleAccent}</span>
            </h2>
          </div>
          <div className="section-head-side">
            <p className="section-note">{t.projects.lead}</p>
            <div className="rail-controls">
              <button type="button" className="rail-btn" aria-label={t.projects.prev} onClick={() => scrollRail(-1)}>
                <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M10 6H2M6 2L2 6l4 4" />
                </svg>
              </button>
              <button type="button" className="rail-btn" aria-label={t.projects.next} onClick={() => scrollRail(1)}>
                <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M2 6h8M6 2l4 4-4 4" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        <div className="project-rail" ref={railRef} onScroll={loopRail}>
          {LOOPED.map((project, index) => (
            <button
              key={`${project.id}-${index}`}
              type="button"
              className="project-card reveal-item"
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setSelected(project);
              }}
              aria-label={`${project.name}, ${t.projects.open}`}
            >
              <span className="project-top">
                <span className="project-logo">
                  <ProjectLogo kind={project.id} />
                </span>
                <span className="status" data-tone={STATUS_TONE[project.status]}>
                  <span className="status-dot" aria-hidden="true" />
                  {STATUS_LABELS[project.status][locale]}
                </span>
              </span>
              <span className="project-name">{project.name}</span>
              <span className="project-description">{project.description[locale]}</span>
              <span className="project-foot">
                <span className="project-category">{project.category[locale]}</span>
                <span className="project-open">
                  {t.projects.open}
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M2 6h8M6 2l4 4-4 4" />
                  </svg>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {selected &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="dialog-backdrop" onClick={close}>
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              className="dialog"
              onClick={(event) => event.stopPropagation()}
            >
              <button ref={closeRef} type="button" className="dialog-close" aria-label={t.projects.close} onClick={close}>
                <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M2 2l10 10M12 2L2 12" />
                </svg>
              </button>

              <div className="dialog-head">
                <span className="project-logo">
                  <ProjectLogo kind={selected.id} />
                </span>
                <h3 id="project-dialog-title" className="dialog-title">
                  {selected.name}
                </h3>
              </div>

              <div className="dialog-meta">
                <span className="project-category">{selected.category[locale]}</span>
                <span className="status" data-tone={STATUS_TONE[selected.status]}>
                  <span className="status-dot" aria-hidden="true" />
                  {STATUS_LABELS[selected.status][locale]}
                </span>
              </div>

              <p>{selected.description[locale]}</p>
              {selected.note && <p className="dialog-note">{selected.note[locale]}</p>}

              {selected.link && (
                <a className="dialog-link" href={selected.link} target="_blank" rel="noreferrer">
                  {t.projects.visit}
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M4 2h6v6M10 2L2 10" />
                  </svg>
                </a>
              )}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
