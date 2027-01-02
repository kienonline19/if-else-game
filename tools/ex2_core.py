"""What the second answers to the practice problems (ex2_01.py and so on) share: a strict reading of the input, and A, the answers
by the number of the problem. ex_second.py compares them with the expected outputs of all tests.

Nothing here comes from the site's solutions or from ex_gen.py, so that a mistake there can show. An answer is written from the
text of its problem alone, in the most direct way, with exact numbers: int, Decimal and Fraction."""
import math
import re
from decimal import Decimal, getcontext
from fractions import Fraction

getcontext().prec = 80
E3, E4, E5, E6, E9 = 10 ** 3, 10 ** 4, 10 ** 5, 10 ** 6, 10 ** 9
A = {}                    # the number of a problem -> (what to read, f)


class Wrong(Exception):
    """The input does not keep to the format or to a limit."""


def need(ok, what='a condition of the limits is not met'):
    if not ok:
        raise Wrong(what)


# ---------- answers ----------
# f gives back one value, or a list of values for one line (EMPTY when there are none), Rows for several lines, or Text when every
# character counts. True and False stand for 1 and 0.
class Rows(list):
    """Lines of values; no line at all is EMPTY."""


class Text(str):
    """An output that is compared character by character."""


def num(v):
    """A number inside a text, as the file writes it: at most six decimals, no zeros at the end."""
    if isinstance(v, int):
        return str(v)
    k = round(Fraction(v) * E6)
    s = f'{abs(k) // E6}.{abs(k) % E6:06}'.rstrip('0').rstrip('.')
    return '-' + s if k < 0 else s


# ---------- the input ----------
# As on the site, the line breaks between numbers do not matter, and a number may be written in any way that Python reads: +7, 007, .5
# or 1e2.
class In:
    def __init__(self, text):
        self.text, self.words, self.at = text, text.split(), 0

    def word(self):
        need(self.at < len(self.words), 'something is missing')
        self.at += 1
        return self.words[self.at - 1]

    def end(self):
        need(self.at == len(self.words), 'there is more than the format allows')


def whole(w, lo, hi):
    need(re.fullmatch(r'[+-]?[0-9]+', w), f'{w[:20]} is no integer')
    v = int(w)
    need(lo <= v <= hi, f'{w[:20]} is not from {lo} to {hi}')
    return v


def decimal(w, lo, hi):
    need(re.fullmatch(r'[+-]?([0-9]+\.?[0-9]*|\.[0-9]+)([eE][+-]?[0-9]+)?', w), f'{w[:20]} is no decimal')
    v = Decimal(w)
    need(lo <= v <= hi, f'{w[:20]} is not from {lo} to {hi}')
    return v


# Each of these makes a function that reads one thing from an In.
def I(lo, hi):
    return lambda s: whole(s.word(), lo, hi)


def D(lo, hi):
    return lambda s: decimal(s.word(), lo, hi)


def W(*words):
    def read(s):
        w = s.word()
        need(w in words, f'there is no {w[:20]}')
        return w
    return read


def ARR(lo, hi, item):
    """A count, then so many items."""
    return lambda s: [item(s) for _ in range(whole(s.word(), lo, hi))]


def MAT(hi, item, lo=1):
    """The numbers of rows and columns, then the rows."""
    def read(s):
        m, n = whole(s.word(), lo, hi), whole(s.word(), lo, hi)
        return [[item(s) for _ in range(n)] for _ in range(m)]
    return read


def SQ(hi, item, lo=1):
    """The size, then the rows."""
    def read(s):
        n = whole(s.word(), lo, hi)
        return [[item(s) for _ in range(n)] for _ in range(n)]
    return read


def TEXT(s):
    """The whole input, as it is, but without carriage returns."""
    s.at = len(s.words)
    return s.text.replace('\r', '')


def Q(ids, *what):
    """Q('001 077', reader, reader…, f): the answer f to these problems, which gets what the readers read."""
    *readers, f = what
    for i in ids.split():
        assert i not in A, i
        A[i] = (readers, f)


def answer(xid, text):
    """The second answer to an input of a problem. Raises Wrong for a wrong input."""
    readers, f = A[xid]
    s = In(text)
    got = [r(s) for r in readers]
    s.end()
    return f(*got)


# ---------- numbers ----------
TOP = 1_001_000
SIEVE = bytearray([1]) * TOP
SIEVE[0] = SIEVE[1] = 0
for _p in range(2, 1001):
    if SIEVE[_p]:
        SIEVE[_p * _p::_p] = bytes(len(range(_p * _p, TOP, _p)))
PERFECT = {6, 28, 496, 8128, 33550336}       # all of them up to 10⁹


def prime(v):
    if v < TOP:
        return v > 1 and bool(SIEVE[v])
    return all(v % p for p in range(2, math.isqrt(v) + 1))


def perfect(v):
    return v in PERFECT


def square(v):
    return v >= 0 and math.isqrt(v) ** 2 == v


def digits(v):
    return [int(c) for c in str(abs(v))]


def up(a):
    """Strictly increasing?"""
    return all(x < y for x, y in zip(a, a[1:]))


def down(a):
    return all(x > y for x, y in zip(a, a[1:]))


def root(v, k=2):
    """The real k-th root of v ≥ 0, to some 70 digits."""
    v = Decimal(v.numerator) / v.denominator if isinstance(v, Fraction) else Decimal(v)
    return v.sqrt() if k == 2 else v if k == 1 or not v else (v.ln() / k).exp()


PI = Decimal('3.14159265358979323846264338327950288419716939937510582097494459230781640628620899862803')
