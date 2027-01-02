"""The functions of math in the site's Python against exact results: python test_math.py

Works out each result in whole numbers with 1,400 bits after the point and rounds it once. The libraries that CPython and
browsers use are off by one in the last digit every now and then; the site's functions (src/pymath.js) must give exactly
that float. The values: the borders where a function changes its way of working, the floats next to them, and random ones.
gamma and lgamma follow CPython's way, which is not exact either, so they are compared with this computer's math, loosely.
Needs pymini.js (node build.js). Another seed: python test_math.py 5"""
import json
import math
import os
import random
import subprocess
import sys
import time
from fractions import Fraction
from functools import lru_cache

HERE = os.path.dirname(os.path.abspath(__file__))
P = 1400
ONE = 1 << P


# ----- whole numbers as numbers with P bits after the point -----
def fix(x):
    x = Fraction(x)
    return x.numerator * ONE // x.denominator


def mul(a, b):
    return a * b >> P


def div(a, b):
    return (a << P) // b


def sqrt(a):
    return math.isqrt(a << P)


def small_atan(n, one):  # atan(1 / n)
    t = one // n
    s, k, sign = t, 3, -1
    while t:
        t //= n * n
        s += sign * (t // k)
        k += 2
        sign = -sign
    return s


@lru_cache(None)
def pi(bits):
    one = 1 << bits + 20
    return (16 * small_atan(5, one) - 4 * small_atan(239, one)) >> 20


def ln_near_1(m):
    z = div(m - ONE, m + ONE)
    t, s, k, zz = z, 0, 1, mul(z, z)
    while t not in (0, -1):
        s += t // k
        t = mul(t, zz)
        k += 2
    return 2 * s


LN2 = ln_near_1(2 * ONE)


def ln(a):
    e = a.bit_length() - P - 1
    m = a >> e if e >= 0 else a << -e
    if m > ONE * 4 // 3:
        m >>= 1
        e += 1
    return ln_near_1(m) + e * LN2


def exp(a):
    k = a // LN2
    r = a - k * LN2 >> 8
    t = s = ONE
    n = 1
    while t:
        t = mul(t, r) // n
        s += t
        n += 1
    for _ in range(8):
        s = mul(s, s)
    return s << k if k >= 0 else s >> -k


@lru_cache(None)
def sincos(x):
    bits = P + max(0, math.frexp(x)[1]) + 50
    half = pi(bits) >> 1
    v = Fraction(x)
    v = v.numerator * (1 << bits) // v.denominator
    q = (2 * v + half) // (2 * half)
    r = v - q * half >> bits - P

    def series(t, n):
        s = t
        while t not in (0, -1):
            t = -mul(mul(t, r), r) // (n * (n + 1))
            s += t
            n += 2
        return s
    s, c = series(r, 2), series(ONE, 1)
    return [(s, c), (c, -s), (-s, -c), (-c, s)][q & 3]


def atan(a):
    if a < 0:
        return -atan(-a)
    if a > ONE:
        return (pi(P) >> 1) - atan(div(ONE, a))
    for _ in range(4):
        a = div(a, ONE + sqrt(ONE + mul(a, a)))
    t, s, k, aa, sign = a, 0, 1, mul(a, a), 1
    while t:
        s += sign * (t // k)
        t = mul(t, aa)
        k += 2
        sign = -sign
    return s << 4


def erf(x, bits):
    x = Fraction(x)
    a = x.numerator * (1 << bits) // x.denominator
    t, s, n, aa = a, a, 1, a * a >> bits
    while t not in (0, -1):
        t = -(t * aa >> bits) // n
        s += t // (2 * n + 1)
        n += 1
    return (2 * s << bits) // math.isqrt(pi(bits) << bits)


def erfc(x):
    bits = P + int(x * x * 1.5) + 20 if x > 0 else P
    return (1 << bits) - erf(x, bits) >> bits - P


def asin(x):
    return pi(P) // 2 * (1 if x > 0 else -1) if abs(x) == 1 else atan(div(fix(x), sqrt(ONE - mul(fix(x), fix(x)))))


def cbrt(a):
    if a <= 0:
        return a and -cbrt(-a)
    n = a << 2 * P
    r = 1 << n.bit_length() // 3 + 1
    while True:
        y = (2 * r + n // (r * r)) // 3
        if y >= r:
            return r
        r = y


def half_exp(x, sign):  # (e^x + sign * e^-x) / 2
    e = exp(fix(abs(x)))
    r = e + sign * div(ONE, e) >> 1
    return sign * r if x < 0 else r


def asinh(x):
    return -asinh(-x) if x < 0 else ln(fix(x) + sqrt(mul(fix(x), fix(x)) + ONE))


def atan2(y, x):
    r = atan(div(fix(y), fix(x)))
    return r if x > 0 else r + pi(P) if y >= 0 else r - pi(P)


EXACT = {
    'log': lambda x: ln(fix(x)), 'log2': lambda x: div(ln(fix(x)), LN2), 'log10': lambda x: div(ln(fix(x)), ln(10 * ONE)), 'log1p': lambda x: ln(ONE + fix(x)),
    'exp': lambda x: exp(fix(x)), 'exp2': lambda x: exp(mul(fix(x), LN2)), 'expm1': lambda x: exp(fix(x)) - ONE,
    'sin': lambda x: sincos(x)[0], 'cos': lambda x: sincos(x)[1], 'tan': lambda x: div(*sincos(x)),
    'asin': asin, 'acos': lambda x: (pi(P) >> 1) - asin(x), 'atan': lambda x: atan(fix(x)), 'atan2': atan2,
    'sinh': lambda x: half_exp(x, -1), 'cosh': lambda x: half_exp(x, 1), 'tanh': lambda x: div(half_exp(x, -1), half_exp(x, 1)),
    'asinh': asinh, 'acosh': lambda x: ln(fix(x) + sqrt(mul(fix(x), fix(x)) - ONE)), 'atanh': lambda x: ln(div(ONE + fix(x), ONE - fix(x))) >> 1,
    'sqrt': lambda x: sqrt(fix(x)), 'cbrt': lambda x: cbrt(fix(x)), 'erf': lambda x: erf(x, P), 'erfc': erfc,
    'hypot': lambda *v: sqrt(sum(fix(Fraction(x) ** 2) for x in v)), 'pow': lambda x, y: fix(Fraction(x) ** int(y)),
    'fma': lambda x, y, z: fix(Fraction(x) * Fraction(y) + Fraction(z)),
}


def to_float(v):
    try:
        return float(Fraction(v, ONE))
    except OverflowError:
        return None


# ----- the values -----
def near(*borders):
    """Each border, the floats next to it, and numbers a little further off; positive and negative."""
    out = []
    for b in borders:
        out += [b, math.nextafter(b, math.inf), math.nextafter(b, 0), b * (1 + 1e-9), b * (1 - 1e-9), b * 1.01, b * 0.99]
    return out + [-x for x in out]


def values():
    U, many = random.uniform, range(60)
    usual = [i / 10 for i in range(-60, 61)] + [float(i) for i in range(-40, 41)] + [U(-10, 10) for _ in many] + [U(-1000, 1000) for _ in many]
    wide = [s * 10 ** U(-30, 30) for s in (1, -1) for _ in many] + [s * 10 ** U(-300, 300) for s in (1, -1) for _ in many]
    edge = near(1e-20, 1e-17, 1e-8, 0.005, 0.0078, 0.03, 0.5, 0.7853981633974483, 1.0, 2.0, 1e6, 1e10, 2.3e-308, 1e-290, 1e290) + [5e-324, 1e-310, 1.7976931348623157e308]
    every = usual + wide + edge
    grow = usual + [x for x in every if abs(x) < 1] + near(1.0, 6.0, 7.0, 21.0, 22.0, 27.3, 40.0, 50.0) + [U(-700, 700) for _ in many] + near(700.0, 709.0)
    angle = every + [i * math.pi / 180 for i in range(-360, 361, 5)] + [float(i) for i in range(-360, 361, 15)] + [i * math.pi / 2 for i in range(1, 40)] + [10 ** U(5, 22) for _ in many]
    unit = [x for x in every if abs(x) < 1] + [i / 100 for i in range(-99, 100)] + [s * (1 - 10 ** U(-16, 0)) for s in (1, -1) for _ in many]
    points = [(U(-9, 9), U(-9, 9)) for _ in range(300)] + [(float(a), float(b)) for a in range(-12, 13) for b in range(-12, 13) if a and b] + [(10 ** U(-150, 150), 10 ** U(-150, 150)) for _ in many]
    yield from ((f, [(x,) for x in every if x > 0]) for f in ('log', 'log2', 'log10', 'sqrt'))
    yield 'log1p', [(x,) for x in every if x > -1]
    yield from ((f, [(x,) for x in grow]) for f in ('exp', 'expm1', 'sinh', 'cosh', 'tanh'))
    yield 'erf', [(x,) for x in grow if abs(x) < 12]
    yield 'exp2', [(x,) for x in grow if abs(x) < 1000]
    yield 'erfc', [(x,) for x in grow if -12 < x < 29] + [(U(20, 27.3),) for _ in many]
    yield from ((f, [(x,) for x in angle]) for f in ('sin', 'cos', 'tan'))
    yield from ((f, [(x,) for x in unit]) for f in ('asin', 'acos', 'atanh'))
    yield from ((f, [(x,) for x in every]) for f in ('atan', 'asinh', 'cbrt'))
    yield 'acosh', [(x,) for x in every + [1 + 10 ** U(-15, 0) for _ in many] if x > 1]
    yield 'atan2', points
    yield 'hypot', points + [(x, y, x + 1.3) for x, y in points]
    yield 'pow', [(U(-10, 10), float(n)) for n in range(-60, 61) if n for _ in range(4)] + [(i / 10, float(n)) for i in range(1, 30) for n in (2, 3, 5, 10, 17, 30)]
    yield 'fma', [(x, y, U(-9, 9)) for x, y in points if 1e-100 < abs(x) < 1e100] + [(x, 1 / x, -1.0) for x, _ in points[:100]]


RUN = """const P = require(process.argv[1]); let s = ''; process.stdin.on('data', d => { s += d; }).on('end', () => {
  const r = P.run(s, '', { maxMs: 60000, maxSteps: 1e9 }); if (r.error) { console.error(r.error); process.exit(1); } process.stdout.write(r.stdout); });"""
PROGRAM = """import math
def text(f, v):
    try: return repr(f(*v))
    except (ValueError, OverflowError) as e: return type(e).__name__
print(*[text(getattr(math, %r), v) for v in %s], sep='\\n')
"""


def site(f, vals):
    """What the site's Python prints for them: in parts, as it stops after 200,000 characters."""
    out = []
    for k in range(0, len(vals), 4000):
        r = subprocess.run(['node', '-e', RUN, os.path.join(HERE, 'pymini.js')], input=PROGRAM % (f, '[' + ', '.join(map(repr, vals[k:k + 4000])) + ']'), capture_output=True, text=True, encoding='utf-8')
        if r.returncode:
            raise SystemExit(f'math.{f}: {r.stderr[:500]}')
        out += r.stdout.split()
    return out


def main():
    start, wrong, count = time.time(), 0, 0
    random.seed(int(sys.argv[1]) if len(sys.argv) > 1 else 1)
    for f, vals in values():
        got, bad = site(f, vals), []
        assert len(got) == len(vals), f
        for v, g in zip(vals, got):
            want = to_float(EXACT[f](*v))
            if g != ('OverflowError' if want is None else repr(want)) and not (want == 0 == float(g)):
                bad.append(f'{f}{v if len(v) > 1 else f"({v[0]!r})"} is {want!r}, not {g}')
        wrong += len(bad)
        count += len(vals)
        print(f'{f:6} {len(vals):5} values, {len(bad)} wrong', *bad[:3], sep='\n       ' if bad else ' ')
    loose = [(x,) for x in [i / 10 for i in range(1, 1700)] + [-i / 10 for i in range(1, 300) if i % 10] + [random.uniform(0, 3) for _ in range(300)]]
    for f in ('gamma', 'lgamma'):
        bad = [f'{f}({v[0]}) is {getattr(math, f)(*v)!r}, not {g}' for v, g in zip(loose, site(f, loose)) if not math.isclose(getattr(math, f)(*v), float(g), rel_tol=1e-15 if f == 'gamma' else 1e-14, abs_tol=0 if f == 'gamma' else 1e-15)]
        wrong += len(bad)
        count += len(loose)
        print(f'{f:6} {len(loose):5} values, {len(bad)} wrong', *bad[:3], sep='\n       ' if bad else ' ')
    print(json.dumps({'values': count, 'wrong': wrong}), f'{time.time() - start:.0f} s')
    return 1 if wrong else 0


if __name__ == '__main__':
    sys.exit(main())
