// Validates world content files. Usage: node tests/validate-content.js [content/world-01.js ...]
// With no arguments it checks every file in content/ and requires all 10 worlds.
const fs = require('fs');
const path = require('path');

const RANGES = { 1: [40, 70], 2: [60, 100], 3: [90, 130], 4: [120, 160], 5: [150, 195], 6: [180, 235], 7: [220, 275], 8: [260, 320], 9: [300, 370], 10: [350, 430] };
require(path.join(__dirname, '..', 'js', 'engine.js'));
const DOODLES = globalThis.RP.engine.DOODLES;
const TYPES = ['literal', 'inference', 'vocab', 'sequence', 'main', 'purpose'];

function validateWorld(w, errs) {
  const tag = (w.lang || 'en') + ' world ' + w.world;
  if (!RANGES[w.world]) return errs.push(tag + ': world must be 1-10');
  if (!w.name || !w.topic) errs.push(tag + ': needs name and topic');
  if (!Array.isArray(w.passages) || w.passages.length !== 3) return errs.push(tag + ': needs exactly 3 passages');
  const [lo, hi] = RANGES[w.world];
  w.passages.forEach((p, pi) => {
    const t = tag + ' passage ' + (p.id || pi);
    const want = 'w' + String(w.world).padStart(2, '0') + '-' + 'abc'[pi];
    if (p.id !== want) errs.push(t + ': id should be ' + want);
    if (!p.title) errs.push(t + ': needs title');
    if (!['story', 'info'].includes(p.genre)) errs.push(t + ': genre must be story or info');
    if (!DOODLES.includes(p.doodle)) errs.push(t + ': doodle must be one of ' + DOODLES.join(', '));
    if (!Array.isArray(p.paragraphs) || !p.paragraphs.length) return errs.push(t + ': needs paragraphs');
    const text = p.paragraphs.join(' ');
    const n = text.trim().split(/\s+/).length;
    if (n < lo || n > hi) errs.push(t + ': ' + n + ' words, wanted ' + lo + '-' + hi);
    if (/[“”‘’]/.test(JSON.stringify(p))) errs.push(t + ': use straight quotes only');
    const inPara = (s) => p.paragraphs.some((para) => para.includes(s));

    if (!Array.isArray(p.words) || p.words.length !== 5) errs.push(t + ': needs exactly 5 words');
    (p.words || []).forEach((wd) => {
      const wt = t + ' word "' + wd.word + '"';
      for (const k of ['word', 'pos', 'def', 'context', 'gap']) if (!wd[k]) errs.push(wt + ': missing ' + k);
      if (!wd.context || !wd.gap) return;
      if (!inPara(wd.context)) errs.push(wt + ': context is not an exact sentence from the passage');
      const stem = wd.word.toLowerCase().slice(0, Math.max(3, wd.word.length - 2));
      if (!wd.context.toLowerCase().includes(stem)) errs.push(wt + ': context does not contain the word');
      if ((wd.gap.match(/___/g) || []).length !== 1) errs.push(wt + ': gap needs exactly one ___');
      if (wd.gap.toLowerCase().includes(stem)) errs.push(wt + ': gap sentence gives the word away');
      if (inPara(wd.gap.replace('___', wd.word))) errs.push(wt + ': gap must be a NEW sentence');
      if (!Array.isArray(wd.distractors) || wd.distractors.length !== 3 || new Set([wd.def, ...wd.distractors]).size !== 4) errs.push(wt + ': needs 3 distinct wrong definitions');
    });

    if (!Array.isArray(p.questions) || p.questions.length !== 12) errs.push(t + ': needs exactly 12 questions');
    const perRead = { 1: 0, 2: 0, 3: 0 };
    (p.questions || []).forEach((q, qi) => {
      const qt = t + ' q' + (qi + 1);
      if (!(q.read in perRead)) errs.push(qt + ': read must be 1, 2 or 3'); else perRead[q.read]++;
      if (!TYPES.includes(q.type)) errs.push(qt + ': bad type ' + q.type);
      if (!q.q || !q.explain) errs.push(qt + ': needs q and explain');
      if (!Array.isArray(q.options) || q.options.length !== 4 || new Set(q.options).size !== 4) errs.push(qt + ': needs 4 distinct options (first is correct)');
      if (!q.evidence || !inPara(q.evidence)) errs.push(qt + ': evidence must be an exact quote from one paragraph');
    });
    for (const r of [1, 2, 3]) if (perRead[r] !== 4) errs.push(t + ': read ' + r + ' has ' + perRead[r] + ' questions, wanted 4');
  });
}

function load(files) {
  const worlds = [];
  global.RP.addWorld = (w) => worlds.push(w);
  for (const f of files) { delete require.cache[path.resolve(f)]; require(path.resolve(f)); }
  return worlds;
}

if (require.main === module) {
  const dir = path.join(__dirname, '..', 'content');
  const args = process.argv.slice(2);
  const list = (d) => (fs.existsSync(d) ? fs.readdirSync(d).filter((f) => /^world-\d+\.js$/.test(f)).map((f) => path.join(d, f)) : []);
  const worlds = load(args.length ? args : list(dir).concat(list(path.join(dir, 'af'))));
  const errs = [];
  worlds.forEach((w) => validateWorld(w, errs));
  if (!args.length) for (const lang of ['en', 'af']) for (let i = 1; i <= 10; i++) if (!worlds.some((w) => (w.lang || 'en') === lang && w.world === i)) errs.push(lang + ' world ' + i + ' is missing');
  if (errs.length) { console.error(errs.join('\n')); console.error('\n' + errs.length + ' problem(s)'); process.exit(1); }
  console.log('OK: ' + worlds.length + ' world(s) valid');
}
module.exports = { validateWorld, load, RANGES };
