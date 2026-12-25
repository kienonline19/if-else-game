// ===================== Practice problems: long inputs and right answers =====================
// The page and the Node checks (test_ex.js, ex_measure.js) share this file. ex_gen.py does the same in Python.
// A problem X says how its answers are compared:
//   real   how far a number may be off (0: not at all). The larger of absolute and relative error counts.
//   txt    the line breaks and spaces of the output matter (a program about text); otherwise only the words do.
//   check  the name of a checker, for a question with several right answers.

// A long input is stored as a recipe. ⟦i,count,low,high,seed,width,options⟧ stands for that many numbers, `width` on a
// line (0: all on one line): i for integers, d for numbers with up to two decimals. Options: s sorted, u all different.
// ⟦r,count,text⟧ stands for the text that many times.
function exExpand(s) {
  return s.replace(/⟦([^⟧]*)⟧/g, (_, body) => {
    if (body.startsWith('r,')) { const at = body.indexOf(',', 2); return body.slice(at + 1).repeat(+body.slice(2, at)); }
    const p = body.split(','), count = +p[1], lo = +p[2], hi = +p[3], width = +(p[5] || 0), opt = p[6] || '';
    const k = p[0] === 'd' ? 100 : 1, span = (hi - lo) * k + 1;
    let x = +p[4], vals = new Array(count);
    for (let i = 0; i < count; i++) { x = x * 48271 % 2147483647; vals[i] = lo * k + x % span; }
    if (opt.includes('u')) vals = vals.map((_, i) => i).sort((a, b) => vals[a] - vals[b] || a - b).map(v => lo * k + v);
    if (opt.includes('s')) vals.sort((a, b) => a - b);
    if (k > 1) vals = vals.map(v => {
      const a = Math.abs(v), f = a % 100;
      return (v < 0 ? '-' : '') + (a - f) / 100 + (f ? '.' + String(f).padStart(2, '0').replace(/0$/, '') : '');
    });
    if (!width) return vals.join(' ');
    const rows = [];
    for (let i = 0; i < count; i += width) rows.push(vals.slice(i, i + width).join(' '));
    return rows.join('\n');
  });
}
// A recipe for any size n: {nn} is n * n, {2n} is 2 * n, {h} is half of n, rounded up, {hh} is {h} * {h}, {h-} and {hh-} are one less.
function exFill(tpl, n) {
  const h = Math.floor((n + 1) / 2);
  return tpl.split('{nn}').join(n * n).split('{2n}').join(2 * n).split('{n}').join(n).split('{hh-}').join(h * h - 1).split('{hh}').join(h * h).split('{h-}').join(h - 1).split('{h}').join(h);
}
const exLong = (X, n) => exExpand(exFill(X.big.tpl, n));

const EX_NUM = /(-?\d+(?:\.\d+)?(?:[eE][-+]?\d+)?)/;
const exWords = s => { s = s.trim(); return s ? s.split(/\s+/) : []; };
const exLines = s => s.replace(/\r/g, '').replace(/[ \t]+$/gm, '').replace(/\n+$/, '');
// Are two words the same, when numbers in them may be off a little? "(1.5," has the parts "(", "1.5" and ",".
function exClose(x, y, real) {
  if (x === y) return true;
  if (!real) return false;
  const p = x.split(EX_NUM), q = y.split(EX_NUM);
  return p.length === q.length && p.every((u, i) => i % 2 ? Math.abs(u - q[i]) <= real * Math.max(1, Math.abs(q[i])) : u === q[i]);
}
// The first word of the output that is not right, or -1. An output with too few or too many words is wrong at the end.
function exBadWord(a, b, real) {
  const x = exWords(a), y = exWords(b);
  for (let i = 0; i < Math.max(x.length, y.length); i++) if (x[i] == null || y[i] == null || !exClose(x[i], y[i], real)) return i;
  return -1;
}
function exSame(a, b, real, txt) {
  if (!txt) return exBadWord(a, b, real) < 0;
  a = exLines(a); b = exLines(b);
  if (a === b || !real) return a === b;
  a = a.split('\n'); b = b.split('\n');
  return a.length === b.length && a.every((s, i) => exBadWord(s, b[i], real) < 0);
}
const exGrid = (out, n) => {
  const rows = out.trim().split('\n').map(exWords);
  return rows.length === n && rows.every(r => r.length === n && r.every(v => /^\d+$/.test(v))) ? rows.map(r => r.map(Number)) : null;
};
const exIsRange = (list, n) => { const s = new Set(list); return list.length === n && s.size === n && list.every(v => v >= 1 && v <= n); };
const EX_CHECK = {
  // Any magic square of the numbers 1 to n * n, or NONE for n = 2.
  magic(input, out) {
    const n = +input.trim();
    if (n === 2) return exWords(out).join(' ') === 'NONE';
    const a = exGrid(out, n), want = n * (n * n + 1) / 2, sum = f => { let s = 0; for (let i = 0; i < n; i++) s += f(i); return s === want; };
    if (!a || !exIsRange(a.flat(), n * n) || !sum(i => a[i][i]) || !sum(i => a[i][n - 1 - i])) return false;
    return a.every((_, k) => sum(i => a[k][i]) && sum(i => a[i][k]));
  },
  // Any knight's tour that begins in row r, column c: eight rows with the numbers 1 to 64 in the order of the visits.
  tour(input, out) {
    const [r, c] = exWords(input).map(Number), a = exGrid(out, 8), at = [];
    if (!a || !exIsRange(a.flat(), 64)) return false;
    a.forEach((row, i) => row.forEach((v, j) => { at[v] = [i, j]; }));
    if (at[1][0] !== r - 1 || at[1][1] !== c - 1) return false;
    for (let k = 1; k < 64; k++) if (Math.abs(at[k][0] - at[k + 1][0]) * Math.abs(at[k][1] - at[k + 1][1]) !== 2) return false;
    return true;
  },
};
const exRight = (X, input, out, want) => X.check ? EX_CHECK[X.check](input, out) : exSame(out, want, X.real, X.txt);
// Did the program do the right thing on a test? A test marked e has a wrong input: the program must stop with an error,
// whichever it is (r is what PyMini.execute gives back).
const exPassed = (X, tc, r) => tc.e ? r.status === 're' : r.status === 'ok' && exRight(X, tc.i, r.stdout, tc.o);

// ---------- the problems, unpacked (ex_pack.js packs them) ----------
// The input as the program reads it: with a line break at the end, unless there is no input at all.
const exStdin = s => { s = String(s).replace(/\r\n?/g, '\n'); return !s || s.endsWith('\n') ? s : s + '\n'; };
const EX_BODY = {}; // unit number -> { id: texts, tests and solutions }: each unit's part (js/ex-01.js, ...) fills in its own
// Add a problem's texts and tests to its row of the list. The first three tests are the examples. A test has an input i, the
// right output o (null: work it out with a solution), a note n, a kind c ('' for the ones that came with the exercise) and
// e when the input is wrong and the program must stop with an error (0 for the output in the file). The last one is the
// longest input, made when it is needed. own: the starter code does not find every wrong input.
function exOpen(X, b) {
  X.text = b.x; X.math = b.m || ''; X.small = b.sm || ''; X.inp = b.in; X.out = b.out; X.lim = b.lim;
  X.real = b.real || 0; X.txt = !!b.txt; X.check = b.ck || ''; X.big = b.big || null; X.rd = b.rd; X.own = !!b.own; X.pack = b.s;
  X.tests = b.t.map(([n, i, o, c], k) => ({ n, i: exExpand(i), o: o === 0 ? '' : o, c: c || '', e: o === 0 ? 1 : 0, s: k < 3 ? 1 : 0 }));
  if (X.big && !X.tests.some(tc => tc.i === X.big.i)) X.tests.push({ n: '', i: null, o: null, c: 'long', e: 0, s: 0 });
  return X;
}
// Make a long input, and work out an answer that is not stored: run(code, input) gives what the program printed. Without
// run, only the input (ex.js works the answer out on the second thread).
function exReady(X, tc, sols, run) {
  if (tc.i === null) tc.i = X.big.plain ? X.big.i : exLong(X, X.big.n);
  if (tc.o === null && run) tc.o = run(sols.list[sols.ref].c, tc.i);
  return tc;
}
// How large input number k of the measurements is, in words: '100,000', '100 × 100' or '10¹⁸'.
const exNum = v => {
  const s = String(v), m = /^10{6,}$/.exec(s);
  return m ? '10' + [...String(s.length - 1)].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('') : /^\d+$/.test(s) ? s.replace(/\B(?=(\d{3})+$)/g, ',') : s;
};
const exSize = (X, n) => X.big.plain ? exNum(String(n).split(' ').pop()) : X.big.tpl.includes('{nn}') || X.big.tpl.includes('{hh}') ? `${exNum(n)} × ${exNum(n)}` : exNum(n);
// What the size counts: 'n' (numbers, or the number n itself), 'cells' (an n × n matrix) or 'lines' (of text).
const exUnit = X => X.big.plain ? 'n' : X.big.tpl.includes('{nn}') ? 'cells' : X.big.tpl.includes('⟦r,') ? 'lines' : 'n';
