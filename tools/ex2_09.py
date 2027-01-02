"""The second answers to units 9 to 14: dates and records, recursion, references, linked lists, strings, files (see ex2_core.py)."""
import itertools
import math
import re
from collections import Counter
from datetime import date
from decimal import Decimal
from fractions import Fraction as F

from ex2_01 import DATE, day, dmy, move
from ex2_05 import AD, AI, V6, delete, even, first, insert, positive, slots, where
from ex2_06 import MI, in_columns, remove
from ex2_08 import FR, RADIUS, X, frac
from ex2_core import ARR, D, E4, E5, E6, E9, I, Q, Rows, TEXT, Text, decimal, need, num, prime, root, whole

INT = 2 ** 31 - 1


# ---------- dates ----------
Q('595', DATE, lambda x: f'{x.day:02}/{x.month:02}/{x.year:04}')
Q('596', I(1, 9999), lambda y: y % 400 == 0 or y % 4 == 0 and y % 100 != 0)
Q('598', DATE, lambda x: (x - date(1, 1, 1)).days + 1)


def day_of(y, k):
    need(1 <= k <= (date(y, 12, 31) - date(y, 1, 1)).days + 1)
    return move(date(y, 1, 1), k - 1)


Q('599', I(1, 9999), I(-E6, E6), day_of)
Q('600', I(1, 3652059), lambda n: move(date(1, 1, 1), n - 1))
STEP = I(0, 3652058)
Q('603', DATE, STEP, move)
Q('604', DATE, STEP, lambda x, k: move(x, -k))
Q('605', DATE, DATE, lambda x, y: abs((x - y).days))
Q('606', DATE, DATE, lambda x, y: -1 if x < y else int(x > y))
Q('D01', DATE, lambda x: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'][((x - date(2024, 1, 1)).days) % 7])      # that was a Monday


# ---------- records: fields with semicolons or line breaks between them ----------
# A field reads its text and gives back the value.
def NAME(longest):
    def read(s):
        need(1 <= len(s) <= longest, f'{len(s)} characters')
        return s
    return read


def INTEGER(lo, hi):
    return lambda s: whole(s, lo, hi)


def REAL(lo, hi, open_end=False):
    def read(s):
        v = decimal(s, lo, hi)
        need(v != lo or not open_end, 'not above the lower limit')
        return v
    return read


def DAY(s):
    w = s.split()
    need(len(w) == 3, 'not three numbers')
    return day(*(whole(x, -E9, E9) for x in w))


def TIME(s):
    m = re.fullmatch('([0-9][0-9]):([0-9][0-9])', s)
    need(m and int(m[1]) < 24 and int(m[2]) < 60, 'no time')
    return s


def parts_of(text):
    return [p.strip() for ln in text.split('\n') if ln.strip() for p in ln.split(';')]


def record(parts, *fields):
    need(len(parts) == len(fields), f'{len(parts)} fields')
    return [f(p) for f, p in zip(fields, parts)]


def write(values):
    return ';'.join(' '.join(map(str, dmy(v))) if isinstance(v, date) else v if isinstance(v, str) else num(v) for v in values)


def one_record(*fields, more=lambda v: [], node=False, check=lambda v: True):
    """A record alone on its line. more: fields to append. node: it is followed by NULL."""
    def f(text):
        v = record(parts_of(text), *fields)
        need(check(v), 'a field does not fit the others')
        return Text(write(v + more(v)) + ('\nNULL' if node else ''))
    return f


def many_records(head, most, *fields, more=lambda v: [], check=lambda v: True):
    """A count, perhaps after other fields, and so many records below it."""
    def f(text):
        p, h, k = parts_of(text), len(head) + 1, len(fields)
        *top, n = record(p[:h], *head, INTEGER(0, most))
        need(len(p) == h + n * k, f'{len(p) - h} fields, not {n} times {k}')
        out = [write([*top, n])] if top else []
        for i in range(h, len(p), k):
            v = record(p[i:i + k], *fields)
            need(check(v), 'a field does not fit the others')
            out.append(write(v + more(v)))
        return Text('\n'.join(out) or 'EMPTY')
    return f


def mean(v):
    return [F(v[-2] + v[-1], 2)]


def total(v):
    return [sum(v[-3:])]


MARK, DMARK, FLAG = INTEGER(0, 10), REAL(0, 10), INTEGER(0, 1)
APPLICANT = NAME(5), NAME(30), DMARK, DMARK, DMARK
ROOM = NAME(5), NAME(30), REAL(0, E9), INTEGER(1, 100), FLAG
Q('607', TEXT, one_record(INTEGER(1, 32767), NAME(30), REAL(0, 10 ** 7, True)))
Q('608', TEXT, one_record(NAME(20), REAL(0, E6, True), DAY))
Q('609', TEXT, one_record(NAME(20), INTEGER(0, INT), TIME, DAY))
Q('610', TEXT, one_record(NAME(20), INTEGER(0, INT), INTEGER(0, INT)))
Q('611', TEXT, one_record(NAME(5), DAY, TIME, NAME(20), NAME(20)))
Q('612', TEXT, one_record(NAME(10), NAME(30), DAY))
Q('613', TEXT, many_records([NAME(5), NAME(30)], 30, NAME(10), NAME(30), DAY))
Q('614', TEXT, one_record(NAME(5), NAME(30), REAL(0, E9)))
Q('615', TEXT, one_record(*APPLICANT, more=total))
Q('616', TEXT, one_record(NAME(10), NAME(100), NAME(30), NAME(30), INTEGER(1, 9999)))
Q('617', TEXT, one_record(NAME(30), MARK, MARK, more=mean))
Q('618', TEXT, many_records([NAME(30)], 50, NAME(30), MARK, MARK, more=mean))
Q('619', TEXT, one_record(NAME(5), NAME(10), NAME(30), INTEGER(1, INT), DAY, REAL(0, 10 ** 12)))
Q('620', TEXT, one_record(NAME(5), NAME(30), INTEGER(1, INT), DAY, NAME(50), NAME(50)))
STUDENT = NAME(30), MARK, MARK, DMARK


def right_mean(v):
    return v[3] * 2 == v[1] + v[2]


def right_total(v):
    return v[5] == v[2] + v[3] + v[4]


Q('796', TEXT, many_records([], E4, *STUDENT, check=right_mean))
Q('803', TEXT, one_record(*STUDENT, check=right_mean, node=True))
Q('797', TEXT, many_records([], E4, *APPLICANT, REAL(0, 30), check=right_total))
Q('804', TEXT, one_record(*APPLICANT, REAL(0, 30), check=right_total, node=True))
Q('798', TEXT, many_records([], E4, *ROOM))
Q('805', TEXT, one_record(*ROOM, node=True))
Q('F18', TEXT, many_records([], E4, NAME(30), MARK, MARK, more=mean))

# ---------- recursion ----------
N400, N0400, N300 = I(1, 400), I(0, 400), I(0, 300)
I400, D400 = ARR(1, 400, V6), ARR(1, 400, D(-E4, E4))
Q('702 730', N400, lambda n: n * (n + 1) // 2)
Q('703 738', N0400, math.factorial)
Q('704', I400, lambda a: sum(filter(even, a)))
Q('705 720', D400, lambda a: sum(map(positive, a)))
Q('706', D(-E6, E6), lambda x: root(x, 3) if x >= 0 else -root(-x, 3))


def fibonacci(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a


Q('707', N300, fibonacci)
LIST = ARR(0, E5, V6)


def line(a):
    return a or ['EMPTY']


Q('708', LIST, lambda a: Rows([line(a), line(a[::-1])]))


def tree(text):
    """Values in preorder, a dot for no tree → values in inorder."""
    words, out = iter(text.split()), []

    def walk(deep):
        w = next(words, None)
        need(w is not None, 'the end is missing')
        if w != '.':
            v = whole(w, -E6, E6)
            walk(deep + 1)
            out.append(v)
            walk(deep + 1)
    walk(0)
    need(next(words, None) is None and len(out) <= 400)
    return out


Q('709', TEXT, tree)


def leaves(vals):
    """Put the values into a search tree and count the nodes without children."""
    left, right, top = {}, {}, None
    for v in vals:
        at = top
        if top is None:
            top = v
        while at is not None and at != v:
            side = left if v < at else right
            if at not in side:
                side[at] = v
                break
            at = side[at]
    return sum(v not in left and v not in right for v in set(vals))


Q('711', ARR(0, 400, FR), leaves)


def coupled(n):
    x, y = 1, 0
    for _ in range(n):
        x, y = x + y, 3 * x + 2 * y
    return [x, y]


def weighted(n):
    x = [1]
    for k in range(1, n + 1):
        x.append(sum((k - i) ** 2 * x[i] for i in range(k)))
    return x[n]


def hanoi(n):
    """Without recursion: move the smallest disk in every other step, always the same way round, and do the only other move in
    between."""
    pegs, step, moves = [list(range(n, 0, -1)), [], []], 1 if n % 2 == 0 else 2, []
    for k in range(2 ** n - 1):
        small = next(i for i in range(3) if pegs[i] and pegs[i][-1] == 1)
        if k % 2 == 0:
            a, b = small, (small + step) % 3
        else:
            a, b = [i for i in range(3) if i != small]
            if not pegs[a] or pegs[b] and pegs[b][-1] < pegs[a][-1]:
                a, b = b, a
        pegs[b].append(pegs[a].pop())
        moves.append([a + 1, b + 1])
    assert len(pegs[2]) == n
    return Rows(moves)


Q('712', N300, coupled)
Q('713', I(0, 200), weighted)
Q('714', I(1, 15), hanoi)


def permutations(text):
    w = text.split()
    need(w, 'nothing')
    n = whole(w[0], 1, 8)
    a = [whole(x, -100, 100) for x in w[1:]] or list(range(1, n + 1))
    need(len(a) == n and len(set(a)) == n)
    return Rows(itertools.permutations(sorted(a)))


def queens(text):
    w = [whole(x, 1, 8) for x in text.split()]
    need(len(w) in (1, 2))
    c, r = w[0], (w + [1])[1]
    for q in itertools.permutations(range(1, 9)):     # in increasing order; rows and columns are all different
        if q[r - 1] == c and all(len({v + s * i for i, v in enumerate(q)}) == 8 for s in (1, -1)):
            return list(q)
    return 'NONE'


def tour(r, c):
    """Any tour will do, so this looks at the expected one."""
    def check(out):
        at = {int(w): (i, j) for i, ln in enumerate(out.strip().split('\n'), 1) for j, w in enumerate(ln.split(), 1)}
        ok = sorted(at) == list(range(1, 65)) and set(at.values()) == set(itertools.product(range(1, 9), repeat=2)) and at[1] == (r, c)
        return '' if ok and all((p - u) ** 2 + (q - v) ** 2 == 5 for (p, q), (u, v) in ((at[k], at[k + 1]) for k in range(1, 64))) else 'no tour'
    return check


Q('715', TEXT, permutations)
Q('716', TEXT, queens)
Q('717', I(1, 8), I(1, 8), tour)
Q('718', I400, list)
Q('719', I400, lambda a: a[::-1])
Q('721', I400, lambda a: len(set(a)))
Q('722', D400, sum)
Q('723', D400, lambda a: sum(filter(positive, a)))
Q('724', D400, lambda a: math.prod(F(y) for x, y in zip(a, a[1:]) if y > x))
Q('725', D400, lambda a: all(v < 0 for v in a))
Q('726', D400, max)
Q('727', D400, lambda a: where(a, lambda v, m=max(a): v == m)[0])
Q('728', D400, sorted)
Q('729', I400, lambda a: slots(a, even, sorted))
Q('731', N400, lambda n: n * (n + 1) * (2 * n + 1) // 6)
Q('732', N400, lambda n: sum(F(1, k) for k in range(1, n + 1)))
Q('733', N400, lambda n: sum(F(1, 2 * k) for k in range(1, n + 1)))
Q('734', N0400, lambda n: sum(F(1, 2 * k + 1) for k in range(n + 1)))
Q('735', N400, lambda n: 1 - F(1, n + 1))
Q('736', N400, lambda n: sum(F(k, k + 1) for k in range(1, n + 1)))
Q('737', N0400, lambda n: sum(F(2 * k + 1, 2 * k + 2) for k in range(n + 1)))
Q('744', N400, lambda n: 2 - F(2, n + 1))
Q('765', I400, sum)
Q('766', MI, lambda a: sum(map(sum, a)))

# ---------- references ----------
ANY = I(-10 ** 30, 10 ** 30)
Q('P01', V6, V6, lambda x, y: y)
Q('P02', V6, V6, lambda x, y: [y, x])
Q('P09', V6, V6, lambda x, y: [x, y])


def offset(a, d):
    need(0 <= d < len(a))
    return a[d]


Q('P03', AI, ANY, offset)


def pointers(b, n):
    need(b in (16, 32, 64))
    return b // 8 * n


Q('P04', I(16, 64), I(0, E9), pointers)


def edit(text):
    w = text.split() or ['']
    n = whole(w[0], 1, E5)
    a, (cmd, *more) = [whole(x, -E6, E6) for x in w[1:n + 1]], w[n + 1:] or [None]
    need(len(a) == n and cmd in ('INS', 'DEL', 'ADD', 'SUB') and len(more) == (1 if cmd == 'DEL' else 2), 'no such command')
    k = whole(more[0], 1, n + (cmd == 'INS'))
    if cmd == 'DEL':
        return delete(a, k)
    x = whole(more[1], -E6, E6)
    if cmd == 'INS':
        return insert(a, k, x)
    return a[:k - 1] + [a[k - 1] + (x if cmd == 'ADD' else -x)] + a[k:]


Q('P06', TEXT, edit)
Q('P07', ARR(1, 8, V6), lambda a: Rows(sorted(set(itertools.permutations(a)))))


def swap_ends(a):
    i, j, a = a.index(min(a)), a.index(max(a)), a[:]
    a[i], a[j] = a[j], a[i]
    return a


Q('P08', AI, swap_ends)


def tagged(text):
    tag, *_ = text.split() or ['']
    rest = text.strip()[1:].strip()
    need(tag in ('I', 'R', 'T'), 'no such tag')
    if tag == 'T':
        need(1 <= len(rest) <= 100 and '\n' not in rest)
        return Text(rest)
    return Text(num(whole(rest, -E6, E6) if tag == 'I' else decimal(rest, -E6, E6)))


Q('P10', TEXT, tagged)


def matrix_line(text):
    w = text.split()
    need(len(w) > 1)
    m, n = whole(w[0], 1, 100), whole(w[1], 1, 100)
    vals, rest = [whole(x, -E4, E4) for x in w[2:2 + m * n]], w[2 + m * n:]
    need(len(vals) == m * n and len(rest) >= 3, 'something is missing')
    a, (cmd, axis, k, *new) = [vals[i * n:i * n + n] for i in range(m)], rest
    need(cmd in ('INS', 'DEL') and axis in ('R', 'C'), 'no such command')
    k, new = whole(k, 1, (m if axis == 'R' else n) + (cmd == 'INS')), [whole(x, -E4, E4) for x in new]
    need(len(new) == (0 if cmd == 'DEL' else n if axis == 'R' else m), 'the new line does not fit')
    change = remove if cmd == 'DEL' else insert
    return Rows((change if axis == 'R' else in_columns(change))(a, k, *([new] if new else [])))


Q('P12', TEXT, matrix_line)

# ---------- linked lists ----------
Q('778 784 786 793 F06', LIST, list)
Q('779 785', ARR(0, E4, FR), lambda a: Rows(map(frac, a)))


def PAIR(s):
    return [X(s), X(s)]


Q('780 795', ARR(0, E4, PAIR), Rows)
Q('781', LIST, lambda a: Rows([[0], line(a[::-1])]))


def node(text):
    s = text.strip('\n')
    need(1 <= len(s) <= 50 and s.strip() and all(32 <= ord(c) and c != '\x7f' for c in s))
    return Text(s + '\nNULL')


Q('782', TEXT, node)


def then_null(*v):
    return Rows([list(v), ['NULL']])


Q('783', FR, lambda x: then_null(*frac(x)))
Q('L01', LIST, V6, lambda a, x: [x, *a])
Q('787', LIST, lambda a: Rows([line(a), [sum(a)]]))
Q('788', LIST, lambda a: not a)
Q('789', LIST, V6, lambda a, x: [*a, x])


def beside(after):
    def f(a, k, x):
        need(1 <= k <= len(a))
        return insert(a, k + after, x)
    return f


Q('790', AI, ANY, V6, beside(1))
Q('791', AI, ANY, V6, beside(0))
Q('792', LIST, lambda a: Rows([[first(a, 'NONE')], line(a[1:])]))
Q('794', ARR(0, E5, D(-E4, E4)), list)
Q('799 802', X, X, then_null)
Q('800', I(-E9, E9), then_null)
Q('801', D(-E6, E6), then_null)
Q('806', X, X, RADIUS, then_null)


# ---------- strings ----------
def STRINGS(count):
    """So many lines, each with 1 to 1000 printable ASCII characters and no space at either end."""
    def read(s):
        ln = [t for t in TEXT(s).split('\n') if t]
        need(len(ln) == count, f'{len(ln)} lines')
        for t in ln:
            need(1 <= len(t) <= 1000 and t == t.strip(' ') and all(' ' <= c <= '~' for c in t), 'no such string')
        return ln
    return read


S1, S2 = STRINGS(1), STRINGS(2)
LOW, HIGH = 'abcdefghijklmnopqrstuvwxyz', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'


def swap_case(s, old, new):
    return ''.join(new[old.index(c)] if c in old else c for c in s)


def compare(a, b):
    a, b = [ord(c) for c in a], [ord(c) for c in b]
    return -1 if a < b else int(a > b)


def compare_any_case(a, b):
    """In small and in capital letters: the text does not say which, so a test must not depend on it."""
    r = {compare(swap_case(a, *t), swap_case(b, *t)) for t in ((HIGH, LOW), (LOW, HIGH))}
    need(len(r) == 1, 'small and capital letters give different answers')
    return r.pop()


Q('S01', S1, lambda s: len(s[0]))
Q('S02', S1, lambda s: Text(s[0]))
Q('S03', S2, lambda s: compare(*s))
Q('S04', S2, lambda s: compare_any_case(*s))
Q('S05', S2, lambda s: Text(s[0] + s[1]))
Q('S06', S1, lambda s: Text(swap_case(s[0], HIGH, LOW)))
Q('S07', S1, lambda s: Text(swap_case(s[0], LOW, HIGH)))


def part(text):
    s, _, rest = text.strip('\n').partition('\n')
    need(len(rest.split()) == 2, 'not two numbers')
    p, k = rest.split()
    need(1 <= len(s) <= 1000 and s == s.strip(' ') and all(' ' <= c <= '~' for c in s), 'no such string')
    p, k = whole(p, 1, len(s) + 1), whole(k, 0, 1000)
    return Text(''.join(c for i, c in enumerate(s, 1) if p <= i < p + k) or 'EMPTY')


Q('S08', TEXT, part)
Q('S09', S2, lambda s: first(i + 1 for i in range(len(s[0])) if s[0].startswith(s[1], i)))
Q('S10', S1, lambda s: Text(''.join(reversed(s[0]))))


def atoi(s):
    need(re.fullmatch('[+-]?[0-9]{1,18}', s[0].strip()), 'no such integer')
    v = 0
    for c in s[0].strip().lstrip('+-'):
        v = v * 10 + '0123456789'.index(c)
    return -v if s[0].strip()[0] == '-' else v


def atof(s):
    need(re.fullmatch(r'[+-]?[0-9]{1,6}(\.[0-9]{1,6})?', s[0].strip()), 'no such decimal')
    return Decimal(s[0].strip())


def LOOSE(s):
    return [TEXT(s).strip()]


Q('S11', LOOSE, atoi)
Q('S12', LOOSE, atof)
Q('S13', I(-2 ** 31, INT), str)


# ---------- files ----------
def FILE(s):
    return content(TEXT(s))


def content(t):
    t = t.rstrip('\n')
    need(len(t) <= 10000 and all(' ' <= c <= '~' or c == '\n' for c in t), 'no such file')
    return t


def words(t):
    return [swap_case(w, HIGH, LOW) for w in re.findall('[A-Za-z]+', t)]


Q('F01 F02', FILE, lambda t: Text(t or 'EMPTY'))
Q('F03 F04', FILE, lambda t: Text(swap_case(t, LOW, HIGH) or 'EMPTY'))


def status(text):
    head, _, rest = text.partition('\n')
    need(head.strip() in ('MISSING', 'PRESENT'), 'no such status')
    rest = content(rest)
    if head.strip() == 'MISSING':
        need(not rest, 'a missing file has no contents')
        return 'MISSING'
    return 'DATA' if rest else 'EMPTY'


Q('F05', TEXT, status)
Q('F07', FILE, lambda t: sum(c in LOW or c in HIGH for c in t))
Q('F08', FILE, lambda t: t.count('\n') + 1 if t else 0)
Q('F09', FILE, lambda t: len(words(t)))
Q('F10', FILE, lambda t: Rows(sorted(Counter(words(t)).items())))


def search(text):
    pattern, _, rest = text.partition('\n')
    need(1 <= len(pattern) <= 100 and all(' ' <= c <= '~' for c in pattern), 'no such pattern')
    rest = content(rest)
    return first(([i, j + 1] for i, ln in enumerate(rest.split('\n'), 1) for j in range(len(ln)) if ln.startswith(pattern, j)), 'NONE')


Q('F13', TEXT, search)
Q('F14', AD, lambda a: min(filter(positive, a), default='NONE'))
Q('F17', I(0, E4), lambda n: list(itertools.islice(filter(prime, itertools.count()), n)))
