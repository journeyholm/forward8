/* Forward Quest — Woven Learning
   Teaching that lives inside the passages and questions, so a student who goes straight to reading still gets taught:
   - 📖 Word Help: faint dotted words in the passage open a short pop-up (meaning here + a context-clue tip)
   - 🔍 Craft Lens: marks sentences that show a grammar or reading skill; tap one for a mini-lesson and a 1-tap try
   - 💬 Test Talk: every Forward test word in a question glows and opens the same pop-up
   - 📘 Teach me: a skill lesson beside the question (a different example, so it never gives the answer away)
   - Quick lesson after a miss, folded under the feedback
   - 📅 Daily Plan: 25 ten-minute days; split days show only that day's paragraphs and questions
   Everything here hides in Test-Day Mode (except help that appears after answering). */
window.FQ = window.FQ || {};

FQ.Weave = (() => {
  const W = () => FQ.weave || { words: {}, craft: {}, skills: {}, teach: {} };
  const esc = s => FQ.esc(s);
  const on = () => !FQ.state.testMode;
  const strip = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  /* ---------- learning log (saved in slots; counts go into progress codes) ---------- */
  function logState() {
    const S = FQ.state;
    S.learnLog = S.learnLog || {};
    ['w', 'c', 't', 'q'].forEach(k => { S.learnLog[k] = S.learnLog[k] || {}; });
    S.learnLog.tr = S.learnLog.tr || { ok: 0, n: 0 };
    return S.learnLog;
  }
  function log(kind, key) { const g = logState(); g[kind][key] = (g[kind][key] || 0) + 1; }

  /* ---------- is this pop-up's answer still being practiced? ---------- */
  function locked(itemId) {
    if (!itemId) return false;
    if (Array.isArray(itemId)) return itemId.some(locked);   // locked until every listed question is answered
    const lid = itemId.split('-')[0], r = FQ.state.results[lid];
    // a question from a later day doesn't lock anything yet (Day 17 keeps a lesson that Day 19's question would lock)
    const cur = FQ.run && FQ.run.lesson, curLid = cur && (cur.base || cur).id;
    if (cur && lid !== curLid && FQ.days) {
      const first = id => { const d = FQ.days.find(x => x.L === id); return d ? d.n : 0; };
      const now = cur.day ? cur.day.n : first(curLid);
      if (first(lid) > now) return false;
    }
    const rec = r && r.items && r.items[itemId];
    return !(rec && rec.status && rec.status !== 'retry');
  }

  /* ---------- the pop-up (anchored card on wide screens, bottom sheet on phones) ---------- */
  let cur = null;
  function close() {
    if (!cur) return;
    const a = cur.anchor; cur.el.remove(); cur = null;
    if (FQ.Speech.ownerKey === 'weave') FQ.Speech.stop();
    if (a && a.isConnected && a.focus) { try { a.focus({ preventScroll: true }); } catch (e) { } }
  }
  function pop(anchor, html, label) {
    close();
    const el = document.createElement('div');
    el.className = 'wv-pop'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', label || 'Help'); el.tabIndex = -1;
    el.innerHTML = `<div class="wv-btns"><button class="wv-say" aria-label="Read this aloud" title="Read aloud">🔊</button><button class="wv-x" aria-label="Close" title="Close (Esc)">✕</button></div>${html}`;
    document.body.appendChild(el);
    cur = { el, anchor };
    const place = () => {
      if (!el.isConnected) return;
      if (window.innerWidth < 640) { el.classList.add('sheet'); return; }
      const r = anchor.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight;
      let left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
      // below the word if it fits, else above; if neither fits, use the roomier side and scroll inside the card
      const below = window.innerHeight - r.bottom - 16, above = r.top - 16;
      let top;
      if (h <= below) top = r.bottom + 8;
      else if (h <= above) top = r.top - h - 8;
      else if (below >= above) { el.style.maxHeight = Math.max(160, below) + 'px'; top = r.bottom + 8; }
      else { const mh = Math.max(160, above); el.style.maxHeight = mh + 'px'; top = Math.max(8, r.top - Math.min(h, mh) - 8); }
      top = Math.max(8, Math.min(top, window.innerHeight - el.offsetHeight - 8)); // never off the screen
      el.style.left = left + 'px'; el.style.top = top + 'px';
    };
    place();
    el.querySelector('.wv-x').onclick = close;
    el.querySelector('.wv-say').onclick = () => {
      const t = [...el.querySelectorAll('.wv-read')].map(n => n.textContent.replace(/\s+/g, ' ').trim()).join('. ');
      FQ.Speech.ownerKey = 'weave'; FQ.Speech.say(t);
    };
    if (FQ.settings && FQ.settings.autoSpeak) el.querySelector('.wv-say').click();
    setTimeout(() => { try { el.focus({ preventScroll: true }); } catch (e) { } }, 0);
    if (FQ.say) FQ.say(strip(el.querySelector('.wv-read') ? el.querySelector('.wv-read').textContent : ''));
    return el;
  }
  document.addEventListener('pointerdown', e => { if (cur && !cur.el.contains(e.target) && !cur.anchor.contains(e.target)) close(); }, true);
  document.addEventListener('keydown', e => { if (cur && e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); close(); } }, true);
  window.addEventListener('resize', close);

  /* ---------- word help ---------- */
  function wordPop(el) {
    const pid = el.closest('article').dataset.pid, key = el.dataset.vw, d = (W().words[pid] || {})[key]; if (!d) return;
    const lk = locked(d.lock);
    log('w', key);
    pop(el, `<div class="wv-kick">📖 Word Help</div><div class="wv-word wv-read">${esc(key)}</div>
      ${lk ? `<p class="wv-read">🔒 This word is in a practice question, so you get to figure it out!</p><p class="wv-clue wv-read">🔎 <b>Strategy:</b> ${d.hint || d.c}</p>`
           : `<p class="wv-read"><b>Here it means:</b> ${esc(d.m)}</p>${FQ.ES ? FQ.ES.word(key) : ''}<p class="wv-clue wv-read">🔎 <b>Clue in the text:</b> ${d.c}</p>`}`, 'Word help: ' + key);
  }
  /* ---------- Test Talk words in questions ---------- */
  function termPop(sp) {
    const t = sp.dataset.term;
    log('w', '💬' + t);
    pop(sp, `<div class="wv-kick">💬 Test Talk: a word Forward questions use</div><div class="wv-word wv-read">${esc(t)}</div><p class="wv-read">${esc(FQ.glossary[t] || '')}</p>${FQ.ES ? FQ.ES.term(t) : ''}`, 'Test Talk: ' + t);
  }
  /* ---------- craft lens card ---------- */
  function findCraft(id) { for (const pid in W().craft) { const c = W().craft[pid].find(x => x.id === id); if (c) return c; } return null; }
  function gymTip(k) { const S = k && FQ.gymSkills[k]; return S ? `<div class="wv-tip wv-read">🏋️ <b>${esc(S.name.replace(/ \(.*\)$/, ''))} tip:</b> ${esc(S.tip)}</div>` : ''; }
  function craftPop(el) {
    const c = findCraft(el.dataset.cr); if (!c) return;
    const pn = c.where || (el.closest('.para') ? 'paragraph ' + el.closest('.para').dataset.pn : c.st ? 'stanza ' + c.st[0] : '');
    const lk = locked(c.lock);
    log('c', c.id);
    const tq = c.tryq && !lk ? c.tryq : null;
    const order = tq ? FQ.shuffle(tq.a.map((t, i) => ({ t, ok: i === tq.c }))) : [];
    const box = pop(el, `<div class="wv-kick">${c.icon} Craft Lens${pn ? ` · ${pn}` : ''}</div><div class="wv-word wv-read">${esc(c.name)}</div>
      ${lk ? `<p class="wv-read">🔒 This sentence is part of a practice question. Answer it first, then come back for the full lesson!</p>`
           : `<p class="wv-read">${c.html}</p>${gymTip(c.k)}`}
      ${tq ? `<div class="wv-try"><b class="wv-read">Try it: ${esc(tq.q)}</b><div class="wv-opts">${order.map((o, i) => `<button data-wt="${i}">${esc(o.t)}</button>`).join('')}</div><div class="wv-why" aria-live="polite"></div></div>` : ''}`, 'Craft lens: ' + c.name);
    box.querySelectorAll('[data-wt]').forEach(b => b.onclick = () => {
      const o = order[+b.dataset.wt], g = logState();
      box.querySelectorAll('[data-wt]').forEach((x, i) => { x.disabled = true; if (order[i].ok) x.classList.add('right'); });
      if (!o.ok) b.classList.add('wrong');
      g.tr.n++; if (o.ok) g.tr.ok++;
      const first = !(g.c['✓' + c.id]);
      if (o.ok && first) { g.c['✓' + c.id] = 1; if (window.award) window.award(10, b, '', 'gym'); }
      box.querySelector('.wv-why').innerHTML = `<b>${o.ok ? '✅ Yes!' : '🤔 Not quite.'}</b> ${esc(tq.why)}${o.ok && first ? ' <b>+10 🪙</b>' : ''}`;
      if (FQ.say) FQ.say((o.ok ? 'Correct. ' : 'Not quite. ') + tq.why);
    });
  }

  /* ---------- decorate a passage reader (called from FQ.Reader.build) ---------- */
  const norm = t => t.toLowerCase().replace(/[‘’]/g, "'").replace(/[^a-z'-]/g, '').replace(/^'+|'+$/g, '');
  // where an entry lives: paragraphs (p) in prose, stanzas (st) in a poem, else the whole passage
  const scopesOf = (art, d) => d.p ? d.p.map(p => art.querySelector(`.para[data-pn="${p}"]`)).filter(Boolean)
    : d.st ? d.st.map(n => art.querySelectorAll('.stanza')[n - 1]).filter(Boolean) : [art];
  function markWords(art, pid) {
    const data = W().words[pid]; if (!data) return 0; let n = 0;
    Object.keys(data).forEach(key => {
      const toks = key.split(' ').map(norm), d = data[key];
      const scopes = scopesOf(art, d);
      scopes.forEach(sc => {
        const ws = [...sc.querySelectorAll('.w')];
        for (let i = 0; i + toks.length <= ws.length; i++) {
          if (toks.every((t, j) => norm(ws[i + j].textContent) === t)) {
            for (let j = 0; j < toks.length; j++) { const w = ws[i + j]; w.classList.add('vw'); w.dataset.vw = key; if (j) w.classList.add('vw-more'); }
            const f = ws[i]; f.tabIndex = 0; f.setAttribute('role', 'button'); f.setAttribute('aria-label', `${key}: word help`); n++;
            break;
          }
        }
      });
    });
    return n;
  }
  function markCraft(art, pid) {
    const list = W().craft[pid]; if (!list) return 0; let n = 0;
    list.forEach(c => {
      scopesOf(art, { p: c.p, st: c.st || (c.p ? null : []) }).forEach(para => {
        const ss = [...para.querySelectorAll('.s')]; let pos = 0; const spans = ss.map(s => { const t = s.textContent; const r = [pos, pos + t.length]; pos += t.length + 1; return r; });
        const full = ss.map(s => s.textContent).join(' ');
        const at = full.indexOf(c.find); if (at < 0) return;
        const end = at + c.find.length;
        let first = true;
        ss.forEach((s, i) => { if (spans[i][0] < end && spans[i][1] > at && !s.dataset.cr) { s.classList.add('cr'); s.dataset.cr = c.id; if (first) { s.setAttribute('data-cri', c.icon); first = false; } } });
        n++;
      });
    });
    return n;
  }
  function decorate(api, pids) {
    const el = api.el; let words = 0, craft = 0;
    pids.forEach(pid => { const art = el.querySelector(`article[data-pid="${pid}"]`); if (!art) return; words += markWords(art, pid); craft += markCraft(art, pid); });
    if (!words && !craft) return;
    const bar = document.createElement('div'); bar.className = 'wv-bar';
    bar.innerHTML = `${craft ? `<button class="wv-lens" aria-pressed="false" title="Show sentences that teach a grammar or reading skill">🔍 Craft Lens <b>OFF</b></button>` : ''}${words ? '<span class="wv-hint">Tap a <u>dotted word</u> for help</span>' : ''}`;
    el.insertBefore(bar, api.scroll);
    const lb = bar.querySelector('.wv-lens');
    if (lb) lb.onclick = () => { if (!FQ.run) return; FQ.run.tools.lens = !FQ.run.tools.lens; sync(api); if (FQ.run.tools.lens) FQ.toast('🔍 Craft Lens on: tap a marked sentence to see the skill in action.'); };
    const act = (e, t) => {
      if (!on()) return false;
      const tool = FQ.run && FQ.run.tools ? FQ.run.tools.tool : 'pointer';
      if (tool !== 'pointer') return false;
      const w = t.closest('.vw'); if (w) { wordPop(el.querySelector(`.vw[data-vw="${CSS.escape(w.dataset.vw)}"][tabindex]`) || w); return true; }
      const s = t.closest('.cr'); if (s && !s.classList.contains('cr-wait') && el.classList.contains('lens-on')) { craftPop(s); return true; }
      return false;
    };
    el.addEventListener('click', e => { const sel = window.getSelection(); if (sel && !sel.isCollapsed) return; act(e, e.target); });
    el.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest && (e.target.closest('.vw') || e.target.closest('.cr'))) { if (act(e, e.target)) e.preventDefault(); } });
    api.woven = true; sync(api);
  }
  // keep the passage in step with Test-Day Mode and the lens switch (called every render)
  function sync(api) {
    if (!api || !api.woven) return;
    const el = api.el, lens = !!(FQ.run && FQ.run.tools && FQ.run.tools.lens) && on();
    el.classList.toggle('wv-off', !on());
    el.classList.toggle('lens-on', lens);
    const lb = el.querySelector('.wv-lens'); if (lb) { lb.setAttribute('aria-pressed', lens); lb.innerHTML = `🔍 Craft Lens <b>${lens ? 'ON' : 'OFF'}</b>`; lb.classList.toggle('on', lens); }
    // a sentence that a not-yet-answered question is about stays unmarked, so the lens never hints at an answer
    el.querySelectorAll('.cr').forEach(s => { const c = findCraft(s.dataset.cr); s.classList.toggle('cr-wait', !!(c && locked(c.lock))); });
    el.querySelectorAll('.cr').forEach(s => { if (s.classList.contains('cr-wait')) { s.removeAttribute('tabindex'); s.removeAttribute('role'); return; } if (lens && !s.previousElementSibling || lens && s.previousElementSibling.dataset.cr !== s.dataset.cr) { s.tabIndex = 0; s.setAttribute('role', 'button'); } else { s.removeAttribute('tabindex'); s.removeAttribute('role'); } });
    el.querySelectorAll('.vw[role]').forEach(w => { if (on()) w.tabIndex = 0; else w.removeAttribute('tabindex'); });
  }

  /* ---------- split days: show only today's paragraphs (others fold away) ---------- */
  function foldBtn(gr, lbl) {
    const btn = document.createElement('button'); btn.className = 'wv-foldbar'; btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = `📜 ${esc(lbl)} · <u>Show</u>`;
    btn.onclick = () => { const open = btn.getAttribute('aria-expanded') !== 'true'; gr.forEach(p => p.classList.toggle('wv-fold', !open)); btn.setAttribute('aria-expanded', open); btn.innerHTML = `📜 ${esc(lbl)} · <u>${open ? 'Hide' : 'Show'}</u>`; };
    gr[0].parentNode.insertBefore(btn, gr[0]);
  }
  function setRange(api, D) {
    if (!api || !D) return;
    // a passage saved for another day (one of a pair) folds away under its title
    (D.hide || []).forEach(pid => {
      const art = api.el.querySelector(`article[data-pid="${pid}"]`); if (!art) return;
      const gr = [...art.children].filter(e => e.tagName !== 'H1' && !e.classList.contains('byline')); if (!gr.length) return;
      gr.forEach(e => e.classList.add('wv-fold'));
      foldBtn(gr, `“${FQ.passages[pid].title}” (coming on the next day)`);
    });
    if (!D.paras || !D.pid) return;
    const art = api.el.querySelector(`article[data-pid="${D.pid}"]`); if (!art) return;
    const [a, b] = D.paras;
    // paragraphs plus section subheadings (a subheading folds with the paragraph right after it)
    const blocks = [...art.querySelectorAll('.para, h2, h3, h4')].filter(e => e.classList.contains('para') || e.parentNode === art && e.tagName !== 'H1');
    const offOf = e => { let p = e; while (p && !(p.classList && p.classList.contains('para'))) p = p.nextElementSibling; const n = p ? +p.dataset.pn : 0; return n < a || n > b; };
    const groups = []; let g = null;
    blocks.forEach(e => { if (offOf(e)) { if (!g) { g = []; groups.push(g); } g.push(e); e.classList.add('wv-fold'); } else g = null; });
    groups.forEach(gr => {
      const ps = gr.filter(e => e.classList.contains('para')); if (!ps.length) return;
      const lo = ps[0].dataset.pn, hi = ps[ps.length - 1].dataset.pn, before = +hi < a;
      foldBtn(gr, `${lo === hi ? 'Paragraph ' + lo : `Paragraphs ${lo}–${hi}`} (${before ? 'read on an earlier day' : 'coming on the next day'})`);
    });
  }

  /* ---------- skill lessons for questions ---------- */
  function skillOf(item) {
    const k = W().teach[item.id]; if (k && W().skills[k]) return W().skills[k];
    return null;
  }
  function skillBody(sk, strat) {
    return `${sk ? `<p>${sk.how}</p><div class="wv-ex"><span class="ex-label">Example (a different text)</span><div>${sk.ex}</div><div class="wv-exnote">👉 ${sk.exNote}</div></div>${sk.gym ? gymTip(sk.gym) : ''}` : ''}
      ${strat ? `<div class="wv-strat"><b>${strat.icon} ${esc(strat.name)}:</b><ol>${strat.steps.map(s => `<li>${s}</li>`).join('')}</ol></div>` : ''}`;
  }
  function teachHTML(item, st) {
    if (!on() || ['ok', 'half', 'miss'].includes(st.status)) return '';
    const sk = skillOf(item), strat = FQ.strategies[item.strategy];
    if (!sk && !strat) return '';
    const name = sk ? sk.name : strat.name, open = !!st.teachOpen;
    return `<div class="wv-teach ${open ? 'open' : ''}"><button class="wv-teachbtn" data-teach aria-expanded="${open}">📘 Teach me: <b>${esc(name)}</b> <span class="wv-free">${open ? 'Hide' : 'free, no coins lost'}</span></button>
      <div class="wv-teachbody" ${open ? '' : 'hidden'}>${skillBody(sk, strat)}</div></div>`;
  }
  function quickHTML(item) {
    const sk = skillOf(item); if (!sk) return '';
    return `<details class="wv-quick"><summary>📘 Quick lesson: ${esc(sk.name)} <small>(tap to open)</small></summary>${skillBody(sk, null)}</details>`;
  }
  function bindItem(host, item, st) {
    const b = host.querySelector('[data-teach]');
    if (b) b.onclick = () => {
      st.teachOpen = !st.teachOpen;
      const box = b.closest('.wv-teach'), body = box.querySelector('.wv-teachbody');
      box.classList.toggle('open', st.teachOpen); body.hidden = !st.teachOpen; b.setAttribute('aria-expanded', st.teachOpen);
      b.querySelector('.wv-free').textContent = st.teachOpen ? 'Hide' : 'free, no coins lost';
      if (st.teachOpen && !st.taught) { st.taught = true; log('t', item.id); }
    };
    host.querySelectorAll('details.wv-quick').forEach(d => d.addEventListener('toggle', () => { if (d.open && !st.quickSeen) { st.quickSeen = true; log('q', item.id); } }));
  }
  // every Forward test word glows in questions (not just the session's six)
  function terms() { return Object.keys(FQ.glossary || {}); }
  function termsIn(text) {
    const t = strip(text), out = [];
    terms().forEach(k => { const src = (FQ.termForms || {})[k] || k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/’/g, "['’]") + 's?'; if (new RegExp('\\b(?:' + src + ')(?![\\w’])', 'i').test(t)) out.push(k); });
    return out;
  }

  /* ---------- day helpers ---------- */
  const lessonOf = id => FQ.lessons.find(L => L.id === id);
  function dayDone(D) {
    if (!D.L) return false;
    const L = lessonOf(D.L), r = FQ.state.results[D.L]; if (!L || !r) return false;
    let ids = D.items ? D.items.filter(id => { const it = L.items.find(x => x.id === id); return it && !it.bonus; }) : L.items.filter(i => !i.bonus).map(i => i.id);
    if (!ids.length && D.items) ids = D.items;   // a day of only ⭐ questions (a writing Plan day) needs all of them
    return ids.length > 0 && ids.every(id => r.items[id] && r.items[id].status !== 'retry');
  }
  // a finished day's score: the same first-try percent as its Results screen (only that day's questions count)
  function dayScore(D) {
    const r = FQ.state.results[D.L], recs = Object.values(r.items).filter(x => x.status !== 'retry' && (!D.items || D.items.includes(x.id)));
    const ok = recs.filter(x => x.status === 'ok').length; return { ok, n: recs.length, pct: recs.length ? Math.round(ok / recs.length * 100) : 0 };
  }
  function dayTitle(D) {
    if (!D.L || D.rehearsal) return '🎭 ' + (D.label || 'Dress Rehearsal');
    const L = lessonOf(D.L); return `${L.icon} ${L.dayTitle || L.title}`;
  }
  // a split day is ready once its questions are listed; until then Part 1 plays the whole session and later parts wait
  const built = D => !!D.items || !D.of;
  const playable = D => !!D.L && (built(D) || D.part === 1);
  function dayPart(D) {
    if (D.items) return [D.of ? `Part ${D.part} of ${D.of}` : '', D.label || ''].filter(Boolean).join(' · ');
    return D.L && (D.of ? D.part === 1 : D.label) ? 'Full session for now' : '';   // not split yet: say so honestly
  }
  function startDay(n) {
    const D = FQ.days.find(d => d.n === +n); if (!D) return;
    if (!D.L) return;
    if (!playable(D)) { FQ.toast(`📅 Day ${D.n} is coming in a later update. For now, Day ${D.n - 1} covers the whole session.`, 3400); return; }
    const L = lessonOf(D.L); if (!L || !L.ready) return;
    FQ.todayDay = D.n;
    // Dress Rehearsal: Test-Day Mode turns on for the day (and back off when the student opens another day)
    const S = FQ.state;
    if (D.rehearsal && !S.testMode && FQ.setTestMode) { FQ.setTestMode(true); S.rehearsalTM = true; }
    else if (!D.rehearsal && S.rehearsalTM) { S.rehearsalTM = false; if (S.testMode && FQ.setTestMode) FQ.setTestMode(false); }
    if (!D.items) { window.startLesson(L); FQ.toast(`📅 Day ${D.n}: ${L.title}${dayPart(D) ? ` (${dayPart(D)})` : ''}`, 3000); return; }
    if (FQ.run && FQ.run.lesson.day === D) { go('lesson'); return; }
    if (FQ.run && FQ.run.reader) FQ.run.reader.stop();
    const DL = Object.create(L);
    DL.items = D.items.map(id => L.items.find(i => i.id === id)).filter(Boolean);
    DL.day = D; DL.base = L;
    const reader = L.passages.length ? FQ.Reader.build(L.passages) : null;
    if (reader) { setRange(reader, D); if (D.pid) reader.showPassage(D.pid); }
    DL.items.forEach((it, i) => it.label = `Question ${i + 1} of ${DL.items.length}`);
    FQ.run = {
      lesson: DL, phase: D.rehearsal ? 'read' : 'warm', slide: 0, warm: null, miniAnswered: null, qi: 0, coins: 0, reader,
      itemStates: Object.fromEntries(DL.items.map(it => [it.id, FQ.Items.newState(it)])),
      visited: new Set([D.rehearsal ? 'read' : 'warm']), flags: new Set(),
      tools: { tool: 'pointer', color: 1, zoom: 1, line: false, lineY: 140, masks: [], notes: {}, noteOpen: false, notePos: { x: 60, y: 60, w: 320, h: 200 }, lens: false }
    };
    FQ.state.results[L.id] = FQ.state.results[L.id] || { items: {}, miniOk: null, game: null, finished: false, boxes: 0, opened: [], gym: [], talk: [] };
    const rp = FQ.resumePoint ? FQ.resumePoint(DL) : null;
    if (rp) {
      FQ.run.phase = rp.phase; FQ.run.qi = rp.qi;
      ['warm', 'read', 'practice', 'results'].slice(0, ['warm', 'read', 'practice', 'results'].indexOf(rp.phase) + 1).forEach(k => FQ.run.visited.add(k));
      setTimeout(() => FQ.toast(rp.phase === 'results' ? '✅ You already finished this day! Here are your results.' : `👋 Welcome back! Picking up at Question ${rp.qi + 1}.`, 3200), 300);
    } else setTimeout(() => FQ.toast(D.rehearsal ? '🎭 Dress Rehearsal: Test-Day Mode is ON. No word help or lessons today. Read both texts and answer like it’s the real Forward Exam.' : `📅 Day ${D.n}: ${L.title}${dayPart(D) ? ` (${dayPart(D)})` : ''}`, D.rehearsal ? 5000 : 2600), 200);
    if (FQ.Clock) FQ.Clock.start();
    go('lesson');
  }
  function nextDay(D) { return FQ.days.find(d => d.n > D.n && playable(d)) || null; }
  // Dress Rehearsal results: the lessons that stayed hidden during the test, for each question missed on the first try
  function rehearsalHTML(L) {
    const r = FQ.state.results[L.id] || { items: {} };
    const missed = L.items.map((it, i) => ({ it, n: i + 1, rec: r.items[it.id] })).filter(x => x.rec && (x.rec.status === 'miss' || x.rec.status === 'half'));
    return `<div class="panel full wv-debrief"><h3 class="rh">🎭 Dress Rehearsal Debrief</h3>
      <p>Test-Day Mode is off again, so the lessons are back.</p>
      ${missed.length ? `<p><b>Before the real Forward Exam, open the lesson for each question you missed:</b></p>
        ${missed.map(x => `<div class="wv-debq"><b>Question ${x.n}</b> · ${esc(x.it.skill)}${quickHTML(x.it) || ''}</div>`).join('')}`
      : '<p><b>Every question you answered was right on the first try. You’re ready for test day! 🎉</b></p>'}
      <p class="wv-debtips"><b>On test day, remember:</b> go back to the text to prove every answer · on two-part questions, make sure Part B proves Part A · cross out answers you know are wrong.</p></div>`;
  }

  /* ---------- Session Map: the Daily Plan strip ---------- */
  function planHTML() {
    if (!FQ.days) return '';
    const today = FQ.Class && FQ.Class.day;
    const firstOpen = FQ.days.find(d => playable(d) && !dayDone(d));
    const nDone = FQ.days.filter(dayDone).length, pct = Math.round(nDone / FQ.days.length * 100);
    return `<section class="wv-plan" aria-label="Daily Plan"><div class="wv-plan-head"><h2>📅 Daily Plan <small>10 minutes a day · 5 weeks</small></h2>
      <div class="wv-prog" title="${nDone} of ${FQ.days.length} days done"><div class="wv-progbar" role="progressbar" aria-valuemin="0" aria-valuemax="${FQ.days.length}" aria-valuenow="${nDone}" aria-label="Days done"><i style="width:${pct}%"></i></div><b>${nDone}/${FQ.days.length}</b> days</div><span>Tap your day. ${today ? `Your teacher picked <b>Day ${today}</b>.` : 'Not sure? Ask your teacher which day it is.'}</span></div>
      <div class="wv-weeks">${FQ.dayWeeks.map((w, wi) => { const wd = FQ.days.filter(d => d.n >= w[0] && d.n <= w[1]), wkDone = wd.length && wd.every(dayDone); return `<div class="wv-week"><div class="wv-wk ${wkDone ? 'wkdone' : ''}">Week ${wi + 1}${wkDone ? '<span title="Week complete!">🏅</span>' : ''}</div><div class="wv-days">${wd.map(d => {
        const done = dayDone(d), soon = !playable(d), isToday = today === d.n || (!today && d === firstOpen), sc = done ? dayScore(d) : null;
        return `<button class="wv-day ${done ? 'done' : ''} ${soon ? 'soon' : ''} ${isToday ? 'today' : ''} ${d.items ? 'woven' : ''} ${d.rehearsal ? 'rehearsal' : ''}" data-day="${d.n}" ${soon ? 'aria-disabled="true"' : ''} title="${esc(strip(dayTitle(d)))}${dayPart(d) ? ' · ' + esc(dayPart(d)) : ''}">
          ${isToday ? `<span class="wv-flag">${today ? '📌 Today' : '▶ Next'}</span>` : ''}<b>Day ${d.n}</b>${sc ? `<span class="wv-pct ${FQ.scoreLevel(sc.pct)}" title="${sc.ok} of ${sc.n} right on the first try">${sc.pct}%</span>` : ''}<span class="wv-dt">${esc(dayTitle(d))}</span><small>${done ? `✔ Done · ${sc.ok} of ${sc.n} right` : soon ? 'Coming soon' : d.rehearsal ? esc(lessonOf(d.L).title) + ' · test day practice' : esc(dayPart(d) || 'Full session')}</small></button>`;
      }).join('')}</div></div>`; }).join('')}</div></section>`;
  }
  function bindPlan(root) {
    root.querySelectorAll('[data-day]').forEach(b => b.onclick = () => startDay(b.dataset.day));
    const t = root.querySelector('.wv-day.today');   // narrow screens scroll each week sideways: bring today into view
    if (t && t.parentNode.scrollWidth > t.parentNode.clientWidth) t.parentNode.scrollLeft = Math.max(0, t.offsetLeft - t.parentNode.offsetLeft - 8);
  }

  /* ---------- Day Warm-Up: grammar reps on sentences from today's reading + Test Talk ---------- */
  function dayWarm(body) {
    const R = FQ.run, L = R.lesson, D = L.day, r = FQ.state.results[L.id];
    r.gym = r.gym || []; r.talk = r.talk || [];
    if (!R.warm) {
      let reps = [];
      (L.passages || []).forEach(pid => (W().craft[pid] || []).forEach(c => { if (c.rep === D.n && c.tryq) reps.push(c); }));
      reps = reps.map(c => ({ k: c.k, c, q: c.tryq.q, why: c.tryq.why, order: FQ.shuffle(c.tryq.a.map((t, j) => ({ t, ok: j === c.tryq.c }))) }));
      // no passage reps (e.g. a Language Lab day): Grammar Gym skills, chosen in the calendar so they don't preview a question's answer
      if (!reps.length && (D.gym || L.bell)) reps = (D.gym || L.bell.gym.slice(0, 2)).map(k => { const S = FQ.gymSkills[k], x = S.q[Math.random() * S.q.length | 0]; return { k, q: x.q, why: x.why, order: FQ.shuffle(x.a.map((t, j) => ({ t, ok: j === x.c }))) }; });
      // the Skill Coach's question takes the place of one rep, so the day is no longer (none on the Dress Rehearsal)
      const co = !D.rehearsal && FQ.Coach && FQ.Coach.warmRep(); if (co) { if (reps.length > 1) reps[reps.length - 1] = co; else reps.push(co); }
      r.wm = [0, 0];
      let words = [];
      L.items.forEach(it => { termsIn([it.stem, it.parts ? it.parts.map(p => p.stem).join(' ') : ''].join(' ')).forEach(w => { if (!words.includes(w)) words.push(w); }); });
      const pref = (L.bell && L.bell.words) || [];
      words.sort((a, b) => (pref.includes(b) ? 1 : 0) - (pref.includes(a) ? 1 : 0));
      words = words.slice(0, 3); pref.forEach(w => { if (words.length < 2 && !words.includes(w)) words.push(w); });
      const all = Object.keys(FQ.glossary), okw = (x, w) => x !== w && !(FQ.areTwins && FQ.areTwins(x, w));
      const cw = words[Math.random() * words.length | 0];
      const check = { w: cw, order: FQ.shuffle([cw, ...FQ.shuffle(all.filter(x => okw(x, cw) && !words.includes(x))).slice(0, 2)]) };
      FQ.ensureState().warmups++;
      // 🔁 one missed word from an earlier warm-up comes back (not on the Dress Rehearsal)
      const checks = [check].concat(!D.rehearsal && FQ.Words ? FQ.Words.checks(1, [cw]) : []);
      R.warm = { stage: 'reps', i: 0, reps, words, flipped: new Set(), check, checks, ci: 0, answered: {}, res: {} };
    }
    const X = R.warm;
    body.style.overflow = 'auto';
    const head = `<div class="warm-head"><div class="wh-steps"><span class="${X.stage === 'reps' ? 'on' : 'done'}">🏋️ ${X.reps.length && X.reps[0].c ? 'Grammar in the Text' : 'Grammar Gym'}</span><span class="${X.stage === 'talk' || X.stage === 'check' ? 'on' : ''}">💬 Test Talk</span></div><span class="wh-time">⏱ about 2 minutes</span></div>`;
    if (X.stage === 'reps' && X.reps.length) {
      const x = X.reps[X.i], S = x.S || FQ.gymSkills[x.k] || { name: 'Skill', icon: '🏋️', tip: '' }, ans = X.answered['g' + X.i];
      const pn = x.c ? x.c.where || (x.c.st ?'stanza ' + x.c.st[0] : 'paragraph ' + x.c.p[0]) : null;
      if (x.c && !x.full) { const ss = R.reader ? [...R.reader.el.querySelectorAll(`.s[data-cr="${x.c.id}"]`)] : []; x.full = ss.length ? ss.map(s => s.textContent.trim()).join(x.c.st ? ' / ' : ' ') : x.c.find; const o = (x.full.match(/“/g) || []).length, cq = (x.full.match(/”/g) || []).length; if (o > cq && x.full.charAt(0) === '“') x.full = x.full.slice(1); else if (cq > o && x.full.slice(-1) === '”') x.full = x.full.slice(0, -1); }
      body.innerHTML = `<div class="warm">${head}
        <div class="gymcard"><div class="gym-top"><span class="gym-skill">${S.icon} ${esc(S.name)}</span><span class="gym-count">${X.i + 1} / ${X.reps.length}</span></div>
          ${x.c ? `<div class="wv-src">📖 From today’s reading, ${pn}:</div><blockquote class="wv-quote rd">${esc(x.full)}</blockquote>` : ''}
          <div class="gym-q rd">${x.c ? esc(x.q) : x.q} <button class="say-btn" data-say aria-label="Read the question and answers aloud">🔊</button></div>
          ${FQ.Coach ? FQ.Coach.warmNote(x, ans) : ''}
          <div class="gym-opts">${x.order.map((o, j) => `<button class="gym-o ${ans != null ? (o.ok ? 'right' : j === ans ? 'wrong' : '') : ''}" data-o="${j}" ${ans != null ? 'disabled' : ''}>${esc(o.t)}</button>`).join('')}</div>
          ${ans != null ? `<div class="gym-why"><b>${x.order[ans].ok ? '💪 Nice rep!' : '🧠 Coach says:'}</b> ${esc(x.why)}${x.co ? '' : `<div class="gym-tip">📌 <b>${esc(S.name.replace(/ \(.*\)$/, ''))} tip:</b> ${esc(S.tip)}</div>`}${x.c ? '<div class="gym-tip">🔍 Spot it again while you read: turn on <b>Craft Lens</b>.</div>' : ''}</div>
            <div class="submitbar"><button class="btn green" data-gnext>${X.i + 1 < X.reps.length ? 'Next ▶' : 'On to Test Talk 💬 ▶'}</button></div>` : ''}
        </div></div>`;
      body.querySelector('[data-say]').onclick = () => FQ.Speech.say((x.c ? x.full + ' ' : '') + strip(x.q.replace('</blockquote>', '. </blockquote>')) + '. ' + x.order.map((o, j) => `${j + 1}: ${o.t}`).join('. '));
      body.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
        const j = +b.dataset.o, ok = x.order[j].ok; X.answered['g' + X.i] = j;
        r.wm = r.wm || [0, 0]; r.wm[1]++; if (ok) r.wm[0]++;
        if (x.co) { FQ.Coach.warmAnswer(x, j, b); dayWarm(body); return; }   // the Skill Coach pays and speaks for its own question
        if (FQ.say) FQ.say((ok ? 'Correct. ' : 'Not quite. ') + x.why);
        r.gym.push({ k: x.k, std: S.std, ok, q: strip(x.q) });
        if (ok) { window.award(Math.round(25 * (FQ.companion && FQ.companion() === 'cat' ? 1.25 : 1)), b, '', 'gym'); window.setStreak(true); } else window.setStreak(false);
        if (x.c) { const g = logState(); g.c['✓' + x.c.id] = g.c['✓' + x.c.id] || (ok ? 1 : 0); }
        dayWarm(body);
      });
      const nx = body.querySelector('[data-gnext]'); if (nx) nx.onclick = () => { if (X.i + 1 < X.reps.length) X.i++; else X.stage = 'talk'; dayWarm(body); };
      return;
    }
    if (X.stage === 'reps') X.stage = 'talk';
    if (X.stage === 'talk') {
      body.innerHTML = `<div class="warm">${head}
        <div class="talk"><h3>💬 Test Talk: words in today’s questions</h3><p class="selcount">Tap each card to flip it. These words glow in the questions, so you can tap them there any time.</p>
          <div class="talk-grid">${X.words.map((w, i) => `<button class="tcard ${X.flipped.has(i) ? 'flip' : ''}" data-f="${i}" aria-label="${esc(w)}: tap to flip"><span class="tw">${esc(w)}</span><span class="td">${esc(FQ.glossary[w] || '')}</span>${FQ.ES ? FQ.ES.card(w) : ''}</button>`).join('')}</div>
          <div class="submitbar"><button class="btn green" data-tcheck ${X.flipped.size < X.words.length ? 'disabled' : ''}>Quick Check ▶</button><span class="selcount">${X.flipped.size}/${X.words.length} flipped</span>${X.flipped.size < X.words.length ? '<button class="btn white small pc-skip" data-tskip>⏩ I know these words: Quick Check</button>' : ''}</div></div></div>`;
      body.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { X.flipped.add(+b.dataset.f); b.classList.add('flip'); const w = X.words[+b.dataset.f]; if (FQ.say) FQ.say(`${w}: ${FQ.glossary[w]}`); if (FQ.settings && FQ.settings.autoSpeak) FQ.Speech.say(`${w}. ${FQ.glossary[w]}`); const n = body.querySelector('.submitbar .selcount'); n.textContent = `${X.flipped.size}/${X.words.length} flipped`; if (X.flipped.size >= X.words.length) body.querySelector('[data-tcheck]').disabled = false; });
      body.querySelector('[data-tcheck]').onclick = () => { X.stage = 'check'; dayWarm(body); };
      { const sk = body.querySelector('[data-tskip]'); if (sk) sk.onclick = () => { X.stage = 'check'; dayWarm(body); }; }
      return;
    }
    if (!X.checks) { X.checks = [X.check]; X.ci = 0; X.res = {}; }   // a warm-up saved before Word Comeback
    const c = X.checks[X.ci], ak = X.ci ? 'c' + X.ci : 'c', ans = X.answered[ak], last = X.ci + 1 >= X.checks.length;
    body.innerHTML = `<div class="warm">${head}
      <div class="gymcard"><div class="gym-top"><span class="gym-skill">💬 Test Talk Check</span><span class="gym-count">${X.ci + 1} / ${X.checks.length}</span></div>
        ${FQ.Words ? FQ.Words.tag(c) : ''}<div class="gym-q">Which test word means: <b>${esc(FQ.glossary[c.w])}</b> <button class="say-btn" data-say aria-label="Read aloud">🔊</button></div>
        <div class="gym-opts">${c.order.map((t, j) => `<button class="gym-o ${ans != null ? (t === c.w ? 'right' : j === ans ? 'wrong' : '') : ''}" data-o="${j}" ${ans != null ? 'disabled' : ''}>${esc(t)}</button>`).join('')}</div>
        ${ans != null && FQ.Words ? FQ.Words.after(c, c.order[ans] === c.w, X.res[ak]) : ''}
        ${ans != null ? `<div class="submitbar"><button class="btn green" data-cnext>${last ? `Warm-Up done! ${L.passages.length ? 'Start Reading 📖' : 'Start Practice 🎯'} ▶` : 'Next ▶'}</button></div>` : ''}</div></div>`;
    body.querySelector('[data-say]').onclick = () => FQ.Speech.say('Which test word means: ' + FQ.glossary[c.w] + '. ' + c.order.map((t, j) => `${j + 1}: ${t}`).join('. '));
    body.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
      const j = +b.dataset.o, ok = c.order[j] === c.w; X.answered[ak] = j;
      if (FQ.Words) X.res[ak] = FQ.Words.answer(c.w, ok);
      r.talk.push({ w: c.w, ok }); if (ok) window.award(Math.round(15 * (FQ.companion && FQ.companion() === 'cat' ? 1.25 : 1)), b, '', 'talk');
      dayWarm(body);
    });
    const nx = body.querySelector('[data-cnext]'); if (nx) nx.onclick = () => { if (!last) { X.ci++; dayWarm(body); return; } X.stage = 'done'; window.setPhase(L.passages.length ? 'read' : 'practice'); };
  }

  /* ---------- Read step side panel extras ---------- */
  function readSideHTML(L) {
    const D = L.day, hasWeave = (L.passages || []).some(p => W().words[p] || W().craft[p]);
    return `${D && D.recap ? `<div class="scard wv-recap"><h3>⏪ Quick recap</h3><p>${esc(D.recap)}</p></div>` : ''}
      ${hasWeave && on() && !D ? `<div class="scard wv-how"><h3>🧭 Learn as you read</h3><ul><li>📖 Tap a <span class="wv-demo">dotted word</span> to see what it means here.</li><li>🔍 Turn on <b>Craft Lens</b> (top of the passage) to see grammar and craft in action. Each one has a quick “Try it.”</li><li>💬 Glowing words in the questions are Forward test words. Tap them too.</li></ul></div>` : ''}`;
  }

  /* ---------- Teacher View card ---------- */
  function teacherHTML() {
    const g = logState(), S = FQ.state;
    const ph = k => /^[wctq]\d+$/.test(k);   // placeholders: a progress code carries counts, not the word lists
    const wk = Object.keys(g.w), words = wk.filter(k => k.indexOf('💬') !== 0 && !ph(k)), tt = wk.filter(k => k.indexOf('💬') === 0).map(k => k.replace('💬', ''));
    const ck = Object.keys(g.c).filter(k => k[0] !== '✓'), crafts = ck.map(findCraft).filter(Boolean);
    const teach = Object.keys(g.t), quick = Object.keys(g.q);
    const nW = wk.length, nC = ck.length;
    const items = FQ.lessons.flatMap(L => L.items);
    const nameOf = id => { const it = items.find(i => i.id === id); return it ? `${id.split('-')[0].replace('L', 'S')} · ${it.skill}` : id; };
    const daysDone = (FQ.days || []).filter(dayDone).map(d => d.n);
    const any = nW || nC || teach.length || quick.length || g.tr.n || daysDone.length;
    // 📅 Daily Plan progress + the Dress Rehearsal result (first try, its own questions only)
    const reh = (FQ.days || []).find(d => d.rehearsal), rr = reh && S.results[reh.L];
    const rehRecs = reh && rr ? reh.items.map(id => rr.items[id]).filter(x => x && x.status !== 'retry') : [];
    const rehOk = rehRecs.filter(x => x.status === 'ok').length;
    const plan = FQ.days ? `<div class="tv-card wv-tvplan" style="margin-bottom:14px"><h4>📅 Daily Plan: ${daysDone.length} of ${FQ.days.length} days done</h4>
      <div class="wv-tvdays">${FQ.days.map(d => `<span class="${daysDone.indexOf(d.n) >= 0 ? 'done' : ''}" title="Day ${d.n}: ${esc(strip(dayTitle(d)))}${dayPart(d) && !d.rehearsal ? ' · ' + esc(dayPart(d)) : ''}">${d.n}</span>`).join('')}</div>
      ${reh ? `<p style="margin:8px 0 0"><b>🎭 Dress Rehearsal (Day ${reh.n}):</b> ${rehRecs.length ? `${rehOk}/${rehRecs.length} right on the first try (${Math.round(rehOk / rehRecs.length * 100)}%), answered in Test-Day Mode${dayDone(reh) ? '' : ', not finished yet'}.` : 'not started yet.'}</p>` : ''}</div>` : '';
    return plan + `<div class="tv-card" style="margin-bottom:14px"><h4>📘 Learning Built Into the Texts</h4>
      ${!any ? '<p><small>Nothing opened yet. Students see Word Help, the Craft Lens, Test Talk words, and 📘 Teach me while they read and answer.</small></p>' : `
      <div class="stat-row" style="margin:6px 0 10px">
        <div class="stat"><big>${nW}</big>words looked up (passage + Test Talk)</div>
        <div class="stat"><big>${nC}</big>Craft Lens lessons opened</div>
        <div class="stat"><big>${g.tr.n ? `${g.tr.ok}/${g.tr.n}` : '—'}</big>Craft “Try it” right</div>
        <div class="stat"><big>${teach.length}</big>📘 Teach me used</div>
        <div class="stat"><big>${quick.length}</big>quick lessons after a miss</div></div>
      ${words.length ? `<p><b>📖 Words looked up:</b> ${words.map(esc).join(', ')}</p>` : ''}
      ${tt.length ? `<p><b>💬 Test Talk tapped:</b> ${tt.map(esc).join(', ')}</p>` : ''}
      ${crafts.length ? `<p><b>🔍 Craft skills opened:</b> ${[...new Set(crafts.map(c => c.name))].map(esc).join(', ')}</p>` : ''}
      ${teach.filter(k => !ph(k)).length ? `<p><b>📘 Asked to be taught (before answering):</b> ${teach.filter(k => !ph(k)).map(id => esc(nameOf(id))).join(', ')}</p>` : ''}
      ${quick.filter(k => !ph(k)).length ? `<p><b>Quick lessons opened after a miss:</b> ${quick.filter(k => !ph(k)).map(id => esc(nameOf(id))).join(', ')}</p>` : ''}
      ${g.fromCode ? '<p class="selcount">Loaded from a progress code: totals are kept, but the word lists start fresh.</p>' : ''}`}
      <p class="selcount" style="margin:6px 0 0">Teach me is free on purpose, so students use it. A question answered after Teach me still counts; it is just listed here so you can see who needed the lesson.</p></div>`;
  }

  return { rehearsalHTML, playable, decorate, sync, setRange, teachHTML, quickHTML, bindItem, termPop, terms, termsIn, startDay, nextDay, dayDone, dayTitle, dayPart, planHTML, bindPlan, dayWarm, readSideHTML, teacherHTML, log, logState, close, locked };
})();
