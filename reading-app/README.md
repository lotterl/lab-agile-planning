# Peak Reader

An adaptive reading programme for schools: a baseline assessment places each learner on a level from 1 to 100, then every level builds vocabulary, reading fluency and comprehension. Teachers follow progress on a class dashboard.

It runs in any modern browser with no install and no build step.

## Run it

Open `index.html` in a browser, or serve the folder:

```
npm start        # http://localhost:8080  (uses python3 -m http.server)
npm test         # 13 tests of the learning engine and content
npm run validate # checks every content file against the content rules
```

To explore quickly: add a learner name, do the check-in, play a level. For the teacher view choose **Teacher dashboard**, then **Load sample class**.

## What is in the folder

| Path | What it is |
|---|---|
| `index.html` | The single page that loads everything |
| `css/app.css` | Design tokens and components |
| `js/engine.js` | The learning rules: placement, level plan, scoring, spaced review, teacher statistics. No screen code, fully tested |
| `js/baseline-content.js` | Baseline assessment items (30 graded vocabulary items, 5 graded passages) |
| `content/world-01.js` … `world-10.js` | Programme content: 10 worlds × 3 texts, each with 5 taught words and 12 questions |
| `js/ui.js`, `learner.js`, `session.js`, `teacher.js`, `app.js` | Screens |
| `tests/` | Engine tests and the content validator |
| `docs/learning-design.md` | The educational principles and exactly where each one lives in the app |

## How the programme works

1. **Check-in (about 15 minutes).** An adaptive vocabulary test (12 items that get harder or easier), then one or two timed passages with questions. Each skill gets its own level; the starting level is the middle of the three, held within 10 levels of the weakest.
2. **Levels.** 100 levels in 10 worlds. Nine lessons and one world check per world. A lesson is: warm-up review of words that are due → meet 5 new words → practise them → read the text (timed quietly) → 4 questions answered with evidence from the text.
3. **Three reads.** Each text is read three times across a world, each time with a different purpose and different questions (gist → close reading → author's message).
4. **Passing.** 80% on words and 75% on understanding, counted on first tries. Reading speed earns stars but never passes or blocks a level by itself. A failed level is retried with fresh questions.
5. **Skip-ahead.** Two 3-star levels in a row unlock the world check early.
6. **Teacher dashboard.** Baseline vs current level, words per minute, understanding, words mastered, last activity, and flags for learners who are stuck (3+ tries), inactive (5+ days) or have not done the baseline. The teacher can override a level, assign a re-test, send a message, keep notes, and export a CSV for the gradebook.

## Accessibility and UX

- Text size and letter/line spacing controls on every learner screen, remembered per learner.
- Read-aloud for sentences and new words (uses the browser's built-in speech; hidden where unavailable). It is deliberately not offered on the timed text.
- Full keyboard use; number keys 1–4 choose an answer; visible focus; colour is never the only signal (right and wrong also differ by border style and wording).
- No countdown clocks. Reading is timed in the background and time on another tab is not counted.
- Works from phone width to desktop; respects reduced-motion settings.

## Known limits (read before using with a real class)

- **Data stays on one device.** Progress is saved in the browser's local storage. The teacher dashboard therefore only shows learners who used the same device and browser, and there is no login. For real classroom use this needs a server with accounts, and a link to the school LMS (roster and single sign-on via LTI 1.3 or OneRoster, marks pushed to the gradebook). The engine is separate from storage so this can be added without changing the learning rules.
- **Learner data and consent.** Before storing children's data on a server, the school must meet POPIA requirements (consent from a parent or guardian, minimal data, access control).
- **Content volume.** There are 30 programme texts (three per world). That is enough to run all 100 levels, but learners in the same world see the same three texts. A full programme needs several times more texts per world so the three reads can be spread out and retries get a new text. Adding one is a data-only change; `npm run validate` checks it.
- **Calibration.** Text levels, item levels, pass marks and the words-per-minute goals (52 at level 1 rising to 200 at level 100) are reasoned first settings, not measured ones. They should be adjusted using real learner results, and compared against a recognised benchmark assessment before the level is reported to parents.
- **Decoding is assumed.** The programme teaches vocabulary, fluency and comprehension. It does not teach phonics. Learners who cannot yet sound out simple words need a phonics programme first; the lowest levels will show this quickly (see the learning design note).
- **Content review.** The texts and questions were written for this build and machine-checked for structure. A teacher should read each text and its answers before classroom use.
- **Fonts.** The Lexend typeface loads from Google Fonts; offline, the app falls back to the device's system font.
