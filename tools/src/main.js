// ===================== Wiring & start-up =====================
function bindUI() {
  addEventListener('pointerdown', () => Sound.wake(), { once: true });
  $('#homeBtn').onclick = () => { Sound.click(); showMap(); };
  $('#mapBtn').onclick = () => { Sound.click(); showMap(true); };
  $('#bookBtn').onclick = () => { Sound.click(); showBook(); };
  $('#helpBtn').onclick = () => { Sound.click(); showHelp(); };
  $('#setBtn').onclick = () => { Sound.click(); showSettings(); };
  $('#langBtn').onclick = () => { setLang(LANG === 'en' ? 'vi' : 'en'); Sound.click(); };
  $('#soundBtn').onclick = () => { setSound(!S.sound); Sound.click(); };
  $('#continueBtn').onclick = () => { Sound.click(); const nx = nextLevel() || 1; if (isOpen(nx)) openLevel(nx); else gate(nx); };
  $('#pwBtn').onclick = () => { Sound.click(); passwordDialog(); };
  $('#wjump').addEventListener('click', e => {
    const b = e.target.closest('[data-w]');
    if (!b) return;
    Sound.click();
    const sec = $(`#world-${b.dataset.w}`);
    if (sec) sec.scrollIntoView({ block: 'start', behavior: FX.reduce ? 'auto' : 'smooth' });
  });
  $('#worlds').addEventListener('click', e => {
    const st = e.target.closest('.stone');
    if (!st) return;
    Sound.click();
    const id = +st.dataset.id;
    if (isOpen(id)) openLevel(id); else gate(id);
  });
  // Everything clickable on the left of the level page: tabs, level arrows, hints, examples, submissions, solutions.
  $('#lpane').addEventListener('click', e => {
    const tab = e.target.closest('[data-tab]');
    if (tab) { if (tab.dataset.tab !== pane) { Sound.click(); showPane(tab.dataset.tab); } return; }
    const a = e.target.closest('[data-act]');
    if (!a || a.disabled) return;
    const act = a.dataset.act, i = +a.dataset.i;
    if (act === 'map') { Sound.click(); showMap(true); }
    else if (act === 'hint') showHint();
    else if (act === 'prev') stepLevel(-1);
    else if (act === 'next') stepLevel(1);
    else if (act === 'watch') { Sound.click(); const k = +a.dataset.k, L = cur; waitFor(need('player'), () => { if (cur === L) openPlayer(L, k); }); }
    else if (act === 'retry') { Sound.click(); askRetry(); }
    else if (act === 'sub') { Sound.click(); toggleSub(a); }
    else if (act === 'loadsub') loadSub(i);
    else if (act === 'peek') peek();
    else if (act === 'trysol') trySol(i);
  });
  $('#ltabs').addEventListener('keydown', e => tabKeys(e, 'data-tab', showPane));
  $('#dtabs').addEventListener('keydown', e => tabKeys(e, 'data-dock', showDock));
  $('#dtabs').addEventListener('click', e => { const b = e.target.closest('[data-dock]'); if (b && b.dataset.dock !== dock) { Sound.click(); showDock(b.dataset.dock); } });
  initSplit('x');
  initSplit('y');
  // The level page fills the window below the header: keep --top-h equal to the header's height.
  const top = $('.top'), topH = () => document.documentElement.style.setProperty('--top-h', top.offsetHeight + 'px');
  topH();
  if (window.ResizeObserver) new ResizeObserver(topH).observe(top); else addEventListener('resize', topH);
  $('#dots').addEventListener('click', e => {
    const d = e.target.closest('.dot');
    if (!d || d.disabled) return;
    Sound.click();
    showTest(+d.dataset.k);
  });
  $('#keys').addEventListener('mousedown', e => e.preventDefault());
  $('#keys').addEventListener('click', e => { if (ED.view) keyBar(e); });
  $('#runBtn').onclick = runCode;
  $('#submitBtn').onclick = submit;
  $('#resetBtn').onclick = resetCode;
  $('#keysBtn').onclick = () => { Sound.click(); showKeys(); };
  $('#sampleTabs').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) { Sound.click(); renderTabs(+b.dataset.s); } });
  $('#stdin').addEventListener('input', syncTabs);
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal' || e.target.closest('[data-close]')) { Sound.click(); closeModal(); } });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !$('#modal').hidden) { e.preventDefault(); closeModal(); return; }
    if (e.defaultPrevented || !(e.ctrlKey || e.metaKey) || e.key !== 'Enter') return;
    if ($('#levelView').hidden || !$('#modal').hidden) return;
    e.preventDefault();
    if (e.shiftKey) submit(); else runCode();
  });
  const relayout = () => requestAnimationFrame(() => { layoutStones(); drawPaths(); });
  if (window.ResizeObserver) new ResizeObserver(relayout).observe($('#worlds'));
  addEventListener('resize', relayout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { drawPaths(); topH(); });
}
function start(hot) {
  S = loadState(hot);
  LANG = S.lang;
  document.documentElement.lang = LANG;
  Sound.on = S.sound;
  applyStatic();
  $('#brandBot').innerHTML = botSVG();
  $('#bannerBot').innerHTML = botSVG();
  $('#judgeBot').outerHTML = botSVG('', 'judgeBot');
  bindUI();
  updateHeader();
  const L = KEY[S.cur];
  if (S.view === 'level' && L && isOpen(L.id)) openLevel(L.id, true); else showMap();
  prefetchRest();
}
try { window.claude?.hot?.snapshot?.(() => S); } catch (e) { /* not running inside Claude */ }
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
