/* Forward Quest — Bonus game: CAFÉ RUSH
   Right answers bring deliveries. Click customers to serve them before they lose patience.
   Lesson power-ups: ⚡ Power Card (instant delivery), 🪤 Trap Buster (Rush Hour: serve everyone), 🛡️ Shields (keep a leaving customer), Hot Start, Gold Round. */
window.FQ = window.FQ || {};
FQ.Games = FQ.Games || {};

/* drawings: the café wall, the barista (the student's avatar), and the delivery van */
FQ.cafeArt = () => `<svg class="cafeart" viewBox="0 0 900 330" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="cfw" x2="0" y2="1"><stop offset="0" stop-color="#fef3c7"/><stop offset="1" stop-color="#fcd9a0"/></linearGradient><linearGradient id="cfs" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#e0f2fe"/></linearGradient><radialGradient id="cfl"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9"/><stop offset="1" stop-color="#fde68a" stop-opacity="0"/></radialGradient></defs>
  <path d="M0 0H900V330H0z" fill="url(#cfw)"/><g fill="#fbbf6b" opacity=".35">${[...Array(13)].map((_, i) => `<path d="M${i * 72} 0h30v330h-30z"/>`).join('')}</g><path d="M0 250H900V330H0z" fill="#b4693a"/><path d="M0 250H900V258H0z" fill="#8a4b24"/><g stroke="#8a4b24" stroke-width="3" opacity=".6">${[...Array(15)].map((_, i) => `<path d="M${30 + i * 60} 262v68"/>`).join('')}</g>
  <g><rect x="52" y="52" width="178" height="142" rx="12" fill="#7c3f1d"/><rect x="62" y="62" width="158" height="122" rx="6" fill="url(#cfs)"/><circle cx="188" cy="90" r="15" fill="#fde047"/><g class="s-drift"><path d="M74 102c0-14 20-16 24-6c8-12 28-6 26 6c10 0 10 12 0 12H82c-10 0-12-10-8-12z" fill="#fff"/></g><path d="M62 160l26-26 20 18 30-34 34 36 20-14 28 22v22H62z" fill="#4ade80"/><rect x="150" y="136" width="30" height="48" fill="#f87171"/><path d="M144 138l21-20 21 20z" fill="#991b1b"/><path d="M141 62v122M62 122h158" stroke="#7c3f1d" stroke-width="7"/></g>
  <g><rect x="670" y="52" width="178" height="142" rx="12" fill="#7c3f1d"/><rect x="680" y="62" width="158" height="122" rx="6" fill="url(#cfs)"/><path d="M680 168c30-14 60-6 80-10s50-8 78 4v22H680z" fill="#4ade80"/><path d="M716 170v-34" stroke="#92400e" stroke-width="8"/><circle cx="716" cy="122" r="25" fill="#16a34a"/><circle cx="706" cy="112" r="10" fill="#4ade80"/><g class="s-drift slow"><path d="M770 92c0-10 16-12 20-4c8-10 22-4 20 6c8 0 8 10 0 10h-34c-8 0-10-8-6-12z" fill="#fff"/></g><path d="M759 62v122M680 122h158" stroke="#7c3f1d" stroke-width="7"/></g>
  <g><rect x="270" y="150" width="130" height="9" rx="3" fill="#7c3f1d"/><rect x="500" y="150" width="130" height="9" rx="3" fill="#7c3f1d"/>${[[280, '#f87171'], [308, '#60a5fa'], [336, '#4ade80'], [364, '#fbbf24'], [512, '#c084fc'], [540, '#fb923c'], [568, '#2dd4bf'], [596, '#f472b6']].map(([x, c]) => `<rect x="${x}" y="118" width="22" height="32" rx="5" fill="${c}"/><rect x="${x + 2}" y="113" width="18" height="8" rx="2" fill="#7c3f1d"/><rect x="${x + 4}" y="128" width="14" height="11" rx="2" fill="#fff" opacity=".85"/>`).join('')}</g>
  <g class="lampglow"><circle cx="270" cy="62" r="62" fill="url(#cfl)"/><circle cx="630" cy="62" r="62" fill="url(#cfl)"/></g><g stroke="#57290f" stroke-width="4"><path d="M270 0v30M630 0v30"/></g><path d="M246 52C250 36 260 30 270 30S290 36 294 52zM606 52C610 36 620 30 630 30S650 36 654 52z" fill="#dc2626"/></svg>`;
FQ.baristaArt = av => `<svg viewBox="0 0 120 170" aria-hidden="true"><path d="M22 170C18 118 34 96 60 96S102 118 98 170z" fill="#0f766e"/><path d="M38 170V118H82V170z" fill="#fff"/><path d="M44 118L48 98M76 118L72 98" stroke="#fff" stroke-width="6"/><path d="M48 136h24v12c0 6-24 6-24 0z" fill="#fde68a"/><g class="br-arm"><path d="M92 120C108 122 112 134 108 146" stroke="#0f766e" stroke-width="15" stroke-linecap="round" fill="none"/><circle cx="108" cy="148" r="8" fill="#fde7c3"/></g><g class="br-head"><text x="60" y="92" font-size="60" text-anchor="middle">${av}</text><path d="M34 34C20 30 24 10 40 14C46 0 74 0 80 14C96 10 100 30 86 34V44H34z" fill="#fff" stroke="#e2e8f0" stroke-width="2"/><path d="M34 38h52v8H34z" fill="#f43f5e"/></g></svg>`;
FQ.vanArt = () => `<svg viewBox="0 0 120 64" aria-hidden="true"><rect x="4" y="6" width="74" height="44" rx="7" fill="#f43f5e"/><path d="M78 18H96C102 18 104 22 108 30L114 34V50H78z" fill="#fb7185"/><path d="M84 23H95C99 23 101 28 103 33H84z" fill="#bae6fd"/><rect x="4" y="38" width="110" height="5" fill="#fff" opacity=".8"/><path d="M28 14h26l-3 16H31z" fill="#fff"/><path d="M54 17c8 0 8 9-1 9" fill="none" stroke="#fff" stroke-width="3"/><g class="whl"><circle cx="28" cy="51" r="10" fill="#1e293b"/><path d="M28 45v12M22 51h12" stroke="#cbd5e1" stroke-width="3"/></g><g class="whl"><circle cx="92" cy="51" r="10" fill="#1e293b"/><path d="M92 45v12M86 51h12" stroke="#cbd5e1" stroke-width="3"/></g></svg>`;

FQ.Games.cafe = function (host, bank, opts = {}) {
  const K = FQ.GameKit, kit = opts.kit || {};
  const lo = { ...(kit.loadout || K.loadout(null)) };
  const key = (kit.key || 'arcade') + ':cafe';
  const seconds = opts.seconds || 150, T = K.tier();
  const MENU = [{ k: 'cocoa', e: '☕', n: 'Cocoa' }, { k: 'donut', e: '🍩', n: 'Donut' }, { k: 'cookie', e: '🍪', n: 'Cookie' }, { k: 'pie', e: '🥧', n: 'Pie' }, { k: 'juice', e: '🧃', n: 'Juice' }];
  const FACES = ['🧑', '👩', '👨', '🧒', '👧', '👦', '🧔', '👵', '👴', '🧑‍🎓', '👩‍🏫', '🧑‍🍳'];
  const stock = Object.fromEntries(MENU.map(m => [m.k, 1]));
  let cash = 0, served = 0, lost = 0, correct = 0, answered = 0, left = seconds, over = false, streak = 0, goldOn = false;
  let customers = [], nextId = 1, timer = null, spawnT = null, tick = null;
  let deck = bank.slice(), qi = 0; const missed = [];
  const GOAL = 30;

  host.innerHTML = `<div class="game cafe">
    <div class="gmain cafe-scene">
      <div class="gtop"><span class="gclock">⏱ <span class="tl">${fmt(left)}</span></span><div class="gtimer"><i style="width:100%"></i></div>
        <div class="ggold">💵 <span class="cash">0</span></div><div class="ggold">😊 <span class="sv">0</span></div><div class="ggold">😤 <span class="lost">0</span></div></div>
      <div class="powerbar"></div>
      <div class="counter">${FQ.cafeArt()}<div class="lights">${'<i></i>'.repeat(9)}</div>
        <div class="menuboard">$3 each + tips for speed<div class="goalbar"><i></i><span>Goal $${GOAL}</span></div></div>
        <div class="barista">${FQ.baristaArt((FQ.state.shop && FQ.state.shop.avatar) || '⭐')}</div><div class="cust-row"></div><div class="countertop"></div></div>
      <div class="shelf"></div>
      <div class="truckway"></div>
      <div class="cmsg"></div>
      <div class="gk-cover"></div>
    </div>
    <div class="board tq"><h3>📦 Restock <small class="tier">${T.icon} ${T.name} rush</small></h3><div class="tqbody"></div><button class="btn small red" data-quit style="margin-top:auto">Close Café</button></div>
  </div>`;
  const row = host.querySelector('.cust-row'), shelf = host.querySelector('.shelf'), qbody = host.querySelector('.tqbody'), gmain = host.querySelector('.gmain');
  host.querySelector('[data-quit]').onclick = () => end();
  function fmt(s) { return Math.floor(s / 60) + ':' + String(Math.max(0, s) % 60).padStart(2, '0'); }
  function msg(t, bad) { FQ.say && FQ.say(t); const m = host.querySelector('.cmsg'); m.textContent = t; m.classList.toggle('bad', !!bad); m.classList.remove('show'); void m.offsetWidth; m.classList.add('show'); }

  function drawShelf(bump) {
    if (!host.querySelector('.cash')) return;
    shelf.innerHTML = MENU.map(m => `<div class="shelfitem ${stock[m.k] ? '' : 'empty'} ${bump && bump.includes(m.k) ? 'bump' : ''}" data-k="${m.k}"><span class="e">${m.e}${m.k === 'cocoa' && stock[m.k] ? '<i class="steam">♨️</i>' : ''}</span><b>${stock[m.k]}</b><small>${m.n}</small></div>`).join('');
    host.querySelector('.cash').textContent = cash; host.querySelector('.sv').textContent = served; host.querySelector('.lost').textContent = lost;
    host.querySelector('.goalbar i').style.width = Math.min(100, cash / GOAL * 100) + '%';
    refreshReady();
  }
  const canServe = c => c.order.every(k => stock[k] >= c.order.filter(x => x === k).length);
  const mood = c => c.p / c.max > .6 ? '😊' : c.p / c.max > .3 ? '😐' : '😠';
  function custEl(c) {
    const b = document.createElement('button'); b.className = 'cust enter'; b.dataset.c = c.id;
    b.setAttribute('aria-label', `Customer wants ${c.order.map(k => MENU.find(m => m.k === k).n).join(', ')}. Press to serve.`); b.innerHTML = `<div class="bubble">${c.order.map(k => MENU.find(m => m.k === k).e).join('')}</div><div class="person" style="--sh:${['#3b82f6', '#22c55e', '#f59e0b', '#ec4899', '#8b5cf6', '#14b8a6'][c.id % 6]}"><div class="face">${c.face}<span class="mood">😊</span></div></div><div class="patience"><i></i></div>`;
    b.onclick = () => serve(c.id); return b;
  }
  function refreshReady() { customers.forEach(c => { const el = row.querySelector(`[data-c="${c.id}"]`); if (el) el.classList.toggle('ready', canServe(c)); }); }
  function updatePatience() {
    if (!row.isConnected) return;
    customers.forEach(c => { const el = row.querySelector(`[data-c="${c.id}"]`); if (!el) return; const f = Math.max(0, c.p / c.max); const i = el.querySelector('.patience i'); i.style.width = f * 100 + '%'; i.style.background = f > .5 ? '#22c55e' : f > .25 ? '#f59e0b' : '#ef4444'; el.querySelector('.mood').textContent = mood(c); el.classList.toggle('angry', f <= .25); });
    const empty = row.querySelector('.waiting'); if (!customers.length && !empty) row.innerHTML = '<div class="waiting">Waiting for customers…</div>'; else if (customers.length && empty) empty.remove();
  }
  function addCustomer() {
    if (over || customers.length >= 4) return;
    const n = Math.random() < .5 ? 1 : Math.random() < .75 ? 2 : 3;
    const order = [...Array(n)].map(() => MENU[Math.random() * MENU.length | 0].k);
    const max = (22 + Math.random() * 10) / T.mult / FQ.pace();
    const c = { id: nextId++, face: FACES[Math.random() * FACES.length | 0], order, p: max, max };
    customers.push(c); const w = row.querySelector('.waiting'); if (w) w.remove();
    row.appendChild(custEl(c)); refreshReady(); updatePatience();
  }
  function leave(c, happy) {
    customers = customers.filter(x => x !== c);
    const el = row.querySelector(`[data-c="${c.id}"]`); if (!el) return;
    el.classList.add(happy ? 'happy' : 'storm'); el.disabled = true; el.querySelector('.mood').textContent = happy ? '😍' : '😤';
    setTimeout(() => { el.remove(); updatePatience(); }, 650);
  }
  const hop = () => { const b = host.querySelector('.barista'); if (b) { b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); } };
  function flyItems(c, keys) {
    if (FQ.still()) return;
    const el = row.querySelector(`[data-c="${c.id}"]`); if (!el) return;
    const to = el.getBoundingClientRect(), base = gmain.getBoundingClientRect();
    keys.forEach((k, i) => {
      const from = shelf.querySelector(`[data-k="${k}"]`); if (!from) return; const f = from.getBoundingClientRect();
      const s = document.createElement('div'); s.className = 'flyitem'; s.textContent = MENU.find(m => m.k === k).e; gmain.appendChild(s);
      s.animate([{ left: f.left - base.left + 20 + 'px', top: f.top - base.top + 'px', transform: 'scale(1)' }, { left: to.left - base.left + 30 + 'px', top: to.top - base.top + 20 + 'px', transform: 'scale(.6)' }], { duration: 450, delay: i * 80, easing: 'cubic-bezier(.3,-.4,.6,1)', fill: 'forwards' }).onfinish = () => s.remove();
    });
  }
  function serve(id, free) {
    const c = customers.find(x => x.id === id); if (!c || over) return;
    if (!free && !canServe(c)) { msg('Not enough stock for that order! Answer questions to restock. 📦', true); const el = row.querySelector(`[data-c="${c.id}"]`); if (el && !FQ.still()) el.animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], { duration: 250 }); return; }
    if (!free) { c.order.forEach(k => stock[k]--); flyItems(c, c.order); }
    const tip = Math.round(c.p / c.max * 5) * (goldOn ? 2 : 1); const pay = c.order.length * 3 * (goldOn ? 2 : 1);
    cash += pay + tip; served++; hop();
    const el = row.querySelector(`[data-c="${c.id}"]`); if (el) { const r = el.getBoundingClientRect(); K.float(gmain, `+$${pay + tip}`, r.left + r.width / 2, r.top, 'money'); setTimeout(() => { if (!over) K.burst(gmain, r.left + r.width / 2, r.top + 60, tip >= 4 ? ['💖', '✨', '⭐'] : ['✨'], 8); }, free ? 0 : 380); K.flyTo(gmain, el, host.querySelector('.cash'), '💵', Math.min(5, 1 + c.order.length)); }
    leave(c, true);
    msg(`😊 Order served! +$${pay}${tip ? ` +$${tip} tip` : ''}${goldOn ? ' (Gold Round ×2!)' : ''}`);
    drawShelf();
    host.querySelector('.cash').parentElement.classList.remove('pop'); void host.offsetWidth; host.querySelector('.cash').parentElement.classList.add('pop');
  }
  function restock(n) {
    const needs = customers.flatMap(c => c.order); const got = [];
    for (let i = 0; i < n; i++) { const k = needs.length && Math.random() < .75 ? needs[Math.random() * needs.length | 0] : MENU[Math.random() * MENU.length | 0].k; stock[k]++; got.push(k); }
    const tr = host.querySelector('.truckway'); tr.innerHTML = `<span class="truck">${FQ.vanArt()}<i>${got.map(k => MENU.find(m => m.k === k).e).join('')}</i></span>`;
    setTimeout(() => { if (over) return; drawShelf(got); got.forEach(k => { const e = shelf.querySelector(`[data-k="${k}"] b`); if (e) { const r = e.getBoundingClientRect(); FQ.FX.on(gmain).spark(r.left + r.width / 2, r.top, { n: 6, shape: 'star', speed: 150, up: 60 }); } }); }, 350);
  }

  const bar = K.powerBar(host.querySelector('.powerbar'), lo,
    { power: 'Instant delivery of 3 items your customers need', powerShort: 'Delivery', buster: 'Rush Hour: serve every waiting customer for free', busterShort: 'Rush', shield: 'Shields keep a customer from walking out' },
    { power: () => { if (over) return false; restock(3); msg('⚡ Power Card: express delivery!'); },
      buster: () => { if (over || !customers.length) { if (!over) msg('No customers to serve yet!'); return false; } customers.slice().forEach(c => serve(c.id, true)); K.banner(gmain, '🪤 RUSH HOUR! Everyone served!'); } });

  function ask() {
    if (over) return;
    if (qi >= deck.length) { deck = FQ.shuffle(bank.slice()); qi = 0; }
    const q = deck[qi++];
    const order = FQ.shuffle(q.a.map((t, i) => ({ t, ok: i === q.c })));
    const base = q.comeback ? 6 : 3;
    qbody.innerHTML = `${q.tag ? `<span class="qtag">${q.tag}</span>` : ''}<div class="tqq ${q.comeback ? 'comeback' : ''}${q.q.length > 120 ? ' longq' : ''}">${FQ.esc(q.q)}</div><div class="tqa">${order.map((o, i) => `<button data-i="${i}">${FQ.esc(o.t)}</button>`).join('')}</div><div class="selcount tqm">${streak >= 2 ? `🔥 Streak ${streak}: bigger deliveries!` : `Correct = restock ${base} items`}</div>`;
    K.deal(qbody); qbody.scrollTop = 0;
    qbody.querySelectorAll('button').forEach(b => b.onclick = () => {
      if (over) return; answered++;
      const o = order[+b.dataset.i];
      qbody.querySelectorAll('button').forEach(x => x.disabled = true);
      if (o.ok) { correct++; streak++; const n = base + (streak >= 3 ? 1 : 0); restock(n); b.classList.add('ok'); qbody.querySelector('.tqm').textContent = `✅ Delivery! +${n} items${q.comeback ? ' (Comeback ×2!)' : ''}`; setTimeout(ask, 450); }
      else { streak = 0; missed.push(q); b.classList.add('no'); qbody.querySelectorAll('button').forEach((x, k) => { if (order[k].ok) x.classList.add('ok'); }); const m = qbody.querySelector('.tqm'); m.innerHTML = `❌ The right answer is outlined.${q.why ? `<br><small>${FQ.esc(q.why)}</small>` : ''}`; m.scrollIntoView({ block: 'nearest' }); setTimeout(ask, K.readTime(q.why)); }
    });
  }

  function end() {
    if (over) return; over = true;
    clearInterval(timer); clearInterval(spawnT); clearInterval(tick);
    host.querySelector('.game').classList.add('over');
    const stars = cash >= GOAL * 2 ? 3 : cash >= GOAL ? 2 : cash >= GOAL / 2 ? 1 : 0;
    const res = { gold: cash * 10, correct, answered, win: stars >= 2, label: stars ? '⭐'.repeat(stars) : '☆', score: cash, place: stars >= 2 ? 1 : 3 };
    host.querySelector('.gmain').innerHTML = `<div class="gstage"><div class="gintro end">${K.medal(stars >= 2 ? 1 : 0)}<h2>${stars >= 2 ? 'Café Superstar!' : 'Closing Time!'}</h2>
      <p class="endstars">${[0, 1, 2].map(i => `<span style="animation-delay:${i * .25}s">${i < stars ? '⭐' : '☆'}</span>`).join('')}</p>
      ${K.statRow([['💵', '$' + cash, 'earned'], ['😊', served, 'served'], ['😤', lost, 'walked out'], ['✅', `${correct}/${answered}`, 'correct']])}
      ${K.endExtra(key, cash)}
      <p>${stars >= 2 ? 'Your answers kept the shelves full!' : `Goal: $${GOAL} for 2 stars. Earn Power Cards in the lesson for express deliveries!`}</p>
      <div class="submitbar" style="justify-content:center">${opts.onEnd ? `<button class="btn yellow big" data-done>${opts.doneLabel || 'Continue ▶'}</button>` : ''}<button class="btn white" data-again>🔁 Play Again</button></div></div></div>`;
    qbody.innerHTML = K.lookAgain(missed); host.querySelector('[data-quit]').remove(); K.cheer(host.querySelector('.gmain'), stars >= 2);
    const d = host.querySelector('[data-done]'); if (d) d.onclick = () => opts.onEnd(res);
    host.querySelector('[data-again]').onclick = () => FQ.Games.cafe(host, bank, opts);
    if (opts.onFinish) opts.onFinish(res);
  }

  function start() {
    if (over) return;
    if (lo.hot) { MENU.forEach(m => stock[m.k] += 1); K.banner(gmain, '🔥 Hot Start: shelves stocked!'); lo.hot = false; }
    drawShelf(); addCustomer(); setTimeout(addCustomer, 1500); ask();
    spawnT = setInterval(() => { if (!host.isConnected) return; addCustomer(); }, 4200 / T.mult / FQ.pace());
    tick = setInterval(() => {
      if (!host.isConnected) { over = true; clearInterval(tick); clearInterval(spawnT); clearInterval(timer); return; }
      customers.forEach(c => c.p -= .5);
      customers.filter(c => c.p <= 0).forEach(c => {
        if (bar.useShield()) { c.p = c.max * .6; msg('🛡️ Shield! A customer decided to wait a little longer.'); }
        else { lost++; leave(c, false); msg('😤 A customer got tired of waiting and left!', true); }
      });
      updatePatience(); host.querySelector('.lost').textContent = lost;
    }, 500);
    timer = setInterval(() => {
      if (!host.isConnected || !host.querySelector('.tl')) { over = true; clearInterval(timer); clearInterval(spawnT); clearInterval(tick); return; }
      left--; host.querySelector('.tl').textContent = fmt(left);
      host.querySelector('.gtimer i').style.width = (left / seconds * 100) + '%';
      host.querySelector('.gclock').classList.toggle('hurry', left <= 15);
      if (lo.gold && !goldOn && left <= 30) { goldOn = true; gmain.classList.add('goldround'); K.banner(gmain, '⭐ GOLD ROUND! Double cash and tips!', 'gold'); }
      if (left <= 0) end();
    }, 1000);
  }

  drawShelf(); updatePatience();
  const cover = host.querySelector('.gk-cover');
  cover.innerHTML = K.introHTML('☕ Café Rush', `Customers want treats! Answer questions to get deliveries, then <b>click a customer</b> to serve them. Serve fast for tips. Goal: <b>$${GOAL}</b>.`, lo, key);
  qbody.innerHTML = K.stepsHTML([['✅', 'Answer', 'Right answers bring a delivery van.'], ['📦', 'Stock up', 'Treats land on your shelf.'], ['😊', 'Serve', 'Click a customer with a green glow.'], ['💵', 'Earn', `Reach $${GOAL} for 2 stars. Faster service means bigger tips.`]]);
  cover.querySelector('[data-start]').onclick = () => { cover.remove(); qbody.innerHTML = ''; K.countdown(gmain, start); };
  return { stop() { over = true; clearInterval(timer); clearInterval(spawnT); clearInterval(tick); } };
};
