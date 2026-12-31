
// ===================== Screens =====================
// cur: the level or practice problem on the level page (a problem has x: true). samples: its examples.
let cur = null, samples = [], listScroll = 0;

// nav says what happens to the address: 'push' (a new page in the browser's history), 'replace' or 'none' (see ui4.js).
// go: scroll to the island the player is on. (Where that is in the second section, the map always does, if no card is in front.)
function showMap(go, nav = 'push') {
  dbgEnd();
  closeModal(true);
  cancelWait();
  showView('map');
  S.view = 'map'; save();
  setURL(nav);
  renderMap();
  const isle = go || secNow() && !greet;
  requestAnimationFrame(() => { // the browser works out where everything is only now, once
    if ($('#mapView').hidden) return;
    window.scrollTo(0, 0);
    if (isle) toIsle();
  });
}
// To the island the player is on. On a big window a section of the map fills it: then show that whole section.
function toIsle() {
  const a = $('.isle.cur');
  if (getComputedStyle(a).position !== 'absolute') toView('.isle.cur');
  else if (secNow()) $('.isle.cur').closest('.reg').scrollIntoView({ behavior: FX.reduce ? 'auto' : 'smooth' });
}
// The page of an island. toNext: go to the level that is next.
function showWorld(w, nav = 'push', toNext = false) {
  dbgEnd();
  closeModal(true);
  cancelWait();
  showView('world');
  S.view = 'world'; S.w = w; save();
  setURL(nav);
  renderWorld();
  requestAnimationFrame(() => window.scrollTo(0, 0));
  if (toNext) toView('.stone.cur');
}
function toView(sel) {
  requestAnimationFrame(() => { const el = $(sel); if (el) el.scrollIntoView({ block: 'center', behavior: FX.reduce ? 'auto' : 'smooth' }); });
}

// The list of practice problems (ex.js). query: its filters, as in the address (null: as they were). back: on the way back
// from a problem, the list is where it was.
function showList(nav = 'push', query = null, back = false) {
  dbgEnd();
  closeModal(true);
  showView('list', true);
  if (typeof XS === 'undefined') { waitFor(need('ex'), () => showList(nav, query, back)); return; }
  cancelWait();
  S.view = 'list'; save();
  exShowList(nav, query == null ? xQuery(XF) : query, back);
}

// Open a level, on one of its tabs. Its texts and tests are in js/data.js or js/loops.js, which load after the map: wait for that
// if it is not here yet. At start-up (shell), show the level page's frame right away instead of the map.
function openLevel(id, shell, nav = 'push', tab = 'desc') {
  const L = LV(id);
  if (!L) return;
  if (!isOpen(id)) { gate(id); return; }
  if (!isHere(L)) {
    if (shell) showView('level');
    waitFor(need(partOf(L)), () => openLevel(id, false, nav, tab));
    return;
  }
  openPage(L, nav, tab);
  if (!S.seenHelp) { S.seenHelp = true; save(); setTimeout(showHelp, 400); }
}
// The level page, with a level or a practice problem on it.
function openPage(L, nav, tab) {
  cancelWait();
  closeModal(true);
  dbgEnd();
  cur = L; S.view = 'level'; S.cur = L.k;
  if (L.x) S.xc = L.k; else S.sec = L.sec;
  save();
  showView('level', !!L.x);
  relabelPage();
  samples = L.tests.filter(t => t.s);
  for (const b of $$('#ltools [data-act]')) b.disabled = !nextTo(L, b.dataset.act === 'prev' ? -1 : 1);
  renderProblem(L);
  subCount();
  const mine = S.code[L.k];
  setCode(mine != null && !isStarter(L, mine) ? mine : lt(L, 'code'), true);
  initCases();
  showDock('run');
  resetJudge();
  showPane(tab);
  setURL(nav);
  requestAnimationFrame(() => window.scrollTo(0, 0));
  // The puzzle first, then what takes longer: until the editor is there, #edPre shows the code.
  painted(() => { loadEditor().catch(() => {}); havePy().then(pyStart, () => {}); });
}
// Call f right after the next picture of the page is on the screen (a page in the background does not draw any).
function painted(f) { if (document.hidden) setTimeout(f); else requestAnimationFrame(() => setTimeout(f)); }
// v: 'map', 'world', 'list' or 'level'. x: it belongs to the practice problems.
function showView(v, x = false) {
  if (v !== 'list' && !$('#listView').hidden) listScroll = window.scrollY;
  for (const k of ['map', 'world', 'list', 'level']) $(`#${k}View`).hidden = v !== k;
  document.body.classList.toggle('lv', v === 'level');
  document.body.classList.toggle('mv', v === 'map');
  if (v !== 'map') endGreet();
  openMenu(false);
  side = x ? 'list' : 'map';
  updateHeader();
}
// The same page says "Puzzle" and "Next level" for a level, "Description" and "Next problem" for a problem.
function relabelPage() {
  const x = !!cur.x;
  for (const s of ['#tab-desc span', '#jump span']) $(s).dataset.t = x ? 'tabDescX' : 'tabDesc';
  $('#ltabs').dataset.ta = `aria-label:${x ? 'paneTabsX' : 'paneTabs'}`;
  for (const [act, key] of [['prev', x ? 'prevEx' : 'prevLevel'], ['next', x ? 'nextEx' : 'nextLevel']]) $(`#ltools [data-act="${act}"]`).dataset.ta = `aria-label:${key};title:${key}`;
  applyStatic($('#lpane')); applyStatic($('#jump'));
  // between the arrows: back to the levels of the island, or to the list of problems as it was
  const all = $('#allLink');
  all.href = x ? '#/problems' + xQuery(XF) : worldURL(cur.w);
  all.title = x ? t('allEx') : t('allLevels', wname(WORLDS[cur.w]));
  all.setAttribute('aria-label', all.title);
}
// Starter code the player has not changed follows the language; code they wrote is kept as it is.
const isStarter = (L, v) => v === L.code || (L.vi != null && L.vi.code != null && v === L.vi.code);
// Go to the level before or after this one (through its gate if it is still locked), or to the problem next to this one.
const nextTo = (L, dir) => L.x ? exNear(L, dir) : LV(L.id + dir);
function stepLevel(dir) {
  const to = cur && nextTo(cur, dir);
  if (!to) return;
  Sound.click();
  if (to.x) openEx(to); else if (isOpen(to.id)) openLevel(to.id); else gate(to.id);
}

// A hint is HTML text, or [HTML text, code with blanks to fill in].
const hintHTML = h => Array.isArray(h)
  ? `<div class="hint"><svg class="i"><use href="#i-bulb"/></svg><div class="hbody"><span>${h[0]}</span><pre class="hcode">${highlight(h[1])}</pre></div></div>`
  : `<div class="hint"><svg class="i"><use href="#i-bulb"/></svg><span>${h}</span></div>`;
const hintLabel = (L, n) => Array.isArray(lt(L, 'hints')[n]) ? t('hintCode') : n ? t('hintMore') : t('hintFirst');
function renderProblem(L) { if (L.x) exRender(L); else $('#prob').innerHTML = puzzleHTML(L); }
function puzzleHTML(L) {
  const mine = L.tests.filter(tc => tc.s), shown = S.hint[L.k] || 0, stars = S.solved[L.k], more = L.tests.length - mine.length, hints = lt(L, 'hints');
  const ex = lt(L, 'ex') || [], zero = L.tests.find(tc => tc.c === 'zero'), big = L.tests.some(tc => tc.c === 'big');
  return `<div class="ttl"><span class="tile">${L.id}</span><h1>${esc(lt(L, 't'))}</h1></div>` +
    `<div class="chips"><a class="chip" href="${worldURL(L.w)}" title="${esc(t('allLevels', wname(WORLDS[L.w])))}"><svg class="i"><use href="#i-back"/></svg>${esc(wname(WORLDS[L.w]))}</a>${L.boss ? `<span class="chip boss">${t('bossChip')}</span>` : ''}` +
    `<span class="chip">${lt(L, 'tag')}</span><button class="chip" data-act="hints" title="${esc(t('hintTitle'))}"><svg class="i"><use href="#i-bulb"/></svg>${t('hintChip')}</button>${stars ? `<span class="chip ok">${t('solvedChip', stars)}</span>` : ''}` +
    (stars || S.tries[L.k] ? `<button class="chip" data-act="retry"><svg class="i"><use href="#i-reset"/></svg>${t('retry')}</button>` : '') + `</div>` +
    `<div class="story">${botSVG()}<p>${lt(L, 'story')}</p></div>` +
    `<h3>${t('yourTask')}</h3><p>${lt(L, 'task')}</p>` +
    `<dl class="io"><dt>${t('input')}</dt><dd>${lt(L, 'inp')}</dd><dt>${t('output')}</dt><dd>${lt(L, 'out')}</dd><dt>${t('limits')}</dt><dd>${lt(L, 'lim')}${big ? `<br>${t('limBig')}` : ''}</dd>` +
    `<dt>${t('wrongIn')}</dt><dd>${t('wrongRule', zero && zero.v, isRow(L))}</dd></dl>` +
    `<h3>${t('examples')}</h3><div class="exs">` +
    mine.map((tc, k) => `<div class="exc"><div class="exio"><div><span>${t('exInput', k + 1)}</span><pre>${esc(tc.i.replace(/\n$/, ''))}</pre></div>` +
      `<div><span>${t('output')}</span><pre>${esc(tc.o)}</pre></div></div><p class="whyt"><b>${t('whyQ')}</b> ${esc(testWhy(tc) || ex[k] || '')}</p></div>`).join('') +
    `</div><p class="note">${t('moreTests', more)}</p>` +
    `<h3 id="stuck">${t('stuck')}</h3><div class="hints" id="hints">${hints.slice(0, shown).map(hintHTML).join('')}</div>` +
    `<div class="row" style="margin-top:.5rem">${shown < hints.length ? `<button class="btn sm" data-act="hint"><svg class="i"><use href="#i-bulb"/></svg><span>${hintLabel(L, shown)}</span></button>` : ''}</div>`;
}
function showHint() {
  const L = cur, n = S.hint[L.k] || 0, hints = lt(L, 'hints');
  if (n >= hints.length) return;
  S.hint[L.k] = n + 1; save();
  $('#hints').insertAdjacentHTML('beforeend', hintHTML(hints[n]));
  const b = $('[data-act="hint"]');
  if (b) { if (n + 1 >= hints.length) b.remove(); else b.lastChild.textContent = hintLabel(L, n + 1); }
  Sound.pop();
}
// The Hint button over the puzzle: down to the hints, the first of which opens.
function toHints() {
  if (S.hint[cur.k]) Sound.click(); else showHint();
  $('#stuck').scrollIntoView({ block: 'start', behavior: FX.reduce ? 'auto' : 'smooth' });
}

// ===================== Code editor =====================
const KW = new Set('if elif else while for in not and or def return break continue pass import from as True False None global lambda is del'.split(' '));
const KW2 = new Set('True False None def class lambda and or not in is global nonlocal del'.split(' ')); // coloured like constants, as desktop editors do
const BI = new Set('print input int float str abs len range min max sum round pow list sorted bool divmod map math sqrt isqrt tuple dict set enumerate zip reversed type chr ord any all exit'.split(' '));
const TOK = /(#.*)|([rRfFbBuU]{0,2}(?:"(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?))|(\b\d[\d_]*(?:\.\d*)?(?:[eE][+-]?\d+)?|\.\d+)|([A-Za-z_]\w*)/g;
function highlight(src) {
  let out = '', last = 0, m;
  TOK.lastIndex = 0;
  while ((m = TOK.exec(src))) {
    out += esc(src.slice(last, m.index));
    const t = m[0];
    if (m[1]) out += `<span class="t-c">${esc(t)}</span>`;
    else if (m[2]) out += `<span class="t-s">${esc(t)}</span>`;
    else if (m[3]) out += `<span class="t-n">${t}</span>`;
    else if (KW2.has(t)) out += `<span class="t-v">${t}</span>`;
    else if (KW.has(t)) out += `<span class="t-k">${t}</span>`;
    else if (BI.has(t)) out += `<span class="t-b">${t}</span>`;
    else out += t;
    last = TOK.lastIndex;
  }
  return out + esc(src.slice(last));
}
// The editor itself (CodeMirror, in js/codemirror.js + js/editor.js) loads after the first paint.
// Until it is there, #edPre shows the code with the same colours, so nothing jumps when it arrives.
const ED = { view: null, text: '', key: null, states: new Map(), esc: false, loading: null };
const edText = () => ED.view ? ED.view.state.doc.toString() : ED.text;
const preHTML = v => v.split('\n').map((l, i) => `<span class="cl"><i>${i + 1}</i>${highlight(l)}</span>`).join('\n');
function loadEditor() {
  if (!ED.loading) {
    ED.loading = need('codemirror').then(() => need('editor')).then(() => { edMount(); edRelabel(); })
      .catch(e => { ED.loading = null; $('#edPre').insertAdjacentHTML('beforeend', `\n<span class="cl err">${esc(t('edFail'))}</span>`); throw e; });
  }
  return ED.loading;
}
function setCode(v, fresh) {
  dbgEnd(); // the debugger's steps are of the old code
  if (ED.view) edSet(v, fresh);
  else { ED.text = v; $('#edPre').innerHTML = preHTML(v); }
}
// Show the line an error is on (0: take the mark away).
function markLine(line) { if (ED.view) edMark(line); }
function resetCode() {
  if (!cur) return;
  setCode(lt(cur, 'code'), false);
  if (ED.view) ED.view.focus();
  setRunMsg(() => t('starterBack'));
  Sound.pop();
}
