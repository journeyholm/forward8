/* Forward Quest — quick start for bellringers.
   - Teacher link: index.html?session=3&minutes=10&rewards=light
       session = session number (or id like L3) everyone should open today
       day = Daily Plan day 1–25 (js/weave.js); a day wins over session
       minutes = optional bellringer clock (counts down once the student starts the session)
   - "Continue as …" buttons on the home screen for students who already have a save slot here
   - Re-opening a session picks up at the first unanswered practice question */
window.FQ = window.FQ || {};

FQ.Class = (() => {
  const q = new URLSearchParams(location.search), out = { session: null, minutes: 0 };
  const s = q.get('session'); if (s) out.session = /^L\d+$/i.test(s) ? s.toUpperCase() : 'L' + parseInt(s, 10);
  const m = parseInt(q.get('minutes'), 10); if (m > 0 && m <= 60) out.minutes = m;
  const d = parseInt(q.get('day'), 10); out.day = d >= 1 && d <= 25 ? d : null;   // Daily Plan day (js/weave.js)
  return out;
})();
FQ.todayLesson = () => FQ.Class.session ? FQ.lessons.find(L => L.id === FQ.Class.session && L.ready) || null : null;

// one place every "I'm in!" path goes through (name+Play, slot pick, Continue, code load)
FQ.afterJoin = (target) => {
  const T = FQ.todayLesson();
  const TD = FQ.Class.day && FQ.days && FQ.Weave ? FQ.days.find(x => x.n === FQ.Class.day && FQ.Weave.playable(x)) : null;
  if (TD && (!target || target === 'map')) FQ.Weave.startDay(TD.n);
  else if (T && (!target || target === 'map')) { window.startLesson(T); FQ.toast(`📌 Today’s session: ${T.icon} ${T.title}`, 3000); }
  else go(target || 'map');
  if (FQ.welcome) FQ.welcome();
};

/* ---------- Continue buttons on the home screen ---------- */
FQ.continueHTML = () => {
  if (!FQ.Slots || !FQ.Slots.available()) return '';
  const mine = FQ.Slots.list().filter(s => !s.empty);
  if (!mine.length) return '';
  return `<div class="continue-row" aria-label="Continue a saved game"><span class="cr-lbl">Welcome back! Tap your name:</span>${mine.map(s => `<button class="cont" data-cont="${s.n}" title="Slot ${s.n} · saved ${FQ.esc(s.saved || '')}"><span class="ca">${s.avatar || '⭐'}</span><b>${FQ.esc(s.name || 'Player')}</b><small>★ ${s.stars || 0}</small></button>`).join('')}</div>`;
};
FQ.bindContinue = root => {
  root.querySelectorAll('[data-cont]').forEach(b => b.onclick = () => {
    if (!FQ.Slots.load(+b.dataset.cont)) { FQ.toast('That save could not be opened. Try Load a Code.'); return; }
    FQ.state.slotAsked = true; if (window.updateHUD) window.updateHUD(); FQ.applyShop && FQ.applyShop();
    FQ.toast(`Welcome back, ${FQ.state.player}! 🎉`); FQ.afterJoin('map');
  });
};

/* ---------- where to start inside a session ---------- */
FQ.resumePoint = L => {
  const r = FQ.state.results[L.id]; if (!r || !window.summarize) return null;
  const S = window.summarize(L);
  if (!S.recs.length) return null;                       // nothing answered yet: normal start
  if (S.coreDone) return { phase: 'results', qi: 0 };
  const i = L.items.findIndex(it => !it.bonus && !(r.items[it.id] && r.items[it.id].status !== 'retry'));
  return { phase: 'practice', qi: Math.max(0, i) };
};

/* ---------- bellringer clock ---------- */
FQ.Clock = {
  end: 0, timer: null, warned: false, done: false,
  start() {
    if (!FQ.Class.minutes || FQ.Clock.end) return;
    FQ.Clock.end = Date.now() + FQ.Class.minutes * 60000; document.body.classList.add('has-clock');
    let chip = document.getElementById('bell-clock');
    if (!chip) { chip = document.createElement('div'); chip.id = 'bell-clock'; chip.className = 'chip bell-clock'; chip.title = 'Bellringer time left'; chip.setAttribute('role', 'timer'); const hud = document.querySelector('.hud'); hud && hud.insertBefore(chip, hud.firstChild); }
    FQ.Clock.tick(); FQ.Clock.timer = setInterval(FQ.Clock.tick, 1000);
  },
  tick() {
    const chip = document.getElementById('bell-clock'); if (!chip) return;
    const left = Math.max(0, Math.round((FQ.Clock.end - Date.now()) / 1000));
    chip.textContent = `⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    chip.classList.toggle('low', left <= 120); chip.classList.toggle('out', left === 0);
    if (left <= 120 && !FQ.Clock.warned && left > 0) { FQ.Clock.warned = true; FQ.toast('⏱ 2 minutes left! Finish the question you’re on.', 4000); }
    if (left === 0 && !FQ.Clock.done) { FQ.Clock.done = true; clearInterval(FQ.Clock.timer); FQ.Clock.timesUp(); }
  },
  timesUp() {
    const back = document.createElement('div'); back.className = 'modal-back';
    const saving = FQ.state.slot;
    back.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="tu-h" style="max-width:560px;text-align:center">
      <div style="font-size:50px">⏰</div><h2 id="tu-h" style="font-family:var(--head);font-weight:normal;color:var(--bg1);margin:0 0 6px">Time’s up!</h2>
      <p>Great work today. ${saving ? `Your progress is saved in <b>Slot ${saving}</b>.` : '<b>Copy your save code</b> so you don’t lose today’s progress.'} Next time, you’ll pick up right where you stopped.</p>
      ${saving ? '' : `<div class="cc-row"><textarea class="codebox small" readonly aria-label="Your save code">${FQ.Code.make()}</textarea><button class="btn green" data-copy3>📋 Copy Code</button></div>`}
      <div class="submitbar" style="justify-content:center"><button class="btn white" data-close>Keep working</button></div></div>`;
    document.body.appendChild(back);
    const c = back.querySelector('[data-copy3]'); if (c) c.onclick = () => FQ.copyCode(back.querySelector('textarea').value, back.querySelector('textarea'));
    back.addEventListener('click', e => { if (e.target === back || e.target.closest('[data-close]')) back.remove(); });
  }
};

/* ---------- Teacher View: class link builder ---------- */
FQ.linkBuilderHTML = () => {
  const base = location.href.split('?')[0].split('#')[0];
  const opts = FQ.lessons.filter(L => L.ready).map(L => `<option value="${L.num}" ${FQ.Class.session === L.id ? 'selected' : ''}>${L.writeDay ? 'Writing Day' : 'Session'} ${L.num}: ${FQ.esc(L.title)}</option>`).join('');
  return `<div class="tv-card lb-card"><h4>🔗 Today’s Class Link <small>(put it on the board or in Classroom)</small></h4>
    <div class="lb-row">
      ${FQ.days ? `<label>Day <select data-lb="day"><option value="">—</option>${FQ.days.filter(d => FQ.Weave.playable(d)).map(d => `<option value="${d.n}" ${FQ.Class.day === d.n ? 'selected' : ''}>Day ${d.n}: ${FQ.esc(FQ.lessons.find(L => L.id === d.L).title)}${FQ.Weave.dayPart(d) ? ` (${FQ.esc(FQ.Weave.dayPart(d))})` : ''}</option>`).join('')}</select></label>` : ''}
      <label>or Session <select data-lb="session"><option value="">Students choose</option>${opts}</select></label>
      <label>Timer <select data-lb="minutes"><option value="">No timer</option>${[5, 8, 10, 12, 15].map(m => `<option value="${m}" ${FQ.Class.minutes === m ? 'selected' : ''}>${m} min</option>`).join('')}</select></label>
      <label>Rewards <select data-lb="rewards">${[['light', 'Learn first'], ['full', 'Full'], ['off', 'Off']].map(([k, n]) => `<option value="${k}" ${FQ.Rewards && FQ.Rewards.mode() === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    </div>
    <div class="cc-row"><input class="lb-out" readonly aria-label="Class link" data-base="${FQ.esc(base)}"><button class="btn small green" data-lbcopy>📋 Copy Link</button></div>
    <p class="selcount">Students open the link, tap their name (or type it), and land right in that day or session. The timer starts when they begin. Pick a <b>Day</b> for the 10-minute Daily Plan, or a <b>Session</b> for the full lesson.</p></div>`;
};
FQ.bindLinkBuilder = root => {
  const out = root.querySelector('.lb-out'); if (!out) return;
  const build = () => {
    const p = new URLSearchParams();
    const dsel = root.querySelector('[data-lb="day"]'), ssel = root.querySelector('[data-lb="session"]');
    if (dsel && dsel.value && ssel) ssel.value = '';   // a day already names its session
    root.querySelectorAll('[data-lb]').forEach(s => { if (s.value) p.set(s.dataset.lb, s.value); });
    out.value = out.dataset.base + (p.toString() ? '?' + p.toString() : '');
  };
  root.querySelectorAll('[data-lb]').forEach(s => s.onchange = build); build();
  root.querySelector('[data-lbcopy]').onclick = async () => { try { await navigator.clipboard.writeText(out.value); } catch (e) { out.select(); document.execCommand('copy'); } FQ.toast('🔗 Class link copied!'); };
};
