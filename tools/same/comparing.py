# == and < of classes that answer anything, equal keys of several kinds, and every operator with every pair of kinds.
import operator
from fractions import Fraction
class A:
    def __eq__(self, o): return 'eq!'
    def __lt__(self, o): return [1]
    def __ne__(self, o): return 5
    def __contains__(self, x): return 7
    def __hash__(self): return 3
a = A()
print(a == 1, a < 1, a != 1, 3 in a, a == a, a > a, 1 == a, 1 > a, a != a, a is a, not a == a)
print(operator.eq(a, a), operator.ne(a, 1), operator.lt(a, 2), a in [a], [a] == [a], [a] == [1], (a, 1) == (a, 1), [a].count(5), [5].count(a), [1, a].index(9))
class P:
    def __init__(self, x): self.x = x
    def __eq__(self, other):
        print('compare', self.x, end=' ')
        return self.x == other.x
p, q = P(1), P(1)
print(p == p, p == q, p != p, p != q, p in [p], [p].index(p), [p].count(p), [p] == [p], (p, 2) == (p, 2), {1: p} == {1: p})
class N:
    def __eq__(self, other): return False
n = N()
print(n == n, n != n, n in [n], n in (n,), [n] == [n], [n].count(n), [n].index(n), n == 1, 1 == n, (n == n) is False)
match n:
    case N(): print('class')
print(max([p, p], key=lambda v: v.x).x, sorted([3, 1]) == [1, 3])
nan = float('nan')
print(nan == nan, nan in [nan], [nan] == [nan], nan != nan, {nan: 1} == {nan: 1}, (nan,) == (nan,), [nan].count(nan), [nan].index(nan), {nan} == {nan}, {nan, nan} == {nan}, {1: nan} == {1: nan})
class Name:
    def __init__(self, s): self.s = s
    def __hash__(self): return hash(self.s)
    def __eq__(self, o): return self.s == (o.s if isinstance(o, Name) else o)
    def __repr__(self): return f'N({self.s!r})'
d = {'a': 1, 5: 2, 2.5: 3, (1, 2): 4, None: 5}
for k in 'a', 5, 2.5, (1, 2), None, 'b', 6: print(Name(k) in d, d.get(Name(k)), d.get(k), end='; ')
print()
e = {Name('a'): 1, Name(5): 2, Name((1, 2)): 3, 'z': 4}
for k in 'a', 5, 5.0, (1, 2), 'z', 'q': print(k in e, e.get(k), e.get(Name(k)), end='; ')
print()
e['a'] = 10; e[5] += 1; e[Name('z')] = 7; e['new'] = 1; e[Name('new')] = 2
print(e, len(e))
s = {1, 2, 'x', Name('y')}
print(Name(1) in s, Name('x') in s, 'y' in s, len(s | {Name(1), Name('q'), 'y'}), len(s & {Name(1), 'y'}), len(s - {Name(2), 'y'}), s >= {Name(1)}, {Name(1)} <= s, {Name(1)} == {1}, {1} == {Name(1)})
s.discard(Name(1)); s.discard('y'); s.add(Name('x')); print(len(s), 1 in s)
f = {1: 'one', 0.5: 'half', Fraction(3, 4): 'q'}
print(f.get(Fraction(1)), f.get(Fraction(1, 2)), f.get(0.75), Fraction(2, 2) in f, 0.75 in f, Fraction(4, 2) in {1, 2}, {Fraction(1), 1, 1.0, True}, len({Fraction(1, 2), 0.5}))
del f[Fraction(1)]; f[Fraction(1, 2)] = 'H'; f.pop(0.75); print(f)

# the operators with every pair of kinds; a long answer is printed as a check number
def t(f, *a):
    try: return repr(f(*a))
    except Exception as e: return f'{type(e).__name__}: {e}'
def short(*texts): return int.from_bytes('|'.join(texts).encode(), 'big') % 998244353
def times(x, y):
    x *= y
    return x
def plus(x, y):
    x += y
    return x
class I:
    def __index__(self): return 3
class X: pass
class L(list): pass
class S(str): pass
class MI(int): pass
class MF(float): pass
class B(MI):
    def __mul__(self, o): return ('B*', o)
class M:
    def __mul__(self, o): return 'mul'
    def __rmul__(self, o): return 'rmul'
    def __repr__(self): return 'M'
def kinds(): return ['ab', [1, 2], (1, 2), b'ab', bytearray(b'ab'), L([1]), S('xy'), I(), X(), M(), 2, MI(2), MF(2.0), B(2), True, 2.5, 1j, None, {1}, {1: 2}, range(3), Fraction(1, 2), Fraction(2)]
ops = [operator.mul, operator.add, operator.sub, operator.truediv, operator.floordiv, operator.mod, operator.pow, operator.lt, operator.ge, operator.eq, operator.or_, operator.and_, operator.lshift, operator.matmul]
for i, a in enumerate(kinds()):
    for j, b in enumerate(kinds()):
        print(type(a).__name__, type(b).__name__, t(operator.mul, a, b).split(' at ')[0][:90], '|', t(times, kinds()[i], b).split(' at ')[0][:90], '|', t(plus, kinds()[i], b).split(' at ')[0][:90])
        print(short(*(t(op, a, b).split(' at ')[0] for op in ops if not (op is operator.pow and isinstance(a, complex)) and not (op is operator.mod and isinstance(a, (str, bytes, bytearray))))), end=' ')

# pow with three values
from decimal import Decimal
class P:
    def __pow__(self, o, m=None): return ('pow', type(o).__name__, type(m).__name__)
    def __rpow__(self, o, m=None): return ('rpow', type(o).__name__, type(m).__name__)
class N:
    def __pow__(self, o, m=None): return NotImplemented
class Two:
    def __pow__(self, o): return 'two'
class SP(P):
    def __rpow__(self, o, m=None): return 'sub'
print()
for a in 2, 2.5, 'a', Decimal(7), Fraction(1, 2), P(), N(), Two(), None, True, MI(2), SP():
    for b in 3, -1, 2.0, 'b', Decimal(3), P(), N(), Fraction(2), SP(), MI(3):
        print(type(a).__name__, type(b).__name__, *(t(pow, a, b, c) for c in (5, None)), short(*(t(pow, a, b, c) for c in (2.0, 'c', Decimal(5), P(), 0, MI(5)))))
print(t(pow, 2), t(pow), t(pow, 2, 3, 4, 5), pow(base=2, exp=3), pow(2, exp=3, mod=5), pow(2, 3, mod=None), t(operator.pow, 2, 3, 4))
