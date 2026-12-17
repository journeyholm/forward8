/* Forward Quest — Bonus game: CAFÉ RUSH
   Right answers bring deliveries. Click customers to serve them before they lose patience.
   Lesson power-ups: ⚡ Power Card (instant delivery), 🪤 Trap Buster (Rush Hour: serve everyone), 🛡️ Shields (keep a leaving customer), Hot Start, Gold Round. */
window.FQ = window.FQ || {};
FQ.Games = FQ.Games || {};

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
  let deck = bank.slice(), qi = 0;
  const GOAL = 30;

  host.innerHTML = `<div class="game cafe">
    <div class="gmain cafe-scene">
      <div class="gtop"><span class="gclock">⏱ <span class="tl">${fmt(left)}</span></span><div class="gtimer"><i style="width:100%"></i></div>
        <div class="ggold">💵 <span class="cash">0</span></div><div class="ggold">😊 <span class="sv">0</span></div><div class="ggold">😤 <span class="lost">0</span></div></div>
      <div class="powerbar"></div>
      <div class="counter"><div class="lights">${'<i></i>'.repeat(9)}</div>
        <div class="cafewall"><div class="cwin">☁️<span>🌤️</span></div><div class="menuboard">☕ MENU ☕<small>Cocoa · Donut · Cookie · Pie · Juice<br>$3 each + tips for speed!</small><div class="goalbar"><i></i><span>Goal $${GOAL}</span></div></div><div class="cwin">🌳<span>🐦</span></div></div>
        <div class="cust-row"></div><div class="countertop"></div></div>
      <div class="shelf"></div>
      <div class="truckway"></div>
      <div class="cmsg"></div>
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
    b.setAttribute('aria-label', `Customer wants ${c.order.map(k => MENU.find(m => m.k === k).n).join(', ')}. Press to serve.`); b.innerHTML = `<div class="bubble">${c.order.map(k => MENU.find(m => m.k === k).e).join('')}</div><div class="face">${c.face}<span class="mood">😊</span></div><div class="patience"><i></i></div>`;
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
  function flyItems(c, keys) {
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
    if (!free && !canServe(c)) { msg('Not enough stock for that order! Answer questions to restock. 📦', true); const el = row.querySelector(`[data-c="${c.id}"]`); el && el.animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], { duration: 250 }); return; }
    if (!free) { c.order.forEach(k => stock[k]--); flyItems(c, c.order); }
    const tip = Math.round(c.p / c.max * 5) * (goldOn ? 2 : 1); const pay = c.order.length * 3 * (goldOn ? 2 : 1);
    cash += pay + tip; served++;
    const el = row.querySelector(`[data-c="${c.id}"]`); if (el) { const r = el.getBoundingClientRect(); K.float(gmain, `+$${pay + tip}`, r.left + r.width / 2, r.top, 'money'); K.burst(gmain, r.left + r.width / 2, r.top + 30, ['💵', '✨'], 8); }
    leave(c, true);
    msg(`😊 Order served! +$${pay}${tip ? ` +$${tip} tip` : ''}${goldOn ? ' (Gold Round ×2!)' : ''}`);
    drawShelf();
    host.querySelector('.cash').parentElement.classList.remove('pop'); void host.offsetWidth; host.querySelector('.cash').parentElement.classList.add('pop');
  }
  function restock(n) {
    const needs = customers.flatMap(c => c.order); const got = [];
    for (let i = 0; i < n; i++) { const k = needs.length && Math.random() < .75 ? needs[Math.random() * needs.length | 0] : MENU[Math.random() * MENU.length | 0].k; stock[k]++; got.push(k); }
    const tr = host.querySelector('.truckway'); tr.innerHTML = `<span class="truck">🚚<i>${got.map(k => MENU.find(m => m.k === k).e).join('')}</i></span>`;
    setTimeout(() => drawShelf(got), 350);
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
    qbody.innerHTML = `${q.tag ? `<span class="qtag">${q.tag}</span>` : ''}<div class="tqq ${q.comeback ? 'comeback' : ''}">${FQ.esc(q.q)}</div><div class="tqa">${order.map((o, i) => `<button data-i="${i}">${FQ.esc(o.t)}</button>`).join('')}</div><div class="selcount tqm">${streak >= 2 ? `🔥 Streak ${streak}: bigger deliveries!` : `Correct = restock ${base} items`}</div>`;
    qbody.querySelectorAll('button').forEach(b => b.onclick = () => {
      if (over) return; answered++;
      const o = order[+b.dataset.i];
      qbody.querySelectorAll('button').forEach(x => x.disabled = true);
      if (o.ok) { correct++; streak++; const n = base + (streak >= 3 ? 1 : 0); restock(n); b.classList.add('ok'); qbody.querySelector('.tqm').textContent = `✅ Delivery! +${n} items${q.comeback ? ' (Comeback ×2!)' : ''}`; setTimeout(ask, 450); }
      else { streak = 0; b.classList.add('no'); qbody.querySelectorAll('button').forEach((x, k) => { if (order[k].ok) x.classList.add('ok'); }); qbody.querySelector('.tqm').innerHTML = `❌ The right answer is green.${q.why ? `<br><small>${FQ.esc(q.why)}</small>` : ''}`; setTimeout(ask, 2000); }
    });
  }

  function end() {
    if (over) return; over = true;
    clearInterval(timer); clearInterval(spawnT); clearInterval(tick);
    const stars = cash >= GOAL * 2 ? 3 : cash >= GOAL ? 2 : cash >= GOAL / 2 ? 1 : 0;
    const res = { gold: cash * 10, correct, answered, win: stars >= 2, label: stars ? '⭐'.repeat(stars) : '☆', score: cash, place: stars >= 2 ? 1 : 3 };
    host.querySelector('.gmain').innerHTML = `<div class="gstage"><div class="gintro end"><div class="trophy ${stars >= 2 ? 'win' : ''}">${stars >= 2 ? '🏆' : '☕'}</div><h2>${stars >= 2 ? 'Café Superstar!' : 'Closing Time!'}</h2>
      <p class="endstars">${[0, 1, 2].map(i => `<span style="animation-delay:${i * .25}s">${i < stars ? '⭐' : '☆'}</span>`).join('')}</p>
      <p style="font-size:20px">💵 $${cash} earned · 😊 ${served} served · 😤 ${lost} walked out · ✅ ${correct}/${answered} correct</p>
      ${K.endExtra(key, cash)}
      <p>${stars >= 2 ? 'Your answers kept the shelves full!' : `Goal: $${GOAL} for 2 stars. Earn Power Cards in the lesson for express deliveries!`}</p>
      <div class="submitbar" style="justify-content:center">${opts.onEnd ? `<button class="btn yellow big" data-done>${opts.doneLabel || 'Continue ▶'}</button>` : ''}<button class="btn white" data-again>🔁 Play Again</button></div></div></div>`;
    if (stars >= 2) FQ.confetti();
    const d = host.querySelector('[data-done]'); if (d) d.onclick = () => opts.onEnd(res);
    host.querySelector('[data-again]').onclick = () => FQ.Games.cafe(host, bank, opts);
    if (opts.onFinish) opts.onFinish(res);
  }

  function start() {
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
  qbody.innerHTML = K.introHTML('☕ Café Rush', `Customers want treats! Answer questions to get deliveries, then <b>click a customer</b> to serve them. Serve fast for tips. Goal: <b>$${GOAL}</b>.`, lo, key);
  qbody.querySelector('[data-start]').onclick = () => { qbody.innerHTML = ''; K.countdown(gmain, start); };
  return { stop() { over = true; clearInterval(timer); clearInterval(spawnT); clearInterval(tick); } };
};
