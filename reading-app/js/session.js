/* One level = one session: warm-up review -> meet words -> practise words -> timed read -> questions -> summary. */
(function () {
  'use strict';
  const RP = window.RP, E = RP.engine, h = RP.h, store = RP.store, t = RP.t;
  const now = () => Date.now();
  const QTYPE = { literal: 'Find it in the text', inference: 'Read between the lines', vocab: 'Word meaning', sequence: 'Order and cause', main: 'Main idea', purpose: 'Author’s purpose' };
  const PURPOSE = [
    ['World check', 'Read this text once more, smoothly, then show what you have learned in this world.'],
    ['First read · get the gist', 'Read to find out what this text is about. Do not worry about every detail yet.'],
    ['Second read · read closely', 'You know this text. This time, look for why things happen and what the details tell you.'],
    ['Third read · think it through', 'Read smoothly, as if telling it to someone. Think about the writer’s main message.']
  ];
  const PHASE = { warm: ['heart', 'Warm-up'], teach: ['bulb', 'New words'], practice: ['words', 'Word practice'], read: ['read', 'Read'], ask: ['think', 'Understand'] };

  function markWord(sentence, word) {
    const stem = word.slice(0, Math.max(3, word.length - 2)).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const m = new RegExp(stem + '[\\wÀ-ſ’\']*', 'i').exec(sentence);
    if (!m) return [sentence];
    let a = m.index; while (a > 0 && /[\wÀ-ſ]/.test(sentence[a - 1])) a--; // include a prefix such as Afrikaans "ge-"
    return [sentence.slice(0, a), h('b', sentence.slice(a, m.index + m[0].length)), sentence.slice(m.index + m[0].length)];
  }
  function passageView(p, evidence) {
    return h('div.reading', p.paragraphs.map((para) => {
      const i = evidence ? para.indexOf(evidence) : -1;
      return h('p', i < 0 ? para : [para.slice(0, i), h('mark', evidence), para.slice(i + evidence.length)]);
    }));
  }
  // "on- (nie) + gelukkig" -> chips that slide together
  function partsView(parts) {
    const bits = parts.split('+').map((x) => x.trim()).filter(Boolean);
    return h('div.parts', { 'aria-label': t('Word parts') + ': ' + parts }, bits.map((b, i) => [i ? h('span.plus', { 'aria-hidden': 'true' }, '+') : null, h('span.part', { style: '--i:' + i }, b)]));
  }

  RP.routes.play = function () {
    const l = RP.requireLearner(); if (!l) return;
    if (!l.placement) return RP.go('#/baseline');
    if (l.completed) return RP.go('#/home');
    const S = E.buildSession(l, l.level, now());
    if (!S) { RP.toast(t('Content for this level is not available yet.')); return RP.go('#/home'); }
    RP.setWorldTheme(S.plan.world);
    const phases = [].concat(S.review.length ? ['warm'] : [], S.teach.length ? ['teach'] : [], ['practice', 'read', 'ask']);
    const score = { vocabCorrect: 0, vocabTotal: 0, compCorrect: 0, compTotal: 0, wpm: 0 };
    const wordOk = {};

    function frame(phase, pct, body, wide) {
      const pi = phases.indexOf(phase);
      const exit = h('button.btn.small', { type: 'button', onclick: () => RP.confirm(t('Leave this level? Your answers so far will not be saved.'), () => RP.go('#/home')) }, RP.icon('back'), h('span.hide-s', t('Level map')));
      RP.page(RP.top([h('span.pill', t('Level {n}', { n: S.level })), RP.textControls(l), exit], '#/home'), h('div.stack.stack-l',
        h('div.stack.stack-s', h('ol.steps', phases.map((s, i) => h('li' + (i < pi ? '.done' : i === pi ? '.now' : ''), t(PHASE[s][1])))), RP.bar(((pi + pct) / phases.length) * 100, t('Level progress'))), body), !wide);
    }

    /* --- Vocabulary items (used for warm-up and practice) --- */
    function runItems(phase, items, scored, done) {
      const queue = items.map((it) => ({ it: it, retry: false })); let i = 0; const total = items.length;
      (function show() {
        if (i >= queue.length) return done();
        const entry = queue[i], it = entry.it, wd = it.w;
        const blank = h('span.blank', ' ');
        const prompt = it.kind === 'gap' ? (() => { const parts = it.prompt.split('___'); return h('p.sentence', parts[0], blank, parts[1]); })() : h('p.sentence.marker', markWord(it.prompt, it.word));
        const ask = it.kind === 'gap' ? t('Which word fits the gap?') : t('What does “{word}” mean in this sentence?', { word: it.word });
        const fb = h('div', { 'aria-live': 'polite' });
        const box = RP.choices({ options: it.options, answer: it.answer, onPick: (text, ok, btn, btns) => {
          btns.forEach((b) => { b.disabled = true; if (b.lastChild.textContent === it.answer) b.classList.add('right'); }); if (!ok) btn.classList.add('wrong');
          if (it.kind === 'gap') { blank.textContent = it.answer; blank.classList.add('filled'); }
          if (!entry.retry) {
            if (scored) { score.vocabTotal++; if (ok) score.vocabCorrect++; }
            wordOk[it.word] = (wordOk[it.word] !== false) && ok;
            if (!ok) queue.push({ it: Object.assign({}, it, { options: E.shuffle(it.options) }), retry: true }); // comes back once more at the end
          }
          fb.replaceChildren(h('div.feedback.' + (ok ? 'good' : 'try'), ok ? RP.doodle('check', 34, '#bfe8cb') : RP.icon('look'),
            h('span', h('b', ok ? t('Yes.') : t('Not quite.')), ' ', t('“{word}” means: {def}.', { word: wd.word, def: wd.def }), !ok && it.kind === 'meaning' ? ' ' + t('Look at the rest of the sentence for the clue.') : '', !ok ? ' ' + t('You will see this one again in a moment.') : '')),
            h('div.row', { style: 'margin-top:16px' }, h('button.btn.primary', { type: 'button', onclick: () => { i++; show(); } }, t('Next'))));
          fb.querySelector('button').focus();
        } });
        const head = entry.retry ? t('One more try') : (phase === 'warm' ? t('Do you remember this word?') + ' · ' : '') + t('{a} of {b}', { a: Math.min(i, total - 1) + 1, b: total });
        frame(phase, Math.min(i, total) / (total + 1), h('div.card.stack.pop', h('div.row.between', h('span.eyebrow', head),
          h('div.row', RP.listenBtn(it.kind === 'gap' ? it.prompt.replace('___', '...') : it.prompt, t('Listen to the sentence')), RP.doodle(PHASE[phase][0], 44))), prompt, h('p', { style: 'font-weight:600' }, ask), box, fb));
      })();
    }
    function commitWords() { Object.keys(wordOk).forEach((w) => { E.reviewWord(l, w, wordOk[w], now()); delete wordOk[w]; }); }

    /* --- Explicit teaching of new words before reading --- */
    function teach(i) {
      if (i >= S.teach.length) return practice();
      const wd = S.teach[i], word = RP.kinetic(wd.word, 'pop', 'h2');
      frame('teach', i / S.teach.length, h('div.card.stack.wordcard.pop', h('div.row.between', h('span.eyebrow', t('New word {a} of {b}', { a: i + 1, b: S.teach.length })), RP.doodle(S.passage.doodle || 'bulb', 60)),
        h('div.row', word, RP.listenBtn(wd.word + '. ' + wd.def + '. ' + wd.context, t('Listen to the word')), h('span.pill.plain', wd.pos)),
        h('div', RP.scribble(160)),
        h('p.def.rise', { style: '--i:3' }, wd.def),
        wd.parts && wd.parts.indexOf('+') > 0 ? partsView(wd.parts) : wd.parts ? h('p.muted', h('b', t('Word parts') + ': '), wd.parts) : null,
        h('div.feedback.info.rise', { style: '--i:5' }, RP.icon('info'), h('span', h('span.eyebrow', { style: 'display:block' }, t('In today’s text')), h('span.sentence.marker', { style: 'font-size:1.15rem' }, markWord(wd.context, wd.word)))),
        h('p.muted.small.hand', t('Say the word quietly. Can you think of a time you could use it?')),
        h('div.row', i ? h('button.btn', { type: 'button', onclick: () => teach(i - 1) }, t('Back')) : null, h('button.btn.primary', { type: 'button', onclick: () => teach(i + 1) }, i + 1 < S.teach.length ? t('Next word') : t('Practise these words')))));
    }
    function practice() { runItems('practice', S.vocab, true, () => { commitWords(); preRead(); }); }

    /* --- Reading with a purpose, timed quietly in the background. Deliberately no motion on these screens. --- */
    function preRead() {
      const pu = PURPOSE[S.read];
      frame('read', 0, h('div.card.stack.pop', h('div.row.between', h('span.eyebrow', t(pu[0])), RP.doodle(S.passage.doodle || 'read', 64)), RP.kinetic(S.passage.title, 'rise', 'h1'), h('p', { style: 'font-size:1.15rem' }, t(pu[1])),
        h('div.grid3', RP.stat(S.wordCount, t('words')), RP.stat(S.targetWpm, t('goal: words a minute')), S.previousWpm ? RP.stat(S.previousWpm, t('your best on this text')) : null),
        h('div.feedback.info', RP.icon('info'), h('span', t('Understanding comes first. Speed only counts when you also answer the questions well, so read at a pace where the text makes sense.'))),
        h('div.row', h('button.btn.primary.big', { type: 'button', onclick: reading }, t('Start reading')))));
    }
    function reading() {
      let t0 = now(), away = 0, hiddenAt = 0;
      const vis = () => { if (document.hidden) hiddenAt = now(); else if (hiddenAt) { away += now() - hiddenAt; hiddenAt = 0; } }; // do not count time spent on another tab
      document.addEventListener('visibilitychange', vis);
      const finish = () => { document.removeEventListener('visibilitychange', vis); score.wpm = (S.wordCount / Math.max(1000, now() - t0 - away)) * 60000; ask(0); };
      frame('read', 0.4, h('div.card.stack', h('h2', { style: 'font-size:1.6rem' }, S.passage.title), passageView(S.passage), h('div.row', h('button.btn.primary.big', { type: 'button', onclick: finish }, t('I’ve finished reading')))));
    }

    /* --- Comprehension: answer, then see the evidence in the text --- */
    function ask(qi) {
      if (qi >= S.questions.length) return summary();
      const q = S.questions[qi]; let tries = 0;
      const textBox = h('section.card.main.stack', h('h2', S.passage.title), passageView(S.passage));
      const showEvidence = () => { textBox.replaceChildren(h('h2', S.passage.title), passageView(S.passage, q.evidence)); const m = textBox.querySelector('mark'); if (m && m.scrollIntoView) m.scrollIntoView({ block: 'center', behavior: RP.calm() ? 'auto' : 'smooth' }); };
      const fb = h('div', { 'aria-live': 'polite' });
      const nextBtn = () => h('div.row', { style: 'margin-top:16px' }, h('button.btn.primary', { type: 'button', onclick: () => ask(qi + 1) }, qi + 1 < S.questions.length ? t('Next question') : t('See my results')));
      const box = RP.choices({ options: q.options, answer: q.answer, one: true, onPick: (text, ok, btn, btns) => {
        tries++;
        if (tries === 1) { score.compTotal++; if (ok) score.compCorrect++; }
        showEvidence();
        if (ok || tries >= 2) {
          btns.forEach((b) => { b.disabled = true; if (b.lastChild.textContent === q.answer) b.classList.add('right'); }); if (!ok) btn.classList.add('wrong');
          fb.replaceChildren(h('div.feedback.' + (ok ? 'good' : 'try'), ok ? RP.doodle('check', 34, '#bfe8cb') : RP.icon('look'), h('span', h('b', ok ? (tries === 1 ? t('Correct.') : t('Yes, that’s it.')) : t('The answer is shown above.')), ' ', q.explain)), nextBtn());
          fb.querySelector('button').focus();
        } else { // first miss: point to the evidence and let the learner re-think (answer-until-correct)
          btn.disabled = true; btn.classList.add('wrong');
          fb.replaceChildren(h('div.feedback.try', RP.icon('look'), h('span', h('b', t('Look again.')), ' ', t('Re-read the highlighted part of the text, then choose again.'))));
        }
      } });
      frame('ask', qi / S.questions.length, h('div.cols', textBox,
        h('section.card.side.stack.pop.qcard', { style: 'flex-basis:380px' }, h('div.row.between', h('span.eyebrow', t('Question {a} of {b}', { a: qi + 1, b: S.questions.length })), h('span.pill.plain', t(QTYPE[q.type] || ''))),
          h('p', { style: 'font-size:1.15rem;font-weight:600' }, q.q), box, fb)), true);
    }

    /* --- Summary: specific, effort-focused feedback and a clear next step --- */
    function summary() {
      const prevLevel = l.level, r = E.scoreSession(Object.assign({ level: S.level }, score));
      E.applyResult(l, S, r, now()); store.put(l);
      RP.lms.report('level_completed', l, { level: S.level, kind: S.plan.kind, text: S.passage.title, read: S.read, passed: r.passed, stars: r.stars, vocabularyPct: r.vocabPct, comprehensionPct: r.compPct,
        wordsPerMinute: r.wpm, targetWordsPerMinute: r.targetWpm, fluencyGoalMet: r.fluencyMet, attempts: l.attempts[S.level] });
      const tile = (icon, label, value, suffix, need, ok, note, i) => h('div.card.flat.stack.stack-s.rise' + (ok ? '' : '.warn'), { style: '--i:' + i }, h('div.row.between', h('span.eyebrow', t(label)), RP.doodle(icon, 40)), RP.countUp(h('b', { style: 'font-size:1.9rem' }), value, suffix), h('span.muted.small', need),
        h('span.pill' + (ok ? '' : '.warn'), ok ? t('Goal met') : t('Not yet')), note ? h('span.small', t(note)) : null);
      const fluNote = !r.plausible ? 'That was faster than careful reading. Slow down so the words make sense.' : r.fluencyMet ? null : !r.compOk ? 'Speed counts once the questions are right.' : 'Re-reading this text will make it smoother.';
      let title, lead, actions;
      if (l.completed) { title = t('You reached the summit!'); lead = 'Level 100 complete. That is the whole programme. Remarkable work.'; actions = [h('a.btn.primary.big', { href: '#/home' }, t('Back to my map'))]; }
      else if (r.passed) {
        title = t('Level {n} complete', { n: prevLevel }); lead = r.stars === 3 ? 'Careful reading and smooth reading together. That is exactly the goal.' : r.stars === 2 ? 'You understood the text and read it at a good pace.' : 'You understood the words and the text. Smoothness will come with re-reading.';
        actions = [h('a.btn.primary.big', { href: '#/play' }, t('Start Level {n}', { n: l.level })), h('a.btn', { href: '#/home' }, t('Back to my map'))];
      } else {
        title = t('Not yet. One more go.'); lead = !r.vocabOk && !r.compOk ? 'The words and the questions both need another look. Next time you will get fresh questions on a text you now know.' : !r.vocabOk ? 'You understood the text. The new words need a little more practice.' : 'You know the words. Next time, find the sentence that proves each answer before you choose.';
        actions = [h('a.btn.primary.big', { href: '#/play' }, t('Try Level {n} again', { n: prevLevel })), h('a.btn', { href: '#/home' }, t('Back to my map'))];
      }
      frame('ask', 1, h('div.stack.stack-l', h('div.stack.stack-s.center', { style: 'align-items:center' }, r.passed ? RP.stars(r.stars, true) : RP.doodle('mountain', 72), RP.kinetic(title, r.passed ? 'pop' : 'rise', 'h1'), r.passed ? RP.scribble(220) : null, h('p', { style: 'font-size:1.15rem;max-width:34em' }, t(lead))),
        h('div.grid3', tile('words', 'Words', r.vocabPct, '%', t('Goal {n}%', { n: E.PASS_VOCAB }), r.vocabOk, null, 0), tile('think', 'Understanding', r.compPct, '%', t('Goal {n}%', { n: E.PASS_COMP }), r.compOk, null, 1),
          tile('read', 'Fluency', r.wpm, ' ' + t('wpm'), t('Goal {n} words a minute, with understanding', { n: r.targetWpm }), r.fluencyMet, fluNote, 2)),
        l.skipReady ? h('div.feedback.info', RP.doodle('rocket', 34), h('span', h('b', t('Three stars twice in a row.')), ' ', t('You can take the world check early from your level map.'))) : null,
        h('div.row', { style: 'justify-content:center' }, actions),
        h('p.muted.small.center', t('Stars: 1 = words and understanding · 2 = plus fluency goal · 3 = plus 90% or more on both.'))), false);
      if (r.passed) RP.confetti();
    }

    if (S.review.length) runItems('warm', S.review, false, () => { commitWords(); S.teach.length ? teach(0) : practice(); });
    else if (S.teach.length) teach(0); else practice();
  };
})();
