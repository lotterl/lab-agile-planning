/* Shared UI helpers: storage, DOM builder, icons, router, read-aloud. */
(function () {
  'use strict';
  const RP = window.RP, E = RP.engine;
  const KEY = 'peakreader.v1';

  /* ---------- Storage (this device only; see README for the LMS/back-end plan) ---------- */
  const store = (RP.store = {
    data: { learners: {}, current: null, uiLang: 'en' },
    load() { try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.learners) store.data = d; } catch (e) { /* first run */ } },
    save() { try { localStorage.setItem(KEY, JSON.stringify(store.data)); } catch (e) { RP.toast(RP.t('Could not save on this device.')); } },
    learners() { return Object.values(store.data.learners); },
    current() { return store.data.learners[store.data.current] || null; },
    put(l) { store.data.learners[l.id] = l; store.save(); return l; },
    remove(id) { delete store.data.learners[id]; if (store.data.current === id) store.data.current = null; store.save(); }
  });

  /* ---------- Language: English strings are the keys; js/i18n-af.js holds the Afrikaans ---------- */
  RP.I18N = RP.I18N || {};
  RP.uiLang = 'en';
  const t = (RP.t = function (str, vars) {
    let out = (RP.uiLang !== 'en' && RP.I18N[RP.uiLang] && RP.I18N[RP.uiLang][str]) || str;
    if (RP.uiLang !== 'en' && out === str && !/^[\W\d]*$/.test(str)) (RP._missing = RP._missing || new Set()).add(str); // untranslated strings, checked by the browser test
    if (vars) Object.keys(vars).forEach((k) => { out = out.split('{' + k + '}').join(vars[k]); });
    return out;
  });
  RP.useLang = function (lang) { // sets both the interface language and the reading content
    RP.uiLang = RP.setLang(lang); document.documentElement.lang = RP.uiLang; return RP.uiLang;
  };
  RP.langToggle = function () {
    const btn = (code, label) => RP.h('button.btn.small' + (RP.uiLang === code ? '.on' : ''), { type: 'button', 'aria-pressed': String(RP.uiLang === code), onclick: () => { store.data.uiLang = code; store.save(); RP.useLang(code); RP.render(); } }, label);
    return RP.h('div.seg', { role: 'group', 'aria-label': 'Language / Taal' }, btn('en', 'English'), btn('af', 'Afrikaans'));
  };

  /* ---------- DOM builder: h('div.card', {onclick}, child, ...) ---------- */
  const h = (RP.h = function (sel, attrs) {
    const parts = sel.split('.'), el = document.createElement(parts[0] || 'div');
    if (parts.length > 1) el.className = parts.slice(1).join(' ');
    let kids = Array.prototype.slice.call(arguments, 1);
    if (attrs && typeof attrs === 'object' && !(attrs instanceof Node) && !Array.isArray(attrs)) {
      kids = kids.slice(1);
      Object.keys(attrs).forEach((k) => {
        const v = attrs[k];
        if (v === false || v == null) return;
        if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
        else if (k === 'html') el.innerHTML = v; // only ever used with our own static SVG strings
        else if (k === 'class') el.className += ' ' + v;
        else el.setAttribute(k, v === true ? '' : v);
      });
    }
    const add = (c) => { if (c == null || c === false) return; if (Array.isArray(c)) c.forEach(add); else el.append(c instanceof Node ? c : String(c)); };
    kids.forEach(add);
    return el;
  });

  const svg = (d, size) => '<svg width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  RP.icons = {
    logo: '<svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#0f766e"/><path d="M5 24l7-12 4 6 3-4 8 10z" fill="#fff"/><circle cx="23" cy="9" r="3" fill="#f5b93a"/></svg>',
    sound: svg('<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/>'),
    check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    look: svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'),
    info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'),
    back: svg('<path d="M15 5l-7 7 7 7"/>'),
    text: svg('<path d="M4 19l5-14 5 14M6 14h6M16 19l3-8 3 8M17 16.5h4"/>'),
    star: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.6L12 17.4 6.1 20.7l1.3-6.6L2.5 9.5l6.6-.8z"/></svg>'
  };
  RP.icon = (name) => h('span', { html: RP.icons[name], style: 'display:inline-flex' });
  RP.stars = (n, big) => h('span.stars' + (big ? '.bigstars' : ''), { role: 'img', 'aria-label': RP.t('{n} of 3 stars', { n: n }) },
    [1, 2, 3].map((i) => h('span' + (i > n ? '.off' : ''), { html: RP.icons.star, style: 'display:inline-flex;--i:' + i })));

  // In-page yes/no dialog: browser confirm() is blocked when the app runs inside a frame.
  RP.confirm = function (msg, onYes) {
    const close = () => wrap.remove();
    const yes = RP.h('button.btn.primary', { type: 'button', onclick: () => { close(); onYes(); } }, RP.t('Yes'));
    const no = RP.h('button.btn', { type: 'button', onclick: close }, RP.t('Cancel'));
    const wrap = RP.h('div.modal', { role: 'alertdialog', 'aria-modal': 'true', 'aria-label': msg, onkeydown: (e) => { if (e.key === 'Escape') close(); } },
      RP.h('div.card.stack.pop', RP.h('p.sentence', msg), RP.h('div.row', yes, no)));
    document.body.append(wrap); no.focus();
  };
  RP.toast = function (msg) {
    const t = h('div.toast', { role: 'status' }, msg); document.body.append(t); setTimeout(() => t.remove(), 2600);
  };

  /* ---------- Read aloud (browser speech; silently unavailable where unsupported) ---------- */
  function voice() {
    if (!('speechSynthesis' in window)) return null;
    const vs = speechSynthesis.getVoices(), want = RP.uiLang === 'af' ? 'af' : 'en';
    return vs.find((v) => v.lang.toLowerCase() === want + '-za') || vs.find((v) => v.lang.toLowerCase().slice(0, 2) === want) || null;
  }
  if ('speechSynthesis' in window) speechSynthesis.getVoices(); // warm the voice list
  // Only offered when this device has a voice for the learner's language (Afrikaans voices are not on every device).
  RP.canSpeak = () => !!voice();
  RP.speak = function (text) {
    const v = voice(); if (!v) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = 0.9;
    speechSynthesis.speak(u);
  };
  RP.listenBtn = (text, label) => RP.canSpeak() && h('button.btn.icon', { type: 'button', 'aria-label': label || t('Listen'), title: label || t('Listen'), onclick: () => RP.speak(text) }, RP.icon('sound'));

  /* ---------- Page chrome ---------- */
  RP.applyPrefs = function (l) {
    const p = (l && l.prefs) || { size: 'm', spacing: false };
    document.body.classList.toggle('size-l', p.size === 'l'); document.body.classList.toggle('size-xl', p.size === 'xl');
    document.body.classList.toggle('spacing', !!p.spacing);
  };
  RP.textControls = function (l) {
    const cycle = { m: 'l', l: 'xl', xl: 'm' };
    return [
      h('button.btn.small', { type: 'button', title: t('Change text size'), onclick: () => { l.prefs.size = cycle[l.prefs.size] || 'm'; store.put(l); RP.applyPrefs(l); } }, RP.icon('text'), h('span.hide-s', t('Text size'))),
      h('button.btn.small', { type: 'button', 'aria-pressed': String(!!l.prefs.spacing), title: t('Extra spacing between letters and lines'),
        onclick: (e) => { l.prefs.spacing = !l.prefs.spacing; store.put(l); RP.applyPrefs(l); e.currentTarget.setAttribute('aria-pressed', String(l.prefs.spacing)); } }, t('Spacing'))
    ];
  };
  RP.top = function (right, homeHref) {
    return h('header.top', h('a.brand', { href: homeHref || '#/' }, RP.icon('logo'), 'Peak Reader'), h('div.row', right));
  };
  RP.page = function (top, body, narrow) {
    const app = document.getElementById('app'); app.replaceChildren(top, h('main.wrap' + (narrow ? '.narrow' : ''), { id: 'main', tabindex: '-1' }, body));
    window.scrollTo(0, 0);
  };
  RP.bar = (pct, label) => h('div.bar', { role: 'progressbar', 'aria-valuenow': Math.round(pct), 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': label || t('Progress') }, h('i', { style: 'width:' + pct + '%' }));
  RP.stat = function (value, label, suffix) { // numbers count up when they appear
    const b = h('b', value == null ? '\u2013' : String(value) + (suffix || ''));
    if (typeof value === 'number' && RP.countUp) RP.countUp(b, value, suffix);
    return h('div.stat', b, h('span', label));
  };
  RP.ago = function (when, now) {
    const d = Math.floor((now - when) / 86400000);
    return d <= 0 ? t('Today') : d === 1 ? t('Yesterday') : t('{n} days ago', { n: d });
  };

  /* Multiple-choice block used everywhere. opts: {options, answer, onPick(text, isRight, btn), neutral} */
  RP.choices = function (o) {
    const btns = o.options.map((text, i) => h('button.opt', { type: 'button', 'data-i': i, onclick: (e) => o.onPick(text, text === o.answer, e.currentTarget, btns) },
      h('span.key', { 'aria-hidden': 'true' }, String(i + 1)), h('span', text)));
    const box = h('div.options' + (o.one ? '.one' : ''), { role: 'group', 'aria-label': t('Answer choices') }, btns);
    box.btns = btns;
    return box;
  };
  // Number keys 1-4 pick an option on the current screen.
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    if (e.key >= '1' && e.key <= '4') { const b = document.querySelector('.opt[data-i="' + (e.key - 1) + '"]:not([disabled])'); if (b) b.click(); }
  });

  /* ---------- Router ---------- */
  RP.routes = {};
  RP.go = (hash) => { if (location.hash === hash) RP.render(); else location.hash = hash; };
  RP.render = function () {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    const parts = (location.hash.replace(/^#\/?/, '') || 'welcome').split('/');
    (RP.routes[parts[0]] || RP.routes.welcome)(parts.slice(1));
    const m = document.getElementById('main'); if (m) m.focus({ preventScroll: true });
  };
})();
