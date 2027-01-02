
// ===================== Scopes =====================
// After parsing, every Name gets sc (where it lives) and, for free variables, up (how many frames up):
// global (module) names, locals of the running function, variables of an enclosing function, class bodies,
// and names in exec/eval code, which are looked up at run time.
const SC_G = 0, SC_L = 1, SC_F = 2, SC_C = 3, SC_D = 4;
class Scope {
  constructor(kind, parent) { this.kind = kind; this.parent = parent; this.bound = new Set(); this.globals = new Set(); this.nonlocals = new Set(); this.names = []; this.stored = new Set(); this.free = new Set(); this.params = null; this.locals = null; this.iter = 0; }
}
const nameNode = (id, line) => ({ k: 'Name', id, line });
function resolveProgram(body, dynamic) {
  const top = new Scope(dynamic ? 'dyn' : 'module', null), all = [top];
  walkStmts(top, body, all);
  for (const S of all) S.locals = new Set([...S.bound].filter(n => !S.globals.has(n) && !S.nonlocals.has(n)));
  for (const S of all) for (const node of S.names) resolveName(S, node);
  return body;
}
function bindName(S, node) { S.bound.add(node.id); S.names.push(node); S.stored.add(node); }
// global x, nonlocal x: they must come before the name is used (an import does not count: free).
function declareName(S, n, kind, line) {
  const bad = text => err('SyntaxError', text, line), before = S.names.filter(x => x.id === n && !S.free.has(x));
  if (S.params && S.params.includes(n)) throw bad(`name '${n}' is parameter and ${kind}`);
  if (before.length) throw bad(`name '${n}' is ${before.every(x => S.stored.has(x)) ? 'assigned to before' : 'used prior to'} ${kind} declaration`);
  if (kind === 'nonlocal') { const node = nameNode(n, line); S.names.push(node); S.free.add(node); } // resolveName() finds out where it belongs
  (kind === 'global' ? S.globals : S.nonlocals).add(n);
  if (S.globals.has(n) && S.nonlocals.has(n)) throw bad(`name '${n}' is nonlocal and global`);
}
function walkStmts(S, body, all) { for (const s of body) walkStmt(S, s, all); }
function walkStmt(S, s, all) {
  switch (s.k) {
    case 'Expr': walkExpr(S, s.e, all); break;
    case 'Assign': walkExpr(S, s.value, all); for (const t of s.targets) walkTarget(S, t, all); break;
    case 'AugAssign': walkTarget(S, s.target, all); walkExpr(S, s.value, all); break;
    case 'AnnAssign':
      if (s.value) walkExpr(S, s.value, all);
      if (s.target.k === 'Name') { if (s.value || S.kind !== 'module') bindName(S, s.target); } else walkTarget(S, s.target, all);
      break;
    case 'If': case 'While': walkExpr(S, s.test, all); walkStmts(S, s.body, all); walkStmts(S, s.orelse, all); break;
    case 'For': walkExpr(S, s.iter, all); walkTarget(S, s.target, all); walkStmts(S, s.body, all); walkStmts(S, s.orelse, all); break;
    case 'Return': if (s.value) walkExpr(S, s.value, all); break;
    case 'Def': {
      for (const d of s.decorators) walkExpr(S, d, all);
      const A = s.tparams ? typeScope(S, s.tparams, all) : S;
      walkParams(S, s.params, all, A);
      s.target = nameNode(s.name, s.line); bindName(S, s.target);
      const F = new Scope('function', A); all.push(F);
      (F.params = paramNames(s.params)).forEach(n => F.bound.add(n));
      walkStmts(F, s.body, all);
      s.scope = F;
      break;
    }
    case 'Class': {
      for (const d of s.decorators) walkExpr(S, d, all);
      const A = s.tparams ? typeScope(S, s.tparams, all) : S;
      for (const b of s.bases) walkExpr(A, b.e, all);
      for (const k of s.keywords) walkExpr(A, k.e, all);
      s.target = nameNode(s.name, s.line); bindName(S, s.target);
      const C = new Scope('class', A); all.push(C);
      walkStmts(C, s.body, all);
      break;
    }
    case 'Global': case 'Nonlocal': for (const n of s.names) declareName(S, n, s.k.toLowerCase(), s.line); break;
    case 'Import': for (const a of s.names) { a.target = nameNode(a.as || a.name.split('.')[0], s.line); bindName(S, a.target); S.free.add(a.target); } break;
    case 'ImportFrom':
      for (const a of s.names) {
        if (a.name === '*') { if (S.kind !== 'module' && S.kind !== 'dyn') throw err('SyntaxError', "'import *' is only allowed at the top level of a program", s.line); continue; }
        a.target = nameNode(a.as || a.name, s.line); bindName(S, a.target); S.free.add(a.target);
      }
      break;
    case 'Try':
      walkStmts(S, s.body, all);
      for (const h of s.handlers) {
        if (h.type) walkExpr(S, h.type, all);
        if (h.name) { h.target = nameNode(h.name, h.line); bindName(S, h.target); }
        walkStmts(S, h.body, all);
      }
      walkStmts(S, s.orelse, all); walkStmts(S, s.finalbody, all);
      break;
    case 'Raise': if (s.exc) walkExpr(S, s.exc, all); if (s.cause) walkExpr(S, s.cause, all); break;
    case 'Del': for (const t of s.targets) walkTarget(S, t, all); break;
    case 'Assert': walkExpr(S, s.test, all); if (s.msg) walkExpr(S, s.msg, all); break;
    case 'With': for (const it of s.items) { walkExpr(S, it.ctx, all); if (it.target) walkTarget(S, it.target, all); } walkStmts(S, s.body, all); break;
    case 'Match':
      walkExpr(S, s.subject, all);
      for (const c of s.cases) { walkPattern(S, c.pattern, all); if (c.guard) walkExpr(S, c.guard, all); walkStmts(S, c.body, all); }
      break;
    case 'TypeAlias': { // the value is worked out when first used, in a scope of its own
      s.target = nameNode(s.name, s.line); bindName(S, s.target);
      const V = new Scope('function', s.tparams ? typeScope(S, s.tparams, all) : S); all.push(V);
      walkExpr(V, s.value, all);
      break;
    }
  }
}
function paramNames(P) {
  const out = P.args.map(a => a.name);
  if (P.vararg) out.push(P.vararg);
  for (const a of P.kwonly) out.push(a.name);
  if (P.kwarg) out.push(P.kwarg);
  return out;
}
// The scope that holds a definition's type parameters (Python 3.12), between the definition and the code around it.
function typeScope(S, tps, all) {
  const A = new Scope('function', S); all.push(A);
  for (const p of tps) { A.bound.add(p.name); if (p.bound) walkExpr(A, p.bound, all); if (p.dflt) walkExpr(A, p.dflt, all); }
  return A;
}
function walkParams(S, P, all, AS) {
  for (const a of P.args) if (a.def) walkExpr(S, a.def, all);
  for (const a of P.kwonly) if (a.def) walkExpr(S, a.def, all);
  if (P.ann) for (const a of P.ann) walkExpr(AS || S, a.e, all); // annotations see the type parameters
  P.simple = !P.vararg && !P.kwarg && !P.kwonly.length;
}
function walkTarget(S, t, all) {
  switch (t.k) {
    case 'Name': bindName(S, t); break;
    case 'Tuple': case 'List': for (const x of t.items) walkTarget(S, x, all); break;
    case 'Starred': walkTarget(S, t.e, all); break;
    case 'Attr': walkExpr(S, t.obj, all); break;
    case 'Index': walkExpr(S, t.obj, all); walkExpr(S, t.idx, all); break;
    default: walkExpr(S, t, all);
  }
}
function walkPattern(S, p, all) {
  switch (p.p) {
    case 'capture': p.target = nameNode(p.name, 0); bindName(S, p.target); break;
    case 'star': if (p.name) { p.target = nameNode(p.name, 0); bindName(S, p.target); } break;
    case 'as': walkPattern(S, p.pat, all); p.target = nameNode(p.name, 0); bindName(S, p.target); break;
    case 'or': for (const a of p.alts) walkPattern(S, a, all); break;
    case 'seq': for (const x of p.items) walkPattern(S, x, all); break;
    case 'map': for (const k of p.keys) walkExpr(S, k, all); for (const x of p.pats) walkPattern(S, x, all); if (p.rest) { p.target = nameNode(p.rest, 0); bindName(S, p.target); } break;
    case 'class': walkExpr(S, p.cls, all); for (const x of p.args) walkPattern(S, x, all); for (const x of p.kwargs) walkPattern(S, x.pat, all); break;
    case 'lit': case 'value': walkExpr(S, p.e, all); break;
  }
}
function walkExpr(S, e, all) {
  if (e === null || typeof e !== 'object') return;
  if (Array.isArray(e)) { for (const x of e) walkExpr(S, x, all); return; }
  switch (e.k) {
    case 'Name': S.names.push(e); return;
    case 'Num': case 'Str': case 'Const': case 'Bytes': case 'Imag': return;
    case 'NamedExpr': {
      walkExpr(S, e.value, all);
      let P = S;
      for (; ; P = P.parent) {
        if (P.iter) throw err('SyntaxError', 'assignment expression cannot be used in a comprehension iterable expression', e.line);
        if (P.kind !== 'comp') break;
        if (P.bound.has(e.target.id)) throw err('SyntaxError', `assignment expression cannot rebind comprehension iteration variable '${e.target.id}'`, e.line);
      }
      if (P.kind === 'class' && P !== S) throw err('SyntaxError', 'assignment expression within a comprehension cannot be used in a class body', e.line);
      P.bound.add(e.target.id);
      S.names.push(e.target);
      return;
    }
    case 'Lambda': {
      walkParams(S, e.params, all);
      const F = new Scope('function', S); all.push(F);
      paramNames(e.params).forEach(n => F.bound.add(n));
      walkExpr(F, e.body, all);
      e.lbody = [{ k: 'Return', value: e.body, line: e.line }];
      e.scope = F;
      return;
    }
    case 'Comp': {
      const walkIter = (In, it) => { In.iter++; walkExpr(In, it, all); In.iter--; };
      walkIter(S, e.gens[0].iter);
      const C = new Scope('comp', S); all.push(C);
      C.name = { list: 'list comprehension', set: 'set comprehension', dict: 'dict comprehension', gen: 'generator expression' }[e.kind];
      e.gens.forEach((g, i) => { if (i) walkIter(C, g.iter); walkTarget(C, g.target, all); for (const c of g.ifs) walkExpr(C, c, all); });
      walkExpr(C, e.elt, all);
      if (e.value) walkExpr(C, e.value, all);
      return;
    }
    case 'Yield': case 'YieldFrom': if (S.kind === 'comp') throw err('SyntaxError', `'yield' inside ${S.name}`, e.line); break;
    case 'List': case 'Tuple': case 'Set': e.st = e.items.some(x => x.k === 'Starred'); break;
    case 'Call': e.simple = !e.args.some(a => a.star) && !e.kwargs.some(k => k.name === null); break;
  }
  for (const key in e) {
    if (key === 'line' || key === 'k' || key === 'y') continue;
    const v = e[key];
    if (v !== null && typeof v === 'object') walkExpr(S, v, all);
  }
}
function findFree(P, n, d) {
  for (; P; P = P.parent) {
    if (P.kind === 'class') continue;
    if (P.kind === 'module' || P.kind === 'dyn' || P.globals.has(n)) return -1;
    if (P.locals.has(n)) return d;
    d++;
  }
  return -1;
}
function resolveName(S, node) {
  const n = node.id;
  if (S.kind === 'module') { node.sc = SC_G; return; }
  if (S.kind === 'dyn') { node.sc = SC_D; return; }
  if (S.globals.has(n)) { node.sc = SC_G; return; }
  if (S.kind === 'class') {
    node.sc = SC_C; node.up = S.nonlocals.has(n) || !S.locals.has(n) ? findFree(S.parent, n, 1) : -1;
    return;
  }
  if (S.nonlocals.has(n)) {
    const up = findFree(S.parent, n, 1);
    if (up < 0) throw err('SyntaxError', `no binding for nonlocal '${n}' found`, node.line);
    node.sc = SC_F; node.up = up; return;
  }
  if (S.locals.has(n)) { node.sc = SC_L; return; }
  const up = findFree(S.parent, n, 1);
  if (up >= 0) { node.sc = SC_F; node.up = up; } else node.sc = SC_G;
}

// ===================== Evaluator =====================
const BRK = 1, CNT = 2, RET = 3;
const EMPTY_KW = new NS();
// A frame: vars (a namespace), parent (the frame of the enclosing function), isClass, ret (the return value), f.
const frame = (vars, parent, isClass, f) => ({ vars, parent, isClass, ret: null, f });

function write(s) {
  CTX.outLen += s.length;
  if (CTX.outLen > 200000) throw new OutputLimit();
  CTX.out.push(s);
}
// ----- "Did you mean ...?": shown with an error that stops the program, by the rules of CPython. str(e) does not have it. -----
const MOVE_COST = 2, CASE_COST = 1;
function editCost(a, b, max) {
  if (Math.abs(a.length - b.length) * MOVE_COST > max) return max + 1;
  let row = Array.from({ length: b.length + 1 }, (_, j) => j * MOVE_COST);
  for (let i = 1; i <= a.length; i++) {
    const next = [i * MOVE_COST], x = a[i - 1];
    for (let j = 1; j <= b.length; j++) {
      const y = b[j - 1], swap = x === y ? 0 : x.toLowerCase() === y.toLowerCase() ? CASE_COST : MOVE_COST;
      next.push(Math.min(row[j - 1] + swap, row[j] + MOVE_COST, next[j - 1] + MOVE_COST));
    }
    row = next;
  }
  return row[b.length];
}
// The name nearest to this one: at most a third of the letters may differ.
function nearest(name, names) {
  let best = null, cost = Infinity;
  if (name.length <= 40) for (const n of names) {
    if (n === name) continue;
    const max = Math.min(Math.floor((n.length + name.length + 3) * MOVE_COST / 6), cost - 1), c = editCost(name, n, max);
    if (c <= max) { best = n; cost = c; }
  }
  return best;
}
// An unknown keyword argument. If there is one like it, the error names it.
function wrongKw(fname, k, names) {
  const near = nearest(k, names);
  return err('TypeError', `${fname}() got an unexpected keyword argument '${k}'${near === null ? '' : `. Did you mean '${near}'?`}`);
}
const meant = n => (n === null ? '' : `. Did you mean: '${n}'?`);
function nameHint(name, env) {
  let f = env, near = SPECIAL_NAMES[name] || null;
  while (f.parent && !f.f && !f.isClass) f = f.parent; // from a comprehension to the function around it
  if (near === null && f.vars.self !== undefined && hasAttr(f.vars.self, name)) near = 'self.' + name;
  if (near === null) {
    const names = [];
    for (let g = env; g; g = g.parent) names.push(...Object.keys(g.vars));
    near = nearest(name, names.concat(Object.keys(CTX.globals), Object.keys(BUILTINS)));
  }
  if (name !== 'sys' && NATIVE[name] === undefined && PY_SRC[name] === undefined) return meant(near);
  return near === null ? `. Did you forget to import '${name}'?` : `${meant(near)} Or did you forget to import '${name}'?`;
}
function attrHint(obj, name, f) {
  const names = BUILTINS.dir.fn([obj]), all = name[0] === '_' || (f && f.vars.self === obj);
  return meant(nearest(name, all ? names : names.filter(n => n[0] !== '_')));
}
function hintOf(pe) { // what Python adds to the text: Did you mean ...?, and the notes of e.add_note()
  const h = pe.hint || (pe.exc && pe.exc.hint);
  let s = '';
  try { if (h) s = h(); } catch (x) { s = ''; }
  for (const note of (pe.exc && pe.exc.notes) || []) s += '\n' + note;
  return s;
}
const SPECIAL_NAMES = { true: 'True', false: 'False', none: 'None', null: 'None', TRUE: 'True', FALSE: 'False', NONE: 'None', Print: 'print', PRINT: 'print', Input: 'input', INPUT: 'input', Int: 'int', INT: 'int', elseif: 'elif', elsif: 'elif' };
function nameError(name, env, line) {
  const e = err('NameError', `name '${name}' is not defined`, line);
  e.about = { name };
  e.hint = () => nameHint(name, env);
  return e;
}
const frameUp = (env, n) => { let f = env; for (; n > 0; n--) f = f.parent; return f; };
function loadName(e, env) {
  const id = e.id;
  let v;
  switch (e.sc) {
    case SC_L:
      v = env.vars[id];
      if (v !== undefined) return v;
      throw err('UnboundLocalError', `cannot access local variable '${id}' where it is not associated with a value`, e.line);
    case SC_G:
      v = CTX.globals[id];
      if (v !== undefined) return v;
      v = BUILTINS[id];
      if (v !== undefined) return v;
      return missingName(id, env, e.line);
    case SC_F:
      v = frameUp(env, e.up).vars[id];
      if (v !== undefined) return v;
      throw err('NameError', `cannot access free variable '${id}' where it is not associated with a value in enclosing scope`, e.line);
    case SC_C:
      v = env.map ? mapName(env.map, id) : env.vars[id];
      if (v !== undefined) return v;
      if (e.up > 0) { v = frameUp(env, e.up).vars[id]; if (v !== undefined) return v; }
      break;
    default:
      v = env.vars[id];
      if (v !== undefined) return v;
  }
  v = CTX.globals[id];
  if (v !== undefined) return v;
  v = BUILTINS[id];
  if (v !== undefined) return v;
  return missingName(id, env, e.line);
}
// The frame of the class body around a method: its .cls is the class, as soon as that is made.
function classCell(f) { for (; f; f = f.parent) if (f.f && f.f.ce !== null) return f.f.ce; return null; }
function missingName(id, env, line) {
  if (id === '__class__') { const c = classCell(env); if (c !== null && c.cls) return c.cls; }
  throw nameError(id, env, line);
}
// A name in the body of a class whose metaclass gave its own dict for it (__prepare__).
function mapName(map, id) {
  if (!map.cls) return dictGet(map, id);
  try { return getItem(map, id); } catch (x) { if (x instanceof PyError && excMatches(x, T.KeyError)) return undefined; throw x; }
}
function storeName(t, v, env) {
  switch (t.sc) {
    case SC_G: CTX.globals[t.id] = v; return;
    case SC_F: frameUp(env, t.up).vars[t.id] = v; return;
    case SC_C: // a class body: the metaclass's own dict (__prepare__) may put something else there
      if (env.map) { setItem(env.map, t.id, v); v = rawGetItem(env.map, t.id); }
      env.vars[t.id] = v; return;
    default: env.vars[t.id] = v;
  }
}
function deleteName(t, env) {
  if (t.sc === SC_C && env.map) {
    if (dictGet(env.map, t.id) === undefined) throw nameError(t.id, env, t.line);
    delItem(env.map, t.id);
    delete env.vars[t.id];
    return;
  }
  const vars = t.sc === SC_G ? CTX.globals : t.sc === SC_F ? frameUp(env, t.up).vars : env.vars;
  if (vars[t.id] === undefined) {
    if (t.sc === SC_L) throw err('UnboundLocalError', `cannot access local variable '${t.id}' where it is not associated with a value`, t.line);
    throw nameError(t.id, env, t.line);
  }
  delete vars[t.id];
}
const evalOpt = (e, env) => (e ? evalExpr(e, env) : null);

// Deep recursion runs on the browser's own stack (about 1 MB), so the functions a Python call passes through
// (evalExpr, execStmt, callFunc) are kept small: few locals, no closures, and the common cases inline.
// Every frame saved here is room for more Python calls (Python's own limit of 1000 must fit).
function evalExpr(e, env) {
  let a, b, c;
  switch (e.k) {
    case 'Num': case 'Str': case 'Const': case 'Val': return e.v;
    case 'Name': return loadName(e, env);
    case 'BinOp': return binop(e.op, evalExpr(e.l, env), evalExpr(e.r, env));
    case 'Call':
      a = e.fn;
      if (a.k === 'Attr') {
        b = evalExpr(a.obj, env);
        if (b instanceof PyInstance && b.cls.user && !b.cls.ga && b.d[a.name] === undefined) {
          c = classLookup(b.cls, a.name);
          if (c instanceof PyFunc) { a = evalArgs(e, env); a.unshift(b); return callFunc(c, a, evalKw(e, env)); }
        }
        return attrCall(e, b, env);
      }
      b = evalExpr(a, env);
      if (b instanceof PyFunc) return callFunc(b, evalArgs(e, env), evalKw(e, env));
      if (b instanceof PyBuiltin && !BOXES) { a = evalArgs(e, env); c = evalKw(e, env); if (c !== null) checkKw(b, c); return b.fn(a, c); }
      return callValue(b, evalArgs(e, env), evalKw(e, env));
    case 'Compare':
      a = evalExpr(e.first, env);
      for (c = 0; c < e.ops.length; c++) {
        b = evalExpr(e.rest[c], env);
        a = compareOp(e.ops[c], a, b);
        if (a !== true && (a === false || c === e.ops.length - 1 || !truthy(a))) return a;
        a = b;
      }
      return true;
    case 'Attr': return getAttr(evalExpr(e.obj, env), e.name);
    case 'Index':
      a = evalExpr(e.obj, env); b = e.idx;
      if (b.k === 'Slice') return getSlice(a, evalOpt(b.lo, env), evalOpt(b.hi, env), evalOpt(b.step, env));
      return getItem(a, evalExpr(b, env));
    case 'BoolOp':
      a = evalExpr(e.l, env);
      if (e.op === 'and') return truthy(a) ? evalExpr(e.r, env) : a;
      return truthy(a) ? a : evalExpr(e.r, env);
    case 'Unary': return unaryOp(e.op, evalExpr(e.e, env));
    case 'IfExp': return truthy(evalExpr(e.test, env)) ? evalExpr(e.body, env) : evalExpr(e.orelse, env);
    case 'NamedExpr': a = evalExpr(e.value, env); storeName(e.target, a, env); return a;
  }
  return evalOther(e, env);
}
function evalOther(e, env) {
  switch (e.k) {
    case 'List': return e.st ? evalItems(e.items, env) : e.items.map(x => evalExpr(x, env));
    case 'Tuple': return new PyTuple(e.st ? evalItems(e.items, env) : e.items.map(x => evalExpr(x, env)));
    case 'Dict': return evalDict(e, env);
    case 'Set': return setDisplay(e.st ? evalItems(e.items, env) : e.items.map(x => evalExpr(x, env)), e.allConst === undefined ? (e.allConst = e.items.every(isConstNode)) : e.allConst);
    case 'FStr': return evalFStr(e.parts, env);
    case 'Comp': return evalComp(e, env);
    case 'Lambda': return makeFunc(e, env, '<lambda>');
    case 'Imag': return new PyComplex(0, e.v);
    case 'Bytes': return new PyBytes(e.v, false);
    case 'Slice': return new PySlice(evalOpt(e.lo, env), evalOpt(e.hi, env), evalOpt(e.step, env));
    case 'Starred': throw err('SyntaxError', "can't use starred expression here", e.line);
    case 'Yield': case 'YieldFrom': throw err('SyntaxError', "'yield' outside function", e.line);
    case 'Await': throw err('SyntaxError', "'await' outside async function", e.line);
  }
  throw err('SyntaxError', 'unsupported expression', e.line);
}
const isConstNode = n => n.k === 'Num' || n.k === 'Str' || n.k === 'Const' || n.k === 'Bytes' || n.k === 'Imag' ||
  (n.k === 'Unary' && (n.op === '-' || n.op === '+') && (n.e.k === 'Num' || n.e.k === 'Imag')) || (n.k === 'Tuple' && !n.st && n.items.every(isConstNode));
function evalItems(items, env) {
  const out = [];
  for (const x of items) {
    if (x.k === 'Starred') { const v = evalExpr(x.e, env); for (const y of seqItems(v)) out.push(y); }
    else out.push(evalExpr(x, env));
  }
  return out;
}
function evalDict(e, env) {
  const d = new PyDict();
  for (let i = 0; i < e.keys.length; i++) {
    const kn = e.keys[i];
    if (kn === null) { mergeMapping(d, evalExpr(e.vals[i], env)); continue; }
    const k = evalExpr(kn, env);
    dictSet(d, k, evalExpr(e.vals[i], env));
  }
  return d;
}
// d.update(m) for a dict or any object with keys() and __getitem__.
function mergeMapping(d, m) {
  if (m instanceof PyDict && !(m.cls && userLookup(m.cls, 'keys'))) { for (const e of m.m.values()) dictSet(d, e[0], e[1]); return; }
  if (m instanceof PyDict || userish(m)) {
    const ks = toArray(callMethod(m, 'keys', [], null));
    for (const k of ks) dictSet(d, k, getItem(m, k));
    return;
  }
  throw err('TypeError', `'${typeName(m)}' object is not a mapping`);
}
function evalFStr(parts, env) {
  let s = '';
  for (const p of parts) {
    if (typeof p === 'string') { s += p; continue; }
    let v = evalExpr(p.e, env);
    if (p.conv === 'r') v = pyRepr(v); else if (p.conv === 's') v = pyStr(v); else if (p.conv === 'a') v = asciiRepr(v);
    s += formatValue(v, typeof p.spec === 'string' ? p.spec : evalFStr(p.spec, env));
  }
  return s;
}
function* genFStr(parts, env) {
  let s = '';
  for (const p of parts) {
    if (typeof p === 'string') { s += p; continue; }
    let v = yield* gval(p.e, env);
    if (p.conv === 'r') v = pyRepr(v); else if (p.conv === 's') v = pyStr(v); else if (p.conv === 'a') v = asciiRepr(v);
    s += formatValue(v, typeof p.spec === 'string' ? p.spec : yield* genFStr(p.spec, env));
  }
  return s;
}
const asciiRepr = v => (typeof v === 'string' ? strRepr(v, true) : pyRepr(v).replace(/[^\x00-\x7e]/gu, ch => escapeChar(ch, true)));
function evalArgs(e, env) {
  const a = e.args, out = [];
  if (e.simple) { for (let i = 0; i < a.length; i++) out.push(evalExpr(a[i].e, env)); return out; }
  for (const x of a) {
    if (x.star) { for (const y of eachItem(evalExpr(x.e, env))) out.push(y); }
    else out.push(evalExpr(x.e, env));
  }
  return out;
}
function evalKw(e, env) {
  const ks = e.kwargs;
  if (!ks.length) return null;
  const kw = new NS();
  for (const k of ks) {
    if (k.name !== null) { kw[k.name] = evalExpr(k.e, env); continue; }
    const m = evalExpr(k.e, env), d = new PyDict();
    mergeMapping(d, m);
    for (const [name, v] of d.m.values()) {
      if (typeof plain(name) !== 'string') throw err('TypeError', 'keywords must be strings');
      if (kw[name] !== undefined) throw err('TypeError', `got multiple values for keyword argument '${name}'`);
      kw[name] = v;
    }
  }
  return kw;
}
// obj.name(...) once obj is known; evalExpr has already tried a method of a user class.
function attrCall(e, obj, env) {
  const name = e.fn.name;
  if (obj instanceof PyInstance) {
    const ca = obj.cls.user ? classLookup(obj.cls, name) : undefined;
    if (ca instanceof PyFunc && obj.d[name] === undefined && !obj.cls.ga) {
      const args = evalArgs(e, env);
      args.unshift(obj);
      return callFunc(ca, args, evalKw(e, env));
    }
    if (ca instanceof PyBuiltin && ca.meth && obj.d[name] === undefined && !obj.cls.ga) {
      const args = evalArgs(e, env), kw = evalKw(e, env);
      args.unshift(obj);
      if (kw !== null) checkKw(ca, kw);
      return BOXES ? boxedCall(ca.fn, args, kw) : ca.fn(args, kw);
    }
  } else if (!(obj !== null && typeof obj === 'object' && obj.cls)) {
    const tbl = methodsOf(obj), m = tbl !== null ? tbl[name] : undefined;
    if (m !== undefined) {
      const args = evalArgs(e, env), kw = evalKw(e, env);
      if (kw !== null && m.length < 3) noKw(`${typeName(obj)}.${name}`, kw);
      return BOXES ? boxedCall((a, k) => m(obj, a, k || EMPTY_KW), args, kw) : m(obj, args, kw || EMPTY_KW);
    }
  }
  const fn = getAttr(obj, name);
  return callValue(fn, evalArgs(e, env), evalKw(e, env));
}
// A built-in function whose JavaScript has no parameter for keywords takes none. (A __new__ leaves them to the __init__.)
function noKw(name, kw) { for (const k in kw) throw err('TypeError', `${name}() takes no keyword arguments`); } // eslint-disable-line no-unreachable-loop
function checkKw(b, kw) { if (b.fn.length < 2 && b.name !== '__new__') noKw(b.of + b.name, kw); }
// obj.name(*args, **kw) from JavaScript.
function callMethod(obj, name, args, kw) {
  if (!(obj !== null && typeof obj === 'object' && obj.cls)) {
    const tbl = methodsOf(obj), m = tbl !== null ? tbl[name] : undefined;
    if (m !== undefined) return BOXES ? boxedCall((a, k) => m(obj, a, k || EMPTY_KW), args, kw) : m(obj, args, kw || EMPTY_KW);
  }
  return callValue(getAttr(obj, name), args, kw);
}
// Calls a built-in function. Did it refuse an object of a class made from str, int or float? Then it gets the plain values.
// (Not when a part of the program ran meanwhile: that must not run twice.)
function boxedCall(fn, args, kw) {
  const steps = CTX.steps;
  try { return fn(args, kw); }
  catch (x) {
    if (!(x instanceof PyError) || x.pyType !== 'TypeError' || CTX.steps !== steps || /^unhashable type|^cannot use '|\(\) (missing|takes|got) | expected .*, got \d+$/.test(x.message)) throw x;
    let k = kw, n = 0;
    const a = args.map(v => (v instanceof PyBoxed ? (n++, v.v) : v));
    if (kw) { k = new NS(); for (const key in kw) { if (kw[key] instanceof PyBoxed) n++; k[key] = plain(kw[key]); } }
    if (!n) throw x;
    try { return fn(a, k); } catch (y) { throw y instanceof PyError && y.pyType === 'TypeError' ? x : y; } // the first error names the class
  }
}
function evalComp(e, env) {
  const it0 = getIter(evalExpr(e.gens[0].iter, env));
  const cenv = frame(new NS(), env.isClass ? env.parent : env, false, null);
  if (e.kind === 'gen') {
    const g = new PyGen(null, cenv, 'gen', () => genExpBody(e, cenv, it0), '<genexpr>');
    g.within = env;
    return g;
  }
  const acc = e.kind === 'list' ? [] : e.kind === 'set' ? new PySet(false) : new PyDict();
  compLoop(e, 0, cenv, it0, acc);
  return acc;
}
function compLoop(e, gi, env, next, acc) {
  const g = e.gens[gi], last = gi + 1 === e.gens.length, ifs = g.ifs;
  outer: for (let x = next(); x !== DONE; x = next()) {
    tick();
    assignTarget(g.target, x, env);
    for (let i = 0; i < ifs.length; i++) if (!truthy(evalExpr(ifs[i], env))) continue outer;
    if (!last) compLoop(e, gi + 1, env, getIter(evalExpr(e.gens[gi + 1].iter, env)), acc);
    else if (e.kind === 'list') acc.push(evalExpr(e.elt, env));
    else if (e.kind === 'set') setAdd(acc, evalExpr(e.elt, env));
    else { const k = evalExpr(e.elt, env); dictSet(acc, k, evalExpr(e.value, env)); }
  }
}

// ---------- assignment ----------
function unpackItems(v, n) {
  if (v !== null && typeof v === 'object' && !v.cls) {
    if (Array.isArray(v)) return v;
    if (v instanceof PyTuple) return v.items;
  }
  if (isNumber(v) || v === null || v === undefined) throw err('TypeError', `cannot unpack non-iterable ${typeName(v)} object`);
  if (n < 0) return toArray(v);
  const next = getIter(v), out = [];
  for (let x = next(); x !== DONE; x = next()) {
    out.push(x);
    if (out.length > n) throw err('ValueError', `too many values to unpack (expected ${n})`);
  }
  return out;
}
function unpackTo(items, v, env) {
  let star = -1;
  for (let i = 0; i < items.length; i++) if (items[i].k === 'Starred') { star = i; break; }
  const n = items.length;
  if (star < 0) {
    const arr = unpackItems(v, n);
    if (arr.length !== n) {
      if (arr.length > n) throw err('ValueError', `too many values to unpack (expected ${n}, got ${arr.length})`);
      throw err('ValueError', `not enough values to unpack (expected ${n}, got ${arr.length})`);
    }
    for (let i = 0; i < n; i++) assignTarget(items[i], arr[i], env);
    return;
  }
  const arr = unpackItems(v, -1), after = n - star - 1;
  if (arr.length < n - 1) throw err('ValueError', `not enough values to unpack (expected at least ${n - 1}, got ${arr.length})`);
  for (let i = 0; i < star; i++) assignTarget(items[i], arr[i], env);
  assignTarget(items[star].e, arr.slice(star, arr.length - after), env);
  for (let i = 0; i < after; i++) assignTarget(items[star + 1 + i], arr[arr.length - after + i], env);
}
function assignTarget(t, v, env) {
  switch (t.k) {
    case 'Name': storeName(t, v, env); return;
    case 'Tuple': case 'List': unpackTo(t.items, v, env); return;
    case 'Index': {
      const obj = evalExpr(t.obj, env), ix = t.idx;
      if (ix.k === 'Slice') setSlice(obj, evalOpt(ix.lo, env), evalOpt(ix.hi, env), evalOpt(ix.step, env), v);
      else setItem(obj, evalExpr(ix, env), v);
      return;
    }
    case 'Attr': setAttr(evalExpr(t.obj, env), t.name, v); return;
  }
  throw err('SyntaxError', 'cannot assign here', t.line);
}
function delTarget(t, env) {
  switch (t.k) {
    case 'Name': deleteName(t, env); return;
    case 'Tuple': case 'List': for (const x of t.items) delTarget(x, env); return;
    case 'Index': {
      const obj = evalExpr(t.obj, env), ix = t.idx;
      if (ix.k === 'Slice') delItem(obj, new PySlice(evalOpt(ix.lo, env), evalOpt(ix.hi, env), evalOpt(ix.step, env)));
      else delItem(obj, evalExpr(ix, env));
      return;
    }
    case 'Attr': delAttr(evalExpr(t.obj, env), t.name); return;
  }
  throw err('SyntaxError', 'cannot delete this', t.line);
}
function setInplace(op, cur, v) {
  switch (op) {
    case '|': setMerge(cur, v); break;
    case '&': { const r = setIntersect(cur, v, false); cur.m = r.m; cur.t = r.t; cur.mask = r.mask; cur.fill = r.fill; break; }
    case '-': setDiffUpdate(cur, v); break;
    case '^': setSymDiffUpdate(cur, v); break;
  }
  return cur;
}
const INPLACE = { '+': '__iadd__', '-': '__isub__', '*': '__imul__', '/': '__itruediv__', '//': '__ifloordiv__', '%': '__imod__', '**': '__ipow__', '@': '__imatmul__', '&': '__iand__', '|': '__ior__', '^': '__ixor__', '<<': '__ilshift__', '>>': '__irshift__' };
function augOp(op, cur, v) {
  if (cur !== null && typeof cur === 'object') {
    if (cur.cls) {
      const f = userLookup(cur.cls, INPLACE[op]);
      if (f !== undefined) { const r = callDunder(f, cur, [v]); if (r !== NOTIMPL) return r; }
    }
    if (Array.isArray(cur)) {
      if (op === '+') { const add = seqItems(v); for (let i = 0, n = add.length; i < n; i++) cur.push(add[i]); return cur; }
      const k = op === '*' && !(userish(v) && userLookup(v.cls, '__rmul__') !== undefined) ? toIndex(v) : null;
      if (k !== null) { const r = repeatSeq(cur, k); cur.length = 0; for (const x of r) cur.push(x); return cur; }
    } else if (cur instanceof PySet && !cur.frozen && v instanceof PySet && '|&-^'.includes(op)) return setInplace(op, cur, v);
    else if (cur instanceof PyDict && op === '|') { dictUpdate(cur, [v], EMPTY_KW, 'update'); return cur; } // takes pairs, too
    else if (cur instanceof PyBytes && cur.mut && op === '+') { const more = plain(v); if (!(more instanceof PyBytes)) throw err('TypeError', `can't concat ${typeName(v)} to ${typeName(cur)}`); for (const b of more.a.slice()) cur.a.push(b); return cur; }
    else if (cur instanceof PyBytes && cur.mut && op === '*' && isIntLike(v)) { cur.a = repeatSeq(cur, toBig(v)).a; return cur; }
    // 2 *= 'ab' repeats the text, but an object of another kind on the left has to know * itself
    if (op === '*' && repeats(plain(v)) && !repeats(plain(cur)) && (userish(cur) || cur instanceof PyDict || cur instanceof PySet || cur instanceof PyDictView || cur instanceof PyRange)) {
      const own = userish(cur) && userLookup(cur.cls, '__mul__') !== undefined || userish(v) && userLookup(v.cls, '__rmul__') !== undefined;
      const r = own ? dunderBinop(op, cur, v) : NOTIMPL;
      if (r === NOTIMPL) throw badOp('*=', cur, v);
      return r;
    }
  }
  try { return binop(op, cur, v); } catch (x) { throw x instanceof PyError && x.a === cur && x.b === v && x.a !== undefined ? badOp(op + '=', cur, v) : x; }
}
function execAug(s, env) {
  const t = s.target;
  if (t.k === 'Name') { const cur = loadName(t, env); storeName(t, augOp(s.op, cur, evalExpr(s.value, env)), env); return; }
  if (t.k === 'Attr') { const obj = evalExpr(t.obj, env), cur = getAttr(obj, t.name); setAttr(obj, t.name, augOp(s.op, cur, evalExpr(s.value, env))); return; }
  if (t.k === 'Index') {
    const obj = evalExpr(t.obj, env), ix = t.idx;
    if (ix.k === 'Slice') {
      const lo = evalOpt(ix.lo, env), hi = evalOpt(ix.hi, env), st = evalOpt(ix.step, env);
      setSlice(obj, lo, hi, st, augOp(s.op, getSlice(obj, lo, hi, st), evalExpr(s.value, env)));
      return;
    }
    const key = evalExpr(ix, env);
    setItem(obj, key, augOp(s.op, getItem(obj, key), evalExpr(s.value, env)));
    return;
  }
  throw err('SyntaxError', "'+=' and the like need a variable, an item or an attribute on the left", s.line);
}

// ---------- statements ----------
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
  let a, b, i, r;
  switch (s.k) {
    case 'Expr': evalExpr(s.e, env); return 0;
    case 'Assign':
      a = evalExpr(s.value, env); b = s.targets;
      for (i = 0; i < b.length; i++) assignTarget(b[i], a, env);
      return 0;
    case 'If':
      b = truthy(evalExpr(s.test, env)) ? s.body : s.orelse;
      for (i = 0; i < b.length; i++) if ((r = execStmt(b[i], env)) !== 0) return r;
      return 0;
    case 'Return': env.ret = s.value ? evalExpr(s.value, env) : null; return RET;
    case 'For':
      a = getIter(evalExpr(s.iter, env)); b = s.body;
      for (let x = a(); x !== DONE; x = a()) {
        if (s.target.k === 'Name') storeName(s.target, x, env); else assignTarget(s.target, x, env);
        r = 0;
        for (i = 0; i < b.length; i++) if ((r = execStmt(b[i], env)) !== 0) break;
        if (r === BRK) return 0;
        if (r === RET) return RET;
        tick();
      }
      return s.orelse.length ? execBlock(s.orelse, env) : 0;
    case 'While':
      b = s.body;
      while (truthy(evalExpr(s.test, env))) {
        r = 0;
        for (i = 0; i < b.length; i++) if ((r = execStmt(b[i], env)) !== 0) break;
        if (r === BRK) return 0;
        if (r === RET) return RET;
        CTX.line = s.line;
      }
      return s.orelse.length ? execBlock(s.orelse, env) : 0;
    case 'AugAssign': execAug(s, env); return 0;
    case 'Break': return BRK;
    case 'Continue': return CNT;
    case 'Pass': case 'Global': case 'Nonlocal': return 0;
  }
  return execRare(s, env);
}
function execRare(s, env) {
  switch (s.k) {
    case 'AnnAssign':
      if (s.value) assignTarget(s.target, evalExpr(s.value, env), env);
      else if (s.target.k !== 'Name') evalExpr(s.target.obj, env);
      if (env.isClass && s.target.k === 'Name') (env.ann || (env.ann = [])).push({ name: s.target.id, node: s.ann, has: !!s.value });
      return 0;
    case 'Def': {
      const decs = s.decorators.map(d => evalExpr(d, env));
      let f = makeFunc(s, env, s.name);
      if (s.tparams) { const te = typeParamEnv(s.tparams, f.parent, s.line); f.parent = te; f.annEnv = te; f.tparams = te.tparams; }
      for (let i = decs.length - 1; i >= 0; i--) f = callValue(decs[i], [f], null);
      storeName(s.target, f, env);
      return 0;
    }
    case 'Class': execClass(s, env); return 0;
    case 'Try': return execTry(s, env);
    case 'Raise': throw raiseError(s, env);
    case 'Del': for (const t of s.targets) delTarget(t, env); return 0;
    case 'Assert':
      if (!truthy(evalExpr(s.test, env))) {
        if (!s.msg) throw err('AssertionError', '', s.line);
        const m = evalExpr(s.msg, env), e = err('AssertionError', pyStr(m), s.line);
        e.args = [m];
        throw e;
      }
      return 0;
    case 'With': return withItems(s, 0, env);
    case 'Match': return execMatch(s, env);
    case 'Import':
      for (const a of s.names) {
        const m = importModule(a.name, s.line);
        storeName(a.target, a.as ? m : importModule(a.name.split('.')[0], s.line), env);
      }
      return 0;
    case 'ImportFrom': {
      if (s.level) throw err('ImportError', 'attempted relative import with no known parent package', s.line);
      const m = importModule(s.mod, s.line);
      for (const a of s.names) {
        if (a.name === '*') {
          const all = m.attrs.__all__;
          const names = all !== undefined ? toArray(all) : Object.keys(m.attrs).filter(k => !k.startsWith('_'));
          for (const k of names) CTX.globals[k] = m.attrs[k];
          continue;
        }
        let v = m.attrs[a.name];
        if (v === undefined) {
          try { v = importModule(s.mod + '.' + a.name, s.line); }
          catch (x) { const e = err('ImportError', `cannot import name '${a.name}' from '${s.mod}'`, s.line); e.about = { name: s.mod }; e.hint = () => attrHint(m, a.name, null); throw e; }
        }
        storeName(a.target, v, env);
      }
      return 0;
    }
    case 'TypeAlias': {
      const outer = env.isClass ? env.parent : env, te = s.tparams ? typeParamEnv(s.tparams, outer, s.line) : null;
      storeName(s.target, makeTypeAlias(s.name, () => evalExpr(s.value, frame(new NS(), te || outer, false, null)), te ? te.tparams : new PyTuple([])), env);
      return 0;
    }
  }
  throw err('SyntaxError', 'unsupported statement', s.line);
}

// ---------- exceptions ----------
// Errors raised inside the interpreter are PyErrors that know only their type name; the exception object
// that Python code sees (except E as e) is made when it is needed.
function excClassOf(pe) { return pe.exc ? pe.exc.cls : (T[pe.pyType] instanceof PyClass && T[pe.pyType].layout === 'exc' ? T[pe.pyType] : T.Exception); }
function excMatches(pe, cls) { return isSubclass(excClassOf(pe), cls); }
const isStopIteration = pe => excMatches(pe, T.StopIteration);
// What an error knows besides its text: raise AttributeError('...', name='x', obj=y).
const aboutKeys = cls => (isSubclass(cls, T.NameError) ? ['name'] : isSubclass(cls, T.AttributeError) ? ['name', 'obj'] : isSubclass(cls, T.ImportError) ? ['name', 'path'] : null);
function newExc(cls, args) {
  const e = new PyInstance(cls);
  e.args = new PyTuple(args); e.cause = null; e.context = null; e.notes = null;
  return e;
}
function excOf(pe) {
  if (!pe.exc) { pe.exc = newExc(excClassOf(pe), pe.args ? pe.args : pe.message ? [pe.message] : []); pe.exc.hint = pe.hint; pe.exc.about = pe.about; }
  return pe.exc;
}
function pyErrOf(exc, line) {
  const pe = new PyError(exc.cls.name, '', line);
  pe.exc = exc;
  return pe;
}
function excMessage(pe) {
  if (!pe.exc) return pe.message;
  try { return pyStr(pe.exc); } catch (x) { return '<exception str() failed>'; }
}
// Turns what a JavaScript catch got into a Python exception, or null when Python code must not catch it
// (time and output limits, and bugs in the interpreter itself).
function catchable(x) {
  if (x instanceof PyError) return x;
  // A full JavaScript stack is Python's RecursionError. No regular expressions here: the stack may still be
  // nearly full, and compiling one can fail with a SyntaxError of its own (which this check also catches).
  if (x instanceof Error && !(x instanceof TimeLimit) && !(x instanceof OutputLimit)) {
    const m = typeof x.message === 'string' ? x.message : '';
    if (m.indexOf('call stack') >= 0 || m.indexOf('too much recursion') >= 0) { CTX.deep = true; const pe = err('RecursionError', 'maximum recursion depth exceeded'); pe.line = CTX.line; return pe; }
    if (x instanceof RangeError) { const pe = err('MemoryError', 'a value got too big'); pe.line = CTX.line; return pe; }
  }
  return null;
}
function raiseError(s, env) {
  if (!s.exc) {
    const cur = CTX.excStack[CTX.excStack.length - 1];
    if (!cur) return err('RuntimeError', 'No active exception to reraise', s.line);
    return cur;
  }
  let v = evalExpr(s.exc, env);
  if (v instanceof PyClass) {
    if (!isSubclass(v, T.BaseException)) return err('TypeError', 'exceptions must derive from BaseException', s.line);
    v = callValue(v, [], null);
  }
  if (!(v instanceof PyInstance && isSubclass(v.cls, T.BaseException))) return err('TypeError', 'exceptions must derive from BaseException', s.line);
  if (s.cause) {
    let c = evalExpr(s.cause, env);
    if (c instanceof PyClass) c = callValue(c, [], null);
    v.cause = c;
  }
  const cur = CTX.excStack[CTX.excStack.length - 1];
  if (cur && cur.exc !== v && !v.context) v.context = excOf(cur);
  return pyErrOf(v, s.line);
}
function handlerMatches(h, pe, env) {
  if (!h.type) return true;
  const t = evalExpr(h.type, env);
  const types = t instanceof PyTuple ? t.items : [t];
  const cls = excClassOf(pe);
  for (const c of types) {
    if (!(c instanceof PyClass) || !isSubclass(c, T.BaseException)) throw err('TypeError', 'catching classes that do not inherit from BaseException is not allowed', h.line);
    if (isSubclass(cls, c)) return true;
  }
  return false;
}
function runHandler(h, pe, env) {
  if (h.target) storeName(h.target, excOf(pe), env);
  CTX.excStack.push(pe);
  try { return execBlock(h.body, env); }
  finally {
    CTX.excStack.pop();
    if (h.target) { const vars = h.target.sc === SC_G ? CTX.globals : h.target.sc === SC_F ? frameUp(env, h.target.up).vars : env.vars; delete vars[h.target.id]; }
  }
}
// except*: each clause takes the part of an exception group that matches it; the rest goes on.
function makeGroup(cls, msg, items) {
  if (cls === T.BaseExceptionGroup && items.every(e => isSubclass(e.cls, T.Exception))) cls = T.ExceptionGroup;
  const g = newExc(cls, [msg, items]);
  g.d.message = msg; g.d.exceptions = new PyTuple(items);
  return g;
}
function splitGroup(exc, types) {
  const hit = e => types.some(c => isSubclass(e.cls, c));
  if (hit(exc)) return [exc, null];
  if (!isSubclass(exc.cls, T.BaseExceptionGroup)) return [null, exc];
  const ms = [], rs = [];
  for (const sub of exc.d.exceptions.items) { const [m, r] = splitGroup(sub, types); if (m) ms.push(m); if (r) rs.push(r); }
  const part = items => { const g = makeGroup(exc.cls, exc.d.message, items); g.cause = exc.cause; g.context = exc.context; return g; };
  return [ms.length ? (rs.length ? part(ms) : exc) : null, rs.length ? (ms.length ? part(rs) : exc) : null];
}
function runStarHandlers(s, pe, env) {
  const exc = excOf(pe), naked = !isSubclass(exc.cls, T.BaseExceptionGroup);
  let rest = naked ? makeGroup(T.BaseExceptionGroup, '', [exc]) : exc;
  const raised = [];
  for (const h of s.handlers) {
    if (!rest) break;
    const t = evalExpr(h.type, env), types = t instanceof PyTuple ? t.items : [t];
    for (const c of types) {
      if (!(c instanceof PyClass) || !isSubclass(c, T.BaseException)) throw err('TypeError', 'catching classes that do not inherit from BaseException is not allowed', h.line);
      if (isSubclass(c, T.BaseExceptionGroup)) throw err('TypeError', 'catching ExceptionGroup with except* is not allowed. Use except instead.', h.line);
    }
    const [m, r] = splitGroup(rest, types);
    if (!m) continue;
    rest = r;
    const mpe = pyErrOf(m, pe.line);
    try { runHandler(h, mpe, env); }
    catch (x) { const p2 = catchable(x); if (!p2) throw x; const e2 = excOf(p2); if (e2 !== m) raised.push(e2); else rest = rest ? makeGroup(exc.cls, exc.d ? exc.d.message : '', [m, ...rest.d.exceptions.items]) : m; }
  }
  if (raised.length) throw pyErrOf(makeGroup(T.BaseExceptionGroup, '', rest ? [...raised, rest] : raised), pe.line);
  if (rest) throw naked && rest.d.exceptions.items.length === 1 && rest.d.exceptions.items[0] === exc ? pe : pyErrOf(rest, pe.line);
  return 0;
}
function execTry(s, env) {
  let r = 0, fatal = false;
  try {
    let pe = null;
    try { r = execBlock(s.body, env); }
    catch (x) { pe = catchable(x); if (!pe) { fatal = true; throw x; } }
    if (pe && s.handlers.length && s.handlers[0].star) r = runStarHandlers(s, pe, env);
    else if (pe) {
      let h = null;
      for (const cand of s.handlers) if (handlerMatches(cand, pe, env)) { h = cand; break; }
      if (!h) throw pe;
      r = runHandler(h, pe, env);
    } else if (r === 0 && s.orelse.length) r = execBlock(s.orelse, env);
  } catch (x) {
    if (!catchable(x)) fatal = true;
    throw x;
  } finally {
    if (s.finalbody.length && !fatal) {
      const fr = execBlock(s.finalbody, env);
      if (fr !== 0) return fr; // a return/break/continue in 'finally' wins
    }
  }
  return r;
}
function lookupSpecial(obj, name) {
  if (obj !== null && typeof obj === 'object' && obj.cls) return classLookup(obj.cls, name);
  return undefined;
}
function withItems(s, i, env) {
  if (i === s.items.length) return execBlock(s.body, env);
  const item = s.items[i], mgr = evalExpr(item.ctx, env);
  const enter = lookupSpecial(mgr, '__enter__'), exit = lookupSpecial(mgr, '__exit__');
  if (enter === undefined || exit === undefined) throw err('TypeError', `'${typeName(mgr)}' object does not support the context manager protocol`, s.line);
  const val = callDunder(enter, mgr, []);
  if (item.target) assignTarget(item.target, val, env);
  let r;
  try { r = withItems(s, i + 1, env); }
  catch (x) {
    const pe = catchable(x);
    if (!pe) throw x;
    const exc = excOf(pe);
    CTX.excStack.push(pe);
    let suppress;
    try { suppress = truthy(callDunder(exit, mgr, [exc.cls, exc, null])); } finally { CTX.excStack.pop(); }
    if (suppress) return 0;
    throw pe;
  }
  callDunder(exit, mgr, [null, null, null]);
  return r;
}

// ---------- match / case ----------
function execMatch(s, env) {
  const v = evalExpr(s.subject, env);
  for (const c of s.cases) {
    if (matchPattern(c.pattern, v, env) && (!c.guard || truthy(evalExpr(c.guard, env)))) return execBlock(c.body, env);
  }
  return 0;
}
const SELF_MATCH = new Set(['bool', 'bytearray', 'bytes', 'dict', 'float', 'frozenset', 'int', 'list', 'set', 'str', 'tuple']);
function matchSeqItems(v) {
  if (typeof v === 'string' || v instanceof PyBytes || v instanceof PyDict) return null;
  if (Array.isArray(v)) return v;
  if (v instanceof PyTuple) return v.items;
  if (v instanceof PyRange) return toArray(v);
  if (v instanceof PyInstance && v.cls.seqMatch) return toArray(v);
  return null;
}
function matchPattern(p, v, env) {
  switch (p.p) {
    case 'wild': return true;
    case 'capture': storeName(p.target, v, env); return true;
    case 'lit': return truthy(eqOp(v, evalExpr(p.e, env)));
    case 'single': return v === p.v;
    case 'value': return truthy(eqOp(v, evalExpr(p.e, env)));
    case 'as': if (!matchPattern(p.pat, v, env)) return false; storeName(p.target, v, env); return true;
    case 'or': for (const a of p.alts) if (matchPattern(a, v, env)) return true; return false;
    case 'seq': {
      const items = matchSeqItems(v);
      if (!items) return false;
      const star = p.items.findIndex(x => x.p === 'star'), n = p.items.length;
      if (star < 0) {
        if (items.length !== n) return false;
        for (let i = 0; i < n; i++) if (!matchPattern(p.items[i], items[i], env)) return false;
        return true;
      }
      if (items.length < n - 1) return false;
      const after = n - star - 1;
      for (let i = 0; i < star; i++) if (!matchPattern(p.items[i], items[i], env)) return false;
      for (let i = 0; i < after; i++) if (!matchPattern(p.items[star + 1 + i], items[items.length - after + i], env)) return false;
      if (p.items[star].target) storeName(p.items[star].target, items.slice(star, items.length - after), env);
      return true;
    }
    case 'map': {
      if (!(v instanceof PyDict)) return false;
      const used = [];
      for (let i = 0; i < p.keys.length; i++) {
        const k = evalExpr(p.keys[i], env);
        let x = dictGet(v, k);
        if (x === undefined && v.cls) { try { x = getItem(v, k); } catch (e) { x = undefined; } }
        if (x === undefined || !matchPattern(p.pats[i], x, env)) return false;
        used.push(k);
      }
      if (p.target) {
        const rest = dictCopy(v);
        for (const k of used) dictDel(rest, k);
        storeName(p.target, rest, env);
      }
      return true;
    }
    case 'class': {
      const cls = evalExpr(p.cls, env);
      if (!(cls instanceof PyClass)) throw err('TypeError', 'called match pattern must be a class');
      if (!isSubclass(typeOf(v), cls)) return false;
      if (p.args.length) {
        if (!cls.user && SELF_MATCH.has(cls.name) && !userLookup(typeOf(v), '__match_args__')) {
          if (p.args.length > 1) throw err('TypeError', `${cls.name}() accepts 1 positional sub-pattern (${p.args.length} given)`);
          if (!matchPattern(p.args[0], v, env)) return false;
        } else {
          const ma = classLookup(cls, '__match_args__');
          const names = ma === undefined ? [] : seqItems(ma);
          if (p.args.length > names.length) throw err('TypeError', `${cls.name}() accepts ${names.length} positional sub-pattern${names.length === 1 ? '' : 's'} (${p.args.length} given)`);
          for (let i = 0; i < p.args.length; i++) {
            let x;
            try { x = getAttr(v, names[i]); } catch (e) { if (e instanceof PyError && excMatches(e, T.AttributeError)) return false; throw e; }
            if (!matchPattern(p.args[i], x, env)) return false;
          }
        }
      }
      for (const { name, pat } of p.kwargs) {
        let x;
        try { x = getAttr(v, name); } catch (e) { if (e instanceof PyError && excMatches(e, T.AttributeError)) return false; throw e; }
        if (!matchPattern(pat, x, env)) return false;
      }
      return true;
    }
  }
  return false;
}

// ---------- functions ----------
function makeFunc(node, env, name) {
  const P = node.params, defaults = [];
  let kwd = null;
  for (const a of P.args) if (a.def) defaults.push(evalExpr(a.def, env));
  for (const a of P.kwonly) if (a.def) (kwd || (kwd = new NS()))[a.name] = evalExpr(a.def, env);
  const parent = env.isClass ? env.parent : env;
  const f = new PyFunc(name, P, defaults, kwd, node.k === 'Lambda' ? node.lbody : node.body, parent, node);
  f.g = CTX.globals;
  if (env.isClass) { f.qualname = (env.vars.__qualname__ || '') + '.' + name; f.ce = env; }
  else if (env.f) f.qualname = env.f.qualname + '.<locals>.' + name;
  f.doc = node.doc === undefined ? null : node.doc;
  if (P.ann) { f.annP = P.ann; f.annEnv = env; } // worked out when first asked for, as in Python 3.14
  return f;
}
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
function nameList(ns) {
  const q = ns.map(n => `'${n}'`);
  return q.length === 1 ? q[0] : q.length === 2 ? q.join(' and ') : q.slice(0, -1).join(', ') + ', and ' + q[q.length - 1];
}
function bindArgs(f, args, kw, vars) {
  const P = f.P, ps = P.args, n = ps.length, fname = f.qualname + '()';
  const np = Math.min(args.length, n);
  for (let i = 0; i < np; i++) vars[ps[i].name] = args[i];
  if (args.length > n) {
    if (P.vararg === null) {
      const nd = f.defaults.length, given = args.length;
      const takes = nd ? `from ${n - nd} to ${n}` : String(n);
      throw err('TypeError', `${fname} takes ${takes} positional argument${n === 1 && !nd ? '' : 's'} but ${given} ${given === 1 ? 'was' : 'were'} given`);
    }
    vars[P.vararg] = new PyTuple(args.slice(n));
  } else if (P.vararg !== null) vars[P.vararg] = new PyTuple([]);
  let kwd = P.kwarg !== null ? new PyDict() : null;
  if (kw !== null) {
    for (const k in kw) {
      let i = -1;
      for (let j = 0; j < n; j++) if (ps[j].name === k) { i = j; break; }
      if (i >= P.posonly) {
        if (i < np) throw err('TypeError', `${fname} got multiple values for argument '${k}'`);
        vars[k] = kw[k]; continue;
      }
      if (P.kwonly.some(q => q.name === k)) { vars[k] = kw[k]; continue; }
      if (kwd !== null) { dictSet(kwd, k, kw[k]); continue; }
      if (i >= 0) throw err('TypeError', `${fname} got some positional-only arguments passed as keyword arguments: '${ps.slice(0, P.posonly).map(q => q.name).filter(q => q in kw).join(', ')}'`);
      throw wrongKw(fname.slice(0, -2), k, [...ps.slice(P.posonly), ...P.kwonly].map(q => q.name));
    }
  }
  const firstDef = n - f.defaults.length;
  let missing = null;
  for (let i = np; i < n; i++) {
    const p = ps[i].name;
    if (vars[p] === undefined) {
      if (i >= firstDef) vars[p] = f.defaults[i - firstDef];
      else (missing || (missing = [])).push(p);
    }
  }
  if (missing) throw err('TypeError', `${fname} missing ${plural(missing.length, 'required positional argument')}: ${nameList(missing)}`);
  for (const q of P.kwonly) {
    if (vars[q.name] === undefined) {
      const dv = f.kwdefaults !== null ? f.kwdefaults[q.name] : undefined;
      if (dv !== undefined) vars[q.name] = dv;
      else (missing || (missing = [])).push(q.name);
    }
  }
  if (missing) throw err('TypeError', `${fname} missing ${plural(missing.length, 'required keyword-only argument')}: ${nameList(missing)}`);
  if (kwd !== null) vars[P.kwarg] = kwd;
}
// A built-in function that CPython writes in Python, so its arguments can be given by name: named('choices(a, b=, *, k=)', fn).
// fn(a, o) gets them in order, undefined where one is not given; o holds those after the *, null where one is not given.
function named(sig, fn) {
  const [, qualname, list] = /^(.*)\((.*)\)$/.exec(sig), all = list.split(', '), star = all.indexOf('*'), opt = n => n.endsWith('='), bare = n => n.replace('=', '');
  const args = star < 0 ? all : all.slice(0, star), only = star < 0 ? [] : all.slice(star + 1);
  const f = {
    qualname, defaults: args.filter(opt).map(() => undefined), kwdefaults: Object.fromEntries(only.map(n => [bare(n), null])),
    P: { args: args.map(n => ({ name: bare(n) })), kwonly: only.map(n => ({ name: bare(n) })), vararg: null, kwarg: null, posonly: 0 },
  };
  return (a, kw) => {
    if (!kw && a.length === args.length && !only.length) return fn(a);
    const vars = new NS();
    bindArgs(f, a, kw || null, vars);
    return fn(f.P.args.map(p => vars[p.name]), vars);
  };
}
function argVars(f, args, kw) {
  const P = f.P, vars = new NS();
  if (P.simple && kw === null && args.length === P.args.length) {
    const ps = P.args;
    for (let i = 0; i < ps.length; i++) vars[ps[i].name] = args[i];
  } else bindArgs(f, args, kw, vars);
  return vars;
}
function genCall(f, args, kw) {
  const env = frame(argVars(f, args, kw), f.parent, false, f), node = f.node;
  if (node.isAsync && node.agen === undefined) node.agen = !!node.isGen && hasYield(node);
  return new PyGen(f, env, node.isAsync ? (node.agen ? 'agen' : 'coro') : 'gen', () => genFuncBody(f, env), f.name);
}
function callFunc(f, args, kw) {
  if (f.node.isGen || f.node.isAsync) return genCall(f, args, kw);
  const env = frame(argVars(f, args, kw), f.parent, false, f), body = f.body;
  if (++CTX.depth >= CTX.recLimit) { CTX.depth--; throw err('RecursionError', 'maximum recursion depth exceeded'); }
  const saved = CTX.frame, savedLine = CTX.line, savedG = CTX.globals;
  CTX.frame = env;
  CTX.globals = f.g;
  try {
    for (let i = 0, r; i < body.length; i++) if ((r = execStmt(body[i], env)) !== 0) return r === RET ? env.ret : null;
    return null;
  } catch (x) {
    if (x instanceof RangeError) throw catchable(x);
    if (x instanceof PyError && !x.line) x.line = CTX.line;
    throw x;
  } finally { CTX.depth--; CTX.frame = saved; CTX.line = savedLine; CTX.globals = savedG; }
}
function hasYield(node) { // an 'async def' with a 'yield' is an async generator
  let found = false;
  const walk = x => {
    if (found || x === null || typeof x !== 'object') return;
    if (Array.isArray(x)) { x.forEach(walk); return; }
    if (x.k === 'Yield' || x.k === 'YieldFrom') { found = true; return; }
    if (SCOPE_KINDS.has(x.k)) return;
    for (const k in x) if (k !== 'line') walk(x[k]);
  };
  node.body.forEach(walk);
  return found;
}
function callValue(fn, args, kw) {
  if (fn instanceof PyFunc) return callFunc(fn, args, kw);
  if (fn instanceof PyBuiltin || fn instanceof PyBound) {
    if (kw) checkKw(fn, kw);
    return BOXES ? boxedCall(fn.fn, args, kw) : fn.fn(args, kw);
  }
  if (fn instanceof PyMethod) {
    const f = fn.f, a = [fn.self];
    for (let i = 0; i < args.length; i++) a.push(args[i]);
    return f instanceof PyFunc ? callFunc(f, a, kw) : callValue(f, a, kw);
  }
  if (fn instanceof PyClass) {
    if (fn.fast === null) return callClass(fn, args, kw);
    if (kw && fn.fast.length < 2) noKw(fn.name, kw);
    return fn.fast(args, kw);
  }
  if (fn instanceof PyGenericAlias) {
    const r = callValue(fn.origin, args, kw);
    if (r instanceof PyInstance && r.d) r.d.__orig_class__ = fn;
    return r;
  }
  if (fn !== null && typeof fn === 'object') {
    if (fn.cls) { const c = userLookup(fn.cls, '__call__'); if (c !== undefined) return callDunder(c, fn, args, kw); }
    if (fn instanceof PyStaticMethod) return callValue(fn.f, args, kw);
  }
  throw err('TypeError', `'${typeName(fn)}' object is not callable`);
}
// Calls a method found in a class (a dunder, usually) on self.
function callDunder(f, self, args, kw) {
  if (f instanceof PyFunc) { const a = [self]; for (let i = 0; i < args.length; i++) a.push(args[i]); return callFunc(f, a, kw || null); }
  if (f instanceof PyBuiltin) {
    if (!f.meth) return f.fn(args, kw || null);
    const a = [self]; for (let i = 0; i < args.length; i++) a.push(args[i]);
    return f.fn(a, kw || null);
  }
  return callValue(descGet(f, self, typeOf(self)), args, kw || null);
}

// ---------- generators and coroutines ----------
// A Python generator runs as a JavaScript generator. Only the statements and expressions that contain a
// yield (marked .y by the parser) run step by step; everything else runs at full speed.
class PyGen {
  constructor(f, env, kind, start, name) { this.f = f; this.env = env; this.kind = kind; this.start = start; this.name = name; this.it = null; this.state = 0; this.ret = null; this.g = f ? f.g : CTX.globals; }
  typ() { return this.kind === 'coro' ? T.coroutine : this.kind === 'agen' ? T.async_generator : T.generator; }
}
const GEN_NEW = 0, GEN_SUSPENDED = 1, GEN_RUNNING = 2, GEN_DONE = 3;
// Resumes g (mode 0: send val, 1: throw val) until its next yield; returns the yielded value, or DONE.
function genStep(g, mode, val) {
  if (g.state === GEN_DONE) { if (mode === 1) throw val; return DONE; }
  if (g.state === GEN_RUNNING) throw err('ValueError', `${g.kind === 'coro' ? 'coroutine' : 'generator'} already executing`);
  if (g.it === null) {
    if (mode === 0 && val !== null && val !== undefined) throw err('TypeError', "can't send non-None value to a just-started generator");
    if (mode === 1) { g.state = GEN_DONE; throw val; }
    g.it = g.start();
  }
  if (++CTX.depth >= CTX.recLimit) { CTX.depth--; throw err('RecursionError', 'maximum recursion depth exceeded'); }
  g.state = GEN_RUNNING;
  const saved = CTX.frame, savedLine = CTX.line, savedG = CTX.globals;
  CTX.frame = g.env;
  CTX.globals = g.g;
  let r;
  try {
    r = mode === 1 ? g.it.throw(val) : g.it.next(val);
  } catch (x) {
    g.state = GEN_DONE;
    if (x instanceof PyError && isStopIteration(x) && !(mode === 1 && x === val)) {
      throw err('RuntimeError', `${g.kind === 'coro' ? 'coroutine' : 'generator'} raised StopIteration`);
    }
    if (x instanceof RangeError) throw catchable(x);
    throw x;
  } finally {
    CTX.depth--; CTX.frame = saved; CTX.line = savedLine; CTX.globals = savedG;
    if (g.state === GEN_RUNNING) g.state = GEN_SUSPENDED;
  }
  if (r.done) { g.state = GEN_DONE; g.ret = r.value; return DONE; }
  return r.value;
}
const genNext = g => genStep(g, 0, null);
function stopIteration(value) {
  const e = err('StopIteration', '');
  if (value !== null && value !== undefined) e.args = [value];
  return e;
}
function genSend(g, v) { const r = genStep(g, 0, v); if (r === DONE) throw stopIteration(g.ret); return r; }
function genThrow(g, exc) { const r = genStep(g, 1, exc); if (r === DONE) throw stopIteration(g.ret); return r; }
function genClose(g) {
  if (g.state === GEN_NEW || g.state === GEN_DONE) { g.state = GEN_DONE; return null; }
  const ge = pyErrOf(newExc(T.GeneratorExit, []), CTX.line);
  try { genStep(g, 1, ge); }
  catch (x) {
    if (x === ge || (x instanceof PyError && (excMatches(x, T.GeneratorExit) || isStopIteration(x)))) return null;
    throw x;
  }
  if (g.state !== GEN_DONE) throw err('RuntimeError', 'generator ignored GeneratorExit');
  return null;
}
function* genAsyncComp(e, gi, env, src, acc) {
  const g = e.gens[gi], last = gi + 1 === e.gens.length;
  const ait = g.isAsync ? callMethod(src, '__aiter__', [], null) : null, next = g.isAsync ? null : getIter(src);
  for (;;) {
    let x;
    if (ait !== null) {
      try { x = yield* awaitValue(callMethod(ait, '__anext__', [], null)); }
      catch (y) { if (y instanceof PyError && excMatches(y, T.StopAsyncIteration)) break; throw y; }
    } else if ((x = next()) === DONE) break;
    tick();
    assignTarget(g.target.y ? yield* readyTarget(g.target, env) : g.target, x, env);
    let ok = true;
    for (const c of g.ifs) if (!truthy(yield* gval(c, env))) { ok = false; break; }
    if (!ok) continue;
    if (!last) yield* genAsyncComp(e, gi + 1, env, yield* gval(e.gens[gi + 1].iter, env), acc);
    else if (e.kind === 'list') acc.push(yield* gval(e.elt, env));
    else if (e.kind === 'set') setAdd(acc, yield* gval(e.elt, env));
    else { const k = yield* gval(e.elt, env); dictSet(acc, k, yield* gval(e.value, env)); }
  }
}
function* genFuncBody(f, env) {
  const r = yield* genBlock(f.body, env);
  return r === RET ? env.ret : null;
}
function* genExpBody(e, env, it0) { yield* genCompLoop(e, 0, env, it0); }
function* genCompLoop(e, gi, env, next) {
  const g = e.gens[gi], last = gi + 1 === e.gens.length;
  outer: for (let x = next(); x !== DONE; x = next()) {
    tick();
    assignTarget(g.target, x, env);
    for (const c of g.ifs) if (!truthy(evalExpr(c, env))) continue outer;
    if (last) yield evalExpr(e.elt, env);
    else yield* genCompLoop(e, gi + 1, env, getIter(evalExpr(e.gens[gi + 1].iter, env)));
  }
}
function* genBlock(body, env) {
  for (let i = 0; i < body.length; i++) {
    const s = body[i];
    const r = s.y ? yield* genStmt(s, env) : execStmt(s, env);
    if (r !== 0) return r;
  }
  return 0;
}
const gval = function* (e, env) { return e.y ? yield* genEval(e, env) : evalExpr(e, env); };
// Copies of a node in which the parts that wait (with a yield or an await inside) are worked out already.
const readyPart = function* (e, env) { return e && e.y ? { k: 'Val', v: yield* genEval(e, env) } : e; };
function* readyTarget(t, env) {
  if (!t.y) return t;
  const c = Object.assign({}, t);
  if (t.items) { c.items = []; for (const x of t.items) c.items.push(yield* readyTarget(x, env)); }
  else if (t.k === 'Starred') c.e = yield* readyTarget(t.e, env);
  else { c.obj = { k: 'Val', v: yield* gval(t.obj, env) }; if (t.idx) c.idx = yield* readyPart(t.idx, env); }
  return c;
}
function* readyDef(s, env) { // decorators and default values of a def or a lambda, bases and keywords of a class
  const c = Object.assign({}, s), each = function* (list, key) {
    const out = [];
    for (const x of list) out.push(x[key] ? Object.assign({}, x, { [key]: yield* readyPart(x[key], env) }) : x);
    return out;
  };
  if (s.decorators) { c.decorators = []; for (const d of s.decorators) c.decorators.push(yield* readyPart(d, env)); }
  if (s.params) c.params = Object.assign({}, s.params, { args: yield* each(s.params.args, 'def'), kwonly: yield* each(s.params.kwonly, 'def') });
  if (s.bases) { c.bases = yield* each(s.bases, 'e'); c.keywords = yield* each(s.keywords, 'e'); }
  return c;
}
function* genStmt(s, env) {
  tick();
  CTX.line = s.line;
  switch (s.k) {
    case 'Expr': yield* genEval(s.e, env); return 0;
    case 'Assign': { const v = yield* gval(s.value, env); for (const t of s.targets) assignTarget(yield* readyTarget(t, env), v, env); return 0; }
    case 'AnnAssign': if (s.value) { const v = yield* gval(s.value, env); assignTarget(yield* readyTarget(s.target, env), v, env); } return 0;
    case 'AugAssign': {
      const t = yield* readyTarget(s.target, env);
      if (t.k === 'Name') { const cur = loadName(t, env); storeName(t, augOp(s.op, cur, yield* gval(s.value, env)), env); return 0; }
      if (t.k === 'Attr') { const obj = evalExpr(t.obj, env), cur = getAttr(obj, t.name); setAttr(obj, t.name, augOp(s.op, cur, yield* gval(s.value, env))); return 0; }
      const obj = evalExpr(t.obj, env), key = evalExpr(t.idx, env);
      setItem(obj, key, augOp(s.op, getItem(obj, key), yield* gval(s.value, env)));
      return 0;
    }
    case 'Return': env.ret = s.value ? yield* gval(s.value, env) : null; return RET;
    case 'If': return truthy(yield* gval(s.test, env)) ? yield* genBlock(s.body, env) : yield* genBlock(s.orelse, env);
    case 'While':
      while (truthy(yield* gval(s.test, env))) {
        const r = yield* genBlock(s.body, env);
        if (r === BRK) return 0;
        if (r === RET) return RET;
        tick();
      }
      return yield* genBlock(s.orelse, env);
    case 'For': {
      const src = yield* gval(s.iter, env);
      if (s.isAsync) {
        const ait = callMethod(src, '__aiter__', [], null);
        for (;;) {
          let x;
          try { x = yield* awaitValue(callMethod(ait, '__anext__', [], null)); }
          catch (e) { if (e instanceof PyError && excMatches(e, T.StopAsyncIteration)) break; throw e; }
          assignTarget(s.target.y ? yield* readyTarget(s.target, env) : s.target, x, env);
          const r = yield* genBlock(s.body, env);
          if (r === BRK) return 0;
          if (r === RET) return RET;
        }
        return yield* genBlock(s.orelse, env);
      }
      const next = getIter(src);
      for (let x = next(); x !== DONE; x = next()) {
        assignTarget(s.target.y ? yield* readyTarget(s.target, env) : s.target, x, env);
        const r = yield* genBlock(s.body, env);
        if (r === BRK) return 0;
        if (r === RET) return RET;
        tick();
      }
      return yield* genBlock(s.orelse, env);
    }
    case 'Try': {
      let r = 0, fatal = false;
      try {
        let pe = null;
        try { r = yield* genBlock(s.body, env); }
        catch (x) { pe = catchable(x); if (!pe) { fatal = true; throw x; } }
        if (pe) {
          let h = null;
          for (const cand of s.handlers) if (handlerMatches(cand.type && cand.type.y ? { type: yield* readyPart(cand.type, env), line: cand.line } : cand, pe, env)) { h = cand; break; }
          if (!h) throw pe;
          if (h.target) storeName(h.target, excOf(pe), env);
          CTX.excStack.push(pe);
          try { r = yield* genBlock(h.body, env); } finally { CTX.excStack.splice(CTX.excStack.lastIndexOf(pe), 1); }
        } else if (r === 0 && s.orelse.length) r = yield* genBlock(s.orelse, env);
      } catch (x) {
        if (!catchable(x)) fatal = true;
        throw x;
      } finally {
        if (s.finalbody.length && !fatal) {
          const fr = yield* genBlock(s.finalbody, env);
          if (fr !== 0) return fr; // eslint-disable-line no-unsafe-finally
        }
      }
      return r;
    }
    case 'With': return yield* genWith(s, 0, env);
    case 'Match': {
      const v = yield* gval(s.subject, env);
      for (const c of s.cases) if (matchPattern(c.pattern, v, env) && (!c.guard || truthy(yield* gval(c.guard, env)))) return yield* genBlock(c.body, env);
      return 0;
    }
    case 'Raise': { const exc = yield* readyPart(s.exc, env); throw raiseError({ exc, cause: yield* readyPart(s.cause, env), line: s.line }, env); }
    case 'Assert': {
      const v = yield* gval(s.test, env);
      return truthy(v) ? 0 : execStmt(Object.assign({}, s, { test: { k: 'Val', v: false }, msg: yield* readyPart(s.msg, env) }), env);
    }
    case 'Del': for (const t of s.targets) delTarget(yield* readyTarget(t, env), env); return 0;
    case 'Def': case 'Class': return execStmt(yield* readyDef(s, env), env);
  }
  return execStmt(s, env);
}
function* genWith(s, i, env) {
  if (i === s.items.length) return yield* genBlock(s.body, env);
  const item = s.items[i], mgr = yield* gval(item.ctx, env);
  const aw = s.isAsync;
  const enter = lookupSpecial(mgr, aw ? '__aenter__' : '__enter__'), exit = lookupSpecial(mgr, aw ? '__aexit__' : '__exit__');
  if (enter === undefined || exit === undefined) throw err('TypeError', `'${typeName(mgr)}' object does not support the ${aw ? 'asynchronous ' : ''}context manager protocol`, s.line);
  let val = callDunder(enter, mgr, []);
  if (aw) val = yield* awaitValue(val);
  if (item.target) assignTarget(yield* readyTarget(item.target, env), val, env);
  let r;
  try { r = yield* genWith(s, i + 1, env); }
  catch (x) {
    const pe = catchable(x);
    if (!pe) throw x;
    const exc = excOf(pe);
    let res = callDunder(exit, mgr, [exc.cls, exc, null]);
    if (aw) res = yield* awaitValue(res);
    if (truthy(res)) return 0;
    throw pe;
  }
  const res = callDunder(exit, mgr, [null, null, null]);
  if (aw) yield* awaitValue(res);
  return r;
}
// yield from / await: runs the inner generator, passing what is sent and thrown in, and returns its value.
function* delegate(sub) {
  if (!(sub instanceof PyGen)) {
    const next = getIter(sub);
    for (let x = next(); x !== DONE; x = next()) yield x;
    return null;
  }
  let mode = 0, val = null;
  for (;;) {
    let r;
    try { r = genStep(sub, mode, val); }
    catch (x) { throw x; }
    if (r === DONE) return sub.ret;
    try { val = yield r; mode = 0; }
    catch (x) {
      if (x instanceof PyError && excMatches(x, T.GeneratorExit)) { genClose(sub); throw x; }
      mode = 1; val = x;
    }
  }
}
function* awaitValue(v) {
  if (v instanceof PyGen && v.kind === 'coro') return yield* delegate(v);
  if (v !== null && typeof v === 'object' && v.cls) {
    const f = userLookup(v.cls, '__await__');
    if (f !== undefined) return yield* delegate(callDunder(f, v, []));
  }
  if (v instanceof PyGen && v.isIterCoro) return yield* delegate(v);
  throw err('TypeError', `'${typeName(v)}' object can't be awaited`);
}
// Async generators: their yields reach whoever drives them as an AgenYield, so __anext__ can tell the values
// they yield from the awaits inside them, which go on up to the event loop.
class AgenYield { constructor(v) { this.v = v; } }
function* agenStep(ag, mode, val) {
  for (;;) {
    const r = genStep(ag, mode, val);
    if (r === DONE) throw err('StopAsyncIteration', '');
    if (r instanceof AgenYield) return r.v;
    try { val = yield r; mode = 0; } catch (x) { mode = 1; val = x; }
  }
}
const agenAwait = (ag, mode, val, name) => new PyGen(null, ag.env, 'coro', () => agenStep(ag, mode, val), name);
function* agenClose(ag) {
  if (ag.state === GEN_NEW || ag.state === GEN_DONE) { ag.state = GEN_DONE; return null; }
  let mode = 1, val = pyErrOf(newExc(T.GeneratorExit, []), CTX.line);
  for (;;) {
    let r;
    try { r = genStep(ag, mode, val); }
    catch (x) { if (x instanceof PyError && (excMatches(x, T.GeneratorExit) || excMatches(x, T.StopAsyncIteration))) return null; throw x; }
    if (r === DONE) return null;
    if (r instanceof AgenYield) throw err('RuntimeError', 'async generator ignored GeneratorExit');
    try { val = yield r; mode = 0; } catch (x) { mode = 1; val = x; }
  }
}
// The children of an expression node, in the order Python evaluates them.
function slotsOf(e) {
  switch (e.k) {
    case 'BinOp': return ['l', 'r'];
    case 'Unary': case 'Starred': return ['e'];
    case 'Attr': return ['obj'];
    case 'Index': return ['obj', 'idx'];
    case 'NamedExpr': return ['value'];
  }
  return null;
}
// An expression with a yield (or await) somewhere inside it.
function* genEval(e, env) {
  switch (e.k) {
    case 'Yield': {
      const v = e.e ? yield* gval(e.e, env) : null;
      return yield (env.f !== null && env.f.node.isAsync ? new AgenYield(v) : v);
    }
    case 'YieldFrom': {
      const src = yield* gval(e.e, env);
      if (src instanceof PyGen && src.kind === 'coro') throw err('TypeError', "cannot 'yield from' a coroutine object in a non-coroutine generator");
      return yield* delegate(src instanceof PyGen ? src : src);
    }
    case 'Await': return yield* awaitValue(yield* gval(e.e, env));
    case 'BoolOp': {
      const l = yield* gval(e.l, env);
      if (e.op === 'and') return truthy(l) ? yield* gval(e.r, env) : l;
      return truthy(l) ? l : yield* gval(e.r, env);
    }
    case 'IfExp': return truthy(yield* gval(e.test, env)) ? yield* gval(e.body, env) : yield* gval(e.orelse, env);
    case 'Compare': {
      let left = yield* gval(e.first, env);
      for (let i = 0; i < e.ops.length; i++) {
        const right = yield* gval(e.rest[i], env);
        const r = compareOp(e.ops[i], left, right);
        if (i === e.ops.length - 1 || !truthy(r)) return r;
        left = right;
      }
    }
    case 'List': case 'Tuple': case 'Set': {
      const out = [];
      for (const x of e.items) {
        if (x.k === 'Starred') { for (const y of seqItems(yield* gval(x.e, env))) out.push(y); }
        else out.push(yield* gval(x, env));
      }
      return e.k === 'List' ? out : e.k === 'Tuple' ? new PyTuple(out) : setDisplay(out, false);
    }
    case 'Dict': {
      const d = new PyDict();
      for (let i = 0; i < e.keys.length; i++) {
        if (e.keys[i] === null) { mergeMapping(d, yield* gval(e.vals[i], env)); continue; }
        const k = yield* gval(e.keys[i], env);
        dictSet(d, k, yield* gval(e.vals[i], env));
      }
      return d;
    }
    case 'Call': {
      const fnode = e.fn;
      let fn;
      if (fnode.k === 'Attr') fn = getAttr(yield* gval(fnode.obj, env), fnode.name);
      else fn = yield* gval(fnode, env);
      const args = [];
      for (const a of e.args) {
        const v = yield* gval(a.e, env);
        if (a.star) for (const y of eachItem(v)) args.push(y); else args.push(v);
      }
      let kw = null;
      for (const k of e.kwargs) {
        const v = yield* gval(k.e, env);
        if (!kw) kw = new NS();
        if (k.name !== null) kw[k.name] = v;
        else { const d = new PyDict(); mergeMapping(d, v); for (const [n, x] of d.m.values()) kw[n] = x; }
      }
      return callValue(fn, args, kw);
    }
    case 'Comp': { // an async comprehension, or one with await inside
      const src = yield* gval(e.gens[0].iter, env);
      if (e.kind === 'gen') return evalExpr(Object.assign({}, e, { gens: [Object.assign({}, e.gens[0], { iter: { k: 'Val', v: src } }), ...e.gens.slice(1)] }), env);
      const cenv = frame(new NS(), env.isClass ? env.parent : env, false, null);
      const acc = e.kind === 'list' ? [] : e.kind === 'set' ? new PySet(false) : new PyDict();
      yield* genAsyncComp(e, 0, cenv, src, acc);
      return acc;
    }
    case 'FStr': return yield* genFStr(e.parts, env);
    case 'Lambda': return evalExpr(yield* readyDef(e, env), env);
    case 'Slice': {
      const [lo, hi, step] = [yield* readyPart(e.lo, env), yield* readyPart(e.hi, env), yield* readyPart(e.step, env)];
      return evalExpr(Object.assign({}, e, { lo, hi, step }), env);
    }
  }
  const slots = slotsOf(e);
  if (slots) {
    const c = Object.assign({}, e);
    for (const k of slots) c[k] = { k: 'Val', v: yield* gval(e[k], env) };
    return evalExpr(c, env);
  }
  throw err('SyntaxError', "'yield' can't be used in this part of an expression in this game", e.line);
}

// ---------- classes ----------
function classLookup(cls, name) {
  const mro = cls.mro;
  for (let i = 0; i < mro.length; i++) { const v = mro[i].d[name]; if (v !== undefined) return v; }
  return undefined;
}
// Like classLookup, but only what Python code (or a library class) defined, not the built-in defaults.
function userLookup(cls, name) {
  if (!cls.user) return undefined;
  const mro = cls.mro;
  for (let i = 0; i < mro.length; i++) {
    const c = mro[i], v = c.d[name];
    if (v === undefined) continue;
    if (c.user) return v;
    if (v !== null && c !== T.object) return undefined; // a built-in class stands before the next ones: its own method counts
  }
  return undefined;
}
function isSubclass(a, b) {
  if (a === b) return true;
  if (b instanceof PyTuple) return b.items.some(x => isSubclass(a, x));
  if (b instanceof PyUnion) return b.args.some(x => isSubclass(a, x === null ? T.NoneType : x));
  if (b instanceof PyClass && b.subhook) { const r = b.subhook(a); if (r !== undefined) return r; }
  return a.mro.includes(b);
}
const isInstance = (v, cls) => isSubclass(typeOf(v), cls);
function c3(cls) {
  const seqs = cls.bases.map(b => b.mro.slice()).concat([cls.bases.slice()]);
  const out = [cls];
  for (;;) {
    const ne = seqs.filter(s => s.length);
    if (!ne.length) return out;
    let cand = null;
    for (const s of ne) { const c = s[0]; if (!ne.some(t => t.indexOf(c) > 0)) { cand = c; break; } }
    if (!cand) throw err('TypeError', `Cannot create a consistent method resolution order (MRO) for bases ${cls.bases.map(b => b.name).join(', ')}`);
    out.push(cand);
    for (const s of ne) if (s[0] === cand) s.shift();
  }
}
function layoutOf(bases) {
  let lay = 'object';
  for (const b of bases) {
    if (b.layout === 'object') continue;
    if (lay !== 'object' && lay !== b.layout && !(lay === 'exc' && b.layout === 'exc')) {
      throw err('TypeError', 'multiple bases have instance lay-out conflict');
    }
    lay = b.layout;
  }
  return lay;
}
function execClass(s, env) {
  const decs = s.decorators.map(d => evalExpr(d, env));
  const te = s.tparams ? typeParamEnv(s.tparams, env.isClass ? env.parent : env, s.line) : null, benv = te || env;
  const bases = [];
  for (const b of s.bases) { if (b.star) bases.push(...seqItems(evalExpr(b.e, benv))); else bases.push(evalExpr(b.e, benv)); }
  const kw = new NS();
  for (const k of s.keywords) {
    if (k.name === null) { const d = new PyDict(); mergeMapping(d, evalExpr(k.e, benv)); for (const [n, v] of d.m.values()) kw[n] = v; }
    else kw[k.name] = evalExpr(k.e, benv);
  }
  const ns = new NS();
  ns.__module__ = CTX.globals.__name__ !== undefined ? CTX.globals.__name__ : '__main__';
  ns.__qualname__ = env.isClass ? env.vars.__qualname__ + '.' + s.name : env.f ? env.f.qualname + '.<locals>.' + s.name : s.name;
  if (s.doc !== null && s.doc !== undefined) ns.__doc__ = s.doc;
  const cenv = frame(ns, te || (env.isClass ? env.parent : env), true, null);
  cenv.ann = null;
  const realBases = resolveBases(bases);
  let meta = kw.metaclass;
  delete kw.metaclass;
  if (meta === undefined) for (const b of realBases) if (b.meta && b.meta.user && (meta === undefined || isSubclass(b.meta, meta))) meta = b.meta;
  const savedLine = CTX.line;
  let map = null;
  if (meta instanceof PyClass && meta.user && classLookup(meta, '__prepare__') !== T.type.d.__prepare__) {
    map = callValue(classGetAttr(meta, '__prepare__'), [s.name, new PyTuple(bases)], hasKeys(kw) ? kw : null);
    if (!(map instanceof PyDict)) throw err('TypeError', `${meta.name}.__prepare__() must return a mapping, not ${typeName(map)}`);
    for (const k in ns) setItem(map, k, ns[k]);
    for (const [k, v] of map.m.values()) if (typeof k === 'string' && ns[k] === undefined) ns[k] = v;
  }
  cenv.map = map;
  const savedFrame = CTX.frame, savedBody = CTX.body;
  CTX.frame = cenv;
  try { execBlock(s.body, cenv); } finally { CTX.frame = savedFrame; }
  CTX.line = savedLine;
  cenv.map = null;
  cenv.qual = ns.__qualname__;
  let cls;
  if (meta !== undefined && !(meta instanceof PyClass && !meta.user)) {
    CTX.body = cenv; // type.__new__ finds it there: the metaclass may hand it a copy of the dict
    try { cls = callValue(meta, [s.name, new PyTuple(bases), map !== null ? map : nsToDict(ns)], hasKeys(kw) ? kw : null); } finally { CTX.body = savedBody; }
    if (cls instanceof PyClass && !cenv.cls) cenv.cls = cls;
  } else cls = makeClass(s.name, realBases, ns, meta instanceof PyClass && meta !== T.type ? meta : null, kw, cenv);
  if (te && cls instanceof PyClass) { cls.tparams = te.tparams; cls.generic = true; }
  for (let i = decs.length - 1; i >= 0; i--) cls = callValue(decs[i], [cls], null);
  storeName(s.target, cls, env);
}
function resolveBases(bases) {
  const out = [];
  for (const b of bases) {
    if (b instanceof PyClass) out.push(b);
    else if (b instanceof PyGenericAlias && b.origin instanceof PyClass) out.push(b.origin);
    else if (b !== null && typeof b === 'object' && b.mroEntry) out.push(b.mroEntry);
    else throw err('TypeError', `bases must be types, not ${typeName(b)}`);
  }
  return out;
}
// Creates a class: from a class statement, from type(name, bases, dict), and for the library's classes.
function makeClass(name, bases, ns, meta, kw, cenv) {
  if (!bases.length) bases = [T.object];
  for (const b of bases) if (b.final) throw err('TypeError', `type '${b.name}' is not an acceptable base type`);
  if (!meta) for (const b of bases) { const m = b.meta; if (m && (!meta || isSubclass(m, meta))) meta = m; }
  const cls = new PyClass(name, bases, ns, meta && meta !== T.type ? meta : null);
  cls.module = ns.__module__ || '__main__';
  cls.qualname = ns.__qualname__ || name;
  delete ns.__qualname__;
  cls.user = true;
  for (const b of bases) if (b.user) (b.subs || (b.subs = [])).push(cls); // for __subclasses__(); built-in classes are shared between runs
  cls.mro = c3(cls);
  cls.layout = layoutOf(bases);
  if (own(ns, '__slots__')) { // instances get only these attributes, unless some class above has a __dict__
    const sv = ns.__slots__, names = typeof sv === 'string' ? [sv] : toArray(sv).map(x => pyStr(x));
    const all = new Set(names);
    let dict = false;
    for (const b of cls.mro.slice(1)) { if (!b.user) continue; if (b.slots) for (const n of b.slots) all.add(n); else dict = true; }
    if (!dict) cls.slots = all;
  }
  if (ns.__doc__ !== undefined) cls.doc = ns.__doc__;
  cls.ann = cenv ? cenv.ann : null;
  if (cenv) cenv.cls = cls;
  if (ns.__new__ instanceof PyFunc) ns.__new__ = new PyStaticMethod(ns.__new__);
  for (const k of ['__init_subclass__', '__class_getitem__']) if (ns[k] instanceof PyFunc) ns[k] = new PyClassMethod(ns[k]);
  if (own(ns, '__eq__') && !own(ns, '__hash__')) ns.__hash__ = null;
  for (const k in ns) { const v = ns[k]; if (v instanceof PyProperty && v.name === null) v.name = k; }
  cls.ga = !!userLookup(cls, '__getattribute__') || !!userLookup(cls, '__getattr__');
  if (bases.some(b => b.seqMatch)) cls.seqMatch = true;
  for (const b of bases) if (b.onSubclass) b.onSubclass(cls);
  for (const k in ns) {
    const v = ns[k];
    if (v !== null && typeof v === 'object' && v.cls) { const sn = userLookup(v.cls, '__set_name__'); if (sn !== undefined) callDunder(sn, v, [cls, k]); }
  }
  const isc = superLookup(cls, cls, '__init_subclass__');
  if (isc !== undefined && isc !== T.object.d.__init_subclass__) callValue(isc instanceof PyClassMethod ? new PyMethod(cls, isc.f) : isc, [], hasKeys(kw) ? kw : null);
  else if (hasKeys(kw)) throw err('TypeError', `${name}.__init_subclass__() takes no keyword arguments`);
  return cls;
}
const hasKeys = o => { for (const k in o) return true; return false; }; // eslint-disable-line no-unreachable-loop
function nsToDict(ns) { const d = new PyDict(); for (const k in ns) if (ns[k] !== undefined) dictSet(d, k, ns[k]); return d; }
// Calls a class: a metaclass's __call__, or __new__ makes the object, then __init__ sets it up (py5.js).
function callClass(cls, args, kw) {
  if (cls.meta && cls.meta.user) {
    const mc = userLookup(cls.meta, '__call__');
    if (mc !== undefined) return callDunder(mc, cls, args, kw);
  }
  return constructInstance(cls, args, kw);
}
// The class attribute `name` in the MRO of the type of obj, after `start` (what super() finds).
function superLookup(start, cls, name) {
  const mro = cls.mro;
  let i = mro.indexOf(start);
  for (i++; i > 0 && i < mro.length; i++) { const v = mro[i].d[name]; if (v !== undefined) return v; }
  return undefined;
}
function makeSuper(args) {
  if (args.length > 2) throw err('TypeError', `super() expected at most 2 arguments, got ${args.length}`);
  if (args.length >= 1) {
    const start = args[0], obj = args.length > 1 ? args[1] : null;
    if (!(start instanceof PyClass)) throw err('TypeError', `super() argument 1 must be a type, not ${typeName(start)}`);
    return new PySuper(start, obj);
  }
  let f = CTX.frame;
  while (f && !f.f) f = f.parent; // the frame of a comprehension
  const P = f ? f.f.P : null, first = P === null ? null : P.args.length ? P.args[0].name : P.vararg;
  let self = first ? f.vars[first] : undefined;
  if (self instanceof PyTuple && !P.args.length) self = self.items[0];
  if (self === undefined) throw err('RuntimeError', 'super(): no arguments');
  const cell = classCell(f);
  if (cell === null) throw err('RuntimeError', 'super(): __class__ cell not found');
  if (!cell.cls) throw err('RuntimeError', 'super(): empty __class__ cell');
  return new PySuper(cell.cls, self);
}
function superGetAttr(s, name) {
  const obj = s.obj, isCls = obj instanceof PyClass && isSubclass(obj, s.start);
  const cls = isCls ? obj : typeOf(obj);
  const v = superLookup(s.start, cls, name);
  if (v === undefined) {
    if (name === '__class__') return T.super;
    throw err('AttributeError', `'super' object has no attribute '${name}'`);
  }
  if (isCls) {
    if (v instanceof PyClassMethod) return new PyMethod(obj, v.f);
    if (v instanceof PyStaticMethod) return v.f;
    return v;
  }
  return descGet(v, obj, cls);
}

// ---------- attributes ----------
function isDataDesc(a) {
  if (a instanceof PyProperty) return true;
  if (a !== null && typeof a === 'object' && a.cls && a.cls.user) return userLookup(a.cls, '__set__') !== undefined || userLookup(a.cls, '__delete__') !== undefined;
  return false;
}
function descGet(a, obj, cls) {
  if (a instanceof PyFunc) return new PyMethod(obj, a);
  if (a instanceof PyBuiltin) return a.meth || a.bind ? new PyMethod(obj, a) : a;
  if (a instanceof PyProperty) {
    if (a.fget === null) throw err('AttributeError', `property '${a.name}' of '${cls.name}' object has no getter`);
    return callValue(a.fget, [obj], null);
  }
  if (a instanceof PyStaticMethod) return a.f;
  if (a instanceof PyClassMethod) return new PyMethod(cls, a.f);
  if (a !== null && typeof a === 'object' && a.cls && a.cls.user) {
    const g = userLookup(a.cls, '__get__');
    if (g !== undefined) return callDunder(g, a, [obj, cls]);
  }
  return a;
}
function noAttr(text, obj, name) {
  const e = err('AttributeError', `${text} has no attribute '${name}'`), f = CTX.frame;
  e.about = { name, obj };
  e.hint = () => attrHint(obj, name, f);
  return e;
}
const attrError = (obj, name) => noAttr(`'${typeName(obj)}' object`, obj, name);
function instGetAttr(obj, name) {
  const cls = obj.cls;
  if (cls.ga) {
    const gab = userLookup(cls, '__getattribute__');
    if (gab !== undefined) {
      try { return callDunder(gab, obj, [name]); }
      catch (x) {
        const ga = userLookup(cls, '__getattr__');
        if (ga !== undefined && x instanceof PyError && excMatches(x, T.AttributeError)) return callDunder(ga, obj, [name]);
        throw x;
      }
    }
  }
  const ca = classLookup(cls, name);
  if (ca !== undefined && ca !== null && isDataDesc(ca)) return descGet(ca, obj, cls);
  const d = obj.d;
  if (d !== null && d !== undefined) { const v = d[name]; if (v !== undefined) return v; }
  if (ca !== undefined) return descGet(ca, obj, cls);
  const sp = instSpecial(obj, name);
  if (sp !== undefined) return sp;
  if (cls.ga) { const ga = userLookup(cls, '__getattr__'); if (ga !== undefined) return callDunder(ga, obj, [name]); }
  throw attrError(obj, name);
}
// object.__getattribute__ for code that calls it directly.
function genericGetAttr(obj, name) {
  const cls = typeOf(obj);
  const ca = classLookup(cls, name);
  if (ca !== undefined && ca !== null && isDataDesc(ca)) return descGet(ca, obj, cls);
  const d = obj.d;
  if (d !== null && d !== undefined) { const v = d[name]; if (v !== undefined) return v; }
  if (ca !== undefined) return descGet(ca, obj, cls);
  const sp = instSpecial(obj, name);
  if (sp !== undefined) return sp;
  throw attrError(obj, name);
}
function instSpecial(obj, name) {
  switch (name) {
    case '__class__': return obj.cls;
    case '__dict__': return instDict(obj);
    case '__doc__': return obj.cls.doc;
    case '__module__': if (obj.cls.module === 'builtins') break; return obj.cls.module;
    case 'real': case 'imag': case 'numerator': case 'denominator': if (obj.cls.layout !== 'object') { const v = plain(obj); if (isNumber(v) || v instanceof PyComplex) return builtinAttr(v, name); }
  }
  if (obj.cls.layout === 'exc') {
    switch (name) {
      case 'args': return obj.args;
      case '__cause__': return obj.cause === undefined ? null : obj.cause;
      case '__context__': return obj.context === undefined ? null : obj.context;
      case '__traceback__': return null;
      case '__suppress_context__': return !!obj.cause;
      case '__notes__': if (obj.notes) return obj.notes; break;
    }
    if (name === 'value' && isSubclass(obj.cls, T.StopIteration)) return obj.args.items.length ? obj.args.items[0] : null;
    if (name === 'code' && isSubclass(obj.cls, T.SystemExit)) return obj.args.items.length === 1 ? obj.args.items[0] : obj.args.items.length ? obj.args : null;
    const keys = aboutKeys(obj.cls);
    if (keys !== null && keys.includes(name)) return obj.about && obj.about[name] !== undefined ? obj.about[name] : null;
    if (name === 'msg' && isSubclass(obj.cls, T.ImportError)) return obj.args.items.length === 1 ? obj.args.items[0] : null;
  }
  return undefined;
}
// The __dict__ of an object: a change of it is a change of the object.
function instDict(obj) {
  if (obj.d === null || obj.d === undefined) obj.d = new NS();
  return nsDict(obj.d);
}
// obj.__dict__ = d: from now on this dict and the attributes are the same thing.
function setInstDict(obj, d) {
  if (!(d instanceof PyDict)) throw err('TypeError', `__dict__ must be set to a dictionary, not a '${typeName(d)}'`);
  if (!(d.m instanceof NsMap)) {
    const old = d.m;
    d.ns = new NS();
    d.m = new NsMap(d.ns);
    for (const [key, e] of old) d.m.set(key, e);
    d.m.hc = old.hc; d.m.plain = old.plain;
  }
  obj.d = d.m.ns;
}
function getAttr(obj, name) {
  if (obj instanceof PyInstance) return instGetAttr(obj, name);
  if (obj instanceof PyModule) {
    const v = obj.attrs[name];
    if (v !== undefined) return v;
    if (name === '__name__') return obj.name;
    if (name === '__dict__') return nsDict(obj.attrs);
    if (name === '__doc__') return null;
    if (name === '__class__') return T.module;
    throw noAttr(`module '${obj.name}'`, obj, name);
  }
  if (obj instanceof PyClass) return classGetAttr(obj, name);
  if (obj !== null && typeof obj === 'object' && obj.cls) return instGetAttr(obj, name);
  const tbl = methodsOf(obj);
  if (tbl !== null) { const m = tbl[name]; if (m !== undefined) return new PyBound(obj, name, m.length < 3 ? a => m(obj, a, EMPTY_KW) : (a, kw) => m(obj, a, kw || EMPTY_KW)); }
  if (obj instanceof PySuper) return superGetAttr(obj, name);
  return builtinAttr(obj, name);
}
function classGetAttr(cls, name) {
  const v = classLookup(cls, name);
  if (v !== undefined) {
    if (v instanceof PyStaticMethod) return v.f;
    if (v instanceof PyClassMethod) return new PyMethod(cls, v.f);
    if (v !== null && typeof v === 'object' && v.cls && v.cls.user) {
      const g = userLookup(v.cls, '__get__');
      if (g !== undefined) return callDunder(g, v, [null, cls]);
    }
    return v;
  }
  switch (name) {
    case '__name__': return cls.name;
    case '__qualname__': return cls.qualname;
    case '__module__': return cls.module;
    case '__mro__': return new PyTuple(cls.mro.slice());
    case '__bases__': return new PyTuple(cls.bases.slice());
    case '__base__': return cls.bases.length ? cls.bases[0] : null;
    case '__dict__': return proxyOf(nsDict(cls.d));
    case '__doc__': return cls.doc;
    case '__class__': return typeOf(cls);
    case '__annotations__': return classAnnotations(cls);
    case '__type_params__': return cls.tparams || new PyTuple([]);
    case 'mro': return new PyBuiltin('mro', () => cls.mro.slice());
    case '__subclasses__': return new PyBuiltin('__subclasses__', () => (cls.subs || []).slice());
    case '__members__': if (cls.members) return cls.members(); break;
  }
  const mv = classLookup(cls.meta || T.type, name);
  if (mv !== undefined) return descGet(mv, cls, cls.meta || T.type);
  throw noAttr(`type object '${cls.name}'`, cls, name);
}
function classAnnotations(cls) {
  const d = new PyDict();
  for (const c of cls.mro.slice().reverse()) {
    if (c !== cls || !c.ann) continue;
    for (const a of c.ann) {
      let v;
      try { v = evalExpr(a.node, frame(c.d, null, true, null)); } catch (x) { v = a.node.k === 'Name' ? a.node.id : '?'; }
      dictSet(d, a.name, v);
    }
  }
  return d;
}
function setAttr(obj, name, v) {
  if (obj instanceof PyInstance || (obj !== null && typeof obj === 'object' && obj.cls && !(obj instanceof PyClass))) {
    const sa = obj.cls.user ? userLookup(obj.cls, '__setattr__') : undefined;
    if (sa !== undefined) { callDunder(sa, obj, [name, v]); return; }
    objectSetAttr(obj, name, v);
    return;
  }
  if (obj instanceof PyClass) {
    const sa = obj.cls !== null ? userLookup(obj.cls, '__setattr__') : undefined; // of a metaclass
    if (sa !== undefined) callDunder(sa, obj, [name, v]); else setClassAttr(obj, name, v);
    return;
  }
  if (obj instanceof PyFunc) {
    if (/^__(qual)?name__$/.test(name) && typeof v !== 'string') throw err('TypeError', `${name} must be set to a string object`);
    if (name === '__name__') obj.name = v;
    else if (name === '__qualname__') obj.qualname = v;
    else if (name === '__doc__') obj.doc = v;
    else if (name === '__defaults__') obj.defaults = v === null ? [] : seqItems(v).slice();
    else (obj.d || (obj.d = new NS()))[name] = v;
    return;
  }
  if (obj instanceof PyModule) { obj.attrs[name] = v; return; }
  if (obj instanceof PyBuiltin && obj.d) { obj.d[name] = v; return; }
  throw fixedAttr(obj, name);
}
// Why an attribute of a built-in object cannot be set or deleted: numbers.append = 5
const READ_ONLY = /^(range|slice|complex|re\.Pattern\.(pattern|flags|groups)|re\.Match\.(string|re|pos|endpos)|datetime\.timedelta\..*)\b/;
function fixedAttr(obj, name, del) {
  const t = typeName(obj);
  let v;
  try { v = getAttr(obj, name); } catch (x) {
    if (!(x instanceof PyError)) throw x;
    return err('AttributeError', `'${t}' object has no attribute '${name}' and no __dict__ for setting new attributes`);
  }
  const ca = obj !== null && typeof obj === 'object' && obj.cls instanceof PyClass && obj.cls.user ? classLookup(obj.cls, name) : undefined, value = ca instanceof PyProperty;
  if (!value && t !== 'builtin_function_or_method' && (ca !== undefined || name.startsWith('__') || v instanceof PyBound || v instanceof PyBuiltin || v instanceof PyMethod)) return err('AttributeError', `'${t}' object attribute '${name}' is read-only`);
  if (value && obj instanceof PyTuple) return err('AttributeError', `can't ${del ? 'delete' : 'set'} attribute`); // of a namedtuple
  if (READ_ONLY.test(`${t}.${name}`)) return err('AttributeError', 'readonly attribute');
  return err('AttributeError', `attribute '${name}' of '${t === 'bool' ? 'int' : t}' objects is not writable`);
}
function setClassAttr(cls, name, v) {
  if (!cls.user) throw err('TypeError', `cannot set '${name}' attribute of immutable type '${cls.name}'`);
  if (/^__(qual)?name__$/.test(name) && typeof v !== 'string') throw err('TypeError', `can only assign string to ${cls.name}.${name}, not '${typeName(v)}'`);
  if (name === '__name__') cls.name = v;
  else if (name === '__qualname__') cls.qualname = v;
  else if (name === '__doc__') cls.doc = v;
  else cls.d[name] = v;
  if (name === '__getattr__' || name === '__getattribute__') cls.ga = true;
}
function objectSetAttr(obj, name, v) {
  if (obj instanceof PyClass) { setClassAttr(obj, name, v); return; }
  const cls = obj.cls, ca = classLookup(cls, name);
  if (ca instanceof PyProperty) {
    if (ca.fset === null) throw ca.fget instanceof PyBuiltin || cls.tp ? fixedAttr(obj, name) : err('AttributeError', `property '${ca.name}' of '${cls.name}' object has no setter`);
    callValue(ca.fset, [obj, v], null);
    return;
  }
  if (ca !== null && typeof ca === 'object' && ca !== undefined && ca.cls && ca.cls.user) {
    const st = userLookup(ca.cls, '__set__');
    if (st !== undefined) { callDunder(st, ca, [obj, v]); return; }
  }
  if (cls.layout === 'exc') {
    if (name === 'args') { obj.args = new PyTuple(toArray(v)); return; }
    if (name === '__cause__') { obj.cause = v; return; }
    if (name === '__context__') { obj.context = v; return; }
    if (name === '__traceback__' || name === '__suppress_context__') return;
  }
  if (name === '__class__') { if (!(v instanceof PyClass)) throw err('TypeError', '__class__ must be set to a class'); obj.cls = v; return; }
  if (name === '__dict__' && !cls.slots) { setInstDict(obj, v); return; }
  if (cls === T.object || (cls.slots && !cls.slots.has(name) && !cls.slots.has('__dict__'))) throw fixedAttr(obj, name);
  if (obj.d === null || obj.d === undefined) obj.d = new NS();
  obj.d[name] = v;
}
function delAttr(obj, name) {
  if (obj instanceof PyInstance || (obj !== null && typeof obj === 'object' && obj.cls && !(obj instanceof PyClass))) {
    const da = obj.cls.user ? userLookup(obj.cls, '__delattr__') : undefined;
    if (da !== undefined) { callDunder(da, obj, [name]); return; }
    objectDelAttr(obj, name);
    return;
  }
  if (obj instanceof PyClass) {
    const da = obj.cls !== null ? userLookup(obj.cls, '__delattr__') : undefined;
    if (da !== undefined) callDunder(da, obj, [name]); else objectDelAttr(obj, name);
    return;
  }
  if (obj instanceof PyFunc && obj.d && obj.d[name] !== undefined) { delete obj.d[name]; return; }
  if (obj instanceof PyFunc && name === '__doc__') { obj.doc = null; return; }
  if (obj instanceof PyFunc && /^__(qual)?name__$/.test(name)) throw err('TypeError', `${name} must be set to a string object`);
  if (obj instanceof PyModule && obj.attrs[name] !== undefined) { delete obj.attrs[name]; return; }
  throw obj instanceof PyFunc || obj instanceof PyModule ? attrError(obj, name) : fixedAttr(obj, name);
}
function objectDelAttr(obj, name) {
  if (obj instanceof PyClass) {
    if (!obj.user) throw err('TypeError', `cannot set '${name}' attribute of immutable type '${obj.tp || obj.name}'`);
    if (/^__(name|qualname|doc)__$/.test(name)) throw err('TypeError', `cannot delete '${name}' attribute of immutable type '${obj.name}'`);
    if (obj.d[name] === undefined) throw noAttr(`type object '${obj.name}'`, obj, name);
    delete obj.d[name];
    return;
  }
  const ca = classLookup(obj.cls, name);
  if (ca instanceof PyProperty) {
    if (ca.fdel === null) throw ca.fget instanceof PyBuiltin || obj.cls.tp ? fixedAttr(obj, name, true) : err('AttributeError', `property '${ca.name}' of '${obj.cls.name}' object has no deleter`);
    callValue(ca.fdel, [obj], null);
    return;
  }
  if (!obj.d || obj.d[name] === undefined) throw obj.cls === T.object || (obj.cls.slots && !obj.cls.slots.has(name) && !obj.cls.slots.has('__dict__')) ? fixedAttr(obj, name) : attrError(obj, name);
  delete obj.d[name];
}
function hasAttr(obj, name) {
  try { getAttr(obj, name); return true; }
  catch (x) { if (x instanceof PyError && excMatches(x, T.AttributeError)) return false; throw x; }
}
// Attributes of built-in values that are not methods.
function builtinAttr(obj, name) {
  if (name === '__class__') return typeOf(obj);
  if (typeof obj === 'bigint' || typeof obj === 'boolean') {
    switch (name) { case 'real': case 'numerator': return toBig(obj); case 'imag': return 0n; case 'denominator': return 1n; }
  } else if (typeof obj === 'number') {
    if (name === 'real') return obj;
    if (name === 'imag') return 0;
  } else if (obj instanceof PyComplex) {
    if (name === 'real') return obj.re;
    if (name === 'imag') return obj.im;
  } else if (obj instanceof PyRange || obj instanceof PySlice) {
    if (name === 'start' || name === 'stop' || name === 'step') return obj[name];
  } else if (obj instanceof PyFunc) {
    switch (name) {
      case '__name__': return obj.name;
      case '__qualname__': return obj.qualname;
      case '__doc__': return obj.doc;
      case '__module__': return obj.g && obj.g.__name__ !== undefined ? obj.g.__name__ : '__main__';
      case '__globals__': return nsDict(obj.g || CTX.globals);
      case '__wrapped__': if (obj.d && obj.d.__wrapped__ !== undefined) return obj.d.__wrapped__; break;
      case '__defaults__': return obj.defaults.length ? new PyTuple(obj.defaults.slice()) : null;
      case '__kwdefaults__': return obj.kwdefaults ? nsToDict(obj.kwdefaults) : null;
      case '__dict__': return instDict(obj);
      case '__annotations__':
        if (obj.d && obj.d.__annotations__ !== undefined) return obj.d.__annotations__;
        if (!obj.annDict) { const d = new PyDict(); if (obj.annP) for (const a of obj.annP) dictSet(d, a.name, evalExpr(a.e, obj.annEnv)); obj.annDict = d; }
        return obj.annDict;
      case '__closure__': return null;
      case '__type_params__': return obj.tparams || new PyTuple([]);
      case '__code__': return new PyModule('code', Object.assign(new NS(), { co_name: obj.name, co_argcount: BigInt(obj.P.args.length), co_varnames: new PyTuple(paramNames(obj.P)) }));
      case '__get__': return new PyBuiltin('__get__', a => (a[0] === null ? obj : new PyMethod(a[0], obj)));
      case '__call__': return new PyBuiltin('__call__', (a, kw) => callFunc(obj, a, kw));
    }
    if (obj.d) { const v = obj.d[name]; if (v !== undefined) return v; }
  } else if (obj instanceof PyBuiltin) {
    if (name === '__name__' || name === '__qualname__') return obj.name;
    if (name === '__doc__') return null;
    if (name === '__module__') return 'builtins';
    if (name === '__self__') return null;
    if (name === '__call__') return obj;
    if (obj.d) { const v = obj.d[name]; if (v !== undefined) return v; }
  } else if (obj instanceof PyMethod) {
    if (name === '__self__') return obj.self;
    if (name === '__func__') return obj.f;
    if (name === '__call__') return obj;
    return getAttr(obj.f, name);
  } else if (obj instanceof PyBound) {
    if (name === '__self__') return obj.self;
    if (name === '__name__' || name === '__qualname__') return obj.name;
    if (name === '__module__') return null;
    if (name === '__call__') return obj;
  } else if (obj instanceof PyProperty) {
    if (name === 'fget' || name === 'fset' || name === 'fdel') return obj[name];
    if (name === '__doc__') return obj.doc;
    if (name === '__isabstractmethod__') return [obj.fget, obj.fset, obj.fdel].some(f => f !== null && hasAttr(f, name) && truthy(getAttr(f, name)));
    if (name === 'getter' || name === 'setter' || name === 'deleter') return new PyBuiltin(name, a => new PyProperty(name === 'getter' ? a[0] : obj.fget, name === 'setter' ? a[0] : obj.fset, name === 'deleter' ? a[0] : obj.fdel, obj.doc));
  } else if (obj instanceof PyStaticMethod || obj instanceof PyClassMethod) {
    if (name === '__func__' || name === '__wrapped__') return obj.f;
    if (name === '__isabstractmethod__') return hasAttr(obj.f, name) && truthy(getAttr(obj.f, name));
  } else if (obj instanceof PyGen) {
    if (name === '__name__' || name === '__qualname__') return obj.name;
    if (name === 'gi_running' || name === 'cr_running') return obj.state === GEN_RUNNING;
    if (name === 'gi_frame' || name === 'cr_frame') return obj.state === GEN_DONE ? null : ELLIPSIS;
  } else if (obj instanceof PyGenericAlias) {
    if (name === '__origin__') return obj.origin;
    if (name === '__args__') return new PyTuple(obj.args);
    return getAttr(obj.origin, name);
  } else if (obj instanceof PyUnion) {
    if (name === '__args__') return new PyTuple(obj.args);
  }
  if (name === '__doc__') return null;
  const dm = DUNDER_METHOD(obj, name);
  if (dm !== null) return dm;
  throw attrError(obj, name);
}
// Does a built-in type have the special method, as in CPython? hasattr(x, '__iter__') is how many programs ask whether
// they can loop over x. (DUNDERS in py5.js has the names, without their underscores.)
const DUNDER_SETS = new Map();
function hasDunder(t, name) {
  if (t !== T.object && hasDunder(T.object, name)) return true;
  for (const c of t.mro) {
    if (c.user) continue;
    let s = DUNDER_SETS.get(c.tp || c.name);
    if (s === undefined) DUNDER_SETS.set(c.tp || c.name, s = new Set((DUNDERS[c.name] !== undefined ? DUNDERS[c.name] : c.iter ? 'iter next' + (/_iterator$/.test(c.name) ? ' length_hint' : '') : '').split(' ')));
    if (s.has(name)) return true;
  }
  return false;
}
// How many arguments a special method takes, after the object: [at least, at most].
const DUNDER_ARGS = Object.create(null);
for (const [names, lo, hi] of [
  ['abs bool bytes ceil complex dir float floor hash index int invert iter len neg next pos repr reversed sizeof str trunc', 0, 0], ['round', 0, 1],
  ['add and delattr delitem div divmod eq floordiv format ge getattribute getitem contains gt iadd iand imul instancecheck ior isub ixor le lshift lt matmul mod mul ne or radd rand rdivmod rfloordiv rlshift rmatmul rmod rmul ror rrshift rshift rsub rtruediv rxor sub subclasscheck truediv xor', 1, 1],
  ['pow rpow get', 1, 2], ['setattr setitem set', 2, 2],
]) for (const k of names.split(' ')) DUNDER_ARGS[`__${k}__`] = [lo, hi];
function dunderArgs(name, n) {
  const w = DUNDER_ARGS[name];
  if (w === undefined || (n >= w[0] && n <= w[1])) return;
  const k = n < w[0] ? w[0] : w[1];
  throw err('TypeError', `expected ${w[0] === w[1] ? '' : n < w[0] ? 'at least ' : 'at most '}${k} argument${k === 1 ? '' : 's'}, got ${n}`);
}
// Dunder methods of built-in values, for code that calls them by name: (5).__add__(3), 'ab'.__len__().
function DUNDER_METHOD(obj, name) {
  if (!/^__[a-z_]+__$/.test(name) || !hasDunder(typeOf(obj), name.slice(2, -2))) return null;
  const m = /^__(r?)(add|sub|mul|truediv|floordiv|mod|pow|and|or|xor|lshift|rshift|matmul)__$/.exec(name);
  const ops = { add: '+', sub: '-', mul: '*', truediv: '/', floordiv: '//', mod: '%', pow: '**', and: '&', or: '|', xor: '^', lshift: '<<', rshift: '>>', matmul: '@' };
  const B = fn => new PyBound(obj, name, a => { dunderArgs(name, a.length); return fn(a); });
  if (m) {
    const op = ops[m[2]], fits = isIntLike(obj) ? isIntLike : isNumber(obj) ? isNumber : obj instanceof PyComplex ? v => isNumber(v) || v instanceof PyComplex : null;
    const seq = typeof obj === 'string' || Array.isArray(obj) || obj instanceof PyTuple || obj instanceof PyBytes; // their + and * say what is wrong
    return B(a => {
      if (fits !== null && !fits(plain(a[0]))) return NOTIMPL;
      if (seq && op === '*' && toIndex(a[0]) === null) throw err('TypeError', `'${typeName(a[0])}' object cannot be interpreted as an integer`);
      try { return m[1] ? binop(op, a[0], obj) : binop(op, obj, a[0]); }
      catch (x) { if (!seq && x instanceof PyError && x.pyType === 'TypeError') return NOTIMPL; throw x; }
    });
  }
  const c = { __eq__: '==', __ne__: '!=', __lt__: '<', __le__: '<=', __gt__: '>', __ge__: '>=' }[name];
  if (c === '==' || c === '!=') return B(a => { // values of another kind: NotImplemented, and then == says False
    const v = plain(a[0]), t = typeof obj === 'boolean' ? T.int : typeOf(obj);
    const same = typeof obj === 'number' ? isNumber(v) : obj instanceof PyComplex ? isNumber(v) || v instanceof PyComplex : t === T.int ? isIntLike(v) :
      obj instanceof PySet || (obj instanceof PyDictView && obj.kind !== 'values') ? setLike(v) !== null : DUNDERS[t.name] !== undefined && t.name !== 'NoneType' ? typeOf(v) === t : obj === v;
    return same ? compareOp(c, obj, v) : NOTIMPL;
  });
  if (c) return B(a => { try { return compareOp(c, obj, a[0]); } catch (x) { if (x instanceof PyError && x.pyType === 'TypeError') return NOTIMPL; throw x; } });
  switch (name) {
    case '__len__': return B(() => lenOf(obj));
    case '__str__': return B(() => pyStr(obj));
    case '__repr__': return B(() => pyRepr(obj));
    case '__hash__': return B(() => pyHash(obj));
    case '__bool__': return B(() => truthy(obj));
    case '__iter__': return B(() => iterOf(obj));
    case '__next__': if (obj instanceof PyIter || obj instanceof PyGen) return B(() => nextOf(obj, undefined)); break;
    case '__contains__': return B(a => contains(obj, a[0]));
    case '__getitem__': return B(a => getItem(obj, a[0]));
    case '__setitem__': return B(a => { setItem(obj, a[0], a[1]); return null; });
    case '__delitem__': return B(a => { delItem(obj, a[0]); return null; });
    case '__neg__': return B(() => unaryOp('-', obj));
    case '__pos__': return B(() => unaryOp('+', obj));
    case '__abs__': return B(() => callValue(BUILTINS.abs, [obj], null));
    case '__int__': return B(() => callValue(T.int, [obj], null));
    case '__float__': return B(() => callValue(T.float, [obj], null));
    case '__index__': if (isIntLike(obj)) return B(() => toBig(obj)); break;
    case '__format__': return B(a => formatValue(obj, formatArg(a[0])));
    case '__sizeof__': return B(() => 64n);
    case '__invert__': if (isIntLike(obj)) return B(() => unaryOp('~', obj)); break;
    case '__complex__': return B(() => obj);
    case '__get__': return B(a => (a[0] === null ? obj : descGet(obj, a[0], a.length > 1 ? a[1] : typeOf(a[0]))));
    case '__set__': if (obj instanceof PyProperty) return B(a => { if (obj.fset === null) throw err('AttributeError', `property '${obj.name}' of '${typeName(a[0])}' object has no setter`); callValue(obj.fset, [a[0], a[1]], null); return null; }); break;
    case '__delete__': if (obj instanceof PyProperty) return B(a => { if (obj.fdel === null) throw err('AttributeError', `property '${obj.name}' of '${typeName(a[0])}' object has no deleter`); callValue(obj.fdel, [a[0]], null); return null; }); break;
    case '__iadd__': case '__imul__': case '__ior__': case '__iand__': case '__isub__': case '__ixor__': return B(a => augOp({ a: '+', m: '*', o: '|', s: '-', x: '^' }[name === '__iand__' ? '' : name[3]] || '&', obj, a[0]));
    case '__divmod__': case '__rdivmod__': if (isNumber(obj)) return B(a => (isNumber(plain(a[0])) ? callValue(BUILTINS.divmod, name === '__divmod__' ? [obj, a[0]] : [a[0], obj], null) : NOTIMPL)); break;
    case '__round__': if (isNumber(obj)) return B(a => callValue(BUILTINS.round, [obj, ...a], null)); break;
    case '__trunc__': if (isNumber(obj)) return B(() => toInt(obj)); break;
    case '__floor__': case '__ceil__': if (isNumber(obj)) return B(() => (isIntLike(obj) ? toBig(obj) : toInt(name === '__floor__' ? Math.floor(obj) : Math.ceil(obj)))); break;
    case '__init__': return B(() => null);
    case '__reversed__': return B(() => callValue(T.reversed, [obj], null));
  }
  return null;
}
function iterOf(v) {
  if (v instanceof PyIter || v instanceof PyGen) return v;
  if (userish(v) && userLookup(v.cls, '__next__') !== undefined && userLookup(v.cls, '__iter__') !== undefined) {
    const it = callDunder(userLookup(v.cls, '__iter__'), v, []);
    if (it !== null && typeof it === 'object' && it.cls) return it;
  }
  return new PyIter(getIter(v), iterName(v));
}
function iterName(v) {
  if (typeof v === 'string') return 'str_ascii_iterator';
  if (Array.isArray(v)) return 'list_iterator';
  if (v instanceof PyTuple) return 'tuple_iterator';
  if (v instanceof PyRange) return 'range_iterator';
  if (v instanceof PyDict) return 'dict_keyiterator';
  if (v instanceof PySet) return 'set_iterator';
  if (v instanceof PyBytes) return 'bytes_iterator';
  if (v instanceof PyDictView) return v.kind === 'items' ? 'dict_itemiterator' : v.kind === 'values' ? 'dict_valueiterator' : 'dict_keyiterator';
  return 'iterator';
}
// next(it): the next item, the default when there is none, or StopIteration.
function nextOf(it, dflt) {
  let x;
  if (it instanceof PyIter) x = it.next();
  else if (it instanceof PyGen) x = genStep(it, 0, null);
  else if (userish(it)) {
    const nx = userLookup(it.cls, '__next__');
    if (nx === undefined) throw err('TypeError', `'${typeName(it)}' object is not an iterator`);
    if (dflt === undefined) return callDunder(nx, it, []);
    try { return callDunder(nx, it, []); }
    catch (e) { if (e instanceof PyError && isStopIteration(e)) return dflt; throw e; }
  } else throw err('TypeError', `'${typeName(it)}' object is not an iterator`);
  if (x === DONE) {
    if (dflt !== undefined) return dflt;
    throw stopIteration(it instanceof PyGen ? it.ret : null);
  }
  return x;
}

// ---------- items, slices, len ----------
function toIndex(v) {
  if (typeof v === 'bigint') return v;
  if (typeof v === 'boolean') return v ? 1n : 0n;
  if (v instanceof PyBoxed && isIntLike(v.v)) return toBig(v.v);
  if (userish(v)) {
    const f = userLookup(v.cls, '__index__');
    if (f !== undefined) { const r = callDunder(f, v, []); if (isIntLike(r)) return toBig(r); }
  }
  return null;
}
function normIndex(key, len, what) {
  const b = typeof key === 'bigint' ? key : toIndex(key);
  if (b === null) throw err('TypeError', what === 'string' ? `string indices must be integers, not '${typeName(key)}'` : `${what === 'list assignment' ? 'list' : what} indices must be integers or slices, not ${typeName(key)}`);
  let i = Number(b);
  if (i < 0) i += len;
  if (!(i >= 0 && i < len)) throw badIndex(key, b, what);
  return i;
}
const isHuge = b => b >= 9223372036854775808n || b < -9223372036854775808n; // more than CPython's index can hold
function badIndex(key, b, what) { return err('IndexError', isHuge(b) ? `cannot fit '${typeName(key)}' into an index-sized integer` : what === 'byte' ? 'index out of range' : `${what} index out of range`); }
function keyError(k) { const e = err('KeyError', pyRepr(k)); e.args = [k]; return e; }
function getItem(obj, key) {
  if (Array.isArray(obj) && !obj.cls) {
    if (typeof key === 'bigint') {
      let i = Number(key);
      if (i < 0) i += obj.length;
      if (i >= 0 && i < obj.length) return obj[i];
      throw badIndex(key, key, 'list');
    }
    if (key instanceof PySlice) return getSlice(obj, key.start, key.stop, key.step);
    return obj[normIndex(key, obj.length, 'list')];
  }
  if (obj instanceof PyDict && !obj.cls) {
    const v = dictGet(obj, key);
    if (v !== undefined) return v;
    throw keyError(key);
  }
  if (typeof obj === 'string') {
    if (key instanceof PySlice) return getSlice(obj, key.start, key.stop, key.step);
    const a = cpArr(obj);
    return a ? a[normIndex(key, a.length, 'string')] : obj[normIndex(key, obj.length, 'string')];
  }
  return getItemSlow(obj, key);
}
function getItemSlow(obj, key) {
  if (obj !== null && typeof obj === 'object' && obj.cls) {
    const f = userLookup(obj.cls, '__getitem__');
    if (f !== undefined) return callDunder(f, obj, [key]);
    if (obj instanceof PyBoxed && typeof obj.v === 'string') return getItem(obj.v, key);
    if (obj instanceof PyDict) {
      const v = dictGet(obj, key);
      if (v !== undefined) return v;
      const ms = userLookup(obj.cls, '__missing__');
      if (ms !== undefined) return callDunder(ms, obj, [key]);
      throw keyError(key);
    }
    if (Array.isArray(obj)) return key instanceof PySlice ? getSlice(obj, key.start, key.stop, key.step) : obj[normIndex(key, obj.length, 'list')];
  }
  if (obj instanceof PyTuple) return key instanceof PySlice ? getSlice(obj, key.start, key.stop, key.step) : obj.items[normIndex(key, obj.items.length, 'tuple')];
  if (obj instanceof PyRange) {
    if (key instanceof PySlice) return getSlice(obj, key.start, key.stop, key.step);
    let i = toIndex(key);
    if (i === null) throw err('TypeError', `range indices must be integers or slices, not ${typeName(key)}`);
    if (i < 0n) i += obj.length;
    if (i < 0n || i >= obj.length) throw err('IndexError', 'range object index out of range');
    return obj.start + obj.step * i;
  }
  if (obj instanceof PyBytes) return key instanceof PySlice ? getSlice(obj, key.start, key.stop, key.step) : BigInt(obj.a[normIndex(key, obj.a.length, obj.mut ? 'bytearray' : 'byte')]);
  if (obj instanceof PyClass) {
    const cg = classLookup(obj, '__class_getitem__');
    if (cg !== undefined) return callValue(cg instanceof PyClassMethod ? new PyMethod(obj, cg.f) : cg, [key], null);
    if (!obj.user || obj.generic) return new PyGenericAlias(obj, key instanceof PyTuple ? key.items : [key]);
    throw err('TypeError', `type '${obj.name}' is not subscriptable`);
  }
  if (obj instanceof PyGenericAlias) return new PyGenericAlias(obj.origin, key instanceof PyTuple ? key.items : [key]);
  if (obj instanceof PyDictView) throw err('TypeError', `'${typeName(obj)}' object is not subscriptable`);
  if (obj instanceof PyBuiltin && obj.getitem) return obj.getitem(key);
  throw err('TypeError', `'${typeName(obj)}' object is not subscriptable`);
}
function setItem(obj, key, v) {
  if (Array.isArray(obj) && !obj.cls) {
    if (key instanceof PySlice) { setSlice(obj, key.start, key.stop, key.step, v); return; }
    obj[normIndex(key, obj.length, 'list assignment')] = v;
    return;
  }
  if (obj instanceof PyDict && !obj.cls) { dictSet(obj, key, v); return; }
  if (obj !== null && typeof obj === 'object' && obj.cls) {
    const f = userLookup(obj.cls, '__setitem__');
    if (f !== undefined) { callDunder(f, obj, [key, v]); return; }
    if (obj instanceof PyDict && obj.cls !== T.mappingproxy) { dictSet(obj, key, v); return; }
    if (Array.isArray(obj)) { if (key instanceof PySlice) setSlice(obj, key.start, key.stop, key.step, v); else obj[normIndex(key, obj.length, 'list assignment')] = v; return; }
  }
  if (obj instanceof PyBytes && obj.mut) {
    if (key instanceof PySlice) { setSlice(obj, key.start, key.stop, key.step, v); return; }
    const at = toIndex(key), b = toIndex(v);
    if (at === null || isHuge(at)) normIndex(key, obj.a.length, 'bytearray');
    if (b === null || b < 0n || b > 255n) throw err(b === null ? 'TypeError' : 'ValueError', b === null ? `'${typeName(v)}' object cannot be interpreted as an integer` : 'byte must be in range(0, 256)');
    obj.a[normIndex(key, obj.a.length, 'bytearray')] = Number(b);
    return;
  }
  hugeIndex(obj, key);
  throw err('TypeError', `'${typeName(obj)}' object does not support item assignment`);
}
// Before CPython says that an object's items cannot be changed, it looks at the index, except for the types that never have items.
const NO_ITEMS = /^(int|float|bool|complex|NoneType|function|method|builtin_function_or_method|type|module|mappingproxy|generator|zip|map|filter|enumerate|reversed|slice|\w+iterator|itertools\.\w+)$/;
function hugeIndex(obj, key) {
  const i = NO_ITEMS.test(typeName(obj)) ? null : toIndex(key);
  if (i !== null && isHuge(i)) throw badIndex(key, i, '');
  return i;
}
function delItem(obj, key) {
  if (obj !== null && typeof obj === 'object' && obj.cls) {
    const f = userLookup(obj.cls, '__delitem__');
    if (f !== undefined) { callDunder(f, obj, [key]); return; }
  }
  if (Array.isArray(obj) || (obj instanceof PyBytes && obj.mut)) {
    const a = Array.isArray(obj) ? obj : obj.a;
    if (key instanceof PySlice) {
      const [start, stop, step, n] = sliceIndices(a.length, key.start, key.stop, key.step);
      cutOut(a, start, step, n);
      return;
    }
    a.splice(normIndex(key, a.length, Array.isArray(obj) ? 'list assignment' : 'bytearray'), 1);
    return;
  }
  if (obj instanceof PyDict && obj.cls !== T.mappingproxy) { if (!dictDel(obj, key)) throw keyError(key); return; }
  throw err('TypeError', `'${typeName(obj)}' object ${hugeIndex(obj, key) === null ? 'does not' : "doesn't"} support item deletion`); // both as in CPython
}
function clampIndex(v, len, lo, hi) {
  const b = toIndex(v);
  if (b === null) throw err('TypeError', 'slice indices must be integers or None or have an __index__ method');
  let i = b < -9007199254740991n ? -Infinity : b > 9007199254740991n ? Infinity : Number(b);
  if (i < 0) { i += len; if (i < lo) i = lo; } else if (i > hi) i = hi;
  return i;
}
// [start, stop, step, count] for seq[lo:hi:st] on a sequence of length len.
function sliceIndices(len, lo, hi, st) {
  let step = 1;
  if (st !== null && st !== undefined) {
    const b = toIndex(st);
    if (b === null) throw err('TypeError', 'slice indices must be integers or None or have an __index__ method');
    if (b === 0n) throw err('ValueError', 'slice step cannot be zero');
    step = b > 9007199254740991n ? 9007199254740991 : b < -9007199254740991n ? -9007199254740991 : Number(b);
  }
  let start, stop;
  if (step > 0) {
    start = lo === null || lo === undefined ? 0 : clampIndex(lo, len, 0, len);
    stop = hi === null || hi === undefined ? len : clampIndex(hi, len, 0, len);
  } else {
    start = lo === null || lo === undefined ? len - 1 : clampIndex(lo, len, -1, len - 1);
    stop = hi === null || hi === undefined ? -1 : clampIndex(hi, len, -1, len - 1);
  }
  const n = step > 0 ? (stop > start ? Math.floor((stop - start - 1) / step) + 1 : 0) : (start > stop ? Math.floor((start - stop - 1) / -step) + 1 : 0);
  return [start, stop, step, n];
}
function getSlice(obj, lo, hi, step) {
  if (typeof obj === 'string') {
    const a = cpArr(obj), len = a ? a.length : obj.length;
    const [start, stop, st, n] = sliceIndices(len, lo, hi, step);
    if (st === 1) return a ? a.slice(start, stop).join('') : obj.slice(start, Math.max(start, stop));
    let s = '';
    for (let i = 0, j = start; i < n; i++, j += st) s += a ? a[j] : obj[j];
    return s;
  }
  if (obj !== null && typeof obj === 'object' && obj.cls) {
    const f = userLookup(obj.cls, '__getitem__');
    if (f !== undefined) return callDunder(f, obj, [new PySlice(lo, hi, step)]);
    if (obj instanceof PyBoxed && typeof obj.v === 'string') return getSlice(obj.v, lo, hi, step);
  }
  return rawSlice(obj, lo, hi, step);
}
// A dictionary takes a slice as a key like any other: d[1:2]
function sliceKey(lo, hi, step) { const none = v => (v === undefined ? null : v); return new PySlice(none(lo), none(hi), none(step)); }
function rawSlice(obj, lo, hi, step) {
  if (typeof obj === 'string') return getSlice(obj, lo, hi, step);
  let seq = Array.isArray(obj) ? obj : obj instanceof PyTuple ? obj.items : obj instanceof PyBytes ? obj.a : null;
  if (obj instanceof PyRange) {
    const at = v => { const b = toIndex(v); if (b === null) throw err('TypeError', 'slice indices must be integers or None or have an __index__ method'); return b; };
    const none = v => v === null || v === undefined, st = none(step) ? 1n : at(step);
    if (st === 0n) throw err('ValueError', 'slice step cannot be zero');
    const len = obj.length, low = st < 0n ? -1n : 0n, high = st < 0n ? len - 1n : len;
    const clamp = (v, other) => { if (none(v)) return other; let b = at(v); if (b < 0n) b += len; return b < low ? low : b > high ? high : b; };
    const start = clamp(lo, st < 0n ? high : low), stop = clamp(hi, st < 0n ? low : high);
    return new PyRange(obj.start + obj.step * start, obj.start + obj.step * stop, obj.step * st);
  }
  if (!seq) {
    if (obj instanceof PyDict) return rawGetItem(obj, sliceKey(lo, hi, step));
    throw err('TypeError', `'${typeName(obj)}' object is not subscriptable`);
  }
  const [start, stop, st, n] = sliceIndices(seq.length, lo, hi, step);
  let out;
  if (st === 1) out = seq.slice(start, Math.max(start, stop));
  else { out = new Array(n); for (let i = 0, j = start; i < n; i++, j += st) out[i] = seq[j]; }
  if (Array.isArray(obj)) return out;
  if (obj instanceof PyBytes) return new PyBytes(out, obj.mut);
  return new PyTuple(out);
}
function setSlice(obj, lo, hi, step, v) {
  if (obj !== null && typeof obj === 'object' && obj.cls) {
    const f = userLookup(obj.cls, '__setitem__');
    if (f !== undefined) { callDunder(f, obj, [new PySlice(lo, hi, step), v]); return; }
  }
  rawSetSlice(obj, lo, hi, step, v);
}
// The items for seq[a:b] = v, and the cut of every st-th item.
function newItems(v) {
  if ((Array.isArray(v) || v instanceof PyTuple) && !v.cls) return toArray(v);
  let next;
  try { next = getIter(v); } catch (x) { throw x instanceof PyError && excClassOf(x) === T.TypeError ? err('TypeError', 'must assign iterable to extended slice') : x; }
  const out = [];
  for (let x = next(); x !== DONE; x = next()) { tick(); out.push(x); }
  return out;
}
function cutOut(a, start, st, n) {
  if (st === 1) { if (n > 0) a.splice(start, n); return; }
  const out = new Set();
  for (let i = 0, j = start; i < n; i++, j += st) out.add(j);
  let k = 0;
  for (let i = 0; i < a.length; i++) if (!out.has(i)) a[k++] = a[i];
  a.length = k;
}
function rawSetSlice(obj, lo, hi, step, v) {
  const a = Array.isArray(obj) ? obj : obj instanceof PyBytes && obj.mut ? obj.a : null;
  if (obj instanceof PyDict && obj.cls !== T.mappingproxy) { dictSet(obj, sliceKey(lo, hi, step), v); return; }
  if (!a) throw err('TypeError', `'${typeName(obj)}' object does not support item assignment`);
  const [start, stop, st, n] = sliceIndices(a.length, lo, hi, step);
  const raw = plain(v), bytes = obj instanceof PyBytes;
  if (bytes && (typeof raw === 'string' || typeof raw === 'number' || isIntLike(raw) || raw instanceof PyComplex)) throw err('TypeError', 'can assign only bytes, buffers, or iterables of ints in range(0, 256)');
  const vals = bytes ? bytesOf(v) : newItems(v);
  if (st === 1) {
    const cnt = Math.max(0, stop - start);
    if (vals.length > 100000) { const tail = a.splice(start, cnt); tail.length = 0; const rest = a.splice(start); for (const x of vals) a.push(x); for (const x of rest) a.push(x); }
    else a.splice(start, cnt, ...vals);
    return;
  }
  if (bytes && !vals.length) { cutOut(a, start, st, n); return; }
  if (vals.length !== n) throw err('ValueError', `attempt to assign ${bytes ? 'bytes' : 'sequence'} of size ${vals.length} to extended slice of size ${n}`);
  for (let i = 0, j = start; i < n; i++, j += st) a[j] = vals[i];
}
function lenOf(v) {
  if (typeof v === 'string') return BigInt(strLen(v));
  if (v !== null && typeof v === 'object') {
    if (v.cls) {
      const f = userLookup(v.cls, '__len__');
      if (f !== undefined) {
        const r = callDunder(f, v, []);
        if (!isIntLike(r)) throw err('TypeError', `'${typeName(r)}' object cannot be interpreted as an integer`);
        const n = toBig(r);
        if (n < 0n) throw err('ValueError', '__len__() should return >= 0');
        return n;
      }
      if (v instanceof PyBoxed && typeof v.v === 'string') return BigInt(strLen(v.v));
    }
    if (Array.isArray(v)) return BigInt(v.length);
    if (v instanceof PyTuple) return BigInt(v.items.length);
    if (v instanceof PyDict || v instanceof PySet) return BigInt(v.m.size);
    if (v instanceof PyRange) return v.length;
    if (v instanceof PyBytes) return BigInt(v.a.length);
    if (v instanceof PyDictView) return BigInt(v.d.m.size);
    if (v instanceof PyClass && v.iterMembers) return BigInt(v.iterMembers().length);
  }
  throw err('TypeError', `object of type '${typeName(v)}' has no len()`);
}
// The bytes of a bytes-like value (bytes, bytearray, or an iterable of ints).
function bytesOf(v) {
  if (v instanceof PyBytes) return v.a.slice();
  if (typeof v === 'string') throw err('TypeError', "can't concat str to bytes");
  return toArray(v).map(x => {
    const b = toIndex(x);
    if (b === null) throw err('TypeError', `'${typeName(x)}' object cannot be interpreted as an integer`);
    if (b < 0n || b > 255n) throw err('ValueError', 'bytes must be in range(0, 256)');
    return Number(b);
  });
}
