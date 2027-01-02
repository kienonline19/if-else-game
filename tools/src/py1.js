// ===================== PyMini: a Python 3 interpreter for kids =====================
// A tree-walking interpreter for nearly all of Python 3: classes, exceptions, generators, closures,
// sets that iterate in CPython's order, ints of any size and many standard modules. Programs read stdin
// exactly like a judge, and every step is counted, so an endless loop stops instead of freezing the page.
const PyMini = (() => {
'use strict';

class PyError extends Error {
  constructor(type, msg, line) { super(msg); this.pyType = type; this.line = line || 0; this.exc = null; this.args = null; }
}
class TimeLimit extends Error {}
class OutputLimit extends Error {}
const err = (type, msg, line) => new PyError(type, msg, line);
const DONE = Symbol('done');
// Namespaces (globals, function locals, instance and class dicts): no inherited keys, so every name is safe.
function NS() {}
NS.prototype = Object.create(null);
const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
let NEXT_ID = 1;
const IDS = new WeakMap();
const PRIM_IDS = new Map(); // numbers, texts and None have no place of their own: equal ones share a number
function primId(v) {
  const key = typeof v + ':' + String(v);
  let i = PRIM_IDS.get(key);
  if (i === undefined) { i = NEXT_ID++; PRIM_IDS.set(key, i); }
  return i;
}
function objId(o) {
  if (o === null || (typeof o !== 'object' && typeof o !== 'function')) return primId(o);
  let i = IDS.get(o);
  if (i === undefined) { i = NEXT_ID++; IDS.set(o, i); }
  return i;
}
const addrOf = o => '0x' + (0x7f3a5c000000 + objId(o) * 48).toString(16);
const T = Object.create(null); // the built-in types, filled in by py4.js

// ---------- values ----------
// int = bigint, float = number, bool = boolean, str = string, None = null, list = Array.
class PyTuple { constructor(items) { this.items = items; } typ() { return this.cls || T.tuple; } }
PyTuple.prototype.cls = null;
class PyRange {
  constructor(start, stop, step) { this.start = start; this.stop = stop; this.step = step; }
  get length() {
    const { start, stop, step } = this;
    if (step > 0n) return start < stop ? (stop - start + step - 1n) / step : 0n;
    return start > stop ? (start - stop - step - 1n) / (-step) : 0n;
  }
  typ() { return T.range; }
}
class PyDict { constructor() { this.m = new Map(); } typ() { return this.cls || T.dict; } }
// The variables of a program or the attributes of an object, seen as the Map of a dict: changes go both ways.
class NsEntry {
  constructor(ns, name) { this.ns = ns; this[0] = name; }
  get 1() { return this.ns[this[0]]; }
  set 1(v) { this.ns[this[0]] = v; }
  * [Symbol.iterator]() { yield this[0]; yield this[1]; }
}
const isName = key => typeof key === 'string' && key.charCodeAt(0) !== 0;
class NsMap {
  constructor(ns) { this.ns = ns; this.more = new Map(); } // more: the keys that are no strings
  get size() { let n = this.more.size; for (const k in this.ns) if (this.ns[k] !== undefined) n++; return n; }
  has(key) { return isName(key) ? this.ns[key] !== undefined : this.more.has(key); }
  get(key) { return !isName(key) ? this.more.get(key) : this.ns[key] !== undefined ? new NsEntry(this.ns, key) : undefined; }
  set(key, e) { if (isName(key)) this.ns[key] = e[1]; else this.more.set(key, e); return this; }
  delete(key) { if (!isName(key)) return this.more.delete(key); const had = this.ns[key] !== undefined; delete this.ns[key]; return had; }
  clear() { for (const k of Object.keys(this.ns)) delete this.ns[k]; this.more.clear(); }
  * keys() { for (const k of Object.keys(this.ns)) if (this.ns[k] !== undefined) yield k; yield* this.more.keys(); }
  * values() { for (const k of this.keys()) yield this.get(k); }
  * [Symbol.iterator]() { for (const k of this.keys()) yield [k, this.get(k)]; }
}
function nsDict(ns) { const d = new PyDict(); d.m = new NsMap(ns); d.ns = ns; return d; }
PyDict.prototype.cls = null; PyDict.prototype.d = null;
class PySet {
  constructor(frozen) { this.m = new Map(); this.frozen = !!frozen; this.t = [null, null, null, null, null, null, null, null]; this.mask = 7; this.fill = 0; this.finger = 0; }
  typ() { return this.cls || (this.frozen ? T.frozenset : T.set); }
}
PySet.prototype.cls = null; PySet.prototype.d = null;
class PyComplex { constructor(re, im) { this.re = re; this.im = im; } typ() { return this.cls || T.complex; } }
PyComplex.prototype.cls = null; PyComplex.prototype.d = null;
class PyBytes { constructor(a, mut) { this.a = a; this.mut = !!mut; } typ() { return this.cls || (this.mut ? T.bytearray : T.bytes); } }
PyBytes.prototype.cls = null; PyBytes.prototype.d = null;
class PySlice { constructor(start, stop, step) { this.start = start; this.stop = stop; this.step = step; } typ() { return T.slice; } }
// A function written in Python. P: the parameters; ce: the frame of the class body it was written in (for super() and __class__).
class PyFunc {
  constructor(name, P, defaults, kwdefaults, body, parent, node) {
    this.name = name; this.qualname = name; this.P = P; this.defaults = defaults; this.kwdefaults = kwdefaults;
    this.body = body; this.parent = parent; this.node = node; this.ce = null; this.d = null; this.doc = null;
  }
  typ() { return T.function; }
}
// A function written in JavaScript: fn(args, kw). meth: it binds like a method when it is found in a class.
class PyBuiltin { constructor(name, fn, meth) { this.name = name; this.fn = fn; this.meth = !!meth; } typ() { return T.builtin_function_or_method; } }
PyBuiltin.prototype.dflt = false; PyBuiltin.prototype.self = undefined; PyBuiltin.prototype.of = ''; // of: its type or module, with a dot
// A built-in method bound to a built-in value: fn(args, kw) already knows its self.
class PyBound { constructor(self, name, fn) { this.self = self; this.name = name; this.fn = fn; } typ() { return T.builtin_function_or_method; } get of() { return typeName(this.self) + '.'; } }
// A method bound to an object: f is a PyFunc or a method PyBuiltin (which gets self as its first argument).
class PyMethod { constructor(self, f) { this.self = self; this.f = f; } typ() { return T.method; } }
class PyIter { constructor(next, name) { this.next = next; this.name = name || 'iterator'; } typ() { return iterType(this.name); } }
class PyModule { constructor(name, attrs) { this.name = name; this.attrs = attrs; } typ() { return T.module; } }
class PyClass {
  constructor(name, bases, d, meta) {
    this.name = name; this.qualname = name; this.module = 'builtins'; this.bases = bases; this.d = d || new NS();
    this.meta = meta || null; this.mro = [this]; this.user = false; this.layout = 'object'; this.fast = null;
    this.doc = null; this.ann = null; this.tp = null; // tp: its name in errors, if that is another one
  }
  typ() { return this.meta || T.type; }
  // A class whose metaclass is written in Python behaves like an instance of that metaclass.
  get cls() { return this.meta !== null && this.meta.user ? this.meta : null; }
}
class PyInstance { constructor(cls) { this.cls = cls; this.d = new NS(); } typ() { return this.cls; } }
// An object of a class made from str, int or float. v is its plain value: every operation that the class has no method of
// its own for works with v. BOXES: did the running program make such an object? (Then built-in functions look out for them.)
class PyBoxed extends PyInstance { constructor(cls, v) { super(cls); this.v = v; BOXES = true; } }
let BOXES = false;
const plain = v => (v instanceof PyBoxed ? v.v : v);
class PyProperty { constructor(fget, fset, fdel, doc) { this.fget = fget; this.fset = fset; this.fdel = fdel; this.doc = doc; this.name = null; } typ() { return T.property; } }
class PyStaticMethod { constructor(f) { this.f = f; } typ() { return T.staticmethod; } }
class PyClassMethod { constructor(f) { this.f = f; } typ() { return T.classmethod; } }
class PySuper { constructor(start, obj) { this.start = start; this.obj = obj; } typ() { return T.super; } }
class PyDictView { constructor(d, kind) { this.d = d; this.kind = kind; } typ() { return T['dict_' + this.kind]; } }
class PyGenericAlias { constructor(origin, args) { this.origin = origin; this.args = args; } typ() { return T.GenericAlias; } }
class PyUnion { constructor(args) { this.args = args; } typ() { return T.UnionType; } }
class PySingleton { constructor(name, type) { this.name = name; this.type = type; } typ() { return T[this.type]; } }
const ELLIPSIS = new PySingleton('Ellipsis', 'ellipsis');
const NOTIMPL = new PySingleton('NotImplemented', 'NotImplementedType');
const ITER_TYPES = Object.create(null);
function iterType(name) { // of 'list_iterator' or 'itertools.count'
  let c = ITER_TYPES[name];
  if (c === undefined) {
    const dot = name.indexOf('.');
    c = ITER_TYPES[name] = new PyClass(name.slice(dot + 1), [T.object]);
    c.iter = true;
    if (dot > 0) { c.module = name.slice(0, dot); c.tp = name; }
  }
  return c;
}

let CTX = null;
const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());
function tick() {
  if (++CTX.steps > CTX.maxSteps) throw new TimeLimit();
  if ((CTX.steps & 8191) === 0 && now() - CTX.t0 > CTX.maxMs) throw new TimeLimit();
}
// A built-in function went through n items of a list by itself. Each item is a step, as a round of a loop would be.
function ticks(n) {
  if (!CTX || !n) return;
  const old = CTX.steps;
  if ((CTX.steps += n) > CTX.maxSteps) throw new TimeLimit();
  if (old >> 13 !== CTX.steps >> 13 && now() - CTX.t0 > CTX.maxMs) throw new TimeLimit();
}

function typeOf(v) {
  switch (typeof v) {
    case 'bigint': return T.int;
    case 'number': return T.float;
    case 'boolean': return T.bool;
    case 'string': return T.str;
    case 'undefined': return T.NoneType;
  }
  if (v === null) return T.NoneType;
  if (Array.isArray(v)) return v.cls || T.list;
  return v.typ();
}
const typeName = v => { const t = typeOf(v); return t.tp || t.name; }; // as in errors: 'collections.deque'
// Objects whose type may define its own dunder methods: instances of classes, and built-ins of a subclass.
const userish = v => typeof v === 'object' && v !== null && !!v.cls;

// ---------- strings: Python counts code points, JavaScript counts UTF-16 units ----------
const SUR_RE = /[\uD800-\uDFFF]/;
let CPS1 = '', CPA1 = null, CPS2 = '', CPA2 = null;
// The code points of s, or null when s has no surrogate pairs (then a JS index is a Python index).
function cpArr(s) {
  if (s.length < 2) return null;
  if (s === CPS1) return CPA1;
  if (s === CPS2) { const a = CPA2; CPS2 = CPS1; CPA2 = CPA1; CPS1 = s; CPA1 = a; return a; }
  const a = SUR_RE.test(s) ? Array.from(s) : null;
  CPS2 = CPS1; CPA2 = CPA1; CPS1 = s; CPA1 = a;
  return a;
}
const strLen = s => { const a = cpArr(s); return a ? a.length : s.length; };

// ---------- text conversion ----------
function expDigits(ex) { const sign = ex[0] === '-' ? '-' : '+'; let d = ex.replace(/^[+-]/, ''); if (d.length < 2) d = '0' + d; return sign + d; }
function floatRepr(x) {
  if (Number.isNaN(x)) return 'nan';
  if (x === Infinity) return 'inf';
  if (x === -Infinity) return '-inf';
  if (x === 0) return Object.is(x, -0) ? '-0.0' : '0.0';
  const ax = Math.abs(x);
  if (ax >= 1e16 || ax < 1e-4) {
    const [mant, ex] = x.toExponential().split('e');
    return mant + 'e' + expDigits(ex);
  }
  let s = String(x);
  if (!s.includes('.')) s += '.0';
  return s;
}
// Characters that repr() writes as escapes: control, format, unassigned, private-use and separator characters.
const NONPRINT_RE = /[\p{C}\p{Z}]/u;
function escapeChar(ch, ascii) {
  const c = ch.codePointAt(0);
  if (ch === '\n') return '\\n';
  if (ch === '\t') return '\\t';
  if (ch === '\r') return '\\r';
  if (c < 0x20 || c === 0x7f) return '\\x' + c.toString(16).padStart(2, '0');
  if (ch === ' ') return ch;
  if ((ascii && c > 0x7e) || NONPRINT_RE.test(ch)) {
    if (c < 0x100) return '\\x' + c.toString(16).padStart(2, '0');
    if (c < 0x10000) return '\\u' + c.toString(16).padStart(4, '0');
    return '\\U' + c.toString(16).padStart(8, '0');
  }
  return ch;
}
function strRepr(s, ascii) {
  const q = s.includes("'") && !s.includes('"') ? '"' : "'";
  let out = q;
  for (const ch of s) {
    if (ch === '\\') out += '\\\\';
    else if (ch === q) out += '\\' + q;
    else if (ch < ' ' || ch > '~') out += escapeChar(ch, ascii);
    else out += ch;
  }
  return out + q;
}
function bytesRepr(a, prefix = 'b') {
  let dq = false, sq = false;
  for (const c of a) { if (c === 39) sq = true; else if (c === 34) dq = true; }
  const q = sq && !dq ? '"' : "'";
  let out = prefix + q;
  for (const c of a) {
    if (c === 92) out += '\\\\';
    else if (c === q.charCodeAt(0)) out += '\\' + q;
    else if (c === 10) out += '\\n';
    else if (c === 13) out += '\\r';
    else if (c === 9) out += '\\t';
    else if (c < 32 || c >= 127) out += '\\x' + c.toString(16).padStart(2, '0');
    else out += String.fromCharCode(c);
  }
  return out + q;
}
// int -> str, with CPython's limit on the number of digits (sys.set_int_max_str_digits).
const BIG_DIGITS = 10n ** 4290n; // past this, check the int_max_str_digits limit
function intStr(v) {
  const lim = CTX ? CTX.maxDigits : 4300;
  if (lim > 0 && (v >= BIG_DIGITS || v <= -BIG_DIGITS)) {
    if (bitLen(v) > lim * 3.33 + 8) throw err('ValueError', `Exceeds the limit (${lim} digits) for integer string conversion; use sys.set_int_max_str_digits() to increase the limit`);
    const s = v.toString();
    if (s.length - (v < 0n ? 1 : 0) > lim) throw err('ValueError', `Exceeds the limit (${lim} digits) for integer string conversion; use sys.set_int_max_str_digits() to increase the limit`);
    return s;
  }
  return v.toString();
}
const REPR_ACTIVE = new Set();
function reprNested(v, open, close, body) {
  if (REPR_ACTIVE.has(v)) return open + '...' + close;
  REPR_ACTIVE.add(v);
  try { return open + body() + close; } finally { REPR_ACTIVE.delete(v); }
}
function pyRepr(v) {
  switch (typeof v) {
    case 'bigint': return intStr(v);
    case 'number': return floatRepr(v);
    case 'boolean': return v ? 'True' : 'False';
    case 'string': return strRepr(v);
    case 'undefined': return 'None';
  }
  if (v === null) return 'None';
  if (v.cls) { const f = classLookup(v.cls, '__repr__'); if (f !== undefined && !f.dflt) return reprCall(f, v, '__repr__'); }
  if (Array.isArray(v)) return reprNested(v, '[', ']', () => v.map(pyRepr).join(', '));
  return reprOf(v);
}
function pyStr(v) {
  if (typeof v === 'string') return v;
  if (typeof v === 'object' && v !== null && v.cls) {
    const f = classLookup(v.cls, '__str__');
    if (f !== undefined && !f.dflt) return reprCall(f, v, '__str__');
    if (v instanceof PyBoxed && typeof v.v === 'string') return v.v;
    if (v.cls === T.mappingproxy) return pyRepr(dictCopy(v));
  }
  return pyRepr(v);
}
function reprCall(f, v, name) {
  const r = callValue(f instanceof PyFunc || f.meth ? new PyMethod(v, f) : f, f instanceof PyFunc || f.meth ? [] : [v], null);
  if (typeof plain(r) !== 'string') throw err('TypeError', `${name} returned non-string (type ${typeName(r)})`);
  return plain(r);
}
const shortRepr = x => (Number.isInteger(x) && Math.abs(x) < 1e16 ? String(x) : floatRepr(x));
function complexRepr(c) {
  const text = v => (Object.is(v, -0) ? '-0' : shortRepr(v)), im = text(c.im) + 'j';
  if (c.re === 0 && !Object.is(c.re, -0)) return im;
  return '(' + text(c.re) + (im[0] === '-' ? '' : '+') + im + ')';
}
function reprOf(v) {
  if (v instanceof PyTuple) return reprNested(v, '(', ')', () => v.items.map(pyRepr).join(', ') + (v.items.length === 1 ? ',' : ''));
  if (v instanceof PyDict) return reprNested(v, v.cls === T.mappingproxy ? 'mappingproxy({' : '{', v.cls === T.mappingproxy ? '})' : '}', () => [...v.m.values()].map(([k, x]) => pyRepr(k) + ': ' + pyRepr(x)).join(', '));
  if (v instanceof PySet) {
    const name = typeName(v);
    if (!v.m.size) return name + '()';
    const body = reprNested(v, '{', '}', () => setItems(v).map(pyRepr).join(', '));
    return name === 'set' ? body : `${name}(${body})`;
  }
  if (v instanceof PyComplex) return complexRepr(v);
  if (v instanceof PyRange) return v.step === 1n ? `range(${v.start}, ${v.stop})` : `range(${v.start}, ${v.stop}, ${v.step})`;
  if (v instanceof PyBytes) return v.mut ? `${typeName(v)}(${bytesRepr(v.a)})` : bytesRepr(v.a);
  if (v instanceof PySlice) return `slice(${pyRepr(v.start)}, ${pyRepr(v.stop)}, ${pyRepr(v.step)})`;
  if (v instanceof PyFunc) return `<function ${v.qualname} at ${addrOf(v)}>`;
  if (v instanceof PyBuiltin) return v.meth ? `<method '${v.name}' objects>` : `<built-in function ${v.name}>`;
  if (v instanceof PyBound) return `<built-in method ${v.name} of ${typeName(v.self)} object at ${addrOf(v)}>`;
  if (v instanceof PyMethod) return `<bound method ${v.f.qualname || v.f.name} of ${pyRepr(v.self)}>`;
  if (v instanceof PyModule) return `<module '${v.name}' (built-in)>`;
  if (v instanceof PyClass) return v.module === 'builtins' ? `<class '${v.qualname}'>` : `<class '${v.module}.${v.qualname}'>`;
  if (v instanceof PyGen) {
    let p = v.within; // the function around a generator expression
    while (p && !p.f) p = p.parent;
    return `<${typeName(v)} object ${v.f ? v.f.qualname : (p ? p.f.qualname + '.<locals>.' : '') + v.name} at ${addrOf(v)}>`;
  }
  if (v instanceof PyIter) return v.rep ? v.rep() : `<${v.name} object at ${addrOf(v)}>`;
  if (v instanceof PyDictView) return reprNested(v, `dict_${v.kind}([`, '])', () => toArray(v).map(pyRepr).join(', '));
  if (v instanceof PyProperty) return `<property object at ${addrOf(v)}>`;
  if (v instanceof PyStaticMethod) return `<staticmethod(${pyRepr(v.f)})>`;
  if (v instanceof PyClassMethod) return `<classmethod(${pyRepr(v.f)})>`;
  if (v instanceof PySuper) return `<super: <class '${v.start.name}'>, <${typeName(v.obj)} object>>`;
  if (v instanceof PyGenericAlias) return reprOfType(v.origin) + '[' + v.args.map(reprOfType).join(', ') + ']';
  if (v instanceof PyUnion) return v.args.map(reprOfType).join(' | ');
  if (v instanceof PySingleton) return v.name;
  if (v instanceof PyBoxed) return pyRepr(v.v);
  if (v instanceof PyInstance) return `<${v.cls.module === 'builtins' ? '' : v.cls.module + '.'}${v.cls.qualname} object at ${addrOf(v)}>`;
  if (typeof v.repr === 'function') return v.repr();
  return '<object>';
}
const reprOfType = t => (t instanceof PyClass ? (t.module === 'builtins' ? t.qualname : t.module + '.' + t.qualname) : t === null ? 'None' : t === ELLIPSIS ? '...' : pyRepr(t));

// ---------- numbers ----------
const isIntLike = v => typeof v === 'bigint' || typeof v === 'boolean';
const isNumber = v => typeof v === 'bigint' || typeof v === 'number' || typeof v === 'boolean';
const toBig = v => (typeof v === 'boolean' ? (v ? 1n : 0n) : v);
const absBig = x => (x < 0n ? -x : x);
function toFloat(v) {
  if (typeof v === 'number') return v;
  if (typeof v === 'boolean') return v ? 1 : 0;
  const f = Number(v);
  if (!Number.isFinite(f)) throw err('OverflowError', 'int too large to convert to float');
  return f;
}
function bitLen(x) { x = absBig(x); if (x === 0n) return 0; const h = x.toString(16); return (h.length - 1) * 4 + (32 - Math.clz32(parseInt(h[0], 16))); }
function floorDiv(a, b) { const q = a / b; return (a % b !== 0n && ((a < 0n) !== (b < 0n))) ? q - 1n : q; }
function modInt(a, b) { const r = a % b; return (r !== 0n && ((r < 0n) !== (b < 0n))) ? r + b : r; }
function modFloat(a, b) {
  let r = a % b;
  if (r !== 0) { if ((r < 0) !== (b < 0)) r += b; } else r = b < 0 ? -0 : 0;
  return r;
}
function floorDivFloat(a, b) { // CPython's float floor division (consistent with divmod)
  const mod = a % b;
  let div = (a - mod) / b;
  if (mod && ((b < 0) !== (mod < 0))) div -= 1;
  if (div) { const f = Math.floor(div); return div - f > 0.5 ? f + 1 : f; }
  return 0 * (a / b) || 0 * Math.sign(a / b);
}
function intTrueDiv(a, b) {
  const x = Number(a), y = Number(b);
  if (Math.abs(x) <= 9007199254740992 && Math.abs(y) <= 9007199254740992) return x / y;
  // exact: the quotient in units of 2**-shift, with 64 bits or more, is rounded once
  const A = absBig(a), B = absBig(b), shift = Math.min(1076, Math.max(0, 64 - (bitLen(A) - bitLen(B)))), top = A << BigInt(shift);
  let q = top / B;
  if (q * B !== top) q |= 1n;
  // below 2.2e-308 floats lie 2**-1074 apart
  if (shift === 1076 && q < 18014398509481984n) q = (q >> 2n) + ((q & 3n) === 3n || (q & 7n) === 6n ? 1n : 0n) << 2n;
  const part = Math.min(shift, 1000), res = Number(q) / 2 ** part / 2 ** (shift - part);
  if (!Number.isFinite(res)) throw err('OverflowError', 'integer division result too large for a float');
  return (a < 0n) !== (b < 0n) ? -res : res;
}
function intPow(a, b) {
  if (b < 0n) {
    if (a === 0n) throw err('ZeroDivisionError', 'zero to a negative power');
    return powOf(toFloat(a), Number(b));
  }
  if (a === 0n || a === 1n) return b === 0n ? 1n : a;
  if (a === -1n) return b % 2n === 0n ? 1n : -1n;
  if (BigInt(bitLen(a)) * b > 4000000n) throw err('MemoryError', 'this number would be gigantic (more than a million digits)!');
  return a ** b;
}
const tooBig = () => err('OverflowError', "cannot fit 'int' into an index-sized integer");
function repeatSeq(s, n) {
  if (n > 9223372036854775807n || n < -9223372036854775808n) throw tooBig();
  const k = n < 0n ? 0 : Number(n);
  const len = typeof s === 'string' ? s.length : (Array.isArray(s) ? s.length : s instanceof PyBytes ? s.a.length : s.items.length);
  if (len * k > 4e6) throw err('MemoryError', 'that would be way too long!');
  if (typeof s === 'string') return s.repeat(k);
  const src = Array.isArray(s) ? s : s instanceof PyBytes ? s.a : s.items, out = [];
  if (len) for (let i = 0; i < k; i++) for (const x of src) out.push(x);
  if (s instanceof PyBytes) return new PyBytes(out, s.mut);
  return Array.isArray(s) ? out : new PyTuple(out);
}
// ----- complex numbers (CPython's algorithms) -----
const cplx = v => (v instanceof PyComplex ? v : new PyComplex(toFloat(v), 0));
const isNeg = v => v < 0 || Object.is(v, -0);
const signAs = (v, s) => (isNeg(v) === isNeg(s) ? v : -v); // C's copysign
const unitOf = v => signAs(Math.abs(v) === Infinity ? 1 : 0, v);
const noNaN = v => (Number.isNaN(v) ? 0 : v);
function cMul(z, w) {
  let a = z.re, b = z.im, c = w.re, d = w.im;
  const ac = a * c, bd = b * d, ad = a * d, bc = b * c, re = ac - bd, im = ad + bc, inf = (x, y) => Math.abs(x) === Infinity || Math.abs(y) === Infinity;
  if (Number.isNaN(re) && Number.isNaN(im)) { // an infinity that got lost
    let again = false;
    if (inf(a, b)) { a = unitOf(a); b = unitOf(b); c = noNaN(c); d = noNaN(d); again = true; }
    if (inf(c, d)) { c = unitOf(c); d = unitOf(d); a = noNaN(a); b = noNaN(b); again = true; }
    if (!again && (inf(ac, bd) || inf(ad, bc))) { a = noNaN(a); b = noNaN(b); c = noNaN(c); d = noNaN(d); again = true; }
    if (again) return new PyComplex(Infinity * (a * c - b * d), Infinity * (a * d + b * c));
  }
  return new PyComplex(re, im);
}
// z / w; z is a real number when im is undefined
function cQuot(re, im, w) {
  const br = Math.abs(w.re), bi = Math.abs(w.im), ai = im === undefined ? 0 : im;
  let x = NaN, y = NaN;
  if (br >= bi) {
    if (br === 0) throw err('ZeroDivisionError', 'division by zero');
    const ratio = w.im / w.re, den = w.re + w.im * ratio;
    if (im === undefined) { x = re / den; y = -re * ratio / den; } else { x = (re + im * ratio) / den; y = (im - re * ratio) / den; }
  } else if (bi >= br) {
    const ratio = w.re / w.im, den = w.re * ratio + w.im;
    if (im === undefined) { x = re * ratio / den; y = -re / den; } else { x = (re * ratio + im) / den; y = (im * ratio - re) / den; }
  }
  if (Number.isNaN(x) && Number.isNaN(y)) {
    if ((Math.abs(re) === Infinity || Math.abs(ai) === Infinity) && Number.isFinite(br) && Number.isFinite(bi)) {
      const p = unitOf(re), q = unitOf(ai);
      x = Infinity * (p * w.re + q * w.im); y = Infinity * (q * w.re - p * w.im);
    } else if ((br === Infinity || bi === Infinity) && Number.isFinite(re) && Number.isFinite(ai)) {
      const p = unitOf(w.re), q = unitOf(w.im);
      x = 0 * (re * p + ai * q); y = 0 * (ai * p - re * q);
    }
  }
  return new PyComplex(x, y);
}
const cDiv = (a, b) => cQuot(a.re, a.im, b);
function cPow(a, b) {
  let r;
  if (b.im === 0 && Number.isInteger(b.re) && Math.abs(b.re) <= 100) {
    let n = Math.abs(b.re), p = a;
    r = new PyComplex(1, 0);
    while (n > 0) { if (n & 1) r = cMul(r, p); n >>= 1; if (n) p = cMul(p, p); }
    if (b.re <= 0) { if (r.re === 0 && r.im === 0) throw err('ZeroDivisionError', 'zero to a negative or complex power'); r = cDiv(new PyComplex(1, 0), r); }
  } else {
    if (a.re === 0 && a.im === 0) {
      if (b.im !== 0 || b.re < 0) throw err('ZeroDivisionError', 'zero to a negative or complex power');
      return new PyComplex(0, 0);
    }
    const vabs = hypotOf([a.re, a.im]), at = atan2Of(a.im, a.re);
    let len = powOf(vabs, b.re), phase = at * b.re;
    if (b.im !== 0) { len *= expOf(-at * b.im); phase += b.im * logOf(vabs); }
    r = new PyComplex(len * cosOf(phase), len * sinOf(phase));
  }
  if (Math.abs(r.re) === Infinity || Math.abs(r.im) === Infinity) throw err('OverflowError', 'complex exponentiation');
  return r;
}
function complexOp(op, a, b) { // one of them may be a real number: then there is no imaginary part at all
  const ca = a instanceof PyComplex, cb = b instanceof PyComplex, x = ca ? a : toFloat(a), y = cb ? b : toFloat(b);
  switch (op) {
    case '+': return ca && cb ? new PyComplex(x.re + y.re, x.im + y.im) : ca ? new PyComplex(x.re + y, x.im) : new PyComplex(x + y.re, y.im);
    case '-': return ca && cb ? new PyComplex(x.re - y.re, x.im - y.im) : ca ? new PyComplex(x.re - y, x.im) : new PyComplex(x - y.re, -y.im);
    case '*': return ca && cb ? cMul(x, y) : ca ? new PyComplex(x.re * y, x.im * y) : new PyComplex(x * y.re, x * y.im);
    case '/':
      if (!ca) return cQuot(x, undefined, y);
      if (cb) return cDiv(x, y);
      if (y === 0) throw err('ZeroDivisionError', 'division by zero');
      return new PyComplex(x.re / y, x.im / y);
    case '**': return cPow(cplx(a), cplx(b));
  }
  return NOTIMPL;
}

const BIN_DUNDER = {
  '+': 'add', '-': 'sub', '*': 'mul', '/': 'truediv', '//': 'floordiv', '%': 'mod', '**': 'pow', '@': 'matmul',
  '&': 'and', '|': 'or', '^': 'xor', '<<': 'lshift', '>>': 'rshift',
};
function binop(op, a, b) {
  const ta = typeof a, tb = typeof b;
  if ((ta === 'bigint' || ta === 'boolean') && (tb === 'bigint' || tb === 'boolean')) {
    const x = toBig(a), y = toBig(b);
    switch (op) {
      case '+': return x + y;
      case '-': return x - y;
      case '*': return x * y;
      case '/': if (y === 0n) throw err('ZeroDivisionError', 'division by zero'); return intTrueDiv(x, y);
      case '//': if (y === 0n) throw err('ZeroDivisionError', 'division by zero'); return floorDiv(x, y);
      case '%': if (y === 0n) throw err('ZeroDivisionError', 'division by zero'); return modInt(x, y);
      case '**': return intPow(x, y);
      case '&': return ta === 'boolean' && tb === 'boolean' ? a && b : x & y;
      case '|': return ta === 'boolean' && tb === 'boolean' ? a || b : x | y;
      case '^': return ta === 'boolean' && tb === 'boolean' ? a !== b : x ^ y;
      case '<<': if (y < 0n) throw err('ValueError', 'negative shift count'); if (y > 4000000n) throw err('MemoryError', 'shift too large'); return x << y;
      case '>>': if (y < 0n) throw err('ValueError', 'negative shift count'); return x >> y;
    }
  } else if ((ta === 'number' || ta === 'bigint' || ta === 'boolean') && (tb === 'number' || tb === 'bigint' || tb === 'boolean')) {
    const x = toFloat(a), y = toFloat(b);
    switch (op) {
      case '+': return x + y;
      case '-': return x - y;
      case '*': return x * y;
      case '/': if (y === 0) throw err('ZeroDivisionError', 'division by zero'); return x / y;
      case '//': if (y === 0) throw err('ZeroDivisionError', 'division by zero'); return floorDivFloat(x, y);
      case '%': if (y === 0) throw err('ZeroDivisionError', 'division by zero'); return modFloat(x, y);
      case '**': {
        if (x === 0 && y < 0) throw err('ZeroDivisionError', 'zero to a negative power');
        if (x < 0 && !Number.isInteger(y) && Number.isFinite(y)) return cPow(new PyComplex(x, 0), new PyComplex(y, 0));
        const r = powOf(x, y);
        if (!Number.isFinite(r) && Number.isFinite(x) && Number.isFinite(y)) throw err('OverflowError', "(34, 'Numerical result out of range')");
        return r;
      }
    }
  } else if (ta === 'string' && tb === 'string' && op === '+') return a + b;
  return binopSlow(op, a, b);
}
// No way to work out a op b. The error keeps the values, so that x += y can say += (augOp).
function badOp(op, a, b) {
  const e = err('TypeError', `unsupported operand type(s) for ${op === '**' ? '** or pow()' : op}: '${typeName(a)}' and '${typeName(b)}'`);
  e.a = a; e.b = b;
  return e;
}
function binopSlow(op, a, b) {
  if (userish(a) || userish(b)) { const r = dunderBinop(op, a, b); if (r !== NOTIMPL) return r; }
  if (a instanceof PyBoxed || b instanceof PyBoxed) return boxedBinop(op, a, b);
  const ta = typeof a, tb = typeof b;
  switch (op) {
    case '+':
      if (Array.isArray(a) && Array.isArray(b)) return a.concat(b);
      if (a instanceof PyTuple && b instanceof PyTuple) return new PyTuple(a.items.concat(b.items));
      if (a instanceof PyBytes && b instanceof PyBytes) return new PyBytes(a.a.concat(b.a), a.mut);
      if (ta === 'string') throw err('TypeError', `can only concatenate str (not "${typeName(b)}") to str`);
      if (Array.isArray(a)) throw err('TypeError', `can only concatenate list (not "${typeName(b)}") to list`);
      if (a instanceof PyTuple) throw err('TypeError', `can only concatenate tuple (not "${typeName(b)}") to tuple`);
      if (a instanceof PyBytes) throw err('TypeError', `can't concat ${typeName(b)} to ${typeName(a)}`);
      break;
    case '*': {
      const first = repeats(a);
      if (first || repeats(b)) return repeatBy(first ? a : b, first ? b : a);
      break;
    }
    case '%':
      if (ta === 'string') return percentFormat(a, b);
      if (a instanceof PyBytes) return new PyBytes(Array.from(percentFormat(latin1(a.a), b, true), c => c.charCodeAt(0) & 255), a.mut);
      break;
    case '|': case '&': case '-': case '^': {
      const sa = setLike(a), sb = setLike(b);
      if (sa && sb) return setBinop(op, sa, sb, a instanceof PySet ? a.frozen : false);
      if ((sa && a instanceof PyDictView) || (sb && b instanceof PyDictView)) { // {1: 2}.keys() | [3]: the other side is anything to loop over
        const x = new PySet(false), y = new PySet(false);
        setUpdate(x, a); setUpdate(y, b);
        return setBinop(op, x, y, false);
      }
      if (op === '|' && a instanceof PyDict && b instanceof PyDict) { const d = dictCopy(a); for (const e of b.m.values()) dictSet(d, e[0], e[1]); return d; }
      if (op === '|' && isTypeLike(a) && isTypeLike(b) && (a !== null || b !== null)) return new PyUnion([...(a instanceof PyUnion ? a.args : [a]), ...(b instanceof PyUnion ? b.args : [b])]);
      break;
    }
  }
  if ((a instanceof PyComplex && (isNumber(b) || b instanceof PyComplex)) || (b instanceof PyComplex && isNumber(a))) {
    const r = complexOp(op, a, b);
    if (r !== NOTIMPL) return r;
    throw badOp(op, a, b);
  }
  throw badOp(op, a, b);
}
const repeats = v => typeof v === 'string' || Array.isArray(v) || v instanceof PyTuple || v instanceof PyBytes;
function repeatBy(seq, n) {
  const k = toIndex(n);
  if (k === null) throw err('TypeError', `can't multiply sequence by non-int of type '${typeName(n)}'`);
  return repeatSeq(seq, k);
}
// The same with the plain values; an error still names the classes.
function boxedBinop(op, a, b) {
  const x = plain(a), y = plain(b), text = v => typeof v === 'string';
  const num = v => isNumber(v) || v instanceof PyComplex;
  if (op === '%' && text(x)) return percentFormat(x, b); // %s asks b itself for its text
  if (num(x) && num(y)) {
    try { return binop(op, x, y); } catch (e) { throw e instanceof PyError && e.b === y && e.a === x ? badOp(op, a, b) : e; }
  }
  if ((op === '+' && text(x) && text(y)) || (op === '%' && x instanceof PyBytes)) return binop(op, x, y);
  if (op === '+' && text(x)) throw err('TypeError', `can only concatenate str (not "${typeName(b)}") to str`);
  if (op === '+' && Array.isArray(x)) throw err('TypeError', `can only concatenate list (not "${typeName(b)}") to list`);
  if (op === '+' && x instanceof PyTuple) throw err('TypeError', `can only concatenate tuple (not "${typeName(b)}") to tuple`);
  if (op === '+' && x instanceof PyBytes) throw err('TypeError', `can't concat ${typeName(b)} to ${typeName(a)}`);
  if (op === '*' && (repeats(x) || repeats(y))) return repeatBy(repeats(x) ? x : y, repeats(x) ? b : a);
  throw badOp(op, a, b);
}
const isTypeLike = v => v instanceof PyClass || v === null || v instanceof PyUnion || v instanceof PyGenericAlias;
// Set operands: a set, a frozenset, or a dict's keys/items view.
function setLike(v) {
  if (v instanceof PySet) return v;
  if (v instanceof PyDictView && v.kind !== 'values') { const s = new PySet(false); setUpdate(s, v); return s; }
  return null;
}
// Calls a's or b's dunder method, as CPython does: the reflected one first when b's type is a subclass of a's.
function dunderBinop(op, a, b) {
  const name = '__' + BIN_DUNDER[op] + '__', rname = '__r' + BIN_DUNDER[op] + '__';
  const ta = typeOf(a), tb = typeOf(b);
  const fa = ta.user ? userLookup(ta, name) : undefined;
  let fb = tb !== ta && tb.user ? userLookup(tb, rname) : undefined;
  if (fb !== undefined && fa !== undefined && isSubclass(tb, ta)) {
    const r = callDunder(fb, b, [a]);
    if (r !== NOTIMPL) return r;
    fb = undefined;
  }
  if (fa !== undefined) { const r = callDunder(fa, a, [b]); if (r !== NOTIMPL) return r; }
  else if (fb !== undefined && a instanceof PyBoxed && b instanceof PyBoxed && isNumber(a.v) && isNumber(b.v) && !isSubclass(tb, ta)) return NOTIMPL; // int + int
  if (fb !== undefined) { const r = callDunder(fb, b, [a]); if (r !== NOTIMPL) return r; }
  return NOTIMPL;
}
function unaryOp(op, v) {
  const t = typeof v;
  if (op === 'not') return !truthy(v);
  if (op === '-') {
    if (t === 'bigint' || t === 'number') return -v;
    if (t === 'boolean') return v ? -1n : 0n;
    if (v instanceof PyComplex) return new PyComplex(-v.re, -v.im);
  } else if (op === '+') {
    if (isNumber(v)) return toBig(v);
    if (v instanceof PyComplex) return v;
  } else if (isIntLike(v)) return ~toBig(v);
  if (userish(v)) {
    const f = userLookup(v.cls, op === '-' ? '__neg__' : op === '+' ? '__pos__' : '__invert__');
    if (f !== undefined) return callDunder(f, v, []);
    if (v instanceof PyBoxed && isNumber(v.v) && (op !== '~' || isIntLike(v.v))) return unaryOp(op, v.v);
  }
  throw err('TypeError', `bad operand type for unary ${op}: '${typeName(v)}'`);
}

// ---------- comparisons ----------
// Are a and b equal for a list, a dict ...? The same object always is: nan in [nan].
function pyEq(a, b) {
  if (a === b) return true;
  const ta = typeof a, tb = typeof b;
  if (ta === 'object' && a !== null || tb === 'object' && b !== null) {
    if (userish(a) || userish(b)) { const r = richCompare('==', a, b); if (r !== NOTIMPL) return truthy(r); }
    return baseEq(a, b);
  }
  if (ta === 'string' || tb === 'string') return false;
  if (isNumber(a) && isNumber(b)) return toBig(a) == toBig(b) || (a !== a && b !== b); // eslint-disable-line eqeqeq
  return false;
}
// a == b in a program: what a class's own __eq__ returns, also for the same object. nan == nan is False.
function eqOp(a, b) {
  if (userish(a) || userish(b)) { const r = richCompare('==', a, b); return r !== NOTIMPL ? r : a === b || baseEq(a, b); }
  return a === b || ((a === a || b === b) && pyEq(a, b));
}
function neOp(a, b) {
  if (userish(a) || userish(b)) { const r = richCompare('!=', a, b); return r !== NOTIMPL ? r : a !== b && !baseEq(a, b); }
  return !eqOp(a, b);
}
function seqEq(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i] && !pyEq(a[i], b[i])) { ticks(i); return false; }
  ticks(a.length);
  return true;
}
// What the built-in types say about two objects.
function baseEq(a, b) {
  if (a instanceof PyBoxed || b instanceof PyBoxed) return eqOp(plain(a), plain(b));
  if (Array.isArray(a)) return Array.isArray(b) && seqEq(a, b);
  if (a instanceof PyTuple) return b instanceof PyTuple && seqEq(a.items, b.items);
  if (a instanceof PyDict) {
    if (!(b instanceof PyDict) || a.m.size !== b.m.size) return false;
    for (const e of a.m.values()) { const o = dictGet(b, e[0]); if (o === undefined || (o !== e[1] && !pyEq(e[1], o))) return false; }
    return true;
  }
  if (a instanceof PySet || a instanceof PyDictView) {
    const x = setLike(a), y = setLike(b);
    if (!x || !y) return a instanceof PyDictView && b instanceof PyDictView && a.kind === 'values' ? a === b : false;
    return x.m.size === y.m.size && setSubset(x, y);
  }
  if (a instanceof PyRange) {
    if (!(b instanceof PyRange)) return false;
    const la = a.length; if (la !== b.length) return false;
    return la === 0n || (a.start === b.start && (la === 1n || a.step === b.step));
  }
  if (a instanceof PyComplex || b instanceof PyComplex) {
    const [x, y] = a instanceof PyComplex ? [a, b] : [b, a];
    return y instanceof PyComplex ? x.re === y.re && x.im === y.im : isNumber(y) && x.im === 0 && pyEq(x.re, y);
  }
  if (a instanceof PyBytes) return b instanceof PyBytes && seqEq(a.a, b.a);
  if (a instanceof PySlice) return b instanceof PySlice && pyEq(a.start, b.start) && pyEq(a.stop, b.stop) && pyEq(a.step, b.step);
  if (a instanceof PyMethod) return b instanceof PyMethod && a.self === b.self && a.f === b.f;
  if (a instanceof PyBound) return b instanceof PyBound && a.self === b.self && a.name === b.name;
  if (a instanceof PyGenericAlias) return b instanceof PyGenericAlias && a.origin === b.origin && seqEq(a.args, b.args);
  return false;
}
// Two numbers, two texts, two lists ...: what the built-in types compare by themselves.
function sameKind(a, b) {
  const x = plain(a), y = plain(b);
  return (isNumber(x) && isNumber(y)) || (typeof x === 'string' && typeof y === 'string') || (Array.isArray(x) && Array.isArray(y)) ||
    (x instanceof PyTuple && y instanceof PyTuple) || (x instanceof PySet && y instanceof PySet) || (x instanceof PyDict && y instanceof PyDict) || (x instanceof PyBytes && y instanceof PyBytes);
}
const SWAP = { '<': '>', '>': '<', '<=': '>=', '>=': '<=', '==': '==', '!=': '!=' };
const CMP_DUNDER = { '<': '__lt__', '>': '__gt__', '<=': '__le__', '>=': '__ge__', '==': '__eq__', '!=': '__ne__' };
// What a class's own method says about x op y; undefined without one. Without __ne__, != turns the answer of __eq__ around.
function askClass(t, x, y, op) {
  if (!t.user) return undefined;
  let f = userLookup(t, CMP_DUNDER[op]);
  if (f !== undefined) return callDunder(f, x, [y]);
  if (op !== '!=' || (t.layout !== 'object' && t.layout !== 'exc') || (f = userLookup(t, '__eq__')) === undefined) return undefined;
  const r = callDunder(f, x, [y]);
  return r === NOTIMPL ? r : !truthy(r);
}
// a op b through __lt__ and friends (and the reflected method of b). NotImplemented if neither applies.
function richCompare(op, a, b) {
  const ta = typeOf(a), tb = typeOf(b), back = SWAP[op], first = tb !== ta && tb.user && isSubclass(tb, ta);
  let r;
  if (first) { r = askClass(tb, b, a, back); if (r !== undefined && r !== NOTIMPL) return r; }
  r = askClass(ta, a, b, op);
  if (r === undefined) { // str has its own >
    if (ta.user && ta.layout !== 'object' && ta.layout !== 'exc' && (op === '!=' || (!first && tb.user && userLookup(tb, CMP_DUNDER[back]) !== undefined)) && sameKind(a, b)) return compareOp(op, bare(a), bare(b));
  } else if (r !== NOTIMPL) return r;
  if (!first) { r = askClass(tb, b, a, back); if (r !== undefined && r !== NOTIMPL) return r; }
  return NOTIMPL;
}
function cmpNum(op, x, y) { return op === '<' ? x < y : op === '<=' ? x <= y : op === '>' ? x > y : x >= y; }
// a < b and friends, as a boolean.
function lessOp(op, a, b) {
  const ta = typeof a, tb = typeof b;
  if ((ta === 'bigint' || ta === 'number') && (tb === 'bigint' || tb === 'number')) return cmpNum(op, a, b);
  if (ta === 'string' && tb === 'string') return cmpNum(op, a, b);
  if (isNumber(a) && isNumber(b)) return cmpNum(op, toBig(a), toBig(b));
  return lessSlow(op, a, b);
}
function lessSlow(op, a, b) {
  if (userish(a) || userish(b)) { const r = richCompare(op, a, b); if (r !== NOTIMPL) return truthy(r); }
  return baseLess(op, a, b);
}
function baseLess(op, a, b) {
  if (a instanceof PyBoxed || b instanceof PyBoxed) {
    const x = plain(a), y = plain(b);
    if ((isNumber(x) && isNumber(y)) || (typeof x === 'string' && typeof y === 'string')) return lessOp(op, x, y);
  }
  if (Array.isArray(a) && Array.isArray(b)) return cmpSeq(op, a, b);
  if (a instanceof PyTuple && b instanceof PyTuple) return cmpSeq(op, a.items, b.items);
  if (a instanceof PyBytes && b instanceof PyBytes) return cmpSeq(op, a.a, b.a);
  const sa = a instanceof PySet || (a instanceof PyDictView && a.kind !== 'values') ? setLike(a) : null;
  const sb = sa && (b instanceof PySet || (b instanceof PyDictView && b.kind !== 'values')) ? setLike(b) : null;
  if (sa && sb) {
    const la = sa.m.size, lb = sb.m.size;
    switch (op) {
      case '<=': return la <= lb && setSubset(sa, sb);
      case '<': return la < lb && setSubset(sa, sb);
      case '>=': return la >= lb && setSubset(sb, sa);
      case '>': return la > lb && setSubset(sb, sa);
    }
  }
  throw err('TypeError', `'${op}' not supported between instances of '${typeName(a)}' and '${typeName(b)}'`);
}
function cmpSeq(op, A, B) {
  const n = Math.min(A.length, B.length);
  for (let i = 0; i < n; i++) if (A[i] !== B[i] && !pyEq(A[i], B[i])) return lessOp(op, A[i], B[i]);
  return cmpNum(op, A.length, B.length);
}
function isSame(a, b) {
  if (a === b) return true;
  return typeof a === typeof b && (typeof a === 'bigint' || typeof a === 'number') && a === b;
}
function contains(c, x) {
  if (typeof c === 'string') {
    if (typeof plain(x) !== 'string') throw err('TypeError', `'in <string>' requires string as left operand, not ${typeName(x)}`);
    return c.includes(plain(x));
  }
  if (c !== null && typeof c === 'object' && c.cls) {
    const f = userLookup(c.cls, '__contains__');
    if (f === null) throw err('TypeError', `'${typeName(c)}' object is not a container`);
    if (f !== undefined) return truthy(callDunder(f, c, [x]));
    if (c instanceof PyBoxed && typeof c.v === 'string') return contains(c.v, x);
    if (userLookup(c.cls, '__iter__') !== undefined || (c instanceof PyInstance && !(c instanceof PyBoxed))) return iterContains(c, x);
  }
  if (Array.isArray(c)) return seqHas(c, x);
  if (c instanceof PyTuple) return seqHas(c.items, x);
  if (c instanceof PyDict) return dictHas(c, x);
  if (c instanceof PySet) return setHas(c, x);
  if (c instanceof PyRange) {
    if (x instanceof PyBoxed && userLookup(x.cls, '__eq__') === undefined) x = x.v;
    if (!isNumber(x)) return iterContains(c, x);
    let v = toBig(x);
    if (typeof v === 'number') { if (!Number.isInteger(v)) return false; v = BigInt(v); }
    const { start, stop, step } = c;
    if (step > 0n ? (v < start || v >= stop) : (v > start || v <= stop)) return false;
    return (v - start) % step === 0n;
  }
  if (c instanceof PyDictView) {
    if (c.kind === 'keys') return dictHas(c.d, x);
    if (c.kind === 'items') {
      if (!(x instanceof PyTuple) || x.items.length !== 2) return false;
      const v = dictGet(c.d, x.items[0]);
      return v !== undefined && pyEq(v, x.items[1]);
    }
    return iterContains(c, x);
  }
  if (c instanceof PyBytes) {
    if (isIntLike(x)) return c.a.includes(Number(toBig(x)));
    if (x instanceof PyBytes) return latin1(c.a).includes(latin1(x.a));
    throw err('TypeError', `a bytes-like object is required, not '${typeName(x)}'`);
  }
  if (c === null || typeof c !== 'object' || c instanceof PyBoxed || c instanceof PyFunc || c instanceof PyBuiltin) throw err('TypeError', `argument of type '${typeName(c)}' is not a container or iterable`);
  return iterContains(c, x);
}
function seqHas(a, x) {
  for (let i = 0; i < a.length; i++) if (a[i] === x || pyEq(x, a[i])) { ticks(i); return true; }
  ticks(a.length);
  return false;
}
function iterContains(c, x) {
  let next;
  try { next = getIter(c); }
  catch (e) { throw e instanceof PyError && e.pyType === 'TypeError' ? err('TypeError', `argument of type '${typeName(c)}' is not a container or iterable`) : e; }
  for (let y = next(); y !== DONE; y = next()) { tick(); if (y === x || pyEq(x, y)) return true; }
  return false;
}
// a op b in a program. A class's own method may return anything, not only True and False.
function compareOp(op, a, b) {
  switch (op) {
    case '==': return eqOp(a, b);
    case '!=': return neOp(a, b);
    case 'in': return contains(b, a);
    case 'not in': return !contains(b, a);
    case 'is': return isSame(a, b);
    case 'is not': return !isSame(a, b);
  }
  if (userish(a) || userish(b)) { const r = richCompare(op, a, b); return r !== NOTIMPL ? r : baseLess(op, a, b); }
  return lessOp(op, a, b);
}
function truthy(v) {
  switch (typeof v) {
    case 'boolean': return v;
    case 'bigint': return v !== 0n;
    case 'number': return v !== 0;
    case 'string': return v.length > 0;
    case 'undefined': return false;
  }
  if (v === null) return false;
  if (v.cls) {
    const f = userLookup(v.cls, '__bool__');
    if (f !== undefined) {
      const r = callDunder(f, v, []);
      if (typeof r !== 'boolean') throw err('TypeError', `__bool__ should return bool, returned ${typeName(r)}`);
      return r;
    }
    const g = userLookup(v.cls, '__len__');
    if (g !== undefined) return lenOf(v) > 0n;
    if (v instanceof PyBoxed) return truthy(v.v);
  }
  if (Array.isArray(v)) return v.length > 0;
  if (v instanceof PyTuple) return v.items.length > 0;
  if (v instanceof PyDict || v instanceof PySet) return v.m.size > 0;
  if (v instanceof PyRange) return v.length > 0n;
  if (v instanceof PyComplex) return v.re !== 0 || v.im !== 0;
  if (v instanceof PyBytes) return v.a.length > 0;
  if (v instanceof PyDictView) return v.d.m.size > 0;
  return true;
}

// ---------- hashing: CPython's hash values, so sets iterate in CPython's order ----------
let HH = 0, HL = 0; // the last hash computed, as unsigned 32-bit halves of a 64-bit value
const P61 = (1n << 61n) - 1n;
function setHashNum(n) { HL = n >>> 0; HH = Math.floor(n / 4294967296) >>> 0; }
function setHashBig(h) { const u = BigInt.asUintN(64, h); HL = Number(u & 0xffffffffn); HH = Number(u >> 32n); }
const hashBig = () => BigInt.asIntN(64, (BigInt(HH) << 32n) | BigInt(HL));
function hashBigInt(v) {
  let h = absBig(v) % P61;
  if (v < 0n) h = -h;
  return h === -1n ? -2n : h;
}
const F64 = new DataView(new ArrayBuffer(8));
// A finite double as mant * 2**exp, mant an integer.
function floatParts(x) {
  F64.setFloat64(0, x);
  const hi = F64.getUint32(0), lo = F64.getUint32(4), e = (hi >>> 20) & 0x7ff;
  let mant = BigInt(hi & 0xfffff) * 4294967296n + BigInt(lo);
  if (e) mant += 1n << 52n;
  return [x < 0 ? -mant : mant, (e || 1) - 1075];
}
function hashFloat(x) {
  if (Number.isInteger(x)) return Math.abs(x) < 2 ** 53 ? BigInt(x === -1 ? -2 : x) : hashBigInt(BigInt(x));
  if (!Number.isFinite(x)) return Number.isNaN(x) ? 0n : x > 0 ? 314159n : -314159n;
  const [mant, e] = floatParts(x);
  let h = (absBig(mant) % P61) * ((1n << BigInt(((e % 61) + 61) % 61)) % P61) % P61;
  if (x < 0) h = -h;
  return h === -1n ? -2n : h;
}
function hashStrInto(s) {
  let h1 = 0x811c9dc5, h2 = 0x9747b28c;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193);
    h2 = Math.imul(h2 ^ c, 0x5bd1e995); h2 ^= h2 >>> 15;
  }
  HL = h1 >>> 0; HH = h2 >>> 0;
  if (HL === 0xffffffff && HH === 0xffffffff) HL = 0xfffffffe;
}
let MH = 0, ML = 0;
function mul64(ah, al, bh, bl) { // (ah:al) * (bh:bl) mod 2**64 -> MH:ML
  const a0 = al & 0xffff, a1 = al >>> 16, b0 = bl & 0xffff, b1 = bl >>> 16;
  const mid = a0 * b1 + a1 * b0, lo = a0 * b0 + (mid % 65536) * 65536;
  ML = lo >>> 0;
  MH = (a1 * b1 + Math.floor(mid / 65536) + Math.floor(lo / 4294967296) + Math.imul(ah, bl) + Math.imul(al, bh)) >>> 0;
}
function hashTupleInto(items) { // CPython's xxHash-based tuple hash
  let ah = 0x27D4EB2F, al = 0x165667C5;
  for (let i = 0; i < items.length; i++) {
    hashInto(items[i]);
    mul64(HH, HL, 0xC2B2AE3D, 0x27D4EB4F);
    const lo = al + ML; al = lo >>> 0; ah = (ah + MH + (lo > 0xffffffff ? 1 : 0)) >>> 0;
    const rh = ((ah << 31) | (al >>> 1)) >>> 0, rl = ((al << 31) | (ah >>> 1)) >>> 0;
    mul64(rh, rl, 0x9E3779B1, 0x85EBCA87); ah = MH; al = ML;
  }
  const xl = ((0x165667C5 ^ 3527539) ^ items.length) >>> 0;
  const lo = al + xl; al = lo >>> 0; ah = (ah + 0x27D4EB2F + (lo > 0xffffffff ? 1 : 0)) >>> 0;
  if (ah === 0xffffffff && al === 0xffffffff) { ah = 0; al = 1546275796; }
  HH = ah; HL = al;
}
function frozensetHash(s) {
  const M = (1n << 64n) - 1n;
  const shuffle = h => (((h ^ 89869747n) ^ ((h << 16n) & M)) * 3644798167n) & M;
  let h = 0n;
  for (const e of s.m.values()) h ^= shuffle((BigInt(e[1]) << 32n) | BigInt(e[2]));
  h ^= ((BigInt(s.m.size) + 1n) * 1927868237n) & M;
  h ^= (h >> 11n) ^ (h >> 25n);
  h = (h * 69069n + 907133923n) & M;
  if (h === M) h = 590923713n;
  return BigInt.asIntN(64, h);
}
// Computes hash(v) into HH:HL.
function hashInto(v) {
  switch (typeof v) {
    case 'bigint':
      if (v >= -9007199254740991n && v <= 9007199254740991n) { const n = Number(v); setHashNum(n === -1 ? -2 : n); return; }
      setHashBig(hashBigInt(v)); return;
    case 'boolean': setHashNum(v ? 1 : 0); return;
    case 'number':
      if (Number.isInteger(v) && Math.abs(v) < 2 ** 53) { setHashNum(v === -1 ? -2 : v); return; }
      setHashBig(hashFloat(v)); return;
    case 'string': hashStrInto(v); return;
    case 'undefined': setHashNum(4238894112); return;
  }
  if (v === null) { setHashNum(4238894112); return; }
  if (v instanceof PyTuple && !(v.cls && userLookup(v.cls, '__hash__') !== undefined)) { hashTupleInto(v.items); return; }
  setHashBig(pyHash(v));
}
// hash(v) as a BigInt.
function pyHash(v) {
  if (typeof v !== 'object' || v === null || (v instanceof PyTuple && !v.cls)) { hashInto(v); return hashBig(); }
  if (v.cls) {
    const f = classLookup(v.cls, '__hash__');
    if (f === null) throw err('TypeError', `unhashable type: '${typeName(v)}'`);
    if (f !== undefined && !f.dflt) {
      let r = callDunder(f, v, []);
      if (!isIntLike(r)) throw err('TypeError', '__hash__ method should return an integer');
      r = toBig(r);
      return r >= -(2n ** 63n) && r < 2n ** 63n && r !== -1n ? r : hashBigInt(r);
    }
    if (userLookup(v.cls, '__eq__') !== undefined) throw err('TypeError', `unhashable type: '${typeName(v)}'`);
    if (v instanceof PyBoxed) return pyHash(v.v);
    if (v instanceof PyTuple) { hashTupleInto(v.items); return hashBig(); }
  }
  if (Array.isArray(v) || v instanceof PyDict || (v instanceof PySet && !v.frozen) || (v instanceof PyBytes && v.mut))
    throw err('TypeError', `unhashable type: '${typeName(v)}'`);
  if (v instanceof PySet) return frozensetHash(v);
  if (v instanceof PyComplex) {
    const M = (1n << 64n) - 1n;
    let h = (BigInt.asUintN(64, hashFloat(v.re)) + 1000003n * BigInt.asUintN(64, hashFloat(v.im))) & M;
    h = BigInt.asIntN(64, h);
    return h === -1n ? -2n : h;
  }
  if (v instanceof PyBytes) { hashStrInto(latin1(v.a)); return hashBig(); }
  if (v instanceof PyRange) { hashTupleInto([v.length, v.start, v.step]); return hashBig(); }
  if (v instanceof PySlice) { hashTupleInto([v.start, v.stop, v.step]); return hashBig(); }
  return BigInt(objId(v)) * 1000003n % 2305843009213693951n;
}

// ---------- dict and set keys ----------
// A JS Map key for a Python key: equal Python values give the same key. Plain ints and strs are their own key.
const CUSTOM = Symbol('custom');
function keyOf(k) {
  switch (typeof k) {
    case 'bigint': return k;
    case 'string': return k.charCodeAt(0) === 0 ? '\0' + k : k;
    case 'boolean': return k ? 1n : 0n;
    case 'number': return Number.isInteger(k) ? BigInt(k) : '\0f' + k;
    case 'undefined': return '\0N';
  }
  if (k === null) return '\0N';
  if (k instanceof PyTuple && !k.cls) return tupleKey(k.items);
  return objKey(k);
}
function tupleKey(items) {
  let s = '\0t';
  for (let i = 0; i < items.length; i++) {
    const k = keyOf(items[i]);
    if (typeof k === 'bigint') s += 'i' + k + ';';
    else if (typeof k === 'string') s += 's' + k.length + ':' + k;
    else return CUSTOM;
  }
  return s;
}
function objKey(k) {
  if (k.cls) {
    const f = classLookup(k.cls, '__hash__');
    if (f === null) throw err('TypeError', `unhashable type: '${typeName(k)}'`);
    if ((f !== undefined && !f.dflt) || userLookup(k.cls, '__eq__') !== undefined) { pyHash(k); return CUSTOM; }
    if (k instanceof PyTuple) return tupleKey(k.items);
    if (k instanceof PyBoxed) return keyOf(k.v);
    if (!(k instanceof PyBytes || k instanceof PyComplex)) return '\0o' + objId(k);
  }
  if (Array.isArray(k) || k instanceof PyDict || (k instanceof PySet && !k.frozen) || (k instanceof PyBytes && k.mut))
    throw err('TypeError', `unhashable type: '${typeName(k)}'`);
  if (k instanceof PySet) {
    const ks = [];
    for (const e of k.m.values()) { const x = e[4]; if (isOwn(x)) return CUSTOM; ks.push(typeof x === 'bigint' ? 'i' + x + ';' : 's' + x.length + ':' + x); }
    return '\0F' + ks.sort().join('');
  }
  if (k instanceof PyComplex) return k.im === 0 ? keyOf(k.re) : '\0c' + k.re + ',' + k.im;
  if (k instanceof PyBytes) return '\0b' + latin1(k.a);
  if (k instanceof PyRange) { const n = k.length; return '\0r' + n + (n === 0n ? '' : n === 1n ? ',' + k.start : ',' + k.start + ',' + k.step); }
  if (k instanceof PyMethod) return '\0m' + objId(k.self) + ',' + objId(k.f);
  if (k instanceof PySlice) { const key = tupleKey([k.start, k.stop, k.step]); return key === CUSTOM ? key : '\0l' + key.slice(2); }
  return '\0o' + objId(k);
}
// Keys with their own __eq__ and __hash__: probe 'hash#0', 'hash#1', ... comparing with ==.
// Such a key can equal a plain one, {'Ann': 1}[Name('Ann')]. So a table that has had own keys (m.hc) knows its plain ones by their hash (m.plain).
const isOwn = key => typeof key === 'string' && key.charCodeAt(0) === 0 && key[1] === 'h';
function customKey(m, k, insert) {
  const hash = pyHash(k), h = '\0h' + hash + '#';
  if (m.hc === undefined) m.hc = new Map();
  if (m.plain === undefined || m instanceof NsMap) { m.plain = new Map(); for (const [key, e] of m) if (!isOwn(key)) addPlain(m, key, pyHash(e[0])); }
  const hc = m.hc, max = hc.has(h) ? hc.get(h) : -1;
  let free = -1;
  for (let j = 0; j <= max; j++) {
    const e = m.get(h + j);
    if (e === undefined) { if (free < 0) free = j; continue; }
    if (pyEq(e[0], k)) return h + j;
  }
  for (const key of m.plain.get(hash) || []) { const e = m.get(key); if (e !== undefined && pyEq(e[0], k)) return key; }
  if (!insert) return null;
  if (free < 0) { free = max + 1; hc.set(h, free); }
  return h + free;
}
function addPlain(m, key, hash) {
  const same = m.plain.get(hash);
  if (same === undefined) m.plain.set(hash, [key]); else if (!same.includes(key)) same.push(key);
}
// A plain key in a table that has had own keys.
function mixedKey(m, k, key, insert) {
  if (m.has(key)) return key;
  const hash = pyHash(k), h = '\0h' + hash + '#', max = m.hc.has(h) ? m.hc.get(h) : -1;
  for (let j = 0; j <= max; j++) { const e = m.get(h + j); if (e !== undefined && pyEq(e[0], k)) return h + j; }
  if (insert) addPlain(m, key, hash);
  return key;
}
const tableKey = (m, k, key, insert) => (key === CUSTOM ? customKey(m, k, insert) : m.hc === undefined ? key : mixedKey(m, k, key, insert));
function mkey(m, k, insert) {
  let key;
  try { key = keyOf(k); } catch (x) { throw noKey(x, k, 'a dict key'); }
  return tableKey(m, k, key, insert);
}
function skey(m, k, insert) { // the same for a set
  let key;
  try { key = keyOf(k); } catch (x) { throw noKey(x, k, 'a set element'); }
  return tableKey(m, k, key, insert);
}
const tableClear = m => { m.clear(); m.hc = m.plain = undefined; };
// An object without a hash: as in CPython, the error says what it was meant for.
function noKey(x, k, what) { return x instanceof PyError && excClassOf(x) === T.TypeError ? err('TypeError', `cannot use '${typeName(k)}' as ${what} (${excMessage(x)})`) : x; }

// ---------- dicts (insertion ordered, like Python) ----------
function dictGet(d, k) { const e = d.m.get(mkey(d.m, k, false)); return e === undefined ? undefined : e[1]; }
function dictHas(d, k) { return d.m.has(mkey(d.m, k, false)); }
function dictSet(d, k, v) {
  const key = mkey(d.m, k, true), e = d.m.get(key);
  if (e !== undefined) e[1] = v; else d.m.set(key, [k, v]);
}
function dictDel(d, k) { const key = mkey(d.m, k, false); return key !== null && d.m.delete(key); }
function dictCopy(d) { const c = new PyDict(); for (const e of d.m.values()) dictSet(c, e[0], e[1]); return c; }
function newDict(pairs) { const d = new PyDict(); for (const [k, v] of pairs) dictSet(d, k, v); return d; }

// ---------- sets: CPython's hash table, so they print in the same order ----------
const DUMMY = { dummy: true };
// The slot for a key that is not in the table: the first dummy on its probe path, else the first empty slot.
function probeFree(t, mask, hh, hl) {
  let i = hl & mask, ph = hh, pl = hl, free = -1;
  for (;;) {
    const lim = i + 9 <= mask ? i + 9 : i;
    for (let j = i; j <= lim; j++) {
      const e = t[j];
      if (e === null) return free >= 0 ? free : j;
      if (e === DUMMY && free < 0) free = j;
    }
    pl = ((pl >>> 5) | (ph << 27)) >>> 0; ph >>>= 5;
    i = (i * 5 + 1 + pl) & mask;
  }
}
function setResize(s, minused) {
  let size = 8;
  while (size <= minused) size *= 2;
  const old = s.t, nt = new Array(size).fill(null), mask = size - 1;
  for (let j = 0; j < old.length; j++) {
    const e = old[j];
    if (e !== null && e !== DUMMY) { const slot = probeFree(nt, mask, e[1], e[2]); nt[slot] = e; e[3] = slot; }
  }
  s.t = nt; s.mask = mask; s.fill = s.m.size;
}
// Entries are [key, hash high, hash low, slot, map key].
function setInsert(s, k, key, hh, hl) {
  const slot = probeFree(s.t, s.mask, hh, hl), wasDummy = s.t[slot] === DUMMY;
  const e = [k, hh, hl, slot, key];
  s.t[slot] = e; s.m.set(key, e);
  if (!wasDummy) {
    s.fill++;
    if (s.fill * 5 >= s.mask * 3) setResize(s, s.m.size > 50000 ? s.m.size * 2 : s.m.size * 4);
  }
}
function setAdd(s, k) {
  const key = skey(s.m, k, true);
  if (s.m.has(key)) return false;
  hashInto(k);
  setInsert(s, k, key, HH, HL);
  return true;
}
// The key for an entry of another set.
const entryKey = (m, e, insert) => (m.hc === undefined && !isOwn(e[4]) ? e[4] : skey(m, e[0], insert));
function setAddEntry(s, e) {
  const key = entryKey(s.m, e, true);
  if (s.m.has(key)) return false;
  setInsert(s, e[0], key, e[1], e[2]);
  return true;
}
// A set stands for a frozenset when it is looked for in another set: {1} in {frozenset({1})}
const setKey = (s, k) => skey(s.m, k instanceof PySet && !k.frozen && !k.cls ? setCopy(k, true) : k, false);
const setHas = (s, k) => s.m.has(setKey(s, k));
const setHasEntry = (s, e) => s.m.has(entryKey(s.m, e, false));
function setDiscardEntry(s, key) { const e = s.m.get(key); if (e === undefined) return false; s.t[e[3]] = DUMMY; s.m.delete(key); return true; }
const setDiscard = (s, k) => setDiscardEntry(s, setKey(s, k));
function setClear(s) { tableClear(s.m); s.t = [null, null, null, null, null, null, null, null]; s.mask = 7; s.fill = 0; }
function setEntries(s) { const out = []; for (const e of s.t) if (e !== null && e !== DUMMY) out.push(e); return out; }
const setItems = s => setEntries(s).map(e => e[0]);
function setMerge(so, other) {
  const used = other.m.size;
  if (other === so || used === 0) return;
  if ((so.fill + used) * 5 >= so.mask * 3) setResize(so, (so.m.size + used) * 2);
  if (so.fill === 0 && so.mask === other.mask && other.fill === used && so.m.hc === undefined && other.m.hc === undefined) {
    for (let j = 0; j <= other.mask; j++) {
      const e = other.t[j];
      if (e !== null) { const ne = [e[0], e[1], e[2], j, e[4]]; so.t[j] = ne; so.m.set(e[4], ne); }
    }
    so.fill = used;
    return;
  }
  for (let j = 0; j <= other.mask; j++) { const e = other.t[j]; if (e !== null && e !== DUMMY) setAddEntry(so, e); }
}
function setUpdate(s, it) {
  if (it instanceof PySet) { setMerge(s, it); return; }
  if (it instanceof PyDict) {
    const n = it.m.size;
    if ((s.fill + n) * 5 >= s.mask * 3) setResize(s, (s.m.size + n) * 2);
    for (const e of it.m.values()) setAdd(s, e[0]);
    return;
  }
  const next = getIter(it);
  for (let x = next(); x !== DONE; x = next()) { tick(); setAdd(s, x); }
}
function setCopy(s, frozen) { const r = new PySet(frozen); setMerge(r, s); return r; }
function setFrom(it, frozen) { const s = new PySet(frozen); setUpdate(s, it); return s; }
function setSubset(a, b) { for (const e of a.m.values()) if (!setHasEntry(b, e)) return false; return true; }
const bareKey = (s, x) => tableKey(s.m, x, keyOf(x), false); // here the error does not say what the value was meant for
function setIntersect(so, other, frozen) {
  const r = new PySet(frozen);
  if (so === other) return setCopy(so, frozen);
  if (other instanceof PySet) {
    let a = so, b = other;
    if (b.m.size > a.m.size) { const t = a; a = b; b = t; }
    for (const e of setEntries(b)) if (setHasEntry(a, e)) setAddEntry(r, e);
    return r;
  }
  const next = getIter(other);
  for (let x = next(); x !== DONE; x = next()) {
    if (so.m.has(bareKey(so, x))) { setAdd(r, x); if (r.m.size >= so.m.size) break; }
  }
  return r;
}
function setDiffUpdate(so, other) {
  if (so === other) { setClear(so); return; }
  if (other instanceof PySet) {
    const o = other.m.size >> 3 > so.m.size ? setIntersect(so, other, false) : other;
    for (const e of setEntries(o)) setDiscardEntry(so, entryKey(so.m, e, false));
  } else {
    const next = getIter(other);
    for (let x = next(); x !== DONE; x = next()) setDiscardEntry(so, skey(so.m, x, false));
  }
  if (so.fill - so.m.size > so.mask >> 2) setResize(so, so.m.size > 50000 ? so.m.size * 2 : so.m.size * 4);
}
function setDifference(so, other, frozen) {
  const size = other instanceof PySet ? other.m.size : other instanceof PyDict ? other.m.size : -1;
  if (size < 0 || so.m.size >> 2 > size) { const r = setCopy(so, frozen); setDiffUpdate(r, other); return r; }
  const r = new PySet(frozen);
  const o = other instanceof PySet ? other : setFrom(other, false);
  for (const e of setEntries(so)) if (!setHasEntry(o, e)) setAddEntry(r, e);
  return r;
}
function setSymDiffUpdate(so, other) {
  if (so === other) { setClear(so); return; }
  const o = other instanceof PySet ? other : setFrom(other, false);
  for (const e of setEntries(o)) if (!setDiscardEntry(so, entryKey(so.m, e, false))) setAddEntry(so, e);
}
function setBinop(op, a, b, frozen) {
  switch (op) {
    case '|': { const r = setCopy(a, frozen); setMerge(r, b); return r; }
    case '&': return setIntersect(a, b, frozen);
    case '-': return setDifference(a, b, frozen);
    case '^': { const r = setCopy(b, frozen); setSymDiffUpdate(r, a); return r; }
  }
  return NOTIMPL;
}
function setPop(s) {
  if (!s.m.size) throw keyError('pop from an empty set');
  let j = s.finger & s.mask;
  while (s.t[j] === null || s.t[j] === DUMMY) { j++; if (j > s.mask) j = 0; }
  const e = s.t[j];
  s.t[j] = DUMMY; s.m.delete(e[4]); s.finger = j + 1;
  return e[0];
}
// A set display {a, b, c}: CPython builds an all-constant one as a frozenset first, then copies it.
function setDisplay(items, allConst) {
  if (!allConst || items.length < 3) { const s = new PySet(false); for (const x of items) setAdd(s, x); return s; }
  const f = new PySet(true);
  for (const x of items) setAdd(f, x);
  return setCopy(f, false);
}

// ---------- iteration ----------
function getIter(v) {
  if (Array.isArray(v) && !v.cls) { let i = 0; return () => (i < v.length ? v[i++] : DONE); }
  if (typeof v === 'string') {
    const a = cpArr(v);
    let i = 0;
    return a ? () => (i < a.length ? a[i++] : DONE) : () => (i < v.length ? v[i++] : DONE);
  }
  if (v !== null && typeof v === 'object') {
    if (v.cls) { const it = userIter(v); if (it) return it; }
    if (Array.isArray(v)) { let i = 0; return () => (i < v.length ? v[i++] : DONE); }
    if (v instanceof PyTuple) { const a = v.items; let i = 0; return () => (i < a.length ? a[i++] : DONE); }
    if (v instanceof PyRange) {
      let c = v.start; const { stop, step } = v;
      if (step === 1n && c >= -9007199254740991n && stop <= 9007199254740991n) { // both ends exact as doubles
        let n = Number(c); const end = Number(stop);
        return () => (n < end ? BigInt(n++) : DONE);
      }
      return step > 0n ? () => { if (c < stop) { const r = c; c += step; return r; } return DONE; }
                       : () => { if (c > stop) { const r = c; c += step; return r; } return DONE; };
    }
    if (v instanceof PyIter) return v.next;
    if (v instanceof PyGen) return () => genNext(v);
    if (v instanceof PyDict) return mapIter(v.m, 0, 'dictionary');
    if (v instanceof PySet) {
      const t = v.t, n0 = v.m.size; let j = 0;
      return () => {
        if (v.m.size !== n0) throw err('RuntimeError', 'Set changed size during iteration');
        while (j < t.length) { const e = t[j++]; if (e !== null && e !== DUMMY) return e[0]; }
        return DONE;
      };
    }
    if (v instanceof PyDictView) return mapIter(v.d.m, v.kind === 'keys' ? 0 : v.kind === 'values' ? 1 : 2, 'dictionary');
    if (v instanceof PyBytes) { const a = v.a; let i = 0; return () => (i < a.length ? BigInt(a[i++]) : DONE); }
    if (v instanceof PyClass && v.iterMembers) { const a = v.iterMembers(); let i = 0; return () => (i < a.length ? a[i++] : DONE); }
  }
  throw err('TypeError', `'${typeName(v)}' object is not iterable`);
}
// what: 0 keys, 1 values, 2 (key, value) pairs
function mapIter(m, what, name) {
  const it = m.values(), n0 = m.size;
  return () => {
    if (m.size !== n0) throw err('RuntimeError', `${name} changed size during iteration`);
    const r = it.next();
    if (r.done) return DONE;
    return what === 0 ? r.value[0] : what === 1 ? r.value[1] : new PyTuple([r.value[0], r.value[1]]);
  };
}
// Iterating an object of a class: __iter__ (and the iterator's __next__), or __getitem__ with 0, 1, 2, ...
function userIter(v) {
  const f = userLookup(v.cls, '__iter__');
  if (f !== undefined) {
    const it = callDunder(f, v, []);
    if (it === v && !userLookup(v.cls, '__next__')) throw err('TypeError', `iter() returned non-iterator of type '${typeName(it)}'`);
    if (!userish(it)) return getIter(it);
    const nx = userLookup(it.cls, '__next__');
    if (nx === undefined) throw err('TypeError', `iter() returned non-iterator of type '${typeName(it)}'`);
    return () => {
      try { return callDunder(nx, it, []); }
      catch (x) { if (x instanceof PyError && isStopIteration(x)) return DONE; throw x; }
    };
  }
  if (v instanceof PyBoxed && typeof v.v === 'string') return getIter(v.v);
  if (v instanceof PyInstance) {
    const g = userLookup(v.cls, '__getitem__');
    if (g !== undefined) {
      let i = 0n;
      return () => {
        try { return callDunder(g, v, [i++]); }
        catch (x) { if (x instanceof PyError && (excMatches(x, T.IndexError) || isStopIteration(x))) return DONE; throw x; }
      };
    }
    throw err('TypeError', `'${typeName(v)}' object is not iterable`);
  }
  return null;
}
function toArray(v) {
  if (Array.isArray(v) && !v.cls) return v.slice();
  if (v instanceof PyTuple && !v.cls) return v.items.slice();
  const next = getIter(v), out = [];
  for (let x = next(); x !== DONE; x = next()) { tick(); out.push(x); }
  return out;
}
// The items of a list or tuple without copying them (read only), or a fresh array.
function seqItems(v) {
  if (Array.isArray(v) && !v.cls) return v;
  if (v instanceof PyTuple && !v.cls) return v.items;
  return toArray(v);
}
// The same for a function that looks at every item: each one is a step.
function eachItem(v) {
  const a = seqItems(v);
  if (Array.isArray(v) && !v.cls || v instanceof PyTuple && !v.cls) ticks(a.length);
  return a;
}
const latin1 = a => { let s = ''; for (let i = 0; i < a.length; i += 8192) s += String.fromCharCode.apply(null, a.slice(i, i + 8192)); return s; };
