# Learning design

This note explains the teaching principles behind Peak Reader and points to the exact rule in the code that carries each one out. It is written so that a teacher can judge the approach and a developer can change it safely.

## The model of reading it is built on

Reading comprehension depends on two things together: recognising the words on the page (decoding) and understanding language (vocabulary, sentences, background knowledge). This is the "Simple View of Reading" (Gough & Tunmer, 1986). Fluency is the bridge between the two: when word reading is quick and effortless, attention is free for meaning (LaBerge & Samuels, 1974).

Peak Reader works on **vocabulary, fluency and comprehension**, the three areas a screen-based programme can teach well. It does **not** teach phonics. A learner who scores at the bottom of the check-in on all three parts may have a decoding difficulty, and should be assessed by a teacher rather than left on Level 1.

## Principles and where they live

| Principle | What the app does | Where |
|---|---|---|
| **Teach at the right level.** Learning is fastest just beyond what a learner can already do alone (Vygotsky's zone of proximal development; Krashen's comprehensible input). | The check-in adapts: vocabulary items step up after a right answer and down after a wrong one, with smaller steps each time the direction changes. Reading passages move up or down a band based on the first score. | `engine.js`: `vocabAnswer`, `vocabEstimate`, `nextBand` |
| **When unsure, start a little easy.** Early success builds confidence; texts where too many words are unknown cannot be learned from (Nation: about 95–98% of words must be known to learn the rest from context). | Start level is the middle of the three skills, capped at 10 levels above the weakest. Strong readers are not held back because skip-ahead exists. "I'm not sure" is offered so guessing does not inflate placement. | `place`, `acceptSkip` |
| **Teach words directly, in context, more than once.** Useful general-purpose words ("tier 2", Beck, McKeown & Kucan) are learned through a clear definition, an example in real text, and repeated use in new contexts. | Five words are taught before the text is read: child-friendly definition, the sentence from the text, word parts where helpful, and audio. Practice asks for the meaning in context and then for the word in a new sentence. The learner then meets the words again in the text. | `session.js`: `teach`, `runItems`; content `words` |
| **Retrieval practice.** Recalling something strengthens memory more than re-reading it (Roediger & Karpicke, 2006). | Every later read of a text starts with a quiz on its words without showing the definitions again. Each world ends with a mixed quiz on all 15 words. | `buildSession` (read 2, read 3, checkpoint) |
| **Spaced review.** Practice spread over growing gaps is remembered far longer than massed practice (Cepeda et al., 2006). | Each word sits in a Leitner box. A correct answer moves it up and lengthens the gap (next session, 1, 3, 7, 14 days); a miss sends it back to the start. Due words open the next lesson as a warm-up and can be reviewed any time in "My words". | `reviewWord`, `dueWords`, `SRS_DAYS` |
| **Repeated reading builds fluency.** Re-reading the same text several times improves rate, accuracy and understanding, and the gain carries to new texts (Samuels, 1979; National Reading Panel, 2000). | Each text is read three times across a world. The learner sees their own best rate on that text and a goal, never other learners' rates. | `planLevel`, `buildSession` (`read`, `previousWpm`) |
| **Fluency means rate with understanding.** Speed without comprehension is skimming. | Words per minute only counts if the comprehension goal is also met, and a rate far above the goal is flagged as skimming and ignored. Speed earns stars but cannot pass or fail a level. There is no on-screen clock. | `scoreSession`, `plausibleWpm` |
| **Read with a purpose.** Good readers set a goal before reading and adjust how they read to it. | Each read is introduced with a purpose: get the gist, read closely for reasons and details, then consider the writer's message. The questions match that purpose. | `session.js`: `PURPOSE`; content `read: 1/2/3` |
| **A range of comprehension skills.** Literal recall alone does not make a reader. | Questions are tagged: find it in the text, read between the lines, word meaning, order and cause, main idea, author's purpose. Higher-order types are weighted towards the second and third reads. | content `type`; `QTYPE` |
| **Answers must be grounded in the text.** | The text stays visible while answering. Every question stores the sentence that proves the answer; after each answer that sentence is highlighted. | `ask`, `passageView`; content `evidence` |
| **Feedback should be immediate, specific and useful** (Hattie & Timperley, 2007; Shute, 2008). | A right answer gets the reason, not just a tick. A first wrong answer gets a pointer to the evidence and a second attempt (answer-until-correct), then the explanation. Missed vocabulary items come back once more before the reading. | `ask`, `runItems` |
| **Mastery before moving on** (Bloom, 1968). | A level is passed at 80% on words and 75% on understanding, counted on first attempts only. A failed level is repeated with the next set of questions, so the retry is new work on a now-familiar text. | `PASS_VOCAB`, `PASS_COMP`, `applyResult` |
| **Motivation through competence and autonomy, not pressure** (Deci & Ryan). | Progress is shown against the learner's own baseline. Feedback names what was done well and the next step. There are no lives, countdowns, streak penalties or class rankings. Learners choose when to review words and whether to take a skip-ahead. | `summary`, home screen |
| **Reduce barriers to the text itself.** | Adjustable text size and spacing, a clear typeface designed for reading (Lexend), short line length, high contrast, read-aloud for instructions and vocabulary, keyboard access. | `css/app.css`, `ui.js` |
| **Pictures and motion must serve the text** (Mayer's multimedia principles: related visuals help, decoration next to the text distracts). | Doodles and world scenes set the topic before reading. Animation is used where it carries meaning: a new word builds letter by letter, word parts appear as separate chips, the evidence sentence is marked like a highlighter. Nothing moves beside the text during the timed read. | `art.js`, `session.js` |
| **Learn to read in the home language.** | Two full tracks, English and Afrikaans. The Afrikaans texts, words and baseline were written in Afrikaans rather than translated, and word-part teaching uses Afrikaans word building (compounds, prefixes, suffixes). | `content/af/`, `baseline-content-af.js` |
| **Assessment should inform teaching.** | The teacher sees growth from baseline, each skill separately, the focus skill, and flags for learners who are stuck or inactive, and can respond: change the level, re-test, send a message. | `status`, `stats`, `teacher.js` |

## Content rules

Every programme text follows the same rules, enforced by `tests/validate-content.js`:

- Length rises by world, from 40–70 words in World 1 to 350–430 in World 10.
- Five taught words per text; each has a definition simpler than the word, three wrong definitions, the exact sentence from the text, and a new sentence with a gap.
- Twelve questions per text, four for each read, each with four options, an exact evidence quote and a one-sentence explanation.
- Each world mixes stories and information texts. Information texts use well-established facts only.

## What still needs evidence

These settings are reasoned starting points and should be checked against real learner data:

1. **Level of each text and baseline item.** Levels were assigned by judgement (length, sentence complexity, word difficulty). After a few hundred learners, items that are much easier or harder than their level should be moved.
2. **Words-per-minute goals.** The line from 52 to 200 words a minute follows the general shape of published reading-rate norms, but those norms are mostly for oral reading by first-language readers. Goals for silent reading by additional-language learners should be set from the school's own results.
3. **Pass marks.** With four comprehension questions, 75% means three of four. More questions per read would make the decision more reliable.
4. **Placement accuracy.** The starting level should be compared with teacher judgement and a recognised benchmark assessment for a sample of learners.
5. **Two languages, one scale.** Level 40 in Afrikaans and Level 40 in English were set by the same judgement rules but have not been compared. The same words-per-minute goals are used for both languages; Afrikaans has longer compound words, so its goals may need to be lower.
6. **Learners in a home-language track that is not their home language.** Many learners take English Home Language as an additional language. Definitions in their own language would likely help at the lowest levels and are worth testing.

## Sources

- Beck, I., McKeown, M. & Kucan, L. (2013). *Bringing Words to Life: Robust Vocabulary Instruction* (2nd ed.).
- Bloom, B. (1968). Learning for mastery. *Evaluation Comment*, 1(2).
- Cepeda, N. et al. (2006). Distributed practice in verbal recall tasks. *Psychological Bulletin*, 132(3).
- Deci, E. & Ryan, R. (2000). The "what" and "why" of goal pursuits. *Psychological Inquiry*, 11(4).
- Gough, P. & Tunmer, W. (1986). Decoding, reading, and reading disability. *Remedial and Special Education*, 7(1).
- Hattie, J. & Timperley, H. (2007). The power of feedback. *Review of Educational Research*, 77(1).
- LaBerge, D. & Samuels, S. J. (1974). Toward a theory of automatic information processing in reading. *Cognitive Psychology*, 6(2).
- Mayer, R. (2009). *Multimedia Learning* (2nd ed.).
- Nation, I. S. P. (2013). *Learning Vocabulary in Another Language* (2nd ed.).
- National Reading Panel (2000). *Teaching Children to Read*.
- Roediger, H. & Karpicke, J. (2006). Test-enhanced learning. *Psychological Science*, 17(3).
- Samuels, S. J. (1979). The method of repeated readings. *The Reading Teacher*, 32(4).
- Shute, V. (2008). Focus on formative feedback. *Review of Educational Research*, 78(1).
