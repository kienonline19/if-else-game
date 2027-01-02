# super(), __class__, locals(), globals(), exec() and __dict__.
import functools
def deco(f):
    @functools.wraps(f)
    def w(*a, **k): return f(*a, **k)
    return w
class A:
    def hi(self): return 'A.hi'
    @property
    def p(self): return 'A.p'
    @staticmethod
    def s(): return 'A.s'
    @classmethod
    def c(cls): return 'A.c ' + cls.__name__
class B(A):
    @deco
    def hi(self): return 'B+' + super().hi()
    @property
    def p(self): return 'B+' + super().p
    @classmethod
    def c(cls): return 'B+' + super().c()
    @functools.cached_property
    def q(self): return 'q+' + super().hi()
    def who(self): return __class__.__name__
    def nest(self):
        def g(): return super(B, self).hi() + '|' + __class__.__name__
        return g()
    def comp(self): return [__class__.__name__ for _ in range(2)]
    f = lambda self: super().hi()
b = B()
print(b.hi(), b.p, B.c(), b.q, b.who(), b.nest(), b.comp(), b.f())
class M(type):
    def __new__(m, n, bs, d):
        d = dict(d)
        c = super().__new__(m, n, bs, d)
        c.made = c.start() if 'start' in d else None
        return c
class P(metaclass=M):
    @classmethod
    def start(cls): return 'P'
class Q(P):
    @classmethod
    def start(cls): return 'Q' + super().start()
    @deco
    def z(self): return super().__init__()
print(Q.made, Q().z())
class Reg:
    def __init_subclass__(cls, **kw):
        super().__init_subclass__(**kw); cls.reg = cls().name()
class R1(Reg):
    def name(self): return 'r1' + str(super().__hash__() == hash(self))
print(R1.reg)
def outer():
    class X:
        def a(self): return __class__
    return X
print(outer()().a().__name__)
def f():
    x = 1
    locals()['x'] = 5
    exec('x = 7; z = 3')
    print(x, sorted(locals()))
    try: z
    except NameError as e: print(e)
    print(eval('x + 1'), vars() == locals())
    def g(): return x
    return g()
print(f())
class A:
    for i in range(3): locals()[f'N{i}'] = i
    print(sorted(k for k in locals() if k[0] != '_'), sorted(k for k in dir() if k[0] != '_'))
    exec('q = 9')
    del i
print([k for k in vars(A) if k.startswith('N')], A.q, hasattr(A, 'i'))
locals()['top'] = 4
print(top)
exec('k = top + 1')
print(k)
d = {}
exec('a = 1\nb = a + 1', d)
print(d['b'])
def h():
    try: super()
    except RuntimeError as e: print(e)
h()
def h2(x):
    try: super()
    except RuntimeError as e: print(e)
h2(1)
class S:
    def m(self):
        def inner():
            try: return super()
            except RuntimeError as e: return str(e)
        return inner()
    def n(self): return [super().__class__.__name__ for _ in 'a'], [type(super(S, self)).__name__ for _ in 'a']
    def gen(self):
        yield super().__init__()
        yield __class__
print(S().m(), S().n(), list(S().gen()))
try: __class__
except NameError as e: print(e)
class AutoDict(dict):
    def __missing__(self, k):
        if k.startswith('__'): raise KeyError(k)
        v = self[k] = len([x for x in self if x[0] != '_']); return v
class AutoMeta(type):
    @classmethod
    def __prepare__(m, n, b): return AutoDict()
class Seq(metaclass=AutoMeta):
    ZERO
    ONE
    TWO
print(Seq.ZERO, Seq.ONE, Seq.TWO)
class Ann(type):
    def __new__(m, n, b, d): return super().__new__(m, n, b, {**d})
class AA(metaclass=Ann):
    x: int
    y: str = 'a'
print(AA.__annotations__)
def upper(name, bases, attrs): return type(name, bases, {k if k.startswith('__') else k.upper(): v for k, v in attrs.items()})
class U(metaclass=upper):
    def hi(self): return __class__.__name__ + super().__repr__()[:3]
print(U().HI())
from dataclasses import dataclass, field
@dataclass(order=True)
class D:
    a: int
    b: list = field(default_factory=list, repr=False)
    def show(self): return super().__repr__()[:3] + repr(self)
print(D.__dataclass_params__, D(1).show())
import types
def t(f):
    try: print(repr(f()))
    except Exception as e: print(type(e).__name__, e)
class Bunch:
    def __init__(self, **kw): self.__dict__.update(kw)
    def __repr__(self): return 'Bunch(' + ', '.join(f'{k}={v!r}' for k, v in self.__dict__.items()) + ')'
b = Bunch(a=1, b='x')
print(b, b.a, b.b, len(b.__dict__), 'a' in b.__dict__, 'z' in vars(b))
b.__dict__['c'] = [1]
b.__dict__.setdefault('d', 4)
b.__dict__.setdefault('a', 9)
d = b.__dict__
b.e = 5
print(d, d['e'], d == {'a': 1, 'b': 'x', 'c': [1], 'd': 4, 'e': 5})
print(d.pop('a'), d.pop('zz', None), d.popitem(), b)
t(lambda: b.a)
t(lambda: d['nope'])
del d['b']
print(b, list(d), list(d.values()), [*d.items()], {**d, 'q': 1}, sorted(d), dict(d))
d |= {'m': 7}
d.update(n=8)
d.update({'o': 9})
print(b.m + b.n + b.o, d | {'z': 0})
d['m'] += 1
print(b.m, d.get('m'), d.get('none', 'no'), d.copy() == d)
d.clear()
print(b, vars(b) == {}, bool(d), len(d))
b.__dict__ = {'k': 1}
print(b.k, b)
shared = {'k': 2, 5: 'five'}
b.__dict__ = shared
shared['w'] = 3
b.v = 4
print(b.w, sorted(shared.items(), key=str), len(shared), shared[5], shared == {5: 'five', 'k': 2, 'w': 3, 'v': 4})
t(lambda: setattr(b, '__dict__', 5))
class AttrDict(dict):
    def __init__(self, *a, **k): super().__init__(*a, **k); self.__dict__ = self
ad = AttrDict(x=1, y=2)
ad.z = 3
ad['w'] = 4
print(ad, ad.x, ad['z'], ad.w, len(ad), sorted(ad), ad == {'x': 1, 'y': 2, 'z': 3, 'w': 4})
del ad.x
print('x' in ad, list(ad.items()), ad.pop('y'), hasattr(ad, 'y'))
class Dot(dict):
    __getattr__ = dict.get
    __setattr__ = dict.__setitem__
    __delattr__ = dict.__delitem__
dt = Dot(a=1)
dt.b = 2
print(dt.a, dt.b, dt.c, dt)
del dt.a
print(dt)
def f(): pass
f.n = 1
f.__dict__['m'] = 2
print(f.m, f.__dict__, vars(f))
g = globals()
g['made'] = 11
print(made, 'made' in globals(), g.pop('made'), 'made' in g)
g.update(x1=1, x2=2)
print(x1 + x2)
for i in range(3): globals()['v%d' % i] = i * i
print(v0, v1, v2)
class P:
    x = 1
    def m(self): return 2
print(type(P.__dict__), P.__dict__['x'], 'm' in P.__dict__, [k for k in vars(P) if k[0] != '_'], P.__dict__.get('y', 'none'))
t(lambda: P.__dict__.update)
def bad(): P.__dict__['y'] = 1
t(bad)
def bad2(): del P.__dict__['x']
t(bad2)
p = P.__dict__
P.y = 5
print(p['y'], isinstance(p, dict), len(p) > 3)
setattr(P, 'z', 6)
print(P().z, P.z, 'z' in p)
ro = types.MappingProxyType({'a': 1, 'b': 2})
print(ro, repr(ro), ro['a'], len(ro), list(ro), dict(ro), ro == {'a': 1, 'b': 2}, sorted(ro.items()), 'a' in ro, {**ro}, ro | {'c': 3})
def bad3(): ro['a'] = 5
t(bad3)
t(lambda: ro['zz'])
t(lambda: types.MappingProxyType(5))
src = {'k': 1}
view = types.MappingProxyType(src)
src['k2'] = 2
print(view, str(view), f'{view}')
class Account:
    count = 0
    def __init__(self, owner): self.owner = owner; Account.count += 1
    def __setattr__(self, k, v):
        if k == 'owner' and 'owner' in self.__dict__: raise AttributeError('owner is fixed')
        self.__dict__[k] = v
a = Account('Lan')
a.balance = 5
try: a.owner = 'Nam'
except AttributeError as e: print(e)
print(vars(a), Account.count)
class Sing:
    _it = None
    def __new__(cls, *a):
        if cls._it is None: cls._it = super().__new__(cls)
        return cls._it
print(Sing() is Sing(1))
class Borg:
    shared = {}
    def __init__(self): self.__dict__ = self.shared
q, r = Borg(), Borg()
q.val = 3
print(r.val, r.__dict__, Borg.shared)
try: nope
except NameError as e: print(e, '|', e.name, '|', e.args)
try: 'a'.uper()
except AttributeError as e: print(e, '|', e.name, '|', e.obj)
try: raise AttributeError('text', name='n', obj=3)
except AttributeError as e: print(e, e.name, e.obj)
try: raise NameError('text')
except NameError as e: print(e, e.name)
try: import nothing_here
except ImportError as e: print(e, e.name, e.path, e.msg)
def delete(x): del x[0]
for x in (5, None, {1}, 'ab', (1,), range(3), 2.5, iter([1]), {1: 2}.keys(), len, int, P()): t(lambda: delete(x))
try: from math import sqr
except ImportError as e: print(str(e).split(' (')[0], '|', e.name)
def outer():
    total = 0
    def inner():
        nonlocal total
        total += 1
        return sorted(locals())
    inner()
    return total, sorted(locals())
print(outer())
def comp(): n = 2; return [sorted(k for k in locals() if k != 'k') for i in range(1)]
def dels():
    x = 1
    del x
    return locals()
print(dels())
print(eval('a1 + b1', {'a1': 1}, {'b1': 2}))
ns = {}
exec('def sq(x): return x * x\ny = sq(4)', ns)
print(ns['y'], sorted(k for k in ns if k[0] != '_'), ns['sq'](5))
def run():
    loc = {}
    exec('r = 5', globals(), loc)
    return loc
print(run(), 'r' in globals() and type(r).__name__)
