/* Forward Quest — progress: 5 save slots (this browser), progress codes (copy/paste anywhere),
   coin shop + companions, and spaced review of missed questions. */
window.FQ = window.FQ || {};

/* ---------------- state defaults ---------------- */
FQ.ensureState = () => {
  const S = FQ.state;
  if (S.earned == null) S.earned = S.coins || 0;
  S.shop = S.shop || { owned: [], avatar: '⭐', title: '', theme: 'purple', companion: null };
  S.review = S.review || {};      // itemId -> { lid, due, box }
  S.warmups = S.warmups || 0;
  S.bosses = S.bosses || {};       // world -> wins
  S.best = S.best || {};
  S.surgeon = S.surgeon || { done: 0, best: {} };
  S.learnLog = S.learnLog || { w: {}, c: {}, t: {}, q: {}, tr: { ok: 0, n: 0 } };   // woven teaching opened (js/weave.js)
  S.coach = S.coach || { s: {}, c: [0, 0, 0, 0], k: 0, sp: {}, tr: 0, tp: {} };   // Skill Coach (js/coach.js)
  return S;
};

/* ---------------- shop catalog ---------------- */
FQ.shopItems = [
  // avatars
  ...[['fox', '🦊', 'Fox', 400], ['panda', '🐼', 'Panda', 400], ['frog', '🐸', 'Frog', 400], ['octo', '🐙', 'Octopus', 600], ['robot', '🤖', 'Robot', 900], ['alien', '👽', 'Alien', 900], ['unicorn', '🦄', 'Unicorn', 900], ['dragon', '🐲', 'Dragon', 1500], ['trex', '🦖', 'T-Rex', 1500], ['wizard', '🧙', 'Wizard', 2000], ['ninja', '🥷', 'Ninja', 2000], ['crown', '👑', 'Royalty', 3000]]
    .map(([id, e, n, p]) => ({ id: 'av-' + id, cat: 'Avatars', e, n, p, desc: 'Your icon on leaderboards and the top bar.' })),
  // titles
  ...[['trap', '🪤', 'Trap Hunter', 600], ['comma', '🦎', 'Comma Chameleon', 600], ['evid', '🔎', 'Evidence Detective', 900], ['gram', '🏋️', 'Grammar Guru', 900], ['word', '🪄', 'Word Wizard', 900], ['boss', '🐉', 'Boss Slayer', 2000], ['legend', '🌟', 'Forward Legend', 3000]]
    .map(([id, e, n, p]) => ({ id: 'ti-' + id, cat: 'Titles', e, n, p, desc: 'A title shown next to your name.' })),
  // themes
  ...[['purple', '💜', 'Classic Purple', 0], ['ocean', '🌊', 'Ocean', 1200], ['sunset', '🌅', 'Sunset', 1200], ['forest', '🌲', 'Forest', 1200], ['midnight', '🌌', 'Midnight', 1500], ['candy', '🍬', 'Candy', 1500]]
    .map(([id, e, n, p]) => ({ id: 'th-' + id, cat: 'Themes', e, n, p, desc: 'Changes the background colors.' })),
  // companions
  { id: 'co-tortoise', cat: 'Companions', e: '🐢', n: 'Tortoise', p: 2500, desc: '+15 seconds in every Bonus Game.' },
  { id: 'co-squirrel', cat: 'Companions', e: '🐿️', n: 'Squirrel', p: 3000, desc: 'Start every Bonus Game with +1 ⚡ Power Card.' },
  { id: 'co-bee', cat: 'Companions', e: '🐝', n: 'Bee', p: 3000, desc: 'Start every Bonus Game with +1 🛡️ Shield.' },
  { id: 'co-owl', cat: 'Companions', e: '🦉', n: 'Owl', p: 4000, desc: 'Start every Bonus Game and Boss fight with +1 🪤 Trap Buster.' },
  { id: 'co-cat', cat: 'Companions', e: '🐱', n: 'Cat', p: 3500, desc: '+25% coins in Grammar Gym and Test Talk.' },
  // boxes (repeatable)
  { id: 'bx-box', cat: 'Critter Boxes', e: '🎁', n: 'Critter Box', p: 800, desc: 'A random critter.', repeat: true },
  { id: 'bx-mega', cat: 'Critter Boxes', e: '💎', n: 'Mega Box', p: 2500, desc: 'Guaranteed Rare or better.', repeat: true }
];
/* star / badge gates (balance: the best stuff needs learning progress, not just coins) */
(() => {
  const gate = { 'av-dragon': 10, 'av-trex': 10, 'av-wizard': 15, 'av-ninja': 15, 'av-crown': 25, 'ti-legend': 30, 'ti-boss': 0, 'th-midnight': 10, 'th-candy': 15, 'co-owl': 12, 'co-cat': 8, 'co-squirrel': 5, 'co-bee': 5, 'bx-mega': 8 };
  FQ.shopItems.forEach(i => { if (gate[i.id]) i.stars = gate[i.id]; });
  const b = FQ.shopItems.find(i => i.id === 'ti-boss'); if (b) b.badge = 'boss1';
  const l = FQ.shopItems.find(i => i.id === 'ti-legend'); if (l) l.badge = 'star25';
})();
FQ.itemLock = i => {
  const got = FQ.GameKit.totals().got;
  if (i.stars && got < i.stars) return `🔒 Needs ${i.stars} ★ (you have ${got})`;
  if (i.badge && !((FQ.state.badges || {})[i.badge])) { const B = (FQ.badges || []).find(x => x.id === i.badge); return `🔒 Needs badge: ${B ? B.e + ' ' + B.n : i.badge}`; }
  return '';
};
FQ.companion = () => { const id = FQ.state.shop && FQ.state.shop.companion; return id ? id.replace('co-', '') : null; };
FQ.applyShop = () => {
  const S = FQ.ensureState().shop, b = document.body;
  [...b.classList].filter(c => c.startsWith('theme-')).forEach(c => b.classList.remove(c));
  if (S.theme && S.theme !== 'purple') b.classList.add('theme-' + S.theme);
};
FQ.titleText = () => { const t = FQ.shopItems.find(i => i.id === FQ.state.shop.title); return t ? `${t.e} ${t.n}` : ''; };

/* ---------------- spaced review ---------------- */
FQ.Review = {
  add(L, it) {
    if (!FQ.GameKit.quickQ(L, it)) return;
    const S = FQ.ensureState(); delete S.review[it.id]; S.review[it.id] = { lid: L.id, due: S.warmups + 1, box: 0 };
    // keep the newest 8 so the list can shrink; older misses still count as weak skills in the Skill Coach
    const ids = Object.keys(S.review); if (ids.length > 8) ids.slice(0, ids.length - 8).forEach(id => delete S.review[id]);
  },
  due(exceptLid, n = 2) {
    const S = FQ.ensureState();
    return Object.entries(S.review).filter(([id, r]) => r.lid !== exceptLid && r.due <= S.warmups)
      .sort((a, b) => a[1].due - b[1].due).slice(0, n)
      .map(([id, r]) => { const L = FQ.lessons.find(l => l.id === r.lid); const it = L && L.items.find(i => i.id === id); const q = it && FQ.GameKit.quickQ(L, it); return q ? { id, L, it, q } : null; }).filter(Boolean);
  },
  answer(id, ok) {
    const S = FQ.ensureState(), r = S.review[id]; if (!r) return;
    if (ok) { FQ.visitFixes = (FQ.visitFixes || 0) + 1; if (FQ.visitFixes >= 3 && FQ.Rewards) FQ.Rewards.unlock('🔓 You fixed 3 old mistakes, so you earned it! The games and Shop are open for the rest of class.'); r.box++; if (r.box >= 3) { delete S.review[id]; S.reviewMastered = (S.reviewMastered || 0) + 1; return 'mastered'; } r.due = S.warmups + [0, 2, 4][r.box]; }
    else { r.box = 0; r.due = S.warmups + 1; }
  }
};

/* ---------------- save slots (this browser) ---------------- */
const SLOT_KEY = n => 'forwardquest-slot-' + n;
FQ.Slots = {
  available() { try { localStorage.setItem('fq-test', '1'); localStorage.removeItem('fq-test'); return true; } catch (e) { return false; } },
  list() { return [1, 2, 3, 4, 5].map(n => { try { const raw = localStorage.getItem(SLOT_KEY(n)); return raw ? { n, ...JSON.parse(raw).meta } : { n, empty: true }; } catch (e) { return { n, empty: true }; } }); },
  save() {
    const n = FQ.state.slot; if (!n || !FQ.Slots.available()) return false;
    const st = { ...FQ.state, startedAt: String(FQ.state.startedAt) };
    const stars = FQ.lessons.filter(L => L.ready).reduce((s, L) => s + FQ.GameKit.stars(L), 0);
    const meta = { name: FQ.state.player, stars, coins: FQ.state.coins, avatar: FQ.state.shop.avatar, saved: new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) };
    try { localStorage.setItem(SLOT_KEY(n), JSON.stringify({ meta, st })); return true; } catch (e) { return false; }
  },
  load(n) {
    try {
      const raw = JSON.parse(localStorage.getItem(SLOT_KEY(n))); if (!raw) return false;
      FQ.restore(raw.st); FQ.state.slot = n; return true;
    } catch (e) { return false; }
  },
  remove(n) { try { localStorage.removeItem(SLOT_KEY(n)); } catch (e) { } }
};
FQ.restore = st => {
  const keep = ['player', 'coins', 'earned', 'streak', 'bestStreak', 'testMode', 'results', 'critters', 'shop', 'review', 'warmups', 'bosses', 'best', 'surgeon', 'reviewMastered', 'ledger', 'badges', 'shiny', 'dust', 'buddy', 'room', 'book', 'weakStd', 'goal', 'friend', 'seenHelp', 'learnLog', 'rehearsalTM', 'coach', 'rush', 'words', 'seen'];
  // a field this save doesn't have goes back to its starting value, so nothing carries over from the last student on this Chromebook
  const base = { player: '', coins: 0, streak: 0, bestStreak: 0, testMode: false, results: {}, critters: {}, warmups: 0 };
  keep.forEach(k => { if (st[k] !== undefined) FQ.state[k] = st[k]; else if (k in base) FQ.state[k] = JSON.parse(JSON.stringify(base[k])); else delete FQ.state[k]; });
  if (!st.coach) delete FQ.state.coach;   // an older save: don't keep the last student's Skill Coach progress
  if (!st.book) { delete FQ.state.book; FQ.state.room = st.room || {}; }   // older saves: the Sticker Book is built from what was in My Room
  FQ.state.startedAt = new Date();
  FQ.ensureState(); FQ.run = null; FQ.applyShop();
};

/* ---------------- progress codes (copy/paste) ---------------- */
const b64 = s => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64 = s => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));
const sum = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 1296; return h.toString(36).padStart(2, '0'); };
FQ.Code = {
  make() {
    const S = FQ.ensureState(), r = {};
    FQ.lessons.forEach(L => {
      const x = S.results[L.id]; if (!x) return;
      const items = L.codeItems.map(it => { const rec = x.items[it.id]; if (!rec || rec.status === 'retry') return '--'; return ({ ok: 'o', half: 'h', miss: 'm' }[rec.status] || '-') + ((rec.traps && rec.traps[0]) || '_'); }).join('');
      const gym = (x.gym || []), talk = (x.talk || []);
      r[L.id] = [x.stars || 0, items, gym.map(g => g.k + (g.ok ? 1 : 0)).join('.'), talk.filter(t => t.ok).length + '/' + talk.length, x.boxes || 0, (x.opened || []).join(','), x.game ? (x.game.win ? 1 : 0) : -1, x.rematch ? x.rematch.correct + '/' + x.rematch.total : '', x.perfectPaid ? 1 : 0];
    });
    const o = { v: 1, n: S.player, c: S.coins, e: S.earned, k: S.critters, b: S.best, s: S.shop, rv: S.review, w: S.warmups, x: S.bosses, sg: S.surgeon, m: S.reviewMastered || 0, lg: S.ledger, bd: S.badges, sh: S.shiny, du: S.dust, bu: S.buddy, rm: S.book ? undefined : S.room, sb: FQ.Stickers.pack() || undefined, ws: S.weakStd, bs: S.bestStreak, gl: S.goal || null, fr: S.friend || {}, hp: S.seenHelp ? 1 : 0, ll: (() => { const g = S.learnLog || {}, n = o => Object.keys(o || {}).length; return [n(g.w), Object.keys(g.c || {}).filter(k => k.charAt(0) !== '✓').length, n(g.t), n(g.q), (g.tr || {}).ok || 0, (g.tr || {}).n || 0]; })(), co: S.coach, ru: S.rush, wd: S.words && Object.keys(S.words).length ? S.words : undefined, sn: S.seen && Object.keys(S.seen).length ? Object.keys(S.seen).join('.') : undefined, r };
    const json = JSON.stringify(o);
    if (window.LZString) { const z = LZString.compressToEncodedURIComponent(json); return 'FQ2.' + z + '.' + sum(z); }
    const body = b64(json);
    return 'FQ1.' + body + '.' + sum(body);
  },
  read(code) {
    const m = String(code).trim().replace(/\s+/g, '').match(/^FQ([12])\.([A-Za-z0-9_$+-]+)\.([0-9a-z]{2})$/);
    if (!m) throw new Error('That doesn’t look like a Forward Quest code. It should start with FQ2. (or FQ1.)');
    if (sum(m[2]) !== m[3]) throw new Error('This code has a typo in it. Copy the whole code again.');
    let o;
    try { o = m[1] === '2' ? JSON.parse(LZString.decompressFromEncodedURIComponent(m[2])) : JSON.parse(unb64(m[2])); }
    catch (e) { throw new Error('This code is incomplete. Copy the whole code again.'); }
    if (!o) throw new Error('This code is incomplete. Copy the whole code again.');
    const st = { player: o.n, coins: o.c, earned: o.e, critters: o.k || {}, best: o.b || {}, shop: o.s, review: o.rv || {}, warmups: o.w || 0, bosses: o.x || {}, surgeon: o.sg, reviewMastered: o.m || 0, ledger: o.lg || {}, badges: o.bd || {}, shiny: o.sh || {}, dust: o.du || 0, buddy: o.bu || null, room: o.rm || {}, book: FQ.Stickers.unpack(o.sb) || undefined, weakStd: o.ws || {}, bestStreak: o.bs || 0, goal: o.gl || null, friend: o.fr || {}, seenHelp: !!o.hp, results: {}, coach: o.co || undefined, rush: o.ru || undefined, words: o.wd || undefined, seen: o.sn ? String(o.sn).split('.').reduce((a, k) => { a[k] = 1; return a; }, {}) : undefined, learnLog: (() => { const a = o.ll || [], fill = (k, n) => { const x = {}; for (let i = 0; i < (n || 0); i++) x[k + i] = 1; return x; }; return { w: fill('w', a[0]), c: fill('c', a[1]), t: fill('t', a[2]), q: fill('q', a[3]), tr: { ok: a[4] || 0, n: a[5] || 0 }, fromCode: 1 }; })() };
    Object.entries(o.r || {}).forEach(([lid, a]) => {
      const L = FQ.lessons.find(l => l.id === lid); if (!L) return;
      const items = {};
      L.codeItems.forEach((it, i) => { const s = a[1].slice(i * 2, i * 2 + 2); const status = { o: 'ok', h: 'half', m: 'miss' }[s[0]]; if (!status) return; items[it.id] = { id: it.id, status, standard: it.standard, skill: it.skill, bonus: !!it.bonus, dok: it.dok, type: it.type, traps: s[1] && s[1] !== '_' ? [s[1]] : [], writing: null }; });
      const gym = a[2] ? a[2].split('.').filter(Boolean).map(t => ({ k: t.slice(0, 2), std: (FQ.gymSkills[t.slice(0, 2)] || {}).std || '', ok: t[2] === '1' })) : [];
      const [tok, tn] = String(a[3] || '0/0').split('/').map(Number);
      const talk = [...Array(tn || 0)].map((_, i) => ({ w: '', ok: i < tok }));
      items && (st.results[lid] = { perfectPaid: a[8] === 1, items, miniOk: null, game: a[6] >= 0 ? { win: a[6] === 1, label: a[6] === 1 ? '🏆 Win' : 'Played', correct: 0, answered: 0 } : null, finished: false, boxes: a[4] || 0, opened: typeof a[5] === 'string' ? a[5].split(',').filter(id => FQ.critters.some(c => c.id === id)) : [], gym, talk, stars: a[0] || 0, rematch: a[7] ? { correct: +a[7].split('/')[0], total: +a[7].split('/')[1], focus: '' } : null });
    });
    return st;
  }
};

/* ---------------- UI pieces ---------------- */
FQ.slotsHTML = () => {
  if (!FQ.Slots.available()) return '<p class="slot-note">💾 Save slots aren’t available in this browser. Use a progress code instead.</p>';
  return `<div class="slots" role="list">${FQ.Slots.list().map(s => s.empty
    ? `<button class="slot empty" role="listitem" data-slot="${s.n}"><b>Slot ${s.n}</b><span>Empty: start here</span></button>`
    : `<div class="slot" role="listitem"><button class="slot-load" data-load="${s.n}"><span class="sav">${s.avatar || '⭐'}</span><b>${FQ.esc(s.name || 'Player')}</b><span>★ ${s.stars} · 🪙 ${Number(s.coins || 0).toLocaleString()}</span><small>${s.saved || ''}</small></button><button class="slot-del" data-del="${s.n}" aria-label="Delete slot ${s.n}">🗑</button></div>`).join('')}</div>
    <p class="slot-note">💾 Slots save on <b>this Chromebook’s browser</b>. If you share a login, delete your slot when you finish, or use a progress code.</p>`;
};
FQ.showCode = () => {
  const code = FQ.Code.make();
  const back = document.createElement('div'); back.className = 'modal-back';
  back.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="code-h" style="max-width:640px">
    <div class="mhead"><h2 id="code-h">🔑 Your Progress Code</h2><button class="btn small white x" data-close>✕ Close</button></div>
    <p>Copy this code and keep it somewhere safe (or turn it in if your teacher asks). Next time, paste it on the home screen under <b>Load a code</b> to get your stars, coins, critters, and shop items back.</p>
    <textarea class="codebox" readonly aria-label="Progress code">${code}</textarea>
    <div class="submitbar"><button class="btn green" data-copy>📋 Copy Code</button><span class="selcount">${code.length} characters</span></div></div>`;
  document.body.appendChild(back);
  const ta = back.querySelector('textarea'); ta.focus(); ta.select();
  back.querySelector('[data-copy]').onclick = async () => { try { await navigator.clipboard.writeText(code); FQ.toast('Code copied! 📋'); } catch (e) { ta.select(); document.execCommand('copy'); FQ.toast('Code copied! 📋'); } };
  back.addEventListener('click', e => { if (e.target === back || e.target.closest('[data-close]')) back.remove(); });
};
FQ.askCode = onLoad => {
  const back = document.createElement('div'); back.className = 'modal-back';
  back.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="lc-h" style="max-width:640px">
    <div class="mhead"><h2 id="lc-h">🔑 Load a Progress Code</h2><button class="btn small white x" data-close>✕ Close</button></div>
    <p>Paste your whole code (it starts with <b>FQ2.</b> or <b>FQ1.</b>). Use your <b>newest</b> code.</p>
    <textarea class="codebox" aria-label="Paste your progress code"></textarea><p class="code-err" role="alert"></p>
    <div class="submitbar"><button class="btn green" data-go-code>▶ Load My Progress</button></div></div>`;
  document.body.appendChild(back);
  const ta = back.querySelector('textarea'); ta.focus();
  back.querySelector('[data-go-code]').onclick = () => {
    try { const st = FQ.Code.read(ta.value); FQ.restore(st); back.remove(); onLoad && onLoad(); FQ.toast(`Welcome back, ${FQ.state.player}! 🎉`); }
    catch (e) { back.querySelector('.code-err').textContent = '⚠️ ' + e.message; }
  };
  back.addEventListener('click', e => { if (e.target === back || e.target.closest('[data-close]')) back.remove(); });
};
