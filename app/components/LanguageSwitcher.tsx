'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslationStore } from '../../i18n/store';
import type { Locale } from '../../i18n/translations';

const LANGS: { code: Locale; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
  { code: 'uz', label: 'Özbekça' },
];

function Flag({ code }: { code: Locale }) {
  if (code === 'ru') {
    return (
      <svg viewBox="0 0 20 14" className="flag" shapeRendering="crispEdges" aria-hidden="true">
        <rect width="20" height="5" fill="#f4f6f8" />
        <rect y="5" width="20" height="4" fill="#3a5f9e" />
        <rect y="9" width="20" height="5" fill="#b34a4a" />
      </svg>
    );
  }
  if (code === 'uz') {
    return (
      <svg viewBox="0 0 20 14" className="flag" shapeRendering="crispEdges" aria-hidden="true">
        <rect width="20" height="5" fill="#3a72b0" />
        <rect y="5" width="20" height="1" fill="#b34a4a" />
        <rect y="6" width="20" height="2" fill="#f4f6f8" />
        <rect y="8" width="20" height="1" fill="#b34a4a" />
        <rect y="9" width="20" height="5" fill="#4f8a5f" />
        <rect x="3" y="1" width="3" height="3" fill="#f4f6f8" />
        <rect x="7" y="2" width="1" height="1" fill="#f4f6f8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 14" className="flag" shapeRendering="crispEdges" aria-hidden="true">
      <rect width="20" height="14" fill="#2f4a7a" />
      <path d="M0 0 L20 14 M20 0 L0 14" stroke="#f4f6f8" strokeWidth="3" />
      <path d="M0 0 L20 14 M20 0 L0 14" stroke="#b34a4a" strokeWidth="1.4" />
      <rect x="8" width="4" height="14" fill="#f4f6f8" />
      <rect y="5" width="20" height="4" fill="#f4f6f8" />
      <rect x="9" width="2" height="14" fill="#b34a4a" />
      <rect y="6" width="20" height="2" fill="#b34a4a" />
    </svg>
  );
}

export default function LanguageSwitcher() {
  const { locale, setLocale } = useTranslationStore();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = LANGS.find((item) => item.code === locale) ?? LANGS[0];

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <div className="lang-wrap" ref={ref}>
      <button
        type="button"
        className="lang-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${current.label}`}
        onClick={() => setOpen((value) => !value)}
      >
        <Flag code={current.code} />
        <span className="lang-code">{current.code}</span>
      </button>

      <div className="lang-menu" data-open={open} role="listbox" aria-label="Language">
        {LANGS.map((lang) => (
          <button
            key={lang.code}
            type="button"
            role="option"
            aria-selected={locale === lang.code}
            data-active={locale === lang.code}
            className="lang-option"
            onClick={() => {
              setLocale(lang.code);
              setOpen(false);
            }}
          >
            <Flag code={lang.code} />
            <span>{lang.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
