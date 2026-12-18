/* Forward Quest — FX: the effects layer for battles, games, and celebrations.
   One small canvas on top of a screen draws sparks, rings, beams, lightning, smoke, and flying shots.
   It only runs while something is moving, caps the number of pieces for slower Chromebooks,
   and does nothing at all when Reduce motion is on.
   FQ.FX.on(host) gives a layer. Every x and y is a screen position (like getBoundingClientRect). */
window.FQ = window.FQ || {};

FQ.still = () => !!(FQ.settings && FQ.settings.motion);

FQ.FX = (() => {
  const MAX = 240, rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
  const none = { spark() {}, ring() {}, beam() {}, bolt() {}, slash() {}, smoke() {}, rain() {}, shot: (a, b, c, d, o) => { if (o && o.hit) o.hit(); return Promise.resolve(); }, center: () => [0, 0] };
  function star(g, r) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, q = i % 2 ? r * .45 : r; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath(); g.fill(); }
  function shape(g, p) {
    const s = p.s * (p.shrink ? Math.max(.05, p.t / p.life) : 1);
    g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.globalAlpha = Math.min(1, p.t / p.life * 1.8) * (p.a || 1);
    if (p.shape === 'star') star(g, s * 1.5);
    else if (p.shape === 'bar') g.fillRect(-s, -s * .35, s * 2, s * .7);
    else if (p.shape === 'coin') { g.beginPath(); g.ellipse(0, 0, s * Math.abs(Math.cos(p.r * 2)) + 1, s, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(0, 0, (s * Math.abs(Math.cos(p.r * 2)) + 1) * .55, s * .6, 0, 0, 7); g.fill(); }
    else if (p.shape === 'emoji') { g.fillStyle = '#000'; g.font = s * 2 + 'px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(p.e, 0, 0); }
    else { g.beginPath(); g.arc(0, 0, s, 0, 7); g.fill(); }
    g.restore();
  }

  function on(host) {
    if (FQ.still()) return none;
    if (host._fx && host._fx.cv.isConnected) return host._fx;
    const cv = document.createElement('canvas'); cv.className = 'fx-layer'; cv.setAttribute('aria-hidden', 'true'); host.appendChild(cv);
    const g = cv.getContext('2d'); let list = [], raf = 0, last = 0, box = null;
    const size = () => { box = cv.getBoundingClientRect(); if (cv.width !== Math.round(box.width) || cv.height !== Math.round(box.height)) { cv.width = Math.round(box.width); cv.height = Math.round(box.height); } };
    const add = o => { if (o.must || list.length < MAX) list.push(o); if (!raf) { size(); last = performance.now(); raf = requestAnimationFrame(frame); } };
    const at = (x, y) => { if (!raf || !box) size(); else box = cv.getBoundingClientRect(); return [x - box.left, y - box.top]; };
    function frame(now) {
      if (!cv.isConnected) { raf = 0; list.forEach(p => p.stop && p.stop()); list = []; return; }
      const dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = Math.max(last, now);   // a frame can be stamped slightly before the effect began
      g.clearRect(0, 0, cv.width, cv.height);
      const keep = [];   // shots add their own trail while this runs; those new pieces are drawn in the same pass
      for (const p of list) {
        if (p.wait > 0) { p.wait -= dt; keep.push(p); continue; }
        p.t -= dt; if (p.t <= 0) { if (p.done) p.done(); continue; }
        p.step ? p.step(dt, 1 - p.t / p.life) : (p.x += p.vx * dt, p.y += p.vy * dt, p.vy += p.g * dt, p.vx *= 1 - p.drag * dt, p.vy *= 1 - p.drag * dt, p.r += p.vr * dt);
        p.draw ? p.draw(1 - p.t / p.life) : shape(g, p); keep.push(p);
      }
      list = keep;
      g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
      raf = list.length ? requestAnimationFrame(frame) : 0;
    }
    const api = {
      cv,
      center(el) { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; },
      /* a burst of sparks. o: n, colors, speed, life, g (gravity), size, shape (dot, star, bar, coin, emoji), e (emoji list), dir + spread (radians) */
      spark(x, y, o = {}) {
        const [X, Y] = at(x, y), n = o.n || 14;
        for (let i = 0; i < n; i++) {
          const a = o.dir == null ? rnd(0, 6.283) : o.dir + rnd(-.5, .5) * (o.spread || .6), v = (o.speed || 240) * rnd(.35, 1.1), life = (o.life || .7) * rnd(.6, 1.1);
          add({ x: X + rnd(-1, 1) * (o.area || 2), y: Y + rnd(-1, 1) * (o.area || 2), vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.up || 0), g: o.g == null ? 420 : o.g, drag: o.drag == null ? 1.2 : o.drag, r: rnd(0, 6), vr: rnd(-8, 8), s: (o.size || 5) * rnd(.6, 1.3), c: pick(o.colors || ['#fff', '#fde047']), shape: o.shape, e: o.e && pick(o.e), shrink: o.shape !== 'emoji', t: life, life, wait: o.wait || 0, a: o.a });
        }
      },
      ring(x, y, o = {}) {
        const [X, Y] = at(x, y), life = o.life || .5;
        add({ t: life, life, wait: o.wait || 0, step() {}, draw(k) { const e = 1 - Math.pow(1 - k, 3); g.globalAlpha = 1 - k; g.strokeStyle = o.color || '#fff'; g.lineWidth = (o.w || 12) * (1 - k) + 1; g.beginPath(); g.ellipse(X, Y, (o.r || 120) * e, (o.r || 120) * e * (o.flat || 1), 0, 0, 7); g.stroke(); g.globalAlpha = 1; } });
      },
      smoke(x, y, o = {}) {
        const [X, Y] = at(x, y);
        for (let i = 0; i < (o.n || 8); i++) { const life = rnd(.5, 1.1); add({ x: X + rnd(-30, 30), y: Y + rnd(-10, 10), vx: rnd(-50, 50), vy: rnd(-70, -10), g: 0, drag: 1, r: 0, vr: 0, s: rnd(8, 22), c: o.color || '#cbd5e1', a: .4, t: life, life, wait: o.wait || 0 }); }
      },
      /* a steady beam, like a laser */
      beam(x1, y1, x2, y2, o = {}) {
        const [A, B] = at(x1, y1), [C, D] = at(x2, y2), life = o.life || .5, w = o.w || 22;
        add({ must: true, t: life, life, step() {}, draw(k) {
          const f = Math.min(1, k * 6), q = k > .7 ? (1 - k) / .3 : 1, ex = A + (C - A) * f, ey = B + (D - B) * f; g.lineCap = 'round';
          [[o.color || '#f97316', w, .45], [o.color2 || '#fde047', w * .55, .9], ['#fff', w * .22, 1]].forEach(([c, z, a]) => { g.globalAlpha = a * q; g.strokeStyle = c; g.lineWidth = z * q * rnd(.85, 1.15) + .5; g.beginPath(); g.moveTo(A, B); g.lineTo(ex, ey); g.stroke(); }); g.globalAlpha = 1;
        } });
      },
      /* jagged lightning */
      bolt(x1, y1, x2, y2, o = {}) {
        const [A, B] = at(x1, y1), [C, D] = at(x2, y2), life = o.life || .32, n = 9; let pts = null, tick = 0;
        const make = () => [...Array(n + 1)].map((_, i) => { const k = i / n, j = i && i < n ? (o.jag || 26) : 0; return [A + (C - A) * k + rnd(-j, j), B + (D - B) * k + rnd(-j, j)]; });
        add({ must: true, t: life, life, wait: o.wait || 0, step(dt) { tick -= dt; if (tick <= 0) { pts = make(); tick = .05; } }, draw(k) {
          g.lineJoin = 'round'; [[o.color || '#facc15', o.w || 12, .4], [o.color || '#facc15', (o.w || 12) * .5, .9], ['#fff', (o.w || 12) * .2 + 1, 1]].forEach(([c, z, a]) => { g.globalAlpha = a * (1 - k * k); g.strokeStyle = c; g.lineWidth = z; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); }); g.globalAlpha = 1;
        } });
      },
      /* a curved cut mark across a target */
      slash(x, y, o = {}) {
        const [X, Y] = at(x, y), life = o.life || .3, R = o.r || 90, A = o.angle == null ? -.7 : o.angle;
        add({ must: true, t: life, life, wait: o.wait || 0, step() {}, draw(k) {
          const e = Math.min(1, k * 2.4), q = k > .5 ? 1 - (k - .5) * 2 : 1; g.save(); g.translate(X, Y); g.rotate(A); g.globalAlpha = q;
          [[o.color || '#fde047', R * .34], ['#fff', R * .16]].forEach(([c, w]) => { g.fillStyle = c; g.beginPath(); g.moveTo(-R, 0); g.quadraticCurveTo(-R + R * e, -w * 1.5, -R + 2 * R * e, 0); g.quadraticCurveTo(-R + R * e, -w * .2, -R, 0); g.fill(); }); g.restore(); g.globalAlpha = 1;
        } });
      },
      /* a shot that flies from one point to another and leaves a trail. o.draw(g, size, k) paints it. Resolves when it lands. */
      shot(x1, y1, x2, y2, o = {}) {
        const [A, B] = at(x1, y1), [C, D] = at(x2, y2), life = (o.ms || 360) / 1000, arc = o.arc == null ? 60 : o.arc; let px = A, py = B;
        return new Promise(res => {
          let sent = false; const end = () => { if (sent) return; sent = true; if (o.hit) o.hit(); res(); };
          setTimeout(end, (o.ms || 360) + (o.wait || 0) * 1000 + 250);   // never leave the game waiting
          add({ must: true, t: life, life, wait: o.wait || 0, stop: end, done: end, step() {}, draw(k) {
            const e = k * k * .35 + k * .65, x = A + (C - A) * e, y = B + (D - B) * e - Math.sin(e * Math.PI) * arc;
            for (let i = 0; i < (o.trail == null ? 2 : o.trail); i++) add({ x: x + rnd(-6, 6), y: y + rnd(-6, 6), vx: rnd(-30, 30), vy: rnd(-30, 30), g: 0, drag: 2, r: 0, vr: 0, s: rnd(3, 8) * (o.tsize || 1), c: pick(o.colors || ['#fde047', '#f97316']), shrink: true, t: .35, life: .35 });
            g.save(); g.translate(x, y); g.rotate(o.spin ? k * o.spin : Math.atan2(y - py, x - px)); o.draw ? o.draw(g, k) : shape(g, { x: 0, y: 0, r: 0, c: '#fff', s: 10, t: 1, life: 1 }); g.restore(); px = x; py = y;
          } });
        });
      },
      /* things falling from the top: coins, stars, or emoji */
      rain(o = {}) {
        if (!raf) size(); for (let i = 0; i < (o.n || 40); i++) { const life = rnd(1.4, 2.4); add({ x: rnd(0, box.width), y: rnd(-60, -10), vx: rnd(-30, 30), vy: rnd(60, 200), g: 320, drag: .1, r: rnd(0, 6), vr: rnd(-5, 5), s: rnd(5, 9) * (o.size || 1), c: pick(o.colors || ['#fde047', '#f59e0b', '#fff7cc']), shape: o.shape || 'coin', e: o.e && pick(o.e), t: life, life, wait: Math.random() * (o.over || .9) }); }
      }
    };
    host._fx = api; return api;
  }

  /* ---------- things a shot can look like ---------- */
  const draw = {
    ink(g) { g.fillStyle = '#312e81'; g.beginPath(); g.moveTo(26, 0); g.quadraticCurveTo(4, -20, -30, -4); g.quadraticCurveTo(0, 0, -30, 4); g.quadraticCurveTo(4, 20, 26, 0); g.fill(); g.fillStyle = '#c4b5fd'; g.beginPath(); g.moveTo(20, -1); g.quadraticCurveTo(4, -12, -14, -4); g.quadraticCurveTo(4, -5, 20, -1); g.fill(); },
    pencil(g, big) { const s = big || 1; g.scale(s, s); g.fillStyle = '#fbbf24'; g.fillRect(-34, -8, 50, 16); g.fillStyle = '#f59e0b'; g.fillRect(-34, 2, 50, 6); g.fillStyle = '#f472b6'; g.fillRect(-46, -8, 8, 16); g.fillStyle = '#cbd5e1'; g.fillRect(-39, -8, 6, 16); g.fillStyle = '#fde7c3'; g.beginPath(); g.moveTo(16, -8); g.lineTo(34, 0); g.lineTo(16, 8); g.fill(); g.fillStyle = '#1e1b4b'; g.beginPath(); g.moveTo(27, -3.2); g.lineTo(36, 0); g.lineTo(27, 3.2); g.fill(); },
    orb(c1, c2, r) { return g => { const q = g.createRadialGradient(-r * .3, -r * .3, 1, 0, 0, r); q.addColorStop(0, '#fff'); q.addColorStop(.4, c2); q.addColorStop(1, c1); g.fillStyle = q; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); }; }
  };
  return { on, draw };
})();
