/* Forward Quest — Skill Coach: find a weak spot → teach one small thing → fade the help → new questions → check again later.
   Words, lessons, and questions are in js/data/coach.js. Never locked by the Rewards setting.
   Saved in FQ.state.coach = { s: { skillId: rec }, c: [sure+right, sure+wrong, not sure+right, not sure+wrong], k: start check done,
     sp: { sampleSet: best }, tr: trap rounds, tp: { trap: count } }
   rec = { t: status (0 new, 1 needs practice, 2 looks good, 3 learning, 4 got it, 5 it stuck), p: step (0 lesson, 1 big hint, 2 small hint, 3 on your own),
           o: right on your own, m: missed on your own, s: seen questions (bits), l: last question, d: warm-up number when the later check is due } */
window.FQ = window.FQ || {};

FQ.Coach = (() => {
  const K = () => FQ.coachSkills, esc = s => FQ.esc(s), strip = s => FQ.stripHTML(String(s || ''));
  const NEED = 3, MISSES = 2, LATER = 3;
  const data = () => FQ.ensureState().coach;
  const rec = id => { const s = data().s; return s[id] || (s[id] = { t: 0, p: 0, o: 0, m: 0, s: 0, l: -1, d: 0 }); };
  const peekRec = (id, st) => (((st || FQ.state).coach || {}).s || {})[id] || { t: 0, p: 0, o: 0, m: 0, s: 0, l: -1, d: 0 };
  const save = () => { if (FQ.state.slot) FQ.Slots.save(); };
  const pay = (n, anchor) => { const R = FQ.run; FQ.run = null; window.award(n, anchor, '', 'coach'); FQ.run = R; };   // coach coins are not part of the open session's total
  const order = Object.keys(FQ.coachSkills);
  const isDue = id => { const r = peekRec(id); return r.t === 4 && r.d <= (FQ.state.warmups || 0); };

  /* ---------- questions ---------- */
  function pool(id) {
    const S = K()[id], out = S.q.map((x, i) => ({ i, x, isNew: true }));
    (S.gym || []).forEach(k => FQ.gymSkills[k].q.forEach(x => out.push({ i: out.length, x, gk: k })));
    return out.filter(o => !o.x.off);
  }
  const reserveOf = id => { const n = pool(id).filter(o => o.isNew); return n.length > 1 ? n[n.length - 1].i : -1; };   // kept unseen for the later check
  function gymSeen() { const out = {}; Object.keys(FQ.state.results || {}).forEach(l => (FQ.state.results[l].gym || []).forEach(g => { if (g.q) out[strip(g.q)] = 1; })); return out; }
  function pick(id, stage) {
    const r = peekRec(id), all = pool(id), res = reserveOf(id), seen = i => !!(r.s & (1 << i)), any = a => a[Math.random() * a.length | 0];
    if (stage === 'later') { const u = all.filter(o => !seen(o.i)); return u.find(o => o.i === res) || any(u.length ? u : all.filter(o => o.i !== r.l)); }
    let open = all.filter(o => o.i !== res && o.i !== r.l);
    let u = open.filter(o => !seen(o.i));
    if (!u.length) { if (stage !== 'check') { const w = rec(id); w.s = res >= 0 ? w.s & (1 << res) : 0; } u = open; }
    if (stage === 'check') { const first = u.find(o => o.isNew && !o.x.h); return first || any(u); }
    if (stage === 'hint') { const h = u.find(o => o.x.h); if (h) return h; }
    else { const noH = u.filter(o => !o.x.h); if (noH.length) u = noH; }
    const fresh = u.find(o => o.isNew); if (fresh) return fresh;
    const gs = gymSeen(), g2 = u.filter(o => !gs[strip(o.x.q)]);
    return any(g2.length ? g2 : u);
  }
  function build(id, stage) {
    const o = pick(id, stage), x = o.x, S = K()[id], tr = x.tr || '';
    let ord = x.a.map((t, j) => ({ t, ok: j === x.c || (x.c == null && j === 0), tr: j > 0 && FQ.traps[tr[j - 1]] ? tr[j - 1] : '' }));
    ord = x.fix ? ord.sort((a, b) => a.t < b.t ? -1 : 1) : FQ.shuffle(ord);
    const t = x.t ? `<blockquote class="co-text">${esc(x.t).replace(/\n/g, '<br>')}</blockquote> ` : '';
    return { id, stage, i: o.i, html: t + (o.gk ? x.q : esc(x.q)), why: x.why, order: ord,
      hint: stage === 'hint' ? (x.h || (o.gk ? FQ.gymSkills[o.gk].tip : S.steps[0])) : stage === 'tip' ? S.cue : '', sel: null, ans: null, sure: null };
  }

  /* ---------- what the answer changes ---------- */
  function apply(Q, j, sure) {
    const r = rec(Q.id), D = data(), ok = Q.order[j].ok, S = K()[Q.id];
    Q.ans = j; Q.sure = sure; r.s |= 1 << Q.i; r.l = Q.i;
    if (sure != null) D.c[(sure ? 0 : 2) + (ok ? 0 : 1)]++;
    if (!ok && Q.order[j].tr) D.tp[Q.order[j].tr] = (D.tp[Q.order[j].tr] || 0) + 1;
    let ev = '';
    if (Q.stage === 'check') { if (r.t < 3) r.t = ok ? 2 : 1; }
    else if (Q.stage === 'hint') { if (r.t < 4) { r.t = 3; r.p = 2; } }
    else if (Q.stage === 'tip') { if (r.t === 3 && r.p === 2) r.p = 3; }
    else if (Q.stage === 'own') {
      if (r.t < 4) {
        r.t = 3; r.p = 3;
        if (ok) { r.o++; if (r.o >= NEED) { r.t = 4; r.o = NEED; r.m = 0; r.d = FQ.state.warmups + LATER; ev = 'got'; } }
        else { r.m++; if (r.m >= MISSES) { r.o = 0; r.m = 0; r.p = 0; ev = 'again'; } }
      }
    } else if (Q.stage === 'later') { if (ok) { r.t = 5; ev = 'stuck'; } else { r.t = 3; r.p = 0; r.o = 0; r.m = 0; ev = 'back'; } }
    Q.ev = ev; FQ.say((ok ? 'Correct. ' : 'Not quite. ') + Q.why);
    window.setStreak(ok);
    const n = (ok ? (Q.stage === 'own' || Q.stage === 'later' ? (Q.done ? 0 : 30) : 20) : 0) + (ev === 'got' || ev === 'stuck' ? 60 : 0);
    if (ev === 'got') FQ.toast(`✅ Got it: ${S.name}!${n ? ' +60 🪙' : ''}`);
    if ((ev === 'got' || ev === 'stuck') && FQ.Rewards) FQ.Rewards.unlock('🔓 You learned a skill, so you earned it! The games and Shop are open for the rest of class.');
    if (ev === 'stuck') FQ.toast(`💎 It stuck: ${S.name}! +60 🪙`);
    return n;
  }

  /* ---------- evidence from the rest of the game ---------- */
  const gymOf = {}; order.forEach(id => (FQ.coachSkills[id].gym || []).forEach(k => { gymOf[k] = id; }));
  const skillFor = x => { if (x.writing || /Short Write|Mystery Prompt/.test(x.skill || '')) return ''; return FQ.coachMap.skill[x.skill] || FQ.coachMap.std[x.standard] || ''; };
  function evidence(st) {
    const out = {}; order.forEach(id => { out[id] = { n: 0, ok: 0 }; });
    const add = (id, ok) => { if (out[id]) { out[id].n++; if (ok) out[id].ok++; } };
    Object.keys((st || FQ.state).results || {}).forEach(l => { const r = (st || FQ.state).results[l];
      Object.keys(r.items || {}).forEach(k => { const x = r.items[k]; if (x && x.status !== 'retry') add(skillFor(x), x.status === 'ok'); });
      (r.gym || []).forEach(g => add(gymOf[g.k], g.ok)); });
    return out;
  }
  // how much a skill needs work: 0 = no sign of trouble
  function need(id, ev, st) {
    const r = peekRec(id, st), e = ev[id]; if (r.t >= 4) return 0;
    const miss = e.n - e.ok, p = e.n ? e.ok / e.n : 1;
    return (miss && p < .8 ? (1 - p) * Math.min(e.n, 5) : 0) + (r.t === 1 ? 1.5 : 0);
  }
  function weakList(st) { const ev = evidence(st); return order.map(id => ({ id, v: need(id, ev, st), e: ev[id] })).filter(x => x.v > 0).sort((a, b) => b.v - a.v); }
  function next() {
    const due = order.find(isDue); if (due) return { kind: 'later', id: due, why: 'You got this a while ago. One quick question shows if it stuck.' };
    const on = order.filter(id => peekRec(id).t === 3); const weak = weakList();
    if (on.length) { const id = on.sort((a, b) => peekRec(b).o - peekRec(a).o || peekRec(b).p - peekRec(a).p)[0]; return { kind: 'go', id, why: 'You already started this one. Finish it!' }; }
    if (weak.length) { const w = weak[0], miss = w.e.n - w.e.ok; return { kind: 'weak', id: w.id, why: miss ? `You missed ${miss} of ${w.e.n} on the first try.` : 'You missed this one in Find My Skills.' }; }
    if (!data().k) return { kind: 'check', why: 'Answer 12 quick questions. The Coach finds what to work on first.' };
    const fresh = order.find(id => peekRec(id).t === 0) || order.find(id => peekRec(id).t === 2);
    if (fresh) return { kind: 'new', id: fresh, why: peekRec(fresh).t ? 'You did well on this in Find My Skills. Prove you’ve got it!' : 'You haven’t tried this one with the Coach yet.' };
    return { kind: 'done', why: 'You’ve got every skill. Wow! Keep them sharp with the tools below.' };
  }

  /* ---------- pieces ---------- */
  const STAT = { 0: ['Not started', ''], 1: ['Needs practice', 'co-s1'], 2: ['Looks good', 'co-s2'], 3: ['Learning', 'co-s3'], 4: ['✅ Got it', 'co-s4'], 5: ['💎 It stuck', 'co-s5'] };
  const stars = r => `<span class="co-dots" aria-label="${r.t >= 4 ? NEED : r.o} of ${NEED} right on your own">${[0, 1, 2].map(i => `<i class="${r.t >= 4 || i < r.o ? 'on' : ''}"></i>`).join('')}</span>`;
  function status(id, weakIds) {
    const r = peekRec(id); if (isDue(id)) return ['🔁 Check again', 'co-s6'];
    if (r.t === 0 && weakIds.includes(id)) return STAT[1];
    return STAT[r.t];
  }
  function card(Q, opt) {   // one question card; opt = { tag, count, own, hintLabel, nextLabel, extra }
    const a = Q.ans, done = a != null, S = K()[Q.id], right = done && Q.order[a].ok;
    const trap = done && !right && Q.order[a].tr ? FQ.traps[Q.order[a].tr] : null;
    const mood = !done ? '' : right ? (Q.sure === false ? '🌱 Right! You knew more than you thought.' : '💪 Yes!') : Q.sure ? '🧐 You felt sure, so this one is worth a second look.' : '🧠 Not yet. Here’s why:';
    return `<div class="gymcard co-card ${Q.sel != null || done ? 'co-still' : ''}"><div class="gym-top"><span class="gym-skill">${opt.tag}</span>${opt.count ? `<span class="gym-count">${opt.count}</span>` : ''}</div>
      <div class="gym-q rd">${Q.html} <button class="say-btn" data-say aria-label="Read the question and answers aloud">🔊</button></div>
      ${Q.hint && !done ? `<div class="co-hint"><b>${opt.hintLabel}</b> ${esc(Q.hint)}</div>` : ''}
      <div class="gym-opts">${Q.order.map((o, j) => `<button class="gym-o ${done ? (o.ok ? 'right' : j === a ? 'wrong' : '') : j === Q.sel ? 'co-sel' : ''}" data-o="${j}" ${opt.own && !done ? `aria-pressed="${j === Q.sel}"` : ''} ${done ? 'disabled' : ''}>${esc(o.t)}</button>`).join('')}</div>
      ${opt.own && !done ? `<div class="co-sure"><span>${Q.sel == null ? '1. Pick an answer. &nbsp;2. Say how sure you are.' : 'How sure are you? (This checks your answer.)'}</span><button class="btn green" data-sure="1" ${Q.sel == null ? 'disabled' : ''}>😎 I’m sure</button><button class="btn purple" data-sure="0" ${Q.sel == null ? 'disabled' : ''}>🤔 Not sure</button></div>` : ''}
      ${done ? `<div class="gym-why"><b>${mood}</b> ${esc(Q.why)}${trap ? `<div class="gym-tip">${trap.icon} <b>Your answer was a ${trap.short} trap.</b> ${esc(trap.beat)}</div>` : ''}${!right ? `<div class="gym-tip">💭 <b>Ask yourself:</b> ${esc(S.cue)}</div>` : ''}</div>
        ${opt.extra || ''}<div class="submitbar"><button class="btn green" data-next>${opt.nextLabel}</button></div>` : ''}</div>`;
  }
  function bindCard(root, Q, opt, rerender, onNext) {
    const say = root.querySelector('[data-say]'); if (say) say.onclick = () => FQ.Speech.say(strip(Q.html) + '. ' + Q.order.map((o, j) => `${j + 1}: ${o.t}`).join('. '));
    root.querySelectorAll('.co-card [data-o]').forEach(b => b.onclick = () => {
      const j = +b.dataset.o;
      if (opt.own) { Q.sel = j; rerender(); const again = root.querySelector(`[data-o="${j}"]`); if (again) again.focus(); return; }
      const n = apply(Q, j, null); if (n) pay(n, b); save(); rerender(true);
    });
    root.querySelectorAll('[data-sure]').forEach(b => b.onclick = () => { const n = apply(Q, Q.sel, b.dataset.sure === '1'); if (n) pay(n, b); save(); rerender(true); });
    const nx = root.querySelector('[data-next]'); if (nx) nx.onclick = onNext;
  }

  /* ---------- screens ---------- */
  let V = { v: 'home' };
  const main = () => document.getElementById('main');
  const show = v => { V = v; render(); main().scrollTop = 0; };
  const backBar = label => `<div class="co-back"><button class="btn white small" data-home>◀ ${label || 'Skill Coach'}</button>${V.from === 'results' && FQ.run ? '<button class="btn white small" data-results>◀ My Results</button>' : ''}</div>`;
  function bindBack() {
    main().querySelectorAll('[data-home]').forEach(b => b.onclick = () => show({ v: 'home', from: V.from }));
    main().querySelectorAll('[data-results]').forEach(b => b.onclick = () => window.go('lesson'));
  }
  const focusNext = done => { if (!done) return; const b = main().querySelector('[data-next]'); if (b) { b.focus({ preventScroll: true }); const w = main().querySelector('.gym-why'); if (w && w.scrollIntoView) w.scrollIntoView({ block: 'nearest' }); } };
  function render(done) {
    ({ home, check, skill, later, trap, score })[V.v]();
    bindBack(); focusNext(done === true);
  }

  function home() {
    const N = next(), weakIds = weakList().map(w => w.id), D = data(), got = order.filter(id => peekRec(id).t >= 4).length, S = N.id && K()[N.id];
    const btn = { later: '🔁 Check It Now', go: '▶ Keep Going', weak: '▶ Start', check: '▶ Find My Skills', new: '▶ Start' }[N.kind];
    main().innerHTML = `<div class="page co-page">
      ${V.from === 'results' && FQ.run ? '<div class="co-back"><button class="btn white small" data-results>◀ My Results</button></div>' : ''}
      <h1 class="page-title">🎓 Skill Coach</h1>
      <p class="page-sub">Pick one skill. Learn one small thing. Then prove you’ve got it.</p>
      <div class="co-hero"><div class="co-e" aria-hidden="true">${S ? S.icon : N.kind === 'check' ? '🧭' : '🏆'}</div>
        <div class="co-hb"><small>👉 DO THIS NEXT</small><h2>${S ? esc(S.name) : N.kind === 'check' ? 'Find My Skills' : 'All done!'}</h2><p>${esc(N.why)}</p></div>
        ${btn ? `<button class="btn yellow big" data-do>${btn}</button>` : ''}</div>
      <ol class="co-how"><li><b>1. Learn</b> one small thing.</li><li><b>2. Try it</b> with a hint.</li><li><b>3. On your own:</b> get 3 right.</li><li><b>4. Later:</b> a new question checks if it stuck.</li></ol>
      <div class="co-tools">
        <button class="co-tool" data-tool="check"><span>🧭</span><b>Find My Skills</b><small>${D.k ? 'Take it again any time.' : '12 quick questions. About 6 minutes.'}</small></button>
        <button class="co-tool" data-tool="trap"><span>🪤</span><b>Beat My Trap</b><small>${topTrap() ? `Your top trap: ${FQ.traps[topTrap()].icon} ${FQ.traps[topTrap()].short}` : 'Practice spotting the 4 wrong-answer traps.'}</small></button>
        <button class="co-tool" data-tool="score"><span>📝</span><b>Score the Paragraph</b><small>Be the grader. Is it a 1, 2, or 3?</small></button>
      </div>
      <h2 class="shop-cat">My Skills <small>${got} of ${order.length} skills: ✅ Got it</small></h2>
      ${FQ.coachGroups.map(([g, n]) => `<section class="co-group"><h3>${n}</h3><div class="co-grid">${order.filter(id => K()[id].g === g).map(id => { const [t, c] = status(id, weakIds), r = peekRec(id); return `<button class="co-skill ${c}" data-skill="${id}"><span class="co-ic">${K()[id].icon}</span><span class="co-n"><b>${esc(K()[id].name)}</b><span class="co-st ${c}">${t}</span>${r.t >= 3 ? stars(r) : ''}</span></button>`; }).join('')}</div></section>`).join('')}
      <p class="co-note">The Coach uses your answers from every session, so this list changes as you play.</p></div>`;
    const go1 = () => N.kind === 'check' ? startCheck() : open(N.id);
    const d = main().querySelector('[data-do]'); if (d) d.onclick = go1;
    main().querySelectorAll('[data-skill]').forEach(b => b.onclick = () => open(b.dataset.skill));
    main().querySelector('[data-tool="check"]').onclick = startCheck;
    main().querySelector('[data-tool="trap"]').onclick = startTrap;
    main().querySelector('[data-tool="score"]').onclick = () => show({ v: 'score', from: V.from });
  }

  /* --- Find My Skills --- */
  function startCheck() { const ids = FQ.coachCheck.slice(); show({ v: 'check', from: V.from, i: 0, ids, res: [], Q: build(ids[0], 'check') }); }
  function check() {
    if (V.i >= V.ids.length) {
      data().k = 1; save();
      const good = V.res.filter(x => x.ok), bad = V.res.filter(x => !x.ok), first = bad.length ? weakList().map(w => w.id).find(id => bad.some(b => b.id === id)) || bad[0].id : '';
      const li = a => a.map(x => `<li>${K()[x.id].icon} ${esc(K()[x.id].name)}</li>`).join('');
      main().innerHTML = `<div class="page co-page co-narrow">${backBar()}<div class="gymcard"><h2 class="co-h">🧭 Here’s what the Coach found</h2>
        <p>You got <b>${good.length} of ${V.res.length}</b>. This is not a grade. It just shows where to start.</p>
        <div class="co-two"><div class="co-found ok"><b>✅ Looks good</b>${good.length ? `<ul>${li(good)}</ul>` : '<p>You’re just getting started. That’s what practice is for.</p>'}</div>
        <div class="co-found no"><b>🎯 Practice these</b>${bad.length ? `<ul>${li(bad)}</ul>` : '<p>Nothing here. Great work!</p>'}</div></div>
        <div class="submitbar">${first ? `<button class="btn green" data-first>▶ Start with ${esc(K()[first].name)}</button>` : ''}<button class="btn white" data-home>See All My Skills</button></div></div></div>`;
      const f = main().querySelector('[data-first]'); if (f) f.onclick = () => open(first);
      return;
    }
    const last = V.i + 1 === V.ids.length, opt = { tag: '🧭 Find My Skills', count: `${V.i + 1} / ${V.ids.length}`, own: true, nextLabel: last ? 'See What I Found ▶' : 'Next Question ▶' };
    main().innerHTML = `<div class="page co-page co-narrow">${backBar()}<div class="co-bar"><i style="width:${V.i / V.ids.length * 100}%"></i></div>${card(V.Q, opt)}<p class="co-note">Not sure? That’s fine. Pick your best answer and tap 🤔 Not sure.</p></div>`;
    bindCard(main(), V.Q, opt, render, () => { V.res.push({ id: V.Q.id, ok: V.Q.order[V.Q.ans].ok }); V.i++; if (V.i < V.ids.length) V.Q = build(V.ids[V.i], 'check'); render(); main().scrollTop = 0; });
  }

  /* --- one skill --- */
  function open(id) {
    if (isDue(id)) return show({ v: 'later', from: V.from, id, Q: build(id, 'later') });
    const r = peekRec(id);
    show(r.t === 3 && r.p > 0 ? ownView(id) : { v: 'skill', from: V.from, id, page: r.t >= 4 ? 'done' : 'learn', think: 0 });
  }
  const ownView = id => { const r = rec(id), stage = r.p <= 1 ? 'hint' : r.p === 2 ? 'tip' : 'own'; return { v: 'skill', from: V.from, id, page: 'q', Q: build(id, stage) }; };
  const rail = (id, at) => `<ol class="co-rail">${[['📘', 'Learn'], ['💡', 'With help'], ['🎯', 'On your own'], ['🔁', 'Later']].map(([e, t], i) => `<li class="${i === at ? 'on' : i < at ? 'done' : ''}" ${i === at ? 'aria-current="step"' : ''}><span>${e}</span>${t}</li>`).join('')}</ol>`;
  function skill() {
    const id = V.id, S = K()[id], r = peekRec(id), head = `<h1 class="page-title co-title">${S.icon} ${esc(S.name)}</h1>`;
    if (V.page === 'q') {
      const Q = V.Q, own = Q.stage === 'own', won = Q.ans != null && Q.ev === 'got', again = Q.ev === 'again', right = Q.ans != null && Q.order[Q.ans].ok;
      const opt = { own, tag: Q.more ? '🎯 Extra practice' : { hint: '💡 Try it with a hint', tip: '💡 Try it with a smaller hint', own: '🎯 On your own' }[Q.stage], count: own && !Q.more ? `${Math.min(r.o, NEED)} of ${NEED} right` : '', hintLabel: Q.stage === 'hint' ? '💡 Hint:' : '💭 Ask yourself:',
        extra: won ? `<div class="co-win">✅ <b>Got it!</b> You got 3 right with no hints. In a few days, a new question in your Warm-Up will check if it stuck.</div>` : again ? '<div class="co-again">🔁 Two misses. That’s a sign to look at the lesson one more time. Then you’ll get new tries.</div>' : '',
        nextLabel: won ? 'See My Skills ▶' : again ? '📘 Back to the Lesson' : Q.stage === 'hint' ? 'Next: a Smaller Hint ▶' : Q.stage === 'tip' ? 'Next: On Your Own ▶' : right || Q.more ? 'Next Question ▶' : 'Try Another ▶' };
      main().innerHTML = `<div class="page co-page co-narrow">${backBar()}${head}${rail(id, own ? 2 : 1)}${card(Q, opt)}${own && !Q.more && Q.ans == null ? `<p class="co-note">Get 3 right to finish. Need a reminder? <button class="co-link" data-lesson>📘 Look at the lesson again</button></p>` : ''}</div>`;
      bindCard(main(), Q, opt, render, () => { if (won) return show({ v: 'home', from: V.from }); if (again) return show({ v: 'skill', from: V.from, id, page: 'learn', think: 0 }); if (Q.more) { const q = build(id, 'own'); q.more = q.done = true; return show({ v: 'skill', from: V.from, id, page: 'q', Q: q }); } show(ownView(id)); });
      const l = main().querySelector('[data-lesson]'); if (l) l.onclick = () => show({ v: 'skill', from: V.from, id, page: 'learn', think: 3, peek: true });
      return;
    }
    if (V.page === 'done') {
      main().innerHTML = `<div class="page co-page co-narrow">${backBar()}${head}${rail(id, r.t === 5 ? 4 : 3)}<div class="gymcard"><h2 class="co-h">${r.t === 5 ? '💎 It stuck!' : '✅ You’ve got this one!'}</h2>
        <p>${r.t === 5 ? 'You got it, and you still had it later. That’s real learning.' : 'A new question will show up in a Warm-Up soon to check if it stuck.'}</p>
        <div class="submitbar"><button class="btn green" data-more>🎯 Extra Practice</button><button class="btn white" data-lesson>📘 See the Lesson</button></div></div></div>`;
      main().querySelector('[data-more]').onclick = () => { const q = build(id, 'own'); q.more = q.done = true; show({ v: 'skill', from: V.from, id, page: 'q', Q: q }); };
      main().querySelector('[data-lesson]').onclick = () => show({ v: 'skill', from: V.from, id, page: 'learn', think: 3, peek: true });
      return;
    }
    // the lesson: one idea, three steps, one worked example (the student tries it before seeing the thinking)
    const X = S.ex, t = V.think;
    main().innerHTML = `<div class="page co-page co-narrow">${backBar()}${head}${rail(id, 0)}
      <div class="gymcard co-lesson rd ${t ? 'co-still' : ''}"><div class="co-idea"><span class="co-ic">${S.icon}</span><p>${esc(S.idea)} <button class="say-btn" data-say aria-label="Read the lesson aloud">🔊</button></p></div>
        <h3>Do this</h3><ol class="co-steps">${S.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
        <div class="co-cue">💭 <b>Ask yourself:</b> ${esc(S.cue)}</div>
        <h3>Watch how it works</h3>
        <div class="co-ex"><blockquote class="co-text">${esc(X.t)}</blockquote><p><b>${esc(X.q)}</b></p>
          ${t >= 1 ? `<p class="co-think">🧠 <b>Think:</b> ${esc(X.think)}</p>` : ''}${t >= 2 ? `<p class="co-ans">✅ <b>Answer:</b> ${esc(X.ans)}</p>` : ''}
          ${t < 2 ? `<button class="btn purple small" data-think>${t ? 'Show the answer ▶' : 'Think about it, then tap to see how ▶'}</button>` : ''}</div>
        <div class="submitbar">${r.t === 2 && r.p === 0 && !V.peek ? '<button class="btn white co-prove" data-prove>⏩ I know this: Prove it (3 on my own)</button>' : ''}<button class="btn green" data-try ${t < 2 ? 'disabled' : ''}>${V.peek ? '▶ Back to the Questions' : r.p === 0 && r.s && r.t === 3 ? '▶ Try New Questions' : '▶ Try One with a Hint'}</button></div></div></div>`;
    main().querySelector('[data-say]').onclick = () => FQ.Speech.say([S.idea, 'Do this.', ...S.steps, 'Ask yourself:', S.cue].join(' '));
    const th = main().querySelector('[data-think]'); if (th) th.onclick = () => { V.think++; render(); const n = main().querySelector('[data-think]') || main().querySelector('[data-try]'); if (n) n.focus({ preventScroll: true }); if (V.think >= 2) main().querySelector('[data-try]').scrollIntoView({ block: 'nearest' }); };
    { const pv = main().querySelector('[data-prove]'); if (pv) pv.onclick = () => { const w = rec(id); w.t = 3; w.p = 3; save(); show(ownView(id)); }; }
    main().querySelector('[data-try]').onclick = () => {
      const w = rec(id); if (w.t >= 4) return show({ v: 'skill', from: V.from, id, page: 'done' });
      const second = w.t === 3 && w.p === 0 && w.s; w.t = 3; if (w.p === 0) w.p = second ? 2 : 1; save(); show(ownView(id));
    };
  }
  function later() {
    const id = V.id, S = K()[id], Q = V.Q, opt = { own: true, tag: '🔁 Did it stick?', nextLabel: Q.ans != null && !Q.order[Q.ans].ok ? '📘 Quick Look at the Lesson' : 'See My Skills ▶',
      extra: Q.ev === 'stuck' ? '<div class="co-win">💎 <b>It stuck!</b> You learned it, and you still have it.</div>' : Q.ev === 'back' ? '<div class="co-again">It slipped a little. That happens to everyone. A quick refresher brings it back.</div>' : '' };
    main().innerHTML = `<div class="page co-page co-narrow">${backBar()}<h1 class="page-title co-title">${S.icon} ${esc(S.name)}</h1>${rail(id, 3)}${card(Q, opt)}</div>`;
    bindCard(main(), Q, opt, render, () => Q.ev === 'back' ? show({ v: 'skill', from: V.from, id, page: 'learn', think: 0 }) : show({ v: 'home', from: V.from }));
  }

  /* --- Beat My Trap --- */
  function trapCounts(st) { const S = st || FQ.state, c = {}; Object.keys(S.results || {}).forEach(l => Object.keys(S.results[l].items || {}).forEach(k => (S.results[l].items[k].traps || []).forEach(t => { if (FQ.traps[t]) c[t] = (c[t] || 0) + 1; }))); Object.entries((S.coach || {}).tp || {}).forEach(([t, n]) => { c[t] = (c[t] || 0) + n; }); return c; }
  function topTrap(st) { const e = Object.entries(trapCounts(st)).sort((a, b) => b[1] - a[1]); return e.length ? e[0][0] : ''; }
  function startTrap() {
    const top = topTrap(), B = FQ.drills, keys = ['A', 'B', 'C', 'D'], take = (k, n) => FQ.shuffle(B[k]).slice(0, n).map(x => ({ k, x }));
    let list = top ? [...take(top, 3), ...FQ.shuffle(keys.filter(k => k !== top)).slice(0, 2).flatMap(k => take(k, 1))] : keys.flatMap(k => take(k, 1));
    if (!top) { const used = list.map(q => q.x.q), k = FQ.shuffle(keys)[0], more = B[k].find(x => !used.includes(x.q)); if (more) list.push({ k, x: more }); }   // 5 questions
    const qs = list;
    show({ v: 'trap', from: V.from, top, i: -1, ok: 0, qs: FQ.shuffle(qs).map(q => ({ ...q, ord: FQ.shuffle(q.x.a.map((t, j) => ({ t, ok: j === 0 }))), ans: null })) });
  }
  function trap() {
    const T = V.top && FQ.traps[V.top];
    if (V.i < 0) {
      const tc = (t, big) => `<div class="trapcard" style="--c:${t.color}"><div class="ti">${t.icon}</div><div><div class="tn">${t.short}</div><p>${esc(t.tell)}</p><p><b>Beat it:</b> ${esc(t.beat)}</p></div></div>`;
      main().innerHTML = `<div class="page co-page co-narrow">${backBar()}<h1 class="page-title co-title">🪤 Beat My Trap</h1><div class="gymcard">
        <p class="co-lead">${T ? `This is the wrong answer you pick most often. Learn how it tricks you, then spot it ${V.qs.filter(q => q.k === V.top).length} times.` : 'Wrong answers on the test come in 4 kinds. Learn what each one looks like, then spot them.'}</p>
        ${T ? tc(T) : Object.keys(FQ.traps).map(k => tc(FQ.traps[k])).join('')}
        <div class="submitbar"><button class="btn green" data-start>▶ Start (${V.qs.length} questions)</button></div></div></div>`;
      main().querySelector('[data-start]').onclick = () => { V.i = 0; render(); main().scrollTop = 0; }; return;
    }
    if (V.i >= V.qs.length) {
      main().innerHTML = `<div class="page co-page co-narrow">${backBar()}<div class="gymcard"><h2 class="co-h">🪤 ${V.ok} of ${V.qs.length} traps spotted</h2><p>${V.ok === V.qs.length ? 'Sharp eyes!' : 'You’re getting better at this.'} ${T ? `Next time you practice, watch for this: ${esc(T.beat)}` : 'Use this on every question: cross out the traps first.'}</p>
        <div class="submitbar"><button class="btn green" data-again>🔁 Go Again</button><button class="btn white" data-home>See My Skills</button></div></div></div>`;
      main().querySelector('[data-again]').onclick = startTrap; return;
    }
    const q = V.qs[V.i], done = q.ans != null;
    main().innerHTML = `<div class="page co-page co-narrow">${backBar()}<div class="gymcard co-card ${done ? 'co-still' : ''}"><div class="gym-top"><span class="gym-skill">🪤 Beat My Trap</span><span class="gym-count">${V.i + 1} / ${V.qs.length}</span></div>
      <div class="gym-q rd">${esc(q.x.q)} <button class="say-btn" data-say aria-label="Read the question and answers aloud">🔊</button></div>
      <div class="gym-opts">${q.ord.map((o, j) => `<button class="gym-o ${done ? (o.ok ? 'right' : j === q.ans ? 'wrong' : '') : ''}" data-o="${j}" ${done ? 'disabled' : ''}>${esc(o.t)}</button>`).join('')}</div>
      ${done ? `<div class="gym-why"><b>${q.ord[q.ans].ok ? '💪 Spotted!' : '🧠 Not yet.'}</b> ${esc(q.x.why)}<div class="gym-tip">${FQ.traps[q.k].icon} <b>Beat it:</b> ${esc(FQ.traps[q.k].beat)}</div></div><div class="submitbar"><button class="btn green" data-next>${V.i + 1 < V.qs.length ? 'Next ▶' : 'Finish ▶'}</button></div>` : ''}</div></div>`;
    main().querySelector('[data-say]').onclick = () => FQ.Speech.say(q.x.q + ' ' + q.ord.map((o, j) => `${j + 1}: ${o.t}`).join('. '));
    main().querySelectorAll('[data-o]').forEach(b => b.onclick = () => { q.ans = +b.dataset.o; const ok = q.ord[q.ans].ok; if (ok) { V.ok++; if (data().tr < 6) pay(15, b); } window.setStreak(ok); FQ.say((ok ? 'Correct. ' : 'Not quite. ') + q.x.why); render(true); });
    const nx = main().querySelector('[data-next]'); if (nx) nx.onclick = () => { V.i++; if (V.i >= V.qs.length) { data().tr++; save(); } render(); main().scrollTop = 0; };
  }

  /* --- Score the Paragraph --- */
  const RUB = { argumentative: ['Clear claim, strong reasons, answers the other side, good ending', 'Has a claim and some reasons, but parts are thin or missing', 'No clear claim, or very little support'],
    informative: ['Clear topic, details that explain, good transitions and ending', 'Has a topic and some details, but reads like a list or ends suddenly', 'Doesn’t explain the topic, or has very little detail'],
    narrative: ['Clear character and problem, vivid details, events in order, real ending', 'Has events in order, but tells more than it shows or ends suddenly', 'Hard to follow, or very little story'] };
  function score() {
    const M = V.m && FQ.coachSamples.find(x => x.id === V.m);
    if (!M) {
      main().innerHTML = `<div class="page co-page co-narrow">${backBar()}<h1 class="page-title co-title">📝 Score the Paragraph</h1><div class="gymcard"><p class="co-lead">On the Forward Exam, you write two short paragraphs. Each one can earn up to 3 points. Learn to see what a 3 looks like by being the grader.</p>
        <div class="co-tools inside">${FQ.coachSamples.map(x => `<button class="co-tool" data-m="${x.id}"><span>${x.icon}</span><b>${x.name}</b><small>${data().sp[x.id] != null ? `Best: ${data().sp[x.id]} of ${x.s.length} scored right` : `${x.s.length} paragraphs to score`}</small></button>`).join('')}</div>
        <p class="co-fine">These paragraphs were written for this game. They are not real student papers or official scores.</p></div></div>`;
      main().querySelectorAll('[data-m]').forEach(b => b.onclick = () => show({ v: 'score', from: V.from, m: b.dataset.m, i: 0, ok: 0, g: null, f: null })); return;
    }
    if (V.i >= M.s.length) {
      main().innerHTML = `<div class="page co-page co-narrow">${backBar()}<div class="gymcard"><h2 class="co-h">📝 You scored ${V.ok} of ${M.s.length} just right</h2><p><b>Before you turn in your own paragraph, check for a 3:</b> ${esc(RUB[M.mode][0])}.</p>
        <div class="submitbar"><button class="btn green" data-pick>📝 Score Another Kind</button><button class="btn white" data-home>See My Skills</button></div></div></div>`;
      main().querySelector('[data-pick]').onclick = () => show({ v: 'score', from: V.from }); return;
    }
    const P = M.s[V.i], g = V.g, f = V.f; V.ord = V.ord || FQ.shuffle(P.a.map((t, j) => ({ t, ok: j === 0 })));
    main().innerHTML = `<div class="page co-page co-narrow">${backBar()}<div class="gymcard co-card ${g != null ? 'co-still' : ''}"><div class="gym-top"><span class="gym-skill">${M.icon} Score the Paragraph: ${M.name}</span><span class="gym-count">${V.i + 1} / ${M.s.length}</span></div>
      <p class="co-prompt"><b>The prompt:</b> ${esc(M.prompt)}</p>
      <blockquote class="co-text rd">${esc(P.t)} <button class="say-btn" data-say aria-label="Read the paragraph aloud">🔊</button></blockquote>
      <h3 class="co-h3">${g == null ? '1. What score would you give it?' : `It’s a ${P.score}. ${g === P.score ? '🎯 You scored it just right!' : `You gave it a ${g}.`}`}</h3>
      <div class="co-scores">${[3, 2, 1].map(n => `<button class="co-score ${g != null ? (n === P.score ? 'right' : n === g ? 'wrong' : '') : ''}" data-g="${n}" ${g != null ? 'disabled' : ''}><b>${n}</b><span>${RUB[M.mode][3 - n]}</span></button>`).join('')}</div>
      ${g != null ? `<div class="gym-why"><b>Why it’s a ${P.score}:</b> ${esc(P.why)}</div><h3 class="co-h3">2. ${esc(P.q)}</h3>
        <div class="gym-opts">${V.ord.map((o, j) => `<button class="gym-o ${f != null ? (o.ok ? 'right' : j === f ? 'wrong' : '') : ''}" data-f="${j}" ${f != null ? 'disabled' : ''}>${esc(o.t)}</button>`).join('')}</div>` : ''}
      ${f != null ? `<div class="gym-why"><b>${V.ord[f].ok ? '💪 Yes!' : '🧠 Not yet.'}</b> ${esc(P.qw)}</div><div class="submitbar"><button class="btn green" data-next>${V.i + 1 < M.s.length ? 'Next Paragraph ▶' : 'Finish ▶'}</button></div>` : ''}</div></div>`;
    main().querySelector('[data-say]').onclick = () => FQ.Speech.say(P.t);
    const first = data().sp[M.id] == null;
    main().querySelectorAll('[data-g]').forEach(b => b.onclick = () => { V.g = +b.dataset.g; const ok = V.g === P.score; if (ok) { V.ok++; if (first) pay(20, b); } window.setStreak(ok); FQ.say(`It is a ${P.score}. ` + P.why); render(); const w = main().querySelector('[data-f]'); if (w) { w.focus({ preventScroll: true }); w.scrollIntoView({ block: 'nearest' }); } });
    main().querySelectorAll('[data-f]').forEach(b => b.onclick = () => { V.f = +b.dataset.f; const ok = V.ord[V.f].ok; if (ok && first) pay(20, b); window.setStreak(ok); FQ.say((ok ? 'Correct. ' : 'Not quite. ') + P.qw); render(true); });
    const nx = main().querySelector('[data-next]'); if (nx) nx.onclick = () => { V.i++; V.g = V.f = V.ord = null; if (V.i >= M.s.length) { data().sp[M.id] = Math.max(data().sp[M.id] || 0, V.ok); save(); } render(); main().scrollTop = 0; };
  }

  /* ---------- Warm-Up: one coach question takes the place of one grammar question ---------- */
  function warmRep() {
    if (FQ.state.testMode) return null;
    const due = order.filter(isDue)[0], own = order.filter(id => { const r = peekRec(id); return r.t === 3 && r.p === 3; }).sort((a, b) => peekRec(b).o - peekRec(a).o)[0], weak = weakList()[0];
    const id = due || own || (weak && weak.id); if (!id) return null;
    const stage = due ? 'later' : own ? 'own' : 'tip', Q = build(id, stage), S = K()[id];
    return { k: 'Q', co: Q, S: { name: S.name, icon: '🎓', std: S.std, tip: S.cue }, q: Q.html, why: Q.why, order: Q.order };
  }
  const warmNote = (x, ans) => !x.co ? '' : ans == null
    ? `<div class="co-hint">${{ later: '🔁 <b>Skill Coach:</b> You got this skill a while ago. Did it stick?', own: '🎓 <b>Skill Coach:</b> This one counts toward your 3 right.', tip: `🎓 <b>Skill Coach picked this for you. Ask yourself:</b> ${esc(x.co.hint)}` }[x.co.stage]}</div>`
    : x.co.ev === 'got' ? '<div class="co-win">✅ <b>Got it!</b> That’s 3 right with no hints.</div>' : x.co.ev === 'stuck' ? '<div class="co-win">💎 <b>It stuck!</b></div>' : x.co.ev === 'back' || x.co.ev === 'again' ? '<div class="co-again">The Skill Coach will have a quick refresher ready for you.</div>' : '';
  const warmAnswer = (x, j, anchor) => { const n = apply(x.co, j, null); if (n) pay(n, anchor); save(); };

  /* ---------- entrances ---------- */
  function mapCard() {
    const N = next(), S = N.id && K()[N.id];
    return `<section class="co-mapcard" aria-label="Skill Coach"><div class="co-e" aria-hidden="true">🎓</div><div class="co-hb"><h2>Skill Coach</h2><p><b>${S ? `Next for you: ${esc(S.name)}.` : N.kind === 'check' ? 'Not sure what to practice?' : 'You’ve got every skill!'}</b> ${esc(N.why)}</p></div><button class="btn green" data-coach>${N.kind === 'done' ? 'Open' : 'Practice ▶'}</button></section>`;
  }
  const bindMap = root => { const b = root.querySelector('[data-coach]'); if (b) b.onclick = () => window.go('coach'); };
  // Results page: the skill behind this session's missed questions
  function resultsBtn(weak) {
    const id = weak.map(skillFor).find(k => k && K()[k]); if (!id) return '';
    return `<div class="co-res"><button class="btn green" data-coach-skill="${id}">🎓 Practice ${esc(K()[id].name)}</button><small>A short lesson and new questions with the Skill Coach.</small></div>`;
  }
  const bindResults = root => { const b = root.querySelector('[data-coach-skill]'); if (b) b.onclick = () => window.go('coach', { skill: b.dataset.coachSkill, from: 'results' }); };

  /* ---------- Teacher View ---------- */
  // 'r' = reteach, 'y' = watch, 'g' = fine, '' = no information yet
  function level(id, st, ev) { const r = peekRec(id, st), e = ev[id]; if (r.t >= 4) return 'g'; const p = e.n ? e.ok / e.n : null;
    if ((e.n >= 3 && p < .6) || (e.n >= 2 && !e.ok)) return 'r'; if (r.t === 1) return e.n >= 2 && p >= .8 ? 'y' : 'r'; if (e.n >= 2) return p < .8 ? 'y' : 'g'; return r.t === 2 ? 'g' : ''; }
  function teacherHTML() {
    const ev = evidence(), D = data(), lv = {}; order.forEach(id => { lv[id] = level(id, null, ev); });
    const re = weakList().map(w => w.id).filter(id => lv[id] === 'r'), c = D.c, tot = c[0] + c[1] + c[2] + c[3], touched = order.some(id => peekRec(id).t) || D.k;
    const frac = id => ev[id].n ? ` <small>(${ev[id].ok}/${ev[id].n} first try)</small>` : '';
    return `<div class="tv-card co-tv" style="margin-bottom:14px"><h4>🎓 Skill Coach</h4>
      ${re.length ? `<p class="co-next">➡️ <b>Next step: Reteach ${esc(K()[re[0]].name)}.</b>${frac(re[0])}${re.length > 1 ? ` Then: ${re.slice(1, 4).map(id => esc(K()[id].name)).join(', ')}.` : ''}</p>` : `<p>${touched || order.some(id => ev[id].n) ? 'Nothing needs reteaching right now.' : 'No answers yet. Students can start with <b>Find My Skills</b> (12 questions) on the Session Map.'}</p>`}
      <div class="co-tvgrid">${order.map(id => { const r = peekRec(id), L = lv[id]; return `<div><span class="pill ${L || 'co-none'}">${K()[id].icon} ${esc(K()[id].name)}</span><small>${K()[id].std.replace('ELA.', '')} · ${[ '', 'missed in start check', 'right in start check', `learning (${r.o} of ${NEED})`, 'got it', 'still had it later' ][r.t] || (ev[id].n ? 'from sessions' : 'no answers yet')}${ev[id].n ? ` · ${ev[id].ok}/${ev[id].n}` : ''}</small></div>`; }).join('')}</div>
      <p class="co-fine"><span class="pill r">reteach</span> under 60% on the first try (3+ answers), 0 of 2, or missed in the start check · <span class="pill y">watch</span> 60–79% · <span class="pill g">fine</span> 80%+, or “Got it” with the Coach. With only a few answers, treat this as a hint, not proof.</p>
      ${tot ? `<p><b>How sure were they?</b> Sure and right: <b>${c[0]}</b> · <b>Sure but wrong: ${c[1]}</b>${c[1] >= 3 && c[1] > c[0] / 2 ? ' ⚠️ (worth a talk: this student may not notice mistakes)' : ''} · Not sure but right: <b>${c[2]}</b> · Not sure and wrong: <b>${c[3]}</b></p>` : ''}
      <button class="btn small purple" data-groups>👥 Make Class Groups from Save Codes</button></div>`;
  }
  const bindTeacher = root => { const b = root.querySelector('[data-groups]'); if (b) b.onclick = groupsModal; };

  function groups(text) {
    const codes = String(text || '').match(/FQ[12]\.[A-Za-z0-9_$+-]+\.[0-9a-z]{2}(?![0-9A-Za-z])/g) || [], kids = {}; let bad = 0;
    codes.forEach(c => { try { const st = FQ.Code.read(c); kids[(st.player || 'No name').trim()] = st; } catch (e) { bad++; } });   // same name twice: the last code wins
    const names = Object.keys(kids).sort((a, b) => a.localeCompare(b)), by = {}, traps = {};
    names.forEach(n => { const st = kids[n], ev = evidence(st); order.forEach(id => { if (level(id, st, ev) === 'r') (by[id] = by[id] || []).push(n); }); const t = topTrap(st); if (t) (traps[t] = traps[t] || []).push(n); });
    const rows = order.filter(id => by[id]).sort((a, b) => by[b].length - by[a].length), inG = {}; rows.forEach(id => by[id].forEach(n => { inG[n] = 1; }));
    return { names, rows, by, traps, bad, rest: names.filter(n => !inG[n]), found: codes.length };
  }
  function groupsModal() {
    window.modal(`<div class="mhead"><h2>👥 Class Groups</h2><button class="btn small white x" data-close>✕ Close</button></div>
      <p>Paste your students’ save codes below, all at once. It’s fine if other words are mixed in. Nothing is sent anywhere or saved. It all stays on this screen.</p>
      <textarea class="codebox co-codes" aria-label="Paste student save codes" placeholder="Paste codes here (each one starts with FQ2.)"></textarea>
      <div class="submitbar"><button class="btn green" data-make>👥 Make Groups</button></div><div class="co-groups" aria-live="polite"></div>`);
    const backs = document.querySelectorAll('.modal-back'), top = backs[backs.length - 1], out = top.querySelector('.co-groups');
    top.querySelector('textarea').focus();
    top.querySelector('[data-make]').onclick = () => {
      const G = groups(top.querySelector('textarea').value), n = G.names.length;
      if (!n) { out.innerHTML = `<p class="code-err">⚠️ ${G.found ? 'Those codes have typos. Ask students to copy the whole code again.' : 'No codes found. A code starts with FQ2. and is one long string.'}</p>`; return; }
      const line = id => `${K()[id].name} (${K()[id].std.replace('ELA.', '')}): ${G.by[id].join(', ')}`;
      out.innerHTML = `<p><b>${n} student${n === 1 ? '' : 's'}</b>${G.bad ? ` · ⚠️ ${G.bad} code${G.bad === 1 ? '' : 's'} had a typo and ${G.bad === 1 ? 'was' : 'were'} skipped` : ''}</p>
        ${G.rows.length ? G.rows.map(id => `<div class="co-grow"><b>${K()[id].icon} Reteach ${esc(K()[id].name)}</b> <small>${K()[id].std.replace('ELA.', '')}</small>${n >= 4 && G.by[id].length >= n / 2 ? ' <span class="pill r">whole class</span>' : ''}<p>${G.by[id].map(x => `<span class="pill y">${esc(x)}</span>`).join(' ')}</p></div>`).join('') : '<p>No one needs a skill retaught right now.</p>'}
        ${G.rest.length ? `<div class="co-grow ok"><b>✅ No reteaching needed yet</b><p>${G.rest.map(x => `<span class="pill g">${esc(x)}</span>`).join(' ')}</p></div>` : ''}
        ${Object.keys(G.traps).length ? `<div class="co-grow"><b>🪤 Top trap for each student</b>${Object.keys(G.traps).map(t => `<p>${FQ.traps[t].icon} ${FQ.traps[t].short}: ${G.traps[t].map(esc).join(', ')}</p>`).join('')}</div>` : ''}
        <div class="submitbar"><button class="btn small green" data-copy>📋 Copy as Text</button></div><p class="co-fine">A student can be in more than one group. A skill counts as “reteach” when it is under 60% on the first try (3 or more answers), 0 of 2, or missed in the start check.</p>`;
      out.querySelector('[data-copy]').onclick = async () => {
        const txt = [...G.rows.map(line), ...(G.rest.length ? ['No reteaching needed yet: ' + G.rest.join(', ')] : []), ...Object.keys(G.traps).map(t => `Top trap, ${FQ.traps[t].short}: ${G.traps[t].join(', ')}`)].join('\n');
        try { await navigator.clipboard.writeText(txt); } catch (e) { const ta = document.createElement('textarea'); ta.value = txt; top.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
        FQ.toast('📋 Groups copied!');
      };
    };
  }

  return {
    render(arg) { V = { v: 'home', from: arg && arg.from }; if (arg && arg.skill && K()[arg.skill]) open(arg.skill); else if (arg && arg.check) startCheck(); else render(); },
    mapCard, bindMap, resultsBtn, bindResults, warmRep, warmNote, warmAnswer, teacherHTML, bindTeacher, groups, next, evidence, level, pool, build, apply, rec, view: () => V
  };
})();
FQ.renderCoach = arg => FQ.Coach.render(arg);
