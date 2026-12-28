/* Trade Stories adapter for the payoff prototype (prototype/payoff-mobile). build.py injects this into the payoff
   prototype's own index.html, just before its init() runs, so every chart in Trade Stories is the payoff chart
   itself: same code, data, look and gestures. The adapter sets it up for one trade:
   - the clock: "now" is a minute of the trade's day, so nothing after it exists; the parent can play it forward;
   - the contract (CE or PE), each chart's timeframe, EMA and the trader's saved lines;
   - the fills, drawn through payoff's own payoffOver hook: story labels on the Nifty chart ("Entry", "Added 50%",
     "Booked 50%", "Exit") and B/S price tags with the SL on the option chart;
   - solo modes (share card, web page) show the Nifty chart alone; the option chart and its prices never show;
   - the trader's words at a fill, in a white callout by its label;
   - the pencil, a P&L cursor line, the crosshair time, marker taps and snapshots, over postMessage.
   Modes: card (in a scrolling list), stage (pinned in the chat), full (full screen with the pencil),
   story (S3), share (the share card, Nifty only), web (S6 page, Nifty only). */
const STORY = (() => {
  let P = {};
  try { P = JSON.parse(decodeURIComponent(location.hash.slice(1))); } catch (e) { P = {}; }
  const DI = E.dayIdx(P.day || '2026-10-13');
  const base = () => calDay(DI) * DAY + OPEN_MIN;
  const toCal = (m) => base() + m;                 // minutes since 9:15 on the trade's day -> payoff calendar minutes
  const fromCal = (t) => t - base();
  const solo = P.mode === 'share' || P.mode === 'web';
  const fills = P.fills || [];
  const st = { pen: false, col: '#e42a99', strokes: (P.strokes || []).map((s) => ({ ...s })), cur: null, showStrokes: P.showStrokes !== false, cursor: null, f: 0, places: {}, drawn: 0, hits: [], crossT: undefined, note: null, mctx: document.createElement('canvas').getContext('2d') };
  let endMin = P.end != null ? P.end : 374, end = E.OPEN + endMin + 1, playing = 0;
  const SLC = '#f2545f';
  const send = (msg) => { try { parent.postMessage({ src: 'story-chart', id: P.id, ...msg }, '*'); } catch (e) { /* not embedded */ } };

  function pre() {
    const cls = ['story'];
    if (solo) cls.push('story-solo');
    if (P.mode === 'card' || P.mode === 'story' || P.mode === 'web') cls.push('story-scroll');
    document.documentElement.classList.add(...cls);
    if (P.dpr) { try { Object.defineProperty(window, 'devicePixelRatio', { get: () => P.dpr, configurable: true }); } catch (e) { /* keep the device's */ } }
    MK.nowT = () => E.tOf(DI, end);
    MK.closed = () => false;
    MK.ticking = () => false;
    MK.mod = end;
    MK.opt = E.contract(P.k || 'CE', 22500, '2026-10-19');
    Object.assign(CH.opt, optNames(MK.opt));
    liveTick = () => {};
    showCoach = () => {};
    showPayoffTip = () => {};
    cleanURL = () => {};
    setPayoff = () => {};
    openOrderPanel = () => {};
    const fv = finalValues; finalValues = () => { fv(); MK.mod = end; };
    const q0 = quotes; quotes = () => {
      q0();
      // the last price is the last candle's close. payoff models the option's price from start-up, which drifts once the clock plays on
      const T = MK.nowT(); CH.idx.ltp = CH.idx.tag = E.pathAt(T - 1e-6);
      if (MK.opt) CH.opt.ltp = CH.opt.tag = Math.max(E.TICK, E.roundTick(E.optionCloseBefore(MK.opt, T)));
      CH.idx.prev = E.pathAt(E.tOf(DI, E.OPEN), true);
      if (MK.opt) CH.opt.prev = Math.max(E.TICK, E.roundTick(E.optionCloseBefore(MK.opt, E.tOf(DI, E.OPEN))));
    };
    CH.idx.tf = P.tfN || '1m'; CH.opt.tf = P.tfO || '1m';
    CH.idx.ind.ema = true; CH.opt.ind.ema = true;
    CH.idx.draws = [
      ...(P.hN || []).map((p) => ({ tool: 'hline', a: { t: toCal(P.f0 || 0), p }, b: { t: toCal(P.f0 || 0), p } })),
      ...(P.tN || []).map((d) => ({ tool: 'trend', a: { t: toCal(d.t1), p: d.p1 }, b: { t: toCal(d.t2), p: d.p2 } })),
    ];
    const cl = computeLayout;
    computeLayout = function () {
      cl();
      if (solo) {
        // the Nifty chart alone; the option chart sits out of view and its prices never show
        L.cards.idx = { x: 4, y: 4, w: L.W - 8, h: L.H - 8, padB: 0 };
        L.divY = L.H + 60; L.gap = 16.5;
        L.cards.opt = { x: 4, y: L.H + 80, w: L.W - 8, h: 220, padB: 0 };
      } else {
        // no top bar: the two cards start at the top of the frame
        const dy = L.cards.idx.y - 4;
        if (dy > 0) { L.cards.idx.y = 4; L.cards.idx.h += dy / 2; L.divY = 4 + L.cards.idx.h; L.cards.opt.y = L.divY + L.gap; L.cards.opt.h += dy / 2; }
      }
      for (const id of CHART_IDS) { const c = L.cards[id]; c.paneT = P.mode === 'share' ? 10 : 52; c.paneB = c.h - 24 - c.padB; }
    };
    const po = payoffOver;
    payoffOver = function (id, ctx, g) { po(id, ctx, g); try { over(id, ctx, g); } catch (e) { /* keep the chart drawing */ } };
    MV.lead = slide; MV.wait = true;   // nothing eases until the first view is in place
  }

  /* ---- movement ----
     payoff moves its charts smoothly by itself (35_move.js). What's added here is what only a story has: time that plays, and the labels on
     the fills. How far the next candle is on its way in, as a part of a candle; st.f is how far time is past the clock's minute, -0.5 to 0.5 */
  function slide(c) {
    const tf = TF[c.tf] || 1; if (!st.f || tf >= 375) return 0; const m = endMin + st.f, a = Math.floor(m), bar = (k) => Math.floor(k / tf);
    return bar(a) + (bar(a + 1) - bar(a)) * (m - a) - bar(endMin);
  }
  // a label that changes sides glides there. x, y: where it belongs now; ax, ay: the candle it belongs to. Moving with its candle, or being held
  // at the chart's edge, isn't a change of place, so then it's drawn exactly where it belongs
  function calm(key, x, y, ax, ay) {
    const now = performance.now(), q = st.places[key], n = { x, y, ax, ay, ex: 0, ey: 0, n: st.drawn, t: now }; st.places[key] = n;
    if (!q || q.n !== st.drawn - 1 || MV.idx.still) return n;
    const k = Math.exp(-Math.min(34, now - q.t) / 65), dx = x - q.x, dy = y - q.y, jx = dx - (ax - q.ax), jy = dy - (ay - q.ay); n.ex = q.ex * k; n.ey = q.ey * k;
    if (Math.hypot(dx, dy) > 10 && Math.hypot(jx, jy) > 10) { n.ex -= jx; n.ey -= jy; }
    if (Math.hypot(n.ex, n.ey) < .3) n.ex = n.ey = 0; else redraw('idx'); return n;
  }
  // the clock: candles up to the end of minute m exist, nothing after
  function setEnd(m) {
    endMin = m; end = E.OPEN + m + 1; MK.mod = end;
    resetData(); CH.idx._fut = CH.opt._fut = null;
    quotes(); updateHeaders(); redraw();
  }
  function play(to, ms) {
    const from = endMin, t0 = performance.now(), my = ++playing;
    const step = () => {
      if (my !== playing) return;
      const k = Math.min(1, (performance.now() - t0) / Math.max(1, ms));
      const m = Math.round(from + (to - from) * k);
      if (m !== endMin) setEnd(m);
      if (k < 1) requestAnimationFrame(step); else send({ type: 'played', at: to });
    };
    requestAnimationFrame(step);
  }

  // the bar that holds minute m on this chart (its timeframe), or null
  function barAt(g, m) {
    const t = toCal(m); let lo = 0, hi = g.bars.length - 1, ans = -1;
    while (lo <= hi) { const mid = (lo + hi) >> 1; if (g.bars[mid].t <= t) { ans = mid; lo = mid + 1; } else hi = mid - 1; }
    return ans < 0 ? null : { i: ans, b: g.bars[ans] };
  }
  function over(id, ctx, g) {
    const X = (m) => timeToX(g, toCal(m)), Y = (p) => g.p2y(p);
    ctx.save();
    if (id === 'idx') { st.hits = []; st.drawn++; }
    const shown = fills.map((f, i) => ({ ...f, i })).filter((f) => f.t <= endMin);
    if (id === 'opt' && !solo) {
      // SL: dashed line with each move, up to the exit or the clock
      const sl = P.slPath || [];
      if (sl.length) {
        const stop = Math.min(P.slEnd != null ? P.slEnd : endMin, endMin);
        ctx.strokeStyle = SLC; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]); ctx.beginPath();
        sl.forEach((q, j) => {
          if (q[0] > stop) return;
          const xb = X(Math.min(stop, j + 1 < sl.length ? sl[j + 1][0] : stop)), xa = j ? X(q[0]) : X(q[0]) - 18, y = Y(q[1]);
          if (j) ctx.lineTo(xa, y); else ctx.moveTo(xa, y); ctx.lineTo(xb, y);
        });
        ctx.stroke(); ctx.setLineDash([]);
        const y0 = Y(sl[0][1]), lx = Math.max(4, X(sl[0][0]) - 64);
        if (y0 > g.pT + 30 && y0 < g.pB - 8) { ctx.font = '600 10.5px SahiSansQW, sans-serif'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; const t = `SL ${sl[0][1]}`, w = ctx.measureText(t).width + 8; ctx.fillStyle = 'rgba(23,23,23,.9)'; ctx.fillRect(lx, y0 - 17, w, 15); ctx.fillStyle = SLC; ctx.fillText(t, lx + 4, y0 - 9); }
        sl.slice(1).forEach((q) => { if (q[0] > stop) return; ctx.fillStyle = SLC; ctx.beginPath(); ctx.arc(X(q[0]), Y(q[1]), 3.2, 0, 7); ctx.fill(); });
      }
    }
    // fills: story labels on Nifty, B/S price tags on the option
    // Nifty labels keep clear of payoff's own high, low and EMA labels. The newest fill is placed first, so it always has its label
    const placed = id === 'idx' ? taken(ctx, g) : [], put = [];
    shown.slice().reverse().forEach((f) => {
      const x = X(f.t); if (x < -30 || x > g.paneR + 30) return;
      const bb = barAt(g, f.t); if (!bb) return;
      const buy = f.side === 'B';
      if (id === 'idx') {
        const low = Y(bb.b.l) + 6, high = Y(bb.b.h) - 6, r = { ...pillAt(ctx, g, x, low, high, f.lbl, buy, placed, !put.length), i: f.i };
        if (r.text) {
          const q = calm('f' + f.i, r.x, r.y, x, low); r.x += q.ex; r.y += q.ey;
          if (q.ex || q.ey) { const end = r.y + r.h; r.y0 = r.y > low ? low : high; r.y1 = r.y > low ? r.y : end < high ? end : high; }   // its line follows it round the candle
        }
        put.push(r);
      } else if (!solo) {
        // the fill itself, at its price: a small B or S badge, as order markers show on Sahi charts
        badge(ctx, x, Y(f.p), buy);
      }
    });
    // badges first, so a label is never written over
    put.filter((r) => !r.text).forEach((r) => badge(ctx, r.x + 7, r.y + 7, r.buy)); put.filter((r) => r.text).forEach((r) => pill(ctx, r)); if (id === 'idx') { st.hits = put; placeNote(g); }
    // the pencil
    const pane = id === 'idx' ? 'n' : 'o';
    if (st.showStrokes) st.strokes.filter((s) => s.pane === pane).forEach((s) => { ctx.strokeStyle = s.col; ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); s.pts.forEach((p, j) => { const x = X(p[0]), y = Y(p[1]); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); });
    // P&L cursor from the story screen
    if (st.cursor != null) {
      const dp = CH[id].dpr || 1, x = (Math.round(X(st.cursor) * dp) + (Math.round(dp) % 2 ? .5 : 0)) / dp;
      ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, g.pT); ctx.lineTo(x, g.pB); ctx.stroke();
      // between two minutes the dot is on its way from one close to the next
      const m0 = Math.floor(st.cursor + 1e-6), a = barAt(g, m0), b = barAt(g, m0 + 1), k = clamp(st.cursor - m0, 0, 1); if (a) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, Y(a.b.c + (b ? (b.b.c - a.b.c) * k : 0)), 3.5, 0, 7); ctx.fill(); }
    }
    ctx.restore();
    // report payoff's own crosshair, so the story screen can show the P&L at that minute
    // whichever chart it's on reports it
    const cr = CH[id].cross; if (cr || !CH.idx.cross && !CH.opt.cross) {
      let t = cr ? fromCal(xToTime(g, cr.x)) : null; if (t != null && Math.abs(t - Math.round(t)) < .02) t = Math.round(t);
      if (t !== st.crossT) { st.crossT = t; send({ type: 'cross', t }); }
    }
  }
  function badge(ctx, x, y, buy) {
    ctx.beginPath(); ctx.arc(x, y, 7, 0, 7);
    if (buy) { ctx.fillStyle = '#fff'; ctx.fill(); } else { ctx.fillStyle = '#171717'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.3; ctx.stroke(); }
    ctx.fillStyle = buy ? '#000' : '#fff'; ctx.font = '700 8.5px SahiSansQW, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(buy ? 'B' : 'S', x, y + .5); ctx.textAlign = 'left';
  }
  // what payoff already writes on the Nifty chart: the high and low of the view, and the EMA legend
  function taken(ctx, g) {
    const out = CH.idx.opts.legend && P.mode !== 'share' ? [{ x: 8, y: g.pT + 2, w: 122, h: 22 }] : [];
    if (CH.idx.opts.hilo && g.ih >= 0) {
      ctx.font = FONT_HL;
      for (const [i, p] of [[g.ih, g.hi], [g.il, g.lo]]) { const b = g.bars[i]; if (!b) continue; const x = timeToX(g, b.t), w = ctx.measureText(fmtP(p, 'idx')).width + 26, right = x + w < g.paneR - 2; out.push({ x: right ? x : x - w, y: g.p2y(p) - 8, w, h: 16 }); }
    }
    return out;
  }
  // a fill's label: white for buys, below the candle; outlined for sells, above it; the other side when that one is full.
  // With no room on either side it becomes the option chart's B or S badge, so labels never cover each other
  function pillAt(ctx, g, x, yLow, yHigh, text, buy, placed, newest) {
    ctx.font = '600 10.5px SahiSansQW, sans-serif'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const w = ctx.measureText(text).width + 12, hh = 18; let xx = 0;
    const free = (y) => !placed.some((r) => xx < r.x + r.w + 3 && xx + w + 3 > r.x && y < r.y + r.h + 3 && y + hh + 3 > r.y);
    let yy = null, dir = 1;
    // centred on its fill first, then to its left, then to its right
    for (const [off, d] of [x - w / 2, x - w + 9, x - 9].flatMap((o) => (buy ? [1, -1] : [-1, 1]).map((s) => [o, s]))) {
      xx = clamp(off, 2, g.paneR - w - 2);
      for (let k = 0; k < 5 && yy == null; k++) { const y = d > 0 ? yLow + 6 + k * (hh + 4) : yHigh - 6 - hh - k * (hh + 4); if (y < g.pT + 2 || y + hh > g.pB - 2) break; if (free(y)) { yy = y; dir = d; } }
      if (yy != null) break;
    }
    if (yy == null && newest) { xx = clamp(x - w / 2, 2, g.paneR - w - 2); yy = clamp(buy ? yLow + 6 : yHigh - 6 - hh, g.pT + 2, g.pB - hh - 2); dir = buy ? 1 : -1; }
    if (yy == null) {
      const at = (y) => ({ x: x - 7, y: clamp(y, g.pT + 9, g.pB - 9) - 7, w: 14, h: 14, buy }), clear = (b) => !placed.some((r) => b.x < r.x + r.w && b.x + 14 > r.x && b.y < r.y + r.h && b.y + 14 > r.y);
      const b = [at(buy ? yLow + 5 : yHigh - 5), at(buy ? yHigh - 5 : yLow + 5)], r = b.find(clear) || b[0]; placed.push(r); return r;
    }
    const r = { x: xx, y: yy, w, h: hh, text, buy, x0: x, y0: dir > 0 ? yLow : yHigh, y1: dir > 0 ? yy : yy + hh }; placed.push(r); return r;
  }
  function pill(ctx, r) {
    const { x: xx, y: yy, w, h: hh, text, buy } = r; ctx.font = '600 10.5px SahiSansQW, sans-serif'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(r.x0, r.y0); ctx.lineTo(r.x0, r.y1); ctx.stroke();
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(xx, yy, w, hh, hh / 2) : ctx.rect(xx, yy, w, hh);
    if (buy) { ctx.fillStyle = '#fff'; ctx.fill(); ctx.fillStyle = '#000'; }
    else { ctx.fillStyle = '#171717'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.fillStyle = '#fff'; }
    ctx.fillText(text, xx + 6, yy + hh / 2 + .5);
  }

  // the trader's note: their words at one fill, in a white callout pointing at that fill's label. It moves with the chart
  function setNote(m) {
    if (st.note) { st.note.el.remove(); st.note = null; }
    if (!m.text) return;
    const el = document.createElement('div'); el.className = 'snote'; el.hidden = true;
    el.innerHTML = '<div class="in"><i class="ar"></i><button class="tx"><b></b><span></span></button><button class="cl" aria-label="Close note"><svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>';
    el.querySelector('b').textContent = m.text; el.querySelector('.tx span').textContent = m.sub;
    el.querySelector('.tx').onclick = () => send({ type: 'noteTap', i: m.i }); el.querySelector('.cl').onclick = () => { setNote({}); send({ type: 'noteClose', i: m.i }); };
    app.appendChild(el); st.note = { el, i: m.i, at: null }; redraw('idx');
  }
  // the same note with new words: no new entrance
  function noteText(text) { const n = st.note; n.el.querySelector('b').textContent = text; n.w = 0; redraw('idx'); }
  function placeNote(g) {
    const n = st.note; if (!n) return; const el = n.el, c = L.cards.idx, r = st.hits.find((q) => q.i === n.i), cx = r ? r.x + r.w / 2 : -1;
    const show = r && !st.pen && cx > 4 && cx < g.paneR - 2; if (el.hidden === !!show) el.hidden = !show; if (!show) return;
    if (!n.w) { n.w = el.offsetWidth; n.h = el.offsetHeight; }
    const { w, h } = n, GAP = 15.4, SIDE = 16, dp = window.devicePixelRatio || 1, px = (v) => Math.round(v * dp) / dp, last = g.bars.length ? timeToX(g, g.bars[g.bars.length - 1].t) : 0, others = [...st.hits.filter((q) => q !== r), ...taken(st.mctx, g)];
    // as on Sahi's charts: centred on its label and kept 16 px from the screen's edges, below the label. It goes above when below
    // doesn't fit or would hide clearly more candles and labels, and then stays there unless below is clearly better
    const ways = [];
    const x = clamp(cx - w / 2, SIDE - c.x, app.clientWidth - SIDE - w - c.x), ax = clamp(cx - x, 12, w - 12);
    for (const up of [false, true]) {
      const y = up ? r.y - GAP - h : r.y + r.h + GAP;
      let cost = (up ? 6 : 0) + (up ? Math.max(0, g.pT - 2 - y) * 2 : Math.max(0, y + h - (c.h - 4)) * .25);
      for (let i = Math.max(0, g.i0); i <= Math.min(g.bars.length - 1, g.i1); i++) { const b = g.bars[i]; if (!b || b.e) continue; const bx = timeToX(g, b.t); if (bx > x - 2 && bx < x + w + 2 && g.p2y(b.l) > y && g.p2y(b.h) < y + h) cost += 1; }
      others.forEach((q) => { if (q.x < x + w && q.x + q.w > x && q.y < y + h && q.y + q.h > y) cost += 5; });
      if (endMin < 374 && x + w > last + 24) cost += 3;   // more candles are about to print there
      ways.push({ key: '' + up, up, y, cost });
    }
    const best = ways.reduce((a, b) => b.cost < a.cost ? b : a), now = ways.find((q) => q.key === n.at), use = now && now.cost < best.cost + 6 ? now : best; n.at = use.key;
    const q = calm('note' + n.i, x, use.y, r.x, r.y);
    el.classList.toggle('up', use.up); el.style.transform = `translate(${px(c.x + x + q.ex)}px,${px(c.y + use.y + q.ey)}px)`;
    const inn = el.firstChild, at = px(ax); inn.style.transformOrigin = `${at}px ${use.up ? h + 8 : -8}px`; inn.firstChild.style.left = at + 'px';
    // near a corner the arrow takes that corner's room, so the corner tightens, down to 4 px
    const L_ = Math.min(16, Math.max(4, ax - 8)), R_ = Math.min(16, Math.max(4, w - ax - 8)); inn.style.borderRadius = use.up ? `16px 16px ${R_}px ${L_}px` : `${L_}px ${R_}px 16px 16px`;
  }

  // open zoomed so minutes from..to fill the chart, with a little room on the right
  function fitRange(from, to) {
    halt();
    for (const id of CHART_IDS) {
      const c = CH[id], g = c.g; if (!g || !g.bars.length) continue;
      const a = barAt(g, from), b = barAt(g, to); if (!a || !b) continue;
      const count = Math.max(4, b.i - a.i + 1), w = g.paneR;
      c.spacing = clamp(w / (count + 5), 2.2, 24);
      c.ro = 3 - (g.bars.length - 1 - b.i); MV[id].off = slide(c); MV[id].snap = true; MV[id].hold = 0;   // set, not moved to
    }
    redraw();
  }
  function whenDrawn(fn, n = 0) { if ((CH.idx.g && (solo || CH.opt.g)) || n > 60) fn(); else requestAnimationFrame(() => whenDrawn(fn, n + 1)); }

  // the pencil: while it is on, one finger draws on the card it starts on; payoff's own gestures are skipped
  function hit(e) {
    for (const id of CHART_IDS) {
      if (solo && id === 'opt') continue;
      const r = CH[id].el.getBoundingClientRect(), g = CH[id].g; if (!g) continue;
      const x = e.clientX - r.left, y = e.clientY - r.top;
      if (x >= 0 && x <= g.paneR && y >= g.pT && y <= g.pB) return { id, x, y, g };
    }
    return null;
  }
  function bindPen() {
    window.addEventListener('pointerdown', (e) => {
      if (!st.pen || st.cur) return; const h = hit(e); if (!h) return;
      e.stopImmediatePropagation(); e.preventDefault();
      if (st.strokes.length >= 20) { send({ type: 'limit' }); return; }
      st.cur = { pane: h.id === 'idx' ? 'n' : 'o', id: h.id, col: st.col, pts: [[fromCal(xToTime(h.g, h.x)), h.g.y2p(h.y)]], x0: h.x, x1: h.x, y0: h.y, y1: h.y, pid: e.pointerId };
      st.strokes.push(st.cur); try { e.target.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
      redraw(h.id);
    }, true);
    window.addEventListener('pointermove', (e) => {
      const c = st.cur; if (!c || e.pointerId !== c.pid) return; e.stopImmediatePropagation(); e.preventDefault();
      const r = CH[c.id].el.getBoundingClientRect(), g = CH[c.id].g, x = clamp(e.clientX - r.left, 0, g.paneR), y = clamp(e.clientY - r.top, g.pT, g.pB);
      c.pts.push([fromCal(xToTime(g, x)), g.y2p(y)]); c.x0 = Math.min(c.x0, x); c.x1 = Math.max(c.x1, x); c.y0 = Math.min(c.y0, y); c.y1 = Math.max(c.y1, y); redraw(c.id);
    }, true);
    const endS = (e) => {
      const c = st.cur; if (!c || e.pointerId !== c.pid) return; e.stopImmediatePropagation(); st.cur = null;
      c.w = c.x1 - c.x0; c.h = c.y1 - c.y0; ['x0', 'x1', 'y0', 'y1', 'pid', 'id'].forEach((k) => delete c[k]);
      if (c.pts.length < 2) st.strokes.splice(st.strokes.indexOf(c), 1);
      redraw(); send({ type: 'changed', n: st.strokes.length });
    };
    window.addEventListener('pointerup', endS, true); window.addEventListener('pointercancel', endS, true);
  }
  // a tap on a Nifty marker tells the page which fill it is
  function bindTaps() {
    let d0 = null;
    // a touch that catches a chart still moving only stops it
    window.addEventListener('pointerdown', (e) => { if (MV.caught || e.target.closest && e.target.closest('.snote')) { d0 = null; return; } d0 = { x: e.clientX, y: e.clientY, t: performance.now() }; }, true);
    window.addEventListener('pointerup', (e) => {
      if (!d0 || st.pen) return; const moved = Math.hypot(e.clientX - d0.x, e.clientY - d0.y), dt = performance.now() - d0.t; d0 = null;
      if (moved > 8 || dt > 400) return;
      const r = CH.idx.el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      const hitR = st.hits.find((q) => x >= q.x - 4 && x <= q.x + q.w + 4 && y >= q.y - 4 && y <= q.y + q.h + 4);
      if (hitR) send({ type: 'marker', i: hitR.i });
    }, true);
  }
  function snapshot(which, type, q) {
    if (which === 'idx-plot') {
      const c = CH.idx.cv, d = CH.idx.dpr || 1, top = Math.round((L.cards.idx.paneT - 6) * d), hh = c.height - top;
      const t = document.createElement('canvas'); t.width = c.width; t.height = hh; const x = t.getContext('2d');
      x.fillStyle = '#171717'; x.fillRect(0, 0, t.width, hh); x.drawImage(c, 0, top, c.width, hh, 0, 0, c.width, hh);
      return t.toDataURL(type || 'image/jpeg', q || .8);
    }
    const cvs = which === 'idx' ? [CH.idx.cv] : [CH.idx.cv, CH.opt.cv];
    const w = cvs[0].width, gap = Math.round(6 * (CH.idx.dpr || 1)), H = cvs.reduce((s, c) => s + c.height, 0) + gap * (cvs.length - 1);
    const t = document.createElement('canvas'); t.width = w; t.height = H; const x = t.getContext('2d');
    x.fillStyle = '#000'; x.fillRect(0, 0, w, H); let y = 0;
    cvs.forEach((c) => { x.drawImage(c, 0, y); y += c.height + gap; });
    return t.toDataURL(type || 'image/jpeg', q || .8);
  }
  window.addEventListener('message', (e) => {
    const m = e.data; if (!m || m.dst !== 'story-chart') return;
    if (m.type === 'pen') { st.pen = !!m.on; if (m.col) st.col = m.col; redraw('idx'); }
    else if (m.type === 'undo') { st.strokes.pop(); redraw(); send({ type: 'changed', n: st.strokes.length }); }
    else if (m.type === 'clear') { st.strokes.length = 0; redraw(); send({ type: 'changed', n: 0 }); }
    else if (m.type === 'get') send({ type: 'strokes', req: m.req, strokes: st.strokes.map((s) => ({ pane: s.pane, col: s.col, pts: s.pts, w: s.w, h: s.h })), img: m.img && st.strokes.length ? snapshot('both') : '' });
    else if (m.type === 'clock') { playing++; st.f = m.f || 0; for (const id of CHART_IDS) hold(id, 160); if (m.end !== endMin) setEnd(m.end); else redraw(); }
    else if (m.type === 'play') play(m.to, m.ms || 1200);
    else if (m.type === 'cursor') { st.cursor = m.t; redraw(); }
    else if (m.type === 'note') { if (st.note && m.text && st.note.i === m.i) noteText(m.text); else setNote(m); }
    else if (m.type === 'strokesVis') { st.showStrokes = !!m.on; redraw(); requestAnimationFrame(() => requestAnimationFrame(() => send({ type: 'redrawn', req: m.req }))); }
    else if (m.type === 'fit') { fitRange(m.from, m.to); }
    else if (m.type === 'veil') document.documentElement.classList.toggle('story-veil', !!m.on);
    else if (m.type === 'snap') whenDrawn(() => requestAnimationFrame(() => send({ type: 'snap', req: m.req, img: snapshot(m.which || 'both', m.mime, m.q) })));
  });

  // payoff asks for SAHI Sans before the browser has read its @font-face rules, so its first drawing uses a fallback font and only
  // its live ticks put that right. These charts don't tick: load every weight first, then draw, then show
  async function fonts() {
    void document.documentElement.offsetHeight; await new Promise((r) => setTimeout(r, 0));
    try { await Promise.race([Promise.all([400, 500, 600, 700].map((w) => document.fonts.load(`${w} 12px SahiSansQW`))), new Promise((r) => setTimeout(r, 2500))]); } catch (e) { /* the fallback font */ }
    document.fonts.addEventListener('loadingdone', () => redraw());
  }
  async function post() {
    await fonts();
    // payoff's start-up applies its demo position, which picks the Call; put the trade's own contract back
    const k = P.k || 'CE'; if (!MK.opt || MK.opt.type !== k) setOptContract(E.contract(k, 22500, '2026-10-19'), { silent: true });
    quotes(); updateHeaders(); relayout(); redraw();
    bindPen(); bindTaps();
    whenDrawn(() => { if (P.fit) fitRange(P.fit.from, P.fit.to); requestAnimationFrame(() => { MV.live = true; send({ type: 'ready' }); }); });
  }
  return { pre, post };
})();
