// // Simple i18n utility for Astro
// import idTranslations from '../i18n/locales/id.json';
// import enTranslations from '../i18n/locales/en.json';

// export type Locale = 'id' | 'en';

// const translations = {
//   id: idTranslations,
//   en: enTranslations
// };

// export function t(key: string, locale: Locale = 'id'): string {
//   const keys = key.split('.');
//   let value: any = translations[locale];

//   for (const k of keys) {
//     value = value?.[k];
//   }

//   return value || key;
// }

// export function getLocaleFromPath(pathname: string): Locale {
//   if (pathname.startsWith('/en')) {
//     return 'en';
//   }
//   return 'id';
// }

import { ui, defaultLang } from "../i18n/ui";
import { getRelativeLocaleUrl } from "astro:i18n";

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

// Helper untuk membuat Link otomatis sesuai bahasa
export function getLocalizedPath(lang: string, path: string) {
  return getRelativeLocaleUrl(lang, path);
}