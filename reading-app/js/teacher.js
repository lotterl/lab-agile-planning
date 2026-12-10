/* Built-in teacher dashboard: class overview and learner detail. It reads the same records the learner
   screens write. In production the Immersive Learning LMS is the main place teachers track progress
   (see js/lms.js); this view is for stand-alone use, demos and checking what the LMS receives. */
(function () {
  'use strict';
  const RP = window.RP, E = RP.engine, h = RP.h, store = RP.store, t = RP.t;
  const now = () => Date.now();
  let sort = { key: 'name', dir: 1 }, classFilter = '';

  const teacherTop = () => RP.top([RP.langToggle(), h('a.btn.small', { href: '#/welcome' }, t('Learner sign-in'))], '#/teacher');
  const statusText = (st) => t(E.STATUS_TEXT[st.key], { n: st.n });
  const pillFor = (st) => h('span.pill' + (st.alert ? '.warn' : st.key === 'skip' ? '.sun' : st.key === 'ok' ? '' : '.plain'), statusText(st));
  const LANG = { en: 'English', af: 'Afrikaans' };

  function download(name, text) {
    const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'text/csv' })), download: name }); document.body.append(a); a.click(); a.remove();
  }

  RP.routes.teacher = function (args) {
    if (RP.lms.lmsOnly) return RP.go('#/welcome');
    RP.useLang(store.data.uiLang || 'en'); RP.applyPrefs(null); RP.setWorldTheme(null);
    if (args[0]) return detail(args[0]);
    const ts = now(), everyone = store.learners(), hasDemo = everyone.some((l) => l.demo);
    const classes = Array.from(new Set(everyone.map((l) => l.classId).filter(Boolean))).sort();
    const all = classFilter ? everyone.filter((l) => l.classId === classFilter) : everyone;
    const rows = all.map((l) => ({ l: l, s: E.stats(l, ts), st: E.status(l, ts) }));
    const val = { name: (r) => r.l.name.toLowerCase(), cls: (r) => r.l.classId || '', lang: (r) => r.l.lang || 'en', base: (r) => (r.l.placement ? r.l.placement.level : -1), level: (r) => r.l.level, change: (r) => r.s.change, wpm: (r) => r.s.wpm || 0,
      comp: (r) => r.s.compPct || 0, words: (r) => r.s.wordsMastered, active: (r) => r.l.lastActive, status: (r) => (r.st.alert ? 0 : 1) };
    rows.sort((a, b) => { const x = val[sort.key](a), y = val[sort.key](b); return (x < y ? -1 : x > y ? 1 : 0) * sort.dir; });
    const placed = rows.filter((r) => r.l.placement), avg = (f) => (placed.length ? Math.round(placed.reduce((n, r) => n + f(r), 0) / placed.length) : null);
    const withWpm = placed.filter((r) => r.s.wpm), alerts = rows.filter((r) => r.st.alert);
    const bands = E.BANDS.map((b, i) => ({ b: b, n: placed.filter((r) => E.bandOf(r.l.level) === b).length, range: i * 20 + 1 + '–' + (i + 1) * 20 }));
    const th = (key, label, num) => h('th' + (num ? '.num' : ''), { scope: 'col', 'aria-sort': sort.key === key ? (sort.dir > 0 ? 'ascending' : 'descending') : 'none' },
      h('button', { type: 'button', onclick: () => { sort = { key: key, dir: sort.key === key ? -sort.dir : 1 }; RP.render(); } }, t(label) + (sort.key === key ? (sort.dir > 0 ? ' ↑' : ' ↓') : '')));
    const demoBtn = hasDemo
      ? h('button.btn.small', { type: 'button', onclick: () => { everyone.filter((l) => l.demo).forEach((l) => store.remove(l.id)); RP.render(); } }, t('Remove sample class'))
      : h('button.btn.small', { type: 'button', onclick: () => { E.demoClass(now()).forEach((l) => store.put(l)); RP.render(); } }, t('Load sample class'));
    const classSel = classes.length ? h('select.input', { 'aria-label': t('Class'), style: 'width:auto;min-height:40px', onchange: (e) => { classFilter = e.target.value; RP.render(); } },
      h('option', { value: '' }, t('All classes')), classes.map((c) => h('option', { value: c, selected: c === classFilter }, c))) : null;

    RP.page(teacherTop(), h('div.stack.stack-l',
      h('div.row.between', h('div.row', RP.doodle('compass', 60), h('div.stack.stack-s', h('span.eyebrow', t('Teacher dashboard') + ' · Peak Reader'), h('h1', t('Class overview')))),
        h('div.row', classSel, demoBtn, h('button.btn.small', { type: 'button', disabled: !rows.length, onclick: () => download('reading-progress.csv', E.toCsv(all, ts)) }, t('Export CSV')))),
      RP.lms.enabled ? null : h('div.demo-banner', h('b', t('Stand-alone mode.')), ' ', t('Progress is saved on this device only. Connect the LMS in js/config.js to send results to Immersive Learning.')),
      hasDemo ? h('div.demo-banner', h('b', t('Sample data.')), ' ', t('Learners marked “sample” are invented so you can explore the dashboard. Remove them before real use.')) : null,
      !rows.length ? h('div.card.stack', h('h2', t('No learners yet')), h('p.muted', t('Learners appear here once they start their check-in on this device. Load the sample class to see how the dashboard works.'))) : [
        h('div.grid4', h('div.card.flat', RP.stat(placed.length + ' / ' + rows.length, t('baseline done'))), h('div.card.flat', RP.stat(avg((r) => r.l.level), t('average level'))),
          h('div.card.flat', RP.stat(withWpm.length ? Math.round(withWpm.reduce((n, r) => n + r.s.wpm, 0) / withWpm.length) : null, t('average words a minute'))),
          h('div.card.flat' + (alerts.length ? '.warn' : ''), RP.stat(alerts.length, t('need attention')))),
        h('div.cols',
          h('section.card.main.stack', h('h2', t('Learners by level band')), h('div.stack.stack-s', bands.map((b) => h('div.bandrow', h('span', b.range + ' ' + t(b.b)), RP.bar(placed.length ? (b.n / placed.length) * 100 : 0, t(b.b) + ': ' + b.n), h('span.num', String(b.n)))))),
          h('section.card.side.stack', h('h2', t('Needs attention')), alerts.length ? h('div.list', alerts.map((r) => h('a', { href: '#/teacher/' + r.l.id, style: 'text-decoration:none;color:inherit;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap' }, h('b', r.l.name), pillFor(r.st)))) : h('p.muted', t('Nobody is stuck or inactive.')))),
        h('section.stack', h('h2', t('All learners')), h('div.tablebox', h('table',
          h('thead', h('tr', th('name', 'Learner'), th('cls', 'Class'), th('lang', 'Language'), th('base', 'Baseline', 1), th('level', 'Level', 1), th('change', 'Change', 1), th('wpm', 'WPM', 1), th('comp', 'Understanding', 1), th('words', 'Words mastered', 1), th('active', 'Last active'), th('status', 'Status'))),
          h('tbody', rows.map((r) => h('tr',
            h('th', { scope: 'row' }, h('a', { href: '#/teacher/' + r.l.id }, r.l.name), r.l.demo ? h('span.muted.small', ' · ' + t('sample')) : null),
            h('td', r.l.classId || '–'), h('td', LANG[r.l.lang || 'en']),
            h('td.num', r.l.placement ? String(r.l.placement.level) : '–'), h('td.num', r.l.level ? String(r.l.level) : '–'), h('td.num', r.l.placement ? (r.s.change > 0 ? '+' : '') + r.s.change : '–'),
            h('td.num', r.s.wpm ? String(r.s.wpm) : '–'), h('td.num', r.s.compPct ? r.s.compPct + '%' : '–'), h('td.num', String(r.s.wordsMastered)), h('td', RP.ago(r.l.lastActive, ts)), h('td', pillFor(r.st))))))))]), false);
  };

  function chart(l) {
    const pts = l.history.filter((x) => x.kind === 'baseline' || x.passed).map((x) => ({ t: x.t, v: x.kind === 'baseline' ? x.level : Math.min(E.MAX_LEVEL, x.level + 1), base: x.kind === 'baseline' }));
    if (pts.length < 2) return h('p.muted', t('The chart appears after the first completed level.'));
    const W = 600, H = 200, L = 40, R = 16, T = 16, B = 28;
    const t0 = pts[0].t, t1 = Math.max(pts[pts.length - 1].t, t0 + 1), lo = Math.max(1, Math.min.apply(null, pts.map((p) => p.v)) - 2), hi = Math.min(100, Math.max.apply(null, pts.map((p) => p.v)) + 2);
    const x = (v) => L + ((v - t0) / (t1 - t0)) * (W - L - R), y = (v) => H - B - ((v - lo) / (hi - lo)) * (H - T - B);
    const line = pts.map((p, i) => (i ? 'L' : 'M') + x(p.t).toFixed(1) + ' ' + y(p.v).toFixed(1)).join(' ');
    const dots = pts.map((p) => '<circle cx="' + x(p.t).toFixed(1) + '" cy="' + y(p.v).toFixed(1) + '" r="' + (p.base ? 6 : 3.5) + '" fill="' + (p.base ? '#1b2440' : '#0f766e') + '"/>').join('');
    const el = h('div', { role: 'img', 'aria-label': t('Level rose from {a} to {b}', { a: pts[0].v, b: pts[pts.length - 1].v }), html: '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto">' +
      '<line x1="' + L + '" y1="' + (H - B) + '" x2="' + (W - R) + '" y2="' + (H - B) + '" stroke="#b9b1a3"/><line x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + (H - B) + '" stroke="#b9b1a3"/>' +
      '<text x="' + (L - 8) + '" y="' + (y(lo) + 4) + '" font-size="12" text-anchor="end" fill="#566078">' + lo + '</text><text x="' + (L - 8) + '" y="' + (y(hi) + 4) + '" font-size="12" text-anchor="end" fill="#566078">' + hi + '</text>' +
      '<path d="' + line + '" fill="none" stroke="#0f766e" stroke-width="3" stroke-linejoin="round"/>' + dots + '</svg>' });
    return h('div.stack.stack-s', el, h('div.row.between.muted.small', h('span', t('Baseline (large dot)')), h('span', t('Now'))));
  }

  function detail(id) {
    const l = store.data.learners[id]; if (!l) return RP.go('#/teacher');
    const ts = now(), s = E.stats(l, ts), st = E.status(l, ts), p = l.placement;
    const save = (msg) => { store.put(l); RP.toast(msg); RP.render(); };
    const levelInput = h('input.input', { id: 'lvl', type: 'number', min: '1', max: '100', value: String(l.level || 1), style: 'width:110px' });
    const note = h('textarea.input', { id: 'note' }, l.note || ''), msg = h('input.input', { id: 'msg', type: 'text', maxlength: '140', value: l.message || '', placeholder: t('e.g. Try two levels this week') });
    const recent = l.history.slice().reverse().slice(0, 10);
    const sub = [LANG[l.lang || 'en'], l.classId ? t('Class') + ' ' + l.classId : null, p ? t('Level {n}', { n: l.level }) + ' · ' + t('World {n}', { n: E.worldOf(l.level) }) + ' · ' + t(E.bandOf(l.level)) + ' · ' + t('baseline {n} on {date}', { n: p.level, date: new Date(p.t).toLocaleDateString() }) : null, l.demo ? t('sample') : null].filter(Boolean).join(' · ');
    RP.page(teacherTop(), h('div.stack.stack-l',
      h('a.btn.ghost', { href: '#/teacher', style: 'align-self:flex-start' }, RP.icon('back'), t('Class overview')),
      h('div.row.between', h('div.row', h('span.avatar', l.name.charAt(0).toUpperCase()), h('div', h('h1', { style: 'font-size:1.8rem' }, l.name), h('span.muted', sub))), pillFor(st)),
      !p ? h('div.card', h('p', t('This learner has not finished the baseline check-in yet.'))) : [
        h('div.grid4', h('div.card.flat', RP.stat((s.change > 0 ? '+' : '') + s.change, t('levels since baseline'))), h('div.card.flat', RP.stat(s.wpm, t('words a minute') + (p.wpm ? ' (' + t('was {n}', { n: p.wpm }) + ')' : ''))),
          h('div.card.flat', RP.stat(s.compPct, t('understanding') + ' (' + t('was {n}', { n: p.compPct + '%' }) + ')', '%')), h('div.card.flat', RP.stat(s.wordsMastered + ' / ' + s.wordsMet, t('words mastered / met')))),
        h('div.cols',
          h('section.card.main.stack', h('h2', t('Level over time')), chart(l)),
          h('section.card.side.stack', h('h2', t('Skills at baseline')), h('div.list', [['Vocabulary', 'vocab'], ['Reading fluency', 'speed'], ['Understanding', 'comp']].map((k) =>
            h('div.row.between', h('span', t(k[0])), h('span', h('b', t('Level {n}', { n: p[k[1]] })), p.focus === k[1] ? h('span.pill.warn', { style: 'margin-left:8px' }, t('Focus')) : null)))),
            h('p.muted.small', t('The focus skill is the weakest at baseline. The learner sees a tip for it on their home screen.')))),
        h('section.stack', h('h2', t('Recent activity')), recent.length ? h('div.tablebox', h('table', h('thead', h('tr', h('th', { scope: 'col' }, t('Date')), h('th.num', { scope: 'col' }, t('Level')), h('th', { scope: 'col' }, t('Text')), h('th.num', { scope: 'col' }, t('Words')), h('th.num', { scope: 'col' }, t('Understanding')), h('th.num', { scope: 'col' }, t('WPM')), h('th', { scope: 'col' }, t('Result')))),
          h('tbody', recent.map((x) => h('tr', h('td', new Date(x.t).toLocaleDateString()), h('td.num', String(x.level)),
            h('td', x.kind === 'baseline' ? (x.override ? t('Level set by teacher') : t('Baseline check-in')) : x.passage + ' · ' + (x.read ? t('read {n}', { n: x.read }) : t('World check'))), h('td.num', x.vocabPct == null ? '–' : x.vocabPct + '%'), h('td.num', x.compPct == null ? '–' : x.compPct + '%'),
            h('td.num', x.wpm ? x.wpm + (x.plausible === false ? ' (' + t('skimmed') + ')' : '') : '–'), h('td', x.kind === 'baseline' ? t('Placed at {n}', { n: x.level }) : x.passed ? RP.stars(x.stars) : h('span.pill.warn', t('Retry')))))))) : h('p.muted', t('No activity yet.')))],
      h('div.cols',
        h('section.card.main.stack', h('h2', t('Teacher actions')),
          h('div.row', { style: 'align-items:flex-end' }, h('div.field', h('label', { for: 'lvl' }, t('Set level (1–100)')), levelInput),
            h('button.btn', { type: 'button', disabled: !p, onclick: () => { const v = E.clamp(parseInt(levelInput.value, 10) || 1, 1, 100); l.level = v; l.completed = false; l.skipReady = false; l.streak3 = 0; l.history.push({ t: now(), kind: 'baseline', level: v, override: true }); save(t('Level set to {n}', { n: v })); } }, t('Override level')),
            h('button.btn', { type: 'button', onclick: () => { l.retest = true; save(t('Re-test assigned. The learner will do a new check-in next.')); } }, t('Assign re-test'))),
          h('div.row', { style: 'align-items:flex-end' }, h('div.field.grow', h('label', { for: 'msg' }, t('Message shown on the learner’s home screen')), msg),
            h('button.btn', { type: 'button', onclick: () => { l.message = msg.value.trim(); save(t('Message saved')); } }, t('Send'))),
          h('div', h('button.btn.ghost', { type: 'button', style: 'color:var(--warn)', onclick: () => RP.confirm(t('Delete {name} and all their progress from this device?', { name: l.name }), () => { store.remove(l.id); RP.go('#/teacher'); }) }, t('Delete learner')))),
        h('section.card.side.stack', h('h2', t('Private notes')), h('div.field', h('label', { for: 'note' }, t('Only visible here')), note),
          h('button.btn', { type: 'button', onclick: () => { l.note = note.value; save(t('Note saved')); } }, t('Save note'))))), false);
  }
})();
