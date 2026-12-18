/* Forward Quest — WORLD BOSS battles (v2).
   Unlock a world's boss by finishing every bellringer session in that world.
   Mechanics: a charge timer on every question (answer before the boss attacks), combos, quick strikes, crits,
   three boss phases, boss special moves (Armor, Rush, Shuffle), and player skills (Power Strike, Trap Buster, Potion, Shield).
   Right answers attack. Trap answers HEAL the boss and it strikes back. */
window.FQ = window.FQ || {};

FQ.bosses = {
  1: { name: 'Trap Dragon', e: '🐉', color: '#ef4444', glow: '#f97316', sky: ['#450a0a', '#7f1d1d', '#1e1b4b'], fx: '🔥', parts: ['🔥', '✨'], attack: 'FIRE BREATH', taunt: 'My traps are TRUE details in the WRONG place!', hp: 20 },
  2: { name: 'Comma Kraken', e: '🦑', color: '#0ea5e9', glow: '#22d3ee', sky: ['#082f49', '#0c4a6e', '#1e1b4b'], fx: '🌊', parts: ['🫧', '💧'], attack: 'INK WAVE', taunt: 'Your sentences will drown in run-ons!', hp: 20 },
  3: { name: 'Gloom Gryphon', e: '🦅', color: '#a855f7', glow: '#e879f9', sky: ['#2e1065', '#3b0764', '#111827'], fx: '🌪️', parts: ['🪶', '✨'], attack: 'GLOOM GUST', taunt: 'Poems are too gloomy to understand!', hp: 18 },
  4: { name: 'Sea Leviathan', e: '🐋', color: '#14b8a6', glow: '#5eead4', sky: ['#042f2e', '#134e4a', '#0f172a'], fx: '🌊', parts: ['🫧', '🐟'], attack: 'TIDAL CRASH', taunt: 'You’ll never make it to shore!', hp: 18 },
  5: { name: 'Mecha Distractor', e: '🤖', color: '#f59e0b', glow: '#fde047', sky: ['#422006', '#78350f', '#111827'], fx: '⚡', parts: ['⚙️', '⚡'], attack: 'LASER OF ABSOLUTES', taunt: 'I compute… you will pick ALWAYS and NEVER!', hp: 24 }
};
FQ.bossStatus = W => {
  const list = FQ.lessons.filter(L => L.world === W && L.ready && !L.writeDay);
  const done = list.filter(L => { const r = FQ.state.results[L.id]; return r && window.summarize && window.summarize(L).coreDone; });
  return { list, done, open: list.length > 0 && done.length === list.length, wins: (FQ.state.bosses || {})[W] || 0 };
};

FQ.renderBoss = W => {
  W = +W; const B = FQ.bosses[W], st = FQ.bossStatus(W), K = FQ.GameKit;
  const main = document.getElementById('main');
  if (!st.open) {
    main.innerHTML = `<div class="page"><h1 class="page-title">${B.e} ${B.name} <small>(locked)</small></h1>
      <div class="panel"><p>Finish every bellringer session in World ${W} to unlock this boss: <b>${st.done.length} / ${st.list.length}</b> done.</p>
      <ul class="boss-todo">${st.list.map(L => `<li>${st.done.includes(L) ? '✅' : '⬜'} Session ${L.num}: ${FQ.esc(L.title)}</li>`).join('')}</ul>
      <p class="selcount">“Done” means you answered all of a session’s practice questions. The boss fight uses questions from these sessions, so finishing them is the best training!</p>
      <button class="btn purple" data-map>🗺️ Back to the Map</button></div></div>`;
    main.querySelector('[data-map]').onclick = () => go('map');
    return;
  }

  /* ---------- setup ---------- */
  const lessons = FQ.lessons.filter(L => L.world === W && L.ready);
  let deck = FQ.shuffle(lessons.flatMap(L => K.deck(L))).slice(0, 70);
  deck.sort((a, b) => (b.comeback ? 1 : 0) - (a.comeback ? 1 : 0));
  const stars = lessons.reduce((s, L) => s + K.stars(L), 0);
  const comp = FQ.companion && FQ.companion();
  const sk = { strike: Math.min(5, Math.max(1, Math.floor(stars / 2))), buster: 1 + (comp === 'owl' ? 1 : 0), potion: 1, shield: 1 + (comp === 'bee' ? 1 : 0) };
  const relaxed = FQ.settings && FQ.settings.relaxed, motion = FQ.settings && FQ.settings.motion;
  const BASE_T = relaxed ? 26 : 18;
  const G = { bossHp: B.hp, armor: 0, hp: 5, maxHp: 5, combo: 0, maxCombo: 0, crits: 0, fastest: null, correct: 0, answered: 0, qi: 0, turn: 0, phase: 1, over: false, strike: false, timer: null, t0: 0, tMax: BASE_T, special: null };

  const avatar = (FQ.state.shop && FQ.state.shop.avatar) || '⭐', Art = FQ.Art, wait = ms => new Promise(r => setTimeout(r, motion ? Math.min(ms, 60) : ms));
  main.innerHTML = `<div class="bz world${W}" style="--bc:${B.color};--bg1:${B.sky[0]};--bg2:${B.sky[1]};--bg3:${B.sky[2]};--glow:${B.glow}">
    <div class="bz-sky">${Art.arena(W)}</div><div class="bz-parts">${[...Array(10)].map((_, i) => `<span style="left:${(i * 37) % 100}%;animation-delay:${(i * .7) % 6}s;animation-duration:${6 + (i % 4)}s">${B.parts[i % B.parts.length]}</span>`).join('')}</div><div class="bz-vignette"></div>
    <div class="bz-top"><button class="btn small ghost" data-leave>◀ Map</button><h1>World ${W} Boss: ${B.name}</h1>
    <div class="bz-hud">
      <div class="bz-bhp"><div class="bz-name">${B.name} <span class="bz-phase">PHASE 1</span><span class="bz-armor" hidden>🛡️<b>0</b></span></div><div class="bz-bar"><i class="ghost"></i><i class="fill"></i><em style="left:60%"></em><em style="left:25%"></em><span></span></div></div>
    </div><span class="bz-rec">${st.wins ? `🏆 Defeated ${st.wins}×` : '⚔️ First battle!'}</span></div>
    <div class="bz-main">
    <div class="bz-stage">
      <div class="bz-boss"><div class="bz-aura"></div><div class="bz-shadow"></div><div class="bz-face">${Art.boss(W)}</div><div class="bz-plates" aria-hidden="true"><i></i><i></i><i></i></div><div class="bz-orb"></div><div class="bz-say"></div></div>
      <div class="bz-hero"><div class="bz-shadow"></div><div class="bz-av">${Art.hero(avatar)}</div><div class="bz-dome" aria-hidden="true"></div><div class="bz-combo" aria-live="off"></div></div>
    </div>
    <div class="bz-strip"><div class="bz-hearts" aria-label="Your hearts"></div>
      <div class="bz-charge" hidden><div class="bz-ctext"></div><div class="bz-cbar"><i></i></div></div>
      <div class="bz-skills">
        <button class="bz-sk" data-sk="strike" title="Power Strike: your next right answer does triple damage">⚡<b></b><small>Strike</small></button>
        <button class="bz-sk" data-sk="buster" title="Trap Buster: removes 2 wrong answers">🪤<b></b><small>Bust</small></button>
        <button class="bz-sk" data-sk="potion" title="Potion: restore 2 hearts">🧪<b></b><small>Heal</small></button>
        <span class="bz-sk passive" title="Shield: blocks one boss attack automatically">🛡️<b></b><small>Auto</small></span></div></div>
    <div class="bz-q"></div>
    </div>
  </div>`;
  const root = main.querySelector('.bz'), Q = root.querySelector('.bz-q'), face = root.querySelector('.bz-face'), bossEl = root.querySelector('.bz-boss'), heroEl = root.querySelector('.bz-av'), orb = root.querySelector('.bz-orb');
  const bossSvg = face.querySelector('svg'), heroSvg = heroEl.querySelector('svg'), fx = FQ.FX.on(root);
  root.querySelector('[data-leave]').onclick = () => { stopTimer(); G.over = true; go('map'); };

  /* ---------- drawing helpers ---------- */
  // a spot on a drawing (in the drawing's own numbers) turned into a spot on the screen
  const spot = (svg, x, y) => { const m = svg.getScreenCTM(); return m ? [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f] : fx.center(svg); };
  const MOUTH = { 1: [318, 112], 2: [190, 172], 3: [316, 142], 4: [328, 176], 5: [316, 120] }[W];
  const bossAt = () => spot(bossSvg, 188, 165), mouthAt = () => spot(bossSvg, MOUTH[0], MOUTH[1]), heroAt = () => spot(heroSvg, 100, 120), tipAt = () => spot(heroSvg, 14, 70);
  const act = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
  const say = (t, ms = 1800) => { const s = root.querySelector('.bz-say'); s.textContent = t; act(s, 'show'); clearTimeout(say.t); say.t = setTimeout(() => s.classList.remove('show'), ms); };
  const shake = (n = 1) => { if (motion) return; root.classList.remove('shake1', 'shake2'); void root.offsetWidth; root.classList.add(n > 1 ? 'shake2' : 'shake1'); };
  const flash = cls => { act(root, cls); setTimeout(() => root.classList.remove(cls), 450); };
  function drawHud() {
    const pct = Math.max(0, G.bossHp / B.hp * 100);
    root.querySelector('.bz-bar .fill').style.width = pct + '%';
    setTimeout(() => { const g = root.querySelector('.bz-bar .ghost'); if (g) g.style.width = pct + '%'; }, 350);
    root.querySelector('.bz-bar span').textContent = `${Math.max(0, G.bossHp)} / ${B.hp}`;
    const ar = root.querySelector('.bz-armor'); ar.hidden = !G.armor; ar.querySelector('b').textContent = G.armor; root.classList.toggle('armored', !!G.armor);
    root.querySelector('.bz-hearts').innerHTML = [...Array(G.maxHp)].map((_, i) => `<span class="${i < G.hp ? '' : 'lost'}">${i < G.hp ? '❤️' : '🖤'}</span>`).join('');
    root.classList.toggle('lowhp', G.hp <= 2 && G.hp > 0 && !G.over);
    root.querySelectorAll('[data-sk]').forEach(b => { const k = b.dataset.sk; b.querySelector('b').textContent = sk[k]; b.disabled = !sk[k] || G.over; b.classList.toggle('armed', k === 'strike' && G.strike); });
    heroEl.classList.toggle('charged', G.strike);
    root.querySelector('.bz-sk.passive b').textContent = sk.shield; root.querySelector('.bz-sk.passive').classList.toggle('off', !sk.shield);
    const c = root.querySelector('.bz-combo'); c.innerHTML = G.combo >= 2 ? `<b>${G.combo}×</b> COMBO` : ''; c.classList.toggle('onfire', G.combo >= 3); heroEl.classList.toggle('onfire', G.combo >= 3);
  }
  function setPhase() {
    const pct = G.bossHp / B.hp;
    const ph = pct <= .25 ? 3 : pct <= .6 ? 2 : 1;
    if (ph > G.phase && G.bossHp > 0) {
      G.phase = ph; root.classList.remove('ph2', 'ph3'); root.classList.add('ph' + ph);
      root.querySelector('.bz-phase').textContent = ph === 3 ? 'FINAL FORM' : 'ENRAGED';
      K.banner(root, ph === 3 ? `${B.name}: FINAL FORM! Attacks hit for 2!` : `${B.name} is ENRAGED!`, 'bad'); shake(2); act(face, 'roar'); say(ph === 3 ? 'ENOUGH! Feel my full power!' : 'You think you can beat ME?!');
      const [x, y] = bossAt(); for (let i = 0; i < 3; i++) fx.ring(x, y, { color: i % 2 ? '#fff' : B.glow, r: 190 + i * 70, w: 18, life: .8, wait: i * .14 }); fx.spark(x, y, { n: 34, colors: [B.color, B.glow, '#fff'], speed: 420, size: 7, g: 60 });
      FQ.say && FQ.say(`${B.name} entered phase ${ph}.`);
      return true;
    }
  }
  const startTimer = () => {
    stopTimer(); G.t0 = performance.now();
    const ch = root.querySelector('.bz-charge'); ch.hidden = false;
    ch.querySelector('.bz-ctext').innerHTML = `<b>${G.special === 'rush' ? 'QUICK ' : ''}${B.attack}</b> is charging. Answer before it fires!`;
    const bar = ch.querySelector('i'), m = mouthAt(), r = bossEl.getBoundingClientRect();
    orb.style.left = m[0] - r.left + 'px'; orb.style.top = m[1] - r.top + 'px';
    const tick = () => {
      if (G.over) return;
      const f = Math.min(1, (performance.now() - G.t0) / 1000 / G.tMax);
      bar.style.width = f * 100 + '%'; ch.classList.toggle('danger', f > .75); root.classList.toggle('danger', f > .75);
      orb.style.transform = `translate(-50%,-50%) scale(${motion ? 0 : (f * f).toFixed(3)})`;
      if (f >= 1) return timeout();
      G.timer = requestAnimationFrame(tick);
    };
    G.timer = requestAnimationFrame(tick);
  };
  function stopTimer() { if (G.timer) cancelAnimationFrame(G.timer); G.timer = null; orb.style.transform = 'translate(-50%,-50%) scale(0)'; root.classList.remove('danger'); }

  /* ---------- boss turn: specials ---------- */
  function pickSpecial() {
    G.turn++; G.special = null; G.tMax = BASE_T;
    if (G.turn < 3 || G.turn % 3) return;
    const pool = ['armor', 'rush', 'shuffle'].concat(G.phase >= 2 ? ['rush', 'shuffle'] : []);
    G.special = pool[Math.random() * pool.length | 0];
    if (G.special === 'armor') { G.armor = 2; say('Scales of steel! 🛡️'); K.banner(root, `🛡️ ${B.name} raised ARMOR: blocks 2 damage!`); }
    if (G.special === 'rush') { G.tMax = Math.round(BASE_T * .55); say('Too slow!'); K.banner(root, `⏩ RUSH! Less time on this one!`, 'bad'); }
    if (G.special === 'shuffle') { say('Watch the answers… 🌀'); K.banner(root, '🌀 SHUFFLE! The answers will swap places!'); }
    drawHud();
  }

  /* ---------- question ---------- */
  function ask() {
    if (G.over) return;
    pickSpecial();
    if (G.qi >= deck.length) { deck = FQ.shuffle(deck); G.qi = 0; }
    const q = deck[G.qi++]; const order = FQ.shuffle(q.a.map((t, i) => ({ t, ok: i === q.c })));
    Q.innerHTML = `<div class="gq ${q.comeback ? 'comeback' : ''}${q.q.length > 120 ? ' longq' : ''}">${q.tag ? `<span class="qtag">${q.tag}</span>` : ''}${FQ.esc(q.q)}</div>
      <div class="gans">${order.map((o, i) => `<button data-i="${i}" data-ok="${o.ok ? 1 : 0}"><span class="shape">${['▲', '◆', '●', '■'][i]}</span><span class="t">${FQ.esc(o.t)}</span></button>`).join('')}</div><div class="gmsg"></div>`;
    K.deal(Q); root.scrollTop = 0;
    Q.querySelectorAll('.gans button').forEach(b => b.onclick = () => answer(b, q));
    if (G.special === 'shuffle') setTimeout(() => {
      if (G.over || Q.querySelector('.gans button[disabled]')) return;
      const box = Q.querySelector('.gans'), btns = [...box.children], first = btns.map(x => x.getBoundingClientRect());
      FQ.shuffle(btns).forEach(x => box.appendChild(x));
      btns.forEach((x, i) => { const now = x.getBoundingClientRect(); if (!motion) x.animate([{ transform: `translate(${first[i].left - now.left}px,${first[i].top - now.top}px)` }, { transform: 'none' }], { duration: 450, easing: 'ease-in-out' }); });
      FQ.say && FQ.say('The answers moved.');
    }, 1600);
    startTimer();
  }

  /* ---------- the hero's attacks: each kind of right answer has its own look ---------- */
  async function heroAttack(kind) {
    const [tx, ty] = tipAt(), [bx, by] = bossAt(), D = FQ.FX.draw;
    act(heroEl, 'lunge'); await wait(170);
    if (kind === 'crit') {   // a giant pencil crashes down
      fx.ring(tx, ty, { color: '#fde047', r: 90 });
      await fx.shot(bx + 260, by - 420, bx, by, { ms: 430, arc: 0, trail: 5, tsize: 1.8, colors: ['#fde047', '#fff', '#f97316'], draw: g => D.pencil(g, 2.6) });
      fx.smoke(bx, by + 70, { n: 10 });
    } else if (kind === 'storm') {   // combos throw three pencils
      const s = [0, 1, 2].map(i => fx.shot(tx, ty, bx + (i - 1) * 26, by + (i - 1) * 30, { ms: 330, wait: i * .09, arc: 30 + i * 60, colors: ['#f97316', '#fde047', '#ef4444'], draw: g => D.pencil(g, .9), hit: () => fx.spark(bx + (i - 1) * 26, by + (i - 1) * 30, { n: 8, colors: ['#fde047', '#f97316'] }) }));
      await Promise.all(s);
    } else if (kind === 'quick') { fx.bolt(tx, ty, bx, by, { color: '#facc15', w: 16 }); fx.bolt(tx, ty, bx, by - 30, { color: '#fde68a', w: 8, wait: .07 }); await wait(130); }
    else await fx.shot(tx, ty, bx, by, { ms: 320, arc: 50, colors: ['#818cf8', '#c4b5fd', '#fff'], draw: D.ink });
    fx.slash(bx, by, { r: kind === 'crit' ? 170 : 105, color: kind === 'storm' ? '#fb923c' : '#fde047', angle: -.6 - Math.random() * .5 }); if (kind === 'crit') fx.slash(bx, by, { r: 150, angle: .7, wait: .08 });
  }

  async function answer(btn, q) {
    if (G.over || btn.disabled) return;
    stopTimer(); G.answered++;
    const secs = (performance.now() - G.t0) / 1000;
    Q.querySelectorAll('.gans button').forEach(x => x.disabled = true);
    const ok = btn.dataset.ok === '1';
    if (ok) {
      G.correct++; G.combo++; G.maxCombo = Math.max(G.maxCombo, G.combo); if (G.fastest == null || secs < G.fastest) G.fastest = secs;
      btn.classList.add('ok'); Q.querySelectorAll('.gans button').forEach(x => { if (x !== btn) x.classList.add('dim'); });
      const quick = secs <= G.tMax * .35;
      let dmg = 1 + (G.combo >= 6 ? 2 : G.combo >= 3 ? 1 : 0) + (quick ? 1 : 0) + (q.comeback ? 1 : 0);
      if (G.strike) { dmg *= 3; G.strike = false; }
      const crit = dmg >= 4; if (crit) G.crits++;
      let blocked = 0; if (G.armor) { blocked = Math.min(G.armor, dmg - 1); G.armor -= blocked; dmg -= blocked; }
      const tags = [quick ? '⚡ QUICK' : '', G.combo >= 3 ? `🔥 ${G.combo}× COMBO` : '', q.comeback ? '🔁 COMEBACK' : '', blocked ? `🛡️ armor blocked ${blocked}` : ''].filter(Boolean).join(' · ');
      Q.querySelector('.gmsg').innerHTML = `${crit ? '💥 CRITICAL HIT!' : '⚔️ Hit!'} <b>-${dmg}</b> ${tags ? `<small>${tags}</small>` : ''}`;
      const b = btn.getBoundingClientRect(); fx.spark(b.left + 26, b.top + b.height / 2, { n: 10, shape: 'star', colors: ['#fff', '#fde047'], speed: 180 });
      await heroAttack(crit ? 'crit' : G.combo >= 3 ? 'storm' : quick ? 'quick' : 'ink');
      if (!root.isConnected || G.over) return;
      G.bossHp -= dmg;
      act(face, crit ? 'bighit' : 'hit'); setTimeout(() => face.classList.remove('hit', 'bighit'), 650);
      const [x, y] = bossAt(); K.float(root, `-${dmg}`, x + (Math.random() - .5) * 60, y - 50, crit ? 'dmg crit' : 'dmg');
      if (blocked) fx.spark(x, y, { n: 12, shape: 'bar', colors: ['#cbd5e1', '#94a3b8', '#fff'], speed: 300, size: 7 });
      fx.ring(x, y, { color: crit ? '#fde047' : '#fff', r: crit ? 220 : 110, w: crit ? 24 : 12 }); if (crit) fx.ring(x, y, { color: '#fff', r: 150, w: 16, wait: .1 });
      fx.spark(x, y, { n: crit ? 40 : 18, colors: ['#fff', '#fde047', B.glow], speed: crit ? 460 : 280, size: crit ? 8 : 6, shape: 'star' });
      if (crit) { shake(2); flash('critflash'); say(['Argh!', 'Impossible!', 'How?!', 'Not again!'][G.crits % 4], 1200); } else shake(1);
      FQ.say && FQ.say(`${crit ? 'Critical hit' : 'Hit'} for ${dmg}. ${B.name} has ${Math.max(0, G.bossHp)} left.`);
      drawHud(); const changed = setPhase();
      if (G.bossHp <= 0) { G.over = true; return setTimeout(() => end(true), 350); }
      setTimeout(ask, changed ? 1900 : 1000);
    } else {
      G.combo = 0;
      btn.classList.add('shake');
      Q.querySelectorAll('.gans button').forEach(x => { if (x.dataset.ok === '1') x.classList.add('ok'); else if (x !== btn) x.classList.add('dim'); });
      G.bossHp = Math.min(B.hp, G.bossHp + 1);
      Q.querySelector('.gmsg').innerHTML = `🪤 Trap! ${B.name} heals <b>+1</b>.${q.why ? `<small>${FQ.esc(q.why)}</small>` : ''}`;
      FQ.say && FQ.say(`Not quite. ${q.why || ''}`);
      const [x, y] = bossAt(); K.float(root, '+1', x, y - 50, 'heal'); fx.spark(x, y + 60, { n: 16, colors: ['#86efac', '#22c55e', '#fff'], up: 200, g: -120, speed: 90, area: 70 });
      Q.querySelector('.gmsg').scrollIntoView({ block: 'nearest' });
      await bossAttack(false);
      if (!root.isConnected) return;
      if (G.hp <= 0) return setTimeout(() => end(false), 900);
      setTimeout(ask, Math.max(2600, Math.min(5200, 1400 + (q.why || '').length * 28)));   // longer explanations stay up longer
    }
  }
  /* ---------- each boss attacks in its own way ---------- */
  async function bossFx() {
    const [mx, my] = mouthAt(), [hx, hy] = heroAt(), orbShot = FQ.FX.draw.orb;
    fx.ring(mx, my, { color: B.glow, r: 70, w: 10, life: .3 });
    if (W === 1) { for (let i = 0; i < 4; i++) fx.spark(mx, my, { n: 10, dir: Math.atan2(hy - my, hx - mx), spread: .5, speed: 760, g: -60, size: 10, life: .6, colors: ['#fde047', '#f97316', '#ef4444'], wait: i * .07 }); await fx.shot(mx, my, hx, hy, { ms: 430, arc: 20, trail: 5, tsize: 2, colors: ['#fde047', '#f97316', '#ef4444'], draw: orbShot('#dc2626', '#fbbf24', 26) }); }
    else if (W === 2) await Promise.all([0, 1, 2].map(i => fx.shot(mx, my, hx + (i - 1) * 24, hy + (i - 1) * 20, { ms: 420, wait: i * .1, arc: 110 - i * 40, colors: ['#1e1b4b', '#4338ca', '#22d3ee'], draw: orbShot('#1e1b4b', '#6366f1', 17), hit: () => fx.spark(hx, hy, { n: 10, colors: ['#1e1b4b', '#4338ca', '#818cf8'], speed: 200, size: 7 }) })));
    else if (W === 3) { const t = root.getBoundingClientRect().top; for (let i = 0; i < 3; i++) fx.bolt(hx + (i - 1) * 50, t, hx, hy, { color: '#e879f9', w: 14, wait: i * .12, jag: 34 }); fx.spark(mx, my, { n: 16, dir: 0, spread: .8, speed: 620, g: 0, shape: 'bar', size: 9, colors: ['#a855f7', '#e9d5ff', '#6b21a8'] }); await wait(380); }
    else if (W === 4) { fx.beam(mx, my, hx, hy, { color: '#0891b2', color2: '#67e8f9', w: 46, life: .6 }); await wait(300); fx.spark(hx, hy, { n: 34, colors: ['#67e8f9', '#fff', '#0891b2'], speed: 360, size: 8, up: 160 }); }
    else { fx.spark(mx, my, { n: 10, colors: ['#fde047', '#fff'], speed: 160 }); await wait(120); fx.beam(mx, my, hx, hy, { color: '#ef4444', color2: '#fca5a5', w: 26, life: .5 }); await wait(160); }
  }
  async function bossAttack(fromTimeout) {
    act(face, 'charge'); setTimeout(() => face.classList.remove('charge'), 900);
    say(fromTimeout ? `${B.attack}!` : 'Fell for my trap!', 1400);
    await wait(420); if (!root.isConnected) return;
    await bossFx(); if (!root.isConnected) return;
    const dmg = G.phase === 3 ? 2 : 1, [x, y] = heroAt();
    if (sk.shield > 0) { sk.shield--; act(root.querySelector('.bz-dome'), 'on'); fx.ring(x, y, { color: '#7dd3fc', r: 120, w: 14 }); fx.spark(x, y, { n: 18, colors: ['#7dd3fc', '#fff'], speed: 300 }); K.banner(root, '🛡️ Your Shield blocked the attack!'); K.float(root, 'BLOCKED', x, y - 60, 'healme'); FQ.say && FQ.say('Your Shield blocked the attack.'); }
    else { G.hp = Math.max(0, G.hp - dmg); flash('hurtflash'); shake(2); act(heroEl, 'ouch'); fx.ring(x, y, { color: '#ef4444', r: 130, w: 16 }); fx.spark(x, y, { n: 22, colors: ['#ef4444', B.glow, '#fff'], speed: 320 }); K.float(root, `-${dmg} ❤️`, x, y - 60, 'hurt'); FQ.say && FQ.say(`You lost ${dmg} heart${dmg > 1 ? 's' : ''}. ${G.hp} left.`); }
    drawHud();
  }
  async function timeout() {
    stopTimer(); if (G.over) return; G.answered++; G.combo = 0;
    Q.querySelectorAll('.gans button').forEach(x => { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('ok'); else x.classList.add('dim'); });
    Q.querySelector('.gmsg').innerHTML = `⏰ Too slow! The right answer is outlined.`;
    await bossAttack(true);
    if (!root.isConnected) return;
    if (G.hp <= 0) return setTimeout(() => end(false), 900);
    setTimeout(ask, 2300);
  }

  /* ---------- skills ---------- */
  root.querySelectorAll('[data-sk]').forEach(b => b.onclick = () => {
    const k = b.dataset.sk; if (G.over || !sk[k]) return;
    if (k === 'strike') { if (G.strike) return; sk.strike--; G.strike = true; K.banner(root, '⚡ POWER STRIKE ARMED: next right answer ×3!'); heroEl.classList.add('powered'); setTimeout(() => heroEl.classList.remove('powered'), 900); }
    if (k === 'buster') { const wrong = [...Q.querySelectorAll('.gans button:not([disabled])')].filter(x => x.dataset.ok !== '1').slice(0, 2); if (!wrong.length) return; sk.buster--; wrong.forEach(x => { x.disabled = true; x.classList.add('busted'); }); K.banner(root, '🪤 TRAP BUSTED: 2 wrong answers removed!'); }
    if (k === 'potion') { if (G.hp >= G.maxHp) { FQ.toast('Your hearts are already full!'); return; } sk.potion--; G.hp = Math.min(G.maxHp, G.hp + 2); const r = heroEl.getBoundingClientRect(); K.float(root, '+2 ❤️', r.left + r.width / 2, r.top, 'healme'); K.burst(root, r.left + r.width / 2, r.top + 30, ['💖', '✨'], 10); }
    drawHud();
  });

  /* ---------- end ---------- */
  async function end(win) {
    G.over = true; stopTimer(); if (!root.isConnected) return; root.querySelector('.bz-charge').hidden = true;
    const first = win && !st.wins;
    const pay = first ? 1500 : Math.max(50, 300 - 100 * (st.wins - 1)) + Math.min(100, G.maxCombo * 10);
    // everything earned is saved before the show starts, so leaving early never loses a prize
    if (win) { FQ.state.bosses[W] = (FQ.state.bosses[W] || 0) + 1; award(pay, null, '', 'bosses'); }
    let prize = '';
    if (first) { let c = FQ.rollCritter(), n = 0; while (['Common', 'Uncommon'].includes(c.r) && n++ < 60) c = FQ.rollCritter(); FQ.state.critters[c.id] = (FQ.state.critters[c.id] || 0) + 1; prize = `<div class="bz-loot"><p>🎁 Boss loot: ${/^[AEIOU]/.test(c.r) ? 'an' : 'a'} <b>${c.r}</b> critter!</p>${FQ.critterHTML(c, true, true)}</div>`; }
    const key = 'boss' + W, bestScore = Math.round((G.correct / Math.max(1, G.answered)) * 100);
    if (FQ.state.slot) FQ.Slots.save();
    drawHud(); root.classList.remove('danger', 'lowhp');
    if (win) {
      Q.innerHTML = '<div class="bz-ko" aria-hidden="true">K.O.!</div>'; face.classList.add('defeated'); say('NOOOO!', 1500);
      for (let i = 0; i < 6; i++) setTimeout(() => { if (!root.isConnected) return; const [x, y] = bossAt(), a = x + (Math.random() - .5) * 150, b = y + (Math.random() - .5) * 120; fx.ring(a, b, { color: i % 2 ? '#fff' : B.glow, r: 110, w: 14 }); fx.spark(a, b, { n: 20, colors: ['#fff', '#fde047', B.color, B.glow], speed: 340, size: 7 }); if (i % 2) shake(1); }, i * 190);
      setTimeout(() => { if (!root.isConnected) return; const [x, y] = bossAt(); flash('critflash'); shake(2); fx.ring(x, y, { color: '#fff', r: 360, w: 34, life: .8 }); fx.spark(x, y, { n: 60, colors: ['#fff', '#fde047', B.color, B.glow], speed: 620, size: 9, shape: 'star', life: 1.1 }); fx.smoke(x, y + 50, { n: 14 }); }, motion ? 0 : 1250);
      await wait(2100); if (!root.isConnected) return;
      root.classList.add('victory'); FQ.confetti(); fx.rain({ n: 46, over: 1.6 });
    } else { root.classList.add('lost'); face.classList.add('gloat'); say('HA! Come back when you’ve studied!', 3000); }
    Q.innerHTML = `<div class="gintro end bz-end"><h2>${win ? `${B.name} DEFEATED!` : `${B.name} wins this round…`}</h2>
      <div class="bz-stats"><span>✅ <b>${G.correct}/${G.answered}</b> correct</span><span>🔥 Best combo <b>${G.maxCombo}×</b></span><span>💥 Crits <b>${G.crits}</b></span><span>⚡ Fastest <b>${G.fastest != null ? G.fastest.toFixed(1) + 's' : '—'}</b></span></div>
      ${win ? `<p class="bz-pay">+${pay} 🪙${!first ? ' <small>(repeat wins pay less: first wins pay the most)</small>' : ''}</p>` : '<p>Tip: answer fast for Quick Strikes, build combos, and save your Potion for Final Form.</p>'}${prize}
      ${K.endExtra(key, bestScore).replace('NEW PERSONAL BEST!', 'NEW BEST ACCURACY!').replace(/(BEST ACCURACY! \d+)/, '$1%').replace(/(was \d+)/, '$1%').replace(/(Your best: <b>\d+)/, '$1%')}
      <div class="submitbar" style="justify-content:center"><button class="btn yellow big" data-again>🔁 Battle Again</button><button class="btn white" data-map2>🗺️ Map</button></div></div>`;
    Q.querySelector('[data-again]').onclick = () => FQ.renderBoss(W);
    Q.querySelector('[data-map2]').onclick = () => go('map');
  }

  /* ---------- intro ---------- */
  drawHud();
  root.classList.add('intro');
  Q.innerHTML = `<div class="gk-intro bz-intro"><h2>${B.name}</h2><p class="bz-taunt">“${B.taunt}”</p>
    <p>Answer before <b>${B.attack}</b> charges up. Right answers attack, and <b>trap answers heal the boss</b>.</p>
    <div class="bz-rules"><span>⚡ <b>Quick Strike:</b> answer fast for +1</span><span>🔥 <b>Combos:</b> 3 in a row +1, 6 in a row +2</span><span>🔁 <b>Comebacks:</b> questions you missed hit harder</span><span>🛡️⏩🌀 <b>Boss moves:</b> Armor, Rush, Shuffle</span></div>
    <div class="gk-loadout"><h4>🎒 Your Battle Skills</h4><div>⚡ ${sk.strike} Power Strike${sk.strike === 1 ? '' : 's'} (1 per 2 stars in this world: ×3 damage)</div><div>🪤 ${sk.buster} Trap Buster${sk.buster > 1 ? 's' : ''} · 🧪 1 Potion (+2 ❤️) · 🛡️ ${sk.shield} Shield${sk.shield > 1 ? 's' : ''}</div></div>
    <button class="btn yellow big" data-start>⚔️ FIGHT!</button></div>`;
  Q.querySelector('[data-start]').onclick = async () => {
    Q.innerHTML = ''; root.classList.remove('intro'); root.classList.add('entering');
    if (!motion) {
      const v = document.createElement('div'); v.className = 'bz-vs'; v.setAttribute('aria-hidden', 'true');
      v.innerHTML = `<div class="l">${Art.boss(W)}<b>${B.name}</b></div><div class="r">${Art.hero(avatar)}<b>${FQ.esc(FQ.state.player || 'You')}</b></div><span>VS</span>`; root.appendChild(v);
      setTimeout(() => shake(2), 420); await wait(1750); v.remove(); if (!root.isConnected) return;
    }
    root.classList.remove('entering'); act(face, 'roar'); say(B.taunt, 2400);
    K.countdown(root, () => { if (root.isConnected) ask(); });
  };
};

