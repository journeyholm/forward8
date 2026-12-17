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

  main.innerHTML = `<div class="bz" style="--bc:${B.color};--bg1:${B.sky[0]};--bg2:${B.sky[1]};--bg3:${B.sky[2]};--glow:${B.glow}">
    <div class="bz-sky"></div><div class="bz-floor"></div><div class="bz-parts">${[...Array(14)].map((_, i) => `<span style="left:${(i * 37) % 100}%;animation-delay:${(i * .7) % 6}s;animation-duration:${5 + (i % 4)}s">${B.parts[i % B.parts.length]}</span>`).join('')}</div><div class="bz-vignette"></div>
    <div class="bz-top"><button class="btn small ghost" data-leave>◀ Map</button><h1>${B.e} World ${W} Boss: ${B.name}</h1><span class="bz-rec">${st.wins ? `🏆 Defeated ${st.wins}×` : '⚔️ First battle!'}</span></div>
    <div class="bz-hud">
      <div class="bz-bhp"><div class="bz-name">${B.name} <span class="bz-phase">PHASE 1</span><span class="bz-armor" hidden>🛡️<b>0</b></span></div><div class="bz-bar"><i class="ghost"></i><i class="fill"></i><span></span></div></div>
    </div>
    <div class="bz-stage">
      <div class="bz-boss"><div class="bz-aura"></div><div class="bz-face" aria-hidden="true">${B.e}</div><div class="bz-shadow"></div><div class="bz-say"></div></div>
      <div class="bz-hero"><div class="bz-combo" aria-live="off"></div><div class="bz-av">${(FQ.state.shop && FQ.state.shop.avatar) || '⭐'}</div><div class="bz-hearts" aria-label="Your hearts"></div>
        <div class="bz-skills">
          <button class="bz-sk" data-sk="strike" title="Power Strike: your next right answer does triple damage">⚡<b></b><small>Strike</small></button>
          <button class="bz-sk" data-sk="buster" title="Trap Buster: removes 2 wrong answers">🪤<b></b><small>Bust</small></button>
          <button class="bz-sk" data-sk="potion" title="Potion: restore 2 hearts">🧪<b></b><small>Heal</small></button>
          <span class="bz-sk passive" title="Shield: blocks one boss attack automatically">🛡️<b></b><small>Auto</small></span></div></div>
    </div>
    <div class="bz-charge" hidden><div class="bz-ctext"></div><div class="bz-cbar"><i></i></div></div>
    <div class="bz-q"></div>
  </div>`;
  const root = main.querySelector('.bz'), Q = root.querySelector('.bz-q'), face = root.querySelector('.bz-face'), bossEl = root.querySelector('.bz-boss'), heroEl = root.querySelector('.bz-av');
  root.querySelector('[data-leave]').onclick = () => { stopTimer(); G.over = true; go('map'); };

  /* ---------- drawing helpers ---------- */
  const say = (t, ms = 1800) => { const s = root.querySelector('.bz-say'); s.textContent = t; s.classList.remove('show'); void s.offsetWidth; s.classList.add('show'); clearTimeout(say.t); say.t = setTimeout(() => s.classList.remove('show'), ms); };
  const shake = (n = 1) => { if (motion) return; root.classList.remove('shake1', 'shake2'); void root.offsetWidth; root.classList.add(n > 1 ? 'shake2' : 'shake1'); };
  const flash = cls => { root.classList.remove(cls); void root.offsetWidth; root.classList.add(cls); setTimeout(() => root.classList.remove(cls), 450); };
  function drawHud() {
    const pct = Math.max(0, G.bossHp / B.hp * 100);
    root.querySelector('.bz-bar .fill').style.width = pct + '%';
    setTimeout(() => { const g = root.querySelector('.bz-bar .ghost'); if (g) g.style.width = pct + '%'; }, 350);
    root.querySelector('.bz-bar span').textContent = `${Math.max(0, G.bossHp)} / ${B.hp}`;
    const ar = root.querySelector('.bz-armor'); ar.hidden = !G.armor; ar.querySelector('b').textContent = G.armor;
    root.querySelector('.bz-hearts').innerHTML = [...Array(G.maxHp)].map((_, i) => `<span class="${i < G.hp ? '' : 'lost'}">${i < G.hp ? '❤️' : '🖤'}</span>`).join('');
    root.querySelectorAll('[data-sk]').forEach(b => { const k = b.dataset.sk; b.querySelector('b').textContent = sk[k]; b.disabled = !sk[k] || G.over; b.classList.toggle('armed', k === 'strike' && G.strike); });
    root.querySelector('.bz-sk.passive b').textContent = sk.shield; root.querySelector('.bz-sk.passive').classList.toggle('off', !sk.shield);
    const c = root.querySelector('.bz-combo'); c.innerHTML = G.combo >= 2 ? `<b>${G.combo}×</b> COMBO${G.combo >= 3 ? ' 🔥' : ''}` : ''; c.classList.toggle('onfire', G.combo >= 3);
  }
  function setPhase() {
    const pct = G.bossHp / B.hp;
    const ph = pct <= .25 ? 3 : pct <= .6 ? 2 : 1;
    if (ph > G.phase) {
      G.phase = ph; root.classList.remove('ph2', 'ph3'); root.classList.add('ph' + ph);
      root.querySelector('.bz-phase').textContent = ph === 3 ? 'FINAL FORM' : 'PHASE 2';
      K.banner(root, ph === 3 ? `${B.e} ${B.name}: FINAL FORM! Attacks hit for 2!` : `${B.e} ${B.name} is ENRAGED!`, 'bad'); shake(2); say(ph === 3 ? 'ENOUGH! Feel my full power!' : 'You think you can beat ME?!');
      FQ.say && FQ.say(`${B.name} entered phase ${ph}.`);
    }
  }
  function fly(from, to, emoji, cls) {
    if (motion) return Promise.resolve();
    const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), r = root.getBoundingClientRect();
    const p = document.createElement('div'); p.className = 'bz-proj ' + (cls || ''); p.textContent = emoji; root.appendChild(p);
    const anim = p.animate([{ left: a.left - r.left + a.width / 2 + 'px', top: a.top - r.top + a.height / 3 + 'px', transform: 'scale(.6) rotate(0deg)' },
      { left: b.left - r.left + b.width / 2 + 'px', top: b.top - r.top + b.height / 3 + 'px', transform: 'scale(1.5) rotate(540deg)' }], { duration: 380, easing: 'cubic-bezier(.5,0,.8,.6)' });
    return new Promise(res => anim.onfinish = () => { p.remove(); res(); });
  }
  const startTimer = () => {
    stopTimer(); G.t0 = performance.now();
    const ch = root.querySelector('.bz-charge'); ch.hidden = false;
    ch.querySelector('.bz-ctext').innerHTML = `${B.e} charging <b>${G.special === 'rush' ? 'QUICK ' : ''}${B.attack}</b>… answer before it fires!`;
    const bar = ch.querySelector('i');
    const tick = () => {
      if (G.over) return;
      const f = Math.min(1, (performance.now() - G.t0) / 1000 / G.tMax);
      bar.style.width = f * 100 + '%'; ch.classList.toggle('danger', f > .75);
      if (f >= 1) return timeout();
      G.timer = requestAnimationFrame(tick);
    };
    G.timer = requestAnimationFrame(tick);
  };
  function stopTimer() { if (G.timer) cancelAnimationFrame(G.timer); G.timer = null; }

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
    Q.innerHTML = `<div class="gq ${q.comeback ? 'comeback' : ''}">${q.tag ? `<span class="qtag">${q.tag}</span>` : ''}${FQ.esc(q.q)}</div>
      <div class="gans">${order.map((o, i) => `<button data-i="${i}" data-ok="${o.ok ? 1 : 0}"><span class="shape">${['▲', '◆', '●', '■'][i]}</span><span class="t">${FQ.esc(o.t)}</span></button>`).join('')}</div><div class="gmsg"></div>`;
    Q.querySelector('.gq').animate([{ transform: 'translateY(-14px) scale(.96)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260 });
    Q.querySelectorAll('.gans button').forEach((b, k) => b.animate([{ transform: 'translateY(18px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 240, delay: 50 * k, fill: 'backwards' }));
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

  async function answer(btn, q) {
    if (G.over || btn.disabled) return;
    stopTimer(); G.answered++;
    const secs = (performance.now() - G.t0) / 1000;
    Q.querySelectorAll('.gans button').forEach(x => x.disabled = true);
    const ok = btn.dataset.ok === '1';
    if (ok) {
      G.correct++; G.combo++; G.maxCombo = Math.max(G.maxCombo, G.combo); if (G.fastest == null || secs < G.fastest) G.fastest = secs;
      btn.classList.add('ok');
      const quick = secs <= G.tMax * .35;
      let dmg = 1 + (G.combo >= 6 ? 2 : G.combo >= 3 ? 1 : 0) + (quick ? 1 : 0) + (q.comeback ? 1 : 0);
      if (G.strike) { dmg *= 3; G.strike = false; }
      const crit = dmg >= 4; if (crit) G.crits++;
      let blocked = 0; if (G.armor) { blocked = Math.min(G.armor, dmg - 1); G.armor -= blocked; dmg -= blocked; }
      const tags = [quick ? '⚡ QUICK' : '', G.combo >= 3 ? `🔥 ${G.combo}× COMBO` : '', q.comeback ? '🔁 COMEBACK' : '', blocked ? `🛡️ armor blocked ${blocked}` : ''].filter(Boolean).join(' · ');
      Q.querySelector('.gmsg').innerHTML = `${crit ? '💥 CRITICAL HIT!' : '⚔️ Hit!'} <b>-${dmg}</b> ${tags ? `<small>${tags}</small>` : ''}`;
      heroEl.classList.remove('lunge'); void heroEl.offsetWidth; heroEl.classList.add('lunge');
      await fly(heroEl, face, crit ? '💥' : ['⚔️', '🗡️', '✨'][G.combo % 3], crit ? 'big' : '');
      G.bossHp -= dmg;
      face.classList.remove('hit'); void face.offsetWidth; face.classList.add('hit');
      const r = face.getBoundingClientRect(); K.float(root, `-${dmg}`, r.left + r.width / 2, r.top + 10, crit ? 'dmg crit' : 'dmg');
      K.burst(root, r.left + r.width / 2, r.top + r.height / 2, crit ? ['💥', '⭐', '✨', B.fx] : ['✨', '⭐'], crit ? 18 : 10);
      if (crit) { shake(2); flash('critflash'); say(['Argh!', 'Impossible!', 'How?!', 'Not again!'][G.crits % 4], 1200); } else shake(1);
      FQ.say && FQ.say(`${crit ? 'Critical hit' : 'Hit'} for ${dmg}. ${B.name} has ${Math.max(0, G.bossHp)} left.`);
      drawHud(); setPhase();
      if (G.bossHp <= 0) return setTimeout(() => end(true), 650);
      setTimeout(ask, 1100);
    } else {
      G.combo = 0;
      btn.classList.add('shake');
      Q.querySelectorAll('.gans button').forEach(x => { if (x.dataset.ok === '1') x.classList.add('ok'); else if (x !== btn) x.classList.add('dim'); });
      G.bossHp = Math.min(B.hp, G.bossHp + 1);
      Q.querySelector('.gmsg').innerHTML = `🪤 Trap! ${B.name} heals <b>+1</b>.${q.why ? `<small>${FQ.esc(q.why)}</small>` : ''}`;
      FQ.say && FQ.say(`Not quite. ${q.why || ''}`);
      const r = face.getBoundingClientRect(); K.float(root, '+1', r.left + r.width / 2, r.top + 10, 'heal');
      await bossAttack(false);
      if (G.hp <= 0) return setTimeout(() => end(false), 900);
      setTimeout(ask, 2600);
    }
  }
  async function bossAttack(fromTimeout) {
    face.classList.remove('charge'); void face.offsetWidth; face.classList.add('charge');
    say(fromTimeout ? `${B.attack}!` : 'Fell for my trap!', 1400);
    await new Promise(r => setTimeout(r, motion ? 50 : 350));
    await fly(face, heroEl, B.fx, 'enemy');
    const dmg = G.phase === 3 ? 2 : 1;
    if (sk.shield > 0) { sk.shield--; K.banner(root, '🛡️ Your Shield blocked the attack!'); const r = heroEl.getBoundingClientRect(); K.float(root, '🛡️ BLOCKED', r.left + r.width / 2, r.top, 'healme'); }
    else { G.hp = Math.max(0, G.hp - dmg); flash('hurtflash'); shake(2); heroEl.classList.remove('ouch'); void heroEl.offsetWidth; heroEl.classList.add('ouch'); const r = heroEl.getBoundingClientRect(); K.float(root, `-${dmg} ❤️`, r.left + r.width / 2, r.top, 'hurt'); FQ.say && FQ.say(`You lost ${dmg} heart${dmg > 1 ? 's' : ''}. ${G.hp} left.`); }
    drawHud();
  }
  async function timeout() {
    stopTimer(); if (G.over) return; G.answered++; G.combo = 0;
    Q.querySelectorAll('.gans button').forEach(x => { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('ok'); else x.classList.add('dim'); });
    Q.querySelector('.gmsg').innerHTML = `⏰ Too slow! ${B.name} unleashes ${B.attack}!`;
    await bossAttack(true);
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
  function end(win) {
    G.over = true; stopTimer(); root.querySelector('.bz-charge').hidden = true;
    const first = win && !st.wins;
    const pay = first ? 1500 : Math.max(50, 300 - 100 * (st.wins - 1)) + Math.min(100, G.maxCombo * 10);
    if (win) { FQ.state.bosses[W] = (FQ.state.bosses[W] || 0) + 1; award(pay, null, '', 'bosses'); FQ.confetti(); }
    let prize = '';
    if (first) { let c = FQ.rollCritter(), n = 0; while (['Common', 'Uncommon'].includes(c.r) && n++ < 60) c = FQ.rollCritter(); FQ.state.critters[c.id] = (FQ.state.critters[c.id] || 0) + 1; prize = `<div class="bz-loot"><p>🎁 Boss loot: a <b>${c.r}</b> critter!</p>${FQ.critterHTML(c, true, true)}</div>`; }
    const key = 'boss' + W, bestScore = Math.round((G.correct / Math.max(1, G.answered)) * 100);
    if (FQ.state.slot) FQ.Slots.save();
    if (win) { root.classList.add('victory'); face.classList.add('defeated'); const r = face.getBoundingClientRect(); for (let i = 0; i < 3; i++) setTimeout(() => K.burst(root, r.left + r.width / 2, r.top + r.height / 2, ['💥', '⭐', '🪙', B.fx], 18), i * 250); }
    else { root.classList.add('lost'); face.classList.add('gloat'); say('HA! Come back when you’ve studied!', 3000); }
    Q.innerHTML = `<div class="gintro end bz-end"><div class="trophy ${win ? 'win' : ''}">${win ? '🏆' : '💀'}</div><h2>${win ? `${B.name} DEFEATED!` : `${B.name} wins this round…`}</h2>
      <div class="bz-stats"><span>✅ <b>${G.correct}/${G.answered}</b> correct</span><span>🔥 Best combo <b>${G.maxCombo}×</b></span><span>💥 Crits <b>${G.crits}</b></span><span>⚡ Fastest <b>${G.fastest != null ? G.fastest.toFixed(1) + 's' : '—'}</b></span></div>
      ${win ? `<p>+${pay} 🪙${!first ? ' <small>(repeat wins pay less: first wins pay the most)</small>' : ''}</p>` : '<p>Tip: answer fast for Quick Strikes, build combos, and save your Potion for Final Form.</p>'}${prize}
      ${K.endExtra(key, bestScore).replace('NEW PERSONAL BEST!', 'NEW BEST ACCURACY!')}
      <div class="submitbar" style="justify-content:center"><button class="btn yellow big" data-again>🔁 Battle Again</button><button class="btn white" data-map2>🗺️ Map</button></div></div>`;
    Q.querySelector('[data-again]').onclick = () => FQ.renderBoss(W);
    Q.querySelector('[data-map2]').onclick = () => go('map');
    drawHud();
  }

  /* ---------- intro ---------- */
  drawHud();
  root.classList.add('intro');
  Q.innerHTML = `<div class="gk-intro bz-intro"><h2>${B.e} ${B.name}</h2>
    <p>Answer before the boss’s <b>${B.attack}</b> charges up. Right answers attack, and <b>trap answers heal the boss</b>.</p>
    <div class="bz-rules"><span>⚡ <b>Quick Strike:</b> answer fast for +1</span><span>🔥 <b>Combos:</b> 3 in a row +1, 6 in a row +2</span><span>🔁 <b>Comebacks:</b> questions you missed hit harder</span><span>🛡️⏩🌀 <b>Boss moves:</b> Armor, Rush, Shuffle</span></div>
    <div class="gk-loadout"><h4>🎒 Your Battle Skills</h4><div>⚡ ${sk.strike} Power Strike${sk.strike === 1 ? '' : 's'} (1 per 2 stars in this world: ×3 damage)</div><div>🪤 ${sk.buster} Trap Buster${sk.buster > 1 ? 's' : ''} · 🧪 1 Potion (+2 ❤️) · 🛡️ ${sk.shield} Shield${sk.shield > 1 ? 's' : ''}</div></div>
    <button class="btn yellow big" data-start>⚔️ FIGHT!</button></div>`;
  Q.querySelector('[data-start]').onclick = () => {
    Q.innerHTML = ''; root.classList.remove('intro'); root.classList.add('entering');
    say(B.taunt, 2600); shake(2);
    setTimeout(() => { root.classList.remove('entering'); K.countdown(root, ask); }, motion ? 50 : 1100);
  };
};
