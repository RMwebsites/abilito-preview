// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Real domain by default. The GitHub Pages workflow overrides both with env vars.
  // TODO: confirm the domain once bought.
  site: process.env.SITE_URL ?? 'https://abilito.pt',
  base: process.env.BASE_PATH ?? '/',
  integrations: [
    sitemap({ i18n: { defaultLocale: 'pt', locales: { pt: 'pt-PT', en: 'en' } } }),
  ],
  i18n: {
    locales: ['pt', 'en'],
    defaultLocale: 'pt',
    routing: { prefixDefaultLocale: false },
  },
});
