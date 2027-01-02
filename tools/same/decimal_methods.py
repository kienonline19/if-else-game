# Every method of Decimal in several contexts, with the flags it sets; the answers to one value are printed as a check number.
from decimal import *
D = Decimal
ctxs = [Context(traps=[]), Context(prec=3, rounding=ROUND_HALF_UP, Emin=-5, Emax=5, traps=[]), Context(prec=4, rounding=ROUND_CEILING, Emin=-3, Emax=7, clamp=1, traps=[]), Context(prec=7, rounding=ROUND_DOWN, Emin=0, Emax=9, traps=[]), Context(prec=6, rounding=ROUND_05UP, traps=[])]
vals = [D(x) for x in '0 -0 0E+3 0E-20 1 -1 2 -7 0.1 -0.30 2.5 -2.5 99.95 1E+3 1E-9 123456789.123456789 -9999999999 -5E-7 0.5 9E+8 NaN -NaN12345678901 sNaN7 Infinity -Infinity 1E+999999 -1E-999999 1.0E-1000026'.split()]
one = 'abs plus minus exp ln log10 logb sqrt normalize next_plus next_minus number_class to_integral_value to_integral_exact to_eng_string to_sci_string canonical copy_abs copy_negate is_canonical is_finite is_infinite is_nan is_qnan is_snan is_signed is_zero is_normal is_subnormal copy_decimal create_decimal'.split()
two = 'add subtract multiply divide divide_int remainder divmod remainder_near compare compare_signal compare_total compare_total_mag max min max_mag min_mag quantize same_quantum scaleb copy_sign next_toward power'.split()
def run(c, name, *a):
    c.clear_flags()
    try: r = repr(getattr(c, name)(*a))
    except Exception as e: r = f'{type(e).__name__} {e}'
    return ' '.join([r, *(f.__name__ for f in c.flags if c.flags[f])])
def short(texts): return int.from_bytes('|'.join(texts).encode(), 'big') % 998244353
for c in ctxs:
    print(c)
    for name in one:
        told = [run(c, name, a) for a in vals if name != 'exp' or not a.is_finite() or a.adjusted() < 6]
        print(name, told[9], told[13], short(told))
    for name in two:
        for a in vals[c.prec % 3::3] if name == 'power' else vals[len(name) % 2::2]:
            told = [run(c, name, a, b) for b in vals[c.prec % 2::2] if name != 'power' or abs(a.copy_abs().adjusted()) < 400 and (not b.is_finite() or b.adjusted() < 5)]
            if told: print(name, a, told[len(name) % len(told)], short(told))
