"""Build prototype/payoff-mobile/index.html: one self-contained file.

Sources: src/ (the Option Scalper rebuild from the Quick Action Wheel placement
study, with Payoff in slot 7) and ../payoff/src/ (the desktop Payoff engine and
the real Kite data it runs on). Run: python3 prototype/payoff-mobile/build.py
"""
import base64, os, re, sys

D = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(D, 'src')
ENGINE = os.path.join(D, '..', 'payoff', 'src')
rd = lambda *p: open(os.path.join(*p), encoding='utf-8').read()

shell = rd(SRC, '00_shell.html')
css = rd(SRC, '10_css.css') + '\n' + rd(SRC, '15_payoff.css')
engine = '\n'.join(rd(ENGINE, f) for f in ['data.js', 'engine.js', 'payoff.js'])
# the engine files end with a CommonJS export for Node tests; harmless in the browser
js = '\n'.join(rd(SRC, f) for f in ['20_core.js', '30_chart.js', '40_ui.js', '50a_content.js', '50b_geo.js', '50c_render.js', '55_quick.js', '70_payoff.js', '75_panel.js', '76_ux.js', '77_disc.js', '78_offline.js', '60_app.js'])
# SAHI Sans everywhere: UI, chart overlays and axes. Family name cannot collide with a system copy.
css = css.replace('Inter, system-ui', 'SahiSansQW, system-ui')
js = js.replace('Roboto, "Roboto Fallback", Arial', 'SahiSansQW, Arial').replace('Roboto, Arial', 'SahiSansQW, Arial').replace('Inter, sans-serif', 'SahiSansQW, sans-serif')
faces = []
for w, f in [(400, 'sahisans-Regular'), (500, 'sahisans-Medium'), (600, 'sahisans-SemiBold'), (700, 'sahisans-Bold')]:
    faces.append("@font-face{font-family:SahiSansQW;font-style:normal;font-weight:%d;font-display:block;src:url(data:font/woff2;base64,%s) format('woff2')}" % (w, base64.b64encode(open(os.path.join(SRC, 'fonts', f + '.woff2'), 'rb').read()).decode()))
fonts = '/* SAHI Sans, subset to Latin and the rupee sign. */\n' + '\n'.join(faces)
P = dict(re.findall(r"^\s+(\w+): '(.*?)',$", rd(SRC, '20_core.js'), re.M))


def ic(name, size, sw, vb=24):
    return f'<svg class="ico" width="{size}" height="{size}" viewBox="0 0 {vb} {vb}" stroke-width="{sw}" aria-hidden="true">{P[name]}</svg>'


out = shell.replace('/*CSS*/', css).replace('/*JS*/', engine + '\n' + js).replace('/*FONTS*/', fonts)
out = out.replace('/*ICON_X*/', ic('x', 24, 1.6)).replace('/*ICON_ROT*/', ic('rot', 35, 1.65, 32).replace('<svg ', '<svg style="transform:translate(-1px,-.3px)" ')).replace('/*ICON_AI*/', ic('ai', 24.6, 2.1, 32)).replace('/*ICON_MORE*/', ic('dots3', 21, 2)).replace('/*ICON_DOCK*/', ic('wheel', 22, 1.6))
dst = sys.argv[1] if len(sys.argv) > 1 else os.path.join(D, 'index.html')
open(dst, 'w', encoding='utf-8').write(out)
print('wrote', dst, len(out) // 1024, 'KB')

# The offline chart concept: the same app, opened on the offline demo (78_offline.js).
off = out.replace('<title>Sahi Payoff Mobile</title>', '<title>Sahi Offline Chart</title>').replace('content="Sahi Payoff"', 'content="Sahi Offline"')
off = off.replace('<script>\n', '<script>\nwindow.OFFLINE_PAGE = true;\n', 1)
odst = sys.argv[2] if len(sys.argv) > 2 else os.path.join(D, '..', 'offline-chart', 'index.html')
os.makedirs(os.path.dirname(odst), exist_ok=True)
open(odst, 'w', encoding='utf-8').write(off)
print('wrote', odst, len(off) // 1024, 'KB')
