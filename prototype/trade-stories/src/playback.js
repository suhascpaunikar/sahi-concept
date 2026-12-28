
/* ---------- 18. Playback (S2): the one screen for telling a trade's story and for opening it later ---------- */
// The trade's charts fill the screen above a timeline. While it's being told, the trade plays forward from the entry and stops at
// each add and exit for a reason; the trader can drag back to any of them and change the words, which show on the chart, by that fill.
// Once finished, the same timeline shows the P&L at any minute.
const STEPS = ['edge', 'replay', 'fill', 'takeaway'];
const telling = () => !!F().cur && STEPS.includes(F().step);
const lastFill = (T) => T.fills.length - 1;
const replayMs = (mins) => clamp(mins * 95, 700, 2800);   // how long a stretch between two fills plays for
const FILL_Q = {
  add: ['What made you add?', 'Why add here?', 'What did you see that made you add?'],
  book: ['Why book here?', 'What made you take some off?'],
  exit: ['What told you to get out?', 'Why exit here?', 'What made you close it?'],
};
const askOf = (T, i) => { const x = T.fills[i], q = FILL_Q[x.side === 'B' ? 'add' : x.after === 0 ? 'exit' : 'book']; return q[(i - 1) % q.length]; };
const drawn = (id) => { const st = story(id) || {}; return S.drafts[id] || (st.edge && st.edge.strokes) || []; };
// the trader's words at a fill; fill 0 is the edge
const words = (id, i) => { const st = story(id) || {}; if (i) return ((st.notes || {})[i] || {}).text || ''; return st.edge && !st.edge.skipped ? st.edge.text || (drawn(id).length ? 'Drawn on the chart' : '') : ''; };
const sampleWords = (id, i) => { const v = VOICE[id] || {}; return i === 0 ? v.edge || 'It broke the level I was watching' : i === 'tk' ? v.takeaway || 'Stick to the plan.' : (v.notes && v.notes[i]) || 'Plan ke hisaab se'; };
// the next trade of the day that isn't told or skipped, then back round to any missed earlier
const nextTold = (id) => { const k = TODAY_IDS.indexOf(id) + 1; return [...TODAY_IDS.slice(k), ...TODAY_IDS.slice(0, k)].find((x) => x !== id && !told(x) && !(story(x) && story(x).skipped)); };

// tell a trade from its edge question, or pick it up where it was left. from: 'kyro' or 'orders'
function tell(id, from) {
  if (marketOpen()) { toast('Trade stories open after 3:30 pm'); return; }
  const f = F(), st = ensureStory(id); if (from) f.from = from;
  if (!(f.cur === id && telling())) { Object.assign(f, { cur: id, script: 'NIFTY', step: 'edge', fi: 0, max: 0, clock: TR[id].entry }); st.skipped = false; st.done = false; }
  save(); openPlayback(id, { kind: 'modal' });
}
function openStory(id, source) { log('story_viewed', { trade: id, source }); openPlayback(id, { view: true, source, kind: 'push' }); }
// moving between trades swaps the screen in place, so closing goes back to where the first one was opened from
function openPlayback(id, o) {
  const top = stack[stack.length - 1], swap = top.el.classList.contains('pb'), kind = swap ? top.kind : o.kind;
  if (swap) { stack.pop(); top.el._onclose(); top.el.remove(); }
  const el = playback(id, { ...o, kind }); show(el, swap ? 'none' : kind); stack[stack.length - 1].kind = kind; el._start(swap);
}
function refreshStory() { stack.forEach((s) => { if (s.el.classList.contains('pb')) s.el._render(); }); }
function skipTrade(id) { ensureStory(id).skipped = true; Object.assign(F(), { cur: null, step: 'none' }); save(); log('trade_skipped', { trade: id }); }
// B7 Trade actions: while a trade is being told
function tellActions(id) {
  sheet(`<h3>${TR[id].optName} · ${tm(TR[id].entry)}</h3><div class="list"><button data-skip>Skip this trade</button><button data-again>Start again<small>Clears your answers and drawing for this trade</small></button></div>`);
  const s = $('#sheet');
  $('[data-skip]', s).onclick = () => { s._close(); skipTrade(id); const nx = nextTold(id); if (nx) tell(nx); else back(); };
  $('[data-again]', s).onclick = () => { s._close(); delete S.stories[id]; delete S.drafts[id]; delete S.snaps[id]; F().cur = null; tell(id); };
}
// B8 Story in words: everything the trader said, with the P&L's high and low. A tap moves the chart to that moment
function storyWords(id, moveTo) {
  const T = TR[id], st = story(id) || {}, edge = st.edge && !st.edge.skipped ? st.edge : null, series = pnlSeries(T);
  const peak = series.reduce((a, b) => b.total > a.total ? b : a), low = series.reduce((a, b) => b.total < a.total ? b : a);
  const row = (m, time, name, text, none, extra = '') => `<li data-m="${m}" tabindex="0" role="button"><span class="tt">${time}</span><div><b>${name}</b><p class="${text ? '' : 'mut'}">${text ? esc(text) : none}</p>${extra}</div></li>`;
  sheet(`<h3>${esc(titleOf(id))}</h3><p class="wmt">${T.optName} · ${dayLabel(T.day)} · Highest <b class="${peak.total < 0 ? 'neg' : 'pos'}">${inr(peak.total)}</b> at ${tm(peak.m)} · Lowest <b class="${low.total < 0 ? 'neg' : 'pos'}">${inr(low.total)}</b> at ${tm(low.m)}</p>
    <ol class="tl">${row(T.entry, tm(T.entry, T.sec), 'Entry · your edge', words(id, 0), 'No edge given', edge && edge.tags && edge.tags.length ? `<div class="tg2">${edge.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : '')}
    ${T.fills.slice(1).map((x, j) => row(x.t, tm(x.t), x.lbl, words(id, j + 1), 'No reason added')).join('')}
    ${st.takeaway ? row(T.exit, '', 'What you want to remember', st.takeaway, '') : ''}</ol>${marketOpen() ? '' : '<button class="btn" data-edit>Edit</button>'}`);
  const s = $('#sheet'), go = (li) => { s._close(); moveTo(+li.dataset.m); };
  $$('.tl li', s).forEach((li) => { li.onclick = () => go(li); li.onkeydown = (e) => { if (e.key === 'Enter') go(li); }; });
  const b = $('[data-edit]', s); if (b) b.onclick = () => { s._close(); setTimeout(() => editStory(id), 200); };
}

// an answer field: labelled by its question, grows to four lines while it's in use, one at rest, since the words then show on the chart. Enter sends on a keyboard; on a phone Return is a new line
const fieldHTML = (key, value, ph) => `<div class="fld"><textarea id="f-${key}" rows="1" maxlength="${key === 0 ? LIMIT.edge : LIMIT.words}" placeholder="${ph}">${esc(value || '')}</textarea><button type="button" data-mic aria-label="Answer by voice">${ic('mic', 19)}</button></div>`;
function wireField(box, sample, onInput, onEnter) {
  const REST = 48, FULL = 117, ta = $('textarea', box);
  const size = () => { ta.style.height = 'auto'; const need = ta.scrollHeight + 25, on = document.activeElement === ta; ta.style.height = Math.min(on ? FULL : REST, need) + 'px'; if (!on) ta.scrollTop = 0; $('.fld', box).classList.toggle('more', !on && need > REST); };
  ta.addEventListener('focus', size); ta.addEventListener('blur', size); ta.addEventListener('input', () => { size(); onInput(ta.value); });
  ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && (e.metaKey || e.ctrlKey || matchMedia('(pointer: fine)').matches)) { e.preventDefault(); onEnter(); } });
  $('[data-mic]', box).onclick = () => voiceFlow(false, () => { ta.value = (ta.value.trim() ? ta.value.trim() + ' ' : '') + sample(); size(); onInput(ta.value); });
  size(); return ta;
}

// o: view (a finished story, opened to look at), source, kind (how the screen came in)
function playback(id, o) {
  const T = TR[id], n = lastFill(T), series = pnlSeries(T), span = Math.max(1, T.exit - T.entry);
  // a story being viewed keeps its own place, so a trade left half told stays where it was
  const f = o.view ? { cur: id, step: 'ready', fi: n, max: n, clock: T.exit } : F(), keep = () => { if (!o.view) save(); };
  if (f.step === 'replay') { f.step = 'fill'; f.clock = T.fills[f.fi].t; }
  // pos: the minute on the centre line. free: where a finger or a flick has it, which can be past either end. far: the furthest minute played to
  let pos = f.clock == null ? T.entry : f.clock, free = pos, far = T.fills[f.max || 0].t, sent = null, raf = 0, playing = false, fr = null, mode = '', at = 0, penOn = false, dragging = false, draft = '', noted = '', part = 0, closed = -1, wide = 0, clear = 56, gone = false;
  const done = () => f.step === 'ready', reach = () => done() ? T.exit : Math.max(T.fills[f.max || 0].t, far);
  // until the edge is given or skipped, nothing about the rest of the trade shows: no lines after the entry, no stops, no times
  const locked = () => f.step === 'edge' && !(story(id) || {}).edge;
  const el = h(`<section class="pb" aria-label="${o.view ? 'Story' : "Tell this trade's story"}"><header class="tb"></header><div class="ch"></div><div class="pb-b">
    <div class="tape"><canvas class="tape-c" aria-hidden="true"></canvas><input type="range" min="${T.entry}" max="${T.exit}" step="1" aria-label="Trade timeline">
      <span class="tape-l" hidden>${ic('lock', 13, 2)}Hidden until you answer</span><button class="tape-b"><i class="tape-i"></i><span class="tape-t"></span></button></div>
    <div class="dock"></div></div></section>`);
  const q = (s) => $(s, el), box = q('.tape'), strip = timeline(box, T, series), range = q('.tape input'), playB = q('.tape-b'), dock = q('.dock');
  function set(step, fi, clock) { f.step = step; f.fi = fi; f.max = Math.max(f.max || 0, fi); f.clock = clock; keep(); }

  function header() {
    const inDay = TODAY_IDS.includes(id) && (!o.view || o.source === 'list'), name = esc(done() ? titleOf(id) : T.optName), st = story(id) || {};
    q('.tb').innerHTML = `<button class="tb-i" data-x aria-label="${o.kind === 'push' ? 'Back' : 'Close'}">${o.kind === 'push' ? ic('back', 22) : ic('x', 20, 1.9)}</button>${inDay
      ? `<button class="tb-t" data-list aria-haspopup="dialog"><b>${name}</b><span>Trade ${TODAY_IDS.indexOf(id) + 1} of ${TODAY_IDS.length} ${ic('chevD', 12, 2.2)}</span></button>`
      : `<div class="tb-t"><b>${name}</b><span>${T.optName} · ${dayLabel(T.day)}${st.shared && !st.shared.stopped ? ' · Shared' : ''}</span></div>`}<button class="tb-i" data-more aria-label="${done() ? 'Story' : 'Trade'} actions">${ic('dots', 21)}</button>`;
    q('[data-x]').onclick = () => back(); q('[data-more]').onclick = () => { stop(); if (done()) storyActions(id); else tellActions(id); };
    const l = q('[data-list]'); if (l) l.onclick = () => { stop(); tradeList(id); };
  }

  // ---- the timeline ----
  function paint(vis = pos) {
    const k = Math.round(pos), hit = T.fills.find((x) => x.t === k), t = tm(k); q('.tape-t').textContent = t; range.value = k;
    if (wide !== t.length) { wide = t.length; clear = playB.offsetWidth / 2 + 20; }   // the times beside the label keep clear of it
    strip.paint({ at: vis, reach: reach(), max: f.max || 0, done: done(), locked: locked(), clear });
    range.setAttribute('aria-valuetext', tm(k) + (hit ? ', ' + hit.lbl : '') + (locked() ? '' : series[k - T.entry].total >= 0 ? ', in profit' : ', in loss'));
  }
  // move time. While it's being told the candles themselves wind back and forward; once finished a cursor moves over the whole trade
  function seek(m, vis) {
    pos = clamp(m, T.entry, T.exit); if (vis == null) free = pos; far = Math.max(far, pos); const k = Math.round(pos), f_ = Math.round((pos - k) * 1000) / 1000; paint(vis);
    // the chart gets the exact time, so its candles and its cursor move with the finger. The numbers change once a minute, since that's what there is
    if (fr && (k !== sent || f_ !== part)) { const step = k !== sent; sent = k; part = f_; chartCall(fr, done() ? { type: 'cursor', t: k + f_ } : { type: 'clock', end: k, f: f_ }); if (step && done()) readout(); }
    if (!done()) f.clock = k; note();
  }
  // the words at the handle's fill sit on the chart, in a white callout by that fill's label. While they're being typed the chart
  // stays clear, so the trader can see what they're describing; the callout lands when they finish. Closing it hides that fill's words until the handle moves to another fill, or its label is tapped
  function note() {
    const i = chapterAt(pos); if (i !== closed) closed = -1; if (!fr || !fr._ready) return;
    const field = mode === 'ask' && at === i ? $('.dk:not(.out) textarea', dock) : null, st = story(id) || {};
    const w = i === closed || field && field === document.activeElement ? '' : (field ? field.value : i ? words(id, i) : st.edge && !st.edge.skipped ? st.edge.text || '' : '').trim(), key = i + w; if (key === noted) return;
    noted = key; chartCall(fr, { type: 'note', i, text: w, sub: `${T.fills[i].lbl} · ${tm(T.fills[i].t)}` });
  }
  const chapterAt = (m) => { let i = 0; T.fills.forEach((x, k) => { if (x.t <= m + .01) i = k; }); return i; };
  const fillAt = (m) => T.fills.findIndex((x) => x.t === Math.round(m));

  // ---- playing ----
  // the time label on the centre line plays and pauses. It's only a label while a question is up: the button by the answer carries on from there
  function playUI() {
    const can = playing || mode === 'cap' || mode === 'fin'; playB.disabled = !can; if (can) playB.setAttribute('aria-label', playing ? 'Pause' : 'Play'); else playB.removeAttribute('aria-label');
    q('.tape-i').innerHTML = !can ? '' : playing ? ic('pauseb', 12) : ic('play', 12); wide = 0;
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; playing = false; playUI(); }
  function run(to, ms, then) {
    stop(); const from = pos, t0 = performance.now(); playing = true; playUI();
    const tick = () => { if (!el.isConnected) return; const k = RM ? 1 : clamp((performance.now() - t0) / ms, 0, 1); seek(from + (to - from) * k); if (k < 1) raf = requestAnimationFrame(tick); else { stop(); then && then(); } };
    raf = requestAnimationFrame(tick);
  }
  function playOn() {
    if (done()) { const go = () => run(T.exit, replayMs(T.exit - pos) * 2); if (pos < T.exit) go(); else { glide(T.entry, 0, go); playing = true; playUI(); } return; }
    const i = T.fills.findIndex((x) => x.t > pos + .01); if (i < 0) { ask('tk'); return; }
    f.step = 'replay'; f.fi = i; keep(); run(T.fills[i].t, replayMs(T.fills[i].t - pos), () => { haptic(); ask(i); }); caption();
  }
  // a spring with no bounce, settling on a minute. After a flick it's softer, so it leaves the finger at the finger's speed and only slows down
  function glide(to, v = 0, then) {
    stop(); const w = v ? .014 : .022, d = free - to, t0 = performance.now(), end = () => { seek(to); then && then(); };
    if (RM || !v && Math.abs(d) * strip.ppm < .5) { end(); return; }
    const tick = () => {
      if (!el.isConnected) return; const t = performance.now() - t0, x = to + (d + (v + w * d) * t) * Math.exp(-w * t);
      if (t > 900 || t > 50 && Math.abs(x - to) * strip.ppm < .3) { raf = 0; end(); return; } move(x, !!v); raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }
  playB.onclick = () => { if (performance.now() - dropped < 80) return; if (!playing) { playOn(); return; } glide(Math.round(pos), 0, rest); };

  // ---- under the timeline: a question, what's happening, or the finished story ----
  function swap(html, cls = '') {
    const had = dock.contains(document.activeElement), old = $('.dk:not(.out)', dock), d = h(`<div class="dk ${cls}">${html}</div>`);
    if (old) { old.classList.add('out'); old.inert = true; setTimeout(() => old.remove(), 110); } dock.appendChild(d);
    if (had) { const t = $('.qq', d); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } } return d;
  }
  const mark = (x) => `<span class="mark ${x.side === 'S' ? 's' : ''}">${x.lbl}</span>`;
  function ask(i) {
    mode = 'ask'; at = i; const tk = i === 'tk', edge = i === 0, x = T.fills[i];
    if (tk) set('takeaway', n, T.exit); else set(edge ? 'edge' : 'fill', i, x.t);
    lock(); seek(tk ? T.exit : x.t);
    const st = ensureStory(id), val = tk ? st.takeaway : words(id, i), strokes = drawn(id).length, question = tk ? 'Anything you want to remember from this one?' : edge ? 'What was your edge here?' : askOf(T, i);
    const d = swap(`<div class="qh">${tk || edge ? '' : mark(x)}<label class="qq" for="f-${i}">${question}</label>${edge ? `<button class="pbtn txt" data-draw>${ic('pencil', 15, 1.9)}${strokes ? 'Edit' : 'Draw it'}</button><button class="pbtn txt" data-none>No edge</button>` : ''}</div>
      <div class="ar">${fieldHTML(i, val === 'Drawn on the chart' ? '' : val, edge ? 'What did you see?' : 'A few words (optional)')}<button class="pbtn pri go ${tk ? 't' : ''}" data-go ${tk ? '' : `aria-label="${i === n ? 'Continue' : 'Play to the next fill'}"`}>${tk ? 'Finish' : i === n ? ic('chevR', 20, 2.2) : `<span style="margin-left:3px;display:grid">${ic('play', 18)}</span>`}</button></div>`);
    say(`${tk || edge ? '' : x.lbl + ' at ' + tm(x.t) + '. '}${question}`); log(tk ? 'takeaway_asked' : edge ? 'edge_question_shown' : 'fill_paused', tk || edge ? { trade: id } : { trade: id, fill: i, label: x.lbl });
    const go = $('[data-go]', d), typed = (t) => { note(); if (tk) { st.takeaway = t.trim(); save(); } else if (edge) go.disabled = !t.trim() && !strokes; else { st.notes[i] = { text: t.trim() }; save(); } };
    const ta = wireField(d, () => sampleWords(id, i), typed, () => go.click()); ta.addEventListener('focus', note); ta.addEventListener('blur', note); if (edge) { if (draft) { ta.value = draft; ta.dispatchEvent(new Event('input')); draft = ''; } typed(ta.value); }
    go.onclick = () => {
      if (tk) { log(st.takeaway ? 'takeaway_given' : 'takeaway_skipped', { trade: id }); end(); return; }
      if (edge) giveEdge(ta.value); else if (ta.value.trim()) log('fill_reason_given', { trade: id, fill: i });
      if (i === n) ask('tk'); else playOn();
    };
    if (edge) { $('[data-none]', d).onclick = () => { if (strokes) chartCall(fr, { type: 'clear' }); delete S.drafts[id]; ensureStory(id).edge = null; giveEdge(''); playOn(); }; $('[data-draw]', d).onclick = () => { draft = ta.value; draw(); }; }
  }
  function giveEdge(text) {
    const st = ensureStory(id), strokes = drawn(id), t = text.trim(), was = st.edge && !st.edge.skipped ? st.edge : null;
    // tags the trader has edited stay; new words get new ones
    const tags = was && was.text === t && was.tags ? was.tags : tagsOf(t);
    st.edge = t || strokes.length ? { text: t, strokes, tags: tags.length ? tags : strokes.length ? ['drawn on the chart'] : [] } : { skipped: true, tags: [] };
    delete S.drafts[id]; save(); log(st.edge.skipped ? 'edge_skipped' : 'edge_answered', { trade: id, modes: [t && 'text', strokes.length && 'draw'].filter(Boolean), tags: st.edge.tags });
  }
  function caption() {
    mode = 'cap'; const x = T.fills[chapterAt(pos)]; lock(); note();
    swap(`<div class="eb">${mark(x)}${tm(x.t)}</div><p class="cap">${playing ? 'Playing on to the next fill' : dragging ? '' : 'Paused. Tap play to carry on'}</p>`);
  }
  function lock() { const l = locked(); q('.tape-l').hidden = !l; box.toggleAttribute('data-locked', l); range.disabled = l; playUI(); }
  function draw() {
    penOn = true; mode = 'draw'; playUI(); chartCall(fr, { type: 'pen', on: true, col: '#e42a99' });
    const d = swap(`<div class="qh"><p class="qq">Circle what you saw, on either chart</p></div><div class="row"><span class="l"><button class="pbtn txt" data-u>Undo</button><button class="pbtn txt" data-c>Clear</button></span><button class="pbtn pri" data-ok>Done</button></div>`);
    $('[data-u]', d).onclick = () => chartCall(fr, { type: 'undo' }); $('[data-c]', d).onclick = () => chartCall(fr, { type: 'clear' });
    $('[data-ok]', d).onclick = async () => { chartCall(fr, { type: 'pen', on: false }); const r = await chartStrokes(fr, false); if (!el.isConnected) return; penOn = false; S.drafts[id] = r.strokes; save(); ask(0); };
  }

  // ---- finished: the same screen is the story ----
  function readout() {
    const d = $('.dk.fin:not(.out)', dock); if (!d) return; const r = series[clamp(Math.round(pos) - T.entry, 0, series.length - 1)];
    $('.pl', d).innerHTML = `<b class="${r.total >= 0 ? 'pos' : 'neg'}">${inr(r.total)}</b><span>${r.held ? `${r.held} lot${r.held > 1 ? 's' : ''} held` : 'after charges'}</span>`;
  }
  // what comes after this story: the trade left half told, the next one, or back. A story opened from the Library, Orders or a card has none
  function after() {
    if (o.view && o.source !== 'list') return null;
    if (telling() && F().cur !== id) return ['Continue ' + tm(TR[F().cur].entry), () => tell(F().cur)];
    const nx = F().from !== 'orders' && nextTold(id); return nx ? ['Next, ' + tm(TR[nx].entry), () => tell(nx)] : ['Done', () => back()];
  }
  function buttons() {
    const r = $('.dk.fin:not(.out) .row', dock), st = story(id); if (!r) return;
    if (marketOpen()) { r.innerHTML = '<div class="rob">Saving, sharing and editing open after 3:30 pm</div>'; return; }
    r.innerHTML = `<button class="pbtn" data-save aria-pressed="${!!st.saved}">${st.saved ? ic('check', 15, 2.2) + 'Saved' : 'Save to Library'}</button><button class="pbtn pri" data-share>${ic('share', 15, 2)}Share</button>`;
    $('[data-save]', r).onclick = () => { toggleSave(id); buttons(); }; $('[data-share]', r).onclick = () => openShare(id, 'story');
  }
  function fin() {
    mode = 'fin'; el.classList.add('done'); lock(); paint(); note(); const nx = after();
    const d = swap(`<div class="top"><div class="pl"></div>${nx ? `<button class="pbtn txt nx">${nx[0]}${ic('chevR', 14, 2)}</button>` : ''}</div><div class="row"></div>`, 'fin');
    if (nx) $('.nx', d).onclick = nx[1]; buttons(); readout();
  }
  async function end() {
    haptic(); const st = ensureStory(id); st.done = true; st.skipped = false; st.deleted = false; f.step = 'ready'; if (f.from !== 'orders') S.ready.push(id); save(); log('story_ready', { trade: id });
    header(); fin(); toast('Story ready. Drag the timeline to see your P&L');
    // the rest of the day arrives and the charts zoom out to fit the trade. That takes two drawings, and the first is the wrong part of the
    // day, so it happens while what's inside the two cards is faded out: it comes back once, as the finished story
    for (let k = 0; k < 60 && el.isConnected && !(fr && fr._ready); k++) await wait(50); if (!el.isConnected || !fr) return;
    const veil = (on) => chartCall(fr, { type: 'veil', on }); veil(true); setTimeout(veil, 900, false); await wait(90);
    chartCall(fr, { type: 'clock', end: 374 }); await chartDrawn(fr); const w = fitFor(T, drawn(id), ['n', 'o']); chartCall(fr, { type: 'fit', from: w.from, to: w.to }); await chartDrawn(fr);
    const img = await chartSnap(fr, 'idx-plot', 'image/jpeg', .8); if (img) { S.snaps[id] = img; save(); } if (!el.isConnected) return; sent = null; seek(pos); await chartDrawn(fr); veil(false);
  }
  el._render = () => { if (!done() || !told(id)) return; header(); buttons(); readout(); note(); };
  el._onback = el._render;

  // ---- a finger on the timeline: the lines stay under it and pull back past either end. Let go and it settles on a minute; a flick carries on first ----
  let hold = null, dropped = 0;
  const unit = () => strip.ppm * box.getBoundingClientRect().width / box.clientWidth;   // a minute in screen px: the desktop phone frame is scaled
  const band = (x) => { const end = clamp(x, T.entry, reach()), o = (x - end) * strip.ppm; return end + Math.sign(o) * 22 * (1 - Math.exp(-Math.abs(o) / 48)) / strip.ppm; };
  const land = (m, pull) => { m = clamp(m, T.entry, reach()); const off = (y) => Math.abs(y.t - m) * strip.ppm, x = T.fills.filter((y) => y.t <= reach() && off(y) < pull).sort((a, b) => off(a) - off(b))[0]; return x ? x.t : Math.round(m); };
  const near = () => done() ? 0 : 10;   // while telling, a stop close by draws the finger in, since that's where the questions are
  // a tick under the finger at each minute, a stronger one at a fill
  function move(x, feel) { const k = Math.round(pos); free = x; seek(clamp(x, T.entry, reach()), band(x)); if (feel && Math.round(pos) !== k) haptic(fillAt(pos) >= 0 ? 14 : 5); }
  function rest() {
    if (done()) { log('pnl_scrubbed', { trade: id }); return; }
    const i = fillAt(pos); if (i >= 0) ask(i); else { f.step = 'fill'; f.fi = Math.max(1, chapterAt(pos)); keep(); caption(); }
  }
  box.addEventListener('pointerdown', (e) => {
    if (hold && hold.on || penOn || locked() || e.button) return; const label = !!e.target.closest('.tape-b');
    hold = { id: e.pointerId, x: e.clientX, label, caught: !!raf, on: false, pts: [] }; if (!label && raf) stop();
  });
  box.addEventListener('pointermove', (e) => {
    if (!hold || e.pointerId !== hold.id) return; if (!e.buttons) { up(e); return; }   // a mouse let go outside the box
    if (!hold.on) { if (Math.abs(e.clientX - hold.x) < 4) return; stop(); hold.on = dragging = true; hold.x = e.clientX; hold.from = free; box.setPointerCapture(e.pointerId); if (!done()) caption(); return; }
    const i = chapterAt(pos); move(hold.from - (e.clientX - hold.x) / unit(), true); hold.pts.push([e.timeStamp, free]); if (!done() && chapterAt(pos) !== i) caption();
  });
  const up = (e) => {
    if (!hold || e.pointerId !== hold.id) return; const o = hold; hold = null;
    if (!o.on) {   // a tap: go to that badge or that minute, or just stop if it was moving. On the time label the tap is play or pause
      if (o.label || e.type !== 'pointerup') { if (o.caught && !raf && !o.label) glide(Math.round(pos), 0, rest); return; }
      const r = box.getBoundingClientRect(), badge = (e.clientY - r.top) / r.height < .3, to = o.caught ? Math.round(pos) : land(pos + (e.clientX - r.left) / unit() - strip.centre / strip.ppm, badge ? 14 : near()); if (o.caught || to !== pos) glide(to, 0, rest); return;
    }
    dragging = false; dropped = performance.now(); const p = o.pts.filter((x) => e.timeStamp - x[0] < 90), a = p[0], z = p[p.length - 1], v = p.length > 1 && z[0] > a[0] ? clamp((z[1] - a[1]) / (z[0] - a[0]), -3 / strip.ppm, 3 / strip.ppm) : 0;
    glide(land(free + v * 150, near()), v, rest);
  };
  box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
  // a drag here isn't a page scroll. Left to itself the browser flings the page after a flick, then swallows the next tap, on any button, to stop it
  box.addEventListener('touchmove', (e) => { if (hold && hold.on && e.cancelable) e.preventDefault(); }, { passive: false });
  range.addEventListener('input', () => { stop(); seek(Math.min(+range.value, reach())); if (done()) return; const i = fillAt(pos); if (i >= 0) ask(i); else caption(); });
  const rs = () => { strip.size(); paint(); }; addEventListener('resize', rs);

  el._start = (inPlace) => {
    // card-shaped placeholders until the charts have drawn, then they fade in. Loading them keeps the phone busy, so a screen that slides
    // in starts to move first: once a slide is under way the browser carries it on by itself
    q('.ch').innerHTML = '<i class="sk"></i><i class="sk"></i>'; let n = 4; const next = () => { if (--n) requestAnimationFrame(next); else setTimeout(load, 0); }; if (inPlace) load(); else next();
    strip.size(); document.fonts.ready.then(() => el.isConnected && paint()); header(); stop(); if (done()) { pos = free = T.exit; fin(); } else ask(f.step === 'edge' ? 0 : f.step === 'takeaway' ? 'tk' : f.fi);
  };
  function load() {
    if (!el.isConnected || gone) return; const strokes = drawn(id), box = q('.ch'); fr = h(chartFrame(T, { mode: 'stage', strokes, ...(done() ? { end: 374, fit: fitFor(T, strokes, ['n', 'o']) } : { end: f.clock }) })); box.appendChild(fr);
    CHART_ON[fr.dataset.cid] = (m) => {
      if (m.type === 'ready') { fr.classList.add('ok'); fr._ready = true; sent = null; seek(pos); }
      else if (m.type === 'changed') chartStrokes(fr, false).then((r) => { if (penOn) { S.drafts[id] = r.strokes; save(); } });
      else if (m.type === 'limit') toast('Up to 20 strokes. Undo to draw more');
      else if (m.type === 'cross' && done() && !raf && !dragging && m.t != null && m.t >= T.entry && m.t <= T.exit) seek(m.t);
      else if (m.type === 'marker' && !raf && !penOn) { closed = -1; noted = ''; if (done()) glide(T.fills[m.i].t); else if (m.i <= f.max) glide(T.fills[m.i].t, 0, () => ask(m.i)); }
      else if (m.type === 'noteClose') closed = m.i;
      else if (m.type === 'noteTap' && !raf && !penOn) { if (done()) storyWords(id, glide); else if (mode !== 'ask') ask(m.i); }
    };
  }
  // the demo rail's "Answer for me"
  el._auto = () => { const d = $('.dk:not(.out)', dock), ta = $('textarea', d); if (mode !== 'ask' || raf || !ta) return false; ta.value = sampleWords(id, at); ta.dispatchEvent(new Event('input')); $('[data-go]', d).click(); return true; };
  el._done = done; el._words = () => storyWords(id, glide);
  el._onclose = () => { gone = true; stop(); strip.stop(); removeEventListener('resize', rs); if (fr) delete CHART_ON[fr.dataset.cid]; };
  return el;
}
