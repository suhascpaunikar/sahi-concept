/* ===== Picker wiring (PICKER.md behaviour contract) and the motion panel (CONTROLS.md) ===== */
const VARIANTS = [null, variantPlayback, variantStoryboard];
if (!/^#\/s\//.test(location.hash)) (() => {
  const picker = document.querySelector('.proto-picker'), highlight = picker.querySelector('.proto-picker-highlight');
  const items = [...picker.querySelectorAll('.proto-picker-item:not(.proto-picker-replay)')], replay = picker.querySelector('.proto-picker-replay');
  let current = 0;
  function moveHighlight() { const el = items[current]; highlight.style.width = el.offsetWidth + 'px'; highlight.style.transform = `translateX(${el.offsetLeft}px)`; }
  // mounting keeps the trade and the moment; replay starts the same trade again from its edge question
  function mount(i, again) {
    GEN++; VAR = i; const s = $('#sheet'); if (s.classList.contains('on')) s._close(); $('#alertdim').classList.remove('on'); closeMenu(); $('#toast').classList.remove('on');
    let id = TR[F().cur] ? F().cur : TODAY_IDS[0]; if (again || !F().cur || !TELL.includes(F().step) || (F().step === 'ready' && !told(id))) tellStart(id, true);
    const keep = { ...F() }; home(); S.flow = keep; INSTANT = true; if (i === 0) { chatSync(); base.openStories('proto'); } else enter(id, 'none'); INSTANT = false;
  }
  function setActive(i) {
    if (i < 0 || i >= VARIANTS.length) return; current = i;
    items.forEach((el, j) => { el.toggleAttribute('data-active', j === i); if (j === i) el.setAttribute('aria-current', 'true'); else el.removeAttribute('aria-current'); });
    moveHighlight(); const url = new URL(location); url.searchParams.set('v', i + 1); try { history.replaceState(null, '', url); } catch (e) { /* file: in some browsers */ }
    $$('[data-for]').forEach((l) => { l.hidden = !l.dataset.for.split(' ').includes(String(i + 1)); }); mount(i);
  }
  items.forEach((el, i) => el.addEventListener('click', () => setActive(i)));
  replay.addEventListener('click', () => mount(current, true));
  window.addEventListener('resize', moveHighlight);
  document.addEventListener('keydown', (e) => {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const num = parseInt(e.key, 10);
    if (num >= 1 && num <= VARIANTS.length) setActive(num - 1);
    else if (e.key === 'ArrowRight') setActive((current + 1) % VARIANTS.length);
    else if (e.key === 'ArrowLeft') setActive((current - 1 + VARIANTS.length) % VARIANTS.length);
    else if (e.key === 'r' || e.key === 'R') mount(current, true);
  });

  // the panel: values go to CSS variables on the app root and to V, never through a re-render
  const panel = $('#panel'), root = $('#app'); panel.open = matchMedia('(min-width:1100px)').matches;
  const apply = () => { root.style.setProperty('--qdur', V.qdur / V.speed + 'ms'); root.style.setProperty('--qshift', V.qshift + 'px'); root.style.setProperty('--ease', V.ease); root.style.setProperty('--step', V.step + 'px'); };
  $$('[data-k]', panel).forEach((c) => { const out = $('output', c.parentNode), rd = () => { V[c.dataset.k] = c.dataset.k === 'ease' ? c.value : +c.value; if (out) out.textContent = c.value + (c.dataset.u || ''); apply(); const t = stack[stack.length - 1]; t && t.el._tune && t.el._tune(); }; c.addEventListener('input', rd); if (out) out.textContent = c.value + c.dataset.u; });
  $('#pcopy').onclick = async (e) => { const b = e.currentTarget, t = $$('label[data-for]:not([hidden]) [data-k]', panel).map((c) => `${c.parentNode.firstChild.textContent.trim().toLowerCase()}: ${c.value}${c.dataset.u || ''}`).join(' · '); try { await navigator.clipboard.writeText(t); b.textContent = 'Copied'; } catch (er) { b.textContent = t; } setTimeout(() => { b.textContent = 'Copy values'; }, 1500); };
  apply();

  // the phone frame sits under the picker strip on a desktop
  const fitH = () => { if (matchMedia('(max-width:560px)').matches) return; const sc = Math.min(1, (innerHeight - 96) / 933); $('#device').style.transform = sc < 1 ? `scale(${sc})` : ''; $('#devwrap').style.width = 430 * sc + 'px'; $('#devwrap').style.height = 933 * sc + 'px'; };
  addEventListener('resize', fitH); fitH();
  setActive((parseInt(new URLSearchParams(location.search).get('v'), 10) || 1) - 1);
  requestAnimationFrame(() => requestAnimationFrame(() => picker.setAttribute('data-ready', '')));
})();
