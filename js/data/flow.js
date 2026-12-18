/* Forward Quest — question order and reading purpose (loads after all the other data files).
   FQ.itemOrder: the order students see a session's questions. Pattern: detail questions in the order of the passage,
   then whole-passage questions, then bonus questions. Writing Days: planning questions first, then the paragraph.
   L14: name the mood first (easiest), then use moods, then fix mood shifts before voice shifts.
   L16 (two texts) goes story, article (including the 3 media questions about the article), then both texts together.
   Daily Plan days list their own order in js/data/weave.js.
   IMPORTANT: save codes store answers by position, so L.codeItems keeps the original order. Add new questions at the END of a session's items. */
FQ.itemOrder = {
  L1: ['L1-2', 'L1-1', 'L1-3', 'L1-4', 'L1-5'],
  L2: ['L2-1', 'L2-2', 'L2-3', 'L2-4', 'L2-5', 'L2-7', 'L2-6'],
  L3: ['L3-1', 'L3-2', 'L3-3', 'L3-4', 'L3-5', 'L3-7', 'L3-6'],
  L4: ['L4-1', 'L4-2', 'L4-3', 'L4-4'],
  L6: ['L6-1', 'L6-2', 'L6-3', 'L6-4', 'L6-5'],
  L8: ['L8-1', 'L8-3', 'L8-2', 'L8-4', 'L8-5', 'L8-6'],
  L10: ['L10-1', 'L10-2', 'L10-3'],
  L11: ['L11-2', 'L11-3', 'L11-4', 'L11-5', 'L11-1', 'L11-7', 'L11-6'],
  L12: ['L12-1', 'L12-2', 'L12-3'],
  L14: ['L14-8', 'L14-1', 'L14-2', 'L14-4', 'L14-3', 'L14-5', 'L14-6', 'L14-7'],
  L15: ['L15-1', 'L15-2', 'L15-5', 'L15-3', 'L15-8', 'L15-7', 'L15-4', 'L15-6'],
  L16: ['L16-1', 'L16-2', 'L16-7', 'L16-4', 'L16-3', 'L16-8', 'L16-9', 'L16-10', 'L16-11', 'L16-5', 'L16-6'],
  L17: ['L17-1', 'L17-2', 'L17-3']
};
FQ.lessons.forEach(L => {
  L.codeItems = L.items.slice();
  const o = FQ.itemOrder[L.id]; if (!o) return;
  const at = it => { const i = o.indexOf(it.id); return i < 0 ? 99 : i; };
  L.items = L.items.slice().sort((a, b) => at(a) - at(b));
});

/* What to look for while reading (the Reading Mission). It gives a purpose without giving away an answer. */
FQ.readFor = {
  days: {
    1: 'what Scarlett learns about e-waste and how her feelings change',
    2: 'how Scarlett feels by the end and what she learns from the project',
    4: 'how the new $5 bill is like the old one and how it is different',
    5: 'what each new feature does and why it was added',
    6: 'examples of what AI can do',
    7: 'the author’s main argument and the evidence for it',
    17: 'how the men act toward each other and how they feel about rowing',
    18: 'signs of hope and signs of doubt'
  },
  L1: 'how Scarlett’s feelings change and what she learns',
  L2: 'what each new feature does and why it was added',
  L3: 'what each author thinks about AI and the evidence each one uses',
  L4: 'the steps Emma and her dad take to build the go-kart, and why each one matters',
  L8: 'words that help you picture the soldiers, and places where the poem shifts',
  L9: 'how each poet wants readers to feel about war',
  L10: 'lines that show how each poet feels about war',
  L11: 'how the men act toward each other, and signs of hope or doubt',
  L12: 'how the four men act toward each other',
  L15: 'facts you could use in a research report',
  L16: 'how Nell does her job in the story, and how lighthouses helped ships in the article'
};
FQ.lookFor = L => (L.day && FQ.readFor.days[L.day.n]) || FQ.readFor[L.id] || '';

/* A passage title in quotation marks, for directions */
FQ.nameOf = pid => { const t = FQ.passages[pid].title.replace(/<[^>]+>/g, ''); return t.includes('“') ? t : `“${t}”`; };

/* Writing Day questions that come before the paragraph (shown as "Plan It", not "Bonus") */
FQ.isPlan = (L, it) => !!(L && L.writeDay && it.type !== 'write');

/* First question still to do (planning and regular questions, not bonus). -1 = all done. recs = results[L.id].items */
FQ.firstTodo = (L, recs) => L.items.findIndex(it => (!it.bonus || FQ.isPlan(L, it)) && !(recs[it.id] && recs[it.id].status !== 'retry'));
