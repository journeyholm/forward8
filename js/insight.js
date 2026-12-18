/* Forward Quest — FORWARD SIMULATOR frame
   Modeled on the DRC INSIGHT test screen shown in Wisconsin DPI's student tutorials:
   header (session + student, Help) · navy "Question: N ▾" strip · toolbar with ← →, a tool group
   (Pointer, Cross-Off, Highlighter, Notepad, Magnifier, Line Guide, Masking), a text-to-speech group
   (Stop, Select a Starting Point, Play), and Flag + Review/End Test on the right. */
window.FQ = window.FQ || {};

FQ.Insight = (() => {
  const T = () => FQ.run.tools;   // tool state survives re-renders within a quest
  const ICON = {
    back: '<svg viewBox="0 0 24 24"><path d="M20 12H5m6-7-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M4 12h15m-6-7 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    pointer: '<svg viewBox="0 0 24 24"><path d="M6 3l12 9-5.5 1 3 6.5-2.5 1.2-3-6.6L6 18z" fill="currentColor"/></svg>',
    crossoff: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M4 19 20 5" stroke="#e11d48" stroke-width="2.6" stroke-linecap="round"/></svg>',
    highlighter: '<svg viewBox="0 0 24 24"><path d="M14.5 4.5l5 5-8 8H6.5v-5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 21h9" stroke="#f472b6" stroke-width="3.5" stroke-linecap="round"/></svg>',
    notepad: '<svg viewBox="0 0 24 24"><path d="M5 4h14v11l-5 5H5z" fill="currentColor"/><path d="M14 20v-5h5" fill="#fff"/></svg>',
    magnifier: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15 15l5.5 5.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M8 10.5h5M10.5 8v5" stroke="currentColor" stroke-width="1.8"/></svg>',
    line: '<svg viewBox="0 0 24 24"><path d="M3 7h11M3 12h18M3 17h11" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M18 5l3 2-3 2" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    mask: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="6" y="8" width="12" height="5" fill="currentColor"/></svg>',
    stop: '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 22s7-7.2 7-12.2A7 7 0 0 0 5 9.8C5 14.8 12 22 12 22z" fill="currentColor"/><circle cx="12" cy="9.8" r="2.6" fill="#fff"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4.5" height="14" rx="1" fill="currentColor"/><rect x="13.5" y="5" width="4.5" height="14" rx="1" fill="currentColor"/></svg>',
    flag: '<svg viewBox="0 0 24 24"><path d="M6 21V4m0 1h11l-2.5 4L17 13H6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',
    flagOn: '<svg viewBox="0 0 24 24"><path d="M6 21V4" stroke="currentColor" stroke-width="2.2"/><path d="M6 5h11l-2.5 4L17 13H6z" fill="#dc2626"/></svg>',
    review: '<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 11h7M9 15h7M9 7h4" stroke="currentColor" stroke-width="1.8"/></svg>'
  };
  const TOOLS = [
    ['pointer', 'Pointer', 'Select answers and move around the test.'],
    ['crossoff', 'Cross-Off', 'Choose this tool, then click an answer choice you think is wrong to put a red mark over it. Click it again to remove the mark.'],
    ['highlighter', 'Highlighter', 'Drag across words in the passage or the question to highlight them. Pick a color, or use the eraser.'],
    ['notepad', 'Notepad', 'Opens a note for this question. Drag it to move it, and drag the corner to resize it. Notes are not scored.'],
    ['magnifier', 'Magnifier', 'Makes the test bigger: 1.5, 2.0, 3.0, or 4.0. Choose Off to close it.'],
    ['line', 'Line Guide', 'A blue line that helps you track as you read. Drag the blue box (or use ↑ ↓) to move it.'],
    ['mask', 'Masking', 'Drag on the screen to cover parts you don’t want to see. Click × on a mask to remove it.']
  ];
  const TTS_HELP = [['stop', 'Stop', 'Stops the computer voice.'], ['pin', 'Select a Starting Point', 'Choose this, then click a sentence in the passage or question to start reading from there.'], ['play', 'Play / Pause', 'Reads aloud. In Practice it reads the question and answer choices; on the Read screen it reads the passage.']];

  function help() {
    const m = document.createElement('div'); m.className = 'modal-back';
    m.innerHTML = `<div class="modal"><div class="mhead"><h2>❓ Help: Test Tools</h2><button class="btn small white x" data-close>✕</button></div>
      <p>These tools work like the tools on the real Forward Exam (DRC INSIGHT). Hover over any tool to see its name.</p>
      <table class="tv">${TOOLS.concat(TTS_HELP).map(([k, n, d]) => `<tr><td style="width:44px"><span class="ihelp">${ICON[k] || ''}</span></td><td><b>${n}</b></td><td>${d}</td></tr>`).join('')}
      <tr><td><span class="ihelp">${ICON.flag}</span></td><td><b>Flag</b></td><td>Marks a question so you remember to come back to it.</td></tr>
      <tr><td><span class="ihelp">${ICON.review}</span></td><td><b>Review / End Test</b></td><td>Shows questions you flagged, left unanswered, or answered incompletely. End the test from there.</td></tr></table></div>`;
    document.body.appendChild(m);
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) m.remove(); });
  }

  /* opts: { title, student, mode:'read'|'practice', reader, rightHTML|rightEl, strip:{label, list:[{label, status, flagged, needs}], current, onGo}, onBack, onNext, canBack, canNext,
             flagged, onFlag, onReview, noteKey, noteTitle, onItemHighlight(el) } */
  function mount(host, o) {
    const t = o.tools || T();
    const el = document.createElement('div');
    el.className = 'insight';
    el.innerHTML = `
      <div class="ins-head"><div class="ins-title"><b>${FQ.esc(o.title)}</b><small>${FQ.esc(o.student || 'Student')}</small></div>
        <div class="ins-logo">FORWARD <span>SIMULATOR</span></div>
        <div class="ins-icons"><button class="ins-ic" data-help title="Help">?</button></div></div>
      <div class="ins-strip">${o.mode === 'practice' ? `<div class="goto"><button class="goto-btn" data-goto>${FQ.esc(o.strip.label)} ▾</button><div class="goto-list hidden">${o.strip.list.map((q, i) => `<button data-q="${i}" class="${i === o.strip.current ? 'on' : ''}">${FQ.esc(q.label)} ${q.flagged ? '🚩' : ''} ${q.needs ? '<span class="nr">!</span>' : q.status ? '✓' : ''}</button>`).join('')}</div></div>
          <div class="pips">${o.strip.list.map((q, i) => `<i class="${q.status || ''} ${i === o.strip.current ? 'cur' : ''}" title="${FQ.esc(q.label)}"></i>`).join('')}</div>` : `<span>${FQ.esc(o.strip.label)}</span>`}
        ${o.stripExtra || ''}</div>
      <div class="ins-bar">
        <div class="grp nav"><button class="ib nb" data-back title="Back" ${o.canBack ? '' : 'disabled'}>${ICON.back}</button><button class="ib nb" data-next title="Next" ${o.canNext === false ? 'disabled' : ''}>${ICON.next}</button></div>
        <div class="grp tools">${TOOLS.map(([k, n]) => `<button class="ib ${t.tool === k || (k === 'notepad' && t.noteOpen) || (k === 'line' && t.line) || (k === 'magnifier' && t.zoom > 1) ? 'on' : ''}" data-tool="${k}" title="${n}">${ICON[k]}</button>`).join('')}</div>
        <div class="grp tts"><button class="ib" data-tts="stop" title="Stop">${ICON.stop}</button><button class="ib ${t.tool === 'pin' ? 'on' : ''}" data-tts="pin" title="Select a Starting Point">${ICON.pin}</button><button class="ib ${FQ.Speech.active ? 'on' : ''}" data-tts="play" title="Play">${FQ.Speech.active ? ICON.pause : ICON.play}</button>
          <select class="ispeed" title="Voice speed" aria-label="Voice speed">${[0.8, 1, 1.2].map(r => `<option value="${r}" ${FQ.Speech.rate === r ? 'selected' : ''}>${r === 1 ? '1.0' : r}×</option>`).join('')}</select></div>
        <div class="hlpop ${t.tool === 'highlighter' ? '' : 'hidden'}">${[1, 2, 3, 4].map(c => `<button class="sw c${c} ${t.color === c ? 'on' : ''}" data-color="${c}" title="Highlighter color"></button>`).join('')}<button class="sw er ${t.color === 0 ? 'on' : ''}" data-color="0" title="Eraser">🧽</button></div>
        <div class="zoompop hidden">${['Off', 1.5, 2, 3, 4].map(z => `<button data-zoom="${z === 'Off' ? 1 : z}" class="${(t.zoom === z || (z === 'Off' && t.zoom === 1)) ? 'on' : ''}">${z === 'Off' ? 'Off' : '×' + (z === 2 ? '2.0' : z === 3 ? '3.0' : z === 4 ? '4.0' : z)}</button>`).join('')}</div>
        <div class="spacer"></div>
        ${o.mode === 'practice' ? `<div class="grp right"><button class="ib ${o.flagged ? 'flagged' : ''}" data-flag title="${o.flagged ? 'Unflag' : 'Flag'}">${o.flagged ? ICON.flagOn : ICON.flag}</button><button class="ib" data-review title="Review / End Test">${ICON.review}</button></div>` : ''}
      </div>
      <div class="ins-body"><div class="ins-zoom" style="zoom:${t.zoom}"><div class="ins-panes ${o.reader ? 'two' : 'one'}">
        ${o.reader ? '<div class="ins-pane left"></div>' : ''}<div class="ins-pane right"></div></div></div>
        <div class="ins-line ${t.line ? '' : 'hidden'}" style="top:${t.lineY}px"><span class="handle">✥</span></div>
        <div class="ins-masks"></div>
        <div class="ins-modehint"></div></div>`;
    host.innerHTML = ''; host.appendChild(el);
    el.querySelectorAll('[title]').forEach(b => { if (!b.getAttribute('aria-label')) b.setAttribute('aria-label', b.title); });
    el.classList.toggle('mode-crossoff', t.tool === 'crossoff');
    el.classList.toggle('mode-hl', t.tool === 'highlighter');
    el.classList.toggle('mode-pin', t.tool === 'pin');
    el.classList.toggle('mode-mask', t.tool === 'mask');
    const left = el.querySelector('.ins-pane.left'), right = el.querySelector('.ins-pane.right');
    if (o.reader) left.appendChild(o.reader.el);
    if (o.rightEl) right.appendChild(o.rightEl); else right.innerHTML = o.rightHTML || '';
    const body = el.querySelector('.ins-body'), hint = el.querySelector('.ins-modehint');
    const showHint = s => { hint.textContent = s || ''; hint.classList.toggle('show', !!s); };
    showHint({ crossoff: '✕ Cross-Off is on: click answer choices to cross them off.', highlighter: FQ.run && FQ.run.autoHL ? '' : '🖍 Highlighter is on: drag across words in the passage or question.', pin: '📍 Click a sentence to start reading from there.', mask: '⬛ Masking is on: drag on the screen to cover part of it.' }[t.tool] || '');

    /* ---- toolbar ---- */
    el.querySelector('[data-help]').onclick = help;
    el.querySelector('[data-back]').onclick = () => o.onBack && o.onBack();
    el.querySelector('[data-next]').onclick = () => o.onNext && o.onNext();
    const fl = el.querySelector('[data-flag]'); if (fl) fl.onclick = () => o.onFlag();
    const rv = el.querySelector('[data-review]'); if (rv) rv.onclick = () => o.onReview();
    const gt = el.querySelector('[data-goto]');
    if (gt) { gt.onclick = e => { e.stopPropagation(); el.querySelector('.goto-list').classList.toggle('hidden'); };
      el.querySelectorAll('.goto-list [data-q]').forEach(b => b.onclick = () => o.strip.onGo(+b.dataset.q)); }
    el.addEventListener('click', e => { if (!e.target.closest('.goto')) { const g = el.querySelector('.goto-list'); if (g) g.classList.add('hidden'); } if (!e.target.closest('[data-tool="magnifier"],.zoompop')) el.querySelector('.zoompop').classList.add('hidden'); });
    const rerender = () => o.rerender && o.rerender();
    el.querySelectorAll('[data-tool]').forEach(b => b.onclick = e => {
      const k = b.dataset.tool;
      if (k === 'notepad') { t.noteOpen = !t.noteOpen; return rerender(); }
      if (k === 'line') { t.line = !t.line; return rerender(); }
      if (k === 'magnifier') { e.stopPropagation(); el.querySelector('.zoompop').classList.toggle('hidden'); return; }
      t.tool = (t.tool === k && k !== 'pointer') ? 'pointer' : k;
      rerender();
    });
    el.querySelectorAll('[data-zoom]').forEach(b => b.onclick = () => { t.zoom = +b.dataset.zoom; rerender(); });
    el.querySelectorAll('[data-color]').forEach(b => b.onclick = () => { t.color = +b.dataset.color; rerender(); });
    el.querySelector('.ispeed').onchange = e => { FQ.Speech.rate = +e.target.value; if (FQ.Speech.active) { FQ.Speech.pause(); FQ.Speech.resume(); } };

    /* ---- text-to-speech ---- */
    const ttsList = () => {
      if (o.mode === 'read' && o.reader) return o.reader.readList();
      return [...right.querySelectorAll('.rd')].filter(n => n.offsetParent).map(n => ({ text: n.textContent.replace(/\s+/g, ' ').trim(), el: n })).filter(x => x.text);
    };
    const playBtn = el.querySelector('[data-tts="play"]');
    const speak = (list, from) => {
      FQ.Speech.play(list, from, it => {
        document.querySelectorAll('.reading').forEach(x => x.classList.remove('reading'));
        if (it && it.el && it.el.isConnected) { it.el.classList.add('reading'); it.el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
        if (!it && playBtn.isConnected) { playBtn.innerHTML = ICON.play; playBtn.classList.remove('on'); }
      }, () => { if (playBtn.isConnected) { playBtn.innerHTML = ICON.play; playBtn.classList.remove('on'); } });
      playBtn.innerHTML = ICON.pause; playBtn.classList.add('on');
    };
    el.querySelector('[data-tts="play"]').onclick = () => {
      if (FQ.Speech.active) { FQ.Speech.pause(); playBtn.innerHTML = ICON.play; playBtn.classList.remove('on'); return; }
      if (FQ.Speech.queue.length && FQ.Speech.ownerKey === o.ttsKey) { FQ.Speech.resume(); playBtn.innerHTML = ICON.pause; playBtn.classList.add('on'); return; }
      FQ.Speech.ownerKey = o.ttsKey; speak(ttsList(), 0);
    };
    el.querySelector('[data-tts="stop"]').onclick = () => { FQ.Speech.stop(); document.querySelectorAll('.reading').forEach(x => x.classList.remove('reading')); playBtn.innerHTML = ICON.play; playBtn.classList.remove('on'); };
    el.querySelector('[data-tts="pin"]').onclick = () => { t.tool = t.tool === 'pin' ? 'pointer' : 'pin'; rerender(); };

    /* ---- clicks inside the panes (pin, single-word highlight) ---- */
    body.addEventListener('click', e => {
      if (t.tool === 'pin') {
        const s = e.target.closest('.s, .rd'); if (!s) return;
        e.preventDefault(); e.stopPropagation();
        let list, i;
        if (s.classList.contains('s') && o.reader && o.reader.el.contains(s)) { list = o.reader.readList(); i = list.findIndex(x => x.el === s || x.el.contains(s)); }
        else { list = [...right.querySelectorAll('.rd')].filter(n => n.offsetParent).map(n => ({ text: n.textContent.replace(/\s+/g, ' ').trim(), el: n })); i = list.findIndex(x => x.el === s || x.el.contains(s)); }
        t.tool = 'pointer'; FQ.Speech.ownerKey = o.ttsKey;
        el.classList.remove('mode-pin'); showHint('');
        el.querySelector('[data-tts="pin"]').classList.remove('on');
        speak(list, Math.max(0, i));
      }
    }, true);

    /* ---- highlighter (passage words + question text) ---- */
    const doHL = () => {
      if (t.tool !== 'highlighter') return;
      const sel = window.getSelection();
      if (!sel || !sel.rangeCount) return;
      if (sel.isCollapsed) return;
      const range = sel.getRangeAt(0);
      let changed = 0;
      if (o.reader && o.reader.el.contains(range.commonAncestorContainer)) changed = o.reader.highlightSelection(t.color);
      else {
        const box = (range.commonAncestorContainer.nodeType === 1 ? range.commonAncestorContainer : range.commonAncestorContainer.parentElement).closest('.hlable');
        if (box) { changed = wrapRange(range, box, t.color); if (changed && o.onItemHighlight) o.onItemHighlight(box); }
      }
      sel.removeAllRanges();
      if (changed && t.color && FQ.run && FQ.run.hook) FQ.run.hook();
    };
    body.addEventListener('mouseup', () => setTimeout(doHL, 0));
    body.addEventListener('touchend', () => setTimeout(doHL, 0));
    body.addEventListener('click', e => {
      if (t.tool !== 'highlighter') return;
      const sel = window.getSelection(); if (sel && !sel.isCollapsed) return;
      const w = e.target.closest('.w'); if (w && o.reader) { if (o.reader.toggleWord(w, t.color) && FQ.run && FQ.run.hook) FQ.run.hook(); return; }
      const m = e.target.closest('mark.ihl'); if (m && t.color === 0) { const box = m.closest('.hlable'); m.replaceWith(...m.childNodes); if (box && o.onItemHighlight) o.onItemHighlight(box); }
    });

    /* ---- line guide ---- */
    const line = el.querySelector('.ins-line');
    let dragL = false;
    line.querySelector('.handle').addEventListener('pointerdown', e => { dragL = true; e.preventDefault(); line.setPointerCapture(e.pointerId); });
    line.addEventListener('pointermove', e => { if (!dragL) return; const r = body.getBoundingClientRect(); t.lineY = Math.max(4, Math.min(r.height - 6, e.clientY - r.top)); line.style.top = t.lineY + 'px'; });
    line.addEventListener('pointerup', () => dragL = false);
    el.tabIndex = -1;
    el.addEventListener('keydown', e => {
      if (e.key === 'Escape') { t.tool = 'pointer'; t.zoom = 1; return rerender(); }
      if (!t.line || !['ArrowUp', 'ArrowDown'].includes(e.key) || e.target.closest('textarea,input,select')) return;
      e.preventDefault(); t.lineY = Math.max(4, t.lineY + (e.key === 'ArrowDown' ? 28 : -28)); line.style.top = t.lineY + 'px';
    });

    /* ---- masking ---- */
    const masks = el.querySelector('.ins-masks');
    const drawMasks = () => {
      masks.innerHTML = t.masks.map((m, i) => `<div class="imask" style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px"><button data-m="${i}" title="Remove mask">×</button></div>`).join('');
      masks.querySelectorAll('[data-m]').forEach(b => b.onclick = e => { e.stopPropagation(); t.masks.splice(+b.dataset.m, 1); drawMasks(); });
    };
    drawMasks();
    let mStart = null, ghost = null;
    body.addEventListener('pointerdown', e => {
      if (t.tool !== 'mask' || e.target.closest('.imask button')) return;
      const r = body.getBoundingClientRect(); mStart = { x: e.clientX - r.left, y: e.clientY - r.top };
      ghost = document.createElement('div'); ghost.className = 'imask ghost'; masks.appendChild(ghost); e.preventDefault();
    });
    body.addEventListener('pointermove', e => {
      if (!mStart) return; const r = body.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top;
      Object.assign(ghost.style, { left: Math.min(x, mStart.x) + 'px', top: Math.min(y, mStart.y) + 'px', width: Math.abs(x - mStart.x) + 'px', height: Math.abs(y - mStart.y) + 'px' });
    });
    body.addEventListener('pointerup', e => {
      if (!mStart) return; const r = body.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top;
      const m = { x: Math.min(x, mStart.x), y: Math.min(y, mStart.y), w: Math.abs(x - mStart.x), h: Math.abs(y - mStart.y) };
      mStart = null; if (m.w > 20 && m.h > 14) t.masks.push(m); drawMasks();
    });

    /* ---- notepad (floating, draggable, resizable; one per question / passage) ---- */
    if (t.noteOpen) {
      const key = o.noteKey || 'general';
      const n = document.createElement('div'); n.className = 'inote';
      Object.assign(n.style, { left: (t.notePos.x) + 'px', top: (t.notePos.y) + 'px', width: t.notePos.w + 'px', height: t.notePos.h + 'px' });
      n.innerHTML = `<div class="inote-bar"><span>Notepad${o.noteTitle ? ' – ' + FQ.esc(o.noteTitle) : ''}</span><button title="Close">✕</button></div><textarea placeholder="Type notes here. Notes are not scored.">${FQ.esc(t.notes[key] || '')}</textarea>`;
      body.appendChild(n);
      n.querySelector('textarea').oninput = ev => t.notes[key] = ev.target.value;
      n.querySelector('button').onclick = () => { t.noteOpen = false; n.remove(); el.querySelector('[data-tool="notepad"]').classList.remove('on'); };
      let drag = null;
      n.querySelector('.inote-bar').addEventListener('pointerdown', e => { if (e.target.closest('button')) return; drag = { dx: e.clientX - n.offsetLeft, dy: e.clientY - n.offsetTop }; n.querySelector('.inote-bar').setPointerCapture(e.pointerId); });
      n.querySelector('.inote-bar').addEventListener('pointermove', e => { if (!drag) return; t.notePos.x = e.clientX - drag.dx; t.notePos.y = e.clientY - drag.dy; n.style.left = t.notePos.x + 'px'; n.style.top = t.notePos.y + 'px'; });
      n.querySelector('.inote-bar').addEventListener('pointerup', () => drag = null);
      new ResizeObserver(() => { t.notePos.w = n.offsetWidth; t.notePos.h = n.offsetHeight; }).observe(n);
    }
    return { el, left, right };
  }

  /* wrap the selected text inside an item-text box with <mark class="ihl"> (or remove marks when erasing) */
  function wrapRange(range, box, color) {
    const nodes = [];
    const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const n = w.currentNode; if (n.textContent.trim() && range.intersectsNode(n)) nodes.push(n); }
    let count = 0;
    nodes.forEach(n => {
      let s = 0, e = n.textContent.length;
      if (n === range.startContainer) s = range.startOffset;
      if (n === range.endContainer) e = range.endOffset;
      if (e <= s) return;
      const par = n.parentElement;
      if (par && par.matches('mark.ihl')) { if (!color) { par.replaceWith(...par.childNodes); count++; } else { par.className = 'ihl h' + color; count++; } return; }
      if (!color) return;
      const mid = n.splitText(s); mid.splitText(e - s);
      const mk = document.createElement('mark'); mk.className = 'ihl h' + color;
      mid.replaceWith(mk); mk.appendChild(mid); count++;
    });
    return count;   // highlighting question text doesn't count for the Evidence Lock: the clue has to come from the passage
  }

  return { mount, help, ICON };
})();
