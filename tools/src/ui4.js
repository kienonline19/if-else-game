// ===================== Level workspace: tabs, resizable panes, submissions, solutions, re-attempt =====================
// The level screen works like a coding site: the puzzle, its references, solutions and your submissions on the left,
// the editor on the right, and under it a dock with Try it (the test cases Run uses) and Result (the judge).

// Wait for a part of the game before doing something with it. Only the latest wait counts, so a click on
// another level (or going back to the map) cancels an earlier one. Says "Loading…" only if it takes a while.
let waitTok = 0;
function waitFor(p, then) {
  const tok = ++waitTok;
  document.body.classList.add('busy');
  const slow = setTimeout(() => { if (tok === waitTok) toast(t('loading')); }, 450);
  p.then(() => { if (tok === waitTok) { hideToast(); then(); } },
    e => { if (tok === waitTok) toast(t('loadFail')); console.error(e); })
    .finally(() => { clearTimeout(slow); if (tok === waitTok) document.body.classList.remove('busy'); });
}
function cancelWait() { waitTok++; document.body.classList.remove('busy'); }
// When the browser has nothing else to do, or after ms at the latest.
const idle = ms => new Promise(ok => window.requestIdleCallback ? requestIdleCallback(ok, { timeout: ms }) : setTimeout(ok, 60));
// The same, once the player has not moved, scrolled or typed for half a second (but not later than after 20 s).
let touched = 0;
for (const e of ['wheel', 'scroll', 'touchmove', 'pointermove', 'pointerdown', 'keydown']) addEventListener(e, () => { touched = performance.now(); }, { capture: true, passive: true });
async function quiet() {
  for (let i = 0; i < 80 && performance.now() - touched < 500; i++) await new Promise(ok => setTimeout(ok, 250));
  await idle(2500);
}
// Load the rest of the game in the background once the first screen is up (not when the device asks to save data),
// first what the part of the site on screen needs. Each part waits for a quiet moment, so nothing stutters under the player's hand.
// The editor goes into the hidden level page right then: a level opens faster when it is there.
function prefetchRest() {
  const c = navigator.connection;
  if (c && c.saveData) return;
  const mine = SECS[secNow()], other = SECS.filter(s => s !== mine), levels = [...other.map(s => s.part), mine.more, ...other.map(s => s.more)];
  const parts = side === 'list' ? ['ex', 'pymini', 'editor', 'refs', mine.part, ...levels] : [mine.part, 'pymini', 'editor', 'refs', ...levels, 'ex'];
  const get = async n => {
    prefetch(n); await quiet(); await need(n);
    if (n === 'editor') { await quiet(); await loadEditor(); }
    if (n === mine.part) rehearse().catch(() => {});
  };
  parts.reduce((p, n) => p.then(() => get(n)), Promise.resolve()).catch(() => {});
}
// A slow computer needs about 10 ms for the first use of each size of a font, and a page with a puzzle has more than twenty of them.
// So the level or problem that comes next is written into that page while it is still hidden, a part of it in every quiet moment.
// Then the first one opens about twice as fast.
const rehearsed = {};
async function rehearse() {
  const x = side === 'list', c = navigator.connection;
  if (rehearsed[x] || cur && !!cur.x === x || c && c.saveData) return;
  rehearsed[x] = true;
  if (x) await need('ex');
  await quiet();
  const next = x ? xNext() : LV(nextLevel(secNow()) || 1), box = $('#prob'), all = document.createElement('div');
  if (!next) return;
  await need(x ? xPart(next) : partOf(next));
  if (x) exUnpack(next);
  all.innerHTML = x ? exHTML(next) : puzzleHTML(next);
  for (const el of [...all.children]) {
    await quiet();
    if (!$('#levelView').hidden) return; // the page is needed for a real one
    box.replaceChildren(el);
    el.getBoundingClientRect(); // the browser lays it out to answer this
    box.replaceChildren();
  }
}
// Correct programs and solutions are stored reversed and in base64 (see build.js).
function unpack(b64) {
  const b = atob(b64), n = b.length, u = new Uint8Array(n);
  for (let i = 0; i < n; i++) u[i] = b.charCodeAt(n - 1 - i);
  return new TextDecoder().decode(u);
}

// ---------- tabs ----------
let pane = 'desc', dock = 'run';
function selectTab(list, attr, name) {
  for (const b of $$(`[${attr}]`, list)) {
    const on = b.getAttribute(attr) === name;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', on);
    b.tabIndex = on ? 0 : -1;
    if (on) requestAnimationFrame(() => tabInView(list, b)); // later: asking for places here would lay out the page before it is filled in
  }
}
// On a narrow screen the tab list scrolls sideways: bring the chosen tab fully into view, without scrolling the page.
function tabInView(list, b) {
  if (list.scrollWidth <= list.clientWidth) return;
  const lr = list.getBoundingClientRect(), br = b.getBoundingClientRect();
  if (br.left < lr.left) list.scrollLeft -= lr.left - br.left;
  else if (br.right > lr.right) list.scrollLeft += br.right - lr.right;
}
function showPane(name) {
  pane = name;
  selectTab($('#ltabs'), 'data-tab', name);
  $('#prob').hidden = name !== 'desc';
  $('#refs').hidden = name !== 'refs';
  $('#sols').hidden = name !== 'sols';
  $('#subs').hidden = name !== 'subs';
  renderPane();
  // Setting a place lays the page out. In the next frame that happens anyway, once, with everything in it.
  requestAnimationFrame(() => { $('#pbody').scrollTop = 0; });
}
// Fill in the open tab. (The puzzle itself is there already.)
function renderPane() {
  if (pane === 'refs') renderRefs();
  else if (pane === 'sols') renderSols();
  else if (pane === 'subs') renderSubs();
}
function showDock(name, open) {
  dock = name;
  selectTab($('#dtabs'), 'data-dock', name);
  $('#dockRun').hidden = name !== 'run';
  $('#dockJudge').hidden = name !== 'judge';
  $('#dockDbg').hidden = name !== 'dbg';
  if (open) openDock();
}
// Arrow keys move along a row of tabs, as in every tab list.
function tabKeys(e, attr, show) {
  const tabs = $$(`[${attr}]`, e.currentTarget).filter(b => !b.hidden), i = tabs.indexOf(document.activeElement);
  if (i < 0) return;
  const j = e.key === 'ArrowRight' ? (i + 1) % tabs.length : e.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length
    : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1;
  if (j < 0) return;
  e.preventDefault();
  tabs[j].focus();
  show(tabs[j].getAttribute(attr));
  Sound.click();
}
// The little count on the Result tab: busy, passed, or how many tests failed.
function judgeChip(kind, text) {
  const c = $('#judgeChip');
  c.hidden = !kind;
  c.className = 'cnt ' + (kind || '');
  if (kind === 'ok') c.innerHTML = wIcon('i-check'); else c.textContent = text || '';
  $('#dockJudge').dataset.r = kind || ''; // colours the headline, whichever test is on display
}

// ---------- the two dividers: drag them, use the arrow keys, or double-click to put them back ----------
// x is the width of the left pane and y the height of the dock, in percent of their room, so they follow the window.
// style.css keeps both within limits (see .ws and .rcol), whatever is asked for here. def is the size nobody has changed, which a
// double-click brings back: in a low window the dock then takes a bigger part, so that the result of a test fits in it.
const SPLIT = { x: { bar: '#splitX', box: '#ws', pane: '#lpane', prop: '--lw', def: 44 }, y: { bar: '#splitY', box: '#rcol', pane: '#dock', prop: '--bh', def: 36, auto: 'max(36%,min(46%,18rem))' } };
function splitSize(axis) { // [the pane, its room] in px
  const r = $(SPLIT[axis].pane).getBoundingClientRect(), c = $('#rcol').getBoundingClientRect();
  return axis === 'x' ? [r.width, c.right - r.left] : [r.height, c.height];
}
function setSplit(axis, v, keep) {
  const s = SPLIT[axis], set = () => $(s.box).style.setProperty(s.prop, v === s.def && s.auto || v + '%');
  set();
  if (keep) {
    const [size, room] = splitSize(axis), real = size / room * 100;
    if (v !== s.def && Math.abs(real - v) > 0.05) { v = real; set(); } // the limits did not allow it: remember the size the pane really has
    S.ws[axis] = v = Math.round(v * 1e3) / 1e3;
    save();
  }
  $(s.bar).setAttribute('aria-valuenow', Math.round(v));
}
function initSplit(axis) {
  const s = SPLIT[axis], bar = $(s.bar), x = axis === 'x', at = e => x ? e.clientX : -e.clientY;
  setSplit(axis, S.ws[axis]);
  bar.addEventListener('pointerdown', e => {
    if (e.button) return;
    e.preventDefault();
    bar.setPointerCapture(e.pointerId);
    bar.classList.add('drag');
    // The pane keeps its distance to the pointer and is a whole number of the screen's pixels in size: then everything
    // in it moves by the same amount, and no line of text trembles. It is drawn once for each picture of the screen.
    const from = at(e), size = splitSize(axis)[0], dpr = devicePixelRatio || 1;
    let to = from, frame = 0;
    const draw = () => { frame = 0; $(s.box).style.setProperty(s.prop, Math.round((size + to - from) * dpr) / dpr + 'px'); };
    const move = ev => { to = at(ev); frame = frame || requestAnimationFrame(draw); };
    bar.addEventListener('pointermove', move);
    bar.addEventListener('lostpointercapture', () => { // the button was let go, or something else took the pointer
      bar.removeEventListener('pointermove', move);
      bar.classList.remove('drag');
      if (frame) { cancelAnimationFrame(frame); draw(); }
      if (to !== from) { const [a, b] = splitSize(axis); setSplit(axis, a / b * 100, true); }
    }, { once: true });
  });
  bar.addEventListener('keydown', e => {
    const step = { [x ? 'ArrowRight' : 'ArrowUp']: 2, [x ? 'ArrowLeft' : 'ArrowDown']: -2, Home: -100, End: 100, Enter: 0 }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    const [size, room] = splitSize(axis);
    setSplit(axis, step ? size / room * 100 + step : s.def, true);
  });
  bar.addEventListener('dblclick', () => setSplit(axis, s.def, true));
}
// A dock that was dragged shut, or nearly, opens again when there is something to see in it.
function openDock() {
  const d = $('#dock');
  if ($('#splitY').offsetHeight && d.offsetHeight < 3.2 * d.firstElementChild.offsetHeight) setSplit('y', SPLIT.y.def, true);
}

// ---------- submissions ----------
const SUB_MAX = 20; // per level, newest first
const VERDICT = { ac: ['ok', 'vAc', 'i-check'], wa: ['bad', 'vWa', 'i-close'], re: ['bad', 'vRe', 'i-close'], tle: ['warn', 'vTle', 'i-clock'], ole: ['warn', 'vOle', 'i-close'], ce: ['bad', 'vCe', 'i-close'] };
// ms: how long all tests took together, for an accepted practice problem.
function recordSub(L, code, v, p, ms) {
  const list = S.subs[L.k] || (S.subs[L.k] = []);
  list.unshift({ i: (list[0] ? list[0].i : 0) + 1, t: Date.now(), c: code, v, p, n: L.tests.length, ...(ms ? { ms: Math.max(1, Math.round(ms)) } : {}) });
  if (list.length > SUB_MAX) list.length = SUB_MAX;
  save();
  subCount();
  if (pane === 'subs' && cur === L) renderSubs();
}
function subCount() {
  const n = cur && S.subs[cur.k] ? S.subs[cur.k].length : 0, c = $('#subCount');
  c.hidden = !n;
  c.textContent = n;
}
function ago(ts) {
  const s = (Date.now() - ts) / 1000;
  if (s < 45) return t('justNow');
  let rtf = null;
  try { rtf = new Intl.RelativeTimeFormat(LANG, { numeric: 'auto' }); } catch (e) { /* very old browser */ }
  const m = Math.round(s / 60), h = Math.round(m / 60), d = Math.round(h / 24);
  if (rtf && m < 60) return rtf.format(-m, 'minute');
  if (rtf && h < 24) return rtf.format(-h, 'hour');
  if (rtf && d < 30) return rtf.format(-d, 'day');
  return new Date(ts).toLocaleDateString(LANG);
}
const retryBtn = () => `<button class="btn sm" data-act="retry"><svg class="i"><use href="#i-reset"/></svg>${t('retry')}</button>`;
function renderSubs() {
  const L = cur, list = S.subs[L.k] || [], open = new Set($$('#subs .sub.open').map(li => li.dataset.t));
  $('#subs').innerHTML = `<div class="sechead"><h2>${t('subsTitle')}</h2>${list.length || S.solved[L.k] ? retryBtn() : ''}` +
    (list.length ? `<p class="note">${L.x ? t('xSubsNote', list.length) : t('subsNote', list.length, S.solved[L.k] || 0)}</p>` : '') + `</div>` +
    (!list.length ? `<div class="empty">${botSVG()}<p>${t('subsEmpty')}</p></div>` : `<ol class="subs">` + list.map((s, i) => {
      const [cls, key, icon] = VERDICT[s.v] || VERDICT.wa, isOpen = open.has(String(s.t));
      return `<li class="sub${isOpen ? ' open' : ''}" data-t="${s.t}"><button class="subrow" data-act="sub" data-i="${i}" aria-expanded="${isOpen}">` +
        `<b>#${s.i}</b><span class="vchip ${cls}"><svg class="i"><use href="#${icon}"/></svg>${t(key)}</span>` +
        `<span class="meta">${s.v === 'ce' ? '' : `<span>${t('testsOf', s.p, s.n)}</span>`}${s.ms ? `<span>${xMs(s.ms)}</span>` : ''}<time datetime="${new Date(s.t).toISOString()}">${ago(s.t)}</time></span>` +
        `<svg class="i chev"><use href="#i-back"/></svg></button>` +
        `<div class="subcode"${isOpen ? '' : ' hidden'}>${codeBox(s.c, 'sub', i)}` +
        `<button class="btn sm" data-act="loadsub" data-i="${i}"><svg class="i"><use href="#i-reset"/></svg>${t('loadCode')}</button></div></li>`;
    }).join('') + `</ol>`);
}
function toggleSub(btn) {
  const li = btn.closest('.sub'), open = !li.classList.contains('open');
  li.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
  li.querySelector('.subcode').hidden = !open;
}
function loadSub(i) {
  const s = (S.subs[cur.k] || [])[i];
  if (!s || busy()) return;
  setCode(s.c, false);
  showDock('run');
  setRunMsg(() => t('loadedSub'));
  if (ED.view) edFocus();
  Sound.pop();
}

// ---------- code blocks: the program with line numbers, under a bar with a Copy button ----------
const codeBox = (code, from, i) => `<div class="codebox"><div class="codebar"><span>Python</span>` +
  `<button class="cpy" data-act="copy" data-from="${from}" data-i="${i}" aria-label="${esc(t('copyCode'))}"><svg class="i"><use href="#i-copy"/></svg><span>${t('copy')}</span></button></div>` +
  `<pre class="codeblk">${preHTML(code.replace(/\n+$/, ''))}</pre></div>`;
async function copyCode(btn) {
  const i = +btn.dataset.i, from = btn.dataset.from;
  const item = from === 'start' ? { c: cur.rd } : from === 'ref' ? { c: refsOf(cur)[i][3] } : from === 'sub' ? (S.subs[cur.k] || [])[i] : solsOf(cur)[i];
  if (!item) return;
  const ok = await copyText(item.c.replace(/\n+$/, '') + '\n'), lab = btn.querySelector('span'), use = btn.querySelector('use');
  if (!btn.isConnected) return;
  btn.classList.toggle('done', ok);
  use.setAttribute('href', ok ? '#i-check' : '#i-copy');
  lab.textContent = ok ? t('copied') : t('selectCopy');
  if (ok) Sound.pop();
  else { // select the code, so Ctrl+C copies it (the line numbers are not selectable)
    const pre = btn.closest('.codebox').querySelector('pre');
    try { const rg = document.createRange(); rg.selectNodeContents(pre); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(rg); } catch (e) { /* ignore */ }
  }
  clearTimeout(btn.tm);
  btn.tm = setTimeout(() => { btn.classList.remove('done'); use.setAttribute('href', '#i-copy'); lab.textContent = t('copy'); }, 1800);
}

// ---------- references: short lessons with links, from src/refs.js, which loads when the tab opens ----------
const refHead = note => `<div class="sechead"><h2>${t('refsTitle')}</h2><p class="note">${note}</p></div>`;
let refsTok = 0;
async function renderRefs() {
  const L = cur, box = $('#refs'), tok = ++refsTok;
  if (typeof REFS === 'undefined') {
    box.innerHTML = refHead(t('loading'));
    try { await need('refs'); } catch (e) { if (tok === refsTok) box.innerHTML = refHead(t('loadFail')); return; }
    if (tok !== refsTok || cur !== L || pane !== 'refs') return;
  }
  drawRefs(L);
}

// ---------- ways to solve the level ----------
const lockSVG = () => `<svg class="lockart" viewBox="0 0 140 150" aria-hidden="true"><path d="M40 66V46a30 30 0 0 1 60 0v20" fill="none" stroke="#1f2140" stroke-width="17" stroke-linecap="round"/>` +
  `<path d="M40 66V46a30 30 0 0 1 60 0v20" fill="none" stroke="#cfd4e4" stroke-width="8" stroke-linecap="round"/><rect x="18" y="62" width="104" height="80" rx="18" fill="#ffd23f" stroke="#1f2140" stroke-width="5"/>` +
  `<circle cx="70" cy="98" r="10" fill="#1f2140"/><rect x="65" y="100" width="10" height="22" rx="4" fill="#1f2140"/></svg>`;
// Each level's list of approaches, slowest first: { t, tv: titles; d, dv: explanations (HTML); c: code; o, ov: how the time grows; s: slow | ok | best }.
function solsOf(L) {
  if (L.x) return exSols(L).list;
  if (SOLX[L.k]) { try { return JSON.parse(unpack(SOLX[L.k])); } catch (e) { /* fall through */ } }
  return SOLS[L.k] ? [{ t: 'One way to solve it', tv: 'Một cách giải', d: '', dv: '', c: unpack(SOLS[L.k]), o: '', s: 'best' }] : [];
}
let solsTok = 0;
async function renderSols() {
  const L = cur, box = $('#sols'), tok = ++solsTok;
  if (L.x) { exRenderSols(L); return; }
  const head = note => `<div class="sechead"><h2>${t('solsTitle')}</h2>${note ? `<p class="note">${note}</p>` : ''}</div>`;
  // Solutions open only once the level is solved; there is no way to peek before.
  if (!S.solved[L.k]) {
    box.innerHTML = head() + `<div class="lockcard">${lockSVG()}<div><p><b>${t('solsLocked')}</b></p><p class="note">${t('solsLockedText')}</p></div></div>`;
    return;
  }
  if (!SOLX[L.k]) {
    box.innerHTML = head() + `<p class="note">${t('loading')}</p>`;
    try { await need(SECS[L.sec].more); } catch (e) { if (tok === solsTok) box.innerHTML = head() + `<p class="note">${t('loadFail')}</p>`; return; }
    if (tok !== solsTok || cur !== L || pane !== 'sols') return;
  }
  const list = solsOf(L), vi = LANG === 'vi';
  box.innerHTML = head(t('solsNote', list.length)) +
    list.map((a, i) => `<section class="appr"><h3><span class="num">${i + 1}</span><span>${esc(vi && a.tv || a.t)}</span>` +
      `<span class="speed ${a.s}">${t('speed_' + a.s)}</span>${a.o ? `<code class="big-o">${esc(vi && a.ov || a.o)}</code>` : ''}</h3>` +
      ((vi && a.dv) || a.d ? `<p>${vi && a.dv || a.d}</p>` : '') +
      `<p class="passline ${a.s === 'slow' ? 'slow' : 'ok'}"><svg class="i"><use href="#i-${a.s === 'slow' ? 'clock' : 'check'}"/></svg><span>${a.s === 'slow' ? t('solSlow') : t('solPass', L.tests.length)}</span></p>` +
      codeBox(a.c, 'sol', i) +
      `<button class="btn sm" data-act="trysol" data-i="${i}"><svg class="i"><use href="#i-play"/></svg>${t('trySol')}</button></section>`).join('');
}
function trySol(i) {
  const a = solsOf(cur)[i];
  if (!a || busy()) return;
  setCode(a.c, false);
  showDock('run');
  setRunMsg(() => t('loadedSol', i + 1));
  if (ED.view) edFocus();
  Sound.pop();
}

// ---------- re-attempt: the same level from a clean start ----------
function askRetry() {
  const L = cur;
  if (!L || busy()) return;
  const c = openModal({ focus: '[data-yes]', html: closeX() + `<h2 id="mTitle">${t(L.x ? 'xRetryTitle' : 'retryTitle')}</h2><p>${t(L.x ? 'xRetryText' : 'retryText')}</p>` +
    `<div class="row"><button class="btn sm" data-no>${t('cancel')}</button>` +
    `<button class="btn sm sun" data-yes><svg class="i"><use href="#i-reset"/></svg>${t('retryYes')}</button></div>` });
  c.onclick = e => {
    if (e.target.closest('[data-no]')) { Sound.click(); closeModal(); }
    else if (e.target.closest('[data-yes]')) { closeModal(true); retry(L); }
  };
}
function retry(L) {
  if (cur !== L || busy()) return;
  delete S.tries[L.k];
  delete S.hint[L.k];
  save();
  setCode(lt(L, 'code'), false); // Ctrl+Z still brings the old code back
  showPane('desc');
  setURL('replace');
  renderProblem(L);
  resetJudge();
  showDock('run');
  setRunMsg(() => t('retryOut'));
  toast(t(L.x ? 'xRetryToast' : 'retryToast'));
  Sound.pop();
}

// ---------- keyboard shortcuts ----------
function showKeys() {
  const mac = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent || '');
  const kbd = s => s.split(' / ').map(combo => combo.split('+').map(x => {
    if (mac && !/Space/.test(combo)) x = { Ctrl: '⌘', Alt: '⌥', Shift: '⇧' }[x] || x;
    return `<kbd>${esc(x)}</kbd>`;
  }).join(mac ? '' : '+')).join(' / ');
  const rows = [['Ctrl+Enter', 'kRun'], ['Ctrl+Shift+Enter', 'kSubmit'], ['Ctrl+Space / Ctrl+I', 'kSuggest'], ['Tab / Enter', 'kAccept'],
    ['Ctrl+/', 'kComment'], ['Alt+↑ / Alt+↓', 'kMove'], ['Shift+Alt+↑ / Shift+Alt+↓', 'kCopyLine'], ['Ctrl+Shift+K', 'kDelLine'],
    ['Ctrl+D', 'kNextMatch'], ['Ctrl+Shift+L', 'kAllMatches'], ['Alt+Click', 'kCursor'], ['Tab / Shift+Tab', 'kIndent'],
    ['Ctrl+F / Ctrl+H', 'kFind'], ['Ctrl+G', 'kGoto'], ['Ctrl+Z / Ctrl+Shift+Z', 'kUndo'], ['Ctrl+Shift+\\', 'kBracket'],
    ['Ctrl+L', 'kSelLine']];
  const dbg = [['↓', 'kDbgOver'], ['→', 'kDbgInto'], ['↑', 'kDbgOut'], ['←', 'kDbgBack'], ['F8', 'kDbgResume'], ['F9', 'kDbgBp']];
  const list = rs => rs.map(([k, d]) => `<dt>${kbd(k)}</dt><dd>${t(d)}</dd>`).join('');
  openModal({ wide: true, focus: '[data-close]', html: closeX() + `<h2 id="mTitle">${t('keysTitle')}</h2><p class="note">${t('keysNote')}</p>` +
    `<dl class="kbd-list">${list(rows)}<dt><kbd>Esc</kbd> → <kbd>Tab</kbd></dt><dd>${t('kLeave')}</dd></dl>` +
    `<h3>${t('keysDbg')}</h3><p class="note">${t('keysDbgNote')}</p><dl class="kbd-list">${list(dbg)}</dl>` });
}

// What the level page shows besides the puzzle: the submissions count, and the open side tab.
function renderSide() {
  subCount();
  renderPane();
}

// ===================== Addresses: every level and tab has its own link =====================
// #/levels/sign-spotter opens a level (its gate, if it is still locked), #/levels/sign-spotter/references, /solutions
// and /submissions open those tabs, and #/levels/12 works too. The address follows what is on screen, so a level can be
// shared as a link and the browser's Back button goes back to where it was opened. GitHub Pages serves only files,
// so the level goes after the #. The map is the plain address, and #/worlds/sprout-meadow (or #/worlds/1) an island.
// #/problems is the list of practice problems, with its filters behind it (#/problems?topic=matrix&level=hard), and
// #/problems/first-integers a problem, with the same tabs. #/problems/001 works too.
const WSLUG = WORLDS.map(W => slugOf({ t: W.name })), worldURL = w => `#/worlds/${WSLUG[w]}`;
const TAB_PATH = { desc: '', refs: '/references', sols: '/solutions', subs: '/submissions' };
const pageTitle = () => (S.view === 'level' && cur ? `${cur.x ? `${cur.id}. ` : ''}${lt(cur, 't')} · ` : S.view === 'list' ? `${t('problems')} · `
  : S.view === 'world' ? `${wname(WORLDS[S.w])} · ` : '') + t('brand');
// Make the address match the screen: 'push' adds a page to the browser's history, 'replace' rewrites this one.
function setURL(nav) {
  document.title = pageTitle();
  const h = S.view === 'level' && cur ? (cur.x ? `#/problems/${cur.slug}` : `#/levels/${slugOf(cur)}`) + (TAB_PATH[pane] || '') : S.view === 'list' ? '#/problems' + xQuery(XF)
    : S.view === 'world' ? worldURL(S.w) : '';
  try {
    if (nav !== 'none' && h !== (location.hash === '#/' ? '' : location.hash)) history[nav === 'replace' ? 'replaceState' : 'pushState'](null, '', h || location.pathname + location.search);
    history.scrollRestoration = S.view === 'map' ? 'manual' : 'auto'; // on the way Back, the map itself goes to where the player is
  } catch (e) { /* a sandboxed frame may not allow it */ }
}
// What an address asks for: { L, tab }, a level; { w }, an island; { x: true, key, tab }, a problem; { x: true, key: '', query }, the list of
// problems; or null.
function routeOf(hash) {
  const p = /^#\/problems\/?(?:\?(.*))?$/i.exec(hash || '');
  if (p) return { x: true, key: '', query: p[1] || '' };
  const isle = /^#\/worlds\/([^/?#]+)\/?$/i.exec(hash || ''), w = !isle ? -1 : /^\d$/.test(isle[1]) ? isle[1] - 1 : WSLUG.indexOf(isle[1].toLowerCase());
  if (isle) return WORLDS[w] ? { w } : null;
  const m = /^#\/(levels|problems)\/([^/?#]+)(?:\/(references|solutions|submissions))?\/?$/i.exec(hash || '');
  if (!m) return null;
  let key;
  try { key = decodeURIComponent(m[2]).toLowerCase(); } catch (e) { return null; }
  const tab = Object.keys(TAB_PATH).find(k => TAB_PATH[k] === (m[3] ? '/' + m[3].toLowerCase() : ''));
  if (m[1].toLowerCase() === 'problems') return { x: true, key, tab };
  const L = /^\d+$/.test(key) ? LV(+key) : SLUG[key];
  return L ? { L, tab } : null;
}
// Show what the address asks for: at start-up, and when Back or Forward (or a typed address) changes it.
// Returns false if the address names nothing.
function followURL(start) {
  const r = routeOf(location.hash);
  if (r && r.x) { followProblem(r, start); return true; }
  if (!r) {
    if (start) return false;
    const other = location.hash && location.hash !== '#/'; // an address the game does not know: tidy it up
    if (S.view !== 'map' || $('#mapView').hidden) showMap(true, other ? 'replace' : 'none');
    else if (other) setURL('replace');
    return false;
  }
  if (r.w != null) {
    if (S.view !== 'world' || S.w !== r.w || $('#worldView').hidden) showWorld(r.w, 'replace'); else setURL('replace');
    return true;
  }
  if (!isOpen(r.L.id)) { // the gate asks for the password, in front of its island
    if (start || S.view !== 'world' || S.w !== r.L.w) showWorld(r.L.w, 'replace'); else setURL('replace');
    gate(r.L.id);
    return true;
  }
  if (S.view !== 'level' || cur !== r.L || $('#levelView').hidden) openLevel(r.L.id, start, 'replace', r.tab);
  else { if (pane !== r.tab) showPane(r.tab); setURL('replace'); } // #/levels/1 becomes #/levels/sign-spotter
  return true;
}
function followProblem(r, start) {
  if (!r.key) {
    // popstate and hashchange both come here: the second time the list is on screen already
    if (S.view === 'list' && typeof XS !== 'undefined' && !$('#listView').hidden && xQuery(xRead(r.query)) === xQuery(XF) && $('#listView .xwrap')) setURL('replace');
    else showList('replace', r.query, !start && S.view === 'level' && side === 'list');
    return;
  }
  if (typeof XS === 'undefined') { showView('level', true); waitFor(need('ex'), () => followProblem(r, start)); return; }
  const X = exFind(r.key);
  if (!X) { showList('replace', ''); toast(t('xNoSuch')); }
  else if (S.view !== 'level' || cur !== X || $('#levelView').hidden) openEx(X, true, 'replace', r.tab);
  else { if (pane !== r.tab) showPane(r.tab); setURL('replace'); }
}
// Back and Forward fire popstate; an address typed by hand fires hashchange too. Showing the same thing twice does nothing.
addEventListener('popstate', () => followURL(false));
addEventListener('hashchange', () => followURL(false));
