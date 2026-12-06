'use strict';
/* =========================================================================
   Sahi futures rollover, v2: a phone prototype of the eight ideas in the
   research doc "Futures Rollover: Full Research" (6 Dec 2026):
     1 Roll on the position       2 Expiry-week heads-up     3 When to roll
     4 Continuous chart           5 Guards before the roll   6 Roll in the Trade API
     7 Roll during a ban          8 Planned roll, confirmed with one tap
   It runs on the next roll, December 2026 into January 2027. NSE's December
   contracts expire Tue 29 Dec, with Christmas (Fri 25 Dec) inside expiry
   week; BSE's Sensex and MCX copper expire Thu 31 Dec. January's NSE series
   is 27 days long, to Mon 25 Jan (26 Jan is Republic Day).
   Prices, lot sizes, open interest, the NBCC exit and the copper square-off
   time are made up. The rules (margin steps, cut-offs, charges, the 3:40 pm
   close, the pre-open) follow Sahi's FAQ and the exchanges.
   Reference frame: Android, 412 x 915 CSS px.
   ========================================================================= */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const app = $('#app');
const isNative = () => window.matchMedia('(max-width: 560px)').matches;
const store = {
  get(k, d) { try { const v = sessionStorage.getItem('sahi.roll2.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { sessionStorage.setItem('sahi.roll2.' + k, JSON.stringify(v)); } catch {} },
};

/* ---- Numbers, Indian grouping ---- */
const nf = (v, dp = 2) => Math.abs(v).toLocaleString('en-IN', { minimumFractionDigits: dp, maximumFractionDigits: dp });
const rs = (v, dp = 0) => (v < 0 ? '−' : '') + '₹' + nf(v, dp);           // ₹9,434 or −₹9,434
const rsS = (v, dp = 0) => (v < 0 ? '−' : '+') + '₹' + nf(v, dp);         // signed: +₹36,300
const lakh = v => (v < 0 ? '−' : '') + '₹' + (Math.abs(v) / 1e5).toFixed(2) + ' L';
const lakhW = v => '₹' + (Math.abs(v) / 1e5).toFixed(2) + ' lakh';
const px = v => nf(v, 2);
const qf = v => Math.round(v).toLocaleString('en-IN');
const tk = (v, t = .05) => Math.round(Math.round(v / t) * t * 100) / 100;
const r2 = v => Math.round(v * 100) / 100;
const sgn = (v, dp = 2) => (v < 0 ? '−' : '+') + nf(v, dp);
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const pct1 = v => v.toFixed(1) + '%';

/* ---- Icons: Lucide paths (ISC) ---- */
const P = {
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  chevL: '<path d="m15 18-6-6 6-6"/>', chevR: '<path d="m9 18 6-6-6-6"/>', chevD: '<path d="m6 9 6 6 6-6"/>', chevU: '<path d="m18 15-6-6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
  roll: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  chart: '<path d="M9 5v4"/><rect width="4" height="6" x="7" y="9" rx="1"/><path d="M9 15v2"/><path d="M17 3v2"/><rect width="4" height="8" x="15" y="5" rx="1"/><path d="M17 13v3"/><path d="M3 3v16a2 2 0 0 0 2 2h16"/>',
  cal: '<path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h5"/><path d="M17.5 17.5 16 16.3V14"/><circle cx="16" cy="16" r="6"/>',
  calCheck: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>', minus: '<path d="M5 12h14"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  list: '<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/>',
  listChecks: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>',
  brief: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  layers: '<path d="m12 3 9 4.5-9 4.5-9-4.5z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>',
  arrowR: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  pen: '<path d="M12 20h9"/><path d="M16.38 3.62a1 1 0 0 1 3 3L7.37 18.64a2 2 0 0 1-.86.5l-2.87.84a.5.5 0 0 1-.62-.62l.84-2.87a2 2 0 0 1 .5-.86z"/>',
  sunrise: '<path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/>',
  out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  xc: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  pct: '<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
};
const ic = (n, s = 16, w = 2, cls = '') => `<svg class="ico ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" stroke-width="${w}" aria-hidden="true">${P[n]}</svg>`;

/* =========================================================================
   Calendar. NSE trading days, Mon 1 Jun 2026 to Fri 29 Jan 2027, without
   the weekday holidays the demo needs: Muharram 26 Jun, Ganesh Chaturthi
   14 Sep, Gandhi Jayanti 2 Oct, Dussehra 20 Oct, Guru Nanak Jayanti 24 Nov
   (November's expiry moved to Mon 23), Christmas 25 Dec, Republic Day 26 Jan.
   ========================================================================= */
const HOLIDAYS = new Set(['2026-06-26', '2026-09-14', '2026-10-02', '2026-10-20', '2026-11-24', '2026-12-25', '2027-01-26']);
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WDN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const CAL = (() => {
  const out = [];
  for (let t = Date.UTC(2026, 5, 1); t <= Date.UTC(2027, 0, 29); t += 864e5) {
    const dt = new Date(t), wd = dt.getUTCDay(), iso = dt.toISOString().slice(0, 10);
    if (wd === 0 || wd === 6 || HOLIDAYS.has(iso)) continue;
    out.push({ iso, mo: dt.getUTCMonth(), d: dt.getUTCDate(), wd });
  }
  return out;
})();
const calIdx = iso => CAL.findIndex(c => c.iso === iso);
const calOn = iso => CAL.findIndex(c => c.iso >= iso);           // first trading day on or after
const dShort = c => `${c.d} ${MON[c.mo]}`;
const dLong = c => `${WDN[c.wd]} ${c.d} ${MON[c.mo]}`;
const isoLong = iso => { const dt = new Date(iso + 'T00:00:00Z'); return `${WDN[dt.getUTCDay()]} ${dt.getUTCDate()} ${MON[dt.getUTCMonth()]}`; };
const daysTo = (iso, exp) => Math.round((Date.parse(exp) - Date.parse(iso)) / 864e5);

/* Contract months. NSE monthly futures expire on the last Tuesday, BSE's Sensex on the last Thursday,
   MCX copper on the last trading day of the month; a holiday moves an expiry to the trading day before. */
const MONTHS = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'];
const EXPIRY = {
  NSE: { Jun: '2026-06-30', Jul: '2026-07-28', Aug: '2026-08-25', Sep: '2026-09-29', Oct: '2026-10-27', Nov: '2026-11-23', Dec: '2026-12-29', Jan: '2027-01-25', Feb: '2027-02-23' },
  BSE: { Jun: '2026-06-25', Jul: '2026-07-30', Aug: '2026-08-27', Sep: '2026-09-24', Oct: '2026-10-29', Nov: '2026-11-26', Dec: '2026-12-31', Jan: '2027-01-28', Feb: '2027-02-25' },
  MCX: { Jun: '2026-06-30', Jul: '2026-07-31', Aug: '2026-08-31', Sep: '2026-09-30', Oct: '2026-10-30', Nov: '2026-11-30', Dec: '2026-12-31', Jan: '2027-01-29', Feb: '2027-02-26' },
};
const CUR = 'Dec', NXT = 'Jan';
const yy = m => MONTHS.indexOf(m) >= MONTHS.indexOf('Jan') ? '27' : '26';
const nearMonth = (ex, iso) => MONTHS.find(m => EXPIRY[ex][m] >= iso) || 'Feb';
const monthAfter = (m, k = 1) => MONTHS[MONTHS.indexOf(m) + k];
const expIdx = (ex, m) => calOn(EXPIRY[ex][m]);

/* The demo days: Wed 16 Dec and the trading days of NSE's expiry week. Fri 25 Dec is Christmas, so the
   steps from E-2 back land a day early: E-2 is Thu 24, the last session before a three-day break. */
const DAYS = [['2026-12-16', 8], ['2026-12-21', 5], ['2026-12-22', 4], ['2026-12-23', 3], ['2026-12-24', 2], ['2026-12-28', 1], ['2026-12-29', 0]].map(([iso, e]) => {
  const i = calIdx(iso), c = CAL[i];
  return { iso, e, i, c, wd: WDN[c.wd], short: `${WDN[c.wd]} ${c.d}`, label: `${WDN[c.wd]} ${c.d} Dec`, tag: e ? `E-${e}` : 'Expiry' };
});
// NSE's expiry-week strip, with Fri 25 Dec closed
const WEEK = [{ e: 5, d: 'Mon 21' }, { e: 4, d: 'Tue 22' }, { e: 3, d: 'Wed 23' }, { e: 2, d: 'Thu 24' }, { hol: true, d: 'Fri 25' }, { e: 1, d: 'Mon 28' }, { e: 0, d: 'Tue 29' }];
// the time of day in the demo; n is the number of 15-minute steps since the 9:15 am open
const TIMES = { open: { n: 0, t: '9:08 am', label: '9:08 am · pre-open' }, mid: { n: 9, t: '11:30 am', label: '11:30 am' }, close: { n: 25, t: '3:31 pm', label: '3:31 pm · near close' } };
const CLOSE = '3:40 pm';                 // NSE's F&O close since 3 Aug 2026
const REPO = 6;                          // RBI repo rate, % a year, from 4 Dec 2026

/* =========================================================================
   Instruments. Each one gets a seeded daily price path, scaled so the spot
   price on Mon 21 Dec is `anchor`. A future trades at spot plus the cost of
   carry to its expiry; `carry` is that rate, % a year, on each demo day
   (net of dividends for the indices). `pace` is the share of open interest
   already in January and later on each demo day, with the range of the last
   three series (`lo`, `hi`). `past` is the last three rolls as yearly rates.
   ========================================================================= */
function mulberry(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function gaussOf(r) { return () => { let u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }; }
const INST = {
  rel: { sym: 'RELIANCE', name: 'Reliance Industries', ex: 'NSE', kind: 'stock', anchor: 1486.3, vol: .011, drift: .0005, seed: 7, lot: 500, lotNext: 500,
    carry: [7.6, 7.3, 7.0, 6.6, 6.4, 6.1, 5.8], past: [6.9, 7.4, 6.2],
    pace: [9, 24, 33, 41, 52, 66, 81], lo: [7, 20, 28, 36, 46, 60, 76], hi: [11, 27, 36, 45, 56, 70, 86] },
  infy: { sym: 'INFY', name: 'Infosys', ex: 'NSE', kind: 'stock', anchor: 1561.0, vol: .012, drift: -.0002, seed: 23, lot: 400, lotNext: 500,
    carry: [7.9, 7.6, 7.4, 7.2, 6.9, 6.5, 6.2], past: [7.1, 6.8, 7.3],
    pace: [7, 20, 28, 36, 46, 60, 77], lo: [8, 22, 30, 38, 49, 62, 78], hi: [10, 26, 34, 43, 55, 69, 85] },
  nifty: { sym: 'NIFTY', name: 'Nifty 50 index', ex: 'NSE', kind: 'index', anchor: 23180.0, vol: .0068, drift: .0002, seed: 5, lot: 65, lotNext: 65, div: 1.4,
    carry: [5.6, 5.4, 5.3, 5.1, 4.9, 4.8, 4.7], past: [5.0, 5.6, 5.4],
    pace: [8, 21, 27, 34, 42, 58, 70], lo: [6, 18, 25, 32.5, 39.9, 61.8, 72.7], hi: [10, 24, 31, 40.1, 50.1, 63.2, 75.5] },
  sensex: { sym: 'SENSEX', name: 'S&P BSE Sensex', ex: 'BSE', kind: 'index', anchor: 76420.0, vol: .0066, drift: .0002, seed: 11, lot: 20, lotNext: 25, div: 1.3,
    carry: [5.4, 5.3, 5.2, 5.0, 4.9, 4.8, 4.8], past: [5.1, 5.5, 5.2],
    pace: [5, 12, 16, 21, 27, 33, 41], lo: [4, 10, 14, 19, 26, 32, 38], hi: [7, 15, 19, 25, 31, 38, 46] },
  sail: { sym: 'SAIL', name: 'Steel Authority of India', ex: 'NSE', kind: 'stock', anchor: 128.6, vol: .017, drift: .0002, seed: 37, lot: 4700, lotNext: 4700,
    carry: [8.8, 8.6, 9.1, 9.4, 9.0, 8.3, 7.5], past: [8.4, 9.6, 8.9],
    pace: [6, 18, 26, 35, 47, 62, 80], lo: [7, 22, 30, 41, 52, 67, 84], hi: [9, 26, 34, 46, 58, 72, 88] },
  nbcc: { sym: 'NBCC', name: 'NBCC (India)', ex: 'NSE', kind: 'stock', anchor: 104.2, vol: .016, drift: .0001, seed: 41, lot: 6500, lotNext: 0, noNext: true,
    carry: [8.0, 8.0, 8.0, 8.0, 8.0, 8.0, 8.0], past: [7.8, 8.1, 7.5] },
  cu: { sym: 'COPPER', name: 'Copper, MCX', ex: 'MCX', kind: 'commodity', anchor: 905.4, vol: .011, drift: .0003, seed: 47, lot: 2500, lotNext: 2500, unit: 'kg',
    carry: [6.1, 6.0, 5.9, 5.8, 5.7, 5.6, 5.5], past: [5.9, 6.3, 5.8],
    pace: [11, 30, 39, 50, 63, 79, 91], lo: [9, 26, 35, 46, 58, 75, 89], hi: [14, 33, 43, 55, 68, 83, 94] },
};
const IDS = ['rel', 'infy', 'nifty', 'sensex', 'sail', 'nbcc', 'cu'];
const BAN = { normal: 62, near: 88, ban: 97 };   // SAIL's open interest as % of its market-wide position limit
// Sahi squares off MCX deliverables the evening before the tender period. The time is a sample.
const SQ = { iso: '2026-12-28', time: '9:00 pm', label: 'Mon 28 Dec, 9:00 pm', tender: 'Tue 29 to Thu 31 Dec' };

/* Daily spot bars */
const U = {};
for (const id in INST) {
  const I = INST[id], r = mulberry(I.seed), g = gaussOf(r), n = CAL.length;
  const o = [], c = [], hi = [], lo = [], v = [];
  let x = 1;
  for (let i = 0; i < n; i++) {
    const prev = x; x *= Math.exp(I.drift + I.vol * g());
    const op = prev * Math.exp(I.vol * .3 * g()), top = Math.max(op, x), bot = Math.min(op, x);
    o.push(op); c.push(x); hi.push(top * (1 + Math.abs(g()) * I.vol * .5)); lo.push(bot * (1 - Math.abs(g()) * I.vol * .5)); v.push(.7 + r() * .6);
  }
  const k = I.anchor / c[calIdx('2026-12-21')];
  U[id] = { o: o.map(z => z * k), c: c.map(z => z * k), hi: hi.map(z => z * k), lo: lo.map(z => z * k), v };
}
/* 15-minute spot path inside a day: 26 steps from the 9:15 am open to the 3:40 pm close, a seeded
   bridge from the day's open to its close that touches its high and low. ID[id][i] = [p0..p26], with bars. */
const ID = {};
function intra(id, i) {
  const key = id + i; if (ID[key]) return ID[key];
  const u = U[id], o = u.o[i], c = u.c[i], hi = u.hi[i], lo = u.lo[i], r = mulberry(INST[id].seed * 7919 + i), g = gaussOf(r);
  const W = [0]; for (let k = 1; k <= 26; k++) W.push(W[k - 1] + g());
  let p = W.map((w, k) => w - k / 26 * W[26]);
  const mx = Math.max(...p), mn = Math.min(...p), lin = k => o + (c - o) * k / 26;
  const up = Math.max(1e-9, hi - Math.max(o, c)), dn = Math.max(1e-9, Math.min(o, c) - lo);
  p = p.map((b, k) => lin(k) + (b > 0 ? b / (mx || 1) * up : b < 0 ? -b / (mn || -1) * dn : 0));
  p[0] = o; p[26] = c;
  const bars = [];
  for (let k = 0; k < 26; k++) {
    const a = p[k], b = p[k + 1], w = Math.abs(g()) * (hi - lo) * .05;
    bars.push({ o: a, c: b, h: Math.min(hi, Math.max(a, b) + w), l: Math.max(lo, Math.min(a, b) - w), v: u.v[i] / 26 * (1.9 - Math.sin(Math.PI * (k + .5) / 26) * 1.3) * (.7 + r() * .6) });
  }
  // the day's high and low land on a bar
  const kh = bars.reduce((a, b, k) => b.h > bars[a].h ? k : a, 0), kl = bars.reduce((a, b, k) => b.l < bars[a].l ? k : a, 0);
  bars[kh].h = hi; bars[kl].l = lo;
  return ID[key] = { p, bars };
}
const barTime = k => { const m = 9 * 60 + 15 + k * 15, hh = Math.floor(m / 60), mm = m % 60; return `${hh > 12 ? hh - 12 : hh}:${String(mm).padStart(2, '0')}`; };
// spot at step n of day i (n = 0 is the open, 26 the close)
const spotAt = (id, i, n) => intra(id, i).p[clamp(n, 0, 26)];

/* Carry: the rate on each calendar day, from the demo days' values */
const RATE = {};
for (const id in INST) {
  const I = INST[id];
  RATE[id] = CAL.map((c, i) => {
    if (i <= DAYS[0].i) return I.carry[0] / 100;
    const k = DAYS.findIndex(d => d.i >= i);
    if (k < 0) return I.carry[6] / 100;
    const a = DAYS[k - 1], b = DAYS[k], t = (i - a.i) / (b.i - a.i);
    return (I.carry[k - 1] + (I.carry[k] - I.carry[k - 1]) * t) / 100;
  });
}
const carryF = (id, i, m) => 1 + RATE[id][i] * Math.max(0, daysTo(CAL[i].iso, EXPIRY[INST[id].ex][m])) / 365;
function futBar(id, i, m) { const u = U[id], f = carryF(id, i, m); return { o: tk(u.o[i] * f), h: tk(u.hi[i] * f), l: tk(u.lo[i] * f), c: tk(u.c[i] * f) }; }
// a contract's volume: most of it while it is the near month, moving to the next month over its last sessions
function volOf(id, i, m) {
  const ex = INST[id].ex, near = nearMonth(ex, CAL[i].iso), base = U[id].v[i];
  const left = expIdx(ex, near) - i, moved = clamp((6 - left) / 7, 0, .82);
  if (m === near) return base * (1 - moved);
  if (m === monthAfter(near)) return base * Math.max(.07, moved);
  return base * .02;
}

/* Trading days from a demo day to an instrument's December expiry (BSE and MCX expire two days after NSE). */
const eOf = (id, di = ST.day) => expIdx(INST[id].ex, CUR) - DAYS[di].i;
// days from the December expiry to the January one: the length of the series a roll buys
const seriesDays = I => daysTo(EXPIRY[I.ex][CUR], EXPIRY[I.ex][NXT]);
const yearly = (I, gapPct) => gapPct * 365 / seriesDays(I);                  // a gap as a yearly rate, %
const fairYr = I => REPO - (I.div || 0);                                       // fair carry, % a year
const fairPct = I => fairYr(I) * seriesDays(I) / 365;                          // fair gap, % of price

/* Quotes for a demo day at the demo time: December, January and the gap between them. */
const bpsAt = (arr, e) => arr[clamp(8 - e, 0, 8)];
const BPS_N = [6, 6, 6, 5, 4, 3, 2, 1.4, 1, .7, .7], BPS_C = [.7, .7, .7, .7, .7, .7, .7, .7, 1, 1.4, 2.4], BPS_S = [1.2, 1.2, 1.2, 1.1, 1, .9, .8, .6, .5, .4, .4];
function quote(id, di = ST.day) {
  const I = INST[id], i = DAYS[di].i, n = TIMES[ST.time].n, s = spotAt(id, i, n), sp = U[id].c[i - 1], e = eOf(id, di);
  const cur = tk(s * carryF(id, i, CUR)), pc = tk(sp * carryF(id, i - 1, CUR));
  const q = { cur, chg: cur - pc, chgPct: (cur - pc) / pc * 100, baC: Math.max(.05, tk(cur * bpsAt(BPS_C, e) / 1e4)) };
  if (I.noNext) return Object.assign(q, { nxt: null, gap: null, gapPct: null, yr: null });
  const nxt = tk(s * carryF(id, i, NXT)), pn = tk(sp * carryF(id, i - 1, NXT)), gap = r2(nxt - cur);
  return Object.assign(q, { nxt, gap, gapPct: gap / cur * 100, yr: yearly(I, gap / cur * 100), chgN: nxt - pn, chgNPct: (nxt - pn) / pn * 100,
    baN: Math.max(.05, tk(nxt * bpsAt(BPS_N, e) / 1e4)) });
}
/* The calendar-spread contract's book: five levels each side, from the exchange feed. */
const spTick = I => I.kind === 'index' ? .5 : .05;
function book(id, di = ST.day) {
  const I = INST[id], q = quote(id, di), t = spTick(I), half = Math.max(t, tk(q.cur * bpsAt(BPS_S, eOf(id, di)) / 1e4 / 2, t));
  const bid = tk(q.gap - half, t), ask = r2(bid + Math.max(t, tk(2 * half, t))), r = mulberry(I.seed * 131 + di * 17 + TIMES[ST.time].n);
  const lots = () => 1 + Math.floor(r() * (I.kind === 'index' ? 48 : 22));
  return { bid, ask, t, bids: [0, 1, 2, 3, 4].map(k => ({ p: r2(bid - k * t), q: lots() })), asks: [0, 1, 2, 3, 4].map(k => ({ p: r2(ask + k * t), q: lots() })) };
}

/* =========================================================================
   Margin. Sahi's FAQ for stock F&O held into expiry week, collected by 9 am:
   E-4 10%, E-3 25%, E-2 45% of the base (the higher of VaR + ELM or 20% of
   contract value), E-1 50% and expiry day 100% of contract value. In this
   demo normal margin is 20% for stock futures, 12% for the indices and 10%
   for copper, and the delivery steps are read as the margin to hold that day.
   ========================================================================= */
const MARGIN = { stock: .20, index: .12, commodity: .10 };
function marginOn(I, cv, e) {
  const base = cv * MARGIN[I.kind];
  if (I.kind !== 'stock' || e >= 5) return base;
  return e === 4 ? base * 1.10 : e === 3 ? base * 1.25 : e === 2 ? base * 1.45 : e === 1 ? cv * .50 : cv;
}
const FUNDS = { enough: 60e5, short: 28e5 };

/* Charges for the two legs of a roll (estimates). Sahi brokerage: ₹10 or 0.02% per order, whichever is lower.
   STT 0.05% on the futures sell side (from 1 Apr 2026); CTT 0.01% on the sell side for MCX non-agri; exchange
   about ₹183 a crore on NSE futures (the same is assumed for BSE; ₹210 on MCX); SEBI ₹10 a crore; stamp duty
   0.002% on the buy side; GST 18%. */
function charges(I, sellVal, buyVal) {
  const mcx = I.ex === 'MCX';
  const brok = Math.min(10, sellVal * .0002) + Math.min(10, buyVal * .0002);
  const tax = sellVal * (mcx ? .0001 : .0005);
  const exch = (sellVal + buyVal) * (mcx ? .0000210 : .0000183);
  const sebi = (sellVal + buyVal) * 1e-6;
  const stamp = buyVal * .00002;
  const gst = (brok + exch + sebi) * .18;
  return { brok, tax, exch, sebi, stamp, gst, total: brok + tax + exch + sebi + stamp + gst, taxName: mcx ? 'CTT' : 'STT' };
}

/* =========================================================================
   Positions (sample). Each has the orders that should follow it to Jan.
   ========================================================================= */
const POS0 = [
  { id: 'rel', side: 1, lots: 2, avg: 1452.30, opened: '24 Nov', orders: [{ t: 'sl', n: 'Stop loss GTT', p: 1420 }, { t: 'tg', n: 'Target GTT', p: 1560 }, { t: 'al', n: 'Price alert', p: 1505 }] },
  { id: 'infy', side: 1, lots: 3, avg: 1598.00, opened: '1 Dec', orders: [{ t: 'sl', n: 'Stop loss GTT', p: 1520 }] },
  { id: 'nifty', side: -1, lots: 2, avg: 23320.00, opened: '25 Nov', orders: [{ t: 'sl', n: 'Stop loss GTT', p: 23560 }] },
  { id: 'sensex', side: 1, lots: 2, avg: 76310.00, opened: '27 Nov', orders: [] },
  { id: 'sail', side: -1, lots: 1, avg: 128.90, opened: '2 Dec', orders: [{ t: 'al', n: 'Price alert', p: 136 }] },
  { id: 'nbcc', side: 1, lots: 1, avg: 106.40, opened: '8 Dec', orders: [] },
  { id: 'cu', side: 1, lots: 1, avg: 909.00, opened: '10 Dec', orders: [] },
];
const posOf = id => POS0.find(p => p.id === id);
const expiryOf = (I, m = CUR) => isoLong(EXPIRY[I.ex][m]);
const contractName = (I, m) => `${I.sym} ${m.toUpperCase()} FUT`;
const tradingSym = (I, m) => `${I.sym}${yy(m)}${m.toUpperCase()}FUT`;
const exTag = I => I.ex === 'NSE' ? '' : ` · ${I.ex}`;

/* =========================================================================
   Session state
   ========================================================================= */
const FRAMES = {
  ref: { w: 412, h: 915, sat: 48, sab: 12, label: 'Android 412 × 915' },
  small: { w: 360, h: 800, sat: 36, sab: 12, label: 'Android 360 × 800' },
  iphone: { w: 390, h: 844, sat: 47, sab: 34, label: 'iPhone 390 × 844' },
  max: { w: 430, h: 932, sat: 59, sab: 34, label: 'iPhone 430 × 932' },
};
const ST0 = { day: 1, time: 'mid', funds: 'short', outcome: 'fill', route: 'spread', twoL: 'yes', ban: 'near', banPolicy: 'allow', chart: 'concept',
  tab: 'positions', quick: true, expanded: 'rel', frame: 'ref',
  rolled: {}, exited: {}, orders: [], pending: [], plans: {}, watchNov: 'expired', reminders: {}, banAlert: false };
const ST = Object.assign(JSON.parse(JSON.stringify(ST0)), store.get('state', {}));
const save = () => store.set('state', ST);

/* Copper left unrolled is squared off by Sahi on Mon 28 Dec, before its tender period. */
const sqDone = id => INST[id].kind === 'commodity' && !ST.rolled[id] && !ST.exited[id] && DAYS[ST.day].iso > SQ.iso;
/* A position as the app shows it on the demo day, before or after its roll. */
function view(id) {
  const p = posOf(id), I = INST[id], q = quote(id), r = ST.rolled[id];
  if (r) {
    const ltp = q.nxt, unreal = (ltp - r.avg) * p.side * r.qty;
    return { id, p, I, q, side: p.side, month: NXT, qty: r.qty, lots: r.lots, avg: r.avg, ltp, chg: q.chgN, unreal, booked: r.booked,
      pnl: r.oneLine ? r.booked + unreal : unreal, margin: marginOn(I, ltp * r.qty, 99), rolled: r, e: 99 };
  }
  const qty = p.lots * I.lot, ltp = q.cur, pnl = (ltp - p.avg) * p.side * qty, e = eOf(id);
  return { id, p, I, q, side: p.side, month: CUR, qty, lots: p.lots, avg: p.avg, ltp, chg: q.chg, unreal: pnl, booked: 0, pnl, margin: marginOn(I, ltp * qty, e), rolled: null, e };
}
const views = () => POS0.filter(p => !ST.exited[p.id] && !sqDone(p.id)).map(p => view(p.id));
const usedMargin = () => views().reduce((a, v) => a + v.margin, 0);
const freeFunds = () => FUNDS[ST.funds] - usedMargin();
// extra margin the unrolled stock futures need by the next step that matters (Mon 28 Dec, or tomorrow on E-1)
function extraMargin() {
  const e = DAYS[ST.day].e, to = e >= 2 ? 1 : 0;
  if (e === 0) return 0;
  return views().filter(v => !v.rolled && v.I.kind === 'stock').reduce((a, v) => a + Math.max(0, marginOn(v.I, v.ltp * v.qty, to) - v.margin), 0);
}
const nextStep = () => DAYS[ST.day].e >= 2 ? 'Mon 28 Dec' : 'tomorrow';
/* What stands in the way of a roll: 'nonext' (no January contract), 'ban' (in the ban, policy blocks it),
   'banok' (in the ban, a roll that doesn't add open interest is allowed) or 'ok'. */
function canRollState(id) {
  if (INST[id].noNext) return 'nonext';
  if (id === 'sail' && ST.ban === 'ban') return ST.banPolicy === 'allow' ? 'banok' : 'ban';
  return 'ok';
}
/* How a roll goes to the exchange. Contracts whose lot size changes have no Dec-Jan spread contract. */
function routeOf(id) {
  const I = INST[id];
  if (ST.route === 'today') return 'two';
  if (I.lot !== I.lotNext) return ST.twoL === 'yes' ? '2l' : 'two';
  return 'spread';
}
const ROUTE = { spread: 'Spread order', '2l': '2L order', two: 'Two orders' };
/* A planned roll (idea 8): the trader sets the day and a ceiling on the yearly rate, and confirms when it's met. */
function planState(id) {
  const pl = ST.plans[id]; if (!pl || ST.rolled[id] || ST.exited[id]) return null;
  const e = eOf(id); if (e > pl.e) return { k: 'set', pl };
  const yr = quote(id).yr, cr = canRollState(id), ok = cr === 'ok' || cr === 'banok';
  return { k: yr <= pl.max && ok ? 'ready' : 'wait', pl, yr, blocked: !ok };
}
const planDay = (id, e) => { const i = expIdx(INST[id].ex, CUR) - e; return CAL[i] ? dLong(CAL[i]) : ''; };
