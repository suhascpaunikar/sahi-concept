/* =========================================================================
   Toast and sheets
   ========================================================================= */
let toastT = 0;
function toast(msg, ok = false) {
  const t = $('#toast');
  t.innerHTML = (ok ? `<span class="tk">${ic('check', 12, 3)}</span>` : '') + `<span>${msg}</span>`;
  t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3200);
  say(msg.replace(/<[^>]+>/g, ''));
}
function say(msg) { const l = $('#sr'); l.textContent = ''; setTimeout(() => { l.textContent = msg; }, 30); }
const buzz = p => { try { if (navigator.vibrate) navigator.vibrate(p); } catch {} };

const LAYERS = [];
function openSheet(html, { label = 'Sheet', onClose, cls = '' } = {}) {
  const el = h(`<div class="layer ${cls}" role="dialog" aria-modal="true" aria-label="${esc(label)}"><div class="scrim"></div><div class="sheet">${html}</div></div>`);
  app.appendChild(el);
  // a phone fires a click right after the tap that opened the sheet: ignore clicks that early
  const t0 = performance.now();
  el.addEventListener('click', e => { if (performance.now() - t0 < 300) { e.stopPropagation(); e.preventDefault(); } }, true);
  const L = { el, sheet: $('.sheet', el), closed: false,
    close(reason = 'dismissed') { if (L.closed) return; L.closed = true; el.classList.remove('in'); const i = LAYERS.indexOf(L); if (i >= 0) LAYERS.splice(i, 1); setTimeout(() => el.remove(), 280); if (onClose) onClose(reason); } };
  $('.scrim', el).addEventListener('click', () => L.close('scrim'));
  el.addEventListener('click', e => { if (e.target.closest('[data-close]')) L.close('x'); });
  LAYERS.push(L); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
  return L;
}
const closeSheets = () => [...LAYERS].reverse().forEach(l => l.close('system'));
const head = (title, sub = '') => `<div class="grab"><i></i></div><div class="shh"><div class="tt"><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div><button class="shx" data-close aria-label="Close">${ic('x', 18)}</button></div>`;
const guard = (kind, title, text, icon) => `<div class="guard ${kind}"><span class="gi">${ic(icon || ({ info: 'info', ok: 'check', bad: 'ban' })[kind] || 'alert', 16)}</span><div><b>${title}</b><div class="gt">${text}</div></div></div>`;
const ruleRow = (k, v, s = '') => `<div class="rule"><span class="rk">${k}</span><span class="rv">${v}${s ? `<small>${s}</small>` : ''}</span></div>`;
// keep a sheet's scroll position when it repaints
function paintSheet(L, html) { const b = $('.shb', L.sheet), top = b ? b.scrollTop : 0; L.sheet.innerHTML = html; const b2 = $('.shb', L.sheet); if (b2) b2.scrollTop = top; }
const minsToClose = () => 9;      // the demo's near-close time is 3:31 pm
const dayTag = di => `${DAYS[di].short} Dec`;

/* =========================================================================
   Screens
   ========================================================================= */
function renderAll() {
  const host = $('#screens'), sc = $('.scroll', host), keep = sc ? { tab: host.dataset.tab, top: sc.scrollTop } : null;
  host.innerHTML = ST.tab === 'watchlist' ? scrWatch() : ST.tab === 'orders' ? scrOrders() : scrPositions();
  host.dataset.tab = ST.tab;
  if (keep && keep.tab === ST.tab) { const s2 = $('.scroll', host); if (s2) s2.scrollTop = keep.top; }
  renderNav(); syncDemo(); save();
  if (CH.open) paintChartPage();
}
function renderNav() {
  const due = DAYS[ST.day].e <= 5 ? views().filter(v => !v.rolled).length : 0;
  $('#nav').innerHTML = [['watchlist', 'Watchlist', 'list'], ['orders', 'Orders', 'file'], ['positions', 'Positions', 'brief']].map(([k, l, i]) =>
    `<button class="${ST.tab === k ? 'on' : ''}" data-act="tab" data-id="${k}" ${ST.tab === k ? 'aria-current="page"' : ''}>${ic(i, 22, 1.7)}<span>${l}</span>${k === 'positions' && due ? `<span class="bdg" aria-label="${due} futures expire soon">${due}</span>` : ''}</button>`).join('');
}

/* ---- Positions (ideas 1, 2, 5 and 8 live here) ---- */
const sqPrice = id => futBar(id, calIdx(SQ.iso), CUR).c;
function scrPositions() {
  const d = DAYS[ST.day], vs = views(), total = vs.reduce((a, v) => a + v.pnl, 0), free = freeFunds();
  const closedN = Object.keys(ST.exited).length + Object.values(ST.rolled).filter(r => !r.oneLine).length + IDS.filter(sqDone).length;
  const sq = IDS.filter(sqDone).map(id => { const I = INST[id], p = posOf(id), x = sqPrice(id), b = (x - p.avg) * p.side * p.lots * I.lot;
    return `<div class="notice bad">${ic('truck', 18, 1.8)}<span><b>Sahi squared off ${contractName(I, CUR)}</b><small>${SQ.label}, before the tender period · ${rsS(b)} at ${px(x)}</small></span></div>`; }).join('');
  return `<section class="scr">
    <header class="phead"><h1>Positions</h1><button class="qa" data-act="quick" role="switch" aria-checked="${ST.quick}"><span>Quick actions</span><span class="sw ${ST.quick ? 'on' : ''}"></span></button></header>
    <div class="scroll">
      <div class="sumcard"><div><div class="k">Total P&amp;L</div><div class="v ${total >= 0 ? 'up' : 'dn'}">${rsS(total)}</div></div><div class="r"><div class="k">Free funds</div><div class="v2 ${free < 0 ? 'dn' : ''}">${lakh(free)}</div></div></div>
      ${d.e <= 5 && vs.some(v => !v.rolled) ? banner() : ''}${sq}
      <div class="ptabs"><span class="on">Open (${vs.length})</span><span>Closed (${closedN})</span></div>
      ${vs.length ? `<div class="plist">${vs.map(row).join('')}</div>` : '<p class="empty">No open positions.</p>'}
      <p class="foot">Sample data. ${d.label} 2026, ${TIMES[ST.time].t}: ${d.e ? `${plural(d.e, 'trading day')} to NSE's Dec expiry on Tue 29 Dec. Fri 25 Dec is a holiday.` : `NSE's Dec expiry day. F&amp;O closes at ${CLOSE}.`}</p>
    </div></section>`;
}
function banner() {
  const d = DAYS[ST.day], n = views().filter(v => !v.rolled).length, extra = extraMargin(), free = Math.max(0, freeFunds()), short = extra > free;
  const b = d.e === 0 ? `Expiry day · ${plural(n, 'future')} to roll or exit` : `Expiry week · ${plural(n, 'future')} expiring`;
  const s = d.e === 0 ? (ST.time === 'close' ? `${minsToClose()} min to the ${CLOSE} close · stock futures held past it go to delivery` : `Stock futures held past ${CLOSE} go to delivery`)
    : extra > 0 ? (short ? `Short ${lakh(extra - free)} for margin due 9:00 am ${nextStep()}` : `Funds cover ${lakh(extra)} margin due ${nextStep()}`)
    : 'Review the deadlines';
  return `<button class="xban ${short || d.e === 0 ? 'bad' : ''}" data-act="overview">${ic('cal', 20, 1.8)}<span class="xt"><b>${b}</b><small>${s}</small></span><span class="xgo">Review${ic('chevR', 14, 2.2)}</span></button>`;
}
function row(v) {
  const I = v.I, open = ST.quick && ST.expanded === v.id;
  const l3 = v.rolled ? `<div class="l3">${v.rolled.oneLine ? `One line since ${v.p.opened} · Dec booked ${rsS(v.booked)}, realised` : `Jan only · Dec's ${rsS(v.booked)} is in Closed`}</div>` : '';
  return `<div class="prow ${open ? 'open' : ''}">
    <button class="rtap" data-act="expand" data-id="${v.id}" aria-expanded="${open}">
      <div class="l1"><span class="nm">${I.sym}</span><span class="ct">${v.month.toUpperCase()} FUT${exTag(I)}</span><span class="pl ${v.pnl >= 0 ? 'up' : 'dn'}">${rsS(v.pnl)}</span></div>
      <div class="l2"><span>${v.side > 0 ? 'Buy' : 'Sell'} ${qf(v.qty)} · ${plural(v.lots, 'lot')}</span><span>Avg ${px(v.avg)}</span><span class="ltp">LTP ${px(v.ltp)}</span></div>${l3}
    </button>${chips(v)}${headsUp(v)}${open ? acts(v) : ''}</div>`;
}
function chips(v) {
  const I = v.I, out = [], cr = canRollState(v.id), pl = planState(v.id);
  if (v.rolled) out.push(`<span class="gchip ok">${ic('roll', 12, 2.2)}Rolled from Dec on ${dayTag(v.rolled.day)}</span>`);
  else {
    if (I.noNext) out.push(`<span class="gchip bad">${ic('xc', 12, 2.2)}Leaves F&amp;O after ${expiryOf(I).replace(/ \w+$/, '')} · no Jan</span>`);
    if (I.lotNext && I.lotNext !== I.lot) out.push(`<span class="gchip warn">${ic('alert', 12, 2.2)}Jan lot ${qf(I.lotNext)} · Dec ${qf(I.lot)}</span>`);
    if (v.id === 'sail' && ST.ban === 'near') out.push(`<span class="gchip warn">${ic('alert', 12, 2.2)}Near F&amp;O ban · ${BAN.near}% of limit</span>`);
    if (cr === 'ban') out.push(`<span class="gchip bad">${ic('ban', 12, 2.2)}In F&amp;O ban · can't open Jan</span>`);
    if (cr === 'banok') out.push(`<span class="gchip warn">${ic('ban', 12, 2.2)}In F&amp;O ban · roll allowed, no new OI</span>`);
    if (DAYS[ST.day].e > 5) out.push(`<span class="gchip">${ic('cal', 12, 2)}Expires ${expiryOf(I)}</span>`);
    if (pl && pl.k === 'set') out.push(`<span class="gchip info">${ic('calCheck', 12, 2.2)}Roll planned · ${planDay(v.id, pl.pl.e).replace(/ \w+$/, '')} if under ${pl.pl.max.toFixed(1)}%/yr</span>`);
  }
  const pend = ST.pending.find(o => o.id === v.id);
  if (pend) out.push(`<span class="gchip info">${ic('clock', 12, 2.2)}${pend.kind === 'queued' ? 'Roll queued for 9:15 am' : 'Roll order open'}</span>`);
  return out.length ? `<div class="chips">${out.join('')}</div>` : '';
}
// Idea 2: the heads-up on the position, in rupees, from the start of expiry week. Idea 8: a planned roll that's due.
function headsUp(v) {
  const d = DAYS[ST.day], I = v.I, e = v.e;
  if (v.rolled || d.e > 5) return '';
  const pl = planState(v.id);
  if (pl && pl.k !== 'set') return planHu(v, pl);
  const cv = v.ltp * v.qty, cr = canRollState(v.id), close = ST.time === 'close';
  let cls = '', b, s, icon = 'clock', exit = false;
  if (I.noNext) {
    cls = e <= 1 ? 'bad' : ''; icon = 'xc'; exit = true;
    b = `No January contract · ${I.sym} leaves F&amp;O`;
    s = e === 0 ? `Held past ${CLOSE} today: you take delivery of ${qf(v.qty)}` : `Exit by ${expiryOf(I)}, or take delivery of ${qf(v.qty)}`;
  } else if (I.kind === 'stock') {
    if (e >= 2) { b = `Margin ${lakh(v.margin)} → ${lakh(marginOn(I, cv, 1))} on Mon 28`; s = e > 2 ? 'No adding from Thu 24 · expires Tue 29' : 'Square off only from today · expires Tue 29'; }
    else if (e === 1) { cls = 'bad'; b = `Margin ${lakh(v.margin)} → ${lakh(cv)} tomorrow`; s = `Expires tomorrow · delivery if held past ${CLOSE}`; }
    else { cls = 'bad'; b = close ? `${minsToClose()} min to the ${CLOSE} close` : `Expiry today · margin ${lakh(v.margin)}`; s = `Held past ${CLOSE}: ${v.side > 0 ? 'you take' : 'you give'} delivery of ${qf(v.qty)}`; }
  } else if (I.kind === 'commodity') {
    icon = 'truck';
    if (d.iso < SQ.iso) { b = `Sahi squares this off ${SQ.label}`; s = `Before the tender period, ${SQ.tender}`; }
    else { cls = 'bad'; b = `Sahi squares this off tonight, ${SQ.time}`; s = 'The tender period starts tomorrow'; }
  } else if (I.ex === 'BSE') { cls = 'calm'; b = `Expires ${expiryOf(I)} on BSE · cash settled`; s = `Two trading days after NSE's Dec expiry`; }
  else if (e >= 2) { cls = 'calm'; b = `Expires ${expiryOf(I)} · settles in cash`; s = `Trading closes at ${CLOSE} on expiry day`; }
  else if (e === 1) { b = 'Expires tomorrow · settles in cash'; s = 'No spread margin benefit on expiry day'; }
  else { cls = 'bad'; b = close ? `${minsToClose()} min to the ${CLOSE} close` : 'Expiry today · settles in cash at the close'; s = 'No spread margin benefit today'; }
  const lock = cr === 'ban';
  const btn = exit ? `<button class="rb" data-act="exit" data-id="${v.id}">Exit</button>`
    : `<button class="rb ${lock ? 'na' : ''}" data-act="roll" data-id="${v.id}">${lock ? ic('lock', 13, 2.2) : ''}Roll</button>`;
  return `<div class="hu ${cls}"><span class="hi">${ic(icon, 16)}</span><button class="ht" data-act="expiry" data-id="${v.id}"><b>${b}</b><small>${s}</small></button>${btn}</div>`;
}
function planHu(v, pl) {
  const max = pl.pl.max.toFixed(1), yr = pl.yr.toFixed(1);
  if (pl.k === 'ready') return `<div class="hu ok"><span class="hi">${ic('calCheck', 16)}</span><button class="ht" data-act="confirm" data-id="${v.id}"><b>Planned roll ready · ${yr}% a year</b><small>Under your ${max}% · confirm with one tap</small></button><button class="rb" data-act="confirm" data-id="${v.id}">Confirm</button></div>`;
  const s = pl.blocked ? `${v.I.sym} is in the F&amp;O ban` : v.e === 0 ? 'Your plan ends today' : `Over your ${max}% · checks again tomorrow`;
  return `<div class="hu calm"><span class="hi">${ic('calCheck', 16)}</span><button class="ht" data-act="confirm" data-id="${v.id}"><b>Planned roll waiting · ${yr}% a year</b><small>${s}</small></button><button class="rb" data-act="confirm" data-id="${v.id}">Review</button></div>`;
}
function acts(v) {
  const blocked = v.I.kind === 'stock' && !v.rolled && v.e <= 2;
  return `<div class="qacts">
    <button class="qb" data-act="add" data-id="${v.id}" aria-disabled="${blocked}">${blocked ? ic('lock', 13, 2.2) : ''}Add</button>
    <button class="qb" data-act="exit" data-id="${v.id}">Exit</button>
    ${v.rolled || v.I.noNext ? '' : `<button class="qb pri" data-act="roll" data-id="${v.id}">${ic('roll', 14, 2.2)}Roll</button>`}
    <button class="qi" data-act="chart" data-id="${v.id}" aria-label="Chart">${ic('chart', 18, 1.8)}</button></div>`;
}
function addAction(id) {
  const v = view(id);
  if (v.I.kind === 'stock' && !v.rolled && v.e <= 2) return toast(`From Thu 24 Dec, Dec stock futures are square off only. ${v.I.noNext ? '' : 'Roll to add in Jan.'}`);
  toast('Add uses your 1-tap defaults · not part of this prototype');
}

/* ---- Idea 2: expiry week, all positions, with the expiry calendar ---- */
const XDAYS = [['2026-12-21', 'M', 21], ['2026-12-22', 'T', 22], ['2026-12-23', 'W', 23], ['2026-12-24', 'T', 24], ['2026-12-25', 'F', 25], ['2026-12-28', 'M', 28], ['2026-12-29', 'T', 29], ['2026-12-30', 'W', 30], ['2026-12-31', 'T', 31]];
function xcal() {
  const today = DAYS[ST.day].iso, has = id => views().some(v => v.id === id && !v.rolled);
  const stocks = views().some(v => !v.rolled && v.I.kind === 'stock');
  const mark = iso => {
    const m = [];
    if (iso === '2026-12-22' && stocks) m.push('w');
    if (iso === '2026-12-24' && stocks) m.push('w');
    if (iso === '2026-12-28' && (stocks || has('cu'))) m.push(has('cu') ? 'b' : 'w');
    if (iso === '2026-12-29') m.push('b');
    if (iso === '2026-12-31' && (has('sensex') || has('cu'))) m.push('b');
    return m;
  };
  const cells = XDAYS.map(([iso, w, d]) => { const hol = iso === '2026-12-25', now = iso === today, m = mark(iso);
    return `<div class="xc ${hol ? 'hol' : ''} ${now ? 'now' : ''} ${iso < today ? 'past' : ''}"><small>${w}</small><b>${d}</b><span class="xd">${m.map(k => `<i class="${k}"></i>`).join('')}</span></div>`; }).join('');
  const ev = [];
  if (stocks) ev.push(['w', 'Tue 22 to Thu 24', 'Stock margin steps up each day; no adding Dec from Thu 24']);
  ev.push(['h', 'Fri 25', 'Christmas · market closed']);
  if (stocks) ev.push(['w', 'Mon 28, 9:00 am', 'Stock futures need 50% of contract value']);
  if (has('cu')) ev.push(['b', SQ.label, 'Sahi squares off COPPER DEC FUT']);
  ev.push(['b', `Tue 29, ${CLOSE}`, `NSE's Dec expiry: ${views().filter(v => !v.rolled && v.I.ex === 'NSE').map(v => v.I.sym).join(', ') || 'nothing left'}`]);
  if (has('sensex') || has('cu')) ev.push(['b', 'Thu 31', [has('sensex') && 'SENSEX on BSE', has('cu') && 'COPPER on MCX'].filter(Boolean).join(', ') + ' expire']);
  return `<div class="xcal" role="img" aria-label="Expiry calendar, Mon 21 to Thu 31 December">${cells}</div>
    <div class="xev">${ev.map(([k, t, s]) => `<div class="xe"><i class="${k}"></i><span><b>${t}</b> · ${s}</span></div>`).join('')}</div>`;
}
function deadline(v) {
  const e = v.e, I = v.I, cv = v.ltp * v.qty;
  if (I.noNext) return [`Leaves F&amp;O · no Jan · exit, or take delivery on Tue 29`, e <= 1 ? 'b' : 'w'];
  if (I.kind === 'stock') {
    if (e >= 3) return [`Margin ${lakh(v.margin)} → ${lakh(marginOn(I, cv, 1))} on Mon 28 · no adding from Thu 24`, 'w'];
    if (e === 2) return [`Square off only from today · margin ${lakh(marginOn(I, cv, 1))} on Mon 28`, 'w'];
    if (e === 1) return [`Margin ${lakh(v.margin)} today · delivery if held into tomorrow`, 'b'];
    return [`Expiry today · delivery of ${qf(v.qty)} shares if held past ${CLOSE}`, 'b'];
  }
  if (I.kind === 'commodity') return DAYS[ST.day].iso < SQ.iso ? [`Squared off by Sahi ${SQ.label} · before tender`, 'w'] : [`Squared off by Sahi tonight, ${SQ.time} · before tender`, 'b'];
  if (I.ex === 'BSE') return [`Settles in cash on ${expiryOf(I)} on BSE · Jan lot ${I.lotNext}`, ''];
  return e > 0 ? [`Settles in cash on ${expiryOf(I)} · no delivery margin`, ''] : [`Settles in cash today at the close`, 'b'];
}
function openOverview() {
  const d = DAYS[ST.day], vs = views().filter(v => !v.rolled), extra = extraMargin(), free = freeFunds(), due = d.e >= 2 ? 'on Mon 28 Dec, after the three-day break' : 'tomorrow';
  const money = d.e === 0 ? guard('bad', 'Expiry day', `Stock futures held past ${CLOSE} go to delivery. NIFTY settles in cash at the close.`, 'truck')
    : extra > 0 ? (extra > Math.max(0, free)
      ? guard('bad', `Short by ${lakh(extra - Math.max(0, free))}`, `Your stock futures need ${lakh(extra)} more margin by 9:00 am ${due}. Free funds now: ${lakh(free)}. Roll, exit or add funds before then.`, 'wallet')
      : guard('ok', 'Your funds cover the next step', `Your stock futures need ${lakh(extra)} more margin by 9:00 am ${due}. Free funds now: ${lakh(free)}.`, 'wallet')) : '';
  const rows = vs.map(v => { const [t, c] = deadline(v), cr = canRollState(v.id);
    const btn = cr === 'nonext' ? `<button class="ob ghost" data-act="exit" data-id="${v.id}">Exit</button>` : `<button class="ob ${cr === 'ban' ? 'ghost' : ''}" data-act="roll" data-id="${v.id}">${cr === 'ban' ? ic('lock', 13, 2.2) : ''}Roll</button>`;
    return `<div class="ovr"><button class="ot" data-act="expiry" data-id="${v.id}"><b>${v.I.sym} <span class="mut" style="font-weight:400;font-size:12px">DEC FUT${exTag(v.I)}</span></b><small class="${c}">${t}</small></button>${btn}</div>`; }).join('');
  const n = rollAllItems().filter(x => x.can).length;
  openSheet(head('Expiry week', `${d.label} · ${d.e ? `${plural(d.e, 'trading day')} to NSE's Dec expiry` : 'NSE\'s Dec expiry day'}`) +
    `<div class="shb">${xcal()}${money}<div class="box" style="padding-top:0;padding-bottom:0">${rows || '<p class="note">Everything is rolled.</p>'}</div>
      <p class="note">Sahi collects margin by 9:00 am each day. F&amp;O trading closes at ${CLOSE}.</p></div>
    <div class="shf"><button class="cta" data-act="rollall" ${n ? '' : 'disabled'}>${n ? `Roll all · ${plural(n, 'position')}` : 'Nothing left to roll'}<small>${n ? 'One review, then one tap' : ''}</small></button></div>`, { label: 'Expiry week' });
}

/* ---- Idea 2: one position's expiry week ---- */
function stair(v) {
  const e = v.e, cv = v.ltp * v.qty, cols = [];
  if (e > 5) cols.push({ d: `${DAYS[ST.day].short}`, m: v.margin, now: true });
  WEEK.forEach(w => cols.push(w.hol ? { d: w.d, hol: true } : { d: w.d, m: marginOn(v.I, cv, w.e), now: w.e === e, past: w.e > e, top: w.e === 0 }));
  return `<div class="stair" role="img" aria-label="Margin to hold on each day of expiry week, rising to ${lakhW(cv)} on expiry day">${cols.map(c => c.hol
    ? `<div class="col hol"><span class="amt">Closed</span><span class="bar" style="height:6px"></span><span class="dl">${c.d.replace(' ', '<br>')}</span></div>`
    : `<div class="col ${c.now ? 'now' : c.past ? 'past' : ''} ${c.top && !c.now ? 'top' : ''}"><span class="amt">${(c.m / 1e5).toFixed(c.m >= 1e6 ? 1 : 2)}L</span><span class="bar" style="height:${Math.max(4, c.m / cv * 104).toFixed(1)}px"></span><span class="dl">${c.d.replace(' ', '<br>')}${c.now ? '<br>today' : ''}</span></div>`).join('')}</div>`;
}
function fundsLine(v) {
  const e = v.e, cv = v.ltp * v.qty, free = freeFunds();
  if (e === 0) return 'Margin is at its peak today';
  const need = marginOn(v.I, cv, e >= 2 ? 1 : 0) - v.margin;
  return `This position needs ${lakh(need)} more by 9:00 am ${e >= 2 ? 'Mon 28 Dec' : 'tomorrow'}${need > free ? ', more than your free funds' : ''}`;
}
function remindLabel(id) {
  const e = eOf(id), when = e > 3 ? `on ${planDay(id, 3)}, 9:00 am` : 'today at 2:30 pm';
  return ST.reminders[id] ? `Reminder set ${when}` : `Remind me ${when}`;
}
const preopenRule = () => ruleRow('Pre-open', 'From Tue 22, Jan joins the 9:00 am auction', 'Only as single orders: a spread or 2L order waits until 9:15 am. Market orders must be in by 9:05 am');
function openExpiry(id) {
  const v = view(id), I = v.I, e = v.e;
  if (v.rolled) return toast(`${I.sym} is on Jan now`);
  let body = '', sub;
  if (I.kind === 'stock') {
    const cv = v.ltp * v.qty;
    sub = `Expires ${expiryOf(I)} · ${e ? plural(e, 'trading day') + ' left' : 'expiry day'}`;
    if (I.noNext) body += guard('bad', `${I.sym} leaves F&amp;O after this expiry`, 'NSE dropped it in its last review. No January contract is listed, so this position can\'t be rolled: exit it, or hold it for delivery.', 'xc');
    body += `<p class="hero" ${I.noNext ? 'style="margin-top:12px"' : ''}>${e >= 2 ? `If you hold, margin on this position goes from <b>${lakhW(v.margin)}</b> today to <b>${lakhW(marginOn(I, cv, 1))}</b> on Mon 28 Dec and <b>${lakhW(cv)}</b> on expiry day.`
      : e === 1 ? `Margin today is <b>${lakhW(v.margin)}</b>, half the contract value. Tomorrow it's the full value, <b>${lakhW(cv)}</b>.`
      : `Margin today is the full contract value, <b>${lakhW(cv)}</b>. Held past ${CLOSE}, this ${v.side > 0 ? 'buy takes' : 'sell gives'} delivery.`}</p>`;
    body += stair(v);
    body += `<div class="rules">
      ${ruleRow('New positions', e > 2 ? 'Allowed until Wed 23 Dec' : 'Square off only', 'Sahi\'s FAQ says from the Friday before expiry. Fri 25 Dec is a holiday, so this demo starts it on Thu 24, the session before: to confirm with Sahi')}
      ${ruleRow('Margin steps', 'Tue 22 to Thu 24: base +10%, +25%, +45%', 'Then 50% of contract value on Mon 28 and 100% on expiry day, by 9:00 am. Base: the higher of VaR + ELM or 20%')}
      ${ruleRow('Spread benefit', 'None on Tue 29, expiry day', 'Single-stock calendar spreads, since May 2026')}
      ${I.noNext ? '' : preopenRule()}
      ${ruleRow('Held to expiry', v.side > 0 ? `You take ${qf(v.qty)} shares and pay ${lakhW(cv)}` : `You deliver ${qf(v.qty)} shares from your demat`, `If you still hold it at the ${CLOSE} close on Tue 29 Dec`)}
      ${ruleRow('Your funds', `${lakh(freeFunds())} free now`, fundsLine(v))}</div>`;
  } else if (I.kind === 'commodity') {
    sub = `MCX · expires ${expiryOf(I)} · deliverable`;
    body += `<p class="hero">Sahi squares this off <b>${DAYS[ST.day].iso < SQ.iso ? `on ${SQ.label}` : `tonight, ${SQ.time}`}</b>, before the tender period starts on Tue 29 Dec. Roll before then to keep the trade.</p>`;
    body += `<div class="rules">${ruleRow('Contract', 'COPPER DEC FUT, deliverable', `Base metal on MCX, expires ${expiryOf(I)}`)}${ruleRow('Tender period', SQ.tender, 'The last three trading days of the contract')}${ruleRow('Square-off', SQ.label, 'Sahi\'s FAQ says the evening before the tender period. The time is a sample: the idea is to show Sahi\'s own time on the position')}${ruleRow('Roll', 'In the app', 'Sahi\'s Trade API doesn\'t list MCX')}${ruleRow('Margin now', lakh(v.margin))}</div>`;
  } else {
    sub = `${I.ex === 'BSE' ? 'BSE · ' : ''}Expires ${expiryOf(I)} · ${e ? plural(e, 'trading day') + ' left' : 'expiry day'}`;
    body += `<p class="hero">This settles in cash ${e > 0 ? `on <b>${expiryOf(I)}</b>` : '<b>today</b>'} at the final settlement price. No delivery, so no delivery margin.</p>`;
    body += `<div class="rules">${ruleRow('Settlement', 'Cash, at the closing price', 'Index futures have no delivery')}
      ${I.ex === 'BSE' ? ruleRow('Expiry', `${expiryOf(I)}, on BSE`, 'Two trading days after NSE\'s Dec expiry, so it keeps its own deadline') : ''}
      ${I.lotNext !== I.lot ? ruleRow('Lot size', `Jan ${I.lotNext}, Dec ${I.lot}`, 'Lot sizes change from January. The same number of lots holds more units, so the roll sizes by value') : ''}
      ${ruleRow('Spread benefit', 'None on expiry day', 'Index calendar spreads, since Feb 2025: holding Dec and Jan together needs full margin on both')}
      ${I.ex === 'NSE' ? preopenRule() : ''}
      ${ruleRow('Margin now', lakh(v.margin), 'Stays the same through expiry week')}</div>`;
  }
  const cr = canRollState(id);
  const cta = cr === 'nonext' ? `<button class="cta" data-act="exit" data-id="${id}">Exit Dec</button>`
    : `<button class="btn2" data-act="exit" data-id="${id}">Exit</button><button class="cta" data-act="roll" data-id="${id}">${cr === 'ban' ? `<span style="display:flex;align-items:center;gap:6px">${ic('lock', 14, 2.2)}Why no roll?</span>` : 'Roll to Jan'}</button>`;
  const L = openSheet(head(`${I.sym} DEC FUT`, sub) + `<div class="shb">${body}<button class="lnk" data-r="remind">${remindLabel(id)}</button></div><div class="shf">${cta}</div>`, { label: `${I.sym} expiry week` });
  L.sheet.addEventListener('click', ev => { if (!ev.target.closest('[data-r="remind"]')) return; ST.reminders[id] = true; save(); ev.target.closest('[data-r]').textContent = remindLabel(id); toast('Reminder set', true); });
}

/* ---- Exit ---- */
function openExit(id) {
  closeSheets(); const v = view(id);
  const L = openSheet(head(`Exit ${v.I.sym} ${v.month.toUpperCase()} FUT`, `${v.side > 0 ? 'Sell' : 'Buy'} ${qf(v.qty)} at market`) +
    `<div class="shb"><div class="box"><div class="kv"><span>P&amp;L</span><span class="${v.pnl >= 0 ? 'up' : 'dn'}">${rsS(v.pnl)}</span></div><div class="kv"><span>LTP</span><span>${px(v.ltp)}</span></div><div class="kv"><span>Margin freed</span><span>${lakh(v.margin)}</span></div></div>
      ${ST.time === 'open' ? guard('info', 'Pre-open', 'A market order in the auction must be in by 9:05 am. It fills at 9:15 am at the auction price.', 'sunrise') : ''}</div>
    <div class="shf"><button class="cta sell" data-r="go">Exit at market</button></div>`, { label: 'Exit position' });
  L.sheet.addEventListener('click', e => {
    if (!e.target.closest('[data-r="go"]')) return;
    ST.exited[id] = { day: ST.day }; ST.pending = ST.pending.filter(o => o.id !== id); delete ST.plans[id]; if (ST.expanded === id) ST.expanded = null;
    ST.orders.unshift({ kind: 'exit', id, day: ST.day, time: otime(), side: v.side, qty: v.qty, price: v.ltp, month: v.month });
    L.close(); renderAll(); toast(`Exited ${v.I.sym} ${v.month.toUpperCase()} FUT`, true);
  });
}

/* =========================================================================
   Idea 4 on the watchlist: rows that follow the current month, by the
   same rule as the chart: two trading days before expiry, or at your roll
   ========================================================================= */
const switchIdx = id => expIdx(INST[id].ex, CUR) - 2;
function contMonth(id, di = ST.day) { const r = ST.rolled[id]; return (r && r.day <= di) || DAYS[di].i >= switchIdx(id) ? NXT : CUR; }
function wrow(id, cont) {
  const I = INST[id], q = quote(id), r = ST.rolled[id], m = cont ? contMonth(id) : CUR, onJ = m === NXT, name = cont ? `${I.sym} FUT` : contractName(I, CUR);
  const sw = dShort(CAL[switchIdx(id)]), swL = dLong(CAL[switchIdx(id)]);
  const sub = !cont ? (I.noNext ? 'Last F&amp;O month · leaves F&amp;O after 29 Dec' : `${I.ex === 'NSE' ? '' : I.ex + ' · '}Expires ${expiryOf(I)}`)
    : onJ ? (r && r.day <= ST.day && DAYS[r.day].i < switchIdx(id) ? `Now JAN · you rolled on ${dayTag(r.day)}` : `Now JAN · moved on ${sw}`) : `Now DEC · moves to JAN on ${swL}`;
  const p = onJ ? q.nxt : q.cur, c = onJ ? q.chgN : q.chg, cp = onJ ? q.chgNPct : q.chgPct;
  return `<button class="wrow" data-act="chart" data-id="${id}" data-mode="${cont ? 'cont' : CUR}"><span class="wt"><b>${name}${cont ? `<span class="ctag">${ic('link', 10, 2.6)}Current month</span>` : ''}</b><small>${sub}</small></span><span class="wp"><b>${px(p)}</b><small class="${c >= 0 ? 'up' : 'dn'}">${c >= 0 ? '+' : '−'}${nf(c, 2)} (${nf(cp, 2)}%)</small></span></button>`;
}
function scrWatch() {
  const concept = ST.chart === 'concept';
  const nov = ST.watchNov === 'removed' ? '' : ST.watchNov === 'followed' ? wrow('rel', concept)
    : `<div class="wrow exp"><span class="wt"><b>RELIANCE NOV FUT</b><small>Expired Mon 23 Nov · no live prices</small></span>${concept ? '<button class="wfix" data-act="follow">Follow current month</button>' : '<button class="wfix ghost" data-act="unwatch">Remove</button>'}</div>`;
  return `<section class="scr"><header class="phead"><h1>Watchlist</h1></header><div class="scroll">
    <div class="ptabs" style="margin-top:0;margin-bottom:10px"><span class="on">F&amp;O</span><span>Stocks</span><span>Indices</span></div>
    <div class="wl">${wrow('nifty', concept)}${nov}${wrow('infy', false)}${wrow('sensex', concept)}${wrow('sail', false)}${wrow('nbcc', false)}${wrow('cu', concept)}</div>
    <p class="foot">${concept ? 'Rows marked Current month follow one rule, the same as charts and alerts: they move to the next month two trading days before expiry, or when you roll. Rows without it are one contract.' : 'How it works today: each row is one contract. When it expires, the row stops updating and its chart and drawings stay with it.'}</p></div></section>`;
}

/* =========================================================================
   Orders: the roll as one order, plans, and GTTs that follow (or don't)
   ========================================================================= */
function orderRow(o) {
  const I = INST[o.id], buy = o.side > 0, when = `<b>${o.time}</b>${dayTag(o.day)}`;
  const kind = o.via === 'basket' ? 'Basket' : o.kind === '2l' ? '2L order' : 'Spread', via = o.via ? ' · via API' : o.all ? ' · Roll all' : '';
  const legs = () => `<div class="legsub">${buy ? 'Sell' : 'Buy'} ${qf(o.qty)} DEC at ${px(o.curFill)}<br>${buy ? 'Buy' : 'Sell'} ${qf(o.qtyNew)} JAN at ${px(o.nxtFill)}</div>`;
  if (o.kind === 'spread' || o.kind === '2l') return `<div class="orow"><div class="ot"><b>${kind} · ${I.sym} DEC → JAN</b><small class="ok">Filled · gap ₹${nf(o.gapFill, 2)}${via}</small>${legs()}</div><div class="os">${when}</div></div>`;
  if (o.kind === 'aon') return `<div class="orow"><div class="ot"><b>${o.route === '2l' ? '2L order' : kind} · ${I.sym} DEC → JAN</b><small class="w">Cancelled · Jan leg rejected · nothing traded${via}</small></div><div class="os">${when}</div></div>`;
  if (o.kind === 'two') return `<div class="orow"><div class="ot"><b>${buy ? 'Sell' : 'Buy'} ${contractName(I, CUR)}</b><small class="ok">Filled · ${qf(o.qty)} at ${px(o.curFill)}${o.first ? ' · sent first' : ''}</small></div><div class="os">${when}</div></div>
    <div class="orow"><div class="ot"><b>${buy ? 'Buy' : 'Sell'} ${contractName(I, NXT)}</b>${o.rejected ? '<small class="b">Rejected · price outside the band</small>' : `<small class="ok">Filled · ${qf(o.qtyNew)} at ${px(o.nxtFill)}</small>`}</div><div class="os">${when}</div></div>`;
  return `<div class="orow"><div class="ot"><b>${buy ? 'Sell' : 'Buy'} ${contractName(I, o.month)}</b><small class="ok">Filled · ${qf(o.qty)} at ${px(o.price)} · exit</small></div><div class="os">${when}</div></div>`;
}
function gttRow(p, o) {
  const I = INST[p.id], r = ST.rolled[p.id], buy = p.side > 0;
  let name = contractName(I, CUR), price = o.p, sub, cls = '';
  if (r && r.moved[o.t]) { name = contractName(I, NXT); price = o.p + r.shiftBy; sub = `Moved from Dec, was ${px(o.p)}${r.qty !== r.from.qty && o.t !== 'al' ? ` · qty ${qf(r.from.qty)} → ${qf(r.qty)}` : ''}`; cls = 'ok'; }
  else if (r || ST.exited[p.id]) { sub = `Position ${r ? 'moved to Jan' : 'closed'} · this ends at the Dec expiry`; cls = 'w'; }
  else if (DAYS[ST.day].e <= 5) { sub = `Ends with the Dec contract on ${expiryOf(I)}`; cls = 'w'; }
  else sub = 'Valid until the Dec contract expires';
  const kind = o.t === 'al' ? 'Alert' : `${buy ? 'Sell' : 'Buy'} trigger`;
  return `<div class="orow"><div class="ot"><b>${name}</b><small>${o.n}</small><small class="${cls}">${sub}</small></div><div class="os"><b>${px(price)}</b>${kind}</div></div>`;
}
function scrOrders() {
  const pend = ST.pending.map(o => { const I = INST[o.id];
    return `<div class="orow"><div class="ot"><b>${ROUTE[o.route] || 'Spread order'} · ${I.sym} DEC → JAN</b><small>${o.kind === 'queued' ? 'Queued · goes at 9:15 am, when the market opens' : `Open · limit gap ₹${nf(o.limit, 2)}`} · ${qf(o.qty)} → ${qf(o.qtyNew)}${o.via ? ' · via API' : ''}</small><button class="ocx" data-act="cancel" data-id="${o.id}">Cancel</button></div><div class="os"><b>${o.time}</b>${dayTag(o.day)}</div></div>`; }).join('');
  const plans = Object.keys(ST.plans).filter(id => planState(id)).map(id => { const pl = ST.plans[id], I = INST[id], s = planState(id);
    return `<div class="orow"><div class="ot"><b>Roll plan · ${I.sym} DEC → JAN</b><small class="${s.k === 'ready' ? 'ok' : ''}">${s.k === 'ready' ? 'Ready · confirm in Positions' : s.k === 'wait' ? `Waiting · ${s.yr.toFixed(1)}% a year, over ${pl.max.toFixed(1)}%` : `${planDay(id, pl.e)}, if under ${pl.max.toFixed(1)}% a year`} · you confirm${pl.via ? ' · via API' : ''}</small><button class="ocx" data-act="cancelplan" data-id="${id}">Cancel plan</button></div><div class="os"><b>E-${pl.e}</b>${planDay(id, pl.e).replace(/ \w+$/, '')}</div></div>`; }).join('');
  const sq = IDS.filter(sqDone).map(id => { const I = INST[id], p = posOf(id);
    return `<div class="orow"><div class="ot"><b>${p.side > 0 ? 'Sell' : 'Buy'} ${contractName(I, CUR)}</b><small class="w">Squared off by Sahi · before the tender period</small><small>Filled · ${qf(p.lots * I.lot)} at ${px(sqPrice(id))}</small></div><div class="os"><b>${SQ.time}</b>Mon 28 Dec</div></div>`; }).join('');
  const done = ST.orders.map(orderRow).join('') + sq;
  const gtts = POS0.flatMap(p => p.orders.map(o => gttRow(p, o))).join('');
  return `<section class="scr"><header class="phead"><h1>Orders</h1></header><div class="scroll">
    ${pend || plans ? `<div class="sech" style="margin-top:4px"><span>Open</span></div><div class="wl">${pend}${plans}</div>` : ''}
    <div class="sech" style="${pend || plans ? '' : 'margin-top:4px'}"><span>Executed</span></div>
    ${done ? `<div class="wl">${done}</div>` : '<p class="empty" style="margin:8px 24px 0">No orders yet. Roll a position to see it here.</p>'}
    <div class="sech"><span>GTT and alerts</span><span>${POS0.reduce((a, p) => a + p.orders.length, 0)}</span></div>
    <div class="wl">${gtts}</div></div></section>`;
}
