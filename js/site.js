/* =========================================================================
   SPEAKEASY shared site chrome + behaviour (loaded on every page)
   Injects header/footer/ambient layers, then wires nav, reveals, tilt,
   menu tabs, forms, hours badge, toast. Page-specific JS lives elsewhere.
   ========================================================================= */
'use strict';

/* ---------- Google Ads tracking (Google tag AW-11032368546) ---------- */
const GTAG_ID = 'AW-11032368546';
// Conversion labels from Google Ads. Leave '' until a label is supplied.
const CONVERSION_LABELS = {
  event_enquiry: 'XPg5CNGAtqcdEKKr0owp',
  phone_call: 'Vv3xCNSAtqcdEKKr0owp',
  contact_form: '',
};
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
window.gtag = window.gtag || gtag;
(() => {
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GTAG_ID}`;
  document.head.appendChild(s);
  window.gtag('js', new Date());
  window.gtag('config', GTAG_ID);
})();
export function track(name, params = {}) {
  try {
    window.gtag('event', name, params);
    const label = CONVERSION_LABELS[name];
    if (label) window.gtag('event', 'conversion', { send_to: `${GTAG_ID}/${label}`, ...params });
  } catch (_) { /* tracking must never break the site */ }
}
// Phone taps anywhere on the site, including links injected by this script
document.addEventListener('click', (e) => {
  const a = e.target.closest && e.target.closest('a[href^="tel:"]');
  if (a) track('phone_call', { link_url: a.getAttribute('href') });
});

export const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer  = matchMedia('(pointer: fine)').matches;
export const $  = (s, c = document) => c.querySelector(s);
export const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
import { initLang } from './i18n.js';
import { societyHtml } from './society.js';
import { SCHEDULE, DAY_NAMES, clock, span, closeLabel, openSession, nightsOpen, hoursSentence, closedOn } from './hours.js';

const TEL = '+16132416221';
const OPENTABLE = 'https://www.opentable.com/r/speakeasy-tapas-lounge-ottawa';

/* The footer's last line. tools/prerender-nav.mjs reads this string out of
   this file, so the no-JS footer carries the same line and the privacy page
   is reachable by following links, not only by running scripts.

   The copyright sentence keeps its own element. js/i18n.js is keyed on whole
   text nodes, so appending the link straight onto that sentence would change
   the key and quietly ship the line in English on the French site. */
const FINE = `<span>© 2022 Speakeasy Ottawa · ByWard Market · Please enjoy responsibly.</span> · <a href="privacy.html">Privacy</a>`;

/* pages, in nav order */
/* Pages linked from the footer but not the header: the offers each have a page
   of their own for search, while the header stays six items. */
const MORE = [
  ['tickets', 'tickets.html', 'Tickets'],
  ['happy', 'happy-hour.html', 'Happy Hour'],
  ['prix', 'prix-fixe.html', 'Three Courses'],
];

const NAV = [
  ['home', 'index.html', 'Home'],
  ['drinks', 'drinks.html', 'Drinks'],
  ['menu', 'menu.html', 'Menu'],
  ['events', 'events.html', 'On Stage'],
  ['private', 'host-your-event.html', 'Host Your Event'],
  ['visit', 'visit.html', 'Reservations'],
  ['society', 'society.html', 'The Society'],
  ['gift', 'gift-cards.html', 'Gifts'],
];

/* ---------- toast (exported) ---------- */
export const toast = (() => {
  let el, t;
  return (msg) => {
    el = el || $('#toast');
    if (!el) return;
    el.textContent = msg; el.hidden = false;
    requestAnimationFrame(() => el.classList.add('show'));
    clearTimeout(t);
    t = setTimeout(() => { el.classList.remove('show'); setTimeout(() => (el.hidden = true), 400); }, 3200);
  };
})();

/* ---------- inject ambient layers + toast ---------- */
function injectAmbient() {
  const frag = document.createElement('div');
  frag.innerHTML =
    '<div class="grain" aria-hidden="true"></div>' +
    '<div class="vignette" aria-hidden="true"></div>' +
    '<div class="toast" id="toast" role="status" aria-live="polite" hidden></div>';
  while (frag.firstChild) document.body.appendChild(frag.firstChild);
}

/* ---------- header + footer ---------- */
function injectChrome() {
  const page = document.body.dataset.page || 'home';

  /* This page in the other language. French copies live under /fr/ with the
     same filenames, so the link is the same path with the prefix added or
     removed; the toggle is a real link a crawler can follow. */
  const isFr = location.pathname.startsWith('/fr/');
  const file = location.pathname.replace(/^\/(?:fr\/)?/, '') || 'index.html';
  const langHref = prefix => `/${prefix}${file === 'index.html' ? '' : file}`;
  const link = ([p, href, label, sub]) => {
    if (sub) {
      const active = ['menu', ...sub.map(s => s[0])].includes(page) ? ' active' : '';
      return `<span class="has-sub"><a class="${active}" data-p="${p}" href="${sub[0][1]}">${label}</a>`
        + `<span class="nav__sub">${sub.map(s => `<a data-p="${s[0]}" href="${s[1]}">${s[2]}</a>`).join('')}</span></span>`;
    }
    return `<a class="${page === p ? 'active' : ''}" data-p="${p}" href="${href}">${label}</a>`;
  };

  const header = $('#nav');
  if (header) header.innerHTML =
    `<div class="nav__inner">
      <div class="lang" role="group" aria-label="Language / Langue">
        <a class="lang__opt${isFr ? '' : ' is-on'}" href="${langHref('')}" hreflang="en" lang="en" aria-current="${isFr ? 'false' : 'page'}">EN</a>
        <span class="lang__sep" aria-hidden="true"></span>
        <a class="lang__opt${isFr ? ' is-on' : ''}" href="${langHref('fr/')}" hreflang="fr" lang="fr" aria-current="${isFr ? 'page' : 'false'}">FR</a>
      </div>
      <a class="nav__brand" href="index.html" aria-label="Speakeasy Ottawa home">
        <img src="/assets/logo.png" alt="" width="44" height="44" class="nav__logo" />
        <span class="nav__name">Speakeasy<small>Ottawa</small></span>
      </a>
      <nav class="nav__links" aria-label="Sections">${NAV.map(link).join('')}</nav>
      <a class="nav__book" href="${OPENTABLE}" target="_blank" rel="noopener">Book</a>
      <a class="nav__call" href="tel:${TEL}">
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11 11 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.2a1 1 0 0 1 1 1 11 11 0 0 0 .56 3.5 1 1 0 0 1-.24 1z"/></svg>
        <span>613-241-6221</span></a>
      <button class="nav__toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span><span></span></button>
    </div>`;

  // mobile overlay
  const mob = document.createElement('div');
  mob.id = 'mobileMenu'; mob.className = 'mobile'; mob.hidden = true;
  const flat = NAV.flatMap(n => n[3] ? n[3] : [n]).filter(n => n[1]);
  mob.innerHTML = `<nav class="mobile__nav" aria-label="Mobile">${flat.map(n => `<a href="${n[1]}">${n[2]}</a>`).join('')}<a class="mobile__call" href="tel:${TEL}">Call 613-241-6221</a></nav>`;
  document.body.appendChild(mob);

  // sticky mobile reserve bar
  const mr = document.createElement('div');
  mr.className = 'mobile-reserve';
  mr.innerHTML = `<a class="mr__book" href="${OPENTABLE}" target="_blank" rel="noopener">Book a table</a><a href="tel:${TEL}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11 11 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.2a1 1 0 0 1 1 1 11 11 0 0 0 .56 3.5 1 1 0 0 1-.24 1z"/></svg>613-241-6221</a>`;
  document.body.appendChild(mr);

  // The Society block: same markup the build pre-renders, so a page without
  // JavaScript already shows it and this only replaces like with like.
  const soc = $('#society');
  if (soc) soc.innerHTML = societyHtml();

  const footer = $('.footer');
  if (footer) footer.innerHTML =
    `<div class="footer__inner">
      <div class="footer__brand">
        <img src="/assets/logo.png" alt="" width="72" height="72" id="footLogo" />
        <p class="footer__name">Speakeasy <span>Ottawa</span></p>
        <p class="footer__tag">“ This must be the place ”</p>
      </div>
      <nav class="footer__links" aria-label="Footer">${[...flat, ...MORE].map(n => `<a href="${n[1]}">${n[2]}</a>`).join('')}</nav>
      <div class="footer__meta">
        <p>55 York Street, Ottawa · K1N 9B7</p>
        <p><a href="tel:${TEL}">613-241-6221</a></p>
        <p class="footer__social"><a href="https://www.instagram.com/speakeasy_ottawa/?hl=en" target="_blank" rel="noopener" aria-label="Instagram">Instagram</a> · <a href="https://www.facebook.com/speakeasyottawa" target="_blank" rel="noopener" aria-label="Facebook">Facebook</a></p>
      </div>
    </div>
    <p class="footer__fine">${FINE}</p>`;
}

/* ---------- nav behaviour ---------- */
function nav() {
  const bar = $('#nav');
  const onScroll = () => bar && bar.classList.toggle('scrolled', scrollY > 40);
  onScroll(); addEventListener('scroll', onScroll, { passive: true });

  const toggle = $('.nav__toggle'), menu = $('#mobileMenu');
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    toggle?.setAttribute('aria-expanded', String(open));
    if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('open')); }
    else { menu.classList.remove('open'); setTimeout(() => (menu.hidden = true), 350); }
  };
  toggle?.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('#mobileMenu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
}

/* ---------- scroll reveal ---------- */
function reveal() {
  const els = $$('[data-reveal]');
  if (!els.length) return;
  if (reduceMotion) { els.forEach(e => e.classList.add('is-visible')); return; }
  const io = new IntersectionObserver((ents, obs) => ents.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('is-visible'); obs.unobserve(en.target); }
  }), { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
  els.forEach(e => io.observe(e));
}

/* ---------- 3D tilt ---------- */
export function tilt(scope = document) {
  if (!finePointer || reduceMotion) return;
  $$('[data-tilt]', scope).forEach(card => {
    if (card.dataset.tiltReady) return; card.dataset.tiltReady = '1';
    const max = 8; let raf = 0;
    card.addEventListener('pointerenter', () => card.classList.add('tilting'));
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        card.style.setProperty('--ry', ((px - .5) * max * 2).toFixed(2) + 'deg');
        card.style.setProperty('--rx', ((.5 - py) * max * 2).toFixed(2) + 'deg');
        card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      });
    });
    card.addEventListener('pointerleave', () => {
      card.classList.remove('tilting');
      card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg');
    });
  });
}

/* ---------- forms ---------- */
/* Submissions go to /api/contact, which emails the venue through Resend.
   Before this they opened the visitor's mail client, which quietly did
   nothing on any device without one configured. */
function forms() {
  const emailOK = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  async function send(form, payload, note, done) {
    const btn = form.querySelector('button[type="submit"]');
    const label = btn?.textContent;
    if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
    note.classList.remove('err');
    note.textContent = 'Sending…';
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'That did not send.');
      note.textContent = done;
      toast('Message sent · tell no one');
      form.reset();
      track(payload.form === 'event' ? 'event_enquiry' : payload.form === 'contact' ? 'contact_form' : `form_${payload.form}`, { form: payload.form });
    } catch (err) {
      note.classList.add('err');
      note.textContent = err.message === 'Failed to fetch'
        ? 'No connection. Please try again, or call 613-241-6221.'
        : err.message;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = label; }
    }
  }

  const mark = (checks) => {
    let ok = true;
    checks.forEach(([f, v]) => { f.closest('.field').classList.toggle('invalid', !v); if (!v) ok = false; });
    return ok;
  };

  const contact = $('#contactForm');
  contact?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#cf-name'), email = $('#cf-email'), msg = $('#cf-msg'), note = $('#cfNote');
    const ok = mark([[name, name.value.trim().length > 1], [email, emailOK(email.value)], [msg, msg.value.trim().length > 3]]);
    if (!ok) { note.textContent = 'Please complete the highlighted fields.'; note.classList.add('err'); return; }
    send(contact, {
      form: 'contact', name: name.value, email: email.value, message: msg.value,
      company: contact.querySelector('[name="company"]')?.value,
    }, note, 'Thank you, we\u2019ll be in touch soon.');
  });
  // Private events: the link under "Call" opens the short form in place.
  const enq = $('#enquire'), opener = $('[data-open-enquiry]');
  opener?.addEventListener('click', (e) => {
    e.preventDefault();
    enq.hidden = false;
    opener.setAttribute('aria-expanded', 'true');
    enq.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    setTimeout(() => $('#ef-name')?.focus({ preventScroll: true }), 350);
  });
  // Arriving with #enquire in the address (a link from elsewhere) opens it too.
  if (enq && location.hash === '#enquire') opener?.click();
  const event = $('#eventForm');
  event?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#ef-name'), email = $('#ef-email'), date = $('#ef-date'), guests = $('#ef-guests'), note = $('#efNote');
    const ok = mark([[name, name.value.trim().length > 1], [email, emailOK(email.value)],
                     [date, date.value.trim().length > 1], [guests, /\d/.test(guests.value)]]);
    if (!ok) { note.textContent = 'Please complete the highlighted fields.'; note.classList.add('err'); return; }
    send(event, {
      form: 'event', name: name.value, email: email.value, date: date.value, guests: guests.value,
      phone: $('#ef-phone').value, message: $('#ef-note').value,
      company: event.querySelector('[name="company"]')?.value,
    }, note, 'Got it. We\u2019ll be in touch to set up a call.');
  });

  const society = $('#societyForm');
  society?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#sf-email'), note = $('#sfNote'), v = emailOK(email.value);
    email.closest('.field').classList.toggle('invalid', !v);
    if (!v) { note.textContent = 'A valid email, please.'; note.classList.add('err'); return; }
    send(society, {
      form: 'society', email: email.value, name: $('#sf-name').value, member: false,
      source: document.body.dataset.page || location.pathname,
      company: society.querySelector('[name="company"]')?.value,
    }, note, 'You’re on the Guest List. Welcome.');
  });

  // The Society card request. Nothing is charged here: the owner reads it,
  // and a yes comes back by email with the link to set the membership up.
  const member = $('#memberForm');
  member?.addEventListener('submit', (e) => {
    e.preventDefault();
    const first = $('#mf-first'), last = $('#mf-last'), email = $('#mf-email'), phone = $('#mf-phone'), often = $('#mf-often'), note = $('#mfNote');
    const ok = mark([[first, first.value.trim().length > 1], [last, last.value.trim().length > 1], [email, emailOK(email.value)],
                     [phone, phone.value.replace(/\D/g, '').length >= 10], [often, Boolean(often.value)]]);
    if (!ok) { note.textContent = 'Please complete the highlighted fields.'; note.classList.add('err'); return; }
    send(member, {
      form: 'membership', name: `${first.value.trim()} ${last.value.trim()}`, first: first.value, email: email.value,
      phone: phone.value, often: often.value,
      company: member.querySelector('[name="company"]')?.value,
    }, note, 'Request received. We’ll be in touch within a few days.');
  });
}

/* ---------- hours ---------- */
export { SCHEDULE } from './hours.js';
/* Any element carrying these attributes is filled from SCHEDULE, so the prose
   on a page cannot contradict the hours table beside it. */
function hoursCopy() {
  const n = nightsOpen();
  const WORD = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];
  $$('[data-hours-nights]').forEach((el) => {
    el.textContent = el.textContent.replace(/\b(zero|one|two|three|four|five|six|seven) nights?\b/i,
      (whole) => {
        const word = WORD[n];
        // "Six nights" is a headline stat and "six nights a week" is prose;
        // keep whichever case the page already used.
        const cased = /^[A-Z]/.test(whole) ? word[0].toUpperCase() + word.slice(1) : word;
        return `${cased} night${n === 1 ? '' : 's'}`;
      });
  });
  $$('[data-hours-line]').forEach((el) => { el.textContent = hoursSentence(); });
}

function hours() {
  const status = $('#openStatus'), tbody = $('#hoursTable tbody');
  if (!status && !tbody) return;
  const NAMES = DAY_NAMES;
  const fmt = clock;
  const label = (d) => { const s = SCHEDULE[d]; return s ? span(s, true) : 'Closed'; };
  const tor = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Toronto' }));
  const day = tor.getDay(), mins = tor.getHours() * 60 + tor.getMinutes(), s = SCHEDULE[day];
  // Not simply SCHEDULE[today]: a Friday that runs to 1 AM is still open at
  // half past midnight on Saturday.
  const session = openSession(day, mins, tor);
  const shutToday = closedOn(tor);
  if (status) {
    const txt = $('.status__text', status);
    if (session) { status.classList.add('open'); txt.textContent = `Open now · until ${closeLabel(session.until)}`; }
    else {
      status.classList.add('closed');
      let next = (s && !shutToday && mins < s.open) ? { d: day, m: s.open } : null;
      /* Step by real dates, not days of the week, so a closed date is skipped
         rather than offered as the next opening. */
      if (!next) for (let i = 1; i <= 14; i++) {
        const when = new Date(tor); when.setDate(when.getDate() + i);
        const dd = when.getDay();
        if (SCHEDULE[dd] && !closedOn(when)) { next = { d: dd, m: SCHEDULE[dd].open }; break; }
      }
      txt.textContent = shutToday
        ? `Closed · ${shutToday}`
        : next ? `Closed · opens ${next.d === day ? 'today' : NAMES[next.d].slice(0, 3)} ${fmt(next.m)}` : 'Closed';
    }
  }
  if (tbody) tbody.innerHTML = [2, 3, 4, 5, 6, 0, 1].map(d =>
    `<tr class="${[d === day ? 'today' : '', SCHEDULE[d] ? '' : 'closed'].filter(Boolean).join(' ')}"><td>${NAMES[d]}</td><td>${label(d)}</td></tr>`).join('');
}

/* ---------- expandable package cards ---------- */
function packages() {
  $$('.pkg__more').forEach(btn => btn.addEventListener('click', () => {
    const panel = btn.nextElementSibling;
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    panel?.classList.toggle('open', !open);
  }));
}

/* ---------- misc: year + easter egg ---------- */
function misc() {
  let clicks = 0, t;
  $('#footLogo')?.addEventListener('click', () => { if (++clicks >= 3) { clicks = 0; toast('Password accepted. Tell no one.'); } clearTimeout(t); t = setTimeout(() => (clicks = 0), 1200); });
}

/* ---------- menu tabs (Shareables / Dinner / Desserts) ---------- */
function tabs() {
  const bar = $('.tabs'); if (!bar) return;
  const tabEls = $$('.tab', bar), ink = $('.tabs__ink', bar);
  const moveInk = (t) => { ink.style.width = t.offsetWidth + 'px'; ink.style.transform = `translateX(${t.offsetLeft}px)`; };
  // `remember` writes the tab into the address so a link to a room works and
  // the back button behaves. Only a person's choice is remembered: the tab the
  // page opens on is not, so an address someone copies is the page, not the tab.
  const activate = (t, focus, remember = true) => {
    tabEls.forEach(x => { x.classList.remove('is-active'); x.setAttribute('aria-selected', 'false'); });
    t.classList.add('is-active'); t.setAttribute('aria-selected', 'true');
    $$('.panel').forEach(pn => (pn.hidden = pn.id !== t.getAttribute('aria-controls')));
    moveInk(t); if (focus) t.focus();
    if (remember) history.replaceState(null, '', '#' + t.id.replace('tab-', ''));
  };
  tabEls.forEach((t, i) => {
    t.addEventListener('click', () => activate(t));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); activate(tabEls[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabEls.length) % tabEls.length], true); }
    });
  });
  const byHash = () => tabEls.find(t => '#' + t.id.replace('tab-', '') === location.hash);
  const start = byHash() || tabEls.find(t => t.classList.contains('is-active')) || tabEls[0];
  requestAnimationFrame(() => activate(start, false, false));
  addEventListener('hashchange', () => { const t = byHash(); if (t) activate(t, true); });
  addEventListener('resize', () => { const a = $('.tab.is-active', bar); if (a) moveInk(a); });
}

/* ---------- boot ---------- */
injectAmbient();
injectChrome();
nav(); reveal(); tilt(); tabs(); forms(); hours(); hoursCopy(); misc(); packages();

/* ---------- language ---------- */
initLang();
