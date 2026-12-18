# Forward Quest: Grade 8 ELA

Gamified daily mini-lessons and Forward Exam practice. Pure HTML/CSS/JavaScript, with no build step, no logins, and no database.

## Try it on your computer
Double-click `index.html`. It opens in your browser and works right from the folder.

## Put it on GitHub Pages
1. Create a new **public** repository on GitHub (for example, `forward-quest`).
2. Click **Add file → Upload files** and drag in everything inside this folder: `index.html`, `README.md`, and the `css`, `fonts`, and `js` folders. Keep the folder structure.
3. Click **Commit changes**.
4. Go to **Settings → Pages**. Under "Branch," choose `main` and `/ (root)`, then click **Save**.
5. After about a minute, your link appears at the top of that page: `https://YOUR-USERNAME.github.io/forward-quest/`

To update later, upload the new files to the same repository. They replace the old ones.

## How it works in class
- Students type their name and pick any quest. Quests stand alone and can be done in any order.
- **Saving is optional.** Students can play without saving, or use a save slot or progress code (see below).
- **Teacher View** (top-right button) shows the progress for that tab: quests finished, first-try accuracy, accuracy by Wisconsin standard, strengths, skills to practice, and the distractor trap the student falls for most. Check it, or the Results screen, before students close the tab.
- The only sound is **Read Aloud** (browser text-to-speech). It works best in Chrome.

## Bellringer format (10–15 minutes)
Every regular session follows the same timed shape. Students can still pick any session in any order.

1. **🏋️ Grammar Gym (about 2 min):** 4 quick reps, one each on 4 skills. All 25 Grade 8 skills rotate through the 12 bellringer sessions, and 23 of them appear twice. The skills cover verb voice, the five verb moods, shifts in voice, mood and tense, modal verbs, commas, dashes, ellipses, spelling, capitalization, context clues, roots, connotation, figurative language, formal style, claims, counterclaims, transitions, precise words, and introductions and conclusions. They are based on Wisconsin's 2020 L.8.1–L.8.6 standards. Wisconsin's grade 8 standards do not include verbals, so the game no longer teaches them.
2. **💬 Test Talk (about 1 min):** 6 flip cards with words Forward questions use (72 words in all), then a 2-question check. When those words appear in that session's questions, they glow and can be tapped for the meaning.
3. **📘 Learn → 📖 Read → 🎯 Practice (7–10 min):** 4–5 core questions. The other questions are optional ★ bonus.
4. **🏆 Results**, then an optional **🕹️ Bonus Game** (2 min) for students who finish early.

**✍️ Writing Days** (4, 6, 10, 12, 17) are a single Forward-style short write (15–20 min). Teachers can skip them, because their key skills (claims, counterclaims, transitions, precise words, intros and conclusions, and the prompt vocabulary) are also practiced in the bellringer sessions.

Teacher View shows Grammar Gym results by skill and Test Talk results, and it counts the Gym toward the reporting-category levels. The Study Vault has the full skill list and glossary, and the Arcade has Grammar Gym and Test Talk games.

## 📅 Daily Plan + learning built into the texts (v5)
A 25-day, 5-week bellringer calendar (about 10 minutes a day) sits at the top of the Session Map. The whole class does the same day, set by the class link (`?day=17`) or by tapping the day.

**Built so far:**
- **Week 1:**
  - Days 1–2: A Lasting Impact, ¶1–4 / ¶5–9
  - Day 3: Language Lab A. It has no passage, so the warm-up uses two Grammar Gym skills (capitalization; intros and conclusions) that none of its questions test.
  - Days 4–5: A New Kind of Banknote, ¶1–5 / ¶6–11. Its subheadings fold with their paragraphs.
- **Week 2:**
  - Days 6–7: AI: Two Views. Day 6 reads only Passage 1 (Passage 2 folds away under its title). Day 7 reads Passage 2 and has every question that compares the two.
  - Days 8–9: Taking on Water (writing). Day 8 "Plan" practices a claim, details, and a counterclaim (no Bonus badge that day, since those are the main questions). Day 9 "Draft" writes the paragraph in the Writing Studio.
  - Day 10: Dulce et Decorum Est I. Poems mark words and Craft Lens lines by stanza (`st: [n]` in `js/data/weave.js`).
- **Week 3:**
  - Day 11: Dulce et Decorum Est II. Questions 1–4 are about Owen's poem, so students reread it first. Then they read Jessie Pope's poem in the other tab for Questions 5–6. Pope's poem is one stanza, so its entries say "the poem" (`where:` in `js/data/weave.js`).
  - Days 12–13: Two Poets, Two Views (writing). Plan = topic sentence + evidence questions; Draft = the compare paragraph.
  - Days 14–15: Creativity (writing, no passage). Plan = topic sentence, details, transitions; Draft = the informative paragraph (the narrative write is an optional ⭐).
  - Writing days and Language Lab days warm up with Grammar Gym skills set per day (`gym:` in the calendar), chosen so they never practice a Plan question's exact task.
  - A lock can list several questions (`lock: ['L8-4', 'L9-1']`): the lesson opens only after all of them are answered. Some Dulce lessons from Day 10 stay locked until Day 11's questions are done, because they would give away Day 11 answers.
- **Week 4:**
  - Day 16: Language Lab B (all 9 questions; Grammar Gym warm-up on dashes and modal verbs, which none of its questions test).
  - Days 17–18: The Open Boat, ¶1–9 / ¶10–17.
  - Days 19–20: The Open Boat short write. Plan = theme + evidence questions; Draft = the relationship-and-theme paragraph.
  - A lock only counts once its question's day has arrived. So the Open Boat "brotherhood" lessons are open on Days 17–18 but lock on Day 19 (whose evidence question is about the men's bond) until it is answered.

- **Week 5:**
  - Day 21: Language Lab C (Gym warm-up: roots, tense shifts). Day 22: Language Lab D (Gym: spelling, context clues).
  - Day 23: Research Lab. Students skim "Guardians of the Great Lakes", which now has Word Help and Craft Lens (comma after an introduction, passive voice, quotation marks for a special term, capitalizing names).
  - Day 24: Mystery Prompt, Plan only (which kind of writing + finding the requirements). The mystery short write itself stays in the full Writing Day.
  - Day 25: 🎭 Dress Rehearsal = Session 16, Lights on the Lake (a new paired story + article), all 8 questions. Test-Day Mode turns on by itself (`rehearsal: true` in the calendar): no warm-up, word help, Craft Lens, strategy cards or Teach me, just Read → Practice → Results. Test-Day Mode turns back off on the Results screen (and when the student opens any other day), unless they had turned it on themselves.
  - Day 25 Results add a 🎭 Dress Rehearsal Debrief: a lesson for each question missed on the first try, plus three test-day reminders.
  - Session 16 now has Teach me lessons, plus Word Help and Craft Lens in the story. Students see them in the full session and in the debrief, never during the rehearsal itself. The Craft Lens cards that touch a question stay locked until it is answered.

**Full audit (after Week 5):**
- Every question was checked by script: exactly the right number of correct answers, a "why" and a trap for every wrong choice, no duplicate choices, every quoted line found in its passage with the right paragraph number, and every DPI trap code valid. Every session and every day was played start to finish (right answers, misses and retries) with no errors.
- Standards codes were checked against the Wisconsin Standards for ELA (2020). Three were adjusted: verb tense is L.8.5.c (the wording of that standard names voice and mood shifts, but DPI's practice test answer key lists its verb tense question there, so the game follows the key), connotation is now L.8.3, and Grammar Gym "Introductions & Conclusions" is now W.8.3.a.
- Daily Plan: a progress bar (days done out of 25), a 🏅 on each finished week (with confetti and a message on the day that finishes it), a gold Dress Rehearsal card, and a gentle glow on today's day. Motion turns off with the reduced-motion setting.
- Teacher View starts with a 📅 Daily Plan card: 25 day chips (green = done) and the Dress Rehearsal first-try score.
- Pop-up messages now stack (up to 3) instead of covering each other.
- The welcome screen and map tips now describe the Daily Plan (Warm-Up → Read → Practice → Results).

Every Session 1, 2, 3, 5, 7, 8, 9, 11, 13, 14, 15 and 16 question, and every multiple-choice question on Writing Days 4, 6, 10, 12 and 17, now has its own 📘 Teach me lesson, in Daily Plan days and in the full sessions too. For grammar and writing questions (Language Lab A), the lesson teaches the rule itself, since the rule is the skill being tested; it still never uses the question's sentence. A day without part labels (like Day 3) shows "Full session" on the map because it covers the whole session.

A woven day runs: **🏋️ Warm-Up** (2 grammar reps on real sentences from today's paragraphs + 💬 the Test Talk words in today's questions) → **📖 Read** today's paragraphs (other days' paragraphs fold away) → **🎯 Practice** today's questions → **🏆 Results** with a *Next: Day N* button. There is no Learn step on these days: the teaching is inside the reading and the questions instead.

- **📖 Word Help:** hard words in the passage have a faint dotted underline. Tap one for its meaning *in this passage* plus the context clue that proves it. Phones get a bottom sheet. Esc closes it.
- **🔍 Craft Lens:** a switch at the top of the passage. It marks sentences that show a grammar or craft skill (mood, voice, commas, transitions, figurative language, connotation, mood shift). Each card explains the skill with the real sentence and has a 1-question "Try it" (+10 coins the first time).
- **📘 Teach me:** a button inside each practice question that opens a short lesson on the skill, with a strategy and an example from a **different** text. It's free (no coins lost) and logged for the teacher.
- **Quick lesson after a miss:** the same skill lesson appears under the miss feedback.
- **Glowing test words:** every Test Talk word that appears in any question glows and opens a pop-up.
- **No answer giveaways:** a word or sentence that a not-yet-answered question is about stays locked. Word Help shows only a strategy hint, and the Craft Lens doesn't mark the sentence. Both unlock the moment the question is answered.
- **Test-Day Mode hides all of it.**
- **Teacher View → 📘 Learning Built Into the Texts:** words looked up, Craft Lens lessons, "Try it" accuracy, Teach me use, quick lessons opened, and days finished. Progress codes keep the counts (not the word lists).
- **Class link:** Teacher View → *Today's Class Link* has a **Day** menu.
- **Files:** `js/data/weave.js` (words, craft sentences, skill lessons, the calendar) and `js/weave.js` (the engine), plus `css/weave.css`. To weave another passage, add `FQ.weave.words[id]`, `FQ.weave.craft[id]` and `FQ.weave.teach` entries, then give its days `pid`, `paras` and `items`.

## 🎓 Skill Coach (tutoring for one skill at a time)
Open it from the **Skill Coach** card on the Session Map, or from **🎯 What to Practice** on any Results page (it has a "◀ My Results" button to go back). The Rewards setting never locks it.
- **1. Find the weak spot.** *Find My Skills* asks 12 quick questions, one per tested area (about 6 minutes). After that, the Coach also uses every session answer and Grammar Gym rep to pick what's next. The big yellow **Do This Next** card always names one skill and says why.
- **2. Teach one small thing.** Each skill has a short lesson: one idea, three steps, an "Ask yourself" question, and a worked example. Students think first, then tap to see the thinking and the answer.
- **3. Fade the help.** First question: a hint. Second: a smaller hint (the "Ask yourself" line). Then **on your own**.
- **4. New questions.** On their own, students need **3 right** to earn **✅ Got it**. Two misses send them back to the lesson for a fresh start. Students pick an answer, then tap **😎 I'm sure** or **🤔 Not sure**.
- **5. Bring it back later.** Three warm-ups after "Got it," a question they haven't seen shows up in the Warm-Up. Right = **💎 It stuck**. Wrong = back to learning.
- **In the Warm-Up:** at most one Coach question *replaces* one grammar rep (so days don't get longer): a later check first, then an "on your own" question, then a question for the weakest skill with an "Ask yourself" hint. There are none in Test-Day Mode or on the Dress Rehearsal.
- **Also:** 🪤 *Beat My Trap* (5 questions, 3 on the student's most common trap) and 📝 *Score the Paragraph* (9 original sample paragraphs at 1, 2, and 3 points for argument, informative, and narrative; students score each one, see why, then pick the most important fix). It can't grade a student's own writing.
- **Questions:** 20 skills. 84 new, original questions (8 each for evidence, theme/summary, text structure, point of view/tone, judging arguments, comparing texts and media, revising, narrative writing, and research, plus 4 each for connotation, ellipses, and capitals). The grammar and word skills also use the Grammar Gym questions. The full list with answers is `Skill-Coach-Questions-to-Review.html` (next to the zip, not in the game). To pull a question, add `off: true` to it in `js/data/coach.js`.
- **Teacher View → 🎓 Skill Coach:** every skill as *reteach*, *watch*, or *fine*, a **Next step: Reteach ...** line, and how sure the student was (*sure but wrong* is the one to watch). **👥 Make Class Groups from Save Codes:** paste many students' codes at once and get students grouped by the skill to reteach, plus each student's top trap. Nothing is sent anywhere. *Reteach* = under 60% on the first try (3+ answers), 0 of 2, or missed in Find My Skills.
- **Saving:** Coach progress goes in save slots and in save codes (older codes still load).
- **Files:** `js/data/coach.js` (lessons, questions, sample paragraphs), `js/coach.js` (screens and logic), `css/coach.css`.
- **⏩ Prove it:** if a student got a skill right in Find My Skills, they can skip the lesson and hints and go straight to "3 on my own."

## 📐 Blueprint check + 🌎 Spanish word help
- **Blueprint check:** the game's questions were counted against DPI's *Forward Exam ELA Blueprint* (Grade 8: Reading 24 points, Writing/Language 28, 52 total) and DPI's Grade 8 practice test answer key.
  - **Question types match closely.** DPI's 22 sample questions (not counting the 2 short writes) are about 45% single choice, 23% select-two, 14% Part A/B, 9% hot text, 9% dropdown, and 5% sort. The game (with the 3 new questions) is 46% single, 19% select-two, 10% Part A/B, 16% dropdown, 6% hot text, and 4% sort.
  - **Hardness:** DPI's sample is mostly DOK 2, with a few DOK 3. The game has a little more ⭐ Challenge (DOK 3) practice on purpose.
  - **Gap filled:** R.8.7 (comparing print, audio, video, and pictures) is in the blueprint, but no lesson questions covered it. Session 16 now has 3 teacher-made ★ Bonus questions on it (L16-9 to L16-11), with a 🎬 Media Match strategy card. Bonus questions don't change session scores, and the Day 25 Dress Rehearsal still has its 8 questions.
  - **More than the blueprint:** Language Conventions gets extra practice (the blueprint gives it 4–6 points). That's on purpose: these are quick wins, and the warm-ups drill them.
  - **Teacher View → 📐 Practice vs. DPI's Blueprint** shows each reporting category's point range on the real test next to the number of practice questions in the game.
- **🌎 Spanish word help** (♿ Access → "Spanish word help · Ayuda en español"; saved on that computer):
  - Adds a Spanish word and a short Spanish meaning to flipped Test Talk cards, Test Talk words tapped in questions, and passage Word Help.
  - A 🔊 español button reads it with a Spanish voice, if the computer has one.
  - Words locked in a practice question show no Spanish until the student answers it.
  - Also adds Spanish to the yellow 👉 directions at the top of each step, to every trap card after a wrong answer, and to the 🪤 Trap Guide. Button names stay in English, as they appear on screen.
  - No passage text or question is translated, so the test practice stays in English.
  - Translations are teacher-made, in `js/data/spanish.js`.
- **Review list:** `New-Content-to-Review-Media-and-Spanish.html` (next to the game folder) lists the 3 new questions and all 193 Spanish entries.
- **Files:** `js/data/spanish.js`, `js/align.js`, `css/align.css`.

## ⚡ Pace & effort (for bored, rushing, and struggling students)
Built after test runs that played the game as three kinds of students.
- **Rushing:**
  - **Slow-down card:** 3 wrong guesses in a row, each under 5 seconds, show a friendly 🐢 "Slow down a little" card.
  - **Quick retries pay less:** a lucky retry in under 3 seconds pays +25 instead of +50.
  - **Read step reminder:** pressing "I'm done reading" in under 20 seconds shows one reminder to read the title, first paragraph, and last paragraph. Pressing it again goes on.
  - **Evidence Lock:** opening it no longer pays coins. Highlight coins come only from the Evidence Hunt after answering.
  - **Writing:**
    - Filler (the same word over and over, keyboard mashing, or fewer than 2 sentences) can't be scored.
    - Full coins start at 80 words.
    - The 3-point model opens only after the student submits their own paragraph. Models in the Study Vault also show only for writes the student has already submitted.
- **Struggling readers:**
  - **🔊 Auto read-aloud** (♿ Access): reads each question, its choices, and the short feedback out loud automatically.
  - **Shorter feedback:** a wrong answer shows the trap and one short "why." The mini-lesson and strategy sit under **📘 Tell me more**.
  - **More ways to unlock the games** (Learn first mode): get a skill to ✅ Got it in the Skill Coach, or fix 3 old mistakes in Warm-Up review.
  - **Review list:** it keeps the newest 8 misses so it can shrink. Older misses still show up as weak skills in the Skill Coach.
- **Strong students:**
  - **⏩ Skip buttons** for Test Talk cards ("I know these words") and mini-lesson slides ("I know this"). Both go straight to the Quick Check, so the student still has to show it.
  - **🧠 Expert Round:** after an 80%+ session, there are 2 optional "Name the trap" questions about wrong choices from questions the student already got right (+40 coins each). The right answer is the trap the question writer gave that choice, and the explanation shown is that choice's own "why." It is hidden in Test-Day Mode.
- **Teacher View → ⚡ Effort Check:** fast guesses, locks opened without a clue, filler writing blocked, and quick reads. It flags "looks rushed" when 30% or more of 10+ answers were fast guesses. This travels in progress codes.
- **Files:** `js/pace.js`, `css/pace.css`.
## Saving progress (5 save slots + progress codes)
- **Save slots:** after typing a name, students pick one of 5 slots, or *Play without saving*. Progress saves automatically to that slot on **this Chromebook's browser** (localStorage). Students on a shared login should delete their slot when finished. The 💾 button in the top bar lets students switch slots or get a code.
- **Progress codes:** 🔑 *Get my progress code* creates a code starting with `FQ2.` (older `FQ1.` codes still load) that works on **any** computer. Students paste it under *Load a Code* on the home screen. The code holds stars, answers, Grammar Gym and Test Talk results, coins, critters, shop items, the review list, and boss and surgeon records. It does not hold paragraph text. Teachers can collect codes (for example, in a Google Form) to track progress over time.
- **Shared Chromebooks:** typing a *different* name on the home screen always starts a fresh player (no slot, no progress from the last student). Loading a slot or code brings back only that student's data. Typing your own name again (any capitals) keeps your slot.

## 🔁 Word Comeback (vocabulary review)
- A Test Talk word missed in any warm-up comes back in the **next** warm-up, labeled "🔁 Word Comeback." After a miss, the student sees the word and its meaning (and Spanish, if that's on).
- Right on a comeback: it returns 2 warm-ups later. **Right twice = mastered** and off the list.
- Session warm-ups add up to 2 comeback words; Daily Plan warm-ups add 1 (none on the Dress Rehearsal).
- Students see their list in **📚 Study Vault → 💬 Test Talk + 🔁 My Words**. Teacher View lists "Words still coming back." The list travels in save slots and progress codes.
- **File:** `js/words.js`.

## 📋 Copy my paragraph (student writing on any computer)
- After a short write is submitted, **📋 Copy my paragraph to turn in** copies the paragraph with a header: name, day/session, prompt, word count, the student's rating, and the coach estimate (marked "not an official score"). Students paste it wherever you collect work (for example, Google Classroom).
- Students can copy any earlier paragraph from **📚 Study Vault → ✍️ My Paragraphs** (paragraphs saved on that computer).
- If the browser blocks copying, a window opens with the text already selected so the student can press Ctrl + C.

## Spaced review
Missed questions (single-answer and two-part) join a review list. Each warm-up adds up to 2 due review questions from **other** sessions. A question comes back next time, then 2 warm-ups later, then 4. Three correct answers in a row master it. Teacher View shows how many questions were reviewed, mastered, and still waiting.

## Coin shop & companions (🛒)
Students spend coins on avatars, titles, background themes, and Critter Boxes (Mega Box = Rare or better). Companions give perks:
- 🐢 Tortoise: +15 seconds in Bonus Games
- 🐿️ Squirrel: +1 Power Card
- 🐝 Bee: +1 Shield
- 🦉 Owl: +1 Trap Buster, including in boss fights
- 🐱 Cat: +25% Gym and Test Talk coins

Spending never lowers a student's level, because level counts total coins **earned**.

## World Bosses (🐉)
Finishing every bellringer session in a world unlocks its boss on the Session Map:
- Trap Dragon 🐉
- Comma Kraken 🦑
- Gloom Gryphon 🦅
- Sea Leviathan 🐋
- Mecha Distractor 🤖

**How a fight works:**
- **Charge timer:** each question has a charge bar. Answer before the boss fires its attack.
- **Damage:** right answers attack. Quick answers (+1), combos (3 in a row +1, 6 in a row +2), Comeback questions (+1), and Power Strikes (×3) add damage. Critical hits trigger big effects.
- **Traps:** a trap answer heals the boss +1, and the boss strikes back. Running out of time also triggers an attack.
- **Boss phases:** Enraged at 60%. Final Form at 25%, where attacks take 2 hearts.
- **Boss moves:** every few turns the boss uses 🛡️ Armor (blocks damage), ⏩ Rush (shorter timer), or 🌀 Shuffle (the answers swap places mid-question).
- **Student skills:** ⚡ Power Strike (1 per 2 stars earned in that world), 🪤 Trap Buster (removes 2 wrong answers), 🧪 Potion (+2 hearts), and 🛡️ Shields that block attacks automatically.
- **Look and feel:** every boss is an original drawing with its own arena, moving parts, and attack. The student's avatar is the hero. There is a VS splash, hero attacks that change with speed and combos, a shield dome, a roar when the boss reaches a new phase, and a K.O. scene.
- **Results:** a stats screen shows accuracy, best combo, crits, and fastest answer.
- **Rewards:** the first win earns 1,500 coins and a Rare-or-better critter.

The **Relaxed games** setting lengthens the timer, and **Reduce motion** turns off the shaking and particles.

## Paragraph Surgeon (🩺, in the Arcade)
Six original weak paragraphs (2 argument, 2 informative, 2 narrative). Students repair each one in four steps: put the sentences in order, add the missing transition, replace a vague word, and choose the quote that supports the claim. Each step earns a ❤️ for a clean first try. Writing Day results link here too.

## Question order + clear directions
- **Order:** questions follow the passage from beginning to end, then ask about the whole passage, then bonus. Session 16 goes story, article (with the 3 media questions), then both texts. Session 14 starts with the easiest mood question (name the mood) and fixes mood shifts before voice shifts. Writing Days ask the 🧱 **Plan It** questions first and the paragraph after that. The full-session order is in `js/data/flow.js`; each Daily Plan day lists its own in `js/data/weave.js`.
- **Adding a question:** put it at the **end** of that session's `items` list. Save codes store answers by position, so the original lists must keep their order (`codeItems` in `js/data/flow.js`).
- **🔒 Evidence Lock** (on the hardest questions): the question always shows. Students highlight a clue in the passage named in the directions, then the answer choices open. Only highlights in the passage count. Students can also open the choices without a clue. Opening the lock pays no coins; a clue on the exact proof earns the Evidence Hunt bonus after answering.
- **Where the right answer sits:** in teacher-made questions (Sessions 13–17 and all ★ Bonus questions) the right answer is spread evenly across a, b, c, and d, with no pattern (FQ.balanceChoices in js/align.js). DPI-based and Writable-based questions keep their published order.
- **Two-part questions:** Part B shows a short reminder of Part A and the student's Part A answer. Test-Day Mode leaves it out, like the real test.
- **Reading Mission:** every Read step says what to look for (`FQ.readFor` in `js/data/flow.js`). It never gives away an answer.
- **Games and reviews:** passage questions name their passage, and the short prompts are full questions.

## Evidence Hunt (🎯)
On reading questions whose answer is backed by a quote, the game checks what the student highlighted in the passage before checking the answer:
- 🎯 **Bullseye** (+30 coins): the highlight is on the exact proof sentence.
- 🟡 **Close** (+10): the highlight is in the right paragraph.
- 📍 **Missed**: the highlight is somewhere else.

If the student didn't highlight anything, they get a reminder. Teacher View shows the totals.

## Bonus games: your lesson score is your power
The optional Bonus Game (Treasure Chests, Distractor Defense, or Café Rush) starts with a **loadout** students earn in that session's lesson:
- ⚡ **Power Cards:** 1 per practice question right on the first try (max 5). Chests: Peek inside the chests. Tower: +3 energy. Café: express delivery.
- 🛡️ **Shields:** from the Test Talk check. They automatically block a bad chest or a steal, a bug hit, or a customer walking out.
- 🪤 **Trap Busters:** 1 per DOK 3 question right on the first try. Chests: steal from the leader. Tower: a lightning storm. Café: Rush Hour.
- 🔥 **Hot Start:** a perfect Grammar Gym.
- ⭐ **Gold Round:** 80%+ on the first try doubles rewards in the last 30 seconds.

Game questions mix the session's question bank, its Grammar Gym skills, and trap-spotting. Any question a student **missed** in the lesson comes back twice as a 🔁 **Comeback ×2** question. Each session earns **stars**: ★ finish, ★★ 80%+ on the first try, ★★★ win the Bonus Game. Total stars set the rival level: 🥉 Rookie, 🥈 Pro at 12 stars, 👑 Legend at 30. Each game also tracks a personal best.

## Accessibility (♿ Access button, top right)
- **Text size:** A, A+, or A++.
- **Readable font:** a plain font with extra letter, word, and line spacing.
- **High contrast.**
- **Reduce motion:** also turns on automatically when the computer asks for reduced motion.
- **Relaxed games:** 50% more time, and slower bugs and customers.
- **Keyboard shortcuts:** 1–4 pick answers in games, Grammar Gym, and Test Talk.
- **🔊 Auto read-aloud:** reads each question, its answer choices, and the feedback aloud automatically.
- **🌎 Spanish word help:** Spanish words and meanings in Test Talk and Word Help (saved on that computer).
- **Other supports:** a skip link, visible focus outlines, screen-reader announcements for feedback, labeled buttons, 🔊 read-aloud in Grammar Gym and Test Talk, and a keyboard Auto-Build button in Distractor Defense. These sit alongside the Forward-style tools: read-aloud, magnifier, line guide, masking, highlighter, and notepad.

## What's in the game (17 sessions)
| Quest | Mirrors | Content | Breakout |
|---|---|---|---|
| 1 | Forward Session 1: Reading | A Lasting Impact: 4 DPI-based + 1 bonus | Treasure Chests |
| 2 | Session 1: Reading | A New Kind of Banknote: 4 DPI-based + 2 bonus | Café Rush |
| 3 | Session 1: Reading | This Is AI / Should We Be Concerned about AI?: 4 DPI-based + 2 bonus | Distractor Defense |
| 4 | Session 2: short write with a passage | Taking on Water: 3 warm-ups + Writing Studio (argument) | Treasure Chests |
| 5 | Session 2: Language | Language Lab A: 5 DPI-based + 3 bonus | Café Rush |
| 6 | Session 3: stand-alone short write | Creativity: 3 warm-ups + Writing Studio (informative) + bonus narrative | Distractor Defense |
| 7 | Session 3: Language | Language Lab B: 5 DPI-based + 4 bonus | Treasure Chests |
| 8 | Writable Poetry Set | Dulce et Decorum Est I: 4 Writable-based + 2 bonus | Café Rush |
| 9 | Writable Poetry Set | Dulce II + Who's for the Game?: 4 Writable-based + 2 bonus | Distractor Defense |
| 10 | Writable Poetry Free Response | Two Poets, Two Views: 2 warm-ups + one-paragraph comparison | Treasure Chests |
| 11 | Writable Prose Set | The Open Boat: 5 Writable-based + 1 bonus | Café Rush |
| 12 | Writable Prose Free Response | The Open Boat: 2 warm-ups + one-paragraph short write | Distractor Defense |
| 13 | Session 2/3: Language (teacher-made) | Language Lab C: commas, dashes, ellipses, spelling, capitalization (8 items) | Café Rush |
| 14 | Session 2/3: Language (teacher-made) | Language Lab D: verb moods (incl. subjunctive), voice and mood shifts, connotation, formal style, transitions (8 items) | Distractor Defense |
| 15 | Session 2/3: Research (teacher-made) | Research Lab: research questions, credible sources, paraphrase vs. plagiarism, relevant evidence, citing (8 items) | Treasure Chests |
| 16 | Session 1: paired cross-genre reading (teacher-made) | Lights on the Lake: an original story + an original article on Great Lakes lighthouses (8 items) | Café Rush |
| 17 | Session 2/3: short write (teacher-made) | Mystery Prompt: 2 decoding warm-ups + a randomly dealt argumentative, informative, or narrative prompt with a 20-minute target clock | Treasure Chests (Prompt Decoder bank) |

Quests 13–17 make up **World 5: Training Grounds**. They add more Writing/Language and Research practice, since those make up more than half of the Forward ELA points.

The Writable free-response prompts ask for essays. As you requested, Quests 10 and 12 practice them as **Forward-style one-paragraph short writes**.

## Extras round: simpler, prettier rewards (Dec 2026)

The extras are a fun side goal, so they now stay out of the way until a student is ready for them.

- **Extras open a little at a time** (`FQ.Reveal` in `js/economy.js`):
  - Day 1 shows Sessions, Vault, Shop, and Me (the Sticker Book).
  - The 🕹️ Arcade appears after the first finished session. 🐾 Critters appears after the first critter.
  - A World Boss shows on the map once a session in that world is done.
  - Each new feature gets one short "🆕 New!" note, shown once (saved as `seen`, also in progress codes). The note waits until any open window is closed.
  - There is no teacher switch for this; it is how the game works for everyone. The Rewards setting (Learn first / Full / Off) still works the same way.
- **Calmer top bar:** the level and streak chips are hidden. Coins, name, and buttons stay.
- **Shorter Results screen:** score, What I Did Well, What to Practice, one 🎁 reward panel (stars, coins, Critter Boxes, pinned goal), and the next-step buttons. The ⚔️ Rematch stays up top when it helps (under 80%, missed skills, or already tried). Extra stats, Forward categories, the Coin Report, and the save code (when saving to a slot) are under **📊 More**. The 5 power-up rules became one line: "Your lesson score powers up your Bonus Game."
- **Sticker Book:**
  - A collection meter (stickers, sets finished, pages), a ribbon, a page label, and a page corner you can tap to turn the page. Page tabs show each page's scene and sticker count.
  - The drawer shows the stickers you don't have yet as dark outlines with their price, so there is always a next goal. New stickers you haven't used yet say NEW. Sets you haven't started link to the Shop.
  - Stickers sparkle when you stick them. Tool buttons have words on wide screens.
  - **Coins buy stickers; ⭐ stars unlock special pages.** The 9 special pages no longer cost coins. Each unlocks by itself at 2, 3, 4, 6, 8, 10, 12, 15, or 20 stars, with a message. Pages bought with coins before stay owned.
- **Critters:**
  - 3 of the same critter turns it ✨ shiny by itself. Once it's shiny, more copies pay coins (Common 40, Uncommon 60, Rare 100, Epic 150, Legendary 250, Chroma 400).
  - Old saves: leftover dust turns into the same number of coins, and any critter with 3+ copies turns shiny.
  - New Critters page: a found-count ring, three one-line rules, your Buddy, and a tile for every critter (dark outlines for ones not found yet). Tap a critter for its card: its **💡 Skill power** (a one-line ELA tip that matches its name), copies toward shiny, friendship hearts, Make my Buddy, and Stick it.
  - Opening a box (Results or Shop) is a full-screen moment: the box shakes, then the critter pops out with light rays, its rarity, its skill power, and "NEW!" / "turned SHINY!" / "+coins".
- **Shop:** "Backgrounds" is now **⭐ Star Pages** (no buy button). **🔥 Today's Deal:** one sticker you don't have, 30% off, a new one each day (picked from the date and the player's name).
- **Me page:** "Where my coins came from" is folded up under a tap.

## Perfect-pass round (Dec 2026)

A walk through every screen as a brand-new student, looking for anything overwhelming, unclear, or broken.

- **Welcome window:** a new player now sees 3 steps (tap today's day, follow the steps, earn rewards) instead of 6. The full 6-step **❓ How to Play** is still one tap away.
- **Session Map:** the "how it works" box is gone (the welcome covers it). The star bar keeps one note ("Your score = the percent right on the first try"). The Bonus Game rival tier is no longer shown there. The session list now has an **📚 All Sessions** heading that explains it uses the same sessions as the Daily Plan. Session cards no longer list every Gym skill and test word (the warm-up teaches those). The Skill Coach card no longer repeats itself.
- **Warm-Up:** simpler direction ("Answer 2 quick grammar questions from today's reading…"). "Next Rep" is now just "Next".
- **Read (Daily Plan days):** the "Learn as you read" box is hidden on days because the Reading Mission already says the same thing.
- **Results:** the direction bar no longer says to copy a code (the code is up top only when a student isn't saving to a slot).
- **Arcade:** question sets from sessions the student has played come first ("the best review for you"). The rest are folded under **More question sets**. A brand-new player sees them all.
- **Bug fix:** the 🕹️ Arcade now appears after the first finished Daily Plan day, not only after a whole session.
- **Checks:** the question audit was re-run (no wrong keys, quotes, or paragraph numbers). All 25 days were played in order in Chrome, and the full Firefox run covered every day and session at 5 sizes.

**Final pass before upload:**
- **Study Vault:** "Start Here" stays open. Each world's passages and lessons fold under its name (tap to open), so the list is short. The Grammar Gym table no longer shows standards codes to students.
- **Question headers:** hovering the skill name no longer shows a standards code. Teachers still see codes in 🧑‍🏫 Teacher View.
- **Results:** when nothing was right on the first try, "What I Did Well" now praises 2nd-try fixes instead of showing an empty box.
- **Checked:** World Bosses unlock for Daily Plan students (finishing both parts of a session counts). All 5 opened after the 25 days.
- **Home screen previews:** each "What's inside?" button (Sessions, Arcade, Critters, Sticker Book, World Bosses, Study Vault) now has a **📋 How it works** box: 3 steps for using that part of the game, plus **🎯 Why it helps** for the test. On short Chromebook screens and phones, the number row is hidden so it all fits.

## Chromebook (Chrome) test (Dec 2026)
- All 25 Daily Plan days and all 17 sessions played start to finish in Chrome's engine (Chrome 156) with no errors, plus 1366×657, 1280×633, and phone layouts. Dragging sort cards, the highlighter, read-aloud voices, and the Arcade games all work in Chrome. Saves come back after a reload.
- Bug found and fixed: on a shared Chromebook, a second student who typed a new name could inherit the first student's progress (see Saving progress above).

## Polish round (Dec 2026)
- **Questions:** 11 short "why" lines now explain the reason instead of only naming it (for example, "Describes the weather" now says why that detail doesn't show the men's bond). Right answers in teacher-made questions are spread evenly across a–d.
- **Order:** Session 14 and Session 16 reordered (see Question order above). Day 22 follows the new Session 14 order.
- **Spanish:** directions bar, trap cards, and the Trap Guide; 9 word translations made more natural (for example, "cynical" is now "desconfiado," since "cínico" means something different in Spanish).
- **Look:** the 🙈 Misread trap icon replaces 🌫️ (the fog was almost invisible on white). The phone Learn step puts "I know this" on its own row. The shop says "1 star," not "1 stars." Day 19–20 tiles say "Open Boat Short Write" so the name isn't cut off.
- **Fixes:** a saved 🧠 Expert Round finds its wrong choice by its text, so it stays right if choices move. The direction bar can never show "Next step: undefined."
- **Review list:** `New-Content-to-Review-Polish-Round.html` (next to the game folder).

## Answer-key corrections (Writable sets)
- **Poetry #3** (words that describe the soldiers in stanza 1): the key says "Lonely and frightened." The Part B evidence the key itself gives ("Bent double," "marched asleep," "drunk with fatigue") supports **"Weak and exhausted"**, so the game uses that.
- **Poetry #6** (stanza function chart): "Introduces the speaker of the poem" was keyed to Stanza 2, but the speaker ("we") is already present in Stanza 1. The option is reworded to **"Speaks directly to the reader,"** which clearly fits Stanza 4.
- **Prose #3** (the rowing reflection in paragraph 9): the key says "pity." The exaggerated wording ("a diabolical punishment," "a crime against the back") and the oiler smiling "in full sympathy" show the intended effect is **humor**, so the game uses that.

## How it matches the real Forward Exam
Based on Wisconsin DPI's published test design, blueprint, accessibility guide, short-write rubrics, and the official DRC INSIGHT student tutorials:
- **Forward Simulator screen.** It has a header with the session and student name, a navy "Question: N ▾" Go To menu, and ← → buttons. The tool group has **Pointer, Cross-Off, Highlighter, Notepad, Magnifier (×1.5–×4), Line Guide, and Masking**. Text-to-speech has **Stop, Select a Starting Point, and Play**. **Flag** and **Review / End Test** sit on the right, and the **?** button opens Help.
- **How the tools behave.** Cross-Off is a tool mode (red mark on a choice). The Notepad is a movable, resizable window for each question. The Line Guide is a draggable blue line. The Review screen lists unanswered and incomplete questions with Needs Review and Flagged columns, plus "Return to Questions" and "End Test."
- **Item formats.** Answer choices use circled lowercase letters. Two-part questions show "Page 1 of 2 / Page 2 of 2," and Part B can ask for more than one answer. Other formats: multiple choice, select-two/three, hot text (sentence or phrase), drag-and-drop sorting, and drop-down lists.
- **Read Aloud works on every passage in every mode**, at your request. Note that on the real test, text-to-speech reads the questions but not the Reading Session passages. The About page tells students this so they also practice reading passages on their own.
- **🎯 Test-Day Mode** hides strategy hints, the Evidence Lock, and the Part A reminder.
- **The real rubric.** The Writing Studio and the Study Vault use the descriptor text from DPI's *Forward Exam ELA Short Write Task Rubrics for Grade 8* (argumentative, informative, and narrative; 3/2/1 points). Students click the rubric box that matches their paragraph, next to the coach's estimate.
- **Teacher View** groups results by the blueprint's reporting categories and shows each short write. Each category also gets a **practice level** named like Forward's four levels (Advanced, Meeting, Approaching, Developing), based on first-try accuracy: 85%+, 65–84%, 45–64%, and under 45%. It needs at least 4 answered questions. **This is a rough practice estimate, not a Forward score.**
- **Harder Part B.** Quests 2, 3, and 11 have a bonus two-part question where Part B has 6 choices and asks for two. Most wrong choices are true quotes that would prove a *different* Part A answer (the "Mismatched Evidence" trap).
- **Session 2 passage tip.** Quest 4 teaches that the Session 2 passage is support or a mentor text, and that quoting it is optional.
- **Rematch.** Every Results screen has a 5-question "Trap Boss" round. It draws from the student's weakest reporting categories and #1 trap. Results appear in Teacher View.
- **Prompt Decoder** is a new Arcade bank for naming the mode and finding each "Be sure to…" job.

## Files
- `js/data/passages.js`: passage text
- `js/data/lessons.js`: mini-lessons, strategies, items (with standard, DOK, and a trap tag on every wrong answer), and game questions
- `js/reader.js`: passage display (prose and poems) and the speech engine
- `js/items.js`: question types and feedback
- `js/data/lessons2.js`: Quests 4–7, the DPI short-write rubrics, Writing Studio outlines, and 3-point models
- `js/data/lessons3.js`: Quests 8–12 (Writable poetry and prose sets)
- `js/game-core.js`: shared bonus-game pieces (loadouts, Comeback questions, stars, personal bests, effects)
- `js/stickers.js` + `js/sticker-art.js` + `css/stickers.css`: the Sticker Book, sticker sets, page backgrounds, and the look of the Shop and Trophy Case
- `js/progress.js`: save slots, progress codes, coin shop and companions, spaced review
- `js/fx.js`: the effects layer (sparks, rings, lightning, beams, flying shots). It does nothing when Reduce motion is on
- `js/battle-art.js`: original drawings of the bosses, the Trap Boss, the hero, and the five arenas
- `css/games.css`: the look and motion of the battles, the bonus games, and the newer screen polish
- `js/boss.js`: World Boss battles
- `js/surgeon.js`: Paragraph Surgeon puzzles and game
- `js/a11y.js`: accessibility settings, keyboard shortcuts, screen-reader announcements
- `js/data/gym.js`: Grammar Gym skills and questions, the Test Talk glossary, the session map, and the bellringer trims
- `js/data/lessons4.js`: Quests 13–17, the harder Part B items, Mystery Prompts, the Prompt Decoder bank, and the Rematch drills
- `js/insight.js`: the Forward Simulator (test screen, tools, text-to-speech, Notepad, Line Guide, Masking)
- `js/studio.js`: Writing Studio (decode, plan, draft with live coach, score)
- `js/game-chests.js`, `js/game-tower.js`, `js/game-cafe.js`: the three breakout games
- `js/app.js`: screens, results, Teacher View
- `js/data/weave.js`: Word Help words, Craft Lens sentences, Teach me skill lessons, and the 25-day calendar
- `js/weave.js` + `css/weave.css`: Word Help, Craft Lens, Teach me, quick lessons, the Daily Plan, and day mode
- `js/data/coach.js`, `js/coach.js` + `css/coach.css`: the 🎓 Skill Coach
- `js/pace.js` + `css/pace.css`: ⚡ Pace & effort (slow-down card, Effort Check, Expert Round)
- `js/data/spanish.js`, `js/align.js` + `css/align.css`: 🌎 Spanish word help and the 📐 blueprint card
- `js/words.js`: 🔁 Word Comeback (missed Test Talk words return in warm-ups). 📋 Copy my paragraph lives in `js/studio.js`; its styles are in `css/align.css`.

Content note: DPI passages and prompts appear as published by Wisconsin DPI for practice. The Writable texts (Owen, Pope, Crane) are public domain. Question wording is adapted throughout. "Bonus" and "warm-up" items are teacher-made, and so is everything in Quests 13–17 and in the Skill Coach. The facts in the lighthouse article (the Fresnel lens in 1822, its 20+ mile range versus 8–12 miles before, the Life-Saving Service in 1878, the Coast Guard in 1915, and the Apostle Islands having the most lighthouses in the National Park System) were checked against National Park Service and U.S. Coast Guard history pages. The 1939 Lighthouse Service merger is also Coast Guard history. The story's characters and the Sand Rock light are fictional.

## Economy v2: rewards, badges, critters, Sticker Book, Buddy

**Design goal: most coins come from learning, and the best stuff needs stars.**

| Source | Pays | Type |
|---|---|---|
| First-try correct answer | 100 (70 if a Buddy hint was used) | 📚 Learning |
| 📈 Growth: first-try correct on a standard you missed before | +40 | 📚 Learning |
| 💯 Perfect session (all core questions right on the first try) | +150, once per session | 📚 Learning |
| 🔁 Mastered review card | +60 | 📚 Learning |
| Review reps / warm-up reps | +15 | 📚 Learning |
| 🎯 Evidence Hunt bullseye / close | +30 / +10 | 📚 Learning |
| Bonus games | about score ÷ 5 | 🎮 Play |
| Bosses | 1,500 first win; repeat wins drop (300 → 200 → 100 → 50 minimum) plus a small combo bonus | 🎮 Play |
| Surgeon cases | full the first time, half on repeats | 🎮 Play |
| 🏅 Badges | 100–1,000 each, one time | Milestones |

- **📒 Me page:**
  - **Sticker Book:** 4 pages to decorate (see "Sticker Book + map scores" below). It replaced My Room.
  - **Where My Coins Came From:** shows the 📚 learning vs. 🎮 play split.
  - **Trophy Case:** 22 badges, each with a progress bar.
- **⭐ Star gates:**
  - Top avatars, themes, companions, stickers, and backgrounds need stars as well as coins. For example, the Dragon needs 10★ and the Crown needs 25★.
  - **Legend** needs 30★ plus the *Star Student* badge. **Boss Slayer** needs a boss badge.
  - Coins alone can't buy the best items; learning progress can.
- **🐾 Critters:**
  - *(Changed in the Extras round, Dec 2026: there is no more evolving by hand, dust, or crafting. See "Extras round" below.)*
- **🤝 Buddy:**
  - Any collected critter can be your Buddy. It sits beside your practice questions and reacts to your answers.
  - It gives **1 hint per session** (2 if it's shiny). A hint crosses out one wrong answer, or gives a strategy tip on other question types. That question then pays 70 instead of 100.
  - Hints are hidden in Test-Day Mode. Shop companions keep their separate game perks.
- **Saves:** all new data (ledger, badges, shinies, dust, Buddy, Sticker Book, weak standards) goes into save slots and FQ1 progress codes.

### Economy v2.1 (polish pass)
- **📌 Goals:**
  - Pin any shop item to save up for it. The goal shows at the top of the Shop, on 📒 Me, and in the new **🪙 Coin Report** on every session's results screen.
  - The Shop also suggests the 3 items you're closest to ("almost there"), with coin and star progress bars.
- **Shop filters:** All / Can buy now / Locked / Owned, plus jump buttons for each category (they stay at the top while you scroll).
  - Locked items now show a clear "Earn N ★" panel with a progress bar. It no longer covers the item.
- **💞 Buddy friendship:**
  - Hearts grow only from first-try correct answers made with that Buddy (at 3, 10, 20, 35 and 55 answers). At 5 hearts the Buddy wears a 👑 and you earn the *Best Buddies* badge (+300).
  - Friendship is cosmetic: it gives no extra hints and no extra coins per answer.
- **Coin split:** the split now reads 📚 Lessons & practice vs. 🎮 Games & bosses. Badges are milestones and sit outside the split.
- **Teacher View:** a new 🪙 Motivation & Rewards card shows the learning share of coins, badges, growth bonuses, and Buddy hints used.
- **Fixes:**
  - Results stars no longer wrap.
  - "What to Practice" no longer says "nothing missed" before any questions are answered.
- **Saves:** goal and friendship are saved in slots and FQ1 codes.

## Student-friendly polish (v3)
Built for 8th graders: plain words, a clear "what do I do now?" everywhere.
- **❓ Help / How to Play:**
  - New players get a 6-card welcome guide right after picking a save slot (it shows once per player).
  - The guide opens any time from the yellow ❓ in the top bar or "How to Play" on the home screen.
- **👉 Step tips:** every lesson step has a yellow one-line direction at the top. Most steps also have a green "Next step ▶" button.
- **Session Map:**
  - A 3-step "how it works" row.
  - A pulsing **▶ Start here** marker on the first unfinished session.
  - Each card shows ✔ Done / In progress and a plain "4 questions + 1 bonus".
  - Removed jargon (Forward S1, "core").
- **Read step:** a short 3-step Reading Mission, with an "I'm done reading: Practice ▶" button near the top (no more scrolling to find it).
- **Plain language:**
  - "Quest" is now "session" everywhere; "Quest Boxes" are now "Critter Boxes".
  - Standards codes and DOK levels are hidden from students. They still show in Teacher View and on hover. DOK 3 items now say **⭐ Challenge**.
  - "Loadout" is now "Power-Ups".
- **Results:** if practice isn't finished, it says "📝 Not finished yet: N questions left" with a **Go to Practice ▶** button (it no longer says "Session Complete" at 0%). Stat labels are clearer.
- **Top bar:**
  - "🎯 Test Mode ON/OFF" is always labeled.
  - Menu words stay visible on 1280px Chromebook screens (the logo shrinks instead).
  - Tooltips explain coins and level.
- **Fixes:**
  - Esc now closes every pop-up (the Accessibility menu ignored it).
  - Fixed a style clash that squeezed the Reading Mission card.
  - Home-screen decorations no longer cover the buttons.
  - The logo works with the keyboard.
  - The Learn quick check says "Pick an answer to continue."
  - The locked boss page explains what "done" means.
  - The Teacher View note now reflects save slots.

## Learn first, then play (Rewards setting) + save codes every session
- **Rewards setting** (Teacher View → ⚙️ Rewards on this Chromebook, or a link):
  - **🌗 Learn first** (default, best for bellringers): coins, stars, badges and Critter Boxes still count the whole time. The **Bonus Game, Arcade, Paragraph Surgeon, World Bosses, Shop, Critters and Me** stay locked until the student *earns it* in a session during that visit.
    - **Earning it:** finish the core practice questions with **80%+ on the first try**.
    - **Under 80%:** beat the **⚔️ Rematch** on the Results page with 4/5+ (it targets their weakest skills).
    - **Writing Days:** unlock by finishing the questions and a real paragraph of 60+ words.
    - **Effort counts too:** getting a skill to ✅ Got it in the Skill Coach, or fixing 3 old mistakes in Warm-Up review, also unlocks for that visit.
    - **What students see:** locked menu items show a 🔒 and a friendly "Learn first, then play!" window that says exactly what is left and has a button that goes straight there.
  - **🌕 Full:** everything open all the time.
  - **🌑 Off:** lessons only. No shop, critters, games, bosses, Bonus Game or coin display.
  - **Set it for the class with a link** (students can't switch it back, because the link re-applies every time the page loads): `index.html?rewards=light` (or `full` / `off`).
- **🔑 Save code on every Results page:**
  - **New code each session:** it holds ALL progress so far, and students replace their old code with it. A big Copy button is included, plus an orange warning when they aren't saving to a slot.
  - **Leaving without a save slot:** a "⚠️ You're not saving!" window offers the code, or a save slot.
  - **Closing the tab:** the browser asks "Leave site?" if they haven't copied a code recently.
- **Shorter codes:** new codes start with `FQ2.` and are compressed (about 25% shorter) using lz-string (MIT, `js/vendor/`). Old `FQ1.` codes still load.
- The Help guide and step tips explain the unlock rule to students.

## Quick start for bellringers
- **Today's Class Link** (Teacher View → 🔗 Today's Class Link): choose a session, an optional timer, and a Rewards mode, then copy the link. Example: `index.html?session=3&minutes=10&rewards=light`
  - `session=3`: students land straight in Session 3 after they join (no map hunting). The map marks it **📌 Today's session**.
  - `minutes=10`: a ⏱ countdown in the top bar starts when the student begins. A "2 minutes left" heads-up appears at 2:00. At 0:00 a friendly **Time's up!** window appears (with the save code if they aren't using a slot). It never locks them out.
- **Continue buttons:** students who already have a save slot on that Chromebook tap their name on the home screen. One tap, no typing, no slot picker.
- **Pick up where you left off:** reopening a session jumps to the first unanswered practice question, or to Results if it's finished. Earlier steps are marked done.
- **Top bar fits** at all common Chromebook widths (1024–1920), with or without the timer.

## Fit & browser fixes
- **Short screens:** on windows 820px tall or less (typical Chromebook once the browser bars are counted), the header, step bar, tip and simulator bars shrink. Under 680px the simulator title bar hides. The passage and question area is ~30% taller at 1366×657, and the home screen fits and scrolls if needed.
- **Firefox:** removed `:has()` selectors, which older Firefox doesn't support; an unsupported one there broke the whole Off-mode hiding rule. Sorting-question cards are no longer `<button>`s, which Firefox can't drag. They also work by keyboard now (Enter/Space on a card, then on a box). All JavaScript parses as ES2019 (Firefox 2019+).

### Firefox test + display fixes
Tested in Firefox 162 (all 25 days and all 17 sessions, the reading tools, games, saving and class links). These fixes are in `css/style.css` and `css/weave.css` only:
- **Craft Lens:** the orange line now stays under the marked words in Firefox. It is drawn as a background, because Firefox stretches an inset `box-shadow` across the whole reading box.
- **Top bar:** fits from 320px to 1920px wide, with or without the timer. Long names are shortened with "…". On phones, coins and buttons are on the top row and the menu is below, and the streak count is hidden.
- **Large text and the readable font:** the "✕ Map" button stays on the screen. The day title shortens first.
- **Arcade on phones:** one card per row, so the game names aren't cut off.
- **Me page:** the coin bars all start at the left.
- **Game-over screens:** the prize critter's name and "Your best" are now dark text on their light backgrounds.
- **Café Rush:** the whole menu sign shows on Chromebook-size screens. On phones the sign is hidden and all five foods fit.

### Home screen previews
- The six buttons on the home screen (Sessions, Arcade, Critters, Sticker Book, World Bosses, Study Vault) open a short preview instead of the save screen. Each one has stickers to tap, three quick facts, and how to unlock that part of the game. Arrow keys or ◀ ▶ move between previews.
- **▶ Start playing** starts the game, or asks for a name first. A student who is already playing and has that part unlocked gets a "Go to…" button.
- In Off mode, only Sessions and Study Vault show.
- The text is in `js/preview.js`. The counts (days, sessions, critters, stickers, strategies) come from the game's own data.
### Sticker Book + map scores
- **📒 Sticker Book (Me page):** 4 pages, up to 24 stickers on each.
  - Tap a sticker to stick it, or drag it onto the page. On the page, stickers can be moved, turned, resized, flipped, moved to the front, or peeled off. Undo goes back 20 steps.
  - Keyboard: Tab to a sticker, arrow keys to move, `+` / `-` to resize, `[` / `]` to turn, Delete to peel off.
  - A sticker can be used as many times as the student wants. There are 4 free starter stickers. Every critter a student collects and every badge a student earns is also a sticker.
- **🌟 Stickers in the Shop:** 9 sets of 6 (54 stickers). Finishing a set wins a holo bonus sticker. Some stickers have a glitter or holo finish.
- **🖼️ Backgrounds:** 11 drawn scenes: 2 are free and 9 unlock with ⭐ stars (since the Extras round; before that they were in the Shop).
- **Card colors in the Shop:** Common, Rare, Epic, and Legendary come from the price and the stars an item needs. They do not change how an item works.
- **Old saves and codes still work.** Everything bought for My Room is now a sticker or a background, and decorated rooms are placed on page 1. Never rename an `rm-` id in `js/sticker-art.js`: that is how old purchases are found.
- **🏆 Trophy Case:** badges are Bronze (100–150 coins), Silver (200–300), or Gold (500–1,000), with a "How do badges work?" box for students. *Interior Designer* became *Sticker Artist* (use 8 different stickers), and *Set Finisher* (finish one sticker set, +300) is new.
- **🗺️ Scores on the Session Map:** every finished session card and Daily Plan day shows its score. It is the percent right on the first try, the same number as the Results screen. A day counts only that day's questions, and a session card counts every question answered in the session, so the two can differ. Green is 80%+, orange is 50–79%, red is under 50%.

### New graphics and animation
- **World Bosses and the Rematch** have drawn characters that breathe, attack, get hit, and fall. Rules and scoring are the same.
- **Treasure Chests:** a torch-lit cave, chests that drop in, rattle, and burst open, and a treasure pile that grows with the student's gold.
- **Distractor Defense:** a new map, three tower levels, and four bugs. Each bug is one of the four traps, and a card teaches the trap the first time its bug appears.
- **Café Rush:** a drawn café, customers with bodies, the student's avatar as the barista, and a delivery van.
- **Look again:** all three games end with up to four missed questions, each with its right answer (and the reason, when there is one).
- **How to play** steps sit beside each game's Start card in Distractor Defense and Café Rush.
- **Map and Arcade:** each world has its own landscape and boss art, and the Arcade games have picture previews.
- **Lessons and Results:** right answers sparkle, the score ring counts up, and Critter Boxes burst open in the color of their rarity.
- **Phones:** games put the question right under the scene with room for every answer.
- **Easier to read:** answer buttons and green buttons use deeper colors behind the white text. High contrast mode now covers the new screens.
- **Reduce motion** stops all of it. Nothing needs animation to make sense.
- **Source check:** every DPI and Writable question was compared with the practice test PDFs and answer keys again. The verb tense question now underlines "I have brought," just like DPI's. Skill names on Results no longer show standards codes.

## Fit every screen + full proofread (v4)
- **Every device:**
  - The page frame now fills the real visible window (works with mobile browser bars).
  - The home screen scales itself to fit any window, from phone to 4K, in any browser or zoom level. It never enlarges and never spills off the screen.
  - **Phones:** two-row top menu, swipeable step bar, stacked passage and question, and a compact game leaderboard.
  - **Very short windows** hide the extra bars.
  - Tested at 390×844, 844×390, 768×1024, 1024×768, 1366×657, 1536×730, 1920×947 and 2560×1300.
- **Proofread:**
  - **Method:** every Grammar Gym question, Test Talk definition, lesson question, choice, explanation, mini-lesson, game bank, Surgeon case and strategy card was reviewed. Every passage quote and paragraph number was checked against the passage text automatically.
  - **Grammar Gym:** the modal-verb choices now match the tip, and "should" was added to the skill name. The incorrect example "If it snows, we would…" now reads "If it snowed, we would…". The confusing ellipsis item was rewritten, and the capitalization question was reworded.
  - **Lessons and games:**
    - Session 5's mood table no longer lists "We must…" as imperative.
    - Session 9's "war as a terrible lie" now reads "horrifying, not glorious".
    - "Scarlett's mood" now asks how Scarlett feels.
    - "Line Reader" is now "Line Guide", matching the toolbar.
    - Quote formatting is consistent.
    - Strategy cards no longer contradict the lessons.
    - The leftover Verbal Detective card was hidden.
  - **Test Talk** never offers a synonym (imply/suggest, effect/impact, point of view/perspective…) as a "wrong" answer.
  - **Tips:** Grammar Gym tips are labeled "<Skill> tip" so it's clear they cover the whole skill.
