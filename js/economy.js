/* Forward Quest — economy v2: coin ledger (learning vs. play), badges & trophy case, critter evolution + dust,
   My Room (home base decor), lesson buddy (any collected critter), star-gated shop items.
   Balance goal: ~75%+ of coins come from learning; games are a bonus, never the main income. */
window.FQ = window.FQ || {};

/* ---------------- ledger ---------------- */
FQ.coinCats = {
  answers: { n: 'Practice answers', e: '🎯', learn: true }, growth: { n: 'Growth (fixed a weak spot)', e: '📈', learn: true },
  perfect: { n: 'Perfect sessions', e: '💯', learn: true }, review: { n: 'Spaced review', e: '🔁', learn: true },
  evidence: { n: 'Evidence Hunt', e: '🔎', learn: true }, gym: { n: 'Grammar Gym', e: '🏋️', learn: true },
  talk: { n: 'Test Talk', e: '💬', learn: true }, writing: { n: 'Writing Studio', e: '✍️', learn: true },
  surgeon: { n: 'Paragraph Surgeon', e: '🩺', learn: true }, mini: { n: 'Mini-lessons', e: '📘', learn: true },
  games: { n: 'Bonus games & Arcade', e: '🕹️', learn: false }, bosses: { n: 'World Bosses', e: '🐉', learn: false },
  badges: { n: 'Badges (milestones)', e: '🏅', learn: null }, other: { n: 'Other', e: '🪙', learn: false }
};
FQ.ledger = (n, cat) => { const S = FQ.ensureState(), k = cat || 'other'; S.ledger = S.ledger || {}; S.ledger[k] = (S.ledger[k] || 0) + n;
  if (FQ.run) { FQ.run.led = FQ.run.led || {}; FQ.run.led[k] = (FQ.run.led[k] || 0) + n; } };
// learning vs. play split (badges are milestones and sit outside the split)
FQ.coinSplit = L => { let learn = 0, play = 0, other = 0; Object.entries(L || {}).forEach(([k, v]) => { const c = FQ.coinCats[k]; if (!c || c.learn === null) other += v; else if (c.learn) learn += v; else play += v; }); const t = learn + play; return { learn, play, other, pct: t ? Math.round(learn / t * 100) : 0, total: t }; };

/* ---------------- learning-tied bonuses ---------------- */
FQ.Bonus = {
  // called when a practice item is finished
  item(L, it, st) {
    const S = FQ.ensureState(); S.weakStd = S.weakStd || {};
    if (st.status === 'miss' || st.status === 'half') { S.weakStd[it.standard] = true; return null; }
    if (st.status === 'ok') FQ.Friend.add();
    if (st.status === 'ok' && S.weakStd[it.standard]) { delete S.weakStd[it.standard]; return { coins: 40, msg: '📈 Growth bonus +40: you fixed a weak spot!' }; }
    return null;
  },
  perfect(L, S2) {
    const r = FQ.state.results[L.id]; if (!r || r.perfectPaid || L.writeDay) return 0;
    const core = L.items.filter(i => !i.bonus); if (!core.length) return 0;
    if (core.every(i => r.items[i.id] && r.items[i.id].status === 'ok')) { r.perfectPaid = true; return 150; }
    return 0;
  }
};

/* ---------------- badges ---------------- */
const allRecs = () => FQ.lessons.flatMap(L => Object.values((FQ.state.results[L.id] || {}).items || {}));
const finishedSessions = () => FQ.lessons.filter(L => FQ.state.results[L.id] && window.summarize && window.summarize(L).coreDone);
FQ.badges = [
  { id: 'first', e: '🌱', n: 'First Steps', d: 'Finish your first session.', coins: 100, prog: () => [finishedSessions().length, 1] },
  { id: 'perfect', e: '💯', n: 'Perfectionist', d: 'Get every core question right on the first try in a session.', coins: 200, prog: () => [FQ.lessons.filter(L => (FQ.state.results[L.id] || {}).perfectPaid).length, 1] },
  { id: 'streak10', e: '🔥', n: 'On Fire', d: 'Get 10 answers right in a row.', coins: 200, prog: () => [FQ.state.bestStreak || 0, 10] },
  { id: 'sharp', e: '🎯', n: 'Sharpshooter', d: 'Land 10 Evidence Hunt bullseyes.', coins: 250, prog: () => [allRecs().filter(x => x.evidence === 'hit').length, 10] },
  { id: 'trapproof', e: '🪤', n: 'Trap Proof', d: 'Finish 3 sessions without falling for a single trap.', coins: 250, prog: () => [finishedSessions().filter(L => !Object.values(FQ.state.results[L.id].items).some(x => x.traps && x.traps.length)).length, 3] },
  { id: 'gym', e: '🏋️', n: 'Gym Rat', d: 'Get 40 Grammar Gym reps right.', coins: 200, prog: () => [FQ.lessons.reduce((s, L) => s + ((FQ.state.results[L.id] || {}).gym || []).filter(g => g.ok).length, 0), 40] },
  { id: 'talk', e: '💬', n: 'Word Nerd', d: 'Get 20 Test Talk checks right.', coins: 150, prog: () => [FQ.lessons.reduce((s, L) => s + ((FQ.state.results[L.id] || {}).talk || []).filter(g => g.ok).length, 0), 20] },
  { id: 'comeback', e: '🔁', n: 'Comeback Kid', d: 'Master 5 review questions.', coins: 200, prog: () => [FQ.state.reviewMastered || 0, 5] },
  { id: 'comeback2', e: '🧠', n: 'Memory Master', d: 'Master 20 review questions.', coins: 500, prog: () => [FQ.state.reviewMastered || 0, 20] },
  { id: 'growth', e: '📈', n: 'Growth Mindset', d: 'Earn 5 Growth bonuses by fixing weak spots.', coins: 250, prog: () => [Math.round(((FQ.state.ledger || {}).growth || 0) / 40), 5] },
  { id: 'star10', e: '⭐', n: 'Rising Star', d: 'Earn 10 stars.', coins: 150, prog: () => [FQ.GameKit.totals().got, 10] },
  { id: 'star25', e: '🌟', n: 'Star Student', d: 'Earn 25 stars.', coins: 300, prog: () => [FQ.GameKit.totals().got, 25] },
  { id: 'star40', e: '💫', n: 'Superstar', d: 'Earn 40 stars.', coins: 600, prog: () => [FQ.GameKit.totals().got, 40] },
  { id: 'boss1', e: '🐉', n: 'Dragon Slayer', d: 'Defeat any World Boss.', coins: 300, prog: () => [Object.keys(FQ.state.bosses || {}).length, 1] },
  { id: 'boss5', e: '👑', n: 'Boss Master', d: 'Defeat all 5 World Bosses.', coins: 1000, prog: () => [Object.keys(FQ.state.bosses || {}).length, 5] },
  { id: 'surgeon', e: '🩺', n: 'Head Surgeon', d: 'Finish 4 perfect paragraph surgeries.', coins: 300, prog: () => [Object.values((FQ.state.surgeon || {}).best || {}).filter(v => v === 4).length, 4] },
  { id: 'collect', e: '🐾', n: 'Collector', d: 'Collect 11 different critters.', coins: 200, prog: () => [Object.keys(FQ.state.critters).length, 11] },
  { id: 'collectall', e: '🏆', n: 'Completionist', d: 'Collect all 22 critters.', coins: 1000, prog: () => [Object.keys(FQ.state.critters).length, 22] },
  { id: 'shiny', e: '✨', n: 'Shiny Hunter', d: 'Evolve a critter into its shiny form.', coins: 200, prog: () => [Object.keys(FQ.state.shiny || {}).length, 1] },
  { id: 'bff', e: '💞', n: 'Best Buddies', d: 'Reach 5 hearts with a Buddy (answer questions right on the first try with your Buddy).', coins: 300, prog: () => [Math.max(0, ...Object.values(FQ.state.friend || {}).map(v => FQ.Friend.hearts(v))), 5] },
  { id: 'decor', e: '🏠', n: 'Interior Designer', d: 'Decorate 5 spots in My Room.', coins: 100, prog: () => [Object.keys((FQ.state.room || {})).length, 5] }
];
FQ.checkBadges = (quiet) => {
  const S = FQ.ensureState(); S.badges = S.badges || {};
  const fresh = FQ.badges.filter(b => !S.badges[b.id] && (() => { const [a, t] = b.prog(); return a >= t; })());
  fresh.forEach((b, i) => {
    S.badges[b.id] = new Date().toLocaleDateString();
    if (window.award) award(b.coins, null, '', 'badges');
    if (!quiet) setTimeout(() => { const t = document.createElement('div'); t.className = 'badge-pop'; t.innerHTML = `<span>${b.e}</span><div><small>BADGE UNLOCKED</small><b>${FQ.esc(b.n)}</b><em>+${b.coins} 🪙</em></div>`; document.body.appendChild(t); FQ.say && FQ.say(`Badge unlocked: ${b.n}`); setTimeout(() => t.remove(), 3600); }, 600 + i * 1200);
  });
  return fresh;
};

/* ---------------- critters: evolution & dust ---------------- */
FQ.dustValue = { Common: 10, Uncommon: 20, Rare: 40, Epic: 80, Legendary: 160, Chroma: 300 };
FQ.dustCost = { Common: 80, Uncommon: 160, Rare: 320, Epic: 640, Legendary: 1280, Chroma: null };
FQ.Critters = {
  evolve(id) { const S = FQ.ensureState(); S.shiny = S.shiny || {}; if ((S.critters[id] || 0) < 3 || S.shiny[id]) return false; S.critters[id] -= 2; S.shiny[id] = true; return true; },
  recycle(id) { const S = FQ.ensureState(); const c = FQ.critters.find(x => x.id === id); if ((S.critters[id] || 0) < 2) return 0; S.critters[id]--; const v = FQ.dustValue[c.r]; S.dust = (S.dust || 0) + v; return v; },
  craft(id) { const S = FQ.ensureState(); const c = FQ.critters.find(x => x.id === id); const cost = FQ.dustCost[c.r]; if (cost == null || (S.dust || 0) < cost) return false; S.dust -= cost; S.critters[id] = (S.critters[id] || 0) + 1; return true; }
};
FQ.critterCard = (c, owned) => {
  const S = FQ.ensureState(), n = S.critters[c.id] || 0, sh = (S.shiny || {})[c.id], buddy = S.buddy === c.id;
  return `<div class="ccard ${sh ? 'shiny' : ''} ${buddy ? 'isbuddy' : ''}">${FQ.critterHTML(c, owned)}${sh ? '<span class="shinytag">✨ SHINY</span>' : ''}${n > 1 ? `<span class="cnt">×${n}</span>` : ''}
    <div class="cact">${owned ? `${FQ.Friend.of(c.id) || buddy ? FQ.Friend.row(c.id) : ''}${buddy ? '<span class="buddytag">🤝 Buddy</span>' : `<button class="cbtn" data-buddy="${c.id}">🤝 Make Buddy</button>`}
      ${!sh ? `<button class="cbtn ${n >= 3 ? 'go' : ''}" data-evolve="${c.id}" ${n >= 3 ? '' : 'disabled'} title="Needs 3 copies">✨ Evolve ${Math.min(n, 3)}/3</button>` : ''}
      ${n >= 2 ? `<button class="cbtn" data-recycle="${c.id}">♻️ +${FQ.dustValue[c.r]} dust</button>` : ''}`
      : FQ.dustCost[c.r] != null ? `<button class="cbtn" data-craft="${c.id}" ${(S.dust || 0) >= FQ.dustCost[c.r] ? '' : 'disabled'}>🔮 Craft: ${FQ.dustCost[c.r]} dust</button>` : '<small>Only from boxes!</small>'}</div></div>`;
};

/* ---------------- My Room ---------------- */
FQ.roomSpots = {
  wall: { n: 'Wallpaper', x: 0, y: 0 }, window: { n: 'Window view', x: 66, y: 12 }, poster: { n: 'Poster', x: 14, y: 12 },
  shelf: { n: 'Bookshelf', x: 4, y: 52 }, desk: { n: 'Desk', x: 36, y: 56 }, seat: { n: 'Seat', x: 58, y: 66 },
  plant: { n: 'Plant', x: 86, y: 58 }, rug: { n: 'Rug', x: 40, y: 84 }, lamp: { n: 'Lamp', x: 30, y: 44 }, pet: { n: 'Buddy bed', x: 74, y: 80 }
};
FQ.decor = [
  ['wall-stripes', 'wall', '🟨', 'Sunny Stripes', 300, 0], ['wall-stars', 'wall', '🌌', 'Starry Night Sky', 700, 8], ['wall-brick', 'wall', '🧱', 'Brick Loft', 500, 0], ['wall-forest', 'wall', '🌿', 'Leafy Jungle', 900, 15],
  ['win-city', 'window', '🌆', 'City View', 300, 0], ['win-lake', 'window', '🏞️', 'Lake View', 400, 0], ['win-space', 'window', '🪐', 'Space Station View', 1200, 20],
  ['po-map', 'poster', '🗺️', 'World Map', 200, 0], ['po-guitar', 'poster', '🎸', 'Guitar on the Wall', 400, 0], ['po-trophy', 'poster', '🏅', 'Medal Frame', 800, 12],
  ['sh-books', 'shelf', '📚', 'Book Stack', 200, 0], ['sh-globe', 'shelf', '🌎', 'Globe Shelf', 400, 0], ['sh-crystal', 'shelf', '🔮', 'Crystal Ball', 1000, 18],
  ['de-desk', 'desk', '🖥️', 'Computer Desk', 500, 0], ['de-art', 'desk', '🎨', 'Art Station', 500, 0], ['de-lab', 'desk', '🔬', 'Science Lab', 900, 10],
  ['se-chair', 'seat', '🪑', 'Wooden Chair', 150, 0], ['se-couch', 'seat', '🛋️', 'Comfy Couch', 600, 0], ['se-throne', 'seat', '👑', 'Royal Throne', 2000, 30],
  ['pl-cactus', 'plant', '🌵', 'Cactus', 150, 0], ['pl-sun', 'plant', '🌻', 'Sunflower', 250, 0], ['pl-bonsai', 'plant', '🌳', 'Bonsai Tree', 600, 6],
  ['rug-red', 'rug', '🟥', 'Red Rug', 200, 0], ['rug-rainbow', 'rug', '🌈', 'Rainbow Rug', 600, 8],
  ['la-lamp', 'lamp', '💡', 'Desk Lamp', 150, 0], ['la-lava', 'lamp', '🪔', 'Lava Lamp', 450, 0], ['la-disco', 'lamp', '🪩', 'Disco Ball', 1200, 22],
  ['pet-basket', 'pet', '🧺', 'Cozy Basket', 200, 0], ['pet-cushion', 'pet', '🛏️', 'Royal Cushion', 700, 10]
].map(([id, spot, e, n, p, stars]) => ({ id: 'rm-' + id, cat: 'Room Decor', spot, e, n, p, stars, desc: `${FQ.roomSpots[spot].n} for My Room.` }));

/* ---------------- lesson buddy (any collected critter) ---------------- */
/* ---------------- Buddy friendship (cosmetic, earned only by first-try correct answers) ---------------- */
FQ.Friend = {
  steps: [3, 10, 20, 35, 55],
  hearts: v => FQ.Friend.steps.filter(t => (v || 0) >= t).length,
  of: id => (FQ.state.friend || {})[id] || 0,
  add() {
    const S = FQ.ensureState(); if (!S.buddy || !(S.critters[S.buddy] > 0)) return;
    S.friend = S.friend || {}; const before = FQ.Friend.hearts(S.friend[S.buddy]); S.friend[S.buddy] = (S.friend[S.buddy] || 0) + 1;
    const after = FQ.Friend.hearts(S.friend[S.buddy]);
    if (after > before) { const c = FQ.Buddy.current(); setTimeout(() => { FQ.toast(`💞 ${c.name} friendship level ${after}! ${after === 5 ? 'Best Buddies! 👑' : ''}`); FQ.Buddy.say('friend'); }, 900); }
  },
  row(id) { const h = FQ.Friend.hearts(FQ.Friend.of(id)); return `<span class="hearts" title="Friendship: ${h}/5 (grows when you answer right on the first try with this Buddy)">${'❤️'.repeat(h)}${'🤍'.repeat(5 - h)}</span>`; },
  next(id) { const v = FQ.Friend.of(id), t = FQ.Friend.steps.find(x => x > v); return t ? t - v : 0; }
};

/* ---------------- savings goal + "almost there" ---------------- */
FQ.Goals = {
  // how far an unowned item is: coins short, stars short, badge missing
  gap(i) {
    const got = FQ.GameKit.totals().got, coins = Math.max(0, i.p - FQ.state.coins), stars = i.stars ? Math.max(0, i.stars - got) : 0;
    const badge = i.badge && !((FQ.state.badges || {})[i.badge]) ? (FQ.badges || []).find(b => b.id === i.badge) : null;
    return { coins, stars, badge, ready: !coins && !stars && !badge, score: coins + stars * 350 + (badge ? 2500 : 0) };
  },
  owned: id => (FQ.state.shop.owned || []).includes(id) || id === 'th-purple',
  pinned() { const g = FQ.state.goal; const i = g && FQ.shopItems.find(x => x.id === g); return i && !FQ.Goals.owned(i.id) ? i : null; },
  near(n) { return FQ.shopItems.filter(i => !i.repeat && !FQ.Goals.owned(i.id) && i.id !== FQ.state.goal).map(i => [i, FQ.Goals.gap(i)]).filter(([, g]) => !g.ready).sort((a, b) => a[1].score - b[1].score).slice(0, n); },
  card(i, pinned) {
    const g = FQ.Goals.gap(i), got = FQ.GameKit.totals().got;
    const cp = Math.min(100, FQ.state.coins / Math.max(1, i.p) * 100), sp = i.stars ? Math.min(100, got / i.stars * 100) : 100;
    return `<div class="gcard ${pinned ? 'pinned' : ''} ${g.ready ? 'ready' : ''}"><div class="g-e">${i.e}</div><div class="g-body"><b>${pinned ? '📌 ' : ''}${FQ.esc(i.n)}</b>
      <div class="g-bar coins" title="Coins"><i style="width:${cp}%"></i><span>🪙 ${g.coins ? g.coins.toLocaleString() + ' to go' : 'enough coins ✔'}</span></div>
      ${i.stars ? `<div class="g-bar stars" title="Stars"><i style="width:${sp}%"></i><span>★ ${g.stars ? g.stars + ' more star' + (g.stars > 1 ? 's' : '') : 'stars ✔'}</span></div>` : ''}
      ${g.badge ? `<small class="g-badge">🔒 Needs badge ${g.badge.e} ${FQ.esc(g.badge.n)}</small>` : ''}
      ${g.ready ? '<small class="g-ok">✅ Ready to buy!</small>' : g.stars ? '<small class="g-tip">⭐ Earn stars by finishing sessions with 80%+ on the first try.</small>' : ''}</div></div>`;
  },
  // closest badge not yet earned
  nextBadge() { const S = FQ.ensureState(); return (FQ.badges || []).filter(b => !(S.badges || {})[b.id]).map(b => { const [a, t] = b.prog(); return [b, Math.min(a, t), t]; }).filter(x => x[1] > 0).sort((x, y) => (y[1] / y[2]) - (x[1] / x[2]))[0]; }
};

FQ.Buddy = {
  lines: {
    ok: ['Nice one! 🎉', 'You nailed it!', 'Text proof FTW!', 'That’s how it’s done!', 'Boom! ✅'],
    streak: ['You’re on fire! 🔥', 'Unstoppable!', 'Combo city!'],
    retry: ['Traps happen. Check the strategy!', 'Close! Cross out the trap and try again.', 'Re-read the question. What EXACTLY does it ask?'],
    miss: ['We’ll get it in review! 🔁', 'Mistakes help your brain grow.', 'Read the mini-lesson. You got this!'],
    hint: ['I crossed out one trap for you! 🪤', 'Psst… that one’s a trap.'],
    friend: ['We make a great team! 💞', 'Best study buddy ever!', 'Friendship level up! 💞']
  },
  current() { const S = FQ.ensureState(); return S.buddy && (S.critters[S.buddy] || 0) > 0 ? FQ.critters.find(c => c.id === S.buddy) : null; },
  hintsPerSession() { const S = FQ.ensureState(); return (S.shiny || {})[S.buddy] ? 2 : 1; },
  mount(host) {
    const c = FQ.Buddy.current(); if (!c || !host) return;
    const R = FQ.run; if (R.hintsLeft == null) R.hintsLeft = FQ.Buddy.hintsPerSession();
    const sh = (FQ.state.shiny || {})[c.id];
    const el = document.createElement('div'); el.className = 'buddy' + (sh ? ' shiny' : ''); el.setAttribute('aria-live', 'polite');
    el.innerHTML = `<div class="b-say"></div><div class="b-face" title="${FQ.esc(c.name)}${sh ? ' (shiny)' : ''}">${FQ.Friend.hearts(FQ.Friend.of(c.id)) >= 5 ? '<span class="b-crown">👑</span>' : ''}${c.e}</div><div class="b-hearts" aria-label="Friendship ${FQ.Friend.hearts(FQ.Friend.of(c.id))} of 5">${'❤'.repeat(FQ.Friend.hearts(FQ.Friend.of(c.id)))}</div>${FQ.state.testMode ? '<small class="b-off">Test-Day: no hints</small>' : `<button class="b-hint" ${R.hintsLeft ? '' : 'disabled'}>💡 Hint ${R.hintsLeft}</button>`}`;
    host.appendChild(el);
    const hb = el.querySelector('.b-hint'); if (hb) hb.onclick = () => FQ.Buddy.hint(el);
  },
  say(kind) {
    const el = document.querySelector('.buddy'); if (!el) return;
    const L = FQ.Buddy.lines[kind]; const t = L[Math.random() * L.length | 0];
    const s = el.querySelector('.b-say'); s.textContent = t; s.classList.remove('show'); void s.offsetWidth; s.classList.add('show');
    const f = el.querySelector('.b-face'); f.classList.remove('hop', 'sad'); void f.offsetWidth; f.classList.add(kind === 'ok' || kind === 'streak' ? 'hop' : 'sad');
  },
  hint(el) {
    const R = FQ.run; if (!R || !R.hintsLeft || FQ.state.testMode) return;
    const item = R.lesson.items[R.qi], st = R.itemStates[item.id];
    if (['ok', 'half', 'miss'].includes(st.status)) { FQ.toast('This question is already done!'); return; }
    let did = false;
    const pickWrong = (opts, outSet, isSel) => { const i = opts.map((o, k) => k).filter(k => !opts[k].correct && !outSet.has(k) && !isSel(k)); if (!i.length) return false; outSet.add(i[Math.random() * i.length | 0]); return true; };
    if ((item.type === 'single' || item.type === 'multi') && st.out) did = pickWrong(item.options, st.out, k => item.type === 'single' ? st.sel === k : st.sel && st.sel.has && st.sel.has(k));
    else if (item.type === 'ebsr' && st.out) { const k = st.page || 0; did = pickWrong(item.parts[k].options, st.out[k], i => { const s = st.sel[k]; return s instanceof Set ? s.has(i) : s === i; }); }
    if (!did) { const strat = FQ.strategies[item.strategy]; FQ.toast(`💡 ${FQ.Buddy.current().name}: ${strat ? strat.steps[0] : 'Go back to the text and find the proof!'}`); }
    else { st.hinted = true; }
    R.hintsLeft--; go('lesson'); if (did) setTimeout(() => FQ.Buddy.say('hint'), 60);
  }
};

FQ.shopItems.push(...FQ.decor);

/* ---------------- Critters page (collection + evolve + dust + buddy) ---------------- */
FQ.renderCritters = () => {
  const S = FQ.ensureState(), main = document.getElementById('main'), have = Object.keys(S.critters).length;
  const buddy = FQ.Buddy.current();
  main.innerHTML = `<div class="page">
    <h1 class="page-title">🐾 Critter Collection</h1>
    <p class="page-sub">You have <b>${have} / ${FQ.critters.length}</b> critters. Earn Critter Boxes by finishing sessions (+1 for 80%+ on the first try, +1 for winning the Bonus Game).</p>
    <div class="crit-bar"><div class="col-prog"><div class="sr-bar"><i style="width:${have / FQ.critters.length * 100}%"></i></div></div>
      <span class="dust">🔮 <b>${S.dust || 0}</b> dust</span><span class="buddyinfo">${buddy ? `🤝 Buddy: ${buddy.e} ${FQ.esc(buddy.name)}` : '🤝 Pick a Buddy to help you in lessons!'}</span></div>
    <details class="crit-help"><summary>How do Buddies, Evolving, and Dust work?</summary><ul>
      <li><b>🤝 Buddy:</b> your Buddy sits next to your practice questions, cheers you on, and gives <b>1 hint per session</b> (a shiny Buddy gives 2). A hint crosses out one wrong answer, but that question pays a little less. Hints are off in Test-Day Mode.</li>
      <li><b>✨ Evolve:</b> collect 3 of the same critter to make it shiny (you keep 1).</li>
      <li><b>♻️ Dust:</b> turn extra copies into dust, then 🔮 craft a critter you’re missing. The Chroma Lion can only come from boxes!</li></ul></details>
    ${Object.keys(FQ.rarities).map(r => `<h2 class="shop-cat">${r} <small style="font-size:14px;opacity:.8">${FQ.rarities[r].weight}% from boxes · ♻️ ${FQ.dustValue[r]} dust each${FQ.dustCost[r] ? ` · 🔮 craft ${FQ.dustCost[r]}` : ''}</small></h2>
      <div class="cgrid2">${FQ.critters.filter(c => c.r === r).map(c => FQ.critterCard(c, !!S.critters[c.id])).join('')}</div>`).join('')}
  </div>`;
  const done = msg => { if (msg) FQ.toast(msg); FQ.checkBadges(); if (FQ.state.slot) FQ.Slots.save(); FQ.renderCritters(); };
  main.querySelectorAll('[data-buddy]').forEach(b => b.onclick = () => { S.buddy = b.dataset.buddy; const c = FQ.critters.find(x => x.id === S.buddy); done(`🤝 ${c.name} is your Buddy now!`); });
  main.querySelectorAll('[data-evolve]').forEach(b => b.onclick = () => { if (FQ.Critters.evolve(b.dataset.evolve)) { FQ.confetti(); done('✨ Your critter evolved into its SHINY form!'); } });
  main.querySelectorAll('[data-recycle]').forEach(b => b.onclick = () => { const v = FQ.Critters.recycle(b.dataset.recycle); if (v) done(`♻️ +${v} dust`); });
  main.querySelectorAll('[data-craft]').forEach(b => b.onclick = () => { if (FQ.Critters.craft(b.dataset.craft)) { FQ.confetti(40); done('🔮 Crafted a new critter!'); } });
};

/* ---------------- Me: My Room + goals + Coin Story + Trophy Case ---------------- */
FQ.renderMe = (pickSpot) => {
  const S = FQ.ensureState(), main = document.getElementById('main'); S.room = S.room || {}; const room = S.room;
  const item = spot => FQ.decor.find(d => d.id === room[spot]);
  const buddy = FQ.Buddy.current(), shinies = Object.keys(S.shiny || {}).map(id => FQ.critters.find(c => c.id === id)).filter(Boolean);
  const earnedBadges = FQ.badges.filter(b => (S.badges || {})[b.id]);
  const wallCls = room.wall ? room.wall.replace('rm-', '') : 'plain';
  const L = S.ledger || {}, sp = FQ.coinSplit(L), tot = Object.values(L).reduce((a, b) => a + b, 0) || 1;
  const goal = FQ.Goals.pinned(), nb = FQ.Goals.nextBadge();
  const picker = spot => { const sp2 = FQ.roomSpots[spot], all = FQ.decor.filter(d => d.spot === spot);
    return `<div class="room-pick" role="dialog" aria-label="Choose ${sp2.n}"><b>${sp2.n}</b>
      <div class="rp-row">${all.map(d => { const own = FQ.Goals.owned(d.id), on = room[spot] === d.id;
        return own ? `<button class="rp ${on ? 'on' : ''}" data-place="${d.id}" title="${FQ.esc(d.n)}">${d.e}<small>${on ? '✔ placed' : FQ.esc(d.n)}</small></button>`
          : `<span class="rp off" title="${FQ.esc(d.n)}: buy it in the Shop">${d.e}<small>🪙 ${d.p}${d.stars ? ` · ★${d.stars}` : ''}</small></span>`; }).join('')}
        ${room[spot] ? `<button class="rp" data-place="">🚫<small>Empty</small></button>` : ''}</div>
      <div class="rp-acts"><button class="btn small yellow" data-go2="shop">🛒 Shop for more</button><button class="btn small white" data-closepick>Done</button></div></div>`; };
  main.innerHTML = `<div class="page">
    <h1 class="page-title">🏠 ${FQ.esc(S.player || 'Player')}’s Space <small class="me-title">${FQ.titleText ? FQ.titleText() : ''}</small></h1>
    <div class="me-goals">
      <div class="mg">${goal ? FQ.Goals.card(goal, true) : `<div class="gcard empty"><div class="g-e">📌</div><div class="g-body"><b>No goal yet</b><small>Tap 📌 on anything in the Shop to save up for it. Your progress shows here and on your session results.</small></div></div>`}</div>
      <div class="mg">${nb ? `<div class="gcard"><div class="g-e">${nb[0].e}</div><div class="g-body"><b>Next badge: ${FQ.esc(nb[0].n)}</b><div class="g-bar stars"><i style="width:${nb[1] / nb[2] * 100}%"></i><span>${nb[1]} / ${nb[2]}</span></div><small class="g-tip">${FQ.esc(nb[0].d)} (+${nb[0].coins} 🪙)</small></div></div>` : ''}</div>
      <div class="mg">${buddy ? `<div class="gcard"><div class="g-e">${buddy.e}</div><div class="g-body"><b>Buddy: ${FQ.esc(buddy.name)}</b>${FQ.Friend.row(buddy.id)}<small class="g-tip">${FQ.Friend.next(buddy.id) ? `${FQ.Friend.next(buddy.id)} more first-try answer${FQ.Friend.next(buddy.id) > 1 ? 's' : ''} to the next heart` : '👑 Best Buddies!'}</small></div></div>` : `<div class="gcard empty"><div class="g-e">🤝</div><div class="g-body"><b>No Buddy yet</b><small>Pick one on the 🐾 Critters page. Buddies give a hint each session.</small></div></div>`}</div>
    </div>
    <div class="me-grid">
      <section class="room-wrap"><h2 class="shop-cat">🛋️ My Room <small class="shop-hint">Tap a spot to decorate it</small></h2>
        <div class="room ${wallCls}">
          <div class="r-floor"></div>
          <button class="r-wallbtn" data-spot="wall" title="Wallpaper">🖌️ Wallpaper</button>
          ${Object.entries(FQ.roomSpots).filter(([k]) => k !== 'wall').map(([k, sp]) => { const it = item(k);
            return `<button class="r-spot r-${k} ${it ? 'filled' : ''} ${pickSpot === k ? 'picking' : ''}" data-spot="${k}" style="left:${sp.x}%;top:${sp.y}%" aria-label="${sp.n}: ${it ? FQ.esc(it.n) : 'empty'}. Tap to change.">${it ? it.e : '<span class="r-empty">+</span>'}${k === 'pet' && buddy ? `<span class="r-buddy ${(S.shiny || {})[buddy.id] ? 'shinyglow' : ''}">${buddy.e}</span>` : ''}</button>`; }).join('')}
          <div class="r-trophies">${earnedBadges.slice(-6).map(b => `<span title="${FQ.esc(b.n)}">${b.e}</span>`).join('')}</div>
          <div class="r-shinies">${shinies.slice(0, 4).map(c => `<span class="shinyglow" title="Shiny ${FQ.esc(c.name)}">${c.e}</span>`).join('')}</div>
          <div class="r-avatar">${(S.shop && S.shop.avatar) || '⭐'}</div>
          ${pickSpot ? picker(pickSpot) : ''}
        </div>
        <div class="room-acts"><button class="btn small yellow" data-go2="shop">🛒 Buy decor</button><button class="btn small white" data-go2="collection">🐾 Pick a Buddy</button><span class="selcount">${Object.keys(room).filter(k => room[k]).length}/${Object.keys(FQ.roomSpots).length} spots decorated</span></div>
      </section>
      <section><h2 class="shop-cat">💰 Where My Coins Came From</h2>
        <div class="ledger">${sp.total ? `<div class="lsplit"><i style="width:${sp.pct}%"></i><span>📚 Lessons & practice ${sp.pct}% · 🎮 Games & bosses ${100 - sp.pct}%</span></div>` : ''}
          ${Object.entries(L).sort((a, b) => b[1] - a[1]).map(([k, v]) => { const c = FQ.coinCats[k] || FQ.coinCats.other; return `<div class="lrow"><span>${c.e} ${c.n}</span><div class="lbar"><i class="${c.learn === null ? 'neutral' : c.learn ? 'learn' : 'play'}" style="width:${v / tot * 100}%"></i></div><b>${v.toLocaleString()}</b></div>`; }).join('') || '<p class="selcount">Play a session to start earning!</p>'}
          <p class="selcount">💡 The biggest boosts come from learning: first-try answers (100), fixing a weak spot (📈 +40), mastering a review (🔁 +60), Evidence Hunt bullseyes (🎯 +30), and perfect sessions (💯 +150).</p></div>
      </section>
    </div>
    <h2 class="shop-cat">🏅 Trophy Case <small style="font-size:14px;opacity:.85">${earnedBadges.length} / ${FQ.badges.length} badges</small></h2>
    <div class="trophies">${FQ.badges.map(b => { const got = (S.badges || {})[b.id]; const [a, t] = b.prog(); return `<div class="tro ${got ? 'got' : ''}"><div class="te">${b.e}</div><b>${FQ.esc(b.n)}</b><small>${FQ.esc(b.d)}</small>${got ? `<span class="tdate">✔ ${got} · +${b.coins} 🪙</span>` : `<div class="tprog"><i style="width:${Math.min(100, a / t * 100)}%"></i></div><span class="tnum">${Math.min(a, t)} / ${t} · +${b.coins} 🪙</span>`}</div>`; }).join('')}</div>
  </div>`;
  main.querySelectorAll('[data-go2]').forEach(b => b.onclick = () => go(b.dataset.go2));
  main.querySelectorAll('[data-spot]').forEach(b => b.onclick = () => FQ.renderMe(pickSpot === b.dataset.spot ? null : b.dataset.spot));
  const cp = main.querySelector('[data-closepick]'); if (cp) cp.onclick = () => FQ.renderMe();
  main.querySelectorAll('[data-place]').forEach(b => b.onclick = () => { if (b.dataset.place) room[pickSpot] = b.dataset.place; else delete room[pickSpot];
    if (FQ.state.slot) FQ.Slots.save(); FQ.checkBadges(); FQ.renderMe(pickSpot); });
};

/* session coin report for the results screen */
FQ.coinReport = R => {
  const sp = FQ.coinSplit(R.led || {}), goal = FQ.Goals.pinned(), nb = FQ.Goals.nextBadge();
  if (!R.coins && !goal) return '';
  return `<div class="panel full coinreport"><h3 class="rh">🪙 Coin Report</h3><div class="cr-grid">
    <div><big>${(R.coins || 0).toLocaleString()}</big> coins this session${sp.total ? `<div class="lsplit sm"><i style="width:${sp.pct}%"></i><span>📚 ${sp.learn} from learning · 🎮 ${sp.play} from games</span></div>` : ''}
      ${Object.entries(R.led || {}).filter(([, v]) => v).map(([k, v]) => { const c = FQ.coinCats[k] || FQ.coinCats.other; return `<span class="cr-chip">${c.e} ${c.n} +${v}</span>`; }).join('')}</div>
    <div>${goal ? FQ.Goals.card(goal, true) : '<small>📌 Pin a goal in the Shop to track it here.</small>'}</div>
    <div>${nb ? `<div class="gcard"><div class="g-e">${nb[0].e}</div><div class="g-body"><b>Next badge: ${FQ.esc(nb[0].n)}</b><div class="g-bar stars"><i style="width:${nb[1] / nb[2] * 100}%"></i><span>${nb[1]} / ${nb[2]}</span></div></div></div>` : ''}</div>
  </div></div>`;
};
