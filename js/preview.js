/* Forward Quest — home screen previews: each button opens a short, playful look at one part of the game.
   Numbers come from the game's own data, so they stay right when content is added. */
FQ.Preview = (() => {
  const A = FQ.StickerArt, esc = FQ.esc;
  const stk = (id, e, shape, c, fin) => A.look('pv-' + id, { e, shape: shape || 'die', fin: fin || '', c: c || ['#fef08a', '#f59e0b'] });
  const pct = r => { const all = Object.keys(FQ.rarities).reduce((s, k) => s + FQ.rarities[k].weight, 0); return Math.round(FQ.rarities[r].weight / all * 1000) / 10 + '%'; };
  /* each feature: small = line on the home button · hook = big line · items = stickers to tap · facts = [number, label] */
  const FEATURES = [
    { k: 'map', e: '🗺️', n: 'Sessions', small: '10 minutes a day', c: ['#4c1d95', '#7c3aed'], go: 'Sessions',
      hook: 'Get ready for the Forward Exam in about 10 minutes a day.', tap: 'Tap a step to see what happens.',
      items: () => [[stk('warm', '🏋️', 'burst'), 'Warm-Up', 'Wake up your brain with quick grammar reps and the words test questions love to use.'],
        [stk('read', '📖', 'circle', ['#a5f3fc', '#0284c7']), 'Read', 'Dive into a story, an article, or a poem. Stuck on a word? Tap it for help.'],
        [stk('prac', '🎯', 'scallop', ['#fbcfe8', '#db2777']), 'Practice', 'Take on questions like the ones on the real exam. Miss one? Learn why, then try again.'],
        [stk('res', '🏆', 'shield', ['#fff3b0', '#f5b301'], 'holo'), 'Results', 'See your score, collect your ⭐ stars, and rip open your Critter Boxes.']],
      facts: () => [[FQ.days.length, 'days in the Daily Plan'], [FQ.lessons.filter(L => L.ready).length, 'sessions'], [FQ.worlds.length, 'worlds to explore']],
      how: ['On the 🗺️ Session Map, tap today’s day in the 📅 Daily Plan (about 10 minutes), or pick any full session.', 'Go step by step: Warm-Up → Read → Practice → Results. The yellow 👉 bar always tells you what to do next.', 'Your score is the percent right on the first try. Under 80%? The ⚔️ Rematch gives you another shot.'],
      why: 'You practice with Forward Exam sample passages and the same kinds of questions, so test day feels familiar.',
      get: 'Start here! Sessions are always open, and they unlock everything else.', free: true },
    { k: 'arcade', e: '🕹️', n: 'Arcade', small: 'Play with your brain', c: ['#be123c', '#f97316'], go: 'the Arcade',
      hook: 'Right answers are your power. How far can you get before time runs out?', tap: 'Tap a game to see how you play.',
      items: () => [[stk('chest', '💰', 'burst'), 'Treasure Chests', 'Answer right, then pick a chest. It could be gold, a multiplier, or a swap with the leader. Beat the bots to the top!'],
        [stk('tower', '🏰', 'shield', ['#fecaca', '#ef4444']), 'Distractor Defense', 'Right answers charge your ⚡ energy. Spend it on towers that zap the Distractor Bugs before they get through.'],
        [stk('cafe', '☕', 'circle', ['#99f6e4', '#14b8a6']), 'Café Rush', 'Right answers restock your shelves. Serve your customers before they give up and leave!'],
        [stk('surg', '🩺', 'scallop', ['#bae6fd', '#0284c7']), 'Paragraph Surgeon', 'This paragraph is in bad shape! Fix it in four quick operations.']],
      how: ['Pick a game at the top: 💰 Treasure Chests, 🏰 Distractor Defense, or ☕ Café Rush.', 'Pick a question set. Sets from sessions you’ve played come first.', 'Every right answer powers your game and earns 🪙 coins. Try 🩺 Paragraph Surgeon to fix weak paragraphs.'],
      why: 'It’s review in disguise: the questions come from the sessions, and seeing them again helps the skills stick.',
      facts: () => [[3, 'arcade games'], [FQ.lessons.filter(L => L.ready).length + 1 + Object.keys(FQ.arcadeBanks).length, 'question sets'], [FQ.surgeryCases.length, 'paragraphs to save']] },
    { k: 'collection', e: '🐾', n: 'Critters', small: 'Can you find them all?', c: ['#065f46', '#22c55e'], go: 'Critters',
      hook: 'Open boxes. Collect critters. One of them is almost impossible to find.', tap: 'Tap a critter to meet it, or tap the box to peek inside.',
      items: () => [['cr-comma-cat', 'Comma Cat', `A Common critter. About ${pct('Common')} of boxes have a Common one inside.`],
        ['cr-theme-tiger', 'Theme Tiger', 'An Epic critter. Collect 3 of the same critter to turn it ✨ shiny!'],
        ['cr-diction-dragon', 'Diction Dragon', `A Legendary critter. Only about ${pct('Legendary')} of boxes have a Legendary one.`],
        [stk('chroma', '❓', 'shield', ['#6b21a8', '#1e1b4b'], 'holo'), '???', `The only Chroma critter. Its chance is just ${pct('Chroma')} per box. Will you be the one who finds it?`],
        [stk('box', '🎁', 'burst', ['#fbcfe8', '#db2777'], 'glitter'), 'Peek!', () => { const c = FQ.rollCritter(); return [c.r === 'Chroma' ? '🌈' : c.e, `You peeked at ${c.r === 'Chroma' ? 'the mystery Chroma critter' : `${c.name} (${c.r})`}! This one was just a peek. Finish a session to open a real box and keep what’s inside.`]; }]],
      how: ['Finish a session or a day to earn 🎁 Critter Boxes on your Results screen.', 'Open a box to find a critter. Tap it to read its Skill power tip for the test.', 'Make one your 🤝 Buddy. Once each session, it can give you a hint by crossing out a wrong answer.'],
      why: 'Every critter card teaches a test tip, and your Buddy helps when you’re stuck.',
      facts: () => [[FQ.critters.length, 'critters to collect'], [Object.keys(FQ.rarities).length, 'rarity levels'], ['1', 'hint each session from your Buddy']] },
    { k: 'me', e: '📒', n: 'Sticker Book', small: 'Make it yours', c: ['#1d4ed8', '#ec4899'], go: 'my Sticker Book', scenes: ['bg-neon', 'bg-reef', 'rm-wall-stars', 'bg-castle', 'bg-dino'],
      hook: 'Four blank pages. What will you put on them?', tap: 'Tap a sticker, or tap the paint to change the page.',
      items: () => [['sw-boom', 'Word stickers', 'BOOM! Plot Twist! Mic Drop! Say it with a sticker.'], ['st-gem', 'Holo stickers', 'The rarest stickers shine like a rainbow. You need coins and ⭐ stars to get them.'],
        ['pz-legend', 'Bonus stickers', 'Finish a whole set and win a sticker you can’t buy.'], ['cr-quill-fox', 'Your critters', 'Every critter you collect and every badge you earn turns into a sticker too.'],
        [stk('paint', '🎨', 'splat', ['#ddd6fe', '#7c3aed']), 'New page!', 'scene']],
      how: ['Earn 🪙 coins by getting answers right. The first try earns the most.', 'Spend coins in the 🛒 Shop on stickers, then place them on your pages in 📒 Me.', 'Earn ⭐ stars in sessions to unlock new Star Pages. Finish a sticker set to win a bonus sticker.'],
      why: 'It’s your reward for doing the work. The more you get right, the more you can make.',
      facts: () => [[FQ.Stickers.items.filter(i => i.cat === 'Stickers').length, 'stickers in the Shop'], [A.SCENES.length, 'page backgrounds'], [A.SETS.length, 'sets to finish']] },
    { k: 'boss', e: '🐉', n: 'World Bosses', small: 'Are you ready?', c: ['#1e1b4b', '#dc2626'], go: 'the Session Map',
      hook: 'Every world has a boss. It thinks you’ll fall for its tricks.', tap: 'Tap a boss, if you dare.',
      items: () => Object.keys(FQ.bosses).map(w => { const b = FQ.bosses[w]; return [`<span class="pv-boss">${FQ.Art.boss(w)}</span>`, b.name, `“${b.taunt}”`]; }),
      facts: () => [[Object.keys(FQ.bosses).length, 'World Bosses'], ['1,500', 'coins for your first win against each boss'], ['1', 'Rare or better critter for each first win']],
      how: ['Each world on the 🗺️ Session Map has a boss waiting at the end.', 'Finish that world’s sessions to unlock the boss fight.', 'Right answers hit the boss. Wrong answers cost you ❤️ hearts. Your first win earns 1,500 🪙 and a Rare or better critter.'],
      why: 'A boss mixes questions from a whole world’s sessions, just like the real test mixes skills.',
      get: 'Finish the sessions in a world to wake up its boss. Writing Days are optional.' },
    { k: 'vault', e: '📚', n: 'Study Vault', small: 'Secrets for test day', c: ['#0f766e', '#0ea5e9'], go: 'the Study Vault',
      hook: 'Wrong answers are built to fool you. Learn their four favorite tricks.', tap: 'Tap a trap to see how it works.',
      items: () => Object.keys(FQ.traps).map(k => { const t = FQ.traps[k]; return [stk('trap' + k, t.icon, 'shield', ['#fff', t.color]), t.short, t.tell]; }),
      facts: () => [[Object.keys(FQ.strategies).length, 'test strategies'], [Object.keys(FQ.gymSkills).length, 'grammar skills'], [Object.keys(FQ.traps).length, 'traps to beat']],
      how: ['Tap 📚 Vault in the top bar any time, even in the middle of a session.', 'Reread any passage or mini-lesson. After you write, see a model paragraph and how it is scored.', 'Learn the 4 traps, test strategies, grammar skills, and test words.'],
      why: 'Use it before a session or before test day to refresh what you learned.',
      get: 'Always open. Come back any time to look something up.', free: true }
  ];
  const shown = f => f.free || !document.body.classList.contains('rewards-off');
  const list = () => FEATURES.filter(shown);
  const cards = () => `<div class="pv-label">👀 What’s inside? Tap to take a peek!</div><div class="home-cards">${FEATURES.map(f => `<button class="hcard ${f.free ? '' : 'pv-game'}" data-peek="${f.k}" aria-haspopup="dialog"><div class="ic" aria-hidden="true">${f.e}</div><b>${f.n}</b><small>${f.small}</small></button>`).join('')}</div>`;

  function show(key, play) {   // play(screen): start the game, or open that screen for a student who is already playing
    const back = document.createElement('div'), from = document.activeElement; back.className = 'modal-back'; document.body.appendChild(back);
    const L = list(); let at = Math.max(0, L.findIndex(f => f.k === key)), scene = 0;
    const playing = () => FQ.state.player && (FQ.state.slot || FQ.state.slotAsked);
    const close = () => { back.remove(); if (from && from.isConnected) from.focus(); };
    const draw = () => {
      const f = L[at], items = f.items(), R = FQ.Rewards, open = f.free || !R || R.open();
      const how = f.get || (open ? 'Open now! Jump in any time.' : `Finish a session with ${R.PASS}% or higher on the first try to unlock it. Miss the mark? Win the Rematch!`);
      const also = f.k === 'boss' && !open ? ` Then score ${R.PASS}% or higher on the first try in a session (or win the Rematch) to unlock the fight.` : '';
      const direct = playing() && (open || f.k === 'boss');
      back.innerHTML = `<div class="modal pv" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="pv-h" style="--a:${f.c[0]};--b:${f.c[1]}">
        <div class="pv-top"><button class="btn small white closex" data-close aria-label="Close">✕</button>
          <h2 id="pv-h"><span aria-hidden="true">${f.e}</span> ${f.n}</h2><p class="pv-hook">${f.hook}</p>
          <div class="pv-stage ${f.scenes ? 'scene' : ''}" ${f.scenes ? `data-scene="${f.scenes[scene]}"` : ''}>${items.map((it, i) => `<button class="pv-it" data-it="${i}" style="--i:${i}">${it[0][0] === '<' ? it[0] : A.html(it[0])}<b>${esc(it[1])}</b></button>`).join('')}</div>
          <div class="pv-say" aria-live="polite"><span>👆 ${f.tap}</span></div></div>
        <div class="pv-how"><h3>📋 How it works</h3><ol>${f.how.map(s => `<li>${s}</li>`).join('')}</ol><p><b>🎯 Why it helps:</b> ${f.why}</p></div>
        <div class="pv-facts">${f.facts().map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join('')}</div>
        <p class="pv-get"><b>${open && f.k !== 'boss' ? '🔓' : '🔑'} How to get in:</b> ${how}${also}</p>
        <div class="pv-foot"><button class="btn small purple" data-step="-1" aria-label="Previous preview">◀</button><span class="pv-dots" role="img" aria-label="Preview ${at + 1} of ${L.length}">${L.map((x, i) => `<i class="${i === at ? 'on' : ''}"></i>`).join('')}</span><button class="btn small purple" data-step="1" aria-label="Next preview: ${L[(at + 1) % L.length].n}">Next<span class="pv-nx">: ${L[(at + 1) % L.length].n}</span> ▶</button>
          <button class="btn yellow" data-play>${direct ? `Go to ${f.go} ▶` : '▶ Start playing'}</button></div></div>`;
      FQ.Stickers.hydrate(back);
      const stage = back.querySelector('.pv-stage'), say = back.querySelector('.pv-say');
      back.querySelectorAll('[data-it]').forEach(b => b.onclick = () => {
        const it = items[+b.dataset.it]; let txt = it[2], head = it[1];
        if (txt === 'scene') { scene = (scene + 1) % f.scenes.length; stage.style.backgroundImage = A.url(f.scenes[scene]); txt = `${A.scene(f.scenes[scene]).n}. Every page can have its own background.`; }
        else if (typeof txt === 'function') [head, txt] = txt();
        back.querySelectorAll('.pv-it').forEach(x => x.classList.toggle('on', x === b)); b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop');
        say.innerHTML = `<span><b>${esc(head)}</b> ${esc(txt)}</span>`;
      });
      back.querySelectorAll('[data-step]').forEach(b => b.onclick = () => { at = (at + +b.dataset.step + L.length) % L.length; scene = 0; draw(); back.querySelector(`[data-step="${b.dataset.step}"]`).focus(); });
      back.querySelector('[data-play]').onclick = () => { back.remove(); play(direct ? (f.k === 'boss' ? 'map' : f.k) : 'map', direct); };
      back.querySelector('.pv').scrollTop = 0;
    };
    back.addEventListener('click', e => { if (e.target === back || e.target.closest('[data-close]')) close(); });
    back.addEventListener('keydown', e => {
      if (e.key === 'Tab') { const all = [...back.querySelectorAll('button')], a = document.activeElement; if (e.shiftKey && (a === all[0] || a.classList.contains('pv'))) { e.preventDefault(); all[all.length - 1].focus(); } else if (!e.shiftKey && a === all[all.length - 1]) { e.preventDefault(); all[0].focus(); } }
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); back.querySelector(`[data-step="${d}"]`).click(); }
    });
    draw(); back.querySelector('.pv').focus({ preventScroll: true });
  }
  return { cards, show, FEATURES };
})();
