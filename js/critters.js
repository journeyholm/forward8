/* Forward Quest — collectible "Quest Critters" (original characters) */
window.FQ = window.FQ || {};
FQ.rarities = {
  Common:    { color: '#9ca3af', weight: 46 },
  Uncommon:  { color: '#22c55e', weight: 27 },
  Rare:      { color: '#3b82f6', weight: 15 },
  Epic:      { color: '#a855f7', weight: 8 },
  Legendary: { color: '#f59e0b', weight: 3.4 },
  Chroma:    { color: '#ec4899', weight: 0.6 }
};
FQ.critters = [
  { id: 'comma-cat', name: 'Comma Cat', e: '🐱', r: 'Common' },
  { id: 'period-pup', name: 'Period Pup', e: '🐶', r: 'Common' },
  { id: 'noun-newt', name: 'Noun Newt', e: '🦎', r: 'Common' },
  { id: 'verb-bunny', name: 'Verb Bunny', e: '🐰', r: 'Common' },
  { id: 'gist-fish', name: 'Gist Goldfish', e: '🐠', r: 'Common' },
  { id: 'draft-duck', name: 'Draft Duck', e: '🦆', r: 'Common' },
  { id: 'simile-snail', name: 'Simile Snail', e: '🐌', r: 'Uncommon' },
  { id: 'context-crab', name: 'Context Crab', e: '🦀', r: 'Uncommon' },
  { id: 'claim-koala', name: 'Claim Koala', e: '🐨', r: 'Uncommon' },
  { id: 'quill-fox', name: 'Quill Fox', e: '🦊', r: 'Uncommon' },
  { id: 'thesis-turtle', name: 'Thesis Turtle', e: '🐢', r: 'Uncommon' },
  { id: 'metaphor-moth', name: 'Metaphor Butterfly', e: '🦋', r: 'Rare' },
  { id: 'inference-owl', name: 'Inference Owl', e: '🦉', r: 'Rare' },
  { id: 'evidence-eagle', name: 'Evidence Eagle', e: '🦅', r: 'Rare' },
  { id: 'syntax-swan', name: 'Syntax Swan', e: '🦢', r: 'Rare' },
  { id: 'theme-tiger', name: 'Theme Tiger', e: '🐯', r: 'Epic' },
  { id: 'plot-panda', name: 'Plot Panda', e: '🐼', r: 'Epic' },
  { id: 'mood-monkey', name: 'Mood Monkey', e: '🐵', r: 'Epic' },
  { id: 'diction-dragon', name: 'Diction Dragon', e: '🐉', r: 'Legendary' },
  { id: 'unicorn', name: 'Unicorn of Understanding', e: '🦄', r: 'Legendary' },
  { id: 'prose-peacock', name: 'Prose Peacock', e: '🦚', r: 'Legendary' },
  { id: 'lit-lion', name: 'Golden Lion of Literature', e: '🦁', r: 'Chroma' }
];
// each critter's "skill power": one quick ELA tip that matches its name (shown when you open or look at it)
FQ.critterTips = {
  'comma-cat': 'Joining two complete sentences with and, but, or so? Put a comma before the joining word.',
  'period-pup': 'A complete sentence needs a subject and a verb, and it makes sense alone. If it can’t stand alone, it’s a fragment.',
  'noun-newt': 'A noun names a person, place, thing, or idea.',
  'verb-bunny': 'Verbs show action or a state of being. Keep the tense the same unless the time really changes.',
  'gist-fish': 'The gist is the big idea in a few words. Ask: what is this mostly about?',
  'draft-duck': 'A first draft is for getting ideas down. Make it better when you revise: add proof and cut extra words.',
  'simile-snail': 'A simile compares two things using like or as: “slow as a snail.”',
  'context-crab': 'Stuck on a word? Read the sentences around it and look for clues.',
  'claim-koala': 'A claim is what you argue is true. Back it up with reasons and evidence.',
  'quill-fox': 'Pick precise words. “Sprinted” says more than “ran fast.”',
  'thesis-turtle': 'Put your main point up front, so readers know where you’re headed.',
  'metaphor-moth': 'A metaphor compares without like or as: “The classroom was a zoo.”',
  'inference-owl': 'Inference = clues in the text + what you already know.',
  'evidence-eagle': 'Find the exact sentence that proves your answer. That’s your evidence.',
  'syntax-swan': 'Mix short and long sentences to make your writing flow.',
  'theme-tiger': 'A theme is a message about life, not one word. “Courage” is a topic. “Courage means acting even when you’re scared” is a theme.',
  'plot-panda': 'Plot goes from the exposition to the rising action, climax, falling action, and resolution.',
  'mood-monkey': 'Mood is how the reader feels. Look at the setting and the author’s word choice.',
  'diction-dragon': 'Diction means word choice. “Slim” and “skinny” mean almost the same thing, but they feel different.',
  'unicorn': 'Before you answer, put the question in your own words.',
  'prose-peacock': 'Show, don’t just tell: “Her hands shook” shows she was nervous.',
  'lit-lion': 'Read like a writer: ask why the author made each choice.'
};
FQ.rollCritter = () => {
  const tot = Object.values(FQ.rarities).reduce((s, r) => s + r.weight, 0);
  let x = Math.random() * tot, rar = 'Common';
  for (const [k, v] of Object.entries(FQ.rarities)) { if ((x -= v.weight) < 0) { rar = k; break; } }
  const pool = FQ.critters.filter(c => c.r === rar);
  return pool[Math.random() * pool.length | 0];
};
FQ.critterHTML = (c, known = true, pop = false) => {
  const col = FQ.rarities[c.r].color;
  return `<div class="critter ${known ? '' : 'unknown'} ${pop ? 'pop' : ''} ${c.r === 'Chroma' && known ? 'chroma' : ''}" style="--rc:${col}">
    <div class="face"><span class="fe">${c.e}</span></div><div class="cn">${known ? FQ.esc(c.name) : '???'}</div><div class="rr">${c.r}</div></div>`;
};
