'use client';

import { useEffect, useSyncExternalStore } from 'react';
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
import { useTranslationStore } from '../../i18n/store';

type View = 'site' | 'document';
const STORAGE_KEY = 'asadov-view';
const VIEW_EVENT = 'asadov-view-change';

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

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    document.documentElement.classList.toggle('doc-mode', view === 'document');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [view]);

  const switchView = (next: View) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    window.dispatchEvent(new Event(VIEW_EVENT));
  };

  if (view === 'document') {
    return <DocumentView onExit={() => switchView('site')} />;
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <WinterBackdrop />
      <ScrollProgress />
      <Navbar onDocumentView={() => switchView('document')} />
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
          <p>{t.footer.built}</p>
        </div>
      </footer>
    </>
  );
}
