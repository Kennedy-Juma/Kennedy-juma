# Kennedy Juma — Translation & Guided Tours (Astro)

Design: editorial paper-and-ink base (paper `#F7F4EE`, ink `#18181B`) with the **Riviera** palette — Mediterranean blue `#0F3D5E` (hero, Translation), saffron `#E8A33D` (Tours, key buttons; deep saffron `#9A5B0C` for text) and sea glass `#CFE3DE` (contact band, highlights). Newsreader headings, Plus Jakarta Sans body text, JetBrains Mono labels; square corners and hairline borders. Sections: hero, Why work with me, How it works, Services (translation + tours), About, Testimonials, FAQ (with FAQPage structured data), Contact, and a "Still deciding?" block with Email and WhatsApp buttons.

Bilingual, SEO-ready static site. English is served at `/` and French at `/fr/`, and every page is pre-rendered in its own language.

## Quick start

```bash
npm install
npm run dev       # local preview at http://localhost:4321
npm run build     # production build into dist/
npm run preview   # serve the production build
```

## Before launch: change these

| What | Where |
|---|---|
| **Your domain**, used by canonical links, hreflang, the sitemap, social cards and structured data. On GitHub Pages it's set automatically. | `astro.config.mjs` → `SITE_URL` (or the workflow's `SITE_URL`) |
| Name, email, phone, **WhatsApp number**, currency, per-word rates, minimum fee, tour prices | `src/config.js` |
| Form endpoint: put your Formspree ID here and set `demoMode: false` | `src/config.js` → `form` |
| All text, English and French, including the SEO titles and descriptions (`metaTitle`, `metaDesc`, `h1Seo`) | `src/i18n/ui.js` |
| Portrait photo | `src/assets/kennedy-juma.jpg` (resized and converted to WebP automatically) |
| Social share images (1200×630) | `public/og-en.jpg`, `public/og-fr.jpg` |
| Gallery illustrations | `public/illustrations/fig-1.svg` … `fig-3.svg` |

> **Testimonials, stats and the "4.9 / 5" rating line are placeholders.** Replace them with real reviews and figures before launch. They are deliberately left out of the structured data: Google penalises invented ratings.

## Deploy

### GitHub Pages (set up)
`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.
1. Push this folder to a GitHub repository (branch `main`). Public repos get Pages for free.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The site appears at `https://<username>.github.io/<repo>/`, or at the root if the repo is named `<username>.github.io`. All links, the sitemap and the SEO tags adapt automatically.

**Own domain later:** add it under Settings → Pages → Custom domain. Then, in the workflow, set `SITE_URL` to `https://yourdomain.com` and `BASE_PATH` to `/`.

### Other hosts
Any static host works (Netlify, Vercel, Cloudflare Pages). Build command `npm run build`, output folder `dist`.

## SEO included

- Separate EN/FR pages with `<html lang>`, a unique title, a unique meta description and one keyword H1 each
- `canonical` + `hreflang` (`en`, `fr`, `x-default`) on every page, with matching alternates in the sitemap
- `sitemap-index.xml` (auto-generated) and `robots.txt` pointing to it
- Open Graph and Twitter cards with a per-language share image
- JSON-LD structured data: `Person`, `ProfessionalService` with an offer catalogue (translation rate and tour prices from `config.js`), `WebSite`, `WebPage`
- Self-hosted fonts with preloading, responsive WebP portrait, near-zero JavaScript
- Lighthouse (mobile): SEO 100 · Accessibility 100 · Best Practices 100 · Performance 93–94

## After launch

1. Add the site to **Google Search Console** and submit `https://YOUR-DOMAIN/sitemap-index.xml`.
2. Check the structured data with Google's **Rich Results Test**.
3. Optional: create a **Google Business Profile**, and add per-destination pages (e.g. `/fr/guide-francophone-marrakech/`) for long-tail searches.

## Project structure

```
src/
  config.js            site settings (contact, prices, rates, form)
  i18n/ui.js           all EN + FR text
  i18n/utils.js        translation + price helpers
  layouts/Base.astro   <html>, fonts, SEO head, runtime data
  components/          Header, Hero, Services, About, Testimonials, Contact,
                       InquiryModal, Lightbox, Footer, Seo, Home
  pages/               index.astro (EN), fr/index.astro (FR), 404, robots.txt
  scripts/site.js      interactivity only (tabs, estimator, popup form, viewer)
  styles/global.css    Tailwind components + site rules
```
