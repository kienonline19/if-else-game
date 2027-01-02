
// ===================== Standard modules written in Python =====================
// They run in PyMini itself, each in its own namespace; their lines never show up in errors.
PY_SRC.collections = String.raw`
from _collections import deque, defaultdict, OrderedDict, namedtuple, _count_elements
from _collections_abc import MutableMapping as _MutableMapping, Mapping as _Mapping
import heapq as _heapq
from itertools import chain as _chain, repeat as _repeat, starmap as _starmap

def _itemgetter1(pair):
    return pair[1]

class Counter(dict):
    def __init__(self, iterable=None, /, **kwds):
        super().__init__()
        self.update(iterable, **kwds)

    def __missing__(self, key):
        return 0

    def total(self):
        return sum(self.values())

    def most_common(self, n=None):
        if n is None:
            return sorted(self.items(), key=_itemgetter1, reverse=True)
        return _heapq.nlargest(n, self.items(), key=_itemgetter1)

    def elements(self):
        return _chain.from_iterable(_starmap(_repeat, self.items()))

    @classmethod
    def fromkeys(cls, iterable, v=None):
        raise NotImplementedError('Counter.fromkeys() is undefined.  Use Counter(iterable) instead.')

    def update(self, iterable=None, /, **kwds):
        if iterable is not None:
            if isinstance(iterable, dict):
                if self:
                    self_get = self.get
                    for elem, count in iterable.items():
                        self[elem] = count + self_get(elem, 0)
                else:
                    dict.update(self, iterable)
            else:
                _count_elements(self, iterable)
        if kwds:
            self.update(kwds)

    def subtract(self, iterable=None, /, **kwds):
        if iterable is not None:
            self_get = self.get
            if isinstance(iterable, dict):
                for elem, count in iterable.items():
                    self[elem] = self_get(elem, 0) - count
            else:
                for elem in iterable:
                    self[elem] = self_get(elem, 0) - 1
        if kwds:
            self.subtract(kwds)

    def copy(self):
        return self.__class__(self)

    def __delitem__(self, elem):
        if elem in self:
            super().__delitem__(elem)

    def __repr__(self):
        if not self:
            return f'{self.__class__.__name__}()'
        try:
            d = dict(self.most_common())
        except TypeError:
            d = dict(self)
        return f'{self.__class__.__name__}({d!r})'

    def __eq__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        return all(self[e] == other[e] for c in (self, other) for e in c)

    def __ne__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        return not self == other

    def __le__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        return all(self[e] <= other[e] for c in (self, other) for e in c)

    def __lt__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        return self <= other and self != other

    def __ge__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        return all(self[e] >= other[e] for c in (self, other) for e in c)

    def __gt__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        return self >= other and self != other

    def __add__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        result = Counter()
        for elem, count in self.items():
            newcount = count + other[elem]
            if newcount > 0:
                result[elem] = newcount
        for elem, count in other.items():
            if elem not in self and count > 0:
                result[elem] = count
        return result

    def __sub__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        result = Counter()
        for elem, count in self.items():
            newcount = count - other[elem]
            if newcount > 0:
                result[elem] = newcount
        for elem, count in other.items():
            if elem not in self and count < 0:
                result[elem] = 0 - count
        return result

    def __or__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        result = Counter()
        for elem, count in self.items():
            other_count = other[elem]
            newcount = other_count if count < other_count else count
            if newcount > 0:
                result[elem] = newcount
        for elem, count in other.items():
            if elem not in self and count > 0:
                result[elem] = count
        return result

    def __and__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        result = Counter()
        for elem, count in self.items():
            other_count = other[elem]
            newcount = count if count < other_count else other_count
            if newcount > 0:
                result[elem] = newcount
        return result

    def __pos__(self):
        result = Counter()
        for elem, count in self.items():
            if count > 0:
                result[elem] = count
        return result

    def __neg__(self):
        result = Counter()
        for elem, count in self.items():
            if count < 0:
                result[elem] = 0 - count
        return result

    def _keep_positive(self):
        nonpositive = [elem for elem, count in self.items() if not count > 0]
        for elem in nonpositive:
            del self[elem]
        return self

    def __iadd__(self, other):
        for elem, count in other.items():
            self[elem] += count
        return self._keep_positive()

    def __isub__(self, other):
        for elem, count in other.items():
            self[elem] -= count
        return self._keep_positive()

    def __ior__(self, other):
        for elem, other_count in other.items():
            count = self[elem]
            if other_count > count:
                self[elem] = other_count
        return self._keep_positive()

    def __iand__(self, other):
        for elem, count in list(self.items()):
            other_count = other[elem]
            if other_count < count:
                self[elem] = other_count
        return self._keep_positive()


class ChainMap(_MutableMapping):
    def __init__(self, *maps):
        self.maps = list(maps) or [{}]

    def __missing__(self, key):
        raise KeyError(key)

    def __getitem__(self, key):
        for mapping in self.maps:
            if key in mapping:
                return mapping[key]
        return self.__missing__(key)

    def get(self, key, default=None):
        return self[key] if key in self else default

    def __len__(self):
        return len(set().union(*self.maps))

    def __iter__(self):
        d = {}
        for mapping in reversed(self.maps):
            for k in mapping:
                d[k] = None
        return iter(d)

    def __contains__(self, key):
        return any(key in m for m in self.maps)

    def __bool__(self):
        return any(self.maps)

    def __repr__(self):
        inner = ', '.join(map(repr, self.maps))
        return f'{self.__class__.__name__}({inner})'

    def keys(self):
        return list(self)

    def items(self):
        return [(k, self[k]) for k in self]

    def values(self):
        return [self[k] for k in self]

    def copy(self):
        return self.__class__(self.maps[0].copy(), *self.maps[1:])

    __copy__ = copy

    @classmethod
    def fromkeys(cls, iterable, value=None, /):
        return cls(dict.fromkeys(iterable, value))

    def __ior__(self, other):
        self.maps[0].update(other)
        return self

    def __or__(self, other):
        if not isinstance(other, _Mapping):
            return NotImplemented
        m = self.copy()
        m.maps[0].update(other)
        return m

    def __ror__(self, other):
        if not isinstance(other, _Mapping):
            return NotImplemented
        m = dict(other)
        for child in reversed(self.maps):
            m.update(child)
        return self.__class__(m)

    def new_child(self, m=None, **kwargs):
        if m is None:
            m = kwargs
        elif kwargs:
            m.update(kwargs)
        return self.__class__(m, *self.maps)

    @property
    def parents(self):
        return self.__class__(*self.maps[1:])

    def __setitem__(self, key, value):
        self.maps[0][key] = value

    def __delitem__(self, key):
        try:
            del self.maps[0][key]
        except KeyError:
            raise KeyError(f'Key not found in the first mapping: {key!r}')

    def popitem(self):
        try:
            return self.maps[0].popitem()
        except KeyError:
            raise KeyError('No keys found in the first mapping.')

    def pop(self, key, *args):
        try:
            return self.maps[0].pop(key, *args)
        except KeyError:
            raise KeyError(f'Key not found in the first mapping: {key!r}')

    def clear(self):
        self.maps[0].clear()


class UserDict(_MutableMapping):
    def __init__(self, dict=None, /, **kwargs):
        self.data = {}
        if dict is not None:
            self.update(dict)
        if kwargs:
            self.update(kwargs)

    def __len__(self):
        return len(self.data)

    def __getitem__(self, key):
        if key in self.data:
            return self.data[key]
        if hasattr(self.__class__, '__missing__'):
            return self.__class__.__missing__(self, key)
        raise KeyError(key)

    def __setitem__(self, key, item):
        self.data[key] = item

    def __delitem__(self, key):
        del self.data[key]

    def __iter__(self):
        return iter(self.data)

    def __contains__(self, key):
        return key in self.data

    def __repr__(self):
        return repr(self.data)

    def keys(self):
        return self.data.keys()

    def items(self):
        return [(k, self[k]) for k in self.data]

    def values(self):
        return [self[k] for k in self.data]

    def copy(self):
        c = self.__class__()
        c.data = self.data.copy()
        return c


class UserList(list):
    def __init__(self, initlist=None):
        super().__init__(initlist if initlist is not None else [])

    @property
    def data(self):
        return list(self)


class UserString(str.__class__ if False else object):
    def __init__(self, seq):
        self.data = str(seq)

    def __str__(self):
        return self.data

    def __repr__(self):
        return repr(self.data)

    def __len__(self):
        return len(self.data)

    def __eq__(self, other):
        return self.data == (other.data if isinstance(other, UserString) else other)

    def __hash__(self):
        return hash(self.data)

    def __getattr__(self, name):
        return getattr(self.data, name)
`;
PY_SRC.functools = String.raw`
from _functools import reduce, partial, cmp_to_key, lru_cache, cache

WRAPPER_ASSIGNMENTS = ('__module__', '__name__', '__qualname__', '__doc__')
WRAPPER_UPDATES = ('__dict__',)

def update_wrapper(wrapper, wrapped, assigned=WRAPPER_ASSIGNMENTS, updated=WRAPPER_UPDATES):
    for attr in assigned:
        try:
            value = getattr(wrapped, attr)
        except AttributeError:
            pass
        else:
            try:
                setattr(wrapper, attr, value)
            except (AttributeError, TypeError):
                pass
    for attr in updated:
        for k, v in getattr(wrapped, attr, {}).items():
            try:
                setattr(wrapper, k, v)
            except (AttributeError, TypeError):
                pass
    try:
        wrapper.__wrapped__ = wrapped
    except (AttributeError, TypeError):
        pass
    return wrapper

def wraps(wrapped, assigned=WRAPPER_ASSIGNMENTS, updated=WRAPPER_UPDATES):
    return partial(update_wrapper, wrapped=wrapped, assigned=assigned, updated=updated)

def _gt_from_lt(self, other):
    op_result = type(self).__lt__(self, other)
    if op_result is NotImplemented:
        return op_result
    return not op_result and self != other

def _le_from_lt(self, other):
    op_result = type(self).__lt__(self, other)
    if op_result is NotImplemented:
        return op_result
    return op_result or self == other

def _ge_from_lt(self, other):
    op_result = type(self).__lt__(self, other)
    if op_result is NotImplemented:
        return op_result
    return not op_result

def _ge_from_le(self, other):
    op_result = type(self).__le__(self, other)
    if op_result is NotImplemented:
        return op_result
    return not op_result or self == other

def _lt_from_le(self, other):
    op_result = type(self).__le__(self, other)
    if op_result is NotImplemented:
        return op_result
    return op_result and self != other

def _gt_from_le(self, other):
    op_result = type(self).__le__(self, other)
    if op_result is NotImplemented:
        return op_result
    return not op_result

def _lt_from_gt(self, other):
    op_result = type(self).__gt__(self, other)
    if op_result is NotImplemented:
        return op_result
    return not op_result and self != other

def _ge_from_gt(self, other):
    op_result = type(self).__gt__(self, other)
    if op_result is NotImplemented:
        return op_result
    return op_result or self == other

def _le_from_gt(self, other):
    op_result = type(self).__gt__(self, other)
    if op_result is NotImplemented:
        return op_result
    return not op_result

def _le_from_ge(self, other):
    op_result = type(self).__ge__(self, other)
    if op_result is NotImplemented:
        return op_result
    return not op_result or self == other

def _gt_from_ge(self, other):
    op_result = type(self).__ge__(self, other)
    if op_result is NotImplemented:
        return op_result
    return op_result and self != other

def _lt_from_ge(self, other):
    op_result = type(self).__ge__(self, other)
    if op_result is NotImplemented:
        return op_result
    return not op_result

_convert = {
    '__lt__': [('__gt__', _gt_from_lt), ('__le__', _le_from_lt), ('__ge__', _ge_from_lt)],
    '__le__': [('__ge__', _ge_from_le), ('__lt__', _lt_from_le), ('__gt__', _gt_from_le)],
    '__gt__': [('__lt__', _lt_from_gt), ('__ge__', _ge_from_gt), ('__le__', _le_from_gt)],
    '__ge__': [('__le__', _le_from_ge), ('__gt__', _gt_from_ge), ('__lt__', _lt_from_ge)],
}

def total_ordering(cls):
    roots = {op for op in _convert if getattr(cls, op, None) is not getattr(object, op, None)}
    if not roots:
        raise ValueError('must define at least one ordering operation: < > <= >=')
    root = max(roots)
    for opname, opfunc in _convert[root]:
        if opname not in roots:
            setattr(cls, opname, opfunc)
    return cls

class cached_property:
    def __init__(self, func):
        self.func = func
        self.attrname = None
        self.__doc__ = func.__doc__

    def __set_name__(self, owner, name):
        if self.attrname is None:
            self.attrname = name

    def __get__(self, instance, owner=None):
        if instance is None:
            return self
        if self.attrname is None:
            raise TypeError('Cannot use cached_property instance without calling __set_name__ on it.')
        val = self.func(instance)
        instance.__dict__[self.attrname] = val
        return val

def singledispatch(func):
    registry = {}

    def dispatch(cls):
        for c in cls.__mro__:
            if c in registry:
                return registry[c]
        return func

    def register(cls, func=None):
        if func is None:
            if isinstance(cls, type):
                return lambda f: register(cls, f)
            ann = {k: v for k, v in getattr(cls, '__annotations__', {}).items() if k != 'return'}
            if not ann:
                raise TypeError(f'Invalid first argument to \`register()\`: {cls!r}. Use either \`@register(some_class)\` or plain \`@register\` on an annotated function.')
            func = cls
            cls = next(iter(ann.values()))
        if not isinstance(cls, type) and hasattr(cls, '__args__'):
            for c in cls.__args__:
                registry[c] = func
        else:
            registry[cls] = func
        return func

    def wrapper(*args, **kw):
        if not args:
            raise TypeError(f'{funcname} requires at least 1 positional argument')
        return dispatch(args[0].__class__)(*args, **kw)

    funcname = getattr(func, '__name__', 'singledispatch function')
    registry[object] = func
    wrapper.register = register
    wrapper.dispatch = dispatch
    wrapper.registry = registry
    update_wrapper(wrapper, func)
    return wrapper

class partialmethod:
    def __init__(self, func, /, *args, **keywords):
        self.func = func
        self.args = args
        self.keywords = keywords

    def __get__(self, obj, cls=None):
        if obj is None:
            return self
        return partial(self.func, obj, *self.args, **self.keywords)
`;
PY_SRC.abc = String.raw`
def abstractmethod(funcobj):
    funcobj.__isabstractmethod__ = True
    return funcobj

class abstractproperty(property):
    __isabstractmethod__ = True

def abstractclassmethod(callable):
    callable.__isabstractmethod__ = True
    return classmethod(callable)

def abstractstaticmethod(callable):
    callable.__isabstractmethod__ = True
    return staticmethod(callable)

class ABCMeta(type):
    def __new__(mcls, name, bases, namespace, /, **kwargs):
        cls = super().__new__(mcls, name, bases, namespace, **kwargs)
        abstracts = {key for key, value in namespace.items() if getattr(value, '__isabstractmethod__', False)}
        for base in bases:
            for key in getattr(base, '__abstractmethods__', set()):
                value = getattr(cls, key, None)
                if getattr(value, '__isabstractmethod__', False):
                    abstracts.add(key)
        cls.__abstractmethods__ = frozenset(abstracts)
        cls._abc_registry = []
        return cls

    def register(cls, subclass):
        cls._abc_registry.append(subclass)
        return subclass

    def __instancecheck__(cls, instance):
        return cls.__subclasscheck__(type(instance))

    def __subclasscheck__(cls, subclass):
        if type.__subclasscheck__(cls, subclass):
            return True
        hook = cls.__subclasshook__(subclass)
        if hook is not NotImplemented:
            return bool(hook)
        for r in cls._abc_registry:
            if issubclass(subclass, r):
                return True
        for scls in cls.__subclasses__():
            if issubclass(subclass, scls):
                return True
        return False

class ABC(metaclass=ABCMeta):
    __slots__ = ()

def get_cache_token():
    return 0

def update_abstractmethods(cls):
    return cls
`;
PY_SRC.dataclasses = String.raw`
import copy as _copy

__all__ = ['dataclass', 'field', 'Field', 'FrozenInstanceError', 'InitVar', 'KW_ONLY', 'MISSING',
           'fields', 'asdict', 'astuple', 'make_dataclass', 'replace', 'is_dataclass']

class _MISSING_TYPE:
    def __repr__(self):
        return 'MISSING'
MISSING = _MISSING_TYPE()

class _HAS_DEFAULT_FACTORY_CLASS:
    def __repr__(self):
        return '<factory>'
_HAS_DEFAULT_FACTORY = _HAS_DEFAULT_FACTORY_CLASS()

class _KW_ONLY_TYPE:
    def __repr__(self):
        return 'KW_ONLY'
KW_ONLY = _KW_ONLY_TYPE()

class FrozenInstanceError(AttributeError):
    pass

class InitVar:
    def __init__(self, type):
        self.type = type

    def __repr__(self):
        return f'dataclasses.InitVar[{self.type!r}]'

    def __class_getitem__(cls, type):
        return InitVar(type)

class Field:
    def __init__(self, default, default_factory, init, repr, hash, compare, metadata, kw_only, doc):
        self.name = None
        self.type = None
        self.default = default
        self.default_factory = default_factory
        self.init = init
        self.repr = repr
        self.hash = hash
        self.compare = compare
        self.metadata = {} if metadata is None else metadata
        self.kw_only = kw_only
        self.doc = doc
        self._field_type = 'field'

    def __repr__(self):
        return (f'Field(name={self.name!r},type={self.type!r},default={self.default!r},'
                f'default_factory={self.default_factory!r},init={self.init!r},repr={self.repr!r},'
                f'hash={self.hash!r},compare={self.compare!r},metadata={self.metadata!r},'
                f'kw_only={self.kw_only!r},doc={self.doc!r},_field_type={self._field_type})')

    def __set_name__(self, owner, name):
        pass

def field(*, default=MISSING, default_factory=MISSING, init=True, repr=True,
          hash=None, compare=True, metadata=None, kw_only=MISSING, doc=None):
    if default is not MISSING and default_factory is not MISSING:
        raise ValueError('cannot specify both default and default_factory')
    return Field(default, default_factory, init, repr, hash, compare, metadata, kw_only, doc)

def fields(class_or_instance):
    try:
        fs = class_or_instance.__dataclass_fields__
    except AttributeError:
        raise TypeError('must be called with a dataclass type or instance') from None
    return tuple(f for f in fs.values() if f._field_type == 'field')

def is_dataclass(obj):
    cls = obj if isinstance(obj, type) else type(obj)
    return hasattr(cls, '__dataclass_fields__')

def _is_dataclass_instance(obj):
    return hasattr(type(obj), '__dataclass_fields__')

def asdict(obj, *, dict_factory=dict):
    if not _is_dataclass_instance(obj):
        raise TypeError('asdict() should be called on dataclass instances')
    return _asdict_inner(obj, dict_factory)

def _asdict_inner(obj, dict_factory):
    if _is_dataclass_instance(obj):
        return dict_factory([(f.name, _asdict_inner(getattr(obj, f.name), dict_factory)) for f in fields(obj)])
    if isinstance(obj, tuple) and hasattr(obj, '_fields'):
        return type(obj)(*[_asdict_inner(v, dict_factory) for v in obj])
    if isinstance(obj, (list, tuple)):
        return type(obj)(_asdict_inner(v, dict_factory) for v in obj)
    if isinstance(obj, dict):
        if hasattr(type(obj), 'default_factory'):
            result = type(obj)(obj.default_factory)
            for k, v in obj.items():
                result[_asdict_inner(k, dict_factory)] = _asdict_inner(v, dict_factory)
            return result
        return type(obj)((_asdict_inner(k, dict_factory), _asdict_inner(v, dict_factory)) for k, v in obj.items())
    return _copy.deepcopy(obj)

def astuple(obj, *, tuple_factory=tuple):
    if not _is_dataclass_instance(obj):
        raise TypeError('astuple() should be called on dataclass instances')
    return _astuple_inner(obj, tuple_factory)

def _astuple_inner(obj, tuple_factory):
    if _is_dataclass_instance(obj):
        return tuple_factory([_astuple_inner(getattr(obj, f.name), tuple_factory) for f in fields(obj)])
    if isinstance(obj, tuple) and hasattr(obj, '_fields'):
        return type(obj)(*[_astuple_inner(v, tuple_factory) for v in obj])
    if isinstance(obj, (list, tuple)):
        return type(obj)(_astuple_inner(v, tuple_factory) for v in obj)
    if isinstance(obj, dict):
        return type(obj)((_astuple_inner(k, tuple_factory), _astuple_inner(v, tuple_factory)) for k, v in obj.items())
    return _copy.deepcopy(obj)

def replace(obj, /, **changes):
    if not _is_dataclass_instance(obj):
        raise TypeError('replace() should be called on dataclass instances')
    for f in obj.__dataclass_fields__.values():
        if f._field_type == 'classvar':
            continue
        if not f.init:
            if f.name in changes:
                raise TypeError(f'field {f.name} is declared with init=False, it cannot be specified with replace()')
            continue
        if f.name not in changes:
            if f._field_type == 'initvar' and f.default is MISSING:
                raise TypeError(f'InitVar {f.name!r} must be specified with replace()')
            changes[f.name] = getattr(obj, f.name)
    return obj.__class__(**changes)

def _is_classvar(tp):
    if isinstance(tp, str):
        return tp.startswith('ClassVar') or tp.startswith('typing.ClassVar')
    return repr(tp).startswith('typing.ClassVar')

def _is_initvar(tp):
    if isinstance(tp, str):
        return tp.startswith('InitVar') or tp.startswith('dataclasses.InitVar')
    return isinstance(tp, InitVar) or tp is InitVar

def _make_init(cls, flds, frozen, has_post_init):
    std = [f for f in flds if f.init and not f.kw_only]
    kwo = [f for f in flds if f.init and f.kw_only]
    seen_default = None
    for f in std:
        if f.default is MISSING and f.default_factory is MISSING:
            if seen_default is not None:
                raise TypeError(f'non-default argument {f.name!r} follows default argument {seen_default.name!r}')
        else:
            seen_default = f
    g = {'__dataclass_MISSING__': MISSING, '__dataclass_HAS_DEFAULT_FACTORY__': _HAS_DEFAULT_FACTORY,
         '__dataclass_builtins_object__': object}
    def param(f):
        if f.default is not MISSING:
            g[f'__dataclass_dflt_{f.name}__'] = f.default
            return f'{f.name}=__dataclass_dflt_{f.name}__'
        if f.default_factory is not MISSING:
            return f'{f.name}=__dataclass_HAS_DEFAULT_FACTORY__'
        return f.name
    params = ['self'] + [param(f) for f in std]
    if kwo:
        params += ['*'] + [param(f) for f in kwo]
    body = []
    for f in flds:
        if f._field_type == 'initvar':
            continue
        if f.default_factory is not MISSING:
            g[f'__dataclass_dflt_factory_{f.name}__'] = f.default_factory
            if f.init:
                value = f'__dataclass_dflt_factory_{f.name}__() if {f.name} is __dataclass_HAS_DEFAULT_FACTORY__ else {f.name}'
            else:
                value = f'__dataclass_dflt_factory_{f.name}__()'
        elif f.init:
            value = f.name
        elif f.default is not MISSING:
            g[f'__dataclass_dflt_{f.name}__'] = f.default
            value = f'__dataclass_dflt_{f.name}__'
        else:
            continue
        if frozen:
            body.append(f'    __dataclass_builtins_object__.__setattr__(self, {f.name!r}, {value})')
        else:
            body.append(f'    self.{f.name} = {value}')
    if has_post_init:
        initvars = ', '.join(f.name for f in flds if f._field_type == 'initvar')
        body.append(f'    self.__post_init__({initvars})')
    if not body:
        body = ['    pass']
    src = 'def __init__(' + ', '.join(params) + '):\n' + '\n'.join(body) + '\n'
    loc = {}
    exec(src, g, loc)
    fn = loc['__init__']
    fn.__qualname__ = f'{cls.__qualname__}.__init__'
    return fn

def _set_new_attribute(cls, name, value):
    if name in cls.__dict__:
        return True
    setattr(cls, name, value)
    return False

def _tuple_str(obj, names):
    return tuple(getattr(obj, n) for n in names)

class _DataclassParams:
    def __init__(self, **flags):
        self.__dict__.update(flags)

    def __repr__(self):
        return '_DataclassParams(' + ','.join([f'{k}={v!r}' for k, v in self.__dict__.items()]) + ')'

def _process_class(cls, init, repr, eq, order, unsafe_hash, frozen, match_args, kw_only, slots):
    all_fields = {}
    for b in cls.__mro__[-1:0:-1]:
        base_fields = getattr(b, '__dataclass_fields__', None)
        if base_fields is not None:
            for f in base_fields.values():
                all_fields[f.name] = f
    own = cls.__dict__
    ann = cls.__annotations__ if '__annotations__' not in own else own['__annotations__']
    kw_only_now = kw_only
    for name, tp in ann.items():
        if tp is KW_ONLY or (isinstance(tp, str) and tp in ('KW_ONLY', 'dataclasses.KW_ONLY')):
            kw_only_now = True
            continue
        default = own.get(name, MISSING)
        if isinstance(default, Field):
            f = default
        else:
            f = field(default=default)
        f.name = name
        f.type = tp
        if _is_classvar(tp):
            f._field_type = 'classvar'
        elif _is_initvar(tp):
            f._field_type = 'initvar'
        if f.kw_only is MISSING:
            f.kw_only = kw_only_now
        if f._field_type == 'field' and f.default is not MISSING and f.default.__class__.__hash__ is None:
            raise ValueError(f'mutable default {type(f.default)} for field {f.name} is not allowed: use default_factory')
        all_fields[name] = f
        if isinstance(default, Field):
            if f.default is MISSING:
                try:
                    delattr(cls, name)
                except AttributeError:
                    pass
            else:
                setattr(cls, name, f.default)
    for name, value in own.items():
        if isinstance(value, Field) and name not in ann:
            raise TypeError(f'{name!r} is a field but has no type annotation')
    cls.__dataclass_fields__ = all_fields
    cls.__dataclass_params__ = _DataclassParams(init=init, repr=repr, eq=eq, order=order, unsafe_hash=unsafe_hash, frozen=frozen,
                                                match_args=match_args, kw_only=kw_only, slots=slots, weakref_slot=False)
    flds = [f for f in all_fields.values() if f._field_type in ('field', 'initvar')]
    real = [f for f in all_fields.values() if f._field_type == 'field']
    has_post_init = hasattr(cls, '__post_init__')
    class_hash = own.get('__hash__', MISSING)
    has_explicit_hash = not (class_hash is MISSING or (class_hash is None and '__eq__' in own))
    if init:
        _set_new_attribute(cls, '__init__', _make_init(cls, flds, frozen, has_post_init))
    if repr:
        names = [f.name for f in real if f.repr]
        def __repr__(self):
            return self.__class__.__qualname__ + '(' + ', '.join([f'{n}={getattr(self, n)!r}' for n in names]) + ')'
        __repr__.__qualname__ = f'{cls.__qualname__}.__repr__'
        _set_new_attribute(cls, '__repr__', __repr__)
    cmp_names = [f.name for f in real if f.compare]
    if eq:
        def __eq__(self, other):
            if self is other:
                return True
            if other.__class__ is self.__class__:
                return _tuple_str(self, cmp_names) == _tuple_str(other, cmp_names)
            return NotImplemented
        __eq__.__qualname__ = f'{cls.__qualname__}.__eq__'
        _set_new_attribute(cls, '__eq__', __eq__)
    if order:
        def _make_cmp(op):
            def cmp(self, other):
                if other.__class__ is self.__class__:
                    a = _tuple_str(self, cmp_names)
                    b = _tuple_str(other, cmp_names)
                    if op == '<':
                        return a < b
                    if op == '<=':
                        return a <= b
                    if op == '>':
                        return a > b
                    return a >= b
                return NotImplemented
            return cmp
        for name, op in (('__lt__', '<'), ('__le__', '<='), ('__gt__', '>'), ('__ge__', '>=')):
            if _set_new_attribute(cls, name, _make_cmp(op)):
                raise TypeError(f'Cannot overwrite attribute {name} in class {cls.__name__}. Consider using functools.total_ordering')
    if frozen:
        field_names = set(f.name for f in real)
        def __setattr__(self, name, value):
            if type(self) is cls or name in field_names:
                raise FrozenInstanceError(f'cannot assign to field {name!r}')
            super(cls, self).__setattr__(name, value)
        def __delattr__(self, name):
            if type(self) is cls or name in field_names:
                raise FrozenInstanceError(f'cannot delete field {name!r}')
            super(cls, self).__delattr__(name)
        _set_new_attribute(cls, '__setattr__', __setattr__)
        _set_new_attribute(cls, '__delattr__', __delattr__)
    hash_names = [f.name for f in real if (f.compare if f.hash is None else f.hash)]
    def __hash__(self):
        return hash(_tuple_str(self, hash_names))
    if unsafe_hash:
        if has_explicit_hash:
            raise TypeError(f'Cannot overwrite attribute __hash__ in class {cls.__name__}')
        cls.__hash__ = __hash__
    elif eq and frozen:
        if not has_explicit_hash:
            cls.__hash__ = __hash__
    elif eq and not frozen:
        if not has_explicit_hash:
            cls.__hash__ = None
    if match_args:
        _set_new_attribute(cls, '__match_args__', tuple(f.name for f in flds if f.init and not f.kw_only))
    return cls

def dataclass(cls=None, /, *, init=True, repr=True, eq=True, order=False, unsafe_hash=False, frozen=False,
              match_args=True, kw_only=False, slots=False, weakref_slot=False):
    def wrap(cls):
        return _process_class(cls, init, repr, eq, order, unsafe_hash, frozen, match_args, kw_only, slots)
    if cls is None:
        return wrap
    return wrap(cls)

def make_dataclass(cls_name, fields, *, bases=(), namespace=None, **kwargs):
    ns = dict(namespace or {})
    anns = {}
    for item in fields:
        if isinstance(item, str):
            anns[item] = 'typing.Any'
        elif len(item) == 2:
            anns[item[0]] = item[1]
        else:
            anns[item[0]] = item[1]
            ns[item[0]] = item[2]
    cls = type(cls_name, bases, ns)
    cls.__dataclass_annotations__ = anns
    return dataclass(cls, **kwargs)
`;
PY_SRC.enum = String.raw`
__all__ = ['EnumType', 'EnumMeta', 'EnumDict', 'Enum', 'IntEnum', 'StrEnum', 'Flag', 'IntFlag', 'ReprEnum', 'auto', 'unique', 'property', 'verify', 'member', 'nonmember',
           'FlagBoundary', 'STRICT', 'CONFORM', 'EJECT', 'KEEP', 'global_flag_repr', 'global_enum_repr', 'global_str', 'global_enum',
           'EnumCheck', 'CONTINUOUS', 'NAMED_FLAGS', 'UNIQUE', 'pickle_by_global_name', 'pickle_by_enum_name']

from types import MappingProxyType as _MappingProxy

_bin = bin
_property = property
class _Nothing:
    def __repr__(self):
        return '_auto_null'

_auto_null = _Nothing()
Enum = Flag = ReprEnum = None
STRICT = CONFORM = EJECT = KEEP = None

class auto:
    def __init__(self, value=_auto_null):
        self.value = value

    def __repr__(self):
        return 'auto(%r)' % (self.value,)

class member:
    def __init__(self, value):
        self.value = value

class nonmember:
    def __init__(self, value):
        self.value = value

def _is_dunder(name):
    return len(name) > 4 and name[:2] == name[-2:] == '__' and name[2] != '_' and name[-3] != '_'

def _is_sunder(name):
    return len(name) > 2 and name[0] == name[-1] == '_' and name[1] != '_' and name[-2] != '_'

def _is_private(cls_name, name):
    return name.startswith('_' + cls_name.lstrip('_') + '__') and not name.endswith('__')

def _is_descriptor(obj):
    return hasattr(obj, '__get__') or hasattr(obj, '__set__') or hasattr(obj, '__delete__')

def _is_inner_class(cls_name, obj):
    return isinstance(obj, type) and ('.' + obj.__qualname__).endswith('.' + cls_name + '.' + obj.__name__)

def _is_single_bit(num):
    return num > 0 and num & (num - 1) == 0

def _bits(num, width):
    # as bin(), with the sign in front: '0b0 1010' for 10, '0b1 0101' for ~10
    n = num.bit_length()
    sign = '1' if num < 0 else '0'
    return '0b%s %s' % (sign, _bin(num & (1 << n) - 1 | 1 << n)[3:].rjust(width, sign))

def _value_text(data_type):
    # how the value is shown in the text of a member: of a dataclass only its fields
    params = data_type.__dict__.get('__dataclass_params__') if data_type is not object else None
    if params is not None and params.repr:
        return lambda value: ', '.join('%s=%r' % (f.name, getattr(value, f.name)) for f in value.__dataclass_fields__.values() if f.repr)
    return None if data_type is object else data_type.__repr__

def _fixed(name):
    def change(self, *value):
        raise AttributeError("<enum 'Enum'> cannot %s attribute %r" % ('set' if value else 'delete', name))
    return change

class EnumDict(dict):
    # The names of the class body. An auto() gets its value at once, so the body can go on with it: RW = R | W.
    def __init__(self, cls_name=None):
        super().__init__()
        self._cls_name = cls_name
        self._members = {}
        self._last_values = []
        self._ignore = []
        self._next_value = None

    def __setitem__(self, key, value):
        if self._cls_name is not None and _is_private(self._cls_name, key):
            pass
        elif _is_sunder(key):
            if key == '_generate_next_value_':
                self._next_value = value.__func__ if isinstance(value, staticmethod) else value
            elif key == '_ignore_':
                self._ignore = value = value.replace(',', ' ').split() if isinstance(value, str) else list(value)
            elif key not in ('_order_', '_missing_', '_numeric_repr_', '_iter_member_', '_iter_member_by_value_', '_iter_member_by_def_', '_add_alias_', '_add_value_alias_'):
                raise ValueError('_sunder_ names, such as %r, are reserved for future Enum use' % (key,))
        elif _is_dunder(key):
            if key == '__order__':
                key = '_order_'
        elif key in self._members:
            raise TypeError('%r already defined as %r' % (key, self[key]))
        elif key in self._ignore:
            pass
        elif isinstance(value, nonmember):
            value = value.value
        elif _is_descriptor(value) or self._cls_name is not None and _is_inner_class(self._cls_name, value):
            pass
        else:
            if key in self:
                raise TypeError('%r already defined as %r' % (key, self[key]))
            if isinstance(value, member):
                value = value.value
            if isinstance(value, auto):
                value = self._auto(key, value)
            elif isinstance(value, tuple) and any(isinstance(v, auto) for v in value):
                items = [self._auto(key, v) if isinstance(v, auto) else v for v in value]
                value = type(value)(*items) if hasattr(value, '_fields') else type(value)(items)
            else:
                self._last_values.append(value)
            self._members[key] = None
        super().__setitem__(key, value)

    def _auto(self, key, value):
        if value.value is _auto_null:
            value.value = self._next_value(key, 1, len(self._members), self._last_values[:])
        self._last_values.append(value.value)
        return value.value

    @_property
    def member_names(self):
        return list(self._members)

class EnumType(type):
    @classmethod
    def __prepare__(metacls, cls, bases, **kwds):
        names = EnumDict(cls)
        for base in bases:
            if isinstance(base, EnumType) and base._member_names_:
                raise TypeError('<enum %r> cannot extend %r' % (cls, base))
        first_enum = metacls._get_mixins_(cls, bases)[1]
        if first_enum is not None:
            names['_generate_next_value_'] = first_enum._generate_next_value_
        return names

    def __new__(metacls, cls, bases, classdict, *, boundary=None, _simple=False, **kwds):
        for name in classdict.get('_ignore_', []):
            classdict.pop(name, None)
        classdict.pop('_ignore_', None)
        names = list(classdict._members)
        if 'mro' in names:
            raise ValueError("invalid enum member name(s) 'mro'")
        classdict.pop('_order_', None)
        members = [(name, classdict.pop(name)) for name in names if name in classdict]
        next_value = classdict.get('_generate_next_value_')
        if next_value is not None and not isinstance(next_value, staticmethod):
            dict.__setitem__(classdict, '_generate_next_value_', staticmethod(next_value))
        member_type, first_enum = metacls._get_mixins_(cls, bases)
        new_member, save_new, use_args = metacls._find_new_(classdict, member_type, first_enum)
        own = set(classdict)
        enum_class = super().__new__(metacls, cls, bases, classdict, **kwds)
        put = lambda name, value: type.__setattr__(enum_class, name, value)
        put('_member_names_', [])
        put('_member_map_', {})
        put('_value2member_map_', {})
        put('_unhashable_values_', [])
        put('_member_type_', member_type)
        put('_use_args_', use_args)
        put('_new_member_', staticmethod(new_member))
        put('_value_repr_', _value_text(member_type))
        put('_boundary_', boundary or getattr(first_enum, '_boundary_', None))
        put('_flag_mask_', 0)
        put('_singles_mask_', 0)
        put('_all_bits_', 0)
        put('_inverted_', None)
        if ReprEnum is not None and ReprEnum in bases:
            if member_type is object:
                raise TypeError('ReprEnum subclasses must be mixed with a data type (i.e. int, str, float, etc.)')
            if '__format__' not in own:
                put('__format__', lambda self, spec: member_type.__format__(self, spec))
                own.add('__format__')
            if '__str__' not in own:
                text = member_type.__repr__ if member_type.__str__ is object.__str__ else member_type.__str__
                put('__str__', lambda self: text(self))
                own.add('__str__')
        if first_enum is not None:
            # the text of a member comes from the enum, not from its data type
            for name in ('__repr__', '__str__', '__format__', '__reduce_ex__'):
                if name not in own and getattr(enum_class, name) in (getattr(member_type, name), getattr(object, name)):
                    put(name, getattr(first_enum, name))
        flag = Flag is not None and issubclass(enum_class, Flag)
        if flag:
            for name in ('__or__', '__and__', '__xor__', '__ror__', '__rand__', '__rxor__', '__invert__'):
                if name not in own:
                    put(name, getattr(Flag, name))
        if Enum is not None:
            if save_new:
                put('__new_member__', staticmethod(enum_class.__new__))
            put('__new__', staticmethod(Enum.__new__))
        for name, value in members:
            enum_class._make_(name, value, flag)
        if flag:
            put('_all_bits_', 2 ** enum_class._flag_mask_.bit_length() - 1)
        return enum_class

    def __init__(cls, *args, **kwds):
        pass

    def _make_(cls, name, value, flag):
        args = value if isinstance(value, tuple) else (value,)
        if cls._member_type_ is tuple:
            args = (args,)
        obj = cls._new_member_(cls, *args) if cls._use_args_ else cls._new_member_(cls)
        if not hasattr(obj, '_value_'):
            if cls._member_type_ is object:
                obj._value_ = value
            else:
                try:
                    obj._value_ = cls._member_type_(*args)
                except Exception as exc:
                    raise TypeError('_value_ not set in __new__, unable to create it') from exc
        value = obj._value_
        obj._name_ = name
        obj.__objclass__ = cls
        obj.__init__(*args)
        value = obj._value_
        obj._sort_order_ = len(cls._member_names_)
        found = None
        try:
            found = cls._value2member_map_.get(value)
        except TypeError:
            for m in cls._member_map_.values():
                if m._value_ == value:
                    found = m
                    break
        if found is None:
            if not flag:
                cls._member_names_.append(name)
            elif isinstance(value, int) and _is_single_bit(value):
                cls._member_names_.append(name)
                type.__setattr__(cls, '_singles_mask_', cls._singles_mask_ | value)
        else:
            obj = found
        if flag and isinstance(value, int) and value > 0:
            type.__setattr__(cls, '_flag_mask_', cls._flag_mask_ | value)
        cls._member_map_[name] = obj
        try:
            cls._value2member_map_.setdefault(value, obj)
        except TypeError:
            cls._unhashable_values_.append(value)
        type.__setattr__(cls, name, obj)

    @classmethod
    def _get_mixins_(mcls, class_name, bases):
        # the data type (int, str ...) and the enum class that the new class is made from
        if not bases:
            return object, None
        first_enum = bases[-1]
        if Enum is None:
            return object, None
        if not (isinstance(first_enum, EnumType) and issubclass(first_enum, Enum)):
            raise TypeError('new enumerations should be created as ' + '%r' % ('EnumName([mixin_type, ...] [data_type,] enum_type)',))
        data_types = []
        for chain in bases:
            candidate = None
            for base in chain.__mro__:
                if base is object:
                    continue
                if isinstance(base, EnumType):
                    if base._member_type_ is not object:
                        if base._member_type_ not in data_types:
                            data_types.append(base._member_type_)
                        break
                elif '__new__' in base.__dict__ or '__dataclass_fields__' in base.__dict__:
                    if (candidate or base) not in data_types:
                        data_types.append(candidate or base)
                    break
                else:
                    candidate = candidate or base
        if len(data_types) > 1:
            raise TypeError('too many data types for %r: %r' % (class_name, set(data_types)))
        return (data_types[0] if data_types else object), first_enum

    @classmethod
    def _find_new_(mcls, classdict, member_type, first_enum):
        new = classdict.get('__new__')
        save_new = first_enum is not None and new is not None
        if new is None:
            plain = [object.__new__] + ([Enum.__new__] if Enum is not None else [])
            for method in ('__new_member__', '__new__'):
                for possible in (member_type, first_enum):
                    target = getattr(possible, method, None)
                    if new is None and target is not None and target not in plain:
                        new = target
            if new is None:
                new = object.__new__
        elif isinstance(new, staticmethod):
            new = new.__func__
        use_args = first_enum is not None and new is not object.__new__ and not (Enum is not None and new is Enum.__new__)
        return new, save_new, use_args

    def __call__(cls, value, names=_auto_null, *values, module=None, qualname=None, type=None, start=1, boundary=None):
        if cls._member_map_:
            if names is not _auto_null:
                value = (value, names) + values
            return cls.__new__(cls, value)
        if names is _auto_null and type is None:
            raise TypeError(f'{cls} has no members; specify {chr(96)}names=(){chr(96)} if you meant to create a new, empty, enum')
        return cls._create_(value, None if names is _auto_null else names, module=module, qualname=qualname, type=type, start=start, boundary=boundary)

    def _create_(cls, class_name, names, *, module=None, qualname=None, type=None, start=1, boundary=None):
        metacls = cls.__class__
        bases = (cls,) if type is None else (type, cls)
        classdict = metacls.__prepare__(class_name, bases)
        if isinstance(names, str):
            names = names.replace(',', ' ').split()
        if isinstance(names, (tuple, list)) and names and isinstance(names[0], str):
            last_values = []
            pairs = []
            for count, name in enumerate(names):
                value = cls._generate_next_value_(name, start, count, last_values[:])
                last_values.append(value)
                pairs.append((name, value))
            names = pairs
        for item in names or ():
            name, value = (item, names[item]) if isinstance(item, str) else item
            classdict[name] = value
        classdict['__module__'] = module or '__main__'
        classdict['__qualname__'] = qualname or class_name
        return metacls.__new__(metacls, class_name, bases, classdict, boundary=boundary)

    def __iter__(cls):
        return (cls._member_map_[name] for name in cls._member_names_)

    def __reversed__(cls):
        return (cls._member_map_[name] for name in reversed(cls._member_names_))

    def __len__(cls):
        return len(cls._member_names_)

    def __bool__(cls):
        return True

    def __contains__(cls, value):
        if isinstance(value, cls):
            return True
        if Flag is not None and issubclass(cls, Flag):
            try:
                return isinstance(cls._missing_(value), cls)
            except ValueError:
                pass
        try:
            return value in cls._value2member_map_
        except TypeError:
            return value in cls._unhashable_values_

    def __getitem__(cls, name):
        return cls._member_map_[name]

    def __setattr__(cls, name, value):
        if name in cls.__dict__.get('_member_map_', {}):
            raise AttributeError('cannot reassign member %r' % (name,))
        super().__setattr__(name, value)

    def __delattr__(cls, name):
        if name in cls.__dict__.get('_member_map_', {}):
            raise AttributeError('%r cannot delete member %r.' % (cls.__name__, name))
        super().__delattr__(name)

    def __dir__(cls):
        return sorted(['__class__', '__contains__', '__doc__', '__getitem__', '__init_subclass__', '__iter__', '__len__', '__members__', '__module__', '__name__', '__qualname__'] + cls._member_names_)

    def __repr__(cls):
        return '<%s %r>' % ('flag' if Flag is not None and issubclass(cls, Flag) else 'enum', cls.__name__)

    @_property
    def __members__(cls):
        return _MappingProxy(cls._member_map_)

EnumMeta = EnumType

class Enum(metaclass=EnumType):
    def __new__(cls, value):
        # Color(3): only looks the member up, the members themselves are made with their class
        if type(value) is cls:
            return value
        try:
            return cls._value2member_map_[value]
        except KeyError:
            pass
        except TypeError:
            for m in cls._member_map_.values():
                if m._value_ == value:
                    return m
        if not cls._member_map_:
            raise TypeError('%r has no members defined' % cls)
        problem = result = None
        try:
            result = cls._missing_(value)
        except Exception as exc:
            problem = exc
        if problem is None:
            if isinstance(result, cls) or cls._boundary_ is EJECT and EJECT is not None and isinstance(result, int):
                return result
            if result is not None:
                problem = TypeError('error in %s._missing_: returned %r instead of None or a valid member' % (cls.__name__, result))
            else:
                problem = ValueError('%r is not a valid %s' % (value, cls.__qualname__))
        raise problem

    def __init__(self, *args, **kwds):
        pass

    @staticmethod
    def _generate_next_value_(name, start, count, last_values):
        if not last_values:
            return start
        try:
            last_value = sorted(last_values).pop()
        except TypeError:
            raise TypeError('unable to sort non-numeric values') from None
        try:
            return last_value + 1
        except TypeError:
            raise TypeError('unable to increment %r' % (last_value,)) from None

    @classmethod
    def _missing_(cls, value):
        return None

    def __repr__(self):
        return '<%s.%s: %s>' % (self.__class__.__name__, self._name_, (self.__class__._value_repr_ or repr)(self._value_))

    def __str__(self):
        return '%s.%s' % (self.__class__.__name__, self._name_)

    def __format__(self, format_spec):
        return str.__format__(str(self), format_spec)

    def __hash__(self):
        return hash(self._name_)

    def __reduce_ex__(self, proto):
        return self.__class__, (self._value_,)

    def __copy__(self):
        return self

    def __deepcopy__(self, memo):
        return self

    def __dir__(self):
        return ['__class__', '__doc__', '__eq__', '__hash__', '__module__', 'name', 'value']

    name = _property(lambda self: self._name_, _fixed('name'), _fixed('name'))
    value = _property(lambda self: self._value_, _fixed('value'), _fixed('value'))

class ReprEnum(Enum):
    pass

class IntEnum(int, ReprEnum):
    pass

class StrEnum(str, ReprEnum):
    def __new__(cls, *values):
        if len(values) > 3:
            raise TypeError('too many arguments for str(): %r' % (values,))
        if not isinstance(values[0], str) and len(values) == 1:
            raise TypeError('%r is not a string' % (values[0],))
        value = str(*values)
        obj = str.__new__(cls, value)
        obj._value_ = value
        return obj

    @staticmethod
    def _generate_next_value_(name, start, count, last_values):
        return name.lower()

class FlagBoundary(StrEnum):
    STRICT = auto()
    CONFORM = auto()
    EJECT = auto()
    KEEP = auto()

STRICT, CONFORM, EJECT, KEEP = FlagBoundary

class Flag(Enum, boundary=STRICT):
    _numeric_repr_ = repr

    @staticmethod
    def _generate_next_value_(name, start, count, last_values):
        if not count:
            return start if start is not None else 1
        return 2 ** max(last_values).bit_length()

    @classmethod
    def _iter_member_(cls, value):
        return iter([m for m in cls if m._value_ & value])

    @classmethod
    def _missing_(cls, value):
        if not isinstance(value, int):
            raise ValueError('%r is not a valid %s' % (value, cls.__qualname__))
        mask, every, asked = cls._flag_mask_, cls._all_bits_, None
        if not ~every <= value <= every or value & (every ^ mask):
            if cls._boundary_ is STRICT:
                width = max(value.bit_length(), mask.bit_length())
                raise ValueError('%r invalid value %r\n    given %s\n  allowed %s' % (cls, value, _bits(value, width), _bits(mask, width)))
            if cls._boundary_ is CONFORM:
                value = value & mask
            elif cls._boundary_ is EJECT:
                return value
            elif value < 0:
                value += max(every + 1, 2 ** value.bit_length())
        if value < 0:
            asked = value
            value += every + 1
        unknown = value & ~mask
        if unknown and cls._boundary_ is not KEEP:
            raise ValueError('%s(%r) -->  unknown values %r [%s]' % (cls.__name__, value, unknown, _bits(unknown, 0)))
        obj = object.__new__(cls) if cls._member_type_ is object else cls._member_type_.__new__(cls, value)
        if not hasattr(obj, '_value_'):
            obj._value_ = value
        names, seen = [], 0
        for m in list(cls._iter_member_(value & cls._singles_mask_)):
            names.append(m._name_)
            seen |= m._value_
        if value & ~cls._singles_mask_:
            for m in cls._member_map_.values():
                if m._name_ not in names and m._value_ and m._value_ & value == m._value_:
                    names.append(m._name_)
                    seen |= m._value_
        if value ^ seen and seen:
            if cls._boundary_ is STRICT:
                raise ValueError('%r: no members with value %r' % (cls, value ^ seen))
            names.append(cls._numeric_repr_(value ^ seen))
        obj._name_ = '|'.join(names) if seen else None
        obj = cls._value2member_map_.setdefault(value, obj)
        if asked is not None:
            cls._value2member_map_[asked] = obj
        return obj

    def __contains__(self, other):
        if not isinstance(other, self.__class__):
            raise TypeError("unsupported operand type(s) for 'in': %r and %r" % (type(other).__qualname__, self.__class__.__qualname__))
        return other._value_ & self._value_ == other._value_

    def __iter__(self):
        return self._iter_member_(self._value_)

    def __len__(self):
        return self._value_.bit_count()

    def __repr__(self):
        text = (self.__class__._value_repr_ or repr)(self._value_)
        if self._name_ is None:
            return '<%s: %s>' % (self.__class__.__name__, text)
        return '<%s.%s: %s>' % (self.__class__.__name__, self._name_, text)

    def __str__(self):
        if self._name_ is None:
            return '%s(%r)' % (self.__class__.__name__, self._value_)
        return '%s.%s' % (self.__class__.__name__, self._name_)

    def __bool__(self):
        return bool(self._value_)

    def _value_of(self, flag):
        if isinstance(flag, self.__class__):
            return flag._value_
        if self._member_type_ is not object and isinstance(flag, self._member_type_):
            return flag
        return NotImplemented

    def __or__(self, other):
        value = self._value_of(other)
        return NotImplemented if value is NotImplemented else self.__class__(self._value_ | value)

    def __and__(self, other):
        value = self._value_of(other)
        return NotImplemented if value is NotImplemented else self.__class__(self._value_ & value)

    def __xor__(self, other):
        value = self._value_of(other)
        return NotImplemented if value is NotImplemented else self.__class__(self._value_ ^ value)

    def __invert__(self):
        if self._boundary_ in (EJECT, KEEP):
            return self.__class__(~self._value_)
        return self.__class__(self._singles_mask_ & ~self._value_)

    __ror__ = __or__
    __rand__ = __and__
    __rxor__ = __xor__

class IntFlag(int, ReprEnum, Flag, boundary=KEEP):
    pass

def unique(enumeration):
    duplicates = [(name, m.name) for name, m in enumeration.__members__.items() if name != m.name]
    if duplicates:
        raise ValueError('duplicate values found in %r: %s' % (enumeration, ', '.join('%s -> %s' % pair for pair in duplicates)))
    return enumeration

class EnumCheck(StrEnum):
    CONTINUOUS = 'no skipped integer values'
    NAMED_FLAGS = 'multi-flag aliases may not contain unnamed flags'
    UNIQUE = 'one name per value'

CONTINUOUS, NAMED_FLAGS, UNIQUE = EnumCheck

class verify:
    def __init__(self, *checks):
        self.checks = checks

    def __call__(self, enumeration):
        name = enumeration.__name__
        flag = issubclass(enumeration, Flag)
        for check in self.checks:
            if check is UNIQUE:
                duplicates = [(n, m.name) for n, m in enumeration.__members__.items() if n != m.name]
                if duplicates:
                    raise ValueError('aliases found in %r: %s' % (enumeration, ', '.join('%s -> %s' % pair for pair in duplicates)))
            elif check is CONTINUOUS:
                values = set(m.value for m in enumeration)
                if len(values) < 2:
                    continue
                low, high = min(values), max(values)
                if flag:
                    missing = [2 ** i for i in range(low.bit_length(), high.bit_length() - 1) if 2 ** i not in values]
                else:
                    missing = [i for i in range(low + 1, high) if i not in values]
                if missing:
                    raise ValueError('invalid %s %r: missing values %s' % ('flag' if flag else 'enum', name, ', '.join(map(str, missing))))
            elif check is NAMED_FLAGS:
                single = [m.value for m in enumeration]
                bad = []
                for n, alias in enumeration._member_map_.items():
                    if n not in enumeration._member_names_ and alias.value >= 0:
                        rest = alias.value
                        for v in single:
                            rest &= ~v
                        if rest:
                            bad.append(n)
                if bad:
                    raise ValueError('invalid Flag %r: alias %s missing combined values' % (name, bad[0]))
        return enumeration

def global_enum_repr(self):
    return '%s.%s' % (self.__class__.__module__.split('.')[-1], self._name_)

def global_flag_repr(self):
    module = self.__class__.__module__.split('.')[-1]
    if self._name_ is None:
        return '%s.%s(%r)' % (module, self.__class__.__name__, self._value_)
    return '|'.join('%s.%s' % (module, name) for name in self.name.split('|'))

def global_str(self):
    return '%s(%r)' % (self.__class__.__name__, self._value_) if self._name_ is None else self._name_

def global_enum(cls, update_str=False):
    cls.__repr__ = global_flag_repr if issubclass(cls, Flag) else global_enum_repr
    if not issubclass(cls, ReprEnum) or update_str:
        cls.__str__ = global_str
    return cls

def pickle_by_global_name(self, proto):
    return self.name

def pickle_by_enum_name(self, proto):
    return getattr, (self.__class__, self._name_)

property = _property
`;
PY_SRC.fractions = String.raw`
import math as _math
import sys as _sys
import _numtext

_PyHASH_MODULUS = 2305843009213693951
_PyHASH_INF = 314159

def _digits(s):
    return all(p.isdecimal() for p in s.split('_'))

def _rounded(n, d, power):
    # n/d in units of 10**power, rounded half to even
    n, d = (n, d * 10 ** power) if power >= 0 else (n * 10 ** -power, d)
    q, r = divmod(n, d)
    return q + (2 * r > d or (2 * r == d and q % 2))


class Fraction:
    __slots__ = ('_numerator', '_denominator')

    def __new__(cls, numerator=0, denominator=None):
        self = super().__new__(cls)
        if denominator is None:
            if type(numerator) is int or isinstance(numerator, bool):
                self._numerator = int(numerator)
                self._denominator = 1
                return self
            elif isinstance(numerator, Fraction):
                self._numerator = numerator._numerator
                self._denominator = numerator._denominator
                return self
            elif isinstance(numerator, float):
                n, d = numerator.as_integer_ratio()
                self._numerator = n
                self._denominator = d
                return self
            elif isinstance(numerator, str):
                # an optional sign, then digits / digits, or a decimal number with an optional exponent
                s = numerator.strip()
                body = s[1:] if s[:1] in ('+', '-') else s
                top, slash, bottom = body.partition('/')
                mant, e, exp = body.replace('E', 'e').partition('e')
                whole, _, part = mant.partition('.')
                power = exp[1:] if exp[:1] in ('+', '-') else exp
                if slash and _digits(top.rstrip()) and _digits(bottom.lstrip()):
                    numerator, denominator = int(top), int(bottom)
                elif not slash and (_digits(whole) or not whole and part) and (_digits(part) or not part) and (_digits(power) or not e):
                    numerator, denominator = int(whole + part), 10 ** len(part.replace('_', ''))
                    if exp[:1] == '-':
                        denominator *= 10 ** int(power)
                    elif e:
                        numerator *= 10 ** int(power)
                else:
                    raise ValueError(f'Invalid literal for Fraction: {numerator!r}')
                if s[0] == '-':
                    numerator = -numerator
            elif not isinstance(numerator, type) and hasattr(numerator, 'as_integer_ratio'):
                n, d = numerator.as_integer_ratio()
                self._numerator = n
                self._denominator = d
                return self
            else:
                raise TypeError('argument should be a string or a Rational instance or have the as_integer_ratio() method')
        elif type(numerator) is int and type(denominator) is int:
            pass
        elif isinstance(numerator, (int, Fraction)) and isinstance(denominator, (int, Fraction)):
            if isinstance(numerator, Fraction) or isinstance(denominator, Fraction):
                n1 = Fraction(numerator)
                d1 = Fraction(denominator)
                numerator = n1._numerator * d1._denominator
                denominator = d1._numerator * n1._denominator
        else:
            raise TypeError('both arguments should be Rational instances')
        if denominator == 0:
            raise ZeroDivisionError(f'Fraction({numerator}, 0)')
        g = _math.gcd(numerator, denominator)
        if denominator < 0:
            g = -g
        self._numerator = numerator // g
        self._denominator = denominator // g
        return self

    @classmethod
    def from_number(cls, number):
        if isinstance(number, (int, Fraction)) or not isinstance(number, type) and hasattr(number, 'as_integer_ratio'):
            return cls._from_coprime_ints(*number.as_integer_ratio())
        raise TypeError('argument should be a Rational instance or have the as_integer_ratio() method')

    @classmethod
    def from_float(cls, f):
        if not isinstance(f, (int, float)):
            raise TypeError('%s.from_float() only takes floats, not %r (%s)' % (cls.__name__, f, type(f).__name__))
        return cls._from_coprime_ints(*f.as_integer_ratio())

    @classmethod
    def from_decimal(cls, dec):
        from decimal import Decimal
        if not isinstance(dec, (int, Decimal)):
            raise TypeError('%s.from_decimal() only takes Decimals, not %r (%s)' % (cls.__name__, dec, type(dec).__name__))
        return cls._from_coprime_ints(*dec.as_integer_ratio())

    @classmethod
    def _from_coprime_ints(cls, numerator, denominator):
        obj = super().__new__(cls)
        obj._numerator = numerator
        obj._denominator = denominator
        return obj

    def is_integer(self):
        return self._denominator == 1

    def as_integer_ratio(self):
        return (self._numerator, self._denominator)

    def limit_denominator(self, max_denominator=1000000):
        if max_denominator < 1:
            raise ValueError('max_denominator should be at least 1')
        if self._denominator <= max_denominator:
            return Fraction(self)
        p0, q0, p1, q1 = 0, 1, 1, 0
        n, d = self._numerator, self._denominator
        while True:
            a = n // d
            q2 = q0 + a * q1
            if q2 > max_denominator:
                break
            p0, q0, p1, q1 = p1, q1, p0 + a * p1, q2
            n, d = d, n - a * d
        k = (max_denominator - q0) // q1
        if 2 * d * (q0 + k * q1) <= self._denominator:
            return Fraction._from_coprime_ints(p1, q1)
        else:
            return Fraction._from_coprime_ints(p0 + k * p1, q0 + k * q1)

    @property
    def numerator(self):
        return self._numerator

    @property
    def denominator(self):
        return self._denominator

    @property
    def real(self):
        return +self

    @property
    def imag(self):
        return 0

    def conjugate(self):
        return +self

    def __repr__(self):
        return '%s(%s, %s)' % (self.__class__.__name__, self._numerator, self._denominator)

    def __str__(self):
        if self._denominator == 1:
            return str(self._numerator)
        return '%s/%s' % (self._numerator, self._denominator)

    def __format__(self, format_spec):
        if not isinstance(format_spec, str):
            raise TypeError('cannot use a string pattern on a bytes-like object' if isinstance(format_spec, (bytes, bytearray)) else f"expected string or bytes-like object, got '{type(format_spec).__name__}'")
        n, d = abs(self._numerator), self._denominator
        minus = self._numerator < 0
        fill, align, sign, z, alt, zero, width, group, prec, fgroup, t = _numtext.parse(format_spec) or (None,) * 10 + ('?',)
        if not (t or z or fgroup or prec is not None or (zero and width)):
            below = '/' + format(d, group) if d > 1 or alt else ''
            return _numtext.layout((fill, align, sign, z, False, False, width, '', None, '', ''), minus, format(n, group), '', below)
        kind = t.lower()
        if not kind or kind not in 'efg%' or (zero and width and align):
            raise ValueError(f'Invalid format specifier {format_spec!r} for object of type {type(self).__name__!r}')
        prec = 6 if prec is None else prec
        tail = ''
        if kind in 'f%':
            digits = _rounded(n, d, -prec - 2 * (kind == '%'))
            point = prec
            tail = kind if kind == '%' else ''
            minus = minus and (digits > 0 or not z)
        else:
            figures = prec + 1 if kind == 'e' else max(prec, 1)
            digits, power = 0, 1 - figures
            if n:
                power = len(str(n)) - len(str(d)) + (str(d) <= str(n)) - figures
                digits = _rounded(n, d, power)
                if len(str(digits)) > figures: # like 9.99 rounded to 10.0
                    digits, power = digits // 10, power + 1
            point = -power
            if kind == 'e' or power > 0 or power + figures < -3:
                point = figures - 1
                tail = f'{"e" if t in "eg" else "E"}{power + point:+03d}'
        digits = str(digits).zfill(point + 1)
        whole, part = digits[:len(digits) - point], digits[len(digits) - point:]
        if kind == 'g' and not alt:
            part = part.rstrip('0')
        if zero or (fill == '0' and align == '='):
            fill, align, zero = '0', '=', True
        return _numtext.layout((fill, align, sign, z, alt, zero, width, group, prec, fgroup, t), minus, whole, part, tail)

    def _operands(self, other):
        if isinstance(other, Fraction):
            return other
        if isinstance(other, int):
            return Fraction._from_coprime_ints(int(other), 1)
        return None

    def __add__(a, b):
        b2 = a._operands(b)
        if b2 is not None:
            return Fraction(a._numerator * b2._denominator + b2._numerator * a._denominator, a._denominator * b2._denominator)
        if isinstance(b, float):
            return float(a) + b
        if isinstance(b, complex):
            return float(a) + b
        return NotImplemented

    def __radd__(b, a):
        if isinstance(a, int):
            return b + a
        if isinstance(a, float):
            return a + float(b)
        if isinstance(a, complex):
            return a + float(b)
        return NotImplemented

    def __sub__(a, b):
        b2 = a._operands(b)
        if b2 is not None:
            return Fraction(a._numerator * b2._denominator - b2._numerator * a._denominator, a._denominator * b2._denominator)
        if isinstance(b, float):
            return float(a) - b
        if isinstance(b, complex):
            return float(a) - b
        return NotImplemented

    def __rsub__(b, a):
        if isinstance(a, int):
            return Fraction(a) - b
        if isinstance(a, float):
            return a - float(b)
        if isinstance(a, complex):
            return a - float(b)
        return NotImplemented

    def __mul__(a, b):
        b2 = a._operands(b)
        if b2 is not None:
            return Fraction(a._numerator * b2._numerator, a._denominator * b2._denominator)
        if isinstance(b, float):
            return float(a) * b
        if isinstance(b, complex):
            return float(a) * b
        return NotImplemented

    def __rmul__(b, a):
        if isinstance(a, int):
            return b * a
        if isinstance(a, float):
            return a * float(b)
        if isinstance(a, complex):
            return a * float(b)
        return NotImplemented

    def __truediv__(a, b):
        b2 = a._operands(b)
        if b2 is not None:
            if b2._numerator == 0:
                raise ZeroDivisionError('Fraction(%s, 0)' % b2._denominator)
            return Fraction(a._numerator * b2._denominator, a._denominator * b2._numerator)
        if isinstance(b, float):
            return float(a) / b
        if isinstance(b, complex):
            return float(a) / b
        return NotImplemented

    def __rtruediv__(b, a):
        if isinstance(a, int):
            return Fraction(a) / b
        if isinstance(a, float):
            return a / float(b)
        if isinstance(a, complex):
            return a / float(b)
        return NotImplemented

    def __floordiv__(a, b):
        b2 = a._operands(b)
        if b2 is not None:
            return (a._numerator * b2._denominator) // (a._denominator * b2._numerator)
        if isinstance(b, float):
            return float(a) // b
        return NotImplemented

    def __rfloordiv__(b, a):
        if isinstance(a, int):
            return Fraction(a) // b
        if isinstance(a, float):
            return a // float(b)
        return NotImplemented

    def __mod__(a, b):
        b2 = a._operands(b)
        if b2 is not None:
            da, db = a._denominator, b2._denominator
            return Fraction((a._numerator * db) % (b2._numerator * da), da * db)
        if isinstance(b, float):
            return float(a) % b
        return NotImplemented

    def __rmod__(b, a):
        if isinstance(a, int):
            return Fraction(a) % b
        if isinstance(a, float):
            return a % float(b)
        return NotImplemented

    def __divmod__(a, b):
        b2 = a._operands(b)
        if b2 is not None:
            return (a // b2, a % b2)
        if isinstance(b, float):
            return divmod(float(a), b)
        return NotImplemented

    def __rdivmod__(b, a):
        if isinstance(a, int):
            return divmod(Fraction(a), b)
        if isinstance(a, float):
            return divmod(a, float(b))
        return NotImplemented

    def __pow__(a, b, modulo=None):
        if modulo is not None:
            return NotImplemented
        if isinstance(b, int) or (isinstance(b, Fraction) and b._denominator == 1):
            power = int(b) if isinstance(b, int) else b._numerator
            if power >= 0:
                return Fraction._from_coprime_ints(a._numerator ** power, a._denominator ** power)
            elif a._numerator > 0:
                return Fraction._from_coprime_ints(a._denominator ** -power, a._numerator ** -power)
            elif a._numerator == 0:
                raise ZeroDivisionError('Fraction(%s, 0)' % (a._denominator ** -power))
            else:
                return Fraction._from_coprime_ints((-a._denominator) ** -power, (-a._numerator) ** -power)
        if isinstance(b, Fraction):
            return float(a) ** float(b)
        if isinstance(b, (float, complex)):
            return float(a) ** b
        return NotImplemented

    def __rpow__(b, a, modulo=None):
        if modulo is not None:
            return NotImplemented
        if b._denominator == 1 and b._numerator >= 0:
            return a ** b._numerator
        if isinstance(a, int):
            return Fraction(a) ** b
        return a ** (b._numerator if b._denominator == 1 else float(b))

    def __pos__(a):
        return Fraction._from_coprime_ints(a._numerator, a._denominator)

    def __neg__(a):
        return Fraction._from_coprime_ints(-a._numerator, a._denominator)

    def __abs__(a):
        return Fraction._from_coprime_ints(abs(a._numerator), a._denominator)

    def __int__(a):
        if a._numerator < 0:
            return -(-a._numerator // a._denominator)
        return a._numerator // a._denominator

    def __trunc__(a):
        return a.__int__()

    def __floor__(a):
        return a._numerator // a._denominator

    def __ceil__(a):
        return -(-a._numerator // a._denominator)

    def __round__(self, ndigits=None):
        if ndigits is None:
            d = self._denominator
            floor, remainder = divmod(self._numerator, d)
            if remainder * 2 < d:
                return floor
            elif remainder * 2 > d:
                return floor + 1
            elif floor % 2 == 0:
                return floor
            else:
                return floor + 1
        shift = 10 ** abs(ndigits)
        if ndigits > 0:
            return Fraction(round(self * shift), shift)
        else:
            return Fraction(round(self / shift) * shift)

    def __float__(a):
        n, d = a._numerator, a._denominator
        return n / d

    def __complex__(a):
        return complex(float(a))

    def __hash__(self):
        try:
            dinv = pow(self._denominator, -1, _PyHASH_MODULUS)
        except ValueError:
            hash_ = _PyHASH_INF
        else:
            hash_ = hash(hash(abs(self._numerator)) * dinv)
        result = hash_ if self._numerator >= 0 else -hash_
        return -2 if result == -1 else result

    def __eq__(a, b):
        if type(b) is int or isinstance(b, bool):
            return a._numerator == b and a._denominator == 1
        if isinstance(b, Fraction):
            return a._numerator == b._numerator and a._denominator == b._denominator
        if isinstance(b, complex) and b.imag == 0:
            b = b.real
        if isinstance(b, float):
            if b != b or b in (float('inf'), float('-inf')):
                return 0.0 == b
            return a == a.from_float(b)
        return NotImplemented

    def _richcmp(self, other, op):
        if isinstance(other, (int, Fraction)):
            o = Fraction(other)
            return op(self._numerator * o._denominator, self._denominator * o._numerator)
        if isinstance(other, float):
            if other != other or other in (float('inf'), float('-inf')):
                return op(0.0, other)
            return op(self, self.from_float(other))
        return NotImplemented

    def __lt__(a, b):
        return a._richcmp(b, lambda x, y: x < y)

    def __gt__(a, b):
        return a._richcmp(b, lambda x, y: x > y)

    def __le__(a, b):
        return a._richcmp(b, lambda x, y: x <= y)

    def __ge__(a, b):
        return a._richcmp(b, lambda x, y: x >= y)

    def __bool__(a):
        return bool(a._numerator)

    def __copy__(self):
        return self

    def __deepcopy__(self, memo):
        return self

import numbers as _numbers
_numbers.Rational.register(Fraction)
del _numbers
`;
PY_SRC.statistics = String.raw`
import bisect as _bisect
import math as _math
import sys as _sys
from fractions import Fraction as _Fraction
from collections import Counter as _Counter, namedtuple as _namedtuple

class StatisticsError(ValueError):
    pass

LinearRegression = _namedtuple('LinearRegression', ('slope', 'intercept'))
LinearRegression.__module__ = 'statistics'

# ----- exact sums: every value is taken as a fraction, and only the result is rounded -----
def _ratio(x):
    # x as numerator and denominator; the denominator is None for inf and nan
    try:
        return x.as_integer_ratio()
    except AttributeError:
        pass
    except (OverflowError, ValueError):
        return x, None
    try:
        return x.numerator, x.denominator
    except AttributeError:
        raise TypeError(f"can't convert type '{type(x).__name__}' to numerator/denominator") from None

def _is_decimal(T):
    decimal = _sys.modules.get('decimal')
    return decimal is not None and issubclass(T, decimal.Decimal)

def _common(types):
    # the type of a result: ints give way to all others, and fractions to floats
    T = int
    for S in types:
        if T is S or S is int or S is bool or issubclass(T, S) and T is not int:
            continue
        if T is int or issubclass(S, T) or issubclass(T, int) or issubclass(T, _Fraction) and issubclass(S, float):
            T = S
        elif not (issubclass(S, int) or issubclass(T, float) and issubclass(S, _Fraction)):
            raise TypeError(f"don't know how to coerce {T.__name__} and {S.__name__}")
    return T

def _total(parts):
    # parts: the sums of the numerators by denominator
    return parts[None] if None in parts else sum([_Fraction(parts[d], d) for d in parts], _Fraction(0))

def _sum(data):
    types, parts, count = {}, {}, 0
    for x in data:
        types[type(x)] = True
        n, d = _ratio(x)
        count += 1
        parts[d] = parts.get(d, 0) + n
    return _common(types), _total(parts), count

def _squares(data, c=None):
    # the sum of (x - c)**2, where c is the mean unless it is given: (type, sum, c, how many)
    if c is not None:
        T, total, count = _sum((d := x - c) * d for x in data)
        return T, total, c, count
    types, parts, squares, count = {}, {}, {}, 0
    for x in data:
        types[type(x)] = True
        n, d = _ratio(x)
        count += 1
        parts[d] = parts.get(d, 0) + n
        if d is not None:
            squares[d * d] = squares.get(d * d, 0) + n * n
    T, total = _common(types), _total(parts)
    if not count or None in parts:
        return T, total, total, count
    return T, (count * _total(squares) - total * total) / count, total / count, count

def _convert(x, T):
    if type(x) is T:
        return x
    if issubclass(T, int) and x.denominator != 1:
        T = float
    if _is_decimal(T) and isinstance(x, _Fraction):
        return T(x.numerator) / T(x.denominator)
    return T(x)

def _root(x, T):
    # the square root of a fraction, rounded once
    try:
        n, m = x.numerator, x.denominator
    except AttributeError:
        raise ValueError('inf or nan encountered in data') from None
    if not _is_decimal(T):
        k = (n.bit_length() - m.bit_length() - 109) // 2
        n, m = (n, m << 2 * k) if k >= 0 else (n << -2 * k, m)
        r = _math.isqrt(n // m)
        r |= r * r * m != n # the last bit says that there is more
        return (r << k) / 1 if k >= 0 else r / (1 << -k)
    D = _sys.modules['decimal'].Decimal
    if not n:
        return D('0.0')
    r = (D(n) / D(m)).sqrt()
    for near, up in (r.next_plus(), True), (r.next_minus(), False):
        a, b = r.as_integer_ratio(), near.as_integer_ratio()
        left, right = 4 * n * (a[1] * b[1]) ** 2, m * (a[1] * b[0] + b[1] * a[0]) ** 2
        if left > right if up else left < right: # the root is nearer to this one
            return near
    return r

def _not_negative(values, message):
    for x in values:
        if x < 0:
            raise StatisticsError(message)
        yield x

# ----- averages -----
def mean(data):
    T, total, n = _sum(data)
    if n < 1:
        raise StatisticsError('mean requires at least one data point')
    return _convert(total / n, T)

def fmean(data, weights=None):
    if weights is None:
        if not hasattr(data, '__len__'):
            data = list(data)
        total = _math.fsum(data)
        if not len(data):
            raise StatisticsError('fmean requires at least one data point')
        return total / len(data)
    if not isinstance(weights, (list, tuple)):
        weights = list(weights)
    try:
        total = _math.sumprod(data, weights)
    except ValueError:
        raise StatisticsError('data and weights must be the same length') from None
    weight = _math.fsum(weights)
    if not weight:
        raise StatisticsError('sum of weights must be non-zero')
    return total / weight

def geometric_mean(data):
    n, zero, logs = 0, False, []
    for x in data:
        n += 1
        if x > 0.0 or _math.isnan(x):
            logs.append(_math.log(x))
        elif x == 0.0:
            zero = True
        else:
            raise StatisticsError('No negative inputs allowed', x)
    total = _math.fsum(logs)
    if not n:
        raise StatisticsError('Must have a non-empty dataset')
    if _math.isnan(total) or zero and total == _math.inf:
        return _math.nan
    return 0.0 if zero else _math.exp(total / n)

def harmonic_mean(data, weights=None):
    if iter(data) is data:
        data = list(data)
    negative, n = 'harmonic mean does not support negative values', len(data)
    if n < 1:
        raise StatisticsError('harmonic_mean requires at least one data point')
    if n == 1 and weights is None:
        x = data[0]
        if not isinstance(x, (int, float, _Fraction)) and not _is_decimal(type(x)):
            raise TypeError('unsupported type')
        if x < 0:
            raise StatisticsError(negative)
        return x
    if weights is None:
        weights = [1] * n
        weight = n
    else:
        if iter(weights) is weights:
            weights = list(weights)
        if len(weights) != n:
            raise StatisticsError('Number of weights does not match data size')
        _, weight, _ = _sum(_not_negative(weights, negative))
    try:
        T, total, _ = _sum(w / x if w else 0 for w, x in zip(weights, _not_negative(data, negative)))
    except ZeroDivisionError:
        return 0
    if total <= 0:
        raise StatisticsError('Weighted sum must be positive')
    return _convert(weight / total, T)

# ----- the middle and the most common -----
def _ordered(data):
    data = sorted(data)
    if not data:
        raise StatisticsError('no median for empty data')
    return data, len(data) // 2

def median(data):
    data, i = _ordered(data)
    return data[i] if len(data) % 2 else (data[i - 1] + data[i]) / 2

def median_low(data):
    data, i = _ordered(data)
    return data[i] if len(data) % 2 else data[i - 1]

def median_high(data):
    data, i = _ordered(data)
    return data[i]

def median_grouped(data, interval=1.0):
    data, i = _ordered(data)
    x = data[i]
    below = _bisect.bisect_left(data, x)
    same = _bisect.bisect_right(data, x, lo=below) - below
    try:
        interval, x = float(interval), float(x)
    except ValueError:
        raise TypeError('Value cannot be converted to a float') from None
    return x - interval / 2.0 + interval * (len(data) / 2 - below) / same

def mode(data):
    pairs = _Counter(iter(data)).most_common(1)
    if not pairs:
        raise StatisticsError('no mode for empty data')
    return pairs[0][0]

def multimode(data):
    counts = _Counter(iter(data))
    most = max(counts.values(), default=0)
    return [value for value, count in counts.items() if count == most]

def quantiles(data, *, n=4, method='exclusive'):
    if n < 1:
        raise StatisticsError('n must be at least 1')
    data = sorted(data)
    size = len(data)
    if size < 2:
        if size == 1:
            return data * (n - 1)
        raise StatisticsError('must have at least one data point')
    if method not in ('inclusive', 'exclusive'):
        raise ValueError(f'Unknown method: {method!r}')
    cuts = []
    for i in range(1, n):
        if method == 'inclusive':
            j, part = divmod(i * (size - 1), n)
            j += 1
        else:
            j = min(max(i * (size + 1) // n, 1), size - 1)
            part = i * (size + 1) - j * n
        cuts.append((data[j - 1] * (n - part) + data[j] * part) / n)
    return cuts

# ----- how far the values spread -----
def _spread(data, c, name, less):
    T, total, _, n = _squares(data, c)
    if n <= less:
        raise StatisticsError(f'{name} requires at least {"two data points" if less else "one data point"}')
    return total / (n - less), T

def variance(data, xbar=None):
    return _convert(*_spread(data, xbar, 'variance', 1))

def pvariance(data, mu=None):
    return _convert(*_spread(data, mu, 'pvariance', 0))

def stdev(data, xbar=None):
    return _root(*_spread(data, xbar, 'stdev', 1))

def pstdev(data, mu=None):
    return _root(*_spread(data, mu, 'pstdev', 0))

# ----- two lists of values -----
def _pairs(x, y, name):
    n = len(x)
    if len(y) != n:
        raise StatisticsError(f'{name} requires that both inputs have same number of data points')
    if n < 2:
        raise StatisticsError(f'{name} requires at least two data points')
    return n

def _centred(x, y, n):
    # both lists without their means, and the means
    xbar, ybar = _math.fsum(x) / n, _math.fsum(y) / n
    return [v - xbar for v in x], [v - ybar for v in y], xbar, ybar

def _ranks(data):
    # the places of the values, equal ones share theirs; the middle place is 0
    order = sorted(range(len(data)), key=data.__getitem__)
    ranks = [0.0] * len(data)
    i = 0
    while i < len(order):
        j = i
        while j + 1 < len(order) and data[order[j + 1]] == data[order[i]]:
            j += 1
        for k in range(i, j + 1):
            ranks[order[k]] = (i + j - len(order) + 1) / 2
        i = j + 1
    return ranks

def _root_of_product(x, y):
    h = _math.sqrt(x * y)
    if _math.isinf(h) and not _math.isinf(x) and not _math.isinf(y):
        return _root_of_product(2.0 ** -512 * x, 2.0 ** -512 * y) / 2.0 ** -512
    if not h and x and y:
        return _root_of_product(2.0 ** 537 * x, 2.0 ** 537 * y) / 2.0 ** 537
    return h + _math.sumprod((x, h), (y, -h)) / (2.0 * h) if h and _math.isfinite(h) else h

def covariance(x, y, /):
    n = _pairs(x, y, 'covariance')
    x, y, _, _ = _centred(x, y, n)
    return _math.sumprod(x, y) / (n - 1)

def correlation(x, y, /, *, method='linear'):
    n = _pairs(x, y, 'correlation')
    if method not in ('linear', 'ranked'):
        raise ValueError(f'Unknown method: {method!r}')
    x, y = (_ranks(x), _ranks(y)) if method == 'ranked' else _centred(x, y, n)[:2]
    both, xx, yy = _math.sumprod(x, y), _math.sumprod(x, x), _math.sumprod(y, y)
    try:
        return both / _root_of_product(xx, yy)
    except ZeroDivisionError:
        raise StatisticsError('at least one of the inputs is constant') from None

def linear_regression(x, y, /, *, proportional=False):
    n = _pairs(x, y, 'linear regression')
    if not proportional:
        x, y, xbar, ybar = _centred(x, y, n)
    both, xx = _math.sumprod(x, y) + 0.0, _math.sumprod(x, x)
    try:
        slope = both / xx
    except ZeroDivisionError:
        raise StatisticsError('x is constant') from None
    return LinearRegression(slope, 0.0 if proportional else ybar - slope * xbar)

# ----- the normal distribution -----
def _ratio_of(r, above, below):
    a = b = 0.0
    for k in above:
        a = a * r + k
    for k in below:
        b = b * r + k
    return a, b

def _inverse_normal(p, mu, sigma):
    # the algorithm AS241 by Michael Wichura
    q = p - 0.5
    if _math.fabs(q) <= 0.425:
        r = 0.180625 - q * q
        a, b = _ratio_of(r, (2509.0809287301227, 33430.57558358813, 67265.7709270087, 45921.95393154987, 13731.69376550946, 1971.5909503065513, 133.14166789178438, 3.3871328727963665),
            (5226.495278852854, 28729.085735721943, 39307.89580009271, 21213.794301586597, 5394.196021424751, 687.1870074920579, 42.31333070160091, 1.0))
        return mu + a * q / b * sigma
    r = _math.sqrt(-_math.log(p if q <= 0.0 else 1.0 - p))
    if r <= 5.0:
        a, b = _ratio_of(r - 1.6, (0.0007745450142783414, 0.022723844989269184, 0.2417807251774506, 1.2704582524523684, 3.6478483247632045, 5.769497221460691, 4.630337846156546, 1.4234371107496835),
            (1.0507500716444169e-09, 0.0005475938084995345, 0.015198666563616457, 0.14810397642748008, 0.6897673349851, 1.6763848301838038, 2.053191626637759, 1.0))
    else:
        a, b = _ratio_of(r - 5.0, (2.0103343992922881e-07, 2.7115555687434876e-05, 0.0012426609473880784, 0.026532189526576124, 0.29656057182850487, 1.7848265399172913, 5.463784911164114, 6.657904643501103),
            (2.0442631033899397e-15, 1.421511758316446e-07, 1.8463183175100548e-05, 0.0007868691311456133, 0.014875361290850615, 0.1369298809227358, 0.599832206555888, 1.0))
    return mu + (-(a / b) if q < 0.0 else a / b) * sigma

class NormalDist:
    __slots__ = ('_mu', '_sigma')

    def __init__(self, mu=0.0, sigma=1.0):
        if sigma < 0.0:
            raise StatisticsError('sigma must be non-negative')
        self._mu = float(mu)
        self._sigma = float(sigma)

    @classmethod
    def from_samples(cls, data):
        T, total, middle, n = _squares(data)
        if n < 2:
            raise StatisticsError('stdev requires at least two data points')
        if not isinstance(total, _Fraction):
            return cls(float(middle), float(middle) / float(total))
        return cls(float(middle), _root(total / (n - 1), float))

    def samples(self, n, *, seed=None):
        import random
        draw = random.random if seed is None else random.Random(seed).random
        return [_inverse_normal(draw(), self._mu, self._sigma) for _ in range(n)]

    def _known(self, name):
        if not self._sigma:
            raise StatisticsError(f'{name}() not defined when sigma is zero')

    def pdf(self, x):
        self._known('pdf')
        v, d = self._sigma * self._sigma, x - self._mu
        return _math.exp(d * d / (-2.0 * v)) / _math.sqrt(_math.tau * v)

    def cdf(self, x):
        self._known('cdf')
        return 0.5 * _math.erfc((self._mu - x) / (self._sigma * 1.4142135623730951))

    def inv_cdf(self, p):
        if p <= 0.0 or p >= 1.0:
            raise StatisticsError('p must be in the range 0.0 < p < 1.0')
        return _inverse_normal(p, self._mu, self._sigma)

    def quantiles(self, n=4):
        return [self.inv_cdf(i / n) for i in range(1, n)]

    def overlap(self, other):
        if not isinstance(other, NormalDist):
            raise TypeError('Expected another NormalDist instance')
        x, y = sorted((self, other), key=lambda d: (d._sigma, d._mu))
        vx, vy = x.variance, y.variance
        if not vx or not vy:
            raise StatisticsError('overlap() not defined when sigma is zero')
        dv, dm = vy - vx, _math.fabs(y._mu - x._mu)
        if not dv:
            return _math.erfc(dm / (2.0 * x._sigma * 1.4142135623730951))
        a = x._mu * vy - y._mu * vx
        b = x._sigma * y._sigma * _math.sqrt(dm * dm + dv * _math.log(vy / vx))
        p, q = (a + b) / dv, (a - b) / dv
        return 1.0 - (_math.fabs(y.cdf(p) - x.cdf(p)) + _math.fabs(y.cdf(q) - x.cdf(q)))

    def zscore(self, x):
        self._known('zscore')
        return (x - self._mu) / self._sigma

    @property
    def mean(self):
        return self._mu

    median = mode = mean

    @property
    def stdev(self):
        return self._sigma

    @property
    def variance(self):
        return self._sigma * self._sigma

    def __add__(self, other):
        if isinstance(other, NormalDist):
            return NormalDist(self._mu + other._mu, _math.hypot(self._sigma, other._sigma))
        return NormalDist(self._mu + other, self._sigma)

    __radd__ = __add__

    def __sub__(self, other):
        if isinstance(other, NormalDist):
            return NormalDist(self._mu - other._mu, _math.hypot(self._sigma, other._sigma))
        return NormalDist(self._mu - other, self._sigma)

    def __rsub__(self, other):
        return -(self - other)

    def __mul__(self, k):
        return NormalDist(self._mu * k, self._sigma * _math.fabs(k))

    __rmul__ = __mul__

    def __truediv__(self, k):
        return NormalDist(self._mu / k, self._sigma / _math.fabs(k))

    def __pos__(self):
        return NormalDist(self._mu, self._sigma)

    def __neg__(self):
        return NormalDist(-self._mu, self._sigma)

    def __eq__(self, other):
        if not isinstance(other, NormalDist):
            return NotImplemented
        return self._mu == other._mu and self._sigma == other._sigma

    def __hash__(self):
        return hash((self._mu, self._sigma))

    def __repr__(self):
        return f'{type(self).__name__}(mu={self._mu!r}, sigma={self._sigma!r})'
`;
PY_SRC.string = String.raw`
whitespace = ' \t\n\r\v\f'
ascii_lowercase = 'abcdefghijklmnopqrstuvwxyz'
ascii_uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
ascii_letters = ascii_lowercase + ascii_uppercase
digits = '0123456789'
hexdigits = digits + 'abcdef' + 'ABCDEF'
octdigits = '01234567'
punctuation = r"""!"#$%&'()*+,-./:;<=>?@[\]^_` + '`' + String.raw`{|}~"""
printable = digits + ascii_letters + punctuation + whitespace

def capwords(s, sep=None):
    return (sep or ' ').join(map(str.capitalize, s.split(sep)))

class Template:
    delimiter = '$'
    idpattern = r'(?a:[_a-z][_a-z0-9]*)'
    braceidpattern = None

    def __init__(self, template):
        self.template = template

    def _scan(self, mapping, safe):
        out = []
        s = self.template
        i = 0
        n = len(s)
        while i < n:
            c = s[i]
            if c != '$':
                out.append(c)
                i += 1
                continue
            if i + 1 < n and s[i + 1] == '$':
                out.append('$')
                i += 2
                continue
            j = i + 1
            braced = j < n and s[j] == '{'
            if braced:
                j += 1
            k = j
            while k < n and (s[k].isalnum() or s[k] == '_') and s[k].isascii():
                k += 1
            name = s[j:k]
            if not name or name[0].isdigit() or (braced and (k >= n or s[k] != '}')):
                if safe:
                    out.append('$')
                    i += 1
                    continue
                raise ValueError(f'Invalid placeholder in string: line 1, col {i + 1}')
            end = k + 1 if braced else k
            if name in mapping:
                out.append(str(mapping[name]))
            elif safe:
                out.append(s[i:end])
            else:
                raise KeyError(name)
            i = end
        return ''.join(out)

    def substitute(self, mapping=None, /, **kws):
        m = dict(mapping or {})
        m.update(kws)
        return self._scan(m, False)

    def safe_substitute(self, mapping=None, /, **kws):
        m = dict(mapping or {})
        m.update(kws)
        return self._scan(m, True)

    def get_identifiers(self):
        ids = []
        s = self.template
        i = 0
        while i < len(s):
            if s[i] == '$' and i + 1 < len(s):
                if s[i + 1] == '$':
                    i += 2
                    continue
                j = i + 1 + (s[i + 1] == '{')
                k = j
                while k < len(s) and (s[k].isalnum() or s[k] == '_'):
                    k += 1
                if s[j:k] and s[j:k] not in ids:
                    ids.append(s[j:k])
                i = k
            else:
                i += 1
        return ids

    def is_valid(self):
        try:
            self._scan({}, True)
            return True
        except ValueError:
            return False

class Formatter:
    def format(self, format_string, /, *args, **kwargs):
        return format_string.format(*args, **kwargs)
`;
PY_SRC.textwrap = String.raw`
_SPACES = '\t\n\x0b\x0c\r '

def _letter(text, i):
    return 0 <= i < len(text) and (text[i].isalpha() or text[i] == '_')

def _pieces(word):
    """Cut a word where a line may end: after the hyphen of a compound word, and around a dash (--)."""
    out = []
    start = i = 0
    while i < len(word):
        if word[i] != '-':
            i += 1
            continue
        end = i
        while end < len(word) and word[end] == '-':
            end += 1
        if end - i > 1:
            before, after = word[i - 1:i], word[end:end + 1]
            if i and (before.isalnum() or before in '_!"\'&.,?') and (after.isalnum() or after == '_'):
                if i > start:
                    out.append(word[start:i])
                out.append(word[i:end])
                start = end
        elif (_letter(word, i - 1) and (_letter(word, i - 2) or _letter(word, i - 3) and word[i - 2] == '-')
                and _letter(word, i + 1) and (_letter(word, i + 2) or word[i + 2:i + 3] == '-' and _letter(word, i + 3))
                and i > start):
            out.append(word[start:end])
            start = end
        i = end
    if start < len(word):
        out.append(word[start:])
    return out

class TextWrapper:
    def __init__(self, width=70, initial_indent='', subsequent_indent='', expand_tabs=True, replace_whitespace=True,
                 fix_sentence_endings=False, break_long_words=True, drop_whitespace=True, break_on_hyphens=True,
                 tabsize=8, *, max_lines=None, placeholder=' [...]'):
        self.width = width
        self.initial_indent = initial_indent
        self.subsequent_indent = subsequent_indent
        self.expand_tabs = expand_tabs
        self.replace_whitespace = replace_whitespace
        self.fix_sentence_endings = fix_sentence_endings
        self.break_long_words = break_long_words
        self.drop_whitespace = drop_whitespace
        self.break_on_hyphens = break_on_hyphens
        self.tabsize = tabsize
        self.max_lines = max_lines
        self.placeholder = placeholder

    def _split(self, text):
        """The words of the text and the white space between them, in their order."""
        if self.expand_tabs:
            text = text.expandtabs(self.tabsize)
        if self.replace_whitespace:
            text = text.translate({ord(c): ' ' for c in _SPACES})
        parts = []
        start = 0
        for i in range(1, len(text) + 1):
            if i == len(text) or (text[i] in _SPACES) != (text[start] in _SPACES):
                part = text[start:i]
                if self.break_on_hyphens and '-' in part:
                    parts.extend(_pieces(part))
                else:
                    parts.append(part)
                start = i
        if self.fix_sentence_endings:
            for i in range(1, len(parts)):
                end = parts[i - 1][:-1] if parts[i - 1][-1] in '"\'' else parts[i - 1]
                if parts[i] == ' ' and len(end) > 1 and end[-1] in '.!?' and 'a' <= end[-2] <= 'z':
                    parts[i] = '  '
        return parts

    def _cut(self, part, room):
        """How much of a word that is longer than a line goes on this line."""
        if self.break_on_hyphens:
            hyphen = part.rfind('-', 0, room)
            if hyphen > 0 and part[:hyphen].strip('-'):
                return hyphen + 1
        return room

    def wrap(self, text):
        parts = self._split(text)
        if self.width <= 0 or self.width != self.width:
            raise ValueError(f'invalid width {self.width!r} (must be > 0)')
        if self.max_lines is not None:
            indent = self.subsequent_indent if self.max_lines > 1 else self.initial_indent
            if len(indent) + len(self.placeholder.lstrip()) > self.width:
                raise ValueError('placeholder too large for max width')
        lines = []
        at = 0
        while at < len(parts):
            indent = self.subsequent_indent if lines else self.initial_indent
            room = self.width - len(indent)
            if self.drop_whitespace and lines and not parts[at].strip():
                at += 1
            line = []
            size = 0
            while at < len(parts) and size + len(parts[at]) <= room:
                line.append(parts[at])
                size += len(parts[at])
                at += 1
            if at < len(parts) and len(parts[at]) > room:
                left = 1 if room < 1 else room - size
                if self.break_long_words and left > 0:
                    cut = self._cut(parts[at], left)
                    line.append(parts[at][:cut])
                    if parts[at]:
                        parts[at] = parts[at][cut:]
                    else:
                        at += 1
                elif not line:
                    line.append(parts[at])
                    at += 1
                size = sum(map(len, line))
            if self.drop_whitespace and line and not line[-1].strip():
                size -= len(line.pop())
            if not line:
                continue
            rest = parts[at:]
            if (self.max_lines is None or len(lines) + 1 < self.max_lines
                    or (not rest or self.drop_whitespace and len(rest) == 1 and not rest[0].strip()) and size <= room):
                lines.append(indent + ''.join(line))
                continue
            # the last line that is allowed, and more text: end it with the placeholder
            while line and not (line[-1].strip() and size + len(self.placeholder) <= room):
                size -= len(line.pop())
            if line:
                lines.append(indent + ''.join(line) + self.placeholder)
            elif lines and len(lines[-1].rstrip()) + len(self.placeholder) <= self.width:
                lines[-1] = lines[-1].rstrip() + self.placeholder
            else:
                lines.append(indent + self.placeholder.lstrip())
            break
        return lines

    def fill(self, text):
        return '\n'.join(self.wrap(text))

def wrap(text, width=70, **kwargs):
    return TextWrapper(width=width, **kwargs).wrap(text)

def fill(text, width=70, **kwargs):
    return TextWrapper(width=width, **kwargs).fill(text)

def shorten(text, width, **kwargs):
    return TextWrapper(width=width, max_lines=1, **kwargs).fill(' '.join(text.split()))

def dedent(text):
    lines = text.split('\n')
    margin = None
    for line in lines:
        stripped = line.lstrip()
        if not stripped:
            continue
        ind = line[:len(line) - len(stripped)]
        if margin is None:
            margin = ind
        else:
            k = 0
            while k < len(margin) and k < len(ind) and margin[k] == ind[k]:
                k += 1
            margin = margin[:k]
    if not margin:
        return '\n'.join(l if l.strip() else '' for l in lines)
    return '\n'.join(l[len(margin):] if l.strip() else '' for l in lines)

def indent(text, prefix, predicate=None):
    if predicate is None:
        predicate = lambda line: line.strip()
    return ''.join(prefix + line if predicate(line) else line for line in text.splitlines(True))
`;
PY_SRC.queue = String.raw`
from collections import deque as _deque
import heapq as _heapq

class Empty(Exception):
    pass

class Full(Exception):
    pass

class Queue:
    def __init__(self, maxsize=0):
        self.maxsize = maxsize
        self._init(maxsize)

    def _init(self, maxsize):
        self.queue = _deque()

    def _qsize(self):
        return len(self.queue)

    def _put(self, item):
        self.queue.append(item)

    def _get(self):
        return self.queue.popleft()

    def qsize(self):
        return self._qsize()

    def empty(self):
        return not self._qsize()

    def full(self):
        return 0 < self.maxsize <= self._qsize()

    def put(self, item, block=True, timeout=None):
        if 0 < self.maxsize <= self._qsize():
            raise Full
        self._put(item)

    def put_nowait(self, item):
        return self.put(item, block=False)

    def get(self, block=True, timeout=None):
        if not self._qsize():
            raise Empty
        return self._get()

    def get_nowait(self):
        return self.get(block=False)

    def task_done(self):
        pass

    def join(self):
        pass

class LifoQueue(Queue):
    def _init(self, maxsize):
        self.queue = []

    def _get(self):
        return self.queue.pop()

class PriorityQueue(Queue):
    def _init(self, maxsize):
        self.queue = []

    def _put(self, item):
        _heapq.heappush(self.queue, item)

    def _get(self):
        return _heapq.heappop(self.queue)

SimpleQueue = Queue
`;
PY_SRC.contextlib = String.raw`
class _GeneratorContextManager:
    def __init__(self, func, args, kwds):
        self.gen = func(*args, **kwds)
        self.func, self.args, self.kwds = func, args, kwds

    def __enter__(self):
        try:
            return next(self.gen)
        except StopIteration:
            raise RuntimeError("generator didn't yield") from None

    def __exit__(self, typ, value, traceback):
        if typ is None:
            try:
                next(self.gen)
            except StopIteration:
                return False
            else:
                raise RuntimeError("generator didn't stop")
        if value is None:
            value = typ()
        try:
            self.gen.throw(value)
        except StopIteration as exc:
            return exc is not value
        except BaseException as exc:
            if exc is value:
                return False
            raise
        raise RuntimeError("generator didn't stop after throw()")

    def __call__(self, func):
        def inner(*args, **kwds):
            with self.__class__(self.func, self.args, self.kwds):
                return func(*args, **kwds)
        return inner

def contextmanager(func):
    def helper(*args, **kwds):
        return _GeneratorContextManager(func, args, kwds)
    helper.__name__ = getattr(func, '__name__', 'helper')
    helper.__doc__ = getattr(func, '__doc__', None)
    return helper

class suppress:
    def __init__(self, *exceptions):
        self._exceptions = exceptions

    def __enter__(self):
        pass

    def __exit__(self, exctype, excinst, exctb):
        return exctype is not None and issubclass(exctype, self._exceptions)

class nullcontext:
    def __init__(self, enter_result=None):
        self.enter_result = enter_result

    def __enter__(self):
        return self.enter_result

    def __exit__(self, *excinfo):
        pass

class closing:
    def __init__(self, thing):
        self.thing = thing

    def __enter__(self):
        return self.thing

    def __exit__(self, *exc_info):
        self.thing.close()

class redirect_stdout:
    def __init__(self, new_target):
        self._new_target = new_target

    def __enter__(self):
        import sys
        self._old = sys.stdout
        sys.stdout = self._new_target
        return self._new_target

    def __exit__(self, *exc):
        import sys
        sys.stdout = self._old

class ExitStack:
    def __init__(self):
        self._exit_callbacks = []

    def __enter__(self):
        return self

    def enter_context(self, cm):
        result = cm.__enter__()
        self._exit_callbacks.append(cm.__exit__)
        return result

    def callback(self, callback, /, *args, **kwds):
        self._exit_callbacks.append(lambda *exc: callback(*args, **kwds))
        return callback

    def __exit__(self, *exc_details):
        suppressed = False
        while self._exit_callbacks:
            cb = self._exit_callbacks.pop()
            if cb(*exc_details):
                suppressed = True
                exc_details = (None, None, None)
        return suppressed

    def close(self):
        self.__exit__(None, None, None)
`;
PY_SRC.numbers = String.raw`
from abc import ABCMeta, abstractmethod

class Number(metaclass=ABCMeta):
    __slots__ = ()
    __hash__ = None

class Complex(Number):
    pass

class Real(Complex):
    pass

class Rational(Real):
    pass

class Integral(Rational):
    pass

Complex.register(complex)
Real.register(float)
Integral.register(int)
Integral.register(bool)
`;
PY_SRC.__future__ = String.raw`
class _Feature:
    def __init__(self, name):
        self.name = name

    def __repr__(self):
        return '_Feature'

annotations = _Feature('annotations')
division = _Feature('division')
print_function = _Feature('print_function')
absolute_import = _Feature('absolute_import')
generators = _Feature('generators')
with_statement = _Feature('with_statement')
unicode_literals = _Feature('unicode_literals')
nested_scopes = _Feature('nested_scopes')
generator_stop = _Feature('generator_stop')
`;
PY_SRC.pprint = String.raw`
def pformat(object, indent=1, width=80, depth=None, *, compact=False, sort_dicts=True, underscore_numbers=False):
    return _fmt(object, indent, width, 0, sort_dicts)

def _fmt(obj, indent, width, level, sort_dicts):
    r = _repr(obj, sort_dicts)
    if len(r) + level <= width:
        return r
    pad = ' ' * (level + indent)
    if isinstance(obj, dict) and obj:
        items = sorted(obj.items(), key=lambda kv: _safe_key(kv[0])) if sort_dicts else list(obj.items())
        parts = []
        for i, (k, v) in enumerate(items):
            kr = _repr(k, sort_dicts) + ': '
            parts.append((pad if i else '') + kr + _fmt(v, indent, width, level + indent + len(kr), sort_dicts))
        return '{' + (' ' * (indent - 1)) + (',\n').join(parts) + '}'
    if isinstance(obj, (list, tuple)) and obj:
        o, c = ('[', ']') if isinstance(obj, list) else ('(', ')')
        parts = [(pad if i else '') + _fmt(v, indent, width, level + indent, sort_dicts) for i, v in enumerate(obj)]
        tail = ',' if isinstance(obj, tuple) and len(obj) == 1 else ''
        return o + (' ' * (indent - 1)) + (',\n').join(parts) + tail + c
    return r

def _safe_key(k):
    return (str(type(k)), k) if not isinstance(k, (int, float, str)) else (0, k) if isinstance(k, (int, float)) else (1, k)

def _repr(obj, sort_dicts):
    if isinstance(obj, dict) and sort_dicts and type(obj) is dict:
        try:
            items = sorted(obj.items())
        except TypeError:
            items = list(obj.items())
        return '{' + ', '.join(_repr(k, sort_dicts) + ': ' + _repr(v, sort_dicts) for k, v in items) + '}'
    if isinstance(obj, list) and type(obj) is list:
        return '[' + ', '.join(_repr(v, sort_dicts) for v in obj) + ']'
    if isinstance(obj, tuple) and type(obj) is tuple:
        if len(obj) == 1:
            return '(' + _repr(obj[0], sort_dicts) + ',)'
        return '(' + ', '.join(_repr(v, sort_dicts) for v in obj) + ')'
    return repr(obj)

def pprint(object, stream=None, indent=1, width=80, depth=None, *, compact=False, sort_dicts=True, underscore_numbers=False):
    print(pformat(object, indent, width, depth, sort_dicts=sort_dicts), file=stream)

def pp(object, *args, sort_dicts=False, **kwargs):
    pprint(object, *args, sort_dicts=sort_dicts, **kwargs)

def isreadable(object):
    return True

def saferepr(object):
    return repr(object)

class PrettyPrinter:
    def __init__(self, indent=1, width=80, depth=None, stream=None, *, compact=False, sort_dicts=True, underscore_numbers=False):
        self._indent, self._width, self._sort = indent, width, sort_dicts
        self._stream = stream

    def pformat(self, object):
        return pformat(object, self._indent, self._width, sort_dicts=self._sort)

    def pprint(self, object):
        print(self.pformat(object), file=self._stream)
`;
PY_SRC.decimal = String.raw`
import math as _math
import numbers as _numbers
import _numtext
from _collections import namedtuple as _namedtuple

ROUND_DOWN = 'ROUND_DOWN'
ROUND_HALF_UP = 'ROUND_HALF_UP'
ROUND_HALF_EVEN = 'ROUND_HALF_EVEN'
ROUND_CEILING = 'ROUND_CEILING'
ROUND_FLOOR = 'ROUND_FLOOR'
ROUND_UP = 'ROUND_UP'
ROUND_HALF_DOWN = 'ROUND_HALF_DOWN'
ROUND_05UP = 'ROUND_05UP'
MAX_PREC = MAX_EMAX = 999999999999999999
MIN_EMIN = -999999999999999999
MIN_ETINY = -1999999999999999997
HAVE_THREADS = HAVE_CONTEXTVAR = True
_ROUNDINGS = (ROUND_UP, ROUND_DOWN, ROUND_CEILING, ROUND_FLOOR, ROUND_HALF_UP, ROUND_HALF_DOWN, ROUND_HALF_EVEN, ROUND_05UP)
_NEAREST = (ROUND_HALF_UP, ROUND_HALF_DOWN, ROUND_HALF_EVEN)
_HASH_MODULUS = 2305843009213693951

DecimalTuple = _namedtuple('DecimalTuple', 'sign digits exponent')
DecimalTuple.__module__ = 'decimal'

class DecimalException(ArithmeticError):
    pass

class Clamped(DecimalException):
    pass

class InvalidOperation(DecimalException):
    pass

class ConversionSyntax(InvalidOperation):
    pass

class DivisionByZero(DecimalException, ZeroDivisionError):
    pass

class DivisionImpossible(InvalidOperation):
    pass

class DivisionUndefined(InvalidOperation, ZeroDivisionError):
    pass

class Inexact(DecimalException):
    pass

class InvalidContext(InvalidOperation):
    pass

class Rounded(DecimalException):
    pass

class Subnormal(DecimalException):
    pass

class Overflow(Inexact, Rounded):
    pass

class Underflow(Inexact, Rounded, Subnormal):
    pass

class FloatOperation(DecimalException, TypeError):
    pass

_SIGNALS = (InvalidOperation, FloatOperation, DivisionByZero, Overflow, Underflow, Subnormal, Inexact, Rounded, Clamped)
_ConversionSyntax, _DivisionImpossible, _DivisionUndefined = ConversionSyntax, DivisionImpossible, DivisionUndefined
del ConversionSyntax, DivisionImpossible, DivisionUndefined, InvalidContext

_SHOWN = (Clamped, InvalidOperation, DivisionByZero, Inexact, FloatOperation, Overflow, Rounded, Subnormal, Underflow)
_WRONG_SIGNAL = 'valid values for signals are:\n  [InvalidOperation, FloatOperation, DivisionByZero,\n   Overflow, Underflow, Subnormal, Inexact, Rounded,\n   Clamped]'
_WRONG_ROUNDING = 'valid values for rounding are:\n  [ROUND_CEILING, ROUND_FLOOR, ROUND_UP, ROUND_DOWN,\n   ROUND_HALF_UP, ROUND_HALF_DOWN, ROUND_HALF_EVEN,\n   ROUND_05UP]'

class SignalDict(dict):
    # a context's flags or traps: which of the nine signals are on
    def __repr__(self):
        return '{' + ', '.join(f'{s!r}:{self[s]}' for s in self) + '}'

    def __missing__(self, s):
        raise KeyError(_WRONG_SIGNAL)

    def __setitem__(self, s, on):
        if s not in _SIGNALS:
            raise KeyError(_WRONG_SIGNAL)
        dict.__setitem__(self, s, bool(on))

    def __delitem__(self, s):
        raise ValueError('signal keys cannot be deleted')

    def copy(self):
        return dict(self)

def _signal_dict(given, lists=True):
    if isinstance(given, dict):
        if set(given) != set(_SIGNALS):
            raise KeyError('invalid signal dict')
        given = [s for s in _SIGNALS if given[s]]
    elif not lists or not isinstance(given, list):
        raise TypeError('argument must be a signal dict')
    d = SignalDict({s: False for s in _SIGNALS})
    for s in given:
        d[s] = True
    return d

def _unexpected(names):
    raise TypeError(f"this function got an unexpected keyword argument '{list(names)[0]}'")

class Context:
    def __init__(self, prec=None, rounding=None, Emin=None, Emax=None, capitals=None, clamp=None, flags=None, traps=None, **other):
        if other:
            _unexpected(other)
        self.prec = 28 if prec is None else prec
        self.rounding = ROUND_HALF_EVEN if rounding is None else rounding
        self.Emin = -999999 if Emin is None else Emin
        self.Emax = 999999 if Emax is None else Emax
        self.capitals = 1 if capitals is None else capitals
        self.clamp = 0 if clamp is None else clamp
        self._signals('flags', [] if flags is None else flags)
        self._signals('traps', [InvalidOperation, DivisionByZero, Overflow] if traps is None else traps)

    def _signals(self, name, given):
        object.__setattr__(self, name, _signal_dict(given))

    def __setattr__(self, name, value):
        if name in ('prec', 'Emin', 'Emax', 'capitals', 'clamp'):
            if not isinstance(value, int):
                raise TypeError('an integer is required')
            if not -2 ** 63 <= value < 2 ** 63:
                raise OverflowError('Python int too large to convert to C ssize_t')
            low, high, shown = {'prec': (1, MAX_PREC, '[1, MAX_PREC]'), 'Emin': (MIN_EMIN, 0, '[MIN_EMIN, 0]'), 'Emax': (0, MAX_EMAX, '[0, MAX_EMAX]')}.get(name, (0, 1, ''))
            if not low <= value <= high:
                raise ValueError(f'valid range for {name} is {shown}' if shown else f'valid values for {name} are 0 or 1')
            value = int(value)
        elif name == 'rounding':
            if value not in _ROUNDINGS:
                raise TypeError(_WRONG_ROUNDING)
        elif name in ('flags', 'traps'):
            value = _signal_dict(value, False)
        else:
            raise AttributeError(f"'decimal.Context' object has no attribute '{name}'")
        object.__setattr__(self, name, value)

    def __delattr__(self, name):
        raise AttributeError('context attributes cannot be deleted')

    def __repr__(self):
        on = lambda d: '[' + ', '.join(s.__name__ for s in _SHOWN if d[s]) + ']'
        return f'Context(prec={self.prec}, rounding={self.rounding}, Emin={self.Emin}, Emax={self.Emax}, capitals={self.capitals}, clamp={self.clamp}, flags={on(self.flags)}, traps={on(self.traps)})'

    def copy(self):
        return Context(self.prec, self.rounding, self.Emin, self.Emax, self.capitals, self.clamp, self.flags, self.traps)

    __copy__ = copy

    def clear_flags(self):
        for s in _SIGNALS:
            self.flags[s] = False

    def clear_traps(self):
        for s in _SIGNALS:
            self.traps[s] = False

    def Etiny(self):
        return self.Emin - self.prec + 1

    def Etop(self):
        return self.Emax - self.prec + 1

    def radix(self):
        return Decimal(10)

    def _report(self, signals, why=None):
        flags, traps, caught = self.flags, self.traps, False
        for s in signals:
            if not flags[s]:
                flags[s] = True
            if traps[s]:
                caught = True
        if caught:
            caught = [s for s in _SIGNALS if s in signals and traps[s]]
            raise caught[0]([why or s for s in caught])

    def _invalid(self, why=None):
        self._report((InvalidOperation,), why)
        return _make(0, 0, 0, 'n')

    def _quiet(self, **changes):
        # the same limits, without any error: for steps inside an operation
        c = Context(self.prec, self.rounding, self.Emin, self.Emax, self.capitals, self.clamp, [], [])
        for name in changes:
            setattr(c, name, changes[name])
        return c

    def create_decimal(self, num='0'):
        if isinstance(num, str):
            d = _read(num) if num == num.strip() and '_' not in num else None
            if d is None:
                return self._invalid(_ConversionSyntax)
        else:
            d = Decimal(num, self)
        if not d.is_nan():
            return _fix(d, self)
        return d if not d._int or _size(d._int) <= self.prec - self.clamp else self._invalid(_ConversionSyntax)

    def create_decimal_from_float(self, f):
        return _fix(Decimal.from_float(f), self)

    def power(self, a, b, modulo=None):
        return _whole(a).__pow__(b, modulo, self)

def _context_method(name, method, count):
    def call(self, *args):
        if len(args) != count:
            raise TypeError(f'function takes exactly {count} arguments ({len(args)} given)' if count > 1 else f'Context.{name}() takes exactly one argument ({len(args)} given)')
        args = [_whole(x) for x in args]
        return getattr(args[0], method)(*args[1:], context=self)
    call.__name__ = name
    call.__qualname__ = 'Context.' + name
    setattr(Context, name, call)

_context = Context()

def getcontext():
    return _context

def setcontext(context):
    global _context
    if not isinstance(context, Context):
        raise TypeError('argument must be a context')
    _context = context.copy() if context in (DefaultContext, BasicContext, ExtendedContext) else context

class ContextManager:
    def __init__(self, new):
        self.new = new

    def __enter__(self):
        global _context
        self.saved = _context
        _context = self.new
        return self.new

    def __exit__(self, *a):
        global _context
        _context = self.saved
        return False

def localcontext(ctx=None, **changes):
    if ctx is not None and not isinstance(ctx, Context):
        raise TypeError('optional argument must be a context')
    new = (_context if ctx is None else ctx).copy()
    for name in changes:
        if name in ('flags', 'traps'):
            new._signals(name, changes[name])
        elif name in ('prec', 'rounding', 'Emin', 'Emax', 'capitals', 'clamp'):
            setattr(new, name, changes[name])
        else:
            _unexpected([name])
    return ContextManager(new)

def _read(text):
    # the number a text stands for, None for a wrong text
    text = text.strip().replace('_', '').lower()
    sign = int(text[:1] == '-')
    if text[:1] in ('+', '-'):
        text = text[1:]
    if text in ('inf', 'infinity'):
        return _make(sign, 0, 0, 'F')
    if text[:3] == 'nan' or text[:4] == 'snan':
        load = text[3 + (text[0] == 's'):]
        return _make(sign, _numtext.number(load or '0'), 0, 'N' if text[0] == 's' else 'n') if not load or load.isdecimal() else None
    head, mark, power = text.partition('e')
    whole, _, part = head.partition('.')
    bare = power[1:] if power[:1] in ('+', '-') else power
    if not (whole + part).isdecimal() or mark and not bare.isdecimal():
        return None
    return _make(sign, _numtext.number(whole + part), (int(power) if mark else 0) - len(part))

def _round_int(n, drop, rounding, sign):
    # n // 10**drop, rounded by the rule
    if drop <= 0:
        return n * 10 ** -drop
    p = 10 ** drop
    q, r = divmod(n, p)
    if r == 0:
        return q
    half = r * 2
    if rounding == ROUND_HALF_EVEN:
        up = half > p or (half == p and q % 2 == 1)
    elif rounding == ROUND_HALF_UP:
        up = half >= p
    elif rounding == ROUND_HALF_DOWN:
        up = half > p
    elif rounding == ROUND_UP:
        up = True
    elif rounding == ROUND_DOWN:
        up = False
    elif rounding == ROUND_CEILING:
        up = not sign
    elif rounding == ROUND_FLOOR:
        up = sign
    else:
        up = q % 5 == 0
    return q + 1 if up else q

def _make(sign, n, e, special=None):
    d = object.__new__(Decimal)
    d._sign, d._int, d._exp, d._special = sign, n, e, special
    return d

_size = _numtext.size # how many digits a whole number has

def _tell(signals, c, told):
    # a signal may be an error: so those of one operation are reported together, by the caller if he gives a list
    if told is None:
        c._report(signals)
    else:
        told.extend(signals)

def _overflow(sign, c, told):
    _tell((Overflow, Inexact, Rounded), c, told)
    if c.rounding in _NEAREST or c.rounding == ROUND_UP or c.rounding == (ROUND_FLOOR if sign else ROUND_CEILING):
        return _make(sign, 0, 0, 'F')
    return _make(sign, 10 ** c.prec - 1, c.Emax - c.prec + 1)

def _finish(sign, n, e, c, told=None):
    # The number n * 10**e with its sign, as the context c allows it: not more digits than its precision, inside its limits.
    prec = c.prec
    tiny, top = c.Emin - prec + 1, c.Emax - prec + 1
    if not n:
        inside = min(max(e, tiny), top if c.clamp else c.Emax)
        if inside != e:
            _tell((Clamped,), c, told)
        return _make(sign, 0, inside)
    size = _size(n)
    least = size + e - prec # the last place that is kept
    if least > top:
        return _overflow(sign, c, told)
    small = least < tiny
    if small:
        least = tiny
    if e < least:
        drop = least - e
        if drop > size:
            n, drop = 1, 2 # far below the last place
        q = _round_int(n, drop, c.rounding, sign)
        changed = q * 10 ** drop != n
        if _size(q) > prec:
            q //= 10
            least += 1
        if least > top:
            return _overflow(sign, c, told)
        signals = [Rounded]
        if changed:
            signals.append(Inexact)
        if small:
            signals.append(Subnormal)
            if changed:
                signals.append(Underflow)
            if not q:
                signals.append(Clamped)
        _tell(signals, c, told)
        return _make(sign, q, least)
    signals = [Subnormal] if small else []
    if c.clamp and e > top:
        signals.append(Clamped)
        n, e = n * 10 ** (e - top), top
    if signals:
        _tell(signals, c, told)
    return _make(sign, n, e)

def _fix(d, c):
    if not d._special:
        return _finish(d._sign, d._int, d._exp, c)
    return _nan(c, d) if d._special != 'F' else d

def _nan(c, *numbers):
    # What comes out when one of the numbers is a NaN; None when none is.
    for d in numbers:
        if d._special == 'N':
            c._report((InvalidOperation,))
            return _make(d._sign, d._int % 10 ** (c.prec - c.clamp), 0, 'n')
    for d in numbers:
        if d._special == 'n':
            return _make(d._sign, d._int % 10 ** (c.prec - c.clamp), 0, 'n')
    return None

def _whole(x):
    # a Decimal or a whole number, as the methods take them
    if isinstance(x, Decimal):
        return x
    if isinstance(x, int):
        return Decimal(x)
    raise TypeError(f'conversion from {type(x).__name__} to Decimal is not supported')

def _given(context):
    if context is not None and not isinstance(context, Context):
        raise TypeError('optional argument must be a context')
    return context or _context

def _operand(x):
    return x if isinstance(x, Decimal) else Decimal(x) if isinstance(x, int) else None

def _order(a, b):
    # -1, 0 or 1 for a < b, a == b, a > b (no NaN)
    if a._special or b._special:
        x, y = ((1 - 2 * d._sign) * (d._special == 'F') for d in (a, b))
        return (x > y) - (x < y)
    if not a._int or not b._int:
        return (1 - 2 * a._sign) * (a._int > 0) - (1 - 2 * b._sign) * (b._int > 0)
    side = 1 - 2 * a._sign
    if a._sign != b._sign:
        return side
    x, y = a.adjusted(), b.adjusted()
    if x == y:
        x, y = a._int, b._int
        gap = a._exp - b._exp
        if gap > 0:
            x *= 10 ** gap
        elif gap:
            y *= 10 ** -gap
    return side * ((x > y) - (x < y))

def _total_key(d):
    # compare_total() puts numbers that are equal in order, too: by the exponent; NaN come last.
    return {None: 0, 'F': 1, 'N': 2, 'n': 3}[d._special]

def _total(a, b):
    if a._sign != b._sign:
        return -1 if a._sign else 1
    side = 1 - 2 * a._sign
    x, y = _total_key(a), _total_key(b)
    if x == y and x == 0:
        o = _order(a, b)
        return o if o else side * ((a._exp > b._exp) - (a._exp < b._exp))
    if x == y:
        x, y = a._int, b._int
    return side * ((x > y) - (x < y))

def _sum(a, b, flip, c):
    # a + b, or a - b with flip
    sign = b._sign ^ flip
    if a._special or b._special:
        nan = _nan(c, a, b)
        if nan is not None:
            return nan
        if a._special and b._special and a._sign != sign:
            return c._invalid()
        return a if a._special else _make(sign, 0, 0, 'F')
    x, y, e, gap = a._int, b._int, a._exp, a._exp - b._exp
    far = c.prec + 3 + max(_size(x), _size(y)) if gap > 50 or gap < -50 else 0
    if gap > 0:
        e = b._exp
        if x and far and gap > far:
            e, x, y = a._exp - far, x * 10 ** far, 1 if y else 0
        elif x:
            x *= 10 ** gap
    elif y:
        if far and -gap > far:
            e, y, x = b._exp - far, y * 10 ** far, 1 if x else 0
        elif gap:
            y *= 10 ** -gap
    s = (-x if a._sign else x) + (-y if sign else y)
    if not s:
        return _finish(a._sign if a._sign == sign else int(c.rounding == ROUND_FLOOR), 0, e, c)
    return _finish(int(s < 0), abs(s), e, c)

def _no_divisor(a, b, c, signal, why=None):
    # division by 0
    if not a._int and not a._special:
        return c._invalid(_DivisionUndefined)
    c._report((signal,))
    return _make(a._sign ^ b._sign, 0, 0, 'F') if signal is DivisionByZero else _make(0, 0, 0, 'n')

def _int_parts(a, b, c):
    # the whole quotient of two numbers without their signs, and the rest as a whole number in units of 10**e; None: too many digits
    e = min(a._exp, b._exp)
    if not a._int:
        return 0, 0, e
    if a.adjusted() - b.adjusted() > c.prec:
        return None
    if a.adjusted() < b.adjusted() - 1:
        q, r = 0, a._int * 10 ** (a._exp - e)
    else:
        q, r = divmod(a._int * 10 ** (a._exp - e), b._int * 10 ** (b._exp - e))
    return None if q >= 10 ** c.prec else (q, r, e)

# ----- e**x, logarithms and powers: worked out in whole numbers, with more digits until the rounding is sure -----
_ln10_kept = (0, 2)

def _ln10(p):
    # ln(10) * 10**p
    global _ln10_kept
    if _ln10_kept[0] < p:
        w = p + 20
        one, total = 10 ** w, 0
        for times, m in (46, 31), (34, 49), (20, 161):
            t = s = one // m
            k = 3
            while t:
                t //= m * m
                s += t // k
                k += 2
            total += times * s
        _ln10_kept = (w - 5, total // 10 ** 5)
    return _ln10_kept[1] // 10 ** (_ln10_kept[0] - p)

def _exp_digits(x, p):
    # e**(x / 10**(p + 10)): (m, q, slip) with the result m * 10**(q - p), 1 <= m / 10**p < 10, m not further off than slip
    q, r = divmod(x, _ln10(p + 10))
    one = 10 ** p
    halvings = int(p ** 0.5) + 2
    r = (r // 10 ** 10) >> halvings
    t = m = one
    k = 1
    while t:
        t = t * r // (one * k)
        m += t
        k += 1
    for _ in range(halvings):
        m = m * m // one
    return m, q, (k + 8) << (halvings + 4)

def _ln_digits(n, e, p):
    # (ln(n * 10**e) * 10**p, slip)
    size = _size(n)
    one, k = 10 ** p, e + size - 1
    m = n * 10 ** (p - size + 1) if p >= size - 1 else n // 10 ** (size - 1 - p)
    roots = int(p ** 0.5) + 2
    for _ in range(roots):
        m = _math.isqrt(m * one)
    z = (m - one) * one // (m + one)
    square = z * z // one
    s = t = z
    j = 3
    while t > 0:
        t = t * square // one
        s += t // j
        j += 2
    return (s << (roots + 1)) + k * _ln10(p), ((j + 8) << (roots + 1)) + 2 * abs(k) + 2

def _sure(m, slip, prec, rounding, sign):
    # Does m keep its rounding to prec digits when it moves by slip?
    low, high = m - slip, m + slip
    drop = _size(m) - prec
    return low > 0 and drop > 1 and _size(low) == _size(high) and _round_int(low, drop, rounding, sign) == _round_int(high, drop, rounding, sign)

def _exp(d, c):
    x, e = (-d._int if d._sign else d._int), d._exp
    if d.adjusted() > _size(c.Emax) + 3:
        return _finish(0, 1, c.Emin - 2 * c.prec if d._sign else c.Emax + 1, c)
    if _order(d.copy_abs(), _make(0, 9, -c.prec - 1)) <= 0:
        c._report((Inexact, Rounded))
        return _make(0, 10 ** (c.prec - 1), 1 - c.prec)
    extra = 10
    while True:
        p = c.prec + extra
        shift = e + p + 10
        scaled = x * 10 ** shift if shift >= 0 else x // 10 ** -shift
        m, q, slip = _exp_digits(scaled, p)
        if _sure(m, slip, c.prec, c.rounding, 0) or extra > 3000:
            return _finish(0, m * 10 + 1, q - p - 1, c)
        if m - slip <= 10 ** p <= m + slip: # next to 1
            over = not d._sign
            return _finish(0, 10 ** (c.prec + 5) + (1 if over else -1), -c.prec - 5, c)
        extra *= 3

def _log(d, c, ten):
    n, e = d._int, d._exp
    p = c.prec + 10
    while True:
        m, slip = _ln_digits(n, e, p)
        if ten:
            m, slip = m * 10 ** p // _ln10(p), slip + abs(m) // 10 ** p + 4
        sign, m = int(m < 0), abs(m)
        if _sure(m, slip, c.prec, c.rounding, sign) or p > 20000:
            return _finish(sign, m * 10 + 1, -p - 1, c)
        p += max(10, c.prec + _size(slip) + 3 - _size(m)) if m > slip else p

def _hand_over(c, *steps):
    # what happened inside an operation, told at its end
    c._report([s for s in _SIGNALS if any(w.flags[s] for w in steps)])

def _power(a, y, whole, sign, c):
    # a ** y as the library libmpdec works it out, which Python uses: y whole by multiplying, otherwise e ** (y * ln(a))
    end, far = c._quiet(), a.adjusted()
    # so large or so small that it is over the limit for sure?
    if far > 0 or far < -1:
        low = _size(far if far > 0 else -far - 1) - 1
    else:
        low = _sum(a.copy_abs(), _make(0, 1, 0), 1, Context(MAX_PREC, traps=[])).adjusted() - (1 if far else 2)
    small = (far < 0) != bool(y._sign)
    if low + y.adjusted() > _size(-c.Etiny() if small else c.Emax):
        d = _finish(sign, 1, c.Etiny() - 1 if small else MAX_EMAX, end)
        _hand_over(c, end)
        return d
    if not whole:
        w = Context(max(_size(a._int), c.prec) + 23, ROUND_HALF_EVEN, MIN_EMIN, MAX_EMAX, traps=[])
        d = _exp(_log(a, w, False).__mul__(y, w), w)
        if d == 1:
            d = _make(0, 10 ** (c.prec - 1), 1 - c.prec)
        d = _finish(0, d._int, d._exp, end)
        end.flags[Inexact] = end.flags[Rounded] = True
        _hand_over(c, end)
        return d
    n = abs(int(y))
    w = c._quiet(prec=c.prec + _size(y._int) + y._exp + 2 + y._sign, rounding=ROUND_HALF_EVEN, clamp=0)
    if not y._sign and n * _size(a._int) <= w.prec and c.Emin <= far * n and (far + 1) * n <= c.Emax:
        return _finish(sign, a._int ** n, a._exp * n, c)
    b = d = _make(0, 1, 0).__truediv__(a, w) if y._sign else a
    for bit in bin(n)[3:]:
        d = d.__mul__(d, w)
        if bit == '1':
            d = d.__mul__(b, w)
        if d._special or not d._int and w.flags[Clamped]:
            break
    d = _finish(sign, 1, MAX_EMAX, end) if d._special else _finish(sign, d._int, d._exp, end)
    _hand_over(c, w, end)
    return d

class Decimal:
    __slots__ = ('_sign', '_int', '_exp', '_special')

    def __new__(cls, value='0', context=None):
        self = object.__new__(cls)
        self._special = None
        if context is not None and not isinstance(context, Context):
            raise TypeError('optional argument must be a context')
        if isinstance(value, str):
            parts = _numtext.read(value)
            if parts is not None:
                self._sign, self._int, self._exp = parts
                return self
            d = _read(value)
            if d is None or not MIN_ETINY <= d._exp <= MAX_EMAX - (_size(d._int) - 1 if d._int else 0):
                return (context or _context)._invalid(_ConversionSyntax if d is None else None)
            self._sign, self._int, self._exp, self._special = d._sign, d._int, d._exp, d._special
            return self
        if isinstance(value, int):
            self._sign, self._int, self._exp = int(value < 0), abs(int(value)), 0
        elif isinstance(value, Decimal):
            self._sign, self._int, self._exp, self._special = value._sign, value._int, value._exp, value._special
        elif isinstance(value, float):
            (context or _context)._report((FloatOperation,))
            self._sign = int(_math.copysign(1, value) < 0)
            if value != value or value in (_math.inf, -_math.inf):
                self._int, self._exp, self._special = 0, 0, 'n' if value != value else 'F'
                return self
            n, d = abs(value).as_integer_ratio()
            k = d.bit_length() - 1
            self._int, self._exp = n * 5 ** k, -k
        elif isinstance(value, (tuple, list)):
            if len(value) != 3:
                raise ValueError('argument must be a sequence of length 3')
            sign, digits, e = value
            if not isinstance(sign, int) or sign not in (0, 1):
                raise ValueError('sign must be an integer with the value 0 or 1')
            if isinstance(e, str):
                if e not in ('F', 'n', 'N'):
                    raise ValueError("string argument in the third position must be 'F', 'n' or 'N'")
                self._special = e
            elif not isinstance(e, int):
                raise ValueError('exponent must be an integer')
            n = 0
            for x in digits if isinstance(digits, (tuple, list)) else [None]:
                if not isinstance(x, int) or not 0 <= x <= 9:
                    raise ValueError('coefficient must be a tuple of digits')
                n = n * 10 + x
            self._sign, self._int, self._exp = int(sign), 0 if e == 'F' else n, 0 if self._special else int(e)
        else:
            raise TypeError(f'conversion from {type(value).__name__} to Decimal is not supported')
        return self

    @classmethod
    def from_float(cls, f):
        if not isinstance(f, (int, float)):
            raise TypeError('argument must be int or float')
        with localcontext() as c:
            c.traps[FloatOperation] = False
            return cls(f)

    @classmethod
    def from_number(cls, number):
        if not isinstance(number, (int, float, Decimal)):
            raise TypeError(f'conversion from {type(number).__name__} to Decimal is not supported')
        return cls(number)

    # ----- texts -----
    def _text(self, engineering, c):
        sign = '-' if self._sign else ''
        if self._special:
            return sign + {'F': 'Infinity', 'n': 'NaN', 'N': 'sNaN'}[self._special] + (_numtext.digits(self._int) if self._int else '')
        digits, e = _numtext.digits(self._int), self._exp
        left = e + len(digits) # digits before the point, when it stands in its place
        if e <= 0 and left > -6:
            dot = left
        elif not engineering:
            dot = 1
        elif self._int:
            dot = (left - 1) % 3 + 1
        else:
            dot = (left + 1) % 3 - 1
        if dot <= 0:
            digits = '0.' + '0' * -dot + digits
        elif dot < len(digits):
            digits = digits[:dot] + '.' + digits[dot:]
        else:
            digits += '0' * (dot - len(digits))
        return sign + digits + ('' if left == dot else f'{"E" if (c or _context).capitals else "e"}{left - dot:+d}')

    def __str__(self):
        return self._text(False, None)

    def __repr__(self):
        return f"Decimal('{self._text(False, None)}')"

    def to_eng_string(self, context=None):
        return self._text(True, context)

    def _sci(self, context=None):
        return self._text(False, context)

    def __format__(self, spec, context=None):
        if not isinstance(spec, str):
            raise TypeError('format arg must be str')
        p = _numtext.parse(spec)
        if p is None or p[-1] not in 'eEfFgGn%' or (p[1] and p[5]):
            raise ValueError('invalid format string')
        prec, t = p[8], p[-1]
        kind = {'': 'g', 'n': 'g'}.get(t, t.lower())
        tail = '%' if t == '%' else ''
        if self._special:
            return _numtext.layout(p, self._sign, self.copy_abs()._text(False, None), '', tail)
        n, e, rounding = self._int, self._exp + 2 * (t == '%'), (context or _context).rounding
        if prec is not None and kind in 'f%':
            n, e = _round_int(n, -prec - e, rounding, self._sign), -prec
        elif prec is not None and n:
            figures = prec + 1 if kind == 'e' else max(prec, 1)
            drop = _size(n) - figures
            if drop > 0 or kind == 'e':
                n, e = _round_int(n, drop, rounding, self._sign), e + drop
                if _size(n) > figures: # like 9.99 rounded to 10.0
                    n, e = n // 10, e + 1
        if not n and e > 0 and kind in 'f%':
            e = 0
        digits = _numtext.digits(n)
        left = e + len(digits)
        if kind in 'f%' or (kind == 'g' and e <= 0 and left > -6):
            dot = left
        else:
            dot = 1 if kind == 'g' or n or prec is None else 1 - prec
        if kind == 'e' or left != dot:
            big = t in ('E', 'G') or (not t and (context or _context).capitals)
            tail = f'{"E" if big else "e"}{left - dot:+d}'
        digits += '0' * (dot - len(digits))
        whole, part = (digits[:dot], digits[dot:]) if dot > 0 else ('0', '0' * -dot + digits)
        return _numtext.layout(p, self._sign and (n or not p[3]), whole, part, tail)

    # ----- other kinds of numbers -----
    def _finite(self, what):
        if self._special:
            raise (OverflowError if self._special == 'F' else ValueError)(f'cannot convert {"Infinity" if self._special == "F" else "NaN"} to {what}')

    def __float__(self):
        if self._special == 'N':
            raise ValueError('cannot convert signaling NaN to float')
        if self._special:
            return float('nan' if self._special == 'n' else '-inf' if self._sign else 'inf')
        return float(self._text(False, None))

    def __complex__(self):
        return complex(float(self))

    def __int__(self):
        self._finite('integer')
        n = self._int * 10 ** self._exp if self._exp >= 0 else self._int // 10 ** -self._exp if -self._exp <= _size(self._int) else 0
        return -n if self._sign else n

    __trunc__ = __int__

    def __floor__(self):
        self._finite('integer')
        return int(self.to_integral_value(ROUND_FLOOR))

    def __ceil__(self):
        self._finite('integer')
        return int(self.to_integral_value(ROUND_CEILING))

    def __round__(self, n=None):
        if n is None:
            self._finite('integer')
            return int(self.to_integral_value(ROUND_HALF_EVEN))
        if not isinstance(n, int):
            raise TypeError('optional arg must be an integer')
        return self.quantize(_make(0, 1, -n))

    def __bool__(self):
        return bool(self._int or self._special)

    def as_integer_ratio(self):
        self._finite('integer ratio')
        if not self._int:
            return 0, 1
        n, d = (self._int * 10 ** self._exp, 1) if self._exp >= 0 else (self._int, 10 ** -self._exp)
        g = _math.gcd(n, d)
        return (-n if self._sign else n) // g, d // g

    def as_tuple(self):
        digits = () if self._special and self._special != 'F' and not self._int else tuple(map(int, _numtext.digits(self._int)))
        return DecimalTuple(self._sign, digits, self._special or self._exp)

    def __hash__(self):
        if self._special:
            if self._special == 'N':
                raise TypeError('Cannot hash a signaling NaN value')
            return object.__hash__(self) if self._special == 'n' else -314159 if self._sign else 314159
        h = self._int * pow(10 if self._exp >= 0 else pow(10, _HASH_MODULUS - 2, _HASH_MODULUS), abs(self._exp), _HASH_MODULUS) % _HASH_MODULUS
        h = -h if self._sign else h
        return -2 if h == -1 else h

    @property
    def real(self):
        return self

    @property
    def imag(self):
        return Decimal(0)

    def conjugate(self):
        return self

    def __copy__(self):
        return self

    def __deepcopy__(self, memo):
        return self

    def __reduce__(self):
        return type(self), (str(self),)

    # ----- comparisons -----
    def _compared(self, other, equal):
        # (a, b) to compare instead of (self, other), or None
        if isinstance(other, Decimal):
            return self, other
        if isinstance(other, int):
            return self, Decimal(other)
        if equal and isinstance(other, complex) and other.imag == 0:
            other = other.real
        if isinstance(other, float):
            if equal:
                _context.flags[FloatOperation] = True
            else:
                _context._report((FloatOperation,))
            return self, Decimal.from_float(other)
        if isinstance(other, _numbers.Rational):
            return (self if self._special else _make(self._sign, self._int * other.denominator, self._exp)), Decimal(other.numerator)
        return None

    def __eq__(self, other):
        pair = self._compared(other, True)
        if pair is None:
            return NotImplemented
        a, b = pair
        if a._special in ('n', 'N') or b._special in ('n', 'N'):
            if 'N' in (a._special, b._special):
                _context._invalid()
            return False
        return _order(a, b) == 0

    def _less(self, other, sides):
        pair = self._compared(other, False)
        if pair is None:
            return NotImplemented
        a, b = pair
        if a._special in ('n', 'N') or b._special in ('n', 'N'):
            _context._invalid()
            return False
        return _order(a, b) in sides

    def __lt__(self, other):
        return self._less(other, (-1,))

    def __le__(self, other):
        return self._less(other, (-1, 0))

    def __gt__(self, other):
        return self._less(other, (1,))

    def __ge__(self, other):
        return self._less(other, (0, 1))

    def compare(self, other, context=None):
        other = _whole(other)
        nan = _nan(_given(context), self, other)
        return Decimal(_order(self, other)) if nan is None else nan

    def compare_signal(self, other, context=None):
        other, c = _whole(other), _given(context)
        if self.is_nan() or other.is_nan():
            c._report((InvalidOperation,))
            return _nan(c, self, other)
        return Decimal(_order(self, other))

    def compare_total(self, other, context=None):
        return Decimal(_total(self, _whole(other)))

    def compare_total_mag(self, other, context=None):
        return Decimal(_total(self.copy_abs(), _whole(other).copy_abs()))

    def _chosen(self, other, c, largest, size_only):
        other, c = _whole(other), c or _context
        if self._special in ('n', 'N') or other._special in ('n', 'N'):
            if self._special == 'n' and other._special in (None, 'F'):
                return _fix(other, c)
            if other._special == 'n' and self._special in (None, 'F'):
                return _fix(self, c)
            return _nan(c, self, other)
        o = _order(self.copy_abs(), other.copy_abs()) if size_only else 0
        o = o or _order(self, other) or _total(self, other)
        return _fix(other if (o < 0) == largest else self, c)

    def max(self, other, context=None):
        return self._chosen(other, context, True, False)

    def min(self, other, context=None):
        return self._chosen(other, context, False, False)

    def max_mag(self, other, context=None):
        return self._chosen(other, context, True, True)

    def min_mag(self, other, context=None):
        return self._chosen(other, context, False, True)

    # ----- arithmetic -----
    def __add__(self, other, context=None):
        other = _operand(other)
        return NotImplemented if other is None else _sum(self, other, 0, context or _context)

    __radd__ = __add__

    def __sub__(self, other, context=None):
        other = _operand(other)
        return NotImplemented if other is None else _sum(self, other, 1, context or _context)

    def __rsub__(self, other, context=None):
        other = _operand(other)
        return NotImplemented if other is None else _sum(other, self, 1, context or _context)

    def __mul__(self, other, context=None):
        other = _operand(other)
        if other is None:
            return NotImplemented
        c, sign = context or _context, self._sign ^ other._sign
        if self._special or other._special:
            nan = _nan(c, self, other)
            if nan is not None:
                return nan
            return _make(sign, 0, 0, 'F') if self and other else c._invalid()
        return _finish(sign, self._int * other._int, self._exp + other._exp, c)

    __rmul__ = __mul__

    def __truediv__(self, other, context=None):
        other = _operand(other)
        if other is None:
            return NotImplemented
        c, sign = context or _context, self._sign ^ other._sign
        if self._special or other._special:
            nan = _nan(c, self, other)
            if nan is not None:
                return nan
            if self._special:
                return c._invalid() if other._special else _make(sign, 0, 0, 'F')
            c._report((Clamped,))
            return _make(sign, 0, c.Etiny())
        if not other._int:
            return _no_divisor(self, other, c, DivisionByZero)
        ideal = self._exp - other._exp
        if not self._int:
            return _finish(sign, 0, ideal, c)
        shift = max(_size(other._int) - _size(self._int) + c.prec + 1, 0)
        q, r = divmod(self._int * 10 ** shift, other._int)
        e = ideal - shift
        if r:
            return _finish(sign, q * 10 + 1, e - 1, c)
        while e < ideal and q % 10 == 0:
            q //= 10
            e += 1
        return _finish(sign, q, e, c)

    def __rtruediv__(self, other, context=None):
        other = _operand(other)
        return NotImplemented if other is None else other.__truediv__(self, context)

    def __floordiv__(self, other, context=None):
        other = _operand(other)
        if other is None:
            return NotImplemented
        c, sign = context or _context, self._sign ^ other._sign
        nan = _nan(c, self, other)
        if nan is not None:
            return nan
        if self._special:
            return c._invalid() if other._special else _make(sign, 0, 0, 'F')
        if other._special:
            return _make(sign, 0, 0)
        if not other._int:
            return _no_divisor(self, other, c, DivisionByZero)
        parts = _int_parts(self, other, c)
        return c._invalid(_DivisionImpossible) if parts is None else _finish(sign, parts[0], 0, c)

    def __rfloordiv__(self, other, context=None):
        other = _operand(other)
        return NotImplemented if other is None else other.__floordiv__(self, context)

    def __mod__(self, other, context=None):
        other = _operand(other)
        if other is None:
            return NotImplemented
        c = context or _context
        nan = _nan(c, self, other)
        if nan is not None:
            return nan
        if self._special:
            return c._invalid()
        if other._special:
            return _fix(self, c)
        if not other._int:
            return _no_divisor(self, other, c, InvalidOperation)
        parts = _int_parts(self, other, c)
        return c._invalid(_DivisionImpossible) if parts is None else _finish(self._sign, parts[1], parts[2], c)

    def __rmod__(self, other, context=None):
        other = _operand(other)
        return NotImplemented if other is None else other.__mod__(self, context)

    def __divmod__(self, other, context=None):
        other = _operand(other)
        if other is None:
            return NotImplemented
        c, sign, nothing = context or _context, self._sign ^ other._sign, _make(0, 0, 0, 'n')
        nan = _nan(c, self, other)
        if nan is not None:
            return nan, nan
        if self._special:
            c._invalid()
            return (nothing if other._special else _make(sign, 0, 0, 'F')), nothing
        if other._special:
            return _make(sign, 0, 0), _fix(self, c)
        if not other._int:
            if not self._int:
                return c._invalid(_DivisionUndefined), nothing
            c._report((InvalidOperation, DivisionByZero))
            return _make(sign, 0, 0, 'F'), nothing
        parts = _int_parts(self, other, c)
        if parts is None:
            return c._invalid(_DivisionImpossible), nothing
        told = []
        q, r = _finish(sign, parts[0], 0, c, told), _finish(self._sign, parts[1], parts[2], c, told)
        if told:
            c._report(told)
        return q, r

    def __rdivmod__(self, other, context=None):
        other = _operand(other)
        return NotImplemented if other is None else other.__divmod__(self, context)

    def remainder_near(self, other, context=None):
        other, c = _whole(other), _given(context)
        nan = _nan(c, self, other)
        if nan is not None:
            return nan
        if self._special:
            return c._invalid()
        if other._special:
            return _fix(self, c)
        if not other._int:
            return _no_divisor(self, other, c, InvalidOperation)
        parts = _int_parts(self, other, c)
        if parts is None:
            return c._invalid(_DivisionImpossible)
        q, r, e = parts
        if not r or self.adjusted() < other.adjusted() - 1:
            return _finish(self._sign, r, e, c)
        unit, sign = other._int * 10 ** (other._exp - e), self._sign
        if 2 * r + q % 2 > unit:
            q, r, sign = q + 1, unit - r, 1 - sign
        return c._invalid(_DivisionImpossible) if q >= 10 ** c.prec else _finish(sign, r, e, c)

    def fma(self, other, third, context=None):
        other, third, c = _whole(other), _whole(third), _given(context)
        if self._special or other._special:
            nan = _nan(c, self, other) if 'N' in (self._special, other._special) else _nan(c, third) if third._special == 'N' else _nan(c, self, other)
            if nan is not None:
                return nan
            if not self or not other:
                return c._invalid()
            return _sum(_make(self._sign ^ other._sign, 0, 0, 'F'), third, 0, c)
        return _sum(_make(self._sign ^ other._sign, self._int * other._int, self._exp + other._exp), third, 0, c)

    def __neg__(self, context=None):
        c = context or _context
        if self._special:
            nan = _nan(c, self)
            return self.copy_negate() if nan is None else nan
        return _finish((1 - self._sign) if self._int or c.rounding == ROUND_FLOOR else 0, self._int, self._exp, c)

    def __pos__(self, context=None):
        c = context or _context
        if self._special:
            return _fix(self, c)
        return _finish(self._sign if self._int or c.rounding == ROUND_FLOOR else 0, self._int, self._exp, c)

    def __abs__(self, context=None):
        c = context or _context
        if self._special in ('n', 'N'):
            return _nan(c, self)
        return _fix(self.copy_abs(), c)

    # ----- powers, roots and logarithms -----
    def __pow__(self, other, modulo=None, context=None):
        other, c = _operand(other), context or _context
        if other is None:
            return NotImplemented
        if modulo is not None:
            modulo = _operand(modulo)
            return NotImplemented if modulo is None else self._pow_mod(other, modulo, c)
        nan = _nan(c, self, other)
        if nan is not None:
            return nan
        places = min(-other._exp, _size(other._int) + 1) # of a whole number, behind its last digit
        whole = not other._special and (places <= 0 or other._int % 10 ** places == 0)
        sign = int(self._sign and whole and places >= 0 and other._int // 10 ** places % 2 == 1)
        if not self:
            return c._invalid() if not other else _make(sign, 0, 0, 'F' if other._sign else None)
        if self._sign and not whole:
            return c._invalid()
        size = _order(self.copy_abs(), _make(0, 1, 0))
        if other._special and size:
            return _make(0, 0, 0, 'F' if (size > 0) != bool(other._sign) else None)
        if not other:
            return _make(0, 1, 0)
        if self._special:
            return _make(sign, 0, 0, None if other._sign else 'F')
        if size:
            return _power(self, other, whole, sign, c)
        if not whole: # 1 ** 0.5
            c._report((Inexact, Rounded))
            return _make(0, 10 ** (c.prec - 1), 1 - c.prec)
        zeros = 0 if other._sign else -self._exp * int(other)
        if zeros > c.prec - 1: # 1.00 ** 3 is 1.000000
            zeros = c.prec - 1
            c._report((Rounded,))
        return _make(sign, 10 ** max(zeros, 0), -zeros)

    def __rpow__(self, other, modulo=None, context=None):
        other = _operand(other)
        return NotImplemented if other is None else other.__pow__(self, modulo, context)

    def _pow_mod(self, other, modulo, c):
        nan = _nan(c, self, other, modulo)
        if nan is not None:
            return nan
        if not all(d._special is None and d == d.to_integral_value() for d in (self, other, modulo)) or other._sign and other or not modulo or modulo.adjusted() >= c.prec or not self and not other:
            return c._invalid()
        n = pow(abs(int(self)), int(other), abs(int(modulo)))
        return _make(int(self._sign and int(other) % 2), n, 0)

    def sqrt(self, context=None):
        c = _given(context)
        if self._special:
            nan = _nan(c, self)
            return nan if nan is not None else c._invalid() if self._sign else self
        ideal = self._exp // 2
        if not self._int:
            return _finish(self._sign, 0, ideal, c)
        if self._sign:
            return c._invalid()
        n, e = (self._int * 10, self._exp - 1) if self._exp % 2 else (self._int, self._exp)
        shift = max(0, c.prec + 2 - (_size(n) + 1) // 2)
        n, e = n * 10 ** (2 * shift), e // 2 - shift
        r = _math.isqrt(n)
        if r * r != n:
            return self._half_even(0, r * 10 + 1, e - 1, c)
        while e < ideal and r % 10 == 0:
            r //= 10
            e += 1
        return self._half_even(0, r, e, c)

    def _half_even(self, sign, n, e, c):
        if c.rounding == ROUND_HALF_EVEN:
            return _finish(sign, n, e, c)
        rounding = c.rounding
        c.rounding = ROUND_HALF_EVEN
        try:
            return _finish(sign, n, e, c)
        finally:
            c.rounding = rounding

    def _transcendent(self, c, work, *more):
        rounding = c.rounding
        c.rounding = ROUND_HALF_EVEN
        try:
            return work(self, c, *more)
        finally:
            c.rounding = rounding

    def exp(self, context=None):
        c = _given(context)
        if self._special:
            nan = _nan(c, self)
            return nan if nan is not None else _make(0, 0, 0) if self._sign else self
        return self._transcendent(c, _exp) if self._int else _make(0, 1, 0)

    def ln(self, context=None):
        return self._logarithm(_given(context), False)

    def log10(self, context=None):
        return self._logarithm(_given(context), True)

    def _logarithm(self, c, ten):
        nan = _nan(c, self)
        if nan is not None:
            return nan
        if not self:
            return _make(1, 0, 0, 'F')
        if self._sign:
            return c._invalid()
        if self._special:
            return self
        size = _size(self._int)
        k = self._exp + size - 1
        if (ten or not k) and self._int == 10 ** (size - 1): # a power of 10
            return self._half_even(int(k < 0), abs(k), 0, c)
        return self._transcendent(c, _log, ten)

    # ----- rounding -----
    def quantize(self, exp, rounding=None, context=None):
        exp, c = _whole(exp), _given(context)
        if rounding is None:
            rounding = c.rounding
        elif rounding not in _ROUNDINGS:
            raise TypeError(_WRONG_ROUNDING)
        nan = _nan(c, self, exp)
        if nan is not None:
            return nan
        if self._special or exp._special:
            return self if self._special and exp._special else c._invalid()
        e = exp._exp
        if not c.Etiny() <= e <= c.Emax:
            return c._invalid()
        if not self._int:
            return _finish(self._sign, 0, e, c)
        if self.adjusted() > c.Emax or self.adjusted() - e + 1 > c.prec:
            return c._invalid()
        drop = e - self._exp
        n = _round_int(*((1, 2) if drop > _size(self._int) else (self._int, drop)), rounding, self._sign)
        if _size(n) > c.prec or (n and _size(n) + e - 1 > c.Emax):
            return c._invalid()
        told = [] if drop <= 0 else [Rounded, Inexact] if drop > _size(self._int) or n * 10 ** drop != self._int else [Rounded]
        d = _finish(self._sign, n, e, c, told)
        if told:
            c._report(told)
        return d

    def to_integral_exact(self, rounding=None, context=None):
        return self._integral(rounding, _given(context), True)

    def to_integral_value(self, rounding=None, context=None):
        return self._integral(rounding, _given(context), False)

    to_integral = to_integral_value

    def _integral(self, rounding, c, tell):
        if self._special:
            nan = _nan(c, self)
            return self if nan is None else nan
        if self._exp >= 0:
            return self
        if not self._int:
            return _make(self._sign, 0, 0)
        drop = -self._exp
        far = drop > _size(self._int)
        n = _round_int(*((1, 2) if far else (self._int, drop)), rounding or c.rounding, self._sign)
        if tell:
            c._report((Rounded, Inexact) if far or n * 10 ** drop != self._int else (Rounded,))
        return _make(self._sign, n, 0)

    def normalize(self, context=None):
        c = _given(context)
        d = _fix(self, c)
        if d._special:
            return d
        if not d._int:
            return _make(d._sign, 0, 0)
        n, e, top = d._int, d._exp, c.Etop() if c.clamp else c.Emax
        while n % 10 == 0 and e < top:
            n //= 10
            e += 1
        return _make(d._sign, n, e)

    def same_quantum(self, other, context=None):
        other = _whole(other)
        if self._special or other._special:
            return self.is_nan() and other.is_nan() or self.is_infinite() and other.is_infinite()
        return self._exp == other._exp

    def scaleb(self, other, context=None):
        other, c = _whole(other), _given(context)
        nan = _nan(c, self, other)
        if nan is not None:
            return nan
        if other._special or other._exp != 0 or other._int > 2 * (c.Emax + c.prec):
            return c._invalid()
        return self if self._special else _finish(self._sign, self._int, self._exp + int(other), c)

    def logb(self, context=None):
        c = _given(context)
        if self._special:
            nan = _nan(c, self)
            return self.copy_abs() if nan is None else nan
        if not self._int:
            c._report((DivisionByZero,))
            return _make(1, 0, 0, 'F')
        return _fix(Decimal(self.adjusted()), c)

    def _next(self, c, rounding, up):
        nan = _nan(c, self)
        if nan is not None:
            return nan
        if self._special:
            return self if bool(self._sign) != up else _make(self._sign, 10 ** c.prec - 1, c.Etop())
        quiet = c._quiet(rounding=rounding)
        near = _fix(self, quiet)
        return near if _order(near, self) else _sum(self, _make(int(not up), 1, c.Etiny() - 1), 0, quiet)

    def next_plus(self, context=None):
        return self._next(_given(context), ROUND_CEILING, True)

    def next_minus(self, context=None):
        return self._next(_given(context), ROUND_FLOOR, False)

    def next_toward(self, other, context=None):
        other, c = _whole(other), _given(context)
        nan = _nan(c, self, other)
        if nan is not None:
            return nan
        o = _order(self, other)
        if o == 0:
            return self.copy_sign(other)
        d = self.next_plus(c) if o < 0 else self.next_minus(c)
        if d._special:
            c._report((Overflow, Inexact, Rounded))
        elif d.adjusted() < c.Emin:
            c._report((Underflow, Subnormal, Inexact, Rounded) + (() if d._int else (Clamped,)))
        return d

    # ----- questions and small things -----
    def adjusted(self):
        return 0 if self._special else self._exp + _size(self._int) - 1

    def canonical(self, context=None):
        return self

    def radix(self):
        return Decimal(10)

    def copy_abs(self, context=None):
        return _make(0, self._int, self._exp, self._special)

    def copy_negate(self, context=None):
        return _make(1 - self._sign, self._int, self._exp, self._special)

    def copy_sign(self, other, context=None):
        return _make(_whole(other)._sign, self._int, self._exp, self._special)

    def _copy(self, context=None):
        return self

    def is_canonical(self, context=None):
        return True

    def is_finite(self, context=None):
        return not self._special

    def is_infinite(self, context=None):
        return self._special == 'F'

    def is_nan(self, context=None):
        return self._special in ('n', 'N')

    def is_qnan(self, context=None):
        return self._special == 'n'

    def is_snan(self, context=None):
        return self._special == 'N'

    def is_signed(self, context=None):
        return bool(self._sign)

    def is_zero(self, context=None):
        return not self._int and not self._special

    def is_normal(self, context=None):
        return bool(self._int) and not self._special and self.adjusted() >= (_given(context)).Emin

    def is_subnormal(self, context=None):
        return bool(self._int) and not self._special and self.adjusted() < (_given(context)).Emin

    def number_class(self, context=None):
        if self.is_nan():
            return 'sNaN' if self._special == 'N' else 'NaN'
        kind = 'Infinity' if self._special else 'Zero' if not self._int else 'Normal' if self.is_normal(context) else 'Subnormal'
        return '+-'[self._sign] + kind

for _name, _method, _count in [(n, n, 1) for n in ('exp', 'ln', 'log10', 'logb', 'sqrt', 'normalize', 'next_plus', 'next_minus', 'number_class', 'to_integral_value', 'to_integral_exact', 'to_eng_string', 'canonical', 'copy_abs', 'copy_negate',
        'is_canonical', 'is_finite', 'is_infinite', 'is_nan', 'is_qnan', 'is_snan', 'is_signed', 'is_zero', 'is_normal', 'is_subnormal')] + [
        ('abs', '__abs__', 1), ('plus', '__pos__', 1), ('minus', '__neg__', 1), ('to_sci_string', '_sci', 1), ('copy_decimal', '_copy', 1), ('add', '__add__', 2), ('subtract', '__sub__', 2), ('multiply', '__mul__', 2),
        ('divide', '__truediv__', 2), ('divide_int', '__floordiv__', 2), ('remainder', '__mod__', 2), ('divmod', '__divmod__', 2), ('fma', 'fma', 3)] + [(n, n, 2) for n in ('remainder_near', 'compare', 'compare_signal',
        'compare_total', 'compare_total_mag', 'max', 'min', 'max_mag', 'min_mag', 'quantize', 'same_quantum', 'scaleb', 'copy_sign', 'next_toward')]:
    _context_method(_name, _method, _count)
del _name, _method, _count, _context_method

DefaultContext = Context()
BasicContext = Context(9, ROUND_HALF_UP, traps=[DivisionByZero, Overflow, InvalidOperation, Clamped, Underflow])
ExtendedContext = Context(9, ROUND_HALF_EVEN, traps=[])
_numbers.Number.register(Decimal)
`;
PY_SRC.calendar = String.raw`
import datetime as _datetime
from enum import IntEnum as _IntEnum

class IllegalMonthError(ValueError):
    def __init__(self, month):
        self.month = month

    def __str__(self):
        return 'bad month number %r; must be 1-12' % self.month

class IllegalWeekdayError(ValueError):
    def __init__(self, weekday):
        self.weekday = weekday

    def __str__(self):
        return 'bad weekday number %r; must be 0 (Monday) to 6 (Sunday)' % self.weekday

class Month(_IntEnum):
    JANUARY = 1
    FEBRUARY = 2
    MARCH = 3
    APRIL = 4
    MAY = 5
    JUNE = 6
    JULY = 7
    AUGUST = 8
    SEPTEMBER = 9
    OCTOBER = 10
    NOVEMBER = 11
    DECEMBER = 12

    def __repr__(self):
        return 'calendar.' + self._name_

class Day(_IntEnum):
    MONDAY = 0
    TUESDAY = 1
    WEDNESDAY = 2
    THURSDAY = 3
    FRIDAY = 4
    SATURDAY = 5
    SUNDAY = 6

    def __repr__(self):
        return 'calendar.' + self._name_

JANUARY, FEBRUARY, MARCH, APRIL, MAY, JUNE, JULY, AUGUST, SEPTEMBER, OCTOBER, NOVEMBER, DECEMBER = Month
MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY = Day

day_name = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
day_abbr = [d[:3] for d in day_name]
month_name = ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
month_abbr = [m[:3] for m in month_name]
mdays = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

def _validate_month(month):
    if not 1 <= month <= 12:
        raise IllegalMonthError(month)

def isleap(year):
    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)

def leapdays(y1, y2):
    y1 -= 1
    y2 -= 1
    return (y2 // 4 - y1 // 4) - (y2 // 100 - y1 // 100) + (y2 // 400 - y1 // 400)

def weekday(year, month, day):
    _validate_month(month)
    if month < 3:
        month += 12
        year -= 1
    k = year % 100
    j = year // 100
    h = (day + 13 * (month + 1) // 5 + k + k // 4 + j // 4 + 5 * j) % 7
    return Day((h + 5) % 7)

def _monthlen(year, month):
    return mdays[month] + (month == 2 and isleap(year))

def _prevmonth(year, month):
    return (year - 1, 12) if month == 1 else (year, month - 1)

def _nextmonth(year, month):
    return (year + 1, 1) if month == 12 else (year, month + 1)

def monthrange(year, month):
    _validate_month(month)
    return weekday(year, month, 1), _monthlen(year, month)

class Calendar:
    def __init__(self, firstweekday=0):
        self.firstweekday = firstweekday

    def getfirstweekday(self):
        return self._firstweekday % 7

    def setfirstweekday(self, firstweekday):
        self._firstweekday = firstweekday

    firstweekday = property(getfirstweekday, setfirstweekday)

    def iterweekdays(self):
        for i in range(self.firstweekday, self.firstweekday + 7):
            yield i % 7

    def itermonthdays(self, year, month):
        day1, ndays = monthrange(year, month)
        days_before = (day1 - self.firstweekday) % 7
        yield from [0] * days_before
        yield from range(1, ndays + 1)
        yield from [0] * ((self.firstweekday - day1 - ndays) % 7)

    def itermonthdays2(self, year, month):
        for i, d in enumerate(self.itermonthdays(year, month), self.firstweekday):
            yield d, i % 7

    def itermonthdays3(self, year, month):
        day1, ndays = monthrange(year, month)
        days_before = (day1 - self.firstweekday) % 7
        days_after = (self.firstweekday - day1 - ndays) % 7
        y, m = _prevmonth(year, month)
        end = _monthlen(y, m) + 1
        for d in range(end - days_before, end):
            yield y, m, d
        for d in range(1, ndays + 1):
            yield year, month, d
        y, m = _nextmonth(year, month)
        for d in range(1, days_after + 1):
            yield y, m, d

    def itermonthdays4(self, year, month):
        for i, (y, m, d) in enumerate(self.itermonthdays3(year, month)):
            yield y, m, d, (self.firstweekday + i) % 7

    def itermonthdates(self, year, month):
        for y, m, d in self.itermonthdays3(year, month):
            yield _datetime.date(y, m, d)

    def monthdatescalendar(self, year, month):
        dates = list(self.itermonthdates(year, month))
        return [dates[i:i + 7] for i in range(0, len(dates), 7)]

    def monthdays2calendar(self, year, month):
        days = list(self.itermonthdays2(year, month))
        return [days[i:i + 7] for i in range(0, len(days), 7)]

    def monthdayscalendar(self, year, month):
        days = list(self.itermonthdays(year, month))
        return [days[i:i + 7] for i in range(0, len(days), 7)]

    def yeardatescalendar(self, year, width=3):
        months = [self.monthdatescalendar(year, m) for m in range(1, 13)]
        return [months[i:i + width] for i in range(0, len(months), width)]

    def yeardays2calendar(self, year, width=3):
        months = [self.monthdays2calendar(year, m) for m in range(1, 13)]
        return [months[i:i + width] for i in range(0, len(months), width)]

    def yeardayscalendar(self, year, width=3):
        months = [self.monthdayscalendar(year, m) for m in range(1, 13)]
        return [months[i:i + width] for i in range(0, len(months), width)]

class TextCalendar(Calendar):
    def prweek(self, theweek, width):
        print(self.formatweek(theweek, width), end='')

    def formatday(self, day, weekday, width):
        s = '' if day == 0 else '%2i' % day
        return s.center(width)

    def formatweek(self, theweek, width):
        return ' '.join(self.formatday(d, wd, width) for (d, wd) in theweek)

    def formatweekday(self, day, width):
        names = day_name if width >= 9 else day_abbr
        return names[day][:width].center(width)

    def formatweekheader(self, width):
        return ' '.join(self.formatweekday(i, width) for i in self.iterweekdays())

    def formatmonthname(self, theyear, themonth, width, withyear=True):
        _validate_month(themonth)
        s = month_name[themonth]
        if withyear:
            s = '%s %r' % (s, theyear)
        return s.center(width)

    def prmonth(self, theyear, themonth, w=0, l=0):
        print(self.formatmonth(theyear, themonth, w, l), end='')

    def formatmonth(self, theyear, themonth, w=0, l=0):
        w = max(2, w)
        l = max(1, l)
        s = self.formatmonthname(theyear, themonth, 7 * (w + 1) - 1)
        s = s.rstrip()
        s += '\n' * l
        s += self.formatweekheader(w).rstrip()
        s += '\n' * l
        for week in self.monthdays2calendar(theyear, themonth):
            s += self.formatweek(week, w).rstrip()
            s += '\n' * l
        return s

    def formatyear(self, theyear, w=2, l=1, c=6, m=3):
        w = max(2, w)
        l = max(1, l)
        c = max(2, c)
        colwidth = (w + 1) * 7 - 1
        v = []
        a = v.append
        a(repr(theyear).center(colwidth * m + c * (m - 1)).rstrip())
        a('\n' * l)
        header = self.formatweekheader(w)
        for (i, row) in enumerate(self.yeardays2calendar(theyear, m)):
            months = range(m * i + 1, min(m * (i + 1) + 1, 13))
            a('\n' * l)
            names = (self.formatmonthname(theyear, k, colwidth, False) for k in months)
            a(formatstring(names, colwidth, c).rstrip())
            a('\n' * l)
            headers = (header for k in months)
            a(formatstring(headers, colwidth, c).rstrip())
            a('\n' * l)
            height = max(len(cal) for cal in row)
            for j in range(height):
                weeks = []
                for cal in row:
                    if j >= len(cal):
                        weeks.append('')
                    else:
                        weeks.append(self.formatweek(cal[j], w))
                a(formatstring(weeks, colwidth, c).rstrip())
                a('\n' * l)
        return ''.join(v)

    def pryear(self, theyear, w=0, l=0, c=6, m=3):
        print(self.formatyear(theyear, w, l, c, m), end='')

c = TextCalendar()
firstweekday = c.getfirstweekday

def setfirstweekday(firstweekday):
    if not MONDAY <= firstweekday <= SUNDAY:
        raise IllegalWeekdayError(firstweekday)
    c.firstweekday = firstweekday

monthcalendar = c.monthdayscalendar
prweek = c.prweek
week = c.formatweek
weekheader = c.formatweekheader
prmonth = c.prmonth
month = c.formatmonth
calendar = c.formatyear
prcal = c.pryear

_colwidth = 7 * 3 - 1
_spacing = 6

def format(cols, colwidth=_colwidth, spacing=_spacing):
    print(formatstring(cols, colwidth, spacing))

def formatstring(cols, colwidth=_colwidth, spacing=_spacing):
    spacing *= ' '
    return spacing.join(c.center(colwidth) for c in cols)

EPOCH = 1970

def timegm(tuple):
    year, month, day, hour, minute, second = tuple[:6]
    days = _datetime.date(year, month, 1).toordinal() - _datetime.date(EPOCH, 1, 1).toordinal() + day - 1
    return ((days * 24 + hour) * 60 + minute) * 60 + second
`;
