/* Forward Quest — Accessibility: settings panel, live announcements, keyboard shortcuts.
   Settings last for this tab only (nothing is saved on shared Chromebooks). */
window.FQ = window.FQ || {};

FQ.settings = {
  text: 1,                 // 1, 1.15, 1.3
  readable: false,         // readable font + extra spacing
  contrast: false,         // high contrast
  motion: window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches,  // reduce motion
  relaxed: false,          // bonus games: more time, slower pace
  keys: true,              // number keys pick answers
  autoSpeak: false,        // read questions, choices, and feedback aloud automatically
  spanish: (() => { try { return localStorage.getItem('fq-es') === '1'; } catch (e) { return false; } })()   // 🌎 Spanish word help (saved)
};
FQ.pace = () => FQ.settings.relaxed ? .7 : 1;           // multiply speeds by this
FQ.gameSeconds = s => Math.round(s * (FQ.settings.relaxed ? 1.5 : 1));

FQ.applySettings = () => {
  const S = FQ.settings, b = document.body;
  b.classList.toggle('a11y-readable', S.readable);
  b.classList.toggle('a11y-contrast', S.contrast);
  b.classList.toggle('a11y-motion', S.motion);
  document.documentElement.style.setProperty('--zoom', S.text);
  b.classList.toggle('a11y-zoom', S.text !== 1); if (FQ.fitHome) setTimeout(FQ.fitHome, 30);
};

/* screen-reader announcements */
FQ.say = msg => {
  let r = document.getElementById('sr-live');
  if (!r) { r = document.createElement('div'); r.id = 'sr-live'; r.className = 'sr-only'; r.setAttribute('aria-live', 'polite'); r.setAttribute('role', 'status'); document.body.appendChild(r); }
  r.textContent = ''; setTimeout(() => { r.textContent = msg; }, 30);
};

FQ.showAccess = () => {
  const S = FQ.settings;
  const back = document.createElement('div'); back.className = 'modal-back';
  const row = (k, icon, name, desc, ctl) => `<div class="acc-row"><div class="acc-ic">${icon}</div><div class="acc-tx"><b>${name}</b><small>${desc}</small></div>${ctl}</div>`;
  const sw = k => `<button class="acc-sw ${S[k] ? 'on' : ''}" role="switch" aria-checked="${!!S[k]}" data-k="${k}"><i></i><span class="sr-only">${k}</span></button>`;
  back.innerHTML = `<div class="modal acc" role="dialog" aria-modal="true" aria-labelledby="acc-h">
    <div class="mhead"><h2 id="acc-h">♿ Accessibility & Comfort</h2><button class="btn small white x" data-close>✕ Close</button></div>
    ${row('text', '🔠', 'Text size', 'Make everything bigger.', `<div class="acc-seg" role="radiogroup" aria-label="Text size">${[[1, 'A'], [1.15, 'A+'], [1.3, 'A++']].map(([v, l]) => `<button role="radio" aria-checked="${S.text === v}" class="${S.text === v ? 'on' : ''}" data-text="${v}">${l}</button>`).join('')}</div>`)}
    ${row('readable', '📖', 'Readable font', 'A plain font with extra space between letters, words, and lines. Helpful for dyslexia.', sw('readable'))}
    ${row('contrast', '🌓', 'High contrast', 'Stronger colors and borders.', sw('contrast'))}
    ${row('motion', '🧘', 'Reduce motion', 'Turns off bouncing, confetti, and moving effects.', sw('motion'))}
    ${row('relaxed', '🐢', 'Relaxed games', 'Bonus games get 50% more time and move slower.', sw('relaxed'))}
    ${row('autoSpeak', '🔊', 'Auto read-aloud', 'Reads each question, its answer choices, and the feedback out loud for you, without pressing ▶.', sw('autoSpeak'))}
    ${row('spanish', '🌎', 'Spanish word help · Ayuda en español', 'Adds Spanish to Test Talk words and Word Help. Agrega español a las palabras de Test Talk y a la ayuda de palabras.', sw('spanish'))}
    ${row('keys', '⌨️', 'Keyboard shortcuts', 'Press 1, 2, 3, or 4 to pick an answer in games, Grammar Gym, and Test Talk. Tab moves between buttons; Esc closes windows.', sw('keys'))}
    <div class="acc-note">🔊 <b>Read Aloud</b> is on the ▶ button in every passage and question, plus the 🔊 buttons in Grammar Gym and Test Talk. Other tools: Magnifier, Line Guide, Masking, Highlighter, and Notepad live in the toolbar above every question.</div>
  </div>`;
  document.body.appendChild(back);
  const close = () => { back.remove(); const ab = document.getElementById('access-btn'); if (ab && ab.offsetParent) ab.focus(); };
  back.addEventListener('click', e => { if (e.target === back || e.target.closest('[data-close]')) close(); });
  back.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = b.dataset.k; S[k] = !S[k]; if (k === 'autoSpeak' && !S[k] && FQ.Speech && FQ.Speech.stop) FQ.Speech.stop(); if (k === 'spanish' && FQ.ES) FQ.ES.save(S[k]); b.classList.toggle('on', S[k]); b.setAttribute('aria-checked', S[k]); FQ.applySettings(); FQ.say(`${k} ${S[k] ? 'on' : 'off'}`); });
  back.querySelectorAll('[data-text]').forEach(b => b.onclick = () => { S.text = +b.dataset.text; back.querySelectorAll('[data-text]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); FQ.applySettings(); });
  back.querySelector('[data-close]').focus();
};

/* number keys pick answers in quick-answer screens */
document.addEventListener('keydown', e => {
  if (!FQ.settings.keys || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target; if (t && (t.matches('input,textarea,select') || t.isContentEditable)) return;
  const n = '1234'.indexOf(e.key); if (n < 0) return;
  const sets = ['.gym-o', '.rm-o', '.chest3d', '.gans button', '.tqa button'];
  for (const sel of sets) {
    const list = [...document.querySelectorAll(sel)].filter(b => b.offsetParent && !b.disabled);
    if (list.length) { if (list[n]) { e.preventDefault(); list[n].click(); } return; }
  }
});

/* wrap toast + confetti so they respect settings and reach screen readers */
(() => {
  const toast = FQ.toast, confetti = FQ.confetti;
  FQ.toast = (msg, ms) => { FQ.say(msg); return toast(msg, ms); };
  FQ.confetti = n => { if (FQ.settings.motion) return; return confetti(n); };
})();

document.addEventListener('DOMContentLoaded', () => {
  const hud = document.querySelector('.hud');
  if (hud && !document.getElementById('access-btn')) {
    const b = document.createElement('button'); b.id = 'access-btn'; b.className = 'mode-btn access-btn'; b.title = 'Accessibility & comfort settings';
    b.setAttribute('aria-label', 'Accessibility and comfort settings'); b.innerHTML = '♿ <span class="lbl">Access</span>';
    b.onclick = FQ.showAccess; hud.insertBefore(b, document.getElementById('mode-btn'));
  }
  if (!document.querySelector('.skip-link')) {
    const s = document.createElement('a'); s.href = '#main'; s.className = 'skip-link'; s.textContent = 'Skip to main content';
    document.body.prepend(s);
  }
  const m = document.getElementById('main'); if (m) m.setAttribute('tabindex', '-1');
  FQ.applySettings();
});
