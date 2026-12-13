/* Replay adapter for the payoff prototype (prototype/payoff-mobile). build.py injects this into the payoff
   prototype's own index.html, just before its init() runs, so every chart in Replay is the payoff chart itself:
   same code, data, look and gestures. The adapter only sets things up for one Replay trade:
   - "now" is the trade's entry minute on Tue 13 Oct (or a little after the exit once revealed), so no candle
     after that moment exists to scroll to; history goes back to 29 Sep as in the payoff prototype;
   - the contract, timeframe, EMA and the trader's saved lines are the ones on the trader's chart;
   - the top pills, Payoff button, quick-wheel tips, live ticking and coach marks are switched off;
   - the entry and exit tags, the SL line and the pencil strokes are drawn through payoff's own payoffOver hook.
   It talks to the Replay page with postMessage: pen on or off, colour, undo, clear, and get strokes. */
const REPLAY = (() => {
  let P = {};
  try { P = JSON.parse(decodeURIComponent(location.hash.slice(1))); } catch (e) { P = {}; }
  const DI = E.dayIdx('2026-10-13');
  const base = () => calDay(DI) * DAY + OPEN_MIN;
  const toCal = (m) => base() + m;                 // Replay minutes since 9:15 on 13 Oct -> payoff calendar minutes
  const fromCal = (t) => t - base();
  const st = { pen: false, col: '#e42a99', strokes: (P.strokes || []).map((s) => ({ ...s })), cur: null };
  const UPC = '#089981', DNC = '#f23645', BLUE = '#2962ff', SLC = '#f2545f';
  const send = (msg) => { try { parent.postMessage({ src: 'replay-chart', id: P.id, ...msg }, '*'); } catch (e) { /* not embedded */ } };

  function pre() {
    document.documentElement.classList.add('replay', P.mode === 'card' ? 'replay-card' : 'replay-full');
    const end = E.OPEN + P.end + 1;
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
    const fv = finalValues; finalValues = () => { fv(); MK.mod = end; };
    const q0 = quotes; quotes = () => {
      q0();
      CH.idx.prev = E.pathAt(E.tOf(DI, E.OPEN), true);
      if (MK.opt) CH.opt.prev = Math.max(E.TICK, E.roundTick(E.optionCloseBefore(MK.opt, E.tOf(DI, E.OPEN))));
    };
    CH.idx.tf = P.tfN || '5m'; CH.opt.tf = P.tfO || '5m';
    CH.idx.ind.ema = true; CH.opt.ind.ema = true;
    CH.idx.draws = [
      ...(P.hN || []).map((p) => ({ tool: 'hline', a: { t: toCal(P.entry), p }, b: { t: toCal(P.entry), p } })),
      ...(P.tN || []).map((d) => ({ tool: 'trend', a: { t: toCal(d.t1), p: d.p1 }, b: { t: toCal(d.t2), p: d.p2 } })),
    ];
    // no top bar in Replay: the two cards start at the top of the frame
    const cl = computeLayout;
    computeLayout = function () {
      cl();
      const dy = L.cards.idx.y - 4; if (dy <= 0) return;
      L.cards.idx.y = 4; L.cards.idx.h += dy / 2; L.divY = 4 + L.cards.idx.h;
      L.cards.opt.y = L.divY + L.gap; L.cards.opt.h += dy / 2;
      for (const id of CHART_IDS) { const c = L.cards[id]; c.paneB = c.h - 24 - c.padB; }
    };
    const po = payoffOver;
    payoffOver = function (id, ctx, g) { po(id, ctx, g); try { over(id, ctx, g); } catch (e) { /* keep the chart drawing */ } };
  }

  function over(id, ctx, g) {
    const X = (m) => timeToX(g, toCal(m)), Y = (p) => g.p2y(p), revealed = P.state !== 'hidden';
    ctx.save();
    const vline = (m, col) => { const x = Math.round(X(m)) + .5; ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(x, g.pT); ctx.lineTo(x, g.pB); ctx.stroke(); ctx.setLineDash([]); };
    vline(P.entry, 'rgba(41,98,255,.8)'); if (revealed) vline(P.exit, 'rgba(200,200,200,.5)');
    if (id === 'opt') {
      if (P.sl0 != null) {
        ctx.strokeStyle = SLC; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]); ctx.beginPath();
        if (!revealed) { const y = Y(P.sl0); ctx.moveTo(0, y); ctx.lineTo(X(P.entry + 1), y); }
        else P.slPath.forEach((q, j) => { const xa = j ? X(q[0]) : 0, xb = X(j + 1 < P.slPath.length ? P.slPath[j + 1][0] : P.exit), y = Y(q[1]); if (j) ctx.lineTo(xa, y); else ctx.moveTo(xa, y); ctx.lineTo(xb, y); });
        ctx.stroke(); ctx.setLineDash([]);
        const t0 = `SL ${P.sl0}`; ctx.font = '600 10.5px SahiSansQW, sans-serif'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
        const lw = ctx.measureText(t0).width, ly = Y(P.sl0) - 11;
        if (ly > g.pT + 36 && ly < g.pB - 8) { ctx.fillStyle = 'rgba(23,23,23,.9)'; ctx.fillRect(4, ly - 8.5, lw + 8, 17); ctx.fillStyle = SLC; ctx.fillText(t0, 8, ly); }
        if (revealed) P.slPath.slice(1).forEach((q, j) => { const x = X(q[0]), y = Y(q[1]); ctx.fillStyle = SLC; ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = '600 9.5px SahiSansQW, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(String(j + 1), x, y + .5); });
      }
      tag(ctx, g, X(P.entry), Y(P.ep), 'B', P.ep, BLUE, true);
      if (revealed) tag(ctx, g, X(P.exit), Y(P.xp), 'S', P.xp, P.pnl >= 0 ? UPC : DNC, false);
    }
    const pane = id === 'idx' ? 'n' : 'o';
    st.strokes.filter((s) => s.pane === pane).forEach((s) => { ctx.strokeStyle = s.col; ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); s.pts.forEach((p, j) => { const x = X(p[0]), y = Y(p[1]); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); });
    ctx.restore();
  }
  function tag(ctx, g, x, y, letter, price, col, below) {
    if (x < -20 || x > g.paneR + 20) return;
    ctx.font = '600 10.5px SahiSansQW, sans-serif'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    if (below && y + 14 + 18 > g.pB - 30) below = false; else if (!below && y - 32 < g.pT + 30) below = true;
    const t = `${letter} ${price.toFixed(2)}`, w = ctx.measureText(t).width + 12, hh = 18, yy = below ? y + 14 : y - 14 - hh, xx = clamp(x - w / 2, 2, g.paneR - w - 2);
    ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, below ? yy : yy + hh); ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(xx, yy, w, hh, 4) : ctx.rect(xx, yy, w, hh); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillText(t, xx + 6, yy + hh / 2 + .5);
  }

  // the pencil: while it is on, one finger draws on the card it starts on; payoff's own gestures are skipped
  function hit(e) {
    for (const id of CHART_IDS) {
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
    const end = (e) => {
      const c = st.cur; if (!c || e.pointerId !== c.pid) return; e.stopImmediatePropagation(); st.cur = null;
      c.w = c.x1 - c.x0; c.h = c.y1 - c.y0; ['x0', 'x1', 'y0', 'y1', 'pid', 'id'].forEach((k) => delete c[k]);
      if (c.pts.length < 2) st.strokes.splice(st.strokes.indexOf(c), 1);
      redraw(); send({ type: 'changed', n: st.strokes.length });
    };
    window.addEventListener('pointerup', end, true); window.addEventListener('pointercancel', end, true);
  }
  function snapshot() {
    const a = CH.idx.cv, b = CH.opt.cv, w = 360, ha = Math.round(a.height / a.width * w), hb = Math.round(b.height / b.width * w);
    const t = document.createElement('canvas'); t.width = w; t.height = ha + hb + 6; const x = t.getContext('2d');
    x.fillStyle = '#000'; x.fillRect(0, 0, w, t.height); x.drawImage(a, 0, 0, w, ha); x.drawImage(b, 0, ha + 6, w, hb);
    return t.toDataURL('image/jpeg', .72);
  }
  window.addEventListener('message', (e) => {
    const m = e.data; if (!m || m.dst !== 'replay-chart') return;
    if (m.type === 'pen') { st.pen = !!m.on; if (m.col) st.col = m.col; }
    else if (m.type === 'undo') { st.strokes.pop(); redraw(); send({ type: 'changed', n: st.strokes.length }); }
    else if (m.type === 'clear') { st.strokes.length = 0; redraw(); send({ type: 'changed', n: 0 }); }
    else if (m.type === 'get') send({ type: 'strokes', req: m.req, strokes: st.strokes.map((s) => ({ pane: s.pane, col: s.col, pts: s.pts, w: s.w, h: s.h })), img: m.img && st.strokes.length ? snapshot() : '' });
  });

  // once revealed, open zoomed out just enough to show the whole trade, from a little before the entry to the end
  function fitTrade() {
    for (const id of CHART_IDS) {
      const c = CH[id], tf = TF[c.tf] || 1, n = Math.ceil((P.end - P.entry) / tf) + Math.ceil(8 / tf) + 2;
      const w = (c.g && c.g.paneR) || innerWidth - 64;
      c.spacing = Math.max(2.5, Math.min(c.spacing, w / (n + c.ro)));
    }
  }
  function post() {
    // payoff's start-up applies its demo position, which picks the Call; put the trade's own contract back
    const k = P.k || 'CE'; if (!MK.opt || MK.opt.type !== k) setOptContract(E.contract(k, 22500, '2026-10-19'), { silent: true });
    quotes(); updateHeaders(); relayout();
    if (P.state !== 'hidden') fitTrade();
    redraw();
    bindPen();
    send({ type: 'ready' });
  }
  return { pre, post };
})();
