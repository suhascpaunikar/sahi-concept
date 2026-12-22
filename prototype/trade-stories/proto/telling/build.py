"""THROWAWAY: three ways to tell a trade's story, behind a picker (emil-prototype run). Delete this folder once decided.

Reads the built ../../index.html (never changes it) and adds the harness and the variants after the app's own code.
Run: python3 prototype/trade-stories/build.py && python3 prototype/trade-stories/proto/telling/build.py
"""
import os
D = os.path.dirname(os.path.abspath(__file__))
rd = lambda *p: open(os.path.join(D, *p), encoding='utf-8').read()
s = rd('..', '..', 'index.html')


def swap(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80])
    s = s.replace(a, b)


# its own storage, so trying variants never touches stories saved in the main prototype
swap("const KEY = 'sahi-trade-stories-v1';", "const KEY = 'sahi-proto-telling-v1';")
# steps still waiting when a variant is swapped out never resume into the next one
swap("const wait = (ms) => new Promise((r) => setTimeout(r, RM ? Math.min(ms, 120) : ms));",
     "let GEN = 0;\nconst wait = (ms) => { const g = GEN; return new Promise((r) => setTimeout(() => { if (g === GEN) r(); }, RM ? Math.min(ms, 120) : ms)); };")
swap("const w = { id: cid, type, req, res }; WAIT.push(w); setTimeout(() => { const i = WAIT.indexOf(w); if (i >= 0) { WAIT.splice(i, 1); res(null); } }, ms); }); }",
     "const g = GEN, w = { id: cid, type, req, res }; WAIT.push(w); setTimeout(() => { const i = WAIT.indexOf(w); if (i >= 0) { WAIT.splice(i, 1); if (g === GEN) res(null); } }, ms); }); }")
# the replay pace comes from the control panel (its defaults are today's numbers)
swap("ms = clamp((fl.t - f.clock) * 95, 700, 2800);", "ms = replayMs(fl.t - f.clock);")
swap('<title>Sahi Trade Stories</title>', '<title>Telling a trade story: three versions</title>')
i = s.index('</style>')
s = s[:i] + '\n' + rd('harness.css') + rd('v2-playback.css') + rd('v3-storyboard.css') + s[i:]
i = s.rindex('</body>')
js = '\n'.join(rd(f) for f in ['harness.js', 'v1-chat.js', 'v2-playback.js', 'v3-storyboard.js', 'picker.js'])
s = s[:i] + rd('picker.html') + '\n<script>\n' + js + '\n</script>\n' + s[i:]
open(os.path.join(D, 'index.html'), 'w', encoding='utf-8').write(s)
print('wrote proto/telling/index.html', len(s) // 1024, 'KB')
