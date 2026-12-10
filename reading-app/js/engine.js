/* Learning engine: pure logic, no DOM. Runs in the browser and in Node (tests).
   Every rule here is explained in docs/learning-design.md. */
(function (root) {
  'use strict';
  const RP = (root.RP = root.RP || {});
  // Content is registered per language; RP.worlds always points at the active language's worlds.
  RP.content = RP.content || { en: [], af: [] };
  RP.baselines = RP.baselines || {};
  RP.lang = RP.lang || 'en';
  RP.worlds = RP.content[RP.lang];
  RP.addWorld = function (w) { const l = w.lang || 'en'; (RP.content[l] = RP.content[l] || [])[w.world - 1] = w; };
  RP.setLang = function (l) { RP.lang = RP.content[l] ? l : 'en'; RP.worlds = RP.content[RP.lang]; RP.baseline = RP.baselines[RP.lang]; return RP.lang; };

  const E = (RP.engine = {});
  const DAY = 86400000;

  E.MAX_LEVEL = 100;
  E.PASS_VOCAB = 80;   // mastery threshold, % correct on first try
  E.PASS_COMP = 75;
  E.SRS_DAYS = [0, 0, 1, 3, 7, 14]; // Leitner box -> days until next review (box 1 = next session)
  E.MASTERED_BOX = 4;
  E.BANDS = ['Foundation', 'Developing', 'Fluent', 'Advanced', 'Expert'];
  E.DOODLES = ['sun', 'house', 'pot', 'drop', 'tree', 'bird', 'frog', 'paw', 'fish', 'ball', 'book', 'basket', 'heart', 'cloud', 'bolt', 'wave', 'shell', 'bus', 'mountain', 'boat', 'compass', 'gear', 'bulb', 'wrench', 'bike', 'crown', 'bone', 'star', 'rocket', 'planet', 'scale', 'chat'];

  E.clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  E.worldOf = (level) => Math.ceil(level / 10);
  E.bandOf = (level) => E.BANDS[E.clamp(Math.ceil(level / 20) - 1, 0, 4)];
  // Silent-reading rate goal rises gently with level: 52 wpm at level 1, 200 at level 100.
  E.targetWpm = (level) => Math.round(50 + 1.5 * level);
  E.levelFromWpm = (wpm) => E.clamp(Math.round((wpm - 50) / 1.5), 1, E.MAX_LEVEL);
  // A "read" far above the goal is skimming, not fluent reading, so it is not counted.
  E.plausibleWpm = (wpm, level) => wpm > 0 && wpm <= Math.max(320, E.targetWpm(level) * 2.2);
  E.countWords = (paragraphs) => paragraphs.join(' ').trim().split(/\s+/).length;
  E.pct = (n, d) => (d ? Math.round((100 * n) / d) : 0);

  E.shuffle = function (arr, rng) {
    const a = arr.slice(); rng = rng || Math.random;
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  /* ---------- Learner record ---------- */
  E.newLearner = function (name, now, lang) {
    return { lang: lang || 'en', id: 'l' + now.toString(36) + Math.floor(Math.random() * 1e6).toString(36), name: name, created: now, lastActive: now,
      placement: null, level: 0, reads: {}, attempts: {}, words: {}, history: [], streak3: 0, skipReady: false,
      retest: false, completed: false, note: '', prefs: { size: 'm', spacing: false } };
  };

  /* ---------- Baseline: adaptive vocabulary staircase ---------- */
  E.VOCAB_ITEMS = 12;
  E.vocabStart = function (items) { return { items: items, idx: 7, step: 4, asked: [], results: [], lastDir: 0 }; };
  E.vocabCurrent = (s) => (s.asked.length >= E.VOCAB_ITEMS ? null : s.items[s.idx]);
  E.vocabAnswer = function (s, correct) {
    s.asked.push(s.idx); s.results.push(!!correct);
    const dir = correct ? 1 : -1;
    if (s.lastDir && dir !== s.lastDir) s.step = Math.max(1, Math.floor(s.step / 2)); // reversal: narrow in
    s.lastDir = dir;
    let next = E.clamp(s.idx + dir * s.step, 0, s.items.length - 1);
    const free = (i) => i >= 0 && i < s.items.length && !s.asked.includes(i);
    for (let d = 0; d < s.items.length && !free(next); d++) { // nearest unasked item, preferring the direction of travel
      if (free(next + dir * (d + 1))) next = next + dir * (d + 1);
      else if (free(next - dir * (d + 1))) next = next - dir * (d + 1);
    }
    s.idx = next;
    return s;
  };
  E.vocabEstimate = function (s) {
    // Best-fit threshold: the level that best separates the words the learner knew from those they did not.
    // (Averaging item levels would be skewed when a learner runs out of easy or hard items.)
    if (!s.asked.length) return 1;
    let best = Infinity, sum = 0, count = 0;
    for (let L = 0; L <= E.MAX_LEVEL; L++) {
      let cost = 0;
      s.asked.forEach((idx, k) => { const lvl = s.items[idx].level; if (s.results[k] ? lvl > L : lvl <= L) cost++; });
      if (cost < best) { best = cost; sum = L; count = 1; } else if (cost === best) { sum += L; count++; }
    }
    return E.clamp(Math.round(sum / count), 1, E.MAX_LEVEL);
  };

  /* ---------- Baseline: reading passages (speed + comprehension) ---------- */
  E.BAND_CENTERS = [10, 30, 50, 70, 90];
  E.bandIndex = (level) => E.clamp(Math.floor((level - 1) / 20), 0, 4);
  // After the first passage, move up a band on 3-4 correct, down on 0-1, stop on 2.
  E.nextBand = function (band, score, done) {
    if (done >= 2) return null;
    const next = score >= 3 ? band + 1 : score <= 1 ? band - 1 : band;
    return next === band || next < 0 || next > 4 ? null : next;
  };
  E.compEstimate = function (reads) { // reads: [{band, score(0-4), wpm}]
    const v = reads.map((r) => E.BAND_CENTERS[r.band] + (r.score / 4 - 0.625) * 32);
    return E.clamp(Math.round(v.reduce((a, b) => a + b, 0) / v.length), 1, E.MAX_LEVEL);
  };
  E.speedEstimate = function (reads, fallback) {
    // Speed only counts when the learner also understood the passage.
    const ok = reads.filter((r) => r.score >= 2 && E.plausibleWpm(r.wpm, E.BAND_CENTERS[r.band]));
    if (!ok.length) return { level: E.clamp(fallback - 5, 1, E.MAX_LEVEL), wpm: null };
    const wpm = Math.max.apply(null, ok.map((r) => r.wpm));
    // Reading an easy text quickly does not show fluency on hard ones: cap at just above the hardest band read.
    const cap = Math.max.apply(null, ok.map((r) => E.BAND_CENTERS[r.band])) + 15;
    return { level: Math.min(E.levelFromWpm(wpm), cap), wpm: Math.round(wpm) };
  };
  E.place = function (vocab, speed, comp) {
    const s = [vocab, speed, comp].sort((a, b) => a - b);
    // Median of the three skills, but never more than 10 levels above the weakest one:
    // starting slightly easy builds success, and skip-ahead corrects an under-placement quickly.
    const level = E.clamp(Math.min(s[1], s[0] + 10), 1, E.MAX_LEVEL);
    const focus = speed === s[0] ? 'speed' : comp === s[0] ? 'comp' : 'vocab';
    return { level: level, focus: focus };
  };
  E.applyPlacement = function (learner, p, now) {
    learner.placement = Object.assign({ t: now }, p);
    learner.level = p.level; learner.retest = false; learner.streak3 = 0; learner.skipReady = false; learner.lastActive = now;
    learner.history.push({ t: now, kind: 'baseline', level: p.level, wpm: p.wpm, compPct: p.compPct, vocabLevel: p.vocab });
    return learner;
  };

  /* ---------- Program: levels and sessions ---------- */
  E.planLevel = function (level) {
    const world = E.worldOf(level), slot = level - (world - 1) * 10;
    return { world: world, slot: slot, kind: slot === 10 ? 'checkpoint' : 'lesson', passageIndex: (slot - 1) % 3 };
  };
  E.wordIndex = function () {
    if (E._wi && E._wiL === RP.lang && E._wiN === RP.worlds.length) return E._wi;
    const idx = {}; // a word taught again in a later world keeps one record: the second meeting is simply another exposure
    RP.worlds.forEach((w) => w && w.passages.forEach((p) => p.words.forEach((wd) => { if (!idx[wd.word]) idx[wd.word] = { w: wd, passage: p, world: w }; })));
    E._wi = idx; E._wiL = RP.lang; E._wiN = RP.worlds.length; return idx;
  };
  E.dueWords = function (learner, now, exclude, max) {
    const idx = E.wordIndex();
    return Object.keys(learner.words)
      .filter((k) => idx[k] && learner.words[k].due <= now && !(exclude || []).includes(k))
      .sort((a, b) => learner.words[a].due - learner.words[b].due).slice(0, max || 6);
  };
  function meaningItem(wd, rng) {
    return { kind: 'meaning', word: wd.word, w: wd, prompt: wd.context, options: E.shuffle([wd.def].concat(wd.distractors), rng), answer: wd.def };
  }
  function gapItem(wd, pool, rng) {
    const others = E.shuffle(pool.filter((o) => o.word !== wd.word), rng).slice(0, 3).map((o) => o.word);
    return { kind: 'gap', word: wd.word, w: wd, prompt: wd.gap, options: E.shuffle([wd.word].concat(others), rng), answer: wd.word };
  }
  function question(q, rng) {
    return { q: q.q, type: q.type, options: E.shuffle(q.options, rng), answer: q.options[0], evidence: q.evidence, explain: q.explain };
  }

  E.buildSession = function (learner, level, now, rng) {
    const plan = E.planLevel(level), world = RP.worlds[plan.world - 1];
    if (!world) return null;
    const all = world.passages.reduce((a, p) => a.concat(p.words), []);
    let passage, read, teach = [], vocab, qs;
    if (plan.kind === 'checkpoint') {
      // World check: mixed retrieval of the whole world's words, and the passage read least often.
      passage = world.passages.slice().sort((a, b) => (learner.reads[a.id] || 0) - (learner.reads[b.id] || 0))[0];
      read = 0;
      vocab = E.shuffle(all, rng).slice(0, 10).map((wd, i) => (i % 2 ? gapItem(wd, all, rng) : meaningItem(wd, rng)));
      qs = [1, 2, 3].map((r) => E.shuffle(passage.questions.filter((q) => q.read === r), rng)[0])
        .concat(E.shuffle(passage.questions.filter((q) => q.read === 3), rng).slice(1, 2)).filter(Boolean);
    } else {
      passage = world.passages[plan.passageIndex];
      read = ((learner.reads[passage.id] || 0) % 3) + 1;
      if (read === 1) { // first meeting: teach explicitly, then practise meaning and use
        teach = passage.words;
        vocab = passage.words.map((wd) => meaningItem(wd, rng)).concat(E.shuffle(passage.words, rng).map((wd) => gapItem(wd, all, rng)));
      } else { // later reads: retrieval only, alternating formats
        vocab = E.shuffle(passage.words, rng).map((wd, i) => ((i + read) % 2 ? gapItem(wd, all, rng) : meaningItem(wd, rng)));
      }
      qs = passage.questions.filter((q) => q.read === read);
    }
    const idx = E.wordIndex();
    const review = E.dueWords(learner, now, passage.words.map((w) => w.word), 6)
      .map((k, i) => (i % 2 ? gapItem(idx[k].w, idx[k].world.passages.reduce((a, p) => a.concat(p.words), []), rng) : meaningItem(idx[k].w, rng)));
    return { level: level, plan: plan, world: world, passage: passage, read: read, teach: teach, review: review, vocab: vocab,
      questions: qs.map((q) => question(q, rng)), wordCount: E.countWords(passage.paragraphs), targetWpm: E.targetWpm(level),
      previousWpm: (learner.bestWpm || {})[passage.id] || null };
  };

  E.scoreSession = function (r) { // r: {level, vocabCorrect, vocabTotal, compCorrect, compTotal, wpm}
    const vocabPct = E.pct(r.vocabCorrect, r.vocabTotal), compPct = E.pct(r.compCorrect, r.compTotal);
    const target = E.targetWpm(r.level), plausible = E.plausibleWpm(r.wpm, r.level);
    const vocabOk = vocabPct >= E.PASS_VOCAB, compOk = compPct >= E.PASS_COMP;
    const passed = vocabOk && compOk;
    // Fluency = rate WITH understanding. Speed never passes a level on its own and never blocks one.
    const fluencyMet = compOk && plausible && r.wpm >= target;
    const stars = !passed ? 0 : 1 + (fluencyMet ? 1 : 0) + (fluencyMet && vocabPct >= 90 && compPct >= 90 ? 1 : 0);
    return { vocabPct: vocabPct, compPct: compPct, wpm: Math.round(r.wpm), targetWpm: target, plausible: plausible,
      vocabOk: vocabOk, compOk: compOk, fluencyMet: fluencyMet, passed: passed, stars: stars };
  };

  E.reviewWord = function (learner, word, correct, now) {
    const cur = learner.words[word] || { box: 0, seen: 0, due: now };
    const box = correct ? Math.min(5, cur.box + 1) : 1;
    learner.words[word] = { box: box, seen: cur.seen + 1, due: now + E.SRS_DAYS[box] * DAY };
    return learner.words[word];
  };

  E.applyResult = function (learner, session, result, now) {
    const lvl = session.level, pid = session.passage.id;
    learner.attempts[lvl] = (learner.attempts[lvl] || 0) + 1;
    if (session.read) learner.reads[pid] = (learner.reads[pid] || 0) + 1;
    learner.bestWpm = learner.bestWpm || {};
    if (result.compOk && result.plausible) learner.bestWpm[pid] = Math.max(learner.bestWpm[pid] || 0, result.wpm);
    learner.history.push({ t: now, kind: session.plan.kind, level: lvl, passage: session.passage.title, read: session.read,
      vocabPct: result.vocabPct, compPct: result.compPct, wpm: result.wpm, plausible: result.plausible, passed: result.passed, stars: result.stars });
    learner.lastActive = now;
    if (result.passed) {
      learner.streak3 = result.stars === 3 ? learner.streak3 + 1 : 0;
      if (lvl >= E.MAX_LEVEL) learner.completed = true; else learner.level = lvl + 1;
      // Two 3-star levels in a row: offer the world check early instead of holding a strong reader back.
      learner.skipReady = !learner.completed && learner.streak3 >= 2 && E.planLevel(learner.level).slot < 10;
    } else { learner.streak3 = 0; learner.skipReady = false; }
    return learner;
  };
  E.acceptSkip = function (learner) {
    learner.level = E.worldOf(learner.level) * 10; learner.skipReady = false; learner.streak3 = 0; return learner;
  };

  /* ---------- Reporting (learner home + teacher dashboard) ---------- */
  E.stats = function (learner, now) {
    const lessons = learner.history.filter((h) => h.kind !== 'baseline');
    const valid = lessons.filter((h) => h.plausible && h.compPct >= E.PASS_COMP).slice(-3);
    const lastComp = lessons.slice(-5);
    const avg = (a, k) => (a.length ? Math.round(a.reduce((t, h) => t + h[k], 0) / a.length) : null);
    const base = learner.placement;
    return {
      wpm: avg(valid, 'wpm') || (base && base.wpm) || null,
      compPct: avg(lastComp, 'compPct') || (base && base.compPct) || null,
      wordsMet: Object.keys(learner.words).length,
      wordsMastered: Object.keys(learner.words).filter((k) => learner.words[k].box >= E.MASTERED_BOX).length,
      wordsDue: E.dueWords(learner, now, [], 999).length,
      levelsThisWeek: lessons.filter((h) => h.passed && now - h.t < 7 * DAY).length,
      minutesThisWeek: lessons.filter((h) => now - h.t < 7 * DAY).length * 12,
      change: base ? learner.level - base.level : 0
    };
  };
  // Returns a key (and a number where relevant); the screens turn it into words in the right language.
  E.status = function (learner, now) {
    if (!learner.placement) return { key: 'baseline', alert: true };
    if (learner.retest) return { key: 'retest', alert: false };
    if ((learner.attempts[learner.level] || 0) >= 3) return { key: 'stuck', n: learner.attempts[learner.level], alert: true };
    if (now - learner.lastActive > 5 * DAY) return { key: 'inactive', n: Math.floor((now - learner.lastActive) / DAY), alert: true };
    if (learner.completed) return { key: 'done', alert: false };
    if (learner.skipReady) return { key: 'skip', alert: false };
    return { key: 'ok', alert: false };
  };
  E.STATUS_TEXT = { baseline: 'Baseline not done', retest: 'Re-test assigned', stuck: 'Stuck: {n} tries', inactive: 'Inactive {n} days', done: 'Programme complete', skip: 'Skip-ahead ready', ok: 'On track' };
  E.statusLabel = (st) => E.STATUS_TEXT[st.key].replace('{n}', st.n);
  // One flat record per learner: what the LMS and the CSV export both use.
  E.summary = function (l, now) {
    const s = E.stats(l, now), st = E.status(l, now);
    return { learnerId: l.extId || l.id, name: l.name, classId: l.classId || null, language: l.lang || 'en', baselineLevel: l.placement ? l.placement.level : null,
      level: l.level || null, world: l.level ? E.worldOf(l.level) : null, band: l.level ? E.bandOf(l.level) : null, levelsGained: l.placement ? s.change : null,
      wordsPerMinute: s.wpm, comprehensionPct: s.compPct, wordsMastered: s.wordsMastered, wordsMet: s.wordsMet, focusSkill: l.placement ? l.placement.focus : null,
      status: st.key, statusText: E.statusLabel(st), needsAttention: st.alert, completed: !!l.completed, lastActive: new Date(l.lastActive).toISOString() };
  };
  E.toCsv = function (learners, now) {
    const rows = [['Learner', 'Class', 'Language', 'Baseline level', 'Current level', 'Change', 'Band', 'WPM', 'Comprehension %', 'Words mastered', 'Last active', 'Status']];
    learners.forEach((l) => { const m = E.summary(l, now), v = (x) => (x == null ? '' : x);
      rows.push([m.name, v(m.classId), m.language, v(m.baselineLevel), v(m.level), v(m.levelsGained), v(m.band), v(m.wordsPerMinute), v(m.comprehensionPct), m.wordsMastered, m.lastActive.slice(0, 10), m.statusText]); });
    return rows.map((r) => r.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(',')).join('\n');
  };

  // Sample class so a teacher can see the dashboard before real learners exist. Marked demo:true everywhere.
  E.demoClass = function (now) {
    const spec = [['Amahle D.', 30, 5, 0, 0], ['Sipho M.', 41, 8, 0, 2], ['Zanele K.', 25, 2, 1, 0], ['Liam P.', 22, 0, 0, 0, 4],
      ['Thandi N.', 36, 3, 2, 0], ['Kagiso R.', 12, 3, 0, 0], ['Aisha B.', 33, 1, 7, 0], ['Daniel V.', 0, 0, 0, 0]];
    return spec.map((s, i) => {
      const l = E.newLearner(s[0], now - 50 * DAY); l.id = 'demo' + i; l.demo = true;
      const base = s[1], gain = s[2], idle = s[3];
      if (!base) { l.lastActive = now - 9 * DAY; return l; }
      const wpm0 = E.targetWpm(base) - 6 + i * 2;
      E.applyPlacement(l, { level: base, vocab: base + 4, speed: base - 3, comp: base, wpm: wpm0, compPct: 68 + i, focus: 'speed' }, now - 48 * DAY);
      for (let g = 0; g < gain; g++) {
        const t = now - (idle + (gain - g) * 5) * DAY;
        l.history.push({ t: t, kind: 'lesson', level: base + g, passage: 'Sample', read: (g % 3) + 1, vocabPct: 80 + ((g * 7 + i) % 20),
          compPct: 75 + ((g * 5 + i * 3) % 25), wpm: wpm0 + g * 3, plausible: true, passed: true, stars: 1 + ((g + i) % 3) });
        l.words['demo' + i + g] = { box: 4, seen: 4, due: now + 3 * DAY };
      }
      l.level = base + gain; l.lastActive = now - idle * DAY;
      if (s[5]) l.attempts[l.level] = s[5];
      l.streak3 = s[4]; l.skipReady = s[4] >= 2;
      return l;
    });
  };
})(typeof window !== 'undefined' ? window : globalThis);
