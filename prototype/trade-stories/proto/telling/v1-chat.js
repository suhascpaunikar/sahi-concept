/* ===== Variant 1: Chat (baseline, unchanged) =====
   Today's screen. This file only writes the chat history for the moment the shared state is at, in the app's own words. */
function chatSync() {
  const f = F(), id = f.cur, T = TR[id], st = ensureStory(id), M_ = [], i = TODAY_IDS.indexOf(id) + 1;
  M_.push({ type: 'pick', html: `<p><strong>You traded 3 scripts on ${dayLabel(TODAY)}.</strong> Pick one and we'll go through its trades one at a time.</p>` }, { type: 'u', text: SCRIPTS.NIFTY.name });
  M_.push({ type: 'k', html: `<p><strong>Trade ${i} of ${TODAY_IDS.length}: ${T.optName}.</strong> Above are your charts exactly as they were when you bought, at <strong>${tm(T.entry, T.sec)}</strong>. The rest of the trade is hidden.</p><p class="q">What was your edge here?</p>${i === 1 ? '<p class="muted">Type it, say it, or circle what you saw on the chart.</p>' : ''}` });
  if (f.step === 'replay') { f.step = 'fill'; f.clock = T.fills[f.fi].t; }
  if (f.step !== 'edge') {
    if (st.edge && !st.edge.skipped) M_.push({ type: 'u', text: st.edge.text || 'Drawn on the chart' }, { type: 'tags', id }); else M_.push({ type: 'u', skip: true, text: 'No edge' });
    M_.push({ type: 'k', html: "<p>Here's how it played out.</p>" });
    const upto = f.step === 'fill' ? f.fi : lastFill(T);
    for (let k = 1; k <= upto; k++) {
      const fl = T.fills[k], what = fl.side === 'B' ? `You added ${fl.lbl.replace('Added ', '')} here` : fl.after ? `You booked ${fl.lbl.replace('Booked ', '')} here` : 'You exited here';
      M_.push({ type: 'k', html: `<p class="q">${what}, at ${tm(fl.t)}. ${FILL_ASK(T, k)}</p>` });
      if (words(id, k) && !(f.step === 'fill' && k === f.fi)) M_.push({ type: 'u', text: words(id, k) });
    }
    if (f.step !== 'fill') M_.push({ type: 'k', html: '<p class="q">Anything you want to remember from this one?</p><p class="muted">It goes on your story. Skip if nothing comes to mind.</p>' });
    if (f.step === 'ready') { if (st.takeaway) M_.push({ type: 'u', text: st.takeaway }); M_.push({ type: 'story', id, html: '<strong>Your story is ready.</strong> Open it to see your P&amp;L at any minute, save it to your Library, or share it.' }); }
  }
  S.msgs = M_; save();
}
