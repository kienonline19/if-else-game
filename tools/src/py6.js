
// ===================== Streams, modules and running programs =====================
// A class written in JavaScript: methods get [self, ...args] (and kw), like Python methods.
for (const t in T) { guardClass(T[t]); ofClass(T[t]); }
// The built-in functions of a class say its name in their errors: dict.fromkeys() takes no keyword arguments.
function ofClass(c) {
  for (const k in c.d) { let b = c.d[k]; if (b instanceof PyStaticMethod || b instanceof PyClassMethod) b = b.f; if (b instanceof PyBuiltin && !b.of) b.of = c.name + '.'; }
}
function nativeClass(name, module, methods, bases, sizes) {
  const c = new PyClass(name, bases || [T.object]);
  c.mro = c3(c);
  c.module = module;
  c.user = true;
  c.layout = layoutOf(c.bases);
  for (const k in methods) { const v = methods[k]; c.d[k] = typeof v === 'function' ? MB(k, v) : v; }
  if (/^(deque|defaultdict|Pattern|Match|KeyWrapper)$/.test(name)) c.slots = new Set(); // no __dict__
  if (c.slots || /^(OrderedDict|partial|SimpleNamespace|TypeVar|TypeAliasType|TextIOWrapper|BufferedReader|StringIO|BytesIO)$/.test(name)) c.tp = module + '.' + name; // written in C: errors name the module, too
  guardClass(c, sizes ? callSizes(sizes) : null);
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
function inReadline(n = -1) { // n: at most so many characters
  if (CTX.lineIdx >= CTX.lines.length) return '';
  const s = CTX.lines[CTX.lineIdx].slice(CTX.col) + '\n';
  if (n >= 0 && n < s.length) { CTX.col += n; return s.slice(0, n); }
  CTX.lineIdx++; CTX.col = 0;
  return s;
}
// f.readlines(hint): lines until they have that many characters together.
function manyLines(read, hint) { const out = []; let n = 0; for (let s = read(); s; s = read()) { out.push(s); n += s.length; if (hint > 0 && n >= hint) break; } return out; }
const readSize = v => { if (v !== undefined && v !== null && toIndex(v) === null) throw err('TypeError', `argument should be integer or None, not '${typeName(v)}'`); return optInt(v); };
const utf8Bytes = s => new PyBytes(encodeStr(s, 'utf-8', 'replace'), false);
const optInt = v => (v === undefined || v === null ? -1 : idxArg(v));
const TextIO = nativeClass('TextIOWrapper', '_io', {
  read: a => (a[0].kind === 'in' ? inRead(readSize(a[1])) : unreadable()),
  readline: a => (a[0].kind === 'in' ? inReadline(a[1] === undefined ? -1 : idxArg(a[1])) : unreadable()),
  readlines: a => { if (a[0].kind !== 'in') unreadable(); return manyLines(() => inReadline(), optInt(a[1])); },
  write: a => {
    if (a[0].kind === 'in') throw err('UnsupportedOperation', 'not writable');
    if (typeof a[1] !== 'string') throw err('TypeError', `write() argument must be str, not ${argName(a[1])}`);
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
function unreadable() { throw err('UnsupportedOperation', 'not readable'); }
const BufIO = nativeClass('BufferedReader', '_io', {
  read: a => { const s = inRead(optInt(a[1])); return utf8Bytes(s); },
  readline: a => utf8Bytes(inReadline(optInt(a[1]))),
  readlines: a => manyLines(() => inReadline(), optInt(a[1])).map(utf8Bytes),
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
const FILE_SIZES = '0 close flush getvalue readable writable seekable tell isatty fileno detach,1 write writelines,0-1 read readline readlines truncate,1-2 seek';
// io.StringIO, io.BytesIO (file = false) and the files that open() makes. o.buf: the whole content, o.pos: where to go on.
function strIOClass(name, module, bytes, file) {
  const out = s => (bytes ? fromLatin(s, false) : s), chkOpen = (o, dot) => { if (o.closed) throw err('ValueError', `I/O operation on closed file${file || bytes || dot ? '.' : ''}`); };
  const take = (o, end) => { const s = o.buf.slice(o.pos, end); o.pos += s.length; return s; };
  const line = (o, n) => { const j = o.buf.indexOf('\n', o.pos), end = j < 0 ? o.buf.length : j + 1; return take(o, n >= 0 ? Math.min(end, o.pos + n) : end); };
  const oneNewline = (o, s) => (o.universal ? s.replace(/\r\n?/g, '\n') : s); // newline=None
  const c = nativeClass(name, module, {
    __init__: (a, kw) => {
      const [init, nl] = getArgs(name, a.slice(1), kw || EMPTY_KW, bytes ? ['initial_bytes'] : ['initial_value', 'newline']), o = a[0];
      if (nl !== undefined && nl !== null && typeof nl !== 'string') throw err('TypeError', `StringIO() argument 2 must be str or None, not ${typeName(nl)}`);
      if (nl !== undefined && nl !== null && !['', '\n', '\r', '\r\n'].includes(nl)) throw err('ValueError', `illegal newline value: ${strRepr(nl)}`);
      if (init !== undefined && init !== null && !bytes && typeof init !== 'string') throw err('TypeError', `initial_value must be str or None, not ${typeName(init)}`);
      if (bytes && init !== undefined && init !== null && !(init instanceof PyBytes)) throw err('TypeError', `a bytes-like object is required, not '${typeName(init)}'`);
      o.universal = nl === null;
      o.buf = init === undefined || init === null ? '' : bytes ? latin1(init.a) : oneNewline(o, init);
      o.pos = 0; o.closed = false; o.mode = 'r+';
      return null;
    },
    read: a => { const o = a[0], n = readSize(a[1]); chkOpen(o); return out(take(o, n < 0 ? o.buf.length : o.pos + n)); },
    readline: a => { const n = readSize(a[1]); chkOpen(a[0]); return out(line(a[0], n)); },
    readlines: a => { const n = readSize(a[1]); chkOpen(a[0]); return manyLines(() => line(a[0], -1), n).map(out); },
    write: a => {
      const o = a[0];
      if (!bytes && typeof a[1] !== 'string') throw err('TypeError', file ? `write() argument must be str, not ${argName(a[1])}` : `string argument expected, got '${typeName(a[1])}'`);
      if (bytes && !(a[1] instanceof PyBytes)) throw err('TypeError', `a bytes-like object is required, not '${typeName(a[1])}'`);
      chkOpen(o);
      if (o.mode === 'r') throw err('UnsupportedOperation', file && bytes ? 'write' : 'not writable');
      const s = bytes ? latin1(a[1].a) : oneNewline(o, a[1]);
      if (o.mode === 'a') o.pos = o.buf.length;
      if (s) o.buf = o.buf.slice(0, o.pos).padEnd(o.pos, '\0') + s + o.buf.slice(o.pos + s.length); // after the end: zeros in between
      o.pos += s.length;
      if (o.file) CTX.files.set(o.file, o.buf);
      return BigInt(bytes ? s.length : strLen(a[1]));
    },
    writelines: a => { chkOpen(a[0]); const next = getIter(a[1]); for (let s = next(); s !== DONE; s = next()) callMethod(a[0], 'write', [s], null); return null; },
    getvalue: a => { chkOpen(a[0]); return out(a[0].buf); },
    seek: a => {
      const o = a[0], n = idxArg(a[1]), from = a.length > 2 ? idxArg(a[2]) : 0;
      chkOpen(o);
      if (from < 0 || from > 2) throw err('ValueError', `invalid whence (${from}, should be 0, 1 or 2)`.replace('i', bytes ? 'i' : 'I'));
      if (from && n && !bytes) throw file ? err('UnsupportedOperation', `can't do nonzero ${from === 1 ? 'cur' : 'end'}-relative seeks`) : err('OSError', "Can't do nonzero cur-relative seeks");
      if (!from && n < 0) throw err('ValueError', bytes ? `negative seek value ${n}` : file ? `negative seek position ${n}` : `Negative seek position ${n}`);
      o.pos = Math.max(0, n + (from === 2 ? o.buf.length : from === 1 ? o.pos : 0));
      return BigInt(o.pos);
    },
    tell: a => { chkOpen(a[0]); return BigInt(a[0].pos); },
    truncate: a => {
      const o = a[0];
      chkOpen(o);
      const n = a.length > 1 && a[1] !== null ? idxArg(a[1]) : o.pos;
      if (n < 0) throw err('ValueError', bytes ? `negative size value ${n}` : `Negative size value ${n}`);
      o.buf = o.buf.slice(0, n);
      if (o.file) CTX.files.set(o.file, o.buf);
      return BigInt(n);
    },
    close: a => { a[0].closed = true; return null; },
    flush: a => { if (file) chkOpen(a[0]); return null; },
    readable: a => { chkOpen(a[0]); return !file || a[0].mode === 'r' || a[0].mode === 'r+'; },
    writable: a => { chkOpen(a[0]); return a[0].mode !== 'r'; },
    seekable: a => { chkOpen(a[0]); return true; },
    isatty: a => { chkOpen(a[0], true); return false; },
    fileno: () => { throw err('UnsupportedOperation', 'fileno'); },
    detach: () => { throw err('UnsupportedOperation', 'detach'); },
    __iter__: a => { chkOpen(a[0], true); return a[0]; },
    __next__: a => { chkOpen(a[0]); const s = line(a[0], -1); if (!s) throw stopIteration(null); return out(s); },
    __enter__: a => { chkOpen(a[0], true); return a[0]; },
    __exit__: a => { a[0].closed = true; return false; },
    closed: prop('closed', o => o.closed),
    ...(file ? { name: prop('name', o => o.name), mode: prop('mode', o => o.mode), encoding: prop('encoding', () => 'utf-8') } : bytes ? {} : { encoding: prop('encoding', () => null), newlines: prop('newlines', () => null) }),
  }, null, FILE_SIZES);
  return c;
}
const MemFile = strIOClass('TextIOWrapper', '_io', false, true);
const MemBin = strIOClass('BufferedReader', '_io', true, true);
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
      nargs('sys.setrecursionlimit', a, 1, 1);
      const n = toIndex(a[0]);
      if (n === null) throw err('TypeError', "'" + typeName(a[0]) + "' object cannot be interpreted as an integer");
      if (n > 2147483647n || n < -2147483648n) throw err('OverflowError', 'Python int too large to convert to C int');
      if (n < 1n) throw err('ValueError', 'recursion limit must be greater or equal than 1');
      if (n <= BigInt(CTX.depth + 1)) throw err('RecursionError', `cannot set the recursion limit to ${n} at the recursion depth ${CTX.depth + 1}: the limit is too low`);
      CTX.recLimit = n > 1000000n ? 1000000 : Number(n);
      return null;
    }),
    getrecursionlimit: B('getrecursionlimit', a => { nargs('sys.getrecursionlimit', a, 0, 0); return BigInt(CTX.recLimit); }),
    set_int_max_str_digits: B('set_int_max_str_digits', (a, kw) => {
      const n = idxArg(getArgs('set_int_max_str_digits', a, kw || EMPTY_KW, ['maxdigits'], 1)[0]);
      if (n !== 0 && n < 640) throw err('ValueError', 'maxdigits must be >= 640 or 0 for unlimited');
      CTX.maxDigits = n;
      return null;
    }),
    get_int_max_str_digits: B('get_int_max_str_digits', a => { nargs('sys.get_int_max_str_digits', a, 0, 0); return BigInt(CTX.maxDigits); }),
    getsizeof: B('getsizeof', named('getsizeof(object, default=)', a => {
      const v = a[0];
      if (typeof v === 'bigint') return BigInt(28 + 4 * Math.max(0, Math.ceil(bitLen(v) / 30) - 1));
      if (typeof v === 'string') return BigInt(41 + strLen(v));
      if (Array.isArray(v)) return BigInt(56 + 8 * v.length);
      return 64n;
    })),
    exc_info: B('exc_info', a => {
      nargs('sys.exc_info', a, 0, 0);
      const cur = CTX.excStack[CTX.excStack.length - 1];
      if (!cur) return new PyTuple([null, null, null]);
      const e = excOf(cur);
      return new PyTuple([e.cls, e, null]);
    }),
    exception: B('exception', () => { const cur = CTX.excStack[CTX.excStack.length - 1]; return cur ? excOf(cur) : null; }),
    intern: B('intern', a => { nargs('sys.intern', a, 1, 1); return reqStr(a[0], 'intern() argument'); }),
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
const C_CLASSES = { datetime: ['date', 'datetime', 'time', 'timedelta', 'timezone', 'tzinfo'], decimal: ['Decimal', 'Context'] };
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
  try { execBlock(ast, env); for (const c of C_CLASSES[name] || []) ns[c].tp = name + '.' + c; }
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
// The logarithm f of a float, or of a whole number of any size.
function mathLog(x, f) {
  if (isIntLike(x)) {
    const v = toBig(x), d = Number(v);
    if (v <= 0n) throw err('ValueError', 'expected a positive input');
    if (d !== Infinity) return f(d);
    const n = bitLen(v), s = BigInt(n - 64), top = v >> s; // v = m * 2^n, with m rounded to a float
    return f(Number(top << s === v ? top : top | 1n) / 2 ** 64) + f(2) * n;
  }
  const y = fnum(x);
  if (y <= 0) throw err('ValueError', `expected a positive input, got ${floatRepr(y)}`);
  return Number.isNaN(y) ? y : f(y);
}
function msum(items) { // Shewchuk's exact summation, as math.fsum
  const partials = [];
  let special = 0, inf = 0;
  for (const v of items) {
    const given = fnum(v);
    let x = given, i = 0;
    for (let y of partials) {
      if (Math.abs(x) < Math.abs(y)) { const t = x; x = y; y = t; }
      const hi = x + y, lo = y - (hi - x);
      if (lo) partials[i++] = lo;
      x = hi;
    }
    partials.length = i;
    if (Number.isFinite(x)) { if (x) partials.push(x); continue; }
    if (Number.isFinite(given)) throw err('OverflowError', 'intermediate overflow in fsum');
    if (!Number.isNaN(given)) inf += given;
    special += given;
    partials.length = 0;
  }
  if (special) return special;
  if (Number.isNaN(special)) { if (Number.isNaN(inf)) throw err('ValueError', '-inf + inf in fsum'); return NaN; }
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
nativeModule('math', ns => {
  const F = (name, fn) => { ns[name] = SB(name, fn); ns[name].of = 'math.'; };
  const dom = () => err('ValueError', 'math domain error');
  const rng = () => err('OverflowError', 'math range error');
  Object.assign(ns, { pi: Math.PI, e: Math.E, tau: 2 * Math.PI, inf: Infinity, nan: NaN });
  // A function of one number: the numbers it takes, and what CPython says about the others.
  const one = (fns, takes, what) => {
    for (const name in fns) F(name, a => {
      nargs('math.' + name, a, 1, 1);
      const x = fnum(a[0]);
      if (Number.isNaN(x)) return x;
      if (takes && !takes(x)) throw err('ValueError', `expected ${what}, got ${floatRepr(x)}`);
      const r = fns[name](x);
      if (!Number.isFinite(r) && Number.isFinite(x)) throw rng();
      return r;
    });
  };
  one({ sqrt: Math.sqrt }, x => x >= 0, 'a nonnegative input');
  one({ sin: sinOf, cos: cosOf, tan: tanOf }, Number.isFinite, 'a finite input');
  one({ asin: asinOf, acos: acosOf }, x => x >= -1 && x <= 1, 'a number in range from -1 up to 1');
  one({ acosh: acoshOf }, x => x >= 1, 'argument value not less than 1');
  one({ atanh: atanhOf }, x => x > -1 && x < 1, 'a number between -1 and 1');
  one({ log1p: log1pOf }, x => x > -1, 'argument value > -1');
  one({ gamma: gammaOf }, x => x > 0 || (!Number.isInteger(x) && x !== -Infinity), 'a noninteger or positive integer');
  one({ lgamma: lgammaOf }, x => x > 0 || !Number.isInteger(x), 'a noninteger or positive integer');
  one({ exp: expOf, exp2: x => 2 ** x, expm1: expm1Of, atan: atanOf, sinh: sinhOf, cosh: coshOf, tanh: tanhOf, asinh: asinhOf, cbrt: cbrtOf, erf: erfOf, erfc: erfcOf });
  F('isqrt', a => { nargs('math.isqrt', a, 1, 1); return isqrt(intArg(a[0])); });
  for (const [name, fn, dunder] of [['floor', Math.floor, '__floor__'], ['ceil', Math.ceil, '__ceil__'], ['trunc', Math.trunc, '__trunc__']]) {
    F(name, a => {
      nargs('math.' + name, a, 1, 1);
      const x = a[0];
      if (isIntLike(x)) return toBig(x);
      if (userish(x)) { const f = userLookup(x.cls, dunder); if (f !== undefined) return callDunder(f, x, []); }
      if (name === 'trunc' && !isNumber(x) && !userish(x)) throw err('TypeError', `type ${typeName(x)} doesn't define __trunc__ method`);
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
    const r = powOf(x, y);
    if (!Number.isFinite(r) && Number.isFinite(x) && Number.isFinite(y)) throw rng();
    return r;
  });
  F('log', a => {
    nargs('log', a, 1, 2);
    const n = mathLog(a[0], logOf);
    if (a.length < 2) return n;
    const d = mathLog(a[1], logOf);
    if (d === 0) throw err('ZeroDivisionError', 'division by zero');
    return n / d;
  });
  F('log2', a => { nargs('math.log2', a, 1, 1); return mathLog(a[0], log2Of); });
  F('log10', a => { nargs('math.log10', a, 1, 1); return mathLog(a[0], log10Of); });
  F('atan2', a => { nargs('atan2', a, 2, 2); return atan2Of(fnum(a[0]), fnum(a[1])); });
  F('hypot', a => hypotOf(a.map(x => fnum(x))));
  F('dist', a => {
    nargs('dist', a, 2, 2);
    const p = toArray(a[0]), q = toArray(a[1]);
    if (p.length !== q.length) throw err('ValueError', 'both points must have the same number of dimensions');
    return hypotOf(p.map((x, i) => fnum(x) - fnum(q[i])));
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
    const n = intArg(a[0]), all = a.length < 2 || a[1] === null, k = all ? n : intArg(a[1]);
    if (all && n < 0n) throw err('ValueError', 'factorial() not defined for negative values');
    if (n < 0n) throw err('ValueError', 'n must be a non-negative integer');
    if (k < 0n) throw err('ValueError', 'k must be a non-negative integer');
    if (k > n) return 0n;
    if (k > 300000n) throw err('MemoryError', 'that number is too gigantic');
    return k === 0n ? 1n : prodRange(n - k + 1n, n);
  });
  F('prod', (a, kw) => {
    posOnly('prod', a, 1, 2);
    const it = a[0], { start } = kwOnly('prod', kw, ['start']);
    let r = start === undefined ? 1n : start;
    const next = getIter(it);
    for (let x = next(); x !== DONE; x = next()) { tick(); r = binop('*', r, x); }
    return r;
  });
  F('fsum', a => { nargs('math.fsum', a, 1, 1); return msum(toArray(a[0])); });
  F('sumprod', a => {
    nargs('sumprod', a, 2, 2);
    const p = toArray(a[0]), q = toArray(a[1]);
    let total = 0n, i = 0;
    if (p.length !== q.length) throw err('ValueError', 'Inputs are not the same length');
    while (i < p.length && typeof p[i] === 'bigint' && typeof q[i] === 'bigint') { total += p[i] * q[i]; i++; }
    // pairs with a float: added up with three times the digits, until another kind of pair or an overflow comes
    let hi = 0, lo = 0, tiny = 0, used = false;
    const sum2 = (x, y) => { const s = x + y, z = s - x; return [s, (x - (s - z)) + (y - z)]; };
    for (; i < p.length && isNumber(p[i]) && isNumber(q[i]) && (typeof p[i] === 'number' || typeof q[i] === 'number'); i++) {
      const x = Number(p[i]), y = Number(q[i]), r = x * y, [top, rest] = sum2(hi, r);
      if (!Number.isFinite(top)) break;
      const [low, a1] = sum2(lo, mulRest(x, y, r)), [mid, a2] = sum2(low, rest);
      hi = top; lo = mid; tiny = tiny + a1 + a2; used = true;
    }
    if (used) { const [s, e] = sum2(lo, hi); total = binop('+', total, tiny + e + s); }
    for (; i < p.length; i++) total = binop('+', total, binop('*', p[i], q[i]));
    return total;
  });
  F('isclose', (a, kw) => {
    if (a.length > 2) posOnly('isclose', a, 2, 4);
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
    const ax = Math.abs(x), ay = Math.abs(y), m = ax % ay, c = ay - m; // exact, as CPython does it
    const r = m < c ? m : m > c ? -c : m - 2 * ((0.5 * (ax - m)) % ay);
    return x < 0 || Object.is(x, -0) ? -r : r;
  });
  F('modf', a => {
    const x = fnum(a[0]);
    if (!Number.isFinite(x)) return new PyTuple([Number.isNaN(x) ? x : x > 0 ? 0 : -0, x]);
    const ip = Math.trunc(x);
    return new PyTuple([signAs(x - ip, x), ip]);
  });
  F('frexp', a => {
    const x = fnum(a[0]);
    if (x === 0 || !Number.isFinite(x)) return new PyTuple([x, 0n]);
    let e = Math.floor(Math.log2(Math.abs(x))) + 1, m = timesPow2(x, -e);
    while (Math.abs(m) < 0.5) { m *= 2; e--; }
    while (Math.abs(m) >= 1) { m /= 2; e++; }
    return new PyTuple([m, BigInt(e)]);
  });
  F('ldexp', a => {
    const x = fnum(a[0]), i = toIndex(a[1]);
    if (i === null) throw err('TypeError', 'Expected an int as second argument to ldexp.');
    if (x === 0 || !Number.isFinite(x)) return x;
    const r = timesPow2(x, Math.max(-5000, Math.min(5000, Number(i))));
    if (!Number.isFinite(r)) throw rng();
    return r;
  });
  F('nextafter', (a, kw) => {
    posOnly('nextafter', a, 2, 3);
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
  F('fma', a => { // x * y + z, rounded once
    const [x, y, z] = a.map(v => fnum(v)), p = x * y;
    let r = p + z;
    if ([x, y, z].every(Number.isFinite)) {
      if (x !== 0 && y !== 0 && z !== 0 || p === 0 && x !== 0 && y !== 0) r = mulAdd(bitsOf(x), bitsOf(y), bitsOf(z));
      if (!Number.isFinite(r)) throw err('OverflowError', 'overflow in fma');
    } else if (Number.isNaN(r) && ![x, y, z].some(Number.isNaN)) {
      if (Number.isFinite(x) && Number.isFinite(y)) return z;
      throw err('ValueError', 'invalid operation in fma');
    }
    return r;
  });
  // the other functions: how many arguments they take
  for (const [n, names] of [[1, 'degrees radians frexp modf isfinite isinf isnan ulp'], [2, 'copysign fmod ldexp remainder'], [3, 'fma']]) for (const k of names.split(' ')) {
    const b = ns[k], f = b.fn, name = 'math.' + k;
    b.fn = a => { nargs(name, a, n, n); return f(a); };
  }
});
nativeModule('cmath', ns => { // CPython's formulas
  const C = (re, im) => new PyComplex(re, im), LARGE = Number.MAX_VALUE / 4, LOG_LARGE = 708, dom = () => err('ValueError', 'math domain error');
  const cx = v => {
    if (v instanceof PyComplex) return v;
    if (userish(v)) { const f = userLookup(v.cls, '__complex__'); if (f !== undefined) return callDunder(f, v, []); }
    return C(fnum(v), 0);
  };
  const big = z => Math.abs(z.re) > LARGE || Math.abs(z.im) > LARGE, bigLog = z => logOf(hypotOf([z.re / 2, z.im / 2])) + Math.LN2 * 2;
  const timesI = z => C(-z.im, z.re), byI = z => C(z.im, -z.re), times = (x, s) => (s === 0 ? signAs(s, x) * signAs(1, s) : x * s);
  const turn = (z, r, i) => { // (r * cos, i * sin) of the imaginary part
    if (Math.abs(z.im) === Infinity && Number.isFinite(z.re)) throw dom();
    return C(times(r, cosOf(z.im)), times(i, sinOf(z.im)));
  };
  const fns = {
    sqrt(z) {
      if (z.re === 0 && z.im === 0) return C(0, z.im);
      if (Math.abs(z.im) === Infinity) return C(Infinity, z.im);
      if (Math.abs(z.re) === Infinity) { const o = Number.isNaN(z.im) ? NaN : signAs(0, z.im); return z.re > 0 ? C(Infinity, o) : C(Math.abs(o), Number.isNaN(z.im) ? Infinity : signAs(Infinity, z.im)); }
      let x = Math.abs(z.re), s;
      const y = Math.abs(z.im);
      if (x < 2.3e-308 && y < 2.3e-308) { x *= 2 ** 54; s = Math.sqrt(x + hypotOf([x, y * 2 ** 54])) * 2 ** -27 / Math.SQRT2; } else { x /= 8; s = 2 * Math.sqrt(x + hypotOf([x, y / 8])); }
      const d = y / (2 * s);
      return z.re >= 0 ? C(s, signAs(d, z.im)) : C(d, signAs(s, z.im));
    },
    log(z) {
      const x = Math.abs(z.re), y = Math.abs(z.im), im = atan2Of(z.im, z.re);
      if (x === 0 && y === 0) throw dom();
      if (big(z)) return C(x === Infinity || y === Infinity ? Infinity : logOf(hypotOf([x / 2, y / 2])) + Math.LN2, im);
      if (x < 2.3e-308 && y < 2.3e-308) return C(logOf(hypotOf([x * 2 ** 53, y * 2 ** 53])) - 53 * Math.LN2, im);
      const h = hypotOf([x, y]), m = Math.max(x, y), n = Math.min(x, y);
      return C(h >= 0.71 && h <= 1.73 ? log1pOf((m - 1) * (m + 1) + n * n) / 2 : logOf(h), im);
    },
    log10(z) { const r = fns.log(z); return C(r.re / Math.LN10, r.im / Math.LN10); },
    exp(z) {
      const big = z.re > LOG_LARGE, l = expOf(big ? z.re - 1 : z.re), r = turn(z, l, l);
      return big ? C(r.re * Math.E, r.im * Math.E) : r;
    },
    sinh(z) {
      if (Math.abs(z.re) > LOG_LARGE) { const x = z.re - Math.sign(z.re), r = turn(z, sinhOf(x), coshOf(x)); return C(r.re * Math.E, r.im * Math.E); }
      return turn(z, sinhOf(z.re), coshOf(z.re));
    },
    cosh(z) {
      if (Math.abs(z.re) > LOG_LARGE) { const x = z.re - Math.sign(z.re), r = turn(z, coshOf(x), sinhOf(x)); return C(r.re * Math.E, r.im * Math.E); }
      return turn(z, coshOf(z.re), sinhOf(z.re));
    },
    tanh(z) {
      if (Math.abs(z.im) === Infinity && Number.isFinite(z.re)) throw dom();
      if (Number.isNaN(z.re)) return C(NaN, z.im === 0 ? z.im : NaN);
      if (Math.abs(z.re) > LOG_LARGE) return C(Math.sign(z.re), 4 * sinOf(z.im) * cosOf(z.im) * expOf(-2 * Math.abs(z.re)));
      const tx = tanhOf(z.re), ty = tanOf(z.im), c = 1 / coshOf(z.re), t = tx * ty, den = 1 + t * t;
      return C(tx * (1 + ty * ty) / den, ty / den * c * c);
    },
    asinh(z) {
      if (Number.isNaN(z.re) && z.im === 0) return z;
      if (big(z)) return C(z.im >= 0 ? signAs(bigLog(z), z.re) : -signAs(bigLog(z), -z.re), atan2Of(z.im, Math.abs(z.re)));
      const p = fns.sqrt(C(1 + z.im, -z.re)), q = fns.sqrt(C(1 - z.im, z.re));
      return C(asinhOf(p.re * q.im - q.re * p.im), atan2Of(z.im, p.re * q.re - p.im * q.im));
    },
    acosh(z) {
      if (big(z)) return C(bigLog(z), atan2Of(z.im, z.re));
      const p = fns.sqrt(C(z.re - 1, z.im)), q = fns.sqrt(C(z.re + 1, z.im));
      return C(asinhOf(p.re * q.re + p.im * q.im), 2 * atan2Of(p.im, q.re));
    },
    atanh(z) {
      if (isNeg(z.re)) { const r = fns.atanh(C(-z.re, -z.im)); return C(-r.re, -r.im); }
      const y = Math.abs(z.im);
      if (z.re > 6.7e153 || y > 6.7e153) { const h = hypotOf([z.re / 2, z.im / 2]); return C(h === Infinity ? 0 : z.re / 4 / h / h, -signAs(Math.PI / 2, -z.im)); }
      if (z.re === 1 && y < 1.5e-154) { if (y === 0) throw dom(); return C(-logOf(Math.sqrt(y) / Math.sqrt(hypotOf([y, 2]))), signAs(atan2Of(2, -y) / 2, z.im)); }
      return C(log1pOf(4 * z.re / ((1 - z.re) * (1 - z.re) + y * y)) / 4, -atan2Of(-2 * z.im, (1 - z.re) * (1 + z.re) - y * y) / 2);
    },
    acos(z) {
      if (big(z)) return C(atan2Of(Math.abs(z.im), z.re), z.re < 0 ? -signAs(bigLog(z), z.im) : signAs(bigLog(z), -z.im));
      const p = fns.sqrt(C(1 - z.re, -z.im)), q = fns.sqrt(C(1 + z.re, z.im));
      return C(2 * atan2Of(p.re, q.re), asinhOf(q.re * p.im - q.im * p.re));
    },
    sin: z => byI(fns.sinh(timesI(z))), cos: z => fns.cosh(timesI(z)), tan: z => byI(fns.tanh(timesI(z))),
    asin: z => byI(fns.asinh(timesI(z))), atan: z => byI(fns.atanh(timesI(z))),
  };
  const F = (name, n, fn) => { ns[name] = SB(name, a => { nargs('cmath.' + name, a, n, n); return fn(...a); }); };
  Object.assign(ns, { pi: Math.PI, e: Math.E, tau: 2 * Math.PI, inf: Infinity, nan: NaN, infj: C(0, Infinity), nanj: C(0, NaN) });
  const checked = (r, z) => { if ((Math.abs(r.re) === Infinity || Math.abs(r.im) === Infinity) && Number.isFinite(z.re) && Number.isFinite(z.im)) throw err('OverflowError', 'math range error'); return r; };
  for (const name in fns) F(name, 1, v => { const z = cx(v); return checked(fns[name](z), z); });
  ns.log = SB('log', a => { nargs('log', a, 1, 2); const z = cx(a[0]), b = a.length > 1 ? cx(a[1]) : null, r = b && z.re === 0 && z.im === 0 ? C(-Infinity, atan2Of(z.im, z.re)) : fns.log(z); if (!b) return r; const d = fns.log(b); if (d.re === 0 && d.im === 0) throw dom(); return cDiv(r, d); });
  F('phase', 1, v => { const z = cx(v); return atan2Of(z.im, z.re); });
  F('polar', 1, v => { const z = cx(v), r = hypotOf([z.re, z.im]); checked(C(r, 0), z); return new PyTuple([r, atan2Of(z.im, z.re)]); });
  ns.rect = SB('rect', a => { nargs('rect', a, 2, 2); const r = fnum(a[0]), t = fnum(a[1]); if (Math.abs(t) === Infinity && r !== 0 && !Number.isNaN(r)) throw dom(); return r === 0 && !Number.isFinite(t) ? C(0, 0) : C(r * cosOf(t), times(r, sinOf(t))); });
  ns.isclose = SB('isclose', (a, kw) => {
    if (a.length > 2) posOnly('isclose', a, 2, 4);
    const [x0, y0, rt, at] = getArgs('isclose', a, kw || EMPTY_KW, ['a', 'b', 'rel_tol', 'abs_tol'], 2);
    const x = cx(x0), y = cx(y0), rel = rt === undefined ? 1e-9 : fnum(rt), abs = at === undefined ? 0 : fnum(at);
    if (rel < 0 || abs < 0) throw err('ValueError', 'tolerances must be non-negative');
    if (x.re === y.re && x.im === y.im) return true;
    if ([x.re, x.im, y.re, y.im].some(v => Math.abs(v) === Infinity)) return false;
    const d = hypotOf([x.re - y.re, x.im - y.im]);
    return d <= rel * hypotOf([y.re, y.im]) || d <= rel * hypotOf([x.re, x.im]) || d <= abs;
  });
  F('isfinite', 1, v => { const z = cx(v); return Number.isFinite(z.re) && Number.isFinite(z.im); });
  F('isnan', 1, v => { const z = cx(v); return Number.isNaN(z.re) || Number.isNaN(z.im); });
  F('isinf', 1, v => { const z = cx(v); return Math.abs(z.re) === Infinity || Math.abs(z.im) === Infinity; });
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
