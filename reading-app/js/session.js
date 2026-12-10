/* One level = one session: warm-up review -> meet words -> practise words -> timed read -> questions -> summary. */
(function () {
  'use strict';
  const RP = window.RP, E = RP.engine, h = RP.h, store = RP.store;
  const now = () => Date.now();
  const QTYPE = { literal: 'Find it in the text', inference: 'Read between the lines', vocab: 'Word meaning', sequence: 'Order and cause', main: 'Main idea', purpose: 'Author’s purpose' };
  const PURPOSE = [
    ['World check', 'Read this text once more, smoothly, then show what you have learned in this world.'],
    ['First read · get the gist', 'Read to find out what this text is about. Do not worry about every detail yet.'],
    ['Second read · read closely', 'You know this text. This time, look for why things happen and what the details tell you.'],
    ['Third read · think it through', 'Read smoothly, as if telling it to someone. Think about the writer’s main message.']
  ];

  function markWord(sentence, word) {
    const stem = word.slice(0, Math.max(3, word.length - 2)).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const m = new RegExp('\\b' + stem + '[\\w’\']*', 'i').exec(sentence);
    return m ? [sentence.slice(0, m.index), h('b', m[0]), sentence.slice(m.index + m[0].length)] : [sentence];
  }
  function passageView(p, evidence) {
    return h('div.reading', p.paragraphs.map((para) => {
      const i = evidence ? para.indexOf(evidence) : -1;
      return h('p', i < 0 ? para : [para.slice(0, i), h('mark', evidence), para.slice(i + evidence.length)]);
    }));
  }

  RP.routes.play = function () {
    const l = store.current(); if (!l || !l.placement) return RP.go('#/welcome');
    if (l.completed) return RP.go('#/home');
    RP.applyPrefs(l);
    const S = E.buildSession(l, l.level, now());
    if (!S) { RP.toast('Content for this level is not available yet.'); return RP.go('#/home'); }
    const phases = [].concat(S.review.length ? ['Warm-up'] : [], S.teach.length ? ['New words'] : [], ['Word practice', 'Read', 'Understand']);
    const score = { vocabCorrect: 0, vocabTotal: 0, compCorrect: 0, compTotal: 0, wpm: 0 };
    const wordOk = {};

    function frame(phase, pct, body, wide) {
      const pi = phases.indexOf(phase);
      const exit = h('button.btn.small', { type: 'button', onclick: () => { if (confirm('Leave this level? Your answers so far will not be saved.')) RP.go('#/home'); } }, RP.icon('back'), 'Level map');
      RP.page(RP.top([h('span.pill', 'Level ' + S.level), RP.textControls(l), exit], '#/home'), h('div.stack.stack-l',
        h('div.stack.stack-s', h('ol.steps', phases.map((s, i) => h('li' + (i < pi ? '.done' : i === pi ? '.now' : ''), s))), RP.bar(((pi + pct) / phases.length) * 100, 'Level progress')), body), !wide);
    }

    /* --- Vocabulary items (used for warm-up and practice) --- */
    function runItems(phase, items, scored, done) {
      const queue = items.map((it) => ({ it: it, retry: false })); let i = 0; const total = items.length;
      (function show() {
        if (i >= queue.length) return done();
        const entry = queue[i], it = entry.it, wd = it.w;
        const blank = h('span.blank', ' ');
        const prompt = it.kind === 'gap' ? (() => { const parts = it.prompt.split('___'); return h('p.sentence', parts[0], blank, parts[1]); })() : h('p.sentence', markWord(it.prompt, it.word));
        const ask = it.kind === 'gap' ? 'Which word fits the gap?' : 'What does “' + it.word + '” mean in this sentence?';
        const fb = h('div', { 'aria-live': 'polite' });
        const box = RP.choices({ options: it.options, answer: it.answer, onPick: (text, ok, btn, btns) => {
          btns.forEach((b) => { b.disabled = true; if (b.lastChild.textContent === it.answer) b.classList.add('right'); }); if (!ok) btn.classList.add('wrong');
          if (it.kind === 'gap') blank.textContent = it.answer;
          if (!entry.retry) {
            if (scored) { score.vocabTotal++; if (ok) score.vocabCorrect++; }
            wordOk[it.word] = (wordOk[it.word] !== false) && ok;
            if (!ok) queue.push({ it: Object.assign({}, it, { options: E.shuffle(it.options) }), retry: true }); // comes back once more at the end
          }
          fb.replaceChildren(h('div.feedback.' + (ok ? 'good' : 'try'), RP.icon(ok ? 'check' : 'look'),
            h('span', h('b', ok ? 'Yes. ' : 'Not quite. '), h('b', wd.word), ' means ', wd.def + '.', !ok && it.kind === 'meaning' ? ' Look at the rest of the sentence for the clue.' : '', !ok ? ' You will see this one again in a moment.' : '')),
            h('div.row', { style: 'margin-top:16px' }, h('button.btn.primary', { type: 'button', onclick: () => { i++; show(); } }, 'Next')));
          fb.querySelector('button').focus();
        } });
        frame(phase, Math.min(i, total) / (total + 1), h('div.card.stack.pop', h('div.row.between', h('span.eyebrow', entry.retry ? 'One more try' : (phase === 'Warm-up' ? 'Remember this word? ' : '') + (Math.min(i, total - 1) + 1) + ' of ' + total),
          RP.listenBtn(it.kind === 'gap' ? it.prompt.replace('___', 'blank') : it.prompt, 'Listen to the sentence')), prompt, h('p', { style: 'font-weight:600' }, ask), box, fb));
      })();
    }
    function commitWords() { Object.keys(wordOk).forEach((w) => { E.reviewWord(l, w, wordOk[w], now()); delete wordOk[w]; }); }

    /* --- Explicit teaching of new words before reading --- */
    function teach(i) {
      if (i >= S.teach.length) return practice();
      const wd = S.teach[i];
      frame('New words', i / S.teach.length, h('div.card.stack.wordcard.pop', h('span.eyebrow', 'New word ' + (i + 1) + ' of ' + S.teach.length),
        h('div.row', h('h2', wd.word), RP.listenBtn(wd.word + '. ' + wd.def + '. ' + wd.context, 'Listen to the word'), h('span.pill.plain', wd.pos)),
        h('p', { style: 'font-size:1.3rem' }, wd.def),
        h('div.feedback.info', RP.icon('info'), h('span', h('span.eyebrow', { style: 'display:block' }, 'In today’s text'), h('span.sentence', { style: 'font-size:1.15rem' }, markWord(wd.context, wd.word)))),
        wd.parts ? h('p.muted', h('b', 'Word parts: '), wd.parts) : null,
        h('p.muted.small', 'Say the word quietly. Can you think of a time you could use it?'),
        h('div.row', i ? h('button.btn', { type: 'button', onclick: () => teach(i - 1) }, 'Back') : null, h('button.btn.primary', { type: 'button', onclick: () => teach(i + 1) }, i + 1 < S.teach.length ? 'Next word' : 'Practise these words'))));
    }
    function practice() { runItems('Word practice', S.vocab, true, () => { commitWords(); preRead(); }); }

    /* --- Reading with a purpose, timed quietly in the background --- */
    function preRead() {
      const pu = PURPOSE[S.read];
      frame('Read', 0, h('div.card.stack.pop', h('span.eyebrow', pu[0]), h('h1', S.passage.title), h('p', { style: 'font-size:1.15rem' }, pu[1]),
        h('div.grid3', RP.stat(S.wordCount, 'words'), RP.stat(S.targetWpm, 'goal: words a minute'), S.previousWpm ? RP.stat(S.previousWpm, 'your best on this text') : null),
        h('div.feedback.info', RP.icon('info'), h('span', 'Understanding comes first. Speed only counts when you also answer the questions well, so read at a pace where the text makes sense.')),
        h('div.row', h('button.btn.primary.big', { type: 'button', onclick: reading }, 'Start reading'))));
    }
    function reading() {
      let t0 = now(), away = 0, hiddenAt = 0;
      const vis = () => { if (document.hidden) hiddenAt = now(); else if (hiddenAt) { away += now() - hiddenAt; hiddenAt = 0; } }; // do not count time spent on another tab
      document.addEventListener('visibilitychange', vis);
      const finish = () => { document.removeEventListener('visibilitychange', vis); score.wpm = (S.wordCount / Math.max(1000, now() - t0 - away)) * 60000; ask(0); };
      frame('Read', 0.4, h('div.card.stack', h('h2', { style: 'font-size:1.6rem' }, S.passage.title), passageView(S.passage), h('div.row', h('button.btn.primary.big', { type: 'button', onclick: finish }, 'I’ve finished reading'))));
    }

    /* --- Comprehension: answer, then see the evidence in the text --- */
    function ask(qi) {
      if (qi >= S.questions.length) return summary();
      const q = S.questions[qi]; let tries = 0;
      const textBox = h('section.card.main.stack', h('h2', S.passage.title), passageView(S.passage));
      const showEvidence = () => { textBox.replaceChildren(h('h2', S.passage.title), passageView(S.passage, q.evidence)); const m = textBox.querySelector('mark'); if (m && m.scrollIntoView) m.scrollIntoView({ block: 'center', behavior: 'smooth' }); };
      const fb = h('div', { 'aria-live': 'polite' });
      const nextBtn = () => h('div.row', { style: 'margin-top:16px' }, h('button.btn.primary', { type: 'button', onclick: () => ask(qi + 1) }, qi + 1 < S.questions.length ? 'Next question' : 'See my results'));
      const box = RP.choices({ options: q.options, answer: q.answer, one: true, onPick: (text, ok, btn, btns) => {
        tries++;
        if (tries === 1) { score.compTotal++; if (ok) score.compCorrect++; }
        showEvidence();
        if (ok || tries >= 2) {
          btns.forEach((b) => { b.disabled = true; if (b.lastChild.textContent === q.answer) b.classList.add('right'); }); if (!ok) btn.classList.add('wrong');
          fb.replaceChildren(h('div.feedback.' + (ok ? 'good' : 'try'), RP.icon(ok ? 'check' : 'look'), h('span', h('b', ok ? (tries === 1 ? 'Correct. ' : 'Yes, that’s it. ') : 'The answer is shown above. '), q.explain)), nextBtn());
          fb.querySelector('button').focus();
        } else { // first miss: point to the evidence and let the learner re-think (answer-until-correct)
          btn.disabled = true; btn.classList.add('wrong');
          fb.replaceChildren(h('div.feedback.try', RP.icon('look'), h('span', h('b', 'Look again. '), 'Re-read the highlighted part of the text, then choose again.')));
        }
      } });
      frame('Understand', qi / S.questions.length, h('div.cols', textBox,
        h('section.card.side.stack.pop', { style: 'flex-basis:380px;position:sticky;top:84px' }, h('div.row.between', h('span.eyebrow', 'Question ' + (qi + 1) + ' of ' + S.questions.length), h('span.pill.plain', QTYPE[q.type] || '')),
          h('p', { style: 'font-size:1.15rem;font-weight:600' }, q.q), box, fb)), true);
    }

    /* --- Summary: specific, effort-focused feedback and a clear next step --- */
    function summary() {
      const prevLevel = l.level, r = E.scoreSession(Object.assign({ level: S.level }, score));
      E.applyResult(l, S, r, now()); store.put(l);
      const tile = (label, value, need, ok, note) => h('div.card.flat.stack.stack-s' + (ok ? '' : '.warn'), h('span.eyebrow', label), h('b', { style: 'font-size:1.7rem' }, value), h('span.muted.small', need),
        h('span.pill' + (ok ? '' : '.warn'), ok ? 'Goal met' : 'Not yet'), note ? h('span.small', note) : null);
      const fluNote = !r.plausible ? 'That was faster than careful reading. Slow down so the words make sense.' : r.fluencyMet ? null : !r.compOk ? 'Speed counts once the questions are right.' : 'Re-reading this text will make it smoother.';
      let title, lead, actions;
      if (l.completed) { title = 'You reached the summit!'; lead = 'Level 100 complete. That is the whole programme. Remarkable work.'; actions = [h('a.btn.primary.big', { href: '#/home' }, 'Back to my map')]; }
      else if (r.passed) {
        title = 'Level ' + prevLevel + ' complete'; lead = r.stars === 3 ? 'Careful reading and smooth reading together. That is exactly the goal.' : r.stars === 2 ? 'You understood the text and read it at a good pace.' : 'You understood the words and the text. Smoothness will come with re-reading.';
        actions = [h('a.btn.primary.big', { href: '#/play' }, 'Start Level ' + l.level), h('a.btn', { href: '#/home' }, 'Back to my map')];
      } else {
        title = 'Not yet. One more go.'; lead = !r.vocabOk && !r.compOk ? 'The words and the questions both need another look. Next time you will get fresh questions on a text you now know.' : !r.vocabOk ? 'You understood the text. The new words need a little more practice.' : 'You know the words. Next time, find the sentence that proves each answer before you choose.';
        actions = [h('a.btn.primary.big', { href: '#/play' }, 'Try Level ' + prevLevel + ' again'), h('a.btn', { href: '#/home' }, 'Back to my map')];
      }
      frame('Understand', 1, h('div.stack.stack-l.pop', h('div.stack.stack-s.center', { style: 'align-items:center' }, r.passed ? RP.stars(r.stars, true) : null, h('h1', title), h('p', { style: 'font-size:1.15rem;max-width:34em' }, lead)),
        h('div.grid3', tile('Words', r.vocabPct + '%', 'Goal ' + E.PASS_VOCAB + '%', r.vocabOk), tile('Understanding', r.compPct + '%', 'Goal ' + E.PASS_COMP + '%', r.compOk),
          tile('Fluency', r.wpm + ' wpm', 'Goal ' + r.targetWpm + ' words a minute, with understanding', r.fluencyMet, fluNote)),
        l.skipReady ? h('div.feedback.info', RP.icon('info'), h('span', h('b', 'Three stars twice in a row. '), 'You can take the world check early from your level map.')) : null,
        h('div.row', { style: 'justify-content:center' }, actions),
        h('p.muted.small.center', 'Stars: 1 = words and understanding · 2 = plus fluency goal · 3 = plus 90% or more on both.')), false);
    }

    if (S.review.length) runItems('Warm-up', S.review, false, () => { commitWords(); S.teach.length ? teach(0) : practice(); });
    else if (S.teach.length) teach(0); else practice();
  };
})();
