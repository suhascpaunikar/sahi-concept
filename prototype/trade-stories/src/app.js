'use strict';
/* Sahi Trade Stories prototype. Real Kite 1-minute data for NIFTY 50 and the 19 Oct 22500 CE and PE is in MKT
   (injected by build.py). Trades, answers, voice transcripts and the Library's earlier stories are sample data,
   placed on those real prices. Visual language: Kyro's chat (from the Replay prototype) and the payoff chart,
   which is embedded as-is for every chart. Reference frame 412 x 915. PRD: docs/sahi-trade-stories-mobile-prd.md
   Sections: 1 utils · 2 market data · 3 trades and stories · 4 charts · 5 state · 6 screens · 7 Kyro (KY-S1)
   8 Stories chat (S1, C1 to C7) · 9 full-screen chart (S2) · 10 sheets · 11 story (S3) · 12 share (S4)
   13 Library (S5) · 14 closed trade (OR-S1) · 15 shared page (S6) · 16 demo rail · 17 boot */

/* ---------- 1. utils ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms) => new Promise((r) => setTimeout(r, RM ? Math.min(ms, 120) : ms));
const inr = (v, sign = true) => { const a = Math.round(Math.abs(v)).toLocaleString('en-IN'); return (sign ? (v < 0 ? '−' : '+') : (v < 0 ? '−' : '')) + '₹' + a; };
const tm = (m, sec) => { const t = 9 * 60 + 15 + Math.floor(m); let hh = Math.floor(t / 60), mm = t % 60; const ap = hh >= 12 ? 'pm' : 'am'; if (hh > 12) hh -= 12; return hh + ':' + String(mm).padStart(2, '0') + (sec ? ':' + sec : '') + ' ' + ap; };
const tmShort = (m) => tm(m).replace(/ (am|pm)$/, '');
const M = (hhmm) => { const [a, b] = hhmm.split(':').map(Number); return a * 60 + b - 555; };
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayLabel = (d, long) => { const x = new Date(d + 'T00:00:00'); return long ? `${WD[x.getDay()]}, ${x.getDate()} ${MO[x.getMonth()]} ${x.getFullYear()}` : `${WD[x.getDay()]}, ${x.getDate()} ${MO[x.getMonth()]}`; };
const dayShort = (d) => { const x = new Date(d + 'T00:00:00'); return `${x.getDate()} ${MO[x.getMonth()]}`; };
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
  chevR: '<path d="m9 18 6-6-6-6"/>',
  chevD: '<path d="m6 9 6 6 6-6"/>',
  chevsDown: '<path d="m7 6 5 5 5-5"/><path d="m7 13 5 5 5-5"/>',
  play: '<path d="M6 4l14 8-14 8z" fill="currentColor" stroke="none"/>',
  reply: '<path d="M16 5H8.5a4.5 4.5 0 0 0 0 9H20"/><path d="m17 11 3 3-3 3"/>',
  list: '<path d="M4.5 3v10.5a3 3 0 0 0 3 3h4"/><path d="m9.5 13.5 3 3-3 3"/><path d="M15.5 7.5h5.5M15.5 12.5h5.5M15.5 17.5h5.5"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',
  bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  ext: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  filter: '<path d="M3 6h18"/><path d="M7 12h10"/><path d="M10 18h4"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
};
const ic = (name, size, sw = 1.75) => `<svg class="i" width="${size}" height="${size}" viewBox="0 0 24 24" stroke-width="${sw}" aria-hidden="true">${PATH[name]}</svg>`;
const LOGO = '<svg class="logo" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="#e42a99" stroke-linecap="round" stroke-width="2.6"><path d="M10 1.6v5M10 13.4v5M1.6 10h5M13.4 10h5"/><path d="M7.4 8.6 8.6 7.4M11.4 7.4l1.2 1.2M12.6 11.4l-1.2 1.2M8.6 12.6 7.4 11.4" stroke-width="2"/></svg>';
// the Sahi mark, as the payoff chart uses it for its watermark
const SAHI_PATHS = ['M12.4 1.2h7.3l-1.6 3.4h-7.3z', 'M3.8 5.3h7.3L9.5 8.7H2.2z', 'M11.6 5.3h7.3l-1.6 3.4H10z', 'M3.1 9.3h7.3l-1.6 3.4H1.5z', 'M10.9 9.3h7.3l-1.6 3.4H9.3z', 'M2.4 13.3h7.3l-1.6 3.4H.8z'];
const SAHI_MARK = (w = 21) => `<svg viewBox="0 0 21 18" width="${w}" height="${Math.round(w * 18 / 21)}" aria-hidden="true"><g fill="#ececec">${SAHI_PATHS.map((d) => `<path d="${d}"/>`).join('')}</g></svg>`;
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2800); }
function say(msg) { const s = $('#sr'); if (s) s.textContent = msg; }
function log(ev, extra) { const line = ev + (extra ? ' ' + JSON.stringify(extra) : ''); const el = $('#evlog'); if (el) el.textContent = line + '\n' + el.textContent; }
function haptic() { try { navigator.vibrate && navigator.vibrate(12); } catch (e) { /* not supported */ } }

/* ---------- 2. market data ---------- */
const DATA = {};
for (const d in MKT.days) { DATA[d] = {}; for (const k in MKT.days[d]) { const by = {}; MKT.days[d][k].forEach((r) => { by[r[0]] = r; }); DATA[d][k] = { rows: MKT.days[d][k], by }; } }
const at = (d, k, m) => { const s = DATA[d][k]; for (let i = Math.floor(m); i >= 0; i--) if (s.by[i]) return s.by[i]; return s.rows[0]; };
const close = (d, k, m) => at(d, k, m)[4];
function agg(d, k, tf, from, to) {
  const out = []; let cur = null;
  for (const r of DATA[d][k].rows) {
    if (r[0] < from) continue; if (r[0] > to) break;
    const b = Math.floor(r[0] / tf) * tf;
    if (!cur || cur.t !== b) { cur = { t: b, o: r[1], h: r[2], l: r[3], c: r[4] }; out.push(cur); }
    else { cur.h = Math.max(cur.h, r[2]); cur.l = Math.min(cur.l, r[3]); cur.c = r[4]; }
  }
  return out;
}
function emaArr(cs, n) { const k = 2 / (n + 1); let e = null; return cs.map((c) => (e = e === null ? c.c : c.c * k + e * (1 - k))); }

/* ---------- 3. trades and stories (sample orders on real prices) ---------- */
const LOT = 65, TODAY = '2026-10-13';
const SCRIPTS = { NIFTY: { name: 'Nifty 50', short: 'Nifty' }, RELIANCE: { name: 'Reliance', short: 'Reliance' }, BANKNIFTY: { name: 'Bank Nifty', short: 'Bank Nifty' } };
// fills: ['hh:mm', lots, 'B' or 'S'], or ['SL', lots, 'S'] for an exit at the SL. Today's Nifty trades, then the Library's earlier ones.
const DEFS = [
  { id: 'n1', script: 'NIFTY', day: TODAY, k: 'CE', sec: '41', fills: [['09:25', 2, 'B'], ['09:33', 1, 'B'], ['09:39', 3, 'B'], ['09:48', 3, 'S'], ['10:03', 3, 'S']], sl0: 165, moves: [['09:39', 180], ['09:48', 215]], tfN: 1, hN: [22460] },
  { id: 'n2', script: 'NIFTY', day: TODAY, k: 'CE', sec: '12', fills: [['10:20', 2, 'B'], ['SL', 2, 'S']], sl0: 212, moves: [['10:27', 205], ['10:32', 198], ['10:37', 182]], by: '11:12', tfN: 3, hN: [22540] },
  { id: 'n3', script: 'NIFTY', day: TODAY, k: 'PE', sec: '05', fills: [['11:02', 4, 'B'], ['SL', 4, 'S']], sl0: 127, moves: [], by: '11:45', tfN: 3, tN: [{ t1: '10:03', p1: 22578, t2: '10:57', p2: 22516 }] },
  { id: 'n4', script: 'NIFTY', day: TODAY, k: 'CE', sec: '52', fills: [['13:27', 2, 'B'], ['14:07', 2, 'S']], sl0: null, moves: [], tfN: 5, hN: [22560] },
  { id: 'n5', script: 'NIFTY', day: TODAY, k: 'CE', sec: '09', fills: [['14:27', 3, 'B'], ['14:46', 1, 'S'], ['14:56', 2, 'S']], sl0: 222, moves: [['14:36', 255], ['14:46', 280]], tfN: 5, hN: [22560, 22480] },
  { id: 'l1', script: 'NIFTY', day: '2026-10-12', k: 'PE', sec: '20', fills: [['09:50', 2, 'B'], ['10:47', 2, 'B'], ['11:12', 4, 'S']], sl0: 150, moves: [['10:47', 170]], tfN: 3, hN: [22500] },
  { id: 'l2', script: 'NIFTY', day: '2026-10-09', k: 'CE', sec: '33', fills: [['11:20', 2, 'B'], ['11:44', 2, 'S']], sl0: null, moves: [], tfN: 1, hN: [22520] },
  { id: 'l3', script: 'NIFTY', day: '2026-10-08', k: 'CE', sec: '02', fills: [['10:05', 2, 'B'], ['10:40', 2, 'B'], ['11:20', 4, 'S']], sl0: null, moves: [], tfN: 3, hN: [22440] },
  { id: 'l4', script: 'NIFTY', day: '2026-10-07', k: 'CE', sec: '48', fills: [['10:04', 2, 'B'], ['10:16', 1, 'S'], ['10:27', 1, 'S']], sl0: 280, moves: [['10:16', 300]], tfN: 1, hN: [22630, 22580] },
  { id: 'l5', script: 'NIFTY', day: '2026-10-06', k: 'CE', sec: '15', fills: [['09:36', 3, 'B'], ['09:58', 3, 'S']], sl0: 315, moves: [], tfN: 1, hN: [] },
  { id: 'l6', script: 'NIFTY', day: '2026-10-01', k: 'PE', sec: '27', fills: [['12:05', 2, 'B'], ['12:20', 2, 'B'], ['12:40', 2, 'S'], ['12:50', 2, 'S']], sl0: 195, moves: [['12:40', 230]], tfN: 1, hN: [22530] },
];
// settle each trade on the real prices: fills at the minute's close; an SL exit at the SL in the first minute whose low reaches it
function settle(def) {
  const T = { ...def, fills: [] }; let held = 0, cost = 0, booked = 0, charges = 0;
  let sl = def.sl0, mi = 0; const moves = (def.moves || []).map(([t, p]) => [M(t), p]);
  T.slPath = def.sl0 != null ? [] : null;
  def.fills.forEach(([when, lots, side]) => {
    let t, p;
    if (when === 'SL') {
      const from = T.fills[T.fills.length - 1].t + 1, to = M(def.by);
      for (let m = from; m <= to; m++) {
        while (mi < moves.length && moves[mi][0] <= m) { sl = moves[mi][1]; mi++; }
        if (at(def.day, def.k, m)[3] <= sl) { t = m; p = sl; break; }
      }
      if (t == null) { t = to; p = close(def.day, def.k, to); }
    } else { t = M(when); p = close(def.day, def.k, t); }
    const before = held; let lbl;
    if (side === 'B') { lbl = before === 0 ? 'Entry' : `Added ${Math.round(lots / before * 100)}%`; cost += p * lots; held += lots; }
    else { const avg = cost / held; booked += (p - avg) * lots * LOT; cost -= avg * lots; held -= lots; lbl = held === 0 ? 'Exit' : `Booked ${Math.round(lots / before * 100)}%`; }
    charges += 20 + 0.0005 * p * lots * LOT;
    T.fills.push({ t, p, lots, side, lbl, before, after: held });
  });
  T.entry = T.fills[0].t; T.exit = T.fills[T.fills.length - 1].t;
  if (T.slPath) { T.slPath.push([T.entry, def.sl0]); moves.forEach(([t, p]) => { if (t <= T.exit) T.slPath.push([t, p]); }); }
  T.gross = booked; T.charges = Math.round(charges); T.pnl = booked - charges; T.won = T.pnl > 0;
  T.tN = (def.tN || []).map((x) => ({ t1: M(x.t1), p1: x.p1, t2: M(x.t2), p2: x.p2 }));
  T.hN = def.hN || []; T.peak = Math.max(...T.fills.map((f) => f.after));
  T.optName = `Nifty 22500 ${def.k}`; T.optLong = `NIFTY 19 Oct 22500 ${def.k === 'CE' ? 'Call' : 'Put'}`;
  T.buys = T.fills.filter((f) => f.side === 'B').length; T.sells = T.fills.length - T.buys;
  return T;
}
const TR = {}; DEFS.forEach((d) => { TR[d.id] = settle(d); });
const TODAY_IDS = DEFS.filter((d) => d.day === TODAY).map((d) => d.id);
const LIB_IDS = DEFS.filter((d) => d.day !== TODAY).map((d) => d.id);
// the trader's P&L minute by minute through the trade, after charges paid so far
function pnlSeries(T) {
  const out = []; let held = 0, cost = 0, booked = 0, charges = 0, fi = 0;
  for (let m = T.entry; m <= T.exit; m++) {
    while (fi < T.fills.length && T.fills[fi].t === m) {
      const f = T.fills[fi]; charges += 20 + 0.0005 * f.p * f.lots * LOT;
      if (f.side === 'B') { cost += f.p * f.lots; held += f.lots; } else { const avg = cost / held; booked += (f.p - avg) * f.lots * LOT; cost -= avg * f.lots; held -= f.lots; }
      fi++;
    }
    const px = close(T.day, T.k, m), avg = held ? cost / held : 0, open = held ? (px - avg) * held * LOT : 0;
    out.push({ m, held, open, booked, charges, total: booked + open - charges });
  }
  return out;
}
// today's other scripts: sample rows only; only Nifty plays in this prototype
const OTHER = {
  RELIANCE: [{ time: '10:05 am', name: 'Reliance 2900 CE', pnl: 1240 }, { time: '1:50 pm', name: 'Reliance 2880 PE', pnl: -860 }],
  BANKNIFTY: [{ time: '11:15 am', name: 'Bank Nifty 51500 PE', pnl: -2140 }],
};
// what the trader "says" in this sample (typed or transcribed)
const VOICE = {
  n1: { edge: 'Classic flag and pole. Nifty ran 160 points in the first 3 minutes, flagged under 22,460, and the call\'s volume doubled on the breakout.', notes: { 1: 'Volume followed and Nifty held above the flag, so I added more', 2: 'Nifty crossed 22,500 with volume, so I went full size', 3: '22,560 was the next level and the candles were getting small, so I booked half', 4: 'It stalled under 22,580 for 10 minutes and the volume dried up' }, takeaway: 'With a clean flag and volume, adding in steps worked better than going full size at entry.' },
  n2: { edge: 'Nifty 22,540 support pe aa gaya tha, bounce ki umeed thi, EMA ke paas bhi tha', notes: { 1: 'SL hit ho gaya, maine SL teen baar neeche kiya tha' }, takeaway: 'I moved my SL three times. Next time it stays.' },
  n3: { edge: 'Gut feeling tha ki Nifty girega, pichla loss bhi cover karna tha', notes: { 1: 'SL lag gaya' }, takeaway: "Don't trade to win back a loss." },
  n4: { edge: 'Pullback to the 20 EMA on the 5 minute chart, and a higher low', notes: { 1: 'Momentum slowed after 2 pm' }, takeaway: '' },
  n5: { edge: 'Three-hour range at 22,560 broke with volume', notes: { 1: 'Quick 60 points on the option, booked a third', 2: 'Close to 3 pm, locked the rest' }, takeaway: 'Ranges that break late can still run hard.' },
};
// the Library's earlier stories (sample, saved before today)
const LIB_STORY = {
  l1: { edge: { text: 'Lower highs since the open, and Nifty lost 22,500.' }, notes: { 1: { text: '22,460 broke, so I added the same size again' }, 2: { text: "Near Friday's low at 22,380, took it all off" } }, takeaway: 'On a trend day, hold the add instead of scalping it.', tags: ['lower highs', 'breakdown'] },
  l2: { edge: { text: 'Breakout above 22,520. It felt strong.' }, notes: { 1: { text: 'Fell back into the range, got out' } }, takeaway: 'No volume on the break. Wait for a candle to close above.', tags: ['breakout', 'gut feeling'] },
  l3: { edge: { text: 'Felt it had fallen enough and would bounce.' }, notes: { 1: { text: 'Averaged down at 22,420' }, 2: { text: '22,340 broke, cut it' } }, takeaway: 'Averaging down on a day of lower highs. Never again.', tags: ['gut feeling', 'averaging down'] },
  l4: { edge: { text: 'Range from 22,580 to 22,630 all morning, then a big green candle broke it.' }, notes: { 1: { text: 'Quick 16 points on the option, booked half' }, 2: { text: 'Second push to 22,680, closed the rest' } }, takeaway: 'The second half made twice the first. Let the runner run.', tags: ['range', 'breakout'] },
  l5: { edge: { text: 'Pullback to the 20 EMA in an uptrend.' }, notes: { 1: { text: 'Stalled at 22,660' } }, takeaway: '', tags: ['EMA'] },
  l6: { edge: { text: 'Breakdown below 22,530 after a flat morning.' }, notes: { 1: { text: 'Retest of 22,530 failed, so I added' }, 2: { text: 'Booked half at 22,480' }, 3: { text: 'Big red candle to 22,370, closed it' } }, takeaway: 'Flat mornings can break hard after noon.', tags: ['breakdown', 'range'] },
};
const TAGS = [
  ['flag and pole', /flag|pole/i], ['volume', /volume|\bvol\b/i], ['breakout', /breakout|broke out|\bbroke\b|break(s|ing)? (above|out)|\btod\b|toot/i],
  ['support', /support|bounce/i], ['resistance', /resistance/i], ['EMA', /\bema\b|moving average|pullback/i], ['lower highs', /lower high/i],
  ['breakdown', /breakdown|broke below|lost \d|niche gaya|girega/i], ['range', /\brange\b/i], ['trendline', /trend ?line/i],
  ['gut feeling', /gut|feeling|felt|\blaga\b|andaza/i], ['averaging down', /averag/i], ['news', /news|result|\brbi\b/i], ['revenge', /loss (bhi )?cover|win back|recover/i],
];
function tagsOf(text) { return TAGS.map(([t, re]) => { const m = (text || '').match(re); return m ? [t, m.index] : null; }).filter(Boolean).sort((a, b) => a[1] - b[1]).map((x) => x[0]).slice(0, 4); }
function titleOf(id) {
  const st = story(id), T = TR[id]; const e = st && st.edge && !st.edge.skipped && st.edge.text;
  if (!e) return `${T.optName} · ${tm(T.entry)}`;
  let s = e.split(/(?<=[.!?])\s|,(?!\d)|;| - /)[0].replace(/[.!?]$/, '').trim();
  if (s.length > 44) s = s.slice(0, 42).replace(/\s+\S*$/, '') + '…';
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/* ---------- 4. charts: the payoff prototype itself ---------- */
// Every chart is the payoff prototype (prototype/payoff-mobile/index.html), embedded by build.py with the adapter in
// src/payoff-embed.js and loaded from a blob URL. Its code draws the charts and handles every gesture.
let PAYOFF_URL = null, seq = 0;
const payoffURL = () => PAYOFF_URL || (PAYOFF_URL = URL.createObjectURL(new Blob([PAYOFF_HTML], { type: 'text/html' })));
const CHART_ON = {}, WAIT = [];
window.addEventListener('message', (e) => {
  const m = e.data; if (!m || m.src !== 'story-chart') return;
  for (let i = 0; i < WAIT.length; i++) { const w = WAIT[i]; if (w.id === m.id && w.type === m.type && (!w.req || w.req === m.req)) { WAIT.splice(i, 1); w.res(m); i--; } }
  if (CHART_ON[m.id]) CHART_ON[m.id](m);
});
function waitFor(cid, type, req, ms = 4000) { return new Promise((res) => { const w = { id: cid, type, req, res }; WAIT.push(w); setTimeout(() => { const i = WAIT.indexOf(w); if (i >= 0) { WAIT.splice(i, 1); res(null); } }, ms); }); }
// opts: mode, end (clock minute), strokes, fit {from, to}, solo fills without prices, dpr, showStrokes
function chartFrame(T, o) {
  const solo = o.mode === 'share' || o.mode === 'web';
  const pr = {
    id: 'c' + (++seq), mode: o.mode, day: T.day, k: T.k, end: o.end != null ? o.end : 374, f0: T.entry,
    fills: T.fills.map((f) => solo ? { t: f.t, side: f.side, lbl: f.lbl } : { t: f.t, p: f.p, side: f.side, lbl: f.lbl }),
    slPath: solo ? [] : T.slPath || [], slEnd: T.exit, tfN: (T.tfN || 1) + 'm', tfO: '1m', hN: T.hN, tN: T.tN,
    strokes: o.strokes || [], fit: o.fit || null, dpr: o.dpr || 0, showStrokes: o.showStrokes !== false,
  };
  return `<iframe class="pfr" data-cid="${pr.id}" title="${esc(o.title || T.optLong + ' and Nifty 50 charts')}" src="${payoffURL()}#${encodeURIComponent(JSON.stringify(pr))}"></iframe>`;
}
const chartCall = (fr, msg) => { try { fr.contentWindow.postMessage({ dst: 'story-chart', ...msg }, '*'); } catch (e) { /* frame gone */ } };
async function chartSnap(fr, which, mime, q) { const req = 'r' + (++seq); const p = waitFor(fr.dataset.cid, 'snap', req, 5000); chartCall(fr, { type: 'snap', req, which, mime, q }); const r = await p; return r ? r.img : ''; }
async function chartStrokes(fr, img) { const req = 'r' + (++seq); const p = waitFor(fr.dataset.cid, 'strokes', req, 2500); chartCall(fr, { type: 'get', req, img }); const r = await p; return r || { strokes: [], img: '' }; }
// a small chart of the setup for Library cards and starters: Nifty candles around the trade, the trader's lines, the fills
function drawSetup(canvas, T, w, hgt, opts = {}) {
  const dpr = Math.min(3, devicePixelRatio || 1); canvas.width = w * dpr; canvas.height = hgt * dpr; canvas.style.width = w + 'px'; canvas.style.height = hgt + 'px';
  const ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = opts.bg || '#171717'; ctx.fillRect(0, 0, w, hgt);
  const tf = T.tfN || 1, from = Math.max(0, T.entry - (opts.before || 32) * tf), to = Math.min(374, T.exit + 4 * tf);
  const cs = agg(T.day, 'N', tf, from, to); if (!cs.length) return;
  const lo = Math.min(...cs.map((c) => c.l), ...T.hN), hi = Math.max(...cs.map((c) => c.h), ...T.hN);
  const pad = opts.pad || 6, bw = (w - pad * 2) / cs.length, Y = (p) => pad + (hi - p) / (hi - lo || 1) * (hgt - pad * 2), X = (t) => pad + ((t - cs[0].t) / tf + .5) * bw;
  T.hN.forEach((p) => { ctx.strokeStyle = 'rgba(41,98,255,.85)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, Y(p)); ctx.lineTo(w, Y(p)); ctx.stroke(); });
  const em = emaArr(cs, 20); ctx.strokeStyle = 'rgba(41,98,255,.7)'; ctx.lineWidth = 1; ctx.beginPath(); em.forEach((v, i) => { const x = pad + (i + .5) * bw; i ? ctx.lineTo(x, Y(v)) : ctx.moveTo(x, Y(v)); }); ctx.stroke();
  cs.forEach((c, i) => { const x = pad + (i + .5) * bw; ctx.fillStyle = c.c >= c.o ? '#089981' : '#f23645'; ctx.fillRect(x - .5, Y(c.h), 1, Math.max(1, Y(c.l) - Y(c.h))); ctx.fillRect(x - bw * .32, Y(Math.max(c.o, c.c)), Math.max(1, bw * .64), Math.max(1, Y(Math.min(c.o, c.c)) - Y(Math.max(c.o, c.c)))); });
  T.fills.forEach((f) => { const c = cs.find((q) => q.t === Math.floor(f.t / tf) * tf); if (!c) return; const x = X(c.t), y = f.side === 'B' ? Y(c.l) + 6 : Y(c.h) - 6; ctx.fillStyle = f.side === 'B' ? '#fff' : '#171717'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill(); ctx.stroke(); });
}

// the opening window for a story's chart: some candles before the entry, a few after the exit, and the trader's drawing
function fitFor(T, strokes, panes, before = 24, after = 6) {
  const tf = T.tfN || 1; let from = Math.max(0, T.entry - before * tf), to = Math.min(374, T.exit + after * tf);
  (strokes || []).filter((s_) => panes.includes(s_.pane)).forEach((s_) => s_.pts.forEach((pt) => { from = Math.min(from, pt[0] - 3 * tf); to = Math.max(to, Math.min(374, pt[0] + 2 * tf)); }));
  return { from, to };
}

/* ---------- 5. state ---------- */
const CLOCKS = {
  after13: { day: TODAY, label: 'Tue 13 Oct · 4:05 pm', sub: 'After the close: stories open', hm: '16:05', open: false },
  pre14: { day: '2026-10-14', label: 'Wed 14 Oct · 8:40 am', sub: 'Before 9:00 am: still the 13 Oct session', hm: '08:40', open: false },
  mkt14: { day: '2026-10-14', label: 'Wed 14 Oct · 11:20 am', sub: 'Market hours: Library read-only', hm: '11:20', open: true },
};
const KEY = 'sahi-trade-stories-v1';
const fresh = () => ({ clock: 'after13', msgs: [], flow: { script: null, cur: null, step: 'none', fi: 0, clock: null, from: 'kyro' }, stories: {}, drafts: {}, snaps: {}, micAsked: false, micDenied: false, simMic: false, opened: false, name: '' });
let S = fresh();
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(fresh(), JSON.parse(raw)); } catch (e) { /* storage blocked: run in memory */ }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* full or blocked: keep going in memory */ } }
const C = () => CLOCKS[S.clock];
const marketOpen = () => C().open;
const audio = {};
// a story: the trader's own words for one trade. Library samples start from LIB_STORY until changed here.
function story(id) {
  if (S.stories[id]) return S.stories[id];
  const L = LIB_STORY[id]; if (!L) return null;
  return { edge: { text: L.edge.text, tags: L.tags.slice() }, notes: JSON.parse(JSON.stringify(L.notes)), takeaway: L.takeaway, saved: true, done: true, shared: null, sample: true };
}
function putStory(id, st) { S.stories[id] = st; save(); }
function ensureStory(id) { if (!S.stories[id]) S.stories[id] = story(id) || { edge: null, notes: {}, takeaway: '', saved: false, done: false, shared: null }; return S.stories[id]; }
const told = (id) => { const st = story(id); return !!(st && st.done && !st.deleted); };
const libIds = () => [...TODAY_IDS, ...LIB_IDS].filter((id) => { const st = story(id); return st && st.saved && !st.deleted; });
const codeOf = (id) => { let x = 7; for (const c of id + 'sahi') x = (x * 31 + c.charCodeAt(0)) % 2176782336; return x.toString(36).padStart(6, '0').slice(-6); };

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
  setTimeout(() => top.el.remove(), RM ? 0 : 320); top.el._onclose && top.el._onclose(); prev.el._onback && prev.el._onback();
}
function home() { while (stack.length > 1) { const t = stack.pop(); t.el._onclose && t.el._onclose(); t.el.remove(); } chat = null; stack[0].el.classList.remove('under'); stack[0].el._onback && stack[0].el._onback(); }
const kHead = (closeAttr = 'data-close') => `<div class="khead">${LOGO}<div class="kt">Kyro</div><div class="kic"><button class="dimable" data-menu aria-label="More" aria-haspopup="menu">${ic('dots', 22, 1.75)}</button><button aria-label="Discipline">${ic('pointer', 19.5, 1.65)}</button><button class="dimable" aria-label="New chat">${ic('msgplus', 19.5, 1.65)}</button><button ${closeAttr} aria-label="Close">${ic('x', 19.5, 1.9)}</button></div></div>`;
const navH = (title, right = '') => `<div class="navh"><button data-back aria-label="Back">${ic('back', 22)}</button><b>${esc(title)}</b>${right ? `<div class="act">${right}</div>` : ''}</div>`;
document.addEventListener('click', (e) => { if (e.target.closest('[data-back]')) back(); const m = e.target.closest('[data-menu]'); if (m) { e.stopPropagation(); openMenu(); } });

/* ---------- 7. Kyro empty state (KY-S1) ---------- */
function kyro() {
  const el = h(`<section aria-label="Kyro">${kHead('data-noop')}
    <div class="kempty"><div class="dots"></div><div class="starters" id="starters"></div>
    <div class="cmp"><div class="cbox"><button class="plus" aria-label="Attach">${ic('plus', 25, 1.45)}</button><textarea rows="1" placeholder="Ask Kyro" aria-label="Ask Kyro"></textarea></div><div class="disc">AI generated information should be double-checked. <u>T&amp;Cs Apply</u>.</div></div></div></section>`);
  el._onback = () => renderStarters(el); el._onshow = () => renderStarters(el);
  $('[data-noop]', el).onclick = () => toast('Closes Kyro in the app');
  $('textarea', el).addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.shiftKey) return; e.preventDefault(); const v = e.target.value.trim(); if (!v) return;
    if (/summar|my trades|trade stor|today.?s trades|trades/i.test(v)) { e.target.value = ''; openStories('typed'); }
    else if (/library|saved/i.test(v)) { e.target.value = ''; openLibrary('typed'); }
    else toast("Kyro's general chat isn't part of this prototype. Try “Summarise my trades”.");
  });
  return el;
}
function renderStarters(el) {
  const box = $('#starters', el); box.innerHTML = '';
  if (!marketOpen()) {
    const n = TODAY_IDS.length + OTHER.RELIANCE.length + OTHER.BANKNIFTY.length, left = TODAY_IDS.filter((id) => !told(id)).length;
    const b = h(`<button class="st"><span class="si"><canvas class="thumb" aria-hidden="true"></canvas>${!S.opened ? '<i class="badge"></i>' : ''}</span><span class="stx">Summarise my trades<small>3 scripts · ${n} trades on ${dayLabel(TODAY)}${left < TODAY_IDS.length ? ` · ${TODAY_IDS.length - left} told` : ''}</small></span></button>`);
    drawSetup($('canvas', b), TR.n1, 24, 24, { pad: 2, before: 14, bg: '#262626' });
    b.onclick = () => openStories('starter'); box.appendChild(b);
  }
  const lib = libIds().length;
  if (lib) { const b = h(`<button class="st"><span class="si">${ic('grid', 15, 2.1)}</span><span class="stx">My Library<small>${lib} saved stor${lib === 1 ? 'y' : 'ies'}</small></span></button>`); b.onclick = () => openLibrary('starter'); box.appendChild(b); }
  [['Review my scalping trades', 'reply'], ['Manage my discipline Signals', 'reply'], ['Quiz me on scalping discipline', 'reply'], ['More Suggestions', 'list']].forEach(([t, i]) => {
    const b = h(`<button class="st"><span class="si">${ic(i, 15, 2.3)}</span><span class="stx">${t}</span></button>`); b.onclick = () => toast('Existing Kyro starter: not part of this prototype'); box.appendChild(b);
  });
}
function openMenu() {
  const m = $('#menu'); m.innerHTML = '';
  [['Library', () => openLibrary('menu')]].forEach(([t, f]) => { const b = h(`<button role="menuitem">${t}</button>`); b.onclick = () => { closeMenu(); f(); }; m.appendChild(b); });
  m.classList.add('on'); setTimeout(() => document.addEventListener('click', closeMenu, { once: true }), 0); m.firstChild.focus();
}
function closeMenu() { const m = $('#menu'); m.classList.remove('on'); }

/* ---------- 8. Stories chat (S1, C1 to C7) ---------- */
let chat = null;
const F = () => S.flow;
function openStories(source, opts = {}) {
  log('stories_opened', { source }); S.opened = true; save();
  const el = h(`<section aria-label="Trade stories with Kyro">${kHead()}<div class="prog" id="prog"></div><div class="pin" id="pin" aria-label="Your charts"></div><div class="thread" id="thread" aria-live="polite"></div>
    <button class="down" id="down" aria-label="Scroll to the latest">${ic('chevsDown', 15, 2)}</button><div class="qr" id="qr"></div><div id="cfoot"></div></section>`);
  chat = el;
  $('[data-close]', el).onclick = () => { back(); };
  el._onclose = () => { chat = null; };
  const th = $('#thread', el), dn = $('#down', el);
  let userT = 0; ['wheel', 'touchmove', 'pointerdown', 'keydown'].forEach((ev) => th.addEventListener(ev, () => { userT = performance.now(); }, { passive: true }));
  th.addEventListener('scroll', () => { const far = th.scrollHeight - th.scrollTop - th.clientHeight > 120; dn.classList.toggle('on', far && performance.now() - userT < 1500 && !el.classList.contains('gen')); if (!far) dn.classList.remove('on'); });
  dn.onclick = () => th.scrollTo({ top: th.scrollHeight, behavior: RM ? 'auto' : 'smooth' });
  show(el, 'push'); renderThread(); renderFoot();
  if (marketOpen()) { nothingToTell(); return; }
  if (opts.tradeId) { F().from = 'orders'; save(); if (!F().cur || F().cur !== opts.tradeId || !['edge', 'replay', 'fill', 'takeaway'].includes(F().step)) startTrade(opts.tradeId, true); else resume(); return; }
  F().from = 'kyro';
  if (!S.msgs.length) picker(); else resume();
}
function resume() {
  const f = F(); renderProg();
  if (['edge', 'replay', 'fill', 'takeaway'].includes(f.step) && f.cur) {
    mountStage(f.cur);
    if (f.step === 'edge') setQR(edgeQR());
    else if (f.step === 'fill') setQR([['Continue', () => nextFill()]]);
    else if (f.step === 'takeaway') setQR([['Skip', () => skipTakeaway()]]);
    else if (f.step === 'replay') { f.step = 'fill'; save(); setQR([['Continue', () => nextFill()]]); }
  } else if (f.step === 'ready' && f.cur) readyQR(f.cur);
  else if (f.step === 'picker' || f.step === 'scriptdone') setQR([['Open Library', () => openLibrary('chat')], ['Done', () => back()]]);
  updatePrompt();
}
function placeDown() { const dn = chat && $('#down', chat), f = chat && $('#cfoot', chat), q = chat && $('#qr', chat); if (!dn) return; dn.style.bottom = (f.offsetHeight + q.offsetHeight + 16) + 'px'; }
function renderFoot() {
  const f = $('#cfoot', chat); if (!f) return;
  f.innerHTML = `${!navigator.onLine ? '<div class="banner">You\'re offline. Telling a story needs a connection; your Library still opens.</div>' : ''}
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
function setRC() {
  const rc = chat && $('#rc', chat), ta = chat && $('#ta', chat); if (!rc) return;
  const mode = chat.classList.contains('gen') ? 'stop' : ta.value.trim() ? 'send' : 'mic'; if (rc.dataset.mode === mode) return; rc.dataset.mode = mode;
  rc.className = 'rc' + (mode === 'mic' ? '' : ' fill');
  rc.innerHTML = mode === 'stop' ? '<i class="sq"></i>' : mode === 'send' ? ic('up', 17, 2.1) : ic('mic', 19);
  rc.setAttribute('aria-label', mode === 'stop' ? 'Stop' : mode === 'send' ? 'Send' : 'Record a voice answer');
}
function updatePrompt() {
  const ta = chat && $('#ta', chat); if (!ta) return; const s = F().step;
  ta.placeholder = s === 'edge' ? 'Type, say or draw your edge' : s === 'fill' ? 'Add a reason (optional)' : s === 'takeaway' ? 'Anything to remember (optional)' : 'Reply to Kyro';
  const ho = $('#hintoff', chat); if (ho) ho.innerHTML = S.micDenied ? '<div class="hint-off">Mic is off. You can type or draw instead.</div>' : '';
  setRC();
}
function renderProg() {
  const p = chat && $('#prog', chat); if (!p) return; const f = F();
  const inTrade = !marketOpen() && f.cur && ['edge', 'replay', 'fill', 'takeaway', 'ready'].includes(f.step);
  if (inTrade) {
    const ids = TODAY_IDS, i = ids.indexOf(f.cur);
    p.innerHTML = `<button class="pj" id="pj" aria-haspopup="dialog">${SCRIPTS.NIFTY.short} · Trade ${i + 1} of ${ids.length} ${ic('chevD', 14, 2)}</button><span>${dayLabel(TODAY)}</span>`;
    $('#pj', p).onclick = () => tradeList();
  } else p.innerHTML = `<span class="pt">Trade stories</span><span>${dayLabel(TODAY)}</span>`;
}
function renderThread() { const th = $('#thread', chat); th.innerHTML = ''; S.msgs.forEach((m, i) => th.appendChild(renderMsg(m, S.msgs[i - 1]))); renderProg(); requestAnimationFrame(() => { th.scrollTop = th.scrollHeight; }); }
function push(m) { const prev = S.msgs[S.msgs.length - 1]; S.msgs.push(m); save(); if (!chat) return null; const th = $('#thread', chat); const el = renderMsg(m, prev); th.appendChild(el); renderProg(); requestAnimationFrame(() => scrollTo_(el, 'end')); return el; }
function scrollTo_(el, block) { const th = el && el.closest('.thread'); if (!th) return; const top = el.offsetTop - th.offsetTop; const y = block === 'start' ? top - 8 : top + el.offsetHeight - th.clientHeight + 24; th.scrollTo({ top: Math.max(0, y), behavior: RM ? 'auto' : 'smooth' }); }
function addK(html, opts = {}) { return push({ type: 'k', html, ...opts }); }
function renderMsg(m, prev) {
  const gapTop = prev && prev.type === 'u' && m.type !== 'u' && m.type !== 'tags' ? '<div class="gap-u"></div>' : prev && prev.type !== 'u' && prev.type !== 'tags' && m.type === 'u' ? '<div class="tgap"></div>' : prev && m.type !== 'u' && m.type !== 'tags' && prev.type !== 'u' && prev.type !== 'tags' ? '<div class="tgap"></div>' : '';
  let el;
  if (m.type === 'k') el = h(`<div class="kturn">${gapTop}<div class="md">${m.html}</div></div>`);
  else if (m.type === 'u') {
    if (m.skip) el = h(`<div>${gapTop}<div class="u skip">${esc(m.text)}</div></div>`);
    else {
      el = h(`<div>${gapTop}<div class="u">${m.img ? `<img class="uimg" src="${m.img}" alt="Your drawing on the chart">` : ''}${m.voice ? `<div class="voice"><button aria-label="Play voice answer">${ic('play', 12)}</button><span class="wave">${Array.from({ length: 18 }, (_, i) => `<i style="height:${4 + Math.abs(Math.sin(i * 1.7 + m.voice)) * 14}px"></i>`).join('')}</span><small>0:${String(m.voice).padStart(2, '0')}</small></div>` : ''}${m.text ? `<span>${esc(m.text)}</span>` : ''}</div></div>`);
      const pb = $('.voice button', el); if (pb) pb.onclick = () => { const u = audio[m.key]; if (u) new Audio(u).play(); else toast('Sample voice note: no audio recorded in this demo'); };
    }
  } else if (m.type === 'tags') {
    const st = story(m.id); const tags = (st && st.edge && st.edge.tags) || [];
    el = h(`<div class="heard">${tags.length ? `Tagged: <b>${tags.map(esc).join(' · ')}</b>` : 'No tags yet'}<button>Edit</button></div>`);
    $('button', el).onclick = () => editStory(m.id, 'tags');
  } else if (m.type === 'pick') el = h(`<div class="kturn">${gapTop}${m.html ? `<div class="md">${m.html}</div>` : ''}<div class="picks">${pickCards(m.rest)}</div></div>`);
  else if (m.type === 'other') { const rows = OTHER[m.script]; const net = rows.reduce((s, r) => s + r.pnl, 0); el = h(`<div class="kturn">${gapTop}<div class="md"><p><strong>Your ${rows.length} ${SCRIPTS[m.script].name} trade${rows.length > 1 ? 's' : ''}</strong>, net <span class="${net >= 0 ? 'pos' : 'neg'}">${inr(net)}</span>.</p></div><div class="olist">${rows.map((r) => `<div class="orow"><span>${r.time}<small>${esc(r.name)}</small></span><b class="${r.pnl >= 0 ? 'pos' : 'neg'}">${inr(r.pnl)}</b></div>`).join('')}</div><div class="md"><p class="muted">Only Nifty plays in this prototype. In the app, each of these opens its own story.</p></div></div>`); }
  else if (m.type === 'story') el = h(`<div class="kturn">${gapTop}<div class="md"><p>${m.html || ''}</p></div>${storyCardHTML(m.id)}</div>`);
  else el = h('<div></div>');
  $$('[data-script]', el).forEach((b) => b.onclick = () => pickScript(b.dataset.script));
  $$('[data-sopen]', el).forEach((b) => b.onclick = () => openStory(b.dataset.sopen, 'chat'));
  $$('[data-ssave]', el).forEach((b) => b.onclick = () => toggleSave(b.dataset.ssave, b));
  $$('[data-sshare]', el).forEach((b) => b.onclick = () => openShare(b.dataset.sshare, 'chat'));
  return el;
}
function setQR(items) { const q = chat && $('#qr', chat); if (!q) return; q.innerHTML = ''; items.forEach(([t, f, pri]) => { const b = h(`<button class="chip ${pri ? 'pri' : ''}">${esc(t)}</button>`); b.onclick = () => { q.innerHTML = ''; placeDown(); f(); }; q.appendChild(b); }); placeDown(); }
// Kyro working: status line with a spinner, divider, shimmer bars
async function working(label, ms = 1100) {
  if (!chat) return; const th = $('#thread', chat);
  const prev = S.msgs[S.msgs.length - 1];
  const el = h(`<div class="kturn">${prev && (prev.type === 'u' || prev.type === 'tags') ? '<div class="gap-u"></div>' : '<div class="tgap"></div>'}<div class="kst"><span class="spin dot"></span><span>${label[0]}</span></div><div class="kdiv"></div><div class="shim"><i></i><i></i><i></i></div></div>`);
  th.appendChild(el); chat.classList.add('gen'); setRC(); scrollTo_(el, 'end');
  await wait(ms * 0.5);
  if (label[1] && chat) { const k = $('.kst', el); if (k) k.innerHTML = `<span class="spin ring"></span><span>${label[1]}</span>`; }
  await wait(ms * 0.5);
  el.remove(); if (chat) { chat.classList.remove('gen'); setRC(); }
}

// C1 Script picker and C6 Script done: one card per script
function scriptStats(sc) {
  if (sc === 'NIFTY') { const n = TODAY_IDS.length, won = TODAY_IDS.filter((id) => TR[id].won).length, net = TODAY_IDS.reduce((s, id) => s + TR[id].pnl, 0), toldN = TODAY_IDS.filter(told).length; return { n, won, net, toldN }; }
  const rows = OTHER[sc]; return { n: rows.length, won: rows.filter((r) => r.pnl > 0).length, net: rows.reduce((s, r) => s + r.pnl, 0), toldN: 0 };
}
function pickCards(rest) {
  return Object.keys(SCRIPTS).filter((sc) => !rest || sc !== 'NIFTY').map((sc) => {
    const s = scriptStats(sc);
    return `<button class="pick" data-script="${sc}"><span class="pn">${SCRIPTS[sc].name}<small>${s.n} trade${s.n > 1 ? 's' : ''} · ${s.won} won${s.toldN ? ` · ${s.toldN} told` : ''}</small></span><b class="${s.net >= 0 ? 'pos' : 'neg'}">${inr(s.net)}</b>${ic('chevR', 16, 2)}</button>`;
  }).join('');
}
async function picker() {
  F().step = 'picker'; save(); await working(['Finding your trades...', 'Grouping them by script...']);
  push({ type: 'pick', html: `<p><strong>You traded 3 scripts on ${dayLabel(TODAY)}.</strong> Pick one and we'll go through its trades one at a time.</p><p class="muted">For each trade I'll show your charts as they were when you entered and ask what your edge was. Then we replay it together.</p>` });
  log('script_picker_shown'); setQR([['Open Library', () => openLibrary('chat')]]); updatePrompt();
}
async function pickScript(sc) {
  if (marketOpen()) { toast('Trade stories open after 3:30 pm'); return; }
  if (['edge', 'replay', 'fill', 'takeaway'].includes(F().step)) { toast('Finish or skip this trade first'); return; }
  $('#qr', chat).innerHTML = ''; push({ type: 'u', text: SCRIPTS[sc].name }); log('script_picked', { script: sc });
  if (sc !== 'NIFTY') { await working(['Loading your trades...'], 700); push({ type: 'other', script: sc }); setQR([['Back to Nifty', () => pickScript('NIFTY'), true], ['Open Library', () => openLibrary('chat')]]); return; }
  F().script = 'NIFTY'; save();
  const next = TODAY_IDS.find((id) => !told(id));
  if (!next) { scriptDone(); return; }
  await startTrade(next);
}
// C2 Edge question: the trade at its first entry, everything after hidden
async function startTrade(id, fromOrders) {
  const f = F(), T = TR[id]; f.cur = id; f.step = 'edge'; f.fi = 0; f.clock = T.entry; f.script = 'NIFTY'; save();
  const st = ensureStory(id); st.done = false; save();
  await working(['Loading your charts...', `Rebuilding them at ${tm(T.entry)}...`]);
  mountStage(id);
  const i = TODAY_IDS.indexOf(id) + 1;
  addK(`<p><strong>Trade ${i} of ${TODAY_IDS.length}: ${T.optName}.</strong> Above are your charts exactly as they were when you bought, at <strong>${tm(T.entry, T.sec)}</strong>. The rest of the trade is hidden.</p><p class="q">What was your edge here?</p>${i === 1 && !fromOrders ? '<p class="muted">Type it, say it, or circle what you saw on the chart.</p>' : ''}`);
  log('edge_question_shown', { trade: id }); renderProg();
  setQR(edgeQR()); updatePrompt();
}
const edgeQR = () => [['No edge, skip', () => skipEdge()], ['Skip this trade', () => skipTrade()]];
async function answer({ text, voice, img, strokes, key }) {
  const f = F(), step = f.step;
  if (!['edge', 'fill', 'takeaway'].includes(step)) { freeChat(text || ''); return; }
  const id = f.cur, st = ensureStory(id); $('#qr', chat).innerHTML = '';
  push({ type: 'u', text: text || '', voice: voice || 0, img: img || '', key });
  if (step === 'edge') {
    st.edge = { text: text || '', voice: voice || 0, strokes: strokes || [], img: img || '', tags: tagsOf(text) };
    if (strokes && strokes.length && !st.edge.tags.length) st.edge.tags = ['drawn on the chart'];
    delete S.drafts[id]; save();
    log('edge_answered', { trade: id, modes: [text && 'text', voice && 'voice', img && 'draw'].filter(Boolean), tags: st.edge.tags });
    push({ type: 'tags', id });
    if (strokes && strokes.length) mountStage(id);
    await replayFrom();
  } else if (step === 'fill') {
    st.notes[f.fi] = { text: text || '', voice: voice || 0 }; save(); log('fill_reason_given', { trade: id, fill: f.fi });
    await nextFill();
  } else {
    st.takeaway = text || ''; save(); log('takeaway_given', { trade: id }); await ready();
  }
}
async function skipEdge() { const id = F().cur, st = ensureStory(id); st.edge = { skipped: true, tags: [] }; save(); push({ type: 'u', skip: true, text: 'No edge' }); log('edge_skipped', { trade: id }); await replayFrom(); }
async function skipTrade() {
  const id = F().cur; const st = ensureStory(id); st.skipped = true; st.done = false; save();
  push({ type: 'u', skip: true, text: 'Skipped this trade' }); log('trade_skipped', { trade: id }); unmountStage();
  F().step = 'none'; F().cur = null; save();
  const next = TODAY_IDS.find((x) => !told(x) && x !== id && !(story(x) && story(x).skipped));
  if (next) await startTrade(next); else scriptDone();
}
// the replay: from the entry, pause at each add and exit
async function replayFrom() {
  const f = F(); f.step = 'replay'; f.fi = 0; save(); updatePrompt();
  const d = chat && $('#pin [data-draw]', chat); if (d) d.remove();
  addK(`<p>Here's how it played out.</p>`);
  await nextFill(true);
}
const FILL_Q = {
  add: ['What made you add?', 'Why add here?', 'What did you see that made you add?'],
  book: ['Why book here?', 'What made you take some off?'],
  exit: ['What told you to get out?', 'Why exit here?', 'What made you close it?'],
};
async function nextFill(first) {
  const f = F(), T = TR[f.cur], id = f.cur; if (!first) $('#qr', chat).innerHTML = '';
  const i = first ? 1 : f.fi + 1;
  if (i >= T.fills.length) { await takeaway(); return; }
  f.step = 'replay'; f.fi = i; save(); updatePrompt();
  const fl = T.fills[i], fr = stageFrame(), ms = clamp((fl.t - f.clock) * 95, 700, 2800);
  setStageNote(`Replaying · ${tm(f.clock)}`);
  if (fr && !fr._ready) await new Promise((res) => { let n = 0; const tick = () => (fr._ready || n++ > 80 ? res() : setTimeout(tick, 100)); tick(); });
  if (fr) { const p = waitFor(fr.dataset.cid, 'played', null, ms + 2500); chartCall(fr, { type: 'play', to: fl.t, ms }); await p; } else await wait(ms);
  if (!chat || F().cur !== id) return;
  f.clock = fl.t; save(); haptic();
  const kind = fl.side === 'B' ? 'add' : fl.after === 0 ? 'exit' : 'book';
  const what = kind === 'add' ? `You added ${fl.lbl.replace('Added ', '')} here` : kind === 'book' ? `You booked ${fl.lbl.replace('Booked ', '')} here` : 'You exited here';
  setStageNote(`${tm(fl.t)} · ${fl.lbl}`);
  f.step = 'fill'; save(); updatePrompt();
  const qs = FILL_Q[kind]; addK(`<p class="q">${what}, at ${tm(fl.t)}. ${qs[(i - 1) % qs.length]}</p>`);
  say(`${fl.lbl} at ${tm(fl.t)}`); log('fill_paused', { trade: id, fill: i, label: fl.lbl });
  setQR([['Continue', () => nextFill()]]);
}
async function takeaway() {
  const f = F(); f.step = 'takeaway'; save(); updatePrompt();
  setStageNote(`Exited at ${tm(TR[f.cur].exit)}`);
  await working(['Putting your story together...'], 700);
  addK(`<p class="q">Anything you want to remember from this one?</p><p class="muted">It goes on your story. Skip if nothing comes to mind.</p>`);
  setQR([['Skip', () => skipTakeaway()]]);
}
async function skipTakeaway() { const id = F().cur; const st = ensureStory(id); st.takeaway = ''; save(); log('takeaway_skipped', { trade: id }); await ready(); }
// C5 Story ready
async function ready() {
  const f = F(), id = f.cur, st = ensureStory(id); st.done = true; st.skipped = false; st.toldAt = C().label; save();
  const fr = stageFrame(); if (fr) { chartCall(fr, { type: 'clock', end: Math.min(374, TR[id].exit + 6) }); await wait(250); const img = await chartSnap(fr, 'idx-plot', 'image/jpeg', .8); if (img) { S.snaps[id] = img; save(); } }
  unmountStage(); f.step = 'ready'; save(); updatePrompt();
  push({ type: 'story', id, html: '<strong>Your story is ready.</strong> Open it to see your P&amp;L at any minute, save it to your Library, or share it.' });
  log('story_ready', { trade: id }); readyQR(id);
}
function readyQR(id) {
  const items = [], f = F();
  if (f.from === 'orders') items.push(['Done', () => { f.step = 'none'; f.cur = null; save(); back(); }, true]);
  else { const next = TODAY_IDS.find((x) => !told(x) && !(story(x) && story(x).skipped)); if (next) items.push(['Next trade', () => { f.step = 'none'; save(); startTrade(next); }, true]); else items.push(['Finish Nifty', () => scriptDone(), true]); items.push(['Back to scripts', () => { f.step = 'picker'; f.cur = null; save(); push({ type: 'pick', html: '<p>Which script next?</p>' }); setQR([['Open Library', () => openLibrary('chat')]]); renderProg(); }]); }
  setQR(items);
}
function storyCardHTML(id) {
  const T = TR[id], st = story(id) || {}, img = S.snaps[id];
  return `<div class="scard"><button class="simg" data-sopen="${id}" aria-label="Open the story">${img ? `<img src="${img}" alt="${esc(titleOf(id))}: your charts with each fill marked">` : '<canvas></canvas>'}</button>
    <div class="sbody"><b>${esc(titleOf(id))}</b><small>${T.optName} · ${tm(T.entry)} to ${tm(T.exit)} · ${T.fills.length} fills</small><span class="res ${T.won ? 'pos' : 'neg'}">${inr(T.pnl)} after charges</span></div>
    <div class="sacts"><button data-sopen="${id}">Open story</button><button data-ssave="${id}" aria-pressed="${!!st.saved}">${st.saved ? ic('check', 14, 2.2) + 'Saved' : 'Save to Library'}</button><button class="pri" data-sshare="${id}">${ic('share', 14, 2)}Share</button></div></div>`;
}
function toggleSave(id, btn) {
  if (marketOpen()) { toast('Saving opens after 3:30 pm'); return; }
  const st = ensureStory(id); st.saved = !st.saved; if (st.saved) st.deleted = false; save();
  toast(st.saved ? 'Saved to Library' : 'Removed from Library'); log(st.saved ? 'story_saved' : 'story_unsaved', { trade: id });
  if (btn) { btn.setAttribute('aria-pressed', st.saved); btn.innerHTML = st.saved ? ic('check', 14, 2.2) + 'Saved' : 'Save to Library'; }
  refreshStoryViews(id);
}
function refreshStoryViews(id) { if (chat) $$(`[data-ssave="${id}"]`, chat).forEach((b) => { const st = story(id); b.setAttribute('aria-pressed', !!st.saved); b.innerHTML = st.saved ? ic('check', 14, 2.2) + 'Saved' : 'Save to Library'; }); }
function scriptDone() {
  const f = F(); f.step = 'scriptdone'; f.cur = null; save(); unmountStage(); renderProg();
  const toldN = TODAY_IDS.filter(told).length, saved = TODAY_IDS.filter((id) => story(id) && story(id).saved).length;
  push({ type: 'pick', rest: true, html: `<p><strong>That's your Nifty trades: ${toldN} of ${TODAY_IDS.length} told${saved ? `, ${saved} saved to your Library` : ''}.</strong></p><p>Want to go through another script?</p>` });
  setQR([['Open Library', () => openLibrary('chat')], ['Done', () => back()]]);
}
// C7 Nothing to tell
function nothingToTell() {
  const th = $('#thread', chat); th.innerHTML = '';
  th.appendChild(renderMsg({ type: 'k', html: `<p><strong>Trade stories open after 3:30 pm.</strong> It's market hours, so today's trades stay out of sight until the close.</p><p>Your Library is open any time to look at, but not to change.</p>` }));
  $('#cfoot', chat).innerHTML = '<div class="readonly-bar">Telling and sharing open at 3:30 pm</div>';
  setQR([['Open Library', () => openLibrary('chat'), true]]); log('nothing_to_tell', { reason: 'market_hours' });
}
async function freeChat(text) {
  const sc = /bank ?nifty/i.test(text) ? 'BANKNIFTY' : /reliance/i.test(text) ? 'RELIANCE' : /nifty/i.test(text) ? 'NIFTY' : null;
  if (sc && ['picker', 'scriptdone', 'ready', 'none'].includes(F().step)) { pickScript(sc); return; }
  push({ type: 'u', text }); await working(['Reading...'], 700);
  if (/should|what to do|suggest|advice|next time|kya karu/i.test(text)) addK("<p>I can help you tell what happened in your trades, but I can't suggest what to do next.</p>");
  else addK('<p>Pick a script above to tell its trades, or open your Library.</p>');
  setQR([['Open Library', () => openLibrary('chat')]]);
}
// the pinned stage: the active trade's charts above the chat
function stageFrame() { return chat && $('#pin iframe', chat); }
function mountStage(id) {
  const el = chat && $('#pin', chat); if (!el) return; const T = TR[id], f = F(), st = story(id) || {};
  const strokes = (st.edge && st.edge.strokes) || S.drafts[id] || [];
  const H = $('#app').clientHeight, sh = clamp(Math.round(H * .5), 300, 460);   // as tall as the chat allows: payoff's own cards are 423
  el.style.setProperty('--sh', sh + 'px');
  el.innerHTML = `<div class="stg">${chartFrame(T, { mode: 'stage', end: f.clock != null ? f.clock : T.entry, strokes })}</div><div class="sfoot"><span id="snote"></span><span class="sfa">${f.step === 'edge' ? `<button data-draw>${ic('pencil', 14, 1.9)}Draw</button>` : ''}<button class="ic" data-expand aria-label="Open full screen">${ic('expand', 16)}</button></span></div>`;
  el.classList.add('on');
  const fr = $('iframe', el); CHART_ON[fr.dataset.cid] = (m) => { if (m.type === 'ready') fr._ready = true; };
  stickBottom();
  setStageNote(f.step === 'edge' ? `Your charts at ${tm(T.entry, T.sec)} · rest hidden${S.drafts[id] && S.drafts[id].length ? ' · <span class="tag">Draft drawing</span>' : ''}` : f.step === 'takeaway' ? `Exited at ${tm(T.exit)}` : `${tm(f.clock)}`);
  const d = $('[data-draw]', el); if (d) d.onclick = () => openFull(id, true);
  $('[data-expand]', el).onclick = () => openFull(id, false);
}
// keep the latest message in view while the pinned charts open or close
function stickBottom() { const th = chat && $('#thread', chat); if (!th) return; const go = () => th.scrollTo({ top: th.scrollHeight, behavior: 'auto' }); [60, 200, 360].forEach((t) => setTimeout(go, RM ? 0 : t)); }
function setStageNote(html) { const n = chat && $('#snote', chat); if (n) n.innerHTML = html; }
function unmountStage() { const el = chat && $('#pin', chat); if (!el) return; el.classList.remove('on'); stickBottom(); setTimeout(() => { if (!el.classList.contains('on')) el.innerHTML = ''; }, RM ? 0 : 320); }
function tradeList() {
  const f = F();
  sheet(`<h3>Nifty trades on ${dayLabel(TODAY)}</h3><div class="tlist">${TODAY_IDS.map((id, i) => { const T = TR[id], st = story(id); const status = told(id) ? 'Told' : st && st.skipped ? 'Skipped' : id === f.cur ? 'Telling now' : 'Not told'; return `<button data-t="${id}" ${id === f.cur ? 'aria-current="true"' : ''}><span class="tn">${i + 1}</span><span class="tx">${tm(T.entry)} · ${T.optName}<small>${T.fills.length} fills · ${status}</small></span><b class="${T.won ? 'pos' : 'neg'}">${inr(T.pnl)}</b></button>`; }).join('')}</div>`);
  $$('.tlist button', $('#sheet')).forEach((b) => b.onclick = () => { $('#sheet')._close(); const id = b.dataset.t; if (id === f.cur) return; if (told(id)) { openStory(id, 'list'); return; } if (f.cur && ['edge', 'replay', 'fill', 'takeaway'].includes(f.step)) { const st = ensureStory(f.cur); st.skipped = true; save(); push({ type: 'u', skip: true, text: `Jumped to trade ${TODAY_IDS.indexOf(id) + 1}` }); } unmountStage(); startTrade(id); });
}

/* ---------- 9. full-screen chart (S2): the payoff chart, interactive, with the pencil ---------- */
function openFull(id, pencil) {
  const T = TR[id], f = F(); const asking = !!chat && f.cur === id && f.step === 'edge';
  const init = asking ? (S.drafts[id] || []) : ((story(id) || {}).edge || {}).strokes || [];
  let pen = !!(pencil && asking), col = '#e42a99', n = init.length, fsVoice = 0, fsKey = null;
  const hint = () => pen ? 'One finger draws · pencil off to move the chart' : 'Drag to scroll back · pinch to zoom · hold for the crosshair';
  const el = h(`<section class="fs" aria-label="Full-screen chart"><div class="navh"><button id="fsx" aria-label="Close">${ic('x', 20, 2)}</button><b>${T.optName} · ${tm(T.entry)}</b>${asking ? '<div class="act"><button id="fsu">Undo</button><button id="fsc">Clear</button></div>' : ''}</div>
    <div class="fsc">${chartFrame(T, { mode: 'full', end: f.cur === id && f.clock != null ? f.clock : T.entry, strokes: init })}<div class="fsnote" id="fsnote">${hint()}</div>
    ${asking ? `<div class="tools" role="toolbar" aria-label="Drawing tools"><button id="tpen" aria-pressed="${pen}" aria-label="Pencil">${ic('pencil', 18, 1.9)}</button>${['#e42a99', '#f3b13c', '#ffffff'].map((c) => `<button class="swb" data-c="${c}" aria-pressed="${c === col}" aria-label="Colour"><i class="sw" style="background:${c}"></i></button>`).join('')}</div>` : ''}</div>
    ${asking ? `<div class="cmp"><div class="cbox"><button class="plus" aria-label="Attach">${ic('plus', 25, 1.45)}</button><textarea id="fsta" rows="1" placeholder="Add a few words (optional)" aria-label="Add a few words"></textarea><button class="rc" id="fsmic" aria-label="Record voice">${ic('mic', 19)}</button><button class="rc fill" id="fssend" aria-label="Send" style="margin-left:0">${ic('up', 17, 2.1)}</button></div></div>` : '<div style="height:12px"></div>'}</section>`);
  show(el, 'modal');
  const fr = $('iframe', el), cid = fr.dataset.cid, note = $('#fsnote', el);
  const sync = () => { const u = $('#fsu', el), c = $('#fsc', el); if (u) u.disabled = !n; if (c) c.disabled = !n; const sb = $('#fssend', el); if (sb) sb.disabled = !n && !$('#fsta', el).value.trim() && !fsVoice; };
  const setPen = () => { chartCall(fr, { type: 'pen', on: pen, col }); note.textContent = hint(); };
  CHART_ON[cid] = (m) => { if (m.type === 'ready') setPen(); else if (m.type === 'changed') { n = m.n; sync(); } else if (m.type === 'limit') note.textContent = 'Up to 20 strokes. Undo to draw more.'; };
  sync();
  el._onclose = () => { delete CHART_ON[cid]; };
  $('#fsx', el).onclick = async () => { if (asking) { const r = await chartStrokes(fr, false); S.drafts[id] = r.strokes; save(); } back(); if (asking) setTimeout(() => mountStage(id), 330); };
  if (!asking) return;
  const tpen = $('#tpen', el);
  tpen.onclick = () => { pen = !pen; tpen.setAttribute('aria-pressed', pen); setPen(); };
  $$('.swb', el).forEach((b) => b.onclick = () => { col = b.dataset.c; pen = true; tpen.setAttribute('aria-pressed', 'true'); $$('.swb', el).forEach((x) => x.setAttribute('aria-pressed', x === b)); setPen(); });
  $('#fsu', el).onclick = () => chartCall(fr, { type: 'undo' });
  $('#fsc', el).onclick = () => chartCall(fr, { type: 'clear' });
  $('#fsta', el).addEventListener('input', sync);
  $('#fsmic', el).onclick = () => voiceFlow(false, (secs, key) => { fsVoice = secs; fsKey = key; const v = VOICE[id] && VOICE[id].edge; const ta = $('#fsta', el); ta.value = (ta.value ? ta.value + ' ' : '') + (v || ''); sync(); toast('Voice added'); });
  $('#fssend', el).onclick = async () => {
    const text = $('#fsta', el).value.trim(); if (!n && !text && !fsVoice) return;
    const r = await chartStrokes(fr, true); log('drawing_sent', { strokes: r.strokes.length, with_text: !!text });
    back(); answer({ text, voice: fsVoice, img: r.img, strokes: r.strokes, key: fsKey });
  };
}

/* ---------- 10. sheets ---------- */
function sheet(html, onclose) {
  const s = $('#sheet'), d = $('#dim'); s.innerHTML = '<div class="grab"></div>' + html; s.classList.add('on'); d.classList.add('on');
  const close = () => { s.classList.remove('on'); d.classList.remove('on'); onclose && onclose(); };
  d.onclick = close; s._close = close; let y0 = null;
  s.onpointerdown = (e) => { if (e.target.closest('button,textarea,input')) return; y0 = e.clientY; };
  s.onpointerup = (e) => { if (y0 !== null && e.clientY - y0 > 60) close(); y0 = null; };
  const f = $('button, textarea, input', s); f && setTimeout(() => f.focus({ preventScroll: true }), 50);
  return { el: s, close };
}
let recorder = null;
function voiceFlow(hold, done) {
  if (!navigator.onLine) { toast('Voice needs a connection'); return; }
  if (!S.micAsked && !S.simMic) {
    const sh = sheet(`<h3>Tell it with your voice</h3><p>Say your edge or your reasons in any language. Kyro writes it down for you. Recordings are deleted once written down.</p><button class="btn pri" id="allow">Allow</button><button class="btn ter" id="notnow">Not now</button>`);
    log('mic_primer_shown');
    $('#allow').onclick = async () => { S.micAsked = true; save(); sh.close(); try { const st = await navigator.mediaDevices.getUserMedia({ audio: true }); st.getTracks().forEach((t) => t.stop()); S.micDenied = false; log('mic_permission', { granted: true }); } catch (e) { S.simMic = true; log('mic_permission', { granted: false, simulated: true }); toast('No mic here: simulating the recording'); } save(); updatePrompt(); setTimeout(() => recordSheet(hold, done), 320); };
    $('#notnow').onclick = () => { S.micAsked = true; S.micDenied = true; save(); sh.close(); updatePrompt(); };
    return;
  }
  if (S.micDenied && !S.simMic) { sheet(`<h3>Mic is off for Sahi</h3><p>Turn on the microphone for Sahi in your phone's settings, or type or draw instead.</p><button class="btn pri" id="sim">Use a simulated recording</button><button class="btn ter" id="ok">OK</button>`); $('#ok').onclick = () => $('#sheet')._close(); $('#sim').onclick = () => { S.simMic = true; S.micDenied = false; save(); $('#sheet')._close(); updatePrompt(); setTimeout(() => recordSheet(hold, done), 320); }; return; }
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
    const s = (performance.now() - t0) / 1000; const rt = $('#rt'); if (rt) rt.textContent = `0:${String(Math.floor(s)).padStart(2, '0')} / 1:00`;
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
function sampleAnswer() {
  const f = F(), v = VOICE[f.cur] || {};
  if (f.step === 'edge') return v.edge || 'It broke the level I was watching';
  if (f.step === 'fill') return (v.notes && v.notes[f.fi]) || 'Plan ke hisaab se';
  if (f.step === 'takeaway') return v.takeaway || 'Stick to the plan.';
  return '';
}
async function transcribe(secs, key) {
  if (!chat) return; const th = $('#thread', chat);
  const tmp = h(`<div><div class="tgap"></div><div class="u"><div class="voice"><button aria-label="Play">${ic('play', 12)}</button><small>0:${String(secs).padStart(2, '0')} · Transcribing…</small></div></div></div>`); th.appendChild(tmp); scrollTo_(tmp, 'end');
  await wait(1200); tmp.remove();
  answer({ text: sampleAnswer() || 'Aaj ka din theek tha', voice: secs, key });
}
// B4 Edit story text: the edge, its tags, the reason at each fill, the takeaway
function editStory(id, focus) {
  const T = TR[id]; const st = JSON.parse(JSON.stringify(story(id) || ensureStory(id))); st.edge = st.edge && !st.edge.skipped ? st.edge : { text: '', tags: [] };
  let tags = (st.edge.tags || []).slice();
  const draw = () => {
    sheet(`<h3>Edit your story</h3><div class="flabel">Your edge</div><textarea class="field" id="ed" maxlength="400" placeholder="What did you see?">${esc(st.edge.text || '')}</textarea>
      <div class="flabel">Tags</div><div class="pills" id="pl">${tags.map((r, i) => `<span class="pill">${esc(r)}<button data-i="${i}" aria-label="Remove ${esc(r)}">✕</button></span>`).join('')}</div>
      ${tags.length < 5 ? '<input class="field" id="add" maxlength="30" placeholder="Add a tag">' : ''}
      ${T.fills.slice(1).map((fl, j) => `<div class="flabel">${tm(fl.t)} · ${fl.lbl}</div><input class="field" data-note="${j + 1}" maxlength="160" placeholder="Why? (optional)" value="${esc((st.notes[j + 1] || {}).text || '')}">`).join('')}
      <div class="flabel">What you want to remember</div><textarea class="field" id="tk" maxlength="200" placeholder="Optional">${esc(st.takeaway || '')}</textarea>
      <div class="btnrow"><button class="btn" id="cn">Cancel</button><button class="btn pri" id="sv">Save</button></div>`);
    $$('#pl button').forEach((b) => b.onclick = () => { st.edge.text = $('#ed').value; tags.splice(+b.dataset.i, 1); draw(); });
    $('#cn').onclick = () => $('#sheet')._close();
    if (focus === 'tags' && $('#add')) setTimeout(() => $('#add').focus(), 80);
    $('#sv').onclick = () => {
      const add = $('#add') && $('#add').value.trim(); if (add) tags.push(add.toLowerCase());
      const real = ensureStory(id), text = $('#ed').value.trim();
      real.edge = text || (real.edge && real.edge.strokes && real.edge.strokes.length) ? { ...(real.edge && !real.edge.skipped ? real.edge : {}), text, tags } : { skipped: true, tags: [] };
      $$('[data-note]').forEach((x) => { const k = +x.dataset.note; real.notes[k] = { ...(real.notes[k] || {}), text: x.value.trim() }; });
      real.takeaway = $('#tk').value.trim(); real.sample = false; save();
      $('#sheet')._close(); toast('Story updated'); log('story_edited', { trade: id });
      if (chat) renderThread(); const sv = $('.sv-scr'); if (sv && sv._render) sv._render();
    };
  };
  draw();
}
function alertBox(title, body, okLabel, onOk) {
  const d = $('#alertdim'); $('#alert').innerHTML = `<h4>${title}</h4><p>${body}</p><div class="ab"><button id="acn">Cancel</button><button id="aok" style="color:var(--dn);font-weight:500">${okLabel}</button></div>`; d.classList.add('on');
  $('#acn').onclick = () => d.classList.remove('on'); $('#aok').onclick = () => { d.classList.remove('on'); onOk(); }; $('#acn').focus();
}

/* ---------- 11. story (S3): the finished story, with the P&L scrub ---------- */
function openStory(id, source) {
  const T = TR[id]; log('story_viewed', { trade: id, source });
  const el = h(`<section class="sv-scr" aria-label="Story">${navH('Story', `<button class="ib" id="more" aria-label="Story actions">${ic('dots', 22)}</button>`)}<div class="body sv" id="svb"></div><div class="svbar" id="svbar"></div></section>`);
  const series = pnlSeries(T); let cursor = T.exit, frame = null;
  const peak = series.reduce((a, b) => b.total > a.total ? b : a), low = series.reduce((a, b) => b.total < a.total ? b : a);
  const b0 = $('#svb', el);
  b0.innerHTML = `<div id="svh"></div><div class="svchart" id="svc"></div>
    <div class="pnl" id="pnl"><div class="pr"><span class="pv" id="pv"></span><span class="pt" id="pt"></span></div><div class="ps" id="ps"></div><canvas id="pcv" aria-label="Your P&amp;L through the trade. Drag to see it at any minute." role="slider" tabindex="0"></canvas><div class="pk"><span>Peak <b class="pos">${inr(peak.total)}</b> at ${tm(peak.m)}</span><span>Low <b class="${low.total < 0 ? 'neg' : ''}">${inr(low.total)}</b> at ${tm(low.m)}</span></div><p class="hint">Drag the line, or hold the chart, to see your P&amp;L at any minute.</p></div>
    <h2 class="svh">Your story</h2><ol class="tl" id="svt"></ol>`;
  const st0 = story(id) || {}, e0 = st0.edge && !st0.edge.skipped ? st0.edge : null;
  frame = h(chartFrame(T, { mode: 'story', end: 374, strokes: (e0 && e0.strokes) || [], fit: fitFor(T, (e0 && e0.strokes) || [], ['n', 'o']) }));
  $('#svc', b0).appendChild(frame);
  CHART_ON[frame.dataset.cid] = (m) => { if (m.type === 'cross') { if (m.t != null && m.t >= T.entry && m.t <= T.exit) setCursor(m.t, false); } else if (m.type === 'ready') chartCall(frame, { type: 'cursor', t: cursor }); };
  const render = () => {
    const st = story(id) || {};
    const edge = st.edge && !st.edge.skipped ? st.edge : null;
    $('#svh', el).innerHTML = `<div class="svhead"><h1>${esc(titleOf(id))}</h1><div class="meta">${T.optName} · ${dayLabel(T.day)} · ${tm(T.entry)} to ${tm(T.exit)}</div>
        <div class="chips2">${st.shared && !st.shared.stopped ? `<span class="badge2 sh">${ic('link', 12, 2)}Shared</span>` : ''}${st.saved ? `<span class="badge2">${ic('check', 12, 2.2)}In Library</span>` : ''}<span class="badge2 ${T.won ? 'w' : 'l'}">${T.won ? 'Won' : 'Lost'} · ${inr(T.pnl)}</span></div></div>`;
    $('#svt', el).innerHTML = `<li class="tle" data-m="${T.entry}"><span class="tt">${tm(T.entry, T.sec)}</span><div><b>Entry · your edge</b>${edge ? `<p>${esc(edge.text || 'Drawn on the chart')}</p>${edge.tags && edge.tags.length ? `<div class="tg2">${edge.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : ''}` : '<p class="mut">No edge given</p>'}<span class="fl">B ${T.fills[0].p.toFixed(2)}</span></div></li>
        ${T.fills.slice(1).map((fl, j) => { const n = (st.notes || {})[j + 1]; return `<li data-m="${fl.t}"><span class="tt">${tm(fl.t)}</span><div><b>${fl.lbl}</b>${n && n.text ? `<p>${esc(n.text)}</p>` : '<p class="mut">No reason added</p>'}<span class="fl">${fl.side === 'B' ? 'B' : 'S'} ${fl.p.toFixed(2)}</span></div></li>`; }).join('')}
        ${st.takeaway ? `<li class="tlk"><span class="tt"></span><div><b>What you want to remember</b><p>${esc(st.takeaway)}</p></div></li>` : ''}`;
    $$('.tl li[data-m]', el).forEach((li) => li.onclick = () => setCursor(+li.dataset.m, true));
    drawStrip(); setCursor(cursor, false);
    const bar = $('#svbar', el), ro = marketOpen();
    bar.innerHTML = ro ? '<div class="rob">Saving, sharing and editing open after 3:30 pm</div>' : `<button class="btn" id="svsave" aria-pressed="${!!st.saved}">${st.saved ? ic('check', 15, 2.2) + 'Saved' : 'Save to Library'}</button><button class="btn pri" id="svshare">${ic('share', 15, 2)}Share</button>`;
    if (!ro) { $('#svsave', bar).onclick = () => { toggleSave(id); render(); }; $('#svshare', bar).onclick = () => openShare(id, 'story'); }
  };
  const setCursor = (m, toChart) => {
    cursor = clamp(m, T.entry, T.exit); const r = series[cursor - T.entry]; if (!r) return;
    const pv = $('#pv', el), pt = $('#pt', el), ps = $('#ps', el); if (!pv) return;
    pv.innerHTML = `<b class="${r.total >= 0 ? 'pos' : 'neg'}">${inr(r.total)}</b>`; pt.textContent = `at ${tm(r.m)}`;
    ps.innerHTML = `Open <b>${inr(r.open)}</b> · Booked <b>${inr(r.booked)}</b> · <span class="nw">${r.held} lot${r.held === 1 ? '' : 's'} held</span> · <span class="nw">charges ${inr(-r.charges, false)}</span>`;
    drawStrip(); chartCall(frame, { type: 'cursor', t: cursor });
    $$('.tl li[data-m]', el).forEach((li) => li.classList.toggle('on', +li.dataset.m === cursor));
  };
  const drawStrip = () => {
    const cv = $('#pcv', el); if (!cv) return; const w = cv.clientWidth || 360, hh = 64, dpr = Math.min(3, devicePixelRatio || 1);
    cv.width = w * dpr; cv.height = hh * dpr; const x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, hh);
    const lo = Math.min(0, ...series.map((r) => r.total)), hi = Math.max(0, ...series.map((r) => r.total)), pad = 6;
    const X = (i) => pad + i / Math.max(1, series.length - 1) * (w - pad * 2), Y = (v) => pad + (hi - v) / (hi - lo || 1) * (hh - pad * 2);
    x.strokeStyle = '#3a3a3a'; x.setLineDash([3, 3]); x.beginPath(); x.moveTo(0, Y(0)); x.lineTo(w, Y(0)); x.stroke(); x.setLineDash([]);
    const grad = (pos) => { x.save(); x.beginPath(); x.rect(0, pos ? 0 : Y(0), w, pos ? Y(0) : hh); x.clip(); x.beginPath(); x.moveTo(X(0), Y(0)); series.forEach((r, i) => x.lineTo(X(i), Y(r.total))); x.lineTo(X(series.length - 1), Y(0)); x.closePath(); x.fillStyle = pos ? 'rgba(87,223,161,.16)' : 'rgba(238,110,104,.18)'; x.fill(); x.beginPath(); series.forEach((r, i) => i ? x.lineTo(X(i), Y(r.total)) : x.moveTo(X(i), Y(r.total))); x.strokeStyle = pos ? '#57dfa1' : '#ee6e68'; x.lineWidth = 1.6; x.stroke(); x.restore(); };
    grad(true); grad(false);
    T.fills.forEach((fl) => { const i = fl.t - T.entry; x.fillStyle = fl.side === 'B' ? '#fff' : '#171717'; x.strokeStyle = '#fff'; x.lineWidth = 1.2; x.beginPath(); x.arc(X(i), hh - 4, 2.6, 0, 7); x.fill(); x.stroke(); });
    const pi = peak.m - T.entry, li = low.m - T.entry;
    x.fillStyle = '#57dfa1'; x.beginPath(); x.moveTo(X(pi), Y(peak.total) - 3); x.lineTo(X(pi) - 4, Y(peak.total) - 9); x.lineTo(X(pi) + 4, Y(peak.total) - 9); x.fill();
    if (low.total < 0) { x.fillStyle = '#ee6e68'; x.beginPath(); x.moveTo(X(li), Y(low.total) + 3); x.lineTo(X(li) - 4, Y(low.total) + 9); x.lineTo(X(li) + 4, Y(low.total) + 9); x.fill(); }
    const ci = cursor - T.entry; x.strokeStyle = '#fff'; x.lineWidth = 1; x.beginPath(); x.moveTo(X(ci), 0); x.lineTo(X(ci), hh); x.stroke(); x.fillStyle = '#fff'; x.beginPath(); x.arc(X(ci), Y(series[ci].total), 3.5, 0, 7); x.fill();
  };
  show(el, 'push'); render(); el._render = render;
  const cvDrag = (e) => { const cv = $('#pcv', el), r = cv.getBoundingClientRect(); const k = clamp((e.clientX - r.left - 6) / (r.width - 12), 0, 1); setCursor(T.entry + Math.round(k * (series.length - 1)), true); log('pnl_scrubbed', { trade: id }); };
  el.addEventListener('pointerdown', (e) => { if (e.target.id !== 'pcv') return; e.preventDefault(); e.target.setPointerCapture(e.pointerId); cvDrag(e); const mv = (ev) => cvDrag(ev), up = () => { e.target.removeEventListener('pointermove', mv); e.target.removeEventListener('pointerup', up); }; e.target.addEventListener('pointermove', mv); e.target.addEventListener('pointerup', up); });
  el.addEventListener('keydown', (e) => { if (e.target.id !== 'pcv') return; if (e.key === 'ArrowLeft') setCursor(cursor - 1, true); if (e.key === 'ArrowRight') setCursor(cursor + 1, true); });
  $('#more', el).onclick = () => storyActions(id);
  el._onclose = () => { if (frame) delete CHART_ON[frame.dataset.cid]; };
}
// B5 Story actions
function storyActions(id) {
  const st = story(id) || {}, ro = marketOpen(), shared = st.shared && !st.shared.stopped;
  const items = [];
  if (!ro) items.push(['Edit text', () => editStory(id)]);
  if (shared) { items.push(['Copy link', () => copyLink(id)]); items.push(['Stop sharing', () => stopSharing(id)]); }
  if (st.saved && !ro) items.push(['Remove from Library', () => { toggleSave(id); const sv = $('.sv-scr'); sv && sv._render && sv._render(); }]);
  items.push(['Delete story', () => deleteStory(id), 'dan']);
  sheet(`<h3>${esc(titleOf(id))}</h3><div class="list">${items.map(([t, , c], i) => `<button data-i="${i}" class="${c || ''}">${t}</button>`).join('')}</div>${ro ? '<p style="margin:10px 0 0;font-size:13px">It\'s market hours: editing and saving open after 3:30 pm. Stopping a share and deleting always work.</p>' : ''}`);
  $$('.list button', $('#sheet')).forEach((b) => b.onclick = () => { $('#sheet')._close(); setTimeout(items[+b.dataset.i][1], 200); });
}
function stopSharing(id) {
  alertBox('Stop sharing this story?', 'People with the link will see “This story is no longer shared”. Your story stays here.', 'Stop sharing', () => {
    const st = ensureStory(id); st.shared = { ...(st.shared || {}), stopped: true }; save(); toast('Sharing stopped'); log('sharing_stopped', { trade: id });
    const sv = $('.sv-scr'); sv && sv._render && sv._render();
  });
}
function deleteStory(id) {
  alertBox('Delete this story?', `Your edge, reasons, drawing and takeaway are deleted${story(id) && story(id).shared && !story(id).shared.stopped ? ', and the link stops working' : ''}. Your trade isn't affected.`, 'Delete', () => {
    S.stories[id] = { edge: null, notes: {}, takeaway: '', saved: false, done: false, shared: null, deleted: true }; delete S.snaps[id]; save();
    toast('Story deleted'); log('story_deleted', { trade: id });
    back(); if (chat) renderThread(); const lib = $('.lib-scr'); lib && lib._render && lib._render();
  });
}

/* ---------- 12. share (S4): preview the card, choose what shows, share ---------- */
function linkFor(id, st) {
  const T = TR[id], code = codeOf(id); const edge = st.edge && !st.edge.skipped ? st.edge : null;
  const payload = { v: 1, c: code, d: T.day, k: T.k, tf: T.tfN || 1, h: T.hN, tn: T.tN, f: T.fills.map((f, i) => [f.t, f.side, f.lbl, ((st.notes || {})[i] || {}).text || '']), e: edge ? edge.text : '', g: edge ? edge.tags || [] : [], w: st.shareOpts && st.shareOpts.takeaway === false ? '' : st.takeaway || '', n: st.shareOpts && st.shareOpts.name ? S.name || '' : '', s: st.shareOpts && st.shareOpts.drawing === false ? [] : ((edge && edge.strokes) || []).filter((s) => s.pane === 'n').map((s) => ({ pane: 'n', col: s.col, pts: s.pts.filter((_, i) => i % 2 === 0).map((p) => [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]) })) };
  const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(payload)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return { code, short: `sahi.com/s/${code}`, url: location.href.split('#')[0] + '#/s/' + code + '.' + b64 };
}
async function copyLink(id) {
  const st = ensureStory(id), L = linkFor(id, st);
  try { await navigator.clipboard.writeText(L.url); toast(`Link copied: ${L.short}`); } catch (e) { toast(`Link: ${L.short} (copy isn't available here)`); }
  log('link_copied', { trade: id });
}
function openShare(id, source) {
  if (marketOpen()) { toast('Sharing opens after 3:30 pm'); return; }
  const T = TR[id], st = ensureStory(id); st.shareOpts = st.shareOpts || { drawing: true, takeaway: true, name: false }; save();
  const edge = st.edge && !st.edge.skipped ? st.edge : null, hasDraw = !!(edge && edge.strokes && edge.strokes.some((s) => s.pane === 'n')), hasTk = !!st.takeaway;
  log('share_preview_opened', { trade: id, source });
  const el = h(`<section class="fs shr" aria-label="Share story"><div class="navh"><button id="shx" aria-label="Close">${ic('x', 20, 2)}</button><b>Share story</b></div>
    <div class="body"><div class="cardwrap" id="cw"><img id="cimg" alt="The card that will be shared"><div class="cload" id="cload"><span class="spin ring"></span>Making your card…</div><div class="shf" id="shf"></div></div>
      <div class="togs">
        <div class="trow"><span>Your drawing<small>${hasDraw ? 'What you drew on the Nifty chart' : 'No drawing on the Nifty chart'}</small></span><button class="tg" role="switch" id="tgd" aria-checked="${hasDraw && st.shareOpts.drawing}" ${hasDraw ? '' : 'disabled'} aria-label="Your drawing"></button></div>
        <div class="trow"><span>Your takeaway<small>${hasTk ? esc(st.takeaway) : 'You didn\'t add one'}</small></span><button class="tg" role="switch" id="tgt" aria-checked="${hasTk && st.shareOpts.takeaway}" ${hasTk ? '' : 'disabled'} aria-label="Your takeaway"></button></div>
        <div class="trow"><span>Display name<small id="nmh">${st.shareOpts.name ? 'Shown on the card and the story page' : 'Off: the card and page show no name'}</small></span><button class="tg" role="switch" id="tgn" aria-checked="${!!st.shareOpts.name}" aria-label="Display name"></button></div>
        <input class="field" id="nm" maxlength="30" placeholder="Name to show, like @yourhandle" value="${esc(S.name)}" ${st.shareOpts.name ? '' : 'hidden'}>
      </div>
      <p class="never">${ic('check', 14, 2.2)}The card and the link never show your P&amp;L, option prices or quantity.</p></div>
    <div class="svbar"><button class="btn" id="shcopy">${ic('link', 15, 2)}Copy link</button><button class="btn pri" id="shgo">${ic('share', 15, 2)}Share</button></div></section>`);
  show(el, 'modal');
  const fr = h(chartFrame(T, { mode: 'share', end: 374, dpr: 3, strokes: (edge && edge.strokes) || [], showStrokes: hasDraw && st.shareOpts.drawing, fit: fitFor(T, hasDraw && st.shareOpts.drawing ? edge.strokes : [], ['n'], 26, 5), title: 'Card chart' }));
  $('#shf', el).appendChild(fr);
  let chartImg = null, png = null;
  const compose = async () => {
    const o = st.shareOpts; S.name = $('#nm', el).value.trim(); save();
    png = await cardCanvas(id, chartImg, { takeaway: hasTk && o.takeaway, name: o.name ? S.name : '' });
    $('#cimg', el).src = png.toDataURL('image/png'); $('#cload', el).classList.add('off');
  };
  const snapChart = async () => { chartImg = await chartSnap(fr, 'idx', 'image/png'); await compose(); };
  CHART_ON[fr.dataset.cid] = (m) => { if (m.type === 'ready') snapChart(); };
  el._onclose = () => { delete CHART_ON[fr.dataset.cid]; };
  $('#shx', el).onclick = () => back();
  $('#tgd', el).onclick = async (e) => { st.shareOpts.drawing = !st.shareOpts.drawing; e.currentTarget.setAttribute('aria-checked', st.shareOpts.drawing); save(); const req = 'r' + (++seq); const p = waitFor(fr.dataset.cid, 'redrawn', req, 2000); const w_ = fitFor(T, st.shareOpts.drawing ? edge.strokes : [], ['n'], 26, 5); chartCall(fr, { type: 'fit', from: w_.from, to: w_.to }); chartCall(fr, { type: 'strokesVis', on: st.shareOpts.drawing, req }); await p; snapChart(); };
  $('#tgt', el).onclick = (e) => { st.shareOpts.takeaway = !st.shareOpts.takeaway; e.currentTarget.setAttribute('aria-checked', st.shareOpts.takeaway); save(); compose(); };
  $('#tgn', el).onclick = (e) => { st.shareOpts.name = !st.shareOpts.name; e.currentTarget.setAttribute('aria-checked', st.shareOpts.name); $('#nm', el).hidden = !st.shareOpts.name; $('#nmh', el).textContent = st.shareOpts.name ? 'Shown on the card and the story page' : 'Off: the card and page show no name'; if (st.shareOpts.name) $('#nm', el).focus(); save(); compose(); };
  $('#nm', el).addEventListener('input', () => { clearTimeout(el._nt); el._nt = setTimeout(compose, 250); });
  $('#shcopy', el).onclick = () => { markShared(id); copyLink(id); };
  $('#shgo', el).onclick = async () => {
    if (!png) { toast('One moment: the card is still being made'); return; }
    const L = linkFor(id, st); markShared(id);
    const text = `${edge && edge.text ? edge.text + '\n\n' : ''}${L.url}`;
    try {
      const blob = await new Promise((r) => png.toBlob(r, 'image/png')); const file = new File([blob], 'trade-story.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text }); log('shared', { trade: id, via: 'os' }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    fakeShareSheet(id, png, L);
  };
}
function markShared(id) { const st = ensureStory(id); st.shared = { code: codeOf(id), stopped: false }; save(); refreshStoryViews(id); const sv = $('.sv-scr'); sv && sv._render && sv._render(); }
// the OS share sheet, for browsers that can't share files: the image is attached and the link goes in the post text
function fakeShareSheet(id, png, L) {
  sheet(`<h3>Share to</h3><div class="sharepv"><img src="${png.toDataURL('image/png')}" alt="Card"><div><b>Image + link</b><small>${esc(L.short)}</small></div></div>
    <div class="targets">${['X', 'WhatsApp', 'Telegram', 'Instagram'].map((t) => `<button data-t="${t}"><i>${t[0]}</i>${t}</button>`).join('')}</div>
    <div class="list"><button id="sopen">${ic('ext', 15, 2)} Open the story page</button><button id="ssave">Save image</button><button id="scopy">Copy link</button></div>`);
  $$('.targets button', $('#sheet')).forEach((b) => b.onclick = () => { $('#sheet')._close(); toast(`In the app, this opens ${b.dataset.t} with the image attached and the link in the post`); log('shared', { trade: id, via: b.dataset.t }); });
  $('#sopen').onclick = () => { $('#sheet')._close(); window.open(L.url, '_blank'); log('story_page_opened', { trade: id }); };
  $('#ssave').onclick = () => { const a = document.createElement('a'); a.href = png.toDataURL('image/png'); a.download = `trade-story-${codeOf(id)}.png`; a.click(); $('#sheet')._close(); };
  $('#scopy').onclick = () => { $('#sheet')._close(); copyLink(id); };
}
// the card: 360 x 450 drawn at 3x (1080 x 1350)
async function cardCanvas(id, chartImg, o) {
  const T = TR[id], st = story(id) || {}, edge = st.edge && !st.edge.skipped ? st.edge : null, L = linkFor(id, st);
  try { await Promise.all(['400 13px SahiSans', '500 16px SahiSans', '600 15px SahiSans'].map((f) => document.fonts.load(f))); } catch (e) { /* fall back */ }
  const W = 360, H = 450, k = 3, cv = document.createElement('canvas'); cv.width = W * k; cv.height = H * k; const x = cv.getContext('2d'); x.scale(k, k);
  const F_ = (w, s) => `${w} ${s}px SahiSans, system-ui, sans-serif`;
  x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
  x.textBaseline = 'alphabetic'; x.fillStyle = '#fff'; x.font = F_(600, 15); x.fillText('NIFTY 50', 18, 34);
  x.fillStyle = '#a8a8a8'; x.font = F_(400, 12); x.fillText(`${T.tfN || 1} min · ${dayLabel(T.day, true)} · Traded the 22500 ${T.k}`, 18, 52);
  if (o.name) { x.font = F_(500, 13); x.fillStyle = '#fff'; x.textAlign = 'right'; x.fillText(o.name, W - 18, 34); x.textAlign = 'left'; }
  const cy = 66, ch = 190; x.fillStyle = '#171717'; rr(x, 12, cy, W - 24, ch, 16); x.fill();
  if (chartImg) { const im = await loadImg(chartImg); x.save(); rr(x, 12, cy, W - 24, ch, 16); x.clip(); x.drawImage(im, 12, cy, W - 24, ch); x.restore(); }
  // the words: the edge gets the room the takeaway doesn't use; nothing runs into the footer
  const top = cy + ch + 26, bottom = H - 44, both = !!(o.takeaway && st.takeaway);
  const eText = edge && edge.text ? edge.text : T.fills.map((f) => f.lbl).join(' → ');
  x.font = F_(400, 13); const tkLines = both ? wrap(x, st.takeaway, W - 36, 2) : [];
  const tkH = both ? 17 + tkLines.length * 18 + 10 : 0, eMax = Math.max(1, Math.floor((bottom - top - tkH - 17) / 21));
  x.font = F_(500, 15.5); const eLines = wrap(x, eText, W - 36, eMax);
  let y = top;
  const label = (t) => { x.font = F_(600, 10); x.fillStyle = '#8c8c8c'; x.save(); try { x.letterSpacing = '0.9px'; } catch (e) { /* older canvas */ } x.fillText(t, 18, y); x.restore(); y += 17; };
  label(edge && edge.text ? 'MY EDGE' : 'HOW IT WENT'); x.font = F_(500, 15.5); x.fillStyle = '#fff'; eLines.forEach((ln) => { x.fillText(ln, 18, y); y += 21; });
  if (both) { y += 10; label('WHAT I\'LL REMEMBER'); x.font = F_(400, 13); x.fillStyle = '#d6d6d6'; tkLines.forEach((ln) => { x.fillText(ln, 18, y); y += 18; }); }
  const fy = H - 22; x.save(); x.translate(18, fy - 13); x.scale(.86, .86); x.fillStyle = '#ececec'; SAHI_PATHS.forEach((d) => x.fill(new Path2D(d))); x.restore();
  x.font = F_(600, 13); x.fillStyle = '#fff'; x.fillText('Sahi', 41, fy); const sw = x.measureText('Sahi').width; x.font = F_(400, 12); x.fillStyle = '#a8a8a8'; x.fillText(' · Trade Stories', 41 + sw, fy);
  x.textAlign = 'right'; x.fillText(L.short, W - 18, fy); x.textAlign = 'left';
  return cv;
}
function rr(x, X, Y, w, hh, r) { x.beginPath(); if (x.roundRect) x.roundRect(X, Y, w, hh, r); else x.rect(X, Y, w, hh); }
function loadImg(src) { return new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(im); im.src = src; }); }
function wrap(x, text, maxW, maxLines) {
  const words = String(text).split(/\s+/), out = []; let line = '';
  for (let i = 0; i < words.length; i++) {
    const t = line ? line + ' ' + words[i] : words[i];
    if (x.measureText(t).width <= maxW) line = t; else { out.push(line); line = words[i]; if (out.length === maxLines) break; }
  }
  if (out.length < maxLines && line) out.push(line);
  if (out.length === maxLines && words.join(' ') !== out.join(' ')) { let l = out[maxLines - 1]; while (l && x.measureText(l + '…').width > maxW) l = l.slice(0, -1); out[maxLines - 1] = l.replace(/\s+$/, '') + '…'; }
  return out.slice(0, maxLines);
}

/* ---------- 13. Library (S5): saved stories as a grid of references ---------- */
function openLibrary(source) {
  log('library_opened', { source, market_hours: marketOpen() });
  let script = 'ALL', res = 'all', tags = [];
  const el = h(`<section class="lib-scr" aria-label="Library">${navH('Library')}<div class="lfil" id="lfil"></div><div class="body" id="lb"></div></section>`);
  const render = () => {
    const ids = libIds(); const all = ids.map((id) => ({ id, T: TR[id], st: story(id) }));
    const scripts = [...new Set(all.map((x) => x.T.script))];
    const list = all.filter((x) => (script === 'ALL' || x.T.script === script) && (res === 'all' || (res === 'won') === x.T.won) && (!tags.length || tags.some((t) => (x.st.edge && x.st.edge.tags || []).includes(t))))
      .sort((a, b) => (b.T.day + String(b.T.entry).padStart(3, '0')).localeCompare(a.T.day + String(a.T.entry).padStart(3, '0')));
    $('#lfil', el).innerHTML = `<div class="fr1"><button class="fch" data-sc="ALL" aria-pressed="${script === 'ALL'}">All scripts</button>${scripts.map((s) => `<button class="fch" data-sc="${s}" aria-pressed="${script === s}">${SCRIPTS[s].short}</button>`).join('')}<button class="fch ${tags.length ? 'on' : ''}" id="ftags">${ic('filter', 13, 2)}${tags.length ? `Tags · ${tags.length}` : 'Tags'}</button></div>
      <div class="seg3" role="group" aria-label="Result">${[['all', 'All'], ['won', 'Won'], ['lost', 'Lost']].map(([k, t]) => `<button data-r="${k}" aria-pressed="${res === k}">${t}</button>`).join('')}</div>`;
    const b = $('#lb', el);
    b.innerHTML = `${marketOpen() ? '<div class="robanner">It\'s market hours: your Library is read-only until 3:30 pm.</div>' : ''}
      ${!ids.length ? '<div class="empty">Save a story to start your Library. Your good trades and your bad ones both belong here.</div>' : !list.length ? '<div class="empty">No stories match these filters.<br><button class="lnk" id="clr">Clear filters</button></div>' : `<div class="lgrid">${list.map(({ id, T, st }) => `<button class="lcard" data-id="${id}"><canvas aria-hidden="true"></canvas><span class="lt">${esc(titleOf(id))}</span><span class="lm"><i class="${T.won ? 'w' : 'l'}" aria-label="${T.won ? 'Won' : 'Lost'}"></i>${T.optName.replace('Nifty ', '')} · ${dayShort(T.day)}</span>${st.edge && st.edge.tags && st.edge.tags.length ? `<span class="ltag">${esc(st.edge.tags[0])}${st.edge.tags.length > 1 ? ` +${st.edge.tags.length - 1}` : ''}</span>` : ''}</button>`).join('')}</div>`}`;
    $$('.lcard', b).forEach((c) => { drawSetup($('canvas', c), TR[c.dataset.id], (b.clientWidth - 12) / 2 || 182, 112, { before: 24 }); c.onclick = () => openStory(c.dataset.id, 'library'); });
    $$('[data-sc]', el).forEach((x) => x.onclick = () => { script = x.dataset.sc; render(); });
    $$('[data-r]', el).forEach((x) => x.onclick = () => { res = x.dataset.r; render(); });
    const ft = $('#ftags', el); if (ft) ft.onclick = () => tagFilter(all, tags, (t) => { tags = t; render(); });
    const cl = $('#clr', el); if (cl) cl.onclick = () => { script = 'ALL'; res = 'all'; tags = []; render(); };
  };
  el._render = render; el._onback = render; show(el, 'push'); requestAnimationFrame(render);
}
// B6 Tag filter
function tagFilter(all, current, done) {
  const counts = {}; all.forEach((x) => ((x.st.edge && x.st.edge.tags) || []).forEach((t) => { counts[t] = (counts[t] || 0) + 1; }));
  const sel = new Set(current);
  sheet(`<h3>Filter by tag</h3><div class="tagl">${Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([t, n]) => `<button data-t="${esc(t)}" aria-pressed="${sel.has(t)}"><span>${esc(t)}</span><small>${n}</small></button>`).join('')}</div><div class="btnrow"><button class="btn" id="tclr">Clear</button><button class="btn pri" id="tok">Apply</button></div>`);
  $$('.tagl button', $('#sheet')).forEach((b) => b.onclick = () => { const t = b.dataset.t; if (sel.has(t)) sel.delete(t); else sel.add(t); b.setAttribute('aria-pressed', sel.has(t)); });
  $('#tclr').onclick = () => { $('#sheet')._close(); done([]); };
  $('#tok').onclick = () => { $('#sheet')._close(); done([...sel]); };
}

/* ---------- 14. closed trade (OR-S1): Sahi's order detail, with the new action ---------- */
function openOrder(id) {
  const T = TR[id];
  const el = h(`<section aria-label="Closed trade">${navH('Trade details')}<div class="body ord"></div></section>`);
  const render = () => {
    const ok = !marketOpen(), has = told(id);
    $('.ord', el).innerHTML = `<div class="oh"><b>${T.optLong}</b><small>Intraday · Option Scalper · ${dayLabel(T.day)}</small><span class="${T.won ? 'pos' : 'neg'}">${inr(T.pnl)}<small> after charges</small></span></div>
      <div class="ofills">${T.fills.map((f) => `<div><span>${tm(f.t)}</span><span>${f.side === 'B' ? 'Buy' : 'Sell'} ${f.lots} lot${f.lots > 1 ? 's' : ''}</span><span>₹${f.p.toFixed(2)}</span></div>`).join('')}</div>
      <div class="ostory">${has ? `<button class="btn pri" id="ov">${ic('book', 15, 2)}View story</button>` : `<button class="btn pri" id="ot" ${ok ? '' : 'disabled'}>${ic('pencil', 15, 2)}Tell this trade's story</button>${ok ? '<small>Kyro shows your charts as they were at the entry and asks what your edge was.</small>' : '<small>Available after 3:30 pm</small>'}`}</div>`;
    const ov = $('#ov', el); if (ov) ov.onclick = () => openStory(id, 'orders');
    const ot = $('#ot', el); if (ot) ot.onclick = () => openStories('orders', { tradeId: id });
  };
  el._onback = render; show(el, 'push'); render();
}

/* ---------- 15. shared story page (S6): Sahicharts, no login ---------- */
function decodeShare(h_) {
  const m = /^#\/s\/([a-z0-9]{6})\.(.+)$/.exec(h_); if (!m) return null;
  try { const b = m[2].replace(/-/g, '+').replace(/_/g, '/'); return JSON.parse(decodeURIComponent(escape(atob(b + '==='.slice((b.length + 3) % 4))))); } catch (e) { return null; }
}
function renderWeb() {
  const d = decodeShare(location.hash), web = $('#web');
  $('#phone').hidden = true; web.hidden = false; document.title = 'A trade story on Sahicharts'; document.documentElement.classList.add('webmode');
  const top = `<header class="wtop"><a class="wbrand" href="#" onclick="return false">${SAHI_MARK(22)}<b>Sahi</b><span>Charts</span></a><button class="wbtn ghost" data-get>Get Sahi</button></header>`;
  // stopped on this device (the trader's own phone in this demo)
  const local = d && Object.entries(S.stories).find(([id]) => codeOf(id) === d.c);
  if (!d || (local && (local[1].deleted || (local[1].shared && local[1].shared.stopped)))) {
    web.innerHTML = `${top}<div class="wgone"><h1>This story is no longer shared</h1><p>The trader who shared it has turned the link off.</p><button class="wbtn" data-explore>Explore Sahicharts</button></div>`;
    wireWeb(null); return;
  }
  const T = { day: d.d, k: d.k, tfN: d.tf, hN: d.h || [], tN: d.tn || [], entry: d.f[0][0], exit: d.f[d.f.length - 1][0], fills: d.f.map((f) => ({ t: f[0], side: f[1], lbl: f[2] })), optLong: `NIFTY 22500 ${d.k}` };
  const title = d.e ? (d.e.split(/(?<=[.!?])\s|,(?!\d)|;/)[0].replace(/[.!?]$/, '')) : `A Nifty 22500 ${d.k} trade`;
  web.innerHTML = `${top}<div class="wmain"><section class="wchart"><div class="wch" id="wch"></div><p class="whint">Drag to scroll back · pinch or scroll to zoom · hold for the crosshair · tap a marker</p></section>
    <article class="wstory"><div class="wby">${d.n ? esc(d.n) : 'A Sahi trader'} · ${dayLabel(d.d, true)}</div><h1>${esc(title)}</h1><div class="wmeta">Nifty 50 · ${d.tf} min chart · Traded the 22500 ${d.k}</div>
      ${d.e ? `<h2>My edge</h2><p class="wedge">${esc(d.e)}</p>${d.g && d.g.length ? `<div class="wtags">${d.g.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : ''}` : ''}
      <h2>How it went</h2><ol class="wtl">${d.f.map((f, i) => `<li data-i="${i}" data-m="${f[0]}" tabindex="0"><span class="wt">${tm(f[0])}</span><span class="wl ${f[1] === 'B' ? 'b' : 's'}">${esc(f[2])}</span>${f[3] ? `<p>${esc(f[3])}</p>` : ''}</li>`).join('')}</ol>
      ${d.w ? `<h2>What I'll remember</h2><p class="wtk">${esc(d.w)}</p>` : ''}
      <div class="wcta"><button class="wbtn" data-explore>Explore on Sahicharts</button><button class="wbtn ghost" data-get>Get Sahi</button></div></article></div>`;
  const fr = h(chartFrame(T, { mode: 'web', end: 374, strokes: d.s || [], fit: fitFor(T, d.s || [], ['n'], 30, 10), title: 'Nifty 50 chart with the trade marked' }));
  $('#wch', web).appendChild(fr);
  const pick = (i) => { $$('.wtl li', web).forEach((li) => li.classList.toggle('on', +li.dataset.i === i)); const li = $(`.wtl li[data-i="${i}"]`, web); if (li) { chartCall(fr, { type: 'cursor', t: +li.dataset.m }); li.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' }); } };
  CHART_ON[fr.dataset.cid] = (m) => { if (m.type === 'marker') pick(m.i); };
  $$('.wtl li', web).forEach((li) => { li.onclick = () => pick(+li.dataset.i); li.onkeydown = (e) => { if (e.key === 'Enter') pick(+li.dataset.i); }; });
  wireWeb(d);
}
function wireWeb(d) {
  const note = (msg) => { let t = $('.wtoast'); if (!t) { t = h('<div class="wtoast" role="status"></div>'); document.body.appendChild(t); } t.textContent = msg; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), 2600); };
  $$('[data-get]').forEach((b) => b.onclick = () => note('Opens Sahi sign-up, or the app store on a phone'));
  $$('[data-explore]').forEach((b) => b.onclick = () => note(`Opens Sahicharts with ${d ? 'Nifty 50' : 'a chart'}, no login needed`));
}

/* ---------- 16. demo rail ---------- */
function rail() {
  const d = $('#dev');
  d.innerHTML = `<h2>Sahi Trade Stories · prototype</h2><p>After the close, Kyro turns each closed trade into a story: your edge at the entry and your reason at each add and exit, replayed on your exact charts. Save the good and bad ones to your Library; share any as an image with a link. Real Kite prices; trades and answers are sample data.</p>
    <h3>Phone clock</h3><div class="seg" id="clk">${Object.entries(CLOCKS).map(([k, c]) => `<button class="opt" data-k="${k}" aria-pressed="${S.clock === k}">${c.label}<small>${c.sub}</small></button>`).join('')}</div>
    <h3>Try</h3><div class="seg"><button class="opt" id="dpush">Send the Stories ready push<small>N1 · blocked during market hours</small></button><button class="opt" id="dauto">Answer for me<small>Types this trade's sample answer</small></button><button class="opt" id="dtell">Tell trade 1 for me<small>Runs the whole first story</small></button><button class="opt" id="dorder">Open a closed trade in Orders<small>OR-S1 · Tell this trade's story</small></button><button class="opt" id="dweb">Open a shared story page<small>S6 · opens in a new tab</small></button><button class="opt" id="dsim" aria-pressed="${S.simMic}">Simulate the microphone<small>Fake recording if this browser has no mic</small></button><button class="opt" id="dreset">Reset prototype<small>Clears stories and answers on this device</small></button></div>
    <h3>Events</h3><div class="log" id="evlog" aria-label="Analytics events"></div>
    <p style="margin-top:10px;font-size:11.5px">PRD: docs/sahi-trade-stories-mobile-prd.md (v1.0). Charts are the payoff prototype itself.</p>`;
  const setClock = () => { $('#sbclock').textContent = C().hm; };
  setClock();
  $$('#clk button', d).forEach((b) => b.onclick = () => { S.clock = b.dataset.k; save(); $$('#clk button', d).forEach((x) => x.setAttribute('aria-pressed', x === b)); setClock(); home(); log('clock', { at: C().label }); });
  $('#dpush').onclick = () => {
    if (marketOpen()) { toast('Blocked: nothing is pushed during market hours'); log('push_blocked', { reason: 'market_hours' }); return; }
    const p = $('#push'); p.innerHTML = `<span class="pi">${LOGO.replace('class="logo"', 'width="20" height="20"')}</span><span><b>Your trades are ready to tell</b><small>Nifty, Reliance and Bank Nifty from ${dayLabel(TODAY)}.</small></span>`; p.classList.add('on'); log('push_sent');
    p.onclick = () => { p.classList.remove('on'); home(); setTimeout(() => openStories('push'), 200); };
    setTimeout(() => p.classList.remove('on'), 6000);
  };
  $('#dauto').onclick = () => { if (!chat || !['edge', 'fill', 'takeaway'].includes(F().step) || chat.classList.contains('gen')) { toast('Open a story and reach a question first'); return; } answer({ text: sampleAnswer() }); };
  $('#dtell').onclick = async () => {
    if (marketOpen()) { toast('Set the clock to after the close first'); return; }
    home(); await wait(150); openStories('demo'); await wait(400);
    let guard = 0; while (guard++ < 200 && chat && !$('[data-script="NIFTY"]', chat) && !['edge', 'fill', 'takeaway'].includes(F().step)) await wait(200);
    if (!['edge', 'fill', 'takeaway', 'replay'].includes(F().step)) { const b = $('[data-script="NIFTY"]', chat); if (b) b.click(); }
    guard = 0; while (guard++ < 300 && chat && F().step !== 'ready' && F().step !== 'scriptdone') { if (['edge', 'fill', 'takeaway'].includes(F().step) && !chat.classList.contains('gen')) { await answer({ text: sampleAnswer() }); } else await wait(250); }
  };
  $('#dorder').onclick = () => { home(); setTimeout(() => openOrder('n1'), 100); };
  $('#dweb').onclick = () => { const id = TODAY_IDS.find((x) => story(x) && story(x).shared && !story(x).shared.stopped) || 'l1'; const st = story(id) || ensureStory(id); window.open(linkFor(id, st).url, '_blank'); };
  $('#dsim').onclick = (e) => { S.simMic = !S.simMic; if (S.simMic) S.micDenied = false; save(); e.currentTarget.setAttribute('aria-pressed', S.simMic); updatePrompt(); };
  $('#dreset').onclick = () => { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } S = fresh(); save(); location.reload(); };
  const tab = $('#devtab'); tab.onclick = () => { const o = d.classList.toggle('open'); tab.setAttribute('aria-expanded', o); };
}

/* ---------- 17. boot ---------- */
// fit the 412 x 915 frame into the window on desktop, as the payoff prototype does
function fit() {
  const dv = $('#device'), wr = $('#devwrap'); if (matchMedia('(max-width:560px)').matches) { dv.style.transform = ''; wr.style.width = wr.style.height = ''; return; }
  const sc = Math.min(1, (innerHeight - 40) / 933); dv.style.transform = sc < 1 ? `scale(${sc})` : ''; wr.style.width = 430 * sc + 'px'; wr.style.height = 933 * sc + 'px';
}
addEventListener('resize', fit);
addEventListener('online', () => { if (chat) renderFoot(); });
addEventListener('offline', () => { if (chat) renderFoot(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') { if ($('#sheet').classList.contains('on')) $('#sheet')._close(); else if ($('#menu').classList.contains('on')) closeMenu(); else if (stack.length > 1) back(); } });
addEventListener('hashchange', () => { if (/^#\/s\//.test(location.hash)) renderWeb(); });
if (/^#\/s\//.test(location.hash)) renderWeb();
else { fit(); rail(); show(kyro(), 'none'); }
