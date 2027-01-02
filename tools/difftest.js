// Differential test: PyMini vs real CPython on many small programs. Needs `python` on the PATH.
// Uses the interpreter that build.js writes to tools/pymini.js, so run build.js first.
const fs = require('fs'), os = require('os'), path = require('path'), { spawnSync } = require('child_process');
const PyMini = require('./pymini.js');
// CPython runs each program from a file, as a player's program runs. (Python 3.14 dedents `python -c` code,
// so an indented first line would not be an error there.)
const tmp = path.join(os.tmpdir(), `pymini-difftest-${process.pid}.py`);
const cpython = (code, input) => {
  fs.writeFileSync(tmp, code);
  try { return spawnSync('python', [tmp], { input, encoding: 'utf8' }); } finally { fs.rmSync(tmp, { force: true }); }
};

const cases = [
  ['print(7//2, -7//2, 7%3, -7%3, 7%-3, 2**10, 2**-1, 7/2, 10/5, 1/3, 2**100, -2**2, (-2)**3)', ''],
  ["print(0.1+0.2, 1e16, 1e-5, 123456789.0, 3.0, -0.0, 1e22, 2.5e-10, float('inf'), 1e15, 0.0001)", ''],
  ['print(round(2.5), round(3.5), round(-2.5), round(2.675, 2), round(1234, -2), round(1250, -2), round(1350, -2), round(7.0), round(-0.5))', ''],
  ['s = "Hello"\nprint(s[::-1], s[1:3], s[-1], s.upper(), s.lower(), len(s), s*2, s + "!", "l" in s, s.find("l"), s.count("l"), s.replace("l","L"))', ''],
  ['x=3.14159; n=7\nprint(f"{x:.2f} {n:03d} {n:>5} {n:<5}| {x:10.3f} {\'hi\':^7}| {n=} {1000000:,} {0.25:%} {-5:04d} {x:g} {1e20:.1f}")', ''],
  ['print("{} + {} = {}".format(1, 2, 3), "{0:02d}:{1:02d}".format(5, 7), "%d %s %.2f %5d|%-4d|%04d" % (3, "a", 2.5, 42, 7, -3))', ''],
  ['a, b = map(int, input().split())\nprint(a+b)', '3 4\n'],
  ['l = [3,1,2]\nl.sort()\nprint(l, sorted(l, reverse=True), sum(l), max(l), min(l), l[::-1], l + [9], l*2, [x*x for x in l if x > 1])', ''],
  ["d = {'a': 1}\nd['b'] = 2\nprint(d, d.get('c', 0), list(d.keys()), 'a' in d, len(d))\nfor k in d: print(k, d[k])", ''],
  ["for i in range(3): print(i, end=' ')\nprint()\ni = 0\nwhile i < 3:\n    i += 1\nelse:\n    print('done', i)", ''],
  ['def f(a, b=2):\n    return a*b\nprint(f(3), f(3, 4), f(b=5, a=1))\ndef fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n-1)\nprint(fact(25))', ''],
  ["int('abc')", ''],
  ['print(1)\nprint(1/0)', ''],
  ['print(undefined_name)', ''],
  ["x = '5' + 5", ''],
  ['print([1][5])', ''],
  ['a = input()\nb = input()', '5\n'],
  ['x = 5\nif x = 5:\n    pass', ''],
  ['if True\n    print(1)', ''],
  ['  x = 1', ''],
  ['if True:\nprint(1)', ''],
  ['print(10**30 + 1, (10**18)*(10**18), -(10**20)//7, (10**20)%7, 2**64, -(10**20) % 7)', ''],
  ["print(1 < 2 < 3, 1 == 1.0, 'a' < 'b', [1,2] < [1,3], (1,2) == (1,2), None is None, 3 != 4, 2 < 1 < 3)", ''],
  ['print(True + True, True * 5, -True, int(True), str(False), True == 1)', ''],
  ["print(int(3.9), int(-3.9), int(' 42 '), int('-7'), int('+8'), float('3.5'), float(' 2 '), int('101', 2), int('ff', 16))", ''],
  ["print(1, 2, 3, sep='-', end='!\\n')\nprint('a', 'b', sep='')\nprint()", ''],
  ['import math\nprint(math.sqrt(16), math.isqrt(10**20), math.floor(-2.5), math.ceil(2.1), math.gcd(12, 18), math.pi, math.isqrt(99))', ''],
  ['print(divmod(17, 5), divmod(-17, 5), abs(-5), abs(-2.5), pow(2, 10), pow(3, 4, 5), pow(2, -1))', ''],
  ['print("  hi  ".strip(), "a,b,c".split(","), "a b  c".split(), "-".join(["x","y"]), "5".zfill(3), "-5".zfill(4), "abc".capitalize(), "hello world".title())', ''],
  ['a, b = 1, 2\na, b = b, a\nprint(a, b)\nx = y = 5\nprint(x, y)', ''],
  ['s = int(input())\nif s >= 90:\n    print("A")\nelif s >= 80:\n    print("B")\nelse:\n    print("C")', '85\n'],
  ['for i, (a, b) in enumerate(zip([1,2],[3,4])):\n    print(i, a, b)', ''],
  ['def outer():\n    k = 3\n    return [(lambda x: x * k)(i) for i in range(3)]\nprint(outer())', ''],
  ['c = 0\ndef inc():\n    global c\n    c += 1\ninc(); inc()\nprint(c)', ''],
  ["print(ord('A'), chr(97), 'abc' * 0, str(12)[::-1])", ''],
  ['x = 5\nprint("big" if x > 3 else "small")', ''],
  ['l = [1,2,3]\nl.append(4); l.insert(0, 0); l.pop(); l.remove(2)\nprint(l, l.index(3), l.count(1))', ''],
  ['a, b = input().split()', '5\n'],
  ["print(type(5), type(2.0), type('s'), type([]), type(5) == int, isinstance(True, int))", ''],
  ["print(repr('it\\'s'), repr(\"a\\\"b\"), ['x', \"y'z\"], ('a',), ())", ''],
  ['print(-3 ** 2, (-3) ** 2, 2 ** 3 ** 2, not 1 == 2, 1 + 2 * 3 - 4 / 2)', ''],
  ['print(-7.5 % 2, 7.5 // 2, -7.5 // 2, 5 % -3.0)', ''],
  ['print(list(range(5, 0, -2)), list(range(-3)), len(range(0, 100, 7)), 7 in range(0, 100, 7), range(3))', ''],
  ['import sys\nn = int(sys.stdin.readline())\nprint(n * 2)', '21\n'],
  ['print(1_000_000, 0x1f, 0b101, 0o17)', ''],
  ['print("a\\tb\\\\n", \'line1\\nline2\', r"raw\\n")', ''],
  ['print(sorted(["bb","a","ccc"], key=len), sorted([3,1,2], key=lambda x: -x))', ''],
  ['print(max([1,5,3]), max(1, 5, 3), min("b", "a"), max([], default=0))', ''],
  ['print(any([0, 0, 1]), all([1, 1, 0]), any(x > 3 for x in [1, 5]))', ''],
  ["n = input()\nif n > 3:\n    print('big')", '5\n'],
  ['name = "Bit"\nprint(f"Hi {name}! {name.upper()} {len(name) * 2}")', ''],
  ['print(10**20 // 3, -(10**20) // 3, 10**20 / 4, 7 / 7)', ''],
  ['print(1/3, 2/3, 10/3, 1e100, 1.5e300*1e10, 2**0.5)', ''],
  ['print(int(1e20), float(10**20), 10**20 == 1e20, 0.1 * 3, 100 * 1.1)', ''],
  ['for i in range(5):\n    if i == 3:\n        break\nelse:\n    print("no break")\nprint(i)', ''],
  ['print(5 // 0.0)', ''],
  ['n = int(input())\nprint(n % 10, abs(n) % 10, n // 10)', '-123\n'],
  ['h, m = 7, 5\nprint(f"{h:02d}:{m:02d}", str(h).zfill(2) + ":" + str(m).zfill(2), h, ":", m, sep="")', ''],
  ['print("YES" if 10 % 5 == 0 else "NO")\nprint(3 * "ab", [0] * 3)', ''],
  ['x = 10\nx //= 3\nx **= 2\nx -= 1\nx %= 5\nprint(x)\ny = 2.5\ny *= 2\nprint(y)', ''],
  ['print(3 // 2 * 2, 2 * 3 % 4, -2 ** -1, 1 - -1)', ''],
  ['a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a, a == b, a is b, [1] == [1.0])', ''],
  ['print(f"{3}" + "4", str(3.0), str(-0.5), 5e-324 > 0, 1e308 * 10)', ''],
  ['def g():\n    print("x")\nr = g()\nprint(r)', ''],
  ['print(max(3, 3.5), min(-1, -1.0), abs(-0.0), 0 == -0.0)', ''],
  ['while True:\n    x = int(input())\n    if x == 0:\n        break\n    print(x * x)', '3\n4\n0\n'],
  ['print(f"{2/3:.3f}", f"{10:5d}|", f"{-3.5:+.1f}", f"{42:x}", f"{255:08b}")', ''],
  ['print(round(0.5), round(1.5), round(2.5), round(-1.5), round(123.456, 1), round(-0.125, 2))', ''],
  ['print(1, end="")\nprint(2, end=" ")\nprint(3)', ''],
  ['x = 3\nprint(x == 3 and x > 2, x > 5 or x < 0, not x, 0 or "zero", 5 and 6)', ''],
  ['s = input()\nprint(s.isdigit(), s[0], s[-1], s.lstrip("-"), len(s))', '-905\n'],
  ['print(sum([0.1] * 10), sum(range(101)), sum([[1], [2]], []))', ''],
  ['def f(n):\n    return f(n + 1)\nf(0)', ''],
  ['lst = list(map(int, input().split()))\nprint(lst, sum(lst) / len(lst))', '1 2 3 4\n'],
  ['print(round(2.675, 2), round(-0.125, 2), round(0.125, 2), round(1.005, 2), round(1250.0, -2), round(1350.0, -2), round(-1250.5, -1), round(0.5, 0), round(1e-10, 3), round(123456.789, -3), round(-0.001, 2))', ''],
  ['print(sum([0.1]*10), sum([1, 0.1, 0.2]), sum([0.1, 1e100, 0.1, -1e100]), sum([1, 2.5, 3]))', ''],
  ['print(repr(3), repr("x"), repr([1, "a"]))', ''],
  ['n = int(input())\nprint(n * (n + 1) // 2, n * (n + 1) / 2)', '1000000000\n'],
  ['a = int(input())\nb = int(input())\nif a % b == 0:\n    print("YES")\nelse:\n    print("NO")', '-9\n3\n'],
  ['x = int(input())\nprint(x ** 0.5, int(x ** 0.5), (x ** 0.5).is_integer())', '1000000000000\n'],
  ['q = -2\nn = 5\nprint(3 * q ** (n - 1), 3 * (q ** n - 1) // (q - 1), 0 ** 0)', ''],
  // found by the practice problems: sorting a list of one item with a key, and which texts Fraction accepts
  ['print(sorted([3], key=lambda x: -x), sorted([[0]], key=sum), sorted([(1, 2)], key=len, reverse=True), min([[5]], key=sum), max([7], key=lambda x: -x))\nl = [[4]]\nl.sort(key=sum)\nprint(l, sorted([], key=sum))\nfor x, y in sorted([(1, 2)], key=lambda c: c[1]): print(x, y)', ''],
  ['from fractions import Fraction\nfor s in ("--1.5", "+-2", "1/-2", "1 /2", "-", "", " ", ".", "1.5.2", "- 1", "0x1", "1_000", "1__0", " 7/3 ", "1e5", "-1.25E-2", "e5", "-.5", "5.", "1.e2", "1/2.5", "+1/3", "-6/4", "1/2/3", "inf", "nan", "1.5e", "-0", "3/"):\n    try: print(repr(s), Fraction(s), repr(Fraction(s)))\n    except Exception as e: print(repr(s), type(e).__name__, e)\ntry: Fraction("-1/0")\nexcept Exception as e: print(type(e).__name__, e)', ''],
];

// Typing mistakes: the last line of the error, with its "Did you mean ...?", must be the one that Python shows.
const typos = [
  "f=1\nz", "total=1\ntotl", "numbr=1\nnumber", "true", "none", "null", "pritn(1)", "x=1\ny", "ab=1\nac", "abc=1\nabd", "lenght=3\nlength", "s=[]\ns.appned(1)", "\"a\".uper()", "[].push(1)",
  "[].length", "\"a\".len()", "class A:\n  def __init__(s): s.name=1\nA().nmae", "import math\nmath.squrt(4)", "import math\nmath.sqr", "from math import sqr", "import mathh",
  "foo=1\ndef f():\n  fo\nf()", "Print(1)", "printt(1)", "Input()", "i=0\nj", "n=1\nm", "a1=1\na2", "class B:\n  def __init__(self): self.count=0\n  def g(self): return count\nB().g()",
  "import heapq\nheapq.push", "import sys\nsys.maxint", "(1).foo", "None.append", "import random\nrandint(1,2)", "sqrt(4)", "len(x)", "maxx=1\nmax2=1\nmax1", "Sum=1\nSUm", "import datetim",
  "(5).lenght", "{}.has_key(1)", "{}.add(1)", "set().append(1)", "(1,2).append(3)", "math.sqrt(4)", "random.randint(1,2)", "sys.stdin", "maths=1\nmath", "import math\nmaht.sqrt(4)",
  "class C:\n  size=1\nC.siz", "class C:\n  size=1\nC().siez", "def f():\n  value=1\n  return valeu\nf()", "def f():\n  value=1\n  return Value\nf()", "nmu=1\nnum", "elseif", "elsif",
  "FALSE", "TRUE", "Int(\"5\")", "string=\"a\"\nstrng", "result=[]\nreslut", "numbers=[1]\nfor n in number: pass", "x1=5\nx2=6\nprint(x3)", "a=1\nb=2\nc=3\nprint(d)", "A=1\nprint(a)",
  "N=1\nprint(n)", "_x=1\nx", "__x=1\nx", "x=5\nx.append(1)", "s=\"a\"\ns.reverse()", "s=\"a\"\ns.contains(\"b\")", "s=\"a\"\ns.strp()", "s=\"a\"\ns.Lower()", "s=\"a\"\ns.startwith(\"b\")",
  "d={}\nd.key()", "d={}\nd.item()", "d={}\nd.val()", "class S:\n  def __init__(self): self._v=1\nS().v", "class S:\n  def __init__(self): self._v=1\n  def g(self): return self.v\nS().g()",
  "class S:\n  def __init__(self): self.v=1\n  def g(self): return self.w\nS().g()", "from random import randit", "from collections import dequeue", "from math import squareroot",
  "from nothing import x", "import collections\ncollections.Couter", "range(5).length", "(x for x in \"a\").nxt()", "class P:\n  def area(self): return 1\nP().aera()",
  "l=[1]\nl.sort().revers()", "l=[1]\nl.lenght", "print(lenn([1]))", "abs1=1\nasb(3)", "inp=1\ninpt()", "whlie", "retrun", "Def", "import os\nos.pth", "del zz", "zz+=1",
  "def f():\n  zz+=1\nf()", "def f():\n  print(q)\n  q=1\nf()", "ord1=1\nordd(\"a\")", "sorted1=[]\nsort([1])", "strr=1\nstring", "lst=[3]\nlist1", "lst=[3]\nlis", "max_=1\nmaxx",
  "ten=10\nTen", "dem=0\nden", "tong=0\ntog", "tong=0\nTong", "so_luong=0\nsoluong", "so_luong=0\nso_lung", "class Q: pass\nQ().x", "class Q: pass\nq=Q()\nq.x.y", "e=1\npi",
  "import math as m\nm.Pi", "import math as m\nm.PI", "import string\nstring.ascii_letter", "import itertools\nitertools.permutation", "import functools\nfunctools.reduc",
  "import time\ntime.tim()", "import fractions\nfractions.fraction", "import decimal\ndecimal.decimal", "t=(1,2)\nt.cout(1)", "t=(1,2)\nt.idnex(1)", "b=True\nb.lower()",
  "f=1.5\nf.is_intger()", "f=1.5\nf.round()", "n=5\nn.bit_lenght()", "x=[1,2]\nx.add(3)", "x={1}\nx.appnd(2)", "x={1}\nx.ad(2)", "x={1}\nx.addd(2)",
  "class A:\n  __slots__ = (\"size\",)\na = A()\na.size = 1\na.siez", "class A:\n  size = 1\n  def f(self): return sise\nA().f()", "xs = [1]\nprint([y for z in xs])",
  "def f(count):\n  return [cuont for _ in range(1)]\nf(1)", "try:\n  lenn\nexcept NameError as e:\n  raise", "try:\n  lenn\nexcept NameError as e:\n  print(e)\n  raise e",
  "raise NameError(\"name 'lenn' is not defined\")", "class T:\n  def __getattr__(self, n): raise AttributeError(\"no \" + n)\nT().abc", "itertools.count()", "json = 1\njsn",
  "from math import squrt as q", "input = 5\nimput",
];
// Here the site says more than Python (names from other languages), and it has no files to name.
const ownWords = { null: 'None', elseif: 'elif', elsif: 'elif' };

// Phones and word processors type curly quotes and no-break spaces. Here they may stand around texts and between words:
// the program must do what the same program does with plain ones (the second of each pair).
const typed = [
  ['print(“a” + "“b”")', 'print("a" + "“b”")'], ['print(“it’s”)', 'print("it\'s")'], ['print(‘say “hi”’)', "print('say \"hi\"')"], ['print(“a\\”b”)', 'print("a\\"b")'],
  ['print(“””a\nb”””)', 'print("""a\nb""")'], ['d = {“k”: 1}\nprint(d["k"], f“{d[‘k’]}”)', 'd = {"k": 1}\nprint(d["k"], f"{d[\'k\']}")'], ['print("a" “b”)', 'print("a" "b")'],
  ['print(“”, ‘’)', 'print("", \'\')'], ['print(“a”, ‘b’, “c’d”)', 'print("a", \'b\', "c\'d")'], ['tên = “An”\nprint(f\'Chào “{tên}”!\')', 'tên = "An"\nprint(f\'Chào “{tên}”!\')'],
  ['print(f“{1:>4}|{“a”}”)', 'print(f"{1:>4}|{"a"}")'], ["x = {'“a”': “b”}\nprint(x['“a”'])  # it’s “fine”", "x = {'“a”': \"b\"}\nprint(x['“a”'])"],
  ['x\u00a0=\u00a05\nif\u00a0x > 3:\n\u00a0\u00a0\u00a0\u00a0print("a\u00a0b",\u00a0x)', 'x = 5\nif x > 3:\n    print("a\u00a0b", x)'], ['print(“a\u00a0b” == "a b", “a\tb”)', 'print("a\u00a0b" == "a b", "a\tb")'],
];

let pass = 0, fail = 0;
for (const [code, stdin] of cases) {
  const py = cpython(code, stdin);
  const pyOut = py.stdout.replace(/\r\n/g, '\n');
  const errLine = (py.stderr || '').trim().split(/\r?\n/).pop() || '';
  const pyErr = py.status !== 0 ? (errLine.match(/^(\w+(?:Error|Exception|Iteration))/) || [, errLine])[1] : null;
  const r = PyMini.run(code, stdin);
  const myErr = r.status === 'ok' ? null : (r.error ? r.error.type : r.status);
  const ok = r.stdout === pyOut && myErr === pyErr;
  if (ok) pass++;
  else {
    fail++;
    console.log('---- MISMATCH ----\n' + code);
    console.log('  CPython:', JSON.stringify(pyOut), pyErr, pyErr ? JSON.stringify(errLine) : '');
    console.log('  PyMini :', JSON.stringify(r.stdout), myErr, r.error ? JSON.stringify(r.error.msg) + ' line ' + r.error.line : '');
  }
}

for (const [code, plain] of typed) {
  fs.writeFileSync(tmp, plain);
  const want = spawnSync('python', ['-X', 'utf8', tmp], { encoding: 'utf8' }).stdout.replace(/\r\n/g, '\n'), r = PyMini.run(code, '');
  if (want && r.status === 'ok' && r.stdout === want) { pass++; continue; }
  fail++;
  console.log(`---- QUOTES ----\n${code}\n  CPython: ${JSON.stringify(want)}\n  PyMini : ${JSON.stringify(r.stdout)} ${r.error ? r.error.msg : ''}`);
}

// The programs in same/ must print the same, line by line.
for (const name of fs.readdirSync(path.join(__dirname, 'same')).filter(f => f.endsWith('.py'))) {
  const file = path.join(__dirname, 'same', name), lines = t => t.replace(/\r\n/g, '\n').replace(/ at 0x[0-9A-Fa-f]+/g, ' at 0x…').split('\n');
  const py = spawnSync('python', ['-X', 'utf8', file], { encoding: 'utf8' }), r = PyMini.run(fs.readFileSync(file, 'utf8'), '', { maxMs: 60000, maxSteps: 1e9 });
  const a = lines(py.stdout), b = lines(r.stdout), wrong = a.length < b.length ? b.map((x, i) => i) : a.map((x, i) => i);
  const bad = wrong.filter(i => a[i] !== b[i]);
  if (!bad.length && py.status === 0 && r.status === 'ok') { pass++; continue; }
  fail++;
  console.log(`---- same/${name}: ${bad.length} of ${a.length} lines differ ----`);
  for (const i of bad.slice(0, 10)) console.log(`  line ${i + 1}\n  CPython: ${a[i]}\n  PyMini : ${b[i]}`);
  if (py.status !== 0) console.log('  CPython:', py.stderr.trim().split('\n').pop());
  if (r.status !== 'ok') console.log('  PyMini :', r.status, r.error && `${r.error.type}: ${r.error.msg} line ${r.error.line}`);
}

// Typing mistakes, all in one Python: an error shown with its traceback has the hint.
const showAll = `import json, sys, traceback
sys.stdout.reconfigure(encoding='utf-8')
real, sys.stdout = sys.stdout, open(sys.argv[1] + '.out', 'w')
last = []
for src in json.load(open(sys.argv[1], encoding='utf-8')):
    try: exec(compile(src, '<x>', 'exec'), {'__name__': '__main__'}); last.append('no error')
    except Exception as e: last.append(''.join(traceback.format_exception(e)).strip().split('\\n')[-1])
sys.stdout.close()
print(json.dumps(last), file=real)
`;
fs.writeFileSync(tmp, JSON.stringify(typos));
const told = JSON.parse(spawnSync('python', ['-X', 'utf8', '-c', showAll, tmp], { encoding: 'utf8' }).stdout);
fs.rmSync(tmp, { force: true }); fs.rmSync(tmp + '.out', { force: true });
typos.forEach((src, i) => {
  const e = PyMini.run(src, '').error, mine = e ? `${e.type}: ${e.msg}` : 'no error';
  const want = told[i].replace(/^(ImportError: .*?) \((?:unknown location|[^)]*\.py)\)/, '$1') + (ownWords[src] ? `. Did you mean: '${ownWords[src]}'?` : '');
  if (mine === want) { pass++; return; }
  fail++;
  console.log(`---- MISTAKE ----\n${src}\n  CPython: ${want}\n  PyMini : ${mine}`);
});
console.log(`\n${pass} passed, ${fail} failed`);
const t = PyMini.run('while True:\n    pass', '');
console.log('infinite loop ->', t.status, Math.round(t.ms) + 'ms', t.steps, 'steps');
const t2 = PyMini.run('s = 0\nfor i in range(1000000):\n    s += i\nprint(s)', '');
console.log('1e6 loop ->', t2.status, t2.stdout.trim(), Math.round(t2.ms) + 'ms');
