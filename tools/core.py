# Shared helpers for the level definitions.
# Every level has a reference solution (run in real CPython to make the expected outputs)
# and a "why" function that explains each test's answer in kid-friendly words.
# The generator checks that the why-answer equals the reference output on every test.
from fractions import Fraction
from math import isqrt

P = {}


def prob(key, t, tag, story, task, inp, out, lim, hints, code, sol, samples, hidden, bugs=(), boss=False, lines=False):
    """Register a new level. Decorate its why(*numbers) -> (answer, explanation) function.
    An input is text. Its numbers go on lines of their own, unless the text has line breaks: '3\\n5 1 4' is a line with
    3 and a line with a list. lines: the answer is a shape, so its lines count, too (elsewhere, any space will do)."""
    def reg(fn):
        assert key not in P, f'duplicate key {key}'
        P[key] = dict(key=key, new=True, t=t, tag=tag, story=story, task=task, inp=inp, out=out, lim=lim,
                      hints=hints, code=code, sol=sol.strip('\n') + '\n', samples=samples, hidden=hidden,
                      bugs=bugs, boss=boss, lines=lines, why=fn)
        return fn
    return reg


V = {}


def vi(key, t, tag, story, task, inp, out, lim, hints, notes, code=None):
    """Register a level's Vietnamese texts. Decorate its Vietnamese why(*numbers) -> (answer, explanation).
    A code hint is (text,) or (text, [comments]): the code stays the English one, with its comments replaced in order.
    code lists the Vietnamese comments of the starter code, if it has any. notes go with the hidden tests, in order."""
    def reg(fn):
        assert key not in V, f'duplicate Vietnamese key {key}'
        V[key] = dict(t=t, tag=tag, story=story, task=task, inp=inp, out=out, lim=lim, hints=hints, notes=notes,
                      code=code, why=fn)
        return fn
    return reg


def par(x):
    """Brackets around negative numbers, so '5 − (−3)' reads clearly."""
    return f'({x})' if isinstance(x, (int, Fraction)) and x < 0 else str(x)


def pl(n, word, plural=None):
    """'1 coin', '3 coins'."""
    return f'{n} {word if n == 1 else (plural or word + "s")}'


def upto(n, start=1):
    """'1 + 2 + … + n' written out nicely for small n."""
    if n < start:
        return '0'
    if n - start <= 3:
        return ' + '.join(str(i) for i in range(start, n + 1))
    return f'{start} + {start + 1} + … + {n}'


def chain(xs, sep=' → ', keep=3):
    """Show a long list as 'a → b → c → … → z'."""
    xs = [str(x) for x in xs]
    if len(xs) <= keep + 2:
        return sep.join(xs)
    return sep.join(xs[:keep]) + sep + '…' + sep + xs[-1]


def plus(xs, keep=6):
    """'5 + 3 − 2' for the numbers of a list. A long list is cut in the middle: '5 + 3 − 2 + … + 7'."""
    parts = [f'− {-x}' if x < 0 else f'+ {x}' for x in xs]
    if len(parts) > keep + 1:
        parts = parts[:keep - 1] + ['+ …'] + parts[-1:]
    first = parts[0].replace(' ', '') if xs[0] < 0 else parts[0][2:]
    return ' '.join([first] + parts[1:])


def seq(xs, keep=8):
    """The numbers of a list with commas: '4, 7, 1, …, 9' if it is long."""
    return chain(xs, ', ', keep)


def decimal(a, b, about='about', more='a bit more than'):
    """a ÷ b for people to read: '6', '2.75' or 'about 16.67'."""
    if a % b == 0:
        return str(a // b)
    if abs(a) >= 10 ** 14:
        return f'{more} {a // b}'
    return f'{"" if a * 100 % b == 0 else about + " "}{round(a / b, 2)}'


def power(p, k):
    """'2⁵' for 2 and 5, and just '2' for 2 and 1."""
    return str(p) + (''.join('⁰¹²³⁴⁵⁶⁷⁸⁹'[int(c)] for c in str(k)) if k > 1 else '')


def leap(y):
    return (y % 4 == 0 and y % 100 != 0) or y % 400 == 0


def days_in(m, y):
    if m == 2:
        return 29 if leap(y) else 28
    return 30 if m in (4, 6, 9, 11) else 31


MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September',
          'October', 'November', 'December']
DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
DAYS_VI = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật']
