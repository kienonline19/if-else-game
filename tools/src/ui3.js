
// ===================== Test cases & Run =====================
// The Try it tab holds test cases, as on coding sites: Case 1, Case 2… start as the puzzle's examples. The player can
// change any of them, add more (+) and remove some (×). Run runs the program on every case and marks each one right,
// wrong or crashed, next to the output it should print. When a case's input is an example's, that example's output is
// the right one; for any other input Bit's correct program (SOLS, from the level's script) works it out, without showing its code.
// For a practice problem (cur.x), ex.js says how answers are compared and works out the right ones.
const normIn = s => { s = String(s).replace(/\r\n?/g, '\n'); return !s || s.endsWith('\n') ? s : s + '\n'; };
const words = s => String(s).trim().split(/\s+/).join(' ');
// Spaces and line ends do not matter, but in a level about rows (lines: a flag, a frame, a table) each row has a line of its own.
const rows = s => String(s).trim().split(/\r?\n/).map(words);
const sameOut = (a, b, lines) => lines ? rows(a).join('\n') === rows(b).join('\n') : words(a) === words(b);
const pickIdx = a => (Math.random() * a.length) | 0;
function explain(r) {
  const x = !!(cur && cur.x);
  if (r.status === 'tle') return { title: t('tooSlow'), msg: t('tooSlowMsg'), tip: t(x ? 'xSlowTip' : 'tooSlowTip') };
  if (r.status === 'ole') return { title: t('tooMuch'), msg: t('tooMuchMsg'), tip: t('tooMuchTip') };
  const e = r.error || {};
  return { title: t('errTitle', e.type || 'Error', e.line), msg: e.msg || '', tip: (x && t('xTips')[e.type]) || (!x && cur && e.type === 'ValueError' && isRow(cur) ? t('rowTip') : t('errTips')[e.type]) || '' };
}
// The Python interpreter (js/pymini.js) loads after the map. Run and Submit wait for it the first time.
const havePy = () => typeof PyMini !== 'undefined' ? Promise.resolve() : need('pymini');
const MAX_CASES = 8;
// cases: the inputs, as typed. csel: the case on show. runs[i]: what case i did in the latest Run: null when its input
// changed since, undefined when it is new. runSum: the latest Run's verdict and time. runMsg: a note for the output box until
// the next Run (after Reset, say). refOut: the answers Bit's program worked out, by input. running: a Run is going on.
let cases = [], csel = 0, runs = [], runSum = null, runMsg = null, running = false;
const refOut = new Map();
const inKey = s => cur.x ? normIn(s) : normIn(s).trim(); // some problems are about text, where every space counts
const exampleInputs = () => samples.map(tc => tc.i.replace(/\n$/, ''));
// What case s should print: { o } (the right output), { err: true } (nothing: it must stop with an error), { bad: true }
// (Bit's program takes too long), or null (not worked out yet).
// The page has the answers of the examples and the wrong inputs, and of nearly all tests of a practice problem.
const caseTest = s => { const key = inKey(s); return (cur.x ? cur.tests : cur.tests.filter(tc => tc.s || tc.e)).find(tc => tc.i !== null && inKey(tc.i) === key); }; // the test with this input
function expected(s) {
  const key = inKey(s), tc = caseTest(s);
  return tc && tc.e ? { err: true } : tc && tc.o !== null ? { o: tc.o } : refOut.get(key) || null;
}
async function workOut(L, s) {
  const key = inKey(s), turn = pyTurn;
  if (expected(s)) return;
  let e = { bad: true };
  if (L.x) e = await exAnswer(L, key);
  else if (SOLS[L.k]) {
    const r = await pyRun(unpack(SOLS[L.k]), normIn(s), 1000);
    if (r && r.status === 'ok') e = { o: r.stdout.replace(/\n+$/, '') };
    else if (r && r.status === 're') e = { err: true }; // int(), // and % stop it on a wrong input
  }
  if (turn === pyTurn) refOut.set(key, e);
}
// Does a level have a line with several numbers? Then its texts about wrong input speak of that line, too.
const isRow = L => L.tests.some(tc => tc.s && / /.test(tc.i.trim()));
// Why a run is wrong that should have stopped with an error (HTML). tc: the test with this input, if there is one.
const whyWrong = (L, tc, r) => [t('whyBad', r.status !== 'ok' ? t('gotErr', esc(explain(r).title)) : r.stdout.trim() ? t('gotOut') : t('gotNone')),
  (tc && (L.x ? t('xWhyBads')[tc.c] : t('whyBads', isRow(L))[tc.c])) || ''].join(' ');
// Did a run on input s do the right thing? e: what expected(s) says.
const runRight = (L, s, r, e) => e.err ? r.status === 're'
  : r.status === 'ok' && (L.x ? exRight(L, normIn(s), r.stdout, e.o) : sameOut(r.stdout, e.o, L.lines));
// While a program runs or is judged, the buttons that would change it wait.
const busy = () => judging || running;
function setBusy(what) {
  running = what === 'run'; judging = what === 'judge';
  for (const s of ['#runBtn', '#submitBtn', '#resetBtn', '#dbgBtn']) $(s).disabled = !!what;
}
function initCases() {
  cases = exampleInputs();
  csel = 0; runs = []; runSum = null; runMsg = null; refOut.clear();
  drawCases();
}
// A note in the output box, for instance after the code was swapped: the results of the last Run no longer apply.
function setRunMsg(fn) { runs = []; runSum = null; runMsg = fn; drawCases(); }
const dim = s => `<span class="dim">${s}</span>`;
// The row of cases with a dot for each result, the verdict, then the chosen case (keepInput: the player is typing in it).
function drawCases(keepInput) {
  if (!cur) return;
  const n = cases.length, ex = exampleInputs(), edited = n !== ex.length || cases.some((c, i) => c !== ex[i]);
  const icon = (id, cls = '') => `<svg class="i${cls}"><use href="#${id}"/></svg>`;
  $('#cases').innerHTML = cases.map((c, i) => {
    const x = runs[i], dot = !x ? '' : x.skip ? 'skip' : x.ok === true ? 'ok' : x.ok === false ? 'bad' : 'none';
    const b = `<button class="case${i === csel ? ' on' : ''}" data-c="${i}" aria-pressed="${i === csel}">` +
      `${dot ? `<i class="cdot ${dot}"></i>` : ''}${t('caseN', i + 1)}</button>`;
    return n < 2 ? b : `<span class="cwrap">${b}<button class="cdel" data-cdel="${i}" aria-label="${esc(t('delCase', i + 1))}" title="${esc(t('delCase', i + 1))}">${icon('i-close')}</button></span>`;
  }).join('') +
    (n < MAX_CASES ? `<button class="cbtn" data-cadd aria-label="${esc(t('addCase'))}" title="${esc(t('addCase'))}">${icon('i-plus')}</button>` : '') +
    (edited ? `<button class="cbtn" data-creset aria-label="${esc(t('resetCases'))}" title="${esc(t('resetCases'))}">${icon('i-reset')}</button>` : '');
  const sum = $('#runSum');
  if (!runSum) { sum.className = 'rsum'; sum.innerHTML = ''; }
  else {
    const [cls, key, ic] = runSum.v === 'done' ? ['', 'runDone', 'i-check'] : VERDICT[runSum.v];
    sum.className = 'rsum ' + cls;
    sum.innerHTML = icon(ic) + `<span>${t(key)}</span>` + (runSum.ms != null ? `<small>${t('ms', runSum.ms)}</small>` : '');
  }
  if (!keepInput) $('#stdin').value = cases[csel];
  drawCase();
}
function drawCase() {
  const s = cases[csel], e = expected(s), x = runs[csel], r = x && !x.skip ? x.r : null;
  const d = r && r.status === 'ok' && e && e.o != null && x.ok === false ? (cur.x ? exDiagnose(cur, { i: normIn(s), o: e.o }, r.stdout) : diagnose(r.stdout, e.o, cur.lines)) : null;
  $('#expOut').innerHTML = !e ? dim(t('expRun')) : e.bad ? dim(t(cur.x ? 'xExpBad' : 'expBad')) : e.err ? `<span class="err">${t('expErr')}</span>\n${dim(t('expErrNote'))}` : e.o ? markWord(e.o, d ? d.at : -1, 'ok') : dim(t('nothing'));
  let out, note = '';
  if (!x) out = dim(runMsg ? runMsg() : x === null && runSum ? t('caseStale') : t('pressRun'));
  else if (x.skip) out = dim(t('caseSkipped'));
  else if (r.status === 'ok') {
    const mine = r.stdout.replace(/\n$/, '');
    out = mine ? markWord(mine, d ? d.at : -1, '') : dim(t('printedNothing'));
    if (r.inputLeft > 0) out += '\n' + dim(t('inputLeft', r.inputLeft));
    const wrong = d ? d.msg : e && e.err ? whyWrong(cur, caseTest(s), r) : '';
    if (wrong) note = `<div class="diag"><svg class="i"><use href="#i-close"/></svg><span>${wrong}</span></div>`;
  } else {
    const xp = explain(r);
    out = (r.stdout ? esc(r.stdout.replace(/\n$/, '')) + '\n' : '') + `<span class="err">${esc(xp.title)} ${esc(xp.msg)}</span>`;
    note = e && e.err ? (x.ok ? `<p class="note">${t('errRight', esc(r.error.type), esc(r.error.msg))}</p>`
      : `<div class="diag"><svg class="i"><use href="#i-close"/></svg><span>${whyWrong(cur, caseTest(s), r)}</span></div>`) : tipHTML(xp.tip);
  }
  if (r && r.usedPrompt) note += tipHTML(t('promptTip'));
  if (!note && x && runSum && runSum.v === 'ac') note = `<p class="note">${t('allCasesPass', cur.tests.length)}</p>`;
  $('#console').innerHTML = out;
  $('#runNote').innerHTML = note;
}
function selectCase(i) {
  if (i === csel || cases[i] == null) return;
  csel = i;
  drawCases();
}
function addCase() {
  if (cases.length >= MAX_CASES) return;
  cases.push(cases[csel]);
  runs.length = cases.length; // the new case has not run
  csel = cases.length - 1;
  drawCases();
  $('#stdin').focus();
}
function delCase(i) {
  if (cases.length < 2 || cases[i] == null) return;
  cases.splice(i, 1); runs.splice(i, 1);
  if (i < csel || csel >= cases.length) csel = Math.max(0, csel - 1);
  drawCases();
  const b = $(`#cases [data-c="${csel}"]`);
  if (b) b.focus();
}
function resetCases() {
  cases = exampleInputs(); csel = 0; runs = []; runSum = null;
  drawCases();
}
function editCase() {
  cases[csel] = $('#stdin').value;
  runs[csel] = null;
  drawCases(true);
}
async function runCode() {
  if (!cur || busy()) return;
  dbgEnd();
  const L = cur, turn = pyTurn, gone = () => turn !== pyTurn; // the player left meanwhile
  if (typeof PyMini === 'undefined') { try { await havePy(); } catch (e) { toast(t('loadFail')); return; } }
  if (gone() || busy()) return;
  Sound.run();
  showDock('run', true);
  markLine(0);
  const src = edText(), list = cases.slice(), res = [];
  let ce = null, ms = 0, slow = false;
  try { PyMini.compile(src); }
  catch (x) { ce = { status: 'ce', stdout: '', error: { type: x.pyType || 'SyntaxError', msg: x.message, line: x.line || 0 } }; }
  setBusy('run');
  const say = setTimeout(() => { runs = []; runSum = null; runMsg = () => t('running'); drawCases(true); }, 150);
  for (const s of list) {
    await workOut(L, s);
    if (ce) { res.push({ r: ce, ok: false }); continue; }
    if (slow) { res.push({ skip: true, ok: null }); continue; } // one case ran out of time: the next ones would too
    const r = await pyRun(src, normIn(s));
    if (!r) break;
    const e = expected(s);
    ms += r.ms;
    if (r.status === 'tle') slow = true;
    // An input without a right answer (Bit's program takes too long on it, too) is shown but not judged.
    res.push({ r, ok: !e || e.bad ? null : runRight(L, s, r, e) });
  }
  clearTimeout(say);
  if (gone()) return;
  setBusy('');
  runs = cases.map((s, i) => s === list[i] ? res[i] : null); // an input may have changed meanwhile
  const bad = runs.findIndex(x => x && x.ok === false);
  const v = bad >= 0 ? (runs[bad].r.status === 'ok' ? 'wa' : runs[bad].r.status) : runs.some(x => x && x.ok) ? 'ac' : 'done';
  runSum = { v, ms: ce ? null : Math.max(1, Math.round(ms)) };
  runMsg = null;
  if (bad >= 0) csel = bad; // show the first case that went wrong
  drawCases();
  const err = bad >= 0 && runs[bad].r.error;
  if (err && err.line) markLine(err.line);
  if (v === 'ac') Sound.pass(10); else if (v === 'wa') Sound.fail(); else if (v !== 'done') Sound.error();
  seeDock();
}
// On a phone the results are below the code: bring them into view, once the editor has scrolled to a line with an error (it does
// so in the next frame).
const ONE_COLUMN = matchMedia('(max-width:899px),(max-height:559px)');
const seeDock = () => { if (ONE_COLUMN.matches) requestAnimationFrame(() => $('#dock').scrollIntoView({ block: 'nearest', behavior: FX.reduce ? 'auto' : 'smooth' })); };

// ===================== Debug =====================
// Debug steps through the program on the chosen case (dbg.js, which loads with the code editor in js/editor.js).
// DBG is the debugger's session, null when there is none. Running, submitting or changing the code ends it.
let DBG = null;
const dbgEnd = () => { if (DBG) dbgStop(); };
async function debugCode() {
  if (!cur || busy()) return;
  if (DBG) { Sound.click(); dbgStop(); return; } // the Debug button ends a session too
  const L = cur;
  try { await havePy(); await loadEditor(); } catch (e) { toast(t('loadFail')); return; }
  if (cur !== L || busy() || DBG || $('#levelView').hidden) return;
  dbgStart();
}

// ===================== Judge =====================
// results[k] = { r, ok } once test k has run in the latest submission; shownK is the test on display.
// The judge keeps what it shows as functions of the language, so switching languages redraws it.
let judging = false, results = [], shownK = -1, summary = null, judgeView = 'idle', lastCompile = null, judgeTitle = () => '';
const dotEls = () => $$('#dots .dot');
const testName = (L, k) => L.tests[k].s ? t('exampleN', samples.indexOf(L.tests[k]) + 1) : L.tests[k].c === 'long' ? t('xLongest') : t('testN', k + 1);
// Beside the title: how many tests are right, once all of them ran.
function setJudgeTitle(fn) {
  judgeTitle = fn; $('#judgeTitle').textContent = fn();
  $('#judgeCount').textContent = !judging && judgeView === 'test' ? t('countOf', results.filter(x => x && x.ok).length, results.length) : '';
}
function dotLabel(L, k) {
  const x = results[k], d = dotEls()[k];
  const name = testName(L, k);
  return !x ? (d && d.classList.contains('skip') ? t('dotSkipped', name) : name) : x.ok ? t('dotPassed', name) : t('dotFailed', name);
}
// A level opened, or began again: nothing of the one before runs on.
function resetJudge() {
  pyStop();
  setBusy('');
  idleJudge();
}
function idleJudge() {
  results = []; shownK = -1; summary = null; judgeView = 'idle';
  judgeChip(null);
  mood($('#judgeBot'), null);
  setJudgeTitle(() => S.solved[cur.k] ? t('solvedAgain') : t('ready'));
  $('#dots').innerHTML = cur.tests.map((tc, k) =>
    `<button class="dot${tc.s ? ' sample' : ''}" data-k="${k}" disabled aria-label="${esc(testName(cur, k))}">${k + 1}</button>`).join('');
  const v = $('#verdict');
  v.className = '';
  v.innerHTML = `<p class="note" style="margin:0">${t(cur.x ? 'xJudgeNote' : 'judgeNote', cur.tests.length)}</p>`;
}
async function submit() {
  if (!cur || busy()) return;
  dbgEnd();
  setBusy('judge');
  const L = cur, tests = L.tests, src = edText(), turn = pyTurn, gone = () => turn !== pyTurn; // the player left, or began again
  if (L.x) xRun = null;
  showDock('judge', true);
  judgeChip('run', '…');
  if (typeof PyMini === 'undefined') {
    try { await havePy(); } catch (e) { if (!gone()) { setBusy(''); judgeChip(null); toast(t('loadFail')); } return; }
    if (gone()) return;
  }
  mood($('#judgeBot'), 'wow');
  setJudgeTitle(() => t('checking'));
  const v = $('#verdict'); v.className = ''; v.innerHTML = '';
  results = tests.map(() => null); shownK = -1; summary = null; judgeView = 'running';
  const dots = dotEls();
  dots.forEach((d, k) => { d.className = 'dot' + (tests[k].s ? ' sample' : ''); d.disabled = true; d.setAttribute('aria-label', testName(L, k)); });
  seeDock();
  Sound.run();
  try { PyMini.compile(src); }
  catch (x) {
    setBusy('');
    recordSub(L, src, 'ce', 0);
    showCompileError({ status: 'ce', stdout: '', error: { type: x.pyType || 'SyntaxError', msg: x.message, line: x.line || 0 } });
    seeDock();
    return;
  }
  // One circle after the other: the pauses are only for the eye.
  const delay = Math.max(40, Math.min(130, 2000 / tests.length)), pause = () => sleep(FX.reduce ? 0 : firstBad < 0 ? delay : 25);
  let firstBad = -1, ms = 0;
  for (let k = 0; k < tests.length; k++) {
    dots[k].classList.add('run');
    await pause();
    if (gone()) return;
    const tc = L.x ? await exTest(L, tests[k]) : tests[k], r = await pyRun(src, L.x ? exStdin(tc.i) : tc.i);
    if (gone()) return;
    const ok = L.x ? exPassed(L, tc, r) : tc.e ? r.status === 're' : r.status === 'ok' && sameOut(r.stdout, tc.o, L.lines);
    ms += r.ms;
    results[k] = { r, ok };
    dots[k].classList.remove('run');
    dots[k].classList.add(ok ? 'ok' : 'bad');
    dots[k].setAttribute('aria-label', dotLabel(L, k));
    dots[k].disabled = false;
    if (ok) { if (firstBad < 0) Sound.pass(Math.round((k * 10) / Math.max(1, tests.length - 1))); continue; }
    if (firstBad < 0) {
      // Show the first failing test right away, while the judge checks the rest.
      firstBad = k;
      summary = () => t('checkingOthers');
      judgeView = 'test';
      showTest(k);
      mood($('#judgeBot'), 'sad');
      if (r.status === 'ok') Sound.fail(); else Sound.error();
      FX.shake($('#dockJudge'));
    }
    if (r.status === 'tle') {
      for (let j = k + 1; j < tests.length; j++) { dots[j].classList.add('skip'); dots[j].setAttribute('aria-label', t('dotSkipped', testName(L, j))); }
      break;
    }
  }
  setBusy('');
  const passed = results.filter(x => x && x.ok).length, bad = results[firstBad];
  // A program that should have stopped with an error gave a wrong answer.
  recordSub(L, src, firstBad < 0 ? 'ac' : bad.r.status === 'ok' || tests[firstBad].e ? 'wa' : bad.r.status, passed, L.x && firstBad < 0 ? ms : null);
  if (firstBad < 0) { judgeChip('ok'); if (L.x) passProblem(L, src, ms); else showPass(L); }
  else { judgeChip('bad', String(tests.length - passed)); finishFail(L, firstBad); }
  seeDock(); // the result is taller now
  // The player may have gone back to the levels or the problems meanwhile.
  if (S.view === 'map') renderMap(); else if (S.view === 'list') xDraw();
}
function finishFail(L, firstBad) {
  S.tries[L.k] = (S.tries[L.k] || 0) + 1; save();
  const ran = results.filter(Boolean), passed = ran.filter(x => x.ok).length, total = L.tests.length;
  const bad = results.map((x, k) => (x && !x.ok ? k + 1 : 0)).filter(Boolean);
  const skipped = total - ran.length;
  summary = () => (!passed ? t('noPass') + (skipped ? t('skipText', skipped) : '')
    : t('passedOf', passed, total) + t('failedList', bad) + (skipped ? t('skipText', skipped) : '')) + t('clickCircle');
  judgeView = 'test';
  const i = pickIdx(TX.en.soClose);
  setJudgeTitle(() => passed ? t('soClose')[i] : t('findBug'));
  showTest(shownK >= 0 ? shownK : firstBad);
}
function showCompileError(r) {
  lastCompile = r; judgeView = 'compile';
  mood($('#judgeBot'), 'sad');
  setJudgeTitle(() => t('typo'));
  renderCompile(r);
  markLine(r.error.line);
  judgeChip('bad', '!');
  Sound.error();
  FX.shake($('#dockJudge'));
}
function renderCompile(r) {
  const x = explain(r), v = $('#verdict');
  v.className = 'verdict bad';
  v.innerHTML = `<b>${t('cantRead')}</b><p style="margin:.375rem 0 0">${esc(x.title)} ${esc(x.msg)}</p>` + tipHTML(x.tip) +
    `<p class="sum">${t('noTestsRan')}</p>`;
}
const tipHTML = x => x ? `<div class="tip"><svg class="i"><use href="#i-bulb"/></svg><span>${x}</span></div>` : '';

// Mark word number `at` (counting words, not spaces) of a text.
function markWord(txt, at, cls) {
  if (at < 0) return esc(txt);
  let n = -1;
  return txt.split(/(\s+)/).map(p => {
    if (!p || /^\s+$/.test(p)) return esc(p);
    n++;
    return n === at ? `<mark class="${cls}">${esc(p)}</mark>` : esc(p);
  }).join('');
}
// The input, the right answer and the program's: at is the word that is different, x the error that stopped the program.
function diffHTML(tc, out, at, x) {
  const box = (lab, html) => `<div>${lab}<pre>${html}</pre></div>`, none = `<i>${t('nothing')}</i>`;
  const mine = out.replace(/\n$/, ''), error = x ? `<span class="xerr">${esc(x.title)} ${esc(x.msg)}</span>` : '';
  return `<div class="diff">${box(t('input'), esc(tc.i.replace(/\n$/, '')) || none)}${box(t('diffRight'), tc.e ? `<b class="xerr">${t('expErr')}</b>` : markWord(tc.o, at, 'ok'))}` +
    box(t('diffMine'), (mine ? markWord(mine, at, '') : error ? '' : none) + (mine && error ? '\n' : '') + error) + `</div>`;
}
const isInt = s => /^-?\d+$/.test(s);
// Work out what exactly is different between the printed answer and the right one.
// lines: the answer has rows, each on a line of its own.
function diagnose(outRaw, expRaw, lines) {
  const out = words(outRaw), exp = words(expRaw);
  if (!out) return { at: -1, msg: t('dNothing') };
  if (lines && out === exp) return { at: -1, msg: t('dLines', rows(expRaw).length, rows(outRaw).length) };
  if (out.toLowerCase() === exp.toLowerCase()) return { at: -1, msg: t('dCase', esc(exp)) };
  const o = out.split(' '), e = exp.split(' ');
  if (o.length === e.length && o.every((x, i) => x === e[i] || (/^-?\d+\.0+$/.test(x) && x.replace(/\.0+$/, '') === e[i]))) {
    const i = o.findIndex((x, j) => x !== e[j]);
    return { at: i, msg: t('dFloat', esc(o[i]), esc(e[i])) };
  }
  if (o.length > e.length) {
    if ((' ' + out + ' ').includes(' ' + exp + ' ')) return { at: -1, msg: t('dExtra') };
    return { at: e.length, msg: t('dTooMany', o.length, e.length) };
  }
  if (o.length < e.length) return { at: o.length, msg: t('dTooFew', e.length, o.length) };
  const i = o.findIndex((x, j) => x !== e[j]), x = o[i], y = e[i];
  let msg = t('dValue', esc(x), e.length > 1 ? i + 1 : 0, esc(y));
  if (isInt(x) && isInt(y)) {
    const d = BigInt(x) - BigInt(y);
    if (d === 1n || d === -1n) msg += t('dOffByOne', cur && cur.sec);
    else if (BigInt(x) === -BigInt(y)) msg += t('dSign');
    else msg += t('dByHand');
  } else if (/\./.test(x) && isInt(y)) msg += t('dDecimal');
  else if (/^[A-Za-z]+$/.test(x) && /^[A-Za-z]+$/.test(y)) msg += t('dBranch');
  else msg += t('dByHand');
  return { at: i, msg };
}
const whyHTML = tc => testWhy(tc) ? `<div class="why"><b>${tc.o.length <= 32 ? t('whyRight', esc(tc.o)) : t('whyRightLong')}</b> ${esc(testWhy(tc))}</div>` : '';
// Show everything about test k: input, right answer, the program’s output, what is wrong, and why.
function showTest(k) {
  const L = cur, tc = L.tests[k], res = results[k];
  if (!res) return;
  shownK = k;
  dotEls().forEach((d, j) => d.classList.toggle('sel', j === k));
  const r = res.r, name = testName(L, k), chip = testNote(tc) ? `<span class="chip">${esc(t('checks', testNote(tc)))}</span>` : '';
  let head, body = '', cls = 'verdict bad';
  const tips = [];
  if (L.x) {
    const x = exVerdict(L, tc, res, name), kind = tc.c && t('xCats')[tc.c][0], note = tc.c === 'long' ? xLongText(L) : xNoteOf(tc);
    $('#verdict').className = 'verdict ' + x.cls;
    $('#verdict').innerHTML = `<div class="vhead"><b>${esc(x.head)}</b>${kind ? `<span class="chip">${esc(kind)}</span>` : ''}<span class="note">${xText(note)}</span></div>` +
      `${x.body}${x.tips.filter(Boolean).map(tipHTML).join('')}` + (summary ? `<p class="sum">${esc(summary())}</p>` : '');
    if (!res.ok && r.error && r.error.line) markLine(r.error.line);
    return;
  }
  if (tc.e) {
    // wrong input: the program must stop with an error, and it does not matter which one
    if (res.ok) cls = 'verdict good';
    head = t(res.ok ? 'tPassed' : 'tWrong', name);
    body = diffHTML(tc, r.stdout || '', -1, r.status === 'ok' ? null : explain(r)) + (res.ok ? `<div class="why">${t('errRight', esc(r.error.type), esc(r.error.msg))}</div>`
      : `<div class="diag"><svg class="i"><use href="#i-close"/></svg><span>${whyWrong(L, tc, r)}</span></div>`);
  } else if (res.ok) {
    cls = 'verdict good';
    head = t('tPassed', name);
    body = diffHTML(tc, r.stdout, -1) + whyHTML(tc);
  } else if (r.status === 'ok') {
    const d = diagnose(r.stdout, tc.o, L.lines);
    head = t('tWrong', name);
    body = diffHTML(tc, r.stdout, d.at) + `<div class="diag"><svg class="i"><use href="#i-close"/></svg><span>${d.msg}</span></div>` + whyHTML(tc);
  } else {
    const x = explain(r);
    head = r.status === 'tle' ? t('tSlow', name) : r.status === 'ole' ? t('tMuch', name) : t('tCrash', name);
    body = `<p style="margin:.375rem 0 0">${esc(x.title)} ${esc(x.msg)}</p>` + diffHTML(tc, r.stdout || '', -1) + whyHTML(tc);
    tips.push(x.tip);
    if (r.error && r.error.line) markLine(r.error.line);
  }
  if (!res.ok && r.status !== 'tle') tips.push(t('kindTips')[tc.c]);
  if (!res.ok && r.usedPrompt) tips.unshift(t('promptTip'));
  const v = $('#verdict');
  v.className = cls;
  v.innerHTML = `<div class="vhead"><b>${esc(head)}</b>${chip}</div>${body}${tips.filter(Boolean).map(tipHTML).join('')}` +
    (summary ? `<p class="sum">${esc(summary())}</p>` : '');
}
function showPass(L) {
  const fails = S.tries[L.k] || 0, first = !S.solved[L.k];
  const stars = S.peek[L.k] ? 1 : fails === 0 ? 3 : fails <= 2 ? 2 : 1;
  S.solved[L.k] = Math.max(S.solved[L.k] || 0, stars);
  save(); updateHeader();
  mood($('#judgeBot'), 'wow');
  setJudgeTitle(() => t('allPassed', L.tests.length));
  summary = null; judgeView = 'pass';
  renderAccepted(L);
  renderProblem(L);
  renderSide();
  Sound.win(); FX.confetti();
  setTimeout(() => { if (cur === L && !$('#levelView').hidden) showWin(L, stars, first); }, 800);
}
// A practice problem has no stars and no password: the judge shows how long the program took instead.
function passProblem(L, src, ms) {
  S.solved[L.k] = 1;
  save(); updateHeader();
  mood($('#judgeBot'), 'wow');
  setJudgeTitle(() => t('allPassed', L.tests.length));
  summary = null; judgeView = 'pass'; shownK = -1;
  renderProblem(L);
  renderSide();
  Sound.win(); FX.confetti();
  exGrowth(L, src, ms);
}
function renderAccepted(L) {
  const v = $('#verdict');
  v.className = 'verdict good';
  v.innerHTML = L.x ? exAccepted(L) : t('accepted', L.tests.length);
}
// After every test passed, clicking the circle of the test on show again goes back to what the judge said.
function toggleTest(k) {
  if (judgeView !== 'pass' || k !== shownK) { showTest(k); return; }
  shownK = -1;
  dotEls().forEach(d => d.classList.remove('sel'));
  renderAccepted(cur);
}
// Redraw everything the judge shows in the language just chosen.
function relabelJudge() {
  if (!cur) return;
  if (judgeView === 'idle') { idleJudge(); return; }
  setJudgeTitle(judgeTitle);
  dotEls().forEach((d, k) => d.setAttribute('aria-label', dotLabel(cur, k)));
  if (judgeView === 'pass' && shownK < 0) renderAccepted(cur);
  else if (judgeView === 'compile') renderCompile(lastCompile);
  else if (shownK >= 0) showTest(shownK);
}

// ===================== Win dialog, password reveal, certificate =====================
async function typewrite(el, text) {
  if (FX.reduce) { el.textContent = text; return; }
  el.textContent = '';
  for (const ch of text) {
    if (!el.isConnected) return;
    el.textContent += ch;
    if (ch !== '-') Sound.key();
    await sleep(55);
  }
}
// Copy text to the clipboard. Where the page may not use the clipboard (an embedded frame, an old browser),
// copy it the old way, through a hidden text box. Says whether it worked.
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* not allowed here: try the old way */ }
  const back = document.activeElement, ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0';
  document.body.append(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
  ta.remove();
  if (back && back.focus) try { back.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  return ok;
}
async function copyPw(text, btn, el) {
  const ok = await copyText(text);
  if (!ok) { // select it, so Ctrl+C copies it
    try { const rg = document.createRange(); rg.selectNodeContents(el); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(rg); } catch (e) { /* ignore */ }
  }
  const lab = btn.lastChild;
  lab.textContent = ok ? t('copied') : t('selectCopy');
  if (ok) Sound.pop();
  setTimeout(() => { if (btn.isConnected) lab.textContent = t('copy'); }, 1800);
}
// s: a section of the map that is solved.
const certHTML = s => `<div class="cert" style="margin-top:1rem">${botSVG('wow')}<div class="champ">${t('champs')[s]}</div>` +
  `<p style="margin:0">${t('champLine', SECS[s].n, totalStars(s), SECS[s].n * 3, wname(SECS[s]))}</p></div>`;
async function showWin(L, stars, first) {
  // final: the last level of a section. It gives the champion code, and the next section is open already.
  const id = L.id, s = L.sec, final = isLast(id), pw = PW[final ? champKey(s) : LV(id + 1).k], champ = first && solvedCount(s) === SECS[s].n;
  const c = openModal({ tpl: '#tWin', focus: '.wNext' });
  c.querySelector('.wTitle').textContent = final ? t('beatLast')[s] : L.boss ? t('bossDefeated') : t('winTitles')[pickIdx(TX.en.winTitles)];
  c.querySelector('.wText').innerHTML = (S.peek[L.k] ? t('peekWin') : stars === 3 ? t('perfect') : stars === 2 ? t('fixedAll') : t('neverGaveUp')) +
    t('allTestsPassed', L.tests.length) + (first ? '' : t('replayKeeps'));
  $$('.bigstars svg', c).forEach((s, i) => setTimeout(() => {
    if (!s.isConnected) return;
    s.classList.add('in');
    if (i < stars) { s.classList.add('on'); Sound.star(i); }
  }, 250 + i * 300));
  const pwEl = c.querySelector('.pw'), next = c.querySelector('.wNext');
  if (final) c.querySelector('.wPwTitle').textContent = t('champCode');
  if (id === NL) next.hidden = true;
  else {
    if (!final && L.w !== LV(id + 1).w) c.querySelector('.wPwTitle').textContent = t('pwForWorld', L.w + 2, wname(WORLDS[L.w + 1]));
    next.querySelector('span').textContent = final ? t('goSec', wname(SECS[s + 1]), id + 1) : isOpen(id + 1) ? t('goLevel', id + 1) : t('openGate', id + 1);
    next.onclick = () => { Sound.click(); if (isOpen(id + 1)) openLevel(id + 1); else gate(id + 1); };
  }
  if (champ) c.querySelector('.wPw').insertAdjacentHTML('afterend', certHTML(s));
  else if (final) c.querySelector('.wPw').insertAdjacentHTML('beforeend', `<p class="note center" style="margin-top:0">${t('moreToChamp', SECS[s].n - solvedCount(s), t('champs')[s])}</p>`);
  // the levels of this island, or the map, when the next level is on another one
  c.querySelector('.wMap').onclick = () => { Sound.click(); if (final || LV(id + 1).w === L.w) showWorld(L.w, 'push', true); else showMap(true); };
  c.querySelector('.wCopy').onclick = e => copyPw(pw, e.currentTarget, pwEl);
  if (champ) { FX.fireworks(8); Sound.fanfare(); }
  await sleep(250 + 3 * 300 + 120);
  await typewrite(pwEl, pw);
}

// ===================== Gates & passwords =====================
function bindPwForm(c, gateId) {
  const form = c.querySelector('form'), inp = form.querySelector('input'), msg = c.querySelector('.gMsg');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const res = checkPw(inp.value);
    msg.className = 'msg gMsg';
    if (res.kind === 'level') { opened(c, form, msg, res.id, gateId); return; }
    msg.classList.add('bad');
    msg.textContent = res.kind === 'empty' ? t('typeFirst') : res.kind === 'champ' ? t('champNoGate') : t('wrongPw');
    Sound.wrong(); FX.shake(c);
    inp.select();
  });
}
function opened(c, form, msg, id, gateId) {
  const was = isOpen(id), lock = c.querySelector('.lockart'), other = gateId && id !== gateId;
  msg.classList.add('good');
  msg.textContent = other ? t('pwOther', id, gateId) : was ? t('alreadyOpen') : t('gateClick', id);
  msg.classList.toggle('vh', !!lock && !other && !was); // the title says it already; screen readers still hear it
  unlock(id);
  if (!$('#mapView').hidden) renderMap();
  if (!$('#worldView').hidden) renderWorld();
  const ttl = c.querySelector('.gTitle');
  if (ttl) ttl.textContent = t('gateIsOpen', id);
  const go = document.createElement('div');
  go.className = 'gGo';
  go.innerHTML = `<button class="btn go" type="button"><svg class="i"><use href="#i-play"/></svg><span>${esc(t('goLevel', id))}</span></button>`;
  go.firstChild.onclick = () => { Sound.click(); openLevel(id); };
  if (lock) {
    lock.classList.add('open');
    c.querySelector('.gText').innerHTML = t('gateWaiting', id, esc(lt(LV(id), 't')));
    for (const s of ['.gForm', '.gMine', '[data-th="pwLook"]']) c.querySelector(s).remove();
  } else { $('.gGo', c)?.remove(); form.reset(); } // the passwords book keeps its form for the next password
  msg.after(go);
  go.firstChild.focus({ preventScroll: true });
  Sound.unlock();
  if (!was) modalClose = () => popStone(id); // closing the dialog shows what just opened: the level, or on the map its island
  const b = (lock || go).getBoundingClientRect();
  setTimeout(() => { if (go.isConnected) FX.burst(b.left + b.width / 2, b.top + b.height / 2); }, lock && !FX.reduce ? 380 : 0);
}
// A level that was just unlocked lights up on its island's page. On the map, the island hops.
function popStone(id) {
  const st = !$('#mapView').hidden ? $(`[data-isle="${WORLDS[LV(id).w].key}"]`) : !$('#worldView').hidden ? $(`.stone[data-id="${id}"]`) : null;
  if (!st) return;
  st.classList.remove('fresh'); void st.offsetWidth; st.classList.add('fresh');
  st.scrollIntoView({ block: 'nearest', behavior: FX.reduce ? 'auto' : 'smooth' });
}
function gate(id) {
  const L = LV(id);
  if (!L) return;
  if (isOpen(id)) { openLevel(id); return; }
  const won = prevSolved(id), c = openModal({ tpl: '#tGate', focus: won ? '.gUse' : 'input' });
  c.querySelector('.gTitle').textContent = t('gateLocked', id);
  c.querySelector('.gText').innerHTML = won ? t('gateHavePw', id - 1, esc(lt(L, 't'))) : t('gateNeedSolve', id - 1, esc(lt(LV(id - 1), 't')));
  bindPwForm(c, id);
  if (!won) return;
  const use = c.querySelector('.gUse');
  use.querySelector('b').textContent = PW[L.k];
  use.onclick = () => { c.querySelector('.gIn').value = PW[L.k]; c.querySelector('.gForm button').click(); };
  c.querySelector('.gMine').hidden = false;
}
function passwordDialog() {
  const c = openModal({ tpl: '#tGate' });
  c.querySelector('.gTitle').textContent = t('enterPw');
  c.querySelector('.gText').textContent = t('enterPwText');
  bindPwForm(c, 0);
}
const closeX = () => `<button class="x" data-close aria-label="${esc(t('close'))}"><svg class="i"><use href="#i-close"/></svg></button>`;
function showBook() {
  // Every gate with its password, island by island: the one the player is on is open. The first level of a section has no gate, and
  // its last one gives the champion code.
  const isles = WORLDS.map((W, w) => {
    const rows = [];
    for (const L of inWorld(w)) {
      if (!isFirst(L.id)) rows.push([esc(t('gateRow', L.id, lt(L, 't'))), prevSolved(L.id) || isOpen(L.id), PW[L.k]]);
      if (isLast(L.id)) rows.push([`<b>${t('champRow')} · ${t('champs')[L.sec]}</b>`, !!S.solved[L.k], PW[champKey(L.sec)]]);
    }
    return `<details class="bookw"${w === worldNow() ? ' open' : ''}><summary><span>${esc(t('worldRow', w + 1, wname(W)))}</span><b>${rows.filter(r => r[1]).length} / ${rows.length}</b></summary><table class="book"><tbody>` +
      rows.map(([name, known, pw]) => `<tr><td>${name}</td><td>${known ? pw : `<span class="note">${t('notWon')}</span>`}</td></tr>`).join('') + '</tbody></table></details>';
  }).join('');
  const c = openModal({ wide: true, focus: '[data-close]', html:
    closeX() + `<h2 id="mTitle">${t('bookTitle')}</h2>` + SECS.map((s, i) => solvedCount(i) === s.n ? certHTML(i) : '').join('') +
    `<p class="note">${t('bookNote')}</p>` +
    `<h3>${t('havePwQ')}</h3><form class="field gForm" autocomplete="off"><input class="gIn" spellcheck="false" aria-label="${esc(t('password'))}" placeholder="WORD-WORD-00">` +
    `<button class="btn sun" type="submit"><svg class="i"><use href="#i-key"/></svg>${t('unlock')}</button></form><div class="msg gMsg" role="status"></div>` +
    `<div class="books">${isles}</div>` });
  bindPwForm(c, 0);
}
function showHelp() { openModal({ html: helpHTML(), wide: true, focus: '[data-close]' }); }

// ===================== Settings: language, sound, start over =====================
function settingsHTML() {
  const solved = solvedCount(), stars = totalStars(), probs = xSolved();
  const codes = Object.keys(S.code).filter(k => isX(k) || (KEY[k] && !isStarter(KEY[k], S.code[k]))).length;
  const any = solved || probs || codes || S.unlocked.length > SECS.length || Object.keys(S.tries).length || Object.keys(S.hint).length;
  const seg = (attr, items) => `<div class="seg" role="group">` + items.map(([val, on, label, icon, lang]) =>
    `<button class="segb${on ? ' on' : ''}" ${attr}="${val}" aria-pressed="${on}"${lang ? ` lang="${lang}"` : ''}>${icon ? `<svg class="i"><use href="#${icon}"/></svg>` : ''}${label}</button>`).join('') + `</div>`;
  return closeX() + `<h2 id="mTitle">${t('settingsTitle')}</h2>` +
    `<h3 id="setLang">${t('language')}</h3>` + seg('data-lang', Object.entries(LANGS).map(([k, name]) => [k, k === LANG, name, '', k])).replace('role="group"', 'role="group" aria-labelledby="setLang"') +
    `<h3 id="setThm">${t('theme')}</h3>` + seg('data-thm', [['light', S.theme !== 'dark', t('light'), 'i-sun'], ['dark', S.theme === 'dark', t('dark'), 'i-moon']]).replace('role="group"', 'role="group" aria-labelledby="setThm"') +
    `<h3 id="setFs">${t('fontSize')}</h3><div class="fsrow"><select class="sel" data-fs aria-labelledby="setFs" aria-describedby="fsNote">` +
    FONT_SIZES.map(n => `<option value="${n}"${n === S.size ? ' selected' : ''}>${n}px${n === 15 ? ` (${t('fsDefault')})` : ''}</option>`).join('') +
    `</select><span class="note" id="fsNote">${t('fontSizeNote')}</span></div>` +
    `<h3 id="setSnd">${t('sound')}</h3>` + seg('data-snd', [['1', S.sound, t('on'), 'i-sound'], ['0', !S.sound, t('off'), 'i-mute']]).replace('role="group"', 'role="group" aria-labelledby="setSnd"') +
    `<h3>${t('startOver')}</h3><p class="note" style="margin:0 0 .25rem">${t('startOverText')}</p>` +
    `<p class="note" style="margin:0 0 .625rem">${any ? t('progressNow', solved, stars, codes, probs) : t('nothingSaved')}</p>` +
    `<div class="resetbox"><button class="btn sm coral" data-reset${any ? '' : ' disabled'}><svg class="i"><use href="#i-reset"/></svg>${t('resetBtn')}</button></div>`;
}
function showSettings(focusSel) {
  // To count the programs of the player it has to know the starter code of those levels.
  const miss = new Set(Object.keys(S.code).filter(k => KEY[k] && !isHere(KEY[k])).map(k => partOf(KEY[k])));
  if (miss.size) { waitFor(needAll(...miss), () => showSettings(focusSel)); return; }
  const c = openModal({ html: settingsHTML(), focus: focusSel || '[data-close]' });
  c.onchange = e => {
    const fs = e.target.closest('[data-fs]');
    if (fs) { S.size = +fs.value; applyFontSize(); save(); Sound.click(); }
  };
  c.onclick = e => {
    const lb = e.target.closest('[data-lang]'), sb = e.target.closest('[data-snd]'), tb = e.target.closest('[data-thm]');
    if (tb) { setTheme(tb.dataset.thm); Sound.click(); c.innerHTML = settingsHTML(); c.querySelector(`[data-thm="${S.theme}"]`).focus(); return; }
    if (lb) { Sound.click(); setLang(lb.dataset.lang); c.innerHTML = settingsHTML(); c.querySelector(`[data-lang="${LANG}"]`).focus(); return; }
    if (sb) { setSound(sb.dataset.snd === '1'); c.innerHTML = settingsHTML(); c.querySelector(`[data-snd="${S.sound ? 1 : 0}"]`).focus(); Sound.click(); return; }
    if (e.target.closest('[data-reset]')) { Sound.wrong(); askReset(c); return; }
    if (e.target.closest('[data-no]')) { Sound.click(); c.innerHTML = settingsHTML(); c.querySelector('[data-reset]').focus(); return; }
    if (e.target.closest('[data-yes]')) resetProgress();
  };
}
function askReset(c) {
  const box = c.querySelector('.resetbox');
  box.innerHTML = `<div class="confirm" role="alertdialog" aria-labelledby="sureT" aria-describedby="sureD">` +
    `<b id="sureT">${t('sureTitle')}</b><p id="sureD">${t('sureText')}</p>` +
    `<div class="row"><button class="btn sm" data-no>${t('cancel')}</button>` +
    `<button class="btn sm coral" data-yes><svg class="i"><use href="#i-reset"/></svg>${t('yesErase')}</button></div></div>`;
  box.querySelector('[data-no]').focus();
}
function resetProgress() {
  const before = JSON.parse(JSON.stringify(S));
  S = Object.assign(freshState(), { sound: S.sound, lang: S.lang, ws: S.ws, theme: S.theme, sky: S.sky, size: S.size, seenHelp: true });
  const home = () => { if (side === 'list') showList(); else showMap(); };
  save(true);
  closeModal(true);
  home();
  Sound.pop();
  toast(t('erased'), t('undo'), () => {
    S = Object.assign(before, { view: 'map', sound: S.sound, lang: S.lang, theme: S.theme, sky: S.sky, size: S.size });
    save(true); home(); Sound.pop(); toast(t('restored'));
  });
}
function setSound(on) { S.sound = on; Sound.on = on; save(); updateHeader(); }
function setLang(l) {
  if (!LANGS[l]) return;
  LANG = l; S.lang = l; save();
  document.documentElement.lang = l;
  document.title = pageTitle();
  applyStatic();
  if (ED.view) edRelabel();
  updateHeader();
  if (!$('#listView').hidden) { if (typeof XS !== 'undefined') exRelabel(); }
  else if (!$('#levelView').hidden && cur && isHere(cur)) {
    const v = edText();
    if (isStarter(cur, v) && v !== lt(cur, 'code')) setCode(lt(cur, 'code'), true);
    relabelPage(); renderProblem(cur); drawCases(); renderSide();
    if (!judging) relabelJudge();
    if (DBG) dbgDraw(false);
  }
  else if (!$('#mapView').hidden) renderMap();
  else if (!$('#worldView').hidden) renderWorld();
}
let toastTimer = 0;
function toast(msg, actLabel, act, icon = 'i-reset') {
  const el = $('#toast');
  el.innerHTML = `<span>${esc(msg)}</span>` + (actLabel ? `<button class="btn sm sun"><svg class="i"><use href="#${icon}"/></svg>${esc(actLabel)}</button>` : '');
  el.hidden = false;
  el.classList.remove('in'); void el.offsetWidth; el.classList.add('in');
  if (act) el.querySelector('button').onclick = () => { hideToast(); act(); };
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, actLabel ? 10000 : 3500);
}
function hideToast() { clearTimeout(toastTimer); $('#toast').hidden = true; }
