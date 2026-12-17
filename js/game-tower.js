/* Forward Quest — Bonus game: DISTRACTOR DEFENSE (tower defense)
   Answer questions to earn ⚡ energy, build and upgrade towers, and stop the Distractor Bugs before they reach the Library.
   Lesson power-ups: ⚡ Power Card (+3 energy), 🪤 Trap Buster (lightning storm), 🛡️ Shields (block a hit), Hot Start, Gold Round. */
window.FQ = window.FQ || {};
FQ.Games = FQ.Games || {};

FQ.Games.tower = function (host, bank, opts = {}) {
  const K = FQ.GameKit, kit = opts.kit || {};
  const lo = { ...(kit.loadout || K.loadout(null)) };
  const key = (kit.key || 'arcade') + ':tower';
  const seconds = opts.seconds || 150, T = K.tier();
  let over = false, raf = null, timer = null, left = seconds, goldOn = false;
  let energy = 4, hp = 10, defeated = 0, correct = 0, answered = 0, streak = 0, shake = 0, hover = null;
  let deck = bank.slice(), qi = 0;
  const BUILD = 3, UPG = 4, MAXHP = 10;

  host.innerHTML = `<div class="game tower">
    <div class="gmain meadow">
      <div class="gtop"><span class="gclock">⏱ <span class="tl">${fmt(left)}</span></span><div class="gtimer"><i style="width:100%"></i></div>
        <div class="ggold">⚡ <span class="en">${energy}</span></div><div class="ggold">❤️ <span class="hp">${hp}</span></div><div class="ggold">🐛 <span class="df">0</span></div></div>
      <div class="powerbar"></div>
      <div class="tcanvas-wrap"><canvas width="960" height="440" role="img" aria-label="Tower defense map. Answer questions to earn energy, then click a tower spot to build. Keyboard players: use the Auto-Build button."></canvas><div class="tmsg"></div></div>
      <div class="tlegend">Click a <b>⭕ spot</b> to build (⚡${BUILD}) · click a tower to upgrade (⚡${UPG}) · Bugs get tougher every wave!</div>
      <button class="btn small white autobuild" data-auto>🏗️ Auto-Build / Upgrade (keyboard friendly)</button>
    </div>
    <div class="board tq"><h3>⚡ Earn Energy <small class="tier">${T.icon} ${T.name} bugs</small></h3><div class="tqbody"></div>
      <button class="btn small red" data-quit style="margin-top:auto">End Game</button></div>
  </div>`;
  const cv = host.querySelector('canvas'), g = cv.getContext('2d'), gmain = host.querySelector('.gmain');
  const qbody = host.querySelector('.tqbody'), msg = host.querySelector('.tmsg');
  host.querySelector('[data-quit]').onclick = () => end();
  host.querySelector('[data-auto]').onclick = () => { if (over) return; const s = spots.find(p => !p.lvl && energy >= BUILD) || spots.filter(p => p.lvl && p.lvl < 3 && energy >= UPG).sort((a, b) => a.lvl - b.lvl)[0]; if (!s) return note(`Need more ⚡ (build ${BUILD}, upgrade ${UPG}).`); const r = cv.getBoundingClientRect(); cv.onclick({ clientX: r.left + s.x * r.width / cv.width, clientY: r.top + s.y * r.height / cv.height }); };
  function fmt(s) { return Math.floor(s / 60) + ':' + String(Math.max(0, s) % 60).padStart(2, '0'); }

  const path = [[0, 90], [260, 90], [260, 330], [520, 330], [520, 110], [780, 110], [780, 300], [900, 300]];
  const segs = []; let total = 0;
  for (let i = 0; i < path.length - 1; i++) { const [x1, y1] = path[i], [x2, y2] = path[i + 1]; const L = Math.hypot(x2 - x1, y2 - y1); segs.push({ x1, y1, x2, y2, L, s: total }); total += L; }
  const posAt = d => { for (const s of segs) if (d <= s.s + s.L) { const t = (d - s.s) / s.L; return [s.x1 + (s.x2 - s.x1) * t, s.y1 + (s.y2 - s.y1) * t]; } return path[path.length - 1]; };
  const spots = [[150, 180], [370, 230], [400, 40], [640, 220], [650, 400], [880, 200], [150, 20], [880, 390]].map(([x, y]) => ({ x, y, lvl: 0, cd: 0, pulse: 0 }));
  // scenery (fixed so it doesn't flicker)
  const nearPath = (x, y) => { for (const s of segs) { const t = Math.max(0, Math.min(1, ((x - s.x1) * (s.x2 - s.x1) + (y - s.y1) * (s.y2 - s.y1)) / (s.L * s.L))); if (Math.hypot(x - (s.x1 + (s.x2 - s.x1) * t), y - (s.y1 + (s.y2 - s.y1) * t)) < 48) return true; } return spots.some(p => Math.hypot(p.x - x, p.y - y) < 46) || x > 860 && y > 230 && y < 370; };
  const deco = []; let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  while (deco.length < 26) { const x = 20 + rnd() * 920, y = 20 + rnd() * 400; if (!nearPath(x, y)) deco.push({ x, y, e: ['🌳', '🌲', '🌼', '🪨', '🌷', '🍄'][rnd() * 6 | 0], s: 18 + rnd() * 16 }); }
  const bugs = [], bolts = [], parts = [], floats = [];
  let spawnT = 0, last = performance.now(), elapsed = 0, wave = 1;
  const BUG_TYPES = [
    { e: '🐛', hp: 3, sp: 38, name: 'Wrong Scope' }, { e: '🪲', hp: 6, sp: 30, name: 'Too Extreme' },
    { e: '🦟', hp: 2, sp: 62, name: 'Misread' }, { e: '🕷️', hp: 10, sp: 24, name: 'Opposite' }
  ];
  function spawn() {
    const pool = BUG_TYPES.slice(0, Math.min(4, 1 + Math.floor(elapsed / 30)));
    const t = pool[Math.random() * pool.length | 0];
    const m = (1 + elapsed / 90) * T.mult;
    bugs.push({ ...t, d: 0, hp: t.hp * m, max: t.hp * m, hit: 0, ph: Math.random() * 6 });
  }

  const toXY = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
  cv.onmousemove = e => { const [x, y] = toXY(e); hover = spots.find(p => Math.hypot(p.x - x, p.y - y) < 34) || null; };
  cv.onmouseleave = () => hover = null;
  cv.onclick = e => {
    if (over) return;
    const [x, y] = toXY(e);
    const s = spots.find(p => Math.hypot(p.x - x, p.y - y) < 34); if (!s) return;
    if (s.lvl === 0) { if (energy < BUILD) return note(`Need ⚡${BUILD} to build. Answer questions!`); energy -= BUILD; s.lvl = 1; s.pulse = 1; note('🏰 Tower built!'); }
    else if (s.lvl < 3) { if (energy < UPG) return note(`Need ⚡${UPG} to upgrade.`); energy -= UPG; s.lvl++; s.pulse = 1; note(`⬆️ Tower upgraded to level ${s.lvl}!`); }
    else note('That tower is maxed out! ⭐');
    for (let i = 0; i < 12; i++) parts.push({ x: s.x, y: s.y, vx: (Math.random() - .5) * 220, vy: (Math.random() - .5) * 220, t: .5, c: '#facc15' });
    hud();
  };
  function note(t) { FQ.say && FQ.say(t); msg.textContent = t; msg.classList.add('show'); clearTimeout(note.t); note.t = setTimeout(() => msg.classList.remove('show'), 1400); }
  function hud() { if (!host.querySelector('.en')) return; host.querySelector('.en').textContent = energy; host.querySelector('.hp').textContent = Math.max(0, hp); host.querySelector('.df').textContent = defeated; }
  function addEnergy(n, why) { energy += n; hud(); const en = host.querySelector('.en'); if (!en) return; const el = en.parentElement; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); if (why) note(why); }

  const bar = K.powerBar(host.querySelector('.powerbar'), lo,
    { power: '+3 energy right now', powerShort: '+3 ⚡', buster: 'Lightning storm: zap every bug on the screen', busterShort: 'Storm', shield: 'Shields block one bug from hitting the Library' },
    { power: () => { if (over) return false; addEnergy(3, '⚡ Power Card: +3 energy!'); },
      buster: () => { if (over || !bugs.length) { if (!over) note('No bugs to zap yet!'); return false; } bugs.forEach(b => { const [x, y] = posAt(b.d); bolts.push({ x: x, y: -10, tx: x, ty: y, t: 0, storm: true }); b.hp = 0; }); gmain.classList.add('flash'); setTimeout(() => gmain.classList.remove('flash'), 300); K.banner(gmain, '🪤⚡ TRAP BUSTER STORM!'); } });

  function kill(b) {
    const [x, y] = posAt(b.d); defeated++;
    for (let i = 0; i < 10; i++) parts.push({ x, y, vx: (Math.random() - .5) * 260, vy: (Math.random() - .5) * 260 - 60, t: .6, c: ['#22c55e', '#86efac', '#fde047'][i % 3] });
    floats.push({ x, y: y - 18, t: .9, txt: '+1' });
  }
  function step(now) {
    if (over || !host.isConnected) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now; elapsed += dt;
    const w = 1 + Math.floor(elapsed / 30); if (w > wave) { wave = w; K.banner(gmain, `🌊 Wave ${wave}! Tougher bugs incoming`); }
    spawnT -= dt; if (spawnT <= 0) { spawn(); spawnT = Math.max(.7, 2.6 - elapsed / 70) / FQ.pace(); }
    bugs.forEach(b => { b.d += b.sp * dt * FQ.pace(); b.ph += dt * 10; b.hit = Math.max(0, b.hit - dt); });
    for (let i = bugs.length - 1; i >= 0; i--) if (bugs[i].d >= total) {
      bugs.splice(i, 1);
      if (bar.useShield()) { note('🛡️ Shield blocked a bug!'); continue; }
      hp--; shake = .35; hud(); note('📚 A bug reached the Library!'); if (hp <= 0) return end();
    }
    const rate = goldOn ? .6 : 1;
    spots.forEach(s => {
      s.pulse = Math.max(0, s.pulse - dt * 2);
      if (!s.lvl) return; s.cd -= dt; if (s.cd > 0) return;
      const range = 120 + s.lvl * 25;
      let target = null, best = -1;
      bugs.forEach(b => { const [x, y] = posAt(b.d); if (b.hp > 0 && Math.hypot(x - s.x, y - s.y) < range && b.d > best) { best = b.d; target = b; } });
      if (target) { s.cd = (.75 - s.lvl * .1) * rate; bolts.push({ x: s.x, y: s.y - 10, bug: target, dmg: s.lvl === 3 ? 3 : s.lvl, t: 0, lvl: s.lvl }); }
    });
    for (let i = bolts.length - 1; i >= 0; i--) {
      const z = bolts[i]; z.t += dt * (z.storm ? 3 : 5);
      if (z.bug) { const [x, y] = posAt(z.bug.d); z.tx = x; z.ty = y; }
      if (z.t >= 1) { if (z.bug && bugs.includes(z.bug)) { z.bug.hp -= z.dmg; z.bug.hit = .12; } bolts.splice(i, 1); }
    }
    for (let i = bugs.length - 1; i >= 0; i--) if (bugs[i].hp <= 0) { kill(bugs[i]); bugs.splice(i, 1); hud(); }
    parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 400 * dt; p.t -= dt; }); for (let i = parts.length - 1; i >= 0; i--) if (parts[i].t <= 0) parts.splice(i, 1);
    floats.forEach(f => { f.y -= 30 * dt; f.t -= dt; }); for (let i = floats.length - 1; i >= 0; i--) if (floats[i].t <= 0) floats.splice(i, 1);
    shake = Math.max(0, shake - dt);
    draw(now); raf = requestAnimationFrame(step);
  }

  function draw(now = 0) {
    g.save();
    if (shake) g.translate((Math.random() - .5) * 12 * shake, (Math.random() - .5) * 12 * shake);
    // grass with soft tiles
    g.fillStyle = goldOn ? '#d9f99d' : '#bbf7d0'; g.fillRect(-10, -10, cv.width + 20, cv.height + 20);
    g.fillStyle = 'rgba(22,163,74,.07)'; for (let x = 0; x < 960; x += 40) for (let y = (x / 40 % 2) * 40; y < 440; y += 80) g.fillRect(x, y, 40, 40);
    // road: shadow, edge, dirt, dashed center
    const road = (c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); path.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
    road('rgba(0,0,0,.08)', 62); road('#b08955', 54); road('#e8d3ad', 42);
    g.setLineDash([10, 14]); g.lineDashOffset = -now / 40; road('rgba(176,137,85,.5)', 3); g.setLineDash([]);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#000'; deco.forEach(d => { g.font = d.s + 'px serif'; g.fillText(d.e, d.x, d.y); });
    // library
    g.fillStyle = 'rgba(0,0,0,.12)'; g.beginPath(); g.ellipse(920, 330, 40, 10, 0, 0, 7); g.fill();
    g.fillStyle = '#000'; g.font = '56px serif'; g.fillText('🏛️', 920, 290);
    g.fillStyle = '#fff'; g.fillRect(884, 244, 72, 10); g.fillStyle = hp > 5 ? '#22c55e' : hp > 2 ? '#f59e0b' : '#ef4444'; g.fillRect(885, 245, 70 * Math.max(0, hp) / MAXHP, 8);
    g.font = 'bold 12px sans-serif'; g.fillStyle = '#14532d'; g.fillText('LIBRARY', 920, 340);
    // tower spots & towers
    spots.forEach(s => {
      if (hover === s && s.lvl) { g.fillStyle = 'rgba(124,58,237,.10)'; g.beginPath(); g.arc(s.x, s.y, 120 + s.lvl * 25, 0, 7); g.fill(); }
      if (!s.lvl) {
        const a = energy >= BUILD; g.strokeStyle = a ? 'rgba(91,63,217,.85)' : 'rgba(91,63,217,.35)'; g.lineWidth = 3; g.setLineDash([6, 5]); g.lineDashOffset = a ? -now / 60 : 0;
        g.beginPath(); g.arc(s.x, s.y, 24 + (a ? Math.sin(now / 250) * 2 : 0), 0, 7); g.stroke(); g.setLineDash([]); g.font = 'bold 13px sans-serif'; g.fillStyle = '#5b3fd9'; g.fillText('⚡' + BUILD, s.x, s.y);
      } else {
        const r = 26 + s.pulse * 8;
        g.fillStyle = 'rgba(0,0,0,.15)'; g.beginPath(); g.ellipse(s.x, s.y + 22, 26, 8, 0, 0, 7); g.fill();
        g.fillStyle = ['', '#c4b5fd', '#8b5cf6', '#f59e0b'][s.lvl]; g.beginPath(); g.arc(s.x, s.y, r, 0, 7); g.fill();
        g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke();
        for (let k = 0; k < s.lvl; k++) { g.fillStyle = '#fde047'; g.beginPath(); g.arc(s.x - 10 + k * 10, s.y + 32, 4, 0, 7); g.fill(); }
        g.fillStyle = '#000'; g.font = '30px serif'; g.fillText(['', '✏️', '🖋️', '🪄'][s.lvl], s.x, s.y - 2 - (s.lvl === 3 ? Math.sin(now / 200) * 2 : 0));
        if (s.lvl < 3 && energy >= UPG) { g.font = 'bold 11px sans-serif'; g.fillStyle = '#16a34a'; g.fillText('⬆', s.x + 22, s.y - 22); }
      }
    });
    // bugs
    bugs.forEach(b => {
      const [x, y] = posAt(b.d); const bob = Math.sin(b.ph) * 3;
      g.fillStyle = 'rgba(0,0,0,.15)'; g.beginPath(); g.ellipse(x, y + 14, 13, 4, 0, 0, 7); g.fill();
      g.save(); g.translate(x, y + bob); g.rotate(Math.sin(b.ph * .7) * .15); g.fillStyle = '#000'; g.font = '30px serif'; g.fillText(b.e, 0, 0); g.restore();
      if (b.hit > 0) { g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(x, y + bob, 16, 0, 7); g.fill(); }
      g.fillStyle = '#ef4444'; g.fillRect(x - 16, y - 26, 32, 5); g.fillStyle = '#22c55e'; g.fillRect(x - 16, y - 26, 32 * Math.max(0, b.hp / b.max), 5);
    });
    // bolts
    bolts.forEach(z => {
      const x = z.x + (z.tx - z.x) * z.t, y = z.y + (z.ty - z.y) * z.t;
      g.strokeStyle = z.storm ? 'rgba(250,204,21,.9)' : ['', '#a78bfa', '#7c3aed', '#f59e0b'][z.lvl]; g.lineWidth = z.storm ? 5 : 4;
      g.beginPath(); g.moveTo(x - (z.tx - z.x) * .12, y - (z.ty - z.y) * .12); g.lineTo(x, y); g.stroke();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, z.storm ? 6 : 4, 0, 7); g.fill();
    });
    parts.forEach(p => { g.globalAlpha = Math.max(0, p.t * 2); g.fillStyle = p.c; g.fillRect(p.x - 3, p.y - 3, 6, 6); }); g.globalAlpha = 1;
    floats.forEach(f => { g.globalAlpha = Math.max(0, f.t); g.font = 'bold 18px sans-serif'; g.fillStyle = '#15803d'; g.fillText(f.txt, f.x, f.y); }); g.globalAlpha = 1;
    g.restore();
  }

  function ask() {
    if (over) return;
    if (qi >= deck.length) { deck = FQ.shuffle(bank.slice()); qi = 0; }
    const q = deck[qi++];
    const order = FQ.shuffle(q.a.map((t, i) => ({ t, ok: i === q.c })));
    const base = (q.comeback ? 4 : 2) * (goldOn ? 2 : 1);
    qbody.innerHTML = `${q.tag ? `<span class="qtag">${q.tag}</span>` : ''}<div class="tqq ${q.comeback ? 'comeback' : ''}">${FQ.esc(q.q)}</div><div class="tqa">${order.map((o, i) => `<button data-i="${i}">${FQ.esc(o.t)}</button>`).join('')}</div><div class="selcount tqm">${streak >= 2 ? `🔥 Streak ${streak}: +1 bonus ⚡` : `Correct = +${base} ⚡`}</div>`;
    qbody.querySelectorAll('button').forEach(b => b.onclick = () => {
      if (over) return; answered++;
      const o = order[+b.dataset.i];
      qbody.querySelectorAll('button').forEach(x => x.disabled = true);
      if (o.ok) { correct++; streak++; const gain = base + (streak >= 3 ? 1 : 0); addEnergy(gain); b.classList.add('ok'); qbody.querySelector('.tqm').textContent = `✅ +${gain} ⚡${q.comeback ? ' (Comeback ×2!)' : ''}`; setTimeout(ask, 450); }
      else { streak = 0; b.classList.add('no'); qbody.querySelectorAll('button').forEach((x, k) => { if (order[k].ok) x.classList.add('ok'); }); qbody.querySelector('.tqm').innerHTML = `❌ The right answer is green.${q.why ? `<br><small>${FQ.esc(q.why)}</small>` : ''}`; setTimeout(ask, 2000); }
    });
  }

  function end() {
    if (over) return; over = true;
    cancelAnimationFrame(raf); clearInterval(timer);
    const win = hp > 0;
    const res = { gold: defeated * 10 + correct * 15, correct, answered, win, label: win ? '🏰 Defended!' : '💥 Overrun', score: defeated, place: win ? 1 : 4 };
    host.querySelector('.gmain').innerHTML = `<div class="gstage"><div class="gintro end"><div class="trophy ${win ? 'win' : ''}">${win ? '🏰' : '💥'}</div><h2>${win ? 'Library Defended!' : 'The Bugs Got Through!'}</h2>
      <p style="font-size:22px">🐛 ${defeated} bugs zapped · ❤️ ${Math.max(0, hp)} left · ✅ ${correct}/${answered} correct</p>
      ${K.endExtra(key, defeated)}
      <p>${win ? 'Every right answer powered your towers. Nice defending!' : 'Tip: build early and save Trap Busters for big waves. Earn more in the lesson!'}</p>
      <div class="submitbar" style="justify-content:center">${opts.onEnd ? `<button class="btn yellow big" data-done>${opts.doneLabel || 'Continue ▶'}</button>` : ''}<button class="btn white" data-again>🔁 Play Again</button></div></div></div>`;
    if (win) FQ.confetti();
    const d = host.querySelector('[data-done]'); if (d) d.onclick = () => opts.onEnd(res);
    host.querySelector('[data-again]').onclick = () => FQ.Games.tower(host, bank, opts);
    if (opts.onFinish) opts.onFinish(res);
  }

  function start() {
    if (lo.hot) { const s = spots[1]; s.lvl = 1; s.pulse = 1; energy += 2; K.banner(gmain, '🔥 Hot Start: free tower + 2 energy!'); lo.hot = false; }
    hud(); ask(); last = performance.now(); raf = requestAnimationFrame(step);
    timer = setInterval(() => {
      if (!host.isConnected) { over = true; clearInterval(timer); return; }
      left--; host.querySelector('.tl').textContent = fmt(left);
      host.querySelector('.gtimer i').style.width = (left / seconds * 100) + '%';
      host.querySelector('.gclock').classList.toggle('hurry', left <= 15);
      if (lo.gold && !goldOn && left <= 30) { goldOn = true; gmain.classList.add('goldround'); K.banner(gmain, '⭐ GOLD ROUND! Double energy + faster towers!', 'gold'); }
      if (left <= 0) end();
    }, 1000);
  }

  draw();
  qbody.innerHTML = K.introHTML('🏰 Distractor Defense', `Distractor Bugs are marching toward your Library! Answer questions to earn ⚡ energy, then click the ⭕ spots to build towers. You start with ⚡${energy}.`, lo, key);
  qbody.querySelector('[data-start]').onclick = () => { qbody.innerHTML = ''; K.countdown(gmain, start); };
  return { stop() { over = true; cancelAnimationFrame(raf); clearInterval(timer); } };
};
