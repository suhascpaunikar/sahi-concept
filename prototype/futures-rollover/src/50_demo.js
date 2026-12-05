/* =========================================================================
   App wiring: one click handler for everything marked data-act
   ========================================================================= */
const ACT = {
  tab: id => { closeChart(); ST.tab = id; renderAll(); const s = $('#screens .scroll'); if (s) s.scrollTop = 0; },
  quick: () => { ST.quick = !ST.quick; renderAll(); },
  expand: id => {
    if (!ST.quick) { const v = view(id); return v.rolled ? toast(`${v.I.sym} NOV FUT · details aren't part of this prototype`) : openExpiry(id); }
    ST.expanded = ST.expanded === id ? null : id; renderAll();
  },
  roll: id => openRoll(id),
  expiry: id => openExpiry(id),
  overview: () => openOverview(),
  exit: id => openExit(id),
  add: id => addAction(id),
  chart: (id, el) => openChart(id, el.dataset.mode),
  follow: () => { ST.watchSep = 'followed'; renderAll(); toast('RELIANCE FUT now follows the current month', true); },
  unwatch: () => { ST.watchSep = 'removed'; renderAll(); toast('Removed RELIANCE SEP FUT'); },
  cancel: id => cancelPending(id),
};
app.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el || !app.contains(el)) return;
  const f = ACT[el.dataset.act]; if (!f) return;
  e.preventDefault(); f(el.dataset.id, el);
});

/* =========================================================================
   Demo state
   ========================================================================= */
const closeOtherSheets = () => [...LAYERS].reverse().forEach(l => { if (!l.el.classList.contains('demosheet')) l.close('system'); });
function setDay(di) {
  if (di === ST.day) return;
  if (di < ST.day) {          // going back: undo what happened after that day
    for (const id in ST.rolled) if (ST.rolled[id].day > di) delete ST.rolled[id];
    for (const id in ST.exited) if (ST.exited[id] && ST.exited[id].day > di) delete ST.exited[id];
    ST.pending = ST.pending.filter(o => o.day <= di); ST.orders = ST.orders.filter(o => o.day <= di);
  }
  ST.day = di; closeOtherSheets(); checkPending(); renderAll();
}
function setOpt(k, v) { ST[k] = v; closeOtherSheets(); renderAll(); }
// a jump starts from the open Oct position
function fresh(id) { delete ST.rolled[id]; delete ST.exited[id]; ST.pending = ST.pending.filter(o => o.id !== id); ST.orders = ST.orders.filter(o => o.id !== id); }
function resetDemo() {
  const frame = ST.frame; Object.keys(ST).forEach(k => delete ST[k]); Object.assign(ST, JSON.parse(JSON.stringify(ST0)), { frame });
  Object.assign(API, { tab: 'roll', id: 'rel', resp: null, code: 0, busy: false });
  closeSheets(); closeChart(); renderAll(); fit(); toast('Demo reset');
}

const DEMO = [
  ['day', 'Day', DAYS.map((d, k) => [k, `${d.short} · ${d.tag}`])],
  ['funds', 'Funds in the account', [['enough', '₹40 L · covers margin'], ['short', '₹20 L · short']]],
  ['outcome', 'When you roll', [['fill', 'Both legs fill'], ['reject', 'Nov leg rejected']]],
  ['route', 'How the roll is sent', [['spread', 'One spread order · idea'], ['today', 'Two orders · today']]],
  ['ban', 'SAIL and the F&O ban', [['normal', `${BAN.normal}% · clear`], ['near', `${BAN.near}% · near`], ['ban', `${BAN.ban}% · in ban`]]],
  ['chart', 'Charts and watchlist', [['concept', 'Continuous · idea'], ['today', 'One contract · today']]],
];
const controls = () => DEMO.map(([k, label, opts]) => `<div class="dsec"><h2>${esc(label)}</h2><div class="seg">${opts.map(([v, l]) => { const on = String(ST[k]) === String(v); return `<button data-d="${k}:${v}" class="${on ? 'on' : ''}" aria-pressed="${on}">${l}</button>`; }).join('')}</div></div>`).join('');

const JUMPS = [
  ['Idea 1', 'Roll RELIANCE', () => { fresh('rel'); ST.outcome = 'fill'; ST.route = 'spread'; openRoll('rel'); }],
  ['Idea 1', 'Roll fails: all or none', () => { fresh('rel'); ST.outcome = 'reject'; ST.route = 'spread'; openRoll('rel'); }],
  ['Idea 2', 'Expiry week, all positions', () => { if (DAYS[ST.day].e > 5) setDay(1); openOverview(); }],
  ['Idea 2', 'The day before expiry', () => { fresh('rel'); setDay(5); openExpiry('rel'); }],
  ['Idea 2', 'Copper tender cut-off', () => { fresh('cu'); if (DAYS[ST.day].e > 5) setDay(1); openExpiry('cu'); }],
  ['Idea 3', 'When to roll', () => { fresh('rel'); ST.outcome = 'fill'; openRoll('rel', { when: true }); }],
  ['Idea 4', 'Continuous chart', () => { ST.chart = 'concept'; openChart('rel', 'cont'); }],
  ['Idea 4', 'Expired watchlist row', () => { ST.chart = 'concept'; ST.watchSep = 'expired'; ST.tab = 'watchlist'; }],
  ['Idea 5', 'INFY lot size change', () => { fresh('infy'); ST.outcome = 'fill'; openRoll('infy'); }],
  ['Idea 5', 'SAIL in the F&O ban', () => { fresh('sail'); ST.ban = 'ban'; openRoll('sail'); }],
  ['Idea 6', 'Roll from the Trade API', () => { fresh('rel'); Object.assign(API, { tab: 'roll', id: 'rel', resp: null }); focusApi(); }],
  ['Today', 'Half rolled, two orders', () => { fresh('rel'); ST.outcome = 'reject'; ST.route = 'today'; openRoll('rel'); }],
];
function jump(k) { closeSheets(); closeChart(); ST.tab = 'positions'; JUMPS[k][2](); renderAll(); }
function focusApi() {
  if (isNative()) return setTimeout(() => openDemo('api'), 0);
  setTimeout(() => { const b = $('#apibox'); if (!b) return; b.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); b.classList.remove('flash'); void b.offsetWidth; b.classList.add('flash'); }, 30);
}

/* =========================================================================
   Idea 6: Trade API console (a proposal). Sends to the phone.
   ========================================================================= */
const API = { tab: 'roll', id: 'rel', resp: null, code: 0, busy: false };
const r2 = v => Math.round(v * 100) / 100;
function rollPlan(id) {
  const p = posOf(id), I = INST[id], qty = p.lots * I.lot, a = Math.max(1, Math.floor(qty / I.lotNext));
  const lots = Math.abs(a * I.lotNext - qty) <= Math.abs((a + 1) * I.lotNext - qty) ? a : a + 1;
  return { qty, lots, qtyNew: lots * I.lotNext };
}
function apiRequest() {
  const id = API.id, I = INST[id], p = posOf(id), q = quote(id), plan = rollPlan(id), exch = I.ex === 'MCX' ? 'MCX' : 'NFO', buy = p.side > 0;
  const buf = Math.max(.05, tk(q.cur * .0004));
  if (API.tab === 'roll') return { path: '/v1/orders/roll', body: { exchange: exch, tradingsymbol: tradingSym(I, 'Oct'), roll_to: tradingSym(I, 'Nov'), lots: 'all', lot_change: 'nearest',
    order_type: 'SPREAD_LIMIT', spread_limit: r2(tk(q.gap + p.side * buf)), move_gtts: true, move_alerts: true, one_pnl_line: true, tag: 'monthly-roll' } };
  return { path: '/v1/baskets', body: { execution: 'ALL_OR_NONE', tag: 'monthly-roll', orders: [
    { exchange: exch, tradingsymbol: tradingSym(I, 'Oct'), transaction_type: buy ? 'SELL' : 'BUY', quantity: plan.qty, order_type: 'MARKET' },
    { exchange: exch, tradingsymbol: tradingSym(I, 'Nov'), transaction_type: buy ? 'BUY' : 'SELL', quantity: plan.qtyNew, order_type: 'LIMIT', price: r2(tk(q.nxt + p.side * buf)) }] } };
}
function rollOk(id) {
  const I = INST[id], r = ST.rolled[id], p = posOf(id), buy = p.side > 0;
  return { status: 'COMPLETE', roll_id: `RL-2610${String(DAYS[ST.day].c.d).padStart(2, '0')}-0042`, spread: r.gapFill,
    legs: [{ tradingsymbol: tradingSym(I, 'Oct'), transaction_type: buy ? 'SELL' : 'BUY', quantity: r.from.qty, average_price: r.curFill },
      { tradingsymbol: tradingSym(I, 'Nov'), transaction_type: buy ? 'BUY' : 'SELL', quantity: r.qty, average_price: r.nxtFill }],
    gtts_moved: p.orders.filter(o => o.t !== 'al').length, alerts_moved: p.orders.filter(o => o.t === 'al').length,
    margin: { before: Math.round(r.from.margin), after: Math.round(marginOn(I, r.nxtFill * r.qty, 99)) } };
}
function basketOk(id) {
  const I = INST[id], r = ST.rolled[id];
  return { status: 'COMPLETE', basket_id: `BK-2610${String(DAYS[ST.day].c.d).padStart(2, '0')}-0017`, execution: 'ALL_OR_NONE', orders: [
    { tradingsymbol: tradingSym(I, 'Oct'), status: 'COMPLETE', filled_quantity: r.from.qty, average_price: r.curFill },
    { tradingsymbol: tradingSym(I, 'Nov'), status: 'COMPLETE', filled_quantity: r.qty, average_price: r.nxtFill }] };
}
function apiSend() {
  if (API.busy) return;
  API.busy = true; API.resp = null; syncDemo();
  setTimeout(() => {
    const id = API.id, I = INST[id], basket = API.tab === 'basket';
    let code, body;
    if (ST.exited[id] || ST.rolled[id]) { code = 409; body = { status: 'REJECTED', reason: 'NO_POSITION', message: `No open ${tradingSym(I, 'Oct')} position.` }; }
    else if (canRollState(id) === 'ban') { code = 422; body = { status: 'REJECTED', reason: 'FNO_BAN', message: `${I.sym} is in the F&O ban: Nov can't be opened.` }; }
    else {
      const v = view(id), plan = rollPlan(id), route = ST.route; ST.route = 'spread';
      const res = doRoll(id, { lots: plan.lots, limit: defLimit(v), carry: basket ? {} : Object.fromEntries(v.p.orders.map(o => [o.t, true])), shift: 'gap', oneLine: !basket, via: basket ? 'basket' : 'api' });
      ST.route = route;
      if (res.kind === 'filled') { code = 200; body = basket ? basketOk(id) : rollOk(id); }
      else if (res.kind === 'aon') body = { status: 'CANCELLED', reason: basket ? 'ORDER_REJECTED' : 'LEG_REJECTED', message: `Nov ${basket ? 'order' : 'leg'} outside the price band. ${basket ? 'Basket' : 'Both legs'} cancelled.`, traded_quantity: 0 }, code = 409;
      else { code = 202; body = { status: 'OPEN', message: 'Waiting for the spread to reach the limit.' }; }
    }
    Object.assign(API, { busy: false, code, resp: body });
    renderAll();
    toast(code === 200 ? `${I.sym} rolled by the Trade API` : body.reason === 'LEG_REJECTED' || body.reason === 'ORDER_REJECTED' ? 'API roll cancelled · nothing traded' : `Trade API: ${body.message}`, code === 200);
  }, 600);
}
// JSON with colours; one-decimal numbers are prices, so they get a second decimal
const hl = obj => JSON.stringify(obj, null, 2).replace(/("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?)|([<>&])/g, (m, s, colon, lit, num, ch) =>
  s ? `<span class="${colon ? 'k' : 's'}">${esc(s)}</span>${colon || ''}` : lit ? `<span class="l">${lit}</span>` : num ? `<span class="n">${/\.\d$/.test(num) ? num + '0' : num}</span>` : esc(ch));
const API_ST = { 200: 'OK', 202: 'Accepted', 409: 'Conflict', 422: 'Unprocessable' };
function apiPanel(phone) {
  const req = apiRequest(), ok = API.code === 200;
  const st = API.busy ? '<span class="apist">Sending…</span>' : API.resp ? `<span class="apist ${ok ? 'ok' : 'bad'}">${API.code} ${API_ST[API.code]} · ${ok ? 412 : 188} ms</span>` : '<span class="apist">Not sent</span>';
  return `${phone ? '' : '<h1>Trade API</h1><p class="sub">Idea 6, a proposal: one call rolls a position, or a basket runs all or none. Requests go to the phone.</p>'}
  <div class="dbox" id="${phone ? 'apibox-m' : 'apibox'}">
    <div class="dsec"><h2>Endpoint</h2><div class="seg"><button data-d="api:roll" class="${API.tab === 'roll' ? 'on' : ''}">Roll a position</button><button data-d="api:basket" class="${API.tab === 'basket' ? 'on' : ''}">All-or-none basket</button></div></div>
    <div class="dsec"><h2>Position</h2><div class="seg">${['rel', 'infy', 'sail', 'nifty', 'cu'].map(i => `<button data-d="apiid:${i}" class="${API.id === i ? 'on' : ''}">${INST[i].sym}</button>`).join('')}</div></div>
    <div class="dsec"><h2>Request</h2><div class="code"><span class="m">POST</span> ${req.path}\n${hl(req.body)}</div>
      <div class="apibar"><button class="dbtn pri" data-d="send" ${API.busy ? 'disabled' : ''}>Send</button>${st}</div></div>
    ${API.resp ? `<div class="dsec"><h2>Response</h2><div class="code resp ${ok ? 'ok' : 'bad'}">${hl(API.resp)}</div></div>` : ''}
  </div>
  <div class="dbox"><p class="dnote"><b>Today.</b> Sahi's Trade API places one order per request, and baskets are in the works. A strategy that rolls sends two orders and has to handle a half fill itself.</p>
    <p class="dnote"><b>Proposed.</b> <code>/orders/roll</code> sends both legs as one spread order, moves GTTs and alerts, and keeps one P&amp;L line. <code>/baskets</code> with ALL_OR_NONE fills any set of legs together, but leaves stops and P&amp;L as they are.</p>
    <p class="dnote">Uses the demo's day, roll result and SAIL ban. The endpoints and fields are a proposal, not Sahi's API.</p></div>`;
}

/* =========================================================================
   Desktop panel and the phone demo sheet
   ========================================================================= */
function devPanel() {
  return `<h1>Futures rollover</h1><p class="sub">Sahi concept: the six ideas from the rollover research, on sample data for the October 2026 series.</p>
  <div class="dbox">${controls()}</div>
  <div class="dbox"><h2>Jump to</h2><div class="jump">${JUMPS.map(([t, l], k) => `<button data-d="jump:${k}"><b>${t.toUpperCase()}</b>${l}</button>`).join('')}</div></div>
  <div class="dbox"><div class="dsec"><h2>Phone frame</h2><div class="seg">${Object.entries(FRAMES).map(([k, f]) => `<button data-d="frame:${k}" class="${ST.frame === k ? 'on' : ''}">${f.label}</button>`).join('')}</div></div>
    <div class="dsec"><button class="dbtn" data-d="reset">Reset the demo</button></div></div>
  <div class="dbox"><h2>The six ideas</h2><ol class="ideas">
    <li><b>Roll on the position:</b> the cost in rupees with charges, margin now and after, one spread order, stops and alerts moved, the new lot size, one P&amp;L line.</li>
    <li><b>Expiry-week heads-up</b> from E-5, in rupees, with Roll on each one.</li>
    <li><b>When to roll:</b> Nov's share of open interest, and the gap against the last three rolls.</li>
    <li><b>Continuous chart:</b> months joined and marked; drawings, EMA and watchlist rows follow.</li>
    <li><b>Guards:</b> the F&amp;O ban and a lot size change, flagged before expiry week.</li>
    <li><b>Roll in the Trade API:</b> the panel on the right.</li></ol></div>
  <div class="dbox"><h2>Notes</h2>
    <p class="dnote">Prices, lot sizes and open interest are sample data. The rules follow Sahi's FAQ: margin steps from E-4, no new stock F&amp;O positions from the Friday before expiry, and copper squared off before its tender period.</p>
    <p class="dnote">Tue 20 Oct is a holiday (Dussehra), so Fri 23 is E-2. Charges are estimates: brokerage ₹10 or 0.02% an order, STT 0.05% on the futures sell leg (from 1 Apr 2026), exchange, SEBI, stamp duty and GST.</p>
    <p class="dnote">Set a control to <b>today</b> to see the problem as it is now.</p></div>`;
}
function demoBody() {
  return `${controls()}<div class="dsec"><h2>Jump to</h2><div class="jump">${JUMPS.map(([t, l], k) => `<button data-d="jump:${k}"><b>${t.toUpperCase()}</b>${l}</button>`).join('')}</div></div>
    <div class="dsec" id="demoapi"><h2>Trade API · idea 6</h2>${apiPanel(true)}</div>
    <div class="dsec"><button class="dbtn" data-d="reset">Reset the demo</button></div>`;
}
function openDemo(section) {
  if (!LAYERS.some(l => l.el.classList.contains('demosheet')))
    openSheet(head('Demo controls', 'Not part of the app. Set a control to "today" to compare.') + `<div class="shb" id="demobody">${demoBody()}</div>`, { label: 'Demo controls', cls: 'demosheet' });
  if (section === 'api') setTimeout(() => { const a = $('#demoapi'), b = $('#demobody'); if (a && b) b.scrollTop = a.offsetTop - 8; }, 320);
}
let lastDev = '', lastApi = '';
function syncDemo() {
  const d = devPanel(); if (d !== lastDev) { $('#dev').innerHTML = d; lastDev = d; }
  const a = apiPanel(false); if (a !== lastApi) { $('#apicol').innerHTML = a; lastApi = a; }
  const db = $('#demobody'); if (db) { const t = db.scrollTop; db.innerHTML = demoBody(); db.scrollTop = t; }
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-d]'); if (!t || t.disabled) return;
  const [k, v] = t.dataset.d.split(':');
  if (k === 'reset') resetDemo();
  else if (k === 'jump') jump(+v);
  else if (k === 'frame') { ST.frame = v; save(); fit(); syncDemo(); if (CH.open) paintChart(); }
  else if (k === 'api') { API.tab = v; API.resp = null; syncDemo(); }
  else if (k === 'apiid') { API.id = v; API.resp = null; syncDemo(); }
  else if (k === 'send') apiSend();
  else if (k === 'day') setDay(+v);
  else setOpt(k, v);
});

/* =========================================================================
   Phone frame and start-up
   ========================================================================= */
function fit() {
  const dv = $('#device'), wrap = $('#devwrap');
  if (isNative()) { app.style.cssText = ''; dv.style.transform = ''; wrap.style.width = wrap.style.height = ''; return; }
  const f = FRAMES[ST.frame] || FRAMES.ref, s = Math.min(1, (window.innerHeight - 40) / (f.h + 18));
  app.style.width = f.w + 'px'; app.style.height = f.h + 'px'; app.style.setProperty('--sat', f.sat + 'px'); app.style.setProperty('--sab', f.sab + 'px');
  dv.style.transform = `scale(${s})`; wrap.style.width = (f.w + 18) * s + 'px'; wrap.style.height = (f.h + 18) * s + 'px';
}
$('#demotab').addEventListener('click', () => openDemo());
window.addEventListener('resize', () => { fit(); if (CH.open) paintChart(); });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (CH.menu) { CH.menu = false; paintChartPage(); }
  else if (LAYERS.length) LAYERS[LAYERS.length - 1].close('esc');
  else if (CH.open) closeChart();
});
if (!(ST.day >= 0 && ST.day < DAYS.length)) ST.day = 1;
fit(); renderAll();
if (document.fonts) document.fonts.ready.then(() => { if (CH.open) paintChart(); });
