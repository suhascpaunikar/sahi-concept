"""Build prototype/replay/index.html: one self-contained file.

The charts are the payoff prototype itself: its built index.html (../payoff-mobile/index.html) is embedded
with the Replay adapter (src/payoff-embed.js) and loaded into each trade card from a blob URL.

Inputs: src/shell.html, src/app.css, src/app.js, the real Kite 1-minute CSVs in
../payoff/data/ (Tue 13 Oct 2026 only) and the SAHI Sans fonts in
../payoff-mobile/src/fonts/. Run: python3 prototype/replay/build.py
"""
import base64, csv, json, os, sys

D = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(D, 'src')
DATA = os.path.join(D, '..', 'payoff', 'data')
FONTS = os.path.join(D, '..', 'payoff-mobile', 'src', 'fonts')
DAY = '2026-10-13'
PREV_DAY = '2026-10-12'


def rd(*p):
    return open(os.path.join(*p), encoding='utf-8').read()


def prev_close(fname):
    last = None
    for r in csv.DictReader(open(os.path.join(DATA, fname), encoding='utf-8')):
        if r['datetime'][:10] < DAY:
            last = float(r['close'])
    return last


def series(fname):
    # the replayed day, plus the trading day before it at negative minutes, so the chart can be scrolled back
    out = []
    for r in csv.DictReader(open(os.path.join(DATA, fname), encoding='utf-8')):
        d = r['datetime'][:10]
        if d not in (PREV_DAY, DAY):
            continue
        hh, mm = int(r['datetime'][11:13]), int(r['datetime'][14:16])
        raw = (hh - 9) * 60 + mm - 15  # minutes since 9:15 that day; rows after 15:29 are post-close
        m = raw - (375 if d == PREV_DAY else 0)  # minutes since 9:15 on DAY
        if 0 <= raw < 375:
            out.append([m, float(r['open']), float(r['high']), float(r['low']), float(r['close']), int(float(r['volume']))])
    return out


data = {
    'day': DAY,
    'source': 'Zerodha Kite 1-minute candles, Tue 13 Oct 2026 (see prototype/payoff/data/HANDOVER.md)',
    'NIFTY': series('nifty50_1min.csv'),
    'CE': series('nifty_26O1922500CE_1min.csv'),
    'PE': series('nifty_26O1922500PE_1min.csv'),
    'prev': {'NIFTY': prev_close('nifty50_1min.csv'), 'CE': prev_close('nifty_26O1922500CE_1min.csv'), 'PE': prev_close('nifty_26O1922500PE_1min.csv')},
}
faces = []
for w, f in [(400, 'sahisans-Regular'), (500, 'sahisans-Medium'), (600, 'sahisans-SemiBold'), (700, 'sahisans-Bold')]:
    b = base64.b64encode(open(os.path.join(FONTS, f + '.woff2'), 'rb').read()).decode()
    faces.append("@font-face{font-family:SahiSans;font-style:normal;font-weight:%d;font-display:block;src:url(data:font/woff2;base64,%s) format('woff2')}" % (w, b))

# The payoff prototype itself, with the Replay adapter injected just before its init() runs (see src/payoff-embed.js).
PAYOFF = os.path.join(D, '..', 'payoff-mobile', 'index.html')
po = rd(PAYOFF)
assert po.count('\ninit();\n') == 1, 'payoff build changed: init() call not found once'
po = po.replace('\ninit();\n', '\n' + rd(SRC, 'payoff-embed.js') + '\nREPLAY.pre();\ninit().then(REPLAY.post);\n')
EMBED_CSS = ('<style>html.replay,html.replay body{background:#000!important;overflow:hidden}'
             'html.replay .dev,html.replay #dev,html.replay .devtab,html.replay .tb,html.replay .dock,html.replay .cornerglyph,'
             'html.replay .coach,html.replay .pobtn,html.replay .lnk,html.replay #zones,html.replay .study{display:none!important}'
             'html.replay-card .app{touch-action:pan-y!important}</style>')
assert po.count('</head>') == 1
po = po.replace('</head>', EMBED_CSS + '</head>')

out = rd(SRC, 'shell.html')
out = out.replace('/*FONTS*/', '\n'.join(faces))
out = out.replace('/*CSS*/', rd(SRC, 'app.css'))
out = out.replace('/*DATA*/', 'const MKT = ' + json.dumps(data, separators=(',', ':')) + ';\nconst PAYOFF_HTML = ' + json.dumps(po).replace('</', '<\\/') + ';')
out = out.replace('/*JS*/', rd(SRC, 'app.js'))
dst = sys.argv[1] if len(sys.argv) > 1 else os.path.join(D, 'index.html')
open(dst, 'w', encoding='utf-8').write(out)
print('wrote', dst, len(out) // 1024, 'KB')
