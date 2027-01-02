// The debugger (PyMini.debug, src/pydebug.js) checked on every way to solve every level and on programs written to
// try its parts: node test_debug.js
// A debugged run must end the way a normal run ends (same output, same error), and every step it records must make
// sense: output and input only grow, the first frame is the main program, a function's window shows its own lines,
// boxes sit over the code they show, and every message is one the page can put into words (i18n.js, both languages).
const fs = require('fs'), path = require('path');
const rd = p => fs.readFileSync(path.join(__dirname, p), 'utf8');
const PyMini = require('./pymini.js');
const { TESTS } = new Function(rd('gen.js') + '\nreturn { TESTS };')();
const solx = JSON.parse(rd('solx.json'));
const PER_WAY = 3; // tests per way: enough to take each branch somewhere, and quick
let bad = 0, runs = 0, steps = 0, most = [0, ''];
const fail = (where, msg) => { bad++; if (bad <= 400) console.log(`FAIL ${where}: ${msg}`); };

// The page's texts, to check that it has words for every message, in both languages.
const TX = new Function(rd('src/i18n.js') + '\nreturn TX;')();
const said = new Map(); // message key -> the values it came with, the first time

function check(where, code, stdin, want) {
  runs++;
  let r;
  try { r = PyMini.debug(code, stdin); } catch (e) { fail(where, 'debug() threw ' + (e.stack || e)); return null; }
  const st = r.steps;
  steps += st.length;
  if (st.length > most[0]) most = [st.length, where];
  if (want) {
    if (r.status === 'long') {
      if (!want.stdout.startsWith(r.stdout)) fail(where, 'output so far is not the start of the real output');
    } else if (r.status !== want.status) fail(where, `ends with ${r.status}, a normal run with ${want.status}`);
    else if (r.stdout !== want.stdout) fail(where, `prints ${JSON.stringify(r.stdout.slice(0, 80))}, a normal run ${JSON.stringify(want.stdout.slice(0, 80))}`);
    else if (r.error && want.error && (r.error.type !== want.error.type || r.error.line !== want.error.line)) fail(where, `stops with ${r.error.type} on line ${r.error.line}, a normal run with ${want.error.type} on line ${want.error.line}`);
  }
  if (!st.length || st[st.length - 1].k !== 'end') { fail(where, 'the last step is not the end'); return r; }
  const lines = r.src.split('\n').length;
  let o = 0, i = 0;
  st.forEach((s, j) => {
    const at = `${where}, step ${j}`;
    if (s.o < o || s.i < i) fail(at, 'output or input went back');
    o = s.o; i = s.i;
    if (s.o > r.stdout.length && r.status === 'ok') fail(at, 'more output than the run printed');
    if (!s.fr.length || s.fr[0].id !== 0) fail(at, 'the first frame is not the main program');
    const ids = new Set();
    s.fr.forEach((f, d) => {
      if (ids.has(f.id)) fail(at, 'a frame shows twice'); ids.add(f.id);
      if (f.ln < 0 || f.ln > lines) fail(at, `line ${f.ln} is not in the program`);
      if (d && (f.ln < f.a || f.ln > f.b)) fail(at, `frame ${f.t} is on line ${f.ln}, outside its lines ${f.a}..${f.b}`);
      if (f.box) {
        const b = f.box;
        if (!(b.p >= 0 && b.p < b.q && b.q <= r.src.length)) fail(at, `box ${b.p}..${b.q} is not in the code`);
        if (!b.seg.length || b.seg.some(x => typeof x[0] !== 'string' || ![0, 1, 2].includes(x[1]))) fail(at, 'a box has a bad piece');
        const first = r.src.slice(0, b.p).split('\n').length;
        if (first < f.ln || first > f.ln + 40) fail(at, `the box (line ${first}) is far from the frame's line ${f.ln}`);
      }
      if (f.sk && !(f.sk[0] >= 1 && f.sk[0] <= f.sk[1] && f.sk[1] <= lines)) fail(at, `skipped lines ${f.sk} are not in the program`);
      for (const [name, v] of f.v) if (typeof name !== 'string' || typeof v.r !== 'string' || typeof v.t !== 'string') fail(at, 'a variable has no name, type or value');
    });
    if (!Array.isArray(s.m) || !s.m.length) fail(at, 'no message');
    for (const part of s.m) {
      if (!Array.isArray(part) || typeof part[0] !== 'string') { fail(at, 'a message is not [key, ...]'); continue; }
      if (!said.has(part[0])) said.set(part[0], part.slice(1));
      if (part.slice(1).some(x => x !== null && typeof x === 'object' && !Array.isArray(x))) fail(at, `message ${part[0]} holds an object`);
    }
  });
  return r;
}

// 1. Every way to solve every level, on a few of its tests, against a normal run.
const t0 = Date.now();
for (const [k, list] of Object.entries(solx)) list.forEach((w, j) => {
  if (w.s === 'slow') return;
  const ast = PyMini.compile(w.c);
  for (const tc of TESTS[k].slice(0, PER_WAY)) {
    const want = PyMini.execute(ast, tc.i);
    check(`level ${k}, way ${j + 1}, input ${JSON.stringify(tc.i).slice(0, 30)}`, w.c, tc.i, want);
  }
});
const tLevels = Date.now() - t0;

// 2. Programs that try the debugger's parts, with what their steps must show.
const box = b => (b ? b.seg.map(x => x[0]).join('') : '');
const has = (r, f) => r && r.steps.some(f);
const top = s => s.fr[s.fr.length - 1];
const shows = (r, name, test) => has(r, s => top(s).v.some(([n, v]) => n === name && test(v)));
const progs = [
  ['input and a loop', 'n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    if i % 2 == 0:\n        total += i\nprint(total)\n', '4', r => [
    [has(r, s => box(top(s).box) === "int('4')"), "the box shows int('4')"],
    [has(r, s => s.m.some(p => p[0] === 'eConv')), 'it says the text became a number'],
    [has(r, s => box(top(s).box) === '2 + 4'), 'the box shows total += i as 2 + 4'],
    [has(r, s => s.m.some(p => p[0] === 'eIf' && p[3] === false) && top(s).sk), 'a false if skips its lines'],
    [r.steps.filter(s => s.m.some(p => p[0] === 'sFor')).length === 4, 'the loop has a step for each of its 4 rounds'],
    [has(r, s => s.m.some(p => p[0] === 'sFor' && p[4] === 4)), 'each round knows the loop has 4 rounds'],
  ]],
  ['a function', 'def bigger(a, b):\n    if a > b:\n        return a\n    return b\n\nx = int(input())\ny = int(input())\nprint("Bigger:", bigger(x, y))\n', '3\n8', r => [
    [has(r, s => s.fr.length === 2 && top(s).t === 'bigger(3, 8)' && top(s).a === 1 && top(s).b === 4), 'a window for bigger(3, 8) over lines 1..4'],
    [has(r, s => s.fr.length === 2 && top(s).v.some(([n, v]) => n === 'a' && v.r === '3')), 'the window shows a = 3'],
    [has(r, s => s.fr.length === 1 && box(top(s).box) === 'print("Bigger:", 8)' && s.m[0][0] === 'eRet'), 'the caller gets 8 back'],
    [r.stdout === 'Bigger: 8\n', 'it prints Bigger: 8'],
  ]],
  ['recursion', 'def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\nprint(fact(4))\n', '', r => [
    [has(r, s => s.fr.length === 5 && top(s).t === 'fact(1)'), 'four windows open at once'],
    [has(r, s => s.fr.length === 2 && box(top(s).box) === '4 * 6'), 'fact(4) gets 6 back from fact(3)'],
  ]],
  ['objects', 'class Dog:\n    def __init__(self, name):\n        self.name = name\n        self.n = 0\n    def bark(self):\n        self.n += 1\n        return self.name + "!"\nd = Dog("Rex")\nprint(d.bark())\n', '', r => [
    [has(r, s => top(s).t === "Dog.__init__('Rex')"), 'a window for __init__'],
    [!has(r, s => box(top(s).box).includes('<Dog object>.')) && has(r, s => box(top(s).box) === "print('Rex!')"), 'an object keeps its name in the box'],
    [has(r, s => box(top(s).box) === '0 + 1'), 'self.n += 1 shows as 0 + 1'],
    [has(r, s => top(s).v.some(([n, v]) => n === 'self' && v.c && v.c.some(([k]) => k === 'name'))), 'self shows its attributes'],
  ]],
  ['an error that is caught', 'def risky(a):\n    return 10 // a\ntry:\n    risky(0)\nexcept ZeroDivisionError:\n    print("caught")\n', '', r => [
    [has(r, s => s.k === 'x' && s.fr.length === 2 && s.m[0][1] === 'ZeroDivisionError'), 'the error shows inside risky'],
    [r.status === 'ok' && r.stdout === 'caught\n', 'the run goes on after it'],
  ]],
  ['an error at the end', 'x = 5\nprint(x / 0)\n', '', r => [
    [r.status === 're' && r.steps[r.steps.length - 1].m[0][0] === 'endErr', 'the run ends with the error'],
    [has(r, s => s.k === 'x' && box(top(s).box) === 'print(5 / 0)'), 'the box shows where it happened'],
  ]],
  ['a loop with no end', 'x = 0\nwhile x >= 0:\n    x += 1\n', '', r => [
    [r.status === 'long' && r.steps.length === 20001, 'the steps stop at 20000'],
  ]],
  ['library code and lambdas', 'import math\nxs = sorted([3, 1, 2], key=lambda v: -v)\nprint(math.gcd(12, 18), xs, [v * 2 for v in xs], list(map(str, xs)))\n', '', r => [
    [r.steps.every(s => s.fr.length === 1), 'no window for a lambda or a library function'],
    [has(r, s => box(top(s).box).startsWith('print(6, [3, 2, 1]')), 'their values still show'],
  ]],
  ['a generator', 'def evens(n):\n    for i in range(n):\n        if i % 2 == 0:\n            yield i\nprint(list(evens(5)))\n', '', r => [
    [r.stdout === '[0, 2, 4]\n', 'it prints [0, 2, 4]'],
  ]],
  ['while, break, match, swap', 'k = 0\nwhile True:\n    k += 1\n    if k == 2:\n        break\nmatch k:\n    case 2:\n        print("two")\na, b = 1, 2\na, b = b, a\nprint(a, b)\n', '', r => [
    [has(r, s => s.m.some(p => p[0] === 'sBreak')), 'break has its step'],
    [has(r, s => box(top(s).box) === '2, 1'), 'b, a shows as 2, 1'],
    [r.stdout === 'two\n2 1\n', 'it prints two and 2 1'],
  ]],
  ['tabs and f-strings', 'def f(x):\n\tif x:\n\t\treturn f"{x * 2:>4}|"\n\treturn ""\nprint(f(3))\n', '', r => [
    [r.stdout === '   6|\n', 'it prints    6|'],
    [has(r, s => box(top(s).box) === 'f"{6:>4}|"'), 'the box works inside an f-string'],
  ]],
  ['a value printed by a function', 'def hi(n):\n    print("hi", n)\nhi(1)\nprint(hi(2))\n', '', r => [
    [has(r, s => s.m.some(p => p[0] === 'eRetNone' && p[1] === 'hi')), 'hi(1) on its own line returns None'],
    [has(r, s => s.m.some(p => p[0] === 'ePrint' && p[1] === 'None')), 'print(hi(2)) prints only None'],
  ]],
  ['empty loop and unused input', 'for i in range(0):\n    print(i)\nprint("done")\n', '1\n2', r => [
    [has(r, s => s.m.some(p => p[0] === 'sForEnd' && p[1] === 0) && top(s).sk), 'an empty loop skips its body'],
  ]],
  ['a list in itself, enums and a class made from str', 'from enum import IntEnum\nclass Color(IntEnum):\n    RED = 1\nclass Text(str):\n    pass\na = [1]\na.append(a)\ng = globals()\nc = Color.RED\nt = Text("hi")\nd = {"me": [c, t]}\nprint(len(a), c.name, t, c + 1)\n', '', r => [
    [shows(r, 'a', v => v.r === '[1, [...]]' && v.c.length === 2 && !v.c[1][1].c), 'a list that holds itself is opened once'],
    [shows(r, 'c', v => v.r === 'Color.RED' && v.c.length === 2 && v.c[0][1].r === "'RED'" && v.c[1][1].r === '1'), 'a member of an enum shows its name and its value'],
    [shows(r, 't', v => v.t === 'Text' && v.r === "Text('hi')"), 'a text of its own class shows the class'],
    [shows(r, 'd', v => v.r === "{'me': [Color.RED, Text('hi')]}"), 'both show like that inside a dict'],
    [JSON.stringify(r).length < 200000, 'globals() does not fill the steps'],
  ]],
  ['a misspelled name', 'word = "abc"\nprint(word.uper())\n', '', r => [
    [r.steps[r.steps.length - 1].m[0][2].endsWith(". Did you mean: 'upper'?"), 'the last step has the hint'],
  ]],
];
for (const [name, code, stdin, tests] of progs) {
  const want = PyMini.run(code, stdin);
  const r = check(name, code, stdin, name.includes('no end') ? null : want);
  if (!r) continue;
  for (const [ok, what] of tests(r)) if (!ok) fail(name, 'expected: ' + what);
}

// 3. A normal run works as before after debugging, even after a debugged run that broke off.
const after = PyMini.run('def f(n):\n    return n * 2\nprint(sum(f(i) for i in range(4)))\n', '');
if (after.status !== 'ok' || after.stdout !== '12\n') fail('a normal run afterwards', JSON.stringify(after));

// 4. Every message the debugger used has words in both languages.
for (const [k, args] of said) for (const lang of ['en', 'vi']) {
  const x = TX[lang].dbg && TX[lang].dbg[k];
  let text = '';
  try { text = typeof x === 'function' ? x(...args) : x; } catch (e) { text = ''; }
  if (typeof text !== 'string' || !text.trim()) fail('i18n.js', `no ${lang} words for the debugger message ${k}`);
}

// 5. Every expression knows where it is in the code (the box sits on it).
let nodes = 0, badSpans = 0;
function walk(x, src, parent) {
  if (!x || typeof x !== 'object') return;
  if (Array.isArray(x)) { x.forEach(y => walk(y, src, parent)); return; }
  if (typeof x.k === 'string' && x.p !== undefined) {
    nodes++;
    const t = src.slice(x.p, x.q);
    const ok = x.q > x.p && (!parent || (x.p >= parent.p && x.q <= parent.q)) && t.trim() === t &&
      (x.k !== 'Name' || (x.paren ? t.replace(/^\(\s*|\s*\)$/g, '') : t) === x.id) && (x.k !== 'Call' || t.endsWith(')')) && (x.k !== 'Index' || t.endsWith(']'));
    if (!ok && ++badSpans <= 5) console.log('BAD SPAN', x.k, JSON.stringify(t));
    parent = x;
  }
  for (const k in x) if (k !== 'scope' && k !== 'lbody' && k !== 'dbgB') walk(x[k], src, parent);
}
for (const list of Object.values(solx)) for (const w of list) walk(PyMini.compile(w.c), w.c.replace(/\r\n?/g, '\n').replace(/\t/g, '    '), null);
if (badSpans) fail('expression places', `${badSpans} of ${nodes} expressions are in the wrong place`);

console.log(`${runs} debugged runs (${steps} steps, most ${most[0]} in ${most[1]}; levels took ${tLevels} ms), ${nodes} expression places: ${bad ? bad + ' problems' : 'all good'}`);
process.exit(bad ? 1 : 0);
