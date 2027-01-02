"""The second answers to unit 8: fractions, complex numbers, polynomials, geometry (see ex2_core.py)."""
import itertools
import math
from fractions import Fraction as F

from ex2_01 import dmy, DATE, derive, divide, real_roots, triangle, trim
from ex2_core import D, E3, E4, E6, I, PI, Q, Rows, Text, need, num, root

C6, C4, A100, N30 = I(-E6, E6), I(-E4, E4), I(-100, 100), I(0, 30)
X, R, R6 = D(-E3, E3), D(0, E3), D(-E6, E6)          # a coordinate, a radius, a decimal


def same(*v):
    return list(v)


# ---------- records that come back unchanged ----------
def FRACTION(s):
    p, q = C6(s), C6(s)
    need(q != 0, 'the denominator is 0')
    return p, q


def MIXED(s):
    return C4(s), C4(s), I(1, E4)(s)


Q('475', FRACTION, list)
Q('476 522 523 524', MIXED, list)
Q('477 540 541', X, X, same)
Q('478 555 556', X, X, X, same)
Q('479', A100, N30, same)
Q('481 593 594', DATE, dmy)


def line(a, b, c):
    need(a or b, 'a and b are both 0')
    return [a, b, c]


Q('482', R6, R6, R6, line)


def RADIUS(s):
    r = R(s)
    need(r > 0, 'the radius is not positive')
    return r


Q('483 566 567', X, X, RADIUS, same)
Q('574 575', X, X, X, RADIUS, same)
Q('532 533 534', X, X, same)


# ---------- monomials: a·xⁿ is (a, n) ----------
def mono(a, n):
    return [a, n] if a else [0, 0]


def mono_quotient(a, n, b, m):
    return mono(F(a, b), n - m) if b else 'UNDEFINED'


def mono_derivative(a, n, k=1):
    for _ in range(k):
        a, n = a * n, n - 1
    return mono(a, n)


Q('486 491', A100, N30, A100, N30, lambda a, n, b, m: mono(a * b, n + m))
Q('487', A100, N30, mono_derivative)
Q('488 492', A100, N30, A100, N30, mono_quotient)
Q('489', A100, N30, I(0, 40), mono_derivative)
Q('490', A100, N30, I(-10, 10), lambda a, n, x: a * x ** n)


# ---------- polynomials: the coefficients, the one of the highest power first; 0 is [] ----------
def POLY(top):
    def read(s):
        n = I(0, top)(s)
        p = [A100(s) for _ in range(n + 1)]
        need(p[0] or n == 0, 'the first coefficient is 0')
        return trim(p)
    return read


def show(p):
    p = trim(p)
    return [len(p) - 1, *p] if p else [0, 0]


def add(p, q, sign=1):
    pairs = itertools.zip_longest(p[::-1], q[::-1], fillvalue=0)
    return [a + sign * b for a, b in pairs][::-1]


def times(p, q):
    out = [0] * max(len(p) + len(q) - 1, 0)
    for i, a in enumerate(p):
        for j, b in enumerate(q):
            out[i + j] += a * b
    return out


def over(p, q, part):
    return show(divide(p, q)[part]) if q else 'UNDEFINED'


def derivative(p, k=1):
    for _ in range(k):
        p = derive(p)
    return show(p)


P20 = POLY(20)
Q('480', P20, show)
Q('493 502', P20, P20, lambda p, q: show(add(p, q, -1)))
Q('494 501', P20, P20, lambda p, q: show(add(p, q)))
Q('495 503', P20, P20, lambda p, q: show(times(p, q)))
Q('496 504', P20, P20, lambda p, q: over(p, q, 0))
Q('497', P20, P20, lambda p, q: over(p, q, 1))
Q('498', P20, derivative)
Q('499', P20, I(0, 25), derivative)
Q('500', P20, A100, lambda p, x: sum(c * x ** k for k, c in enumerate(p[::-1])))


def zeros(p, lo, hi):
    need(lo < hi)
    return (real_roots(p, lo, hi) or 'NONE') if p else 'ALL'


Q('505', POLY(8), I(-E3, E3), I(-E3, E3), zeros)


# ---------- fractions ----------
def frac(v):
    """Fraction keeps itself reduced, with a positive denominator and 0 as 0/1."""
    return [v.numerator, v.denominator]


def FR(s):
    return F(*FRACTION(s))


Q('506', FR, frac)
Q('507 516', FR, FR, lambda x, y: frac(x + y))
Q('508 517', FR, FR, lambda x, y: frac(x - y))
Q('509 518', FR, FR, lambda x, y: frac(x * y))
Q('510 519', FR, FR, lambda x, y: frac(x / y) if y else 'UNDEFINED')
Q('511', FRACTION, lambda f: math.gcd(*f) == 1)


def same_denominator(x, y):
    d = math.lcm(x.denominator, y.denominator)
    return [int(x * d), int(y * d), d]


Q('512', FR, FR, same_denominator)
Q('513', FR, lambda x: x > 0)
Q('514', FR, lambda x: x < 0)
Q('515', FR, FR, lambda x, y: -1 if x < y else int(x > y))
Q('520', FR, lambda x: frac(x + 1))
Q('521', FR, lambda x: frac(x - 1))


# ---------- mixed numbers ----------
def MX(s):
    w, p, q = MIXED(s)
    return w + F(p, q)


def mixed(v):
    w = math.floor(v)
    return [w, *frac(v - w)]


Q('525', MX, mixed)
Q('526', MX, MX, lambda x, y: mixed(x + y))
Q('527', MX, MX, lambda x, y: mixed(x - y))
Q('528', MX, MX, lambda x, y: mixed(x * y))
Q('529', MX, MX, lambda x, y: mixed(x / y) if y else 'UNDEFINED')
Q('530', MIXED, lambda f: 0 <= f[1] < f[2] and math.gcd(f[1], f[2]) == 1)


def mixed_pair(x, y):
    d = math.lcm(x.denominator, y.denominator)
    return Rows([math.floor(v), int((v - math.floor(v)) * d), d] for v in (x, y))


Q('531', MX, MX, mixed_pair)


# ---------- complex numbers: the rules for i · i = −1 ----------
def cmul(a, b, c, d):
    return [a * c - b * d, a * d + b * c]


def cdiv(a, b, c, d):
    size = F(c) ** 2 + F(d) ** 2
    return [v / size for v in cmul(F(a), F(b), F(c), -F(d))] if size else 'UNDEFINED'


def cpower(a, b, n):
    need(a or b or n, '0 to the power of 0')
    r = [1, 0]
    for _ in range(n):
        r = cmul(*r, a, b)
    return r


Q('535', X, X, X, X, lambda a, b, c, d: [a + c, b + d])
Q('536', X, X, X, X, lambda a, b, c, d: [a - c, b - d])
Q('537', X, X, X, X, cmul)
Q('538', X, X, X, X, cdiv)
Q('539', I(-10, 10), I(-10, 10), I(0, 50), cpower)


# ---------- points ----------
def P2(s):
    return X(s), X(s)


def P3(s):
    return X(s), X(s), X(s)


def far(p, q):
    """The square of the distance, which is exact."""
    return sum((a - b) ** 2 for a, b in zip(p, q))


def distance(p, q):
    return root(far(p, q))


def point(*p):
    return '(' + ', '.join(v if isinstance(v, str) else num(v) for v in p) + ')'


def mirror(*signs):
    return lambda *p: [s * v for s, v in zip(signs, p)]


Q('542', X, X, lambda *p: Text(point(*p)))
Q('557', X, X, X, lambda *p: Text(point(*p)))
Q('543', P2, P2, distance)
Q('558', P3, P3, distance)
Q('544', P2, P2, lambda p, q: abs(p[0] - q[0]))
Q('545', P2, P2, lambda p, q: abs(p[1] - q[1]))
Q('559', P3, P3, lambda p, q: abs(p[0] - q[0]))
Q('560', P3, P3, lambda p, q: abs(p[1] - q[1]))
Q('561', P3, P3, lambda p, q: abs(p[2] - q[2]))
Q('546', X, X, mirror(-1, -1))
Q('547', X, X, mirror(1, -1))
Q('548', X, X, mirror(-1, 1))
Q('549', X, X, lambda x, y: [y, x])
Q('550', X, X, lambda x, y: [-y, -x])
Q('551', X, X, lambda x, y: x > 0 and y > 0)
Q('552', X, X, lambda x, y: x < 0 and y > 0)
Q('553', X, X, lambda x, y: x < 0 and y < 0)
Q('554', X, X, lambda x, y: x > 0 and y < 0)
Q('562', X, X, X, mirror(-1, -1, -1))
Q('563', X, X, X, mirror(1, 1, -1))
Q('564', X, X, X, mirror(1, -1, 1))
Q('565', X, X, X, mirror(-1, 1, 1))


# ---------- circles and spheres ----------
Q('484', X, X, RADIUS, lambda x, y, r: [PI * r * r, 2 * PI * r])
Q('568', X, X, RADIUS, lambda x, y, r: Text(point(point(x, y), r)))
Q('576', X, X, X, RADIUS, lambda x, y, z, r: Text(point(point(x, y, z), r)))
Q('569', X, X, RADIUS, lambda x, y, r: 2 * PI * r)
Q('570', X, X, RADIUS, lambda x, y, r: PI * r * r)
Q('577', X, X, X, RADIUS, lambda x, y, z, r: 4 * PI * r * r)
Q('578', X, X, X, RADIUS, lambda x, y, z, r: 4 * PI * r ** 3 / 3)


def meet(p, r, q, s):
    d = far(p, q)
    if d == 0 and r == s:
        return 'SAME'
    if d > (r + s) ** 2:
        return 'APART'
    if d < (r - s) ** 2:
        return 'INSIDE'
    return 'TOUCH' if d in ((r + s) ** 2, (r - s) ** 2) else 'CROSS'


Q('571', P2, RADIUS, P2, RADIUS, meet)
Q('579', P3, RADIUS, P3, RADIUS, meet)
Q('572', P2, RADIUS, P2, lambda p, r, q: far(p, q) < r * r)
Q('580', P3, RADIUS, P3, lambda p, r, q: far(p, q) < r * r)


def union(p, r, q, s):
    """Both disks less what they share: the two pieces that the common chord cuts off. Each is a part of a disk less a triangle."""
    kind = meet(p, r, q, s)
    if kind in ('APART', 'TOUCH') and far(p, q) >= (r + s) ** 2:
        return PI * (r * r + s * s)
    if kind != 'CROSS':
        return PI * max(r, s) ** 2
    d = distance(p, q)
    a = (d * d + r * r - s * s) / (2 * d)             # from the first center to the chord; negative: beyond it
    h = root(r * r - a * a)                           # half of the chord
    parts = [float(t) ** 2 * math.atan2(h, e) - float(e * h) for t, e in ((r, a), (s, d - a))]
    return float(PI * (r * r + s * s)) - math.fsum(parts)


Q('573', P2, RADIUS, P2, RADIUS, union)


# ---------- triangles ----------
def twice(a, b, c):
    """Twice the area, with a sign: positive when a, b, c run counterclockwise."""
    return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])


def T(s):
    t = P2(s), P2(s), P2(s)
    need(twice(*t), 'the points lie on one line')
    return t


def perimeter(t):
    return distance(t[0], t[1]) + distance(t[1], t[2]) + distance(t[2], t[0])


def centroid(t):
    return [F(a + b + c) / 3 for a, b, c in zip(*t)]


Q('485', T, lambda t: [abs(twice(*t)) / 2, perimeter(t), *centroid(t)])
Q('581 582', T, lambda t: [v for p in t for v in p])
Q('583', T, lambda t: Text(point(*(point(*p) for p in t))))
Q('584', P2, P2, P2, lambda *t: twice(*t) != 0)
Q('585', T, perimeter)
Q('586', T, lambda t: abs(twice(*t)) / 2)
Q('587', T, centroid)
Q('588', T, lambda t: list(sorted(t, key=lambda p: -p[0])[0]))
Q('589', T, lambda t: list(sorted(t, key=lambda p: p[1])[0]))
Q('590', T, P2, lambda t, p: sum(distance(p, v) for v in t))
Q('591', T, P2, lambda t, p: abs(twice(*t)) == abs(twice(p, t[1], t[2])) + abs(twice(t[0], p, t[2])) + abs(twice(t[0], t[1], p)))
Q('592', T, lambda t: triangle(far(t[0], t[1]), far(t[1], t[2]), far(t[2], t[0])))
