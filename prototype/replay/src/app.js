'use strict';
/* Sahi Replay prototype. Real Kite 1-minute data for Tue 13 Oct 2026 is in MKT (injected by build.py).
   Trades, answers, voice transcripts and past days are sample data. Sections:
   1 utils · 2 market data · 3 trades · 4 chart · 5 state · 6 screens · 7 Kyro empty · 8 Replay chat
   9 full-screen chart · 10 sheets · 11 summary, patterns, history, settings · 12 demo rail · 13 boot */

/* ---------- 1. utils ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms) => new Promise((r) => setTimeout(r, RM ? Math.min(ms, 120) : ms));
const inr = (v, sign = true) => { const a = Math.round(Math.abs(v)).toLocaleString('en-IN'); return (sign ? (v < 0 ? '−' : '+') : (v < 0 ? '−' : '')) + '₹' + a; };
const px = (v) => '₹' + v.toFixed(2).replace(/\.00$/, '');
const tm = (m, sec) => { const t = 9 * 60 + 15 + Math.floor(m); let hh = Math.floor(t / 60), mm = t % 60; const ap = hh >= 12 ? 'pm' : 'am'; if (hh > 12) hh -= 12; return hh + ':' + String(mm).padStart(2, '0') + (sec ? ':' + sec : '') + ' ' + ap; };
const M = (hhmm) => { const [a, b] = hhmm.split(':').map(Number); return a * 60 + b - 555; };
const dur = (mins) => mins < 60 ? Math.round(mins) + ' min' : Math.floor(mins / 60) + ' h ' + Math.round(mins % 60) + ' min';
const ICON = {
  dots: '<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="19" r="1.4" fill="currentColor"/></svg>',
  hand: '<svg viewBox="0 0 24 24"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1V4.5a1.5 1.5 0 0 1 3 0V11m0-.5V6.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.6a6 6 0 0 1-4.9-2.6L3.2 15a1.6 1.6 0 0 1 2.5-2L9 16"/></svg>',
  newchat: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 4.5 16.8L21 21l-1.2-4.4A9 9 0 0 0 12 3z"/><path d="M12 8v8M8 12h8"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  arrow: '<svg viewBox="0 0 24 24"><path d="M7 7h8a4 4 0 0 1 0 8H5m0 0l3-3m-3 3l3 3"/></svg>',
  list: '<svg viewBox="0 0 24 24"><path d="M5 5v9a3 3 0 0 0 3 3h3m-3 0l3-3m-3 3l3 3M14 7h6M14 12h6M14 17h6"/></svg>',
  bars: '<svg viewBox="0 0 24 24"><path d="M5 20V11M12 20V5M19 20v-7"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>',
  send: '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  pencil: '<svg viewBox="0 0 24 24"><path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/></svg>',
  expand: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>',
  undo: '<svg viewBox="0 0 24 24"><path d="M9 7L4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 0 12h-2" transform="translate(0 -6)"/></svg>',
  up: '<svg viewBox="0 0 24 24"><path d="M7 10h3V4h4v6h3l-5 0zM5 21h14l-1-8H9l-2-3H6z"/></svg>',
  thumbup: '<svg viewBox="0 0 24 24"><path d="M7 11v9H4v-9zM7 11l4-7a2 2 0 0 1 3 2l-1 4h6a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 17.8 20H7"/></svg>',
  thumbdn: '<svg viewBox="0 0 24 24" style="transform:rotate(180deg)"><path d="M7 11v9H4v-9zM7 11l4-7a2 2 0 0 1 3 2l-1 4h6a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 17.8 20H7"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>',
  hand2: '<svg viewBox="0 0 24 24"><path d="M5 12h4l2-4 3 8 2-4h3"/></svg>',
};
const LOGO = '<svg class="logo" viewBox="0 0 32 32" aria-hidden="true"><g fill="#e8338a"><path d="M16 2l1.6 9.2L16 14l-1.6-2.8z"/><path d="M16 30l-1.6-9.2L16 18l1.6 2.8z"/><path d="M2 16l9.2-1.6L14 16l-2.8 1.6z"/><path d="M30 16l-9.2 1.6L18 16l2.8-1.6z"/><circle cx="7.5" cy="8" r="1.6"/><circle cx="24.5" cy="24" r="1.6"/><circle cx="25" cy="7.5" r="1"/><circle cx="7" cy="24.5" r="1"/></g></svg>';
const AV = LOGO.replace('class="logo"', 'class="av"');
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }
function say(msg) { $('#sr').textContent = msg; }
function log(ev, extra) { const line = ev + (extra ? ' ' + JSON.stringify(extra) : ''); const el = $('#evlog'); if (el) { el.textContent = line + '\n' + el.textContent; } }
function haptic() { try { navigator.vibrate && navigator.vibrate(12); } catch (e) { /* not supported */ } }

/* ---------- 2. market data ---------- */
const SER = { N: MKT.NIFTY, CE: MKT.CE, PE: MKT.PE };
const byMin = {};
for (const k in SER) { byMin[k] = {}; for (const r of SER[k]) byMin[k][r[0]] = r; }
const at = (k, m) => { for (let i = m; i >= 0; i--) if (byMin[k][i]) return byMin[k][i]; return SER[k][0]; };
function agg(k, tf, upto) {
  const out = []; let cur = null;
  for (const r of SER[k]) {
    if (r[0] > upto) break;
    const b = Math.floor(r[0] / tf) * tf;
    if (!cur || cur.t !== b) { cur = { t: b, o: r[1], h: r[2], l: r[3], c: r[4], v: r[5] }; out.push(cur); }
    else { cur.h = Math.max(cur.h, r[2]); cur.l = Math.min(cur.l, r[3]); cur.c = r[4]; cur.v += r[5]; }
  }
  return out;
}
function ema(cs, n) { const k = 2 / (n + 1); let e = null; return cs.map((c) => (e = e === null ? c.c : c.c * k + e * (1 - k))); }

/* ---------- 3. trades (sample orders on real prices) ---------- */
const LOT = 65;
const OPT = { CE: 'NIFTY 19 OCT 22500 CE', PE: 'NIFTY 19 OCT 22500 PE' };
const TRADES = [
  { id: 1, k: 'CE', lots: 2, entry: M('09:27'), sec: '14', sl0: 165, moves: [], exitAt: M('09:49'),
    nifty: { tf: 1, ema: 20, h: [{ p: 22450, label: 'Opening range high' }], t: [] }, opt: { tf: 1, ema: 9 } },
  { id: 2, k: 'CE', lots: 2, entry: M('10:20'), sec: '41', sl0: 212, moves: [[M('10:27'), 205], [M('10:32'), 198], [M('10:37'), 182]], exitAt: M('11:12'),
    nifty: { tf: 3, ema: 20, h: [{ p: 22540, label: 'Support' }], t: [] }, opt: { tf: 1, ema: 9 } },
  { id: 3, k: 'PE', lots: 4, entry: null, sec: '05', sl0: 127, moves: [], exitAt: M('11:45'),
    nifty: { tf: 3, ema: 20, h: [], t: [{ t1: M('10:03'), p1: 22578, t2: M('10:57'), p2: 22516 }] }, opt: { tf: 1, ema: 9 } },
  { id: 4, k: 'CE', lots: 2, entry: M('13:27'), sec: '52', sl0: null, moves: [], exitAt: M('14:07'),
    nifty: { tf: 5, ema: 20, h: [{ p: 22560, label: 'Range top' }], t: [] }, opt: { tf: 1, ema: 20 } },
  { id: 5, k: 'CE', lots: 3, entry: M('14:27'), sec: '09', sl0: 222, moves: [[M('14:36'), 255], [M('14:46'), 280]], exitAt: M('14:56'),
    nifty: { tf: 5, ema: 20, h: [{ p: 22560, label: 'Range top' }, { p: 22480, label: 'Range low' }], t: [] }, opt: { tf: 1, ema: 9 } },
];
// fills: entry at the entry minute's close; SL exits at the SL price in the first minute whose low reaches it.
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
  T.slBroken = T.sl0 === null || T.movesAway > 0;
}
TRADES.forEach((T, i) => settle(T, TRADES[i - 1]));
// simulated speech-to-text: what each trader "said" in this sample
const VOICE = {
  1: { entry: 'Nifty ne opening range ka high tod diya tha, 22,450 ke upar close aaya aur call mein volume badh raha tha', exit: 'Target 225 ke paas rakha tha, wahan profit book kar liya' },
  2: { entry: 'Nifty 22,540 support pe aa gaya tha, laga bounce aayega, EMA ke paas bhi tha', sl: 'Loss mein tha toh socha thoda space de deta hoon, wapas aa jayega', exit: 'SL hit ho gaya, bahut der ho chuki thi' },
  3: { entry: 'Pichla loss cover karna tha, Nifty gir raha tha toh put le liya, gut feeling thi', exit: 'SL lag gaya' },
  4: { entry: 'EMA 20 pe pullback tha aur higher low bana tha', exit: 'Do baje ke baad momentum slow laga, nikal gaya' },
  5: { entry: 'Teen ghante ki range 22,560 pe toot rahi thi, breakout pe entry li', sl: 'Profit mein tha toh SL trail karta gaya', exit: 'Bahut chal chuka tha, 3 baje se pehle profit lock kiya' },
};
const TAGS = [
  ['trend', /trend|breakout|break|\btod|toot|range|opening (range|high)|high (toota|tod|break)/i, 'Breakout'],
  ['support', /support|bounce|level|22,?5[0-9]0/i, 'Support bounce'],
  ['niftyfall', /nifty.*(gir|fall|down|neeche)|(gir|fall).*nifty/i, 'Nifty falling'],
  ['volume', /volume|vol\b/i, 'Volume'],
  ['ema', /ema|pullback|moving average/i, 'EMA pullback'],
  ['gut', /gut|feel|laga|felt|andaza/i, 'Gut feeling'],
  ['recover', /loss cover|recover|cover karna|wapas laana/i, 'Recover a loss'],
  ['news', /news|result|rbi/i, 'News'],
];
function tagsOf(text) { return TAGS.map((t) => { const m = (text || '').match(t[1]); return m ? [t[0], m.index] : null; }).filter(Boolean).sort((a, b) => a[1] - b[1]).map((x) => x[0]); }
function clauses(text) {
  return (text || '').split(/,|\.|;| aur | and | but | kyunki | because | toh /i).map((s) => s.trim()).filter((s) => s.length > 3)
    .slice(0, 3).map((s) => s.split(/\s+/).slice(0, 6).join(' '));
}

/* ---------- 4. chart ---------- */
const COL = { up: '#22b07d', dn: '#f0524f', grid: '#232328', ax: '#7b7b84', ema: '#f3b13c', ema2: '#7aa7ff', draw: '#9ad1ff', sl: '#f3b13c', entry: '#3d8bff', exit: '#e8338a' };
function paneCfg(T, which, state) {
  const isN = which === 'n';
  const k = isN ? 'N' : T.k; const tf = isN ? T.nifty.tf : T.opt.tf;
  const endMin = state === 'hidden' ? T.entry : Math.min(374, T.exit + 3 * tf);
  const cs = agg(k, tf, endMin);
  const ei = cs.findIndex((c) => c.t === Math.floor(T.entry / tf) * tf);
  const back = isN ? 40 : 45;
  const i0 = Math.max(0, ei - back);
  const i1 = cs.length - 1;
  const slots = state === 'hidden' ? (i1 - i0 + 1) + Math.max(10, Math.round((ei - i0 + 1) * 0.6)) : (i1 - i0 + 1) + 2;
  return { k, tf, cs, i0, i1, slots, ei, isN, state, T, ema: isN ? T.nifty.ema : T.opt.ema };
}
function drawPane(ctx, box, cfg, strokes) {
  const { cs, i0, i1, slots, tf, isN, state, T } = cfg;
  const L = box.x, R = box.x + box.w - 44, Tp = box.y + 18, B = box.y + box.h - (isN ? 14 : 16);
  const volH = isN ? 0 : (B - Tp) * 0.16;
  const pB = B - volH;
  const vis = cs.slice(i0, i1 + 1);
  let lo = Math.min(...vis.map((c) => c.l)), hi = Math.max(...vis.map((c) => c.h));
  const extra = [];
  if (isN) { T.nifty.h.forEach((x) => extra.push(x.p)); }
  else { if (state !== 'hidden') { T.slPath.forEach((s) => extra.push(s[1])); extra.push(T.xp); } else if (T.sl0) extra.push(T.sl0); }
  extra.forEach((p) => { if (p > lo - (hi - lo) * 0.6 && p < hi + (hi - lo) * 0.6) { lo = Math.min(lo, p); hi = Math.max(hi, p); } });
  const pad = (hi - lo) * 0.08 || 1; lo -= pad; hi += pad;
  const w = (R - L) / slots;
  const t2x = (t) => L + ((t - cs[i0].t) / tf + 0.5) * w;
  const x2t = (x) => cs[i0].t + ((x - L) / w - 0.5) * tf;
  const p2y = (p) => Tp + (hi - p) / (hi - lo) * (pB - Tp);
  const y2p = (y) => hi - (y - Tp) / (pB - Tp) * (hi - lo);
  ctx.save(); ctx.beginPath(); ctx.rect(box.x, box.y, box.w, box.h); ctx.clip();
  // grid and price axis
  ctx.font = '500 9.5px SahiSans, sans-serif'; ctx.textBaseline = 'middle';
  const step = niceStep((hi - lo) / 4);
  for (let p = Math.ceil(lo / step) * step; p < hi; p += step) {
    const y = p2y(p); ctx.strokeStyle = COL.grid; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(R, y); ctx.stroke();
    ctx.fillStyle = COL.ax; ctx.textAlign = 'left'; ctx.fillText(isN ? p.toLocaleString('en-IN') : p.toFixed(step < 1 ? 1 : 0), R + 5, y);
  }
  // time labels
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  const every = Math.max(1, Math.ceil(slots / 4));
  for (let i = i0; i <= i1; i += every) { const c = cs[i]; if (!c) continue; ctx.fillStyle = COL.ax; ctx.fillText(tm(c.t).replace(/ (am|pm)/, ''), t2x(c.t), box.y + box.h - 3); }
  // hatch after entry (hidden state)
  if (state === 'hidden') {
    const hx = t2x(cs[i1].t) + w * 0.5 + 1;
    ctx.save(); ctx.beginPath(); ctx.rect(hx, box.y, R - hx, box.h); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,.025)'; ctx.fillRect(hx, box.y, R - hx, box.h);
    ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 1;
    for (let x = hx - box.h; x < R; x += 7) { ctx.beginPath(); ctx.moveTo(x, box.y + box.h); ctx.lineTo(x + box.h, box.y); ctx.stroke(); }
    ctx.restore();
    if (!isN) {
      ctx.fillStyle = '#b9b9c0'; ctx.font = '500 10.5px SahiSans, sans-serif'; ctx.textAlign = 'center';
      const cx = (hx + R) / 2; const lines = ['Rest of the trade', 'shows after', 'you answer'];
      lines.forEach((s, j) => ctx.fillText(s, cx, (Tp + pB) / 2 - 12 + j * 13));
    }
  }
  // volume
  if (!isN) {
    const vmax = Math.max(...vis.map((c) => c.v)) || 1;
    vis.forEach((c) => { const x = t2x(c.t); const vh = c.v / vmax * (volH - 3); ctx.fillStyle = c.c >= c.o ? 'rgba(34,176,125,.35)' : 'rgba(240,82,79,.35)'; ctx.fillRect(x - w * 0.35, B - vh, Math.max(1, w * 0.7), vh); });
  }
  // trader's own chart drawings (saved chart state)
  if (isN) {
    T.nifty.h.forEach((d) => { const y = p2y(d.p); if (y < Tp - 2 || y > pB + 2) return; ctx.strokeStyle = COL.draw; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(R, y); ctx.stroke(); ctx.fillStyle = COL.draw; ctx.font = '500 9.5px SahiSans, sans-serif'; ctx.textAlign = 'left'; ctx.fillText(d.label + ' ' + d.p.toLocaleString('en-IN'), L + 4, y - 4); });
    T.nifty.t.forEach((d) => { ctx.strokeStyle = COL.draw; ctx.lineWidth = 1.2; ctx.beginPath(); const s = (d.p2 - d.p1) / (d.t2 - d.t1); const tA = cs[i0].t, tB = cs[i1].t + tf * 3; ctx.moveTo(t2x(Math.max(tA, d.t1)), p2y(d.p1 + s * (Math.max(tA, d.t1) - d.t1))); ctx.lineTo(t2x(tB), p2y(d.p1 + s * (tB - d.t1))); ctx.stroke(); });
  }
  // EMA
  const e = ema(cs, cfg.ema);
  ctx.strokeStyle = COL.ema; ctx.lineWidth = 1.3; ctx.beginPath();
  for (let i = i0; i <= i1; i++) { const x = t2x(cs[i].t), y = p2y(e[i]); i === i0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
  ctx.stroke();
  // candles
  vis.forEach((c) => {
    const x = t2x(c.t); const up = c.c >= c.o; ctx.strokeStyle = ctx.fillStyle = up ? COL.up : COL.dn;
    ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(Math.round(x) + .5, p2y(c.h)); ctx.lineTo(Math.round(x) + .5, p2y(c.l)); ctx.stroke();
    const y1 = p2y(Math.max(c.o, c.c)), y2 = p2y(Math.min(c.o, c.c)); ctx.fillRect(x - Math.max(.5, w * 0.34), y1, Math.max(1, w * 0.68), Math.max(1, y2 - y1));
  });
  // entry / exit
  const vline = (t, col) => { const x = t2x(Math.floor(t / tf) * tf); ctx.strokeStyle = col; ctx.setLineDash([3, 3]); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, Tp - 6); ctx.lineTo(x, B); ctx.stroke(); ctx.setLineDash([]); };
  if (isN) { vline(T.entry, COL.entry); if (state !== 'hidden') vline(T.exit, COL.exit); }
  else {
    if (state !== 'hidden' && T.slPath.length) {
      ctx.strokeStyle = COL.sl; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.3; ctx.beginPath();
      T.slPath.forEach((s, j) => { const xa = t2x(s[0]); const xb = t2x(j + 1 < T.slPath.length ? T.slPath[j + 1][0] : T.exit); const y = p2y(s[1]); if (j) ctx.lineTo(xa, y); else ctx.moveTo(xa, y); ctx.lineTo(xb, y); });
      ctx.stroke(); ctx.setLineDash([]);
      T.slPath.slice(1).forEach((s, j) => { const x = t2x(s[0]), y = p2y(s[1]); ctx.fillStyle = COL.sl; ctx.beginPath(); ctx.arc(x, y, 6.5, 0, 7); ctx.fill(); ctx.fillStyle = '#000'; ctx.font = '700 9px SahiSans, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(j + 1), x, y + .5); ctx.textBaseline = 'alphabetic'; });
      ctx.fillStyle = COL.sl; ctx.font = '600 9.5px SahiSans, sans-serif'; ctx.textAlign = 'left'; ctx.fillText('SL ' + T.slPath[0][1], t2x(T.entry) + 4, p2y(T.slPath[0][1]) + 11);
    }
    marker(ctx, t2x(T.entry), p2y(T.ep), 'buy', 'Buy ' + T.ep.toFixed(1));
    if (state !== 'hidden') marker(ctx, t2x(T.exit), p2y(T.xp), 'sell', (T.exitType === 'sl' ? 'SL ' : 'Exit ') + T.xp.toFixed(1));
  }
  // live strokes from the pencil
  (strokes || []).filter((s) => s.pane === (isN ? 'n' : 'o')).forEach((s) => {
    ctx.strokeStyle = s.col; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
    s.pts.forEach((p, j) => { const x = t2x(p[0]), y = p2y(p[1]); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke();
  });
  // pane title
  ctx.fillStyle = '#d6d6db'; ctx.font = '600 10.5px SahiSans, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  const title = (isN ? 'NIFTY 50' : OPT[T.k]) + ' · ' + tf + 'm';
  ctx.fillText(title, L + 4, box.y + 12);
  const tw = ctx.measureText(title).width; ctx.fillStyle = COL.ema; ctx.font = '500 9.5px SahiSans, sans-serif';
  ctx.fillText('EMA ' + cfg.ema + (isN ? '' : ' · Vol'), L + 10 + tw, box.y + 12);
  ctx.restore();
  return { box: { L, R, Tp, B: pB, x: box.x, y: box.y, w: box.w, h: box.h }, t2x, x2t, p2y, y2p, isN };
}
function marker(ctx, x, y, type, label) {
  const col = type === 'buy' ? COL.entry : COL.exit; ctx.fillStyle = col; ctx.beginPath();
  if (type === 'buy') { ctx.moveTo(x, y + 3); ctx.lineTo(x - 5, y + 11); ctx.lineTo(x + 5, y + 11); }
  else { ctx.moveTo(x, y - 3); ctx.lineTo(x - 5, y - 11); ctx.lineTo(x + 5, y - 11); }
  ctx.fill(); ctx.font = '600 9.5px SahiSans, sans-serif'; ctx.textAlign = 'center';
  const ty = type === 'buy' ? y + 22 : y - 15; const tw = ctx.measureText(label).width + 8;
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x - tw / 2, ty - 10, tw, 13, 3) : ctx.rect(x - tw / 2, ty - 10, tw, 13); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.fillText(label, x, ty);
}
function niceStep(raw) { const p = Math.pow(10, Math.floor(Math.log10(raw))); const n = raw / p; return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * p; }
function drawTrade(canvas, T, state, strokes) {
  const r = canvas.getBoundingClientRect(); const dpr = Math.min(3, devicePixelRatio || 1);
  const W = Math.max(200, r.width), H = Math.max(160, r.height);
  canvas.width = W * dpr; canvas.height = H * dpr; const ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = '#121214'; ctx.fillRect(0, 0, W, H);
  const nh = Math.round(H * 0.4);
  const a = drawPane(ctx, { x: 0, y: 0, w: W, h: nh }, paneCfg(T, 'n', state), strokes);
  ctx.fillStyle = '#26262b'; ctx.fillRect(0, nh, W, 1);
  const b = drawPane(ctx, { x: 0, y: nh + 1, w: W, h: H - nh - 1 }, paneCfg(T, 'o', state), strokes);
  return [a, b];
}
function thumb(canvas, T) {
  const dpr = Math.min(3, devicePixelRatio || 1); const W = 40, H = 40; canvas.width = W * dpr; canvas.height = H * dpr;
  const ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = '#101012'; ctx.fillRect(0, 0, W, H);
  const line = (k, tf, y0, y1, col) => { const cs = agg(k, tf, T.entry).slice(-30); const lo = Math.min(...cs.map((c) => c.l)), hi = Math.max(...cs.map((c) => c.h)); ctx.strokeStyle = col; ctx.lineWidth = 1.4; ctx.beginPath(); cs.forEach((c, i) => { const x = 3 + i / (cs.length - 1) * (W - 6); const y = y1 - (c.c - lo) / (hi - lo || 1) * (y1 - y0); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); };
  line('N', 1, 4, 17, '#9ad1ff'); ctx.fillStyle = '#ffffff22'; ctx.fillRect(0, 20, W, 1); line(T.k, 1, 24, 37, '#22b07d');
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
const KEY = 'sahi-replay-v1';
const fresh = () => ({ clock: 'after13', msgs: [], cur: 0, step: 'none', ans: {}, done: false, settings: { replay: true, push: true }, micAsked: false, micDenied: false, simMic: false, opened: false, deleted: false, fb: {}, drafts: {} });
let S = fresh();
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(fresh(), JSON.parse(raw)); } catch (e) { /* storage blocked: run in memory */ }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }
const C = () => CLOCKS[S.clock];
const marketOpen = () => C().min >= 0 && C().min < 375;
const replayWindow = () => C().day === 13 && C().min >= 375; // today's Replay is live
const replayReady = () => replayWindow() && C().min >= 390;
const replayClosed = () => C().day === 14; // 9:00 am next day passed
const audio = {}; // trade-question -> object URL (not persisted)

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
function navBar(title) { return `<div class="nav"><button class="ib" data-back aria-label="Back">${ICON.back}</button><b>${esc(title)}</b></div>`; }
document.addEventListener('click', (e) => { if (e.target.closest('[data-back]')) back(); });

/* ---------- 7. Kyro empty state (KY-S1) ---------- */
function kyro() {
  const el = h(`<section aria-label="Kyro"><div class="khead">${LOGO}<div class="ttl"><b>Kyro</b></div>
    <button class="ib" id="kmenu" aria-label="More" aria-haspopup="menu">${ICON.dots}</button><button class="ib" aria-label="Discipline">${ICON.hand}</button><button class="ib" aria-label="New chat">${ICON.newchat}</button><button class="ib" aria-label="Close Kyro">${ICON.x}</button></div>
    <div class="kempty"><div class="dots"></div><div class="starters" id="starters"></div></div>
    <div class="composer"><div class="cbox"><button class="cbtn" aria-label="Attach">${ICON.plus}</button><textarea rows="1" placeholder="काइरो से पूछें" aria-label="Ask Kyro"></textarea></div><div class="disc">AI generated information should be double-checked. <u>T&amp;Cs Apply</u>.</div></div></section>`);
  el._onback = () => renderStarters(el);
  el._onshow = () => renderStarters(el);
  $('#kmenu', el).onclick = (e) => { e.stopPropagation(); openMenu(); };
  $('textarea', el).addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); toast("Kyro's general chat isn't part of this prototype"); } });
  return el;
}
function renderStarters(el) {
  const box = $('#starters', el); box.innerHTML = '';
  const done = TRADES.filter((T) => isDone(T.id)).length;
  if (S.settings.replay && replayWindow()) {
    const prep = !replayReady();
    const sub = prep ? 'Getting your charts ready' : S.done ? 'Done · see summary' : done ? `${done} of ${TRADES.length} done · continue` : `${TRADES.length} trades · about 4 min`;
    const b = h(`<button class="starter replay" ${prep ? 'aria-disabled="true"' : ''}><span class="si"><canvas class="thumbs ${prep ? 'shimmer' : ''}" width="40" height="40" aria-hidden="true"></canvas>${!S.opened && !prep ? '<i class="badge"></i>' : ''}</span><span class="st">Replay today's trades<small>${sub}</small></span></button>`);
    if (!prep) thumb($('canvas', b), TRADES[0]);
    b.onclick = () => openReplay('starter');
    box.appendChild(b);
  }
  if (S.settings.replay && !S.deleted) {
    const best = bestReason(patternTrades('week'));
    const b = h(`<button class="starter"><span class="si">${ICON.bars}</span><span class="st">Your patterns${best ? `<small>${esc(best)}</small>` : ''}</span></button>`);
    b.onclick = () => openPatterns('starter'); box.appendChild(b);
  }
  [['Review my scalping trades', ICON.arrow], ['Manage my discipline Signals', ICON.arrow], ['Quiz me on scalping discipline', ICON.arrow], ['More Suggestions', ICON.list]].forEach(([t, i]) => {
    const b = h(`<button class="starter"><span class="si">${i}</span><span class="st">${t}</span></button>`); b.onclick = () => toast('Existing Kyro starter: not part of this prototype'); box.appendChild(b);
  });
}
function openMenu() {
  const m = $('#menu'); m.innerHTML = '';
  [['Replay history', () => openHistory()], ['Your patterns', () => openPatterns('menu')], ['Replay settings', () => openSettings()]].forEach(([t, f]) => { const b = h(`<button role="menuitem">${t}</button>`); b.onclick = () => { closeMenu(); f(); }; m.appendChild(b); });
  m.classList.add('on'); setTimeout(() => document.addEventListener('click', closeMenu, { once: true }), 0); m.firstChild.focus();
}
function closeMenu() { $('#menu').classList.remove('on'); }

/* ---------- 8. Replay chat (S1, C1 to C7) ---------- */
let chat = null; // current S1 element
const isDone = (id) => { const a = S.ans[id]; return a && a.exitDone; };
function openReplay(source, readOnly) {
  log('replay_opened', { source, readOnly: !!readOnly });
  S.opened = true; save();
  const ro = readOnly || replayClosed();
  const el = h(`<section aria-label="Replay"><div class="khead">${LOGO}<div class="ttl"><b>Kyro</b><small>Replay · Tue, 13 Oct</small></div><button class="ib" aria-label="More" id="cmenu">${ICON.dots}</button><button class="ib" data-close aria-label="Close Replay">${ICON.x}</button></div>
    <div class="prog" id="prog"></div><div class="thread" id="thread" aria-live="polite"></div><div class="qr" id="qr"></div><div id="cfoot"></div></section>`);
  chat = el; el._ro = ro;
  $('[data-close]', el).onclick = () => { back(); chat = null; };
  $('#cmenu', el).onclick = (e) => { e.stopPropagation(); openMenu(); };
  show(el, 'push');
  renderThread();
  if (marketOpen() && C().day === 13) { $('#cfoot', el).innerHTML = ''; addTemp(`<p>Replay opens after 3:30 pm.</p>`); setQR([['See past days', () => openHistory()]]); return; }
  if (ro) {
    if (!S.msgs.length) { addTemp(`<p>Tuesday's Replay closed at 9:00 am. You didn't replay that day, so there are no answers to show.</p>`); setQR([['See past days', () => openHistory()]]); }
    renderFoot(); return;
  }
  renderFoot();
  if (!S.msgs.length) intro();
  else resumeQR();
}
function renderFoot() {
  const f = $('#cfoot', chat); if (!f) return;
  if (chat._ro) { f.innerHTML = '<div class="readonly-bar">Replay closed for this day. Answers are saved.</div>'; return; }
  f.innerHTML = `${!navigator.onLine ? '<div class="banner">You\'re offline. Typing and drawing still work and will send when you\'re back. Voice needs a connection.</div>' : ''}
  <div class="composer"><div id="hintoff"></div><div class="cbox"><button class="cbtn" aria-label="Attach">${ICON.plus}</button><textarea id="ta" rows="1" placeholder="Type, speak or draw your answer" aria-label="Your answer"></textarea><button class="cbtn mic" id="mic" aria-label="Record a voice answer">${ICON.mic}</button></div><div class="disc">AI generated information should be double-checked. <u>T&amp;Cs Apply</u>.</div></div>`;
  const ta = $('#ta', f), mic = $('#mic', f);
  const sync = () => { ta.style.height = 'auto'; ta.style.height = Math.min(110, ta.scrollHeight) + 'px'; const has = ta.value.trim().length > 0; mic.classList.toggle('send', has); mic.innerHTML = has ? ICON.send : ICON.mic; mic.setAttribute('aria-label', has ? 'Send' : 'Record a voice answer'); };
  ta.addEventListener('input', sync);
  ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !('ontouchstart' in window)) { e.preventDefault(); sendText(); } });
  const sendText = () => { const v = ta.value.trim(); if (!v) return; ta.value = ''; sync(); typed(v); };
  // tap: open the recorder; hold: walkie-talkie (release sends)
  let holdT = null, holding = false;
  mic.addEventListener('pointerdown', (e) => { if (mic.classList.contains('send')) return; holdT = setTimeout(() => { holding = true; haptic(); voiceFlow(true); }, 320); });
  mic.addEventListener('pointerup', () => { clearTimeout(holdT); if (holding) { holding = false; mic._held = Date.now(); recorder && recorder.finish(); } });
  mic.addEventListener('pointerleave', () => { clearTimeout(holdT); });
  mic.addEventListener('click', (e) => { if (mic.classList.contains('send')) { sendText(); return; } if (!holding && !recorder && Date.now() - (mic._held || 0) > 600) voiceFlow(false); });
  updatePrompt();
}
function updatePrompt() {
  const ta = chat && $('#ta', chat); if (!ta) return;
  const open = ['entry', 'sl', 'exit'].includes(S.step);
  ta.placeholder = open ? 'Type, speak or draw your answer' : 'Ask Kyro about today';
  const mic = $('#mic', chat); if (mic) mic.disabled = !navigator.onLine;
  const ho = $('#hintoff', chat); if (ho) ho.innerHTML = S.micDenied ? '<div class="hint-off">Mic is off. You can type or draw instead.</div>' : !navigator.onLine ? '<div class="hint-off">Voice needs a connection</div>' : '';
}
function renderProg() {
  const p = $('#prog', chat); if (!p) return;
  const n = TRADES.length; const label = S.step === 'summary' || S.done ? 'Summary' : S.step === 'intro' || S.step === 'none' ? `${n} trades` : `Trade ${S.cur + 1} of ${n}`;
  p.innerHTML = `<div class="pd">${TRADES.map((T, i) => `<button aria-label="Trade ${i + 1}" data-goto="${T.id}"><i class="${isDone(T.id) ? 'on' : ''} ${i === S.cur && !S.done && S.step !== 'intro' && S.step !== 'none' ? 'cur' : ''}"></i></button>`).join('')}</div><span>${label}</span>`;
  $$('[data-goto]', p).forEach((b) => b.onclick = () => { const c = $(`[data-card="${b.dataset.goto}"]`, chat); c && scrollTo_(c, 'start'); });
}
function renderThread() { const th = $('#thread', chat); th.innerHTML = ''; S.msgs.forEach((m) => th.appendChild(renderMsg(m))); renderProg(); requestAnimationFrame(() => { redrawCards(); th.scrollTop = th.scrollHeight; }); }
function push(m) { S.msgs.push(m); save(); if (!chat) return; const th = $('#thread', chat); const el = renderMsg(m); th.appendChild(el); renderProg(); requestAnimationFrame(() => { $$('canvas[data-tid]', el).forEach(drawCardCanvas); scrollTo_(el, m.type === 'card' ? 'start' : 'end'); }); }
function addK(html, id) { push({ type: 'k', html, id }); }
function retireDraw() { if (!chat) return; $$('[data-draw]', chat).forEach((b) => { const id = b.dataset.draw; const n = h(`<button data-open="${id}" aria-label="Open full screen">${ICON.expand}</button>`); n.onclick = () => openFull(+id, 'hidden'); b.replaceWith(n); }); }
function scrollTo_(el, block) { const th = el && el.closest('.thread'); if (!th) return; const top = el.offsetTop - th.offsetTop; const y = block === 'start' ? top - 8 : top + el.offsetHeight - th.clientHeight + 12; th.scrollTo({ top: Math.max(0, y), behavior: RM ? 'auto' : 'smooth' }); }
function addTemp(html) { const th = chat && $('#thread', chat); if (th) th.appendChild(renderMsg({ type: 'k', html })); }
function T_(id) { return TRADES.find((t) => t.id === id); }
function cardHTML(T, state, withDraw) {
  return `<div class="tcard" data-card="${T.id}"><div class="th"><b>Trade ${T.id} of ${TRADES.length}</b><span>· ${OPT[T.k]} · Buy ${T.lots} lots · ${tm(T.entry)}</span></div>
    <canvas data-tid="${T.id}" data-state="${state}" role="img" aria-label="${esc(cardLabel(T, state))}"></canvas>
    <div class="tf"><span>Your charts at ${tm(T.entry, T.sec)}${S.drafts[T.id] && state === 'hidden' ? ' · <span class="tag">Draft drawing</span>' : ''}</span>${withDraw ? `<button data-draw="${T.id}">${ICON.pencil}Draw</button>` : `<button data-open="${T.id}" aria-label="Open full screen">${ICON.expand}</button>`}</div></div>`;
}
function cardLabel(T, state) {
  const n = `Two charts at ${tm(T.entry, T.sec)}. Nifty ${T.nifty.tf}-minute with EMA ${T.nifty.ema}${T.nifty.h.length ? ', lines at ' + T.nifty.h.map((x) => x.p).join(' and ') : ''}${T.nifty.t.length ? ', one trendline' : ''}. ${OPT[T.k]} 1-minute. Entry at ${T.ep.toFixed(1)}.`;
  return state === 'hidden' ? n + ' Rest hidden until you answer.' : n + ` Exit at ${T.xp.toFixed(1)} at ${tm(T.exit)}${T.moves.length ? ', SL moved ' + T.moves.length + ' times' : ''}.`;
}
function drawCardCanvas(cv) { const T = T_(+cv.dataset.tid); drawTrade(cv, T, cv.dataset.state, cv.dataset.state === 'hidden' ? (S.drafts[T.id] || (S.ans[T.id] && S.ans[T.id].entry && S.ans[T.id].entry.strokes) || []) : ((S.ans[T.id] && S.ans[T.id].entry && S.ans[T.id].entry.strokes) || [])); }
function redrawCards() { if (chat) $$('canvas[data-tid]', chat).forEach(drawCardCanvas); }
addEventListener('resize', () => { redrawCards(); fsRedraw && fsRedraw(); });
function renderMsg(m) {
  if (m.type === 'k') return h(`<div class="k">${AV}<div class="kb">${m.html}<div class="ai">AI generated</div></div></div>`);
  if (m.type === 'card') {
    const T = T_(m.tid); const open = m.state === 'hidden' && S.cur === T.id - 1 && S.step === 'entry' && !chat._ro;
    const el = h(`<div class="k">${AV}<div class="kb">${cardHTML(T, m.state, open)}${m.html || ''}<div class="ai">AI generated</div></div></div>`);
    $('canvas', el).onclick = () => openFull(T.id, m.state);
    const d = $('[data-draw]', el); if (d) d.onclick = () => openFull(T.id, m.state, true);
    const o = $('[data-open]', el); if (o) o.onclick = () => openFull(T.id, m.state);
    $$('.fb button', el).forEach(wireFb);
    return el;
  }
  if (m.type === 'u') {
    if (m.skip) return h(`<div class="u skip">${esc(m.text)}</div>`);
    const el = h(`<div class="u">${m.img ? `<img class="uimg" src="${m.img}" alt="Your drawing on the chart">` : ''}${m.voice ? `<div class="voice"><button aria-label="Play voice answer">${ICON.play}</button><span class="wave">${Array.from({ length: 18 }, (_, i) => `<i style="height:${4 + Math.abs(Math.sin(i * 1.7 + m.voice)) * 14}px"></i>`).join('')}</span><small>0:${String(m.voice).padStart(2, '0')}</small></div>` : ''}${m.text ? `<span>${esc(m.text)}</span>` : ''}</div>`);
    const pb = $('.voice button', el); if (pb) pb.onclick = () => { const u = audio[m.key]; if (u) { new Audio(u).play(); } else toast('Sample voice note: no audio recorded in this demo'); };
    return el;
  }
  if (m.type === 'heard') {
    const a = S.ans[m.tid] && S.ans[m.tid][m.q]; const r = (a && a.heard) || [];
    const el = h(`<div class="heard">Kyro heard: <b>${r.length ? r.map(esc).join(', ') : 'nothing clear'}</b>${chat && !chat._ro ? '<button>Edit</button>' : ''}</div>`);
    const b = $('button', el); if (b) b.onclick = () => editHeard(m.tid, m.q, el);
    return el;
  }
  if (m.type === 'sum') { const el = h(`<div class="k">${AV}<div class="kb sum">${summaryHTML()}<div class="ai">AI generated · about your past trades, not advice</div></div></div>`); $$('.fb button', el).forEach(wireFb); $$('[data-scroll]', el).forEach((b) => b.onclick = () => { const c = $(`[data-card="${b.dataset.scroll}"]`, chat); c && scrollTo_(c, 'start'); }); return el; }
  return h('<div></div>');
}
function wireFb(b) {
  const key = b.closest('.fb').dataset.key; const v = b.dataset.v; b.setAttribute('aria-pressed', S.fb[key] === v ? 'true' : 'false');
  b.onclick = () => { S.fb[key] = v; save(); $$('button', b.parentNode).forEach((x) => x.setAttribute('aria-pressed', x.dataset.v === v ? 'true' : 'false')); log('feedback', { key, v }); if (v === 'down') feedbackSheet(key); else toast('Thanks'); };
}
const fbRow = (key) => `<div class="fb" data-key="${key}"><button data-v="up" aria-label="Useful">${ICON.thumbup}</button><button data-v="down" aria-label="Not useful">${ICON.thumbdn}</button></div>`;
function setQR(items) { const q = chat && $('#qr', chat); if (!q) return; q.innerHTML = ''; items.forEach(([t, f, pri]) => { const b = h(`<button class="${pri ? 'pri' : ''}">${esc(t)}</button>`); b.onclick = () => { q.innerHTML = ''; f(); }; q.appendChild(b); }); }
async function thinking() { if (!chat) return; const th = $('#thread', chat); const el = h(`<div class="k">${AV}<div class="kb"><div class="thinking"><i></i><i></i><i></i></div></div></div>`); th.appendChild(el); scrollTo_(el, 'end'); await wait(700 + Math.random() * 400); el.remove(); }

async function intro() {
  S.step = 'intro'; save(); await thinking();
  addK(`<p>You took ${TRADES.length} Scalper trades today. Let's replay them on the charts you saw just before each order.</p><p>Tell me why you took each one: type, speak, or draw on the chart. I'll show you how it went after you answer.</p>`, 'C1');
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
  await thinking();
  const hint = i === 0 ? '<p class="firsthint">Circle what you saw, say it, or type it. Anything helps.</p>' : '';
  push({ type: 'card', tid: T.id, state: 'hidden', html: `<p style="margin-top:8px"><b>${ENTRY_Q[i % ENTRY_Q.length]}</b></p>${hint}` });
  log('entry_question_shown', { trade: T.id });
  setQR(skipItems()); updatePrompt();
}
function skipItems() { return S.step === 'entry' ? [['Skip this question', () => skipQ()], ['Skip this trade', () => skipTrade()]] : [['Skip', () => skipQ()]]; }
function curQ() { return S.step; }
// one answer = text and/or voice and/or drawing
async function answer({ text, voice, img, strokes, key }) {
  const T = TRADES[S.cur]; const q = curQ(); if (!['entry', 'sl', 'exit'].includes(q)) { freeChat(text || ''); return; }
  $('#qr', chat).innerHTML = ''; S.deleted = false;
  const heard = [...clauses(text), ...describeStrokes(T, strokes || [])].slice(0, 5);
  S.ans[T.id][q] = { text: text || '', voice: voice || 0, strokes: strokes || [], heard, tags: tagsOf(text), img: img || '' };
  if (q === 'entry') { delete S.drafts[T.id]; retireDraw(); }
  push({ type: 'u', text: text || '', voice: voice || 0, img: img || '', key });
  log(q + '_answered', { trade: T.id, modes: [text && 'text', voice && 'voice', img && 'draw'].filter(Boolean) });
  if (!heard.length && !S.ans[T.id][q].unclearAsked && (text || '').length < 8) { S.ans[T.id][q].unclearAsked = true; await thinking(); addK('<p>Got it. Anything you remember seeing on the chart?</p>'); setQR(skipItems()); return; }
  push({ type: 'heard', tid: T.id, q });
  await next(q);
}
function typed(v) { answer({ text: v }); }
async function skipQ() { const T = TRADES[S.cur]; const q = curQ(); if (q === 'entry') retireDraw(); S.ans[T.id][q] = { skipped: true, heard: [], tags: [] }; push({ type: 'u', skip: true, text: 'Skipped' }); log(q + '_skipped', { trade: T.id }); await next(q); }
async function skipTrade() { const T = TRADES[S.cur]; retireDraw(); S.ans[T.id].entry = { skipped: true, heard: [], tags: [] }; S.ans[T.id].skipTrade = true; push({ type: 'u', skip: true, text: 'Skipped this trade' }); log('trade_skipped', { trade: T.id }); await reveal(T); S.ans[T.id].exitDone = true; save(); await nextTrade(); }
async function next(q) {
  const T = TRADES[S.cur];
  if (q === 'entry') { await reveal(T); if (T.moves.length) await askSL(T); else await askExit(T); }
  else if (q === 'sl') await askExit(T);
  else { S.ans[T.id].exitDone = true; save(); renderProg(); await nextTrade(); }
}
async function nextTrade() { if (S.cur + 1 < TRADES.length) await askEntry(S.cur + 1); else await summary(); }
async function reveal(T) {
  S.step = 'reveal'; save(); await thinking(); haptic();
  const res = `<p class="result" style="margin-top:8px"><span class="${T.pnl >= 0 ? 'pos' : 'neg'}">${T.pnl >= 0 ? 'Profit' : 'Loss'} of ${inr(T.pnl, false).replace('−', '')}</span> after charges · held ${dur(T.held)}${T.moves.length ? ` · SL moved ${T.moves.length} time${T.moves.length > 1 ? 's' : ''}` : ''}${T.sl0 === null ? ' · no SL at entry' : ''}</p>`;
  push({ type: 'card', tid: T.id, state: 'revealed', html: res + readHTML(T) });
  say(`Result shown: ${T.pnl >= 0 ? 'profit' : 'loss'} of ${Math.round(Math.abs(T.pnl))} rupees`);
  log('reveal_shown', { trade: T.id, pnl: Math.round(T.pnl), sl_moves: T.moves.length });
}
// Kyro's read: what went right and wrong in how the trade was taken (C3)
function kyroRead(T) {
  const a = (S.ans[T.id] && S.ans[T.id].entry) || {}; const tags = a.tags || []; const R = [], W = [];
  const lossPast = T.sl0 !== null ? Math.max(0, (T.sl0 - T.xp) * T.qty) : 0;
  if (T.id === 1) {
    R.push(tags.includes('trend') || tags.includes('volume') ? 'Your entry matched what you said: Nifty closed above the opening-range high you had marked at 22,450, and you bought on that candle.' : 'You entered right as Nifty closed above the 22,450 line you had drawn.');
    R.push(`You had an SL at ₹${T.sl0} and never moved it.`);
    R.push(`You exited at ${px(T.xp)} after ${dur(T.held)}, while the move was still going.`);
  } else if (T.id === 2) {
    R.push(`You had an SL at entry, ₹${T.sl0}.`);
    const brk = agg('N', 3, T.exit).find((c) => c.t > T.entry && c.c < 22540);
    if (brk) W.push(`Nifty closed below the 22,540 support you had drawn at ${tm(brk.t + 3)}, ${dur(brk.t + 3 - T.entry)} after entry, and you stayed in for ${dur(T.exit - brk.t - 3)} more.`);
    W.push(`Your SL moved ${T.movesAway} times while the trade was in loss, ₹${T.sl0} → ${T.moves.map((m) => '₹' + m[1]).join(' → ')}, so the loss ran ${inr(lossPast, false)} past your first stop.`);
  } else if (T.id === 3) {
    R.push(`You had an SL at ₹${T.sl0} and let it close the trade.`);
    const p = TRADES[1];
    W.push(`This was ${T.lots / p.lots}× the lots of trade 2, entered ${T.entry - p.exit} min after its loss.`);
    if (tags.includes('recover') || tags.includes('gut')) W.push(`You said you took it to ${tags.includes('recover') ? 'cover the last loss' : 'follow a gut feeling'}, not from a setup on the chart.`);
  } else if (T.id === 4) {
    R.push(tags.includes('ema') ? 'Your entry matched what you said: price pulled back to the EMA 20 and you bought the higher low.' : 'You bought after a pullback near the EMA 20.');
    W.push(`No SL at entry: for ${dur(T.held)} nothing limited the loss. It went ${inr((T.ep - 197.25) * T.qty, false)} against you at 1:32 pm.`);
  } else {
    R.push(tags.includes('trend') ? 'Your entry matched what you said: the 22,560 range top broke and you bought the breakout.' : 'You entered as Nifty broke the 22,560 range top you had drawn.');
    R.push(`You had an SL at ₹${T.sl0} and trailed it ${T.movesUp} times, only ever closer to price (₹${T.sl0} → ${T.moves.map((m) => '₹' + m[1]).join(' → ')}).`);
  }
  if (a.skipped && T.id !== 2) R.splice(0, 1, `You had ${T.sl0 === null ? 'no SL' : 'an SL at ₹' + T.sl0} at entry.`);
  return { R: R.slice(0, 2), W: W.slice(0, 2) };
}
function readHTML(T) {
  const { R, W } = kyroRead(T);
  return `<div class="read"><div class="rh">What went right</div>${R.map((s) => `<div class="rr ok"><i>✓</i><span>${s}</span></div>`).join('')}
    <div class="rh">What went wrong</div>${W.length ? W.map((s) => `<div class="rr no"><i>!</i><span>${s}</span></div>`).join('') : '<div class="rr ok"><i>✓</i><span>Nothing went wrong in how this one was taken.</span></div>'}${fbRow('read' + T.id)}</div>`;
}
async function askSL(T) {
  S.step = 'sl'; save(); await thinking();
  const chain = [T.sl0, ...T.moves.map((m) => m[1])].map((v) => '₹' + v).join(' → ');
  const q = T.moves.length === 1 ? `You moved your SL once, from ₹${T.sl0} to ₹${T.moves[0][1]} at ${tm(T.moves[0][0])}. What made you move it?` : `Your SL moved ${T.moves.length} times: ${chain}. What was going on each time?`;
  const note = T.movesAway ? ` ${T.movesAway} of these moved it further from your entry.` : '';
  addK(`<p><b>${q}</b>${note}</p><p class="firsthint">The numbered dots on the chart above are each move.</p>`, 'C4');
  log('sl_question_shown', { trade: T.id, moves: T.moves.length, moved_away: T.movesAway });
  setQR(skipItems()); updatePrompt();
}
const EXIT_Q = ['What made you close here?', 'What told you it was time to get out?', (T) => `You exited at ${px(T.xp)} at ${tm(T.exit)}. What happened there?`, 'Was this exit your plan, or did something change?'];
let exitN = 0;
async function askExit(T) {
  S.step = 'exit'; save(); await thinking();
  let q = T.exitType === 'sl' ? `Your SL closed this one at ${px(T.xp)}. What did you make of that?` : EXIT_Q[exitN++ % EXIT_Q.length];
  if (typeof q === 'function') q = q(T);
  addK(`<p><b>${q}</b></p>`, 'C5'); log('exit_question_shown', { trade: T.id });
  setQR(skipItems()); updatePrompt();
}
function describeStrokes(T, strokes) {
  return strokes.map((s) => {
    const ts = s.pts.map((p) => p[0]), ps = s.pts.map((p) => p[1]);
    const t1 = Math.min(...ts), t2 = Math.max(...ts), p1 = Math.min(...ps), p2 = Math.max(...ps);
    const name = s.pane === 'n' ? 'Nifty' : 'the option';
    const flat = s.h / Math.max(1, s.w) < 0.18;
    if (flat) return `line near ${s.pane === 'n' ? Math.round((p1 + p2) / 2).toLocaleString('en-IN') : ((p1 + p2) / 2).toFixed(0)} on ${name}`;
    return `circled ${tm(t1).replace(/ (am|pm)/, '')} to ${tm(t2)} on ${name}`;
  });
}
async function freeChat(text) {
  push({ type: 'u', text }); await thinking();
  if (/should|kya karu|what to do|suggest|advice|kya karna|next time/i.test(text)) addK("<p>I can show you what happened in your trades, but I can't suggest what to do next. Want to see how your 'breakout' entries have worked for you before?</p>");
  else { const s = stats(); addK(`<p>Today: ${s.n} trades, ${s.wins} in profit, net ${inr(s.net)}. Your biggest win was trade ${s.best.id} (${inr(s.best.pnl)}) and your biggest loss was trade ${s.worst.id} (${inr(s.worst.pnl)}).</p>`); }
  summaryQR();
}

/* ---------- 9. full-screen chart (S2) ---------- */
let fsRedraw = null;
function openFull(tid, state, pencil) {
  const T = T_(tid);
  const qOpen = !chat._ro && S.cur === tid - 1 && ((state === 'hidden' && S.step === 'entry') || (state === 'revealed' && (S.step === 'sl' || S.step === 'exit')));
  let strokes = qOpen && state === 'hidden' ? (S.drafts[tid] || []).slice() : ((S.ans[tid] && S.ans[tid].entry && S.ans[tid].entry.strokes) || []).slice();
  let pen = !!(pencil && qOpen), col = '#e8338a';
  const el = h(`<section class="fs" aria-label="Full-screen chart"><div class="nav"><button class="ib" id="fsx" aria-label="Close">${ICON.x}</button><b style="margin-right:0">Trade ${tid} · ${tm(T.entry)}</b><div class="act">${qOpen ? '<button id="fsu">Undo</button><button id="fsc">Clear</button>' : '<span style="width:44px"></span>'}</div></div>
    <div class="fscv"><canvas id="fscv" aria-label="${esc(cardLabel(T, state))}" role="img"></canvas><div class="fsnote" id="fsnote">${qOpen ? 'Draw with one finger on what you saw' : 'View only'}</div>
    ${qOpen ? `<div class="tools" role="toolbar" aria-label="Drawing tools"><button id="tpen" aria-pressed="${pen}" aria-label="Pencil">${ICON.pencil}</button>${['#e8338a', '#f3b13c', '#ffffff'].map((c) => `<button class="swb" data-c="${c}" aria-pressed="${c === col}" aria-label="Colour"><i class="sw" style="background:${c}"></i></button>`).join('')}</div>` : ''}</div>
    ${qOpen ? `<div class="fsbar"><div class="cbox"><textarea id="fsta" rows="1" placeholder="Add a few words (optional)" aria-label="Add a few words"></textarea><button class="cbtn mic" id="fsmic" aria-label="Record voice">${ICON.mic}</button><button class="cbtn send" id="fssend" aria-label="Send">${ICON.send}</button></div></div>` : ''}</section>`);
  show(el, 'modal');
  const cv = $('#fscv', el); let maps = null;
  const redraw = () => { maps = drawTrade(cv, T, state, strokes); const u = $('#fsu', el), c = $('#fsc', el); if (u) u.disabled = !strokes.length; if (c) c.disabled = !strokes.length; const sb = $('#fssend', el); if (sb) sb.disabled = !strokes.length && !$('#fsta', el).value.trim() && !fsVoice; };
  fsRedraw = redraw; let fsVoice = 0, fsKey = null;
  requestAnimationFrame(redraw);
  const close = () => { if (qOpen && state === 'hidden') { S.drafts[tid] = strokes; save(); } fsRedraw = null; back(); redrawCards(); renderDraftTags(); };
  $('#fsx', el).onclick = close;
  if (!qOpen) return;
  const tpen = $('#tpen', el); tpen.onclick = () => { pen = !pen; tpen.setAttribute('aria-pressed', pen); $('#fsnote', el).textContent = pen ? 'Draw with one finger on what you saw' : 'Pencil off'; };
  $$('.swb', el).forEach((b) => b.onclick = () => { col = b.dataset.c; pen = true; tpen.setAttribute('aria-pressed', 'true'); $$('.swb', el).forEach((x) => x.setAttribute('aria-pressed', x === b)); });
  $('#fsu', el).onclick = () => { strokes.pop(); redraw(); };
  $('#fsc', el).onclick = () => { strokes = []; redraw(); };
  $('#fsta', el).addEventListener('input', redraw);
  let cur = null;
  cv.addEventListener('pointerdown', (e) => {
    if (!pen) return; if (strokes.length >= 20) { $('#fsnote', el).textContent = 'Up to 20 strokes. Undo to draw more.'; return; }
    const r = cv.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top;
    const m = maps.find((mm) => y >= mm.box.y && y <= mm.box.y + mm.box.h); if (!m) return;
    cv.setPointerCapture(e.pointerId); cur = { pane: m.isN ? 'n' : 'o', col, pts: [[m.x2t(x), m.y2p(y)]], m, x0: x, y0: y, x1: x, y1: y }; strokes.push(cur);
  });
  cv.addEventListener('pointermove', (e) => { if (!cur) return; const r = cv.getBoundingClientRect(); const x = e.clientX - r.left, y = Math.max(cur.m.box.y, Math.min(cur.m.box.y + cur.m.box.h, e.clientY - r.top)); cur.pts.push([cur.m.x2t(x), cur.m.y2p(y)]); cur.x0 = Math.min(cur.x0, x); cur.x1 = Math.max(cur.x1, x); cur.y0 = Math.min(cur.y0, y); cur.y1 = Math.max(cur.y1, y); redraw(); });
  const end = () => { if (!cur) return; cur.w = cur.x1 - cur.x0; cur.h = cur.y1 - cur.y0; delete cur.m; if (cur.pts.length < 2) strokes.pop(); cur = null; redraw(); };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  $('#fsmic', el).onclick = () => voiceFlow(false, (secs, key) => { fsVoice = secs; fsKey = key; const v = VOICE[tid] && VOICE[tid][S.step === 'reveal' ? 'entry' : S.step]; const ta = $('#fsta', el); ta.value = (ta.value ? ta.value + ' ' : '') + (v || ''); redraw(); toast('Voice added'); });
  $('#fssend', el).onclick = () => {
    const text = $('#fsta', el).value.trim(); if (!strokes.length && !text && !fsVoice) return;
    const img = strokes.length ? snapshot(cv) : ''; const st = strokes.map((s) => ({ pane: s.pane, col: s.col, pts: s.pts, w: s.w, h: s.h }));
    log('drawing_sent', { strokes: st.length, with_text: !!text, with_voice: !!fsVoice });
    fsRedraw = null; back(); answer({ text, voice: fsVoice, img, strokes: st, key: fsKey });
  };
}
function snapshot(cv) { const t = document.createElement('canvas'); const w = 360, hh = Math.round(cv.height / cv.width * w); t.width = w; t.height = hh; t.getContext('2d').drawImage(cv, 0, 0, w, hh); return t.toDataURL('image/jpeg', 0.7); }
function renderDraftTags() { if (!chat) return; $$('.tcard', chat).forEach((c) => { const cv = $('canvas', c); if (cv.dataset.state !== 'hidden') return; const id = +cv.dataset.tid; const span = $('.tf > span', c); span.innerHTML = `Your charts at ${tm(T_(id).entry, T_(id).sec)}${S.drafts[id] && S.drafts[id].length ? ' · <span class="tag">Draft drawing</span>' : ''}`; }); }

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
    $('#allow').onclick = async () => { S.micAsked = true; save(); sh.close(); try { const st = await navigator.mediaDevices.getUserMedia({ audio: true }); st.getTracks().forEach((t) => t.stop()); S.micDenied = false; log('mic_permission', { granted: true }); } catch (e) { S.micDenied = false; S.simMic = true; log('mic_permission', { granted: false, simulated: true }); toast('No mic here: simulating the recording'); } save(); updatePrompt(); setTimeout(() => recordSheet(hold, done), 320); };
    $('#notnow').onclick = () => { S.micAsked = true; S.micDenied = true; save(); sh.close(); updatePrompt(); };
    return;
  }
  if (S.micDenied && !S.simMic) { sheet(`<h3>Mic is off for Sahi</h3><p>Turn on the microphone for Sahi in your phone's settings, or type or draw your answer.</p><button class="btn pri" id="sim">Use a simulated recording</button><button class="btn ter" id="ok">OK</button>`); $('#ok').onclick = () => $('#sheet')._close(); $('#sim').onclick = () => { S.simMic = true; S.micDenied = false; save(); $('#sheet')._close(); updatePrompt(); setTimeout(() => recordSheet(hold, done), 320); }; return; }
  recordSheet(hold, done);
}
async function recordSheet(hold, done) {
  const bars = 28;
  const sh = sheet(`<div class="rec-wave" id="rw">${'<i></i>'.repeat(bars)}</div><div class="rec-time" id="rt">0:00 / 1:00</div><div class="rec-hint">${hold ? 'Release to send · speak in any language' : 'Speak in any language'}</div>
    <div class="recbtns"><button class="btn ter" id="rc" style="width:auto;padding:0 12px">Cancel</button><button class="stopb" id="rs" aria-label="Stop and send"><i></i></button><span style="width:70px"></span></div>`, () => stop(false));
  let stream = null, mr = null, chunks = [], an = null, raf = 0, t0 = performance.now(), sent = false, ac = null;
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
  function finish() { const s = $('#sheet'); s.onpointerdown = null; s.classList.remove('on'); $('#dim').classList.remove('on'); stop(true); }
  recorder = { finish };
  $('#rs').onclick = finish;
  $('#rc').onclick = () => sh.close();
}
async function transcribe(secs, key) {
  const T = TRADES[S.cur]; const q = curQ(); if (!chat) return;
  const th = $('#thread', chat); const tmp = h(`<div class="u"><div class="voice"><button aria-label="Play">${ICON.play}</button><small>0:${String(secs).padStart(2, '0')} · Transcribing…</small></div></div>`); th.appendChild(tmp); scrollTo_(tmp, 'end');
  await wait(1200); tmp.remove();
  const text = (['entry', 'sl', 'exit'].includes(q) && VOICE[T.id] && VOICE[T.id][q]) || 'Aaj ka din theek tha, thoda aur dekhna hai';
  answer({ text, voice: secs, key });
}
function editHeard(tid, q, node) {
  const a = S.ans[tid][q]; let list = (a.heard || []).slice();
  const draw = () => {
    sheet(`<h3>What did you mean?</h3>${a.voice ? `<label class="foot" for="tr">Transcript</label><textarea class="field" id="tr" maxlength="1000">${esc(a.text)}</textarea>` : ''}<div class="foot">Readings</div><div class="pills" id="pl">${list.map((r, i) => `<span class="pill">${esc(r)}<button data-i="${i}" aria-label="Remove ${esc(r)}">✕</button></span>`).join('')}</div>
      ${list.length < 5 ? '<input class="field" id="add" maxlength="40" placeholder="Add a reading">' : ''}<div class="btnrow"><button class="btn ter" id="cn">Cancel</button><button class="btn pri" id="sv">Save</button></div>`);
    $$('#pl button').forEach((b) => b.onclick = () => { list.splice(+b.dataset.i, 1); draw(); });
    $('#cn').onclick = () => $('#sheet')._close();
    $('#sv').onclick = () => { const add = $('#add') && $('#add').value.trim(); if (add) list.push(add); const tr = $('#tr'); if (tr) { a.text = tr.value; a.tags = tagsOf(a.text); if (tr.value !== a.text) list = clauses(a.text); } a.heard = list; a.tags = [...new Set([...(a.tags || []), ...tagsOf(list.join(' '))])]; save(); $('#sheet')._close(); node.replaceWith(renderMsg({ type: 'heard', tid, q })); toast('Updated'); log('kyro_heard_edited', { trade: tid }); };
  };
  draw();
}
function feedbackSheet(key) {
  sheet(`<h3>What wasn't useful?</h3><div class="list">${['Wrong numbers', 'Misunderstood my answer', 'Felt judgemental', 'Felt like advice', 'Not useful', 'Other'].map((r) => `<button>${r}</button>`).join('')}</div><button class="btn ter" id="cn">Cancel</button>`);
  $$('.list button', $('#sheet')).forEach((b) => b.onclick = () => { log('summary_feedback', { key, reason: b.textContent }); $('#sheet')._close(); toast('Thanks for telling us'); });
  $('#cn').onclick = () => $('#sheet')._close();
}
function alertBox(title, body, okLabel, onOk) {
  const d = $('#alertdim'); $('#alert').innerHTML = `<h4>${title}</h4><p>${body}</p><div class="ab"><button id="acn">Cancel</button><button id="aok" style="color:var(--dn);font-weight:600">${okLabel}</button></div>`; d.classList.add('on');
  $('#acn').onclick = () => d.classList.remove('on'); $('#aok').onclick = () => { d.classList.remove('on'); onOk(); }; $('#acn').focus();
}

/* ---------- 11. summary, patterns, history, settings ---------- */
function stats() { const n = TRADES.length; const wins = TRADES.filter((t) => t.pnl > 0).length; const net = TRADES.reduce((a, t) => a + t.pnl, 0); const best = TRADES.reduce((a, t) => t.pnl > a.pnl ? t : a); const worst = TRADES.reduce((a, t) => t.pnl < a.pnl ? t : a); return { n, wins, net, best, worst }; }
function habits(trades) {
  const out = [];
  for (let i = 1; i < trades.length; i++) { const a = trades[i - 1], b = trades[i]; if (a.pnl < 0 && b.lots >= 1.5 * a.lots && b.entry - a.exit <= 10) out.push({ k: 'size', txt: `Trade ${b.id} was ${b.lots / a.lots}× the lots of trade ${a.id}, placed ${b.entry - a.exit} min after its loss.`, tid: b.id }); }
  for (let i = 1; i < trades.length; i++) { const a = trades[i - 1], b = trades[i]; if (a.exitType === 'sl' && b.entry - a.exit <= 2) out.push({ k: 'reentry', txt: `Re-entered ${b.entry - a.exit} min after an SL exit on trade ${a.id}.`, tid: b.id }); }
  const away = trades.filter((t) => t.movesAway); if (away.length) out.push({ k: 'away', txt: `SL moved further from entry in ${away.length} of ${trades.length} trades (${away.reduce((s, t) => s + t.movesAway, 0)} moves).`, tid: away[0].id });
  const nosl = trades.filter((t) => t.sl0 === null); if (nosl.length) out.push({ k: 'nosl', txt: `${nosl.length} trade${nosl.length > 1 ? 's' : ''} had no SL at entry (trade ${nosl.map((t) => t.id).join(', ')}).`, tid: nosl[0].id });
  const L = trades.filter((t) => t.pnl < 0), W = trades.filter((t) => t.pnl > 0);
  if (L.length && W.length) { const al = L.reduce((s, t) => s + t.held, 0) / L.length, aw = W.reduce((s, t) => s + t.held, 0) / W.length; if (al >= 2 * aw) out.push({ k: 'held', txt: `Losing trades held ${(al / aw).toFixed(1)}× longer than winning ones today (${dur(al)} vs ${dur(aw)}).`, tid: L[0].id }); }
  return out.slice(0, 4);
}
function reasonGroups() {
  const g = {};
  TRADES.forEach((T) => {
    const a = S.ans[T.id] && S.ans[T.id].entry; if (!a) return;
    const key = a.skipped ? 'skipped' : (a.tags && a.tags[0]) || 'other';
    const label = a.skipped ? 'Skipped' : (a.heard && a.heard[0]) || 'Other';
    (g[key] = g[key] || { label, trades: [], key }).trades.push(T);
  });
  return Object.values(g);
}
function summaryHTML() {
  const groups = reasonGroups(); const hb = habits(TRADES);
  const reads = TRADES.map(kyroRead);
  const withSL = TRADES.filter((t) => t.sl0 !== null); const kept = withSL.filter((t) => !t.movesAway);
  const right = [`You had an SL at entry in ${withSL.length} of ${TRADES.length} trades, and kept it in ${kept.length} of those.`];
  const matched = TRADES.filter((t) => { const a = S.ans[t.id] && S.ans[t.id].entry; return a && !a.skipped && reads[t.id - 1].R[0] && reads[t.id - 1].R[0].startsWith('Your entry matched'); });
  if (matched.length) right.push(`In ${matched.length} trade${matched.length > 1 ? 's' : ''} (${matched.map((t) => t.id).join(', ')}) your entry matched the reason you gave.`);
  const best = stats().best; if (best.sl0 !== null && !best.movesAway) right.push(`Your biggest win, trade ${best.id}, had an SL you ${best.movesUp ? 'only ever moved closer to price' : 'never moved'}.`);
  const wrong = [];
  const losers = TRADES.filter((t) => t.pnl < 0);
  if (losers.length) wrong.push(`${losers.length === 2 ? 'Both losses' : losers.length === 1 ? 'Your loss' : 'Your ' + losers.length + ' losses'} (trades ${losers.map((t) => t.id).join(' and ')}, ${inr(losers.reduce((s, t) => s + t.pnl, 0))}) came after an SL was moved away or a loss was being chased.`);
  const gutT = TRADES.filter((t) => { const a = S.ans[t.id] && S.ans[t.id].entry; return a && a.tags && (a.tags.includes('gut') || a.tags.includes('recover')); });
  if (gutT.length) wrong.push(`Your ${gutT.length === 1 ? 'one entry' : gutT.length + ' entries'} described as gut feeling or covering a loss ${gutT.every((t) => t.pnl < 0) ? 'lost ' + inr(gutT.reduce((s, t) => s + t.pnl, 0), false).replace('−', '') : 'netted ' + inr(gutT.reduce((s, t) => s + t.pnl, 0))}.`);
  const hist = patternTrades('month', true);
  const top = topReason(hist);
  return `<h3>Your day in your words</h3>
    <div class="lbl">Your reasons today</div><div class="rows">${groups.map((g) => `<button class="row" data-scroll="${g.trades[0].id}"><span class="rl">${esc(g.label)}<small>${g.trades.length} trade${g.trades.length > 1 ? 's' : ''} · trade ${g.trades.map((t) => t.id).join(', ')}</small></span><span class="rv ${g.trades.reduce((s, t) => s + t.pnl, 0) >= 0 ? 'pos' : 'neg'}">${inr(g.trades.reduce((s, t) => s + t.pnl, 0))}</span></button>`).join('') || '<div class="row">No reasons today. Habits are below.</div>'}</div>
    <div class="lbl">Went right today</div><div class="read" style="margin-top:0">${right.map((s) => `<div class="rr ok"><i>✓</i><span>${s}</span></div>`).join('')}</div>
    <div class="lbl">Went wrong today</div><div class="read" style="margin-top:0">${wrong.map((s) => `<div class="rr no"><i>!</i><span>${s}</span></div>`).join('') || '<div class="rr ok"><i>✓</i><span>Nothing stood out.</span></div>'}</div>
    <div class="lbl">Your habits today</div><div class="rows">${hb.map((x) => `<button class="row" data-scroll="${x.tid}"><span class="rl">${esc(x.txt)}</span></button>`).join('') || '<div class="row">Nothing unusual in how you placed and managed today\'s trades.</div>'}</div>
    ${top ? `<p style="margin-top:12px">${esc(top)}</p>` : ''}${fbRow('summary')}`;
}
async function summary() {
  S.step = 'summary'; save(); await thinking();
  push({ type: 'sum' }); S.done = true; save(); renderProg(); log('summary_shown');
  summaryQR();
}
function summaryQR() { setQR([['See your patterns', () => openPatterns('summary'), true], ['Ask about today', () => { const t = $('#ta', chat); t && t.focus(); summaryQR(); }], ['Done', () => { back(); chat = null; }]]); updatePrompt(); }

// past days: sample answers from the 9 trading days before 13 Oct
const HIST = [
  ['29 Sep', [['trend', 'opening range tod raha tha', 2140], ['gut', 'bas laga upar jayega', -1320], ['niftyfall', 'Nifty gir raha tha', 860]]],
  ['30 Sep', [['support', 'support pe bounce', -940], ['trend', 'trendline breakout', 1780, 0, 0]]],
  ['1 Oct', [['gut', 'feeling thi', -2210, 1], ['recover', 'loss cover karna tha', -1650, 0, 1], ['trend', 'range breakout', 3120]]],
  ['5 Oct', [['niftyfall', 'Nifty neeche ja raha tha', -780], ['volume', 'volume spike aaya', 1460]]],
  ['6 Oct', [['trend', 'high toota', 2480], ['support', '22,600 support', 640], ['gut', 'andaza tha', -1180]]],
  ['7 Oct', [['ema', 'EMA pullback', 1320], ['niftyfall', 'Nifty fall kar raha tha', -1460, 1]]],
  ['8 Oct', [['trend', 'breakout pe entry', -620], ['volume', 'volume badh raha tha', 980], ['gut', 'laga tha', -890, 1]]],
  ['9 Oct', [['support', 'support hold kar raha tha', -1240, 1], ['trend', 'trendline tod di', 1960]]],
  ['12 Oct', [['niftyfall', 'Nifty girne laga', 540], ['gut', 'feel hua', -760, 0, 1], ['trend', 'opening high break', 2650]]],
].map(([d, ts]) => ({ day: d, trades: ts.map(([tag, words, pnl, away, size]) => ({ tag, words, pnl, away: !!away, size: !!size })) }));
const LABEL = { trend: 'Breakouts (trendline, range, opening high)', support: 'Support bounce', niftyfall: 'Nifty falling', volume: 'Volume spike', ema: 'EMA pullback', gut: 'Gut feeling', recover: 'Covering a loss', news: 'News', other: 'Other reasons' };
function todayEntries() {
  return TRADES.map((T) => { const a = S.ans[T.id] && S.ans[T.id].entry; if (!a || a.skipped) return null; return { tag: (a.tags && a.tags[0]) || 'other', words: (a.heard && a.heard[0]) || '', pnl: T.pnl, away: !!T.movesAway, size: T.id === 3, day: '13 Oct', tid: T.id }; }).filter(Boolean);
}
function patternTrades(period, forSummary) {
  if (S.deleted) return [];
  const includeToday = forSummary || (C().day === 14 || (C().day === 13 && C().min >= 390));
  const days = HIST.map((d) => ({ day: d.day, trades: d.trades.map((t) => ({ ...t, day: d.day })) }));
  if (includeToday) { const t = todayEntries(); if (t.length) days.push({ day: '13 Oct', trades: t }); }
  const take = period === 'day' ? 1 : period === 'week' ? 5 : days.length;
  return days.slice(-take).flatMap((d) => d.trades);
}
function groupTags(ts) { const g = {}; ts.forEach((t) => { (g[t.tag] = g[t.tag] || { tag: t.tag, n: 0, w: 0, net: 0, items: [] }); const x = g[t.tag]; x.n++; if (t.pnl > 0) x.w++; x.net += t.pnl; x.items.push(t); }); return Object.values(g).sort((a, b) => b.n - a.n); }
function bestReason(ts) { const g = groupTags(ts).filter((x) => x.n >= 2).sort((a, b) => b.w / b.n - a.w / a.n)[0]; return g ? `${LABEL[g.tag].split(' (')[0]}: ${g.w} of ${g.n} in profit` : ''; }
function topReason(ts) { if (ts.length < 10) return ''; const g = groupTags(ts)[0]; return g && g.n >= 3 ? `Across your last ${ts.length} answered trades, ${LABEL[g.tag].split(' (')[0].toLowerCase()} came up ${g.n} times: ${g.w} in profit.` : ''; }
function openPatterns(source) {
  log('patterns_opened', { source, during_market: marketOpen() });
  let period = 'week';
  const el = h(`<section aria-label="Your patterns">${navBar('Your patterns')}<div class="body" id="pb"></div></section>`);
  const render = () => {
    const ts = patternTrades(period); const g = groupTags(ts); const b = $('#pb', el);
    const dayCount = period === 'day' ? 1 : period === 'week' ? 5 : 10;
    const days = [...new Set(ts.map((t) => t.day))];
    const ranked = g.filter((x) => x.n >= 2).sort((a, c) => c.w / c.n - a.w / a.n);
    const headline = ts.length >= 5 && ranked.length >= 2 ? `${LABEL[ranked[0].tag].split(' (')[0]} paid: ${ranked[0].w} of ${ranked[0].n}. ${LABEL[ranked[ranked.length - 1].tag].split(' (')[0]} didn't: ${ranked[ranked.length - 1].w} of ${ranked[ranked.length - 1].n}.` : '';
    const gut = g.find((x) => x.tag === 'gut');
    const away = ts.filter((t) => t.away), size = ts.filter((t) => t.size);
    b.innerHTML = `<div class="seg3" role="group" aria-label="Period">${['day', 'week', 'month'].map((p) => `<button data-p="${p}" aria-pressed="${p === period}">${p[0].toUpperCase() + p.slice(1)}</button>`).join('')}</div>
      ${S.deleted ? '<div class="empty">Your patterns show after your first Replay.</div>' : `<p class="period">${days.length ? days[0] + (days.length > 1 ? ' to ' + days[days.length - 1] : '') : ''} · ${ts.length} trades answered</p>
      ${headline ? `<div class="cardx"><h4>This ${period === 'day' ? 'day' : period}</h4><div class="headline">${esc(headline)}</div></div>` : `<div class="cardx"><div class="foot">Replay a few more days to see your patterns. ${ts.length} answered so far.</div></div>`}
      <div class="cardx" style="padding:4px 0"><h4 style="padding:10px 14px 2px">Your reasons</h4>${g.map((x, i) => `<button class="row" data-x="${i}" aria-expanded="false"><span class="rl">${esc(LABEL[x.tag])}<small>${x.n} trade${x.n > 1 ? 's' : ''} · ${x.w} in profit<span class="bar"><i style="width:${x.w / x.n * 100}%"></i></span></small></span><span class="rv ${x.net >= 0 ? 'pos' : 'neg'}">${inr(x.net)}</span></button><div class="exp" hidden data-e="${i}">${x.items.map((t) => `<button data-tid="${t.tid || ''}"><span>${t.day} · “${esc(t.words)}”</span><span class="${t.pnl >= 0 ? 'pos' : 'neg'}">${inr(t.pnl)}</span></button>`).join('')}</div>`).join('')}</div>
      ${gut && gut.n >= 2 ? `<div class="cardx"><h4>Gut feeling check</h4><div class="headline" style="font-size:16px">Gut feeling: ${gut.n} trades · ${gut.w} in profit · <span style="white-space:nowrap" class="${gut.net >= 0 ? 'pos' : 'neg'}">${inr(gut.net)}</span></div></div>` : ''}
      <div class="cardx" style="padding:4px 0"><h4 style="padding:10px 14px 2px">Your habits</h4>
        <div class="row"><span class="rl">SL moved further from entry<small>${away.length} of ${ts.length} trades</small></span><span class="rv ${away.reduce((s, t) => s + t.pnl, 0) >= 0 ? 'pos' : 'neg'}">${inr(away.reduce((s, t) => s + t.pnl, 0))}</span></div>
        <div class="row"><span class="rl">Bigger size right after a loss<small>${size.length} of ${ts.length} trades</small></span><span class="rv ${size.reduce((s, t) => s + t.pnl, 0) >= 0 ? 'pos' : 'neg'}">${inr(size.reduce((s, t) => s + t.pnl, 0))}</span></div></div>
      <p class="foot ${marketOpen() ? 'hot' : ''}">Built from your answers and orders up to the last close. ${marketOpen() ? "It's market hours: today's trades show after 3:30 pm." : ''} About your past trades, not advice.</p>`}`;
    $$('[data-p]', b).forEach((x) => x.onclick = () => { period = x.dataset.p; log('patterns_period_changed', { period }); render(); });
    $$('[data-x]', b).forEach((x) => x.onclick = () => { const e = $(`[data-e="${x.dataset.x}"]`, b); e.hidden = !e.hidden; x.setAttribute('aria-expanded', !e.hidden); });
    $$('.exp button', b).forEach((x) => x.onclick = () => { if (x.dataset.tid) { openReplay('patterns', !replayWindow()); } else toast('Sample day: only Tue 13 Oct can be replayed in this prototype'); });
  };
  render(); show(el, 'push');
}
function openHistory() {
  const el = h(`<section aria-label="Replay history">${navBar('Replay history')}<div class="body" id="hb"></div></section>`);
  const b = $('#hb', el);
  const rows = [];
  if (C().day === 14 || replayReady()) { const net = TRADES.reduce((s, t) => s + t.pnl, 0); const ans = TRADES.filter((t) => S.ans[t.id] && S.ans[t.id].entry && !S.ans[t.id].entry.skipped).length; rows.push({ day: 'Tue, 13 Oct', sub: S.msgs.length ? `${ans} of ${TRADES.length} trades answered` : 'Not replayed', net, live: true }); }
  if (!S.deleted) HIST.slice().reverse().forEach((d) => rows.push({ day: d.day + ' 2026', sub: `${d.trades.length} of ${d.trades.length} trades answered`, net: d.trades.reduce((s, t) => s + t.pnl, 0) }));
  b.innerHTML = rows.length ? rows.map((r, i) => `<button class="hrow" data-i="${i}"><canvas class="hi" width="40" height="40" aria-hidden="true"></canvas><span class="ht">${r.day}<small>${r.sub}</small></span><span class="rv ${r.net >= 0 ? 'pos' : 'neg'}">${inr(r.net)}</span></button>`).join('') : '<div class="empty">Your replayed days will show here.</div>';
  $$('.hrow', b).forEach((x) => { thumb($('canvas', x), TRADES[+x.dataset.i % TRADES.length]); x.onclick = () => { const r = rows[+x.dataset.i]; if (r.live) openReplay('history', !replayWindow() || C().day === 14); else toast('Sample day: only Tue 13 Oct can be replayed in this prototype'); }; });
  show(el, 'push');
}
function openSettings() {
  const el = h(`<section aria-label="Replay settings">${navBar('Replay settings')}<div class="body">
    <div class="setrow"><div class="sl">Replay<small>After the close, Kyro replays up to 5 of your Option Scalper trades and asks why you took them.</small></div><button class="tg" role="switch" id="t1" aria-checked="${S.settings.replay}" aria-label="Replay"></button></div>
    <div class="setrow"><div class="sl">Replay ready notification<small>One notification after 3:30 pm on days you traded on the Scalper.</small></div><button class="tg" role="switch" id="t2" aria-checked="${S.settings.push}" aria-label="Replay ready notification" ${S.settings.replay ? '' : 'disabled'}></button></div>
    <div class="setrow"><div class="sl"><small>Kyro replies in the language you answer in.</small></div></div>
    <div class="setrow"><div class="sl"><button class="btn dan" id="del" style="justify-content:flex-start;padding:0;height:auto">Delete all Replay data</button><small>Answers, voice notes, transcripts and drawings.</small></div></div></div></section>`);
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
    <p style="margin-top:10px;font-size:11.5px">PRD: docs/sahi-replay-mobile-prd.md (v1.1). Surfaces: KY-S1, S1 to S5, C1 to C7, B1 to B4, M1, N1 to N3.</p>`;
  $$('#clk button', d).forEach((b) => b.onclick = () => { S.clock = b.dataset.k; save(); $$('#clk button', d).forEach((x) => x.setAttribute('aria-pressed', x === b)); $('#sbclock').textContent = C().label.split('· ')[1].replace(/ (am|pm)/, ''); home(); log('clock', { at: C().label }); });
  $('#dpush').onclick = () => {
    if (marketOpen()) { toast('Blocked: nothing is pushed between 9:15 am and 3:30 pm'); log('push_blocked', { reason: 'market_hours' }); return; }
    if (!replayReady() && C().day === 13) { toast('Not yet: Replay is ready by 3:45 pm'); return; }
    if (!S.settings.push || !S.settings.replay) { toast('Push is off in Replay settings'); return; }
    const p = $('#push'); p.innerHTML = `<span class="pi">${LOGO}</span><span><b>Replay is ready</b><small>${TRADES.length} of today's trades are ready to replay.</small></span>`; p.classList.add('on'); log('push_sent');
    p.onclick = () => { p.classList.remove('on'); home(); setTimeout(() => openReplay('push'), 200); };
    setTimeout(() => p.classList.remove('on'), 6000);
  };
  $('#dauto').onclick = () => { if (!chat || !['entry', 'sl', 'exit'].includes(S.step)) { toast('Open Replay and reach a question first'); return; } answer({ text: VOICE[TRADES[S.cur].id][S.step] || 'Plan ke hisaab se' }); };
  $('#dsum').onclick = async () => {
    if (!replayReady()) { toast('Set the clock to 4:05 pm first'); return; }
    if (!chat) openReplay('demo'); await wait(200);
    if (S.step === 'intro' || S.step === 'none') { $('#qr', chat).innerHTML = ''; await askEntry(0); }
    let guard = 0; while (!S.done && guard++ < 30) { if (['entry', 'sl', 'exit'].includes(S.step)) await answer({ text: VOICE[TRADES[S.cur].id][S.step] || 'Plan ke hisaab se' }); else await wait(300); }
  };
  $('#dsim').onclick = (e) => { S.simMic = !S.simMic; if (S.simMic) S.micDenied = false; save(); e.currentTarget.setAttribute('aria-pressed', S.simMic); updatePrompt(); };
  $('#dreset').onclick = () => { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } S = fresh(); save(); location.reload(); };
  const tab = $('#devtab'); tab.onclick = () => { const o = d.classList.toggle('open'); tab.setAttribute('aria-expanded', o); };
}

/* ---------- 13. boot ---------- */
addEventListener('online', () => { if (chat) renderFoot(); });
addEventListener('offline', () => { if (chat) renderFoot(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') { if ($('#sheet').classList.contains('on')) $('#sheet')._close(); else if ($('#menu').classList.contains('on')) closeMenu(); else if (stack.length > 1) { if (chat && stack[stack.length - 1].el === chat) chat = null; back(); } } });
rail();
$('#sbclock').textContent = C().label.split('· ')[1].replace(/ (am|pm)/, '');
document.fonts && document.fonts.ready.then(() => redrawCards());
show(kyro(), 'none');
