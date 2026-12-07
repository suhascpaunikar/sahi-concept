/* =========================================================================
   App wiring: one click handler for everything marked data-act
   ========================================================================= */
const ACT = {
  tab: id => { closeChart(); ST.tab = id; renderAll(); const s = $('#screens .scroll'); if (s) s.scrollTop = 0; },
  quick: () => { ST.quick = !ST.quick; renderAll(); },
  expand: id => {
    if (!ST.quick) { const v = view(id); return v.rolled ? toast(`${v.I.sym} JAN FUT · details aren't part of this prototype`) : openExpiry(id); }
    ST.expanded = ST.expanded === id ? null : id; renderAll();
  },
  roll: id => openRoll(id),
  confirm: id => openRoll(id),
  rollall: () => openRollAll(),
  expiry: id => openExpiry(id),
  overview: () => openOverview(),
  exit: id => openExit(id),
  add: id => addAction(id),
  chart: (id, el) => openChart(id, el.dataset.mode),
  follow: () => { ST.watchNov = 'followed'; renderAll(); toast('RELIANCE FUT now follows the current month', true); },
  unwatch: () => { ST.watchNov = 'removed'; renderAll(); toast('Removed RELIANCE NOV FUT'); },
  cancel: id => cancelPending(id),
  cancelplan: id => { delete ST.plans[id]; renderAll(); toast('Plan cancelled'); },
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
const planKinds = () => Object.fromEntries(Object.keys(ST.plans).map(id => { const s = planState(id); return [id, s && s.k]; }));
function setDay(di) {
  if (di === ST.day) return;
  const was = planKinds();
  if (di < ST.day) {          // going back: undo what happened after that day
    for (const id in ST.rolled) if (ST.rolled[id].day > di) delete ST.rolled[id];
    for (const id in ST.exited) if (ST.exited[id] && ST.exited[id].day > di) delete ST.exited[id];
    for (const id in ST.plans) if (ST.plans[id].day > di) delete ST.plans[id];
    ST.pending = ST.pending.filter(o => o.day <= di); ST.orders = ST.orders.filter(o => o.day <= di);
  }
  ST.day = di; closeOtherSheets(); checkPending();
  const ready = Object.keys(ST.plans).filter(id => { const s = planState(id); return s && s.k === 'ready' && was[id] !== 'ready'; });
  renderAll();
  if (ready.length) toast(`Planned roll ready: ${ready.map(id => INST[id].sym).join(', ')}. Confirm it in Positions`, true);
}
function setOpt(k, v) {
  const n0 = TIMES[ST.time].n;
  ST[k] = v;
  if (k === 'time' && TIMES[v].n < n0)        // an earlier time today: undo rolls made after it
    for (const id in ST.rolled) { const r = ST.rolled[id]; if (r.day === ST.day && r.n > TIMES[v].n) { delete ST.rolled[id]; ST.orders = ST.orders.filter(o => !(o.id === id && o.day === ST.day)); } }
  closeOtherSheets(); checkPending(); renderAll();
}
// a jump starts from the open Dec position
function fresh(id) { delete ST.rolled[id]; delete ST.exited[id]; delete ST.plans[id]; ST.pending = ST.pending.filter(o => o.id !== id); ST.orders = ST.orders.filter(o => o.id !== id); }
function resetDemo() {
  const frame = ST.frame; Object.keys(ST).forEach(k => delete ST[k]); Object.assign(ST, JSON.parse(JSON.stringify(ST0)), { frame });
  Object.assign(API, { tab: 'roll', id: 'rel', two: false, resp: null, code: 0, busy: false });
  closeSheets(); closeChart(); renderAll(); fit(); toast('Demo reset');
}

const DEMO = [
  ['day', 'Day', DAYS.map((d, k) => [k, `${d.short} · ${d.tag}`])],
  ['time', 'Time', Object.entries(TIMES).map(([k, t]) => [k, t.label])],
  ['funds', 'Funds in the account', [['enough', '₹60 L · covers margin'], ['short', '₹28 L · short']]],
  ['outcome', 'When you roll', [['fill', 'Both legs fill'], ['reject', 'Jan leg rejected']]],
  ['route', 'How the roll is sent', [['spread', 'One spread order · idea'], ['today', 'Two orders · today']]],
  ['twoL', 'INFY and SENSEX: a 2L order with two lot sizes', [['yes', 'Exchange accepts'], ['no', 'Not accepted · to check']]],
  ['ban', 'SAIL and the F&O ban', [['normal', `${BAN.normal}% · clear`], ['near', `${BAN.near}% · near`], ['ban', `${BAN.ban}% · in ban`]]],
  ['banPolicy', 'Rolling during a ban', [['block', 'Not allowed · today'], ['allow', 'Allowed if OI doesn\'t rise · idea']]],
  ['chart', 'Charts and watchlist', [['concept', 'Continuous · idea'], ['today', 'One contract · today']]],
];
const controls = () => DEMO.map(([k, label, opts]) => `<div class="dsec"><h2>${esc(label)}</h2><div class="seg">${opts.map(([v, l]) => { const on = String(ST[k]) === String(v); return `<button data-d="${k}:${v}" class="${on ? 'on' : ''}" aria-pressed="${on}">${esc(l)}</button>`; }).join('')}</div></div>`).join('');

const notLate = () => { if (ST.day === 0 || ST.day === 6) setDay(1); };
const JUMPS = [
  ['Idea 1', 'Roll RELIANCE', () => { fresh('rel'); notLate(); Object.assign(ST, { outcome: 'fill', route: 'spread', time: 'mid' }); openRoll('rel'); }],
  ['Idea 1', 'Jan leg rejected: nothing traded', () => { fresh('rel'); notLate(); Object.assign(ST, { outcome: 'reject', route: 'spread', time: 'mid' }); openRoll('rel'); }],
  ['Idea 2', 'Expiry week, all positions', () => { if (DAYS[ST.day].e > 5) setDay(1); openOverview(); }],
  ['Idea 2', 'The day before expiry', () => { fresh('rel'); setDay(5); openExpiry('rel'); }],
  ['Idea 2', 'Expiry day, near the close', () => { fresh('rel'); setDay(6); ST.time = 'close'; }],
  ['Idea 2', 'Copper squared off by Sahi', () => { fresh('cu'); notLate(); openExpiry('cu'); }],
  ['Idea 3', 'When to roll: NIFTY', () => { fresh('nifty'); notLate(); Object.assign(ST, { route: 'spread', time: 'mid' }); openRoll('nifty', { when: true }); }],
  ['Idea 4', 'Continuous chart', () => { ST.chart = 'concept'; openChart('rel', 'cont', 'D'); }],
  ['Idea 4', 'Chart moved, position didn\'t', () => { fresh('rel'); setDay(4); ST.chart = 'concept'; openChart('rel', 'cont', 'D'); }],
  ['Idea 4', 'Your roll on the 15-min chart', () => {
    fresh('rel'); setDay(2); Object.assign(ST, { time: 'mid', outcome: 'fill', route: 'spread', chart: 'concept' });
    doRoll('rel', { ...defaultR(view('rel')), all: false }); ST.time = 'close'; openChart('rel', 'cont', '15m'); }],
  ['Idea 4', 'Expired watchlist row', () => { Object.assign(ST, { chart: 'concept', watchNov: 'expired', tab: 'watchlist' }); }],
  ['Idea 5', 'INFY lot size changes', () => { fresh('infy'); notLate(); Object.assign(ST, { outcome: 'fill', route: 'spread', twoL: 'yes', time: 'mid' }); openRoll('infy'); }],
  ['Idea 5', 'NBCC leaves F&O', () => { fresh('nbcc'); notLate(); openRoll('nbcc'); }],
  ['Idea 6', 'Roll from the Trade API', () => { fresh('rel'); notLate(); ST.time = 'mid'; Object.assign(API, { tab: 'roll', id: 'rel', resp: null }); focusApi(); }],
  ['Idea 6', 'Plan from the Trade API', () => { fresh('rel'); if (eOf('rel') <= 2) setDay(1); Object.assign(API, { tab: 'plan', id: 'rel', resp: null }); focusApi(); }],
  ['Idea 7', 'SAIL in the ban: roll allowed', () => { fresh('sail'); notLate(); Object.assign(ST, { ban: 'ban', banPolicy: 'allow', outcome: 'fill', time: 'mid' }); openRoll('sail'); }],
  ['Idea 8', 'Plan a roll', () => { fresh('rel'); setDay(1); openPlan('rel'); }],
  ['Idea 8', 'Planned roll is ready', () => { fresh('rel'); setDay(1); ST.time = 'mid'; ST.plans.rel = { e: 3, max: 7, day: 1 }; setDay(3); }],
  ['Pre-open', 'Roll queued for 9:15 am', () => { fresh('rel'); setDay(2); Object.assign(ST, { time: 'open', route: 'spread', outcome: 'fill' }); openRoll('rel'); }],
  ['Roll all', 'Every Dec position, one review', () => { IDS.forEach(fresh); if (DAYS[ST.day].e > 5 || ST.day === 6) setDay(1); Object.assign(ST, { outcome: 'fill', route: 'spread' }); openRollAll(); }],
  ['Today', 'Half rolled, two orders', () => { fresh('rel'); notLate(); Object.assign(ST, { outcome: 'reject', route: 'today', time: 'mid' }); openRoll('rel'); }],
  ['Today', 'The ban blocks the roll', () => { fresh('sail'); notLate(); Object.assign(ST, { ban: 'ban', banPolicy: 'block' }); openRoll('sail'); }],
];
function jump(k) { closeSheets(); closeChart(); ST.tab = 'positions'; JUMPS[k][2](); renderAll(); }
function focusApi() {
  if (isNative()) return setTimeout(() => openDemo('api'), 0);
  setTimeout(() => { const b = $('#apibox'); if (!b) return; b.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); b.classList.remove('flash'); void b.offsetWidth; b.classList.add('flash'); }, 30);
}

/* =========================================================================
   Idea 6: Trade API console (a proposal), with idea 8's plan endpoint.
   Requests go to the phone.
   ========================================================================= */
const API = { tab: 'roll', id: 'rel', two: false, resp: null, code: 0, busy: false };
const exchOf = I => I.ex === 'MCX' ? 'MCX' : I.ex === 'BSE' ? 'BFO' : 'NFO';
const r1 = v => Math.round(v * 10) / 10;
const dd = () => `2612${String(DAYS[ST.day].c.d).padStart(2, '0')}`;
// the API sizes a lot change by value, like the app: the whole-lot size nearest the position
function apiQty(id) {
  const I = INST[id], qty = posOf(id).lots * I.lot;
  if (I.noNext) return { qty, lots: 0, qtyNew: 0 };
  const a = Math.max(1, Math.floor(qty / I.lotNext)), lots = Math.abs(a * I.lotNext - qty) <= Math.abs((a + 1) * I.lotNext - qty) ? a : a + 1;
  return { qty, lots, qtyNew: lots * I.lotNext };
}
// how /orders/roll sends it: the spread contract, a 2L order if the lot sizes differ, or two orders only if allowed
function apiRoute(id) { const I = INST[id]; return I.lot === I.lotNext ? 'spread' : ST.twoL === 'yes' ? '2l' : API.two ? 'two' : null; }
const planE = e => e > 3 ? 3 : e - 1;
function apiRequest() {
  const id = API.id, I = INST[id], v = view(id), buy = posOf(id).side > 0, exch = exchOf(I), Q = apiQty(id);
  const lim = I.noNext ? null : defLimit(v, apiRoute(id) || '2l'), from = tradingSym(I, CUR), to = tradingSym(I, NXT);
  if (API.tab === 'roll') return { path: '/v1/orders/roll', body: { exchange: exch, tradingsymbol: from, roll_to: to, lots: 'all', lot_change: 'nearest_by_value',
    order_type: 'SPREAD_LIMIT', spread_limit: lim, allow_two_orders: API.two, move_gtts: true, move_alerts: true, gtt_prices: 'shift_by_gap', one_pnl_line: true, tag: 'monthly-roll' } };
  if (API.tab === 'basket') return { path: '/v1/baskets', body: { execution: 'ALL_OR_NONE', tag: 'monthly-roll', orders: [
    { exchange: exch, tradingsymbol: from, transaction_type: buy ? 'SELL' : 'BUY', quantity: Q.qty, order_type: 'MARKET' },
    { exchange: exch, tradingsymbol: to, transaction_type: buy ? 'BUY' : 'SELL', quantity: Q.qtyNew || Q.qty, order_type: 'LIMIT', price: I.noNext ? null : r2(tk(v.q.nxt + (buy ? 1 : -1) * Math.max(.05, tk(v.q.cur * .0004)))) }] } };
  const pe = Math.max(1, planE(eOf(id))), ci = expIdx(I.ex, CUR) - pe;
  return { path: '/v1/roll-plans', body: { tradingsymbol: from, roll_to: to, check_from: CAL[ci] ? CAL[ci].iso : null, max_yearly_rate: 7.0, lots: 'all', lot_change: 'nearest_by_value',
    move_gtts: true, move_alerts: true, confirm: 'IN_APP', notify: ['push'], tag: 'monthly-roll' } };
}
function rollOk(id) {
  const I = INST[id], r = ST.rolled[id], buy = posOf(id).side > 0, p = posOf(id);
  return { status: 'COMPLETE', roll_id: `RL-${dd()}-0042`, route: { spread: 'SPREAD', '2l': '2L', two: 'TWO_ORDERS' }[r.route], ...(r.route === 'two' ? { sequence: 'DEC_FIRST' } : {}), spread: r.gapFill,
    legs: [{ tradingsymbol: tradingSym(I, CUR), transaction_type: buy ? 'SELL' : 'BUY', quantity: r.from.qty, average_price: r.curFill },
      { tradingsymbol: tradingSym(I, NXT), transaction_type: buy ? 'BUY' : 'SELL', quantity: r.qty, average_price: r.nxtFill }],
    ...(r.qty !== r.from.qty ? { lots: r.lots, quantity_change: r.qty - r.from.qty } : {}), ...(r.banRoll ? { open_interest_change: 0 } : {}),
    gtts_moved: p.orders.filter(o => o.t !== 'al').length, alerts_moved: p.orders.filter(o => o.t === 'al').length,
    margin: { before: Math.round(r.from.margin), after: Math.round(marginOn(I, r.nxtFill * r.qty, 99)) } };
}
function basketOk(id) {
  const I = INST[id], r = ST.rolled[id];
  return { status: 'COMPLETE', basket_id: `BK-${dd()}-0017`, execution: 'ALL_OR_NONE', orders: [
    { tradingsymbol: tradingSym(I, CUR), status: 'COMPLETE', filled_quantity: r.from.qty, average_price: r.curFill },
    { tradingsymbol: tradingSym(I, NXT), status: 'COMPLETE', filled_quantity: r.qty, average_price: r.nxtFill }], gtts: 'UNCHANGED', pnl: 'TWO_LINES' };
}
// [code, body, toast, ok]
function apiRun() {
  const id = API.id, I = INST[id], tab = API.tab, sym = tradingSym(I, CUR);
  const no = (code, reason, message, extra = {}) => [code, { status: 'REJECTED', reason, message, ...extra }, `Trade API: ${message}`, false];
  if (I.ex === 'MCX') return no(422, 'MCX_NOT_SUPPORTED', `The Trade API doesn't list MCX. Roll ${I.sym} in the app.`);
  if (ST.exited[id] || ST.rolled[id] || sqDone(id)) return no(409, 'NO_POSITION', `No open ${sym} position.`);
  if (I.noNext) return tab === 'basket' ? no(422, 'INSTRUMENT_NOT_FOUND', `${tradingSym(I, NXT)} isn't listed: ${I.sym} leaves F&O after ${expiryOf(I)}.`)
    : no(422, 'NO_NEXT_CONTRACT', `${I.sym} has no contract after DEC: it leaves F&O after ${expiryOf(I)}.`);
  const cr = canRollState(id), v = view(id), Q = apiQty(id);
  if (tab === 'plan') {
    const pe = planE(v.e);
    if (pe < 1) return no(422, 'TOO_LATE', 'Too close to expiry to plan. Use /orders/roll.');
    ST.plans[id] = { e: pe, max: 7, day: ST.day, via: 'api' };
    return [201, { status: 'SCHEDULED', plan_id: `RP-${dd()}-0007`, check_from: CAL[expIdx(I.ex, CUR) - pe].iso, max_yearly_rate: 7.0, current_yearly_rate: r1(v.q.yr), confirm: 'IN_APP',
      ...(cr === 'ban' ? { warnings: [`${I.sym} is in the F&O ban. The plan waits while a roll is blocked.`] } : {}),
      message: 'Sahi notifies you when the gap is under your rate. Nothing is sent until you confirm in the app.' }, `Roll plan set for ${I.sym}, from ${planDay(id, pe)}`, true];
  }
  if (cr === 'ban') return no(422, 'FNO_BAN', `${I.sym} is in the F&O ban: JAN can't be opened.`);
  if (cr === 'banok' && tab === 'basket') return no(422, 'FNO_BAN', `Basket orders are checked one by one, so the JAN order would open a new ${I.sym} position in the ban. /orders/roll closes DEC as it opens JAN.`);
  const basket = tab === 'basket', route = basket ? '2l' : apiRoute(id);
  if (!route) return no(409, 'NO_SPREAD_CONTRACT', `${I.sym} has no DEC-JAN spread contract (lot sizes differ), and the exchange doesn't take this 2L order. Set allow_two_orders to send DEC first, then JAN.`);
  const keep = ST.route; ST.route = 'spread';
  const res = doRoll(id, { lots: Q.lots, limit: defLimit(v, route), route, carry: basket ? {} : Object.fromEntries(v.p.orders.map(o => [o.t, true])), shift: 'gap', oneLine: !basket, via: basket ? 'basket' : 'api' });
  ST.route = keep;
  if (res.kind === 'queued') return [202, { status: 'QUEUED', message: `Pre-open: ${basket ? 'the basket goes' : `a ${route === '2l' ? '2L' : 'spread'} order goes`} at 9:15 am, when the market opens.`, spread_limit: res.limit }, `${I.sym} roll queued for 9:15 am`, true];
  if (res.kind === 'pending') return [202, { status: 'OPEN', message: 'Waiting for the spread to reach the limit.' }, `${I.sym} roll order is open`, true];
  if (res.kind === 'aon') return [409, { status: 'CANCELLED', reason: basket ? 'ORDER_REJECTED' : 'LEG_REJECTED', message: `JAN ${basket ? 'order' : 'leg'} outside the price band. ${basket ? 'Basket' : 'Both legs'} cancelled.`, traded_quantity: 0 }, 'API roll cancelled · nothing traded', false];
  if (res.kind === 'half') return [409, { status: 'PARTIAL', reason: 'SECOND_ORDER_REJECTED', message: `DEC filled first, then JAN was rejected (price outside the band). No ${I.sym} futures are held.`,
    orders: [{ tradingsymbol: sym, status: 'COMPLETE', filled_quantity: Q.qty, average_price: res.curFill }, { tradingsymbol: tradingSym(I, NXT), status: 'REJECTED', filled_quantity: 0 }] }, `API roll: DEC closed, JAN rejected`, false];
  return [200, basket ? basketOk(id) : rollOk(id), `${I.sym} rolled by the Trade API`, true];
}
function apiSend() {
  if (API.busy) return;
  API.busy = true; API.resp = null; syncDemo();
  setTimeout(() => {
    const [code, body, msg, ok] = apiRun();
    Object.assign(API, { busy: false, code, resp: body });
    renderAll(); toast(msg, ok);
  }, 600);
}
// JSON with colours; one-decimal numbers are prices or rates, so they get a second decimal
const hl = obj => JSON.stringify(obj, null, 2).replace(/("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?)|([<>&])/g, (m, s, colon, lit, num, ch) =>
  s ? `<span class="${colon ? 'k' : 's'}">${esc(s)}</span>${colon || ''}` : lit ? `<span class="l">${lit}</span>` : num ? `<span class="n">${/\.\d$/.test(num) ? num + '0' : num}</span>` : esc(ch));
const API_ST = { 200: 'OK', 201: 'Created', 202: 'Accepted', 409: 'Conflict', 422: 'Unprocessable' };
const segBtns = (k, opts, cur) => opts.map(([v, l]) => `<button data-d="${k}:${v}" class="${String(cur) === String(v) ? 'on' : ''}" aria-pressed="${String(cur) === String(v)}">${l}</button>`).join('');
function apiPanel(phone) {
  const req = apiRequest(), ok = API.code >= 200 && API.code < 300;
  const st = API.busy ? '<span class="apist">Sending…</span>' : API.resp ? `<span class="apist ${ok ? 'ok' : 'bad'}">${API.code} ${API_ST[API.code]} · ${ok ? 412 : 188} ms</span>` : '<span class="apist">Not sent</span>';
  return `${phone ? '' : '<h1>Trade API</h1><p class="sub">Ideas 6 and 8, a proposal: one call rolls a position, a basket fills all or none, and a plan waits for your tap. Requests go to the phone.</p>'}
  <div class="dbox" id="${phone ? 'apibox-m' : 'apibox'}">
    <div class="dsec"><h2>Endpoint</h2><div class="seg">${segBtns('api', [['roll', 'Roll a position'], ['basket', 'All-or-none basket'], ['plan', 'Plan a roll']], API.tab)}</div></div>
    <div class="dsec"><h2>Position</h2><div class="seg">${segBtns('apiid', IDS.map(i => [i, INST[i].sym]), API.id)}</div></div>
    ${API.tab === 'roll' ? `<div class="dsec"><h2>allow_two_orders</h2><div class="seg">${segBtns('apitwo', [['false', 'false'], ['true', 'true']], API.two)}</div></div>` : ''}
    <div class="dsec"><h2>Request</h2><div class="code"><span class="m">POST</span> ${req.path}\n${hl(req.body)}</div>
      <div class="apibar"><button class="dbtn pri" data-d="send" ${API.busy ? 'disabled' : ''}>Send</button>${st}</div></div>
    ${API.resp ? `<div class="dsec"><h2>Response</h2><div class="code resp ${ok ? 'ok' : 'bad'}">${hl(API.resp)}</div></div>` : ''}
  </div>
  <div class="dbox"><p class="dnote"><b>Today.</b> Sahi's Trade API places one order per request, and baskets are in the works. MCX isn't in the API. A strategy that rolls sends two orders and has to handle a half fill itself.</p>
    <p class="dnote"><b>Proposed.</b> <code>/orders/roll</code> sends both legs as one spread order, or one 2L order when the lot sizes differ, moves GTTs and alerts by the gap, and keeps one P&amp;L line. It refuses clearly: a ban, no next contract, MCX. <code>/baskets</code> with ALL_OR_NONE fills any set of legs together, but leaves stops and P&amp;L as they are. <code>/roll-plans</code> sets a planned roll that you confirm in the app.</p>
    <p class="dnote">Uses the demo's day, time, roll result, 2L setting and SAIL ban. The endpoints and fields are a proposal, not Sahi's API.</p></div>`;
}

/* =========================================================================
   Desktop panel and the phone demo sheet
   ========================================================================= */
const jumpList = () => `<div class="jump">${JUMPS.map(([t, l], k) => `<button data-d="jump:${k}"><b>${t.toUpperCase()}</b>${esc(l)}</button>`).join('')}</div>`;
function devPanel() {
  return `<h1>Futures rollover</h1><p class="sub">Sahi concept, v2: the eight ideas from the full rollover research, on sample data for the December 2026 roll into January.</p>
  <div class="dbox">${controls()}</div>
  <div class="dbox"><h2>Jump to</h2>${jumpList()}</div>
  <div class="dbox"><div class="dsec"><h2>Phone frame</h2><div class="seg">${Object.entries(FRAMES).map(([k, f]) => `<button data-d="frame:${k}" class="${ST.frame === k ? 'on' : ''}">${f.label}</button>`).join('')}</div></div>
    <div class="dsec"><button class="dbtn" data-d="reset">Reset the demo</button></div></div>
  <div class="dbox"><h2>The eight ideas</h2><ol class="ideas">
    <li><b>Roll on the position:</b> one spread order on the exchange's Dec–Jan contract, with its live book; the cost with charges, margin now and after, stops and alerts moved by the gap, one P&amp;L line.</li>
    <li><b>Expiry-week heads-up</b> from E-5, in rupees: the margin steps, the ${CLOSE} close, Christmas, Sahi's copper square-off and the BSE and MCX expiries on one calendar.</li>
    <li><b>When to roll:</b> the gap as a yearly rate against fair (repo less dividends) and the last three rolls, and the pace of the roll against the last three series.</li>
    <li><b>Continuous chart:</b> one rule for chart, watchlist and alerts, two trading days before expiry or at your roll. Joins marked, gaps adjusted, drawings carried; daily and 15-minute.</li>
    <li><b>Guards before the roll:</b> a lot size change (2L order, or two orders with Dec first), a stock leaving F&amp;O, the ban, the pre-open, square off only and the margin steps.</li>
    <li><b>Roll in the Trade API:</b> roll, basket and plan endpoints, with clear refusals. The panel on the right.</li>
    <li><b>Roll during a ban:</b> lot for lot, when it doesn't add open interest. A proposal for Sahi's risk team.</li>
    <li><b>Planned roll:</b> a day and a ceiling on the yearly rate. Sahi readies the roll; you confirm with one tap.</li></ol>
    <p class="dnote" style="margin-top:8px">Also: <b>Roll all</b>, one review for every Dec position, and rolls placed in the pre-open wait for 9:15 am.</p></div>
  <div class="dbox"><h2>Notes</h2>
    <p class="dnote">Prices, lot sizes, open interest, the NBCC exit and the copper square-off time are made up. The rules follow Sahi's FAQ and the exchanges: margin steps from E-4, copper squared off before its tender period, the pre-open from 9:00 am, F&amp;O closing at ${CLOSE}.</p>
    <p class="dnote">Fri 25 Dec is Christmas, so E-2 is Thu 24. Sahi's FAQ stops new stock F&amp;O positions from the Friday before expiry; this demo starts that on Thu 24, which is to confirm with Sahi.</p>
    <p class="dnote">Charges are estimates: brokerage ₹10 or 0.02% an order, STT 0.05% on the futures sell leg, CTT 0.01% on MCX, exchange, SEBI, stamp duty and GST.</p>
    <p class="dnote">Set a control to <b>today</b> to see the problem as it is now.</p></div>`;
}
function demoBody() {
  return `${controls()}<div class="dsec"><h2>Jump to</h2>${jumpList()}</div>
    <div class="dsec" id="demoapi"><h2>Trade API · ideas 6 and 8</h2>${apiPanel(true)}</div>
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
  else if (k === 'apitwo') { API.two = v === 'true'; API.resp = null; syncDemo(); }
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
if (!TIMES[ST.time]) ST.time = 'mid';
fit(); renderAll();
if (document.fonts) document.fonts.ready.then(() => { if (CH.open) paintChart(); });
