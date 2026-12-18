/* Forward Quest — PARAGRAPH SURGEON: a 3-minute writing mini-game.
   Repair a weak paragraph in four operations: put sentences in order, add the missing transition,
   replace a vague word, and pick the quote that supports the claim. Teacher-made paragraphs. */
window.FQ = window.FQ || {};

FQ.surgeryCases = [
  { id: 'phones', mode: 'Argument', title: 'Phones at Lunch',
    s: ['Our school should not ban phones during lunch, because lunch is students’ only free time to connect with family.',
        'Many students use lunch to text a parent about stuff like rides or after-school plans.',
        '___, a phone can help in an emergency, since students can reach help quickly.',
        'While some argue that phones distract students from talking to friends, many students use phones to share videos and plan activities together.',
        'Clearly, allowing phones at lunch respects students’ time and keeps families connected.'],
    blank: { at: 2, options: ['In addition', 'However', 'For example', 'In contrast'], c: 0, why: 'This sentence adds a second reason, so it needs an addition transition.' },
    vague: { at: 1, word: 'stuff', options: ['details', 'stuff', 'things', 'junk'], c: 0, why: '“Details” is specific; “stuff” and “things” are vague.' },
    evid: { claim: 'Phones can help students stay safe.', quotes: ['“During last spring’s fire drill, students used their phones to let parents know they were safe.”', '“Phones come in many colors and sizes.”', '“Some students prefer tablets for reading.”'], c: 0, why: 'Only the fire-drill example is about safety. The others are true-sounding but off topic.' } },
  { id: 'honey', mode: 'Informative', title: 'How Bees Make Honey',
    s: ['Honeybees turn flower nectar into honey through a careful team process.',
        'First, worker bees collect nectar from flowers and store it in a special stomach called a honey stomach.',
        '___, they pass the nectar to other bees in the hive, who chew it and add enzymes.',
        'Next, the bees spread the nectar into wax cells and fan it with their wings so the extra water evaporates.',
        'Finally, they seal each cell with a wax cap to keep the honey fresh.',
        'In short, honey is the result of a lot of bees working together.'],
    blank: { at: 2, options: ['Back at the hive', 'However', 'On the other hand', 'In conclusion'], c: 0, why: '“Back at the hive” moves the reader to the next place and time in the process.' },
    vague: { at: 5, word: 'a lot of', options: ['thousands of', 'a lot of', 'some', 'tons of'], c: 0, why: '“Thousands of” is exact and formal; “a lot of” and “tons of” are vague or casual.' },
    evid: { claim: 'Bees remove water from nectar to make honey.', quotes: ['“Bees fan their wings over the cells, which helps the extra water evaporate.”', '“Bees can see some colors that humans cannot.”', '“People have eaten honey for thousands of years.”'], c: 0, why: 'Only the fanning quote explains how water is removed.' } },
  { id: 'puppy', mode: 'Narrative', title: 'The Puppy Under the Bleachers',
    s: ['When Maya heard a whimper behind the gym, she found a muddy puppy shivering under the bleachers.',
        '“Hey, buddy,” she whispered, holding out half of her granola bar.',
        '___, the puppy crept forward and licked the crumbs from her hand.',
        'Maya noticed a thing on its collar with a phone number.',
        'That evening, a grateful family arrived to take their puppy home, and Maya realized that one small kindness can matter a lot.'],
    blank: { at: 2, options: ['Slowly', 'However', 'For example', 'In conclusion'], c: 0, why: '“Slowly” shows how and when the action happens. It fits the story’s sequence.' },
    vague: { at: 3, word: 'thing', options: ['tag', 'thing', 'item', 'object'], c: 0, why: '“Tag” names exactly what is on the collar.' },
    evid: { claim: 'Maya is kind.', quotes: ['“she whispered, holding out half of her granola bar”', '“she heard a whimper behind the gym”', '“a tag on its collar with a phone number”'], c: 0, why: 'Sharing her food is the action that shows kindness.' } },
  { id: 'skate', mode: 'Argument', title: 'A Skate Park for Our Town',
    s: ['Our town should build a skate park because it would give teens a safe place to exercise.',
        'Right now, many skaters ride in parking lots where cars come and go.',
        'A skate park would also bring families together, since younger kids could watch and learn.',
        '___ some residents worry about noise, the park could be built near the baseball fields, far from homes.',
        'For these reasons, a skate park is a good investment in our community.'],
    blank: { at: 3, options: ['Although', 'Because', 'For example', 'Finally'], c: 0, why: '“Although” introduces the opposing claim (noise) before answering it.' },
    vague: { at: 4, word: 'good', options: ['smart', 'good', 'nice', 'okay'], c: 0, why: '“Smart investment” tells WHY it is good: it pays off.' },
    evid: { claim: 'Skating in parking lots is unsafe.', quotes: ['“Last month, a driver backing out of a space nearly hit a skater.”', '“Skateboarding became popular in the 1960s.”', '“The baseball fields have new lights.”'], c: 0, why: 'Only the near-accident shows the danger.' } },
  { id: 'sleep', mode: 'Informative', title: 'Why Sleep Matters',
    s: ['Sleep is one of the most important things for a teenager’s health and learning.',
        'Sleep experts recommend that teens get eight to ten hours of sleep each night.',
        'Without enough sleep, the brain cannot store new learning as well.',
        '___, students who sleep too little often have trouble focusing in class.',
        'Overall, a regular bedtime is a simple way to feel and learn better.'],
    blank: { at: 3, options: ['In addition', 'However', 'For example', 'In contrast'], c: 0, why: 'This sentence adds another effect of too little sleep.' },
    vague: { at: 0, word: 'things', options: ['habits', 'things', 'stuff', 'deals'], c: 0, why: '“Habits” is precise: sleep is something you do every day.' },
    evid: { claim: 'Teens need about eight to ten hours of sleep.', quotes: ['“The American Academy of Sleep Medicine recommends 8 to 10 hours of sleep for teens ages 13 to 18.”', '“Many people drink warm milk before bed.”', '“Some animals sleep standing up.”'], c: 0, why: 'It is the only quote with the hours, from an expert source.' } },
  { id: 'tryout', mode: 'Narrative', title: 'The Tryout',
    s: ['Jalen’s hands shook as he stepped onto the court for basketball tryouts.',
        'On his first shot, the ball bounced off the rim and rolled toward the bleachers.',
        '___, he remembered his coach’s advice: “Breathe, then follow through.”',
        'He took a deep breath, bent his knees, and did good on the next three shots.',
        'When the list was posted the next day, Jalen grinned at his name near the top.'],
    blank: { at: 2, options: ['Just then', 'For example', 'In conclusion', 'Similarly'], c: 0, why: '“Just then” moves the story forward in time.' },
    vague: { at: 3, word: 'did good on', options: ['swished', 'did good on', 'got', 'did'], c: 0, why: '“Swished” shows exactly what happened and sounds better.' },
    evid: { claim: 'Jalen is nervous at first.', quotes: ['“Jalen’s hands shook as he stepped onto the court”', '“the list was posted the next day”', '“the ball … rolled toward the bleachers”'], c: 0, why: 'Shaking hands show nerves; the others are events, not feelings.' } }
];

FQ.renderSurgeon = arg => {
  const main = document.getElementById('main'), S = FQ.ensureState().surgeon;
  const cases = FQ.surgeryCases;
  if (!arg) {
    main.innerHTML = `<div class="page"><h1 class="page-title">🩺 Paragraph Surgeon</h1>
      <p class="page-sub">Each “patient” is a weak paragraph. Fix it in four operations: <b>order</b> the sentences, add the missing <b>transition</b>, replace a <b>vague word</b>, and choose the <b>evidence</b> that supports the claim. About 3 minutes each.</p>
      <div class="surg-grid">${cases.map(c => `<button class="surg-card" data-case="${c.id}"><span class="sc-mode">${c.mode}</span><span class="sc-e">${{ Argument: '⚖️', Informative: '💡', Narrative: '📖' }[c.mode]}</span><b>${FQ.esc(c.title)}</b><span class="sc-best">${S.best[c.id] != null ? '❤️'.repeat(S.best[c.id]) + '🤍'.repeat(4 - S.best[c.id]) : 'Not operated yet'}</span></button>`).join('')}</div></div>`;
    main.querySelectorAll('[data-case]').forEach(b => b.onclick = () => go('surgeon', b.dataset.case));
    return;
  }
  const C = cases.find(c => c.id === arg); if (!C) return go('surgeon');
  const repeat = S.best[C.id] != null, pay = n => repeat ? Math.round(n / 2) : n;
  const order = FQ.shuffle(C.s.map((t, i) => i)); while (order.every((v, i) => v === i)) order.reverse();
  const st = { step: 0, tries: 0, vitals: 0, order, chose: {} };
  const shown = i => { let t = FQ.esc(C.s[i]); if (st.step > 1 && i === C.blank.at) t = t.replace('___', `<b class="fixed">${FQ.esc(C.blank.options[C.blank.c])}</b>`); else t = t.replace('___', '<span class="blank">___</span>');
    if (i === C.vague.at) t = st.step > 2 ? t.replace(FQ.esc(C.vague.word), `<b class="fixed">${FQ.esc(C.vague.options[C.vague.c])}</b>`) : t.replace(FQ.esc(C.vague.word), `<mark class="vague">${FQ.esc(C.vague.word)}</mark>`);
    return t; };
  const steps = ['Order', 'Transition', 'Precise Word', 'Evidence'];
  function frame(inner) {
    main.innerHTML = `<div class="surgery"><div class="surg-head"><button class="btn small ghost" data-back>◀ Patients</button><h1>🩺 ${FQ.esc(C.title)} <small>${C.mode}</small></h1>
      <div class="monitor" aria-hidden="true"><svg viewBox="0 0 200 40" preserveAspectRatio="none"><path d="M0 20 H60 L70 5 L80 35 L90 20 H130 L138 10 L146 30 L152 20 H200"/></svg></div>
      <div class="vitals" aria-label="Vitals ${st.vitals} of 4">${'❤️'.repeat(st.vitals)}${'🤍'.repeat(Math.max(0, Math.min(st.step, 4) - st.vitals))}${'⚪'.repeat(Math.max(0, 4 - Math.min(st.step, 4)))}</div></div>
      <div class="surg-steps">${steps.map((n, i) => `<span class="${i < st.step ? 'done' : i === st.step ? 'on' : ''}">${i < st.step ? '✅ ' : i + 1 + '. '}${n}</span>`).join('')}</div>
      <div class="surg-body">${inner}</div></div>`;
    main.querySelector('[data-back]').onclick = () => go('surgeon');
  }
  function result(ok, why, next) {
    const fb = main.querySelector('.surg-fb');
    fb.innerHTML = `<b>${ok ? (st.tries === 0 ? `💚 Clean operation! +${pay(40)} 🪙` : `💛 Fixed on the second try. +${pay(15)} 🪙`) : '🩹 Here’s the fix.'}</b> ${FQ.esc(why)} <button class="btn small green" data-next>Next ▶</button>`;
    fb.className = 'surg-fb ' + (ok ? 'good' : 'bad');
    FQ.say && FQ.say((ok ? 'Correct. ' : 'Here is the fix. ') + why);
    fb.querySelector('[data-next]').onclick = next; fb.querySelector('[data-next]').focus();
  }
  // the whole paragraph, with the sentence being fixed marked: a transition only makes sense next to its neighbors
  const para = at => `<div class="healed">${C.s.map((t, i) => i === at ? `<span class="surg-at">${shown(i)}</span>` : shown(i)).join(' ')}</div>`;
  function choose(title, prompt, options, c, why) {
    const opts = FQ.shuffle(options.map((t, i) => ({ t, ok: i === c })));
    frame(`<div class="op"><h3>${title}</h3><div class="op-prompt">${prompt}</div>
      <div class="gym-opts">${opts.map((o, i) => `<button class="gym-o" data-o="${i}">${FQ.esc(o.t)}</button>`).join('')}</div><div class="surg-fb" role="status"></div></div>`);
    main.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
      const o = opts[+b.dataset.o];
      if (o.ok) { main.querySelectorAll('[data-o]').forEach(x => x.disabled = true); b.classList.add('right'); if (st.tries === 0) st.vitals++; award(pay(st.tries === 0 ? 40 : 15), b, '', 'surgeon'); result(true, why, advance); }
      else if (st.tries === 0) { st.tries = 1; b.classList.add('wrong'); b.disabled = true; FQ.toast('Not quite. Try once more!'); }
      else { main.querySelectorAll('[data-o]').forEach((x, k) => { x.disabled = true; if (opts[k].ok) x.classList.add('right'); }); b.classList.add('wrong'); result(false, why, advance); }
    });
  }
  function advance() { st.step++; st.tries = 0; draw(); }
  function draw() {
    if (st.step === 0) {
      frame(`<div class="op"><h3>Operation 1: Put the sentences in order</h3><p class="selcount">Use ▲ ▼ to move sentences. A strong paragraph opens with the claim or topic, builds with details, and ends with a conclusion or resolution. (You’ll fill in the blank next.)</p>
        <ol class="sortlist">${st.order.map((i, k) => `<li><span class="stxt">${shown(i)}</span><span class="mv"><button data-up="${k}" aria-label="Move up" ${k === 0 ? 'disabled' : ''}>▲</button><button data-dn="${k}" aria-label="Move down" ${k === st.order.length - 1 ? 'disabled' : ''}>▼</button></span></li>`).join('')}</ol>
        <div class="submitbar"><button class="btn purple" data-check>✔ Check Order</button></div><div class="surg-fb" role="status"></div></div>`);
      const mv = (k, d) => { const o = st.order; [o[k], o[k + d]] = [o[k + d], o[k]]; draw(); const b = main.querySelector(`[data-${d < 0 ? 'up' : 'dn'}="${k + d}"]`) || main.querySelector(`[data-up="${k + d}"],[data-dn="${k + d}"]`); b && b.focus(); };
      main.querySelectorAll('[data-up]').forEach(b => b.onclick = () => mv(+b.dataset.up, -1));
      main.querySelectorAll('[data-dn]').forEach(b => b.onclick = () => mv(+b.dataset.dn, 1));
      main.querySelector('[data-check]').onclick = () => {
        const ok = st.order.every((v, i) => v === i);
        const lis = main.querySelectorAll('.sortlist li'); lis.forEach((li, k) => li.classList.toggle('in', st.order[k] === k));
        if (ok) { if (st.tries === 0) st.vitals++; award(pay(st.tries === 0 ? 40 : 15), main.querySelector('[data-check]'), '', 'surgeon'); main.querySelector('[data-check]').disabled = true; result(true, 'The paragraph now flows from claim or topic, to details, to a strong ending.', advance); }
        else if (st.tries === 0) { st.tries = 1; FQ.toast('Some sentences are out of place (green ones are right). Try again!'); }
        else { st.order = C.s.map((t, i) => i); draw(); result(false, 'Opening idea first, details in a logical order, conclusion or resolution last.', advance); }
      };
    } else if (st.step === 1) {
      choose('Operation 2: Add the missing transition', `${para(C.blank.at)}<p class="selcount">Read the sentences before and after the blank. Which transition fits best?</p>`, C.blank.options, C.blank.c, C.blank.why);
    } else if (st.step === 2) {
      choose('Operation 3: Replace the vague word', `${para(C.vague.at)}<p class="selcount">Which choice is the most precise replacement for “${FQ.esc(C.vague.word)}”?</p>`, C.vague.options, C.vague.c, C.vague.why);
    } else if (st.step === 3) {
      choose('Operation 4: Pick the evidence', `<p>The writer wants to add proof for the idea below. Which quote <b>best supports</b> it?</p><blockquote class="q">${FQ.esc(C.evid.claim)}</blockquote>`, C.evid.quotes, C.evid.c, C.evid.why);
    } else {
      S.done++; const prev = S.best[C.id]; if (prev == null || st.vitals > prev) S.best[C.id] = st.vitals;
      if (st.vitals === 4) { FQ.confetti(); award(pay(60), null, '', 'surgeon'); }
      if (FQ.state.slot) FQ.Slots.save();
      frame(`<div class="op surg-done"><div class="trophy ${st.vitals === 4 ? 'win' : ''}">${st.vitals === 4 ? '🏆' : '🩺'}</div><h3>${st.vitals === 4 ? `Perfect surgery! +${pay(60)} bonus 🪙` : 'The patient is stable!'}</h3>
        <p class="selcount">Here’s the repaired paragraph:</p><div class="healed">${C.s.map((t, i) => shown(i)).join(' ')}</div>
        <div class="submitbar" style="justify-content:center"><button class="btn yellow" data-more>🩺 Next Patient</button><button class="btn white" data-again>🔁 Operate Again</button></div></div>`);
      main.querySelector('[data-more]').onclick = () => { const i = cases.indexOf(C); go('surgeon', cases[(i + 1) % cases.length].id); };
      main.querySelector('[data-again]').onclick = () => go('surgeon', C.id);
    }
  }
  draw();
};
