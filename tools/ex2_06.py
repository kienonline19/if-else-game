"""The second answers to units 6 and 7: matrices, square matrices (see ex2_core.py)."""
import math
from collections import Counter
from decimal import ROUND_HALF_UP, Decimal
from fractions import Fraction as F

from ex2_05 import even, falling, geometric, mean, nearest, odd, only, positive, slots
from ex2_core import D, E4, I, MAT, Q, Rows, SQ, W, digits, down, need, perfect, prime, square, up

V4, R4, ANY = I(-E4, E4), D(-E4, E4), I(-10 ** 30, 10 ** 30)
MI, MD, SI, SD = MAT(100, V4), MAT(100, R4), SQ(100, V4), SQ(100, R4)
M30 = MAT(30, V4)


def flat(a):
    return [v for r in a for v in r]


def turn(a):
    """Rows as columns."""
    return [list(c) for c in zip(*a)]


def shape(vals, a):
    """A list of values, row by row in the size of a."""
    it = iter(vals)
    return Rows([next(it) for _ in r] for r in a)


def row(a, k):
    need(1 <= k <= len(a))
    return a[k - 1]


def col(a, k):
    need(1 <= k <= len(a[0]))
    return [r[k - 1] for r in a]


def cells(a, ok):
    """The values at the places i, j, counted from 1, with ok(i, j)."""
    return [v for i, r in enumerate(a, 1) for j, v in enumerate(r, 1) if ok(i, j)]


def lines(a, ok):
    """The numbers of the rows that are ok."""
    return [i for i, r in enumerate(a, 1) if ok(r)]


def leaders(vals, pick=max):
    """The positions of the largest (or smallest) value."""
    top = pick(vals)
    return [i for i, v in enumerate(vals, 1) if v == top]


def around(a, i, j):
    """The up to eight neighbours of a cell, counted from 0."""
    return [a[p][q] for p in range(max(i - 1, 0), min(i + 2, len(a))) for q in range(max(j - 1, 0), min(j + 2, len(a[0]))) if (p, q) != (i, j)]


def peaks(a, low=False):
    """The strict local maxima, and the minima, too, when low is true."""
    return [v for i, r in enumerate(a) for j, v in enumerate(r) if (b := around(a, i, j)) and (v > max(b) or low and v < min(b))]


def ring(a):
    """The places of the border clockwise, from the top left corner, counted from 0."""
    m, n = len(a), len(a[0])
    path = [(0, j) for j in range(n)] + [(i, n - 1) for i in range(m)] + [(m - 1, j) for j in range(n)[::-1]] + [(i, 0) for i in range(m)[::-1]]
    return list(dict.fromkeys(path))


def border(a):
    return [a[i][j] for i, j in ring(a)]


def put(a, places, vals):
    a = [r[:] for r in a]
    for (i, j), v in zip(places, vals, strict=True):
        a[i][j] = v
    return Rows(a)


# ---------- read, one value ----------
Q('311 313 P11', MI, Rows)
Q('312 314', MD, Rows)
Q('429', SI, Rows)
Q('430', SD, Rows)
Q('315', MD, lambda a: max(flat(a)))
Q('433', SD, lambda a: max(flat(a)))
Q('316', MI, lambda a: any(even(v) and v < 2015 for v in flat(a)))
Q('434', SI, lambda a: any(even(v) and v < 2015 for v in flat(a)))
Q('317 335', MI, lambda a: sum(map(prime, flat(a))))
Q('435', SI, lambda a: sum(map(prime, flat(a))))
Q('318', MD, lambda a: sum(v for v in flat(a) if v < 0))
Q('436', SD, lambda a: sum(v for v in flat(a) if v < 0))
Q('319', MD, lambda a: shape(sorted(flat(a)), a))
Q('437', SD, lambda a: shape(sorted(flat(a)), a))
Q('320', MD, lambda a: sum(filter(positive, flat(a))))
Q('321', M30, lambda a: math.prod(filter(odd, flat(a))))
Q('322 331', MD, ANY, lambda a, k: sum(row(a, k)))
Q('323', MD, ANY, lambda a, k: math.prod(map(F, filter(positive, col(a, k)))))
Q('324', MD, ANY, lambda a, k: sum(filter(positive, row(a, k))))
Q('325', MI, ANY, lambda a, k: math.prod(filter(even, col(a, k))))
Q('326', MD, lambda a: mean(only(positive)(flat(a))))
Q('327', MD, lambda a: sum(border(a)))
Q('328', MD, lambda a: geometric(only(positive)(flat(a))))
Q('329 426', MD, lambda a: shape(map(abs, flat(a)), a))
Q('330', MD, lambda a: shape((int(v.quantize(Decimal(1), ROUND_HALF_UP)) for v in flat(a)), a))
Q('332', MI, ANY, lambda a, k: sum(filter(odd, col(a, k))))
Q('333', MI, lambda a: sum(filter(perfect, flat(a))))
Q('334', MD, lambda a: sum(map(positive, flat(a))))
Q('336', MD, R4, lambda a, x: flat(a).count(x))
Q('337', MAT(100, I(1, E4)), lambda a: sum(len(digits(v)) for v in flat(a)))
Q('338', MD, ANY, lambda a, k: sum(map(positive, row(a, k))))
Q('339', MI, ANY, lambda a, k: sum(map(perfect, row(a, k))))
Q('340', MD, ANY, lambda a, k: sum(v < 0 for v in col(a, k)))
Q('341', MD, lambda a: sum(map(positive, border(a))))
Q('342', MD, lambda a: len(peaks(a)))
Q('452', SD, lambda a: len(peaks(a)))
Q('343', MD, lambda a: len(peaks(a, True)))
Q('344', MD, lambda a: len(set(flat(a))))
Q('345', MD, lambda a: sum(peaks(a, True)))


def queens(a):
    """Cells that no cell in their row, column or diagonals is larger than."""
    top = {}
    for i, r in enumerate(a):
        for j, v in enumerate(r):
            for line in (('row', i), ('col', j), ('down', i - j), ('up', i + j)):
                top[line] = max(top.get(line, v), v)
    return sum(v == top['row', i] == top['col', j] == top['down', i - j] == top['up', i + j] for i, r in enumerate(a) for j, v in enumerate(r))


Q('346', MI, queens)
Q('347', MI, lambda a: sum(v == max(r) and v == low for r in a for v, low in zip(r, [min(c) for c in turn(a)])))

# ---------- yes or no ----------
Q('348', MD, lambda a: any(map(positive, flat(a))))
Q('349', MI, lambda a: any(map(perfect, flat(a))))
Q('350', MI, lambda a: any(map(odd, flat(a))))
Q('351', MD, lambda a: all(map(positive, flat(a))))
Q('352', MI, ANY, lambda a, k: up(row(a, k)))
Q('353', MI, ANY, lambda a, k: down(col(a, k)))
Q('354', MI, lambda a: all(map(down, a + turn(a))))

# ---------- rows and columns with something ----------
Q('355', MD, lambda a: lines(a, lambda r: all(v < 0 for v in r)))
Q('356', MI, lambda a: lines(a, lambda r: all(map(even, r))))
Q('357', MI, lambda a: lines(a, lambda r: any(map(prime, r))))
Q('358', MI, lambda a: lines(a, lambda r: any(map(even, r))))
Q('359', MD, lambda a: lines(a, lambda r: any(v < 0 for v in r)))
Q('360', MI, lambda a: lines(turn(a), lambda r: any(map(square, r))))
Q('361', MD, lambda a: lines(a, lambda r: {(v > 0) - (v < 0) for v in r} == {-1, 0, 1}))
Q('362', MI, lambda a: lines(a, down))
Q('363', MI, lambda a: lines(turn(a), up))


def found(a, b):
    """How often is a inside b?"""
    m, n = len(a), len(a[0])
    return sum(all(b[i + k][j:j + n] == a[k] for k in range(m)) for i in range(len(b) - m + 1) for j in range(len(b[0]) - n + 1))


M40 = MAT(40, V4)
Q('364', M40, M40, lambda a, b: found(a, b) > 0)
Q('365', M40, M40, found)


def one(pick, ok=lambda v: True):
    """The first, largest or smallest of the values that are ok, or NONE."""
    return lambda a: next(iter(pick([v for v in flat(a) if ok(v)])), 'NONE')


Q('366', MI, one(iter, even))
Q('367', MI, one(falling))
Q('368', MI, lambda a: [*sorted(set(flat(a)), reverse=True)[1:2], 'NONE'][0])
Q('369', MD, one(iter, positive))
Q('370', MD, one(falling, lambda v: v < 0))
Q('371', MI, lambda a: leaders([max(r) for r in a]))
Q('372', MD, ANY, lambda a, k: max(row(a, k)))
Q('373', MD, ANY, lambda a, k: min(col(a, k)))
Q('374', MI, one(iter, prime))
Q('375', MI, one(falling, even))
Q('376', MD, one(sorted, positive))
Q('377', MI, one(falling, prime))
Q('447', SI, one(falling, prime))
Q('382', MI, one(falling, square))
Q('383', MI, one(sorted, perfect))


def often(vals):
    """All values that occur most often, in increasing order."""
    c = Counter(vals)
    return sorted(v for v in c if c[v] == max(c.values()))


Q('378', MI, lambda a: often(d for v in flat(a) for d in digits(v))[0])
Q('384', MI, lambda a: often(d for v in flat(a) for d in digits(v)))
Q('381', MI, lambda a: often(flat(a))[0] if len(set(flat(a))) < 300 else min((-k, v) for v, k in Counter(flat(a)).items())[1])
Q('379', MI, lambda a: flat(a).count(min(flat(a))))
Q('380', MI, lambda a: flat(a).count(min(filter(even, flat(a)), default=None)))
Q('385', MI, lambda a: leaders([sum(r) for r in a]))
Q('386', MI, lambda a: leaders([sum(c) for c in turn(a)], min))
Q('387', MI, lambda a: leaders([sum(map(even, r)) for r in a]))
Q('388', MI, lambda a: leaders([sum(map(prime, r)) for r in a]))
Q('389', MI, lambda a: leaders([sum(map(perfect, r)) for r in a]))
Q('390', MI, lambda a: leaders([sum(len(digits(v)) for v in c) for c in turn(a)]))


def rectangle(a):
    """For every pair of a top and a bottom row: the sums of the columns between them, and the best end for each start."""
    n, top = len(a[0]), None
    for t in range(len(a)):
        sums = [0] * n
        for b in range(t, len(a)):
            sums = [x + y for x, y in zip(sums, a[b])]
            best = None                               # of the parts that start in column j: the largest sum, then the smallest end
            for j in range(n)[::-1]:
                best = (sums[j], j) if best is None or best[0] <= 0 else (sums[j] + best[0], best[1])
                this = -best[0], t + 1, j + 1, b + 1, best[1] + 1
                top = this if top is None else min(top, this)
    return [-top[0], *top[1:]]


Q('391', MI, rectangle)


# ---------- move rows, columns, the border ----------
def swap(a, p, q):
    need(1 <= p <= len(a) and 1 <= q <= len(a))
    order = list(range(len(a)))
    order[p - 1], order[q - 1] = q - 1, p - 1
    return Rows(a[i] for i in order)


def in_columns(f):
    """The same, done to columns."""
    return lambda a, *more: Rows(turn(f(turn(a), *more)))


def remove(a, k):
    need(1 <= k <= len(a))
    return Rows(a[:k - 1] + a[k:])


def rotate(a, step):
    """The border, step places on clockwise."""
    places = ring(a)
    return put(a, [places[(k + step) % len(places)] for k in range(len(places))], border(a))


Q('392', MI, ANY, ANY, swap)
Q('462', SI, ANY, ANY, swap)
Q('393', MI, ANY, ANY, in_columns(swap))
Q('463', SI, ANY, ANY, in_columns(swap))
Q('394', MI, lambda a: Rows(a[-1:] + a[:-1]))
Q('395', MI, lambda a: Rows(a[1:] + a[:1]))
Q('396', MI, lambda a: Rows(r[1:] + r[:1] for r in a))
Q('397', MI, lambda a: Rows(r[-1:] + r[:-1] for r in a))
Q('398', MI, lambda a: rotate(a, 1))
Q('399', MI, lambda a: rotate(a, -1))
Q('400', MI, ANY, remove)
Q('401', MI, ANY, in_columns(remove))
Q('402', MI, lambda a: Rows([a[len(a) - 1 - i][j] for i in range(len(a))] for j in range(len(a[0]))))
Q('403', MI, lambda a: shape(flat(a)[::-1], a))
Q('404', MI, lambda a: Rows([a[i][len(a[0]) - 1 - j] for i in range(len(a))] for j in range(len(a[0]))))
Q('405', MI, lambda a: Rows(r[::-1] for r in a))
Q('406', MI, lambda a: Rows(a[::-1]))


# ---------- sort ----------
def sort_line(change):
    def f(a, k):
        need(1 <= k <= len(a))
        return Rows(change(r) if i == k else r for i, r in enumerate(a, 1))
    return f


def sort_cells(ok, *changes):
    """Sort the values at the places that are ok(i, j), counted from 1, row by row."""
    def f(a):
        places = [(i, j) for i, r in enumerate(a) for j in range(len(r)) if ok(i + 1, j + 1)]
        return put(a, places, changes[0]([a[i][j] for i, j in places]))
    return f


def sort_kinds(*kinds):
    """Sort each kind of values within its own places: (which values, how), …"""
    def f(a, *_):
        vals = flat(a)
        for ok, change in kinds:
            vals = slots(vals, ok, change)
        return shape(vals, a)
    return f


def negative(v):
    return v < 0


Q('407', MI, ANY, sort_line(sorted))
Q('408', MI, ANY, sort_line(falling))
Q('409', MI, ANY, in_columns(sort_line(sorted)))
Q('410', MI, ANY, in_columns(sort_line(falling)))
Q('411', MI, lambda a: falling(filter(even, flat(a))))
Q('412', MI, lambda a: sorted(filter(prime, flat(a))))
Q('425', MD, lambda a: falling(filter(negative, flat(a))))
Q('413', MI, lambda a: Rows(falling(r) if i % 2 else sorted(r) for i, r in enumerate(a, 1)))
Q('414', MI, in_columns(lambda a: [sorted(r) if i % 2 else falling(r) for i, r in enumerate(a, 1)]))
MODE = W('B', 'I')
Q('415', M30, MODE, sort_kinds((lambda v: True, sorted)))
Q('416', M30, MODE, sort_kinds((positive, sorted)))
Q('417', M30, MODE, sort_kinds((even, falling)))
Q('418', MI, sort_kinds((negative, sorted), (positive, falling)))
Q('419', MI, sort_kinds((even, sorted), (odd, falling)))
Q('420', MI, lambda a: put(a, ring(a), sorted(border(a))))
Q('421', MI, lambda a: put(a, ring(a), slots(border(a), positive, sorted)))
Q('422', MI, lambda a: Rows(sorted(a, key=sum)))
Q('464', SI, lambda a: Rows(sorted(a, key=sum)))


def spiral(a):
    """Walk over the cells: straight on as long as there is a free cell ahead, otherwise turn right."""
    free, i, j, di, dj = {(i, j) for i, r in enumerate(a) for j in range(len(r))}, 0, -1, 0, 1
    path = []
    while free:
        if (i + di, j + dj) not in free:
            di, dj = dj, -di
        i, j = i + di, j + dj
        free.remove((i, j))
        path.append((i, j))
    return path


Q('423', MI, lambda a: put(a, spiral(a), sorted(flat(a))))
Q('424', MI, lambda a: Rows(r[::-1] if i % 2 else r for i, r in enumerate(shape(sorted(flat(a)), a))))
Q('427', MI, lambda a: (lambda rows, cols: Rows([max(x, y) for y in cols] for x in rows))([max(r) for r in a], [max(c) for c in turn(a)]))
Q('428', MI, lambda a: Rows([sum(map(positive, around(a, i, j))) for j in range(len(a[0]))] for i in range(len(a))))


# ---------- diagonals ----------
# Places are counted from 1: the main diagonal has i = j, the other one i + j = n + 1.
def region(a, code):
    n = len(a) + 1
    if code == 'ALL':
        return Rows(a)
    return cells(a, {'M': lambda i, j: i == j, 'MU': lambda i, j: j > i, 'ML': lambda i, j: j < i,
                     'A': lambda i, j: i + j == n, 'AU': lambda i, j: i + j < n, 'AL': lambda i, j: i + j > n}[code])


CODE = W('ALL', 'M', 'MU', 'ML', 'A', 'AU', 'AL')
Q('431', SI, CODE, region)
Q('432', SD, CODE, region)
Q('438', SI, lambda a: sum(region(a, 'MU')))
Q('439', SI, lambda a: sum(region(a, 'ML')))
Q('440', SI, lambda a: sum(region(a, 'M')))
Q('441', SI, lambda a: sum(region(a, 'A')))
Q('442', SI, lambda a: sum(filter(even, border(a))))
Q('443', SI, lambda a: max(region(a, 'MU'), default='NONE'))
Q('444', SI, lambda a: min(region(a, 'ML'), default='NONE'))
Q('445', SI, lambda a: max(region(a, 'M')))
Q('446', SI, lambda a: max(region(a, 'A')))
Q('448', SI, lambda a: next(iter(nearest(flat(a))), 'NONE'))


def block(a, k):
    n = len(a)
    need(1 <= k <= n)
    top = None
    for i in range(n - k + 1):
        sums = [sum(a[p][j] for p in range(i, i + k)) for j in range(n)]
        for j in range(n - k + 1):
            s = sum(sums[j:j + k])
            if top is None or s > top[0]:
                top = s, i + 1, j + 1
    return top


Q('449', SI, ANY, block)
Q('450', SD, lambda a: sum(a[i][j] == a[j][i] for i in range(len(a)) for j in range(i)))
Q('451', SI, lambda a: sum(map(down, a)))
Q('453', SI, lambda a: sum(map(positive, region(a, 'M'))))
Q('454', SI, lambda a: sum(map(negative, region(a, 'A'))))
Q('455', SI, lambda a: sum(map(even, region(a, 'MU'))))
Q('456', SD, lambda a: up(region(a, 'M')))
Q('457', SI, lambda a: a == turn(a))
Q('458', SI, lambda a: a == [r[::-1] for r in turn(a)[::-1]])
Q('459', SI, lambda a: len({sum(r) for r in a} | {sum(c) for c in turn(a)} | {sum(region(a, 'M')), sum(region(a, 'A'))}) == 1)
Q('460', SI, sort_cells(lambda i, j: i == j, sorted))
Q('461', SI, lambda a: sort_cells(lambda i, j: i + j == len(a) + 1, falling)(a))
Q('465', SI, lambda a: shape(sorted(flat(a), key=odd), a))
S3 = SQ(100, V4, 3)
Q('466', S3, sort_cells(lambda i, j: j > i, sorted))
Q('467', S3, sort_cells(lambda i, j: j < i, falling))


def magic(n):
    """Any square will do, so this looks at the expected one."""
    def check(out):
        if n == 2:
            return '' if out.strip() == 'NONE' else 'there is no magic square of size 2'
        a = [[int(w) for w in ln.split()] for ln in out.strip().split('\n')]
        if [len(r) for r in a] != [n] * n or sorted(flat(a)) != list(range(1, n * n + 1)):
            return 'not the numbers from 1 to n²'
        sums = {sum(r) for r in a} | {sum(c) for c in turn(a)} | {sum(region(a, 'M')), sum(region(a, 'A'))}
        return '' if len(sums) == 1 else 'the sums are different'
    return check


Q('468 474', I(1, 100), magic)


# ---------- two matrices, the inverse, the determinant ----------
def two(s):
    n = I(1, 100)(s)
    return [[[V4(s) for _ in range(n)] for _ in range(n)] for _ in range(2)]


Q('469', two, lambda ab: Rows([x + y for x, y in zip(*r)] for r in zip(*ab)))
Q('470', two, lambda ab: Rows([x - y for x, y in zip(*r)] for r in zip(*ab)))
Q('471', two, lambda ab: Rows([sum(x * y for x, y in zip(r, c)) for c in turn(ab[1])] for r in ab[0]))


def eliminate(a, more):
    """Turn a into the unit matrix by row operations, done to the columns of `more`, too. Gives back the determinant of a and the
    other columns."""
    n, det = len(a), F(1)
    a = [[F(v) for v in r + x] for r, x in zip(a, more)]
    for k in range(n):
        p = next((i for i in range(k, n) if a[i][k]), None)
        if p is None:
            return 0, None
        if p != k:
            a[k], a[p], det = a[p], a[k], -det
        det *= a[k][k]
        a[k] = [v / a[k][k] for v in a[k]]
        for i in range(n):
            if i != k and a[i][k]:
                a[i] = [v - a[i][k] * w for v, w in zip(a[i], a[k])]
    return det, [r[n:] for r in a]


def inverse(a):
    det, b = eliminate(a, [[int(i == j) for j in range(len(a))] for i in range(len(a))])
    return Rows(b) if det else 'NONE'


S25 = SQ(25, V4)
Q('472', S25, inverse)
Q('473', S25, lambda a: eliminate(a, [[] for _ in a])[0])
