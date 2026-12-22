/* ===== Variant 2: Playback =====
   One full-height chart and a timeline. Each fill is a chapter: playback stops there and asks. The trader can drag back
   to any chapter and change the words, which then play back as captions. When it's finished, the same screen is the
   story: dragging the line shows the P&L at any minute. */
function variantPlayback(id) {
  const T = TR[id], f = F(), n = lastFill(T), series = pnlSeries(T), span = Math.max(1, T.exit - T.entry);
  if (f.step === 'replay') { f.step = 'fill'; f.clock = T.fills[f.fi].t; }
  let pos = f.clock == null ? T.entry : f.clock, sent = null, raf = 0, fr = null, mode = '', at = 0, penOn = false, dragging = false;
  const done = () => F().step === 'ready', reach = () => done() ? T.exit : T.fills[f.max || 0].t;
  const el = h(`<section class="pb" aria-label="Tell this trade's story">${tellHead(id)}<div class="ch"></div><div class="pb-b">
    <div class="tp"><button class="tp-p" aria-label="Play"></button><div class="trk"><i class="rail"></i><i class="far"></i><i class="run"></i><span class="dts"></span><i class="head"></i>
      <input type="range" min="${T.entry}" max="${T.exit}" step="1" aria-label="Trade timeline"><span class="lock" hidden>The rest stays hidden until you answer</span></div><span class="tp-t"></span></div>
    <div class="dock" aria-live="polite"></div></div></section>`);
  const q = (s) => $(s, el), trk = q('.trk'), head = q('.head'), range = q('.trk input'), playB = q('.tp-p'), dock = q('.dock');
  wireHead(el, id);

  // ---- the line ----
  const frac = (m) => (m - T.entry) / span, W = () => trk.clientWidth - 16;
  function paint(vis = pos) {
    head.style.transform = `translateX(${frac(vis) * W()}px)`; q('.run').style.transform = `scaleX(${clamp(frac(vis), 0, 1)})`; q('.far').style.transform = `scaleX(${frac(reach())})`;
    q('.tp-t').textContent = tm(Math.round(pos)); range.value = Math.round(pos);
    const hit = T.fills.find((x) => x.t === Math.round(pos)); range.setAttribute('aria-valuetext', tm(Math.round(pos)) + (hit ? ', ' + hit.lbl : ''));
  }
  function dots() { q(".dts").innerHTML = f.step === 'edge' && !f.max ? '' : T.fills.map((x, i) => `<i class="dot ${x.side === 'S' ? 's' : ''} ${done() || i <= (f.max || 0) ? '' : 'no'}" style="left:calc(8px + ${frac(x.t)} * (100% - 16px))"></i>`).join(''); }
  // move time: before it's finished the candles themselves wind back and forward; after, a cursor moves over the whole trade
  function seek(m, vis) {
    pos = clamp(m, T.entry, T.exit); const k = Math.round(pos); paint(vis);
    if (k !== sent && fr) { sent = k; chartCall(fr, done() ? { type: 'cursor', t: k } : { type: 'clock', end: k }); if (done()) readout(); }
    if (!done()) { f.clock = k; }
  }
  const chapterAt = (m) => { let i = 0; T.fills.forEach((x, k) => { if (x.t <= m + .01) i = k; }); return i; };

  // ---- playing ----
  const icon = (n_) => n_ === 'pause' ? '<svg class="i" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke-width="3"/></svg>' : `<span style="margin-left:2px">${ic('play', 20)}</span>`;
  function stop() { cancelAnimationFrame(raf); raf = 0; playB.innerHTML = icon('play'); playB.setAttribute('aria-label', 'Play'); }
  function run(to, ms, then) {
    stop(); const from = pos, t0 = performance.now(), my = GEN; playB.innerHTML = icon('pause'); playB.setAttribute('aria-label', 'Pause'); head.classList.remove('rest');
    const tick = () => { if (my !== GEN || !el.isConnected) return; const k = RM ? 1 : clamp((performance.now() - t0) / ms, 0, 1); seek(from + (to - from) * k); if (k < 1) raf = requestAnimationFrame(tick); else { stop(); then && then(); } };
    raf = requestAnimationFrame(tick);
  }
  function playOn() {
    if (done()) { if (pos >= T.exit) seek(T.entry); run(T.exit, replayMs(T.exit - pos) * 2); return; }
    const i = T.fills.findIndex((x) => x.t > pos + .01); if (i < 0) { ask('tk'); return; }
    f.step = 'replay'; f.fi = i; save(); log('play', { to: T.fills[i].lbl }); caption(); run(T.fills[i].t, replayMs(T.fills[i].t - pos), () => { haptic(); ask(i); });
  }
  playB.onclick = () => { if (raf) { stop(); if (!done()) caption(); } else playOn(); };

  // ---- the dock: a question, a caption, or the finished story ----
  function swap(html, cls = '') {
    const had = dock.contains(document.activeElement), old = $('.dk:not(.out)', dock), d = h(`<div class="dk ${cls}">${html}</div>`);
    if (old) { old.classList.add('out'); old.inert = true; setTimeout(() => old.remove(), 110); } dock.appendChild(d); if (had) { const t = $('.qq', d); t && (t.tabIndex = -1, t.focus({ preventScroll: true })); } return d;
  }
  const chip = (i) => { const x = T.fills[i]; return `<div class="eb"><span class="tag2 ${x.side === 'S' ? 's' : ''}">${x.lbl}</span>${tm(x.t)}</div>`; };
  function ask(i) {
    mode = 'ask'; at = i; const tk = i === 'tk', edge = i === 0;
    if (tk) setFlow('takeaway', n, T.exit); else setFlow(edge ? 'edge' : 'fill', i, T.fills[i].t);
    lock(); dots(); seek(tk ? T.exit : T.fills[i].t);
    const st = ensureStory(id), val = tk ? st.takeaway : words(id, i), ns = (S.drafts[id] || (st.edge && st.edge.strokes) || []).length;
    const x = T.fills[i], d = swap(`<div class="qh">${tk || edge ? '' : `<span class="tag2 ${x.side === 'S' ? 's' : ''}">${x.lbl}</span>`}<label class="qq" for="f-${i}">${tk ? 'Anything you want to remember from this one?' : edge ? 'What was your edge here?' : FILL_ASK(T, i)}</label>${edge ? `<button class="pbtn txt" data-draw>${ic('pencil', 15, 1.9)}${ns ? 'Edit' : 'Draw it'}</button><button class="pbtn txt" data-none>No edge</button>` : ''}</div>
      <div class="ar">${fieldHTML(i, val === 'Drawn on the chart' ? '' : val, edge ? 'What did you see?' : 'A few words (optional)')}<button class="pbtn pri go ${tk ? 't' : ''}" data-go ${tk ? '' : `aria-label="${i === n ? 'Continue' : 'Play to the next fill'}"`}>${tk ? 'Finish' : i === n ? ic('chevR', 20, 2.2) : `<span style="margin-left:3px;display:grid">${ic('play', 18)}</span>`}</button></div>`);
    const go = $('[data-go]', d), keep = (t) => { if (tk) { st.takeaway = t.trim(); save(); } else if (!edge) saveNote(id, i, t); else go.disabled = !t.trim() && !ns; };
    const ta = wireField(d, () => sampleWords(id, i), keep, () => go.click(), 71); if (edge) keep(ta.value);
    go.onclick = () => { if (tk) return end(); if (edge) { saveEdge(id, ta.value); f.max = Math.max(f.max, 0); log('edge_answered', { trade: id }); } if (i === n) ask('tk'); else playOn(); };
    if (edge) { $('[data-none]', d).onclick = () => { delete S.drafts[id]; ensureStory(id).edge = null; saveEdge(id, ''); playOn(); }; $('[data-draw]', d).onclick = () => { keepText = ta.value; draw(); }; if (keepText) { ta.value = keepText; ta.dispatchEvent(new Event('input')); keepText = ''; } }
  }
  let keepText = '';
  function caption() {
    mode = 'cap'; const i = Math.max(0, chapterAt(pos)), w = words(id, i); lock(); dots();
    swap(`${chip(i)}<p class="cap ${w ? '' : 'none'}">${w ? '“' + esc(w) + '”' : 'No words here yet'}</p>`);
  }
  function lock() { const l = F().step === 'edge' && !story(id).edge; q('.lock').hidden = !l; trk.toggleAttribute('data-locked', l); playB.disabled = l; range.disabled = l; q('.tp-t').style.visibility = l ? 'hidden' : ''; }
  function draw() {
    penOn = true; chartCall(fr, { type: 'pen', on: true, col: '#e42a99' });
    const d = swap(`<div class="qh"><p class="qq">Circle what you saw, on either chart</p></div><div class="row"><span class="l"><button class="pbtn txt" data-u>Undo</button><button class="pbtn txt" data-c>Clear</button></span><button class="pbtn pri" data-ok>Done</button></div>`);
    $('[data-u]', d).onclick = () => chartCall(fr, { type: 'undo' }); $('[data-c]', d).onclick = () => chartCall(fr, { type: 'clear' });
    $('[data-ok]', d).onclick = () => { penOn = false; chartCall(fr, { type: 'pen', on: false }); ask(0); };
  }
  // ---- finished: the same screen is the story ----
  function readout() {
    const d = $('.dk.fin:not(.out)', dock); if (!d) return; const r = series[clamp(Math.round(pos) - T.entry, 0, series.length - 1)], i = chapterAt(pos), w = words(id, i);
    $('.pl', d).innerHTML = `<b class="${r.total >= 0 ? 'pos' : 'neg'}">${inr(r.total)}</b><span>${r.held ? `${r.held} lot${r.held > 1 ? 's' : ''} held` : 'after charges'}</span>`;
    const c = $('.cap', d); if (c.dataset.i !== String(i) || c._w !== w) { c.dataset.i = i; c._w = w; c.className = 'cap ' + (w ? '' : 'none'); c.textContent = w ? `${T.fills[i].lbl}: ${w}` : `${T.fills[i].lbl}: no reason added`; }
  }
  function fin() {
    mode = 'fin'; const st = story(id), nx = nextTold(id); lock(); dots();
    const d = swap(`<div class="top"><div class="pl"></div>${nx ? `<button class="pbtn txt nx" data-nx>Next, ${tm(TR[nx].entry)}${ic('chevR', 14, 2)}</button>` : ''}</div><p class="cap"></p><div class="row"><button class="pbtn" data-save aria-pressed="${!!st.saved}">${st.saved ? ic('check', 15, 2.2) + 'Saved' : 'Save to Library'}</button><button class="pbtn pri" data-share>${ic('share', 15, 2)}Share</button></div>`, 'fin');
    $('[data-save]', d).onclick = () => { toggleSave(id); el._render(); }; $('[data-share]', d).onclick = () => openShare(id, 'playback'); const b = $('[data-nx]', d); if (b) b.onclick = () => { F().cur = null; enter(nx); };
    readout();
  }
  async function end() {
    haptic(); const st = ensureStory(id); st.done = true; F().step = 'ready'; el.replaceChild(h(tellHead(id)), q('.tb')); wireHead(el, id); fin(); toast('Story ready. Drag the line to see your P&L');
    chartCall(fr, { type: 'clock', end: 374 }); await wait(90); const w = fitFor(T, (st.edge && st.edge.strokes) || [], ['n', 'o']); chartCall(fr, { type: 'fit', from: w.from, to: w.to }); await wait(90); await finishStory(id, fr); sent = null; seek(T.exit);
  }
  el._render = () => { if (!story(id) || story(id).deleted) return; const o = $('.dk.fin:not(.out)', dock); if (!done() || !o) return; const b = $('[data-save]', o), s_ = story(id).saved; b.setAttribute('aria-pressed', !!s_); b.innerHTML = s_ ? ic('check', 15, 2.2) + 'Saved' : 'Save to Library'; $('.tb-t b', el).textContent = titleOf(id); $('.cap', o)._w = null; readout(); };

  // ---- dragging: 1:1 under the finger, sticky at each chapter, elastic past what's been told ----
  let snapped = null;
  const fromX = (x) => T.entry + (x - trk.getBoundingClientRect().left - 8) / (W() * (trk.getBoundingClientRect().width / trk.clientWidth)) * span;
  function drag(e) {
    const raw = clamp(fromX(e.clientX), T.entry - 1, T.exit + 1), lim = reach(); let m = clamp(raw, T.entry, lim), vis = m; const near = T.fills.find((x) => x.t <= lim && Math.abs(x.t - m) / span * W() < 7);
    if (near) { m = vis = near.t; if (snapped !== near.t) haptic(); } snapped = near ? near.t : null; if (raw > lim) vis = lim + (raw - lim) * .12; seek(m, vis);
  }
  trk.addEventListener('pointerdown', (e) => { if (range.disabled || penOn) return; stop(); dragging = true; snapped = null; head.classList.remove('rest'); trk.setPointerCapture(e.pointerId); drag(e); if (!done() && mode !== 'cap') caption(); });
  trk.addEventListener('pointermove', (e) => { if (!dragging) return; const i = chapterAt(pos); drag(e); if (!done() && chapterAt(pos) !== i) caption(); });
  const up = () => { if (!dragging) return; dragging = false; head.classList.add('rest'); paint(); if (done()) return; const i = T.fills.findIndex((x) => x.t === Math.round(pos)); if (i >= 0) ask(i); else { f.step = 'fill'; f.fi = Math.max(1, chapterAt(pos)); save(); caption(); } };
  trk.addEventListener('pointerup', up); trk.addEventListener('pointercancel', up);
  range.addEventListener('keydown', (e) => e.stopPropagation());
  range.addEventListener('input', () => { stop(); seek(Math.min(+range.value, reach())); if (done()) return; const i = T.fills.findIndex((x) => x.t === Math.round(pos)); if (i >= 0) ask(i); else caption(); });
  const rs = () => paint(); addEventListener('resize', rs);

  el._start = () => {
    const st = story(id) || {}, strokes = S.drafts[id] || (st.edge && st.edge.strokes) || [];
    fr = tellChart(q('.ch'), T, done() ? { end: 374, strokes, fit: fitFor(T, strokes, ['n', 'o']) } : { end: f.clock, strokes }, (m) => {
      if (m.type === 'ready' && done()) { sent = null; seek(pos); }
      else if (m.type === 'changed') chartStrokes(fr, false).then((r) => { if (r) { S.drafts[id] = r.strokes; save(); } });
      else if (m.type === 'marker' && !raf && !penOn) { if (done()) seek(T.fills[m.i].t); else if (m.i <= f.max) ask(m.i); }
    });
    stop(); if (done()) { pos = T.exit; sent = pos; fin(); paint(); } else ask(f.step === 'edge' ? 0 : f.step === 'takeaway' ? 'tk' : f.fi);
  };
  el._onclose = () => { stop(); removeEventListener('resize', rs); delete CHART_ON[fr && fr.dataset.cid]; };
  return el;
}
