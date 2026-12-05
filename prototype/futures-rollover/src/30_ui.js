/* =========================================================================
   Toast and sheets
   ========================================================================= */
let toastT = 0;
function toast(msg, ok = false) {
  const t = $('#toast');
  t.innerHTML = (ok ? `<span class="tk">${ic('check', 12, 3)}</span>` : '') + `<span>${msg}</span>`;
  t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2800);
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

/* ---- Positions (ideas 1, 2 and 5 live here) ---- */
function scrPositions() {
  const d = DAYS[ST.day], vs = views(), total = vs.reduce((a, v) => a + v.pnl, 0), free = freeFunds();
  const closedN = Object.keys(ST.exited).length + Object.values(ST.rolled).filter(r => !r.oneLine).length;
  return `<section class="scr">
    <header class="phead"><h1>Positions</h1><button class="qa" data-act="quick" role="switch" aria-checked="${ST.quick}"><span>Quick actions</span><span class="sw ${ST.quick ? 'on' : ''}"></span></button></header>
    <div class="scroll">
      <div class="sumcard"><div><div class="k">Total P&amp;L</div><div class="v ${total >= 0 ? 'up' : 'dn'}">${rsS(total)}</div></div><div class="r"><div class="k">Free funds</div><div class="v2 ${free < 0 ? 'dn' : ''}">${lakh(free)}</div></div></div>
      ${d.e <= 5 && vs.some(v => !v.rolled) ? banner() : ''}
      <div class="ptabs"><span class="on">Open (${vs.length})</span><span>Closed (${closedN})</span></div>
      ${vs.length ? `<div class="plist">${vs.map(row).join('')}</div>` : '<p class="empty">No open positions.</p>'}
      <p class="foot">Sample data. ${d.label} 2026: ${d.e ? `${plural(d.e, 'trading day')} to the Oct expiry on Tue 27 Oct.` : 'the Oct expiry day.'}</p>
    </div></section>`;
}
function banner() {
  const d = DAYS[ST.day], n = views().filter(v => !v.rolled).length, extra = extraMargin(), free = Math.max(0, freeFunds()), short = extra > free;
  const b = d.e === 0 ? `Expiry day · ${plural(n, 'future')} to roll or exit` : `Expiry week · ${plural(n, 'future')} expiring`;
  const due = d.e >= 2 ? 'Mon 26 Oct' : 'tomorrow';
  const s = d.e === 0 ? 'Stock futures held past 3:30 pm go to delivery'
    : extra > 0 ? (short ? `Short ${lakh(extra - free)} for margin due ${due}` : `Funds cover ${lakh(extra)} margin due ${due}`)
    : 'Review the deadlines';
  return `<button class="xban ${short || d.e === 0 ? 'bad' : ''}" data-act="overview">${ic('cal', 20, 1.8)}<span class="xt"><b>${b}</b><small>${s}</small></span><span class="xgo">Review${ic('chevR', 14, 2.2)}</span></button>`;
}
function row(v) {
  const I = v.I, open = ST.quick && ST.expanded === v.id;
  const l3 = v.rolled ? `<div class="l3">${v.rolled.oneLine ? `Trade since ${v.p.opened} · Oct leg booked ${rsS(v.booked)}` : `Nov only · Oct's ${rsS(v.booked)} is in Closed`}</div>` : '';
  return `<div class="prow ${open ? 'open' : ''}">
    <button class="rtap" data-act="expand" data-id="${v.id}" aria-expanded="${open}">
      <div class="l1"><span class="nm">${I.sym}</span><span class="ct">${v.month.toUpperCase()} FUT${I.ex === 'MCX' ? ' · MCX' : ''}</span><span class="pl ${v.pnl >= 0 ? 'up' : 'dn'}">${rsS(v.pnl)}</span></div>
      <div class="l2"><span>${v.side > 0 ? 'Buy' : 'Sell'} ${qf(v.qty)} · ${plural(v.lots, 'lot')}</span><span>Avg ${px(v.avg)}</span><span class="ltp">LTP ${px(v.ltp)}</span></div>${l3}
    </button>${chips(v)}${headsUp(v)}${open ? acts(v) : ''}</div>`;
}
function chips(v) {
  const e = DAYS[ST.day].e, I = v.I, out = [];
  if (v.rolled) out.push(`<span class="gchip ok">${ic('roll', 12, 2.2)}Rolled from Oct on ${DAYS[v.rolled.day].short} Oct</span>`);
  else {
    if (I.lotNext !== I.lot) out.push(`<span class="gchip warn">${ic('alert', 12, 2.2)}Nov lot size ${qf(I.lotNext)} · Oct ${qf(I.lot)}</span>`);
    if (v.id === 'sail' && ST.ban === 'near') out.push(`<span class="gchip warn">${ic('alert', 12, 2.2)}Near F&amp;O ban · ${BAN.near}% of limit</span>`);
    if (v.id === 'sail' && ST.ban === 'ban') out.push(`<span class="gchip bad">${ic('ban', 12, 2.2)}In F&amp;O ban · can't open Nov</span>`);
    if (e > 5) out.push(`<span class="gchip">${ic('cal', 12, 2)}Expires ${expiryOf(I)}</span>`);
  }
  if (ST.pending.some(o => o.id === v.id)) out.push(`<span class="gchip info">${ic('clock', 12, 2.2)}Roll order open</span>`);
  return out.length ? `<div class="chips">${out.join('')}</div>` : '';
}
// Idea 2: the heads-up on the position, in rupees, from five trading days before expiry
function headsUp(v) {
  const e = DAYS[ST.day].e, I = v.I;
  if (v.rolled || e > 5) return '';
  const cv = v.ltp * v.qty, ban = canRollState(v.id) === 'ban';
  let cls = '', b, s, icon = 'clock';
  if (I.kind === 'stock') {
    if (e >= 2) { b = `Margin ${lakh(v.margin)} → ${lakh(marginOn(I, cv, 1))} on Mon 26`; s = e > 2 ? 'Can\'t add from Fri 23 · expires Tue 27' : 'Square off only from today · expires Tue 27'; }
    else if (e === 1) { cls = 'bad'; b = `Margin ${lakh(v.margin)} → ${lakh(cv)} tomorrow`; s = 'Expires tomorrow · goes to delivery if held'; }
    else { cls = 'bad'; b = `Expiry today · margin ${lakh(v.margin)}`; s = `Held past 3:30 pm: ${v.side > 0 ? 'you take' : 'you give'} delivery of ${qf(v.qty)}`; }
  } else if (I.kind === 'commodity') {
    icon = 'truck';
    if (e > 0) { b = 'Sahi squares this off Tue 27, evening'; s = 'Before the tender period · expires Fri 30 Oct'; }
    else { cls = 'bad'; b = 'Sahi squares this off this evening'; s = 'Tender period starts tomorrow'; }
  } else if (e >= 2) { cls = 'calm'; b = 'Expires Tue 27 Oct · settles in cash'; s = 'Roll to carry the trade into Nov'; }
  else if (e === 1) { b = 'Expires tomorrow · settles in cash'; s = 'No spread margin benefit on expiry day'; }
  else { cls = 'bad'; b = 'Expiry today · settles in cash at the close'; s = 'No spread margin benefit today'; }
  return `<div class="hu ${cls}"><span class="hi">${ic(icon, 16)}</span><button class="ht" data-act="expiry" data-id="${v.id}"><b>${b}</b><small>${s}</small></button><button class="rb ${ban ? 'na' : ''}" data-act="roll" data-id="${v.id}">${ban ? ic('lock', 13, 2.2) : ''}Roll</button></div>`;
}
function acts(v) {
  const blocked = v.I.kind === 'stock' && !v.rolled && DAYS[ST.day].e <= 2;
  return `<div class="qacts">
    <button class="qb" data-act="add" data-id="${v.id}" aria-disabled="${blocked}">${blocked ? ic('lock', 13, 2.2) : ''}Add</button>
    <button class="qb" data-act="exit" data-id="${v.id}">Exit</button>
    ${v.rolled ? '' : `<button class="qb pri" data-act="roll" data-id="${v.id}">${ic('roll', 14, 2.2)}Roll</button>`}
    <button class="qi" data-act="chart" data-id="${v.id}" aria-label="Chart">${ic('chart', 18, 1.8)}</button></div>`;
}
function addAction(id) {
  const v = view(id);
  if (v.I.kind === 'stock' && !v.rolled && DAYS[ST.day].e <= 2) return toast('From Fri 23 Oct you can only square off Oct stock futures. Roll to add in Nov.');
  toast('Add uses your 1-tap defaults · not part of this prototype');
}

/* ---- Idea 2: expiry week, all positions ---- */
function deadline(v) {
  const e = DAYS[ST.day].e, I = v.I, cv = v.ltp * v.qty;
  if (I.kind === 'stock') {
    if (e >= 3) return [`Margin ${lakh(v.margin)} → ${lakh(marginOn(I, cv, 1))} on Mon 26 · no new positions from Fri 23`, 'w'];
    if (e === 2) return [`Square off only from today · margin ${lakh(marginOn(I, cv, 1))} on Mon 26`, 'w'];
    if (e === 1) return [`Margin ${lakh(v.margin)} today · delivery if held into tomorrow`, 'b'];
    return [`Expiry today · delivery of ${qf(v.qty)} shares if held`, 'b'];
  }
  if (I.kind === 'commodity') return e > 0 ? ['Squared off by Sahi Tue 27 Oct, evening · before tender', 'w'] : ['Squared off by Sahi this evening · before tender', 'b'];
  return e > 0 ? ['Settles in cash on Tue 27 Oct · no delivery margin', ''] : ['Settles in cash today at the close', 'b'];
}
function openOverview() {
  const d = DAYS[ST.day], vs = views().filter(v => !v.rolled), extra = extraMargin(), free = freeFunds(), due = d.e >= 2 ? 'on Mon 26 Oct' : 'tomorrow';
  const money = d.e === 0 ? guard('bad', 'Expiry day', 'Stock futures held past 3:30 pm go to delivery. Sahi squares off copper this evening, before its tender period.', 'truck')
    : extra > 0 ? (extra > Math.max(0, free)
      ? guard('bad', `Short by ${lakh(extra - Math.max(0, free))}`, `Your stock futures need ${lakh(extra)} more margin by 9:00 am ${due}. Free funds now: ${lakh(free)}. Roll, exit or add funds before then.`, 'wallet')
      : guard('ok', 'Your funds cover the next step', `Your stock futures need ${lakh(extra)} more margin by 9:00 am ${due}. Free funds now: ${lakh(free)}.`, 'wallet')) : '';
  const rows = vs.map(v => { const [t, c] = deadline(v), ban = canRollState(v.id) === 'ban';
    return `<div class="ovr"><button class="ot" data-act="expiry" data-id="${v.id}"><b>${v.I.sym} <span class="mut" style="font-weight:400;font-size:12px">OCT FUT${v.I.ex === 'MCX' ? ' · MCX' : ''}</span></b><small class="${c}">${t}</small></button><button class="ob ${ban ? 'ghost' : ''}" data-act="roll" data-id="${v.id}">${ban ? ic('lock', 13, 2.2) : ''}Roll</button></div>`; }).join('');
  openSheet(head('Expiry week', `${d.label} · ${d.e ? `${plural(d.e, 'trading day')} to the Oct expiry` : 'Oct expiry day'}`) +
    `<div class="shb">${money}<div class="box" style="padding-top:0;padding-bottom:0">${rows || '<p class="note">Everything is rolled.</p>'}</div><p class="note">Tue 20 Oct is a market holiday (Dussehra). Sahi collects margin by 9:00 am each day.</p></div>`, { label: 'Expiry week' });
}

/* ---- Idea 2: one position's expiry week ---- */
function stair(v) {
  const e = DAYS[ST.day].e, cv = v.ltp * v.qty, cols = [];
  if (e > 5) cols.push({ d: `${DAYS[ST.day].short}`, m: v.margin, now: true });
  WEEK.forEach(w => cols.push(w.hol ? { d: w.d, hol: true } : { d: w.d, m: marginOn(v.I, cv, w.e), now: w.e === e, past: w.e > e, top: w.e === 0 }));
  return `<div class="stair" role="img" aria-label="Margin to hold on each day of expiry week, rising to ${lakhW(cv)} on expiry day">${cols.map(c => c.hol
    ? `<div class="col hol"><span class="amt">Closed</span><span class="bar" style="height:6px"></span><span class="dl">${c.d.replace(' ', '<br>')}</span></div>`
    : `<div class="col ${c.now ? 'now' : c.past ? 'past' : ''} ${c.top && !c.now ? 'top' : ''}"><span class="amt">${(c.m / 1e5).toFixed(c.m >= 1e6 ? 1 : 2)}L</span><span class="bar" style="height:${Math.max(4, c.m / cv * 104).toFixed(1)}px"></span><span class="dl">${c.d.replace(' ', '<br>')}${c.now ? '<br>today' : ''}</span></div>`).join('')}</div>`;
}
function fundsLine(v) {
  const e = DAYS[ST.day].e, cv = v.ltp * v.qty, free = freeFunds();
  if (e === 0) return 'Margin is at its peak today';
  const need = marginOn(v.I, cv, e >= 2 ? 1 : 0) - v.margin;
  return `This position needs ${lakh(need)} more by 9:00 am ${e >= 2 ? 'Mon 26 Oct' : 'tomorrow'}${need > free ? ', more than your free funds' : ''}`;
}
function remindLabel(id) {
  const e = DAYS[ST.day].e, when = e > 3 ? 'on Thu 22 Oct, 9:00 am' : 'today at 2:30 pm';
  return ST.reminders[id] ? `Reminder set ${when}` : `Remind me ${when}`;
}
function openExpiry(id) {
  const v = view(id), I = v.I, d = DAYS[ST.day], e = d.e;
  if (v.rolled) return toast(`${I.sym} is on Nov now`);
  let body = '', sub;
  if (I.kind === 'stock') {
    const cv = v.ltp * v.qty;
    sub = `Expires Tue 27 Oct · ${e ? plural(e, 'trading day') + ' left' : 'expiry day'}`;
    body += `<p class="hero">${e >= 2 ? `If you hold, margin on this position goes from <b>${lakhW(v.margin)}</b> today to <b>${lakhW(marginOn(I, cv, 1))}</b> on Mon 26 Oct and <b>${lakhW(cv)}</b> on expiry day.`
      : e === 1 ? `Margin today is <b>${lakhW(v.margin)}</b>, half the contract value. Tomorrow it's the full value, <b>${lakhW(cv)}</b>.`
      : `Margin today is the full contract value, <b>${lakhW(cv)}</b>. Held past 3:30 pm, this ${v.side > 0 ? 'buy takes' : 'sell gives'} delivery.`}</p>`;
    body += stair(v);
    body += `<div class="rules">
      ${ruleRow('New positions', e > 2 ? 'Allowed until Thu 22 Oct' : 'Square off only', 'Sahi blocks new current-month stock F&amp;O from the Friday before expiry')}
      ${ruleRow('Margin steps', 'E-4 to E-2: base +10%, +25%, +45%', 'Then 50% of contract value on E-1 and 100% on expiry day. Base: the higher of VaR + ELM or 20%')}
      ${ruleRow('Spread benefit', 'None on Tue 27, expiry day', 'Single-stock calendar spreads, since 5 May 2026')}
      ${ruleRow('Held to expiry', v.side > 0 ? `You take ${qf(v.qty)} shares and pay ${lakhW(cv)}` : `You deliver ${qf(v.qty)} shares from your demat`)}
      ${ruleRow('Your funds', `${lakh(freeFunds())} free now`, fundsLine(v))}</div>`;
  } else if (I.kind === 'commodity') {
    sub = 'MCX · expires Fri 30 Oct · deliverable';
    body += `<p class="hero">Sahi squares this off <b>${e > 0 ? 'on the evening of Tue 27 Oct' : 'this evening'}</b>, before the tender period starts on Wed 28 Oct. Roll before then to keep the trade.</p>`;
    body += `<div class="rules">${ruleRow('Contract', 'COPPER OCT FUT, deliverable', 'Base metal on MCX, expires Fri 30 Oct')}${ruleRow('Tender period', 'Wed 28 to Fri 30 Oct', 'The last three trading days of the contract')}${ruleRow('Square-off', e > 0 ? 'Tue 27 Oct, evening' : 'This evening', 'Sahi shows the exact time on the day')}${ruleRow('Margin now', lakh(v.margin))}</div>`;
  } else {
    sub = `Expires Tue 27 Oct · ${e ? plural(e, 'trading day') + ' left' : 'expiry day'}`;
    body += `<p class="hero">This settles in cash ${e > 0 ? 'on <b>Tue 27 Oct</b>' : '<b>today</b>'} at the final settlement price. No delivery, so no delivery margin.</p>`;
    body += `<div class="rules">${ruleRow('Settlement', 'Cash, at the closing price', 'Index futures have no delivery')}${ruleRow('Spread benefit', 'None on expiry day', 'Index calendar spreads, since Feb 2025: holding Oct and Nov together needs full margin on both')}${ruleRow('Margin now', lakh(v.margin), 'Stays the same through expiry week')}</div>`;
  }
  const ban = canRollState(id) === 'ban';
  const L = openSheet(head(`${I.sym} OCT FUT`, sub) + `<div class="shb">${body}<button class="lnk" data-r="remind">${remindLabel(id)}</button></div><div class="shf"><button class="btn2" data-act="exit" data-id="${id}">Exit</button><button class="cta" data-act="roll" data-id="${id}">${ban ? `<span style="display:flex;align-items:center;gap:6px">${ic('lock', 14, 2.2)}Why no roll?</span>` : 'Roll to Nov'}</button></div>`, { label: `${I.sym} expiry week` });
  L.sheet.addEventListener('click', ev => { if (!ev.target.closest('[data-r="remind"]')) return; ST.reminders[id] = true; save(); ev.target.closest('[data-r]').textContent = remindLabel(id); toast('Reminder set', true); });
}

/* =========================================================================
   Idea 1: Roll on the position (with idea 3, When to roll, and idea 5, the guards)
   ========================================================================= */
function lotChoices(v) {
  const I = v.I, want = v.qty, a = Math.max(1, Math.floor(want / I.lotNext));
  const opts = [a, a + 1].map(l => { const q = l * I.lotNext; return { lots: l, qty: q, diff: q - want, pct: (q - want) / want * 100 }; });
  const best = Math.min(...opts.map(o => Math.abs(o.diff)));
  return opts.map(o => ({ ...o, closest: Math.abs(o.diff) === best }));
}
const limStep = v => v.I.kind === 'index' ? 1 : .05;
const limBuf = v => Math.max(.05, tk(v.ltp * .0004));
const defLimit = v => tk(v.q.gap + v.side * limBuf(v));

function openRoll(id, opt = {}) {
  closeSheets(); if (CH.open) closeChart();
  const v0 = view(id);
  if (ST.exited[id]) return toast(`No open ${v0.I.sym} position`);
  if (v0.rolled) return toast(`${v0.I.sym} is already on Nov`);
  if (canRollState(id) === 'ban') return openBan(id);
  const choices = v0.I.lotNext !== v0.I.lot ? lotChoices(v0) : null, open = ST.pending.find(o => o.id === id);
  const R = { lots: choices ? choices.find(c => c.closest).lots : v0.lots, limit: defLimit(v0), carry: Object.fromEntries(v0.p.orders.map(o => [o.t, true])),
    shift: 'gap', oneLine: true, when: !!opt.when, cost: false, stage: open ? 'result' : 'form', res: open ? { kind: 'pending', limit: open.limit, gap: v0.q.gap } : null };
  const L = openSheet('', { label: `Roll ${v0.I.sym}`, cls: 'roll' });
  const paint = () => paintSheet(L, R.stage === 'result' ? rollResult(id, R) : rollForm(id, R));
  L.sheet.addEventListener('click', e => {
    const t = e.target.closest('[data-r]'); if (!t || R.stage === 'placing') return;
    const [k, arg] = t.dataset.r.split(':'), v = view(id);
    if (k === 'lots') R.lots = +arg;
    else if (k === 'lim-' || k === 'lim+') R.limit = tk(R.limit + (k === 'lim+' ? 1 : -1) * limStep(v), limStep(v) === 1 ? .05 : .05);
    else if (k === 'carry') R.carry[arg] = !R.carry[arg];
    else if (k === 'shift') R.shift = arg;
    else if (k === 'oneline') R.oneLine = !R.oneLine;
    else if (k === 'when') R.when = !R.when;
    else if (k === 'cost') R.cost = !R.cost;
    else if (k === 'go') {
      R.stage = 'placing'; paint();
      setTimeout(() => { R.res = doRoll(id, R); R.stage = 'result'; paint(); renderAll(); if (R.res.kind === 'filled') buzz([12, 45, 18]); else buzz([26, 60, 26]); }, ST.route === 'today' ? 1500 : 1100);
      return;
    } else if (k === 'again') { R.stage = 'form'; R.res = null; }
    else if (k === 'done') { L.close('done'); ST.tab = 'positions'; ST.expanded = id; ST.quick = true; renderAll(); return; }
    else if (k === 'chart') { L.close('chart'); openChart(id, ST.chart === 'concept' ? 'cont' : 'Nov'); return; }
    else if (k === 'cancel') { cancelPending(id); L.close('cancel'); return; }
    paint();
  });
  paint();
}

function rollForm(id, R) {
  const v = view(id), q = v.q, I = v.I, d = DAYS[ST.day], side = v.side, today = ST.route === 'today';
  const choices = I.lotNext !== I.lot ? lotChoices(v) : null, qtyNew = R.lots * I.lotNext;
  const sellVal = side > 0 ? q.cur * v.qty : q.nxt * qtyNew, buyVal = side > 0 ? q.nxt * qtyNew : q.cur * v.qty;
  const ch = charges(I, sellVal, buyVal), gapCash = q.gap * qtyNew, net = side > 0 ? gapCash + ch.total : ch.total - gapCash;
  const mAfter = marginOn(I, q.nxt * qtyNew, 99);
  // idea 5: guards, shown before anything else
  const gs = [];
  if (id === 'sail' && ST.ban === 'near') gs.push(guard('warn', `Near the F&amp;O ban · ${BAN.near}% of the limit`, 'At 95% SAIL enters the ban. Then you could exit Oct but not open Nov until open interest falls below 80%.'));
  if (I.kind === 'stock' && d.e === 1) gs.push(guard('warn', `Margin today ${lakh(v.margin)}`, `Half the contract value, the day before expiry. After the roll it's about ${lakh(mAfter)}.`, 'wallet'));
  if (I.kind === 'stock' && d.e === 0) gs.push(guard('bad', `Expiry day · margin ${lakh(v.margin)}`, 'The full contract value. Held past 3:30 pm, this goes to delivery.', 'truck'));
  if (d.e === 0 && I.kind !== 'commodity') gs.push(guard('info', 'No spread margin benefit today', `Holding Oct and Nov together on expiry day needs full margin on both. ${today ? 'Two separate orders can leave you holding both for a moment.' : 'A spread order closes Oct as it opens Nov, so you never hold both.'}`));
  if (I.kind === 'commodity') gs.push(guard(d.e === 0 ? 'bad' : 'warn', d.e === 0 ? 'Sahi squares off Oct this evening' : 'Sahi squares off Oct on Tue 27 Oct, evening', 'Before the tender period, Wed 28 to Fri 30 Oct. Roll before then to keep the trade.', 'truck'));
  const legs = `<div class="legs" ${gs.length ? 'style="margin-top:10px"' : ''}><div class="leg"><small>${side > 0 ? 'Sell' : 'Buy'} OCT</small><b>${px(q.cur)}</b><small>${qf(v.qty)} qty</small></div>
    <div class="gapb"><small>Gap</small><b>${q.gap >= 0 ? '+' : '−'}${nf(q.gap, 2)}</b><small>${nf(q.gapPct, 2)}%</small></div>
    <div class="leg r"><small>${side > 0 ? 'Buy' : 'Sell'} NOV</small><b>${px(q.nxt)}</b><small>${qf(qtyNew)} qty</small></div></div>`;
  const qty = choices
    ? `<div class="box"><h3 style="color:#f5c451">${ic('alert', 15)}Nov's lot size is ${qf(I.lotNext)}, Oct's is ${qf(I.lot)}</h3><p class="bx">Your ${qf(v.qty)} can't be copied to Nov. Pick what to roll into:</p>${choices.map(c =>
        `<button class="lotopt ${R.lots === c.lots ? 'on' : ''}" data-r="lots:${c.lots}" role="radio" aria-checked="${R.lots === c.lots}"><span class="radio ${R.lots === c.lots ? 'on' : ''}"></span><span class="tx"><b>${plural(c.lots, 'lot')} · ${qf(c.qty)} qty</b><small>${qf(Math.abs(c.diff))} ${c.diff < 0 ? 'fewer' : 'more'} · ${lakh(c.qty * q.nxt)} exposure, ${c.diff < 0 ? '−' : '+'}${Math.abs(c.pct).toFixed(0)}%</small></span>${c.closest ? '<span class="tag">Closest</span>' : ''}</button>`).join('')}</div>`
    : `<div class="box"><div class="krow" style="min-height:22px"><span>Quantity</span><b class="tnum" style="font-weight:600">${plural(v.lots, 'lot')} · ${qf(v.qty)}</b></div><p class="bx" style="margin:2px 0 0">Nov has the same lot size, ${qf(I.lot)}.</p></div>`;
  const order = today
    ? `<div class="box"><h3>${ic('layers', 15)}Basket · 2 orders</h3><p class="bx" style="margin:0">How it works today: the legs go one after the other. If the second is rejected, the first stays filled.</p></div>`
    : `<div class="box"><h3>${ic('link', 15)}Spread order</h3><p class="bx">Both legs go as one order. They fill together or not at all.</p>
       <div class="krow"><span>${side > 0 ? 'Most gap you pay' : 'Least gap you get'}</span><div class="step"><button data-r="lim-" aria-label="Lower the limit">${ic('minus', 16)}</button><b>₹${nf(R.limit, 2)}</b><button data-r="lim+" aria-label="Raise the limit">${ic('plus', 16)}</button></div></div>
       <p class="bx" style="margin:2px 0 0">${side > 0 ? `Gap now ₹${nf(q.gap, 2)}. Fills while it's ₹${nf(R.limit, 2)} or less.` : `Gap now ₹${nf(q.gap, 2)}. Fills while it's ₹${nf(R.limit, 2)} or more.`}</p></div>`;
  const brk = R.cost ? [['Brokerage, 2 orders', ch.brok], [`${ch.taxName}, sell leg`, ch.tax], ['Exchange charges', ch.exch], ['SEBI fee', ch.sebi], ['Stamp duty, buy leg', ch.stamp], ['GST', ch.gst]].map(([k, x]) => `<div class="kv sub"><span>${k}</span><span>${rs(x, 2)}</span></div>`).join('') : '';
  const cost = `<div class="box cost"><div class="kv big"><span>${net >= 0 ? 'Roll cost' : 'Roll credit'}</span><b>${net >= 0 ? rs(net) : '+' + rs(-net)}</b></div>
    <div class="kv"><span>${side > 0 ? 'Gap you pay' : 'Gap you get'} · ${nf(q.gap, 2)} × ${qf(qtyNew)}</span><span>${side > 0 ? rs(gapCash) : '+' + rs(gapCash)}</span></div>
    <div class="kv"><span>Charges, both legs (est.)</span><span>${rs(ch.total)}</span></div>${brk}
    <div class="kv"><span>Share of contract value</span><span>${nf(Math.abs(net) / (q.cur * v.qty) * 100, 2)}%</span></div>
    <button class="more" data-r="cost" aria-expanded="${R.cost}" style="width:100%">${R.cost ? 'Hide' : 'Show'} the charges${ic(R.cost ? 'chevU' : 'chevD', 14)}</button></div>`;
  const marg = `<div class="box"><div class="kv"><span>Margin now</span><span>${lakh(v.margin)}</span></div><div class="kv"><span>After the roll</span><span>${lakh(mAfter)}</span></div>${v.margin - mAfter > 5e3 ? `<div class="kv ok"><span>Frees</span><span>${lakh(v.margin - mAfter)}</span></div>` : mAfter - v.margin > 5e3 ? `<div class="kv bad"><span>Needs</span><span>${lakh(mAfter - v.margin)} more</span></div>` : ''}</div>`;
  const items = v.p.orders;
  const carry = today
    ? `<div class="box"><h3 style="color:#f5c451">${ic('alert', 15)}Stops and alerts stay behind</h3><p class="bx" style="margin:0">How it works today: ${items.length ? `the ${items.map(o => o.n.replace(' GTT', '').toLowerCase()).join(', ')} stay${items.length === 1 ? 's' : ''} on Oct and end${items.length === 1 ? 's' : ''} at its expiry, and ` : ''}the trade's P&amp;L splits into two lines.</p></div>`
    : `<div class="box"><h3>${items.length ? 'Moves to Nov' : 'After the roll'}</h3>${items.map(o => { const on = !!R.carry[o.t], np = o.p + (R.shift === 'gap' ? q.gap : 0);
        return `<button class="trow" data-r="carry:${o.t}" role="switch" aria-checked="${on}"><span class="tx"><b>${o.n}</b><small>${px(o.p)} → ${on ? px(np) + ' on Nov' : 'stays on Oct'}${on && qtyNew !== v.qty && o.t !== 'al' ? ` · qty ${qf(v.qty)} → ${qf(qtyNew)}` : ''}</small></span><span class="sw ${on ? 'on' : ''}"></span></button>`; }).join('')}
      ${items.length ? `<div class="seg2" role="radiogroup" aria-label="Prices on Nov"><button class="${R.shift === 'gap' ? 'on' : ''}" data-r="shift:gap" role="radio" aria-checked="${R.shift === 'gap'}">Shift by the gap (${q.gap >= 0 ? '+' : '−'}₹${nf(q.gap, 2)})</button><button class="${R.shift === 'keep' ? 'on' : ''}" data-r="shift:keep" role="radio" aria-checked="${R.shift === 'keep'}">Keep the prices</button></div>` : ''}
      <button class="trow" data-r="oneline" role="switch" aria-checked="${R.oneLine}"><span class="tx"><b>One P&amp;L line for this trade</b><small>Oct's ${rsS(v.pnl)} stays with Nov · since ${v.p.opened}</small></span><span class="sw ${R.oneLine ? 'on' : ''}"></span></button></div>`;
  const when = `<div class="box"><button class="wh" data-r="when" aria-expanded="${R.when}"><span class="tx"><b>When to roll</b><small>Nov has ${I.oi[ST.day]}% of open interest · gap ${nf(q.gapPct, 2)}%</small></span>${ic(R.when ? 'chevU' : 'chevD', 18)}</button>${R.when ? whenBody(v) : ''}</div>`;
  const ctaSub = today ? `${side > 0 ? 'Sell Oct, then buy Nov' : 'Buy Oct, then sell Nov'} · 2 orders` : `${side > 0 ? 'Sell Oct · buy Nov' : 'Buy Oct · sell Nov'} · gap ${side > 0 ? 'up to' : 'at least'} ₹${nf(R.limit, 2)}`;
  const foot = R.stage === 'placing'
    ? `<button class="cta" disabled><span style="display:flex;gap:9px;align-items:center"><span class="spin"></span>${today ? 'Placing 2 orders…' : 'Placing spread order…'}</span></button>`
    : `<button class="cta" data-r="go">Roll ${plural(R.lots, 'lot')} to Nov<small>${ctaSub}</small></button>`;
  return head(`Roll ${I.sym}`, `OCT FUT → NOV FUT · ${side > 0 ? 'Buy' : 'Sell'} ${qf(v.qty)}${I.ex === 'MCX' ? ' · MCX' : ''}`) +
    `<div class="shb">${gs.join('')}${legs}${qty}${order}${cost}${marg}${carry}${when}</div><div class="shf">${foot}</div>`;
}

/* Idea 3: When to roll. Market data only, no advice. */
function oiSvg(I) {
  const W = 340, H = 118, L = 32, Rr = 12, T = 10, B = 22, di = ST.day, now = DAYS[di];
  const X = e => L + (8 - e) / 8 * (W - L - Rr), Y = p => T + (1 - p / 100) * (H - T - B);
  const path = (arr, n) => DAYS.slice(0, n).map((d, k) => `${k ? 'L' : 'M'}${X(d.e).toFixed(1)} ${Y(arr[k]).toFixed(1)}`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Nov's share of open interest: ${I.oi[di]}% today, ${I.oiAvg[di]}% on average at this point in the last three series">
    ${[0, 50, 100].map(p => `<line x1="${L}" x2="${W - Rr}" y1="${Y(p)}" y2="${Y(p)}" stroke="${p === 50 ? '#3a3a3a' : '#2a2a2a'}" ${p === 50 ? 'stroke-dasharray="3 3"' : ''}/><text x="${L - 6}" y="${Y(p) + 3.5}" text-anchor="end" font-size="10" fill="#8d8d8d">${p}%</text>`).join('')}
    <path d="${path(I.oiAvg, 7)}" fill="none" stroke="#8a8a8a" stroke-width="1.5" stroke-dasharray="4 3"/>
    <path d="${path(I.oi, di + 1)}" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${X(now.e).toFixed(1)}" cy="${Y(I.oi[di]).toFixed(1)}" r="4.5" fill="#fff" stroke="#212121" stroke-width="2"/>
    ${DAYS.map(d => `<text x="${X(d.e).toFixed(1)}" y="${H - 6}" text-anchor="middle" font-size="10" fill="${d === now ? '#fff' : '#8d8d8d'}" font-weight="${d === now ? 600 : 400}">${d.e ? 'E-' + d.e : 'Exp'}</text>`).join('')}</svg>`;
}
function whenBody(v) {
  const I = v.I, q = v.q, di = ST.day, share = I.oi[di], avg = I.oiAvg[di];
  const cap = share < 30 ? 'Most open interest is still in Oct.' : share < 50 ? 'Open interest is moving to Nov.' : 'Most open interest has moved to Nov.';
  const cmp = Math.abs(share - avg) <= 2 ? 'about where the last three series were at this point' : `${share > avg ? 'ahead of' : 'behind'} the last three series (${avg}% at this point)`;
  const top = Math.max(...I.past, q.gapPct);
  return `<div class="wbody"><p class="wcap">${cap} Nov has ${share}% today, ${cmp}.</p>${oiSvg(I)}
    <div class="legend"><span><i></i>This series</span><span><i class="d"></i>Last three series, average</span></div>
    <div class="wlbl"><span>Gap as a share of price</span><span>Last three rolls and now</span></div>
    <div class="pastc">${['Jul', 'Aug', 'Sep'].map((m, k) => `<div class="pc"><b>${I.past[k].toFixed(2)}%</b><i style="height:${(I.past[k] / top * 50).toFixed(1)}px"></i><small>${m}</small></div>`).join('')}<div class="pc now"><b>${nf(q.gapPct, 2)}%</b><i style="height:${(q.gapPct / top * 50).toFixed(1)}px"></i><small>Now</small></div></div>
    <div class="hr" style="margin-top:10px"></div>
    <div class="kv"><span>Bid-ask, Nov</span><span>₹${nf(q.baN, 2)}</span></div><div class="kv"><span>Bid-ask, Oct</span><span>₹${nf(q.baC, 2)}</span></div>
    <p class="note" style="margin-top:6px">Market data only. Sahi doesn't pick a day for you.</p></div>`;
}

/* ---- The roll itself ---- */
let OCLK = 31;
const otime = () => `9:${String(Math.min(59, OCLK++)).padStart(2, '0')} am`;
function doRoll(id, R) {
  const v = view(id), q = v.q, I = v.I, side = v.side, today = ST.route === 'today', qtyNew = R.lots * I.lotNext, time = otime();
  if (!today && (side > 0 ? q.gap > R.limit + 1e-9 : q.gap < R.limit - 1e-9)) {
    ST.pending.push({ id, day: ST.day, limit: R.limit, side, qty: v.qty, qtyNew, lots: R.lots, carry: R.carry, shift: R.shift, oneLine: R.oneLine, time, via: R.via });
    return { kind: 'pending', limit: R.limit, gap: q.gap };
  }
  const curFill = q.cur, nxtFill = tk(q.nxt + side * (today ? .70 : .05)), booked = (curFill - v.avg) * side * v.qty;
  if (ST.outcome === 'reject') {
    if (!today) { ST.orders.unshift({ kind: 'aon', id, day: ST.day, time, side, qty: v.qty, qtyNew, via: R.via }); return { kind: 'aon' }; }
    ST.exited[id] = { day: ST.day }; ST.expanded = null;
    ST.orders.unshift({ kind: 'two', id, day: ST.day, time, side, qty: v.qty, qtyNew, curFill, rejected: true });
    return { kind: 'half', booked, curFill };
  }
  const gapFill = Math.round((nxtFill - curFill) * 100) / 100;
  ST.rolled[id] = { day: ST.day, qty: qtyNew, lots: R.lots, avg: nxtFill, booked, oneLine: today ? false : R.oneLine, curFill, nxtFill, gapFill,
    from: { avg: v.avg, qty: v.qty, pnl: v.pnl, margin: v.margin }, moved: today ? {} : Object.fromEntries(v.p.orders.map(o => [o.t, !!R.carry[o.t]])),
    shiftBy: !today && R.shift === 'gap' ? gapFill : 0, route: ST.route, time, quoted: q.gap };
  ST.pending = ST.pending.filter(o => o.id !== id);
  ST.orders.unshift({ kind: today ? 'two' : 'spread', id, day: ST.day, time, side, qty: v.qty, qtyNew, curFill, nxtFill, gapFill, via: R.via });
  return { kind: 'filled', route: ST.route };
}
function cancelPending(id) { ST.pending = ST.pending.filter(o => o.id !== id); renderAll(); toast('Roll order cancelled'); }
// on a new demo day, a waiting spread order fills if the gap has come inside its limit
function checkPending() {
  for (const o of [...ST.pending]) {
    const v = view(o.id); if (v.rolled || ST.exited[o.id]) { ST.pending = ST.pending.filter(x => x !== o); continue; }
    const ok = o.side > 0 ? v.q.gap <= o.limit + 1e-9 : v.q.gap >= o.limit - 1e-9;
    if (!ok) continue;
    ST.pending = ST.pending.filter(x => x !== o);
    const route = ST.route; ST.route = 'spread';
    const res = doRoll(o.id, { lots: o.lots, limit: o.limit, carry: o.carry, shift: o.shift, oneLine: o.oneLine, via: o.via });
    ST.route = route;
    toast(res.kind === 'filled' ? `${v.I.sym} roll order filled at a gap of ₹${nf(ST.rolled[o.id].gapFill, 2)}` : `${v.I.sym} roll order cancelled: Nov leg rejected`, res.kind === 'filled');
  }
}

function rollResult(id, R) {
  const res = R.res, I = INST[id], p = posOf(id), buy = p.side > 0;
  const li = (icon, cls, t, s = '') => `<div class="rli"><span class="ri ${cls}">${ic(icon, 16, 2.2)}</span><span>${t}${s ? `<small>${s}</small>` : ''}</span></div>`;
  let cls = '', icon = 'check', title, text, list = [], btns;
  if (res.kind === 'filled') {
    const r = ST.rolled[id], today = r.route === 'today';
    const legs = `${buy ? 'Sold' : 'Bought'} ${qf(r.from.qty)} OCT at ${px(r.curFill)} · ${buy ? 'bought' : 'sold'} ${qf(r.qty)} NOV at ${px(r.nxtFill)}`;
    if (today) {
      title = 'Rolled, in two orders'; text = `The legs filled two seconds apart, and the gap moved from ₹${nf(r.quoted, 2)} to ₹${nf(r.gapFill, 2)} in between.`;
      list.push(li('check', '', legs, `${r.time}, 2 orders`));
      if (p.orders.length) list.push(li('alert', 'w', `${p.orders.map(o => o.n.replace(' GTT', '')).join(', ')} still on Oct`, 'They end at its expiry. Place them again on Nov.'));
      list.push(li('alert', 'w', 'P&amp;L is now two lines', `Oct booked ${rsS(r.booked)} · Nov starts from ₹0`));
    } else {
      title = 'Rolled to Nov'; text = `Both legs filled together, at a gap of ₹${nf(r.gapFill, 2)}.`;
      list.push(li('check', '', legs, `${r.time}, one spread order`));
      if (r.qty !== r.from.qty) list.push(li('check', '', `Now ${plural(r.lots, 'lot')} of ${qf(I.lotNext)} · ${qf(r.qty)} qty`, `${qf(Math.abs(r.qty - r.from.qty))} ${r.qty < r.from.qty ? 'fewer' : 'more'} than before`));
      const moved = p.orders.filter(o => r.moved[o.t]), stayed = p.orders.filter(o => !r.moved[o.t]);
      if (moved.length) list.push(li('check', '', `${moved.map(o => o.n.replace(' GTT', '')).join(', ')} moved to Nov`, `${moved.map(o => px(o.p + r.shiftBy)).join(' · ')} · ${r.shiftBy ? `moved by the gap, ${r.shiftBy > 0 ? '+' : '−'}${nf(r.shiftBy, 2)}` : 'same prices'}`));
      if (stayed.length) list.push(li('info', 'n', `${stayed.map(o => o.n.replace(' GTT', '')).join(', ')} left on Oct`, 'Ends at its expiry'));
      list.push(r.oneLine ? li('check', '', `One P&amp;L line: ${rsS(r.booked)} so far`, `Since ${p.opened}, across Oct and Nov`) : li('info', 'n', 'P&amp;L in two lines', `Oct booked ${rsS(r.booked)}`));
      list.push(li('check', '', `Margin ${lakh(r.from.margin)} → ${lakh(marginOn(I, r.nxtFill * r.qty, 99))}`));
    }
    btns = `<button class="btn2" data-r="chart">Open chart</button><button class="cta" data-r="done">View position</button>`;
  } else if (res.kind === 'aon') {
    cls = 'aon'; icon = 'alert'; title = 'Not rolled';
    text = `The Nov leg was rejected (price outside the band), so the Oct leg was cancelled with it. Nothing was traded.`;
    const v = view(id);
    list.push(li('check', '', `You still hold Oct: ${buy ? 'buy' : 'sell'} ${qf(v.qty)} at ${px(v.avg)}`));
    if (p.orders.length) list.push(li('check', '', `${p.orders.map(o => o.n.replace(' GTT', '')).join(', ')} unchanged`));
    btns = `<button class="btn2" data-close>Close</button><button class="cta" data-r="again">Try again</button>`;
  } else if (res.kind === 'half') {
    cls = 'half'; icon = 'ban'; title = 'Half rolled';
    text = `Your Oct ${buy ? 'sell' : 'buy'} filled, but the Nov ${buy ? 'buy' : 'sell'} was rejected (price outside the band).`;
    list.push(li('ban', 'b', `You no longer hold ${I.sym} futures`, `Oct booked ${rsS(res.booked)} at ${px(res.curFill)}`));
    if (p.orders.length) list.push(li('alert', 'w', `${p.orders.map(o => o.n.replace(' GTT', '')).join(', ')} still on Oct`, `They end at its expiry, ${expiryOf(I)}`));
    btns = `<button class="cta" data-close>Close</button>`;
  } else {
    cls = 'pend'; icon = 'clock'; title = 'Waiting to fill';
    text = `Your spread order is open with a limit of ₹${nf(res.limit, 2)}. The gap is ₹${nf(res.gap, 2)} now. Both legs fill together when it's ${p.side > 0 ? 'at or under' : 'at or over'} your limit.`;
    btns = `<button class="btn2" data-r="cancel">Cancel order</button><button class="cta" data-close>Done</button>`;
  }
  return head(res.kind === 'filled' ? `${I.sym} rolled` : `Roll ${I.sym}`, '') +
    `<div class="shb"><div class="res ${cls}"><span class="rico">${ic(icon, 28, 2.2)}</span><h3>${title}</h3><p>${text}</p></div>${list.length ? `<div class="rlist">${list.join('')}</div>` : ''}</div><div class="shf">${btns}</div>`;
}

/* ---- Idea 5: the ban guard ---- */
function openBan(id) {
  const v = view(id);
  const L = openSheet(head(`Can't roll ${v.I.sym} now`, 'In the F&amp;O ban') +
    `<div class="shb">${guard('bad', `${v.I.sym} is in the F&amp;O ban`, `Open interest is at ${BAN.ban}% of the market-wide limit. You can exit Oct, but Nov can't be opened until it falls below 80%.`)}
      <div class="box"><div class="kv"><span>Your position</span><span>${v.side > 0 ? 'Buy' : 'Sell'} ${qf(v.qty)} · OCT</span></div><div class="kv"><span>Held to expiry</span><span>${v.side > 0 ? `You take ${qf(v.qty)} shares` : `You deliver ${qf(v.qty)} shares`}</span></div><div class="kv"><span>Margin today</span><span>${lakh(v.margin)}</span></div></div>
      <p class="note">Sahi warned about this at ${BAN.near}% of the limit, before expiry week. The ban lifts when open interest falls below 80%.</p></div>
    <div class="shf"><button class="btn2" data-act="exit" data-id="${id}">Exit Oct</button><button class="cta" data-r="banalert">${ST.banAlert ? 'Alert is on' : 'Alert me when it lifts'}</button></div>`, { label: 'Roll blocked by the F&O ban' });
  L.sheet.addEventListener('click', e => { if (!e.target.closest('[data-r="banalert"]')) return; ST.banAlert = true; save(); L.close(); toast('We\'ll tell you when SAIL leaves the ban', true); });
}

/* ---- Exit ---- */
function openExit(id) {
  closeSheets(); const v = view(id);
  const L = openSheet(head(`Exit ${v.I.sym} ${v.month.toUpperCase()} FUT`, `${v.side > 0 ? 'Sell' : 'Buy'} ${qf(v.qty)} at market`) +
    `<div class="shb"><div class="box"><div class="kv"><span>P&amp;L</span><span class="${v.pnl >= 0 ? 'up' : 'dn'}">${rsS(v.pnl)}</span></div><div class="kv"><span>LTP</span><span>${px(v.ltp)}</span></div><div class="kv"><span>Margin freed</span><span>${lakh(v.margin)}</span></div></div></div>
    <div class="shf"><button class="cta sell" data-r="go">Exit at market</button></div>`, { label: 'Exit position' });
  L.sheet.addEventListener('click', e => {
    if (!e.target.closest('[data-r="go"]')) return;
    ST.exited[id] = { day: ST.day }; ST.pending = ST.pending.filter(o => o.id !== id); if (ST.expanded === id) ST.expanded = null;
    ST.orders.unshift({ kind: 'exit', id, day: ST.day, time: otime(), side: v.side, qty: v.qty, price: v.ltp, month: v.month });
    L.close(); renderAll(); toast(`Exited ${v.I.sym} ${v.month.toUpperCase()} FUT`, true);
  });
}

/* =========================================================================
   Idea 4 on the watchlist: rows that follow the current month
   ========================================================================= */
function wrow(id, cont) {
  const I = INST[id], q = quote(id), r = ST.rolled[id], nov = cont && r, name = cont ? `${I.sym} FUT` : contractName(I, 'Oct');
  const sub = nov ? `Now NOV · you rolled on ${DAYS[r.day].short} Oct` : cont ? `Now OCT · moves to NOV ${I.ex === 'MCX' ? 'on Wed 28 Oct' : `after ${expiryOf(I)}`}` : `${I.ex === 'MCX' ? 'MCX · ' : ''}Expires ${expiryOf(I)}`;
  const p = nov ? q.nxt : q.cur, c = nov ? q.chgN : q.chg, cp = nov ? q.chgNPct : q.chgPct;
  return `<button class="wrow" data-act="chart" data-id="${id}" data-mode="${cont ? 'cont' : 'Oct'}"><span class="wt"><b>${name}${cont ? `<span class="ctag">${ic('link', 10, 2.6)}Current month</span>` : ''}</b><small>${sub}</small></span><span class="wp"><b>${px(p)}</b><small class="${c >= 0 ? 'up' : 'dn'}">${c >= 0 ? '+' : '−'}${nf(c, 2)} (${nf(cp, 2)}%)</small></span></button>`;
}
function scrWatch() {
  const concept = ST.chart === 'concept';
  const sep = ST.watchSep === 'removed' ? '' : ST.watchSep === 'followed' ? wrow('rel', concept)
    : `<div class="wrow exp"><span class="wt"><b>RELIANCE SEP FUT</b><small>Expired Tue 29 Sep · no live prices</small></span>${concept ? '<button class="wfix" data-act="follow">Follow current month</button>' : '<button class="wfix ghost" data-act="unwatch">Remove</button>'}</div>`;
  return `<section class="scr"><header class="phead"><h1>Watchlist</h1></header><div class="scroll">
    <div class="ptabs" style="margin-top:0;margin-bottom:10px"><span class="on">F&amp;O</span><span>Stocks</span><span>Indices</span></div>
    <div class="wl">${wrow('nifty', concept)}${sep}${wrow('infy', false)}${wrow('sail', false)}${wrow('cu', concept)}</div>
    <p class="foot">${concept ? 'Rows marked Current month follow the near-month contract and move on at expiry (copper, as its tender period starts), with their charts and drawings. Rows without it are one contract.' : 'How it works today: each row is one contract. When it expires, the row stops updating and its chart and drawings stay with it.'}</p></div></section>`;
}

/* =========================================================================
   Orders: the roll as one order, and GTTs that follow (or don't)
   ========================================================================= */
function orderRow(o) {
  const I = INST[o.id], buy = o.side > 0, when = `<b>${o.time}</b>${DAYS[o.day].short} Oct`;
  const kind = o.via === 'basket' ? 'Basket' : 'Spread', via = o.via ? ' · via API' : '';
  if (o.kind === 'spread') return `<div class="orow"><div class="ot"><b>${kind} · ${I.sym} OCT → NOV</b><small class="ok">Filled · gap ₹${nf(o.gapFill, 2)}${via}</small><div class="legsub">${buy ? 'Sell' : 'Buy'} ${qf(o.qty)} OCT at ${px(o.curFill)}<br>${buy ? 'Buy' : 'Sell'} ${qf(o.qtyNew)} NOV at ${px(o.nxtFill)}</div></div><div class="os">${when}</div></div>`;
  if (o.kind === 'aon') return `<div class="orow"><div class="ot"><b>${kind} · ${I.sym} OCT → NOV</b><small class="w">Cancelled · Nov leg rejected · nothing traded${via}</small></div><div class="os">${when}</div></div>`;
  if (o.kind === 'two') return `<div class="orow"><div class="ot"><b>${buy ? 'Sell' : 'Buy'} ${contractName(I, 'Oct')}</b><small class="ok">Filled · ${qf(o.qty)} at ${px(o.curFill)}</small></div><div class="os">${when}</div></div>
    <div class="orow"><div class="ot"><b>${buy ? 'Buy' : 'Sell'} ${contractName(I, 'Nov')}</b>${o.rejected ? '<small class="b">Rejected · price outside the band</small>' : `<small class="ok">Filled · ${qf(o.qtyNew)} at ${px(o.nxtFill)}</small>`}</div><div class="os">${when}</div></div>`;
  return `<div class="orow"><div class="ot"><b>${buy ? 'Sell' : 'Buy'} ${contractName(I, o.month)}</b><small class="ok">Filled · ${qf(o.qty)} at ${px(o.price)} · exit</small></div><div class="os">${when}</div></div>`;
}
function gttRow(p, o) {
  const I = INST[p.id], r = ST.rolled[p.id], e = DAYS[ST.day].e, buy = p.side > 0;
  let name = contractName(I, 'Oct'), price = o.p, sub, cls = '';
  if (r && r.moved[o.t]) { name = contractName(I, 'Nov'); price = o.p + r.shiftBy; sub = `Moved from Oct, was ${px(o.p)}${r.qty !== r.from.qty && o.t !== 'al' ? ` · qty ${qf(r.from.qty)} → ${qf(r.qty)}` : ''}`; cls = 'ok'; }
  else if (r || ST.exited[p.id]) { sub = `Position ${r ? 'moved to Nov' : 'closed'} · this ends at the Oct expiry`; cls = 'w'; }
  else if (e <= 5) { sub = `Ends with the Oct contract on ${expiryOf(I)}`; cls = 'w'; }
  else sub = 'Valid until the Oct contract expires';
  const kind = o.t === 'al' ? 'Alert' : `${buy ? 'Sell' : 'Buy'} trigger`;
  return `<div class="orow"><div class="ot"><b>${name}</b><small>${o.n}</small><small class="${cls}">${sub}</small></div><div class="os"><b>${px(price)}</b>${kind}</div></div>`;
}
function scrOrders() {
  const pend = ST.pending.map(o => { const I = INST[o.id]; return `<div class="orow"><div class="ot"><b>Spread · ${I.sym} OCT → NOV</b><small>Open · limit gap ₹${nf(o.limit, 2)} · ${qf(o.qty)} → ${qf(o.qtyNew)}${o.via ? ' · via API' : ''}</small><button class="ocx" data-act="cancel" data-id="${o.id}">Cancel</button></div><div class="os"><b>${o.time}</b>${DAYS[o.day].short} Oct</div></div>`; }).join('');
  const gtts = POS0.flatMap(p => p.orders.map(o => gttRow(p, o))).join('');
  return `<section class="scr"><header class="phead"><h1>Orders</h1></header><div class="scroll">
    ${pend ? `<div class="sech" style="margin-top:4px"><span>Open</span></div><div class="wl">${pend}</div>` : ''}
    <div class="sech" style="${pend ? '' : 'margin-top:4px'}"><span>Executed</span></div>
    ${ST.orders.length ? `<div class="wl">${ST.orders.map(orderRow).join('')}</div>` : '<p class="empty" style="margin:8px 24px 0">No orders yet. Roll a position to see it here.</p>'}
    <div class="sech"><span>GTT and alerts</span><span>${POS0.reduce((a, p) => a + p.orders.length, 0)}</span></div>
    <div class="wl">${gtts}</div></div></section>`;
}
