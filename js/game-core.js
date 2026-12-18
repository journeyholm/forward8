/* Forward Quest — GameKit: shared pieces for the three bonus games.
   - deck(L): session game bank + that session's Grammar Gym skills + trap spotting + the student's MISSED questions (×2 "Comeback")
   - loadout(L): power-ups earned in the lesson (Power Cards, Shields, Trap Busters, Hot Start, Gold Round)
   - stars, personal bests, rival tier, countdown, particles */
window.FQ = window.FQ || {};

FQ.GameKit = (() => {
  const strip = h => String(h || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

  /* ---------- questions ---------- */
  function quickQ(L, it) {
    const src = it.type === 'single' ? it : it.type === 'ebsr' ? it.parts[0] : null; if (!src) return null;
    const right = src.options.find(o => o.correct); const wrong = FQ.shuffle(src.options.filter(o => !o.correct)).slice(0, 3);
    if (it.quick) return { q: it.quick, a: [strip(right.t), ...wrong.map(o => strip(o.t))], c: 0, why: strip(right.why || it.explain), trapWhy: Object.fromEntries(wrong.map(o => [strip(o.t), o.trap])) };
    let q = strip(src.stem).replace(/^Part A:\s*/i, '').replace('Which underlined word', 'Which word');   // games strip the underlines
    if (it.quote && strip(it.quote.join(' ')).length >= 170) return null;   // the question needs its quote, and the quote is too long for a game
    if (it.quote) q = `“${strip(it.quote.join(' ')).replace(/^“|”$/g, '')}” ${q}`;
    // the passage isn't on screen in games and reviews, so name it
    const titles = (it.passageHint && !it.bothTexts ? [it.passageHint] : L.passages || []).map(p => strip(FQ.passages[p].title));
    if (/R\.8/.test(it.standard) && titles.length && !titles.some(t => q.includes(t))) q = `From ${(it.passageHint && !it.bothTexts ? [it.passageHint] : L.passages).map(FQ.nameOf).join(' and ')}: ${q}`;
    if (q.length > 330 || !right) return null;
    return { q, a: [strip(right.t), ...wrong.map(o => strip(o.t))], c: 0, why: strip(right.why), trapWhy: Object.fromEntries(wrong.map(o => [strip(o.t), o.trap])) };
  }
  function comebacks(L) {
    const r = FQ.state.results[L.id]; if (!r) return [];
    return L.items.filter(it => { const x = r.items[it.id]; return x && (x.status === 'miss' || x.status === 'half'); })
      .map(it => { const q = quickQ(L, it); return q ? { ...q, comeback: true, tag: '🔁 Comeback ×2' } : null; }).filter(Boolean);
  }
  function deck(L) {
    const base = (L.game || []).map(x => ({ ...x, tag: x.tag || `🎯 ${L.title}` }));
    const gym = L.bell ? L.bell.gym.flatMap(k => FQ.gymSkills[k].q.map(x => ({ q: strip(x.q), a: x.a, c: x.c, why: x.why, tag: `${FQ.gymSkills[k].icon} Gym` }))) : [];
    const traps = FQ.shuffle((FQ.arcadeBanks.traps || { q: [] }).q).slice(0, 4).map(x => ({ ...x, tag: '🪤 Trap' }));
    const cb = comebacks(L);
    const mix = FQ.shuffle([...base, ...gym, ...traps]);
    // put comebacks early and again later so they are seen twice
    cb.forEach((c, i) => { mix.splice(Math.min(mix.length, 1 + i * 3), 0, c); mix.splice(Math.min(mix.length, 12 + i * 4), 0, { ...c }); });
    return mix;
  }

  /* ---------- loadout from lesson performance ---------- */
  function loadout(L) {
    if (!L) return perks({ power: 1, shield: 1, buster: 0, hot: false, gold: false, arcade: true, why: ['🎮 Arcade starter pack'] });
    const r = FQ.state.results[L.id] || { items: {}, gym: [], talk: [] };
    const recs = Object.values(r.items).filter(x => x.status !== 'retry');
    const first = recs.filter(x => x.status === 'ok').length;
    const dok3 = recs.filter(x => x.status === 'ok' && x.dok === 3).length;
    const talkOk = (r.talk || []).slice(-2).filter(t => t.ok).length;
    const reps = L.day ? 2 : 4, gymLast = (r.gym || []).slice(-reps);   // Daily Plan warm-ups have 2 reps
    const hot = r.wm ? r.wm[1] >= 2 && r.wm[0] === r.wm[1] : gymLast.length === reps && gymLast.every(g => g.ok);   // r.wm = [right, answered] in today's Warm-Up (Skill Coach question included)
    const pct = recs.length ? first / recs.length : 0;
    const core = L.items.filter(i => !i.bonus); const done = core.every(i => r.items[i.id] && r.items[i.id].status !== 'retry');
    const out = { power: Math.min(5, first), shield: Math.min(2, talkOk), buster: Math.min(2, dok3), hot, gold: done && pct >= .8, why: [] };
    out.why.push(`⚡ ${out.power} Power Card${out.power === 1 ? '' : 's'} (1 per first-try correct answer)`);
    out.why.push(`🛡️ ${out.shield} Shield${out.shield === 1 ? '' : 's'} (Test Talk check)`);
    out.why.push(`🪤 ${out.buster} Trap Buster${out.buster === 1 ? '' : 's'} (⭐ Challenge questions right on the first try)`);
    out.why.push(hot ? '🔥 Hot Start (perfect Grammar Gym!)' : `🔥 Hot Start: get ${reps}/${reps} in Grammar Gym`);
    out.why.push(out.gold ? '⭐ Gold Round unlocked (80%+ first try)' : '⭐ Gold Round: finish with 80%+ on the first try');
    return perks(out);
  }

  function perks(out) {
    const c = FQ.companion && FQ.companion();
    if (c === 'squirrel') { out.power++; out.why.push('🐿️ Squirrel companion: +1 Power Card'); }
    if (c === 'bee') { out.shield++; out.why.push('🐝 Bee companion: +1 Shield'); }
    if (c === 'owl') { out.buster++; out.why.push('🦉 Owl companion: +1 Trap Buster'); }
    if (c === 'tortoise') out.why.push('🐢 Tortoise companion: +15 seconds');
    return out;
  }

  /* ---------- stars, bests, rivals ---------- */
  function stars(L) {
    if (L.base) L = L.base;   // Daily Plan days count toward their whole session's stars
    const r = FQ.state.results[L.id]; if (!r) return 0;
    const S = typeof window.summarize === 'function' ? window.summarize(L) : null; if (!S) return r.stars || 0;
    const s = (S.coreDone ? 1 : 0) + (S.coreDone && S.pct >= 80 ? 1 : 0) + (!L.writeDay && r.game && r.game.win ? 1 : 0);
    r.stars = Math.max(r.stars || 0, s); return r.stars;
  }
  function maxStars(L) { return L.writeDay ? 2 : 3; }
  function totals() { const ready = FQ.lessons.filter(L => L.ready); return { got: ready.reduce((s, L) => s + stars(L), 0), max: ready.reduce((s, L) => s + maxStars(L), 0) }; }
  function tier() { const g = totals().got; return g >= 30 ? { name: 'Legend', icon: '👑', mult: 1.3 } : g >= 12 ? { name: 'Pro', icon: '🥈', mult: 1.1 } : { name: 'Rookie', icon: '🥉', mult: .85 }; }
  function best(key, score) {
    FQ.state.best = FQ.state.best || {};
    const prev = FQ.state.best[key];
    if (score == null) return prev;
    const isNew = prev == null || score > prev; if (isNew) FQ.state.best[key] = score;
    return { prev, isNew };
  }

  /* ---------- visuals ---------- */
  function countdown(host, cb) {
    const o = document.createElement('div'); o.className = 'gk-count'; host.appendChild(o);
    const seq = ['3', '2', '1', 'GO!']; let i = 0;
    const show = () => { o.innerHTML = `<span>${seq[i]}</span>`; i++; if (i < seq.length) setTimeout(show, 600); else setTimeout(() => { o.remove(); cb(); }, 550); };
    show();
  }
  // a new question drops in and its answers are dealt one by one
  function deal(host) {
    host.querySelectorAll('.gans,.tqa').forEach(g => g.classList.toggle('longa', [...g.children].some(b => b.textContent.length > 46)));   // long answers use the easier-to-read font
    if (FQ.still()) return;
    host.querySelectorAll('.gq,.tqq').forEach(q => q.animate([{ transform: 'translateY(-16px) scale(.95)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 280, easing: 'cubic-bezier(.3,1.5,.6,1)' }));
    host.querySelectorAll('.gans button,.tqa button').forEach((b, k) => b.animate([{ transform: 'translateY(22px) rotate(-2deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, delay: 70 * k, fill: 'backwards', easing: 'cubic-bezier(.3,1.5,.6,1)' }));
  }
  function float(host, text, x, y, cls = '') {
    const f = document.createElement('div'); f.className = 'gk-float ' + cls; f.textContent = text;
    const r = host.getBoundingClientRect(); f.style.left = (x - r.left) + 'px'; f.style.top = (y - r.top) + 'px';
    host.appendChild(f); setTimeout(() => f.remove(), 1100);
  }
  function burst(host, x, y, emojis = ['🪙'], n = 10) {
    const fx = FQ.FX.on(host), kinds = { '🪙': ['coin', ['#fde047', '#f59e0b']], '💰': ['coin', ['#fbbf24', '#d97706']], '⭐': ['star', ['#fde047', '#facc15']], '✨': ['star', ['#fff', '#fef08a']] };
    const each = Math.max(2, Math.round(n * 1.6 / emojis.length));
    emojis.forEach(e => { const k = kinds[e]; fx.spark(x, y, k ? { n: each, shape: k[0], colors: k[1], size: 7, speed: 300, up: 90 } : { n: Math.max(2, each >> 1), shape: 'emoji', e: [e], size: 11, speed: 260, up: 90 }); });
    fx.ring(x, y, { color: '#fff', r: 70, w: 8 });
  }
  function banner(host, html, cls = '') {
    host.querySelectorAll(':scope > .gk-banner').forEach(x => x.remove());   // one message at a time
    const b = document.createElement('div'); b.className = 'gk-banner ' + cls; b.innerHTML = html; host.appendChild(b);
    setTimeout(() => b.remove(), 2200);
  }

  /* things fly from one spot to another (coins to the counter, energy to the meter), then done() runs */
  function flyTo(host, from, to, emoji, n, done) {
    if (FQ.still() || !from || !to || !host.isConnected) return done && done();
    const fx = FQ.FX.on(host), [x1, y1] = fx.center(from), [x2, y2] = fx.center(to); let sent = false;
    for (let i = 0; i < n; i++) fx.shot(x1 + (Math.random() - .5) * 40, y1 + (Math.random() - .5) * 20, x2, y2, { ms: 420, wait: i * .06, arc: 60 + i * 16, trail: 1, tsize: .6, colors: ['#fde047', '#fff'], draw(g) { g.rotate(0); g.font = '22px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000'; g.fillText(emoji, 0, 0); }, spin: .01, hit: () => { if (!sent) { sent = true; if (done) done(); } } });
  }
  // a longer explanation stays on the screen longer
  const readTime = why => Math.max(2000, Math.min(4200, 1300 + String(why || '').length * 26));
  // the big award on every game-over screen: 1 = gold cup, 2 = silver, 3 = bronze, anything else = keep trying
  function medal(p) {
    const c = { 1: ['#fef08a', '#f59e0b', '#b45309'], 2: ['#f8fafc', '#94a3b8', '#475569'], 3: ['#fed7aa', '#ea8a3c', '#9a3412'] }[p] || ['#ddd6fe', '#8b5cf6', '#5b21b6'];
    const art = p === 1 ? `<path d="M38 34C14 30 12 66 44 70M122 34C146 30 148 66 116 70" fill="none" stroke="${c[1]}" stroke-width="9"/><path d="M38 22H122C122 70 112 96 80 98C48 96 38 70 38 22z" fill="url(#mdg)"/><path d="M50 30C50 58 54 76 64 86" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".75"/><path d="M72 96H88V116H72z" fill="${c[2]}"/><path d="M54 116H106L112 134H48z" fill="url(#mdg)"/><path d="M80 36l7 14 15 2-11 11 3 15-14-7-14 7 3-15-11-11 15-2z" fill="#fff"/>`
      : `<path d="M54 10L74 64H50L28 18zM106 10L86 64H110L132 18z" fill="${p ? '#ef4444' : '#22c55e'}"/><circle cx="80" cy="90" r="44" fill="url(#mdg)"/><circle cx="80" cy="90" r="33" fill="none" stroke="${c[2]}" stroke-width="4" opacity=".5"/><text x="80" y="106" text-anchor="middle" font-family="Titan One,sans-serif" font-size="44" fill="${c[2]}">${p === 2 || p === 3 ? p : '★'}</text>`;
    return `<div class="medal ${p === 1 ? 'win' : ''}" aria-hidden="true"><i></i><svg viewBox="0 0 160 140"><defs><linearGradient id="mdg" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs>${art}</svg></div>`;
  }
  const statRow = list => `<div class="g-stats">${list.map(([i, v, t]) => `<span><em>${i}</em><b>${v}</b><small>${t}</small></span>`).join('')}</div>`;
  const stepsHTML = list => `<div class="g-steps"><h4>How to play</h4>${list.map(([i, t, d]) => `<div><em>${i}</em><span><b>${t}</b>${d}</span></div>`).join('')}</div>`;
  // after a game: the questions the student missed, with the right answer and why
  function lookAgain(list) {
    const seen = {}, m = list.filter(q => seen[q.q] ? 0 : seen[q.q] = 1).slice(-4).reverse();
    return m.length ? `<div class="g-again"><h4>📌 Look again</h4>${m.map(q => `<div><b>${FQ.esc(q.q)}</b><span>✅ ${FQ.esc(q.a[q.c])}</span>${q.why ? `<small>${FQ.esc(q.why)}</small>` : ''}</div>`).join('')}</div>` : '<div class="g-again"><h4>📌 Look again</h4><div><b>No missed questions this time!</b></div></div>';
  }
  function cheer(host, win) {
    if (!win) return; FQ.confetti(); const fx = FQ.FX.on(host), m = host.querySelector('.medal'); if (!m) return;
    fx.rain({ n: 50, over: 1.8 }); setTimeout(() => { if (!m.isConnected) return; const [x, y] = fx.center(m); fx.ring(x, y, { r: 190, w: 20, color: '#fde047', life: .7 }); fx.spark(x, y, { n: 30, shape: 'star', speed: 380 }); }, 420);
  }

  /* ---------- power bar ---------- */
  function powerBar(el, lo, labels, on) {
    const draw = () => {
      el.innerHTML = `<button class="pw" data-pw="power" ${lo.power ? '' : 'disabled'} title="${labels.power}">⚡<b>${lo.power}</b><small>${labels.powerShort}</small></button>
        <button class="pw" data-pw="buster" ${lo.buster ? '' : 'disabled'} title="${labels.buster}">🪤<b>${lo.buster}</b><small>${labels.busterShort}</small></button>
        <span class="pw passive ${lo.shield ? '' : 'off'}" title="${labels.shield}">🛡️<b>${lo.shield}</b><small>auto</small></span>
        ${lo.gold ? '<span class="pw passive gold" title="Last 30 seconds: double rewards">⭐<small>Gold Round</small></span>' : ''}`;
      el.querySelectorAll('[data-pw]').forEach(b => b.onclick = () => { const k = b.dataset.pw; if (!lo[k]) return; if (on[k]() !== false) { lo[k]--; draw(); } });
    };
    draw(); return { draw, useShield() { if (lo.shield > 0) { lo.shield--; draw(); return true; } return false; } };
  }

  /* intro card shared by all games: loadout + best + rival */
  function introHTML(title, how, lo, key, extra = '') {
    const b = best(key);
    return `<div class="gk-intro"><h2>${title}</h2><p>${how}</p>
      <div class="gk-loadout"><h4>🎒 Your Power-Ups</h4>${lo.why.map(w => `<div>${w}</div>`).join('')}</div>
      <div class="gk-meta">${b != null ? `<span>🏆 Your best: <b>${b}</b></span>` : '<span>🏆 No best yet. Set one!</span>'}${extra}</div>
      <button class="btn yellow big" data-start>▶ Start!</button></div>`;
  }
  function endExtra(key, score) {
    const r = best(key, score);
    if (!score && !r.prev) return ''; // nothing to celebrate at 0
    return r.isNew ? `<div class="gk-newbest">🏆 NEW PERSONAL BEST! ${score}${r.prev != null ? ` <small>(was ${r.prev})</small>` : ''}</div>` : `<div class="gk-meta"><span>🏆 Your best: <b>${r.prev}</b></span></div>`;
  }

  return { deck, quickQ, loadout, stars, maxStars, totals, tier, best, countdown, deal, float, burst, banner, flyTo, readTime, medal, statRow, stepsHTML, lookAgain, cheer, powerBar, introHTML, endExtra, strip };
})();
