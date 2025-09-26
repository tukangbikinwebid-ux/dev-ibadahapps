// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import i18n from 'astro-i18n';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [
    i18n({
      defaultLocale: 'id',
      locales: ['id', 'en'],
      routing: {
        prefixDefaultLocale: false
      }
    })
  ]
});