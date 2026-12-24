"""Build prototype/trade-stories/index.html: one self-contained file.

Every chart is the payoff prototype itself: its built index.html (../payoff-mobile/index.html) is embedded with the
Trade Stories adapter (src/payoff-embed.js) and loaded into each chart from a blob URL.

Inputs: src/shell.html, src/app.css, src/app.js, src/playback.css and src/playback.js (the screen a story is told on), the real Kite 1-minute CSVs in ../payoff/data/ (the days the sample
stories use) and the SAHI Sans fonts in ../payoff-mobile/src/fonts/. Run: python3 prototype/trade-stories/build.py
Build ../payoff-mobile first if it changes.
"""
import base64, csv, json, os, sys

D = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(D, 'src')
DATA = os.path.join(D, '..', 'payoff', 'data')
FONTS = os.path.join(D, '..', 'payoff-mobile', 'src', 'fonts')
DAYS = ['2026-10-01', '2026-10-06', '2026-10-07', '2026-10-08', '2026-10-09', '2026-10-12', '2026-10-13']
FILES = {'N': 'nifty50_1min.csv', 'CE': 'nifty_26O1922500CE_1min.csv', 'PE': 'nifty_26O1922500PE_1min.csv'}


def rd(*p):
    return open(os.path.join(*p), encoding='utf-8').read()


def load(fname):
    # {day: [[minute since 9:15, open, high, low, close, volume], ...]} for the session (9:15 to 3:29)
    out = {d: [] for d in DAYS}
    for r in csv.DictReader(open(os.path.join(DATA, fname), encoding='utf-8')):
        d = r['datetime'][:10]
        if d not in out:
            continue
        hh, mm = int(r['datetime'][11:13]), int(r['datetime'][14:16])
        m = (hh - 9) * 60 + mm - 15
        if 0 <= m < 375:
            out[d].append([m, float(r['open']), float(r['high']), float(r['low']), float(r['close']), int(float(r['volume']))])
    return out


series = {k: load(f) for k, f in FILES.items()}
data = {
    'source': 'Zerodha Kite 1-minute candles, NIFTY 50 and the NIFTY 19 Oct 22500 CE and PE (see prototype/payoff/data/HANDOVER.md)',
    'days': {d: {k: series[k][d] for k in FILES} for d in DAYS},
}
faces = []
for w, f in [(400, 'sahisans-Regular'), (500, 'sahisans-Medium'), (600, 'sahisans-SemiBold'), (700, 'sahisans-Bold')]:
    b = base64.b64encode(open(os.path.join(FONTS, f + '.woff2'), 'rb').read()).decode()
    faces.append("@font-face{font-family:SahiSans;font-style:normal;font-weight:%d;font-display:block;src:url(data:font/woff2;base64,%s) format('woff2')}" % (w, b))

# The payoff prototype itself, with the Trade Stories adapter injected just before its init() runs.
PAYOFF = os.path.join(D, '..', 'payoff-mobile', 'index.html')
po = rd(PAYOFF)
assert po.count('\ninit();\n') == 1, 'payoff build changed: init() call not found once'
po = po.replace('\ninit();\n', '\n' + rd(SRC, 'payoff-embed.js') + '\nSTORY.pre();\ninit().then(STORY.post);\n')
EMBED_CSS = ('<style>html.story,html.story body{background:#000!important;overflow:hidden}'
             'html.story .dev,html.story #dev,html.story .devtab,html.story .tb,html.story .dock,html.story .cornerglyph,'
             'html.story .coach,html.story .pobtn,html.story-solo .lnk,html.story #zones,html.story .study,html.story #opanel{display:none!important}'
             'html.story-scroll .app{touch-action:pan-y!important}'
             'html.story-solo #card-opt,html.story-solo #divider{visibility:hidden!important}</style>')
assert po.count('</head>') == 1
po = po.replace('</head>', EMBED_CSS + '</head>')

out = rd(SRC, 'shell.html')
out = out.replace('/*FONTS*/', '\n'.join(faces))
out = out.replace('/*CSS*/', rd(SRC, 'app.css') + '\n' + rd(SRC, 'playback.css'))
out = out.replace('/*DATA*/', 'const MKT = ' + json.dumps(data, separators=(',', ':')) + ';\nconst PAYOFF_HTML = ' + json.dumps(po).replace('</', '<\\/') + ';')
out = out.replace('/*JS*/', rd(SRC, 'app.js') + rd(SRC, 'playback.js'))
dst = sys.argv[1] if len(sys.argv) > 1 else os.path.join(D, 'index.html')
open(dst, 'w', encoding='utf-8').write(out)
print('wrote', dst, len(out) // 1024, 'KB')
