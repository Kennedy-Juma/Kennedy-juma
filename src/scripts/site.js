/* Client-side interactivity only: all text is pre-rendered per language by Astro. */
(() => {
const boot = () => {
  /* ---------------- i18n ---------------- */
  // Page language, site settings and the few strings needed at runtime come from the page
  const DATA = JSON.parse(document.getElementById('site-data').textContent);
  const SITE_CONFIG = DATA.config;
  const i18n = { [DATA.lang]: DATA.strings };


  const C = SITE_CONFIG;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const lang = DATA.lang;
  const locale = () => (lang === 'fr' ? 'fr-FR' : 'en-GB');

  const money = (n, digits = 0) => new Intl.NumberFormat(locale(), {
    style: 'currency', currency: C.currency, minimumFractionDigits: digits, maximumFractionDigits: digits,
  }).format(n);
  const percent = (n) => new Intl.NumberFormat(locale(), { style: 'percent' }).format(n);
  const fmtDate = (v) => v ? new Intl.DateTimeFormat(locale(), { dateStyle: 'long' }).format(new Date(v + 'T00:00:00')) : '';

  /** Translate a key and fill {placeholders} from SITE_CONFIG and optional vars. */
  function t(key, vars = {}) {
    const raw = (i18n[lang] && i18n[lang][key]) ?? key;
    const all = {
      name: C.name, first: C.firstName,
      email: C.email, maxMB: C.form.maxFileMB, min: money(C.translation.minimumFee),
      surcharge: percent(C.translation.expressSurcharge), ...vars,
    };
    return raw.replace(/\{(\w+)\}/g, (m, k) => (k in all ? all[k] : m));
  }

  /* Language links keep the reader in the same section */
  $$('.lang-btn').forEach(a => a.addEventListener('click', () => {
  try { localStorage.setItem('site-lang', a.getAttribute('hreflang')); } catch (e) {}
    const base = a.dataset.base || (a.dataset.base = a.getAttribute('href'));
    a.href = base + location.hash;
  }));

  /* ---------------- Header shadow + mobile menu ---------------- */

  const menuBtn = $('#menu-btn');
  const mobileMenu = $('#mobile-menu');
  const setMenu = (open) => { mobileMenu.classList.toggle('hidden', !open); menuBtn.setAttribute('aria-expanded', open); };
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  $$('a', mobileMenu).forEach(a => a.addEventListener('click', () => setMenu(false)));

  // Home links: always return to the very top (works even if the hash is already #home)
  $$('a[href="#home"]').forEach(link => link.addEventListener('click', (e) => {
    e.preventDefault();
    setMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }));

  /* ---------------- Re-usable ARIA tab behaviour ---------------- */
  const replay = (el) => { el.classList.remove('panel-enter'); void el.offsetWidth; el.classList.add('panel-enter'); };
  function makeTabs(tabs) {
    const select = (tab, focus = false) => {
      tabs.forEach(tb => {
        const on = tb === tab;
        tb.setAttribute('aria-selected', on);
        tb.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(tb.getAttribute('aria-controls'));
        panel.classList.toggle('hidden', !on);
        if (on) replay(panel);
      });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          select(tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length], true);
        }
      });
    });
  }
  makeTabs($$('.svc-tab'));
  makeTabs($$('.sample-tab'));

  /* ---------------- Testimonial filter ---------------- */
  $$('.t-filter').forEach(btn => btn.addEventListener('click', () => {
    $$('.t-filter').forEach(b => b.setAttribute('aria-pressed', b === btn));
    const f = btn.dataset.filter;
    $$('.t-card').forEach(card => {
      const show = f === 'all' || card.dataset.type === f;
      card.classList.toggle('hidden', !show);
      if (show) replay(card);
    });
  }));

  /* ---------------- Image fallbacks (keeps the gradient if an image fails) ---------------- */
  $$('img.img-fallback').forEach(img => {
    const fail = () => img.classList.add('is-broken');
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fail();
    img.addEventListener('error', fail);
  });

  /* ---------------- Lightbox ---------------- */
  const lightbox = $('#lightbox');
  const lbFrame = $('#lb-frame');
  const galItems = $$('.gal-item');
  let lbIndex = 0;
  let lbImg = null;                         // created on first click, removed on close
  function ensureLbImg() {
    if (!lbImg) {
      lbImg = document.createElement('img');
      lbImg.id = 'lb-img';
      lbImg.alt = '';
      lbImg.className = 'h-full w-full object-cover';
      lbImg.hidden = true;
      lbImg.addEventListener('load', () => { lbImg && (lbImg.hidden = false); });
      lbImg.addEventListener('error', () => { lbImg && (lbImg.hidden = true); });
      lbFrame.append(lbImg);
    }
    return lbImg;
  }
  function renderLightbox() {
    const lbImg = ensureLbImg();
    const item = galItems[lbIndex];
    const thumb = $('img', item);
    const cap = $('[data-i18n]', item).textContent;
    const src = thumb.getAttribute('src');
    if (lbImg.getAttribute('src') !== src) { lbImg.hidden = true; lbImg.src = src; }
    lbImg.alt = cap;
    $('#lb-cap').textContent = cap;
    $('#lb-count').textContent = `${lbIndex + 1} ${t('lbOf')} ${galItems.length}`;
  }
  const step = d => { lbIndex = (lbIndex + d + galItems.length) % galItems.length; renderLightbox(); };
  galItems.forEach((btn, i) => {
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.addEventListener('click', () => { lbIndex = i; renderLightbox(); lightbox.hidden = false; lightbox.style.display = ''; lightbox.showModal(); });
  });
  $('#lb-prev').addEventListener('click', () => step(-1));
  $('#lb-next').addEventListener('click', () => step(1));
  $('#lb-close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('close', () => {
    lightbox.hidden = true;
    lightbox.style.display = 'none';
    if (lbImg) { lbImg.remove(); lbImg = null; }
  });
  lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.close(); });
  lightbox.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });

  /* ---------------- Smart form ---------------- */
  const form = $('#inquiry-form');
  const formCard = $('#form-card');
  const formModal = $('#form-modal');
  const fmBody = $('#fm-body');
  let lastOpener = null;
  const confirmCard = $('#confirm-card');
  const trFields = $('#fields-translation');
  const toFields = $('#fields-tour');
  const submitBtn = $('#submit-btn');
  const status = $('#form-status');
  const fileInput = $('#f-file');
  const wordsEl = $('#f-words');
  const docEl = $('#f-doctype');
  const guests = $('#f-guests');
  let lastSubmission = null;

  if (C.form.endpoint) form.action = C.form.endpoint;

  const currentMode = () => $('#f-intent').value;

  function updateSubmitLabel() {
    const key = currentMode() === 'tour' ? 'submitTo' : 'submitTr';
    const label = $('#submit-label');
    label.dataset.i18n = key;
    label.textContent = submitBtn.disabled ? t('sending') : t(key);
  }

  function setMode(mode) {
    $('#f-intent').value = mode;
    const isTour = mode === 'tour';
    // hidden + disabled => excluded from validation and from the submitted data
    trFields.hidden = isTour; trFields.disabled = isTour;
    toFields.hidden = !isTour; toFields.disabled = !isTour;
    replay(isTour ? toFields : trFields);
    submitBtn.classList.toggle('bg-slate', !isTour);
    submitBtn.classList.toggle('hover:bg-slate-800', !isTour);
    submitBtn.classList.toggle('bg-terra-600', isTour);
    submitBtn.classList.toggle('hover:bg-terra-700', isTour);
  submitBtn.classList.toggle('text-ink', isTour);
  submitBtn.classList.toggle('text-paper-ivory', !isTour);
    status.classList.add('hidden');
    updateSubmitLabel();
    updateModalHead();
  }

  /* ---- Popup header reflects the current mode ---- */
  function updateModalHead() {
    const isTour = currentMode() === 'tour';
    $('#fm-title').textContent = t(isTour ? 'ctaTour' : 'ctaQuote');
    $('#fm-sub').textContent = t(isTour ? 'fmSubTo' : 'fmSubTr');
    $('#fm-badge-text').textContent = t(isTour ? 'tabTours' : 'tabTranslation');
    $('#fm-badge').className = 'inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.14em] ' + (isTour ? 'text-terra' : 'text-slate');
    $('#fm-dot').className = 'h-px w-6 ' + (isTour ? 'bg-terra' : 'bg-slate');
    $('#fm-switch').textContent = t(isTour ? 'fmSwitchToTr' : 'fmSwitchToTour');
    $('#fm-switch').hidden = !confirmCard.hidden;
  }
  $('#fm-switch').addEventListener('click', () => { setMode(currentMode() === 'tour' ? 'translation' : 'tour'); fmBody.scrollTop = 0; });

  /* ---- Open / close the popup ---- */
  function openForm(mode, pkg) {
    lastOpener = document.activeElement;
    setMenu(false);
    if (!confirmCard.hidden) resetForm(false);
    setMode(mode);
    if (pkg) { $('#f-package').value = pkg; $('#f-package').classList.remove('is-invalid'); }
    formModal.hidden = false;
    if (!formModal.open) formModal.showModal();
    document.documentElement.style.overflow = 'hidden';
    fmBody.scrollTop = 0;
    setTimeout(() => $('#f-name').focus({ preventScroll: true }), 60);
  }
  function closeForm() { if (formModal.open) formModal.close(); }
  formModal.addEventListener('close', () => {
    formModal.hidden = true;
    document.documentElement.style.overflow = '';
    if (lastOpener && document.contains(lastOpener)) lastOpener.focus({ preventScroll: true });
  });
  $('#fm-close').addEventListener('click', closeForm);
  $('#confirm-close').addEventListener('click', closeForm);
  // Click on the dimmed backdrop (outside the card) closes the popup
  formModal.addEventListener('click', (e) => { if (e.target === formModal) closeForm(); });

  // Quote / tour CTAs → open the popup in that mode
  $$('.intent-link').forEach(a => a.addEventListener('click', (e) => {
    e.preventDefault();
    openForm(a.dataset.intent);
  }));

  // "Book this tour" / "Plan my excursion" → tour popup with that package selected
  $$('.book-tour').forEach(btn => btn.addEventListener('click', () => openForm('tour', btn.dataset.tour)));

  // Dates can't be in the past
  const todayISO = (() => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); })();
  $$('.date-min').forEach(d => d.min = todayISO);
  $('#f-date1').addEventListener('change', (e) => { $('#f-date2').min = e.target.value || todayISO; });

  // Guest stepper
  $$('.guest-step').forEach(b => b.addEventListener('click', () => {
    guests.value = Math.min(20, Math.max(1, (parseInt(guests.value, 10) || 1) + Number(b.dataset.step)));
  }));

  // File input feedback
  fileInput.addEventListener('change', () => {
    const f = fileInput.files[0];
    const label = $('#file-name');
    if (!f) { label.textContent = t('fileHint'); return; }
    if (f.size > C.form.maxFileMB * 1024 * 1024) { fileInput.value = ''; label.textContent = t('fileTooBig'); return; }
    label.textContent = f.name;
  });

  /* ---- Live price estimator ---- */
  function estimateFor(words, docType) {
    const tr = C.translation;
    const [lo, hi] = tr.rates[docType] || tr.rates.default;
    if (!words || words < 1) return { lo, hi, price: null, time: null, notes: [] };
    const pLo = Math.max(tr.minimumFee, words * lo), pHi = Math.max(tr.minimumFee, words * hi);
    const price = Math.round(pLo) === Math.round(pHi) ? money(pLo) : `${money(pLo)} – ${money(pHi)}`;
    let time;
    if (words <= 500) time = `24 ${t('hours')}`;
    else if (words <= tr.wordsPerDay) time = `48 ${t('hours')}`;
    else time = `${Math.ceil(words / tr.wordsPerDay) + 1} ${t('days')}`;
    const notes = [];
    if (words * lo < tr.minimumFee) notes.push(t('estMin'));
    if (words <= tr.expressMaxWords) notes.push(t('estExpress'));
    if (words > 20000) notes.push(t('estLarge'));
    return { lo, hi, price, time, notes };
  }

  function updateEstimate() {
    const est = estimateFor(parseInt(wordsEl.value, 10), docEl.value);
    $('#est-rate').textContent = `${money(est.lo, 2)} – ${money(est.hi, 2)}`;
    const priceEl = $('#est-price'), timeEl = $('#est-time');
    const prev = priceEl.textContent;
    priceEl.textContent = est.price || '—';
    timeEl.textContent = est.time || '—';
    $('#est-note').textContent = est.price ? (est.notes.join(' ') || t('estHint')) : t('estHint');
    if (est.price && prev !== priceEl.textContent) [priceEl, timeEl].forEach(replay);
  }
  wordsEl.addEventListener('input', updateEstimate);
  docEl.addEventListener('change', updateEstimate);

  /* ---- Validation helpers ---- */
  const clearInvalid = (e) => {
    if (e.target.classList.contains('field') && e.target.checkValidity()) {
      e.target.classList.remove('is-invalid');
      e.target.removeAttribute('aria-invalid');
    }
  };
  form.addEventListener('input', clearInvalid);
  form.addEventListener('change', clearInvalid);

  function showStatus(msg) {
    status.textContent = msg;
    status.className = 'mt-5 rounded-[3px] bg-terra-50 px-4 py-3 text-sm font-medium text-terra panel-enter';
  }

  function validate() {
    const fields = $$('.field, #f-guests', form).filter(el => !el.disabled && !el.closest('fieldset[disabled]'));
    let firstBad = null;
    fields.forEach(el => {
      const ok = el.checkValidity();
      el.classList.toggle('is-invalid', !ok);
      ok ? el.removeAttribute('aria-invalid') : el.setAttribute('aria-invalid', 'true');
      if (!ok && !firstBad) firstBad = el;
    });
    return firstBad;
  }

  /* ---- Confirmation card ---- */
  const optKey = (select, value) => { const o = [...select.options].find(op => op.value === value); return o ? o.dataset.i18n : null; };
  const LANG_KEYS = { fr: 'langFr', en: 'langEn', bi: 'langBi' };

  function snapshot() {
    const mode = currentMode();
    const base = { mode, name: $('#f-name').value.trim(), email: $('#f-email').value.trim() };
    if (mode === 'translation') {
      return { ...base,
        docKey: optKey(docEl, docEl.value), docType: docEl.value,
        words: parseInt(wordsEl.value, 10) || null,
        deadline: $('#f-deadline').value,
        file: fileInput.files[0] ? fileInput.files[0].name : '',
        notes: $('#f-trnotes').value.trim(),
      };
    }
    return { ...base,
      tourKey: optKey($('#f-package'), $('#f-package').value),
      dest: $('#f-dest').value.trim(),
      date1: $('#f-date1').value, date2: $('#f-date2').value,
      guests: parseInt(guests.value, 10) || 1,
      langKey: LANG_KEYS[$('input[name="tourLang"]:checked', form).value],
      interests: $('#f-interests').value.trim(),
    };
  }

  function renderConfirmation(d) {
    const isTour = d.mode === 'tour';
    const client = d.name.split(/\s+/)[0] || d.name;
    $('#confirm-title').textContent = t('cfTitle', { client });
    $('#confirm-text').textContent = t(isTour ? 'cfTextTo' : 'cfTextTr', { clientEmail: d.email });
    const icon = $('#confirm-icon');
    icon.className = 'grid h-12 w-12 shrink-0 place-items-center rounded-full border ' + (isTour ? 'border-terra/40 text-terra' : 'border-slate/40 text-slate');

    const rows = [[t('cfService'), t(isTour ? 'tabTours' : 'tabTranslation')], [t('lName'), d.name], [t('lEmail'), d.email]];
    if (isTour) {
      rows.push([t('cfTour'), t(d.tourKey)]);
      rows.push([t('lDest'), d.dest]);
      rows.push([t('lDate1'), fmtDate(d.date1)]);
      if (d.date2) rows.push([t('lDate2'), fmtDate(d.date2)]);
      rows.push([t('lGuests'), d.guests === 1 ? t('cfGuests1') : t('cfGuestsN', { n: d.guests })]);
      rows.push([t('lLang'), t(d.langKey)]);
      if (d.interests) rows.push([t('lInterests'), d.interests]);
    } else {
      rows.push([t('lDocType'), t(d.docKey)]);
      if (d.words) {
        rows.push([t('lWords'), t('cfWords', { n: new Intl.NumberFormat(locale()).format(d.words) })]);
        const est = estimateFor(d.words, d.docType);
        rows.push([t('cfEstimate'), `${est.price} · ${est.time}`]);
      }
      rows.push([t('lDeadline'), fmtDate(d.deadline)]);
      if (d.file) rows.push([t('cfFile'), d.file]);
      if (d.notes) rows.push([t('lNotes'), d.notes]);
    }

    const list = $('#confirm-list');
    list.replaceChildren(...rows.map(([k, v]) => {
      const row = document.createElement('div');
      row.className = 'grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4';
      const dt = document.createElement('dt'); dt.className = 'text-[13px] font-semibold text-ink-soft sm:pt-0.5'; dt.textContent = k;
      const dd = document.createElement('dd'); dd.className = 'break-words font-medium text-ink'; dd.textContent = v;
      row.append(dt, dd);
      return row;
    }));
  }

  function resetForm(focus = true) {
    const mode = lastSubmission ? lastSubmission.mode : currentMode();
    form.reset();
    $$('.is-invalid', form).forEach(el => { el.classList.remove('is-invalid'); el.removeAttribute('aria-invalid'); });
    setMode(mode);
    $('#file-name').textContent = t('fileHint');
    updateEstimate();
    confirmCard.hidden = true;
    form.hidden = false;
    updateModalHead();
    fmBody.scrollTop = 0;
    if (focus) $('#f-name').focus();
  }
  $('#confirm-reset').addEventListener('click', () => resetForm(true));

  /* ---- Submit ---- */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const bad = validate();
    if (bad) { showStatus(t('errFields')); bad.focus(); return; }

    const data = snapshot();
    const payload = new FormData(form);             // only enabled fields are included
    payload.append('_subject', `${data.mode === 'tour' ? 'Tour request' : 'Translation quote'} — ${data.name}`);
    payload.append('siteLanguage', lang);
    if (data.mode === 'translation' && data.words) {
      const est = estimateFor(data.words, data.docType);
      payload.append('estimate', `${est.price} (${est.time})`);
    }

    submitBtn.disabled = true; submitBtn.classList.add('opacity-70', 'cursor-wait');
    updateSubmitLabel();
    status.classList.add('hidden');

    try {
      if (C.form.demoMode) {
        await new Promise(r => setTimeout(r, 800));
      } else {
        const res = await fetch(form.action, { method: 'POST', body: payload, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error('HTTP ' + res.status);
      }
      lastSubmission = data;
      renderConfirmation(data);
      form.hidden = true;
      confirmCard.hidden = false;
      replay(confirmCard);
      fmBody.scrollTop = 0;
      updateModalHead();
      confirmCard.focus({ preventScroll: true });
    } catch {
      showStatus(t('errSend'));
    } finally {
      submitBtn.disabled = false; submitBtn.classList.remove('opacity-70', 'cursor-wait');
      updateSubmitLabel();
    }
  });


  /* ---------------- Init ---------------- */
  const safely = (fn) => { try { fn(); } catch (e) { /* keep the rest of the page working */ } };
  safely(() => setMode('translation'));
  safely(updateEstimate);
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
})();
