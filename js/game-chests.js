/* Forward Quest — Bonus game: TREASURE CHESTS
   Answer questions to open one of three chests (gold, multipliers, steals, swaps… or bad luck).
   Race three rivals. Lesson performance becomes power-ups: Peek (⚡), Trap Buster (🪤), Shields (🛡️), Hot Start, Gold Round. */
window.FQ = window.FQ || {};
FQ.Games = FQ.Games || {};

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
  let deck = bank.slice(), qi = 0, correct = 0, answered = 0;

  host.innerHTML = `<div class="game g-chests">
    <div class="gmain cave"><div class="sparkles"></div>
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
    stage.innerHTML = `<div class="gq ${q.comeback ? 'comeback' : ''}">${q.tag ? `<span class="qtag">${q.tag}</span>` : ''}${FQ.esc(q.q)}</div>
      <div class="gans">${order.map((o, i) => `<button data-i="${i}"><span class="shape">${['▲', '◆', '●', '■'][i]}</span>${FQ.esc(o.t)}</button>`).join('')}</div><div class="gmsg"></div>`;
    stage.querySelector('.gq').animate([{ transform: 'scale(.9)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 250, easing: 'ease-out' });
    stage.querySelectorAll('.gans button').forEach((b, k) => b.animate([{ transform: 'translateY(20px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, delay: 60 * k, fill: 'backwards' }));
    stage.querySelectorAll('.gans button').forEach(b => b.onclick = () => {
      if (over) return; answered++;
      const o = order[+b.dataset.i];
      stage.querySelectorAll('.gans button').forEach(x => x.disabled = true);
      if (o.ok) {
        correct++; b.classList.add('ok'); comeback = !!q.comeback;
        const r = b.getBoundingClientRect(); K.burst(gmain, r.left + r.width / 2, r.top + r.height / 2, ['✨', '⭐'], 8);
        setTimeout(chests, 420);
      } else {
        b.classList.add('shake');
        stage.querySelectorAll('.gans button').forEach((x, k) => { if (!order[k].ok) x.classList.add('dim'); else x.classList.add('ok'); });
        stage.querySelector('.gmsg').innerHTML = `❌ Not quite.${q.why ? ` <small>${FQ.esc(q.why)}</small>` : ''}`;
        setTimeout(ask, 2000);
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
  function lose(p) { if (bar.useShield()) return { msg: '🛡️ Your Shield blocked the bad luck!' }; const l = Math.ceil(me.gold * p); me.gold -= l; host.querySelector('.gg').textContent = me.gold; return { msg: `Oof! Lost ${l} gold.` }; }
  function steal(p) { const b = leader(); const s = Math.ceil(b.gold * p) * (comeback ? 2 : 1); const take = Math.min(b.gold, s); b.gold -= take; addGold(take); return { msg: `🧲 You took ${take} gold from ${b.name}!` }; }
  function swap() { const b = leader(); if (b.gold <= me.gold) return { msg: `🔄 Swap fizzled. You’re already ahead of ${b.name}!` }; const t = b.gold; b.gold = me.gold; const d = t - me.gold; addGold(d); return { msg: `🔄 You swapped gold with ${b.name}!` }; }

  function chestHTML(i) { return `<button class="chest3d" data-i="${i}" aria-label="Chest ${i + 1} (press ${i + 1})"><span class="rays"></span><span class="lid"><i></i></span><span class="base"><span class="lock">🔒</span></span><span class="loot"></span><span class="peek"></span></button>`; }
  let three = [];
  function revealPeek() { stage.querySelectorAll('.chest3d').forEach((c, k) => { c.querySelector('.peek').innerHTML = `${three[k].ic}<small>${three[k].label}</small>`; c.classList.add('peeked'); }); peek = false; }
  function chests() {
    if (over) return;
    three = [pick(), pick(), pick()];
    stage.innerHTML = `<div class="gmsg">${comeback ? '🔁 Comeback bonus! Your chest is worth DOUBLE. ' : ''}✅ Correct! Choose a chest…</div><div class="chests">${three.map((o, i) => chestHTML(i)).join('')}</div><div class="gmsg sub"></div>`;
    if (peek) revealPeek();
    stage.querySelectorAll('.chest3d').forEach(c => c.onclick = () => {
      const i = +c.dataset.i; const res = three[i].f();
      stage.querySelectorAll('.chest3d').forEach((x, k) => {
        x.disabled = true; x.classList.add('opened'); if (k !== i) x.classList.add('faded');
        x.querySelector('.loot').innerHTML = `<span class="big">${three[k].ic}</span><span class="lb">${three[k].label}</span>`;
      });
      const r = c.getBoundingClientRect();
      if (three[i].good) K.burst(gmain, r.left + r.width / 2, r.top + r.height / 3, ['🪙', '💰', '✨'], 14);
      else if (three[i].bad) gmain.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 300 });
      stage.querySelector('.gmsg.sub').textContent = res.msg; FQ.say && FQ.say(res.msg);
      comeback = false; drawBoard();
      setTimeout(ask, 1600);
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
    clearInterval(timer); clearInterval(botTimer);
    const sorted = players.slice().sort((a, b) => b.gold - a.gold);
    const place = sorted.indexOf(me) + 1;
    stage.innerHTML = `<div class="gintro end"><div class="trophy ${place === 1 ? 'win' : ''}">${['🏆', '🥈', '🥉', '🎮'][place - 1]}</div><h2>${place === 1 ? 'You Win!' : place === 2 ? '2nd Place!' : place === 3 ? '3rd Place' : 'Game Over'}</h2>
      <p style="font-size:22px">🪙 <b>${me.gold}</b> gold · ✅ ${correct} / ${answered} correct</p>
      ${K.endExtra(key, me.gold)}
      <p>${place === 1 ? `You beat the ${T.name} rivals!` : 'Tip: power-ups come from the lesson. Get questions right on the first try to earn more Peeks!'}</p>
      <div class="submitbar" style="justify-content:center">${opts.onEnd ? `<button class="btn yellow big" data-done>${opts.doneLabel || 'Continue ▶'}</button>` : ''}<button class="btn white" data-again>🔁 Play Again</button></div></div>`;
    if (place === 1) FQ.confetti();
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
