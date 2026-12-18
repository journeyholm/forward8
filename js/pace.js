/* Forward Quest — Pace & Effort
   • Notices rushing: very fast wrong guesses get a gentle "slow down" card, and a fast lucky retry pays less.
   • Keeps a small effort record for Teacher View (fast guesses, locks opened with no clue, junk writing, quick reads).
   • Expert Round: after an 80%+ session, 2 optional "Name the trap" questions built from questions the student
     already answered. The right answer is the trap the question writer gave that wrong choice, and the "why"
     shown is that choice's own explanation. */
window.FQ = window.FQ || {};

FQ.Pace = (() => {
  const FIRST = 5, RETRY = 3, NUDGE = 3;     // seconds that count as a guess; fast misses in a row before the nudge
  let fastMisses = 0;                         // this page visit only
  const esc = s => FQ.esc(s);

  // saved: a answers timed, f fast, n locks opened with no clue, j junk writing blocked, r quick reads
  function stat() { const S = FQ.state; if (!S.rush || typeof S.rush !== 'object') S.rush = { a: 0, f: 0, n: 0, j: 0, r: 0 }; return S.rush; }
  function bump(k) { stat()[k] = (stat()[k] || 0) + 1; }

  // one answer was checked. secs = time since the choices appeared (or since the last try). Returns { fast, nudge }
  function answer(secs, first, ok) {
    const fast = secs < (first ? FIRST : RETRY);
    const s = stat(); s.a++; if (fast) s.f++;
    if (first && !ok && fast) fastMisses++; else if (first) fastMisses = 0;
    const nudge = fastMisses >= NUDGE;
    if (nudge) fastMisses = 0;
    return { fast, nudge };
  }

  const nudgeHTML = () => `<div class="pc-slow"><span class="pc-ic">🐢</span><div><b>Slow down a little.</b> That was 3 quick guesses in a row. Read the question, find the proof in the text, and <i>then</i> pick. Careful answers earn way more coins.</div></div>`;

  /* ---------- Teacher View ---------- */
  function teacherHTML() {
    const s = stat(), pct = s.a ? Math.round(s.f / s.a * 100) : 0, rushed = s.a >= 10 && pct >= 30;
    return `<div class="tv-card"><h4>⚡ Effort Check</h4>
      <p>Fast guesses (under ${FIRST} seconds): <b>${s.f}</b> of ${s.a} answers${s.a ? ` (${pct}%)` : ''} · Evidence Locks opened with no clue: <b>${s.n}</b> · Junk writing blocked: <b>${s.j}</b> · Reading skipped in under 20 seconds: <b>${s.r}</b></p>
      ${rushed ? '<p class="pc-flag">⚠️ This looks rushed. Try asking the student to explain one answer out loud, with proof from the text.</p>' : s.a >= 10 ? '<p class="selcount">Pace looks thoughtful.</p>' : ''}</div>`;
  }

  /* ---------- Expert Round ---------- */
  function optsOf(it) { return it.options || (it.parts && it.parts[0] && it.parts[0].options) || null; }
  function pool(L, S) {
    const out = [];
    S.recs.filter(x => x.status === 'ok').forEach(x => {
      const it = L.items.find(i => i.id === x.id); if (!it || (it.type !== 'single' && it.type !== 'ebsr')) return;
      const opts = optsOf(it); if (!opts) return;
      opts.forEach((o, oi) => { if (!o.correct && o.trap && FQ.traps[o.trap] && o.why) out.push({ id: it.id, oi, t: FQ.stripHTML(o.t).slice(0, 60) }); });
    });
    return out;
  }
  // find the saved choice by its text (choices can move between versions), else by its number
  function oiOf(it, q) { const o = optsOf(it) || []; if (q.t) { const i = o.findIndex(x => FQ.stripHTML(x.t).slice(0, 60) === q.t); if (i >= 0) return i; } return q.oi; }
  function expertHTML(L, S) {
    if (!S.coreDone || S.pct < 80 || FQ.state.testMode) return '';
    const r = S.r;
    if (!r.expert) { const p = FQ.shuffle(pool(L, S)), pick = [], used = new Set(); p.forEach(q => { if (pick.length < 2 && !used.has(q.id)) { used.add(q.id); pick.push(q); } }); if (pick.length < 2) return ''; r.expert = { q: pick, a: [null, null] }; }
    const E = r.expert, keys = Object.keys(FQ.traps);
    const cards = E.q.map((q, k) => {
      const it = L.items.find(i => i.id === q.id); if (!it) return '';
      const oi = oiOf(it, q), o = optsOf(it)[oi], n = L.items.indexOf(it) + 1, a = E.a[k], done = a != null;
      if (!o || o.correct || !FQ.traps[o.trap]) return '';
      return `<div class="pc-xq ${done ? 'pc-done' : ''}" data-xk="${k}"><p class="pc-xs"><b>Question ${n}</b>${it.parts ? ', Part A' : ''}: choice <b>${String.fromCharCode(97 + oi)}</b> is wrong.</p>
        <blockquote class="pc-xc">${o.t}</blockquote><p class="pc-xs"><b>Which trap is it?</b></p>
        <div class="pc-xo">${keys.map(c => { const T = FQ.traps[c], cls = done ? (c === o.trap ? 'pc-right' : c === a ? 'pc-wrong' : '') : ''; return `<button class="pc-xb ${cls}" data-xt="${c}" ${done ? 'disabled' : ''} style="--c:${T.color}">${T.icon} ${esc(T.name)}</button>`; }).join('')}</div>
        ${done ? `<div class="fb ${a === o.trap ? 'good' : 'bad'}"><h4>${a === o.trap ? '🎉 Expert eye! +40 🪙' : `It’s ${FQ.traps[o.trap].icon} ${esc(FQ.traps[o.trap].name)}.`}</h4><div class="why">${o.why}</div></div>` : ''}</div>`;
    }).join('');
    return `<div class="panel full pc-expert"><h3 class="rh">🧠 Expert Round <small>optional · for 80%+ sessions</small></h3>
      <p class="selcount" style="margin:0 0 8px">You beat the questions. Now think like the test writer: every wrong choice is a trap on purpose. Name it!</p>
      <div class="pc-xgrid">${cards}</div></div>`;
  }
  function bindExpert(body, L, S) {
    const E = S.r.expert; if (!E) return;
    body.querySelectorAll('.pc-xq').forEach(card => card.querySelectorAll('[data-xt]').forEach(b => b.onclick = () => {
      const k = +card.dataset.xk; if (E.a[k] != null) return;
      const q = E.q[k], it = L.items.find(i => i.id === q.id), o = optsOf(it)[oiOf(it, q)]; if (!o || !o.trap) return;
      E.a[k] = b.dataset.xt; const ok = E.a[k] === o.trap;
      if (ok && window.award) window.award(40, b, '', 'expert');
      if (window.setStreak) window.setStreak(ok);
      if (FQ.state.slot) FQ.Slots.save();
      const panel = body.querySelector('.pc-expert'), tmp = document.createElement('div'); tmp.innerHTML = expertHTML(L, S);
      const fresh = tmp.firstElementChild; panel.replaceWith(fresh); bindExpert(body, L, S);
      const f = fresh.querySelector(`[data-xk="${k}"] .fb`); if (f) f.scrollIntoView({ block: 'nearest' });
      if (FQ.settings.autoSpeak && FQ.Speech) FQ.Speech.say((ok ? 'Expert eye! ' : `It's ${FQ.traps[o.trap].name}. `) + FQ.stripHTML(o.why));
    }));
  }

  // Study Vault: a writing model shows only after the student has submitted that short write
  const wroteIt = it => Object.values(FQ.state.results || {}).some(r => r && r.items && r.items[it.id] && ['ok', 'half', 'miss'].includes(r.items[it.id].status));

  return { FIRST, RETRY, wroteIt, stat, bump, answer, nudgeHTML, teacherHTML, expertHTML, bindExpert };
})();
