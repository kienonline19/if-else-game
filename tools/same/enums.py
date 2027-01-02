# Enum, IntEnum, StrEnum and Flag.
from enum import Enum, IntEnum, StrEnum, Flag, IntFlag, auto, unique, member, nonmember
import json
class Color(str, Enum):
    RED = 'red'
    BLUE = 'blue'
class Level(int, Enum):
    LOW = 1
    HIGH = 10
class Size(float, Enum):
    S = 1.5
    L = 2.5
class C(IntEnum):
    A = 1
    B = 2
    TWO = 2
class S(StrEnum):
    X = auto()
    Y = 'why'
class P(Flag):
    R = 4
    W = 2
    X = 1
    RW = 6
class Q(IntFlag):
    R = 4
    W = 2
    X = 1
class Planet(Enum):
    EARTH = (5.97, 6.37)
    MARS = (0.64, 3.39)
    def __init__(self, mass, radius):
        self.mass = mass
        self.radius = radius
    @property
    def ratio(self):
        return round(self.mass / self.radius, 3)
class Coin(int, Enum):
    def __new__(cls, value, label):
        obj = int.__new__(cls, value)
        obj._value_ = value
        obj.label = label
        return obj
    PENNY = 1, 'one cent'
    DIME = 10, 'ten cents'
class Op(Enum):
    ADD = '+'
    SUB = '-'
    def __call__(self, a, b):
        return a + b if self is Op.ADD else a - b
    @classmethod
    def first(cls):
        return next(iter(cls))
class Weekday(Enum):
    MON = auto()
    TUE = auto()
    @property
    def weekend(self): return False
    def __str__(self): return self.name.title()
def t(f):
    try: print(f())
    except Exception as e: print(type(e).__name__, e)
def r(f):
    try: print(repr(f()))
    except Exception as e: print(type(e).__name__, e)
for E in (Color, Level, Size, C, S, P, Q, Planet, Coin, Op, Weekday):
    t(lambda: E)
    t(lambda: list(E))
    t(lambda: len(E))
    t(lambda: [str(m) for m in E])
    t(lambda: [f'{m}' for m in E])
    t(lambda: ['%s' % (m,) for m in E])
    t(lambda: [m.value for m in E])
    t(lambda: [m.name for m in E])
    t(lambda: [hash(m) == hash(m.value) for m in E])
    t(lambda: list(E.__members__))
    t(lambda: E.__mro__[1:])
t(lambda: Color('red'))
r(lambda: Color('red'))
t(lambda: Color('green'))
t(lambda: Color['RED'])
t(lambda: Color['GREEN'])
t(lambda: Color.RED == 'red')
t(lambda: 'red' == Color.RED)
t(lambda: Color.RED + '!')
t(lambda: Color.RED.upper())
t(lambda: len(Color.RED))
t(lambda: 'The ' + Color.RED)
t(lambda: ''.join([Color.RED, Color.BLUE]))
t(lambda: {'red': 1}[Color.RED])
t(lambda: {Color.RED: 1}['red'])
t(lambda: isinstance(Color.RED, str))
t(lambda: json.dumps({'c': Color.RED, 'l': Level.LOW, 's': S.X, 'i': C.A, 'f': Size.S}))
t(lambda: json.dumps({C.A: 1, S.X: 2}))
t(lambda: 'red' in Color)
t(lambda: 'pink' in Color)
t(lambda: Color.RED in Color)
t(lambda: sorted([Color.RED, Color.BLUE]))
t(lambda: Level.LOW < Level.HIGH)
t(lambda: Level.LOW + 5)
t(lambda: [10, 20, 30][Level.LOW])
t(lambda: max(Level))
t(lambda: sum(Level))
t(lambda: f'{Level.HIGH:5d}|{Level.HIGH}')
t(lambda: '%d' % Level.HIGH)
t(lambda: Size.S * 2)
t(lambda: Size(2.5))
t(lambda: C.TWO)
r(lambda: C.TWO)
t(lambda: C.TWO is C.B)
t(lambda: C(2).name)
t(lambda: C.A + C.B)
t(lambda: type(C.A + C.B).__name__)
t(lambda: C.A == 1)
t(lambda: C.A is C(1))
t(lambda: {1: 'one'}[C.A])
t(lambda: {C.A: 'one'}[1])
t(lambda: isinstance(C.A, int))
t(lambda: round(C.A))
t(lambda: divmod(7, C.B))
t(lambda: f'{C.A} {C.A:03d} {C.A:.2f} {C.A!r}')
t(lambda: C(5))
t(lambda: C('A'))
t(lambda: S.X)
r(lambda: S.X)
t(lambda: S('why'))
t(lambda: '-'.join(S))
t(lambda: S.X[0] + S.Y[-1])
t(lambda: 'a' in S.X)
t(lambda: list(S.Y))
t(lambda: S.Y.replace('w', 'W'))
t(lambda: f'{S.Y:>5}|')
t(lambda: P.R | P.W)
r(lambda: P.R | P.W)
r(lambda: P.R | P.X)
r(lambda: P.R & P.W)
r(lambda: P.RW ^ P.R)
r(lambda: ~P.R)
t(lambda: P.R in P.RW)
t(lambda: P.X in P.RW)
t(lambda: bool(P.R & P.W))
t(lambda: list(P.RW))
t(lambda: P(0))
r(lambda: P(0))
r(lambda: P(3))
t(lambda: P(8))
t(lambda: (P.R | P.X).value)
t(lambda: (P.R | P.X).name)
t(lambda: len(P.RW))
r(lambda: Q.R | Q.W)
t(lambda: Q.R | Q.W)
t(lambda: Q.R | 8)
r(lambda: Q.R | 8)
t(lambda: Q.R + 1)
t(lambda: Q.R == 4)
r(lambda: ~Q.R)
t(lambda: Q(5))
r(lambda: Q(5))
t(lambda: isinstance(Q.R, int))
t(lambda: Planet.EARTH.ratio)
t(lambda: Planet((0.64, 3.39)))
t(lambda: Planet.MARS.value)
t(lambda: Coin.DIME.label)
t(lambda: Coin(10))
t(lambda: Coin.DIME + 1)
t(lambda: Coin.PENNY < Coin.DIME)
t(lambda: Op.ADD(2, 3))
t(lambda: Op.SUB(2, 3))
t(lambda: Op.first())
t(lambda: Weekday.MON)
r(lambda: Weekday.MON)
t(lambda: Weekday.TUE.weekend)
t(lambda: Weekday.MON == 1)
t(lambda: Weekday.MON < Weekday.TUE)
Color2 = Enum('Color2', ['RED', 'GREEN'])
t(lambda: list(Color2))
Color3 = Enum('Color3', 'RED GREEN', start=5)
t(lambda: [m.value for m in Color3])
Color4 = IntEnum('Color4', {'A': 3, 'B': 4})
t(lambda: Color4.A + Color4.B)
def dup():
    @unique
    class D(Enum):
        A = 1
        B = 1
t(dup)
def assign(): Color.RED = 5
t(assign)
def assign2(): Color.RED.value = 5
t(assign2)
def sub():
    class E2(Color): X = 'x'
t(sub)
def dele(): del Color.RED
t(dele)
match C.A:
    case C.B: print('B')
    case C.A: print('A')
match Color.RED:
    case Color.BLUE: print('blue')
    case Color.RED: print('red')
import copy
t(lambda: copy.copy(Color.RED) is Color.RED)
t(lambda: copy.deepcopy([Color.RED])[0] is Color.RED)
class N(Enum):
    A = 1
    B = nonmember(5)
    @member
    def go(self): return 1
t(lambda: list(N.__members__))
t(lambda: N.B)
class Missing(Enum):
    A = 1
    OTHER = 0
    @classmethod
    def _missing_(cls, value): return cls.OTHER
t(lambda: Missing(77))
class Auto(Enum):
    def _generate_next_value_(name, start, count, last_values): return name.lower()
    ONE = auto()
    TWO = auto()
t(lambda: [m.value for m in Auto])
t(lambda: Color.__name__ + Color.__doc__ if Color.__doc__ else 'no doc')
