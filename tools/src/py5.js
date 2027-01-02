
// ===================== Built-in types, exceptions and functions =====================
function bootType(name, bases, layout, fast) {
  const c = new PyClass(name, bases);
  c.mro = bases.length ? c3(c) : [c];
  c.layout = layout || (bases.length ? bases[0].layout : 'object');
  c.fast = fast || null;
  T[name] = c;
  return c;
}
const MB = (name, fn, dflt) => { const b = new PyBuiltin(name, fn, true); if (dflt) b.dflt = true; return b; };
const SB = (name, fn) => new PyBuiltin(name, fn, false);
// A method of a class made in JavaScript gets its object first, so list.__init__(5) and str.__len__() are mistakes of the program.
// GUARDED: the methods that look at it -> the classes whose objects they take (the view of a dict shares some with the dict).
const GUARDED = new Map();
const AS_METHOD = new Set('ceil class_getitem dir floor format getnewargs instancecheck length_hint reduce reduce_ex reversed round sizeof subclasscheck subclasses trunc'.split(' ').map(k => `__${k}__`));
// sizes: how many arguments they take, as in '0 clear copy,1 append,0-1 rotate'.
function callSizes(text) {
  const out = Object.create(null);
  for (const part of text.split(',')) {
    const [size, ...names] = part.split(' '), [lo, hi = lo] = size.split('-').map(Number);
    for (const k of names) out[k] = [lo, hi];
  }
  return out;
}
function guardClass(cls, sizes) {
  for (const k in cls.d) {
    const b = cls.d[k];
    if (!(b instanceof PyBuiltin)) continue;
    const fn = b.fn, types = GUARDED.get(b);
    if (types !== undefined) { if (!types.includes(cls)) types.push(cls); continue; }
    if (!b.meth) {
      if (k !== '__new__') continue;
      GUARDED.set(b, [cls]);
      b.fn = (a, kw) => {
        if (!a.length) throw err('TypeError', `${cls.name}.__new__(): not enough arguments`);
        if (!(a[0] instanceof PyClass)) throw err('TypeError', `${cls.name}.__new__(X): X is not a type object (${typeName(a[0])})`);
        if (!isSubclass(a[0], cls)) throw err('TypeError', `${cls.name}.__new__(${a[0].name}): ${a[0].name} is not a subtype of ${cls.name}`);
        return fn(a, kw);
      };
      continue;
    }
    const mine = [cls], slot = /^__/.test(k) && !AS_METHOD.has(k), size = sizes && sizes[k];
    const check = a => {
      if (!a.length) throw err('TypeError', slot ? `descriptor '${k}' of '${cls.name}' object needs an argument` : `unbound method ${cls.name}.${k}() needs an argument`);
      const t = typeOf(a[0]);
      if (t !== cls && cls !== T.object && !mine.some(c => isSubclass(t, c))) throw err('TypeError', slot ? `descriptor '${k}' requires a '${cls.name}' object but received a '${t.name}'` : `descriptor '${k}' for '${cls.name}' objects doesn't apply to a '${t.name}' object`);
      if (!size) dunderArgs(k, a.length - 1);
      else if (a.length <= size[0] || a.length > size[1] + 1) nargs(`${cls.name}.${k}`, a.slice(1), size[0], size[1]);
    };
    GUARDED.set(b, mine);
    b.fn = fn.length < 2 ? a => { check(a); return fn(a); } : (a, kw) => { check(a); return fn(a, kw); };
  }
}
bootType('object', []);
bootType('type', [T.object]);
// A new object of cls, with the right layout for classes based on list, dict, set, tuple or an exception.
function allocInstance(cls, args) {
  switch (cls.layout) {
    case 'list': { const a = []; if (cls !== T.list) { a.cls = cls; a.d = new NS(); } return a; }
    case 'dict': { const d = new PyDict(); if (cls !== T.dict) { d.cls = cls; d.d = new NS(); } return d; }
    case 'set': case 'frozenset': { const s = new PySet(cls.layout === 'frozenset'); if (cls !== T.set && cls !== T.frozenset) { s.cls = cls; s.d = new NS(); } return s; }
    case 'tuple': { const t = new PyTuple(args && args.length ? toArray(args[0]) : []); if (cls !== T.tuple) { t.cls = cls; t.d = new NS(); } return t; }
    case 'exc': return newExc(cls, args || []);
    case 'int': case 'float': case 'str': case 'complex': case 'bytes': case 'bytearray':
      throw err('TypeError', `object.__new__(${cls.name}) is not safe, use ${cls.mro.find(c => !c.user || !own(c.d, '__new__')).name}.__new__()`);
  }
  if (cls.layout !== 'object') throw err('TypeError', `cannot create '${cls.name}' instances`);
  return new PyInstance(cls);
}
function constructInstance(cls, args, kw) {
  const am = cls.d.__abstractmethods__;
  if (am !== undefined && am !== null && truthy(am)) {
    const ms = toArray(am).map(x => pyStr(x)).sort();
    throw err('TypeError', `Can't instantiate abstract class ${cls.name} without an implementation for abstract method${ms.length > 1 ? 's' : ''} ${ms.map(n => `'${n}'`).join(', ')}`);
  }
  const newF = classLookup(cls, '__new__');
  let obj;
  if (newF === T.object.d.__new__) obj = allocInstance(cls, args);
  else obj = callValue(newF instanceof PyStaticMethod ? newF.f : newF, [cls, ...args], kw);
  const t = typeOf(obj);
  if (!(t instanceof PyClass) || !isSubclass(t, cls)) return obj;
  const init = classLookup(t, '__init__');
  if (init === T.object.d.__init__) {
    if ((args.length || (kw !== null && hasKeys(kw))) && newF === T.object.d.__new__) throw err('TypeError', `${cls.name}() takes no arguments`);
  } else {
    const r = callDunder(init, obj, args, kw);
    if (r !== null) throw err('TypeError', `__init__() should return None, not '${typeName(r)}'`);
  }
  return obj;
}
const OD = T.object.d;
OD.__new__ = SB('__new__', (a, kw) => {
  const cls = a[0];
  if (a.length > 1 || (kw && hasKeys(kw))) {
    if (classLookup(cls, '__new__') !== OD.__new__) throw err('TypeError', 'object.__new__() takes exactly one argument (the type to instantiate)');
    if (classLookup(cls, '__init__') === OD.__init__) throw err('TypeError', `${cls.name}() takes no arguments`);
  }
  return allocInstance(cls, a.slice(1));
});
OD.__init__ = MB('__init__', (a, kw) => {
  if (a.length > 1 || (kw && hasKeys(kw))) {
    const t = typeOf(a[0]);
    if (classLookup(t, '__init__') !== OD.__init__) throw err('TypeError', 'object.__init__() takes exactly one argument (the instance to initialize)');
    if (classLookup(t, '__new__') === OD.__new__) throw err('TypeError', `${t.name}() takes no arguments`);
  }
  return null;
}, true);
OD.__repr__ = MB('__repr__', a => {
  const v = a[0];
  if (v instanceof PyInstance) return `<${v.cls.module === 'builtins' ? '' : v.cls.module + '.'}${v.cls.qualname} object at ${addrOf(v)}>`;
  return pyRepr(v);
}, true);
OD.__str__ = MB('__str__', a => pyRepr(a[0]), true);
OD.__eq__ = MB('__eq__', a => (a[0] === a[1] ? true : NOTIMPL), true);
OD.__ne__ = MB('__ne__', a => { const r = callDunder(classLookup(typeOf(a[0]), '__eq__'), a[0], [a[1]]); return r === NOTIMPL ? NOTIMPL : !truthy(r); }, true);
for (const op of ['__lt__', '__le__', '__gt__', '__ge__']) OD[op] = MB(op, () => NOTIMPL, true);
OD.__hash__ = MB('__hash__', a => BigInt(objId(a[0])) * 1000003n % 2305843009213693951n, true);
// An object of a class of the program, or a class: the rules for these are below; a plain value has its own.
const hasRules = v => userish(v) || v instanceof PyClass;
const attrName = v => { if (typeof plain(v) !== 'string') throw err('TypeError', `attribute name must be string, not '${typeName(v)}'`); return plain(v); };
OD.__getattribute__ = MB('__getattribute__', a => (hasRules(a[0]) ? genericGetAttr : getAttr)(a[0], attrName(a[1])), true);
OD.__setattr__ = MB('__setattr__', a => { (hasRules(a[0]) ? objectSetAttr : setAttr)(a[0], attrName(a[1]), a[2]); return null; }, true);
OD.__delattr__ = MB('__delattr__', a => { (hasRules(a[0]) ? objectDelAttr : delAttr)(a[0], attrName(a[1])); return null; }, true);
OD.__format__ = MB('__format__', a => { if (formatArg(a[1]) !== '') throw err('TypeError', `unsupported format string passed to ${typeName(a[0])}.__format__`); return pyStr(a[0]); }, true);
OD.__init_subclass__ = new PyClassMethod(SB('__init_subclass__', () => null));
OD.__subclasshook__ = new PyClassMethod(SB('__subclasshook__', () => NOTIMPL));
OD.__dir__ = MB('__dir__', a => dirOf(a[0]), true);
OD.__sizeof__ = MB('__sizeof__', () => 32n, true);
OD.__reduce_ex__ = MB('__reduce_ex__', a => new PyTuple([typeOf(a[0]), new PyTuple([])]), true);
const TD = T.type.d;
TD.__call__ = MB('__call__', (a, kw) => constructInstance(a[0], a.slice(1), kw), true);
TD.__new__ = SB('__new__', (a, kw) => typeNew(a, kw));
TD.__init__ = MB('__init__', () => null, true);
TD.__prepare__ = new PyClassMethod(SB('__prepare__', () => new PyDict()));
TD.__instancecheck__ = MB('__instancecheck__', a => isInstance(a[1], a[0]), true);
TD.__subclasscheck__ = MB('__subclasscheck__', a => { if (!(a[1] instanceof PyClass)) throw err('TypeError', 'issubclass() arg 1 must be a class'); return isSubclass(a[1], a[0]); }, true);
TD.mro = MB('mro', a => a[0].mro.slice(), true);
function typeNew(a, kw) {
  const meta = a[0];
  if (a.length === 2) return typeOf(a[1]);
  if (a.length !== 4) throw err('TypeError', 'type() takes 1 or 3 arguments');
  const [, name, bases, dict] = a;
  if (typeof name !== 'string') throw err('TypeError', `type.__new__() argument 1 must be str, not ${argName(name)}`);
  if (!(bases instanceof PyTuple)) throw err('TypeError', `type.__new__() argument 2 must be tuple, not ${typeName(bases)}`);
  if (!(dict instanceof PyDict)) throw err('TypeError', `type.__new__() argument 3 must be dict, not ${typeName(dict)}`);
  const ns = new NS();
  for (const [k, v] of dict.m.values()) ns[pyStr(k)] = v;
  if (ns.__module__ === undefined) ns.__module__ = CTX && CTX.globals.__name__ !== undefined ? CTX.globals.__name__ : '__main__';
  const cenv = CTX && CTX.body && CTX.body.qual === ns.__qualname__ ? CTX.body : null;
  if (cenv) cenv.vars = ns;
  return makeClass(name, resolveBases(bases.items), ns, meta === T.type ? null : meta, kw || new NS(), cenv);
}
T.type.fast = (a, kw) => {
  if (a.length === 1 && !kw) return typeOf(a[0]);
  if (a.length === 3) {
    const bases = a[1] instanceof PyTuple ? a[1].items : [];
    let meta = T.type;
    for (const b of bases) if (b instanceof PyClass && b.meta && isSubclass(b.meta, meta)) meta = b.meta;
    if (meta !== T.type) return callValue(meta, a, kw);
    return typeNew([T.type, ...a], kw);
  }
  throw err('TypeError', 'type() takes 1 or 3 arguments');
};
// ----- the exceptions -----
function excStr(e) {
  const args = e.args ? e.args.items : [];
  if (args.length === 1 && isSubclass(e.cls, T.KeyError)) return pyRepr(args[0]);
  if (args.length === 0) return '';
  if (args.length === 1) return pyStr(args[0]);
  return pyRepr(e.args);
}
bootType('BaseException', [T.object], 'exc');
const BED = T.BaseException.d;
BED.__new__ = SB('__new__', a => newExc(a[0], a.slice(1)));
BED.__init__ = MB('__init__', (a, kw) => {
  if (kw && hasKeys(kw)) {
    const keys = aboutKeys(a[0].cls);
    if (keys !== null && Object.keys(kw).every(k => keys.includes(k))) a[0].about = { ...kw };
    else if (classLookup(typeOf(a[0]), '__init__') === BED.__init__) throw err('TypeError', `${typeName(a[0])}() takes no keyword arguments`);
  }
  a[0].args = new PyTuple(a.slice(1));
  return null;
});
BED.__str__ = MB('__str__', a => excStr(a[0]));
BED.__repr__ = MB('__repr__', a => `${a[0].cls.qualname}(${a[0].args.items.map(pyRepr).join(', ')})`);
BED.with_traceback = MB('with_traceback', a => a[0]);
BED.add_note = MB('add_note', a => {
  if (typeof a[1] !== 'string') throw err('TypeError', `note must be a str, not '${typeName(a[1])}'`);
  (a[0].notes || (a[0].notes = [])).push(a[1]);
  return null;
});
const EXC_TREE = [
  ['BaseExceptionGroup', 'BaseException'], ['GeneratorExit', 'BaseException'], ['KeyboardInterrupt', 'BaseException'],
  ['SystemExit', 'BaseException'], ['Exception', 'BaseException'],
  ['ArithmeticError', 'Exception'], ['FloatingPointError', 'ArithmeticError'], ['OverflowError', 'ArithmeticError'], ['ZeroDivisionError', 'ArithmeticError'],
  ['AssertionError', 'Exception'], ['AttributeError', 'Exception'], ['BufferError', 'Exception'], ['EOFError', 'Exception'],
  ['ImportError', 'Exception'], ['ModuleNotFoundError', 'ImportError'],
  ['LookupError', 'Exception'], ['IndexError', 'LookupError'], ['KeyError', 'LookupError'],
  ['MemoryError', 'Exception'], ['NameError', 'Exception'], ['UnboundLocalError', 'NameError'],
  ['OSError', 'Exception'], ['BlockingIOError', 'OSError'], ['ChildProcessError', 'OSError'], ['ConnectionError', 'OSError'],
  ['BrokenPipeError', 'ConnectionError'], ['ConnectionAbortedError', 'ConnectionError'], ['ConnectionRefusedError', 'ConnectionError'],
  ['ConnectionResetError', 'ConnectionError'], ['FileExistsError', 'OSError'], ['FileNotFoundError', 'OSError'], ['InterruptedError', 'OSError'],
  ['IsADirectoryError', 'OSError'], ['NotADirectoryError', 'OSError'], ['PermissionError', 'OSError'], ['ProcessLookupError', 'OSError'], ['TimeoutError', 'OSError'],
  ['ReferenceError', 'Exception'], ['RuntimeError', 'Exception'], ['NotImplementedError', 'RuntimeError'], ['PythonFinalizationError', 'RuntimeError'],
  ['RecursionError', 'RuntimeError'], ['StopAsyncIteration', 'Exception'], ['StopIteration', 'Exception'],
  ['SyntaxError', 'Exception'], ['IndentationError', 'SyntaxError'], ['TabError', 'IndentationError'],
  ['SystemError', 'Exception'], ['TypeError', 'Exception'], ['ValueError', 'Exception'],
  ['UnicodeError', 'ValueError'], ['UnicodeDecodeError', 'UnicodeError'], ['UnicodeEncodeError', 'UnicodeError'], ['UnicodeTranslateError', 'UnicodeError'],
  ['Warning', 'Exception'], ['BytesWarning', 'Warning'], ['DeprecationWarning', 'Warning'], ['EncodingWarning', 'Warning'], ['FutureWarning', 'Warning'],
  ['ImportWarning', 'Warning'], ['PendingDeprecationWarning', 'Warning'], ['ResourceWarning', 'Warning'], ['RuntimeWarning', 'Warning'],
  ['SyntaxWarning', 'Warning'], ['UnicodeWarning', 'Warning'], ['UserWarning', 'Warning'],
];
for (const [name, base] of EXC_TREE) bootType(name, [T[base]], 'exc');
bootType('ExceptionGroup', [T.BaseExceptionGroup, T.Exception], 'exc');
bootType('UnsupportedOperation', [T.OSError, T.ValueError], 'exc').module = 'io'; // of files
for (const g of [T.BaseExceptionGroup, T.ExceptionGroup]) {
  g.d.__new__ = SB('__new__', a => {
    if (a.length !== 3) throw err('TypeError', `${a[0].name}.__new__() takes exactly 2 arguments (${a.length - 1} given)`);
    const e = newExc(a[0], [a[1], a[2]]);
    e.d.message = a[1];
    e.d.exceptions = new PyTuple(toArray(a[2]));
    return e;
  });
  g.d.__str__ = MB('__str__', a => { const n = a[0].d.exceptions.items.length; return `${pyStr(a[0].d.message)} (${n} sub-exception${n === 1 ? '' : 's'})`; });
}
T.KeyError.d.__str__ = MB('__str__', a => excStr(a[0]));
// ----- the built-in types -----
const ensureNoKw = (name, kw) => { if (kw) for (const k in kw) throw err('TypeError', `${name}() takes no keyword arguments`); }; // eslint-disable-line no-unreachable-loop
bootType('int', [T.object], 'int', (a, kw) => intNew(a, kw));
bootType('bool', [T.int], 'int', (a, kw) => { ensureNoKw('bool', kw); nargs('bool', a, 0, 1); return a.length ? truthy(a[0]) : false; });
bootType('float', [T.object], 'float', (a, kw) => { ensureNoKw('float', kw); nargs('float', a, 0, 1); return a.length ? toFloatArg(a[0]) : 0; });
bootType('complex', [T.object], 'complex', (a, kw) => complexNew(a, kw));
bootType('str', [T.object], 'str', (a, kw) => strNew(a, kw));
bootType('list', [T.object], 'list', (a, kw) => { ensureNoKw('list', kw); nargs('list', a, 0, 1); return a.length ? toArray(a[0]) : []; });
bootType('tuple', [T.object], 'tuple', (a, kw) => { ensureNoKw('tuple', kw); nargs('tuple', a, 0, 1); return new PyTuple(a.length ? toArray(a[0]) : []); });
bootType('dict', [T.object], 'dict', (a, kw) => { const d = new PyDict(); dictUpdate(d, a, kw || EMPTY_KW, 'dict'); return d; });
bootType('set', [T.object], 'set', (a, kw) => { ensureNoKw('set', kw); nargs('set', a, 0, 1); return a.length ? setFrom(a[0], false) : new PySet(false); });
bootType('frozenset', [T.object], 'frozenset', (a, kw) => { ensureNoKw('frozenset', kw); nargs('frozenset', a, 0, 1); return a.length ? (a[0] instanceof PySet && a[0].frozen && !a[0].cls ? a[0] : setFrom(a[0], true)) : new PySet(true); });
bootType('bytes', [T.object], 'bytes', (a, kw) => bytesNew(a, kw, false));
bootType('bytearray', [T.object], 'bytearray', (a, kw) => bytesNew(a, kw, true));
bootType('range', [T.object], 'range', (a, kw) => rangeNew(a, kw));
bootType('slice', [T.object], 'slice', a => { nargs('slice', a, 1, 3); return a.length === 1 ? new PySlice(null, a[0], null) : new PySlice(a[0], a[1], a.length > 2 ? a[2] : null); });
bootType('NoneType', [T.object], 'none', a => { nargs('NoneType', a, 0, 0); return null; });
bootType('ellipsis', [T.object], 'none', () => ELLIPSIS);
bootType('NotImplementedType', [T.object], 'none', () => NOTIMPL);
bootType('function', [T.object], 'function');
bootType('builtin_function_or_method', [T.object], 'function');
bootType('method', [T.object], 'function');
bootType('module', [T.object], 'module', a => new PyModule(reqStr(a[0], 'module name'), new NS()));
bootType('generator', [T.object], 'gen');
bootType('coroutine', [T.object], 'gen');
bootType('async_generator', [T.object], 'gen');
bootType('property', [T.object], 'property', (a, kw) => {
  const [fget, fset, fdel, doc] = getArgs('property', a, kw || EMPTY_KW, ['fget', 'fset', 'fdel', 'doc']);
  const p = new PyProperty(fget === undefined ? null : fget, fset === undefined ? null : fset, fdel === undefined ? null : fdel, doc === undefined || doc === null ? (fget instanceof PyFunc ? fget.doc : null) : doc);
  return p;
});
bootType('staticmethod', [T.object], 'object', a => { nargs('staticmethod', a, 1, 1); return new PyStaticMethod(a[0]); });
bootType('classmethod', [T.object], 'object', a => { nargs('classmethod', a, 1, 1); return new PyClassMethod(a[0]); });
bootType('super', [T.object], 'object', a => makeSuper(a));
bootType('dict_keys', [T.object], 'view');
bootType('dict_values', [T.object], 'view');
bootType('dict_items', [T.object], 'view');
bootType('GenericAlias', [T.object], 'object');
bootType('UnionType', [T.object], 'object');
bootType('enumerate', [T.object], 'iter', (a, kw) => enumerateNew(a, kw));
bootType('zip', [T.object], 'iter', (a, kw) => zipNew(a, kw));
bootType('map', [T.object], 'iter', (a, kw) => mapNew(a, kw));
bootType('filter', [T.object], 'iter', (a, kw) => { ensureNoKw('filter', kw); nargs('filter', a, 2, 2); return filterIter(a[0], a[1]); });
bootType('reversed', [T.object], 'iter', (a, kw) => { ensureNoKw('reversed', kw); nargs('reversed', a, 1, 1); return reversedOf(a[0]); });
bootType('memoryview', [T.object], 'object', (a, kw) => new PyBytes(bytesOf(getArgs('memoryview', a, kw || EMPTY_KW, ['object'], 1)[0]), false));
T.object.fast = (a, kw) => { if (a.length || (kw && hasKeys(kw))) throw err('TypeError', 'object() takes no arguments'); return new PyInstance(T.object); };
for (const n of ['enumerate', 'zip', 'map', 'filter', 'reversed']) ITER_TYPES[n] = T[n];
for (const n of ['bool', 'NoneType', 'ellipsis', 'NotImplementedType', 'function', 'builtin_function_or_method', 'method', 'generator', 'coroutine', 'async_generator', 'range', 'slice', 'memoryview', 'dict_keys', 'dict_values', 'dict_items']) T[n].final = true;
// int.__new__(cls, x) and the like: an object of a class made from a plain type (PyBoxed in py1.js).
for (const n of ['int', 'float', 'str', 'complex', 'bytes', 'bytearray']) T[n].d.__new__ = SB('__new__', (a, kw) => {
  const cls = a[0];
  if (!cls.user) return cls.fast(a.slice(1), kw);
  if (n === 'bytearray') { const v = new PyBytes([], true); v.cls = cls; v.d = new NS(); return v; } // __init__ fills it
  const v = T[n].fast(a.slice(1), kw);
  if (n !== 'complex' && n !== 'bytes') return new PyBoxed(cls, v);
  const o = n === 'bytes' ? new PyBytes(v.a, false) : new PyComplex(v.re, v.im);
  o.cls = cls; o.d = new NS();
  return o;
});
T.bytearray.d.__init__ = MB('__init__', (a, kw) => { a[0].a = bytesNew(a.slice(1), kw, true).a; return null; }, true);
T.bytearray.d.__hash__ = null;
T.bool.d.__repr__ = MB('__repr__', a => (a[0] ? 'True' : 'False'), true);
T.NoneType.d.__bool__ = MB('__bool__', () => false, true);
// The methods of the built-in types, as attributes of the types: list.append, str.upper, dict.fromkeys ...
function addMethods(cls, table, check) {
  for (const name in table) {
    const m = table[name];
    if (cls.d[name] !== undefined) continue;
    cls.d[name] = MB(name, (a, kw) => {
      if (!a.length) throw err('TypeError', `unbound method ${cls.name}.${name}() needs an argument`);
      const self = plain(a[0]);
      if (!check(self)) throw err('TypeError', `descriptor '${name}' for '${cls.name}' objects doesn't apply to a '${typeName(self)}' object`);
      if (kw && m.length < 3) noKw(`${cls.name}.${name}`, kw);
      return m(self, a.slice(1), kw || EMPTY_KW);
    });
    GUARDED.set(cls.d[name], [cls]);
  }
}
T.dict.d.fromkeys = new PyClassMethod(SB('fromkeys', a => dictFromKeys(a[0], a.slice(1))));
T.int.d.from_bytes = new PyClassMethod(SB('from_bytes', (a, kw) => intFromBytes(a[0], a.slice(1), kw || EMPTY_KW)));
T.float.d.fromhex = new PyClassMethod(SB('fromhex', a => floatFromHex(a.slice(1))));
T.bytes.d.fromhex = new PyClassMethod(SB('fromhex', a => bytesFromHex(a[1], false)));
T.bytearray.d.fromhex = new PyClassMethod(SB('fromhex', a => bytesFromHex(a[1], true)));
T.str.d.maketrans = new PyStaticMethod(SB('maketrans', a => makeTrans(a)));
addMethods(T.str, STR_M, v => typeof v === 'string');
addMethods(T.list, LIST_M, v => Array.isArray(v));
addMethods(T.tuple, TUPLE_M, v => v instanceof PyTuple);
addMethods(T.dict, DICT_M, v => v instanceof PyDict);
addMethods(T.set, SET_M, v => v instanceof PySet);
addMethods(T.frozenset, FROZENSET_M, v => v instanceof PySet);
addMethods(T.int, INT_M, v => isIntLike(v));
addMethods(T.float, FLOAT_M, v => typeof v === 'number');
addMethods(T.complex, COMPLEX_M, v => v instanceof PyComplex);
addMethods(T.bytes, BYTES_M, v => v instanceof PyBytes);
addMethods(T.bytearray, BYTEARRAY_M, v => v instanceof PyBytes && v.mut);
addMethods(T.range, RANGE_M, v => v instanceof PyRange);
addMethods(T.generator, GEN_M, v => v instanceof PyGen);
addMethods(T.coroutine, GEN_M, v => v instanceof PyGen);
addMethods(T.async_generator, AGEN_M, v => v instanceof PyGen && v.kind === 'agen');
for (const k of ['keys', 'values', 'items']) addMethods(T['dict_' + k], VIEW_M, v => v instanceof PyDictView);
// The dunder methods of the containers, for subclasses that call super().__getitem__(...) and friends.
// They work on the object itself and never call the subclass's own methods again.
function addDunders(cls, check) {
  const D = (name, fn) => { cls.d[name] = MB(name, (a, kw) => { if (!a.length || !check(a[0])) throw err('TypeError', `descriptor '${name}' requires a '${cls.name}' object`); return fn(a, kw); }, true); };
  D('__getitem__', a => rawGetItem(a[0], a[1]));
  D('__len__', a => BigInt(rawLen(a[0])));
  D('__contains__', a => rawContains(a[0], a[1]));
  D('__iter__', a => new PyIter(rawIter(a[0]), iterName(a[0])));
  D('__repr__', a => rawRepr(a[0]));
  D('__eq__', a => (typeof a[1] === 'object' && a[1] !== null && check(a[1]) ? rawEq(a[0], a[1]) : NOTIMPL));
  D('__ne__', a => (typeof a[1] === 'object' && a[1] !== null && check(a[1]) ? !rawEq(a[0], a[1]) : NOTIMPL));
  if (cls !== T.tuple && cls !== T.frozenset) {
    D('__setitem__', a => { rawSetItem(a[0], a[1], a[2]); return null; });
    D('__delitem__', a => { rawDelItem(a[0], a[1]); return null; });
  }
}
for (const n of ['list', 'tuple', 'dict', 'set', 'frozenset']) addDunders(T[n], n === 'list' ? Array.isArray : n === 'tuple' ? v => v instanceof PyTuple : n === 'dict' ? v => v instanceof PyDict : v => v instanceof PySet);
T.list.d.__init__ = MB('__init__', (a, kw) => { ensureNoKw('list', kw); nargs('list', a, 1, 2); const l = a[0], src = a.length > 1 ? toArray(a[1]) : []; l.length = 0; for (const x of src) l.push(x); return null; }, true);
T.list.d.__iadd__ = MB('__iadd__', a => { for (const x of toArray(a[1])) a[0].push(x); return a[0]; }, true);
T.list.d.__add__ = MB('__add__', a => (Array.isArray(a[1]) ? a[0].concat(a[1]) : NOTIMPL), true);
T.list.d.__reversed__ = MB('__reversed__', a => reversedOf(a[0].slice()), true);
T.list.d.__hash__ = null;
T.dict.d.__init__ = MB('__init__', (a, kw) => { dictUpdate(a[0], a.slice(1), kw || EMPTY_KW, 'dict'); return null; }, true);
T.dict.d.__or__ = MB('__or__', a => { if (!(a[1] instanceof PyDict)) return NOTIMPL; const d = dictCopy(a[0]); mergeMapping(d, a[1]); return d; }, true);
T.dict.d.__ior__ = MB('__ior__', a => { mergeMapping(a[0], a[1]); return a[0]; }, true);
T.dict.d.__hash__ = null;
T.set.d.__init__ = MB('__init__', (a, kw) => { ensureNoKw('set', kw); nargs('set', a, 1, 2); setClear(a[0]); if (a.length > 1) setUpdate(a[0], a[1]); return null; }, true);
T.set.d.__hash__ = null;
T.tuple.d.__new__ = SB('__new__', (a, kw) => { ensureNoKw('tuple', kw); return allocInstance(a[0], a.slice(1)); });
T.frozenset.d.__new__ = SB('__new__', a => { const s = allocInstance(a[0]); if (a.length > 1) setUpdate(s, a[1]); return s; });
T.tuple.d.__hash__ = MB('__hash__', a => { hashTupleInto(a[0].items); return hashBig(); }, true);
T.list.d.__new__ = SB('__new__', a => allocInstance(a[0]));
T.dict.d.__new__ = SB('__new__', a => allocInstance(a[0]));
T.set.d.__new__ = SB('__new__', a => allocInstance(a[0]));
// ----- the raw container operations (no dunder dispatch) -----
function rawGetItem(obj, key) {
  if (key instanceof PySlice && !(obj instanceof PyDict)) return rawSlice(obj, key.start, key.stop, key.step);
  if (Array.isArray(obj)) return obj[normIndex(key, obj.length, 'list')];
  if (obj instanceof PyTuple) return obj.items[normIndex(key, obj.items.length, 'tuple')];
  if (obj instanceof PyDict) {
    const v = dictGet(obj, key);
    if (v !== undefined) return v;
    if (obj.cls) { const ms = userLookup(obj.cls, '__missing__'); if (ms !== undefined) return callDunder(ms, obj, [key]); }
    throw keyError(key);
  }
  throw err('TypeError', `'${typeName(obj)}' object is not subscriptable`);
}
function rawSetItem(obj, key, v) {
  if (Array.isArray(obj)) { if (key instanceof PySlice) rawSetSlice(obj, key.start, key.stop, key.step, v); else obj[normIndex(key, obj.length, 'list assignment')] = v; return; }
  if (obj instanceof PyDict) { dictSet(obj, key, v); return; }
  throw err('TypeError', `'${typeName(obj)}' object does not support item assignment`);
}
function rawDelItem(obj, key) {
  if (obj instanceof PyDict) { if (!dictDel(obj, key)) throw keyError(key); return; }
  if (Array.isArray(obj)) {
    if (key instanceof PySlice) {
      const [start, , step, n] = sliceIndices(obj.length, key.start, key.stop, key.step);
      cutOut(obj, start, step, n);
      return;
    }
    obj.splice(normIndex(key, obj.length, 'list assignment'), 1);
    return;
  }
  throw err('TypeError', `'${typeName(obj)}' object doesn't support item deletion`);
}
const rawLen = v => (Array.isArray(v) ? v.length : v instanceof PyTuple ? v.items.length : v.m.size);
function rawContains(c, x) {
  if (Array.isArray(c) || c instanceof PyTuple) { const a = Array.isArray(c) ? c : c.items; for (let i = 0; i < a.length; i++) if (itemEq(a[i], x)) return true; return false; }
  if (c instanceof PyDict) return dictHas(c, x);
  return setHas(c, x);
}
function rawIter(v) {
  if (Array.isArray(v)) { let i = 0; return () => (i < v.length ? v[i++] : DONE); }
  if (v instanceof PyTuple) { const a = v.items; let i = 0; return () => (i < a.length ? a[i++] : DONE); }
  if (v instanceof PyDict) return mapIter(v.m, 0, 'dictionary');
  const t = v.t, n0 = v.m.size;
  let j = 0;
  return () => {
    if (v.m.size !== n0) throw err('RuntimeError', 'Set changed size during iteration');
    while (j < t.length) { const e = t[j++]; if (e !== null && e !== DUMMY) return e[0]; }
    return DONE;
  };
}
function rawRepr(v) {
  if (Array.isArray(v)) return reprNested(v, '[', ']', () => v.map(pyRepr).join(', '));
  return reprOf(v);
}
function rawEq(a, b) {
  if (Array.isArray(a)) return seqEq(a, b);
  if (a instanceof PyTuple) return seqEq(a.items, b.items);
  if (a instanceof PyDict) {
    if (a.m.size !== b.m.size) return false;
    for (const e of a.m.values()) { const o = dictGet(b, e[0]); if (o === undefined || (o !== e[1] && !pyEq(e[1], o))) return false; }
    return true;
  }
  return a.m.size === b.m.size && setSubset(a, b);
}

// ----- constructors of the built-in types -----
// The digit value of a Unicode decimal digit: they come in runs of 0..9.
function uniDigit(ch) {
  let c = ch.codePointAt(0), z = c;
  while (/\p{Nd}/u.test(String.fromCodePoint(z - 1))) z--;
  return (c - z) % 10;
}
const asciiDigits = s => (/[^\x00-\x7f]/.test(s) ? s.replace(/\p{Nd}/gu, uniDigit) : s);
function digitLimit(ds) {
  const lim = CTX ? CTX.maxDigits : 4300;
  if (lim > 0 && ds.length > lim) throw err('ValueError', `Exceeds the limit (${lim} digits) for integer string conversion: value has ${ds.length} digits; use sys.set_int_max_str_digits() to increase the limit`);
}
function parseIntStr(s, base) {
  const bad = () => err('ValueError', `invalid literal for int() with base ${base}: ${strRepr(s)}`);
  if (base !== 0 && (base < 2 || base > 36)) throw err('ValueError', 'int() base must be >= 2 and <= 36, or 0');
  let t = asciiDigits(s.replace(WS_EDGES, '')), neg = false;
  if (t[0] === '+' || t[0] === '-') { neg = t[0] === '-'; t = t.slice(1); }
  let b = base;
  const pre = t.slice(0, 2).toLowerCase();
  if (base === 0) {
    b = pre === '0x' ? 16 : pre === '0o' ? 8 : pre === '0b' ? 2 : 10;
    if (b === 10 && /^0/.test(t) && !/^0+(_0+)*$/.test(t)) throw bad();
  }
  if ((b === 16 && pre === '0x') || (b === 8 && pre === '0o') || (b === 2 && pre === '0b')) { t = t.slice(2); if (t[0] === '_') t = t.slice(1); }
  if (!t || !/^[0-9a-z]+(_[0-9a-z]+)*$/i.test(t)) throw bad();
  t = t.replace(/_/g, '').toLowerCase();
  let v;
  if (b === 10) {
    if (!/^\d+$/.test(t)) throw bad();
    digitLimit(t);
    v = BigInt(t);
  } else {
    for (const ch of t) { const d = parseInt(ch, 36); if (d >= b) throw bad(); }
    if (b === 16) v = BigInt('0x' + t);
    else if (b === 8) v = BigInt('0o' + t);
    else if (b === 2) v = BigInt('0b' + t);
    else {
      if ((b & (b - 1)) !== 0) digitLimit(t);
      v = 0n;
      const B = BigInt(b);
      for (const ch of t) v = v * B + BigInt(parseInt(ch, 36));
    }
  }
  return neg ? -v : v;
}
function toInt(x) {
  switch (typeof x) {
    case 'bigint': return x;
    case 'boolean': return x ? 1n : 0n;
    case 'number':
      if (Number.isNaN(x)) throw err('ValueError', 'cannot convert float NaN to integer');
      if (!Number.isFinite(x)) throw err('OverflowError', 'cannot convert float infinity to integer');
      return BigInt(Math.trunc(x));
    case 'string': return parseIntStr(x, 10);
  }
  if (x instanceof PyBytes) return parseIntStr(latin1(x.a), 10);
  if (userish(x)) {
    for (const m of ['__int__', '__index__', '__trunc__']) {
      if (x instanceof PyBoxed && m !== '__int__') return toInt(x.v);
      const f = userLookup(x.cls, m);
      if (f !== undefined) {
        const r = callDunder(f, x, []);
        if (!isIntLike(r)) throw err('TypeError', `${m} returned non-int (type ${typeName(r)})`);
        return toBig(r);
      }
    }
  }
  throw err('TypeError', `int() argument must be a string, a bytes-like object or a real number, not '${typeName(x)}'`);
}
function intNew(a, kw) {
  let base;
  if (kw) for (const k in kw) { if (k === 'base') base = kw.base; else throw wrongKw('int', k, ['base']); }
  nargs('int', a, 0, 2);
  if (a.length === 2) base = a[1];
  if (!a.length) { if (base !== undefined) throw err('TypeError', 'int() missing string argument'); return 0n; }
  const x = a[0];
  if (base !== undefined) {
    const b = idxArg(base);
    if (typeof plain(x) === 'string') return parseIntStr(plain(x), b);
    if (x instanceof PyBytes) return parseIntStr(latin1(x.a), b);
    throw err('TypeError', "int() can't convert non-string with explicit base");
  }
  return toInt(x);
}
function parseFloatStr(s, orig) {
  const t = asciiDigits(s.replace(WS_EDGES, '')).toLowerCase();
  if (/^[+-]?(\d(_?\d)*(\.(\d(_?\d)*)?)?|\.\d(_?\d)*)(e[+-]?\d(_?\d)*)?$/.test(t)) return parseFloat(t.replace(/_/g, ''));
  if (/^[+-]?(inf|infinity)$/.test(t)) return t[0] === '-' ? -Infinity : Infinity;
  if (/^[+-]?nan$/.test(t)) return NaN;
  throw err('ValueError', `could not convert string to float: ${strRepr(orig)}`);
}
function toFloatArg(v) {
  if (typeof v === 'number') return v;
  if (isNumber(v)) return toFloat(v);
  if (typeof v === 'string') return parseFloatStr(v, v);
  if (v instanceof PyBytes) return parseFloatStr(latin1(v.a), bytesRepr(v.a));
  if (userish(v)) {
    const f = userLookup(v.cls, '__float__');
    if (f !== undefined) { const r = callDunder(f, v, []); if (typeof r !== 'number') throw err('TypeError', `${typeName(v)}.__float__ returned non-float (type ${typeName(r)})`); return r; }
    if (v instanceof PyBoxed) return toFloatArg(v.v);
    const g = userLookup(v.cls, '__index__');
    if (g !== undefined) return toFloat(callDunder(g, v, []));
  }
  throw err('TypeError', `float() argument must be a string or a real number, not '${typeName(v)}'`);
}
function parseComplexStr(s) {
  const text = asciiDigits(s);
  if (/(^|\D)_|_(\D|$)/.test(text)) throw err('ValueError', `could not convert string to complex: ${pyRepr(s)}`);
  const t = text.replace(WS_EDGES, '').replace(/^\((.*)\)$/s, '$1').trim().toLowerCase().replace(/_/g, '');
  const num = '(?:(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?|inf(?:inity)?|nan)';
  let m = new RegExp(`^([+-]?${num})?(?:([+-])(${num})?j)?$`).exec(t);
  const bad = () => err('ValueError', 'complex() arg is a malformed string');
  if (m && (m[1] !== undefined || m[2] !== undefined) && t) {
    if (m[2] === undefined) return new PyComplex(parseFloatStr(m[1], s), 0);
    return new PyComplex(m[1] !== undefined ? parseFloatStr(m[1], s) : 0, (m[2] === '-' ? -1 : 1) * (m[3] !== undefined ? parseFloatStr(m[3], s) : 1));
  }
  m = new RegExp(`^([+-]?)(${num})?j$`).exec(t);
  if (m) return new PyComplex(0, (m[1] === '-' ? -1 : 1) * (m[2] !== undefined ? parseFloatStr(m[2], s) : 1));
  throw bad();
}
function complexNew(a, kw) {
  const [re, im] = getArgs('complex', a, kw || EMPTY_KW, ['real', 'imag']).map(plain);
  if (re === undefined && im === undefined) return new PyComplex(0, 0);
  if (typeof re === 'string' && im === undefined) return parseComplexStr(re);
  const asC = (v, which) => {
    if (v instanceof PyComplex) return v;
    if (isNumber(v)) return new PyComplex(toFloat(v), 0);
    if (userish(v)) {
      const f = userLookup(v.cls, '__complex__');
      if (f !== undefined) return callDunder(f, v, []);
      return new PyComplex(toFloatArg(v), 0);
    }
    throw err('TypeError', `complex() argument ${im === undefined ? 'must be a string or a number' : `'${which}' must be a real number`}, not ${typeName(v)}`);
  };
  const r = re === undefined ? new PyComplex(0, 0) : asC(re, 'real');
  if (im === undefined) return r;
  const i = asC(im, 'imag'), twoJ = v => v instanceof PyComplex || (userish(v) && userLookup(v.cls, '__complex__') !== undefined);
  return new PyComplex(twoJ(im) ? r.re - i.im : r.re, twoJ(re) ? r.im + i.re : i.re);
}
function strNew(a, kw) {
  if (a.length === 1 && !kw) return pyStr(a[0]); // str(n), by far the most common call
  nargs('str', a, 0, 3);
  const [obj, enc, errs] = getArgs('str', a, kw || EMPTY_KW, ['object', 'encoding', 'errors']);
  if (obj === undefined) return '';
  if (enc !== undefined || errs !== undefined) {
    for (const [v, k] of [[enc, 'encoding'], [errs, 'errors']]) if (v !== undefined) reqStr(v, `str() argument '${k}'`);
    if (typeof obj === 'string') throw err('TypeError', 'decoding str is not supported');
    if (!(obj instanceof PyBytes)) throw err('TypeError', `decoding to str: need a bytes-like object, ${typeName(obj)} found`);
    return decodeBytes(obj.a, enc, errs);
  }
  return pyStr(obj);
}
function bytesNew(a, kw, mut) {
  const [src, enc, errs] = getArgs(mut ? 'bytearray' : 'bytes', a, kw || EMPTY_KW, ['source', 'encoding', 'errors']).map(plain);
  if (src === undefined) return new PyBytes([], mut);
  if (typeof src === 'string') {
    if (enc === undefined) throw err('TypeError', 'string argument without an encoding');
    return new PyBytes(encodeStr(src, enc, errs), mut);
  }
  if (enc !== undefined) throw err('TypeError', 'encoding without a string argument');
  if (isIntLike(src)) {
    const n = toBig(src);
    if (n < 0n) throw err('ValueError', 'negative count');
    if (n > 4000000n) throw err('MemoryError', 'that would be way too long!');
    return new PyBytes(new Array(Number(n)).fill(0), mut);
  }
  if (userish(src)) { const f = userLookup(src.cls, '__bytes__'); if (f !== undefined) return new PyBytes(bytesOf(callDunder(f, src, [])), mut); }
  return new PyBytes(bytesOf(src), mut);
}
function rangeNew(a, kw) {
  ensureNoKw('range', kw);
  nargs('range', a, 1, 3);
  const v = a.map(x => { const b = toIndex(x); if (b === null) throw err('TypeError', `'${typeName(x)}' object cannot be interpreted as an integer`); return b; });
  if (v.length === 1) return new PyRange(0n, v[0], 1n);
  const step = v.length === 3 ? v[2] : 1n;
  if (step === 0n) throw err('ValueError', 'range() arg 3 must not be zero');
  return new PyRange(v[0], v[1], step);
}
function enumerateNew(a, kw) {
  for (const k in kw) if (k !== 'iterable' && k !== 'start') throw err('TypeError', `'${k}' is an invalid keyword argument for enumerate()`);
  const [it, st] = getArgs('enumerate', a, kw || EMPTY_KW, ['iterable', 'start']);
  if (it === undefined) throw err('TypeError', "enumerate() missing required argument 'iterable'");
  const next = getIter(it);
  let i = st === undefined ? 0n : toIndex(st);
  if (i === null) throw err('TypeError', `'${typeName(st)}' object cannot be interpreted as an integer`);
  return new PyIter(() => { const x = next(); if (x === DONE) return DONE; return new PyTuple([i++, x]); }, 'enumerate');
}
function zipNew(a, kw) {
  let strict = false;
  if (kw) for (const k in kw) { if (k === 'strict') strict = truthy(kw.strict); else throw wrongKw('zip', k, ['strict']); }
  const its = a.map(getIter);
  let done = false;
  return new PyIter(() => {
    if (done || !its.length) return DONE;
    const row = [];
    for (let i = 0; i < its.length; i++) {
      const x = its[i]();
      if (x === DONE) {
        done = true;
        if (strict) {
          if (i > 0) throw err('ValueError', `zip() argument ${i + 1} is shorter than argument${i > 1 ? 's 1-' + i : ' 1'}`);
          for (let j = 1; j < its.length; j++) if (its[j]() !== DONE) throw err('ValueError', `zip() argument ${j + 1} is longer than argument${j > 1 ? 's 1-' + j : ' 1'}`);
        }
        return DONE;
      }
      row.push(x);
    }
    return new PyTuple(row);
  }, 'zip');
}
function mapNew(a, kw) {
  let strict = false;
  if (kw) for (const k in kw) { if (k === 'strict') strict = truthy(kw.strict); else throw wrongKw('map', k, ['strict']); }
  if (a.length < 2) throw err('TypeError', 'map() must have at least two arguments.');
  const f = a[0], its = a.slice(1).map(getIter);
  if (its.length === 1) { const it = its[0]; return new PyIter(() => { const x = it(); return x === DONE ? DONE : callValue(f, [x], null); }, 'map'); }
  return new PyIter(() => {
    const args = [];
    for (let i = 0; i < its.length; i++) {
      const x = its[i]();
      if (x === DONE) {
        if (strict && i > 0) throw err('ValueError', `map() argument ${i + 1} is shorter than argument${i > 1 ? 's 1-' + i : ' 1'}`);
        return DONE;
      }
      args.push(x);
    }
    return callValue(f, args, null);
  }, 'map');
}
function filterIter(f, src) {
  const it = getIter(src);
  return new PyIter(() => {
    for (;;) {
      const x = it();
      if (x === DONE) return DONE;
      tick();
      if (f === null ? truthy(x) : truthy(callValue(f, [x], null))) return x;
    }
  }, 'filter');
}
function reversedOf(v) {
  if (userish(v)) {
    const f = userLookup(v.cls, '__reversed__');
    if (f !== undefined) return callDunder(f, v, []);
    if (v instanceof PyBoxed && typeof v.v === 'string') return reversedOf(v.v);
    if (v instanceof PyInstance) {
      const g = userLookup(v.cls, '__getitem__');
      if (g === undefined || userLookup(v.cls, '__len__') === undefined) throw err('TypeError', `'${typeName(v)}' object is not reversible`);
      let i = lenOf(v);
      return new PyIter(() => (i > 0n ? callDunder(g, v, [--i]) : DONE), 'reversed');
    }
  }
  if (Array.isArray(v)) { let i = v.length; return new PyIter(() => { if (i > v.length) i = v.length; return i > 0 ? v[--i] : DONE; }, 'list_reverseiterator'); }
  if (typeof v === 'string') { const a = Array.from(v); let i = a.length; return new PyIter(() => (i > 0 ? a[--i] : DONE), 'reversed'); }
  if (v instanceof PyTuple) { const a = v.items; let i = a.length; return new PyIter(() => (i > 0 ? a[--i] : DONE), 'reversed'); }
  if (v instanceof PyRange) { const n = v.length; let i = n; return new PyIter(() => (i > 0n ? v.start + v.step * --i : DONE), 'range_iterator'); }
  if (v instanceof PyBytes) { const a = v.a; let i = a.length; return new PyIter(() => (i > 0 ? BigInt(a[--i]) : DONE), 'reversed'); }
  if (v instanceof PyDict || v instanceof PyDictView) {
    const d = v instanceof PyDict ? v : v.d, kind = v instanceof PyDict ? 'keys' : v.kind;
    const es = [...d.m.values()].reverse();
    let i = 0;
    return new PyIter(() => {
      if (i >= es.length) return DONE;
      const e = es[i++];
      return kind === 'keys' ? e[0] : kind === 'values' ? e[1] : new PyTuple([e[0], e[1]]);
    }, `dict_reverse${kind === 'keys' ? 'key' : kind === 'values' ? 'value' : 'item'}iterator`);
  }
  throw err('TypeError', `'${typeName(v)}' object is not reversible`);
}

// ===================== Built-in functions =====================
const BUILTINS = new NS();
function bi(name, fn) { BUILTINS[name] = SB(name, fn); }
for (const n of ['object', 'type', 'int', 'bool', 'float', 'complex', 'str', 'list', 'tuple', 'dict', 'set', 'frozenset', 'bytes', 'bytearray',
  'range', 'slice', 'property', 'staticmethod', 'classmethod', 'super', 'enumerate', 'zip', 'map', 'filter', 'reversed', 'memoryview']) BUILTINS[n] = T[n];
for (const [name] of EXC_TREE) BUILTINS[name] = T[name];
BUILTINS.BaseException = T.BaseException;
BUILTINS.ExceptionGroup = T.ExceptionGroup;
BUILTINS.EnvironmentError = T.OSError;
BUILTINS.IOError = T.OSError;
BUILTINS.Ellipsis = ELLIPSIS;
BUILTINS.NotImplemented = NOTIMPL;
BUILTINS.__debug__ = true;
function writeOut(file, s) {
  if (file === null || file === undefined) { const sys = CTX.modules.sys; file = sys ? sys.attrs.stdout : STDOUT; } // print() follows sys.stdout, so redirect_stdout works
  if (file === STDOUT) { write(s); return; }
  if (file === STDERR) { CTX.errOut.push(s); return; }
  callMethod(file, 'write', [s], null);
}
bi('print', (a, kw) => {
  let sep = ' ', end = '\n', file = null;
  if (kw) for (const k in kw) {
    const v = k === 'file' ? kw[k] : plain(kw[k]);
    if (k === 'sep' || k === 'end') {
      if (v !== null && typeof v !== 'string') throw err('TypeError', `${k} must be None or a string, not ${typeName(v)}`);
      if (k === 'sep') sep = v === null ? ' ' : v; else end = v === null ? '\n' : v;
    } else if (k === 'file') file = v;
    else if (k !== 'flush') throw wrongKw('print', k, ['sep', 'end', 'file', 'flush']);
  }
  let s;
  if (a.length === 1) s = typeof a[0] === 'string' ? a[0] : pyStr(a[0]);
  else { s = ''; for (let i = 0; i < a.length; i++) s += (i ? sep : '') + pyStr(a[i]); }
  writeOut(file, s + end);
  return null;
});
function readLine() {
  if (CTX.lineIdx >= CTX.lines.length) return null;
  return CTX.lines[CTX.lineIdx++];
}
bi('input', a => {
  nargs('input', a, 0, 1);
  if (a.length) { const p = pyStr(a[0]); if (p.length) { CTX.usedPrompt = true; write(p); } }
  const s = readLine();
  if (s === null) throw err('EOFError', 'EOF when reading a line');
  return s;
});
bi('repr', a => { nargs('repr', a, 1, 1); return pyRepr(a[0]); });
bi('ascii', a => { nargs('ascii', a, 1, 1); return asciiRepr(a[0]); });
bi('format', a => { nargs('format', a, 1, 2); const spec = a.length > 1 ? bare(a[1]) : ''; if (typeof spec !== 'string') throw err('TypeError', `format() argument 2 must be str, not ${argName(spec)}`); return formatValue(a[0], spec); });
bi('len', a => { nargs('len', a, 1, 1); return lenOf(a[0]); });
bi('abs', a => {
  nargs('abs', a, 1, 1);
  const x = a[0];
  if (typeof x === 'bigint') return x < 0n ? -x : x;
  if (typeof x === 'number') return Math.abs(x);
  if (typeof x === 'boolean') return x ? 1n : 0n;
  if (x instanceof PyComplex) return hypotOf([x.re, x.im]);
  if (userish(x)) { const f = userLookup(x.cls, '__abs__'); if (f !== undefined) return callDunder(f, x, []); }
  throw err('TypeError', `bad operand type for abs(): '${typeName(x)}'`);
});
bi('hash', a => { nargs('hash', a, 1, 1); return pyHash(a[0]); });
bi('id', a => {
  nargs('id', a, 1, 1);
  return BigInt(objId(a[0])) * 16n + 140000000000000n;
});
const isCallable = f => truthy(callValue(BUILTINS.callable, [f], null));
bi('callable', a => {
  nargs('callable', a, 1, 1);
  const v = a[0];
  return v instanceof PyFunc || v instanceof PyBuiltin || v instanceof PyBound || v instanceof PyMethod || v instanceof PyClass ||
    (userish(v) && userLookup(v.cls, '__call__') !== undefined);
});
function classInfo(c, fname) {
  if (c instanceof PyClass) return true;
  if (c instanceof PyTuple) return c.items.every(x => classInfo(x, fname));
  if (c instanceof PyUnion) return true;
  throw err('TypeError', `${fname}() arg 2 must be a type, a tuple of types, or a union`);
}
bi('isinstance', a => {
  nargs('isinstance', a, 2, 2);
  const c = a[1];
  if (c instanceof PyClass) {
    if (c.meta && c.meta.user) { const f = userLookup(c.meta, '__instancecheck__'); if (f !== undefined) return truthy(callDunder(f, c, [a[0]])); }
    return isInstance(a[0], c) || (c.virtual !== undefined && c.virtual(a[0]));
  }
  classInfo(c, 'isinstance');
  const items = c instanceof PyTuple ? c.items : c.args;
  return items.some(x => (x === null ? a[0] === null : callValue(BUILTINS.isinstance, [a[0], x], null)));
});
bi('issubclass', a => {
  nargs('issubclass', a, 2, 2);
  if (!(a[0] instanceof PyClass)) throw err('TypeError', 'issubclass() arg 1 must be a class');
  classInfo(a[1], 'issubclass');
  if (a[1] instanceof PyClass && a[1].meta && a[1].meta.user) { const f = userLookup(a[1].meta, '__subclasscheck__'); if (f !== undefined) return truthy(callDunder(f, a[1], [a[0]])); }
  return isSubclass(a[0], a[1]);
});
bi('getattr', a => {
  nargs('getattr', a, 2, 3);
  const name = plain(a[1]);
  if (typeof name !== 'string') throw err('TypeError', `attribute name must be string, not '${typeName(name)}'`);
  if (a.length < 3) return getAttr(a[0], name);
  try { return getAttr(a[0], name); }
  catch (x) { if (x instanceof PyError && excMatches(x, T.AttributeError)) return a[2]; throw x; }
});
bi('setattr', a => { nargs('setattr', a, 3, 3); const name = plain(a[1]); if (typeof name !== 'string') throw err('TypeError', `attribute name must be string, not '${typeName(name)}'`); setAttr(a[0], name, a[2]); return null; });
bi('hasattr', a => { nargs('hasattr', a, 2, 2); if (typeof a[1] !== 'string') throw err('TypeError', `attribute name must be string, not '${typeName(a[1])}'`); return hasAttr(a[0], a[1]); });
bi('delattr', a => { nargs('delattr', a, 2, 2); delAttr(a[0], reqStr(a[1], 'attribute name')); return null; });
// The special methods CPython lists in dir() of built-in values, without their underscores.
const DUNDERS = {
  object: 'class delattr dir doc eq format ge getattribute getstate gt hash init init_subclass le lt ne new reduce reduce_ex repr setattr sizeof str subclasshook',
  int: 'abs add and bool ceil divmod float floor floordiv getnewargs index int invert lshift mod mul neg or pos pow radd rand rdivmod rfloordiv rlshift rmod rmul ror round rpow rrshift rshift rsub rtruediv rxor sub truediv trunc xor',
  float: 'abs add bool ceil divmod float floor floordiv getformat getnewargs int mod mul neg pos pow radd rdivmod rfloordiv rmod rmul round rpow rsub rtruediv sub truediv trunc',
  complex: 'abs add bool complex getnewargs mul neg pos pow radd rmul rpow rsub rtruediv sub truediv',
  str: 'add contains getitem getnewargs iter len mod mul rmod rmul',
  list: 'add class_getitem contains delitem getitem iadd imul iter len mul reversed rmul setitem',
  tuple: 'add class_getitem contains getitem getnewargs iter len mul rmul',
  dict: 'class_getitem contains delitem getitem ior iter len or reversed ror setitem',
  set: 'and class_getitem contains iand ior isub iter ixor len or rand ror rsub rxor sub xor',
  frozenset: 'and class_getitem contains iter len or rand ror rsub rxor sub xor',
  bytes: 'add buffer bytes contains getitem getnewargs iter len mod mul rmod rmul',
  bytearray: 'add alloc buffer contains delitem getitem iadd imul iter len mod mul release_buffer rmod rmul setitem',
  range: 'bool contains getitem iter len reversed',
  NoneType: 'bool', NotImplementedType: 'bool', ellipsis: '', slice: '', generator: 'class_getitem del iter name next qualname',
  coroutine: 'await class_getitem del name qualname', async_generator: 'aiter anext class_getitem del name qualname',
  function: 'annotate annotations builtins call closure code defaults dict get globals kwdefaults module name qualname type_params',
  builtin_function_or_method: 'call module name qualname self text_signature', method: 'call func get self',
  property: 'delete get isabstractmethod name set set_name', staticmethod: 'annotations call class_getitem dict func get isabstractmethod wrapped',
  classmethod: 'annotations class_getitem dict func get isabstractmethod wrapped', dict_values: 'iter len reversed',
  dict_keys: 'and contains iter len or rand reversed ror rsub rxor sub xor', dict_items: 'and contains iter len or rand reversed ror rsub rxor sub xor',
  enumerate: 'class_getitem iter next', zip: 'iter next setstate', map: 'iter next setstate', filter: 'iter next', reversed: 'iter length_hint next setstate',
  GenericAlias: 'args call getitem instancecheck iter mro_entries or origin parameters ror subclasscheck', UnionType: 'args getitem mro_entries or origin parameters ror',
};
// The same methods as attributes of the types: int.__add__(3, 4), sorted(words, key=str.__len__), and super().__add__(x) in
// a class made from int. They take the value itself, without what the class of an object changes (bare), so they never call
// the methods of that class again.
const bare = v => (v instanceof PyBoxed ? v.v : v === null || typeof v !== 'object' || !v.cls ? v : Array.isArray(v) ? v.slice() : v instanceof PyTuple ? new PyTuple(v.items) :
  v instanceof PyDict ? dictCopy(v) : v instanceof PySet ? setCopy(v, v.frozen) : v instanceof PyBytes ? new PyBytes(v.a, v.mut) : v instanceof PyComplex ? new PyComplex(v.re, v.im) : v);
for (const [n, sample] of Object.entries({ int: 1n, float: 1.5, complex: new PyComplex(0, 1), str: 'a', bytes: new PyBytes([1], false), bytearray: new PyBytes([1], true), list: [1n], tuple: new PyTuple([1n]),
  dict: new PyDict(), set: new PySet(false), frozenset: new PySet(true), range: new PyRange(0n, 1n, 1n) })) {
  const cls = T[n];
  for (const k of new Set([...DUNDERS[n].split(' '), 'eq', 'ne', 'lt', 'le', 'gt', 'ge', 'repr', 'hash'])) {
    const name = `__${k}__`, two = !['getitem', 'contains', 'setitem', 'delitem'].includes(k);
    if (own(cls.d, name) || /^i(add|mul|or|and|sub|xor)$/.test(k) || DUNDER_METHOD(sample, name) === null) continue;
    cls.d[name] = MB(name, (a, kw) => {
      if (!a.length) throw err('TypeError', `unbound method ${n}.${name}() needs an argument`);
      if (!isSubclass(typeOf(a[0]), cls)) throw err('TypeError', `descriptor '${name}' requires a '${n}' object but received a '${typeName(a[0])}'`);
      return callValue(DUNDER_METHOD(bare(a[0]), name), a.slice(1).map(two ? bare : x => x), kw);
    }, true);
  }
  if (own(cls.d, '__new__') && n !== 'bytearray' && n !== 'bytes' && n !== 'tuple' && n !== 'frozenset') cls.d.__format__ = MB('__format__', a => (formatArg(a[1]) === '' ? pyStr(a[0]) : formatValue(bare(a[0]), formatArg(a[1]))), true);
}
T.str.d.__str__ = MB('__str__', a => plain(a[0]), true);
T.list.d.__imul__ = MB('__imul__', a => { const k = toIndex(a[1]); if (k === null) return NOTIMPL; const r = repeatSeq(a[0], k); a[0].length = 0; for (const x of r) a[0].push(x); return a[0]; }, true);
for (const [k, op] of [['ior', '|'], ['iand', '&'], ['isub', '-'], ['ixor', '^']]) T.set.d[`__${k}__`] = MB(`__${k}__`, a => (a[1] instanceof PySet ? setInplace(op, a[0], a[1]) : NOTIMPL), true);
// The read-only view of a dict: what the __dict__ of a class is, and types.MappingProxyType.
function proxyOf(d) { const p = new PyDict(); p.m = d.m; p.cls = T.mappingproxy; p.d = new NS(); return p; }
bootType('mappingproxy', [T.object], 'object', a => {
  nargs('mappingproxy', a, 1, 1);
  if (!(a[0] instanceof PyDict)) throw err('TypeError', `mappingproxy() argument must be a mapping, not ${typeName(a[0])}`);
  return proxyOf(a[0]);
});
T.mappingproxy.final = true;
for (const k of ['get', 'keys', 'values', 'items', 'copy', '__getitem__', '__contains__', '__iter__', '__len__', '__eq__', '__ne__', '__or__', '__reversed__']) if (own(T.dict.d, k)) T.mappingproxy.d[k] = T.dict.d[k];
function dirOf(v) {
  const names = new Set();
  if (v instanceof PyModule) Object.keys(v.attrs).forEach(k => names.add(k));
  else if (v instanceof PyClass) { for (const c of v.mro) Object.keys(c.d).forEach(k => names.add(k)); ['__name__', '__qualname__', '__module__', '__doc__', '__mro__', '__bases__', '__dict__', '__class__'].forEach(k => names.add(k)); }
  else {
    if (v !== null && typeof v === 'object' && v.d) Object.keys(v.d).forEach(k => names.add(k));
    for (const c of typeOf(v).mro) {
      Object.keys(c.d).forEach(k => names.add(k));
      if (!c.user && DUNDERS[c.name] !== undefined) for (const k of DUNDERS[c.name].split(' ')) names.add('__' + k + '__');
    }
    const tbl = methodsOf(v);
    if (tbl) Object.keys(tbl).forEach(k => names.add(k));
    names.add('__class__');
  }
  return [...names].sort();
}
bi('dir', a => {
  nargs('dir', a, 0, 1);
  if (a.length) {
    const v = a[0];
    if (userish(v)) { const f = userLookup(v.cls, '__dir__'); if (f !== undefined) return toArray(callDunder(f, v, [])).sort(); }
    return dirOf(v);
  }
  return Object.keys(CTX.frame && CTX.frame.vars !== CTX.globals ? CTX.frame.vars : CTX.globals).sort();
});
bi('globals', a => { nargs('globals', a, 0, 0); return nsDict(CTX.globals); });
// The names of the running code: in a function only a copy, in a class body and in the main program the real thing.
function localsDict() {
  const f = CTX.frame;
  return !f ? nsDict(CTX.globals) : f.map ? f.map : f.f ? nsToDict(f.vars) : nsDict(f.vars);
}
bi('locals', a => { nargs('locals', a, 0, 0); return localsDict(); });
bi('vars', a => {
  nargs('vars', a, 0, 1);
  if (!a.length) return localsDict();
  const v = a[0];
  if (v instanceof PyModule) return nsDict(v.attrs);
  if (v instanceof PyClass) return proxyOf(nsDict(v.d));
  if (v !== null && typeof v === 'object' && v.d) return instDict(v);
  throw err('TypeError', 'vars() argument must have __dict__ attribute');
});
function minmax(name, a, kw, op) {
  let key = null, dflt;
  if (!a.length) throw err('TypeError', `${name} expected at least 1 argument, got 0`);
  if (kw) for (const k in kw) {
    if (k === 'key') key = kw.key;
    else if (k === 'default') dflt = kw.default;
    else throw wrongKw(name, k, ['key', 'default']);
  }
  let items;
  if (a.length === 1) items = eachItem(a[0]);
  else { if (dflt !== undefined) throw err('TypeError', `Cannot specify a default for ${name}() with multiple positional arguments`); items = a; }
  if (!items.length) {
    if (dflt !== undefined) return dflt;
    throw err('ValueError', `${name}() iterable argument is empty`);
  }
  let best = items[0], bk = key !== null ? callValue(key, [best], null) : best;
  const fast = typeof bk === 'bigint' || typeof bk === 'number';
  for (let i = 1; i < items.length; i++) {
    const x = items[i], k = key !== null ? callValue(key, [x], null) : x;
    if (fast && (typeof k === 'bigint' || typeof k === 'number') ? (op === '>' ? k > bk : k < bk) : lessOp(op, k, bk)) { best = x; bk = k; }
  }
  return best;
}
bi('max', (a, kw) => minmax('max', a, kw, '>'));
bi('min', (a, kw) => minmax('min', a, kw, '<'));
bi('sorted', (a, kw) => {
  if (a.length !== 1) throw err('TypeError', `sorted expected 1 argument, got ${a.length}`); // not "takes exactly one argument"
  const l = toArray(a[0]);
  const [key, rev] = sortArgs('sort', [], kw || EMPTY_KW);
  sortList(l, key, rev);
  return l;
});
bi('sum', (a, kw) => {
  const [it, st] = getArgs('sum', a, kw || EMPTY_KW, ['iterable', 'start'], 1, 1);
  let acc = st === undefined ? 0n : st;
  if (typeof plain(acc) === 'string') throw err('TypeError', "sum() can't sum strings [use ''.join(seq) instead]");
  if (acc instanceof PyBytes) throw err('TypeError', `sum() can't sum ${acc.mut ? 'bytearray' : 'bytes'} [use b''.join(seq) instead]`);
  const next = getIter(it);
  let f = null, c = 0; // compensated float summation, like CPython 3.12+
  for (let x = next(); x !== DONE; x = next()) {
    tick();
    if (typeof acc === 'bigint' && typeof x === 'bigint') { acc += x; continue; }
    if (f !== null) {
      if (typeof x === 'number' || ((typeof x === 'bigint' || typeof x === 'boolean') && Number.isFinite(Number(toBig(x))))) {
        const v = typeof x === 'number' ? x : Number(toBig(x)), t = f + v;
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
function roundHalfEven(y) { return Math.abs(y % 1) === 0.5 ? 2 * Math.round(y / 2) : Math.round(y); }
function roundFloat(x, n) {
  if (!Number.isFinite(x) || x === 0 || n > 320) return x;
  if (n < -320) return 0 * x;
  const q = scaledDigits(Math.abs(x), n);
  let s = q.toString();
  if (n > 0) { s = s.padStart(n + 1, '0'); s = s.slice(0, -n) + '.' + s.slice(-n); }
  else if (n < 0) s += '0'.repeat(-n);
  const res = parseFloat(s);
  if (!Number.isFinite(res)) throw err('OverflowError', 'rounded value too large to represent');
  return x < 0 ? -res : res;
}
bi('round', (a, kw) => {
  const [x, nd] = getArgs('round', a, kw || EMPTY_KW, ['number', 'ndigits'], 1);
  if (userish(x)) {
    const f = userLookup(x.cls, '__round__');
    if (f !== undefined) return callDunder(f, x, nd === undefined ? [] : [nd]);
  }
  if (!isNumber(x)) throw err('TypeError', `type ${typeName(x)} doesn't define __round__ method`);
  if (nd === undefined || nd === null) {
    if (isIntLike(x)) return toBig(x);
    if (!Number.isFinite(x)) throw err(Number.isNaN(x) ? 'ValueError' : 'OverflowError', `cannot convert float ${Number.isNaN(x) ? 'NaN' : 'infinity'} to integer`);
    return BigInt(roundHalfEven(x));
  }
  const n = idxArg(nd);
  if (isIntLike(x)) {
    const v = toBig(x);
    if (n >= 0) return v;
    const p = 10n ** BigInt(-n), q = floorDiv(v, p), twice = 2n * (v - q * p);
    return (twice > p || (twice === p && q % 2n !== 0n) ? q + 1n : q) * p;
  }
  return roundFloat(x, n);
});
function modInverse(b, m) {
  let [r0, r1] = [modInt(b, m), m], [s0, s1] = [1n, 0n];
  while (r1 !== 0n) { const q = r0 / r1; [r0, r1] = [r1, r0 - q * r1]; [s0, s1] = [s1, s0 - q * s1]; }
  if (r0 !== 1n && r0 !== -1n) throw err('ValueError', 'base is not invertible for the given modulus');
  return modInt(r0 === 1n ? s0 : -s0, m);
}
function powMod(b, e, m) {
  if (m === 0n) throw err('ValueError', 'pow() 3rd argument cannot be 0');
  const neg = m < 0n, M = neg ? -m : m;
  if (e < 0n) { b = modInverse(b, M); e = -e; }
  let r = 1n % M;
  b = modInt(b, M);
  while (e > 0n) { if (e & 1n) r = (r * b) % M; b = (b * b) % M; e >>= 1n; }
  return neg && r !== 0n ? r - M : r;
}
// pow(b, e, m): the kinds of the three values are asked in turn
function pow3(b, e, m) {
  const own = v => userish(v) && (userLookup(v.cls, '__pow__') !== undefined || userLookup(v.cls, '__rpow__') !== undefined);
  const kind = v => own(v) ? 'class' : isIntLike(plain(v)) ? 'int' : typeof plain(v) === 'number' ? 'float' : plain(v) instanceof PyComplex ? 'complex' : '';
  const ask = (v, name, args) => { const f = own(v) ? userLookup(v.cls, name) : undefined; return f === undefined ? NOTIMPL : callDunder(f, v, args); };
  const ta = typeOf(b), tb = typeOf(e), kinds = [kind(b), ta === tb ? '' : kind(e), kind(m)];
  if (kinds[1] && kinds[1] !== kinds[0] && isSubclass(tb, ta)) kinds.unshift(kinds.splice(1, 1)[0]);
  for (let i = 0; i < 3; i++) {
    const k = kinds[i];
    let r = NOTIMPL;
    if (!k || kinds.indexOf(k) < i) continue;
    if (k === 'float') throw err('TypeError', 'pow() 3rd argument not allowed unless all arguments are integers');
    if (k === 'complex') throw err('ValueError', 'complex modulo');
    if (k === 'int') { const v = [b, e, m].map(plain); if (v.every(isIntLike)) return powMod(...v.map(toBig)); }
    else if (i === 2) { if (typeName(m) === 'decimal.Decimal' && isIntLike(plain(b))) r = ask(callValue(m.cls, [b]), '__pow__', [e, m]); }
    else {
      const late = ta !== tb && userish(b) && userish(e) && isSubclass(tb, ta) && userLookup(tb, '__rpow__') !== userLookup(ta, '__rpow__');
      if (late) r = ask(e, '__rpow__', [b, m]);
      if (r === NOTIMPL) r = ask(b, '__pow__', [e, m]);
      if (r === NOTIMPL && !late && ta !== tb) r = ask(e, '__rpow__', [b, m]);
    }
    if (r !== NOTIMPL) return r;
  }
  throw err('TypeError', `unsupported operand type(s) for ** or pow(): '${typeName(b)}', '${typeName(e)}', '${typeName(m)}'`);
}
bi('pow', (a, kw) => {
  const [b, e, m] = getArgs('pow', a, kw || EMPTY_KW, ['base', 'exp', 'mod'], 2);
  if (m !== undefined && m !== null) {
    return pow3(b, e, m);
  }
  return binop('**', b, e);
});
bi('divmod', a => {
  nargs('divmod', a, 2, 2);
  const [x, y] = a;
  if (userish(x) || userish(y)) {
    const f = userish(x) ? userLookup(x.cls, '__divmod__') : undefined;
    if (f !== undefined) { const r = callDunder(f, x, [y]); if (r !== NOTIMPL) return r; }
    const g = userish(y) ? userLookup(y.cls, '__rdivmod__') : undefined;
    if (g !== undefined) { const r = callDunder(g, y, [x]); if (r !== NOTIMPL) return r; }
  }
  if (!isNumber(x) || !isNumber(y)) throw err('TypeError', `unsupported operand type(s) for divmod(): '${typeName(x)}' and '${typeName(y)}'`);
  return new PyTuple([binop('//', x, y), binop('%', x, y)]);
});
bi('chr', a => {
  nargs('chr', a, 1, 1);
  const b = toIndex(a[0]);
  if (b === null) throw err('TypeError', `'${typeName(a[0])}' object cannot be interpreted as an integer`);
  if (b < 0n || b > 0x10ffffn) throw err('ValueError', 'chr() arg not in range(0x110000)');
  return String.fromCodePoint(Number(b));
});
bi('ord', a => {
  nargs('ord', a, 1, 1);
  const s = a[0];
  if (typeof s === 'string') {
    const n = strLen(s);
    if (n !== 1) throw err('TypeError', `ord() expected a character, but string of length ${n} found`);
    return BigInt(s.codePointAt(0));
  }
  if (s instanceof PyBytes) { if (s.a.length !== 1) throw err('TypeError', `ord() expected a character, but string of length ${s.a.length} found`); return BigInt(s.a[0]); }
  throw err('TypeError', `ord() expected string of length 1, but ${typeName(s)} found`);
});
bi('any', a => { nargs('any', a, 1, 1); const it = getIter(a[0]); for (let x = it(); x !== DONE; x = it()) { tick(); if (truthy(x)) return true; } return false; });
bi('all', a => { nargs('all', a, 1, 1); const it = getIter(a[0]); for (let x = it(); x !== DONE; x = it()) { tick(); if (!truthy(x)) return false; } return true; });
bi('iter', a => {
  nargs('iter', a, 1, 2);
  if (a.length === 2) {
    const f = a[0], sentinel = a[1];
    if (!isCallable(f)) throw err('TypeError', 'iter(v, w): v must be callable');
    let done = false;
    return new PyIter(() => { if (done) return DONE; const v = callValue(f, [], null); if (pyEq(v, sentinel)) { done = true; return DONE; } return v; }, 'callable_iterator');
  }
  return iterOf(a[0]);
});
bi('next', a => { nargs('next', a, 1, 2); return nextOf(a[0], a.length > 1 ? a[1] : undefined); });
bi('aiter', a => { nargs('aiter', a, 1, 1); return callMethod(a[0], '__aiter__', [], null); });
bi('anext', a => { nargs('anext', a, 1, 2); return callMethod(a[0], '__anext__', [], null); });
for (const [nm, base, pre] of [['bin', 2, '0b'], ['oct', 8, '0o'], ['hex', 16, '0x']]) {
  bi(nm, a => {
    nargs(nm, a, 1, 1);
    const v = toIndex(a[0]);
    if (v === null) throw err('TypeError', `'${typeName(a[0])}' object cannot be interpreted as an integer`);
    return (v < 0n ? '-' : '') + pre + absBig(v).toString(base);
  });
}
function sysExit(a) {
  const code = a.length ? a[0] : null;
  const e = err('SystemExit', code === null ? '' : pyStr(code));
  e.args = a.length ? [code] : [];
  throw e;
}
bi('exit', a => sysExit(a));
bi('quit', a => sysExit(a));
bi('breakpoint', () => null);
bi('help', a => { write(a.length ? `Help on ${typeName(a[0])}: ${a[0] instanceof PyFunc && a[0].doc ? a[0].doc : 'no help here, try the real Python!'}\n` : 'Type help(object) for help about object.\n'); return null; });
bi('copyright', () => { write('Copyright (c) 2001 Python Software Foundation.\n'); return null; });
bi('credits', () => { write('Thanks to the Python community!\n'); return null; });
bi('license', () => { write('See https://www.python.org/psf/license/\n'); return null; });
bi('__import__', (a, kw) => {
  nargs('__import__', a, 1, 5);
  const name = reqStr(a[0], '__import__() argument 1');
  const m = importModule(name, CTX.line);
  const fromlist = a.length > 3 ? a[3] : kw && kw.fromlist;
  return fromlist && truthy(fromlist) ? m : importModule(name.split('.')[0], CTX.line);
});
bi('__build_class__', () => { throw err('TypeError', '__build_class__ is not available'); });
// ----- eval, exec and compile -----
class PyCode { constructor(body, src, mode) { this.body = body; this.src = src; this.mode = mode; } typ() { return T.code || iterType('code'); } }
function compileDynamic(src, mode) {
  if (src instanceof PyCode) return src;
  if (src instanceof PyBytes) src = decodeBytes(src.a);
  if (typeof src !== 'string') throw err('TypeError', `${mode}() arg 1 must be a string, bytes or code object`);
  const text = mode === 'eval' ? src.replace(WS_EDGES, '') : src;
  if (mode === 'eval' && !text) throw err('SyntaxError', 'invalid syntax — there is no expression');
  const toks = tokenize(mode === 'eval' ? text + '\n' : text);
  const p = new Parser(toks);
  let body;
  if (mode === 'eval') {
    const e = parseExpressionText(text, CTX.line);
    body = [{ k: 'Return', value: e, line: CTX.line }];
  } else body = p.parseProgram();
  return new PyCode(resolveProgram(body, true), src, mode);
}
function runDynamic(code, globals, locals) {
  const savedG = CTX.globals, savedF = CTX.frame, savedLine = CTX.line;
  let g = CTX.globals, vars = !CTX.frame ? CTX.globals : CTX.frame.f ? Object.assign(new NS(), CTX.frame.vars) : CTX.frame.vars, gd = null, ld = null;
  if (globals !== undefined && globals !== null) {
    if (!(globals instanceof PyDict)) throw err('TypeError', `globals must be a dict, not ${typeName(globals)}`);
    gd = globals;
    g = globals.ns || new NS();
    if (!globals.ns) for (const [k, v] of globals.m.values()) if (typeof k === 'string') g[k] = v;
    vars = g;
  }
  if (locals !== undefined && locals !== null) {
    ld = locals;
    vars = locals instanceof PyDict && locals.ns ? locals.ns : new NS();
    if (!(locals instanceof PyDict && locals.ns)) for (const [k, v] of locals.m.values()) if (typeof k === 'string') vars[k] = v;
  }
  const env = frame(vars, CTX.frame && !gd ? CTX.frame.parent : null, false, CTX.frame && !gd ? CTX.frame.f : null);
  CTX.globals = g;
  try {
    const r = execBlock(code.body, env);
    return r === RET ? env.ret : null;
  } finally {
    CTX.globals = savedG; CTX.frame = savedF; CTX.line = savedLine;
    if (gd && !gd.ns) for (const k in g) dictSet(gd, k, g[k]);
    if (ld && !(ld instanceof PyDict && ld.ns)) for (const k in vars) setItem(ld, k, vars[k]);
  }
}
bi('eval', (a, kw) => { const [src, g, l] = getArgs('eval', a, kw || EMPTY_KW, ['source', 'globals', 'locals'], 1, 1); return runDynamic(compileDynamic(src, 'eval'), g, l); });
bi('exec', (a, kw) => { const [src, g, l] = getArgs('exec', a, kw || EMPTY_KW, ['source', 'globals', 'locals'], 1, 1); runDynamic(compileDynamic(src, 'exec'), g, l); return null; });
bi('compile', (a, kw) => {
  const [src, , mode] = getArgs('compile', a, kw || EMPTY_KW, ['source', 'filename', 'mode', 'flags', 'dont_inherit', 'optimize'], 3);
  if (mode !== 'exec' && mode !== 'eval' && mode !== 'single') throw err('ValueError', "compile() mode must be 'exec', 'eval' or 'single'");
  return compileDynamic(src, mode === 'eval' ? 'eval' : 'exec');
});
// ----- files: open(0) reads the input; other files live in memory while the program runs -----
let STDOUT = null, STDERR = null, STDIN = null;
bi('open', (a, kw) => {
  const [file, mode0, , enc] = getArgs('open', a, kw || EMPTY_KW, ['file', 'mode', 'buffering', 'encoding', 'errors', 'newline', 'closefd', 'opener'], 1);
  const mode = mode0 === undefined ? 'r' : reqStr(mode0, 'open() argument mode');
  if (isIntLike(file) || file === '/dev/stdin') {
    if (toBig(file === '/dev/stdin' ? 0n : file) === 0n) return mode.includes('b') ? STDIN.attrs.buffer : STDIN;
    if (toBig(file) === 1n) return STDOUT;
    if (toBig(file) === 2n) return STDERR;
    throw err('OSError', '[Errno 9] Bad file descriptor');
  }
  const name = typeof file === 'string' ? file : pyStr(file);
  return openMemFile(name, mode, enc);
});
