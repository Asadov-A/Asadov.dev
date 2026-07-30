import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { translations, Locale } from './translations';

interface TranslationState {
  locale: Locale;
  t: typeof translations.en;
  setLocale: (locale: Locale) => void;
}

export const useTranslationStore = create<TranslationState>()(
  persist(
    (set) => ({
      locale: 'en',
      t: translations.en,
      setLocale: (newLocale: Locale) => set({ locale: newLocale, t: translations[newLocale] }),
    }),
    {
      name: 'language-storage',
      partialize: (state) => ({ locale: state.locale }),
      onRehydrateStorage: () => (state) => {
        if (state?.locale && state.locale !== 'en') {
          state.t = translations[state.locale];
        }
      },
    }
  )
);
