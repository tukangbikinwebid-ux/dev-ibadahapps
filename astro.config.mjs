// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  i18n: {
    defaultLocale: "id",
    locales: ["id", "en", "ar", "fr", "kr", "jp"],
    routing: {
      prefixDefaultLocale: false, // ID tidak pakai /id, bahasa lain pakai prefix
    },
  },
});