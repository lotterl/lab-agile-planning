// Run with: node --test tests/
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
require(path.join(root, 'js/engine.js'));
require(path.join(root, 'js/baseline-content.js'));
fs.readdirSync(path.join(root, 'content')).forEach((f) => require(path.join(root, 'content', f)));
const { validateWorld } = require('./validate-content.js');
const RP = globalThis.RP, E = RP.engine, DAY = 86400000, NOW = 1.8e12;
const rng = () => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };

test('content: all 10 worlds are present and valid', () => {
  assert.strictEqual(RP.worlds.filter(Boolean).length, 10);
  const errs = []; RP.worlds.forEach((w) => validateWorld(w, errs));
  assert.deepStrictEqual(errs, []);
});

test('content: baseline items are well formed and ordered by difficulty', () => {
  const v = RP.baseline.vocab;
  assert.strictEqual(v.length, 30);
  v.forEach((it, i) => { assert.ok(it.sentence.toLowerCase().includes(it.word)); assert.strictEqual(new Set(it.options).size, 4); if (i) assert.ok(it.level > v[i - 1].level); });
  assert.strictEqual(RP.baseline.passages.length, 5);
  RP.baseline.passages.forEach((p, i) => { assert.strictEqual(p.band, i); assert.strictEqual(p.questions.length, 4); p.questions.forEach((q) => assert.strictEqual(new Set(q.options).size, 4)); });
});

function runVocab(knowsUpTo) {
  const s = E.vocabStart(RP.baseline.vocab); let it;
  while ((it = E.vocabCurrent(s))) E.vocabAnswer(s, it.level <= knowsUpTo);
  assert.strictEqual(new Set(s.asked).size, E.VOCAB_ITEMS, 'no item is asked twice');
  return E.vocabEstimate(s);
}
test('baseline: vocabulary staircase converges near true ability', () => {
  for (const ability of [5, 20, 35, 50, 65, 80, 95]) {
    const est = runVocab(ability);
    assert.ok(Math.abs(est - ability) <= 12, 'ability ' + ability + ' estimated ' + est);
  }
  assert.ok(runVocab(0) <= 10); assert.ok(runVocab(100) >= 88);
});

test('baseline: reading bands move up, down or stop', () => {
  assert.strictEqual(E.nextBand(2, 4, 1), 3); assert.strictEqual(E.nextBand(2, 1, 1), 1);
  assert.strictEqual(E.nextBand(2, 2, 1), null); assert.strictEqual(E.nextBand(4, 4, 1), null);
  assert.strictEqual(E.nextBand(0, 0, 1), null); assert.strictEqual(E.nextBand(2, 4, 2), null);
});

test('baseline: speed only counts with understanding, and skimming is ignored', () => {
  assert.strictEqual(E.speedEstimate([{ band: 2, score: 1, wpm: 200 }], 40).wpm, null);
  assert.strictEqual(E.speedEstimate([{ band: 0, score: 4, wpm: 900 }], 40).wpm, null);
  const ok = E.speedEstimate([{ band: 2, score: 3, wpm: 125 }], 40);
  assert.strictEqual(ok.wpm, 125); assert.strictEqual(ok.level, 50);
  assert.strictEqual(E.speedEstimate([{ band: 1, score: 4, wpm: 190 }], 40).level, 45); // fast on an easy text is capped
});

test('baseline: placement is the median, capped near the weakest skill', () => {
  assert.deepStrictEqual(E.place(38, 30, 34), { level: 34, focus: 'speed' });
  assert.strictEqual(E.place(80, 20, 70).level, 30); // one very weak skill holds the start level down
  assert.strictEqual(E.place(1, 1, 1).level, 1); assert.strictEqual(E.place(100, 100, 100).level, 100);
});

test('program: every level 1-100 builds a complete session', () => {
  for (let level = 1; level <= 100; level++) {
    const l = E.newLearner('T', NOW), s = E.buildSession(l, level, NOW, rng());
    assert.ok(s, 'level ' + level);
    assert.strictEqual(s.questions.length, 4);
    s.questions.forEach((q) => assert.ok(q.options.includes(q.answer)));
    s.vocab.forEach((v) => { assert.ok(v.options.includes(v.answer)); assert.strictEqual(new Set(v.options).size, 4); });
    const check = level % 10 === 0;
    assert.strictEqual(s.plan.kind, check ? 'checkpoint' : 'lesson');
    assert.strictEqual(s.vocab.length, 10); // first read: 5 meaning + 5 use; world check: 10 mixed
    assert.strictEqual(s.teach.length, check ? 0 : 5);
    assert.strictEqual(s.targetWpm, E.targetWpm(level));
  }
  assert.strictEqual(E.targetWpm(1), 52); assert.strictEqual(E.targetWpm(100), 200);
});

test('program: each text is read three times with different questions', () => {
  const l = E.newLearner('T', NOW), seen = []; let n = 0;
  for (const level of [1, 4, 7]) { // slots 1, 4, 7 all use passage a
    const s = E.buildSession(l, level, NOW, rng());
    assert.strictEqual(s.passage.id, 'w01-a'); assert.strictEqual(s.read, ++n);
    assert.strictEqual(s.teach.length, s.read === 1 ? 5 : 0);
    assert.strictEqual(s.vocab.length, s.read === 1 ? 10 : 5);
    s.questions.forEach((q) => { assert.ok(!seen.includes(q.q)); });
    seen.push(...s.questions.map((q) => q.q));
    l.reads[s.passage.id] = (l.reads[s.passage.id] || 0) + 1;
  }
});

test('scoring: mastery needs words and understanding; speed never passes or blocks alone', () => {
  const base = { level: 34, vocabTotal: 10, compTotal: 4 };
  let r = E.scoreSession({ ...base, vocabCorrect: 8, compCorrect: 3, wpm: 60 });
  assert.ok(r.passed); assert.strictEqual(r.stars, 1); assert.ok(!r.fluencyMet);
  r = E.scoreSession({ ...base, vocabCorrect: 8, compCorrect: 3, wpm: 101 });
  assert.strictEqual(r.stars, 2);
  r = E.scoreSession({ ...base, vocabCorrect: 10, compCorrect: 4, wpm: 110 });
  assert.strictEqual(r.stars, 3);
  r = E.scoreSession({ ...base, vocabCorrect: 10, compCorrect: 2, wpm: 300 });
  assert.ok(!r.passed); assert.ok(!r.fluencyMet);
  r = E.scoreSession({ ...base, vocabCorrect: 7, compCorrect: 4, wpm: 110 });
  assert.ok(!r.passed);
  r = E.scoreSession({ ...base, vocabCorrect: 10, compCorrect: 4, wpm: 900 });
  assert.ok(r.passed); assert.ok(!r.plausible); assert.strictEqual(r.stars, 1);
});

test('progress: pass moves up, fail stays and gives fresh questions, skip-ahead after two 3-star levels', () => {
  const l = E.newLearner('T', NOW); E.applyPlacement(l, { level: 31, vocab: 31, speed: 31, comp: 31, focus: 'vocab' }, NOW);
  const perfect = (lv) => E.scoreSession({ level: lv, vocabCorrect: 10, vocabTotal: 10, compCorrect: 4, compTotal: 4, wpm: 150 });
  const fail = (lv) => E.scoreSession({ level: lv, vocabCorrect: 5, vocabTotal: 10, compCorrect: 1, compTotal: 4, wpm: 90 });
  let s = E.buildSession(l, l.level, NOW, rng()); const firstQs = s.questions.map((q) => q.q);
  E.applyResult(l, s, fail(31), NOW);
  assert.strictEqual(l.level, 31); assert.strictEqual(l.attempts[31], 1);
  s = E.buildSession(l, l.level, NOW, rng());
  assert.strictEqual(s.read, 2); s.questions.forEach((q) => assert.ok(!firstQs.includes(q.q)));
  E.applyResult(l, s, perfect(31), NOW); assert.strictEqual(l.level, 32); assert.ok(!l.skipReady);
  E.applyResult(l, E.buildSession(l, 32, NOW, rng()), perfect(32), NOW);
  assert.strictEqual(l.level, 33); assert.ok(l.skipReady);
  E.acceptSkip(l); assert.strictEqual(l.level, 40); assert.strictEqual(E.planLevel(l.level).kind, 'checkpoint');
  E.applyResult(l, E.buildSession(l, 40, NOW, rng()), perfect(40), NOW); assert.strictEqual(l.level, 41);
});

test('progress: level 100 completes the programme', () => {
  const l = E.newLearner('T', NOW); E.applyPlacement(l, { level: 100, vocab: 100, speed: 100, comp: 100, focus: 'vocab' }, NOW);
  E.applyResult(l, E.buildSession(l, 100, NOW, rng()), E.scoreSession({ level: 100, vocabCorrect: 9, vocabTotal: 10, compCorrect: 3, compTotal: 4, wpm: 150 }), NOW);
  assert.ok(l.completed); assert.strictEqual(l.level, 100);
});

test('spaced review: intervals grow when remembered and reset when forgotten', () => {
  const l = E.newLearner('T', NOW);
  assert.strictEqual(E.reviewWord(l, 'stir', true, NOW).box, 1);
  assert.deepStrictEqual(E.dueWords(l, NOW, [], 6), ['stir']); // box 1 returns next session
  assert.strictEqual(E.reviewWord(l, 'stir', true, NOW).due, NOW + DAY);
  assert.strictEqual(E.reviewWord(l, 'stir', true, NOW).due, NOW + 3 * DAY);
  assert.strictEqual(E.reviewWord(l, 'stir', true, NOW).due, NOW + 7 * DAY);
  assert.strictEqual(E.stats(l, NOW).wordsMastered, 1);
  assert.deepStrictEqual(E.dueWords(l, NOW + 6 * DAY, [], 6), []);
  assert.deepStrictEqual(E.dueWords(l, NOW + 7 * DAY, [], 6), ['stir']);
  assert.strictEqual(E.reviewWord(l, 'stir', false, NOW).box, 1);
  const s = E.buildSession(l, 2, NOW, rng()); // level 2 uses passage b, so "stir" (passage a) is warm-up review
  assert.strictEqual(s.review.length, 1); assert.strictEqual(s.review[0].word, 'stir');
});

test('teacher: status flags and CSV export', () => {
  const demo = E.demoClass(NOW), by = (k) => demo.filter((l) => E.status(l, NOW).key === k).length;
  assert.strictEqual(demo.length, 8); assert.ok(demo.every((l) => l.demo));
  assert.strictEqual(by('baseline'), 1); assert.strictEqual(by('stuck'), 1); assert.strictEqual(by('inactive'), 1); assert.strictEqual(by('skip'), 1);
  const csv = E.toCsv(demo, NOW).split('\n');
  assert.strictEqual(csv.length, 9); assert.ok(csv[0].startsWith('"Learner","Baseline level"'));
});
