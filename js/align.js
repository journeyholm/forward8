/* Forward Quest — Alignment helpers
   • FQ.ES: 🌎 Spanish word help (switch in ♿ Access). Adds Spanish to Test Talk cards, Test Talk words in
     questions, and passage Word Help. Saved on this computer. Uses FQ.esWords (js/data/spanish.js).
   • FQ.Align.blueprintHTML(): Teacher View card comparing the game's practice questions with
     DPI's Grade 8 ELA blueprint (points per reporting category, 52 total). */
window.FQ = window.FQ || {};

FQ.ES = (() => {
  const KEY = 'fq-es', esc = s => FQ.esc(s);
  const on = () => !!(FQ.settings && FQ.settings.spanish);
  const load = () => { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } };
  const save = v => { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) { } };
  const D = () => FQ.esWords || { terms: {}, words: {} };
  const sayBtn = (w, m) => `<button class="say-btn es-say" data-es-say="${esc(w + '. ' + m)}" aria-label="Escuchar en español">🔊 español</button>`;
  // a Test Talk card (inside a button, so no speaker button here)
  function card(term) { const e = on() && D().terms[term]; return e ? `<span class="td es-td" lang="es">🌎 <b>${esc(e[0])}</b>: ${esc(e[1])}</span>` : ''; }
  // a Test Talk word tapped inside a question
  function term(t) { const e = on() && D().terms[t]; return e ? `<p class="es-line wv-read" lang="es">🌎 <b>${esc(e[0])}</b>: ${esc(e[1])} ${sayBtn(e[0], e[1])}</p>` : ''; }
  // passage Word Help (only called when the word is NOT locked)
  function word(w) { const e = on() && D().words[w]; return e ? `<p class="es-line wv-read" lang="es">🌎 <b>${esc(e[0])}</b>: ${esc(e[1])} ${sayBtn(e[0], e[1])}</p>` : ''; }
  // read Spanish aloud with a Spanish voice if this computer has one
  function say(text) {
    if (!('speechSynthesis' in window)) return FQ.toast('Read aloud is not available on this computer.');
    const v = speechSynthesis.getVoices().filter(x => /^es/i.test(x.lang));
    if (!v.length) return FQ.toast('🌎 This computer has no Spanish voice. / Esta computadora no tiene voz en español.');
    if (FQ.Speech && FQ.Speech.stop) FQ.Speech.stop(true);
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.voice = v.find(x => /es-(US|MX|419)/i.test(x.lang)) || v[0]; u.lang = u.voice.lang; u.rate = .9;
    speechSynthesis.speak(u);
  }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-es-say]'); if (!b) return; e.preventDefault(); e.stopPropagation(); say(b.dataset.esSay); }, true);
  // the yellow direction bar, and the 4 traps (trap cards and the Trap Guide)
  function tip(key) { const t = on() && D().tips && D().tips[key]; return t ? `<span class="pt-es" lang="es">🌎 ${esc(t)}</span>` : ''; }
  function trap(code, full) { const e = on() && D().traps && D().traps[code]; return e ? `<p class="es-line" lang="es">🌎 <b>Trampa: ${esc(e[0])}.</b> ${full ? esc(e[1]) + ' <b>Cómo vencerla:</b> ' : ''}${esc(e[2])}</p>` : ''; }
  return { on, load, save, card, term, word, say, tip, trap };
})();

FQ.Align = (() => {
  // DPI, "Wisconsin Forward Exam English Language Arts Blueprint Grades 3–8": possible points (52 total)
  const DPI = ['6–12', '4–10', '4–6', '10–18', '4–8', '4–6'];
  function blueprintHTML() {
    const items = FQ.lessons.filter(L => L.ready).flatMap(L => L.items);
    const rows = FQ.categories.map((C, i) => { const n = items.filter(it => C.test(it.standard)).length; return `<tr><td>${FQ.esc(C.name)}</td><td>${DPI[i] || '—'}</td><td>${n}</td></tr>`; }).join('');
    return `<div class="tv-card al-card"><h4>📐 Practice vs. DPI’s Blueprint</h4>
      <table class="al-tbl"><tr><th>Reporting category</th><th>Points on the real test (of 52)</th><th>Questions in this game</th></tr>${rows}</table>
      <p class="selcount">Source: DPI’s Grade 8 ELA blueprint. Reading = 24 points, Writing/Language = 28. The 2 short writes (3 points each) count in Text Types. Grammar Gym warm-ups add extra conventions and language practice. Question counts include ★ Bonus questions and short writes.</p></div>`;
  }
  return { blueprintHTML };
})();

/* Balance where the right answer sits in TEACHER-MADE questions (Sessions 13+ and ★ Bonus questions).
   Many had the right answer as choice a. DPI-based and Writable-based questions keep their published order.
   Choices are rotated (relative order kept) to a spot picked from the question's id, so it is the same on every visit and has no a-b-c-d pattern. Part B evidence and hot text stay
   in passage order. Skips any question whose choices say both / all / none / neither. */
FQ.balanceChoices = () => {
  if (FQ.balanceChoices.done) return; FQ.balanceChoices.done = true;
  const moved = [], hash = s => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 100003; return h; };
  const rotate = (arrs, r) => arrs.forEach(a => { if (a && r) a.push(...a.splice(0, r)); });
  const plain = t => FQ.stripHTML(String(t || '')).trim();
  FQ.lessons.forEach(L => L.items.forEach(it => {
    if (!(L.num >= 13 || it.bonus) || it.keepOrder) return;
    const doOpts = (opts, tag) => {
      if (!opts || opts.length < 3 || opts.some(o => /^(both|all|none|neither)\b/i.test(plain(o.t)))) return;
      const n = opts.length, cur = opts.findIndex(o => o.correct), target = hash(it.id + tag) % n;
      const r = (cur - target + n) % n; if (r) { rotate([opts], r); moved.push(it.id + tag); }
    };
    if (it.type === 'single' || it.type === 'multi') doOpts(it.options, '');
    if (it.type === 'ebsr') doOpts(it.parts[0].options, ' Part A');
    if (it.type === 'dropdown') it.segments.forEach((s, j) => {
      if (typeof s !== 'object' || s.options.length < 3) return;
      const n = s.options.length, target = hash(it.id + ':' + j) % n, r = (s.correct - target + n) % n;
      if (r) { rotate([s.options, s.why, s.traps], r); s.correct = target; moved.push(it.id + ' blank ' + (j + 1)); }
    });
  }));
  FQ.balanceChoices.moved = moved;
};
FQ.balanceChoices();
// shorter names for the Daily Plan tiles, so they aren't cut off (the full name still shows on hover and in the session)
(FQ.lessons.find(l => l.id === 'L12') || {}).dayTitle = 'Open Boat Short Write';
