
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
