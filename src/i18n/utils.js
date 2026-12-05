import { i18n } from './ui.js';
import { SITE } from '../config.js';

export const LOCALES = ['en', 'fr'];
/** Prefix a root-relative path with the deploy base (e.g. /repo on GitHub Pages). */
export const withBase = (p) => import.meta.env.BASE_URL.replace(/\/$/, '') + p;
export const PATHS = { en: withBase('/'), fr: withBase('/fr/') };
export const HTML_LANG = { en: 'en-GB', fr: 'fr-FR' };
export const OG_LOCALE = { en: 'en_GB', fr: 'fr_FR' };

const locale = (lang) => (lang === 'fr' ? 'fr-FR' : 'en-GB');
export const money = (lang, n, digits = 0) => new Intl.NumberFormat(locale(lang), {
  style: 'currency', currency: SITE.currency, minimumFractionDigits: digits, maximumFractionDigits: digits,
}).format(n);

/** Returns t(key, vars) for one language, with {placeholders} filled from SITE. */
export function useT(lang) {
  return (key, vars = {}) => {
    const raw = i18n[lang]?.[key] ?? i18n.en[key] ?? key;
    const all = {
      name: SITE.name, first: SITE.firstName, email: SITE.email, maxMB: SITE.form.maxFileMB,
      min: money(lang, SITE.translation.minimumFee),
      surcharge: new Intl.NumberFormat(locale(lang), { style: 'percent' }).format(SITE.translation.expressSurcharge),
      ...vars,
    };
    return raw.replace(/\{(\w+)\}/g, (m, k) => (k in all ? String(all[k]) : m));
  };
}

/** "€45 <span>pp</span>" or "On request" — escaped, safe for set:html. */
export function priceHTML(lang, tourKey) {
  const t = useT(lang);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const tour = SITE.tours[tourKey];
  if (!tour || tour.price == null) return esc(t('onReq'));
  return `${esc(money(lang, tour.price))} <span class="ml-1 font-sans text-[15px] font-medium text-ink-soft">${esc(t('pp'))}</span>`;
}
