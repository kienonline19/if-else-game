// ===================== Wiring & start-up =====================
function bindUI() {
  addEventListener('pointerdown', () => Sound.wake(), { once: true });
  $('#homeBtn').onclick = () => { Sound.click(); showMap(); };
  $('#mapLink').onclick = $('#listLink').onclick = $('#exCard').onclick = () => Sound.click(); // links: the address does the rest
  for (const id of ['#listLink', '#exCard']) $(id).addEventListener('pointerover', () => prefetch('ex'));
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
  // Everything clickable on the left of the level page: tabs, level arrows, hints, references, submissions, solutions, and a
  // problem's edge cases and links to the list.
  $('#lpane').addEventListener('click', e => {
    const tab = e.target.closest('[data-tab]');
    if (tab) { if (tab.dataset.tab !== pane) { Sound.click(); showPane(tab.dataset.tab); setURL('replace'); } return; }
    if (e.target.closest('a.chip, summary')) { Sound.click(); return; }
    const a = e.target.closest('[data-act]');
    if (!a || a.disabled) return;
    const act = a.dataset.act, i = +a.dataset.i;
    if (act === 'hint') showHint();
    else if (act === 'prev') stepLevel(-1);
    else if (act === 'next') stepLevel(1);
    else if (act === 'retry') { Sound.click(); askRetry(); }
    else if (act === 'sub') { Sound.click(); toggleSub(a); }
    else if (act === 'loadsub') loadSub(i);
    else if (act === 'trysol') trySol(i);
    else if (act === 'copy') copyCode(a);
    else if (act === 'xtry') exTryCase(i);
    else if (act === 'xmeasure') { Sound.click(); exMeasure(a); }
  });
  $('#ltabs').addEventListener('keydown', e => tabKeys(e, 'data-tab', name => { showPane(name); setURL('replace'); }));
  $('#dtabs').addEventListener('keydown', e => tabKeys(e, 'data-dock', name => showDock(name, true)));
  $('#dtabs').addEventListener('click', e => { const b = e.target.closest('[data-dock]'); if (!b) return; if (b.dataset.dock !== dock) Sound.click(); showDock(b.dataset.dock, true); });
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
    toggleTest(+d.dataset.k);
  });
  // After a problem is solved: on to its solutions, or to the next problem.
  $('#verdict').addEventListener('click', e => {
    const c = e.target.closest('[data-act="copy"]');
    if (c) { copyCode(c); return; }
    const b = e.target.closest('[data-jact]');
    if (!b) return;
    if (b.dataset.jact === 'next') { stepLevel(1); return; }
    Sound.click();
    showPane('sols');
    setURL('replace');
    $('#lpane').scrollIntoView({ block: 'nearest', behavior: FX.reduce ? 'auto' : 'smooth' });
  });
  $('#keys').addEventListener('mousedown', e => e.preventDefault());
  $('#keys').addEventListener('click', e => { if (ED.view) keyBar(e); });
  $('#runBtn').onclick = runCode;
  $('#dbgBtn').onclick = debugCode;
  $('#dbgBar').addEventListener('click', e => { const b = e.target.closest('[data-dbg]'); if (b && !b.disabled && DBG) dbgGo(b.dataset.dbg); });
  $('#dbgVars').addEventListener('click', e => { const x = e.target.closest('[data-vx]'); if (x && DBG) dbgOpen(x.dataset.vx); });
  $('#submitBtn').onclick = submit;
  $('#resetBtn').onclick = resetCode;
  $('#keysBtn').onclick = () => { Sound.click(); showKeys(); };
  // The test cases: pick one, add one, remove one, put the examples back, or change the chosen one's input.
  $('#cases').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    Sound.click();
    if (b.dataset.c != null) selectCase(+b.dataset.c);
    else if (b.dataset.cdel != null) delCase(+b.dataset.cdel);
    else if (b.hasAttribute('data-cadd')) addCase();
    else if (b.hasAttribute('data-creset')) resetCases();
  });
  $('#stdin').addEventListener('input', editCase);
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal' || e.target.closest('[data-close]')) { Sound.click(); closeModal(); } });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !$('#modal').hidden) { e.preventDefault(); closeModal(); return; }
    if (e.defaultPrevented || !(e.ctrlKey || e.metaKey) || e.key !== 'Enter') return;
    if ($('#levelView').hidden || !$('#modal').hidden) return;
    e.preventDefault();
    if (e.shiftKey) submit(); else runCode();
  });
}
function start(hot) {
  S = loadState(hot);
  LANG = S.lang;
  document.documentElement.lang = LANG;
  applyTheme();
  applyFontSize();
  Sound.on = S.sound;
  applyStatic();
  $('#brandBot').innerHTML = botSVG();
  $('#bannerBot').innerHTML = botSVG();
  $('#judgeBot').outerHTML = botSVG('', 'judgeBot');
  bindUI();
  updateHeader();
  // A link to a level or a problem opens it. Otherwise the game comes back where the player left it, on top of the list of
  // levels or problems, so the browser's Back button goes to the list.
  const L = KEY[S.cur], resume = S.view === 'level' && L && isOpen(L.id), key = S.view === 'level' && isX(S.cur) ? S.cur : '';
  if (followURL(true)) { /* the address says it all */ }
  else if (location.hash === '#/') showMap(false, 'none'); // the header's link to the levels, opened in a new tab
  else if (key) {
    showView('level', true);
    waitFor(need('ex'), () => { showList('replace', ''); if (XK[key]) openEx(XK[key], true); });
  } else if (S.view === 'list') showList('replace', '');
  else {
    showMap(false, 'replace');
    if (resume) openLevel(L.id, true);
  }
  prefetchRest();
}
try { window.claude?.hot?.snapshot?.(() => S); } catch (e) { /* not running inside Claude */ }
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
