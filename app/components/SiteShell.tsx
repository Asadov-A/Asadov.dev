'use client';

import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import Navbar from './Navbar';
import ScrollProgress from './ScrollProgress';
import WinterBackdrop from './WinterBackdrop';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import ProjectsSection from './ProjectsSection';
import SkillsSection from './SkillsSection';
import ToolsSection from './ToolsSection';
import ContactSection from './ContactSection';
import DocumentView from './DocumentView';
import LaunchOverlay from './LaunchOverlay';
import BrandGlyph from './BrandGlyph';
import { useTranslationStore } from '../../i18n/store';

type View = 'site' | 'document';
type Transition = { to: View; phase: 'in' | 'out' };

const STORAGE_KEY = 'asadov-view';
const VIEW_EVENT = 'asadov-view-change';
const REVEAL_MS = 420;
const FADE_MS = 460;

function subscribeToView(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(VIEW_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(VIEW_EVENT, onChange);
  };
}

function readView(): View {
  return window.localStorage.getItem(STORAGE_KEY) === 'document' ? 'document' : 'site';
}

export default function SiteShell() {
  const { t, locale } = useTranslationStore();
  const view = useSyncExternalStore(subscribeToView, readView, () => 'site' as View);
  const [transition, setTransition] = useState<Transition | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    document.documentElement.classList.toggle('doc-mode', view === 'document');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [view]);

  const applyView = useCallback((next: View) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    window.dispatchEvent(new Event(VIEW_EVENT));
  }, []);

  const openView = useCallback((next: View) => {
    setTransition((current) => current ?? { to: next, phase: 'in' });
  }, []);

  // The mark appears, the view swaps behind it, then it fades out over the new page.
  // Each phase owns its own timer so swapping phases does not cancel the fade-out.
  useEffect(() => {
    if (!transition) return;
    if (transition.phase === 'in') {
      const target = transition.to;
      const swap = window.setTimeout(() => {
        applyView(target);
        setTransition((current) => (current ? { ...current, phase: 'out' } : current));
      }, REVEAL_MS);
      return () => window.clearTimeout(swap);
    }
    const end = window.setTimeout(() => setTransition(null), FADE_MS + 40);
    return () => window.clearTimeout(end);
  }, [transition, applyView]);

  return (
    <>
      {view === 'document' ? (
        <DocumentView onExit={() => openView('site')} />
      ) : (
        <>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <WinterBackdrop />
          <ScrollProgress />
          <Navbar onDocumentView={() => openView('document')} />
          <main id="main" className="main">
            <HeroSection />
            <AboutSection />
            <ProjectsSection />
            <SkillsSection />
            <ToolsSection />
            <ContactSection />
          </main>
          <footer className="footer">
            <div className="wrap footer-inner">
              <p>
                © {new Date().getFullYear()} Asadbek Asadov. {t.footer.tagline}
              </p>
              <div className="footer-links">
                <a href="https://github.com/Asadov-A" target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/asadbek-asadov-a99a1a396/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                <a href="https://x.com/aasad_x" target="_blank" rel="noreferrer">
                  X
                </a>
                <a href="https://t.me/aasad_tg" target="_blank" rel="noreferrer">
                  Telegram
                </a>
              </div>
            </div>
          </footer>
        </>
      )}

      {transition && (
        <LaunchOverlay phase={transition.phase}>
          <BrandGlyph />
        </LaunchOverlay>
      )}
    </>
  );
}
