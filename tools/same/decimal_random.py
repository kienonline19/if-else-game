# Decimal: 4,000 random calculations in random contexts, with the flags they set; ten of them make one check number.
import random
from decimal import *
r = random.Random(1)
def short(texts): return int.from_bytes('|'.join(texts).encode(), 'big') % 998244353
R = [ROUND_CEILING, ROUND_DOWN, ROUND_FLOOR, ROUND_HALF_DOWN, ROUND_HALF_EVEN, ROUND_HALF_UP, ROUND_UP, ROUND_05UP]
def num():
    k = r.random()
    if k < .04: return Decimal(r.choice(['NaN', 'sNaN', 'Infinity', '-Infinity', 'NaN12', '-sNaN3']))
    n = r.choice([r.randint(0, 9), r.randint(0, 999), r.getrandbits(40), r.getrandbits(120), 10**r.randint(0, 30), 10**r.randint(1, 30) - 1, 5 * 10**r.randint(0, 12)])
    return Decimal((r.randint(0, 1), tuple(map(int, str(n))), r.choice([0, 0, -1, -2, r.randint(-12, 12), r.randint(-40, 40), -len(str(n))])))
one = 'abs plus minus exp ln log10 logb sqrt normalize next_plus next_minus number_class to_integral_value to_integral_exact to_eng_string to_sci_string create_decimal'.split()
two = 'add subtract multiply divide divide_int remainder divmod remainder_near compare compare_signal compare_total max min max_mag min_mag quantize scaleb next_toward power'.split()
told = []
for i in range(4000):
    c = Context(prec=r.choice([1, 2, 3, 5, 9, 16, 28, 40]), rounding=r.choice(R), Emin=r.choice([-999999, -3, -20, 0]), Emax=r.choice([999999, 3, 20, 45]), capitals=r.randint(0, 1), clamp=r.randint(0, 1), traps=r.choice([[], [], [InvalidOperation], [Inexact], [Subnormal, Overflow]]))
    name = r.choice(one + two + two + ['fma', 'pow3'])
    a = [num() for _ in range(1 if name in one else 2 if name in two else 3)]
    if name == 'exp' and a[0].is_finite() and a[0].adjusted() > 4: continue
    if name == 'power' and a[1].is_finite() and a[1].adjusted() > 5: continue
    try: s = repr(getattr(c, name)(*a)) if name != 'pow3' else repr(c.power(*a))
    except Exception as e: s = f'{type(e).__name__} {e}'
    told.append(' '.join([s, *(f.__name__ for f in c.flags if c.flags[f])]))
    if i % 10 == 9:
        print(i, name, *a, c.prec, c.rounding, c.Emin, c.Emax, c.clamp, '->', told[-1], short(told))
        told = []
