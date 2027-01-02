
// ===================== Debugger: one run, recorded step by step, the way Thonny steps through code =====================
// debug(code, stdin) runs a program like execute() and records every step it takes:
//   's'   a statement, just before it runs
//   'e'   a part of an expression, just worked out (Python puts its value in its place)
//   'x'   an error, where it happens (a try may still catch it)
//   'end' the end of the run
// Each step keeps what the screen shows at that moment, so the debugger can go to any step, forwards or back:
//   fr  the frames: [0] is the main program, then one for each function call that has not returned yet.
//       A frame has its title (bigger(3, 8)), its lines (a..b, from the def), the line it is on (ln), the box over the
//       expression it is working out (box: its place p..q in src and its text in segments [text, 0 code | 1 value | 2 new value]),
//       the lines an if or a loop just skipped (sk) and its variables (v: [name, view]).
//   o, i  how much output was printed and how many lines of input were read.
//   m   what happened, in words: a list of [text key, ...values] for the page to translate (see i18n.js).
// Steps share every frame, box and variable that did not change, so even a long run stays small.
// Code that is not the player's (library modules, lambdas, generators, the inside of a comprehension) runs without
// steps of its own; a function the player wrote opens a frame each time it is called.
class DebugLong extends Error {}
// The number of rounds a for loop made, known once it ends (0 when it stopped early).
class DbgLoop { constructor() { this.n = 0; } }
const DEBUG_MAX = 20000;
const isLitNode = n => n.k === 'Num' || n.k === 'Str' || n.k === 'Const' || n.k === 'Imag' || n.k === 'Bytes' ||
  (n.k === 'Unary' && n.op === '-' && n.e.k === 'Num') || // -1
  ((n.k === 'List' || n.k === 'Tuple' || n.k === 'Set') && !n.st && n.items.length < 12 && n.items.every(isLitNode)) || // [1, 2], (3, 'a')
  (n.k === 'Dict' && n.keys.length < 12 && n.keys.every((k, i) => k !== null && isLitNode(k) && isLitNode(n.vals[i])));
// Mark the program's own nodes (dbg), and those that run apart from the line they are on (nb: the inside of a
// comprehension or a lambda), so their values do not show up in the box of that line.
function debugTag(body) {
  const seen = new Set();
  const visit = (x, nb) => {
    if (x === null || typeof x !== 'object' || seen.has(x)) return;
    if (Array.isArray(x)) { for (const y of x) visit(y, nb); return; }
    seen.add(x);
    if (typeof x.k === 'string') {
      x.dbg = 1;
      if (nb) x.nb = 1;
      if (x.k === 'Comp') { // the first iterable is worked out right away, the rest once per item
        x.gens.forEach((g, i) => { visit(g.target, true); visit(g.iter, nb || i > 0); visit(g.ifs, true); });
        visit(x.elt, true);
        if (x.value) visit(x.value, true);
        return;
      }
      if (x.k === 'Lambda') { visit(x.params, nb); visit(x.body, true); visit(x.lbody, true); return; }
    }
    for (const key in x) if (key !== 'scope') visit(x[key], nb);
  };
  visit(body, false);
}
// What a value looks like on the debugger's screen: Python's repr, cut short after about `room` characters.
// It never runs the program's own code (a class's __repr__, say): an object of a class written in the program
// shows as <Name object>. With `fp`, for noticing changes, such an object shows its attributes as well.
function dbgRepr(v, room, fp) {
  return dbgRp(v, { n: room, fp: fp ? new Set() : null, open: [] });
}
function dbgRp(v, b) {
  if (b.n <= 0) return '…';
  const n0 = b.n, holds = Array.isArray(v) || v instanceof PyTuple || v instanceof PyDict;
  let s;
  if (holds) {
    if (b.open.includes(v)) return Array.isArray(v) ? '[...]' : v instanceof PyDict ? '{...}' : '(...)'; // it holds itself
    b.open.push(v);
  }
  if (v === null || v === undefined) s = 'None';
  else if (typeof v === 'string') {
    if (v.length > b.n + 8) { const r = pyRepr(v.slice(0, Math.max(4, b.n))); s = r.slice(0, -1) + '…' + r.slice(-1); }
    else s = pyRepr(v);
  } else if (typeof v !== 'object') {
    s = pyRepr(v);
    if (s.length > 60 && typeof v === 'bigint') s = s.slice(0, 24) + '…' + s.slice(-8);
  } else if (Array.isArray(v)) s = dbgSeq('[', ']', v, b);
  else if (v instanceof PyTuple) s = dbgSeq('(', v.items.length === 1 ? ',)' : ')', v.items, b);
  else if (v instanceof PySet) {
    const items = setItems(v);
    s = !items.length ? (v.frozen ? 'frozenset()' : 'set()') : (v.frozen ? 'frozenset(' : '') + dbgSeq('{', '}', items, b) + (v.frozen ? ')' : '');
  } else if (v instanceof PyDict) {
    let t = '{', first = true;
    for (const [k, x] of v.m.values()) {
      if (b.n <= 0) { t += ', …'; break; }
      t += (first ? '' : ', ') + dbgRp(k, b) + ': ' + dbgRp(x, b);
      b.n -= 4;
      first = false;
    }
    s = t + '}';
  } else if (dbgMember(v)) s = `${v.cls.name}.${v.d._name_}`;
  else if (v instanceof PyBoxed) s = `${v.cls.name}(${dbgRp(v.v, b)})`;
  else if (v instanceof PyInstance) s = !v.cls.user ? dbgSafe(v) : b.fp ? dbgObj(v, b) : `<${v.cls.name} object>`;
  else if (v instanceof PyFunc) s = `<function ${v.name}>`;
  else if (v instanceof PyClass) s = `<class '${v.name}'>`;
  else if (v instanceof PyModule) s = `<module '${v.name}'>`;
  else if (v instanceof PyBuiltin || v instanceof PyBound) s = `<built-in function ${v.name}>`;
  else if (v instanceof PyMethod) s = `<bound method ${v.f && v.f.name ? v.f.name : ''}>`;
  else if (v instanceof PyRange || v instanceof PyComplex || v instanceof PySlice || v instanceof PyBytes) {
    s = pyRepr(v);
    if (s.length > b.n + 8) s = s.slice(0, Math.max(8, b.n)) + '…';
  } else s = `<${typeOf(v).name} object>`;
  if (holds) b.open.pop();
  b.n = n0 - s.length; // the items inside took their own share already: count each character once
  return s;
}
// Is it a member of an enum?
const dbgMember = v => v instanceof PyInstance && !!v.d && v.d.__objclass__ === v.cls && typeof v.d._name_ === 'string';
function dbgSeq(open, close, items, b) {
  let t = open;
  for (let i = 0; i < items.length; i++) {
    if (b.n <= 0) { t += (i ? ', ' : '') + '…'; break; }
    t += (i ? ', ' : '') + dbgRp(items[i], b);
    b.n -= 2;
  }
  return t + close;
}
// An object of the program's own class with its attributes, for noticing that one of them changed (each object once).
function dbgObj(v, b) {
  if (!v.d || b.fp.has(v)) return `<${v.cls.name} object>`;
  b.fp.add(v);
  let t = `<${v.cls.name}`;
  for (const k in v.d) {
    if (b.n <= 0) { t += ' …'; break; }
    t += ' ' + k + '=' + dbgRp(v.d[k], b);
    b.n -= k.length + 2;
  }
  return t + '>';
}
// A value of a built-in class (Fraction, deque…): its own repr, which is safe to ask for.
// (Its items may be objects of the program's classes, whose __repr__ then runs without steps of its own.)
let dbgHush = f => f();
function dbgSafe(v) { try { return dbgHush(() => pyRepr(v)); } catch (e) { return `<${typeOf(v).name} object>`; } }
// Whether a value can stand in the place of an expression: data, not a function, module or class.
const dbgShows = v => v === null || typeof v !== 'object' || Array.isArray(v) || v instanceof PyTuple || v instanceof PyDict ||
  v instanceof PySet || v instanceof PyRange || v instanceof PyComplex || v instanceof PyBytes || v instanceof PySlice || v instanceof PyInstance;
// A value in the Variables list: its type, its repr, and for a list, tuple, dict, set or object its items (some of them).
function dbgView(v, budget, inside = []) {
  const t = typeOf(v).name, r = dbgRepr(v, 90);
  let items = null, n = 0;
  if (Array.isArray(v) || v instanceof PyTuple) { const a = Array.isArray(v) ? v : v.items; n = a.length; items = a.slice(0, 40).map((x, i) => [String(i), x]); }
  else if (v instanceof PySet) { const a = setItems(v); n = a.length; items = a.slice(0, 40).map(x => ['', x]); }
  else if (v instanceof PyDict) { n = v.m.size; items = []; for (const [k, x] of v.m.values()) { if (items.length >= 40) break; items.push([dbgRepr(k, 30), x]); } }
  else if (v instanceof PyInstance && v.cls.user && v.d) {
    items = Object.keys(v.d).filter(k => !dbgMember(v) || k[0] !== '_').slice(0, 40).map(k => [k, v.d[k]]);
    if (dbgMember(v)) items.unshift(['name', v.d._name_], ['value', v.d._value_]);
    n = -1;
  }
  const out = { t, r };
  if (items && n >= 0) out.n = n; // how many items (an object's attributes are not counted)
  if (items && items.length && budget.n > 0 && !inside.includes(v)) { // what holds itself is opened once
    budget.n -= items.length;
    inside.push(v);
    out.c = items.map(([k, x]) => [k, dbgView(x, budget, inside)]);
    inside.pop();
  }
  return out;
}
// Python's own truth of a plain value, without running any of the program's code (undefined: not sure).
function dbgTruth(v) {
  if (v === null || v === undefined) return false;
  switch (typeof v) {
    case 'boolean': return v;
    case 'bigint': return v !== 0n;
    case 'number': return v !== 0;
    case 'string': return v.length > 0;
  }
  if (Array.isArray(v) && !v.cls) return v.length > 0;
  if (v instanceof PyTuple && !v.cls) return v.items.length > 0;
  if (v instanceof PyDict && !v.cls) return v.m.size > 0;
  return undefined;
}

function debug(code, stdin, opts = {}) {
  const ast = compile(code);
  debugTag(ast);
  const src = tidySource(String(code));
  const starts = [0];
  for (let i = 0; i < src.length; i++) if (src[i] === '\n') starts.push(i + 1);
  const lineOf = p => { let lo = 0, hi = starts.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (starts[m] <= p) lo = m; else hi = m - 1; } return lo + 1; };
  const flat = s => s.replace(/\s*\n\s*/g, ' ');
  const codeOf = n => flat(src.slice(n.p, n.q));
  const cut = (s, n = 70) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
  const max = opts.maxSteps || DEBUG_MAX;
  // The run itself has the judge's limits; only its steps are counted apart (at most `max` of them are kept).
  const ctx = makeCtx(stdin, { maxSteps: opts.maxRunSteps || 12000000, maxMs: opts.maxMs || 2500 });
  const steps = [], frames = [];
  let quiet = 0, nextId = 1, retInfo = null, calls = 0;

  // ---------- frames and what the screen shows of them ----------
  const lastLine = node => {
    if (node.dbgB) return node.dbgB;
    let m = node.line || 0;
    const seen = new Set();
    const walk = x => {
      if (x === null || typeof x !== 'object' || seen.has(x)) return;
      seen.add(x);
      if (Array.isArray(x)) { x.forEach(walk); return; }
      if (typeof x.k === 'string') { if (x.line > m) m = x.line; if (x.q !== undefined && x.q > 0) m = Math.max(m, lineOf(x.q - 1)); }
      for (const key in x) if (key !== 'scope') walk(x[key]);
    };
    walk(node);
    return (node.dbgB = m);
  };
  const block = list => (list && list.length ? [list[0].line, Math.max(...list.map(lastLine))] : null);
  function newFrame(f, args, kw) {
    const self = f.qualname.includes('.') && !f.qualname.includes('<locals>') && args.length && args[0] instanceof PyInstance;
    const shown = (self ? args.slice(1) : args).map(a => dbgRepr(a, 24));
    if (kw) for (const k in kw) shown.push(k + '=' + dbgRepr(kw[k], 24));
    const P = f.P, params = [...P.args.map(a => a.name), ...(P.vararg ? [P.vararg] : []), ...P.kwonly.map(a => a.name), ...(P.kwarg ? [P.kwarg] : [])];
    return {
      id: nextId++, f, env: null, t: cut(`${self ? f.qualname : f.name}(${shown.join(', ')})`, 64), a: f.node.line, b: lastLine(f.node),
      ln: f.node.line, box: null, bs: null, sk: null, skN: 0, vc: new Map(), vs: [], snap: null, fresh: true, params,
    };
  }
  const main = { id: 0, f: null, env: null, t: '', a: 0, b: 0, ln: 0, box: null, bs: null, sk: null, skN: 0, vc: new Map(), vs: [], snap: null, fresh: false };
  frames.push(main);
  const isScalar = v => v === null || typeof v !== 'object';
  // The frame's variables now, reusing the views of the ones that did not change.
  function varsOf(F) {
    const vars = F === main ? ctx.globals : F.env && F.env.vars;
    if (!vars) return F.vs;
    const out = [];
    let same = true, i = 0;
    for (const name in vars) {
      if (F === main && name.startsWith('__') && name.endsWith('__')) continue;
      const v = vars[name];
      if (v === undefined) continue;
      let c = F.vc.get(name);
      if (!c || c.v !== v || !isScalar(v)) {
        const fp = isScalar(v) ? null : dbgRepr(v, 3000, true);
        if (!c || (isScalar(v) ? c.v !== v : c.fp !== fp || typeOf(c.v) !== typeOf(v))) {
          c = { v, fp, view: dbgView(v, { n: 200 }) };
          F.vc.set(name, c);
        } else { c.v = v; c.fp = fp; }
      }
      const old = F.vs[i];
      if (!old || old[0] !== name || old[1] !== c.view) same = false;
      out.push(old && old[0] === name && old[1] === c.view ? old : [name, c.view]);
      i++;
    }
    if (same && out.length === F.vs.length) return F.vs;
    return (F.vs = out);
  }
  function snapOf(F, look) {
    const v = look ? varsOf(F) : F.vs, s = F.snap;
    if (s && s.ln === F.ln && s.box === F.bs && s.sk === F.sk && s.v === v) return s;
    return (F.snap = { id: F.id, t: F.t, a: F.a, b: F.b, ln: F.ln, box: F.bs, sk: F.sk, v });
  }
  function push(k, m) {
    if (steps.length >= max) throw new DebugLong();
    retInfo = null;
    const top = frames.length - 1, last = steps[steps.length - 1];
    // Only some frames can have changed: the running one, its caller (nonlocal), the main program (global), and any
    // frame holding a list or another object that the running code may have changed.
    const fr = frames.map((F, d) => snapOf(F, d === 0 || d >= top - 1 || F.vs.some(e => e[1].c || e[1].n !== undefined)));
    const same = last && last.fr.length === fr.length && fr.every((x, d) => x === last.fr[d]);
    steps.push({ k, fr: same ? last.fr : fr, o: ctx.outLen, i: ctx.lineIdx, m });
  }

  // ---------- the box: the expression a statement is working out ----------
  // reps: the parts already worked out (node -> its value as text). A part that is worked out replaces the parts inside it.
  function segs(B, lo, hi, out) {
    const reps = [...B.reps.keys()].filter(n => n.p >= lo && n.q <= hi).sort((x, y) => x.p - y.p);
    let at = lo;
    for (const n of reps) {
      if (n.p < at) continue;
      if (n.p > at) out.push([flat(src.slice(at, n.p)), 0]);
      out.push([B.reps.get(n), B.hot.has(n) ? 2 : 1]);
      at = n.q;
    }
    if (at < hi) out.push([flat(src.slice(at, hi)), 0]);
    return out;
  }
  function boxSegs(B) {
    const R = B.root;
    if (B.reps.has(R)) return [[B.reps.get(R), B.hot.has(R) ? 2 : 1]];
    if (!B.aug) return segs(B, R.p, R.q, []);
    const out = segs(B, R.l.p, R.l.q, []);
    out.push([` ${B.aug} `, 0]);
    return segs(B, R.r.p, R.r.q, out);
  }
  const textOf = (B, n) => (B.reps.has(n) ? B.reps.get(n) : n === B.root && B.aug ? boxSegs(B).map(s => s[0]).join('') : segs(B, n.p, n.q, []).map(s => s[0]).join(''));
  const showBox = (F, B) => { F.bs = { p: B.root.p, q: B.root.q, seg: boxSegs(B) }; };
  // Put the value of node e in its place in the box, and record the step.
  function put(F, B, e, v, ok) {
    const isRoot = e === B.root, S = F.cur;
    // a part inside one already worked out (the target of total += i) is worked out again: nothing to show
    for (const n of B.reps.keys()) if (n !== e && n.p <= e.p && e.q <= n.q) return;
    if (isRoot && S.k === 'Expr' && v === null && e.k === 'Call') {
      // print(...) or nums.append(4) as a whole line: nothing comes back to show in its place
      const o0 = steps.length ? steps[steps.length - 1].o : 0;
      const out = ctx.outLen > o0 ? ctx.out.join('').slice(o0) : null;
      push('e', [ok ? ['eRetNone', ok] : out !== null ? ['ePrint', cut(out.replace(/\n$/, ''), 80)] : ['eDone', cut(textOf(B, e))]]);
      return;
    }
    if (!dbgShows(v)) return;
    // an object of a class from the program keeps its name (self, d) until something is worked out of it
    if (!isRoot && e.k === 'Name' && v instanceof PyInstance && v.cls.user) return;
    const text = dbgRepr(v, 60);
    const before = cut(textOf(B, e));
    if (text === codeOf(e) || text === before) return; // nothing changes on screen
    const arg0 = e.k === 'Call' && e.args.length === 1 && !e.args[0].star ? textOf(B, e.args[0].e) : '';
    if (e.k === 'Name' && !isRoot && B.names && steps.length - 1 === B.namesAt) {
      // more names right after names: one step puts in all their values
      B.reps.set(e, text); B.hot.add(e); B.names.push(e.id);
      showBox(F, B);
      const m = steps[steps.length - 1].m;
      m[0] = ['eNames', B.names.slice()];
      steps.pop(); push('e', m);
      return;
    }
    for (const n of [...B.reps.keys()]) if (n.p >= e.p && n.q <= e.q) B.reps.delete(n);
    B.reps.set(e, text); B.hot = new Set([e]);
    showBox(F, B);
    let m;
    if (e.k === 'Name') m = ['eNames', [e.id]];
    else if (e.k === 'Call') {
      const fn = e.fn.k === 'Name' ? e.fn.id : '';
      if (ok) m = ['eRet', ok, text];
      else if (fn === 'input') m = ['eInput', text];
      else if ((fn === 'int' || fn === 'float') && /^['"]/.test(arg0)) m = ['eConv', before, text, fn];
      else m = ['eGives', before, text];
    } else m = ['eIs', before, text];
    const parts = [m];
    if (isRoot) {
      const d = B.dec;
      if (d) {
        const yes = dbgTruth(v);
        if (yes !== undefined) {
          parts[0] = [d.kind === 'while' ? 'eWhile' : 'eIf', before, text, yes, d.kind, yes ? '' : d.next, d.round || 0];
          F.sk = yes ? d.yes : d.no; F.skN = 1;
          showBox(F, B);
        }
      } else if (B.aug) parts[0] = ['eAug', before, text, codeOf(B.root.l)];
      else if (S.k === 'Assign') parts.push(['toVar', S.targets.map(codeOf).join(' = ')]);
      else if (S.k === 'Return') parts.push(['retVal', text]);
    }
    push('e', parts);
    B.names = e.k === 'Name' && !isRoot ? [e.id] : null;
    B.namesAt = steps.length - 1;
  }

  // ---------- statements ----------
  function stmtStep(F, s, msg, root, dec) {
    F.cur = s; F.ln = s.line;
    if (F.sk) { if (F.skN > 0) F.skN--; else F.sk = null; }
    F.box = root && !isLitNode(root) && root.p !== undefined
      ? { root, aug: '', reps: new Map(), hot: new Set(), dec: dec || null, names: null, namesAt: -1, outAt: ctx.outLen } : null;
    F.bs = null;
    const m = [msg];
    if (F.fresh) { F.fresh = false; m.unshift(['call', F.t, F.params]); }
    push('s', m);
  }
  // The value of total, self.count or nums[0] as it is, if it can be read without running any of the program's code.
  const NOPE = {};
  const simpleKey = x => x.k === 'Name' || x.k === 'Num' || x.k === 'Str' || (x.k === 'Unary' && x.e.k === 'Num');
  function peek(t, env) {
    quiet++;
    try {
      if (t.k === 'Name') return loadName(t, env);
      if (t.k === 'Attr' && t.obj.k === 'Name') {
        const o = loadName(t.obj, env);
        return o instanceof PyInstance && o.cls.user && o.d && o.d[t.name] !== undefined && !o.cls.ga ? o.d[t.name] : NOPE;
      }
      if (t.k === 'Index' && t.obj.k === 'Name' && t.idx.k !== 'Slice' && simpleKey(t.idx)) {
        const o = loadName(t.obj, env);
        if ((Array.isArray(o) || o instanceof PyDict) && !o.cls) return getItem(o, plainEval(t.idx, env));
      }
    } catch (x) { if (!catchable(x)) throw x; } finally { quiet--; }
    return NOPE;
  }
  const tgt = t => (t.k === 'Tuple' || t.k === 'List') && !t.paren ? t.items.map(tgt).join(', ') : codeOf(t);
  const isPrint = e => e.k === 'Call' && e.fn.k === 'Name' && e.fn.id === 'print';
  function tStmt(s, env, F) {
    let root = null, msg, old = NOPE;
    switch (s.k) {
      case 'Expr': root = s.e; msg = [isPrint(s.e) ? 'sPrint' : 'sExpr']; break;
      case 'Assign': {
        root = s.value;
        const to = s.targets.map(tgt).join(' = ');
        msg = isLitNode(s.value) ? ['sAssignLit', to, codeOf(s.value)] : ['sAssign', to];
        break;
      }
      case 'AnnAssign': root = s.value; msg = s.value ? ['sAssign', codeOf(s.target)] : ['sOther']; break;
      case 'AugAssign':
        // total += i is worked out as total + i, the old value of total first
        old = peek(s.target, env);
        root = old !== NOPE && s.target.p !== undefined ? { k: 'BinOp', op: s.op, l: s.target, r: s.value, p: s.target.p, q: s.value.q } : s.value;
        msg = ['sAug', codeOf(s.target), s.op, codeOf(s.value)];
        break;
      case 'Return': root = s.value; msg = s.value ? ['sReturn', cut(codeOf(s.value), 50)] : ['sReturnNone']; break;
      case 'Def': msg = ['sDef', s.name]; break;
      case 'Class': msg = ['sClass', s.name]; break;
      case 'Import': msg = ['sImport', s.names.map(a => a.name).join(', ')]; break;
      case 'ImportFrom': msg = ['sImport', s.mod]; break;
      case 'Break': msg = ['sBreak']; break;
      case 'Continue': msg = ['sContinue']; break;
      case 'Pass': msg = ['sPass']; break;
      case 'Try': msg = ['sTry']; break;
      case 'Raise': root = s.exc; msg = ['sRaise']; break;
      case 'Assert': root = s.test; msg = ['sAssert']; break;
      case 'Global': msg = ['sGlobal', s.names.join(', ')]; break;
      case 'Nonlocal': msg = ['sNonlocal', s.names.join(', ')]; break;
      case 'Match': root = s.subject; msg = ['sMatch']; break;
      default: msg = ['sOther'];
    }
    stmtStep(F, s, msg, root);
    const B = F.box;
    if (s.k === 'AugAssign' && B && root !== s.value) {
      B.aug = s.op;
      put(F, B, s.target, old);
      const r = plainExec(s, env);
      if (F.box === B) { const now = peek(s.target, env); if (now !== NOPE) put(F, B, B.root, now); }
      return r;
    }
    return plainExec(s, env);
  }
  function tIf(s, env, F, kind) {
    tick(); CTX.line = s.line;
    const o = s.orelse, elif = o.length === 1 && o[0].k === 'If' && o[0].line !== s.line && /^\s*elif\b/.test(src.slice(starts[o[0].line - 1], starts[o[0].line] || src.length));
    const body = block(s.body), rest = o.length ? [body ? body[1] + 1 : s.line + 1, Math.max(...o.map(lastLine))] : null;
    stmtStep(F, s, [kind === 'elif' ? 'sElif' : 'sIf', cut(codeOf(s.test), 60)], s.test,
      { kind, next: elif ? 'elif' : o.length ? 'else' : '', yes: rest, no: body });
    const ok = truthy(evalExpr(s.test, env));
    if (ok) return execBlock(s.body, env);
    if (elif) return tIf(o[0], env, F, 'elif');
    return o.length ? execBlock(o, env) : 0;
  }
  function tWhile(s, env, F) {
    const body = block(s.body);
    for (let r = 1; ; r++) {
      tick(); CTX.line = s.line;
      stmtStep(F, s, ['sWhile', cut(codeOf(s.test), 60), r], s.test, { kind: 'while', next: '', yes: null, no: body, round: r });
      if (!truthy(evalExpr(s.test, env))) break;
      let res = 0;
      for (let i = 0; i < s.body.length; i++) if ((res = execStmt(s.body[i], env)) !== 0) break;
      if (res === BRK) return 0;
      if (res === RET) return RET;
    }
    return s.orelse.length ? execBlock(s.orelse, env) : 0;
  }
  function tFor(s, env, F) {
    tick(); CTX.line = s.line;
    const name = tgt(s.target), loop = new DbgLoop();
    stmtStep(F, s, ['sFor0', cut(codeOf(s.iter), 60)], s.iter);
    const next = getIter(evalExpr(s.iter, env));
    let r = 0;
    for (let x = next(); x !== DONE; x = next()) {
      r++;
      if (s.target.k === 'Name') storeName(s.target, x, env); else assignTarget(s.target, x, env);
      stmtStep(F, s, ['sFor', name, dbgRepr(x, 40), r, loop]);
      let res = 0;
      for (let i = 0; i < s.body.length; i++) if ((res = execStmt(s.body[i], env)) !== 0) break;
      if (res === BRK) return 0;
      if (res === RET) return RET;
      tick();
    }
    loop.n = r;
    if (!r) { F.sk = block(s.body); F.skN = 2; } // an empty loop skips its body: show it now and on the next line
    stmtStep(F, s, ['sForEnd', r]);
    return s.orelse.length ? execBlock(s.orelse, env) : 0;
  }
  function raised(F, x) {
    let type = x.pyType || 'Error', msg = x.message || '';
    quiet++;
    try { type = excClassOf(x).name; msg = excMessage(x) + hintOf(x); } catch (e) { /* keep what the error says of itself */ } finally { quiet--; }
    push('x', [['raise', type, cut(String(msg), 120)]]);
  }

  // ---------- the interpreter, with these hooks in place for the run ----------
  const plainEval = evalExpr, plainExec = execStmt, plainCall = callFunc, plainGen = genStep;
  const recEval = (e, env) => {
    if (quiet || !e.dbg || e.nb) return plainEval(e, env);
    const F = frames[frames.length - 1], B = F.box;
    if (!B || e.p === undefined || e.p < B.root.p || e.q > B.root.q) return plainEval(e, env);
    const c0 = calls, v = plainEval(e, env);
    if (F.box === B && !isLitNode(e)) {
      // A call to one of the program's own functions that just returned (its window has closed): the function this
      // node calls is the last one to return, after any called while working out its arguments.
      const R = retInfo, ok = e.k === 'Call' && R && R.at > c0 && R.v === v &&
        (e.fn.k === 'Name' ? loadName(e.fn, env) === R.f : e.fn.k === 'Attr' ? e.fn.name === R.f.name : true) ? R.f.name : '';
      put(F, B, e, v, ok);
    }
    return v;
  };
  const recExec = (s, env) => {
    if (quiet || !s.dbg || !s.line) return plainExec(s, env);
    const F = frames[frames.length - 1];
    if (F.f && !F.env) F.env = env;
    try {
      if (s.k === 'If') return tIf(s, env, F, 'if');
      if (s.k === 'While') return tWhile(s, env, F);
      if (s.k === 'For' && !s.isAsync) return tFor(s, env, F);
      return tStmt(s, env, F);
    } catch (x) {
      if (x instanceof PyError && !x.dbgSeen) { x.dbgSeen = true; raised(F, x); }
      throw x;
    }
  };
  const recCall = (f, args, kw) => {
    const node = f.node;
    if (quiet || node.isGen || node.isAsync) return plainCall(f, args, kw);
    if (!node.dbg || node.k === 'Lambda') { quiet++; try { return plainCall(f, args, kw); } finally { quiet--; } }
    const F = newFrame(f, args, kw), at = ++calls;
    frames.push(F);
    let done = false, v;
    try { v = plainCall(f, args, kw); done = true; return v; }
    finally { frames.pop(); if (done) retInfo = { f, v, at }; }
  };
  const recGen = (g, mode, val) => { quiet++; try { return plainGen(g, mode, val); } finally { quiet--; } };

  const prev = CTX, prevHush = dbgHush;
  CTX = ctx;
  dbgHush = f => { quiet++; try { return f(); } finally { quiet--; } };
  evalExpr = recEval; execStmt = recExec; callFunc = recCall; genStep = recGen;
  let status = 'ok', error = null;
  try {
    main.env = startProgram(ctx);
    execBlock(ast, main.env);
  } catch (x) {
    if (x instanceof DebugLong) status = 'long';
    else ({ status, error } = endWith(x, ctx));
  } finally { evalExpr = plainEval; execStmt = plainExec; callFunc = plainCall; genStep = plainGen; CTX = prev; dbgHush = prevHush; }
  // The last step: the end, with only the main program left.
  frames.length = 1;
  main.box = null; main.bs = null; main.sk = null;
  if (error && error.line) main.ln = error.line;
  const endMsg = status === 'ok' ? ['end'] : status === 'long' ? ['cut', max] : status === 'tle' ? ['tle'] : status === 'ole' ? ['ole']
    : ['endErr', error.type, cut(String(error.msg || ''), 120), error.line || 0];
  steps.length = Math.min(steps.length, max);
  ctx.steps = 0; // the views of the last variables may count a few steps of their own: not against a limit already reached
  const vprev = CTX;
  CTX = ctx;
  try { steps.push({ k: 'end', fr: [snapOf(main, true)], o: ctx.outLen, i: ctx.lineIdx, m: [endMsg] }); } finally { CTX = vprev; }
  for (const st of steps) for (const part of st.m) for (let j = 1; j < part.length; j++) if (part[j] instanceof DbgLoop) part[j] = part[j].n;
  return { status, error, src, steps, stdout: ctx.out.join(''), lines: ctx.lines, ms: now() - ctx.t0 };
}
