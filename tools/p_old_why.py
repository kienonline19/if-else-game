# "Why is this the answer?" for every test of the 30 original levels.
from fractions import Fraction
from math import isqrt
from core import par, pl, upto, DAYS

WHY = {}


def why(i):
    def reg(fn):
        WHY[i] = fn
        return fn
    return reg


@why(1)
def _(n):
    if n > 0:
        return 'POSITIVE', f'{n} is greater than 0: POSITIVE.'
    if n < 0:
        return 'NEGATIVE', f'{n} is less than 0: NEGATIVE.'
    return 'ZERO', 'The number is exactly 0. It is neither greater nor less than 0: ZERO.'


@why(2)
def _(n):
    if n % 2 == 0:
        return 'EVEN', f'{n} % 2 = 0, so {n} divides by 2 with nothing left: EVEN.' + (' Zero counts as even!' if n == 0 else '')
    return 'ODD', f'{n} % 2 = 1, so 1 is left over when you divide {n} by 2: ODD.'


@why(3)
def _(a, b):
    if a % b == 0:
        return 'YES', f'{a} % {par(b)} = 0, because {a} = {par(b)} × {par(a // b)}: YES.'
    return 'NO', f'{a} % {par(b)} = {a % b}, not 0, so {a} is not divisible by {b}: NO.'


@why(4)
def _(s):
    for g, lo, hi in (('A', 90, None), ('B', 80, 90), ('C', 65, 80), ('D', 50, 65)):
        if s >= lo:
            return g, f'{s} is at least {lo}' + (f' but less than {hi}' if hi else '') + f', so the grade is {g}.'
    return 'F', f'{s} is less than 50, so the grade is F.'


@why(5)
def _(n):
    d = abs(n) % 10
    if n < 0:
        return d, f'{n} ends with the digit {d}. (Careful: in Python {n} % 10 is {n % 10}, so use abs() first.)'
    return d, f'{n} % 10 = {d}, the last digit.'


@why(6)
def _(n):
    if n % 15 == 0:
        return 'FizzBuzz', f'{n} is divisible by 3 and by 5' + (' (0 is divisible by every number)' if n == 0 else '') + ': FizzBuzz.'
    if n % 3 == 0:
        return 'Fizz', f'{n} is divisible by 3 but not by 5: Fizz.'
    if n % 5 == 0:
        return 'Buzz', f'{n} is divisible by 5 but not by 3: Buzz.'
    return n, f'{n} is divisible by neither 3 nor 5, so print the number itself.'


@why(7)
def _(y):
    if y % 400 == 0:
        return 'YES', f'{y} is divisible by 400, so it is a leap year.'
    if y % 100 == 0:
        return 'NO', f'{y} is divisible by 100 but not by 400, so it is NOT a leap year.'
    if y % 4 == 0:
        return 'YES', f'{y} is divisible by 4 and not by 100: a leap year.'
    return 'NO', f'{y} is not divisible by 4 ({y} % 4 = {y % 4}): not a leap year.'


@why(8)
def _(n, k):
    q, r = divmod(n, k)
    if n == 0:
        return 0, 'There are no travelers, so no camels are needed.'
    if r == 0:
        return q, f'{n} travelers fill exactly {pl(q, "camel")} of {k}.'
    if q == 0:
        return 1, f'All {n} travelers fit on one camel that carries {k}.'
    return q + 1, f'{pl(q, "full camel")} carry {q * k} travelers, and the {r} left over need one more camel: {q + 1}.'


@why(9)
def _(n, k):
    r = n % k
    if r == 0:
        return n, f'{n} % {k} = 0, so you are already standing at an oasis.'
    return n + k - r, f'{n} % {k} = {r}, so walk {k} − {r} = {pl(k - r, "more kilometre")}: {n} + {k - r} = {n + k - r}.'


@why(10)
def _(n, a, b):
    da, db = n % a == 0, n % b == 0
    if da and db:
        return 'BOTH', f'{n} is divisible by {a} and by {b}: BOTH.'
    if da:
        return 'FIRST', f'{n} is divisible by {a} but not by {b}: FIRST.'
    if db:
        return 'SECOND', f'{n} is divisible by {b} but not by {a}: SECOND.'
    return 'NONE', f'{n} is divisible by neither {a} nor {b}: NONE.'


@why(11)
def _(d):
    r = (d - 1) % 7
    return DAYS[r], f'({d} − 1) % 7 = {r}, and remainder {r} means {DAYS[r]}' + ('' if 1 <= d <= 7 else f', the same weekday as day {r + 1}') + '.'


@why(12)
def _(m):
    t = m % 1440
    h, mm = divmod(t, 60)
    ans = f'{h:02d}:{mm:02d}'
    s = '' if 0 <= m < 1440 else f'{m} % 1440 = {t} minutes into the day. '
    return ans, s + f'{t} minutes = {h} hours and {mm} minutes, written {ans}.'


@why(13)
def _(a, b, c):
    j1, j2 = b - a, c - b
    if j1 == j2:
        return 'YES', f'Both jumps are equal: {b} − {par(a)} = {j1} and {c} − {par(b)} = {j2}: YES.'
    return 'NO', f'The jumps differ: {b} − {par(a)} = {j1} but {c} − {par(b)} = {j2}: NO.'


@why(14)
def _(a1, d, n):
    v = a1 + (n - 1) * d
    return v, f'Stone {n} is {pl(n - 1, "jump")} after stone 1: {a1} + {n - 1} × {par(d)} = {v}.'


@why(15)
def _(a, c):
    s = a + c
    if s % 2 == 0:
        return s // 2, f'{a} + {par(c)} = {s} is even, so the middle is {s} ÷ 2 = {s // 2}.'
    return 'NO', f'{a} + {par(c)} = {s} is odd, so the middle would be {s / 2}, which is not a whole number: NO.'


@why(16)
def _(a, b, c):
    for m, x, y in ((a, b, c), (b, a, c), (c, a, b)):
        if 2 * m == x + y:
            lo, hi = min(x, y), max(x, y)
            return 'YES', f'Put {m} in the middle: {lo}, {m}, {hi} has two equal jumps of {m - lo}: YES.'
    return 'NO', f'None of {a}, {b}, {c} is exactly halfway between the other two, so no order has equal jumps: NO.'


@why(17)
def _(a1, d, x):
    if d == 0:
        if x == a1:
            return 'YES 1', f'The step is 0, so every stone shows {a1}. The very first stone already shows {x}.'
        return 'NO', f'The step is 0, so every stone shows {a1}, never {x}: NO.'
    diff = x - a1
    if diff % d == 0 and diff // d >= 0:
        k = diff // d + 1
        return f'YES {k}', f'{x} − {par(a1)} = {diff}, which is {pl(diff // d, "jump")} of {par(d)}. So {x} is stone {k}.'
    if diff % d != 0:
        return 'NO', f'{x} − {par(a1)} = {diff} is not a multiple of the step {d}, so the path jumps over {x}: NO.'
    return 'NO', f'{x} would need {diff // d} jumps, a negative number: it lies behind the start, not on the path. NO.'


@why(18)
def _(a1, d, n):
    last = a1 + (n - 1) * d
    s = n * (a1 + last) // 2
    return s, f'The first term is {a1} and term {n} is {last}. Sum = {n} × ({a1} + {par(last)}) ÷ 2 = {s}.'


@why(19)
def _(a, b, c):
    if a * b * c == 0:
        return 'NO', 'There is a 0 among them. You cannot divide by 0, so they are not a geometric progression: NO.'
    if b * b == a * c:
        return 'YES', f'{par(b)} × {par(b)} = {b * b} and {a} × {par(c)} = {a * c} are equal, so the ratio stays the same: YES.'
    return 'NO', f'{par(b)} × {par(b)} = {b * b} but {a} × {par(c)} = {a * c}. They differ, so the ratio changes: NO.'


@why(20)
def _(a1, q, n):
    v = a1 * q ** (n - 1)
    if n == 1:
        return v, f'Stage 1 is the start, before any boost: {a1}.'
    return v, f'Stage {n} comes after {pl(n - 1, "boost")}: {a1} × {par(q)} ** {n - 1} = {v}.'


@why(21)
def _(a1, q, n):
    if q == 1:
        return a1 * n, f'The ratio is 1, so all {n} terms equal {a1}: {a1} × {n} = {a1 * n}.'
    terms = [a1 * q ** i for i in range(n)]
    s = sum(terms)
    if n <= 5:
        shown = ' + '.join([str(terms[0])] + [par(t) for t in terms[1:]])
    else:
        shown = ' + '.join([str(terms[0])] + [par(t) for t in terms[1:3]]) + ' + … + ' + par(terms[-1])
    return s, f'{shown} = {s}.'


@why(22)
def _(a, b, c):
    ap = b - a == c - b
    gp = b != 0 and b * b == a * c
    s = (f'Jumps: {b - a} and {c - b} ({"equal" if ap else "different"}). '
         + ('There is a 0 among them, so they are not a GP.' if a * b * c == 0 else f'GP check: {par(b)} × {par(b)} = {b * b}, {a} × {par(c)} = {a * c} ({"equal" if gp else "different"}).'))
    ans = 'BOTH' if ap and gp else 'AP' if ap else 'GP' if gp else 'NONE'
    return ans, s + f' So the answer is {ans}.'


@why(23)
def _(a, c):
    p = a * c
    if p < 0:
        return 'NO', f'b × b must equal {a} × {par(c)} = {p}, but a number times itself is never negative: NO.'
    if p == 0:
        return 'NO', f'b × b must equal {a} × {par(c)} = 0, so b would be 0, and 0 is not positive: NO.'
    b = isqrt(p)
    if b * b == p:
        return b, f'b × b must equal {a} × {par(c)} = {p}, and {b} × {b} = {p}. So b = {b}.'
    return 'NO', f'b × b would have to be {a} × {par(c)} = {p}, but {b} × {b} = {b * b} is too small and {b + 1} × {b + 1} = {(b + 1) ** 2} is too big: NO.'


@why(24)
def _(a, d, b, q, n):
    A = a + (n - 1) * d
    B = b * q ** (n - 1)
    ans = 'A' if A > B else 'B' if B > A else 'TIE'
    end = {'A': 'Plan A has more: A.', 'B': 'Plan B has more: B.', 'TIE': 'They are equal: TIE.'}[ans]
    return ans, f'Day {n}: Plan A has {a} + {n - 1} × {par(d)} = {A} coins and Plan B has {b} × {q} ** {n - 1} = {B} coins. {end}'


@why(25)
def _(n):
    if n == 0:
        return 'NO', 'The digit sum of 0 is 0, and nothing can be divided by 0: NO.'
    ds = [int(ch) for ch in str(abs(n))]
    s = sum(ds)
    if -10 < n < 0:
        return 'YES', f'Without the minus sign, the digit sum is {s}, and {n} = {s} × (-1): YES.'
    if len(ds) == 1:
        return 'YES', f'The digit sum of {n} is {n} itself, and every number is divisible by itself: YES.'
    expr = ' + '.join(map(str, ds))
    if n % s == 0:
        return 'YES', f'Digit sum: {expr} = {s}, and {n} = {s} × {par(n // s)}: YES.'
    return 'NO', f'Digit sum: {expr} = {s}, but {n} % {s} = {n % s}, not 0: NO.'


@why(26)
def _(L, R, k):
    a, b = R // k, (L - 1) // k
    if L < 1:
        return a - b, (f'Number the multiples of {k}: 0 is number 0, {k} is number 1 and {-k} is number -1. The last one up to {R} is number {R} // {k} = {a}, '
                       f'and the last one before {L} is number {L - 1} // {k} = {b}. So {a} − {par(b)} = {a - b}.')
    return a - b, f'From 1 to {R} there are {R} // {k} = {a} multiples of {k}. From 1 to {L - 1} there are {L - 1} // {k} = {b}. So {a} − {b} = {a - b}.'


@why(27)
def _(n, k):
    if n == 0:
        return 'YES 0', f'There are no coins, so each of the {k} pirates gets 0 and nothing is left over: YES 0.'
    t = n * (n + 1) // 2
    s = f'{upto(n)} = {t} coins.' if n <= 4 else f'{upto(n)} = {n} × {n + 1} ÷ 2 = {t} coins.'
    if t % k == 0:
        return f'YES {t // k}', s + f' {t} ÷ {k} = {t // k} exactly: YES {t // k}.'
    return f'NO {t % k}', s + f' {t} % {k} = {t % k} coins are left over: NO {t % k}.'


@why(28)
def _(a, d, b, e):
    if d == e:
        if a == b:
            return 0, f'Both start at {a} and move {d} a minute, so they are together from minute 0.'
        return 'NEVER', f'Both move {d} a minute, so the gap of {b - a} between them never changes: NEVER.'
    gap, sp = b - a, d - e
    if gap % sp == 0 and gap // sp >= 0:
        t = gap // sp
        return t, f'They meet when t × ({d} − {par(e)}) = {b} − {par(a)}, so t = {gap} ÷ {par(sp)} = {t}. At minute {t} both stand on {a + t * d}.'
    if gap % sp != 0:
        return 'NEVER', f't would be {gap} ÷ {par(sp)}, which is not a whole number. They pass each other between two minutes: NEVER.'
    return 'NEVER', f't would be {gap} ÷ {par(sp)} = {gap // sp}, a negative minute. They are moving apart: NEVER.'


@why(29)
def _(n):
    if n < 0:
        return 'NO', f'A number of toys is never negative, so {n} toys cannot be packed: NO.'
    if n == 0:
        return 'YES', 'Zero toys need zero boxes: YES.'
    for f in range(3):
        rest = n - 5 * f
        if rest >= 0 and rest % 3 == 0:
            return 'YES', f'{n} = {f} × 5 + {rest // 3} × 3: YES.'
    s = f'{n} is not a multiple of 3' + (f', and {n} − 5 = {n - 5} is not either' if n >= 5 else '')
    return 'NO', s + f'. No mix of 3s and 5s makes {n}: NO.'


@why(30)
def _(a, b, c, d):
    ap = b - a == c - b == d - c
    if a == 0:
        gp = b == 0 and c == 0 and d == 0
        gs = 'The first term is 0, and 0 × q is always 0, so a GP would need all zeros' + (' (it has them).' if gp else ' (it does not).')
    else:
        gp = a * c == b * b and a * a * d == b * b * b
        q = Fraction(b, a)
        if gp:
            gs = f'Every term is the one before times {q}: a GP.'
        elif b * q != c:
            gs = f'For a GP the ratio must be {b} ÷ {par(a)} = {q}, but {par(b)} × {q} = {b * q}, not {c}.'
        else:
            gs = f'For a GP the ratio must be {q}, but {par(c)} × {q} = {c * q}, not {d}.'
    js = f'Jumps: {b - a}, {c - b}, {d - c} ({"all equal" if ap else "not all equal"}).'
    ans = 'BOTH' if ap and gp else 'AP' if ap else 'GP' if gp else 'NONE'
    return ans, f'{js} {gs} So the answer is {ans}.'
