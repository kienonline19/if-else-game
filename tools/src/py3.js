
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
