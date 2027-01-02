
// ===================== Streams, modules and running programs =====================
// A class written in JavaScript: methods get [self, ...args] (and kw), like Python methods.
for (const t in T) ofClass(T[t]);
// The built-in functions of a class say its name in their errors: dict.fromkeys() takes no keyword arguments.
function ofClass(c) {
  for (const k in c.d) { let b = c.d[k]; if (b instanceof PyStaticMethod || b instanceof PyClassMethod) b = b.f; if (b instanceof PyBuiltin && !b.of) b.of = c.name + '.'; }
}
function nativeClass(name, module, methods, bases) {
  const c = new PyClass(name, bases || [T.object]);
  c.mro = c3(c);
  c.module = module;
  c.user = true;
  c.layout = layoutOf(c.bases);
  for (const k in methods) { const v = methods[k]; c.d[k] = typeof v === 'function' ? MB(k, v) : v; }
  ofClass(c);
  return c;
}
const nativeObj = (cls, fields) => Object.assign(new PyInstance(cls), fields);
const prop = (name, get, set) => new PyProperty(SB(name, a => get(a[0])), set ? SB(name, a => { set(a[0], a[1]); return null; }) : null, null, null);
// ----- standard input: the judge's input, line by line -----
function inRest() {
  const L = CTX.lines;
  let s = '';
  for (let i = CTX.lineIdx; i < L.length; i++) s += (i === CTX.lineIdx && CTX.col ? L[i].slice(CTX.col) : L[i]) + '\n';
  return s;
}
function inRead(n) {
  if (n === undefined || n === null || n < 0) { const s = inRest(); CTX.lineIdx = CTX.lines.length; CTX.col = 0; return s; }
  let s = '';
  while (s.length < n && CTX.lineIdx < CTX.lines.length) {
    const rest = CTX.lines[CTX.lineIdx].slice(CTX.col) + '\n', take = rest.slice(0, n - s.length);
    s += take;
    if (take.length === rest.length) { CTX.lineIdx++; CTX.col = 0; } else CTX.col += take.length;
  }
  return s;
}
function inReadline() {
  if (CTX.lineIdx >= CTX.lines.length) return '';
  const s = CTX.lines[CTX.lineIdx].slice(CTX.col) + '\n';
  CTX.lineIdx++; CTX.col = 0;
  return s;
}
const utf8Bytes = s => new PyBytes(encodeStr(s, 'utf-8', 'replace'), false);
const optInt = v => (v === undefined || v === null ? -1 : idxArg(v));
const TextIO = nativeClass('TextIOWrapper', '_io', {
  read: a => (a[0].kind === 'in' ? inRead(optInt(a[1])) : unreadable()),
  readline: a => (a[0].kind === 'in' ? inReadline() : unreadable()),
  readlines: a => { if (a[0].kind !== 'in') unreadable(); const out = []; for (let s = inReadline(); s; s = inReadline()) out.push(s); return out; },
  write: a => {
    if (a[0].kind === 'in') throw err('io.UnsupportedOperation', 'not writable');
    if (typeof a[1] !== 'string') throw err('TypeError', `write() argument must be str, not ${typeName(a[1])}`);
    if (a[0].kind === 'err') CTX.errOut.push(a[1]); else write(a[1]);
    return BigInt(strLen(a[1]));
  },
  writelines: a => { for (const s of toArray(a[1])) callMethod(a[0], 'write', [s], null); return null; },
  flush: () => null,
  close: () => null,
  fileno: a => (a[0].kind === 'in' ? 0n : a[0].kind === 'out' ? 1n : 2n),
  isatty: () => false,
  readable: a => a[0].kind === 'in',
  writable: a => a[0].kind !== 'in',
  __iter__: a => a[0],
  __next__: a => { if (a[0].kind !== 'in') unreadable(); const s = inReadline(); if (!s) throw stopIteration(null); return s; },
  __enter__: a => a[0],
  __exit__: () => false,
  __repr__: a => `<_io.TextIOWrapper name='<${a[0].kind === 'in' ? 'stdin' : a[0].kind === 'out' ? 'stdout' : 'stderr'}>' mode='${a[0].kind === 'in' ? 'r' : 'w'}' encoding='utf-8'>`,
  name: prop('name', o => `<${o.kind === 'in' ? 'stdin' : o.kind === 'out' ? 'stdout' : 'stderr'}>`),
  encoding: prop('encoding', () => 'utf-8'),
  closed: prop('closed', () => false),
});
function unreadable() { throw err('io.UnsupportedOperation', 'not readable'); }
const BufIO = nativeClass('BufferedReader', '_io', {
  read: a => { const s = inRead(optInt(a[1])); return utf8Bytes(s); },
  readline: a => utf8Bytes(inReadline()),
  readlines: () => { const out = []; for (let s = inReadline(); s; s = inReadline()) out.push(utf8Bytes(s)); return out; },
  write: a => { const b = bytesOf(a[1]); const s = decodeBytes(b, 'utf-8', 'replace'); if (a[0].kind === 'err') CTX.errOut.push(s); else write(s); return BigInt(b.length); },
  flush: () => null,
  __iter__: a => a[0],
  __next__: () => { const s = inReadline(); if (!s) throw stopIteration(null); return utf8Bytes(s); },
});
STDIN = nativeObj(TextIO, { kind: 'in' });
STDOUT = nativeObj(TextIO, { kind: 'out' });
STDERR = nativeObj(TextIO, { kind: 'err' });
STDIN.attrs = { buffer: nativeObj(BufIO, { kind: 'in' }) };
STDIN.d.buffer = STDIN.attrs.buffer;
STDOUT.d.buffer = nativeObj(BufIO, { kind: 'out' });
STDERR.d.buffer = nativeObj(BufIO, { kind: 'err' });
// ----- files in memory, and io.StringIO -----
function strIOClass(name, module, bytes) {
  const getText = o => o.buf;
  return nativeClass(name, module, {
    __init__: (a, kw) => {
      const [init] = getArgs(name, a.slice(1), kw || EMPTY_KW, [bytes ? 'initial_bytes' : 'initial_value', 'newline']);
      const o = a[0];
      o.buf = init === undefined || init === null ? '' : bytes ? latin1(bytesOf(init)) : reqStr(init, 'initial_value');
      o.pos = 0; o.closed = false; o.name = null; o.mode = 'r+';
      return null;
    },
    read: a => { const o = a[0], n = optInt(a[1]); chkOpen(o); const s = n < 0 ? o.buf.slice(o.pos) : o.buf.slice(o.pos, o.pos + n); o.pos += s.length; return bytes ? fromLatin(s, false) : s; },
    readline: a => {
      const o = a[0];
      chkOpen(o);
      const j = o.buf.indexOf('\n', o.pos), end = j < 0 ? o.buf.length : j + 1, s = o.buf.slice(o.pos, end);
      o.pos = end;
      return bytes ? fromLatin(s, false) : s;
    },
    readlines: a => { const o = a[0], out = []; for (;;) { const s = callMethod(o, 'readline', [], null); if (bytes ? !s.a.length : !s) break; out.push(s); } return out; },
    write: a => {
      const o = a[0];
      chkOpen(o);
      if (o.mode === 'r') throw err('io.UnsupportedOperation', 'not writable');
      const s = bytes ? latin1(bytesOf(a[1])) : a[1];
      if (!bytes && typeof s !== 'string') throw err('TypeError', `string argument expected, got '${typeName(a[1])}'`);
      if (o.mode === 'a') o.pos = o.buf.length;
      o.buf = o.buf.slice(0, o.pos) + s + o.buf.slice(o.pos + s.length);
      o.pos += s.length;
      if (o.file) CTX.files.set(o.file, o.buf);
      return BigInt(s.length);
    },
    writelines: a => { for (const s of toArray(a[1])) callMethod(a[0], 'write', [s], null); return null; },
    getvalue: a => (bytes ? fromLatin(getText(a[0]), false) : getText(a[0])),
    seek: a => { a[0].pos = Math.max(0, idxArg(a[1]) + (a.length > 2 && toBig(a[2]) === 2n ? a[0].buf.length : a.length > 2 && toBig(a[2]) === 1n ? a[0].pos : 0)); return BigInt(a[0].pos); },
    tell: a => BigInt(a[0].pos),
    truncate: a => { const o = a[0], n = a.length > 1 && a[1] !== null ? idxArg(a[1]) : o.pos; o.buf = o.buf.slice(0, n); if (o.file) CTX.files.set(o.file, o.buf); return BigInt(n); },
    close: a => { a[0].closed = true; return null; },
    flush: () => null,
    readable: () => true,
    writable: () => true,
    __iter__: a => a[0],
    __next__: a => { const s = callMethod(a[0], 'readline', [], null); if (bytes ? !s.a.length : !s) throw stopIteration(null); return s; },
    __enter__: a => a[0],
    __exit__: a => { a[0].closed = true; return false; },
    closed: prop('closed', o => o.closed),
    name: prop('name', o => o.name),
    mode: prop('mode', o => o.mode),
  });
}
function chkOpen(o) { if (o.closed) throw err('ValueError', 'I/O operation on closed file.'); }
const MemFile = strIOClass('TextIOWrapper', '_io', false);
const MemBin = strIOClass('BufferedReader', '_io', true);
function openMemFile(name, mode, enc) {
  const m = /^([rwax])(\+?)(b?)(t?)(\+?)$/.exec(mode.replace(/(.)(?=.*\1)/g, ''));
  if (!m) throw err('ValueError', `invalid mode: '${mode}'`);
  const kind = m[1], bin = !!m[3];
  if (!CTX.files.has(name)) {
    if (kind === 'r') { const e = err('FileNotFoundError', `[Errno 2] No such file or directory: ${strRepr(name)}`); e.args = [2n, 'No such file or directory']; throw e; }
  } else if (kind === 'x') throw err('FileExistsError', `[Errno 17] File exists: ${strRepr(name)}`);
  if (kind === 'w' || kind === 'x') CTX.files.set(name, '');
  if (kind === 'a' && !CTX.files.has(name)) CTX.files.set(name, '');
  const o = new PyInstance(bin ? MemBin : MemFile);
  o.buf = CTX.files.get(name); o.pos = kind === 'a' ? o.buf.length : 0; o.closed = false;
  o.name = name; o.mode = kind === 'r' && !m[2] && !m[5] ? 'r' : kind; o.file = name;
  return o;
}

// ----- the sys module -----
function makeSys() {
  const ns = new NS();
  const B = (name, fn) => SB(name, fn);
  Object.assign(ns, {
    stdin: STDIN, stdout: STDOUT, stderr: STDERR, __stdin__: STDIN, __stdout__: STDOUT, __stderr__: STDERR,
    argv: [''], maxsize: 9223372036854775807n, maxunicode: 1114111n, byteorder: 'little', platform: 'linux',
    version: '3.14.0 (main) [PyMini]', hexversion: 0x30e00f0n, executable: '/usr/bin/python3', path: [''], prefix: '/usr',
    implementation: new PyModule('implementation', Object.assign(new NS(), { name: 'cpython', version: new PyTuple([3n, 14n, 0n, 'final', 0n]) })),
    version_info: new PyTuple([3n, 14n, 0n, 'final', 0n]),
    float_info: new PyModule('float_info', Object.assign(new NS(), { max: Number.MAX_VALUE, min: 2.2250738585072014e-308, epsilon: Number.EPSILON, dig: 15n, mant_dig: 53n, max_exp: 1024n, min_exp: -1021n, max_10_exp: 308n, min_10_exp: -307n, radix: 2n, rounds: 1n })),
    int_info: new PyModule('int_info', Object.assign(new NS(), { bits_per_digit: 30n, sizeof_digit: 4n, default_max_str_digits: 4300n, str_digits_check_threshold: 640n })),
    modules: nsDict(CTX.modules),
    builtin_module_names: new PyTuple(Object.keys(NATIVE).sort()),
    exit: B('exit', a => sysExit(a)),
    setrecursionlimit: B('setrecursionlimit', a => {
      const n = toIndex(a[0]);
      if (n === null) throw err('TypeError', "'" + typeName(a[0]) + "' object cannot be interpreted as an integer");
      if (n < 1n) throw err('ValueError', 'recursion limit must be greater or equal than 1');
      CTX.recLimit = n > 1000000n ? 1000000 : Number(n);
      return null;
    }),
    getrecursionlimit: B('getrecursionlimit', () => BigInt(CTX.recLimit)),
    set_int_max_str_digits: B('set_int_max_str_digits', (a, kw) => {
      const n = idxArg(a.length ? a[0] : kw.maxdigits);
      if (n !== 0 && n < 640) throw err('ValueError', 'maxdigits must be >= 640 or 0 for unlimited');
      CTX.maxDigits = n;
      return null;
    }),
    get_int_max_str_digits: B('get_int_max_str_digits', () => BigInt(CTX.maxDigits)),
    getsizeof: B('getsizeof', a => {
      const v = a[0];
      if (typeof v === 'bigint') return BigInt(28 + 4 * Math.max(0, Math.ceil(bitLen(v) / 30) - 1));
      if (typeof v === 'string') return BigInt(41 + strLen(v));
      if (Array.isArray(v)) return BigInt(56 + 8 * v.length);
      return 64n;
    }),
    exc_info: B('exc_info', () => {
      const cur = CTX.excStack[CTX.excStack.length - 1];
      if (!cur) return new PyTuple([null, null, null]);
      const e = excOf(cur);
      return new PyTuple([e.cls, e, null]);
    }),
    exception: B('exception', () => { const cur = CTX.excStack[CTX.excStack.length - 1]; return cur ? excOf(cur) : null; }),
    intern: B('intern', a => a[0]),
    getdefaultencoding: B('getdefaultencoding', () => 'utf-8'),
    is_finalizing: B('is_finalizing', () => false),
    flags: new PyModule('flags', Object.assign(new NS(), { optimize: 0n, debug: 0n, utf8_mode: 1n })),
  });
  return ns;
}

// ===================== Imports =====================
const NATIVE = Object.create(null); // module name -> () => namespace
const PY_SRC = Object.create(null); // module name -> Python source (py7.js)
const PY_AST = Object.create(null);
function nativeModule(name, fill) { NATIVE[name] = () => { const ns = new NS(); ns.__name__ = name; fill(ns); return ns; }; }
function importModule(name, line) {
  const have = CTX.modules[name];
  if (have) return have;
  let m;
  const dot = name.lastIndexOf('.');
  if (dot > 0) { importModule(name.slice(0, dot), line); if (CTX.modules[name]) return CTX.modules[name]; } // the parent may load it (os loads os.path)
  if (NATIVE[name]) { m = new PyModule(name, NATIVE[name]()); CTX.modules[name] = m; }
  else if (PY_SRC[name] !== undefined) m = runPyModule(name);
  else {
    const e = err('ModuleNotFoundError', `No module named '${name}'`, line);
    e.about = { name };
    throw e;
  }
  if (dot > 0) importModule(name.slice(0, dot), line).attrs[name.slice(dot + 1)] = m;
  return m;
}
// Library code reports no line numbers of its own: errors in it point at the line of the program that called it.
// Library code reports no line numbers, so errors point at the user's own line.
function stripLines(n, seen) {
  if (n === null || typeof n !== 'object' || seen.has(n)) return;
  seen.add(n);
  if (Array.isArray(n)) { for (const x of n) stripLines(x, seen); return; }
  if (typeof n.line === 'number') n.line = 0;
  for (const k in n) if (k !== 'v' && k !== 'scope') stripLines(n[k], seen);
}
function runPyModule(name) {
  let ast = PY_AST[name];
  if (!ast) {
    const body = new Parser(tokenize(PY_SRC[name])).parseProgram();
    stripLines(body, new Set());
    ast = resolveProgram(body, false);
    PY_AST[name] = ast;
  }
  const ns = new NS();
  ns.__name__ = name;
  const mod = new PyModule(name, ns);
  CTX.modules[name] = mod;
  const savedG = CTX.globals, savedF = CTX.frame, savedLine = CTX.line;
  CTX.globals = ns;
  const env = frame(ns, null, false, null);
  CTX.frame = env;
  try { execBlock(ast, env); }
  catch (x) { delete CTX.modules[name]; throw x; }
  finally { CTX.globals = savedG; CTX.frame = savedF; CTX.line = savedLine; }
  return mod;
}

// ===================== Public API =====================
function compile(code) {
  try { return resolveProgram(new Parser(tokenize(String(code))).parseProgram(), false); }
  catch (x) {
    if (x instanceof PyError) throw x;
    if (x instanceof RangeError) throw err('SyntaxError', 'too many nested parentheses', 0);
    throw err('SyntaxError', 'this program is too complicated to read', 0);
  }
}
function makeCtx(stdin, opts) {
  BOXES = false;
  const lines = String(stdin).replace(/\r\n?/g, '\n').split('\n');
  if (lines.length && lines[lines.length - 1] === '') lines.pop();
  return {
    lines, lineIdx: 0, col: 0, out: [], outLen: 0, errOut: [], steps: 0, depth: 0, line: 0, usedPrompt: false,
    maxSteps: opts.maxSteps || 12000000, maxMs: opts.maxMs || 2000, t0: now(),
    globals: new NS(), modules: Object.create(null), maxDigits: 4300, recLimit: 1000, excStack: [], frame: null, body: null, files: new Map(),
  };
}
function startProgram(ctx) {
  const g = ctx.globals;
  g.__name__ = '__main__';
  g.__doc__ = null;
  g.__builtins__ = new PyModule('builtins', BUILTINS);
  ctx.modules.sys = new PyModule('sys', makeSys());
  const env = frame(g, null, false, null);
  ctx.frame = env;
  return env;
}
// What a program that stopped with an exception reports: status, error, and stderr text.
function endWith(x, ctx) {
  if (x instanceof TimeLimit) return { status: 'tle', error: null };
  if (x instanceof OutputLimit) return { status: 'ole', error: null };
  const pe = catchable(x);
  if (!pe) return { status: 're', error: { type: 'InternalError', msg: String((x && x.message) || x), line: ctx.line } };
  const cls = excClassOf(pe);
  if (isSubclass(cls, T.SystemExit)) {
    const args = pe.exc ? pe.exc.args.items : pe.args || [];
    const code = args.length ? args[0] : null;
    if (code === null || code === 0n || code === false) return { status: 'ok', error: null };
    if (!isIntLike(code)) ctx.errOut.push(pyStr(code) + '\n');
    return { status: 're', error: { type: 'SystemExit', msg: pyStr(code), line: pe.line || ctx.line } };
  }
  let msg;
  try { msg = excMessage(pe) + hintOf(pe); } catch (y) { msg = ''; }
  // value: is it a ValueError, or a class made from it? The practice problems ask for one when the input is not a number.
  return { status: 're', error: { type: cls.name, msg, line: pe.line || ctx.line, value: isSubclass(cls, T.ValueError) } };
}
function execute(ast, stdin, opts = {}) {
  const ctx = makeCtx(stdin, opts);
  const prev = CTX;
  CTX = ctx;
  let res = { status: 'ok', error: null };
  try { execBlock(ast, startProgram(ctx)); }
  catch (x) { res = endWith(x, ctx); }
  finally { CTX = prev; }
  return {
    status: res.status, stdout: ctx.out.join(''), stderr: ctx.errOut.join(''), error: res.error, steps: ctx.steps, ms: now() - ctx.t0,
    usedPrompt: ctx.usedPrompt, inputLeft: ctx.lines.length - ctx.lineIdx,
    deep: !!ctx.deep, // the calls went so deep that the browser's own stack was full
  };
}
// Run a program from its text. The latest programs stay compiled: the judge runs the same one on many inputs.
const RECENT = new Map();
function run(code, stdin, opts) {
  let ast = RECENT.get(code);
  if (!ast) try {
    ast = compile(code);
    if (RECENT.size > 5) RECENT.delete(RECENT.keys().next().value);
    RECENT.set(code, ast);
  } catch (x) { return { status: 'ce', stdout: '', stderr: '', error: { type: x.pyType || 'SyntaxError', msg: x.message, line: x.line || 0 }, steps: 0, ms: 0 }; }
  return execute(ast, stdin, opts);
}

// ===================== Native modules =====================
const fnum = (v, what) => {
  if (typeof v === 'number') return v;
  if (typeof v === 'bigint' || typeof v === 'boolean') return toFloat(v);
  if (userish(v)) {
    const f = userLookup(v.cls, '__float__');
    if (f !== undefined) return toFloat(callDunder(f, v, []));
    if (v instanceof PyBoxed && isNumber(v.v)) return toFloat(v.v);
    const g = userLookup(v.cls, '__index__');
    if (g !== undefined) return toFloat(callDunder(g, v, []));
  }
  throw err('TypeError', `must be real number, not ${typeName(v)}`);
};
const intArg = v => { const b = toIndex(v); if (b === null) throw err('TypeError', `'${typeName(v)}' object cannot be interpreted as an integer`); return b; };
function isqrt(n) {
  if (n < 0n) throw err('ValueError', 'isqrt() argument must be nonnegative');
  if (n < 2n) return n;
  if (n < 4503599627370496n) { let r = BigInt(Math.floor(Math.sqrt(Number(n)))); while (r * r > n) r--; while ((r + 1n) * (r + 1n) <= n) r++; return r; }
  let x = 1n << BigInt(Math.ceil(bitLen(n) / 2));
  for (;;) { const y = (x + n / x) >> 1n; if (y >= x) return x; x = y; }
}
function prodRange(lo, hi) { // lo * (lo+1) * ... * hi
  if (hi - lo < 16n) { let r = 1n; for (let i = lo; i <= hi; i++) r *= i; return r; }
  const mid = (lo + hi) >> 1n;
  return prodRange(lo, mid) * prodRange(mid + 1n, hi);
}
function bigLog(v) { // natural log of a positive int of any size
  const n = bitLen(v);
  if (n < 1000) return Math.log(Number(v));
  const sh = BigInt(n - 60);
  return Math.log(Number(v >> sh)) + Number(sh) * Math.LN2;
}
function mathLog(x, name) {
  if (isIntLike(x)) {
    const v = toBig(x);
    if (v <= 0n) throw err('ValueError', name === 'log' ? 'expected a positive input' : 'expected a positive input');
    return bigLog(v);
  }
  const f = fnum(x);
  if (f <= 0 || Number.isNaN(f)) { if (Number.isNaN(f)) return NaN; throw err('ValueError', `expected a positive input, got ${floatRepr(f)}`); }
  return Math.log(f);
}
function msum(items) { // Shewchuk's exact summation, as math.fsum
  const partials = [];
  let special = 0, inf = 0;
  for (const v of items) {
    let x = fnum(v);
    if (!Number.isFinite(x)) { if (Number.isNaN(x)) special = NaN; else if (inf && inf !== x) special = NaN; else inf = x; continue; }
    let i = 0;
    for (let y of partials) {
      if (Math.abs(x) < Math.abs(y)) { const t = x; x = y; y = t; }
      const hi = x + y, lo = y - (hi - x);
      if (lo) partials[i++] = lo;
      x = hi;
    }
    partials.length = i;
    partials.push(x);
  }
  if (Number.isNaN(special)) throw err('ValueError', '-inf + inf in fsum');
  if (inf) return inf;
  let n = partials.length, hi = 0;
  if (n > 0) {
    hi = partials[--n];
    let lo = 0;
    while (n > 0) {
      const x = hi, y = partials[--n];
      hi = x + y;
      const yr = hi - x;
      lo = y - yr;
      if (lo) break;
    }
    if (n > 0 && ((lo < 0 && partials[n - 1] < 0) || (lo > 0 && partials[n - 1] > 0))) {
      const y = lo * 2, x = hi + y, yr = x - hi;
      if (y === yr) hi = x;
    }
  }
  return hi;
}
function gammaFn(x) {
  if (Number.isInteger(x)) {
    if (x <= 0) throw err('ValueError', 'expected a noninteger or positive integer, got ' + floatRepr(x));
    if (x <= 23) { let r = 1; for (let i = 2; i < x; i++) r *= i; return r; }
  }
  if (x < 0.5) return Math.PI / (Math.sin(Math.PI * x) * gammaFn(1 - x));
  const g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  x -= 1;
  let a = c[0];
  const t = x + g + 0.5;
  for (let i = 1; i < g + 2; i++) a += c[i] / (x + i);
  const r = Math.sqrt(2 * Math.PI) * Math.pow(t, x + 0.5) * Math.exp(-t) * a;
  if (!Number.isFinite(r)) throw err('OverflowError', 'math range error');
  return r;
}
function erfFn(x) {
  if (Number.isNaN(x)) return x;
  const ax = Math.abs(x);
  if (ax < 2.5) { // series
    let sum = ax, term = ax, n = 0;
    const x2 = ax * ax;
    while (Math.abs(term) > 1e-17 * Math.abs(sum)) { n++; term *= -x2 / n; sum += term / (2 * n + 1); }
    const r = (2 / Math.sqrt(Math.PI)) * sum;
    return x < 0 ? -r : r;
  }
  const r = 1 - erfcCF(ax);
  return x < 0 ? -r : r;
}
function erfcCF(x) { // continued fraction, x >= 2.5
  let f = 0;
  for (let n = 60; n >= 1; n--) f = n / 2 / (x + f);
  return Math.exp(-x * x) / Math.sqrt(Math.PI) / (x + f);
}
const erfcFn = x => (Number.isNaN(x) ? x : x >= 2.5 ? erfcCF(x) : x <= -2.5 ? 2 - erfcCF(-x) : 1 - erfFn(x));
nativeModule('math', ns => {
  const F = (name, fn) => { ns[name] = SB(name, fn); ns[name].of = 'math.'; };
  const dom = () => err('ValueError', 'math domain error');
  const rng = () => err('OverflowError', 'math range error');
  const chk = (r, x) => { if (Number.isNaN(r) && !Number.isNaN(x)) throw dom(); if (!Number.isFinite(r) && Number.isFinite(x)) throw rng(); return r; };
  const f1 = (name, fn) => F(name, a => { nargs('math.' + name, a, 1, 1); const x = fnum(a[0]); return chk(fn(x), x); });
  Object.assign(ns, { pi: Math.PI, e: Math.E, tau: 2 * Math.PI, inf: Infinity, nan: NaN });
  F('sqrt', a => {
    nargs('math.sqrt', a, 1, 1);
    const x = fnum(a[0]);
    if (x < 0) throw err('ValueError', `expected a nonnegative input, got ${floatRepr(x)}`);
    return Math.sqrt(x);
  });
  F('isqrt', a => { nargs('math.isqrt', a, 1, 1); return isqrt(intArg(a[0])); });
  for (const [name, fn, dunder] of [['floor', Math.floor, '__floor__'], ['ceil', Math.ceil, '__ceil__'], ['trunc', Math.trunc, '__trunc__']]) {
    F(name, a => {
      nargs('math.' + name, a, 1, 1);
      const x = a[0];
      if (isIntLike(x)) return toBig(x);
      if (userish(x)) { const f = userLookup(x.cls, dunder); if (f !== undefined) return callDunder(f, x, []); }
      const v = fnum(x);
      if (Number.isNaN(v)) throw err('ValueError', 'cannot convert float NaN to integer');
      if (!Number.isFinite(v)) throw err('OverflowError', 'cannot convert float infinity to integer');
      return BigInt(fn(v));
    });
  }
  F('fabs', a => { nargs('math.fabs', a, 1, 1); return Math.abs(fnum(a[0])); });
  F('gcd', a => { let g = 0n; for (const v of a) { let x = absBig(intArg(v)), y = g; while (y) [x, y] = [y, x % y]; g = x; } return g; });
  F('lcm', a => {
    let l = 1n;
    for (const v of a) { const y = absBig(intArg(v)); if (l === 0n || y === 0n) { l = 0n; continue; } let p = l, q = y; while (q) [p, q] = [q, p % q]; l = (l / p) * y; }
    return l;
  });
  F('pow', a => {
    nargs('pow', a, 2, 2);
    const x = fnum(a[0]), y = fnum(a[1]);
    if (x === 0 && y < 0 && Number.isFinite(y)) throw dom();
    if (x < 0 && Number.isFinite(x) && !Number.isInteger(y) && Number.isFinite(y)) throw dom();
    if (x === 1 || y === 0) return 1;
    const r = Math.pow(x, y);
    if (!Number.isFinite(r) && Number.isFinite(x) && Number.isFinite(y)) throw rng();
    return r;
  });
  f1('exp', Math.exp);
  f1('exp2', x => Math.pow(2, x));
  f1('expm1', Math.expm1);
  F('log', a => {
    nargs('log', a, 1, 2);
    const n = mathLog(a[0], 'log');
    if (a.length < 2) return n;
    const d = mathLog(a[1], 'log');
    if (d === 0) throw err('ZeroDivisionError', 'division by zero');
    return n / d;
  });
  F('log2', a => { nargs('math.log2', a, 1, 1); if (isIntLike(a[0]) && toBig(a[0]) > 0n) { const v = toBig(a[0]); if ((v & (v - 1n)) === 0n) return bitLen(v) - 1; } return mathLog(a[0], 'log2') / Math.LN2; });
  F('log10', a => {
    nargs('math.log10', a, 1, 1);
    if (typeof a[0] === 'number' && a[0] > 0) return Math.log10(a[0]);
    if (isIntLike(a[0]) && toBig(a[0]) > 0n && bitLen(toBig(a[0])) < 1000) return Math.log10(Number(toBig(a[0])));
    return mathLog(a[0], 'log10') / Math.LN10;
  });
  F('log1p', a => { nargs('math.log1p', a, 1, 1); const x = fnum(a[0]); if (x <= -1) throw dom(); return Math.log1p(x); });
  for (const name of ['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'sinh', 'cosh', 'tanh', 'asinh', 'acosh', 'atanh', 'cbrt']) f1(name, Math[name]);
  F('atan2', a => { nargs('atan2', a, 2, 2); return Math.atan2(fnum(a[0]), fnum(a[1])); });
  F('hypot', a => Math.hypot(...a.map(x => fnum(x))));
  F('dist', a => {
    nargs('dist', a, 2, 2);
    const p = toArray(a[0]), q = toArray(a[1]);
    if (p.length !== q.length) throw err('ValueError', 'both points must have the same number of dimensions');
    return Math.hypot(...p.map((x, i) => fnum(x) - fnum(q[i])));
  });
  F('degrees', a => fnum(a[0]) * (180 / Math.PI));
  F('radians', a => fnum(a[0]) * (Math.PI / 180));
  F('factorial', a => {
    nargs('math.factorial', a, 1, 1);
    if (typeof a[0] === 'number') throw err('TypeError', "'float' object cannot be interpreted as an integer");
    const n = intArg(a[0]);
    if (n < 0n) throw err('ValueError', 'factorial() not defined for negative values');
    if (n > 300000n) throw err('MemoryError', 'that factorial is too gigantic');
    return n < 2n ? 1n : prodRange(2n, n);
  });
  F('comb', a => {
    nargs('comb', a, 2, 2);
    const n = intArg(a[0]);
    let k = intArg(a[1]);
    if (n < 0n) throw err('ValueError', 'n must be a non-negative integer');
    if (k < 0n) throw err('ValueError', 'k must be a non-negative integer');
    if (k > n) return 0n;
    if (k > n - k) k = n - k;
    if (k > 200000n) throw err('MemoryError', 'that number is too gigantic');
    let r = 1n;
    for (let i = 0n; i < k; i++) r = r * (n - i) / (i + 1n);
    return r;
  });
  F('perm', a => {
    nargs('perm', a, 1, 2);
    const n = intArg(a[0]), k = a.length > 1 && a[1] !== null ? intArg(a[1]) : n;
    if (n < 0n) throw err('ValueError', 'n must be a non-negative integer');
    if (k < 0n) throw err('ValueError', 'k must be a non-negative integer');
    if (k > n) return 0n;
    if (k > 300000n) throw err('MemoryError', 'that number is too gigantic');
    return k === 0n ? 1n : prodRange(n - k + 1n, n);
  });
  F('prod', (a, kw) => {
    const [it, st] = getArgs('prod', a, kw || EMPTY_KW, ['iterable', 'start'], 1);
    let r = st === undefined ? 1n : st;
    const next = getIter(it);
    for (let x = next(); x !== DONE; x = next()) { tick(); r = binop('*', r, x); }
    return r;
  });
  F('fsum', a => { nargs('math.fsum', a, 1, 1); return msum(toArray(a[0])); });
  F('sumprod', a => {
    nargs('sumprod', a, 2, 2);
    const p = toArray(a[0]), q = toArray(a[1]);
    if (p.length !== q.length) throw err('ValueError', 'Inputs are not the same length');
    let r = 0n;
    for (let i = 0; i < p.length; i++) r = binop('+', r, binop('*', p[i], q[i]));
    return r;
  });
  F('isclose', (a, kw) => {
    const [x0, y0, rt, at] = getArgs('isclose', a, kw || EMPTY_KW, ['a', 'b', 'rel_tol', 'abs_tol'], 2);
    const x = fnum(x0), y = fnum(y0), rel = rt === undefined ? 1e-9 : fnum(rt), abs = at === undefined ? 0 : fnum(at);
    if (rel < 0 || abs < 0) throw err('ValueError', 'tolerances must be non-negative');
    if (x === y) return true;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return false;
    const diff = Math.abs(y - x);
    return diff <= Math.abs(rel * y) || diff <= Math.abs(rel * x) || diff <= abs;
  });
  F('isfinite', a => Number.isFinite(fnum(a[0])));
  F('isinf', a => { const x = fnum(a[0]); return x === Infinity || x === -Infinity; });
  F('isnan', a => Number.isNaN(fnum(a[0])));
  F('copysign', a => { const x = Math.abs(fnum(a[0])), y = fnum(a[1]); return y < 0 || Object.is(y, -0) || (Number.isNaN(y) && false) ? -x : x; });
  F('fmod', a => { const x = fnum(a[0]), y = fnum(a[1]); if (y === 0 || !Number.isFinite(x)) { if (Number.isNaN(x) || Number.isNaN(y)) return NaN; throw dom(); } return x % y; });
  F('remainder', a => {
    const x = fnum(a[0]), y = fnum(a[1]);
    if (Number.isNaN(x) || Number.isNaN(y)) return NaN;
    if (!Number.isFinite(x) || y === 0) throw dom();
    if (!Number.isFinite(y)) return x;
    const n = x / y, r = roundHalfEven(n);
    let res = x - r * y;
    if (Math.abs(res) * 2 === Math.abs(y)) res = x - (2 * Math.round(n / 2)) * y;
    return res === 0 ? (x < 0 ? -0 : 0) : res;
  });
  F('modf', a => {
    const x = fnum(a[0]);
    if (!Number.isFinite(x)) return new PyTuple([Number.isNaN(x) ? x : x > 0 ? 0 : -0, x]);
    const ip = Math.trunc(x);
    return new PyTuple([x - ip === 0 && x < 0 ? -0 : x - ip, ip]);
  });
  F('frexp', a => {
    const x = fnum(a[0]);
    if (x === 0 || !Number.isFinite(x)) return new PyTuple([x, 0n]);
    let e = Math.max(-1073, Math.floor(Math.log2(Math.abs(x))) + 1);
    let m = x * Math.pow(2, -e);
    while (Math.abs(m) < 0.5) { m *= 2; e--; }
    while (Math.abs(m) >= 1) { m /= 2; e++; }
    return new PyTuple([m, BigInt(e)]);
  });
  F('ldexp', a => {
    const x = fnum(a[0]), i = Number(intArg(a[1]));
    if (x === 0 || !Number.isFinite(x)) return x;
    let r = x;
    let k = i;
    while (k > 1000) { r *= Math.pow(2, 1000); k -= 1000; }
    while (k < -1000) { r *= Math.pow(2, -1000); k += 1000; }
    r *= Math.pow(2, k);
    if (!Number.isFinite(r)) throw rng();
    return r;
  });
  F('nextafter', (a, kw) => {
    nargs('nextafter', a, 2, 2);
    const x = fnum(a[0]), y = fnum(a[1]), { steps } = kwOnly('nextafter', kw, ['steps']), n = steps === undefined || steps === null ? 1n : toIndex(steps);
    if (n === null) throw err('TypeError', `'${typeName(steps)}' object cannot be interpreted as an integer`);
    if (n < 0n) throw err('ValueError', 'steps must be a non-negative integer');
    if (Number.isNaN(x) || Number.isNaN(y)) return NaN;
    const rank = v => { F64.setFloat64(0, v); const b = F64.getBigUint64(0); return b >> 63n ? (1n << 63n) - b : b; }; // all floats in order, as whole numbers: 0, 1, 2 ...
    const p = rank(x), q = rank(y), r = q > p ? p + n : p - n;
    if (q > p ? r >= q : r <= q) return y;
    F64.setBigUint64(0, r < 0n ? (1n << 63n) - r : r);
    return F64.getFloat64(0);
  });
  F('ulp', a => {
    const x = Math.abs(fnum(a[0]));
    if (!Number.isFinite(x)) return x;
    if (x === Number.MAX_VALUE) return Math.pow(2, 971);
    F64.setFloat64(0, x);
    F64.setBigUint64(0, F64.getBigUint64(0) + 1n);
    return F64.getFloat64(0) - x;
  });
  F('fma', a => fnum(a[0]) * fnum(a[1]) + fnum(a[2]));
  F('gamma', a => gammaFn(fnum(a[0])));
  F('lgamma', a => { const x = fnum(a[0]); if (x <= 0 && Number.isInteger(x)) throw dom(); return Math.log(Math.abs(gammaFn(x))); });
  F('erf', a => erfFn(fnum(a[0])));
  F('erfc', a => erfcFn(fnum(a[0])));
  // the other functions: how many arguments they take
  for (const [n, names] of [[1, 'degrees radians erf erfc gamma lgamma frexp modf isfinite isinf isnan ulp'], [2, 'copysign fmod ldexp remainder'], [3, 'fma']]) for (const k of names.split(' ')) {
    const b = ns[k], f = b.fn, name = 'math.' + k;
    b.fn = a => { nargs(name, a, n, n); return f(a); };
  }
});
nativeModule('cmath', ns => {
  const cx = v => (v instanceof PyComplex ? v : new PyComplex(fnum(v), 0));
  const F = (name, fn) => { ns[name] = SB(name, fn); };
  Object.assign(ns, { pi: Math.PI, e: Math.E, tau: 2 * Math.PI, inf: Infinity, nan: NaN, infj: new PyComplex(0, Infinity), nanj: new PyComplex(0, NaN) });
  const csqrt = z => {
    if (z.re === 0 && z.im === 0) return new PyComplex(0, z.im);
    const r = Math.hypot(z.re, z.im), s = Math.sqrt((r + Math.abs(z.re)) / 2);
    return z.re >= 0 ? new PyComplex(s, z.im / (2 * s)) : new PyComplex(Math.abs(z.im) / (2 * s), z.im >= 0 ? s : -s);
  };
  F('sqrt', a => csqrt(cx(a[0])));
  F('phase', a => { const z = cx(a[0]); return Math.atan2(z.im, z.re); });
  F('polar', a => { const z = cx(a[0]); return new PyTuple([Math.hypot(z.re, z.im), Math.atan2(z.im, z.re)]); });
  F('rect', a => { const r = fnum(a[0]), t = fnum(a[1]); return new PyComplex(r * Math.cos(t), r * Math.sin(t)); });
  F('exp', a => { const z = cx(a[0]), m = Math.exp(z.re); return new PyComplex(m * Math.cos(z.im), m * Math.sin(z.im)); });
  F('log', a => {
    const z = cx(a[0]);
    let r = new PyComplex(Math.log(Math.hypot(z.re, z.im)), Math.atan2(z.im, z.re));
    if (a.length > 1) { const b = cx(a[1]); r = cDiv(r, new PyComplex(Math.log(Math.hypot(b.re, b.im)), Math.atan2(b.im, b.re))); }
    return r;
  });
  F('log10', a => { const z = cx(a[0]); return new PyComplex(Math.log10(Math.hypot(z.re, z.im)), Math.atan2(z.im, z.re) / Math.LN10); });
  F('sin', a => { const z = cx(a[0]); return new PyComplex(Math.sin(z.re) * Math.cosh(z.im), Math.cos(z.re) * Math.sinh(z.im)); });
  F('cos', a => { const z = cx(a[0]); return new PyComplex(Math.cos(z.re) * Math.cosh(z.im), -Math.sin(z.re) * Math.sinh(z.im)); });
  F('isclose', (a, kw) => {
    const x = cx(a[0]), y = cx(a[1]), rel = kw && kw.rel_tol !== undefined ? fnum(kw.rel_tol) : 1e-9, abs = kw && kw.abs_tol !== undefined ? fnum(kw.abs_tol) : 0;
    const d = Math.hypot(x.re - y.re, x.im - y.im);
    return d <= rel * Math.hypot(x.re, x.im) || d <= rel * Math.hypot(y.re, y.im) || d <= abs;
  });
  F('isfinite', a => { const z = cx(a[0]); return Number.isFinite(z.re) && Number.isFinite(z.im); });
  F('isnan', a => { const z = cx(a[0]); return Number.isNaN(z.re) || Number.isNaN(z.im); });
  F('isinf', a => { const z = cx(a[0]); return Math.abs(z.re) === Infinity || Math.abs(z.im) === Infinity; });
});
nativeModule('time', ns => {
  const F = (name, fn) => { ns[name] = SB(name, fn); };
  const t0 = Date.now() / 1000 - now() / 1000;
  F('time', () => t0 + now() / 1000);
  F('time_ns', () => BigInt(Math.round((t0 + now() / 1000) * 1e9)));
  F('perf_counter', () => now() / 1000);
  F('perf_counter_ns', () => BigInt(Math.round(now() * 1e6)));
  F('monotonic', () => now() / 1000);
  F('monotonic_ns', () => BigInt(Math.round(now() * 1e6)));
  F('process_time', () => (now() - CTX.t0) / 1000);
  F('process_time_ns', () => BigInt(Math.round((now() - CTX.t0) * 1e6)));
  F('sleep', a => { const s = fnum(a[0]); if (s < 0) throw err('ValueError', 'sleep length must be non-negative'); return null; });
  const tm = d => new PyTuple([BigInt(d.getFullYear()), BigInt(d.getMonth() + 1), BigInt(d.getDate()), BigInt(d.getHours()), BigInt(d.getMinutes()), BigInt(d.getSeconds()), BigInt((d.getDay() + 6) % 7), BigInt(Math.floor((d - new Date(d.getFullYear(), 0, 1)) / 864e5) + 1), -1n]);
  F('localtime', a => tm(a.length && a[0] !== null ? new Date(fnum(a[0]) * 1000) : new Date()));
  F('gmtime', a => { const d = a.length && a[0] !== null ? new Date(fnum(a[0]) * 1000) : new Date(); return tm(new Date(d.getTime() + d.getTimezoneOffset() * 60000)); });
  F('ctime', a => new Date(a.length && a[0] !== null ? fnum(a[0]) * 1000 : Date.now()).toString().slice(0, 24));
  F('strftime', a => {
    const f = reqStr(a[0], 'strftime() argument 1'), t = a.length > 1 ? toArray(a[1]).map(x => Number(x)) : null;
    const d = t ? new Date(t[0], t[1] - 1, t[2], t[3], t[4], t[5]) : new Date();
    const p = (n, w = 2) => String(n).padStart(w, '0');
    const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return f.replace(/%([a-zA-Z%])/g, (m, c) => ({
      Y: d.getFullYear(), m: p(d.getMonth() + 1), d: p(d.getDate()), H: p(d.getHours()), M: p(d.getMinutes()), S: p(d.getSeconds()),
      y: p(d.getFullYear() % 100), A: DAYS[d.getDay()], a: DAYS[d.getDay()].slice(0, 3), B: MONTHS[d.getMonth()], b: MONTHS[d.getMonth()].slice(0, 3),
      j: p(Math.floor((d - new Date(d.getFullYear(), 0, 1)) / 864e5) + 1, 3), p: d.getHours() < 12 ? 'AM' : 'PM', I: p((d.getHours() + 11) % 12 + 1), '%': '%',
    }[c] ?? m));
  });
});
