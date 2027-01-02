"""Turn Exercises.md and the ex_NN.py files into the practice problems of the site:
   python tools/ex_gen.py            check everything and write ex.json (build.js reads it)
   python tools/ex_gen.py 1 5        only check units 1 and 5

For every exercise it takes the text and the cases from Exercises.md, and the solutions from ex_NN.py. It runs every
solution in CPython on every case of the file, and stops if one gives a wrong answer. Then it adds edge cases, whose
answers come from those checked solutions (all of them must agree):
- negative numbers, zeros, the largest and the smallest values the limits allow, a single value, equal values;
- where the input has several single numbers, every pair of signs that two of them can have: both negative, a zero and a
  positive number, and so on (pairs_for). Python's // and % are where programs go wrong with them. signs_missing checks that
  no number of any input was left without a negative value, a 0 or a positive one;
- the same input on one line, and with one number on each line, and with its numbers written in unusual ways (+7, 1e2);
- wrong inputs: text where a number should be, values just past the limits, a 0 or a negative number where only positive
  ones are allowed, missing parts, and numbers with 31 digits, 1e400 or nan (ex_wrong.py). Every solution must stop with an
  error, and so must the starter code: the code that reads the input checks it, too (ex_read.py);
- the longest input the limits allow. It is written as a recipe, ⟦i,count,low,high,seed,width,options⟧, which the page
  and this file turn into the same numbers.
The formulas come out as MathML, written out term by term (ex_math.py) and checked against the file (ex_tex.py).
"""
import importlib, io, json, os, re, shutil, sys, tempfile, traceback
from collections import Counter
from concurrent.futures import ProcessPoolExecutor
from decimal import Decimal
from itertools import product

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import ex_core
import ex_tex
from ex_core import AUTO, PLINE, REG, READ, program
from ex_read import guard
from ex_wrong import ODD, WRONG, odd, ranges, spots, wrong_for

SRC = os.path.abspath(os.path.join(HERE, '..', 'Exercises.md'))


# ===================== Exercises.md =====================
def cell(s):
    """A table cell of the file as plain text: code spans joined by <br>, one for each line."""
    s = s.strip()
    if s == '*no input*':
        return ''
    out = []
    for part in s.split('<br>'):
        part = part.strip()
        if part == '*blank line*':
            out.append('')
            continue
        m = re.match(r'^(`+)(.*?)\1$', part)
        if not m:
            raise ValueError(f'cell not understood: {s!r}')
        t = m.group(2)
        if len(m.group(1)) > 1 and t.startswith(' ') and t.endswith(' '):
            t = t[1:-1]
        out.append(t.replace('\\|', '|'))
    return '\n'.join(out)


def parse(path=SRC):
    lines = io.open(path, encoding='utf-8').read().split('\n')
    units, ex, unit, cur, fence = [], [], None, None, False
    for ln in lines:
        m = None if fence else re.match(r'^## Unit (\d+)\. (.+)$', ln)
        if m:
            unit = {'n': int(m.group(1)), 'title': m.group(2)}
            units.append(unit)
            cur = None
            continue
        m = None if fence else re.match(r'^### ([A-Z]?\d+)\. (.+)$', ln)
        if m:
            cur = {'id': m.group(1), 'title': m.group(2), 'unit': unit['n'], 'body': []}
            ex.append(cur)
            continue
        if cur is None:
            continue
        if ln.startswith('```'):
            fence = not fence
        cur['body'].append(ln)
    for e in ex:
        body = '\n'.join(e.pop('body'))
        full = {f'output-{a}-sample-{b}'.lower(): t.rstrip('\n') for a, b, t in
                re.findall(r'#### Output (\S+) sample (\d+)\n.*?```text\n(.*?)\n?```', body, re.S)}
        body = body.split('#### Output')[0]
        m = re.search(r'```math\n(.*?)\n```', body, re.S)
        e['math'] = m.group(1).strip() if m else None
        if m:
            body = body.replace(m.group(0), '')
        for key in ('Input', 'Output', 'Constraints'):
            m = re.search(rf'^- \*\*{key}\*\* (.+)$', body, re.M)
            e[key.lower()] = m.group(1).strip()
            body = body.replace(m.group(0), '')
        rows = [l for l in body.split('\n') if l.startswith('|')][2:]
        rest = [l for l in body.split('\n') if l.strip() and not l.startswith(('|', '<'))]
        assert len(rest) == 1, (e['id'], rest)
        e['text'] = rest[0].strip()
        e['cases'] = []
        for r in rows:
            c = [x.strip() for x in re.split(r'(?<!\\)\|', r)[1:-1]]
            assert len(c) == 3, (e['id'], r)
            m = re.match(r'^\[Full output\]\(#(.+)\)$', c[2])
            note = re.sub(r'^\*\*(.*)\*\*$', r'\1', c[0])
            e['cases'].append((note, cell(c[1]), full[m.group(1).lower()] if m else cell(c[2])))
    return units, ex


# ===================== Limits =====================
SUP = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹', '0123456789')
NUM = r'(−?\d+[⁰¹²³⁴⁵⁶⁷⁸⁹]*(?: − 1)?)'


def number(s):
    m = re.match(r'^(−?)(\d+?)([⁰¹²³⁴⁵⁶⁷⁸⁹]*)( − 1)?$', s)
    v = int(m.group(2)) ** int(m.group(3).translate(SUP)) if m.group(3) else int(m.group(2))
    return (-v if m.group(1) else v) - (1 if m.group(4) else 0)


def limits(text):
    """The ranges of a limits line: {'n': (1, 100000), 'aᵢ': (-10000, 10000)}."""
    out = {}
    for lo, names, hi in re.findall(NUM + r' ≤ ([^≤<.]+(?: ≤ [a-z])?) ≤ ' + NUM, text):
        for name in re.split(r',| ≤ ', names):
            name = name.strip()
            if name.startswith('∣'):      # 10 ≤ ∣n∣ ≤ 99
                out[name.strip('∣')] = (-number(hi), number(hi))
            else:
                out[name] = (number(lo), number(hi))
    for name, hi in re.findall(r'0 < ([a-z]) ≤ ' + NUM, text):
        out[name] = (0.01, number(hi))    # a radius: the smallest one of the file
    return out


# ===================== Recipes for long inputs =====================
def expand(s):
    """⟦i,count,low,high,seed,width,options⟧ -> that many numbers, `width` on a line (0: all on one line).
    i: integers, d: numbers with up to two decimals. Options: s sorted, u all different (low, low + 1, … shuffled).
    ⟦r,count,text⟧ -> the text that many times."""
    def one(m):
        if m.group(1).startswith('r,'):
            _, count, text = m.group(1).split(',', 2)
            return text * int(count)
        kind, count, lo, hi, seed, width, opt = (m.group(1).split(',') + ['', '', ''])[:7]
        count, lo, hi, x, width = int(count), int(lo), int(hi), int(seed), int(width or 0)
        k = 100 if kind == 'd' else 1
        span, vals = (hi - lo) * k + 1, []
        for _ in range(count):
            x = x * 48271 % 2147483647
            vals.append(lo * k + x % span)
        if 'u' in opt:
            order = sorted(range(count), key=lambda i: (vals[i], i))
            vals = [lo * k + v for v in order]
        if 's' in opt:
            vals.sort()
        if k == 1:
            out = [str(v) for v in vals]
        else:
            out = []
            for v in vals:
                w, f = divmod(abs(v), 100)
                out.append(('-' if v < 0 else '') + str(w) + ('.' + f'{f:02d}'.rstrip('0') if f else ''))
        if not width:
            return ' '.join(out)
        return '\n'.join(' '.join(out[i:i + width]) for i in range(0, count, width))
    return re.sub(r'⟦([^⟧]*)⟧', one, s)


# ===================== Running programs =====================
class Ran(Exception):
    pass


def run(code, inp):
    """Run a compiled program on an input: ('ok', output) or (the exception's name, the output so far)."""
    old_in, old_out, old_lim = sys.stdin, sys.stdout, sys.getrecursionlimit()
    sys.stdin, sys.stdout = io.StringIO(inp), io.StringIO()
    try:
        try:
            exec(code, {'__name__': '__main__'})
            st = 'ok'
        except SystemExit as x:
            st = 'SystemExit' if x.code else 'ok'
        except Exception as x:
            st = type(x).__name__
            if os.environ.get('EX_TRACE'):
                traceback.print_exc()
        return st, sys.stdout.getvalue()
    finally:
        sys.stdin, sys.stdout = old_in, old_out
        sys.setrecursionlimit(old_lim)


DECIMAL = re.compile(r'(-?\d+(?:\.\d+)?(?:[eE][-+]?\d+)?)')


def same(a, b, real, text):
    """Is output a right, when b is the expected one? real: how far off a number may be (0: not at all).
    Mirrors sameOut() in the page."""
    if text:
        a, b = (re.sub(r'[ \t]+$', '', x.replace('\r', ''), flags=re.M).rstrip('\n') for x in (a, b))
        if a == b or not real:
            return a == b
        a, b = a.split('\n'), b.split('\n')
        return len(a) == len(b) and all(same(x, y, real, False) for x, y in zip(a, b))
    a, b = a.split(), b.split()
    if len(a) != len(b):
        return False
    for x, y in zip(a, b):
        if x == y:
            continue
        if not real:
            return False
        p, q = DECIMAL.split(x), DECIMAL.split(y)        # "(1.5," -> "(", "1.5", ","
        if len(p) != len(q) or p[::2] != q[::2]:
            return False
        for u, v in zip(map(float, p[1::2]), map(float, q[1::2])):
            if not abs(u - v) <= real * max(1, abs(v)):
                return False
    return True


def magic(inp, out, _):
    """Any magic square of the numbers 1 to n * n, or NONE for n = 2."""
    n = int(inp)
    if n == 2:
        return out.split() == ['NONE']
    rows = [ln.split() for ln in out.strip().split('\n')]
    if len(rows) != n or any(len(r) != n or not all(re.match(r'^\d+$', v) for v in r) for r in rows):
        return False
    a = [[int(v) for v in r] for r in rows]
    if sorted(v for r in a for v in r) != list(range(1, n * n + 1)):
        return False
    want = n * (n * n + 1) // 2
    lines = a + [list(c) for c in zip(*a)] + [[a[i][i] for i in range(n)], [a[i][n - 1 - i] for i in range(n)]]
    return all(sum(ln) == want for ln in lines)


def tour(inp, out, _):
    """Any knight's tour from row r, column c: eight rows with the numbers 1 to 64 in the order of the visits."""
    r, c = map(int, inp.split())
    rows = [ln.split() for ln in out.strip().split('\n')]
    if len(rows) != 8 or any(len(x) != 8 or not all(re.match(r'^\d+$', v) for v in x) for x in rows):
        return False
    at = {int(v): (i, j) for i, x in enumerate(rows) for j, v in enumerate(x)}
    if sorted(at) != list(range(1, 65)) or at[1] != (r - 1, c - 1):
        return False
    return all({abs(at[k][0] - at[k + 1][0]), abs(at[k][1] - at[k + 1][1])} == {1, 2} for k in range(1, 64))


# Questions with several right answers: the name in S(check=...) -> f(input, output, expected output).
CHECKS = {'magic': magic, 'tour': tour}


def tidy(out, real):
    """An output as the file writes it: numbers with at most six decimals and no zeros at the end."""
    out = out.rstrip('\n')
    if not real:
        return out

    def num(m):
        d = Decimal(m.group(0))
        s = format(d.quantize(Decimal(1)) if abs(d) >= 10 ** 15 else round(d, 6), 'f')
        s = s.rstrip('0').rstrip('.') if '.' in s else s
        return '0' if s in ('-0', '') else s
    return re.sub(r'(?<![\w.])-?\d+(?:\.\d+(?:[eE][+-]?\d+)?|[eE][+-]?\d+)(?![\w.])', num, out)


# ===================== Edge cases =====================
T2 = 'Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C. Line 2 gives two decimal coordinates for P.'
CATS = ('neg', 'zero', 'max', 'min', 'one', 'other', 'layout', 'odd', 'long', 'bad', 'out', 'miss', 'over')
WRONG_CATS = ('bad', 'out', 'miss', 'over')      # the program must stop with an error
BAD_INT = [('abc', '12x'), ('x', '3.5'), ('two', '1O'), ('hello', '--4'), ('?', '5a'), ('five', '2.0')]
BAD_DEC = [('abc', '1.2.3'), ('x', '2,5'), ('two', '4..5'), ('hello', '--1.5'), ('?', '3.5a'), ('ten', '0.5.')]
# Input line -> kind. A kind that starts with ':' lists single numbers; a dot after a name means a decimal.
KINDS = {
    'One integer n.': 'n', 'Two integers x, n.': ':x n', 'Integers a, b.': ':a b', 'Integers x, y.': ':x y',
    'Integer coefficients a, b.': ':a b', 'Integer coefficients a, b, c.': ':a b c', 'Integer coefficients a, b, c, d, e.': ':a b c d e',
    'Three decimals a, b, c.': ':a. b. c.', 'Two decimals a, b.': ':a. b.', 'One decimal x.': ':x.', 'An integer month m.': ':m',
    'Integer T.': ':T', 'Integer t in thousands.': ':t', 'Integers a, b, c, d, e, f.': ':a b c d e f',
    'Integers m, y for month and year.': ':m y', 'Integer year y.': ':y', 'Decimal x and integer n.': ':x. n',
    'A decimal array, possibly empty.': 'arrd', 'One integer array A. Next line gives integer d.': 'arr|d',
    'An integer array, possibly empty. The last line gives integer x.': 'arr|x', 'One integer array A. The last line gives integers k, x.': 'arr|k x',
    'A file containing an integer array, possibly empty. Give n on line 1 and the entries on line 2 when n > 0.': 'arr',
    'A file containing one integer array. Give n on line 1 and the entries on line 2.': 'arr',
    'A file containing one decimal array. Give n on line 1 and the entries on line 2.': 'arrd',
    'One integer array A.': 'arr', 'An integer array, possibly empty.': 'arr', 'Integers r, c.': ':r c', 'One decimal array A.': 'arrd',
    'One decimal array A. Next line gives a decimal x.': 'arrd|x.', 'One decimal array A. Next line gives decimals l, r.': 'arrd|l. r.',
    'One integer array A. Next line gives an integer x.': 'arr|x', 'One integer array A. Next line gives integers l, r.': 'arr|l r',
    'One integer array A. Next line gives integers k, x.': 'arr|k x', 'One integer array A. Next line gives integer k.': 'arr|k',
    'One integer array A. Next line gives integer M.': 'arr|M', 'Two integer arrays A, B, each with its own length.': 'arr|2',
    'One decimal matrix A. Next line gives row index k.': 'matd|rk', 'One integer matrix A. Next line gives row index k.': 'mat|rk',
    'One decimal matrix A. Next line gives column index k.': 'matd|ck', 'One integer matrix A. Next line gives column index k.': 'mat|ck',
    'One decimal matrix A. Next line gives decimal x.': 'matd|x', 'One integer matrix A. Next line gives a mode.': 'mat|mode',
    'One integer matrix A. Next line gives row indices p, q.': 'mat|rpq', 'One integer matrix A. Next line gives column indices p, q.': 'mat|cpq',
    PLINE: 'poly', PLINE + ' Line 2 gives Q in the same format.': 'poly|q', PLINE + ' Line 2 gives integer k.': 'poly|k',
    PLINE + ' Line 2 gives integer x.': 'poly|x',
    'Integers p, q representing p/q.': ':p q', 'Integers w, p, q representing w + p/q.': ':w p q',
    'Two fractions p/q, u/v as four integers p, q, u, v.': ':p q u v',
    'Two mixed numbers, one per line. Integers w, p, q representing w + p/q.': ':w p q / w p q',
    'Integers a, n for axⁿ.': ':a n', 'Integers a, n for axⁿ. Append an integer k.': ':a n k',
    'Integers a, n, b, m for axⁿ and bxᵐ.': ':a n b m', 'Integers a, n, x.': ':a n x', 'Integers a, b, n.': ':a b n',
    'Decimals a, b for a + bi.': ':a. b.', 'Decimals a, b, c, d for a + bi and c + di.': ':a. b. c. d.',
    'Decimals a, b, c for ax + by + c = 0.': ':a. b. c.',
    'Decimal coordinates x, y.': ':x. y.', 'Decimal coordinates x, y, z.': ':x. y. z.',
    'Two 2D points on one line. Decimal coordinates x, y. Repeat the coordinates for the second point.': ':x. y. x. y.',
    'Two 3D points on one line. Decimal coordinates x, y, z. Repeat the coordinates for the second point.': ':x. y. z. x. y. z.',
    'Decimals x, y, r for center and radius.': ':x. y. r.', 'Decimals x, y, z, r for center and radius.': ':x. y. z. r.',
    'Decimals x, y, r for center and radius. Line 2 gives the second center and radius in the same order.': ':x. y. r. / x. y. r.',
    'Decimals x, y, z, r for center and radius. Line 2 gives the second center and radius in the same order.': ':x. y. z. r. / x. y. z. r.',
    'Decimals x, y, r for center and radius. Line 2 gives the point in 2 dimensions.': ':x. y. r. / x. y.',
    'Decimals x, y, z, r for center and radius. Line 2 gives the point in 3 dimensions.': ':x. y. z. r. / x. y. z.',
    'Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.': ':x. y. x. y. x. y.', T2: ':x. y. x. y. x. y. / x. y.',
    'One integer matrix A.': 'mat', 'One decimal matrix A.': 'matd',
    'One square integer matrix A. Next line gives one region code.': 'sq|code', 'One square decimal matrix A. Next line gives one region code.': 'sqd|code',
    'One square integer matrix A. Next line gives an integer k.': 'sq|rk', 'One square integer matrix A. Next line gives row indices p, q.': 'sq|rpq',
    'One square integer matrix A. Next line gives column indices p, q.': 'sq|cpq',
    'Integer n once, then n rows of A and n rows of B, each with n integers.': 'sq|2',
    'One square integer matrix A.': 'sq', 'One square decimal matrix A.': 'sqd',
}


def is_num(t):
    return re.match(r'^-?\d+(\.\d+)?$', t) is not None


def join(*parts):
    return '\n'.join(parts)


def extra(names, lim, n, cat):
    """The line after an array: the numbers called x, k, l, r, M or d, for an edge case of category cat."""
    out = []
    for name in names.split():
        c = name.rstrip('.')
        lo, hi = lim.get(c, (None, None))
        if c in 'lr':
            v = {'neg': (-10, -2), 'max': (lo, hi), 'min': (lo, lo), 'one': (lo, hi), 'long': (-100, 100)}[cat]['lr'.index(c)]
        elif c == 'd':                  # a position that starts at 0
            v = '{h}' if cat == 'long' else n - 1 if cat == 'max' else 0
        elif lo is None:                # a position: 1 ≤ k ≤ n
            v = '{h}' if cat == 'long' else n if cat == 'max' else 1
        elif lo >= 0:                   # a number of steps
            v = hi if cat in ('max', 'long') else lo if cat == 'min' else 7
        else:
            v = {'neg': -3, 'max': hi, 'min': lo, 'one': lo, 'long': 0.5 if name.endswith('.') else 1}[cat]
        out.append(str(v))
    return ' '.join(out)


def beside(names, lim, vals, cat):
    """The same for the cases about signs (ARRAYS): a position is the third one, where the odd value is, and a value is the
    smallest one of the array, or 0."""
    lows = {c: lim.get(c, (None,))[0] for c in (name.rstrip('.') for name in names.split())}
    third = min(3, len(vals))
    return ' '.join(str({'neg': (-10, -2), 'zero': (-5, 0)}[cat]['lr'.index(c)] if c in 'lr' else third - 1 if c == 'd' else third if lo is None else 3 if lo >= 0 else 0 if cat == 'zero' else min(vals))
                    for c, lo in lows.items())


def after(what, m, n, cat):
    """The line after a matrix of m rows and n columns, for an edge case of category cat. what: rk or ck, a row or a
    column; rpq or cpq, two of them; x, a decimal; mode, B or I."""
    last = '{n}' if cat == 'long' else str(m if what[0] == 'r' else n)
    if what in ('rk', 'ck'):
        return '{h}' if cat == 'long' else last if cat in ('max', 'one') else '2' if cat == 'zero' and last != '1' else '1'
    if what in ('rpq', 'cpq'):
        return {'max': f'{last} 1', 'min': '1 1'}.get(cat, f'1 {last}')
    if what == 'x':
        return {'neg': '-4', 'zero': '0', 'max': '10000', 'min': '-0.01', 'one': '-10000', 'long': '0.5'}[cat]
    if what == 'code':
        return {'neg': 'MU', 'zero': 'ML', 'max': 'M', 'min': 'AL', 'one': 'ALL', 'long': 'AU'}[cat]
    if what == 'mode':
        return {'max': 'B', 'min': 'B'}.get(cat, 'I')
    raise ValueError(what)


ZERO1 = 'Zero, the smallest allowed value'


def edges_for(e, seed):
    """The generated edge cases of an exercise whose input is of a usual kind: [(category, note, input)]."""
    kind, lim, out = KINDS.get(e['input']), limits(e['constraints']), []
    if not kind:
        return out
    if kind == 'n':
        lo, hi = lim['n']
        if lo < 0:
            out.append(('neg', 'Negative number', str(-(abs(lo) // 3 + 1))))
        out += [('max', 'Largest allowed value', str(hi)), ('zero', ZERO1, '0') if lo == 0 else ('min', 'Smallest allowed value', str(lo))]
    elif kind.startswith(':'):
        cut = [part.split() for part in kind[1:].split('/')]      # one list of names for each line
        names = sum(cut, [])
        every = lim.get('v') or lim.get('s') or next(iter(lim.values()))
        rng = [lim.get(c.rstrip('.'), every) for c in names]
        dec = [c.endswith('.') for c in names]
        ordered = '≤ b ≤' in e['constraints'] or '≤ r ≤' in e['constraints']

        def row(f):
            vals = [str(f(i, *rng[i])) for i in range(len(names))]
            return '\n'.join(' '.join(vals.pop(0) for _ in part) for part in cut)
        signed = [r[0] < 0 for r in rng]
        if any(signed):
            some = [-7.5, -3, -12.25, -1, -5.5, -2], [-7, -3, -12, -1, -5, -2]
            out.append(('neg', 'Negative values', row(lambda i, lo, hi: max(lo, some[0 if dec[i] else 1][i % 6]) if signed[i] else min(hi, max(lo, 3)))))
        out += [('max', 'Largest allowed value' + 's' * (len(names) > 1), row(lambda i, lo, hi: hi)),
                ('zero', ZERO1, '0') if rng == [(0, rng[0][1])] else ('min', 'Smallest allowed value' + 's' * (len(names) > 1), row(lambda i, lo, hi: lo))]
        if any(signed) and len(names) > 1 and not ordered:
            out.append(('max', 'Largest and smallest values in turn', row(lambda i, lo, hi: hi if i % 2 == 0 else lo)))
            out.append(('neg', 'Smallest and largest values in turn', row(lambda i, lo, hi: lo if i % 2 == 0 else hi)))
        if any(dec):
            out.append(('min', 'Values very close to zero', row(lambda i, lo, hi: (0.01 if lo <= 0 else lo) if dec[i] else min(hi, max(lo, 2)))))
    elif kind.startswith('poly'):
        n, (lo, hi) = lim['n'][1], lim['aⱼ']
        cases = [('neg', 'Every coefficient is negative', [-2, -5, -1, -7], [-3, -4, -6], 2, -3),
                 ('max', 'Highest degree, largest coefficients', [hi] * (n + 1), [hi] * (n + 1), n, 100),
                 ('min', 'Highest degree, smallest coefficients', [lo] * (n + 1), [hi] * (n + 1), n + 5, -100),
                 ('max', 'Largest and smallest coefficients in turn', [hi if i % 2 == 0 else lo for i in range(n + 1)], [hi, lo, hi], 7, -100),
                 ('one', 'A constant', [lo], [hi], 1, 100),
                 ('one', 'Only the highest power', [1] + [0] * n, [1, -1], 1, -1)]
        for cat, note, p, q, k, x in cases:
            rows = [f"{len(p) - 1} {' '.join(map(str, p))}"]
            rows += {'poly': [], 'poly|q': [f"{len(q) - 1} {' '.join(map(str, q))}"], 'poly|k': [str(k)], 'poly|x': [str(x)]}[kind]
            out.append((cat, note, join(*rows)))
    elif kind.startswith('arr'):
        kind, _, more = kind.partition('|')
        (nlo, nhi), (lo, hi) = lim['n'], lim.get('aᵢ') or lim['v']
        d, up, differ = kind == 'arrd', 'nondecreasing' in e['constraints'], 'All entries differ' in e['constraints']

        def arr(vals, cat):
            if up:
                vals = sorted(vals)
            two = [join(str(len(vals)), ' '.join(str(v) for v in vals))]
            if more == '2':
                vals = [vals[-1]] + vals[1:] + [vals[0]] if not up else vals[1:] + [vals[-1]]
                two.append(join(str(len(vals)), ' '.join(str(v) for v in vals)))
            elif more:
                two.append(extra(more, lim, len(vals), cat))
            return join(*two)
        rows = []
        if lo < 0:
            rows.append(('neg', 'Every value is negative', [-7.5, -3, -12.25, -1, -3] if d else [-7, -3, -12, -1, -3]))
            rows.append(('neg', 'Negative and positive values of the same size', [5, -5, 0, -2.5, 2.5, -5] if d else [5, -5, 0, -2, 2, -5]))
        rows += [('max', 'Every value is the largest allowed', [hi] * 4), ('min', 'Every value is the smallest allowed', [lo] * 3),
                 ('max', 'Largest and smallest values in turn', [hi, lo, hi, lo, hi])]
        if d:
            rows.append(('min', 'Values very close to zero', [0.01, -0.01, 0, 0.02, -0.02] if lo < 0 else [0.01, 0, 0.02]))
        if nlo <= 1:
            rows.append(('one', 'A single value', [lo if lo < 0 else hi]))
        if differ:                    # keep the first of every group of equal values
            rows = [(c, t, list(dict.fromkeys(v))) for c, t, v in rows]
            rows = [r for r in rows if len(r[2]) >= nlo]
        out += [(c, t, arr(v, c)) for c, t, v in rows]
    elif kind.startswith(('mat', 'sq')):
        kind, _, more = kind.partition('|')
        d, sq = kind.endswith('d'), kind.startswith('sq')
        lo, hi = lim['aᵢⱼ']
        nlo = lim['n'][0]

        def mat(rows, cat='neg'):
            head = str(len(rows)) if sq else f'{len(rows)} {len(rows[0])}'
            if more == '2':           # B: the rows of A in the opposite order
                last = [' '.join(str(v) for v in r) for r in rows[::-1]]
            else:
                last = [after(more, len(rows), len(rows[0]), cat)] if more else []
            return join(head, *(' '.join(str(v) for v in r) for r in rows), *last)
        if lo < 0:
            r = [[-4, -9, -2], [-7.5 if d else -7, -1, -8], [-3, -6, -5]]
            out.append(('neg', 'Every value is negative', mat(r if sq else r[:2])))
        two = [[hi, lo, hi], [lo, hi, lo], [hi, hi, lo]]
        out += [('max', 'Every value is the largest allowed', mat([[hi] * 3 for _ in range(3 if sq else 2)], 'max')),
                ('min', 'Every value is the smallest allowed', mat([[lo] * 3 for _ in range(3)] if sq else [[lo] * 2 for _ in range(3)], 'min')),
                ('max', 'Largest and smallest values mixed', mat(two if sq else two[:2], 'max'))]
        if d:
            out.append(('min', 'Values very close to zero', mat([[0.01, -0.01, 0], [0, 0.02, -0.02], [-0.01, 0, 0.01]] if sq else [[0.01, -0.01], [0, 0.02]], 'min')))
        if nlo <= 1:
            out.append(('one', 'A single cell', mat([[lo if lo < 0 else hi]], 'one')))
            if not sq:
                out += [('one', 'A single row', mat([[3, -1, 4, -1, 5]] if lo < 0 else [[3, 1, 4, 1, 5]], 'one')),
                        ('one', 'A single column', mat([[2], [-7], [1], [-8]] if lo < 0 else [[2], [7], [1], [8]], 'one'))]
    return out


# Arrays and matrices for sign_cases: (category, note, values). An even negative number comes after the last 0: a program that
# takes 0 for "nothing found yet" then goes on with that number.
ARRAYS = [('neg', 'One negative value among positive ones', [4, 9, -2, 6]), ('neg', 'One positive value among negative ones', [-4, -9, 2, -6]), ('zero', 'Only zeros', [0, 0, 0, 0]),
          ('zero', 'Zeros and negative values', [0, -3, 0, -4]), ('zero', 'Zeros and positive values', [0, 3, 0, 5]), ('zero', 'A single zero', [0])]
MATRICES = [('neg', 'Negative values, zeros and positive values', [[-4, 7, 0], [0, 3, -2], [5, 0, -8]]), ('zero', 'Only zeros', [[0] * 3] * 3),
            ('zero', 'A row and a column of zeros', [[5, 0, -2], [0, 0, 0], [-3, 0, 4]]), ('zero', 'A single zero', [[0]])]


def sign_cases(e):
    """More cases about negative numbers and zeros: [(category, note, input)]. A rule of the Limits line may forbid one of
    them (the starter code says so, and make() leaves it out)."""
    kind, lim, out = KINDS.get(e['input']), limits(e['constraints']), []
    if not kind or kind[0] == ':':
        return out                                 # single numbers: pairs_for makes these
    if kind == 'n':
        size = re.search(NUM + ' ≤ ∣n∣', e['constraints'])      # 10 ≤ ∣n∣ ≤ 99
        return [] if lim['n'][0] >= 0 else [('neg', 'The negative number closest to zero', f'-{size[1]}'), ('neg', 'A negative number that ends in 0', f'-{2 * number(size[1])}')] if size else [
            ('neg', 'Minus one', '-1'), ('neg', 'A negative number that ends in 0', '-120'), ('zero', 'Zero', '0')]
    kind, _, more = kind.partition('|')
    if kind == 'poly':
        p, zero, gaps = '2 3 -1 4', '0 0', '5 2 0 0 -3 0 0'
        return {'': [('zero', 'The zero polynomial', zero), ('zero', 'Zeros between the coefficients', gaps)],
                'q': [('zero', 'The first polynomial is 0', join(zero, p)), ('zero', 'The second polynomial is 0', join(p, zero)), ('zero', 'Both polynomials are 0', join(zero, zero)),
                      ('zero', 'The two polynomials cancel each other out', join(p, '2 -3 1 -4')), ('zero', 'Two equal polynomials', join(p, p)), ('zero', 'Zeros between the coefficients', join(gaps, '3 -1 0 0 7'))],
                'k': [('zero', 'k is 0', join(gaps, '0')), ('zero', 'The zero polynomial', join(zero, '2')), ('zero', 'Zeros between the coefficients', join(gaps, '3'))],
                'x': [('neg', 'x is negative', join(gaps, '-3')), ('zero', 'x is 0', join(gaps, '0')), ('zero', 'The zero polynomial', join(zero, '-7'))]}[more]
    half = .5 if kind.endswith('d') else 0
    if kind.startswith('arr'):
        lo = (lim.get('aᵢ') or lim['v'])[0]
        for cat, note, vals in ARRAYS:
            if lo > min(vals):
                continue
            vals = [v + (half if v > 0 else -half) if v else 0 for v in vals]
            if 'nondecreasing' in e['constraints']:
                vals = sorted(vals)
            if 'All entries differ' in e['constraints']:
                vals = list(dict.fromkeys(vals))
            one = join(str(len(vals)), ' '.join(map(str, vals)))
            if more == '2':
                two = sorted(vals[1:] + vals[-1:]) if 'nondecreasing' in e['constraints'] else vals[1:] + vals[:1] + vals[-1:]
                out.append((cat, note, join(one, str(len(two)), ' '.join(map(str, two)))))
            else:
                out.append((cat, note, join(one, beside(more, lim, vals, cat)) if more else one))
        some = join('7', '-5 5 0 -2 2 0 -6')
        if more.replace('.', '') == 'l r':
            out += [('zero', 'From a negative number up to 0', join(some, '-5 0')), ('zero', 'From 0 up to a positive number', join(some, '0 5')), ('zero', 'From 0 to 0', join(some, '0 0'))]
        elif more and more != '2':
            *front, last = more.replace('.', '').split()
            lo = 0 if last == 'd' else lim.get(last, (1,))[0]
            out += [('zero', f'{last} is 0', join(some, ' '.join(['4'] * len(front) + ['0'])))] * (lo <= 0) + [('neg', f'{last} is negative', join(some, ' '.join(['4'] * len(front) + ['-3'])))] * (lo < 0)
        return out
    for cat, note, rows in MATRICES:
        if lim['aᵢⱼ'][0] > min(map(min, rows)):
            continue
        sq = kind.startswith('sq')
        rows = [[v + (half if v > 0 else -half) if v else 0 for v in r] for r in (rows if sq else rows[:2])]
        last = [' '.join(map(str, r)) for r in rows[::-1]] if more == '2' else [after(more, len(rows), len(rows[0]), cat)] if more else []
        out.append((cat, note, join(str(len(rows)) if sq else f'{len(rows)} {len(rows[0])}', *(' '.join(map(str, r)) for r in rows), *last)))
    return out


def pairs_for(e, inputs, fits):
    """Cases for an input of several single numbers, until every two of them have had each pair of signs that the limits
    allow: both negative, one 0 and the other positive, … inputs: the cases there are already. fits(input): is it a right one?"""
    kind, lim = KINDS.get(e['input']), limits(e['constraints'])
    if not kind or kind[0] != ':':
        return []
    cut = [part.split() for part in kind[1:].split('/')]
    names = sum(cut, [])
    every = lim.get('v') or lim.get('s') or next(iter(lim.values()))
    rng = [lim.get(c.rstrip('.'), every) for c in names]
    allowed = ['-' * (lo < 0) + '0' * (lo <= 0 <= hi) + '+' * (hi > 0) for lo, hi in rng]
    k, often, at = len(names), Counter(names), Counter()
    label = []
    for c in names:
        at[c] += 1
        label.append(c.rstrip('.') + ('₀₁₂₃₄'[at[c]] if often[c] > 1 else ''))

    def got(s):
        return {(i, j, s[i], s[j]) for i in range(k) for j in range(i, k)}

    def text(s, turn):
        size = [[3, 4, 7, 2, 5, 9, 6, 8], [2.5, 4, 1.25, 7.5, 3, 0.5, 6.75, 8]]
        vals = []
        for i, (c, (lo, hi)) in enumerate(zip(s, rng)):
            v = size[names[i].endswith('.')][(i + 3 * turn) % 8]
            vals.append(0 if c == '0' else min(hi, max(v, lo)) if c == '+' else max(lo, -v))
        if turn % 2 and k == 2 and s[0] == s[1]:
            vals.sort()                            # for a rule such as a ≤ b
        vals = [str(v) for v in vals]
        return join(*(' '.join(vals.pop(0) for _ in part) for part in cut))
    need = {(i, j, a, b) for i in range(k) for j in range(i, k) for a in allowed[i] for b in allowed[j] if i != j or a == b}
    for inp in inputs:
        v = [float(t) for t in inp.split()]
        if len(v) == k:
            need -= got(['0' if t == 0 else '-' if t < 0 else '+' for t in v])
    out, left = [], {s: got(s) for s in product(*allowed)}
    while need and left:
        best = max(left, key=lambda s: len(need & left[s]))
        gain = need & left.pop(best)
        if not gain:
            break
        inp = next((t for t in (text(best, len(out) + more) for more in range(4)) if fits(t)), None)
        if inp is None:
            continue
        need -= gain
        said = [(label[i], best[i]) for i in range(k) if len(allowed[i]) > 1]
        note = ', '.join(f"{a} {'>' if b == '+' else '<' if b == '-' else '='} 0" for a, b in said) if len(said) < 5 else 'Signs: ' + ' '.join(b.replace('-', '−') for _, b in said)
        out.append(('zero' if '0' in best else 'neg' if '-' in best else 'other', note, inp))
    return out


def signs_missing(e, tests):
    """The signs that the tests leave out, for the usual kinds of input. Every number of an input must have been negative, 0
    and positive: in a right case, or in a wrong one where the limits do not allow it."""
    kind, seen, may = KINDS.get(e['input']), set(), {}
    for t in tests if kind else []:
        if '⟦' in t['i'] or 'e' in t and t['c'] != 'out':
            continue
        words = t['i'].split()
        what = spots(kind, words)[:1 if words[0][0] in '-0' and kind[:2] == 'sq' else None]   # no entries follow a negative size
        lim = {} if 'e' in t else ranges(e['constraints'], {name: int(w) for (name, _), w in reversed(list(zip(what, words))) if name in ('n', 'm')})
        for i, ((name, _), w) in enumerate(zip(what, words)):
            if not is_num(w):
                continue
            key = name + (f' (number {i + 1})' if kind[0] == ':' else '')
            seen.add((key, 'e' in t, (float(w) > 0) - (float(w) < 0)))
            if lim and key not in may:
                size = lim.get(f'∣{name}∣')
                lo, hi, past = lim.get(name) or size or lim.get('v') or lim['s']
                never0 = past or size or name in 'qv' and re.search('≠ 0|must be nonzero', e['constraints'])
                may[key] = {v for v in (-1, 0, 1) if (-hi if size else lo) <= v * max(1, abs(lo)) and v <= hi and (v or lo <= 0 <= hi and not never0)}
    return [f"no {'right' if v in ok else 'wrong'} case where {key} is {('0', 'positive', 'negative')[v]}" for key, ok in may.items() for v in (-1, 0, 1) if (key, v not in ok, v) not in seen]


def big_for(e, seed):
    """The recipe for inputs of any size: {'tpl': text with {n}, 'max': the largest n}.
    {nn} is n * n, {2n} is 2 * n, {h} is half of n, rounded up, {hh} is {h} * {h}, {h-} and {hh-} are one less."""
    kind, lim = KINDS.get(e['input']), limits(e['constraints'])
    if kind and kind.startswith('arr'):
        kind, _, more = kind.partition('|')
        (_, nhi), (lo, hi) = lim['n'], lim.get('aᵢ') or lim['v']
        opt = 's' * ('nondecreasing' in e['constraints']) + 'u' * ('All entries differ' in e['constraints'])

        def many(sd):
            return f'{{n}}\n⟦{"d" if kind == "arrd" else "i"},{{n}},{lo},{hi},{sd}{",0," + opt if opt else ""}⟧'
        tpl = many(seed) + ('\n' + many(seed + 1000) if more == '2' else '\n' + extra(more, lim, 0, 'long') if more else '')
        return {'tpl': tpl, 'max': nhi}
    if kind and kind.startswith(('mat', 'sq')):
        kind, _, more = kind.partition('|')
        lo, hi = lim['aᵢⱼ']
        nhi = lim['n'][1]
        head = '{n}' if kind.startswith('sq') else '{n} {n}'
        return {'tpl': f'{head}\n⟦{"d" if kind.endswith("d") else "i"},{{nn}},{lo},{hi},{seed},{{n}}⟧' + (f'\n⟦i,{{nn}},{lo},{hi},{seed + 1000},{{n}}⟧' if more == '2' else '\n' + after(more, 0, 0, 'long') if more else ''), 'max': nhi}
    if kind == 'n':
        return {'tpl': '{n}', 'max': lim['n'][1], 'plain': 1}
    if kind == ':x n':
        return {'tpl': f"{lim['x'][1]} {{n}}", 'max': lim['n'][1], 'plain': 1}
    return None


def fill(tpl, n):
    h = (n + 1) // 2
    return tpl.replace('{nn}', str(n * n)).replace('{2n}', str(2 * n)).replace('{n}', str(n)).replace('{hh-}', str(h * h - 1)).replace('{hh}', str(h * h)).replace('{h-}', str(h - 1)).replace('{h}', str(h))


def bad_for(e, base, seed):
    """Two inputs with text in the place of a number."""
    toks = [t for ln in base.split('\n') for t in ln.split()]
    dec = 'ecimal' in e['input']
    words = (BAD_DEC if dec else BAD_INT)[seed % 6]
    spots = [i for i, t in enumerate(toks) if is_num(t)]
    if not spots:
        return []

    def put(k, w):
        i, out = -1, []
        for ln in base.split('\n'):
            row = []
            for t in ln.split():
                i += 1
                row.append(w if i == k else t)
            out.append(' '.join(row))
        return '\n'.join(out)
    first = spots[-1]
    second = spots[-1] if len(spots) < 3 else spots[len(spots) // 2]
    return [('Text where a number should be', put(first, words[0])),
            ('Almost a number', put(second, words[1]))]


def layouts_for(base):
    """The same input laid out differently: on one line, and with one value on each line."""
    lines = [ln.split() for ln in base.split('\n')]
    toks = [t for ln in lines for t in ln]
    if len(toks) < 2:
        return [('Spaces around the number and blank lines after it', f'   {toks[0]}   \n\n')] if toks else []
    out = []
    if sum(1 for ln in lines if ln) > 1:
        out.append(('Everything on one line', ' '.join(toks)))
    if any(len(ln) > 1 for ln in lines):
        out.append(('One value on each line', '\n'.join(toks)))
    if len(out) < 2:
        out.append(('Extra spaces and blank lines', '\n' + '\n\n'.join('   '.join(ln) for ln in lines) + '\n'))
    return out


# ===================== Everything together =====================
def slug(s):
    s = s.lower().translate(SUP).replace('∣', '').replace("'", '').replace('’', '')
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')


EXS = []          # the exercises of the file, in each process


def prepare(want):
    """Read the file and the units (all, or only those in want), and work in a new folder: some solutions write files."""
    units, exs = parse()
    for u in units:
        if (not want or u['n'] in want) and os.path.exists(os.path.join(HERE, f"ex_{u['n']:02d}.py")):
            importlib.import_module(f"ex_{u['n']:02d}")
    EXS[:] = exs
    os.chdir(tempfile.mkdtemp(prefix='ex_gen_'))
    return units


def make(at):
    """Everything about exercise number `at` of the file, for ex.json, and the problems found: (exercise, problems)."""
    e, problems = EXS[at], []
    r, seed = REG[e['id']], 1 + at
    real = r['real'] if r['real'] is not None else 'ecimal' in e['input'] or any(re.search(r'(?<![\w.:/])-?\d+\.\d+(?![\w.:/])', c[2]) for c in e['cases'])
    real = r['tol'] if real else 0
    read = r['read'] if r['read'] is not None else READ.get(e['input'])
    if read is None:
        return None, [f"{e['id']}: no reading code for the input {e['input']!r}"]
    read, start = (c and guard(c, e['constraints']) for c in (read, r['start']))
    progs = [program(guard(s['c'], e['constraints'], False), read, r['text']) for s in r['sols']]
    codes = [compile(p, f"{e['id']}#{i + 1}", 'exec') for i, p in enumerate(progs)]
    first = program('', start or read, r['text']).rstrip('\n') + '\n'
    starter = compile(first, f"{e['id']}#start", 'exec')
    check = CHECKS.get(r['check'])
    name = f"{e['id']} {e['title']}"

    def right(inp, got, want_out):
        return check(inp, got, want_out) if check else same(got, want_out, real, r['text'])
    tests, seen = [], {}

    def add(cat, note, inp, want_out=None):
        bad = cat in WRONG_CATS
        if inp in seen:                       # the file has this case already: say what it checks
            if cat and 'c' not in seen[inp]:
                seen[inp]['c'] = cat
            return
        whole = expand(inp)
        whole += '\n' if whole else ''
        where = f'{note}: {inp[:120]!r}'
        st = run(starter, whole)[0]
        if (st == 'ok') == bad and not (bad and r['own']):
            problems.append(f"{name}, starter code, {where} {'should stop with an error' if bad else 'stopped with ' + st}")
        res = [run(c, whole) for c in codes]
        for i, (st, got) in enumerate(res):
            if bad:
                if st == 'ok':
                    problems.append(f'{name}, solution {i + 1}, {where} should stop with an error, but prints {got[:80]!r}')
            elif st != 'ok':
                problems.append(f'{name}, solution {i + 1}, {where} stopped with {st}')
            elif re.search(r'(?<![A-Za-z])(inf|nan)(?![A-Za-z])', got):
                problems.append(f'{name}, solution {i + 1}, {where} printed a number that is too large')
            elif not right(inp, got, want_out if want_out is not None else res[0][1]):
                problems.append(f'{name}, solution {i + 1}, {where} printed {got[:200]!r}, not {(want_out if want_out is not None else res[0][1])[:200]!r}')
        exp = want_out if want_out is not None else tidy(res[0][1], real)
        seen[inp] = {'i': inp, 'o': '' if bad else exp, 'n': note, **({'c': cat} if cat else {}), **({'e': 1} if bad else {})}
        tests.append(seen[inp])
    for note, inp, exp in e['cases']:
        add('', note, inp, exp)
    nfile = len(tests)
    base = max((c[1] for c in e['cases'][:4]), key=lambda s: (min(len(s.split()), 12), -len(s)))
    if r['auto'] and not r['text']:
        for cat, note, inp in edges_for(e, seed):
            add(cat, note, inp)
    for ed in r['edges']:
        add(*(ed if len(ed) == 3 else ('', *ed)))
    if not r['text']:                             # negative numbers and zeros, if the problem allows them
        def fits(inp):
            return run(starter, inp + '\n')[0] == 'ok'
        for cat, note, inp in sign_cases(e):
            if fits(inp):
                add(cat, note, inp)
        for cat, note, inp in pairs_for(e, [t['i'] for t in tests if '⟦' not in t['i']], fits):
            add(cat, note, inp)
    if r['layout'] is AUTO and not r['text']:
        for note, inp in layouts_for(base):
            add('layout', note, inp)
    # wrong inputs, and right ones that look odd
    kind = KINDS.get(e['input'])
    wrong = r['wrong'] if r['wrong'] is not AUTO else WRONG.get(e['input']) or (wrong_for(kind, e['constraints'], base, seed) + [('odd', ODD, odd(kind, base))] if kind else None)
    if wrong is None:
        problems.append(f"{e['id']}: no wrong inputs for the input {e['input']!r}")
    bads = bad_for(e, base, seed) if r['bad'] is AUTO and not r['text'] else [] if r['bad'] is AUTO else r['bad']
    for test in sorted([w if len(w) == 3 else ('bad', *w) for w in bads] + (wrong or []), key=lambda w: CATS.index(w[0])):
        add(*test)
    problems += [f'{name}: {says}' for says in signs_missing(e, tests)]
    big = (big_for(e, seed) if not r['text'] else None) if r['big'] is AUTO else r['big'] or None
    if big and not big.get('plain'):
        n = min(big['max'], big.get('try', 2000))
        inp = expand(fill(big['tpl'], n))
        res = [run(c, inp + '\n') for c in codes]
        for i, (st, got) in enumerate(res):
            if st != 'ok' or not right(inp, got, res[0][1]) or re.search(r'(?<![A-Za-z])(inf|nan)(?![A-Za-z])', got):
                problems.append(f"{name}, solution {i + 1} on a long input: {st}, {got[:100]!r} not {res[0][1][:100]!r}")
    math = small = None
    try:
        math, small = ex_tex.formula(e, lambda v: run(codes[0], (f"{v['x']} " if 'x' in v else '') + f"{v['n']}\n")[1])
    except (AssertionError, ArithmeticError, KeyError, ValueError) as x:
        problems.append(f"{name}: the formula {e['math']}: {x!r}")
    return {'id': e['id'], 't': e['title'], 'slug': slug(e['title']), 'u': e['unit'], 'd': r['diff'], 'tp': r['topics'],
            'text': e['text'], 'math': math, 'small': small, 'in': e['input'], 'out': e['output'], 'lim': e['constraints'],
            'real': real, 'txt': r['text'], 'check': r['check'], 'tests': tests, 'nfile': nfile, 'big': big,
            'start': first, 'own': r['own'], 'sols': [dict(s, c=p) for s, p in zip(r['sols'], progs)]}, problems


def main():
    want = [int(a) for a in sys.argv[1:] if a.isdigit()]
    home, rooms = os.getcwd(), tempfile.gettempdir()
    old = {f for f in os.listdir(rooms) if f.startswith('ex_gen_')}
    units = prepare(want)
    todo = [k for k, e in enumerate(EXS) if not want or e['unit'] in want]
    missing = [EXS[k]['id'] for k in todo if EXS[k]['id'] not in REG]
    todo = [k for k in todo if EXS[k]['id'] in REG]
    with ProcessPoolExecutor(max(1, min(8, (os.cpu_count() or 2) - 3)), initializer=prepare, initargs=(want,)) as pool:
        made = list(pool.map(make, todo, chunksize=4))
    os.chdir(home)
    for f in os.listdir(rooms):                          # the folders these processes worked in
        if f.startswith('ex_gen_') and f not in old:
            shutil.rmtree(os.path.join(rooms, f), ignore_errors=True)
    out, problems, kinds = [x for x, _ in made if x], [p for _, ps in made for p in ps], {}
    for x in out:
        for k, tc in enumerate(x['tests']):
            kind = tc.get('c') or ('file' if k < x['nfile'] else 'other')
            kinds[kind] = kinds.get(kind, 0) + 1
    print(f"{len(out)} exercises, {sum(len(x['sols']) for x in out)} solutions, {sum(kinds.values())} cases ({sum(len(x['tests']) - x['nfile'] for x in out)} added)")
    print('  '.join(f'{k} {v}' for k, v in sorted(kinds.items(), key=lambda kv: -kv[1])))
    if missing:
        print(f'{len(missing)} without a solution: {" ".join(missing[:30])}{" …" if len(missing) > 30 else ""}')
    for p in problems[:40]:
        print('PROBLEM', p)
    print(f'{len(problems)} problems')
    if want or missing or problems:
        if '--write' not in sys.argv:
            return 1 if problems else 0
    json.dump({'units': units, 'ex': out, 'topics': ex_core.TOPICS}, open(os.path.join(HERE, 'ex.json'), 'w', encoding='utf-8', newline='\n'),
              ensure_ascii=False, separators=(',', ':'))
    print('wrote ex.json')
    return 1 if problems else 0


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    sys.exit(main())
