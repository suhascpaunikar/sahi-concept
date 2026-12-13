'use strict';
/* Sahi Replay prototype. Real Kite 1-minute data for Tue 13 Oct 2026 is in MKT (injected by build.py).
   Trades, answers, voice transcripts and past days are sample data.
   Visual language: Kyro's chat (measured from the Kyro screenshots) and the chart style of the payoff
   prototype (prototype/payoff-mobile/src/30_chart.js). Reference frame 412 x 915.
   Sections: 1 utils · 2 market data · 3 trades · 4 chart · 5 state · 6 screens · 7 Kyro empty
   8 Replay chat · 9 full-screen chart · 10 sheets · 11 summary, patterns, history, settings · 12 demo rail · 13 boot */

/* ---------- 1. utils ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms) => new Promise((r) => setTimeout(r, RM ? Math.min(ms, 120) : ms));
const inr = (v, sign = true) => { const a = Math.round(Math.abs(v)).toLocaleString('en-IN'); return (sign ? (v < 0 ? '−' : '+') : (v < 0 ? '−' : '')) + '₹' + a; };
const px = (v) => '₹' + v.toFixed(2).replace(/\.00$/, '');
const tm = (m, sec) => { const t = 9 * 60 + 15 + Math.floor(m); let hh = Math.floor(t / 60), mm = t % 60; const ap = hh >= 12 ? 'pm' : 'am'; if (hh > 12) hh -= 12; return hh + ':' + String(mm).padStart(2, '0') + (sec ? ':' + sec : '') + ' ' + ap; };
const hm24 = (m) => { const t = 9 * 60 + 15 + Math.round(m); return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); };
const M = (hhmm) => { const [a, b] = hhmm.split(':').map(Number); return a * 60 + b - 555; };
const dur = (mins) => mins < 60 ? Math.round(mins) + ' min' : Math.floor(mins / 60) + ' h ' + Math.round(mins % 60) + ' min';
// Lucide paths (ISC), as the payoff prototype uses
const PATH = {
  dots: '<circle cx="12" cy="5" r="1.1" fill="currentColor"/><circle cx="12" cy="12" r="1.1" fill="currentColor"/><circle cx="12" cy="19" r="1.1" fill="currentColor"/>',
  pointer: '<path d="M22 14a8 8 0 0 1-8 8"/><path d="M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1"/><path d="M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10"/><path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  msgplus: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M8 12h8"/><path d="M12 8v8"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
  up: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
  expand: '<path d="M15 3h6v6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/><path d="M9 21H3v-6"/>',
  tup: '<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/>',
  tdn: '<path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/>',
  chevR: '<path d="m9 18 6-6-6-6"/>',
  chevsDown: '<path d="m7 6 5 5 5-5"/><path d="m7 13 5 5 5-5"/>',
  ext: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  play: '<path d="M6 4l14 8-14 8z" fill="currentColor" stroke="none"/>',
  reply: '<path d="M16 5H8.5a4.5 4.5 0 0 0 0 9H20"/><path d="m17 11 3 3-3 3"/>',
  list: '<path d="M4.5 3v10.5a3 3 0 0 0 3 3h4"/><path d="m9.5 13.5 3 3-3 3"/><path d="M15.5 7.5h5.5M15.5 12.5h5.5M15.5 17.5h5.5"/>',
  bars: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  chev: '<path d="M3.3 4.5 6 1.1l2.7 3.4"/><path d="M3.3 7.5 6 10.9l2.7-3.4"/>',
  tfmenu: '<path d="M.6 .6h11.4"/><path d="M.6 4.1h11.4"/><path d="M.6 7.6h5.8"/><path d="m8 6.5 2.1 2 2.1-2"/>',
};
const ic = (name, size, sw = 1.75, vb = 24) => `<svg class="i" width="${size}" height="${size}" viewBox="0 0 ${vb} ${vb}" stroke-width="${sw}" aria-hidden="true">${PATH[name]}</svg>`;
const LOGO = '<svg class="logo" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="#e42a99" stroke-linecap="round" stroke-width="2.6"><path d="M10 1.6v5M10 13.4v5M1.6 10h5M13.4 10h5"/><path d="M7.4 8.6 8.6 7.4M11.4 7.4l1.2 1.2M12.6 11.4l-1.2 1.2M8.6 12.6 7.4 11.4" stroke-width="2"/></svg>';
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }
function say(msg) { $('#sr').textContent = msg; }
function log(ev, extra) { const line = ev + (extra ? ' ' + JSON.stringify(extra) : ''); const el = $('#evlog'); if (el) el.textContent = line + '\n' + el.textContent; }
function haptic() { try { navigator.vibrate && navigator.vibrate(12); } catch (e) { /* not supported */ } }
const nowLabel = () => { const c = C(); const t = 9 * 60 + 15 + c.min; let hh = Math.floor(t / 60), mm = t % 60; const ap = hh >= 12 ? 'PM' : 'AM'; if (hh > 12) hh -= 12; return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0') + ' ' + ap; };

/* ---------- 2. market data ---------- */
const SER = { N: MKT.NIFTY, CE: MKT.CE, PE: MKT.PE };
const PREV = { N: MKT.prev.NIFTY, CE: MKT.prev.CE, PE: MKT.prev.PE };
const byMin = {};
for (const k in SER) { byMin[k] = {}; for (const r of SER[k]) byMin[k][r[0]] = r; }
const at = (k, m) => { for (let i = m; i >= -375; i--) if (byMin[k][i]) return byMin[k][i]; return SER[k][0]; };
const bucketOf = (t, tf) => { const d0 = t < 0 ? -375 : 0; return d0 + Math.floor((t - d0) / tf) * tf; };
function agg(k, tf, upto) {
  const out = []; let cur = null;
  for (const r of SER[k]) {
    if (r[0] > upto) break;
    const b = bucketOf(r[0], tf);
    if (!cur || cur.t !== b) { cur = { t: b, o: r[1], h: r[2], l: r[3], c: r[4], v: r[5] }; out.push(cur); }
    else { cur.h = Math.max(cur.h, r[2]); cur.l = Math.min(cur.l, r[3]); cur.c = r[4]; cur.v += r[5]; }
  }
  return out;
}
function emaArr(cs, n) { const k = 2 / (n + 1); let e = null; return cs.map((c) => (e = e === null ? c.c : c.c * k + e * (1 - k))); }

/* ---------- 3. trades (sample orders on real prices) ---------- */
const LOT = 65;
const OPT = { CE: { sym: '19 Oct 22500', ty: 'Call', short: '22500 CE' }, PE: { sym: '19 Oct 22500', ty: 'Put', short: '22500 PE' } };
const TRADES = [
  { id: 1, k: 'CE', lots: 2, entry: M('09:27'), sec: '14', sl0: 165, moves: [], exitAt: M('09:49'),
    nifty: { tf: 1, ema: 20, h: [{ p: 22450 }], t: [] }, opt: { tf: 1, ema: 9 } },
  { id: 2, k: 'CE', lots: 2, entry: M('10:20'), sec: '41', sl0: 212, moves: [[M('10:27'), 205], [M('10:32'), 198], [M('10:37'), 182]], exitAt: M('11:12'),
    nifty: { tf: 3, ema: 20, h: [{ p: 22540 }], t: [] }, opt: { tf: 1, ema: 9 } },
  { id: 3, k: 'PE', lots: 4, entry: null, sec: '05', sl0: 127, moves: [], exitAt: M('11:45'),
    nifty: { tf: 3, ema: 20, h: [], t: [{ t1: M('10:03'), p1: 22578, t2: M('10:57'), p2: 22516 }] }, opt: { tf: 1, ema: 9 } },
  { id: 4, k: 'CE', lots: 2, entry: M('13:27'), sec: '52', sl0: null, moves: [], exitAt: M('14:07'),
    nifty: { tf: 5, ema: 20, h: [{ p: 22560 }], t: [] }, opt: { tf: 1, ema: 20 } },
  { id: 5, k: 'CE', lots: 3, entry: M('14:27'), sec: '09', sl0: 222, moves: [[M('14:36'), 255], [M('14:46'), 280]], exitAt: M('14:56'),
    nifty: { tf: 5, ema: 20, h: [{ p: 22560 }, { p: 22480 }], t: [] }, opt: { tf: 1, ema: 9 } },
];
// fills: entry at the entry minute's close; SL exits at the SL price in the first minute whose low reaches it
function settle(T, prev) {
  if (T.entry === null) T.entry = prev.exit + 3; // trade 3: three minutes after trade 2's exit
  T.ep = at(T.k, T.entry)[4];
  let sl = T.sl0; T.slPath = sl ? [[T.entry, sl]] : []; let mi = 0; T.exit = T.exitAt; T.xp = at(T.k, T.exitAt)[4]; T.exitType = 'manual';
  for (let m = T.entry + 1; m <= T.exitAt; m++) {
    while (mi < T.moves.length && T.moves[mi][0] <= m) { sl = T.moves[mi][1]; T.slPath.push([T.moves[mi][0], sl]); mi++; }
    const r = byMin[T.k][m]; if (!r || sl === null) continue;
    if (r[3] <= sl) { T.exit = m; T.xp = sl; T.exitType = 'sl'; break; }
  }
  T.qty = T.lots * LOT; T.gross = (T.xp - T.ep) * T.qty;
  T.charges = Math.round(40 + 0.0006 * (T.ep + T.xp) * T.qty);
  T.pnl = T.gross - T.charges; T.held = T.exit - T.entry;
  T.movesAway = T.moves.filter((mv, i) => mv[1] < (i ? T.moves[i - 1][1] : T.sl0)).length;
  T.movesUp = T.moves.length - T.movesAway;
}
TRADES.forEach((T, i) => settle(T, TRADES[i - 1]));
// simulated speech-to-text: what the trader "said" in this sample
const VOICE = {
  1: { entry: 'Nifty ne opening range ka high tod diya tha, 22,450 ke upar close aaya aur call mein volume badh raha tha', exit: 'Target 225 ke paas rakha tha, wahan profit book kar liya' },
  2: { entry: 'Nifty 22,540 support pe aa gaya tha, laga bounce aayega, EMA ke paas bhi tha', sl: 'Loss mein tha toh socha thoda space de deta hoon, wapas aa jayega', exit: 'SL hit ho gaya, bahut der ho chuki thi' },
  3: { entry: 'Pichla loss cover karna tha, Nifty gir raha tha toh put le liya, gut feeling thi', exit: 'SL lag gaya' },
  4: { entry: 'EMA 20 pe pullback tha aur higher low bana tha', exit: 'Do baje ke baad momentum slow laga, nikal gaya' },
  5: { entry: 'Teen ghante ki range 22,560 pe toot rahi thi, breakout pe entry li', sl: 'Profit mein tha toh SL trail karta gaya', exit: 'Bahut chal chuka tha, 3 baje se pehle profit lock kiya' },
};
const TAGS = [
  ['trend', /trend|breakout|break|\btod|toot|range|opening (range|high)|high (toota|tod|break)/i],
  ['support', /support|bounce|level|22,?5[0-9]0/i],
  ['niftyfall', /nifty.*(gir|fall|down|neeche)|(gir|fall).*nifty/i],
  ['volume', /volume|vol\b/i],
  ['ema', /ema|pullback|moving average/i],
  ['gut', /gut|feel|laga|felt|andaza/i],
  ['recover', /loss cover|recover|cover karna|wapas laana/i],
  ['news', /news|result|rbi/i],
];
// tags in the order the trader said them
function tagsOf(text) { return TAGS.map((t) => { const m = (text || '').match(t[1]); return m ? [t[0], m.index] : null; }).filter(Boolean).sort((a, b) => a[1] - b[1]).map((x) => x[0]); }
function clauses(text) {
  return (text || '').split(/,|\.|;| aur | and | but | kyunki | because | toh /i).map((s) => s.trim()).filter((s) => s.length > 3)
    .slice(0, 3).map((s) => s.split(/\s+/).slice(0, 6).join(' '));
}

/* ---------- 4. chart: the payoff prototype's chart, interactive ---------- */
// Drawing ported from prototype/payoff-mobile/src/30_chart.js (drawChart): same card, header, colours,
// fonts, axis, price tag, high and low markers, session break and crosshair. The trader can pan back in
// time, zoom and use the crosshair; in the hidden state nothing after the entry minute exists to scroll to.
const UP = '#089981', DN = '#f23645', BLUE = '#2962ff', SLC = '#f2545f';
const FONT_AX = '400 12px SahiSans, Arial, sans-serif', FONT_TAG = '400 13px SahiSans, Arial, sans-serif', FONT_HL = '400 12.5px SahiSans, Arial, sans-serif';
const WM = '<svg viewBox="0 0 21 18" width="21" height="18" aria-hidden="true"><g fill="#ececec" stroke="#141414" stroke-width=".7" stroke-linejoin="round"><path d="M12.4 1.2h7.3l-1.6 3.4h-7.3z"/><path d="M3.8 5.3h7.3L9.5 8.7H2.2z"/><path d="M11.6 5.3h7.3l-1.6 3.4H10z"/><path d="M3.1 9.3h7.3l-1.6 3.4H1.5z"/><path d="M10.9 9.3h7.3l-1.6 3.4H9.3z"/><path d="M2.4 13.3h7.3l-1.6 3.4H.8z"/></g></svg>';
const TFS = [1, 2, 3, 5, 10, 15];
const clockOf = (t) => hm24(t < 0 ? t + 375 : t);
function niceStep(range, target) { const raw = range / target, p = Math.pow(10, Math.floor(Math.log10(raw))), n = raw / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p; }
const chartEnd = (T, state, tf) => state === 'hidden' ? T.entry : Math.min(374, T.exit + 12 * tf);
function chartHTML(T, which, state) {
  const isN = which === 'n', k = isN ? 'N' : T.k, o = isN ? { sym: 'NIFTY50', ty: 'Spot' } : OPT[T.k];
  const tf = isN ? T.nifty.tf : T.opt.tf, emaN = isN ? T.nifty.ema : T.opt.ema;
  const ltp = at(k, chartEnd(T, state, tf))[4], prev = PREV[k], chg = ltp - prev, pct = chg / prev * 100;
  return `<div class="pc" data-w="${which}"><canvas role="img" aria-label="${esc(cardLabel(T, state, which))}"></canvas>
    <div class="hd"><button class="sym" tabindex="-1"><span class="nm">${o.sym}</span><span class="ty">${o.ty}</span><svg class="i chv" width="12" height="12" viewBox="0 0 12 12" stroke-width="1.5">${PATH.chev}</svg></button>
      <div class="pxl"><span class="ltp">${ltp.toFixed(2)}</span><span class="chg ${chg < 0 ? 'dn' : 'up'}">${chg < 0 ? '-' : '+'}${Math.abs(chg).toFixed(2)} (${Math.abs(pct).toFixed(2)}%)</span></div>
      <div class="hdr"><button class="tfb" aria-haspopup="menu" aria-label="Timeframe ${tf} minutes"><span class="tfl">${tf}m</span><i class="sep"></i><svg class="i" width="12.8" height="9.2" viewBox="0 0 12.8 9.2" stroke-width="1.15">${PATH.tfmenu}</svg></button></div></div>
    <div class="legend"><div class="lg"><i style="background:${BLUE}"></i>EMA ${emaN}<b style="color:${BLUE}" data-ema></b></div></div>
    <div class="wm">${WM}</div></div>`;
}
class PaneChart {
  constructor(el, T, which, state, opts = {}) {
    Object.assign(this, { el, T, which, isN: which === 'n', state, opts, cross: null, penCur: null });
    this.cv = $('canvas', el); this.k = this.isN ? 'N' : T.k; this.emaN = this.isN ? T.nifty.ema : T.opt.ema;
    this.setTf(this.isN ? T.nifty.tf : T.opt.tf); this.bind(); el._chart = this;
  }
  setTf(tf) {
    this.tf = tf; this.bars = agg(this.k, tf, chartEnd(this.T, this.state, tf)); this.e = emaArr(this.bars, this.emaN);
    this.ei = this.bars.findIndex((b) => b.t === bucketOf(this.T.entry, tf)); this.s = null; this.cross = null;
    const tl = $('.tfl', this.el); if (tl) tl.textContent = tf + 'm';
  }
  resetView(paneR) {
    // opens on the moment of the order: about 40 bars of history, then the hidden future
    const n = this.bars.length;
    if (this.state === 'hidden') { const back = this.isN ? 38 : 44; this.ro = Math.round(back * .42); this.s = paneR / (back + this.ro); }
    else { const from = Math.max(0, this.ei - 16); this.ro = 3; this.s = paneR / (n - from + 3); }
    this.s = clamp(this.s, 2.2, 24);
  }
  draw() {
    const cv = this.cv, r = cv.getBoundingClientRect(), W = r.width, H = r.height; if (W < 60 || H < 90) return;
    const dpr = Math.min(3, devicePixelRatio || 1); if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const T = this.T, bars = this.bars, n = bars.length, tf = this.tf, isN = this.isN, state = this.state, last = bars[n - 1];
    const snap = (v) => Math.round(v * dpr) / dpr, half = .5 / dpr;
    ctx.font = FONT_AX;
    const axisW = Math.round((ctx.measureText(last.c.toFixed(2)).width + 8.9) * 4) / 4;
    const paneR = W - axisW, pT = 52, pB = H - 24, PH = pB - pT;
    if (this.s == null) this.resetView(paneR);
    const s = this.s; this.ro = clamp(this.ro, -(n - 4), state === 'hidden' ? Math.max(4, paneR / s * .6) : 14); const ro = this.ro;
    const xOf = (i) => paneR - (ro + (n - 1 - i)) * s;
    const i0 = Math.max(0, Math.floor(n - 1 - (paneR / s - ro)) - 1), i1 = Math.min(n - 1, Math.ceil(n - 1 + ro + 1));
    const tOfI = (fi) => { if (fi <= 0) return bars[0].t + fi * tf; if (fi >= n - 1) return last.t + (fi - n + 1) * tf; const i = Math.floor(fi); return bars[i].t + (fi - i) * (bars[i + 1].t - bars[i].t); };
    const t2x = (t) => { if (t <= bars[0].t) return xOf((t - bars[0].t) / tf); if (t >= last.t) return xOf(n - 1 + (t - last.t) / tf); let lo = 0, hi = n - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (bars[m].t <= t) lo = m; else hi = m; } return xOf(lo + (t - bars[lo].t) / (bars[hi].t - bars[lo].t)); };
    const x2t = (x) => tOfI(n - 1 - ((paneR - x) / s - ro));
    let hi = -Infinity, lo = Infinity, ih = -1, il = -1;
    for (let i = i0; i <= i1; i++) { const b = bars[i], x = xOf(i); if (!b || x < -s || x > paneR + s) continue; if (b.h > hi) { hi = b.h; ih = i; } if (b.l < lo) { lo = b.l; il = i; } }
    if (!isFinite(hi)) { hi = last.c * 1.01; lo = last.c * .99; }
    const extra = isN ? T.nifty.h.map((x) => x.p) : state !== 'hidden' ? [...T.slPath.map((q) => q[1]), T.xp] : (T.sl0 ? [T.sl0] : []);
    let top = hi, bot = lo; extra.forEach((p) => { if (p > bot - (top - bot) * .7 && p < top + (top - bot) * .7) { top = Math.max(top, p); bot = Math.min(bot, p); } });
    if (top - bot < 1e-9) { top += 1; bot -= 1; }
    const mt = .103, mb = .105;
    const p2y = (p) => pT + mt * PH + (top - p) / (top - bot) * (1 - mt - mb) * PH;
    const y2p = (y) => top - (y - pT - mt * PH) / ((1 - mt - mb) * PH) * (top - bot);
    this.g = { paneR, pT, pB, s, n, t2x, x2t, p2y, y2p };
    // plot
    ctx.save(); ctx.beginPath(); ctx.rect(0, pT, paneR, pB - pT); ctx.clip();
    ctx.strokeStyle = 'rgba(255,255,255,.17)'; ctx.lineWidth = 1; ctx.setLineDash([2.2, 1.9]);
    for (let i = Math.max(1, i0); i <= i1; i++) if (bars[i].t >= 0 && bars[i - 1].t < 0) { const x = snap(xOf(i)) + half; ctx.beginPath(); ctx.moveTo(x, pT); ctx.lineTo(x, pB); ctx.stroke(); }
    ctx.setLineDash([]);
    if (state === 'hidden') {
      const hx = xOf(n - 1) + s * .5 + 1;
      if (hx < paneR) {
        ctx.fillStyle = 'rgba(255,255,255,.025)'; ctx.fillRect(hx, pT, paneR - hx, PH);
        ctx.save(); ctx.beginPath(); ctx.rect(hx, pT, paneR - hx, PH); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.07)';
        for (let x = hx - PH; x < paneR; x += 8) { ctx.beginPath(); ctx.moveTo(x, pB); ctx.lineTo(x + PH, pT); ctx.stroke(); } ctx.restore();
        if (!isN && paneR - hx > 80) { ctx.fillStyle = '#bdbdbd'; ctx.font = '400 11.5px SahiSans, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const cx = (hx + paneR) / 2; ['Rest of the trade', 'shows after', 'you answer'].forEach((tx, j) => ctx.fillText(tx, cx, (pT + pB) / 2 - 14 + j * 14)); }
      }
    }
    // the trader's saved drawings
    ctx.lineWidth = 2; ctx.strokeStyle = BLUE;
    if (isN) {
      T.nifty.h.forEach((dw) => { const y = snap(p2y(dw.p)) + half; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(paneR, y); ctx.stroke(); });
      T.nifty.t.forEach((dw) => { const sl = (dw.p2 - dw.p1) / (dw.t2 - dw.t1), tb = last.t + tf * 6, ax = t2x(dw.t1), ay = p2y(dw.p1); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(t2x(tb), p2y(dw.p1 + sl * (tb - dw.t1))); ctx.stroke(); for (const [x, y] of [[ax, ay], [t2x(dw.t2), p2y(dw.p2)]]) { ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fillStyle = '#171717'; ctx.fill(); ctx.lineWidth = 1.6; ctx.stroke(); } });
    }
    // candles
    const bw = Math.max(1 / dpr, Math.round(s * .67 * dpr) / dpr), ww = Math.max(1, Math.floor(dpr)) / dpr;
    for (let i = i0; i <= i1; i++) {
      const b = bars[i]; if (!b) continue; const x = snap(xOf(i)), up = b.c >= b.o; ctx.fillStyle = up ? UP : DN;
      ctx.fillRect(x - ww / 2, snap(p2y(b.h)), ww, Math.max(1 / dpr, snap(p2y(b.l)) - snap(p2y(b.h))));
      const bt = snap(p2y(Math.max(b.o, b.c))), bb = Math.max(bt + 1 / dpr, snap(p2y(Math.min(b.o, b.c)))); ctx.fillRect(x - bw / 2, bt, bw, bb - bt);
    }
    // EMA (the trader's indicator)
    ctx.beginPath(); for (let i = i0; i <= i1; i++) { const x = xOf(i), y = p2y(this.e[i]); i === i0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
    ctx.strokeStyle = BLUE; ctx.lineWidth = 1.6; ctx.lineJoin = 'round'; ctx.stroke();
    // entry and exit
    const vline = (t, col) => { const x = snap(t2x(bucketOf(t, tf))) + half; ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(x, pT); ctx.lineTo(x, pB); ctx.stroke(); ctx.setLineDash([]); };
    vline(T.entry, 'rgba(41,98,255,.75)'); if (state !== 'hidden') vline(T.exit, 'rgba(200,200,200,.45)');
    if (!isN) {
      if (T.sl0 !== null) {
        ctx.strokeStyle = SLC; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]); ctx.beginPath();
        if (state === 'hidden') { const y = p2y(T.sl0); ctx.moveTo(0, y); ctx.lineTo(xOf(n - 1) + s * .5, y); }
        else T.slPath.forEach((q, j) => { const xa = j ? t2x(q[0]) : 0, xb = t2x(j + 1 < T.slPath.length ? T.slPath[j + 1][0] : T.exit), y = p2y(q[1]); if (j) ctx.lineTo(xa, y); else ctx.moveTo(xa, y); ctx.lineTo(xb, y); });
        ctx.stroke(); ctx.setLineDash([]);
        const t0 = `SL ${T.sl0}`; ctx.font = '600 10.5px SahiSans, sans-serif'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; const lw = ctx.measureText(t0).width, lx = 8, ly = p2y(T.sl0) - 11;
        ctx.fillStyle = 'rgba(23,23,23,.9)'; ctx.fillRect(lx - 4, ly - 8.5, lw + 8, 17); ctx.fillStyle = SLC; ctx.fillText(t0, lx, ly);
        if (state !== 'hidden') T.slPath.slice(1).forEach((q, j) => { const x = t2x(q[0]), y = p2y(q[1]); ctx.fillStyle = SLC; ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = '600 9.5px SahiSans, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(String(j + 1), x, y + .5); });
      }
      execTag(ctx, t2x(T.entry), p2y(T.ep), 'B', T.ep, BLUE, true, paneR);
      if (state !== 'hidden') execTag(ctx, t2x(T.exit), p2y(T.xp), 'S', T.xp, T.pnl >= 0 ? UP : DN, false, paneR);
    }
    // pencil strokes
    ((this.opts.strokes && this.opts.strokes()) || []).filter((q) => q.pane === this.which).forEach((q) => { ctx.strokeStyle = q.col; ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); q.pts.forEach((p, j) => { const x = t2x(p[0]), y = p2y(p[1]); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); });
    // high and low markers
    if (ih >= 0) {
      ctx.font = FONT_HL; ctx.textBaseline = 'middle';
      for (const [i, p] of [[ih, hi], [il, lo]]) { const x = xOf(i), y = snap(p2y(p)) + half, txt = p.toFixed(2), tw = ctx.measureText(txt).width; const right = x + 21.9 + 3.7 + tw < paneR - 2, ex = right ? x + 21.9 : x - 21.9; ctx.strokeStyle = '#353535'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(ex, y); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex, y, 1.65, 0, Math.PI * 2); ctx.fill(); ctx.textAlign = right ? 'left' : 'right'; ctx.fillText(txt, right ? ex + 3.7 : ex - 3.7, y + .3); }
      ctx.textAlign = 'left';
    }
    // last price line
    const tagCol = last.c >= last.o ? UP : DN, ty = snap(p2y(last.c)) + half;
    ctx.strokeStyle = tagCol; ctx.lineWidth = 1; ctx.setLineDash([4.1, 6.2]); ctx.beginPath(); ctx.moveTo(xOf(n - 1) + s * .5 + 2, ty); ctx.lineTo(paneR, ty); ctx.stroke(); ctx.setLineDash([]);
    // crosshair lines
    const cr = this.cross; if (cr) { cr.x = xOf(cr.i); ctx.strokeStyle = 'rgba(200,200,200,.55)'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]); const cx = snap(cr.x) + half, cy = snap(cr.y) + half; ctx.beginPath(); ctx.moveTo(cx, pT); ctx.lineTo(cx, pB); ctx.moveTo(0, cy); ctx.lineTo(paneR, cy); ctx.stroke(); ctx.setLineDash([]); }
    ctx.restore();
    // axes
    ctx.fillStyle = '#2b2b2b'; ctx.fillRect(snap(paneR), pT, 1 / dpr * Math.max(1, Math.round(dpr / 2)), pB + 24 - pT);
    ctx.fillStyle = '#252525'; ctx.fillRect(0, snap(pB), W, 1 / dpr * Math.max(1, Math.round(dpr / 2)));
    ctx.font = FONT_AX; ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const pxPer = (1 - mt - mb) * PH / (top - bot), step = niceStep(40 / pxPer, 1), pStep = step * pxPer < 40 ? step * 2 : step;
    const dec = pStep >= 1 ? 0 : Math.min(2, Math.ceil(-Math.log10(pStep)));
    for (let v = Math.ceil(y2p(pB) / pStep) * pStep; v <= y2p(pT); v += pStep) { const y = p2y(v); if (y < pT + 6 || y > pB - 6) continue; ctx.fillText(v.toFixed(dec), paneR + 5.1, y + .4); }
    ctx.save(); ctx.beginPath(); ctx.rect(0, pT - 10, W, pB - pT + 20); ctx.clip();
    ctx.fillStyle = tagCol; const tx = paneR - 3.5, tyy = p2y(last.c);
    ctx.beginPath(); ctx.moveTo(tx + 8, tyy - 8); ctx.lineTo(W + 12, tyy - 8); ctx.lineTo(W + 12, tyy + 8); ctx.lineTo(tx + 8, tyy + 8); ctx.arc(tx + 8, tyy, 8, Math.PI / 2, Math.PI * 1.5); ctx.fill();
    ctx.font = FONT_TAG; ctx.fillStyle = '#fff'; ctx.fillText(last.c.toFixed(2), paneR + 2.8, tyy + .5);
    ctx.restore();
    if (cr) { const lbl = y2p(cr.y).toFixed(2); ctx.font = FONT_AX; const lw = ctx.measureText(lbl).width + 10; ctx.fillStyle = '#3d3d3d'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(paneR + 1, cr.y - 9, Math.max(lw, axisW - 2), 18, 4) : ctx.rect(paneR + 1, cr.y - 9, lw, 18); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(lbl, paneR + 6, cr.y + .4); }
    // time axis
    ctx.save(); ctx.beginPath(); ctx.rect(0, pB, paneR, 24); ctx.clip(); ctx.font = FONT_AX; ctx.textAlign = 'center'; ctx.fillStyle = '#fff';
    const iv = [1, 2, 5, 10, 15, 30, 60, 120, 375].find((m) => m >= tf && (m / tf) * s >= 78) || 375; let lastX = -1e9;
    for (let j = Math.max(0, i0 - 4); j <= n - 1 + Math.ceil(ro) + 1; j++) {
      const t = j < n ? bars[j].t : last.t + (j - n + 1) * tf, d0 = t < 0 ? -375 : 0, m = t - d0; if (m >= 375) continue;
      if (m % iv !== 0) continue; const x = xOf(j), lb = clockOf(t), w = ctx.measureText(lb).width; if (x - w / 2 < lastX + 10 || x < w / 2) continue; ctx.fillText(lb, x, pB + 10.6); lastX = x + w / 2;
    }
    if (cr) { const lb = clockOf(bars[cr.i].t), lw = ctx.measureText(lb).width + 12; ctx.fillStyle = '#3d3d3d'; ctx.fillRect(cr.x - lw / 2, pB + 2, lw, 19); ctx.fillStyle = '#fff'; ctx.fillText(lb, cr.x, pB + 10.6); }
    ctx.restore();
    const lv = $('[data-ema]', this.el); if (lv) lv.textContent = this.e[cr ? cr.i : n - 1].toFixed(2);
    const wm = $('.wm', this.el); if (wm) wm.style.top = (pB - 16 - 17.5) + 'px';
  }
  zoomAt(x, ns, base) {
    const g = this.g; if (!g) return; const s0 = base ? base.s : this.s, ro0 = base ? base.ro : this.ro; ns = clamp(ns, 2.2, 24);
    const fi = g.n - 1 - ((g.paneR - x) / s0 - ro0); this.s = ns; this.ro = (g.paneR - x) / ns - (g.n - 1 - fi); this.draw();
  }
  setCross(p, hover) { const g = this.g; if (!g) return; const fi = Math.round(g.n - 1 - ((g.paneR - clamp(p.x, 0, g.paneR)) / g.s - this.ro)); this.cross = { i: clamp(fi, 0, g.n - 1), y: clamp(p.y, g.pT + 1, g.pB - 1), hover: !!hover }; this.draw(); }
  bind() {
    const cv = this.cv, pts = new Map(); let mode = null, start = null, lpT = 0, pinch0 = null;
    const local = (e) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const pen = () => this.opts.pen && this.opts.pen();
    cv.addEventListener('pointerdown', (e) => {
      const p = local(e); pts.set(e.pointerId, p);
      if (pen()) { this.penStart(p, e); return; }
      if (pts.size === 2) { clearTimeout(lpT); const [a, b] = [...pts.values()]; pinch0 = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, s: this.s, ro: this.ro, cx: (a.x + b.x) / 2 }; mode = 'pinch'; return; }
      start = { x: p.x, y: p.y, ro: this.ro, t: performance.now() }; mode = 'press';
      if (e.pointerType === 'mouse') { try { cv.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ } }
      else lpT = setTimeout(() => { if (mode === 'press') { mode = 'cross'; haptic(); this.setCross(p); } }, 300);
    });
    cv.addEventListener('pointermove', (e) => {
      const p = local(e); if (pts.has(e.pointerId)) pts.set(e.pointerId, p);
      if (this.penCur) { this.penMove(p); return; }
      if (mode === 'pinch' && pts.size === 2) { const [a, b] = [...pts.values()]; this.zoomAt(pinch0.cx, pinch0.s * Math.hypot(a.x - b.x, a.y - b.y) / pinch0.d, pinch0); return; }
      if (mode === 'press') { if (Math.abs(p.x - start.x) > 6) { clearTimeout(lpT); mode = 'pan'; try { cv.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ } } else if (Math.abs(p.y - start.y) > 8) { clearTimeout(lpT); mode = null; } }
      if (mode === 'pan') { this.ro = start.ro + (p.x - start.x) / this.s; if (this.cross && this.cross.hover) this.cross = null; this.draw(); return; }
      if (mode === 'cross') { this.setCross(p); return; }
      if (!mode && e.pointerType === 'mouse' && !e.buttons) this.setCross(p, true);
    });
    const up = (e) => {
      pts.delete(e.pointerId); clearTimeout(lpT); if (this.penCur) { this.penEnd(); return; }
      if (mode === 'press' && e.type === 'pointerup' && performance.now() - start.t < 300 && e.pointerType !== 'mouse') { if (this.cross) { this.cross = null; this.draw(); } }
      if (!pts.size) mode = null; else if (mode === 'pinch') mode = null;
    };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && this.cross && this.cross.hover && !mode) { this.cross = null; this.draw(); } });
    cv.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); this.ro += e.deltaX / this.s; this.draw(); return; }
      if (e.ctrlKey || this.opts.wheelZoom) { e.preventDefault(); this.zoomAt(local(e).x, this.s * Math.exp(-e.deltaY * (e.ctrlKey ? .012 : .0025))); }
    }, { passive: false });
    cv.addEventListener('dblclick', () => { this.s = null; this.cross = null; this.draw(); });
    const tfb = $('.tfb', this.el); tfb.addEventListener('click', (e) => { e.stopPropagation(); tfMenu(this, tfb); });
  }
  penStart(p, e) {
    const g = this.g, list = this.opts.strokes(); if (!g || p.x > g.paneR) return;
    if (list.length >= 20) { this.opts.onLimit && this.opts.onLimit(); return; }
    try { this.cv.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
    const y = clamp(p.y, g.pT, g.pB); this.penCur = { pane: this.which, col: this.opts.color(), pts: [[g.x2t(p.x), g.y2p(y)]], x0: p.x, x1: p.x, y0: y, y1: y }; list.push(this.penCur);
  }
  penMove(p) { const g = this.g, c = this.penCur, x = clamp(p.x, 0, g.paneR), y = clamp(p.y, g.pT, g.pB); c.pts.push([g.x2t(x), g.y2p(y)]); c.x0 = Math.min(c.x0, x); c.x1 = Math.max(c.x1, x); c.y0 = Math.min(c.y0, y); c.y1 = Math.max(c.y1, y); this.draw(); }
  penEnd() { const c = this.penCur; this.penCur = null; c.w = c.x1 - c.x0; c.h = c.y1 - c.y0; ['x0', 'x1', 'y0', 'y1'].forEach((k) => delete c[k]); if (c.pts.length < 2) { const l = this.opts.strokes(); l.splice(l.indexOf(c), 1); } this.draw(); this.opts.onChange && this.opts.onChange(); }
}
// timeframe menu on the pill, as on the payoff chart
function tfMenu(chart, btn) {
  const m = $('#menu'); m.innerHTML = ''; m.classList.add('tfm');
  TFS.forEach((tf) => { const b = h(`<button role="menuitemradio" aria-checked="${tf === chart.tf}">${tf} minute${tf > 1 ? 's' : ''}${tf === chart.tf ? ' ✓' : ''}</button>`); b.onclick = () => { closeMenu(); chart.setTf(tf); chart.draw(); log('chart_timeframe', { tf, pane: chart.which }); }; m.appendChild(b); });
  const a = $('#app').getBoundingClientRect(), r = btn.getBoundingClientRect(), sc = a.width / $('#app').offsetWidth;
  m.style.top = ((r.bottom - a.top) / sc + 6) + 'px'; m.style.right = ((a.right - r.right) / sc) + 'px';
  m.classList.add('on'); setTimeout(() => document.addEventListener('click', closeMenu, { once: true }), 0);
}
function mountCharts(root, T, state, opts) { return $$('.pc', root).map((el) => new PaneChart(el, T, el.dataset.w, state, opts)); }
// executions: a Kite-style tag with B or S and the fill price
function execTag(ctx, x, y, letter, price, col, below, paneR) {
  if (x < -20 || x > paneR + 20) return;
  ctx.save(); ctx.font = '600 10.5px SahiSans, sans-serif'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  const t = `${letter} ${price.toFixed(2)}`, w = ctx.measureText(t).width + 12, hh = 18, yy = below ? y + 14 : y - 14 - hh, xx = clamp(x - w / 2, 2, paneR - w - 2);
  ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, below ? yy : yy + hh); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.roundRect ? ctx.roundRect(xx, yy, w, hh, 4) : ctx.rect(xx, yy, w, hh); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.fillText(t, xx + 6, yy + hh / 2 + .5); ctx.restore();
}
function drawThumb(canvas, T, size = 24) {
  const dpr = Math.min(3, devicePixelRatio || 1); canvas.width = size * dpr; canvas.height = size * dpr;
  const ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = '#262626'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(0, 0, size, size, 5) : ctx.rect(0, 0, size, size); ctx.fill();
  const line = (k, tf, y0, y1, col) => { const cs = agg(k, tf, T.entry).slice(-18); const lo = Math.min(...cs.map((c) => c.l)), hi = Math.max(...cs.map((c) => c.h)); const bw = (size - 4) / cs.length; cs.forEach((c, i) => { const x = 2 + i * bw + bw / 2, yy = (p) => y1 - (p - lo) / (hi - lo || 1) * (y1 - y0); ctx.fillStyle = c.c >= c.o ? UP : DN; ctx.fillRect(x - .4, yy(c.h), .8, Math.max(.8, yy(c.l) - yy(c.h))); ctx.fillRect(x - bw * .3, yy(Math.max(c.o, c.c)), bw * .6, Math.max(.8, yy(Math.min(c.o, c.c)) - yy(Math.max(c.o, c.c)))); }); };
  line('N', 1, 3, 10.5, ''); ctx.fillStyle = '#3a3a3a'; ctx.fillRect(2, 12, size - 4, .6); line(T.k, 1, 13.5, 21, '');
}

/* ---------- 5. state ---------- */
const CLOCKS = {
  premkt13: { day: 13, label: 'Tue 13 Oct · 9:05 am', sub: 'Before the open', min: -10 },
  mkt13: { day: 13, label: 'Tue 13 Oct · 11:20 am', sub: 'Market open: today hidden', min: 125 },
  prep13: { day: 13, label: 'Tue 13 Oct · 3:36 pm', sub: 'Getting charts ready', min: 381 },
  after13: { day: 13, label: 'Tue 13 Oct · 4:05 pm', sub: 'After the close: Replay ready', min: 410 },
  pre14: { day: 14, label: 'Wed 14 Oct · 9:05 am', sub: 'Replay closed: read-only', min: -10 },
  mkt14: { day: 14, label: 'Wed 14 Oct · 11:20 am', sub: 'Market open: patterns any time', min: 125 },
};
const KEY = 'sahi-replay-v2';
const fresh = () => ({ clock: 'after13', msgs: [], cur: 0, step: 'none', ans: {}, done: false, settings: { replay: true, push: true }, micAsked: false, micDenied: false, simMic: false, opened: false, deleted: false, fb: {}, drafts: {} });
let S = fresh();
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(fresh(), JSON.parse(raw)); } catch (e) { /* storage blocked: run in memory */ }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }
const C = () => CLOCKS[S.clock];
const marketOpen = () => C().min >= 0 && C().min < 375;
const replayWindow = () => C().day === 13 && C().min >= 375;
const replayReady = () => replayWindow() && C().min >= 390;
const replayClosed = () => C().day === 14;
const audio = {};

/* ---------- 6. screens ---------- */
const stack = [];
function show(el, kind = 'push') {
  const host = $('#screens'); const prev = stack[stack.length - 1];
  el.classList.add('scr'); if (kind === 'push') el.classList.add('push-in'); if (kind === 'modal') el.classList.add('modal-in');
  host.appendChild(el); stack.push({ el, kind });
  requestAnimationFrame(() => requestAnimationFrame(() => { el.classList.remove('push-in', 'modal-in'); if (prev && kind === 'push') prev.el.classList.add('under'); }));
  el._onshow && el._onshow();
}
function back() {
  if (stack.length < 2) return; const top = stack.pop(); const prev = stack[stack.length - 1];
  top.el.classList.add(top.kind === 'modal' ? 'modal-in' : 'push-in'); prev.el.classList.remove('under');
  setTimeout(() => top.el.remove(), RM ? 0 : 320); prev.el._onback && prev.el._onback();
}
function home() { chat = null; while (stack.length > 1) { const t = stack.pop(); t.el.remove(); } stack[0].el.classList.remove('under'); stack[0].el._onback && stack[0].el._onback(); }
const kHead = (closeAttr = 'data-close') => `<div class="khead">${LOGO}<div class="kt">Kyro</div><div class="kic"><button class="dimable" data-menu aria-label="More" aria-haspopup="menu">${ic('dots', 22, 1.75)}</button><button aria-label="Discipline">${ic('pointer', 19.5, 1.65)}</button><button class="dimable" aria-label="New chat">${ic('msgplus', 19.5, 1.65)}</button><button ${closeAttr} aria-label="Close">${ic('x', 19.5, 1.9)}</button></div></div>`;
const navH = (title) => `<div class="navh"><button data-back aria-label="Back">${ic('back', 22)}</button><b>${esc(title)}</b></div>`;
document.addEventListener('click', (e) => { if (e.target.closest('[data-back]')) back(); const m = e.target.closest('[data-menu]'); if (m) { e.stopPropagation(); openMenu(); } });

/* ---------- 7. Kyro empty state (KY-S1) ---------- */
function kyro() {
  const el = h(`<section aria-label="Kyro">${kHead('data-noop')}
    <div class="kempty"><div class="dots"></div><div class="starters" id="starters"></div>
    <div class="cmp"><div class="cbox"><button class="plus" aria-label="Attach">${ic('plus', 25, 1.45)}</button><textarea rows="1" placeholder="काइरो से पूछें" aria-label="Ask Kyro"></textarea></div><div class="disc">AI generated information should be double-checked. <u>T&amp;Cs Apply</u>.</div></div></div></section>`);
  el._onback = () => renderStarters(el); el._onshow = () => renderStarters(el);
  $('[data-noop]', el).onclick = () => toast('Closes Kyro in the app');
  $('textarea', el).addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); toast("Kyro's general chat isn't part of this prototype"); } });
  return el;
}
function renderStarters(el) {
  const box = $('#starters', el); box.innerHTML = '';
  const done = TRADES.filter((T) => isDone(T.id)).length;
  if (S.settings.replay && replayWindow()) {
    const prep = !replayReady();
    const sub = prep ? 'Getting your charts ready' : S.done ? 'Done · see summary' : done ? `${done} of ${TRADES.length} done · continue` : `${TRADES.length} trades · about 4 min`;
    const b = h(`<button class="st" ${prep ? 'aria-disabled="true"' : ''}><span class="si"><canvas class="thumb" aria-hidden="true"></canvas>${!S.opened && !prep ? '<i class="badge"></i>' : ''}</span><span class="stx">Replay today's trades<small>${sub}</small></span></button>`);
    drawThumb($('canvas', b), TRADES[0]);
    b.onclick = () => openReplay('starter'); box.appendChild(b);
  }
  if (S.settings.replay && !S.deleted) {
    const best = bestReason(patternTrades('week'));
    const b = h(`<button class="st"><span class="si">${ic('bars', 15, 2.3)}</span><span class="stx">Your patterns${best ? `<small>${esc(best)}</small>` : ''}</span></button>`);
    b.onclick = () => openPatterns('starter'); box.appendChild(b);
  }
  [['Review my scalping trades', 'reply'], ['Manage my discipline Signals', 'reply'], ['Quiz me on scalping discipline', 'reply'], ['More Suggestions', 'list']].forEach(([t, i]) => {
    const b = h(`<button class="st"><span class="si">${ic(i, 15, 2.3)}</span><span class="stx">${t}</span></button>`); b.onclick = () => toast('Existing Kyro starter: not part of this prototype'); box.appendChild(b);
  });
}
function openMenu() {
  const m = $('#menu'); m.innerHTML = '';
  [['Replay history', () => openHistory()], ['Your patterns', () => openPatterns('menu')], ['Replay settings', () => openSettings()]].forEach(([t, f]) => { const b = h(`<button role="menuitem">${t}</button>`); b.onclick = () => { closeMenu(); f(); }; m.appendChild(b); });
  m.classList.add('on'); setTimeout(() => document.addEventListener('click', closeMenu, { once: true }), 0); m.firstChild.focus();
}
function closeMenu() { const m = $('#menu'); m.classList.remove('on', 'tfm'); m.style.top = m.style.right = ''; }

/* ---------- 8. Replay chat (S1, C1 to C7) ---------- */
let chat = null;
const isDone = (id) => { const a = S.ans[id]; return a && a.exitDone; };
function openReplay(source, readOnly) {
  log('replay_opened', { source, readOnly: !!readOnly });
  S.opened = true; save();
  const ro = readOnly || replayClosed();
  const el = h(`<section aria-label="Replay">${kHead()}<div class="prog" id="prog"></div><div class="thread" id="thread" aria-live="polite"></div>
    <button class="down" id="down" aria-label="Scroll to the latest">${ic('chevsDown', 15, 2)}</button><div class="qr" id="qr"></div><div id="cfoot"></div></section>`);
  chat = el; el._ro = ro;
  $('[data-close]', el).onclick = () => { back(); chat = null; };
  const th = $('#thread', el), dn = $('#down', el);
  let userT = 0; ['wheel', 'touchmove', 'pointerdown', 'keydown'].forEach((ev) => th.addEventListener(ev, () => { userT = performance.now(); }, { passive: true }));
  th.addEventListener('scroll', () => { const far = th.scrollHeight - th.scrollTop - th.clientHeight > 120; dn.classList.toggle('on', far && performance.now() - userT < 1500 && !el.classList.contains('gen')); if (!far) dn.classList.remove('on'); });
  dn.onclick = () => th.scrollTo({ top: th.scrollHeight, behavior: RM ? 'auto' : 'smooth' });
  show(el, 'push'); renderThread();
  if (marketOpen() && C().day === 13) { $('#cfoot', el).innerHTML = ''; addTemp(`<p>Replay opens after 3:30 pm.</p>`); setQR([['See past days', () => openHistory()]]); return; }
  if (ro) { if (!S.msgs.length) { addTemp(`<p>Tuesday's Replay closed at 9:00 am. You didn't replay that day, so there are no answers to show.</p>`); setQR([['See past days', () => openHistory()]]); } renderFoot(); return; }
  renderFoot();
  if (!S.msgs.length) intro(); else resumeQR();
}
function placeDown() { const dn = chat && $('#down', chat), f = chat && $('#cfoot', chat), q = chat && $('#qr', chat); if (!dn) return; dn.style.bottom = (f.offsetHeight + q.offsetHeight + 16) + 'px'; }
function renderFoot() {
  const f = $('#cfoot', chat); if (!f) return;
  if (chat._ro) { f.innerHTML = '<div class="readonly-bar">Replay closed for this day. Answers are saved.</div>'; placeDown(); return; }
  f.innerHTML = `${!navigator.onLine ? '<div class="banner">You\'re offline. Typing and drawing still work and will send when you\'re back. Voice needs a connection.</div>' : ''}
  <div class="cmp"><div id="hintoff"></div><div class="cbox"><button class="plus" aria-label="Attach">${ic('plus', 25, 1.45)}</button><textarea id="ta" rows="1" placeholder="Reply to Kyro" aria-label="Your answer"></textarea><button class="rc" id="rc" aria-label="Record a voice answer">${ic('mic', 19)}</button></div><div class="disc">AI generated information should be double-checked. <u>T&amp;Cs Apply</u>.</div></div>`;
  const ta = $('#ta', f), rc = $('#rc', f);
  const sync = () => { ta.style.height = 'auto'; ta.style.height = Math.min(122, ta.scrollHeight) + 'px'; setRC(); placeDown(); };
  ta.addEventListener('input', sync);
  ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !('ontouchstart' in window)) { e.preventDefault(); sendText(); } });
  const sendText = () => { const v = ta.value.trim(); if (!v) return; ta.value = ''; sync(); answer({ text: v }); };
  let holdT = null, holding = false;
  rc.addEventListener('pointerdown', () => { if (rc.dataset.mode !== 'mic') return; holdT = setTimeout(() => { holding = true; haptic(); voiceFlow(true); }, 320); });
  rc.addEventListener('pointerup', () => { clearTimeout(holdT); if (holding) { holding = false; rc._held = Date.now(); recorder && recorder.finish(); } });
  rc.addEventListener('pointerleave', () => clearTimeout(holdT));
  rc.addEventListener('click', () => { const m = rc.dataset.mode; if (m === 'send') sendText(); else if (m === 'stop') toast('Kyro stops writing'); else if (!holding && !recorder && Date.now() - (rc._held || 0) > 600) voiceFlow(false); });
  updatePrompt(); placeDown();
}
// the right control: mic when empty, send when typed, stop while Kyro writes
function setRC() {
  const rc = chat && $('#rc', chat), ta = chat && $('#ta', chat); if (!rc) return;
  const mode = chat.classList.contains('gen') ? 'stop' : ta.value.trim() ? 'send' : 'mic'; if (rc.dataset.mode === mode) return; rc.dataset.mode = mode;
  rc.className = 'rc' + (mode === 'mic' ? '' : ' fill');
  rc.innerHTML = mode === 'stop' ? '<i class="sq"></i>' : mode === 'send' ? ic('up', 17, 2.1) : ic('mic', 19);
  rc.setAttribute('aria-label', mode === 'stop' ? 'Stop' : mode === 'send' ? 'Send' : 'Record a voice answer');
}
function updatePrompt() {
  const ta = chat && $('#ta', chat); if (!ta) return;
  ta.placeholder = ['entry', 'sl', 'exit'].includes(S.step) ? 'Type, speak or draw your answer' : 'Reply to Kyro';
  const ho = $('#hintoff', chat); if (ho) ho.innerHTML = S.micDenied ? '<div class="hint-off">Mic is off. You can type or draw instead.</div>' : !navigator.onLine ? '<div class="hint-off">Voice needs a connection</div>' : '';
  setRC();
}
function renderProg() {
  const p = $('#prog', chat); if (!p) return;
  const n = TRADES.length; const label = S.done || S.step === 'summary' ? 'Summary' : S.step === 'intro' || S.step === 'none' ? `${n} trades` : `Trade ${S.cur + 1} of ${n}`;
  p.innerHTML = `<div class="pd">${TRADES.map((T, i) => `<button aria-label="Trade ${i + 1}" data-goto="${T.id}"><i class="${isDone(T.id) ? 'on' : ''} ${i === S.cur && !S.done && !['intro', 'none', 'summary'].includes(S.step) ? 'cur' : ''}"></i></button>`).join('')}</div><span>Replay · Tue, 13 Oct · ${label}</span>`;
  $$('[data-goto]', p).forEach((b) => b.onclick = () => { const c = $(`[data-card="${b.dataset.goto}"]`, chat); c && scrollTo_(c, 'start'); });
}
function renderThread() { const th = $('#thread', chat); th.innerHTML = ''; S.msgs.forEach((m, i) => th.appendChild(renderMsg(m, S.msgs[i - 1]))); renderProg(); requestAnimationFrame(() => { redrawCards(); th.scrollTop = th.scrollHeight; }); }
function push(m) { const prev = S.msgs[S.msgs.length - 1]; S.msgs.push(m); save(); if (!chat) return; const th = $('#thread', chat); const el = renderMsg(m, prev); th.appendChild(el); renderProg(); requestAnimationFrame(() => { $$('.pc', el).forEach((p) => p._chart && p._chart.draw()); scrollTo_(el, m.type === 'card' ? 'start' : 'end'); }); return el; }
function scrollTo_(el, block) { const th = el && el.closest('.thread'); if (!th) return; const top = el.offsetTop - th.offsetTop; const y = block === 'start' ? top - 8 : top + el.offsetHeight - th.clientHeight + 24; th.scrollTo({ top: Math.max(0, y), behavior: RM ? 'auto' : 'smooth' }); }
function retireDraw() { if (!chat) return; $$('[data-draw]', chat).forEach((b) => b.remove()); }
function addTemp(html) { const th = chat && $('#thread', chat); if (th) th.appendChild(renderMsg({ type: 'k', html })); }
function addK(html, opts = {}) { return push({ type: 'k', html, ...opts }); }
const T_ = (id) => TRADES.find((t) => t.id === id);
function cardHTML(T, state, withDraw) {
  return `<div class="tcard" data-card="${T.id}" data-state="${state}"><div class="th"><b>Trade ${T.id} of ${TRADES.length}</b><span>Buy ${T.lots} lots · ${OPT[T.k].short} · ${tm(T.entry)}</span></div>
    <div class="tchart">${chartHTML(T, 'n', state)}<div class="divider" aria-hidden="true"><i></i></div>${chartHTML(T, 'o', state)}</div>
    <div class="tfoot"><span>Your charts at ${tm(T.entry, T.sec)}${S.drafts[T.id] && S.drafts[T.id].length && state === 'hidden' ? ' · <span class="tag">Draft drawing</span>' : ''}</span><span class="tfa">${withDraw ? `<button data-draw="${T.id}">${ic('pencil', 14, 1.9)}Draw</button>` : ''}<button class="ic" data-open="${T.id}" aria-label="Open full screen">${ic('expand', 16)}</button></span></div></div>`;
}
function cardLabel(T, state, w) {
  if (w === 'n') return `Nifty 50, ${T.nifty.tf}-minute chart with EMA ${T.nifty.ema}${T.nifty.h.length ? ', your lines at ' + T.nifty.h.map((x) => x.p).join(' and ') : ''}${T.nifty.t.length ? ', your trendline' : ''}, up to ${tm(state === 'hidden' ? T.entry : T.exit)}.`;
  return `${OPT[T.k].sym} ${OPT[T.k].ty}, 1-minute chart. Bought at ${T.ep.toFixed(2)} at ${tm(T.entry)}.` + (state === 'hidden' ? ' Rest of the trade hidden until you answer.' : ` Sold at ${T.xp.toFixed(2)} at ${tm(T.exit)}${T.moves.length ? ', SL moved ' + T.moves.length + ' times' : ''}.`);
}
function strokesFor(id) { return (S.drafts[id] && S.drafts[id].length ? S.drafts[id] : null) || (S.ans[id] && S.ans[id].entry && S.ans[id].entry.strokes) || []; }
function redrawCards() { if (chat) $$('.pc', chat).forEach((p) => p._chart && p._chart.draw()); }
addEventListener('resize', () => { fit(); redrawCards(); fsRedraw && fsRedraw(); });
const fbRow = (key, time) => `<div class="fbrow" data-key="${key}"><button data-v="up" aria-label="Useful">${ic('tup', 16)}</button><button data-v="down" aria-label="Not useful">${ic('tdn', 16)}</button><time>${time || nowLabel()}</time></div>`;
function renderMsg(m, prev) {
  const gapTop = prev && prev.type === 'u' && m.type !== 'u' && m.type !== 'heard' ? '<div class="gap-u"></div>' : prev && prev.type !== 'u' && prev.type !== 'heard' && m.type === 'u' ? '<div class="tgap"></div>' : prev && (m.type === 'k' || m.type === 'card' || m.type === 'sum') && prev.type !== 'u' && prev.type !== 'heard' ? '<div class="tgap"></div>' : '';
  let el;
  if (m.type === 'k') el = h(`<div class="kturn">${gapTop}<div class="md">${m.html}</div></div>`);
  else if (m.type === 'card') {
    const T = T_(m.tid); const open = m.state === 'hidden' && S.cur === T.id - 1 && S.step === 'entry' && chat && !chat._ro;
    el = h(`<div class="kturn">${gapTop}<div class="md">${m.pre || ''}</div>${cardHTML(T, m.state, open)}<div class="md">${m.html || ''}</div>${m.fb ? fbRow(m.fb, m.time) : ''}</div>`);
    mountCharts(el, T, m.state, { strokes: () => strokesFor(T.id) });
    const d = $('[data-draw]', el); if (d) d.onclick = (e) => { e.stopPropagation(); openFull(T.id, m.state, true); };
    const o = $('[data-open]', el); if (o) o.onclick = () => openFull(T.id, m.state);
  } else if (m.type === 'u') {
    if (m.skip) el = h(`<div>${gapTop}<div class="u skip">${esc(m.text)}</div></div>`);
    else {
      el = h(`<div>${gapTop}<div class="u">${m.img ? `<img class="uimg" src="${m.img}" alt="Your drawing on the chart">` : ''}${m.voice ? `<div class="voice"><button aria-label="Play voice answer">${ic('play', 12)}</button><span class="wave">${Array.from({ length: 18 }, (_, i) => `<i style="height:${4 + Math.abs(Math.sin(i * 1.7 + m.voice)) * 14}px"></i>`).join('')}</span><small>0:${String(m.voice).padStart(2, '0')}</small></div>` : ''}${m.text ? `<span>${esc(m.text)}</span>` : ''}</div></div>`);
      const pb = $('.voice button', el); if (pb) pb.onclick = () => { const u = audio[m.key]; if (u) new Audio(u).play(); else toast('Sample voice note: no audio recorded in this demo'); };
    }
  } else if (m.type === 'heard') {
    const a = S.ans[m.tid] && S.ans[m.tid][m.q]; const r = (a && a.heard) || [];
    el = h(`<div class="heard">Kyro heard: <b>${r.length ? r.map(esc).join(', ') : 'nothing clear'}</b>${chat && !chat._ro ? '<button>Edit</button>' : ''}</div>`);
    const b = $('button', el); if (b) b.onclick = () => editHeard(m.tid, m.q, el);
  } else if (m.type === 'sum') {
    el = h(`<div class="kturn">${gapTop}<div class="md">${summaryHTML()}</div>${fbRow('summary', m.time)}</div>`);
    $$('[data-scroll]', el).forEach((b) => b.onclick = () => { const c = $(`[data-card="${b.dataset.scroll}"]`, chat); c && scrollTo_(c, 'start'); });
    $$('[data-act]', el).forEach((b) => b.onclick = () => b.dataset.act === 'patterns' ? openPatterns('summary') : openHistory());
  } else el = h('<div></div>');
  $$('.fbrow button', el).forEach(wireFb);
  return el;
}
function wireFb(b) {
  const key = b.closest('.fbrow').dataset.key; const v = b.dataset.v; b.setAttribute('aria-pressed', S.fb[key] === v ? 'true' : 'false');
  b.onclick = () => { S.fb[key] = v; save(); $$('button', b.parentNode).forEach((x) => x.setAttribute('aria-pressed', x.dataset.v === v ? 'true' : 'false')); log('feedback', { key, v }); if (v === 'down') feedbackSheet(key); else toast('Thanks'); };
}
function setQR(items) { const q = chat && $('#qr', chat); if (!q) return; q.innerHTML = ''; items.forEach(([t, f, pri]) => { const b = h(`<button class="chip ${pri ? 'pri' : ''}">${esc(t)}</button>`); b.onclick = () => { q.innerHTML = ''; placeDown(); f(); }; q.appendChild(b); }); placeDown(); }
// Kyro working: status line with a spinner, divider, shimmer bars (as Kyro shows "Searching instruments...")
async function working(label, ms = 1100) {
  if (!chat) return; const th = $('#thread', chat);
  const prev = S.msgs[S.msgs.length - 1];
  const el = h(`<div class="kturn">${prev && (prev.type === 'u' || prev.type === 'heard') ? '<div class="gap-u"></div>' : '<div class="tgap"></div>'}<div class="kst"><span class="spin dot"></span><span>${label[0]}</span></div><div class="kdiv"></div><div class="shim"><i></i><i></i><i></i></div></div>`);
  th.appendChild(el); chat.classList.add('gen'); setRC(); scrollTo_(el, 'end');
  await wait(ms * 0.5);
  if (label[1]) { $('.kst', el).innerHTML = `<span class="spin ring"></span><span>${label[1]}</span>`; }
  await wait(ms * 0.5);
  el.remove(); if (chat) { chat.classList.remove('gen'); setRC(); }
}

async function intro() {
  S.step = 'intro'; save(); await working(['Finding your Scalper trades...', 'Loading your charts...']);
  addK(`<p><strong>You took ${TRADES.length} Option Scalper trades today.</strong> Let's replay them on the charts you saw just before each order.</p><p>Tell me why you took each one: type it, say it, or draw on the chart. I'll show you how it went after you answer.</p>`);
  log('replay_intro_shown');
  setQR([['Start', () => askEntry(0), true], ['Not today', () => { log('replay_not_today'); back(); chat = null; }]]);
}
function resumeQR() {
  if (S.step === 'intro') setQR([['Start', () => askEntry(0), true], ['Not today', () => { back(); chat = null; }]]);
  else if (['entry', 'sl', 'exit'].includes(S.step)) setQR(skipItems());
  else if (S.step === 'summary') summaryQR();
  else if (S.step === 'reveal') { const T = TRADES[S.cur]; if (T.moves.length && !S.ans[T.id].sl) askSL(T); else askExit(T); }
  updatePrompt();
}
const ENTRY_Q = ['Why did you take this trade?', 'What made you enter here?', 'What did you see before this one?', 'Why this entry?', 'What were you looking at when you took this one?'];
async function askEntry(i) {
  S.cur = i; S.step = 'entry'; const T = TRADES[i]; S.ans[T.id] = S.ans[T.id] || {}; save();
  await working(['Loading your charts...', `Rebuilding your charts at ${tm(T.entry)}...`]);
  const hint = i === 0 ? '<p class="muted">Circle what you saw, say it, or type it. Anything helps.</p>' : '';
  push({ type: 'card', tid: T.id, state: 'hidden', pre: `<p>Here are your charts exactly as they were when you bought, at <strong>${tm(T.entry, T.sec)}</strong>.</p>`, html: `<p class="q">${ENTRY_Q[i % ENTRY_Q.length]}</p>${hint}` });
  log('entry_question_shown', { trade: T.id });
  setQR(skipItems()); updatePrompt();
}
function skipItems() { return S.step === 'entry' ? [['Skip this question', () => skipQ()], ['Skip this trade', () => skipTrade()]] : [['Skip', () => skipQ()]]; }
async function answer({ text, voice, img, strokes, key }) {
  const q = S.step; if (!['entry', 'sl', 'exit'].includes(q)) { freeChat(text || ''); return; }
  const T = TRADES[S.cur]; $('#qr', chat).innerHTML = ''; S.deleted = false;
  const heard = [...clauses(text), ...describeStrokes(strokes || [])].slice(0, 5);
  S.ans[T.id][q] = { text: text || '', voice: voice || 0, strokes: strokes || [], heard, tags: tagsOf(text), img: img || '' };
  if (q === 'entry') { delete S.drafts[T.id]; retireDraw(); }
  push({ type: 'u', text: text || '', voice: voice || 0, img: img || '', key });
  log(q + '_answered', { trade: T.id, modes: [text && 'text', voice && 'voice', img && 'draw'].filter(Boolean) });
  if (!heard.length && !S.ans[T.id][q].unclearAsked && (text || '').length < 8) { S.ans[T.id][q].unclearAsked = true; await working(['Reading your answer...']); addK('<p>Got it. Anything you remember seeing on the chart?</p>'); setQR(skipItems()); return; }
  push({ type: 'heard', tid: T.id, q });
  await next(q);
}
async function skipQ() { const T = TRADES[S.cur]; const q = S.step; if (q === 'entry') retireDraw(); S.ans[T.id][q] = { skipped: true, heard: [], tags: [] }; push({ type: 'u', skip: true, text: 'Skipped' }); log(q + '_skipped', { trade: T.id }); await next(q); }
async function skipTrade() { const T = TRADES[S.cur]; retireDraw(); S.ans[T.id].entry = { skipped: true, heard: [], tags: [] }; S.ans[T.id].skipTrade = true; push({ type: 'u', skip: true, text: 'Skipped this trade' }); log('trade_skipped', { trade: T.id }); await reveal(T); S.ans[T.id].exitDone = true; save(); await nextTrade(); }
async function next(q) {
  const T = TRADES[S.cur];
  if (q === 'entry') { await reveal(T); if (T.moves.length) await askSL(T); else await askExit(T); }
  else if (q === 'sl') await askExit(T);
  else { S.ans[T.id].exitDone = true; save(); renderProg(); await nextTrade(); }
}
async function nextTrade() { if (S.cur + 1 < TRADES.length) await askEntry(S.cur + 1); else await summary(); }
async function reveal(T) {
  S.step = 'reveal'; save(); await working(['Checking your orders...', 'Comparing with what you said...'], 1300); haptic();
  const pre = `<p><strong>${T.pnl >= 0 ? 'Profit' : 'Loss'} of <span class="${T.pnl >= 0 ? 'pos' : 'neg'}">${inr(T.pnl, false).replace('−', '')}</span> after charges.</strong> You held for ${dur(T.held)}${T.moves.length ? ` and your SL moved ${T.moves.length} time${T.moves.length > 1 ? 's' : ''}` : ''}${T.sl0 === null ? ', with no SL at entry' : ''}.</p>`;
  push({ type: 'card', tid: T.id, state: 'revealed', pre, html: readHTML(T), fb: 'read' + T.id, time: nowLabel() });
  say(`Result shown: ${T.pnl >= 0 ? 'profit' : 'loss'} of ${Math.round(Math.abs(T.pnl))} rupees`);
  log('reveal_shown', { trade: T.id, pnl: Math.round(T.pnl), sl_moves: T.moves.length });
}
// Kyro's read (C3): what went right and wrong in how the trade was taken
function kyroRead(T) {
  const a = (S.ans[T.id] && S.ans[T.id].entry) || {}; const tags = a.tags || []; const R = [], W = [];
  const lossPast = T.sl0 !== null ? Math.max(0, (T.sl0 - T.xp) * T.qty) : 0;
  if (T.id === 1) {
    R.push(tags.includes('trend') || tags.includes('volume') ? '<strong>Entry matched your reason:</strong> Nifty closed above the opening-range high you had marked at 22,450, and you bought on that candle.' : '<strong>Entry:</strong> you bought as Nifty closed above the 22,450 line you had drawn.');
    R.push(`<strong>SL:</strong> you had it at ₹${T.sl0} and never moved it.`);
  } else if (T.id === 2) {
    R.push(`<strong>SL:</strong> you had one at entry, ₹${T.sl0}.`);
    const brk = agg('N', 3, T.exit).find((c) => c.t > T.entry && c.c < 22540);
    if (brk) W.push(`<strong>Your level broke:</strong> Nifty closed below the 22,540 support you had drawn at ${tm(brk.t + 3)}, ${dur(brk.t + 3 - T.entry)} after entry, and you stayed in for ${dur(T.exit - brk.t - 3)} more.`);
    W.push(`<strong>SL moved ${T.movesAway} times while in loss:</strong> ₹${T.sl0} → ${T.moves.map((m) => '₹' + m[1]).join(' → ')}, so the loss ran ${inr(lossPast, false)} past your first stop.`);
  } else if (T.id === 3) {
    R.push(`<strong>SL:</strong> you had it at ₹${T.sl0} and let it close the trade.`);
    const p = TRADES[1];
    W.push(`<strong>Size after a loss:</strong> this was ${T.lots / p.lots}× the lots of trade 2, bought ${T.entry - p.exit} min after its loss.`);
    if (tags.includes('recover') || tags.includes('gut')) W.push(`<strong>Reason:</strong> you said you took it to ${tags.includes('recover') ? 'cover the last loss' : 'follow a gut feeling'}, not from a setup on the chart.`);
  } else if (T.id === 4) {
    R.push(tags.includes('ema') ? '<strong>Entry matched your reason:</strong> price pulled back to the EMA 20 and you bought the higher low.' : '<strong>Entry:</strong> you bought after a pullback near the EMA 20.');
    W.push(`<strong>No SL at entry:</strong> for ${dur(T.held)} nothing limited the loss. It went ${inr((T.ep - 197.25) * T.qty, false)} against you at 1:32 pm.`);
  } else {
    R.push(tags.includes('trend') ? '<strong>Entry matched your reason:</strong> the 22,560 range top broke and you bought the breakout.' : '<strong>Entry:</strong> you bought as Nifty broke the 22,560 range top you had drawn.');
    R.push(`<strong>SL:</strong> you had it at ₹${T.sl0} and trailed it ${T.movesUp} times, only ever closer to price (₹${T.sl0} → ${T.moves.map((m) => '₹' + m[1]).join(' → ')}).`);
  }
  if (a.skipped && T.id !== 2) R.splice(0, 1, `<strong>SL:</strong> you had ${T.sl0 === null ? 'no SL' : 'one at ₹' + T.sl0} at entry.`);
  return { R: R.slice(0, 2), W: W.slice(0, 2) };
}
function readHTML(T) {
  const { R, W } = kyroRead(T);
  return `<hr><h2>What went right</h2><ul>${R.map((s) => `<li>${s}</li>`).join('')}</ul><hr><h2>What went wrong</h2><ul>${W.length ? W.map((s) => `<li>${s}</li>`).join('') : '<li>Nothing in how this one was taken.</li>'}</ul>`;
}
async function askSL(T) {
  S.step = 'sl'; save(); await working(['Reading your SL moves...'], 800);
  const chain = [T.sl0, ...T.moves.map((m) => m[1])].map((v) => '₹' + v).join(' → ');
  const q = T.moves.length === 1 ? `You moved your SL once, from ₹${T.sl0} to ₹${T.moves[0][1]} at ${tm(T.moves[0][0])}. What made you move it?` : `Your SL moved ${T.moves.length} times: ${chain}. What was going on each time?`;
  addK(`<p class="q">${q}</p><p class="muted">${T.movesAway ? `${T.movesAway} of these moved it further from your entry. ` : ''}The numbered dots on the chart above are each move.</p>`);
  log('sl_question_shown', { trade: T.id, moves: T.moves.length, moved_away: T.movesAway });
  setQR(skipItems()); updatePrompt();
}
const EXIT_Q = ['What made you close here?', 'What told you it was time to get out?', (T) => `You exited at ${px(T.xp)} at ${tm(T.exit)}. What happened there?`, 'Was this exit your plan, or did something change?'];
let exitN = 0;
async function askExit(T) {
  S.step = 'exit'; save(); await working(['Looking at your exit...'], 700);
  let q = T.exitType === 'sl' ? `Your SL closed this one at ${px(T.xp)}. What did you make of that?` : EXIT_Q[exitN++ % EXIT_Q.length];
  if (typeof q === 'function') q = q(T);
  addK(`<p class="q">${q}</p>`); log('exit_question_shown', { trade: T.id });
  setQR(skipItems()); updatePrompt();
}
function describeStrokes(strokes) {
  return strokes.map((q) => {
    const ts = q.pts.map((p) => p[0]), ps = q.pts.map((p) => p[1]);
    const t1 = Math.min(...ts), t2 = Math.max(...ts), p1 = Math.min(...ps), p2 = Math.max(...ps), name = q.pane === 'n' ? 'Nifty' : 'the option';
    if (q.h / Math.max(1, q.w) < 0.18) return `line near ${q.pane === 'n' ? Math.round((p1 + p2) / 2).toLocaleString('en-IN') : ((p1 + p2) / 2).toFixed(0)} on ${name}`;
    const at_ = (t) => t < 0 ? tm(t + 375) + ' yesterday' : tm(t);
    return `circled ${at_(t1).replace(/ (am|pm)/, '')} to ${at_(t2)} on ${name}`;
  });
}
async function freeChat(text) {
  push({ type: 'u', text }); await working(['Reading your trades...']);
  if (/should|kya karu|what to do|suggest|advice|kya karna|next time/i.test(text)) addK("<p>I can show you what happened in your trades, but I can't suggest what to do next. Want to see how your breakout entries have worked for you before?</p>");
  else { const s = stats(); addK(`<p><strong>Today: ${s.n} trades, ${s.wins} in profit, net ${inr(s.net)}.</strong> Your biggest win was trade ${s.best.id} (${inr(s.best.pnl)}) and your biggest loss was trade ${s.worst.id} (${inr(s.worst.pnl)}).</p>`); }
  summaryQR();
}

/* ---------- 9. full-screen chart (S2): the payoff chart layout, interactive, with the pencil ---------- */
let fsRedraw = null;
function openFull(tid, state, pencil) {
  const T = T_(tid);
  const qOpen = !!chat && !chat._ro && S.cur === tid - 1 && ((state === 'hidden' && S.step === 'entry') || (state === 'revealed' && (S.step === 'sl' || S.step === 'exit')));
  const strokes = (qOpen && state === 'hidden' ? (S.drafts[tid] || []) : strokesFor(tid)).slice();
  let pen = !!(pencil && qOpen), col = '#e42a99';
  const hint = () => pen ? 'Draw with one finger on what you saw' : 'Drag to scroll back · pinch to zoom · hold for the crosshair';
  const el = h(`<section class="fs" aria-label="Full-screen chart"><div class="navh"><button id="fsx" aria-label="Close">${ic('x', 20, 2)}</button><b>Trade ${tid} · ${tm(T.entry)}</b>${qOpen ? '<div class="act"><button id="fsu">Undo</button><button id="fsc">Clear</button></div>' : ''}</div>
    <div class="fsc">${chartHTML(T, 'n', state)}<div class="divider" aria-hidden="true"><i></i></div>${chartHTML(T, 'o', state)}
    <div class="fsnote" id="fsnote">${hint()}</div>
    ${qOpen ? `<div class="tools" role="toolbar" aria-label="Drawing tools"><button id="tpen" aria-pressed="${pen}" aria-label="Pencil">${ic('pencil', 18, 1.9)}</button>${['#e42a99', '#f3b13c', '#ffffff'].map((c) => `<button class="swb" data-c="${c}" aria-pressed="${c === col}" aria-label="Colour"><i class="sw" style="background:${c}"></i></button>`).join('')}</div>` : ''}</div>
    ${qOpen ? `<div class="cmp"><div class="cbox"><button class="plus" aria-label="Attach">${ic('plus', 25, 1.45)}</button><textarea id="fsta" rows="1" placeholder="Add a few words (optional)" aria-label="Add a few words"></textarea><button class="rc" id="fsmic" aria-label="Record voice">${ic('mic', 19)}</button><button class="rc fill" id="fssend" aria-label="Send" style="margin-left:0">${ic('up', 17, 2.1)}</button></div></div>` : '<div style="height:12px"></div>'}</section>`);
  show(el, 'modal');
  let fsVoice = 0, fsKey = null;
  const note = $('#fsnote', el);
  const sync = () => { const u = $('#fsu', el), c = $('#fsc', el); if (u) u.disabled = !strokes.length; if (c) c.disabled = !strokes.length; const sb = $('#fssend', el); if (sb) sb.disabled = !strokes.length && !$('#fsta', el).value.trim() && !fsVoice; };
  const charts = mountCharts(el, T, state, { strokes: () => strokes, pen: () => pen, color: () => col, wheelZoom: true, onChange: sync, onLimit: () => { note.textContent = 'Up to 20 strokes. Undo to draw more.'; } });
  const redraw = () => { charts.forEach((c) => c.draw()); sync(); };
  fsRedraw = redraw; requestAnimationFrame(() => requestAnimationFrame(redraw));
  const close = () => { if (qOpen && state === 'hidden') { S.drafts[tid] = strokes; save(); } fsRedraw = null; back(); setTimeout(() => { redrawCards(); renderDraftTags(); }, 50); };
  $('#fsx', el).onclick = close;
  if (!qOpen) return;
  const tpen = $('#tpen', el);
  tpen.onclick = () => { pen = !pen; tpen.setAttribute('aria-pressed', pen); note.textContent = hint(); };
  $$('.swb', el).forEach((b) => b.onclick = () => { col = b.dataset.c; pen = true; tpen.setAttribute('aria-pressed', 'true'); note.textContent = hint(); $$('.swb', el).forEach((x) => x.setAttribute('aria-pressed', x === b)); });
  $('#fsu', el).onclick = () => { strokes.pop(); redraw(); };
  $('#fsc', el).onclick = () => { strokes.length = 0; redraw(); };
  $('#fsta', el).addEventListener('input', sync);
  $('#fsmic', el).onclick = () => voiceFlow(false, (secs, key) => { fsVoice = secs; fsKey = key; const v = VOICE[tid] && VOICE[tid][S.step]; const ta = $('#fsta', el); ta.value = (ta.value ? ta.value + ' ' : '') + (v || ''); sync(); toast('Voice added'); });
  $('#fssend', el).onclick = () => {
    const text = $('#fsta', el).value.trim(); if (!strokes.length && !text && !fsVoice) return;
    const img = strokes.length ? snapshot(charts.map((c) => c.cv)) : ''; const st = strokes.map((q) => ({ pane: q.pane, col: q.col, pts: q.pts, w: q.w, h: q.h }));
    log('drawing_sent', { strokes: st.length, with_text: !!text, with_voice: !!fsVoice });
    fsRedraw = null; back(); answer({ text, voice: fsVoice, img, strokes: st, key: fsKey });
  };
}
function snapshot(cvs) { const w = 360; const hs = cvs.map((c) => Math.round(c.height / c.width * w)); const t = document.createElement('canvas'); t.width = w; t.height = hs[0] + hs[1] + 6; const x = t.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, w, t.height); x.drawImage(cvs[0], 0, 0, w, hs[0]); x.drawImage(cvs[1], 0, hs[0] + 6, w, hs[1]); return t.toDataURL('image/jpeg', 0.72); }
function renderDraftTags() { if (!chat) return; $$('.tcard[data-state="hidden"]', chat).forEach((c) => { const id = +c.dataset.card; $('.tfoot > span', c).innerHTML = `Your charts at ${tm(T_(id).entry, T_(id).sec)}${S.drafts[id] && S.drafts[id].length ? ' · <span class="tag">Draft drawing</span>' : ''}`; }); }

/* ---------- 10. sheets ---------- */
function sheet(html, onclose) {
  const s = $('#sheet'), d = $('#dim'); s.innerHTML = '<div class="grab"></div>' + html; s.classList.add('on'); d.classList.add('on');
  const close = () => { s.classList.remove('on'); d.classList.remove('on'); onclose && onclose(); };
  d.onclick = close; s._close = close; let y0 = null;
  s.onpointerdown = (e) => { if (e.target.closest('button,textarea,input')) return; y0 = e.clientY; };
  s.onpointerup = (e) => { if (y0 !== null && e.clientY - y0 > 60) close(); y0 = null; };
  const f = $('button, textarea', s); f && setTimeout(() => f.focus(), 50);
  return { el: s, close };
}
let recorder = null;
function voiceFlow(hold, done) {
  if (!navigator.onLine) { toast('Voice needs a connection'); return; }
  if (!S.micAsked && !S.simMic) {
    const sh = sheet(`<h3>Answer with your voice</h3><p>Say why you took a trade, in any language. Kyro writes it down for you. Recordings are deleted once written down.</p><button class="btn pri" id="allow">Allow</button><button class="btn ter" id="notnow">Not now</button>`);
    log('mic_primer_shown');
    $('#allow').onclick = async () => { S.micAsked = true; save(); sh.close(); try { const st = await navigator.mediaDevices.getUserMedia({ audio: true }); st.getTracks().forEach((t) => t.stop()); S.micDenied = false; log('mic_permission', { granted: true }); } catch (e) { S.simMic = true; log('mic_permission', { granted: false, simulated: true }); toast('No mic here: simulating the recording'); } save(); updatePrompt(); setTimeout(() => recordSheet(hold, done), 320); };
    $('#notnow').onclick = () => { S.micAsked = true; S.micDenied = true; save(); sh.close(); updatePrompt(); };
    return;
  }
  if (S.micDenied && !S.simMic) { sheet(`<h3>Mic is off for Sahi</h3><p>Turn on the microphone for Sahi in your phone's settings, or type or draw your answer.</p><button class="btn pri" id="sim">Use a simulated recording</button><button class="btn ter" id="ok">OK</button>`); $('#ok').onclick = () => $('#sheet')._close(); $('#sim').onclick = () => { S.simMic = true; S.micDenied = false; save(); $('#sheet')._close(); updatePrompt(); setTimeout(() => recordSheet(hold, done), 320); }; return; }
  recordSheet(hold, done);
}
async function recordSheet(hold, done) {
  const sh = sheet(`<div class="rec-wave" id="rw">${'<i></i>'.repeat(28)}</div><div class="rec-time" id="rt">0:00 / 1:00</div><div class="rec-hint">${hold ? 'Release to send · speak in any language' : 'Speak in any language'}</div>
    <div class="recbtns"><button class="btn ter" id="rc2" style="width:auto;padding:0 12px;margin:0">Cancel</button><button class="stopb" id="rs" aria-label="Stop and send"><i></i></button><span style="width:70px"></span></div>`, () => stop(false));
  let stream = null, mr = null, chunks = [], an = null, raf = 0, sent = false, ac = null; const t0 = performance.now();
  if (!S.simMic) {
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); ac = new (window.AudioContext || window.webkitAudioContext)(); const src = ac.createMediaStreamSource(stream); an = ac.createAnalyser(); an.fftSize = 64; src.connect(an); if (window.MediaRecorder) { mr = new MediaRecorder(stream); mr.ondataavailable = (e) => chunks.push(e.data); mr.start(); } }
    catch (e) { S.simMic = true; save(); }
  }
  log('voice_started');
  const bi = $$('#rw i'); const buf = new Uint8Array(32);
  const tick = () => {
    const s = (performance.now() - t0) / 1000; $('#rt').textContent = `0:${String(Math.floor(s)).padStart(2, '0')} / 1:00`;
    if (an) { an.getByteFrequencyData(buf); bi.forEach((b, i) => b.style.height = (6 + buf[i % 32] / 255 * 56) + 'px'); }
    else bi.forEach((b, i) => b.style.height = (6 + Math.abs(Math.sin(s * 6 + i * 0.7)) * (20 + 25 * Math.random())) + 'px');
    if (s >= 60) { finish(); return; } raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  function stop(send) {
    if (sent) return; sent = true; cancelAnimationFrame(raf); recorder = null;
    const secs = Math.max(1, Math.round((performance.now() - t0) / 1000));
    const finishUp = (url) => {
      stream && stream.getTracks().forEach((t) => t.stop()); ac && ac.close();
      if (!send) { log('voice_cancelled'); return; }
      const key = 'v' + Date.now(); if (url) audio[key] = url;
      log('voice_sent', { seconds: secs, simulated: !url });
      if (done) { done(secs, key); return; }
      transcribe(secs, key);
    };
    if (mr && mr.state !== 'inactive') { mr.onstop = () => finishUp(URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || 'audio/webm' }))); mr.stop(); } else finishUp(null);
  }
  function finish() { const s = $('#sheet'); s.classList.remove('on'); $('#dim').classList.remove('on'); stop(true); }
  recorder = { finish };
  $('#rs').onclick = finish; $('#rc2').onclick = () => sh.close();
}
async function transcribe(secs, key) {
  const T = TRADES[S.cur]; const q = S.step; if (!chat) return;
  const th = $('#thread', chat); const tmp = h(`<div><div class="tgap"></div><div class="u"><div class="voice"><button aria-label="Play">${ic('play', 12)}</button><small>0:${String(secs).padStart(2, '0')} · Transcribing…</small></div></div></div>`); th.appendChild(tmp); scrollTo_(tmp, 'end');
  await wait(1200); tmp.remove();
  const text = (['entry', 'sl', 'exit'].includes(q) && VOICE[T.id] && VOICE[T.id][q]) || 'Aaj ka din theek tha, thoda aur dekhna hai';
  answer({ text, voice: secs, key });
}
function editHeard(tid, q, node) {
  const a = S.ans[tid][q]; let list = (a.heard || []).slice();
  const draw = () => {
    sheet(`<h3>What did you mean?</h3>${a.voice ? `<div class="flabel">Transcript</div><textarea class="field" id="tr" maxlength="1000">${esc(a.text)}</textarea>` : ''}<div class="flabel">What Kyro heard</div><div class="pills" id="pl">${list.map((r, i) => `<span class="pill">${esc(r)}<button data-i="${i}" aria-label="Remove ${esc(r)}">✕</button></span>`).join('')}</div>
      ${list.length < 5 ? '<input class="field" id="add" maxlength="40" placeholder="Add what you meant">' : ''}<div class="btnrow"><button class="btn" id="cn">Cancel</button><button class="btn pri" id="sv">Save</button></div>`);
    $$('#pl button').forEach((b) => b.onclick = () => { list.splice(+b.dataset.i, 1); draw(); });
    $('#cn').onclick = () => $('#sheet')._close();
    $('#sv').onclick = () => { const add = $('#add') && $('#add').value.trim(); if (add) list.push(add); const tr = $('#tr'); if (tr && tr.value !== a.text) { a.text = tr.value; list = clauses(a.text); } a.heard = list; a.tags = [...new Set([...tagsOf(a.text), ...tagsOf(list.join(' '))])]; save(); $('#sheet')._close(); node.replaceWith(renderMsg({ type: 'heard', tid, q })); toast('Updated'); log('kyro_heard_edited', { trade: tid }); };
  };
  draw();
}
function feedbackSheet(key) {
  sheet(`<h3>What wasn't useful?</h3><div class="list">${['Wrong numbers', 'Misunderstood my answer', 'Felt judgemental', 'Felt like advice', 'Not useful', 'Other'].map((r) => `<button>${r}</button>`).join('')}</div><button class="btn ter" id="cn">Cancel</button>`);
  $$('.list button', $('#sheet')).forEach((b) => b.onclick = () => { log('summary_feedback', { key, reason: b.textContent }); $('#sheet')._close(); toast('Thanks for telling us'); });
  $('#cn').onclick = () => $('#sheet')._close();
}
function alertBox(title, body, okLabel, onOk) {
  const d = $('#alertdim'); $('#alert').innerHTML = `<h4>${title}</h4><p>${body}</p><div class="ab"><button id="acn">Cancel</button><button id="aok" style="color:var(--dn);font-weight:500">${okLabel}</button></div>`; d.classList.add('on');
  $('#acn').onclick = () => d.classList.remove('on'); $('#aok').onclick = () => { d.classList.remove('on'); onOk(); }; $('#acn').focus();
}

/* ---------- 11. summary, patterns, history, settings ---------- */
function stats() { const n = TRADES.length; const wins = TRADES.filter((t) => t.pnl > 0).length; const net = TRADES.reduce((a, t) => a + t.pnl, 0); const best = TRADES.reduce((a, t) => t.pnl > a.pnl ? t : a); const worst = TRADES.reduce((a, t) => t.pnl < a.pnl ? t : a); return { n, wins, net, best, worst }; }
function habits(trades) {
  const out = [];
  for (let i = 1; i < trades.length; i++) { const a = trades[i - 1], b = trades[i]; if (a.pnl < 0 && b.lots >= 1.5 * a.lots && b.entry - a.exit <= 10) out.push({ k: 'size', txt: `<strong>Size after a loss:</strong> trade ${b.id} was ${b.lots / a.lots}× the lots of trade ${a.id}, bought ${b.entry - a.exit} min after its loss.`, tid: b.id }); }
  for (let i = 1; i < trades.length; i++) { const a = trades[i - 1], b = trades[i]; if (a.exitType === 'sl' && b.entry - a.exit <= 2) out.push({ k: 'reentry', txt: `<strong>Quick re-entry:</strong> ${b.entry - a.exit} min after an SL exit on trade ${a.id}.`, tid: b.id }); }
  const away = trades.filter((t) => t.movesAway); if (away.length) out.push({ k: 'away', txt: `<strong>SL moved further from entry:</strong> in ${away.length} of ${trades.length} trades (${away.reduce((s, t) => s + t.movesAway, 0)} moves).`, tid: away[0].id });
  const nosl = trades.filter((t) => t.sl0 === null); if (nosl.length) out.push({ k: 'nosl', txt: `<strong>No SL at entry:</strong> ${nosl.length} trade${nosl.length > 1 ? 's' : ''} (trade ${nosl.map((t) => t.id).join(', ')}).`, tid: nosl[0].id });
  const L = trades.filter((t) => t.pnl < 0), W = trades.filter((t) => t.pnl > 0);
  if (L.length && W.length) { const al = L.reduce((s, t) => s + t.held, 0) / L.length, aw = W.reduce((s, t) => s + t.held, 0) / W.length; if (al >= 2 * aw) out.push({ k: 'held', txt: `<strong>Losers held longer:</strong> ${(al / aw).toFixed(1)}× your winners today (${dur(al)} vs ${dur(aw)}).`, tid: L[0].id }); }
  return out.slice(0, 4);
}
function reasonGroups() {
  const g = {};
  TRADES.forEach((T) => { const a = S.ans[T.id] && S.ans[T.id].entry; if (!a) return; const key = a.skipped ? 'skipped' : (a.tags && a.tags[0]) || 'other'; const label = a.skipped ? 'Skipped' : (a.heard && a.heard[0]) || 'Other'; (g[key] = g[key] || { label, trades: [], key }).trades.push(T); });
  return Object.values(g);
}
function summaryHTML() {
  const s = stats(), groups = reasonGroups(), hb = habits(TRADES), reads = TRADES.map(kyroRead);
  const withSL = TRADES.filter((t) => t.sl0 !== null), kept = withSL.filter((t) => !t.movesAway);
  const right = [`<strong>SL at entry:</strong> in ${withSL.length} of ${TRADES.length} trades, and you kept it in ${kept.length} of those.`];
  const matched = TRADES.filter((t) => { const a = S.ans[t.id] && S.ans[t.id].entry; return a && !a.skipped && reads[t.id - 1].R[0] && reads[t.id - 1].R[0].includes('Entry matched'); });
  if (matched.length) right.push(`<strong>Entries that matched your reason:</strong> ${matched.length} (trade ${matched.map((t) => t.id).join(', ')}).`);
  if (s.best.sl0 !== null && !s.best.movesAway) right.push(`<strong>Your biggest win:</strong> trade ${s.best.id} had an SL you ${s.best.movesUp ? 'only ever moved closer to price' : 'never moved'}.`);
  const wrong = [], losers = TRADES.filter((t) => t.pnl < 0);
  if (losers.length) wrong.push(`<strong>${losers.length === 2 ? 'Both losses' : losers.length === 1 ? 'Your loss' : 'Your ' + losers.length + ' losses'}:</strong> trade ${losers.map((t) => t.id).join(' and ')}, ${inr(losers.reduce((a, t) => a + t.pnl, 0))}, came after an SL was moved away or a loss was being chased.`);
  const gutT = TRADES.filter((t) => { const a = S.ans[t.id] && S.ans[t.id].entry; return a && a.tags && (a.tags.includes('gut') || a.tags.includes('recover')); });
  if (gutT.length) { const net = gutT.reduce((a, t) => a + t.pnl, 0); wrong.push(`<strong>Gut feeling or covering a loss:</strong> ${gutT.length === 1 ? 'your one entry like this' : gutT.length + ' entries like this'} ${net < 0 ? 'lost ' + inr(net, false).replace('−', '') : 'netted ' + inr(net)}.`); }
  const top = topReason(patternTrades('month', true));
  const rows = groups.map((g) => { const net = g.trades.reduce((a, t) => a + t.pnl, 0); return `<tr><td><button data-scroll="${g.trades[0].id}">${esc(g.label)}</button></td><td class="num">${g.trades.map((t) => t.id).join(', ')}</td><td class="num ${net >= 0 ? 'pos' : 'neg'}">${inr(net)}</td></tr>`; }).join('');
  return `<p><strong>You took ${s.n} trades and made ${inr(s.net)} after charges.</strong> ${s.wins} were in profit. Here's what your own reasons and habits led to.</p><hr>
    <h2>Your reasons today</h2><div class="tw"><table><thead><tr><th>Your words</th><th>Trades</th><th>P&amp;L</th></tr></thead><tbody>${rows || '<tr><td colspan="3">No reasons today. Habits are below.</td></tr>'}<tr class="it"><td>${inr(s.net)}</td><td>day total</td><td></td></tr></tbody></table></div><hr>
    <h2>What went right</h2><ul>${right.map((x) => `<li>${x}</li>`).join('')}</ul><hr>
    <h2>What went wrong</h2><ul>${wrong.map((x) => `<li>${x}</li>`).join('') || '<li>Nothing stood out.</li>'}</ul><hr>
    <h2>Your habits</h2><ul>${hb.map((x) => `<li>${x.txt}</li>`).join('') || "<li>Nothing unusual in how you placed and managed today's trades.</li>"}</ul>
    ${top ? `<p style="margin-top:16px"><strong>Worth noting:</strong> ${esc(top)}</p>` : ''}
    <p style="margin-top:16px"><em>Note: This is Kyro's reading of your past trades - it makes no recommendations or buy calls.</em></p>
    <div class="chips"><button class="chip" data-act="patterns">See your patterns ${ic('chevR', 12, 2)}</button><button class="chip" data-act="history">Replay history ${ic('chevR', 12, 2)}</button></div>`;
}
async function summary() {
  S.step = 'summary'; save(); await working(['Adding up your day...', 'Finding your patterns...'], 1500);
  push({ type: 'sum', time: nowLabel() }); S.done = true; save(); renderProg(); log('summary_shown');
  summaryQR();
}
function summaryQR() { setQR([['Ask about today', () => { const t = $('#ta', chat); t && t.focus(); summaryQR(); }], ['Done', () => { back(); chat = null; }]]); updatePrompt(); }

const HIST = [
  ['29 Sep', [['trend', 'opening range tod raha tha', 2140], ['gut', 'bas laga upar jayega', -1320], ['niftyfall', 'Nifty gir raha tha', 860]]],
  ['30 Sep', [['support', 'support pe bounce', -940], ['trend', 'trendline breakout', 1780]]],
  ['1 Oct', [['gut', 'feeling thi', -2210, 1], ['recover', 'loss cover karna tha', -1650, 0, 1], ['trend', 'range breakout', 3120]]],
  ['5 Oct', [['niftyfall', 'Nifty neeche ja raha tha', -780], ['volume', 'volume spike aaya', 1460]]],
  ['6 Oct', [['trend', 'high toota', 2480], ['support', '22,600 support', 640], ['gut', 'andaza tha', -1180]]],
  ['7 Oct', [['ema', 'EMA pullback', 1320], ['niftyfall', 'Nifty fall kar raha tha', -1460, 1]]],
  ['8 Oct', [['trend', 'breakout pe entry', -620], ['volume', 'volume badh raha tha', 980], ['gut', 'laga tha', -890, 1]]],
  ['9 Oct', [['support', 'support hold kar raha tha', -1240, 1], ['trend', 'trendline tod di', 1960]]],
  ['12 Oct', [['niftyfall', 'Nifty girne laga', 540], ['gut', 'feel hua', -760, 0, 1], ['trend', 'opening high break', 2650]]],
].map(([d, ts]) => ({ day: d, trades: ts.map(([tag, words, pnl, away, size]) => ({ tag, words, pnl, away: !!away, size: !!size })) }));
const LABEL = { trend: 'Breakouts', support: 'Support bounce', niftyfall: 'Nifty falling', volume: 'Volume spike', ema: 'EMA pullback', gut: 'Gut feeling', recover: 'Covering a loss', news: 'News', other: 'Other reasons' };
function todayEntries() { return TRADES.map((T) => { const a = S.ans[T.id] && S.ans[T.id].entry; if (!a || a.skipped) return null; return { tag: (a.tags && a.tags[0]) || 'other', words: (a.heard && a.heard[0]) || '', pnl: T.pnl, away: !!T.movesAway, size: T.id === 3, day: '13 Oct', tid: T.id }; }).filter(Boolean); }
function patternTrades(period, forSummary) {
  if (S.deleted) return [];
  const includeToday = forSummary || C().day === 14 || (C().day === 13 && C().min >= 390);
  const days = HIST.map((d) => ({ day: d.day, trades: d.trades.map((t) => ({ ...t, day: d.day })) }));
  if (includeToday) { const t = todayEntries(); if (t.length) days.push({ day: '13 Oct', trades: t }); }
  const take = period === 'day' ? 1 : period === 'week' ? 5 : days.length;
  return days.slice(-take).flatMap((d) => d.trades);
}
function groupTags(ts) { const g = {}; ts.forEach((t) => { (g[t.tag] = g[t.tag] || { tag: t.tag, n: 0, w: 0, net: 0, items: [] }); const x = g[t.tag]; x.n++; if (t.pnl > 0) x.w++; x.net += t.pnl; x.items.push(t); }); return Object.values(g).sort((a, b) => b.n - a.n); }
function bestReason(ts) { const g = groupTags(ts).filter((x) => x.n >= 2).sort((a, b) => b.w / b.n - a.w / a.n)[0]; return g ? `${LABEL[g.tag]}: ${g.w} of ${g.n} in profit` : ''; }
function topReason(ts) { if (ts.length < 10) return ''; const g = groupTags(ts)[0]; return g && g.n >= 3 ? `across your last ${ts.length} answered trades, ${LABEL[g.tag].toLowerCase()} came up ${g.n} times, ${g.w} in profit.` : ''; }
function openPatterns(source) {
  log('patterns_opened', { source, during_market: marketOpen() });
  let period = 'week';
  const el = h(`<section aria-label="Your patterns">${navH('Your patterns')}<div class="body md" id="pb"></div></section>`);
  const render = () => {
    const ts = patternTrades(period), g = groupTags(ts), b = $('#pb', el), days = [...new Set(ts.map((t) => t.day))];
    const ranked = g.filter((x) => x.n >= 2).sort((a, c) => c.w / c.n - a.w / a.n);
    const headline = ts.length >= 5 && ranked.length >= 2 ? `${LABEL[ranked[0].tag]} paid: ${ranked[0].w} of ${ranked[0].n} in profit. ${LABEL[ranked[ranked.length - 1].tag]} didn't: ${ranked[ranked.length - 1].w} of ${ranked[ranked.length - 1].n}.` : '';
    const gut = g.find((x) => x.tag === 'gut'), away = ts.filter((t) => t.away), size = ts.filter((t) => t.size);
    const sum = (a) => a.reduce((x, t) => x + t.pnl, 0);
    b.innerHTML = `<div class="seg3" role="group" aria-label="Period">${['day', 'week', 'month'].map((p) => `<button data-p="${p}" aria-pressed="${p === period}">${p[0].toUpperCase() + p.slice(1)}</button>`).join('')}</div>
      ${S.deleted ? '<div class="empty">Your patterns show after your first Replay.</div>' : `
      <p>${headline ? `<strong>${esc(headline)}</strong> ` : ''}<span class="muted">${days.length ? days[0] + (days.length > 1 ? ' to ' + days[days.length - 1] : '') : ''} · ${ts.length} trades answered.</span></p>
      ${!headline ? `<p class="muted">Replay a few more days to see your patterns. ${ts.length} answered so far.</p>` : ''}<hr>
      <h2>Your reasons</h2><div class="tw"><table><thead><tr><th>Reason</th><th>Trades</th><th>In profit</th><th>P&amp;L</th></tr></thead><tbody>${g.map((x, i) => `<tr><td><button data-x="${i}" aria-expanded="false">${esc(LABEL[x.tag])}</button></td><td class="num">${x.n}</td><td class="num">${x.w} of ${x.n}<span class="bar"><i style="width:${x.w / x.n * 100}%"></i></span></td><td class="num ${x.net >= 0 ? 'pos' : 'neg'}">${inr(x.net)}</td></tr><tr class="it exp" hidden data-e="${i}"><td colspan="4">${x.items.map((t) => `<button data-tid="${t.tid || ''}">${t.day} · “${esc(t.words)}” · <span class="${t.pnl >= 0 ? 'pos' : 'neg'}">${inr(t.pnl)}</span></button>`).join('')}</td></tr>`).join('')}</tbody></table></div><hr>
      ${gut && gut.n >= 2 ? `<h2>Gut feeling check</h2><p>Your gut-feeling entries: <strong>${gut.n} trades, ${gut.w} in profit, <span class="${gut.net >= 0 ? 'pos' : 'neg'}">${inr(gut.net)}</span>.</strong></p><hr>` : ''}
      <h2>Your habits</h2><ul><li><strong>SL moved further from entry:</strong> ${away.length} of ${ts.length} trades, <span class="${sum(away) >= 0 ? 'pos' : 'neg'}">${inr(sum(away))}</span>.</li><li><strong>Bigger size right after a loss:</strong> ${size.length} of ${ts.length} trades, <span class="${sum(size) >= 0 ? 'pos' : 'neg'}">${inr(sum(size))}</span>.</li></ul>
      <p style="margin-top:16px"><em>Built from your answers and orders up to the last close.${marketOpen() ? " It's market hours: today's trades show after 3:30 pm." : ''} This is Kyro's reading of your past trades - it makes no recommendations or buy calls.</em></p>`}`;
    $$('[data-p]', b).forEach((x) => x.onclick = () => { period = x.dataset.p; log('patterns_period_changed', { period }); render(); });
    $$('[data-x]', b).forEach((x) => x.onclick = () => { const e = $(`[data-e="${x.dataset.x}"]`, b); e.hidden = !e.hidden; x.setAttribute('aria-expanded', !e.hidden); });
    $$('.exp button', b).forEach((x) => x.onclick = () => { if (x.dataset.tid) openReplay('patterns', !replayWindow()); else toast('Sample day: only Tue 13 Oct can be replayed in this prototype'); });
  };
  render(); show(el, 'push');
}
function openHistory() {
  const el = h(`<section aria-label="Replay history">${navH('Replay history')}<div class="body" id="hb"></div></section>`);
  const b = $('#hb', el), rows = [];
  if (C().day === 14 || replayReady()) { const net = TRADES.reduce((s, t) => s + t.pnl, 0); const ans = TRADES.filter((t) => S.ans[t.id] && S.ans[t.id].entry && !S.ans[t.id].entry.skipped).length; rows.push({ day: 'Tue, 13 Oct', sub: S.msgs.length ? `${ans} of ${TRADES.length} trades answered` : 'Not replayed', net, live: true }); }
  if (!S.deleted) HIST.slice().reverse().forEach((d) => rows.push({ day: d.day + ' 2026', sub: `${d.trades.length} of ${d.trades.length} trades answered`, net: d.trades.reduce((s, t) => s + t.pnl, 0) }));
  b.innerHTML = rows.length ? rows.map((r, i) => `<button class="hrow" data-i="${i}"><canvas aria-hidden="true"></canvas><span class="ht">${r.day}<small>${r.sub}</small></span><span class="rv" style="color:${r.net >= 0 ? 'var(--up)' : 'var(--dn)'}">${inr(r.net)}</span></button>`).join('') : '<div class="empty">Your replayed days will show here.</div>';
  $$('.hrow', b).forEach((x) => { drawThumb($('canvas', x), TRADES[+x.dataset.i % TRADES.length], 36); x.onclick = () => { const r = rows[+x.dataset.i]; if (r.live) openReplay('history', !replayWindow() || C().day === 14); else toast('Sample day: only Tue 13 Oct can be replayed in this prototype'); }; });
  show(el, 'push');
}
function openSettings() {
  const el = h(`<section aria-label="Replay settings">${navH('Replay settings')}<div class="body">
    <div class="setrow"><div class="sl">Replay<small>After the close, Kyro replays up to 5 of your Option Scalper trades and asks why you took them.</small></div><button class="tg" role="switch" id="t1" aria-checked="${S.settings.replay}" aria-label="Replay"></button></div>
    <div class="setrow"><div class="sl">Replay ready notification<small>One notification after 3:30 pm on days you traded on the Scalper.</small></div><button class="tg" role="switch" id="t2" aria-checked="${S.settings.push}" aria-label="Replay ready notification" ${S.settings.replay ? '' : 'disabled'}></button></div>
    <div class="setrow"><div class="sl"><small style="margin:0">Kyro replies in the language you answer in.</small></div></div>
    <div class="setrow"><div class="sl"><button id="del" style="color:var(--dn)">Delete all Replay data</button><small>Answers, voice notes, transcripts and drawings.</small></div></div></div></section>`);
  $('#t1', el).onclick = (e) => { S.settings.replay = !S.settings.replay; e.currentTarget.setAttribute('aria-checked', S.settings.replay); $('#t2', el).disabled = !S.settings.replay; save(); log('replay_toggled', { on: S.settings.replay }); };
  $('#t2', el).onclick = (e) => { S.settings.push = !S.settings.push; e.currentTarget.setAttribute('aria-checked', S.settings.push); save(); log('replay_push_toggled', { on: S.settings.push }); };
  $('#del', el).onclick = () => alertBox('Delete all Replay data?', "This deletes your answers, voice notes, transcripts and drawings for every day. Your trades aren't affected. This can't be undone.", 'Delete', () => { const keep = { clock: S.clock, settings: S.settings, micAsked: S.micAsked, simMic: S.simMic }; S = Object.assign(fresh(), keep, { deleted: true }); save(); toast('Replay data deleted'); log('replay_data_deleted'); });
  show(el, 'push');
}

/* ---------- 12. demo rail ---------- */
function rail() {
  const d = $('#dev');
  d.innerHTML = `<h2>Sahi Replay · prototype</h2><p>Kyro replays up to 5 Option Scalper trades on the charts the trader saw, asks why, then reveals the result. Real Kite prices for Tue 13 Oct 2026; trades, answers and past days are sample data.</p>
    <h3>Phone clock</h3><div class="seg" id="clk">${Object.entries(CLOCKS).map(([k, c]) => `<button class="opt" data-k="${k}" aria-pressed="${S.clock === k}">${c.label}<small>${c.sub}</small></button>`).join('')}</div>
    <h3>Try</h3><div class="seg"><button class="opt" id="dpush">Send the Replay ready push<small>N1 · blocked during market hours</small></button><button class="opt" id="dauto">Answer the open question for me<small>Uses this trade's sample voice answer, typed</small></button><button class="opt" id="dsum">Jump to the summary<small>Answers every remaining question</small></button><button class="opt" id="dsim" aria-pressed="${S.simMic}">Simulate the microphone<small>Fake recording if this browser has no mic</small></button><button class="opt" id="dreset">Reset prototype<small>Clears answers and settings on this device</small></button></div>
    <h3>Events</h3><div class="log" id="evlog" aria-label="Analytics events"></div>
    <p style="margin-top:10px;font-size:11.5px">PRD: docs/sahi-replay-mobile-prd.md (v1.1). Kyro styles measured from the Kyro screenshots; charts in the payoff prototype's style.</p>`;
  const setClock = () => { const c = C(); const t = 9 * 60 + 15 + c.min; $('#sbclock').textContent = String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); };
  setClock();
  $$('#clk button', d).forEach((b) => b.onclick = () => { S.clock = b.dataset.k; save(); $$('#clk button', d).forEach((x) => x.setAttribute('aria-pressed', x === b)); setClock(); home(); log('clock', { at: C().label }); });
  $('#dpush').onclick = () => {
    if (marketOpen()) { toast('Blocked: nothing is pushed between 9:15 am and 3:30 pm'); log('push_blocked', { reason: 'market_hours' }); return; }
    if (!replayReady() && C().day === 13) { toast('Not yet: Replay is ready by 3:45 pm'); return; }
    if (!S.settings.push || !S.settings.replay) { toast('Push is off in Replay settings'); return; }
    const p = $('#push'); p.innerHTML = `<span class="pi">${LOGO.replace('class="logo"', 'width="20" height="20"')}</span><span><b>Replay is ready</b><small>${TRADES.length} of today's trades are ready to replay.</small></span>`; p.classList.add('on'); log('push_sent');
    p.onclick = () => { p.classList.remove('on'); home(); setTimeout(() => openReplay('push'), 200); };
    setTimeout(() => p.classList.remove('on'), 6000);
  };
  $('#dauto').onclick = () => { if (!chat || !['entry', 'sl', 'exit'].includes(S.step)) { toast('Open Replay and reach a question first'); return; } answer({ text: VOICE[TRADES[S.cur].id][S.step] || 'Plan ke hisaab se' }); };
  $('#dsum').onclick = async () => {
    if (!replayReady()) { toast('Set the clock to 4:05 pm first'); return; }
    if (!chat) openReplay('demo'); await wait(200);
    if (S.step === 'intro' || S.step === 'none') { $('#qr', chat).innerHTML = ''; await askEntry(0); }
    let guard = 0; while (!S.done && guard++ < 40) { if (['entry', 'sl', 'exit'].includes(S.step) && !chat.classList.contains('gen')) await answer({ text: VOICE[TRADES[S.cur].id][S.step] || 'Plan ke hisaab se' }); else await wait(300); }
  };
  $('#dsim').onclick = (e) => { S.simMic = !S.simMic; if (S.simMic) S.micDenied = false; save(); e.currentTarget.setAttribute('aria-pressed', S.simMic); updatePrompt(); };
  $('#dreset').onclick = () => { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } S = fresh(); save(); location.reload(); };
  const tab = $('#devtab'); tab.onclick = () => { const o = d.classList.toggle('open'); tab.setAttribute('aria-expanded', o); };
}

/* ---------- 13. boot ---------- */
// fit the 412 x 915 frame into the window on desktop, as the payoff prototype does
function fit() {
  const dv = $('#device'), wr = $('#devwrap'); if (matchMedia('(max-width:560px)').matches) { dv.style.transform = ''; wr.style.width = wr.style.height = ''; return; }
  const sc = Math.min(1, (innerHeight - 40) / 933); dv.style.transform = sc < 1 ? `scale(${sc})` : ''; wr.style.width = 430 * sc + 'px'; wr.style.height = 933 * sc + 'px';
}
addEventListener('online', () => { if (chat) renderFoot(); });
addEventListener('offline', () => { if (chat) renderFoot(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') { if ($('#sheet').classList.contains('on')) $('#sheet')._close(); else if ($('#menu').classList.contains('on')) closeMenu(); else if (stack.length > 1) { if (chat && stack[stack.length - 1].el === chat) chat = null; back(); } } });
fit(); rail();
document.fonts && document.fonts.ready.then(() => redrawCards());
show(kyro(), 'none');
