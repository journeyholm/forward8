/* Forward Quest — teaching woven into the passages and questions.
   FQ.weave.words[passageId]  : tap-to-learn words (meaning in context + a context-clue tip)
   FQ.weave.craft[passageId]  : "Craft Lens" sentences that show a grammar or reading skill in the real text
   FQ.weave.skills            : short skill lessons used by 📘 Teach me and the quick lesson after a miss
   FQ.weave.teach             : which skill lesson goes with each practice question
   FQ.days                    : the 25-day bellringer calendar (10 minutes a day)
   All explanations are original teacher-made text. Quotes come only from the passages already in the game.
   lock: an item id. While that question is unanswered, the pop-up teaches the strategy but holds back the answer. */
window.FQ = window.FQ || {};

FQ.weave = { words: {}, craft: {}, skills: {}, teach: {} };

/* ================= The Open Boat (Session 11 / Days 17–18) ================= */
FQ.weave.words.boat = {
  'subtle': { p: [1], m: 'not obvious; quiet and hard to notice', c: 'Read the next two sentences: “No one said that it was so. No one mentioned it.” The bond is real, but nobody talks about it.', lock: 'L12-2',
    hint: 'Read the sentences right after it. Is the thing being described loud and obvious, or quiet?' },
  'motley': { p: [2], m: 'made up of very different kinds of people; a mixed group', c: 'Look at the start of the paragraph: a captain, an oiler, a cook, and a correspondent. Those are four very different jobs.' },
  'correspondent': { p: [2], m: 'a news reporter who sends stories back from far away', c: 'It is listed with other jobs: captain, oiler, cook. So it names a job too.' },
  'oiler': { p: [2], m: 'a ship worker who keeps the engine running by oiling its moving parts', c: 'Paragraph 9 says the oiler “worked double-watch in the engine-room.”' },
  'cynical': { p: [2], m: 'expecting the worst from people; not trusting them', c: 'Look for the surprise in the sentence. He was taught to be cynical of men, yet this friendship was “the best experience of his life.”', lock: 'L12-1',
    hint: 'Look for a surprise in the sentence: what was he taught, and what happened instead?' },
  'dinghy': { p: [2, 17], m: 'a small open boat', c: 'Paragraph 7 calls it “the little craft.” Craft is another word for a boat.' },
  'impetuous': { p: [7], m: 'wild, sudden, and forceful', c: 'The waves are “swooping” at the boat, and the boat “struggled” over them. Those action words show how wild the waves are.' },
  'apropos of nothing': { p: [8], m: 'happening out of nowhere, for no reason and with no warning', c: 'The next sentence explains it: if men could train for shipwrecks, fewer would drown. But nobody can plan for one.' },
  'pink condition': { p: [8], m: 'excellent health; in top shape', c: 'It is linked to “train for them.” People train to get into top shape.' },
  'foundering': { p: [8], m: 'filling with water and sinking', c: 'It describes the wrecked ship. The men were “clambering about the deck” before escaping in the dinghy.', lock: 'L11-6',
    hint: 'Use the Context Clue Sandwich. Ask: what happened to the big ship that made the men escape in a tiny dinghy?' },
  'diabolical': { p: [9], m: 'evil, as if it came from the devil; terribly cruel', c: 'It sits with other very negative words: “punishment,” “horror,” and “crime.”' },
  'house of refuge': { p: [11], m: 'a shelter on the beach for shipwrecked sailors', c: 'The cook says, “They’ll see us before long, and come out after us.” The people there help sailors.' },
  'veered': { p: [14], m: 'changed direction', c: 'The sentence tells you how it changed: “from the north-east to the south-east.”' },
  'direful apprehension': { p: [16], m: 'terrible fear and worry about what might happen', c: 'It is paired with “doubt,” and it leaves as “a quiet cheerfulness” arrives. Fear is the opposite of cheer.' },
  'scatheless': { p: [17], m: 'unharmed; not damaged at all', c: 'Contrast clue! Compare the two halves: “Four of them were soaked with sea-water; four were perfectly scatheless.”', lock: 'L11-6',
    hint: 'Contrast clue! This sentence has two halves that are opposites. Read the first half, then ask: what is the opposite of that?' },
  'waifs': { p: [17], m: 'homeless, lost wanderers', c: 'The four men are alone at sea in a little boat, far from any home.' },
  'impudently': { p: [17], m: 'boldly, without caring what anyone thinks', c: 'They puff on big cigars in a tiny boat at sea, as if they didn’t have a worry in the world.' },
  'impending': { p: [17], m: 'about to happen soon', c: 'Paragraph 16 gives the time clue: “In an hour, perhaps, they would be ashore.”', lock: 'L11-5',
    hint: 'Use the Context Clue Sandwich: read the sentences before and after the word. Ask yourself: has this already happened, or is it still coming?' }
};

FQ.weave.craft.boat = [
  { id: 'boat-pers', p: [1], find: 'But it dwelt in the boat, and each man felt it warm him.', k: 'V4', icon: '🎨', name: 'Personification', lock: ['L11-2', 'L12-2'],
    html: '“It” is the brotherhood, the bond between the men. Crane describes it like a living thing: it <b>dwelt</b> (lived) in the boat and could <b>warm</b> each man. Giving human actions to something that isn’t human is <b>personification</b>.',
    tryq: { q: 'In this sentence, what is described as if it were alive?', a: ['the bond between the men', 'the boat', 'the sea', 'the captain'], c: 0, why: '“It” points back to the brotherhood. A bond can’t really live or warm someone, so this is personification.' } },
  { id: 'boat-rep', p: [1, 2], find: 'No one said that it was so. No one mentioned it.', icon: '🔂', name: 'Repetition', skill: 'repetition', lock: ['L11-2', 'L12-2'],
    html: 'These two sentences end paragraph 1, and they come back at the end of paragraph 2. Repetition is a spotlight. The men never <i>say</i> how close they are, but every one of them feels it.' },
  { id: 'boat-comma', p: [2], find: 'The hurt captain, lying against the water-jar in the bow, spoke always in a low voice and calmly', k: 'C1', icon: '🔸', name: 'Commas Around Extra Info',
    html: 'The words between the commas, <i>lying against the water-jar in the bow</i>, add extra information about the captain. Take them out and the sentence still works: “The hurt captain spoke always in a low voice and calmly.”',
    tryq: { q: 'Why are there commas around “lying against the water-jar in the bow”?', a: ['They set off extra information about the captain.', 'They separate items in a list.', 'They come after an introductory word.', 'They show someone is speaking.'], c: 0, why: 'The phrase adds a detail about the captain. Commas set it off like a pair of parentheses.' } },
  { id: 'boat-subj', p: [3], find: 'I wish we had a sail', k: 'G5', icon: '🌠', name: 'Subjunctive Mood', rep: 17,
    html: 'The captain wishes for something that isn’t real: they have no sail. A wish about something untrue uses the <b>subjunctive mood</b>. Notice the verb: “I wish we <b>had</b>,” not “I wish we have.”',
    tryq: { q: '“I wish we had a sail.” Which verb mood is this?', a: ['subjunctive', 'imperative', 'interrogative', 'indicative'], c: 0, why: 'It is a wish about something that isn’t true (they have no sail). That is the subjunctive mood.' } },
  { id: 'boat-trans', p: [4], find: 'Meanwhile the lighthouse had been growing slowly larger.', k: 'W3', icon: '🌉', name: 'Transitions',
    html: '<b>Meanwhile</b> is a time transition. It tells the reader this was happening at the same time as the sailing in paragraph 3. Transitions are signposts that help the reader follow along.',
    tryq: { q: 'What does the transition “Meanwhile” show?', a: ['two things happening at the same time', 'a contrast between two ideas', 'an example of an idea', 'a result of something'], c: 0, why: 'Meanwhile = at the same time. It links the sailing to the lighthouse growing closer.' } },
  { id: 'boat-pass', p: [4], find: 'The man at the oars could not be prevented from turning his head', k: 'G1', icon: '🔁', name: 'Passive Voice', rep: 17,
    html: 'The subject, <i>the man at the oars</i>, doesn’t do the preventing. The action is done (or not done) <b>to</b> him: “could not <b>be prevented</b>.” That is <b>passive voice</b>. Try the zombie test: “could not be prevented <i>by zombies</i>” still makes sense, so it’s passive.',
    tryq: { q: '“The man at the oars could not be prevented from turning his head.” Who is doing the preventing?', a: ['No one is named. That’s a clue it’s passive voice.', 'the man at the oars', 'his head', 'the oars'], c: 0, why: 'In passive voice the subject receives the action, and the one doing it is often left out.' } },
  { id: 'boat-simile', p: [4], find: 'appeared like a little grey shadow on the sky', k: 'V4', icon: '🎨', name: 'Simile',
    html: 'The lighthouse is compared to “a little grey shadow” using <b>like</b>. That is a <b>simile</b>. It makes the lighthouse sound small and faint, because it is still far away.',
    tryq: { q: '“appeared like a little grey shadow on the sky” is an example of…', a: ['a simile', 'a metaphor', 'an idiom', 'personification'], c: 0, why: 'It compares two things using “like,” so it is a simile.' } },
  { id: 'boat-cond', p: [8], find: 'If men could only train for them and have them occur when the men had reached pink condition, there would be less drowning at sea.', k: 'G4', icon: '🔮', name: 'Conditional Mood',
    html: '“If … there <b>would</b> be” tells what would happen if something were true. That is the <b>conditional mood</b>. Crane uses it to make a point: nobody gets to train for a shipwreck.',
    tryq: { q: 'Which words signal the conditional mood in this sentence?', a: ['“If … would”', '“Shipwrecks are”', '“none had slept”', '“forgotten to eat”'], c: 0, why: 'Conditional sentences use “if” for the condition and “would” for the result.' } },
  { id: 'boat-conn', p: [9], find: 'it was a diabolical punishment', k: 'V3', icon: '🌡️', name: 'Connotation', lock: 'L11-3',
    html: 'Rowing is hard work, but “a diabolical punishment” and “a crime against the back” are words way too big for it. Their strong negative connotation is exaggeration. Add the oiler smiling “in full sympathy,” and the moment becomes funny.',
    tryq: { q: 'Which word from paragraph 9 has the strongest negative connotation?', a: ['diabolical', 'weary', 'amusing', 'sane'], c: 0, why: 'Diabolical means evil, as if from the devil. That is far more negative than the others.' } },
  { id: 'boat-imp', p: [10], find: 'Don’t spend yourselves.', k: 'G3', icon: '🎭', name: 'Imperative Mood', lock: 'L11-7',
    html: 'The captain gives commands: “Take her easy,” “Don’t spend yourselves,” “Take your time.” Commands are the <b>imperative mood</b>. The subject, <i>you</i>, is understood even though it isn’t written.',
    tryq: { q: '“Don’t spend yourselves.” Which verb mood is this?', a: ['imperative', 'indicative', 'subjunctive', 'conditional'], c: 0, why: 'It is a command, so it is the imperative mood.' } },
  { id: 'boat-will', p: [12], find: 'He’ll notify the life-saving people.', k: 'G9', icon: '🔮', name: 'Modal Verb: Will', rep: 18,
    html: 'The captain predicts what the lighthouse keeper will do: “He’ll notify the life-saving people.” <i>He’ll</i> is short for <i>he will</i>. The modal verb <b>will</b> shows a <b>prediction</b>.',
    tryq: { q: '“He’ll notify the life-saving people.” He’ll = he will. What does will show here?', a: ['a prediction about what is going to happen', 'a rule that must be followed', 'advice about what someone should do', 'a wish about something that isn’t true'], c: 0, why: '“He’ll” means “he will.” The captain is predicting what the keeper is going to do. Will = a prediction.' } },
  { id: 'boat-cmd', p: [14], find: 'Swing her head a little more north, Billie', k: 'G3', icon: '🎭', name: 'Imperative Mood', rep: 18,
    html: 'The captain gives the oiler, Billie, an order: “Swing her head a little more north.” A command is the <b>imperative mood</b>. The subject, <i>you</i>, is understood even though it isn’t written. (Here, “her head” means the front of the boat.)',
    tryq: { q: '“Swing her head a little more north, Billie.” Which verb mood is this?', a: ['imperative', 'indicative', 'interrogative', 'subjunctive'], c: 0, why: 'The captain is giving an order, so it is the imperative mood.' } },
  { id: 'boat-mood', p: [16], find: 'Under the influence of this expansion doubt and direful apprehension was leaving the minds of the men.', icon: '🌅', name: 'Mood Shift', skill: 'mood', lock: 'L11-5',
    html: 'Mood is how the reader <i>feels</i> (not verb mood!). Here the fear, “doubt and direful apprehension,” is <b>leaving</b>, and “a quiet cheerfulness” takes its place. The mood shifts from worry to hope as the shore grows closer.',
    tryq: { q: 'How does the mood shift in paragraph 16?', a: ['from worry to hope', 'from hope to fear', 'from calm to anger', 'It does not change.'], c: 0, why: 'Fear is “leaving the minds of the men,” and “a quiet cheerfulness” arrives.' } },
  { id: 'boat-meta', p: [17], find: 'they now rode this wild colt of a dinghy like circus men', k: 'V4', icon: '🎨', name: 'Metaphor & Simile', lock: 'L11-5',
    html: 'Two comparisons in one sentence! The phrase “this wild colt of a dinghy” is a <b>metaphor</b>: it calls the boat a wild young horse. The phrase “like circus men” is a <b>simile</b> because it uses <i>like</i>. Together they show the men have learned to ride a bucking boat.',
    tryq: { q: 'Which part of the sentence is the simile?', a: ['“like circus men”', '“this wild colt of a dinghy”', '“Their backbones”', '“used to balancing”'], c: 0, why: 'A simile compares using “like” or “as.” The phrase “this wild colt of a dinghy” is a metaphor (no “like”).' } }
];

/* ================= A Lasting Impact (Session 1 / Days 1–2) =================
   Not marked: the "disappointed" and "smiled" sentences (Questions 1–2), the slogan (Question 4),
   and the paragraph 6 sentences used as answer choices. */
FQ.weave.words.lasting = {
  'dispose': { p: [1], m: 'to get rid of; throw away', c: 'Look at what the student does: walks to a recycling bin with an empty water bottle.' },
  'profound': { p: [1], m: 'deep and very important', c: 'It is set against “an easy task.” The task is small, but the effect on the environment is big.' },
  'enthusiastic': { p: [2], m: 'excited and eager', c: 'Scarlett wants to “encourage students” to care more about recycling. She wants them excited about it.' },
  'surpass': { p: [2], m: 'to go beyond; to do better than', c: 'The next sentence says she “hoped this year would be even better.”' },
  'alarming': { p: [3], m: 'scary and worrying', c: 'This information “swept away her positive attitude.” News that wipes out a good mood is worrying.', lock: 'L1-5',
    hint: 'Read the rest of the sentence. What happens to Scarlett’s good mood right after she finds this information?' },
  'landfills': { p: [3], m: 'places where trash is buried in the ground', c: 'The sentence is about where trash ends up after people throw it away.' },
  'endeavor': { p: [4], m: 'a big effort or project', c: 'The words “this endeavor” point back to Scarlett’s plan. A plan that takes real work is an endeavor.' },
  'sponsor': { p: [4], m: 'the adult who leads and supports a club', c: 'Scarlett needs Mr. Rhomberg’s “approval” before the plan can happen. He is the adult in charge.' },
  'drive': { p: [5], m: 'an organized event to collect things for a cause', c: 'The dash explains it: a day when families “drop off unwanted electronics.”' },
  'promote': { p: [6], m: 'to spread the word about; to advertise', c: 'Paragraph 7 shows how they promote it: flyers, morning announcements, and a guest speaker.' },
  'graphics': { p: [6], m: 'drawings and designs', c: 'Juan Carlos is an artist, and his drawings will go on the flyers.' },
  'haul away': { p: [8], m: 'to carry off, usually in a big truck', c: 'The recycling company takes away all the electronics collected at the drive.' },
  'anticipation': { p: [8], m: 'excited or nervous waiting for something to happen', c: 'Everyone “waited,” hoping students would come to the event.' },
  'designated': { p: [9], m: 'chosen or set aside for a purpose', c: 'The electronics go to certain “places in the gymnasium” that were picked ahead of time.' }
};
FQ.weave.craft.lasting = [
  { id: 'last-intro', p: [1], find: 'As the new president of the school recycling club, Scarlett had played a big part in increasing awareness about the importance of recycling items properly.', k: 'C1', icon: '🔸', name: 'Comma After an Introduction', rep: 1,
    html: 'The sentence opens with an introductory phrase, <i>As the new president of the school recycling club</i>. A comma separates it from the main part of the sentence, which starts with <i>Scarlett</i>.',
    tryq: { q: 'Why is there a comma after “As the new president of the school recycling club”?', a: ['It separates an introductory phrase from the main sentence.', 'It separates items in a list.', 'It sets off a quotation.', 'It joins two complete sentences.'], c: 0, why: 'The opening phrase introduces Scarlett. The comma tells the reader the main sentence starts next.' } },
  { id: 'last-will', p: [3], find: 'the amount of e-waste that is created will only increase.', k: 'G9', icon: '🔮', name: 'Modal Verb: Will',
    html: '<b>Will</b> shows a <b>prediction</b>. The author predicts that as people keep replacing their electronics with newer ones, there will be more and more e-waste.',
    tryq: { q: 'In “the amount of e-waste that is created will only increase,” what does will show?', a: ['a prediction about what is going to happen', 'a rule that must be followed', 'advice about what someone should do', 'a wish about something that isn’t true'], c: 0, why: 'The author is predicting what is going to happen. Will = a prediction.' } },
  { id: 'last-idiom', p: [4], find: 'The next day at school, Scarlett was on a mission.', k: 'V4', icon: '🎨', name: 'Idiom',
    html: '<b>On a mission</b> is an idiom. Scarlett isn’t a spy or an astronaut! It means she is very focused on one goal.',
    tryq: { q: '“Scarlett was on a mission” means she was…', a: ['very determined to reach a goal', 'sent on a secret trip', 'lost and confused', 'in trouble at school'], c: 0, why: 'An idiom is a saying that isn’t meant word for word. The phrase “on a mission” means focused and determined.' } },
  { id: 'last-beamed', p: [4], find: 'Scarlett beamed as she saw her friend in the hallway.', k: 'V3', icon: '🌡️', name: 'Connotation',
    html: 'The author could have written <i>said</i>. Instead, <b>beamed</b> means smiled brightly. The word has a warm, positive connotation, so we know Scarlett is excited about her plan before she even explains it.',
    tryq: { q: 'Which word could replace “beamed” and keep the same happy feeling?', a: ['grinned', 'muttered', 'sighed', 'snapped'], c: 0, why: '“Grinned” means smiled widely, like “beamed.” The other words sound unhappy or annoyed.' } },
  { id: 'last-q', p: [4], find: 'How would you like to make your last year of middle school a real success?', k: 'G3', icon: '❓', name: 'Interrogative Mood', rep: 1,
    html: 'Scarlett asks Juan Carlos a question, so the verb is in the <b>interrogative mood</b>. She hooks him with a question before she explains her plan.',
    tryq: { q: '“How would you like to make your last year of middle school a real success?” Which verb mood is this?', a: ['interrogative', 'imperative', 'indicative', 'subjunctive'], c: 0, why: 'It asks a question and ends with a question mark. That is the interrogative mood.' } },
  { id: 'last-dash', p: [5], find: 'an e-waste drive—a day when students and their families could drop off unwanted electronics to be recycled.', k: 'C2', icon: '➖', name: 'Dash for an Explanation', rep: 2,
    html: 'The dash makes a strong break so the author can explain a new term. Right after <i>an e-waste drive</i>, the dash introduces what it means: a day to drop off old electronics.',
    tryq: { q: 'Why does the author use a dash after “an e-waste drive”?', a: ['to add an explanation of what the drive is', 'to show that someone is speaking', 'to separate items in a list', 'to show that words were left out'], c: 0, why: 'A dash makes a strong break. Here it introduces an explanation of the new term.' } },
  { id: 'last-pass', p: [7], find: 'Flyers were placed around the school, references were made during morning announcements', k: 'G1', icon: '🔁', name: 'Passive Voice', rep: 2,
    html: 'Who placed the flyers? The sentence doesn’t say. <i>Were placed</i> and <i>were made</i> are <b>passive voice</b>: the flyers and references receive the action. The author keeps the focus on what got done, not who did it. Zombie test: “were placed <i>by zombies</i>” works, so it’s passive.',
    tryq: { q: '“Flyers were placed around the school.” Why is this passive voice?', a: ['The flyers receive the action, and the doer is not named.', 'The flyers are doing the placing.', 'It gives a command.', 'It asks a question.'], c: 0, why: 'In passive voice the subject (flyers) receives the action, and the one doing it is often left out.' } },
  { id: 'last-time', p: [9], find: 'After several minutes, more people arrived.', k: 'W3', icon: '🌉', name: 'Time Transitions',
    html: 'Paragraph 9 moves fast with time words: <i>It wasn’t long before</i>, <i>After several minutes</i>, <i>Before long</i>. These transitions show the drive getting busier and busier.',
    tryq: { q: 'What kind of transition is “After several minutes”?', a: ['time order', 'contrast', 'example', 'cause and effect'], c: 0, why: 'It tells WHEN something happened, so it shows time order.' } },
  { id: 'last-list', p: [9], find: 'Phones, computers, keyboards, and TVs soon began piling up in huge stacks.', k: 'C1', icon: '🔸', name: 'Commas in a List',
    html: 'Commas separate the items in a list: phones, computers, keyboards, and TVs. The last comma, before <i>and</i>, is called the serial comma.',
    tryq: { q: 'Why are there commas in “Phones, computers, keyboards, and TVs”?', a: ['They separate items in a list.', 'They set off extra information.', 'They come after an introduction.', 'They join two sentences.'], c: 0, why: 'Four items are listed, so commas separate them.' } }
];

/* ================= A New Kind of Banknote (Session 2 / Days 4–5) =================
   Not marked: the "Although…" sentences in paragraphs 3 and 5 (Questions 1–2), the intaglio and star sentences
   (Question 5), all of paragraph 8 (Question 7), paragraph 9 (Questions 3 and 6), and the last paragraph (Question 4). */
FQ.weave.words.banknote = {
  'currency': { p: [1], m: 'the money a country uses', c: 'The first sentence talks about “paper money,” and the next sentence calls it currency.' },
  'prop': { p: [1], m: 'an object used in a movie or play', c: 'It comes “from a science-fiction movie.”' },
  'duplicate': { p: [1], m: 'to make an exact copy of', c: 'Paragraph 11 talks about the same idea: the “illegal copying of money.”' },
  'durable': { p: [2], m: 'strong and long-lasting', c: 'The next sentence shows it: a crumpled bill goes right back to its original shape.' },
  'polymer': { p: [2], m: 'a plastic-like material', c: 'The author defines it in the same sentence: “a plastic-like substance called polymer.”', lock: 'L2-5',
    hint: 'Read the whole sentence. Sometimes the author explains a new word right before it.' },
  'anti-fraud': { p: [4], m: 'made to stop cheating, like making fake money', c: '“Anti” means against. Fraud is cheating. An anti-fraud feature works against fakes.', lock: 'L2-5',
    hint: 'Break it into parts. “Anti” means against. What would a bill need to protect against?' },
  'intaglio': { p: [4], m: 'a raised texture printed on a bill that helps stop fakes', c: 'The sentence before describes the “unique texture” you feel with your fingers.', lock: 'L2-5',
    hint: 'Read the sentence before. What do your fingers feel on the bill?' },
  'transparent': { p: [5], m: 'clear; you can see through it', c: 'Two sentences later, you can see your hand “right through the clear strip!”' },
  'uncharted territory': { p: [5], m: 'something new that no one has tried before', c: 'The sentence starts with “Although.” The bill keeps some traditions, but it also does something brand new.', lock: 'L2-2',
    hint: 'The sentence starts with “Although.” What two ideas is it contrasting?' },
  'resemble': { p: [6], m: 'to look like', c: 'The next sentences show it: the bird seems to fly and the building spins, like a cartoon.' },
  'microprint': { p: [7], m: 'tiny printed text', c: 'The author defines it with commas: “microprint, or tiny text.” Micro means small.' },
  'ultraviolet': { p: [7], m: 'a kind of light our eyes can’t see', c: 'The sentence shortens it to “UV.” Ultra means beyond: this light is beyond violet, the last color we can see.' },
  'consulted': { p: [10], m: 'asked for advice or information', c: 'People who know about money, from “cashiers to counterfeit money experts,” were asked for their ideas.' },
  'circulation': { p: [10], m: 'being passed around and used by people every day', c: 'The bill is “now in circulation,” so people can spend it in stores.' },
  'denominations': { p: [10], m: 'the different values of bills, like $5, $10, or $20', c: 'The new $5 is one denomination. Other values will be redesigned too.' },
  'counterfeit': { p: [10], m: 'fake; copied illegally to trick people', c: 'Paragraph 11 defines it: counterfeiting is the “illegal copying of money.”' }
};
FQ.weave.craft.banknote = [
  { id: 'bank-however', p: [1], find: 'However, currency just took a huge step into the future, thanks to Australia.', k: 'W3', icon: '🌉', name: 'Contrast Transition', rep: 4,
    html: '<b>However</b> signals a contrast. The first sentence says paper money has been around for many years. <i>However</i> flips to what is new: Australia just took a huge step into the future.',
    tryq: { q: 'What does “However” show at the start of this sentence?', a: ['a contrast with the sentence before', 'an example of the sentence before', 'a result of the sentence before', 'the time order of events'], c: 0, why: 'However = contrast. Money that has been used for years (sentence 1) vs. a huge step into the future (sentence 2).' } },
  { id: 'bank-cond', p: [1], find: 'If you got the chance to see one of Australia’s new $5 banknotes, you might think it was a prop from a science-fiction movie.', k: 'G4', icon: '🔮', name: 'Conditional Mood',
    html: '“If … you <b>might</b> think” tells what could happen under a condition. That is the <b>conditional mood</b>. The author uses it to pull you in: imagine seeing this bill yourself.',
    tryq: { q: 'Which words signal the conditional mood in this sentence?', a: ['“If … might”', '“Banknotes, or paper money”', '“have been used”', '“took a huge step”'], c: 0, why: 'Conditional sentences use “if” for the condition and a word like “would,” “could,” or “might” for the result.' } },
  { id: 'bank-pass', p: [3], find: 'It was so unique that it was quickly nicknamed “money of the future.”', k: 'G1', icon: '🔁', name: 'Passive Voice', rep: 4,
    html: 'Who nicknamed the bill? The sentence doesn’t say. <i>Was nicknamed</i> is <b>passive voice</b>: the bill receives the action. Zombie test: “was quickly nicknamed <i>by zombies</i>” still works, so it’s passive.',
    tryq: { q: 'Is “it was quickly nicknamed” active or passive voice?', a: ['passive: the bill receives the action', 'active: the bill does the action', 'neither: it gives a command', 'neither: it asks a question'], c: 0, why: 'The bill didn’t do the nicknaming. People did, but they aren’t named. That’s passive voice.' } },
  { id: 'bank-seen', p: [6], find: 'Then the 5 appears again, only this time, it is seen backward, as if being viewed in a mirror.', k: 'G1', icon: '🔁', name: 'Passive Voice', rep: 5,
    html: '<i>It is seen</i> is <b>passive voice</b>. The number 5 doesn’t do the seeing. People see it, but the sentence doesn’t name them. The passive keeps the spotlight on the bill’s trick.',
    tryq: { q: 'In “it is seen backward,” who is doing the seeing?', a: ['the people looking at the bill (they aren’t named)', 'the number 5', 'the mirror', 'the bird'], c: 0, why: 'Passive voice: the subject (it, the 5) receives the action. The doers, the viewers, are left out.' } },
  { id: 'bank-add', p: [7], find: 'In addition to these changes, the $5 banknote also has microprint, or tiny text, in multiple locations.', k: 'W3', icon: '🌉', name: 'Addition Transition',
    html: '<b>In addition to</b> tells the reader that more of the same kind of thing is coming: one more new feature. Other addition transitions: <i>also, furthermore, another</i>.',
    tryq: { q: 'What does “In addition to these changes” tell the reader?', a: ['Another feature is coming.', 'The next idea disagrees.', 'This is the final point.', 'The next part happened long ago.'], c: 0, why: 'In addition = adding more. The author adds another feature: microprint.' } },
  { id: 'bank-commas', p: [7], find: 'One of the birds, as well as the note’s serial number and year of print, will glow when the bill is placed under ultraviolet, or UV, light.', k: 'C1', icon: '🔸', name: 'Commas Around Extra Info', rep: 5,
    html: 'Two pairs of commas! <i>As well as the note’s serial number and year of print</i> adds extra information, and <i>or UV</i> gives the short name for ultraviolet. Take the extra parts out and the sentence still works: “One of the birds will glow when the bill is placed under ultraviolet light.”',
    tryq: { q: 'Why are there commas around “or UV”?', a: ['They set off a short explanation of “ultraviolet.”', 'They separate items in a list.', 'They come after an introductory word.', 'They show that someone is speaking.'], c: 0, why: 'The words “or UV” give another name for ultraviolet light. Commas set it off like a pair of parentheses.' } }
];

/* ================= This Is AI + Should We Be Concerned about AI? (Session 3 / Days 6–7) =================
   Not marked: "This Is AI" paragraph 4 and the email/weather/self-driving/Watson/artists sentences (Questions 1, 5, 6);
   in Passage 2 the statistic, the San Jose quote, the copyright definition, Taplin's views, and the Cotton sentences
   (Questions 2, 5, 6, 7). Sentences that hint at the headings question (Question 4) or the sort (Question 3) stay locked. */
FQ.weave.words.thisai = {
  'probes': { p: [1], m: 'searches deeply through', c: 'AI looks through the Internet to find results for a search.' },
  'applicable': { p: [1], m: 'useful for what you need; fitting', c: 'A search engine is supposed to find results that match what you asked for.' },
  'enables': { p: [2], m: 'makes it possible for', c: 'With AI, machines are able to “use humanlike intelligence.”' },
  'execute': { p: [3], m: 'to carry out or do', c: 'Machine learning teaches computers how to do “specific tasks.”' },
  'traits': { p: [3], m: 'features or qualities', c: 'The program learns what each kind of plant looks like.' },
  'species': { p: [3], m: 'a kind of living thing', c: 'The program learns about each kind of plant so it can identify an unknown one.' },
  'comparable': { p: [3], m: 'similar; alike enough to compare', c: 'The program looks for a photo that matches the unknown plant. Compare is hiding inside the word.' },
  'analyze': { p: [4], m: 'to study something closely', c: 'The programs look closely at the data before they recommend anything.' },
  'navigate': { p: [5], m: 'to find the way from place to place', c: 'A self-driving car has to steer around the objects in its surroundings.' },
  'diagnose': { p: [6], m: 'to figure out what illness someone has', c: 'Doctors look at lab reports and symptoms, then decide on treatments.' },
  'assets': { p: [6], m: 'useful or valuable things', c: 'The next sentence shows how helpful the program is to doctors.', lock: 'L3-4',
    hint: 'Read the sentences before and after. How do the programs help doctors?' },
  'oncology': { p: [6], m: 'the study and treatment of cancer', c: 'Watson for Oncology helps doctors plan treatments. “-ology” means the study of something.' },
  'generative': { p: [7], m: 'able to make (generate) something new', c: 'The next sentence says this AI “generates” new content.' },
  'genres': { p: [7], m: 'kinds or styles, like rock, jazz, or country music', c: 'AI can make paintings in different styles and music in certain genres.' }
};
FQ.weave.craft.thisai = [
  { id: 'ai-intro', p: [1], find: 'When people use search engines, AI probes the Internet for applicable results.', k: 'C1', icon: '🔸', name: 'Comma After an Introduction', rep: 6,
    html: '<i>When people use search engines</i> sets up the situation. The comma tells you the main idea starts next: <i>AI probes the Internet</i>. Paragraph 1 uses this pattern three times in a row.',
    tryq: { q: 'Why is there a comma after “When people use search engines”?', a: ['It ends an introduction before the main part of the sentence.', 'It separates items in a list.', 'It sets off a quotation.', 'It joins two complete sentences.'], c: 0, why: 'The “When…” part introduces the situation. The comma marks where the main sentence begins.' } },
  { id: 'ai-semi', p: [2], find: 'With AI, computers can learn, plan, and solve problems; they can recognize images and process spoken languages.', icon: '⛓️', name: 'Semicolon',
    html: 'The <b>semicolon</b> (;) joins two complete sentences that are closely connected. Both halves list things computers can do with AI. A period would also be correct, but the semicolon keeps the two lists together.',
    tryq: { q: 'What does the semicolon do in this sentence?', a: ['It joins two closely connected complete sentences.', 'It starts a list.', 'It shows someone is speaking.', 'It ends a question.'], c: 0, why: '“With AI, computers can learn, plan, and solve problems” and “they can recognize images and process spoken languages” could each stand alone. The semicolon links them.' } },
  { id: 'ai-begin', p: [3], find: 'To begin, people feed large amounts of data into a computer program.', k: 'W3', icon: '🌉', name: 'Order Transition',
    html: '<b>To begin</b> tells you this is step 1 of a process. Watch for the next step: the paragraph continues with <i>Then</i>. Order transitions help readers follow how something works.',
    tryq: { q: 'Which word could replace “To begin” and keep the same meaning?', a: ['First', 'However', 'As a result', 'Finally'], c: 0, why: '“To begin” and “First” both show the first step in an order.' } },
  { id: 'ai-pass', p: [3], find: 'For instance, to create a plant identifier program, photographs of labeled plants are fed into the computer.', k: 'G1', icon: '🔁', name: 'Passive Voice', rep: 6,
    html: '<i>Photographs … are fed into the computer.</i> Who feeds them? The sentence doesn’t say. That is <b>passive voice</b>: the photographs receive the action. Zombie test: “are fed into the computer <i>by zombies</i>” still works, so it’s passive.',
    tryq: { q: 'Is “photographs of labeled plants are fed into the computer” active or passive voice?', a: ['passive: the photographs receive the action', 'active: the photographs do the action', 'neither: it gives a command', 'neither: it asks a question'], c: 0, why: 'The photographs don’t do the feeding. People do, but they aren’t named. That’s passive voice.' } },
  { id: 'ai-deep', p: [5], find: 'Some AI programs use a form of machine learning known as “deep” learning.', icon: '❝', name: 'Quotation Marks for a Special Term',
    html: 'No one is speaking here. The quotation marks around <b>“deep”</b> show it is a special name for one kind of machine learning. The next sentence explains what it means.',
    tryq: { q: 'Why is “deep” in quotation marks?', a: ['It is a special name for a kind of machine learning.', 'Someone is saying the word out loud.', 'It is the title of a book.', 'The word is spelled in an unusual way.'], c: 0, why: 'Quotation marks can point out a special term. The author then explains what deep learning is.' } },
  { id: 'ai-assets', p: [6], find: 'Such AI programs are valuable assets for doctors.', k: 'V3', icon: '💬', name: 'Connotation', lock: 'L3-4',
    html: '<b>Valuable assets</b> has a positive connotation. The author could have written “tools,” but “valuable assets” makes the programs sound worth a lot. Word choice like this shows how an author feels about a topic.',
    tryq: { q: 'Which word has a negative connotation instead?', a: ['burdens', 'treasures', 'helpers', 'resources'], c: 0, why: 'A burden is something heavy you have to carry. The other words sound helpful or valuable.' } },
  { id: 'ai-will', p: [7], find: 'Then, when prompted, it will create its own original story based on Twain’s writing style and characteristics.', k: 'G9', icon: '📏', name: 'Modal Verb: will', lock: 'L3-3',
    html: '<b>Will create</b> tells what the program is going to do after it gets a prompt. The modal verb <i>will</i> shows something that is going to happen.',
    tryq: { q: 'What does “will” show in “it will create its own original story”?', a: ['something that is going to happen', 'a rule that must be followed', 'advice about what someone should do', 'a wish about something that isn’t true'], c: 0, why: 'Will = something that is going to happen. Once the AI gets a prompt, it creates a story.' } }
];

FQ.weave.words.concerned = {
  'govern': { p: [1], m: 'to control with rules or laws', c: 'The law is meant to control how AI is used. The next sentence calls these rules “guidelines.”' },
  'policymakers': { p: [1], m: 'people in government who make rules and plans', c: 'Break it apart: policy (a plan or rule) + makers. They are writing “similar guidelines.”' },
  'crucial': { p: [1], m: 'very important', c: 'The author is about to list the important issues, one section at a time.' },
  'distinguish': { p: [2], m: 'to tell the difference between', c: 'Chatbots can’t tell “reliable facts” apart from “flawed reports.”' },
  'flawed': { p: [2], m: 'having mistakes', c: 'Flawed reports are the opposite of “reliable facts.”' },
  'invalid': { p: [2], m: 'not true or not correct', c: 'Because chatbots can’t tell good facts from bad ones, some of their information is wrong.' },
  'drawback': { p: [2], m: 'a problem or downside', c: 'The study was about something bad that AI can do.' },
  'mislead': { p: [2], m: 'to make someone believe something that is not true', c: '“Mis-” means wrong or badly. The articles could lead people to wrong ideas.' },
  'mimic': { p: [3], m: 'to copy or imitate', c: 'An AI tune might sound like “a popular song.”' },
  'licenses': { p: [4], m: 'official permission to use something, often paid for', c: 'Licenses would “protect artists” when AI uses their work.' },
  'compose': { p: [5], m: 'to write or create', c: 'Students used AI programs to make their reports for them.' },
  'suspicious': { p: [6], m: 'seeming wrong or not to be trusted', c: 'Teachers look for clues that something is off.' },
  'detecting': { p: [6], m: 'noticing or discovering', c: 'Teachers search for clues to “detect” AI writing.' }
};
FQ.weave.craft.concerned = [
  { id: 'con-however', p: [2], find: 'However, chatbots get their information from the Internet, and they cannot distinguish between reliable facts and flawed reports.', k: 'W3', icon: '🌉', name: 'Contrast Transition',
    html: 'The sentence before praises chatbots: their abilities “keep improving.” <b>However</b> flips to the problem: they can’t tell good facts from bad ones.',
    tryq: { q: 'What does “However” show here?', a: ['a contrast with the sentence before', 'an example of the sentence before', 'the next step in a process', 'a final conclusion'], c: 0, why: 'However = contrast. Improving abilities (good) vs. not telling facts from flawed reports (bad).' } },
  { id: 'con-result', p: [2], find: 'As a result, a chatbot’s articles may include invalid information.', k: 'W3', icon: '🌉', name: 'Cause-and-Effect Transition', rep: 7,
    html: '<b>As a result</b> shows an effect. Cause: chatbots can’t tell reliable facts from flawed reports. Effect: their articles may include wrong information.',
    tryq: { q: 'What does “As a result” show at the start of this sentence?', a: ['an effect of the sentence before', 'a contrast with the sentence before', 'an example of the sentence before', 'the first step in a list'], c: 0, why: 'The sentence before gives the cause (chatbots can’t tell good facts from bad ones). This sentence gives the effect.' } },
  { id: 'con-appos', p: [4], find: 'Jonathan Taplin, film producer, author, and former director of the Annenberg Innovation Lab, is against such use of AI.', k: 'C1', icon: '🔸', name: 'Commas Around Extra Info', lock: 'L3-2',
    html: 'Everything between the first and last commas tells who Jonathan Taplin is. Take it out and the sentence still works: “Jonathan Taplin is against such use of AI.” The extra information shows why his opinion matters.',
    tryq: { q: 'Why are there commas around “film producer, author, and former director of the Annenberg Innovation Lab”?', a: ['They set off extra information about who Taplin is.', 'They show that Taplin is speaking.', 'They come after an introductory word.', 'They join two complete sentences.'], c: 0, why: 'The words describe Taplin. Commas set them off like a pair of parentheses.' } },
  { id: 'con-must', p: [6], find: 'Teachers must search for clues, such as suspicious references, to detect it.', k: 'G9', icon: '📏', name: 'Modal Verb: must', rep: 7,
    html: '<b>Must</b> shows something that is required. Teachers have no choice: AI writing is hard to spot, so they have to look for clues.',
    tryq: { q: 'What does “must” show in “Teachers must search for clues”?', a: ['something that is required', 'something that is going to happen', 'advice that is a good idea', 'a wish about something that isn’t true'], c: 0, why: 'Must = a requirement. To catch AI writing, teachers have to search for clues.' } },
  { id: 'con-robs', p: [6], find: 'In addition, Cotton warns students that cheating robs them of the chance to learn key skills they will later need.', k: 'V4', icon: '✨', name: 'Figurative Language',
    html: 'Cheating can’t really steal anything. <b>Robs them of the chance</b> is figurative: it means cheating takes away the chance to learn. “Robs” makes the loss sound like a crime done to the student.',
    tryq: { q: 'What does “cheating robs them of the chance to learn” mean?', a: ['Cheating takes away the chance to learn.', 'Someone steals students’ homework.', 'Cheating gives students more chances.', 'Students learn to rob people.'], c: 0, why: 'It isn’t literal. Like a thief, cheating takes something valuable away: the chance to learn skills.' } },
  { id: 'con-end', p: [7], find: 'Laws to guide such powerful technology are necessary.', k: 'W5', icon: '🏁', name: 'Concluding Statement', lock: 'L3-2',
    html: 'The last sentence of an argument often restates the claim in a strong, short way. This one tells you what the whole article has been arguing for.',
    tryq: { q: 'Why does the article end with this sentence?', a: ['to restate the author’s main argument', 'to add a new example', 'to tell a story about a student', 'to ask the reader a question'], c: 0, why: 'A concluding statement wraps up by restating the claim. Each section was a reason for it.' } }
];

/* ================= Taking on Water (Writing Day 4 / Days 8–9) =================
   Not marked: paragraph 5's first sentence, paragraph 6's first two sentences, paragraph 12's second sentence, and
   "Ahoy, matey!" (answer choices in Questions 1–3). "buoyant" stays locked until Question 2 is answered. */
FQ.weave.words.water = {
  'resembled': { p: [1], m: 'looked like', c: 'The front of the truck looked like the front of a boat.' },
  'bow': { p: [1], m: 'the front part of a boat', c: 'The sentence compares it to “the front of the truck.”' },
  'amphibious': { p: [2], m: 'able to go on land and in water', c: 'Dad explains it right away: it “can drive on land and in water.”' },
  'buoyant': { p: [6], m: 'able to float', c: 'The next sentence says attaching the boat means the go-kart “should float.”', lock: 'L4-2',
    hint: 'Use the Context Clue Sandwich: read the sentence before, the sentence with the word, and the sentence after.' },
  'rotate': { p: [7], m: 'to turn around in a circle', c: 'Wheels turn around and around. The wheel wells give them room to do that.' },
  'sealant': { p: [9], m: 'a material that closes up gaps so water can’t get in', c: 'They cover the cut parts so the boat won’t leak. “Seal” is hiding inside the word.' },
  'watertight': { p: [10], m: 'closed so tightly that no water can get in', c: 'Two words in one: water + tight. The sealant keeps water out of the hole.' },
  'column': { p: [10], m: 'a tall post or rod', c: 'The steering wheel sits on a post that goes down through a hole in the boat.' },
  'modified': { p: [12], m: 'changed', c: 'Emma and Dad “finished making the changes” to the go-kart.' },
  'launched': { p: [13], m: 'pushed off quickly into', c: 'Emma drives off the boat ramp and into the lake.' },
  'wobbled': { p: [13], m: 'rocked or shook from side to side', c: 'Emma holds her breath until she is sure it is floating, so it wasn’t steady at first.' }
};
FQ.weave.craft.water = [
  { id: 'wat-churn', p: [1], find: 'The front of the truck resembled the bow of a boat, and a propeller on its rear churned through the water.', k: 'W4', icon: '🎯', name: 'Precise Verb', rep: 8,
    html: 'The author could have written that the propeller <i>moved</i> through the water. <b>Churned</b> is more precise: you can picture the water being stirred up hard and fast.',
    tryq: { q: 'Why is “churned” a better choice than “moved”?', a: ['It shows the water being stirred up hard.', 'It is a shorter word.', 'It shows the propeller was broken.', 'It is the only word that rhymes.'], c: 0, why: 'Precise verbs paint a picture. Churning water is rough and foamy, which “moved” doesn’t show.' } },
  { id: 'wat-if', p: [4], find: 'If you research how to make an amphibious vehicle and write up a plan, I bet we could do it,', k: 'G4', icon: '🔮', name: 'Conditional Mood', rep: 8,
    html: 'Dad sets a condition: <b>if</b> Emma does the research and writes a plan, they <b>could</b> build it. That is the <b>conditional mood</b>: what could happen if something else happens first.',
    tryq: { q: 'Which words signal the conditional mood in Dad’s sentence?', a: ['“If … could”', '“write up”', '“said Dad”', '“an amphibious vehicle”'], c: 0, why: 'Conditional sentences use “if” for the condition and a word like “would,” “could,” or “might” for the result.' } },
  { id: 'wat-then', p: [5], find: 'Then she wrote out a plan to change her go-kart into a floating, driving vehicle.', k: 'W3', icon: '🌉', name: 'Order Transition', rep: 9,
    html: '<b>Then</b> shows the next step in time order: first Emma watched videos, then she wrote a plan. Your paragraph can use order words too: <i>first, next, then, after that, finally</i>.',
    tryq: { q: 'What kind of transition is “Then”?', a: ['time order', 'contrast', 'example', 'cause and effect'], c: 0, why: '“Then” tells what happened next, so it shows time order.' } },
  { id: 'wat-after', p: [12], find: 'After Emma and Dad finished making the changes to the go-kart, Emma took her first ride in it.', k: 'C1', icon: '🔸', name: 'Comma After an Introduction', rep: 9,
    html: '<i>After Emma and Dad finished making the changes to the go-kart</i> tells when. The comma marks where the main sentence starts: <i>Emma took her first ride in it</i>.',
    tryq: { q: 'Why is there a comma after “to the go-kart”?', a: ['It ends an introduction before the main part of the sentence.', 'It separates items in a list.', 'It shows that Emma is speaking.', 'It sets off the name of a person.'], c: 0, why: 'The “After…” part introduces when it happened. The comma tells the reader the main sentence is next.' } },
  { id: 'wat-breath', p: [13], find: 'The go-kart wobbled as Emma launched into the water, and she held her breath until she was sure that her go-kart was floating and the propeller was turning.', icon: '🫣', name: 'Showing a Feeling',
    html: 'The author never writes “Emma was nervous.” Instead she <b>held her breath</b> until she was sure the go-kart was floating. Showing a feeling through actions lets readers figure it out.',
    tryq: { q: 'How does Emma most likely feel as she launches into the water?', a: ['nervous', 'bored', 'angry', 'sleepy'], c: 0, why: 'People hold their breath when they are nervous and waiting to see what happens.' } }
];

/* ================= Dulce et Decorum Est (Session 8 / Day 10) =================
   Stanza 1 is not marked: nearly every line is an answer choice (Questions 3 and 5). The stanza 3 tense shift,
   the "If … you" lines, and "the old Lie" stay locked until Questions 2, 4, and 6 are answered. */
FQ.weave.words.dulce = {
  'beggars': { st: [1], m: 'very poor people who ask strangers for money or food', c: 'Picture someone very poor, bent under a heavy sack.' },
  'hags': { st: [1], m: 'ugly old women (an insult)', c: 'The soldiers are coughing like old, sick women.' },
  'sludge': { st: [1], m: 'thick, wet mud', c: 'The soldiers are walking through it, and it makes them curse.' },
  'blood-shod': { st: [1], m: 'with feet covered in blood instead of shoes', c: '“Many had lost their boots,” so their bare feet are bloody. “Shod” means wearing shoes.', lock: 'L8-3',
    hint: 'Break it into parts: blood + shod. “Shod” means wearing shoes. Read the line before it.' },
  'gas-shells': { st: [1], m: 'bombs that let out poison gas', c: 'Stanza 2 begins with the gas attack.' },
  'ecstasy': { st: [2], m: 'a wild, overwhelming feeling (here, panic, not joy)', c: 'The men are fumbling to get their helmets on during a gas attack. Usually ecstasy means great joy, but not here.' },
  'fumbling': { st: [2], m: 'handling something clumsily, in a hurry', c: 'The next line describes the soldiers fitting their “clumsy helmets.”' },
  'lime': { st: [2], m: 'a chemical that burns skin', c: 'It is paired with fire: the man moves as if something is burning him.' },
  'panes': { st: [2], m: 'sheets of glass, like in a window', c: 'The speaker is looking through his gas mask’s glass eyepieces.' },
  'guttering': { st: [3], m: 'flickering like a candle that is about to go out', c: 'It is listed with “choking” and “drowning.” The man is dying.' },
  'smothering': { st: [4], m: 'choking; making it hard to breathe', c: 'It describes dreams that feel like the gas attack.' },
  'writhing': { st: [4], m: 'twisting in pain', c: 'The man’s eyes are moving wildly as he suffers.' },
  'jolt': { st: [4], m: 'a sudden, hard bump', c: 'The wagon bounces as it moves, and each bump hurts the man.' },
  'vile': { st: [4], m: 'disgusting; very bad', c: 'It describes sores that can never be cured.' },
  'zest': { st: [4], m: 'great excitement and energy', c: 'People tell the old saying eagerly, with “high” zest.' },
  'ardent': { st: [4], m: 'eager; full of strong feeling', c: 'The children want glory very badly: “desperate glory.”', lock: 'L8-6',
    hint: 'Read the whole line. What do these children want, and how much do they want it?' }
};
FQ.weave.craft.dulce = [
  { id: 'dul-tense', st: [2], find: 'But someone still was yelling out and stumbling', k: 'G8', icon: '⏳', name: 'Verb Tense', rep: 10,
    html: '<b>Was yelling</b> and <b>stumbling</b> are past tense with <i>-ing</i>: actions that kept going for a while in the past. Stanza 2 tells the whole gas attack in the past. Watch for a change in tense later in the poem.',
    tryq: { q: 'When does “someone still was yelling out and stumbling” happen?', a: ['in the past, over a stretch of time', 'right now, as the speaker talks', 'in the future', 'every day, as a habit'], c: 0, why: '“Was yelling” is past tense with -ing. It shows an action that kept going in the past.' } },
  { id: 'dul-fire', st: [2], find: 'And flound\'ring like a man in fire or lime.', k: 'V4', icon: '✨', name: 'Simile',
    html: 'The man struggles <b>like a man in fire or lime</b>, both of which burn. The simile helps you picture the pain of the gas. Also notice <i>flound’ring</i>: the apostrophe takes out a letter (floundering) so the line keeps its rhythm.',
    tryq: { q: 'What two things does this simile compare?', a: ['the man in the gas and a man who is burning', 'the soldiers and a fire truck', 'the helmets and the lime', 'the mud and the sea'], c: 0, why: 'A simile uses “like” or “as.” The man caught in the gas is compared to a man in fire or lime.' } },
  { id: 'dul-sea', st: [2], find: 'Dim through the misty panes and thick green light, As under a green sea, I saw him drowning.', k: 'V4', icon: '✨', name: 'Imagery and Simile', rep: 10,
    html: 'The speaker sees the attack through his gas mask’s foggy glass and the green gas. It looks <b>as</b> if the man is <b>under a green sea</b>. The gas fills his lungs, so “drowning” is almost true.',
    tryq: { q: 'Why does the speaker say he saw the man “As under a green sea”?', a: ['Through the mask and the green gas, the man looks like he is drowning underwater.', 'The battle is happening on a beach.', 'The man fell into the ocean.', 'The speaker is dreaming about a vacation.'], c: 0, why: 'The green gas and foggy mask glass make the scene look underwater, and the man can’t breathe. “As” makes it a simile.' } },
  { id: 'dul-now', st: [3], find: 'He plunges at me, guttering, choking, drowning.', k: 'G8', icon: '⏳', name: 'A Shift in Tense for Effect', lock: 'L8-2',
    html: 'Stanza 2 was in the past (<i>I saw him drowning</i>). Stanza 3 jumps to the present: he <b>plunges</b>. The attack is over, but in the speaker’s dreams it is still happening right now. This shift is on purpose.',
    tryq: { q: 'Which verb is in the present tense?', a: ['plunges', 'saw', 'marched', 'cursed'], c: 0, why: '“Plunges” is happening now. The others happened in the past.' } },
  { id: 'dul-if', st: [4], find: 'If in some smothering dreams, you too could pace', k: 'G4', icon: '🔮', name: 'Conditional Mood', lock: ['L8-4', 'L9-1'],
    html: 'Stanza 4 is one long conditional sentence: <b>If</b> you could see and hear what he did, you <b>would</b> not tell the old saying. The speaker now talks to “you.”',
    tryq: { q: 'Which words signal the conditional mood in stanza 4?', a: ['“If … could … would”', '“My friend”', '“the old Lie”', '“Pro patria mori”'], c: 0, why: 'If = the condition. Could and would = what might happen.' } },
  { id: 'dul-lie', st: [4], find: 'The old Lie: Dulce et decorum est', k: 'C6', icon: '🔠', name: 'Capitalization for Emphasis', lock: ['L8-6', 'L9-3'],
    html: 'Usually “lie” isn’t capitalized. Owen writes <b>Lie</b> with a capital L, like a name, as if it is one famous lie everyone has heard. The capital letter makes it hit harder.',
    tryq: { q: 'Why is “Lie” capitalized here?', a: ['to make it stand out as one famous lie', 'because it starts a sentence', 'because it is a person’s name', 'because it is a place'], c: 0, why: 'It is in the middle of the line and isn’t a name. The capital is for emphasis.' } }
];

/* ================= Who’s for the Game? (Session 9 / Day 11; also Writing Day 10) =================
   One stanza, so entries say "the poem". Not marked: the "game" and "crutch" lines and "give his country a hand"
   (Question 5 answer choices), and every line quoted in Writing Day 10's evidence question. */
FQ.weave.words.pope = {
  'grip': { st: [1], m: 'to hold on tightly', c: 'The speaker asks who will hold on and take on the job.' },
  'lads': { st: [1], m: 'boys or young men (a friendly, informal word)', c: 'The poem is calling young men to join: “Come along, lads.”' },
  'eagerly': { st: [1], m: 'with excitement; really wanting to', c: 'Eager means excited to do something. The -ly tells how he shoulders the gun.', lock: 'L9-6',
    hint: 'Find the smaller word inside: eager. Then read the whole line.' },
  'shoulders': { st: [1], m: 'lifts onto his shoulder and carries', c: 'You carry a gun on your shoulder. Here “shoulders” is an action, not a body part.' },
  'pursue': { st: [1], m: 'to follow or go after', c: 'There is “only one course,” one path, to follow.' }
};
FQ.weave.craft.pope = [
  { id: 'pop-come', st: [1], where: 'the poem', find: 'Come along, lads –', k: 'G3', icon: '🎭', name: 'Imperative Mood', rep: 11,
    html: 'After many questions, the poem switches to a command: <b>Come along, lads</b>. That is the <b>imperative mood</b>. The speaker isn’t asking anymore; she is telling young men what to do.',
    tryq: { q: '“Come along, lads.” Which verb mood is this?', a: ['imperative', 'interrogative', 'conditional', 'subjunctive'], c: 0, why: 'It gives a command, so it is the imperative mood. Most of the poem before this line is in the interrogative mood (questions).' } },
  { id: 'pop-picnic', st: [1], where: 'the poem', find: 'Who knows it won’t be a picnic – not much-', k: 'V4', icon: '✨', name: 'Idiom', rep: 11,
    html: '<b>It won’t be a picnic</b> is an idiom: it means something won’t be easy or fun. No one thinks war is a picnic. The joking “not much” makes the danger sound small.',
    tryq: { q: 'What does “it won’t be a picnic” mean?', a: ['It won’t be easy.', 'There won’t be any food.', 'It will happen outdoors.', 'It will be a party.'], c: 0, why: 'An idiom isn’t meant word for word. “Not a picnic” means hard or unpleasant.' } }
];
FQ.weave.craft.dulce.push(
  { id: 'dul-friend', st: [4], find: 'My friend, you would not tell with such high zest', k: 'C1', icon: '🔸', name: 'Comma for Direct Address', lock: ['L8-4', 'L9-1'],
    html: 'The speaker talks straight to someone: <b>My friend</b>. A comma sets off the name or title of the person being spoken to, the same as “Sam, come here.”',
    tryq: { q: 'Why is there a comma after “My friend”?', a: ['It sets off the person being spoken to.', 'It separates items in a list.', 'It joins two complete sentences.', 'It shows a word was left out.'], c: 0, why: 'When a speaker talks directly to someone, a comma separates that person’s name or title from the rest of the sentence.' } }
);

/* ================= Guardians of the Great Lakes (Research Lab / Day 23; teacher-made) =================
   Day 25 (Dress Rehearsal) reads this article again in Test-Day Mode (all help off). Even so, no Craft Lens line here
   touches a Lights on the Lake question: not the "characteristic" sentence, the purpose of "A Brighter Beam", the
   keepers' night work, or the dates that order "Help from the Shore". Word Help only defines words. The paraphrase
   sentence in paragraph 3 (Research Lab Question 3) isn't marked. */
FQ.weave.words.lights = {
  'reefs': { p: [1], m: 'lines of rock or sand just under the water’s surface', c: 'They are “hidden” and they wreck ships, so they must be hard to see.' },
  'landmark': { p: [2], m: 'something easy to see that helps people know where they are', c: 'Sailors could “recognize” the tower during the day.' },
  'prisms': { p: [3], m: 'pieces of glass that bend light', c: 'The rings of prisms “bend” the light into one beam.' },
  'horizon': { p: [3], m: 'the line far away where the sky seems to meet the land or water', c: 'It is “more than 20 miles away,” as far as you can see.' },
  'adopted': { p: [3], m: 'began to use', c: 'Lighthouses around the world took up the new design.' },
  'wicks': { p: [4], m: 'the strings in a lamp or candle that burn', c: 'Keepers “trimmed” them so the oil lamps would burn well.' },
  'agency': { p: [5], m: 'a government office in charge of one kind of job', c: 'The Life-Saving Service was its own “government agency” with crews and stations.' },
  'historic': { p: [7], m: 'important in history; old and worth remembering', c: 'These lighthouses are old, and visitors come to explore them.' }
};
FQ.weave.craft.lights = [
  { id: 'lig-long', p: [1], find: 'Long before GPS and radar, sailors on the Great Lakes faced a serious danger every time the sun went down.', k: 'C1', icon: '🔸', name: 'Comma After an Introduction', rep: 23,
    html: '<i>Long before GPS and radar</i> sets the time. The comma tells you the main sentence starts next: <i>sailors on the Great Lakes faced a serious danger</i>.',
    tryq: { q: 'Why is there a comma after “Long before GPS and radar”?', a: ['It ends an introduction before the main part of the sentence.', 'It separates items in a list.', 'It sets off a quotation.', 'It joins two complete sentences.'], c: 0, why: 'The opening phrase tells when. The comma marks where the main sentence begins.' } },
  { id: 'lig-est', p: [5], find: 'In 1878, the United States Life-Saving Service was established as its own government agency.', k: 'G1', icon: '🔁', name: 'Passive Voice', rep: 23,
    html: 'Who established the Life-Saving Service? The sentence doesn’t say. <i>Was established</i> is <b>passive voice</b>: the Service receives the action. Passive voice is common when the doer doesn’t matter or isn’t known.',
    tryq: { q: 'Is “the United States Life-Saving Service was established” active or passive voice?', a: ['passive: the Service receives the action', 'active: the Service does the action', 'neither: it gives a command', 'neither: it asks a question'], c: 0, why: 'The Service didn’t do the establishing. Someone else did, and they aren’t named. That is passive voice.' } },
  { id: 'lig-surf', p: [5], find: 'Crews of “surfmen” lived at stations along the coasts and rowed out in small boats to rescue people from wrecks, often in terrible weather.', icon: '❝', name: 'Quotation Marks for a Special Term',
    html: 'No one is speaking. The quotation marks around <b>“surfmen”</b> show it is a special name for these rescuers, people who rowed out through the surf.',
    tryq: { q: 'Why is “surfmen” in quotation marks?', a: ['It is a special name for the rescue crews.', 'Someone is saying the word out loud.', 'It is the title of a book.', 'The author thinks the word is wrong.'], c: 0, why: 'Quotation marks can point out a special term. The rest of the sentence explains what surfmen did.' } },
  { id: 'lig-caps', p: [7], find: 'Apostle Islands National Lakeshore, which includes 21 islands in Lake Superior, has the largest collection of lighthouses in the National Park System.', k: 'C6', icon: '🔠', name: 'Capitalizing Names', lock: 'L13-8',
    html: '<b>Apostle Islands National Lakeshore</b>, <b>Lake Superior</b>, and <b>National Park System</b> are names of specific places and groups, so every main word is capitalized. The words <i>islands</i> and <i>lighthouses</i> are general, so they stay lowercase.',
    tryq: { q: 'Why is “islands” lowercase in “includes 21 islands”?', a: ['It is a general word, not part of a name.', 'It comes after a number.', 'It is plural.', 'It is in the middle of a sentence, and no words there are capitalized.'], c: 0, why: 'Only names of specific places are capitalized. “21 islands” is general; “Apostle Islands” is a name.' } }
];

/* ================= The Night the Light Stood Still (Session 16 / Dress Rehearsal story; teacher-made) =================
   Off during the Dress Rehearsal (Test-Day Mode). In the full session, nothing marked is a sentence a question quotes,
   the figurative-language card waits until Question 1 (“Steady as a heartbeat”) is answered, and the paragraph 6 card
   (about telling one light from another) waits until the both/only sort is answered. */
FQ.weave.words.keeper = {
  'oilskin': { p: [2], m: 'a coat made waterproof with oil', c: 'Papa pulls it on before going out into a storm.' },
  'reef': { p: [2], m: 'a line of rock just under the water’s surface', c: 'A ship that loses sight of the light will “run onto” it, so it is a danger in the water.' },
  'clockwork': { p: [4], m: 'gears and springs that make something move on its own', c: 'The machine turns the lens “every night” without anyone pushing it.' },
  'shuddered': { p: [5], m: 'shook suddenly', c: 'Right after a “sharp crack,” the lens shakes and stops.' },
  'spiral': { p: [4], m: 'winding around and around as it goes up', c: 'Papa “climbed” these stairs to the lantern room at the top of a round tower.' },
  'cluster': { p: [10], m: 'a small group of things close together', c: 'The “tiny lights” are bunched together: the lights of one ship.' }
};
FQ.weave.craft.keeper = [
  { id: 'kee-howl', p: [1], find: 'The wind had been howling around Sand Rock Light since supper, and by nine o’clock the whole tower seemed to shudder with every gust.', k: 'V4', icon: '🌬️', name: 'Personification', lock: 'L16-1',
    html: 'Wind can’t really howl, and a tower can’t shudder. Giving them human or animal actions is <b>personification</b>. It makes the storm feel alive and scary.',
    tryq: { q: 'What does “the wind had been howling” help the reader picture?', a: ['a loud, wild storm', 'a wolf near the lighthouse', 'a quiet evening', 'Papa calling for Nell'], c: 0, why: 'The wind isn’t an animal. “Howling” shows how loud and wild it is.' } },
  { id: 'kee-crack', p: [5], find: 'Then, just after ten, Nell heard a sharp crack.', k: 'C1', icon: '🔸', name: 'Commas Around an Opening Time',
    html: '<i>Then</i> and <i>just after ten</i> come before the main sentence, <i>Nell heard a sharp crack</i>. Commas set off each opening part, so the reader knows when the main action starts.',
    tryq: { q: 'Which words are the main sentence?', a: ['Nell heard a sharp crack', 'Then, just after ten', 'just after ten, Nell', 'Then, Nell'], c: 0, why: 'It has a subject (Nell) and a verb (heard). The words before the commas only tell when.' } },
  { id: 'kee-might', p: [6], find: 'Without its flash, the captain of the Marquette might mistake Sand Rock for a different light, or might not recognize it at all.', k: 'G9', icon: '📏', name: 'Modal Verb: Might', lock: 'L16-5',
    html: '<b>Might</b> shows something that is possible but not certain. Nell doesn’t know what will happen. She is picturing two dangers that could happen.',
    tryq: { q: 'Why does the author use “might” instead of “will”?', a: ['The danger is possible, not certain.', 'The danger already happened.', 'It is a command.', 'The captain is sure of the way.'], c: 0, why: '“Might” = it could happen. “Will” would mean it is sure to happen.' } },
  { id: 'kee-said', p: [11], find: '“That’s for you,” Papa said, resting his hand on her shoulder.', icon: '❝', name: 'Punctuating Dialogue',
    html: 'The comma goes <b>inside</b> the closing quotation mark, before <i>Papa said</i>. A second comma separates the extra detail about what Papa does.',
    tryq: { q: 'Where does the comma go after the spoken words?', a: ['inside the closing quotation mark', 'outside the closing quotation mark', 'before the opening quotation mark', 'no comma is needed'], c: 0, why: 'In American English, the comma before a speaker tag goes inside the quotation marks: “That’s for you,” Papa said.' } }
];

/* ================= Skill lessons for 📘 Teach me and the quick lesson after a miss =================
   Each one teaches the move with a DIFFERENT example, so it never gives away the answer. */
FQ.weave.skills = {
  theme: { icon: '🌱', name: 'Theme', words: ['theme', 'develop'],
    how: 'A theme is a lesson about life that the <b>whole</b> text teaches, not just one event. Ask three questions: What problem do the characters face? How do they respond? What does that teach about people?',
    ex: '<i>A girl fails her first piano recital. She practices every day for a year, and at the next recital she plays her best.</i>', exNote: 'Problem → response → theme: hard work after a failure leads to growth.' },
  repetition: { icon: '🔂', name: 'Repetition', words: ['repetition', 'effect'],
    how: 'When an author repeats words or sentences, it’s on purpose. Repetition is a spotlight. Look at what comes right <b>before</b> each repeat. That’s the idea the author wants you to notice.',
    ex: '<i>She checked the lock. She checked it again. She checked it a third time.</i>', exNote: 'The repeats show she is nervous, without ever using the word “nervous.”' },
  effect: { icon: '🎭', name: 'Author’s Effect', words: ['effect', 'impact'],
    how: 'Effect = how the author wants <b>you</b> to react: laugh, worry, feel sad, or be surprised. Look closely at word choice. Words of loss make readers sad. Words of danger build worry. Words far too big for the situation usually mean the author is joking.',
    ex: '<i>My little brother’s room is a disaster zone that no human has ever survived.</i>', exNote: 'No one is really in danger. The huge words make it funny.' },
  evidence: { icon: '🔍', name: 'Matching Evidence', words: ['evidence', 'select two'],
    how: 'Read the question’s idea word by word. The right quote proves <b>that exact idea</b>. Other quotes may be true details from the text, but they prove something else. That’s the Wrong Scope trap.',
    ex: 'Idea: <i>Maya is nervous about the test.</i><br>✅ “Maya tapped her pencil and kept checking the clock.”<br>❌ “Maya sat in the second row.”', exNote: 'Both are true, but only the first one proves she is nervous.' },
  context: { icon: '🔎', name: 'Context Clues', gym: 'V1', words: ['clue', 'as it is used in'],
    how: 'Don’t skip a hard word. Read the sentence before, the sentence with the word, and the sentence after. Hunt for clue words: <b>time</b> words (soon, later, by tomorrow), <b>opposites</b> (but, however), or <b>examples</b>. Then plug your meaning back in to check it.',
    ex: '<i>The old bridge was precarious. It swayed and creaked every time a car drove over it.</i>', exNote: 'Swaying and creaking are clues: precarious means unsafe, likely to fall.' },
  character: { icon: '🤝', name: 'Character Clues', words: ['character', 'reveal'],
    how: 'What characters say and do <b>reveals</b> who they are. Ask: What does this line show about how the character thinks or feels? For two-part questions, pick quotes that prove <b>every</b> part of your Part A answer.',
    ex: '<i>Jordan smiled and said, “No problem,” but he slammed his locker shut.</i>', exNote: 'His words say one thing and his actions say another. He is actually upset.' },
  mood: { icon: '🌅', name: 'Mood', words: ['mood', 'shift'],
    how: 'Mood is the feeling a text gives <b>you</b>, the reader (not verb mood). Find the describing words and ask: how do they make me feel? When those words change, the mood <b>shifts</b>.',
    ex: '<i>The house was silent. A door creaked somewhere upstairs.</i>', exNote: '“Silent” and “creaked” build a tense, creepy mood.' },
  inference: { icon: '🧠', name: 'Finding the Reason', words: ['based on', 'evidence'],
    how: 'When a question asks <b>why</b> a character feels something, find the sentence that names the feeling. Then read the sentences right <b>before</b> it: the cause is usually there. Cross out answers that sound possible but aren’t in the text.',
    ex: '<i>Leo checked the scoreboard and saw his team had lost by one point. He realized he had missed the easy shot at the end. Leo was angry at himself.</i>', exNote: 'Why is Leo angry at himself? The sentence before tells you: he missed the easy shot.' },
  summary: { icon: '🧾', name: 'Summary', words: ['summary', 'central idea'],
    how: 'A summary covers the <b>whole</b> text in a sentence or two: who, what they do, and how it turns out. Watch for traps: an answer that tells only the beginning, adds something that never happens, or gives an opinion.',
    ex: 'Story: <i>A boy finds a lost dog, makes posters around town, and returns the dog to its owner.</i><br>✅ “A boy works to return a lost dog to its owner.”<br>❌ “A boy finds a dog in the park.” (only the beginning)', exNote: 'The best summary covers the beginning, middle, and end.' },
  purpose: { icon: '🎯', name: 'Author’s Purpose for a Detail', words: ['author’s purpose', 'most likely'],
    how: 'Ask: why did the author put <b>this</b> detail here? Read the sentences right <b>after</b> it. Authors usually tell you why a detail matters. Then pick the answer that matches what the text actually says, not just something that is true.',
    ex: '<i>An article about a new library first describes the old library’s leaky roof and tiny reading room. Then it says the new library is three times bigger.</i>', exNote: 'Purpose of the old-library details: to show how much better the new library is.' },
  claim: { icon: '📣', name: 'The Author’s Claim', words: ['claim', 'support'],
    how: 'A claim is the author’s main point, the idea the <b>whole</b> article is trying to prove. Look at the beginning and the end, where authors often state it. Then check: does every section support it? For Part B, pick the sentence that proves the <b>exact</b> claim you chose.',
    ex: 'Article: <i>Why Every School Needs a Garden</i>. Sections: students learn science, eat more vegetables, and work as a team.', exNote: 'Claim: school gardens help students in many ways. Every section supports it.' },
  structure: { icon: '🧱', name: 'Subheadings and Structure', words: ['section', 'text structure'],
    how: 'A subheading tells what a section is about. A good subheading fits the <b>whole</b> section, and it often connects to the main idea of the article. Read the section, then ask: how does the title match what this part says?',
    ex: 'An article about bees has a section titled <i>Sweet Science</i>. The section explains how bees turn flower nectar into honey.', exNote: '“Sweet” points to the honey, and “Science” points to how bees make it.' },
  spelling: { icon: '🔤', name: 'Spelling Check', words: ['misspelled', 'correct'],
    how: 'Read each word slowly, one syllable at a time. Picture how it looks in a book. Watch for trouble spots: double letters, silent letters, and vowel sounds that can be spelled more than one way. If one word looks “off,” check it letter by letter.',
    ex: 'Which word is misspelled? <i>library · Febuary · calendar</i>', exNote: '“Febuary” is missing an r. It should be Feb-RU-ar-y.' },
  counterclaim: { icon: '⚖️', name: 'Counterclaims', words: ['counterclaim', 'argument'],
    how: 'A counterclaim is the <b>other side’s</b> argument. A strong writer names it with a phrase that shows another view is coming, then answers it with a reason that supports their own side. Opinions without reasons (“That’s a bad idea”) don’t answer it.',
    ex: '<i>Critics say homework is too stressful. However, a short assignment each night builds study habits that help on tests.</i>', exNote: 'Sentence 1 names the other side. Sentence 2 answers it with a reason.' },
  modals: { icon: '📏', name: 'Modal Verbs and Agreement', words: ['must', 'would'],
    how: 'Modal verbs change the meaning: <b>must</b> = required, <b>will</b> = going to happen, <b>would</b> = could happen if something else happens, <b>should</b> = good advice. Also make each verb match its subject and time: one thing → <i>is</i>; more than one → <i>are</i>.',
    ex: '<i>My coach says I ___ stretch before I run, because it helps prevent injuries.</i>', exNote: 'It’s advice, so “should” fits best.' },
  support: { icon: '📌', name: 'Supporting an Argument', words: ['argument', 'support'],
    how: 'The best support is a fact, a number, or an expert’s statement that proves <b>the claim</b>. Skip quotes that are off topic, are only someone’s feelings, or argue the other side.',
    ex: 'Claim: <i>Our town needs a crosswalk by the park.</i><br>✅ The police chief said, “There were nine near-accidents at that corner last year.”<br>❌ A student said, “I like walking to the park.”', exNote: 'Only the first quote proves the crosswalk is needed.' },
  precise: { icon: '✏️', name: 'Precise Words', words: ['precise', 'formal'],
    how: 'Vague words like <i>good, nice, bad,</i> and <i>stuff</i> don’t tell the reader much. A precise word names exactly what you mean. In a speech or essay, also skip slang.',
    ex: '<i>The pizza was good.</i> → <i>The pizza was crispy and cheesy.</i>', exNote: 'Precise words help the reader picture exactly what you mean.' },
  ifwere: { icon: '🌠', name: 'Imagined Situations (If… were… would)', words: ['subjunctive', 'conditional'],
    how: 'When you imagine something that isn’t true right now, use <b>were</b> (even with I, he, or she). Pair it with <b>would</b> to tell what would happen.',
    ex: '<i>If my dog were a person, he would eat at the table.</i>', exNote: 'were + would = an imagined situation, not a real one.' },
  develop: { icon: '🪜', name: 'How Authors Develop an Idea', words: ['develop', 'select two'],
    how: 'Authors develop an idea by giving examples. First find the sentence that states the idea. Then check each answer: is it an example of <b>that exact idea</b>, or of a different idea from the same article?',
    ex: 'Idea: <i>Dogs can be trained to help people.</i><br>✅ “Guide dogs lead people who cannot see.”<br>❌ “Dogs come in many sizes.”', exNote: 'Both are true about dogs, but only the first is an example of the idea.' },
  compare: { icon: '🔀', name: 'Comparing Two Texts', words: ['compare', 'both passages'],
    how: 'For each idea, check <b>both</b> passages. Shared = both authors say it or would agree with it. Conflicting = one author supports it and the other author argues against it. Don’t decide from one passage alone.',
    ex: 'Text 1: <i>Phones help students stay organized.</i> Text 2: <i>Phones distract students in class.</i><br>Idea: <i>Phones are useful tools for students.</i>', exNote: 'Text 1 agrees and Text 2 disagrees, so this idea is conflicting.' },
  headings: { icon: '🪧', name: 'Headings and Point of View', words: ['point of view', 'reveal'],
    how: 'Headings can show how an author feels about a topic. Read only the headings, one passage at a time. Ask: do they sound hopeful, neutral, or worried? Then compare the two sets.',
    ex: 'Article A headings: <i>Sharpening Your Mind</i> · <i>Making Friends Online</i><br>Article B headings: <i>Losing Sleep</i> · <i>The Risk of Addiction</i>', exNote: 'Both are about video games. A sounds positive, and B sounds negative.' },
  stats: { icon: '📊', name: 'Kinds of Evidence', words: ['evidence', 'relevant'],
    how: 'Authors support ideas with different kinds of evidence: a <b>statistic</b> (a number from a study or count), a <b>quotation</b> (someone’s exact words), or an <b>example</b>. If the question names one kind, cross out the other kinds. Then check that it comes from the right passage and supports the right idea.',
    ex: 'Idea: <i>Many students don’t get enough sleep.</i><br>✅ Statistic: “Six out of ten students sleep less than eight hours.”<br>❌ Quotation: “I’m always tired,” said one student.', exNote: 'Only the first one is a number from a count.' },
  strongclaim: { icon: '🗣️', name: 'Writing a Strong Claim', gym: 'W1', words: ['claim', 'argument'],
    how: 'A strong claim answers the prompt, takes <b>one clear side</b>, and gives a reason: <i>___ is the most important because ___.</i> Weak claims only state a fact, say everything matters equally, or don’t answer the prompt.',
    ex: 'Prompt: <i>Which school rule matters most?</i><br>✅ “The no-running rule matters most because it prevents injuries in crowded halls.”<br>❌ “Our school has many rules.”', exNote: 'The first one picks a side and says why. The second one is just a fact.' },
  details: { icon: '🧩', name: 'Details That Prove a Claim', words: ['descriptive details', 'support'],
    how: 'Reread the claim. The best details explain <b>why the claim is true</b>, not just what happened. Ask: if I read this detail to someone, would it help convince them? Skip details that are true but about a different step, or only about a feeling.',
    ex: 'Claim: <i>Practice was the most important reason she won the spelling bee.</i><br>✅ “She studied fifty new words every night.”<br>❌ “The bee was held in the gym.”', exNote: 'Both are true, but only the first one proves the claim.' },
  situation: { icon: '🗺️', name: 'What’s Happening in a Poem', words: ['stanza', 'suggest'],
    how: 'Poems often don’t say directly where people are or what they are doing. Picture the scene line by line: Who is here? Where are they? What are they doing or feeling? Then pick the answer that <b>every</b> line fits, not just one line.',
    ex: '<i>The bell had rung an hour ago. / I stared at the clock above the board / while the teacher graded papers.</i>', exNote: 'No line says “detention,” but every detail fits: the speaker is stuck at school after hours.' },
  describe: { icon: '🏷️', name: 'Describing Words That Fit', words: ['based on', 'evidence'],
    how: 'When Part A asks which words describe someone, gather the details first. Pick the pair where <b>both</b> words fit the details. One right word plus one wrong word is a trap. For Part B, choose every phrase that proves your Part A answer.',
    ex: 'Details: <i>He grinned, bounced on his toes, and kept checking the door.</i><br>✅ excited and impatient<br>❌ excited and bored', exNote: '“Bored” doesn’t fit the bouncing or the checking.' },
  shift: { icon: '↪️', name: 'Shifts in a Poem', words: ['shift', 'stanza'],
    how: 'A shift is a change in a poem. It can be a change in time, place, speaker, who is being spoken to, or feeling. Compare the start of a stanza with the stanza before it. Look for new pronouns, new time words, or a new tone. Then pick the answer that names exactly what changed.',
    ex: 'Stanzas 1–2 describe a sunny picnic with happy words. Stanza 3 begins: <i>Then the thunder came.</i>', exNote: 'The feeling shifts from cheerful to tense. “Then” and the darker words signal it.' },
  simile: { icon: '🪞', name: 'Similes', gym: 'V4', words: ['figurative', 'compare'],
    how: 'A simile compares two different things using <b>like</b> or <b>as</b>. Careful: “like” can also mean “enjoy” (I like pizza), and that is not a simile. A real simile makes you picture one thing as another.',
    ex: '<i>The crowd roared like a jet engine.</i>', exNote: 'The crowd’s noise is compared to a jet using “like.” That shows how loud it was.' },
  tone: { icon: '🎙️', name: 'Tone', words: ['tone', 'speaker'],
    how: 'Tone is the speaker’s <b>attitude</b> toward the topic. (Mood is how the reader feels.) Look at strong word choices: is the speaker praising, joking, angry, or calm? For a word-meaning blank, use the context clues around the word.',
    ex: '<i>Oh great, another three-hour meeting. Just what I needed.</i>', exNote: 'The words sound happy, but the speaker means the opposite. The tone is sarcastic.' },
  functions: { icon: '⚙️', name: 'What Each Part Does', words: ['function', 'stanza'],
    how: 'A function is the <b>job</b> a part does, not just what it says. Common jobs: set the scene, move the action forward, describe a character, speak to the reader, or state the main message. Name what happens in each stanza first, then match it to a job. One job can fit more than one stanza.',
    ex: 'A three-stanza poem: (1) a quiet farm at dawn, (2) a storm rips the barn roof off, (3) “Hold on to the people you love.”', exNote: 'Stanza 1 sets the scene, stanza 2 moves the action, and stanza 3 states the message.' },
  central: { icon: '🎯', name: 'Central Idea', words: ['central idea', 'mainly'],
    how: 'The central idea is the main message about the topic, the one the <b>whole</b> text builds toward. Look hard at the ending, where poems often say it most strongly. Cross out answers that are true about the topic but aren’t what <b>this</b> text argues.',
    ex: 'A poem describes a kid glued to a phone, missing a sunset, a friend’s joke, and a dog’s wagging tail.', exNote: 'Central idea: screens can make us miss the good moments right in front of us.' },
  challenge: { icon: '🥊', name: 'How a Text Challenges an Idea', words: ['challenge', 'suggest'],
    how: 'To challenge an idea is to argue against it. For “select three,” test each answer: <b>does the text actually show this?</b> Point to the line that proves it. Answers that sound strong but have no line behind them are traps.',
    ex: 'Idea: <i>Homework always helps students.</i> A story shows a student up at midnight copying answers just to finish.', exNote: 'It challenges the idea by showing homework that taught nothing.' },
  metaphor: { icon: '🧭', name: 'Comparisons in a Poem', gym: 'V4', words: ['figurative', 'compare'],
    how: 'Poets sometimes compare one big thing to another all the way through a poem. To find the line that “best shows” the comparison, look for the line that names it <b>most directly</b>. Lines that only hint at it, or are about something else, are weaker choices.',
    ex: 'A poem about school uses the words “race,” “starting line,” and “finish” all through it.', exNote: 'The comparison is school as a race. The best line would call school a race outright.' },
  topic: { icon: '🚪', name: 'Topic Sentences', gym: 'W5', words: ['introduce your topic', 'claim'],
    how: 'A strong topic sentence names the topic <b>and</b> tells your main point about it, so the reader knows what the paragraph will prove. If you are comparing, name both things and how they differ. Skip sentences that only state a fact, give a personal brag, or exaggerate.',
    ex: 'Prompt: <i>Compare cats and dogs as pets.</i><br>✅ “Cats are independent pets, while dogs need constant attention.”<br>❌ “I have a cat and a dog.”', exNote: 'The first one names both pets and the main difference.' },
  transitions: { icon: '🌉', name: 'Choosing Transitions', gym: 'W3', words: ['transition', 'contrast'],
    how: 'Read the sentence before and the sentence after the blank. Ask: how are they connected? An example → <i>for example</i>. Another point → <i>in addition</i>. The opposite → <i>however</i>. A result → <i>as a result</i>. The end → <i>in conclusion</i>. Some transitions come in pairs, so check the rest of the sentence too: <i>either … or</i>, <i>both … and</i>.',
    ex: '<i>Our team practiced every day. ___, we won the championship.</i>', exNote: 'Winning happened because of the practice, so “As a result” fits.' },
  voice: { icon: '🧟', name: 'Active and Passive Voice', gym: 'G1', words: ['active voice', 'passive voice'],
    how: '<b>Active:</b> the subject does the action. <b>Passive:</b> the subject receives the action, usually with <i>is, was, were, been,</i> or <i>being</i> plus a verb like <i>eaten</i> or <i>won</i>, and often “by…”. Zombie test: add “by zombies” after the verb. If it still makes sense, the sentence is passive. To make it active, move the doer to the front.',
    ex: '<i>The cake was eaten by my brother.</i> → <i>My brother ate the cake.</i>', exNote: 'Same meaning, but now the doer (my brother) comes first. That is active voice.' },
  tense: { icon: '⏱️', name: 'Keeping Verb Tense Steady', gym: 'G8', words: ['revise', 'edit'],
    how: 'Find the time frame from the first verbs and from clue words like <i>yesterday, now,</i> or <i>tomorrow</i>. Every verb about that time should match it. A fact that is always true (like “water boils at 100°C”) can stay in the present.',
    ex: '<i>Last summer we visited my aunt, and she teaches us to fish.</i>', exNote: '“Last summer” sets the past, so “teaches” should be “taught.”' },
  roots: { icon: '🌳', name: 'Greek and Latin Roots', gym: 'V2', words: ['Latin root', 'similar meaning'],
    how: 'Find the root inside each word and use its meaning. Then check the sentence: does your meaning make sense there? Watch out for look-alike words that only share a few letters, not the root and its meaning.',
    ex: '<i>Spect</i> means “look.” A <i>spectator</i> is a person who looks on, like a fan at a game.', exNote: 'The root gives the meaning, and the sentence confirms it.' },
  sources: { icon: '📚', name: 'Choosing a Good Source', words: ['source', 'accurate'],
    how: 'The best source is both <b>on topic</b> (it answers your exact research question) and <b>reliable</b> (written by experts or an official group, not someone selling something or sharing a personal opinion). Read each title or name carefully: does it match what you need to learn?',
    ex: 'Topic: <i>How do bees make honey?</i><br>✅ A science museum article titled “Inside the Hive”<br>❌ A honey company ad titled “Why Our Honey Tastes Best”', exNote: 'The ad is about honey, but it is trying to sell something.' },
  // Week 5: Language Labs C and D, Research Lab, Mystery Prompt
  dashes: { icon: '➖', name: 'Dashes and Trailing Off', gym: 'C2', words: ['best', 'edit'],
    how: 'A <b>dash</b> (—) shows a sudden break: someone is cut off, or a thought changes in the middle. Put it right where the break happens, with no comma next to it. An <b>ellipsis</b> (…) is softer: it shows a voice trailing off or a pause.',
    ex: '<i>I almost forgot to tell you—the game got moved to Friday.</i><br><i>“I thought I heard something…” she said quietly.</i>', exNote: 'The dash marks a sudden switch. The ellipsis shows her voice fading.' },
  ellipsis: { icon: '✂️', name: 'Shortening a Quote with an Ellipsis', gym: 'C4', words: ['quotation', 'best'],
    how: 'To shorten a quote, cut words you don’t need and put an <b>ellipsis</b> (…) where they were. Only cut words that don’t change the meaning: keep the words that hold the main idea. Cutting words with no ellipsis, or swapping in a dash, isn’t allowed.',
    ex: 'Original: <i>“The museum, which opened in 1950 after years of fundraising, holds more than 2,000 paintings.”</i><br>Shortened: <i>“The museum … holds more than 2,000 paintings.”</i>', exNote: 'The ellipsis shows words were cut, and the main fact stays the same.' },
  commas: { icon: '🔸', name: 'Commas That Work', gym: 'C1', words: ['select two', 'edit'],
    how: 'Use a comma (1) after an opening part that comes before the main sentence, (2) on <b>both</b> sides of extra information you could remove, and (3) between items in a list. Don’t put a comma between a verb and the words it acts on, or right after words like <i>because</i>.',
    ex: '<i>After lunch, my sister, who loves soccer, ran to practice.</i>', exNote: 'One comma after the opening part, and two commas around the extra information about the sister.' },
  caps: { icon: '🔠', name: 'Capitalization', gym: 'C6', words: ['edit', 'revise'],
    how: 'Capitalize the first word of a sentence and every main word in a <b>name</b>: specific people, places, groups, and events. Direction words (north, southern) stay lowercase unless they name a region, like <i>the Midwest</i>. Ordinary words stay lowercase.',
    ex: '<i>My aunt works at Lakeview Hospital on the south side of Chicago.</i>', exNote: '“Lakeview Hospital” and “Chicago” are names. “South” is just a direction, so it stays lowercase.' },
  moods: { icon: '🎚️', name: 'Verb Moods', gym: 'G3', words: ['verb mood', 'formal style'],
    how: 'A verb’s mood shows its job. <b>Indicative:</b> states a fact. <b>Interrogative:</b> asks a question. <b>Imperative:</b> gives a command (“you” is understood). <b>Conditional:</b> tells what would, could, or might happen if something else happens. <b>Subjunctive:</b> an imagined situation (<i>If I were…</i>) or a demand after words like <i>insist that</i> or <i>suggest that</i>, which take the plain verb (<i>be, go, bring</i>).',
    ex: '<i>The teacher suggests that every student bring a pencil.</i>', exNote: 'After “suggests that,” use the plain verb “bring,” not “brings.” That is the subjunctive mood.' },
  shifts: { icon: '🧭', name: 'Shifts in Voice and Mood', gym: 'G6', words: ['active voice', 'verb mood'],
    how: 'Keep verbs working the same way inside one sentence or paragraph. If the doers come first (active voice), don’t switch to “was done by…” (passive). If you start giving commands, keep giving commands instead of switching to “you should…”. To fix a shift, rewrite the odd part to match the rest.',
    ex: '<i>Maria baked the bread, and the cookies were frosted by her.</i> → <i>Maria baked the bread and frosted the cookies.</i>', exNote: 'Now both verbs are active: Maria does both actions.' },
  connotation: { icon: '💭', name: 'Connotation', gym: 'V3', words: ['connotation', 'select two'],
    how: 'Connotation is the <b>feeling</b> a word carries. Two words can mean almost the same thing but feel positive, neutral, or negative. Ask: would I be happy if someone used this word to describe me?',
    ex: '<i>thrifty</i> vs. <i>cheap</i>', exNote: 'Both mean careful with money, but “thrifty” sounds like praise and “cheap” sounds like an insult.' },
  resq: { icon: '❓', name: 'Research Questions', words: ['research question', 'relevant'],
    how: 'A good research question is <b>focused</b> (small enough for a short project), can be answered with <b>facts</b> (not a yes/no or an opinion), and fits your topic. Cross out questions that are too huge, too tiny, or just ask what you think.',
    ex: 'Topic: <i>school lunches</i><br>✅ “How did adding salad bars change what students eat?”<br>❌ “What is the history of food?” (too big)<br>❌ “Is pizza good?” (opinion)', exNote: 'The first question is focused and can be answered with facts.' },
  credible: { icon: '🏛️', name: 'Credible Sources', words: ['reliable', 'accurate'],
    how: 'A credible source is one you can trust: experts, government websites, museums, or universities. Watch out for ads (they sell something), anonymous posts, and made-up stories. For facts that change, like schedules or prices, choose the <b>newest</b> official source.',
    ex: 'Need: <i>how volcanoes form</i><br>✅ a U.S. Geological Survey web page<br>❌ a volcano tour company’s ad', exNote: 'Government scientists study volcanoes. The tour company wants to sell tickets.' },
  paraphrase: { icon: '🔄', name: 'Paraphrasing Without Plagiarism', words: ['paraphrase', 'plagiarism'],
    how: 'To paraphrase, say the idea in <b>your own words and sentence pattern</b>, keep the facts exact, and <b>name the source</b>. Changing just a few words isn’t enough. Using someone’s words or ideas without credit is plagiarism, even if you didn’t mean to.',
    ex: 'Source, an article called “Busy Bees”: <i>“A single bee visits about 50 to 100 flowers on each trip.”</i><br>✅ According to “Busy Bees,” one bee can stop at 50 to 100 flowers before returning to the hive.<br>❌ A single bee visits around 50 to 100 flowers each trip.', exNote: 'The second one changes only one word and gives no source.' },
  cite: { icon: '🏷️', name: 'Quoting and Citing', words: ['cite', 'quotation'],
    how: 'Give credit every time you use a source: name it in your sentence (<i>According to …</i>). Use an author’s <b>exact words</b> only when the wording itself matters, such as a powerful line or an exact definition, and put those words in quotation marks. Otherwise, paraphrase.',
    ex: '<i>According to the National Weather Service, lightning strikes the United States about 25 million times a year.</i>', exNote: 'The sentence names a trusted source instead of “I heard” or “some people say.”' },
  relevant: { icon: '🎯', name: 'Relevant Evidence', words: ['relevant', 'research question'],
    how: 'Relevant evidence helps answer your <b>exact</b> research question. A fact can be true, and even about the same place or topic, but still not help. For each fact, ask: does this help answer my question?',
    ex: 'Question: <i>How do seat belts keep riders safe?</i><br>✅ Seat belts spread the force of a crash across the body.<br>❌ The first cars were built in the 1880s.', exNote: 'Both are about cars, but only the first one answers the question.' },
  modes: { icon: '🧪', name: 'Which Kind of Writing?', words: ['explain', 'argument'],
    how: 'Find the <b>job word</b> in the prompt. <i>Explain, inform, describe how</i> → informative. <i>Argue, for or against, take a side</i> → argumentative. <i>Tell a story, narrate</i> → narrative. The topic can be anything; the job word decides the mode.',
    ex: 'Prompt: <i>Write one paragraph telling about a time something surprised you.</i>', exNote: '“Telling about a time” means you are telling a story, so it’s narrative.' },
  // Session 16 (the Dress Rehearsal set): only seen outside Test-Day Mode, e.g. in the full session or the rehearsal debrief
  pairtexts: { icon: '📰', name: 'A Story and an Article Together', words: ['both passages', 'compare'],
    how: 'When a story and an article share a topic, check each idea in <b>both</b> texts. It belongs to both only if both texts include it, even if the story shows it through characters and the article states it as a fact. To see how one text adds to the other, ask: what does this text give me that the other one doesn’t?',
    ex: 'Article: <i>Wolves live and hunt in packs.</i> Story: <i>Gray Paw howled, and five wolves ran to join him for the hunt.</i>', exNote: 'Both texts include wolves hunting together, so that idea belongs to both, even though only the article says it directly.' },
  secpurpose: { icon: '🗂️', name: 'The Purpose of a Section', words: ['author’s purpose', 'structure'],
    how: 'Read the heading and the <b>whole</b> section. Then ask what the section mostly does: explain, describe, argue, or tell events in order. Pick the answer that fits the whole section. Skip answers that fit only one sentence, or that belong to a different section.',
    ex: 'A section titled <i>Saving the Monarchs</i> describes how volunteers plant milkweed and count butterflies each summer.', exNote: 'Its purpose: to explain how people help monarch butterflies.' },
  orgstructure: { icon: '🧱', name: 'How a Text Is Organized', words: ['structure', 'section'],
    how: 'Common structures: <b>chronological</b> (time order), <b>compare and contrast</b>, <b>cause and effect</b>, <b>problem and solution</b>, and <b>description</b>. Look for signal words: dates and <i>then, later</i> → chronological; <i>but, unlike</i> → compare; <i>because, as a result</i> → cause and effect; a problem followed by a fix → problem and solution.',
    ex: '<i>Our park had litter everywhere. Volunteers added trash cans and held monthly cleanup days.</i>', exNote: 'A problem (litter) and then a fix (cans and cleanups): problem and solution.' },
  reqs: { icon: '✅', name: 'Finding a Prompt’s Requirements', words: ['concluding statement', 'introduce your topic'],
    how: 'The musts are usually in the <b>“Be sure to…”</b> sentence. Turn each item it lists into a checklist box. Things the prompt doesn’t ask for, like a title or extra quotes, aren’t required.',
    ex: '<i>Be sure to describe the setting, include dialogue, and end with a lesson learned.</i>', exNote: 'Three checklist boxes: setting, dialogue, lesson learned.' }
};

FQ.weave.teach = {
  'L1-1': 'mood', 'L1-2': 'inference', 'L1-3': 'summary', 'L1-4': 'theme', 'L1-5': 'mood',
  'L5-1': 'spelling', 'L5-2': 'counterclaim', 'L5-3': 'modals', 'L5-4': 'support', 'L5-5': 'precise', 'L5-6': 'ifwere', 'L5-7': 'spelling', 'L5-8': 'counterclaim',
  'L2-1': 'purpose', 'L2-2': 'context', 'L2-3': 'evidence', 'L2-4': 'claim', 'L2-5': 'context', 'L2-6': 'structure', 'L2-7': 'evidence',
  'L3-1': 'develop', 'L3-2': 'claim', 'L3-3': 'compare', 'L3-4': 'headings', 'L3-5': 'stats', 'L3-6': 'compare', 'L3-7': 'evidence',
  'L4-1': 'strongclaim', 'L4-2': 'details', 'L4-3': 'counterclaim',
  'L8-1': 'situation', 'L8-2': 'situation', 'L8-3': 'describe', 'L8-4': 'shift', 'L8-5': 'simile', 'L8-6': 'tone',
  'L9-1': 'functions', 'L9-2': 'theme', 'L9-3': 'central', 'L9-4': 'challenge', 'L9-5': 'metaphor', 'L9-6': 'compare',
  'L10-1': 'topic', 'L10-2': 'evidence',
  'L6-1': 'topic', 'L6-2': 'precise', 'L6-3': 'transitions',
  'L7-1': 'voice', 'L7-2': 'sources', 'L7-3': 'tense', 'L7-4': 'transitions', 'L7-5': 'roots', 'L7-6': 'voice', 'L7-7': 'roots', 'L7-8': 'tense', 'L7-9': 'sources',
  'L12-1': 'theme', 'L12-2': 'evidence',
  'L11-1': 'theme', 'L11-2': 'repetition', 'L11-3': 'effect', 'L11-4': 'evidence', 'L11-5': 'context', 'L11-6': 'context', 'L11-7': 'character',
  'L13-1': 'dashes', 'L13-2': 'ellipsis', 'L13-3': 'commas', 'L13-4': 'dashes', 'L13-5': 'spelling', 'L13-6': 'spelling', 'L13-7': 'spelling', 'L13-8': 'caps',
  'L14-1': 'ifwere', 'L14-2': 'moods', 'L14-3': 'shifts', 'L14-4': 'shifts', 'L14-5': 'connotation', 'L14-6': 'precise', 'L14-7': 'transitions', 'L14-8': 'moods',
  'L15-1': 'resq', 'L15-2': 'credible', 'L15-3': 'paraphrase', 'L15-4': 'paraphrase', 'L15-5': 'relevant', 'L15-6': 'cite', 'L15-7': 'credible', 'L15-8': 'cite',
  'L17-1': 'modes', 'L17-2': 'reqs',
  'L16-1': 'simile', 'L16-2': 'character', 'L16-3': 'secpurpose', 'L16-4': 'evidence', 'L16-5': 'pairtexts', 'L16-6': 'pairtexts', 'L16-7': 'theme', 'L16-8': 'orgstructure'
};

/* ================= 25-day bellringer calendar =================
   Days with `items` are fully woven: Warm-Up (grammar reps from the passage + Test Talk) → Read → Practice → Results.
   Days without `items` open the whole session for now (later stages split them). */
FQ.days = [
  { n: 1, L: 'L1', part: 1, of: 2, pid: 'lasting', paras: [1, 4], items: ['L1-2', 'L1-5'] },
  { n: 2, L: 'L1', part: 2, of: 2, pid: 'lasting', paras: [5, 9], items: ['L1-1', 'L1-3', 'L1-4'],
    recap: 'Last time (paragraphs 1–4): Scarlett, the president of her school’s recycling club, discovers that electronic waste is a growing problem. She makes a plan and asks her friend Juan Carlos to help.' },
  { n: 3, L: 'L5', items: ['L5-1', 'L5-2', 'L5-3', 'L5-4', 'L5-5', 'L5-6', 'L5-7', 'L5-8'], gym: ['C6', 'W5'] },
  { n: 4, L: 'L2', part: 1, of: 2, pid: 'banknote', paras: [1, 5], items: ['L2-1', 'L2-2', 'L2-5'] },
  { n: 5, L: 'L2', part: 2, of: 2, pid: 'banknote', paras: [6, 11], items: ['L2-3', 'L2-4', 'L2-7', 'L2-6'],
    recap: 'Last time (paragraphs 1–5): Australia makes its money from polymer, a plastic-like material. In 2016 it launched a new $5 bill that keeps some features of the old one but adds new ones, like a clear window you can see through.' },
  { n: 6, L: 'L3', part: 1, of: 2, pid: 'thisai', hide: ['concerned'], items: ['L3-1'],
    read: 'Read <b>Passage 1, “This Is AI,”</b> on the left. Passage 2 comes next time.' },
  { n: 7, L: 'L3', part: 2, of: 2, pid: 'concerned', items: ['L3-2', 'L3-3', 'L3-4', 'L3-5', 'L3-7', 'L3-6'],
    read: 'Read <b>Passage 2, “Should We Be Concerned about AI?,”</b> on the left. Passage 1 is in the other tab if you need it.',
    recap: 'Last time you read “This Is AI.” It explains what AI is, how machine learning and deep learning work, and what generative AI can create.' },
  { n: 8, L: 'L4', part: 1, of: 2, label: 'Plan', items: ['L4-1', 'L4-2', 'L4-3'] },
  { n: 9, L: 'L4', part: 2, of: 2, label: 'Draft', items: ['L4-4'],
    read: 'Skim the passage on the left. Look for details you can use in your paragraph.',
    recap: 'Last time you read “Taking on Water.” Emma and her dad turn her go-kart into an amphibious vehicle that can drive on land and float on water. You practiced claims, details, and counterclaims. Today you write your paragraph.' },
  { n: 10, L: 'L8', items: ['L8-1', 'L8-3', 'L8-2', 'L8-4', 'L8-5', 'L8-6'] },
  { n: 11, L: 'L9', pid: 'dulce', items: ['L9-1', 'L9-2', 'L9-3', 'L9-4', 'L9-5', 'L9-6'],
    read: 'Reread <b>“Dulce et Decorum Est”</b> on the left (Questions 1–4 are about this poem). Then switch tabs and read the new poem, <b>“Who’s for the Game?”</b> (Questions 5–6 use both poems).',
    recap: 'Last time you read “Dulce et Decorum Est,” Wilfred Owen’s poem about soldiers caught in a gas attack. Today you look at it again. Then you compare it with a second poem from the same war, by Jessie Pope.' },
  // writing days: Grammar Gym warm-ups, picked so they don't practice a Plan-day question's exact task
  { n: 12, L: 'L10', part: 1, of: 2, label: 'Plan', items: ['L10-1', 'L10-2'], gym: ['C4', 'V5'],
    read: 'Reread both poems on the left (switch with the tabs). Look for lines that show how each poet feels about war.' },
  { n: 13, L: 'L10', part: 2, of: 2, label: 'Draft', items: ['L10-3'], gym: ['W3', 'W5'],
    read: 'Skim both poems on the left. Pick one quote from each poem for your paragraph.',
    recap: 'Last time you planned: a topic sentence that names both poets’ views, and quotes that prove them. Today you write the paragraph.' },
  { n: 14, L: 'L6', part: 1, of: 2, label: 'Plan', items: ['L6-1', 'L6-2', 'L6-3'], gym: ['C1', 'V3'] },
  { n: 15, L: 'L6', part: 2, of: 2, label: 'Draft', items: ['L6-4', 'L6-5'], gym: ['W4', 'G8'] },
  { n: 16, L: 'L7', items: ['L7-1', 'L7-2', 'L7-3', 'L7-4', 'L7-5', 'L7-6', 'L7-7', 'L7-8', 'L7-9'], gym: ['C2', 'G9'] },
  { n: 17, L: 'L11', part: 1, of: 2, pid: 'boat', paras: [1, 9], items: ['L11-2', 'L11-3'] },
  { n: 18, L: 'L11', part: 2, of: 2, pid: 'boat', paras: [10, 17], items: ['L11-4', 'L11-5', 'L11-1', 'L11-7', 'L11-6'],
    recap: 'Last time (paragraphs 1–9): four shipwrecked men (a captain, an oiler, a cook, and a correspondent) row a tiny dinghy toward a distant lighthouse. They share a bond no one talks about, and they are worn out from rowing.' },
  { n: 19, L: 'L12', part: 1, of: 2, label: 'Plan', items: ['L12-1', 'L12-2'], gym: ['C3', 'G5'],
    read: 'Skim “The Open Boat” on the left. Notice how the four men act toward each other.',
    recap: 'On Days 17–18 you read “The Open Boat.” Four shipwrecked men row a tiny dinghy through rough seas, trying to reach the shore.' },
  { n: 20, L: 'L12', part: 2, of: 2, label: 'Draft', items: ['L12-3'], gym: ['W5', 'C4'],
    read: 'Skim “The Open Boat” on the left. Pick two quotes for your paragraph.',
    recap: 'Last time you chose a theme and two details that show the men’s relationship. Today you write the paragraph.' },
  { n: 21, L: 'L13', items: ['L13-1', 'L13-2', 'L13-3', 'L13-5', 'L13-8', 'L13-4', 'L13-6', 'L13-7'], gym: ['V2', 'G8'] },
  { n: 22, L: 'L14', items: ['L14-8', 'L14-1', 'L14-2', 'L14-4', 'L14-3', 'L14-5', 'L14-6', 'L14-7'], gym: ['C5', 'V1'] },
  { n: 23, L: 'L15', pid: 'lights', items: ['L15-1', 'L15-2', 'L15-5', 'L15-3', 'L15-8', 'L15-7', 'L15-4', 'L15-6'],
    read: 'Skim <b>“Guardians of the Great Lakes”</b> on the left. Today’s questions are about researching a topic like this one.' },
  { n: 24, L: 'L17', label: 'Plan', items: ['L17-1', 'L17-2'], gym: ['C3', 'W4'] },
  // Dress Rehearsal: a new paired passage set, played in Test-Day Mode (no warm-up, word help, lens, or lessons)
  { n: 25, L: 'L16', label: 'Dress Rehearsal', rehearsal: true, pid: 'keeper', items: ['L16-1', 'L16-2', 'L16-7', 'L16-4', 'L16-3', 'L16-8', 'L16-5', 'L16-6'],
    read: 'Read <b>both texts</b>: the story “The Night the Light Stood Still” and the article “Guardians of the Great Lakes” (switch with the tabs).' }
];
FQ.dayWeeks = [[1, 5], [6, 10], [11, 15], [16, 20], [21, 25]];
