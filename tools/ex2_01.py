"""The second answers to units 1 to 4: numbers, basic programs, conditions, loops and dates, functions (see ex2_core.py)."""
import calendar
import itertools
import math
from datetime import date, timedelta
from fractions import Fraction as F

from ex2_core import (D, E3, E4, E5, E6, E9, I, PERFECT, Q, Rows, TEXT, Text, W, Wrong, answer, decimal, digits, down, need, num, prime,
                      root, square, up, whole)

fact, N5, N18 = math.factorial, I(1, E5), I(1, 10 ** 18)
X5, N60, N600 = I(-5, 5), I(1, 60), I(0, 60)


def tri(k):
    return k * (k + 1) // 2


# ---------- sums ----------
Q('001 077 116', N5, lambda n: sum(range(1, n + 1)))
Q('002', N5, lambda n: sum(k * k for k in range(1, n + 1)))
Q('003', N5, lambda n: math.fsum(1 / k for k in range(1, n + 1)))
Q('004', N5, lambda n: math.fsum(1 / (2 * k) for k in range(1, n + 1)))
Q('005', I(0, E5), lambda n: math.fsum(1 / (2 * k + 1) for k in range(n + 1)))
Q('006', N5, lambda n: math.fsum(1 / (k * (k + 1)) for k in range(1, n + 1)))
Q('007', N5, lambda n: math.fsum(k / (k + 1) for k in range(1, n + 1)))
Q('008', I(0, E5), lambda n: math.fsum((2 * k + 1) / (2 * k + 2) for k in range(n + 1)))
Q('009', I(0, 500), fact)


def power(x, n):
    need((x, n) != (0, 0))
    return x ** n


Q('010 739', I(-100, 100), I(0, 500), power)
Q('011 740', N60, lambda n: sum(fact(k) for k in range(1, n + 1)))
Q('012 117 741', X5, N60, lambda x, n: sum(x ** k for k in range(1, n + 1)))
Q('013 742', X5, N60, lambda x, n: sum(x ** (2 * k) for k in range(1, n + 1)))
Q('014 743', X5, N600, lambda x, n: sum(x ** (2 * k + 1) for k in range(n + 1)))
Q('015', N5, lambda n: math.fsum(1 / t for t in itertools.accumulate(range(1, n + 1))))
Q('016 080', X5, N60, lambda x, n: sum(F(x ** k, tri(k)) for k in range(1, n + 1)))
Q('017 710 745', X5, N60, lambda x, n: sum(F(x ** k, fact(k)) for k in range(1, n + 1)))
Q('018 746', X5, N600, lambda x, n: sum(F(x ** (2 * k), fact(2 * k)) for k in range(n + 1)))
Q('019', X5, N600, lambda x, n: 1 + sum(F(x ** (2 * k + 1), fact(2 * k + 1)) for k in range(n + 1)))
Q('067', X5, N60, lambda x, n: sum((-1) ** (k + 1) * x ** k for k in range(1, n + 1)))
Q('068', X5, N60, lambda x, n: sum((-1) ** k * x ** (2 * k) for k in range(1, n + 1)))
Q('069', X5, N600, lambda x, n: sum((-1) ** k * x ** (2 * k + 1) for k in range(n + 1)))
Q('070', N5, lambda n: math.fsum((-1) ** (k + 1) / tri(k) for k in range(1, n + 1)))
Q('071', X5, N60, lambda x, n: sum(F((-1) ** k * x ** k, tri(k)) for k in range(1, n + 1)))
Q('072', X5, N60, lambda x, n: sum(F((-1) ** k * x ** k, fact(k)) for k in range(1, n + 1)))
Q('073', X5, N600, lambda x, n: sum(F((-1) ** (k + 1) * x ** (2 * k), fact(2 * k)) for k in range(n + 1)))
Q('074', X5, N600, lambda x, n: 1 + sum(F((-1) ** (k + 1) * x ** (2 * k + 1), fact(2 * k + 1)) for k in range(n + 1)))
Q('086', N5, lambda n: sum(range(1, n + 1)) ** 2)


# ---------- divisors ----------
def divisors(n):
    return [d for d in range(1, n + 1) if n % d == 0]


N6 = I(1, E6)
Q('020 078', N6, divisors)
Q('021', N6, lambda n: sum(divisors(n)))
Q('022', N6, lambda n: math.prod(divisors(n)))
Q('023', N6, lambda n: len(divisors(n)))
Q('024', N6, lambda n: [d for d in divisors(n) if d % 2 == 1])
Q('025', N6, lambda n: sum(d for d in divisors(n) if d % 2 == 0))
Q('026', N6, lambda n: math.prod(d for d in divisors(n) if d % 2 == 1))
Q('027', N6, lambda n: sum(d % 2 == 0 for d in divisors(n)))
Q('028', N6, lambda n: sum(divisors(n)[:-1]))
Q('029 747', N6, lambda n: max(d for d in divisors(n) if d % 2 == 1))
Q('030', I(1, E9), lambda n: n in PERFECT)
Q('031', I(1, E9), prime)
Q('093', I(-E9, E9), prime)
Q('032', I(1, E9), square)
Q('062 092', I(1, E9), I(1, E9), math.gcd)
Q('063', I(1, E9), I(1, E9), lambda a, b: a * b // math.gcd(a, b))


# ---------- roots inside roots: from the inside to the outside ----------
def nest(terms):
    """terms: (what is added, the order of the root), the innermost first."""
    r = 0
    for v, k in terms:
        r = root(v + r, k)
    return r


N100 = I(1, 100)
Q('033 748', N100, lambda n: 2 * math.cos(math.pi / 2 ** (n + 1)))       # by the half-angle formula
Q('034 749', N100, lambda n: nest((k, 2) for k in range(1, n + 1)))
Q('036', N100, lambda n: nest((fact(k), 2) for k in range(1, n + 1)))
Q('037', I(2, 100), lambda n: nest((k, k) for k in range(2, n + 1)))
Q('038', N100, lambda n: nest((k, k + 1) for k in range(1, n + 1)))
Q('039', N100, lambda n: nest((fact(k), k + 1) for k in range(1, n + 1)))
Q('040', I(0, 10), N100, lambda x, n: nest((x ** k, 2) for k in range(1, n + 1)))
Q('750', N100, lambda n: nest((k, 2) for k in range(n, 0, -1)))


def bars(n):
    r = F(1)
    for _ in range(n):
        r = 1 / (1 + r)
    return r


Q('041 751', N100, bars)


# ---------- the sum 1 + 2 + … + k and a limit ----------
def most(ok):
    """The largest k ≥ 0 with ok(k), which holds for 0 and, from some k on, no more."""
    k, step = 0, 1 << 62
    while step:
        if ok(k + step):
            k += step
        step >>= 1
    return k


Q('042 090', N18, lambda n: most(lambda k: k == 0 or tri(k) < n))
Q('087', I(0, 10 ** 18), lambda t: most(lambda k: tri(k) <= t) + 1)

# ---------- digits ----------
Q('043 079 752', N18, lambda n: len(digits(n)))
Q('044 753', N18, lambda n: sum(digits(n)))
Q('045 754', N18, lambda n: math.prod(digits(n)))
Q('046 755', N18, lambda n: sum(d % 2 for d in digits(n)))
Q('047 756', N18, lambda n: sum(d for d in digits(n) if d % 2 == 0))
Q('048 757', N18, lambda n: math.prod(d for d in digits(n) if d % 2 == 1))
Q('049 758', N18, lambda n: digits(n)[0])
Q('050 759', N18, lambda n: sum(d * 10 ** k for k, d in enumerate(digits(n))))
Q('051 760 761', N18, lambda n: max(digits(n)))
Q('052', N18, lambda n: min(digits(n)))
Q('053', N18, lambda n: digits(n).count(max(digits(n))))
Q('054', N18, lambda n: digits(n).count(min(digits(n))))
Q('056 762 763 764', N18, lambda n: set(digits(n)) <= {1, 3, 5, 7, 9})
Q('057', N18, lambda n: set(digits(n)) <= {0, 2, 4, 6, 8})
Q('059', N18, lambda n: digits(n) == digits(n)[::-1])
Q('060', N18, lambda n: up(digits(n)))
Q('061', N18, lambda n: down(digits(n)))
INT32 = I(-2 ** 31, 2 ** 31 - 1)
Q('075', INT32, lambda n: n in [2 ** k for k in range(32)])
Q('076', INT32, lambda n: n in [3 ** k for k in range(32)])


# ---------- equations ----------
# A polynomial is the list of its coefficients, the one of the highest power first.
def trim(p):
    while p and p[0] == 0:
        p = p[1:]
    return p


def value(p, x):
    r = 0
    for c in p:
        r = r * x + c
    return r


def derive(p):
    n = len(p) - 1
    return [c * (n - i) for i, c in enumerate(p[:-1])]


def divide(p, q):
    """Quotient and remainder, with fractions."""
    p, out = [F(c) for c in p], []
    while len(p) >= len(q):
        k = p[0] / q[0]
        out.append(k)
        p = [a - k * b for a, b in itertools.zip_longest(p, q, fillvalue=0)][1:]
    return out, trim(p)


def real_roots(p, lo=None, hi=None):
    """All different real roots of p, which is not 0 everywhere, or those from lo to hi: counted by Sturm's theorem, so that none
    is missed or found twice, and then closed in by halving an interval 50 times. Every step is exact."""
    p = trim(p)
    if len(p) == 1:
        return []
    g, r = [F(c) for c in p], derive(p)
    while r:                                          # the greatest common divisor of p and its derivative
        g, r = r, divide(g, r)[1]
    p = divide(p, g)[0]                               # every root once
    chain = [p, derive(p)]
    while len(chain[-1]) > 1:
        chain.append([-c for c in divide(chain[-2], chain[-1])[1]])

    def changes(x):
        s = [v > 0 for v in (value(q, x) for q in chain) if v]
        return sum(a != b for a, b in zip(s, s[1:]))
    far = 1 + max(abs(c / p[0]) for c in p)
    a, b = (F(-far) if lo is None else F(lo)), (F(far) if hi is None else F(hi))
    found = [a] if value(p, a) == 0 else []
    todo = [(a, b, changes(a), changes(b), 0)]        # roots x with a < x ≤ b
    while todo:
        a, b, ca, cb, deep = todo.pop()
        if ca == cb:
            continue
        if deep == 50:
            found.append(b)
            continue
        m = (a + b) / 2
        cm = changes(m)
        todo += [(a, m, ca, cm, deep + 1), (m, b, cm, cb, deep + 1)]
    return sorted(found)


def equation(*p):
    if not trim(list(p)):
        return 'ALL'
    return real_roots(list(p)) or 'NONE'


C4 = I(-E4, E4)
Q('064 084', C4, C4, equation)
Q('065 100', C4, C4, C4, equation)
Q('066', C4, C4, C4, C4, C4, equation)


def two_lines(a, b, c, d, e, f):
    det = a * e - b * d
    if det:
        return [F(c * e - b * f, det), F(a * f - c * d, det)]
    rank = 1 if a or b or d or e else 0
    full = 2 if a * f != c * d or b * f != c * e else 1 if any((a, b, c, d, e, f)) else 0
    return 'MANY' if rank == full else 'NONE'


C6 = I(-E6, E6)
Q('098', C6, C6, C6, C6, C6, C6, two_lines)

# ---------- conditions ----------
R6 = D(-E6, E6)
Q('082', R6, R6, R6, lambda a, b, c: max(a, b, c))
Q('083', R6, R6, lambda a, b: a > 0 and b > 0 or a < 0 and b < 0)
Q('085', I(1, 12), lambda m: '111222333444'[m - 1])


def letters(a, b):
    need(len(a) == len(b) == 1 and 'A' <= a <= b <= 'Z')
    return ''.join(c for c in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' if a <= c <= b)


Q('088', lambda s: s.word(), lambda s: s.word(), letters)
Q('089', I(1, E9), lambda n: (n // 2) ** 2)           # the sum of the first k odd numbers is k²
Q('091', N100, lambda n: [k for k in range(n) if k % 2 == 1])
Q('094', N100, lambda n: [k for k in range(n) if k % 2 == 1 and k not in (5, 7, 93)])
Q('095', R6, R6, R6, lambda a, b, c: [abs(a), abs(b), abs(c)])
Q('096', R6, lambda x: 2 * x * x + 5 * x + 9 if x >= 5 else -2 * x * x + 4 * x - 9)
Q('099', R6, R6, R6, lambda a, b, c: sorted([a, b, c]))


def triangle(*squares):
    """The kind of a triangle from the squares of its sides."""
    a, b, c = sorted(squares)
    if a == c:
        return 'EQUILATERAL'
    if a + b == c:
        return 'RIGHT_ISOSCELES' if a == b else 'RIGHT'
    return 'ISOSCELES' if a == b or b == c else 'SCALENE'


def by_sides(*s):
    a, b, c = sorted(s)
    return 'INVALID' if a <= 0 or a + b <= c else triangle(a * a, b * b, c * c)


S4 = D(0, E4)
Q('097', S4, S4, S4, by_sides)


# ---------- dates ----------
def DATE(s):
    return day(*(whole(s.word(), -E9, E9) for _ in range(3)))


def day(d, m, y):
    try:
        return date(y, m, d)
    except (ValueError, OverflowError):
        raise Wrong('there is no such date') from None


def dmy(x):
    return [x.day, x.month, x.year]


def move(x, k):
    try:
        return dmy(x + timedelta(k))
    except OverflowError:
        raise Wrong('outside the years 1 to 9999') from None


Q('101', I(1, 12), I(1, 9999), lambda m, y: calendar.monthrange(y, m)[1])
Q('102 601', DATE, lambda x: move(x, 1))
Q('103 602', DATE, lambda x: move(x, -1))
Q('104 597', DATE, lambda x: (x - date(x.year, 1, 1)).days + 1)

# ---------- words ----------
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split()


def say(n):
    if n >= 100:
        return [ONES[n // 100], 'hundred'] + (say(n % 100) if n % 100 else [])
    if n < 20:
        return [ONES[n]]
    return [TENS[n // 10]] + ([ONES[n % 10]] if n % 10 else [])


def spell(lo, hi):
    def f(n):
        need(lo <= abs(n) <= hi)
        return (['minus'] if n < 0 else []) + say(abs(n))
    return f


Q('105', C6, spell(10, 99))
Q('106', C6, spell(100, 999))


# ---------- powers and tables ----------
def nth(x, n):
    if x < 0:
        return -root(-x, n) if n % 2 else 'NONE'
    return root(x, n)


Q('107', R6, N100, nth)
Q('108', I(-100, 100), I(-100, 100), lambda x, y: 'UNDEFINED' if x == 0 and y <= 0 else F(x) ** y)


def tables(a, b):
    need(a <= b)
    return Rows([k * j for j in range(1, 11)] for k in range(a, b + 1))


Q('109', I(1, 10), I(1, 10), tables)
Q('110', I(0, 200), lambda t: Rows(sorted((t - 2 * b - 5 * c, b, c) for b in range(t + 1) for c in range(t + 1) if 2 * b + 5 * c <= t)))


# ---------- patterns: is there a star in row i, column j? ----------
def draw(rows, cols, star):
    return Rows([''.join('*' if star(i, j) else '.' for j in range(1, cols + 1))] for i in range(1, rows + 1))


def pattern(h, shape, fill):
    if shape == 'C':
        return draw(h, 2 * h - 1, lambda i, j: abs(j - h) == i - 1 or abs(j - h) < i and (fill == 'S' or i == h))
    return draw(h, h, lambda i, j: j == i or j < i and (fill == 'S' or i == h or j == 1))


Q('111', N100, W('C', 'L'), W('S', 'H'), pattern)
Q('112', N100, N100, W('S', 'H'), lambda m, n, fill: draw(m, n, lambda i, j: fill == 'S' or i in (1, m) or j in (1, n)))
Q('113', D(-E3, E3), lambda x: math.sin(x))


# ---------- functions ----------
def average(text):
    *name, math, literature = text.split() if len(text.split()) > 2 else [''] * 3
    name, total = ' '.join(name), F(decimal(math, 0, 10)) + F(decimal(literature, 0, 10))
    need(1 <= len(name) <= 50)
    return Text(name + '\n' + num(total / 2))


Q('115', TEXT, average)


def version(text):
    number, *rest = text.split() or ['']
    return answer(f'{whole(number, 82, 113):03}', ' '.join(rest))


Q('118', TEXT, version)
Q('119', N5, lambda n: [k for k in range(n) if prime(k)])
Q('120', N5, lambda n: [k * k for k in range(n) if k * k < n])
