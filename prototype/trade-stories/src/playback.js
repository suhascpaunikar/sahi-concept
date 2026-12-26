
/* ---------- 18. Playback (S2): the one screen for telling a trade's story and for opening it later ---------- */
// The trade's charts fill the screen above a timeline. While it's being told, the trade plays forward from the entry and stops at
// each add and exit for a reason; the trader can drag back to any of them and change the words, which show on the chart, by that fill.
// Once finished, the same line shows the P&L at any minute.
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
  const el = playback(id, { ...o, kind }); show(el, swap ? 'none' : kind); stack[stack.length - 1].kind = kind; el._start();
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
function storyWords(id, seek) {
  const T = TR[id], st = story(id) || {}, edge = st.edge && !st.edge.skipped ? st.edge : null, series = pnlSeries(T);
  const peak = series.reduce((a, b) => b.total > a.total ? b : a), low = series.reduce((a, b) => b.total < a.total ? b : a);
  const row = (m, time, name, text, none, extra = '') => `<li data-m="${m}" tabindex="0" role="button"><span class="tt">${time}</span><div><b>${name}</b><p class="${text ? '' : 'mut'}">${text ? esc(text) : none}</p>${extra}</div></li>`;
  sheet(`<h3>${esc(titleOf(id))}</h3><p class="wmt">${T.optName} · ${dayLabel(T.day)} · Highest <b class="${peak.total < 0 ? 'neg' : 'pos'}">${inr(peak.total)}</b> at ${tm(peak.m)} · Lowest <b class="${low.total < 0 ? 'neg' : 'pos'}">${inr(low.total)}</b> at ${tm(low.m)}</p>
    <ol class="tl">${row(T.entry, tm(T.entry, T.sec), 'Entry · your edge', words(id, 0), 'No edge given', edge && edge.tags && edge.tags.length ? `<div class="tg2">${edge.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : '')}
    ${T.fills.slice(1).map((x, j) => row(x.t, tm(x.t), x.lbl, words(id, j + 1), 'No reason added')).join('')}
    ${st.takeaway ? row(T.exit, '', 'What you want to remember', st.takeaway, '') : ''}</ol>${marketOpen() ? '' : '<button class="btn" data-edit>Edit</button>'}`);
  $('#toast').classList.remove('on'); const s = $('#sheet'), go = (li) => { s._close(); seek(+li.dataset.m); };
  $$('.tl li', s).forEach((li) => { li.onclick = () => go(li); li.onkeydown = (e) => { if (e.key === 'Enter') go(li); }; });
  const b = $('[data-edit]', s); if (b) b.onclick = () => { s._close(); setTimeout(() => editStory(id), 200); };
}

// an answer field: labelled by its question, grows to four lines while it's in use, two at rest. Enter sends on a keyboard; on a phone Return is a new line
const fieldHTML = (key, value, ph) => `<div class="fld"><textarea id="f-${key}" rows="1" maxlength="${key === 0 ? LIMIT.edge : LIMIT.words}" placeholder="${ph}">${esc(value || '')}</textarea><button type="button" data-mic aria-label="Answer by voice">${ic('mic', 19)}</button></div>`;
function wireField(box, sample, onInput, onEnter) {
  const REST = 71, FULL = 117, ta = $('textarea', box);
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
  let pos = f.clock == null ? T.entry : f.clock, sent = null, raf = 0, fr = null, mode = '', at = 0, penOn = false, dragging = false, draft = '', noted = '', closed = -1;
  const done = () => f.step === 'ready', reach = () => done() ? T.exit : T.fills[f.max || 0].t;
  const el = h(`<section class="pb" aria-label="${o.view ? 'Story' : "Tell this trade's story"}"><header class="tb"></header><div class="ch"></div><div class="pb-b">
    <div class="tp"><button class="tp-p" aria-label="Play"></button><div class="trk"><i class="rail"></i><i class="far"></i><i class="run"></i><span class="dts"></span><i class="head"></i>
      <input type="range" min="${T.entry}" max="${T.exit}" step="1" aria-label="Trade timeline"><span class="lock" hidden>The rest stays hidden until you answer</span></div><span class="tp-t"></span></div>
    <div class="dock"></div></div></section>`);
  const q = (s) => $(s, el), trk = q('.trk'), knob = q('.head'), range = q('.trk input'), playB = q('.tp-p'), dock = q('.dock');
  function set(step, fi, clock) { f.step = step; f.fi = fi; f.max = Math.max(f.max || 0, fi); f.clock = clock; keep(); }

  function header() {
    const inDay = TODAY_IDS.includes(id) && (!o.view || o.source === 'list'), name = esc(done() ? titleOf(id) : T.optName), st = story(id) || {};
    q('.tb').innerHTML = `<button class="tb-i" data-x aria-label="${o.kind === 'push' ? 'Back' : 'Close'}">${o.kind === 'push' ? ic('back', 22) : ic('x', 20, 1.9)}</button>${inDay
      ? `<button class="tb-t" data-list aria-haspopup="dialog"><b>${name}</b><span>Trade ${TODAY_IDS.indexOf(id) + 1} of ${TODAY_IDS.length} ${ic('chevD', 12, 2.2)}</span></button>`
      : `<div class="tb-t"><b>${name}</b><span>${T.optName} · ${dayLabel(T.day)}${st.shared && !st.shared.stopped ? ' · Shared' : ''}</span></div>`}<button class="tb-i" data-more aria-label="${done() ? 'Story' : 'Trade'} actions">${ic('dots', 21)}</button>`;
    q('[data-x]').onclick = () => back(); q('[data-more]').onclick = () => { stop(); if (done()) storyActions(id); else tellActions(id); };
    const l = q('[data-list]'); if (l) l.onclick = () => { stop(); tradeList(id); };
  }

  // ---- the line ----
  const frac = (m) => (m - T.entry) / span, W = () => trk.clientWidth - 16;
  // green for the minutes the trade was in profit after charges, red for the minutes it was in loss: the same figure the finished story shows at the handle
  const tone = (() => {
    const at = (i) => (i / span * 100).toFixed(3) + '%', stops = []; let from = 0;
    for (let i = 1; i <= span; i++) { const up = series[i].total >= 0; if (i < span && series[i + 1].total >= 0 === up) continue; stops.push(`var(--${up ? 'up' : 'dn'}) ${at(from)} ${at(i)}`); from = i; }
    return `linear-gradient(90deg,${stops.join(',')})`;
  })();
  q('.run').style.background = q('.far').style.background = tone;
  const upTo = (s, m) => { q(s).style.clipPath = `inset(0 ${(100 - clamp(frac(m), 0, 1) * 100).toFixed(3)}% 0 0)`; };
  function paint(vis = pos) {
    knob.style.transform = `translateX(${frac(vis) * W()}px)`; upTo('.run', vis); upTo('.far', reach());
    q('.tp-t').textContent = tm(Math.round(pos)); range.value = Math.round(pos);
    const hit = T.fills.find((x) => x.t === Math.round(pos)); range.setAttribute('aria-valuetext', tm(Math.round(pos)) + (hit ? ', ' + hit.lbl : '') + (f.step === 'edge' ? '' : series[Math.round(pos) - T.entry].total >= 0 ? ', in profit' : ', in loss'));
  }
  function dots() { q('.dts').innerHTML = f.step === 'edge' && !f.max ? '' : T.fills.map((x, i) => `<i class="dot ${x.side === 'S' ? 's' : ''} ${done() || i <= (f.max || 0) ? '' : 'no'}" style="left:calc(8px + ${frac(x.t)} * (100% - 16px))"></i>`).join(''); }
  // move time. While it's being told the candles themselves wind back and forward; once finished a cursor moves over the whole trade
  function seek(m, vis) {
    pos = clamp(m, T.entry, T.exit); const k = Math.round(pos); paint(vis);
    if (k !== sent && fr) { sent = k; chartCall(fr, done() ? { type: 'cursor', t: k } : { type: 'clock', end: k }); if (done()) readout(); }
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
  function stop() { cancelAnimationFrame(raf); raf = 0; playB.innerHTML = `<span style="margin-left:2px">${ic('play', 20)}</span>`; playB.setAttribute('aria-label', 'Play'); }
  function run(to, ms, then) {
    stop(); const from = pos, t0 = performance.now(); playB.innerHTML = ic('pause', 20, 3); playB.setAttribute('aria-label', 'Pause'); knob.classList.remove('rest');
    const tick = () => { if (!el.isConnected) return; const k = RM ? 1 : clamp((performance.now() - t0) / ms, 0, 1); seek(from + (to - from) * k); if (k < 1) raf = requestAnimationFrame(tick); else { stop(); then && then(); } };
    raf = requestAnimationFrame(tick);
  }
  function playOn() {
    if (done()) { if (pos >= T.exit) seek(T.entry); run(T.exit, replayMs(T.exit - pos) * 2); return; }
    const i = T.fills.findIndex((x) => x.t > pos + .01); if (i < 0) { ask('tk'); return; }
    f.step = 'replay'; f.fi = i; keep(); caption(); run(T.fills[i].t, replayMs(T.fills[i].t - pos), () => { haptic(); ask(i); });
  }
  playB.onclick = () => { if (raf) { stop(); if (!done()) caption(); } else playOn(); };

  // ---- under the line: a question, what's happening, or the finished story ----
  function swap(html, cls = '') {
    const had = dock.contains(document.activeElement), old = $('.dk:not(.out)', dock), d = h(`<div class="dk ${cls}">${html}</div>`);
    if (old) { old.classList.add('out'); old.inert = true; setTimeout(() => old.remove(), 110); } dock.appendChild(d);
    if (had) { const t = $('.qq', d); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } } return d;
  }
  const mark = (x) => `<span class="mark ${x.side === 'S' ? 's' : ''}">${x.lbl}</span>`;
  function ask(i) {
    mode = 'ask'; at = i; const tk = i === 'tk', edge = i === 0, x = T.fills[i];
    if (tk) set('takeaway', n, T.exit); else set(edge ? 'edge' : 'fill', i, x.t);
    lock(); dots(); seek(tk ? T.exit : x.t);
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
    mode = 'cap'; const x = T.fills[chapterAt(pos)]; lock(); dots(); note();
    swap(`<div class="eb">${mark(x)}${tm(x.t)}</div><p class="cap">${raf || f.step === 'replay' ? 'Playing on to the next fill' : dragging ? '' : 'Paused. Tap play to carry on'}</p>`);
  }
  // until the edge is given or skipped, nothing about the rest of the trade shows: no fills on the line, no times
  function lock() { const l = f.step === 'edge' && !(story(id) || {}).edge; q('.lock').hidden = !l; trk.toggleAttribute('data-locked', l); playB.disabled = l; range.disabled = l; q('.tp-t').style.visibility = l ? 'hidden' : ''; }
  function draw() {
    penOn = true; mode = 'draw'; chartCall(fr, { type: 'pen', on: true, col: '#e42a99' });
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
    mode = 'fin'; el.classList.add('done'); lock(); dots(); note(); const nx = after();
    const d = swap(`<div class="top"><div class="pl"></div>${nx ? `<button class="pbtn txt nx">${nx[0]}${ic('chevR', 14, 2)}</button>` : ''}</div><div class="row"></div>`, 'fin');
    if (nx) $('.nx', d).onclick = nx[1]; buttons(); readout();
  }
  async function end() {
    haptic(); const st = ensureStory(id); st.done = true; st.skipped = false; st.deleted = false; f.step = 'ready'; if (f.from !== 'orders') S.ready.push(id); save(); log('story_ready', { trade: id });
    header(); fin(); toast('Story ready. Drag the line to see your P&L');
    chartCall(fr, { type: 'clock', end: 374 }); await wait(90); const w = fitFor(T, drawn(id), ['n', 'o']); chartCall(fr, { type: 'fit', from: w.from, to: w.to }); await wait(90);
    const img = await chartSnap(fr, 'idx-plot', 'image/jpeg', .8); if (img) { S.snaps[id] = img; save(); } if (!el.isConnected) return; sent = null; seek(T.exit);
  }
  el._render = () => { if (!done() || !told(id)) return; header(); buttons(); readout(); note(); };
  el._onback = el._render;

  // ---- dragging: 1:1 under the finger, sticky at each fill, elastic past what's been told ----
  let snapped = null;
  const fromX = (x) => { const r = trk.getBoundingClientRect(), s = r.width / trk.clientWidth; return T.entry + (x - r.left - 8 * s) / (W() * s) * span; };
  function drag(e) {
    const raw = fromX(e.clientX), lim = reach(); let m = clamp(raw, T.entry, lim), vis = m; const near = T.fills.find((x) => x.t <= lim && Math.abs(x.t - m) / span * W() < 7);
    if (near) { m = vis = near.t; if (snapped !== near.t) haptic(); } snapped = near ? near.t : null; if (raw > lim) vis = lim + (Math.min(raw, T.exit + 1) - lim) * .12; seek(m, vis);
  }
  trk.addEventListener('pointerdown', (e) => { if (range.disabled || penOn) return; stop(); dragging = true; snapped = null; knob.classList.remove('rest'); trk.setPointerCapture(e.pointerId); drag(e); if (!done() && mode !== 'cap') caption(); });
  trk.addEventListener('pointermove', (e) => { if (!dragging) return; const i = chapterAt(pos); drag(e); if (!done() && chapterAt(pos) !== i) caption(); });
  const up = () => {
    if (!dragging) return; dragging = false; knob.classList.add('rest'); paint(); if (done()) { log('pnl_scrubbed', { trade: id }); return; }
    const i = fillAt(pos); if (i >= 0) ask(i); else { f.step = 'fill'; f.fi = Math.max(1, chapterAt(pos)); keep(); caption(); }
  };
  trk.addEventListener('pointerup', up); trk.addEventListener('pointercancel', up);
  range.addEventListener('input', () => { stop(); seek(Math.min(+range.value, reach())); if (done()) return; const i = fillAt(pos); if (i >= 0) ask(i); else caption(); });
  const rs = () => paint(); addEventListener('resize', rs);

  el._start = () => {
    const strokes = drawn(id);
    // card-shaped placeholders until the charts have drawn, then they fade in
    const box = q('.ch'); box.innerHTML = '<i class="sk"></i><i class="sk"></i>'; fr = h(chartFrame(T, { mode: 'stage', strokes, ...(done() ? { end: 374, fit: fitFor(T, strokes, ['n', 'o']) } : { end: f.clock }) })); box.appendChild(fr);
    CHART_ON[fr.dataset.cid] = (m) => {
      if (m.type === 'ready') { fr.classList.add('ok'); fr._ready = true; sent = null; seek(pos); }
      else if (m.type === 'changed') chartStrokes(fr, false).then((r) => { if (penOn) { S.drafts[id] = r.strokes; save(); } });
      else if (m.type === 'limit') toast('Up to 20 strokes. Undo to draw more');
      else if (m.type === 'cross' && done() && !raf && !dragging && m.t != null && m.t >= T.entry && m.t <= T.exit) seek(m.t);
      else if (m.type === 'marker' && !raf && !penOn) { closed = -1; noted = ''; if (done()) seek(T.fills[m.i].t); else if (m.i <= f.max) ask(m.i); note(); }
      else if (m.type === 'noteClose') closed = m.i;
      else if (m.type === 'noteTap' && !raf && !penOn) { if (done()) storyWords(id, seek); else if (mode !== 'ask') ask(m.i); }
    };
    header(); stop(); if (done()) { pos = T.exit; fin(); paint(); } else ask(f.step === 'edge' ? 0 : f.step === 'takeaway' ? 'tk' : f.fi);
  };
  // the demo rail's "Answer for me"
  el._auto = () => { const d = $('.dk:not(.out)', dock), ta = $('textarea', d); if (mode !== 'ask' || raf || !ta) return false; ta.value = sampleWords(id, at); ta.dispatchEvent(new Event('input')); $('[data-go]', d).click(); return true; };
  el._done = done; el._words = () => storyWords(id, seek);
  el._onclose = () => { stop(); removeEventListener('resize', rs); if (fr) delete CHART_ON[fr.dataset.cid]; };
  return el;
}
