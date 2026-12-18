/* Forward Quest — Rewards setting (Full / Light / Off) and the "learn first, then play" lock.
   Light (default): learn first, then play. The Shop, games (Bonus Game, Arcade, Paragraph Surgeon, Bosses),
   Critters, and Me unlock when the student EARNS it in a session this visit: finish the core practice
   questions with 80%+ on the first try, OR (if under 80%) beat the Rematch with 4/5+ on that session's
   missed skills. Writing Days unlock by finishing the questions and a real short write (60+ words).
   Effort also counts: getting a skill to "Got it" in the Skill Coach, or fixing 3 old mistakes in warm-up review.
   A teacher sets the mode in Teacher View or with a link: index.html?rewards=light (or full / off). */
window.FQ = window.FQ || {};

FQ.Rewards = {
  KEY: 'fq-rewards',
  gated: ['shop', 'arcade', 'collection', 'me', 'surgeon', 'boss'],
  PASS: 80,
  names: { shop: 'Shop', arcade: 'Arcade', collection: 'Critters', me: 'Me page', surgeon: 'Paragraph Surgeon', boss: 'World Bosses', game: 'Bonus Game' },
  forced: false,
  otherWays: 'Other ways to earn it: get a skill to ✅ <b>Got it</b> in the 🎓 Skill Coach, or fix 3 old mistakes in your Warm-Up review.',
  init() {
    try {
      const q = new URLSearchParams(location.search).get('rewards');
      if (q && ['full', 'light', 'off'].includes(q)) { localStorage.setItem(FQ.Rewards.KEY, q); FQ.Rewards.forced = true; }
    } catch (e) { }
    FQ.Rewards.apply();
  },
  mode() { try { const m = localStorage.getItem(FQ.Rewards.KEY); return ['full', 'light', 'off'].includes(m) ? m : 'light'; } catch (e) { return 'light'; } },
  set(m) { try { localStorage.setItem(FQ.Rewards.KEY, m); } catch (e) { } FQ.Rewards.apply(); },
  // did this session earn the unlock?  { ok, why }
  status(L) {
    if (!L || !window.summarize || !FQ.state.results[L.id]) return { ok: false, left: null };
    const S = window.summarize(L), left = S.core.filter(i => !(S.r.items[i.id] && S.r.items[i.id].status !== 'retry')).length;
    if (!S.coreDone) return { ok: false, left, pct: S.pct };
    if (L.writeDay) {   // the short write must be a real paragraph (60+ words, not filler)
      const w = Object.values(S.r.items).find(x => x && x.writing), wOk = !w || (w.writing.words >= 60 && !w.writing.junk);
      return wOk ? { ok: true, left: 0, pct: S.pct } : { ok: false, left: 0, pct: S.pct, needWrite: true };
    }
    if (S.pct >= FQ.Rewards.PASS) return { ok: true, left: 0, pct: S.pct };
    const rm = S.r.rematch, rmOk = rm && rm.total && rm.correct / rm.total >= .8;
    return { ok: !!rmOk, left: 0, pct: S.pct, needRematch: !rmOk, rm };
  },
  check(L) { if (FQ.Rewards.status(L).ok) FQ.Rewards.unlock(); },
  allDone() { return FQ.lessons.filter(L => L.ready && !L.writeDay).every(L => FQ.Rewards.status(L).ok); },
  open() { const m = FQ.Rewards.mode(); return m === 'full' || (m === 'light' && (FQ.visitUnlocked || FQ.Rewards.allDone())); },
  locked(screen) { return FQ.Rewards.gated.includes(screen) && !FQ.Rewards.open(); },
  // call when a session's core questions are all answered
  unlock(msg) {
    if (FQ.Rewards.mode() !== 'light' || FQ.Rewards.open()) return;
    FQ.visitUnlocked = true; FQ.Rewards.apply();
    setTimeout(() => FQ.toast(msg || '🔓 You earned it! The Bonus Game, Arcade, Shop, Critters, and Me are open for the rest of class.', 5000), 900);
  },
  apply() {
    const m = FQ.Rewards.mode(), b = document.body; if (!b) return;
    b.classList.toggle('rewards-off', m === 'off');
    document.querySelectorAll('#nav [data-go]').forEach(btn => {
      const lock = FQ.Rewards.gated.includes(btn.dataset.go) && m === 'light' && !FQ.Rewards.open();
      btn.classList.toggle('navlock', lock);
      btn.setAttribute('aria-disabled', lock ? 'true' : 'false');
      if (lock) btn.title = `🔒 Earn it: finish today’s session with ${FQ.Rewards.PASS}%+ to unlock the ${FQ.Rewards.names[btn.dataset.go] || ''}`; else btn.removeAttribute('title');
    });
  },
  // returns true (and explains) when a screen is blocked
  gate(screen) {
    if (!FQ.Rewards.locked(screen)) return false;
    if (FQ.Rewards.mode() === 'off') { FQ.toast('Your teacher turned rewards off for this class. Head to the Sessions! 🗺️'); return true; }
    const R = FQ.run, L = R && R.lesson, st = FQ.Rewards.status(L);
    const msg = !L ? '<p class="lk-prog">Pick a session on the map, finish its practice questions, and score 80%+.</p>'
      : st.left ? `<p class="lk-prog">${L.icon} ${L.writeDay ? 'Writing Day' : 'Session'} ${L.num}: <b>${st.left} practice question${st.left === 1 ? '' : 's'} left</b></p>`
      : st.needWrite ? `<p class="lk-prog">${L.icon} Writing Day ${L.num}: your paragraph was under 60 words, so it didn’t unlock the games this time.</p>`
      : st.needRematch ? `<p class="lk-prog">You scored <b>${st.pct}%</b> on the first try. So close! Beat the <b>⚔️ Rematch</b> on your Results page (4 out of 5 right) to unlock.${st.rm ? ` Last try: ${st.rm.correct}/${st.rm.total}.` : ''}</p>` : '';
    const back = document.createElement('div'); back.className = 'modal-back';
    back.innerHTML = `<div class="modal lockmodal" role="dialog" aria-modal="true" aria-labelledby="lk-h" style="max-width:540px">
      <div class="lk-e">🔒</div><h2 id="lk-h">Learn first, then play!</h2>
      <p>The <b>${FQ.Rewards.names[screen]}</b> unlocks when you <b>earn it</b> in today’s session: finish the practice questions with <b>${FQ.Rewards.PASS}% or higher</b> on the first try (or beat the Rematch).</p>
      ${msg}
      <p class="lk-prog">${FQ.Rewards.otherWays}</p>
      <p class="selcount">You still earn coins, stars, and Critter Boxes the whole time. Spend them as soon as you unlock!</p>
      <div class="submitbar" style="justify-content:center"><button class="btn green" data-lk-go>${!L ? '🗺️ Go to Sessions' : st.needRematch ? '⚔️ Go to the Rematch' : 'Back to my session ▶'}</button><button class="btn white" data-close>OK</button></div></div>`;
    document.body.appendChild(back);
    back.addEventListener('click', e => { if (e.target === back || e.target.closest('[data-close]')) back.remove(); });
    back.querySelector('[data-lk-go]').onclick = () => { back.remove(); if (!L) return go('map');
      if (st.needRematch) { R.phase = 'results'; R.visited.add('results'); go('lesson'); setTimeout(() => { const p = document.querySelector('.rematch-panel'); if (p) p.scrollIntoView({ block: 'center' }); }, 80); return; }
      if (st.left) { const S = window.summarize(L); const i = FQ.firstTodo(L, S.r.items); if (i >= 0) { R.qi = i; R.phase = 'practice'; } }
      go('lesson'); };
    setTimeout(() => back.querySelector('[data-lk-go]').focus(), 30);
    return true;
  },
  // Teacher View control
  panelHTML() {
    const m = FQ.Rewards.mode(), opt = (k, n, d) => `<button class="rw-opt ${m === k ? 'on' : ''}" data-rw="${k}" aria-pressed="${m === k}"><b>${n}</b><small>${d}</small></button>`;
    const base = location.href.split('?')[0].split('#')[0];
    return `<div class="tv-card rw-card"><h4>⚙️ Rewards on this Chromebook</h4>
      <div class="rw-row">${opt('light', '🌗 Learn first (best for bellringers)', 'Coins, stars & boxes still count. Games, Shop, Critters & Me unlock after a session with 80%+ on the first try (or a 4/5 Rematch, a Skill Coach “Got it,” or 3 fixed review mistakes).')}${opt('full', '🌕 Full', 'Everything open all the time.')}${opt('off', '🌑 Off', 'Lessons only: no shop, critters, games, or coins on screen.')}</div>
      <p class="selcount">Set it for the whole class with a link, so students can’t switch it back: <code>${FQ.esc(base)}?rewards=light</code>${FQ.Rewards.forced ? ' · <b>This device was set by a link.</b>' : ''}</p></div>`;
  },
  bindPanel(root, rerender) {
    root.querySelectorAll('[data-rw]').forEach(b => b.onclick = () => { FQ.Rewards.set(b.dataset.rw); FQ.toast(`Rewards set to ${b.dataset.rw.toUpperCase()} on this device.`); rerender && rerender(); });
  }
};

/* ---------- save-code helpers ---------- */
FQ.codeCardHTML = () => {
  const code = FQ.Code.make(), saving = !!FQ.state.slot;
  return `<div class="panel full codecard ${saving ? '' : 'warn'}"><h3 class="rh">🔑 Your Save Code ${saving ? `<small>(you’re also saving to Slot ${FQ.state.slot})</small>` : '<small class="nosave">⚠️ You are NOT saving on this computer. Copy this code!</small>'}</h3>
    <p class="cc-how">This new code has <b>all</b> your progress so far, including today. Copy it and <b>replace your old code</b> (in a Google Doc, an email to yourself, or wherever your teacher says). Next time, use <b>Load a Code</b> on the home screen.</p>
    <div class="cc-row"><textarea class="codebox small" readonly aria-label="Your save code">${code}</textarea><button class="btn green" data-copycode>📋 Copy Code</button></div>
    <small class="selcount">${code.length} characters</small></div>`;
};
FQ.copyCode = async (code, ta) => {
  try { await navigator.clipboard.writeText(code); } catch (e) { if (ta) { ta.select(); document.execCommand('copy'); } }
  FQ._codeCopiedAt = Date.now(); if (FQ.run) FQ.run.codeShown = true;
  FQ.toast('📋 Code copied! Paste it somewhere safe and replace your old one.', 3500);
};
FQ.bindCodeCard = root => {
  const b = root.querySelector('[data-copycode]'); if (!b) return;
  const ta = root.querySelector('.codecard textarea');
  b.onclick = () => FQ.copyCode(ta.value, ta);
  ta.onclick = () => ta.select();
};
// shown when a student leaves a session without a save slot
FQ.leaveReminder = () => {
  const R = FQ.run; if (!R || R.codeShown || FQ.state.slot || !FQ.state.player || !(R.coins > 0)) return;
  R.codeShown = true;
  const code = FQ.Code.make();
  const back = document.createElement('div'); back.className = 'modal-back';
  back.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="lr-h" style="max-width:600px">
    <h2 id="lr-h" style="font-family:var(--head);font-weight:normal;color:#b45309;margin:0 0 6px">⚠️ You’re not saving!</h2>
    <p>Your progress disappears when this tab closes. Copy your code now and replace your old one.</p>
    <div class="cc-row"><textarea class="codebox small" readonly aria-label="Your save code">${code}</textarea><button class="btn green" data-copy2>📋 Copy Code</button></div>
    <div class="submitbar"><button class="btn purple" data-slot2>💾 Pick a save slot instead</button><button class="btn white" data-close>Keep going</button></div></div>`;
  document.body.appendChild(back);
  const ta = back.querySelector('textarea');
  back.querySelector('[data-copy2]').onclick = () => FQ.copyCode(code, ta);
  back.querySelector('[data-slot2]').onclick = () => { back.remove(); if (window.slotPicker) window.slotPicker(); };
  back.addEventListener('click', e => { if (e.target === back || e.target.closest('[data-close]')) back.remove(); });
};
window.addEventListener('beforeunload', e => {
  const S = FQ.state; if (!S || S.slot || !S.player || !(S.earned > 0)) return;
  if (FQ._codeCopiedAt && Date.now() - FQ._codeCopiedAt < 10 * 60 * 1000) return;
  e.preventDefault(); e.returnValue = '';
});

// Bonus Game step inside a session: locked until that session is earned (Light mode)
FQ.Rewards.gameLockHTML = L => {
  const st = FQ.Rewards.status(L);
  return `<div class="panel lockpanel"><div class="lk-e">🔒</div><h2>Bonus Game: earn it first!</h2>
    <p>Finish the practice questions with <b>${FQ.Rewards.PASS}%+</b> on the first try to unlock the Bonus Game${L.writeDay ? '' : ', the Arcade, and the Shop'}.</p>
    ${st.left ? `<p class="lk-prog"><b>${st.left}</b> practice question${st.left === 1 ? '' : 's'} left.</p><button class="btn green" data-lg="practice">🎯 Back to Practice ▶</button>`
      : st.needRematch ? `<p class="lk-prog">You got <b>${st.pct}%</b>. Beat the <b>⚔️ Rematch</b> (4 out of 5) to unlock it!</p><button class="btn red" data-lg="results">⚔️ Go to the Rematch</button>`
      : st.needWrite ? `<p class="lk-prog">Your paragraph was under 60 words.</p>` : ''}<p class="selcount">${FQ.Rewards.otherWays}</p></div>`;
};
FQ.Rewards.gameLocked = L => FQ.Rewards.mode() === 'light' && !FQ.Rewards.open() && !FQ.Rewards.status(L).ok;
