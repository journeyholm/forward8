/* Forward Quest — Bonus game: DISTRACTOR DEFENSE (tower defense)
   Answer questions to earn ⚡ energy, build and upgrade towers, and stop the Distractor Bugs before they reach the Library.
   Each bug is one of the 4 traps that test writers use, and its first visit shows how to beat that trap.
   Lesson power-ups: ⚡ Power Card (+3 energy), 🪤 Trap Buster (lightning storm), 🛡️ Shields (block a hit), Hot Start, Gold Round. */
window.FQ = window.FQ || {};
FQ.Games = FQ.Games || {};

/* ---------- drawings (canvas). Everything is drawn at 0,0 and moved into place. ---------- */
FQ.TowerArt = (() => {
  const C = Math.PI * 2;
  const dot = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, C); g.fill(); };
  const oval = (g, x, y, rx, ry, c, a = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, C); g.fill(); };
  const box = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.fill(); };
  const line = (g, pts, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
  const poly = (g, pts, c) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
  const eyes = (g, x, y, r, gap) => [-gap, gap].forEach(d => { dot(g, x + d, y, r, '#fff'); dot(g, x + d + r * .3, y + r * .1, r * .5, '#111'); line(g, [[x + d - r, y - r * 1.2], [x + d + r, y - r * (d < 0 ? .5 : 1.2)]], '#111', r * .45); });

  /* bugs face right; p is the walking cycle */
  const bugs = {
    A(g, p) {   // Wrong Scope: a caterpillar that stares through a magnifying glass
      for (let i = 4; i >= 0; i--) { const y = Math.sin(p - i * .9) * 3; dot(g, -18 + i * 7.5, y + 2, 8.5, i % 2 ? '#65a30d' : '#84cc16'); line(g, [[-18 + i * 7.5, y + 9], [-18 + i * 7.5 + Math.sin(p * 1.5 + i) * 2, y + 14]], '#3f6212', 2.5); }
      dot(g, 17, -2, 10.5, '#a3e635'); eyes(g, 18, -4, 3.6, 4.5); line(g, [[12, -11], [9, -19]], '#3f6212', 2); line(g, [[19, -12], [21, -20]], '#3f6212', 2); dot(g, 9, -19, 2.4, '#facc15'); dot(g, 21, -20, 2.4, '#facc15');
      g.strokeStyle = '#f59e0b'; g.lineWidth = 3; g.beginPath(); g.arc(28, 3, 7, 0, C); g.stroke(); g.fillStyle = 'rgba(186,230,253,.55)'; g.fill(); line(g, [[25, 9], [21, 17]], '#92400e', 3.5);
    },
    B(g, p) {   // Too Extreme: a loud, spiky beetle
      [-10, 0, 10].forEach((x, i) => { const k = Math.sin(p * 1.4 + i * 2) * 4; line(g, [[x, 8], [x + k, 17]], '#450a0a', 3.5); });
      poly(g, [[-22, 4], [-25, -8], [-16, -8], [-15, -20], [-6, -13], [0, -25], [6, -13], [14, -19], [15, -7], [20, 4]], '#b91c1c'); oval(g, 0, 2, 20, 14, '#ef4444'); oval(g, -4, -3, 10, 5, 'rgba(255,255,255,.28)', -.3);
      dot(g, 18, 3, 9, '#7f1d1d'); eyes(g, 19, 1, 3.4, 4); poly(g, [[24, 5], [36, -2], [36, 15], [24, 9]], '#facc15'); g.fillStyle = '#fff'; g.font = '900 17px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('!', -1, 2);
    },
    C(g, p) {   // Misread: a blurry mosquito with swirly glasses
      g.globalAlpha *= .75; const f = Math.sin(p * 5) * .5; oval(g, -6, -13, 7, 15, '#ddd6fe', -.5 + f); oval(g, 4, -13, 6, 14, '#ede9fe', .4 - f); g.globalAlpha /= .75;
      oval(g, -8, 2, 15, 7, '#7c3aed', .12); [-13, -8, -3].forEach(x => line(g, [[x, -4], [x, 8]], '#c4b5fd', 2.5)); [-6, 0, 5].forEach((x, i) => line(g, [[x, 7], [x - 3 + Math.sin(p + i) * 2, 16]], '#4c1d95', 2)); dot(g, 9, 0, 8.5, '#8b5cf6'); line(g, [[16, 2], [28, 8]], '#4c1d95', 2.5);
      [[6, -2], [14, -2]].forEach(([x, y]) => { dot(g, x, y, 5, '#fff'); g.strokeStyle = '#111'; g.lineWidth = 1.4; g.beginPath(); for (let a = 0; a < 11; a += .5) { const r = a * .4; g.lineTo(x + Math.cos(a + p) * r, y + Math.sin(a + p) * r); } g.stroke(); });
    },
    D(g, p) {   // Opposite: a spider with arrows pointing both ways
      [-1, 1].forEach(s => { for (let i = 0; i < 4; i++) { const k = Math.sin(p + i * 1.6) * 3, x = -9 + i * 6; line(g, [[x, 0], [x + (i - 1.5) * 7 + k, s * 15 - 5], [x + (i - 1.5) * 10 + k, s * 10 + 10]], '#0c4a6e', 3); } });
      oval(g, -7, -2, 17, 15, '#075985'); oval(g, -11, -8, 8, 4, 'rgba(255,255,255,.2)', -.4); dot(g, 13, 1, 10, '#0ea5e9'); eyes(g, 14, -2, 3.6, 4.4); poly(g, [[10, 8], [13, 14], [15, 8]], '#fff');
      line(g, [[-17, -2], [3, -2]], '#e0f2fe', 3); line(g, [[-13, -7], [-18, -2], [-13, 3]], '#e0f2fe', 3); line(g, [[-1, -7], [4, -2], [-1, 3]], '#e0f2fe', 3);
    }
  };

  /* towers: 1 pencil, 2 fountain pen, 3 star wand. a = aim angle, k = kick from firing (0 to 1) */
  function tower(g, lvl, a, k, t) {
    const stone = [null, ['#c8a070', '#a1764a', '#8a6038'], ['#a5b4fc', '#818cf8', '#4f46e5'], ['#fde68a', '#fbbf24', '#b45309']][lvl];
    oval(g, 0, 24, 33, 11, 'rgba(0,0,0,.22)'); poly(g, [[-24, 22], [-18, -6], [18, -6], [24, 22]], stone[1]); oval(g, 0, 22, 24, 8, stone[1]); poly(g, [[-24, 22], [-18, -6], [-5, -6], [-9, 29]], stone[0]);
    line(g, [[-21, 10], [21, 10]], stone[2], 2); line(g, [[-19, 1], [19, 1]], stone[2], 2); line(g, [[-6, 10], [-6, 1]], stone[2], 2); line(g, [[8, 10], [8, 1]], stone[2], 2); line(g, [[2, 22], [2, 10]], stone[2], 2);
    [-20, -8, 4, 14].forEach(x => box(g, x, -15, 9, 10, 2, stone[0])); oval(g, 0, -8, 18, 6, stone[2]);
    g.save(); g.translate(0, -15);
    if (lvl === 3) { const b = Math.sin(t / 260) * 3, r = 15 + k * 5; g.translate(0, -12 + b); const q = g.createRadialGradient(0, 0, 2, 0, 0, r * 2); q.addColorStop(0, 'rgba(255,255,255,.95)'); q.addColorStop(.4, 'rgba(253,224,71,.65)'); q.addColorStop(1, 'rgba(253,224,71,0)'); dot(g, 0, 0, r * 2, q); g.rotate(t / 900); g.fillStyle = '#f59e0b'; star(g, r); g.fillStyle = '#fef9c3'; star(g, r * .58); }
    else {
      g.rotate(a); g.translate(-k * 7, 0); if (Math.abs(a) > Math.PI / 2) g.scale(1, -1);
      if (lvl === 1) { box(g, -14, -6, 30, 12, 2, '#fbbf24'); box(g, -14, 1, 30, 5, 1, '#f59e0b'); box(g, -21, -6, 8, 12, 2, '#f472b6'); poly(g, [[16, -6], [29, 0], [16, 6]], '#fde7c3'); poly(g, [[24, -2.4], [30, 0], [24, 2.4]], '#1e1b4b'); }
      else { box(g, -18, -8, 28, 16, 5, '#312e81'); box(g, -18, -8, 28, 6, 3, '#4f46e5'); box(g, 6, -8, 5, 16, 1, '#facc15'); poly(g, [[11, -7], [22, -5], [34, 0], [22, 5], [11, 7]], '#e2e8f0'); line(g, [[18, 0], [33, 0]], '#475569', 1.6); dot(g, 18, 0, 2, '#475569'); }
      dot(g, 0, 0, 4, 'rgba(255,255,255,.65)');
    }
    g.restore();
  }
  function star(g, r) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, q = i % 2 ? r * .46 : r; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath(); g.fill(); }

  function library(g, hurt, t, worn) {
    oval(g, 0, 46, 52, 11, 'rgba(0,0,0,.2)'); if (hurt > 0) g.translate(Math.sin(hurt * 70) * 4, 0);
    box(g, -46, 36, 92, 10, 3, '#cbd5e1'); box(g, -41, 28, 82, 9, 2, '#e2e8f0'); box(g, -36, -14, 72, 43, 2, '#f8fafc'); box(g, -8, 2, 16, 26, 8, '#7c2d12'); box(g, -8, 14, 16, 14, 0, '#7c2d12'); dot(g, 4, 17, 1.6, '#fde047');
    [-32, -20, 13, 25].forEach(x => { box(g, x, -12, 8, 40, 2, '#dbe3ee'); box(g, x, -12, 3, 40, 1, '#fff'); box(g, x - 2, -15, 12, 5, 1, '#cbd5e1'); box(g, x - 2, 25, 12, 5, 1, '#cbd5e1'); });
    poly(g, [[-44, -15], [0, -42], [44, -15]], '#6366f1'); poly(g, [[-30, -18], [0, -36], [30, -18]], '#a5b4fc'); poly(g, [[0, -21], [-11, -25], [-11, -32], [0, -29], [11, -32], [11, -25]], '#fff'); line(g, [[0, -29], [0, -21]], '#6366f1', 1.5);
    line(g, [[0, -41], [0, -64]], '#475569', 3); const w = Math.sin(t / 220) * 3; poly(g, [[1, -64], [20, -61 + w], [14, -56 + w], [20, -50 + w], [1, -50]], '#f43f5e');
    if (worn > 0) line(g, [[-26, -13], [-22, -3], [-28, 4], [-23, 14]], '#64748b', 2.5); if (worn > 1) { line(g, [[22, -14], [26, 0], [20, 9]], '#64748b', 2.5); [0, 1, 2].forEach(i => { const q = ((t / 900) + i / 3) % 1; g.globalAlpha = (1 - q) * .5; dot(g, -18 + q * 8, -30 - q * 34, 5 + q * 8, '#475569'); }); g.globalAlpha = 1; }
  }

  function tree(g, s, kind) {
    g.save(); g.scale(s, s); oval(g, 0, 15, 14, 4.5, 'rgba(0,0,0,.16)');
    if (kind === 0) { box(g, -3, 4, 6, 12, 2, '#92400e'); dot(g, -8, 0, 9, '#15803d'); dot(g, 8, 0, 9, '#166534'); dot(g, 0, -8, 12, '#22c55e'); dot(g, -4, -11, 5, '#4ade80'); }
    else if (kind === 1) { box(g, -2.5, 6, 5, 10, 1, '#92400e'); poly(g, [[-13, 9], [0, -8], [13, 9]], '#166534'); poly(g, [[-11, 1], [0, -15], [11, 1]], '#15803d'); poly(g, [[-8, -7], [0, -22], [8, -7]], '#22c55e'); }
    else if (kind === 2) { poly(g, [[-13, 14], [-10, 2], [0, -3], [10, 3], [14, 14]], '#94a3b8'); poly(g, [[-10, 2], [0, -3], [4, 5], [-4, 8]], '#cbd5e1'); }
    else { const c = ['#f472b6', '#facc15', '#c084fc'][kind - 3]; [[-7, 8], [4, 11], [8, 3]].forEach(([x, y]) => { line(g, [[x, y + 6], [x, y]], '#16a34a', 1.8); for (let i = 0; i < 5; i++) dot(g, x + Math.cos(i * 1.257) * 3, y - 2 + Math.sin(i * 1.257) * 3, 2.2, c); dot(g, x, y - 2, 1.7, '#fff7cc'); }); }
    g.restore();
  }
  return { bugs, tower, library, tree, star, dot, oval, box, line, poly };
})();

FQ.Games.tower = function (host, bank, opts = {}) {
  const K = FQ.GameKit, A = FQ.TowerArt, kit = opts.kit || {}, still = FQ.still();
  const lo = { ...(kit.loadout || K.loadout(null)) };
  const key = (kit.key || 'arcade') + ':tower';
  const seconds = opts.seconds || 150, T = K.tier();
  let over = false, raf = null, timer = null, left = seconds, goldOn = false;
  let energy = 4, hp = 10, defeated = 0, correct = 0, answered = 0, streak = 0, shake = 0, hurt = 0, hover = null;
  let deck = bank.slice(), qi = 0; const missed = [];
  const BUILD = 3, UPG = 4, MAXHP = 10, W = 960, H = 440;

  host.innerHTML = `<div class="game tower">
    <div class="gmain meadow">
      <div class="gtop"><span class="gclock">⏱ <span class="tl">${fmt(left)}</span></span><div class="gtimer"><i style="width:100%"></i></div>
        <div class="ggold">⚡ <span class="en">${energy}</span></div><div class="ggold">❤️ <span class="hp">${hp}</span></div><div class="ggold">🐛 <span class="df">0</span></div></div>
      <div class="powerbar"></div>
      <div class="tcanvas-wrap"><canvas width="${W}" height="${H}" role="img" aria-label="Tower defense map. Answer questions to earn energy, then click a tower spot to build. Keyboard players: use the Auto-Build button."></canvas><div class="tmsg"></div></div>
      <div class="tlegend"><span>Click a purple spot to build (⚡${BUILD}). Click a tower to upgrade (⚡${UPG}).</span> <button class="btn small white autobuild" data-auto>🏗️ Auto-Build / Upgrade</button></div>
      <div class="gk-cover"></div>
    </div>
    <div class="board tq"><h3>⚡ Earn Energy <small class="tier">${T.icon} ${T.name} bugs</small></h3><div class="tqbody"></div>
      <button class="btn small red" data-quit style="margin-top:auto">End Game</button></div>
  </div>`;
  const cv = host.querySelector('canvas'), g = cv.getContext('2d'), gmain = host.querySelector('.gmain'), cover = host.querySelector('.gk-cover');
  const qbody = host.querySelector('.tqbody'), msg = host.querySelector('.tmsg');
  // the map fills the space it has, and stays sharp on big screens
  const wrap = host.querySelector('.tcanvas-wrap');
  const fit = () => { if (!cv.isConnected) return removeEventListener('resize', fit); cv.style.width = innerWidth > 820 ? Math.floor(Math.min(wrap.clientWidth, wrap.clientHeight * W / H)) + 'px' : ''; };
  fit(); addEventListener('resize', fit);
  const S = Math.max(1, Math.min(1.5, (cv.clientWidth || W) / W)); cv.width = W * S; cv.height = H * S;
  host.querySelector('[data-quit]').onclick = () => end();
  host.querySelector('[data-auto]').onclick = () => { if (over) return; const s = spots.find(p => !p.lvl && energy >= BUILD) || spots.filter(p => p.lvl && p.lvl < 3 && energy >= UPG).sort((a, b) => a.lvl - b.lvl)[0]; if (!s) return note(`Need more ⚡ (build ${BUILD}, upgrade ${UPG}).`); const r = cv.getBoundingClientRect(); cv.onclick({ clientX: r.left + s.x * r.width / W, clientY: r.top + s.y * r.height / H }); };
  function fmt(s) { return Math.floor(s / 60) + ':' + String(Math.max(0, s) % 60).padStart(2, '0'); }

  const path = [[-30, 90], [260, 90], [260, 330], [520, 330], [520, 110], [780, 110], [780, 300], [880, 300]];
  const segs = []; let total = 0;
  for (let i = 0; i < path.length - 1; i++) { const [x1, y1] = path[i], [x2, y2] = path[i + 1]; const L = Math.hypot(x2 - x1, y2 - y1); segs.push({ x1, y1, x2, y2, L, s: total }); total += L; }
  const posAt = d => { for (const s of segs) if (d <= s.s + s.L) { const t = (d - s.s) / s.L; return [s.x1 + (s.x2 - s.x1) * t, s.y1 + (s.y2 - s.y1) * t, s.x2 < s.x1 ? -1 : 1]; } return [...path[path.length - 1], 1]; };
  const spots = [[150, 180], [370, 230], [400, 40], [640, 220], [650, 400], [880, 200], [150, 24], [880, 400]].map(([x, y]) => ({ x, y, lvl: 0, cd: 0, pulse: 0, kick: 0, a: Math.PI }));
  const bugs = [], bolts = [], parts = [], floats = [], rings = [];
  let spawnT = 0, last = performance.now(), elapsed = 0, wave = 1;
  // the 4 bugs are the 4 traps
  const BUG_TYPES = [
    { k: 'A', hp: 3, sp: 38, size: 1, tip: 'It’s true, but does it answer THIS question?' }, { k: 'B', hp: 6, sp: 30, size: 1.1, tip: 'Watch for always, never, and only!' },
    { k: 'C', hp: 2, sp: 62, size: .95, tip: 'Point to the line that proves it. No line? It’s a trap!' }, { k: 'D', hp: 10, sp: 24, size: 1.2, tip: 'Does it flip the text’s meaning?' }
  ];
  const met = {};
  function spawn() {
    const pool = BUG_TYPES.slice(0, Math.min(4, 1 + Math.floor(elapsed / 30)));
    const fresh = pool.find(b => !met[b.k]), t = fresh || pool[Math.random() * pool.length | 0];   // a new kind always shows up right away
    const m = (1 + elapsed / 90) * T.mult;
    bugs.push({ ...t, d: 0, hp: t.hp * m, max: t.hp * m, hit: 0, ph: Math.random() * 6 });
    if (fresh) { met[t.k] = 1; meet(t); }
  }
  function meet(t) {
    const c = document.createElement('div'); c.className = 'bugcard'; c.innerHTML = `<canvas width="120" height="90" aria-hidden="true"></canvas><div><small>New bug</small><b style="color:${FQ.traps[t.k].color}">${FQ.traps[t.k].short}</b><span>${t.tip}</span></div>`;
    host.querySelectorAll('.bugcard').forEach(x => x.remove()); host.querySelector('.tcanvas-wrap').appendChild(c);
    const q = c.querySelector('canvas').getContext('2d'); q.translate(54, 52); q.scale(1.9, 1.9); A.bugs[t.k](q, 1); setTimeout(() => c.remove(), 5200);
    FQ.say && FQ.say(`New bug: ${FQ.traps[t.k].short}. ${t.tip}`);
  }

  /* the map is painted once, then reused every frame */
  const land = document.createElement('canvas'); land.width = cv.width; land.height = cv.height;
  (() => {
    const q = land.getContext('2d'); q.scale(S, S); let seed = 11; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const sky = q.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#a7e36b'); sky.addColorStop(1, '#5fbf5b'); q.fillStyle = sky; q.fillRect(0, 0, W, H);
    for (let i = 0; i < 16; i++) A.oval(q, rnd() * W, rnd() * H, 60 + rnd() * 90, 20 + rnd() * 30, i % 2 ? 'rgba(255,255,255,.07)' : 'rgba(22,101,52,.07)');
    for (let i = 0; i < 130; i++) { const x = rnd() * W, y = rnd() * H; A.line(q, [[x - 3, y - 5], [x, y], [x + 3, y - 6]], 'rgba(21,128,61,.35)', 1.6); }
    A.oval(q, 60, 366, 92, 46, '#e2c48d'); A.oval(q, 60, 364, 80, 38, '#38bdf8'); A.oval(q, 50, 356, 44, 14, 'rgba(255,255,255,.35)'); [[26, 374], [88, 352]].forEach(([x, y]) => { A.oval(q, x, y, 13, 6, '#16a34a'); A.dot(q, x + 3, y - 3, 4, '#f9a8d4'); });
    const road = (c, w, dy = 0) => { q.save(); q.translate(0, dy); A.line(q, path.concat([[920, 300]]), c, w); q.restore(); };
    road('rgba(0,0,0,.16)', 60, 5); road('#a9783f', 58); road('#e9cf9c', 47); road('#f3dfb4', 34);
    for (let d = 14; d < total; d += 19) { const [x, y] = posAt(d), a = rnd() * 6, r = rnd() * 17; A.oval(q, x + Math.cos(a) * r, y + Math.sin(a) * r, 3 + rnd() * 4, 2.5 + rnd() * 2, 'rgba(146,98,48,.28)', a); }
    const far = (x, y, m) => { for (const s of segs) { const t = Math.max(0, Math.min(1, ((x - s.x1) * (s.x2 - s.x1) + (y - s.y1) * (s.y2 - s.y1)) / (s.L * s.L))); if (Math.hypot(x - (s.x1 + (s.x2 - s.x1) * t), y - (s.y1 + (s.y2 - s.y1) * t)) < m) return false; } return !spots.some(p => Math.hypot(p.x - x, p.y - y) < 54) && !(x > 840 && y > 190) && !(x < 165 && y > 310); };
    const deco = []; for (let i = 0; i < 900 && deco.length < 34; i++) { const x = 16 + rnd() * 928, y = 26 + rnd() * 400; if (far(x, y, 56) && !deco.some(d => Math.hypot(d.x - x, d.y - y) < 30)) deco.push({ x, y, k: [0, 0, 1, 1, 2, 3, 4, 5][rnd() * 8 | 0], s: 1 + rnd() * .6 }); }
    deco.sort((a, b) => a.y - b.y).forEach(d => { q.save(); q.translate(d.x, d.y); A.tree(q, d.s, d.k); q.restore(); });
  })();

  const toXY = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
  cv.onmousemove = e => { const [x, y] = toXY(e); hover = spots.find(p => Math.hypot(p.x - x, p.y - y) < 38) || null; };
  cv.onmouseleave = () => hover = null;
  cv.onclick = e => {
    if (over) return;
    const [x, y] = toXY(e);
    const s = spots.slice().sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0]; if (Math.hypot(s.x - x, s.y - y) > (matchMedia('(pointer:coarse)').matches ? 62 : 40)) return;
    if (s.lvl === 0) { if (energy < BUILD) return note(`Need ⚡${BUILD} to build. Answer questions!`); energy -= BUILD; s.lvl = 1; note('🏰 Tower built!'); }
    else if (s.lvl < 3) { if (energy < UPG) return note(`Need ⚡${UPG} to upgrade.`); energy -= UPG; s.lvl++; note(`⬆️ Tower upgraded to level ${s.lvl}!`); }
    else return note('That tower is maxed out! ⭐');
    s.pulse = 1; boom(s.x, s.y, ['#facc15', '#fff', '#fde68a'], 18, 260); rings.push({ x: s.x, y: s.y + 10, t: .5, r: 74, c: '#fde047' });
    hud();
  };
  function boom(x, y, cols, n, v) { if (still) return; for (let i = 0; i < n && parts.length < 220; i++) { const a = Math.random() * 6.283, q = v * (.3 + Math.random() * .7); parts.push({ x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q - 50, t: .7, r: 2.5 + Math.random() * 3.5, c: cols[i % cols.length] }); } }
  function note(t) { FQ.say && FQ.say(t); msg.textContent = t; msg.classList.add('show'); clearTimeout(note.t); note.t = setTimeout(() => msg.classList.remove('show'), 1400); }
  function hud() { if (!host.querySelector('.en')) return; host.querySelector('.en').textContent = energy; host.querySelector('.hp').textContent = Math.max(0, hp); host.querySelector('.df').textContent = defeated; }
  function addEnergy(n, why) { energy += n; hud(); const en = host.querySelector('.en'); if (!en) return; const el = en.parentElement; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); if (why) note(why); }

  const bar = K.powerBar(host.querySelector('.powerbar'), lo,
    { power: '+3 energy right now', powerShort: '+3 ⚡', buster: 'Lightning storm: zap every bug on the screen', busterShort: 'Storm', shield: 'Shields block one bug from hitting the Library' },
    { power: () => { if (over) return false; addEnergy(3, '⚡ Power Card: +3 energy!'); },
      buster: () => { if (over || !bugs.length) { if (!over) note('No bugs to zap yet!'); return false; } const r = cv.getBoundingClientRect(), fx = FQ.FX.on(gmain); bugs.forEach((b, i) => { const [x, y] = posAt(b.d), X = r.left + x * r.width / W, Y = r.top + y * r.height / H; fx.bolt(X + (Math.random() - .5) * 60, r.top - 10, X, Y, { wait: i * .04, w: 14, life: .45 }); b.hp = 0; }); shake = .4; gmain.classList.add('flash'); setTimeout(() => gmain.classList.remove('flash'), 300); K.banner(gmain, '🪤⚡ TRAP BUSTER STORM!'); } });

  function kill(b) {
    const [x, y] = posAt(b.d); defeated++;
    boom(x, y, [FQ.traps[b.k].color, '#fff', '#fde047'], 16, 250); rings.push({ x, y, t: .4, r: 44, c: FQ.traps[b.k].color }); floats.push({ x, y: y - 18, t: .9, txt: '+1', c: '#14532d' });
  }
  function step(now) {
    if (over || !host.isConnected) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now; elapsed += dt;
    const w = 1 + Math.floor(elapsed / 30); if (w > wave) { wave = w; K.banner(gmain, `🌊 Wave ${wave}! Tougher bugs are coming`); }
    spawnT -= dt; if (spawnT <= 0) { spawn(); spawnT = Math.max(.7, 2.6 - elapsed / 70) / FQ.pace(); }
    bugs.forEach(b => { b.d += b.sp * dt * FQ.pace(); b.ph += dt * 10; b.hit = Math.max(0, b.hit - dt); });
    for (let i = bugs.length - 1; i >= 0; i--) if (bugs[i].d >= total) {
      bugs.splice(i, 1);
      if (bar.useShield()) { note('🛡️ Shield blocked a bug!'); rings.push({ x: 912, y: 290, t: .6, r: 70, c: '#38bdf8' }); continue; }
      hp--; shake = .4; hurt = .5; boom(900, 300, ['#ef4444', '#94a3b8', '#fff'], 16, 260); floats.push({ x: 912, y: 225, t: .9, txt: '-1', c: '#b91c1c' }); hud(); note('📚 A bug reached the Library!'); if (hp <= 0) return end();
    }
    const rate = goldOn ? .6 : 1;
    spots.forEach(s => {
      s.pulse = Math.max(0, s.pulse - dt * 2); s.kick = Math.max(0, s.kick - dt * 6);
      if (!s.lvl) return; s.cd -= dt;
      const range = 120 + s.lvl * 25;
      let target = null, best = -1;
      bugs.forEach(b => { const [x, y] = posAt(b.d); if (b.hp > 0 && Math.hypot(x - s.x, y - s.y) < range && b.d > best) { best = b.d; target = b; } });
      if (!target) return; const [tx, ty] = posAt(target.d); s.a = Math.atan2(ty - (s.y - 15), tx - s.x); if (s.cd > 0) return;
      s.cd = (.75 - s.lvl * .1) * rate; s.kick = 1; const tip = s.lvl === 3 ? 0 : 30; bolts.push({ x: s.x + Math.cos(s.a) * tip, y: s.y - (s.lvl === 3 ? 27 : 15) + Math.sin(s.a) * tip, bug: target, dmg: s.lvl === 3 ? 3 : s.lvl, t: 0, lvl: s.lvl });
    });
    for (let i = bolts.length - 1; i >= 0; i--) {
      const z = bolts[i]; z.t += dt * 5;
      const [x, y] = posAt(z.bug.d); z.tx = x; z.ty = y;
      if (z.t >= 1) { if (bugs.includes(z.bug)) { z.bug.hp -= z.dmg; z.bug.hit = .12; boom(x, y, [['#1e1b4b', '#475569'], ['#4f46e5', '#818cf8'], ['#fde047', '#fff']][z.lvl - 1], 5, 130); } bolts.splice(i, 1); }
    }
    for (let i = bugs.length - 1; i >= 0; i--) if (bugs[i].hp <= 0) { kill(bugs[i]); bugs.splice(i, 1); hud(); }
    parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 400 * dt; p.t -= dt; }); floats.forEach(f => { f.y -= 30 * dt; f.t -= dt; }); rings.forEach(r => r.t -= dt);
    [parts, floats, rings].forEach(l => { for (let i = l.length - 1; i >= 0; i--) if (l[i].t <= 0) l.splice(i, 1); });
    shake = Math.max(0, shake - dt); hurt = Math.max(0, hurt - dt);
    draw(now); raf = requestAnimationFrame(step);
  }

  function draw(now = 0) {
    g.setTransform(S, 0, 0, S, 0, 0); g.globalAlpha = 1;
    if (shake && !still) g.translate((Math.random() - .5) * 16 * shake, (Math.random() - .5) * 16 * shake);
    g.drawImage(land, 0, 0, W, H);
    if (goldOn) { g.fillStyle = 'rgba(253,224,71,.16)'; g.fillRect(0, 0, W, H); }
    // a glow where the bugs come in
    const pu = .5 + Math.sin(now / 300) * .2; A.oval(g, 4, 90, 30, 34, `rgba(124,58,237,${pu})`); A.oval(g, 0, 90, 18, 24, 'rgba(30,27,75,.85)');
    // what each tower can reach
    if (hover) { const L = Math.max(1, hover.lvl); g.fillStyle = 'rgba(79,70,229,.14)'; g.strokeStyle = 'rgba(79,70,229,.55)'; g.lineWidth = 2; g.beginPath(); g.arc(hover.x, hover.y, 120 + L * 25, 0, 7); g.fill(); g.stroke(); }
    // bugs walk behind the Library and in front of the road
    bugs.slice().sort((a, b) => posAt(a.d)[1] - posAt(b.d)[1]).forEach(b => {
      const [x, y, dir] = posAt(b.d), bob = b.k === 'C' ? Math.sin(b.ph * .5) * 5 - 8 : Math.abs(Math.sin(b.ph)) * -2;
      A.oval(g, x, y + 18, 18 * b.size, 5, 'rgba(0,0,0,.2)');
      g.save(); g.translate(x, y + bob); g.scale(dir * b.size * 1.12, b.size * 1.12); if (b.hit > 0) { g.translate(-3, 0); g.scale(1.08, .92); } A.bugs[b.k](g, still ? 1 : b.ph); g.restore();
      if (b.hit > 0) { g.globalAlpha = .55; A.dot(g, x, y + bob, 19 * b.size, '#fff'); g.globalAlpha = 1; }
      const f = Math.max(0, b.hp / b.max); A.box(g, x - 19, y - 36 * b.size + bob, 38, 7, 3, 'rgba(15,23,42,.75)'); if (f > 0) A.box(g, x - 18, y - 36 * b.size + bob + 1, Math.max(4, 36 * f), 5, 2, f > .5 ? '#4ade80' : f > .25 ? '#fbbf24' : '#f87171');
    });
    g.save(); g.translate(914, 290); A.library(g, still ? 0 : hurt, now, hp > 5 ? 0 : hp > 2 ? 1 : 2); g.restore();
    A.box(g, 874, 346, 80, 12, 5, 'rgba(15,23,42,.8)'); A.box(g, 876, 348, Math.max(4, 76 * Math.max(0, hp) / MAXHP), 8, 4, hp > 5 ? '#22c55e' : hp > 2 ? '#f59e0b' : '#ef4444');
    spots.slice().sort((a, b) => a.y - b.y).forEach(s => {
      g.save(); g.translate(s.x, s.y);
      if (!s.lvl) {
        const a = energy >= BUILD, z = a && !still ? 1 + Math.sin(now / 250) * .06 : 1; g.scale(z, z); A.oval(g, 0, 8, 31, 17, 'rgba(0,0,0,.14)'); A.oval(g, 0, 4, 30, 17, a ? '#e9d5ff' : '#d6d3d1'); A.oval(g, 0, 3, 23, 12, a ? '#c4b5fd' : '#bdb9b5');
        g.strokeStyle = a ? '#7c3aed' : '#78716c'; g.lineWidth = 3; g.setLineDash([7, 6]); g.lineDashOffset = a && !still ? -now / 60 : 0; g.beginPath(); g.ellipse(0, 4, 30, 17, 0, 0, 7); g.stroke(); g.setLineDash([]);
        g.font = '900 16px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = a ? '#4c1d95' : '#57534e'; g.fillText('⚡' + BUILD, 0, 4);
      } else {
        const z = 1 + s.pulse * .28; g.scale(z, z); A.tower(g, s.lvl, s.a, s.kick, still ? 0 : now);
        if (s.lvl < 3 && energy >= UPG) { const y = -46 + (still ? 0 : Math.sin(now / 200) * 3); A.dot(g, 24, y + 14, 10, '#fff'); A.dot(g, 24, y + 14, 8, '#16a34a'); A.poly(g, [[24, y + 8], [29, y + 15], [26, y + 15], [26, y + 19], [22, y + 19], [22, y + 15], [19, y + 15]], '#fff'); }
      }
      g.restore();
    });
    bolts.forEach(z => {
      const x = z.x + (z.tx - z.x) * z.t, y = z.y + (z.ty - z.y) * z.t, a = Math.atan2(z.ty - z.y, z.tx - z.x), c = ['', 'rgba(30,27,75,.45)', 'rgba(99,102,241,.5)', 'rgba(250,204,21,.6)'][z.lvl];
      A.line(g, [[x - Math.cos(a) * 24, y - Math.sin(a) * 24], [x, y]], c, z.lvl === 3 ? 9 : 5); g.save(); g.translate(x, y); g.rotate(z.lvl === 3 ? z.t * 12 : a);
      if (z.lvl === 1) A.poly(g, [[-9, -3.5], [4, -3.5], [11, 0], [4, 3.5], [-9, 3.5]], '#1e1b4b'); else if (z.lvl === 2) { A.oval(g, 0, 0, 9, 6, '#4338ca'); A.oval(g, 2, -2, 3, 2, '#c7d2fe'); } else { g.fillStyle = '#f59e0b'; A.star(g, 12); g.fillStyle = '#fef9c3'; A.star(g, 7); } g.restore();
    });
    rings.forEach(r => { const k = 1 - r.t / .5; g.globalAlpha = Math.max(0, Math.min(1, r.t * 2.4)); g.strokeStyle = r.c; g.lineWidth = 7 * (1 - k) + 1; g.beginPath(); g.arc(r.x, r.y, Math.max(1, r.r * k), 0, 7); g.stroke(); });
    parts.forEach(p => { g.globalAlpha = Math.max(0, Math.min(1, p.t * 2)); A.dot(g, p.x, p.y, p.r, p.c); }); g.globalAlpha = 1;
    floats.forEach(f => { g.globalAlpha = Math.max(0, f.t); g.font = '900 24px sans-serif'; g.textAlign = 'center'; g.lineWidth = 5; g.strokeStyle = '#fff'; g.strokeText(f.txt, f.x, f.y); g.fillStyle = f.c; g.fillText(f.txt, f.x, f.y); }); g.globalAlpha = 1;
  }

  function ask() {
    if (over) return;
    if (qi >= deck.length) { deck = FQ.shuffle(bank.slice()); qi = 0; }
    const q = deck[qi++];
    const order = FQ.shuffle(q.a.map((t, i) => ({ t, ok: i === q.c })));
    const base = (q.comeback ? 4 : 2) * (goldOn ? 2 : 1);
    qbody.innerHTML = `${q.tag ? `<span class="qtag">${q.tag}</span>` : ''}<div class="tqq ${q.comeback ? 'comeback' : ''}${q.q.length > 120 ? ' longq' : ''}">${FQ.esc(q.q)}</div><div class="tqa">${order.map((o, i) => `<button data-i="${i}">${FQ.esc(o.t)}</button>`).join('')}</div><div class="selcount tqm">${streak >= 2 ? `🔥 Streak ${streak}: +1 bonus ⚡` : `Correct = +${base} ⚡`}</div>`;
    K.deal(qbody); qbody.scrollTop = 0;
    qbody.querySelectorAll('button').forEach(b => b.onclick = () => {
      if (over) return; answered++;
      const o = order[+b.dataset.i];
      qbody.querySelectorAll('button').forEach(x => x.disabled = true);
      if (o.ok) { correct++; streak++; const gain = base + (streak >= 3 ? 1 : 0); K.flyTo(host.querySelector('.game'), b, host.querySelector('.en'), '⚡', Math.min(5, gain), () => { if (!over) addEnergy(gain); }); b.classList.add('ok'); qbody.querySelector('.tqm').textContent = `✅ +${gain} ⚡${q.comeback ? ' (Comeback ×2!)' : ''}`; setTimeout(ask, 650); }
      else { streak = 0; missed.push(q); b.classList.add('no'); qbody.querySelectorAll('button').forEach((x, k) => { if (order[k].ok) x.classList.add('ok'); }); const m = qbody.querySelector('.tqm'); m.innerHTML = `❌ The right answer is outlined.${q.why ? `<br><small>${FQ.esc(q.why)}</small>` : ''}`; m.scrollIntoView({ block: 'nearest' }); setTimeout(ask, K.readTime(q.why)); }
    });
  }

  function end() {
    if (over) return; over = true;
    cancelAnimationFrame(raf); clearInterval(timer);
    const win = hp > 0; host.querySelector('.game').classList.add('over');
    const res = { gold: defeated * 10 + correct * 15, correct, answered, win, label: win ? '🏰 Defended!' : '💥 Overrun', score: defeated, place: win ? 1 : 4 };
    host.querySelector('.gmain').innerHTML = `<div class="gstage"><div class="gintro end">${K.medal(win ? 1 : 0)}<h2>${win ? 'Library Defended!' : 'The Bugs Got Through!'}</h2>
      ${K.statRow([['🐛', defeated, 'bugs zapped'], ['❤️', Math.max(0, hp), 'left'], ['✅', `${correct}/${answered}`, 'correct']])}
      ${K.endExtra(key, defeated)}
      <p>${win ? 'Every right answer powered your towers. Nice defending!' : 'Tip: build early and save Trap Busters for big waves. Earn more in the lesson!'}</p>
      <div class="submitbar" style="justify-content:center">${opts.onEnd ? `<button class="btn yellow big" data-done>${opts.doneLabel || 'Continue ▶'}</button>` : ''}<button class="btn white" data-again>🔁 Play Again</button></div></div></div>`;
    qbody.innerHTML = K.lookAgain(missed); host.querySelector('[data-quit]').remove(); K.cheer(host.querySelector('.gmain'), win);
    const d = host.querySelector('[data-done]'); if (d) d.onclick = () => opts.onEnd(res);
    host.querySelector('[data-again]').onclick = () => FQ.Games.tower(host, bank, opts);
    if (opts.onFinish) opts.onFinish(res);
  }

  function start() {
    if (over) return;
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
  cover.innerHTML = K.introHTML('🏰 Distractor Defense', `Distractor Bugs are marching toward your Library! Answer questions to earn ⚡ energy, then build towers to stop them. You start with ⚡${energy}.`, lo, key);
  qbody.innerHTML = K.stepsHTML([['✅', 'Answer', 'Right answers give you ⚡ energy.'], ['🏰', 'Build', `Click a spot on the map (⚡${BUILD}).`], ['⬆️', 'Upgrade', `Click a tower to make it stronger (⚡${UPG}).`], ['📚', 'Protect', `The Library can take ${MAXHP} hits.`]]);
  cover.querySelector('[data-start]').onclick = () => { cover.remove(); qbody.innerHTML = ''; K.countdown(gmain, start); };
  return { stop() { over = true; cancelAnimationFrame(raf); clearInterval(timer); } };
};
