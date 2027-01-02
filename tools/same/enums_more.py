# Rarer things about enums, and classes with a metaclass of their own.
from enum import *
import enum
from collections import namedtuple, OrderedDict
from dataclasses import dataclass
def t(f):
    try: print(f())
    except Exception as e: print(type(e).__name__, e)
def r(f):
    try: print(repr(f()))
    except Exception as e: print(type(e).__name__, e)
class Perm(Flag):
    R = auto()
    W = auto()
    X = auto()
    RW = R | W
    ALL = RW | X
    NONE = 0
t(lambda: list(Perm))
t(lambda: Perm.__members__)
r(lambda: Perm.ALL)
r(lambda: Perm.NONE)
r(lambda: Perm.R | Perm.X)
r(lambda: ~Perm.RW)
r(lambda: ~Perm.NONE)
r(lambda: Perm.ALL & ~Perm.R)
r(lambda: Perm(5))
t(lambda: Perm(9))
t(lambda: Perm(-1))
t(lambda: Perm('a'))
t(lambda: 5 in Perm)
t(lambda: 9 in Perm)
t(lambda: [p.name for p in Perm.ALL])
t(lambda: len(Perm.ALL))
t(lambda: Perm.R | 2)
t(lambda: Perm.R < Perm.W)
class Loose(Flag, boundary=CONFORM):
    A = 1
    B = 4
r(lambda: Loose(7))
class Eject(Flag, boundary=EJECT):
    A = 1
    B = 4
r(lambda: Eject(7))
r(lambda: Eject.A | Eject.B)
class Keep(Flag, boundary=KEEP):
    A = 1
    B = 4
r(lambda: Keep(7))
r(lambda: ~Keep.A)
class IF(IntFlag):
    A = 1
    B = 2
    D = 8
r(lambda: IF(4))
r(lambda: IF(12))
r(lambda: IF(15))
r(lambda: IF.A | IF.D)
t(lambda: IF.A | IF.D)
r(lambda: ~IF.A)
r(lambda: IF.A + IF.B)
r(lambda: 4 | IF.A)
r(lambda: IF.A ^ 3)
r(lambda: IF(-2))
t(lambda: f'{IF.D:04b}')
t(lambda: list(IF(11)))
t(lambda: bool(IF(0)))
r(lambda: IF(0))
class Name(Enum):
    _ignore_ = ['i']
    for i in range(3):
        locals()[f'N{i}'] = i
t(lambda: list(Name))
class Shape(Enum):
    SQUARE = 2
    DIAMOND = 1
    CIRCLE = 3
    ALIAS_FOR_SQUARE = 2
t(lambda: list(Shape))
t(lambda: Shape.ALIAS_FOR_SQUARE)
t(lambda: list(Shape.__members__.items()))
t(lambda: Shape.SQUARE.name)
t(lambda: Shape(2).name)
t(lambda: [s.name for s in reversed(Shape)])
t(lambda: Shape.SQUARE in Shape)
t(lambda: 3 in Shape)
t(lambda: 7 in Shape)
t(lambda: [1] in Shape)
t(lambda: {Shape.SQUARE: 'a'}[Shape(2)])
t(lambda: Shape.SQUARE != Shape.CIRCLE)
t(lambda: sorted(Shape, key=lambda s: s.value))
t(lambda: max(Shape, key=lambda s: s.value).name)
t(lambda: Shape.SQUARE.SQUARE)
t(lambda: bool(Shape.SQUARE))
t(lambda: Shape.__len__())
t(lambda: callable(Shape))
t(lambda: isinstance(Shape.SQUARE, Shape))
t(lambda: type(Shape.SQUARE))
t(lambda: type(Shape))
t(lambda: isinstance(Shape, EnumType))
t(lambda: dir(Shape.SQUARE))
class Mood(Enum):
    HAPPY = 'h'
    SAD = 's'
    def describe(self): return self.name, self.value
    def __str__(self): return 'my mood is ' + super().__str__()
    @classmethod
    def favorite(cls): return cls.HAPPY
    @staticmethod
    def count(): return len(Mood)
    def next(self):
        m = list(type(self)); return m[(m.index(self) + 1) % len(m)]
t(lambda: Mood.HAPPY.describe())
t(lambda: Mood.HAPPY)
t(lambda: Mood.favorite())
t(lambda: Mood.count())
t(lambda: Mood.SAD.next().name)
t(lambda: f'{Mood.SAD:>25}|')
def more():
    class M2(Mood): OK = 1
t(more)
class Base(Enum):
    def hi(self): return 'hi ' + self.name
class Kid(Base):
    A = 1
t(lambda: Kid.A.hi())
class Unh(Enum):
    A = [1, 2]
    B = {'x': 1}
t(lambda: Unh([1, 2]))
t(lambda: [1, 2] in Unh)
t(lambda: Unh([3]))
class OrderedEnum(Enum):
    def __ge__(self, o): return self.value >= o.value if self.__class__ is o.__class__ else NotImplemented
    def __gt__(self, o): return self.value > o.value if self.__class__ is o.__class__ else NotImplemented
    def __le__(self, o): return self.value <= o.value if self.__class__ is o.__class__ else NotImplemented
    def __lt__(self, o): return self.value < o.value if self.__class__ is o.__class__ else NotImplemented
class Grade(OrderedEnum):
    A = 5
    B = 4
    C = 3
t(lambda: Grade.C < Grade.A)
t(lambda: sorted(Grade))
t(lambda: max(Grade))
t(lambda: Grade.A < 3)
class AutoNumber(Enum):
    def __new__(cls):
        value = len(cls.__members__) + 1
        obj = object.__new__(cls)
        obj._value_ = value
        return obj
class Col(AutoNumber):
    RED = ()
    GREEN = ()
t(lambda: [(c.name, c.value) for c in Col])
P = namedtuple('P', 'x y')
class Pt(P, Enum):
    O = 0, 0
    I = 1, 1
t(lambda: Pt.I.x + Pt.I.y)
r(lambda: Pt.I)
t(lambda: Pt.I == (1, 1))
@dataclass(frozen=True)
class Cr:
    size: str
    legs: int
    tail: bool = True
class Animal(Cr, Enum):
    BEETLE = 'small', 6
    DOG = 'medium', 4
t(lambda: Animal.DOG.legs)
r(lambda: Animal.DOG)
t(lambda: Animal.BEETLE.size)
class Tup(tuple, Enum):
    A = (1, 2)
r(lambda: Tup.A)
t(lambda: Tup.A[1])
class Hx(int, Enum):
    A = '1a', 16
r(lambda: Hx.A)
t(lambda: Hx.A + 1)
class Resp(IntEnum):
    OK = 200, 'fine'
    NO = 404, 'missing'
    def __new__(cls, value, text=''):
        obj = int.__new__(cls, value)
        obj._value_ = value
        obj.text = text
        return obj
t(lambda: Resp.OK.text + str(Resp.NO))
t(lambda: Resp(404).text)
t(lambda: Resp.OK == 200)
class W(StrEnum):
    A = 'a'
    B = auto()
t(lambda: W.A + W.B)
r(lambda: W('b'))
def bad():
    class W2(StrEnum): A = 5
t(bad)
t(lambda: Enum('E1', 'a b c'))
t(lambda: list(Enum('E1', 'a b c')))
t(lambda: list(Enum('E1', {'x': 1, 'y': 2})))
t(lambda: list(Enum('E1', [('x', 1), ('y', 2)])))
t(lambda: list(Enum('E1', 'a b', type=str)))
t(lambda: list(Flag('F1', 'a b c')))
t(lambda: list(IntEnum('I1', 'a b c', start=5)))
t(lambda: Enum('E1'))
t(lambda: Enum('E1', ''))
@verify(UNIQUE)
class V1(Enum):
    A = 1
    B = 2
t(lambda: list(V1))
def v2():
    @verify(UNIQUE)
    class V2(Enum):
        A = 1
        B = 1
t(v2)
def v3():
    @verify(CONTINUOUS)
    class V3(IntEnum):
        A = 1
        B = 4
t(v3)
t(lambda: unique(Shape))
def dup():
    class D(Enum):
        A = 1
        A = 2
t(dup)
def sund():
    class D(Enum):
        _what_ = 1
t(sund)
class Inner(Enum):
    A = 1
    class Helper: x = 5
    f = lambda self: self.value + 1
t(lambda: list(Inner.__members__))
t(lambda: Inner.Helper.x)
t(lambda: Inner.A.f())
class Ty(Enum):
    I = int
    S = str
t(lambda: Ty.I.value('5') + 1)
t(lambda: Ty(str))
t(lambda: Shape['SQUARE'].value)
t(lambda: getattr(Shape, 'CIRCLE'))
t(lambda: Shape.NOPE)
t(lambda: Shape.SQUARE.nope)
t(lambda: setattr(Shape.SQUARE, 'note', 5) or Shape.SQUARE.note)
t(lambda: setattr(Shape, 'extra', 5) or Shape.extra)
t(lambda: {m: m.value for m in Shape})
t(lambda: [*Shape][0])
a, b, c = Shape
t(lambda: b)
t(lambda: Shape.SQUARE is Shape(2))
t(lambda: enum.auto())
for i, m in enumerate(Shape): print(i, m)
match Shape(1):
    case Shape.SQUARE: print('sq')
    case Shape.DIAMOND: print('di')
match Resp.NO:
    case 404: print('404!')
class Meta(type):
    @classmethod
    def __prepare__(mcs, name, bases, **kw):
        d = OrderedDict(); d['given'] = name.lower(); return d
    def __new__(mcs, name, bases, ns, **kw):
        cls = super().__new__(mcs, name, bases, dict(ns)); cls.order = [k for k in ns if not k.startswith('__')]; cls.kw = kw; return cls
    def __setattr__(cls, k, v): print('set', k); super().__setattr__(k, v)
    def __delattr__(cls, k): print('del', k); super().__delattr__(k)
class K(metaclass=Meta, flag=1):
    b = 1
    a = given + '!'
    def m(self): return super().__repr__()[:5]
t(lambda: (K.order, K.a, K.kw, K().m()))
K.z = 5
t(lambda: K.z)
del K.z
t(lambda: K.z)
t(lambda: type.__setattr__(K, 'q', 7) or K.q)
class Plain: pass
t(lambda: type.__setattr__(Plain, 'q', 7) or Plain.q)
def dl(): del Plain.nope
t(dl)
class Cnt(dict):
    def __setitem__(self, k, v):
        if k in self and not k.startswith('__'): raise TypeError('twice: ' + k)
        super().__setitem__(k, v)
class NoDup(type):
    @classmethod
    def __prepare__(mcs, name, bases): return Cnt()
def nd():
    class Q(metaclass=NoDup):
        def f(self): pass
        def f(self): pass
t(nd)
