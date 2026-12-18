/* Forward Quest — passage reader with test-style tools
   Read Aloud (Web Speech API), 4-color highlighter + eraser, sticky notes,
   line reader (focus mask), text size. Nothing is saved after the tab closes. */
window.FQ = window.FQ || {};

FQ.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
FQ.stripHTML = s => { const d = document.createElement('div'); d.innerHTML = s; return d.textContent; };

/* ---------------- Speech (shared by reader + question read-aloud) ---------------- */
FQ.Speech = {
  rate: 1, queue: [], idx: 0, active: false, onSentence: null, onDone: null, voice: null,
  supported: 'speechSynthesis' in window,
  pickVoice() {
    if (!this.supported) return null;
    const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang));
    this.voice = vs.find(v => /Google US English/i.test(v.name)) || vs.find(v => /en-US/i.test(v.lang) && /natural|google|samantha|aria|jenny/i.test(v.name)) || vs.find(v => /en-US/i.test(v.lang)) || vs[0] || null;
    return this.voice;
  },
  /* items: [{text, el}] — each spoken as its own utterance (avoids Chrome's long-utterance cutoff) */
  play(items, startAt = 0, onSentence, onDone) {
    if (!this.supported) { FQ.toast('Read Aloud is not supported in this browser.'); return; }
    const prev = this.onSentence; this.stop(true); if (prev) prev(null);
    this.queue = items; this.idx = startAt; this.active = true; this.onSentence = onSentence; this.onDone = onDone;
    if (!this.voice) this.pickVoice();
    this._next();
  },
  _next() {
    if (!this.active) return;
    if (this.idx >= this.queue.length) { this.active = false; this.onSentence && this.onSentence(null); this.onDone && this.onDone(); return; }
    const it = this.queue[this.idx];
    const u = new SpeechSynthesisUtterance(it.text);
    u.rate = this.rate; if (this.voice) u.voice = this.voice; u.lang = 'en-US';
    u.onend = () => { if (!this.active) return; this.idx++; this._next(); };
    u.onerror = (e) => { if (e.error === 'interrupted' || e.error === 'canceled') return; this.idx++; this._next(); };
    this.onSentence && this.onSentence(it, this.idx);
    speechSynthesis.speak(u);
  },
  pause() { this.active = false; if (this.supported) speechSynthesis.cancel(); },   // resume restarts the current sentence
  resume() { if (!this.queue.length) return; this.active = true; this._next(); },
  stop(silent) { this.active = false; if (this.supported) speechSynthesis.cancel(); if (!silent) { this.onSentence && this.onSentence(null); } this.queue = []; this.idx = 0; },
  say(text) { this.play([{ text }], 0, null, null); }
};
if (FQ.Speech.supported) { speechSynthesis.onvoiceschanged = () => FQ.Speech.pickVoice(); }

/* ---------------- Reader (passage pane only; the Forward Simulator toolbar drives it) ---------------- */
FQ.Reader = {
  hlCount: 0,          // total highlight actions (used by Evidence Lock)
  build(passageIds) {
    const R = { active: 0 };
    const el = document.createElement('div');
    el.className = 'reader';
    const multi = passageIds.length > 1;
    el.innerHTML = `${multi ? `<div class="rtabs">${passageIds.map((id, i) => `<button class="rtab ${i === 0 ? 'on' : ''}" data-tab="${i}">Passage ${i + 1}: ${FQ.esc(FQ.passages[id].title)}</button>`).join('')}</div>` : ''}
      <div class="rscroll"></div>`;
    const scroll = el.querySelector('.rscroll');
    let wid = 0, sid = 0;

    function splitSentences(t) {
      const prot = t.replace(/\b(Mr|Mrs|Ms|Dr|St|vs)\./g, '$1§');
      const parts = prot.match(/[^.!?]+(?:[.!?]+["”’)]*)+\s*|[^.!?]+$/g) || [prot];
      return parts.map(s => s.replace(/§/g, '.'));
    }
    function wordsHTML(text, whole) {
      const sents = whole ? [text] : splitSentences(text);
      return sents.map(s => {
        const ws = s.trim().split(/\s+/).filter(Boolean).map(w => `<span class="w" data-w="${wid++}">${FQ.esc(w)}</span>`).join(' ');
        return `<span class="s" data-s="${sid++}">${ws}</span>`;
      }).join(' ');
    }
    const articles = passageIds.map((pid, ai) => {
      const P = FQ.passages[pid];
      const art = document.createElement('article');
      art.className = 'passage' + (P.poem ? ' poem' : '');
      art.dataset.pid = pid;
      if (ai > 0) art.classList.add('hidden');
      let html = `<h1>${FQ.esc(P.title)}</h1>${P.author ? `<div class="byline">by ${FQ.esc(P.author)}</div>` : ''}`;
      let pn = 0, ln = 0;
      for (const b of P.blocks) {
        if (b.h) { html += `<h3>${wordsHTML(b.h, true)}</h3>`; continue; }
        if (b.lines) {           // poem stanza: every line is its own read-aloud unit; line numbers every 5
          html += `<div class="stanza">${b.label ? `<div class="stz">${FQ.esc(b.label)}</div>` : ''}${b.lines.map(l => { ln++; return `<div class="pline"><span class="ln">${ln % 5 === 0 ? ln : ''}</span><span class="lt ${l.indent ? 'ind' : ''}">${wordsHTML(l.t || l, true)}</span></div>`; }).join('')}</div>`;
          continue;
        }
        if (b.note) { html += `<p class="pnote">${FQ.esc(b.note)}</p>`; continue; }
        pn++;
        html += `<div class="para" data-pn="${pn}"><span class="pn">${P.numbered === false ? '' : pn}</span><p>${wordsHTML(b.p)}</p></div>`;
      }
      art.innerHTML = html;
      scroll.appendChild(art);
      return art;
    });
    el.querySelectorAll('.rtab').forEach(t => t.addEventListener('click', () => api.showTab(+t.dataset.tab)));
    const activeArt = () => articles[R.active];

    const api = {
      el, scroll,
      showTab(i) {
        R.active = i;
        articles.forEach((a, k) => a.classList.toggle('hidden', k !== i));
        el.querySelectorAll('.rtab').forEach((t, k) => t.classList.toggle('on', k === i));
        scroll.scrollTop = 0;
      },
      showPassage(pid) { const i = passageIds.indexOf(pid); if (i >= 0 && i !== R.active) api.showTab(i); },
      activePassage() { return passageIds[R.active]; },
      /* apply highlighter color (1–4) or 0 = erase to the current selection; returns words changed */
      highlightSelection(color) {
        const sel = window.getSelection();
        if (!sel || sel.isCollapsed || !sel.rangeCount) return 0;
        const range = sel.getRangeAt(0); let n = 0;
        activeArt().querySelectorAll('.w').forEach(w => {
          if (range.intersectsNode(w)) { w.classList.remove('h1', 'h2', 'h3', 'h4'); if (color) w.classList.add('h' + color); n++; }
        });
        if (n && color) FQ.Reader.hlCount++;
        return n;
      },
      toggleWord(w, color) {
        const had = /h[1-4]/.test(w.className); w.classList.remove('h1', 'h2', 'h3', 'h4');
        if (color && !had) { w.classList.add('h' + color); FQ.Reader.hlCount++; return true; }
        return false;
      },
      readList() { return [...activeArt().querySelectorAll('h1, h3 .s, .para .s, .pline .s')].map(n => ({ text: n.textContent, el: n.closest('h1') || n })); },
      getQuote() {
        const sel = window.getSelection();
        if (sel && !sel.isCollapsed && scroll.contains(sel.anchorNode)) { const t = sel.toString().replace(/\s+/g, ' ').trim(); if (t) return t; }
        const ws = [...activeArt().querySelectorAll('.w')];
        let end = -1; for (let i = ws.length - 1; i >= 0; i--) if (/h[1-4]/.test(ws[i].className)) { end = i; break; }
        if (end < 0) return '';
        let st = end; while (st > 0 && /h[1-4]/.test(ws[st - 1].className)) st--;
        return ws.slice(st, end + 1).map(w => w.textContent).join(' ');
      },
      highlightedWords() { return el.querySelectorAll('.w.h1,.w.h2,.w.h3,.w.h4').length; },
      stop() {}
    };
    if (FQ.Weave) FQ.Weave.decorate(api, passageIds);   // Word Help + Craft Lens (js/weave.js)
    return api;
  }
};

/* small helpers used everywhere */
// toasts stack in one column (newest at the bottom) so two messages never sit on top of each other
FQ.toast = (msg, ms = 2200) => {
  let box = document.getElementById('toasts');
  if (!box) { box = document.createElement('div'); box.id = 'toasts'; box.className = 'toasts'; box.setAttribute('aria-hidden', 'true'); document.body.appendChild(box); }
  [...box.children].forEach(c => { if (c.textContent === msg) c.remove(); });   // no duplicates
  while (box.children.length >= 3) box.firstElementChild.remove();
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
  box.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 250); }, ms);
};
FQ.coinPop = (amount, anchor) => {
  const r = anchor ? anchor.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0 };
  const p = document.createElement('div'); p.className = 'coinpop';
  p.textContent = `+${amount} 🪙`;
  p.style.left = (r.left + r.width / 2 - 40) + 'px'; p.style.top = (r.top - 10) + 'px';
  document.body.appendChild(p); setTimeout(() => p.remove(), 1200);
  // a little sparkle on every right answer (nothing moves when Reduce motion is on)
  if (anchor && FQ.FX && r.width) { const fx = FQ.FX.on(document.body), x = r.left + r.width / 2, y = r.top + r.height / 2; fx.spark(x, y, { n: 16, shape: 'star', colors: ['#fde047', '#4ade80', '#fff', '#f59e0b'], speed: 300, up: 90, area: Math.min(180, r.width * .6) }); fx.ring(x, y, { r: 60, w: 7, color: '#4ade80' }); }
};
FQ.confetti = (n = 70) => {
  const c = document.createElement('div'); c.className = 'confetti';
  const cols = ['#ffc93c', '#3b82f6', '#22c55e', '#ef4444', '#ec4899', '#8b5cf6', '#14b8a6'];
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i');
    s.style.left = Math.random() * 100 + 'vw'; s.style.background = cols[i % cols.length];
    s.style.animationDelay = Math.random() * .5 + 's'; s.style.animationDuration = 1.2 + Math.random() * 1 + 's';
    c.appendChild(s);
  }
  document.body.appendChild(c); setTimeout(() => c.remove(), 2800);
};
FQ.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
