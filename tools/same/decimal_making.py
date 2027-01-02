# Decimal: reading texts, tuples and other kinds, converting, comparing, contexts, traps, and what each error says. Long answers are printed as check numbers.
import math, operator, statistics, copy
from decimal import *
from fractions import Fraction as F
D = Decimal
def short(*texts): return int.from_bytes('|'.join(texts).encode(), 'big') % 998244353
def t(f, *a, **k):
    try: return repr(f(*a, **k))
    except Exception as e: return f'{type(e).__name__}: {e}'
print('texts')
for s in ['1', ' 1.5 ', '1_000.5', '_1', '1__0', '1_', '.5', '5.', '.', '1e5', '1E-5', '1e', 'e5', '1e+', '+3', '--3', '+-3', '', ' ', 'abc', '1 2', 'inf', '-INF', '+Infinity', 'infin', 'nan', '-nan', 'sNaN', 'NaN123', 'nan0012', 'NaN1.5', 'snan 1', '0x10', '１２', '٣.٥', '1,5', '1.2.3', '0e0', '00012.3400', '-0.00', '0e5', '1e999999999', '1e-9999999999', '1e99999999999999999999', '\t7\n', '\xa07', '1\x00', '½', '1e1.5', '1e1_0', 'Ｎan', '²']:
    print(ascii(s), t(D, s), t(getcontext().create_decimal, s))
print('kinds')
for x in [1, -5, 0, 2.5, 0.1, -0.0, 1e300, 5e-324, float('inf'), float('-inf'), float('nan'), True, None, [1], [0, (1, 2), 3], (0, (1, 2, 3), -2), (1, (0,), 0), (0, (), 0), (1, (), 2), (0, (0, 0, 1, 2), 0), (0, (1, 2), 'F'), (1, (1, 2), 'n'), (0, (), 'N'), (0, (1,), 'x'), (2, (1,), 0), (0, (10,), 0), (0, (1.5,), 0), (0, ('1',), 0), (0, 5, 0), (0, (1,), 1.5), (0, (1,)), (0, (1,), 0, 0), ('0', (1,), 0), F(1, 2), b'1', 10**40, {1}, 1j, D('1.10'), D('sNaN5')]:
    print(repr(x), t(D, x), t(D.from_float, x), t(D.from_number, x), t(getcontext().create_decimal, x), t(getcontext().create_decimal_from_float, x))
print('conversions')
vals = [D(x) for x in '0 -0 1 -1 1.0 2.5 -2.5 3.5 1.005 0.1 -0.05 1E+3 1E-3 123456789.987654321 1E+30 NaN sNaN -NaN12 Infinity -Infinity'.split()]
fs = [repr, str, int, float, bool, abs, operator.neg, operator.pos, round, math.floor, math.ceil, math.trunc, complex, math.sqrt, math.isnan, math.isinf, math.fabs, operator.index, oct, chr, D.as_tuple, D.as_integer_ratio, D.adjusted, D.__reduce__, copy.copy, copy.deepcopy, lambda d: hash(d) if not d.is_nan() or d.is_snan() else 'nan', lambda d: d.real, lambda d: d.imag, D.conjugate, D.radix, D.canonical, D.to_eng_string, D.to_integral, F, ascii, lambda d: f'{d}', lambda d: '%s %r' % (d, d), lambda d: '%d' % d, lambda d: '%.3f' % d, lambda d: '%e' % d, lambda d: f'{d:.2f}|{d:,}|{d:>8}|{d:e}|{d:%}|{d:+g}', lambda d: [d] * 2, lambda d: d.__sizeof__() > 0]
for a in vals: print(a, *(t(f, a) for f in fs[:11]), short(*(t(f, a) for f in fs)), sep=' | ')
for a in vals: print(a, *(t(round, a, n) for n in (0, 1, 2, -1, 5, 1.5, None, True, 40)), sep=' | ')
print('compare')
oth = [0, 1, -1, 2, True, 0.0, -0.0, 1.0, 2.5, 0.1, float('inf'), float('nan'), F(1), F(5, 2), F(1, 10), F(-1, 20), 1j, 1 + 0j, 2.5 + 0j, 'a', None, (1,), D('NaN'), D('sNaN')]
for op in operator.eq, operator.ne, operator.lt, operator.le, operator.gt, operator.ge:
    for a in vals: print(op.__name__, a, short(*(t(op, a, b) for b in oth)), short(*(t(op, b, a) for b in oth)))
for op in operator.add, operator.sub, operator.mul, operator.truediv, operator.floordiv, operator.mod, operator.pow, divmod, pow:
    for a in vals[2:8]: print(op.__name__, a, t(op, a, oth[3]), t(op, oth[8], a), t(op, a, oth[13]), short(*(t(op, a, b) for b in oth)), short(*(t(op, b, a) for b in oth)))
print(t(pow, D(7), D(3), D(5)), t(pow, D(7), 3, 5), t(pow, 7, D(3), 5), t(pow, D(-7), 3, 5), t(pow, D(7), -1, 5), t(pow, D(7), 3, 0), t(pow, D('1.5'), 3, 5), t(pow, D(0), 0, 5), t(pow, D(7), 3, 2.5), t(pow, D(7), 3, D('NaN')))
print('sets', {D(1), 1, 1.0, True, F(1)}, {D('0.5'): 'half'}[0.5], {0.5: 'half'}[D('0.50')], D(3) in [1, 2, 3], D(2) in {1, 2}, D(2) in range(5), sorted([D(3), 1, 2.5, F(1, 3), D('-1')]), max(D(1), 2), min(D('1.0'), 1), sum([D('0.1')] * 10), sum([1, D('2.5')]), math.fsum([D('0.1')] * 10), math.prod([D('1.1')] * 3), statistics.mean([D('0.1'), D('0.2')]), statistics.median([D(1), D(3)]), [D(1), D(2)] == [1, 2], (D(1),) < (2,), D(5).compare(D(3)), t(hash, D('sNaN')))

# contexts, signals and traps
import decimal
c = getcontext()
print(c, c.Etiny(), c.Etop(), c.radix(), c.flags[Inexact], c.traps[Overflow], sorted(f.__name__ for f in c.flags), len(c.traps))
for k, v in [('prec', 0), ('prec', -1), ('prec', 10), ('prec', 2.5), ('prec', '5'), ('prec', 10**19), ('prec', True), ('rounding', 'x'), ('rounding', 5), ('rounding', ROUND_UP), ('Emin', 1), ('Emin', -5), ('Emax', -1), ('Emax', 5), ('capitals', 2), ('capitals', 0), ('clamp', 2), ('clamp', 1), ('foo', 1), ('flags', []), ('traps', {})]:
    with localcontext() as c: print(k, v, t(setattr, c, k, v), getattr(c, k, None) if k not in ('flags', 'traps') else '')
for kw in [{}, {'prec': 5}, {'prec': 5, 'rounding': ROUND_DOWN, 'capitals': 0}, {'foo': 1}, {'prec': 0}, {'Emin': -3, 'Emax': 3}, {'traps': []}, {'flags': [Inexact]}, {'traps': [Inexact, Rounded]}]:
    print(kw, t(Context, **kw), t(lambda: localcontext(**kw).__enter__()))
    setcontext(DefaultContext)
with localcontext(prec=5) as c: print(D(1) / 3, c.prec, getcontext() is c)
with localcontext(Context(prec=3, rounding=ROUND_UP)) as c: print(D(2) / 3, D('1.0001') + 0)
print(getcontext().prec, t(localcontext, 5), t(setcontext, 5))
for name in 'InvalidOperation DivisionByZero Overflow Underflow Inexact Rounded Subnormal Clamped FloatOperation'.split():
    with localcontext(Context(prec=3, Emin=-5, Emax=5, traps=[getattr(decimal, name)])) as c:
        print(name, t(lambda: D(1) / 3), t(lambda: D(1) / 0), t(lambda: D(0) / 0), t(lambda: D(0) // 0), t(lambda: D(5) % 0), t(lambda: D('1E5') * 1000), t(lambda: D('1E-5') / 1000), t(lambda: D('1.00') + 0), t(lambda: D('1.0000') + 0), t(lambda: D(0.1)), t(lambda: D(1) < 0.5), t(lambda: D(1) == 1.0), t(lambda: D('sNaN') + 1), t(lambda: D('NaN') < 1), t(lambda: D('NaN') == 1), t(lambda: D('x')), t(lambda: D(-1).sqrt()), t(lambda: D(-1).ln()), t(lambda: D(0).ln()), t(lambda: D(12345) // D('0.001')), t(lambda: D(5).quantize(D('0.0001'))), t(lambda: divmod(D(1), 0)), t(lambda: D(0) ** 0), t(lambda: D('0E+9') + 0), t(lambda: D(2) ** 50), t(lambda: D('-2') ** D('0.5')), t(lambda: D(7).logb()), t(lambda: D(0).logb()))
        print('   ', c)
for e in 'DecimalException Clamped InvalidOperation DivisionByZero Inexact Rounded Subnormal Overflow Underflow FloatOperation'.split(): print(e, [k.__name__ for k in getattr(decimal, e).__mro__], getattr(decimal, e).__module__)
print(BasicContext, ExtendedContext, DefaultContext, sep='\n')
print([x for x in decimal.__all__ if not hasattr(decimal, x)] if hasattr(decimal, '__all__') else '', MAX_PREC, MAX_EMAX, MIN_EMIN, MIN_ETINY, HAVE_THREADS, HAVE_CONTEXTVAR)
for f in (lambda: D(value='3'), lambda: D(), lambda: D('1').foo, lambda: D(1).quantize(2), lambda: D('1.25').quantize(D('0.1'), ROUND_HALF_UP), lambda: D('1.25').quantize(D('0.1'), rounding=ROUND_UP), lambda: D('1.25').quantize(D('0.1'), 'ROUND_X'), lambda: D('1.25').quantize('0.1'), lambda: D('1.5').to_integral_value(ROUND_UP), lambda: D('1.5').to_integral_value(rounding=ROUND_DOWN), lambda: D(1).sqrt(5), lambda: D(1).max(2), lambda: D(1).max('2'), lambda: D(1).max(2.5), lambda: setattr(D(1), 'x', 1), lambda: D(2).fma(3, 4), lambda: D('123.456').as_tuple().digits, lambda: D('123.456').as_tuple()._asdict(), lambda: isinstance(D(1), float), lambda: type(D(1) + 1), lambda: D.__name__, lambda: D(1).__class__, lambda: D.__module__, lambda: DecimalTuple(1, (2,), 3), lambda: Context(prec=3).create_decimal('1.23456'), lambda: Context(prec=3).add(D('1.23456'), 1), lambda: Context(prec=3).divide(1, 3), lambda: Context(prec=3).divide(1), lambda: Context(prec=3).sqrt(2.0), lambda: Context(prec=3).power(2, 10), lambda: Context(prec=3).power(2, 10, 7), lambda: Context().copy().prec):
    print(t(f))
class Money(Decimal):
    def __repr__(self): return f'Money({self})'
m = Money('2.50')
print(m, repr(m), m + 1, repr(m + 1), type(m * 2).__name__, type(-m).__name__, type(m.quantize(D(1))).__name__, type(abs(m)).__name__, type(Money(m)).__name__, type(m.copy_abs()).__name__, m == D('2.5'), hash(m) == hash(D('2.5')), f'{m:.1f}', round(m), type(round(m, 1)).__name__, type(Money.from_float(0.5)).__name__, type(+m).__name__)

c = Context(prec=4)
f = c.flags
print(f, type(f).__name__, len(f), list(f)[:2], f == c.flags, f is c.flags)
c.divide(1, 3); print(f[Inexact], c.flags[Inexact]); c.clear_flags(); print(f[Inexact])
print(t(f.__setitem__, 'x', 1), t(f.__delitem__, Inexact), t(f.__getitem__, 'x'), t(f.copy), t(f.get, Inexact), t(f.get, 5), Inexact in f, t(f.update, {Inexact: True}), f[Inexact])
c.flags[Rounded] = 5; print(c.flags[Rounded], c)
c2 = c.copy(); c2.flags[Rounded] = False; print(c.flags[Rounded], c2.flags[Rounded], c == c2, c == c, hash(c) is not None)
d = {s: False for s in f}; d[Overflow] = True; c.traps = d; print(c.traps[Overflow], c.traps is d, c)
print(t(setattr, c, 'traps', {Overflow: True}), t(setattr, c, 'flags', [1]), t(setattr, c, 'capitals', 'a'), t(setattr, c, 'clamp', 2.0), t(setattr, c, 'Emin', None), t(setattr, c, 'Emax', -10**30), t(setattr, c, 'rounding', None), t(delattr, c, 'prec'), t(getattr, c, 'foo'), t(setattr, c, 'foo', 1))
print(t(Context, 5), t(Context, 5, ROUND_UP), t(Context, 'a'), t(Context, prec='a'), t(Context, traps=5), t(Context, traps=['x']), t(Context, flags=[Inexact, Rounded]), t(Context, rounding='x'), t(Context, traps={Inexact: True}), t(Context, None, None))
print(t(localcontext, prec=3, foo=1), t(localcontext, 1), t(localcontext, prec='x'))
with localcontext(ctx=Context(prec=2), rounding=ROUND_UP) as k: print(k.prec, k.rounding, Decimal(1) / 3)
print(t(c.create_decimal), t(c.create_decimal, 5), t(c.Etiny), t(c.add, 1), t(c.add, 1, 2, 3), t(c.add, 1, '2'), t(c.add, 1, 2.5), t(c.abs), t(c.abs, 1, 2), t(c.sqrt, 'x'), t(c.fma, 1, 2), t(c.power, a=2, b=3), t(c.power, 2, 3, modulo=5), t(c.divmod, 7, 2), t(c.is_nan, 5), t(c.quantize, 1, 2))
for s in '1E999999999999999999 1E1000000000000000000 10E999999999999999999 0E999999999999999999 0E1000000000000000000 1E-1999999999999999997 1E-1999999999999999998 0E-1999999999999999997 0E-1999999999999999998 1.5E-1999999999999999997 -1E99999999999999999999 1E-99999999999999999999 NaN9999999999999999999999999999999999'.split(): print(s, t(Decimal, s), t(Context(traps=[]).create_decimal, s), t(c.create_decimal, s))
print(t(Decimal, 1, 2), t(Decimal, 1, Context()), t(Decimal, '1', None), t(Decimal, 'x', Context(traps=[])), t(Decimal, value=1, context=None), t(Decimal.from_float, '1'), t(Decimal.from_number, '1'))

# dividing by nothing and by other kinds
n = D('NaN')
print(n == n, operator.eq(n, n), n != n, n in [n], [n] == [n], {n: 1}[n], (n,) == (n,))
for a, b in (1, 0), (0, 0), ('NaN', 1), ('sNaN', 1), ('inf', 'inf'), ('inf', 1), (1, 'inf'), (-1, 0), ('inf', 0), ('-inf', 2): print(a, b, t(divmod, D(a), D(b)), t(operator.floordiv, D(a), D(b)), t(operator.mod, D(a), D(b)), t(operator.truediv, D(a), D(b)))
for x in 1.5, F(1, 2), 'a', None, 1j, [1]: print(x, t(divmod, D(1), x), t(divmod, x, D(1)), t(operator.mod, D(1), x), t(operator.mod, x, D(1)), t(operator.mul, D(2), x), t(operator.mul, x, D(2)))
class X:
    def __mul__(self, o): return NotImplemented
class Y: pass
for x in X(), Y(): print(t(operator.mul, x, 'a'), t(operator.mul, 'a', x), t(operator.mul, x, [1]), t(operator.mul, (1,), x), t(operator.mul, x, {1}), t(operator.mul, b'a', x))
with localcontext() as c:
    c.clear_traps()
    for a, b in (1, 0), (-1, 0), (0, 0), ('NaN', 1), ('inf', 'inf'), ('inf', 0): print(a, b, divmod(D(a), D(b)), c.flags[InvalidOperation], c.flags[DivisionByZero]); c.clear_flags()

# rounding in every way, and the same operations with Fraction
ops = [operator.add, operator.sub, operator.mul, operator.truediv, operator.floordiv, operator.mod, operator.pow, divmod, operator.lt, operator.le, operator.eq, operator.ne, operator.gt]
vals = [D(x) for x in ['0', '-0', '1', '-1', '2', '3', '-7', '10', '0.1', '-0.30', '1.50', '2.5', '-2.5', '100', '1E+3', '1E-3', '123456789.123456789', '-9999999999999999999999999999', '0.000001234', '1E+30', 'NaN', 'Infinity', '-Infinity']]
for a in '0.125', '-0.375', '2.5', '-2.5', '1.005', '9.995', '-1.45', '1E+2':
    print(a, *(t(D(a).quantize, D(q), r) for q in ('1', '0.1', '0.01', '1E+1') for r in (ROUND_UP, ROUND_DOWN, ROUND_HALF_UP, ROUND_HALF_DOWN, ROUND_HALF_EVEN, ROUND_CEILING, ROUND_FLOOR, ROUND_05UP)))
for s in ['1', ' 1.5 ', '1_000.5', '.5', '5.', '1e5', '1E-5', '+3', '--3', '', 'abc', '1 2', 'inf', '-INF', 'nan', 'sNaN', 'NaN123', '0x10', '１２', '1,5', '1.2.3', '0e0', '00012.3400', 'e5']: print(ascii(s), t(D, s))
for x in [1, -5, 2.5, 0.1, 1e300, float('inf'), float('nan'), True, None, [1], (0, (1, 2, 3), -2), (1, (0,), 0), (0, (1, 2), 'F'), F(1, 2), b'1', 10**40]: print(repr(x), t(D, x))
for p in 1, 3, 28, 50:
    with localcontext() as c:
        c.prec = p
        print(p, D(1) / 3, D(2).sqrt(), D('1.23456789') * 1000, D(10) ** -3, D(2) ** D('0.5'), D(1).exp(), D(7).ln(), +D('1.23456789012345'), D('123456') + D('0.1'), sum([D('0.1')] * 10), D(355) / 113, t(lambda: D(5) // D('0.3')), t(lambda: D(12345678) % 7))
print(sum(map(D, ['0.1', '0.2', '0.3'])), D('0.1') + D('0.2') == D('0.3'), max(vals[:5]), sorted(vals[:19]), D(3).__class__.__name__, {D(1): 'a'}[1], D('1.0') == 1, hash(D('1.50')) == hash(1.5), D(5) in [5.0])
fr = [F(0), F(1), F(-1), F(1, 2), F(-2, 3), F(7, 4), F(22, 7), F(10**20, 3), F(5)]
for op in ops:
    for a in fr: print(op.__name__, a, *(t(op, a, b) for b in fr[:5]), short(*(t(op, a, b) for b in fr if op is not operator.pow or abs(b) < 100), *(t(op, x, y) for b in (0, 2, -3, True, 0.5, D(1), 2j, 'a', None) for x, y in ((a, b), (b, a)) if op is not operator.pow or abs(a) < 100 and not isinstance(b, complex))))
for a in fr: print(a, *(t(f, a) for f in (repr, str, int, float, bool, abs, operator.neg, operator.pos, round, math.floor, math.ceil, math.trunc, complex)), *(t(round, a, n) for n in (0, 1, 2, -1)), a.limit_denominator(3), a.as_integer_ratio(), a.numerator, a.denominator, a.is_integer())
for x in ['1/2', ' 3/6 ', '-4/8', '0.125', '1e-3', '1_0/2_0', '3/0', '1/-2', 'a', '', '1 /2', '+5', '.5', '5.', 'nan', 2.5, 0.1, float('inf'), float('nan'), D('0.3'), True, None, 1j, [1], F(2, 4)]: print(repr(x), t(F, x))
for a in (1, 2), (2, -4), (0, 5), (5, 0), (1.5, 2), (F(1, 2), 3), (6, F(3, 4)), ('1', 2), (1, None): print(a, t(F, *a))
print(F.from_float(0.75), F.from_decimal(D('0.75')), t(F.from_float, 'a'), F(numerator=3), F(3, denominator=6) if False else '', math.gcd(6, 4), sum([F(1, 3)] * 3), F(3, 2) in [1.5], F(1, 3).limit_denominator(2), F(3.14159).limit_denominator(100), t(F(1, 2).limit_denominator, 0))
