/* Forward Quest — economy v2: coin ledger (learning vs. play), badges & trophy case, critters (shiny at 3 copies),
   the Sticker Book page (the book itself is js/stickers.js), lesson buddy (any collected critter), star-gated shop items.
   Balance goal: ~75%+ of coins come from learning; games are a bonus, never the main income. */
window.FQ = window.FQ || {};

/* ---------------- ledger ---------------- */
FQ.coinCats = {
  answers: { n: 'Practice answers', e: '🎯', learn: true }, growth: { n: 'Growth (fixed a weak spot)', e: '📈', learn: true },
  perfect: { n: 'Perfect sessions', e: '💯', learn: true }, review: { n: 'Spaced review', e: '🔁', learn: true },
  evidence: { n: 'Evidence Hunt', e: '🔎', learn: true }, gym: { n: 'Grammar Gym', e: '🏋️', learn: true },
  talk: { n: 'Test Talk', e: '💬', learn: true }, writing: { n: 'Writing Studio', e: '✍️', learn: true },
  surgeon: { n: 'Paragraph Surgeon', e: '🩺', learn: true }, mini: { n: 'Mini-lessons', e: '📘', learn: true }, coach: { n: 'Skill Coach', e: '🎓', learn: true }, expert: { n: 'Expert Round', e: '🧠', learn: true },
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
  { id: 'shiny', e: '✨', n: 'Shiny Hunter', d: 'Get 3 of the same critter so it turns shiny.', coins: 200, prog: () => [Object.keys(FQ.state.shiny || {}).length, 1] },
  { id: 'bff', e: '💞', n: 'Best Buddies', d: 'Reach 5 hearts with a Buddy (answer questions right on the first try with your Buddy).', coins: 300, prog: () => [Math.max(0, ...Object.values(FQ.state.friend || {}).map(v => FQ.Friend.hearts(v))), 5] },
  { id: 'decor', e: '🎨', n: 'Sticker Artist', d: 'Use 8 different stickers in your Sticker Book.', coins: 100, prog: () => [FQ.Stickers.kindsUsed(), 8] },
  { id: 'stickerset', e: '📒', n: 'Set Finisher', d: 'Collect every sticker in one set from the Shop.', coins: 300, prog: () => [FQ.StickerArt.SETS.filter(FQ.Stickers.setDone).length, 1] }
];
FQ.checkBadges = (quiet) => {
  const S = FQ.ensureState(); S.badges = S.badges || {};
  const fresh = FQ.badges.filter(b => !S.badges[b.id] && (() => { const [a, t] = b.prog(); return a >= t; })());
  fresh.forEach((b, i) => {
    S.badges[b.id] = new Date().toLocaleDateString();
    if (window.award) award(b.coins, null, '', 'badges');
    if (!quiet) setTimeout(() => { const t = document.createElement('div'); t.className = 'badge-pop'; t.innerHTML = `${FQ.StickerArt.html('bd-' + b.id)}<div><small>BADGE UNLOCKED</small><b>${FQ.esc(b.n)}</b><em>+${b.coins} 🪙</em></div>`; document.body.appendChild(t); FQ.StickerArt.paint(t); FQ.say && FQ.say(`Badge unlocked: ${b.n}`); setTimeout(() => t.remove(), 3600); }, 600 + i * 1200);
  });
  return fresh;
};

/* ---------------- critters: simple rules ----------------
   A box gives a critter. 3 of the same critter = it turns ✨ shiny by itself. Once it is shiny,
   more copies pay a few coins instead. (Older saves: dust turns into coins, and 3+ copies turn shiny.) */
FQ.dupeCoins = { Common: 40, Uncommon: 60, Rare: 100, Epic: 150, Legendary: 250, Chroma: 400 };
FQ.coinCats.spare = { n: 'Spare critters', e: '🐾', learn: false };
FQ.Critters = {
  collect(id) {
    const S = FQ.ensureState(), c = FQ.critters.find(x => x.id === id); S.shiny = S.shiny || {};
    const before = S.critters[id] || 0, wasShiny = !!S.shiny[id];
    S.critters[id] = before + 1;
    const res = { c, isNew: !before, n: before + 1, shinyNow: false, coins: 0 };
    if (!wasShiny && res.n >= 3) { S.shiny[id] = true; res.shinyNow = true; }
    else if (wasShiny && window.award) { res.coins = FQ.dupeCoins[c.r] || 40; award(res.coins, false, '', 'spare'); }
    if (FQ.Reveal) { FQ.Reveal.apply(); FQ.Reveal.check(); }
    if (FQ.state.slot) FQ.Slots.save();
    return res;
  },
  migrate() {
    const S = FQ.state; if (!S.player || !S.critters) return;
    S.shiny = S.shiny || {};
    Object.keys(S.critters).forEach(id => { if (S.critters[id] >= 3) S.shiny[id] = true; });
    if (S.dust > 0 && window.award) { const d = S.dust; S.dust = 0; award(d, false, '', 'spare'); setTimeout(() => FQ.toast(`🔮 Dust is gone from the game, so your ${d} dust turned into ${d} coins!`, 4500), 800); }
  },
  copiesLine(c) {
    const S = FQ.ensureState(), n = S.critters[c.id] || 0, sh = (S.shiny || {})[c.id];
    return sh ? '✨ Shiny! Extra copies pay coins.' : `${'●'.repeat(Math.min(n, 3))}${'○'.repeat(Math.max(0, 3 - n))} ${n} of 3 for ✨ shiny`;
  }
};
// the big box-opening moment (Results screen and Shop)
FQ.openBox = res => {
  const c = res.c, S = FQ.ensureState(), sh = (S.shiny || {})[c.id], col = FQ.rarities[c.r].color, big = ['Epic', 'Legendary', 'Chroma'].includes(c.r), tip = FQ.critterTips[c.id];
  const back = document.createElement('div'); back.className = 'modal-back cbx-back';
  back.innerHTML = `<div class="cbx ${big ? 'big' : ''} ${sh ? 'shiny' : ''}" role="dialog" aria-modal="true" aria-labelledby="cbx-h" style="--rc:${col}">
    <div class="cbx-rays" aria-hidden="true"></div><div class="cbx-box" aria-hidden="true">🎁</div>
    <div class="cbx-show">
      <div class="cbx-tag">${res.isNew ? '🆕 NEW CRITTER!' : res.shinyNow ? '✨ 3 copies: it turned SHINY!' : res.coins ? `Spare copy: +${res.coins} 🪙` : `Another one! You have ${res.n}.`}</div>
      <div class="cbx-face">${c.e}</div>
      <h2 id="cbx-h">${FQ.esc(c.name)}</h2><div class="cbx-rar">${c.r}${sh ? ' · ✨ Shiny' : ''}</div>
      ${tip ? `<p class="cbx-tip"><b>💡 Skill power:</b> ${FQ.esc(tip)}</p>` : ''}
      <p class="cbx-prog">${FQ.Critters.copiesLine(c)}</p>
      <div class="cbx-btns"><button class="btn yellow" data-cbx-ok>Awesome!</button><button class="btn white" data-cbx-stick>📒 Stick it in my book</button></div>
    </div></div>`;
  document.body.appendChild(back);
  const close = () => { back.remove(); document.removeEventListener('keydown', key); };
  const key = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', key);
  back.addEventListener('click', e => { if (e.target === back || e.target.closest('[data-cbx-ok]')) close(); });
  back.querySelector('[data-cbx-stick]').onclick = () => { close(); FQ.Stickers.open({ add: 'cr-' + c.id }); };
  const burst = () => { const m = back.querySelector('.cbx'); if (!m || !FQ.FX) return; const fx = FQ.FX.on(document.body), [x, y] = fx.center(m.querySelector('.cbx-face')); fx.ring(x, y, { r: big ? 240 : 150, w: big ? 20 : 12, color: col }); fx.spark(x, y, { n: big ? 50 : 26, shape: 'star', colors: [col, '#fff', '#fde047'], speed: big ? 480 : 320, size: 6 }); if (big || res.shinyNow) FQ.confetti(); };
  if (FQ.still && FQ.still()) { back.querySelector('.cbx').classList.add('open'); }
  else setTimeout(() => { const m = back.querySelector('.cbx'); if (m) { m.classList.add('open'); burst(); } }, 850);
  setTimeout(() => { const b = back.querySelector('[data-cbx-ok]'); if (b) b.focus(); }, 900);
  if (FQ.say) FQ.say(`${res.isNew ? 'New critter' : 'Critter'}: ${c.name}, ${c.r}.`);
};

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
      ${i.starPage ? '' : `<div class="g-bar coins" title="Coins"><i style="width:${cp}%"></i><span>🪙 ${g.coins ? g.coins.toLocaleString() + ' to go' : 'enough coins ✔'}</span></div>`}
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

// stickers and page backgrounds come first in the Shop
FQ.shopItems.unshift(...FQ.Stickers.items);

/* ---------------- Critters page: the collection, with a field guide for each critter ---------------- */
FQ.critterGuide = id => {
  const S = FQ.ensureState(), c = FQ.critters.find(x => x.id === id), sh = (S.shiny || {})[id], buddy = S.buddy === id, n = S.critters[id] || 0;
  const back = document.createElement('div'); back.className = 'modal-back';
  back.innerHTML = `<div class="modal cguide ${sh ? 'shiny' : ''}" role="dialog" aria-modal="true" aria-labelledby="cg-h" style="--rc:${FQ.rarities[c.r].color}">
    <div class="cg-face">${c.e}${buddy ? '<span class="cg-bud">🤝</span>' : ''}</div>
    <h2 id="cg-h">${FQ.esc(c.name)}</h2><div class="cbx-rar">${c.r}${sh ? ' · ✨ Shiny' : ''} · you have ${n}</div>
    ${FQ.critterTips[id] ? `<p class="cbx-tip"><b>💡 Skill power:</b> ${FQ.esc(FQ.critterTips[id])}</p>` : ''}
    <p class="cbx-prog">${FQ.Critters.copiesLine(c)}</p>
    ${buddy || FQ.Friend.of(id) ? `<p class="cg-friend">Friendship ${FQ.Friend.row(id)}</p>` : ''}
    <div class="cbx-btns">${buddy ? '<span class="buddytag">🤝 Your Buddy</span>' : `<button class="btn green" data-cg-buddy>🤝 Make my Buddy</button>`}<button class="btn white" data-cg-stick>📒 Stick it</button><button class="btn white" data-close>Close</button></div></div>`;
  document.body.appendChild(back);
  back.addEventListener('click', e => { if (e.target === back || e.target.closest('[data-close]')) back.remove(); });
  const bb = back.querySelector('[data-cg-buddy]'); if (bb) bb.onclick = () => { S.buddy = id; back.remove(); FQ.toast(`🤝 ${c.name} is your Buddy now! Look for it next to your practice questions.`); if (FQ.state.slot) FQ.Slots.save(); FQ.checkBadges(); FQ.renderCritters(); };
  back.querySelector('[data-cg-stick]').onclick = () => { back.remove(); FQ.Stickers.open({ add: 'cr-' + id }); };
  setTimeout(() => { const f = back.querySelector('button'); if (f) f.focus(); }, 30);
};
FQ.renderCritters = () => {
  const S = FQ.ensureState(), main = document.getElementById('main'), have = FQ.critters.filter(c => S.critters[c.id] > 0).length, all = FQ.critters.length;
  const buddy = FQ.Buddy.current(), nShiny = Object.keys(S.shiny || {}).length;
  main.innerHTML = `<div class="page">
    <h1 class="page-title">🐾 Critter Collection</h1>
    <div class="crit-hero">
      <div class="crit-ring" style="--p:${have / all * 100}"><b>${have}</b><small>of ${all} found</small></div>
      <ul class="crit-rules">
        <li><span aria-hidden="true">🎁</span><div><b>Critter Boxes</b> come from your sessions (one for each ⭐ star) and from the Shop.</div></li>
        <li><span aria-hidden="true">✨</span><div><b>Shiny:</b> get 3 of the same critter and it turns shiny by itself.${nShiny ? ` You have ${nShiny}!` : ''}</div></li>
        <li><span aria-hidden="true">🤝</span><div><b>Buddy:</b> tap a critter to make it your Buddy. It cheers you on and gives a hint each session.</div></li>
      </ul>
      <div class="crit-buddy">${buddy ? `<div class="cb-face ${(S.shiny || {})[buddy.id] ? 'shiny' : ''}">${buddy.e}</div><b>${FQ.esc(buddy.name)}</b><small>your Buddy</small>${FQ.Friend.row(buddy.id)}` : '<div class="cb-face empty">🤝</div><b>No Buddy yet</b><small>Tap a critter you found</small>'}</div>
    </div>
    ${Object.keys(FQ.rarities).map(r => { const list = FQ.critters.filter(c => c.r === r), got = list.filter(c => S.critters[c.id] > 0).length; return `<h2 class="crit-rh" style="--rc:${FQ.rarities[r].color}"><span>${r}</span><small>${got} / ${list.length} found · ${FQ.rarities[r].weight}% of boxes</small></h2>
      <div class="crit-grid">${list.map(c => { const n = S.critters[c.id] || 0, sh = (S.shiny || {})[c.id], bud = S.buddy === c.id;
        return n ? `<button class="ctile ${sh ? 'shiny' : ''} ${bud ? 'isbuddy' : ''}" data-cg="${c.id}" style="--rc:${FQ.rarities[r].color}" aria-label="${FQ.esc(c.name)}, ${r}${sh ? ', shiny' : ''}${bud ? ', your Buddy' : ''}. Open its card."><span class="ct-face">${c.e}</span><b>${FQ.esc(c.name)}</b><span class="ct-dots" aria-hidden="true">${sh ? '✨' : '●'.repeat(Math.min(n, 3)) + '○'.repeat(Math.max(0, 3 - n))}</span>${bud ? '<span class="ct-bud" aria-hidden="true">🤝</span>' : ''}</button>`
          : `<button class="ctile unknown" data-cgx="${r}" style="--rc:${FQ.rarities[r].color}" aria-label="A ${r} critter you have not found yet"><span class="ct-face">${c.e}</span><b>???</b></button>`; }).join('')}</div>`; }).join('')}
    <div class="crit-shop"><button class="btn yellow" data-go-shop>🛒 Get a Critter Box in the Shop</button></div>
  </div>`;
  main.querySelectorAll('[data-cg]').forEach(b => b.onclick = () => FQ.critterGuide(b.dataset.cg));
  main.querySelectorAll('[data-cgx]').forEach(b => b.onclick = () => FQ.toast(`Not found yet! ${b.dataset.cgx} critters come out of about ${FQ.rarities[b.dataset.cgx].weight}% of Critter Boxes. Keep going!`, 3500));
  main.querySelector('[data-go-shop]').onclick = () => { go('shop'); const h = document.getElementById('cat-CritterBoxes'); if (h) h.scrollIntoView({ block: 'start' }); };
};
/* ---------------- Me: Sticker Book + goals + Coin Story + Trophy Case ---------------- */
const TIER_NAME = { bronze: 'Bronze', silver: 'Silver', gold: 'Gold' };
FQ.renderMe = todo => {   // todo: { add: sticker key } or { bg: background id } when the student comes from the Shop or Trophy Case
  const S = FQ.ensureState(), main = document.getElementById('main'), earned = FQ.badges.filter(b => (S.badges || {})[b.id]);
  const buddy = FQ.Buddy.current(), goal = FQ.Goals.pinned(), nb = FQ.Goals.nextBadge();
  const L = S.ledger || {}, sp = FQ.coinSplit(L), tot = Object.values(L).reduce((a, b) => a + b, 0) || 1;
  main.innerHTML = `<div class="page">
    <h1 class="page-title">📒 ${FQ.esc(S.player || 'Player')}’s Sticker Book <small class="me-title">${FQ.titleText ? FQ.titleText() : ''}</small></h1>
    ${FQ.Stickers.html()}
    <div class="me-goals">
      <div class="mg">${goal ? FQ.Goals.card(goal, true) : `<div class="gcard empty"><div class="g-e">📌</div><div class="g-body"><b>No goal yet</b><small>Tap 📌 on anything in the Shop to save up for it. Your progress shows here and on your session results.</small></div></div>`}</div>
      <div class="mg">${nb ? `<div class="gcard"><div class="g-e">${nb[0].e}</div><div class="g-body"><b>Next badge: ${FQ.esc(nb[0].n)}</b><div class="g-bar stars"><i style="width:${nb[1] / nb[2] * 100}%"></i><span>${nb[1]} / ${nb[2]}</span></div><small class="g-tip">${FQ.esc(nb[0].d)} (+${nb[0].coins} 🪙)</small></div></div>` : ''}</div>
      <div class="mg">${buddy ? `<div class="gcard"><div class="g-e">${buddy.e}</div><div class="g-body"><b>Buddy: ${FQ.esc(buddy.name)}</b>${FQ.Friend.row(buddy.id)}<small class="g-tip">${FQ.Friend.next(buddy.id) ? `${FQ.Friend.next(buddy.id)} more first-try answer${FQ.Friend.next(buddy.id) > 1 ? 's' : ''} to the next heart` : '👑 Best Buddies!'}</small></div></div>` : `<div class="gcard empty"><div class="g-e">🤝</div><div class="g-body"><b>No Buddy yet</b><small>${FQ.Reveal && !FQ.Reveal.isOpen('collection') ? 'Open your first Critter Box (finish a session) to meet the critters!' : 'Pick one on the 🐾 Critters page. Your Buddy cheers you on and gives a hint each session.'}</small></div></div>`}</div>
    </div>
    <h2 class="shop-cat">🏆 Trophy Case <small style="font-size:14px;opacity:.85">${earned.length} / ${FQ.badges.length} badges</small></h2>
    <div class="tcase"><div class="tcase-in">
      <details class="tcase-how"><summary>How do badges work?</summary><ul>
        <li>Each badge has a goal. The bar shows how close you are.</li>
        <li>Reach the goal and the badge is yours. The game checks by itself, so you don’t have to press anything.</li>
        <li>Each badge pays coins <b>one time</b>: Bronze 100–150, Silver 200–300, Gold 500–1,000.</li>
        <li>Every badge you earn is also a sticker for your Sticker Book.</li>
        <li>Badges are not the same as ⭐ stars. Stars come from finishing sessions, scoring 80%+ on the first try, and winning the Bonus Game.</li></ul></details>
      <div class="trophies">${FQ.badges.map(b => { const got = (S.badges || {})[b.id], [a, t] = b.prog(), tier = FQ.StickerArt.tierOf(b); return `<div class="tro ${got ? 'got' : ''}"><div class="te">${FQ.StickerArt.html('bd-' + b.id)}</div><span class="tier ${tier}">${TIER_NAME[tier]}</span><b>${FQ.esc(b.n)}</b><small>${FQ.esc(b.d)}</small>${got ? `<span class="tdate">✔ ${FQ.esc(got)} · +${b.coins.toLocaleString()} 🪙</span><button class="tstick" data-stick="bd-${b.id}" aria-label="Put the ${FQ.esc(b.n)} sticker in my book">📒 Stick it!</button>` : `<div class="tprog"><i style="width:${Math.min(100, a / t * 100)}%"></i></div><span class="tnum">${Math.min(a, t)} / ${t} · +${b.coins.toLocaleString()} 🪙</span>`}</div>`; }).join('')}</div>
    </div></div>
    <details class="me-coins"><summary>💰 Where my coins came from</summary>
    <div class="ledger">${sp.total ? `<div class="lsplit"><i style="width:${sp.pct}%"></i><span>📚 Lessons & practice ${sp.pct}% · 🎮 Games & bosses ${100 - sp.pct}%</span></div>` : ''}
      ${Object.entries(L).sort((a, b) => b[1] - a[1]).map(([k, v]) => { const c = FQ.coinCats[k] || FQ.coinCats.other; return `<div class="lrow"><span>${c.e} ${c.n}</span><div class="lbar"><i class="${c.learn === null ? 'neutral' : c.learn ? 'learn' : 'play'}" style="width:${v / tot * 100}%"></i></div><b>${v.toLocaleString()}</b></div>`; }).join('') || '<p class="selcount">Play a session to start earning!</p>'}
      <p class="selcount">💡 The biggest boosts come from learning: first-try answers (100), fixing a weak spot (📈 +40), mastering a review (🔁 +60), Evidence Hunt bullseyes (🎯 +30), and perfect sessions (💯 +150).</p></div></details>
  </div>`;
  FQ.Stickers.hydrate(main); FQ.Stickers.mount(main, todo);
  main.querySelectorAll('.tcase [data-stick]').forEach(b => b.onclick = () => FQ.Stickers.open({ add: b.dataset.stick }));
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

/* ---------------- extras open a little at a time (so Day 1 is simple) ----------------
   Day 1: Sessions, Vault, Shop, and the Sticker Book. The Arcade opens after the first finished session,
   Critters after the first critter. World Bosses show on the map once a session in that world is done.
   FQ.state.seen remembers which "New!" notes the student has already seen. */
FQ.Reveal = {
  feats: [
    { k: 'arcade', e: '🕹️', n: 'Arcade', open: () => finishedSessions().length > 0 || !!(FQ.days && FQ.Weave && FQ.days.some(FQ.Weave.dayDone)), d: 'Play the games from your sessions again, any time, for bonus coins.' },
    { k: 'collection', e: '🐾', n: 'Critters', open: () => Object.keys(FQ.state.critters || {}).some(id => FQ.state.critters[id] > 0), d: 'Every Critter Box holds a surprise critter. Collect them all, and pick a favorite to be your Buddy.' }
  ],
  isOpen(k) { const f = FQ.Reveal.feats.find(x => x.k === k); return !f || f.open(); },
  apply() { document.querySelectorAll('#nav [data-go]').forEach(b => b.classList.toggle('navhide', !FQ.Reveal.isOpen(b.dataset.go))); },
  check() {
    const S = FQ.state; if (!S.player) return;
    S.seen = S.seen || {};
    const fresh = FQ.Reveal.feats.filter(f => !S.seen[f.k] && f.open()); if (!fresh.length) return;
    fresh.forEach(f => { S.seen[f.k] = 1; }); if (S.slot) FQ.Slots.save();
    setTimeout(() => FQ.Reveal.pop(fresh), 1400);
  },
  pop(list, tries) {
    if (document.querySelector('.modal-back') && (tries || 0) < 60) { setTimeout(() => FQ.Reveal.pop(list, (tries || 0) + 1), 700); return; }   // wait until any open window closes
    const old = document.querySelector('.rv-pop'); if (old) old.remove();
    const el = document.createElement('div'); el.className = 'rv-pop'; el.setAttribute('role', 'status');
    el.innerHTML = `<div class="rv-tag">🆕 New!</div>${list.map(f => `<div class="rv-row"><span class="rv-e" aria-hidden="true">${f.e}</span><div><b>${FQ.esc(f.n)} is open!</b><small>${FQ.esc(f.d)}</small></div></div>`).join('')}
      <div class="rv-btns"><button class="btn small yellow" data-rv-go="${list[0].k}">👀 Take a look</button><button class="btn small white" data-rv-x>Later</button></div>`;
    document.body.appendChild(el);
    list.forEach(f => { const b = document.querySelector(`#nav [data-go="${f.k}"]`); if (b) { b.classList.remove('navnew'); void b.offsetWidth; b.classList.add('navnew'); setTimeout(() => b.classList.remove('navnew'), 6000); } });
    const close = () => { el.classList.add('out'); setTimeout(() => el.remove(), 250); };
    el.querySelector('[data-rv-x]').onclick = close;
    el.querySelector('[data-rv-go]').onclick = () => { close(); go(list[0].k); };
    setTimeout(() => { if (el.isConnected) close(); }, 14000);
  }
};