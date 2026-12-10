/* Visual language: hand-drawn doodles, world scenes, kinetic type, celebration.
   Everything is inline SVG/CSS (no image files), scales to any screen, and stays still
   when the device asks for reduced motion. Nothing here moves during the timed read. */
(function () {
  'use strict';
  const RP = window.RP;
  const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  RP.calm = calm;

  /* ---------- Doodles: 48x48 line drawings with an offset colour blob behind ---------- */
  const c = (x, y, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>';
  const p = (d) => '<path d="' + d + '"/>';
  const D = {
    sun: c(24, 24, 8) + p('M24 6v5M24 37v5M6 24h5M37 24h5M11 11l4 4M33 33l4 4M11 37l4-4M33 15l4-4'),
    house: p('M7 24L24 9l17 15M12 21v18h24V21M21 39V29h6v10'),
    pot: p('M10 20h28v10a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8zM6 24h4M38 24h4M18 14q2-3 0-6M26 14q2-3 0-6'),
    drop: p('M24 7C16 19 12 25 12 30a12 12 0 0 0 24 0C36 25 32 19 24 7zM19 31a5 5 0 0 0 5 5'),
    tree: c(24, 17, 11) + p('M24 22v19M24 30l-5-4M24 27l5-4M17 41h14'),
    bird: p('M10 28q4-12 16-10q8 1 10 8q-4 8-14 8q-8 0-12-6zM36 24l6-1-5 4M18 27q5-4 10 0M10 28l-5-3M10 28l-5 2M22 34v5M27 34v5') + c(30, 22, 0.8),
    frog: p('M10 30q0-12 14-12q14 0 14 12q0 8-14 8q-14 0-14-8zM17 31q7 4 14 0') + c(16, 17, 4) + c(32, 17, 4),
    paw: '<ellipse cx="24" cy="31" rx="8" ry="6.5"/>' + c(13, 22, 3) + c(20, 14, 3) + c(28, 14, 3) + c(35, 22, 3),
    fish: p('M7 24q11-13 25 0q-14 13-25 0zM32 24l9-7v14zM22 18q3 6 0 12') + c(14, 22, 0.8),
    ball: c(24, 24, 15) + p('M24 16l7 5-3 8h-8l-3-8zM24 16V9M31 21l7-3M28 29l4 7M20 29l-4 7M17 21l-7-3'),
    book: p('M24 13q-8-4-16-2v24q8-2 16 2q8-4 16-2V11q-8-2-16 2zM24 13v24'),
    basket: p('M8 22h32l-4 16H12zM15 22q9-18 18 0M18 22l2 16M30 22l-2 16M24 22v16'),
    heart: p('M24 39C8 28 8 14 17 12q5-1 7 5q2-6 7-5c9 2 9 16-7 27z'),
    cloud: p('M14 34a7 7 0 0 1 0-14a9 9 0 0 1 17-3a8 8 0 0 1 3 17zM16 39v3M24 39v3M32 39v3'),
    bolt: p('M27 6L13 27h9l-3 15l16-22h-9z'),
    wave: p('M4 20q6-10 12 0t12 0t12 0M4 30q6-10 12 0t12 0t12 0M4 40q6-10 12 0t12 0t12 0'),
    shell: p('M24 38C8 34 6 18 24 10c18 8 16 24 0 28zM24 38V12M24 38L13 20M24 38l11-18'),
    bus: p('M6 14h36v20H6zM6 24h36M16 14v10M26 14v10M35 14v10') + c(15, 35, 4) + c(33, 35, 4),
    mountain: p('M4 39l14-25l8 13l5-7l13 19zM14 21l4 3l4-3M31 20V9l7 3l-7 3'),
    boat: p('M6 30h36l-6 9H12zM24 30V8M24 10l12 16H24M24 14L14 26h10'),
    compass: c(24, 24, 16) + p('M30 18l-3 9l-9 3l3-9zM24 8v3M24 37v3M8 24h3M37 24h3'),
    gear: c(24, 24, 6) + c(24, 24, 12) + p('M24 6v6M24 36v6M6 24h6M36 24h6M11.3 11.3l4.2 4.2M32.5 32.5l4.2 4.2M11.3 36.7l4.2-4.2M32.5 15.5l4.2-4.2'),
    bulb: p('M17 28a11 11 0 1 1 14 0q-2 2-2 5H19q0-3-2-5zM20 37h8M21 41h6M24 33v-9l-3-3M24 24l3-3'),
    wrench: p('M32 8a8 8 0 0 0-9 11L9 33a3.5 3.5 0 0 0 5 5l14-14a8 8 0 0 0 11-9l-5 5l-5-1l-1-5z'),
    bike: c(12, 32, 8) + c(36, 32, 8) + p('M12 32l8-14h12l4 14M20 18l6 14H12M32 18l-2-5h5M17 14h6'),
    crown: p('M8 36L6 16l10 9l8-14l8 14l10-9l-2 20zM8 31h32'),
    bone: p('M25 24a2 2 0 1 0-2 2a5 5 0 1 0 5-5a9 9 0 1 0-9 9a13 13 0 1 0 13-13'),
    star: p('M24 6l5 12l13 1l-10 8l3 13l-11-7l-11 7l3-13l-10-8l13-1z'),
    rocket: p('M24 5q9 9 7 23H17q-2-14 7-23zM17 24l-6 8h7M31 24l6 8h-7M21 32q3 9 3 9t3-9') + c(24, 17, 3),
    planet: c(24, 24, 11) + '<ellipse cx="24" cy="24" rx="20" ry="6" transform="rotate(-20 24 24)"/>',
    scale: p('M24 8v30M14 40h20M10 14h28M10 14L5 26h10zM38 14l-5 12h10z'),
    chat: p('M6 10h24v16H16l-6 6v-6H6zM20 30v4h14l6 6v-6h3V18h-9'),
    flag: p('M14 42V8M14 9l20 6l-20 7'),
    check: p('M9 25l10 10L40 13'),
    words: p('M8 12h32v18H22l-8 8v-8H8zM15 19h18M15 24h11'),
    read: p('M24 13q-8-4-16-2v24q8-2 16 2q8-4 16-2V11q-8-2-16 2zM24 13v24M13 18h6M13 23h6M29 18h6M29 23h6'),
    think: p('M18 30a11 11 0 1 1 12 0q-1 2-1 4H19q0-2-1-4zM20 38h8M22 42h4') + c(24, 21, 2)
  };
  RP.doodle = function (name, size, tint) {
    const s = size || 48, body = D[name] || D.star;
    return RP.h('span.doodle', { 'aria-hidden': 'true', style: 'width:' + s + 'px;height:' + s + 'px' + (tint ? ';--tint:' + tint : ''),
      html: '<svg viewBox="0 0 48 48" width="' + s + '" height="' + s + '"><circle class="blob" cx="28" cy="28" r="17"/><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + body + '</g></svg>' });
  };
  RP.scribble = (w) => RP.h('span.scribble', { 'aria-hidden': 'true', html: '<svg viewBox="0 0 200 14" width="' + (w || 200) + '" height="14" preserveAspectRatio="none"><path d="M3 8c20-7 34 6 54 0s34-6 52 0s36 5 52-1s22 0 34 1" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>' });

  /* ---------- Worlds: palette + scene banner ---------- */
  // [sky, far, mid, near (dark, passes contrast with white), sun/moon, three motif doodles]
  RP.WORLD_ART = [
    ['#ffe7c2', '#f7b27a', '#e8875b', '#a8503a', '#f5b93a', ['house', 'pot', 'sun']],
    ['#ddf3e4', '#9fd6b0', '#5fb286', '#2f7f62', '#f5b93a', ['frog', 'bird', 'tree']],
    ['#fdebc8', '#f6c66e', '#e99a4b', '#9c5424', '#ef6351', ['basket', 'ball', 'book']],
    ['#d5deea', '#9fb2c9', '#6b84a6', '#3f5677', '#f5f0e0', ['cloud', 'bolt', 'wave']],
    ['#e3ecf7', '#b4c7e0', '#7f9cc2', '#4a6a99', '#f5b93a', ['compass', 'bus', 'boat']],
    ['#ede5f5', '#c7b3e0', '#9a7fc4', '#654b96', '#f5b93a', ['gear', 'bulb', 'wrench']],
    ['#d4f1f4', '#8ed3dc', '#45a9ba', '#1f7387', '#ffd98a', ['fish', 'shell', 'wave']],
    ['#f6e9c9', '#e2c27c', '#c29a45', '#8a6a22', '#ef6351', ['crown', 'bone', 'bike']],
    ['#1b2440', '#2e3a66', '#45528a', '#45528a', '#fdf0cf', ['rocket', 'planet', 'star']],
    ['#fce4ec', '#f3a9c0', '#de6d94', '#a63d6a', '#f5b93a', ['chat', 'scale', 'flag']]
  ];
  RP.setWorldTheme = function (world) {
    const a = RP.WORLD_ART[(world || 1) - 1], s = document.body.style;
    if (!world) { s.removeProperty('--world'); s.removeProperty('--world-soft'); return; }
    s.setProperty('--world', a[3]); s.setProperty('--world-soft', world === 9 ? '#e4e7f5' : a[0]);
  };
  function ridge(seed, base, amp, n) { // deterministic jagged skyline
    let x = seed * 9301 + 49297, pts = '0,220 ';
    for (let i = 0; i <= n; i++) { x = (x * 9301 + 49297) % 233280; pts += Math.round((i / n) * 800) + ',' + Math.round(base - (i % 2 ? amp : amp * 0.35) * (0.55 + (x / 233280) * 0.45)) + ' '; }
    return pts + '800,220';
  }
  RP.scene = function (world, tall) {
    const a = RP.WORLD_ART[world - 1], night = world === 9, H = tall ? 300 : 220;
    let stars = '';
    if (night) for (let i = 0, x = 7; i < 40; i++) { x = (x * 9301 + 49297) % 233280; stars += '<circle cx="' + (x % 800) + '" cy="' + ((x >> 3) % 120) + '" r="' + (1 + (i % 3) * 0.6) + '" fill="#fdf0cf" class="tw" style="--i:' + i + '"/>'; }
    const cloud = (x, y, s, cls) => '<g class="' + cls + '" transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="#fff" opacity="' + (night ? 0.12 : 0.8) + '"><ellipse cx="0" cy="0" rx="34" ry="12"/><ellipse cx="-14" cy="-9" rx="16" ry="11"/><ellipse cx="12" cy="-12" rx="20" ry="14"/></g>';
    const peakX = 560 + world * 12, peakY = 46;
    const svg = '<svg viewBox="0 ' + (220 - H) + ' 800 ' + H + '" preserveAspectRatio="xMidYMax slice" width="100%" height="100%">' +
      '<rect x="0" y="' + (220 - H) + '" width="800" height="' + H + '" fill="' + a[0] + '"/>' + stars +
      '<circle class="sunbob" cx="130" cy="62" r="26" fill="' + a[4] + '"/>' + cloud(300, 52, 1, 'drift') + cloud(640, 78, 0.7, 'drift slow') +
      '<polygon points="' + ridge(world, 150, 70, 8) + '" fill="' + a[1] + '"/>' +
      '<polygon points="0,220 0,170 ' + (peakX - 150) + ',150 ' + peakX + ',' + peakY + ' ' + (peakX + 110) + ',140 800,165 800,220" fill="' + a[2] + '"/>' +
      '<polygon points="' + (peakX - 26) + ',' + (peakY + 30) + ' ' + peakX + ',' + peakY + ' ' + (peakX + 22) + ',' + (peakY + 27) + ' ' + (peakX + 8) + ',' + (peakY + 21) + ' ' + (peakX - 3) + ',' + (peakY + 30) + ' ' + (peakX - 13) + ',' + (peakY + 22) + '" fill="#fff" opacity=".85"/>' +
      '<path d="M40 214 C160 190 170 176 290 178 S ' + (peakX - 190) + ' 150 ' + (peakX - 90) + ' 128 S ' + (peakX - 40) + ' 86 ' + peakX + ' ' + (peakY + 4) + '" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 12" opacity=".9"/>' +
      '<g transform="translate(' + peakX + ' ' + peakY + ')" stroke="' + (night ? '#fdf0cf' : '#1b2440') + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="' + a[4] + '"><path d="M0 4V-24"/><path class="flagwave" d="M0-24l20 6l-20 7z"/></g>' +
      '<polygon points="' + ridge(world + 5, 206, 30, 10) + '" fill="' + a[3] + '"/></svg>';
    const el = RP.h('div.scene' + (tall ? '.tall' : ''), { 'aria-hidden': 'true', html: svg });
    a[5].forEach((d, i) => { const dd = RP.doodle(d, tall ? 56 : 44, '#ffffff'); dd.classList.add('float', 'f' + i); dd.style.color = night ? '#fdf0cf' : '#1b2440'; el.append(dd); });
    return el;
  };

  /* ---------- Kinetic type: letters arrive one by one; screen readers get the plain text ---------- */
  RP.kinetic = function (text, mode, tag) {
    let i = 0;
    const words = String(text).split(' ').map((w) => RP.h('span.kw', Array.from(w).map((ch) => RP.h('span.kl', { style: '--i:' + i++ }, ch))));
    const el = RP.h((tag || 'span') + '.kin.' + (mode || 'rise'), { 'aria-label': text, role: tag ? null : 'text' });
    words.forEach((w, k) => { w.setAttribute('aria-hidden', 'true'); el.append(w); if (k < words.length - 1) el.append(' '); });
    return el;
  };
  RP.countUp = function (el, to, suffix) {
    suffix = suffix || '';
    if (calm() || !window.requestAnimationFrame || typeof to !== 'number') { el.textContent = to + suffix; return el; }
    const t0 = performance.now(), dur = 800;
    (function step(t) { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e) + suffix; if (k < 1) requestAnimationFrame(step); })(t0);
    return el;
  };
  RP.confetti = function () {
    if (calm()) return;
    const colors = ['#f5b93a', '#0f766e', '#ef6351', '#6d4aff', '#1b2440'], box = RP.h('div.confetti', { 'aria-hidden': 'true' });
    for (let i = 0; i < 36; i++) box.append(RP.h('i', { style: '--x:' + (Math.random() * 100).toFixed(1) + 'vw;--r:' + Math.round(Math.random() * 720 - 360) + 'deg;--d:' + (Math.random() * 0.5).toFixed(2) + 's;--t:' + (1.6 + Math.random()).toFixed(2) + 's;background:' + colors[i % 5] + ';border-radius:' + (i % 3 ? '2px' : '50%') + ';width:' + (8 + (i % 4) * 3) + 'px;height:' + (8 + (i % 3) * 5) + 'px' }));
    document.body.append(box); setTimeout(() => box.remove(), 3200);
  };
})();
