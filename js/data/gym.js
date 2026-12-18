/* Forward Quest — Bellringer data: Grammar Gym skills, Test Talk glossary, session map.
   Skills follow Wisconsin's 2020 Grade 8 Language standards (L.8.1–L.8.3, L.8.5, L.8.6) plus the writing-craft
   skills the short-write rubric scores (W.8.2, W.8.3). Each Gym question: q (may hold <i>/<b>), a[4], c (index), why. */
window.FQ = window.FQ || {};

FQ.gymSkills = {
  /* ---------- Grammar & usage (L.8.5 / L.8.1) ---------- */
  G1: { name: 'Active vs. Passive Voice', std: 'ELA.L.8.5.a', icon: '🔁', tip: 'Active: the subject DOES the action. Passive: the subject RECEIVES it (was/were + -ed, often “by…”). Add “by zombies” after the verb: if it still works, it’s passive.', q: [
    { q: 'Which sentence is in the <b>active</b> voice?', a: ['The coach praised the team.', 'The team was praised by the coach.', 'The team was praised.', 'Praise was given to the team.'], c: 0, why: 'The subject (coach) does the action (praised).' },
    { q: 'Which sentence is in the <b>passive</b> voice?', a: ['The bridge was repaired by the city crew.', 'The city crew repaired the bridge.', 'The crew will repair the bridge.', 'The crew is repairing the bridge.'], c: 0, why: 'The subject (bridge) receives the action: “was repaired by…”.' },
    { q: '“The poem was written by Wilfred Owen.” Rewrite it in active voice.', a: ['Wilfred Owen wrote the poem.', 'The poem, by Wilfred Owen, was written.', 'Written by Wilfred Owen was the poem.', 'The poem had been written.'], c: 0, why: 'The doer (Owen) moves to the subject spot.' },
    { q: 'In “Thousands of ships were guided by lighthouses,” who does the action?', a: ['lighthouses', 'ships', 'thousands', 'nobody'], c: 0, why: 'In passive voice the doer comes after “by.”' }
  ] },
  G2: { name: 'Choosing Voice for Effect', std: 'ELA.L.8.1', icon: '🎯', tip: 'Use active voice to put the spotlight on WHO acted. Use passive voice when the action or result matters more, or when the doer is unknown.', q: [
    { q: 'A news report doesn’t know who broke the school window. Which sentence fits best?', a: ['The window was broken last night.', 'Someone broke the window, we think.', 'Nobody broke the window.', 'The window broke itself.'], c: 0, why: 'Passive voice works when the doer is unknown.' },
    { q: 'A speech wants to give credit to the students. Which sentence fits best?', a: ['Our students raised $2,000 for the shelter.', '$2,000 was raised for the shelter.', 'Money was raised.', 'The shelter was given money.'], c: 0, why: 'Active voice puts the spotlight on the students.' },
    { q: 'Why might a science report say “The water was heated to 100°C”?', a: ['The action matters more than who did it.', 'Passive voice is always wrong.', 'To hide a mistake.', 'Active voice is not allowed in science.'], c: 0, why: 'Passive voice stresses the action or result.' },
    { q: 'Which sentence puts the focus on the <b>actor</b>?', a: ['Emma built an amphibious go-kart.', 'An amphibious go-kart was built.', 'The go-kart was built by someone.', 'A go-kart was finished.'], c: 0, why: 'Active voice names the actor first.' }
  ] },
  G3: { name: 'Verb Moods', std: 'ELA.L.8.5.b', icon: '🎭', tip: 'Indicative = states a fact. Imperative = gives a command. Interrogative = asks a question. Conditional = what would happen if. Subjunctive = wishes and things that aren’t true.', q: [
    { q: '“Close the door quietly.” Which mood?', a: ['imperative', 'indicative', 'interrogative', 'subjunctive'], c: 0, why: 'A command = imperative.' },
    { q: '“The bus leaves at 3:15.” Which mood?', a: ['indicative', 'imperative', 'conditional', 'subjunctive'], c: 0, why: 'A statement of fact = indicative.' },
    { q: '“Did the team win the match?” Which mood?', a: ['interrogative', 'indicative', 'imperative', 'conditional'], c: 0, why: 'A question = interrogative.' },
    { q: 'Which sentence is in the <b>imperative</b> mood?', a: ['Underline the best evidence.', 'She underlined the evidence.', 'Did she underline it?', 'If I underlined it, I would pass.'], c: 0, why: 'It gives a command.' }
  ] },
  G4: { name: 'Conditional Mood', std: 'ELA.L.8.5.b', icon: '🔀', tip: 'The conditional mood shows what WOULD, COULD, or MIGHT happen under a condition (usually with “if”).', q: [
    { q: 'Which sentence is in the <b>conditional</b> mood?', a: ['If it snowed, we would stay inside.', 'It snowed yesterday.', 'Stay inside!', 'Is it snowing?'], c: 0, why: '“Would” + a condition = conditional.' },
    { q: 'Choose the verb: “If the lens broke, the ship ___ hit the reef.”', a: ['might', 'did', 'has', 'is'], c: 0, why: '“Might” shows a possible result under a condition.' },
    { q: 'Which word signals the conditional mood?', a: ['could', 'was', 'please', 'did'], c: 0, why: 'Would, could, might, and should signal conditional.' },
    { q: '“If we left now, we could catch the bus.” What does the sentence express?', a: ['a possible result of a condition', 'a command', 'a fact that already happened', 'a question'], c: 0, why: 'It describes what could happen.' }
  ] },
  G5: { name: 'Subjunctive Mood', std: 'ELA.L.8.5.b', icon: '✨', tip: 'The subjunctive shows a wish, something not true, or a demand. Use “were” for all subjects: “If I were…”, “I wish she were…”. Demands use the base verb: “I suggest that he be on time.”', q: [
    { q: 'Choose the verb: “If I ___ the captain, I would turn back.”', a: ['were', 'was', 'am', 'is'], c: 0, why: 'Something not true → subjunctive “were.”' },
    { q: 'Which sentence uses the subjunctive mood correctly?', a: ['I wish my brother were here.', 'I wish my brother was here.', 'I wish my brother is here.', 'I wish my brother be here.'], c: 0, why: 'Wishes take “were.”' },
    { q: 'Choose the verb: “The coach insists that every player ___ on time.”', a: ['be', 'is', 'was', 'are'], c: 0, why: 'A demand (“insists that”) uses the base verb “be.”' },
    { q: 'Which sentence is in the subjunctive mood?', a: ['If she were taller, she could reach it.', 'She is tall.', 'Reach the shelf.', 'Can she reach it?'], c: 0, why: '“Were” for a situation that isn’t true.' }
  ] },
  G6: { name: 'Shifts in Voice', std: 'ELA.L.8.5.c', icon: '🚧', tip: 'Don’t switch from active to passive in the middle of a sentence for no reason. Keep the same doer as the subject.', q: [
    { q: 'Which sentence has an <b>inappropriate shift</b> in voice?', a: ['Maya wrote the essay, and it was edited by her.', 'Maya wrote the essay and edited it.', 'Maya wrote and edited the essay.', 'Maya edited the essay she wrote.'], c: 0, why: 'It jumps from active (wrote) to passive (was edited by her).' },
    { q: 'Fix the shift: “We cleaned the beach, and the trash was sorted by us.”', a: ['We cleaned the beach and sorted the trash.', 'The beach was cleaned, and we sorted the trash.', 'We cleaned the beach, and the trash was sorted.', 'Trash was sorted by us after cleaning.'], c: 0, why: 'Both verbs active, same subject.' },
    { q: 'Which sentence keeps the voice consistent?', a: ['The keeper trimmed the wick and polished the lens.', 'The keeper trimmed the wick, and the lens was polished by him.', 'The wick was trimmed, and the keeper polished the lens.', 'The lens was polished, and he trimmed the wick.'], c: 0, why: 'Both verbs are active with one subject.' },
    { q: '“I opened the box, and a letter was found by me.” What’s wrong?', a: ['It shifts from active to passive voice.', 'It shifts from past to future tense.', 'It needs a question mark.', 'Nothing is wrong.'], c: 0, why: '“was found by me” is passive.' }
  ] },
  G7: { name: 'Shifts in Mood', std: 'ELA.L.8.5.c', icon: '🔄', tip: 'Keep one mood per sentence. Two commands stay commands: “Read the passage, and then answer.”', q: [
    { q: 'Which sentence avoids a shift in mood?', a: ['Read the passage, and then answer the question.', 'Read the passage, and then you should answer.', 'You should read, and answer the question!', 'Read the passage, and you will answer.'], c: 0, why: 'Both parts are commands.' },
    { q: 'Fix the shift: “If I were the coach and I am in charge, I would change the plan.”', a: ['If I were the coach and were in charge, I would change the plan.', 'If I was the coach and I am in charge…', 'If I am the coach and were in charge…', 'If I be the coach and am in charge…'], c: 0, why: 'Keep the subjunctive “were” for both.' },
    { q: 'Which sentence has an <b>inappropriate shift</b> in mood?', a: ['Bring your notebook, and you should also bring a pencil.', 'Bring your notebook and a pencil.', 'Bring your notebook, and bring a pencil.', 'Please bring a notebook and a pencil.'], c: 0, why: 'It switches from a command to a suggestion.' },
    { q: '“Turn left at the corner, and then you will walk two blocks.” Best revision?', a: ['Turn left at the corner, and then walk two blocks.', 'You turn left, and walk two blocks!', 'Turn left, and you walked two blocks.', 'If you turn left, walk.'], c: 0, why: 'Two commands, one mood.' }
  ] },
  G8: { name: 'Shifts in Verb Tense', std: 'ELA.L.8.5.c', icon: '⏳', tip: 'Stay in one time frame. If the story is in the past, keep the verbs in the past unless the time really changes.', q: [
    { q: 'Find the tense shift: “Yesterday we hiked to the lake and <u>see</u> a heron.”', a: ['see → saw', 'hiked → hike', 'Yesterday → Today', 'There is no shift.'], c: 0, why: '“Yesterday” = past, so “saw.”' },
    { q: 'Choose the verb: “I wished I ___ brought my gloves.”', a: ['had', 'have', 'has', 'will have'], c: 0, why: 'Past wish about an earlier past action → “had.”' },
    { q: 'Which sentence keeps the tense consistent?', a: ['The steamer passed the reef and blew its whistle.', 'The steamer passed the reef and blows its whistle.', 'The steamer passes the reef and blew its whistle.', 'The steamer will pass the reef and blew its whistle.'], c: 0, why: 'Both verbs are past tense.' },
    { q: '“Nell turns the lens all night, and at dawn she smiled.” Fix it:', a: ['smiled → smiles', 'turns → turning', 'at dawn → at night', 'No change needed.'], c: 0, why: 'The sentence starts in the present, so keep “smiles.”' }
  ] },
  G9: { name: 'Modal Verbs (must, will, would, should)', std: 'ELA.L.8.5.b', icon: '📏', tip: '“Must” = a rule or requirement. “Will” = a prediction. “Would” = a condition. “Should” = advice. Pick the one that matches the meaning.', q: [
    { q: 'A park rule: “All visitors ___ stay on the trail.”', a: ['must', 'would', 'will', 'should'], c: 0, why: 'A rule is a requirement, so “must.” (“Should” is only advice, and the rule is not optional.)' },
    { q: 'Which word shows <b>advice</b>, not a rule?', a: ['should', 'must', 'will', 'would'], c: 0, why: '“Should” gives advice. “Must” is a rule, “will” is a prediction, and “would” depends on a condition.' },
    { q: 'Choose the verb: “The forecast says it ___ rain tomorrow.”', a: ['will', 'must', 'would have', 'should have'], c: 0, why: 'A forecast is a prediction, so “will.”' },
    { q: '“Students must wear goggles in the lab.” What does “must” show?', a: ['a requirement', 'a wish', 'a question', 'a guess'], c: 0, why: '“Must” = required.' }
  ] },
  /* ---------- Punctuation, capitalization & spelling (L.8.6) ---------- */
  C1: { name: 'Commas for Pauses & Extra Info', std: 'ELA.L.8.6.a', icon: '🔸', tip: 'Commas mark a small pause: after an introductory clause, around extra information, and between items in a list.', q: [
    { q: 'Which sentence uses commas correctly?', a: ['Although it rained, the game went on.', 'Although, it rained the game went on.', 'Although it rained the game, went on.', 'Although it, rained the game went on.'], c: 0, why: 'A comma follows the introductory clause.' },
    { q: 'Which sentence sets off extra information correctly?', a: ['My aunt, who lives in Madison, is a nurse.', 'My aunt who lives, in Madison is a nurse.', 'My aunt, who lives in Madison is a nurse.', 'My aunt who lives in Madison, is a nurse.'], c: 0, why: 'Commas go on BOTH sides of the extra information.' },
    { q: 'Which list is punctuated correctly?', a: ['We packed water, snacks, and a map.', 'We packed water snacks, and a map.', 'We packed, water, snacks and a map.', 'We packed water, snacks and, a map.'], c: 0, why: 'Commas separate items in a list.' },
    { q: 'Where does the comma belong? “When the bell rang the students cheered.”', a: ['after “rang”', 'after “When”', 'after “students”', 'No comma is needed.'], c: 0, why: 'After the introductory clause “When the bell rang.”' }
  ] },
  C2: { name: 'Dashes for Breaks', std: 'ELA.L.8.6.a', icon: '➖', tip: 'A dash (—) shows a sudden break, an interruption, or strong emphasis. It’s stronger than a comma.', q: [
    { q: 'Which sentence uses a dash correctly?', a: ['I opened the door—and froze.', 'I opened—the door and froze.', 'I—opened the door and froze.', 'I opened the door and—froze—.'], c: 0, why: 'The dash marks the sudden break before “and froze.”' },
    { q: 'What does the dash show? “We needed one thing—courage.”', a: ['emphasis on what follows', 'a list of items', 'a question', 'words left out'], c: 0, why: 'The dash spotlights “courage.”' },
    { q: 'Which mark best shows an interruption in dialogue? “I think we should—” “Wait!”', a: ['a dash', 'a period', 'a colon', 'a semicolon'], c: 0, why: 'A dash shows speech that is cut off.' },
    { q: 'Which is stronger: a comma or a dash?', a: ['a dash', 'a comma', 'They are the same.', 'Neither shows a break.'], c: 0, why: 'A dash is a sharper break than a comma.' }
  ] },
  C3: { name: 'Ellipses for Pauses', std: 'ELA.L.8.6.a', icon: '💭', tip: 'An ellipsis (…) can show a pause, hesitation, or a voice trailing off.', q: [
    { q: 'Which sentence uses an ellipsis to show hesitation?', a: ['“Well… I’m not sure.”', '“Well! I’m not sure.”', '“Well; I’m not sure.”', '“Well: I’m not sure.”'], c: 0, why: 'The ellipsis shows the speaker pausing.' },
    { q: 'What does the ellipsis show? “Maybe it was just the wind…”', a: ['a voice trailing off', 'a list', 'a command', 'a citation'], c: 0, why: 'Her voice fades away.' },
    { q: 'Which mark shows a voice trailing off?', a: ['…', '—', ';', ':'], c: 0, why: 'An ellipsis = trailing off; a dash = sudden stop.' },
    { q: '“I was going to tell you… but I forgot.” Why the ellipsis?', a: ['to show a pause', 'to show words were deleted from a quote', 'to start a list', 'to end a question'], c: 0, why: 'In dialogue, it shows a pause.' }
  ] },
  C4: { name: 'Ellipses for Omissions', std: 'ELA.L.8.6.b', icon: '✂️', tip: 'When you shorten a quotation, put “…” where words were removed. The meaning must stay the same.', q: [
    { q: 'Original: “The new bill, which took ten years to design, is hard to copy.” Which shortened quote is correct?', a: ['“The new bill … is hard to copy.”', '“The new bill is hard to copy.”', '“The new bill … took ten years.”', '“The new bill, is hard to copy.”'], c: 0, why: 'The ellipsis marks the cut, and the meaning stays the same.' },
    { q: 'Why does a writer use an ellipsis inside a quotation?', a: ['to show that words were left out', 'to show excitement', 'to end the quote early with no reason', 'to add their own words'], c: 0, why: 'It signals an omission.' },
    { q: 'Original: “Chatbots can write quickly, but they cannot tell reliable facts from false ones.” Which shortened quote CHANGES the meaning?', a: ['“Chatbots can … tell reliable facts from false ones.”', '“Chatbots can write quickly …”', '“Chatbots … cannot tell reliable facts from false ones.”', '“… they cannot tell reliable facts from false ones.”'], c: 0, why: 'Cutting “write quickly, but they cannot” flips the meaning: the original says chatbots can NOT tell facts apart. An ellipsis may never change what the author meant.' },
    { q: 'A quote is shortened, but no ellipsis is used. What’s the problem?', a: ['It pretends to be the exact words.', 'It is too long.', 'It needs a question mark.', 'Nothing. It’s fine.'], c: 0, why: 'Readers must see where words were removed.' }
  ] },
  C5: { name: 'Spelling', std: 'ELA.L.8.6.c', icon: '🔤', tip: 'Watch for ie/ei, double letters, and words hiding inside words: con-SCIENCE, sep-A-RAT-e.', q: [
    { q: 'Which word is spelled correctly?', a: ['necessary', 'neccessary', 'necessery', 'nesessary'], c: 0, why: 'One c, two s’s: ne-c-e-ss-ary.' },
    { q: 'Which word is misspelled?', a: ['definately', 'definitely', 'separate', 'receive'], c: 0, why: 'It’s “definitely” (it has “finite” inside).' },
    { q: 'Which word is spelled correctly?', a: ['occurred', 'occured', 'ocurred', 'ocured'], c: 0, why: 'Double c, double r.' },
    { q: 'Which word is spelled correctly?', a: ['environment', 'enviroment', 'envirnment', 'environmint'], c: 0, why: 'Don’t forget the n: enviro-N-ment.' }
  ] },
  C6: { name: 'Capitalization', std: 'ELA.L.8.6', icon: '🔠', tip: 'Capitalize specific names (people, places, organizations, titles), not general words or directions.', q: [
    { q: 'Which sentence is capitalized correctly?', a: ['We drove north to Lake Superior.', 'We drove North to lake superior.', 'We drove north to lake Superior.', 'We Drove north to Lake Superior.'], c: 0, why: 'Specific lake name = capitals; the direction “north” = lowercase.' },
    { q: 'Besides “My” and “I,” which word needs a capital letter? “my favorite subject is science, but i love spanish.”', a: ['Spanish', 'science', 'subject', 'favorite'], c: 0, why: 'Languages are proper nouns, so “Spanish” is capitalized. School subjects like “science” are not (unless they are a language).' },
    { q: 'Which title is capitalized correctly?', a: ['The Night the Light Stood Still', 'The night the light stood still', 'the Night the Light stood Still', 'THE night The Light Stood still'], c: 0, why: 'Capitalize the important words in a title.' },
    { q: 'Which sentence is correct?', a: ['The U.S. Coast Guard formed in 1915.', 'The U.S. coast guard formed in 1915.', 'The u.s. Coast Guard formed in 1915.', 'the U.S. Coast Guard formed in 1915.'], c: 0, why: 'An organization’s full name is capitalized.' }
  ] },
  /* ---------- Vocabulary & language use (L.8.1–L.8.3) ---------- */
  V1: { name: 'Context Clues', std: 'ELA.L.8.2.a', icon: '🔎', tip: 'Read the sentence before, the sentence with the word, and the sentence after. Plug your meaning back in to check it.', q: [
    { q: '“The trail was so <b>treacherous</b> that two hikers slipped on the icy rocks.” Treacherous means…', a: ['dangerous', 'beautiful', 'short', 'crowded'], c: 0, why: 'Slipping on icy rocks = danger.' },
    { q: '“Unlike her <b>gregarious</b> brother, Lia preferred to read alone.” Gregarious means…', a: ['social', 'quiet', 'tall', 'angry'], c: 0, why: '“Unlike” signals the opposite of “alone.”' },
    { q: '“The rescue was <b>impending</b>; the crew could already see the station.” Impending means…', a: ['about to happen', 'cancelled', 'finished long ago', 'impossible'], c: 0, why: 'They can see it, so it’s coming soon.' },
    { q: 'What is the BEST way to check a meaning you figured out from context?', a: ['Plug it back into the sentence.', 'Pick the longest word.', 'Skip the sentence.', 'Choose the first answer.'], c: 0, why: 'If the sentence still makes sense, you’re right.' }
  ] },
  V2: { name: 'Greek & Latin Roots', std: 'ELA.L.8.2.b', icon: '🌱', tip: 'fort = strong · chron = time · port = carry · dict = say · spect = look · struct = build · ject = throw · rupt = break · scrib = write · vis = see · bene = good · mal = bad.', q: [
    { q: '<b>chron</b> means “time.” Which word means “in time order”?', a: ['chronological', 'portable', 'dictate', 'rupture'], c: 0, why: 'chron = time.' },
    { q: '<b>port</b> means “carry.” A <i>portable</i> speaker can be…', a: ['carried easily', 'heard far away', 'built quickly', 'broken easily'], c: 0, why: 'port = carry.' },
    { q: '<b>rupt</b> means “break.” Which word means “to break in on a conversation”?', a: ['interrupt', 'inspect', 'transport', 'predict'], c: 0, why: 'inter (between) + rupt (break).' },
    { q: '<b>bene</b> means “good.” Which word fits? “Exercise has many ___ effects.”', a: ['beneficial', 'malicious', 'spectacular', 'chronic'], c: 0, why: 'bene = good.' }
  ] },
  V3: { name: 'Connotation', std: 'ELA.L.8.3', icon: '🌡️', tip: 'Words with similar meanings can carry different feelings. Thrifty (positive) vs. cheap (negative).', q: [
    { q: 'Which word has the most <b>positive</b> connotation?', a: ['confident', 'arrogant', 'cocky', 'bossy'], c: 0, why: 'Confident is admiring; the others are negative.' },
    { q: 'Which word has a <b>negative</b> connotation?', a: ['nosy', 'curious', 'interested', 'inquisitive'], c: 0, why: 'Nosy suggests prying.' },
    { q: 'Which word best describes a <b>pleasant</b> smell?', a: ['aroma', 'stench', 'odor', 'reek'], c: 0, why: 'Aroma is pleasant; the others are unpleasant.' },
    { q: 'Thrifty and cheap mean almost the same thing. How are they different?', a: ['Thrifty sounds positive; cheap sounds negative.', 'Cheap sounds positive.', 'There is no difference.', 'Thrifty means expensive.'], c: 0, why: 'Same denotation, different connotation.' }
  ] },
  V4: { name: 'Figurative Language', std: 'ELA.L.8.3', icon: '🎨', tip: 'Simile = comparison with like/as. Metaphor = direct comparison. Personification = human traits for non-human things. Idiom = a saying that isn’t literal.', q: [
    { q: '“The waves rose like gray mountains.” This is a…', a: ['simile', 'metaphor', 'idiom', 'alliteration'], c: 0, why: 'It compares using “like.”' },
    { q: '“The classroom was a zoo.” This is a…', a: ['metaphor', 'simile', 'onomatopoeia', 'hyperbole'], c: 0, why: 'A direct comparison with no like/as.' },
    { q: '“The wind howled around the tower.” This is…', a: ['personification', 'a simile', 'an idiom', 'a fact'], c: 0, why: 'Howling is a human/animal action given to the wind.' },
    { q: '“Venturing into uncharted territory” most likely means…', a: ['trying something brand new', 'drawing a map', 'getting lost in a forest', 'crossing a border'], c: 0, why: 'It’s figurative: new and untested.' }
  ] },
  V5: { name: 'Formal vs. Informal Style', std: 'ELA.L.8.1', icon: '👔', tip: 'Essays and test answers use formal style: no slang, no texting words, no “you guys.”', q: [
    { q: 'Which sentence fits a formal essay?', a: ['The evidence strongly supports this claim.', 'This claim is totally legit.', 'The evidence is kinda good.', 'Ngl, the claim works.'], c: 0, why: 'No slang.' },
    { q: 'Which phrase is too informal for a speech to the school board?', a: ['a bunch of stuff', 'several resources', 'a variety of options', 'many students'], c: 0, why: '“A bunch of stuff” is casual.' },
    { q: 'Replace the slang: “The results were <b>awesome</b>.”', a: ['impressive', 'cool', 'sick', 'lit'], c: 0, why: '“Impressive” is formal and precise.' },
    { q: 'Who is the audience when you write a formal argument?', a: ['a reader you need to convince respectfully', 'your best friend', 'only yourself', 'a little kid'], c: 0, why: 'Formal style matches a serious audience.' }
  ] },
  /* ---------- Writing craft (W.8.2, W.8.3) ---------- */
  W1: { name: 'Claims & Reasons', std: 'ELA.W.8.2.a', icon: '📣', tip: 'A claim takes a clear side in the first sentence. Reasons explain WHY, and evidence proves it.', q: [
    { q: 'Which sentence is the strongest <b>claim</b>?', a: ['Schools should start later because teens need more sleep.', 'Some schools start at different times.', 'I wonder about school start times.', 'Sleep is a thing people do.'], c: 0, why: 'It takes a clear side and gives a reason.' },
    { q: 'Which sentence is a <b>reason</b> that supports “Our school should add a recycling program”?', a: ['Recycling would reduce the trash we send to landfills.', 'Our school has 600 students.', 'Recycling bins are blue.', 'Some people like recycling.'], c: 0, why: 'It explains WHY the claim is right.' },
    { q: 'Where should the claim usually go in a one-paragraph argument?', a: ['the first sentence', 'the middle', 'the last sentence only', 'it doesn’t matter'], c: 0, why: 'Readers should know your position right away.' },
    { q: 'After a quote, what should a writer add?', a: ['reasoning that explains how it proves the claim', 'another quote right away', 'a new topic', 'nothing'], c: 0, why: 'Claim → Evidence → Reasoning.' }
  ] },
  W2: { name: 'Counterclaims', std: 'ELA.W.8.2.a', icon: '🥊', tip: 'Name the other side, then answer it: “While some argue that…, …”.', q: [
    { q: 'Which phrase best introduces a <b>counterclaim</b>?', a: ['While some may argue that…', 'For example,…', 'In conclusion,…', 'First of all,…'], c: 0, why: 'It signals the opposing view.' },
    { q: 'What should come right AFTER you state a counterclaim?', a: ['a response that shows why your claim is stronger', 'a new, unrelated topic', 'the end of the paragraph', 'a joke'], c: 0, why: 'Always answer the other side.' },
    { q: 'Claim: “Homework should be limited.” Which is a counterclaim?', a: ['Others believe homework helps students practice skills.', 'Homework causes stress.', 'Students need time to rest.', 'Limits help students sleep.'], c: 0, why: 'It states the opposing view.' },
    { q: 'Which transition introduces a response to a counterclaim?', a: ['However,', 'Similarly,', 'For instance,', 'Also,'], c: 0, why: '“However” turns back to your side.' }
  ] },
  W3: { name: 'Transitions', std: 'ELA.W.8.3.b', icon: '🌉', tip: 'Name the relationship first: addition (also), example (for instance), contrast (however), cause/effect (as a result), order (first, finally), conclusion (clearly).', q: [
    { q: 'Which transition shows <b>cause and effect</b>?', a: ['As a result,', 'However,', 'For example,', 'Similarly,'], c: 0, why: 'As a result = effect.' },
    { q: 'Which transition shows <b>contrast</b>?', a: ['On the other hand,', 'In addition,', 'For instance,', 'Therefore,'], c: 0, why: 'It signals a difference.' },
    { q: '“The light was automated. ___, a keeper was no longer needed.”', a: ['Consequently', 'For example', 'In contrast', 'Similarly'], c: 0, why: 'The second idea is a result of the first.' },
    { q: 'Which transition introduces an <b>example</b>?', a: ['For instance,', 'Nevertheless,', 'In conclusion,', 'Meanwhile,'], c: 0, why: 'For instance = an example follows.' }
  ] },
  W4: { name: 'Precise Words', std: 'ELA.W.8.3.c', icon: '🎯', tip: 'Swap vague words (good, bad, thing, stuff, a lot) for exact ones.', q: [
    { q: 'Which word is more precise than “walked” for someone in a hurry?', a: ['hurried', 'went', 'moved', 'did'], c: 0, why: 'Hurried shows exactly how.' },
    { q: 'Replace the vague word: “The coach was <b>good</b>.”', a: ['encouraging', 'nice', 'okay', 'fine'], c: 0, why: 'Encouraging says HOW the coach was good.' },
    { q: 'Which sentence is the most precise?', a: ['The storm toppled three oak trees.', 'The storm did a lot of stuff.', 'The storm was really bad.', 'Things happened in the storm.'], c: 0, why: 'Exact verb + number + noun.' },
    { q: 'Which word is vague?', a: ['thing', 'propeller', 'buoyant', 'lighthouse'], c: 0, why: '“Thing” could mean anything.' }
  ] },
  W5: { name: 'Introductions & Conclusions', std: 'ELA.W.8.3.a', icon: '🧱', tip: 'Open by introducing the topic (or claim). Close with a concluding statement that restates the main idea in new words.', q: [
    { q: 'Which is the best <b>topic sentence</b> for a paragraph about lighthouses?', a: ['Lighthouses kept sailors safe by warning them of danger.', 'There are many things.', 'I like the beach.', 'This paragraph is about stuff.'], c: 0, why: 'It introduces the topic and the main idea.' },
    { q: 'Which sentence is the best <b>concluding statement</b>?', a: ['Clearly, practice is the key to improving any skill.', 'For example, I practice piano.', 'First, find a coach.', 'Some people disagree.'], c: 0, why: 'It wraps up the main idea.' },
    { q: 'A strong conclusion should…', a: ['restate the main idea in new words', 'add a brand-new topic', 'repeat the first sentence word for word', 'ask the reader to stop reading'], c: 0, why: 'Same idea, fresh wording.' },
    { q: 'Which phrase best starts a concluding statement?', a: ['In short,', 'Also,', 'For example,', 'One reason is'], c: 0, why: 'It signals a wrap-up.' }
  ] }
};

/* ---------- Test Talk glossary (the words Forward questions and prompts use) ---------- */
FQ.glossary = {
  'theme': 'The message or life lesson of a story, written as a full sentence.',
  'summary': 'A short retelling of the most important points of the WHOLE text, with no opinions.',
  'mood': 'The feeling a text gives the reader (tense, peaceful, gloomy).',
  'perspective': 'How a person sees or feels about something.',
  'two-part question': 'Part A asks for the answer. Part B asks for the evidence that proves Part A.',
  'best': 'More than one answer may seem true. Pick the one that fits completely.',
  'author’s purpose': 'The reason an author wrote something or included a detail.',
  'most likely': 'The answer is an inference: choose the one the text supports most.',
  'as it is used in': 'Use the word’s meaning in THIS sentence, not its usual dictionary meaning.',
  'claim': 'The position or side a writer argues for.',
  'relevant': 'Directly connected to what the question asks.',
  'reflect': 'To show or express an idea.',
  'concept': 'A main idea or topic.',
  'develop': 'To build an idea, character, or theme step by step across a text.',
  'main argument': 'The most important claim an author makes.',
  'both passages': 'The answer must be true for the two texts together.',
  'select two': 'Choose exactly two answers: no more, no fewer.',
  'impact': 'The effect something has on the reader or on the meaning.',
  'counterclaim': 'The opposing view, which a writer names and then answers.',
  'precise': 'Exact and specific, not vague.',
  'introduce your topic': 'Open with a sentence that tells what the paragraph is about.',
  'concluding statement': 'A last sentence that wraps up the main idea.',
  'argument': 'Writing that takes a side and proves it with reasons and evidence.',
  'descriptive details': 'Specific, vivid words and examples that help the reader picture it.',
  'active voice': 'The subject does the action: “The team won the game.”',
  'passive voice': 'The subject receives the action: “The game was won by the team.”',
  'source': 'Where information comes from (a book, article, website, or expert).',
  'Latin root': 'A word part from Latin that gives a clue to meaning (fort = strong).',
  'similar meaning': 'Close in meaning: a synonym.',
  'resolution': 'How the problem in a story is solved or ends.',
  'stanza': 'A group of lines in a poem, like a paragraph in prose.',
  'speaker': 'The voice talking in a poem.',
  'suggest': 'To hint at something without saying it directly.',
  'shift': 'A change in speaker, tone, time, or focus.',
  'based on': 'Use only that part of the text to answer.',
  'figurative': 'Not meant word for word (simile, metaphor, idiom).',
  'central idea': 'The most important point of the whole text.',
  'function': 'The job a part does in the whole text.',
  'challenge': 'To argue against or question an idea.',
  'contrast': 'To show how things are different.',
  'detail': 'A specific fact, example, or description.',
  'compare': 'To show how things are alike (and sometimes different).',
  'repetition': 'Repeating words or sentences to emphasize them.',
  'suspense': 'Tension that makes the reader want to know what happens next.',
  'effect': 'What a choice does to the reader or the meaning.',
  'character': 'A person (or animal) in a story.',
  'clue': 'A hint in the text that helps answer a question.',
  'narrator': 'The one telling a story.',
  'underlined': 'The question is only about the marked words.',
  'revise': 'To improve the ideas, words, or organization of writing.',
  'edit': 'To fix errors in grammar, spelling, and punctuation.',
  'quotation': 'An author’s exact words, inside quotation marks.',
  'mainly': 'The answer covers the whole text or section, not one detail.',
  'explain': 'To make something clear by giving facts, reasons, and examples.',
  'verb mood': 'The verb form that shows a fact, command, question, condition, or wish.',
  'formal style': 'Serious, academic language with no slang.',
  'audience': 'The people who will read or hear a piece of writing.',
  'connotation': 'The feeling a word carries beyond its dictionary meaning.',
  'transition': 'A word or phrase that connects ideas (however, for example, as a result).',
  'literal': 'Meant exactly as written.',
  'reliable': 'Trustworthy, from an expert or official source.',
  'accurate': 'Correct and free of mistakes.',
  'paraphrase': 'An author’s idea in your own words AND your own sentence structure.',
  'plagiarism': 'Using someone else’s words or ideas without giving credit.',
  'cite': 'To tell where information came from.',
  'research question': 'The focused question a report tries to answer.',
  'infer': 'To figure something out from text clues plus what you already know.',
  'imply': 'To suggest something without stating it.',
  'evidence': 'Words or facts from the text that prove an answer.',
  'structure': 'How a text is organized and how its parts work together.',
  'reveal': 'To make something known or clear.',
  'point of view': 'Who is telling the story, or how someone sees a topic.'
};

/* ---------- Session map: Grammar Gym skills + Test Talk words for each bellringer session ---------- */
FQ.bellMap = {
  L1:  { gym: ['G3', 'C1', 'V1', 'W1'], words: ['theme', 'summary', 'mood', 'contrast', 'two-part question', 'perspective'] },
  L2:  { gym: ['G1', 'C5', 'V2', 'W3'], words: ['claim', 'most likely', 'as it is used in', 'clue', 'detail', 'author’s purpose'] },
  L3:  { gym: ['G5', 'C4', 'W2', 'W4'], words: ['main argument', 'develop', 'evidence', 'point of view', 'compare', 'concept'] },
  L5:  { gym: ['G4', 'G9', 'C6', 'W5'], words: ['counterclaim', 'precise', 'argument', 'introduce your topic', 'concluding statement', 'descriptive details'] },
  L7:  { gym: ['G6', 'G8', 'V3', 'C2'], words: ['active voice', 'passive voice', 'source', 'Latin root', 'similar meaning', 'accurate'] },
  L8:  { gym: ['V4', 'C3', 'G2', 'G7'], words: ['stanza', 'suggest', 'shift', 'based on', 'speaker', 'figurative'] },
  L9:  { gym: ['V5', 'G3', 'C5', 'W1'], words: ['central idea', 'function', 'challenge', 'literal', 'reflect', 'mainly'] },
  L11: { gym: ['V1', 'G1', 'C1', 'W3'], words: ['repetition', 'suspense', 'effect', 'character', 'reveal', 'narrator'] },
  L13: { gym: ['G5', 'G9', 'W2', 'V2'], words: ['underlined', 'quotation', 'best', 'select two', 'edit', 'revise'] },
  L14: { gym: ['C4', 'C6', 'W4', 'V3'], words: ['connotation', 'formal style', 'transition', 'verb mood', 'audience', 'impact'] },
  L15: { gym: ['G6', 'G8', 'W5', 'C2'], words: ['reliable', 'paraphrase', 'plagiarism', 'research question', 'relevant', 'cite'] },
  L16: { gym: ['V4', 'G4', 'G7', 'C3'], words: ['both passages', 'structure', 'explain', 'infer', 'imply', 'resolution'] }
};
FQ.writeDays = ['L4', 'L6', 'L10', 'L12', 'L17'];

/* ---------- Trim sessions to a 10–15 minute bellringer: these become optional ★ bonus ---------- */
(() => {
  const extra = { L13: ['L13-4', 'L13-6', 'L13-7'], L15: ['L15-4', 'L15-6', 'L15-7'], L16: ['L16-3', 'L16-4', 'L16-6', 'L16-8'], L17: ['L17-1', 'L17-2'] };
  Object.entries(extra).forEach(([lid, ids]) => { const L = FQ.lessons.find(l => l.id === lid); if (L) L.items.forEach(i => { if (ids.includes(i.id)) i.bonus = true; }); });
  FQ.lessons.forEach(L => {
    L.bell = FQ.bellMap[L.id] || null;
    L.writeDay = FQ.writeDays.includes(L.id);
    L.minutes = L.writeDay ? '15–20' : '10–15';
    // bonus items go last, so the core questions come first in every session
    L.items.sort((a, b) => (a.bonus ? 1 : 0) - (b.bonus ? 1 : 0));
  });
})();

/* ---------- Quest 14: verbals out (not a Wisconsin grade 8 standard), mood practice in ---------- */
(() => {
  const L = FQ.lessons.find(l => l.id === 'L14'); if (!L) return;
  L.tagline = 'Verb Moods, Voice & Mood Shifts, Connotation, Formal Style';
  L.skills = ['Verb Moods', 'Subjunctive Mood', 'Shifts in Voice & Mood', 'Connotation', 'Formal Style', 'Transitions'];
  L.strategyKeys = ['zombies', 'plug', 'precise'];
  if (FQ.strategies) delete FQ.strategies.verbals;   // verbals are not taught, so hide the card from the Study Vault
  L.mini = { title: 'Verb Moods That Score', slides: [
    { icon: '🎭', heading: 'Five Verb Moods',
      html: `<table class="mini-table"><tr><th>Mood</th><th>Job</th><th>Example</th></tr>
        <tr><td>Indicative</td><td>states a fact or opinion</td><td>The light flashes every ten seconds.</td></tr>
        <tr><td>Imperative</td><td>gives a command</td><td>Keep the lens turning!</td></tr>
        <tr><td>Interrogative</td><td>asks a question</td><td>Did the steamer pass the reef?</td></tr>
        <tr><td>Conditional</td><td>what would/could/might happen if…</td><td>If the gear broke, the ship might crash.</td></tr>
        <tr><td>Subjunctive</td><td>a wish, something not true, or a demand</td><td>If I were the keeper, I would stay awake.</td></tr></table>` },
    { icon: '✨', heading: 'The Subjunctive Secret',
      html: `<p>For wishes and things that aren’t true, use <b>were</b> with every subject:</p>
        <div class="frame">✅ If I <b>were</b> taller… · I wish she <b>were</b> here.<br>❌ If I <s>was</s> taller… · I wish she <s>was</s> here.</div>
        <p>For demands and strong suggestions, use the base verb: <i>The coach insists that every player <b>be</b> on time.</i></p>` },
    { icon: '🔀', heading: 'No Sudden Shifts',
      html: `<p>Keep <b>voice</b> and <b>mood</b> steady inside a sentence.</p>
        <div class="frame">❌ We planted a garden, and the tomatoes <u>were watered by us</u>. (active → passive)<br>✅ We planted a garden, and we watered the tomatoes.<br>❌ Read the directions, and then <u>you should answer</u>. (command → suggestion)<br>✅ Read the directions, and then answer.</div>` }
  ], check: { stem: '“If I ___ the captain, I would turn back.” Which verb is correct?', options: [
    { t: 'were', correct: true, why: 'Something not true → subjunctive “were.”' },
    { t: 'was', correct: false, why: 'Subjunctive uses “were,” even with I.' },
    { t: 'am', correct: false, why: '“Am” states a fact, but the speaker isn’t the captain.' } ] } };
  const replace = {
    'L14-1': { id: 'L14-1', type: 'single', standard: 'ELA.L.8.5.b', skill: 'Subjunctive Mood', dok: 2, strategy: 'plug',
      stem: 'Which sentence uses the <b>subjunctive mood</b> correctly?',
      options: [
        { t: 'If I were the keeper, I would never let the light go out.', correct: true, why: 'The speaker isn’t the keeper (not true), so the subjunctive uses “were.”' },
        { t: 'If I was the keeper, I would never let the light go out.', trap: 'C', why: '“Was” is common in speech, but a situation that isn’t true takes “were.”' },
        { t: 'If I am the keeper, I would never let the light go out.', trap: 'C', why: '“Am” states a fact. It also clashes with “would.”' },
        { t: 'If I be the keeper, I would never let the light go out.', trap: 'C', why: '“Be” is used after demands (“insists that he be…”), not in an if-clause like this.' }
      ], explain: 'Unreal situations and wishes use “were” for every subject.', lesson: 'Ask: is this really true? If not, use “were”: If I were… / I wish it were…' },
    'L14-2': { id: 'L14-2', type: 'dropdown', standard: 'ELA.L.8.5.b', skill: 'Verb Moods', dok: 2, strategy: 'plug',
      stem: 'Choose the verb from each list that correctly completes the sentences.',
      segments: [
        'The captain insists that every crew member ',
        { options: ['be', 'is', 'was'], correct: 0, why: ['A demand (“insists that”) takes the base verb “be.”', '“Is” states a fact, but this is a demand.', '“Was” is past tense and states a fact.'], traps: [null, 'C', 'D'] },
        ' ready to row. If the waves grew any larger, the boat ',
        { options: ['might', 'did', 'has'], correct: 0, why: ['“Might” shows a possible result of the condition (conditional mood).', '“Did” states a past fact, not a possibility.', '“Has” doesn’t fit a condition.'], traps: [null, 'C', 'C'] },
        ' tip over.'
      ], explain: 'Demands take the base verb (be). Conditions take would/could/might.', lesson: 'Name the mood first: demand → base verb; “if” + possible result → conditional (would, could, might).' },
    'L14-8': { id: 'L14-8', type: 'single', standard: 'ELA.L.8.5.b', skill: 'Verb Moods', dok: 1, strategy: 'plug',
      quote: ['Keep the lens turning until sunrise.'],
      stem: 'Which mood is this sentence written in?',
      options: [
        { t: 'imperative', correct: true, why: 'It gives a command.' },
        { t: 'indicative', trap: 'C', why: 'Indicative states a fact. This tells someone what to do.' },
        { t: 'interrogative', trap: 'C', why: 'Interrogative asks a question.' },
        { t: 'conditional', trap: 'C', why: 'Conditional uses would/could/might with a condition.' }
      ], explain: 'A command is in the imperative mood.', lesson: 'Fact → indicative · command → imperative · question → interrogative · “if…would” → conditional · wish/unreal → subjunctive.' }
  };
  L.items = L.items.map(i => replace[i.id] || i);
  // core: moods + shifts; bonus: connotation, formal style, transitions
  L.items.forEach(i => { i.bonus = ['L14-5', 'L14-6', 'L14-7'].includes(i.id); });
  L.items.sort((a, b) => (a.bonus ? 1 : 0) - (b.bonus ? 1 : 0) || a.id.localeCompare(b.id, undefined, { numeric: true }));
  L.game = L.game.filter(g => !/Gerund|Participle|Infinitive|Running|running|To learn each step|Exhausted from rowing/i.test(g.q)).concat([
    { q: '“If I ___ you, I’d study.”', a: ['were', 'was', 'am', 'be'], c: 0 },
    { q: '“Close the door.” Mood?', a: ['imperative', 'indicative', 'interrogative', 'subjunctive'], c: 0 },
    { q: '“The bus is late.” Mood?', a: ['indicative', 'imperative', 'conditional', 'subjunctive'], c: 0 },
    { q: '“Is the bus late?” Mood?', a: ['interrogative', 'indicative', 'imperative', 'conditional'], c: 0 },
    { q: 'Conditional signal word:', a: ['would', 'please', 'yesterday', 'is'], c: 0 },
    { q: '“The coach insists that she ___ on time.”', a: ['be', 'is', 'was', 'were being'], c: 0 },
    { q: 'Subjunctive is used for…', a: ['wishes & things not true', 'commands', 'questions', 'facts'], c: 0 }
  ]);
})();

/* ---------- Arcade banks built from the Gym and the glossary ---------- */
FQ.arcadeBanks.gym = { name: 'Grammar Gym', icon: '🏋️', desc: 'Voice, mood, punctuation, roots & writing moves',
  q: Object.values(FQ.gymSkills).flatMap(S => S.q.map(x => ({ q: x.q.replace(/<[^>]+>/g, ''), a: x.a, c: x.c }))) };
/* Words whose meanings overlap: never offer one as a WRONG answer for another (e.g., "imply" for "suggest") */
FQ.termTwins = [['suggest', 'imply'], ['effect', 'impact'], ['point of view', 'perspective'], ['central idea', 'main argument', 'concept', 'claim', 'theme'],
  ['detail', 'evidence', 'descriptive details', 'clue'], ['speaker', 'narrator', 'character'], ['contrast', 'compare'], ['reliable', 'accurate'], ['precise', 'accurate'],
  ['explain', 'reveal', 'reflect', 'develop'], ['argument', 'claim', 'main argument'], ['source', 'cite', 'quotation'], ['mood', 'connotation'], ['summary', 'mainly'],
  ['infer', 'most likely'], ['shift', 'contrast'], ['revise', 'edit'], ['literal', 'as it is used in'], ['figurative', 'literal'], ['two-part question', 'select two'],
  ['introduce your topic', 'concluding statement'], ['transition', 'structure'], ['function', 'author’s purpose', 'structure'], ['active voice', 'passive voice']];
FQ.areTwins = (a, b) => FQ.termTwins.some(g => g.includes(a) && g.includes(b));
FQ.arcadeBanks.talk = { name: 'Test Talk', icon: '💬', desc: 'Know the words Forward questions use',
  q: Object.entries(FQ.glossary).map(([t, d], i, arr) => { const others = arr.map(([k]) => k).filter(k => k !== t && !FQ.areTwins(k, t)); const pick = []; for (let k = 0; pick.length < 3; k++) { const o = others[(i * 7 + k * 13) % others.length]; if (!pick.includes(o)) pick.push(o); } return { q: `Which test word means this? “${d}”`, a: [t, ...pick], c: 0 }; }) };

/* Word forms that count as the same Test Talk word when it glows in a question */
FQ.termForms = {
  'summary': 'summar(?:y|ies|ize|izes|ized|izing)', 'theme': 'themes?', 'claim': 'claims?', 'perspective': 'perspectives?',
  'two-part question': 'two parts|part [AB]', 'evidence': 'evidence', 'infer': 'infer(?:s|red|ring|ence|ences)?', 'imply': 'impl(?:y|ies|ied)',
  'reveal': 'reveal(?:s|ed|ing)?', 'structure': 'structures?|organized', 'reflect': 'reflect(?:s|ed|ing)?', 'concept': 'concepts?',
  'develop': 'develop(?:s|ed|ing|ment)?', 'both passages': 'both (?:passages|texts|poems)', 'select two': 'select (?:two|three)',
  'impact': 'impacts?', 'character': 'characters?', 'clue': 'clues?', 'detail': 'details?', 'compare': 'compar(?:e|es|ed|ing|ison)',
  'contrast': 'contrast(?:s|ed|ing)?', 'speaker': 'speakers?', 'cite': 'cit(?:e|es|ed|ing|ation|ations)', 'revise': 'revis(?:e|ed|ing|ion)',
  'edit': 'edit(?:s|ed|ing)?', 'explain': 'explain(?:s|ed|ing)?', 'verb mood': 'verb mood|mood of the verb|moods?', 'author’s purpose': 'author[’\']s purpose|why does the author',
  'effect': 'effects?', 'shift': 'shifts?', 'suggest': 'suggest(?:s|ed)?', 'stanza': 'stanzas?', 'function': 'functions?',
  'source': 'sources?', 'transition': 'transitions?|transitional', 'counterclaim': 'counterclaims?', 'argument': 'arguments?',
  'quotation': 'quotations?|quotes?', 'paraphrase': 'paraphras(?:e|es|ed|ing)', 'reliable': 'reliable|credible', 'accurate': 'accurate(?:ly)?',
  'repetition': 'repetition|repeated', 'narrator': 'narrators?', 'audience': 'audiences?', 'literal': 'literal(?:ly)?'
};
