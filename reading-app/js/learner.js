/* Learner screens: welcome, baseline check-in, results, home (level map), my words. */
(function () {
  'use strict';
  const RP = window.RP, E = RP.engine, h = RP.h, store = RP.store, t = RP.t;
  const now = () => Date.now();
  const SKILL = { vocab: 'Vocabulary', speed: 'Reading fluency', comp: 'Understanding' };
  const LANG = { en: 'English', af: 'Afrikaans' };

  RP.learnerTop = function (l, extra) {
    const s = RP.lms.session;
    const who = h('span.avatar', { style: 'width:28px;height:28px;font-size:.8rem' }, l.name.charAt(0).toUpperCase());
    const exit = s ? (s.returnUrl ? h('a.btn.small', { href: s.returnUrl }, who, h('span.hide-s', t('Back to LMS'))) : h('span.btn.small', { style: 'cursor:default' }, who, h('span.hide-s', l.name)))
      : h('a.btn.small', { href: '#/welcome', title: t('Switch learner') }, who, h('span.hide-s', l.name));
    return RP.top([extra, RP.textControls(l), exit], '#/home');
  };
  RP.requireLearner = function () {
    const l = store.current(); if (!l) { RP.go('#/welcome'); return null; }
    RP.useLang(l.lang || 'en'); RP.applyPrefs(l); return l;
  };
  const learnerTop = RP.learnerTop, requireLearner = RP.requireLearner;

  /* ---------- Welcome ---------- */
  RP.routes.welcome = function () {
    if (RP.lms.session && store.current()) { const c = store.current(); return RP.go(c.placement && !c.retest ? '#/home' : '#/baseline'); }
    RP.useLang(store.data.uiLang || 'en'); RP.applyPrefs(null); RP.setWorldTheme(null);
    const learners = store.learners().filter((l) => !l.demo).sort((a, b) => b.lastActive - a.lastActive);
    const input = h('input.input', { id: 'name', type: 'text', maxlength: '40', autocomplete: 'off', placeholder: t('First name and surname initial') });
    let lang = RP.uiLang;
    const radios = h('div.seg', { role: 'radiogroup', 'aria-label': t('I read in') }, ['en', 'af'].map((code) => h('button.btn.small' + (code === lang ? '.on' : ''), { type: 'button', role: 'radio', 'aria-checked': String(code === lang),
      onclick: (e) => { lang = code; radios.querySelectorAll('button').forEach((b) => { b.classList.toggle('on', b === e.currentTarget); b.setAttribute('aria-checked', String(b === e.currentTarget)); }); } }, LANG[code])));
    const start = (e) => {
      e.preventDefault(); const name = input.value.trim(); if (!name) { input.focus(); return; }
      const l = store.put(E.newLearner(name, now(), lang)); store.data.current = l.id; store.save(); RP.go('#/baseline');
    };
    const pick = (l) => { store.data.current = l.id; store.save(); RP.go(l.placement && !l.retest ? '#/home' : '#/baseline'); };
    const hero = h('section.hero', RP.scene(5, true), h('div.hero-text', h('span.eyebrow', t('Reading programme · Levels 1–100')),
      RP.kinetic(t('Climb to the summit, one page at a time.'), 'rise', 'h1'),
      h('p', t('A short check-in finds your reading level. Then every level builds three things: the words you know, how smoothly you read, and how well you understand.'))));
    const three = h('div.grid3', [['words', 'Words', 'Meet new words, then use them.'], ['read', 'Read', 'Read real stories and facts, three times each.'], ['think', 'Understand', 'Prove your answers from the text.']].map((x, i) =>
      h('div.card.flat.row.rise', { style: '--i:' + i }, RP.doodle(x[0], 52), h('div.grow', h('b', t(x[1])), h('p.muted.small', t(x[2]))))));
    RP.page(RP.top([RP.langToggle(), RP.lms.lmsOnly ? null : h('a.btn.small', { href: '#/teacher' }, t('Teacher dashboard'))]), h('div.stack.stack-l', hero, three,
      h('div.cols',
        h('section.card.main.stack', h('h2', learners.length ? t('Who is reading today?') : t('No learners on this device yet')),
          learners.length ? h('div.stack.stack-s', learners.map((l) => h('button.person', { type: 'button', onclick: () => pick(l) },
            h('span.avatar', l.name.charAt(0).toUpperCase()), h('span.grow', h('b', l.name), h('span.muted.small', { style: 'display:block' }, LANG[l.lang || 'en'] + ' · ' + (l.placement ? t('Level {n}', { n: l.level }) + ' · ' + RP.ago(l.lastActive, now()) : t('Check-in not finished')))),
            h('span.pill', l.placement ? t('Continue') : t('Start check-in'))))) : h('p.muted', t('Add your name to begin.'))),
        h('form.card.side.stack', { onsubmit: start }, h('h2', t('New learner')), h('div.field', h('label', { for: 'name' }, t('Your name')), input),
          h('div.field', h('label', t('I read in')), radios),
          h('button.btn.primary', { type: 'submit' }, t('Start my check-in')), h('p.muted.small', t('About 15 minutes. There are no marks; it only finds the right starting level.'))))), false);
  };

  /* ---------- Baseline check-in ---------- */
  RP.routes.baseline = function () {
    const l = requireLearner(); if (!l) return;
    RP.setWorldTheme(null);
    const B = RP.baseline, st = { vocab: E.vocabStart(B.vocab), reads: [], band: null };
    const steps = [['words', 'Words'], ['read', 'Reading'], ['think', 'Questions']];
    const frame = (stepIdx, pct, body) => RP.page(learnerTop(l), h('div.stack.stack-l',
      h('div.stack.stack-s', h('ol.steps', steps.map((s, i) => h('li' + (i < stepIdx ? '.done' : i === stepIdx ? '.now' : ''), t(s[1])))), RP.bar(pct, t('Check-in progress'))), body), true);

    function intro() {
      RP.page(learnerTop(l), h('div.card.stack.pop', h('div.row.between', h('span.eyebrow', l.retest ? t('New check-in') : t('Welcome, {name}', { name: l.name })), RP.doodle('compass', 56)),
        RP.kinetic(t('Let’s find your reading level'), 'rise', 'h1'),
        h('p', { style: 'font-size:1.1rem' }, t('Three short parts, about 15 minutes. The questions get easier or harder as you go. That is how we find the level where you will learn the most.')),
        h('div.stack.stack-s', steps.map((s, i) => h('div.row.rise', { style: '--i:' + i }, RP.doodle(s[0], 40), h('span', h('b', t(s[1])), ' – ', t(['what a word means in a sentence', 'read a short text at your normal speed', 'show what you understood'][i]))))),
        h('div.feedback.info', RP.icon('info'), h('span', t('If you do not know an answer, choose “I’m not sure”. Guessing can put you on a level that is too hard.'))),
        h('div.row', h('button.btn.primary.big', { type: 'button', onclick: vocab }, t('Begin')))), true);
    }

    function vocab() {
      const item = E.vocabCurrent(st.vocab);
      if (!item) return startReading(E.bandIndex(E.vocabEstimate(st.vocab)));
      const n = st.vocab.asked.length;
      const idx = item.sentence.toLowerCase().indexOf(item.word.toLowerCase());
      const sentence = h('p.sentence', idx < 0 ? item.sentence : [item.sentence.slice(0, idx), h('b', item.sentence.slice(idx, idx + item.word.length)), item.sentence.slice(idx + item.word.length)]);
      const answer = (ok) => { E.vocabAnswer(st.vocab, ok); vocab(); };
      frame(0, (n / E.VOCAB_ITEMS) * 40, h('div.card.stack.pop', h('div.row.between', h('span.eyebrow', t('Word {a} of {b}', { a: n + 1, b: E.VOCAB_ITEMS })), RP.listenBtn(item.sentence, t('Listen to the sentence'))),
        sentence, h('p', { style: 'font-weight:600' }, t('What does “{word}” mean here?', { word: item.word })),
        RP.choices({ options: E.shuffle(item.options), answer: item.options[0], onPick: (x, ok) => answer(ok) }),
        h('div', h('button.btn.ghost', { type: 'button', onclick: () => answer(false) }, t('I’m not sure')))));
    }

    function startReading(band) {
      st.band = band; const p = B.passages[band];
      frame(1, 40 + st.reads.length * 30, h('div.card.stack.pop', h('div.row.between', h('span.eyebrow', t('Reading {n}', { n: st.reads.length + 1 })), RP.doodle('read', 56)), h('h1', t('Read at your normal speed')),
        h('p', { style: 'font-size:1.1rem' }, t('Read the text silently, the way you usually read. Do not rush: afterwards there are four questions about it, and you may look back at the text.')),
        h('div.row', h('button.btn.primary.big', { type: 'button', onclick: () => reading(p) }, t('Show the text')))));
    }
    function reading(p) {
      const t0 = now();
      frame(1, 45 + st.reads.length * 30, h('div.card.stack', h('h2', { style: 'font-size:1.5rem' }, p.title), h('div.reading', p.paragraphs.map((x) => h('p', x))),
        h('div.row', h('button.btn.primary.big', { type: 'button', onclick: () => questions(p, (E.countWords(p.paragraphs) / Math.max(1, now() - t0)) * 60000, 0, 0) }, t('I’ve finished reading')))));
    }
    function questions(p, wpm, qi, score) {
      if (qi >= p.questions.length) {
        st.reads.push({ band: st.band, score: score, wpm: wpm });
        const next = E.nextBand(st.band, score, st.reads.length);
        return next == null ? finish() : startReading(next);
      }
      const q = p.questions[qi];
      const next = (ok) => questions(p, wpm, qi + 1, score + (ok ? 1 : 0));
      frame(2, 55 + st.reads.length * 30 + qi * 5, h('div.cols',
        h('section.card.main.stack', h('h2', p.title), h('div.reading', p.paragraphs.map((x) => h('p', x)))),
        h('section.card.side.stack.pop', { style: 'flex-basis:360px' }, h('span.eyebrow', t('Question {a} of {b}', { a: qi + 1, b: p.questions.length })), h('p', { style: 'font-size:1.15rem;font-weight:600' }, q.q),
          RP.choices({ options: E.shuffle(q.options), answer: q.options[0], one: true, onPick: (x, ok) => next(ok) }),
          h('div', h('button.btn.ghost', { type: 'button', onclick: () => next(false) }, t('I’m not sure'))))));
      document.querySelector('.wrap').classList.remove('narrow');
    }
    function finish() {
      const vocabLevel = E.vocabEstimate(st.vocab), comp = E.compEstimate(st.reads);
      const sp = E.speedEstimate(st.reads, Math.min(vocabLevel, comp)), place = E.place(vocabLevel, sp.level, comp);
      const total = st.reads.reduce((n, r) => n + r.score, 0);
      const p = { level: place.level, focus: place.focus, vocab: vocabLevel, speed: sp.level, comp: comp, wpm: sp.wpm, compPct: E.pct(total, st.reads.length * 4) };
      E.applyPlacement(l, p, now()); store.put(l); RP.lms.report('baseline_completed', l, p); RP.go('#/result');
    }
    intro();
  };

  /* ---------- Result ---------- */
  RP.routes.result = function () {
    const l = requireLearner(); if (!l) return; const p = l.placement; if (!p) return RP.go('#/baseline');
    RP.setWorldTheme(E.worldOf(p.level));
    const tile = (key, icon, level, detail, i) => h('div.card.flat.stack.stack-s.rise' + (p.focus === key ? '.focus' : ''), { style: '--i:' + i }, h('div.row.between', h('span.eyebrow', t(SKILL[key])), RP.doodle(icon, 40)),
      h('b', { style: 'font-size:1.7rem' }, t('Level {n}', { n: level })), h('span.muted.small', detail), p.focus === key && h('span.pill', t('Your focus skill')));
    const marker = h('div.scale', { role: 'img', 'aria-label': t('Level {n} of 100', { n: p.level }) }, h('i', { style: 'left:' + p.level + '%' }, h('b', String(p.level))), E.BANDS.map((b) => h('span', t(b))));
    RP.page(learnerTop(l), h('div.stack.stack-l',
      h('section.hero.small', RP.scene(E.worldOf(p.level)), h('div.hero-text', h('span.eyebrow', t('Check-in complete')), RP.kinetic(t('You start at Level {n}', { n: p.level }), 'pop', 'h1'),
        h('p', t('World {w} of 10 · {band} reader. Your teacher can see this result.', { w: E.worldOf(p.level), band: t(E.bandOf(p.level)) })))),
      marker,
      h('div.grid3', tile('vocab', 'words', p.vocab, t('Word meanings in sentences'), 0), tile('speed', 'read', p.speed, p.wpm ? t('{n} words per minute, with understanding', { n: p.wpm }) : t('We will measure this as you read'), 1), tile('comp', 'think', p.comp, t('{n}% of questions correct', { n: p.compPct }), 2)),
      h('div.card.stack', h('h2', t('How your level works')), h('ul.stack.stack-s', { style: 'margin:0;padding-left:1.2em' },
        h('li', t('Your starting level sits between your three skills, a little on the safe side, so the first texts feel comfortable.')),
        h('li', t('Each level has new words, one text to read, and questions about it. Pass and the next level opens.')),
        h('li', t('You read each text three times over a few levels. Reading it again is how reading gets smooth.')),
        h('li', t('Too easy? Earn three stars twice in a row and you can jump ahead.')))),
      h('div.row', h('a.btn.primary.big', { href: '#/home' }, t('Go to my level map')))), true);
    RP.confetti();
  };

  /* ---------- Home: level map ---------- */
  RP.routes.home = function () {
    const l = requireLearner(); if (!l) return;
    if (!l.placement || l.retest) return RP.go('#/baseline');
    const ts = now(), s = E.stats(l, ts), plan = E.planLevel(l.level), world = RP.worlds[plan.world - 1], first = (plan.world - 1) * 10 + 1;
    RP.setWorldTheme(plan.world);
    const best = {}; l.history.forEach((x) => { if (x.passed) best[x.level] = Math.max(best[x.level] || 0, x.stars); });
    const nodes = []; for (let n = first; n < first + 10; n++) {
      const done = n < l.level || l.completed, cur = n === l.level && !l.completed, check = n === first + 9;
      nodes.push(h('div.node' + (done ? '.done' : cur ? '.now' : '') + (check ? '.check' : ''), { style: '--i:' + (n - first), 'aria-label': t('Level {n}', { n: n }) + ', ' + (done ? t('passed') : cur ? t('current') : t('locked')) },
        h('span.dot', check && !done ? RP.doodle('flag', 30) : String(n)), done ? (best[n] ? RP.stars(best[n]) : h('span', t('Placed past'))) : h('span', check ? t('World check') : cur ? t('You are here') : t('Locked'))));
    }
    const session = E.buildSession(l, l.level, ts);
    const readLabel = ['World check', 'First read', 'Second read', 'Third read'][session ? session.read : 0];
    const today = l.completed ? h('section.card.focus.stack', RP.doodle('flag', 64), h('h2', t('You reached the summit!')), h('p', t('All 100 levels complete. Keep your words fresh in My words.')))
      : h('section.card.focus.stack', h('div.row.between', h('span.eyebrow', t('Today · Level {n}', { n: l.level })), h('span.pill.sun', t(readLabel))),
        h('div.row', RP.doodle(session.passage.doodle || 'book', 64), h('h2.grow', { style: 'font-size:1.4rem' }, session.passage.title)),
        h('ol.plan', session.review.length ? h('li', RP.doodle('heart', 30), t('Warm-up: {n} words to remember', { n: session.review.length })) : null,
          h('li', RP.doodle('words', 30), session.teach.length ? t('Meet 5 new words') : t('Practise this text’s words')), h('li', RP.doodle('read', 30), t('Read {n} words · goal {g} a minute', { n: session.wordCount, g: session.targetWpm })), h('li', RP.doodle('think', 30), t('Answer {n} questions', { n: session.questions.length }))),
        h('a.btn.primary.big', { href: '#/play' }, t(l.attempts[l.level] ? 'Try Level {n}' : 'Start Level {n}', { n: l.level })), h('span.muted.small', t('About 12 minutes')));
    const skip = l.skipReady && h('section.card.stack.sunny', h('div.row', RP.doodle('rocket', 48), h('h2.grow', t('Ready to jump ahead?'))), h('p', t('Three stars twice in a row. Take the World {w} check now. Pass it and you move straight to World {n}.', { w: plan.world, n: Math.min(10, plan.world + 1) })),
      h('div.row', h('button.btn', { type: 'button', onclick: () => { E.acceptSkip(l); store.put(l); RP.go('#/play'); } }, t('Take the world check')), h('button.btn.ghost', { type: 'button', onclick: () => { l.skipReady = false; l.streak3 = 0; store.put(l); RP.render(); } }, t('Not now'))));
    const tip = { speed: 'Read each text again when you can. Smooth reading comes from re-reading, not rushing.', comp: 'Before you answer, find the sentence in the text that proves it.', vocab: 'Visit My words often. Remembering a word again and again makes it stick.' };
    RP.page(learnerTop(l, h('a.btn.small', { href: '#/words' }, t('My words'), s.wordsDue ? h('span.pill.sun', String(s.wordsDue)) : null)), h('div.cols',
      h('div.main.stack',
        h('section.card.stack.worldcard', h('div.banner', RP.scene(plan.world), h('div.banner-text', h('span.eyebrow', t('World {w} of 10 · Levels {a}–{b}', { w: plan.world, a: first, b: first + 9 })),
          RP.kinetic(world ? world.name : t('World {n}', { n: plan.world }), 'rise', 'h1'), h('span.pill.plain', world ? world.topic : ''))),
          h('div.map', nodes), h('div.stack.stack-s', h('div.worlds', { role: 'img', 'aria-label': t('World {w} of 10', { w: plan.world }) }, RP.worlds.map((w, i) => h('span' + (i + 1 < plan.world || l.completed ? '.done' : i + 1 === plan.world ? '.now' : '')))),
            h('div.row.between.muted.small', h('span', t('Level {n}', { n: 1 })), h('span', t('{band} reader', { band: t(E.bandOf(l.level)) })), h('span', t('Level {n}', { n: 100 }))))),
        h('section.card.stack', h('h2', t('My progress')), h('div.grid4', RP.stat(s.wpm, t('words a minute')), RP.stat(s.compPct, t('understanding'), '%'), RP.stat(s.wordsMastered, t('words mastered')), RP.stat((s.change > 0 ? '+' : '') + s.change, t('levels since check-in'))))),
      h('aside.side.stack', today, skip,
        l.message ? h('section.card.flat.stack.stack-s.note', h('span.eyebrow', t('From your teacher')), h('p.hand', l.message)) : null,
        h('section.card.flat.stack.stack-s', h('span.eyebrow', t('Your focus skill')), h('b', t(SKILL[l.placement.focus])), h('p.muted.small', t(tip[l.placement.focus]))))));
  };

  /* ---------- My words (spaced review) ---------- */
  RP.routes.words = function () {
    const l = requireLearner(); if (!l) return;
    const ts = now(), idx = E.wordIndex(), keys = Object.keys(l.words).filter((k) => idx[k]);
    const due = E.dueWords(l, ts, [], 12);
    const BOX = ['', 'Just met', 'Learning', 'Getting stronger', 'Mastered'];
    function review(queue, right) {
      if (!queue.length) { store.put(l); RP.lms.report('words_reviewed', l, { remembered: right }); RP.toast(t('{n} remembered. Well done!', { n: right })); return RP.routes.words(); }
      const item = queue[0], wd = idx[item].w;
      const card = h('div.card.stack.pop', h('span.eyebrow', t('Review · {n} to go', { n: queue.length })), h('p.sentence', t('What does this word mean?')), RP.kinetic(wd.word, 'pop', 'h2'));
      card.querySelector('h2').classList.add('bigword');
      const fb = h('div');
      const box = RP.choices({ options: E.shuffle([wd.def].concat(wd.distractors)), answer: wd.def, onPick: (text, ok, btn, btns) => {
        btns.forEach((b) => { b.disabled = true; if (b.lastChild.textContent === wd.def) b.classList.add('right'); }); if (!ok) btn.classList.add('wrong');
        E.reviewWord(l, item, ok, now());
        fb.replaceChildren(h('div.feedback.' + (ok ? 'good' : 'try'), RP.icon(ok ? 'check' : 'look'), h('span', h('b', wd.word + ': '), wd.def + '. ', h('i', wd.context))),
          h('div.row', { style: 'margin-top:16px' }, h('button.btn.primary', { type: 'button', onclick: () => review(queue.slice(1), right + (ok ? 1 : 0)) }, t('Next'))));
        fb.querySelector('button').focus();
      } });
      card.append(box, fb); RP.page(learnerTop(l), card, true);
    }
    const groups = [1, 2, 3, 4].map((b) => ({ label: BOX[b], words: keys.filter((k) => (b === 4 ? l.words[k].box >= 4 : l.words[k].box === b)) }));
    RP.page(learnerTop(l, h('a.btn.small', { href: '#/home' }, RP.icon('back'), t('Level map'))), h('div.stack.stack-l',
      h('div.row', RP.doodle('heart', 64), h('div.stack.stack-s.grow', RP.kinetic(t('My words'), 'rise', 'h1'), h('p.muted', t('Words come back for review just before you would forget them. Each time you remember one, it waits longer before returning.')))),
      h('section.card.focus.row.between', h('div', h('b', { style: 'font-size:1.3rem' }, due.length ? t('{n} words ready to review', { n: due.length }) : t('Nothing to review right now')), h('p.muted.small', due.length ? t('A two-minute review keeps them strong.') : t('New words appear here as you finish levels.'))),
        due.length ? h('button.btn.primary', { type: 'button', onclick: () => review(due, 0) }, t('Review now')) : null),
      h('div.grid3', groups.map((g, i) => h('section.card.flat.stack.stack-s.rise', { style: '--i:' + i }, h('div.row.between', h('h2', t(g.label)), h('span.pill.plain', String(g.words.length))),
        g.words.length ? h('div.row', { style: 'gap:6px' }, g.words.sort().map((k) => h('span.pill.plain', { title: idx[k].w.def }, k))) : h('span.muted.small', t('None yet')))))), false);
  };
})();
