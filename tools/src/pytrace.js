
// ===================== Tracer: one run, step by step, for the examples player =====================
// trace(code, stdin) runs a program like execute() and records each step: its line, the expression
// worked out stage by stage, the variables that changed, the input it read and the output it printed.
// In a long loop the first two rounds and the last one stay; the rounds between become one 'skip' step.
class TraceLong extends Error {}
const isData = v => v === null || typeof v === 'bigint' || typeof v === 'number' || typeof v === 'string' || typeof v === 'boolean' ||
  Array.isArray(v) || v instanceof PyTuple || v instanceof PyDict || v instanceof PyRange || (v instanceof PySet && !v.cls);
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
  if (v instanceof PySet && !v.frozen && !v.cls) {
    const items = setItems(v);
    if (!items.length) return 'set()';
    let s = '';
    for (let i = 0; i < items.length; i++) {
      if (s.length > room) { s += ', …'; break; }
      s += (i ? ', ' : '') + showVal(items[i], room);
    }
    return `{${s}}`;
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
    case 'List': case 'Tuple': case 'Set': return e.items;
    case 'Starred': return [e.e];
    case 'NamedExpr': return [e.value];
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
    case 'Imag': return [pyRepr(new PyComplex(0, e.v)), 14];
    case 'Bytes': return [Array.isArray(e.v) ? pyRepr(new PyBytes(e.v, false)) : 'b\'…\'', 14];
    case 'Set': return [`{${e.items.map(x => sub(x, 1)).join(', ')}}`, 14];
    case 'Starred': return ['*' + opd(e.e, 9), 9];
    case 'NamedExpr': return [`${e.target.id} := ${sub(e.value, 1)}`, 0.4];
    case 'Await': return ['await ' + opd(e.e, 14), 11];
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
      ...e.kwargs.map(a => (a.name === null ? `**${sub(a.e, 1)}` : `${a.name}=${sub(a.e, 1)}`))].join(', ')})`, 14];
  }
  return ['…', 14];
}
const tgtText = t => (t.k === 'Tuple' || t.k === 'List') ? t.items.map(tgtText).join(', ') : unparse(t, null)[0];
const isLit = n => n.k === 'Num' || n.k === 'Str' || n.k === 'Const' || n.k === 'Imag' || n.k === 'Bytes';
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
  const ctx = makeCtx(stdin, { maxSteps: opts.maxSteps || 3000000, maxMs: opts.maxMs || 4000 });
  const lines = ctx.lines;
  const EV = [], LS = [], seen = new Map();
  let vals = null, outMark = 0, inMark = 0;
  const plainEval = evalExpr, plainExec = execStmt;
  const keep = v => (Array.isArray(v) ? v.slice() : v);
  const recEval = (e, env) => { const v = plainEval(e, env); if (vals) vals.set(e, keep(v)); return v; };
  // The variables that changed since the last step, as [shown value, type].
  function changed() {
    let d = null;
    for (const name in ctx.globals) {
      if (name.startsWith('__') && name.endsWith('__')) continue;
      const v = ctx.globals[name];
      if (!isData(v)) continue;
      const p = seen.get(name), mut = Array.isArray(v) || v instanceof PyDict || v instanceof PySet;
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
      old = loadName(s.target, env);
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
        if (aug) { v.set(aug, keep(loadName(s.target, env))); ev._r = aug; ev.old = showVal(old); } else ev._r = s.value;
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
  // Statements of library modules (line 0) run without steps of their own.
  const tExec = (s, env) => (!s.line ? plainExec(s, env) : s.k === 'If' ? tIf(s, env, 'if') : s.k === 'While' ? tWhile(s, env) : s.k === 'For' ? tFor(s, env) : tSimple(s, env));

  const prev = CTX;
  CTX = ctx;
  evalExpr = recEval; execStmt = tExec;
  let status = 'ok', error = null;
  try {
    execBlock(ast, startProgram(ctx));
  } catch (x) {
    if (x instanceof TraceLong) status = 'long';
    else ({ status, error } = endWith(x, ctx));
  } finally { evalExpr = plainEval; execStmt = plainExec; CTX = prev; }
  for (const ev of EV) {
    if (ev._r) ev.st = stagesOf(ev._r, ev._v, ev._keep);
    if (ev.lp && (ev.k === 'while' || ev.k === 'for' || ev.k === 'forend')) ev.tot = ev.lp.tot;
    delete ev._r; delete ev._v; delete ev._keep; delete ev.lp; delete ev.keep;
  }
  return { status, error, steps: EV, out: ctx.out.join(''), lines, src: SRC, ms: now() - ctx.t0 };
}
