// ===================== PyMini: a small Python 3 interpreter for kids =====================
// Supports: int (arbitrary size), float, str, bool, None, list, tuple, dict, range,
// if/elif/else, while, for, break/continue, def/return, lambda, comprehensions, f-strings,
// input()/print(), math & sys modules. Programs read stdin exactly like a judge.
const PyMini = (() => {
'use strict';

class PyError extends Error {
  constructor(type, msg, line) { super(msg); this.pyType = type; this.line = line || 0; }
}
class TimeLimit extends Error {}
class OutputLimit extends Error {}
class SysExit extends Error {}
const err = (type, msg, line) => new PyError(type, msg, line);
const DONE = Symbol('done');

class PyTuple { constructor(items) { this.items = items; } }
class PyRange {
  constructor(start, stop, step) { this.start = start; this.stop = stop; this.step = step; }
  get length() {
    const { start, stop, step } = this;
    if (step > 0n) return start < stop ? (stop - start + step - 1n) / step : 0n;
    return start > stop ? (start - stop - step - 1n) / (-step) : 0n;
  }
}
class PyDict { constructor() { this.m = new Map(); } }
class PyFunc { constructor(name, params, defaults, body, closure) { Object.assign(this, { name, params, defaults, body, closure }); } }
class PyBuiltin { constructor(name, fn, isType) { this.name = name; this.fn = fn; this.isType = !!isType; } }
class PyBound { constructor(self, name, fn) { this.self = self; this.name = name; this.fn = fn; } }
class PyIter { constructor(next, name) { this.next = next; this.name = name || 'iterator'; } }
class PyModule { constructor(name, attrs) { this.name = name; this.attrs = attrs; } }

let CTX = null;
const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());
function tick() {
  if (++CTX.steps > CTX.maxSteps) throw new TimeLimit();
  if ((CTX.steps & 8191) === 0 && now() - CTX.t0 > CTX.maxMs) throw new TimeLimit();
}

function typeName(v) {
  if (v === null || v === undefined) return 'NoneType';
  switch (typeof v) {
    case 'bigint': return 'int';
    case 'number': return 'float';
    case 'boolean': return 'bool';
    case 'string': return 'str';
  }
  if (Array.isArray(v)) return 'list';
  if (v instanceof PyTuple) return 'tuple';
  if (v instanceof PyRange) return 'range';
  if (v instanceof PyDict) return 'dict';
  if (v instanceof PyFunc) return 'function';
  if (v instanceof PyBuiltin) return v.isType ? 'type' : 'builtin_function_or_method';
  if (v instanceof PyBound) return 'builtin_function_or_method';
  if (v instanceof PyIter) return v.name;
  if (v instanceof PyModule) return 'module';
  return 'object';
}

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
function strRepr(s) {
  const q = s.includes("'") && !s.includes('"') ? '"' : "'";
  let out = q;
  for (const ch of s) {
    if (ch === '\\') out += '\\\\';
    else if (ch === q) out += '\\' + q;
    else if (ch === '\n') out += '\\n';
    else if (ch === '\t') out += '\\t';
    else if (ch === '\r') out += '\\r';
    else out += ch;
  }
  return out + q;
}
function pyStr(v) { return typeof v === 'string' ? v : pyRepr(v); }
function pyRepr(v, depth = 0) {
  if (v === null || v === undefined) return 'None';
  switch (typeof v) {
    case 'bigint': return v.toString();
    case 'number': return floatRepr(v);
    case 'boolean': return v ? 'True' : 'False';
    case 'string': return strRepr(v);
  }
  if (depth > 50) return '[...]';
  const r = x => pyRepr(x, depth + 1);
  if (Array.isArray(v)) return '[' + v.map(r).join(', ') + ']';
  if (v instanceof PyTuple) return '(' + v.items.map(r).join(', ') + (v.items.length === 1 ? ',' : '') + ')';
  if (v instanceof PyDict) return '{' + [...v.m.values()].map(([k, x]) => r(k) + ': ' + r(x)).join(', ') + '}';
  if (v instanceof PyRange) return v.step === 1n ? `range(${v.start}, ${v.stop})` : `range(${v.start}, ${v.stop}, ${v.step})`;
  if (v instanceof PyFunc) return `<function ${v.name}>`;
  if (v instanceof PyBuiltin) return v.isType ? `<class '${v.name}'>` : `<built-in function ${v.name}>`;
  if (v instanceof PyBound) return `<built-in method ${v.name}>`;
  if (v instanceof PyModule) return `<module '${v.name}'>`;
  if (v instanceof PyIter) return `<${v.name} object>`;
  return '<object>';
}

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
function bitLen(x) { x = absBig(x); return x === 0n ? 0 : x.toString(16).length * 4; }
function floorDiv(a, b) { const q = a / b; return (a % b !== 0n && ((a < 0n) !== (b < 0n))) ? q - 1n : q; }
function modInt(a, b) { const r = a % b; return (r !== 0n && ((r < 0n) !== (b < 0n))) ? r + b : r; }
function modFloat(a, b) { let r = a % b; if (r !== 0 && ((r < 0) !== (b < 0))) r += b; return r; }
function intTrueDiv(a, b) {
  const x = Number(a), y = Number(b);
  if (Math.abs(x) <= 9007199254740992 && Math.abs(y) <= 9007199254740992) return x / y;
  const neg = (a < 0n) !== (b < 0n), A = absBig(a), B = absBig(b);
  const res = Number(A / B) + Number(((A % B) * 1000000000000000000n) / B) / 1e18;
  if (!Number.isFinite(res)) throw err('OverflowError', 'integer division result too large for a float');
  return neg ? -res : res;
}
function intPow(a, b) {
  if (b < 0n) {
    if (a === 0n) throw err('ZeroDivisionError', '0.0 cannot be raised to a negative power');
    return Math.pow(toFloat(a), Number(b));
  }
  if (a === 0n || a === 1n) return b === 0n ? 1n : a;
  if (a === -1n) return b % 2n === 0n ? 1n : -1n;
  if (BigInt(bitLen(a)) * b > 3000000n) throw err('MemoryError', 'this number would be gigantic (around a million digits)!');
  return a ** b;
}
function repeatSeq(s, n) {
  const k = n < 0n ? 0 : Number(n);
  const len = typeof s === 'string' ? s.length : (Array.isArray(s) ? s.length : s.items.length);
  if (len * k > 2e6) throw err('MemoryError', 'that would be way too long!');
  if (typeof s === 'string') return s.repeat(k);
  const src = Array.isArray(s) ? s : s.items, out = [];
  for (let i = 0; i < k; i++) for (const x of src) out.push(x);
  return Array.isArray(s) ? out : new PyTuple(out);
}

function binop(op, a, b) {
  const ta = typeof a, tb = typeof b;
  if ((ta === 'bigint' || ta === 'boolean') && (tb === 'bigint' || tb === 'boolean')) {
    const x = toBig(a), y = toBig(b);
    switch (op) {
      case '+': return x + y;
      case '-': return x - y;
      case '*': return x * y;
      case '/': if (y === 0n) throw err('ZeroDivisionError', 'division by zero'); return intTrueDiv(x, y);
      case '//': if (y === 0n) throw err('ZeroDivisionError', 'integer division or modulo by zero'); return floorDiv(x, y);
      case '%': if (y === 0n) throw err('ZeroDivisionError', 'integer modulo by zero'); return modInt(x, y);
      case '**': return intPow(x, y);
      case '&': return x & y;
      case '|': return x | y;
      case '^': return x ^ y;
      case '<<': if (y < 0n) throw err('ValueError', 'negative shift count'); if (y > 1000000n) throw err('MemoryError', 'shift too large'); return x << y;
      case '>>': if (y < 0n) throw err('ValueError', 'negative shift count'); return x >> y;
    }
  } else if (isNumber(a) && isNumber(b)) {
    const x = toFloat(a), y = toFloat(b);
    switch (op) {
      case '+': return x + y;
      case '-': return x - y;
      case '*': return x * y;
      case '/': if (y === 0) throw err('ZeroDivisionError', 'float division by zero'); return x / y;
      case '//': if (y === 0) throw err('ZeroDivisionError', 'float floor division by zero'); return Math.floor(x / y);
      case '%': if (y === 0) throw err('ZeroDivisionError', 'float modulo'); return modFloat(x, y);
      case '**': {
        if (x === 0 && y < 0) throw err('ZeroDivisionError', '0.0 cannot be raised to a negative power');
        if (x < 0 && !Number.isInteger(y)) throw err('ValueError', 'a negative number to a fractional power gives a complex number (not supported here)');
        const r = Math.pow(x, y);
        if (!Number.isFinite(r) && Number.isFinite(x) && Number.isFinite(y)) throw err('OverflowError', 'result too large');
        return r;
      }
    }
  }
  if (op === '+') {
    if (ta === 'string' && tb === 'string') return a + b;
    if (Array.isArray(a) && Array.isArray(b)) return a.concat(b);
    if (a instanceof PyTuple && b instanceof PyTuple) return new PyTuple(a.items.concat(b.items));
    if (ta === 'string') throw err('TypeError', `can only concatenate str (not "${typeName(b)}") to str`);
    if (Array.isArray(a)) throw err('TypeError', `can only concatenate list (not "${typeName(b)}") to list`);
  }
  if (op === '*') {
    if (isIntLike(b) && (ta === 'string' || Array.isArray(a) || a instanceof PyTuple)) return repeatSeq(a, toBig(b));
    if (isIntLike(a) && (tb === 'string' || Array.isArray(b) || b instanceof PyTuple)) return repeatSeq(b, toBig(a));
    if (ta === 'string' && tb === 'number') throw err('TypeError', "can't multiply sequence by non-int of type 'float'");
  }
  if (op === '%' && ta === 'string') return percentFormat(a, b);
  throw err('TypeError', `unsupported operand type(s) for ${op}: '${typeName(a)}' and '${typeName(b)}'`);
}

// ---------- comparisons ----------
function pyEq(a, b) {
  if (a === b) return true;
  if (isNumber(a) && isNumber(b)) return toBig(a) == toBig(b); // eslint-disable-line eqeqeq
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) && Array.isArray(b)) return seqEq(a, b);
  if (a instanceof PyTuple && b instanceof PyTuple) return seqEq(a.items, b.items);
  if (a instanceof PyRange && b instanceof PyRange) {
    const la = a.length; if (la !== b.length) return false;
    return la === 0n || (a.start === b.start && (la === 1n || a.step === b.step));
  }
  if (a instanceof PyDict && b instanceof PyDict) {
    if (a.m.size !== b.m.size) return false;
    for (const [h, e] of a.m) { const o = b.m.get(h); if (!o || !pyEq(e[1], o[1])) return false; }
    return true;
  }
  return false;
}
function seqEq(a, b) { if (a.length !== b.length) return false; for (let i = 0; i < a.length; i++) if (!pyEq(a[i], b[i])) return false; return true; }
function order(a, b, op) {
  if (isNumber(a) && isNumber(b)) {
    const x = toBig(a), y = toBig(b);
    if ((typeof x === 'number' && Number.isNaN(x)) || (typeof y === 'number' && Number.isNaN(y))) return NaN;
    return x < y ? -1 : x > y ? 1 : 0;
  }
  if (typeof a === 'string' && typeof b === 'string') return a < b ? -1 : a > b ? 1 : 0;
  const A = Array.isArray(a) ? a : (a instanceof PyTuple ? a.items : null);
  const B = Array.isArray(b) ? b : (b instanceof PyTuple ? b.items : null);
  if (A && B && Array.isArray(a) === Array.isArray(b)) {
    for (let i = 0; i < A.length && i < B.length; i++) if (!pyEq(A[i], B[i])) return order(A[i], B[i], op);
    return A.length < B.length ? -1 : A.length > B.length ? 1 : 0;
  }
  throw err('TypeError', `'${op}' not supported between instances of '${typeName(a)}' and '${typeName(b)}'`);
}
function contains(c, x) {
  if (typeof c === 'string') {
    if (typeof x !== 'string') throw err('TypeError', `'in <string>' requires string as left operand, not ${typeName(x)}`);
    return c.includes(x);
  }
  if (Array.isArray(c)) return c.some(y => pyEq(x, y));
  if (c instanceof PyTuple) return c.items.some(y => pyEq(x, y));
  if (c instanceof PyRange) {
    if (!isNumber(x)) return false;
    let v = toBig(x);
    if (typeof v === 'number') { if (!Number.isInteger(v)) return false; v = BigInt(v); }
    const { start, stop, step } = c;
    if (step > 0n ? (v < start || v >= stop) : (v > start || v <= stop)) return false;
    return (v - start) % step === 0n;
  }
  if (c instanceof PyDict) return c.m.has(hashKey(x));
  if (c instanceof PyIter) { for (let y = c.next(); y !== DONE; y = c.next()) { tick(); if (pyEq(x, y)) return true; } return false; }
  throw err('TypeError', `argument of type '${typeName(c)}' is not iterable`);
}
function compareOp(op, a, b) {
  switch (op) {
    case '==': return pyEq(a, b);
    case '!=': return !pyEq(a, b);
    case 'in': return contains(b, a);
    case 'not in': return !contains(b, a);
    case 'is': return a === b || (isNumber(a) && isNumber(b) && typeof a === typeof b && a == b); // eslint-disable-line eqeqeq
    case 'is not': return !compareOp('is', a, b);
  }
  const c = order(a, b, op);
  if (Number.isNaN(c)) return false;
  return op === '<' ? c < 0 : op === '<=' ? c <= 0 : op === '>' ? c > 0 : c >= 0;
}
function truthy(v) {
  if (v === null || v === undefined) return false;
  switch (typeof v) {
    case 'boolean': return v;
    case 'bigint': return v !== 0n;
    case 'number': return v !== 0;
    case 'string': return v.length > 0;
  }
  if (Array.isArray(v)) return v.length > 0;
  if (v instanceof PyTuple) return v.items.length > 0;
  if (v instanceof PyDict) return v.m.size > 0;
  if (v instanceof PyRange) return v.length > 0n;
  return true;
}
function hashKey(k) {
  switch (typeof k) {
    case 'bigint': return 'n' + k;
    case 'boolean': return k ? 'n1' : 'n0';
    case 'number': return Number.isInteger(k) ? 'n' + BigInt(k) : 'f' + k;
    case 'string': return 's' + k;
  }
  if (k === null) return 'N';
  if (k instanceof PyTuple) return 't(' + k.items.map(hashKey).join(',') + ')';
  throw err('TypeError', `unhashable type: '${typeName(k)}'`);
}
function dictSet(d, k, v) { d.m.set(hashKey(k), [k, v]); }

// ---------- iteration ----------
function getIter(v) {
  if (Array.isArray(v)) { let i = 0; return () => (i < v.length ? v[i++] : DONE); }
  if (typeof v === 'string') { const a = Array.from(v); let i = 0; return () => (i < a.length ? a[i++] : DONE); }
  if (v instanceof PyTuple) { const a = v.items; let i = 0; return () => (i < a.length ? a[i++] : DONE); }
  if (v instanceof PyRange) {
    let c = v.start; const { stop, step } = v;
    return step > 0n ? () => { if (c < stop) { const r = c; c += step; return r; } return DONE; }
                     : () => { if (c > stop) { const r = c; c += step; return r; } return DONE; };
  }
  if (v instanceof PyIter) return v.next;
  if (v instanceof PyDict) { const ks = [...v.m.values()].map(e => e[0]); let i = 0; return () => (i < ks.length ? ks[i++] : DONE); }
  throw err('TypeError', `'${typeName(v)}' object is not iterable`);
}
function toArray(v) {
  if (Array.isArray(v)) return v.slice();
  if (v instanceof PyTuple) return v.items.slice();
  const next = getIter(v), out = [];
  for (let x = next(); x !== DONE; x = next()) { tick(); out.push(x); }
  return out;
}

// ---------- formatting: format() mini-language, f-strings, % ----------
const SPEC_RE = /^(?:(.)?([<>=^]))?([+\- ])?(#)?(0)?(\d+)?([,_])?(?:\.(\d+))?([bcdeEfFgGnosxX%])?$/;
function groupDigits(s, sep) { return s.replace(/\B(?=(\d{3})+(?!\d))/g, sep); }
function fixed(x, p) {
  if (x >= 1e21) { const ip = BigInt(Math.round(x)).toString(); return p > 0 ? ip + '.' + '0'.repeat(p) : ip; }
  return x.toFixed(Math.min(p, 100));
}
function gFormat(x, p) {
  if (x === 0) return '0';
  const e = x.toExponential(p - 1), exp = parseInt(e.split('e')[1], 10);
  if (exp >= -4 && exp < p) {
    let s = fixed(x, Math.max(0, p - 1 - exp));
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s;
  }
  let [mant, ex] = e.split('e');
  if (mant.includes('.')) mant = mant.replace(/0+$/, '').replace(/\.$/, '');
  return mant + 'e' + expDigits(ex);
}
function formatValue(v, spec) {
  if (!spec) return pyStr(v);
  const m = SPEC_RE.exec(spec);
  if (!m) throw err('ValueError', `Invalid format specifier '${spec}'`);
  let [, fill, align, sign, , zero, width, group, prec, type] = m;
  width = width ? parseInt(width, 10) : 0;
  if (zero && !align) { fill = '0'; align = '='; }
  fill = fill || ' ';
  let body, signStr = '';
  if (typeof v === 'string') {
    if (type && type !== 's') throw err('ValueError', `Unknown format code '${type}' for object of type 'str'`);
    body = prec !== undefined ? v.slice(0, parseInt(prec, 10)) : v;
    align = align || '<';
  } else if (isNumber(v)) {
    align = align || '>';
    const isI = typeof v !== 'number';
    if (!type) type = isI ? 'd' : (prec !== undefined ? 'g' : '');
    if ('dbxXoc'.includes(type)) {
      if (!isI) throw err('ValueError', `Unknown format code '${type}' for object of type 'float'`);
      let x = toBig(v); const neg = x < 0n; x = absBig(x);
      body = type === 'd' ? x.toString() : type === 'b' ? x.toString(2) : type === 'o' ? x.toString(8)
        : type === 'x' ? x.toString(16) : type === 'X' ? x.toString(16).toUpperCase() : String.fromCodePoint(Number(x));
      if (group && type === 'd') body = groupDigits(body, group);
      signStr = neg ? '-' : '';
    } else {
      let x = toFloat(v); const neg = x < 0 || Object.is(x, -0); x = Math.abs(x);
      const p = prec !== undefined ? parseInt(prec, 10) : 6;
      if (!Number.isFinite(x)) body = Number.isNaN(x) ? 'nan' : 'inf';
      else if (type === 'f' || type === 'F') body = fixed(x, p);
      else if (type === '%') body = fixed(x * 100, p) + '%';
      else if (type === 'e' || type === 'E') { const [mt, ex] = x.toExponential(Math.min(p, 100)).split('e'); body = mt + 'e' + expDigits(ex); if (type === 'E') body = body.toUpperCase(); }
      else if (type === 'g' || type === 'G' || type === 'n') body = gFormat(x, Math.max(1, p));
      else body = floatRepr(x);
      if (group) { const [ip, fp] = body.split('.'); body = groupDigits(ip, group) + (fp !== undefined ? '.' + fp : ''); }
      signStr = neg ? '-' : '';
    }
    if (!signStr && sign === '+') signStr = '+';
    else if (!signStr && sign === ' ') signStr = ' ';
    if (align === '=') { const padLen = width - signStr.length - body.length; return signStr + (padLen > 0 ? fill.repeat(padLen) : '') + body; }
    body = signStr + body;
  } else {
    body = pyStr(v); align = align || '<';
  }
  const padLen = width - body.length;
  if (padLen <= 0) return body;
  if (align === '<') return body + fill.repeat(padLen);
  if (align === '^') { const l = Math.floor(padLen / 2); return fill.repeat(l) + body + fill.repeat(padLen - l); }
  return fill.repeat(padLen) + body;
}
function percentFormat(fmt, args) {
  const vals = args instanceof PyTuple ? args.items : [args];
  let i = 0;
  const out = fmt.replace(/%([-+ 0#]*)(\d+)?(?:\.(\d+))?([sdifeEgGrxXoc%])/g, (all, flags, width, prec, type) => {
    if (type === '%') return '%';
    if (i >= vals.length) throw err('TypeError', 'not enough arguments for format string');
    const v = vals[i++];
    let s;
    if (type === 's') s = pyStr(v);
    else if (type === 'r') s = pyRepr(v);
    else {
      if (!isNumber(v)) throw err('TypeError', `%${type} format: a real number is required, not ${typeName(v)}`);
      const t = type === 'i' ? 'd' : type;
      const val = t === 'd' && typeof v === 'number' ? BigInt(Math.trunc(v)) : v;
      s = formatValue(val, (flags.includes('+') ? '+' : '') + (prec !== undefined ? '.' + prec : '') + t);
    }
    const w = width ? parseInt(width, 10) : 0;
    if (s.length >= w) return s;
    if (flags.includes('-')) return s + ' '.repeat(w - s.length);
    if (flags.includes('0') && type !== 's' && type !== 'r') {
      const sg = /^[+-]/.test(s) ? s[0] : '';
      return sg + '0'.repeat(w - s.length) + s.slice(sg.length);
    }
    return ' '.repeat(w - s.length) + s;
  });
  if (i < vals.length) throw err('TypeError', 'not all arguments converted during string formatting');
  return out;
}
