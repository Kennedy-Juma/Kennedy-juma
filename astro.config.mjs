// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Site address. On GitHub Pages the deploy workflow sets SITE_URL and BASE_PATH automatically
// (https://<user>.github.io/<repo>/). With your own domain, set the fallback below and BASE_PATH to '/'.
// Canonical links, hreflang, sitemap, social cards and structured data all use it.
export const SITE_URL = process.env.SITE_URL || 'https://www.example.com';
const BASE_PATH = process.env.BASE_PATH || '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: { prefixDefaultLocale: false }, // English at /, French at /fr/
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr' } },
      filter: (page) => !page.includes('/404'),
    }),
  ],
  build: { inlineStylesheets: 'auto' },
});
