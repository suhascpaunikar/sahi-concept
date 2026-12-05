/* =========================================================================
   Offline chart concept: when the internet drops, keep the chart and say so
   in a strip, instead of replacing the screen with a "No internet" picture.
   - A strip under the top bar stays up for as long as the phone is offline.
   - Candles dim (or turn grey, to compare), the last candle is drawn hollow
     because it never finished, and a dashed line marks where the feed stopped.
   - Prices freeze and say when they are from. Buy and Sell are paused.
   - Pan, zoom, crosshair, drawings, indicators and saved timeframes still work.
   - On reconnect the missed candles fill in, colour comes back, and a toast
     says how many candles were added.
   Shown only on prototype/offline-chart/ (OFFLINE_PAGE); the Payoff page is
   unchanged because NET.off stays false there.
   ========================================================================= */
const OFFLINE_PAGE = typeof window !== 'undefined' && !!window.OFFLINE_PAGE;
const NET = {
  off: false,          // the phone has no internet
  style: 'dim',        // 'dim': dimmed colours (recommended) · 'grey': greyscale (the first idea)
  view: 'strip',       // 'strip': the concept · 'today': today's full-screen "No internet" picture
  triggers: true,      // the trader had trigger entries waiting when the connection dropped
  gap: 15,             // minutes the market moves on while the phone is offline
  retryWorks: true,    // demo: Retry brings the connection back
  since: null,         // { mod, sec } when the feed stopped
  fade: 1,             // 0..1 colour coming back after reconnect
  cancelled: 0,        // trigger entries cancelled by the drop, shown after reconnect
  info: false,         // after reconnect: strip shows the cancelled-trigger note
  checking: false,
  stripH() { return OFFLINE_PAGE && this.view === 'strip' && (this.off || this.info) ? 46 : 0; },
};
const hhmmss = a => `${String(Math.floor(a.mod / 60)).padStart(2, '0')}:${String(a.mod % 60).padStart(2, '0')}:${String(a.sec).padStart(2, '0')}`;
const hhmm = a => { const h = Math.floor(a.mod / 60), m = a.mod % 60; return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };

/* ---- chart colours while offline ---- */
const OFF_UP = '#8f8f8f', OFF_DN = '#555555';
function netCandle(up) {
  if (!NET.off) return { col: up ? UP : DN, a: NET.fade < 1 ? .45 + .55 * NET.fade : 1 };
  return NET.style === 'grey' ? { col: up ? OFF_UP : OFF_DN, a: 1 } : { col: up ? UP : DN, a: .45 };
}
const netTagCol = c => NET.off ? '#4a4a4a' : c;
// the dashed line where the feed stopped, with its time, and the last candle redrawn hollow
function netMarks(id, ctx, g) {
  if (!NET.off || !NET.since) return;
  const { bars, xOf, p2y, s, pT, pB, paneR } = g, n = bars.length; if (!n) return;
  const b = bars[n - 1], x = Math.round(xOf(n - 1) + s * .5 + 2) + .5;
  if (!b.e && CH[id].type !== 'line' && CH[id].type !== 'area' && CH[id].type !== 'step') {
    const up = b.c >= b.o, { col } = netCandle(up), bw = Math.max(3, Math.round(s * .67)), xc = xOf(n - 1);
    const yO = p2y(b.o), yC = p2y(b.c), top = Math.min(yO, yC), hgt = Math.max(1, Math.abs(yO - yC));
    ctx.save(); ctx.fillStyle = '#171717'; ctx.fillRect(xc - bw / 2 - 1, top - 1, bw + 2, hgt + 2);
    ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.setLineDash([2, 1.6]); ctx.strokeRect(xc - bw / 2 + .5, top + .5, bw - 1, Math.max(1, hgt - 1));
    ctx.setLineDash([]); ctx.restore();
  }
  if (x > paneR - 2) return;
  ctx.save();
  ctx.strokeStyle = 'rgba(245,196,81,.75)'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
  ctx.beginPath(); ctx.moveTo(x, pT + 20); ctx.lineTo(x, pB); ctx.stroke(); ctx.setLineDash([]);
  ctx.font = '500 10.5px Inter, sans-serif'; ctx.textBaseline = 'middle';
  const lbl = 'Offline ' + hhmm(NET.since), w = ctx.measureText(lbl).width + 12, lx = Math.min(Math.max(x - w / 2, 4), paneR - w - 4);
  ctx.fillStyle = '#3a2f12'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(lx, pT + 4, w, 17, 8.5) : ctx.rect(lx, pT + 4, w, 17); ctx.fill();
  ctx.fillStyle = '#f5c451'; ctx.textAlign = 'left'; ctx.fillText(lbl, lx + 6, pT + 12.8);
  ctx.restore();
}

/* ---- strip ---- */
const WIFI_OFF = '<path d="M12 20h.01"/><path d="M8.5 16.43a5 5 0 0 1 7 0"/><path d="M5 12.86a10 10 0 0 1 5.17-2.69"/><path d="M19 12.86a10 10 0 0 0-2.01-1.53"/><path d="M2 8.82a15 15 0 0 1 4.17-2.65"/><path d="M10.66 5c4.01-.36 8.14.9 11.34 3.76"/><path d="m2 2 20 20"/>';
const netIc = (paths, size, sw = 2) => `<svg class="ico" width="${size}" height="${size}" viewBox="0 0 24 24" stroke-width="${sw}" aria-hidden="true">${paths}</svg>`;
function renderStrip() {
  let el = $('#netstrip');
  if (!el) { el = h('<div class="netstrip" id="netstrip" role="status" aria-live="polite"></div>'); app.appendChild(el); el.addEventListener('click', stripClick); }
  const H = NET.stripH();
  el.hidden = !H; if (!H) return;
  el.style.top = (L.sat + 8 + 32 + 6) + 'px'; el.style.height = (H - 6) + 'px';
  el.classList.toggle('info', !NET.off && NET.info);
  if (NET.off) {
    const sub = NET.checking ? 'Checking your connection…' : NET.triggers ? 'Orders are paused. 2 trigger entries were cancelled.' : 'Orders are paused until you reconnect.';
    el.innerHTML = `<span class="ni">${netIc(WIFI_OFF, 17, 2)}</span><span class="nt"><b>No internet · chart as of ${hhmmss(NET.since)}</b><small>${sub}</small></span><button class="nb" data-n="retry"${NET.checking ? ' disabled' : ''}>${NET.checking ? '<i class="spin"></i>' : 'Retry'}</button>`;
  } else {
    el.innerHTML = `<span class="ni">${ic('check', 15, 2.6)}</span><span class="nt"><b>Back online</b><small>${NET.cancelled} trigger entries were cancelled while you were offline.</small></span><button class="nb" data-n="ok">OK</button>`;
  }
}
function stripClick(e) {
  const b = e.target.closest('[data-n]'); if (!b) return;
  if (b.dataset.n === 'retry') retry();
  if (b.dataset.n === 'ok') { NET.info = false; NET.cancelled = 0; relayout(); renderStrip(); }
}
function retry() {
  if (NET.checking) return;
  NET.checking = true; renderStrip(); renderToday(); track('offline_retry', {});
  setTimeout(() => {
    NET.checking = false;
    if (NET.retryWorks) setNet(false, { source: 'retry' });
    else { renderStrip(); renderToday(); toast('Still no internet. Check Wi-Fi or mobile data.'); const s = $('#netstrip'); if (s) { s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake'); } }
  }, 1200);
}

/* ---- today's screen, for comparison ---- */
function renderToday() {
  let el = $('#nettoday');
  if (!el) { el = h('<div class="nettoday" id="nettoday" role="alert"></div>'); app.appendChild(el); el.addEventListener('click', e => { if (e.target.closest('[data-n="retry"]')) retry(); }); }
  el.hidden = !(OFFLINE_PAGE && NET.off && NET.view === 'today'); if (el.hidden) return;
  el.style.top = (L.sat + 8 + 32 + 12) + 'px';
  el.innerHTML = `<div class="nart">${netIc(WIFI_OFF, 64, 1.4)}</div><b>No internet connection</b><span>Please check your connection and try again.</span><button data-n="retry"${NET.checking ? ' disabled' : ''}>${NET.checking ? 'Checking…' : 'Try again'}</button>`;
}

/* ---- headers, pills, orders ---- */
function netHeaders() {
  app.classList.toggle('net-off', NET.off);
  if (!NET.off || !NET.since) return;
  for (const id of CHART_IDS) { const chg = $('.chg', CH[id].el); if (chg) { chg.textContent = 'at ' + hhmmss(NET.since); chg.className = 'chg asof'; } }
}
function netCachedTf(ids, tf) { return ids.every(k => DATA[k][tf] || CH[k].tf === tf); }
function netBlockTf(tf) { Haptic.fire('error'); toast(`${tfName(tf)} isn't saved on this phone. Connect to load it.`); track('offline_tf_blocked', { tf }); }
function netBlockOrder() { Haptic.fire('error'); toast("You're offline. Nothing was sent."); track('offline_order_blocked', {}); }

/* ---- going offline and back ---- */
function setNet(off, { source = 'demo' } = {}) {
  if (off === NET.off) return;
  if (off) {
    NET.off = true; NET.since = { mod: MK.mod, sec: MK.sec }; NET.info = false; NET.fade = 1;
    NET.cancelled = NET.triggers ? 2 : 0;
    if (typeof PM !== 'undefined') { PM.asOf = null; setPricing('offline'); }
    if (cancelGesture) cancelGesture('offline');
    track('offline', { on: true, source });
  } else {
    NET.off = false;
    const before = getBars('idx', CH.idx.tf).length, tf = CH.idx.tf;
    const target = Math.min(E.CLOSE - 1, NET.since.mod + NET.gap);
    if (typeof PM !== 'undefined') setPricing('live');
    setClock(target);
    const added = Math.max(0, getBars('idx', tf).length - before);
    NET.info = NET.cancelled > 0;
    // colour comes back over half a second
    const t0 = now(); NET.fade = 0;
    const step = () => { NET.fade = Math.min(1, (now() - t0) / 500); redraw(); if (NET.fade < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
    toast(`Back online · ${added ? `${added} new candle${added > 1 ? 's' : ''} on ${CH.idx.short}` : 'chart up to date'}`, true);
    track('offline', { on: false, source, added });
  }
  relayout(); renderStrip(); renderToday(); updateHeaders(); clockPill(); updatePnlPill(); renderOrderPanel(); syncNetDev(); redraw();
  if (off) say('No internet. The chart is as of ' + hhmmss(NET.since) + '. Orders are paused.');
}

/* ---- demo controls: desktop panel box and phone menu rows ---- */
function netDevHTML() {
  return `<div class="seg pseg" data-nd="net"><button data-v="on">Online</button><button data-v="off">Offline</button></div>
    <div class="pdh">What the trader sees offline</div>
    <div class="seg pseg" data-nd="view"><button data-v="strip">Concept: chart + strip</button><button data-v="today">Today: full screen</button></div>
    <div class="pdh">Candles while offline</div>
    <div class="seg pseg" data-nd="style"><button data-v="dim">Dimmed colours</button><button data-v="grey">Greyscale</button></div>
    <div class="pdh">Market moves on while offline</div>
    <div class="seg pseg" data-nd="gap"><button data-v="5">5 min</button><button data-v="15">15 min</button><button data-v="45">45 min</button></div>
    <label class="dt pdt">Had 2 trigger entries waiting (Sahi cancels them when the connection drops)<input type="checkbox" data-nt="triggers"></label>
    <label class="dt pdt">Retry brings the connection back<input type="checkbox" data-nt="retryWorks"></label>
    <div class="pdrow"><button class="dbtn" data-na="order">Order panel</button></div>
    <div class="pnote">Offline you can still pan, zoom, use the crosshair, draw, add indicators and switch to timeframes you have already opened.</div>`;
}
function syncNetDev() {
  $$('[data-nd="net"] button').forEach(b => b.classList.toggle('on', b.dataset.v === (NET.off ? 'off' : 'on')));
  $$('[data-nd="view"] button').forEach(b => b.classList.toggle('on', b.dataset.v === NET.view));
  $$('[data-nd="style"] button').forEach(b => { b.classList.toggle('on', b.dataset.v === NET.style); b.disabled = NET.view === 'today'; });
  $$('[data-nd="gap"] button').forEach(b => b.classList.toggle('on', +b.dataset.v === NET.gap));
  $$('[data-nt]').forEach(c => c.checked = !!NET[c.dataset.nt]);
}
function bindNetDev(root, closeMenu) {
  root.addEventListener('click', e => {
    const sb = e.target.closest('[data-nd] button');
    if (sb && !sb.disabled) {
      const k = sb.closest('[data-nd]').dataset.nd, v = sb.dataset.v;
      if (k === 'net') { if (closeMenu && v === 'off') closeMenu(); setTimeout(() => setNet(v === 'off'), closeMenu && v === 'off' ? 280 : 0); }
      if (k === 'view') { NET.view = v; relayout(); renderStrip(); renderToday(); track('offline_view', { view: v }); }
      if (k === 'style') { NET.style = v; redraw(); track('offline_style', { style: v }); }
      if (k === 'gap') NET.gap = +v;
      syncNetDev(); return;
    }
    const a = e.target.closest('[data-na]');
    if (a && a.dataset.na === 'order') { if (closeMenu) closeMenu(); setTimeout(() => { if (S.order) closeOrderPanel(); else openOrderPanel(); }, closeMenu ? 280 : 0); }
  });
  root.addEventListener('change', e => { const k = e.target.dataset.nt; if (!k) return; NET[k] = e.target.checked; if (NET.off) renderStrip(); syncNetDev(); });
  syncNetDev();
}
