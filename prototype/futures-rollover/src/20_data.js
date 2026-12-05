'use strict';
/* =========================================================================
   Sahi futures rollover: a phone prototype of the six ideas in the research
   doc "Futures Rollover: Trader Problems" (5 Dec 2026):
     1 Roll on the position      2 Expiry-week heads-up    3 When to roll
     4 Continuous futures chart  5 Guards before the roll  6 Roll in the Trade API
   Everything runs on sample data for the October 2026 series (NSE expiry
   Tue 27 Oct, MCX copper Fri 30 Oct), the same weeks as the Option Scalper
   prototypes. Prices, lot sizes, margins and open interest are made up;
   the rules (margin steps, cut-offs, charges) follow Sahi's FAQ and the
   exchanges. Reference frame: Android, 412 x 915 CSS px.
   ========================================================================= */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const app = $('#app');
const isNative = () => window.matchMedia('(max-width: 560px)').matches;
const store = {
  get(k, d) { try { const v = sessionStorage.getItem('sahi.roll.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { sessionStorage.setItem('sahi.roll.' + k, JSON.stringify(v)); } catch {} },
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
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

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
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>', minus: '<path d="M5 12h14"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  list: '<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>',
  brief: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  layers: '<path d="m12 3 9 4.5-9 4.5-9-4.5z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>',
  arrowR: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  pen: '<path d="M12 20h9"/><path d="M16.38 3.62a1 1 0 0 1 3 3L7.37 18.64a2 2 0 0 1-.86.5l-2.87.84a.5.5 0 0 1-.62-.62l.84-2.87a2 2 0 0 1 .5-.86z"/>',
};
const ic = (n, s = 16, w = 2, cls = '') => `<svg class="ico ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" stroke-width="${w}" aria-hidden="true">${P[n]}</svg>`;

/* =========================================================================
   Calendar. NSE trading days, Mon 1 Jun to Mon 30 Nov 2026, without the
   weekday holidays in that window that the demo shows (Muharram 26 Jun,
   Ganesh Chaturthi 14 Sep, Gandhi Jayanti 2 Oct, Dussehra 20 Oct).
   ========================================================================= */
const HOLIDAYS = new Set(['2026-06-26', '2026-09-14', '2026-10-02', '2026-10-20']);
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WDN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const CAL = (() => {
  const out = [];
  for (let t = Date.UTC(2026, 5, 1); t <= Date.UTC(2026, 10, 30); t += 864e5) {
    const dt = new Date(t), wd = dt.getUTCDay(), iso = dt.toISOString().slice(0, 10);
    if (wd === 0 || wd === 6 || HOLIDAYS.has(iso)) continue;
    out.push({ iso, mo: dt.getUTCMonth(), d: dt.getUTCDate(), wd });
  }
  return out;
})();
const calIdx = iso => CAL.findIndex(c => c.iso === iso);
const dShort = c => `${c.d} ${MON[c.mo]}`;
const dLong = c => `${WDN[c.wd]} ${c.d} ${MON[c.mo]}`;
const daysTo = (iso, exp) => Math.round((Date.parse(exp) - Date.parse(iso)) / 864e5);

/* Contract months. NSE monthly futures expire on the last Tuesday; MCX copper on the last day of the month. */
const MONTHS = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const EXPIRY = {
  NSE: { Jun: '2026-06-30', Jul: '2026-07-28', Aug: '2026-08-25', Sep: '2026-09-29', Oct: '2026-10-27', Nov: '2026-11-24', Dec: '2026-12-29' },
  MCX: { Jun: '2026-06-30', Jul: '2026-07-31', Aug: '2026-08-31', Sep: '2026-09-30', Oct: '2026-10-30', Nov: '2026-11-30', Dec: '2026-12-31' },
};
const nearMonth = (ex, iso) => MONTHS.find(m => EXPIRY[ex][m] >= iso) || 'Dec';
const monthAfter = (m, k = 1) => MONTHS[MONTHS.indexOf(m) + k];

/* The demo days: Wed 14 Oct (the Scalper prototypes' day) and the five trading days of expiry week. */
const DAYS = [['2026-10-14', 8], ['2026-10-19', 5], ['2026-10-21', 4], ['2026-10-22', 3], ['2026-10-23', 2], ['2026-10-26', 1], ['2026-10-27', 0]].map(([iso, e]) => {
  const i = calIdx(iso), c = CAL[i];
  return { iso, e, i, c, wd: WDN[c.wd], short: `${WDN[c.wd]} ${c.d}`, label: `${WDN[c.wd]} ${c.d} Oct`, tag: e ? `E-${e}` : 'Expiry' };
});
// the expiry-week strip, with Tue 20 Oct (Dussehra) closed
const WEEK = [{ e: 5, d: 'Mon 19' }, { hol: true, d: 'Tue 20' }, { e: 4, d: 'Wed 21' }, { e: 3, d: 'Thu 22' }, { e: 2, d: 'Fri 23' }, { e: 1, d: 'Mon 26' }, { e: 0, d: 'Tue 27' }];

/* =========================================================================
   Instruments. Each one gets a seeded daily price path, scaled so the spot
   price on Mon 19 Oct is `anchor`. A future trades at spot plus the cost of
   carry to its expiry (7.4% a year), so next month sits about 0.6% above.
   ========================================================================= */
function mulberry(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function gaussOf(r) { return () => { let u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }; }
const CARRY = .074;
const INST = {
  rel: { sym: 'RELIANCE', name: 'Reliance Industries', ex: 'NSE', kind: 'stock', anchor: 1436.3, vol: .012, drift: .0006, seed: 7, lot: 500, lotNext: 500,
    oi: [9, 27, 35, 46, 58, 73, 87], oiAvg: [8, 24, 32, 43, 55, 70, 88], past: [.62, .55, .58] },
  infy: { sym: 'INFY', name: 'Infosys', ex: 'NSE', kind: 'stock', anchor: 1486.0, vol: .013, drift: -.0003, seed: 23, lot: 400, lotNext: 500,
    oi: [7, 22, 31, 41, 54, 69, 85], oiAvg: [8, 25, 33, 44, 56, 71, 87], past: [.49, .53, .47] },
  sail: { sym: 'SAIL', name: 'Steel Authority of India', ex: 'NSE', kind: 'stock', anchor: 131.64, vol: .018, drift: .0002, seed: 37, lot: 4700, lotNext: 4700,
    oi: [6, 18, 26, 35, 47, 62, 80], oiAvg: [7, 22, 30, 41, 52, 67, 84], past: [.71, .66, .69] },
  nifty: { sym: 'NIFTY', name: 'Nifty 50 index', ex: 'NSE', kind: 'index', anchor: 22719.5, vol: .0072, drift: .0002, seed: 5, lot: 65, lotNext: 65,
    oi: [12, 31, 40, 52, 64, 78, 90], oiAvg: [10, 29, 38, 49, 61, 75, 89], past: [.61, .52, .56] },
  cu: { sym: 'COPPER', name: 'Copper, MCX', ex: 'MCX', kind: 'commodity', anchor: 882.25, vol: .011, drift: .0003, seed: 47, lot: 2500, lotNext: 2500, unit: 'kg',
    oi: [6, 24, 35, 48, 62, 76, 88], oiAvg: [7, 22, 33, 46, 60, 74, 87], past: [.58, .63, .60] },
};
const BAN = { normal: 62, near: 88, ban: 97 };   // SAIL's open interest as % of its market-wide position limit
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
  const k = I.anchor / c[calIdx('2026-10-19')];
  U[id] = { o: o.map(z => z * k), c: c.map(z => z * k), hi: hi.map(z => z * k), lo: lo.map(z => z * k), v };
}
const carryF = (id, i, m) => 1 + CARRY * Math.max(0, daysTo(CAL[i].iso, EXPIRY[INST[id].ex][m])) / 365;
function futBar(id, i, m) { const u = U[id], f = carryF(id, i, m); return { o: tk(u.o[i] * f), h: tk(u.hi[i] * f), l: tk(u.lo[i] * f), c: tk(u.c[i] * f) }; }
// a contract's volume: most of it while it is the near month, moving to the next month over its last sessions
function volOf(id, i, m) {
  const ex = INST[id].ex, near = nearMonth(ex, CAL[i].iso), base = U[id].v[i];
  const expI = CAL.findIndex(c => c.iso >= EXPIRY[ex][near]), left = expI - i;   // trading days to the near expiry
  const moved = clamp((6 - left) / 7, 0, .82);
  if (m === near) return base * (1 - moved);
  if (m === monthAfter(near)) return base * Math.max(.07, moved);
  return base * .02;
}

/* Quotes for a demo day: the October contract, the November contract and the gap between them. */
function quote(id, di = ST.day) {
  const i = DAYS[di].i, cur = futBar(id, i, 'Oct').c, nxt = futBar(id, i, 'Nov').c, pc = futBar(id, i - 1, 'Oct').c, pn = futBar(id, i - 1, 'Nov').c;
  const gap = Math.round((nxt - cur) * 100) / 100;
  // bid-ask: wide in the next month until volume moves, wider in the expiring month on its last day (in basis points)
  const bpsN = [6, 4, 3, 2, 1.4, 1, .7][di], bpsC = [.7, .7, .7, .7, 1, 1.4, 2.4][di];
  return { cur, nxt, gap, gapPct: gap / cur * 100, chg: cur - pc, chgPct: (cur - pc) / pc * 100, chgN: nxt - pn, chgNPct: (nxt - pn) / pn * 100,
    baN: Math.max(.05, tk(nxt * bpsN / 1e4)), baC: Math.max(.05, tk(cur * bpsC / 1e4)) };
}

/* =========================================================================
   Margin. Sahi's FAQ for stock F&O held into expiry week, collected by 9 am:
   E-4 10%, E-3 25%, E-2 45% of the base (the higher of VaR + ELM or 20% of
   contract value), E-1 50% and expiry day 100% of contract value. In this
   demo normal margin is 20% for stock futures, 12% for Nifty and 10% for
   copper, and the delivery steps are read as the margin to hold that day.
   ========================================================================= */
const MARGIN = { stock: .20, index: .12, commodity: .10 };
function marginOn(I, cv, e) {
  const base = cv * MARGIN[I.kind];
  if (I.kind !== 'stock' || e >= 5) return base;
  return e === 4 ? base * 1.10 : e === 3 ? base * 1.25 : e === 2 ? base * 1.45 : e === 1 ? cv * .50 : cv;
}
const FUNDS = { enough: 40e5, short: 20e5 };

/* Charges for the two legs of a roll (estimates). Sahi brokerage: ₹10 or 0.02% per order, whichever is lower.
   STT 0.05% on the futures sell side (from 1 Apr 2026); CTT 0.01% on the sell side for MCX non-agri; exchange
   ₹173 a crore on NSE futures (₹210 on MCX); SEBI ₹10 a crore; stamp duty 0.002% on the buy side; GST 18%. */
function charges(I, sellVal, buyVal) {
  const mcx = I.ex === 'MCX';
  const brok = Math.min(10, sellVal * .0002) + Math.min(10, buyVal * .0002);
  const tax = sellVal * (mcx ? .0001 : .0005);
  const exch = (sellVal + buyVal) * (mcx ? .0000210 : .0000173);
  const sebi = (sellVal + buyVal) * 1e-6;
  const stamp = buyVal * .00002;
  const gst = (brok + exch + sebi) * .18;
  return { brok, tax, exch, sebi, stamp, gst, total: brok + tax + exch + sebi + stamp + gst, taxName: mcx ? 'CTT' : 'STT' };
}

/* =========================================================================
   Positions (sample). Each has the orders that should follow it to Nov.
   ========================================================================= */
const POS0 = [
  { id: 'rel', side: 1, lots: 2, avg: 1402.30, opened: '29 Sep', orders: [{ t: 'sl', n: 'Stop loss GTT', p: 1380 }, { t: 'tg', n: 'Target GTT', p: 1520 }, { t: 'al', n: 'Price alert', p: 1460 }] },
  { id: 'infy', side: 1, lots: 3, avg: 1512.00, opened: '6 Oct', orders: [{ t: 'sl', n: 'Stop loss GTT', p: 1455 }] },
  { id: 'sail', side: -1, lots: 1, avg: 128.40, opened: '9 Oct', orders: [{ t: 'al', n: 'Price alert', p: 136 }] },
  { id: 'nifty', side: -1, lots: 2, avg: 22815.00, opened: '1 Oct', orders: [{ t: 'sl', n: 'Stop loss GTT', p: 23010 }] },
  { id: 'cu', side: 1, lots: 1, avg: 878.50, opened: '12 Oct', orders: [] },
];
const posOf = id => POS0.find(p => p.id === id);
const expiryOf = I => I.ex === 'MCX' ? 'Fri 30 Oct' : 'Tue 27 Oct';
const contractName = (I, m) => `${I.sym} ${m.toUpperCase()} FUT`;
const tradingSym = (I, m) => `${I.sym}26${m.toUpperCase()}FUT`;

/* =========================================================================
   Session state
   ========================================================================= */
const FRAMES = {
  ref: { w: 412, h: 915, sat: 48, sab: 12, label: 'Android 412 × 915' },
  small: { w: 360, h: 800, sat: 36, sab: 12, label: 'Android 360 × 800' },
  iphone: { w: 390, h: 844, sat: 47, sab: 34, label: 'iPhone 390 × 844' },
  max: { w: 430, h: 932, sat: 59, sab: 34, label: 'iPhone 430 × 932' },
};
const ST0 = { day: 1, funds: 'short', outcome: 'fill', route: 'spread', ban: 'near', chart: 'concept', tab: 'positions', quick: true, expanded: 'rel', frame: 'ref',
  rolled: {}, exited: {}, orders: [], pending: [], watchSep: 'expired', reminders: {}, banAlert: false };
const ST = Object.assign(JSON.parse(JSON.stringify(ST0)), store.get('state', {}));
const save = () => store.set('state', ST);

/* A position as the app shows it on the demo day, before or after its roll. */
function view(id) {
  const p = posOf(id), I = INST[id], q = quote(id), d = DAYS[ST.day], r = ST.rolled[id];
  if (r) {
    const ltp = q.nxt, unreal = (ltp - r.avg) * p.side * r.qty;
    return { id, p, I, q, side: p.side, month: 'Nov', qty: r.qty, lots: r.lots, avg: r.avg, ltp, chg: q.chgN, unreal, booked: r.booked,
      pnl: r.oneLine ? r.booked + unreal : unreal, margin: marginOn(I, ltp * r.qty, 99), rolled: r };
  }
  const qty = p.lots * I.lot, ltp = q.cur, pnl = (ltp - p.avg) * p.side * qty;
  return { id, p, I, q, side: p.side, month: 'Oct', qty, lots: p.lots, avg: p.avg, ltp, chg: q.chg, unreal: pnl, booked: 0, pnl, margin: marginOn(I, ltp * qty, d.e), rolled: null };
}
const views = () => POS0.filter(p => !ST.exited[p.id]).map(p => view(p.id));
const usedMargin = () => views().reduce((a, v) => a + v.margin, 0);
const freeFunds = () => FUNDS[ST.funds] - usedMargin();
// extra margin the unrolled stock futures need by the next step that matters (Mon 26 Oct, or tomorrow on E-1)
function extraMargin() {
  const e = DAYS[ST.day].e, to = e >= 2 ? 1 : 0;
  if (e === 0) return 0;
  return views().filter(v => !v.rolled && v.I.kind === 'stock').reduce((a, v) => a + Math.max(0, marginOn(v.I, v.ltp * v.qty, to) - v.margin), 0);
}
const banState = () => ST.ban;
const canRollState = id => id === 'sail' && ST.ban === 'ban' ? 'ban' : 'ok';
