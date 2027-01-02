// ===================== Debugger: step through the program, the way Thonny does =====================
// Debug runs the program once on the chosen case (PyMini.debug, in js/pymini.js, records every step it takes), then
// lets the player walk through those steps, forwards and back:
//   Step over (↓)   on to the next line here: a function this line calls runs in one go
//   Step into (→)   one small step: each part of an expression in turn, and into the functions it calls
//   Step out (↑)    on to where this function gives its value back
//   Resume (F8)     on to the next line with a breakpoint (click a line number for a red dot), or to the end
//   Back (←)        undo the last move. Restart goes to the first step, Stop ends debugging.
// The editor marks the line Python is on, with a box over the expression it is working out: int(input()) → int('3') → 3.
// A function call opens a window under the line that called it, with the function's own lines, box and variables.
// The Debug tab under the editor has the main program's variables (the ones that just changed light up), the input
// lines read so far and the output printed so far. DBG (declared in ui3.js) is the session, null when there is none.
const DBG_KEYS = { ArrowDown: 'over', ArrowRight: 'into', ArrowUp: 'out', ArrowLeft: 'back', F8: 'resume', F9: 'bp' };
let dbgHintAt = 0;

function dbgStart() {
  if (!cur || !ED.view) return;
  const code = edText();
  try { PyMini.compile(code); } catch (x) { runCode(); return; } // a syntax error: Run shows it, as always
  const n = Math.min(csel, cases.length - 1), input = normIn(cases[n] || '');
  let r;
  try { r = PyMini.debug(code, input); } catch (x) { toast(t('dbgFail')); return; }
  const starts = [0];
  for (let i = 0; i < r.src.length; i++) if (r.src[i] === '\n') starts.push(i + 1);
  // The error that ended the run, if one did: Resume and the other moves stop there, where its variables still are.
  let fatal = -1;
  if (r.status === 're') for (let i = r.steps.length - 1; i >= 0; i--) if (r.steps[i].k === 'x') { fatal = i; break; }
  DBG = {
    r, k: 0, last: -1, hist: [], caseNo: n, starts, lines: r.src.split('\n'), fatal,
    bp: new Set(edBpList(ED.view.state)), view: -1, open: new Set(), win: dbgWinEl(),
  };
  markLine(0);
  edReadOnly(true);
  dbgShowUI(true);
  dbgDraw(true);
  // one column (a phone): the buttons are at the bottom of the screen now; bring the step and the code into view
  if (ONE_COLUMN.matches) {
    requestAnimationFrame(() => $('#dbgMsg').scrollIntoView({ block: 'start', behavior: FX.reduce ? 'auto' : 'smooth' }));
  }
  Sound.run();
}
function dbgStop() {
  if (!DBG) return;
  DBG = null;
  edDebug(null);
  edReadOnly(false);
  dbgShowUI(false);
}
function dbgShowUI(on) {
  $('#dbgBar').hidden = !on;
  $('#dbgMsg').hidden = !on;
  $('#tab-dbg').hidden = !on;
  const b = $('#dbgBtn');
  b.classList.toggle('on', on);
  b.setAttribute('aria-pressed', on);
  document.body.classList.toggle('dbg', on);
  if (on) showDock('dbg', true); else if (dock === 'dbg') showDock('run');
}

// ---------- moving through the steps ----------
function dbgGo(kind) {
  const D = DBG;
  if (!D) return;
  const st = D.r.steps, k = D.k, end = st.length - 1;
  if (kind === 'back') {
    if (!D.hist.length) return;
    D.last = k; D.k = D.hist.pop(); D.view = -1;
    Sound.key(); dbgDraw(true);
    return;
  }
  if (kind === 'restart') {
    if (!k) return;
    D.last = -1; D.k = 0; D.hist = []; D.view = -1;
    Sound.pop(); dbgDraw(true);
    return;
  }
  if (kind === 'stop') { Sound.click(); dbgStop(); return; }
  if (k >= end) return;
  const depth = i => st[i].fr.length;
  const top = i => st[i].fr[st[i].fr.length - 1];
  const bpHit = i => st[i].k === 's' && D.bp.has(top(i).ln);
  const d = depth(k);
  if (kind === 'out' && d < 2) return; // the main program: nothing to step out of (the button is off too)
  let j = k + 1;
  if (kind === 'over') {
    // the next line in this function (or the main program), its value given back to the caller, or a breakpoint
    for (; j < end; j++) {
      const dj = depth(j);
      if (dj < d || (dj === d && st[j].k !== 'e') || bpHit(j) || j === D.fatal) break;
    }
  } else if (kind === 'out') {
    for (; j < end; j++) if (depth(j) < d || bpHit(j) || j === D.fatal) break;
  } else if (kind === 'resume') {
    for (; j < end; j++) if (bpHit(j) || j === D.fatal) break;
  }
  D.hist.push(k);
  if (D.hist.length > 1000) D.hist.shift();
  D.last = k; D.k = j; D.view = -1;
  if (st[j].k === 'x' || (j === end && D.r.status !== 'ok')) Sound.error(); else if (j === end) Sound.pop(); else Sound.key();
  dbgDraw(true);
}
function dbgToggleBp() {
  const D = DBG, s = D.r.steps[D.k], f = s.fr[s.fr.length - 1];
  if (f.ln > 0 && f.ln <= ED.view.state.doc.lines) edBpAt(ED.view, ED.view.state.doc.line(f.ln).from);
}
// The breakpoints changed (a click on a line number, F9): Resume uses the new ones.
function dbgBpChanged(lines) {
  if (!DBG) return;
  DBG.bp = new Set(lines);
  dbgDraw(false);
}

// ---------- where things are: offsets in the program as Python read it, and in the editor ----------
// Python reads tabs outside strings as 4 spaces (see tidySource in py2.js); the editor still has the tabs.
function dbgLine(p) {
  const st = DBG.starts;
  let lo = 0, hi = st.length - 1;
  while (lo < hi) { const m = (lo + hi + 1) >> 1; if (st[m] <= p) lo = m; else hi = m - 1; }
  return lo + 1;
}
function dbgPos(p) {
  const doc = ED.view.state.doc, n = dbgLine(p), L = doc.line(Math.min(n, doc.lines)), from = DBG.starts[n - 1], c = p - from;
  let col = 0, i = 0;
  while (i < L.text.length && col < c) { col += L.text[i] === '\t' && DBG.r.src[from + col] !== '\t' ? 4 : 1; i++; }
  return L.from + i;
}

// ---------- drawing a step ----------
const dbgSay = (key, args) => {
  const x = (TX[LANG].dbg || {})[key] ?? TX.en.dbg[key];
  const ea = a => (typeof a === 'string' ? esc(a) : Array.isArray(a) ? a.map(ea) : a);
  return typeof x === 'function' ? x(...args.map(ea)) : x || '';
};
const dbgSegs = seg => seg.map(([text, k]) => (k ? `<span class="dv${k === 2 ? ' dh' : ''}">${highlight(text)}</span>` : highlight(text))).join('');
function dbgDraw(scroll) {
  const D = DBG, r = D.r, st = r.steps, s = st[D.k], prev = D.last >= 0 ? st[D.last] : null;
  const f0 = s.fr[0], deep = s.fr.length > 1, end = s.k === 'end', bad = s.k === 'x' || (end && r.status !== 'ok');
  // the editor: the main program's line, its box and the lines it skipped, and the window of the function it is in
  const lines = [];
  if (f0.sk) for (let n = f0.sk[0]; n <= f0.sk[1]; n++) lines.push([n, 'cm-dbgSkip']);
  const on = f0.ln > 0 && !(end && r.status === 'ok') ? f0.ln : 0;
  if (on) lines.push([on, deep ? 'cm-dbgWait' : bad ? 'cm-dbgErr' : 'cm-dbgLine']);
  const box = f0.box ? { from: dbgPos(f0.box.p), to: dbgPos(f0.box.q), html: dbgSegs(f0.box.seg) } : null;
  let win = null;
  if (deep) {
    dbgWin(s, prev);
    win = { line: f0.box ? dbgLine(f0.box.q - 1) : f0.ln, el: D.win };
  }
  edDebug({ lines, at: on, box, win });
  if (deep) ED.view.requestMeasure();
  // what happened, in words
  const msg = $('#dbgMsg');
  let html = s.m.map(([key, ...a]) => dbgSay(key, a)).join(' ');
  if (!D.k) html = dbgSay('first', [D.caseNo + 1]) + ' ' + html;
  if (end && r.status === 're' && r.error) { const tip = t('errTips')[r.error.type]; if (tip) html += ` <span class="dtip">${tip}</span>`; }
  msg.className = 'dmsg' + (bad ? ' x' : end ? ' done' : '');
  msg.innerHTML = `<svg class="i"><use href="#${bad ? 'i-close' : end ? 'i-check' : 'i-bug'}"/></svg><span>${html}</span>`;
  // the buttons
  const last = st.length - 1;
  for (const b of $$('#dbgBar [data-dbg]')) {
    const a = b.dataset.dbg;
    b.disabled = a === 'back' ? !D.hist.length : a === 'restart' ? !D.k : a === 'stop' ? false : a === 'out' ? D.k >= last || !deep : D.k >= last;
  }
  $('#dbgCount').textContent = t('dbgCount', D.k + 1, st.length);
  dbgDock(s, prev);
  if (scroll) dbgScroll(deep ? win.line : on);
}
// Bring the line Python is on into view: in the editor, or in the window of the function it is in.
function dbgScroll(n) {
  if (n > 0) edShowLine(n);
  requestAnimationFrame(() => {
    if (!DBG || !ED.view) return;
    const el = DBG.r.steps[DBG.k].fr.length > 1 ? DBG.win.querySelector('.dl.on, .dl.err, .dl.wait') : ED.view.dom.querySelector('.cm-dbgLine, .cm-dbgErr');
    const box = ED.view.scrollDOM;
    if (!el) return;
    const a = el.getBoundingClientRect(), b = box.getBoundingClientRect(), m = 30;
    if (a.top < b.top + m) box.scrollTop -= b.top + m - a.top;
    else if (a.bottom > b.bottom - m) box.scrollTop += Math.min(a.bottom - (b.bottom - m), a.top - (b.top + m));
  });
}

// ---------- the window of a function call ----------
// A block in the editor, under the line that called the function: an outer element with room around the window (the
// editor measures blocks by their box, so no margins) and the window itself.
function dbgWinEl() {
  const el = document.createElement('div');
  el.className = 'dwrap';
  el.innerHTML = '<div class="dwin" role="group"></div>';
  el.addEventListener('mousedown', e => { if (e.target.closest('button, [data-ln]')) e.preventDefault(); });
  el.addEventListener('click', e => {
    if (!DBG) return;
    const f = e.target.closest('[data-fr]');
    if (f) { Sound.click(); DBG.view = +f.dataset.fr; dbgDraw(false); return; }
    const x = e.target.closest('[data-vx]');
    if (x) { dbgOpen(x.dataset.vx); return; }
    const ln = e.target.closest('[data-ln]');
    if (ln && +ln.dataset.ln <= ED.view.state.doc.lines) edBpAt(ED.view, ED.view.state.doc.line(+ln.dataset.ln).from);
  });
  return el;
}
function dbgWin(s, prev) {
  const D = DBG, depth = s.fr.length, i = D.view > 0 && D.view < depth ? D.view : depth - 1, f = s.fr[i];
  const pf = prev ? prev.fr.find(x => x.id === f.id) : null;
  // The calls on the way here, when there is more than one: click one to see where it is.
  let crumbs = '';
  if (depth > 2) {
    const all = s.fr.slice(1).map((x, j) => ({ x, d: j + 1 }));
    const some = all.length > 6 ? [...all.slice(0, 2), null, ...all.slice(-3)] : all;
    crumbs = `<div class="dwc">${some.map(c => (c ? `<button data-fr="${c.d}"${c.d === i ? ' class="on" aria-current="true"' : ''}>${esc(c.x.t)}</button>` : '<span>…</span>')).join('<span class="sep">›</span>')}</div>`;
  }
  const state = i < depth - 1 ? 'wait' : s.k === 'x' ? 'err' : 'on';
  const vars = f.v.length ? dbgVars(f.v, pf ? pf.v : prev ? [] : null, 'f' + f.id) : `<p class="dnone">${t('dbgNoLocals')}</p>`;
  const w = D.win.firstChild;
  w.innerHTML = `<div class="dwh"><svg class="i"><use href="#i-code"/></svg><span class="dwt">${esc(f.t)}</span>` +
    (depth > 2 ? `<span class="dwd">${t('dbgDeep', i, depth - 1)}</span>` : '') + '</div>' + crumbs +
    `<div class="dwcode">${dbgCode(f, state)}</div><div class="dwv"><h4>${t('dbgLocals')}</h4><div class="vtab">${vars}</div></div>`;
  w.setAttribute('aria-label', t('dbgWinAria', f.t));
}
// A function's lines, with the line it is on, its box and the lines it skipped.
function dbgCode(f, state) {
  const D = DBG, src = D.r.src, L = D.lines;
  let h = '';
  for (let n = f.a; n <= f.b && n <= L.length; n++) {
    let html, m = n;
    if (f.box && dbgLine(f.box.p) === n) {
      m = Math.max(n, dbgLine(f.box.q - 1));
      const end = D.starts[m - 1] + L[m - 1].length;
      html = highlight(src.slice(D.starts[n - 1], f.box.p)) + `<span class="cm-dbgBox">${dbgSegs(f.box.seg)}</span>` + highlight(src.slice(f.box.q, end));
    } else html = highlight(L[n - 1]);
    const c = n === f.ln ? state : f.sk && n >= f.sk[0] && n <= f.sk[1] ? 'skip' : '';
    h += `<div class="dl${c ? ' ' + c : ''}"><i data-ln="${n}"${D.bp.has(n) ? ' class="bp"' : ''} title="${esc(t('bpTitle'))}">${n}</i><span>${html || ' '}</span></div>`;
    n = m;
  }
  return h;
}

// ---------- variables ----------
// vars: [[name, view]]; old: the same list at the step shown before (null: nothing to compare with). A view is
// { t: type, r: value, n: how many items, c: [[key, view]] some of them }; one that did not change is the same object.
const DBG_DIM = new Set(['function', 'type', 'module', 'builtin_function_or_method', 'method']);
function dbgVars(vars, old, fid, lv = 0, path = '') {
  const was = old ? new Map(old) : null;
  let h = '';
  for (const [name, v] of vars) {
    const key = fid + path + '/' + name, open = DBG.open.has(key), pv = was ? was.get(name) : undefined;
    // A changed list or dict gets new views of all its items, so an item counts as changed only if what it shows changed.
    const ch = !was ? '' : pv === undefined ? ' new' : pv !== v && (!lv || pv.t !== v.t || pv.r !== v.r || pv.n !== v.n) ? ' chg' : '';
    const kids = v.c && v.c.length;
    const before = ch === ' chg' && pv.r.length + v.r.length < 46 && !pv.c && !v.c ? `<s>${highlight(pv.r)}</s> → ` : '';
    h += `<div class="vrow${ch}${DBG_DIM.has(v.t) ? ' fn' : ''}" style="--lv:${lv}"><span class="vname">` +
      (kids ? `<button class="vx" data-vx="${esc(key)}" aria-expanded="${open}" aria-label="${esc(t(open ? 'dbgHide' : 'dbgShow', name))}">${wIcon('i-play')}</button>` : '<span class="vx"></span>') +
      `<span class="vn">${esc(name)}</span></span><span class="vv">${before}${highlight(v.r)}</span>` +
      `<span class="vt">${esc(v.t)}${v.n !== undefined ? ` · ${v.n}` : ''}</span></div>`;
    if (kids && open) h += dbgVars(v.c, ch === ' chg' && pv.c ? pv.c : null, fid, lv + 1, path + '/' + name);
  }
  return h;
}
function dbgOpen(key) {
  const D = DBG;
  if (D.open.has(key)) D.open.delete(key); else D.open.add(key);
  Sound.click();
  dbgDraw(false);
}

// ---------- the Debug tab: variables, input and output ----------
function dbgDock(s, prev) {
  const D = DBG, f0 = s.fr[0], top = s.fr[s.fr.length - 1];
  $('#dbgVars').innerHTML = (f0.v.length ? dbgVars(f0.v, prev ? prev.fr[0].v : null, 'g') : `<p class="dnone">${t('dbgNoVars')}</p>`) +
    (s.fr.length > 1 ? `<p class="dnote">${t('dbgInside', esc(top.t))}</p>` : '');
  const lines = D.r.lines;
  $('#dbgCase').textContent = t('caseN', D.caseNo + 1);
  $('#dbgIn').innerHTML = !lines.length ? `<span class="dim">${t('dbgNoInput')}</span>`
    : lines.map((x, i) => `<div class="${i < s.i ? 'read' : i === s.i ? 'next' : ''}">${esc(x) || ' '}</div>`).join('');
  const out = D.r.stdout.slice(0, s.o), from = prev && D.last < D.k && prev.o < s.o ? prev.o : out.length;
  $('#dbgOut').innerHTML = !out ? `<span class="dim">${t(s.k === 'end' ? 'dbgNoOutEnd' : 'dbgNoOut')}</span>`
    : esc(out.slice(0, from)) + (from < out.length ? `<mark class="new">${esc(out.slice(from))}</mark>` : '');
}

// ---------- keys, and clicks on the locked code ----------
document.addEventListener('keydown', e => {
  if (!DBG || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || !$('#modal').hidden) return;
  const el = e.target;
  if (el.closest && el.closest('input, textarea, select, [contenteditable="true"], #lpane, [role=tablist]')) return;
  const k = DBG_KEYS[e.key];
  if (!k) {
    if (e.key.length === 1 && !(el.closest && el.closest('button, a'))) dbgHint();
    return;
  }
  e.preventDefault();
  if (k === 'bp') dbgToggleBp(); else dbgGo(k);
});
$('#edHost').addEventListener('pointerdown', e => {
  if (DBG && e.target.closest('.cm-content') && !e.target.closest('.dwin')) dbgHint();
});
function dbgHint() {
  if (Date.now() - dbgHintAt < 4000) return;
  dbgHintAt = Date.now();
  toast(t('dbgLocked'), t('dbgStop'), () => { if (DBG) dbgStop(); }, 'i-stop');
}
