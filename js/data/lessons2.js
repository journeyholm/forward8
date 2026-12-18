/* Forward Quest — Stage 2 lesson data (Quests 4–7: Forward Sessions 2 & 3, Language & Writing)
   DPI items are adapted from the Wisconsin DPI Grade 8 ELA Practice Test, Sessions 2–3.
   bonus:true = teacher-made items that fill gaps (e.g., narrative writing, extra mood/tense/roots practice). */
window.FQ = window.FQ || {};

Object.assign(FQ.strategies, {
  prompt:  { icon: '📋', name: 'The Prompt Is Your Checklist', when: 'Short write tasks',
             steps: ['There is NO writer’s checklist on test day — the prompt IS the checklist.', 'Underline every “Be sure to…” job in the prompt.', 'Plan one sentence (or more) for each job.', 'Before you finish, reread the prompt and check off every job.'] },
  cer:     { icon: '🧱', name: 'Claim → Evidence → Reasoning', when: 'Argument writing',
             steps: ['CLAIM: answer the prompt in one clear sentence.', 'EVIDENCE: give a detail or quote from the text.', 'REASONING: explain HOW that evidence proves your claim (at least one full sentence!).', 'Add an opposing claim and answer it, then conclude.'] },
  counter: { icon: '🥊', name: 'Counterclaim Sandwich', when: 'Arguments & transitions',
             steps: ['Start with a counterclaim transition: “Although some people think…” / “While it may be true that…”', 'State the other side fairly.', 'Answer it: “However, …” and explain why your side is stronger.'] },
  zombies: { icon: '🧟', name: 'The “By Zombies” Test', when: 'Active vs. passive voice',
             steps: ['Add “by zombies” after the verb.', 'If the sentence still makes sense, it’s PASSIVE. (“The birds were scared away… by zombies.” ✔ passive)', 'If it sounds wrong, it’s ACTIVE. (“Johnny is the best violinist by zombies.” ✘ active)'] },
  timecheck:{ icon: '⏰', name: 'Time-Word Check', when: 'Verb tense & mood',
             steps: ['Find the time words: yesterday, now, once, then, will…', 'Lock in the tense they signal (past, present, future).', 'Every verb about the same time should match. If one jumps tenses, that’s the error.'] },
  roots:   { icon: '🌳', name: 'Root Detective', when: 'Unknown words',
             steps: ['Find the root (fort = strength, chron = time, port = carry, dict = say).', 'Think of words you know with the same root.', 'Use the root + the sentence to pick the meaning.'] },
  source:  { icon: '🔎', name: 'Source Check', when: 'Research questions',
             steps: ['RELEVANT: Is it about my exact topic?', 'RELIABLE: Is it from an expert, a library, an encyclopedia, or a .gov/.edu site?', 'USEFUL: Does it give facts I can use, not just opinions?'] },
  precise: { icon: '🎯', name: 'Swap Vague for Vivid', when: 'Word choice',
             steps: ['Spot vague words: good, nice, bad, thing, stuff, a lot, very.', 'Ask: good HOW? What exactly does the person do?', 'Choose a specific, formal word that matches the meaning (dedicated, supportive).'] },
  plug:    { icon: '🔌', name: 'Plug-In Test', when: 'Grammar & drop-downs',
             steps: ['Read the whole sentence first.', 'Plug in each choice and “hear” it in your head.', 'Pick the one that fits the meaning, the time, AND the subject.'] }
});

/* ---------------------------- Writing models (3-point exemplars) ----------------------------
   Each exemplar is a list of [text, domain] pieces. Domains: intro, reasons, counter, trans, concl. */
/* Wisconsin DPI, "Forward Exam English Language Arts (ELA) Short Write Task Rubrics for Grade 8" (updated 3/26/24).
   Descriptor text transcribed from the official rubric tables. Row labels (Introduction, etc.) are added for students. */
const LANG = ['Demonstrates a command of language and may contain errors, but the errors do not significantly interfere with the overall meaning of the response.',
  'Demonstrates a limited command of language. Some errors may interfere with the overall meaning of the response.',
  'Demonstrates little to no command of language and contains errors that significantly interfere with the overall meaning of the response.'];
const focus = style => [`The response to the prompt is appropriate and maintains a clear and concise focus that accurately reflects the ${style} style of the writing.`,
  `The response to the prompt is limited in its focus and may inconsistently reflect the ${style} style of the writing.`,
  `The response to the prompt lacks focus and may be inappropriate to the ${style} style of the writing.`];
FQ.rubrics = {
  argumentative: { title: 'Grade 8 Argumentative Rubric', focus: focus('argumentative'), rows: [
    ['intro', 'Introduction', 'Creates an introduction that makes an argument, clarifies the purpose of the writing, and engages the reader.', 'Creates an introduction that makes an argument about a topic.', 'Lacks an introduction that makes an argument about a topic.'],
    ['reasons', 'Reasons, Details & Opposing Claim', 'Organizes logical reasons, relevant details, and an opposing claim that support the argument and develop the paragraph.', 'Partially organizes relevant reasons, details, and an opposing claim that support the argument.', 'Lacks reasons, details, or an opposing claim that support the argument and develop the paragraph.'],
    ['trans', 'Transitions & Vocabulary', 'Uses relevant transitions and vocabulary to build connections and support the development of the argument in the paragraph.', 'Uses relevant transitions and vocabulary to build connections in the paragraph and support the development of the argument.', 'Lacks relevant transitions and vocabulary to build connections and support the development of the argument.'],
    ['concl', 'Conclusion', 'Establishes a conclusion that supports the argument, is appropriate to the argumentative style of writing, and provides closure.', 'Provides an ambiguous conclusion that may be inappropriate to the argumentative style of writing.', 'Lacks a clear ending or conclusion.'],
    ['lang', 'Command of Language', ...LANG]
  ]},
  informative: { title: 'Grade 8 Informative Rubric', focus: focus('informative'), rows: [
    ['intro', 'Introduction', 'Creates an introduction that communicates the topic, clarifies the purpose of the writing, and engages the reader.', 'Creates an introduction that communicates the topic and purpose of the writing.', 'Lacks an introduction that connects to the topic.'],
    ['reasons', 'Information & Details', 'Organizes relevant information and selects details to convey a desired idea or concept.', 'Includes relevant information and details in a partially organized manner to convey a desired idea or concept.', 'Lacks information or details to develop the paragraph.'],
    ['trans', 'Transitions & Vocabulary', 'Uses relevant transitions and vocabulary to build connections that support the main idea and purpose of the paragraph.', 'Uses relevant transitions and vocabulary to build connections that support the development of ideas in the paragraph.', 'Lacks relevant transitions and vocabulary to build connections that support ideas in the paragraph.'],
    ['concl', 'Conclusion', 'Establishes a conclusion that supports the topic, is appropriate to the informative style of writing, and provides closure for the reader.', 'Provides an abrupt ending or conclusion that may be inappropriate to the informative style of writing.', 'Lacks a clear ending or conclusion.'],
    ['lang', 'Command of Language', ...LANG]
  ]},
  narrative: { title: 'Grade 8 Narrative Rubric', focus: focus('narrative'), rows: [
    ['intro', 'Introduction', 'Creates an introduction that establishes the situation and characters of a real or imagined experience and engages the reader by establishing a context and point of view.', 'Creates an introduction that establishes the situation and characters of a real or imagined experience and engages the reader.', 'Lacks an introduction that establishes the situation and characters of a real or imagined experience.'],
    ['reasons', 'Narrative Techniques & Details', 'Uses narrative techniques and relevant descriptive details in a logical sequence to develop characters, experiences, and events.', 'Uses narrative techniques and relevant descriptive details in a semi-logical sequence to develop characters, experiences, and events.', 'Lacks narrative techniques and relevant descriptive details to develop characters, experiences, and events.'],
    ['trans', 'Transitions & Vocabulary', 'Uses relevant transitions and vocabulary to build connections and provide clarity in the narrative.', 'Uses relevant transitions and vocabulary to connect details and support the development of the narrative.', 'Lacks relevant transitions and vocabulary to connect details and support the development of the narrative.'],
    ['concl', 'Conclusion / Resolution', 'Establishes a conclusion that provides a resolution to the narrative and closure for the reader.', 'Provides an ambiguous resolution to the narrative.', 'Lacks a clear ending or resolution to the narrative.'],
    ['lang', 'Command of Language', ...LANG]
  ]}
};

FQ.outlines = {
  argumentative: [
    { k: 'claim', label: 'Claim', help: 'Answer the prompt in one clear sentence.', frames: ['The most important step in ___ was ___ because ___.', 'Of all the steps, ___ mattered most because ___.'] },
    { k: 'evidence', label: 'Evidence', help: 'A detail or quote from the text (use 💬 Insert Quote).', quote: true, frames: ['In the story, ___.', 'For example, Emma explains, “___.”'] },
    { k: 'reason', label: 'Reasoning', help: 'Explain HOW your evidence proves your claim.', frames: ['This shows that ___ because ___.', 'Without this step, ___.'] },
    { k: 'counter', label: 'Opposing Claim + Response', help: 'Name the other side, then answer it.', frames: ['While some might argue that ___, ___.', 'Although ___ is also important, ___.'] },
    { k: 'concl', label: 'Concluding Statement', help: 'Restate your claim in a new way.', frames: ['Clearly, ___ was the step that ___.', 'In the end, ___.'] }
  ],
  informative: [
    { k: 'topic', label: 'Topic Sentence', help: 'Introduce the topic and your purpose.', frames: ['Being creative means ___, and it helps people ___.', '___ is more than ___; it is ___.'] },
    { k: 'detail1', label: 'Detail / Example #1', help: 'A specific, descriptive example.', frames: ['For example, ___.', 'One way ___ is ___.'] },
    { k: 'detail2', label: 'Detail / Example #2', help: 'Another example — make it vivid.', frames: ['In addition, ___.', 'Another way ___ is ___.'] },
    { k: 'explain', label: 'Explain Why It Matters', help: 'Connect the details back to your topic.', frames: ['This matters because ___.', 'As a result, ___.'] },
    { k: 'concl', label: 'Summary Sentence', help: 'Wrap up the main idea.', frames: ['In short, ___.', 'Overall, ___.'] }
  ],
  narrative: [
    { k: 'situation', label: 'Situation & Character', help: 'Who? Where? What’s happening? Hook the reader.', frames: ['___ never expected that ___.', 'The moment ___ opened the door, ___.'] },
    { k: 'event1', label: 'Event #1 (with description or dialogue)', help: 'Show, don’t tell — use senses or dialogue.', frames: ['At first, ___.', '“___,” ___ whispered.'] },
    { k: 'event2', label: 'Event #2 (the turning point)', help: 'What changes? Build tension.', frames: ['Suddenly, ___.', 'Just then, ___.'] },
    { k: 'resolution', label: 'Resolution', help: 'How does it end? How does the character feel or change?', frames: ['Finally, ___.', 'By the end of the day, ___ realized ___.'] }
  ]
};

const L4 = {
  id: 'L4', session: 2, num: 4, world: 2, ready: true, gameMode: 'chests',
  title: 'Taking on Water', tagline: 'Writing Studio: Argument Paragraph',
  passages: ['water'], minutes: '18–20', color: '#f97316', icon: '🚤',
  skills: ['Claims', 'Supporting Details', 'Counterclaims', 'Short Write: Argument'],
  strategyKeys: ['prompt', 'cer', 'counter', 'chunk'],
  mini: {
    title: 'The One-Paragraph Argument',
    slides: [
      { icon: '📋', heading: 'The Prompt Is Your Checklist',
        html: `<p>On the Forward Exam, the short write is <b>one paragraph</b> and takes about <b>10–20 minutes</b>.</p>
               <p>There is <b>no writer’s checklist</b> on test day. Instead, the prompt tells you exactly what to include:</p>
               <div class="example">“…Be sure to <u>state your claim</u>, <u>use descriptive words and details</u> to support your claim, and <u>include a concluding statement</u>.”</div>
               <p>Every underlined phrase is a job. Do every job = earn every point. ✅</p>` },
      { icon: '🧱', heading: 'Claim → Evidence → Reasoning',
        html: `<p><b>Claim:</b> your answer to the prompt. It must be <b>arguable</b>, not just a fact.</p>
               <p><b>Evidence:</b> a specific detail or quote from the passage.</p>
               <p><b>Reasoning:</b> explain <i>how</i> that evidence proves your claim. This is the part most students skip!</p>
               <div class="example"><div class="ex-label">Weak</div>Attaching the boat was important. “A boat is made to be buoyant.”<br><div class="ex-label" style="margin-top:6px">Strong</div>Attaching the boat was the most important step because, as Emma says, “A boat is made to be buoyant.” Without a boat, the go-kart would sink, and nothing else would matter.</div>` },
      { icon: '🥊', heading: 'The Opposing Claim & the Ending',
        html: `<p>The Forward argument rubric rewards addressing an <b>opposing claim</b>. Name the other side, then answer it:</p>
               <div class="frame">While some might argue that the propeller mattered most, <b>a propeller can’t help a go-kart that sinks.</b></div>
               <p>Finish with a <b>concluding statement</b> that restates your claim in new words. <i>Clearly… / In the end… / That is why…</i></p>
               <div class="tip">📏 Scored 0–3 on: Introduction · Reasons, details & opposing claim · Transitions & vocabulary · Conclusion · Command of language.</div>` }
    ],
    check: {
      stem: 'Which sentence is an <b>arguable claim</b> that answers the prompt?',
      options: [
        { t: 'Emma built an amphibious go-kart with her dad.', correct: false, why: 'True, but it’s a fact from the story. No one could argue against it.' },
        { t: 'Adding the propeller was the most important step because it is the only thing that moves the go-kart through water.', correct: true, why: 'Yes! It takes a side on “most important” and gives a reason.' },
        { t: 'Go-karts are fun to drive.', correct: false, why: 'It’s an opinion, but it doesn’t answer the prompt.' }
      ]
    }
  },
  items: [
    { id: 'L4-1', type: 'single', bonus: true, standard: 'ELA.W.8.2.a', skill: 'Claims', dok: 2, strategy: 'cer',
      stem: 'A student is planning a response to the prompt about the most important step in building the amphibious go-kart. Which sentence would make the <b>strongest claim</b>?',
      options: [
        { t: 'Emma watched several online videos about go-karts.', trap: 'A', why: 'That’s a fact from the story, not a claim. You can’t argue with it.' },
        { t: 'Building the go-kart took many different steps.', trap: 'C', why: 'True, but it doesn’t say WHICH step is most important — it dodges the prompt.' },
        { t: 'Attaching the boat to the go-kart’s frame was the most important step because it is what made the vehicle float.', correct: true, why: 'It answers the prompt (which step), takes a position (most important), and gives a reason (it made it float).' },
        { t: 'Every step in building the go-kart was equally important.', trap: 'D', why: 'The prompt asks you to choose ONE step. This refuses to answer the question.' }
      ],
      explain: 'A strong claim answers the exact question, takes a side, and hints at the reason.',
      lesson: 'Test your claim: (1) Does it answer the prompt? (2) Could someone disagree? (3) Does it include a reason (“because…”)? Three yeses = strong claim.' },

    { id: 'L4-2', type: 'multi', select: 2, bonus: true, standard: 'ELA.R.8.1', skill: 'Supporting Details', dok: 2, strategy: 'chunk',
      stem: 'A student claims that attaching the boat was the most important step. Which <b>two</b> details from the passage <b>best</b> support this claim? Select <b>two</b> options.',
      options: [
        { t: '“A boat is made to be buoyant,” Emma explained to Dad the following night.', correct: true, why: 'Buoyant = able to float. This explains WHY the boat matters.' },
        { t: '“If we attach a small boat to the go-kart’s frame, it should float.”', correct: true, why: 'This directly connects attaching the boat to floating.' },
        { t: '“Ahoy, matey!” she yelled to Dad as she drove her amphibious vehicle around the lake.', trap: 'A', why: 'A fun moment, but it shows Emma is happy — it doesn’t prove the boat step matters most.' },
        { t: 'Emma watched several online videos that showed people transforming go-karts into amphibious vehicles.', trap: 'A', why: 'This is about the research step, so it supports a different claim.' },
        { t: 'She felt strange sitting in a boat while driving around her driveway.', trap: 'C', why: 'This describes a feeling. It doesn’t show why the boat step was important.' }
      ],
      explain: 'The best evidence connects directly to the claim: the boat makes the go-kart float.',
      lesson: 'Relevant evidence = evidence that PROVES your exact claim. A detail can be true and interesting but still prove a different point. 🔍' },

    { id: 'L4-3', type: 'single', bonus: true, standard: 'ELA.W.8.2.a', skill: 'Counterclaims', dok: 3, strategy: 'counter',
      stem: 'Which sentence <b>best</b> addresses an <b>opposing claim</b> in an argument that attaching the boat was the most important step?',
      options: [
        { t: 'Attaching the boat was the most important step of all.', trap: 'A', why: 'This just repeats the claim. It never mentions the other side.' },
        { t: 'While some might argue that adding the propeller mattered most, a propeller is useless on a go-kart that cannot stay afloat.', correct: true, why: 'It names the other side (the propeller) and then answers it with a reason.' },
        { t: 'Some people think the propeller was the most important step, and they are right.', trap: 'D', why: 'This agrees with the other side, so it argues against your own claim!' },
        { t: 'Many people enjoy building go-karts with their families on weekends.', trap: 'C', why: 'Off topic — it doesn’t respond to any opposing claim.' }
      ],
      explain: 'A counterclaim response names the other side fairly, then explains why your claim is still stronger.',
      lesson: 'Counterclaim Sandwich: “While/Although [other side]…, [your answer + reason].” Don’t agree with the other side, and don’t skip the answer!' },

    { id: 'L4-4', type: 'write', mode: 'argumentative', standard: 'ELA.W.8.2.a', skill: 'Short Write: Argument', dok: 3, strategy: 'prompt',
      stem: 'Write a <b>one-paragraph</b> argument explaining which step in the process of building the amphibious go-kart is most important and why. Be sure to state your claim, use descriptive words and details to support your claim, and include a concluding statement.',
      reqs: [
        { phrase: 'one-paragraph', label: 'One paragraph', check: 'paragraph' },
        { phrase: 'which step in the process of building the amphibious go-kart is most important and why', label: 'Pick ONE step + explain WHY', check: 'because' },
        { phrase: 'state your claim', label: 'State your claim', check: 'claim' },
        { phrase: 'use descriptive words and details', label: 'Descriptive words & details', check: 'details' },
        { phrase: 'include a concluding statement', label: 'Concluding statement', check: 'conclusion' }
      ],
      keywords: ['boat', 'propeller', 'buoyant', 'float', 'wheel', 'sealant', 'gears', 'steering', 'research', 'plan', 'videos', 'styrofoam', 'frame', 'engine', 'leak'],
      exemplar: [
        ['The most important step in building Emma’s amphibious go-kart was attaching Mr. Jackson’s boat to the go-kart’s frame, because that is what allowed the vehicle to float.', 'intro'],
        [' As Emma explains to her dad, “A boat is made to be buoyant,” and without a buoyant base, the go-kart would simply sink to the bottom of the lake.', 'reasons'],
        [' Every other step depends on this one. For example, Dad cuts wheel wells into the bottom of the boat, and Emma drills a hole for the steering column; neither of those changes would matter if there were no boat to hold the driver above the water.', 'reasons'],
        [' While some might argue that adding the propeller was more important because it moves the vehicle through the water, a propeller is useless on a go-kart that cannot stay afloat.', 'counter'],
        [' In fact, when Emma “held her breath until she was sure that her go-kart was floating,” she showed that floating was the true test of her design.', 'reasons'],
        [' Clearly, attaching the boat was the step that turned an ordinary go-kart into a vehicle that could conquer both land and water.', 'concl']
      ],
      explain: 'A 3-point argument paragraph states a clear claim, supports it with specific details, answers an opposing claim, uses transitions, and ends with a concluding statement.',
      lesson: 'Use the prompt as your checklist, build with Claim → Evidence → Reasoning, add an opposing claim, and finish with a concluding statement.' }
  ],
  game: [
    { q: 'A CLAIM in an argument is…', a: ['a position you can argue', 'a fact everyone agrees on', 'a question', 'a summary'], c: 0 },
    { q: 'Evidence + explanation of HOW it proves the claim is called…', a: ['reasoning', 'a hook', 'a title', 'a counterclaim'], c: 0 },
    { q: 'Which phrase best introduces a counterclaim?', a: ['While it may be true that…', 'In conclusion…', 'For example…', 'First of all…'], c: 0 },
    { q: '“Buoyant” means…', a: ['able to float', 'heavy', 'fast', 'leaky'], c: 0 },
    { q: '“Amphibious” vehicle works…', a: ['on land and in water', 'only in water', 'only in the air', 'underground'], c: 0 },
    { q: 'How long is the Forward short write?', a: ['one paragraph', 'five paragraphs', 'one sentence', 'two pages'], c: 0 },
    { q: 'About how long is the short write?', a: ['10–20 minutes', '2 minutes', '1 hour', '3 days'], c: 0 },
    { q: 'On test day, the writer’s checklist is…', a: ['the prompt itself', 'a poster', 'given by the teacher', 'on the back'], c: 0 },
    { q: 'Short write is scored on a scale of…', a: ['0–3 points', '0–100', 'A–F', '1–10'], c: 0 },
    { q: 'Which phrase best starts a concluding statement?', a: ['Clearly,…', 'For example,…', 'First,…', 'Although,…'], c: 0 },
    { q: '“Sealant” is used to…', a: ['make something watertight', 'make it faster', 'paint it', 'steer it'], c: 0 },
    { q: 'The opposing claim is…', a: ['the other side of the argument', 'your main claim', 'your evidence', 'the title'], c: 0 },
    { q: 'Which is REASONING?', a: ['Without the boat, the go-kart would sink.', '“A boat is made to be buoyant.”', 'Emma built a go-kart.', 'Ahoy, matey!'], c: 0 },
    { q: 'Which word is too vague for good writing?', a: ['stuff', 'propeller', 'buoyant', 'watertight'], c: 0 }
  ]
};

const L5 = {
  id: 'L5', session: 2, num: 5, world: 2, ready: true, gameMode: 'cafe',
  title: 'Language Lab A', tagline: 'Spelling, Counterclaims, Verb Mood & Precise Words',
  passages: [], minutes: '12–15', color: '#f97316', icon: '🧪',
  skills: ['Spelling', 'Counterclaim Transitions', 'Verb Mood', 'Supporting an Argument', 'Precise Words'],
  strategyKeys: ['plug', 'counter', 'precise', 'timecheck'],
  mini: {
    title: 'Language Toolkit A',
    slides: [
      { icon: '🔤', heading: 'Spelling & Precise Words',
        html: `<p><b>Spelling items:</b> the misspelled word is often a <b>common word with one wrong letter</b>, not the hardest-looking word. “Fortitude” looks hard but is spelled right; “envesting” should be <b>investing</b>.</p>
               <p><b>Precise words</b> replace vague ones. “She is a good teacher” → “She is a <b>dedicated</b>, <b>supportive</b> teacher.”</p>
               <div class="tip">🚫 Slang like <i>awesome</i> or <i>chill</i> is too informal for a speech or essay.</div>` },
      { icon: '🥊', heading: 'Counterclaim Transitions',
        html: `<p>A <b>counterclaim</b> paragraph presents the other side. Introduce it with a transition that signals “some people disagree”:</p>
               <div class="frame">Although some people think… · While it may be true that… · Some may argue… · Opponents claim…</div>
               <p>⚠️ Watch out for transitions with a different job: <i>as a result of</i> (cause/effect), <i>an additional detail</i> (adding), <i>to conclude</i> (ending).</p>` },
      { icon: '🎭', heading: 'Verb Mood',
        html: `<table class="mini-table"><tr><th>Mood</th><th>Job</th><th>Example</th></tr>
               <tr><td>Indicative</td><td>states a fact</td><td>Bears <b>are</b> in the forest.</td></tr>
               <tr><td>Imperative</td><td>gives a command</td><td><b>Put</b> food in the box.</td></tr>
               <tr><td>Interrogative</td><td>asks</td><td><b>Did</b> you lock it?</td></tr>
               <tr><td>Conditional</td><td>what would happen if…</td><td>I <b>would</b> go if…</td></tr>
               <tr><td>Subjunctive</td><td>wish or imagined</td><td>If I <b>were</b> president…</td></tr></table>
               <p>💡 Rules often use the helping verb <b>must</b> (“We <b>must</b> put food in the box”). That sentence states a requirement; the command form is “<b>Put</b> food in the box.”</p>` }
    ],
    check: {
      stem: 'Which transition introduces a <b>counterclaim</b>?',
      options: [
        { t: 'As a result,', correct: false, why: 'That shows cause and effect.' },
        { t: 'Although some people believe', correct: true, why: 'Yes! It signals the opposing side.' },
        { t: 'To sum up,', correct: false, why: 'That signals a conclusion.' }
      ]
    }
  },
  items: [
    { id: 'L5-1', type: 'single', standard: 'ELA.L.8.6.c', skill: 'Spelling', dok: 1, strategy: 'plug',
      quote: ['In every student’s <u>academic</u> career, there may be some challenges. Perhaps a certain subject or topic of study will be more difficult. The student’s <u>reaction</u> to the situation is important. With a bit of <u>fortitude</u>, perhaps by <u>envesting</u> extra time in studying or asking a teacher for help, the student will likely experience success.'],
      stem: 'Read the paragraph. Which underlined word is <b>misspelled</b> and needs to be corrected?', quick: 'Which word is misspelled?',
      options: [
        { t: 'academic', trap: 'C', why: '“Academic” is spelled correctly.' },
        { t: 'reaction', trap: 'C', why: '“Reaction” is spelled correctly (re + action).' },
        { t: 'fortitude', trap: 'C', why: 'It looks unusual, but “fortitude” (strength of mind) is spelled correctly. Hard-looking ≠ misspelled!' },
        { t: 'envesting', correct: true, why: 'The correct spelling is “investing” (in + vest).' }
      ],
      explain: '“Envesting” should be “investing.” The prefix is in-, as in invest, invent, include.',
      lesson: 'Spelling trap: test writers put a tricky-looking but CORRECT word (fortitude) next to a common word with one wrong letter. Sound out each part: in-vest-ing.' },

    { id: 'L5-2', type: 'multi', select: 2, standard: 'ELA.W.8.3.b', skill: 'Counterclaim Transitions', dok: 2, strategy: 'counter',
      stem: 'Which transitional phrases would <b>best</b> introduce a <b>counterclaim</b> paragraph? Select <b>two</b> options.',
      options: [
        { t: 'as a result of', trap: 'A', why: 'This signals cause and effect, not the opposing side.' },
        { t: 'although some people think', correct: true, why: 'It introduces what other people believe — the opposing side.' },
        { t: 'an additional important detail', trap: 'A', why: 'This adds more support to YOUR side, not the other side.' },
        { t: 'while it may be true that', correct: true, why: 'It admits the other side has a point before you respond.' },
        { t: 'to conclude this essay', trap: 'A', why: 'This signals the ending, not a counterclaim.' }
      ],
      explain: 'Counterclaim transitions signal “here is what the other side says”: although some people think…, while it may be true that…',
      lesson: 'Sort transitions by JOB: adding (also, in addition), cause/effect (as a result), contrast/counterclaim (although, while it may be true), concluding (in conclusion). Match the job to the paragraph.' },

    { id: 'L5-3', type: 'dropdown', standard: 'ELA.L.8.5.b', skill: 'Verb Mood', dok: 2, strategy: 'plug',
      stem: 'Choose the word from each list that <b>best</b> completes the sentence.',
      segments: [
        'According to the campsite rules, we ',
        { options: ['will', 'would', 'must'], correct: 2, why: ['“Will” predicts what we’ll do, but a RULE tells what we are required to do.', '“Would” is conditional (what might happen if…). A rule isn’t conditional.', '“Must” shows a requirement — exactly what a rule is.'], traps: ['C', 'C', null] },
        ' put all our food into a special box because there ',
        { options: ['are', 'was', 'were'], correct: 0, why: ['“Bears” is plural and the danger is happening now, so “are” is correct.', '“Was” is singular and past tense — it doesn’t match “bears” or “will break.”', '“Were” is past tense, but the bears live there now (“will break into our cars”).'], traps: [null, 'D', 'D'] },
        ' bears living in the forest that will break into our cars if we leave the food there.'
      ],
      explain: 'Rules use “must” (requirement). “Bears” is plural and present, so “are.”',
      lesson: 'Plug-In Test: read the whole sentence with each choice. Ask: Is this a rule, a fact, or an imagined situation? Who or what is the subject — one or many? What time is it?' },

    { id: 'L5-4', type: 'single', standard: 'ELA.W.8.2.a', skill: 'Supporting an Argument', dok: 2, strategy: 'cer',
      stem: 'A student is writing an opinion piece arguing that the school should open its computer lab on weekends for students who need practice with unfamiliar software. Which quote from an interview would <b>best</b> support the argument?',
      options: [
        { t: 'Mrs. Hopkins, the school librarian, said, “Students spend so much time on the computer these days, they have stopped reading books.”', trap: 'D', why: 'This argues AGAINST more computer time — the opposite side.' },
        { t: '“It’s a great idea! As soon as I am done researching, I can send some emails out to a few of my friends,” said Anthony, an eighth-grade student.', trap: 'A', why: 'Anthony likes it, but he doesn’t give a reason students NEED computer practice.' },
        { t: '“More than half of the assignments I give out require some level of computer ability,” said Mr. Kennedy, a ninth-grade history teacher.', correct: true, why: 'A teacher with facts: students need computer skills for most assignments. That’s logical support.' },
        { t: 'Ms. Reynolds, a P.E. teacher, said, “Teens need time out in the sunshine and fresh air. The last thing they need is more time in front of a computer.”', trap: 'D', why: 'This opposes the argument.' }
      ],
      explain: 'The best support gives a logical reason tied to the claim: students need computer skills to complete their schoolwork.',
      lesson: 'Good support is (1) on YOUR side, (2) relevant to the exact claim, and (3) logical or factual, not just enthusiastic.' },

    { id: 'L5-5', type: 'multi', select: 2, standard: 'ELA.W.8.3.c', skill: 'Precise Words', dok: 2, strategy: 'precise',
      quote: ['We are grateful to Ms. Kinney for being our club advisor. She is a hardworking and <u>good</u> teacher!'],
      stem: 'A student plans to read these sentences in a speech. Which words could replace <u>good</u> to make the sentence more <b>precise</b>? Select <b>two</b> options.',
      options: [
        { t: 'dedicated', correct: true, why: 'Specific and formal — it describes HOW she is good (committed to the club).' },
        { t: 'fair', trap: 'C', why: 'Fair is a real quality, but nothing in the sentences is about fairness. It changes the meaning.' },
        { t: 'supportive', correct: true, why: 'Specific — it tells how she helps the club as its advisor.' },
        { t: 'awesome', trap: 'D', why: 'Too informal for a speech, and just as vague as “good.”' },
        { t: 'chill', trap: 'D', why: 'Slang — wrong tone for a formal speech of thanks.' }
      ],
      explain: '“Dedicated” and “supportive” are specific, formal, and fit an advisor who is being thanked.',
      lesson: 'Precise = specific + fits the meaning + fits the formal tone. Ask “good HOW?” and choose the word that answers it.' },

    { id: 'L5-6', type: 'dropdown', bonus: true, standard: 'ELA.L.8.5.b', skill: 'Verb Mood', dok: 2, strategy: 'plug',
      stem: 'Choose the verbs that correctly complete this sentence about an imagined situation.',
      segments: [
        'If I ',
        { options: ['was', 'were', 'am'], correct: 1, why: ['In everyday talk people say “was,” but imagined (subjunctive) situations use “were.”', 'Correct — the subjunctive mood uses “were” for things that aren’t true right now.', '“Am” states a fact, but this is imagined.'], traps: ['C', null, 'D'] },
        ' president of the student council, I ',
        { options: ['will', 'would', 'did'], correct: 1, why: ['“Will” treats it as a real plan, but it’s imagined.', 'Correct — the conditional “would” goes with an imagined “if.”', '“Did” is past tense — it doesn’t fit an imagined future.'], traps: ['C', null, 'D'] },
        ' start an e-waste recycling drive.'
      ],
      explain: 'Imagined (contrary-to-fact) situations use the subjunctive “were” + conditional “would.”',
      lesson: '“If I were…, I would…” is the classic subjunctive + conditional pair. It signals something imagined, not real.' },

    { id: 'L5-7', type: 'single', bonus: true, standard: 'ELA.L.8.6.c', skill: 'Spelling', dok: 1, strategy: 'plug',
      stem: 'Which word is spelled <b>correctly</b>?',
      options: [
        { t: 'definately', trap: 'C', why: 'Correct spelling: definitely (it has the word “finite” inside).' },
        { t: 'neccessary', trap: 'C', why: 'Correct spelling: necessary (one c, two s’s).' },
        { t: 'separate', correct: true, why: 'Correct! Memory trick: there’s “a rat” in sep-A-RAT-e.' },
        { t: 'occurence', trap: 'C', why: 'Correct spelling: occurrence (double c, double r).' }
      ],
      explain: '“Separate” is spelled correctly.',
      lesson: 'Use memory tricks for commonly misspelled words: “a rat” in separate, “finite” in definitely, one Collar and two Sleeves in neCeSSary.' },

    { id: 'L5-8', type: 'single', bonus: true, standard: 'ELA.W.8.2.a', skill: 'Counterclaims', dok: 3, strategy: 'counter',
      quote: ['Although some people think the school day should start later, ___'],
      stem: 'Which sentence ending <b>best</b> responds to the counterclaim in an essay arguing that the school day should <b>NOT</b> start later?',
      options: [
        { t: 'many students would enjoy sleeping in.', trap: 'D', why: 'This supports the other side instead of answering it.' },
        { t: 'a later start would push after-school jobs, sports, and homework later into the night.', correct: true, why: 'It answers the counterclaim with a logical reason for your side.' },
        { t: 'later start times are always a terrible idea.', trap: 'B', why: '“Always” and “terrible” are extreme — no reason is given.' },
        { t: 'some schools have different schedules.', trap: 'A', why: 'True, but it doesn’t respond to the counterclaim.' }
      ],
      explain: 'After naming the counterclaim, the writer must answer it with a reason that supports their own claim.',
      lesson: 'Counterclaim Sandwich: Although [other side], [your rebuttal + reason]. The rebuttal must push back, not agree.' }
  ],
  game: [
    { q: 'Which word is spelled correctly?', a: ['investing', 'envesting', 'invessting', 'investting'], c: 0 },
    { q: 'Which transition introduces a counterclaim?', a: ['While it may be true that', 'As a result', 'In addition', 'To conclude'], c: 0 },
    { q: 'Choose the present-tense verb: “Bears ___ living in the forest.”', a: ['are', 'was', 'were', 'is'], c: 0 },
    { q: 'A campsite RULE uses…', a: ['must', 'would', 'might', 'could have'], c: 0 },
    { q: 'Choose the verb: “If I ___ you, I would study.”', a: ['were', 'was', 'am', 'be'], c: 0 },
    { q: 'Which word is more precise than “good” in “a good teacher”?', a: ['dedicated', 'nice', 'awesome', 'okay'], c: 0 },
    { q: 'Which word is too informal for a speech?', a: ['chill', 'supportive', 'dedicated', 'grateful'], c: 0 },
    { q: 'Imperative mood…', a: ['gives a command', 'asks a question', 'imagines', 'states a fact'], c: 0 },
    { q: '“Fortitude” means…', a: ['strength of mind', 'fear', 'a fort', 'speed'], c: 0 },
    { q: 'Which word is spelled correctly?', a: ['separate', 'seperate', 'separete', 'sepperate'], c: 0 },
    { q: 'Which reason best supports opening the computer lab on weekends?', a: ['Most assignments need computer skills.', 'Teens need fresh air.', 'Kids stopped reading.', 'It sounds fun!'], c: 0 },
    { q: '“As a result” signals…', a: ['cause & effect', 'counterclaim', 'example', 'conclusion'], c: 0 },
    { q: 'Which word signals the conditional mood?', a: ['would', 'must', 'are', 'did'], c: 0 },
    { q: 'Which word is spelled correctly?', a: ['necessary', 'neccessary', 'necesary', 'neccesary'], c: 0 }
  ]
};

const L6 = {
  id: 'L6', session: 3, num: 6, world: 2, ready: true, gameMode: 'tower',
  title: 'Creativity', tagline: 'Writing Studio: Informative Paragraph (+ Narrative Bonus)',
  passages: [], minutes: '18–20', color: '#f97316', icon: '🎨',
  skills: ['Topic Sentences', 'Descriptive Details', 'Concluding Sentences', 'Short Write: Informative', 'Short Write: Narrative'],
  strategyKeys: ['prompt', 'precise', 'plug'],
  mini: {
    title: 'The Informative Paragraph (and a Narrative Backup Plan)',
    slides: [
      { icon: '💡', heading: 'Topic Sentence = Topic + Purpose',
        html: `<p>Session 3’s short write is <b>stand-alone</b>: there’s no passage, so your ideas come from your own experience and knowledge.</p>
               <p>Your first sentence should <b>introduce the topic</b> and <b>state your purpose</b>:</p>
               <div class="example"><div class="ex-label">Prompt asks:</div>what it means to be creative AND how it helps in life<br><div class="ex-label" style="margin-top:6px">Topic sentence that does both:</div>Being creative means using your imagination to find new ideas, and it helps people solve problems and express who they are.</div>` },
      { icon: '🎨', heading: 'Descriptive Words & Details',
        html: `<p>The prompt says “use <b>descriptive words and details</b>.” Turn general ideas into specific pictures:</p>
               <div class="frame">❌ Creative people do cool stuff.<br>✅ A creative cook turns leftover rice and a few vegetables into a sizzling stir-fry.</div>
               <p>Use transitions to organize: <i>For example · In addition · Another way · As a result</i>. End with a <b>summary sentence</b>: <i>In short… / Overall…</i></p>` },
      { icon: '📖', heading: 'Backup Plan: The Narrative Short Write',
        html: `<p>The Forward Exam can ask for an <b>argumentative</b>, <b>informative</b>, or <b>narrative</b> paragraph — and you won’t know which ahead of time.</p>
               <p>A strong <b>narrative paragraph</b>:</p>
               <ul><li>establishes the <b>situation and character</b></li><li>uses <b>dialogue and descriptive details</b></li><li>moves in order with <b>transitions</b> (at first, suddenly, finally)</li><li>ends with a <b>resolution</b></li></ul>
               <div class="tip">⭐ Try the Bonus narrative prompt at the end of Practice!</div>` }
    ],
    check: {
      stem: 'Which is the best <b>summary (concluding) sentence</b> for a paragraph about creativity?',
      options: [
        { t: 'For example, I like to draw.', correct: false, why: 'That’s a detail, not a conclusion.' },
        { t: 'In short, creativity helps people solve problems, express themselves, and make life more interesting.', correct: true, why: 'Yes — it wraps up the main idea with a concluding transition.' },
        { t: 'What does creativity mean?', correct: false, why: 'A question doesn’t close the paragraph.' }
      ]
    }
  },
  items: [
    { id: 'L6-1', type: 'single', bonus: true, standard: 'ELA.W.8.2.b', skill: 'Topic Sentences', dok: 2, strategy: 'prompt',
      stem: 'The prompt asks students to explain <b>what it means to be creative</b> and <b>how being creative can be helpful in life</b>. Which topic sentence <b>best</b> introduces the paragraph?',
      options: [
        { t: 'I am a very creative person.', trap: 'A', why: 'It’s about you, and it doesn’t explain what creativity means or how it helps.' },
        { t: 'Creativity means using imagination to come up with new ideas, and it helps people solve problems and express themselves.', correct: true, why: 'It covers BOTH parts of the prompt: what it means + how it helps.' },
        { t: 'Some people are creative and some are not.', trap: 'C', why: 'It doesn’t define creativity or explain how it helps.' },
        { t: 'Creativity is the most important thing in the entire world.', trap: 'B', why: 'Extreme — and it doesn’t explain anything.' }
      ],
      explain: 'A strong topic sentence answers every part of the prompt in a preview.',
      lesson: 'Count the jobs in the prompt (here: 1. what creativity means, 2. how it helps). Your topic sentence should touch all of them.' },

    { id: 'L6-2', type: 'single', bonus: true, standard: 'ELA.W.8.2.b', skill: 'Descriptive Details', dok: 2, strategy: 'precise',
      stem: 'Which sentence uses the most <b>descriptive words and details</b> to support the idea that creativity helps solve problems?',
      options: [
        { t: 'Creativity helps with a lot of things.', trap: 'C', why: '“A lot of things” is vague. What things? How?' },
        { t: 'Creative people are good at stuff.', trap: 'C', why: '“Good” and “stuff” are vague words.' },
        { t: 'When the class garden kept flooding, a creative student built a ditch from old gutters to carry the water to the thirsty tomato plants.', correct: true, why: 'Specific problem, specific creative solution, vivid words (flooding, thirsty).' },
        { t: 'Creativity always solves every problem.', trap: 'B', why: '“Always” and “every” are extreme — and there are no details.' }
      ],
      explain: 'Descriptive details name specific people, actions, and results instead of general words.',
      lesson: 'Swap Vague for Vivid: replace “things,” “stuff,” “good,” and “a lot” with exact nouns, strong verbs, and sensory words.' },

    { id: 'L6-3', type: 'dropdown', bonus: true, standard: 'ELA.W.8.3.b', skill: 'Transitions', dok: 2, strategy: 'plug',
      stem: 'Choose the transitions that best organize these sentences from an informative paragraph.',
      segments: [
        'Creativity helps people solve problems. ',
        { options: ['For example,', 'In conclusion,', 'However,'], correct: 0, why: ['An example follows, so “For example” fits.', 'It’s too early to conclude — this is the middle.', '“However” signals a contrast, but the next idea agrees.'], traps: [null, 'A', 'D'] },
        ' an engineer might design a bridge that bends in strong winds. ',
        { options: ['In addition,', 'As a result,', 'Instead,'], correct: 0, why: ['This adds a second way creativity helps.', 'Expression isn’t a result of the bridge — no cause and effect here.', '“Instead” means replacing something, which doesn’t fit.'], traps: [null, 'C', 'D'] },
        ' creativity lets people express who they are through art, music, and writing.'
      ],
      explain: 'Transitions show the relationship between ideas: example → addition.',
      lesson: 'Match the transition to the relationship: EXAMPLE (for example), ADD (in addition, also), CONTRAST (however), CAUSE (as a result), END (in short).' },

    { id: 'L6-4', type: 'write', mode: 'informative', standard: 'ELA.W.8.2.b', skill: 'Short Write: Informative', dok: 3, strategy: 'prompt',
      stem: 'Creativity can be expressed in many different ways. Being creative means different things to different people.<br><br>Write <b>one</b> paragraph explaining what it means to be creative and how being creative can be helpful in life. Be sure to introduce your topic, use descriptive words and details, and include a summary sentence.',
      reqs: [
        { phrase: 'one</b> paragraph', label: 'One paragraph', check: 'paragraph' },
        { phrase: 'what it means to be creative', label: 'Explain what creativity MEANS', check: 'define' },
        { phrase: 'how being creative can be helpful in life', label: 'Explain how it HELPS in life', check: 'helps' },
        { phrase: 'introduce your topic', label: 'Introduce the topic', check: 'claim' },
        { phrase: 'use descriptive words and details', label: 'Descriptive words & details', check: 'details' },
        { phrase: 'include a summary sentence', label: 'Summary sentence', check: 'conclusion' }
      ],
      keywords: ['creative', 'creativity', 'imagination', 'idea', 'ideas', 'invent', 'design', 'art', 'music', 'solve', 'problem', 'express', 'original'],
      exemplar: [
        ['Being creative means using your imagination to come up with new ideas or new ways of doing things, and it is a skill that helps people in almost every part of life.', 'intro'],
        [' Creativity is not only for artists who paint vivid murals or musicians who compose catchy songs; it also appears when a student invents a clever rhyme to remember vocabulary words or when a cook turns leftover rice and vegetables into a sizzling stir-fry.', 'reasons'],
        [' One way creativity helps is by solving problems. For example, when a group project hits a roadblock, a creative thinker can suggest a fresh approach instead of giving up.', 'reasons'],
        [' In addition, creativity lets people express who they are through writing, building, designing, or dancing, which can boost their confidence.', 'reasons'],
        [' Many careers, from engineering to marketing, also depend on workers who can imagine original solutions.', 'reasons'],
        [' In short, creativity is the ability to see possibilities that others miss, and it makes our lives more successful, meaningful, and interesting.', 'concl']
      ],
      explain: 'A 3-point informative paragraph introduces the topic and purpose, develops it with organized, descriptive details and transitions, and ends with a summary sentence.',
      lesson: 'Answer BOTH parts of the prompt (what it means + how it helps), give vivid examples, connect them with transitions, and finish with a summary sentence.' },

    { id: 'L6-5', type: 'write', mode: 'narrative', bonus: true, standard: 'ELA.W.8.2.c', skill: 'Short Write: Narrative', dok: 3, strategy: 'prompt',
      stem: 'Sometimes trying something new leads to an unexpected discovery.<br><br>Write <b>one</b> paragraph telling a story about a character who tries something new for the first time. Be sure to establish the situation and character, use dialogue and descriptive details, use transitions to show the order of events, and include a resolution.',
      reqs: [
        { phrase: 'one</b> paragraph', label: 'One paragraph', check: 'paragraph' },
        { phrase: 'establish the situation and character', label: 'Situation & character', check: 'claim' },
        { phrase: 'use dialogue and descriptive details', label: 'Dialogue & descriptive details', check: 'dialogue' },
        { phrase: 'use transitions to show the order of events', label: 'Sequence transitions', check: 'transitions' },
        { phrase: 'include a resolution', label: 'Resolution', check: 'conclusion' }
      ],
      keywords: ['first', 'new', 'tried', 'nervous', 'finally', 'suddenly'],
      exemplar: [
        ['Maya had never held a fishing rod before, so when her grandfather handed her one at the edge of the foggy lake, her stomach twisted into a knot.', 'intro'],
        [' “Just cast it out and be patient,” he said, his voice as calm as the gray water.', 'reasons'],
        [' At first, her line tangled in the reeds, and she groaned as cold drops splashed her sneakers.', 'reasons'],
        [' After a few more tries, however, the bobber landed with a soft plop in the middle of the lake.', 'trans'],
        [' Suddenly, the rod jerked so hard that Maya nearly dropped it, and she reeled with all her strength until a shimmering silver fish flipped onto the dock.', 'reasons'],
        [' Finally, as her grandfather cheered, Maya realized that the scariest part of trying something new is simply starting, and she was already asking when they could come back.', 'concl']
      ],
      explain: 'A 3-point narrative paragraph sets up the situation and character, uses dialogue and description in a logical order with transitions, and resolves the story.',
      lesson: 'Hook → events in order (at first, then, suddenly) → resolution that shows how the character feels or changes. Show with senses and dialogue instead of just telling.' }
  ],
  game: [
    { q: 'Topic sentence should…', a: ['introduce topic + purpose', 'give the last detail', 'ask a random question', 'be a quote'], c: 0 },
    { q: 'Which phrase is the most descriptive?', a: ['a sizzling stir-fry', 'some food', 'good stuff', 'a thing'], c: 0 },
    { q: 'Which phrase best starts a summary sentence?', a: ['In short,', 'For example,', 'First,', 'Although,'], c: 0 },
    { q: 'Which transition ADDS an idea?', a: ['In addition,', 'However,', 'Instead,', 'In conclusion,'], c: 0 },
    { q: 'Which transition introduces an EXAMPLE?', a: ['For instance,', 'Therefore,', 'Finally,', 'Although,'], c: 0 },
    { q: 'Session 3 short write has…', a: ['no passage', 'two passages', 'a video', 'a chart'], c: 0 },
    { q: 'Narrative paragraphs need a…', a: ['resolution', 'counterclaim', 'thesis statement', 'bibliography'], c: 0 },
    { q: 'Which transition shows the order of events?', a: ['Suddenly,', 'In contrast,', 'For example,', 'Similarly,'], c: 0 },
    { q: 'Which word is vague?', a: ['things', 'stir-fry', 'murals', 'engineer'], c: 0 },
    { q: '“Show, don’t tell” means use…', a: ['senses & details', 'more adverbs', 'all caps', 'shorter words'], c: 0 },
    { q: 'Forward short write modes can be…', a: ['argument, informative, OR narrative', 'only argument', 'only poems', 'only letters'], c: 0 },
    { q: 'What is the job of informative writing?', a: ['explain or inform', 'persuade', 'entertain only', 'rhyme'], c: 0 },
    { q: 'Dialogue goes inside…', a: ['quotation marks', 'parentheses', 'brackets', 'nothing'], c: 0 },
    { q: 'Creativity is best defined as…', a: ['using imagination for new ideas', 'drawing only', 'copying', 'being loud'], c: 0 }
  ]
};

const L7 = {
  id: 'L7', session: 3, num: 7, world: 2, ready: true, gameMode: 'chests',
  title: 'Language Lab B', tagline: 'Active Voice, Sources, Tense, Transitions & Roots',
  passages: [], minutes: '12–15', color: '#f97316', icon: '🧬',
  skills: ['Active & Passive Voice', 'Research Sources', 'Verb Tense', 'Transitions', 'Greek & Latin Roots'],
  strategyKeys: ['zombies', 'timecheck', 'roots', 'source'],
  mini: {
    title: 'Language Toolkit B',
    slides: [
      { icon: '🧟', heading: 'Active vs. Passive Voice',
        html: `<p><b>Active:</b> the subject DOES the action. → <i>The team challenged us.</i></p>
               <p><b>Passive:</b> the subject RECEIVES the action. → <i>We were challenged by the team.</i></p>
               <div class="example"><div class="ex-label">The “By Zombies” Test</div>Add “by zombies” after the verb. If it still makes sense, it’s passive!<br>“The birds had been scared away <b>by zombies</b>.” ✔ passive<br>“Johnny is the best violinist <b>by zombies</b>.” ✘ active</div>
               <p>Passive voice often uses a form of <b>be</b> + a past participle (<i>was taken, is being completed, had been scared</i>).</p>` },
      { icon: '⏰', heading: 'Keep Verb Tense Consistent',
        html: `<p>Verbs about the same time should match. Look for <b>time clues</b>:</p>
               <div class="frame">Yesterday we <b>walked</b>… we <b>got</b> there… I wished I <b>had brought</b> my gloves. ✔<br>…I wished I <s>have brought</s> my gloves. ✘ (jumps to present)</div>
               <p>Exception: <b>general truths</b> can stay in the present (“The frozen lake <b>is</b> an excellent place to skate”).</p>` },
      { icon: '🌳', heading: 'Roots & Research Sources',
        html: `<table class="mini-table"><tr><th>Root</th><th>Meaning</th><th>Words</th></tr>
               <tr><td>fort</td><td>strength</td><td>fortify, fortress, effort</td></tr>
               <tr><td>chron</td><td>time</td><td>chronological, synchronize</td></tr>
               <tr><td>port</td><td>carry</td><td>transport, portable</td></tr>
               <tr><td>dict</td><td>say</td><td>predict, dictionary</td></tr></table>
               <p><b>Best research source</b> = <u>relevant</u> (exact topic) + <u>reliable</u> (expert, library, .gov/.edu) + <u>useful facts</u>.</p>` }
    ],
    check: {
      stem: 'Use the “By Zombies” test. Which sentence is in the <b>passive</b> voice?',
      options: [
        { t: 'The cat chased the mouse.', correct: false, why: '“The cat chased the mouse by zombies” makes no sense → active.' },
        { t: 'The mouse was chased.', correct: true, why: '“The mouse was chased by zombies” works → passive!' },
        { t: 'The mouse ran fast.', correct: false, why: 'Active — the mouse does the running.' }
      ]
    }
  },
  items: [
    { id: 'L7-1', type: 'single', standard: 'ELA.L.8.5.a', skill: 'Active & Passive Voice', dok: 2, strategy: 'zombies',
      stem: 'Which sentence is written in the <b>active</b> voice?',
      options: [
        { t: 'The report is being completed by Dana and me.', trap: 'C', why: 'Passive — the report receives the action. (“…being completed by zombies” works.)' },
        { t: 'We were challenged to a rematch by the losing team.', trap: 'C', why: 'Passive — “we” receive the challenge. The doer (the losing team) comes after “by.”' },
        { t: 'The birds had been scared away by the loud noises.', trap: 'C', why: 'Passive — the birds receive the action. Notice “had been scared.”' },
        { t: 'Johnny is the best violinist in the school orchestra.', correct: true, why: 'Active — the subject (Johnny) is the focus, and no one is acting on him. “…by zombies” makes no sense.' }
      ],
      explain: 'Three choices use be + past participle + “by ___” (passive). Only the Johnny sentence is active.',
      lesson: 'The “By Zombies” Test: if you can add “by zombies” after the verb and it still makes sense, the sentence is passive.' },

    { id: 'L7-2', type: 'single', standard: 'ELA.W.8.8', skill: 'Research Sources', dok: 2, strategy: 'source',
      stem: 'A student is writing a research paper about how to grow fruits and vegetables in a garden. Which source would provide the <b>most accurate</b> information?',
      options: [
        { t: 'an interview with a person who sells tomato plants at a farmers market each weekend', trap: 'C', why: 'This person may know about tomatoes, but one seller’s experience isn’t the most accurate source for ALL fruits and vegetables.' },
        { t: 'a newspaper article titled “Ten Tips for Growing a Successful Garden”', correct: true, why: 'It is directly about how to grow a garden and comes from a published source with facts.' },
        { t: 'a library book titled <i>A Walking Tour of Gardens to Discover in Europe</i>', trap: 'A', why: 'Reliable, but it’s about touring gardens, not how to grow food.' },
        { t: 'an online article discussing why it is important to have community gardens', trap: 'A', why: 'It’s about WHY gardens matter, not HOW to grow fruits and vegetables.' }
      ],
      explain: 'The best source matches the exact topic (how to grow a garden) and gives factual tips.',
      lesson: 'Source Check: Is it about my EXACT topic? Is it reliable? Does it give useful facts? A reliable source on the wrong topic is still the wrong source.' },

    { id: 'L7-3', type: 'hottext', standard: 'ELA.L.8.5.c', skill: 'Verb Tense', dok: 2, strategy: 'timecheck',
      stem: 'Click the underlined phrase that should be revised to correct a <b>shift in verb tense</b>.',
      sentences: [
        { t: 'My friends and I walked', trap: 'C', why: '“Walked” is past tense, which matches the rest of the story.' },
        ' several blocks to the park because ',
        { t: 'the frozen lake is', trap: 'C', why: 'This states a general truth (the lake is a great place to skate), so present tense is acceptable.' },
        ' an excellent place to ice skate. Once ',
        { t: 'we got', trap: 'C', why: '“Got” is past tense and matches the story.' },
        ' there, however, I wished ',
        { t: 'I have brought', correct: true, why: 'This jumps to present perfect. It should be “I had brought” to match the past tense.' },
        ' my gloves since it felt so cold.'
      ],
      explain: 'The story happened in the past (walked, got, wished, felt). “Have brought” shifts tense; it should be “had brought.”',
      lesson: 'Time-Word Check: the story is told in the past. Every action in that story should use past forms (walked, got, had brought). General truths may stay in the present.' },

    { id: 'L7-4', type: 'dropdown', standard: 'ELA.W.8.3.b', skill: 'Transitions', dok: 2, strategy: 'plug',
      stem: 'Choose the transition from each list that correctly completes the sentence.',
      segments: [
        { options: ['Before', 'After', 'During', 'Meanwhile'], correct: 1, why: ['He became interested AFTER the months of helping, not before.', 'Correct — the months of helping came first, then his interest grew.', '“During spending” isn’t grammatical.', '“Meanwhile” shows two things at once and doesn’t fit before “spending.”'], traps: ['D', null, 'C', 'C'] },
        ' spending several months helping his uncle fix cars, Vinay ',
        { options: ['in addition', 'not only', 'of course', 'at this time'], correct: 1, why: ['“In addition” doesn’t pair with “but he also.”', 'Correct — “not only… but also” is a pair.', '“Of course” doesn’t connect to “but he also.”', '“At this time” doesn’t pair with “but he also.”'], traps: ['C', null, 'C', 'C'] },
        ' became more interested in cars, but he also dreamed of owning an auto shop someday.'
      ],
      explain: '“After” shows the order of events, and “not only… but also” is a paired transition.',
      lesson: 'Some transitions come in pairs: not only… but also, either… or, both… and. Spot the second half (“but he also”) to choose the first half.' },

    { id: 'L7-5', type: 'multi', select: 2, standard: 'ELA.L.8.2', skill: 'Greek & Latin Roots', dok: 2, strategy: 'roots',
      quote: ['Amy’s grandfather told her and her friends to <b>fortify</b> the walls of the playhouse so that it could withstand the upcoming rainstorm.'],
      stem: 'The Latin root <i>fort</i> means “strength.” Based on this and the sentence, which <b>two</b> words have a similar meaning to <b>fortify</b>? Select <b>two</b> options.',
      options: [
        { t: 'prepare', correct: true, why: 'In this sentence they fortify the walls to get them READY for the storm — to prepare them.' },
        { t: 'decorate', trap: 'C', why: 'Decorating makes walls look nice, not stronger.' },
        { t: 'brace', correct: true, why: 'Brace = support and strengthen. That matches fort = strength.' },
        { t: 'assemble', trap: 'C', why: 'Assemble means put together, not make stronger.' },
        { t: 'duplicate', trap: 'C', why: 'Duplicate means to make a copy. Copying the walls would not make them stronger or readier for the storm.' }
      ],
      explain: 'Fortify = make strong (fort) so the playhouse is prepared for the storm: brace and prepare.',
      lesson: 'Root Detective: fort = strength (fortress, effort, comfort). Combine the root meaning with the sentence’s purpose (“withstand the storm”).' },

    { id: 'L7-6', type: 'single', bonus: true, standard: 'ELA.L.8.5.a', skill: 'Active & Passive Voice', dok: 2, strategy: 'zombies',
      quote: ['The championship trophy was won by our robotics team.'],
      stem: 'Which revision changes the sentence to the <b>active</b> voice without changing its meaning?',
      options: [
        { t: 'Our robotics team won the championship trophy.', correct: true, why: 'The doer (our team) is now the subject and does the action.' },
        { t: 'The championship trophy had been won by our robotics team.', trap: 'C', why: 'Still passive — it just changed the tense.' },
        { t: 'The championship trophy was won.', trap: 'C', why: 'Still passive, and now we don’t know who won it.' },
        { t: 'The robotics team lost the championship trophy.', trap: 'D', why: 'Active, but it flips the meaning!' }
      ],
      explain: 'To make a sentence active, move the doer into the subject spot.',
      lesson: 'Passive → Active: find the doer (after “by”), make it the subject, and use an action verb: “by our team” → “Our team won…”' },

    { id: 'L7-7', type: 'multi', select: 2, bonus: true, standard: 'ELA.L.8.2', skill: 'Greek & Latin Roots', dok: 2, strategy: 'roots',
      stem: 'The Greek root <i>chron</i> means “time.” Which <b>two</b> words are related to time? Select <b>two</b> options.',
      options: [
        { t: 'chronological', correct: true, why: 'Chronological order = in time order.' },
        { t: 'chorus', trap: 'C', why: 'Looks similar (ch-), but it’s about singing, not time.' },
        { t: 'synchronize', correct: true, why: 'Syn (together) + chron (time) = happen at the same time.' },
        { t: 'chrome', trap: 'C', why: 'Chrome is a shiny metal — no time meaning.' },
        { t: 'crowned', trap: 'C', why: 'Sounds similar, but it has no root meaning time.' }
      ],
      explain: 'Chronological and synchronize both contain chron (time).',
      lesson: 'Look for the full root, not just similar letters. Chron = time: chronic, chronicle, chronological, synchronize.' },

    { id: 'L7-8', type: 'dropdown', bonus: true, standard: 'ELA.L.8.5.c', skill: 'Verb Tense', dok: 2, strategy: 'timecheck',
      stem: 'Choose the verbs that keep the tense consistent.',
      segments: [
        'Yesterday, Jordan ',
        { options: ['finishes', 'finished', 'will finish'], correct: 1, why: ['Present tense doesn’t match “yesterday.”', 'Past tense matches “yesterday.”', 'Future tense doesn’t match “yesterday.”'], traps: ['D', null, 'D'] },
        ' his science project, and then he ',
        { options: ['shows', 'showed', 'is showing'], correct: 1, why: ['Shifts to present tense.', 'Stays in the past, like “finished.”', 'Shifts to present progressive.'], traps: ['D', null, 'D'] },
        ' it to his teacher.'
      ],
      explain: '“Yesterday” locks the sentence in the past: finished, showed.',
      lesson: 'Find the time word first (yesterday, tomorrow, now). Then make every verb match that time.' },

    { id: 'L7-9', type: 'single', bonus: true, standard: 'ELA.W.8.8', skill: 'Research Sources', dok: 2, strategy: 'source',
      stem: 'A student is researching the history of Wisconsin’s state parks. Which source is most likely to be <b>reliable</b>?',
      options: [
        { t: 'the Wisconsin Department of Natural Resources website (dnr.wisconsin.gov)', correct: true, why: 'A government agency that manages the parks — an expert, official source.' },
        { t: 'a social media post from someone who visited a park last summer', trap: 'C', why: 'Personal opinion, not a reliable historical source.' },
        { t: 'a blog that sells camping gear and lists the “best parks to visit”', trap: 'C', why: 'It’s selling products and giving opinions, not history.' },
        { t: 'a movie review of a film set in a national forest', trap: 'A', why: 'Wrong topic — a movie review isn’t about Wisconsin park history.' }
      ],
      explain: 'Official agencies and expert organizations are the most reliable sources for factual research.',
      lesson: 'Reliable sources: government (.gov), schools (.edu), encyclopedias, library databases, and experts. Be careful with ads, blogs, and social media.' }
  ],
  game: [
    { q: '“The ball was thrown by Sam.” is…', a: ['passive', 'active', 'imperative', 'future'], c: 0 },
    { q: 'Which sentence is in the active voice?', a: ['Sam threw the ball.', 'The ball was thrown.', 'The ball had been thrown.', 'By Sam, thrown.'], c: 0 },
    { q: 'The root “fort” (as in fortify) means…', a: ['strength', 'time', 'carry', 'say'], c: 0 },
    { q: 'The root “chron” (as in chronological) means…', a: ['time', 'color', 'sound', 'water'], c: 0 },
    { q: 'The root “port” (as in portable) means…', a: ['carry', 'see', 'write', 'break'], c: 0 },
    { q: 'The root “dict” (as in dictate) means…', a: ['say', 'hear', 'build', 'run'], c: 0 },
    { q: 'Choose the verb: “Yesterday I ___ my gloves.”', a: ['forgot', 'forget', 'will forget', 'forgets'], c: 0 },
    { q: 'Choose the verb: “I wished I ___ brought gloves.”', a: ['had', 'have', 'has', 'will have'], c: 0 },
    { q: 'Which words finish the pair “not only … ___”?', a: ['but also', 'and so', 'or not', 'then'], c: 0 },
    { q: 'Which source is the most reliable?', a: ['a .gov website', 'a random blog', 'a social post', 'an ad'], c: 0 },
    { q: 'Which source best explains HOW to grow a garden?', a: ['“Ten Tips for Growing a Garden”', 'A Walking Tour of Europe', 'Why Gardens Matter', 'A movie review'], c: 0 },
    { q: '“Fortify” the walls means…', a: ['strengthen them', 'paint them', 'remove them', 'copy them'], c: 0 },
    { q: 'The “By Zombies” test checks for…', a: ['passive voice', 'spelling', 'tense', 'theme'], c: 0 },
    { q: '“Synchronize” means happen…', a: ['at the same time', 'in water', 'loudly', 'backward'], c: 0 }
  ]
};

/* Replace the Stage 1 placeholders with the full quests */
[L4, L5, L6, L7].forEach(Lx => {
  const i = FQ.lessons.findIndex(l => l.id === Lx.id);
  if (i >= 0) FQ.lessons[i] = Lx; else FQ.lessons.push(Lx);
});
/* Rotate breakout modes for Stage 1 quests too */
Object.assign(FQ.lessons.find(l => l.id === 'L1'), { gameMode: 'chests' });
Object.assign(FQ.lessons.find(l => l.id === 'L2'), { gameMode: 'cafe' });
Object.assign(FQ.lessons.find(l => l.id === 'L3'), { gameMode: 'tower' });
