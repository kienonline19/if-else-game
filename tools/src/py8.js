
// ===================== Native modules, part 3: collections, re, json, copy, typing ... =====================
// ----- collections: deque, defaultdict, OrderedDict and namedtuple, written in JavaScript for speed -----
const PY_KWLIST = ['False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield'];
const PY_SOFTKW = ['_', 'case', 'match', 'type'];
function makeNamedTuple(typename, fields, defaults, module, rename) {
  const ID = /^[\p{L}\p{Nl}_][\p{L}\p{Nl}\p{Mn}\p{Mc}\p{Nd}\p{Pc}]*$/u;
  if (rename) {
    const seen = new Set();
    fields = fields.map((f, i) => {
      const bad = !ID.test(f) || PY_KWLIST.includes(f) || f.startsWith('_') || seen.has(f);
      seen.add(f);
      return bad ? '_' + i : f;
    });
  }
  for (const n of [typename, ...fields]) {
    if (!ID.test(n)) throw err('ValueError', `Type names and field names must be valid identifiers: ${strRepr(n)}`);
    if (PY_KWLIST.includes(n)) throw err('ValueError', `Type names and field names cannot be a keyword: ${strRepr(n)}`);
  }
  const seen = new Set();
  for (const f of fields) {
    if (f.startsWith('_')) throw err('ValueError', `Field names cannot start with an underscore: ${strRepr(f)}`);
    if (seen.has(f)) throw err('ValueError', `Encountered duplicate field name: ${strRepr(f)}`);
    seen.add(f);
  }
  if (defaults.length > fields.length) throw err('TypeError', 'Got more default values than field names');
  const cls = new PyClass(typename, [T.tuple]);
  cls.mro = c3(cls); cls.layout = 'tuple'; cls.user = true; cls.module = module || '__main__';
  cls.slots = new Set();
  const n = fields.length, firstDef = n - defaults.length;
  const build = (c, a, kw) => {
    const vals = new Array(n);
    if (a.length > n) throw err('TypeError', `${typename}.__new__() takes ${n + 1} positional argument${n ? 's' : ''} but ${a.length + 1} were given`);
    for (let i = 0; i < a.length; i++) vals[i] = a[i];
    if (kw) for (const k in kw) {
      const i = fields.indexOf(k);
      if (i < 0) throw wrongKw(`${typename}.__new__`, k, fields);
      if (i < a.length) throw err('TypeError', `${typename}.__new__() got multiple values for argument '${k}'`);
      vals[i] = kw[k];
    }
    const missing = [];
    for (let i = 0; i < n; i++) if (vals[i] === undefined) { if (i >= firstDef) vals[i] = defaults[i - firstDef]; else missing.push(fields[i]); }
    if (missing.length) throw err('TypeError', `${typename}.__new__() missing ${plural(missing.length, 'required positional argument')}: ${nameList(missing)}`);
    const t = new PyTuple(vals);
    t.cls = c;
    if (c !== cls) t.d = new NS();
    return t;
  };
  cls.d.__new__ = new PyStaticMethod(SB('__new__', (a, kw) => build(a[0], a.slice(1), kw)));
  fields.forEach((f, i) => { cls.d[f] = new PyProperty(SB(f, a => a[0].items[i]), null, null, `Alias for field number ${i}`); cls.d[f].name = f; });
  cls.d._fields = new PyTuple(fields.slice());
  cls.d.__match_args__ = new PyTuple(fields.slice());
  cls.d._field_defaults = newDict(defaults.map((v, i) => [fields[firstDef + i], v]));
  cls.d.__repr__ = MB('__repr__', a => reprNested(a[0], `${a[0].cls.name}(`, ')', () => fields.map((f, i) => `${f}=${pyRepr(a[0].items[i])}`).join(', ')));
  cls.d._asdict = MB('_asdict', a => newDict(fields.map((f, i) => [f, a[0].items[i]])));
  cls.d._replace = MB('_replace', (a, kw) => {
    const vals = a[0].items.slice();
    if (kw) for (const k in kw) { const i = fields.indexOf(k); if (i < 0) throw err('ValueError', `Got unexpected field names: [${strRepr(k)}]`); vals[i] = kw[k]; }
    return callValue(a[0].cls, vals, null);
  });
  cls.d._make = new PyClassMethod(SB('_make', a => {
    const vals = toArray(a[1]);
    if (vals.length !== n) throw err('TypeError', `Expected ${n} arguments, got ${vals.length}`);
    return build(a[0], vals, null);
  }));
  cls.d.__getnewargs__ = MB('__getnewargs__', a => new PyTuple(a[0].items.slice()));
  cls.d.__doc__ = `${typename}(${fields.join(', ')})`;
  cls.doc = cls.d.__doc__;
  return cls;
}
function fieldNames(v) {
  v = plain(v);
  if (typeof v === 'string') return v.replace(/,/g, ' ').split(/\s+/).filter(Boolean);
  return toArray(v).map(x => pyStr(x));
}
// deque: a ring buffer
const dqLen = q => q.n;
const dqAt = (q, i) => q.buf[(q.h + i) & (q.buf.length - 1)];
function dqGrow(q) {
  const old = q.buf, nb = new Array(old.length * 2);
  for (let i = 0; i < q.n; i++) nb[i] = old[(q.h + i) & (old.length - 1)];
  q.buf = nb; q.h = 0;
}
function dqPush(q, x) {
  if (q.maxlen === 0) return;
  if (q.n === q.buf.length) dqGrow(q);
  q.buf[(q.h + q.n) & (q.buf.length - 1)] = x; q.n++; q.state++;
  if (q.maxlen !== null && q.n > q.maxlen) dqShift(q);
}
function dqUnshift(q, x) {
  if (q.maxlen === 0) return;
  if (q.n === q.buf.length) dqGrow(q);
  q.h = (q.h - 1) & (q.buf.length - 1); q.buf[q.h] = x; q.n++; q.state++;
  if (q.maxlen !== null && q.n > q.maxlen) dqPop(q);
}
function dqPop(q) { if (!q.n) throw err('IndexError', 'pop from an empty deque'); q.n--; q.state++; const i = (q.h + q.n) & (q.buf.length - 1), x = q.buf[i]; q.buf[i] = undefined; return x; }
function dqShift(q) { if (!q.n) throw err('IndexError', 'pop from an empty deque'); const x = q.buf[q.h]; q.buf[q.h] = undefined; q.h = (q.h + 1) & (q.buf.length - 1); q.n--; q.state++; return x; }
const dqItems = q => { const out = new Array(q.n); for (let i = 0; i < q.n; i++) out[i] = dqAt(q, i); return out; };
function dqSet(q, items) { let cap = 8; while (cap < items.length) cap *= 2; q.buf = new Array(cap); for (let i = 0; i < items.length; i++) q.buf[i] = items[i]; q.h = 0; q.n = items.length; q.state++; }
function dqIndex(q, i, what) {
  const b = toIndex(i);
  if (b === null) throw err('TypeError', `sequence index must be integer, not '${typeName(i)}'`);
  let k = Number(b);
  if (k < 0) k += q.n;
  if (k < 0 || k >= q.n) throw isHuge(b) ? badIndex(i, b, '') : err('IndexError', `deque ${what}index out of range`);
  return k;
}
const dqOf = v => { if (!(v instanceof PyInstance && v.q)) throw err('TypeError', `descriptor requires a 'collections.deque' object but received '${typeName(v)}'`); return v.q; };
const DequeCls = nativeClass('deque', 'collections', {
  __init__: (a, kw) => {
    const [src, ml] = getArgs('deque', a.slice(1), kw || EMPTY_KW, ['iterable', 'maxlen']);
    let maxlen = null;
    if (ml !== undefined && ml !== null) { if (toIndex(ml) === null) throw err('TypeError', 'an integer is required'); maxlen = idxArg(ml); if (maxlen < 0) throw err('ValueError', 'maxlen must be non-negative'); }
    const q = { buf: new Array(8), h: 0, n: 0, maxlen, state: 0 };
    a[0].q = q;
    if (src !== undefined) { const next = getIter(src); for (let x = next(); x !== DONE; x = next()) { tick(); dqPush(q, x); } }
    return null;
  },
  append: a => { dqPush(dqOf(a[0]), a[1]); return null; },
  appendleft: a => { dqUnshift(dqOf(a[0]), a[1]); return null; },
  pop: a => dqPop(dqOf(a[0])),
  popleft: a => dqShift(dqOf(a[0])),
  extend: a => { const q = dqOf(a[0]); const items = a[1] === a[0] ? dqItems(q) : toArray(a[1]); for (const x of items) dqPush(q, x); return null; },
  extendleft: a => { const q = dqOf(a[0]); const items = a[1] === a[0] ? dqItems(q) : toArray(a[1]); for (const x of items) dqUnshift(q, x); return null; },
  clear: a => { dqSet(dqOf(a[0]), []); return null; },
  copy: a => { const q = dqOf(a[0]); return callValue(a[0].cls, [dqItems(q), q.maxlen === null ? null : BigInt(q.maxlen)], null); },
  __copy__: a => callMethod(a[0], 'copy', [], null),
  count: a => { const q = dqOf(a[0]); let c = 0n; for (let i = 0; i < q.n; i++) if (itemEq(dqAt(q, i), a[1])) c++; return c; },
  index: a => {
    const q = dqOf(a[0]);
    const [st, en] = spanArgs(q.n, a.slice(1), 1, '');
    for (let i = st; i < Math.min(en, q.n); i++) if (itemEq(dqAt(q, i), a[1])) return BigInt(i);
    throw err('ValueError', 'deque.index(x): x not in deque');
  },
  insert: a => {
    const q = dqOf(a[0]);
    if (q.maxlen !== null && q.n >= q.maxlen) throw err('IndexError', 'deque already at its maximum size');
    const items = dqItems(q);
    let i = idxArg(a[1]);
    if (i < 0) { i += items.length; if (i < 0) i = 0; } else if (i > items.length) i = items.length;
    items.splice(i, 0, a[2]);
    dqSet(q, items);
    return null;
  },
  remove: a => {
    const q = dqOf(a[0]), items = dqItems(q);
    for (let i = 0; i < items.length; i++) if (itemEq(items[i], a[1])) { items.splice(i, 1); dqSet(q, items); return null; }
    throw err('ValueError', 'deque.remove(x): x not in deque');
  },
  reverse: a => { const q = dqOf(a[0]); dqSet(q, dqItems(q).reverse()); return null; },
  rotate: a => {
    const q = dqOf(a[0]);
    let k = a.length > 1 ? idxArg(a[1]) : 1;
    if (q.n <= 1) return null;
    k %= q.n; if (k < 0) k += q.n;
    for (let i = 0; i < k; i++) dqUnshift(q, dqPop(q));
    return null;
  },
  maxlen: prop('maxlen', o => (o.q.maxlen === null ? null : BigInt(o.q.maxlen))),
  __len__: a => BigInt(dqOf(a[0]).n),
  __bool__: a => dqOf(a[0]).n > 0,
  __getitem__: a => { const q = dqOf(a[0]); if (a[1] instanceof PySlice) throw err('TypeError', "sequence index must be integer, not 'slice'"); return dqAt(q, dqIndex(q, a[1], '')); },
  __setitem__: a => { const q = dqOf(a[0]); q.buf[(q.h + dqIndex(q, a[1], '')) & (q.buf.length - 1)] = a[2]; return null; },
  __delitem__: a => { const q = dqOf(a[0]), items = dqItems(q); items.splice(dqIndex(q, a[1], ''), 1); dqSet(q, items); return null; },
  __contains__: a => { const q = dqOf(a[0]); for (let i = 0; i < q.n; i++) if (itemEq(dqAt(q, i), a[1])) return true; return false; },
  __iter__: a => {
    const q = dqOf(a[0]), st = q.state;
    let i = 0;
    return new PyIter(() => { if (q.state !== st) throw err('RuntimeError', 'deque mutated during iteration'); return i < q.n ? dqAt(q, i++) : DONE; }, '_collections._deque_iterator');
  },
  __reversed__: a => { const q = dqOf(a[0]); let i = q.n; return new PyIter(() => (i > 0 ? dqAt(q, --i) : DONE), '_collections._deque_reverse_iterator'); },
  __repr__: a => {
    const q = dqOf(a[0]);
    return reprNested(a[0], `${a[0].cls.name}([`, q.maxlen === null ? '])' : `], maxlen=${q.maxlen})`, () => dqItems(q).map(pyRepr).join(', '));
  },
  __eq__: a => (a[1] instanceof PyInstance && a[1].q ? seqEq(dqItems(a[0].q), dqItems(a[1].q)) : NOTIMPL),
  __ne__: a => (a[1] instanceof PyInstance && a[1].q ? !seqEq(dqItems(a[0].q), dqItems(a[1].q)) : NOTIMPL),
  __lt__: a => (a[1] instanceof PyInstance && a[1].q ? cmpSeq('<', dqItems(a[0].q), dqItems(a[1].q)) : NOTIMPL),
  __le__: a => (a[1] instanceof PyInstance && a[1].q ? cmpSeq('<=', dqItems(a[0].q), dqItems(a[1].q)) : NOTIMPL),
  __gt__: a => (a[1] instanceof PyInstance && a[1].q ? cmpSeq('>', dqItems(a[0].q), dqItems(a[1].q)) : NOTIMPL),
  __ge__: a => (a[1] instanceof PyInstance && a[1].q ? cmpSeq('>=', dqItems(a[0].q), dqItems(a[1].q)) : NOTIMPL),
  __add__: a => { if (!(a[1] instanceof PyInstance && a[1].q)) throw err('TypeError', `can only concatenate deque (not "${typeName(a[1])}") to deque`); const r = callMethod(a[0], 'copy', [], null); for (const x of dqItems(a[1].q)) dqPush(r.q, x); return r; },
  __iadd__: a => { callMethod(a[0], 'extend', [a[1]], null); return a[0]; },
  __mul__: a => { const items = dqItems(a[0].q), r = callMethod(a[0], 'copy', [], null), most = r.q.maxlen; dqSet(r.q, []); if (toIndex(a[1]) === null) throw err('TypeError', `can't multiply sequence by non-int of type '${typeName(a[1])}'`); let k = Math.max(0, sizeArg(a[1])); if (most !== null && items.length) k = Math.min(k, Math.ceil(most / items.length)); if (items.length * k > 4e6) throw err('MemoryError', 'that would be way too long!'); if (items.length) for (let i = 0; i < k; i++) for (const x of items) dqPush(r.q, x); return r; },
  __class_getitem__: new PyClassMethod(SB('__class_getitem__', a => new PyGenericAlias(a[0], [a[1]]))),
  __imul__: a => { const r = callMethod(a[0], '__mul__', [a[1]], null); dqSet(a[0].q, dqItems(r.q)); return a[0]; },
}, null, '0 clear copy pop popleft reverse,1 append appendleft count extend extendleft remove,0-1 rotate,1-3 index,2 insert');
DequeCls.d.__rmul__ = MB('__rmul__', a => callMethod(a[0], '__mul__', [a[1]], null));
guardClass(DequeCls);
DequeCls.d.__hash__ = null;
DequeCls.seqMatch = true;
const DefaultDictCls = nativeClass('defaultdict', 'collections', {
  __init__: (a, kw) => {
    const self = a[0], f = a.length > 1 ? a[1] : null;
    if (f !== null && !isCallable(f)) throw err('TypeError', 'first argument must be callable or None');
    self.factory = f;
    dictUpdate(self, a.slice(2), kw || EMPTY_KW, 'defaultdict');
    return null;
  },
  __missing__: a => {
    const self = a[0];
    if (self.factory === null || self.factory === undefined) throw keyError(a[1]);
    const v = callValue(self.factory, [], null);
    dictSet(self, a[1], v);
    return v;
  },
  __repr__: a => reprNested(a[0], `${a[0].cls.name}(`, ')', () => `${a[0].factory === null || a[0].factory === undefined ? 'None' : pyRepr(a[0].factory)}, ${reprOf(dictCopy(a[0]))}`),
  copy: a => { const d = callValue(a[0].cls, [a[0].factory === undefined ? null : a[0].factory], null); for (const e of a[0].m.values()) dictSet(d, e[0], e[1]); return d; },
  __copy__: a => callMethod(a[0], 'copy', [], null),
  __or__: a => { if (!(a[1] instanceof PyDict)) return NOTIMPL; const d = callMethod(a[0], 'copy', [], null); mergeMapping(d, a[1]); return d; },
  default_factory: prop('default_factory', o => (o.factory === undefined ? null : o.factory), (o, v) => { o.factory = v; }),
}, [T.dict], '0 copy');
DefaultDictCls.d.default_factory.fdel = SB('default_factory', a => { a[0].factory = null; return null; });
const OrderedDictCls = nativeClass('OrderedDict', 'collections', {
  move_to_end: (a, kw) => {
    const [key, last] = getArgs('move_to_end', a.slice(1), kw || EMPTY_KW, ['key', 'last'], 1);
    const d = a[0], v = dictGet(d, key);
    if (v === undefined) throw keyError(key);
    dictDel(d, key);
    if (last === undefined || truthy(last)) dictSet(d, key, v);
    else { const rest = [...d.m.values()]; d.m.clear(); if (d.m.hc) d.m.hc.clear(); dictSet(d, key, v); for (const e of rest) dictSet(d, e[0], e[1]); }
    return null;
  },
  popitem: (a, kw) => {
    const [last] = getArgs('popitem', a.slice(1), kw || EMPTY_KW, ['last']);
    const d = a[0];
    if (!d.m.size) throw keyError('dictionary is empty');
    const keys = [...d.m.keys()], k = last === undefined || truthy(last) ? keys[keys.length - 1] : keys[0], e = d.m.get(k);
    d.m.delete(k);
    return new PyTuple([e[0], e[1]]);
  },
  __repr__: a => (a[0].m.size ? reprNested(a[0], `${a[0].cls.name}(`, ')', () => reprOf(dictCopy(a[0]))) : `${a[0].cls.name}()`),
  __eq__: a => {
    const x = a[0], y = a[1];
    if (!(y instanceof PyDict)) return NOTIMPL;
    if (!rawEq(x, y)) return false;
    if (y.cls && isSubclass(y.cls, OrderedDictCls)) { const kx = [...x.m.values()], ky = [...y.m.values()]; for (let i = 0; i < kx.length; i++) if (!pyEq(kx[i][0], ky[i][0])) return false; }
    return true;
  },
  __ne__: a => { const r = callMethod(a[0], '__eq__', [a[1]], null); return r === NOTIMPL ? r : !r; },
  copy: a => { const d = callValue(a[0].cls, [], null); for (const e of a[0].m.values()) dictSet(d, e[0], e[1]); return d; },
  __copy__: a => callMethod(a[0], 'copy', [], null),
  __reversed__: a => DICT_M.__reversed__(a[0]),
  __or__: a => { if (!(a[1] instanceof PyDict)) return NOTIMPL; const d = callMethod(a[0], 'copy', [], null); mergeMapping(d, a[1]); return d; },
}, [T.dict], '0 copy');
OrderedDictCls.d.__hash__ = null;
nativeModule('_collections', ns => {
  ns.deque = DequeCls;
  ns.defaultdict = DefaultDictCls;
  ns.OrderedDict = OrderedDictCls;
  defn(ns, 'namedtuple', named('namedtuple(typename, field_names, *, rename=, defaults=, module=)', ([tn, fn], o) => {
    const defaults = o.defaults === null ? [] : toArray(o.defaults);
    const mod = o.module !== null ? pyStr(o.module) : CTX.globals.__name__ || '__main__';
    return makeNamedTuple(reqStr(tn, 'typename'), fieldNames(fn), defaults, mod, truthy(o.rename));
  }));
  defn(ns, '_count_elements', a => {
    const m = a[0], next = getIter(a[1]);
    const fast = m instanceof PyDict && (!m.cls || (!userLookup(m.cls, '__setitem__') && !userLookup(m.cls, '__getitem__') && !userLookup(m.cls, 'get')));
    for (let x = next(); x !== DONE; x = next()) {
      tick();
      if (fast) { const v = dictGet(m, x); dictSet(m, x, v === undefined ? 1n : typeof v === 'bigint' ? v + 1n : binop('+', v, 1n)); }
      else setItem(m, x, binop('+', callMethod(m, 'get', [x, 0n], null), 1n));
    }
    return null;
  });
});

// ----- collections.abc: the abstract classes, with the built-in types registered like CPython -----
const ABC_BUILTIN = {
  Hashable: 'int bool float complex str bytes tuple frozenset range NoneType function builtin_function_or_method method type slice ellipsis',
  Iterable: 'str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items generator deque memoryview',
  Iterator: 'generator', Reversible: 'list tuple str range dict bytes bytearray dict_keys dict_values dict_items deque',
  Sized: 'str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items deque memoryview',
  Container: 'str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items deque memoryview',
  Collection: 'str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items deque memoryview',
  Sequence: 'str bytes bytearray list tuple range memoryview deque', MutableSequence: 'list bytearray deque', ByteString: 'bytes bytearray',
  Set: 'set frozenset dict_keys dict_items', MutableSet: 'set', Mapping: 'dict', MutableMapping: 'dict',
  MappingView: 'dict_keys dict_values dict_items', KeysView: 'dict_keys', ItemsView: 'dict_items', ValuesView: 'dict_values',
  Callable: 'function builtin_function_or_method method type', Generator: 'generator', Coroutine: 'coroutine', Awaitable: 'coroutine',
  AsyncGenerator: 'async_generator', AsyncIterable: 'async_generator', AsyncIterator: 'async_generator', Buffer: 'bytes bytearray memoryview',
};
const ABC_METHODS = {
  Hashable: ['__hash__'], Iterable: ['__iter__'], Iterator: ['__iter__', '__next__'], Reversible: ['__reversed__', '__iter__'], Sized: ['__len__'],
  Container: ['__contains__'], Collection: ['__len__', '__iter__', '__contains__'], Callable: ['__call__'], Generator: ['__iter__', '__next__', 'send', 'throw', 'close'],
  Awaitable: ['__await__'], Coroutine: ['__await__', 'send', 'throw', 'close'], AsyncIterable: ['__aiter__'], AsyncIterator: ['__aiter__', '__anext__'], Buffer: ['__buffer__'],
};
const ABC_BASES = {
  Iterator: ['Iterable'], Reversible: ['Iterable'], Collection: ['Sized', 'Iterable', 'Container'], Generator: ['Iterator'], Sequence: ['Reversible', 'Collection'],
  MutableSequence: ['Sequence'], ByteString: ['Sequence'], Set: ['Collection'], MutableSet: ['Set'], Mapping: ['Collection'], MutableMapping: ['Mapping'],
  MappingView: ['Sized'], KeysView: ['MappingView', 'Set'], ItemsView: ['MappingView', 'Set'], ValuesView: ['MappingView', 'Collection'],
  Coroutine: ['Awaitable'], AsyncIterator: ['AsyncIterable'], AsyncGenerator: ['AsyncIterator'],
};
let ABCS = null;
function abcClasses() {
  if (ABCS) return ABCS;
  ABCS = Object.create(null);
  const seqIter = a => { const self = a[0]; let i = 0n; return new PyIter(() => { try { return getItem(self, i++); } catch (x) { if (x instanceof PyError && excMatches(x, T.IndexError)) return DONE; throw x; } }, 'iterator'); };
  const mixins = {
    Iterator: { __iter__: a => a[0] },
    Sequence: {
      __iter__: seqIter,
      __contains__: a => { const next = seqIter([a[0]]).next; for (let x = next(); x !== DONE; x = next()) if (itemEq(x, a[1])) return true; return false; },
      __reversed__: a => { const self = a[0]; let i = lenOf(self); return new PyIter(() => (i > 0n ? getItem(self, --i) : DONE), 'reversed'); },
      index: named('Sequence.index(self, value, start=, stop=)', a => {
        const n = Number(lenOf(a[0])), [st, en] = spanArgs(n, [a[2] === undefined ? null : a[2], a[3] === undefined ? null : a[3]], 0);
        for (let i = st; i < en; i++) { const x = getItem(a[0], BigInt(i)); if (itemEq(x, a[1])) return BigInt(i); }
        throw err('ValueError', '');
      }),
      count: named('Sequence.count(self, value)', a => { const next = seqIter([a[0]]).next; let c = 0n; for (let x = next(); x !== DONE; x = next()) if (itemEq(x, a[1])) c++; return c; }),
    },
    MutableSequence: {
      append: named('MutableSequence.append(self, value)', a => { callMethod(a[0], 'insert', [lenOf(a[0]), a[1]], null); return null; }),
      extend: named('MutableSequence.extend(self, values)', a => { for (const x of toArray(a[1])) callMethod(a[0], 'append', [x], null); return null; }),
      pop: named('MutableSequence.pop(self, index=)', a => { const i = a[1] === undefined ? -1n : a[1], v = getItem(a[0], i); delItem(a[0], i); return v; }),
      remove: named('MutableSequence.remove(self, value)', a => { delItem(a[0], callMethod(a[0], 'index', [a[1]], null)); return null; }),
      reverse: a => { const n = lenOf(a[0]); for (let i = 0n; i < n / 2n; i++) { const x = getItem(a[0], i), y = getItem(a[0], n - 1n - i); setItem(a[0], i, y); setItem(a[0], n - 1n - i, x); } return null; },
      clear: a => { while (lenOf(a[0]) > 0n) delItem(a[0], -1n); return null; },
      __iadd__: a => { callMethod(a[0], 'extend', [a[1]], null); return a[0]; },
    },
    Mapping: {
      get: named('Mapping.get(self, key, default=)', a => { try { return getItem(a[0], a[1]); } catch (x) { if (x instanceof PyError && excMatches(x, T.KeyError)) return a[2] === undefined ? null : a[2]; throw x; } }),
      __contains__: a => { try { getItem(a[0], a[1]); return true; } catch (x) { if (x instanceof PyError && excMatches(x, T.KeyError)) return false; throw x; } },
      keys: a => toArray(a[0]),
      items: a => toArray(a[0]).map(k => new PyTuple([k, getItem(a[0], k)])),
      values: a => toArray(a[0]).map(k => getItem(a[0], k)),
      __eq__: a => { const o = a[1]; if (!(o instanceof PyDict || (userish(o) && hasAttr(o, 'keys')))) return NOTIMPL; const x = new PyDict(), y = new PyDict(); mergeMapping(x, a[0]); mergeMapping(y, o); return rawEq(x, y); },
    },
    MutableMapping: {
      pop: named('MutableMapping.pop(self, key, default=)', a => { try { const v = getItem(a[0], a[1]); delItem(a[0], a[1]); return v; } catch (x) { if (x instanceof PyError && excMatches(x, T.KeyError) && a[2] !== undefined) return a[2]; throw x; } }),
      popitem: a => { const k = getIter(a[0])(); if (k === DONE) throw err('KeyError', ''); const v = getItem(a[0], k); delItem(a[0], k); return new PyTuple([k, v]); },
      clear: a => { for (const k of toArray(a[0])) delItem(a[0], k); return null; },
      update: (a, kw) => { const d = new PyDict(); dictUpdate(d, a.slice(1), kw || EMPTY_KW, 'update'); for (const e of d.m.values()) setItem(a[0], e[0], e[1]); return null; },
      setdefault: named('MutableMapping.setdefault(self, key, default=)', a => { try { return getItem(a[0], a[1]); } catch (x) { if (!(x instanceof PyError && excMatches(x, T.KeyError))) throw x; const v = a[2] === undefined ? null : a[2]; setItem(a[0], a[1], v); return v; } }),
    },
  };
  const make = name => {
    if (ABCS[name]) return ABCS[name];
    const bases = (ABC_BASES[name] || []).map(make);
    const c = nativeClass(name, 'collections.abc', mixins[name] || {}, bases.length ? bases : [T.object]);
    const names = new Set((ABC_BUILTIN[name] || '').split(' ').filter(Boolean)), meths = ABC_METHODS[name];
    c.subhook = sub => {
      if (!(sub instanceof PyClass)) return undefined;
      for (const m of sub.mro) if (!m.user && names.has(m.name)) return true;
      if (name === 'Iterator' && sub.mro.some(m => m.name.endsWith('iterator') || m === T.enumerate || m === T.zip || m === T.map || m === T.filter || m === T.reversed)) return true;
      if (name === 'Iterable' && sub.mro.some(m => m.name.endsWith('iterator') || m === T.enumerate || m === T.zip || m === T.map || m === T.filter || m === T.reversed)) return true;
      if (meths && sub.user && meths.every(mn => { const v = classLookup(sub, mn); return v !== undefined && v !== null && !(v instanceof PyBuiltin && v.dflt); })) return true;
      return undefined;
    };
    c.d.__class_getitem__ = new PyClassMethod(SB('__class_getitem__', a => new PyGenericAlias(a[0], a[1] instanceof PyTuple ? a[1].items : [a[1]])));
    c.d.register = new PyClassMethod(SB('register', a => { const prev = c.subhook; c.subhook = s => (s instanceof PyClass && (s === a[1] || s.mro.includes(a[1])) ? true : prev(s)); return a[1]; }));
    ABCS[name] = c;
    return c;
  };
  for (const n of Object.keys(ABC_BUILTIN)) make(n);
  return ABCS;
}
nativeModule('collections.abc', ns => { Object.assign(ns, abcClasses()); });
nativeModule('_collections_abc', ns => { Object.assign(ns, abcClasses()); });

// ----- re: Python patterns, translated for JavaScript's RegExp -----
const RE_I = 2, RE_L = 4, RE_M = 8, RE_S = 16, RE_U = 32, RE_X = 64, RE_A = 256;
const RE_WORD = '\\p{L}\\p{N}_';
let RE_ERR = null;
function reError(msg, pat, pos) {
  if (!RE_ERR) { RE_ERR = new PyClass('PatternError', [T.Exception]); RE_ERR.mro = c3(RE_ERR); RE_ERR.layout = 'exc'; RE_ERR.module = 're'; RE_ERR.user = true; }
  const full = pos === undefined ? msg : `${msg} at position ${pos}`;
  const pe = new PyError('PatternError', full);
  pe.exc = newExc(RE_ERR, [full]);
  pe.exc.d.msg = msg; pe.exc.d.pattern = pat; pe.exc.d.pos = pos === undefined ? null : BigInt(pos);
  return pe;
}
// Python pattern -> { src, flags, groups, names }
function translateRe(pat, flags) {
  if (typeof pat !== 'string') pat = latin1(bytesOf(pat));
  let m = /^\(\?([aiLmsux]+)\)/.exec(pat);
  while (m) {
    for (const c of m[1]) flags |= { a: RE_A, i: RE_I, L: RE_L, m: RE_M, s: RE_S, u: RE_U, x: RE_X }[c];
    pat = pat.slice(m[0].length);
    m = /^\(\?([aiLmsux]+)\)/.exec(pat);
  }
  const ascii = !!(flags & RE_A), verbose = !!(flags & RE_X);
  const W = ascii ? 'A-Za-z0-9_' : RE_WORD, WS = ascii ? ' \\t\\n\\r\\f\\v' : WS_CLASS;
  const names = new Map();
  const open = []; // where the groups start that are not closed yet
  let out = '', i = 0, groups = 0, canQuant = false;
  const n = pat.length;
  const lit = ch => (/[\^$\\.*+?()[\]{}|/]/.test(ch) ? '\\' + ch : ch === '\n' ? '\\n' : ch);
  const esc = (inClass) => { // after a backslash at pat[i]
    const c = pat[i++];
    if (c === undefined) throw reError('bad escape (end of pattern)', pat, i - 1);
    switch (c) {
      case 'd': return ascii ? (inClass ? '0-9' : '[0-9]') : (inClass ? '\\p{Nd}' : '\\p{Nd}');
      case 'D': return ascii ? '[^0-9]' : '\\P{Nd}';
      case 'w': return inClass ? W : `[${W}]`;
      case 'W': return inClass ? (ascii ? '\\W' : '\\W') : `[^${W}]`;
      case 's': return inClass ? WS : `[${WS}]`;
      case 'S': return inClass ? '\\S' : `[^${WS}]`;
      case 'b': return inClass ? '\\x08' : `(?:(?<=[${W}])(?![${W}])|(?<![${W}])(?=[${W}]))`;
      case 'B': return `(?:(?<=[${W}])(?=[${W}])|(?<![${W}])(?![${W}]))`;
      case 'A': return '(?<![\\s\\S])';
      case 'Z': case 'z': return '(?![\\s\\S])';
      case 'n': return '\\n';
      case 't': return '\\t';
      case 'r': return '\\r';
      case 'f': return '\\f';
      case 'v': return '\\v';
      case 'a': return '\\x07';
      case 'x': { const h = /^[0-9a-fA-F]{2}/.exec(pat.slice(i)); if (!h) throw reError('incomplete escape \\x', pat, i - 2); i += 2; return lit(String.fromCharCode(parseInt(h[0], 16))); }
      case 'u': case 'U': {
        const len = c === 'u' ? 4 : 8, h = new RegExp(`^[0-9a-fA-F]{${len}}`).exec(pat.slice(i));
        if (!h) throw reError(`incomplete escape \\${c}`, pat, i - 2);
        i += len;
        return lit(String.fromCodePoint(parseInt(h[0], 16)));
      }
      case 'N': throw reError('named Unicode escapes are not supported here', pat, i - 2);
    }
    if (c >= '0' && c <= '9') {
      if (c === '0' || (inClass && c <= '7')) { let o = c; while (o.length < 3 && /[0-7]/.test(pat[i] || '')) o += pat[i++]; return lit(String.fromCharCode(parseInt(o, 8))); }
      if (inClass) throw reError(`bad escape \\${c}`, pat, i - 2);
      let d = c;
      if (/[0-9]/.test(pat[i] || '')) {
        if (/[0-7]/.test(c) && /[0-7]/.test(pat[i]) && /[0-7]/.test(pat[i + 1] || '')) { const o = c + pat[i] + pat[i + 1]; i += 2; return lit(String.fromCharCode(parseInt(o, 8))); }
        d += pat[i++];
      }
      if (Number(d) > groups) throw reError(`invalid group reference ${d}`, pat, i - d.length);
      return `\\${d}(?:)`;
    }
    if (/[A-Za-z]/.test(c)) throw reError(`bad escape \\${c}`, pat, i - 2);
    if (inClass) return c === '-' || c === ']' || c === '\\' || c === '^' || c === '[' ? '\\' + c : lit(c);
    return lit(c);
  };
  while (i < n) {
    let c = pat[i];
    if (verbose && /\s/.test(c)) { i++; continue; }
    if (verbose && c === '#') { while (i < n && pat[i] !== '\n') i++; continue; }
    if (c === '\\') { i++; const e = esc(false); out += e; canQuant = !/^\(\?<?[=!]/.test(e) && e !== '(?<![\\s\\S])' && e !== '(?![\\s\\S])'; continue; }
    if (c === '[') {
      i++;
      let cls = '[';
      if (pat[i] === '^') { cls += '^'; i++; }
      if (pat[i] === ']') { cls += '\\]'; i++; }
      while (i < n && pat[i] !== ']') {
        const d = pat[i];
        if (d === '\\') { i++; cls += esc(true); continue; }
        if (d === '[') { cls += '\\['; i++; continue; }
        if (d === '&' || d === '~' || d === '|') { cls += d; i++; continue; }
        cls += d === '\n' ? '\\n' : d;
        i++;
      }
      if (i >= n) throw reError('unterminated character set', pat, out.length);
      i++;
      out += cls + ']';
      canQuant = true;
      continue;
    }
    if (c === '(') {
      if (pat[i + 1] === '?') {
        const rest = pat.slice(i + 2);
        if (rest.startsWith('P<') || (rest[0] === '<' && rest[1] !== '=' && rest[1] !== '!')) {
          const start = rest.startsWith('P<') ? 4 : 3, end = pat.indexOf('>', i + start);
          const name = pat.slice(i + start, end);
          if (end < 0 || !/^[\p{L}_][\p{L}\p{N}_]*$/u.test(name)) throw reError(`bad character in group name ${strRepr(name)}`, pat, i + start);
          if (names.has(name)) throw reError(`redefinition of group name ${strRepr(name)} as group ${groups + 1}; was group ${names.get(name)}`, pat, i + start);
          groups++; names.set(name, groups); open.push(i);
          out += `(?<${name}>`; i = end + 1; canQuant = false; continue;
        }
        if (rest.startsWith('P=')) {
          const end = pat.indexOf(')', i);
          const name = pat.slice(i + 4, end);
          if (!names.has(name)) throw reError(`unknown group name ${strRepr(name)}`, pat, i + 4);
          out += `\\k<${name}>`; i = end + 1; canQuant = true; continue;
        }
        if (rest[0] === '#') { const end = pat.indexOf(')', i); i = end < 0 ? n : end + 1; continue; }
        if (rest[0] === ':' || rest[0] === '=' || rest[0] === '!' || rest.startsWith('<=') || rest.startsWith('<!')) {
          const len = rest[0] === '<' ? 4 : 3;
          open.push(i); out += pat.slice(i, i + len); i += len; canQuant = false; continue;
        }
        const fm = /^([aiLmsux]*)(?:-([imsx]+))?:/.exec(rest);
        if (fm) {
          for (const f of fm[1]) flags |= { a: RE_A, i: RE_I, L: RE_L, m: RE_M, s: RE_S, u: RE_U, x: RE_X }[f];
          open.push(i); out += '(?:'; i += 2 + fm[0].length; canQuant = false; continue;
        }
        if (/^[aiLmsux]+\)/.test(rest)) throw reError('global flags not at the start of the expression', pat, i);
        throw reError(rest[0] === '>' ? 'atomic groups are not supported here' : rest[0] === '(' ? 'conditional groups are not supported here' : `unknown extension ?${rest[0] || ''}`, pat, i + 1);
      }
      open.push(i); groups++; out += '('; i++; canQuant = false; continue;
    }
    if (c === ')') {
      if (!open.length) throw reError('unbalanced parenthesis', pat, i);
      open.pop(); out += ')'; i++; canQuant = true; continue;
    }
    if (c === '.') { out += flags & RE_S ? '[\\s\\S]' : '[^\\n]'; i++; canQuant = true; continue; }
    if (c === '^') { out += flags & RE_M ? '(?:(?<![\\s\\S])|(?<=\\n))' : '(?<![\\s\\S])'; i++; canQuant = false; continue; }
    if (c === '$') { out += flags & RE_M ? '(?=\\n|(?![\\s\\S]))' : '(?=\\n?(?![\\s\\S]))'; i++; canQuant = false; continue; }
    if (c === '*' || c === '+' || c === '?' || c === '{') {
      let q = c;
      if (c === '{') {
        const qm = /^\{(\d*)(?:(,)(\d*))?\}/.exec(pat.slice(i));
        if (!qm || (qm[1] === '' && qm[2] === undefined)) { out += '\\{'; i++; canQuant = true; continue; }
        if (qm[1] !== '' && qm[3] !== undefined && qm[3] !== '' && Number(qm[3]) < Number(qm[1])) throw reError('min repeat greater than max repeat', pat, i + 1);
        q = `{${qm[1] || '0'}${qm[2] ? ',' + (qm[3] || '') : ''}}`;
        i += qm[0].length;
      } else i++;
      if (!canQuant) throw reError(out.endsWith('*') || out.endsWith('+') || out.endsWith('?') || out.endsWith('}') ? 'multiple repeat' : 'nothing to repeat', pat, i - 1);
      if (pat[i] === '?') { q += '?'; i++; } else if (pat[i] === '+') throw reError('possessive quantifiers are not supported here', pat, i);
      out += q;
      canQuant = false;
      continue;
    }
    if (c === '}') { out += '\\}'; i++; canQuant = true; continue; }
    if (c === '|') { out += '|'; i++; canQuant = false; continue; }
    out += lit(c);
    i++;
    canQuant = true;
  }
  if (open.length) throw reError('missing ), unterminated subpattern', pat, open.pop());
  return { src: out, flags: flags | (ascii ? 0 : RE_U), groups, names, jsFlags: 'du' + (flags & RE_I ? 'i' : '') };
}
const RE_CACHE = new Map();
let PatternCls = null, MatchCls = null;
function reCompile(pat, flags) {
  if (pat instanceof PyInstance && pat.cls === PatternCls) { if (flags) throw err('ValueError', 'cannot process flags argument with a compiled pattern'); return pat; }
  if (typeof pat !== 'string' && !(pat instanceof PyBytes)) throw err('TypeError', 'first argument must be string or compiled pattern');
  const key = (typeof pat === 'string' ? 's' : 'b') + flags + ':' + (typeof pat === 'string' ? pat : latin1(pat.a));
  let p = RE_CACHE.get(key);
  if (!p) {
    const t = translateRe(pat, flags);
    let g, y, full;
    try {
      g = new RegExp(t.src, t.jsFlags + 'g');
      y = new RegExp(t.src, t.jsFlags + 'y');
      full = new RegExp(`(?:${t.src})(?![\\s\\S])`, t.jsFlags + 'y');
    } catch (x) { throw reError(String(x.message).replace(/^Invalid regular expression: (\/.*\/\w*: )?/s, ''), pat); }
    p = nativeObj(PatternCls, { t, g, y, full, src: pat, bytes: typeof pat !== 'string' });
    if (RE_CACHE.size > 200) RE_CACHE.clear();
    RE_CACHE.set(key, p);
  }
  return p;
}
const reStr = (p, s) => {
  if (typeof s !== 'string' && !(s instanceof PyBytes)) throw err('TypeError', `expected string or bytes-like object, got '${typeName(s)}'`);
  if (p.bytes) { if (typeof s === 'string') throw err('TypeError', 'cannot use a bytes pattern on a string-like object'); return latin1(s.a); }
  if (typeof s !== 'string') throw err('TypeError', 'cannot use a string pattern on a bytes-like object');
  return s;
};
// Python positions are code points; RegExp positions are UTF-16 units.
const cpToJs = (s, i) => (cpArr(s) ? toJs(s, i) : i);
const jsToCp = (s, i) => (cpArr(s) ? toCp(s, i) : i);
function reRange(s, pos, endpos) {
  const len = strLen(s);
  let p = pos === undefined || pos === null ? 0 : idxArg(pos), e = endpos === undefined || endpos === null ? len : idxArg(endpos);
  if (p < 0) p = 0; if (p > len) p = len;
  if (e < 0) e = 0; if (e > len) e = len;
  return [p, e];
}
function newMatch(p, s, m, pos, endpos) {
  return nativeObj(MatchCls, { p, s, m, pos, endpos });
}
function reExec(p, kind, s0, pos, endpos) {
  const s = reStr(p, s0), [ps, pe] = reRange(s, pos, endpos);
  const str = pe < strLen(s) ? s.slice(0, cpToJs(s, pe)) : s;
  const re = kind === 'match' ? p.y : kind === 'full' ? p.full : p.g;
  re.lastIndex = cpToJs(s, ps);
  if (ps > pe) return null;
  const m = re.exec(str);
  return m ? newMatch(p, s0, m, ps, pe) : null;
}
// All matches, the way Python steps over empty ones.
function reAll(p, s0, pos, endpos, limit, cb) {
  const s = reStr(p, s0), [ps, pe] = reRange(s, pos, endpos);
  const str = pe < strLen(s) ? s.slice(0, cpToJs(s, pe)) : s;
  const re = p.g;
  re.lastIndex = cpToJs(s, ps);
  let count = 0;
  while (re.lastIndex <= str.length && (limit <= 0 || count < limit)) {
    tick();
    const m = re.exec(str);
    if (!m) break;
    count++;
    cb(m, s, ps, pe);
    if (m[0] === '') {
      if (m.index >= str.length) break;
      re.lastIndex = m.index + (str.codePointAt(m.index) > 0xffff ? 2 : 1);
    }
  }
}
const mGroup = (M, g) => { const v = M.m[g]; return v === undefined ? null : M.p.bytes ? fromLatin(v, false) : v; };
function mIndex(M, g) {
  if (typeof g === 'string') { const k = M.p.t.names.get(g); if (k === undefined) throw err('IndexError', 'no such group'); return k; }
  const b = toIndex(g);
  if (b === null || b < 0n || b > BigInt(M.p.t.groups)) throw err('IndexError', 'no such group');
  return Number(b);
}
function mSpan(M, g) {
  const ix = M.m.indices[g];
  if (!ix) return [-1, -1];
  const s = M.p.bytes ? latin1(M.s.a) : M.s;
  return [jsToCp(s, ix[0]), jsToCp(s, ix[1])];
}
// The replacement text for one match: \1, \g<name>, \g<1>, \n and friends.
function expandTemplate(M, tmpl) {
  let out = '';
  for (let i = 0; i < tmpl.length; i++) {
    const c = tmpl[i];
    if (c !== '\\') { out += c; continue; }
    const d = tmpl[++i];
    if (d === undefined) throw reError('bad escape (end of pattern)', tmpl, i - 1);
    if (d === 'g') {
      const m = /^<([^>]*)>/.exec(tmpl.slice(i + 1));
      if (!m) throw reError('missing <', tmpl, i + 1);
      const name = m[1];
      let g;
      if (/^\d+$/.test(name)) { g = Number(name); if (g > M.p.t.groups) throw reError(`invalid group reference ${name}`, tmpl, i + 2); }
      else { g = M.p.t.names.get(name); if (g === undefined) throw err('IndexError', `unknown group name '${name}'`); }
      out += M.m[g] === undefined ? '' : M.m[g];
      i += m[0].length;
      continue;
    }
    if (/[0-9]/.test(d)) {
      let num = d;
      if (/[0-9]/.test(tmpl[i + 1] || '')) num += tmpl[++i];
      if (d === '0' || (num.length === 2 && /[0-7]/.test(tmpl[i + 1] || '') && /^[0-7]+$/.test(num))) {
        let o = num;
        while (o.length < 3 && /[0-7]/.test(tmpl[i + 1] || '')) o += tmpl[++i];
        out += String.fromCharCode(parseInt(o, 8) & 255);
        continue;
      }
      const g = Number(num);
      if (g > M.p.t.groups) throw reError(`invalid group reference ${g}`, tmpl, i - num.length + 1);
      out += M.m[g] === undefined ? '' : M.m[g];
      continue;
    }
    const simple = { n: '\n', t: '\t', r: '\r', f: '\f', v: '\v', a: '\x07', b: '\b', '\\': '\\' }[d];
    if (simple !== undefined) { out += simple; continue; }
    if (/[A-Za-z]/.test(d)) throw reError(`bad escape \\${d}`, tmpl, i - 1);
    out += '\\' + d;
  }
  return out;
}
function reSub(p, repl, s0, count, subn) {
  repl = plain(repl); s0 = plain(s0);
  const s = reStr(p, s0);
  let out = '', last = 0, n = 0;
  const call = !(typeof repl === 'string' || repl instanceof PyBytes);
  const tmpl = call ? null : reStr(p, repl);
  const literal = !call && !tmpl.includes('\\');
  reAll(p, s0, undefined, undefined, count, (m, str) => {
    out += str.slice(last, m.index);
    if (call) {
      const r = callValue(repl, [newMatch(p, s0, m, 0, strLen(s))], null);
      out += reStr(p, r);
    } else out += literal ? tmpl : expandTemplate({ p, m, s: s0 }, tmpl);
    last = m.index + m[0].length;
    n++;
  });
  out += s.slice(last);
  const r = p.bytes ? fromLatin(out, false) : out;
  return subn ? new PyTuple([r, BigInt(n)]) : r;
}
function reSplit(p, s0, maxsplit) {
  const s = reStr(p, s0), out = [];
  let last = 0;
  const wrap = v => (v === undefined ? null : p.bytes ? fromLatin(v, false) : v);
  reAll(p, s0, undefined, undefined, maxsplit, m => {
    out.push(wrap(s.slice(last, m.index)));
    for (let g = 1; g <= p.t.groups; g++) out.push(wrap(m[g]));
    last = m.index + m[0].length;
  });
  out.push(wrap(s.slice(last)));
  return out;
}
function reFindall(p, s0, pos, endpos) {
  const out = [], wrap = v => (v === undefined ? (p.bytes ? new PyBytes([], false) : '') : p.bytes ? fromLatin(v, false) : v);
  reAll(p, s0, pos, endpos, 0, m => {
    const G = p.t.groups;
    if (G === 0) out.push(wrap(m[0]));
    else if (G === 1) out.push(wrap(m[1]));
    else { const t = []; for (let g = 1; g <= G; g++) t.push(wrap(m[g])); out.push(new PyTuple(t)); }
  });
  return out;
}
function reFinditer(p, s0, pos, endpos) {
  const ms = [];
  reAll(p, s0, pos, endpos, 0, m => ms.push(m));
  const s = reStr(p, s0), [ps, pe] = reRange(s, pos, endpos);
  let i = 0;
  return new PyIter(() => (i < ms.length ? newMatch(p, s0, ms[i++], ps, pe) : DONE), 'callable_iterator');
}
const flagNames = f => {
  const parts = [];
  for (const [v, nm] of [[RE_I, 'IGNORECASE'], [RE_L, 'LOCALE'], [RE_M, 'MULTILINE'], [RE_S, 'DOTALL'], [RE_U, 'UNICODE'], [RE_X, 'VERBOSE'], [RE_A, 'ASCII']]) if (f & v) parts.push('re.' + nm);
  return parts.join('|');
};
const notMade = name => new PyStaticMethod(SB('__new__', () => { throw err('TypeError', `cannot create '${name}' instances`); }));
PatternCls = nativeClass('Pattern', 're', {
  __new__: notMade('re.Pattern'),
  match: (a, kw) => { const [s, p0, e0] = getArgs('match', a.slice(1), kw || EMPTY_KW, ['string', 'pos', 'endpos'], 1); return reExec(a[0], 'match', s, p0, e0); },
  fullmatch: (a, kw) => { const [s, p0, e0] = getArgs('fullmatch', a.slice(1), kw || EMPTY_KW, ['string', 'pos', 'endpos'], 1); return reExec(a[0], 'full', s, p0, e0); },
  search: (a, kw) => { const [s, p0, e0] = getArgs('search', a.slice(1), kw || EMPTY_KW, ['string', 'pos', 'endpos'], 1); return reExec(a[0], 'search', s, p0, e0); },
  findall: (a, kw) => { const [s, p0, e0] = getArgs('findall', a.slice(1), kw || EMPTY_KW, ['string', 'pos', 'endpos'], 1); return reFindall(a[0], s, p0, e0); },
  finditer: (a, kw) => { const [s, p0, e0] = getArgs('finditer', a.slice(1), kw || EMPTY_KW, ['string', 'pos', 'endpos'], 1); return reFinditer(a[0], s, p0, e0); },
  sub: (a, kw) => { const [r, s, c] = getArgs('sub', a.slice(1), kw || EMPTY_KW, ['repl', 'string', 'count'], 2); return reSub(a[0], r, s, c === undefined ? 0 : idxArg(c), false); },
  subn: (a, kw) => { const [r, s, c] = getArgs('subn', a.slice(1), kw || EMPTY_KW, ['repl', 'string', 'count'], 2); return reSub(a[0], r, s, c === undefined ? 0 : idxArg(c), true); },
  split: (a, kw) => { const [s, m] = getArgs('split', a.slice(1), kw || EMPTY_KW, ['string', 'maxsplit'], 1); return reSplit(a[0], s, m === undefined ? 0 : idxArg(m)); },
  pattern: prop('pattern', o => o.src),
  flags: prop('flags', o => BigInt(o.t.flags)),
  groups: prop('groups', o => BigInt(o.t.groups)),
  groupindex: prop('groupindex', o => newDict([...o.t.names].map(([k, v]) => [k, BigInt(v)]))),
  __repr__: a => { const f = a[0].t.flags & ~RE_U; return `re.compile(${pyRepr(a[0].src)}${f ? ', ' + flagNames(f) : ''})`; },
  __eq__: a => (a[1] instanceof PyInstance && a[1].cls === PatternCls ? pyEq(a[0].src, a[1].src) && a[0].t.flags === a[1].t.flags : NOTIMPL),
  __hash__: a => pyHash(new PyTuple([a[0].src, BigInt(a[0].t.flags)])),
});
MatchCls = nativeClass('Match', 're', {
  __new__: notMade('re.Match'),
  group: a => {
    const M = a[0];
    if (a.length <= 1) return mGroup(M, 0);
    if (a.length === 2) return mGroup(M, mIndex(M, a[1]));
    return new PyTuple(a.slice(1).map(g => mGroup(M, mIndex(M, g))));
  },
  __getitem__: a => mGroup(a[0], mIndex(a[0], a[1])),
  groups: (a, kw) => { const [d] = getArgs('groups', a.slice(1), kw || EMPTY_KW, ['default']); const out = []; for (let g = 1; g <= a[0].p.t.groups; g++) { const v = mGroup(a[0], g); out.push(v === null && d !== undefined ? d : v); } return new PyTuple(out); },
  groupdict: (a, kw) => { const [d] = getArgs('groupdict', a.slice(1), kw || EMPTY_KW, ['default']); return newDict([...a[0].p.t.names].map(([k, g]) => { const v = mGroup(a[0], g); return [k, v === null && d !== undefined ? d : v]; })); },
  start: a => BigInt(mSpan(a[0], a.length > 1 ? mIndex(a[0], a[1]) : 0)[0]),
  end: a => BigInt(mSpan(a[0], a.length > 1 ? mIndex(a[0], a[1]) : 0)[1]),
  span: a => new PyTuple(mSpan(a[0], a.length > 1 ? mIndex(a[0], a[1]) : 0).map(BigInt)),
  expand: (a, kw) => { const [t] = getArgs('expand', a.slice(1), kw || EMPTY_KW, ['template'], 1), r = expandTemplate(a[0], reStr(a[0].p, t)); return a[0].p.bytes ? fromLatin(r, false) : r; },
  string: prop('string', o => o.s),
  re: prop('re', o => o.p),
  pos: prop('pos', o => BigInt(o.pos)),
  endpos: prop('endpos', o => BigInt(o.endpos)),
  lastindex: prop('lastindex', o => {
    let best = -1, bestEnd = -1;
    for (let g = 1; g <= o.p.t.groups; g++) { const ix = o.m.indices[g]; if (ix && ix[1] > bestEnd) { best = g; bestEnd = ix[1]; } }
    return best < 0 ? null : BigInt(best);
  }),
  lastgroup: prop('lastgroup', o => {
    const li = getAttr(o, 'lastindex');
    if (li === null) return null;
    for (const [k, g] of o.p.t.names) if (BigInt(g) === li) return k;
    return null;
  }),
  __repr__: a => { const [s, e] = mSpan(a[0], 0); return `<re.Match object; span=(${s}, ${e}), match=${pyRepr(mGroup(a[0], 0))}>`; },
  __bool__: () => true,
}, null, '0-1 start end span');
nativeModule('re', ns => {
  Object.assign(ns, { I: BigInt(RE_I), IGNORECASE: BigInt(RE_I), M: BigInt(RE_M), MULTILINE: BigInt(RE_M), S: BigInt(RE_S), DOTALL: BigInt(RE_S),
    X: BigInt(RE_X), VERBOSE: BigInt(RE_X), A: BigInt(RE_A), ASCII: BigInt(RE_A), U: BigInt(RE_U), UNICODE: BigInt(RE_U), L: BigInt(RE_L), LOCALE: BigInt(RE_L), NOFLAG: 0n, DEBUG: 128n });
  reError('');
  ns.error = RE_ERR; ns.PatternError = RE_ERR;
  ns.Pattern = PatternCls; ns.Match = MatchCls;
  const fl = v => (v === undefined || v === null ? 0 : Number(toBig(v)));
  defn(ns, 'compile', named('compile(pattern, flags=)', ([p, f]) => reCompile(p, fl(f))));
  for (const [name, kind] of [['match', 'match'], ['fullmatch', 'full'], ['search', 'search']]) {
    defn(ns, name, named(name + '(pattern, string, flags=)', ([p, s, f]) => reExec(reCompile(p, fl(f)), kind, s)));
  }
  defn(ns, 'findall', named('findall(pattern, string, flags=)', ([p, s, f]) => reFindall(reCompile(p, fl(f)), s)));
  defn(ns, 'finditer', named('finditer(pattern, string, flags=)', ([p, s, f]) => reFinditer(reCompile(p, fl(f)), s)));
  for (const [name, many] of [['sub', false], ['subn', true]]) defn(ns, name, named(name + '(pattern, repl, string, count=, flags=)', ([p, r, s, c, f]) => reSub(reCompile(p, fl(f)), r, s, c === undefined ? 0 : idxArg(c), many)));
  defn(ns, 'split', named('split(pattern, string, maxsplit=, flags=)', ([p, s, m, f]) => reSplit(reCompile(p, fl(f)), s, m === undefined ? 0 : idxArg(m))));
  defn(ns, 'escape', named('escape(pattern)', a => {
    const e = s => s.replace(/[()[\]{}?*+\-|^$\\.&~# \t\n\r\v\f]/g, ch => '\\' + ch);
    return a[0] instanceof PyBytes ? fromLatin(e(latin1(a[0].a)), false) : e(reqStr(a[0], 'pattern'));
  }));
  defn(ns, 'purge', a => { if (a.length) throw err('TypeError', `purge() takes 0 positional arguments but ${a.length} ${a.length > 1 ? 'were' : 'was'} given`); RE_CACHE.clear(); return null; });
});

// ----- json -----
let JSON_ERR = null;
function jsonError(msg, doc, pos) {
  if (!JSON_ERR) { JSON_ERR = new PyClass('JSONDecodeError', [T.ValueError]); JSON_ERR.mro = c3(JSON_ERR); JSON_ERR.layout = 'exc'; JSON_ERR.module = 'json.decoder'; JSON_ERR.user = true; }
  const before = doc.slice(0, pos), lineno = (before.match(/\n/g) || []).length + 1, colno = pos - before.lastIndexOf('\n');
  const full = `${msg}: line ${lineno} column ${colno} (char ${pos})`;
  const pe = new PyError('JSONDecodeError', full);
  pe.exc = newExc(JSON_ERR, [full]);
  Object.assign(pe.exc.d, { msg, doc, pos: BigInt(pos), lineno: BigInt(lineno), colno: BigInt(colno) });
  return pe;
}
function jsonParse(doc, opts, from) { // from: read one value from there on, and say where it ends
  const s = doc, n = s.length;
  let i = from || 0;
  const ws = () => { while (i < n && (s[i] === ' ' || s[i] === '\t' || s[i] === '\n' || s[i] === '\r')) i++; };
  const str = () => { // s[i] is the opening quote
    const start = i++;
    let out = '';
    for (;;) {
      const j = i;
      while (i < n && s[i] !== '"' && s[i] !== '\\' && s.charCodeAt(i) >= 0x20) i++;
      out += s.slice(j, i);
      if (i >= n) throw jsonError('Unterminated string starting at', s, start);
      const c = s[i];
      if (c === '"') { i++; return out; }
      if (c !== '\\') throw jsonError('Invalid control character at', s, i);
      const e = s[i + 1];
      if (e === undefined) throw jsonError('Unterminated string starting at', s, start);
      const simple = { '"': '"', '\\': '\\', '/': '/', b: '\b', f: '\f', n: '\n', r: '\r', t: '\t' }[e];
      if (simple !== undefined) { out += simple; i += 2; continue; }
      if (e !== 'u') throw jsonError('Invalid \\escape', s, i);
      const hex = s.slice(i + 2, i + 6);
      if (!/^[0-9a-fA-F]{4}$/.test(hex)) throw jsonError('Invalid \\uXXXX escape', s, i + 1);
      out += String.fromCharCode(parseInt(hex, 16));
      i += 6;
    }
  };
  const value = depth => {
    if (depth > 900) throw err('RecursionError', 'maximum recursion depth exceeded while decoding a JSON document');
    const c = s[i];
    if (c === '"') return str();
    if (c === '{') {
      i++; ws();
      const pairs = [];
      if (s[i] === '}') { i++; return finishObj(pairs); }
      for (;;) {
        if (s[i] !== '"') throw jsonError(pairs.length ? 'Illegal trailing comma before end of object' : 'Expecting property name enclosed in double quotes', s, i);
        const k = str();
        ws();
        if (s[i] !== ':') throw jsonError("Expecting ':' delimiter", s, i);
        i++; ws();
        if (i >= n) throw jsonError('Expecting value', s, i);
        pairs.push([k, value(depth + 1)]);
        ws();
        if (s[i] === '}') { i++; return finishObj(pairs); }
        if (s[i] !== ',') throw jsonError("Expecting ',' delimiter", s, i);
        i++; ws();
        if (s[i] !== '"') throw jsonError(s[i] === '}' ? 'Illegal trailing comma before end of object' : 'Expecting property name enclosed in double quotes', s, s[i] === '}' ? i - 1 - (s.slice(0, i).length - s.slice(0, i).trimEnd().length) : i);
      }
    }
    if (c === '[') {
      i++; ws();
      const arr = [];
      if (s[i] === ']') { i++; return arr; }
      for (;;) {
        if (i >= n) throw jsonError('Expecting value', s, i);
        arr.push(value(depth + 1));
        ws();
        if (s[i] === ']') { i++; return arr; }
        if (s[i] !== ',') throw jsonError("Expecting ',' delimiter", s, i);
        const comma = i;
        i++; ws();
        if (s[i] === ']') throw jsonError('Illegal trailing comma before end of array', s, comma);
      }
    }
    const m = /^-?(?:0|[1-9]\d*)(\.\d+)?([eE][-+]?\d+)?/.exec(s.slice(i, i + 400));
    if (m && (m[0] !== '-' )) {
      i += m[0].length;
      if (m[1] || m[2]) return opts.parseFloat ? callValue(opts.parseFloat, [m[0]], null) : parseFloat(m[0]);
      return opts.parseInt ? callValue(opts.parseInt, [m[0]], null) : parseIntStr(m[0], 10);
    }
    for (const [w, v] of [['null', null], ['true', true], ['false', false]]) if (s.startsWith(w, i)) { i += w.length; return v; }
    for (const [w, v] of [['NaN', NaN], ['Infinity', Infinity], ['-Infinity', -Infinity]]) if (s.startsWith(w, i)) { i += w.length; return opts.parseConstant ? callValue(opts.parseConstant, [w], null) : v; }
    throw jsonError('Expecting value', s, i);
  };
  const finishObj = pairs => {
    if (opts.pairsHook) return callValue(opts.pairsHook, [pairs.map(p => new PyTuple(p))], null);
    const d = new PyDict();
    for (const [k, v] of pairs) dictSet(d, k, v);
    return opts.hook ? callValue(opts.hook, [d], null) : d;
  };
  if (from === undefined) ws();
  if (i >= n) throw jsonError('Expecting value', s, i);
  const v = value(0);
  if (from !== undefined) return [v, BigInt(i)];
  ws();
  if (i < n) throw jsonError('Extra data', s, i);
  return v;
}
function jsonQuote(s, ascii) {
  let out = '"';
  for (const ch of s) {
    const c = ch.codePointAt(0);
    if (ch === '"') out += '\\"';
    else if (ch === '\\') out += '\\\\';
    else if (c < 0x20) out += { 8: '\\b', 9: '\\t', 10: '\\n', 12: '\\f', 13: '\\r' }[c] || '\\u' + c.toString(16).padStart(4, '0');
    else if (ascii && c > 0x7e) {
      if (c > 0xffff) { const v = c - 0x10000; out += '\\u' + (0xd800 + (v >> 10)).toString(16) + '\\u' + (0xdc00 + (v & 0x3ff)).toString(16); }
      else out += '\\u' + c.toString(16).padStart(4, '0');
    } else out += ch;
  }
  return out + '"';
}
function jsonDump(obj, o) {
  const active = new Set();
  const floatStr = x => {
    if (Number.isFinite(x)) return floatRepr(x);
    if (!o.allowNan) throw err('ValueError', `Out of range float values are not JSON compliant: ${floatRepr(x)}`);
    return Number.isNaN(x) ? 'NaN' : x > 0 ? 'Infinity' : '-Infinity';
  };
  const enc = (v, level) => {
    tick();
    v = plain(v);
    if (v === null || v === undefined) return 'null';
    if (v === true) return 'true';
    if (v === false) return 'false';
    if (typeof v === 'string') return jsonQuote(v, o.ascii);
    if (typeof v === 'bigint') return intStr(v);
    if (typeof v === 'number') return floatStr(v);
    if (Array.isArray(v) || v instanceof PyTuple) {
      const items = Array.isArray(v) ? v : v.items;
      if (!items.length) return '[]';
      if (active.has(v)) throw err('ValueError', 'Circular reference detected');
      active.add(v);
      const parts = items.map(x => enc(x, level + 1));
      active.delete(v);
      if (o.indent === null) return '[' + parts.join(o.itemSep) + ']';
      const pad = '\n' + o.indent.repeat(level + 1);
      return '[' + pad + parts.join(o.itemSep + pad) + '\n' + o.indent.repeat(level) + ']';
    }
    if (v instanceof PyDict) {
      if (!v.m.size) return '{}';
      if (active.has(v)) throw err('ValueError', 'Circular reference detected');
      active.add(v);
      let entries = [...v.m.values()];
      if (o.sortKeys) { const ks = entries.map(e => e[0]); sortList(ks, null, false); entries = ks.map(k => [k, dictGet(v, k)]); }
      const parts = [];
      for (const [key, x] of entries) {
        const k = plain(key);
        let ks;
        if (typeof k === 'string') ks = k;
        else if (k === true) ks = 'true'; else if (k === false) ks = 'false'; else if (k === null) ks = 'null';
        else if (typeof k === 'bigint') ks = intStr(k);
        else if (typeof k === 'number') ks = floatStr(k);
        else if (o.skipKeys) continue;
        else throw err('TypeError', `keys must be str, int, float, bool or None, not ${typeName(k)}`);
        parts.push(jsonQuote(ks, o.ascii) + o.keySep + enc(x, level + 1));
      }
      active.delete(v);
      if (o.indent === null) return '{' + parts.join(o.itemSep) + '}';
      const pad = '\n' + o.indent.repeat(level + 1);
      return '{' + pad + parts.join(o.itemSep + pad) + '\n' + o.indent.repeat(level) + '}';
    }
    if (o.dflt !== null) {
      if (active.has(v)) throw err('ValueError', 'Circular reference detected');
      active.add(v);
      const r = enc(callValue(o.dflt, [v], null), level);
      active.delete(v);
      return r;
    }
    throw noJson(v);
  };
  return enc(obj, 0);
}
const noJson = v => err('TypeError', `Object of type ${typeOf(v).name} is not JSON serializable`);
function jsonOpts(kw) {
  const o = kwOnly('JSONEncoder.__init__', kw, ['skipkeys', 'ensure_ascii', 'check_circular', 'allow_nan', 'indent', 'separators', 'default', 'sort_keys']);
  let indent = o.indent === undefined || o.indent === null ? null : typeof o.indent === 'string' ? o.indent : ' '.repeat(Math.max(0, idxArg(o.indent)));
  let itemSep = indent === null ? ', ' : ',', keySep = ': ';
  if (o.separators !== undefined && o.separators !== null) { const sp = toArray(o.separators); itemSep = reqStr(sp[0], 'separator'); keySep = reqStr(sp[1], 'separator'); }
  return {
    indent, itemSep, keySep, skipKeys: o.skipkeys !== undefined && truthy(o.skipkeys), ascii: o.ensure_ascii === undefined || truthy(o.ensure_ascii),
    allowNan: o.allow_nan === undefined || truthy(o.allow_nan), dflt: o.default === undefined ? null : o.default, sortKeys: o.sort_keys !== undefined && truthy(o.sort_keys),
  };
}
function jsonLoadOpts(kw) {
  const o = kwOnly('JSONDecoder.__init__', kw, ['object_hook', 'parse_float', 'parse_int', 'parse_constant', 'object_pairs_hook', 'strict']);
  const g = k => (o[k] === undefined ? null : o[k]);
  return { hook: g('object_hook'), parseFloat: g('parse_float'), parseInt: g('parse_int'), parseConstant: g('parse_constant'), pairsHook: g('object_pairs_hook') };
}
nativeModule('json', ns => {
  jsonError('', '', 0);
  ns.JSONDecodeError = JSON_ERR;
  ns.JSONEncoder = nativeClass('JSONEncoder', 'json.encoder', {
    __init__: (a, kw) => { onlySelf('JSONEncoder', a); a[0].opts = jsonOpts(kw); return null; },
    default: named('JSONEncoder.default(self, o)', a => { throw noJson(a[1]); }),
    encode: named('JSONEncoder.encode(self, o)', a => jsonDump(a[1], { ...a[0].opts, dflt: a[0].opts.dflt || getAttr(a[0], 'default') })),
    iterencode: named('JSONEncoder.iterencode(self, o)', a => iterOf([callMethod(a[0], 'encode', [a[1]], null)])),
  });
  ns.JSONDecoder = nativeClass('JSONDecoder', 'json.decoder', {
    __init__: (a, kw) => { onlySelf('JSONDecoder', a); a[0].opts = jsonLoadOpts(kw); return null; },
    decode: named('JSONDecoder.decode(self, s)', a => jsonParse(docOf(a[1]), a[0].opts)),
    raw_decode: named('JSONDecoder.raw_decode(self, s, idx=)', a => new PyTuple(jsonParse(docOf(a[1]), a[0].opts, a[2] === undefined ? 0 : idxArg(a[2])))),
  });
  const onlySelf = (name, a) => { if (a.length > 1) throw err('TypeError', `${name}.__init__() takes 1 positional argument but ${a.length} were given`); };
  // json.dumps(obj, *, ...): the options go to an encoder, or to the class given as cls.
  const split = (sig, kw) => { const f = named(sig, a => a), own = {}, rest = {}; for (const k in kw || {}) (new RegExp(`\\b${k}\\b`).test(sig) ? own : rest)[k] = kw[k]; return [a => f(a, own), rest]; };
  const withClass = (rest, method, arg, usual) => {
    const cls = rest.cls;
    delete rest.cls;
    return cls === undefined || cls === null ? usual(rest) : callMethod(callValue(cls, [], rest), method, [arg], null);
  };
  const text = (obj, rest) => withClass(rest, 'encode', obj, r => jsonDump(obj, jsonOpts(r))), value = (s, rest) => { s = docOf(s); return withClass(rest, 'decode', s, r => jsonParse(s, jsonLoadOpts(r))); };
  defn(ns, 'dumps', (a, kw) => { const [f, rest] = split('dumps(obj)', kw); return text(f(a)[0], rest); });
  defn(ns, 'dump', (a, kw) => { const [f, rest] = split('dump(obj, fp)', kw), [obj, fp] = f(a); callMethod(fp, 'write', [text(obj, rest)], null); return null; });
  const docOf = v => (typeof v === 'string' ? v : v instanceof PyBytes ? decodeBytes(v.a, 'utf-8') : (() => { throw err('TypeError', `the JSON object must be str, bytes or bytearray, not ${typeName(v)}`); })());
  defn(ns, 'loads', (a, kw) => { const [f, rest] = split('loads(s)', kw); return value(f(a)[0], rest); });
  defn(ns, 'load', (a, kw) => { const [f, rest] = split('load(fp)', kw); return value(callMethod(f(a)[0], 'read', [], null), rest); });
});

// ----- copy -----
function shallowCopy(x) {
  if (x === null || typeof x !== 'object' || x instanceof PyClass || x instanceof PyFunc || x instanceof PyBuiltin || x instanceof PyModule) return x;
  if (x.cls) {
    const f = userLookup(x.cls, '__copy__');
    if (f !== undefined) return callDunder(f, x, []);
  }
  if (x instanceof PyTuple && !x.cls) return x;
  if (x instanceof PySet && x.frozen && !x.cls) return x;
  if (x instanceof PyBytes && !x.mut) return x;
  if (x instanceof PyRange || x instanceof PyComplex || x instanceof PySingleton || x instanceof PySlice) return x;
  let r;
  if (Array.isArray(x)) { r = x.slice(); if (x.cls) r.cls = x.cls; }
  else if (x instanceof PyDict) { r = dictCopy(x); if (x.cls) { r.cls = x.cls; if (x.factory !== undefined) r.factory = x.factory; } }
  else if (x instanceof PySet) { r = setCopy(x, x.frozen); if (x.cls) r.cls = x.cls; }
  else if (x instanceof PyBytes) r = new PyBytes(x.a.slice(), true);
  else if (x instanceof PyTuple) { r = new PyTuple(x.items.slice()); r.cls = x.cls; }
  else if (x instanceof PyInstance) {
    if (x.q) { r = callMethod(x, 'copy', [], null); return r; }
    r = x instanceof PyBoxed ? copyBoxed(x) : new PyInstance(x.cls);
    for (const k of Object.keys(x)) if (k !== 'cls' && k !== 'd') r[k] = x[k];
    if (x.args) r.args = x.args;
  } else return x;
  if (x.d) { r.d = new NS(); for (const k in x.d) r.d[k] = x.d[k]; }
  return r;
}
// A class made from str, int or float gets its plain value again, as in CPython: cls.__new__(cls, value).
function copyBoxed(x) { const f = userLookup(x.cls, '__new__'); return f === undefined ? new PyBoxed(x.cls, x.v) : callValue(f instanceof PyStaticMethod ? f.f : f, [x.cls, x.v], null); }
function deepCopy(x, memo) {
  if (x === null || typeof x !== 'object' || x instanceof PyClass || x instanceof PyFunc || x instanceof PyBuiltin || x instanceof PyModule ||
      x instanceof PyRange || x instanceof PyComplex || x instanceof PySingleton || (x instanceof PyBytes && !x.mut)) return x;
  const seen = memo.get(x);
  if (seen !== undefined) return seen;
  tick();
  if (x.cls) {
    const f = userLookup(x.cls, '__deepcopy__');
    if (f !== undefined) { const md = new PyDict(); md.memo = memo; const r = callDunder(f, x, [md]); memo.set(x, r); return r; }
  }
  let r;
  if (Array.isArray(x)) { r = []; if (x.cls) r.cls = x.cls; memo.set(x, r); for (const v of x) r.push(deepCopy(v, memo)); }
  else if (x instanceof PyTuple) {
    const items = x.items.map(v => deepCopy(v, memo));
    if (!x.cls && items.every((v, i) => v === x.items[i])) { memo.set(x, x); return x; }
    r = new PyTuple(items); r.cls = x.cls;
  } else if (x instanceof PyDict) {
    r = new PyDict(); if (x.cls) { r.cls = x.cls; if (x.factory !== undefined) r.factory = x.factory; }
    memo.set(x, r);
    for (const e of x.m.values()) dictSet(r, deepCopy(e[0], memo), deepCopy(e[1], memo));
  } else if (x instanceof PySet) { r = new PySet(x.frozen); if (x.cls) r.cls = x.cls; memo.set(x, r); for (const v of setItems(x)) setAdd(r, deepCopy(v, memo)); }
  else if (x instanceof PyBytes) r = new PyBytes(x.a.slice(), true);
  else if (x instanceof PyInstance) {
    if (x.q) { r = callValue(x.cls, [[], x.q.maxlen === null ? null : BigInt(x.q.maxlen)], null); memo.set(x, r); for (const v of dqItems(x.q)) dqPush(r.q, deepCopy(v, memo)); return r; }
    r = x instanceof PyBoxed ? copyBoxed(x) : new PyInstance(x.cls);
    memo.set(x, r);
    for (const k of Object.keys(x)) if (k !== 'cls' && k !== 'd') r[k] = x[k];
    if (x.args) r.args = deepCopy(x.args, memo);
  } else return x;
  memo.set(x, r);
  if (x.d) { r.d = new NS(); for (const k in x.d) r.d[k] = deepCopy(x.d[k], memo); }
  return r;
}
nativeModule('copy', ns => {
  defn(ns, 'copy', named('copy(x)', a => shallowCopy(a[0])));
  defn(ns, 'deepcopy', named('deepcopy(x, memo=, _nil=)', a => deepCopy(a[0], a[1] instanceof PyDict && a[1].memo ? a[1].memo : new Map())));
  defn(ns, 'replace', (a, kw) => callMethod(a[0], '__replace__', a.slice(1), kw));
  ns.Error = T.Exception;
});

// ----- small modules: keyword, string constants, os, io, types, typing -----
nativeModule('keyword', ns => {
  ns.kwlist = PY_KWLIST.slice(); ns.softkwlist = PY_SOFTKW.slice();
  defn(ns, 'iskeyword', a => PY_KWLIST.includes(a[0]));
  defn(ns, 'issoftkeyword', a => PY_SOFTKW.includes(a[0]));
});
nativeModule('io', ns => {
  ns.StringIO = strIOClass('StringIO', '_io', false);
  ns.BytesIO = strIOClass('BytesIO', '_io', true);
  ns.TextIOWrapper = TextIO;
  ns.UnsupportedOperation = T.UnsupportedOperation;
  ns.SEEK_SET = 0n; ns.SEEK_CUR = 1n; ns.SEEK_END = 2n;
  defn(ns, 'open', (a, kw) => callValue(BUILTINS.open, a, kw));
});
nativeModule('os.path', ns => {
  defn(ns, 'join', a => {
    if (!a.length) throw err('TypeError', "join() missing 1 required positional argument: 'path'");
    a.forEach((x, i) => { if (typeof plain(x) !== 'string') throw err('TypeError', i ? `join() argument must be str, bytes, or os.PathLike object, not '${typeName(x)}'` : `expected str, bytes or os.PathLike object, not ${typeName(x)}`); });
    return a.map(x => pyStr(x)).reduce((p, q) => (q.startsWith('/') ? q : p === '' || p.endsWith('/') ? p + q : p + '/' + q));
  });
  defn(ns, 'exists', named('exists(path)', a => CTX.files.has(pyStr(a[0]))));
  defn(ns, 'isfile', named('isfile(path)', a => CTX.files.has(pyStr(a[0]))));
  defn(ns, 'isdir', named('isdir(s)', a => pyStr(a[0]) === '/' || pyStr(a[0]) === '.'));
  defn(ns, 'basename', named('basename(p)', a => pyStr(a[0]).slice(pyStr(a[0]).lastIndexOf('/') + 1)));
  defn(ns, 'dirname', named('dirname(p)', a => { const s = pyStr(a[0]), i = s.lastIndexOf('/'); return i < 0 ? '' : s.slice(0, i) || '/'; }));
  defn(ns, 'split', named('split(p)', a => { const s = pyStr(a[0]), i = s.lastIndexOf('/'); return new PyTuple([i < 0 ? '' : s.slice(0, i) || '/', s.slice(i + 1)]); }));
  defn(ns, 'splitext', named('splitext(p)', a => { const s = pyStr(a[0]), m = /^(.*?)(\.[^./]*)?$/.exec(s); return new PyTuple([m[1] && !m[2] ? s : m[1], m[2] || '']); }));
  defn(ns, 'abspath', named('abspath(path)', a => (pyStr(a[0]).startsWith('/') ? pyStr(a[0]) : '/' + pyStr(a[0]))));
  ns.sep = '/';
});
nativeModule('os', ns => {
  ns.path = CTX.modules['os.path'] || (CTX.modules['os.path'] = new PyModule('os.path', NATIVE['os.path']()));
  ns.environ = new PyDict();
  ns.sep = '/'; ns.linesep = '\n'; ns.name = 'posix'; ns.curdir = '.'; ns.pardir = '..'; ns.devnull = '/dev/null';
  defn(ns, 'getenv', named('getenv(key, default=)', a => (a[1] === undefined ? null : a[1])));
  defn(ns, 'getcwd', () => '/');
  defn(ns, 'listdir', () => [...CTX.files.keys()]);
  defn(ns, 'cpu_count', () => 1n);
  defn(ns, 'getpid', () => 4242n);
  defn(ns, 'urandom', a => new PyBytes(Array.from({ length: idxArg(a[0]) }, () => Math.floor(Math.random() * 256)), false));
  defn(ns, 'remove', a => { if (!CTX.files.delete(pyStr(a[0]))) throw err('FileNotFoundError', `[Errno 2] No such file or directory: ${strRepr(pyStr(a[0]))}`); return null; });
  defn(ns, '_exit', a => sysExit(a));
});
// type Name[T] = value (Python 3.12): the value is worked out when first asked for.
const TypeAliasCls = nativeClass('TypeAliasType', 'typing', {
  __repr__: a => a[0].name,
  __getitem__: a => new PyGenericAlias(a[0], a[1] instanceof PyTuple ? a[1].items : [a[1]]),
  __or__: a => new PyUnion([a[0], a[1]]),
  __ror__: a => new PyUnion([a[1], a[0]]),
  __call__: () => { throw err('TypeError', "'typing.TypeAliasType' object is not callable"); },
  __value__: prop('__value__', o => (o.value === undefined ? (o.value = o.thunk()) : o.value)),
  __type_params__: prop('__type_params__', o => o.tparams),
  __parameters__: prop('__parameters__', o => o.tparams),
});
TypeAliasCls.final = true;
function makeTypeAlias(name, thunk, tparams) {
  const o = nativeObj(TypeAliasCls, { name, thunk, tparams, value: undefined });
  o.d.__name__ = name; o.d.__qualname__ = name; o.d.__module__ = CTX.globals.__name__ !== undefined ? CTX.globals.__name__ : '__main__';
  return o;
}
// The frame that holds the type parameters of def f[T], class C[T] or type A[T], each a TypeVar named after itself.
function typeParamEnv(tps, parent, line) {
  const TV = importModule('typing', line).attrs.TypeVar, env = frame(new NS(), parent, false, null), out = [];
  for (const p of tps) {
    const tv = callValue(TV, [p.name], null);
    tv.d.__infer_variance__ = true;
    env.vars[p.name] = tv;
    out.push(tv);
  }
  for (let i = 0; i < tps.length; i++) { // bounds may name the type parameters themselves
    const p = tps[i], tv = out[i];
    if (p.bound) {
      let b;
      try { b = evalExpr(p.bound, env); } catch (x) { if (!(x instanceof PyError)) throw x; continue; }
      if (b instanceof PyTuple) tv.d.__constraints__ = b; else tv.d.__bound__ = b;
    }
    if (p.dflt) { try { tv.d.__default__ = evalExpr(p.dflt, env); } catch (x) { if (!(x instanceof PyError)) throw x; } }
  }
  env.tparams = new PyTuple(out);
  return env;
}
const SimpleNS = nativeClass('SimpleNamespace', 'types', {
  __init__: (a, kw) => {
    nargs('SimpleNamespace', a, 1, 2);
    if (a.length > 1) { const d = new PyDict(); mergeMapping(d, a[1]); for (const e of d.m.values()) a[0].d[pyStr(e[0])] = e[1]; }
    if (kw) for (const k in kw) a[0].d[k] = kw[k];
    return null;
  },
  __repr__: a => reprNested(a[0], `${a[0].cls === SimpleNS ? 'namespace' : a[0].cls.name}(`, ')', () => Object.keys(a[0].d).map(k => `${k}=${pyRepr(a[0].d[k])}`).join(', ')),
  __eq__: a => (a[1] instanceof PyInstance && isSubclass(a[1].cls, SimpleNS) ? rawEq(nsToDict(a[0].d), nsToDict(a[1].d)) : NOTIMPL),
});
nativeModule('types', ns => {
  Object.assign(ns, {
    SimpleNamespace: SimpleNS, FunctionType: T.function, LambdaType: T.function, BuiltinFunctionType: T.builtin_function_or_method,
    MethodType: T.method, GeneratorType: T.generator, CoroutineType: T.coroutine, ModuleType: T.module, NoneType: T.NoneType,
    GenericAlias: T.GenericAlias, UnionType: T.UnionType, EllipsisType: T.ellipsis, NotImplementedType: T.NotImplementedType,
    MappingProxyType: T.mappingproxy, CodeType: iterType('code'),
  });
});
// typing: the names a program imports for its type hints. They work in hints, isinstance() and subscripts.
function typingSpecial(name, onItem) {
  const b = new PyBuiltin(name, () => { throw err('TypeError', `Cannot instantiate typing.${name}`); });
  b.getitem = onItem || (k => new PyGenericAlias(b, k instanceof PyTuple ? k.items : [k]));
  b.repr = () => 'typing.' + name;
  return b;
}
nativeModule('typing', ns => {
  const alias = { List: T.list, Dict: T.dict, Set: T.set, FrozenSet: T.frozenset, Tuple: T.tuple, Type: T.type, Text: T.str };
  Object.assign(ns, alias);
  const col = importModule('_collections', CTX.line).attrs, abc = abcClasses();
  Object.assign(ns, { Deque: col.deque, DefaultDict: col.defaultdict, OrderedDict: col.OrderedDict, Counter: null, ChainMap: null });
  for (const k of ['Iterable', 'Iterator', 'Generator', 'Sequence', 'MutableSequence', 'Mapping', 'MutableMapping', 'Set', 'MutableSet', 'Callable',
    'Hashable', 'Sized', 'Container', 'Collection', 'Reversible', 'Awaitable', 'Coroutine', 'AsyncIterable', 'AsyncIterator', 'AsyncGenerator',
    'KeysView', 'ItemsView', 'ValuesView', 'MappingView']) ns[k] = abc[k];
  ns.AbstractSet = abc.Set;
  const AnyCls = nativeClass('Any', 'typing', {});
  AnyCls.subhook = () => true;
  ns.Any = AnyCls;
  ns.Optional = typingSpecial('Optional', k => new PyUnion([k, null]));
  ns.Union = typingSpecial('Union', k => new PyUnion(k instanceof PyTuple ? k.items : [k]));
  for (const n of ['Literal', 'Final', 'ClassVar', 'Annotated', 'Concatenate', 'Required', 'NotRequired', 'ReadOnly', 'Unpack', 'TypeGuard', 'TypeIs']) ns[n] = typingSpecial(n);
  for (const n of ['NoReturn', 'Never', 'Self', 'LiteralString', 'TypeAlias']) ns[n] = typingSpecial(n);
  ns.TYPE_CHECKING = false;
  ns.AnyStr = typingSpecial('AnyStr');
  defn(ns, 'cast', named('cast(typ, val)', a => a[1]));
  defn(ns, 'overload', a => a[0]);
  defn(ns, 'final', a => a[0]);
  defn(ns, 'override', a => a[0]);
  defn(ns, 'no_type_check', a => a[0]);
  defn(ns, 'runtime_checkable', a => a[0]);
  defn(ns, 'assert_never', a => { throw err('AssertionError', `Expected code to be unreachable, but got: ${pyRepr(a[0])}`); });
  defn(ns, 'assert_type', a => a[0]);
  defn(ns, 'reveal_type', a => { CTX.errOut.push(`Runtime type is ${strRepr(typeOf(a[0]).name)}\n`); return a[0]; });
  defn(ns, 'get_type_hints', named('get_type_hints(obj, globalns=, localns=, include_extras=)', a => (a[0] instanceof PyClass ? classAnnotations(a[0]) : new PyDict())));
  defn(ns, 'get_origin', a => (a[0] instanceof PyGenericAlias ? a[0].origin : null));
  defn(ns, 'get_args', a => new PyTuple(a[0] instanceof PyGenericAlias ? a[0].args : a[0] instanceof PyUnion ? a[0].args : []));
  const TypeVarCls = nativeClass('TypeVar', 'typing', {
    __init__: (a, kw) => { a[0].d.__name__ = a[1]; a[0].d.__constraints__ = new PyTuple(a.slice(2)); a[0].d.__bound__ = kw && kw.bound !== undefined ? kw.bound : null; return null; },
    __repr__: a => (a[0].d.__infer_variance__ === true ? '' : '~') + pyStr(a[0].d.__name__),
  });
  ns.TypeAliasType = TypeAliasCls;
  ns.TypeVar = TypeVarCls; ns.ParamSpec = TypeVarCls; ns.TypeVarTuple = TypeVarCls;
  defn(ns, 'NewType', named('NewType(name, tp)', a => { const nm = reqStr(a[0], 'name'), tp = a[1]; const f = new PyBuiltin(nm, b => b[0]); f.d = new NS(); f.d.__supertype__ = tp; return f; }));
  const GenericCls = nativeClass('Generic', 'typing', {});
  GenericCls.onSubclass = c => { c.generic = true; };
  GenericCls.d.__class_getitem__ = new PyClassMethod(SB('__class_getitem__', b => { const g = new PyGenericAlias(b[0], b[1] instanceof PyTuple ? b[1].items : [b[1]]); g.mroEntry = b[0]; return g; }));
  ns.Generic = GenericCls;
  const ProtocolCls = nativeClass('Protocol', 'typing', {});
  ProtocolCls.onSubclass = c => { c.generic = true; };
  ProtocolCls.d.__class_getitem__ = GenericCls.d.__class_getitem__;
  ns.Protocol = ProtocolCls;
  // class P(NamedTuple): x: int; y: int = 0
  const NamedTupleB = new PyClass('NamedTuple', [T.tuple]);
  NamedTupleB.mro = c3(NamedTupleB); NamedTupleB.layout = 'tuple'; NamedTupleB.user = true; NamedTupleB.module = 'typing';
  NamedTupleB.onSubclass = c => {
    const ann = c.ann || [], fields = ann.map(x => x.name), defaults = [];
    for (const f of fields) { if (c.d[f] !== undefined && !(c.d[f] instanceof PyProperty)) defaults.push(c.d[f]); else if (defaults.length) throw err('TypeError', `Non-default namedtuple field ${f} cannot follow default field${defaults.length > 1 ? 's' : ''} ${fields.slice(0, fields.indexOf(f)).filter(x => c.d[x] !== undefined).join(', ')}`); }
    const nt = makeNamedTuple(c.name, fields, defaults, c.module, false);
    for (const k in nt.d) if (c.d[k] === undefined || fields.includes(k)) c.d[k] = nt.d[k];
    c.bases = [T.tuple]; c.mro = c3(c); c.slots = new Set();
  };
  ns.NamedTuple = NamedTupleB;
  NamedTupleB.fast = (a, kw) => {
    const name = reqStr(a[0], 'typename'), spec = a.length > 1 ? toArray(a[1]).map(p => pyStr(toArray(p)[0])) : kw ? Object.keys(kw) : [];
    return makeNamedTuple(name, spec, [], CTX.globals.__name__ || '__main__', false);
  };
  const TypedDictB = new PyClass('TypedDict', [T.dict]);
  TypedDictB.mro = c3(TypedDictB); TypedDictB.layout = 'dict'; TypedDictB.user = true; TypedDictB.module = 'typing';
  TypedDictB.onSubclass = c => { c.fast = (a, kw) => { const d = new PyDict(); dictUpdate(d, a, kw || EMPTY_KW, c.name); return d; }; c.bases = [T.dict]; c.mro = c3(c); };
  TypedDictB.fast = (a) => { const c = new PyClass(reqStr(a[0], 'typename'), [T.dict]); c.mro = c3(c); c.layout = 'dict'; c.user = true; TypedDictB.onSubclass(c); return c; };
  ns.TypedDict = TypedDictB;
});
