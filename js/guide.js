/* Forward Quest — student guidance: How-to-Play help, first-run welcome, and a one-line "what to do now" tip for every lesson step. */
window.FQ = window.FQ || {};

FQ.phaseTips = {
  warm: { t: 'Warm-Up', d: 'Answer 4 quick grammar questions, then learn today’s 6 test words. About 3 minutes.' },
  learn: { t: 'Learn', d: 'Read the mini-lesson cards. Press Next ▶ to flip through, then try the quick check.' },
  read: { t: 'Read', d: 'Read the passage on the left. Try one strategy card on the right. Highlight clues as you go. They stay for Practice!' },
  practice: { t: 'Practice', d: 'Answer like it’s the real test: choose your answer, press ✔ Check Answer, then Next Question ▶. Stuck? Press 📘 Teach me (it’s free).' },
  practiceW: { t: 'Write', d: 'Question 1 is the short write: follow the tabs 1. Decode → 2. Plan → 3. Draft → 4. Score It. Then answer the quick language questions.' },
  results: { t: 'Results', d: 'See how you did, open your Critter Boxes, and copy your new save code. Under 80%? Beat the Rematch to unlock games & the Shop.' },
  game: { t: 'Bonus Game', d: 'Your reward! A 2-minute game using this session’s questions. Answers you got right in the lesson give you power-ups.' },
  dayWarm: { t: 'Warm-Up', d: 'Answer 2 grammar questions about sentences from today’s reading, then meet the test words in today’s questions. About 2 minutes.' },
  dayWarmGym: { t: 'Warm-Up', d: 'Answer 2 quick grammar questions, then meet the test words in today’s questions. About 2 minutes.' },
  dayRead: { t: 'Read', d: 'Read the part of the text for today. Tap a dotted word for help. Turn on 🔍 Craft Lens to see grammar in action. Highlight clues as you go.' },
  dayPractice: { t: 'Practice', d: 'Answer like it’s the real test. Stuck? Press 📘 Teach me for a quick lesson (it’s free). Glowing words are test words: tap them.' },
  // Test-Day Mode on a Daily Plan day (always on for the Dress Rehearsal): no word help, lens or lessons
  dayTestRead: { t: 'Read', d: 'Test-Day Mode is on, so there is no word help today. Read carefully and highlight clues as you go.' },
  dayTestPractice: { t: 'Practice', d: 'Answer like it’s the real test: no lessons or hints today. Go back to the text to prove each answer. Coaching appears after you check.' }
};

FQ.phaseTipHTML = (L, phase, next) => {
  const tk = L.day && FQ.state.testMode && (phase === 'read' || phase === 'practice') && !L.writeDay ? (phase === 'read' ? 'dayTestRead' : 'dayTestPractice') : null;
  const dk = tk || (L.day && phase === 'warm' && L.day.gym ? 'dayWarmGym' : L.day && FQ.phaseTips['day' + phase.charAt(0).toUpperCase() + phase.slice(1)] ? 'day' + phase.charAt(0).toUpperCase() + phase.slice(1) : null);   // Daily Plan wording
  const T = FQ.phaseTips[dk || (phase === 'practice' && L.writeDay ? 'practiceW' : phase)]; if (!T) return '';
  const nextLbl = next ? { learn: 'Learn', read: 'Read', practice: 'Practice', results: 'Results', game: 'Bonus Game' }[next] : '';
  return `<div class="phase-tip" role="note" title="${T.d.replace(/"/g, '&quot;')}"><span class="pt-t">👉 ${T.t}:</span> <span class="pt-d">${T.d}</span>${next ? `<button class="pt-next" data-ph-next="${next}">Next step: ${nextLbl} ▶</button>` : ''}</div>`;
};

FQ.showHelp = (welcome) => {
  const back = document.createElement('div'); back.className = 'modal-back';
  const card = (e, t, d) => `<div class="hp-card"><div class="hp-e">${e}</div><div><b>${t}</b><p>${d}</p></div></div>`;
  back.innerHTML = `<div class="modal help" role="dialog" aria-modal="true" aria-labelledby="hp-h" style="max-width:820px">
    <button class="btn small white closex" data-close aria-label="Close">✕</button>
    <h2 id="hp-h">${welcome ? `👋 Welcome, ${FQ.esc(FQ.state.player || 'Player')}!` : '❓ How to Play'}</h2>
    <p class="hp-sub">Forward Quest gets you ready for the Grade 8 ELA Forward Exam, one short session at a time.</p>
    <div class="hp-grid">
      ${card('📅', '1. Tap today’s day', 'Open <b>Sessions</b>. The <b>Daily Plan</b> at the top shows today’s day (📌). Each day takes about 10 minutes. Full sessions are below it.')}
      ${card('🪜', '2. Follow the steps', 'Warm-Up → Read → Practice → Results. The yellow 👉 tip at the top always tells you what to do next.')}
      ${card('🎯', '3. Practice like the real test', 'Cross out wrong answers with ✕, highlight proof in the passage, and press ▶ to hear text read aloud.')}
      ${card('🔓', '4. Learn first, then play', (FQ.Rewards && FQ.Rewards.mode() === 'full') ? 'Right on the <b>first try</b> = the most coins. ⭐ Stars come from finishing sessions with 80%+. Spend coins in the <b>Shop</b>.' : 'You earn coins & ⭐ stars all the time. <b>Games and the Shop unlock</b> when you finish a session with <b>80%+ on the first try</b> (or beat the Rematch).')}
      ${card('🐾', '5. Collect critters', 'Finishing sessions earns Critter Boxes. Pick a critter as your <b>Buddy</b> and it gives you a hint each session.')}
      ${card('🔑', '6. Save your progress', 'It saves to your slot on this Chromebook. Every Results page also gives you a <b>new save code</b>. Copy it and replace your old one to keep playing on any computer.')}
    </div>
    <p class="hp-foot">🎯 <b>Test Mode</b> (top right) turns off hints so practice feels like the real exam. ♿ has text size, read-aloud speed, and other comfort settings.</p>
    <div style="text-align:center"><button class="btn yellow big" data-close>${welcome ? 'Let’s go! ▶' : 'Got it!'}</button></div>
  </div>`;
  document.body.appendChild(back);
  const close = () => { back.remove(); document.removeEventListener('keydown', esc); };
  const esc = e => { if (e.key === 'Escape') close(); };
  back.addEventListener('click', e => { if (e.target === back || e.target.closest('[data-close]')) close(); });
  document.addEventListener('keydown', esc);
  setTimeout(() => { const b = back.querySelector('.btn.yellow'); if (b) b.focus(); }, 50);
};

// first-time welcome (once per player/slot)
FQ.welcome = () => { const S = FQ.state; if (S.seenHelp || !S.player) return; S.seenHelp = true; if (S.slot && FQ.Slots) FQ.Slots.save(); setTimeout(() => FQ.showHelp(true), 250); };

// Esc closes the top-most pop-up window everywhere (some windows didn't listen for it)
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const all = document.querySelectorAll('.modal-back'); const top = all[all.length - 1];
  if (top && !top.hasAttribute('data-noesc')) { const x = top.querySelector('[data-close]'); if (x) x.click(); else top.remove(); }
});

/* Home screen: scale the whole title/menu block to fit any window (phone to 4K, any browser, any zoom) */
FQ.fitHome = () => {
  const wrap = document.querySelector('.home-wrap'), inner = wrap && wrap.querySelector('.home-inner'); if (!inner) return;
  wrap.classList.remove('scroll'); inner.style.transform = 'none';
  const aw = wrap.clientWidth, ah = wrap.clientHeight, w = inner.offsetWidth, h = inner.offsetHeight;
  if (!w || !h || !aw || !ah) return;
  let sc = Math.min(aw * .96 / w, ah * .94 / h, 1);          // fit with a small margin; never enlarge
  if (sc < .62) { wrap.classList.add('scroll'); return; }   // tiny windows: scroll instead of shrinking to unreadable
  inner.style.transform = `scale(${sc.toFixed(3)})`;
};
(() => { let t; const run = () => { clearTimeout(t); t = setTimeout(() => FQ.fitHome && FQ.fitHome(), 60); };
  window.addEventListener('resize', run); window.addEventListener('orientationchange', run);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
  window.addEventListener('load', run); })();
