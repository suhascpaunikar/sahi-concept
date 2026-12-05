/* =========================================================================
   Idea 4: Continuous futures chart. The months are joined at each expiry,
   and at your roll if you rolled early. Each join is marked with its gap,
   and older months are shifted by the gaps so drawings and the EMA carry
   across. "Today" mode shows one contract per chart, as apps do now.
   ========================================================================= */
const CH = { open: false, id: 'rel', mode: 'cont', adjust: true, ema: true, draw: true, menu: false, cross: null, off: 0, bw: 7, S: null, G: null };
const CC = { up: '#089981', dn: '#f23645', trend: '#2962ff', level: '#ff9800', ema: '#c39bff', grid: '#232323', axis: '#8d8d8d' };
const CF = w => `${w} 10.5px SahiSans, system-ui, sans-serif`;
let chEl = null;

// a contract lists the session after the expiry three months before it: Oct from 29 Jul, Nov from 26 Aug
function listIdx(ex, m) { const k = MONTHS.indexOf(m) - 3; return k < 0 ? 0 : Math.max(0, CAL.findIndex(c => c.iso > EXPIRY[ex][MONTHS[k]])); }
// a far month barely trades, so its bars are thin: no wicks, opening at the last close
function barOf(id, i, m) {
  const b = futBar(id, i, m), near = nearMonth(INST[id].ex, CAL[i].iso);
  if (m === near || m === monthAfter(near)) return b;
  const o = i > 0 ? futBar(id, i - 1, m).c : b.o;
  return { o, h: Math.max(o, b.c), l: Math.min(o, b.c), c: b.c };
}
function chartSeries(id, mode) {
  const ex = INST[id].ex, end = DAYS[ST.day].i, r = ST.rolled[id], bars = [];
  if (mode === 'cont') {
    const rollI = r ? DAYS[r.day].i : Infinity;
    const ahead = ex === 'MCX' ? 3 : 0;                 // MCX: move on as the tender period starts
    for (let i = 0; i <= end; i++) {
      let m = nearMonth(ex, CAL[Math.min(CAL.length - 1, i + ahead)].iso);
      if (m === 'Oct' && i >= rollI) m = 'Nov';          // follows your position once you roll
      bars.push({ i, m, ...barOf(id, i, m), v: volOf(id, i, m) });
    }
  } else for (let i = listIdx(ex, mode); i <= end; i++) bars.push({ i, m: mode, ...barOf(id, i, mode), v: volOf(id, i, mode) });
  const joins = [];
  for (let k = 1; k < bars.length; k++) if (bars[k].m !== bars[k - 1].m) {
    const a = bars[k - 1];
    joins.push({ k, from: a.m, to: bars[k].m, gap: Math.round((futBar(id, a.i, bars[k].m).c - a.c) * 100) / 100, mine: !!r && bars[k].m === 'Nov' });
  }
  if (mode === 'cont' && CH.adjust) {       // back-adjust: add each later gap to the older bars
    let add = 0, j = joins.length - 1;
    for (let k = bars.length - 1; k >= 0; k--) {
      while (j >= 0 && joins[j].k > k) add += joins[j--].gap;
      if (add) { const b = bars[k]; b.o += add; b.h += add; b.l += add; b.c += add; }
    }
  }
  let ema = 0;
  bars.forEach((b, k) => { ema = k ? ema + 2 / 21 * (b.c - ema) : b.c; b.ema = ema; });
  return { bars, joins };
}
// two drawings made on the Oct contract before 14 Oct, anchored to dates: a trend line on two lows and a level on a high
const DRAW = {};
function drawAnchors(id) {
  if (DRAW[id]) return DRAW[id];
  const s = calIdx('2026-08-26'), e = DAYS[0].i, low = i => futBar(id, i, 'Oct').l, high = i => futBar(id, i, 'Oct').h;
  let a = s; for (let i = s; i <= s + ((e - s) >> 1); i++) if (low(i) < low(a)) a = i;
  let b = a + 3, best = Infinity; for (let i = a + 3; i <= e; i++) { const sl = (low(i) - low(a)) / (i - a); if (sl < best) { best = sl; b = i; } }
  let lv = e - 14; for (let i = e - 14; i <= e; i++) if (high(i) > high(lv)) lv = i;
  return DRAW[id] = { a, b, lv };
}
const drawingsOn = mode => ST.chart === 'concept' || mode === 'Oct';
function chartMode(id, mode) {
  const held = ST.rolled[id] ? 'Nov' : 'Oct';
  if (!mode) mode = ST.chart === 'concept' ? 'cont' : held;
  return mode === 'cont' && ST.chart !== 'concept' ? held : mode;
}

function openChart(id, mode) {
  closeSheets();
  if (!chEl) buildChartPage();
  Object.assign(CH, { id, mode: chartMode(id, mode), off: 0, cross: null, menu: false, open: true });
  chEl.inert = false; chEl.setAttribute('aria-label', `${INST[id].sym} chart`);
  paintChartPage();
  requestAnimationFrame(() => requestAnimationFrame(() => chEl.classList.add('in')));
}
function closeChart() { if (!chEl || !CH.open) return; CH.open = false; CH.menu = false; chEl.classList.remove('in'); chEl.inert = true; }

function buildChartPage() {
  chEl = h(`<div class="push" role="dialog" aria-modal="true" aria-label="Chart"><div class="ctop" id="chtop"></div><div class="cbar" id="chbar"></div>
    <div class="cwrap" id="chwrap"><canvas id="chcv" aria-hidden="true"></canvas><div class="chint" id="chhint"></div></div><div class="cinfo" id="cinfo"></div><div id="chmenu"></div></div>`);
  app.appendChild(chEl); chEl.inert = true;
  chEl.addEventListener('click', e => {
    const t = e.target.closest('[data-c]'), c = t ? t.dataset.c : '';
    if (CH.menu && c !== 'menu' && !c.startsWith('mode:')) { CH.menu = false; paintChartPage(); if (!t) return; }
    if (!t) return;
    if (c === 'back') closeChart();
    else if (c === 'menu') { CH.menu = !CH.menu; paintChartPage(); }
    else if (c.startsWith('mode:')) { Object.assign(CH, { mode: c.slice(5), menu: false, off: 0, cross: null }); paintChartPage(); }
    else if (c === 'adjust' || c === 'ema' || c === 'draw') { CH[c] = !CH[c]; paintChartPage(); }
  });
  // drag pans, or moves the crosshair when it's on; a tap turns the crosshair on or off; the wheel zooms
  const wrap = $('#chwrap', chEl); let drag = null;
  wrap.addEventListener('pointerdown', e => { if (e.button > 0) return; try { wrap.setPointerCapture(e.pointerId); } catch {} drag = { p0: chLocal(e), off0: CH.off, moved: false }; });
  wrap.addEventListener('pointermove', e => {
    if (!drag) return; const p = chLocal(e), dx = p.x - drag.p0.x;
    if (!drag.moved && Math.hypot(dx, p.y - drag.p0.y) < 6) return;
    drag.moved = true; if (CH.cross) crossAt(p); else CH.off = drag.off0 + dx / CH.bw; paintChart();
  });
  wrap.addEventListener('pointerup', e => { if (drag && !drag.moved) { if (CH.cross) CH.cross = null; else crossAt(chLocal(e)); paintChart(); } drag = null; });
  wrap.addEventListener('pointercancel', () => { drag = null; });
  wrap.addEventListener('wheel', e => { e.preventDefault(); if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) CH.off += e.deltaX / CH.bw; else CH.bw = clamp(CH.bw * (e.deltaY > 0 ? .9 : 1.11), 3, 18); paintChart(); }, { passive: false });
}
function chLocal(e) { const w = $('#chwrap'), r = w.getBoundingClientRect(), s = w.clientWidth / (r.width || 1); return { x: (e.clientX - r.left) * s, y: (e.clientY - r.top) * s }; }
function crossAt(p) { const G = CH.G; if (!G) return; const k = Math.round(G.n - 1 + G.PAD - CH.off - (G.plotW - p.x - G.bw / 2) / G.bw); CH.cross = { k: clamp(k, G.k0, G.k1), y: clamp(p.y, G.pTop, G.pBot) }; }

const tgl = (k, label, on) => `<button class="cpill tg" data-c="${k}" role="switch" aria-checked="${on}">${label}</button>`;
function paintChartPage() {
  if (!chEl || !CH.open) return;
  CH.mode = chartMode(CH.id, CH.mode);
  const id = CH.id, I = INST[id], cont = CH.mode === 'cont', concept = ST.chart === 'concept', end = DAYS[ST.day].i;
  CH.S = chartSeries(id, CH.mode);
  const m = CH.S.bars[CH.S.bars.length - 1].m, c = futBar(id, end, m).c, pc = futBar(id, end - 1, m).c, chg = c - pc;
  $('#chtop').innerHTML = `<button class="cbk" data-c="back" aria-label="Back">${ic('chevL', 20)}</button><div class="csym"><b>${cont ? `${I.sym} FUT` : contractName(I, CH.mode)}</b><small>${px(c)} <span class="${chg >= 0 ? 'up' : 'dn'}">${chg >= 0 ? '+' : '−'}${nf(chg, 2)} (${nf(chg / pc * 100, 2)}%)</span>${cont ? ` · now ${m.toUpperCase()}` : ''}</small></div>`;
  const drawOK = drawingsOn(CH.mode);
  $('#chbar').innerHTML = `<button class="cpill on" data-c="menu" aria-haspopup="menu" aria-expanded="${CH.menu}">${cont ? 'Continuous' : `${CH.mode} 2026`}${ic('chevD', 14, 2.2)}</button><span class="cpill">1D</span>` +
    (cont ? tgl('adjust', 'Adjust gaps', CH.adjust) : '') + tgl('ema', 'EMA', CH.ema) +
    (drawOK ? tgl('draw', `${ic('pen', 13)}2 lines`, CH.draw) : `<span class="cpill na">${ic('pen', 13)}No lines</span>`);
  const hint = $('#chhint'), ht = !concept && CH.mode === 'Nov' ? `${ic('pen', 12)}Your 2 lines are on ${contractName(I, 'Oct')}` : cont && !CH.adjust ? 'Not adjusted: prices jump at each join' : '';
  hint.innerHTML = ht; hint.style.display = ht ? '' : 'none';
  $('#chmenu').innerHTML = CH.menu ? chartMenu() : '';
  paintChart();
}
function chartMenu() {
  const I = INST[CH.id], r = ST.rolled[CH.id];
  const opts = [...(ST.chart === 'concept' ? [['cont', 'Continuous', r ? 'All months joined · follows your roll' : 'All months joined']] : []),
    ['Oct', 'Oct 2026', `${contractName(I, 'Oct')} only · from ${dShort(CAL[listIdx(I.ex, 'Oct')])}`],
    ['Nov', 'Nov 2026', `${contractName(I, 'Nov')} only · from ${dShort(CAL[listIdx(I.ex, 'Nov')])}`]];
  return `<div class="cmenu" role="menu" aria-label="Contract">${opts.map(([k, b, s]) => `<button role="menuitemradio" aria-checked="${CH.mode === k}" class="${CH.mode === k ? 'on' : ''}" data-c="mode:${k}"><span class="tx"><b>${b}</b><small>${s}</small></span><span class="ck">${CH.mode === k ? ic('check', 18, 2.4) : ''}</span></button>`).join('')}</div>`;
}
function chartInfo() {
  const I = INST[CH.id], S = CH.S, cont = CH.mode === 'cont';
  if (CH.cross) {
    const b = S.bars[CH.cross.k], adj = cont && CH.adjust && b.m !== S.bars[S.bars.length - 1].m;
    return `<b>${dLong(CAL[b.i])}</b> · ${b.m.toUpperCase()} FUT${adj ? ', adjusted' : ''}<br>O ${px(b.o)} &nbsp; H ${px(b.h)} &nbsp; L ${px(b.l)} &nbsp; C ${px(b.c)}`;
  }
  if (cont) return `<b>Continuous.</b> Months joined ${I.ex === 'MCX' ? 'as each tender period starts' : 'at each expiry'}${ST.rolled[CH.id] ? ', and at your roll' : ''}. ${CH.adjust ? 'Gaps adjusted, so your lines and EMA 20 carry across.' : 'Not adjusted, so each join shows as a jump.'}`;
  const li = dShort(CAL[listIdx(I.ex, CH.mode)]);
  if (ST.chart === 'concept') return `<b>${CH.mode.toUpperCase()} FUT only</b>, listed ${li}. Your lines sit on ${I.sym} FUT, so they show on every month.`;
  return CH.mode === 'Oct' ? `<b>One contract per chart</b>, as today. This chart and its lines end with the contract on ${expiryOf(I)}.`
    : `<b>One contract per chart</b>, as today. Listed ${li}, thin until Oct's last week. Nothing carries over from Oct.`;
}

const niceStep = raw => { const p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p; return (f < 1.5 ? 1 : f < 2.25 ? 2 : f < 3.5 ? 2.5 : f < 7.5 ? 5 : 10) * p; };
function rr(g, x, y, w, hh, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + hh, r); g.arcTo(x + w, y + hh, x, y + hh, r); g.arcTo(x, y + hh, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

function paintChart() {
  if (!chEl || !CH.open || !CH.S) return;
  $('#cinfo').innerHTML = chartInfo();
  const wrap = $('#chwrap'), cv = $('#chcv'), W = wrap.clientWidth, H = wrap.clientHeight;
  if (W < 60 || H < 60) return;
  const dpr = Math.min(3, window.devicePixelRatio || 1);
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.width = W + 'px'; cv.style.height = H + 'px'; }
  const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
  const { bars, joins } = CH.S, n = bars.length, bw = CH.bw, PAD = 5, AX = 62, TOP = 34, XH = 20, VH = Math.round(H * .13);
  const plotW = W - AX, pTop = TOP, pBot = H - XH - VH - 10, vBot = H - XH;
  CH.off = clamp(CH.off, 0, Math.max(0, n + PAD - plotW / bw));
  const xOf = k => plotW - (n - 1 - k + PAD - CH.off) * bw - bw / 2;
  const k0 = clamp(Math.floor(n - 1 + PAD - CH.off - plotW / bw), 0, n - 1), k1 = clamp(Math.ceil(n - 1 + PAD - CH.off), 0, n - 1);
  let lo = Infinity, hi = -Infinity;
  for (let k = k0; k <= k1; k++) { lo = Math.min(lo, bars[k].l); hi = Math.max(hi, bars[k].h); }
  const py = (hi - lo) * .08 || hi * .01; lo -= py; hi += py;
  const yOf = p => pTop + (hi - p) / (hi - lo) * (pBot - pTop);
  CH.G = { n, PAD, bw, plotW, k0, k1, pTop, pBot, pOf: y => hi - (y - pTop) / (pBot - pTop) * (hi - lo) };
  const ln = (x1, y1, x2, y2) => { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
  g.lineWidth = 1; g.textBaseline = 'middle'; g.textAlign = 'left';

  // every other contract month shaded, the current one clear
  if (CH.mode === 'cont') {
    const edges = [0, ...joins.map(j => j.k), n];
    for (let s = 0; s < edges.length - 1; s++) if ((edges.length - 2 - s) % 2 === 1) {
      const xa = Math.max(0, xOf(edges[s]) - bw / 2), xb = Math.min(plotW, xOf(edges[s + 1] - 1) + bw / 2);
      if (xb > xa) { g.fillStyle = 'rgba(255,255,255,.03)'; g.fillRect(xa, 0, xb - xa, vBot); }
    }
  }
  // grid, price axis, months
  const step = niceStep((hi - lo) / 5), dp = step >= 1 ? 0 : step >= .1 ? 1 : 2;
  g.font = CF(500);
  for (let p = Math.ceil(lo / step) * step; p < hi; p += step) { const y = Math.round(yOf(p)) + .5; if (y < pTop - 2) continue; g.strokeStyle = CC.grid; ln(0, y, plotW, y); g.fillStyle = CC.axis; g.fillText(nf(p, dp), plotW + 8, y); }
  g.textAlign = 'center'; g.fillStyle = CC.axis;
  for (let k = Math.max(1, k0); k <= k1; k++) if (CAL[bars[k].i].mo !== CAL[bars[k - 1].i].mo) { const x = xOf(k); if (x > 14 && x < plotW - 14) g.fillText(MON[CAL[bars[k].i].mo], x, vBot + XH / 2 + 1); }
  g.textAlign = 'left';
  // volume
  let vmax = 1e-9; for (let k = k0; k <= k1; k++) vmax = Math.max(vmax, bars[k].v);
  for (let k = k0; k <= k1; k++) { const b = bars[k], vh = Math.max(1, b.v / vmax * VH); g.fillStyle = b.c >= b.o ? 'rgba(8,153,129,.42)' : 'rgba(242,54,69,.42)'; g.fillRect(xOf(k) - bw / 2 + 1, vBot - vh, Math.max(1, bw - 2), vh); }
  // joins: a dashed line where one month hands over to the next
  g.save(); g.setLineDash([3, 3]);
  for (const j of joins) { const x = Math.round(xOf(j.k) - bw / 2) + .5; if (x > 0 && x < plotW) { g.strokeStyle = j.mine ? '#3fd297' : '#5a5a5a'; ln(x, 28, x, vBot); } }
  g.restore();
  // candles
  const bodyW = Math.max(1, bw - 2);
  for (let k = k0; k <= k1; k++) {
    const b = bars[k], x = Math.round(xOf(k)), yt = yOf(Math.max(b.o, b.c)), yb = yOf(Math.min(b.o, b.c));
    g.fillStyle = b.c >= b.o ? CC.up : CC.dn;
    g.fillRect(x - .5, yOf(b.h), 1, Math.max(1, yOf(b.l) - yOf(b.h)));
    g.fillRect(x - bodyW / 2, yt, bodyW, Math.max(1, yb - yt));
  }
  // EMA 20
  if (CH.ema) { g.strokeStyle = CC.ema; g.lineWidth = 1.5; g.beginPath(); for (let k = k0; k <= k1; k++) { const x = xOf(k), y = yOf(bars[k].ema); k === k0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); g.lineWidth = 1; }
  // drawings
  let levelP = null;
  if (drawingsOn(CH.mode) && CH.draw) {
    const A = drawAnchors(CH.id), at = i => bars.findIndex(b => b.i === i), ka = at(A.a), kb = at(A.b), kl = at(A.lv);
    g.save(); g.beginPath(); g.rect(0, pTop - 4, plotW, pBot - pTop + 8); g.clip();
    if (ka >= 0 && kb >= 0) {
      const x1 = xOf(ka), y1 = yOf(bars[ka].l), x2 = xOf(kb), y2 = yOf(bars[kb].l), s = (y2 - y1) / (x2 - x1);
      g.strokeStyle = CC.trend; g.lineWidth = 2; ln(x1, y1, plotW, y1 + s * (plotW - x1));
      g.fillStyle = CC.trend; [[x1, y1], [x2, y2]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 3.2, 0, 7); g.fill(); });
    }
    if (kl >= 0 && xOf(kl) < plotW) { levelP = bars[kl].h; const y = yOf(levelP); g.strokeStyle = CC.level; g.lineWidth = 1.5; ln(xOf(kl), y, plotW, y); }
    g.restore(); g.lineWidth = 1;
  }
  // last price
  const last = bars[n - 1], pc = futBar(CH.id, DAYS[ST.day].i - 1, last.m).c, upL = last.c >= pc, ly = yOf(last.c);
  g.save(); g.setLineDash([2, 3]); g.globalAlpha = .7; g.strokeStyle = upL ? CC.up : CC.dn; ln(0, Math.round(ly) + .5, plotW, Math.round(ly) + .5); g.restore();
  // EMA legend
  if (CH.ema) { const t = `EMA 20  ${px(bars[CH.cross ? clamp(CH.cross.k, k0, k1) : k1].ema)}`; g.font = CF(500); const w = g.measureText(t).width + 12; rr(g, 6, TOP + 2, w, 18, 5); g.fillStyle = 'rgba(23,23,23,.85)'; g.fill(); g.fillStyle = CC.ema; g.fillText(t, 12, TOP + 11.5); }
  // join pills, right to left so the latest wins a clash
  g.font = CF(600); let right = Infinity;
  for (let j = joins.length - 1; j >= 0; j--) {
    const J = joins[j], x = xOf(J.k) - bw / 2; if (x < -60 || x > plotW + 60) continue;
    const t = J.mine ? `You rolled · ${J.from.toUpperCase()} → ${J.to.toUpperCase()}` : `${J.from.toUpperCase()} → ${J.to.toUpperCase()} ${J.gap >= 0 ? '+' : '−'}${nf(J.gap, 2)}`;
    const w = g.measureText(t).width + 14, xl = clamp(x - w / 2, 2, plotW - w - 2);
    if (xl + w > right - 4) continue; right = xl;
    rr(g, xl, 6, w, 20, 10); g.fillStyle = J.mine ? '#10261f' : '#262626'; g.fill(); g.fillStyle = J.mine ? '#3fd297' : '#cfcfcf'; g.fillText(t, xl + 7, 16.5);
  }
  // axis tags
  const tagAt = (y, txt, bg, fg) => { if (y < pTop - 2 || y > pBot + 2) return; rr(g, plotW + 3, y - 9, AX - 6, 18, 4); g.fillStyle = bg; g.fill(); g.fillStyle = fg; g.font = CF(600); g.fillText(txt, plotW + 7, y + .5); };
  if (levelP != null) tagAt(yOf(levelP), px(levelP), CC.level, '#000');
  tagAt(ly, px(last.c), upL ? CC.up : CC.dn, '#fff');
  // crosshair
  if (CH.cross) {
    const k = clamp(CH.cross.k, k0, k1), b = bars[k], x = Math.round(xOf(k)) + .5, y = Math.round(CH.cross.y) + .5;
    g.save(); g.setLineDash([3, 3]); g.strokeStyle = '#9e9e9e'; ln(x, pTop - 6, x, vBot); ln(0, y, plotW, y); g.restore();
    tagAt(y, px(CH.G.pOf(y)), '#3a3a3a', '#fff');
    const c = CAL[b.i], t = `${WDN[c.wd]} ${c.d} ${MON[c.mo]}`; g.font = CF(600);
    const w = g.measureText(t).width + 12, xl = clamp(x - w / 2, 0, plotW - w);
    rr(g, xl, vBot + 1, w, 18, 4); g.fillStyle = '#3a3a3a'; g.fill(); g.fillStyle = '#fff'; g.fillText(t, xl + 6, vBot + 10.5);
  }
}
