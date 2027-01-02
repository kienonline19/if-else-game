# Every function of statistics with every kind of number, and NormalDist. Lists of results are printed as check numbers.
import statistics as st, random, math
from fractions import Fraction as F
from decimal import Decimal as D
def short(*texts): return int.from_bytes('|'.join(texts).encode(), 'big') % 998244353
def t(f, *a, **k):
    try: return repr(f(*a, **k))
    except Exception as e: return f'{type(e).__name__}: {str(e)[:24] if "coerce" in str(e) else e}' # which of two kinds is named first changes from run to run
nan, inf = float('nan'), float('inf')
r = random.Random(5)
data = [[], [5], [1, 2], [1, 2, 3, 4], [3, 1, 2], [-5, 0, 5], [0, 0, 0], [1, 1, 2, 2, 3], [True, False, True], [1.5, 2.5, 4.0], [0.1, 0.2, 0.3], [1, 2.5], [-1.5, 0.0, 7.25, 7.25], [F(1, 2), F(1, 3)], [F(1, 2), 1], [F(1, 2), 0.5], [D('0.1'), D('0.2')], [D('1.5'), 2], [D(1), D(3), D(3)],
        [D('1.1'), 0.5], [nan, 1.0], [inf, 1.0], [inf, -inf], [D('NaN'), D(1)], [D('Infinity'), 1], ['a', 'b'], ['a', 'b', 'a'], [1, 'a'], [None], [1j, 2j], [1e308, 1e308], [1e-320, 3e-320], [10**30, 1], [10**400, 1], (4, 5), range(1, 11), {1: 2, 3: 4}, 'hello', 5, None, [r.randint(-100, 100) for _ in range(25)], [r.uniform(-5, 5) for _ in range(30)], [round(r.gauss(50, 10), 2) for _ in range(40)], [2, 4, 4, 4, 5, 5, 7, 9], [1, 2, 3, 4, 4.5], [D(x) / 7 for x in range(1, 9)], [F(x, 7) for x in range(1, 9)]]
fs = 'mean fmean geometric_mean harmonic_mean median median_low median_high median_grouped mode multimode pstdev pvariance stdev variance quantiles'.split()
for name in fs:
    for d in data: print(name, repr(d)[:60], t(getattr(st, name), d), t(getattr(st, name), iter(d)) if not isinstance(d, (int, type(None))) else '')
for d in data:
    if d in (5, None): continue
    print(repr(d)[:60], t(st.pstdev, d, 3), short(t(st.pvariance, d, mu=2), t(st.stdev, d, 1), t(st.variance, d, xbar=2.5), t(st.quantiles, d, n=3), t(st.quantiles, d, n=10), t(st.quantiles, d, method='inclusive'), t(st.quantiles, d, n=5, method='inclusive'), t(st.quantiles, d, n=1), t(st.quantiles, d, n=0), t(st.quantiles, d, method='x'), t(st.median_grouped, d, 2), t(st.median_grouped, d, interval=5)))
for w in [1, 2, 3], [0, 0, 1], [1, 1], [0, 0, 0], [-1, 2, 3], [0.5, 0.25, 0.25], [F(1, 2), 1, 2]:
    for d in [1, 2, 4], [1.5, 2.5, 3.5], [F(1, 2), F(1, 3), 1], [D(1), D(2), D(4)], [-1, 2, 3], [0, 1, 2]: print(w, d, t(st.fmean, d, w), t(st.fmean, d, weights=w), t(st.harmonic_mean, d, w), t(st.harmonic_mean, d, weights=w))
xs = [[1, 2, 3, 4, 5], [1.5, 2.5, 3.0, 9.0, 0.5], [1, 1, 1, 1, 1], [5, 4, 3, 2, 1], [1, 2], [1], [], [F(1, 2), F(3, 2), 2, 3, 4], [D(1), D(2), D(3), D(4), D(6)], [1, 2, 3, 4, 'a'], [10**20, 2, 3, 4, 5]]
for x in xs:
    for y in xs: print(t(st.covariance, x, y), short(t(st.covariance, x, y), t(st.correlation, x, y), t(st.correlation, x, y, method='ranked'), t(st.linear_regression, x, y), t(st.linear_regression, x, y, proportional=True)))
print(t(st.correlation, [1, 2], [3, 4], method='x'), t(st.mean), t(st.mean, [1], [2]), t(st.fmean, data=[1, 2]), st.linear_regression([1, 2], [3, 5]).slope, st.StatisticsError.__mro__, st.mean(data=[1, 2, 3]))

from statistics import NormalDist as N, StatisticsError
ds = [N(), N(5), N(100, 15), N(-3, 0.5), N(0, 0), N(mu=2, sigma=7.25), N(1e10, 1e-3), N(F(1, 2), 3), N(D('1.5'), 2)]
for d in ds:
    print(d, d.mean, d.median, d.mode, d.stdev, d.variance, hash(d) == hash((d.mean, d.stdev)), t(d.quantiles), t(d.quantiles, n=10), t(d.quantiles, 1))
    for x in -5, 0, 1, 2.5, 100, 130, F(1, 3), D(1), 'a', None, float('nan'), float('inf'): print(x, t(d.pdf, x), t(lambda: round(d.cdf(x), 12)), t(d.zscore, x), t(lambda: d + x), t(lambda: d - x), t(lambda: x + d), t(lambda: x - d), t(lambda: d * x), t(lambda: x * d), t(lambda: d / x), t(lambda: x / d), d == x)
    for p in 0.5, 0.01, 0.99, 0.001, 1e-10, 1e-300, 0.9999999, 0, 1, -1, 2, 0.25, 0.925, 0.075, 0.0750000001: print(p, t(d.inv_cdf, p))
    for e in ds: print(t(lambda: round(d.overlap(e), 9)), t(lambda: d + e), t(lambda: d - e), t(lambda: d * e), d == e, d != e)
    print(t(d.overlap, 5), +d, -d, t(setattr, d, 'mean', 5), t(lambda: d < d))
print(t(N, 1, -1), t(N, 'a'), t(N, 1, 2, 3), t(N, sigma=2), t(N, None), N(1, 2) in {N(1, 2)}, t(N.from_samples, [1, 2, 3, 4]), t(N.from_samples, [1]), t(N.from_samples, []), t(N.from_samples, [1.5, 2.5, 9]), t(N.from_samples, (x * x for x in range(5))), t(N.from_samples, [F(1, 2), F(1, 3)]), t(N.from_samples, [D(1), D(2)]), t(N.from_samples, [float('inf'), 1.0]), t(N.from_samples, ['a', 'b']))
print(N(10, 2).samples(5, seed=3), N(0, 1).samples(3, seed='x'), N().samples(0), len(N().samples(4)))
random.seed(8); print(N(50, 10).samples(3), N.__name__, N.__module__, isinstance(N(), N))
class M(N): pass
print(M(1, 2), M.from_samples([1, 2, 3]), type(M(1, 2) + 1).__name__, type(-M(1, 2)).__name__, M(1, 2) == N(1, 2))
m = st.NormalDist(1060, 195); print(round((m.cdf(1200 + 0.5) - m.cdf(1100 - 0.5)) * 100.0, 1), list(map(round, m.quantiles())), list(map(round, m.quantiles(n=10))))
