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
    let q = strip(src.stem).replace(/^Part A:\s*/i, '');
    if (it.quote && strip(it.quote.join(' ')).length < 170) q = `“${strip(it.quote.join(' ')).replace(/^“|”$/g, '')}” ${q}`;
    if (q.length > 260 || !right) return null;
    return { q, a: [strip(right.t), ...wrong.map(o => strip(o.t))], c: 0, why: strip(right.why), trapWhy: Object.fromEntries(wrong.map(o => [strip(o.t), o.trap])) };
  }
  function comebacks(L) {
    const r = FQ.state.results[L.id]; if (!r) return [];
    return L.items.filter(it => { const x = r.items[it.id]; return x && (x.status === 'miss' || x.status === 'half'); })
      .map(it => { const q = quickQ(L, it); return q ? { ...q, comeback: true, tag: '🔁 Comeback ×2' } : null; }).filter(Boolean);
  }
  function deck(L) {
    const base = (L.game || []).map(x => ({ ...x, tag: x.tag || '🎯 Quest' }));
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
    const hot = gymLast.length === reps && gymLast.every(g => g.ok);
    const pct = recs.length ? first / recs.length : 0;
    const core = L.items.filter(i => !i.bonus); const done = core.every(i => r.items[i.id] && r.items[i.id].status !== 'retry');
    const out = { power: Math.min(5, first), shield: Math.min(2, talkOk), buster: Math.min(2, dok3), hot, gold: done && pct >= .8, why: [] };
    out.why.push(`⚡ ${out.power} Power Card${out.power === 1 ? '' : 's'} (1 per first-try correct answer)`);
    out.why.push(`🛡️ ${out.shield} Shield${out.shield === 1 ? '' : 's'} (Test Talk check)`);
    out.why.push(`🪤 ${out.buster} Trap Buster${out.buster === 1 ? '' : 's'} (⭐ Challenge questions right on the first try)`);
    out.why.push(hot ? '🔥 Hot Start (perfect Grammar Gym!)' : '🔥 Hot Start: get 4/4 in Grammar Gym');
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
  function float(host, text, x, y, cls = '') {
    const f = document.createElement('div'); f.className = 'gk-float ' + cls; f.textContent = text;
    const r = host.getBoundingClientRect(); f.style.left = (x - r.left) + 'px'; f.style.top = (y - r.top) + 'px';
    host.appendChild(f); setTimeout(() => f.remove(), 1100);
  }
  function burst(host, x, y, emojis = ['🪙'], n = 10) {
    const r = host.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const p = document.createElement('div'); p.className = 'gk-part'; p.textContent = emojis[i % emojis.length];
      p.style.left = (x - r.left) + 'px'; p.style.top = (y - r.top) + 'px';
      const a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 90;
      p.style.setProperty('--dx', Math.cos(a) * d + 'px'); p.style.setProperty('--dy', (Math.sin(a) * d - 40) + 'px');
      host.appendChild(p); setTimeout(() => p.remove(), 900);
    }
  }
  function banner(host, html, cls = '') {
    const b = document.createElement('div'); b.className = 'gk-banner ' + cls; b.innerHTML = html; host.appendChild(b);
    setTimeout(() => b.remove(), 2200);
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
    return r.isNew ? `<div class="gk-newbest">🏆 NEW PERSONAL BEST! ${score}${r.prev != null ? ` <small>(was ${r.prev})</small>` : ''}</div>` : `<div class="gk-meta"><span>🏆 Your best: <b>${r.prev}</b></span></div>`;
  }

  return { deck, quickQ, loadout, stars, maxStars, totals, tier, best, countdown, float, burst, banner, powerBar, introHTML, endExtra, strip };
})();
