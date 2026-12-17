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
