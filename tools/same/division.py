# Dividing whole numbers, exact sums and x * y + z: tiny, huge, halfway and signed results.
import math, random
def t(f, *a):
    try: return repr(f(*a))
    except Exception as e: return f'{type(e).__name__}: {e}'
def short(*texts): return int.from_bytes('|'.join(texts).encode(), 'big') % 998244353
def div(a, b): return a / b
for a, b in (1, 2**1074), (1, 2**1075), (3, 2**1075), (3, 2**1076), (5, 2**1076), (2**1024, 1), (2**1024 - 2**970, 1), (2**1024 - 2**970 - 1, 1), (2**1024 - 2**971, 1), (10**400, 10**390), (10**400, 3), (3, 10**400), (-1, 2**1074), (1, -2**1074), (0, -5), (0, 10**400), (7, 0), (0, 0), (2**53 + 1, 1), (2**53 + 3, 1), (2**54 + 2, 2), (10**308, 1), (10**309, 1), (10**309, 10), (10**330, 10**22), (1, 10**308), (1, 10**323), (1, 10**324), (25, 10**325), (-7, 2), (7, -2), (-10**30, 7), (1, 3):
    print(t(div, a, b), t(div, -a, b), t(float, a) if b == 1 else '')
r = random.Random(3)
for _ in range(60):
    pairs = [(r.getrandbits(r.randint(1, 1200)) * r.choice((1, -1)), r.getrandbits(r.randint(1, 1200)) + 1) for _ in range(50)]
    print(t(div, *pairs[0]), short(*(t(div, a, b) for a, b in pairs)))
inf, nan, big = float('inf'), float('nan'), 1.7976931348623157e308
for v in [1, 2.5, 3], [nan, 1.0], [inf, 1], [inf, -inf], [-inf] * 2, [1e308, 1e308], [1e308, 1e308, -1e308], [1e308, -1e308, 1e308], [inf, nan], [nan, inf, -inf], [1e308] * 3 + [inf], [0.1] * 10, [-0.0], [], ['a'], [1, None], [10**400], [1e16, 1, -1e16], [5e-324, 5e-324], [big, big * 2**-54], [big, 9.979201547673599e291], [True, 2, 0.5], [3, 0.1, 10**30]:
    print(t(math.fsum, v), t(sum, v), t(math.sumprod, v, v), t(math.sumprod, v, [1] * len(v)), t(math.sumprod, v, [0] * len(v)))
vs = [0.0, -0.0, 1.0, -1.0, 0.1, 3.0, 1e308, -1e308, big, 1e-308, 5e-324, -5e-324, 2.2250738585072014e-308, 1e154, 1e-154, 1e-160, 1e160, 1e300, inf, -inf, nan, 1 + 2**-52, 1 - 2**-53, 2.0**-537, 2.0**997]
for x in vs:
    for y in vs: print(x, y, t(math.fma, x, y, vs[vs.index(x) - 3] if x == x else 1.0), short(*(t(math.fma, x, y, z) for z in vs)))
def num(): return math.ldexp((0.5 + r.random() / 2) * r.choice((1, -1)), r.randint(-1073, 1024)) if r.random() < .5 else math.ldexp(r.random() * r.choice((1, -1)), r.randint(-40, 40))
for _ in range(60):
    triples = [(x := num(), y := num(), r.choice([num(), -x * y, -x * y * (1 + 2**-52), x * y / 2**53, x * y / 2**54])) for _ in range(30)]
    print(t(math.fma, *triples[0]), short(*(t(math.fma, *v) for v in triples)))
for k in range(300):
    n = r.randint(1, 8); p, q = [num() for _ in range(n)], [num() for _ in range(n)]
    if k % 3 == 0: p += p[:2]; q += [-v for v in q[:2]]
    print(t(math.sumprod, p, q), t(math.fsum, p), t(sum, p), t(math.fsum, [a * b for a, b in zip(p, q)]))
