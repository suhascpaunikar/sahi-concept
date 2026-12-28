
/* ---------- 19. the timeline on Playback ----------
   A card under the two charts, with one line for each market minute sliding under a fixed centre line. A minute the trader has been
   through is green in profit and red in loss (after charges), and taller the further the trade was from zero. The minutes ahead are
   short grey lines and the stops ahead are plain rings, so nothing still to come gives itself away.
   This file only draws. Where the time is, and what a finger does, are in playback.js */
function timeline(box, T, series) {
  const H = 80, PIN = 13, R = 7.5, MID = 36.5, LOW = 11, HIGH = 27, TICK = 9, AXIS = 64.5, UP_PAD = 5, SIDE = 26;
  const cv = $('canvas', box), g = cv.getContext('2d'), span = Math.max(1, T.exit - T.entry), css = getComputedStyle(document.documentElement), UP = css.getPropertyValue('--up').trim(), DN = css.getPropertyValue('--dn').trim();
  // the tallest line is the furthest the trade has been from zero so far, and at least 5% of the first buy, so a few rupees don't fill the box
  const least = T.fills[0].p * T.fills[0].lots * LOT * .05, tall = series.map(() => 0), pins = T.fills.map(() => 0), ahead = [0], times = {};
  let W = 0, d = 1, ppm = 5, lw = 2.5, cx = 0, s = null, raf = 0, was = 0, first = true;

  // the whole trade stays in view up to about 45 minutes; a longer one scrolls. Whole device pixels, so every line is as sharp as the next
  function size() {
    W = box.clientWidth; if (!W) return; d = Math.max(1, devicePixelRatio * (box.getBoundingClientRect().width / W || 1));
    cv.width = Math.round(W * d); cv.height = Math.round((H + UP_PAD) * d); cv.style.height = H + UP_PAD + 'px';
    ppm = Math.floor(clamp((W / 2 - SIDE) / span, 4, 9) * d) / d; const n = Math.max(2, Math.round(Math.min(3, ppm * .52) * d)); lw = n / d; cx = (Math.round(W / 2 * d) + (n % 2 ? .5 : 0)) / d;
  }
  const line = (x, h, col, a) => { g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.roundRect(x - lw / 2, MID - h / 2, lw, h, lw / 2); g.fill(); };
  function draw(now) {
    raf = 0; if (!s || !W) return; const dt = Math.min(40, now - was || 16); was = now;
    const seen = Math.max(s.reach, s.at) - T.entry + .01, X = (i) => cx + (T.entry + i - s.at) * ppm, ease = first || RM ? 1 : 1 - Math.exp(-dt / 70); let moving = false, top = least;
    for (let i = 0; i <= span && i <= seen; i++) top = Math.max(top, Math.abs(series[i].total));
    const to = (arr, i, v) => { if (arr[i] == null) arr[i] = v; const n = arr[i] + (v - arr[i]) * ease; arr[i] = Math.abs(v - n) < .05 ? v : n; if (arr[i] !== v) moving = true; return arr[i]; };
    const edge = (x) => clamp((Math.min(x, W - x) - 4) / (SIDE - 4), 0, 1);
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H + UP_PAD); g.translate(0, UP_PAD);

    // the lines. The one under the centre line steps aside for it. Only the market's own minutes, 9:15 am to 3:30 pm, get a time
    const a = Math.floor((s.at - T.entry) - cx / ppm), b = Math.ceil((s.at - T.entry) + cx / ppm), open = (i) => T.entry + i >= 0 && T.entry + i <= 375, step = [5, 10, 15, 30, 60].find((k) => k * ppm >= 46) || 60;
    // what lies after the entry fades in once the edge is given
    const show = to(ahead, 0, s.locked ? 0 : 1);
    for (let i = 0; i <= span; i++) to(tall, i, i <= seen ? LOW + (HIGH - LOW) * Math.min(1, Math.abs(series[i].total) / top) : 0);
    for (let i = a; i <= b; i++) {
      if (i > 0 && !show) break; const x = X(i), e = edge(x) * clamp((Math.abs(x - cx) - 1) / 2, 0, 1) * (i > 0 ? show : 1), inside = i >= 0 && i <= span, h = inside ? tall[i] : 0, k = clamp(h / LOW, 0, 1);
      if (k < 1) line(x, TICK, !open(i) ? '#2b2b2b' : (T.entry + i + 15) % step ? inside ? '#5a5a5a' : '#3b3b3b' : inside ? '#9a9a9a' : '#6b6b6b', e * (1 - k));
      if (k > 0) line(x, Math.max(TICK, h), series[i].total >= 0 ? UP : DN, e * k * (T.entry + i <= s.at + .01 ? 1 : .4));
    }
    // times. One that would touch the label on the centre line steps out of its way
    g.font = '400 11px SahiSans, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#8f8f8f';
    for (let i = a; i <= b; i++) {
      if ((T.entry + i + 15) % step || !open(i)) continue; const x = X(i); g.globalAlpha = (i > 0 ? show : 1) * clamp((Math.min(x, W - x) - 18) / 10, 0, 1) * to(times, i, Math.abs(x - cx) > s.clear ? 1 : 0); if (g.globalAlpha) g.fillText(tmShort(T.entry + i), x, AXIS);
    }
    // the centre line, with a dot where it leaves the box. At a fill its pin takes the dot's place as the head of the line.
    // Then the pins: the one nearest the centre last, so it's never covered
    const by = T.fills.map((f, i) => ({ f, i, x: X(f.t - T.entry) })).sort((p, r) => Math.abs(r.x - cx) - Math.abs(p.x - cx)), next = by[by.length - 1], head = 1 - pins[next.i] * clamp((9 - Math.abs(next.x - cx)) / 3, 0, 1);
    g.fillStyle = '#fff'; g.globalAlpha = 1; g.fillRect(cx - 1, head < 1 ? PIN : 0, 2, 54); g.globalAlpha = head; if (head < 1) g.fillRect(cx - 1, 0, 2, PIN); g.beginPath(); g.arc(cx, 0, 3, 0, 7); g.fill();
    by.forEach(({ f, i, x }) => {
      const on = to(pins, i, s.done || i <= s.max || f.t <= s.at + .01 ? 1 : 0), e = edge(x) * (i ? show : 1); if (!e) return; const buy = f.side === 'B';
      if (on < 1) { g.globalAlpha = e * (1 - on); g.strokeStyle = '#7d7d7d'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, PIN, 3.6, 0, 7); g.stroke(); }
      if (!on) return; const near = clamp(1 - Math.abs(x - cx) / 16, 0, 1), r = R * (.5 + .5 * on) + 2 * near * near;
      g.globalAlpha = e * on * .55; g.fillStyle = '#fff'; g.fillRect(x - .5, PIN + r, 1, Math.max(0, MID - tall[f.t - T.entry] / 2 - PIN - r));
      g.globalAlpha = e * on; g.beginPath(); g.arc(x, PIN, r, 0, 7); g.fillStyle = buy ? '#fff' : '#171717'; g.fill(); if (!buy) { g.strokeStyle = '#fff'; g.lineWidth = 1.3; g.beginPath(); g.arc(x, PIN, r - .65, 0, 7); g.stroke(); }
      g.fillStyle = buy ? '#000' : '#fff'; g.font = `700 ${(r * 1.2).toFixed(2)}px SahiSans, sans-serif`; g.fillText(buy ? 'B' : 'S', x, PIN + .5);
    });
    g.globalAlpha = 1; first = false; if (moving) raf = requestAnimationFrame(draw);
  }
  return {
    size, get ppm() { return ppm; }, get centre() { return cx; },
    // at: the minute under the centre line; reach: how far the trader has been; max: the last fill they reached; clear: room the time label needs on each side
    paint(state) { s = state; cancelAnimationFrame(raf); draw(performance.now()); },
    stop() { cancelAnimationFrame(raf); s = null; },
  };
}
