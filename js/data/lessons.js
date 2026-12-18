/* Forward Quest — lesson data (Stage 1: Lessons 1–3)
   Item wording is adapted from the Wisconsin DPI Grade 8 ELA Practice Test (Session 1).
   Items marked bonus:true are teacher-made extras that cover formats/skills not in the source.

   Trap codes (used on every wrong answer):
     A = True Detail, Wrong Scope
     B = Extreme / Overgeneralization
     C = Outside Knowledge / Misread
     D = Opposite / Tone Mismatch
*/
window.FQ = window.FQ || {};

FQ.traps = {
  A: { name: 'True Detail, Wrong Scope', short: 'Wrong Scope', icon: '🔍', color: '#f59e0b',
       tell: 'It is TRUE in the text, but it doesn’t answer THIS question — it’s too small, from the wrong part, or about something else.',
       beat: 'Ask: “Does this answer the exact question, or is it just a true fact I recognize?”' },
  B: { name: 'Extreme / Overgeneralization', short: 'Too Extreme', icon: '📢', color: '#ef4444',
       tell: 'It goes too far — words like always, never, only, best ever, completely — or claims more than the text proves.',
       beat: 'Circle extreme words. If the text doesn’t back up the whole claim, cross it out.' },
  C: { name: 'Outside Knowledge / Misread', short: 'Misread', icon: '🙈', color: '#8b5cf6',
       tell: 'It sounds reasonable in real life, but the passage never says or implies it — or it twists what the text says.',
       beat: 'Point to the line that proves it. No line? It’s a trap.' },
  D: { name: 'Opposite / Tone Mismatch', short: 'Opposite', icon: '🔄', color: '#0ea5e9',
       tell: 'It flips the meaning — reverses cause and effect, gets the feeling or attitude backward, or contradicts the text.',
       beat: 'Check the direction: Is it the same feeling, the same cause, the same side as the text?' }
};

FQ.strategies = {
  chunk:   { icon: '🧩', name: 'Chunk & Gist', when: 'Long passages',
             steps: ['Read one paragraph (a “chunk”).', 'Pause. Say the gist in 5–8 words: “Scarlett finds out about e-waste.”', 'Add a margin note with your gist.', 'Your gists in a row = a summary of the whole text!'] },
  contrast:{ icon: '⚡', name: 'Notice & Note: Contrasts', when: 'Fiction — characters & mood',
             steps: ['Watch for a sudden change in feeling or action.', 'Ask: “Why did the character feel/act this way?”', 'The change usually points to the mood shift or the theme.'] },
  lock:    { icon: '🔒', name: 'Part A ↔ Part B Evidence Lock', when: 'Two-part questions',
             steps: ['Answer Part A.', 'In Part B, find the quote that PROVES your Part A answer.', 'Read them together: “___ because the text says ___.” Does it click?', 'If no quote fits, your Part A is probably wrong — go back!'] },
  preview: { icon: '🪧', name: 'Subheading Preview', when: 'Informational texts',
             steps: ['Before reading, read ONLY the title and subheadings.', 'Predict: what will each section teach me?', 'After reading, use subheadings as a map to find answers fast.'] },
  sandwich:{ icon: '🥪', name: 'Context Clue Sandwich', when: 'Word & phrase meaning',
             steps: ['Read the sentence BEFORE the word (top bread).', 'Read the sentence WITH the word (the filling).', 'Read the sentence AFTER (bottom bread).', 'Plug each answer into the sentence. Which one keeps the meaning?'] },
  extreme: { icon: '📢', name: 'Eliminate Extreme Distractors', when: 'Every multiple-choice item',
             steps: ['Use ✕ to cross out answers with extreme words like always, never, only, everyone, or completely.', 'Cross out answers that add ideas the text never mentions.', 'Choose from what’s left.'] },
  tchart:  { icon: '⚖️', name: 'Two-Column Compare', when: 'Paired passages',
             steps: ['Make two columns: Passage 1 | Passage 2.', 'For each idea, ask: Does Passage 1 say it? Does Passage 2 say it?', 'Both say it (even in different words) → SHARED. One praises and one warns → CONFLICTING.'] },
  headings:{ icon: '🕵️', name: 'Heading Detective', when: 'Author’s point of view',
             steps: ['List the headings of each passage.', 'Ask: Do they sound curious, positive, worried, or negative?', 'Headings like “Problems” or “Concerns” signal a cautious point of view.'] },
  traps:   { icon: '🪤', name: 'Spot the Trap', when: 'Every multiple-choice item',
             steps: ['🔍 Wrong Scope: true, but not what was asked.', '📢 Too Extreme: always / never / only.', '🙈 Misread: not in the text.', '🔄 Opposite: flips the meaning or feeling.'] }
};

FQ.lessons = [
/* ======================================================================
   LESSON 1 — A Lasting Impact
   ====================================================================== */
{
  id: 'L1', session: 1, num: 1, world: 1, ready: true,
  title: 'A Lasting Impact',
  tagline: 'Mood, Summary & Theme',
  passages: ['lasting'],
  minutes: '15–20',
  color: '#8b5cf6', icon: '♻️',
  skills: ['Mood', 'Text Evidence', 'Summary', 'Theme (Two-Part)'],
  strategyKeys: ['chunk', 'contrast', 'lock', 'extreme'],
  mini: {
    title: 'Mood, Summary & the Two-Part Lock',
    slides: [
      { icon: '🌦️', heading: 'Mood vs. Tone',
        html: `<p><b>Mood</b> = how the story makes the <b>reader</b> feel. Think of it as the <i>weather</i> of the story.</p>
               <p><b>Tone</b> = the <b>author’s attitude</b> toward the subject (serious, playful, critical…).</p>
               <div class="example"><div class="ex-label">Try it</div>“The hallway was silent except for a door creaking somewhere behind me.”<br><span class="ex-answer">Mood → tense, eerie</span></div>
               <p>Authors build mood with <b>word choice</b> and <b>contrast</b> — a happy moment right after a sad one makes the happiness hit harder.</p>` },
      { icon: '🎯', heading: 'Summary vs. Detail',
        html: `<p>A <b>summary</b> covers the <b>whole</b> passage — beginning, middle, and end — in one or two sentences.</p>
               <p>A <b>detail</b> is only one piece. Test writers LOVE to offer a true detail as a fake summary. 🪤</p>
               <div class="frame"><b>Somebody</b> … <b>Wanted</b> … <b>But</b> … <b>So</b> … <b>Then</b> …</div>
               <p>If an answer only matches one paragraph, it is a <span class="trap-chip" style="--c:#f59e0b">🔍 Wrong Scope</span> trap.</p>` },
      { icon: '🔒', heading: 'Theme & the Two-Part Question',
        html: `<p><b>Theme</b> = the life lesson or message, not the plot. (“Small actions can make a big difference.”)</p>
               <p>On the Forward Exam, theme often comes as a <b>two-part question</b>:</p>
               <ul><li><b>Part A</b> asks for the answer.</li><li><b>Part B</b> asks for the quote that <b>proves</b> Part A.</li></ul>
               <div class="tip">💡 Pro move: Read Part B’s quotes first. They show you which ideas the text actually supports!</div>
               <p>⚠️ On the real Forward Exam, Part B can have <b>5 or 6 choices</b> and may ask you to pick <b>more than one</b>. Always check how many it wants!</p>` }
    ],
    check: {
      stem: 'Which answer is a SUMMARY instead of a detail? (Story: “The Three Little Pigs”)',
      options: [
        { t: 'The third pig used bricks to build his house.', correct: false, why: 'True, but it is only one detail — Wrong Scope.' },
        { t: 'Three pigs build houses; a wolf blows down the weak ones, but the pig who worked hardest stays safe.', correct: true, why: 'Yes! It covers the beginning, middle, and end.' },
        { t: 'Wolves are always dangerous to pigs.', correct: false, why: '“Always” is extreme — and it isn’t a summary.' }
      ]
    }
  },
  items: [
    { id: 'L1-1', type: 'multi', select: 2, standard: 'ELA.R.8.6', skill: 'Mood', dok: 2, strategy: 'contrast',
      quote: ['Scarlett was disappointed in herself for not taking action to bring awareness to this problem sooner.', 'Scarlett smiled, knowing that a simple action could truly have a lasting impact.'],
      stem: 'Read the two sentences from the passage. What mood does the author build by contrasting how Scarlett feels <b>before</b> and <b>after</b> the e-waste drive? Select <b>two</b> options.',
      options: [
        { t: 'satisfaction', correct: true, why: 'By the end, Scarlett “smiled” — the mood is satisfied and fulfilled.' },
        { t: 'boredom', trap: 'D', why: 'Nothing in the ending is dull. Scarlett is smiling about a success — boredom gets the feeling backward.' },
        { t: 'accomplishment', correct: true, why: 'The drive worked and someone wants another one. That is accomplishment.' },
        { t: 'humor', trap: 'C', why: 'Nothing in these sentences is meant to be funny. Smiling ≠ humor.' },
        { t: 'fear', trap: 'C', why: 'Scarlett found “alarming” information earlier, but these two sentences show disappointment turning into pride — not fear.' }
      ],
      explain: 'The contrast moves from disappointment to a proud smile, so the mood that builds is satisfaction and accomplishment.',
      lesson: 'Mood comes from the feeling the reader gets. Compare the BEFORE feeling (disappointed) to the AFTER feeling (smiling, proud). The mood is about where the feeling ends up.' },

    { id: 'L1-2', type: 'single', standard: 'ELA.R.8.1', skill: 'Text Evidence', dok: 2, strategy: 'traps',
      stem: 'Based on the passage, why is Scarlett disappointed in herself after she reads the facts about e-waste?',
      options: [
        { t: 'She realizes the recycling club has been ignoring an important problem.', correct: true, why: 'The text says she was “disappointed in herself for not taking action to bring awareness to this problem sooner.”' },
        { t: 'She realizes the recycling club has been working on the wrong problem all along.', trap: 'B', why: 'Recycling bottles wasn’t WRONG — the club just missed e-waste. “Wrong problem all along” overstates it.' },
        { t: 'She had never understood what the term “e-waste” meant.', trap: 'C', why: 'The text never says she didn’t understand the word. She even tells the club, “We have all heard about e-waste.”' },
        { t: 'She is upset with people who throw away their electronics.', trap: 'D', why: 'She is disappointed in HERSELF, not other people. This flips who she blames.' }
      ],
      explain: 'Scarlett blames herself for not acting sooner on a problem the club had not been addressing.',
      lesson: 'For “why” questions, find the exact sentence that names the reason. Here the text gives it directly: “for not taking action to bring awareness to this problem sooner.”' },

    { id: 'L1-3', type: 'single', standard: 'ELA.R.8.2', skill: 'Summary', dok: 2, strategy: 'chunk',
      stem: 'Which statement <b>best</b> summarizes the passage?',
      options: [
        { t: 'A girl learns how much e-waste is in the country and decides to start a recycling club at her school.', trap: 'C', why: 'Scarlett is already the president of an existing club. She doesn’t START one.' },
        { t: 'A student expands her school’s recycling program by adding a drive just for e-waste.', correct: true, why: 'This covers the whole story: the club, the discovery, the plan, and the drive.' },
        { t: 'A girl gets her friends to convince people in the community to produce less e-waste.', trap: 'C', why: 'The drive collects old electronics. It doesn’t ask people to make less e-waste.' },
        { t: 'A student is upset about how much e-waste is thrown away and asks her school to do something.', trap: 'A', why: 'True for the middle of the story, but Scarlett doesn’t just ask — she leads the whole drive. It misses the ending.' }
      ],
      explain: 'The best summary covers the beginning (recycling club), middle (e-waste plan), and end (successful drive).',
      lesson: 'Use your Chunk & Gist notes. A real summary includes the beginning, middle, AND end. Cross out answers that only fit one part or that add events that never happen.' },

    { id: 'L1-4', type: 'ebsr', standard: 'ELA.R.8.2', skill: 'Theme (Two-Part)', dok: 3, strategy: 'lock', evidenceLock: true,
      parts: [
        { stem: '<b>Part A:</b> How does the recycling club’s slogan, “A simple action that has a lasting impact,” connect to the theme of the passage?',
          options: [
            { t: 'By coming up with a new project for the club, Scarlett helps keep a large amount of e-waste out of landfills.', correct: true, why: 'Scarlett’s simple idea (the drive) has a lasting impact (e-waste is kept out of landfills, and people want another drive).' },
            { t: 'Because Juan Carlos helped even though he wasn’t a club member, the drive was a success.', trap: 'A', why: 'True detail, but Juan Carlos’s help isn’t what the slogan or the theme is about.' },
            { t: 'Because the club members knew Juan Carlos was a good artist, they were willing to work hard.', trap: 'C', why: 'The text never says the club worked hard BECAUSE of Juan Carlos. That cause is made up.' },
            { t: 'Because she suggested a small change, Scarlett will be the best club president ever.', trap: 'B', why: '“Best president ever” is extreme. The text never claims that.' }
          ] },
        { stem: '<b>Part B:</b> Which sentence from the passage <b>best</b> supports the answer to Part A?',
          options: [
            { t: '“The school year had just begun, and Scarlett was already thinking about activities to encourage students to be more enthusiastic about recycling.”', trap: 'A', why: 'This shows her planning, not the LASTING impact of the drive.' },
            { t: '“The members responded to the news positively, since Juan Carlos was known for his artistic ability.”', trap: 'A', why: 'This would support a Juan Carlos answer — not the theme of lasting impact.' },
            { t: '“His drawings will be featured on flyers and in our school newsletter, which will include a special section about the upcoming drive.”', trap: 'A', why: 'This is about advertising the drive, not its lasting effect.' },
            { t: '“As Scarlett helped, she heard someone suggest that the school have another e-drive in a few months.”', correct: true, why: 'Someone wants ANOTHER drive. That proves the impact will last.' }
          ] }
      ],
      explain: 'Part A: the e-waste drive was a simple action with a big result. Part B: people wanting another drive shows the impact lasts.',
      lesson: 'Use the Evidence Lock: Part B must PROVE Part A. Read them together: “Scarlett’s drive has a lasting impact BECAUSE someone suggested another e-drive.” ✅ That clicks!' },

    { id: 'L1-5', type: 'dropdown', bonus: true, standard: 'ELA.R.8.4', skill: 'Word Choice & Mood', dok: 2, strategy: 'contrast',
      stem: 'Choose the words that best complete the sentences about the author’s word choice.',
      segments: [
        'In paragraph 3, Scarlett begins the evening feeling ',
        { options: ['optimistic', 'nervous', 'bored'], correct: 0, why: ['The text says she went home “feeling optimistic about the school year.”', 'She is nervous later, on the day of the drive — wrong part of the story.', 'Nothing shows boredom; she is excited about the year.'], traps: [null, 'A', 'D'] },
        '. Then the words “alarming” and “swept away” shift the mood to ',
        { options: ['concern', 'humor', 'relief'], correct: 0, why: ['“Alarming” information sweeps away her good mood — she becomes concerned.', 'Nothing here is funny.', 'Relief is the opposite — the news makes things feel worse, not better.'], traps: [null, 'C', 'D'] },
        '.'
      ],
      explain: 'Strong verbs and adjectives (“alarming,” “swept away”) signal a mood shift from optimism to concern.',
      lesson: 'Authors shift mood with word choice. Find the “mood words” — adjectives and verbs with strong feelings — and ask what feeling they create.' }
  ],
  game: [
    { q: 'MOOD is…', a: ['how the reader feels', 'the author’s attitude', 'the main idea', 'the setting'], c: 0 },
    { q: 'TONE is…', a: ['the author’s attitude', 'how loud a story is', 'the plot', 'the reader’s feeling'], c: 0 },
    { q: 'A SUMMARY should cover…', a: ['the whole text', 'one cool detail', 'your opinion', 'only the ending'], c: 0 },
    { q: 'A “profound effect” is…', a: ['a deep, strong effect', 'a tiny effect', 'a funny effect', 'a fake effect'], c: 0 },
    { q: '“Surpass” means…', a: ['go beyond', 'fall short', 'pass the ball', 'repeat'], c: 0 },
    { q: '“Endeavor” means…', a: ['an effort or project', 'a mistake', 'a vacation', 'a recycling bin'], c: 0 },
    { q: 'If you “waited in anticipation,” you were…', a: ['eagerly expecting', 'feeling bored', 'feeling angry', 'fast asleep'], c: 0 },
    { q: 'In a two-part question, Part B should…', a: ['prove Part A', 'repeat Part A', 'ask a new question', 'be skipped'], c: 0 },
    { q: 'Answer says “Scarlett will be the BEST president EVER.” Which trap is it?', a: ['📢 Too Extreme', '🔄 Opposite', '🔍 Wrong Scope', 'Not a trap'], c: 0 },
    { q: 'A true detail offered as the theme is which trap?', a: ['🔍 Wrong Scope', '📢 Too Extreme', '🙈 Misread', '🔄 Opposite'], c: 0 },
    { q: 'THEME is…', a: ['the life lesson', 'the setting', 'the title', 'the climax'], c: 0 },
    { q: 'Best first step for a long story?', a: ['Chunk & Gist', 'Skip to the questions', 'Read only the ending', 'Guess'], c: 0 },
    { q: 'e-waste includes…', a: ['old phones & computers', 'banana peels', 'water bottles', 'paper'], c: 0 },
    { q: 'How does Scarlett feel at the very END?', a: ['proud & satisfied', 'nervous', 'disappointed', 'bored'], c: 0 }
  ]
},

/* ======================================================================
   LESSON 2 — A New Kind of Banknote
   ====================================================================== */
{
  id: 'L2', session: 1, num: 2, world: 1, ready: true,
  title: 'A New Kind of Banknote',
  tagline: 'Purpose, Word Meaning & Claims',
  passages: ['banknote'],
  minutes: '15–20',
  color: '#10b981', icon: '💵',
  skills: ['Author’s Purpose', 'Word in Context', 'Text Evidence (Hot Text)', 'Claims (Two-Part)'],
  strategyKeys: ['preview', 'sandwich', 'lock', 'extreme'],
  mini: {
    title: 'Purpose, Word Meaning & Claims',
    slides: [
      { icon: '🛠️', heading: 'Why Did the Author Include That?',
        html: `<p>“Why does the author include…” questions are asking what that part <b>DOES</b> for the text.</p>
               <div class="frame">This section <b>explains</b> / <b>compares</b> / <b>gives an example of</b> / <b>shows a contrast with</b> ___.</div>
               <p>Look at what comes <b>right after</b> the section. Authors often use background (history) to set up a <b>comparison</b>: “It still has… / It’s brand new because…”</p>` },
      { icon: '🥪', heading: 'The Context Clue Sandwich',
        html: `<p>When a phrase is unfamiliar, read the sentence <b>before</b>, the sentence <b>with</b> it, and the sentence <b>after</b>.</p>
               <div class="example"><div class="ex-label">Try it</div>“The hikers were <u>ravenous</u>. They had not eaten in two days and gobbled every crumb.”<br><span class="ex-answer">ravenous → extremely hungry</span></div>
               <p>Watch out: test writers include the <b>literal</b> meaning of an idiom as a trap. “Uncharted territory” is not really about maps! 🗺️🪤</p>` },
      { icon: '📣', heading: 'Claims Need Evidence',
        html: `<p>A <b>claim</b> is a statement the author wants you to accept — usually an opinion or judgment, not just a fact.</p>
               <p>✅ “Australia’s new bills are both creative and effective.” ← arguable, and the author supports it</p>
               <p>❌ “The bill is pink.” ← just a fact</p>
               <div class="tip">💡 If the claim has TWO parts (“creative AND effective”), the best evidence proves BOTH parts.</div>` }
    ],
    check: {
      stem: '“After the long run, Maya was famished; she ate three sandwiches.” What does <b>famished</b> mean?',
      options: [
        { t: 'very hungry', correct: true, why: 'Yes! The clue “ate three sandwiches” tells you.' },
        { t: 'very tired', correct: false, why: 'Runners are tired, but the clue is about eating — that’s outside knowledge, not context.' },
        { t: 'famous', correct: false, why: 'It looks like “fame,” but the sentence doesn’t support it.' }
      ]
    }
  },
  items: [
    { id: 'L2-1', type: 'single', standard: 'ELA.R.8.3', skill: 'Author’s Purpose', dok: 2, strategy: 'preview',
      stem: 'What is the most likely reason the author includes details about the <b>history</b> of Australia’s currency?',
      options: [
        { t: 'to show why the new bill needed to be hard to copy', trap: 'A', why: 'The article does discuss counterfeiting — but in later sections, not in the history section.' },
        { t: 'to explain why the government wanted the new bill to look futuristic', trap: 'C', why: 'The text never says why the government wanted a futuristic look.' },
        { t: 'to point out that some features of the new bill are like features of the old bill', correct: true, why: 'The history sets up the comparison: the new bill “still maintains a few elements from the original note,” like the pink color and textures.' },
        { t: 'to prove that the new bill’s colors are brighter than the old bill’s colors', trap: 'D', why: 'The text says the new bill keeps “the same shades of pink” — the opposite of brighter colors.' }
      ],
      explain: 'The history section is there so readers can compare: the new bill keeps some old features (the same pink, textures) while adding new ones.',
      lesson: 'Use your subheadings! The section “A New Twist on Tradition” tells you its job: show what is traditional (old) and what is a twist (new). Purpose questions ask what a section DOES.' },

    { id: 'L2-2', type: 'single', standard: 'ELA.R.8.4', skill: 'Word in Context', dok: 2, strategy: 'sandwich',
      quote: ['Although many traditions from the old $5 bill may seem to have carried over to the new bill, Australia truly is venturing into <u>uncharted territory</u> with its latest currency.'],
      stem: 'What does the phrase “uncharted territory” mean as it is used in the sentence?',
      options: [
        { t: 'a new way of doing things', correct: true, why: 'The sentence contrasts “traditions” with something new. Uncharted = never done before.' },
        { t: 'a spectacular choice', trap: 'C', why: 'It sounds positive, but nothing in the sentence means “spectacular.”' },
        { t: 'a foreign or exotic place', trap: 'C', why: 'That’s the LITERAL meaning. The sentence is about money designs, not travel.' },
        { t: 'a map or set of instructions', trap: 'D', why: 'Uncharted means there is NO map — this is the opposite.' }
      ],
      explain: '“Although many traditions… carried over” sets up a contrast: the bill is doing something brand new.',
      lesson: 'Context Clue Sandwich: the word “Although” signals a contrast. Traditions (old) vs. uncharted territory (new). Plug in your answer: “Australia is venturing into a new way of doing things.” ✅' },

    { id: 'L2-3', type: 'hottext', standard: 'ELA.R.8.1', skill: 'Text Evidence (Hot Text)', dok: 2, strategy: 'traps',
      stem: 'Click the sentence in the paragraph that <b>best</b> shows what inspired Connor McLeod to fight for changing the design of Australia’s new $5 bill.',
      sentences: [
        { t: 'The new currency has one more unique feature, thanks largely to the determination of a Sydney teenager named Connor McLeod.', trap: 'A', why: 'This introduces McLeod, but it doesn’t say what INSPIRED him.' },
        { t: 'A few years ago, McLeod started an online petition requesting that identifying textures be added to currency.', trap: 'A', why: 'This is what he DID, not what inspired him to do it.' },
        { t: 'Blind since birth, this young man wanted to make it easier for people who are visually impaired to know the value of each banknote.', correct: true, why: 'His own blindness and his wish to help other visually impaired people are his inspiration.' },
        { t: 'McLeod collected 56,000-plus signatures on his petition, helping convince the Australian government to make these important changes.', trap: 'A', why: 'This is the RESULT of his work, not the inspiration.' },
        { t: 'The new $5 note has two raised dots at the top and bottom of the bill, beside the clear window, so that the visually impaired can sense the bill’s denomination with a single touch.', trap: 'A', why: 'This describes the final design, not his inspiration.' }
      ],
      explain: '“Inspired” = the reason behind the action. Being blind since birth and wanting to help others is his reason.',
      lesson: 'Sort sentences into Cause → Action → Result. The question asks for the CAUSE (inspiration). Petitions and signatures are actions and results.' },

    { id: 'L2-4', type: 'ebsr', standard: 'ELA.R.8.8', skill: 'Claims (Two-Part)', dok: 3, strategy: 'lock', evidenceLock: true,
      parts: [
        { stem: '<b>Part A:</b> Which claim does the author make in the passage?',
          options: [
            { t: 'Banknotes in Australia are more interesting than money in other countries.', trap: 'B', why: 'The author never compares Australia’s money to ALL other countries’ money. This overgeneralizes.' },
            { t: 'Australia’s new banknotes are both creative and effective.', correct: true, why: 'The author praises the creative features AND shows they work to stop counterfeiting.' },
            { t: 'Creating Australia’s new banknotes caused unexpected problems.', trap: 'C', why: 'The passage never mentions problems.' },
            { t: 'People in Australia wanted their banknotes to stay the same.', trap: 'D', why: 'People like McLeod pushed for CHANGE. This is the opposite.' }
          ] },
        { stem: '<b>Part B:</b> Which sentence from the passage <b>best</b> supports the answer to Part A?',
          options: [
            { t: '“Not only do these bills look futuristic, but they are also believed to be impossible to duplicate.”', correct: true, why: 'Futuristic = creative. Impossible to duplicate = effective. It proves BOTH halves of the claim.' },
            { t: '“For example, it still has some of the same shades of pink as the old bill, so it is still easily recognizable.”', trap: 'A', why: 'This is about tradition, not creativity or effectiveness.' },
            { t: '“The bill also contains some amazing features that resemble animation.”', trap: 'A', why: 'This shows creative, but not effective. It only proves half the claim.' },
            { t: '“The text is so small that it takes a magnifying glass to be able to read the words.”', trap: 'A', why: 'This describes one feature but doesn’t prove the claim about the whole bill.' }
          ] }
      ],
      explain: 'The claim has two parts (creative + effective), and the best evidence proves both at once.',
      lesson: 'When a claim has two parts, the best evidence covers BOTH. “Futuristic” (creative) + “impossible to duplicate” (effective) = a full match. 🔒' },

    { id: 'L2-5', type: 'dropdown', bonus: true, standard: 'ELA.R.8.4', skill: 'Word in Context', dok: 2, strategy: 'sandwich',
      stem: 'Use context clues from the passage to complete the sentences.',
      segments: [
        'The word <b>polymer</b> refers to ',
        { options: ['a plastic-like material', 'a type of paper', 'a security code'], correct: 0, why: ['The text defines it: “a plastic-like substance called polymer.”', 'Australia switched AWAY from paper to polymer — opposite.', 'Polymer is what the bill is made of, not a code.'], traps: [null, 'D', 'C'] },
        ', and <b>intaglio</b> is ',
        { options: ['a raised texture that helps prevent fraud', 'a picture of a bird', 'a star with seven points'], correct: 0, why: ['“The raised texture is an anti-fraud measure called intaglio.”', 'The bird is a different feature — wrong part of the text.', 'The star is described in the next sentence — close, but a different feature.'], traps: [null, 'A', 'A'] },
        '.'
      ],
      explain: 'Informational texts often define tough words right in the sentence — look for “called,” “or,” and commas.',
      lesson: 'Definition clues: “a substance CALLED polymer,” “an anti-fraud measure CALLED intaglio,” “counterfeiting, OR illegal copying.” The author hands you the meaning!' },

    { id: 'L2-6', type: 'single', bonus: true, standard: 'ELA.R.8.5', skill: 'Text Structure', dok: 3, strategy: 'preview',
      stem: 'The last section is titled “Touching the Future.” Why is this a good subheading for that section?',
      options: [
        { t: 'It connects the raised dots people can feel with the bill’s futuristic design.', correct: true, why: 'Double meaning! The section is about touch (raised dots) and the “money of the future.”' },
        { t: 'It warns readers to handle banknotes carefully.', trap: 'C', why: 'The section never gives advice about handling money.' },
        { t: 'It shows that the new bill is only useful for people who are blind.', trap: 'B', why: '“Only” is extreme — the bill has many features for everyone.' },
        { t: 'It suggests that the future of money is uncertain.', trap: 'D', why: 'The author is confident and positive about the future of money.' }
      ],
      explain: 'Good subheadings preview the section. This one is a clever double meaning: touch + future.',
      lesson: 'Subheadings are mini-summaries. Read a heading, then the section, and ask: “How does this title fit what I just read?”' }
  ],
  game: [
    { q: '“Counterfeit” means…', a: ['fake / illegally copied', 'very old', 'coins', 'brand new'], c: 0 },
    { q: '“Durable” means…', a: ['long-lasting', 'colorful', 'expensive', 'fragile'], c: 0 },
    { q: '“Denomination” of a bill means…', a: ['its value ($5, $10)', 'its color', 'its country', 'its size'], c: 0 },
    { q: 'A “petition” is…', a: ['a request signed by many people', 'a type of money', 'a law', 'a speech'], c: 0 },
    { q: '“Uncharted territory” means…', a: ['something brand new', 'a map', 'a foreign land', 'a choice'], c: 0 },
    { q: 'Best strategy for informational texts BEFORE reading?', a: ['Subheading Preview', 'Read the last line', 'Skim the questions only', 'Guess'], c: 0 },
    { q: 'A CLAIM is…', a: ['something the author argues', 'a definition', 'a heading', 'a quote'], c: 0 },
    { q: 'Claim has 2 parts. Best evidence proves…', a: ['both parts', 'one part', 'neither', 'the title'], c: 0 },
    { q: 'Answer is the LITERAL meaning of an idiom. Which trap is it?', a: ['🙈 Misread', '📢 Too Extreme', '🔍 Wrong Scope', 'Not a trap'], c: 0 },
    { q: '“Only blind people benefit.” Which trap is it?', a: ['📢 Too Extreme', '🔄 Opposite', '🔍 Wrong Scope', '🙈 Misread'], c: 0 },
    { q: 'What inspired Connor McLeod?', a: ['being blind since birth', 'getting 56,000 signatures', 'a movie', 'his teacher'], c: 0 },
    { q: 'Context Clue Sandwich: read the sentence before, with, and…', a: ['after', 'the title', 'the answer', 'nothing'], c: 0 },
    { q: '“Although” signals a…', a: ['contrast', 'list', 'example', 'definition'], c: 0 },
    { q: '“Why does the author include…” asks what the section…', a: ['DOES for the text', 'costs', 'looks like', 'is titled'], c: 0 }
  ]
},

/* ======================================================================
   LESSON 3 — Paired Texts: This Is AI / Should We Be Concerned about AI?
   ====================================================================== */
{
  id: 'L3', session: 1, num: 3, world: 1, ready: true,
  title: 'AI: Two Views',
  tagline: 'Paired Texts & Point of View',
  passages: ['thisai', 'concerned'],
  minutes: '18–20',
  color: '#0ea5e9', icon: '🤖',
  skills: ['Ideas & Concepts', 'Argument (Two-Part)', 'Comparing Texts', 'Point of View'],
  strategyKeys: ['tchart', 'headings', 'lock', 'traps'],
  mini: {
    title: 'Paired Texts: Compare, Contrast & Point of View',
    slides: [
      { icon: '⚖️', heading: 'Two Passages, One Topic',
        html: `<p>Paired passages are about the <b>same topic</b> but often take <b>different points of view</b>.</p>
               <table class="mini-table"><tr><th>Shared idea</th><th>Conflicting idea</th></tr>
               <tr><td>Both authors say the same thing (even in different words)</td><td>One author praises it, the other warns about it</td></tr></table>
               <p>Keep a two-column chart in your notes as you read: <b>P1</b> | <b>P2</b>.</p>` },
      { icon: '🕵️', heading: 'Headings Reveal Point of View',
        html: `<p>Authors choose headings on purpose. Compare these:</p>
               <div class="example"><b>Neutral/positive:</b> “How Does It Work?” · “New Tools”<br><b>Cautious/negative:</b> “Problems” · “Concerns” · “Dangers”</div>
               <p>Ask: Does this heading make me <b>curious</b>, <b>excited</b>, or <b>worried</b>? That’s the author’s attitude peeking through.</p>` },
      { icon: '🧱', heading: 'Arguments Are Built from Evidence',
        html: `<p>An author’s <b>main argument</b> is usually stated at the <b>beginning or the end</b>. The sections in between are <b>reasons</b>.</p>
               <ul><li>📊 <b>Statistic:</b> “Eighty of its one hundred responses…”</li><li>🎓 <b>Expert:</b> “Jonathan Taplin… states…”</li><li>🏫 <b>Example:</b> “San Jose State University’s guidelines…”</li></ul>
               <div class="tip">💡 A single reason (like plagiarism) is NOT the main argument. That’s a 🔍 Wrong Scope trap.</div>` }
    ],
    check: {
      stem: 'Passage 1 says homework builds study habits. Passage 2 says homework causes stress and should be limited. Both say students should read every night. Which idea is <b>shared</b>?',
      options: [
        { t: 'Students should read every night.', correct: true, why: 'Both passages say it — shared!' },
        { t: 'Homework is helpful.', correct: false, why: 'Passage 2 disagrees — that’s conflicting.' },
        { t: 'Homework should be banned.', correct: false, why: 'Neither passage says “banned” — that’s extreme.' }
      ]
    }
  },
  items: [
    { id: 'L3-1', type: 'multi', select: 2, standard: 'ELA.R.8.3', skill: 'Ideas & Concepts', dok: 2, strategy: 'preview', passageHint: 'thisai',
      stem: 'In “This Is AI,” which <b>two</b> examples does the author use to develop the idea that computers can make <b>predictions</b> using AI? Select <b>two</b> options.',
      options: [
        { t: 'Cars can recognize objects around them.', trap: 'A', why: 'This is from “Deep Learning” and is about RECOGNIZING objects, not predicting.' },
        { t: 'Online companies show items a customer might want.', correct: true, why: 'Companies use purchase data to predict what customers “may purchase.”' },
        { t: 'A streaming service suggests movies to watch.', correct: true, why: 'Streaming services analyze viewing data to predict what you “might enjoy.”' },
        { t: 'Using a picture, a program can identify a plant.', trap: 'A', why: 'True detail — but identifying is matching a photo, not making a prediction.' },
        { t: 'When asked, a virtual assistant gives the current weather.', trap: 'A', why: 'From the intro. It is answering a question, not predicting what you want.' }
      ],
      explain: 'The paragraph that begins “Machine learning also allows AI programs to recognize patterns and make predictions” gives these two examples.',
      lesson: 'Find the sentence that names the concept (“make predictions”). The examples that FOLLOW it are the ones that develop it. Examples from other sections are Wrong Scope traps.' },

    { id: 'L3-2', type: 'ebsr', standard: 'ELA.R.8.8', skill: 'Argument (Two-Part)', dok: 3, strategy: 'lock', evidenceLock: true, passageHint: 'concerned',
      parts: [
        { stem: '<b>Part A:</b> What is the main argument of “Should We Be Concerned about AI?”',
          options: [
            { t: 'AI should not be allowed to make movies and TV shows.', trap: 'B', why: 'That’s one expert’s worry, stated as an extreme ban. It isn’t the author’s main argument.' },
            { t: 'Students should not be allowed to use AI to write reports.', trap: 'A', why: 'This comes from one section (Plagiarism) — too narrow to be the main argument.' },
            { t: 'AI should be monitored because it can spread false claims.', trap: 'A', why: 'Misinformation is one reason in one section — not the main argument.' },
            { t: 'Laws are needed to protect people’s rights when AI uses original work.', correct: true, why: 'The author opens with governments making laws and ends: “Laws to guide such powerful technology are necessary.”' }
          ] },
        { stem: '<b>Part B:</b> Which sentence from the passage <b>best</b> supports the answer to Part A?',
          options: [
            { t: '“AI systems such as chatbots can create polished articles that look like something a person wrote, and chatbots’ abilities keep improving.”', trap: 'A', why: 'This describes what chatbots can do — it doesn’t support protecting rights.' },
            { t: '“He feels licenses are needed to protect artists when AI uses their copyrighted material in its training.”', correct: true, why: 'This directly supports protecting the rights of people whose original work AI uses.' },
            { t: '“He also fears that the use of AI to create movies will lead to shows that are too predictable.”', trap: 'A', why: 'This is about movie quality, not rights or laws.' },
            { t: '“Teachers at schools and colleges are also facing AI challenges.”', trap: 'A', why: 'This introduces the plagiarism section, but doesn’t support the need to protect rights.' }
          ] }
      ],
      explain: 'The argument appears at the start and end: governments are making laws, and laws are necessary. Part B shows WHY: creators need protection.',
      lesson: 'Main argument = the big idea the WHOLE article builds toward. Check the first and last paragraphs. Each heading is just one reason that supports it.' },

    { id: 'L3-3', type: 'sort', standard: 'ELA.R.8.9', skill: 'Comparing Texts', dok: 3, strategy: 'tchart', evidenceLock: true,
      stem: 'The authors of “This Is AI” and “Should We Be Concerned about AI?” agree on some ideas but disagree on others. Sort each idea into <b>Shared Ideas</b> or <b>Conflicting Ideas</b>.',
      columns: ['Shared Ideas', 'Conflicting Ideas'],
      cards: [
        { t: 'AI programs have proven successful in helping people improve their lives.', col: 1, trap: 'D', why: 'Passage 1 praises AI (doctors agree 98% of the time), but Passage 2 focuses on its problems. They CONFLICT.' },
        { t: 'AI programs learn how to do a task by analyzing data from many sources.', col: 0, trap: 'D', why: 'Both explain that AI is trained on large amounts of data — SHARED.' },
        { t: 'Using AI may lead to widespread misinformation that could cause problems in the future.', col: 1, trap: 'D', why: 'Only Passage 2 warns about misinformation. Passage 1 presents AI positively — CONFLICTING.' },
        { t: 'The works AI creates are often very similar to the works it learned from.', col: 0, trap: 'D', why: 'Passage 1: AI writes in Twain’s style. Passage 2: AI art may copy a copyrighted image. Both say it — SHARED.' }
      ],
      explain: 'Shared = both passages say it. Conflicting = one praises, the other warns.',
      lesson: 'Two-Column Compare: for each idea, ask “Does Passage 1 say this? Does Passage 2?” If both say it — even in different words — it’s SHARED. If one is positive and the other negative — CONFLICTING.' },

    { id: 'L3-4', type: 'single', standard: 'ELA.R.8.5', skill: 'Point of View', dok: 2, strategy: 'headings',
      stem: 'What do the section headings of “This Is AI” and “Should We Be Concerned about AI?” show about each author’s point of view on artificial intelligence?',
      options: [
        { t: 'The headings of both passages suggest the authors want readers to learn to use AI in their own fields.', trap: 'C', why: 'Neither set of headings is about readers using AI at work.' },
        { t: 'The headings of both passages show the authors believe people need more knowledge before judging AI.', trap: 'C', why: 'Passage 2 has already judged — its headings name problems.' },
        { t: 'The headings of “This Is AI” ask questions that need answers, while the headings of “Should We Be Concerned about AI?” show why AI is misunderstood.', trap: 'D', why: 'Passage 2’s headings (“Problems,” “Concerns”) show worry, not misunderstanding. This misreads its attitude.' },
        { t: 'The headings of “This Is AI” suggest a positive view of AI, while the headings of “Should We Be Concerned about AI?” suggest a negative view.', correct: true, why: '“Generative AI” and “How Does AI Work?” are neutral or positive. “Spreading Misinformation,” “Copyright Concerns,” and “Plagiarism Problems” are negative.' }
      ],
      explain: 'Passage 1’s headings explain and celebrate AI. Passage 2’s headings name problems.',
      lesson: 'Heading Detective: list each passage’s headings side by side. Words like “Problems,” “Concerns,” and “Spreading Misinformation” signal a cautious, negative point of view.' },

    { id: 'L3-5', type: 'single', bonus: true, standard: 'ELA.R.8.8', skill: 'Evaluating Evidence', dok: 2, strategy: 'traps', passageHint: 'concerned',
      stem: 'Which piece of evidence in “Should We Be Concerned about AI?” is a <b>statistic</b> that supports the concern about misinformation?',
      options: [
        { t: '“Eighty of its one hundred responses included misinformation.”', correct: true, why: 'A number-based fact from a study = a statistic, and it is about misinformation.' },
        { t: 'Taplin states, “Entertainment relies on new ideas, and this technology can’t produce them.”', trap: 'A', why: 'That’s an expert opinion about entertainment, not a statistic about misinformation.' },
        { t: 'San Jose State University’s guidelines now say, “A paper that is written by AI is not considered your own original work.”', trap: 'A', why: 'That’s an example about plagiarism.' },
        { t: 'Researchers found Watson for Oncology agreed with doctors 98% of the time.', trap: 'A', why: 'A statistic — but from Passage 1, and it supports AI being helpful, not the misinformation concern.' }
      ],
      explain: 'Statistics are evidence made of numbers. The NewsGuard study gives one: 80 out of 100 responses had misinformation.',
      lesson: 'Know your evidence types: 📊 statistic (numbers), 🎓 expert opinion (a quote from an authority), 🏫 example (a real case). Match the TYPE and the TOPIC.' },

    { id: 'L3-6', type: 'dropdown', bonus: true, standard: 'ELA.R.8.6', skill: 'Point of View', dok: 3, strategy: 'tchart',
      stem: 'Complete the sentences comparing how the two passages present generative AI.',
      segments: [
        'In “This Is AI,” some artists see generative AI as ',
        { options: ['an exciting new tool', 'a threat to their jobs', 'a passing trend'], correct: 0, why: ['“Some artists and musicians consider such AI programs to be exciting new tools.”', 'That fits Passage 2’s worries — wrong passage.', 'Neither passage calls it a trend.'], traps: [null, 'D', 'C'] },
        ', but in “Should We Be Concerned about AI?,” Jonathan Taplin worries that AI will ',
        { options: ['produce shows that are too predictable', 'help invent new forms of art', 'replace all teachers'], correct: 0, why: ['He “fears that the use of AI to create movies will lead to shows that are too predictable.”', 'That’s Passage 1’s positive view — opposite of Taplin.', 'Extreme, and not in the text.'], traps: [null, 'D', 'B'] },
        '.'
      ],
      explain: 'The same topic (AI and art) is presented positively in Passage 1 and negatively in Passage 2.',
      lesson: 'When two passages discuss the same topic, look for each author’s attitude words: “exciting new tools” (positive) vs. “fears” and “too predictable” (negative).' }
  ],
  game: [
    { q: 'Paired texts usually share the same…', a: ['topic', 'author', 'opinion', 'length'], c: 0 },
    { q: 'One author praises, one warns. The idea is…', a: ['conflicting', 'shared', 'neutral', 'a summary'], c: 0 },
    { q: '“Eighty of 100 responses…” is a…', a: ['statistic', 'opinion', 'heading', 'metaphor'], c: 0 },
    { q: 'A quote from a film producer is…', a: ['expert opinion', 'statistic', 'a heading', 'a definition'], c: 0 },
    { q: 'Heading “Plagiarism Problems” shows a ___ view.', a: ['cautious / negative', 'excited', 'neutral', 'funny'], c: 0 },
    { q: '“Misinformation” means…', a: ['false or wrong information', 'secret info', 'lots of info', 'missing info'], c: 0 },
    { q: '“Distinguish” means…', a: ['tell the difference', 'destroy', 'combine', 'ignore'], c: 0 },
    { q: '“Generative” AI…', a: ['creates new content', 'deletes files', 'only answers math', 'detects spam only'], c: 0 },
    { q: 'Where is the main argument usually found?', a: ['beginning or end', 'only the middle', 'in a heading', 'in a footnote'], c: 0 },
    { q: 'One section’s idea given as the MAIN argument is which trap?', a: ['🔍 Wrong Scope', '🔄 Opposite', '📢 Too Extreme', 'Not a trap'], c: 0 },
    { q: 'Streaming services suggesting movies shows AI can…', a: ['make predictions', 'drive cars', 'write laws', 'detect spam'], c: 0 },
    { q: 'Best tool for paired passages?', a: ['Two-Column Compare', 'Read only P1', 'Skip headings', 'Guess'], c: 0 },
    { q: '“Policymakers” are people who…', a: ['create rules & laws', 'make movies', 'code AI', 'grade papers'], c: 0 },
    { q: 'Both passages say AI learns from data. That’s…', a: ['shared', 'conflicting', 'an opinion', 'a trap'], c: 0 }
  ]
},

/* ======================================================================
   LESSONS 4–12 — shown on the map; content arrives in Stages 2 and 3
   ====================================================================== */
{ id: 'L4',  num: 4,  world: 2, ready: false, title: 'Taking on Water', tagline: 'Writing Studio: Argument Paragraph', icon: '🚤', color: '#f97316', minutes: '15–20' },
{ id: 'L5',  num: 5,  world: 2, ready: false, title: 'Language Lab A', tagline: 'Spelling, Counterclaims, Verb Mood, Precise Words', icon: '🧪', color: '#f97316', minutes: '10–15' },
{ id: 'L6',  num: 6,  world: 2, ready: false, title: 'Creativity', tagline: 'Writing Studio: Expository Paragraph', icon: '🎨', color: '#f97316', minutes: '15–20' },
{ id: 'L7',  num: 7,  world: 2, ready: false, title: 'Language Lab B', tagline: 'Active Voice, Sources, Tense, Transitions, Roots', icon: '🧬', color: '#f97316', minutes: '10–15' },
{ id: 'L8',  num: 8,  world: 3, ready: false, title: 'Dulce et Decorum Est I', tagline: 'Situation, Description & Shifts', icon: '🪖', color: '#ec4899', minutes: '15–20' },
{ id: 'L9',  num: 9,  world: 3, ready: false, title: 'Dulce et Decorum Est II', tagline: 'Stanza Function, Theme & Central Idea', icon: '📜', color: '#ec4899', minutes: '15–20' },
{ id: 'L10', num: 10, world: 3, ready: false, title: 'Two Poets, Two Views', tagline: 'Writing Studio: Comparison Essay', icon: '✒️', color: '#ec4899', minutes: '20' },
{ id: 'L11', num: 11, world: 4, ready: false, title: 'The Open Boat', tagline: 'Theme, Repetition, Suspense & Word Meaning', icon: '⛵', color: '#14b8a6', minutes: '15–20' },
{ id: 'L12', num: 12, world: 4, ready: false, title: 'The Open Boat: Essay', tagline: 'Writing Studio: Relationship & Theme', icon: '🌊', color: '#14b8a6', minutes: '20' }
];

FQ.worlds = [
  { num: 1, name: 'Reading Realm', sub: 'Like Forward Session 1: Reading. On test day, read-aloud is NOT allowed on these passages.', icon: '🏰' },
  { num: 2, name: 'Writing Workshop & Language Labs', sub: 'Like Forward Sessions 2 & 3: Language/Writing + one short write each', icon: '⚗️' },
  { num: 3, name: 'Poetry Peaks', sub: 'Dulce et Decorum Est · Who’s for the Game?', icon: '⛰️' },
  { num: 4, name: 'The Open Sea', sub: 'The Open Boat by Stephen Crane', icon: '🌊' }
];

/* Extra arcade banks that work with any lesson */
FQ.arcadeBanks = {
  traps: { name: 'Trap Spotter', icon: '🪤', desc: 'Name the distractor trap!', q: [
    { q: 'A question asks for the best summary. The answer says, “Scarlett hears someone suggest another drive.” Which trap is it?', a: ['🔍 Wrong Scope', '📢 Too Extreme', '🙈 Misread', '🔄 Opposite'], c: 0 },
    { q: 'Answer uses “ALWAYS” but the text says “sometimes.” Which trap is it?', a: ['📢 Too Extreme', '🔍 Wrong Scope', '🙈 Misread', '🔄 Opposite'], c: 0 },
    { q: 'Text: “she smiled with pride.” Answer: “She felt regret.” Which trap is it?', a: ['🔄 Opposite', '📢 Too Extreme', '🔍 Wrong Scope', '🙈 Misread'], c: 0 },
    { q: 'Answer sounds true in real life but the passage never says it. Which trap is it?', a: ['🙈 Misread', '🔄 Opposite', '📢 Too Extreme', '🔍 Wrong Scope'], c: 0 },
    { q: 'Answer is a true fact from paragraph 2, but the question asks for the theme. Which trap is it?', a: ['🔍 Wrong Scope', '🙈 Misread', '🔄 Opposite', '📢 Too Extreme'], c: 0 },
    { q: 'Answer reverses cause and effect. Which trap is it?', a: ['🔄 Opposite', '🔍 Wrong Scope', '📢 Too Extreme', '🙈 Misread'], c: 0 },
    { q: 'Answer: “The ONLY reason was…” (text gives several reasons). Which trap is it?', a: ['📢 Too Extreme', '🔄 Opposite', '🙈 Misread', '🔍 Wrong Scope'], c: 0 },
    { q: 'Answer gives the literal meaning of an idiom. Which trap is it?', a: ['🙈 Misread', '📢 Too Extreme', '🔍 Wrong Scope', '🔄 Opposite'], c: 0 },
    { q: 'Part B quote is true, but proves a different Part A answer. Which trap is it?', a: ['🔍 Wrong Scope', '🔄 Opposite', '🙈 Misread', '📢 Too Extreme'], c: 0 },
    { q: 'Author is hopeful. Answer says the author is doubtful. Which trap is it?', a: ['🔄 Opposite', '📢 Too Extreme', '🔍 Wrong Scope', '🙈 Misread'], c: 0 },
    { q: 'Answer: “Everyone in the town agreed.” Which trap is it?', a: ['📢 Too Extreme', '🙈 Misread', '🔍 Wrong Scope', '🔄 Opposite'], c: 0 },
    { q: 'Answer adds a character’s feelings the text never mentions. Which trap is it?', a: ['🙈 Misread', '🔄 Opposite', '📢 Too Extreme', '🔍 Wrong Scope'], c: 0 }
  ]},
  strategies: { name: 'Test-Taker Toolkit', icon: '🧰', desc: 'Strategies that score points', q: [
    { q: 'Two-part question: which part should you check BEFORE choosing Part A?', a: ['Part B’s quotes', 'Nothing', 'The title', 'The last question'], c: 0 },
    { q: 'You can rule out 2 of 4 answers. Your next move?', a: ['Cross them out with ✕', 'Pick randomly from all 4', 'Skip the test', 'Pick the longest one'], c: 0 },
    { q: 'Best way to find a word’s meaning?', a: ['Context Clue Sandwich', 'Guess from the first letter', 'Pick the longest word', 'Skip it'], c: 0 },
    { q: '“Select TWO.” You chose 1. You should…', a: ['choose one more', 'submit anyway', 'pick all 5', 'quit'], c: 0 },
    { q: 'First thing to read in an informational text?', a: ['Title & subheadings', 'The last paragraph', 'The answer choices', 'Nothing'], c: 0 },
    { q: 'Struggling to track lines? Use the…', a: ['Line Guide', 'Notepad', 'Back button', 'Flag'], c: 0 },
    { q: 'Theme questions — where to look first?', a: ['How the character changes', 'The title only', 'Character names', 'Paragraph 1 only'], c: 0 },
    { q: 'Highlight evidence BEFORE answering because…', a: ['it keeps you in the text', 'it looks cool', 'it’s required', 'it’s faster to guess'], c: 0 },
    { q: 'Answer choices have “always” or “never.” Usually…', a: ['be suspicious', 'choose them', 'ignore the question', 'they’re correct'], c: 0 },
    { q: 'A great summary includes…', a: ['beginning, middle & end', 'one detail', 'your opinion', 'quotes only'], c: 0 },
    { q: 'Not sure? On the Forward Exam you should…', a: ['eliminate, then make your best choice', 'leave it blank', 'pick C every time', 'skip the passage'], c: 0 },
    { q: 'Paired texts: track ideas with a…', a: ['Two-column chart', 'Timer', 'Dictionary', 'Calculator'], c: 0 }
  ]}
};
