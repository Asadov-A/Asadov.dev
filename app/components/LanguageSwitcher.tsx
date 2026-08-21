'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useTranslationStore } from '../../i18n/store';
import { Locale } from '../../i18n/translations';

const LANGS = [
  { code: 'en', label: 'English', countryCode: 'gb' },
  { code: 'ru', label: 'Русский', countryCode: 'ru' },
  { code: 'uz', label: "O'zbekcha", countryCode: 'uz' },
] as const;

function FlagImg({ countryCode, size = 24 }: { countryCode: string; size?: number }) {
  return (
    <div
      className="rounded-full overflow-hidden flex-shrink-0"
      style={{ width: size, height: size }}
    >
      <Image
        src={`https://flagcdn.com/w80/${countryCode}.png`}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        className="w-full h-full object-cover"
      />
    </div>
  );
}

export default function LanguageSwitcher() {
  const { locale, setLocale } = useTranslationStore();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = LANGS.find((l) => l.code === locale);

  useEffect(() => {
    const clickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    };
    const escClose = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', clickOutside);
    document.addEventListener('keydown', escClose);
    return () => {
      document.removeEventListener('mousedown', clickOutside);
      document.removeEventListener('keydown', escClose);
    };
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setIsOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`Select language, current language: ${current?.label ?? 'English'}`}
        className="w-9 h-9 md:w-auto md:px-4 flex items-center justify-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-secondary)] hover:border-accent transition-all duration-200"
      >
        {current && <FlagImg countryCode={current.countryCode} size={22} />}
        <span className="hidden md:inline text-xs font-medium">{current?.label}</span>
      </button>

      <div
        role="listbox"
        className={`absolute top-full right-0 mt-2 p-1 bg-[var(--surface)] border border-[var(--border-subtle)] rounded-xl shadow-xl transition-all duration-200 w-40 origin-top-right ${
          isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        {LANGS.map((l) => (
          <button
            key={l.code}
            role="option"
            aria-selected={locale === l.code}
            onClick={() => {
              setLocale(l.code as Locale);
              setIsOpen(false);
            }}
            className={`flex items-center gap-3 w-full px-3 py-2.5 hover:bg-[var(--bg-secondary)] rounded-lg text-xs transition-colors duration-150 ${
              locale === l.code ? 'bg-[var(--bg-secondary)]' : ''
            }`}
          >
            <FlagImg countryCode={l.countryCode} size={22} />
            <span className="font-medium">{l.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}