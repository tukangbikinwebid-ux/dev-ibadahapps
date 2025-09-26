// Simple i18n utility for Astro
import idTranslations from '../i18n/locales/id.json';
import enTranslations from '../i18n/locales/en.json';

export type Locale = 'id' | 'en';

const translations = {
  id: idTranslations,
  en: enTranslations
};

export function t(key: string, locale: Locale = 'id'): string {
  const keys = key.split('.');
  let value: any = translations[locale];
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return value || key;
}

export function getLocaleFromPath(pathname: string): Locale {
  if (pathname.startsWith('/en')) {
    return 'en';
  }
  return 'id';
}
