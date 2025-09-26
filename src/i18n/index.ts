import { defineI18nConfig } from 'astro-i18n';

export default defineI18nConfig({
  defaultLocale: 'id',
  locales: ['id', 'en'],
  routing: {
    prefixDefaultLocale: false
  }
});
