// A search for crashes of the interpreter: node fuzz_py.js [pymini.js]
// Calls every function of every module, every built-in function and every method of typical objects with all kinds of
// values (numbers, texts, lists, None, functions, nan, giant numbers), puts pairs of them around every operator and into
// small statements and classes, each on its own. A program may end in a Python error, but never in an error of the
// interpreter itself, and it must end. Takes about a minute; ONLY=regex tries only the jobs that fit, LIMIT=seconds stops earlier.
// The jobs run in several processes, so that one which hangs or fills the memory can be stopped: each notes in a file what it is at.
const os = require('os'), fs = require('fs'), path = require('path'), { fork } = require('child_process');
const FILE = path.resolve(process.argv[2] || path.join(__dirname, 'pymini.js')), NOTE = process.env.FUZZ_PY_NOTE;

// ---------- what to call, and with what ----------
const VALUES = ['5', '-1', '0', '1.5', 'float("nan")', 'float("inf")', '10**400', '10**12', 'True', 'None', '"ab"', '""', 'b"ab"', '[2, 4]', '[]', '["a", 1]', '(1, 2)', '{1: 2}', '{1, 2}',
  'len', 'lambda *a, **k: 1', 'int', 'range(3)', 'iter([1, 2])', '1j', 'type("X", (), {})()', '[[1, 2], [3]]', 'slice(1)', '...'];
const PAIRS = ['5', '-1', '1.5', 'None', '"ab"', '[2, 4]', '{1: 2}', 'len', 'type("X", (), {})()', 'float("nan")'];
const TRIPLES = [['5', '"ab"', '[2, 4]', 'None'], ['5', '"ab"', '[2, 4]', 'len'], ['5', '"ab"', 'None', '[2, 4]']];
const MODULES = ('abc array asyncio base64 binascii bisect builtins calendar cmath collections collections.abc colorsys contextlib copy csv dataclasses datetime decimal enum fractions functools getpass ' +
  'hashlib heapq html inspect io itertools json keyword locale logging math numbers operator os os.path pathlib platform pprint queue random re secrets shlex statistics string struct sys textwrap ' +
  'threading time timeit traceback types typing unicodedata unittest urllib urllib.parse uuid warnings weakref zlib').split(' ');
const OBJECTS = ["collections.Counter('abca')", 'collections.deque([1, 2])', 'collections.OrderedDict(a=1)', 'collections.defaultdict(int)', 'collections.ChainMap({1: 2})', 'collections.UserDict({1: 2})',
  "collections.UserString('abc')", 'collections.UserList([1])', 'datetime.date(2024, 1, 2)', 'datetime.datetime(2024, 1, 2, 3)', 'datetime.time(1, 2)', 'datetime.timedelta(1)', 'datetime.timezone.utc',
  'fractions.Fraction(1, 2)', 'decimal.Decimal("1.5")', 'textwrap.TextWrapper()', 'queue.Queue()', 'queue.PriorityQueue()', "io.StringIO('a')", "io.BytesIO(b'a')", "re.compile('a')", "re.match('a', 'a')",
  'random.Random(1)', 'calendar.Calendar()', 'calendar.TextCalendar()', "string.Template('$a')", 'string.Formatter()', 'json.JSONEncoder()', 'json.JSONDecoder()', "'a b'", '[1]', '(1,)', '{1: 2}', '{1}',
  'frozenset([1])', '(5)', '(1.5)', "b'a'", "bytearray(b'a')", '(range(3))', '(1j)', '(True)', '(None)', '(slice(1))', 'iter([1])', '(i for i in [1])', 'memoryview(b"ab")', '{1: 2}.keys()', '{1: 2}.items()',
  'int', 'str', 'list', 'dict', 'type', 'object', 'bytes', 'float', 'set', 'tuple', 'frozenset', 'bool', 'range', 'slice', 'property', 'Exception', 'KeyError', 'super', 'complex', 'bytearray',
  'enum.Enum("E", "A B")', 'enum.Enum("E", "A B").A', 'enum.Flag("F", "A B").A', 'enum.IntEnum("I", "A").A', 'functools.partial(int)', 'itertools.count()', 'itertools.chain', 'ValueError("a")', 'collections.deque',
  'collections.defaultdict', 'collections.OrderedDict', 'collections.Counter', 'random.Random', 're.Pattern', 're.Match', 'io.StringIO', 'decimal.Decimal', 'fractions.Fraction', 'datetime.date', 'datetime.datetime', 'datetime.timedelta'];
const SKIP = new Set(['input', 'breakpoint', 'help', 'exit', 'quit', 'sleep', 'getpass']);
// V and W stand for two values.
const OPERATORS = ['+', '-', '*', '/', '//', '%', '**', '@', '<<', '>>', '&', '|', '^', '<', '<=', '>', '>=', '==', '!=', 'in', 'not in', 'is', 'is not', 'and', 'or'];
const EXPRESSIONS = ['V[W]', 'V[W:]', 'V[:W]', 'V[::W]', 'V(W)', 'V(*W)', 'V(**W)', '[*V, *W]', '{*V, *W}', '{**V, **W}', '{V: W}', '{V, W}', 'f"{V:{W}}"', 'f"{V!r:>{W}}"', 'V.x', 'print(V, sep=W)', 'print(V, end=W)',
  'format(V, W)', 'V if W else V', '[x for x in V if W]', '{x: W for x in V}', 'sorted(V, key=W)', 'max(V, W)', 'isinstance(V, W)', 'getattr(V, "a", W)', 'divmod(V, W)', 'pow(V, W, 7)', 'round(V, W)', 'int(V, W)',
  'list(zip(V, W))', 'list(map(V, W))', 'str(V) + str(W)', 'hash((V, W))', 'type("A", (V,), {})', 'type("A", (), V)'];
// A class whose method gives back V, and what calls it.
const METHODS = { '__getitem__(self, k)': 'A()[1]; list(zip(A(), [1, 2]))', '__len__(self)': 'len(A())', '__iter__(self)': 'list(A())', '__str__(self)': 'str(A())', '__repr__(self)': 'print([A()])', '__hash__(self)': 'hash(A())',
  '__bool__(self)': 'bool(A())', '__eq__(self, o)': '[A()] == [A()]; A() in [1]', '__lt__(self, o)': 'sorted([A(), A()]); max(A(), A())', '__contains__(self, o)': '1 in A()', '__index__(self)': 'range(A()); [1, 2][A()]; hex(A())',
  '__new__(cls)': 'A()', '__init__(self)': 'A()', '__call__(self)': 'A()()', '__getattr__(self, n)': 'A().b; A().b()', '__format__(self, s)': 'f"{A():5}"', '__int__(self)': 'int(A())', '__float__(self)': 'float(A())',
  '__round__(self, n=None)': 'round(A())', '__add__(self, o)': 'sum([A(), A()], A())', '__missing__(self, o)': 'A()[1]', '__set_name__(self, o, n)': 'class B: a = A()', '__get__(self, o, t)': 'class B: a = A()\nB().a; B.a',
  '__instancecheck__(self, o)': 'isinstance(1, A())', '__dir__(self)': 'dir(A())', '__reversed__(self)': 'list(reversed(A()))', '__class_getitem__(cls, k)': 'A[1]', '__init_subclass__(cls, **k)': 'class B(A, x=V): pass' };
const STATEMENTS = ['x = V; x += W', 'x = V; x *= W', 'x = V; x |= W', 'x = V; x -= W', 'x = V; x[W] = 1', 'x = V; x[:W] = [1]', 'x = V; x[::2] = W', 'x = V; del x[W]', 'x = V; del x[:W]', 'x = V; x.a = W', 'del V.a', 'a, b = V',
  'a, *b = V', '(a, b), c = V, W', '[a, [b]] = V', 'for x in V: y = x', 'for a, b in V: pass', 'while V: break', 'if V: pass', 'with V as x: pass', 'raise V', 'raise V from W', 'assert V, W', 'class A(V): pass',
  'class A(metaclass=V): pass', 'class A(V, W): pass', '@V\ndef f(): pass', '@V\nclass A: pass', 'def f(a=V): return a\nf()', 'def f(a, b): return a\nf(*V)', 'def f(a, b): return a\nf(**V)', 'def f(): yield from V\nlist(f())',
  'def f():\n  x = yield V\nnext(f())', 'match V:\n  case [a, b]: pass\n  case {"a": 1}: pass\n  case int(): pass\n  case _: pass', 'match V:\n  case str(x): pass\n  case (1 | 2) as y: pass\n  case [*_]: pass\n  case {**r}: pass',
  'try: raise V\nexcept W: pass', 'try: raise ValueError\nexcept V: pass', 'try: raise ExceptionGroup("g", [ValueError()])\nexcept* V: pass', 'lambda a=V: a', 'class A:\n  x = V\n  def f(self): return self.x\nA().f()',
  'class A:\n  __slots__ = V', 'class A:\n  def __enter__(self): return V\n  def __exit__(self, *a): return V\nwith A(): raise ValueError',
  'class A:\n  def __next__(self): return V\n  def __iter__(self): return self\nfor i, x in zip(range(3), A()): pass', 'async def f(): await V\nimport asyncio\nasyncio.run(f())', 'async def f():\n  async with V: pass\nimport asyncio\nasyncio.run(f())',
  'async def f():\n  async for x in V: pass\nimport asyncio\nasyncio.run(f())', 'type X = V\nX.__value__', 'def f[T: V](a): pass\nf.__type_params__[0].__bound__', 'eval(V)', 'exec(V)', 'x = V\nx()', 'print(V, file=W)', 'input(V)', 'open(V, W)',
  'x: V = W', 'def f(a: V) -> W: pass\nf.__annotations__', 'def f(): return V\nf.a = W; f.__name__ = V', 'V.__class__ = W', 'V.__dict__ = W', 'class A: pass\nA.__name__ = V; A.__bases__ = W', 'class A: pass\na = A(); a.__class__ = V',
  'class A: pass\na = A(); a.__dict__ = V; a.x', '"%s %d" % V', '"{} {}".format(*V)', '"{0[a]} {x.y}".format(V, x=W)', ...Object.entries(METHODS).map(([head, use]) => `class A:\n  def ${head}: return V\n${use}`)];

// The jobs: [the imports, what to call or to fill in, its kind: function, method, expression or statement].
function makeJobs(M) {
  const jobs = [], filter = process.env.ONLY && new RegExp(process.env.ONLY);
  const names = (top, of) => {
    const r = M.run(`${top}for n in dir(${of}):\n  try:\n    if callable(getattr(${of}, n)): print(n)\n  except Exception: pass\n`, '');
    return r.error ? [] : r.stdout.trim().split('\n').filter(Boolean);
  };
  for (const m of MODULES) for (const f of names(`import ${m}\n`, m)) if (!SKIP.has(f) && !f.startsWith('__')) jobs.push([`import ${m}\n`, `${m}.${f}`, 'function']);
  for (const o of OBJECTS) {
    const from = /^([a-z]\w*)\.\w/.exec(o), top = from ? `import ${from[1]}\n` : '', list = names(top, o);
    if (!list.length) throw new Error(`${o} has no methods`);
    for (const f of list) if (!/^__(class|init_subclass|subclasshook|reduce|reduce_ex|sizeof)/.test(f)) jobs.push([top, `${o}.${f}`, 'method']);
  }
  for (const op of OPERATORS) jobs.push(['', `V ${op} W`, 'expression']);
  for (const e of EXPRESSIONS) jobs.push(['', e, 'expression']);
  for (const s of STATEMENTS) jobs.push(['', s, 'statement']);
  return filter ? jobs.filter(j => filter.test(j[1])) : jobs;
}

// ---------- one process: does a job after the other ----------
// t(i, f) calls f and looks at what it gives; the number i, printed first, tells which call was the last one.
const HEAD = `def t(i, f):
  print(i, flush=True)
  try:
    r = f()
    repr(r)
    str(r)
    bool(r)
    if hasattr(r, '__next__'):
      n = 0
      for x in r:
        n += 1
        if n > 4: break
  except BaseException as e: str(e)
`;
function work() {
  const M = require(FILE), note = fs.openSync(NOTE, 'w');
  process.on('message', ({ job: [top, what, kind], from, single }) => {
    const filled = kind === 'expression' || kind === 'statement', args = [], bad = [], slow = [];
    if (filled) for (const v of VALUES) for (const w of /\bW\b/.test(what) ? VALUES : ['']) args.push([v, w]);
    else {
      args.push('', ...VALUES);
      for (const a of PAIRS) for (const b of PAIRS) args.push(`${a}, ${b}`);
      if (kind === 'function') for (const a of TRIPLES[0]) for (const b of TRIPLES[1]) for (const c of TRIPLES[2]) args.push(`${a}, ${b}, ${c}`);
    }
    const fill = a => what.replace(/\bV\b/g, () => `(${a[0]})`).replace(/\bW\b/g, () => `(${a[1]})`), name = a => (filled ? fill(a) : `${what}(${a})`).replace(/\n/g, '⏎');
    const line = (a, i) => kind === 'statement' ? `def z():\n${fill(a).replace(/^/gm, '  ')}\nt(${i}, z)\n` : `t(${i}, lambda: ${filled ? fill(a) : `${what}(${a})`})\n`;
    let i = from;
    while (i < args.length) {
      const t0 = Date.now();
      fs.writeSync(note, `${i}\n${single ? name(args[i]) : '...'}\n${' '.repeat(90)}`, 0);
      const r = M.run(top + HEAD + args.slice(i, single ? i + 1 : undefined).map((a, k) => line(a, i + k)).join(''), 'a\nb\n', { maxSteps: 3e6, maxMs: 1500 });
      if (!r.error && r.status === 'ok') { i = single ? i + 1 : args.length; continue; }
      const last = r.stdout.trim().split('\n').reverse().find(x => /^\d+$/.test(x)), at = last === undefined ? i : Math.max(i, +last);
      if (r.error && /Internal/.test(r.error.type)) bad.push([r.error.msg.slice(0, 90), name(args[at])]);
      else if (/tle|ole|mle/.test(r.status) || Date.now() - t0 > 1400) { slow.push(`${name(args[at])}: ${Date.now() - t0} ms, ${r.status}`); if (slow.length > 2) break; }
      else bad.push([`ended: ${r.status} ${r.error && r.error.type}: ${r.error && String(r.error.msg).slice(0, 60)}`, name(args[at])]);
      i = at + 1;
    }
    process.send({ calls: Math.min(i, args.length) - from, bad, slow });
  });
}

// ---------- the main process ----------
function main() {
  const jobs = makeJobs(require(FILE)), t0 = Date.now(), found = new Map(), slow = [], dead = [], kids = new Set();
  let next = 0, calls = 0, finished = 0, running = Math.max(2, os.cpus().length - 5);
  const end = late => {
    const errors = [...found.values()].reduce((sum, [n]) => sum + n, 0), fine = !late && !errors && !slow.length && !dead.length;
    console.log(`${finished} of ${jobs.length} functions, methods and statements, ${calls} calls in ${Math.round((Date.now() - t0) / 1000)} s: ${errors} internal errors, ${slow.length} too slow, ${dead.length} out of memory or without an end${late ? '. TIME IS UP' : ''}`);
    for (const [text, [n, example]] of [...found].sort()) console.log(String(n).padStart(5), text, '|', example);
    for (const d of dead.slice(0, 60)) console.log('memory:', d);
    for (const s of slow.slice(0, 60)) console.log('slow:', s);
    for (const kid of kids) { kid.removeAllListeners('exit'); kid.kill(); }
    process.exit(fine ? 0 : 1);
  };
  // first: a job that a process died of. It goes on one call at a time, to find out which one it was.
  const start = (k, first) => {
    const note = path.join(os.tmpdir(), `fuzz_py_${process.pid}_${k}`), readNote = () => { try { return fs.readFileSync(note, 'utf8'); } catch (x) { return ''; } };
    const kid = fork(__filename, [FILE], { env: { ...process.env, FUZZ_PY_NOTE: note }, execArgv: ['--max-old-space-size=300'], silent: true });
    let now = null, before = '', still = 0, hung = false;
    kids.add(kid);
    const watch = setInterval(() => { const text = readNote(); if (text !== before || !now) { before = text; still = 0; } else if (++still > 12) { hung = true; kid.kill(); } }, 500);
    const give = task => { now = task || (next < jobs.length ? { job: jobs[next++], from: 0, deaths: 0 } : null); if (now) kid.send(now); else kid.kill(); };
    kid.on('message', m => {
      calls += m.calls; finished++;
      for (const [text, example] of m.bad) { const f = found.get(text) || [0, example]; f[0]++; found.set(text, f); }
      slow.push(...m.slow);
      give();
    });
    kid.on('error', () => { /* it has died: its exit follows */ });
    kid.on('exit', code => {
      clearInterval(watch); kids.delete(kid);
      const [at, what] = readNote().split('\n');
      fs.rmSync(note, { force: true });
      if (!now) { if (!--running) end(false); return; }
      if (now.single) dead.push(`${what} ${hung ? 'does not end' : `exit ${code}`}`);
      start(k, now.deaths > 3 ? null : { job: now.job, from: +at + (now.single ? 1 : 0), deaths: now.deaths + 1, single: true }); // after that leave the function
    });
    give(first);
  };
  for (let k = running; k > 0; k--) start(k, null);
  setTimeout(() => end(true), (+process.env.LIMIT || 150) * 1000);
}
if (NOTE) work(); else main();
