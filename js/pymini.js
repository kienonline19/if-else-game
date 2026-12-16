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


// ===================== Tokenizer =====================
const KEYWORDS = new Set(['False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield']);
const OPS3 = ['**=', '//=', '>>=', '<<=', '...'];
const OPS2 = ['**', '//', '==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '->', '<<', '>>', ':=', '<>'];
const OPS1 = '+-*/%<>=()[]{},:.;@&|^~!';
const NUM_RE = /0[xX][0-9a-fA-F_]+|0[oO][0-7_]+|0[bB][01_]+|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d+)?/y;
const ID_RE = /[A-Za-z_À-￿][A-Za-z0-9_À-￿]*/y;
const AUG_OPS = new Set(['+=', '-=', '*=', '/=', '//=', '%=', '**=', '&=', '|=', '^=', '<<=', '>>=']);
const CMP_OPS = new Set(['<', '>', '==', '>=', '<=', '!=']);

function tokenize(src) {
  src = src.replace(/\r\n?/g, '\n').replace(/\t/g, '    ').replace(/ /g, ' ')
    .replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
  if (!src.endsWith('\n')) src += '\n';
  const toks = [], indents = [0], brackets = [];
  const n = src.length;
  let pos = 0, line = 1, lineStart = true;
  const add = (type, value, ln = line) => toks.push({ type, value, line: ln });
  const syntax = (msg, ln = line) => err('SyntaxError', msg, ln);

  function readString(prefix) {
    const q = src[pos], triple = src.substr(pos, 3) === q + q + q, startLine = line;
    const raw = prefix.includes('r'), isF = prefix.includes('f');
    pos += triple ? 3 : 1;
    let out = '';
    for (;;) {
      if (pos >= n) throw err('SyntaxError', 'unterminated string literal (a closing quote is missing)', startLine);
      const c = src[pos];
      if (triple ? src.substr(pos, 3) === q + q + q : c === q) { pos += triple ? 3 : 1; break; }
      if (c === '\n') {
        if (!triple) throw err('SyntaxError', 'unterminated string literal (a closing quote is missing)', startLine);
        line++;
      }
      if (c === '\\') {
        const d = src[pos + 1];
        pos += 2;
        if (raw) { out += '\\' + (d || ''); if (d === '\n') line++; continue; }
        switch (d) {
          case 'n': out += '\n'; break;
          case 't': out += '\t'; break;
          case 'r': out += '\r'; break;
          case '\\': out += '\\'; break;
          case "'": out += "'"; break;
          case '"': out += '"'; break;
          case '0': out += '\0'; break;
          case 'a': out += '\x07'; break;
          case 'b': out += '\b'; break;
          case '\n': line++; break;
          default: out += '\\' + (d || '');
        }
        continue;
      }
      out += c; pos++;
    }
    add(isF ? 'FSTR' : 'STR', out, startLine);
  }

  while (pos < n) {
    if (lineStart) {
      lineStart = false;
      let col = 0, p = pos;
      while (p < n && src[p] === ' ') { col++; p++; }
      if (p >= n) { pos = p; break; }
      if (src[p] === '\n' || src[p] === '#') {
        while (p < n && src[p] !== '\n') p++;
        pos = p + 1; line++; lineStart = true; continue;
      }
      const top = indents[indents.length - 1];
      if (col > top) { indents.push(col); add('INDENT', col); }
      else if (col < top) {
        while (col < indents[indents.length - 1]) { indents.pop(); add('DEDENT', col); }
        if (col !== indents[indents.length - 1]) throw err('IndentationError', 'unindent does not match any outer indentation level', line);
      }
      pos = p;
      continue;
    }
    const ch = src[pos];
    if (ch === '\n') {
      if (brackets.length === 0) { add('NEWLINE', ''); lineStart = true; }
      pos++; line++;
      continue;
    }
    if (ch === ' ') { pos++; continue; }
    if (ch === '#') { while (pos < n && src[pos] !== '\n') pos++; continue; }
    if (ch === '\\') {
      if (src[pos + 1] === '\n') { pos += 2; line++; continue; }
      throw syntax('unexpected character after line continuation character');
    }
    if ((ch >= '0' && ch <= '9') || (ch === '.' && src[pos + 1] >= '0' && src[pos + 1] <= '9')) {
      NUM_RE.lastIndex = pos;
      const text = NUM_RE.exec(src)[0];
      pos += text.length;
      ID_RE.lastIndex = pos;
      const after = ID_RE.exec(src);
      if (after && after.index === pos && !KEYWORDS.has(after[0]))
        throw syntax(`invalid number '${text}${after[0]}' — did you forget a * between ${text} and ${after[0]}?`);
      const clean = text.replace(/_/g, '');
      if (/^0[xob]/i.test(clean)) add('NUM', BigInt(clean));
      else if (/[.eE]/.test(clean)) add('NUM', parseFloat(clean));
      else {
        if (clean.length > 1 && clean[0] === '0' && /[1-9]/.test(clean)) throw syntax('leading zeros in numbers are not allowed (write 7 instead of 07)');
        add('NUM', BigInt(clean));
      }
      continue;
    }
    if (/[A-Za-z_À-￿]/.test(ch)) {
      ID_RE.lastIndex = pos;
      const word = ID_RE.exec(src)[0];
      const nx = src[pos + word.length];
      if ((nx === '"' || nx === "'") && /^(?:[rRuUbBfF]|[rR][fFbB]|[fFbB][rR])$/.test(word)) {
        pos += word.length;
        readString(word.toLowerCase());
        continue;
      }
      pos += word.length;
      add(KEYWORDS.has(word) ? 'KW' : 'NAME', word);
      continue;
    }
    if (ch === '"' || ch === "'") { readString(''); continue; }
    let op = null;
    const s3 = src.substr(pos, 3), s2 = src.substr(pos, 2);
    if (OPS3.includes(s3)) op = s3; else if (OPS2.includes(s2)) op = s2; else if (OPS1.includes(ch)) op = ch;
    if (!op) throw syntax(`invalid character '${ch}' in your code`);
    if (op === '<>') throw syntax("invalid syntax — use != for 'not equal'");
    if (op === '!') throw syntax("invalid syntax — Python uses 'not' (and != for 'not equal'), not '!'");
    if ('([{'.includes(op)) brackets.push({ ch: op, line });
    else if (')]}'.includes(op)) {
      const open = brackets.pop();
      const want = { ')': '(', ']': '[', '}': '{' }[op];
      if (!open) throw syntax(`unmatched '${op}' — there is no opening bracket for it`);
      if (open.ch !== want) throw syntax(`closing bracket '${op}' does not match opening bracket '${open.ch}'${open.line !== line ? ' on line ' + open.line : ''}`);
    }
    add('OP', op);
    pos += op.length;
  }
  if (brackets.length) { const b = brackets[brackets.length - 1]; throw err('SyntaxError', `'${b.ch}' was never closed`, b.line); }
  const last = toks[toks.length - 1];
  if (last && last.type !== 'NEWLINE' && last.type !== 'DEDENT') add('NEWLINE', '');
  while (indents.length > 1) { indents.pop(); add('DEDENT', 0); }
  add('EOF', '');
  return toks;
}

// ===================== f-strings =====================
function scanTop(s, i, stops) { // find first top-level char in `stops`, skipping brackets and quotes
  let depth = 0, q = null;
  for (; i < s.length; i++) {
    const d = s[i];
    if (q) { if (d === q) q = null; continue; }
    if (d === '"' || d === "'") { q = d; continue; }
    if ('([{'.includes(d)) depth++;
    else if (depth > 0 && ')]}'.includes(d)) depth--;
    else if (depth === 0 && stops(d, i)) return i;
  }
  return -1;
}
function parseFString(text, line) {
  const parts = [];
  let i = 0, lit = '';
  while (i < text.length) {
    const c = text[i];
    if (c === '{') {
      if (text[i + 1] === '{') { lit += '{'; i += 2; continue; }
      const j = scanTop(text, i + 1, d => d === '}');
      if (j < 0) throw err('SyntaxError', "f-string: expecting '}'", line);
      const inner = text.slice(i + 1, j);
      let k = scanTop(inner, 0, (d, at) => d === ':' || (d === '!' && inner[at + 1] !== '='));
      if (k < 0) k = inner.length;
      let exprText = inner.slice(0, k), rest = inner.slice(k), conv = '', spec = '';
      if (rest[0] === '!') { conv = rest[1]; rest = rest.slice(2); }
      if (rest[0] === ':') spec = rest.slice(1);
      let selfDoc = '';
      const mEq = /^(.*[^=!<>])=(\s*)$/s.exec(exprText);
      if (mEq) { selfDoc = exprText; exprText = mEq[1]; if (!conv && !spec) conv = 'r'; }
      if (!exprText.trim()) throw err('SyntaxError', 'f-string: empty expression not allowed', line);
      if (lit || selfDoc) { parts.push(lit + selfDoc); lit = ''; }
      parts.push({ e: parseExpressionText(exprText, line), conv, spec: spec.includes('{') ? parseFString(spec, line) : spec });
      i = j + 1;
    } else if (c === '}') {
      if (text[i + 1] === '}') { lit += '}'; i += 2; continue; }
      throw err('SyntaxError', "f-string: single '}' is not allowed", line);
    } else { lit += c; i++; }
  }
  if (lit) parts.push(lit);
  return parts;
}
function parseExpressionText(text, line) {
  const toks = tokenize('(' + text + ')');
  for (const t of toks) t.line = line;
  const p = new Parser(toks);
  const e = p.parseTestList();
  if (p.tok.type !== 'NEWLINE' && p.tok.type !== 'EOF') throw err('SyntaxError', 'f-string: invalid expression', line);
  return e;
}

// ===================== Parser =====================
class Parser {
  constructor(toks) { this.toks = toks; this.i = 0; this.loops = 0; this.funcs = 0; }
  get tok() { return this.toks[this.i]; }
  peek(k = 1) { return this.toks[Math.min(this.i + k, this.toks.length - 1)]; }
  next() { return this.toks[this.i++]; }
  isOp(v) { const t = this.tok; return t.type === 'OP' && t.value === v; }
  isKw(v) { const t = this.tok; return t.type === 'KW' && t.value === v; }
  eatOp(v) { if (this.isOp(v)) { this.i++; return true; } return false; }
  eatKw(v) { if (this.isKw(v)) { this.i++; return true; } return false; }
  fail(msg, t = this.tok) { return err('SyntaxError', msg, t.line); }
  expectOp(v, msg) { if (!this.eatOp(v)) throw this.fail(msg || `expected '${v}'`); }
  expectName(what = 'a name') {
    const t = this.tok;
    if (t.type === 'NAME') { this.i++; return t.value; }
    if (t.type === 'KW') throw this.fail(`'${t.value}' is a Python keyword, so it can't be used as a name`);
    throw this.fail(`expected ${what} here`);
  }
  describe(t) {
    if (t.type === 'NEWLINE') return 'the end of the line';
    if (t.type === 'EOF') return 'the end of the program';
    if (t.type === 'STR' || t.type === 'FSTR') return 'a string';
    if (t.type === 'NUM') return `the number ${t.value}`;
    return `'${t.value}'`;
  }
  unexpected() {
    const t = this.tok;
    if (t.type === 'INDENT') return err('IndentationError', 'unexpected indent (this line has extra spaces at the start)', t.line);
    if (t.type === 'OP' && t.value === '=') return this.fail("invalid syntax — '=' stores a value; to compare two things use '=='");
    if (t.type === 'NAME' || t.type === 'NUM' || t.type === 'STR' || t.type === 'FSTR')
      return this.fail(`invalid syntax near ${this.describe(t)} — maybe a comma, an operator or a bracket is missing?`);
    return this.fail(`invalid syntax near ${this.describe(t)}`);
  }

  parseProgram() {
    const body = [];
    while (this.tok.type !== 'EOF') {
      if (this.tok.type === 'NEWLINE') { this.i++; continue; }
      body.push(...this.parseStatement());
    }
    return body;
  }
  parseStatement() {
    const t = this.tok;
    if (t.type === 'INDENT') throw err('IndentationError', 'unexpected indent (this line has extra spaces at the start)', t.line);
    if (t.type === 'KW') {
      switch (t.value) {
        case 'if': return [this.parseIf()];
        case 'while': return [this.parseWhile()];
        case 'for': return [this.parseFor()];
        case 'def': return [this.parseDef()];
        case 'elif': case 'else':
          throw this.fail(`'${t.value}' without a matching 'if' — it must line up exactly under its 'if' (same number of spaces)`);
        case 'class': case 'try': case 'with': case 'except': case 'finally': case 'yield': case 'async':
        case 'await': case 'raise': case 'del': case 'assert': case 'nonlocal':
          throw this.fail(`'${t.value}' is not available in this game (it only knows the Python you need for the puzzles)`);
      }
    }
    return this.parseSimpleLine();
  }
  parseSimpleLine() {
    const stmts = [this.parseSmall()];
    while (this.eatOp(';')) {
      if (this.tok.type === 'NEWLINE' || this.tok.type === 'EOF') break;
      stmts.push(this.parseSmall());
    }
    if (this.tok.type === 'NEWLINE') this.i++;
    else if (this.tok.type !== 'EOF') throw this.unexpected();
    return stmts;
  }
  parseSmall() {
    const t = this.tok, line = t.line;
    if (t.type === 'KW') {
      switch (t.value) {
        case 'pass': this.i++; return { k: 'Pass', line };
        case 'break': case 'continue':
          this.i++;
          if (!this.loops) throw this.fail(`'${t.value}' can only be used inside a loop`, t);
          return { k: t.value === 'break' ? 'Break' : 'Continue', line };
        case 'return': {
          this.i++;
          if (!this.funcs) throw this.fail("'return' can only be used inside a function (def)", t);
          const end = this.tok.type === 'NEWLINE' || this.tok.type === 'EOF' || this.isOp(';');
          return { k: 'Return', value: end ? null : this.parseTestList(), line };
        }
        case 'global': {
          this.i++;
          const names = [this.expectName()];
          while (this.eatOp(',')) names.push(this.expectName());
          return { k: 'Global', names, line };
        }
        case 'import': {
          this.i++;
          const names = [];
          do {
            const name = this.expectName('a module name');
            const as = this.eatKw('as') ? this.expectName() : null;
            names.push({ name, as });
          } while (this.eatOp(','));
          return { k: 'Import', names, line };
        }
        case 'from': {
          this.i++;
          const mod = this.expectName('a module name');
          if (!this.eatKw('import')) throw this.fail("expected 'import' (like: from math import sqrt)");
          const names = [];
          if (this.eatOp('*')) names.push({ name: '*', as: null });
          else {
            const paren = this.eatOp('(');
            do {
              if (paren && this.isOp(')')) break;
              const name = this.expectName();
              const as = this.eatKw('as') ? this.expectName() : null;
              names.push({ name, as });
            } while (this.eatOp(','));
            if (paren) this.expectOp(')');
          }
          return { k: 'ImportFrom', mod, names, line };
        }
      }
    }
    if (t.type === 'NAME' && t.value === 'print' && ['STR', 'NAME', 'NUM', 'FSTR'].includes(this.peek().type))
      throw this.fail("Missing parentheses in call to 'print'. Write it like print(...)");
    const first = this.parseTestList();
    if (this.isOp('=')) {
      const targets = [first];
      while (this.eatOp('=')) targets.push(this.parseTestList());
      const value = targets.pop();
      for (const tg of targets) this.checkTarget(tg);
      return { k: 'Assign', targets, value, line };
    }
    const t2 = this.tok;
    if (t2.type === 'OP' && AUG_OPS.has(t2.value)) {
      this.i++;
      this.checkTarget(first, true);
      return { k: 'AugAssign', target: first, op: t2.value.slice(0, -1), value: this.parseTestList(), line };
    }
    if (this.isOp(':')) throw this.fail("unexpected ':' — only lines that start with if, elif, else, while, for or def end with ':'");
    return { k: 'Expr', e: first, line };
  }
  checkTarget(e, aug) {
    if (e.k === 'Name' || e.k === 'Index' || e.k === 'Attr') return;
    if (!aug && (e.k === 'Tuple' || e.k === 'List')) { e.items.forEach(x => this.checkTarget(x)); return; }
    if (e.k === 'Call') throw err('SyntaxError', "can't assign to a function call — did you mean '==' to compare?", e.line);
    if (e.k === 'Const' || e.k === 'Num' || e.k === 'Str' || e.k === 'FStr')
      throw err('SyntaxError', "can't assign to a literal — put the variable name on the LEFT of '=' (like x = 5)", e.line);
    throw err('SyntaxError', "can't assign to this expression — maybe you meant '==' to compare?", e.line);
  }
  expectColon(kw) {
    if (this.eatOp(':')) return;
    if (this.isOp('=')) throw this.fail("invalid syntax — to compare use '==' (a single '=' stores a value)");
    throw this.fail(`expected ':' at the end of the '${kw}' line`);
  }
  parseBlock(kw, headLine) {
    this.expectColon(kw);
    if (this.tok.type === 'NEWLINE') {
      this.i++;
      if (this.tok.type !== 'INDENT')
        throw err('IndentationError', `expected an indented block after '${kw}' on line ${headLine} (add 4 spaces at the start of the next line)`, this.tok.line);
      this.i++;
      const body = [];
      while (this.tok.type !== 'DEDENT' && this.tok.type !== 'EOF') {
        if (this.tok.type === 'NEWLINE') { this.i++; continue; }
        body.push(...this.parseStatement());
      }
      if (this.tok.type === 'DEDENT') this.i++;
      return body;
    }
    return this.parseSimpleLine();
  }
  parseIf() {
    const head = this.next(), line = head.line;
    if (this.isOp(':')) throw this.fail(`the '${head.value}' needs a condition before the ':' (like: ${head.value} x > 0:)`);
    const test = this.parseTest();
    const body = this.parseBlock(head.value, line);
    let orelse = [];
    if (this.isKw('elif')) orelse = [this.parseIf()];
    else if (this.isKw('else')) {
      const l2 = this.next().line;
      if (!this.isOp(':')) throw this.fail("'else' never has a condition — just write 'else:' (use 'elif' if you need a condition)");
      orelse = this.parseBlock('else', l2);
    }
    return { k: 'If', test, body, orelse, line };
  }
  parseLoopBody(kw, line) { this.loops++; try { return this.parseBlock(kw, line); } finally { this.loops--; } }
  parseLoopElse() { if (!this.isKw('else')) return []; const l2 = this.next().line; return this.parseBlock('else', l2); }
  parseWhile() {
    const line = this.next().line;
    const test = this.parseTest();
    const body = this.parseLoopBody('while', line);
    return { k: 'While', test, body, orelse: this.parseLoopElse(), line };
  }
  parseFor() {
    const line = this.next().line;
    const target = this.parseTargetList();
    if (!this.eatKw('in')) throw this.fail("expected 'in' after the loop variable (like: for i in range(5):)");
    const iter = this.parseTestList();
    const body = this.parseLoopBody('for', line);
    return { k: 'For', target, iter, body, orelse: this.parseLoopElse(), line };
  }
  parseTargetList() {
    const items = [this.parseTarget()];
    let comma = false;
    while (this.isOp(',')) { comma = true; this.i++; if (this.isKw('in') || this.isOp('=')) break; items.push(this.parseTarget()); }
    return comma ? { k: 'Tuple', items, line: items[0].line } : items[0];
  }
  parseTarget() {
    if (this.isOp('(') || this.isOp('[')) {
      const close = this.isOp('(') ? ')' : ']', line = this.next().line;
      const inner = this.parseTargetList();
      this.expectOp(close);
      return inner.k === 'Tuple' ? inner : { k: 'Tuple', items: [inner], line };
    }
    const e = this.parseAtomExpr();
    this.checkTarget(e);
    return e;
  }
  parseDef() {
    const line = this.next().line;
    const name = this.expectName('a function name');
    this.expectOp('(', "expected '(' after the function name");
    const params = [];
    let seenDefault = false;
    while (!this.isOp(')')) {
      if (this.isOp('*') || this.isOp('**')) throw this.fail('*args and **kwargs are not available in this game');
      const pname = this.expectName('a parameter name');
      if (this.eatOp(':')) this.parseTest();
      let def = null;
      if (this.eatOp('=')) { def = this.parseTest(); seenDefault = true; }
      else if (seenDefault) throw this.fail('a parameter without a default value cannot follow one with a default value');
      params.push({ name: pname, def });
      if (!this.eatOp(',')) break;
    }
    this.expectOp(')', "expected ')' to close the parameter list");
    if (this.eatOp('->')) this.parseTest();
    const savedLoops = this.loops;
    this.loops = 0; this.funcs++;
    try { return { k: 'Def', name, params, body: this.parseBlock('def', line), line }; }
    finally { this.loops = savedLoops; this.funcs--; }
  }

  // ----- expressions -----
  atExprEnd() {
    const t = this.tok;
    return t.type === 'NEWLINE' || t.type === 'EOF' || (t.type === 'OP' && (')]}=;:'.includes(t.value) || AUG_OPS.has(t.value)));
  }
  parseTestList() {
    const line = this.tok.line;
    const first = this.parseTestStar();
    if (!this.isOp(',')) return first;
    const items = [first];
    while (this.eatOp(',')) { if (this.atExprEnd()) break; items.push(this.parseTestStar()); }
    return { k: 'Tuple', items, line };
  }
  parseTestStar() {
    if (this.isOp('*')) throw this.fail("a '*' can't be used here");
    return this.parseTest();
  }
  parseTest() {
    if (this.isKw('lambda')) return this.parseLambda();
    const line = this.tok.line;
    const e = this.parseOr();
    if (this.isKw('if')) {
      this.i++;
      const test = this.parseOr();
      if (!this.eatKw('else')) throw this.fail("expected 'else' (a one-line if looks like: a if condition else b)");
      return { k: 'IfExp', test, body: e, orelse: this.parseTest(), line };
    }
    return e;
  }
  parseLambda() {
    const line = this.next().line, params = [];
    while (!this.isOp(':')) {
      const name = this.expectName('a parameter name');
      params.push({ name, def: this.eatOp('=') ? this.parseTest() : null });
      if (!this.eatOp(',')) break;
    }
    this.expectOp(':');
    return { k: 'Lambda', params, body: this.parseTest(), line };
  }
  parseOr() {
    let l = this.parseAnd();
    while (this.isKw('or')) { const line = this.next().line; l = { k: 'BoolOp', op: 'or', l, r: this.parseAnd(), line }; }
    return l;
  }
  parseAnd() {
    let l = this.parseNot();
    while (this.isKw('and')) { const line = this.next().line; l = { k: 'BoolOp', op: 'and', l, r: this.parseNot(), line }; }
    return l;
  }
  parseNot() {
    if (this.isKw('not')) { const line = this.next().line; return { k: 'Unary', op: 'not', e: this.parseNot(), line }; }
    return this.parseComparison();
  }
  parseComparison() {
    const line = this.tok.line;
    const first = this.parseBin(0);
    const ops = [], rest = [];
    for (;;) {
      const t = this.tok;
      let op = null;
      if (t.type === 'OP' && CMP_OPS.has(t.value)) { op = t.value; this.i++; }
      else if (t.type === 'OP' && t.value === '=' && this.peek().type === 'OP' && this.peek().value === '<')
        throw this.fail("'=<' is not an operator — write '<=' instead");
      else if (t.type === 'KW' && t.value === 'in') { op = 'in'; this.i++; }
      else if (t.type === 'KW' && t.value === 'not' && this.peek().type === 'KW' && this.peek().value === 'in') { op = 'not in'; this.i += 2; }
      else if (t.type === 'KW' && t.value === 'is') { this.i++; op = this.eatKw('not') ? 'is not' : 'is'; }
      else break;
      ops.push(op);
      rest.push(this.parseBin(0));
    }
    return ops.length ? { k: 'Compare', first, ops, rest, line } : first;
  }
  parseBin(level) { // precedence climbing for | ^ & << >> + - * / // % @
    const LEVELS = [['|'], ['^'], ['&'], ['<<', '>>'], ['+', '-'], ['*', '/', '//', '%', '@']];
    if (level === LEVELS.length) return this.parseFactor();
    let l = this.parseBin(level + 1);
    for (;;) {
      const t = this.tok;
      if (t.type !== 'OP' || !LEVELS[level].includes(t.value)) return l;
      this.i++;
      if (t.value === '@') throw this.fail("'@' is not supported here");
      l = { k: 'BinOp', op: t.value, l, r: this.parseBin(level + 1), line: t.line };
    }
  }
  parseFactor() {
    if (this.isOp('-') || this.isOp('+') || this.isOp('~')) {
      const t = this.next(), e = this.parseFactor();
      if (t.value === '-' && e.k === 'Num') return { k: 'Num', v: -e.v, line: t.line };
      return { k: 'Unary', op: t.value, e, line: t.line };
    }
    return this.parsePower();
  }
  parsePower() {
    const base = this.parseAtomExpr();
    if (this.isOp('**')) { const t = this.next(); return { k: 'BinOp', op: '**', l: base, r: this.parseFactor(), line: t.line }; }
    return base;
  }
  parseAtomExpr() {
    let e = this.parseAtom();
    for (;;) {
      const t = this.tok;
      if (t.type !== 'OP') break;
      if (t.value === '(') { this.i++; e = this.parseCall(e, t.line); }
      else if (t.value === '[') { this.i++; e = { k: 'Index', obj: e, idx: this.parseSubscript(), line: t.line }; this.expectOp(']', "expected ']'"); }
      else if (t.value === '.') { this.i++; e = { k: 'Attr', obj: e, name: this.expectName('a name after the dot'), line: t.line }; }
      else break;
    }
    return e;
  }
  parseCall(fn, line) {
    const args = [], kwargs = [];
    while (!this.isOp(')')) {
      if (this.eatOp('*')) args.push({ star: true, e: this.parseTest() });
      else if (this.isOp('**')) throw this.fail('**kwargs is not available in this game');
      else if (this.tok.type === 'NAME' && this.peek().type === 'OP' && this.peek().value === '=') {
        const name = this.next().value; this.i++;
        kwargs.push({ name, e: this.parseTest() });
      } else {
        if (kwargs.length) throw this.fail('a positional argument cannot come after a keyword argument');
        let e = this.parseTest();
        if (this.isKw('for')) e = this.parseComprehension(e, 'gen');
        args.push({ e });
      }
      if (!this.eatOp(',')) break;
    }
    if (!this.isOp(')')) {
      if (this.isOp('=')) throw this.fail("invalid syntax — use '==' to compare inside brackets");
      throw this.fail("expected ')' — did you forget a comma between the values, or a closing bracket?");
    }
    this.i++;
    return { k: 'Call', fn, args, kwargs, line };
  }
  parseSubscript() {
    let lo = null, hi = null, step = null;
    if (!this.isOp(':')) { lo = this.parseTest(); if (!this.isOp(':')) return lo; }
    this.i++;
    if (!this.isOp(']') && !this.isOp(':')) hi = this.parseTest();
    if (this.eatOp(':') && !this.isOp(']')) step = this.parseTest();
    return { k: 'Slice', lo, hi, step };
  }
  parseComprehension(elt, kind) {
    const gens = [];
    while (this.isKw('for')) {
      this.i++;
      const target = this.parseTargetList();
      if (!this.eatKw('in')) throw this.fail("expected 'in'");
      const iter = this.parseOr(), ifs = [];
      while (this.isKw('if')) { this.i++; ifs.push(this.parseOr()); }
      gens.push({ target, iter, ifs });
    }
    return { k: 'Comp', kind, elt, gens, line: elt.line };
  }
  parseAtom() {
    const t = this.tok, line = t.line;
    switch (t.type) {
      case 'NUM': this.i++; return { k: 'Num', v: t.value, line };
      case 'NAME': this.i++; return { k: 'Name', id: t.value, line };
      case 'STR': case 'FSTR': {
        const parts = []; let hasF = false;
        while (this.tok.type === 'STR' || this.tok.type === 'FSTR') {
          const s = this.next();
          if (s.type === 'STR') parts.push(s.value);
          else { hasF = true; parts.push(...parseFString(s.value, s.line)); }
        }
        return hasF ? { k: 'FStr', parts, line } : { k: 'Str', v: parts.join(''), line };
      }
      case 'KW':
        if (t.value === 'True' || t.value === 'False' || t.value === 'None') {
          this.i++;
          return { k: 'Const', v: t.value === 'None' ? null : t.value === 'True', line };
        }
        if (t.value === 'else' || t.value === 'elif') throw this.fail(`'${t.value}' must start its own line`);
        throw this.fail(`'${t.value}' can't be used here`);
      case 'OP':
        if (t.value === '(') {
          this.i++;
          if (this.eatOp(')')) return { k: 'Tuple', items: [], line };
          const first = this.parseTest();
          if (this.isKw('for')) { const c = this.parseComprehension(first, 'gen'); this.expectOp(')'); return c; }
          if (this.eatOp(')')) return first;
          const items = [first];
          while (this.eatOp(',')) { if (this.isOp(')')) break; items.push(this.parseTest()); }
          this.expectOp(')', "expected ')' — did you forget a comma or a closing bracket?");
          return { k: 'Tuple', items, line };
        }
        if (t.value === '[') {
          this.i++;
          if (this.eatOp(']')) return { k: 'List', items: [], line };
          const first = this.parseTest();
          if (this.isKw('for')) { const c = this.parseComprehension(first, 'list'); this.expectOp(']'); return c; }
          const items = [first];
          while (this.eatOp(',')) { if (this.isOp(']')) break; items.push(this.parseTest()); }
          this.expectOp(']', "expected ']' — did you forget a comma between list items?");
          return { k: 'List', items, line };
        }
        if (t.value === '{') {
          this.i++;
          const keys = [], vals = [];
          if (this.eatOp('}')) return { k: 'Dict', keys, vals, line };
          do {
            if (this.isOp('}')) break;
            keys.push(this.parseTest());
            if (!this.isOp(':')) throw this.fail('sets are not available in this game — use a list [ ] instead');
            this.i++;
            vals.push(this.parseTest());
            if (this.isKw('for')) throw this.fail('dict comprehensions are not available in this game');
          } while (this.eatOp(','));
          this.expectOp('}');
          return { k: 'Dict', keys, vals, line };
        }
        if (t.value === '=') throw this.fail("invalid syntax — unexpected '='. To compare, use '=='");
        break;
      case 'NEWLINE': case 'EOF':
        throw this.fail('invalid syntax — the line ended, but something is missing at the end');
      case 'INDENT':
        throw err('IndentationError', 'unexpected indent', line);
    }
    throw this.unexpected();
  }
}


// ===================== Evaluator =====================
const BRK = 1, CNT = 2, RET = 3;

function write(s) {
  CTX.outLen += s.length;
  if (CTX.outLen > 200000) throw new OutputLimit();
  CTX.out.push(s);
}
function editDistance(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1].toLowerCase() === b[j - 1].toLowerCase() ? 0 : 1));
  return d[a.length][b.length];
}
const SPECIAL_NAMES = { true: 'True', false: 'False', none: 'None', null: 'None', TRUE: 'True', FALSE: 'False', NONE: 'None', Print: 'print', PRINT: 'print', Input: 'input', INPUT: 'input', Int: 'int', INT: 'int', elseif: 'elif', elsif: 'elif' };
function nameError(name, env, line) {
  let msg = `name '${name}' is not defined`;
  if (SPECIAL_NAMES[name]) msg += `. Did you mean '${SPECIAL_NAMES[name]}'?`;
  else {
    const cands = new Set([...Object.keys(CTX.globals), ...Object.keys(BUILTINS)]);
    for (let v = env.vars; v && v !== CTX.globals; v = Object.getPrototypeOf(v)) for (const k of Object.keys(v)) cands.add(k);
    let best = null, bd = name.length > 3 ? 3 : 2;
    for (const c of cands) { if (c.startsWith('__')) continue; const dd = editDistance(name, c); if (dd < bd) { bd = dd; best = c; } }
    if (best) msg += `. Did you mean '${best}'?`;
  }
  return err('NameError', msg, line);
}
function lookup(name, env, line) {
  let v = env.vars[name];
  if (v !== undefined) return v;
  if (env.vars !== CTX.globals) { v = CTX.globals[name]; if (v !== undefined) return v; }
  v = BUILTINS[name];
  if (v !== undefined) return v;
  throw nameError(name, env, line);
}
function setVar(env, name, v) {
  if (env.globalsDecl && env.globalsDecl.has(name)) CTX.globals[name] = v;
  else env.vars[name] = v;
}
const evalOpt = (e, env) => (e ? evalExpr(e, env) : null);

function evalExpr(e, env) {
  switch (e.k) {
    case 'Num': case 'Str': case 'Const': return e.v;
    case 'Name': return lookup(e.id, env, e.line);
    case 'BinOp': return binop(e.op, evalExpr(e.l, env), evalExpr(e.r, env));
    case 'Unary': {
      const v = evalExpr(e.e, env);
      if (e.op === 'not') return !truthy(v);
      if (e.op === '-') {
        if (typeof v === 'bigint' || typeof v === 'number') return -v;
        if (typeof v === 'boolean') return v ? -1n : 0n;
      } else if (e.op === '+') {
        if (isNumber(v)) return toBig(v);
      } else if (isIntLike(v)) return ~toBig(v);
      throw err('TypeError', `bad operand type for unary ${e.op}: '${typeName(v)}'`);
    }
    case 'BoolOp': {
      const l = evalExpr(e.l, env);
      if (e.op === 'and') return truthy(l) ? evalExpr(e.r, env) : l;
      return truthy(l) ? l : evalExpr(e.r, env);
    }
    case 'Compare': {
      let left = evalExpr(e.first, env);
      for (let i = 0; i < e.ops.length; i++) {
        const right = evalExpr(e.rest[i], env);
        if (!compareOp(e.ops[i], left, right)) return false;
        left = right;
      }
      return true;
    }
    case 'IfExp': return truthy(evalExpr(e.test, env)) ? evalExpr(e.body, env) : evalExpr(e.orelse, env);
    case 'List': return e.items.map(x => evalExpr(x, env));
    case 'Tuple': return new PyTuple(e.items.map(x => evalExpr(x, env)));
    case 'Dict': {
      const d = new PyDict();
      for (let i = 0; i < e.keys.length; i++) dictSet(d, evalExpr(e.keys[i], env), evalExpr(e.vals[i], env));
      return d;
    }
    case 'FStr': return evalFStr(e.parts, env);
    case 'Index': {
      const obj = evalExpr(e.obj, env);
      if (e.idx.k === 'Slice') return getSlice(obj, evalOpt(e.idx.lo, env), evalOpt(e.idx.hi, env), evalOpt(e.idx.step, env));
      return getItem(obj, evalExpr(e.idx, env));
    }
    case 'Attr': return getAttr(evalExpr(e.obj, env), e.name);
    case 'Call': {
      const fn = evalExpr(e.fn, env), args = [];
      for (const a of e.args) { if (a.star) args.push(...toArray(evalExpr(a.e, env))); else args.push(evalExpr(a.e, env)); }
      let kw = null;
      if (e.kwargs.length) { kw = Object.create(null); for (const k of e.kwargs) kw[k.name] = evalExpr(k.e, env); }
      return callValue(fn, args, kw);
    }
    case 'Comp': {
      const out = [];
      compLoop(e, 0, { vars: Object.create(env.vars), globalsDecl: null, isFunc: env.isFunc }, out);
      if (e.kind === 'list') return out;
      let i = 0;
      return new PyIter(() => (i < out.length ? out[i++] : DONE), 'generator');
    }
    case 'Lambda': return makeFunc('<lambda>', e.params, [{ k: 'Return', value: e.body, line: e.line }], env);
  }
  throw err('SyntaxError', 'unsupported expression', e.line);
}
function evalFStr(parts, env) {
  let s = '';
  for (const p of parts) {
    if (typeof p === 'string') { s += p; continue; }
    let v = evalExpr(p.e, env);
    if (p.conv === 'r') v = pyRepr(v); else if (p.conv === 's') v = pyStr(v);
    s += formatValue(v, typeof p.spec === 'string' ? p.spec : evalFStr(p.spec, env));
  }
  return s;
}
function compLoop(e, gi, env, out) {
  if (gi === e.gens.length) { out.push(evalExpr(e.elt, env)); return; }
  const g = e.gens[gi];
  const next = getIter(evalExpr(g.iter, env));
  outer: for (let x = next(); x !== DONE; x = next()) {
    tick();
    assignTarget(g.target, x, env);
    for (const c of g.ifs) if (!truthy(evalExpr(c, env))) continue outer;
    compLoop(e, gi + 1, env, out);
  }
}
function unpack(v, n) {
  let arr;
  if (Array.isArray(v)) arr = v;
  else if (v instanceof PyTuple) arr = v.items;
  else if (isNumber(v) || v === null) throw err('TypeError', `cannot unpack non-iterable ${typeName(v)} object`);
  else arr = toArray(v);
  if (arr.length > n) throw err('ValueError', `too many values to unpack (expected ${n}, got ${arr.length})`);
  if (arr.length < n) throw err('ValueError', `not enough values to unpack (expected ${n}, got ${arr.length})`);
  return arr;
}
function assignTarget(t, v, env) {
  switch (t.k) {
    case 'Name': setVar(env, t.id, v); return;
    case 'Tuple': case 'List': {
      const vals = unpack(v, t.items.length);
      for (let i = 0; i < t.items.length; i++) assignTarget(t.items[i], vals[i], env);
      return;
    }
    case 'Index': {
      const obj = evalExpr(t.obj, env);
      if (t.idx.k === 'Slice') throw err('TypeError', 'slice assignment is not available in this game');
      setItem(obj, evalExpr(t.idx, env), v);
      return;
    }
    case 'Attr': throw err('AttributeError', `can't set attribute '${t.name}'`);
  }
  throw err('SyntaxError', 'cannot assign here', t.line);
}
function augOp(op, cur, v) {
  if (op === '+' && Array.isArray(cur)) { for (const x of toArray(v)) cur.push(x); return cur; }
  return binop(op, cur, v);
}

function execBlock(body, env) {
  for (let i = 0; i < body.length; i++) {
    const r = execStmt(body[i], env);
    if (r !== 0) return r;
  }
  return 0;
}
function execStmt(s, env) {
  tick();
  CTX.line = s.line;
  switch (s.k) {
    case 'Expr': evalExpr(s.e, env); return 0;
    case 'Assign': { const v = evalExpr(s.value, env); for (const t of s.targets) assignTarget(t, v, env); return 0; }
    case 'AugAssign': {
      const t = s.target;
      if (t.k === 'Name') { const cur = lookup(t.id, env, s.line); setVar(env, t.id, augOp(s.op, cur, evalExpr(s.value, env))); }
      else if (t.k === 'Index' && t.idx.k !== 'Slice') {
        const obj = evalExpr(t.obj, env), key = evalExpr(t.idx, env);
        setItem(obj, key, augOp(s.op, getItem(obj, key), evalExpr(s.value, env)));
      } else throw err('SyntaxError', "can't use this kind of assignment here", s.line);
      return 0;
    }
    case 'If': return truthy(evalExpr(s.test, env)) ? execBlock(s.body, env) : execBlock(s.orelse, env);
    case 'While':
      while (truthy(evalExpr(s.test, env))) {
        const r = execBlock(s.body, env);
        if (r === BRK) return 0;
        if (r === RET) return RET;
        CTX.line = s.line;
      }
      return execBlock(s.orelse, env);
    case 'For': {
      const next = getIter(evalExpr(s.iter, env));
      for (let x = next(); x !== DONE; x = next()) {
        assignTarget(s.target, x, env);
        const r = execBlock(s.body, env);
        if (r === BRK) return 0;
        if (r === RET) return RET;
        tick();
      }
      return execBlock(s.orelse, env);
    }
    case 'Break': return BRK;
    case 'Continue': return CNT;
    case 'Pass': return 0;
    case 'Return': env.ret = s.value ? evalExpr(s.value, env) : null; return RET;
    case 'Def': setVar(env, s.name, makeFunc(s.name, s.params, s.body, env)); return 0;
    case 'Global': if (env.globalsDecl) for (const nm of s.names) env.globalsDecl.add(nm); return 0;
    case 'Import': for (const { name, as } of s.names) setVar(env, as || name, getModule(name)); return 0;
    case 'ImportFrom': {
      const m = getModule(s.mod);
      for (const { name, as } of s.names) {
        if (name === '*') { for (const key in m.attrs) setVar(env, key, m.attrs[key]); continue; }
        if (!(name in m.attrs)) throw err('ImportError', `cannot import name '${name}' from '${s.mod}'`);
        setVar(env, as || name, m.attrs[name]);
      }
      return 0;
    }
  }
  throw err('SyntaxError', 'unsupported statement', s.line);
}

function makeFunc(name, params, body, env) {
  const defaults = params.map(p => (p.def ? evalExpr(p.def, env) : undefined));
  return new PyFunc(name, params.map(p => p.name), defaults, body, env.isFunc ? env.vars : null);
}
const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
function callFunc(f, args, kw) {
  const n = f.params.length;
  if (args.length > n) throw err('TypeError', `${f.name}() takes ${n} positional argument${n === 1 ? '' : 's'} but ${args.length} ${args.length === 1 ? 'was' : 'were'} given`);
  const vars = Object.create(f.closure || null);
  for (let i = 0; i < args.length; i++) vars[f.params[i]] = args[i];
  if (kw) for (const k in kw) {
    if (!f.params.includes(k)) throw err('TypeError', `${f.name}() got an unexpected keyword argument '${k}'`);
    if (own(vars, k)) throw err('TypeError', `${f.name}() got multiple values for argument '${k}'`);
    vars[k] = kw[k];
  }
  const missing = [];
  for (let i = 0; i < n; i++) {
    const p = f.params[i];
    if (!own(vars, p)) { if (f.defaults[i] !== undefined) vars[p] = f.defaults[i]; else missing.push(`'${p}'`); }
  }
  if (missing.length) throw err('TypeError', `${f.name}() missing ${missing.length} required positional argument${missing.length > 1 ? 's' : ''}: ${missing.join(' and ')}`);
  if (++CTX.depth > 200) { CTX.depth--; throw err('RecursionError', 'maximum recursion depth exceeded'); }
  const env = { vars, globalsDecl: new Set(), isFunc: true, ret: null };
  const savedLine = CTX.line;
  try {
    return execBlock(f.body, env) === RET ? env.ret : null;
  } catch (x) {
    if (x instanceof PyError && !x.line) x.line = CTX.line;
    throw x;
  } finally { CTX.depth--; CTX.line = savedLine; }
}
function callValue(fn, args, kw) {
  if (fn instanceof PyBuiltin || fn instanceof PyBound) return fn.fn(args, kw);
  if (fn instanceof PyFunc) return callFunc(fn, args, kw);
  throw err('TypeError', `'${typeName(fn)}' object is not callable`);
}

// ---------- items, slices, attributes ----------
function seqOf(obj) { return Array.isArray(obj) ? obj : obj instanceof PyTuple ? obj.items : null; }
function normIndex(key, len, what) {
  if (!isIntLike(key)) throw err('TypeError', `${what} indices must be integers or slices, not ${typeName(key)}`);
  let i = toBig(key);
  if (i < 0n) i += BigInt(len);
  if (i < 0n || i >= BigInt(len)) throw err('IndexError', `${what} index out of range`);
  return Number(i);
}
function getItem(obj, key) {
  const seq = seqOf(obj);
  if (seq) return seq[normIndex(key, seq.length, typeName(obj))];
  if (typeof obj === 'string') return obj[normIndex(key, obj.length, 'string')];
  if (obj instanceof PyDict) {
    const e = obj.m.get(hashKey(key));
    if (!e) throw err('KeyError', pyRepr(key));
    return e[1];
  }
  if (obj instanceof PyRange) { const i = normIndex(key, Number(obj.length), 'range object'); return obj.start + obj.step * BigInt(i); }
  throw err('TypeError', `'${typeName(obj)}' object is not subscriptable`);
}
function setItem(obj, key, v) {
  if (Array.isArray(obj)) { obj[normIndex(key, obj.length, 'list assignment')] = v; return; }
  if (obj instanceof PyDict) { dictSet(obj, key, v); return; }
  throw err('TypeError', `'${typeName(obj)}' object does not support item assignment`);
}
function sliceIdx(v, len, lo, hi) {
  if (!isIntLike(v)) throw err('TypeError', 'slice indices must be integers or None');
  let i = Number(toBig(v));
  if (i < 0) { i += len; if (i < lo) i = lo; } else if (i > hi) i = hi;
  return i;
}
function getSlice(obj, lo, hi, step) {
  let seq = seqOf(obj);
  if (!seq && typeof obj === 'string') seq = obj;
  if (!seq && obj instanceof PyRange) seq = toArray(obj);
  if (!seq) throw err('TypeError', `'${typeName(obj)}' object is not subscriptable`);
  const len = seq.length;
  const st = step === null ? 1 : Number(toBig(step));
  if (st === 0) throw err('ValueError', 'slice step cannot be zero');
  let a, b;
  if (st > 0) { a = lo === null ? 0 : sliceIdx(lo, len, 0, len); b = hi === null ? len : sliceIdx(hi, len, 0, len); }
  else { a = lo === null ? len - 1 : sliceIdx(lo, len, -1, len - 1); b = hi === null ? -1 : sliceIdx(hi, len, -1, len - 1); }
  const out = [];
  for (let i = a; st > 0 ? i < b : i > b; i += st) out.push(seq[i]);
  if (typeof obj === 'string') return out.join('');
  return obj instanceof PyTuple ? new PyTuple(out) : out;
}
function getAttr(obj, name) {
  if (obj instanceof PyModule) {
    if (name in obj.attrs) return obj.attrs[name];
    throw err('AttributeError', `module '${obj.name}' has no attribute '${name}'`);
  }
  const table = typeof obj === 'string' ? STR_M : Array.isArray(obj) ? LIST_M : obj instanceof PyDict ? DICT_M
    : obj instanceof PyTuple ? TUPLE_M : typeof obj === 'number' ? FLOAT_M : isIntLike(obj) ? INT_M : null;
  if (table && own(table, name)) { const m = table[name]; return new PyBound(obj, name, (args, kw) => m(obj, args, kw || {})); }
  throw err('AttributeError', `'${typeName(obj)}' object has no attribute '${name}'`);
}

// ---------- string / list / dict methods ----------
const reqStr = (v, what) => { if (typeof v !== 'string') throw err('TypeError', `${what} must be str, not ${typeName(v)}`); return v; };
const argInt = (v, what) => { if (!isIntLike(v)) throw err('TypeError', `'${typeName(v)}' object cannot be interpreted as an integer${what ? ' (' + what + ')' : ''}`); return Number(toBig(v)); };
const WS = ' \t\n\r\x0b\x0c';
function stripChars(s, chars, left, right) {
  const set = chars === null || chars === undefined ? WS : reqStr(chars, 'strip arg');
  let a = 0, b = s.length;
  if (left) while (a < b && set.includes(s[a])) a++;
  if (right) while (b > a && set.includes(s[b - 1])) b--;
  return s.slice(a, b);
}
function splitStr(s, sep, maxsplit) {
  const max = maxsplit === undefined || maxsplit === null ? -1 : argInt(maxsplit);
  if (sep === null || sep === undefined) {
    const out = []; let i = 0;
    while (i < s.length) {
      while (i < s.length && WS.includes(s[i])) i++;
      if (i >= s.length) break;
      if (max >= 0 && out.length === max) { out.push(stripChars(s.slice(i), null, false, true)); break; }
      let j = i; while (j < s.length && !WS.includes(s[j])) j++;
      out.push(s.slice(i, j)); i = j;
    }
    return out;
  }
  reqStr(sep, 'separator');
  if (sep === '') throw err('ValueError', 'empty separator');
  const parts = s.split(sep);
  if (max >= 0 && parts.length > max + 1) return parts.slice(0, max).concat([parts.slice(max).join(sep)]);
  return parts;
}
function strFormat(fmt, args, kw) {
  let auto = 0;
  return fmt.replace(/\{\{|\}\}|\{([^{}]*)\}/g, (m, field) => {
    if (m === '{{') return '{';
    if (m === '}}') return '}';
    let spec = '', conv = '', name = field;
    const ci = field.indexOf(':'); if (ci >= 0) { spec = field.slice(ci + 1); name = field.slice(0, ci); }
    const bi = name.indexOf('!'); if (bi >= 0) { conv = name[bi + 1]; name = name.slice(0, bi); }
    let v;
    if (name === '') { if (auto >= args.length) throw err('IndexError', 'Replacement index out of range for positional args tuple'); v = args[auto++]; }
    else if (/^\d+$/.test(name)) { const i = +name; if (i >= args.length) throw err('IndexError', 'Replacement index out of range for positional args tuple'); v = args[i]; }
    else { if (!(name in kw)) throw err('KeyError', strRepr(name)); v = kw[name]; }
    if (conv === 'r') v = pyRepr(v);
    return formatValue(v, spec);
  });
}
const STR_M = {
  split: (s, a, kw) => splitStr(s, a.length > 0 ? a[0] : kw.sep, a.length > 1 ? a[1] : kw.maxsplit),
  rsplit: (s, a, kw) => splitStr(s, a.length > 0 ? a[0] : kw.sep, a.length > 1 ? a[1] : kw.maxsplit),
  splitlines: s => s.split(/\r?\n/).filter((x, i, arr) => i < arr.length - 1 || x !== ''),
  strip: (s, a) => stripChars(s, a[0], true, true),
  lstrip: (s, a) => stripChars(s, a[0], true, false),
  rstrip: (s, a) => stripChars(s, a[0], false, true),
  lower: s => s.toLowerCase(),
  upper: s => s.toUpperCase(),
  title: s => s.toLowerCase().replace(/(^|[^a-zA-Z])([a-z])/g, (m, p, c) => p + c.toUpperCase()),
  capitalize: s => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase(),
  swapcase: s => [...s].map(c => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())).join(''),
  isdigit: s => /^[0-9]+$/.test(s),
  isnumeric: s => /^[0-9]+$/.test(s),
  isdecimal: s => /^[0-9]+$/.test(s),
  isalpha: s => /^[A-Za-zÀ-￿]+$/.test(s),
  isalnum: s => /^[A-Za-z0-9À-￿]+$/.test(s),
  isspace: s => /^\s+$/.test(s),
  isupper: s => /[A-Z]/.test(s) && s === s.toUpperCase(),
  islower: s => /[a-z]/.test(s) && s === s.toLowerCase(),
  startswith: (s, a) => (a[0] instanceof PyTuple ? a[0].items : [a[0]]).some(p => s.startsWith(reqStr(p, 'prefix'))),
  endswith: (s, a) => (a[0] instanceof PyTuple ? a[0].items : [a[0]]).some(p => s.endsWith(reqStr(p, 'suffix'))),
  replace: (s, a) => {
    const old = reqStr(a[0], 'old'), nw = reqStr(a[1], 'new');
    let cnt = a.length > 2 ? argInt(a[2]) : -1;
    if (cnt < 0) return s.split(old).join(nw);
    const parts = s.split(old);
    if (parts.length - 1 <= cnt) return parts.join(nw);
    return parts.slice(0, cnt + 1).join(nw) + old + parts.slice(cnt + 1).join(old);
  },
  find: (s, a) => BigInt(s.indexOf(reqStr(a[0], 'sub'), a.length > 1 ? argInt(a[1]) : 0)),
  rfind: (s, a) => BigInt(s.lastIndexOf(reqStr(a[0], 'sub'))),
  index: (s, a) => { const i = s.indexOf(reqStr(a[0], 'sub'), a.length > 1 ? argInt(a[1]) : 0); if (i < 0) throw err('ValueError', 'substring not found'); return BigInt(i); },
  count: (s, a) => { const sub = reqStr(a[0], 'sub'); if (sub === '') return BigInt(s.length + 1); return BigInt(s.split(sub).length - 1); },
  join: (s, a) => toArray(a[0]).map((x, i) => { if (typeof x !== 'string') throw err('TypeError', `sequence item ${i}: expected str instance, ${typeName(x)} found`); return x; }).join(s),
  zfill: (s, a) => { const w = argInt(a[0]); if (s.length >= w) return s; const sg = /^[+-]/.test(s) ? s[0] : ''; return sg + '0'.repeat(w - s.length) + s.slice(sg.length); },
  rjust: (s, a) => { const w = argInt(a[0]), f = a.length > 1 ? a[1] : ' '; return s.length >= w ? s : f.repeat(w - s.length) + s; },
  ljust: (s, a) => { const w = argInt(a[0]), f = a.length > 1 ? a[1] : ' '; return s.length >= w ? s : s + f.repeat(w - s.length); },
  center: (s, a) => formatValue(s, (a.length > 1 ? a[1] : ' ') + '^' + argInt(a[0])),
  format: (s, a, kw) => strFormat(s, a, kw),
};
const LIST_M = {
  append: (l, a) => { if (a.length !== 1) throw err('TypeError', `list.append() takes exactly one argument (${a.length} given)`); l.push(a[0]); return null; },
  extend: (l, a) => { for (const x of toArray(a[0])) l.push(x); return null; },
  insert: (l, a) => { let i = argInt(a[0]); if (i < 0) i = Math.max(0, i + l.length); l.splice(Math.min(i, l.length), 0, a[1]); return null; },
  pop: (l, a) => { if (!l.length) throw err('IndexError', 'pop from empty list'); const i = a.length ? normIndex(a[0], l.length, 'pop') : l.length - 1; return l.splice(i, 1)[0]; },
  remove: (l, a) => { const i = l.findIndex(x => pyEq(x, a[0])); if (i < 0) throw err('ValueError', 'list.remove(x): x not in list'); l.splice(i, 1); return null; },
  index: (l, a) => { const i = l.findIndex(x => pyEq(x, a[0])); if (i < 0) throw err('ValueError', `${pyRepr(a[0])} is not in list`); return BigInt(i); },
  count: (l, a) => BigInt(l.filter(x => pyEq(x, a[0])).length),
  sort: (l, a, kw) => { const s = sortValues(l, kw.key, kw.reverse); for (let i = 0; i < s.length; i++) l[i] = s[i]; return null; },
  reverse: l => { l.reverse(); return null; },
  clear: l => { l.length = 0; return null; },
  copy: l => l.slice(),
};
const TUPLE_M = {
  index: (t, a) => LIST_M.index(t.items, a),
  count: (t, a) => LIST_M.count(t.items, a),
};
const DICT_M = {
  get: (d, a) => { const e = d.m.get(hashKey(a[0])); return e ? e[1] : (a.length > 1 ? a[1] : null); },
  keys: d => [...d.m.values()].map(e => e[0]),
  values: d => [...d.m.values()].map(e => e[1]),
  items: d => [...d.m.values()].map(e => new PyTuple([e[0], e[1]])),
  pop: (d, a) => { const h = hashKey(a[0]), e = d.m.get(h); if (!e) { if (a.length > 1) return a[1]; throw err('KeyError', pyRepr(a[0])); } d.m.delete(h); return e[1]; },
  setdefault: (d, a) => { const h = hashKey(a[0]); if (!d.m.has(h)) d.m.set(h, [a[0], a.length > 1 ? a[1] : null]); return d.m.get(h)[1]; },
  update: (d, a) => { if (a[0] instanceof PyDict) for (const [h, e] of a[0].m) d.m.set(h, e); return null; },
  clear: d => { d.m.clear(); return null; },
  copy: d => { const c = new PyDict(); for (const [h, e] of d.m) c.m.set(h, e.slice()); return c; },
};
const INT_M = { bit_length: v => BigInt(toBig(v) === 0n ? 0 : absBig(toBig(v)).toString(2).length) };
const FLOAT_M = { is_integer: v => Number.isInteger(v) };
function sortValues(arr, key, reverse) {
  const keyed = arr.map(x => [key && key !== null ? callValue(key, [x]) : x, x]);
  const rev = truthy(reverse === undefined ? false : reverse);
  keyed.sort((p, q) => { const c = order(p[0], q[0], '<'); return rev ? -c : c; });
  return keyed.map(p => p[1]);
}


// ===================== Built-in functions & modules =====================
const BUILTINS = Object.create(null);
function bi(name, fn, isType) { BUILTINS[name] = new PyBuiltin(name, fn, isType); }
function arity(name, a, min, max = min) {
  if (a.length >= min && a.length <= max) return;
  if (min === max) throw err('TypeError', `${name}() takes exactly ${min === 1 ? 'one argument' : min + ' arguments'} (${a.length} given)`);
  if (a.length < min) throw err('TypeError', `${name}() takes at least ${min} argument${min > 1 ? 's' : ''} (${a.length} given)`);
  throw err('TypeError', `${name}() takes at most ${max} argument${max > 1 ? 's' : ''} (${a.length} given)`);
}
function parseIntStr(s, base) {
  const t = s.trim().replace(/_/g, '');
  const bad = () => err('ValueError', `invalid literal for int() with base ${base}: ${strRepr(s)}`);
  if (base === 10) { if (!/^[+-]?\d+$/.test(t)) throw bad(); return BigInt(t); }
  if (base < 2 || base > 36) throw err('ValueError', 'int() base must be >= 2 and <= 36');
  let u = t.toLowerCase(), neg = false;
  if (u[0] === '+' || u[0] === '-') { neg = u[0] === '-'; u = u.slice(1); }
  const pre = { 16: '0x', 8: '0o', 2: '0b' }[base];
  if (pre && u.startsWith(pre)) u = u.slice(2);
  if (!u) throw bad();
  let r = 0n;
  for (const ch of u) { const d = parseInt(ch, 36); if (Number.isNaN(d) || d >= base) throw bad(); r = r * BigInt(base) + BigInt(d); }
  return neg ? -r : r;
}
bi('print', (a, kw) => {
  let sep = ' ', end = '\n';
  if (kw) for (const k in kw) {
    const v = kw[k];
    if (k === 'sep' || k === 'end') {
      if (v !== null && typeof v !== 'string') throw err('TypeError', `${k} must be None or a string, not ${typeName(v)}`);
      if (k === 'sep') sep = v === null ? ' ' : v; else end = v === null ? '\n' : v;
    } else if (k !== 'flush' && k !== 'file') throw err('TypeError', `'${k}' is an invalid keyword argument for print()`);
  }
  write(a.map(pyStr).join(sep) + end);
  return null;
});
bi('input', a => {
  arity('input', a, 0, 1);
  if (a.length) { const p = pyStr(a[0]); if (p.length) { CTX.usedPrompt = true; write(p); } }
  if (CTX.lineIdx >= CTX.lines.length) throw err('EOFError', 'EOF when reading a line');
  return CTX.lines[CTX.lineIdx++];
});
bi('int', (a, kw) => {
  arity('int', a, 0, 2);
  if (!a.length) return 0n;
  const v = a[0], base = a.length > 1 ? a[1] : (kw && kw.base !== undefined ? kw.base : null);
  if (base !== null) {
    if (typeof v !== 'string') throw err('TypeError', "int() can't convert non-string with explicit base");
    return parseIntStr(v, argInt(base));
  }
  if (typeof v === 'bigint') return v;
  if (typeof v === 'boolean') return v ? 1n : 0n;
  if (typeof v === 'number') {
    if (Number.isNaN(v)) throw err('ValueError', 'cannot convert float NaN to integer');
    if (!Number.isFinite(v)) throw err('OverflowError', 'cannot convert float infinity to integer');
    return BigInt(Math.trunc(v));
  }
  if (typeof v === 'string') return parseIntStr(v, 10);
  throw err('TypeError', `int() argument must be a string or a number, not '${typeName(v)}'`);
}, true);
bi('float', a => {
  arity('float', a, 0, 1);
  if (!a.length) return 0;
  const v = a[0];
  if (isNumber(v)) return toFloat(v);
  if (typeof v === 'string') {
    const t = v.trim().toLowerCase().replace(/_/g, '');
    if (/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/.test(t)) return parseFloat(t);
    if (/^[+-]?(inf|infinity)$/.test(t)) return t[0] === '-' ? -Infinity : Infinity;
    if (/^[+-]?nan$/.test(t)) return NaN;
    throw err('ValueError', `could not convert string to float: ${strRepr(v)}`);
  }
  throw err('TypeError', `float() argument must be a string or a real number, not '${typeName(v)}'`);
}, true);
bi('str', a => { arity('str', a, 0, 1); return a.length ? pyStr(a[0]) : ''; }, true);
bi('bool', a => { arity('bool', a, 0, 1); return a.length ? truthy(a[0]) : false; }, true);
bi('list', a => { arity('list', a, 0, 1); return a.length ? toArray(a[0]) : []; }, true);
bi('tuple', a => { arity('tuple', a, 0, 1); return new PyTuple(a.length ? toArray(a[0]) : []); }, true);
bi('dict', (a, kw) => {
  const d = new PyDict();
  if (a.length) {
    if (a[0] instanceof PyDict) for (const [h, e] of a[0].m) d.m.set(h, e.slice());
    else for (const p of toArray(a[0])) { const [k, v] = unpack(p, 2); dictSet(d, k, v); }
  }
  if (kw) for (const k in kw) dictSet(d, k, kw[k]);
  return d;
}, true);
bi('range', a => {
  arity('range', a, 1, 3);
  const v = a.map(x => {
    if (!isIntLike(x)) throw err('TypeError', `'${typeName(x)}' object cannot be interpreted as an integer`);
    return toBig(x);
  });
  if (v.length === 1) return new PyRange(0n, v[0], 1n);
  const step = v.length === 3 ? v[2] : 1n;
  if (step === 0n) throw err('ValueError', 'range() arg 3 must not be zero');
  return new PyRange(v[0], v[1], step);
}, true);
bi('abs', a => {
  arity('abs', a, 1);
  const x = a[0];
  if (typeof x === 'number') return Math.abs(x);
  if (isIntLike(x)) return absBig(toBig(x));
  throw err('TypeError', `bad operand type for abs(): '${typeName(x)}'`);
});
bi('len', a => {
  arity('len', a, 1);
  const x = a[0];
  if (typeof x === 'string') return BigInt(Array.from(x).length);
  const s = seqOf(x);
  if (s) return BigInt(s.length);
  if (x instanceof PyDict) return BigInt(x.m.size);
  if (x instanceof PyRange) return x.length;
  throw err('TypeError', `object of type '${typeName(x)}' has no len()`);
});
bi('sum', (a, kw) => {
  arity('sum', a, 1, 2);
  let acc = a.length > 1 ? a[1] : (kw && kw.start !== undefined ? kw.start : 0n);
  if (typeof acc === 'string') throw err('TypeError', "sum() can't sum strings [use ''.join(seq) instead]");
  const next = getIter(a[0]);
  let f = null, c = 0; // compensated float summation, like CPython 3.12+
  for (let x = next(); x !== DONE; x = next()) {
    tick();
    if (f !== null) {
      const v = typeof x === 'number' ? x : (typeof x === 'bigint' ? Number(x) : NaN);
      if (typeof x === 'number' || (typeof x === 'bigint' && Number.isFinite(v))) {
        const t = f + v;
        c += Math.abs(f) >= Math.abs(v) ? (f - t) + v : (v - t) + f;
        f = t;
        continue;
      }
      acc = c && Number.isFinite(c) ? f + c : f; f = null; c = 0;
    }
    acc = binop('+', acc, x);
    if (typeof acc === 'number') { f = acc; c = 0; }
  }
  if (f !== null) acc = c && Number.isFinite(c) ? f + c : f;
  return acc;
});
bi('repr', a => { arity('repr', a, 1); return pyRepr(a[0]); });
function maxmin(name, a, kw, want) {
  let items;
  if (a.length === 1) items = toArray(a[0]);
  else if (a.length > 1) items = a;
  else throw err('TypeError', `${name} expected at least 1 argument, got 0`);
  const key = kw && kw.key && kw.key !== null ? kw.key : null;
  if (!items.length) {
    if (kw && kw.default !== undefined) return kw.default;
    throw err('ValueError', `${name}() iterable argument is empty`);
  }
  let best = items[0], bk = key ? callValue(key, [best], null) : best;
  for (let i = 1; i < items.length; i++) {
    const k = key ? callValue(key, [items[i]], null) : items[i];
    if (order(k, bk, want > 0 ? '>' : '<') * want > 0) { best = items[i]; bk = k; }
  }
  return best;
}
bi('max', (a, kw) => maxmin('max', a, kw, 1));
bi('min', (a, kw) => maxmin('min', a, kw, -1));
bi('sorted', (a, kw) => { arity('sorted', a, 1); return sortValues(toArray(a[0]), kw && kw.key, kw && kw.reverse); });
bi('reversed', a => {
  arity('reversed', a, 1);
  const arr = toArray(a[0]).reverse(); let i = 0;
  return new PyIter(() => (i < arr.length ? arr[i++] : DONE), 'list_reverseiterator');
});
bi('enumerate', (a, kw) => {
  arity('enumerate', a, 1, 2);
  const next = getIter(a[0]);
  let i = a.length > 1 ? toBig(a[1]) : (kw && kw.start !== undefined ? toBig(kw.start) : 0n);
  return new PyIter(() => { const x = next(); if (x === DONE) return DONE; return new PyTuple([i++, x]); }, 'enumerate');
}, true);
bi('zip', a => {
  const its = a.map(getIter);
  return new PyIter(() => {
    if (!its.length) return DONE;
    const row = [];
    for (const it of its) { const x = it(); if (x === DONE) return DONE; row.push(x); }
    return new PyTuple(row);
  }, 'zip');
}, true);
bi('map', a => {
  if (a.length < 2) throw err('TypeError', 'map() must have at least two arguments.');
  const f = a[0], its = a.slice(1).map(getIter);
  return new PyIter(() => {
    const args = [];
    for (const it of its) { const x = it(); if (x === DONE) return DONE; args.push(x); }
    return callValue(f, args, null);
  }, 'map');
}, true);
bi('filter', a => {
  arity('filter', a, 2);
  const f = a[0], it = getIter(a[1]);
  return new PyIter(() => {
    for (;;) { const x = it(); if (x === DONE) return DONE; tick(); if (f === null ? truthy(x) : truthy(callValue(f, [x], null))) return x; }
  }, 'filter');
}, true);
function roundHalfEven(y) { return Math.abs(y % 1) === 0.5 ? 2 * Math.round(y / 2) : Math.round(y); }
function roundFloat(x, n) { // exact round-half-even on the true binary value, like CPython
  if (!Number.isFinite(x) || x === 0 || n > 320) return x;
  const dv = new DataView(new ArrayBuffer(8)); dv.setFloat64(0, x);
  const hi = dv.getUint32(0), lo = dv.getUint32(4), expBits = (hi >>> 20) & 0x7ff;
  let mant = (BigInt(hi & 0xfffff) << 32n) | BigInt(lo), e;
  if (expBits === 0) e = -1074; else { mant |= 1n << 52n; e = expBits - 1075; }
  let num = mant, den = 1n;
  if (n >= 0) num *= 10n ** BigInt(n); else den *= 10n ** BigInt(-n);
  if (e >= 0) num <<= BigInt(e); else den <<= BigInt(-e);
  let q = num / den; const r2 = 2n * (num - q * den);
  if (r2 > den || (r2 === den && (q & 1n))) q += 1n;
  let s = q.toString();
  if (n > 0) { s = s.padStart(n + 1, '0'); s = s.slice(0, -n) + '.' + s.slice(-n); }
  else if (n < 0) s += '0'.repeat(-n);
  const res = parseFloat(s);
  return x < 0 ? -res : res;
}
bi('round', a => {
  arity('round', a, 1, 2);
  const x = a[0], nd = a.length > 1 ? a[1] : null;
  if (!isNumber(x)) throw err('TypeError', `type ${typeName(x)} doesn't define __round__ method`);
  if (nd === null) {
    if (isIntLike(x)) return toBig(x);
    if (!Number.isFinite(x)) throw err(Number.isNaN(x) ? 'ValueError' : 'OverflowError', `cannot convert float ${Number.isNaN(x) ? 'NaN' : 'infinity'} to integer`);
    return BigInt(roundHalfEven(x));
  }
  const n = argInt(nd);
  if (isIntLike(x)) {
    const v = toBig(x);
    if (n >= 0) return v;
    const p = 10n ** BigInt(-n), q = floorDiv(v, p), twice = 2n * (v - q * p);
    return (twice > p || (twice === p && q % 2n !== 0n) ? q + 1n : q) * p;
  }
  return roundFloat(x, n);
});
bi('pow', a => {
  arity('pow', a, 2, 3);
  if (a.length === 3 && a[2] !== null) {
    if (!a.every(isIntLike)) throw err('TypeError', 'pow() 3rd argument not allowed unless all arguments are integers');
    let b = toBig(a[0]), e = toBig(a[1]); const m = toBig(a[2]);
    if (m === 0n) throw err('ValueError', 'pow() 3rd argument cannot be 0');
    if (e < 0n) throw err('ValueError', 'negative exponents are not supported here');
    let r = 1n; b = modInt(b, m);
    while (e > 0n) { if (e & 1n) r = (r * b) % m; b = (b * b) % m; e >>= 1n; }
    return modInt(r, m);
  }
  return binop('**', a[0], a[1]);
});
bi('divmod', a => { arity('divmod', a, 2); return new PyTuple([binop('//', a[0], a[1]), binop('%', a[0], a[1])]); });
bi('type', a => {
  arity('type', a, 1);
  const tn = typeName(a[0]);
  return BUILTINS[tn] && BUILTINS[tn].isType ? BUILTINS[tn] : new PyBuiltin(tn, () => { throw err('TypeError', `cannot create '${tn}' instances`); }, true);
}, true);
bi('isinstance', a => {
  arity('isinstance', a, 2);
  const types = a[1] instanceof PyTuple ? a[1].items : [a[1]], tn = typeName(a[0]);
  return types.some(t => t instanceof PyBuiltin && t.isType && (t.name === tn || (t.name === 'int' && tn === 'bool')));
});
bi('chr', a => { arity('chr', a, 1); return String.fromCodePoint(argInt(a[0])); });
bi('ord', a => {
  arity('ord', a, 1);
  const s = a[0];
  if (typeof s !== 'string' || Array.from(s).length !== 1) throw err('TypeError', `ord() expected a character, but got ${typeof s === 'string' ? 'a string of length ' + s.length : typeName(s)}`);
  return BigInt(s.codePointAt(0));
});
bi('any', a => { arity('any', a, 1); const it = getIter(a[0]); for (let x = it(); x !== DONE; x = it()) { tick(); if (truthy(x)) return true; } return false; });
bi('all', a => { arity('all', a, 1); const it = getIter(a[0]); for (let x = it(); x !== DONE; x = it()) { tick(); if (!truthy(x)) return false; } return true; });
bi('iter', a => { arity('iter', a, 1); return a[0] instanceof PyIter ? a[0] : new PyIter(getIter(a[0])); });
bi('next', a => {
  arity('next', a, 1, 2);
  if (!(a[0] instanceof PyIter)) throw err('TypeError', `'${typeName(a[0])}' object is not an iterator`);
  const x = a[0].next();
  if (x === DONE) { if (a.length > 1) return a[1]; throw err('StopIteration', ''); }
  return x;
});
for (const [nm, base, pre] of [['bin', 2, '0b'], ['oct', 8, '0o'], ['hex', 16, '0x']]) {
  bi(nm, a => {
    arity(nm, a, 1);
    if (!isIntLike(a[0])) throw err('TypeError', `'${typeName(a[0])}' object cannot be interpreted as an integer`);
    const v = toBig(a[0]);
    return (v < 0n ? '-' : '') + pre + absBig(v).toString(base);
  });
}
bi('exit', () => { throw new SysExit(); });
bi('quit', () => { throw new SysExit(); });

function isqrt(n) {
  if (n < 0n) throw err('ValueError', 'isqrt() argument must be nonnegative');
  if (n < 2n) return n;
  let x = 1n << BigInt(Math.ceil(bitLen(n) / 2));
  for (;;) { const y = (x + n / x) >> 1n; if (y >= x) return x; x = y; }
}
function makeMath() {
  const f = (name, fn) => new PyBuiltin(name, fn);
  const num = v => { if (!isNumber(v)) throw err('TypeError', `must be real number, not ${typeName(v)}`); return toFloat(v); };
  const intArg = v => { if (!isIntLike(v)) throw err('TypeError', `'${typeName(v)}' object cannot be interpreted as an integer`); return toBig(v); };
  const toI = x => {
    if (Number.isNaN(x)) throw err('ValueError', 'cannot convert float NaN to integer');
    if (!Number.isFinite(x)) throw err('OverflowError', 'cannot convert float infinity to integer');
    return BigInt(x);
  };
  const pos = (x, name) => { if (x <= 0) throw err('ValueError', 'math domain error'); return x; };
  return new PyModule('math', {
    pi: Math.PI, e: Math.E, tau: 2 * Math.PI, inf: Infinity, nan: NaN,
    sqrt: f('sqrt', a => { const x = num(a[0]); if (x < 0) throw err('ValueError', 'math domain error'); return Math.sqrt(x); }),
    isqrt: f('isqrt', a => isqrt(intArg(a[0]))),
    floor: f('floor', a => (isIntLike(a[0]) ? toBig(a[0]) : toI(Math.floor(num(a[0]))))),
    ceil: f('ceil', a => (isIntLike(a[0]) ? toBig(a[0]) : toI(Math.ceil(num(a[0]))))),
    trunc: f('trunc', a => (isIntLike(a[0]) ? toBig(a[0]) : toI(Math.trunc(num(a[0]))))),
    fabs: f('fabs', a => Math.abs(num(a[0]))),
    gcd: f('gcd', a => a.reduce((g, v) => { let x = absBig(g), y = absBig(intArg(v)); while (y) [x, y] = [y, x % y]; return x; }, 0n)),
    lcm: f('lcm', a => a.reduce((l, v) => { const y = absBig(intArg(v)); if (l === 0n || y === 0n) return 0n; let p = l, q = y; while (q) [p, q] = [q, p % q]; return (l / p) * y; }, 1n)),
    pow: f('pow', a => Math.pow(num(a[0]), num(a[1]))),
    exp: f('exp', a => Math.exp(num(a[0]))),
    log: f('log', a => (a.length > 1 ? Math.log(pos(num(a[0]))) / Math.log(pos(num(a[1]))) : Math.log(pos(num(a[0]))))),
    log2: f('log2', a => Math.log2(pos(num(a[0])))),
    log10: f('log10', a => Math.log10(pos(num(a[0])))),
    sin: f('sin', a => Math.sin(num(a[0]))),
    cos: f('cos', a => Math.cos(num(a[0]))),
    tan: f('tan', a => Math.tan(num(a[0]))),
    hypot: f('hypot', a => Math.hypot(...a.map(num))),
    factorial: f('factorial', a => {
      const n = intArg(a[0]);
      if (n < 0n) throw err('ValueError', 'factorial() not defined for negative values');
      if (n > 3000n) throw err('MemoryError', 'that factorial is too gigantic');
      let r = 1n; for (let i = 2n; i <= n; i++) r *= i; return r;
    }),
  });
}
function makeSys() {
  const B = (name, fn) => new PyBuiltin(name, fn);
  const stdin = new PyModule('stdin', {
    readline: B('readline', () => (CTX.lineIdx < CTX.lines.length ? CTX.lines[CTX.lineIdx++] + '\n' : '')),
    read: B('read', () => { const rest = CTX.lines.slice(CTX.lineIdx); CTX.lineIdx = CTX.lines.length; return rest.length ? rest.join('\n') + '\n' : ''; }),
    readlines: B('readlines', () => { const rest = CTX.lines.slice(CTX.lineIdx).map(l => l + '\n'); CTX.lineIdx = CTX.lines.length; return rest; }),
  });
  const stdout = new PyModule('stdout', { write: B('write', a => { const s = reqStr(a[0], 'write() argument'); write(s); return BigInt(s.length); }) });
  return new PyModule('sys', {
    stdin, stdout, argv: [''], maxsize: 9223372036854775807n,
    exit: B('exit', () => { throw new SysExit(); }),
    setrecursionlimit: B('setrecursionlimit', () => null),
  });
}
function getModule(name) {
  if (CTX.modules[name]) return CTX.modules[name];
  let m;
  if (name === 'math') m = makeMath();
  else if (name === 'sys') m = makeSys();
  else throw err('ModuleNotFoundError', `No module named '${name}' (in this game you can import math and sys)`);
  return (CTX.modules[name] = m);
}

// ===================== Public API =====================
function compile(code) {
  try { return new Parser(tokenize(code)).parseProgram(); }
  catch (x) {
    if (x instanceof PyError) throw x;
    throw err('SyntaxError', 'this program is too complicated to read', 0);
  }
}
function execute(ast, stdin, opts = {}) {
  const lines = String(stdin).replace(/\r\n?/g, '\n').split('\n');
  if (lines.length && lines[lines.length - 1] === '') lines.pop();
  const ctx = {
    lines, lineIdx: 0, out: [], outLen: 0, steps: 0, depth: 0, line: 0, usedPrompt: false,
    maxSteps: opts.maxSteps || 12000000, maxMs: opts.maxMs || 2000, t0: now(),
    globals: Object.create(null), modules: Object.create(null),
  };
  const prev = CTX;
  CTX = ctx;
  let status = 'ok', error = null;
  try {
    ctx.globals.__name__ = '__main__';
    execBlock(ast, { vars: ctx.globals, globalsDecl: null, isFunc: false });
  } catch (x) {
    if (x instanceof SysExit) { /* program stopped itself */ }
    else if (x instanceof TimeLimit) status = 'tle';
    else if (x instanceof OutputLimit) status = 'ole';
    else if (x instanceof PyError) { status = 're'; error = { type: x.pyType, msg: x.message, line: x.line || ctx.line }; }
    else if (x instanceof RangeError) {
      status = 're';
      error = /call stack|recursion/i.test(x.message)
        ? { type: 'RecursionError', msg: 'maximum recursion depth exceeded', line: ctx.line }
        : { type: 'MemoryError', msg: 'a value got too big', line: ctx.line };
    } else { status = 're'; error = { type: 'InternalError', msg: String((x && x.message) || x), line: ctx.line }; }
  } finally { CTX = prev; }
  return { status, stdout: ctx.out.join(''), error, steps: ctx.steps, ms: now() - ctx.t0, usedPrompt: ctx.usedPrompt, inputLeft: lines.length - ctx.lineIdx };
}
function run(code, stdin, opts) {
  let ast;
  try { ast = compile(code); }
  catch (x) { return { status: 'ce', stdout: '', error: { type: x.pyType || 'SyntaxError', msg: x.message, line: x.line || 0 }, steps: 0, ms: 0 }; }
  return execute(ast, stdin, opts);
}


// ===================== Tracer: one run, step by step, for the examples player =====================
// trace(code, stdin) runs a program like execute() and records each step: its line, the expression
// worked out stage by stage, the variables that changed, the input it read and the output it printed.
// In a long loop the first two rounds and the last one stay; the rounds between become one 'skip' step.
class TraceLong extends Error {}
const isData = v => v === null || typeof v === 'bigint' || typeof v === 'number' || typeof v === 'string' || typeof v === 'boolean' ||
  Array.isArray(v) || v instanceof PyTuple || v instanceof PyDict || v instanceof PyRange;
// Values as the player shows them: like Python's repr, with strings in double quotes, as kids write them.
function showVal(v, room = 120) {
  if (typeof v === 'string') return '"' + v.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t') + '"';
  if (Array.isArray(v) || v instanceof PyTuple) {
    const items = Array.isArray(v) ? v : v.items;
    let s = '';
    for (let i = 0; i < items.length; i++) {
      if (s.length > room) { s += ', …'; break; }
      s += (i ? ', ' : '') + showVal(items[i], room);
    }
    return Array.isArray(v) ? `[${s}]` : `(${s}${items.length === 1 ? ',' : ''})`;
  }
  if (v instanceof PyDict) {
    let s = '', i = 0;
    for (const [k, x] of v.m.values()) {
      if (s.length > room) { s += ', …'; break; }
      s += (i++ ? ', ' : '') + showVal(k, room) + ': ' + showVal(x, room);
    }
    return `{${s}}`;
  }
  return pyRepr(v);
}
function kidsOf(e) {
  switch (e.k) {
    case 'BinOp': case 'BoolOp': return [e.l, e.r];
    case 'Unary': return [e.e];
    case 'Compare': return [e.first, ...e.rest];
    case 'IfExp': return [e.test, e.body, e.orelse];
    case 'List': case 'Tuple': return e.items;
    case 'Dict': return [...e.keys, ...e.vals];
    case 'FStr': return e.parts.filter(p => typeof p !== 'string').map(p => p.e);
    case 'Index': return e.idx.k === 'Slice' ? [e.obj, e.idx.lo, e.idx.hi, e.idx.step].filter(Boolean) : [e.obj, e.idx];
    case 'Attr': return [e.obj];
    case 'Call': return [e.fn, ...e.args.map(a => a.e), ...e.kwargs.map(a => a.e)];
  }
  return [];
}
// Write an expression back as Python. rep maps nodes to the text of their value, for the stages.
const PREC = { or: 1, and: 2, '|': 5, '^': 6, '&': 7, '<<': 8, '>>': 8, '+': 9, '-': 9, '*': 10, '/': 10, '//': 10, '%': 10, '@': 10, '**': 12 };
const fstrText = s => s.replace(/\\/g, '\\\\').replace(/[{}]/g, '$&$&').replace(/"/g, '\\"').replace(/\n/g, '\\n');
function unparse(e, rep) {
  const r = rep ? rep.get(e) : undefined;
  if (r !== undefined) return [r, r[0] === '-' ? 11 : 14];
  const sub = (x, min) => { const [s, p] = unparse(x, rep); return p < min ? `(${s})` : s; };
  // In arithmetic a negative number gets brackets, so 5 * (-3) reads clearly.
  const opd = (x, min) => { const [s, p] = unparse(x, rep); return p < min || /^-[\d.]/.test(s) ? `(${s})` : s; };
  switch (e.k) {
    case 'Num': { const s = showVal(e.v); return [s, s[0] === '-' ? 11 : 14]; }
    case 'Str': case 'Const': return [showVal(e.v), 14];
    case 'Name': return [e.id, 14];
    case 'BinOp': {
      const p = PREC[e.op];
      return e.op === '**' ? [`${opd(e.l, 13)} ** ${opd(e.r, 11)}`, 12] : [`${opd(e.l, p)} ${e.op} ${opd(e.r, p + 1)}`, p];
    }
    case 'Unary': return e.op === 'not' ? [`not ${sub(e.e, 3)}`, 3] : [e.op + opd(e.e, 11), 11];
    case 'BoolOp': { const p = PREC[e.op]; return [`${sub(e.l, p)} ${e.op} ${sub(e.r, p + 1)}`, p]; }
    case 'Compare': return [[sub(e.first, 5), ...e.ops.map((op, i) => `${op} ${sub(e.rest[i], 5)}`)].join(' '), 4];
    case 'IfExp': return [`${sub(e.body, 1)} if ${sub(e.test, 1)} else ${sub(e.orelse, 0.5)}`, 0.5];
    case 'List': return [`[${e.items.map(x => sub(x, 1)).join(', ')}]`, 14];
    case 'Tuple': return [`(${e.items.map(x => sub(x, 1)).join(', ')}${e.items.length === 1 ? ',' : ''})`, 14];
    case 'Dict': return [`{${e.keys.map((k, i) => `${sub(k, 1)}: ${sub(e.vals[i], 1)}`).join(', ')}}`, 14];
    case 'FStr': return ['f"' + e.parts.map(p => typeof p === 'string' ? fstrText(p)
      : `{${unparse(p.e, rep)[0]}${p.conv ? '!' + p.conv : ''}${p.spec ? ':' + (typeof p.spec === 'string' ? p.spec
        : p.spec.map(q => (typeof q === 'string' ? q : `{${unparse(q.e, rep)[0]}}`)).join('')) : ''}}`).join('') + '"', 14];
    case 'Index': {
      const i = e.idx;
      const inner = i.k === 'Slice' ? `${i.lo ? sub(i.lo, 1) : ''}:${i.hi ? sub(i.hi, 1) : ''}${i.step ? ':' + sub(i.step, 1) : ''}` : sub(i, 0);
      return [`${opd(e.obj, 14)}[${inner}]`, 14];
    }
    case 'Attr': return [`${opd(e.obj, 14)}.${e.name}`, 14];
    case 'Call': return [`${sub(e.fn, 14)}(${[...e.args.map(a => (a.star ? '*' : '') + sub(a.e, 1)),
      ...e.kwargs.map(a => `${a.name}=${sub(a.e, 1)}`)].join(', ')})`, 14];
  }
  return ['…', 14];
}
const tgtText = t => (t.k === 'Tuple' || t.k === 'List') ? t.items.map(tgtText).join(', ') : unparse(t, null)[0];
const isLit = n => n.k === 'Num' || n.k === 'Str' || n.k === 'Const';
// The stages of working out one expression: first the variables become their values,
// then, round by round, every part whose pieces are all known becomes its value.
function stagesOf(root, vals, keepRoot) {
  const rep = new Map(), memo = new Map(), out = [];
  const push = () => { const s = unparse(root, rep)[0]; if (s !== out[out.length - 1]) out.push(s); };
  const valText = n => {
    if (memo.has(n)) return memo.get(n);
    let s = null;
    if (!isLit(n) && !(keepRoot && n === root) && vals.has(n) && isData(vals.get(n)) && !(vals.get(n) instanceof PyRange)) {
      s = showVal(vals.get(n), 60);
      if (s.length > (n === root ? 90 : 34)) s = null;
    }
    memo.set(n, s);
    return s;
  };
  const walk = (n, f) => { if (rep.has(n)) return; f(n); for (const c of kidsOf(n)) walk(c, f); };
  const settled = n => rep.has(n) || isLit(n) || !vals.has(n) || (valText(n) === null && kidsOf(n).every(settled));
  push();
  walk(root, n => { if (n.k === 'Name' && valText(n) !== null) rep.set(n, valText(n)); });
  push();
  for (let round = 0; round < 24; round++) {
    const ready = [];
    walk(root, n => { if (n.k !== 'Name' && valText(n) !== null && kidsOf(n).every(settled)) ready.push(n); });
    if (!ready.length) break;
    for (const n of ready) rep.set(n, valText(n));
    push();
  }
  return out.length > 8 ? [...out.slice(0, 2), ...out.slice(-6)] : out;
}

function trace(code, stdin, opts = {}) {
  const ast = compile(code);
  const SRC = String(code).replace(/\r\n?/g, '\n').split('\n');
  const lines = String(stdin).replace(/\r\n?/g, '\n').split('\n');
  if (lines.length && lines[lines.length - 1] === '') lines.pop();
  const ctx = {
    lines, lineIdx: 0, out: [], outLen: 0, steps: 0, depth: 0, line: 0, usedPrompt: false,
    maxSteps: opts.maxSteps || 3000000, maxMs: opts.maxMs || 4000, t0: now(),
    globals: Object.create(null), modules: Object.create(null),
  };
  const EV = [], LS = [], seen = new Map();
  let vals = null, outMark = 0, inMark = 0;
  const plainEval = evalExpr, plainExec = execStmt;
  const keep = v => (Array.isArray(v) ? v.slice() : v);
  const recEval = (e, env) => { const v = plainEval(e, env); if (vals) vals.set(e, keep(v)); return v; };
  // The variables that changed since the last step, as [shown value, type].
  function changed() {
    let d = null;
    for (const name in ctx.globals) {
      if (name === '__name__') continue;
      const v = ctx.globals[name];
      if (!isData(v)) continue;
      const p = seen.get(name), mut = Array.isArray(v) || v instanceof PyDict;
      if (p && !mut && p.v === v) continue;
      const s = showVal(v);
      if (p && p.s === s) continue;
      seen.set(name, { v, s });
      (d || (d = {}))[name] = [s, typeName(v)];
    }
    return d;
  }
  function record(ev) {
    if (ctx.out.length > outMark) { ev.o = ctx.out.slice(outMark).join(''); outMark = ctx.out.length; }
    if (ctx.lineIdx > inMark) { ev.i = [inMark, ctx.lineIdx]; inMark = ctx.lineIdx; }
    const d = changed();
    if (d) ev.v = d;
    if (LS.length) ev.lp = LS[LS.length - 1];
    EV.push(ev);
    if (EV.length > 4000) throw new TraceLong();
    return ev;
  }
  function merge(S, evs) {
    for (const e of evs) {
      if (e.o) S.o = (S.o || '') + e.o;
      if (e.i) S.i = S.i ? [S.i[0], e.i[1]] : e.i.slice();
      if (e.v) S.v = Object.assign(S.v || {}, e.v);
    }
  }
  // Loops: s2 and s1 are where the last two rounds start in EV. From round 5 on, round r-2 is folded into the skip step.
  function loopBegin(s) { const lp = { ln: s.line, tot: 0, s1: EV.length, s2: EV.length, S: null }; LS.push(lp); return lp; }
  function roundStart(lp, r) {
    if (r >= 5) {
      const gone = EV.splice(lp.s2, lp.s1 - lp.s2);
      if (!lp.S) {
        lp.S = { k: 'skip', ln: lp.ln, n: 1, keep: gone }; // kept whole until a second round is folded
        EV.splice(lp.s2, 0, lp.S);
        lp.s1 = lp.s2 + 1;
      } else {
        if (lp.S.keep) { merge(lp.S, lp.S.keep); lp.S.keep = null; }
        merge(lp.S, gone); lp.S.n++;
        lp.s1 = lp.s2;
      }
    }
    lp.s2 = lp.s1; lp.s1 = EV.length;
  }
  function loopEnd(lp, tot) {
    lp.tot = tot;
    if (lp.S && lp.S.keep) EV.splice(EV.indexOf(lp.S), 1, ...lp.S.keep); // only one round was folded: show it after all
    LS.pop();
  }
  const elseLine = s => {
    for (let ln = s.orelse[0].line; ln >= s.line; ln--) if (/^\s*else\s*:/.test(SRC[ln - 1] || '')) return ln;
    return s.orelse[0].line;
  };
  function tIf(s, env, kind) {
    tick(); ctx.line = s.line;
    const v = (vals = new Map());
    const ok = truthy(evalExpr(s.test, env));
    vals = null;
    const o = s.orelse, elif = o.length === 1 && o[0].k === 'If' && /^\s*elif\b/.test(SRC[o[0].line - 1] || '');
    record({ k: kind, ln: s.line, res: ok, next: ok ? '' : elif ? 'elif' : o.length ? 'else' : '', _r: s.test, _v: v });
    if (ok) return execBlock(s.body, env);
    if (elif) return tIf(o[0], env, 'elif');
    if (o.length) { record({ k: 'else', ln: elseLine(s) }); return execBlock(o, env); }
    return 0;
  }
  function tWhile(s, env) {
    const lp = loopBegin(s);
    for (let r = 1; ; r++) {
      roundStart(lp, r);
      tick(); ctx.line = s.line;
      const v = (vals = new Map());
      const ok = truthy(evalExpr(s.test, env));
      vals = null;
      record({ k: 'while', ln: s.line, res: ok, it: r, _r: s.test, _v: v });
      if (!ok) { loopEnd(lp, r - 1); break; }
      const res = execBlock(s.body, env);
      if (res === BRK) { loopEnd(lp, r); return 0; }
      if (res === RET) { loopEnd(lp, r); return RET; }
    }
    return execBlock(s.orelse, env);
  }
  function tFor(s, env) {
    tick(); ctx.line = s.line;
    const v0 = (vals = new Map());
    const next = getIter(evalExpr(s.iter, env));
    vals = null;
    const lp = loopBegin(s);
    let r = 0;
    for (let x = next(); x !== DONE; x = next()) {
      r++;
      roundStart(lp, r);
      assignTarget(s.target, x, env);
      const ev = { k: 'for', ln: s.line, it: r, tgt: tgtText(s.target), val: showVal(x, 60) };
      if (r === 1) { ev._r = s.iter; ev._v = v0; }
      record(ev);
      const res = execBlock(s.body, env);
      if (res === BRK) { loopEnd(lp, r); return 0; }
      if (res === RET) { loopEnd(lp, r); return RET; }
      tick();
    }
    roundStart(lp, r + 1);
    const end = { k: 'forend', ln: s.line, it: r + 1 };
    if (r === 0) { end._r = s.iter; end._v = v0; }
    record(end);
    loopEnd(lp, r);
    return execBlock(s.orelse, env);
  }
  function tSimple(s, env) {
    const v = (vals = new Map());
    let aug = null, old;
    if (s.k === 'AugAssign' && s.target.k === 'Name') {
      old = lookup(s.target.id, env, s.line);
      v.set(s.target, keep(old));
      aug = { k: 'BinOp', op: s.op, l: s.target, r: s.value, line: s.line };
    }
    let r;
    try { r = plainExec(s, env); } finally { vals = null; }
    const ev = { k: 'expr', ln: s.line, _v: v };
    switch (s.k) {
      case 'Assign': ev.k = 'set'; ev.tgt = s.targets.map(tgtText).join(' = '); ev._r = s.value; break;
      case 'AugAssign':
        ev.k = 'aug'; ev.tgt = tgtText(s.target); ev.op = s.op;
        if (aug) { v.set(aug, keep(lookup(s.target.id, env, s.line))); ev._r = aug; ev.old = showVal(old); } else ev._r = s.value;
        break;
      case 'Expr': {
        const f = s.e.k === 'Call' ? s.e.fn : null;
        ev._r = s.e; ev._keep = true;
        if (f && ((f.k === 'Name' && f.id === 'print') || (f.k === 'Attr' && f.name === 'write'))) { ev.k = 'print'; ev.na = s.e.args.length; }
        break;
      }
      case 'Import': ev.k = 'import'; ev.mod = s.names.map(n => n.name).join(', '); break;
      case 'ImportFrom': ev.k = 'import'; ev.mod = s.mod; break;
      case 'Break': ev.k = 'break'; break;
      case 'Continue': ev.k = 'continue'; break;
      case 'Pass': ev.k = 'pass'; break;
    }
    record(ev);
    if (ev.i && (ev.k === 'set' || ev.k === 'expr')) ev.k = 'read';
    return r;
  }
  const tExec = (s, env) => (s.k === 'If' ? tIf(s, env, 'if') : s.k === 'While' ? tWhile(s, env) : s.k === 'For' ? tFor(s, env) : tSimple(s, env));

  const prev = CTX;
  CTX = ctx;
  evalExpr = recEval; execStmt = tExec;
  let status = 'ok', error = null;
  try {
    ctx.globals.__name__ = '__main__';
    execBlock(ast, { vars: ctx.globals, globalsDecl: null, isFunc: false });
  } catch (x) {
    if (x instanceof SysExit) { /* the program stopped itself */ }
    else if (x instanceof TraceLong) status = 'long';
    else if (x instanceof TimeLimit) status = 'tle';
    else if (x instanceof OutputLimit) status = 'ole';
    else if (x instanceof PyError) { status = 're'; error = { type: x.pyType, msg: x.message, line: x.line || ctx.line }; }
    else { status = 're'; error = { type: 'InternalError', msg: String((x && x.message) || x), line: ctx.line }; }
  } finally { evalExpr = plainEval; execStmt = plainExec; CTX = prev; }
  for (const ev of EV) {
    if (ev._r) ev.st = stagesOf(ev._r, ev._v, ev._keep);
    if (ev.lp && (ev.k === 'while' || ev.k === 'for' || ev.k === 'forend')) ev.tot = ev.lp.tot;
    delete ev._r; delete ev._v; delete ev._keep; delete ev.lp; delete ev.keep;
  }
  return { status, error, steps: EV, out: ctx.out.join(''), lines, src: SRC, ms: now() - ctx.t0 };
}

return { compile, execute, run, trace, tokenize, PyError, formatValue, pyRepr };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = PyMini;
