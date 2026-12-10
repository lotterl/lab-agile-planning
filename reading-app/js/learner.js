/* Learner screens: welcome, baseline check-in, results, home (level map), my words. */
(function () {
  'use strict';
  const RP = window.RP, E = RP.engine, h = RP.h, store = RP.store;
  const now = () => Date.now();
  const SKILL = { vocab: 'Vocabulary', speed: 'Reading fluency', comp: 'Understanding' };

  function learnerTop(l, extra) {
    return RP.top([extra, RP.textControls(l), h('a.btn.small', { href: '#/welcome', title: 'Switch learner' }, h('span.avatar', { style: 'width:28px;height:28px;font-size:.8rem' }, l.name.charAt(0).toUpperCase()), h('span.hide-s', l.name))], '#/home');
  }
  function requireLearner() {
    const l = store.current(); if (!l) { RP.go('#/welcome'); return null; }
    RP.applyPrefs(l); return l;
  }

  /* ---------- Welcome ---------- */
  RP.routes.welcome = function () {
    RP.applyPrefs(null);
    const learners = store.learners().filter((l) => !l.demo).sort((a, b) => b.lastActive - a.lastActive);
    const input = h('input.input', { id: 'name', type: 'text', maxlength: '40', autocomplete: 'off', placeholder: 'First name and surname initial' });
    const start = (e) => {
      e.preventDefault(); const name = input.value.trim(); if (!name) { input.focus(); return; }
      const l = store.put(E.newLearner(name, now())); store.data.current = l.id; store.save(); RP.go('#/baseline');
    };
    const pick = (l) => { store.data.current = l.id; store.save(); RP.go(l.placement && !l.retest ? '#/home' : '#/baseline'); };
    RP.page(RP.top([h('a.btn.small', { href: '#/teacher' }, 'Teacher dashboard')]), h('div.stack.stack-l',
      h('div.stack.stack-s', h('span.eyebrow', 'Reading programme · Levels 1–100'), h('h1', 'Climb to the summit, one page at a time.'),
        h('p.muted', { style: 'font-size:1.1rem;max-width:40em' }, 'A short check-in finds your reading level. Then every level builds three things: the words you know, how smoothly you read, and how well you understand.')),
      h('div.cols',
        h('section.card.main.stack', h('h2', learners.length ? 'Who is reading today?' : 'No learners on this device yet'),
          learners.length ? h('div.stack.stack-s', learners.map((l) => h('button.person', { type: 'button', onclick: () => pick(l) },
            h('span.avatar', l.name.charAt(0).toUpperCase()), h('span.grow', h('b', l.name), h('span.muted.small', { style: 'display:block' }, l.placement ? 'Level ' + l.level + ' · ' + E.bandOf(l.level) + ' · ' + RP.ago(l.lastActive, now()) : 'Check-in not finished')),
            h('span.pill', l.placement ? 'Continue' : 'Start check-in')))) : h('p.muted', 'Add your name to begin.')),
        h('form.card.side.stack', { onsubmit: start }, h('h2', 'New learner'), h('div.field', h('label', { for: 'name' }, 'Your name'), input),
          h('button.btn.primary', { type: 'submit' }, 'Start my check-in'), h('p.muted.small', 'About 15 minutes. There are no marks; it only finds the right starting level.')))), false);
  };

  /* ---------- Baseline check-in ---------- */
  RP.routes.baseline = function () {
    const l = requireLearner(); if (!l) return;
    const B = RP.baseline, st = { vocab: E.vocabStart(B.vocab), reads: [], band: null };
    const steps = ['Words', 'Reading', 'Questions'];
    const frame = (stepIdx, pct, body) => RP.page(learnerTop(l), h('div.stack.stack-l',
      h('div.stack.stack-s', h('ol.steps', steps.map((s, i) => h('li' + (i < stepIdx ? '.done' : i === stepIdx ? '.now' : ''), s))), RP.bar(pct, 'Check-in progress')), body), true);

    function intro() {
      RP.page(learnerTop(l), h('div.card.stack.pop', h('span.eyebrow', l.retest ? 'New check-in' : 'Welcome, ' + l.name), h('h1', 'Let’s find your reading level'),
        h('p', { style: 'font-size:1.1rem' }, 'Three short parts, about 15 minutes. The questions get easier or harder as you go. That is how we find the level where you will learn the most.'),
        h('ol.stack.stack-s', { style: 'margin:0;padding-left:1.2em;font-size:1.05rem' }, h('li', h('b', 'Words'), ' – what a word means in a sentence'), h('li', h('b', 'Reading'), ' – read a short text at your normal speed'), h('li', h('b', 'Questions'), ' – show what you understood')),
        h('div.feedback.info', RP.icon('info'), h('span', 'If you do not know an answer, choose “I’m not sure”. Guessing can put you on a level that is too hard.')),
        h('div.row', h('button.btn.primary.big', { type: 'button', onclick: vocab }, 'Begin'))), true);
    }

    function vocab() {
      const item = E.vocabCurrent(st.vocab);
      if (!item) return startReading(E.bandIndex(E.vocabEstimate(st.vocab)));
      const n = st.vocab.asked.length;
      const idx = item.sentence.toLowerCase().indexOf(item.word.toLowerCase());
      const sentence = h('p.sentence', idx < 0 ? item.sentence : [item.sentence.slice(0, idx), h('b', item.sentence.slice(idx, idx + item.word.length)), item.sentence.slice(idx + item.word.length)]);
      const answer = (ok) => { E.vocabAnswer(st.vocab, ok); vocab(); };
      frame(0, (n / E.VOCAB_ITEMS) * 40, h('div.card.stack.pop', h('div.row.between', h('span.eyebrow', 'Word ' + (n + 1) + ' of ' + E.VOCAB_ITEMS), RP.listenBtn(item.sentence, 'Listen to the sentence')),
        sentence, h('p', { style: 'font-weight:600' }, 'What does “' + item.word + '” mean here?'),
        RP.choices({ options: E.shuffle(item.options), answer: item.options[0], onPick: (t, ok) => answer(ok) }),
        h('div', h('button.btn.ghost', { type: 'button', onclick: () => answer(false) }, 'I’m not sure'))));
    }

    function startReading(band) {
      st.band = band; const p = B.passages[band];
      frame(1, 40 + st.reads.length * 30, h('div.card.stack.pop', h('span.eyebrow', 'Reading ' + (st.reads.length + 1)), h('h1', 'Read at your normal speed'),
        h('p', { style: 'font-size:1.1rem' }, 'Read the text silently, the way you usually read. Do not rush: afterwards there are four questions about it, and you may look back at the text.'),
        h('div.row', h('button.btn.primary.big', { type: 'button', onclick: () => reading(p) }, 'Show the text'))));
    }
    function reading(p) {
      const t0 = now();
      frame(1, 45 + st.reads.length * 30, h('div.card.stack', h('h2', { style: 'font-size:1.5rem' }, p.title), h('div.reading', p.paragraphs.map((x) => h('p', x))),
        h('div.row', h('button.btn.primary.big', { type: 'button', onclick: () => questions(p, (E.countWords(p.paragraphs) / Math.max(1, now() - t0)) * 60000, 0, 0) }, 'I’ve finished reading'))));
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
        h('section.card.side.stack.pop', { style: 'flex-basis:360px' }, h('span.eyebrow', 'Question ' + (qi + 1) + ' of ' + p.questions.length), h('p', { style: 'font-size:1.15rem;font-weight:600' }, q.q),
          RP.choices({ options: E.shuffle(q.options), answer: q.options[0], one: true, onPick: (t, ok) => next(ok) }),
          h('div', h('button.btn.ghost', { type: 'button', onclick: () => next(false) }, 'I’m not sure')))));
      document.querySelector('.wrap').classList.remove('narrow');
    }
    function finish() {
      const vocabLevel = E.vocabEstimate(st.vocab), comp = E.compEstimate(st.reads);
      const sp = E.speedEstimate(st.reads, Math.min(vocabLevel, comp)), place = E.place(vocabLevel, sp.level, comp);
      const total = st.reads.reduce((t, r) => t + r.score, 0);
      E.applyPlacement(l, { level: place.level, focus: place.focus, vocab: vocabLevel, speed: sp.level, comp: comp, wpm: sp.wpm, compPct: E.pct(total, st.reads.length * 4) }, now());
      store.put(l); RP.go('#/result');
    }
    intro();
  };

  /* ---------- Result ---------- */
  RP.routes.result = function () {
    const l = requireLearner(); if (!l) return; const p = l.placement; if (!p) return RP.go('#/baseline');
    const tile = (key, level, detail) => h('div.card.flat.stack.stack-s' + (p.focus === key ? '.focus' : ''), h('span.eyebrow', SKILL[key]), h('b', { style: 'font-size:1.7rem' }, 'Level ' + level), h('span.muted.small', detail),
      p.focus === key && h('span.pill', 'Your focus skill'));
    RP.page(learnerTop(l), h('div.stack.stack-l.pop',
      h('div.stack.stack-s', h('span.eyebrow', 'Check-in complete'), h('h1', 'You start at Level ' + p.level), h('p.muted', { style: 'font-size:1.1rem' }, 'World ' + E.worldOf(p.level) + ' of 10 · ' + E.bandOf(p.level) + ' reader. Your teacher can see this result.')),
      h('div.grid3', tile('vocab', p.vocab, 'Word meanings in sentences'), tile('speed', p.speed, p.wpm ? p.wpm + ' words per minute, with understanding' : 'We will measure this as you read'), tile('comp', p.comp, p.compPct + '% of questions correct')),
      h('div.card.stack', h('h2', 'How your level works'), h('ul.stack.stack-s', { style: 'margin:0;padding-left:1.2em' },
        h('li', 'Your starting level sits between your three skills, a little on the safe side, so the first texts feel comfortable.'),
        h('li', 'Each level has new words, one text to read, and questions about it. Pass and the next level opens.'),
        h('li', 'You read each text three times over a few levels. Reading it again is how reading gets smooth.'),
        h('li', 'Too easy? Earn three stars twice in a row and you can jump ahead.'))),
      h('div.row', h('a.btn.primary.big', { href: '#/home' }, 'Go to my level map'))), true);
  };

  /* ---------- Home: level map ---------- */
  RP.routes.home = function () {
    const l = requireLearner(); if (!l) return;
    if (!l.placement || l.retest) return RP.go('#/baseline');
    const t = now(), s = E.stats(l, t), plan = E.planLevel(l.level), world = RP.worlds[plan.world - 1], first = (plan.world - 1) * 10 + 1;
    const best = {}; l.history.forEach((x) => { if (x.passed) best[x.level] = Math.max(best[x.level] || 0, x.stars); });
    const nodes = []; for (let n = first; n < first + 10; n++) {
      const done = n < l.level || l.completed, cur = n === l.level && !l.completed, check = n === first + 9;
      nodes.push(h('div.node' + (done ? '.done' : cur ? '.now' : '') + (check ? '.check' : ''), { 'aria-label': 'Level ' + n + (done ? ', passed' : cur ? ', current' : ', locked') },
        h('span.dot', String(n)), done ? (best[n] ? RP.stars(best[n]) : h('span', 'Placed past')) : h('span', check ? 'World check' : cur ? 'You are here' : 'Locked')));
    }
    const session = E.buildSession(l, l.level, t);
    const readLabel = ['World check', 'First read', 'Second read', 'Third read'][session ? session.read : 0];
    const today = l.completed ? h('section.card.focus.stack', h('h2', 'You reached the summit!'), h('p', 'All 100 levels complete. Keep your words fresh in My words.'))
      : h('section.card.focus.stack', h('div.row.between', h('span.eyebrow', 'Today · Level ' + l.level), h('span.pill.sun', readLabel)),
        h('h2', { style: 'font-size:1.4rem' }, session.passage.title),
        h('ol.stack.stack-s', { style: 'margin:0;padding-left:1.2em' }, session.review.length ? h('li', 'Warm-up: ' + session.review.length + ' words to remember') : null,
          h('li', session.teach.length ? 'Meet 5 new words' : 'Practise this text’s words'), h('li', 'Read (' + session.wordCount + ' words · goal ' + session.targetWpm + ' a minute)'), h('li', 'Answer ' + session.questions.length + ' questions')),
        h('a.btn.primary.big', { href: '#/play' }, (l.attempts[l.level] ? 'Try' : 'Start') + ' Level ' + l.level), h('span.muted.small', 'About 12 minutes'));
    const skip = l.skipReady && h('section.card.stack', { style: 'border:2px solid var(--sun)' }, h('h2', 'Ready to jump ahead?'), h('p', 'Three stars twice in a row. Take the World ' + plan.world + ' check now. Pass it and you move straight to World ' + Math.min(10, plan.world + 1) + '.'),
      h('div.row', h('button.btn', { type: 'button', onclick: () => { E.acceptSkip(l); store.put(l); RP.go('#/play'); } }, 'Take the world check'), h('button.btn.ghost', { type: 'button', onclick: () => { l.skipReady = false; l.streak3 = 0; store.put(l); RP.render(); } }, 'Not now')));
    RP.page(learnerTop(l, h('a.btn.small', { href: '#/words' }, 'My words', s.wordsDue ? h('span.pill.sun', String(s.wordsDue)) : null)), h('div.cols',
      h('div.main.stack',
        h('section.card.stack', h('div.row.between', h('div', h('span.eyebrow', 'World ' + plan.world + ' of 10 · Levels ' + first + '–' + (first + 9)), h('h1', { style: 'font-size:1.8rem' }, world ? world.name : 'World ' + plan.world)), h('span.pill.plain', world ? world.topic : '')),
          h('div.map', nodes), h('div.stack.stack-s', h('div.worlds', { role: 'img', 'aria-label': 'World ' + plan.world + ' of 10' }, RP.worlds.map((w, i) => h('span' + (i + 1 < plan.world || l.completed ? '.done' : i + 1 === plan.world ? '.now' : '')))),
            h('div.row.between.muted.small', h('span', 'Level 1'), h('span', E.bandOf(l.level) + ' reader'), h('span', 'Level 100')))),
        h('section.card.stack', h('h2', 'My progress'), h('div.grid4', RP.stat(s.wpm, 'words a minute'), RP.stat(s.compPct == null ? null : s.compPct + '%', 'understanding'), RP.stat(s.wordsMastered, 'words mastered'), RP.stat((s.change > 0 ? '+' : '') + s.change, 'levels since check-in')))),
      h('aside.side.stack', today, skip,
        l.message ? h('section.card.flat.stack.stack-s', h('span.eyebrow', 'From your teacher'), h('p', l.message)) : null,
        h('section.card.flat.stack.stack-s', h('span.eyebrow', 'Your focus skill'), h('b', SKILL[l.placement.focus]), h('p.muted.small', l.placement.focus === 'speed' ? 'Read each text again when you can. Smooth reading comes from re-reading, not rushing.' : l.placement.focus === 'comp' ? 'Before you answer, find the sentence in the text that proves it.' : 'Visit My words often. Remembering a word again and again makes it stick.')))));
  };

  /* ---------- My words (spaced review) ---------- */
  RP.routes.words = function () {
    const l = requireLearner(); if (!l) return;
    const t = now(), idx = E.wordIndex(), keys = Object.keys(l.words).filter((k) => idx[k]);
    const due = E.dueWords(l, t, [], 12);
    const BOX = ['', 'Just met', 'Learning', 'Getting stronger', 'Mastered', 'Mastered'];
    function review(queue, right) {
      if (!queue.length) { store.put(l); RP.toast(right + ' remembered. Well done!'); return RP.routes.words(); }
      const item = queue[0], wd = idx[item].w;
      const card = h('div.card.stack.pop', h('span.eyebrow', 'Review · ' + queue.length + ' to go'), h('p.sentence', 'What does ', h('b', wd.word), ' mean?'));
      const fb = h('div');
      const box = RP.choices({ options: E.shuffle([wd.def].concat(wd.distractors)), answer: wd.def, onPick: (text, ok, btn, btns) => {
        btns.forEach((b) => { b.disabled = true; if (b.lastChild.textContent === wd.def) b.classList.add('right'); }); if (!ok) btn.classList.add('wrong');
        E.reviewWord(l, item, ok, now());
        fb.replaceChildren(h('div.feedback.' + (ok ? 'good' : 'try'), RP.icon(ok ? 'check' : 'look'), h('span', h('b', wd.word + ': '), wd.def + '. ', h('i', wd.context))),
          h('div.row', { style: 'margin-top:16px' }, h('button.btn.primary', { type: 'button', onclick: () => review(queue.slice(1), right + (ok ? 1 : 0)) }, 'Next')));
        fb.querySelector('button').focus();
      } });
      card.append(box, fb); RP.page(learnerTop(l), card, true);
    }
    const groups = [1, 2, 3, 4].map((b) => ({ label: BOX[b], words: keys.filter((k) => (b === 4 ? l.words[k].box >= 4 : l.words[k].box === b)) }));
    RP.page(learnerTop(l, h('a.btn.small', { href: '#/home' }, RP.icon('back'), 'Level map')), h('div.stack.stack-l',
      h('div.stack.stack-s', h('h1', 'My words'), h('p.muted', 'Words come back for review just before you would forget them. Each time you remember one, it waits longer before returning.')),
      h('section.card.focus.row.between', h('div', h('b', { style: 'font-size:1.3rem' }, due.length ? due.length + ' words ready to review' : 'Nothing to review right now'), h('p.muted.small', due.length ? 'A two-minute review keeps them strong.' : 'New words appear here as you finish levels.')),
        due.length ? h('button.btn.primary', { type: 'button', onclick: () => review(due, 0) }, 'Review now') : null),
      h('div.grid3', groups.map((g) => h('section.card.flat.stack.stack-s', h('div.row.between', h('h2', g.label), h('span.pill.plain', String(g.words.length))),
        g.words.length ? h('div.row', { style: 'gap:6px' }, g.words.sort().map((k) => h('span.pill.plain', { title: idx[k].w.def }, k))) : h('span.muted.small', 'None yet'))))), false);
  };
})();
