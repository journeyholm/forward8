/* Forward Quest — Forward-Exam-style item engine
   Types: single, multi, ebsr (Part A/Part B), hottext, dropdown, sort
   Every wrong answer shows its named distractor trap, a mini-lesson, and a retry for half coins. */
window.FQ = window.FQ || {};

FQ.Items = (() => {
  const L = i => String.fromCharCode(65 + i);              // used in feedback text (A, B, C…)
  const l = i => String.fromCharCode(97 + i);              // on-screen choice letters look like the real test (a, b, c…)
  const crossMode = () => FQ.run && FQ.run.tools && FQ.run.tools.tool === 'crossoff';
  const esc = FQ.esc;

  function trapCard(code, why, label) {
    const T = FQ.traps[code];
    if (!T) return `<div class="why">${label ? `<b>${label}</b> — ` : ''}${why}</div>`;
    return `<div class="trapcard" style="--c:${T.color}"><div class="ti">${T.icon}</div><div>
      <div class="tn">Trap: ${T.name}</div>
      <p>${label ? `<b>You chose ${label}.</b> ` : ''}${why}</p>
      <p style="opacity:.8"><i>${T.beat}</i></p>${FQ.ES ? FQ.ES.trap(code) : ''}</div></div>`;
  }

  function newState(item) {
    if (item.type === 'write') return FQ.Studio.newState();
    const st = { attempt: 0, status: null, traps: [], elimUsed: false, lockOpen: !item.evidenceLock, lockBase: null, feedback: '' };
    if (item.type === 'single' || item.type === 'hottext') { st.sel = null; st.out = new Set(); }
    if (item.type === 'multi') { st.sel = new Set(); st.out = new Set(); }
    if (item.type === 'ebsr') { st.sel = item.parts.map(p => p.select ? new Set() : null); st.out = [new Set(), new Set()]; st.partOk = [false, false]; }
    if (item.type === 'dropdown') { st.sel = item.segments.filter(s => typeof s === 'object').map(() => -1); st.okBlank = []; }
    if (item.type === 'sort') { st.place = item.cards.map(() => null); st.picked = null; st.okCard = []; }
    return st;
  }

  /* ---------- option list (single / multi / each ebsr part) ---------- */
  function optionsHTML(opts, selFn, outSet, multi, marks, lockedAll) {
    return `<div class="opts">${opts.map((o, i) => {
      const cls = ['opt', multi ? 'multi' : ''];
      if (selFn(i)) cls.push('sel');
      if (outSet && outSet.has(i)) cls.push('out');
      if (marks && marks[i]) cls.push(marks[i]);
      if (lockedAll) cls.push('locked');
      return `<div class="${cls.join(' ')}" data-i="${i}">
        <button class="om rd" data-pick="${i}" ${lockedAll ? 'disabled' : ''}><span class="let">${l(i)}</span><span class="txt">${o.t}</span></button>
      </div>`;
    }).join('')}</div>`;
  }

  function render(item, host, ctx) {
    // the Evidence Lock turned the highlighter on: turn it back off once the choices are open
    if (FQ.run && FQ.run.autoHL && (!item.evidenceLock || ctx.state.lockOpen || FQ.state.testMode)) { FQ.run.autoHL = false; if (FQ.run.tools.tool === 'highlighter' && ctx.setTool) { ctx.setTool('pointer'); return; } }
    if (item.type === 'write') { ctx.onHighlightHook = null; return FQ.Studio.render(item, host, ctx); }
    const st = ctx.state;
    if (st.hlSnap === undefined && ctx.reader) st.hlSnap = FQ.Evidence.snap();
    const finished = st.status === 'ok' || st.status === 'half' || st.status === 'miss';
    const strat = FQ.strategies[item.strategy];
    if (item.passageHint && ctx.reader) ctx.reader.showPassage(item.passageHint);

    let h = `<div class="qmeta">
        <span>${item.label}</span>
        ${item.dok >= 3 ? '<span class="chal" title="Challenge question (DOK 3): go back to the text">⭐ Challenge</span>' : ''}<span>${esc(item.skill)}</span>
        ${FQ.isPlan(FQ.run && FQ.run.lesson, item) ? '<span class="planit">🧱 Plan It</span>' : item.bonus ? '<span class="bonus">★ Bonus Challenge</span>' : ''}
      </div>`;
    st.hl = st.hl || {};
    if (item.quote) h += `<blockquote class="q rd hlable" data-hl="quote">${st.hl.quote || item.quote.map(q => `<p>${q}</p>`).join('')}</blockquote>`;
    if (item.stem) h += `<div class="stem rd hlable" data-hl="stem">${st.hl.stem || item.stem}</div>`;
    const TM = FQ.state.testMode;
    // locked question: the question itself always shows; only the answer choices wait
    const locked = !st.lockOpen && !finished && !TM;
    if (locked && item.parts) h += `<div class="stem rd" data-lockq>${item.parts[0].stem}</div>`;
    if (locked && item.cards) h += `<div class="lockideas" data-lockq><b>Boxes:</b> ${item.columns.map(esc).join(' · ')}<br><b>Ideas to sort:</b><ul>${item.cards.map(c => `<li class="rd">${c.t}</li>`).join('')}</ul></div>`;
    let teach = '';
    if (FQ.Weave) teach = FQ.Weave.teachHTML(item, st);     // 📘 Teach me (skill lesson + strategy), hidden in Test-Day Mode
    else if (strat && !TM) teach = `<details class="scard" style="box-shadow:none;border:2px solid #ece8ff;margin-bottom:10px"><summary style="padding:8px 12px;font-size:15px"><span class="ic" style="font-size:20px">${strat.icon}</span>Strategy: ${strat.name}</summary><ol>${strat.steps.map(s => `<li>${s}</li>`).join('')}</ol></details>`;
    if (!locked) h += teach;

    if (TM && !st.lockOpen) st.lockOpen = true;   // Test-Day Mode: no Evidence Lock
    if (!st.lockOpen && !finished) {
      if (st.lockBase === null) st.lockBase = FQ.Reader.hlCount;
      const got = FQ.Reader.hlCount > st.lockBase;
      const where = item.passageHint && !item.bothTexts ? [item.passageHint] : (FQ.run.lesson.passages || []), names = where.map(FQ.nameOf).join(' or ');
      h += `<div class="lockbox"><h4>🔒 Evidence Lock</h4>
        <ol class="locksteps"><li>Read the question above.${item.parts ? ' (It’s Part A. Part B comes next.)' : ''}</li><li><b>Highlight a clue</b> in ${names || 'the passage'} that helps you ${item.cards ? 'sort one of the ideas' : 'answer the question'}.</li><li>Press <b>Unlock</b> to see the ${item.cards ? 'boxes' : 'answer choices'}.</li></ol>
        <div class="status">${got ? '✅ Clue highlighted! Press Unlock. If your clue is the exact proof, you earn +30 🪙 after you answer.' : '🖍️ The highlighter is on. Drag across words in the passage.'}</div>
        <div class="submitbar" style="justify-content:center">
          <button class="btn yellow" data-unlock ${got ? '' : 'disabled'}>🔓 Unlock</button>
          <button class="btn small ghost" style="background:#eee;color:#555" data-skiplock>Open without a clue</button>
        </div></div>` + teach;
      host.innerHTML = h;
      if (ctx.reader && FQ.run.tools.tool !== 'highlighter' && ctx.setTool) { FQ.run.autoHL = true; ctx.setTool('highlighter'); return; }
      wireCommon();
      host.querySelector('[data-unlock]').onclick = () => { st.lockOpen = true; render(item, host, ctx); };
      host.querySelector('[data-skiplock]').onclick = () => { st.lockOpen = true; st.noClue = true; if (FQ.Pace) FQ.Pace.bump('n'); render(item, host, ctx); };
      if (got) host.querySelector('[data-unlock]').scrollIntoView({ block: 'nearest' });
      ctx.onHighlightHook = () => { if (!st.lockOpen) render(item, host, ctx); };
      return;
    }
    ctx.onHighlightHook = null;

    h += `<div class="body"></div><div class="fbwrap">${st.feedback || ''}</div><div class="submitbar"></div>`;
    host.innerHTML = h;
    wireCommon();
    const body = host.querySelector('.body');
    const bar = host.querySelector('.submitbar');
    if (!finished && !st.t0) st.t0 = Date.now();   // when the choices first appeared (Pace: very fast guesses)
    TYPES[item.type].draw(item, st, body, finished, () => updateBar());
    if (ctx.terms && FQ.linkTerms) FQ.linkTerms(host.querySelectorAll('.stem'), ctx.terms);

    function updateBar() {
      if (finished) {
        bar.innerHTML = ctx.isLast ? `<button class="btn green" data-next>🏁 Finish Practice</button>` : `<button class="btn green" data-next>Next Question ▶</button>`;
      } else {
        const ready = TYPES[item.type].complete(item, st);
        const label = st.attempt === 1 ? '🔁 Check Again' : '✔ Check Answer';
        bar.innerHTML = `<button class="btn purple" data-submit ${ready ? '' : 'disabled'}>${label}</button>
          <span class="selcount">${TYPES[item.type].hint(item, st)}</span>`;
      }
      const sb = bar.querySelector('[data-submit]'); if (sb) sb.onclick = e => submit(e.target);
      const nb = bar.querySelector('[data-next]'); if (nb) nb.onclick = () => ctx.next();
    }
    updateBar();
    // 🔊 Auto read-aloud (Accessibility): read the question and its choices once
    if (FQ.settings.autoSpeak && FQ.Speech && !finished && st.spoke == null) {
      st.spoke = 1;
      const stems = [...host.querySelectorAll('.stem')].map(e => e.textContent.trim()).filter(Boolean);
      const ops = [...host.querySelectorAll('.opt .txt')].map((e, i) => `${l(i)}. ${e.textContent.trim()}`);
      if (stems.length || ops.length) FQ.Speech.say(stems.concat(ops).join('. '));
    }

    function submit(btn) {
      const res = TYPES[item.type].grade(item, st);
      const secs = (Date.now() - ((st.attempt ? st.t1 : st.t0) || Date.now())) / 1000;
      const pace = FQ.Pace ? FQ.Pace.answer(secs, st.attempt === 0, res.correct) : { fast: false, nudge: false };
      if (pace.fast) st.fast = (st.fast || 0) + 1;
      st.attempt++;
      res.wrongs.forEach(w => w.trap && st.traps.push(w.trap));
      let fb = '';
      if (res.correct) {
        st.status = st.attempt === 1 ? 'ok' : 'half';
        let coins = st.attempt === 1 ? (st.hinted ? 70 : 100) : pace.fast ? 25 : 50, extras = [];
        if (st.hinted && st.attempt === 1) extras.push('💡 hint used');
        if (st.attempt === 2 && pace.fast) extras.push('⚡ quick guess: +25 instead of +50');
        if (st.attempt === 1) {
          const sb = Math.min(50, FQ.state.streak * 10); if (sb) { coins += sb; extras.push(`🔥 streak +${sb}`); }
          if (st.elimUsed && !st.hinted) { coins += 15; extras.push('Cross-Off bonus +15'); }
        }
        ctx.award(coins, btn, extras.join(' · '));
        ctx.streak(st.attempt === 1);
        fb = `<div class="fb good"><h4>${st.attempt === 1 ? '🎉 Correct!' : '💪 Nice comeback!'} <span style="font-size:16px">+${coins} 🪙</span></h4>
          ${extras.length ? `<div style="font-weight:800;color:#166534;margin-bottom:4px">${extras.join(' · ')}</div>` : ''}
          <div class="why">${item.explain}</div>
          ${res.rightWhys.length ? res.rightWhys.map(w => `<div class="why">✅ ${w}</div>`).join('') : ''}</div>`;
        TYPES[item.type].mark(item, st, true);
      } else if (st.attempt === 1) {
        st.status = 'retry';
        ctx.streak(false);
        TYPES[item.type].prepRetry(item, st, res);
        st.t1 = Date.now();
        fb = `<div class="fb bad"><h4>🪤 Not quite — you hit a trap!</h4>
          ${pace.nudge && !FQ.state.testMode && FQ.Pace ? FQ.Pace.nudgeHTML() : ''}
          ${res.wrongs.map(w => trapCard(w.trap, w.why, w.label)).join('')}
          ${res.partNote ? `<div class="why">${res.partNote}</div>` : ''}
          <div style="font-weight:800;margin-top:6px">Your trap answers are crossed out. Try again for <b>+50 🪙</b>!</div>
          <details class="fb-more"><summary>📘 Tell me more: mini-lesson and strategy</summary>
          <div class="mini"><b class="h">📘 Mini-Lesson</b>${item.lesson}</div>
          ${FQ.Weave ? FQ.Weave.quickHTML(item) : ''}
          ${strat ?`<div class="mini" style="background:#f5f3ff"><b class="h" style="color:var(--purple)">${strat.icon} Use the strategy: ${strat.name}</b>${strat.steps[0]} ${strat.steps[1] || ''}</div>` : ''}
          </details></div>`;
      } else {
        st.status = 'miss';
        TYPES[item.type].mark(item, st, false);
        fb = `<div class="fb final"><h4>📖 Here’s the answer — learn the move!</h4>
          <div class="why"><b>Correct answer:</b> ${TYPES[item.type].answerText(item)}</div>
          <div class="why">${item.explain}</div>
          <details class="fb-more"><summary>📘 Tell me more: why my answer was a trap</summary>
          ${res.wrongs.map(w => trapCard(w.trap, w.why, w.label)).join('')}
          <div class="mini"><b class="h">📘 Remember</b>${item.lesson}</div>
          ${FQ.Weave ? FQ.Weave.quickHTML(item) : ''}
          </details>
          ${(item.type === 'single' || item.type === 'ebsr') && FQ.run && FQ.run.lesson && !FQ.run.lesson.writeDay ? '<div class="comeback-note">🔁 This one comes back as a <b>Comeback ×2</b> question in the Bonus Game. Nail it there for double rewards!</div>' : ''}</div>`;
      }
      if (['ok', 'half', 'miss'].includes(st.status) && ctx.reader && !st.evidence) {
        const ev = FQ.Evidence.grade(item, st);
        if (ev) { st.evidence = ev.result; fb = fb.replace(/<\/div>$/, ev.html + '</div>'); if (ev.coins) ctx.award(ev.coins, btn, 'Evidence Hunt', 'evidence'); }
      }
      st.feedback = fb;
      ctx.record(item, st);
      render(item, host, ctx);
      const f = host.querySelector('.fbwrap'); if (f && f.firstElementChild) f.firstElementChild.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (FQ.settings.autoSpeak && FQ.Speech && f && f.firstElementChild) {   // 🔊 read the short part of the feedback
        const h = f.querySelector('h4'), w = f.querySelector('.trapcard p, .why');
        FQ.Speech.say([h && h.textContent, w && w.textContent].filter(Boolean).map(x => x.replace(/[\uD800-\uDFFF]|[\u2600-\u27BF]/g, '').trim()).map(x => /[.!?]$/.test(x) ? x : x + '.').join(' '));
      }
    }

    function wireCommon() { if (ctx.terms && FQ.linkTerms) FQ.linkTerms(host.querySelectorAll('.stem'), ctx.terms); if (FQ.Weave) FQ.Weave.bindItem(host, item, st); }
  }

  /* ---------------- type handlers ---------------- */
  const TYPES = {};

  /* generic list wiring for single/multi */
  function wireList(container, item, st, opts, isSel, onPick, onElim, finished) {
    container.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { if (finished) return; const i = +b.dataset.pick; if (crossMode()) onElim(i); else onPick(i); });
  }

  TYPES.single = {
    draw(item, st, body, finished, upd) {
      const draw = () => {
        body.innerHTML = optionsHTML(item.options, i => st.sel === i, st.out, false, st.marks, finished);
        wireList(body, item, st, item.options, null,
          i => { if (st.out.has(i)) st.out.delete(i); st.sel = (st.sel === i ? null : i); draw(); upd(); },
          i => { if (st.out.has(i)) st.out.delete(i); else { st.out.add(i); st.elimUsed = true; if (st.sel === i) st.sel = null; } draw(); upd(); }, finished);
      };
      draw();
    },
    complete: (item, st) => st.sel !== null,
    hint: (item, st) => st.sel === null ? 'Select one answer. Use the Cross-Off tool to mark answers you’ve ruled out.' : '',
    grade(item, st) {
      const o = item.options[st.sel];
      if (o.correct) return { correct: true, wrongs: [], rightWhys: [] };
      return { correct: false, wrongs: [{ trap: o.trap, why: o.why, label: L(st.sel) }], rightWhys: [] };
    },
    prepRetry(item, st) { st.out.add(st.sel); st.sel = null; },
    mark(item, st, ok) { st.marks = {}; item.options.forEach((o, i) => { if (o.correct) st.marks[i] = 'right'; else if (i === st.sel) st.marks[i] = 'wrong'; }); },
    answerText: item => item.options.map((o, i) => o.correct ? `${L(i)}. ${o.t}` : null).filter(Boolean).join('; ')
  };

  TYPES.multi = {
    draw(item, st, body, finished, upd) {
      const draw = () => {
        body.innerHTML = optionsHTML(item.options, i => st.sel.has(i), st.out, true, st.marks, finished);
        wireList(body, item, st, item.options, null,
          i => { if (st.out.has(i)) st.out.delete(i); if (st.sel.has(i)) st.sel.delete(i); else if (st.sel.size < item.select) st.sel.add(i); else FQ.toast(`Select only ${item.select}. Unselect one first.`); draw(); upd(); },
          i => { if (st.out.has(i)) st.out.delete(i); else { st.out.add(i); st.elimUsed = true; st.sel.delete(i); } draw(); upd(); }, finished);
      };
      draw();
    },
    complete: (item, st) => st.sel.size === item.select,
    hint: (item, st) => `Selected ${st.sel.size} of ${item.select}`,
    grade(item, st) {
      const wrongs = [...st.sel].filter(i => !item.options[i].correct).map(i => ({ trap: item.options[i].trap, why: item.options[i].why, label: L(i) }));
      return { correct: wrongs.length === 0, wrongs, rightWhys: [], partNote: wrongs.length && wrongs.length < item.select ? `✅ Good news: ${item.select - wrongs.length} of your choices ${item.select - wrongs.length === 1 ? 'was' : 'were'} correct — keep ${item.select - wrongs.length === 1 ? 'it' : 'them'}!` : '' };
    },
    prepRetry(item, st) { [...st.sel].forEach(i => { if (!item.options[i].correct) { st.sel.delete(i); st.out.add(i); } }); },
    mark(item, st) { st.marks = {}; item.options.forEach((o, i) => { if (o.correct) st.marks[i] = 'right'; else if (st.sel.has(i)) st.marks[i] = 'wrong'; }); },
    answerText: item => item.options.map((o, i) => o.correct ? `${L(i)}. ${o.t}` : null).filter(Boolean).join('; ')
  };

  TYPES.ebsr = {
    draw(item, st, body, finished, upd) {
      const draw = () => {
        if (st.page == null) st.page = 0;
        if (!finished && st.partOk[0] && !st.partOk[1]) st.page = 1;
        if (!finished && !st.partOk[0] && st.partOk[1]) st.page = 0;
        const show = finished ? [0, 1] : [st.page];
        const fixing = !finished && (st.partOk[0] || st.partOk[1]);
        const picked = k => { const s = st.sel[k], a = s instanceof Set ? [...s] : s === null ? [] : [s]; return a.map(i => `<b>${l(i)}.</b> ${item.parts[k].options[i].t}`).join('<br>'); };
        // Part B asks about Part A, so Part A stays in view (Test-Day Mode keeps the real test's separate pages)
        const recap = k => { const o = 1 - k; if (finished || FQ.state.testMode || (k === 0 && !st.partOk[1])) return '';
          return `<div class="partrecap"><small>${o ? 'Your Part B proof (right ✓)' : `Remember Part A${st.partOk[0] ? ' (right ✓)' : ''}`}</small>${o ? '' : `<div>${item.parts[0].stem.replace(/<b>Part A:<\/b>\s*/, '')}</div>`}<div class="pr-a">${o ? '' : 'Your answer: '}${picked(o) || 'not answered yet. Go back to Part A first.'}</div></div>`; };
        body.innerHTML = `<div class="twopart rd">${fixing ? `Part ${st.partOk[0] ? 'A' : 'B'} is right. Now fix Part ${st.partOk[0] ? 'B' : 'A'}.` : 'This item has two parts. First, answer part A. Then, answer part B.'}</div>
          ${finished ? '' : `<div class="pagetabs">${item.parts.map((p, k) => `<button class="pgt ${st.page === k ? 'on' : ''} ${(p.select ? st.sel[k].size === p.select : st.sel[k] !== null) ? 'ans' : ''}" data-pg="${k}">Part ${k ? 'B' : 'A'} · Page ${k + 1} of 2</button>`).join('')}</div>`}` +
          show.map(k => { const p = item.parts[k]; return `<div class="part ${st.partOk[k] && !finished ? 'locked-ok' : ''}" data-part="${k}">${recap(k)}
          <div class="stem rd hlable" data-hl="p${k}" style="margin-top:0">${(st.hl && st.hl['p' + k]) || p.stem}${st.partOk[k] && !finished ? ' <span class="pill g">✓ locked in</span>' : ''}</div>
          ${optionsHTML(p.options, i => p.select ? st.sel[k].has(i) : st.sel[k] === i, st.out[k], !!p.select, st.marks && st.marks[k], finished || st.partOk[k])}
          ${p.select && !finished && !st.partOk[k] ? `<div class="selcount">Selected ${st.sel[k].size} of ${p.select}</div>` : ''}
          ${!finished && k === 0 ? `<div class="submitbar"><button class="btn small purple" data-pg="1">Go to Part B ▶</button></div>` : ''}
          ${!finished && k === 1 && !st.partOk[0] ? `<div class="submitbar"><button class="btn small white" data-pg="0">◀ Back to Part A</button></div>` : ''}</div>`; }).join('');
        const g = document.querySelector('.goto-btn'); if (g && !finished) g.textContent = g.textContent.replace(/Page \d of 2/, `Page ${st.page + 1} of 2`);
        body.querySelectorAll('[data-pg]').forEach(b => b.onclick = () => { st.page = +b.dataset.pg; draw(); upd(); });
        body.querySelectorAll('.part').forEach(pe => {
          const k = +pe.dataset.part;
          if (finished || st.partOk[k]) return;
          const P = item.parts[k];
          const cross = i => { if (st.out[k].has(i)) st.out[k].delete(i); else { st.out[k].add(i); st.elimUsed = true; if (P.select) st.sel[k].delete(i); else if (st.sel[k] === i) st.sel[k] = null; } };
          pe.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => {
            const i = +b.dataset.pick;
            if (crossMode()) { cross(i); draw(); upd(); return; }
            st.out[k].delete(i);
            if (P.select) { if (st.sel[k].has(i)) st.sel[k].delete(i); else if (st.sel[k].size < P.select) st.sel[k].add(i); else FQ.toast(`Select only ${P.select}. Unselect one first.`); }
            else st.sel[k] = st.sel[k] === i ? null : i;
            draw(); upd(); });
        });
      };
      draw();
    },
    complete: (item, st) => item.parts.every((p, k) => p.select ? st.sel[k].size === p.select : st.sel[k] !== null),
    hint: (item, st) => item.parts.map((p, k) => (p.select ? st.sel[k].size < p.select : st.sel[k] === null) ? `Answer Part ${k ? 'B' : 'A'}. ` : '').join(''),
    grade(item, st) {
      const wrongs = [];
      const partOk = item.parts.map((p, k) => {
        const chosen = p.select ? [...st.sel[k]] : [st.sel[k]];
        chosen.forEach(i => { const o = p.options[i]; if (!o.correct) wrongs.push({ trap: o.trap, why: o.why, label: `Part ${k ? 'B' : 'A'}: ${L(i)}` }); });
        return chosen.every(i => p.options[i].correct);
      });
      let partNote = '';
      const okA = partOk[0], okB = partOk[1];
      if (okA && !okB) partNote = '✅ Part A is right and locked in. Now find the quote that PROVES it.';
      if (!okA && okB) partNote = '✅ Part B is right! Use that quote to rethink Part A — what does it prove?';
      return { correct: !wrongs.length, wrongs, rightWhys: [], partNote };
    },
    prepRetry(item, st) {
      item.parts.forEach((p, k) => {
        if (p.select) {
          const bad = [...st.sel[k]].filter(i => !p.options[i].correct);
          if (!bad.length) st.partOk[k] = true; else bad.forEach(i => { st.sel[k].delete(i); st.out[k].add(i); });
        } else if (p.options[st.sel[k]].correct) st.partOk[k] = true;
        else { st.out[k].add(st.sel[k]); st.sel[k] = null; }
      });
      st.page = st.partOk[0] ? 1 : 0;           // retry starts on the first part that still needs work
    },
    mark(item, st) { st.marks = item.parts.map((p, k) => { const m = {}; p.options.forEach((o, i) => { const chosen = p.select ? st.sel[k].has(i) : st.sel[k] === i; if (o.correct) m[i] = 'right'; else if (chosen) m[i] = 'wrong'; }); return m; }); },
    answerText: item => item.parts.map((p, k) => `Part ${k ? 'B' : 'A'}: ` + p.options.map((o, i) => o.correct ? `${L(i)}. ${o.t}` : null).filter(Boolean).join('; ')).join('<br>')
  };

  TYPES.hottext = {
    draw(item, st, body, finished, upd) {
      const draw = () => {
        const mixed = item.sentences.some(x => typeof x === 'string');
        body.innerHTML = `<div class="hot rd ${mixed ? 'phr' : ''}">${item.sentences.map((s, i) => {
          if (typeof s === 'string') return esc(s);
          const c = ['hs', mixed ? 'u' : '']; if (st.sel === i) c.push('sel'); if (st.marks && st.marks[i]) c.push(st.marks[i]); if (st.out.has(i)) c.push('ouths');
          return `<span class="${c.join(' ')}" data-i="${i}" role="button" tabindex="0" style="${st.out.has(i) ? 'text-decoration:line-through;opacity:.5' : ''}">${esc(s.t)}</span>`;
        }).join(mixed ? '' : ' ')}</div><div class="selcount" style="margin-top:6px">Click ${mixed ? 'an underlined phrase' : 'a sentence'} to select it. Click again to unselect.</div>`;
        if (finished) return;
        body.querySelectorAll('.hs').forEach(sp => {
          const pick = () => { const i = +sp.dataset.i; if (st.out.has(i)) return; st.sel = st.sel === i ? null : i; draw(); upd(); };
          sp.onclick = pick; sp.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } };
        });
      };
      draw();
    },
    complete: (item, st) => st.sel !== null,
    hint: (item, st) => st.sel === null ? 'Select one.' : '',
    grade(item, st) {
      const s = item.sentences[st.sel];
      return s.correct ? { correct: true, wrongs: [], rightWhys: [] } : { correct: false, wrongs: [{ trap: s.trap, why: s.why, label: `“${s.t.slice(0, 50)}…”` }], rightWhys: [] };
    },
    prepRetry(item, st) { st.out.add(st.sel); st.sel = null; },
    mark(item, st) { st.marks = {}; item.sentences.forEach((s, i) => { if (s.correct) st.marks[i] = 'right'; else if (st.sel === i) st.marks[i] = 'wrong'; }); },
    answerText: item => '“' + item.sentences.find(s => s.correct).t + '”'
  };

  TYPES.dropdown = {
    draw(item, st, body, finished, upd) {
      let b = 0;
      body.innerHTML = `<div class="dd rd">${item.segments.map(seg => {
        if (typeof seg === 'string') return seg;
        const k = b++;
        const cls = st.marks ? st.marks[k] : (st.okBlank[k] ? 'right' : '');
        const dis = finished || st.okBlank[k];
        return `<select data-k="${k}" class="${cls || ''}" ${dis ? 'disabled' : ''} aria-label="Blank ${k + 1}"><option value="-1">Choose…</option>${seg.options.map((o, i) => `<option value="${i}" ${st.sel[k] === i ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
      }).join('')}</div>`;
      body.querySelectorAll('select').forEach(s => s.onchange = () => { st.sel[+s.dataset.k] = +s.value; upd(); });
    },
    complete: (item, st) => st.sel.every(v => v >= 0),
    hint: (item, st) => `${st.sel.filter(v => v >= 0).length} of ${st.sel.length} blanks filled`,
    grade(item, st) {
      const blanks = item.segments.filter(s => typeof s === 'object');
      const wrongs = [];
      blanks.forEach((bl, k) => { const v = st.sel[k]; if (v !== bl.correct) wrongs.push({ trap: bl.traps[v], why: bl.why[v], label: `“${bl.options[v]}”` }); });
      return { correct: !wrongs.length, wrongs, rightWhys: [] };
    },
    prepRetry(item, st) { const blanks = item.segments.filter(s => typeof s === 'object'); blanks.forEach((bl, k) => { if (st.sel[k] === bl.correct) st.okBlank[k] = true; else st.sel[k] = -1; }); },
    mark(item, st) { const blanks = item.segments.filter(s => typeof s === 'object'); st.marks = blanks.map((bl, k) => st.sel[k] === bl.correct ? 'right' : 'wrong'); },
    answerText: item => item.segments.map(s => typeof s === 'string' ? s : `<b><u>${esc(s.options[s.correct])}</u></b>`).join('')
  };

  TYPES.sort = {
    draw(item, st, body, finished, upd) {
      const draw = () => {
        const cardHTML = i => {
          const c = ['scardx']; if (st.picked === i) c.push('picked');
          if (st.marks) c.push(st.marks[i]); else if (st.okCard[i]) c.push('right');
          return `<div role="button" tabindex="${finished || st.okCard[i] ? -1 : 0}" class="${c.join(' ')} rd" data-card="${i}" draggable="${!(finished || st.okCard[i])}">${esc(item.cards[i].t)}</div>`;
        };
        const bank = item.cards.map((c, i) => st.place[i] === null ? cardHTML(i) : '').join('');
        body.innerHTML = `<div class="selcount" style="margin-bottom:6px">${finished ? '' : 'Click an idea, then click a box (or drag it). Click a placed idea to move it.'}</div>
          <div class="sortbank" data-col="-1">${bank || (finished ? '' : '<div class="selcount">All ideas placed ✔</div>')}</div>
          <div class="sortcols" style="grid-template-columns:repeat(${item.columns.length > 2 ? 2 : item.columns.length},1fr)">${item.columns.map((col, k) => `<div class="scol ${st.picked !== null ? 'armed' : ''}" data-col="${k}" role="button" tabindex="0" aria-label="Put the picked idea in: ${esc(col)}"><h4>${esc(col)}</h4>
            ${item.cards.map((c, i) => st.place[i] === k ? cardHTML(i) : '').join('')}</div>`).join('')}</div>`;
        if (finished) return;
        body.querySelectorAll('[data-card]').forEach(b => {
          const i = +b.dataset.card;
          if (st.okCard[i]) return;
          b.onclick = e => {
            e.stopPropagation();
            // a card is already picked and this one sits in a box → drop the picked card into that box
            if (st.picked !== null && st.picked !== i && st.place[i] !== null) { st.place[st.picked] = st.place[i]; st.picked = null; draw(); upd(); return; }
            st.picked = st.picked === i ? null : i; draw();
          };
          b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } };
          b.ondragstart = e => { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(i)); st.picked = i; };
        });
        body.querySelectorAll('[data-col]').forEach(z => {
          const k = +z.dataset.col;
          z.onclick = () => { if (st.picked === null) return; st.place[st.picked] = k < 0 ? null : k; st.picked = null; draw(); upd(); };
          z.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target === z) { e.preventDefault(); z.click(); } };
          z.ondragover = e => { e.preventDefault(); z.classList.add('drop'); };
          z.ondragleave = () => z.classList.remove('drop');
          z.ondrop = e => { e.preventDefault(); const i = +e.dataTransfer.getData('text/plain'); st.place[i] = k < 0 ? null : k; st.picked = null; draw(); upd(); };
        });
      };
      draw();
    },
    complete: (item, st) => st.place.every(p => p !== null),
    hint: (item, st) => `${st.place.filter(p => p !== null).length} of ${item.cards.length} ideas placed`,
    grade(item, st) {
      const wrongs = [];
      item.cards.forEach((c, i) => { if (st.place[i] !== c.col) wrongs.push({ trap: c.trap, why: c.why, label: `“${c.t.slice(0, 48)}…” → ${item.columns[st.place[i]]}` }); });
      return { correct: !wrongs.length, wrongs, rightWhys: [] };
    },
    prepRetry(item, st) { item.cards.forEach((c, i) => { if (st.place[i] === c.col) st.okCard[i] = true; else st.place[i] = null; }); },
    mark(item, st) { st.marks = item.cards.map((c, i) => st.place[i] === c.col ? 'right' : 'wrong'); if (st.status === 'miss') item.cards.forEach((c, i) => st.place[i] = c.col); },
    answerText: item => item.columns.map((col, k) => `<b>${esc(col)}:</b> ` + item.cards.filter(c => c.col === k).map(c => esc(c.t)).join(' · ')).join('<br>')
  };

  return { render, newState, complete: (item, st) => TYPES[item.type].complete(item, st) };
})();

/* ---------------- Evidence Hunt: grade the student's passage highlights ---------------- */
FQ.Evidence = (() => {
  const norm = t => String(t).replace(/<[^>]+>/g, '').toLowerCase().replace(/[“”"‘’'(),;:!?.—–-]/g, ' ').replace(/\s+/g, ' ').trim();
  const HL = '.rscroll .w.h1, .rscroll .w.h2, .rscroll .w.h3, .rscroll .w.h4';
  function snap() { return [...document.querySelectorAll(HL)].map(w => w.dataset.w); }
  function targets(item) {
    const out = [];
    const isQuote = t => /^\s*[“"]/.test(FQ.stripHTML(t));
    if (item.evidence) out.push(...item.evidence);
    if (item.type === 'ebsr') item.parts[1].options.filter(o => o.correct).forEach(o => out.push(o.t));
    if ((item.type === 'single' || item.type === 'multi') && item.options) item.options.filter(o => o.correct && isQuote(o.t)).forEach(o => out.push(o.t));
    return out.map(t => { const frags = FQ.stripHTML(t).split(/…|\.\.\./).map(norm).filter(f => f.split(' ').length >= 4).sort((a, b) => b.length - a.length); return frags[0] ? frags[0].split(' ').slice(0, 7).join(' ') : null; }).filter(Boolean);
  }
  function grade(item, st) {
    const T = targets(item); if (!T.length) return null;
    const sents = [...document.querySelectorAll('.rscroll .s')];
    const hitS = sents.filter(s => T.some(f => norm(s.textContent).includes(f)));
    if (!hitS.length) return null;
    const before = new Set(st.hlSnap || []);
    const fresh = [...document.querySelectorAll(HL)].filter(w => !before.has(w.dataset.w));
    const box = (icon, title, txt, cls) => `<div class="evhunt ${cls}"><b>${icon} Evidence Hunt: ${title}</b><span>${txt}</span></div>`;
    if (!fresh.length) return { result: 'none', coins: 0, html: box('🔎', 'no highlight', 'Next time, highlight the sentence that proves your answer <i>before</i> you check it. A bullseye earns +30 🪙.', 'none') };
    if (fresh.some(w => hitS.includes(w.closest('.s')))) return { result: 'hit', coins: 30, html: box('🎯', 'Bullseye! +30', 'Your highlight landed on the exact proof. That’s how strong readers answer.', 'hit') };
    const paras = new Set(hitS.map(s => s.closest('.para')));
    if (fresh.some(w => paras.has(w.closest('.para')))) return { result: 'close', coins: 10, html: box('🟡', 'Close! +10', 'You were in the right paragraph. The proof was a nearby sentence.', 'close') };
    return { result: 'miss', coins: 0, html: box('📍', 'missed the spot', 'The proof was in a different part of the text. Look for the sentence that would prove the answer to a friend.', 'miss') };
  }
  return { snap, grade, targets };
})();
