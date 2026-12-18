/* Forward Quest — Stage 4: Extra Training (Quests 13–17), harder Part B items, Prompt Decoder, Rematch drills.
   All content in this file is teacher-made practice modeled on the Forward Exam formats described by Wisconsin DPI.
   Standard codes follow the numbering pattern used in DPI's Grade 8 practice-test key
   (e.g., L.8.5.a voice, L.8.5.b mood, L.8.5.c shifts, L.8.6.c spelling, W.8.8 research sources).
   Facts in "Guardians of the Great Lakes" were checked against NPS, U.S. Coast Guard History Office, and National Archives pages. */
window.FQ = window.FQ || {};

/* ===================== New passages (original, teacher-made) ===================== */
FQ.passages.lights = {
  title: 'Guardians of the Great Lakes', genre: 'Informational', source: 'Teacher-made practice passage',
  blocks: [
    { p: 'Long before GPS and radar, sailors on the Great Lakes faced a serious danger every time the sun went down. Storms on these huge freshwater lakes can whip up towering waves with little warning, and rocky shorelines and hidden reefs have wrecked thousands of ships. To guide ships safely, people built lighthouses along the coasts and on lonely islands.' },
    { h: 'Dangerous Waters' },
    { p: 'A lighthouse did two important jobs. At night, its beam warned captains that land or danger was near. During the day, its tall tower served as a landmark that sailors could recognize. Each lighthouse also had its own pattern of flashes, called its “characteristic,” so that sailors could tell one light from another.' },
    { h: 'A Brighter Beam' },
    { p: 'Early lighthouses used open flames and oil lamps with mirrors, but much of their light was wasted. In 1822, a French scientist named Augustin Fresnel designed a new kind of lens. It used rings of glass prisms, arranged in a shape like a beehive, to gather light and bend it into a single powerful beam. Before his invention, the brightest lighthouse beams could be seen only about 8 to 12 miles away. A Fresnel lens could send light all the way to the horizon, more than 20 miles away. Lighthouses around the world soon adopted his design.' },
    { p: 'Keeping the light shining was hard work. Lighthouse keepers trimmed wicks, polished the glass, wound the clockwork machinery that turned the lens, and stayed awake through the night, especially during storms.' },
    { h: 'Help from the Shore' },
    { p: 'A lighthouse could warn ships, but it could not pull sailors out of the water. In 1878, the United States Life-Saving Service was established as its own government agency. Crews of “surfmen” lived at stations along the coasts and rowed out in small boats to rescue people from wrecks, often in terrible weather.' },
    { p: 'In 1915, the Life-Saving Service joined with the Revenue Cutter Service to form the United States Coast Guard. In 1939, the U.S. Lighthouse Service became part of the Coast Guard as well.' },
    { h: 'Lights That Still Shine' },
    { p: 'Today, ships rely on satellites and electronic charts, but lighthouses remain important landmarks, and some still guide boats at night. Wisconsin is home to many historic lighthouses. Apostle Islands National Lakeshore, which includes 21 islands in Lake Superior, has the largest collection of lighthouses in the National Park System. Visitors can explore some of these towers and imagine the long, lonely nights of the keepers who kept their lights burning.' }
  ]
};
FQ.passages.keeper = {
  title: 'The Night the Light Stood Still', genre: 'Literary Fiction', source: 'Teacher-made practice passage',
  blocks: [
    { p: 'The wind had been howling around Sand Rock Light since supper, and by nine o’clock the whole tower seemed to shudder with every gust. Twelve-year-old Nell Larsen pressed her forehead against the cold kitchen window. Out on Lake Superior, the waves rose like gray mountains, crashed white against the rocks, and fell back into the dark.' },
    { p: '“Steamer’s due tonight,” Papa said, pulling on his oilskin coat. “The Marquette, coming up from Duluth. If she loses sight of our light, she’ll run onto the reef.”' },
    { p: 'Nell nodded. She had heard the story a hundred times: before Sand Rock had a light, three ships had broken apart on that reef in a single autumn.' },
    { p: 'Papa climbed the spiral stairs to the lantern room, and Nell followed with the oil can. Above them, the great glass lens glittered like a giant beehive made of ice. Every night, a clockwork machine turned it slowly, sending a flash across the water every ten seconds. That flash was Sand Rock’s own signal.' },
    { p: 'Then, just after ten, Nell heard a sharp crack. The lens shuddered and stopped. Papa’s face went pale. “The gear’s split,” he said, kneeling beside the machine. “I can fix it, but not until daylight.”' },
    { p: '“Then the light won’t flash,” Nell whispered. Without its flash, the captain of the Marquette might mistake Sand Rock for a different light, or might not recognize it at all.' },
    { p: 'Papa looked at her. “Unless we turn it ourselves.”' },
    { p: 'For the next eight hours, they took turns pushing the heavy lens by hand, counting the seconds under their breath. At first Nell’s arms burned after only a few minutes. By two in the morning, her shoulders ached and her eyes stung, but every time she wanted to stop, she pictured the steamer’s crew peering into the storm, searching for Sand Rock’s flash.' },
    { p: '“Ten seconds, Nell,” Papa reminded her gently each time she slowed down. “Steady as a heartbeat.”' },
    { p: 'Near dawn, a cluster of tiny lights appeared on the black water. Nell held her breath as the steamer swung wide around the reef and slipped safely into the open lake. Three long blasts of its whistle echoed across the waves.' },
    { p: '“That’s for you,” Papa said, resting his hand on her shoulder.' },
    { p: 'Nell was too tired to answer. But as the sun rose pink over the islands, she smiled. Nobody aboard the Marquette would ever know her name, and that was all right. The light had kept its promise.' }
  ]
};

Object.assign(FQ.strategies, {
  punct:   { icon: '✒️', name: 'Punctuation Purpose Check', when: 'Commas, dashes, ellipses',
             steps: ['Ask what the mark is FOR: a pause, a break, an interruption, or left-out words?', 'Comma = small pause or extra info. Dash = sudden break or strong interruption. Ellipsis (…) = trailing off or words left out of a quote.', 'Read the sentence with the pause. Does it sound and mean right?'] },
  verbals: { icon: '🧬', name: 'Verbal Detective', when: 'Gerunds, participles, infinitives',
             steps: ['Find the verb-looking word. Is it acting as the main verb? If not, it’s a verbal.', '-ing word used as a NOUN = gerund (Swimming is fun).', '-ing/-ed word DESCRIBING a noun = participle (the tired rower).', '“to” + verb = infinitive (to win).'] },
  research:{ icon: '🧭', name: 'Research Road Map', when: 'Research questions',
             steps: ['Question: focused, not too broad, not yes/no.', 'Source: relevant + reliable + current.', 'Notes: paraphrase in your own words; quote only when exact words matter.', 'Credit: always say where the idea came from.'] }
});

/* ===================== Quest 13: Language Lab C — Punctuation & Spelling ===================== */
const L13 = {
  id: 'L13', session: 2, num: 13, world: 5, ready: true, gameMode: 'cafe',
  title: 'Language Lab C', tagline: 'Commas, Dashes, Ellipses, Capitals & Spelling',
  passages: [], minutes: '10–15', color: '#6366f1', icon: '✒️',
  skills: ['Dashes & Breaks', 'Ellipses', 'Commas', 'Spelling', 'Capitalization'],
  strategyKeys: ['punct', 'plug'],
  mini: { title: 'Punctuation With a Purpose', slides: [
    { icon: '➖', heading: 'Dash vs. Comma vs. Ellipsis',
      html: `<table class="mini-table"><tr><th>Mark</th><th>Job</th><th>Example</th></tr>
        <tr><td>Comma ,</td><td>small pause; extra information</td><td>My cousin, who lives in Green Bay, plays trumpet.</td></tr>
        <tr><td>Dash —</td><td>sudden break or strong interruption</td><td>I was about to leave—wait, where are my keys?</td></tr>
        <tr><td>Ellipsis …</td><td>trailing off, a pause, or words left out of a quote</td><td>“Maybe it was just the wind…”</td></tr></table>` },
    { icon: '✂️', heading: 'Ellipses in Quotations',
      html: `<p>When you shorten a quote, an ellipsis shows <b>where words were removed</b>, and the meaning must stay the same.</p>
        <div class="example"><div class="ex-label">Original</div>“The new $5 note has two raised dots at the top and bottom of the bill, beside the clear window, so that the visually impaired can sense the bill’s denomination…”<br><div class="ex-label" style="margin-top:6px">Shortened correctly</div>“The new $5 note has two raised dots … so that the visually impaired can sense the bill’s denomination…”</div>` },
    { icon: '🔤', heading: 'Spelling & Capitals Survival Kit',
      html: `<ul><li><b>i before e</b> except after c (receive, believe), but watch for exceptions like <i>weird</i>.</li><li>Double letters to watch: a<b>cc</b>o<b>mm</b>odate, e<b>mb</b>a<b>rr</b>a<b>ss</b>, o<b>cc</b>u<b>rr</b>ed.</li><li>Capitalize <b>specific names</b> (Apostle Islands National Lakeshore, Lake Superior), but not general words or directions (northern Wisconsin).</li></ul>` }
  ], check: { stem: 'Which mark shows a <b>sudden break</b> in thought?', options: [
    { t: 'a dash', correct: true, why: 'Yes! Dashes signal sudden breaks or interruptions.' },
    { t: 'a period', correct: false, why: 'A period ends a sentence.' },
    { t: 'a question mark', correct: false, why: 'That ends a question.' } ] } },
  items: [
    { id: 'L13-1', type: 'single', standard: 'ELA.L.8.6.a', skill: 'Dashes & Breaks', dok: 1, strategy: 'punct',
      stem: 'Which sentence uses a <b>dash</b> correctly to show a sudden break in thought?',
      options: [
        { t: 'I was about to leave—wait, where are my keys?', correct: true, why: 'The dash marks the sudden interruption when the speaker stops mid-thought.' },
        { t: 'I was about to leave, wait where are my keys?', trap: 'C', why: 'A comma is too weak for a sudden break, and a comma is missing after “wait.”' },
        { t: 'I was about—to leave wait, where are my keys?', trap: 'C', why: 'The dash interrupts the wrong spot, in the middle of “about to leave.”' },
        { t: 'I was about to leave… wait—where—are my keys?', trap: 'B', why: 'Too many marks. The extra dashes chop up the question for no reason.' }
      ], explain: 'A dash signals a sudden break or interruption in thought.', lesson: 'Purpose Check: sudden break = dash. Read it aloud. You should hear the sharp stop right where the dash is.' },
    { id: 'L13-2', type: 'single', standard: 'ELA.L.8.6.b', skill: 'Ellipses', dok: 2, strategy: 'punct',
      quote: ['“Each lighthouse also had its own pattern of flashes, called its ‘characteristic,’ so that sailors could tell one light from another.”'],
      stem: 'A student wants to shorten this quotation. Which version uses an <b>ellipsis</b> correctly and keeps the original meaning?',
      options: [
        { t: '“Each lighthouse also had its own pattern of flashes … so that sailors could tell one light from another.”', correct: true, why: 'The ellipsis shows where words were removed, and the meaning stays the same.' },
        { t: '“Each lighthouse also had its own pattern of flashes so that sailors could tell one light from another.”', trap: 'C', why: 'Words were removed with no ellipsis, so the quote pretends to be exact when it isn’t.' },
        { t: '“Each lighthouse … could tell one light from another.”', trap: 'D', why: 'This changes the meaning. Now it sounds like the lighthouse can tell lights apart.' },
        { t: '“Each lighthouse also had its own pattern of flashes—so that sailors could tell one light from another.”', trap: 'C', why: 'A dash doesn’t show that words were left out.' }
      ], explain: 'Use an ellipsis to mark removed words, and never let the cut change the meaning.', lesson: 'When you trim a quote: (1) mark the cut with …, (2) reread to make sure the author’s meaning didn’t change.' },
    { id: 'L13-3', type: 'multi', select: 2, standard: 'ELA.L.8.6.a', skill: 'Commas', dok: 2, strategy: 'punct',
      stem: 'Which <b>two</b> sentences use commas correctly? Select <b>two</b> options.',
      options: [
        { t: 'Although the storm was fierce, the ship reached the harbor.', correct: true, why: 'A comma correctly follows the introductory clause.' },
        { t: 'My cousin, who lives in Green Bay, plays the trumpet.', correct: true, why: 'Commas set off the extra (nonessential) information.' },
        { t: 'The keeper climbed the stairs, and, polished the lens.', trap: 'C', why: 'No commas belong around “and” here. It joins two verbs with the same subject.' },
        { t: 'We packed snacks water and a flashlight.', trap: 'C', why: 'Items in a list need commas: snacks, water, and a flashlight.' },
        { t: 'Because, it was late the class left early.', trap: 'C', why: 'The comma belongs after the whole introductory clause: “Because it was late, the class…”' }
      ], explain: 'Commas follow introductory clauses and set off nonessential information.', lesson: 'Comma checklist: after an introductory clause, around extra info, between items in a list. Don’t sprinkle commas randomly.' },
    { id: 'L13-4', type: 'dropdown', standard: 'ELA.L.8.6.a', skill: 'Dashes & Breaks', dok: 2, strategy: 'punct',
      stem: 'Choose the punctuation that best completes each line of dialogue.',
      segments: [
        '“Maybe it was just the wind',
        { options: ['…', ';', ':'], correct: 0, why: ['An ellipsis shows her voice trailing off.', 'A semicolon joins two complete sentences. It can’t show trailing off.', 'A colon introduces a list or explanation.'], traps: [null, 'C', 'C'] },
        '” Maya whispered, her voice fading. Suddenly she grabbed my arm. “Wait',
        { options: ['—', ';', ','], correct: 0, why: ['A dash shows the sudden interruption.', 'A semicolon doesn’t show an interruption.', 'A comma is too gentle for a sudden stop.'], traps: [null, 'C', 'C'] },
        'did you see that?”'
      ], explain: 'Ellipsis = trailing off. Dash = sudden interruption.', lesson: 'Match the mark to the sound: a fading voice gets “…”, and a sharp stop gets “—”.' },
    { id: 'L13-5', type: 'single', standard: 'ELA.L.8.6.c', skill: 'Spelling', dok: 1, strategy: 'plug',
      quote: ['We will <u>receive</u> our <u>schedules</u> on the first day. It is <u>necessary</u> to <u>beleive</u> in yourself.'],
      stem: 'Which underlined word is <b>misspelled</b>?',
      options: [
        { t: 'receive', trap: 'C', why: 'Spelled correctly: after c, it’s e before i (rec-EI-ve).' },
        { t: 'schedules', trap: 'C', why: 'Spelled correctly: schedule, plus -s for more than one.' },
        { t: 'necessary', trap: 'C', why: 'Spelled correctly: one c, two s’s.' },
        { t: 'beleive', correct: true, why: 'The correct spelling is “believe” (i before e).' }
      ], explain: '“Believe” follows i before e. It’s spelled b-e-l-i-e-v-e.', lesson: 'Check the tricky middle of each word. “Receive” is ei after c; “believe” is ie.' },
    { id: 'L13-6', type: 'hottext', standard: 'ELA.L.8.6.c', skill: 'Spelling', dok: 1, strategy: 'plug',
      stem: 'Click the underlined word that is <b>misspelled</b>.',
      sentences: [
        'The ', { t: 'committee', trap: 'C', why: '“Committee” is correct: double m, double t, double e.' }, ' made a ', { t: 'definite', trap: 'C', why: '“Definite” is correct. It ends in -ite, like “finite.”' },
        ' plan to ', { t: 'acommodate', correct: true, why: 'The correct spelling is “accommodate,” with double c and double m.' }, ' every ', { t: 'guest', trap: 'C', why: '“Guest” is correct. The silent u comes right after the g.' }, '.'
      ], explain: '“Accommodate” has double c and double m: it accommodates both pairs!', lesson: 'Memory trick: accommodate is big enough to hold two c’s and two m’s.' },
    { id: 'L13-7', type: 'multi', select: 2, standard: 'ELA.L.8.6.c', skill: 'Spelling', dok: 1, strategy: 'plug',
      stem: 'Which <b>two</b> words are spelled correctly? Select <b>two</b> options.',
      options: [
        { t: 'embarrass', correct: true, why: 'Correct: double r, double s.' },
        { t: 'conscience', correct: true, why: 'Correct: con-SCI-ence (it has “science” inside).' },
        { t: 'occured', trap: 'C', why: 'Correct spelling: occurred (double c, double r).' },
        { t: 'seperate', trap: 'C', why: 'Correct spelling: separate (“a rat” inside).' },
        { t: 'untill', trap: 'C', why: 'Correct spelling: until (one l).' }
      ], explain: 'Embarrass and conscience are spelled correctly.', lesson: 'Look for words hiding inside words: con-SCIENCE, sep-A-RAT-e.' },
    { id: 'L13-8', type: 'single', standard: 'ELA.L.8.6', skill: 'Capitalization', dok: 1, strategy: 'plug',
      stem: 'Which sentence uses capitalization correctly?',
      options: [
        { t: 'We visited Apostle Islands National Lakeshore in northern Wisconsin.', correct: true, why: 'The specific park name is capitalized. The direction word “northern” is not.' },
        { t: 'We visited apostle islands national lakeshore in northern Wisconsin.', trap: 'C', why: 'The name of a specific place must be capitalized.' },
        { t: 'We visited Apostle Islands National Lakeshore in Northern Wisconsin.', trap: 'B', why: '“Northern” is a direction here, not part of a name, so it shouldn’t be capitalized.' },
        { t: 'We Visited Apostle Islands National Lakeshore in northern Wisconsin.', trap: 'C', why: 'Regular verbs like “visited” aren’t capitalized.' }
      ], explain: 'Capitalize specific names, not general directions or regular words.', lesson: 'Ask: is this a SPECIFIC name (Lake Superior) or a general word (the lake, northern)?' }
  ],
  game: [
    { q: 'Which mark shows a sudden break in thought?', a: ['dash —', 'comma ,', 'period .', 'colon :'], c: 0 },
    { q: 'Which mark shows that words were left out of a quote?', a: ['ellipsis …', 'dash —', 'semicolon ;', 'nothing'], c: 0 },
    { q: 'Which mark shows a voice trailing off?', a: ['ellipsis …', 'colon :', 'question mark', 'comma ,'], c: 0 },
    { q: 'Extra info like “who lives in Green Bay” is set off with…', a: ['commas', 'periods', 'colons', 'nothing'], c: 0 },
    { q: 'Which word is spelled correctly?', a: ['accommodate', 'acommodate', 'accomodate', 'acomodate'], c: 0 },
    { q: 'Which word is spelled correctly?', a: ['believe', 'beleive', 'belive', 'beleave'], c: 0 },
    { q: 'Which word is spelled correctly?', a: ['occurred', 'occured', 'ocurred', 'ocured'], c: 0 },
    { q: 'Which word is spelled correctly?', a: ['embarrass', 'embarass', 'embarras', 'emberrass'], c: 0 },
    { q: 'Which one needs capital letters?', a: ['lake superior', 'northern', 'the lake', 'visited'], c: 0 },
    { q: 'Comma goes after an introductory…', a: ['clause', 'noun', 'title', 'question'], c: 0 },
    { q: 'An ellipsis must not change the…', a: ['meaning', 'font', 'length', 'author name'], c: 0 },
    { q: 'Which marks go in the blanks? “We packed snacks___ water___ and a flashlight.”', a: ['commas', 'dashes', 'colons', 'nothing'], c: 0 },
    { q: '“Receive” follows which rule?', a: ['i before e except after c', 'double the consonant', 'drop the e', 'add -ly'], c: 0 },
    { q: '“Conscience” hides which word?', a: ['science', 'cone', 'sense', 'scene'], c: 0 }
  ]
};

/* ===================== Quest 14: Language Lab D — Verbals, Shifts & Word Choice ===================== */
const L14 = {
  id: 'L14', session: 3, num: 14, world: 5, ready: true, gameMode: 'tower',
  title: 'Language Lab D', tagline: 'Verbals, Voice & Mood Shifts, Connotation, Formal Style',
  passages: [], minutes: '10–15', color: '#6366f1', icon: '🧬',
  skills: ['Verbals', 'Shifts in Voice & Mood', 'Connotation', 'Formal Style', 'Transitions'],
  strategyKeys: ['verbals', 'zombies', 'precise'],
  mini: { title: 'Grammar Moves That Score', slides: [
    { icon: '🧬', heading: 'Verbals: Verbs in Disguise',
      html: `<table class="mini-table"><tr><th>Verbal</th><th>Acts like a…</th><th>Example</th></tr>
        <tr><td>Gerund (-ing)</td><td>noun</td><td><b>Swimming</b> in Lake Michigan is refreshing.</td></tr>
        <tr><td>Participle (-ing/-ed)</td><td>adjective</td><td><b>Exhausted</b> from rowing, the correspondent rested.</td></tr>
        <tr><td>Infinitive (to + verb)</td><td>noun, adjective, or adverb</td><td>Emma researched videos <b>to build</b> a go-kart.</td></tr></table>` },
    { icon: '🔀', heading: 'No Sudden Shifts',
      html: `<p>Keep <b>voice</b> and <b>mood</b> steady inside a sentence or passage.</p>
        <div class="frame">❌ We planted a garden, and the tomatoes <u>were watered by us</u>. (active → passive)<br>✅ We planted a garden, and we watered the tomatoes.<br>❌ Read the directions, and then <u>you should answer</u>. (command → statement)<br>✅ Read the directions, and then answer.</div>` },
    { icon: '🎯', heading: 'Connotation & Formal Style',
      html: `<p><b>Connotation</b> = the feeling a word carries. <i>Persistent</i> (positive) vs. <i>stubborn</i> (negative) mean almost the same thing!</p>
        <p><b>Formal style</b> for essays and speeches: no slang (<i>kinda, dying to, reckon</i>).</p>` }
  ], check: { stem: 'In “<b>Swimming</b> is my favorite sport,” the word <i>swimming</i> is a…', options: [
    { t: 'gerund', correct: true, why: 'It’s an -ing word acting as a noun (the subject).' },
    { t: 'participle', correct: false, why: 'A participle describes a noun. Here, “swimming” IS the noun.' },
    { t: 'infinitive', correct: false, why: 'Infinitives start with “to.”' } ] } },
  items: [
    { id: 'L14-1', type: 'single', standard: 'ELA.L.8.5', skill: 'Verbals', dok: 2, strategy: 'verbals',
      stem: 'Which sentence contains a <b>gerund</b>?',
      options: [
        { t: 'Swimming in Lake Michigan is refreshing in July.', correct: true, why: '“Swimming” is the subject, an -ing word acting as a noun.' },
        { t: 'The swimming dog chased the ball.', trap: 'C', why: '“Swimming” describes the dog, so it’s a participle (adjective).' },
        { t: 'Jada wants to swim after school.', trap: 'C', why: '“To swim” is an infinitive.' },
        { t: 'The team is swimming laps right now.', trap: 'C', why: '“Is swimming” is the main verb, not a verbal.' }
      ], explain: 'A gerund is an -ing verb form used as a noun.', lesson: 'Test: can you replace the -ing word with “it”? “It is refreshing” ✔ → gerund.' },
    { id: 'L14-2', type: 'single', standard: 'ELA.L.8.5', skill: 'Verbals', dok: 2, strategy: 'verbals',
      stem: 'Which sentence uses a <b>participial phrase</b> to describe a noun?',
      options: [
        { t: 'Exhausted from rowing, the correspondent rested his arms.', correct: true, why: '“Exhausted from rowing” describes the correspondent.' },
        { t: 'Rowing is hard work.', trap: 'C', why: '“Rowing” is a gerund (the subject).' },
        { t: 'The men wanted to reach the shore.', trap: 'C', why: '“To reach the shore” is an infinitive phrase.' },
        { t: 'The captain rested in the bow.', trap: 'C', why: 'No verbal phrase here.' }
      ], explain: 'Participial phrases act like adjectives and describe nouns.', lesson: 'Participle = describer. Ask: WHO was exhausted? The correspondent. It describes him.' },
    { id: 'L14-3', type: 'hottext', standard: 'ELA.L.8.5.c', skill: 'Shifts in Voice & Mood', dok: 2, strategy: 'zombies',
      stem: 'Click the underlined phrase that creates an <b>inappropriate shift in voice</b>.',
      sentences: [
        { t: 'Our class planted a garden', trap: 'C', why: 'Active voice, which matches the rest.' }, ' in May. ',
        { t: 'The tomatoes were watered by us', correct: true, why: 'This shifts to passive voice. Better: “We watered the tomatoes.”' }, ' every morning, and ',
        { t: 'we pulled weeds', trap: 'C', why: 'Active voice. It’s consistent.' }, ' on Fridays.'
      ], explain: 'The passage is active (we planted, we pulled). “Were watered by us” jumps to passive.', lesson: 'By Zombies test: “were watered by zombies” ✔ = passive. Keep the voice consistent.' },
    { id: 'L14-4', type: 'single', standard: 'ELA.L.8.5.c', skill: 'Shifts in Voice & Mood', dok: 2, strategy: 'plug',
      stem: 'Which sentence avoids an inappropriate <b>shift in mood</b>?',
      options: [
        { t: 'Read the directions carefully, and then answer the questions.', correct: true, why: 'Both parts are commands (imperative mood).' },
        { t: 'Read the directions carefully, and then you should answer the questions.', trap: 'C', why: 'Shifts from a command to a statement (“you should”).' },
        { t: 'If I were the captain and I am brave, I would steer north.', trap: 'C', why: 'Shifts from subjunctive “were” to indicative “am.”' },
        { t: 'You should read carefully, and answer the questions!', trap: 'C', why: 'Mixes a suggestion with a command.' }
      ], explain: 'Keep the same mood: two commands, both imperative.', lesson: 'Mood check: command, fact, or imagined? Every verb in the sentence should agree.' },
    { id: 'L14-5', type: 'multi', select: 2, standard: 'ELA.L.8.3', skill: 'Connotation', dok: 2, strategy: 'precise',
      stem: 'Which <b>two</b> words have a <b>positive</b> connotation when they describe someone who doesn’t give up? Select <b>two</b> options.',
      options: [
        { t: 'determined', correct: true, why: 'Positive: focused and strong-willed.' },
        { t: 'persistent', correct: true, why: 'Positive: it praises someone who keeps trying, even when it’s hard.' },
        { t: 'stubborn', trap: 'D', why: 'Similar meaning, but it carries a negative feeling.' },
        { t: 'pushy', trap: 'D', why: 'Negative: “pushy” suggests someone who is annoying and forces their way.' },
        { t: 'obsessed', trap: 'D', why: 'Negative: too focused in an unhealthy way.' }
      ], explain: 'Connotation is the feeling a word carries. Determined and persistent are positive.', lesson: 'Similar meanings can carry opposite feelings. Ask: would I want someone to call ME this?' },
    { id: 'L14-6', type: 'dropdown', standard: 'ELA.W.8.3.c', skill: 'Formal Style', dok: 2, strategy: 'precise',
      stem: 'Choose the words that keep this science report in a <b>formal style</b>.',
      segments: [
        'Our team ',
        { options: ['would like to', 'is dying to', 'kinda wants to'], correct: 0, why: ['Formal and clear.', 'Slang.', 'Informal.'], traps: [null, 'D', 'D'] },
        ' present our findings, and we ',
        { options: ['believe', 'reckon', 'feel like'], correct: 0, why: ['Formal and precise.', 'Informal/regional slang.', 'Casual.'], traps: [null, 'D', 'D'] },
        ' the data support our claim.'
      ], explain: 'Formal writing avoids slang and casual phrases.', lesson: 'Read it like a news anchor would. Anything you’d only say to friends is too informal.' },
    { id: 'L14-7', type: 'single', standard: 'ELA.W.8.3.b', skill: 'Transitions', dok: 2, strategy: 'plug',
      quote: ['The lighthouse light was automated. ___, a keeper no longer needed to live on the island.'],
      stem: 'Which transition <b>best</b> fills the blank?',
      options: [
        { t: 'As a result', correct: true, why: 'Cause (automation) → effect (no keeper needed).' },
        { t: 'However', trap: 'D', why: '“However” signals a contrast, but these ideas agree.' },
        { t: 'For example', trap: 'A', why: 'The second sentence isn’t an example of the first.' },
        { t: 'Similarly', trap: 'C', why: 'Nothing is being compared.' }
      ], explain: 'The second idea is an effect of the first: As a result.', lesson: 'Name the relationship first (cause/effect, contrast, example, addition), then pick the transition.' },
    { id: 'L14-8', type: 'single', standard: 'ELA.L.8.5', skill: 'Verbals', dok: 2, strategy: 'verbals',
      quote: ['Emma watched online videos <u>to learn each step</u>.'],
      stem: 'What does the underlined infinitive phrase tell the reader?',
      options: [
        { t: 'why Emma watched the videos', correct: true, why: 'The infinitive phrase gives her purpose.' },
        { t: 'when Emma watched the videos', trap: 'C', why: 'There’s no time information.' },
        { t: 'who made the videos', trap: 'C', why: 'It says nothing about the video creators.' },
        { t: 'how many videos she watched', trap: 'C', why: 'There’s no number.' }
      ], explain: 'Infinitives often explain purpose: why someone did something.', lesson: '“To + verb” after an action often answers WHY.' }
  ],
  game: [
    { q: 'Gerund acts as a…', a: ['noun', 'adjective', 'adverb', 'verb'], c: 0 },
    { q: 'Participle acts as a…', a: ['adjective', 'noun', 'conjunction', 'pronoun'], c: 0 },
    { q: 'Infinitive looks like…', a: ['to + verb', '-ly word', 'a noun', 'a question'], c: 0 },
    { q: '“Running is fun.” Running is a…', a: ['gerund', 'participle', 'infinitive', 'main verb'], c: 0 },
    { q: '“The running water…” running is a…', a: ['participle', 'gerund', 'infinitive', 'noun'], c: 0 },
    { q: 'Which word describes someone who doesn’t give up in a positive way?', a: ['persistent', 'stubborn', 'pushy', 'obsessed'], c: 0 },
    { q: 'Which word is formal?', a: ['believe', 'reckon', 'kinda', 'gonna'], c: 0 },
    { q: 'A shift in voice can go from active to…', a: ['passive', 'past', 'plural', 'question'], c: 0 },
    { q: 'Keep the mood consistent: “Read the passage, and then ___.”', a: ['answer', 'you should answer', 'you answered', 'answering'], c: 0 },
    { q: 'Which transition shows cause and effect?', a: ['As a result', 'However', 'Similarly', 'For instance'], c: 0 },
    { q: 'A word’s CONNOTATION is…', a: ['the feeling a word carries', 'dictionary meaning', 'spelling', 'syllables'], c: 0 },
    { q: '“To learn each step” tells…', a: ['why', 'when', 'where', 'who'], c: 0 },
    { q: '“Exhausted from rowing” describes…', a: ['a noun', 'a verb', 'a time', 'nothing'], c: 0 },
    { q: 'Which of these is slang you should avoid in essays?', a: ['dying to', 'determined', 'therefore', 'significant'], c: 0 }
  ]
};

/* ===================== Quest 15: Research Lab ===================== */
const L15 = {
  id: 'L15', session: 2, num: 15, world: 5, ready: true, gameMode: 'chests',
  title: 'Research Lab', tagline: 'Questions, Credible Sources, Paraphrasing & Citing',
  passages: ['lights'], minutes: '12–15', color: '#6366f1', icon: '🔬',
  skills: ['Research Questions', 'Credible Sources', 'Paraphrasing & Plagiarism', 'Relevant Evidence', 'Citing Sources'],
  strategyKeys: ['research', 'source'],
  mini: { title: 'Research Like a Pro', slides: [
    { icon: '❓', heading: 'A Good Research Question',
      html: `<p>A strong research question is <b>focused</b>, <b>researchable</b>, and <b>not yes/no</b>.</p>
        <div class="frame">❌ What is the history of the world? (too broad)<br>❌ Are lighthouses cool? (yes/no opinion)<br>✅ How did lighthouses help reduce shipwrecks on Lake Superior?</div>` },
    { icon: '🔎', heading: 'Credible Sources',
      html: `<p>Check every source: <b>Relevant</b> (my exact topic?) · <b>Reliable</b> (expert, government, museum, library?) · <b>Current</b> (up to date when that matters?)</p>
        <p>Be careful with ads, sales sites, anonymous posts, and fiction.</p>` },
    { icon: '✍️', heading: 'Paraphrase, Quote, Credit',
      html: `<p><b>Paraphrase</b> = the idea in YOUR words and YOUR sentence structure. Swapping a few words is <b>not</b> enough!</p>
        <p><b>Quote</b> when the exact words matter, and always use quotation marks.</p>
        <p><b>Credit</b> every borrowed idea: “According to the National Park Service…” Using someone’s words or ideas without credit is <b>plagiarism</b>.</p>` }
  ], check: { stem: 'Which is <b>plagiarism</b>?', options: [
    { t: 'Copying a sentence from a website without quotation marks or credit', correct: true, why: 'Yes. That’s presenting someone else’s words as your own.' },
    { t: 'Quoting a sentence with quotation marks and naming the source', correct: false, why: 'That’s correct quoting.' },
    { t: 'Writing your own opinion', correct: false, why: 'Your own ideas aren’t plagiarism.' } ] } },
  items: [
    { id: 'L15-1', type: 'single', standard: 'ELA.W.8.7', skill: 'Research Questions', dok: 2, strategy: 'research',
      stem: 'A student is starting a short research project about Great Lakes shipwrecks. Which research question is <b>best</b>?',
      options: [
        { t: 'How did lighthouses help reduce shipwrecks on Lake Superior?', correct: true, why: 'Focused, researchable, and it can’t be answered with yes/no.' },
        { t: 'What is the history of every ship in the world?', trap: 'B', why: 'Far too broad for a short project.' },
        { t: 'Are shipwrecks interesting?', trap: 'C', why: 'A yes/no opinion question. There’s nothing to research.' },
        { t: 'What color are lighthouses?', trap: 'A', why: 'Too narrow and simple. It doesn’t connect to shipwrecks.' }
      ], explain: 'Good research questions are focused, researchable, and open-ended.', lesson: 'Goldilocks test: not too broad, not too narrow, and it needs research to answer.' },
    { id: 'L15-2', type: 'single', standard: 'ELA.W.8.8', skill: 'Credible Sources', dok: 2, strategy: 'source',
      stem: 'Which source would be <b>most credible</b> for facts about the history of the Fresnel lens?',
      options: [
        { t: 'an article on the National Park Service website', correct: true, why: 'A government agency that cares for historic lighthouses is expert and reliable.' },
        { t: 'an ad for a lighthouse gift shop', trap: 'C', why: 'Its goal is selling, not informing.' },
        { t: 'an anonymous comment on a discussion forum', trap: 'C', why: 'There’s no way to check who wrote it or whether it’s true.' },
        { t: 'a novel set in a lighthouse', trap: 'A', why: 'Fiction can include made-up details.' }
      ], explain: 'Expert, official, and educational sources are the most credible.', lesson: 'Ask: Who made this? Why? Can I trust their expertise?' },
    { id: 'L15-3', type: 'single', standard: 'ELA.W.8.8', skill: 'Paraphrasing & Plagiarism', dok: 3, strategy: 'research', passageHint: 'lights',
      quote: ['“Before his invention, the brightest lighthouse beams could be seen only about 8 to 12 miles away.”'],
      stem: 'Which sentence <b>paraphrases</b> this information correctly and gives credit?',
      options: [
        { t: 'According to “Guardians of the Great Lakes,” older lighthouse lights reached only about 8 to 12 miles before Fresnel’s lens.', correct: true, why: 'New wording and sentence structure, same meaning, with credit to the source.' },
        { t: 'Before his invention, the brightest lighthouse beams could be seen only about 8 to 12 miles away.', trap: 'C', why: 'Copied word for word with no quotation marks or credit. That’s plagiarism.' },
        { t: 'Before his creation, the brightest lighthouse lights could be viewed only about 8 to 12 miles away.', trap: 'A', why: 'Only a few words were swapped (“patchwriting”). It’s still too close to the original, and there’s no credit.' },
        { t: 'According to the article, old lighthouse lights could be seen 20 miles away.', trap: 'D', why: 'Gives credit but changes the meaning. 20 miles was the Fresnel lens.' }
      ], explain: 'A true paraphrase changes the words AND the structure, keeps the meaning, and credits the source.', lesson: 'Paraphrase steps: read → cover the original → write it your way → check the meaning → add credit.' },
    { id: 'L15-4', type: 'multi', select: 2, standard: 'ELA.W.8.8', skill: 'Paraphrasing & Plagiarism', dok: 2, strategy: 'research',
      stem: 'Which <b>two</b> actions are examples of <b>plagiarism</b>? Select <b>two</b> options.',
      options: [
        { t: 'copying a paragraph from a website into your report without quotation marks', correct: true, why: 'Using someone’s exact words as if they’re yours.' },
        { t: 'using a researcher’s idea without saying where it came from', correct: true, why: 'Ideas need credit too, not just words.' },
        { t: 'quoting a sentence in quotation marks and naming the author', trap: 'D', why: 'That’s the RIGHT way to quote.' },
        { t: 'paraphrasing in your own words and citing the source', trap: 'D', why: 'That’s the right way to paraphrase: new words, new sentence structure, and credit to the source.' },
        { t: 'sharing your own opinion in your conclusion', trap: 'C', why: 'Your own ideas don’t need a citation.' }
      ], explain: 'Plagiarism = using someone else’s words OR ideas without credit.', lesson: 'Words or ideas you borrowed need credit, whether you quote or paraphrase.' },
    { id: 'L15-5', type: 'sort', standard: 'ELA.W.8.9', skill: 'Relevant Evidence', dok: 3, strategy: 'research',
      stem: 'Research question: <b>How did lighthouses help sailors on the Great Lakes?</b> Sort each fact as <b>Relevant</b> or <b>Not Relevant</b> to this question.',
      columns: ['Relevant', 'Not Relevant'],
      cards: [
        { t: 'Lighthouse beams warned captains that land or danger was near.', col: 0, trap: 'A', why: 'Directly explains how lighthouses helped sailors.' },
        { t: 'Each light had its own flash pattern so sailors could tell lights apart.', col: 0, trap: 'A', why: 'Shows how sailors used lighthouses to navigate.' },
        { t: 'A Fresnel lens could send light more than 20 miles.', col: 0, trap: 'A', why: 'A stronger beam = more help for sailors farther away.' },
        { t: 'Some lighthouse gift shops sell postcards.', col: 1, trap: 'A', why: 'True, maybe, but not about helping sailors.' },
        { t: 'Apostle Islands National Lakeshore was established in 1970.', col: 1, trap: 'A', why: 'A fact about the park, not about how lighthouses helped sailors.' },
        { t: 'Lake Superior’s sea caves are popular with kayakers.', col: 1, trap: 'A', why: 'Off topic for this question.' }
      ], explain: 'Relevant evidence answers the exact research question.', lesson: 'Hold every fact up to your question: does it help ANSWER it? Interesting ≠ relevant.' },
    { id: 'L15-6', type: 'single', standard: 'ELA.W.8.8', skill: 'Citing Sources', dok: 2, strategy: 'research',
      stem: 'When is a <b>direct quotation</b> the best choice instead of a paraphrase?',
      options: [
        { t: 'when the exact words are important or especially powerful', correct: true, why: 'Quote when the wording itself matters.' },
        { t: 'whenever you want to make your paper longer', trap: 'C', why: 'Padding isn’t a good reason to quote.' },
        { t: 'when you don’t understand the source', trap: 'C', why: 'If you don’t understand it, you can’t use it well either way.' },
        { t: 'always: never paraphrase', trap: 'B', why: '“Always/never” is extreme. Most research uses paraphrase.' }
      ], explain: 'Quote sparingly, when the exact wording matters.', lesson: 'Paraphrase most of the time. Save quotes for words that are memorable, precise, or from an expert.' },
    { id: 'L15-7', type: 'single', standard: 'ELA.W.8.8', skill: 'Credible Sources', dok: 2, strategy: 'source',
      stem: 'A student needs this summer’s tour schedule for an Apostle Islands lighthouse. Which source is <b>best</b>?',
      options: [
        { t: 'the park’s official website, updated this year', correct: true, why: 'Official AND current. Schedules change every year.' },
        { t: 'a printed guidebook from 1998', trap: 'A', why: 'Possibly reliable once, but badly out of date for schedules.' },
        { t: 'a travel blog post from 2010', trap: 'A', why: 'A blog is one person’s view, not an official source, and a 2010 post is far too old for this summer’s schedule.' },
        { t: 'a friend who visited two years ago', trap: 'C', why: 'Secondhand and possibly outdated.' }
      ], explain: 'For information that changes, choose official AND current sources.', lesson: 'Currency matters for things that change (schedules, prices, laws). History facts don’t change as much.' },
    { id: 'L15-8', type: 'dropdown', standard: 'ELA.W.8.8', skill: 'Citing Sources', dok: 2, strategy: 'research',
      stem: 'Choose the words that <b>best</b> complete each sentence.',
      segments: [
        { options: ['According to the National Park Service,', 'Some people say', 'I heard that'], correct: 0, why: ['Names a specific, credible source.', 'Vague, with no real source.', 'Hearsay, not a citation.'], traps: [null, 'C', 'C'] },
        ' a Fresnel lens could send light more than 20 miles. When you use an author’s exact words, put them in ',
        { options: ['quotation marks', 'parentheses', 'bold print'], correct: 0, why: ['Quotation marks show exact words.', 'Parentheses don’t mark quotes.', 'Bold print doesn’t show a quotation.'], traps: [null, 'C', 'C'] },
        '.'
      ], explain: 'Name the specific source, and put exact words in quotation marks.', lesson: 'Signal phrases (“According to…”) give credit and build trust in your writing.' }
  ],
  game: [
    { q: 'Which is the best research question?', a: ['How did lighthouses reduce shipwrecks?', 'Are boats cool?', 'What is everything?', 'Is water wet?'], c: 0 },
    { q: 'Which source is the most credible?', a: ['National Park Service site', 'anonymous forum', 'gift shop ad', 'a novel'], c: 0 },
    { q: 'Plagiarism is…', a: ['using words/ideas without credit', 'quoting with credit', 'your opinion', 'a summary of your ideas'], c: 0 },
    { q: 'Swapping a few words from a source is…', a: ['still too close (patchwriting)', 'a perfect paraphrase', 'a quote', 'allowed without credit'], c: 0 },
    { q: 'Use a direct quote when…', a: ['exact words matter', 'you want more words', 'you’re confused', 'always'], c: 0 },
    { q: 'Which phrase gives credit to a source?', a: ['According to…', 'Once upon a time…', 'The end.', 'LOL'], c: 0 },
    { q: 'For a tour schedule, choose a source that is…', a: ['official and current', 'old and fun', 'a rumor', 'fiction'], c: 0 },
    { q: 'Relevant evidence…', a: ['answers your question', 'is just interesting', 'is long', 'is funny'], c: 0 },
    { q: 'An author’s exact words go in…', a: ['quotation marks', 'bold', 'italics only', 'parentheses'], c: 0 },
    { q: 'Paraphrase changes words AND…', a: ['sentence structure', 'meaning', 'facts', 'source'], c: 0 },
    { q: 'A yes/no research question is usually…', a: ['too simple', 'perfect', 'required', 'credible'], c: 0 },
    { q: '.gov and .edu sites are often…', a: ['reliable', 'ads', 'fiction', 'outdated always'], c: 0 },
    { q: 'Ideas from a source need credit?', a: ['yes, always', 'only quotes', 'never', 'only numbers'], c: 0 },
    { q: 'What is step 1 of the Research Road Map?', a: ['a focused question', 'write the conclusion', 'pick a font', 'copy a website'], c: 0 }
  ]
};

/* ===================== Quest 16: Paired cross-genre reading ===================== */
const L16 = {
  id: 'L16', session: 1, num: 16, world: 5, ready: true, gameMode: 'cafe',
  title: 'Lights on the Lake', tagline: 'Paired Fiction + Informational (Cross-Genre)',
  passages: ['keeper', 'lights'], minutes: '18–20', color: '#6366f1', icon: '🗼',
  skills: ['Figurative Language', 'Character (Two-Part)', 'Author’s Purpose', 'Comparing Texts', 'Theme', 'Text Structure'],
  strategyKeys: ['tchart', 'character', 'preview', 'lock'],
  mini: { title: 'Fiction + Informational: Better Together', slides: [
    { icon: '🔗', heading: 'Why Pair a Story With an Article?',
      html: `<p>The Reading Session can pair texts from <b>different genres</b> on the same topic.</p>
        <table class="mini-table"><tr><th>Story</th><th>Article</th></tr><tr><td>Shows what an experience FELT like through characters</td><td>Explains facts, history, and causes</td></tr><tr><td>Theme (a life lesson)</td><td>Central idea (main point)</td></tr></table>
        <p>Cross-genre questions ask how one text helps you understand the other.</p>` },
    { icon: '⚖️', heading: 'Shared, Story-Only, Article-Only',
      html: `<p>Sort ideas into three bins:</p><div class="frame"><b>Both</b>: lights warn ships of danger · <b>Story only</b>: one family’s brave night · <b>Article only</b>: dates, inventions, agencies</div>
        <div class="tip">💡 Fiction can include real details (like a Fresnel lens that looks like a beehive) while the characters are made up.</div>` },
    { icon: '🔒', heading: 'Part B With More Than One Answer',
      html: `<p>Real Forward Part B questions can have <b>5–6 choices</b> and ask for <b>two</b>. Every choice you pick must prove YOUR Part A answer.</p>
        <p>Watch for the <b>Mismatched Evidence</b> trap: a true quote that would prove a <i>different</i> Part A answer.</p>` }
  ], check: { stem: 'A story’s life lesson is called its…', options: [
    { t: 'theme', correct: true, why: 'Yes!' }, { t: 'setting', correct: false, why: 'Setting is time and place.' }, { t: 'citation', correct: false, why: 'Citations credit sources.' } ] } },
  items: [
    { id: 'L16-1', type: 'single', standard: 'ELA.R.8.4', skill: 'Figurative Language', dok: 2, strategy: 'sandwich', passageHint: 'keeper',
      quote: ['“Ten seconds, Nell,” Papa reminded her gently each time she slowed down. “Steady as a heartbeat.”'],
      stem: 'What does Papa mean by “Steady as a heartbeat”?',
      options: [
        { t: 'Keep turning the lens at an even, regular rhythm.', correct: true, why: 'A heartbeat is regular. He wants a flash every ten seconds, without slowing.' },
        { t: 'Stay calm so your heart doesn’t race.', trap: 'C', why: 'It sounds reasonable, but the context is about the ten-second rhythm, not feelings.' },
        { t: 'Turn the lens as fast as possible.', trap: 'D', why: 'The opposite. Steady means even, not fast.' },
        { t: 'Listen carefully to the storm.', trap: 'C', why: 'Papa is talking about the turning rhythm. Nothing in this moment is about listening.' }
      ], explain: 'The simile compares the ten-second turning to a heartbeat: regular and steady.', lesson: 'Similes: what do the two things have in common? A heartbeat and the lens both need a steady rhythm.' },
    { id: 'L16-2', type: 'ebsr', standard: 'ELA.R.8.3', skill: 'Character (Two-Part)', dok: 3, strategy: 'lock', evidenceLock: true, passageHint: 'keeper',
      parts: [
        { stem: '<b>Part A:</b> Which word <b>best</b> describes Nell during the night of the storm?',
          options: [
            { t: 'determined', correct: true, why: 'She keeps turning the heavy lens for hours even though she is in pain.' },
            { t: 'frightened', trap: 'A', why: 'She worries briefly, but her actions all night show determination.' },
            { t: 'proud', trap: 'A', why: 'She smiles at the end, but pride isn’t how she acts during the night.' },
            { t: 'impatient', trap: 'D', why: 'She keeps a careful, steady count. That’s the opposite of impatient.' }
          ] },
        { stem: '<b>Part B:</b> Which <b>two</b> sentences <b>best</b> support the answer to Part A? Select <b>two</b> options.', select: 2,
          options: [
            { t: '“Twelve-year-old Nell Larsen pressed her forehead against the cold kitchen window.”', trap: 'A', why: 'Sets the scene before the challenge begins.' },
            { t: '“For the next eight hours, they took turns pushing the heavy lens by hand, counting the seconds under their breath.”', correct: true, why: 'Eight hours of hard work shows determination.' },
            { t: '“‘Then the light won’t flash,’ Nell whispered.”', trap: 'A', why: 'Mismatched evidence: this shows worry, which would support “frightened.”' },
            { t: '“By two in the morning, her shoulders ached and her eyes stung, but every time she wanted to stop, she pictured the steamer’s crew peering into the storm, searching for Sand Rock’s flash.”', correct: true, why: 'She wants to quit but keeps going for the crew. That’s determination.' },
            { t: '“Nell was too tired to answer.”', trap: 'A', why: 'Shows exhaustion after the work, not determination during it.' },
            { t: '“She had heard the story a hundred times…”', trap: 'A', why: 'Background information, not her actions.' }
          ] }
      ],
      explain: 'Part A: determined. Part B: eight hours of turning, and pushing through pain for the crew.',
      lesson: 'With two Part B answers, BOTH must prove your Part A word. A quote showing worry would prove “frightened,” which is a Mismatched Evidence trap.' },
    { id: 'L16-3', type: 'single', standard: 'ELA.R.8.5', skill: 'Author’s Purpose', dok: 2, strategy: 'preview', passageHint: 'lights',
      stem: 'What is the main purpose of the section “A Brighter Beam” in “Guardians of the Great Lakes”?',
      options: [
        { t: 'to explain how a new invention made lighthouse beams much stronger', correct: true, why: 'It describes the Fresnel lens and how far its light reached compared to older lights.' },
        { t: 'to argue that every lighthouse should still have a keeper', trap: 'C', why: 'The article never makes this argument.' },
        { t: 'to describe how the Coast Guard was formed', trap: 'A', why: 'That’s the “Help from the Shore” section.' },
        { t: 'to show that lighthouses are no longer useful', trap: 'D', why: 'The article says some lights still guide boats.' }
      ], explain: 'The section explains the Fresnel lens and its effect on lighthouse beams.', lesson: 'Subheadings preview purpose. “A Brighter Beam” = how lights got brighter.' },
    { id: 'L16-4', type: 'hottext', standard: 'ELA.R.8.1', skill: 'Text Evidence', dok: 2, strategy: 'traps', passageHint: 'lights',
      stem: 'Click the sentence that <b>best</b> explains why each lighthouse needed its own pattern of flashes.',
      sentences: [
        { t: 'A lighthouse did two important jobs.', trap: 'A', why: 'Introduces the topic, but says nothing about flash patterns.' },
        { t: 'At night, its beam warned captains that land or danger was near.', trap: 'A', why: 'True, but it’s about warnings, not why patterns differ.' },
        { t: 'During the day, its tall tower served as a landmark that sailors could recognize.', trap: 'A', why: 'About the daytime landmark.' },
        { t: 'Each lighthouse also had its own pattern of flashes, called its “characteristic,” so that sailors could tell one light from another.', correct: true, why: '“So that sailors could tell one light from another” gives the reason.' }
      ], explain: 'The reason appears after “so that”: sailors could tell lights apart.', lesson: 'Reason signal words: because, so that, in order to, since.' },
    { id: 'L16-5', type: 'sort', standard: 'ELA.R.8.9', skill: 'Comparing Texts', dok: 3, strategy: 'tchart',
      stem: 'Sort each idea by where it appears: in <b>both texts</b>, <b>only the story</b>, or <b>only the article</b>.',
      columns: ['Both texts', 'Only the story', 'Only the article'],
      cards: [
        { t: 'Lighthouses warn ships about dangerous reefs or land.', col: 0, trap: 'A', why: 'The story (the reef) and the article (warning captains) both show this.' },
        { t: 'Keepers must stay up through the night to keep the light working.', col: 0, trap: 'A', why: 'The article lists staying awake; the story shows a whole night of work.' },
        { t: 'Each light has its own flash pattern so sailors can recognize it.', col: 0, trap: 'A', why: 'The article explains “characteristic”; the story calls the flash “Sand Rock’s own signal.”' },
        { t: 'A father and daughter turn the lens by hand to save a steamer.', col: 1, trap: 'A', why: 'Only the story has these characters.' },
        { t: 'The Life-Saving Service joined the Revenue Cutter Service in 1915.', col: 2, trap: 'A', why: 'Historical fact, only in the article.' },
        { t: 'A Fresnel lens could send light more than 20 miles.', col: 2, trap: 'A', why: 'Only the article gives this fact (the story mentions the beehive-like lens, but not its range).' }
      ], explain: 'Both texts share how lighthouses work; the story adds a personal experience, and the article adds facts and history.', lesson: 'Three-bin sort: is it in Passage 1? Passage 2? Both? Check each text, and don’t guess from memory.' },
    { id: 'L16-6', type: 'ebsr', bothTexts: true, standard: 'ELA.R.8.9', skill: 'Comparing Texts', dok: 3, strategy: 'lock', evidenceLock: true, passageHint: 'keeper',
      parts: [
        { stem: '<b>Part A:</b> How does the story help readers understand an idea from the article?',
          options: [
            { t: 'It shows what the “hard work” of keeping a light shining felt like for real people.', correct: true, why: 'The article lists keepers’ duties; the story makes you feel the aching arms and long night.' },
            { t: 'It proves the dates in the article are correct.', trap: 'C', why: 'Fiction can’t prove historical dates.' },
            { t: 'It explains how the Fresnel lens bends light.', trap: 'A', why: 'Only the article explains that.' },
            { t: 'It shows that lighthouses were not very important.', trap: 'D', why: 'The story shows a lighthouse saving a ship, the opposite.' }
          ] },
        { stem: '<b>Part B:</b> Which <b>two</b> details from the story <b>best</b> support the answer to Part A? Select <b>two</b> options.', select: 2,
          options: [
            { t: '“At first Nell’s arms burned after only a few minutes.”', correct: true, why: 'Shows the physical effort of keeping the light going.' },
            { t: '“For the next eight hours, they took turns pushing the heavy lens by hand, counting the seconds under their breath.”', correct: true, why: 'Shows how long and demanding the work was.' },
            { t: '“Three long blasts of its whistle echoed across the waves.”', trap: 'A', why: 'Shows the ship’s thanks, not the work.' },
            { t: '“Out on Lake Superior, the waves rose like gray mountains…”', trap: 'A', why: 'Describes the storm, not the keepers’ labor.' },
            { t: '“Above them, the great glass lens glittered like a giant beehive made of ice.”', trap: 'A', why: 'Connects to the Fresnel lens description, which is a different idea than hard work.' }
          ] }
      ],
      explain: 'The story turns the article’s list of duties into a felt experience: burning arms and eight hours of turning.',
      lesson: 'Cross-genre questions: find the article idea (keepers’ hard work), then find the story moments that SHOW it.' },
    { id: 'L16-7', type: 'single', standard: 'ELA.R.8.2', skill: 'Theme', dok: 3, strategy: 'character', passageHint: 'keeper',
      stem: 'Which statement <b>best</b> expresses a theme of “The Night the Light Stood Still”?',
      options: [
        { t: 'Doing your duty matters even when no one will ever thank you by name.', correct: true, why: '“Nobody aboard the Marquette would ever know her name, and that was all right.”' },
        { t: 'Children should never be trusted with important jobs.', trap: 'D', why: 'Nell succeeds, so this is the opposite.' },
        { t: 'Storms on Lake Superior always sink ships.', trap: 'B', why: '“Always” is extreme, and the ship is saved.' },
        { t: 'Machines are more reliable than people.', trap: 'D', why: 'The machine breaks and people save the day.' }
      ], explain: 'The ending reveals the theme: quiet duty matters, even without recognition.', lesson: 'Endings reveal themes. How does the character feel at the end, and why?' },
    { id: 'L16-8', type: 'dropdown', standard: 'ELA.R.8.5', skill: 'Text Structure', dok: 2, strategy: 'preview', passageHint: 'lights',
      stem: 'Complete the sentence about how the article is organized.',
      segments: [
        'The section “Help from the Shore” is organized mainly in ',
        { options: ['chronological order', 'problem and solution only', 'compare and contrast'], correct: 0, why: ['It moves through time: 1878 → 1915 → 1939.', 'There is a problem (lights can’t rescue people), but the section mostly follows dates in order.', 'It doesn’t compare two things side by side.'], traps: [null, 'A', 'C'] },
        ', because it describes events from ',
        { options: ['1878 to 1939', '1822 to 1878', 'the present day'], correct: 0, why: ['Those are the dates in this section.', '1822 is in “A Brighter Beam.”', 'The present appears in the last section.'], traps: [null, 'A', 'A'] },
        '.'
      ], explain: 'Dates in order = chronological structure.', lesson: 'Structure clues: dates/first/then = chronological; because/as a result = cause-effect; however/both = compare.' },
    // R.8.7 (comparing mediums): DPI's blueprint lists it, so these 3 teacher-made Bonus questions fill that gap
    { id: 'L16-9', type: 'single', bonus: true, standard: 'ELA.R.8.7', skill: 'Comparing Media', dok: 2, strategy: 'media', passageHint: 'lights',
      stem: 'Suppose the section “A Brighter Beam” were made into a short video showing a Fresnel lens turning and its beam crossing the dark water. What could the video show <b>better</b> than the printed article?',
      options: [
        { t: 'what the beehive-shaped lens and its powerful beam look like in motion', correct: true, why: 'Video shows movement and light. The article can only describe them in words.' },
        { t: 'the year Augustin Fresnel designed his lens', trap: 'A', why: 'True detail, but the article already states the year, 1822, clearly. A video doesn’t show a date any better.' },
        { t: 'the exact distances the old lights and the Fresnel lens could reach', trap: 'A', why: 'The article gives these numbers, and readers can look back at them. Exact numbers are a strength of print.' },
        { t: 'why sailors no longer need lighthouses at all', trap: 'D', why: 'The article says some lighthouses still guide boats. Neither version shows this.' }
      ], explain: 'Each medium has strengths. Video is best for motion and light; print is best for exact facts readers can reread.', lesson: 'Medium questions: ask what THIS version can do that the other one can’t. Video = motion and sound. Print = exact facts you can reread.' },
    { id: 'L16-10', type: 'multi', select: 2, bonus: true, standard: 'ELA.R.8.7', skill: 'Comparing Media', dok: 2, strategy: 'media', passageHint: 'lights',
      stem: 'A museum turns “Guardians of the Great Lakes” into an audio tour. Visitors only listen; there are no words or pictures to look at. Which <b>two</b> are disadvantages of the audio tour compared with the printed article? Select <b>two</b> options.',
      options: [
        { t: 'Listeners cannot see the section headings that show how the article is organized.', correct: true, why: 'Headings like “A Brighter Beam” are printed. A listener can’t see them.' },
        { t: 'Listeners cannot find out what a Fresnel lens is.', trap: 'B', why: 'Too extreme. The tour can explain the lens out loud.' },
        { t: 'Listeners cannot easily look back to check a date, such as 1878 or 1915.', correct: true, why: 'Print stays on the page. In audio, the words go by, so checking a date is harder.' },
        { t: 'Listeners can hear the facts while walking past real lighthouses.', trap: 'D', why: 'That is an advantage of the audio tour, not a disadvantage.' },
        { t: 'Listeners cannot learn that each lighthouse had its own flash pattern.', trap: 'C', why: 'An audio tour can say this fact. Nothing stops a listener from learning it.' }
      ], explain: 'Audio loses what the eye uses: headings that show structure, and facts you can look back at.', lesson: 'For advantage or disadvantage questions, sort the choices first: which ones help the version, and which ones hurt it?' },
    { id: 'L16-11', type: 'single', bonus: true, standard: 'ELA.R.8.7', skill: 'Comparing Media', dok: 3, strategy: 'media', passageHint: 'lights',
      stem: 'The article has no pictures. Which addition would <b>best</b> help readers understand the information in the section “A Brighter Beam”?',
      options: [
        { t: 'a labeled diagram showing rings of glass prisms bending light into one beam', correct: true, why: 'The section explains how the lens gathers and bends light. A diagram shows that process.' },
        { t: 'a photo of a Wisconsin lighthouse during the day', trap: 'A', why: 'It fits the last section, “Lights That Still Shine,” not how the lens works.' },
        { t: 'a timeline of the years 1878, 1915, and 1939', trap: 'A', why: 'Those dates are in “Help from the Shore,” a different section.' },
        { t: 'a recording of storm sounds on Lake Superior', trap: 'C', why: 'Sounds don’t explain how a lens works. That misreads what the section is about.' }
      ], explain: 'Match the medium to the idea: “A Brighter Beam” explains a process (bending light), and a diagram shows a process best.', lesson: 'Best-addition questions: find the exact section first, then pick the medium that shows ITS idea.' }
  ],
  game: [
    { q: '“Steady as a heartbeat” is a…', a: ['simile', 'gerund', 'citation', 'heading'], c: 0 },
    { q: 'Nell is best described as…', a: ['determined', 'lazy', 'rude', 'bored'], c: 0 },
    { q: 'The article’s “characteristic” is a…', a: ['flash pattern', 'keeper', 'ship', 'lens maker'], c: 0 },
    { q: 'Fresnel lens beam could reach…', a: ['more than 20 miles', '2 miles', '100 feet', '500 miles'], c: 0 },
    { q: 'Which detail is only in the story?', a: ['Nell turns the lens', '1878 Life-Saving Service', 'Fresnel’s 1822 lens', '21 islands'], c: 0 },
    { q: 'Which detail is only in the article?', a: ['Coast Guard formed in 1915', 'The Marquette', 'Papa', 'the split gear'], c: 0 },
    { q: 'Which idea is in both the story and the article?', a: ['lights warn ships of danger', 'a split gear', 'the year 1939', 'sea caves'], c: 0 },
    { q: 'What is a theme of “The Night the Light Stood Still”?', a: ['Quiet duty matters', 'Never trust kids', 'Machines are best', 'Storms are fun'], c: 0 },
    { q: 'A text that tells events by date, in order, uses which structure?', a: ['chronological', 'compare/contrast', 'random', 'question'], c: 0 },
    { q: 'What happens in the Mismatched Evidence trap?', a: ['quote proves a different Part A', 'quote is too long', 'no quote', 'wrong font'], c: 0 },
    { q: 'Fiction can include real details but…', a: ['made-up characters', 'only facts', 'no setting', 'no plot'], c: 0 },
    { q: '“A Brighter Beam” mostly explains…', a: ['the Fresnel lens', 'the Coast Guard', 'sea caves', 'Duluth'], c: 0 },
    { q: 'Apostle Islands has the most…', a: ['lighthouses in the National Park System', 'shipwrecks ever', 'bridges', 'volcanoes'], c: 0 },
    { q: 'Part B may ask you to pick…', a: ['more than one answer', 'zero answers', 'every answer', 'a color'], c: 0 }
  ]
};

/* ===================== Quest 17: Mystery Prompt Challenge ===================== */
FQ.mysteryPrompts = [
  { mode: 'argumentative', skill: 'Mystery Prompt: Argument', standard: 'ELA.W.8.2.a',
    stem: 'Some schools are considering a four-day school week with longer school days.<br><br>Write <b>one</b> paragraph arguing whether your school should switch to a four-day school week. Be sure to state your claim, support it with reasons and details, address an opposing claim, and include a concluding statement.',
    reqs: [
      { phrase: 'one paragraph', label: 'One paragraph', check: 'paragraph' },
      { phrase: 'state your claim', label: 'State your claim', check: 'claim' },
      { phrase: 'support it with reasons and details', label: 'Reasons & details', check: 'details' },
      { phrase: 'address an opposing claim', label: 'Opposing claim', check: 'counter' },
      { phrase: 'include a concluding statement', label: 'Concluding statement', check: 'conclusion' }
    ],
    passageSupport: false, topicRx: '\\b(should|four-day|school week)', topicTip: 'Start with a claim: should your school switch to a four-day week? Say yes or no, plus “because…”.',
    keywords: ['four-day', 'week', 'students', 'teachers', 'monday', 'friday', 'tired', 'sports', 'families', 'learning', 'schedule', 'hours'],
    outline: [
      { k: 'claim', label: 'Claim', help: 'Yes or no, plus your main reason.', frames: ['Our school should (not) switch to a four-day week because ___.', 'A four-day school week would be a (good / bad) idea for our school because ___.'] },
      { k: 'reason1', label: 'Reason #1 + Detail', help: 'Explain with a specific example.', frames: ['First, ___. For example, ___.', 'One reason is that ___.'] },
      { k: 'reason2', label: 'Reason #2 + Detail', help: 'Add another reason.', frames: ['In addition, ___.', 'Another reason is that ___.'] },
      { k: 'counter', label: 'Opposing Claim + Response', help: 'Name the other side, then answer it.', frames: ['While some people argue that ___, ___.', 'Although ___, ___.'] },
      { k: 'concl', label: 'Concluding Statement', help: 'Restate your claim in a new way.', frames: ['Clearly, ___.', 'For these reasons, ___.'] }
    ],
    exemplar: [
      ['Our school should not switch to a four-day school week, because longer days would leave students too exhausted to learn well.', 'intro'],
      [' First, a four-day schedule would stretch each school day by more than an hour, which means students would still be sitting through lessons when their focus is already fading in the late afternoon.', 'reasons'],
      [' In addition, many families depend on school on all five weekdays; for example, parents who work on Fridays would suddenly need to find and pay for child care.', 'reasons'],
      [' While some people argue that a three-day weekend would give students more time to rest, that extra day off would not make up for four exhausting days that leave no time for homework, sports, or sleep.', 'counter'],
      [' Clearly, keeping a five-day week is the best way to protect students’ energy, families’ schedules, and everyone’s learning.', 'concl']
    ] },
  { mode: 'informative', skill: 'Mystery Prompt: Informative', standard: 'ELA.W.8.2.b',
    stem: 'Learning a new skill, such as playing an instrument or a sport, takes time and effort.<br><br>Write <b>one</b> paragraph explaining how a person can get better at a new skill. Be sure to introduce your topic, use descriptive words and details, and include a summary sentence.',
    reqs: [
      { phrase: 'one paragraph', label: 'One paragraph', check: 'paragraph' },
      { phrase: 'how a person can get better at a new skill', label: 'Explain HOW to improve', check: 'helps' },
      { phrase: 'introduce your topic', label: 'Introduce the topic', check: 'claim' },
      { phrase: 'use descriptive words and details', label: 'Descriptive words & details', check: 'details' },
      { phrase: 'include a summary sentence', label: 'Summary sentence', check: 'conclusion' }
    ],
    topicRx: '\\b(skill|practice|improve|better|learn)', topicTip: 'Start with a topic sentence about how people get better at new skills.',
    keywords: ['practice', 'skill', 'goal', 'coach', 'mistakes', 'feedback', 'patience', 'piano', 'soccer', 'improve', 'routine'],
    outline: [
      { k: 'topic', label: 'Topic Sentence', help: 'Introduce the topic and your purpose.', frames: ['Getting better at a new skill takes ___, ___, and ___.', 'Anyone can improve at a new skill by ___.'] },
      { k: 'detail1', label: 'Step / Detail #1', help: 'A specific, descriptive example.', frames: ['First, ___. For example, ___.', 'One important step is ___.'] },
      { k: 'detail2', label: 'Step / Detail #2', help: 'Another vivid detail.', frames: ['In addition, ___.', 'Another way to improve is ___.'] },
      { k: 'explain', label: 'Why It Works', help: 'Connect the details to improving.', frames: ['This helps because ___.', 'As a result, ___.'] },
      { k: 'concl', label: 'Summary Sentence', help: 'Wrap up the main idea.', frames: ['In short, ___.', 'Overall, ___.'] }
    ],
    exemplar: [
      ['Getting better at a new skill, whether it is strumming a guitar or shooting a basketball, takes steady practice, helpful feedback, and plenty of patience.', 'intro'],
      [' First, a learner should practice a little every day instead of cramming once a week; for example, a beginning pianist who plays scales for fifteen focused minutes each afternoon will build muscle memory faster than one who plays for two hours on Sunday.', 'reasons'],
      [' In addition, feedback helps people improve, because a coach or teacher can spot mistakes, such as a sloppy wrist on a free throw, that the learner cannot see.', 'reasons'],
      [' Finally, patience matters, since every skill includes frustrating days when progress seems to stall.', 'reasons'],
      [' In short, anyone can improve at a new skill by practicing regularly, listening to feedback, and refusing to give up.', 'concl']
    ] },
  { mode: 'narrative', skill: 'Mystery Prompt: Narrative', standard: 'ELA.W.8.2.c',
    stem: 'Sometimes an ordinary object holds a surprising story.<br><br>Write <b>one</b> paragraph telling a story about a character who finds something unexpected in an old box. Be sure to establish the situation and character, use dialogue and descriptive details, use transitions to show the order of events, and include a resolution.',
    reqs: [
      { phrase: 'one paragraph', label: 'One paragraph', check: 'paragraph' },
      { phrase: 'establish the situation and character', label: 'Situation & character', check: 'claim' },
      { phrase: 'use dialogue and descriptive details', label: 'Dialogue & descriptive details', check: 'dialogue' },
      { phrase: 'use transitions to show the order of events', label: 'Sequence transitions', check: 'transitions' },
      { phrase: 'include a resolution', label: 'Resolution', check: 'conclusion' }
    ],
    keywords: ['box', 'attic', 'dusty', 'found', 'letter', 'photo', 'grandma', 'suddenly', 'finally'],
    exemplar: [
      ['When Leo climbed into his grandmother’s dusty attic to find holiday lights, he never expected a dented metal box to change how he saw her.', 'intro'],
      [' At first, he only noticed the rusty latch and the smell of old cedar, but when he pried the lid open, a stack of yellowed photographs slid into his lap.', 'reasons'],
      [' Suddenly, he froze: in one photo, a young woman in a racing jacket stood beside a sleek motorcycle, grinning at the camera.', 'trans'],
      [' “Grandma?” he called down the stairs, holding up the picture.', 'reasons'],
      [' “I won three races in that jacket,” she laughed, climbing up beside him with sparkling eyes.', 'reasons'],
      [' Finally, as she told him story after story, Leo realized that the quiet woman who baked him cookies had once been the fastest rider in the county.', 'concl']
    ] }
];

const L17 = {
  id: 'L17', session: 3, num: 17, world: 5, ready: true, gameMode: 'chests',
  title: 'Mystery Prompt', tagline: 'Decode Any Prompt: Argument, Informative, or Narrative',
  passages: [], minutes: '18–20', color: '#6366f1', icon: '🎲',
  skills: ['Identifying the Mode', 'Finding Requirements', 'Short Write: Mystery Prompt'],
  strategyKeys: ['prompt', 'cer', 'precise'],
  mini: { title: 'Be Ready for ANY Prompt', slides: [
    { icon: '🎲', heading: 'The Mode Is a Mystery',
      html: `<p>On test day, the short write could be <b>argumentative</b>, <b>informative</b>, or <b>narrative</b>, and DPI doesn’t announce which one in advance.</p>
        <table class="mini-table"><tr><th>Mode</th><th>Signal words in the prompt</th></tr>
        <tr><td>Argumentative</td><td>argue, claim, should, opposing</td></tr><tr><td>Informative</td><td>explain, describe, how, why, inform</td></tr><tr><td>Narrative</td><td>tell a story, character, event, resolution</td></tr></table>` },
    { icon: '📋', heading: 'Every “Be sure to…” Is a Job',
      html: `<p>No checklist on test day, so the prompt is your checklist. Underline every job and plan one sentence for each.</p>
        <div class="tip">⏱ Budget your 10–20 minutes: <b>2</b> to decode and plan · <b>10–12</b> to write · <b>3</b> to reread against the prompt.</div>` },
    { icon: '🧩', heading: 'One Paragraph, Three Shapes',
      html: `<div class="frame"><b>Argument:</b> claim → reasons + details → opposing claim + response → concluding statement<br><b>Informative:</b> topic sentence → details/examples → why it matters → summary sentence<br><b>Narrative:</b> situation + character → events with dialogue/details → turning point → resolution</div>` }
  ], check: { stem: '“Write one paragraph telling a story about…” is which mode?', options: [
    { t: 'narrative', correct: true, why: '“Telling a story” = narrative.' }, { t: 'argumentative', correct: false, why: 'Arguments ask for a claim.' }, { t: 'informative', correct: false, why: 'Informative asks you to explain.' } ] } },
  items: [
    { id: 'L17-1', type: 'single', standard: 'ELA.W.8.2', skill: 'Identifying the Mode', dok: 2, strategy: 'prompt',
      quote: ['Write one paragraph explaining why sleep is important for teenagers. Be sure to introduce your topic, include facts and details, and include a summary sentence.'],
      stem: 'Which mode does this prompt ask for?',
      options: [
        { t: 'informative', correct: true, why: '“Explaining why” = informative.' },
        { t: 'argumentative', trap: 'C', why: 'It doesn’t ask you to argue a side or address an opposing claim.' },
        { t: 'narrative', trap: 'C', why: 'There’s no story or character.' },
        { t: 'poetry', trap: 'C', why: 'The Forward short write is a paragraph.' }
      ], explain: '“Explain” is the signal word for informative writing.', lesson: 'Find the verb in the prompt: argue → argument, explain → informative, tell a story → narrative.' },
    { id: 'L17-2', type: 'multi', select: 2, standard: 'ELA.W.8.2', skill: 'Finding Requirements', dok: 2, strategy: 'prompt',
      quote: ['Some people think middle schools should require students to learn a musical instrument. Write one paragraph arguing for or against this idea. Be sure to state your claim, address an opposing claim, and include a concluding statement.'],
      stem: 'Which <b>two</b> are requirements you MUST include to meet this prompt? Select <b>two</b> options.',
      options: [
        { t: 'a claim stating your position', correct: true, why: '“Be sure to state your claim.”' },
        { t: 'a response to an opposing claim', correct: true, why: '“Address an opposing claim.”' },
        { t: 'a title for your paragraph', trap: 'C', why: 'The prompt never asks for a title.' },
        { t: 'a story about learning an instrument', trap: 'C', why: 'That’s narrative. This prompt asks for an argument.' },
        { t: 'three quotations from experts', trap: 'B', why: 'Not required. There’s no passage to quote.' }
      ], explain: 'The “Be sure to…” list names the jobs: claim, opposing claim, conclusion.', lesson: 'Only the jobs the prompt names are required. Don’t waste time on extras it never asked for.' },
    { id: 'L17-3', type: 'write', mystery: true, mode: 'argumentative', standard: 'ELA.W.8.2', skill: 'Short Write: Mystery Prompt', dok: 3, strategy: 'prompt',
      stem: 'Mystery Prompt', reqs: [], keywords: [], exemplar: [],
      explain: 'A 3-point paragraph meets every job in the prompt, in the right mode, with organized details, transitions, a strong ending, and clean language.',
      lesson: 'Decode the mode, treat every “Be sure to…” as a job, plan one sentence per job, then reread against the prompt.' }
  ],
  game: null   // uses the Prompt Decoder bank (set below)
};

/* ===================== Prompt Decoder arcade bank ===================== */
FQ.arcadeBanks.prompts = { name: 'Prompt Decoder', icon: '🧩', desc: 'Name the mode, find every job', q: [
  { q: '“Write one paragraph ARGUING whether…” Mode?', a: ['argumentative', 'informative', 'narrative', 'poem'], c: 0 },
  { q: '“Write one paragraph EXPLAINING how…” Mode?', a: ['informative', 'argumentative', 'narrative', 'letter'], c: 0 },
  { q: '“Write one paragraph TELLING A STORY about…” Mode?', a: ['narrative', 'informative', 'argumentative', 'review'], c: 0 },
  { q: '“Be sure to address an opposing claim” means include…', a: ['the other side + your response', 'a story', 'a list', 'a title'], c: 0 },
  { q: '“Include a resolution” belongs to which mode?', a: ['narrative', 'argumentative', 'informative', 'research'], c: 0 },
  { q: '“Include a summary sentence” means…', a: ['wrap up the main idea', 'start a new topic', 'add dialogue', 'ask a question'], c: 0 },
  { q: 'On test day, the checklist is…', a: ['the prompt itself', 'on the wall', 'given by DPI later', 'not needed'], c: 0 },
  { q: 'How long is the short write?', a: ['one paragraph', 'three paragraphs', 'one sentence', 'two pages'], c: 0 },
  { q: 'Which is the best example of “descriptive words and details”?', a: ['a sizzling stir-fry', 'some good food', 'a thing', 'stuff'], c: 0 },
  { q: '“State your claim” belongs to which kind of writing?', a: ['argumentative', 'narrative', 'informative', 'poetry'], c: 0 },
  { q: 'What is a smart plan for a 15-minute short write?', a: ['2 plan · 10 write · 3 reread', '15 write · 0 plan', '10 plan · 5 write', '0 reread'], c: 0 },
  { q: 'Session 2’s short write comes with a…', a: ['short passage', 'video', 'chart', 'nothing'], c: 0 },
  { q: 'Do you have to quote the passage in the Session 2 short write?', a: ['No, it’s optional support', 'Yes, three quotes', 'Yes, every sentence', 'Never mention it'], c: 0 },
  { q: 'Which transition shows the order of events?', a: ['Suddenly,', 'However,', 'Similarly,', 'In contrast,'], c: 0 }
]};
L17.game = FQ.arcadeBanks.prompts.q;

/* ===================== Rematch drills (by reporting category + trap) ===================== */
FQ.drills = {
  key: [
    { q: 'The CENTRAL IDEA of a text is…', a: ['the main point of the whole text', 'one interesting detail', 'the title', 'the first sentence'], c: 0, why: 'Central idea covers the WHOLE text.' },
    { q: 'A good summary includes…', a: ['the beginning, middle, and end', 'your opinion', 'every detail', 'only the ending'], c: 0, why: 'Summaries cover the whole text briefly.' },
    { q: 'Best evidence for “Maya is brave” is…', a: ['She ran into the storm to save her dog.', 'Maya has a dog.', 'It was raining.', 'Maya is 13.'], c: 0, why: 'It shows a brave action.' },
    { q: 'A THEME is written as…', a: ['a full-sentence life lesson', 'one word', 'a question', 'a character’s name'], c: 0, why: 'Themes are messages, not topics.' },
    { q: 'An inference is…', a: ['a conclusion from clues + what you know', 'a quote', 'a heading', 'a guess with no clues'], c: 0, why: 'Inferences use text clues.' },
    { q: 'How do characters reveal theme?', a: ['through how they change', 'through their names', 'through the font', 'they don’t'], c: 0, why: 'Change points to the lesson.' }
  ],
  craft: [
    { q: 'Why include a section of history in an article?', a: ['to give background for comparison', 'to fill space', 'to confuse readers', 'no reason'], c: 0, why: 'Background sets up comparisons.' },
    { q: 'Subheadings help readers…', a: ['preview each section’s purpose', 'skip the text', 'find the author', 'count words'], c: 0, why: 'They work like a map.' },
    { q: 'A shift from “we” to “you” in a poem changes the…', a: ['point of view', 'rhyme', 'title', 'setting'], c: 0, why: 'Pronoun change = POV shift.' },
    { q: 'Repetition in a text usually signals…', a: ['emphasis', 'a mistake', 'the end', 'a new speaker'], c: 0, why: 'Authors repeat what matters.' },
    { q: 'Two passages: one praises, one warns. The idea is…', a: ['conflicting', 'shared', 'neutral', 'a summary'], c: 0, why: 'Different attitudes = conflict.' },
    { q: 'An author’s claim is best supported by…', a: ['evidence that proves every part of it', 'one fun fact', 'a heading', 'a question'], c: 0, why: 'Full claims need full proof.' }
  ],
  vocab: [
    { q: '“Impending” means…', a: ['about to happen', 'finished', 'impossible', 'expensive'], c: 0, why: 'Impending = coming soon.' },
    { q: '“Fort” in fortify means…', a: ['strength', 'time', 'carry', 'write'], c: 0, why: 'Latin root fort = strong.' },
    { q: 'What is the best way to figure out a new word?', a: ['context clues around it', 'skip it', 'guess from length', 'pick the longest answer'], c: 0, why: 'Read before, with, and after.' },
    { q: '“Uncharted territory” means…', a: ['something brand new', 'a map', 'a foreign land', 'a fence'], c: 0, why: 'It’s figurative, not literal.' },
    { q: 'The root “chron” (as in chronological) means…', a: ['time', 'color', 'water', 'sound'], c: 0, why: 'Chronological = time order.' },
    { q: '“Durable” means…', a: ['long-lasting', 'fragile', 'colorful', 'heavy'], c: 0, why: 'Durable things endure.' }
  ],
  text: [
    { q: 'An argument paragraph needs a claim and…', a: ['an opposing claim with a response', 'a poem', 'a title', 'dialogue'], c: 0, why: 'The DPI argument rubric names the opposing claim.' },
    { q: 'Reasoning explains…', a: ['HOW evidence proves the claim', 'the title', 'the author’s life', 'nothing'], c: 0, why: 'Claim → Evidence → Reasoning.' },
    { q: 'Which phrase best starts a concluding sentence?', a: ['Clearly,', 'For example,', 'First,', 'Although'], c: 0, why: 'Conclusions wrap up.' },
    { q: 'A narrative paragraph ends with…', a: ['a resolution', 'a claim', 'a citation', 'a counterclaim'], c: 0, why: 'Stories resolve.' },
    { q: 'Which word is more precise than “good”?', a: ['dedicated', 'nice', 'okay', 'fine'], c: 0, why: 'Precise words say exactly how.' },
    { q: 'Which transition shows contrast?', a: ['However,', 'Also,', 'For example,', 'First,'], c: 0, why: 'However = difference.' }
  ],
  research: [
    { q: 'Which source is the most credible?', a: ['a .gov agency site', 'an anonymous post', 'an ad', 'a rumor'], c: 0, why: 'Official, expert sources are reliable.' },
    { q: 'Plagiarism is…', a: ['using words/ideas without credit', 'quoting with credit', 'your opinion', 'paraphrasing with credit'], c: 0, why: 'Always credit borrowed ideas.' },
    { q: 'A good research question is…', a: ['focused and open-ended', 'yes/no', 'about everything', 'an opinion'], c: 0, why: 'Focused + researchable.' },
    { q: 'Relevant evidence…', a: ['answers your exact question', 'is just interesting', 'is the longest', 'is funny'], c: 0, why: 'Relevance = answers the question.' },
    { q: 'A true paraphrase changes…', a: ['words AND sentence structure', 'only one word', 'the meaning', 'nothing'], c: 0, why: 'Swapping words is patchwriting.' },
    { q: 'For changing info (schedules), choose sources that are…', a: ['current', 'old', 'fictional', 'anonymous'], c: 0, why: 'Currency matters for changing facts.' }
  ],
  conv: [
    { q: 'Which sentence is in the active voice?', a: ['The team won the game.', 'The game was won by the team.', 'The game was won.', 'Won by the team, the game.'], c: 0, why: 'Doer = subject.' },
    { q: 'Choose the verb: “If I ___ president, I would add more recess.”', a: ['were', 'was', 'am', 'be'], c: 0, why: 'Subjunctive mood uses “were.”' },
    { q: 'Choose the verb: “Yesterday we ___ to the park.”', a: ['walked', 'walk', 'will walk', 'walks'], c: 0, why: 'Yesterday = past tense.' },
    { q: 'Which word is spelled correctly?', a: ['separate', 'seperate', 'separete', 'seperete'], c: 0, why: 'There’s “a rat” in separate.' },
    { q: 'Which mark shows a sudden break in thought?', a: ['dash —', 'comma', 'period', 'colon'], c: 0, why: 'Dashes interrupt.' },
    { q: 'Which mark shows that words were left out of a quote?', a: ['ellipsis …', 'dash', 'semicolon', 'nothing'], c: 0, why: 'Ellipsis marks omissions.' }
  ],
  A: [ { q: 'A TRUE detail that doesn’t answer the question is which trap?', a: ['🔍 Wrong Scope', '📢 Too Extreme', '🙈 Misread', '🔄 Opposite'], c: 0, why: 'True ≠ the answer.' },
       { q: 'Question asks for a SUMMARY. Answer gives one detail from paragraph 3. Which trap is it?', a: ['🔍 Wrong Scope', '🔄 Opposite', '📢 Too Extreme', 'Correct'], c: 0, why: 'Too narrow for a summary.' },
       { q: 'Part B quote is true but proves a different Part A answer. Which trap is it?', a: ['🔍 Wrong Scope (mismatched evidence)', '📢 Too Extreme', '🔄 Opposite', 'Correct'], c: 0, why: 'Evidence must match YOUR Part A.' } ],
  B: [ { q: 'Answer says “ALWAYS” but the text says “often.” Which trap is it?', a: ['📢 Too Extreme', '🔍 Wrong Scope', '🙈 Misread', 'Correct'], c: 0, why: 'Extreme words overreach.' },
       { q: '“The ONLY reason was…” when the text lists three reasons. Which trap is it?', a: ['📢 Too Extreme', '🔄 Opposite', '🔍 Wrong Scope', 'Correct'], c: 0, why: '“Only” ignores the other reasons.' },
       { q: '“Everyone in town agreed” (text: “many people agreed”). Which trap is it?', a: ['📢 Too Extreme', '🙈 Misread', '🔄 Opposite', 'Correct'], c: 0, why: 'Many ≠ everyone.' } ],
  C: [ { q: 'Answer sounds true in real life but isn’t in the passage. Which trap is it?', a: ['🙈 Misread', '🔍 Wrong Scope', '📢 Too Extreme', 'Correct'], c: 0, why: 'No line, no answer.' },
       { q: 'Answer gives the LITERAL meaning of an idiom. Which trap is it?', a: ['🙈 Misread', '🔄 Opposite', '📢 Too Extreme', 'Correct'], c: 0, why: 'Idioms aren’t literal.' },
       { q: 'Answer adds a feeling the character never shows. Which trap is it?', a: ['🙈 Misread', '🔍 Wrong Scope', '🔄 Opposite', 'Correct'], c: 0, why: 'Point to the proof, or cross it out.' } ],
  D: [ { q: 'Text: “She smiled proudly.” Answer: “She felt regret.” Which trap is it?', a: ['🔄 Opposite', '🙈 Misread', '📢 Too Extreme', 'Correct'], c: 0, why: 'Backward feeling.' },
       { q: 'Answer reverses cause and effect. Which trap is it?', a: ['🔄 Opposite', '🔍 Wrong Scope', '📢 Too Extreme', 'Correct'], c: 0, why: 'Check the direction.' },
       { q: 'Owen calls war glory “the old Lie.” Answer: Owen praises war. Which trap is it?', a: ['🔄 Opposite', '🔍 Wrong Scope', '🙈 Misread', 'Correct'], c: 0, why: 'That’s Pope’s view, not Owen’s.' } ]
};

/* ===================== #7 Harder Part B items added to existing quests ===================== */
const harderPartB = {
  L2: { id: 'L2-7', type: 'ebsr', bonus: true, standard: 'ELA.R.8.1', skill: 'Evidence (Select Two)', dok: 3, strategy: 'lock', evidenceLock: true,
    parts: [
      { stem: '<b>Part A:</b> Which statement <b>best</b> describes the security features of Australia’s new $5 bill?',
        options: [
          { t: 'They work together to make the bill very hard to counterfeit.', correct: true, why: 'The author says the features “all work together” and “help keep counterfeit currency from being made.”' },
          { t: 'They were designed mainly to help people who are visually impaired.', trap: 'A', why: 'The raised dots help visually impaired people, but that’s one feature, not the purpose of all of them.' },
          { t: 'They make the bill look exactly like the old bill.', trap: 'D', why: 'The bill keeps some old features, but the new ones make it look futuristic.' },
          { t: 'They were invented by a teenager.', trap: 'C', why: 'McLeod petitioned for the raised dots; he didn’t invent the security features.' }
        ] },
      { stem: '<b>Part B:</b> Which <b>two</b> sentences <b>best</b> support the answer to Part A? Select <b>two</b> options.', select: 2,
        options: [
          { t: '“The clear strip, animations, microprint, and UV glow all work together to make the $5 bill a banknote like no other.”', correct: true, why: 'Shows the features working together.' },
          { t: '“Best of all, since these elements are believed to be unable to be reproduced because of the specialized technology needed to do so, they help keep counterfeit currency from being made.”', correct: true, why: 'Directly links the features to stopping counterfeiting.' },
          { t: '“For example, it still has some of the same shades of pink as the old bill, so it is still easily recognizable.”', trap: 'A', why: 'About tradition, which would support a different Part A.' },
          { t: '“McLeod collected 56,000-plus signatures on his petition, helping convince the Australian government to make these important changes.”', trap: 'A', why: 'Mismatched evidence: this would support the visually-impaired answer.' },
          { t: '“Coming up with the new design for the banknote took Australia ten years of study, research, and trials.”', trap: 'A', why: 'About the design process, not what the features do.' },
          { t: '“If you crumple them up, they will smooth out again—back into their original shape.”', trap: 'A', why: 'About durability of polymer, not security.' }
        ] }
    ],
    explain: 'The features work together to stop counterfeiting, and two sentences say so directly.',
    lesson: 'Part B with two answers: BOTH must prove your Part A. A quote about McLeod’s petition proves a DIFFERENT Part A, the Mismatched Evidence trap.' },
  L3: { id: 'L3-7', type: 'ebsr', bonus: true, standard: 'ELA.R.8.8', skill: 'Evidence (Select Two)', dok: 3, strategy: 'lock', evidenceLock: true, passageHint: 'concerned',
    parts: [
      { stem: '<b>Part A:</b> How does the author of “Should We Be Concerned about AI?” support the idea that detecting AI writing is <b>difficult</b>?',
        options: [
          { t: 'by describing how an article written by a chatbot was published in an education journal', correct: true, why: 'If experts published it, AI writing is hard to spot.' },
          { t: 'by quoting a film producer about predictable movies', trap: 'A', why: 'That supports the copyright/entertainment concern, not detection.' },
          { t: 'by giving a statistic about misinformation', trap: 'A', why: 'That’s about false information, not detecting AI writing.' },
          { t: 'by explaining that AI has no effect on schools', trap: 'D', why: 'The article says the opposite.' }
        ] },
      { stem: '<b>Part B:</b> Which <b>two</b> sentences <b>best</b> support the answer to Part A? Select <b>two</b> options.', select: 2,
        options: [
          { t: '“She placed her name on an article written by a chatbot.”', correct: true, why: 'The setup: a chatbot wrote it.' },
          { t: '“Then, she succeeded in having it published in an education journal.”', correct: true, why: 'The proof: experts didn’t catch it.' },
          { t: '“Colleges are adding policies that clearly state that this is not acceptable.”', trap: 'A', why: 'About rules, not detection.' },
          { t: '“Taplin states, ‘Entertainment relies on new ideas, and this technology can’t produce them.’”', trap: 'A', why: 'Mismatched evidence: this supports the film-producer answer.' },
          { t: '“Eighty of its one hundred responses included misinformation.”', trap: 'A', why: 'Mismatched evidence: this supports the statistic answer.' },
          { t: '“Copyrights are laws that protect a person’s work, such as a novel, song, or painting.”', trap: 'A', why: 'A definition, unrelated to detection.' }
        ] }
    ],
    explain: 'Cotton’s chatbot-written article got published, which shows AI writing is hard to detect.',
    lesson: 'Each wrong Part B choice here proves a DIFFERENT Part A option. Lock your Part A first, then hunt for quotes that prove THAT answer.' },
  L11: { id: 'L11-7', type: 'ebsr', bonus: true, standard: 'ELA.R.8.3', skill: 'Character (Select Two)', dok: 3, strategy: 'lock', evidenceLock: true,
    parts: [
      { stem: '<b>Part A:</b> What do the captain’s words in paragraph 10 reveal about him?',
        options: [
          { t: 'He plans ahead and protects his crew’s strength.', correct: true, why: 'He tells them not to waste energy because they may need it to swim.' },
          { t: 'He has given up hope of reaching shore.', trap: 'D', why: 'He’s planning for the landing, the opposite of giving up.' },
          { t: 'He is angry that the men are rowing slowly.', trap: 'D', why: 'His tone is calm and caring.' },
          { t: 'He is the strongest rower in the boat.', trap: 'C', why: 'He’s hurt, and the text never says this.' }
        ] },
      { stem: '<b>Part B:</b> Which <b>two</b> quotations from the passage <b>best</b> support the answer to Part A? Select <b>two</b> options.', select: 2,
        options: [
          { t: '“Don’t spend yourselves.”', correct: true, why: 'He protects the men’s energy.' },
          { t: '“If we have to run a surf you’ll need all your strength…”', correct: true, why: 'He plans ahead for the hard landing.' },
          { t: '“He mentioned to the boat in general how the amusement of rowing struck him…”', trap: 'A', why: 'Wrong character: this is the correspondent complaining, not the captain.' },
          { t: '“…the weary-faced oiler smiled in full sympathy.”', trap: 'A', why: 'Shows the oiler’s tiredness, not the captain’s planning.' },
          { t: '“Slowly the land arose from the sea.”', trap: 'A', why: 'Describes the setting, not the captain.' },
          { t: '“‘That’s the house of refuge, sure,’ said the cook.”', trap: 'C', why: 'The cook says this, and it shows hope, not the captain’s planning.' }
        ] }
    ],
    explain: 'He saves the crew’s strength because he expects a hard landing in the surf.',
    lesson: 'When several quotes seem to fit, choose the ones that prove BOTH parts of your Part A answer (here: plans ahead + protects strength).' }
};

/* ===================== Install ===================== */
[L13, L14, L15, L16, L17].forEach(Lx => { const i = FQ.lessons.findIndex(l => l.id === Lx.id); if (i >= 0) FQ.lessons[i] = Lx; else FQ.lessons.push(Lx); });
Object.entries(harderPartB).forEach(([lid, item]) => { const L = FQ.lessons.find(l => l.id === lid); if (L && !L.items.some(i => i.id === item.id)) L.items.push(item); });
if (!FQ.worlds.some(w => w.num === 5)) FQ.worlds.push({ num: 5, name: 'Training Grounds', sub: 'Extra practice built from the Forward blueprint: language, research, cross-genre reading, and Mystery Prompts', icon: '🏋️' });

/* #4: Session 2 short write uses the passage as support or a mentor text */
(() => {
  const L4 = FQ.lessons.find(l => l.id === 'L4');
  if (!L4 || L4.mini.slides.some(s => s.heading.startsWith('Using the Session 2'))) return;
  L4.mini.slides.splice(1, 0, { icon: '📄', heading: 'Using the Session 2 Passage',
    html: `<p>The Session 2 short write comes with a <b>short passage</b>. DPI says you can use it for <b>support</b> or as a <b>mentor text</b> (a model of good writing).</p>
      <ul><li>You <b>don’t have to</b> quote it, and you won’t be penalized if you do.</li><li>Use specific <b>details</b> from it (the boat, the propeller, the sealant) to make your writing precise.</li><li>Don’t let quotes take over: <b>your</b> explanation earns the points.</li></ul>
      <div class="tip">💡 Rule of thumb: at most one short quote, plus details in your own words.</div>` });
  // strategy card for the R.8.7 Comparing Media questions (same steps as the Skill Coach skill)
  FQ.strategies.media = { icon: '🎬', name: 'Media Match', when: 'Print, audio, video, or pictures',
    steps: ['Name what each version gives you: words, sound, pictures, or numbers.', 'Ask what is added, changed, or lost.', 'Pick the choice that is true for the version in the question.', 'Ask yourself: What can THIS version do that the other one can’t?'] };
  const w = L4.items.find(i => i.type === 'write');
  if (w) w.lesson = 'Use the prompt as your checklist. Pull specific details from the passage (quoting is optional), build Claim → Evidence → Reasoning, address an opposing claim, and finish with a concluding statement.';
})();
