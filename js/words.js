/* Forward Quest — 🔁 Word Comeback: missed Test Talk words come back in later warm-ups.
   FQ.state.words = { word: { n: right answers since the miss, due: warm-up number when it comes back, m: total misses } }
   A miss puts the word on the list for the NEXT warm-up. Right twice on a comeback = mastered (off the list). */
FQ.Words = (() => {
  const S = () => { const s = FQ.ensureState(); s.words = s.words || {}; return s; };
  const esc = s => FQ.esc(s);
  const save = () => { if (FQ.state.slot && FQ.Slots) FQ.Slots.save(); };
  const twin = (x, w) => x === w || (FQ.areTwins && FQ.areTwins(x, w));

  // a missed word joins the list (or goes back to the start); a comeback answered right counts toward mastery
  function answer(w, ok) {
    const s = S(), x = s.words[w];
    if (!ok) { s.words[w] = { n: 0, due: (s.warmups || 0) + 1, m: ((x && x.m) || 0) + 1 }; save(); return 'missed'; }
    if (!x) return '';
    x.n++;
    if (x.n >= 2) { delete s.words[w]; save(); return 'mastered'; }
    x.due = (s.warmups || 0) + 2; save(); return 'again';
  }
  // up to k words due now, skipping the ones already in today's check
  function due(k, skip) {
    const s = S(), now = s.warmups || 0;
    return Object.keys(s.words).filter(w => FQ.glossary[w] && s.words[w].due <= now && !(skip || []).includes(w))
      .sort((a, b) => s.words[a].due - s.words[b].due).slice(0, k);
  }
  // a check card for a comeback word: the word + 3 other test words
  function checks(k, skip) {
    const all = Object.keys(FQ.glossary);
    return due(k, skip).map(w => ({ w, back: true, order: FQ.shuffle([w, ...FQ.shuffle(all.filter(x => !twin(x, w))).slice(0, 3)]) }));
  }
  const list = () => Object.keys(S().words).filter(w => FQ.glossary[w]);

  // shown on the check card: before answering (comeback label) and after answering (the meaning, so a miss teaches)
  function tag(c) { return c && c.back ? `<span class="wd-tag">🔁 Word Comeback: you missed this one before</span>` : ''; }
  function after(c, ok, res) {
    if (!c) return '';
    if (ok && res === 'mastered') return `<div class="wd-fb wd-good">🏅 <b>Word mastered!</b> “${esc(c.w)}” is off your list.</div>`;
    if (ok && c.back) return `<div class="wd-fb wd-good">💪 Nice! Get “${esc(c.w)}” right one more time to master it.</div>`;
    if (ok) return '';
    return `<div class="wd-fb">📌 <b>${esc(c.w)}</b>: ${esc(FQ.glossary[c.w])}${FQ.ES && FQ.ES.on() && FQ.ES.term ? FQ.ES.term(c.w) : ''}<br><small>🔁 It will come back in a later warm-up.</small></div>`;
  }

  // Study Vault: the student's own list
  function vaultHTML() {
    const ws = list(), s = S();
    if (!ws.length) return `<div class="panel wd-vault"><h3 class="rh">🔁 My Words</h3><p class="selcount">No words to practice right now. Miss a Test Talk word in a warm-up and it shows up here until you master it.</p></div>`;
    return `<div class="panel wd-vault"><h3 class="rh">🔁 My Words <small>${ws.length} to practice</small></h3>
      <p class="selcount">These come back in your warm-ups. Get each one right 2 times to master it.</p>
      <div class="wd-list">${ws.map(w => `<div class="wd-row"><b>${esc(w)}</b><span>${esc(FQ.glossary[w])}</span><span class="wd-dots" title="${s.words[w].n} of 2 right">${s.words[w].n >= 1 ? '●' : '○'}${'○'}</span>${FQ.ES && FQ.ES.on() && FQ.ES.term ? FQ.ES.term(w) : ''}</div>`).join('')}</div></div>`;
  }
  // Teacher View line
  function teacherLine() {
    const ws = list(); return ws.length ? `<p style="margin:6px 0 0"><b>🔁 Words still coming back:</b> ${ws.map(esc).join(', ')}</p>` : '';
  }
  return { answer, due, checks, list, tag, after, vaultHTML, teacherLine };
})();
