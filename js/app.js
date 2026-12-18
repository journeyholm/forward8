/* Forward Quest — app shell, screens, results, teacher view.
   NOTHING IS SAVED: all progress lives in memory and clears when the tab closes (shared Chromebooks). */
window.FQ = window.FQ || {};

FQ.state = {
  player: '', coins: 0, streak: 0, testMode: false, bestStreak: 0, startedAt: new Date(),
  results: {},          // lessonId -> { items:{id:record}, miniOk, game, finished, boxes, opened }
  critters: {}          // critterId -> count
};
FQ.run = null;          // the lesson in progress
let currentGame = null;

const $ = (s, r = document) => r.querySelector(s);
const main = () => $('#main');
const esc = FQ.esc;

/* ---------------- header / HUD ---------------- */
function level() { return 1 + Math.floor((FQ.state.earned || FQ.state.coins) / 600); }
function updateHUD() {
  $('#hud-name').textContent = FQ.state.player || 'Player';
  $('#hud-coins').textContent = FQ.state.coins.toLocaleString();
  $('#hud-lvl').textContent = 'Lv ' + level();
  $('#hud-xp').style.width = (((FQ.state.earned || FQ.state.coins) % 600) / 6) + '%';
  const av = FQ.state.shop ? FQ.state.shop.avatar : '👤'; const hn = $('#hud-name'); if (hn && hn.previousSibling) hn.previousSibling.textContent = (av || '👤') + ' '; if (hn) hn.parentElement.title = FQ.titleText ? FQ.titleText() : '';
  $('#hud-streak').textContent = FQ.state.streak;
  $('#hud-streak-chip').classList.toggle('hidden', FQ.state.streak < 2);
}
function award(n, anchor, note, cat) {
  FQ.state.coins += n; FQ.state.earned = (FQ.state.earned || 0) + n; if (FQ.ledger) FQ.ledger(n, cat); if (anchor !== false) FQ.coinPop(n, anchor); updateHUD();
  if (FQ.run) FQ.run.coins += n;
}
function setStreak(ok) {
  if (ok) { FQ.state.streak++; FQ.state.bestStreak = Math.max(FQ.state.bestStreak, FQ.state.streak); if (FQ.state.streak === 3 || FQ.state.streak === 5) FQ.toast(`🔥 ${FQ.state.streak} in a row! Streak bonus active!`); }
  else FQ.state.streak = 0;
  updateHUD();
}
function setNav(name) { document.querySelectorAll('#nav .btn').forEach(b => b.classList.toggle('active', b.dataset.go === name)); }

// set Test-Day Mode without a message or a redraw (the Dress Rehearsal day switches it itself)
FQ.setTestMode = on => {
  FQ.state.testMode = !!on;
  $('#mode-btn').innerHTML = `🎯 <span class="tl">Test Mode</span> <b>${on ? 'ON' : 'OFF'}</b>`;
  $('#mode-btn').classList.toggle('on', !!on); $('#mode-btn').setAttribute('aria-pressed', !!on);
};
function toggleTestMode(quiet) {   // quiet === true: no message
  FQ.setTestMode(!FQ.state.testMode);
  const on = FQ.state.testMode;
  if (quiet !== true) FQ.toast(on ? '🎯 Test-Day Mode ON: practice like the real Forward Exam. Strategy hints and the Evidence Lock are hidden. Read Aloud still works, and coaching still appears after you answer.'
              : '📘 Learning Mode: all supports are back on.', 4500);
  if (FQ.run && document.querySelector('.lesson')) go('lesson');
}

/* ---------------- router ---------------- */
function go(screen, arg) {
  if (FQ.Rewards && FQ.Rewards.gate(screen)) { setNav(FQ._screen); return; }
  const leaving = FQ._screen === 'lesson' && screen !== 'lesson';
  FQ._screen = screen;
  if (currentGame) { currentGame.stop(); currentGame = null; }
  if (screen !== 'lesson') { FQ.Speech.stop(true); if (FQ.run && FQ.run.reader) FQ.run.reader.stop(); }
  document.body.classList.toggle('home', screen === 'home');
  setNav(screen);
  if (FQ.Critters && FQ.Critters.migrate) FQ.Critters.migrate();
  if (FQ.Stickers && FQ.state.player) { const np = FQ.Stickers.unlockPages(); if (np.length) setTimeout(() => { FQ.toast(`⭐ New Sticker Book page${np.length > 1 ? 's' : ''} unlocked: ${np.map(s => s.e + ' ' + s.n).join(', ')}! Find ${np.length > 1 ? 'them' : 'it'} under 🎨 Pages in your 📒 Sticker Book.`, 4500); FQ.confetti(40); }, 900); }
  ({ me: FQ.renderMe, home: renderHome, map: renderMap, lesson: renderLesson, arcade: renderArcade, vault: renderVault, collection: FQ.renderCritters, shop: renderShop, boss: FQ.renderBoss, surgeon: FQ.renderSurgeon, coach: FQ.renderCoach })[screen](arg);
  if (FQ.checkBadges && FQ.state.player) FQ.checkBadges();
  if (FQ.Rewards) FQ.Rewards.apply();
  if (FQ.Reveal) { FQ.Reveal.apply(); if (screen !== 'lesson' || (FQ.run && FQ.run.phase === 'results')) FQ.Reveal.check(); }
  if (leaving && FQ.leaveReminder) FQ.leaveReminder();
  if (FQ.state.slot) FQ.Slots.save();
  main().scrollTop = 0;
}

/* =====================================================================
   HOME
   ===================================================================== */
const TIPS = [
  'Two-part question? Read the Part B quotes FIRST — they show what the text can actually prove.',
  'See “always,” “never,” or “only” in an answer? Be suspicious — that’s the 📢 Too Extreme trap.',
  'A true detail is not automatically the right answer. Ask: does it answer THIS question?',
  'Read the title and subheadings before an informational text. It’s a free map!',
  'Cross out wrong answers with ✕. Two choices left = a 50/50 shot instead of 25%.',
  'Mood = how YOU feel reading it. Tone = how the AUTHOR feels about the topic.',
  'For word meaning, plug your answer into the sentence. Does it still make sense?'
];
function renderHome() {
  const floaters = ['🦉', '📚', '🦊', '✏️', '🐢', '🏆', '💰', '🦄', '📝', '🐼', '🐉'];
  const pos = [[6, 12], [88, 10], [17, 24], [81, 28], [4, 40], [93, 36], [11, 54], [74, 12], [30, 8], [64, 6], [22, 46]];
  main().innerHTML = `<div class="home-wrap">
    <div class="floaters">${floaters.map((f, i) => `<span style="left:${pos[i][0]}%;top:${pos[i][1]}%;animation-delay:${(i * .6) % 4}s">${f}</span>`).join('')}</div>
    <div class="home-duel" aria-hidden="true"><div class="hd-hero">${FQ.Art.hero((FQ.state.shop && FQ.state.shop.avatar) || '🦊')}</div><div class="hd-boss">${FQ.Art.boss(1)}</div></div>
    <div class="home-inner">
    <h1 class="title">${'FORWARD'.split('').map((c, i) => `<span class="l" style="animation-delay:${i * .1}s">${c}</span>`).join('')}<br><span class="q">${'QUEST'.split('').map((c, i) => `<span class="l" style="animation-delay:${.7 + i * .1}s">${c}</span>`).join('')}</span></h1>
    <div class="subtitle">Grade 8 ELA · Forward Exam Training</div>
    <form class="join" id="joinform">
      <input id="pname" maxlength="24" placeholder="Enter your name" value="${esc(FQ.state.player)}" autocomplete="off" aria-label="Your name">
      <button class="btn yellow big" type="submit">▶ PLAY</button>
    </form>
    ${FQ.continueHTML ? FQ.continueHTML() : ''}
    <p class="home-how">${FQ.Slots && FQ.Slots.list().some(x => !x.empty) ? 'New here? Type your name and press <b>Play</b>.' : 'Type your name and press <b>Play</b>. Then pick a save slot.'}</p>
    ${FQ.Preview.cards()}
    <div class="tipbox"><b>Pro Tip:</b> ${TIPS[Math.random() * TIPS.length | 0]}</div>
    <div class="home-btns"><button class="btn small home-access" data-help>❓ How to Play</button><button class="btn small home-access" data-slots>💾 Save Slots</button><button class="btn small home-access" data-code>🔑 Load a Code</button><button class="btn small home-access" data-access aria-label="Accessibility and comfort settings">♿ Accessibility</button></div>
  </div></div>`;
  FQ.fitHome();
  main().querySelector('[data-access]').onclick = () => FQ.showAccess();
  main().querySelector('[data-help]').onclick = () => FQ.showHelp();
  if (FQ.bindContinue) FQ.bindContinue(main());
  main().querySelector('[data-slots]').onclick = () => slotPicker();
  main().querySelector('[data-code]').onclick = () => FQ.askCode(() => { updateHUD(); FQ.afterJoin('map'); });
  const enter = (target) => {
    const n = $('#pname').value.trim();
    if (!n) { $('#pname').focus(); FQ.toast('Type your name first so your teacher can see your progress!'); return; }
    // a different name = a different student on this Chromebook: start fresh (no slot, no progress from the last player)
    const prev = (FQ.state.player || '').trim().toLowerCase();
    if (prev && prev !== n.toLowerCase()) { FQ.restore({ player: n }); FQ.state.slot = null; FQ.state.slotAsked = false; FQ.visitFixes = 0; }
    if (!prev || prev !== n.toLowerCase()) FQ.state.player = n;   // same name in other capitals: keep how it was first typed
    updateHUD();
    if (!FQ.state.slot && !FQ.state.slotAsked) return slotPicker(target || 'map');
    FQ.afterJoin(target);
  };
  $('#joinform').onsubmit = e => { e.preventDefault(); enter('map'); };
  // the buttons preview each part of the game; students who are already playing can jump straight in
  main().querySelectorAll('[data-peek]').forEach(b => b.onclick = () => FQ.Preview.show(b.dataset.peek, (screen, direct) => { if (direct) return go(screen); const f = $('#pname'); if (f.value.trim()) return enter('map'); f.focus(); FQ.toast('Type your name, then press ▶ PLAY!'); }));
  $('#pname').focus();
}

/* =====================================================================
   QUEST MAP
   ===================================================================== */
function lessonStatus(L) {
  const r = FQ.state.results[L.id];
  if (!r) return null;
  const S = summarize(L);
  return { done: S.coreDone, answered: S.recs.length, ok: S.okFirst, total: L.items.length, pct: S.pct };
}
// the score on a finished session: the same first-try percent as its Results screen
FQ.scoreLevel = p => p >= 80 ? '' : p >= 50 ? 'mid' : 'low';
const scoreBox = s => `<div class="scorebox ${FQ.scoreLevel(s.pct)}"><span class="sring" style="--p:${s.pct}">${s.pct}%</span><span><b>✔ Done</b><small>${s.ok} of ${s.answered} right on the first try</small></span></div>`;
function renderMap() {
  const nextUp = (FQ.todayLesson && FQ.todayLesson()) || FQ.lessons.find(L => L.ready && !L.writeDay && !(lessonStatus(L) || {}).done);
  main().innerHTML = `<div class="page">
    <h1 class="page-title">🗺️ Session Map</h1>
    ${FQ.Weave ? FQ.Weave.planHTML() : ''}
    ${FQ.Coach ? FQ.Coach.mapCard() : ''}
    ${(() => { const t = FQ.GameKit.totals(), r = FQ.GameKit.tier(); return `<div class="starroad"><b>★ ${t.got} / ${t.max} stars</b><div class="sr-bar"><i style="width:${t.got / t.max * 100}%"></i><span style="left:${12 / t.max * 100}%">🥈 Pro</span><span style="left:${30 / t.max * 100}%">👑 Legend</span></div><span class="sr-how">✔ Your score = the percent right on the first try</span></div>`; })()}
    <h2 class="map-all">📚 All Sessions <small>The Daily Plan uses these same sessions. Pick any one to practice or redo it.</small></h2>
    ${FQ.worlds.map(W => `<section class="world"><div class="world-head ${FQ.bosses[W.num] ? 'pano' : ''}">${FQ.bosses[W.num] ? FQ.Art.arena(W.num) : ''}<div class="wi">${W.icon}</div><div style="flex:1"><h2>World ${W.num}: ${esc(W.name)}</h2><p>${esc(W.sub)}</p></div>${FQ.bosses[W.num] ? (() => { const b = FQ.bosses[W.num], st = FQ.bossStatus(W.num); if (!st.open && !st.wins && !st.done.length) return ''; return `<button class="bossbtn ${st.open ? 'open' : ''}" data-boss="${W.num}" aria-label="World ${W.num} boss ${b.name}${st.open ? '' : ', locked'}"><span class="be">${FQ.Art.boss(W.num)}</span><span><b>${st.wins ? '🏆 ' : st.open ? '⚔️ ' : '🔒 '}${b.name}</b><small>${st.open ? (st.wins ? `Defeated ${st.wins}× · fight again` : 'Boss unlocked! Fight!') : `${st.done.length}/${st.list.length} sessions to unlock`}</small></span></button>`; })() : ''}</div>
      <div class="lesson-grid">${FQ.lessons.filter(L => L.world === W.num).map(L => {
        const s = L.ready ? lessonStatus(L) : null;
        return `<button class="lcard ${L.ready ? '' : 'locked'} ${L === nextUp ? 'nextup' : ''}" data-l="${L.id}" style="--c:${L.color}" ${L.ready ? '' : 'aria-disabled="true"'}>${L === nextUp ? `<span class="nextflag">${FQ.todayLesson && FQ.todayLesson() === L ? '📌 Today’s session' : '▶ Start here'}</span>` : ''}
          ${!L.ready ? '<span class="badge">🔒 Coming soon</span>' : `<span class="badge stars">${[...Array(FQ.GameKit.maxStars(L))].map((_, i) => i < FQ.GameKit.stars(L) ? '★' : '☆').join('')}</span>`}
          <div class="top"><div class="ic">${L.icon}</div><div><div class="n">${L.writeDay ? '✍️ WRITING DAY' : 'SESSION'} ${L.num}</div><div class="t">${esc(L.title)}</div></div></div>
          <div class="bot"><div>${esc(L.tagline)}</div>
            ${!L.bell && L.skills ? `<div class="tags">${L.skills.map(k => `<span class="tag">${esc(k)}</span>`).join('')}</div>` : ''}
            ${s && s.done ? scoreBox(s) : ''}<div class="meta"><span>⏱ ${L.minutes} min</span>${L.ready ? `<span>${L.writeDay ? '1 short write' : L.items.filter(i => !i.bonus).length + ' questions' + (L.items.some(i => i.bonus) ? ` + ${L.items.filter(i => i.bonus).length} bonus` : '')}</span>` : ''}${s && s.done ? '' : s ? `<span class="st ${s.done ? 'done' : 'prog'}">${s.done ? '✔ Done' : `In progress ${s.answered}/${s.total}`}</span>` : L.writeDay ? '<span>optional</span>' : ''}</div>
        </button>`;
      }).join('')}</div></section>`).join('')}
  </div>`;
  if (FQ.Weave) FQ.Weave.bindPlan(main());
  if (FQ.Coach) FQ.Coach.bindMap(main());
  main().querySelectorAll('[data-boss]').forEach(b => b.onclick = () => go('boss', b.dataset.boss));
  main().querySelectorAll('.lcard').forEach(b => b.onclick = () => {
    const L = FQ.lessons.find(x => x.id === b.dataset.l);
    if (!L.ready) { FQ.toast('This session unlocks in the next update!'); return; }
    startLesson(L);
  });
}

/* =====================================================================
   LESSON FLOW
   ===================================================================== */
const PHASES = [['warm', 'Warm-Up', '🏋️'], ['learn', 'Learn', '📘'], ['read', 'Read', '📖'], ['practice', 'Practice', '🎯'], ['results', 'Results', '🏆'], ['game', 'Bonus Game', '🕹️']];

function startLesson(L) {
  if (FQ.run && FQ.run.lesson.id === L.id && !FQ.run.lesson.day) { go('lesson'); return; }   // resume the same quest
  if (FQ.run && FQ.run.reader) FQ.run.reader.stop();
  const reader = L.passages.length ? FQ.Reader.build(L.passages) : null;
  L.items.forEach((it, i) => it.label = `Question ${i + 1} of ${L.items.length}`);
  FQ.run = {
    lesson: L, phase: L.bell ? 'warm' : 'learn', slide: 0, warm: null, miniAnswered: null, qi: 0, coins: 0, reader,
    itemStates: Object.fromEntries(L.items.map(it => [it.id, FQ.Items.newState(it)])),
    visited: new Set([L.bell ? 'warm' : 'learn']), flags: new Set(),
    tools: { tool: 'pointer', color: 1, zoom: 1, line: false, lineY: 140, masks: [], notes: {}, noteOpen: false, notePos: { x: 60, y: 60, w: 320, h: 200 } }
  };
  FQ.state.results[L.id] = FQ.state.results[L.id] || { items: {}, miniOk: null, game: null, finished: false, boxes: 0, opened: [], gym: [], talk: [] };
  const rp = FQ.resumePoint ? FQ.resumePoint(L) : null;
  if (rp) {
    FQ.run.phase = rp.phase; FQ.run.qi = rp.qi;
    lessonPhases(L).map(x => x[0]).slice(0, lessonPhases(L).findIndex(x => x[0] === rp.phase) + 1).forEach(k => FQ.run.visited.add(k));
    setTimeout(() => FQ.toast(rp.phase === 'results' ? '✅ You already finished this one! Here are your results.' : `👋 Welcome back! Picking up at Question ${rp.qi + 1}.`, 3200), 300);
  }
  if (FQ.Clock) FQ.Clock.start();
  go('lesson');
}
function sessionTitle(L) {
  return L.session === 1 ? 'Session 1 Reading - Grade 8 ELA' : L.session === 2 ? 'Session 2 - Grade 8 ELA' : L.session === 3 ? 'Session 3 - Grade 8 ELA' : 'Practice Set - Grade 8 ELA';
}
function setPhase(p) { if (p !== FQ.run.phase) FQ.Speech.stop(); FQ.run.phase = p; FQ.run.visited.add(p); go('lesson'); }

function lessonPhases(L) { return PHASES.filter(([k]) => (k !== 'read' || L.passages.length) && (k !== 'learn' || !L.day) && (k !== 'warm' || L.bell || L.day) && (k !== 'warm' || !(L.day && L.day.rehearsal)) && (k !== 'game' || (!L.writeDay && !(FQ.Rewards && FQ.Rewards.mode() === 'off')))); }
function renderLesson() {
  const R = FQ.run, L = R.lesson;
  const keep = {
    passage: R.reader && R.reader.scroll.isConnected ? R.reader.scroll.scrollTop : null,
    q: document.querySelector('.qscroll') ? document.querySelector('.qscroll').scrollTop : 0,
    side: document.querySelector('.ins-pane .side') ? document.querySelector('.ins-pane .side').scrollTop : 0,
    qid: R._lastQ, phase: R._lastPhase
  };
  main().innerHTML = `<div class="lesson ${L.day && L.items.every(i => i.bonus) ? 'wv-allbonus' : ''}" data-phase="${R.phase}">
    <div class="stepper">
      <div class="lt"><span style="font-size:24px">${L.icon}</span> ${L.day ? `Day ${L.day.n}: ${esc(L.title)} <small class="wv-partlbl">${esc(FQ.Weave.dayPart(L.day))}</small>` : `${L.writeDay ? 'Writing Day' : 'Session'} ${L.num}: ${esc(L.title)}`}</div>
      ${lessonPhases(L).map(([k, lbl, ic], i) => `<button class="step ${R.phase === k ? 'active' : ''} ${R.visited.has(k) && R.phase !== k ? 'done' : ''}" data-ph="${k}"><span class="n">${R.visited.has(k) && R.phase !== k ? '✓' : i + 1}</span>${ic} ${lbl}</button>`).join('')}
      <button class="btn small ghost exit" data-exit>✕ Map</button>
    </div>
    ${(() => { const ph = lessonPhases(L).map(x => x[0]), i = ph.indexOf(R.phase), nx = ph[i + 1]; return FQ.phaseTipHTML(L, R.phase, R.phase === 'practice' || R.phase === 'warm' || R.phase === 'game' ? null : nx); })()}
    <div class="lesson-body"></div></div>`;
  main().querySelectorAll('[data-ph]').forEach(b => b.onclick = () => setPhase(b.dataset.ph));
  main().querySelectorAll('[data-ph-next]').forEach(b => b.onclick = () => setPhase(b.dataset.phNext));
  $('[data-exit]').onclick = () => go('map');
  const body = $('.lesson-body');
  ({ warm: phaseWarm, learn: phaseLearn, read: phaseRead, practice: phasePractice, game: phaseGame, results: phaseResults })[R.phase](body);
  if (FQ.Weave && R.reader) FQ.Weave.sync(R.reader);
  if (R.reader && keep.passage != null && R.reader.scroll.isConnected) R.reader.scroll.scrollTop = keep.passage;
  const cur = L.items[R.qi] && L.items[R.qi].id;
  if (R.phase === 'practice' && keep.phase === 'practice' && keep.qid === cur) { const q = document.querySelector('.qscroll'); if (q) q.scrollTop = keep.q; }
  if (R.phase === 'read' && keep.phase === 'read') { const sd = document.querySelector('.ins-pane .side'); if (sd) sd.scrollTop = keep.side; }
  R._lastQ = cur; R._lastPhase = R.phase;
}


/* ---- Phase 0: Warm-Up = Grammar Gym + Test Talk (about 3 minutes) ---- */
FQ.linkTerms = (els, terms) => {
  if (!terms || !terms.length) return;
  const esc2 = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/’/g, "['’]");
  const list = terms.slice().sort((a, b) => b.length - a.length).map(t => ({ t, rx: new RegExp('^(?:' + ((FQ.termForms || {})[t] || esc2(t) + 's?') + ')$', 'i'), src: (FQ.termForms || {})[t] || esc2(t) + 's?' }));
  const rx = new RegExp('\\b(' + list.map(x => x.src).join('|') + ')(?![\\w’])', 'i');
  els.forEach(el => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('.tt') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      let node = n, m;
      while (node && (m = rx.exec(node.nodeValue))) {
        const hit = list.find(x => x.rx.test(m[1])); const key = hit ? hit.t : m[1];
        const after = node.splitText(m.index); const rest = after.splitText(m[1].length);
        const sp = document.createElement('span'); sp.className = 'tt'; sp.title = FQ.glossary[key] || ''; sp.dataset.term = key; sp.textContent = after.nodeValue;
        after.replaceWith(sp); node = rest;
      }
    });
    el.querySelectorAll('.tt').forEach(sp => sp.onclick = e => { if (FQ.run && FQ.run.tools && FQ.run.tools.tool === 'highlighter') return; e.stopPropagation(); if (FQ.Weave) FQ.Weave.termPop(sp); else FQ.toast(`💬 ${sp.dataset.term}: ${FQ.glossary[sp.dataset.term] || ''}`); });
    el.querySelectorAll('.tt').forEach(sp => { sp.tabIndex = 0; sp.setAttribute('role', 'button'); sp.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sp.click(); } }; });
  });
};
function phaseWarm(body) {
  if (FQ.run.lesson.day && FQ.Weave) return FQ.Weave.dayWarm(body);   // Daily Plan: reps on today's passage + Test Talk
  const R = FQ.run, L = R.lesson, B = L.bell, r = FQ.state.results[L.id];
  r.gym = r.gym || []; r.talk = r.talk || [];
  FQ.gymUsed = FQ.gymUsed || {};
  if (!R.warm) {
    const gym = B.gym.map(k => { const S = FQ.gymSkills[k]; const used = FQ.gymUsed[k] = FQ.gymUsed[k] || []; let pool = S.q.map((_, i) => i).filter(i => !used.includes(i)); if (!pool.length) { used.length = 0; pool = S.q.map((_, i) => i); } const i = pool[Math.floor(Math.random() * pool.length)]; used.push(i); const x = S.q[i]; return { k, ...x, order: FQ.shuffle(x.a.map((t, j) => ({ t, ok: j === x.c }))) }; });
    const all = Object.keys(FQ.glossary);
    const ok = (x, w) => x !== w && !(FQ.areTwins && FQ.areTwins(x, w));
    const check = FQ.shuffle(B.words.slice()).slice(0, 2).map(w => ({ w, order: FQ.shuffle([w, ...FQ.shuffle(all.filter(x => ok(x, w) && !B.words.includes(x))).slice(0, 2), ...FQ.shuffle(B.words.filter(x => ok(x, w))).slice(0, 1)]) }));
    FQ.ensureState().warmups++;
    if (FQ.Words) check.push(...FQ.Words.checks(2, check.map(c => c.w)));   // 🔁 missed words from earlier warm-ups come back
    const co = FQ.Coach && FQ.Coach.warmRep(); if (co) gym[gym.length - 1] = co;   // the Skill Coach's question takes the place of one grammar rep, so the Warm-Up is no longer
    r.wm = [0, 0];
    const rv = FQ.Review.due(L.id, 2).map(d => ({ k: 'R', rid: d.id, S: { name: `Review from ${d.L.writeDay ? 'Writing Day' : 'Session'} ${d.L.num}`, icon: '🔁', std: d.it.standard, tip: FQ.stripHTML(d.it.lesson || '') }, q: FQ.esc(d.q.q), a: d.q.a, c: 0, why: d.q.why, order: FQ.shuffle(d.q.a.map((t, j) => ({ t, ok: j === 0 }))) }));
    gym.push(...rv);
    R.warm = { stage: 'gym', i: 0, gym, flipped: new Set(), check, ci: 0, answered: {} };
  }
  const W = R.warm;
  body.style.overflow = 'auto';
  const head = `<div class="warm-head"><div class="wh-steps"><span class="${W.stage === 'gym' ? 'on' : 'done'}">🏋️ Grammar Gym</span><span class="${W.stage === 'talk' || W.stage === 'check' ? 'on' : W.stage === 'done' ? 'done' : ''}">💬 Test Talk</span></div><span class="wh-time">⏱ about 3 minutes</span></div>`;
  if (W.stage === 'gym') {
    const x = W.gym[W.i], S = x.S || FQ.gymSkills[x.k], ans = W.answered['g' + W.i];
    body.innerHTML = `<div class="warm">${head}
      <div class="gymcard"><div class="gym-top"><span class="gym-skill">${S.icon} ${esc(S.name)}</span><span class="gym-count">${W.i + 1} / ${W.gym.length}</span></div>
        <div class="gym-q rd">${x.q} <button class="say-btn" data-say aria-label="Read the question and answers aloud">🔊</button></div>
        ${FQ.Coach ? FQ.Coach.warmNote(x, ans) : ''}
        <div class="gym-opts">${x.order.map((o, j) => `<button class="gym-o ${ans != null ? (o.ok ? 'right' : j === ans ? 'wrong' : '') : ''}" data-o="${j}" ${ans != null ? 'disabled' : ''}>${esc(o.t)}</button>`).join('')}</div>
        ${ans != null ? `<div class="gym-why"><b>${x.order[ans].ok ? '💪 Nice rep!' : '🧠 Coach says:'}</b> ${esc(x.why)}${x.co ? '' : `<div class="gym-tip">📌 <b>${esc(x.k === "R" ? "Mini-lesson" : S.name.replace(/ \(.*\)$/, "") + " tip")}:</b> ${esc(S.tip)}</div>`}</div>
          <div class="submitbar"><button class="btn green" data-gnext>${W.i + 1 < W.gym.length ? 'Next ▶' : 'On to Test Talk 💬 ▶'}</button></div>` : ''}
      </div></div>`;
    body.querySelector('[data-say]').onclick = () => FQ.Speech.say(FQ.stripHTML(x.q) + '. ' + x.order.map((o, j) => `${j + 1}: ${o.t}`).join('. '));
    body.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
      const j = +b.dataset.o; W.answered['g' + W.i] = j; const ok = x.order[j].ok;
      if (x.k !== 'R') { r.wm = r.wm || [0, 0]; r.wm[1]++; if (ok) r.wm[0]++; }
      if (x.co) { FQ.Coach.warmAnswer(x, j, b); phaseWarm(body); return; }   // the Skill Coach pays and speaks for its own question
      FQ.say(ok ? 'Correct. ' + x.why : 'Not quite. ' + x.why);
      const cat = FQ.companion() === 'cat' ? 1.25 : 1;
      if (x.k === 'R') { const res = FQ.Review.answer(x.rid, ok); r.reviewLog = (r.reviewLog || []).concat({ id: x.rid, ok }); if (res === 'mastered') { award(60, b, '', 'review'); FQ.toast('🏅 Mastered! +60. That one is off your review list.'); } }
      else r.gym.push({ k: x.k, std: S.std, ok, q: x.q.replace(/<[^>]+>/g, '') });
      if (ok) { award(Math.round(25 * cat) + (x.k === 'R' ? 15 : 0), b, '', x.k === 'R' ? 'review' : 'gym'); setStreak(true); } else setStreak(false);
      phaseWarm(body);
    });
    const nx = body.querySelector('[data-gnext]'); if (nx) nx.onclick = () => { if (W.i + 1 < W.gym.length) W.i++; else W.stage = 'talk'; phaseWarm(body); };
    return;
  }
  if (W.stage === 'talk') {
    body.innerHTML = `<div class="warm">${head}
      <div class="talk"><h3>💬 Test Talk: words you’ll see on the Forward Exam</h3><p class="selcount">Tap each card to flip it. These words glow in today’s questions, so tap them there any time.</p>
        <div class="talk-grid">${B.words.map((w, i) => `<button class="tcard ${W.flipped.has(i) ? 'flip' : ''}" data-f="${i}" aria-label="${esc(w)}: tap to flip"><span class="tw">${esc(w)}</span><span class="td">${esc(FQ.glossary[w] || '')}</span>${FQ.ES ? FQ.ES.card(w) : ''}</button>`).join('')}</div>
        <div class="submitbar"><button class="btn green" data-tcheck ${W.flipped.size < B.words.length ? 'disabled' : ''}>Quick Check ▶</button><span class="selcount">${W.flipped.size}/${B.words.length} flipped</span>${W.flipped.size < B.words.length ? '<button class="btn white small pc-skip" data-tskip>⏩ I know these words: Quick Check</button>' : ''}</div></div></div>`;
    body.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { W.flipped.add(+b.dataset.f); b.classList.add('flip'); { const w = B.words[+b.dataset.f]; FQ.say(`${w}: ${FQ.glossary[w]}`); if (FQ.settings.autoSpeak) FQ.Speech.say(`${w}. ${FQ.glossary[w]}`); } const n = body.querySelector('.submitbar .selcount'); n.textContent = `${W.flipped.size}/${B.words.length} flipped`; if (W.flipped.size >= B.words.length) body.querySelector('[data-tcheck]').disabled = false; });
    body.querySelector('[data-tcheck]').onclick = () => { W.stage = 'check'; phaseWarm(body); };
    { const sk = body.querySelector('[data-tskip]'); if (sk) sk.onclick = () => { W.stage = 'check'; phaseWarm(body); }; }
    return;
  }
  if (W.stage === 'check') {
    const c = W.check[W.ci], ans = W.answered['c' + W.ci]; W.res = W.res || {};
    body.innerHTML = `<div class="warm">${head}
      <div class="gymcard"><div class="gym-top"><span class="gym-skill">💬 Test Talk Check</span><span class="gym-count">${W.ci + 1} / ${W.check.length}</span></div>
        ${FQ.Words ? FQ.Words.tag(c) : ''}<div class="gym-q">Which word means: <b>${esc(FQ.glossary[c.w])}</b> <button class="say-btn" data-say aria-label="Read aloud">🔊</button></div>
        <div class="gym-opts">${c.order.map((t, j) => `<button class="gym-o ${ans != null ? (t === c.w ? 'right' : j === ans ? 'wrong' : '') : ''}" data-o="${j}" ${ans != null ? 'disabled' : ''}>${esc(t)}</button>`).join('')}</div>
        ${ans != null && FQ.Words ? FQ.Words.after(c, c.order[ans] === c.w, W.res['c' + W.ci]) : ''}
        ${ans != null ? `<div class="submitbar"><button class="btn green" data-cnext>${W.ci + 1 < W.check.length ? 'Next ▶' : 'Warm-Up Done! Start the Lesson 📘 ▶'}</button></div>` : ''}</div></div>`;
    body.querySelector('[data-say]').onclick = () => FQ.Speech.say('Which word means: ' + FQ.glossary[c.w] + '. ' + c.order.map((t, j) => `${j + 1}: ${t}`).join('. '));
    body.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
      const j = +b.dataset.o; W.answered['c' + W.ci] = j; const ok = c.order[j] === c.w;
      if (FQ.Words) W.res['c' + W.ci] = FQ.Words.answer(c.w, ok);
      r.talk.push({ w: c.w, ok }); if (ok) award(Math.round(15 * (FQ.companion() === 'cat' ? 1.25 : 1)), b, '', 'talk');
      phaseWarm(body);
    });
    const nx = body.querySelector('[data-cnext]'); if (nx) nx.onclick = () => { if (W.ci + 1 < W.check.length) { W.ci++; phaseWarm(body); } else { W.stage = 'done'; setPhase('learn'); } };
    return;
  }
  body.innerHTML = `<div class="warm">${head}<div class="gymcard" style="text-align:center"><h3>✅ Warm-Up complete</h3><p>Gym: ${W.gym.filter((x, i) => { const a = W.answered['g' + i]; return a != null && x.order[a].ok; }).length}/${W.gym.length} · Test Talk: ${W.check.filter((c, i) => c.order[W.answered['c' + i]] === c.w).length}/${W.check.length}</p><button class="btn green" data-go-learn>Go to the Lesson 📘 ▶</button></div></div>`;
  body.querySelector('[data-go-learn]').onclick = () => setPhase('learn');
}

/* ---- Phase 1: Learn ---- */
function phaseLearn(body) {
  const R = FQ.run, M = R.lesson.mini, n = M.slides.length;
  const onCheck = R.slide >= n;
  let html = `<div class="learn panel">`;
  if (!onCheck) {
    const S = M.slides[R.slide];
    html += `<div class="slide"><div class="slide-head"><div class="big-ic">${S.icon}</div><div><small>MINI-LESSON · ${esc(M.title)}</small><h2>${S.heading}</h2></div></div>
      <div class="slide-body">${S.html}</div></div>`;
  } else {
    const C = M.check, a = R.miniAnswered;
    html += `<div class="slide"><div class="slide-head"><div class="big-ic">✅</div><div><small>CHECK FOR UNDERSTANDING</small><h2>Quick Check</h2></div></div>
      <div class="slide-body"><div class="stem">${C.stem}</div>
      <div class="opts">${C.options.map((o, i) => `<div class="opt ${a !== null ? (o.correct ? 'right' : i === a ? 'wrong' : '') : ''}"><button class="om" data-mc="${i}" ${a !== null ? 'disabled' : ''}><span class="let">${String.fromCharCode(65 + i)}</span><span class="txt">${o.t}</span></button></div>`).join('')}</div>
      ${a !== null ? `<div class="fb ${C.options[a].correct ? 'good' : 'bad'}"><h4>${C.options[a].correct ? '🎉 You got it! +50 🪙' : '🤔 Not quite.'}</h4><div class="why">${C.options[a].why}</div>${C.options[a].correct ? '' : `<div class="why">✅ ${C.options.find(o => o.correct).why}</div>`}</div>` : ''}
      </div></div>`;
  }
  html += `<div class="slide-nav">
      <button class="btn white small" data-prev ${R.slide === 0 ? 'disabled' : ''}>◀ Back</button>
      <div class="dots">${[...Array(n + 1)].map((_, i) => `<i class="${i === R.slide ? 'on' : ''}"></i>`).join('')}</div>
      ${onCheck && R.miniAnswered === null ? '<span class="selcount">Pick an answer to continue.</span>' : ''}
      ${onCheck ? `<button class="btn green" data-next ${R.miniAnswered === null ? 'disabled' : ''}>${R.lesson.passages.length ? 'Start Reading ▶' : 'Start Practice ▶'}</button>` : `<button class="btn white small pc-skip" data-skipq>⏩ I know this: Quick Check</button><button class="btn purple" data-next>Next ▶</button>`}
    </div></div>`;
  body.innerHTML = html;
  body.querySelector('[data-prev]').onclick = () => { R.slide--; go('lesson'); };
  { const sq = body.querySelector('[data-skipq]'); if (sq) sq.onclick = () => { R.slide = n; go('lesson'); }; }
  body.querySelector('[data-next]').onclick = () => { if (onCheck) setPhase(R.lesson.passages.length ? 'read' : 'practice'); else { R.slide++; go('lesson'); } };
  body.querySelectorAll('[data-mc]').forEach(b => b.onclick = e => {
    const i = +b.dataset.mc; R.miniAnswered = i;
    const ok = M.check.options[i].correct;
    FQ.state.results[R.lesson.id].miniOk = ok;
    if (ok) award(50, e.currentTarget, '', 'mini');
    go('lesson');
  });
}

/* ---- Phase 2: Read (Forward Simulator: passage + strategy cards) ---- */
function phaseRead(body) {
  const R = FQ.run, L = R.lesson;
  const side = document.createElement('div');
  side.className = 'side';
  side.innerHTML = `<div class="scard goal mission">
        <h3>📖 Your Reading Mission</h3>
        <ol class="mission-steps"><li>${L.day && L.day.read ? L.day.read : `Read ${L.day && L.day.paras ? `<b>paragraphs ${L.day.paras[0]}–${L.day.paras[1]}</b>` : L.passages.length > 1 ? 'both passages (switch with the tabs)' : 'the passage'} on the left.`}</li><li>${L.day && L.day.rehearsal ? 'No help today: read the way you will on test day.' : L.day ? 'Tap dotted words and try the <b>🔍 Craft Lens</b>.' : 'Use <b>one</b> strategy card below while you read.'}</li><li>${L.day && /Look for|Notice|Pick/.test(L.day.read || '') ? 'Highlight what you find with the 🖍️ highlighter.' : FQ.lookFor(L) ? `<b>Look for ${FQ.lookFor(L)}.</b> Highlight 1–2 places with the 🖍️ highlighter.` : 'Highlight 1–2 important sentences with the 🖍️ highlighter.'} Your highlights stay for Practice!</li></ol>
        <p class="mission-tools">Need help reading? Press ▶ to hear it read aloud. Press <b>?</b> to see what every tool does.</p>
        <button class="btn green" data-go-practice>I’m done reading: Practice ▶</button>
      </div>
      ${FQ.Weave ? FQ.Weave.readSideHTML(L) : ''}
      ${L.day && L.day.rehearsal ? '' : `<h3 style="margin:4px 0 0">🧰 Strategy Cards</h3>
      ${L.strategyKeys.map((k, i) => { const S = FQ.strategies[k]; return `<details class="scard" ${i === 0 ? 'open' : ''}><summary><span class="ic">${S.icon}</span><span>${S.name}<small>Use for: ${S.when}</small></span></summary><ol>${S.steps.map(s => `<li>${s}</li>`).join('')}</ol></details>`; }).join('')}
      <button class="btn green big" data-go-practice2>I’m done reading: Practice ▶</button>`}`;
  FQ.Insight.mount(body, {
    title: sessionTitle(L), student: FQ.state.player, mode: 'read', reader: R.reader, rightEl: side,
    strip: { label: `Reading: ${L.passages.map(p => FQ.passages[p].title).join(' / ')}` },
    canBack: false, onNext: () => setPhase('practice'),
    noteKey: 'passage', noteTitle: 'Passage', ttsKey: 'read-' + L.id, rerender: () => go('lesson')
  });
  R.hook = null;
  if (!R.readT0) R.readT0 = Date.now();
  side.querySelectorAll('[data-go-practice],[data-go-practice2]').forEach(b => b.onclick = () => {
    // Pace: "done reading" in under 20 seconds gets one friendly reminder; the second press goes on
    if (Date.now() - R.readT0 < 20000 && !R.readWarned) {
      R.readWarned = true; if (FQ.Pace) FQ.Pace.bump('r');
      side.querySelectorAll('[data-go-practice],[data-go-practice2]').forEach(x => { x.textContent = 'Yes, I’m done: Practice ▶'; });
      const m = side.querySelector('.mission'); if (m && !m.querySelector('.pc-quick')) m.insertAdjacentHTML('beforeend', '<p class="pc-quick">⏱️ <b>That was quick!</b> Before you go, read the title, the first paragraph, and the last paragraph. The questions need them.</p>');
      FQ.toast('⏱️ That was quick! Skim the title, the first paragraph, and the last paragraph first.');
      return;
    }
    setPhase('practice');
  });
}

/* ---- Phase 3: Practice (Forward Simulator: passage + question) ---- */
const isDone = st => ['ok', 'half', 'miss'].includes(st.status);
function isPartial(it, st) {
  if (isDone(st)) return false;
  if (it.type === 'multi') return st.sel.size > 0 && st.sel.size < it.select;
  if (it.type === 'ebsr') return it.parts.some((p, k) => p.select ? st.sel[k].size > 0 : st.sel[k] !== null) && !FQ.Items.complete(it, st);
  if (it.type === 'dropdown') return st.sel.some(v => v >= 0) && st.sel.some(v => v < 0);
  if (it.type === 'sort') return st.place.some(p => p !== null) && st.place.some(p => p === null);
  return false;
}
function phasePractice(body) {
  const R = FQ.run, L = R.lesson, item = L.items[R.qi];
  if (FQ.Speech.ownerKey && FQ.Speech.ownerKey.startsWith('q-') && FQ.Speech.ownerKey !== 'q-' + item.id) FQ.Speech.stop();
  const recs = FQ.state.results[L.id].items;
  const pane = document.createElement('div'); pane.className = 'qpane';
  pane.innerHTML = `<div class="qscroll"></div>`;
  const list = L.items.map((it, i) => { const r = recs[it.id]; const st = R.itemStates[it.id];
    return { label: `Question ${i + 1}${it.bonus && !FQ.isPlan(L, it) ? ' ★' : ''}`, status: r && r.status !== 'retry' ? r.status : '', flagged: R.flags.has(it.id), needs: !isDone(st) && (i < R.qi || isPartial(it, st)) }; });
  FQ.Insight.mount(body, {
    title: sessionTitle(L), student: FQ.state.player, mode: 'practice', reader: R.reader, rightEl: pane,
    strip: { label: `Question: ${R.qi + 1}${item.type === 'ebsr' && !isDone(R.itemStates[item.id]) ? `, Page ${(R.itemStates[item.id].page || 0) + 1} of 2` : ''}`, list, current: R.qi, onGo: i => { R.qi = i; go('lesson'); } },
    stripExtra: `<button class="strip-btn" data-traps>🪤 Trap Guide</button>`,
    canBack: R.qi > 0, onBack: () => { R.qi--; go('lesson'); },
    onNext: () => { if (R.qi < L.items.length - 1) { R.qi++; go('lesson'); } else showReview(); },
    flagged: R.flags.has(item.id), onFlag: () => { if (R.flags.has(item.id)) R.flags.delete(item.id); else R.flags.add(item.id); go('lesson'); },
    onReview: () => showReview(),
    noteKey: item.id, noteTitle: `Question ${R.qi + 1}`, ttsKey: 'q-' + item.id, rerender: () => go('lesson'),
    onItemHighlight: box => { const st = R.itemStates[item.id]; st.hl = st.hl || {}; st.hl[box.dataset.hl] = box.innerHTML; }
  });
  body.querySelector('[data-traps]').onclick = showTrapGuide;
  const ctx = {
    state: R.itemStates[item.id], reader: R.reader, isLast: R.qi === L.items.length - 1, terms: FQ.Weave ? FQ.Weave.terms() : L.bell ? L.bell.words : null,
    award: (n, a, note, cat) => award(n, a, note, cat || 'answers'), streak: setStreak, setTool: t => { R.tools.tool = t; go('lesson'); },
    record(it, st) {
      if (st.status === 'miss' || st.status === 'half') FQ.Review.add(L, it);
      if (['ok', 'half', 'miss'].includes(st.status) && !st.bonusChecked) { st.bonusChecked = true; const gb = FQ.Bonus.item(L, it, st); if (gb) { award(gb.coins, false, '', 'growth'); FQ.toast(gb.msg); } }
      if (FQ.Buddy) FQ.Buddy.say(st.status === 'retry' ? 'retry' : st.status === 'miss' ? 'miss' : FQ.state.streak >= 3 ? 'streak' : 'ok');
      recs[it.id] = { id: it.id, status: st.status === 'retry' ? 'retry' : st.status, evidence: st.evidence || null, standard: it.standard, skill: it.skill, bonus: !!it.bonus, dok: it.dok, traps: (st.traps || []).slice(), type: it.type, writing: st.writing || null, hinted: st.hinted ? 1 : undefined, taught: st.taught ? 1 : undefined };
      if (FQ.Rewards) setTimeout(() => FQ.Rewards.check(L), 0);
      if (FQ.Weave && R.reader) FQ.Weave.sync(R.reader);   // answered: its Craft Lens sentences unlock
      const pip = body.querySelectorAll('.pips i')[R.qi]; const s = recs[it.id].status;
      if (pip && ['ok', 'half', 'miss'].includes(s)) pip.className = s + ' cur';
    },
    next() {
      const firstOpen = L.items.findIndex((it, i) => i > R.qi && !isDone(R.itemStates[it.id]));
      const anyOpen = L.items.findIndex(it => !isDone(R.itemStates[it.id]));
      if (firstOpen >= 0) { R.qi = firstOpen; go('lesson'); }
      else if (anyOpen >= 0) { R.qi = anyOpen; FQ.toast('You skipped one. Let’s go back to it!'); go('lesson'); }
      else showReview(true);
    }
  };
  R.hook = () => ctx.onHighlightHook && ctx.onHighlightHook();
  FQ.Items.render(item, pane.querySelector('.qscroll'), ctx);
  FQ.Buddy.mount(body);
}

/* Review / End Test screen, modeled on the real one */
function showReview(allDone) {
  const R = FQ.run, L = R.lesson;
  const un = L.items.filter(it => !isDone(R.itemStates[it.id]) && !isPartial(it, R.itemStates[it.id]));
  const inc = L.items.filter(it => isPartial(it, R.itemStates[it.id]));
  const passageOf = it => it.passageHint ? FQ.passages[it.passageHint].title : L.passages.length ? L.passages.map(p => FQ.passages[p].title).join(' / ') : (it.type === 'write' ? 'Short Write' : '—');
  modal(`<div class="review-real">
    <div class="rv-head">Review Test</div>
    <p class="rv-sum">You have <span class="rv-badge r">${un.length}</span> unanswered questions and <span class="rv-badge y">${inc.length}</span> incomplete answers.<br>
      <small>${allDone ? '🎉 You answered every question! ' : ''}Please be sure you have answered all of the questions. Click on the question line to move to that question.</small></p>
    <table class="rv-table"><tr><th>Question</th><th>Needs Review</th><th>Flagged</th><th>Passage</th></tr>
      ${L.items.map((it, i) => { const st = R.itemStates[it.id]; const needs = !isDone(st); return `<tr data-go-q="${i}"><td><a>Question #${i + 1}${it.bonus && !FQ.isPlan(L, it) ? ' ★' : ''}</a></td><td>${needs ? '<span class="rv-need">!</span>' : (st.status === 'ok' ? '✅' : st.status === 'half' ? '🟡' : '📖')}</td><td>${R.flags.has(it.id) ? '<span class="rv-flag">🚩</span>' : ''}</td><td>${FQ.esc(passageOf(it))}</td></tr>`; }).join('')}
    </table>
    <p class="rv-foot">Once you have finished, click the <b>End Test</b> button. To keep working, click <b>Return to Questions</b>.</p>
    <div class="rv-btns"><button class="btn small purple" data-close>Return to Questions</button><button class="btn small white" data-finish>End Test → Results 🏆</button></div></div>`);
  document.querySelectorAll('[data-go-q]').forEach(b => b.onclick = () => { document.querySelector('.modal-back').remove(); R.qi = +b.dataset.goQ; go('lesson'); });
  document.querySelector('[data-finish]').onclick = () => {
    if ((un.length || inc.length) && !confirm(`You still have ${un.length + inc.length} question(s) that need review. End practice anyway?`)) return;
    document.querySelector('.modal-back').remove(); setPhase('results');
  };
}

/* Forward Exam blueprint reporting categories (Grades 3–8 ELA Blueprint, Wisconsin DPI) */
FQ.categories = [
  { name: 'Reading: Key Ideas & Details', drill: 'key', test: s => /R\.8\.[123]$/.test(s) },
  { name: 'Reading: Craft, Structure & Integration', drill: 'craft', test: s => /R\.8\.[5-9]$/.test(s) },
  { name: 'Reading: Vocabulary', drill: 'vocab', test: s => /R\.8\.4$/.test(s) || /L\.8\.[234]/.test(s) },
  { name: 'Writing: Text Types & Production', drill: 'text', test: s => /W\.8\.[1-6]/.test(s) },
  { name: 'Writing: Research & Inquiry', drill: 'research', test: s => /W\.8\.[7-9]/.test(s) },
  { name: 'Language: Conventions', drill: 'conv', test: s => /L\.8\.[156]/.test(s) }
];
/* Practice performance levels (named like Forward's four levels). A rough practice estimate only, NOT a Forward score. */
FQ.band = (p, n) => n < 4 ? { name: 'Need 4+ questions', cls: 'gray', short: '—' }
  : p >= 85 ? { name: 'Advanced', cls: 'adv', short: 'Adv' } : p >= 65 ? { name: 'Meeting', cls: 'meet', short: 'Meet' }
  : p >= 45 ? { name: 'Approaching', cls: 'appr', short: 'Appr' } : { name: 'Developing', cls: 'dev', short: 'Dev' };
FQ.bandNote = 'Practice estimate only, based on first-try accuracy (85%+ Advanced · 65–84% Meeting · 45–64% Approaching · under 45% Developing). It is not a Forward Exam score.';

function showAboutTest() { return `<div class="panel">
  <h3 class="rh">🎯 About the Wisconsin Forward Exam (Grade 8 ELA)</h3>
  <p>The Forward Exam is taken online in the spring. The ELA part has <b>three sessions</b>:</p>
  <table class="mini-table"><tr><th>Session 1: Reading</th><th>Session 2: Language & Writing</th><th>Session 3: Language & Writing</th></tr>
  <tr><td>Fiction and informational passages (sometimes paired) with multiple-choice, two-part (EBSR), select-two, highlight-the-sentence, drag-and-drop, and drop-down questions.<br><b>Heads up:</b> on test day, text-to-speech reads the questions but not the Reading Session passages. Practice reading passages on your own too!</td>
      <td>Grammar, transitions, word choice, and research questions, plus <b>one short write</b> that comes with a <b>short passage</b>.</td>
      <td>More language & writing questions, plus <b>one stand-alone short write</b> (no passage).</td></tr></table>
  <h3 class="rh" style="margin-top:14px">✍️ The Short Write</h3>
  <ul style="font-size:16px;line-height:1.6"><li>Write <b>one paragraph</b>. It takes about <b>10–20 minutes</b>.</li>
  <li>It could be <b>argumentative</b>, <b>informative</b>, or <b>narrative</b>, and you won't know which ahead of time.</li>
  <li>There is <b>no checklist</b> on test day. The <b>prompt itself tells you what to include</b> (for example: state your claim, use details, include a concluding statement). Treat the prompt like a checklist!</li>
  <li>It's scored <b>0–3 points</b> on: Introduction · Reasons/Details (plus an <b>opposing claim</b> for arguments) · Transitions & Vocabulary · Conclusion · Command of Language.</li>
  <li>Small spelling mistakes won't hurt your score if the reader can figure out the word.</li></ul>
  <h3 class="rh" style="margin-top:14px">🧰 Real Test Tools (you practice all of these here)</h3>
  <ul style="font-size:16px;line-height:1.6"><li><b>Cross-Off</b>: choose the tool, then click answer choices you've ruled out (red mark)</li><li><b>Highlighter</b>: mark the passage and the question</li><li><b>Line Guide</b>: a blue line you drag to keep your place</li><li><b>Notepad</b>: a movable note for each question</li><li><b>Magnifier</b>: zoom ×1.5, ×2, ×3, or ×4</li><li><b>Flag Question</b>, <b>Go To Question</b>, and <b>Review</b>: come back to questions before you finish</li><li><b>Text-to-Speech</b>: ■ Stop · 📍 Select a Starting Point · ▶ Play (on test day it reads questions but not Reading Session passages)</li><li><b>Masking</b>: cover parts of the screen to focus</li></ul>
  <p class="tip">💡 Turn on <b>🎯 Test-Day Mode</b> (top of the screen) to practice under real test conditions.</p></div>`; }

function showTrapGuide() {
  modal(`<div class="mhead"><h2>🪤 The 4 Distractor Traps</h2><button class="btn small white x" data-close>✕</button></div>
    <p>Test writers build wrong answers on purpose. Learn the patterns, and the wrong answers start to jump out at you.</p>
    ${Object.values(FQ.traps).map(T => `<div class="trapcard" style="--c:${T.color}"><div class="ti">${T.icon}</div><div><div class="tn">${T.name}</div><p>${T.tell}</p><p><b>Beat it:</b> ${T.beat}</p>${FQ.ES ? FQ.ES.trap(Object.keys(FQ.traps).find(k => FQ.traps[k] === T), true) : ''}</div></div>`).join('')}`);
}

/* ---- Phase 4: Breakout game ---- */
function phaseGame(body) {
  const R = FQ.run, L = R.lesson;
  if (FQ.Rewards && FQ.Rewards.gameLocked(L)) {
    body.style.overflow = 'auto'; body.innerHTML = FQ.Rewards.gameLockHTML(L);
    body.querySelectorAll('[data-lg]').forEach(b => b.onclick = () => { if (b.dataset.lg === 'practice') { const S = summarize(L); const i = FQ.firstTodo(L, S.r.items); R.qi = Math.max(0, i); } setPhase(b.dataset.lg); if (b.dataset.lg === 'results') setTimeout(() => { const p = document.querySelector('.rematch-panel'); if (p) p.scrollIntoView({ block: 'center' }); }, 80); });
    return;
  }
  body.style.height = '100%';
  currentGame = FQ.Games[L.gameMode || 'chests'](body, FQ.GameKit.deck(L), { kit: { loadout: FQ.GameKit.loadout(L), key: L.id },
    seconds: FQ.gameSeconds(120) + (FQ.companion() === 'tortoise' ? 15 : 0), doneLabel: 'Back to My Results 🏆',
    onFinish(res) {
      FQ.state.results[L.id].game = res;
      const bonus = Math.round(res.gold / 5);
      if (bonus) award(bonus, null, '', 'games');
    },
    onEnd() { setPhase('results'); }
  });
}

/* ---- Phase 5: Results ---- */
function summarize(L) {
  const r = FQ.state.results[L.id], mine = L.day ? new Set(L.items.map(i => i.id)) : null;   // a Daily Plan day counts only its own questions
  const own = Object.values(r.items).filter(x => !mine || mine.has(x.id)), recs = own.filter(x => x.status !== 'retry');
  const core = L.items.filter(i => !i.bonus);
  const okFirst = recs.filter(x => x.status === 'ok').length;
  const pct = recs.length ? Math.round(okFirst / recs.length * 100) : 0;
  // a skill counts as "needs work" if ANY item for it was missed on the first try
  const missedSkills = new Set(recs.filter(x => x.status !== 'ok').map(x => x.skill));
  const strong = recs.filter(x => !missedSkills.has(x.skill)), weak = recs.filter(x => missedSkills.has(x.skill));
  const trapCount = {};
  own.forEach(x => x.traps.forEach(t => trapCount[t] = (trapCount[t] || 0) + 1));
  const topTrap = Object.entries(trapCount).sort((a, b) => b[1] - a[1])[0];
  const doneIds = new Set(recs.map(x => x.id));
  const coreDone = core.length ? core.every(i => doneIds.has(i.id)) : L.items.every(i => doneIds.has(i.id));
  r.finished = L.base ? summarize(L.base).coreDone : coreDone;   // a Daily Plan day covers only part of the session
  return { r, recs, core, okFirst, pct, strong, weak, trapCount, topTrap, coreDone };
}
function phaseResults(body) {
  const R = FQ.run, L = R.lesson, S = summarize(L);
  const r = S.r;
  { const pb = S.coreDone ? FQ.Bonus.perfect(L) : 0; if (pb) { award(pb, false, '', 'perfect'); setTimeout(() => FQ.toast(`💯 Perfect session! +${pb} 🪙`), 400); } }
  const earned = (S.coreDone ? 1 : 0) + (S.coreDone && S.pct >= 80 ? 1 : 0) + (r.game && r.game.win ? 1 : 0);
  r.boxes = Math.max(r.boxes || 0, earned);          // boxes earned are never taken away
  const unopened = r.boxes - r.opened.length;
  const uniq = arr => [...new Map(arr.map(x => [x.skill, x])).values()];
  const rmUp = S.pct < 80 || !!S.weak.length || !!r.rematch;   // the Rematch sits up top when it helps; otherwise it waits under More
  const rmHTML = `<div class="panel full rematch-panel"><div class="rm-intro"><div class="boss-ico">${FQ.Art.boss('trap')}</div><div><h3 class="rh" style="margin:0">⚔️ Rematch: Trap Boss</h3>
      <p style="margin:4px 0 0">5 quick questions aimed at ${S.weak.length || S.topTrap ? 'your weakest skills and your #1 trap' : 'a mix of Forward skills'}. Knock the boss’s HP to zero for bonus coins!${r.rematch ? ` <b>Last rematch: ${r.rematch.correct}/${r.rematch.total}${r.rematch.win ? ' 🏆' : ''}</b>` : ''}</p></div>
      <button class="btn red" data-rematch>${r.rematch ? '🔁 Rematch Again' : '⚔️ Start Rematch'}</button></div><div class="rm-arena"></div></div>`;
  // Dress Rehearsal over: Test-Day Mode switches back off so the lessons and Review Questions help again
  const rehearsed = L.day && L.day.rehearsal && S.coreDone;
  if (rehearsed && FQ.state.rehearsalTM) { FQ.state.rehearsalTM = false; FQ.setTestMode(false); }
  body.style.overflow = 'auto';
  body.innerHTML = `<div class="results">
    <div class="panel full bigscore">
      <div class="ring ${S.coreDone ? 'r-' + (S.pct >= 80 ? 'hi' : S.pct >= 50 ? 'mid' : 'low') : ''}" data-pct="${S.coreDone ? S.pct : ''}" style="--p:${S.coreDone ? S.pct : 0}"><b>${S.coreDone ? S.pct + '%' : '📝'}</b></div>
      <div style="flex:1"><h2 style="font-family:var(--head);font-weight:normal;margin:0;font-size:30px;color:var(--bg1)">${!S.coreDone ? `📝 Not finished yet: ${S.core.filter(i => !(S.r.items[i.id] && S.r.items[i.id].status !== 'retry')).length} question${S.core.filter(i => !(S.r.items[i.id] && S.r.items[i.id].status !== 'retry')).length === 1 ? '' : 's'} left` : L.day ? (S.pct >= 80 ? `🌟 Day ${L.day.n} done: great work!` : `💪 Day ${L.day.n} done!`) : S.pct >= 80 ? '🌟 Session Mastered!' : S.pct >= 50 ? '💪 Session Complete!' : '📈 Session Complete. Keep training!'}</h2>
        <p style="margin:4px 0 10px;font-size:16px">${esc(FQ.state.player)} · ${L.day ? `Day ${L.day.n}${FQ.Weave.dayPart(L.day) ? ` (${esc(FQ.Weave.dayPart(L.day))})` : ''} · ` : ''}${L.writeDay ? 'Writing Day' : 'Session'} ${L.num}: ${esc(L.title)}</p>
        ${!S.coreDone ? `<p class="res-unfinished">Finish the practice questions to see your score, earn stars, and open Critter Boxes. <button class="btn small green" data-back-practice>Go to Practice ▶</button></p>` : ''}
        <div class="stat-row">
          <div class="stat"><big>${S.okFirst}/${S.recs.length}</big>right on the first try</div>
          <div class="stat"><big>${S.recs.filter(x => x.status === 'half').length}</big>right on the 2nd try</div>
          <div class="stat"><big>${R.coins}</big>coins earned</div>
        </div></div>
    </div>
    ${rehearsed && FQ.Weave ? FQ.Weave.rehearsalHTML(L) : ''}
    <div class="panel"><h3 class="rh">💪 What I Did Well</h3>
      ${S.strong.length ? `<ul class="skilllist good">${uniq(S.strong).map(x => `<li>✅ ${esc(x.skill)}</li>`).join('')}</ul>` : (() => { const h = S.recs.filter(x => x.status === 'half'); return h.length ? `<p>You fixed <b>${h.length}</b> on the 2nd try. That’s real learning! Next time, check the text <b>before</b> you answer to get it on the first try.</p><ul class="skilllist good">${uniq(h).map(x => `<li>🔁 ${esc(x.skill)}</li>`).join('')}</ul>` : '<p>Tough one! Every question you miss shows the Coach what to teach you next. Try the ⚔️ Rematch below.</p>'; })()}
      ${r.miniOk ? '<ul class="skilllist good"><li>✅ Mini-lesson check</li></ul>' : ''}</div>
    <div class="panel"><h3 class="rh">🎯 What to Practice</h3>
      ${S.weak.length ? `<ul class="skilllist bad">${uniq(S.weak).map(x => `<li>🔁 ${esc(x.skill)}</li>`).join('')}</ul>${FQ.Coach ? FQ.Coach.resultsBtn(S.weak) : ''}` : S.recs.length ? '<p>Nothing missed — amazing work! 🎉</p>' : '<p>Answer the practice questions to see what to work on.</p>'}
      ${S.topTrap ? (() => { const T = FQ.traps[S.topTrap[0]]; return `<div class="trapcard" style="--c:${T.color}"><div class="ti">${T.icon}</div><div><div class="tn">Your #1 trap: ${T.name}</div><p>${T.beat}</p></div></div>`; })() : ''}</div>
    ${FQ.Pace ? FQ.Pace.expertHTML(L, S) : ''}
    ${FQ.Rewards && FQ.Rewards.mode() === 'light' && S.coreDone ? (() => { const st = FQ.Rewards.status(L); return st.ok || FQ.Rewards.open() ? `<div class="panel full unlockbar ok">🔓 <b>Games & Shop unlocked!</b> Play the Bonus Game, visit the Arcade, or spend your coins in the Shop.</div>` : st.needWrite ? `<div class="panel full unlockbar">🔒 <b>Games & Shop are locked.</b> Your paragraph was under 60 words. ${FQ.Rewards.otherWays}</div>` : `<div class="panel full unlockbar">🔒 <b>Games & Shop are locked.</b> You got ${st.pct}% on the first try (you need ${FQ.Rewards.PASS}%). Beat the <b>⚔️ Rematch</b> below with 4 out of 5 to unlock them! ${FQ.Rewards.otherWays}</div>`; })() : ''}
    ${rmUp ? rmHTML : ''}
    ${(() => { const st = FQ.GameKit.stars(L), mx = FQ.GameKit.maxStars(L), goal = FQ.Goals.pinned(); return `<div class="panel full res-reward boxpanel">
      <div class="rr-top"><div class="bigstars" role="img" aria-label="${st} of ${mx} stars">${[...Array(mx)].map((_, i) => `<span class="${i < st ? 'on' : ''}" style="animation-delay:${i * .3}s">★</span>`).join('')}</div>
        <p class="rr-line"><b>${R.coins ? `+${R.coins.toLocaleString()} 🪙` : 'Your rewards'}</b>${r.boxes ? ` · 🎁 ${r.boxes} Critter Box${r.boxes > 1 ? 'es' : ''}${unopened > 0 ? ': tap to open!' : ''}` : ''}${goal ? `<span class="rr-goal">📌 ${goal.e} ${esc(goal.n)}: ${FQ.Goals.gap(goal).coins ? FQ.Goals.gap(goal).coins.toLocaleString() + ' coins to go' : 'ready to buy!'}</span>` : ''}</p></div>
      ${!S.coreDone ? `<p class="tip" style="margin:0 0 10px">🔒 Finish all ${S.core.length} practice questions to earn your first Critter Box. (${S.recs.length} answered so far.)</p>` : ''}
      <div class="boxes" id="boxes">${r.opened.map(id => FQ.critters.find(c => c.id === id)).filter(Boolean).map(c => FQ.critterHTML(c)).join('')}${[...Array(Math.max(0, unopened))].map(() => `<button class="qbox" data-box aria-label="Open a Critter Box">🎁</button>`).join('')}</div>
      <small class="rr-how">★ finish · ★★ 80%+ on the first try${L.writeDay ? '' : ' · ★★★ win the Bonus Game'}. Each star you earn also gives a Critter Box.</small></div>`; })()}
    ${!FQ.state.slot && FQ.codeCardHTML ? FQ.codeCardHTML() : ''}
    <div class="panel full res-btns">
      ${L.day && FQ.Weave ? (() => { const nd = FQ.Weave.nextDay(L.day); return nd && nd.L ? `<button class="btn green" data-nextday="${nd.n}">Next: Day ${nd.n} ${FQ.esc(FQ.Weave.dayTitle(nd))} ▶</button>` : ''; })() : (() => { const nx = FQ.lessons.find(x => x.ready && x.num > L.num); return nx ?`<button class="btn green" data-nextquest="${nx.id}">Next: ${nx.writeDay ? 'Writing Day' : 'Session'} ${nx.num} ${nx.icon} ▶</button>` : ''; })()}
      ${L.writeDay ? `<button class="btn yellow" data-surg>🩺 Paragraph Surgeon (3 min)</button>` : `<button class="btn yellow" data-bonusgame>🕹️ Bonus Game <small class="bg-pow">⚡ powered up by your score</small></button>`}
      <button class="btn white" data-review>🎯 Review Questions</button>
      <button class="btn white" data-map>🗺️ Session Map</button>
      <span class="rb-sp"></span>
      <button class="btn white small" data-code>🔑 Progress Code</button>
      <button class="btn purple small" data-tv>🧑‍🏫 Teacher View</button>
    </div>
    <details class="res-more full"><summary>📊 More: all my stats, coins, and Forward categories</summary><div class="res-more-in">
      <div class="panel full"><div class="stat-row more-stats">
        <div class="stat"><big>${(r.gym || []).length ? `${r.gym.filter(g => g.ok).length}/${r.gym.length}` : '—'}</big>Grammar Gym</div>
        <div class="stat"><big>${r.game ? r.game.label : '—'}</big>bonus game</div>
        <div class="stat"><big>${S.recs.length}/${L.items.length}</big>questions answered</div>
      </div><p class="selcount">⚡ Your lesson score powers up your Bonus Game: the more you get right on the first try, the stronger you start.</p></div>
      ${(() => { const rows = FQ.categories.map(C => { const rs = S.recs.filter(x => C.test(x.standard)); if (!rs.length) return ''; const p = Math.round(rs.filter(x => x.status === 'ok').length / rs.length * 100); const B = FQ.band(p, rs.length); return `<div class="lvrow"><span>${C.name}</span><b>${p}%</b><span class="lvl ${B.cls}">${B.name}</span></div>`; }).join(''); return rows ? `<div class="panel full"><h3 class="rh">🧭 Practice Level by Forward Category</h3>${rows}<p class="bandnote">⚠️ ${FQ.bandNote}</p></div>` : ''; })()}
      ${FQ.coinReport ? FQ.coinReport(R) : ''}
      ${rmUp ? '' : rmHTML}
      ${FQ.state.slot && FQ.codeCardHTML ? FQ.codeCardHTML() : ''}
    </div></details>
    </div>`;
  if (S.coreDone && S.pct >= 80) FQ.confetti();
  if (S.coreDone && !FQ.still()) {   // the score counts up and the ring fills
    const ring = body.querySelector('.ring'), b = ring.querySelector('b'), t0 = performance.now();
    const tick = now => { if (!ring.isConnected) return; const k = Math.min(1, Math.max(0, now - t0) / 900), v = Math.round(S.pct * (1 - Math.pow(1 - k, 3))); ring.style.setProperty('--p', v); b.textContent = v + '%'; if (k < 1) requestAnimationFrame(tick); else if (S.pct >= 80) { const fx = FQ.FX.on(document.body), [x, y] = fx.center(ring); fx.ring(x, y, { r: 130, w: 14, color: '#fde047' }); fx.spark(x, y, { n: 24, shape: 'star', speed: 360 }); } };
    requestAnimationFrame(tick);
  }
  // a finished Daily Plan week gets a medal (once per day's results)
  if (L.day && S.coreDone && FQ.dayWeeks && !r['wk' + L.day.n]) {
    const wi = FQ.dayWeeks.findIndex(w => L.day.n >= w[0] && L.day.n <= w[1]), w = FQ.dayWeeks[wi];
    if (w && FQ.days.filter(d => d.n >= w[0] && d.n <= w[1]).every(FQ.Weave.dayDone)) { r['wk' + L.day.n] = 1; FQ.confetti(); setTimeout(() => FQ.toast(FQ.days.every(FQ.Weave.dayDone) ? '🏆 You finished all 5 weeks of the Daily Plan! You’re ready for the Forward Exam.' : `🏅 Week ${wi + 1} complete! Great work.`, 4000), 900); }
  }
  body.querySelectorAll('[data-box]').forEach(b => b.onclick = () => {
    b.classList.add('opening'); b.disabled = true;
    setTimeout(() => {
      const c = FQ.rollCritter();
      r.opened.push(c.id); const res = FQ.Critters.collect(c.id);
      const d = document.createElement('div'); d.innerHTML = FQ.critterHTML(c, true, true);
      b.replaceWith(d.firstElementChild);
      FQ.openBox(res);
    }, 350);
  });
  body.querySelector('[data-rematch]').onclick = e => startRematch(L, S, body.querySelector('.rm-arena'), e.target);
  if (FQ.Coach) FQ.Coach.bindResults(body);
  if (FQ.Pace) FQ.Pace.bindExpert(body, L, S);
  const bg = body.querySelector('[data-bonusgame]'); if (bg) bg.onclick = () => setPhase('game');
  const sg = body.querySelector('[data-surg]'); if (sg) sg.onclick = () => go('surgeon');
  body.querySelector('[data-code]').onclick = () => FQ.showCode();
  body.querySelector('[data-review]').onclick = () => { R.qi = 0; setPhase('practice'); };
  if (FQ.bindCodeCard) FQ.bindCodeCard(body);
  { const bp = body.querySelector('[data-back-practice]'); if (bp) bp.onclick = () => { const i = FQ.firstTodo(L, S.r.items); R.qi = Math.max(0, i); setPhase('practice'); }; }
  body.querySelector('[data-tv]').onclick = showTeacherView;
  body.querySelector('[data-map]').onclick = () => go('map');
  const nq = body.querySelector('[data-nextquest]'); if (nq) nq.onclick = () => startLesson(FQ.lessons.find(x => x.id === nq.dataset.nextquest));
  const nd = body.querySelector('[data-nextday]'); if (nd) nd.onclick = () => FQ.Weave.startDay(+nd.dataset.nextday);
}

/* =====================================================================
   TEACHER VIEW (quick check — this tab only)
   ===================================================================== */
function showTeacherView() {
  const st = FQ.state;
  const played = FQ.lessons.filter(L => L.ready && st.results[L.id]);
  played.forEach(L => summarize(L));                 // refresh "finished" before counting
  const allRecs = played.flatMap(L => Object.values(st.results[L.id].items).filter(x => x.status !== 'retry').map(x => ({ ...x, lesson: L })));
  const gymRecs = played.flatMap(L => (st.results[L.id].gym || []).map(g => ({ standard: g.std, status: g.ok ? 'ok' : 'miss', gym: true, k: g.k })));
  const talkRecs = played.flatMap(L => st.results[L.id].talk || []);
  const catRecs = allRecs.concat(gymRecs);
  const byStd = {};
  allRecs.forEach(x => { const s = byStd[x.standard] = byStd[x.standard] || { n: 0, ok: 0, half: 0, skills: new Set() }; s.n++; if (x.status === 'ok') s.ok++; if (x.status === 'half') s.half++; s.skills.add(x.skill); });
  const trapCount = {};
  played.forEach(L => Object.values(st.results[L.id].items).forEach(x => x.traps.forEach(t => trapCount[t] = (trapCount[t] || 0) + 1)));
  const traps = Object.entries(trapCount).sort((a, b) => b[1] - a[1]);
  const totalFirst = allRecs.filter(x => x.status === 'ok').length;
  const dok3 = allRecs.filter(x => x.dok === 3);
  const minutes = Math.round((Date.now() - st.startedAt) / 60000);
  const stdName = { 'ELA.R.8.1': 'Cite evidence', 'ELA.R.8.2': 'Theme / central idea & summary', 'ELA.R.8.3': 'Ideas & connections', 'ELA.R.8.4': 'Word & phrase meaning', 'ELA.R.8.5': 'Text structure', 'ELA.R.8.6': 'Point of view / mood', 'ELA.R.8.7': 'Compare media & formats', 'ELA.R.8.8': 'Evaluate arguments & claims', 'ELA.R.8.9': 'Compare texts', 'ELA.W.8.2.a': 'Argument writing', 'ELA.W.8.2.b': 'Informative writing', 'ELA.W.8.3.b': 'Transitions', 'ELA.W.8.3.c': 'Precise language', 'ELA.W.8.8': 'Research sources', 'ELA.L.8.2': 'Vocabulary & roots', 'ELA.L.8.5.a': 'Active & passive voice', 'ELA.L.8.5.b': 'Verb mood', 'ELA.L.8.5.c': 'Verb tense shifts', 'ELA.L.8.6.c': 'Spelling', 'ELA.W.8.2.c': 'Narrative writing', 'ELA.W.8.2': 'Short write (mystery mode)', 'ELA.W.8.7': 'Research questions', 'ELA.W.8.9': 'Relevant evidence', 'ELA.L.8.5': 'Grammar & usage', 'ELA.L.8.1': 'Language use & style', 'ELA.L.8.3': 'Connotation & figurative language', 'ELA.L.8.2.a': 'Context clues', 'ELA.L.8.2.b': 'Greek & Latin roots', 'ELA.L.8.6': 'Capitalization & conventions', 'ELA.L.8.6.a': 'Commas, dashes & ellipses', 'ELA.L.8.6.b': 'Ellipsis for omission' };

  modal(`<div class="mhead"><h2>🧑‍🏫 Teacher View — ${esc(st.player || 'Player')}</h2><button class="btn small white x" data-close>✕ Close</button></div>
    <div class="tv-note">Progress for <b>this student on this device</b>${FQ.state.slot ? ` (saving to Slot ${FQ.state.slot})` : ' (<b>not saving</b>: it clears when the tab closes; ask them to pick a save slot or get a progress code)'}. This visit started ${st.startedAt.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })} (${minutes} min ago).</div>
    ${FQ.linkBuilderHTML ? FQ.linkBuilderHTML() : ''}
    ${FQ.Rewards ? FQ.Rewards.panelHTML() : ''}
    ${FQ.Coach ? FQ.Coach.teacherHTML() : ''}
    ${FQ.Pace ? FQ.Pace.teacherHTML() : ''}
    ${FQ.Align ? FQ.Align.blueprintHTML() : ''}
    ${!played.length ? '<p><b>No sessions started yet.</b></p>' : `
    <div class="stat-row" style="margin-bottom:14px">
      <div class="stat"><big>${played.filter(L => st.results[L.id].finished).length} / ${FQ.lessons.filter(L => L.ready).length}</big>sessions finished</div>
      <div class="stat"><big>${allRecs.length ? Math.round(totalFirst / allRecs.length * 100) : 0}%</big>first-try accuracy</div>
      <div class="stat"><big>${allRecs.filter(x => x.status === 'ok' || x.status === 'half').length}/${allRecs.length}</big>correct after retry</div>
      <div class="stat"><big>${dok3.length ? Math.round(dok3.filter(x => x.status === 'ok').length / dok3.length * 100) + '%' : '—'}</big>DOK 3 first-try</div>
      <div class="stat"><big>${st.coins}</big>coins</div>
    </div>
    <table class="tv"><tr><th>Session</th><th>Progress</th><th>1st try</th><th>Strong</th><th>Needs work</th><th>Breakout</th><th>Rematch</th></tr>
      ${played.map(L => { const S = summarize(L); const u = a => [...new Set(a.map(x => x.skill))]; return `<tr><td><b>${L.icon} ${L.num}. ${esc(L.title)}</b>${L.writeDay ? '<br><small>✍️ Writing Day</small>' : ''}</td>
        <td>${S.r.finished ? '<span class="pill g">Finished</span>' : '<span class="pill y">In progress</span>'} <span class="tvstars">${[...Array(FQ.GameKit.maxStars(L))].map((_, i) => i < FQ.GameKit.stars(L) ? '★' : '☆').join('')}</span><br><small>${S.recs.length}/${L.items.length} answered</small></td>
        <td><b>${S.pct}%</b></td>
        <td>${u(S.strong).map(s => `<span class="pill g">${esc(s)}</span>`).join('') || '—'}</td>
        <td>${u(S.weak).map(s => `<span class="pill r">${esc(s)}</span>`).join('') || '—'}</td>
        <td>${S.r.game ? `${S.r.game.label} · ${S.r.game.correct}/${S.r.game.answered}` : '—'}</td><td>${S.r.rematch ? `${S.r.rematch.correct}/${S.r.rematch.total}${S.r.rematch.win ? ' 🏆' : ''}<br><small>${esc(S.r.rematch.focus)}</small>` : '—'}</td></tr>`; }).join('')}
    </table>
    ${(() => { const W = played.flatMap(L => Object.values(st.results[L.id].items).filter(x => x.writing).map(x => ({ ...x, L }))); if (!W.length) return '';
      const R = k => ({ intro: 'Intro', reasons: 'Reasons/Details', trans: 'Transitions', concl: 'Conclusion', lang: 'Language' }[k]);
      return `<div class="tv-card" style="margin-bottom:14px"><h4>✍️ Short Writes (coach estimate, not an official score)</h4>
        ${W.map(x => { const e = x.writing.est, s = x.writing.self; const avg = Object.values(e).reduce((a, b) => a + b, 0) / 5; return `<div style="background:#fff;border-radius:10px;padding:10px 12px;margin:8px 0">
          <b>${x.L.icon} ${esc(x.skill)}</b>${x.writing.mode ? ` <span class="pill y">${esc(x.writing.mode)}</span>` : ''} · ${x.writing.words} words · ${x.writing.minutes || 0} min · coach avg <b>${Math.round(avg * 10) / 10}/3</b>
          <div style="margin:6px 0">${Object.keys(e).map(k => `<span class="pill ${e[k] === 3 ? 'g' : e[k] === 2 ? 'y' : 'r'}">${R(k)}: ${e[k]} (self ${s[k] || '—'})</span>`).join(' ')}</div>
          <details><summary style="cursor:pointer;font-weight:800">Read the paragraph</summary><p style="white-space:pre-wrap;background:var(--paper2);padding:10px;border-radius:8px">${esc(x.writing.text)}</p></details></div>`; }).join('')}</div>`; })()}
    ${gymRecs.length || talkRecs.length ? `<div class="tv-card" style="margin-bottom:14px"><h4>🏋️ Grammar Gym & 💬 Test Talk (bellringer warm-ups)</h4>
      <table class="tv" style="margin:0">${Object.entries(gymRecs.reduce((a, g) => { (a[g.k] = a[g.k] || []).push(g); return a; }, {})).sort((a, b) => a[0].localeCompare(b[0])).map(([k, rs]) => { const ok = rs.filter(x => x.status === 'ok').length, p = Math.round(ok / rs.length * 100); return `<tr><td><b>${FQ.gymSkills[k].icon} ${esc(FQ.gymSkills[k].name)}</b><br><small>${FQ.gymSkills[k].std.replace('ELA.', '')}</small></td><td style="width:40%"><div class="bar"><i style="width:${Math.max(p, 3)}%;background:${p >= 80 ? '#22c55e' : p >= 50 ? '#f59e0b' : '#ef4444'}"></i></div></td><td><b>${ok}/${rs.length}</b></td></tr>`; }).join('')}</table>
      ${talkRecs.length ? `<p style="margin:10px 0 0"><b>Test Talk:</b> ${talkRecs.filter(t => t.ok).length}/${talkRecs.length} correct${talkRecs.some(t => !t.ok) ? ` · <b>Words missed:</b> ${[...new Set(talkRecs.filter(t => !t.ok).map(t => t.w))].map(esc).join(', ')}` : ''}</p>` : ''}${FQ.Words && st === FQ.state ? FQ.Words.teacherLine() : ''}</div>` : ''}
    ${FQ.Weave ? FQ.Weave.teacherHTML() : ''}
    ${(() => { const ev = allRecs.filter(x => x.evidence && x.evidence !== 'none'); const rv = played.flatMap(L => st.results[L.id].reviewLog || []); const S2 = FQ.ensureState();
      return `<div class="tv-grid" style="margin-bottom:14px">
        <div class="tv-card"><h4>🎯 Evidence Hunt (passage highlights)</h4>${ev.length ? `<p>🎯 Bullseye: <b>${ev.filter(x => x.evidence === 'hit').length}</b> · 🟡 Close: <b>${ev.filter(x => x.evidence === 'close').length}</b> · 📍 Missed: <b>${ev.filter(x => x.evidence === 'miss').length}</b></p>` : '<p><small>No graded highlights yet.</small></p>'}<p><small>Didn’t highlight before answering: ${allRecs.filter(x => x.evidence === 'none').length}</small></p></div>
        <div class="tv-card"><h4>🔁 Spaced Review</h4><p>Reviewed: <b>${rv.length}</b> (${rv.filter(x => x.ok).length} right) · Mastered: <b>${S2.reviewMastered || 0}</b> · Waiting: <b>${Object.keys(S2.review).length}</b></p></div>
        <div class="tv-card"><h4>🪙 Motivation & Rewards</h4>${(() => { const sp = FQ.coinSplit ? FQ.coinSplit(S2.ledger || {}) : null; return sp && sp.total ? `<p>Coins from lessons & practice: <b>${sp.pct}%</b> (games & bosses ${100 - sp.pct}%)</p>` : '<p>No coins earned yet.</p>'; })()}<p>Badges: <b>${Object.keys(S2.badges || {}).length} / ${(FQ.badges || []).length}</b> · Growth bonuses (fixed weak spots): <b>${Math.round(((S2.ledger || {}).growth || 0) / 40)}</b> · Buddy hints used: <b>${FQ.lessons.reduce((n, L) => n + Object.values((S2.results[L.id] || {}).items || {}).filter(x => x.hinted).length, 0)}</b></p></div>
        <div class="tv-card"><h4>🐉 Bosses & 🩺 Surgeon</h4><p>Bosses beaten: <b>${Object.keys(S2.bosses).map(w => FQ.bosses[w].e).join(' ') || 'none yet'}</b></p><p>Paragraph surgeries: <b>${S2.surgeon.done}</b>${Object.keys(S2.surgeon.best).length ? ` · perfect: ${Object.values(S2.surgeon.best).filter(v => v === 4).length}` : ''}</p></div></div>`; })()}
    <div class="tv-card" style="margin-bottom:14px"><h4>🧭 Forward Exam Reporting Categories (first try, including Grammar Gym) + Practice Level</h4>
      <table class="tv" style="margin:0">${FQ.categories.map(C => { const rs = catRecs.filter(x => C.test(x.standard)); if (!rs.length) return `<tr><td>${C.name}</td><td colspan="3"><small style="color:#999">not practiced yet</small></td></tr>`; const p = Math.round(rs.filter(x => x.status === 'ok').length / rs.length * 100); const col = p >= 80 ? '#22c55e' : p >= 50 ? '#f59e0b' : '#ef4444'; const B = FQ.band(p, rs.length); return `<tr><td><b>${C.name}</b></td><td style="width:38%"><div class="bar"><i style="width:${Math.max(p, 3)}%;background:${col}"></i></div></td><td><b>${p}%</b> <small>(${rs.filter(x => x.status === 'ok').length}/${rs.length})</small></td><td><span class="lvl ${B.cls}">${B.name}</span></td></tr>`; }).join('')}</table>
      <p class="bandnote">⚠️ ${FQ.bandNote}</p></div>
    <div class="tv-grid">
      <div class="tv-card"><h4>📊 Accuracy by Standard (first try)</h4>
        <table class="tv" style="margin:0">${Object.entries(byStd).sort().map(([k, s]) => { const p = Math.round(s.ok / s.n * 100); const col = p >= 80 ? '#22c55e' : p >= 50 ? '#f59e0b' : '#ef4444'; return `<tr><td style="white-space:nowrap"><b>${k.replace('ELA.', '')}</b><br><small>${stdName[k] || stdName[k.replace(/\.[a-z]$/, '')] || ''}</small></td><td style="width:45%"><div class="bar"><i style="width:${Math.max(p, 3)}%;background:${col}"></i></div></td><td><b>${p}%</b> <small>(${s.ok}/${s.n})</small></td></tr>`; }).join('')}</table></div>
      <div class="tv-card"><h4>🪤 Distractor Traps Fallen For</h4>
        ${traps.length ? traps.map(([c, n], i) => { const T = FQ.traps[c]; return `<div class="trapcard" style="--c:${T.color};margin:6px 0"><div class="ti">${T.icon}</div><div><div class="tn">${i === 0 ? '#1 · ' : ''}${T.name} — ${n}×</div>${i === 0 ? `<p>${T.tell}</p>` : ''}</div></div>`; }).join('') : '<p>No traps hit yet. 🎉</p>'}
        ${traps.length ? `<p style="font-weight:800;margin-top:10px">Needs help with: ${traps[0] ? FQ.traps[traps[0][0]].name : ''}${Object.entries(byStd).filter(([, s]) => s.ok / s.n < .6).map(([k]) => ' · ' + (stdName[k] || k)).join('')}</p>` : ''}</div>
    </div>`}
  `);
  { const mb = document.querySelectorAll('.modal-back'); const top = mb[mb.length - 1]; if (top && FQ.bindLinkBuilder) FQ.bindLinkBuilder(top); if (top && FQ.Coach) FQ.Coach.bindTeacher(top); if (top && FQ.Rewards) FQ.Rewards.bindPanel(top, () => { top.remove(); showTeacherView(); if (FQ._screen) go(FQ.Rewards.locked(FQ._screen) ? 'map' : FQ._screen === 'lesson' ? 'lesson' : FQ._screen); }); }
}

function modal(html) {
  const back = document.createElement('div'); back.className = 'modal-back';
  back.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
  document.body.appendChild(back);
  const close = () => back.remove();
  back.addEventListener('click', e => { if (e.target === back || e.target.closest('[data-close]')) close(); });
  document.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', k); } });
}


/* =====================================================================
   REMATCH: 5 quick questions from the student's weakest categories + top trap
   ===================================================================== */
function rematchDeck(L, S) {
  const D = FQ.drills, deck = [], used = new Set(), focus = [];
  const take = (key, n) => { const pool = FQ.shuffle((D[key] || []).filter(q => !used.has(q))); pool.slice(0, n).forEach(q => { used.add(q); deck.push({ ...q, src: key }); }); };
  // weakest categories in this quest (lowest first-try %), then across everything played
  const allRecs = FQ.lessons.filter(x => FQ.state.results[x.id]).flatMap(x => Object.values(FQ.state.results[x.id].items).filter(i => i.status !== 'retry'));
  const score = recs => FQ.categories.map(C => { const rs = recs.filter(x => C.test(x.standard)); return { C, n: rs.length, p: rs.length ? rs.filter(x => x.status === 'ok').length / rs.length : 1 }; }).filter(x => x.n && x.p < 1).sort((a, b) => a.p - b.p);
  const weak = score(S.recs); const weakAll = score(allRecs);
  const cats = [...weak, ...weakAll].map(x => x.C).filter((c, i, a) => a.indexOf(c) === i).slice(0, 2);
  cats.forEach((C, i) => { take(C.drill, i === 0 ? 2 : 1); focus.push(C.name.split(': ')[1]); });
  if (S.topTrap) { take(S.topTrap[0], 2); focus.push(FQ.traps[S.topTrap[0]].name); }
  const fallback = FQ.shuffle(['key', 'craft', 'vocab', 'text', 'research', 'conv']);
  while (deck.length < 5 && fallback.length) take(fallback.shift(), 1);
  return { deck: FQ.shuffle(deck).slice(0, 5), focus: focus.length ? focus.join(' + ') : 'Mixed review' };
}
function startRematch(L, S, arena, btn) {
  const { deck, focus } = rematchDeck(L, S);
  let i = 0, hp = deck.length, correct = 0;
  const av = (FQ.state.shop && FQ.state.shop.avatar) || '⭐', act = (el, c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };
  btn.disabled = true;
  arena.classList.add('on');
  const draw = () => {
    if (i >= deck.length) {
      const win = hp === 0;
      S.r.rematch = { correct, total: deck.length, win, focus };
      if (FQ.Rewards) { const was = FQ.Rewards.open(); FQ.Rewards.check(L); if (!was && FQ.Rewards.open()) setTimeout(() => go('lesson'), 2600); }
      if (win) { FQ.confetti(); award(100, arena, '', 'review'); }
      arena.innerHTML = `<div class="rm-end"><div class="rm-stage">${win ? `<div class="rm-hero cheer">${FQ.Art.hero(av)}</div>` : `<div class="rm-boss">${FQ.Art.boss('trap')}</div>`}</div><h3>${win ? 'K.O.! The Trap Boss is defeated! +100 bonus coins' : `The boss escaped with ${hp} HP. ${correct}/${deck.length} correct`}</h3><p>Focus: ${esc(focus)}</p></div>`;
      if (win) { const fx = FQ.FX.on(arena), [x, y] = fx.center(arena.querySelector('.rm-stage')); for (let k = 0; k < 4; k++) { fx.spark(x + (k - 1.5) * 90, y, { n: 18, shape: 'star', wait: k * .2, speed: 320, up: 80 }); fx.ring(x, y, { r: 120 + k * 50, color: '#fde047', wait: k * .2 }); } }
      btn.disabled = false; btn.textContent = '🔁 Rematch Again';
      return;
    }
    const q = deck[i]; const order = FQ.shuffle(q.a.map((t, k) => ({ t, ok: k === q.c })));
    arena.innerHTML = `<div class="rm-top"><div class="hpbar"><i style="width:${hp / deck.length * 100}%"></i><span>Trap Boss HP ${hp}/${deck.length}</span></div><span class="rm-count">Question ${i + 1} of ${deck.length}</span></div>
      <div class="rm-stage"><div class="rm-boss">${FQ.Art.boss('trap')}</div><div class="rm-hero">${FQ.Art.hero(av)}</div></div>
      <div class="rm-q">${esc(q.q)}</div><div class="rm-opts">${order.map((o, k) => `<button class="rm-o" data-k="${k}">${esc(o.t)}</button>`).join('')}</div><div class="rm-why"></div>`;
    arena.querySelectorAll('.rm-o').forEach(b => b.onclick = () => {
      const o = order[+b.dataset.k];
      arena.querySelectorAll('.rm-o').forEach((x, k) => { x.disabled = true; if (order[k].ok) x.classList.add('right'); });
      const fx = FQ.FX.on(arena), foe = arena.querySelector('.rm-boss'), me = arena.querySelector('.rm-hero'), bar = arena.querySelector('.hpbar');
      if (o.ok) {
        correct++; hp--; b.classList.add('right'); award(20, b, '', 'review'); act(me, 'lunge');
        const [hx, hy] = fx.center(me), [x, y] = fx.center(foe), left = hp;
        fx.shot(hx - 40, hy - 20, x, y, { ms: 320, wait: .15, draw: g => FQ.FX.draw.pencil(g, left ? 1 : 2), colors: ['#fde047', '#fff', '#a78bfa'] }).then(() => {
          if (!foe.isConnected) return; act(foe, left ? 'hit' : 'ko'); fx.slash(x, y, { r: 100 }); fx.ring(x, y, { r: left ? 110 : 220, color: '#fde047' }); fx.spark(x, y, { n: left ? 20 : 44, shape: 'star', speed: left ? 280 : 460, colors: ['#fff', '#fde047', '#c084fc'] });
          bar.querySelector('i').style.width = left / deck.length * 100 + '%'; bar.querySelector('span').textContent = `Trap Boss HP ${left}/${deck.length}`;
        });
      } else {
        b.classList.add('wrong'); act(foe, 'bite');
        setTimeout(() => { if (!me.isConnected) return; act(me, 'ouch'); const [x, y] = fx.center(me); fx.ring(x, y, { r: 90, color: '#f87171' }); fx.spark(x, y, { n: 14, colors: ['#f87171', '#fff'] }); }, 380);
      }
      arena.querySelector('.rm-why').innerHTML = `<b>${o.ok ? '💥 Direct hit!' : '🛡️ The boss blocked it.'}</b> ${esc(q.why || '')} <button class="btn small green" data-nx>${i + 1 < deck.length ? 'Next ▶' : 'Finish ▶'}</button>`;
      arena.querySelector('[data-nx]').onclick = () => { i++; draw(); };
    });
  };
  draw();
  arena.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* =====================================================================
   ARCADE
   ===================================================================== */
let arcadeMode = 'chests';
const MODES = {
  chests: { icon: '💰', name: 'Treasure Chests', desc: 'Open chests for gold, multipliers, steals, and swaps. Beat the bots!', c: '#f5a623' },
  tower: { icon: '🏰', name: 'Distractor Defense', desc: 'Earn ⚡ energy to build towers that zap the Distractor Bugs.', c: '#ef4444' },
  cafe: { icon: '☕', name: 'Café Rush', desc: 'Restock with right answers and serve customers before they leave.', c: '#14b8a6' }
};
function renderArcade(bankKey) {
  const banks = [
    ...FQ.lessons.filter(L => L.ready).map(L => ({ key: L.id, L, name: `${L.writeDay ? 'Writing Day' : 'Session'} ${L.num}: ${L.title}`, icon: L.icon, desc: L.tagline, q: FQ.GameKit.deck(L) })),
    { key: 'mix', name: 'Mega Mix', icon: '🌀', desc: 'Every quest, all mixed up', q: FQ.lessons.filter(L => L.ready).flatMap(L => L.game.map(x => ({ ...x, tag: `🎯 ${L.title}` }))) },
    ...Object.entries(FQ.arcadeBanks).map(([k, b]) => ({ key: k, name: b.name, icon: b.icon, desc: b.desc, q: b.q }))
  ];
  if (bankKey) {
    const B = banks.find(b => b.key === bankKey), M = MODES[arcadeMode];
    main().innerHTML = `<div class="page gamepage">
      <div class="gamehead"><button class="btn small ghost" data-back>◀ Arcade</button><h1 class="page-title">${M.icon} ${M.name} <span>· ${B.icon} ${esc(B.name)}</span></h1></div>
      <div class="ghost-host" style="flex:1;min-height:0"></div></div>`;
    $('[data-back]').onclick = () => go('arcade');
    currentGame = FQ.Games[arcadeMode]($('.ghost-host'), B.L ? FQ.GameKit.deck(B.L) : B.q, { kit: B.L && FQ.state.results[B.L.id] ? { loadout: FQ.GameKit.loadout(B.L), key: B.L.id } : { key: 'arcade-' + B.key }, seconds: FQ.gameSeconds(150) + (FQ.companion() === 'tortoise' ? 15 : 0), onFinish(res) { const b = Math.round(res.gold / 10); if (b) award(b, null, '', 'games'); } });
    return;
  }
  setTimeout(() => main().querySelectorAll('[data-feat]').forEach(b => b.onclick = () => go(b.dataset.feat)), 0);
  main().innerHTML = `<div class="page">
    <h1 class="page-title">🕹️ Breakout Arcade</h1>
    <div class="featured"><button class="feat surg" data-feat="surgeon"><span class="fe">🩺</span><svg class="ekg" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34H120L136 8L152 54L168 34H250L262 20L276 46L286 34H400"/></svg><span><b>Paragraph Surgeon</b><small>Repair weak paragraphs: order, transitions, precise words, evidence. 3 minutes each.</small></span></button>
      <button class="feat boss" data-feat="map"><span class="fe art">${FQ.Art.boss(1)}</span><span><b>World Bosses</b><small>Each world on the Session Map has a boss. Finish that world’s sessions to unlock it.</small></span></button></div>
    <p class="page-sub">1) Pick a game mode. 2) Pick a question set. Every correct answer trains a skill you’ll use on test day.</p>
    <h2 style="font-family:var(--head);font-weight:normal;color:#fff;margin:0 0 8px">1. Game Mode</h2>
    <div class="gmode">${Object.entries(MODES).map(([k, M]) => `<button class="lcard gm ${arcadeMode === k ? 'picked' : ''}" data-m="${k}" aria-pressed="${arcadeMode === k}" style="--c:${M.c}"><div class="gmini m-${k}" aria-hidden="true">${{ chests: () => FQ.caveArt() + FQ.chestArt(), tower: () => '<canvas width="520" height="190"></canvas>', cafe: () => FQ.cafeArt() + FQ.baristaArt((FQ.state.shop && FQ.state.shop.avatar) || '⭐') + '<i>☕</i><i>🍩</i><i>🥧</i>' }[k]()}</div><div class="top"><div class="ic">${M.icon}</div><div><div class="n">${arcadeMode === k ? '✔ SELECTED' : 'TAP TO SELECT'}</div><div class="t">${M.name}</div></div></div><div class="bot">${M.desc}</div></button>`).join('')}</div>
    <h2 style="font-family:var(--head);font-weight:normal;color:#fff;margin:18px 0 8px">2. Question Set</h2>
    ${(() => { const tile = b => `<button class="lcard" data-b="${b.key}" style="--c:#7c5cff"><div class="top"><div class="ic">${b.icon}</div><div><div class="n">${b.q.length} QUESTIONS</div><div class="t">${esc(b.name)}</div></div></div><div class="bot">${esc(b.desc)}<div class="meta"><span>${MODES[arcadeMode].icon} Play ${MODES[arcadeMode].name} ▶</span></div></div></button>`;
      const mine = banks.filter(b => b.L && FQ.state.results[b.L.id] && Object.keys(FQ.state.results[b.L.id].items || {}).length), rest = banks.filter(b => mine.indexOf(b) < 0);
      return `${mine.length ? `<p class="arc-note">⭐ From sessions you’ve played: the best review for you.</p><div class="lesson-grid">${mine.map(tile).join('')}</div>` : ''}
      <details class="arc-more" ${mine.length ? '' : 'open'}><summary>${mine.length ? `More question sets (${rest.length})` : 'All question sets'}</summary><div class="lesson-grid">${rest.map(tile).join('')}</div></details>`; })()}
  </div>`;
  { const g = main().querySelector('.m-tower canvas').getContext('2d'), A = FQ.TowerArt;   // a small picture of the tower game
    g.fillStyle = '#65c95a'; g.fillRect(0, 0, 520, 190); [['#a16207', 50], ['#e8cf9a', 42]].forEach(([c, w]) => A.line(g, [[-10, 130], [540, 130]], c, w));
    const put = (x, y, s, f) => { g.save(); g.translate(x, y); g.scale(s, s); f(); g.restore(); };
    [[30, 40, 1.5, 0], [235, 34, 1.3, 1], [330, 40, 1.5, 0], [60, 182, 1.2, 4], [290, 180, 1.2, 3]].forEach(([x, y, s, k]) => put(x, y, 1, () => A.tree(g, s, k)));
    put(130, 62, 1.3, () => A.tower(g, 2, .5, 0, 0)); put(390, 58, 1.2, () => A.tower(g, 1, 2.6, 0, 0)); put(462, 118, 1.25, () => A.library(g, 0, 0, 0));
    put(62, 126, 1.35, () => A.bugs.A(g, 1)); put(190, 126, 1.35, () => A.bugs.B(g, 2)); put(310, 126, 1.35, () => A.bugs.D(g, .5)); }
  main().querySelectorAll('[data-m]').forEach(b => b.onclick = () => { arcadeMode = b.dataset.m; const y = main().scrollTop; renderArcade(); main().scrollTop = y; main().querySelector('.picked').focus({ preventScroll: true }); });
  main().querySelectorAll('[data-b]').forEach(b => b.onclick = () => renderArcade(b.dataset.b));
}

/* =====================================================================
   STUDY VAULT
   ===================================================================== */
let vaultReader = null; const vaultTools = {};
function renderVault(sel = 'about') {
  const ready = FQ.lessons.filter(L => L.ready);
  const entries = [
    ['about', '🎯 About the Forward Exam'], ['toolkit', '🧰 Test-Taker’s Toolkit'], ['traps', '🪤 The 4 Traps'], ['gym', '🏋️ Grammar Gym: All 25 Skills'], ['talk', '💬 Test Talk + 🔁 My Words'], ['mywrite', '✍️ My Paragraphs'],
    ...ready.flatMap(L => [
      ...(L.passages.length ? [[`p:${L.id}`, `${L.icon} ${L.title} — Text`]] : []),
      [`m:${L.id}`, `📘 ${L.title} — Mini-Lesson`],
      ...L.items.filter(i => i.type === 'write' && (!FQ.Pace || FQ.Pace.wroteIt(i))).flatMap(i => i.mystery ? FQ.mysteryPrompts.map((P, k) => [`w:${i.id}~${k}`, `🎲 Mystery Prompt: ${P.mode[0].toUpperCase() + P.mode.slice(1)} + Model`]) : [[`w:${i.id}`, `✍️ ${i.skill.replace('Short Write: ', '')} Prompt + Model`]])])
  ];
  const groups = [['🧭 Start Here', entries.slice(0, 6)], ...FQ.worlds.map(W => [`${W.icon} World ${W.num}: ${W.name}`, entries.filter(([k]) => { const id = (k.split(':')[1] || '').split('~')[0]; const L = ready.find(x => x.id === id || x.items.some(i => i.id === id)); return L && L.world === W.num; })])].filter(g => g[1].length);
  main().innerHTML = `<div class="page" style="height:100%;padding-bottom:16px;display:flex;flex-direction:column">
    <h1 class="page-title">📚 Study Vault</h1><p class="page-sub" style="margin-bottom:12px">Every passage, mini-lesson, writing model, and strategy, open anytime for review.</p>
    <div class="vault" style="flex:1;min-height:0">
      <div class="vlist">${groups.map(([g, list], gi) => { const items = list.map(([k, t]) => `<button class="vitem ${k === sel ? 'on' : ''}" data-v="${k}">${t}</button>`).join('');
        return gi === 0 ? `<div class="vsec">${g}</div>${items}` : `<details class="vgrp" ${list.some(([k]) => k === sel) ? 'open' : ''}><summary class="vsec">${g} <small>${list.length}</small></summary>${items}</details>`; }).join('')}</div>
      <div class="vbody"></div></div></div>`;
  main().querySelectorAll('[data-v]').forEach(b => b.onclick = () => { FQ.Speech.stop(true); renderVault(b.dataset.v); });
  const vb = $('.vbody');
  if (sel === 'about') { vb.innerHTML = showAboutTest(); }
  else if (sel === 'mywrite') { vb.innerHTML = FQ.Studio.myWritingHTML(); FQ.Studio.bindMyWriting(vb); }
  else if (sel === 'toolkit') {
    vb.innerHTML = `<div class="panel"><h3 class="rh">🧰 Strategies That Score Points</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px">${Object.values(FQ.strategies).map(S => `<div class="scard" style="box-shadow:none;border:2px solid #ece8ff"><div style="display:flex;gap:10px;align-items:center;padding:12px 14px 4px;font-family:var(--head);font-size:17px"><span style="font-size:26px">${S.icon}</span><span>${S.name}<small style="display:block;font-family:var(--body);font-size:12px;color:var(--ink2)">Use for: ${S.when}</small></span></div><ol>${S.steps.map(s => `<li>${s}</li>`).join('')}</ol></div>`).join('')}</div>
      <h3 class="rh" style="margin-top:16px">🖥️ Forward Exam Tools You Can Practice Here</h3>
      <ul style="font-size:16px;line-height:1.7"><li><b>Cross-Off</b>: pick the tool, then click choices you’ve ruled out.</li><li><b>Highlighter</b>: mark clues in the passage or question before answering (Evidence Lock).</li><li><b>Notepad</b>: jot the gist or your thinking for each question.</li><li><b>Line Guide</b>: drag the blue line to keep your place.</li><li><b>Masking</b>: cover distractions.</li><li><b>Text-to-Speech</b>: ▶ Play, 📍 start from a sentence, ■ Stop; speeds 0.8×, 1.0×, 1.2×.</li><li><b>Magnifier</b>: ×1.5 to ×4.</li><li><b>Flag</b> + <b>Review / End Test</b>: mark questions and check them before finishing.</li></ul></div>`;
  } else if (sel === 'gym') {
    vb.innerHTML = `<div class="panel"><h3 class="rh">🏋️ Grammar Gym: Every Grade 8 Skill</h3><p>The grammar, punctuation, and word skills the Forward Exam tests in Grade 8, plus the writing moves the short write is scored on.</p>
      <table class="mini-table"><tr><th>Skill</th><th>Coach’s tip</th><th>Sessions</th></tr>${Object.entries(FQ.gymSkills).map(([k, S]) => `<tr><td><b>${S.icon} ${esc(S.name)}</b></td><td>${esc(S.tip)}</td><td>${FQ.lessons.filter(L => L.bell && L.bell.gym.includes(k)).map(L => L.num).join(', ')}</td></tr>`).join('')}</table></div>`;
  } else if (sel === 'talk') {
    vb.innerHTML = `${FQ.Words ? FQ.Words.vaultHTML() : ''}<div class="panel"><h3 class="rh">💬 Test Talk: Words Forward Questions Use</h3>
      <table class="mini-table"><tr><th>Word</th><th>What it means</th><th>Session</th></tr>${Object.entries(FQ.glossary).sort((a, b) => a[0].localeCompare(b[0])).map(([w, d]) => `<tr><td><b>${esc(w)}</b></td><td>${esc(d)}</td><td>${FQ.lessons.filter(L => L.bell && L.bell.words.includes(w)).map(L => L.num).join(', ')}</td></tr>`).join('')}</table></div>`;
  } else if (sel === 'traps') {
    vb.innerHTML = `<div class="panel"><h3 class="rh">🪤 How Test Writers Build Wrong Answers</h3>${Object.values(FQ.traps).map(T => `<div class="trapcard" style="--c:${T.color}"><div class="ti">${T.icon}</div><div><div class="tn">${T.name}</div><p>${T.tell}</p><p><b>Beat it:</b> ${T.beat}</p></div></div>`).join('')}</div>`;
  } else if (sel.startsWith('p:')) {
    const L = FQ.lessons.find(x => x.id === sel.slice(2));
    vaultReader = FQ.Reader.build(L.passages);
    vb.style.height = '100%';
    const vt = vaultTools[L.id] = vaultTools[L.id] || { tool: 'pointer', color: 1, zoom: 1, line: false, lineY: 140, masks: [], notes: {}, noteOpen: false, notePos: { x: 60, y: 60, w: 320, h: 200 } };
    const remount = () => { const top = vaultReader.scroll.scrollTop; FQ.Insight.mount(vb, { title: 'Study Vault', student: FQ.state.player, mode: 'read', reader: vaultReader, rightHTML: '', tools: vt,
      strip: { label: `Reading: ${L.passages.map(p => FQ.passages[p].title).join(' / ')}` }, canBack: false, canNext: false, noteKey: 'vault-' + L.id, noteTitle: 'Passage', ttsKey: 'vault-' + L.id, rerender: remount });
      vb.querySelector('.ins-panes').classList.replace('two', 'one'); vb.querySelector('.ins-pane.right').remove(); vaultReader.scroll.scrollTop = top; };
    remount();
  } else if (sel.startsWith('w:')) {
    const [wid, wk] = sel.slice(2).split('~'); let it = ready.flatMap(L => L.items).find(i => i.id === wid); if (it.mystery) it = Object.assign({}, it, FQ.mysteryPrompts[+wk || 0]);
    const dom = { intro: ['#8b5cf6', 'Introduction'], reasons: ['#22c55e', 'Reasons / Details'], counter: ['#ef4444', 'Opposing Claim'], trans: ['#f59e0b', 'Transitions'], concl: ['#0ea5e9', 'Conclusion'] };
    vb.innerHTML = `<div class="panel"><h3 class="rh">✍️ ${esc(it.skill)}</h3>
      <div class="promptbox">${it.stem}</div>
      <h3 class="rh" style="margin-top:14px">⭐ A 3-Point Model Paragraph</h3>
      <div class="model" style="font-size:17px;line-height:1.7">${it.exemplar.map(([t, d]) => `<span class="seg" style="--dc:${dom[d][0]}">${esc(t)}</span>`).join('')}</div>
      <div class="legend">${Object.values(dom).map(([c, n]) => `<span style="--dc:${c}">${n}</span>`).join('')}</div>
      <h3 class="rh" style="margin-top:14px">📏 ${FQ.rubrics[it.mode].title}</h3>
      <table class="rr"><tr><th></th><th class="p3">3 Points</th><th class="p2">2 Points</th><th class="p1">1 Point</th></tr>
        <tr class="focus"><td><b>Focus</b></td>${FQ.rubrics[it.mode].focus.map(f => `<td>${f} The response:</td>`).join('')}</tr>
        ${FQ.rubrics[it.mode].rows.map(([k, n, ...d]) => `<tr><td><b>${n}</b></td>${d.map(x => `<td>• ${x}</td>`).join('')}</tr>`).join('')}</table>
      <p class="selcount">Source: Wisconsin DPI, Forward Exam ELA Short Write Task Rubrics for Grade 8 (updated 3/26/24). DPI notes the rubrics are written for educators and may not be used during testing.</p></div>`;
  } else if (sel.startsWith('m:')) {
    const L = FQ.lessons.find(x => x.id === sel.slice(2));
    vb.innerHTML = `<div class="panel"><h3 class="rh">📘 ${esc(L.mini.title)}</h3>${L.mini.slides.map(S => `<div style="margin-bottom:18px"><div class="slide-head"><div class="big-ic" style="width:56px;height:56px;font-size:34px">${S.icon}</div><h2 style="font-size:24px">${S.heading}</h2></div><div class="slide-body" style="font-size:17px">${S.html}</div></div>`).join('<hr style="border:none;border-top:2px dashed #e6e1ff">')}
      <h3 class="rh">🧰 Strategies for this session</h3>${L.strategyKeys.map(k => { const S = FQ.strategies[k]; return `<p><b>${S.icon} ${S.name}:</b> ${S.steps.join(' ')}</p>`; }).join('')}
      <button class="btn green" data-play="${L.id}">▶ Play this session</button></div>`;
    vb.querySelector('[data-play]').onclick = () => startLesson(L);
  }
}

/* =====================================================================
   COLLECTION
   ===================================================================== */
function renderCollection() {
  const owned = FQ.state.critters, have = Object.keys(owned).length;
  main().innerHTML = `<div class="page">
    <h1 class="page-title">🐾 Critter Collection</h1>
    <p class="page-sub">Finish sessions to earn Critter Boxes and collect critters. You have <b>${have} / ${FQ.critters.length}</b>. (Collections reset when the tab closes. Can you find a Chroma?)</p>
    <div class="col-prog"><div class="sr-bar"><i style="width:${have / FQ.critters.length * 100}%"></i></div><span>🎁 Earn boxes: finish a session · 80%+ first try · win the Bonus Game</span></div>
    ${Object.keys(FQ.rarities).map(r => `<h2 style="font-family:var(--head);font-weight:normal;color:#fff;margin:14px 0 8px">${r} <small style="font-size:14px;opacity:.8">${(FQ.rarities[r].weight).toString()}% chance</small></h2>
      <div class="cgrid">${FQ.critters.filter(c => c.r === r).map(c => `<div style="position:relative">${FQ.critterHTML(c, !!owned[c.id])}${owned[c.id] > 1 ? `<span class="badge" style="position:absolute;top:-6px;right:-6px;background:var(--yellow);border-radius:999px;padding:2px 8px;font-family:var(--head);font-size:13px">×${owned[c.id]}</span>` : ''}</div>`).join('')}</div>`).join('')}
  </div>`;
}


/* ---------------- save slots picker ---------------- */
function slotPicker(target) {
  const back = document.createElement('div'); back.className = 'modal-back';
  const draw = () => {
    back.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="sl-h" style="max-width:760px">
      <div class="mhead"><h2 id="sl-h">💾 Pick a Save Slot</h2><button class="btn small white x" data-close>✕</button></div>
      <p>Pick an <b>empty slot</b> to start saving${FQ.state.player ? ` as <b>${esc(FQ.state.player)}</b>` : ''}, or pick <b>your</b> slot to keep going where you left off.</p>
      ${FQ.slotsHTML()}
      <div class="submitbar"><button class="btn white" data-nosave>Play without saving</button><button class="btn white" data-codein>🔑 Load a Code instead</button></div></div>`;
    back.querySelectorAll('[data-slot]').forEach(b => b.onclick = () => {
      if (!FQ.state.player) { back.remove(); $('#pname') && $('#pname').focus(); FQ.toast('Type your name first, then pick a slot!'); return; }
      FQ.state.slot = +b.dataset.slot; FQ.Slots.save(); back.remove(); FQ.toast(`💾 Saving to Slot ${FQ.state.slot}`); FQ.afterJoin(target);
    });
    back.querySelectorAll('[data-load]').forEach(b => b.onclick = () => { if (FQ.Slots.load(+b.dataset.load)) { back.remove(); updateHUD(); FQ.toast(`Welcome back, ${FQ.state.player}! 🎉`); FQ.afterJoin('map'); } });
    back.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { if (confirm(`Delete Slot ${b.dataset.del}? This can’t be undone.`)) { FQ.Slots.remove(+b.dataset.del); if (FQ.state.slot === +b.dataset.del) FQ.state.slot = null; draw(); } });
    back.querySelector('[data-nosave]').onclick = () => { FQ.state.slotAsked = true; back.remove(); if (FQ.state.player) FQ.afterJoin(target); };
    back.querySelector('[data-codein]').onclick = () => { back.remove(); FQ.askCode(() => { updateHUD(); FQ.afterJoin('map'); }); };
  };
  draw(); document.body.appendChild(back);
  back.addEventListener('click', e => { if (e.target === back || e.target.closest('[data-close]')) back.remove(); });
}
function saveMenu() {
  const back = document.createElement('div'); back.className = 'modal-back';
  back.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="sv-h" style="max-width:560px">
    <div class="mhead"><h2 id="sv-h">💾 Save My Progress</h2><button class="btn small white x" data-close>✕</button></div>
    <p>${FQ.state.slot ? `✅ Saving automatically to <b>Slot ${FQ.state.slot}</b> on this Chromebook.` : '⚠️ You are not saving right now.'}</p>
    <div class="submitbar" style="flex-wrap:wrap"><button class="btn purple" data-pick>💾 ${FQ.state.slot ? 'Switch' : 'Choose a'} save slot</button><button class="btn green" data-code>🔑 Get my progress code</button></div>
    <p class="slot-note">A progress code works on <b>any</b> computer. Copy it, then paste it on the home screen next time.</p></div>`;
  document.body.appendChild(back);
  back.querySelector('[data-pick]').onclick = () => { back.remove(); slotPicker(currentScreen()); };
  back.querySelector('[data-code]').onclick = () => { back.remove(); FQ.showCode(); };
  back.addEventListener('click', e => { if (e.target === back || e.target.closest('[data-close]')) back.remove(); });
}
function currentScreen() { const a = document.querySelector('#nav .btn.active'); return a ? a.dataset.go : 'map'; }

/* ---------------- SHOP ---------------- */
let shopView = 'all';
function renderShop() {
  const S = FQ.ensureState().shop;
  const cats = [...new Set(FQ.shopItems.map(i => i.cat))];
  const icon = { Stickers: '🌟', Backgrounds: '⭐', Avatars: '😎', Titles: '🏷️', Themes: '🎨', Companions: '🐾', 'Critter Boxes': '🎁' }, K = FQ.Stickers;
  const catName = { Backgrounds: 'Star Pages', 'Critter Boxes': 'Critter Boxes' };
  const hint = { Stickers: 'They go in your 📒 Sticker Book. Use each one as many times as you want. Finish a set to win a bonus sticker!', Backgrounds: 'Special Sticker Book pages. No coins needed: each one unlocks by itself when you earn the ⭐ stars.', Companions: 'Helpers for Bonus Games and Boss fights', 'Critter Boxes': 'A surprise critter in every box. Get 3 of the same critter and it turns ✨ shiny!' };
  const inBook = i => i.cat === 'Stickers' || i.cat === 'Backgrounds';
  const owned = id => S.owned.includes(id) || id === 'th-purple';
  const equipped = i => (i.cat === 'Avatars' && S.avatar === i.e) || (i.cat === 'Titles' && S.title === i.id) || (i.cat === 'Themes' && S.theme === i.id.slice(3)) || (i.cat === 'Companions' && S.companion === i.id);
  const got = FQ.GameKit.totals().got, nBadges = Object.keys(FQ.state.badges || {}).length;
  const show = i => shopView === 'all' || (shopView === 'afford' && !(owned(i.id) && !i.repeat) && FQ.state.coins >= i.p && !FQ.itemLock(i)) || (shopView === 'owned' && owned(i.id) && !i.repeat) || (shopView === 'locked' && !owned(i.id) && FQ.itemLock(i));
  const pinned = FQ.Goals.pinned(), near = FQ.Goals.near(pinned ? 2 : 3);
  const canNow = FQ.shopItems.filter(i => !i.repeat && !owned(i.id) && FQ.state.coins >= i.p && !FQ.itemLock(i)).length;
  // Today's Deal: one sticker the student doesn't have yet, 30% off, a new one each day
  const deal = (() => { const pool = FQ.shopItems.filter(i => i.cat === 'Stickers' && !owned(i.id) && !FQ.itemLock(i)); if (!pool.length) return null;
    const d = new Date(), key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}-${(FQ.state.player || '').toLowerCase()}`; let h = 7; for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return pool[h % pool.length]; })();
  const price = i => deal && i.id === deal.id ? Math.round(i.p * .7 / 5) * 5 : i.p;
  const card = i => { const own = owned(i.id) && !i.repeat, eq = equipped(i), lock = own ? '' : FQ.itemLock(i), can = FQ.state.coins >= price(i) && !lock, isGoal = FQ.state.goal === i.id;
    const g = !own && FQ.Goals.gap(i), lv = K.level(i);
    return `<div class="shop-item l-${lv[0]} ${eq ? 'eq' : ''} ${lock ? 'locked' : ''} ${isGoal ? 'isgoal' : ''}">
      ${!own && !i.repeat ? `<button class="pin ${isGoal ? 'on' : ''}" data-pin="${i.id}" title="${isGoal ? 'Remove goal' : 'Save up for this'}" aria-label="${isGoal ? 'Remove goal' : 'Make ' + esc(i.n) + ' my goal'}">📌</button>` : ''}
      ${i.stars && !lock && !own ? `<span class="starline">★ ${i.stars}</span>` : ''}
      <div class="art ${i.cat === 'Themes' || i.cat === 'Backgrounds' ? 'wide' : ''}">${K.art(i)}</div><span class="rar">${lv[1]}</span><b>${esc(i.n)}</b><small>${esc(i.desc)}</small>
      ${lock ? `<div class="lockreq">${g.stars ? `<span>🔒 Earn ${i.stars} ★</span><div class="mini-bar"><i style="width:${Math.min(100, got / i.stars * 100)}%"></i></div><small>${got} / ${i.stars} stars</small>` : `<span>🔒 Badge: ${g.badge ? g.badge.e + ' ' + esc(g.badge.n) : ''}</span>`}</div>` : ''}
      ${own && inBook(i) ? `<button class="btn small green" ${i.cat === 'Stickers' ? 'data-stick' : 'data-usebg'}="${i.id}" aria-label="Use ${esc(i.n)} in my Sticker Book">📒 ${i.cat === 'Stickers' ? 'Stick it!' : 'Use it'}</button>` : own ? (eq ? `<button class="btn small" disabled>✔ Equipped</button>` : `<button class="btn small green" data-equip="${i.id}">Equip</button>`)
        : i.starPage ? '' : `<button class="btn small ${can ? 'yellow' : 'white'}" data-buy="${i.id}" ${can ? '' : 'disabled'} aria-label="Buy ${esc(i.n)} for ${price(i)} coins">${lock ? '🔒 ' : ''}🪙 ${price(i) !== i.p ? `<s>${i.p.toLocaleString()}</s> ` : ''}${price(i).toLocaleString()}</button>`}</div>`; };
  main().innerHTML = `<div class="page">
    <h1 class="page-title">🛒 Coin Shop</h1>
    <p class="page-sub">🪙 Coins buy stickers, critter boxes, and more. ⭐ Stars (from doing well in sessions) unlock special pages for your Sticker Book.</p>
    <div class="shop-top">
      <div class="shop-wallet">🪙 <b>${FQ.state.coins.toLocaleString()}</b> coins · ⭐ <b>${got}</b> star${got === 1 ? '' : 's'} · 🏅 <b>${nBadges}</b> badge${nBadges === 1 ? '' : 's'}${canNow ? ` · <span class="cannow">${canNow} item${canNow > 1 ? 's' : ''} you can buy now</span>` : ''}</div>
      <div class="goals-row">${pinned ? FQ.Goals.card(pinned, true) : ''}${near.map(([i]) => FQ.Goals.card(i)).join('')}</div>
    </div>
    ${deal && shopView === 'all' ? `<section class="shop-deal"><div class="sd-head"><span class="sd-fire" aria-hidden="true">🔥</span><div><b>Today’s Deal</b><small>30% off this sticker, just for today. A new deal every day!</small></div></div><div class="shop-grid">${card(deal)}</div></section>` : ''}
    <div class="shop-filters" role="toolbar" aria-label="Shop filters">
      ${[['all', 'All'], ['afford', '🪙 Can buy now'], ['locked', '🔒 Locked'], ['owned', '✔ Owned']].map(([k, n]) => `<button class="chip ${shopView === k ? 'on' : ''}" data-view="${k}" aria-pressed="${shopView === k}">${n}</button>`).join('')}
      <span class="sep"></span>${cats.map(c => `<button class="chip ghost" data-jump="${c}">${icon[c]} ${c === 'Critter Boxes' ? 'Boxes' : catName[c] || c}</button>`).join('')}
    </div>
    ${cats.map(c => { const list = FQ.shopItems.filter(i => i.cat === c && show(i)); if (!list.length) return '';
      return `<h2 class="shop-cat" id="cat-${c.replace(/\s/g, '')}">${icon[c]} ${catName[c] || c}${hint[c] ? ` <small class="shop-hint">${hint[c]}</small>` : ''}</h2>
      ${c === 'Stickers' ? FQ.StickerArt.SETS.map(s => { const l = list.filter(i => i.set === s.id); return l.length ? K.setHTML(s, l.map(card).join('')) : ''; }).join('') : `<div class="shop-grid ${c === 'Backgrounds' ? 'bgs' : ''}">${list.map(card).join('')}</div>`}`; }).join('') || '<p class="selcount" style="color:#fff">Nothing here yet!</p>'}
    <div class="boxes" id="shopbox" style="margin-top:12px"></div>
  </div>`;
  K.hydrate(main());
  main().querySelectorAll('[data-stick]').forEach(b => b.onclick = () => K.open({ add: b.dataset.stick }));
  main().querySelectorAll('[data-usebg]').forEach(b => b.onclick = () => K.open({ bg: b.dataset.usebg }));
  const equip = id => { const i = FQ.shopItems.find(x => x.id === id);
    if (i.cat === 'Avatars') S.avatar = i.e; if (i.cat === 'Titles') S.title = i.id; if (i.cat === 'Themes') S.theme = i.id.slice(3); if (i.cat === 'Companions') S.companion = i.id;
    FQ.applyShop(); updateHUD(); };
  const keep = fn => { const y = window.scrollY, m = main().scrollTop; fn(); window.scrollTo(0, y); main().scrollTop = m; };
  main().querySelectorAll('[data-view]').forEach(b => b.onclick = () => { shopView = b.dataset.view; keep(renderShop); });
  main().querySelectorAll('[data-jump]').forEach(b => b.onclick = () => { if (shopView !== 'all') { shopView = 'all'; renderShop(); } const h = document.getElementById('cat-' + b.dataset.jump.replace(/\s/g, '')); if (h) h.scrollIntoView({ behavior: FQ.state.reduceMotion ? 'auto' : 'smooth', block: 'start' }); });
  main().querySelectorAll('[data-pin]').forEach(b => b.onclick = () => { const id = b.dataset.pin; FQ.state.goal = FQ.state.goal === id ? null : id;
    FQ.toast(FQ.state.goal ? '📌 Goal set! Track it here, on 📒 Me, and on your session results.' : 'Goal removed.'); keep(renderShop); if (FQ.state.slot) FQ.Slots.save(); });
  main().querySelectorAll('[data-equip]').forEach(b => b.onclick = () => { equip(b.dataset.equip); FQ.toast('Equipped! ✨'); keep(renderShop); if (FQ.state.slot) FQ.Slots.save(); });
  main().querySelectorAll('[data-buy]').forEach(b => b.onclick = () => {
    const i = FQ.shopItems.find(x => x.id === b.dataset.buy); if (FQ.state.coins < price(i) || FQ.itemLock(i)) return;
    FQ.state.coins -= price(i); updateHUD();
    if (i.repeat) {
      let c = FQ.rollCritter(); if (i.id === 'bx-mega') { let n = 0; while (['Common', 'Uncommon'].includes(c.r) && n++ < 50) c = FQ.rollCritter(); }
      const res = FQ.Critters.collect(c.id); keep(renderShop);
      FQ.openBox(res);
    } else { S.owned.push(i.id); if (FQ.state.goal === i.id) { FQ.state.goal = null; FQ.confetti(); FQ.toast(`🎯 Goal reached! ${i.e} ${i.n} is yours!`); } else { FQ.confetti(40); FQ.toast(inBook(i) ? `${i.e} ${i.n} is yours! Press 📒 to use it in your Sticker Book.` : `${i.e} ${i.n} unlocked and equipped!`, 3200); } equip(i.id); keep(renderShop);
      const set = i.set && FQ.StickerArt.SETS.find(s => s.id === i.set); if (set && K.setDone(set)) { FQ.confetti(); setTimeout(() => FQ.toast(`🎉 You finished the ${set.n} set! Bonus sticker: ${set.prize.n}!`, 4000), 900); } }
    FQ.checkBadges(); if (FQ.state.slot) FQ.Slots.save();
  });
}

/* ---------------- boot ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#nav [data-go]').forEach(b => b.onclick = () => {
    if (b.dataset.go === 'lesson' && !FQ.run) return go('map');
    go(b.dataset.go);
  });
  $('.logo-sm').onclick = () => go('home');
  $('.logo-sm').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go('home'); } };
  $('#teacher-btn').onclick = showTeacherView;
  FQ.ensureState(); FQ.applyShop();
  { const sb = document.createElement('button'); sb.id = 'save-btn'; sb.className = 'mode-btn save-btn'; sb.title = 'Save slots and progress code'; sb.setAttribute('aria-label', 'Save my progress'); sb.innerHTML = '💾 <span class="lbl">Save</span>'; sb.onclick = saveMenu; $('.hud').insertBefore(sb, $('#mode-btn')); }
  $('#mode-btn').onclick = toggleTestMode;
  if (FQ.Rewards) FQ.Rewards.init();
  $('#help-btn').onclick = () => FQ.showHelp();
  updateHUD();
  go('home');
  window.addEventListener('beforeunload', e => { if (FQ.state.slot) { FQ.Slots.save(); return; } if (Object.keys(FQ.state.results).length) { e.preventDefault(); e.returnValue = ''; } });
});
