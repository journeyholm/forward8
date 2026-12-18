/* Forward Quest — Bonus game: TREASURE CHESTS
   Answer questions to open one of three chests (gold, multipliers, steals, swaps… or bad luck).
   Race three rivals. Lesson performance becomes power-ups: Peek (⚡), Trap Buster (🪤), Shields (🛡️), Hot Start, Gold Round. */
window.FQ = window.FQ || {};
FQ.Games = FQ.Games || {};

/* drawings: the chest and the treasure cave */
FQ.chestArt = () => `<svg class="chestart" viewBox="0 0 160 150" aria-hidden="true"><defs><linearGradient id="chw" x2="0" y2="1"><stop offset="0" stop-color="#c2703d"/><stop offset="1" stop-color="#7c3a16"/></linearGradient><linearGradient id="chg" x2="0" y2="1"><stop offset="0" stop-color="#fef08a"/><stop offset="1" stop-color="#d97706"/></linearGradient></defs>
  <ellipse cx="80" cy="142" rx="66" ry="8" fill="rgba(0,0,0,.4)"/><g class="c-in"><path d="M20 76H140V96H20z" fill="#3b1608"/><path d="M24 92C30 70 46 80 54 70C66 58 78 74 88 66C100 58 110 76 120 72C130 70 136 82 136 92z" fill="url(#chg)"/><circle cx="50" cy="78" r="7" fill="#fde047"/><circle cx="84" cy="74" r="8" fill="#facc15"/><circle cx="112" cy="80" r="7" fill="#fde047"/><path d="M66 78l8-9 8 9-8 9z" fill="#f43f5e"/><path d="M98 76l7-8 7 8-7 8z" fill="#38bdf8"/></g>
  <g class="c-lid"><path d="M12 78V58C12 30 34 18 80 18C126 18 148 30 148 58V78z" fill="url(#chw)"/><path d="M12 60H148" stroke="#5a2608" stroke-width="3" opacity=".5"/><path d="M14 44C26 28 50 24 80 24C110 24 134 28 146 44" fill="none" stroke="#e9a06b" stroke-width="4" opacity=".6"/><path d="M30 24L44 20V78H30zM116 20L130 24V78H116z" fill="url(#chg)"/><path d="M10 70H150V82H10z" fill="url(#chg)"/></g>
  <g class="c-base"><path d="M14 82H146L140 138C140 142 136 144 132 144H28C24 144 20 142 20 138z" fill="url(#chw)"/><path d="M18 104H143M20 124H141" stroke="#5a2608" stroke-width="3" opacity=".5"/><path d="M30 82H44L47 144H35zM116 82H130L125 144H113z" fill="url(#chg)"/><path d="M14 82H146L145 90H15z" fill="#d97706"/></g>
  <g class="c-lock"><path d="M64 72H96V98C96 106 88 112 80 114C72 112 64 106 64 98z" fill="url(#chg)" stroke="#92400e" stroke-width="3"/><circle cx="80" cy="88" r="5" fill="#7c2d12"/><path d="M78 90h4l2 12h-8z" fill="#7c2d12"/></g></svg>`;
FQ.caveArt = () => `<svg class="caveart" viewBox="0 0 900 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><radialGradient id="cvg" cx=".5" cy=".62" r=".6"><stop offset="0" stop-color="#7c3aed"/><stop offset=".6" stop-color="#3b1d7a"/><stop offset="1" stop-color="#1e1048"/></radialGradient><radialGradient id="cvt"><stop offset="0" stop-color="#fde047" stop-opacity=".7"/><stop offset="1" stop-color="#f97316" stop-opacity="0"/></radialGradient><linearGradient id="cvp" x2="0" y2="1"><stop offset="0" stop-color="#fde047"/><stop offset="1" stop-color="#b45309"/></linearGradient></defs>
  <path d="M0 0H900V520H0z" fill="url(#cvg)"/><path d="M0 0H900V60L860 130L830 56L790 92L760 44L690 72L650 34L560 60L500 30L430 56L360 28L300 66L250 36L190 84L150 46L96 120L60 56L0 110z" fill="#160a38"/><path d="M0 520V330C40 340 60 400 130 420C230 450 320 440 450 446C590 440 680 450 770 420C840 400 860 350 900 336V520z" fill="#221052"/>
  <g class="s-glow"><circle cx="70" cy="226" r="95" fill="url(#cvt)"/><circle cx="830" cy="226" r="95" fill="url(#cvt)"/></g><g fill="#78350f"><path d="M64 240h12v66H64zM824 240h12v66H824z"/><path d="M56 234h28l-5 18H61zM816 234h28l-5 18H821z" fill="#a16207"/></g><g class="flames"><path d="M70 236C50 224 56 204 68 188C70 200 88 206 84 222C84 230 78 234 70 236z" fill="#f97316"/><path d="M70 234C62 228 64 216 70 208C76 216 80 226 70 234z" fill="#fde047"/><path d="M830 236C810 224 816 204 828 188C830 200 848 206 844 222C844 230 838 234 830 236z" fill="#f97316"/><path d="M830 234C822 228 824 216 830 208C836 216 840 226 830 234z" fill="#fde047"/></g>
  <g><path d="M120 440L136 366L152 372L160 440z" fill="#22d3ee"/><path d="M136 366L152 372L146 440H138z" fill="#a5f3fc"/><path d="M158 442L176 396L190 402L192 444z" fill="#0891b2"/><path d="M748 442L760 380L778 374L790 438z" fill="#e879f9"/><path d="M760 380L778 374L772 440H762z" fill="#f5d0fe"/><path d="M716 446L724 408L738 404L746 446z" fill="#a21caf"/></g>
  <g class="pile" style="transform:translateY(150px)"><path d="M150 530C220 470 300 452 350 436C400 416 500 416 552 438C610 456 700 474 752 530z" fill="url(#cvp)"/><g fill="#fef08a">${[[260, 484], [310, 462], [352, 446], [400, 432], [452, 426], [500, 434], [548, 448], [596, 466], [648, 486], [290, 500], [380, 470], [440, 458], [520, 470], [580, 496], [344, 496], [470, 494]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="9" stroke="#b45309" stroke-width="2.5"/>`).join('')}</g><path d="M420 440l12-14 12 14-12 16z" fill="#f43f5e"/><path d="M500 458l10-12 10 12-10 14z" fill="#22d3ee"/></g></svg>`;

FQ.Games.chests = function (host, bank, opts = {}) {
  const K = FQ.GameKit, kit = opts.kit || {};
  const lo = { ...(kit.loadout || K.loadout(null)) };
  const key = (kit.key || 'arcade') + ':chests';
  const seconds = opts.seconds || 150, T = K.tier();
  const me = { name: FQ.state.player || 'You', av: (FQ.state.shop && FQ.state.shop.avatar) || '⭐', gold: 0, me: true };
  const bots = FQ.shuffle([
    { name: 'Captain Comma', av: '🦜' }, { name: 'Lexi Lynx', av: '🐱' }, { name: 'Professor Prose', av: '🦉' },
    { name: 'Sir Syntax', av: '🐢' }, { name: 'Quill Fox', av: '🦊' }, { name: 'Draft Duck', av: '🦆' }
  ]).slice(0, 3).map(b => ({ ...b, gold: 0 }));
  const players = [me, ...bots];
  let left = seconds, timer = null, botTimer = null, over = false, peek = false, goldOn = false, comeback = false, shown = 0;
  let deck = bank.slice(), qi = 0, correct = 0, answered = 0; const missed = [];

  host.innerHTML = `<div class="game g-chests">
    <div class="gmain cave">${FQ.caveArt()}<div class="sparkles"></div>
      <div class="gtop"><span class="gclock">⏱ <span class="tl">${fmt(left)}</span></span><div class="gtimer"><i style="width:100%"></i></div><div class="ggold">🪙 <span class="gg">0</span></div></div>
      <div class="powerbar"></div>
      <div class="gstage"></div>
    </div>
    <div class="board"><h3>🏆 Leaderboard <small class="tier">${T.icon} ${T.name} rivals</small></h3><div class="rows"></div>
      <div class="board-tip">Correct answers open chests. 🔁 Comeback questions (ones you missed in the lesson) are worth <b>double</b>!</div>
      <button class="btn small red" data-quit>End Game</button></div>
  </div>`;
  const stage = host.querySelector('.gstage'), gmain = host.querySelector('.gmain');
  host.querySelector('[data-quit]').onclick = () => end();
  const bar = K.powerBar(host.querySelector('.powerbar'), lo,
    { power: 'Peek: see what is inside the chests', powerShort: 'Peek', buster: 'Trap Buster: steal 25% from the leader', busterShort: 'Steal', shield: 'Shields block one bad chest or one steal' },
    { power: () => { if (over) return false; peek = true; if (stage.querySelector('.chest3d:not(.opened)')) revealPeek(); K.banner(gmain, '👀 Peek ready!'); },
      buster: () => { if (over) return false; const b = leader(); if (!b || b.gold <= 0) { K.banner(gmain, 'Nobody to steal from yet!'); return false; } const s = Math.ceil(b.gold * .25); b.gold -= s; addGold(s); K.banner(gmain, `🪤 Trap Buster! Took ${s} from ${b.name}`); drawBoard(); } });

  function fmt(s) { return Math.floor(s / 60) + ':' + String(Math.max(0, s) % 60).padStart(2, '0'); }
  function leader() { return bots.slice().sort((a, b) => b.gold - a.gold)[0]; }
  function addGold(n) {
    const from = me.gold; me.gold += n; const el = host.querySelector('.gg'); if (!el) return; const t0 = performance.now();
    const tick = t => { const k = Math.min(1, (t - t0) / 500); el.textContent = Math.round(from + (me.gold - from) * k); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); el.parentElement.classList.remove('pop'); void el.offsetWidth; el.parentElement.classList.add('pop');
  }
  function drawBoard() {
    const pile = host.querySelector('.pile'); if (pile) pile.style.transform = `translateY(${Math.round(150 - 150 * Math.min(1, me.gold / 700))}px)`;   // your treasure grows as you earn
    const rows = host.querySelector('.rows'); if (!rows) return;
    const top = Math.max(1, ...players.map(p => p.gold));
    const before = {}; rows.querySelectorAll('.brow').forEach(r => before[r.dataset.n] = r.getBoundingClientRect().top);
    const sorted = players.slice().sort((a, b) => b.gold - a.gold);
    rows.innerHTML = sorted.map((p, i) => `<div class="brow ${p.me ? 'me' : ''}" data-n="${FQ.esc(p.name)}"><span class="rk">${['🥇', '🥈', '🥉', '4️⃣'][i]}</span><span class="av">${p.av}</span><span class="nm">${FQ.esc(p.name)}<i class="gbar"><b style="width:${p.gold / top * 100}%"></b></i></span><span class="gv">${p.gold}</span></div>`).join('');
    rows.querySelectorAll('.brow').forEach(r => { const b = before[r.dataset.n]; if (b == null) return; const d = b - r.getBoundingClientRect().top; if (d) { r.style.transform = `translateY(${d}px)`; requestAnimationFrame(() => { r.style.transition = 'transform .45s'; r.style.transform = ''; }); } });
  }

  function ask() {
    if (over) return;
    if (qi >= deck.length) { deck = FQ.shuffle(bank.slice()); qi = 0; }
    const q = deck[qi++]; shown++;
    const order = FQ.shuffle(q.a.map((t, i) => ({ t, ok: i === q.c })));
    stage.innerHTML = `<div class="gq ${q.comeback ? 'comeback' : ''}${q.q.length > 120 ? ' longq' : ''}">${q.tag ? `<span class="qtag">${q.tag}</span>` : ''}${FQ.esc(q.q)}</div>
      <div class="gans">${order.map((o, i) => `<button data-i="${i}"><span class="shape">${['▲', '◆', '●', '■'][i]}</span>${FQ.esc(o.t)}</button>`).join('')}</div><div class="gmsg"></div>`;
    K.deal(stage);
    stage.querySelectorAll('.gans button').forEach(b => b.onclick = () => {
      if (over) return; answered++;
      const o = order[+b.dataset.i];
      stage.querySelectorAll('.gans button').forEach(x => x.disabled = true);
      if (o.ok) {
        correct++; b.classList.add('ok'); comeback = !!q.comeback;
        const r = b.getBoundingClientRect(); K.burst(gmain, r.left + r.width / 2, r.top + r.height / 2, ['✨', '⭐'], 8);
        setTimeout(chests, 420);
      } else {
        b.classList.add('shake'); missed.push(q);
        stage.querySelectorAll('.gans button').forEach((x, k) => { if (!order[k].ok) x.classList.add('dim'); else x.classList.add('ok'); });
        stage.querySelector('.gmsg').innerHTML = `❌ Not quite.${q.why ? ` <small>${FQ.esc(q.why)}</small>` : ''}`;
        setTimeout(ask, K.readTime(q.why));
      }
    });
  }

  const outcomes = [
    { w: 18, f: () => gain(10), label: '+10', ic: '🪙', good: 1 }, { w: 18, f: () => gain(20), label: '+20', ic: '🪙', good: 1 },
    { w: 14, f: () => gain(40), label: '+40', ic: '💰', good: 1 }, { w: 10, f: () => gain(75), label: '+75', ic: '💰', good: 1 },
    { w: 5, f: () => gain(100), label: '+100', ic: '👑', good: 1 },
    { w: 7, f: () => mult(2), label: 'Double!', ic: '✖️2', good: 1 }, { w: 3, f: () => mult(3), label: 'Triple!', ic: '✖️3', good: 1 },
    { w: 7, f: () => lose(.25), label: 'Lose 25%', ic: '🕳️', bad: 1 }, { w: 6, f: () => ({ msg: 'Nothing inside… 🕸️' }), label: 'Nothing', ic: '🕸️' },
    { w: 6, f: () => steal(.25), label: 'Take 25%', ic: '🧲', good: 1 }, { w: 4, f: () => swap(), label: 'SWAP!', ic: '🔄', good: 1 }
  ];
  function pick() { const tot = outcomes.reduce((s, o) => s + o.w, 0); let r = Math.random() * tot; for (const o of outcomes) { if ((r -= o.w) < 0) return o; } return outcomes[0]; }
  const boost = () => (goldOn ? 2 : 1) * (comeback ? 2 : 1);
  function gain(n) { n *= boost(); addGold(n); return { msg: `+${n} gold!${boost() > 1 ? ` (×${boost()})` : ''}` }; }
  function mult(m) { const g = Math.max(me.gold, 10) * m - me.gold; addGold(g); return { msg: `×${m}! Your gold multiplied!` }; }
  function lose(p) { if (bar.useShield()) return { msg: '🛡️ Your Shield blocked the bad luck!' }; const l = Math.ceil(me.gold * p); if (!l) return { msg: 'Bad luck, but you had no gold to lose!' }; me.gold -= l; host.querySelector('.gg').textContent = me.gold; return { msg: `Oof! Lost ${l} gold.` }; }
  function steal(p) { const b = leader(); const s = Math.ceil(b.gold * p) * (comeback ? 2 : 1); const take = Math.min(b.gold, s); b.gold -= take; addGold(take); return { msg: `🧲 You took ${take} gold from ${b.name}!` }; }
  function swap() { const b = leader(); if (b.gold <= me.gold) return { msg: `🔄 Swap fizzled. You’re already ahead of ${b.name}!` }; const t = b.gold; b.gold = me.gold; const d = t - me.gold; addGold(d); return { msg: `🔄 You swapped gold with ${b.name}!` }; }

  function chestHTML(i) { return `<button class="chest3d" data-i="${i}" aria-label="Chest ${i + 1} (press ${i + 1})"><span class="rays"></span>${FQ.chestArt()}<span class="loot"></span><span class="peek"></span></button>`; }
  let three = [];
  function revealPeek() { stage.querySelectorAll('.chest3d').forEach((c, k) => { c.querySelector('.peek').innerHTML = `${three[k].ic}<small>${three[k].label}</small>`; c.classList.add('peeked'); }); peek = false; }
  function chests() {
    if (over) return;
    three = [pick(), pick(), pick()];
    stage.innerHTML = `<div class="gmsg">${comeback ? '🔁 Comeback bonus! Your chest is worth DOUBLE. ' : ''}✅ Correct! Choose a chest…</div><div class="chests">${three.map((o, i) => chestHTML(i)).join('')}</div><div class="gmsg sub"></div>`;
    if (peek) revealPeek();
    if (!FQ.still()) stage.querySelectorAll('.chest3d').forEach((c, k) => c.animate([{ transform: 'translateY(-260px)' }, { transform: 'translateY(0)', offset: .6 }, { transform: 'translateY(-18px)', offset: .78 }, { transform: 'none' }], { duration: 560, delay: k * 110, fill: 'backwards', easing: 'ease-in' }));
    stage.querySelectorAll('.chest3d').forEach(c => c.onclick = () => {
      const i = +c.dataset.i, all = [...stage.querySelectorAll('.chest3d')]; if (c.disabled) return;
      all.forEach(x => x.disabled = true); c.classList.add('rattle');
      setTimeout(() => {   // the chest rattles, then bursts open
        if (over || !c.isConnected) return; c.classList.remove('rattle');
        const before = me.gold, res = three[i].f(), won = me.gold - before;
        all.forEach((x, k) => {
          x.classList.add('opened'); if (k !== i) x.classList.add('faded');
          x.querySelector('.loot').innerHTML = `<span class="big">${three[k].ic}</span><span class="lb">${three[k].label}</span>`;
        });
        const fx = FQ.FX.on(gmain), r = c.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height * .55;
        if (three[i].good) { fx.ring(x, y, { r: 170, w: 18, color: '#fde047' }); fx.spark(x, y, { n: 34, shape: 'coin', colors: ['#fde047', '#f59e0b', '#fff7cc'], size: 8, dir: -1.57, spread: 1.6, speed: 520 }); fx.spark(x, y, { n: 12, shape: 'star' }); if (won > 0) K.flyTo(gmain, c, host.querySelector('.ggold'), '🪙', Math.min(8, 2 + Math.round(won / 20))); }
        else { fx.smoke(x, y, { n: 14, color: three[i].bad ? '#a78bfa' : '#cbd5e1' }); if (three[i].bad) { const e = host.querySelector('.game'); e.classList.remove('jolt'); void e.offsetWidth; e.classList.add('jolt'); } }
        const sub = stage.querySelector('.gmsg.sub'); sub.textContent = res.msg; sub.classList.add('show'); FQ.say && FQ.say(res.msg);
        comeback = false; drawBoard();
        setTimeout(ask, 1700);
      }, FQ.still() ? 0 : 420);
    });
  }

  function botTick() {
    bots.forEach(b => {
      if (Math.random() < .55 * T.mult) {
        const r = Math.random();
        if (r < .75) b.gold += Math.round([10, 20, 20, 40, 75][Math.random() * 5 | 0] * T.mult);
        else if (r < .85) b.gold *= 2;
        else if (r < .95) b.gold = Math.floor(b.gold * .75);
        else if (me.gold > 0) {
          if (bar.useShield()) K.banner(gmain, `🛡️ Shield blocked ${b.av} ${b.name}’s steal!`);
          else { const s = Math.ceil(me.gold * .1); me.gold -= s; b.gold += s; host.querySelector('.gg').textContent = me.gold; K.banner(gmain, `${b.av} ${b.name} took ${s} gold from you!`, 'bad'); }
        }
      }
    });
    drawBoard();
  }

  function end() {
    if (over) return; over = true;
    clearInterval(timer); clearInterval(botTimer); host.querySelector('.game').classList.add('over');
    const sorted = players.slice().sort((a, b) => b.gold - a.gold);
    const place = sorted.indexOf(me) + 1;
    stage.innerHTML = `<div class="gintro end">${K.medal(place)}<h2>${place === 1 ? 'You Win!' : place === 2 ? '2nd Place!' : place === 3 ? '3rd Place' : 'Game Over'}</h2>
      ${K.statRow([['🪙', me.gold, 'gold'], ['✅', `${correct}/${answered}`, 'correct']])}
      ${K.endExtra(key, me.gold)}
      <p>${place === 1 ? `You beat the ${T.name} rivals!` : 'Tip: power-ups come from the lesson. Get questions right on the first try to earn more Peeks!'}</p>
      <div class="submitbar" style="justify-content:center">${opts.onEnd ? `<button class="btn yellow big" data-done>${opts.doneLabel || 'Continue ▶'}</button>` : ''}<button class="btn white" data-again>🔁 Play Again</button></div></div>`;
    host.querySelector('.board-tip').outerHTML = K.lookAgain(missed); host.querySelector('[data-quit]').remove(); drawBoard(); K.cheer(gmain, place === 1);
    const d = stage.querySelector('[data-done]'); if (d) d.onclick = () => opts.onEnd({ gold: me.gold, place, correct, answered });
    stage.querySelector('[data-again]').onclick = () => FQ.Games.chests(host, bank, opts);
    if (opts.onFinish) opts.onFinish({ gold: me.gold, place, correct, answered, win: place === 1, label: ['🥇 1st', '🥈 2nd', '🥉 3rd', '4th'][place - 1] });
  }

  function start() {
    if (lo.hot) { addGold(100); K.banner(gmain, '🔥 Hot Start: +100 gold!'); lo.hot = false; }
    drawBoard();
    timer = setInterval(() => {
      if (!host.isConnected) { over = true; clearInterval(timer); clearInterval(botTimer); return; }
      left--; host.querySelector('.tl').textContent = fmt(left);
      host.querySelector('.gtimer i').style.width = (left / seconds * 100) + '%';
      host.querySelector('.gclock').classList.toggle('hurry', left <= 15);
      if (lo.gold && !goldOn && left <= 30) { goldOn = true; gmain.classList.add('goldround'); K.banner(gmain, '⭐ GOLD ROUND! Chests pay double!', 'gold'); }
      if (left <= 0) end();
    }, 1000);
    botTimer = setInterval(botTick, 3200 / FQ.pace());
    ask();
  }

  stage.innerHTML = K.introHTML('💰 Treasure Chests', `Answer questions to open treasure chests: gold, <b>multipliers</b>, <b>steals</b>, and <b>swaps</b>, or bad luck! Beat the ${T.icon} ${T.name} rivals before time runs out.`, lo, key);
  drawBoard();
  stage.querySelector('[data-start]').onclick = () => { stage.innerHTML = ''; K.countdown(gmain, start); };

  return { stop() { over = true; clearInterval(timer); clearInterval(botTimer); } };
};
