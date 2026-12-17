/* Forward Quest — the Sticker Book (📒 Me page): 4 pages students decorate with stickers they own.
   Stickers come from the Shop, Critter Boxes, the Trophy Case, and finished sticker sets.
   Saved as FQ.state.book = { i: open page, p: [{ b: background id, s: [{ k, x, y, s, r, f }] }] }
     k sticker key · x, y middle of the sticker (0–1000 across and down the page) · s size (1–20, each step = 2% of the page width)
     r turn (0–71, each step = 5 degrees) · f 1 = flipped
   The art is in js/sticker-art.js. Dragging uses pointer events, so mouse, pen, and touch all work (Firefox too). */
FQ.Stickers = (() => {
  const A = FQ.StickerArt, PAGES = 4, MAX = 24, MIN_S = 3, MAX_S = 20, esc = FQ.esc;
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const START = ['bg-hills', 'bg-notebook', 'bg-hills', 'bg-notebook'];
  // where each My Room spot lands on page 1 when an older save is opened for the first time
  const ROOM = { window: [760, 220, 9], poster: [200, 210, 8], shelf: [110, 560, 8], desk: [420, 590, 9], seat: [640, 660, 9], plant: [900, 560, 8], rug: [480, 860, 9], lamp: [330, 390, 7], pet: [800, 850, 8] };

  /* ---------- what the student has ---------- */
  const owned = id => ((FQ.state.shop || {}).owned || []).includes(id);
  const setCount = set => set.items.filter(d => owned(d.key)).length;
  const setDone = set => setCount(set) === set.items.length;
  const bgOwned = id => { const s = A.scene(id); return s.id === id && (!s.p || owned(id)); };
  function has(key) {
    const d = A.get(key); if (!d) return false;
    if (d.free) return true;
    if (d.prizeOf) return setDone(A.SETS.find(s => s.id === d.prizeOf));
    if (d.critter) return (FQ.state.critters[key.slice(3)] || 0) > 0;
    if (d.badge) return !!(FQ.state.badges || {})[key.slice(3)];
    return owned(key);
  }

  /* ---------- the saved book ---------- */
  function book() {
    const S = FQ.ensureState(); if (S.book && Array.isArray(S.book.p) && S.book.p.length === PAGES) return S.book;
    const p = START.map(b => ({ b, s: [] })), room = S.room || {};
    if (room.wall && bgOwned(room.wall)) p[0].b = room.wall;
    Object.keys(ROOM).forEach(k => { const id = room[k]; if (id && A.get(id)) p[0].s.push({ k: id, x: ROOM[k][0], y: ROOM[k][1], s: ROOM[k][2], r: 0, f: 0 }); });
    return (S.book = { i: 0, p });
  }
  // progress codes: a short text version of the book, checked again when it is read back
  const b36 = (n, w) => { const t = Math.round(n).toString(36); return '00'.slice(0, Math.max(0, w - t.length)) + t; };
  function pack() {
    const B = FQ.state.book; if (!B) return 0;
    return B.i + '!' + B.p.map(pg => pg.b + '|' + pg.s.map(t => t.k + ':' + b36(t.x, 2) + b36(t.y, 2) + b36(t.s, 1) + b36(t.r, 2) + t.f).join(',')).join('!');
  }
  function unpack(txt) {
    const a = String(txt || '').split('!'); if (a.length !== PAGES + 1) return null;
    return { i: clamp(parseInt(a[0], 10) || 0, 0, PAGES - 1), p: a.slice(1).map((s, n) => { const [b, list] = s.split('|');
      return { b: A.scene(b).id === b ? b : START[n], s: (list || '').split(',').map(t => { const m = /^([\w-]+):(\w\w)(\w\w)(\w)(\w\w)([01])$/.exec(t); if (!m || !A.get(m[1])) return null; const v = k => parseInt(m[k], 36) || 0;
        return { k: m[1], x: clamp(v(2), 40, 960), y: clamp(v(3), 40, 960), s: clamp(v(4), MIN_S, MAX_S), r: v(5) % 72, f: +m[6] }; }).filter(Boolean).slice(0, MAX) }; }) };
  }
  const kindsUsed = () => { const B = FQ.state.book; return B && B.p ? new Set(B.p.reduce((all, pg) => all.concat(pg.s.map(t => t.k)), [])).size : 0; };

  /* ---------- shop: stickers and page backgrounds ---------- */
  const FIN = { holo: '🌈 Holo', glitter: '✨ Glitter', '': '' };
  const items = [];
  A.SETS.forEach(set => set.items.forEach(d => items.push({ id: d.key, cat: 'Stickers', set: set.id, e: d.e, n: d.n, p: d.p, stars: d.stars || undefined, fin: d.fin, desc: d.fin ? `${FIN[d.fin]} finish` : 'Glossy finish' })));
  A.SCENES.filter(s => s.p).forEach(s => items.push({ id: s.id, cat: 'Backgrounds', e: s.e, n: s.n, p: s.p, stars: s.stars || undefined, desc: 'A full page for your Sticker Book.' }));
  // the look of any shop card: every item becomes a sticker, a scene, or a color sample
  const LOOK = { Avatars: ['die', ''], Titles: ['shield', ''], Companions: ['circle', 'glitter'], 'Critter Boxes': ['burst', 'glitter'] };
  const TONE = [['#fef08a', '#f59e0b'], ['#a5f3fc', '#0284c7'], ['#fbcfe8', '#db2777'], ['#bbf7d0', '#16a34a'], ['#ddd6fe', '#7c3aed']];
  function art(i) {
    if (i.cat === 'Backgrounds') return `<span class="skb-scene" data-scene="${i.id}" aria-hidden="true"></span>`;
    if (i.cat === 'Themes') return `<span class="sh-theme sh-${i.id}" aria-hidden="true"><i>Aa</i><b></b><b></b><b></b><em>${i.e}</em></span>`;
    if (i.cat === 'Stickers') return A.html(i.id);
    const k = LOOK[i.cat] || ['circle', '']; let n = 0; for (const c of i.id) n += c.charCodeAt(0);
    return A.html(A.look('shop-' + i.id, { e: i.e, shape: k[0], fin: i.id === 'bx-mega' ? 'holo' : k[1], c: TONE[n % TONE.length] }));
  }
  const level = i => (i.stars >= 14 || i.p >= 2000) ? ['legendary', 'Legendary'] : (i.stars || i.p >= 900) ? ['epic', 'Epic'] : i.p >= 400 ? ['rare', 'Rare'] : ['common', 'Common'];
  function setHTML(set, cards) {
    const n = setCount(set), t = set.items.length, done = n === t;
    return `<section class="sh-set ${done ? 'done' : ''}" style="--a:${set.c[0]};--b:${set.c[1]}"><div class="sh-sethead"><span class="sh-sete" aria-hidden="true">${set.e}</span><div class="sh-setn"><b>${esc(set.n)}</b><span class="sh-dots" aria-hidden="true">${set.items.map(d => `<i class="${owned(d.key) ? 'on' : ''}"></i>`).join('')}</span><small>${n} of ${t} stickers</small></div>
      <div class="sh-prize ${done ? 'won' : ''}">${A.html(set.prize.key)}<span><small>${done ? 'Set finished! You won' : 'Finish the set to win'}</small><b>${esc(set.prize.n)}</b></span>${done ? `<button class="btn small yellow" data-stick="${set.prize.key}">📒 Stick it!</button>` : ''}</div></div>
      <div class="shop-grid">${cards}</div></section>`;
  }
  // after any HTML with stickers or scenes is on the page
  function hydrate(root) { A.paint(root); root.querySelectorAll('[data-scene]').forEach(e => { if (!e.style.backgroundImage) e.style.backgroundImage = A.url(e.dataset.scene); }); }

  /* ---------- the book on the Me page ---------- */
  let host = null, sel = -1, tab = 'mine', undo = [];
  const page = () => { const B = book(); return B.p[B.i]; };
  const $ = s => host.querySelector(s);
  const size = t => t.s * 2, css = t => `left:${t.x / 10}%;top:${t.y / 10}%;width:${size(t)}%;transform:translate(-50%,-50%) rotate(${t.r * 5}deg)`;
  const still = () => (FQ.settings && FQ.settings.motion) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const remember = () => { const B = book(); undo.push({ i: B.i, pg: JSON.stringify(page()) }); if (undo.length > 20) undo.shift(); };
  const saved = () => { if (FQ.state.slot) FQ.Slots.save(); FQ.checkBadges(); };

  function html() {
    return `<section class="skb" aria-label="Sticker Book">
      <div class="skb-left">
        <div class="skb-tabs" role="group" aria-label="Book pages"></div>
        <div class="skb-cover"><div class="skb-rings" aria-hidden="true">${'<i></i>'.repeat(9)}</div><div class="skb-page" tabindex="0" role="group" aria-label="Sticker page"></div></div>
        <div class="skb-tools" role="toolbar" aria-label="Sticker tools"></div>
      </div>
      <div class="skb-tray"><div class="skb-ttabs" role="group" aria-label="Sticker drawer"></div><div class="skb-drawer"></div></div>
    </section>`;
  }
  function drawTabs() {
    const B = book();
    $('.skb-tabs').innerHTML = B.p.map((pg, i) => `<button class="skb-tab t${i} ${i === B.i ? 'on' : ''}" data-page="${i}" aria-pressed="${i === B.i}">Page ${i + 1}</button>`).join('');
    host.querySelectorAll('[data-page]').forEach(b => b.onclick = () => { const to = +b.dataset.page; if (to === B.i) return; const dir = to > B.i ? 'next' : 'prev'; B.i = to; sel = -1; drawAll(); const p = $('.skb-page'); if (!still()) { p.classList.add('flip-' + dir); setTimeout(() => p.classList.remove('flip-' + dir), 420); } $(`[data-page="${to}"]`).focus(); if (FQ.state.slot) FQ.Slots.save(); });
  }
  function drawPage() {
    const pg = page(), el = $('.skb-page');
    el.style.backgroundImage = A.url(pg.b);
    el.innerHTML = pg.s.map((t, i) => { const d = A.get(t.k) || {}; return `<div class="skb-s ${i === sel ? 'sel' : ''}" data-i="${i}" role="button" tabindex="0" aria-pressed="${i === sel}" aria-label="${esc(d.n || 'Sticker')} sticker" style="${css(t)}">${A.html(t.k, t.f ? 'flipped' : '')}${i === sel ? '<span class="skb-x" data-x aria-hidden="true" title="Peel off">✕</span><span class="skb-turn" data-turn aria-hidden="true" title="Drag to turn and resize">⤡</span>' : ''}</div>`; }).join('')
      + (pg.s.length ? '' : '<div class="skb-empty"><b>This page is empty!</b><span>Tap a sticker to stick it here, or drag it onto the page.</span></div>');
    A.paint(el);
    el.querySelectorAll('.skb-s').forEach(bindSticker);
  }
  function drawTools() {
    const pg = page(), t = pg.s[sel], b = (k, ic, n, dis) => `<button class="skb-tool" data-tool="${k}" ${dis ? 'disabled' : ''} title="${n}" aria-label="${n}">${ic}</button>`;
    const act = document.activeElement, had = act && act.dataset ? act.dataset.tool : '';
    $('.skb-tools').innerHTML = `${t ? `<span class="skb-name">${esc((A.get(t.k) || {}).n || 'Sticker')}</span>${b('small', '➖', 'Smaller', t.s <= MIN_S)}${b('big', '➕', 'Bigger', t.s >= MAX_S)}${b('left', '↺', 'Turn left')}${b('right', '↻', 'Turn right')}${b('flip', '⇄', 'Flip')}${b('front', '⬆', 'Move to the front', sel === pg.s.length - 1)}${b('peel', '🗑️', 'Peel off')}` : '<span class="skb-hint">👆 Tap a sticker on the page to move, turn, or resize it.</span>'}
      <span class="skb-sp"></span><span class="skb-count">${pg.s.length} / ${MAX}</span>${b('undo', '↩️ Undo', 'Undo', !undo.length)}`;
    host.querySelectorAll('[data-tool]').forEach(x => x.onclick = () => tool(x.dataset.tool));
    if (had) { const f = $(`[data-tool="${had}"]`); if (f && !f.disabled) f.focus(); else $('.skb-page').focus(); }
  }
  const tile = key => { const d = A.get(key); return `<button class="skb-pick" data-add="${key}" title="${esc(d.n)}" aria-label="Stick ${esc(d.n)} on the page">${A.html(key)}</button>`; };
  function drawTray() {
    const S = FQ.ensureState();
    $('.skb-ttabs').innerHTML = [['mine', '🌟', 'Stickers'], ['crit', '🐾', 'Critters'], ['trop', '🏅', 'Badges'], ['page', '🎨', 'Pages']].map(([k, e, n]) => `<button class="skb-tt ${tab === k ? 'on' : ''}" data-tab="${k}" aria-pressed="${tab === k}"><span aria-hidden="true">${e}</span>${n}</button>`).join('');
    const box = $('.skb-drawer'); let h = '';
    if (tab === 'mine') {
      h = `<h3>Starter stickers</h3><div class="skb-grid">${A.free.map(d => tile(d.key)).join('')}</div>`
        + A.SETS.filter(s => setCount(s)).map(s => `<h3>${s.e} ${esc(s.n)} <small>${setCount(s)}/${s.items.length}</small></h3><div class="skb-grid">${s.items.filter(d => owned(d.key)).map(d => tile(d.key)).join('')}${setDone(s) ? tile(s.prize.key) : ''}</div>`).join('')
        + `<button class="btn small yellow skb-more" data-shop="Stickers">🛒 Get more stickers</button>`;
    } else if (tab === 'crit') {
      const mine = FQ.critters.filter(c => S.critters[c.id] > 0);
      h = mine.length ? `<p>Every critter you collect is also a sticker.</p><div class="skb-grid">${mine.map(c => tile('cr-' + c.id)).join('')}</div>` : '<p>No critters yet. Finish a session to earn a Critter Box. Every critter you collect turns into a sticker here!</p>';
    } else if (tab === 'trop') {
      const mine = FQ.badges.filter(b => (S.badges || {})[b.id]);
      h = mine.length ? `<p>Every badge you earn is also a sticker.</p><div class="skb-grid">${mine.map(b => tile('bd-' + b.id)).join('')}</div>` : '<p>No badges yet. Look in the Trophy Case below to see how to earn them. Each one turns into a sticker here!</p>';
    } else {
      const cur = page().b;
      h = `<p>Pick a background for this page.</p><div class="skb-scenes">${A.SCENES.map(s => { const own = bgOwned(s.id); return `<button class="skb-sc ${cur === s.id ? 'on' : ''} ${own ? '' : 'off'}" ${own ? `data-bg="${s.id}" aria-pressed="${cur === s.id}"` : 'data-shop="Backgrounds"'} aria-label="${esc(s.n)}${own ? '' : `: ${s.p} coins${s.stars ? ` and ${s.stars} stars` : ''} in the Shop`}"><span class="skb-scene" data-scene="${s.id}"></span><b>${esc(s.n)}</b>${own ? (cur === s.id ? '<small>✔ On this page</small>' : '<small>Tap to use</small>') : `<small>🔒 🪙 ${s.p.toLocaleString()}${s.stars ? ` · ★ ${s.stars}` : ''}</small>`}</button>`; }).join('')}</div>`;
    }
    box.innerHTML = h; hydrate(box);
    host.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; drawTray(); $('.skb-drawer').scrollTop = 0; $(`[data-tab="${tab}"]`).focus(); });
    host.querySelectorAll('[data-shop]').forEach(b => b.onclick = () => { go('shop'); const h2 = document.getElementById('cat-' + b.dataset.shop); if (h2) h2.scrollIntoView({ block: 'start' }); });
    host.querySelectorAll('[data-bg]').forEach(b => b.onclick = () => { if (page().b === b.dataset.bg) return; remember(); page().b = b.dataset.bg; drawPage(); drawTools(); const top = box.scrollTop; drawTray(); box.scrollTop = top; $(`[data-bg="${page().b}"]`).focus(); saved(); });
    host.querySelectorAll('[data-add]').forEach(bindPick);
  }
  function drawAll() { drawTabs(); drawPage(); drawTools(); drawTray(); }
  const redraw = () => { drawPage(); drawTools(); };

  /* ---------- actions ---------- */
  // an open spot: the best of some random tries, measured by the nearest sticker
  function spot() {
    const s = page().s; let best = null, far = -1;
    for (let i = 0; i < 24; i++) { const x = 120 + Math.random() * 760, y = 150 + Math.random() * 700; const d = Math.min(9999, ...s.map(t => Math.hypot(t.x - x, (t.y - y) * .625))); if (d > far) { far = d; best = [x, y]; } if (!s.length) break; }
    return best;
  }
  function add(key, x, y) {
    const pg = page(); if (!has(key)) return;
    if (pg.s.length >= MAX) { FQ.toast(`This page is full (${MAX} stickers). Peel one off, or turn to another page.`, 3200); return; }
    remember(); if (x == null) [x, y] = spot();
    pg.s.push({ k: key, x: Math.round(clamp(x, 40, 960)), y: Math.round(clamp(y, 40, 960)), s: 8, r: (72 + Math.round(Math.random() * 6 - 3)) % 72, f: 0 });
    sel = pg.s.length - 1; redraw(); const el = host.querySelector(`.skb-s[data-i="${sel}"]`); if (el && !still()) el.classList.add('slap');
    if (FQ.say) FQ.say(`${A.get(key).n} sticker added to page ${book().i + 1}.`); saved();
  }
  function peel(i) {
    const pg = page(); if (!pg.s[i]) return; remember();
    const done = () => { pg.s.splice(i, 1); sel = -1; redraw(); saved(); };
    const el = host.querySelector(`.skb-s[data-i="${i}"]`); if (el && !still() && !el.classList.contains('peel')) { el.classList.add('peel'); host.classList.add('busy'); setTimeout(() => { host.classList.remove('busy'); done(); }, 200); } else done();
  }
  function tool(k) {
    const pg = page(), t = pg.s[sel];
    if (k === 'undo') { const u = undo.pop(); if (!u) return; const B = book(), moved = B.i !== u.i; B.i = u.i; B.p[u.i] = JSON.parse(u.pg); sel = -1; if (moved || tab === 'page') drawAll(); else redraw(); saved(); return; }
    if (!t) return;
    if (k === 'peel') return peel(sel);
    remember();
    if (k === 'small') t.s = clamp(t.s - 1, MIN_S, MAX_S); if (k === 'big') t.s = clamp(t.s + 1, MIN_S, MAX_S);
    if (k === 'left') t.r = (t.r + 69) % 72; if (k === 'right') t.r = (t.r + 3) % 72;
    if (k === 'flip') t.f = t.f ? 0 : 1;
    if (k === 'front') { pg.s.splice(sel, 1); pg.s.push(t); sel = pg.s.length - 1; }
    redraw(); saved();
  }
  function select(i) { if (sel === i) return; sel = i; redraw(); }

  /* ---------- pointer + keyboard on a placed sticker ---------- */
  function bindSticker(el) {
    const i = +el.dataset.i;
    el.onpointerdown = e => {
      if (e.button || host.classList.contains('busy')) return; e.preventDefault(); e.stopPropagation();
      if (e.target.closest('[data-x]')) return peel(i);
      if (sel !== i) { select(i); el = host.querySelector(`.skb-s[data-i="${i}"]`); }
      el.focus({ preventScroll: true });
      const t = page().s[i], box = $('.skb-page').getBoundingClientRect(), turn = !!e.target.closest('[data-turn]'), x0 = e.clientX, y0 = e.clientY, from = Object.assign({}, t), node = el;
      const cx = box.left + t.x / 1000 * box.width, cy = box.top + t.y / 1000 * box.height, a0 = Math.atan2(y0 - cy, x0 - cx), d0 = Math.max(12, Math.hypot(x0 - cx, y0 - cy));
      let moved = false;
      const move = ev => {
        if (ev.pointerId !== e.pointerId) return;
        if (!moved) { if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 4) return; moved = true; remember(); node.classList.add('lift'); }
        if (turn) { t.r = ((Math.round((from.r * 5 + (Math.atan2(ev.clientY - cy, ev.clientX - cx) - a0) * 180 / Math.PI) / 5) % 72) + 72) % 72; t.s = clamp(Math.round(from.s * Math.hypot(ev.clientX - cx, ev.clientY - cy) / d0), MIN_S, MAX_S); }
        else { t.x = Math.round(clamp(from.x + (ev.clientX - x0) / box.width * 1000, 40, 960)); t.y = Math.round(clamp(from.y + (ev.clientY - y0) / box.height * 1000, 40, 960)); }
        node.style.cssText = css(t);
      };
      const up = ev => { if (ev.pointerId !== e.pointerId) return; window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); node.classList.remove('lift'); if (moved) { drawTools(); saved(); } };
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    };
    el.onkeydown = e => {
      const t = page().s[i], step = e.shiftKey ? 50 : 15, mv = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step * 1.6], ArrowDown: [0, step * 1.6] }[e.key];
      const key = { '+': 'big', '=': 'big', '-': 'small', '[': 'left', ']': 'right', Delete: 'peel', Backspace: 'peel' }[e.key];
      if (e.key === 'Enter' || e.key === ' ') select(i);
      else if (e.key === 'Escape' && sel >= 0) { e.stopPropagation(); select(-1); $(`.skb-s[data-i="${i}"]`).focus(); return; }
      else if (mv) { remember(); sel = i; t.x = Math.round(clamp(t.x + mv[0], 40, 960)); t.y = Math.round(clamp(t.y + mv[1], 40, 960)); redraw(); if (FQ.state.slot) FQ.Slots.save(); }
      else if (key) { sel = i; tool(key); }
      else return;
      e.preventDefault(); const f = $(`.skb-s[data-i="${sel >= 0 ? sel : i}"]`); (key === 'peel' || !f ? $('.skb-page') : f).focus();
    };
  }
  /* ---------- a sticker in the drawer: tap to stick, or drag onto the page ---------- */
  function bindPick(el) {
    let dragged = false;
    el.onclick = () => { if (dragged) { dragged = false; return; } add(el.dataset.add); };
    el.ondragstart = e => e.preventDefault();
    el.onpointerdown = e => {
      if (e.button) return; dragged = false; const x0 = e.clientX, y0 = e.clientY; let ghost = null;
      const move = ev => {
        if (ev.pointerId !== e.pointerId) return;
        if (!ghost) { if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return; dragged = true; ghost = document.createElement('div'); ghost.className = 'skb-ghost'; ghost.style.width = $('.skb-page').clientWidth * .16 + 'px'; ghost.innerHTML = A.html(el.dataset.add); document.body.appendChild(ghost); A.paint(ghost); host.classList.add('dragging'); }
        ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
      };
      const end = ev => {
        if (ev.pointerId !== e.pointerId) return; window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', end); window.removeEventListener('pointercancel', end);
        if (!ghost) return; ghost.remove(); host.classList.remove('dragging'); setTimeout(() => { dragged = false; }, 50);
        const b = $('.skb-page').getBoundingClientRect();
        if (ev.type === 'pointerup' && ev.clientX > b.left && ev.clientX < b.right && ev.clientY > b.top && ev.clientY < b.bottom) add(el.dataset.add, (ev.clientX - b.left) / b.width * 1000, (ev.clientY - b.top) / b.height * 1000);
      };
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
    };
  }
  function mount(root, todo) {
    host = root.querySelector('.skb'); sel = -1; undo = []; tab = todo && todo.bg ? 'page' : 'mine'; drawAll();
    $('.skb-page').onpointerdown = e => { if (e.target === e.currentTarget) select(-1); };
    if (todo && todo.add) add(todo.add);
    if (todo && todo.bg && bgOwned(todo.bg)) { page().b = todo.bg; drawPage(); drawTray(); saved(); }
  }
  // from the Shop or the Trophy Case: open the book and stick it
  function open(todo) { go('me', todo); const m = document.getElementById('main'); if (m) m.scrollTop = 0; }

  return { items, art, level, setHTML, hydrate, html, mount, open, pack, unpack, has, owned, setDone, kindsUsed, book, bgOwned, MAX };
})();
