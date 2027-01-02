# Classes made from bytes, list, tuple, dict and set, and what the library does with classes made from built-in types.
class B(bytes):
    def __new__(cls, v, tag=''):
        o = super().__new__(cls, v)
        o.tag = tag
        return o
class BA(bytearray):
    pass
class Z(complex):
    def __str__(self): return f'<{self.real}|{self.imag}>'
class L(list):
    def __mul__(self, k): return L(super().__mul__(k))
    def __lt__(self, o): return len(self) < len(o)
    def __add__(self, o): return L(super().__add__(o))
class T2(tuple):
    def __add__(self, o): return T2(super().__add__(o))
    def __lt__(self, o): return super().__lt__(o)
class D(dict):
    def __or__(self, o): return D(super().__or__(o))
class S(set):
    def __or__(self, o): return S(super().__or__(o))
    def __ior__(self, o):
        super().__ior__(o)
        return self
    def __sub__(self, o): return S(super().__sub__(o))
class Mix:
    def __len__(self): return 99
    def __add__(self, o): return 'mix'
    def __getitem__(self, i): return 'mix'
    def hello(self): return 'hello from ' + type(self).__name__
class LM(list, Mix): pass
class ML(Mix, list): pass
class SM(str, Mix): pass
class MS(Mix, str): pass
def t(f):
    try: print(repr(f()))
    except Exception as e: print(type(e).__name__, e)
b = B(b'abc', 'x')
t(lambda: b)
t(lambda: b.tag)
t(lambda: [b + b'd', b[0], b[1:], len(b), b == b'abc', b in {b'abc'}, {b'abc': 1}[b], b.upper(), isinstance(b, bytes), type(b + b'').__name__])
t(lambda: hash(b) == hash(b'abc'))
t(lambda: B())
ba = BA(b'xy')
t(lambda: ba)
t(lambda: ba.append(122))
t(lambda: ba)
t(lambda: bytes(ba))
t(lambda: hash(ba))
z = Z(1, 2)
t(lambda: z)
t(lambda: str(z))
t(lambda: [z + 1, z * z, abs(Z(3, 4)), z.real, z.imag, z == 1 + 2j, z.conjugate(), isinstance(z, complex)])
t(lambda: L([1]) * 3)
t(lambda: type(L([1]) * 3).__name__)
t(lambda: L([5]) < L([1, 2]))
t(lambda: L([1]) + [2])
t(lambda: type(L([1]) + [2]).__name__)
t(lambda: T2((1,)) + (2,))
t(lambda: type(T2((1,)) + (2,)).__name__)
t(lambda: T2((1,)) < (2,))
t(lambda: D({1: 2}) | {3: 4})
t(lambda: type(D({1: 2}) | {3: 4}).__name__)
t(lambda: S({1}) | {2})
def ior():
    s = S({1}); s |= {2}; return s, type(s).__name__
t(ior)
t(lambda: S({1, 2}) - {2})
for c in (LM, ML):
    o = c([1, 2])
    t(lambda: [len(o), o + [3], o[0], o.hello(), bool(c([]))])
for c in (SM, MS):
    o = c('ab')
    t(lambda: [len(o), o + 'c', o[0], o.hello(), bool(c(''))])
class Str2(str):
    def __getitem__(self, i): return Str2(super().__getitem__(i))
    def __iter__(self): return (Str2(c) for c in super().__iter__())
    def __contains__(self, x): return True
    def __hash__(self): return 5
    def __eq__(self, o): return str(self) == str(o)
s = Str2('hello')
t(lambda: type(s[0]).__name__ + type(s[1:3]).__name__)
t(lambda: [type(c).__name__ for c in s][:2])
t(lambda: 'zzz' in s)
t(lambda: {s: 1}[Str2('hello')])
t(lambda: '-'.join(s))
t(lambda: s.join('abc'))
class Money(int):
    def __new__(cls, v, cur='USD'):
        self = super().__new__(cls, v); self.cur = cur; return self
    def __add__(self, o):
        if isinstance(o, Money) and o.cur != self.cur: raise ValueError('currencies')
        return Money(super().__add__(o), self.cur)
    __radd__ = __add__
    def __repr__(self): return f'{int(self)} {self.cur}'
    def __format__(self, spec): return f'{int(self):{spec or ","}} {self.cur}'
t(lambda: Money(5) + Money(6))
t(lambda: sum([Money(5), Money(6)]))
t(lambda: Money(5) + Money(6, 'EUR'))
t(lambda: Money(5) + 'x')
t(lambda: f'{Money(12345)} {Money(5):05d}')
t(lambda: sorted([Money(5), Money(3)]))
t(lambda: max(Money(5), Money(3)))
t(lambda: Money(5) * 2)
t(lambda: [Money(2)] * Money(2))
t(lambda: Money(5).cur)
t(lambda: {Money(5): 'a'}[5])
t(lambda: Money(5) > 3 and Money(5) == 5)
t(lambda: str(Money(5)))
t(lambda: print(Money(5), Money(7), sep=', '))
class Id(int):
    __slots__ = ()
t(lambda: Id(3) + 1)
t(lambda: setattr(Id(3), 'x', 1))
class Celsius(float):
    @property
    def f(self): return self * 9 / 5 + 32
    @classmethod
    def from_f(cls, x): return cls((x - 32) * 5 / 9)
    @staticmethod
    def zero(): return Celsius(-273.15)
t(lambda: Celsius(100).f)
t(lambda: Celsius.from_f(212))
t(lambda: type(Celsius.from_f(212)).__name__)
t(lambda: Celsius.zero())
t(lambda: Celsius(3.0) == 3)
t(lambda: round(Celsius(2.345), 2))
t(lambda: f'{Celsius(21.456):.1f}')
import functools
@functools.total_ordering
class Ver(str):
    def __lt__(self, o): return [int(x) for x in self.split('.')] < [int(x) for x in o.split('.')]
t(lambda: sorted([Ver('1.10'), Ver('1.9'), Ver('1.2')]))
t(lambda: max([Ver('1.10'), Ver('1.9'), Ver('1.2')]))
t(lambda: Ver('1.10') < Ver('1.9'))
from collections import Counter, defaultdict, namedtuple, OrderedDict, deque
t(lambda: Counter([Id(1), 1, Id(2)]))
t(lambda: Counter(Str2('aab')).most_common(1))
dd = defaultdict(list); dd[Id(1)].append(5); dd[1].append(6)
t(lambda: dict(dd))
import json
t(lambda: json.dumps([Id(5), Celsius(2.5), Str2('q'), Money(4)]))
t(lambda: json.dumps({'a': Id(5)}, indent=Id(2)))
t(lambda: int('7') + Id(5))
t(lambda: eval(Str2('1+2')))
t(lambda: isinstance(Id(1), (str, int)))
t(lambda: issubclass(Id, int))
t(lambda: Id.__name__ + Id.__bases__[0].__name__)
t(lambda: type(Id(1))(7))
t(lambda: [Id(i) for i in range(3)] == [0, 1, 2])
t(lambda: Id(3) is Id(3))
t(lambda: (Id(1), Id(2)) == (1, 2))
t(lambda: (Id(1), Id(2)) < (1, 3))
t(lambda: {(Id(1), 2): 'k'}[(1, 2)])
t(lambda: set([Id(1)]) == {1})
t(lambda: {Id(1)} | {1, 2})
t(lambda: 5 if Id(0) else 6)
t(lambda: [x for x in [Id(0), Id(1)] if x])
t(lambda: any([Id(0)]) or all([Id(1)]))
t(lambda: range(Id(3))[Id(1)])
t(lambda: 'abc'[Id(1)])
t(lambda: 'abcdef'[Id(1):Id(5):Id(2)])
t(lambda: [1, 2, 3].index(Id(2)))
t(lambda: [1, 2, 3].count(Id(2)))
t(lambda: 'a b c'.split(' ', Id(1)))
t(lambda: 'ab'.center(Id(6), Str2('*')))
t(lambda: 'ab'.zfill(Id(6)))
t(lambda: 'ab'.ljust(Id(4)) + '|')
t(lambda: Id(255).to_bytes(2, 'big'))
t(lambda: 10 ** Id(3) % Id(7))
x = Id(5); x += 1
t(lambda: (x, type(x).__name__))
y = Str2('a'); y += 'b'
t(lambda: (y, type(y).__name__))
