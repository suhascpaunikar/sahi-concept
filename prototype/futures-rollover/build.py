"""Build prototype/futures-rollover/index.html: one self-contained file.

A phone prototype of the eight ideas in the full futures rollover research
(roll on the position, expiry-week heads-up, when to roll, continuous chart,
guards before the roll, roll in the Trade API, roll during a ban, planned
roll), on the December 2026 roll into January, with a demo panel and an API
console on desktop.
Fonts come from ../payoff-mobile/src/fonts. Run: python3 prototype/futures-rollover/build.py
"""
import base64, os, sys

D = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(D, 'src')
FONTS = os.path.join(D, '..', 'payoff-mobile', 'src', 'fonts')
rd = lambda *p: open(os.path.join(*p), encoding='utf-8').read()

shell = rd(SRC, '00_shell.html')
css = rd(SRC, '10_style.css')
js = '\n'.join(rd(SRC, f) for f in ['20_data.js', '30_ui.js', '35_roll.js', '40_chart.js', '50_demo.js'])
# SAHI Sans, under a family name that cannot collide with a system copy
css = css.replace('SahiSans,', 'SahiSansQW,')
js = js.replace('SahiSans,', 'SahiSansQW,')
assert '</script' not in js
faces = []
for w, f in [(400, 'sahisans-Regular'), (500, 'sahisans-Medium'), (600, 'sahisans-SemiBold'), (700, 'sahisans-Bold')]:
    data = base64.b64encode(open(os.path.join(FONTS, f + '.woff2'), 'rb').read()).decode()
    faces.append("@font-face{font-family:SahiSansQW;font-style:normal;font-weight:%d;font-display:block;src:url(data:font/woff2;base64,%s) format('woff2')}" % (w, data))
fonts = '/* SAHI Sans, subset to Latin and the rupee sign. */\n' + '\n'.join(faces)

out = shell.replace('/*CSS*/', css).replace('/*JS*/', js).replace('/*FONTS*/', fonts)
dst = sys.argv[1] if len(sys.argv) > 1 else os.path.join(D, 'index.html')
open(dst, 'w', encoding='utf-8').write(out)
print('wrote', dst, len(out) // 1024, 'KB')
