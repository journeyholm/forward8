/* Forward Quest — sticker art: the sticker catalog (sets, word stickers, prizes), the painter that turns each one
   into a glossy die-cut sticker (drawn on a canvas), and the illustrated sticker-book backgrounds (SVG).
   The book itself is in js/stickers.js. Everything here is original art plus the computer's own emoji. */
window.FQ = window.FQ || {};

FQ.StickerArt = (() => {
  /* ---------------- catalog ----------------
     sticker: [id, emoji, name, price, stars, shape, finish]
     shape:  die | circle | burst | scallop | shield | heart | splat      finish: '' | glitter | holo
     ids that start with "rm-" were My Room items: students who bought them keep them as stickers, so never rename an id. */
  const SETS = [
    { id: 'space', n: 'Space Cadet', e: '🚀', c: ['#312e81', '#8b5cf6'], prize: ['🌌', 'Galaxy Portal'], items: [
      ['st-rocket', '🚀', 'Blast Off', 250, 0, 'burst', ''], ['st-ufo', '🛸', 'Flying Saucer', 300, 0, 'die', ''], ['st-comet', '☄️', 'Comet', 350, 0, 'circle', 'glitter'],
      ['st-astro', '👩‍🚀', 'Astronaut', 450, 3, 'die', ''], ['st-invader', '👾', 'Pixel Invader', 500, 5, 'splat', ''], ['rm-win-space', '🪐', 'Ringed Planet', 1200, 20, 'circle', 'holo']] },
    { id: 'words', n: 'Big Talk', e: '💬', c: ['#be123c', '#fb923c'], prize: ['🗯️', 'Word Legend', ['WORD', 'LEGEND']], items: [
      ['sw-nailed', '💬', 'Nailed It!', 200, 0, 'word', '', ['NAILED', 'IT!'], ['#fde047', '#f97316']], ['sw-boom', '💥', 'Boom!', 250, 0, 'wordburst', '', ['BOOM!'], ['#fff7ae', '#facc15']],
      ['sw-twist', '🌀', 'Plot Twist!', 300, 0, 'word', '', ['PLOT', 'TWIST!'], ['#67e8f9', '#3b82f6']], ['sw-proof', '🔎', 'Got Proof?', 350, 3, 'word', '', ['GOT', 'PROOF?'], ['#bbf7d0', '#22c55e']],
      ['sw-brain', '🧠', 'Big Brain', 450, 5, 'wordburst', 'glitter', ['BIG', 'BRAIN'], ['#fbcfe8', '#f472b6']], ['sw-mic', '🎤', 'Mic Drop', 800, 10, 'word', 'holo', ['MIC', 'DROP'], ['#ffffff', '#c4b5fd']]] },
    { id: 'snacks', n: 'Snack Attack', e: '🍕', c: ['#b45309', '#facc15'], prize: ['🎂', 'Party Cake'], items: [
      ['st-pizza', '🍕', 'Pizza Slice', 200, 0, 'die', ''], ['st-donut', '🍩', 'Sprinkle Donut', 200, 0, 'circle', ''], ['st-taco', '🌮', 'Taco Time', 250, 0, 'burst', ''],
      ['st-ramen', '🍜', 'Ramen Bowl', 300, 0, 'die', ''], ['st-icecream', '🍦', 'Ice Cream', 300, 0, 'heart', ''], ['st-melon', '🍉', 'Watermelon', 600, 6, 'splat', 'glitter']] },
    { id: 'play', n: 'Game On', e: '🎮', c: ['#065f46', '#34d399'], prize: ['🏆', 'Champion Cup'], items: [
      ['st-pad', '🎮', 'Game Controller', 250, 0, 'splat', ''], ['st-board', '🛹', 'Skateboard', 250, 0, 'die', ''], ['st-hoop', '🏀', 'Basketball', 250, 0, 'burst', ''],
      ['st-soccer', '⚽', 'Soccer Ball', 250, 0, 'circle', ''], ['st-kicks', '👟', 'Fresh Kicks', 400, 4, 'scallop', ''], ['rm-po-trophy', '🏅', 'Gold Medal', 800, 12, 'shield', 'holo']] },
    { id: 'music', n: 'Turn It Up', e: '🎸', c: ['#86198f', '#f472b6'], prize: ['🎆', 'Firework Finale'], items: [
      ['st-phones', '🎧', 'Headphones', 250, 0, 'circle', ''], ['st-mic', '🎤', 'Open Mic', 250, 0, 'die', ''], ['rm-po-guitar', '🎸', 'Electric Guitar', 400, 0, 'burst', ''],
      ['st-radio', '📻', 'Retro Radio', 400, 0, 'scallop', ''], ['rm-rug-rainbow', '🌈', 'Rainbow', 600, 8, 'die', 'glitter'], ['rm-la-disco', '🪩', 'Disco Ball', 1200, 22, 'circle', 'holo']] },
    { id: 'wild', n: 'Wild Things', e: '🌵', c: ['#166534', '#a3e635'], prize: ['🌺', 'Rare Bloom'], items: [
      ['rm-pl-cactus', '🌵', 'Cool Cactus', 150, 0, 'die', ''], ['rm-pl-sun', '🌻', 'Sunflower', 250, 0, 'die', ''], ['st-shroom', '🍄', 'Mushroom', 250, 0, 'circle', ''],
      ['rm-win-lake', '🏞️', 'Lake View', 400, 0, 'shield', ''], ['rm-pl-bonsai', '🌳', 'Wise Old Tree', 600, 6, 'scallop', ''], ['st-wave', '🌊', 'Giant Wave', 700, 9, 'circle', 'holo']] },
    { id: 'smart', n: 'Genius Lab', e: '🔬', c: ['#1e40af', '#38bdf8'], prize: ['🧠', 'Galaxy Brain'], items: [
      ['rm-la-lamp', '💡', 'Bright Idea', 150, 0, 'burst', ''], ['rm-sh-books', '📚', 'Book Stack', 200, 0, 'die', ''], ['rm-sh-globe', '🌎', 'Spinning Globe', 400, 0, 'circle', ''],
      ['rm-de-desk', '🖥️', 'Super Computer', 500, 0, 'scallop', ''], ['rm-de-art', '🎨', 'Art Station', 500, 0, 'splat', ''], ['rm-de-lab', '🔬', 'Science Lab', 900, 10, 'shield', 'holo']] },
    { id: 'cozy', n: 'Cozy Corner', e: '🛋️', c: ['#9a3412', '#fda4af'], prize: ['🏡', 'Dream House'], items: [
      ['rm-se-chair', '🪑', 'Comfy Chair', 150, 0, 'circle', ''], ['rm-pet-basket', '🧺', 'Cozy Basket', 200, 0, 'die', ''], ['rm-rug-red', '❤️', 'Big Red Heart', 200, 0, 'die', 'glitter'],
      ['rm-win-city', '🌆', 'City View', 300, 0, 'shield', ''], ['rm-se-couch', '🛋️', 'Movie-Night Couch', 600, 0, 'scallop', ''], ['rm-pet-cushion', '🛏️', 'Nap Champion', 700, 10, 'heart', 'glitter']] },
    { id: 'legend', n: 'Legendary Loot', e: '👑', c: ['#78350f', '#fbbf24'], prize: ['🐲', 'Golden Dragon'], items: [
      ['rm-po-map', '🗺️', 'Treasure Map', 200, 0, 'die', ''], ['rm-la-lava', '🪔', 'Magic Lamp', 450, 0, 'scallop', ''], ['st-bolt', '⚡', 'Lightning Bolt', 500, 5, 'burst', 'glitter'],
      ['st-gem', '💎', 'Giant Diamond', 900, 14, 'die', 'holo'], ['rm-sh-crystal', '🔮', 'Crystal Ball', 1000, 18, 'circle', 'holo'], ['rm-se-throne', '👑', 'Royal Crown', 2000, 30, 'shield', 'holo']] }
  ];
  const PAL = [['#fef08a', '#f59e0b'], ['#a5f3fc', '#0ea5e9'], ['#fbcfe8', '#ec4899'], ['#bbf7d0', '#16a34a'], ['#ddd6fe', '#7c3aed'], ['#fed7aa', '#ea580c']];
  const FREE = [['fr-star', '⭐', 'Starter Star', 'die', ''], ['fr-cool', '😎', 'Cool Face', 'die', ''], ['fr-pencil', '✏️', 'Lucky Pencil', 'circle', ''], ['fr-smile', '🤩', 'Star Struck', 'splat', '']];
  const defs = {};
  SETS.forEach(set => {
    set.items = set.items.map(([id, e, n, p, stars, shape, fin, txt, c], i) => (defs[id] = { key: id, e, n, p, stars, shape, fin, txt: txt || null, c: c || PAL[(i + set.id.length) % PAL.length], set: set.id }));
    const [e, n, txt] = set.prize;
    set.prize = defs['pz-' + set.id] = { key: 'pz-' + set.id, e, n, shape: txt ? 'wordburst' : 'medal', fin: 'holo', txt: txt || null, c: txt ? ['#fff7ae', '#f59e0b'] : ['#fff3b0', '#f5b301'], prizeOf: set.id };
  });
  const free = FREE.map(([key, e, n, shape, fin], i) => (defs[key] = { key, e, n, shape, fin, c: PAL[i], free: true }));
  const TIER = { bronze: ['#f7c59f', '#b45309'], silver: ['#f8fafc', '#94a3b8'], gold: ['#fff3b0', '#f5b301'] };
  const tierOf = b => b.coins >= 400 ? 'gold' : b.coins >= 200 ? 'silver' : 'bronze';
  // look up any sticker: shop stickers, prizes, free ones, critters (cr-) and trophies (bd-)
  function get(key) {
    if (defs[key]) return defs[key];
    const k = String(key), id = k.slice(3);
    if (k.slice(0, 3) === 'cr-') { const c = (FQ.critters || []).find(x => x.id === id); return c ? { key: k, e: c.e, n: c.name, shape: 'die', fin: (FQ.state.shiny || {})[id] ? 'holo' : '', c: ['#fff', FQ.rarities[c.r].color], critter: true } : null; }
    if (k.slice(0, 3) === 'bd-') { const b = (FQ.badges || []).find(x => x.id === id); return b ? { key: k, e: b.e, n: b.n, shape: 'medal', fin: tierOf(b) === 'gold' ? 'glitter' : '', c: TIER[tierOf(b)], badge: true } : null; }
    return null;
  }

  /* ---------------- painter ---------------- */
  const SZ = 256, MID = SZ / 2, EMOJI = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji","Twemoji Mozilla",sans-serif', HEAD = '"Titan One","Arial Rounded MT Bold","Trebuchet MS",sans-serif';
  const layer = () => { const c = document.createElement('canvas'); c.width = c.height = SZ; return c; };
  const rng = seed => { let s = 0; for (const ch of String(seed)) s = (s * 31 + ch.charCodeAt(0)) >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
  function emoji(g, e, size, x, y) {
    g.font = `${size}px ${EMOJI}`; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = '#1e1b3a';
    let m = g.measureText(e), w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    const k = size / Math.max(w || size, h || size); g.font = `${size * k}px ${EMOJI}`; m = g.measureText(e);
    w = m.actualBoundingBoxRight - m.actualBoundingBoxLeft; h = m.actualBoundingBoxAscent - m.actualBoundingBoxDescent;
    g.fillText(e, x - w / 2, y + h / 2);
  }
  function path(g, shape, r) {
    g.beginPath();
    if (shape === 'circle') g.arc(MID, MID, r, 0, 7);
    else if (shape === 'burst' || shape === 'wordburst') { const n = 16; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, q = i % 2 ? r * .8 : r * 1.06; g.lineTo(MID + Math.cos(a) * q, MID + Math.sin(a) * q); } }
    else if (shape === 'scallop' || shape === 'medal') { const n = 18; for (let i = 0; i <= 180; i++) { const a = i / 180 * Math.PI * 2, q = r * (.95 + .06 * Math.cos(a * n)); g.lineTo(MID + Math.cos(a) * q, MID + Math.sin(a) * q); } }
    else if (shape === 'splat') { for (let i = 0; i <= 180; i++) { const a = i / 180 * Math.PI * 2, q = r * (.9 + .1 * Math.sin(a * 5 + 1) + .05 * Math.sin(a * 8)); g.lineTo(MID + Math.cos(a) * q, MID + Math.sin(a) * q); } }
    else if (shape === 'shield') { const w = r * .92, t = MID - r * .95; g.moveTo(MID, t); g.quadraticCurveTo(MID + w * .5, t + r * .22, MID + w, t + r * .16); g.bezierCurveTo(MID + w * 1.05, MID + r * .5, MID + w * .55, MID + r * .85, MID, MID + r * 1.08); g.bezierCurveTo(MID - w * .55, MID + r * .85, MID - w * 1.05, MID + r * .5, MID - w, t + r * .16); g.quadraticCurveTo(MID - w * .5, t + r * .22, MID, t); }
    else if (shape === 'heart') { const s = r * 1.08, y = MID - r * .02; g.moveTo(MID, y + s * .98); g.bezierCurveTo(MID - s * 1.6, y - s * .05, MID - s * .85, y - s * 1.3, MID, y - s * .5); g.bezierCurveTo(MID + s * .85, y - s * 1.3, MID + s * 1.6, y - s * .05, MID, y + s * .98); }
    g.closePath();
  }
  function plate(g, d) {
    const medal = d.shape === 'medal', r = medal ? 92 : 100;
    if (medal) { [[-1, '#ef4444'], [1, '#3b82f6']].forEach(([s, col]) => { g.save(); g.translate(MID + s * 34, MID + 62); g.rotate(-s * .32); g.fillStyle = col; g.beginPath(); g.moveTo(-20, -10); g.lineTo(20, -10); g.lineTo(20, 58); g.lineTo(0, 44); g.lineTo(-20, 58); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-5, -10, 10, 58); g.restore(); }); g.translate(0, -14); }
    const grd = g.createRadialGradient(MID - 30, MID - 40, 10, MID, MID, r * 1.15); grd.addColorStop(0, d.c[0]); grd.addColorStop(1, d.c[1]);
    path(g, d.shape, r); g.fillStyle = grd; g.fill();
    g.save(); path(g, d.shape, r); g.clip();
    if (medal) { g.beginPath(); g.arc(MID, MID, r * .76, 0, 7); g.fillStyle = 'rgba(255,255,255,.55)'; g.fill(); g.lineWidth = 4; g.strokeStyle = d.c[1]; g.stroke(); }
    else { g.globalAlpha = .28; g.fillStyle = '#fff'; for (let i = 0; i < 12; i += 2) { g.beginPath(); g.moveTo(MID, MID); g.arc(MID, MID, 170, i * Math.PI / 6, (i + 1) * Math.PI / 6); g.closePath(); g.fill(); } }
    g.restore();
    path(g, d.shape, r - 7); g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.75)'; g.stroke();
  }
  function words(g, d) {
    const burst = d.shape === 'wordburst';
    if (burst) { g.save(); const gr = g.createRadialGradient(MID, MID, 10, MID, MID, 118); gr.addColorStop(0, '#fb7185'); gr.addColorStop(1, d.key === 'sw-brain' ? '#7c3aed' : '#dc2626'); path(g, 'burst', 108); g.fillStyle = gr; g.fill(); g.restore(); }
    g.save(); g.translate(MID, MID); g.rotate(-.1); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    const L = d.txt, lim = burst ? 186 : 214, sz = L.map(t => { g.font = `100px ${HEAD}`; return Math.min(L.length > 1 ? 82 : 96, 100 * lim / g.measureText(t).width); });
    const tot = sz.reduce((a, b) => a + b * .92, 0); let y = -tot / 2;
    L.forEach((t, i) => {
      const s = sz[i], cy = y + s * .48; y += s * .92; g.font = `${s}px ${HEAD}`;
      g.strokeStyle = '#1e1b4b'; g.lineWidth = 15; for (let k = 8; k >= 0; k -= 2) g.strokeText(t, k * .5, cy + k);
      const f = g.createLinearGradient(0, cy - s * .4, 0, cy + s * .4); f.addColorStop(0, d.c[0]); f.addColorStop(1, d.c[1]); g.fillStyle = f; g.fillText(t, 0, cy);
    });
    g.restore();
  }
  function sparkle(g, x, y, r) { g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q = i % 2 ? r * .28 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fill(); }
  const cache = {};
  function master(d) {
    const id = [d.key, d.shape, d.fin, d.e].join('|'); if (cache[id]) return cache[id];
    const art = layer(), g = art.getContext('2d');
    if (d.txt) words(g, d);
    else if (d.shape === 'die') emoji(g, d.e, 196, MID, MID);
    else { g.save(); plate(g, d); g.shadowColor = 'rgba(30,27,58,.45)'; g.shadowBlur = 5; g.shadowOffsetY = 5; emoji(g, d.e, d.shape === 'medal' ? 88 : d.shape === 'heart' || d.shape === 'shield' ? 104 : 124, MID, d.shape === 'heart' ? MID - 12 : MID); g.restore(); }
    const fx = draw => { const f = layer(), h = f.getContext('2d'); draw(h); h.globalCompositeOperation = 'destination-in'; h.drawImage(art, 0, 0); return f; };
    const effects = [];
    if (d.fin === 'holo') effects.push(['overlay', .55, fx(h => { const q = h.createLinearGradient(20, 10, 236, 246); ['#ff5f9e', '#ffd166', '#5dffb0', '#4cc9ff', '#b57bff', '#ff5f9e', '#ffe066', '#5dffb0'].forEach((c, i) => q.addColorStop(i / 7, c)); h.fillStyle = q; h.fillRect(0, 0, SZ, SZ); })]);
    if (d.fin) effects.push(['source-over', .95, fx(h => { const r = rng(d.key); h.fillStyle = '#fff'; for (let i = 0; i < (d.fin === 'holo' ? 16 : 34); i++) sparkle(h, r() * SZ, r() * SZ, 2 + r() * (d.fin === 'holo' ? 11 : 6)); })]);
    effects.push(['source-over', 1, fx(h => { h.save(); h.translate(MID, 0); h.rotate(.42); const q = h.createLinearGradient(-90, 0, 40, 0); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(.35, 'rgba(255,255,255,.34)'); q.addColorStop(.6, 'rgba(255,255,255,.34)'); q.addColorStop(.61, 'rgba(255,255,255,0)'); h.fillStyle = q; h.fillRect(-120, -120, 200, 460); h.restore(); })]);
    // white die-cut edge: the sticker's own outline, stamped in a ring
    const sil = layer(), s = sil.getContext('2d'); s.drawImage(art, 0, 0); s.globalCompositeOperation = 'source-in'; s.fillStyle = '#fff'; s.fillRect(0, 0, SZ, SZ);
    const edge = layer(), e = edge.getContext('2d'); for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; e.drawImage(sil, Math.cos(a) * 9, Math.sin(a) * 9); } e.drawImage(sil, 0, 0);
    const out = layer(), o = out.getContext('2d'), z = .94; o.translate(MID * (1 - z), MID * (1 - z) - 3); o.scale(z, z);
    o.save(); o.shadowColor = 'rgba(15,10,50,.45)'; o.shadowBlur = 7; o.shadowOffsetY = 5; o.drawImage(edge, 0, 0); o.restore(); o.drawImage(art, 0, 0);
    effects.forEach(([op, al, f]) => { o.globalCompositeOperation = op; o.globalAlpha = al; o.drawImage(f, 0, 0); });
    return (cache[id] = out);
  }
  // <canvas data-stk="key"> placeholders get painted after the HTML is on the page
  const ready = document.fonts && document.fonts.load ? document.fonts.load('40px "Titan One"').catch(() => { }) : Promise.resolve();
  const extra = {};   // looks for shop items that are not stickers (avatars, companions, boxes)
  const look = (key, d) => { extra[key] = Object.assign({ key }, d); return key; };
  const html = (key, cls) => `<canvas class="stk ${cls || ''}" data-stk="${FQ.esc(key)}" width="${SZ}" height="${SZ}" aria-hidden="true"></canvas>`;
  function paint(root) {
    const go = () => root.querySelectorAll('canvas[data-stk]:not([data-ok])').forEach(c => { const d = extra[c.dataset.stk] || get(c.dataset.stk); if (!d) return; c.dataset.ok = 1; c.getContext('2d').drawImage(master(d), 0, 0); });
    if (paint.ready) go(); else ready.then(() => { paint.ready = true; go(); });
  }

  /* ---------------- backgrounds (1600 × 1000 SVG scenes) ---------------- */
  const W = 1600, H = 1000;
  const lin = (id, stops, v = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const rad = (id, c, o = 1) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const times = (n, fn) => [...Array(n)].map((_, i) => fn(i)).join('');
  const bg = f => `<rect width="${W}" height="${H}" fill="${f}"/>`;
  const circ = (x, y, r, f, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" opacity="${o}"/>`;
  const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
  const line = (d, c, w, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const cloud = (x, y, s, f = '#fff', o = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${f}" opacity="${o}"><ellipse cx="0" cy="30" rx="120" ry="36"/><circle cx="-50" cy="5" r="44"/><circle cx="12" cy="-20" r="60"/><circle cx="70" cy="8" r="40"/></g>`;
  const hill = (y, a, b, f) => p(`M0 ${y} C 300 ${y - a} 520 ${y + b} 820 ${y - a * .3} S 1350 ${y - a * 1.2} 1600 ${y - b * .4} V1000 H0Z`, f);
  const star5 = (x, y, r, x2 = '') => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; d += `${i ? 'L' : 'M'}${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; } return `<path d="${d}Z" ${x2}/>`; };
  const palm = (x, y, s, trunk, leaf) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0 C 10 -120 -6 -230 40 -330 L 62 -322 C 30 -220 40 -110 22 0Z" fill="${trunk}"/>${[-165, -130, -90, -50, -12, 20].map(a => `<path d="M50 -328 q 90 -60 190 20 q -100 -20 -190 -20Z" fill="${leaf}" transform="rotate(${a + 20} 50 -328)"/>`).join('')}</g>`;
  const SCENES = [
    { id: 'bg-notebook', n: 'Doodle Notebook', e: '📓', p: 0, art() { const r = rng('note'); return bg('#fffdf3') + times(26, i => times(41, j => circ(j * 40, i * 40, 2.6, '#c7d2fe'))) + line('M130 0V1000', '#fda4af', 5) +
      `<g fill="none" stroke="#a5b4fc" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${star5(330, 190, 60)}${star5(1420, 780, 80)}${star5(1180, 130, 38)}<path d="M240 820 q 60 -70 120 0 t 120 0 t 120 0"/><path d="M1350 250 c 60 -90 180 -10 90 70 l -90 80 l -90 -80 c -90 -80 30 -160 90 -70"/><path d="M700 900 l 120 -60 l -20 80 M820 840 q -170 -40 -260 40"/><circle cx="800" cy="150" r="46"/><path d="M780 140 v10 M820 140 v10 M775 168 q 25 22 50 0"/></g>` +
      `<g opacity=".5">${times(18, () => circ(180 + r() * 1380, r() * 1000, 5 + r() * 9, ['#fde68a', '#fbcfe8', '#bbf7d0', '#bae6fd'][r() * 4 | 0]))}</g>`; } },
    { id: 'bg-hills', n: 'Sunny Hills', e: '🌤️', p: 0, art() { const r = rng('hills'); return `<defs>${lin('a', [[0, '#38bdf8'], [.7, '#bae6fd'], [1, '#fef9c3']])}${rad('s', '#fde047')}</defs>` + bg('url(#a)') + circ(1280, 210, 260, 'url(#s)') + `<g transform="translate(1280 210)">${times(12, i => `<path d="M-14 -130 L0 -185 L14 -130Z" fill="#fde047" transform="rotate(${i * 30})"/>`)}</g>` + circ(1280, 210, 105, '#facc15') + circ(1250, 180, 60, '#fef08a', .6) +
      cloud(300, 200, 1.4) + cloud(760, 130, .9, '#fff', .85) + cloud(1000, 320, .7, '#fff', .7) + hill(640, 130, 60, '#86efac') + hill(740, 80, 90, '#4ade80') + line('M760 1000 C 700 900 980 860 860 770 S 900 700 880 690', '#fde68a', 46) + hill(880, 60, 50, '#22c55e') +
      times(46, () => { const x = r() * 1600, y = 880 + r() * 110, c = ['#f472b6', '#fff', '#fde047', '#c084fc'][r() * 4 | 0]; return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})">${times(5, k => `<circle cx="${(Math.cos(k * 1.257) * 9).toFixed(1)}" cy="${(Math.sin(k * 1.257) * 9).toFixed(1)}" r="7" fill="${c}"/>`)}<circle r="6" fill="#f59e0b"/></g>`; }); } },
    { id: 'rm-wall-stripes', n: 'Sunset Beach', e: '🏖️', p: 300, stars: 2, art() { const r = rng('beach'); return `<defs>${lin('a', [[0, '#7c3aed'], [.35, '#ec4899'], [.6, '#fb923c'], [.75, '#fde68a']])}${lin('w', [[0, '#fb923c'], [.4, '#0ea5e9'], [1, '#0369a1']])}${rad('s', '#fff7ae')}</defs>` + bg('url(#a)') + circ(800, 520, 360, 'url(#s)', .9) + circ(800, 520, 150, '#fff3b0') + cloud(280, 240, 1.2, '#fbcfe8', .7) + cloud(1300, 180, 1.5, '#fbcfe8', .6) +
      `<rect y="560" width="1600" height="260" fill="url(#w)"/>` + times(26, i => `<rect x="${(800 - 150 + r() * 300 - 40).toFixed(0)}" y="${575 + i * 8}" width="${(30 + r() * 90).toFixed(0)}" height="5" rx="2" fill="#fff7ae" opacity=".7"/>`) + line('M0 800 q 100 -34 200 0 t 200 0 t 200 0 t 200 0 t 200 0 t 200 0 t 200 0 t 200 0', '#fff', 16, 'opacity=".9"') + p('M0 810 q 100 -30 200 0 t 200 0 t 200 0 t 200 0 t 200 0 t 200 0 t 200 0 t 200 0 V1000 H0Z', '#fcd9a0') + times(60, () => circ(r() * 1600, 840 + r() * 150, 3, '#d9a05b')) +
      palm(150, 930, 1.5, '#7c2d12', '#166534') + palm(1480, 900, 1.2, '#7c2d12', '#15803d') + `<g transform="translate(1130 900) rotate(12)"><rect x="-5" y="-170" width="10" height="190" fill="#fff"/>${times(6, i => `<path d="M0 -190 L${-150 + i * 50} -120 A 160 120 0 0 1 ${-100 + i * 50} -120Z" fill="${i % 2 ? '#fff' : '#ef4444'}"/>`)}</g>` + star5(420, 930, 34, 'fill="#fb7185"'); } },
    { id: 'rm-wall-brick', n: 'Graffiti Wall', e: '🧱', p: 500, stars: 3, art() { const r = rng('brick'); return bg('#7c2d12') + times(18, i => times(15, j => `<rect x="${j * 120 - (i % 2 ? 60 : 0)}" y="${i * 50}" width="112" height="42" rx="4" fill="${['#b4532a', '#a8481f', '#c2612f', '#9f4420'][r() * 4 | 0]}"/>`)) +
      [['#22d3ee', 360, 300, 210], ['#f472b6', 820, 420, 240], ['#a3e635', 1260, 260, 200]].map(([c, x, y, s], k) => `<g opacity=".88"><path d="M${x - s} ${y} C ${x - s} ${y - s} ${x - s * .2} ${y - s * .9} ${x} ${y - s * .6} S ${x + s * 1.1} ${y - s * .8} ${x + s} ${y + 10} S ${x + s * .3} ${y + s * .9} ${x} ${y + s * .6} S ${x - s} ${y + s * .8} ${x - s} ${y}Z" fill="${c}"/>${times(6, i => `<rect x="${(x - s * .7 + i * s * .27).toFixed(0)}" y="${y + s * .3}" width="13" height="${(80 + r() * 170).toFixed(0)}" rx="6" fill="${c}"/>`)}${times(22, () => circ(x + (r() - .5) * s * 2.7, y + (r() - .5) * s * 2.3, 3 + r() * 9, c))}</g>`).join('') +
      line('M300 330 L270 220 L330 270 L365 195 L400 270 L460 220 L430 330Z', '#fff', 14) + star5(820, 400, 115, 'fill="none" stroke="#fff" stroke-width="16" stroke-linejoin="round"') + line('M1290 150 L1200 280 H1275 L1230 390 L1350 240 H1270 Z', '#1e1b4b', 14) + `<rect y="890" width="1600" height="110" fill="#57534e"/><rect y="890" width="1600" height="14" fill="#a8a29e"/>` + times(9, i => `<rect x="${i * 190}" y="904" width="4" height="96" fill="#44403c"/>`); } },
    { id: 'bg-candy', n: 'Candy Kingdom', e: '🍭', p: 700, stars: 4, art() { const r = rng('candy'), lol = (x, y, s, a, b) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="0" width="16" height="280" rx="8" fill="#fff"/><circle r="100" fill="${a}"/>${times(6, i => `<path d="M0 0 Q 60 -30 ${(Math.cos(i * 1.047) * 100).toFixed(0)} ${(Math.sin(i * 1.047) * 100).toFixed(0)} A 100 100 0 0 1 ${(Math.cos(i * 1.047 + .52) * 100).toFixed(0)} ${(Math.sin(i * 1.047 + .52) * 100).toFixed(0)} Q 50 10 0 0Z" fill="${b}"/>`)}<circle r="100" fill="none" stroke="#fff" stroke-width="8" opacity=".6"/></g>`;
      return `<defs>${lin('a', [[0, '#f9a8d4'], [.6, '#fde2f3'], [1, '#fff1c9']])}</defs>` + bg('url(#a)') + cloud(260, 190, 1.4, '#fff') + cloud(900, 130, 1.1, '#e0f2fe') + cloud(1380, 240, 1.3, '#fff') + hill(640, 110, 70, '#c4b5fd') + hill(740, 80, 80, '#f9a8d4') + p('M680 1000 C 600 880 980 850 840 730 L 900 728 C 1060 850 860 880 1020 1000Z', '#8b4a2b') + line('M760 985 C 700 890 1000 860 880 760', '#b46a40', 10) + hill(890, 60, 40, '#a7f3d0') +
        lol(210, 600, 1.25, '#f43f5e', '#fff') + lol(430, 730, .8, '#22d3ee', '#fef08a') + lol(1370, 570, 1.3, '#a855f7', '#fbcfe8') + lol(1180, 740, .75, '#fb923c', '#fff') + [['#f87171', 600], ['#facc15', 690], ['#4ade80', 1060], ['#60a5fa', 1500]].map(([c, x]) => `<path d="M${x - 55} 950 q 0 -110 55 -110 t 55 110Z" fill="${c}"/><ellipse cx="${x - 18}" cy="885" rx="10" ry="18" fill="#fff" opacity=".6"/>`).join('') + times(60, () => `<rect x="${(r() * 1600).toFixed(0)}" y="${(900 + r() * 90).toFixed(0)}" width="20" height="7" rx="3" fill="${['#f43f5e', '#3b82f6', '#facc15', '#a855f7'][r() * 4 | 0]}" transform="rotate(${(r() * 90 - 45).toFixed(0)} 0 0)" transform-origin="center" style="transform-box:fill-box"/>`); } },
    { id: 'bg-reef', n: 'Coral Reef', e: '🐠', p: 800, stars: 6, art() { const r = rng('reef'), weed = (x, h, c) => line(`M${x} 1000 C ${x - 50} ${1000 - h * .3} ${x + 50} ${1000 - h * .6} ${x} ${1000 - h}`, c, 24), coral = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="26" stroke-linecap="round"><path d="M0 0V-110M0 -40Q-70 -60 -70 -140M0 -70Q60 -80 70 -170M-70 -100Q-110 -110 -112 -160M70 -130Q105 -140 108 -190M0 -110Q-10 -150 -24 -190"/></g>`;
      return `<defs>${lin('a', [[0, '#67e8f9'], [.35, '#0ea5e9'], [1, '#1e3a8a']])}</defs>` + bg('url(#a)') + times(6, i => `<path d="M${120 + i * 270} 0 L${40 + i * 300} 900 L${240 + i * 300} 900 L${210 + i * 270} 0Z" fill="#fff" opacity=".09"/>`) + p('M0 760 C 200 640 330 800 520 720 S 900 800 1080 700 S 1450 640 1600 740 V1000 H0Z', '#1e40af', 'opacity=".6"') + p('M0 900 C 300 840 600 930 900 890 S 1400 850 1600 900 V1000 H0Z', '#fcd9a0') + [[70, 360, '#16a34a'], [130, 470, '#22c55e'], [190, 300, '#15803d'], [1420, 420, '#22c55e'], [1490, 520, '#16a34a'], [1550, 340, '#15803d']].map(a => weed(...a)).join('') +
        coral(390, 930, 1.4, '#fb7185') + coral(640, 950, .9, '#f59e0b') + coral(1180, 930, 1.5, '#c084fc') + coral(970, 960, .8, '#f472b6') + times(40, () => { const x = r() * 1600, y = r() * 820, q = 6 + r() * 24; return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${q.toFixed(0)}" fill="#fff" opacity=".16"/><circle cx="${(x - q * .3).toFixed(0)}" cy="${(y - q * .3).toFixed(0)}" r="${(q * .25).toFixed(0)}" fill="#fff" opacity=".8"/>`; }) + [[480, 330, 1, '#facc15'], [600, 400, .7, '#facc15'], [1080, 260, 1.2, '#fb923c'], [820, 560, .8, '#f472b6']].map(([x, y, s, c]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50 0 Q 0 -46 56 0 Q 0 46 -50 0Z M-40 0 L-86 -30 V30Z" fill="${c}"/><path d="M6 -26 Q 20 0 6 26" stroke="#fff" stroke-width="9" fill="none"/><circle cx="32" cy="-5" r="6" fill="#1e1b4b"/></g>`).join('') + star5(820, 950, 36, 'fill="#ef4444"'); } },
    { id: 'rm-wall-stars', n: 'Deep Space', e: '🌌', p: 700, stars: 8, art() { const r = rng('space'); return `<defs>${lin('a', [[0, '#0b1026'], [.5, '#2e1065'], [1, '#500724']])}${rad('n1', '#a855f7', .75)}${rad('n2', '#06b6d4', .6)}${rad('n3', '#f472b6', .6)}${lin('pl', [[0, '#fdba74'], [1, '#c2410c']])}${lin('mo', [[0, '#67e8f9'], [1, '#1d4ed8']])}</defs>` + bg('url(#a)') + circ(420, 340, 460, 'url(#n1)') + circ(1150, 640, 480, 'url(#n2)') + circ(880, 250, 340, 'url(#n3)') +
      times(220, () => circ((r() * 1600).toFixed(0), (r() * 1000).toFixed(0), (1 + r() * 2.8).toFixed(1), ['#fff', '#fff', '#fef08a', '#bae6fd'][r() * 4 | 0], (.4 + r() * .6).toFixed(2))) + times(12, () => { const x = r() * 1600, y = r() * 900, q = 10 + r() * 16; return p(`M${x} ${y - q} Q${x} ${y} ${x + q} ${y} Q${x} ${y} ${x} ${y + q} Q${x} ${y} ${x - q} ${y} Q${x} ${y} ${x} ${y - q}Z`, '#fff'); }) +
      `<g transform="translate(1260 290) rotate(-18)"><path d="M-240 0 A 240 62 0 0 1 240 0" fill="none" stroke="#fde68a" stroke-width="26"/><circle r="140" fill="url(#pl)"/><path d="M-132 -40 Q 0 -10 132 -40 M-139 10 Q 0 44 139 10" stroke="#fed7aa" stroke-width="16" fill="none" opacity=".6"/><path d="M-240 0 A 240 62 0 0 0 240 0" fill="none" stroke="#fcd34d" stroke-width="26"/></g>` + circ(240, 760, 120, 'url(#mo)') + circ(200, 720, 24, '#1e40af', .5) + circ(280, 790, 34, '#1e40af', .5) + circ(250, 690, 14, '#1e40af', .5) + `<g transform="translate(640 560) rotate(-28)"><path d="M0 0 L-330 -22 L-330 22Z" fill="#fef9c3" opacity=".5"/><circle r="24" fill="#fff"/></g>` + p('M0 1000 C 300 900 560 960 820 930 S 1300 900 1600 960 V1000Z', '#1e1b4b') + circ(560, 968, 40, '#312e81') + circ(1180, 958, 30, '#312e81'); } },
    { id: 'bg-dino', n: 'Dino Valley', e: '🌋', p: 900, stars: 10, art() { const r = rng('dino'), fern = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${[-70, -40, -12, 14, 42, 70].map(a => `<path d="M0 0 q 22 -100 0 -210 q -30 100 0 210Z" fill="${c}" transform="rotate(${a})"/>`).join('')}</g>`;
      return `<defs>${lin('a', [[0, '#7f1d1d'], [.4, '#ea580c'], [.75, '#fde68a']])}${lin('v', [[0, '#57534e'], [1, '#292524']])}${rad('g', '#fde047', .9)}</defs>` + bg('url(#a)') + [[900, 120, 1.7], [760, 60, 1.3], [1040, 40, 1.4]].map(([x, y, s]) => cloud(x, y, s, '#44403c', .75)).join('') + circ(900, 270, 260, 'url(#g)') + p('M480 800 L790 270 Q 900 320 1010 270 L1340 800Z', 'url(#v)') + p('M790 270 Q 900 320 1010 270 L 985 330 Q 960 480 930 360 Q 910 620 880 380 Q 850 520 825 340Z', '#f97316') + p('M830 290 Q 900 316 970 290 Q 930 420 900 340 Q 870 430 830 290Z', '#fde047') + times(16, () => circ((760 + r() * 290).toFixed(0), (60 + r() * 200).toFixed(0), (5 + r() * 12).toFixed(0), '#fb923c')) +
        p('M0 720 L170 520 L330 700 L470 560 L640 760 V1000 H0Z', '#9a3412', 'opacity=".75"') + p('M1080 780 L1260 560 L1400 690 L1520 570 L1600 660 V1000 H1080Z', '#9a3412', 'opacity=".75"') + hill(800, 60, 50, '#3f6212') + p('M560 1000 C 660 900 900 920 860 840 L 960 840 C 1000 920 840 920 900 1000Z', '#38bdf8') + hill(920, 40, 30, '#4d7c0f') + palm(130, 960, 1.7, '#451a03', '#365314') + palm(1500, 950, 1.5, '#451a03', '#3f6212') + fern(400, 1000, 1, '#65a30d') + fern(1180, 1000, 1.1, '#84cc16') + fern(760, 1010, .7, '#4d7c0f') +
        `<g transform="translate(1150 840)"><ellipse cx="0" cy="18" rx="80" ry="16" fill="#365314"/><ellipse cx="-34" cy="-14" rx="28" ry="37" fill="#fef3c7"/><ellipse cx="30" cy="-12" rx="28" ry="36" fill="#bae6fd"/><circle cx="-40" cy="-24" r="6" fill="#d97706"/><circle cx="-26" cy="-4" r="5" fill="#d97706"/><circle cx="36" cy="-20" r="6" fill="#0284c7"/></g>`; } },
    { id: 'bg-neon', n: 'Neon City', e: '🌃', p: 1000, stars: 12, art() { const r = rng('neon'), tower = (x, w, h, c, n) => `<g><rect x="${x}" y="${690 - h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x}" y="${690 - h}" width="${w}" height="7" fill="${n}"/>${times(Math.floor(h / 34) - 1, i => times(Math.floor(w / 28) - 1, j => r() > .42 ? `<rect x="${x + 16 + j * 28}" y="${690 - h + 24 + i * 34}" width="13" height="18" fill="${r() > .5 ? '#fde047' : n}" opacity="${(.5 + r() * .5).toFixed(2)}"/>` : ''))}</g>`;
      return `<defs>${lin('a', [[0, '#12052e'], [.5, '#5b0f8b'], [.72, '#ff2e93']])}${lin('s', [[0, '#fde047'], [1, '#ff2e93']])}${lin('f', [[0, '#2a0845'], [1, '#0b0220']])}<clipPath id="k">${times(9, i => `<rect x="480" y="${190 + i * 56}" width="640" height="${48 - i * 3.6}"/>`)}</clipPath></defs>` + bg('url(#a)') + times(110, () => circ((r() * 1600).toFixed(0), (r() * 420).toFixed(0), (1 + r() * 2.2).toFixed(1), '#fff', (.4 + r() * .6).toFixed(2))) + `<circle cx="800" cy="440" r="250" fill="url(#s)" clip-path="url(#k)"/>` + [[0, 130, 330, '#1e0b45', '#22d3ee'], [110, 110, 470, '#2a1060', '#f472b6'], [235, 150, 280, '#1e0b45', '#a3e635'], [370, 100, 400, '#2a1060', '#22d3ee'], [480, 120, 220, '#1e0b45', '#f472b6'], [990, 120, 240, '#1e0b45', '#22d3ee'], [1100, 130, 430, '#2a1060', '#f472b6'], [1240, 110, 300, '#1e0b45', '#a3e635'], [1345, 140, 500, '#2a1060', '#22d3ee'], [1480, 130, 350, '#1e0b45', '#f472b6']].map(a => tower(...a)).join('') +
        `<rect y="690" width="1600" height="310" fill="url(#f)"/><g stroke="#f0abfc" stroke-width="4" opacity=".8">${times(21, i => `<path d="M${(800 + (i - 10) * 60)} 690 L${800 + (i - 10) * 330} 1000"/>`)}${[0, 18, 46, 88, 148, 226].map(y => `<path d="M0 ${692 + y}H1600"/>`).join('')}</g>`; } },
    { id: 'rm-wall-forest', n: 'Hidden Jungle', e: '🌴', p: 900, stars: 15, art() { const r = rng('jungle'), leaf = (x, y, s, a, c) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0 C 90 -60 130 -210 0 -360 C -130 -210 -90 -60 0 0Z" fill="${c}"/><path d="M0 0V-330M0 -90L55 -150M0 -90L-55 -150M0 -170L60 -230M0 -170L-60 -230M0 -250L36 -292M0 -250L-36 -292" stroke="#fff" stroke-width="5" opacity=".25" fill="none"/></g>`;
      return `<defs>${lin('a', [[0, '#d9f99d'], [.4, '#4ade80'], [1, '#14532d']])}${lin('f', [[0, '#fff'], [1, '#7dd3fc']])}</defs>` + bg('url(#a)') + p('M0 200 C 260 140 420 260 620 210 L640 1000 H0Z', '#15803d', 'opacity=".7"') + p('M1600 180 C 1340 150 1180 270 980 220 L960 1000 H1600Z', '#166534', 'opacity=".7"') + `<rect x="620" y="210" width="360" height="560" fill="url(#f)"/>` + times(16, i => `<rect x="${630 + i * 22}" y="${(230 + r() * 120).toFixed(0)}" width="6" height="${(150 + r() * 260).toFixed(0)}" rx="3" fill="#fff" opacity=".7"/>`) + p('M480 780 C 640 720 960 720 1130 780 C 1200 900 420 900 480 780Z', '#38bdf8') + [[640, 770, 70], [730, 785, 60], [830, 782, 72], [930, 772, 66]].map(([x, y, q]) => circ(x, y, q, '#fff', .75)).join('') + times(5, i => `<path d="M${300 + i * 260} 0 L${120 + i * 260} 1000 H${260 + i * 260} L${390 + i * 260} 0Z" fill="#fef9c3" opacity=".12"/>`) +
        p('M0 860 C 300 800 420 900 700 900 S 1260 830 1600 870 V1000 H0Z', '#14532d') + [[-10, 1010, 1.4, 38, '#15803d'], [110, 1020, 1.2, 8, '#22c55e'], [270, 1030, .95, 24, '#166534'], [1610, 1010, 1.4, -38, '#15803d'], [1490, 1020, 1.2, -8, '#22c55e'], [1330, 1030, .95, -24, '#166534'], [-20, -20, 1.2, 130, '#16a34a'], [170, -30, 1, 165, '#15803d'], [1620, -20, 1.2, -130, '#16a34a'], [1430, -30, 1, -165, '#15803d']].map(a => leaf(...a)).join('') + line('M420 0 q 60 180 -10 300', '#166534', 12) + line('M1130 0 q -70 160 10 260', '#166534', 12) +
        [[540, 880, '#f472b6'], [1060, 870, '#facc15'], [460, 920, '#fb7185']].map(([x, y, c]) => `<g transform="translate(${x} ${y})">${times(5, k => `<ellipse cx="0" cy="-20" rx="13" ry="22" fill="${c}" transform="rotate(${k * 72})"/>`)}<circle r="10" fill="#fff7ae"/></g>`).join(''); } },
    { id: 'bg-castle', n: 'Cloud Castle', e: '🏰', p: 1500, stars: 20, art() { const r = rng('castle'), tw = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f5f3ff"/><rect x="${x + w * .68}" y="${y}" width="${w * .32}" height="${h}" fill="#c4b5fd" opacity=".6"/><path d="M${x - 16} ${y} L${x + w / 2} ${y - w * 1.35} L${x + w + 16} ${y}Z" fill="${c}"/><path d="M${x + w / 2} ${y - w * 1.35}v-54l46 17l-46 17" fill="#fde047" stroke="#fde047" stroke-width="5"/><path d="M${x + w / 2 - 15} ${y + 80} v-28 a15 15 0 0 1 30 0 v28Z" fill="#6d28d9"/>`;
      return `<defs>${lin('a', [[0, '#818cf8'], [.5, '#f0abfc'], [1, '#fde2e4']])}</defs>` + bg('url(#a)') + times(70, () => circ((r() * 1600).toFixed(0), (r() * 480).toFixed(0), (1.5 + r() * 3).toFixed(1), '#fff', (.4 + r() * .6).toFixed(2))) + ['#f87171', '#fb923c', '#fde047', '#4ade80', '#38bdf8', '#a78bfa'].map((c, i) => `<path d="M${60 + i * 34} 900 A ${740 - i * 34} ${680 - i * 34} 0 0 1 ${1540 - i * 34} 900" fill="none" stroke="${c}" stroke-width="34" opacity=".75"/>`).join('') +
        tw(560, 480, 96, 330, '#ec4899') + tw(944, 480, 96, 330, '#ec4899') + `<rect x="640" y="560" width="320" height="260" fill="#ede9fe"/>${times(6, i => `<rect x="${640 + i * 56}" y="530" width="36" height="36" fill="#ede9fe"/>`)}` + tw(735, 370, 130, 300, '#7c3aed') + p('M745 820 v-100 a55 55 0 0 1 110 0 v100Z', '#5b21b6') + `<rect y="930" width="1600" height="70" fill="#fff"/>` + [[600, 850, 1.5], [800, 890, 1.9], [1010, 850, 1.5], [180, 900, 2], [1430, 900, 2], [420, 960, 1.7], [1200, 960, 1.7], [800, 990, 2]].map(([x, y, s]) => cloud(x, y, s)).join('') + cloud(230, 260, 1, '#fff', .8) + cloud(1370, 330, 1.1, '#fff', .8); } }
  ];
  const urls = {};
  const scene = id => SCENES.find(s => s.id === id) || SCENES[0];
  function url(id) { const s = scene(id); return urls[s.id] || (urls[s.id] = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice">${s.art()}</svg>`).replace(/'/g, '%27')}")`); }

  return { SETS, SCENES, free, get, html, paint, look, url, scene, tierOf };
})();
