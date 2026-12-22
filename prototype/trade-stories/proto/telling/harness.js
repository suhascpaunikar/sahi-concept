/* ===== THROWAWAY HARNESS (emil-prototype, proto/telling) =====
   One shared state for every variant: S.flow says which trade and moment, S.stories holds the words. Flipping variants
   keeps the moment. Playback and Storyboard are both the telling and the finished story. */
const V = { pace: 95, cap: 2800, qdur: 220, qshift: 8, ease: 'cubic-bezier(0.19, 1, 0.22, 1)', step: 230, hold: 18, speed: 1 };
function replayMs(mins) { return clamp(mins * V.pace, 700, Math.max(700, V.cap)) / V.speed; }
let VAR = 0, INSTANT = false;
S.simMic = true; S.clock = 'after13';

// worst case: nine fills, long answers in Hinglish
TR.w1 = settle({ id: 'w1', script: 'NIFTY', day: TODAY, k: 'CE', sec: '58', sl0: 178, moves: [], tfN: 3, hN: [22520, 22480],
  fills: [['11:50', 4, 'B'], ['11:58', 2, 'B'], ['12:06', 2, 'S'], ['12:15', 3, 'B'], ['12:24', 3, 'S'], ['12:36', 6, 'B'], ['12:48', 5, 'S'], ['13:02', 3, 'S'], ['13:15', 2, 'S']] });
TODAY_IDS.splice(3, 0, 'w1');
VOICE.w1 = {
  edge: 'Subah se Nifty 22,480 aur 22,520 ke beech mein hi ghoom raha tha, teen baar neeche se bounce liya aur har baar volume thoda badh raha tha, toh mujhe laga ki is baar range ka upar wala side todega aur kam se kam 22,560 tak jayega, isliye pehle hi position bana li taaki breakout miss na ho',
  notes: { 1: 'Ek aur bounce mila 22,480 se, toh confidence badh gaya aur do lot aur le liye, SL wahi rakha', 2: 'Upar jaake ruk gaya, thoda nikal liya', 3: 'Phir se neeche aaya support pe, wapas add kiya', 4: 'Same jagah pe ruk gaya, wapas nikala', 5: 'Is baar candle 22,520 ke upar close hui toh poora size le liya, socha ab toh jayega hi', 6: 'Agle hi candle mein wapas range ke andar aa gaya, aadha turant nikal diya', 7: 'Lunch ke time volume bilkul khatam ho gaya', 8: 'Kuch nahi ho raha tha, thak gaya, baaki bhi bech diya' },
  takeaway: 'Range ke beech mein baar baar add aur book karne se sirf charges bharta hoon. Break hone do, phir lo.',
};
const TELL = ['edge', 'replay', 'fill', 'takeaway', 'ready'];
const telling = () => !!F().cur && ['edge', 'replay', 'fill', 'takeaway'].includes(F().step);
const lastFill = (T) => T.fills.length - 1;
const FILL_ASK = (T, i) => { const fl = T.fills[i], q = FILL_Q[fl.side === 'B' ? 'add' : fl.after === 0 ? 'exit' : 'book']; return q[(i - 1) % q.length]; };
const words = (id, i) => { const st = story(id) || {}; if (i === 0) return st.edge && !st.edge.skipped ? st.edge.text || (st.edge.strokes && st.edge.strokes.length ? 'Drawn on the chart' : '') : ''; return ((st.notes || {})[i] || {}).text || ''; };
const sampleWords = (id, i) => { const v = VOICE[id] || {}; return i === 0 ? v.edge : i === 'tk' ? v.takeaway || 'Stick to the plan.' : (v.notes && v.notes[i]) || 'Plan ke hisaab se'; };
// the next one in the day that isn't told yet, then back round to any missed earlier
const nextTold = (id) => { const k = TODAY_IDS.indexOf(id) + 1; return [...TODAY_IDS.slice(k), ...TODAY_IDS.slice(0, k)].find((x) => x !== id && !told(x) && !(story(x) && story(x).skipped)); };

function tellStart(id, clear) {
  if (clear) { S.stories[id] = { edge: null, notes: {}, takeaway: '', saved: false, done: false, shared: null }; delete S.drafts[id]; delete S.snaps[id]; }
  ensureStory(id); Object.assign(F(), { cur: id, script: 'NIFTY', step: 'edge', fi: 0, max: 0, clock: TR[id].entry }); save();
}
function setFlow(step, fi, clock) { const f = F(); f.step = step; if (fi != null) { f.fi = fi; f.max = Math.max(f.max || 0, fi); } if (clock != null) f.clock = clock; save(); }
function saveEdge(id, text) {
  const st = ensureStory(id), strokes = S.drafts[id] || (st.edge && st.edge.strokes) || [], t = text.trim();
  st.edge = t || strokes.length ? { text: t, voice: 0, img: '', strokes, tags: tagsOf(t).length ? tagsOf(t) : strokes.length ? ['drawn on the chart'] : [] } : { skipped: true, tags: [] }; save();
}
function saveNote(id, i, text) { ensureStory(id).notes[i] = { text: text.trim(), voice: 0 }; save(); }
async function finishStory(id, fr) {
  const st = ensureStory(id); st.done = true; st.skipped = false; setFlow('ready', lastFill(TR[id]), TR[id].exit); log('story_ready', { trade: id, variant: VAR + 1 });
  const img = fr ? await chartSnap(fr, 'idx-plot', 'image/jpeg', .8) : ''; if (img) { S.snaps[id] = img; save(); }
}

// a payoff chart in a box: card-shaped placeholders until it has drawn, then it fades in
function tellChart(host, T, o, on) {
  host.innerHTML = '<i class="sk"></i><i class="sk"></i>'; const fr = h(chartFrame(T, { mode: 'stage', ...o })); host.appendChild(fr);
  CHART_ON[fr.dataset.cid] = (m) => {
    if (m.type === 'ready') { fr._ready = true; fr.classList.add('ok'); try { fr.contentWindow.addEventListener('keydown', (e) => document.dispatchEvent(new KeyboardEvent('keydown', { key: e.key }))); } catch (e) { /* other origin: keys stay in the chart */ } }
    on(m);
  };
  return fr;
}
const tellHead = (id) => { const T = TR[id], done = told(id); return `<header class="tb"><button class="tb-i" data-x aria-label="Close">${ic('x', 20, 1.9)}</button><button class="tb-t" data-list aria-haspopup="dialog"><b>${esc(done ? titleOf(id) : T.optName)}</b><span>Trade ${TODAY_IDS.indexOf(id) + 1} of ${TODAY_IDS.length} ${ic('chevD', 12, 2.2)}</span></button><button class="tb-i" data-more aria-label="Story actions" ${done ? '' : 'hidden'}>${ic('dots', 21)}</button></header>`; };
function wireHead(el, id) { $('[data-x]', el).onclick = () => back(); $('[data-list]', el).onclick = () => tradeList(); $('[data-more]', el).onclick = () => storyActions(id); }
// an answer field: labelled by its question, grows to four lines, mic inside; Enter sends on a keyboard, Return is a new line on a phone
const fieldHTML = (key, value, ph) => `<div class="fld"><textarea id="f-${key}" rows="1" maxlength="600" placeholder="${ph}">${esc(value || '')}</textarea><button type="button" data-mic aria-label="Answer by voice">${ic('mic', 19)}</button></div>`;
function wireField(box, sample, onInput, onEnter, rest = 117) {
  const ta = $('textarea', box), size = () => { ta.style.height = 'auto'; const need = ta.scrollHeight + 25, on = document.activeElement === ta; ta.style.height = Math.min(on ? 117 : rest, need) + 'px'; if (!on) ta.scrollTop = 0; $('.fld', box).classList.toggle('more', !on && need > rest); };
  ta.addEventListener('focus', size); ta.addEventListener('blur', size);
  ta.addEventListener('input', () => { size(); onInput(ta.value); });
  ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && (e.metaKey || e.ctrlKey || matchMedia('(pointer: fine)').matches)) { e.preventDefault(); onEnter && onEnter(ta); } });
  $('[data-mic]', box).onclick = () => voiceFlow(false, () => { ta.value = (ta.value.trim() ? ta.value.trim() + ' ' : '') + sample(); size(); onInput(ta.value); ta.scrollTop = ta.scrollHeight; });
  size(); ta._size = size; return ta;
}

// ---- routing: whichever variant is on is the way a trade gets told, wherever it starts from ----
const base = { openStories, startTrade, openStory, show };
show = (el, kind = 'push') => base.show(el, INSTANT ? 'none' : kind);
const topIsTell = () => stack.length > 1 && stack[stack.length - 1].el.classList.contains('tell');
function enter(id, kind = 'push') {
  GEN++; if (!(F().cur === id && TELL.includes(F().step))) { if (told(id)) Object.assign(F(), { cur: id, step: 'ready', fi: lastFill(TR[id]), max: lastFill(TR[id]), clock: TR[id].exit }); else tellStart(id); }
  if (topIsTell()) { const t = stack.pop(); t.el._onclose && t.el._onclose(); t.el.remove(); kind = 'none'; }
  const el = VARIANTS[VAR](id); el.classList.add('tell', 'sv-scr'); show(el, kind); el._start && el._start();
}
openStories = (source, opts = {}) => {
  GEN++; if (marketOpen()) return base.openStories(source, opts);
  if (VAR === 0) { if (F().cur && TELL.includes(F().step)) chatSync(); return base.openStories(source, opts); }
  if (opts.tradeId) return enter(opts.tradeId); if (telling()) return enter(F().cur);
  S.msgs = []; F().step = 'none'; return base.openStories(source, opts);
};
startTrade = (id, fromOrders) => VAR === 0 ? base.startTrade(id, fromOrders) : enter(id);
openStory = (id, source) => VAR && source === 'list' ? (F().cur = null, enter(id)) : base.openStory(id, source);
