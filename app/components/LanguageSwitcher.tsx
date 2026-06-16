'use client';
import { useState, useRef, useEffect } from 'react';
import { useTranslationStore } from '../../i18n/store';
import { Locale } from '../../i18n/translations';

const LANGS = [
  { code: 'en', label: 'English', countryCode: 'gb' },
  { code: 'ru', label: 'Русский', countryCode: 'ru' },
  { code: 'uz', label: 'O\'zbekcha', countryCode: 'uz' },
];

function FlagImg({ countryCode, size = 24 }: { countryCode: string; size?: number }) {
  return (
    <div
      className="rounded-full overflow-hidden flex-shrink-0"
      style={{ width: size, height: size }}
    >
      <img
        src={`https://flagcdn.com/w80/${countryCode}.png`}
        srcSet={`https://flagcdn.com/w160/${countryCode}.png 2x`}
        alt={countryCode.toUpperCase()}
        className="w-full h-full object-cover"
      />
    </div>
  );
}

export default function LanguageSwitcher() {
  const { locale, setLocale } = useTranslationStore();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = LANGS.find(l => l.code === locale);

  useEffect(() => {
    const clickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener('mousedown', clickOutside);
    return () => document.removeEventListener('mousedown', clickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-9 h-9 md:w-auto md:px-4 flex items-center justify-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-secondary)] hover:border-accent transition-all"
      >
        {current && <FlagImg countryCode={current.countryCode} size={22} />}
        <span className="hidden md:inline text-xs font-medium">{current?.label}</span>
      </button>

      <div className={`absolute top-full right-0 mt-2 p-1 bg-[var(--surface)] border border-[var(--border-subtle)] rounded-xl shadow-xl transition-all duration-300 w-40 ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
        {LANGS.map((l) => (
          <button
            key={l.code}
            onClick={() => { setLocale(l.code as Locale); setIsOpen(false); }}
            className={`flex items-center gap-3 w-full px-3 py-2.5 hover:bg-[var(--bg-secondary)] rounded-lg text-xs transition-colors ${locale === l.code ? 'bg-[var(--bg-secondary)]' : ''}`}
          >
            <FlagImg countryCode={l.countryCode} size={22} />
            <span className="font-medium">{l.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}