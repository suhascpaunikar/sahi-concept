/* ===== Variant 3: Storyboard =====
   The trade as a page. The chart stays on top; under it, one block per moment with its own field. Scrolling is time:
   between two blocks the candles print or rewind with the scroll, and the chart holds still while a block is in reading
   position. Everything saves as it's typed, so the telling and the finished story are the same page. */
function variantStoryboard(id) {
  const T = TR[id], f = F(), n = lastFill(T), series = pnlSeries(T);
  if (f.step === 'replay') { f.step = 'fill'; f.clock = T.fills[f.fi].t; }
  let fr = null, sent = null, on = -1, glideRaf = 0, pen = false, moved = f.step !== 'edge';
  const done = () => F().step === 'ready', opened = () => !!ensureStory(id).edge && F().step !== 'edge';
  const el = h(`<section class="sb" aria-label="Tell this trade's story">${tellHead(id)}<div class="ch"></div><div class="sb-strip"></div><div class="sb-scroll" tabindex="-1"></div><div class="sb-bar"></div></section>`);
  const q = (s) => $(s, el), sc = q('.sb-scroll'); wireHead(el, id);
  const fillsN = T.fills.length;                                   // blocks: 0 the edge, 1..n the fills, n+1 the takeaway
  const minuteOf = (i) => T.fills[Math.min(i, n)].t;

  function block(i, fresh) {
    const tk = i === fillsN, x = T.fills[i], st = ensureStory(id), val = tk ? st.takeaway : words(id, i), next = T.fills[i + 1];
    const li = h(`<li class="sb-m ${fresh && i ? 'new' : ''}" data-i="${i}" style="--i:${i}"><i class="nd"></i><div class="eb">${tk ? 'After the exit' : `<span class="tag2 ${x.side === 'S' ? 's' : ''}">${x.lbl}</span>${tm(x.t)}`}</div>
      <label for="f-s${i}">${tk ? 'Anything you want to remember from this one?' : i ? FILL_ASK(T, i) : 'What was your edge here?'}</label>${fieldHTML('s' + i, val === 'Drawn on the chart' ? '' : val, i === 0 ? 'What did you see?' : 'A few words, if you like')}
      ${i === 0 ? `<div class="under"></div>` : ''}${next && opened() ? `<span class="gap">${next.t - x.t} min later</span>` : ''}</li>`);
    const ta = wireField(li, () => sampleWords(id, tk ? 'tk' : i), (t) => { if (tk) { st.takeaway = t.trim(); save(); } else if (i) saveNote(id, i, t); else if (opened()) { saveEdge(id, t); under(); } bar(); }, () => { if (!opened()) { q('[data-open]').click(); return; } const nx = $(`#f-s${i + 1}`, el); if (nx) glide(i + 1, () => nx.focus({ preventScroll: true })); });
    ta.addEventListener('focus', () => { if (opened() && on !== i) glide(i); });
    return li;
  }
  const strokesN = () => { const st = story(id) || {}; return (S.drafts[id] || (st.edge && st.edge.strokes) || []).length; };
  function under() {
    const u = q('.under'), st = story(id) || {}, tags = opened() && st.edge && st.edge.tags || []; if (!u) return;
    u.innerHTML = `<button class="pbtn txt" data-draw>${ic('pencil', 16, 1.9)}${strokesN() ? 'Edit drawing' : 'Draw it'}</button>${tags.length ? `<span class="tags">Tagged ${esc(tags.join(', '))}</span>` : ''}`;
    $('[data-draw]', u).onclick = () => { glide(0, () => { pen = true; chartCall(fr, { type: 'pen', on: true, col: '#e42a99' }); strip(); }); };
  }
  function build(fresh) {
    const ol = h('<ol class="sb-l"></ol>'); sc.innerHTML = '';
    for (let i = 0; i <= (opened() || done() ? fillsN : 0); i++) ol.appendChild(block(i, fresh));
    sc.appendChild(ol); $$('textarea', ol).forEach((t) => t._size()); under();
    if (!opened()) sc.appendChild(h('<p class="sb-lock">Your adds and exits appear here once you’ve said why you got in. Nothing after the entry shows until then.</p>'));
    else sc.appendChild(h('<div class="sb-end"></div>'));
    tail(); bar(); strip();
  }
  function tail() { const e = q('.sb-end'); if (!e) return; const nx = done() && nextTold(id); e.innerHTML = nx ? `<button class="pbtn txt" data-nx>Next trade, ${tm(TR[nx].entry)}${ic('chevR', 14, 2)}</button>` : ''; const b = $('[data-nx]', e); if (b) b.onclick = () => { F().cur = null; enter(nx); }; room(); }
  // room under the last block, so it can reach reading position too
  function room() { const e = q('.sb-end'), last = q('.sb-m:last-child'); if (!e || !last) return; e.style.minHeight = Math.max(24, sc.clientHeight - last.offsetHeight - PAD) + 'px'; }

  function strip() {
    const s_ = q('.sb-strip'), m = clamp(sent == null ? f.clock : sent, T.entry, T.exit);
    if (pen) { if (!$('.dr', s_)) { s_.innerHTML = '<span>Circle what you saw</span><span class="dr"><button class="pbtn txt" data-u>Undo</button><button class="pbtn txt" data-ok>Done</button></span>'; $('[data-u]', s_).onclick = () => chartCall(fr, { type: 'undo' }); $('[data-ok]', s_).onclick = () => { pen = false; chartCall(fr, { type: 'pen', on: false }); strip(); under(); bar(); }; } return; }
    const r = series[m - T.entry];
    s_.innerHTML = `<b>${tm(m)}</b>` + (done() ? `<span class="pl"><b class="${r.total >= 0 ? 'pos' : 'neg'}">${inr(r.total)}</b> ${m === T.exit ? 'after charges' : 'at this point'}</span>` : `<span>${opened() ? moved ? '' : 'Scroll to move through the trade' : 'The rest is hidden'}</span>`);
  }
  function bar() {
    const b = q('.sb-bar'), st = ensureStory(id);
    if (done()) {
      b.innerHTML = `<div class="two"><button class="pbtn" data-save aria-pressed="${!!st.saved}">${st.saved ? ic('check', 15, 2.2) + 'Saved' : 'Save to Library'}</button><button class="pbtn pri" data-share>${ic('share', 15, 2)}Share</button></div>`;
      $('[data-save]', b).onclick = () => { toggleSave(id); bar(); }; $('[data-share]', b).onclick = () => openShare(id, 'storyboard'); return;
    }
    if (!opened()) {
      const ta = $('#f-s0', el), ok = !!(ta && ta.value.trim()) || strokesN() > 0;
      if (!$('[data-open]', b)) { b.innerHTML = '<button class="pbtn txt" style="margin-left:-10px" data-none>No edge</button><button class="pbtn pri" data-open>Show what came next</button>'; $('[data-open]', b).onclick = () => open_(true); $('[data-none]', b).onclick = () => open_(false); }
      $('[data-open]', b).disabled = !ok; return;
    }
    const got = T.fills.slice(1).filter((_, k) => words(id, k + 1)).length;
    if (!$('[data-fin]', b)) { b.innerHTML = '<span class="opt"></span><button class="pbtn pri" data-fin>Finish story</button>'; $('[data-fin]', b).onclick = fin; }
    $('.opt', b).textContent = `${got} of ${n} reason${n > 1 ? 's' : ''} added`;
  }
  function open_(withEdge) {
    if (withEdge) saveEdge(id, $('#f-s0', el).value); else { delete S.drafts[id]; ensureStory(id).edge = null; saveEdge(id, ''); }
    log(withEdge ? 'edge_answered' : 'edge_skipped', { trade: id }); setFlow('fill', 1, T.entry); build(true); sc.scrollTop = 0; on = -1; glide(1);
  }
  async function fin() { haptic(); const st = ensureStory(id); st.done = true; F().step = 'ready'; el.replaceChild(h(tellHead(id)), q('.tb')); wireHead(el, id); tail(); bar(); strip(); toast('Story ready. Scroll to see your P&L at each moment'); await finishStory(id, fr); }

  // ---- scroll is time ----
  const PAD = 10, top_ = (li) => Math.max(0, +li.dataset.i ? li.offsetTop - PAD : 0), tops = () => $$('.sb-m', sc).map(top_);
  function sync() {
    if (!opened()) return; const a = tops(), s_ = sc.scrollTop; let i = 0; while (i < a.length - 1 && s_ >= a[i + 1] - 1) i++;
    const hold = V.hold / 100, k = i < a.length - 1 ? clamp(((s_ - a[i]) / (a[i + 1] - a[i]) - hold) / Math.max(.05, 1 - 2 * hold), 0, 1) : 0, m = Math.round(minuteOf(i) + (minuteOf(i + 1) - minuteOf(i)) * k), now = k >= 1 ? i + 1 : i;
    const was = moved; if (now > 1) moved = true;
    if (m !== sent && fr) { sent = m; f.clock = m; chartCall(fr, { type: 'clock', end: m }); strip(); } else if (was !== moved) strip();
    if (now !== on) { if (on >= 0 && now > on) haptic(); on = now; $$('.sb-m', sc).forEach((li) => li.classList.toggle('on', +li.dataset.i === now)); if (!done()) setFlow(now > n ? 'takeaway' : 'fill', clamp(now, 1, n)); save(); }
  }
  function glide(i, then) {
    cancelAnimationFrame(glideRaf); const li = $(`.sb-m[data-i="${i}"]`, sc); if (!li) { then && then(); return; }
    const from = sc.scrollTop, to = clamp(top_(li), 0, sc.scrollHeight - sc.clientHeight), my = GEN; if (Math.abs(to - from) < 2) { sync(); then && then(); return; }
    const ms = RM ? 0 : clamp(Math.abs(to - from) * 4.2, 380, 1100) / V.speed, t0 = performance.now(), ease = (k) => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    const tick = () => { if (my !== GEN || !el.isConnected) return; const k = ms ? clamp((performance.now() - t0) / ms, 0, 1) : 1; sc.scrollTop = from + (to - from) * ease(k); if (k < 1) glideRaf = requestAnimationFrame(tick); else { glideRaf = 0; sync(); then && then(); } }; glideRaf = requestAnimationFrame(tick);
  }
  ['wheel', 'touchstart', 'pointerdown'].forEach((e) => sc.addEventListener(e, () => cancelAnimationFrame(glideRaf), { passive: true }));
  sc.addEventListener('scroll', sync, { passive: true });
  el._render = () => { const st = story(id); if (!st || st.deleted || !done()) return; const keep = sc.scrollTop; build(false); sc.scrollTop = keep; on = -1; sync(); $('.tb-t b', el).textContent = titleOf(id); };
  el._tune = () => { room(); on = -1; sync(); };

  el._start = () => {
    el.style.setProperty('--ch', clamp(Math.round($('#app').clientHeight * .42), 280, 384) + 'px');
    const st = story(id) || {}, strokes = S.drafts[id] || (st.edge && st.edge.strokes) || []; build(false);
    const go = done() ? 0 : f.step === 'edge' ? 0 : f.step === 'takeaway' ? fillsN : f.fi, li = $(`.sb-m[data-i="${go}"]`, sc); if (go && li) sc.scrollTop = top_(li);
    sent = opened() ? minuteOf(go) : T.entry; f.clock = sent; strip(); sync(); if (!opened()) q('.sb-m').classList.add('on');
    fr = tellChart(q('.ch'), T, { end: sent, strokes }, (m) => {
      if (m.type === 'ready') { const s_ = sent; sent = null; if (opened()) sync(); else sent = s_; }
      else if (m.type === 'changed') chartStrokes(fr, false).then((r) => { if (r) { S.drafts[id] = r.strokes; if (opened()) saveEdge(id, $('#f-s0', el).value); save(); bar(); } });
      else if (m.type === 'marker' && !pen && opened()) glide(m.i);
    });
  };
  el._onclose = () => { cancelAnimationFrame(glideRaf); delete CHART_ON[fr && fr.dataset.cid]; };
  return el;
}
