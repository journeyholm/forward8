/* Forward Quest — Stage 3 lesson data (Quests 8–12: Writable poetry & prose sets)
   Items are reworded from the Writable Grade 8 Forward practice sets (Poetry, Prose). Texts are public domain.
   ANSWER-KEY CORRECTIONS (see README):
     • Poetry #3 (soldiers in stanza 1): Writable key says "Lonely and frightened"; the Part B evidence it keys
       ("Bent double," "marched asleep," "drunk with fatigue") supports "Weak and exhausted" → corrected.
     • Poetry #6 (stanza chart): "Introduces the speaker of the poem" was keyed to Stanza 2, but the speaker is
       already present in Stanza 1 ("we cursed"); the option is reworded to "Speaks directly to the reader."
     • Prose #3 (rowing reflection, ¶9): Writable key says "pity"; the exaggerated wording ("diabolical punishment,"
       "a crime against the back") and the oiler smiling "in full sympathy" show the intended effect is humor → corrected.
   bonus:true = teacher-made items that fill gaps. */
window.FQ = window.FQ || {};

Object.assign(FQ.strategies, {
  stanza:  { icon: '🧱', name: 'Stanza-by-Stanza', when: 'Poetry',
             steps: ['Read one stanza at a time.', 'Write a 3–5 word job for it in your Notepad (“sets the war scene,” “gas attack!”).', 'Notice where the poem SHIFTS: new time, new place, new speaker, or a new “you.”'] },
  imagery: { icon: '🎨', name: 'Picture the Imagery', when: 'Poetry & description',
             steps: ['Highlight words you can see, hear, or feel (“bent double,” “guttering, choking”).', 'Ask: what FEELING does this picture create?', 'That feeling is the mood, and it points to the theme.'] },
  compare: { icon: '⚖️', name: 'Compare the Poets', when: 'Two texts, two views',
             steps: ['What does each poet want the reader to THINK about war?', 'What does each poet want the reader to DO?', 'Find one quote from each poem that proves it.', 'Connect them with In contrast / Similarly / While…'] },
  character:{ icon: '🤝', name: 'Relationship Radar', when: 'Characters & theme',
             steps: ['List who helps whom, and how.', 'Notice what characters DON’T say (unspoken feelings).', 'Ask: how does the relationship move the plot? What lesson does it teach?'] }
});

const L8 = {
  id: 'L8', session: 0, num: 8, world: 3, ready: true, gameMode: 'cafe',
  title: 'Dulce et Decorum Est I', tagline: 'Situation, Description & Shifts',
  passages: ['dulce'], minutes: '15–20', color: '#ec4899', icon: '🪖',
  skills: ['Situation & Setting', 'Imagery & Description', 'Evidence (Select Three)', 'Shifts in Poetry'],
  strategyKeys: ['stanza', 'imagery', 'lock', 'traps'],
  mini: {
    title: 'Reading a Poem Like a Pro',
    slides: [
      { icon: '🧱', heading: 'Stanzas & Line Numbers',
        html: `<p>A <b>stanza</b> is a group of lines, like a paragraph in a poem. Test questions say things like “In stanza 3…” or “lines 5–8.”</p>
               <p>This poem has <b>4 stanzas</b>: two long ones, a tiny 2-line one, and a long ending. Use the line numbers in the margin to find your place fast.</p>
               <div class="tip">💡 Read one stanza, then use the <b>Notepad</b> to give it a job: “Stanza 1 = exhausted soldiers marching away from the front.”</div>` },
      { icon: '🎨', heading: 'Imagery & Simile',
        html: `<p><b>Imagery</b> = words that help you see, hear, or feel. <b>Simile</b> = a comparison using <i>like</i> or <i>as</i>.</p>
               <div class="example"><div class="ex-label">From the poem</div>“Bent double, <b>like old beggars under sacks</b>”<br><span class="ex-answer">Soldiers → beggars: broken, weak, worn out</span></div>
               <p>Ask: <b>What does this picture make me feel?</b> That feeling is the mood, and it points to the theme.</p>` },
      { icon: '🔀', heading: 'Spot the Shift',
        html: `<p>Poems often <b>shift</b>: a change in time, place, mood, or who is being spoken to.</p>
               <ul><li>Stanzas 1–2: “<b>we</b>” (the soldiers) during the march and the gas attack</li><li>Stanza 3: the speaker’s <b>dreams</b>, still haunted</li><li>Stanza 4: “If … <b>you</b> too could…” → “<b>My friend</b>” — the speaker turns to talk straight to the reader!</li></ul>
               <div class="tip">💡 Pronoun change = point-of-view shift. Watch for “you.”</div>` }
    ],
    check: {
      stem: '“The classroom felt like a sauna.” What kind of comparison is this?',
      options: [
        { t: 'a simile', correct: true, why: 'Yes. It compares two things using “like.”' },
        { t: 'a stanza', correct: false, why: 'A stanza is a group of lines in a poem.' },
        { t: 'a rhyme', correct: false, why: 'Nothing rhymes here.' }
      ]
    }
  },
  items: [
    { id: 'L8-1', type: 'single', standard: 'ELA.R.8.3', skill: 'Situation & Setting', dok: 2, strategy: 'stanza',
      stem: 'What do the <b>first four lines</b> of stanza 1 suggest about what the soldiers are doing right now?',
      options: [
        { t: 'They have learned to depend on each other to stay alive.', trap: 'C', why: 'Nothing in lines 1–4 talks about depending on each other.' },
        { t: 'They are discouraged because they did not reach the day’s goal.', trap: 'C', why: 'The poem never mentions a goal or failing to reach one.' },
        { t: 'They have been at war so long they barely remember life before it.', trap: 'B', why: 'That goes far beyond the text. Lines 1–4 say nothing about memories.' },
        { t: 'They are heading back to their camp, away from the fighting.', correct: true, why: '“On the haunting flares we turned our backs, / And towards our distant rest began to trudge.” They are leaving the front for rest.' }
      ],
      explain: 'The soldiers turn their backs on the flares (the battle) and trudge toward their “distant rest,” so they are retreating to camp.',
      lesson: 'Situation questions: find the action verbs. “Turned our backs” + “towards our distant rest began to trudge” = walking away from battle toward camp.' },

    { id: 'L8-2', type: 'single', standard: 'ELA.R.8.3', skill: 'Situation & Setting', dok: 2, strategy: 'stanza',
      stem: 'What does <b>stanza 3</b> show about the soldiers’ situation?',
      options: [
        { t: 'The soldiers cannot truly leave the battle behind.', correct: true, why: '“In all my dreams… He plunges at me.” The horror follows the speaker even in sleep.' },
        { t: 'The soldiers learn to take care of themselves in a crisis.', trap: 'C', why: 'Stanza 3 is about haunting dreams, not survival skills.' },
        { t: 'The soldiers are able to do whatever they need to do.', trap: 'D', why: 'Stanza 3 shows the speaker as “helpless,” which is the opposite.' },
        { t: 'The soldiers are so tired that their minds are affected.', trap: 'A', why: 'Exhaustion is the focus of stanza 1. Stanza 3 is about being haunted by what he saw.' }
      ],
      explain: 'The dying soldier appears “in all my dreams.” The memory of war never leaves the speaker.',
      lesson: 'Answer about the EXACT stanza named. Stanza 3 is only two lines: notice “all my dreams” and “helpless sight.”' },

    { id: 'L8-3', type: 'ebsr', standard: 'ELA.R.8.1', skill: 'Evidence (Select Three)', dok: 3, strategy: 'lock', evidenceLock: true,
      parts: [
        { stem: '<b>Part A:</b> Based on stanza 1, which words <b>best</b> describe the soldiers?',
          options: [
            { t: 'lonely and frightened', trap: 'C', why: 'They march together (“we”), and stanza 1 shows exhaustion more than fear.' },
            { t: 'weak and exhausted', correct: true, why: 'Bent double, marching asleep, drunk with fatigue: they are physically worn out.' },
            { t: 'angry and resentful', trap: 'A', why: '“We cursed” hints at frustration, but most of the stanza describes how tired and broken they are.' },
            { t: 'sad and regretful', trap: 'C', why: 'Stanza 1 doesn’t describe regret.' }
          ] },
        { stem: '<b>Part B:</b> Which <b>three</b> phrases from stanza 1 <b>best</b> support the answer to Part A? Select <b>three</b> options.', select: 3,
          options: [
            { t: '“Bent double”', correct: true, why: 'Bent over like old men: weak.' },
            { t: '“cursed through sludge”', trap: 'A', why: 'Shows a miserable setting and frustration. It doesn’t prove weakness or exhaustion as directly.' },
            { t: '“haunting flares”', trap: 'A', why: 'Describes the battlefield lights, not the soldiers.' },
            { t: '“turned our backs”', trap: 'A', why: 'An action (leaving), not a description of their condition.' },
            { t: '“marched asleep”', correct: true, why: 'So exhausted they sleep while walking.' },
            { t: '“drunk with fatigue”', correct: true, why: 'Fatigue = exhaustion; “drunk” shows how badly it affects them.' },
            { t: '“dropping softly behind”', trap: 'A', why: 'Describes the gas shells, not the soldiers.' }
          ] }
      ],
      explain: 'Part A: weak and exhausted. Part B: “Bent double,” “marched asleep,” and “drunk with fatigue” all show physical exhaustion.',
      lesson: 'Evidence Lock: every Part B phrase must describe the SOLDIERS and prove your Part A word. Phrases about the setting or the shells are Wrong Scope traps. On the real test, Part B can ask for more than one answer, so count them!' },

    { id: 'L8-4', type: 'single', standard: 'ELA.R.8.5', skill: 'Shifts in Poetry', dok: 2, strategy: 'stanza',
      stem: 'What <b>shift</b> happens in stanza 4?',
      options: [
        { t: 'The time jumps ahead to after the war to show how it affected the speaker.', trap: 'C', why: 'Stanza 4 doesn’t say the war is over. It stays with the dying soldier.' },
        { t: 'The speaker presents an opposing view and then argues against it.', trap: 'C', why: 'There’s no opposing view laid out and then rebutted inside stanza 4.' },
        { t: 'The point of view changes so the speaker talks directly to the reader.', correct: true, why: '“If… you too could pace… My friend, you would not tell…” The speaker turns to address “you.”' },
        { t: 'The scene changes from real events to events the speaker imagines.', trap: 'C', why: 'The wagon and the dying man really happened. What changes is WHO the speaker is talking to.' }
      ],
      explain: 'The pronouns change from “we” and “I” to “you” and “My friend.” The speaker now addresses the reader directly.',
      lesson: 'Shift = change. Track pronouns: “we/I” (stanzas 1–3) → “you / My friend” (stanza 4) is a point-of-view shift.' },

    { id: 'L8-5', type: 'multi', select: 2, bonus: true, standard: 'ELA.R.8.4', skill: 'Imagery & Description', dok: 2, strategy: 'imagery',
      stem: 'Which <b>two</b> lines use a <b>simile</b> to show how war has changed the soldiers? Select <b>two</b> options.',
      options: [
        { t: '“Bent double, like old beggars under sacks,”', correct: true, why: 'Simile (“like”): young soldiers look like broken old beggars.' },
        { t: '“Knock-kneed, coughing like hags, we cursed through sludge,”', correct: true, why: 'Simile (“like hags”): they cough like sick old women.' },
        { t: '“Men marched asleep. Many had lost their boots,”', trap: 'C', why: 'Strong imagery, but there’s no comparison with like or as.' },
        { t: '“Gas! GAS! Quick, boys!”', trap: 'C', why: 'Dialogue that builds tension. It isn’t a simile.' },
        { t: '“Fitting the clumsy helmets just in time,”', trap: 'C', why: 'Description of an action, not a comparison.' }
      ],
      explain: 'Both similes compare young soldiers to old, sick, poor people, showing how war has broken them.',
      lesson: 'Simile = comparison with LIKE or AS. Then ask what the comparison shows: young men turned into “old beggars” and “hags” = war destroys them.' },

    { id: 'L8-6', type: 'dropdown', bonus: true, standard: 'ELA.R.8.6', skill: 'Tone', dok: 3, strategy: 'imagery',
      stem: 'Choose the words that best complete the sentences about the speaker’s <b>tone</b>.',
      segments: [
        'In the last lines, the speaker calls the idea that dying for your country is sweet and right “the old Lie.” This shows a tone that is ',
        { options: ['bitter', 'cheerful', 'neutral'], correct: 0, why: ['Calling a famous saying a “Lie” after describing a horrible death is bitter and angry.', 'Nothing about these lines is cheerful.', 'He takes a strong side, so the tone isn’t neutral.'], traps: [null, 'D', 'D'] },
        '. The speaker says people tell this lie to “children ardent for some desperate glory,” which means children who are ',
        { options: ['eager', 'afraid', 'bored'], correct: 0, why: ['“Ardent” means passionate or eager. They want glory.', 'They aren’t afraid. They are eager for glory.', 'Ardent is the opposite of bored.'], traps: [null, 'D', 'D'] },
        '.'
      ],
      explain: 'Tone = the speaker’s attitude. “The old Lie” is bitter. “Ardent” means eager.',
      lesson: 'Tone words describe the AUTHOR or SPEAKER’S attitude (bitter, hopeful, mocking). Look for loaded words like “Lie.”' }
  ],
  game: [
    { q: 'A group of lines in a poem is a…', a: ['stanza', 'paragraph', 'chapter', 'verse-graph'], c: 0 },
    { q: 'A comparison using like or as is a…', a: ['simile', 'metaphor', 'stanza', 'rhyme'], c: 0 },
    { q: '“Bent double, like old beggars” shows soldiers are…', a: ['worn out', 'happy', 'rich', 'proud'], c: 0 },
    { q: '“Drunk with fatigue” means…', a: ['extremely tired', 'celebrating', 'angry', 'sick from food'], c: 0 },
    { q: 'Stanza 3 shows the speaker is…', a: ['haunted in his dreams', 'going home', 'winning', 'asleep peacefully'], c: 0 },
    { q: 'The shift in stanza 4: the speaker talks to…', a: ['the reader (“you”)', 'his mother', 'the enemy', 'the gas'], c: 0 },
    { q: '“Ardent” means…', a: ['eager', 'scared', 'lazy', 'quiet'], c: 0 },
    { q: 'What is the tone of the phrase “the old Lie”?', a: ['bitter', 'joyful', 'calm', 'silly'], c: 0 },
    { q: 'Imagery appeals to the…', a: ['senses', 'calendar', 'math', 'rules'], c: 0 },
    { q: '“Dulce et decorum est pro patria mori” means…', a: ['It is sweet and right to die for your country', 'War is over', 'Run away', 'Home sweet home'], c: 0 },
    { q: 'Pronouns changing from “we” to “you” is a…', a: ['point-of-view shift', 'rhyme scheme', 'simile', 'typo'], c: 0 },
    { q: 'Part B evidence must describe the…', a: ['same thing Part A asks about', 'setting only', 'title', 'author’s life'], c: 0 },
    { q: '“Guttering, choking, drowning” creates a mood of…', a: ['horror', 'peace', 'humor', 'boredom'], c: 0 },
    { q: 'Line numbers help you…', a: ['find evidence fast', 'count rhymes', 'grade the poem', 'skip lines'], c: 0 }
  ]
};

const L9 = {
  id: 'L9', session: 0, num: 9, world: 3, ready: true, gameMode: 'tower',
  title: 'Dulce et Decorum Est II', tagline: 'Stanza Function, Theme & Two Views of War',
  passages: ['dulce', 'pope'], minutes: '18–20', color: '#ec4899', icon: '📜',
  skills: ['Stanza Function', 'Theme', 'Central Idea', 'Challenging an Idea', 'Comparing Poems'],
  strategyKeys: ['stanza', 'compare', 'lock', 'traps'],
  mini: {
    title: 'Theme, Structure & Two Poets',
    slides: [
      { icon: '🧩', heading: 'What Does Each Stanza DO?',
        html: `<p>Structure questions ask about a stanza’s <b>job</b>, not just what it says:</p>
               <div class="frame">sets the scene · characterizes · propels the action · shifts the point of view · states the speaker’s view · builds tone</div>
               <p>Some jobs belong to <b>one</b> stanza, and some are done by <b>every</b> stanza (like building a horrified tone with awful details).</p>` },
      { icon: '💡', heading: 'Theme vs. Central Idea',
        html: `<p><b>Theme / central idea</b> = the message about life, stated as a full sentence.</p>
               <div class="example"><div class="ex-label">Not a theme</div>War. (just a topic)<br><div class="ex-label" style="margin-top:6px">Theme</div>People who glorify war are selling a false picture of glory.</div>
               <p>Watch for traps that <b>reverse</b> the poet’s view (🔄 Opposite) or add ideas the poem never says (🙈 Misread).</p>` },
      { icon: '⚖️', heading: 'Two Poets, Two Views',
        html: `<p>Owen wrote “Dulce et Decorum Est” as a <b>contrast</b> to poems like Jessie Pope’s “Who’s for the Game?”</p>
               <table class="mini-table"><tr><th>Pope</th><th>Owen</th></tr><tr><td>War is a <b>game</b>, “fun,” a “show”</td><td>War is mud, gas, and a horrible death</td></tr><tr><td>Wants young men to <b>join</b></td><td>Wants readers to <b>stop</b> spreading “the old Lie”</td></tr></table>
               <p>Connect your comparisons with <b>In contrast</b>, <b>Similarly</b>, <b>While</b>, <b>However</b>.</p>` }
    ],
    check: {
      stem: 'Which is a <b>theme</b> rather than a topic?',
      options: [
        { t: 'soldiers', correct: false, why: 'That’s a topic, a single word.' },
        { t: 'War is far more horrible than people who praise it admit.', correct: true, why: 'Yes. It’s a full-sentence message.' },
        { t: 'gas masks', correct: false, why: 'That’s a detail.' }
      ]
    }
  },
  items: [
    { id: 'L9-1', type: 'sort', standard: 'ELA.R.8.5', skill: 'Stanza Function', dok: 3, strategy: 'stanza', evidenceLock: true, passageHint: 'dulce',
      stem: 'Think about how the three longer stanzas (1, 2, and 4) of “Dulce et Decorum Est” work. Sort each function into the correct box. <b>One function applies to all three stanzas.</b> Each other function applies to only one stanza.',
      columns: ['Stanza 1', 'Stanza 2', 'Stanza 4', 'All three stanzas'],
      cards: [
        { t: 'Builds tone by telling horrific details', col: 3, trap: 'A', why: 'Every long stanza is full of horrific details: blood-shod feet, a man drowning in gas, a face “like a devil’s sick of sin.”' },
        { t: 'Speaks directly to the reader', col: 2, trap: 'A', why: 'Only stanza 4 addresses “you” and “My friend.”' },
        { t: 'Establishes the war scene', col: 0, trap: 'A', why: 'Stanza 1 sets the scene: sludge, flares, marching soldiers.' },
        { t: 'States the speaker’s view of war', col: 2, trap: 'A', why: 'Stanza 4 ends by calling glory in war “the old Lie.”' },
        { t: 'Propels the action of the poem', col: 1, trap: 'A', why: 'Stanza 2 is the sudden gas attack: “Gas! GAS! Quick, boys!”' },
        { t: 'Characterizes the soldiers as weary', col: 0, trap: 'A', why: 'Stanza 1: bent double, marching asleep, drunk with fatigue.' }
      ],
      explain: 'Stanza 1: scene + weary soldiers. Stanza 2: the action (gas attack). Stanza 4: speaks to the reader + states the view of war. All three: horrific details build the tone.',
      lesson: 'Give each stanza a job in your Notepad. Then match: Which stanza STARTS the scene? Which has the ACTION? Which turns to “you”? Which job do they ALL share?' },

    { id: 'L9-2', type: 'single', standard: 'ELA.R.8.2', skill: 'Theme', dok: 3, strategy: 'compare', passageHint: 'dulce',
      stem: 'How do stanzas 1, 2, and 4 work together to develop the <b>theme</b> of “Dulce et Decorum Est”?',
      options: [
        { t: 'By showing both everyday misery and an agonizing death, the poem suggests that enduring war is not wonderful or patriotic.', correct: true, why: 'Stanza 1 = daily misery, stanza 2 = agonizing death, stanza 4 = it is a “Lie” that this is sweet and right.' },
        { t: 'By showing how war affects individuals and groups, the poem suggests that not everyone is fit to fight.', trap: 'C', why: 'The poem never argues about who is fit to fight.' },
        { t: 'By focusing on a sudden event, the poem suggests there is no good way to prepare for your own death.', trap: 'A', why: 'Only stanza 2 focuses on the sudden attack. This misses how the stanzas work TOGETHER.' },
        { t: 'By describing negative things about being a soldier, the poem suggests war doesn’t solve conflicts between nations.', trap: 'C', why: 'The poem doesn’t discuss whether war solves conflicts between nations.' }
      ],
      explain: 'Misery (stanza 1) + horrible death (stanza 2) + “the old Lie” (stanza 4) = war is not glorious or sweet.',
      lesson: '“Work together” questions need an answer that includes ALL the stanzas named. If an answer fits only one stanza, it’s a 🔍 Wrong Scope trap.' },

    { id: 'L9-3', type: 'single', standard: 'ELA.R.8.2', skill: 'Central Idea', dok: 2, strategy: 'traps', passageHint: 'dulce',
      stem: 'Which statement <b>best</b> summarizes the central idea of “Dulce et Decorum Est”?',
      options: [
        { t: 'It is everyone’s patriotic duty to fight for their country, no matter how unpleasant.', trap: 'D', why: 'That’s Pope’s side. Owen calls this idea “the old Lie.”' },
        { t: 'People who praise war and urge young people to join are selling a false image of glory.', correct: true, why: 'He warns against telling “children ardent for some desperate glory” the old Lie.' },
        { t: 'Fighting in a war requires great sacrifice and bravery for the public good.', trap: 'D', why: 'This praises war, the opposite of Owen’s message.' },
        { t: 'Every other way of solving a conflict should be tried before young people are sent to war.', trap: 'C', why: 'Sounds reasonable, but the poem never discusses other ways to solve conflicts.' }
      ],
      explain: 'Owen’s message: the glory of war is a lie told to eager young people.',
      lesson: 'Central idea = the poet’s big message. Check the ENDING of the poem, where speakers often state their view directly (“The old Lie”).' },

    { id: 'L9-4', type: 'multi', select: 3, standard: 'ELA.R.8.8', skill: 'Challenging an Idea', dok: 3, strategy: 'traps', passageHint: 'dulce',
      stem: 'In what <b>three</b> ways does “Dulce et Decorum Est” challenge the idea that dying for your country is noble? Select <b>three</b> options.',
      options: [
        { t: 'It treats the result of a battle as less important than what soldiers go through.', correct: true, why: 'The poem never mentions who wins. It focuses entirely on the soldiers’ suffering.' },
        { t: 'It shows the pain soldiers feel when society does not appreciate them.', trap: 'C', why: 'The poem never says society doesn’t appreciate soldiers.' },
        { t: 'It shows soldiers as powerless.', correct: true, why: 'Lame, blind, fumbling, and “helpless,” they can’t control what happens to them.' },
        { t: 'It suggests men are forced to become soldiers against their will.', trap: 'C', why: 'The poem doesn’t say anyone was forced to join.' },
        { t: 'It suggests truly brave soldiers don’t care about sacrifice.', trap: 'C', why: 'This idea isn’t in the poem.' },
        { t: 'It establishes that the ancient Romans were the last true soldiers.', trap: 'C', why: 'The Latin phrase comes from Rome, but the poem never makes this claim.' },
        { t: 'It denies that soldiers can die with dignity.', correct: true, why: 'The gassed soldier dies “guttering, choking, drowning,” flung into a wagon. There’s no dignity.' }
      ],
      explain: 'The poem ignores who wins, shows powerless soldiers, and shows a death without dignity.',
      lesson: 'For each choice, point to a line that proves it. No line? It’s a 🙈 Misread trap, even if it sounds reasonable.' },

    { id: 'L9-5', type: 'hottext', bonus: true, standard: 'ELA.R.8.6', skill: 'Comparing Poems', dok: 2, strategy: 'compare', passageHint: 'pope',
      stem: 'Click the line from “Who’s for the Game?” that <b>best</b> shows Pope presenting war as a <b>sport</b>.',
      sentences: [
        { t: 'Who’s for the game, the biggest that’s played,', correct: true, why: 'Calling war “the game, the biggest that’s played” turns it into a sport.' },
        { t: 'Who’ll give his country a hand?', trap: 'A', why: 'This is about helping your country, not sport.' },
        { t: 'Who would much rather come back with a crutch', trap: 'A', why: 'This hints at injury, but it doesn’t make war a sport.' },
        { t: 'Your country is up to her neck in a fight,', trap: 'A', why: 'This shows the country needs help. It isn’t a sports comparison.' }
      ],
      explain: '“The game, the biggest that’s played” directly compares war to a sport.',
      lesson: 'Look for word choice that matches the idea: game, played, tackle, the show, seat in the stand. Pope fills the poem with sports words to make war sound exciting.' },

    { id: 'L9-6', type: 'dropdown', bonus: true, standard: 'ELA.R.8.9', skill: 'Comparing Poems', dok: 3, strategy: 'compare',
      stem: 'Complete the comparison of the two poems.',
      segments: [
        'Pope wants young men to feel that joining the war is ',
        { options: ['exciting and brave', 'horrible and deadly', 'confusing'], correct: 0, why: ['She calls it a “game” and “the fun,” and praises the man who goes in “unafraid.”', 'That’s Owen’s view.', 'Pope is very clear and confident.'], traps: [null, 'D', 'C'] },
        '. ',
        { options: ['In contrast,', 'Similarly,', 'For example,'], correct: 0, why: ['The next idea is the opposite, so a contrast transition fits.', '“Similarly” would mean the poets agree, but they don’t.', 'The next sentence isn’t an example of Pope’s view.'], traps: [null, 'D', 'A'] },
        ' Owen uses images of mud, gas, and a drowning soldier so readers will see war as ',
        { options: ['horrifying, not glorious', 'a fun adventure', 'a fair contest'], correct: 0, why: ['He shows soldiers drowning in gas and calls the glory of war “the old Lie.”', 'That’s Pope’s view.', 'Nothing in Owen’s poem shows war as fair.'], traps: [null, 'D', 'D'] },
        '.'
      ],
      explain: 'Pope glorifies war as a game. Owen shows its horror and calls that glory a lie. “In contrast” signals the difference.',
      lesson: 'Comparison writing uses transitions: In contrast / However / While (different) · Similarly / Likewise / Both (same).' }
  ],
  game: [
    { q: 'Stanza 2 of Dulce mainly…', a: ['propels the action (gas attack)', 'sets the scene', 'speaks to the reader', 'ends the poem'], c: 0 },
    { q: 'Stanza 4 speaks directly to…', a: ['the reader', 'the enemy', 'Pope', 'the gas'], c: 0 },
    { q: 'All three long stanzas build tone with…', a: ['horrific details', 'jokes', 'rhyming games', 'statistics'], c: 0 },
    { q: 'How does Owen present war in “Dulce et Decorum Est”?', a: ['horrible, not glorious', 'a fun game', 'a fair fight', 'boring'], c: 0 },
    { q: 'How does Pope present war in “Who’s for the Game?”', a: ['an exciting game', 'a horrible nightmare', 'pointless', 'a lie'], c: 0 },
    { q: 'Which transition shows a DIFFERENCE?', a: ['In contrast,', 'Similarly,', 'Likewise,', 'Also,'], c: 0 },
    { q: 'Which transition shows a SIMILARITY?', a: ['Similarly,', 'However,', 'Instead,', 'Although'], c: 0 },
    { q: '“The old Lie” is that dying for your country is…', a: ['sweet and right', 'impossible', 'rare', 'quick'], c: 0 },
    { q: 'A theme is written as a…', a: ['full sentence message', 'single word', 'question', 'title'], c: 0 },
    { q: 'An answer that agrees with POPE on an Owen question is which trap?', a: ['🔄 Opposite', '🔍 Wrong Scope', '📢 Too Extreme', 'Not a trap'], c: 0 },
    { q: 'Pope’s sports words include…', a: ['game, tackle, stand', 'gas, sludge, flares', 'lie, glory, mori', 'boots, wagon'], c: 0 },
    { q: '“Who would much rather come back with a crutch” shows Pope…', a: ['downplays injury', 'fears war', 'hates sports', 'is a soldier'], c: 0 },
    { q: 'Owen wrote Dulce as a ___ to poems like Pope’s.', a: ['contrast', 'copy', 'sequel', 'song'], c: 0 },
    { q: '“Work together” questions need answers that cover…', a: ['all the stanzas named', 'one stanza', 'the title only', 'the last line'], c: 0 }
  ]
};

const L10 = {
  id: 'L10', session: 0, num: 10, world: 3, ready: true, gameMode: 'chests',
  title: 'Two Poets, Two Views', tagline: 'Writing Studio: One-Paragraph Comparison',
  passages: ['dulce', 'pope'], minutes: '18–20', color: '#ec4899', icon: '✒️',
  skills: ['Comparison Topic Sentences', 'Choosing Evidence', 'Comparison Transitions', 'Short Write: Comparison'],
  strategyKeys: ['prompt', 'compare', 'imagery'],
  mini: {
    title: 'Writing a Comparison Paragraph',
    slides: [
      { icon: '🗺️', heading: 'Map It Before You Write',
        html: `<p>The Writable prompt asks for an essay. We’ll write it as a <b>Forward-style short write: one strong paragraph</b> in about 10–20 minutes.</p>
               <div class="frame"><b>1</b> Topic sentence naming BOTH poets + how they differ → <b>2</b> Pope’s view + a quote → <b>3</b> <i>In contrast,</i> Owen’s view + a quote → <b>4</b> effect on the reader → <b>5</b> concluding statement</div>` },
      { icon: '💬', heading: 'Weave In Quotes',
        html: `<p>Don’t drop a quote by itself. <b>Introduce it, quote it, explain it.</b></p>
               <div class="example"><div class="ex-label">Dropped</div>“Bent double, like old beggars under sacks.” This is from the poem.<br><div class="ex-label" style="margin-top:6px">Woven</div>Owen describes young soldiers as “bent double, like old beggars under sacks,” which shows how war has broken their bodies.</div>` },
      { icon: '🔗', heading: 'Transitions That Compare',
        html: `<table class="mini-table"><tr><th>Different</th><th>Same</th><th>Cause/Effect</th></tr><tr><td>In contrast · However · While · On the other hand</td><td>Similarly · Likewise · Both</td><td>As a result · Therefore · This shows</td></tr></table>
               <div class="tip">📏 Scored with DPI’s 3-point informative rubric: introduction, information & details, transitions & vocabulary, conclusion, and command of language.</div>` }
    ],
    check: {
      stem: 'Which sentence <b>weaves in</b> a quote correctly?',
      options: [
        { t: '“Gas! GAS! Quick, boys!” That is a quote.', correct: false, why: 'The quote is dropped in with no explanation.' },
        { t: 'Owen shows the panic of the attack when soldiers shout, “Gas! GAS! Quick, boys!”', correct: true, why: 'Yes. Introduce it, quote it, and explain what it shows.' },
        { t: 'Gas is bad.', correct: false, why: 'There’s no quote and no detail.' }
      ]
    }
  },
  items: [
    { id: 'L10-1', type: 'single', bonus: true, standard: 'ELA.W.8.2.b', skill: 'Comparison Topic Sentences', dok: 2, strategy: 'compare',
      stem: 'Which topic sentence <b>best</b> introduces a paragraph comparing how the two poets present war?',
      options: [
        { t: 'Both poems are about war.', trap: 'A', why: 'True, but it doesn’t say HOW they differ. That’s too vague for a topic sentence.' },
        { t: 'Jessie Pope presents war as an exciting game to recruit young men, while Wilfred Owen exposes its horror to show that its glory is a lie.', correct: true, why: 'It names both poets, both views, and the contrast.' },
        { t: 'Wilfred Owen is the best war poet who ever lived.', trap: 'B', why: 'Extreme opinion, and it ignores Pope.' },
        { t: '“Dulce et Decorum Est” has four stanzas.', trap: 'A', why: 'A fact, not a comparison.' }
      ],
      explain: 'A strong comparison topic sentence names both texts and previews the key difference.',
      lesson: 'Formula: [Poet A] presents ___ as ___, while [Poet B] presents it as ___.' },
    { id: 'L10-2', type: 'multi', select: 2, bonus: true, standard: 'ELA.R.8.1', skill: 'Choosing Evidence', dok: 2, strategy: 'compare',
      stem: 'Which <b>two</b> quotes would <b>best</b> support the claim that Pope makes war sound like fun? Select <b>two</b> options.',
      options: [
        { t: '“Who’s for the game, the biggest that’s played,”', correct: true, why: 'War as “the game.”' },
        { t: '“Than lie low and be out of the fun?”', correct: true, why: 'Staying home means missing “the fun.”' },
        { t: '“Your country is up to her neck in a fight,”', trap: 'A', why: 'This shows the country is in danger. It doesn’t make war sound fun.' },
        { t: '“Bent double, like old beggars under sacks,”', trap: 'A', why: 'That’s Owen’s poem, and it shows the opposite.' },
        { t: '“And who thinks he’d rather sit tight?”', trap: 'A', why: 'It pressures readers, but it doesn’t describe war as fun.' }
      ],
      explain: '“The game” and “the fun” directly present war as entertainment.',
      lesson: 'Evidence must match the EXACT claim (“fun”) and come from the RIGHT poem.' },
    { id: 'L10-3', type: 'write', mode: 'informative', standard: 'ELA.W.8.2.b', skill: 'Short Write: Comparison', dok: 3, strategy: 'prompt',
      stem: 'In “Dulce et Decorum Est” and “Who’s for the Game?” each poet presents a strong point of view about war.<br><br>Write <b>one</b> paragraph comparing how each poet develops a point of view and what effect each poem is meant to have on the reader. Be sure to introduce your topic, use textual evidence from both poems, use transitions to show how the poems are different, and include a concluding statement.',
      reqs: [
        { phrase: 'one paragraph', label: 'One paragraph', check: 'paragraph' },
        { phrase: 'comparing how each poet develops a point of view', label: 'Compare BOTH poets’ points of view', check: 'both' },
        { phrase: 'what effect each poem is meant to have on the reader', label: 'Explain the effect on the reader', check: 'effect' },
        { phrase: 'introduce your topic', label: 'Introduce the topic', check: 'claim' },
        { phrase: 'use textual evidence from both poems', label: 'Quotes from both poems', check: 'details' },
        { phrase: 'use transitions to show how the poems are different', label: 'Comparison transitions', check: 'transitions' },
        { phrase: 'include a concluding statement', label: 'Concluding statement', check: 'conclusion' }
      ],
      topicRx: '\\b(owen|pope|poet|poem)', topicTip: 'Start with a topic sentence that names both poets and how their views of war differ.',
      bothRx: ['owen|dulce', 'pope|who.s for the game'],
      keywords: ['game', 'glory', 'lie', 'gas', 'fun', 'soldiers', 'war', 'reader', 'imagery', 'beggars', 'drowning', 'fight'],
      outline: [
        { k: 'topic', label: 'Topic Sentence', help: 'Name BOTH poets and the big difference.', frames: ['___ presents war as ___, while ___ presents it as ___.', 'Although both poems are about war, ___.'] },
        { k: 'pope', label: 'Pope’s View + Quote', help: 'What does Pope want readers to think/do? Quote it.', quote: true, frames: ['Pope calls war “___,” which makes it sound ___.', 'For example, Pope asks, “___,” to make readers feel ___.'] },
        { k: 'owen', label: 'In contrast… Owen’s View + Quote', help: 'Switch with a contrast transition. Quote Owen.', quote: true, frames: ['In contrast, Owen describes ___ as “___,” which shows ___.', 'However, Owen shows the horror of war when ___.'] },
        { k: 'effect', label: 'Effect on the Reader', help: 'What does each poet want readers to feel or do?', frames: ['As a result, Pope wants readers to ___, while Owen wants them to ___.', 'This shows that ___.'] },
        { k: 'concl', label: 'Concluding Statement', help: 'Sum up the difference.', frames: ['Clearly, ___.', 'In the end, ___.'] }
      ],
      exemplar: [
        ['Wilfred Owen and Jessie Pope both write about young men going to war, but they develop opposite points of view and want their readers to react in opposite ways.', 'intro'],
        [' Pope presents war as an exciting sport, asking, “Who’s for the game, the biggest that’s played?” Her bouncy rhymes and challenges like “Who’ll grip and tackle the job unafraid?” are meant to make young readers feel that joining the fight is fun and brave.', 'reasons'],
        [' In contrast, Owen reveals the horror of war through graphic imagery: his soldiers are “bent double, like old beggars under sacks,” and a gassed man dies “guttering, choking, drowning.”', 'trans'],
        [' Owen even turns to the reader directly and calls the belief that dying for your country is sweet and right “the old Lie.”', 'reasons'],
        [' As a result, while Pope wants readers to rush to enlist, Owen wants them to stop telling “children ardent for some desperate glory” that war is glorious.', 'reasons'],
        [' Clearly, each poet uses word choice and imagery to shape how readers feel about war, but only Owen shows its true cost.', 'concl']
      ],
      explain: 'A 3-point comparison paragraph introduces both texts, uses evidence from each, connects them with transitions, explains the effect on readers, and concludes.',
      lesson: 'Name both poets, quote both poems, use In contrast / While / However, explain the effect on readers, and conclude.' }
  ],
  game: [
    { q: 'A comparison topic sentence names…', a: ['both texts', 'one text', 'no texts', 'the teacher'], c: 0 },
    { q: 'Which transition shows contrast?', a: ['In contrast,', 'For example,', 'In addition,', 'First,'], c: 0 },
    { q: 'Quote sandwich: introduce, quote, and…', a: ['explain', 'delete', 'repeat', 'skip'], c: 0 },
    { q: 'Pope wants young readers to…', a: ['join the war', 'avoid war', 'write poems', 'play football'], c: 0 },
    { q: 'Owen wants readers to stop…', a: ['telling the old Lie', 'reading poems', 'helping soldiers', 'playing games'], c: 0 },
    { q: 'Which words from Pope’s poem make war sound fun?', a: ['“out of the fun”', '“guttering, choking”', '“blood-shod”', '“bitter as the cud”'], c: 0 },
    { q: 'Which words from Owen’s poem show that war is horrible?', a: ['“guttering, choking, drowning”', '“the biggest that’s played”', '“a seat in the stand”', '“Go!”'], c: 0 },
    { q: 'How long is the Forward short write?', a: ['one paragraph', 'five paragraphs', 'a sentence', 'a page of notes'], c: 0 },
    { q: 'Which rubric row is about quotes and explanation?', a: ['Information & Details', 'Command of Language', 'Conclusion', 'Introduction'], c: 0 },
    { q: '“While Pope…, Owen…” shows…', a: ['contrast', 'sequence', 'example', 'cause'], c: 0 },
    { q: 'A dropped quote is…', a: ['a quote with no explanation', 'a misspelled quote', 'a short quote', 'a title'], c: 0 },
    { q: 'Effect on the reader means…', a: ['how the poem makes readers think/feel/act', 'the rhyme scheme', 'the poem’s length', 'the font'], c: 0 },
    { q: 'Which phrase best starts a concluding statement?', a: ['Clearly,', 'For instance,', 'Next,', 'Although,'], c: 0 },
    { q: 'Similarly signals…', a: ['a likeness', 'a difference', 'a cause', 'an ending'], c: 0 }
  ]
};

const L11 = {
  id: 'L11', session: 0, num: 11, world: 4, ready: true, gameMode: 'cafe',
  title: 'The Open Boat', tagline: 'Theme, Repetition, Humor, Suspense & Word Meaning',
  passages: ['boat'], minutes: '18–20', color: '#14b8a6', icon: '⛵',
  skills: ['Setting & Theme', 'Repetition', 'Author’s Effect', 'Suspense (Evidence)', 'Word Meaning (Two-Part)'],
  strategyKeys: ['character', 'chunk', 'sandwich', 'lock'],
  mini: {
    title: 'Setting, Suspense & the Author’s Craft',
    slides: [
      { icon: '🌊', heading: 'Setting Shapes Theme',
        html: `<p>Four men (a captain, an oiler, a cook, and a correspondent) are stuck in a tiny dinghy after a shipwreck.</p>
               <p>A harsh, remote <b>setting</b> creates <b>conflict</b> (survive the sea!) and forces characters to <b>cooperate</b>. That’s how setting builds theme: <i>people facing danger survive by depending on each other.</i></p>` },
      { icon: '🔁', heading: 'Repetition & Humor',
        html: `<p>When an author <b>repeats</b> a line, it matters. “No one said that it was so. No one mentioned it.” appears twice. The bond is so strong the men don’t NEED to say it.</p>
               <p>Authors also use <b>humor</b> in tense moments. Crane calls rowing “a diabolical punishment” and “a crime against the back.” That’s exaggeration for comedy, and the oiler smiles because he agrees!</p>` },
      { icon: '😬', heading: 'Suspense & Word Meaning',
        html: `<p><b>Suspense</b> = the reader worries about what will happen. Lines that show <b>doubt</b> build it: “they abandoned that life-saving station.”</p>
               <div class="example"><div class="ex-label">Context clue</div>“with an assurance of an <u>impending</u> rescue…” → nearby: “In an hour, perhaps, they would be ashore.”<br><span class="ex-answer">impending → about to happen soon</span></div>` }
    ],
    check: {
      stem: 'Which line builds <b>suspense</b>?',
      options: [
        { t: 'Everybody took a drink of water.', correct: false, why: 'An ordinary action with no worry.' },
        { t: '“I believe they abandoned that life-saving station there about a year ago.”', correct: true, why: 'Yes. Maybe no one is coming to save them!' },
        { t: 'The oiler steered.', correct: false, why: 'Just an action.' }
      ]
    }
  },
  items: [
    { id: 'L11-1', type: 'multi', select: 2, standard: 'ELA.R.8.2', skill: 'Setting & Theme', dok: 3, strategy: 'character',
      stem: 'Choose <b>two</b> ways the harsh conditions and remote location of the setting contribute to the <b>theme</b> of the passage. Select <b>two</b> options.',
      options: [
        { t: 'They help explain why the men must cooperate.', correct: true, why: 'Alone at sea, they survive only by working together (holding the overcoat sail, taking turns rowing).' },
        { t: 'They create conflict that moves the action and develops the characters.', correct: true, why: 'Man vs. sea drives the plot and shows who these men are.' },
        { t: 'They let the author explain the basic rules of navigating at sea.', trap: 'C', why: 'The passage isn’t a navigation lesson.' },
        { t: 'They symbolize the characters’ wish for freedom and adventure.', trap: 'D', why: 'The men want rescue and safety, not adventure.' },
        { t: 'They explain why some crew members struggle more than others.', trap: 'A', why: 'Some details show the oiler is extra tired, but that isn’t how the setting builds the theme.' },
        { t: 'They let the author focus on the environment instead of the characters.', trap: 'D', why: 'The passage focuses heavily on the characters’ bond.' }
      ],
      explain: 'The dangerous setting forces cooperation and creates the conflict that develops the characters.',
      lesson: 'Setting → conflict → how characters respond → theme. Ask: what does this setting FORCE the characters to do?' },

    { id: 'L11-2', type: 'single', standard: 'ELA.R.8.5', skill: 'Repetition', dok: 2, strategy: 'character',
      quote: ['“No one said that it was so. No one mentioned it.”'],
      stem: 'These sentences appear in paragraph 1 and again in paragraph 2. What is the most likely reason they are repeated?',
      options: [
        { t: 'They show that the crew acts hopeful but secretly doubts they will survive.', trap: 'C', why: 'The repeated lines refer to the brotherhood, not to hidden doubts.' },
        { t: 'They show the men feel the same way and share a bond so strong that some things don’t need to be said.', correct: true, why: 'Both times, the lines follow descriptions of the brotherhood. It’s felt, not spoken.' },
        { t: 'They show there is unspoken tension among the crew.', trap: 'D', why: 'The unspoken feeling is warm friendship, the opposite of tension.' },
        { t: 'They show the crew members don’t talk very much.', trap: 'A', why: 'True on the surface, but it misses WHY the author repeats the line.' }
      ],
      explain: 'Repetition emphasizes the unspoken brotherhood that “dwelt in the boat.”',
      lesson: 'Repetition = emphasis. Look at what comes right before each repeat (here: the brotherhood). That’s what the author wants you to notice.' },

    { id: 'L11-3', type: 'single', standard: 'ELA.R.8.6', skill: 'Author’s Effect', dok: 3, strategy: 'chunk',
      stem: 'In paragraph 9, the correspondent compares how he sees rowing with how others might see it. What is the <b>intended effect</b> of this reflection?',
      options: [
        { t: 'to make the reader feel sorry for the correspondent’s physical state', trap: 'A', why: 'He IS exhausted, but the wildly exaggerated wording (“diabolical punishment,” “a crime against the back”) is written to be funny, not pitiful.' },
        { t: 'to show the reader what the correspondent’s life was like before the shipwreck', trap: 'C', why: 'The paragraph is about rowing now, not his past life.' },
        { t: 'to add humor by showing the correspondent’s wit', correct: true, why: 'He jokes that only “a genius of mental aberrations” could think rowing is amusing, and the oiler smiles “in full sympathy.” It’s comic exaggeration.' },
        { t: 'to make the reader admire the correspondent more than the other characters', trap: 'C', why: 'The paragraph doesn’t rank him above the others. The oiler shares the joke.' }
      ],
      explain: 'Exaggerated language plus the oiler’s smile show the reflection is meant to be funny, a moment of wit in a desperate situation.',
      lesson: 'Effect questions: look at WORD CHOICE. Over-the-top phrases (“diabolical punishment,” “crime against the back”) signal humor. Check how other characters react: the oiler smiles.' },

    { id: 'L11-4', type: 'multi', select: 2, standard: 'ELA.R.8.1', skill: 'Suspense (Evidence)', dok: 2, strategy: 'lock',
      stem: 'Which <b>two</b> sentences add suspense by showing that some characters <b>doubt</b> they will be rescued? Select <b>two</b> options.',
      options: [
        { t: '“The cook and the correspondent were not now obliged to slave in order to hold high the oar.” (Paragraph 7)', trap: 'A', why: 'This is about the wind dying, not doubts about rescue.' },
        { t: '“Of the four in the dinghy none had slept any time worth mentioning for two days and two nights…” (Paragraph 8)', trap: 'A', why: 'Shows exhaustion, not doubt about rescue.' },
        { t: '“The hurt captain, lying against the water-jar in the bow, spoke always in a low voice and calmly…” (Paragraph 2)', trap: 'D', why: 'The captain is calm. That’s the opposite of showing doubt.' },
        { t: '“Captain, by the way, I believe they abandoned that life-saving station there about a year ago.” (Paragraph 5)', correct: true, why: 'If the station is abandoned, no one may come to save them.' },
        { t: '“We might try my overcoat on the end of an oar and give you two boys a chance to rest.” (Paragraph 3)', trap: 'A', why: 'A helpful idea, not a doubt.' },
        { t: '“None of those other boats could have got ashore to give word of the wreck,” said the oiler, in a low voice. (Paragraph 13)', correct: true, why: 'No one on shore knows about the wreck, so rescuers aren’t looking.' }
      ],
      explain: 'Both lines suggest nobody is coming: the station may be abandoned, and nobody reported the wreck.',
      lesson: 'Match the evidence to the exact claim: “doubt they will be RESCUED.” Tiredness and calm are true details, but they prove different points.' },

    { id: 'L11-5', type: 'ebsr', standard: 'ELA.R.8.4', skill: 'Word Meaning (Two-Part)', dok: 2, strategy: 'sandwich',
      parts: [
        { stem: '<b>Part A:</b> In paragraph 17, what does the phrase “impending rescue” mean?',
          options: [
            { t: 'a rescue involving many people', trap: 'C', why: 'Nothing about “impending” means many people.' },
            { t: 'a rescue that will happen soon', correct: true, why: 'Impending = about to happen.' },
            { t: 'a rescue organized according to rules', trap: 'C', why: 'There’s no clue about rules.' },
            { t: 'a rescue that happens against the odds', trap: 'C', why: 'Sounds dramatic, but the context shows timing, not odds.' }
          ] },
        { stem: '<b>Part B:</b> Which sentence from the passage provides the <b>best</b> clue to the meaning of “impending rescue”?',
          options: [
            { t: '“For these reasons, and for others, neither the oiler nor the correspondent was fond of rowing at this time.” (Paragraph 9)', trap: 'A', why: 'This is about rowing, not when rescue will come.' },
            { t: '“In an hour, perhaps, they would be ashore.” (Paragraph 16)', correct: true, why: '“In an hour” is a time clue that means soon, which is what impending means.' },
            { t: '“‘We’ll never be able to make the lighthouse now,’ said the captain.” (Paragraph 14)', trap: 'D', why: 'This sounds like rescue is NOT coming soon.' },
            { t: '“Their backbones had become thoroughly used to balancing in the boat…” (Paragraph 17)', trap: 'A', why: 'Describes balancing, not timing.' }
          ] }
      ],
      explain: 'Impending = happening soon. The clue: “In an hour, perhaps, they would be ashore.”',
      lesson: 'Context Clue Sandwich: look around the phrase for time words (in an hour, soon, at last). They reveal “impending.”' },

    { id: 'L11-6', type: 'dropdown', bonus: true, standard: 'ELA.R.8.4', skill: 'Word Meaning', dok: 2, strategy: 'sandwich',
      stem: 'Use context clues to complete the sentences.',
      segments: [
        'The ship was “foundering,” which means it was ',
        { options: ['sinking', 'sailing fast', 'being repaired'], correct: 0, why: ['The men escaped the wreck in a small dinghy, so their ship was going down.', 'They left it for a dinghy, so it wasn’t sailing well.', 'Nothing suggests repairs.'], traps: [null, 'D', 'C'] },
        '. Four of the cigars were “scatheless,” which means they were ',
        { options: ['unharmed', 'soaked', 'lit'], correct: 0, why: ['Four were soaked; the other four were “perfectly scatheless” = undamaged.', 'That describes the OTHER four cigars.', 'They hadn’t been lit yet.'], traps: [null, 'A', 'C'] },
        '.'
      ],
      explain: 'Foundering = sinking. Scatheless = unharmed (contrasted with “soaked”).',
      lesson: 'Contrast clues: “Four were soaked… four were perfectly scatheless.” The word means the opposite of soaked = undamaged.' }
  ],
  game: [
    { q: 'The four men are a captain, an oiler, a cook, and a…', a: ['correspondent', 'pirate', 'doctor', 'teacher'], c: 0 },
    { q: 'A “dinghy” is a…', a: ['small boat', 'lighthouse', 'storm', 'map'], c: 0 },
    { q: 'Repetition in writing shows…', a: ['emphasis', 'a mistake', 'the end', 'a new character'], c: 0 },
    { q: '“Impending” means…', a: ['about to happen', 'impossible', 'expensive', 'finished'], c: 0 },
    { q: '“Foundering” ship means…', a: ['sinking', 'racing', 'docking', 'painting'], c: 0 },
    { q: '“Scatheless” means…', a: ['unharmed', 'soaked', 'burned', 'lost'], c: 0 },
    { q: '“A crime against the back” is…', a: ['humorous exaggeration', 'a real crime', 'a medical fact', 'a simile'], c: 0 },
    { q: 'The setting forces the men to…', a: ['cooperate', 'argue', 'give up', 'split up'], c: 0 },
    { q: 'Which detail builds suspense?', a: ['The station was abandoned.', 'Everybody drank water.', 'The oiler steered.', 'They had cigars.'], c: 0 },
    { q: 'The men’s bond is described as a…', a: ['subtle brotherhood', 'rivalry', 'business deal', 'family feud'], c: 0 },
    { q: 'What does the captain suggest using as a sail?', a: ['his overcoat on an oar', 'a blanket', 'a flag', 'no sail'], c: 0 },
    { q: 'What is a theme of “The Open Boat”?', a: ['Working together helps people survive hardship', 'Boats are fun', 'Rowing is easy', 'Never go to sea'], c: 0 },
    { q: 'Which sentence is a clue to the meaning of “impending rescue”?', a: ['“In an hour, perhaps, they would be ashore.”', '“We’ll never make the lighthouse.”', '“Take her easy.”', '“A little more north.”'], c: 0 },
    { q: 'The oiler smiles “in full sympathy” because he…', a: ['agrees rowing is awful', 'is rescued', 'is asleep', 'disagrees'], c: 0 }
  ]
};

const L12 = {
  id: 'L12', session: 0, num: 12, world: 4, ready: true, gameMode: 'tower',
  title: 'The Open Boat: Short Write', tagline: 'Writing Studio: Relationships & Theme (One Paragraph)',
  passages: ['boat'], minutes: '18–20', color: '#14b8a6', icon: '🌊',
  skills: ['Theme Statements', 'Choosing Evidence', 'Short Write: Relationships & Theme'],
  strategyKeys: ['prompt', 'character', 'cer'],
  mini: {
    title: 'Writing About Characters & Theme',
    slides: [
      { icon: '🤝', heading: 'Describe the Relationship',
        html: `<p>Use precise words for HOW characters relate: <i>loyal, cooperative, devoted, trusting, protective, brotherly</i>.</p>
               <div class="example"><div class="ex-label">Vague</div>The men are nice to each other.<br><div class="ex-label" style="margin-top:6px">Precise</div>The men share a loyal, unspoken brotherhood, taking turns at the oars so no one rows alone.</div>` },
      { icon: '🧭', heading: 'Connect to Plot AND Theme',
        html: `<p>The prompt has two jobs:</p>
               <ul><li><b>Plot:</b> How does the relationship move the story? (They build a sail, trade off rowing, and steer toward shore together.)</li><li><b>Theme:</b> What lesson does it teach? (People survive hardship by depending on each other.)</li></ul>
               <div class="tip">💡 Use “This shows that…” to connect evidence to theme.</div>` },
      { icon: '✍️', heading: 'One Strong Paragraph',
        html: `<p>The Writable prompt asks for an essay. We’ll practice the <b>Forward short-write format</b>: one paragraph.</p>
               <div class="frame">Topic sentence (relationship + why it matters) → evidence about the bond → how it moves the plot → how it builds the theme → concluding statement</div>` }
    ],
    check: {
      stem: 'Which word describes the men’s relationship most <b>precisely</b>?',
      options: [
        { t: 'nice', correct: false, why: 'Too vague.' },
        { t: 'loyal', correct: true, why: 'Specific, and it fits their devotion to each other and the captain.' },
        { t: 'okay', correct: false, why: 'Vague and informal.' }
      ]
    }
  },
  items: [
    { id: 'L12-1', type: 'single', bonus: true, standard: 'ELA.R.8.2', skill: 'Theme Statements', dok: 3, strategy: 'character',
      stem: 'Which statement <b>best</b> expresses a theme developed through the men’s relationship?',
      options: [
        { t: 'People facing danger can survive by trusting and depending on one another.', correct: true, why: 'Their teamwork (sail, steering, sharing the oars) and their bond keep them going.' },
        { t: 'The sea is always more powerful than people.', trap: 'B', why: '“Always” is extreme, and it ignores the relationship.' },
        { t: 'Shipwrecks happen because sailors are careless.', trap: 'C', why: 'The passage never blames the sailors.' },
        { t: 'It is better to face hard times alone.', trap: 'D', why: 'The opposite of the story’s message.' }
      ],
      explain: 'The brotherhood and cooperation in the boat develop the theme that people survive hardship together.',
      lesson: 'Theme from relationships: How do characters treat each other? What happens because of it? Turn that into a life lesson.' },
    { id: 'L12-2', type: 'multi', select: 2, bonus: true, standard: 'ELA.R.8.1', skill: 'Choosing Evidence', dok: 2, strategy: 'character',
      stem: 'Which <b>two</b> details <b>best</b> show the men’s bond? Select <b>two</b> options.',
      options: [
        { t: '“It would be difficult to describe the subtle brotherhood of men that was here established on the seas.”', correct: true, why: 'Directly names the brotherhood.' },
        { t: '“So the cook and the correspondent held the mast and spread wide the overcoat.”', correct: true, why: 'They work together on the captain’s idea.' },
        { t: '“Shipwrecks are apropos of nothing.”', trap: 'A', why: 'A comment about shipwrecks, not the bond.' },
        { t: '“Slowly the land arose from the sea.”', trap: 'A', why: 'This describes the setting (land coming into view), not how the men treat each other.' },
        { t: '“The wind slowly died away.”', trap: 'A', why: 'This describes the weather, not the men working together or caring for each other.' }
      ],
      explain: 'The narrator names the brotherhood, and the men act on it by cooperating.',
      lesson: 'Strong evidence for a relationship = what characters SAY or DO for each other, or what the narrator says about their bond.' },
    { id: 'L12-3', type: 'write', mode: 'informative', standard: 'ELA.W.8.2.b', skill: 'Short Write: Relationships & Theme', dok: 3, strategy: 'prompt',
      stem: 'Write <b>one</b> paragraph describing the relationship among the four men in “The Open Boat” by Stephen Crane and explaining how this relationship is central to the theme and plot of the passage. Be sure to introduce your topic, include evidence from the text to support your response, and include a concluding statement.',
      reqs: [
        { phrase: 'one paragraph', label: 'One paragraph', check: 'paragraph' },
        { phrase: 'describing the relationship among the four men', label: 'Describe the relationship', check: 'claim' },
        { phrase: 'how this relationship is central to the theme and plot', label: 'Connect to theme AND plot', check: 'because' },
        { phrase: 'introduce your topic', label: 'Introduce the topic', check: 'claim' },
        { phrase: 'include evidence from the text', label: 'Evidence from the text', check: 'details' },
        { phrase: 'include a concluding statement', label: 'Concluding statement', check: 'conclusion' }
      ],
      topicRx: '\\b(men|crew|relationship|brotherhood|bond|friend)', topicTip: 'Start with a topic sentence that describes the men’s relationship and says why it matters.',
      keywords: ['brotherhood', 'captain', 'oiler', 'cook', 'correspondent', 'overcoat', 'oars', 'rowing', 'cigars', 'shore', 'theme', 'plot', 'survive', 'together'],
      outline: [
        { k: 'topic', label: 'Topic Sentence', help: 'Describe the relationship + why it matters.', frames: ['In “The Open Boat,” the four men share a ___ bond that is central to ___.', 'The captain, oiler, cook, and correspondent form a ___, and this relationship ___.'] },
        { k: 'evidence', label: 'Evidence of the Bond', help: 'Quote what the narrator says or what the men do.', quote: true, frames: ['The narrator explains that “___.”', 'For example, ___.'] },
        { k: 'plot', label: 'How It Moves the Plot', help: 'What happens BECAUSE they work together?', frames: ['Because they cooperate, ___.', 'This teamwork moves the plot forward when ___.'] },
        { k: 'theme', label: 'How It Builds the Theme', help: 'What lesson does it teach?', frames: ['This shows that people facing hardship ___.', 'Their relationship develops the theme that ___.'] },
        { k: 'concl', label: 'Concluding Statement', help: 'Wrap it up.', frames: ['Ultimately, ___.', 'In the end, ___.'] }
      ],
      exemplar: [
        ['In “The Open Boat,” the captain, the oiler, the cook, and the correspondent form a deep, loyal brotherhood, and this bond is central to both the plot and the theme of the passage.', 'intro'],
        [' The narrator explains that a “subtle brotherhood of men” was established on the seas and that “each man felt it warm him,” even though “No one mentioned it.”', 'reasons'],
        [' This unspoken loyalty drives the plot. When the injured captain suggests using his overcoat as a sail, the cook and the correspondent hold the mast while the oiler steers, and later the oiler and the correspondent trade turns at the oars.', 'reasons'],
        [' Because they cooperate, the little boat keeps moving toward shore.', 'trans'],
        [' In addition, the men share humor and hope, as when they puff on dry cigars and judge “well and ill of all men.” This shows that people facing a harsh, uncaring sea survive by depending on one another.', 'reasons'],
        [' Ultimately, the four men’s friendship is what keeps them rowing, hoping, and alive.', 'concl']
      ],
      explain: 'A 3-point paragraph describes the relationship precisely, supports it with evidence, connects it to plot and theme, and concludes.',
      lesson: 'Describe the bond, prove it with quotes, show what it causes in the plot, name the theme, and conclude.' }
  ],
  game: [
    { q: 'Which word describes the men’s relationship most precisely?', a: ['loyal', 'nice', 'okay', 'fine'], c: 0 },
    { q: 'The prompt asks how the relationship affects theme AND…', a: ['plot', 'rhyme', 'title', 'font'], c: 0 },
    { q: 'What is a theme of “The Open Boat”?', a: ['People survive hardship together', 'Sailing is relaxing', 'Never trust captains', 'Cigars are bad'], c: 0 },
    { q: 'Which detail shows teamwork?', a: ['holding the overcoat sail', 'the wind died', 'land arose', 'the lighthouse'], c: 0 },
    { q: 'Connect evidence to theme with…', a: ['This shows that…', 'The end.', 'Hi!', 'Once upon a time'], c: 0 },
    { q: '“No one mentioned it” shows the bond is…', a: ['unspoken', 'fake', 'loud', 'new'], c: 0 },
    { q: 'The narrator calls their bond a…', a: ['subtle brotherhood', 'secret club', 'contract', 'team sport'], c: 0 },
    { q: 'Forward short write = how many paragraphs?', a: ['one', 'three', 'five', 'zero'], c: 0 },
    { q: 'The captain is injured but…', a: ['calm and respected', 'angry', 'asleep', 'missing'], c: 0 },
    { q: 'Which phrase best starts a concluding statement?', a: ['Ultimately,', 'For example,', 'First,', 'Meanwhile,'], c: 0 },
    { q: 'In the rubric, “provides closure” describes the…', a: ['conclusion', 'introduction', 'evidence', 'title'], c: 0 },
    { q: 'The PLOT of a story is…', a: ['what happens in the story', 'the message', 'the setting only', 'the author'], c: 0 },
    { q: 'The THEME of a story is…', a: ['the life lesson', 'the events', 'the characters’ names', 'the length'], c: 0 },
    { q: 'Who steers while others hold the sail?', a: ['the oiler', 'the cook', 'the captain', 'nobody'], c: 0 }
  ]
};

[L8, L9, L10, L11, L12].forEach(Lx => {
  const i = FQ.lessons.findIndex(l => l.id === Lx.id);
  if (i >= 0) FQ.lessons[i] = Lx; else FQ.lessons.push(Lx);
});
FQ.worlds.find(w => w.num === 3).sub = 'Writable Poetry Set: Dulce et Decorum Est & Who’s for the Game? (practice-set format)';
FQ.worlds.find(w => w.num === 4).sub = 'Writable Prose Set: The Open Boat by Stephen Crane (practice-set format)';
