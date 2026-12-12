import { createContext, useContext } from 'react';
import en from './translations/en';
import ja from './translations/ja';

export const translations = { en, ja };
export type Language = keyof typeof translations;

const preferenceKey = 'riverside-chapel-language';

export function readLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(preferenceKey);
    if (saved === 'en' || saved === 'ja') return saved;
  } catch {
    // Storage can be unavailable in private or restricted browser contexts.
  }
  return 'en';
}

export function saveLanguage(language: Language) {
  try {
    window.localStorage.setItem(preferenceKey, language);
  } catch {
    // The language can still be changed for the current page.
  }
}

export const LocaleContext = createContext<Language>('en');

export function useLocale() {
  const language = useContext(LocaleContext);
  return { language, copy: translations[language] };
}
