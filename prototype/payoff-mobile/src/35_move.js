/* =========================================================================
   Movement. At rest a chart is drawn exactly from its settings (geomOf). This fills in what happens between two rests: the price scale
   eases to its new range instead of jumping, a flick carries on, a pinch stays under the fingers, and the crosshair and the Payoff
   point follow the finger instead of hopping from candle to candle. The values on screen are always a real candle's or a real point's.
   With Reduce Motion on, only what a finger moves directly is smooth.
   ========================================================================= */
const MV = {
  still: !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches),
  live: false,        // until the first view is in place, everything is drawn where it belongs at once
  wait: false,        // a screen that embeds this one says itself when that is
  down: new Set(),    // fingers on the screen
  caught: false,      // the last touch stopped a chart that was still moving, so it isn't a tap
  tween: null,        // the view change under way (animateRo)
  pt: { i: 0, S: 0, held: false },   // how far from its own candle and level the Payoff point is drawn
  lead: () => 0,      // how far the next candle is on its way in, in candles. For a screen that plays time (Trade Stories)
  idx: { snap: true, off: 0, raf: 0 }, opt: { snap: true, off: 0, raf: 0 },
};
const SP_MIN = 1.2, SP_MAX = 48;
// under a finger a line moves with it and leans towards the nearest candle, more so when candles are wide. d: -0.5 to 0.5 candles
const lean = (d, s) => Math.sign(d) * .5 * Math.pow(Math.min(1, 2 * Math.abs(d)), clamp(s / 10, 1, 3));

// the geometry to draw with: geomOf's, on its way there
function viewOf(id) {
  const c = CH[id], m = MV[id], t = performance.now(), ago = t - (m.t || 0), dt = ago > 100 ? 16 : Math.min(34, ago), k = 1 - Math.exp(-dt / 80); m.t = t;
  const off = MV.lead(c); if (off !== m.off) { c.ro += off - m.off; if (m.pan) m.pan.ro += off - m.off; m.off = off; }
  const g = geomOf(id), x = c.cross, still = m.still = MV.still || !MV.live || m.snap || m.tf !== c.tf;
  // the price axis is as wide as the last price's digits, so with prices moving the whole chart would shake sideways. It keeps the widest
  // it has needed while they do, and gives the room back once they stop or need a digit less
  const at = g.paneR, held = t < (m.hold || 0); m.wide = held ? Math.min(m.wide == null || at - m.wide > 8 ? (m.wide == null && m.pr) || at : m.wide, at) : null; const want = held ? m.wide : at;
  m.pr = still || m.w !== g.r.w || Math.abs(m.pr - want) < .1 ? want : m.pr + (want - m.pr) * k; m.w = g.r.w; if (m.pr !== want) redraw(id);
  if (m.pr !== at) { const R = m.pr; g.paneR = R; g.axisW = g.r.w - R; g.xOf = i => R - (c.ro + (g.n - 1 - i)) * g.s; }
  // let go of the crosshair and it settles on the candle it reads
  if (x && x.near != null && x.i !== x.near && !MV.down.size) { const d = (x.i - x.near) * Math.exp(-dt / 45); x.i = MV.still || Math.abs(d) * g.s < .3 ? x.near : x.near + d; x.x = g.xOf(x.i); redraw(id); }
  // the price scale: hi and lo are the prices at the top and bottom of the pane, however the chart worked them out
  const hi = g.y2p(g.pT), lo = g.y2p(g.pB), far = m.hi == null ? 0 : Math.max(Math.abs(m.hi - hi), Math.abs(m.lo - lo)) / (hi - lo) * g.PH;
  if (still || c.ys && (G.st === 'drag' || MV.tween) || far < .2) { m.hi = hi; m.lo = lo; m.tf = c.tf; m.snap = false; }
  else {
    const mid = (m.hi + m.lo) / 2, half = (m.hi - m.lo) / 2, M = mid + ((hi + lo) / 2 - mid) * k, R = half * Math.pow((hi - lo) / 2 / half, k), H = m.hi = M + R, W = m.lo = M - R;
    g.top = H; g.bot = W; g.mt = g.mb = 0; g.p2y = p => g.pT + (H - p) / (H - W) * g.PH; g.y2p = y => H - (y - g.pT) / g.PH * (H - W); redraw(id);
  }
  // the Payoff point settles on its candle and level, or glides to a new one
  const q = MV.pt; if (id === 'idx' && (q.i || q.S) && !(q.held && MV.down.size)) {
    const e = Math.exp(-dt / 60); q.i *= e; q.S *= e; q.held = false;
    if (MV.still || !PM.pt || Math.abs(q.i) * g.s < .3 && Math.abs(q.S) / Math.abs(hi - lo) * g.PH < .3) q.i = q.S = 0; else redraw(id);
  }
  return g;
}
// where the Payoff point is drawn; what it says is PM.pt's own candle and level
function pointAt(g) { const i = ptSlot(g); return i == null ? null : { i: i + MV.pt.i, S: PM.pt.S + MV.pt.S }; }
// prices are moving: keep the price axis steady for ms
function hold(id, ms) { const m = MV[id]; m.hold = performance.now() + ms; clearTimeout(m.ht); m.ht = setTimeout(() => redraw(id), ms + 10); }
// stop whatever still moves by itself; true if something was
function halt() {
  let was = false;
  for (const id of CHART_IDS) { const m = MV[id]; if (m.raf) { cancelAnimationFrame(m.raf); m.raf = 0; was = true; } m.zoom = null; }
  if (MV.tween) { MV.tween(); was = true; }
  return was;
}
// run step(ms since the last frame) every frame until it returns false or something halts it
function each(id, step) {
  const m = MV[id]; let t = performance.now(); cancelAnimationFrame(m.raf);
  const tick = () => { const n = performance.now(), dt = Math.min(34, n - t); t = n; m.raf = step(dt) ? requestAnimationFrame(tick) : 0; redraw(id); };
  m.raf = requestAnimationFrame(tick);
}
// carry on at the finger's speed (v, px a ms), slowing down over about a second
function fling(id, v) {
  const c = CH[id]; if (MV.still || Math.abs(v) < .08) return;
  each(id, dt => { const f = Math.exp(-dt / 325); c.ro -= v * 325 * (1 - f) / c.spacing; v *= f; return Math.abs(v) > .012; });
}
// move the view by d candles
function scrollBy(id, d) {
  const c = CH[id]; halt(); if (MV.still) { c.ro += d; redraw(id); return; }
  each(id, dt => { const s = d * (1 - Math.exp(-dt / 60)), end = Math.abs(d) * c.spacing < .3; c.ro += end ? d : s; d -= s; return !end; });
}
// the finger's speed over its last 90 ms, 0 if it had stopped before it lifted. pts: [time, x]
function speedOf(pts, t) {
  if (pts.length < 2) return 0; const z = pts[pts.length - 1], a = pts.find(q => z[0] - q[0] < 90);
  return t - z[0] < 70 && z[0] > a[0] ? clamp((z[1] - a[1]) / (z[0] - a[0]), -4, 4) : 0;
}
// the candle under x, as a fraction, and the view that puts candle i under x
const indexAt = (c, x) => c.g.n - 1 - ((c.g.paneR - x) / c.spacing - c.ro);
const putAt = (c, i, x) => { c.ro = i - (c.g.n - 1) + (c.g.paneR - x) / c.spacing; };
// a mouse wheel zooms around the pointer, a trackpad pinch too; a sideways scroll moves through time
function bindWheel(id) {
  const c = CH[id], m = MV[id];
  c.cv.addEventListener('wheel', e => {
    if (LAYERS.length || !c.g || MV.down.size) return; e.preventDefault();
    const u = e.deltaMode ? 30 : 1, x = clamp(appPt(e).x - L.cards[id].x, 0, c.g.paneR); if (!m.zoom) halt();
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { c.ro += e.deltaX * u / c.spacing; redraw(id); return; }
    const to = clamp((m.zoom ? m.zoom.to : c.spacing) * Math.exp(-e.deltaY * u * (e.ctrlKey ? .01 : .0016)), SP_MIN, SP_MAX), i = indexAt(c, x); m.zoom = { to };
    each(id, dt => { const end = MV.still || Math.abs(Math.log(to / c.spacing)) < .002; c.spacing = end ? to : c.spacing * Math.pow(to / c.spacing, 1 - Math.exp(-dt / 60)); putAt(c, i, x); if (end) m.zoom = null; return !end; });
  }, { passive: false });
}
window.addEventListener('pointerdown', e => { MV.down.add(e.pointerId); MV.caught = halt(); }, true);
for (const k of ['pointerup', 'pointercancel']) window.addEventListener(k, e => { MV.down.delete(e.pointerId); if (XH.id) redraw(XH.id); }, true);
