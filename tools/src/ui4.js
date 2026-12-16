// ===================== Level workspace: tabs, resizable panes, submissions, solutions, re-attempt =====================
// The level screen works like a coding site: the puzzle, its solutions and your submissions on the left,
// the editor on the right, and under it a dock with Try it (input and output) and Result (the judge).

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
// Load the rest of the game in the background once the first screen is up (not when the device asks to save data).
function prefetchRest() {
  const c = navigator.connection;
  if (c && c.saveData) return;
  const go = () => ['data', 'pymini', 'editor', 'player', 'solutions'].reduce((p, n) => p.then(() => need(n)), Promise.resolve()).catch(() => {});
  if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 2500 }); else setTimeout(go, 600);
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
    // on a narrow screen the tab list scrolls sideways: bring the chosen tab fully into view, without scrolling the page
    if (on && list.scrollWidth > list.clientWidth) {
      const lr = list.getBoundingClientRect(), br = b.getBoundingClientRect();
      if (br.left < lr.left) list.scrollLeft -= lr.left - br.left;
      else if (br.right > lr.right) list.scrollLeft += br.right - lr.right;
    }
  }
}
function showPane(name) {
  pane = name;
  selectTab($('#ltabs'), 'data-tab', name);
  $('#prob').hidden = name !== 'desc';
  $('#sols').hidden = name !== 'sols';
  $('#subs').hidden = name !== 'subs';
  if (name === 'sols') renderSols();
  else if (name === 'subs') renderSubs();
  $('#pbody').scrollTop = 0;
}
function showDock(name) {
  dock = name;
  selectTab($('#dtabs'), 'data-dock', name);
  $('#dockRun').hidden = name !== 'run';
  $('#dockJudge').hidden = name !== 'judge';
}
// Arrow keys move along a row of tabs, as in every tab list.
function tabKeys(e, attr, show) {
  const tabs = $$(`[${attr}]`, e.currentTarget), i = tabs.indexOf(document.activeElement);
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
  c.textContent = text || '';
}

// ---------- the two dividers: drag them, use the arrow keys, or double-click to put them back ----------
const SPLIT = { x: { min: 25, max: 70, def: 44, prop: '--lw' }, y: { min: 18, max: 75, def: 36, prop: '--bh' } };
function setSplit(axis, v, keep) {
  const s = SPLIT[axis], el = $(axis === 'x' ? '#splitX' : '#splitY');
  v = Math.round(Math.min(s.max, Math.max(s.min, v)) * 10) / 10;
  (axis === 'x' ? $('#ws') : $('#rcol')).style.setProperty(s.prop, v + '%');
  el.setAttribute('aria-valuenow', Math.round(v));
  if (keep) { S.ws[axis] = v; save(); }
  return v;
}
function initSplit(axis) {
  const el = $(axis === 'x' ? '#splitX' : '#splitY'), s = SPLIT[axis];
  setSplit(axis, S.ws[axis]);
  el.addEventListener('pointerdown', e => {
    if (e.button) return;
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    el.classList.add('drag');
    document.body.classList.add('lv-drag');
    document.body.classList.toggle('y', axis === 'y');
    const ws = $('#ws'), cs = getComputedStyle(ws), r = (axis === 'x' ? $('#lpane') : $('#rcol')).getBoundingClientRect();
    const width = ws.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), half = el.offsetWidth / 2 || 7;
    let last = null;
    const move = ev => { last = setSplit(axis, axis === 'x' ? ((ev.clientX - r.left - half) / width) * 100 : ((r.bottom - ev.clientY - half) / r.height) * 100); };
    const up = () => {
      el.classList.remove('drag');
      document.body.classList.remove('lv-drag', 'y');
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      if (last != null) { S.ws[axis] = last; save(); }
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
  });
  el.addEventListener('keydown', e => {
    const v = S.ws[axis], grow = axis === 'x' ? 'ArrowRight' : 'ArrowUp', shrink = axis === 'x' ? 'ArrowLeft' : 'ArrowDown';
    const n = e.key === grow ? v + 2 : e.key === shrink ? v - 2 : e.key === 'Home' ? s.min : e.key === 'End' ? s.max : e.key === 'Enter' ? s.def : null;
    if (n == null) return;
    e.preventDefault();
    setSplit(axis, n, true);
  });
  el.addEventListener('dblclick', () => setSplit(axis, s.def, true));
}

// ---------- submissions ----------
const SUB_MAX = 20; // per level, newest first
const VERDICT = { ac: ['ok', 'vAc', 'i-check'], wa: ['bad', 'vWa', 'i-close'], re: ['bad', 'vRe', 'i-close'], tle: ['warn', 'vTle', 'i-clock'], ole: ['warn', 'vOle', 'i-close'], ce: ['bad', 'vCe', 'i-close'] };
function recordSub(L, code, v, p) {
  const list = S.subs[L.k] || (S.subs[L.k] = []);
  list.unshift({ i: (list[0] ? list[0].i : 0) + 1, t: Date.now(), c: code, v, p, n: L.tests.length });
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
    (list.length ? `<p class="note">${t('subsNote', list.length, S.solved[L.k] || 0)}</p>` : '') + `</div>` +
    (!list.length ? `<div class="empty">${botSVG()}<p>${t('subsEmpty')}</p></div>` : `<ol class="subs">` + list.map((s, i) => {
      const [cls, key, icon] = VERDICT[s.v] || VERDICT.wa, isOpen = open.has(String(s.t));
      return `<li class="sub${isOpen ? ' open' : ''}" data-t="${s.t}"><button class="subrow" data-act="sub" data-i="${i}" aria-expanded="${isOpen}">` +
        `<b>#${s.i}</b><span class="vchip ${cls}"><svg class="i"><use href="#${icon}"/></svg>${t(key)}</span>` +
        `<span class="meta">${s.v === 'ce' ? '' : `<span>${t('testsOf', s.p, s.n)}</span>`}<time datetime="${new Date(s.t).toISOString()}">${ago(s.t)}</time></span>` +
        `<svg class="i chev"><use href="#i-back"/></svg></button>` +
        `<div class="subcode"${isOpen ? '' : ' hidden'}><pre class="codeblk">${preHTML(s.c.replace(/\n+$/, ''))}</pre>` +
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
  if (!s || judging) return;
  setCode(s.c, false);
  showDock('run');
  showOut(() => [`<span class="dim">${t('loadedSub')}</span>`, '']);
  if (ED.view) edFocus();
  Sound.pop();
}

// ---------- ways to solve the level ----------
const lockSVG = () => `<svg class="lockart" viewBox="0 0 140 150" aria-hidden="true"><path d="M40 66V46a30 30 0 0 1 60 0v20" fill="none" stroke="#1f2140" stroke-width="17" stroke-linecap="round"/>` +
  `<path d="M40 66V46a30 30 0 0 1 60 0v20" fill="none" stroke="#cfd4e4" stroke-width="8" stroke-linecap="round"/><rect x="18" y="62" width="104" height="80" rx="18" fill="#ffd23f" stroke="#1f2140" stroke-width="5"/>` +
  `<circle cx="70" cy="98" r="10" fill="#1f2140"/><rect x="65" y="100" width="10" height="22" rx="4" fill="#1f2140"/></svg>`;
// Each level's list of approaches, slowest first: { t, tv: titles; d, dv: explanations (HTML); c: code; o, ov: how the time grows; s: slow | ok | best }.
function solsOf(L) {
  if (typeof SOLX !== 'undefined' && SOLX[L.k]) { try { return JSON.parse(unpack(SOLX[L.k])); } catch (e) { /* fall through */ } }
  return typeof SOLS !== 'undefined' && SOLS[L.k] ? [{ t: 'One way to solve it', tv: 'Một cách giải', d: '', dv: '', c: unpack(SOLS[L.k]), o: '', s: 'best' }] : [];
}
let solsTok = 0;
async function renderSols() {
  const L = cur, box = $('#sols'), tok = ++solsTok;
  const head = note => `<div class="sechead"><h2>${t('solsTitle')}</h2>${note ? `<p class="note">${note}</p>` : ''}</div>`;
  if (!S.solved[L.k] && !S.peek[L.k]) {
    box.innerHTML = head() + `<div class="lockcard">${lockSVG()}<div><p><b>${t('solsLocked')}</b></p><p class="note">${t('solsLockedText')}</p>` +
      `<button class="btn sm" data-act="peek"><svg class="i"><use href="#i-spark"/></svg>${t('peek')}</button></div></div>`;
    return;
  }
  if (typeof SOLX === 'undefined') {
    box.innerHTML = head() + `<p class="note">${t('loading')}</p>`;
    try { await need('solutions'); } catch (e) { if (tok === solsTok) box.innerHTML = head() + `<p class="note">${t('loadFail')}</p>`; return; }
    if (tok !== solsTok || cur !== L || pane !== 'sols') return;
  }
  const list = solsOf(L), vi = LANG === 'vi';
  box.innerHTML = head(t('solsNote', list.length)) +
    (S.peek[L.k] && !S.solved[L.k] ? `<p class="warnline">${t('peeked')}</p>` : '') +
    list.map((a, i) => `<section class="appr"><h3><span class="num">${i + 1}</span><span>${esc(vi && a.tv || a.t)}</span>` +
      `<span class="speed ${a.s}">${t('speed_' + a.s)}</span>${a.o ? `<code class="big-o">${esc(vi && a.ov || a.o)}</code>` : ''}</h3>` +
      ((vi && a.dv) || a.d ? `<p>${vi && a.dv || a.d}</p>` : '') +
      `<p class="passline ${a.s === 'slow' ? 'slow' : 'ok'}"><svg class="i"><use href="#i-${a.s === 'slow' ? 'clock' : 'check'}"/></svg><span>${a.s === 'slow' ? t('solSlow') : t('solPass', L.tests.length)}</span></p>` +
      `<pre class="codeblk">${preHTML(a.c.replace(/\n+$/, ''))}</pre>` +
      `<button class="btn sm" data-act="trysol" data-i="${i}"><svg class="i"><use href="#i-play"/></svg>${t('trySol')}</button></section>`).join('');
}
function peek() {
  if (S.solved[cur.k]) return;
  S.peek[cur.k] = 1; save();
  Sound.pop();
  renderSols();
}
function trySol(i) {
  const a = solsOf(cur)[i];
  if (!a || judging) return;
  setCode(a.c, false);
  showDock('run');
  showOut(() => [`<span class="dim">${t('loadedSol', i + 1)}</span>`, '']);
  if (ED.view) edFocus();
  Sound.pop();
}

// ---------- re-attempt: the same level from a clean start ----------
function askRetry() {
  const L = cur;
  if (!L || judging) return;
  const c = openModal({ focus: '[data-yes]', html: closeX() + `<h2 id="mTitle">${t('retryTitle')}</h2><p>${t('retryText')}</p>` +
    `<div class="row"><button class="btn sm" data-no>${t('cancel')}</button>` +
    `<button class="btn sm sun" data-yes><svg class="i"><use href="#i-reset"/></svg>${t('retryYes')}</button></div>` });
  c.onclick = e => {
    if (e.target.closest('[data-no]')) { Sound.click(); closeModal(); }
    else if (e.target.closest('[data-yes]')) { closeModal(true); retry(L); }
  };
}
function retry(L) {
  if (cur !== L || judging) return;
  delete S.tries[L.k];
  delete S.hint[L.k];
  save();
  setCode(lt(L, 'code'), false); // Ctrl+Z still brings the old code back
  showPane('desc');
  renderProblem(L);
  resetJudge();
  showDock('run');
  showOut(() => [`<span class="dim">${t('retryOut')}</span>`, '']);
  toast(t('retryToast'));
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
  openModal({ wide: true, focus: '[data-close]', html: closeX() + `<h2 id="mTitle">${t('keysTitle')}</h2><p class="note">${t('keysNote')}</p>` +
    `<dl class="kbd-list">${rows.map(([k, d]) => `<dt>${kbd(k)}</dt><dd>${t(d)}</dd>`).join('')}` +
    `<dt><kbd>Esc</kbd> → <kbd>Tab</kbd></dt><dd>${t('kLeave')}</dd></dl>` });
}

// What the level page shows besides the puzzle: the submissions count, and the open side tab.
function renderSide() {
  subCount();
  if (pane === 'sols') renderSols();
  else if (pane === 'subs') renderSubs();
}
