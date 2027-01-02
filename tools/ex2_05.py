"""The second answers to unit 5: arrays (see ex2_core.py)."""
import itertools
import math
from collections import Counter
from decimal import ROUND_HALF_UP, Decimal
from fractions import Fraction as F

from ex2_core import ARR, D, E4, E5, E6, E9, I, Q, Rows, digits, down, need, perfect, prime, square, up

V4, V6 = I(-E4, E4), I(-E6, E6)
AI, AD = ARR(1, E5, V6), ARR(1, E5, D(-E4, E4))       # the two usual kinds of arrays


def first(items, other=-1):
    return next(iter(items), other)


def last(items, other=-1):
    return first(list(items)[::-1], other)


def most(items, other=-1):
    return max(items, default=other)


def least(items, other=-1):
    return min(items, default=other)


def even(v):
    return v % 2 == 0


def where(a, ok):
    """The positions, from 1 on, of the entries that are ok."""
    return [i for i, v in enumerate(a, 1) if ok(v)]


def palindrome(v):
    return v >= 0 and str(v) == str(v)[::-1]


def odd_lead(v):
    return digits(v)[0] in (1, 3, 5, 7, 9)


def only_odd(v):
    return set(digits(v)) <= {1, 3, 5, 7, 9}


def power_of(b):
    return lambda v: v in [b ** k for k in range(21)]


# ---------- read, write, one value ----------
Q('122 134 F15', AD, max)
Q('123', AI, lambda a: a.index(min(a)) + 1)
Q('124', AI, lambda a: any(even(v) and v < 2004 for v in a))
Q('125', AI, lambda a: sum(prime(v) and v < 100 for v in a))
Q('126', AD, lambda a: sum(v for v in a if v < 0))
Q('127', AD, sorted)
Q('128 130', AD, list)
Q('129 131 P05', AI, list)
Q('132', AI, lambda a: [v for v in a if even(v)])
Q('133', AD, lambda a: where(a, lambda v: v < 0))
Q('135', AD, lambda a: first(v for v in a if v > 0))
Q('136', AI, lambda a: last(v for v in a if even(v)))
Q('137', AD, lambda a: a.index(min(a)) + 1)
Q('138', AI, lambda a: first(where(a, even)))
Q('139', AI, lambda a: last(where(a, perfect)))
Q('140', AD, lambda a: least(v for v in a if v > 0))
Q('141', AD, lambda a: first(where(a, lambda v, m=least((v for v in a if v > 0), None): v == m)))
Q('142', AD, min)
Q('143', AI, lambda a: first(v for v in a if even(v)))
Q('144', AI, lambda a: first(v for v in a if prime(v)))
Q('145', AI, lambda a: first(v for v in a if perfect(v)))
Q('146', AD, lambda a: first(v for v in a if v < 0))
Q('147', AD, lambda a: last(v for v in a if v > 0))
Q('148', AI, lambda a: last(v for v in a if prime(v)))
Q('149', AI, lambda a: last(v for v in a if perfect(v)))
Q('150', AD, lambda a: most(v for v in a if v < 0))
Q('151', AI, lambda a: most(v for v in a if prime(v)))
Q('152', AI, lambda a: least(v for v in a if perfect(v)))
Q('153', AI, lambda a: least(v for v in a if even(v)))
Q('154', AD, lambda a: a.index(min(a)) + 1 if min(a) < 0 else -1)
X4 = D(-E4, E4)
Q('155', AD, X4, lambda a, x: sorted((-abs(v - x), i, v) for i, v in enumerate(a))[0][2])
Q('156', AD, X4, lambda a, x: sorted((abs(v - x), i, v) for i, v in enumerate(a))[0][2])
Q('157', AD, lambda a: [min(a), max(a)])
Q('158', AD, lambda a: max(-min(a), max(a)))
Q('159', AD, lambda a: first(v for v in a if v > 2003))
Q('160', AD, lambda a: last(v for v in a if -1 < v < 0))


def between(a, lo, hi):
    need(lo <= hi)
    return [v for v in a if lo <= v <= hi]


Q('161', AD, X4, X4, lambda a, lo, hi: first(between(a, lo, hi)))
Q('162', AD, lambda a: first(i + 1 for i in range(1, len(a) - 1) if a[i] == a[i - 1] * a[i + 1]))
Q('163', AI, lambda a: first(v for v in a if square(v)))
Q('164', AI, lambda a: first(v for v in a if palindrome(v)))
Q('165', AI, lambda a: first(v for v in a if odd_lead(v)))
Q('166', AI, lambda a: first((v for v in a if power_of(2)(v)), 0))
Q('167', AI, lambda a: most((v for v in a if only_odd(v)), 0))
Q('168', AI, lambda a: most((v for v in a if power_of(5)(v)), 0))
Q('169', AI, lambda a: first(v for v in itertools.count(max(a) + 1) if even(v)))
Q('170', AI, lambda a: first(v for v in itertools.count(max(a) + 1) if prime(v)) if max(a) > 2 else 3 if max(a) == 2 else 2)
SMALL = ARR(1, 100, I(-1000, 1000))


def gcd(a, b):
    return a if b == 0 else gcd(b, a % b)


def array_gcd(a):
    r = 0
    for v in a:
        r = gcd(r, abs(v))
    return r


def array_lcm(a):
    r = 1
    for v in a:
        r = r * abs(v) // gcd(r, abs(v)) if r and v else 0
    return r


Q('171', SMALL, array_gcd)
Q('172', SMALL, array_lcm)


def rarest(a):
    c = Counter(d for v in a for d in digits(v))
    return min(d for d in c if c[d] == min(c.values()))


Q('173', AI, rarest)


# ---------- pairs ----------
def differ(a):
    need(len(set(a)) == len(a), 'two entries are equal')
    return sorted(a)


def nearest(a):
    """All pairs of values with the smallest difference, sorted: two such values are neighbours in the sorted array."""
    a = sorted(a)
    gap = min((y - x for x, y in zip(a, a[1:])), default=0)
    return sorted({(x, y) for x, y in zip(a, a[1:]) if y - x == gap})


Q('174', ARR(3, 200, X4), lambda a: Rows(itertools.combinations(differ(a), 2)))
Q('175', ARR(3, E5, X4), lambda a: nearest(differ(a))[0])
Q('194', ARR(3, E5, V4), lambda a: Rows(nearest(a)))
Q('F12', AI, lambda a: first(nearest(a), 'NONE'))

# ---------- lists ----------
Q('176', AD, lambda a: [v for v in a if v < 0])
Q('177', AD, X4, X4, between)
Q('178', AI, V4, V4, lambda a, lo, hi: [v for v in between(a, lo, hi) if even(v)])


def above_next(a):
    return [x for x, y in zip(a, a[1:]) if x > abs(y)]


Q('179', AD, above_next)
Q('180', AD, lambda a: [y for x, y, z in zip(a, a[1:], a[2:]) if abs(x) < y < abs(z)])


def near(a, i):
    """The neighbours of entry i, counted from 0."""
    return a[max(i - 1, 0):i] + a[i + 1:i + 2]


def peaks(a, low=False):
    """The strict local maxima, and the minima, too, when low is true."""
    return [v for i, v in enumerate(a) if near(a, i) and (all(v > w for w in near(a, i)) or low and all(v < w for w in near(a, i)))]


Q('181', AI, lambda a: [v for i, v in enumerate(a) if even(v) and any(even(w) for w in near(a, i))])
Q('182', AD, lambda a: [v for i, v in enumerate(a) if any(v < 0 < w or w < 0 < v for w in near(a, i))])
Q('183 198', AD, lambda a: where(a, max(a).__eq__))
Q('184 199', AI, lambda a: where(a, prime))
Q('185', AI, lambda a: where(a, square))
Q('186', AD, lambda a: where(a, lambda v, m=first((v for v in a if v < 0), None): v == m))
Q('187', AD, lambda a: where(a, lambda v, m=least((v for v in a if v > 0), None): v == m))
Q('188', AI, lambda a: where(a, lambda v, m=most((v for v in a if even(v)), None): v == m))
Q('189 197', AI, lambda a: [v for v in a if odd_lead(v)])
Q('190', AI, lambda a: [v for v in a if only_odd(v)])
Q('191', AD, peaks)
Q('192', AI, lambda a: [v for v in a if not odd_lead(v)])
Q('193', AI, lambda a: [v for v in a if power_of(3)(v)] or 0)
Q('196 308', AI, lambda a: [v for v in a if v < 0])
Q('307', AI, lambda a: [v for v in a if not even(v)])
Q('310 F11', AI, lambda a: [v for v in a if prime(v)])

# ---------- sums and means ----------
Q('200', AI, sum)
Q('F16', AD, sum)
Q('201', AD, lambda a: sum(v for v in a if v > 0))
Q('202', AI, lambda a: sum(v for v in a if odd_lead(v)))
Q('203', AI, lambda a: sum(v for v in a if ([0] + digits(v))[-2] == 5))
Q('204', AD, lambda a: sum(y for x, y in zip(a, a[1:]) if y > x))
Q('205', AD, lambda a: sum(above_next(a)))
Q('206', AD, lambda a: sum(peaks(a)))
Q('207', AD, lambda a: sum(peaks(a, True)))
Q('208', AI, lambda a: sum(v for v in a if square(v)))
Q('209', AI, lambda a: sum(v for v in a if palindrome(v)))
Q('210', AI, lambda a: sum(v for v in a if not odd_lead(v)))


def mean(a):
    return F(sum(a)) / len(a) if a else 'NONE'


def geometric(a):
    return math.exp(math.fsum(math.log(v) for v in a) / len(a)) if a else 'NONE'


Q('211', AI, lambda a: mean([v for v in a if prime(v)]))
Q('212', AD, lambda a: mean([v for v in a if v > 0]))
Q('213', AD, X4, lambda a, x: mean([v for v in a if v > x]))
Q('214', AD, lambda a: geometric([v for v in a if v > 0]))


def mean_distance(a):
    n, a = len(a), sorted(a)
    if n <= 500:
        s = sum(abs(x - y) for x, y in itertools.combinations(a, 2))
    else:                                             # the gap after entry i counts for every pair with one end on each side
        s = sum((a[i] - a[i - 1]) * i * (n - i) for i in range(1, n))
    return F(s) / math.comb(n, 2)


Q('215', ARR(2, E5, X4), mean_distance)

# ---------- counts ----------
Q('216', AI, lambda a: sum(even(v) for v in a))
Q('217', AI, lambda a: sum(v in range(7, E6 + 1, 7) for v in a))
Q('218', AI, lambda a: sum(palindrome(v) for v in a))
Q('219', AI, V6, lambda a, x: a.count(x))
Q('220', AI, lambda a: sum(digits(v)[-1] == 5 for v in a))


def more_odd(a):
    evens = sum(map(even, a))
    odds = len(a) - evens
    return -1 if evens > odds else 1 if evens < odds else 0


Q('221', AI, more_odd)
Q('222', AD, lambda a: len(peaks(a, True)))
Q('223', AI, lambda a: sum(prime(v) for v in a))
Q('224', AI, lambda a: sum(perfect(v) for v in a))
Q('225', AD, lambda a: a.count(max(a)))
Q('226', AI, lambda a: sum(even(x) and even(y) for x, y in zip(a, a[1:])))
Q('227', AI, lambda a: sum(x < 0 < y or y < 0 < x for x, y in zip(a, a[1:])))
Q('228', AI, lambda a: sum(0 < x < y or y < x < 0 for x, y in zip(a, a[1:])))
Q('229', AI, lambda a: len(set(a)))
Q('230 233', AI, lambda a: Rows(Counter(a).items()))

Q('231', AI, lambda a: [v for v, k in Counter(a).items() if k == 1])
Q('232', AI, lambda a: [v for v, k in Counter(a).items() if k > 1])
Q('234', AI, AI, lambda a, b: len(set(a) ^ set(b)))
Q('235', AI, AI, lambda a, b: sorted(set(a) ^ set(b)))
SHORT = ARR(1, 1000, V6)


def blocks(a, b):
    return sum(b[i:i + len(a)] == a for i in range(len(b) - len(a) + 1))


Q('236 302', SHORT, SHORT, blocks)
Q('301', SHORT, SHORT, lambda a, b: blocks(a, b) > 0)


def modes(a):
    c = Counter(a)
    top = max(c.values())
    return [v for v in c if c[v] == top]


Q('237 238', AI, modes)
Q('239', AI, lambda a: sum(prime(v) for v in set(a)))

# ---------- yes or no ----------
Q('240', AI, lambda a: 0 in a)
Q('241', AI, lambda a: (0, 0) in zip(a, a[1:]))
Q('242', AI, lambda a: any(even(v) for v in a))
Q('243', AI, lambda a: any(prime(v) for v in a))
Q('244', AI, lambda a: not any(perfect(v) and v > 256 for v in a))
Q('245', AI, lambda a: all(even(v) for v in a))
Q('246', AI, lambda a: a == a[::-1])
Q('247', AI, lambda a: all((x + y) % 2 == 1 for x, y in zip(a, a[1:])))
Q('248', AI, up)
Q('249', AI, down)


def progression(a):
    steps = {y - x for x, y in zip(a, a[1:])} or {0}
    return [1, *steps] if len(steps) == 1 else 0


Q('250', AI, progression)
Q('251', AI, lambda a: len(set(a)) == 1)
Q('252', AI, lambda a: all(x < y > z or x > y < z for x, y, z in zip(a, a[1:], a[2:])))
Q('253', AI, AI, lambda a, b: set(a) <= set(b))
Q('254', AI, lambda a: len(set(itertools.accumulate(a, max))))        # each record is a new maximum so far
Q('260', AI, AI, lambda a, b: sorted(a) == sorted(b))


# ---------- sort, insert, delete ----------
def slots(a, ok, change):
    """The ok entries after a change of their order, in the places they had. The others stay."""
    new = iter(change([v for v in a if ok(v)]))
    return [next(new) if ok(v) else v for v in a]


def falling(a):
    return sorted(a, reverse=True)


def only(ok):
    return lambda a: [v for v in a if ok(v)]


def positive(v):
    return v > 0


def odd(v):
    return v % 2 == 1


Q('255', AI, sorted)
Q('256', AI, falling)
Q('257', AI, lambda a: slots(a, odd, sorted))
Q('258', AI, lambda a: slots(a, prime, sorted))
Q('259', AI, lambda a: slots(a, perfect, falling))
Q('261', AI, lambda a: slots(a, positive, sorted))
Q('262', AI, lambda a: slots(slots(a, even, sorted), odd, sorted))
Q('263', AI, lambda a: slots(slots(a, positive, sorted), lambda v: v < 0, falling))


def merge(a, b):
    need(a == sorted(a) and b == sorted(b), 'not sorted')
    return sorted(a + b)


Q('264', AI, AI, merge)
Q('265', AI, AI, lambda a, b: merge(a, b)[::-1])


def insert(a, k, x):
    need(1 <= k <= len(a) + 1)
    return a[:k - 1] + [x] + a[k - 1:]


def sorted_insert(a, x):
    need(a == sorted(a), 'not sorted')
    return sorted(a + [x])


def delete(a, k):
    need(1 <= k <= len(a))
    return a[:k - 1] + a[k:]


def without(a, x):
    return [v for v in a if v != x]


ANY = I(-10 ** 30, 10 ** 30)                           # a position; insert() and the others check it
Q('266', AI, ANY, V6, insert)
Q('267', ARR(1, 3000, V6), falling)
Q('268', AI, lambda a: [v % 2 for v in a])
Q('269', AI, V6, sorted_insert)
Q('270', ARR(1, 3000, V6), sorted)
Q('271', AI, ANY, delete)
Q('272', AD, lambda a: without(a, max(a)))
Q('273', AI, lambda a: [v for v in a if v >= 0])
Q('274', AI, lambda a: [v for v in a if not even(v)])
Q('275', AI, lambda a: [v for v in a if not square(v)])
Q('276', AI, V6, without)
Q('277', AI, lambda a: [v for v in a if not prime(v)])
Q('278', AI, lambda a: list(dict.fromkeys(a)))
Q('279', AI, lambda a: [v for v, k in Counter(a).items() if k == 1])
Q('280', AI, lambda a: sorted(a, key=lambda v: v != 1))
Q('281', AI, lambda a: sorted(a, key=lambda v: 1 if v == 0 else 0 if even(v) else 2))
Q('282', AI, lambda a: sorted(a, key=lambda v: v % 3 != 0))
Q('283', AI, lambda a: a[::-1])
Q('284', AI, lambda a: slots(a, even, lambda b: b[::-1]))
Q('285', AI, lambda a: slots(a, positive, lambda b: b[::-1]))
TURN = I(0, E9)
Q('286', AI, TURN, lambda a, k: [a[(i + k) % len(a)] for i in range(len(a))])
Q('287', AI, TURN, lambda a, k: [a[(i - k) % len(a)] for i in range(len(a))])
Q('288', AI, lambda a: [f'{"Y" if even(v) else "W"}:{v}' for v in a])
Q('289', AI, lambda a: Rows([[v for v in a if even(v)] or ['EMPTY'], [v for v in a if odd(v)] or ['EMPTY']]))
Q('290', AI, lambda a: slots(slots(a, even, lambda b: b[::-1]), odd, lambda b: b[::-1]))
Q('291', AI, lambda a: list(map({**{v: v for v in a}, min(a): max(a), max(a): min(a)}.get, a)))
Q('292', AD, lambda a: [int(v.quantize(Decimal(1), ROUND_HALF_UP)) for v in a])
Q('309', AI, lambda a: [sum(near(a, i)) for i in range(len(a))])


# ---------- subarrays: all of them, tried one by one ----------
def parts(a, ok=lambda b: True, least_long=1):
    """The pairs l, r, from 1 on, whose part of a is ok: each entry from l to r, together with the one before it, if that is in
    the part, too."""
    for i in range(len(a)):
        for j in range(i + 1, len(a) + 1):
            if not ok(a[max(i, j - 2):j]):
                break
            if j - i >= least_long:
                yield i + 1, j


def all_positive(b):
    return b[-1] > 0


def rises(b):
    return len(b) < 2 or b[-2] < b[-1]


def falls(b):
    return len(b) < 2 or b[-2] > b[-1]


A100, A1500 = ARR(1, 100, V6), ARR(1, 1500, V6)
Q('293', A100, lambda a: Rows(parts(a)))
Q('294', A100, lambda a: Rows(parts(a, least_long=3)))
Q('295', A100, lambda a: Rows(parts(a, rises)))
Q('296', A100, lambda a: Rows((i, j) for i, j in parts(a, rises) if max(a) in a[i - 1:j]))
Q('297', A100, lambda a: [sum(a[i - 1:j]) for i, j in parts(a, rises)])
Q('298', A1500, lambda a: sum(1 for _ in parts(a, rises, 2)))
Q('299', A100, lambda a: Rows(parts(a, all_positive, 2)))
Q('300', A1500, lambda a: sum(1 for _ in parts(a, falls)))
Q('303', A1500, lambda a: min(((i - j, i, j) for i, j in parts(a, all_positive)), default=(0, 'NONE'))[1:])


def best(a, ok=lambda total, v: True, want=None):
    """The part with the largest sum, or with the sum wanted: the smallest l, then the smallest r."""
    top = None
    for i in range(len(a)):
        total = 0
        for j in range(i, len(a)):
            total += a[j]
            if not ok(total, a[j]):
                break
            if want is None and (top is None or total > top[0]) or total == want:
                top = total, i + 1, j + 1
                if want is not None:
                    return top[1:]
    return top[1:] if top else 'NONE'


Q('304', A1500, I(-E9, E9), lambda a, m: best(a, want=m))
Q('305', A1500, lambda a: best(a, ok=lambda total, v: v > 0))
Q('306', A1500, best)
