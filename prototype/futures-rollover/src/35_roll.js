/* =========================================================================
   Idea 1: Roll on the position, with idea 3 (When to roll), idea 5 (guards),
   idea 7 (roll during a ban) and idea 8 (planned roll)
   ========================================================================= */
// When the lot size changes, offer the two whole-lot sizes nearest the position, by value
function lotChoices(v) {
  const I = v.I, want = v.qty, a = Math.max(1, Math.floor(want / I.lotNext)), ban = canRollState(v.id) === 'banok';
  const opts = [a, a + 1].map(l => { const q = l * I.lotNext; return { lots: l, qty: q, diff: q - want, pct: (q - want) / want * 100, val: q * v.q.nxt, na: ban && q > want }; });
  const best = Math.min(...opts.filter(o => !o.na).map(o => Math.abs(o.diff)));
  return opts.map(o => ({ ...o, closest: !o.na && Math.abs(o.diff) === best }));
}
const limStep = v => spTick(v.I);
// two separate legs cross their own bid-asks
function legPrices(v) { const q = v.q, s = v.side; return { cur: r2(q.cur - s * q.baC / 2), nxt: r2(q.nxt + s * q.baN / 2) }; }
// the gap a roll would get now: the spread contract's ask (bid when short), or the two legs' prices
function bestGap(v, route) {
  if (route === 'spread') { const b = book(v.id); return v.side > 0 ? b.ask : b.bid; }
  const l = legPrices(v); return r2(l.nxt - l.cur);
}
function defLimit(v, route = routeOf(v.id)) { const t = spTick(v.I); return r2(tk(bestGap(v, route) + v.side * 2 * t, t)); }
function rollCost(v, lots, gap = bestGap(v, routeOf(v.id))) {
  const I = v.I, q = v.q, side = v.side, qtyNew = lots * I.lotNext, nxtP = q.cur + gap;
  const sellVal = side > 0 ? q.cur * v.qty : nxtP * qtyNew, buyVal = side > 0 ? nxtP * qtyNew : q.cur * v.qty;
  const ch = charges(I, sellVal, buyVal), gapCash = gap * qtyNew, net = side > 0 ? gapCash + ch.total : ch.total - gapCash;
  return { qtyNew, ch, gapCash, net, gap };
}

function openRoll(id, opt = {}) {
  closeSheets(); if (CH.open) closeChart();
  const v0 = view(id);
  if (ST.exited[id] || sqDone(id)) return toast(`No open ${v0.I.sym} position`);
  if (v0.rolled) return toast(`${v0.I.sym} is already on Jan`);
  const cr = canRollState(id);
  if (cr === 'nonext') return openNoNext(id);
  if (cr === 'ban') return openBan(id);
  const choices = v0.I.lotNext !== v0.I.lot ? lotChoices(v0) : null, open = ST.pending.find(o => o.id === id), pl = planState(id);
  const R = { lots: choices ? choices.find(c => c.closest).lots : v0.lots, limit: defLimit(v0), carry: Object.fromEntries(v0.p.orders.map(o => [o.t, true])),
    shift: 'gap', oneLine: true, when: !!opt.when, cost: false, depth: !!opt.depth, fromPlan: !!(pl && pl.k !== 'set'),
    stage: open ? 'result' : 'form', res: open ? { kind: open.kind === 'queued' ? 'queued' : 'pending', limit: open.limit, gap: bestGap(v0, open.route) } : null };
  const L = openSheet('', { label: `Roll ${v0.I.sym}`, cls: 'roll' });
  const paint = () => paintSheet(L, R.stage === 'result' ? rollResult(id, R) : rollForm(id, R));
  L.sheet.addEventListener('click', e => {
    const t = e.target.closest('[data-r]'); if (!t || R.stage === 'placing' || t.getAttribute('aria-disabled') === 'true') return;
    const [k, arg] = t.dataset.r.split(':'), v = view(id);
    if (k === 'lots') R.lots = +arg;
    else if (k === 'lim-' || k === 'lim+') R.limit = r2(tk(R.limit + (k === 'lim+' ? 1 : -1) * limStep(v), limStep(v)));
    else if (k === 'carry') R.carry[arg] = !R.carry[arg];
    else if (k === 'shift') R.shift = arg;
    else if (k === 'oneline') R.oneLine = !R.oneLine;
    else if (k === 'when') R.when = !R.when;
    else if (k === 'cost') R.cost = !R.cost;
    else if (k === 'depth') R.depth = !R.depth;
    else if (k === 'plan') { L.close('plan'); openPlan(id); return; }
    else if (k === 'go') {
      R.stage = 'placing'; paint();
      setTimeout(() => {
        R.res = doRoll(id, R); R.stage = 'result';
        if (R.res.kind !== 'aon') delete ST.plans[id];
        paint(); renderAll(); buzz(R.res.kind === 'filled' ? [12, 45, 18] : [26, 60, 26]);
      }, routeOf(id) === 'two' ? 1500 : 1100);
      return;
    } else if (k === 'again') { R.stage = 'form'; R.res = null; }
    else if (k === 'done') { L.close('done'); ST.tab = 'positions'; ST.expanded = id; ST.quick = true; renderAll(); return; }
    else if (k === 'chart') { L.close('chart'); openChart(id, ST.chart === 'concept' ? 'cont' : NXT); return; }
    else if (k === 'cancel') { cancelPending(id); L.close('cancel'); return; }
    paint();
  });
  paint();
}

function routeBox(v, R, route) {
  const I = v.I, q = v.q, side = v.side;
  if (ST.route === 'today') return `<div class="box"><h3>${ic('layers', 15)}Basket · 2 orders</h3><p class="bx" style="margin:0">How it works today: the legs go one after the other. If the second is rejected, the first stays filled.</p></div>`;
  if (route === 'two') return `<div class="box"><h3 class="wt">${ic('layers', 15)}Two orders · Dec first</h3><p class="bx" style="margin:0">${I.sym} has no Dec–Jan spread contract, because the lot sizes differ, and the exchange won't take a 2L order with two sizes. So Sahi sends Dec first, then Jan. If Jan is rejected, you're left with no position, not two.</p></div>`;
  const stepper = `<div class="krow"><span>${side > 0 ? 'Most gap you pay' : 'Least gap you get'}</span><div class="step"><button data-r="lim-" aria-label="Lower the limit">${ic('minus', 16)}</button><b>₹${nf(R.limit, 2)}</b><button data-r="lim+" aria-label="Raise the limit">${ic('plus', 16)}</button></div></div>`;
  if (route === '2l') return `<div class="box"><h3>${ic('link', 15)}2L order · both legs as one</h3><p class="bx">${I.sym} has no Dec–Jan spread contract, because the lot sizes differ. A 2L order carries each leg's own size, and the legs fill together or not at all.</p>${stepper}
    <p class="bx" style="margin:2px 0 0">At the legs' prices the gap is ₹${nf(bestGap(v, '2l'), 2)}. Fills while it's ₹${nf(R.limit, 2)} or ${side > 0 ? 'less' : 'more'}.</p></div>`;
  const b = book(v.id);
  const depth = R.depth ? `<div class="depth"><div class="dr dh"><span>Lots</span><span>Bid</span><span>Ask</span><span>Lots</span></div>${b.bids.map((x, k) => `<div class="dr"><span>${x.q}</span><span class="up">${nf(x.p, 2)}</span><span class="dn">${nf(b.asks[k].p, 2)}</span><span>${b.asks[k].q}</span></div>`).join('')}</div>` : '';
  return `<div class="box"><h3>${ic('link', 15)}Spread order · ${I.sym} DEC–JAN</h3><p class="bx">Both legs go as one order on the exchange's spread contract. They fill together or not at all.${I.ex === 'MCX' ? ' MCX has listed calendar spreads since 2015; whether Sahi can send one is to confirm.' : ''}</p>
    <div class="sbook"><div class="sb"><small>Spread bid</small><b>₹${nf(b.bid, 2)}</b><small>${plural(b.bids[0].q, 'lot')}</small></div><div class="sb"><small>Spread ask</small><b>₹${nf(b.ask, 2)}</b><small>${plural(b.asks[0].q, 'lot')}</small></div>
      <button class="sbm" data-r="depth" aria-expanded="${R.depth}">${R.depth ? 'Hide' : '5 levels'}${ic(R.depth ? 'chevU' : 'chevD', 13)}</button></div>${depth}
    ${stepper}<p class="bx" style="margin:2px 0 0">${side > 0 ? `You buy the spread at the ask, ₹${nf(b.ask, 2)}. Fills while it's ₹${nf(R.limit, 2)} or less.` : `You sell the spread at the bid, ₹${nf(b.bid, 2)}. Fills while it's ₹${nf(R.limit, 2)} or more.`}</p></div>`;
}

function rollForm(id, R) {
  const v = view(id), q = v.q, I = v.I, side = v.side, route = routeOf(id), cr = canRollState(id), pre = ST.time === 'open', e = v.e, today = ST.route === 'today';
  const choices = I.lotNext !== I.lot ? lotChoices(v) : null, c = rollCost(v, R.lots), qtyNew = c.qtyNew, mAfter = marginOn(I, q.nxt * qtyNew, 99);
  // idea 5: guards, shown before anything else
  const gs = [];
  if (R.fromPlan) { const pl = planState(id); if (pl) gs.push(guard(pl.k === 'ready' ? 'ok' : 'info', pl.k === 'ready' ? 'Your planned roll is ready' : 'Your planned roll is waiting', `Your rule: roll from ${planDay(id, pl.pl.e)} if the gap is under ${pl.pl.max.toFixed(1)}% a year. It's ${q.yr.toFixed(1)}% now. ${pl.k === 'ready' ? 'Check it and confirm: nothing is sent until you do.' : 'You can roll anyway, or wait.'}`, 'calCheck')); }
  if (cr === 'banok') gs.push(guard('warn', `${I.sym} is in the F&amp;O ban · ${BAN.ban}% of the limit`, route === 'two' ? 'You can still roll, lot for lot, because it doesn\'t add open interest. The two orders go exit-first: Dec closes before Jan opens.' : 'You can still roll, lot for lot, because it doesn\'t add open interest: the spread order closes Dec as it opens Jan.', 'ban'));
  else if (id === 'sail' && ST.ban === 'near') gs.push(guard('warn', `Near the F&amp;O ban · ${BAN.near}% of the limit`, `At 95% SAIL enters the ban. ${ST.banPolicy === 'allow' ? 'You could still roll lot for lot then, but not add.' : 'Then you could exit Dec but not open Jan until open interest falls below 80%.'}`));
  if (pre) gs.push(guard('info', 'Pre-open auction until 9:15 am', DAYS[ST.day].e <= 4 ? `Jan futures are in the 9:00 am auction from Tue 22, but only as single orders. ${route === 'two' ? 'Both orders go into the auction, Dec first, and fill at 9:15 am. Market orders must be in by 9:05 am.' : `A ${route === '2l' ? '2L' : 'spread'} order can't be, so yours goes at 9:15 am.`}` : 'Jan futures join the 9:00 am auction from Tue 22 Dec. Until then your roll waits for 9:15 am.', 'sunrise'));
  if (I.kind === 'stock' && e === 2) gs.push(guard('info', 'Dec is square off only from today', `Sahi's scrip master flags ${tradingSym(I, CUR)} sqr_off_only: you can roll or exit it, but not add to it.`, 'lock'));
  if (I.kind === 'stock' && e === 1) gs.push(guard('warn', `Margin today ${lakh(v.margin)}`, `Half the contract value, the day before expiry. After the roll it's about ${lakh(mAfter)}.`, 'wallet'));
  if (I.kind === 'stock' && e === 0) gs.push(guard('bad', ST.time === 'close' ? `${minsToClose()} min to the ${CLOSE} close` : `Expiry day · margin ${lakh(v.margin)}`, `Margin is the full contract value, ${lakh(v.margin)}. Held past ${CLOSE}, this goes to delivery.`, 'truck'));
  if (e === 0 && I.kind !== 'commodity') gs.push(guard('info', 'No spread margin benefit today', `Holding Dec and Jan together on expiry day needs full margin on both. ${route === 'two' ? 'Two orders can leave you holding both for a moment.' : 'One order closes Dec as it opens Jan, so you never hold both.'}`));
  if (I.kind === 'commodity') { const late = DAYS[ST.day].iso >= SQ.iso; gs.push(guard(late ? 'bad' : 'warn', late ? `Sahi squares off Dec tonight, ${SQ.time}` : `Sahi squares off Dec on ${SQ.label}`, `Before the tender period, ${SQ.tender}. Roll before then to keep the trade.`, 'truck')); }
  const legs = `<div class="legs" ${gs.length ? 'style="margin-top:10px"' : ''}><div class="leg"><small>${side > 0 ? 'Sell' : 'Buy'} DEC</small><b>${px(q.cur)}</b><small>${qf(v.qty)} qty</small></div>
    <div class="gapb"><small>Gap</small><b>${sgn(q.gap)}</b><small>${nf(q.gapPct, 2)}% · ${q.yr.toFixed(1)}%/yr</small></div>
    <div class="leg r"><small>${side > 0 ? 'Buy' : 'Sell'} JAN</small><b>${px(q.nxt)}</b><small>${qf(qtyNew)} qty</small></div></div>`;
  const qty = choices
    ? `<div class="box"><h3 class="wt">${ic('alert', 15)}Jan's lot size is ${qf(I.lotNext)}, Dec's is ${qf(I.lot)}</h3><p class="bx">Your ${qf(v.qty)} can't be copied to Jan. Pick by value: your Dec position is ${lakh(v.qty * q.cur)}.</p>${choices.map(o =>
        `<button class="lotopt ${R.lots === o.lots ? 'on' : ''}" data-r="lots:${o.lots}" role="radio" aria-checked="${R.lots === o.lots}" aria-disabled="${o.na}"><span class="radio ${R.lots === o.lots ? 'on' : ''}"></span><span class="tx"><b>${plural(o.lots, 'lot')} · ${qf(o.qty)} qty</b><small>${o.na ? 'Would add open interest during the ban' : `${lakh(o.val)} · ${o.diff < 0 ? '−' : '+'}${Math.abs(o.pct).toFixed(0)}% by value`}</small></span>${o.closest ? '<span class="tag">Closest</span>' : ''}</button>`).join('')}
       <div class="lotopt" aria-disabled="true"><span class="radio"></span><span class="tx"><b>Keep ${qf(v.qty)}</b><small>Not a whole number of ${qf(I.lotNext)}-lots, so it can't be ordered</small></span></div></div>`
    : `<div class="box"><div class="krow" style="min-height:22px"><span>Quantity</span><b class="tnum" style="font-weight:600">${plural(v.lots, 'lot')} · ${qf(v.qty)}</b></div><p class="bx" style="margin:2px 0 0">Jan has the same lot size, ${qf(I.lot)}.</p></div>`;
  const brk = R.cost ? [['Brokerage, 2 orders', c.ch.brok], [`${c.ch.taxName}, sell leg`, c.ch.tax], ['Exchange charges', c.ch.exch], ['SEBI fee', c.ch.sebi], ['Stamp duty, buy leg', c.ch.stamp], ['GST', c.ch.gst]].map(([k, x]) => `<div class="kv sub"><span>${k}</span><span>${rs(x, 2)}</span></div>`).join('') : '';
  const cost = `<div class="box cost"><div class="kv big"><span>${c.net >= 0 ? 'Roll cost' : 'Roll credit'}</span><b>${c.net >= 0 ? rs(c.net) : '+' + rs(-c.net)}</b></div>
    <div class="kv"><span>${side > 0 ? 'Gap you pay' : 'Gap you get'}${route === 'two' ? ' (est.)' : ''} · ${nf(c.gap, 2)} × ${qf(qtyNew)}</span><span>${side > 0 ? rs(c.gapCash) : '+' + rs(c.gapCash)}</span></div>
    <div class="kv"><span>Charges, both legs (est.)</span><span>${rs(c.ch.total)}</span></div>${brk}
    <div class="kv"><span>Share of contract value</span><span>${nf(Math.abs(c.net) / (q.cur * v.qty) * 100, 2)}%</span></div>
    <button class="more" data-r="cost" aria-expanded="${R.cost}" style="width:100%">${R.cost ? 'Hide' : 'Show'} the charges${ic(R.cost ? 'chevU' : 'chevD', 14)}</button></div>`;
  const marg = `<div class="box"><div class="kv"><span>Margin now</span><span>${lakh(v.margin)}</span></div><div class="kv"><span>After the roll</span><span>${lakh(mAfter)}</span></div>${v.margin - mAfter > 5e3 ? `<div class="kv ok"><span>Frees</span><span>${lakh(v.margin - mAfter)}</span></div>` : mAfter - v.margin > 5e3 ? `<div class="kv bad"><span>Needs</span><span>${lakh(mAfter - v.margin)} more</span></div>` : ''}</div>`;
  const items = v.p.orders;
  const carry = today
    ? `<div class="box"><h3 class="wt">${ic('alert', 15)}Stops and alerts stay behind</h3><p class="bx" style="margin:0">How it works today: ${items.length ? `the ${items.map(o => o.n.replace(' GTT', '').toLowerCase()).join(', ')} stay${items.length === 1 ? 's' : ''} on Dec and end${items.length === 1 ? 's' : ''} at its expiry, and ` : ''}the trade's P&amp;L splits into two lines.</p></div>`
    : `<div class="box"><h3>${items.length ? 'Moves to Jan' : 'After the roll'}</h3>${items.map(o => { const on = !!R.carry[o.t], np = o.p + (R.shift === 'gap' ? q.gap : 0);
        return `<button class="trow" data-r="carry:${o.t}" role="switch" aria-checked="${on}"><span class="tx"><b>${o.n}</b><small>${px(o.p)} → ${on ? px(np) + ' on Jan' : 'stays on Dec'}${on && qtyNew !== v.qty && o.t !== 'al' ? ` · qty ${qf(v.qty)} → ${qf(qtyNew)}` : ''}</small></span><span class="sw ${on ? 'on' : ''}"></span></button>`; }).join('')}
      ${items.length ? `<div class="seg2" role="radiogroup" aria-label="Prices on Jan"><button class="${R.shift === 'gap' ? 'on' : ''}" data-r="shift:gap" role="radio" aria-checked="${R.shift === 'gap'}">Shift by the gap (${sgn(q.gap)})</button><button class="${R.shift === 'keep' ? 'on' : ''}" data-r="shift:keep" role="radio" aria-checked="${R.shift === 'keep'}">Keep the prices</button></div>` : ''}
      <button class="trow" data-r="oneline" role="switch" aria-checked="${R.oneLine}"><span class="tx"><b>One P&amp;L line for this trade</b><small>Dec's ${rsS(v.pnl)} stays with Jan on screen · it's still realised, for tax and turnover</small></span><span class="sw ${R.oneLine ? 'on' : ''}"></span></button></div>`;
  const when = `<div class="box"><button class="wh" data-r="when" aria-expanded="${R.when}"><span class="tx"><b>When to roll</b><small>${q.yr.toFixed(1)}% a year · fair ${fairYr(I).toFixed(1)}% · ${I.pace[ST.day]}% rolled</small></span>${ic(R.when ? 'chevU' : 'chevD', 18)}</button>${R.when ? whenBody(v) : ''}</div>`;
  const plan = e >= 2 && !R.fromPlan ? `<button class="lnk" data-r="plan">${ST.plans[id] ? 'Change the planned roll' : 'Plan it for a later day instead'}</button>` : '';
  const ctaSub = route === 'two' ? `${side > 0 ? 'Sell Dec, then buy Jan' : 'Buy Dec, then sell Jan'} · 2 orders` : `${side > 0 ? 'Sell Dec · buy Jan' : 'Buy Dec · sell Jan'} · gap ${side > 0 ? 'up to' : 'at least'} ₹${nf(R.limit, 2)}`;
  const label = pre && route !== 'two' ? 'Queue the roll for 9:15 am' : R.fromPlan ? `Confirm roll · ${plural(R.lots, 'lot')}` : `Roll ${plural(R.lots, 'lot')} to Jan`;
  const foot = R.stage === 'placing'
    ? `<button class="cta" disabled><span style="display:flex;gap:9px;align-items:center"><span class="spin"></span>${route === 'two' ? 'Placing 2 orders…' : route === '2l' ? 'Placing 2L order…' : 'Placing spread order…'}</span></button>`
    : `<button class="cta" data-r="go">${label}<small>${ctaSub}</small></button>`;
  return head(`Roll ${I.sym}`, `DEC FUT → JAN FUT · ${side > 0 ? 'Buy' : 'Sell'} ${qf(v.qty)}${exTag(I)}`) +
    `<div class="shb">${gs.join('')}${legs}${qty}${routeBox(v, R, route)}${cost}${marg}${carry}${when}${plan}</div><div class="shf">${foot}</div>`;
}

/* Idea 3: When to roll. Market data only, no advice. */
function paceSvg(v) {
  const I = v.I, W = 340, H = 118, L = 32, Rr = 12, T = 10, B = 22, di = ST.day, es = DAYS.map((d, k) => eOf(v.id, k)), e0 = es[0], e1 = es[6];
  const X = e => L + (e0 - e) / (e0 - e1) * (W - L - Rr), Y = p => T + (1 - p / 100) * (H - T - B);
  const band = es.map((e, k) => `${X(e).toFixed(1)},${Y(I.hi[k]).toFixed(1)}`).join(' ') + ' ' + es.map((e, k) => `${X(e).toFixed(1)},${Y(I.lo[k]).toFixed(1)}`).reverse().join(' ');
  const line = es.slice(0, di + 1).map((e, k) => `${k ? 'L' : 'M'}${X(e).toFixed(1)} ${Y(I.pace[k]).toFixed(1)}`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Share of open interest rolled: ${I.pace[di]}% today. The last three series were at ${I.lo[di]} to ${I.hi[di]}% at this point">
    ${[0, 50, 100].map(p => `<line x1="${L}" x2="${W - Rr}" y1="${Y(p)}" y2="${Y(p)}" stroke="${p === 50 ? '#3a3a3a' : '#2a2a2a'}" ${p === 50 ? 'stroke-dasharray="3 3"' : ''}/><text x="${L - 6}" y="${Y(p) + 3.5}" text-anchor="end" font-size="10" fill="#8d8d8d">${p}%</text>`).join('')}
    <polygon points="${band}" fill="rgba(138,184,255,.18)"/>
    <path d="${line}" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${X(es[di]).toFixed(1)}" cy="${Y(I.pace[di]).toFixed(1)}" r="4.5" fill="#fff" stroke="#212121" stroke-width="2"/>
    ${es.map((e, k) => `<text x="${X(e).toFixed(1)}" y="${H - 6}" text-anchor="middle" font-size="10" fill="${k === di ? '#fff' : '#8d8d8d'}" font-weight="${k === di ? 600 : 400}">${e ? 'E-' + e : 'Exp'}</text>`).join('')}</svg>`;
}
function whenBody(v) {
  const I = v.I, q = v.q, di = ST.day, fair = fairYr(I), sd = seriesDays(I), top = Math.max(...I.past, q.yr, fair) * 1.12;
  const rows = [['Sep', I.past[0]], ['Oct', I.past[1]], ['Nov', I.past[2]], ['Now', q.yr]].map(([m, val], k) => `<div class="rrow ${k === 3 ? 'now' : ''}"><span class="rl">${m}</span><span class="rt"><i style="width:${(val / top * 100).toFixed(1)}%"></i></span><b>${val.toFixed(1)}%</b></div>`).join('');
  const share = I.pace[di], lo = I.lo[di], hi = I.hi[di];
  const cmp = share < lo ? `behind the last three series, which were at ${lo}–${hi}% by now` : share > hi ? `ahead of the last three series, which were at ${lo}–${hi}% by now` : `within the range of the last three series, ${lo}–${hi}%`;
  return `<div class="wbody">
    <p class="wcap">The gap, ₹${nf(q.gap, 2)}, is ${nf(q.gapPct, 2)}% of the price for January's ${sd} days: about <b>${q.yr.toFixed(1)}% a year</b>. At the ${REPO}% repo rate${I.div ? `, less index dividends of about ${I.div}%` : ''}, fair is about ${fair.toFixed(1)}% a year, or ${fairPct(I).toFixed(2)}%.</p>
    <div class="wlbl"><span>Gap as a yearly rate</span><span>Dashed line: fair</span></div>
    <div class="rates" style="--fx:${(fair / top * 100).toFixed(1)}%">${rows}</div>
    ${I.div ? '' : '<p class="note" style="margin-top:8px">No dividend falls before the Jan expiry in this sample. One would lower the fair gap.</p>'}
    <div class="wlbl" style="margin-top:14px"><span>Pace of the roll</span><span>${share}% rolled</span></div>
    <p class="wcap" style="margin-top:0">${share}% of open interest is in Jan and later, ${cmp}.${v.id === 'nifty' ? ' Last December, 72.3% rolled by expiry, against a three-month average of 78.0%.' : ''}</p>
    ${paceSvg(v)}
    <div class="legend"><span><i></i>This series</span><span><i class="b"></i>Last three series, range</span></div>
    <div class="hr" style="margin-top:10px"></div>
    <div class="kv"><span>Bid-ask, Jan</span><span>₹${nf(q.baN, 2)}</span></div><div class="kv"><span>Bid-ask, Dec</span><span>₹${nf(q.baC, 2)}</span></div>
    <p class="note" style="margin-top:6px">Market data only. Sahi doesn't pick a day for you.</p></div>`;
}

/* ---- Idea 8: plan the roll, confirm it with one tap when it's due ---- */
function openPlan(id) {
  closeSheets();
  const v = view(id), I = v.I, ex = ST.plans[id], opts = [5, 4, 3, 2, 1].filter(k => k < v.e);
  if (ST.exited[id] || sqDone(id)) return toast(`No open ${I.sym} position`);
  if (v.rolled) return toast(`${I.sym} is already on Jan`);
  if (I.noNext) return openNoNext(id);
  if (!opts.length) return toast('Too close to expiry to plan · roll now instead');
  const P = { e: ex && opts.includes(ex.e) ? ex.e : opts.includes(3) ? 3 : opts[0], max: ex ? ex.max : 7 };
  const L = openSheet('', { label: `Plan the ${I.sym} roll` });
  const paint = () => {
    const q = view(id).q, pct = P.max * seriesDays(I) / 365, cash = q.cur * pct / 100 * v.qty;
    paintSheet(L, head('Plan the roll', `${contractName(I, CUR)} → JAN · you confirm on the day`) + `<div class="shb">
      <div class="box"><h3>${ic('cal', 15)}Roll from</h3><div class="chipsel" role="radiogroup" aria-label="Day">${opts.map(k => `<button class="${P.e === k ? 'on' : ''}" data-p="e:${k}" role="radio" aria-checked="${P.e === k}"><b>${planDay(id, k).replace(/ \w+$/, '')}</b><small>E-${k}</small></button>`).join('')}</div></div>
      <div class="box"><h3>${ic('pct', 15)}If the gap is under</h3><div class="krow"><span>A yearly rate</span><div class="step"><button data-p="m-" aria-label="Lower">${ic('minus', 16)}</button><b>${P.max.toFixed(1)}%</b><button data-p="m+" aria-label="Raise">${ic('plus', 16)}</button></div></div>
        <p class="bx" style="margin:2px 0 0">${P.max.toFixed(1)}% a year is about ${pct.toFixed(2)}% for January's ${seriesDays(I)} days, ${rs(cash)} on this position. It's ${q.yr.toFixed(1)}% a year now.</p></div>
      ${guard('info', 'Nothing rolls without your tap', `From ${planDay(id, P.e)}, Sahi checks the gap. When it's under your rule, you get a notification and a ready-made roll to confirm with one tap. While it's over, the plan waits and checks each day until expiry.`, 'shield')}
      <p class="note">A roll that sends itself would need a compliance check first, so this design always ends in your tap.</p></div>
      <div class="shf">${ex ? '<button class="btn2" data-p="del">Cancel plan</button>' : ''}<button class="cta" data-p="set">${ex ? 'Update plan' : 'Set plan'}<small>${planDay(id, P.e)} · under ${P.max.toFixed(1)}% a year</small></button></div>`);
  };
  L.sheet.addEventListener('click', ev => {
    const t = ev.target.closest('[data-p]'); if (!t) return;
    const [k, a] = t.dataset.p.split(':');
    if (k === 'e') P.e = +a;
    else if (k === 'm-') P.max = Math.max(1, r2(P.max - .5));
    else if (k === 'm+') P.max = Math.min(15, r2(P.max + .5));
    else if (k === 'set') { ST.plans[id] = { e: P.e, max: P.max, day: ST.day }; L.close('set'); renderAll(); toast(`Roll planned from ${planDay(id, P.e)}, if under ${P.max.toFixed(1)}% a year`, true); return; }
    else if (k === 'del') { delete ST.plans[id]; L.close('del'); renderAll(); toast('Plan cancelled'); return; }
    paint();
  });
  paint();
}

/* ---- The roll itself ---- */
let OCLK = 0;
function otime() {
  const base = { open: 555, mid: 690, close: 931 }[ST.time], m = Math.min(base + (OCLK++ % 7), 939), hh = Math.floor(m / 60), mm = m % 60;
  return `${hh > 12 ? hh - 12 : hh}:${String(mm).padStart(2, '0')} ${hh >= 12 ? 'pm' : 'am'}`;
}
function doRoll(id, R) {
  const v = view(id), q = v.q, I = v.I, side = v.side, route = R.route || routeOf(id), qtyNew = R.lots * I.lotNext;
  const base = { id, side, qty: v.qty, qtyNew, lots: R.lots, carry: R.carry, shift: R.shift, oneLine: R.oneLine, via: R.via, route, all: R.all, limit: R.limit };
  if (ST.time === 'open' && !R.atOpen && route !== 'two') {          // spread and 2L orders can't go in the pre-open: they wait for 9:15 am
    ST.pending = ST.pending.filter(o => o.id !== id);
    ST.pending.push({ ...base, kind: 'queued', day: ST.day, time: '9:08 am' });
    return { kind: 'queued', limit: R.limit };
  }
  const time = ST.time === 'open' ? '9:15 am' : otime(), g = bestGap(v, route);
  if (route !== 'two' && (side > 0 ? g > R.limit + 1e-9 : g < R.limit - 1e-9)) {
    ST.pending = ST.pending.filter(o => o.id !== id);
    ST.pending.push({ ...base, kind: 'limit', day: ST.day, time });
    return { kind: 'pending', limit: R.limit, gap: g };
  }
  ST.pending = ST.pending.filter(o => o.id !== id);
  const lp = legPrices(v), slip = route === 'two' ? side * tk(q.cur * .0005) : 0;
  const curFill = route === 'spread' ? q.cur : lp.cur, nxtFill = route === 'spread' ? r2(q.cur + g) : r2(lp.nxt + slip), booked = (curFill - v.avg) * side * v.qty;
  if (ST.outcome === 'reject') {
    if (route !== 'two') { ST.orders.unshift({ ...base, kind: 'aon', day: ST.day, time }); return { kind: 'aon', route }; }
    ST.exited[id] = { day: ST.day }; if (ST.expanded === id) ST.expanded = null;
    ST.orders.unshift({ ...base, kind: 'two', day: ST.day, time, curFill, rejected: true, first: true });
    return { kind: 'half', booked, curFill };
  }
  const gapFill = r2(nxtFill - curFill), today = ST.route === 'today';
  ST.rolled[id] = { day: ST.day, qty: qtyNew, lots: R.lots, avg: nxtFill, booked, oneLine: today ? false : R.oneLine, curFill, nxtFill, gapFill, route, time, quoted: q.gap,
    from: { avg: v.avg, qty: v.qty, pnl: v.pnl, margin: v.margin }, moved: today ? {} : Object.fromEntries(v.p.orders.map(o => [o.t, !!R.carry[o.t]])),
    shiftBy: !today && R.shift === 'gap' ? gapFill : 0, banRoll: canRollState(id) === 'banok', n: TIMES[ST.time].n };
  ST.orders.unshift({ ...base, kind: route, day: ST.day, time, curFill, nxtFill, gapFill, first: route === 'two' });
  return { kind: 'filled', route };
}
function cancelPending(id) { ST.pending = ST.pending.filter(o => o.id !== id); renderAll(); toast('Roll order cancelled'); }
// on a new demo day or time, a queued roll goes at 9:15 am, and a waiting one fills if the gap has come inside its limit
function checkPending() {
  for (const o of [...ST.pending]) {
    const drop = () => { ST.pending = ST.pending.filter(x => x !== o); }, I = INST[o.id];
    if (ST.rolled[o.id] || ST.exited[o.id] || sqDone(o.id) || o.day > ST.day) { drop(); continue; }
    if (o.kind === 'queued') {
      if (o.day === ST.day && ST.time === 'open') continue;
      drop();
      const d0 = ST.day, t0 = ST.time; ST.day = o.day; ST.time = 'open';
      const res = doRoll(o.id, { ...o, atOpen: true });
      ST.day = d0; ST.time = t0;
      toast(res.kind === 'filled' ? `${I.sym} roll went at 9:15 am: filled at a gap of ₹${nf(ST.rolled[o.id].gapFill, 2)}` : res.kind === 'pending' ? `${I.sym} roll went at 9:15 am and waits for your limit` : `${I.sym} roll at 9:15 am: Jan leg rejected, nothing traded`, res.kind === 'filled');
      continue;
    }
    if (ST.time === 'open') continue;
    const v = view(o.id), g = bestGap(v, o.route), ok = o.side > 0 ? g <= o.limit + 1e-9 : g >= o.limit - 1e-9;
    if (!ok) continue;
    drop();
    const res = doRoll(o.id, { ...o });
    toast(res.kind === 'filled' ? `${I.sym} roll order filled at a gap of ₹${nf(ST.rolled[o.id].gapFill, 2)}` : `${I.sym} roll order cancelled: Jan leg rejected`, res.kind === 'filled');
  }
}

function rollResult(id, R) {
  const res = R.res, I = INST[id], p = posOf(id), buy = p.side > 0;
  const li = (icon, cls, t, s = '') => `<div class="rli"><span class="ri ${cls}">${ic(icon, 16, 2.2)}</span><span>${t}${s ? `<small>${s}</small>` : ''}</span></div>`;
  const stops = p.orders.map(o => o.n.replace(' GTT', '')).join(', ');
  let cls = '', icon = 'check', title, text, list = [], btns;
  if (res.kind === 'filled') {
    const r = ST.rolled[id], today = ST.route === 'today', two = r.route === 'two';
    const legs = `${buy ? 'Sold' : 'Bought'} ${qf(r.from.qty)} DEC at ${px(r.curFill)} · ${buy ? 'bought' : 'sold'} ${qf(r.qty)} JAN at ${px(r.nxtFill)}`;
    if (today) {
      title = 'Rolled, in two orders'; text = `The legs filled two seconds apart, and the gap moved from ₹${nf(r.quoted, 2)} to ₹${nf(r.gapFill, 2)} in between.`;
      list.push(li('check', '', legs, `${r.time}, 2 orders`));
      if (p.orders.length) list.push(li('alert', 'w', `${stops} still on Dec`, 'They end at its expiry. Place them again on Jan.'));
      list.push(li('alert', 'w', 'P&amp;L is now two lines', `Dec booked ${rsS(r.booked)} · Jan starts from ₹0`));
    } else {
      title = 'Rolled to Jan';
      text = two ? `Dec filled first, then Jan, at a gap of ₹${nf(r.gapFill, 2)}.` : r.route === '2l' ? `Both legs filled together as one 2L order, at a gap of ₹${nf(r.gapFill, 2)}.` : `Both legs filled together on the spread contract, at a gap of ₹${nf(r.gapFill, 2)}.`;
      list.push(li('check', '', legs, `${r.time}, ${two ? '2 orders, Dec first' : r.route === '2l' ? 'one 2L order' : 'one spread order'}`));
      if (r.banRoll) list.push(li('check', '', 'No new open interest', `${qf(r.from.qty)} closed as ${qf(r.qty)} opened, during the ban`));
      if (r.qty !== r.from.qty) list.push(li('check', '', `Now ${plural(r.lots, 'lot')} of ${qf(I.lotNext)} · ${qf(r.qty)} qty`, `${qf(Math.abs(r.qty - r.from.qty))} ${r.qty < r.from.qty ? 'fewer' : 'more'} than before · ${lakh(r.qty * r.nxtFill)} by value`));
      const moved = p.orders.filter(o => r.moved[o.t]), stayed = p.orders.filter(o => !r.moved[o.t]);
      if (moved.length) list.push(li('check', '', `${moved.map(o => o.n.replace(' GTT', '')).join(', ')} moved to Jan`, `${moved.map(o => px(o.p + r.shiftBy)).join(' · ')} · ${r.shiftBy ? `moved by the gap, ${sgn(r.shiftBy)}` : 'same prices'}`));
      if (stayed.length) list.push(li('info', 'n', `${stayed.map(o => o.n.replace(' GTT', '')).join(', ')} left on Dec`, 'Ends at its expiry'));
      list.push(r.oneLine ? li('check', '', `One P&amp;L line: ${rsS(r.booked)} so far`, `Since ${p.opened}, across Dec and Jan. Dec's ${rsS(r.booked)} is realised for tax`) : li('info', 'n', 'P&amp;L in two lines', `Dec booked ${rsS(r.booked)}`));
      list.push(li('check', '', `Margin ${lakh(r.from.margin)} → ${lakh(marginOn(I, r.nxtFill * r.qty, 99))}`));
    }
    btns = `<button class="btn2" data-r="chart">Open chart</button><button class="cta" data-r="done">View position</button>`;
  } else if (res.kind === 'aon') {
    cls = 'aon'; icon = 'alert'; title = 'Not rolled';
    text = `The Jan leg was rejected (price outside the band), so the ${res.route === '2l' ? '2L order' : 'spread order'} cancelled both legs. Nothing was traded.`;
    const v = view(id);
    list.push(li('check', '', `You still hold Dec: ${buy ? 'buy' : 'sell'} ${qf(v.qty)} at ${px(v.avg)}`));
    if (p.orders.length) list.push(li('check', '', `${stops} unchanged`));
    btns = `<button class="btn2" data-close>Close</button><button class="cta" data-r="again">Try again</button>`;
  } else if (res.kind === 'half') {
    cls = 'half'; icon = 'ban'; title = 'Half rolled';
    text = `Your Dec ${buy ? 'sell' : 'buy'} filled first, but the Jan ${buy ? 'buy' : 'sell'} was rejected (price outside the band).`;
    list.push(li('ban', 'b', `You no longer hold ${I.sym} futures`, `Dec booked ${rsS(res.booked)} at ${px(res.curFill)}. Dec went first, so you're flat, not doubled`));
    if (p.orders.length) list.push(li('alert', 'w', `${stops} still on Dec`, `They end at its expiry, ${expiryOf(I)}`));
    btns = `<button class="cta" data-close>Close</button>`;
  } else if (res.kind === 'queued') {
    cls = 'pend'; icon = 'sunrise'; title = 'Queued for 9:15 am';
    text = `Spread and 2L orders can't go into the pre-open auction. Your roll goes when the market opens at 9:15 am, with your limit of ₹${nf(res.limit, 2)}.`;
    btns = `<button class="btn2" data-r="cancel">Cancel</button><button class="cta" data-close>Done</button>`;
  } else {
    cls = 'pend'; icon = 'clock'; title = 'Waiting to fill';
    text = `Your order is open with a limit of ₹${nf(res.limit, 2)}. The gap is ₹${nf(res.gap, 2)} now. Both legs fill together when it's ${p.side > 0 ? 'at or under' : 'at or over'} your limit.`;
    btns = `<button class="btn2" data-r="cancel">Cancel order</button><button class="cta" data-close>Done</button>`;
  }
  return head(res.kind === 'filled' ? `${I.sym} rolled` : `Roll ${I.sym}`, '') +
    `<div class="shb"><div class="res ${cls}"><span class="rico">${ic(icon, 28, 2.2)}</span><h3>${title}</h3><p>${text}</p></div>${list.length ? `<div class="rlist">${list.join('')}</div>` : ''}</div><div class="shf">${btns}</div>`;
}

/* ---- Pattern: one action for every expiring contract ---- */
function rollAllItems() {
  return views().filter(v => !v.rolled).map(v => { const cr = canRollState(v.id);
    return { v, cr, can: cr === 'ok' || cr === 'banok', route: routeOf(v.id), reason: cr === 'nonext' ? 'Leaves F&amp;O · no Jan contract' : cr === 'ban' ? 'In the F&amp;O ban · roll blocked' : '' }; });
}
function defaultR(v) {
  const choices = v.I.lotNext !== v.I.lot ? lotChoices(v) : null;
  return { lots: choices ? choices.find(c => c.closest).lots : v.lots, limit: defLimit(v), carry: Object.fromEntries(v.p.orders.map(o => [o.t, true])), shift: 'gap', oneLine: true, all: true };
}
function openRollAll() {
  closeSheets();
  const items = rollAllItems();
  if (!items.some(x => x.can)) return toast('Nothing left to roll');
  const RA = { sel: Object.fromEntries(items.filter(x => x.can).map(x => [x.v.id, true])), stage: 'form', res: {} };
  const L = openSheet('', { label: 'Roll all', cls: 'roll' });
  const paint = () => paintSheet(L, RA.stage === 'done' ? allResult(RA) : allForm(RA));
  L.sheet.addEventListener('click', e => {
    const t = e.target.closest('[data-a]'); if (!t || RA.stage === 'placing') return;
    const [k, id] = t.dataset.a.split(':');
    if (k === 'sel') RA.sel[id] = !RA.sel[id];
    else if (k === 'go') {
      RA.stage = 'placing'; paint();
      setTimeout(() => {
        for (const x of rollAllItems()) if (x.can && RA.sel[x.v.id]) { RA.res[x.v.id] = doRoll(x.v.id, defaultR(view(x.v.id))); delete ST.plans[x.v.id]; }
        RA.stage = 'done'; paint(); renderAll(); buzz([12, 45, 18]);
      }, 1400);
      return;
    } else if (k === 'exit') { L.close(); openExit(id); return; }
    else if (k === 'done') { L.close(); ST.tab = 'positions'; renderAll(); return; }
    paint();
  });
  paint();
}
function allForm(RA) {
  const items = rollAllItems(), pre = ST.time === 'open'; let cost = 0, mNow = 0, mAfter = 0, n = 0, twos = 0;
  const rows = items.map(x => {
    const v = x.v, I = v.I;
    if (!x.can) return `<div class="ra na"><span class="tx"><b>${I.sym} <small class="mut">DEC FUT${exTag(I)}</small></b><small class="b">${x.reason}</small></span><button class="ob ghost" data-a="exit:${v.id}">Exit</button></div>`;
    const R = defaultR(v), c = rollCost(v, R.lots), on = !!RA.sel[v.id];
    if (on) { cost += c.net; mNow += v.margin; mAfter += marginOn(I, v.q.nxt * c.qtyNew, 99); n++; if (x.route === 'two') twos++; }
    const lotTxt = I.lotNext !== I.lot ? ` · ${qf(v.qty)} → ${qf(c.qtyNew)} qty` : '';
    return `<button class="ra" data-a="sel:${v.id}" role="switch" aria-checked="${on}"><span class="tx"><b>${I.sym} <small class="mut">DEC → JAN${exTag(I)}</small></b><small>${ROUTE[x.route]}${x.cr === 'banok' ? ', no new OI' : ''} · gap ₹${nf(c.gap, 2)}${lotTxt}</small></span><span class="rc">${c.net >= 0 ? rs(c.net) : '+' + rs(-c.net)}</span><span class="sw ${on ? 'on' : ''}"></span></button>`;
  }).join('');
  const sub = !n ? 'Pick at least one' : `${cost >= 0 ? 'Cost' : 'Credit'} ${rs(Math.abs(cost))} · ${twos ? `${plural(twos, 'roll')} in two orders, Dec first` : 'each fills whole or not at all'}`;
  return head('Roll all', `${plural(items.length, 'December position')} · one review`) + `<div class="shb">
    ${pre ? guard('info', 'Pre-open', 'Spread and 2L orders wait for 9:15 am. They go together when the market opens.', 'sunrise') : ''}
    <div class="box ral">${rows}</div>
    <div class="box"><div class="kv big"><span>${cost >= 0 ? 'Total cost' : 'Total credit'}</span><b>${cost >= 0 ? rs(cost) : '+' + rs(-cost)}</b></div><div class="kv"><span>Margin now</span><span>${lakh(mNow)}</span></div><div class="kv"><span>After the rolls</span><span>${lakh(mAfter)}</span></div></div>
    <p class="note">Each roll uses its defaults: the closest lot size by value, stops and alerts moved by the gap, one P&amp;L line, and a limit two ticks past the best price. To change one, roll it from its position.</p></div>
    <div class="shf"><button class="cta" data-a="go" ${n ? '' : 'disabled'}>${RA.stage === 'placing' ? `<span style="display:flex;gap:9px;align-items:center"><span class="spin"></span>Placing ${plural(n, 'roll')}…</span>` : `${pre ? 'Queue' : 'Roll'} ${plural(n, 'position')}<small>${sub}</small>`}</button></div>`;
}
function allResult(RA) {
  const rows = Object.entries(RA.res).map(([id, res]) => { const I = INST[id], r = ST.rolled[id];
    const [icon, cls, t] = res.kind === 'filled' ? ['check', '', `${ROUTE[r.route]} · gap ₹${nf(r.gapFill, 2)}${r.qty !== r.from.qty ? ` · ${qf(r.from.qty)} → ${qf(r.qty)} qty` : ''}`]
      : res.kind === 'queued' ? ['sunrise', 'n', 'Queued for 9:15 am'] : res.kind === 'pending' ? ['clock', 'w', 'Waiting for its limit']
      : res.kind === 'aon' ? ['alert', 'w', 'Not rolled · Jan leg rejected, nothing traded'] : ['ban', 'b', 'Half rolled · Dec closed, Jan rejected'];
    return `<div class="rli"><span class="ri ${cls}">${ic(icon, 16, 2.2)}</span><span>${I.sym}${res.kind === 'filled' ? ' rolled to Jan' : ''}<small>${t}</small></span></div>`; }).join('');
  const ok = Object.values(RA.res).filter(r => r.kind === 'filled').length, all = Object.keys(RA.res).length;
  return head('Roll all', '') + `<div class="shb"><div class="res ${ok === all ? '' : 'aon'}"><span class="rico">${ic(ok === all ? 'check' : 'alert', 28, 2.2)}</span><h3>${ok === all ? `${plural(ok, 'position')} rolled` : `${ok} of ${all} rolled`}</h3><p>Stops and alerts moved with each one, and each trade keeps one P&amp;L line.</p></div><div class="rlist">${rows}</div></div>
    <div class="shf"><button class="cta" data-a="done">View positions</button></div>`;
}

/* ---- Idea 5 and 7: the ban guard, when Sahi's policy blocks a roll ---- */
function openBan(id) {
  const v = view(id);
  const L = openSheet(head(`Can't roll ${v.I.sym} now`, 'In the F&amp;O ban') +
    `<div class="shb">${guard('bad', `${v.I.sym} is in the F&amp;O ban`, `Open interest is at ${BAN.ban}% of the market-wide limit. Sahi doesn't open Jan positions during the ban, even lot for lot. You can exit Dec, or hold it to expiry.`)}
      <div class="box"><div class="kv"><span>Your position</span><span>${v.side > 0 ? 'Buy' : 'Sell'} ${qf(v.qty)} · DEC</span></div><div class="kv"><span>Held to expiry</span><span>${v.side > 0 ? `You take ${qf(v.qty)} shares` : `You deliver ${qf(v.qty)} shares`}</span></div><div class="kv"><span>Margin today</span><span>${lakh(v.margin)}</span></div></div>
      <p class="note">Sahi warned about this at ${BAN.near}% of the limit, before expiry week. The ban lifts when open interest falls below 80%.</p></div>
    <div class="shf"><button class="btn2" data-act="exit" data-id="${id}">Exit Dec</button><button class="cta" data-r="banalert">${ST.banAlert ? 'Alert is on' : 'Alert me when it lifts'}</button></div>`, { label: 'Roll blocked by the F&O ban' });
  L.sheet.addEventListener('click', e => { if (!e.target.closest('[data-r="banalert"]')) return; ST.banAlert = true; save(); L.close(); toast('We\'ll tell you when SAIL leaves the ban', true); });
}
/* ---- Idea 5: a stock leaving F&O has no next month ---- */
function openNoNext(id) {
  const v = view(id), I = v.I, cv = v.ltp * v.qty;
  openSheet(head(`Can't roll ${I.sym}`, 'Leaving F&amp;O') +
    `<div class="shb">${guard('bad', `${I.sym} leaves F&amp;O after ${expiryOf(I)}`, `NSE dropped ${I.sym} from F&amp;O in its last review. December is its last contract, so there's no January to roll into. Dec trades as usual until it expires.`, 'xc')}
      <div class="box"><div class="kv"><span>Your position</span><span>${v.side > 0 ? 'Buy' : 'Sell'} ${qf(v.qty)} · DEC</span></div><div class="kv"><span>Held to expiry</span><span>${v.side > 0 ? `You take ${qf(v.qty)} shares, ${lakh(cv)}` : `You deliver ${qf(v.qty)} shares`}</span></div><div class="kv"><span>Margin today</span><span>${lakh(v.margin)}</span></div></div>
      <p class="note">Sahi reads this from the scrip master: no ${I.sym} contract is listed after December.</p></div>
    <div class="shf"><button class="btn2" data-close>Close</button><button class="cta" data-act="exit" data-id="${id}">Exit Dec</button></div>`, { label: `${I.sym} leaves F&O` });
}
