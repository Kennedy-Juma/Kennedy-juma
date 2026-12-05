/* Edit your details here. Everything on the site reads from this file
   (plus the site address in astro.config.mjs). */
export const SITE = {
    name: 'Kennedy Juma',
    firstName: 'Kennedy',
    email: 'hello@kennedyjuma.com',
    phone: '+33 4 00 00 00 00',
    whatsapp: '33400000000',              // international number, digits only (no +), for wa.me links            // shown as written; the tel: link strips spaces
    currency: 'EUR',

    translation: {
      // Per-word rate range [min, max] by document type
      rates: {
        default:   [0.11, 0.14],
        business:  [0.12, 0.15],
        tourism:   [0.11, 0.14],
        editorial: [0.12, 0.15],
        academic:  [0.13, 0.16],
        other:     [0.11, 0.14],
      },
      minimumFee: 45,          // smallest project price
      wordsPerDay: 2000,       // used for turnaround estimates
      expressSurcharge: 0.30,  // +30 %
      expressMaxWords: 4000,   // express offered up to this size
    },

    tours: {
      'half-day': { price: 45 },    // per person
      'full-day': { price: 135 },
      'custom':   { price: null },  // null = "On request"
    },

    form: {
      endpoint: 'https://formspree.io/f/YOUR_FORM_ID', // your Formspree (or other) endpoint
      demoMode: true,       // true = simulate sending (no network). Set false to go live.
      maxFileMB: 20,
    },
  };
