/* Forward Quest — Writing Studio (Forward Exam short write practice)
   Stage 1 Decode the Prompt → Stage 2 Plan → Stage 3 Draft (+ live coach) → Stage 4 Score It (3-point rubric + model)
   The coach gives an ESTIMATE only; it is not an official score. */
window.FQ = window.FQ || {};

FQ.Studio = (() => {
  const esc = FQ.esc;
  const TRANS = ['first', 'second', 'next', 'then', 'finally', 'also', 'in addition', 'additionally', 'furthermore', 'moreover', 'for example', 'for instance', 'such as', 'because', 'since', 'therefore', 'as a result', 'consequently', 'however', 'although', 'though', 'while it may be true', 'even though', 'on the other hand', 'in contrast', 'instead', 'similarly', 'likewise', 'in fact', 'clearly', 'in conclusion', 'in short', 'overall', 'in the end', 'ultimately', 'to sum up', 'that is why', 'this shows', 'after', 'before', 'during', 'meanwhile', 'suddenly', 'at first', 'later', 'soon', 'eventually', 'just then', 'by the end', 'another', 'most importantly', 'without'];
  const COUNTER = /\b(although|while it may be true|some (people |readers )?(might |may |would )?(argue|think|believe|say|claim)|others (argue|think|believe|say|claim)|opponents|even though|on the other hand|critics)\b/i;
  const CONCL = /\b(in conclusion|in short|overall|clearly|that is why|in the end|ultimately|to sum up|therefore|as you can see|finally|by the end|realized|in summary)\b/i;
  const VAGUE = /\b(good|bad|nice|stuff|things?|a lot|very|really|cool|awesome|kind of|sort of)\b/gi;
  const PASSIVE = /\b(was|were|is|are|been|being|be)\s+\w+(ed|en)\s+by\b/gi;

  function sentencesOf(t) {
    const prot = t.replace(/\s+/g, ' ').replace(/\b(Mr|Mrs|Ms|Dr|St|vs)\./g, '$1§');
    const raw = (prot.match(/[^.!?]+[.!?]+["”’)]*|[^.!?]+$/g) || []).map(s => s.replace(/§/g, '.').trim()).filter(Boolean);
    // a quoted question/exclamation inside a sentence ("…played?” and then lowercase) is not a sentence end
    const out = [];
    raw.forEach(x => { if (out.length && /[?!]["”’]$/.test(out[out.length - 1]) && /^[a-z]/.test(x)) out[out.length - 1] += ' ' + x; else out.push(x); });
    return out;
  }
  function wordsOf(t) { return (t.match(/[A-Za-z’'-]+/g) || []); }

  /* ---------- analyzer ---------- */
  function analyze(text, item) {
    const mode = item.mode;
    const sents = sentencesOf(text), words = wordsOf(text), low = text.toLowerCase();
    const first = (sents[0] || '').toLowerCase(), last = (sents[sents.length - 1] || '').toLowerCase();
    const transFound = TRANS.filter(t => new RegExp('\\b' + t.replace(/ /g, '\\s+') + '\\b', 'i').test(text));
    const kwHits = (item.keywords || []).filter(k => low.includes(k)).length;
    const hasQuote = /[“"][^”"]{3,}[”"]/.test(text);
    const paragraphs = text.trim().split(/\n\s*\n/).filter(p => p.trim()).length;
    const errors = [];
    sents.forEach(s => { if (/^[“"']?[a-z]/.test(s)) errors.push(`Capitalize the first word: “${s.slice(0, 30)}…”`); });
    if (/(^|\s)i(\s|’|')/.test(text)) errors.push('Capitalize the word “I.”');
    if (text.trim() && !/[.!?]["”’)]*\s*$/.test(text.trim())) errors.push('End your last sentence with punctuation.');
    sents.forEach(s => { if (wordsOf(s).length > 45) errors.push(`This sentence may be a run-on (${wordsOf(s).length} words): “${s.slice(0, 30)}…”`); });
    const rep = text.match(/\b(\w+)\s+\1\b/i); if (rep) errors.push(`Repeated word: “${rep[0]}”.`);
    const vague = [...new Set((text.match(VAGUE) || []).map(v => v.toLowerCase()))];
    const passive = (text.match(PASSIVE) || []).length;

    // reasoning after a quote
    let thinReason = false;
    if (hasQuote) {
      const qi = sents.findIndex(s => /[“"]/.test(s));
      const after = sents[qi].split(/[”"]/).slice(-1)[0] || '';        // words after the closing quote, same sentence
      const nx = sents[qi + 1];
      if (wordsOf(after).length < 8 && (!nx || wordsOf(nx).length < 10)) thinReason = true;
    }

    const C = {};
    C.paragraph = { ok: paragraphs <= 1 && words.length >= 80, label: 'One full paragraph', tip: paragraphs > 1 ? 'Keep it to ONE paragraph (no blank lines).' : words.length < 80 ? `Aim for at least 80–120 words (you have ${words.length}).` : '' };
    const claimRx = item.topicRx ? new RegExp(item.topicRx, 'i') : mode === 'argumentative' ? /\b(most important|because|should|best|the key)\b/ : mode === 'informative' ? /\b(creativ\w*|mean\w*)\b/ : /\b([A-Z][a-z]+|I)\b/;
    const claimOk = sents.length > 0 && wordsOf(sents[0]).length >= 10 && (mode === 'narrative' ? claimRx.test(sents[0]) : claimRx.test(first));
    C.claim = { ok: claimOk, label: mode === 'argumentative' ? 'Clear claim in the first sentence' : mode === 'informative' ? 'Topic sentence introduces the topic' : 'Opening establishes the situation & character',
      tip: claimOk ? '' : item.topicTip ? item.topicTip : mode === 'argumentative' ? 'Start with a claim that names the step and says it is MOST important, plus “because…”.' : mode === 'informative' ? 'Start with a topic sentence that says what creativity means and how it helps.' : 'Open by introducing your character and where they are.' };
    C.because = { ok: /\b(because|since|so that|this shows|without|which means)\b/i.test(text), label: 'Explains WHY', tip: 'Add “because…” or “This shows…” to explain WHY.' };
    C.details = { ok: kwHits >= 2 || hasQuote || /\b(for example|for instance|such as)\b/i.test(text), label: 'Specific details', tip: item.detailsTip || (mode === 'argumentative' && item.passageSupport !== false ? 'Add specific details from the passage. Quoting is optional; details in your own words count too.' : 'Add a specific example (“For example, …”).') };
    C.counter = { ok: COUNTER.test(text), label: 'Opposing claim addressed', tip: 'Add an opposing claim: “While some might argue that…, …”' };
    C.transitions = { ok: transFound.length >= 3, label: '3+ transitions', tip: `Use more transitions (found ${transFound.length}): for example, in addition, however, clearly…` };
    C.conclusion = { ok: sents.length >= 3 && CONCL.test(last), label: mode === 'narrative' ? 'Resolution at the end' : 'Concluding statement', tip: mode === 'narrative' ? 'End with a resolution: “Finally, … realized …”' : 'End with a concluding statement: “Clearly, …” / “In short, …”' };
    C.define = { ok: /\b(means?|is the ability|is when|is using|involves)\b/i.test(text), label: 'Says what it MEANS', tip: 'Define it: “Being creative means…”' };
    C.helps = { ok: /\b(help\w*|benefit\w*|useful|improv\w*)\b/i.test(text), label: 'Says how it HELPS', tip: 'Explain how it helps in life: “Creativity helps people…”' };
    C.effect = { ok: /\b(readers?|audience|wants? (them|readers|young)|meant to|so that|effect|as a result)\b/i.test(text), label: 'Effect on the reader', tip: 'Explain what each poem is meant to make readers think, feel, or do.' };
    C.both = { ok: (item.bothRx || []).every(rx => new RegExp(rx, 'i').test(text)), label: 'Uses both texts', tip: 'Discuss BOTH poems (name each poet or poem).' };
    C.dialogue = { ok: hasQuote, label: 'Dialogue / quoted speech', tip: 'Add a line of dialogue in quotation marks.' };
    C.reasoning = { ok: !thinReason, label: 'Reasoning after evidence', tip: 'You included a quote, but the sentence after it is short. Explain HOW the quote proves your claim (12+ words).' };
    C.language = { ok: errors.length === 0, label: 'Conventions', tip: errors[0] || '' };

    // estimates 1–3 by domain (not an official score)
    const clamp = n => Math.max(1, Math.min(3, n));
    const est = {
      intro: claimOk ? (wordsOf(sents[0] || '').length >= 14 ? 3 : 2) : (sents.length ? 1 : 1),
      reasons: clamp(1 + (C.details.ok ? 1 : 0) + (mode === 'argumentative' ? (C.counter.ok && !thinReason ? 1 : 0) : (sents.length >= 5 ? 1 : 0))),
      trans: transFound.length >= 3 ? 3 : transFound.length >= 1 ? 2 : 1,
      concl: C.conclusion.ok ? 3 : sents.length >= 3 ? 2 : 1,
      lang: errors.length === 0 ? 3 : errors.length <= 3 ? 2 : 1
    };
    if (words.length < 40) Object.keys(est).forEach(k => est[k] = Math.min(est[k], 1));
    // filler check: the same word over and over, keyboard mashing (no vowels), or fewer than 2 sentences
    const uniq = new Set(words.map(w => w.toLowerCase())).size, noVowel = words.filter(w => !/[aeiouy]/i.test(w)).length;
    const junk = words.length > 0 && (uniq / words.length < .35 || noVowel / words.length > .3 || sents.length < 2);
    return { words: words.length, sents, transFound, C, est, errors, vague, passive, hasQuote, junk };
  }

  function reqChecks(item, A) {
    const map = { effect: 'effect', both: 'both', reasoning: 'reasoning', paragraph: 'paragraph', because: 'because', claim: 'claim', details: 'details', conclusion: 'conclusion', define: 'define', helps: 'helps', dialogue: 'dialogue', transitions: 'transitions', counter: 'counter' };
    const list = item.reqs.map(r => ({ label: r.label, ok: A.C[map[r.check]] ? A.C[map[r.check]].ok : false, tip: A.C[map[r.check]] ? A.C[map[r.check]].tip : '' }));
    if (item.mode === 'argumentative') { if (!item.reqs.some(r => r.check === 'counter')) list.push({ label: 'Opposing claim (rubric)', ok: A.C.counter.ok, tip: A.C.counter.tip }); if (A.hasQuote) list.push({ label: 'Reasoning after quote', ok: A.C.reasoning.ok, tip: A.C.reasoning.tip }); }
    if (item.mode !== 'narrative') list.push({ label: '3+ transitions', ok: A.C.transitions.ok, tip: A.C.transitions.tip });
    list.push({ label: 'Conventions', ok: A.C.language.ok, tip: A.C.language.tip });
    return list;
  }

  function newState() { return { studio: true, stage: 0, found: new Set(), outline: {}, draft: '', self: {}, status: null, traps: [], startedDraft: null, minutes: 0, awarded: {} }; }

  /* ---------- render ---------- */
  /* Mystery Prompt: deal a random prompt (argumentative / informative / narrative) */
  function effective(item, st) {
    if (!item.mystery) return item;
    const P = FQ.mysteryPrompts[st.mp];
    return Object.assign({}, item, P, { id: item.id, mystery: false, skill: P.skill, standard: P.standard });
  }
  function dealScreen(item, host, ctx) {
    const st = ctx.state;
    host.innerHTML = `<div class="qmeta"><span>${item.label || ''}</span><span>Short Write</span><span>Mystery Prompt</span></div>
      <div class="mystery">
        <h3>🎲 Mystery Prompt</h3>
        <p>On test day you won’t know the mode ahead of time. Deal a card to get your prompt. It could be <b>argumentative</b>, <b>informative</b>, or <b>narrative</b>. You’ll have a 20-minute target clock.</p>
        <div class="mcards">${['❓', '❓', '❓'].map((c, i) => `<div class="mcard" data-i="${i}"><div class="mface">${c}</div></div>`).join('')}</div>
        <button class="btn green big" data-deal>🎴 Deal My Prompt</button>
      </div>`;
    const cards = [...host.querySelectorAll('.mcard')];
    const go = () => {
      host.querySelector('[data-deal]').disabled = true;
      const pick = Math.floor(Math.random() * FQ.mysteryPrompts.length);
      const names = { argumentative: '⚖️ Argument', informative: '💡 Informative', narrative: '📖 Narrative' };
      let n = 0;
      const spin = setInterval(() => {
        cards.forEach((c, i) => c.classList.toggle('lit', i === n % 3));
        n++;
        if (n > 10) {
          clearInterval(spin);
          const card = cards[pick];
          cards.forEach(c => c.classList.remove('lit'));
          card.classList.add('flip');
          card.querySelector('.mface').textContent = names[FQ.mysteryPrompts[pick].mode];
          setTimeout(() => { st.mp = pick; st.target = 20; render(item, host, ctx); }, 700);
        }
      }, 90);
    };
    host.querySelector('[data-deal]').onclick = go;
    cards.forEach(c => c.onclick = go);
  }

  function render(item0, host, ctx) {
    const st = ctx.state;
    if (!st.studio) Object.assign(st, newState());
    if (item0.mystery && st.mp == null) return dealScreen(item0, host, ctx);
    const item = effective(item0, st);
    if (item0.mystery && !item.label) item.label = item0.label;
    const done = ['ok', 'half', 'miss'].includes(st.status);
    const stages = [['📋', 'Decode'], ['🧱', 'Plan'], ['✍️', 'Draft'], ['📏', 'Score It']];
    host.innerHTML = `<div class="qmeta"><span>${item.label}</span><span>${esc(item.skill)}</span>${item.bonus ? '<span class="bonus">★ Bonus Challenge</span>' : ''}</div>
      <div class="wstages">${stages.map(([ic, n], i) => `<button class="wst ${st.stage === i ? 'on' : ''} ${i < st.stage || done ? 'done' : ''}" data-st="${i}">${ic} ${i + 1}. ${n}</button>`).join('')}</div>
      <div class="wbody"></div>`;
    host.querySelectorAll('[data-st]').forEach(b => b.onclick = () => {
      const ta = host.querySelector('.draftbox'); if (ta) st.draft = ta.value;
      if (+b.dataset.st === 3 && !done) { const A0 = analyze(st.draft || '', item); if (A0.words < 30 || A0.junk) { FQ.toast('Write your paragraph first (at least 30 real words), then score it.'); return; } }
      st.stage = +b.dataset.st; render(item0, host, ctx);
    });
    const body = host.querySelector('.wbody');
    if (item0.mystery && !st.draft && st.stage === 0) { const rb = document.createElement('button'); rb.className = 'btn white small redeal'; rb.textContent = '🔄 Deal a different prompt'; rb.onclick = () => { const keep = st.mp; st.found = new Set(); st.outline = {}; do { st.mp = Math.floor(Math.random() * FQ.mysteryPrompts.length); } while (st.mp === keep && FQ.mysteryPrompts.length > 1); render(item0, host, ctx); }; host.querySelector('.wstages').after(rb); }
    [decode, plan, draft, score][st.stage](item, st, body, ctx, () => render(item0, host, ctx));
  }

  function bonusOnce(st, key, n, anchor, ctx) { if (st.awarded[key]) return; st.awarded[key] = true; ctx.award(n, anchor, '', 'writing'); }

  /* Stage 1: Decode the prompt */
  function decode(item, st, body, ctx, rerender) {
    let plain = FQ.stripHTML(item.stem.replace(/<br\s*\/?>/g, '\n'));
    let html = esc(plain);
    item.reqs.forEach((r, i) => {
      const p = esc(FQ.stripHTML(r.phrase));
      const idx = html.indexOf(p);
      if (idx >= 0) html = html.slice(0, idx) + `<span class="job ${st.found.has(i) ? 'found' : ''}" data-r="${i}">${p}</span>` + html.slice(idx + p.length);
    });
    html = html.replace(/\n/g, '<br>');
    const all = st.found.size === item.reqs.length;
    body.innerHTML = `<div class="mini" style="background:#fffbea"><b class="h" style="color:#8a5a00">📋 Decode the Prompt</b>On test day there is <b>no checklist</b> — the prompt IS the checklist. Click every phrase that tells you a <b>job</b> to do.</div>
      <div class="promptbox rd">${html}</div>
      <h4 class="wh">My Checklist (${st.found.size}/${item.reqs.length})</h4>
      <div class="jobs">${item.reqs.map((r, i) => `<span class="jobchip ${st.found.has(i) ? 'on' : ''}">${st.found.has(i) ? '✅' : '⬜'} ${st.found.has(i) ? esc(r.label) : '???'}</span>`).join('')}</div>
      <div class="submitbar"><button class="btn small white" data-hint>💡 Show me one</button><button class="btn purple" data-next ${all ? '' : 'disabled'}>Next: Plan ▶</button></div>`;
    body.querySelectorAll('.job').forEach(j => j.onclick = e => {
      st.found.add(+j.dataset.r);
      if (st.found.size === item.reqs.length) bonusOnce(st, 'decode', 50, e.target, ctx);
      rerender();
    });
    body.querySelector('[data-hint]').onclick = () => { const i = item.reqs.findIndex((r, k) => !st.found.has(k)); if (i >= 0) { const j = body.querySelector(`.job[data-r="${i}"]`); j.classList.add('peek'); setTimeout(() => j.classList.remove('peek'), 1600); } };
    body.querySelector('[data-next]').onclick = () => { st.stage = 1; rerender(); };
  }

  /* Stage 2: Plan */
  function plan(item, st, body, ctx, rerender) {
    const O = item.outline || FQ.outlines[item.mode];
    body.innerHTML = `<div class="promptbox small rd">${item.stem}</div><div class="mini"><b class="h">🧱 Plan Your Paragraph</b>Fill each box with a sentence or two. Tap a sentence starter to use it.${ctx.reader ? ' Select words in the passage (or highlight them), then press <b>💬 Insert Quote</b>.' : ''}</div>
      ${O.map(f => `<div class="ofield"><label><b>${esc(f.label)}</b> <small>${esc(f.help)}</small></label>
        <div class="frames">${f.frames.map((fr, i) => `<button class="frame-btn" data-f="${f.k}" data-i="${i}">${esc(fr)}</button>`).join('')}${f.quote && ctx.reader ? `<button class="frame-btn q" data-q="${f.k}">💬 Insert Quote</button>` : ''}</div>
        <textarea data-k="${f.k}" rows="2" spellcheck="false">${esc(st.outline[f.k] || '')}</textarea></div>`).join('')}
      <div class="submitbar"><button class="btn white small" data-back>◀ Decode</button><button class="btn green" data-build>Build My Paragraph ▶</button></div>`;
    body.querySelectorAll('textarea').forEach(t => t.oninput = () => { st.outline[t.dataset.k] = t.value; });
    body.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
      const f = O.find(x => x.k === b.dataset.f), t = body.querySelector(`textarea[data-k="${f.k}"]`);
      t.value = (t.value ? t.value.trim() + ' ' : '') + f.frames[+b.dataset.i]; st.outline[f.k] = t.value;
      const p = t.value.indexOf('___'); t.focus(); if (p >= 0) t.setSelectionRange(p, p + 3);
    });
    body.querySelectorAll('[data-q]').forEach(b => b.onmousedown = e => e.preventDefault());
    body.querySelectorAll('[data-q]').forEach(b => b.onclick = () => {
      const q = (ctx.reader.getQuote() || '').replace(/^[\s“”"‘’']+|[\s“”"‘’',;:]+$/g, '');
      if (!q) { FQ.toast('First select or highlight words in the passage, then press Insert Quote.'); return; }
      const t = body.querySelector(`textarea[data-k="${b.dataset.q}"]`);
      const ins = `“${q}”`;
      const p = t.value.indexOf('“___.”') >= 0 ? t.value.indexOf('“___.”') : -1;
      t.value = p >= 0 ? t.value.replace('“___.”', ins + '.') : (t.value ? t.value.trim() + ' ' : '') + ins;
      st.outline[b.dataset.q] = t.value;
    });
    body.querySelector('[data-back]').onclick = () => { st.stage = 0; rerender(); };
    body.querySelector('[data-build]').onclick = e => {
      const filled = O.filter(f => (st.outline[f.k] || '').trim()).length;
      if (filled < O.length - 1) { FQ.toast(`Fill in at least ${O.length - 1} of the ${O.length} boxes first.`); return; }
      const combined = O.map(f => (st.outline[f.k] || '').trim()).filter(Boolean).map(s => /[.!?]["”’]?$/.test(s) ? s : s + '.').join(' ');
      if (st.draft.trim() && !confirm('Replace your current draft with your plan?')) { st.stage = 2; rerender(); return; }
      st.draft = combined; bonusOnce(st, 'plan', 50, e.target, ctx);
      st.stage = 2; rerender();
    };
  }

  /* Stage 3: Draft + live coach */
  function draft(item, st, body, ctx, rerender) {
    if (!st.startedDraft) st.startedDraft = Date.now();
    body.innerHTML = `<div class="promptbox small rd hlable">${item.stem}</div>
      <div class="drafthead"><span class="wc">0 words</span><span class="tm">⏱ 0:00</span><span class="selcount">Aim for one paragraph, 10–20 minutes</span></div>
      <textarea class="draftbox" spellcheck="false" placeholder="Write your paragraph here…">${esc(st.draft)}</textarea>
      <div class="coach"></div>
      <div class="submitbar"><button class="btn white small" data-back>◀ Plan</button><button class="btn green" data-next>Score It ▶</button></div>`;
    const ta = body.querySelector('.draftbox'), coach = body.querySelector('.coach');
    const upd = () => {
      st.draft = ta.value;
      const A = analyze(ta.value, item);
      body.querySelector('.wc').textContent = `${A.words} words · ${A.sents.length} sentences`;
      const list = reqChecks(item, A);
      const tips = list.filter(x => !x.ok && x.tip).slice(0, 3).map(x => x.tip);
      if (A.vague.length) tips.push(`Vague word${A.vague.length > 1 ? 's' : ''}: ${A.vague.slice(0, 4).map(v => `“${v}”`).join(', ')}. Swap for something more precise.`);
      if (A.passive) tips.push('You may have a passive-voice sentence (“…was ___ed by…”). Try active voice for punchier writing.');
      coach.innerHTML = `<h4 class="wh">🤖 Live Coach</h4><div class="checks">${list.map(x => `<span class="ck ${x.ok ? 'ok' : ''}">${x.ok ? '✅' : '⬜'} ${esc(x.label)}</span>`).join('')}</div>
        ${tips.length && A.words ? `<ul class="tips">${tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : A.words ? '<p class="selcount">Looking strong! Move on to Score It. ✨</p>' : ''}
        ${A.transFound.length ? `<div class="selcount">Transitions found: ${A.transFound.map(esc).join(', ')}</div>` : ''}`;
    };
    let tmr = null; ta.oninput = () => { clearTimeout(tmr); tmr = setTimeout(upd, 250); };
    upd();
    const clock = setInterval(() => {
      if (!body.isConnected) { clearInterval(clock); return; }
      const s = Math.floor((Date.now() - st.startedDraft) / 1000); st.minutes = Math.round(s / 6) / 10;
      const tm = body.querySelector('.tm'); tm.textContent = `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}${st.target ? ` / ${st.target}:00` : ''}`; tm.classList.toggle('warn', s >= 15 * 60 && s < 20 * 60); tm.classList.toggle('over', s >= 20 * 60);
    }, 1000);
    body.querySelector('[data-back]').onclick = () => { st.draft = ta.value; st.stage = 1; rerender(); };
    body.querySelector('[data-next]').onclick = () => {
      st.draft = ta.value;
      const A0 = analyze(st.draft, item);
      if (A0.words < 30) { FQ.toast('Write a little more before scoring (at least 30 words).'); return; }
      if (A0.junk) { if (FQ.Pace) FQ.Pace.bump('j'); FQ.toast('🛑 That doesn’t look like a real paragraph yet. Write at least 2 real sentences that answer the prompt.', 4500); return; }
      st.stage = 3; rerender();
    };
  }

  /* Stage 4: Score it — rubric self-check + model comparison */
  function score(item, st, body, ctx, rerender) {
    const A = analyze(st.draft, item);
    const R = FQ.rubrics[item.mode];
    const done = ['ok', 'half', 'miss'].includes(st.status);
    const hlTrans = txt => { let h = esc(txt); A.transFound.concat(['while some might argue', 'in fact']).forEach(t => { h = h.replace(new RegExp('\\b(' + t.replace(/ /g, '\\s+') + ')\\b', 'gi'), '<mark class="tr">$1</mark>'); }); return h; };
    const dom = { intro: ['#8b5cf6', 'Introduction'], reasons: ['#22c55e', 'Reasons / Details'], counter: ['#ef4444', 'Opposing Claim'], trans: ['#f59e0b', 'Transitions'], concl: ['#0ea5e9', 'Conclusion'] };
    body.innerHTML = `<div class="mini"><b class="h">📏 Score It with the real Forward rubric</b>Score yourself honestly with DPI’s Grade 8 rubric. After you submit, compare your paragraph to a 3-point model. The coach’s estimate is only a second opinion, not an official score.</div>
      <div class="promptbox small rd">${item.stem}</div>
      <div class="compare">
        <div class="cmpcol"><h4 class="wh">📝 My Paragraph <small>(${A.words} words)</small></h4><div class="mypara">${hlTrans(st.draft)}</div></div>
        <div class="cmpcol"><h4 class="wh">⭐ 3-Point Model</h4>${done ? `<div class="model">${item.exemplar.map(([t, d]) => `<span class="seg" style="--dc:${dom[d][0]}" title="${dom[d][1]}">${esc(t)}</span>`).join('')}</div>
          <div class="legend">${Object.values(dom).map(([c, n]) => `<span style="--dc:${c}">${n}</span>`).join('')}</div>` : '<div class="pc-lockmodel">🔒 The model opens after you submit.<br>Score your own paragraph first, then compare.</div>'}</div>
      </div>
      <div class="rubric-real"><div class="rr-title">📏 ${R.title} <small>Wisconsin DPI Forward Exam · scored 0–3 · click the box that best matches your paragraph in each row</small></div>
      <table class="rr"><tr><th></th><th class="p3">3 Points</th><th class="p2">2 Points</th><th class="p1">1 Point</th></tr>
        <tr class="focus"><td><b>Focus</b></td>${R.focus.map(f => `<td>${f} The response:</td>`).join('')}</tr>
        ${R.rows.map(([k, name, ...d]) => `<tr><td><b>${name}</b><div class="coachpill">🤖 coach: ${A.est[k]}</div></td>${d.map((txt, j) => { const n = 3 - j; return `<td class="cell ${st.self[k] === n ? 'mine' : ''} ${A.est[k] === n ? 'coach' : ''}" data-k="${k}" data-n="${n}" ${done ? '' : 'role="button" tabindex="0"'}>• ${txt}</td>`; }).join('')}</tr>`).join('')}
      </table><div class="selcount">Purple outline = your rating · 🤖 dashed = coach estimate (not an official score)</div></div>
      <div class="fbwrap">${st.feedback || ''}</div>
      <div class="submitbar">${done ? `<button class="btn white small st-copy" data-copypara>📋 Copy my paragraph to turn in</button><button class="btn green" data-nextq>${ctx.isLast ? '🏁 Finish Practice' : 'Next Question ▶'}</button>` : `<button class="btn white small" data-back>◀ Revise Draft</button><button class="btn purple" data-submit ${R.rows.every(([k]) => st.self[k]) ? '' : 'disabled'}>✔ Submit My Writing</button><span class="selcount">${R.rows.filter(([k]) => st.self[k]).length}/${R.rows.length} rows rated</span>`}</div>`;
    if (!done) body.querySelectorAll('.rr .cell').forEach(c => { const f = () => { st.self[c.dataset.k] = +c.dataset.n; rerender(); }; c.onclick = f; c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });
    const back = body.querySelector('[data-back]'); if (back) back.onclick = () => { st.stage = 2; rerender(); };
    const nq = body.querySelector('[data-nextq]'); if (nq) nq.onclick = () => ctx.next();
    const cp = body.querySelector('[data-copypara]'); if (cp) cp.onclick = () => copyPara(item, st);
    const sb = body.querySelector('[data-submit]');
    if (sb) sb.onclick = e => {
      if (A.junk) { if (FQ.Pace) FQ.Pace.bump('j'); const fw = body.querySelector('.fbwrap'); fw.innerHTML = '<div class="fb bad"><h4>🛑 Not a real paragraph yet</h4><div class="why">Write at least 2 real sentences that answer the prompt, with no repeated filler. Press <b>◀ Revise Draft</b> to fix it.</div></div>'; fw.scrollIntoView({ block: 'nearest' }); return; }
      const estAvg = R.rows.reduce((s, [k]) => s + A.est[k], 0) / R.rows.length;
      const selfAvg = R.rows.reduce((s, [k]) => s + st.self[k], 0) / R.rows.length;
      st.status = estAvg >= 2.6 ? 'ok' : estAvg >= 2 ? 'half' : 'miss';
      st.writing = { text: st.draft, words: A.words, minutes: st.minutes, est: { ...A.est }, self: { ...st.self }, mode: item.mode };
      const coins = Math.round((150 + estAvg * 50) * Math.min(1, A.words / 80));   // full coins start at 80 words
      ctx.award(coins, e.target, '', 'writing');
      const weak = R.rows.filter(([k]) => A.est[k] < 3).map(([k, n]) => n);
      const overall = n => Math.max(1, Math.round(n));
      const gap = Math.round((selfAvg - estAvg) * 10) / 10;
      st.feedback = `<div class="fb ${st.status === 'ok' ? 'good' : 'bad'}"><h4>✍️ Writing submitted! +${coins} 🪙</h4>
        ${A.words < 80 ? `<div class="why">📏 Full coins start at 80 words. You wrote ${A.words}.</div>` : ''}
        <div class="why">Overall (best fit on the 0–3 scale): coach estimate <b>${overall(estAvg)} / 3</b> · your rating <b>${overall(selfAvg)} / 3</b>${gap >= 0.8 ? ' — you rated yourself higher than the coach. Compare your paragraph to the model again!' : ''}</div>
        ${weak.length ? `<div class="mini"><b class="h">🎯 Next time, focus on</b>${weak.join(' · ')}</div>` : '<div class="why">🌟 Every domain looks strong. That’s a 3-point paragraph shape!</div>'}
        <div class="mini" style="background:#f5f3ff"><b class="h" style="color:var(--purple)">📘 Remember</b>${item.lesson}</div></div>`;
      ctx.record(item, st);
      rerender();
    };
  }

  /* 📋 Copy my paragraph: the text plus a short header, so the teacher can read writing done on any computer */
  function paraText(item, st, lesson) {
    const w = st.writing || { text: st.draft, words: analyze(st.draft, item).words }, L = lesson || (FQ.run && FQ.run.lesson), R = FQ.rubrics[item.mode];
    const avg = o => o ? Math.max(1, Math.round(R.rows.reduce((s, [k]) => s + (o[k] || 0), 0) / R.rows.length)) : '?';
    const when = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    return [`${FQ.state.player || 'Student'} · Forward Quest · ${L ? (L.day ? 'Day ' + L.day.n : (L.writeDay ? 'Writing Day ' : 'Session ') + L.num) + ' · ' + L.title : 'Short write'} · ${when}`,
      `Prompt: ${FQ.stripHTML(item.stem.replace(/<\/(p|div|li|h\d)>|<br\s*\/?>/gi, ' $&')).replace(/\s+/g, ' ').trim()}`,
      `${w.words} words · my rating ${avg(w.self)}/3 · coach estimate ${avg(w.est)}/3 (not an official score)`,
      '', w.text.trim()].join('\n');
  }
  function copyPara(item, st, lesson) {
    const txt = paraText(item, st, lesson);
    const fallback = () => {   // no clipboard access: show the text so the student can select and copy it
      const back = document.createElement('div'); back.className = 'modal-back';
      back.innerHTML = `<div class="modal"><div class="mhead"><h2>📋 Copy your paragraph</h2><button class="btn small white x" data-close>✕</button></div><p>Select all the text below (Ctrl + A), then copy it (Ctrl + C).</p><textarea class="st-copybox" readonly rows="12"></textarea></div>`;
      back.querySelector('textarea').value = txt; document.body.appendChild(back);
      const ta = back.querySelector('textarea'); ta.focus(); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }   // older copy method: works in more browsers
      if (ok) back.querySelector('p').innerHTML = '✅ <b>Copied!</b> Paste it wherever your teacher asks (Ctrl + V). If it didn’t paste, select the text below and copy it again.';
      back.onclick = e => { if (e.target === back || e.target.closest('[data-close]')) back.remove(); };
    };
    const done = () => FQ.toast('📋 Copied! Paste it wherever your teacher asks (Ctrl + V).');
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, fallback);
    else fallback();
  }

  /* Study Vault → ✍️ My Paragraphs: every submitted paragraph saved on this computer, each with a copy button */
  function saved() {
    const out = [];
    FQ.lessons.forEach(L => { const r = FQ.state.results && FQ.state.results[L.id]; if (!r) return;
      Object.values(r.items || {}).forEach(x => { if (!x.writing || !x.writing.text) return;
        let item = L.items.find(i => i.id === x.id); if (!item) return;
        if (item.mystery && FQ.mysteryPrompts) { const P = FQ.mysteryPrompts.find(p => p.mode === x.writing.mode); if (P) item = Object.assign({}, item, P, { id: item.id, mystery: false }); }
        out.push({ L, item, st: { writing: x.writing } }); }); });
    return out;
  }
  function myWritingHTML() {
    const list = saved();
    return `<div class="panel"><h3 class="rh">✍️ My Paragraphs</h3>
      <p class="selcount">Every short write you submitted on this computer. Press 📋 to copy one and paste it wherever your teacher asks.</p>
      ${list.length ? list.map((x, k) => `<div class="st-saved"><div class="st-shead"><b>${x.L.icon} ${x.L.writeDay ? 'Writing Day' : 'Session'} ${x.L.num}: ${esc(x.L.title)}</b><span class="selcount">${x.st.writing.words} words</span><button class="btn white small" data-copysaved="${k}">📋 Copy</button></div><p class="st-stext">${esc(x.st.writing.text)}</p></div>`).join('')
        : '<p>No paragraphs yet. Finish a Writing Day short write and it will show up here.</p>'}</div>`;
  }
  function bindMyWriting(root) {
    const list = saved();
    root.querySelectorAll('[data-copysaved]').forEach(b => b.onclick = () => { const x = list[+b.dataset.copysaved]; if (x) copyPara(x.item, x.st, x.L); });
  }

  return { render, newState, analyze, paraText, myWritingHTML, bindMyWriting };
})();
