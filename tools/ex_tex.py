"""The formulas of the practice problems: the small subset of LaTeX that Exercises.md uses, as MathML for the page and as
numbers for the check. check(e, answer) makes sure that a formula written out term by term in ex_math.py says the same as
the summation in the file, and that the example for a small n gives what the reference solution prints."""
import re
from fractions import Fraction
from math import comb, factorial

import ex_math

SIGNS = {'\\cdot': '·', '\\lt': '<', '\\gt': '>', '\\le': '≤', '\\ge': '≥', '-': '−'}
SPACES = {'\\quad': '1em', '\\qquad': '2em'}


# ---------- LaTeX -> a tree of tuples ----------
def parse(tex):
    toks = re.findall(r'\\[a-zA-Z]+|\\\\|\d+|\S', tex)
    row, rest = parse_row(toks, ())
    assert not rest, (tex, rest)
    return row


def group(toks):
    if toks[0] == '{':
        row, toks = parse_row(toks[1:], ('}',))
        return row, toks[1:]
    return parse_atom(toks)


def parse_atom(toks):
    t, toks = toks[0], toks[1:]
    if t == '{':
        return group([t] + toks)
    if t in ('\\frac', '\\binom'):
        a, toks = group(toks)
        b, toks = group(toks)
        return (t[1:], a, b), toks
    if t == '\\sqrt':
        index = None
        if toks[0] == '[':
            index, toks = parse_row(toks[1:], (']',))
            toks = toks[1:]
        a, toks = group(toks)
        return ('sqrt', a, index), toks
    if t == '(':
        a, toks = parse_row(toks, (')',))
        return ('paren', a), toks[1:]
    if t == '\\lvert':
        a, toks = parse_row(toks, ('\\rvert',))
        return ('abs', a), toks[1:]
    if t == '\\begin':
        assert toks[:7] == list('{cases}'), toks[:7]
        toks, rows = toks[7:], [[]]
        while True:
            a, toks = parse_row(toks, ('&', '\\\\', '\\end'))
            rows[-1].append(a)
            end, toks = toks[0], toks[1:]
            if end == '\\end':
                return ('cases', rows), toks[7:]
            if end == '\\\\':
                rows.append([])
    if t in ('\\sum', '\\prod'):
        return ('big', t[1:]), toks
    if t == '\\cdots':
        return ('dots',), toks
    if t in SPACES:
        return ('space', SPACES[t]), toks
    if t.isdigit():
        return ('num', int(t)), toks
    if t.isalpha():
        return ('id', t), toks
    assert not t.startswith('\\') or t in SIGNS, f'{t} is not in the subset'
    return ('op', SIGNS.get(t, t)), toks


def parse_row(toks, ends):
    out = []
    while toks and toks[0] not in ends:
        a, toks = parse_atom(toks)
        sub = sup = None
        while toks and toks[0] in ('_', '^'):
            if toks[0] == '_':
                sub, toks = group(toks[1:])
            else:
                sup, toks = group(toks[1:])
        if sub or sup:
            a = ('script', a, sub, sup)
        out.append(a)
    return ('row', out), toks


# ---------- The tree -> MathML ----------
def ml(t):
    k = t[0]
    if k == 'row':
        out, prev = [], None
        for x in t[1]:
            sign = x[0] == 'op' and x[1] in '+−'
            # a sign at the beginning, or after another sign or relation, belongs to the number behind it
            out.append(f'<mo form="prefix" lspace="0" rspace="0">{x[1]}</mo>' if sign and (prev is None or prev[0] == 'op' and prev[1] != '!') else ml(x))
            prev = x
        return out[0] if len(out) == 1 else '<mrow>' + ''.join(out) + '</mrow>'
    if k == 'num':
        return f'<mn>{t[1]}</mn>'
    if k == 'dec':
        return f'<mn>{t[1]}</mn>'
    if k == 'id':
        return f'<mi>{t[1]}</mi>'
    if k == 'op':
        s = {'<': '&lt;', '>': '&gt;'}.get(t[1], t[1])
        return '<mo lspace="0" rspace="0">!</mo>' if s == '!' else f'<mo>{s}</mo>'
    if k == 'dots':
        return '<mi>⋯</mi>'
    if k == 'space':
        return f'<mspace width="{t[1]}"></mspace>'
    if k == 'frac':
        return f'<mfrac>{ml(t[1])}{ml(t[2])}</mfrac>'
    if k == 'sqrt':
        return f'<mroot>{ml(t[1])}{ml(t[2])}</mroot>' if t[2] else f'<msqrt>{ml(t[1])}</msqrt>'
    if k == 'paren':
        return f'<mrow><mo stretchy="false">(</mo>{ml(t[1])}<mo stretchy="false">)</mo></mrow>'
    if k == 'abs':
        return f'<mrow><mo stretchy="false">|</mo>{ml(t[1])}<mo stretchy="false">|</mo></mrow>'
    if k == 'script':
        a, sub, sup = t[1:]
        if sub and sup:
            return f'<msubsup>{ml(a)}{ml(sub)}{ml(sup)}</msubsup>'
        return f'<msub>{ml(a)}{ml(sub)}</msub>' if sub else f'<msup>{ml(a)}{ml(sup)}</msup>'
    if k == 'cases':
        rows = ''.join('<mtr>' + ''.join(f'<mtd>{ml(c)}</mtd>' for c in r) + '</mtr>' for r in t[1])
        return f'<mrow><mo>{{</mo><mtable columnalign="left">{rows}</mtable></mrow>'
    raise ValueError(k)


def mathml(tree):
    """The formula as an element of its own, on its own line."""
    if isinstance(tree, str):
        tree = parse(tree)
    s = ml(tree)
    assert '∑' not in s and 'sum' not in s
    return f'<math display="block">{s}</math>'


# ---------- The value of a tree ----------
def terms(row):
    """A row as its terms: [(sign, [factors])], with 'dots' in the place of the terms that are left out."""
    out, sign, cur = [], 1, []
    for x in row[1]:
        if x[0] == 'op' and x[1] in '+−':
            if cur:
                out.append((sign, cur))
            sign, cur = 1 if x[1] == '+' else -1, []
        elif x[0] == 'dots':
            if cur:                       # v_1 · v_2 ⋯ v_k: a product
                cur.append(x)
            else:
                out.append('dots')
                sign = 1
        else:
            cur.append(x)
    if cur:
        out.append((sign, cur))
    return out


def product(factors, env, under):
    v, i = Fraction(1), 0
    if any(x[0] == 'dots' for x in factors):           # v_1 · v_2 ⋯ v_k
        at = next(i for i, x in enumerate(factors) if x[0] == 'dots')
        val = [value(x, env, under) for x in factors if x[0] not in ('dots', 'op')]
        k = sum(1 for x in factors[:at] if x[0] not in ('dots', 'op'))
        T = env['T']
        assert val[:k] == T[:k] and val[k:] == T[-(len(val) - k):], 'the factors differ'
        for t in T:
            v *= t
        return v
    while i < len(factors):
        x = factors[i]
        i += 1
        if x == ('op', '·'):
            continue
        if x[0] == 'script' and x[1][0] == 'big':       # a sum takes everything behind it
            return v * series(x, factors[i:], env)
        w = value(x, env, under)
        while i < len(factors) and factors[i] == ('op', '!'):
            w = Fraction(factorial(int(w)))
            i += 1
        v *= w
    return v


def series(big, rest, env):
    """Work out a summation or a product; leave its terms in env['T']."""
    _, (_, kind), sub, sup = big
    names = [x for x in sub[1] if x[0] == 'id']
    if any(x == ('op', '<') for x in sub[1]):           # 1 ≤ i < j ≤ n
        n = int(env['n'])
        pairs = [{'i': Fraction(i), 'j': Fraction(j)} for i in range(1, n + 1) for j in range(i + 1, n + 1)]
    else:                                               # k = 1
        name, start = names[0][1], value(('row', sub[1][2:]), env)
        pairs = [{name: Fraction(k)} for k in range(int(start), int(value(sup, env)) + 1)]
    rest = [x for x in rest]
    while rest and rest[-1][0] in ('space', 'paren') and len(rest) > 1 and any(y == ('op', '≥') for y in (rest[-1][1][1] if rest[-1][0] == 'paren' else [('op', '≥')])):
        rest.pop()                                      # "(k ≥ 1)" at the end is a remark
    T = [value(('row', rest), {**env, **p}) for p in pairs]
    env['T'] = T
    v = Fraction(1 if kind == 'prod' else 0)
    for t in T:
        v = v * t if kind == 'prod' else v + t
    return v


def value(t, env, under=False):
    """under: inside a denominator, where 1 + 2 + ⋯ + k is meant as it stands."""
    k = t[0]
    if k == 'num':
        return Fraction(t[1])
    if k == 'id':
        return Fraction(env[t[1]])
    if k == 'paren':
        return value(t[1], env, under)
    if k == 'abs':
        return abs(value(t[1], env, under))
    if k == 'frac':
        return value(t[1], env) / value(t[2], env, True)
    if k == 'binom':
        return Fraction(comb(int(value(t[1], env)), int(value(t[2], env))))
    if k == 'sqrt':
        return float(value(t[1], env)) ** (1 / float(value(t[2], env) if t[2] else 2))
    if k == 'script':
        a, sub, sup = t[1:]
        v = env[a[1]](int(value(sub, env))) if sub else value(a, env, under)
        return v ** int(value(sup, env)) if sup else v
    if k == 'row':
        ts = terms(t)
        if 'dots' not in ts:
            return sum((s * product(f, env, under) for s, f in ts), Fraction(0))
        at = ts.index('dots')
        val = [x if x == 'dots' else x[0] * product(x[1], env, under) for x in ts]
        head, tail = val[:at], val[at + 1:]
        if under:                                       # 1 + 2 + ⋯ + k
            assert head == [1, 2] or head == [1, 2, 3], head
            return Fraction(sum(range(1, int(tail[-1]) + 1)))
        T = env['T']
        if head != env.get('H', []) + T[:len(head) - len(env.get('H', []))]:
            T = T[::-1]                                 # a polynomial begins with its highest power
        T = env.get('H', []) + T
        assert head == T[:len(head)] and tail == T[-len(tail):], f'the terms differ: {head} … {tail} and {T}'
        return sum(T, Fraction(0))
    raise ValueError(k)


def sides(tex):
    """A formula cut at its first relation sign: the left side, the sign, the right side without remarks."""
    row = parse(tex)[1]
    at = next(i for i, x in enumerate(row) if x[0] == 'op' and x[1] in '=<>≤≥')
    right = row[at + 1:]
    cut = next((i for i, x in enumerate(right) if x[0] == 'space'), len(right))
    return ('row', row[:at]), row[at][1], ('row', right[:cut])


def has_big(t):
    return isinstance(t, tuple) and (t[:1] == ('big',) or any(has_big(x) for x in t)) or isinstance(t, list) and any(has_big(x) for x in t)


def same_formula(theirs, ours):
    """Do both formulas say the same? Compared for several n and x, and term by term around the dots."""
    a, b = sides(theirs), sides(ours)
    assert a[1] == b[1], 'the relation signs differ'
    v = lambda j: Fraction(j * j + 3, 7)                # any numbers do for v_1, v_2, … and a_0, a_1, …
    for n in (6, 9):
        for x in (Fraction(2), Fraction(-3), Fraction(1, 2)):
            for p, q in ((a[0], b[0]), (a[2], b[2])):
                if not has_big(p):
                    assert p == q, 'a side without a summation changed'
                    continue
                env = {'n': n, 'k': n, 'x': x, 'v': v, 'a': v, 'X': v, 'T': None}
                first = terms(p)[0]
                if len(terms(p)) > 1 and not has_big(first[1]):         # 1 + (a summation)
                    env['H'] = [first[0] * product(first[1], env, False)]
                left = value(p, env)
                right = value(q, env)
                assert abs(left - right) <= 1e-12 * abs(left), f'{left} and {right} for n = {n}, x = {x}'


# ---------- An example for a small n ----------
def spelled(tex, n):
    """S_n as a summation -> its terms for this n, as LaTeX: S_3 = 1 + \\frac{1}{2} + \\frac{1}{3}."""
    left, _, right = sides(tex)
    ts, out = terms(right), []

    def number(v):
        return str(v.numerator) if v.denominator == 1 else rf'\frac{{{v.numerator}}}{{{v.denominator}}}'

    def one(factors, env):
        """A term: (its number, its power of x)."""
        c, power = Fraction(1), 0
        for f in factors:
            if f[0] == 'frac':
                top = f[1][1] if f[1][0] == 'row' else [f[1]]
                c2, p2 = one(top, env) if has_x(f[1]) else (value(f[1], env), 0)
                c, power = c * c2 / value(f[2], env, True), power + p2
            elif f == ('id', 'x'):
                power += 1
            elif f[0] == 'script' and f[1] == ('id', 'x'):
                power += int(value(f[3], env))
            else:
                j = factors.index(f)
                if f == ('op', '!'):
                    continue
                c *= product([f] + ([factors[j + 1]] if j + 1 < len(factors) and factors[j + 1] == ('op', '!') else []), env, False)
        return c, power
    for sign, factors in ts:
        if has_big(factors):
            assert factors[0][0] == 'script'
            sub, sup = factors[0][2], factors[0][3]
            name = sub[1][0][1]
            for k in range(int(value(('row', sub[1][2:]), {})), int(value(sup, {'n': n})) + 1):
                out.append(one(factors[1:], {'n': n, name: k}))
        else:
            c, p = one(factors, {'n': n})
            out.append((sign * c, p))
    s = ''
    for c, p in out:
        x = '' if p == 0 else 'x' if p == 1 else f'x^{{{p}}}'
        top, bot = abs(c).numerator, abs(c).denominator
        if not x:
            body = number(abs(c))
        elif bot == 1:
            body = (str(top) if top != 1 else '') + x
        else:
            body = rf'\frac{{{str(top) if top != 1 else ""}{x}}}{{{bot}}}'
        s += (' - ' if c < 0 else ' + ') + body if s else ('-' if c < 0 else '') + body
    name = 'S_%d(x)' % n if has_x(right) else 'S_%d' % n
    return f'{name} = {s}'


def has_x(t):
    return t == ('id', 'x') or isinstance(t, (tuple, list)) and any(has_x(x) for x in t if isinstance(x, (tuple, list)))


def calc(t, env):
    """The value of an example as a float: roots and fractions, without dots."""
    return float(value(t, env))


def formula(e, answer):
    """(the MathML of the exercise's formula, the MathML of an example or None). answer(input) runs the reference solution."""
    tex = e['math']
    if not tex:
        assert e['id'] not in ex_math.F and e['id'] not in ex_math.SMALL, 'the file has no formula here'
        return None, None
    ours = ex_math.F.get(e['id'])
    if '\\sum' in tex or '\\prod' in tex:
        assert ours, 'this summation is not written out in ex_math.py'
        same_formula(tex, ours)
    else:
        assert not ours, 'the file has no summation here'
        ours = tex
    small = ex_math.SMALL.get(e['id'])
    n = 3
    if not small and '\\sum' in tex and re.match(r'S_n', tex):
        small = spelled(tex, n)
    if not small:
        return mathml(ours), None
    n = int(re.match(r'[A-Z]_(\d+)', small).group(1))
    row = parse(small)
    right = sides(small)[2]
    if has_x(right):
        for x in (2, 3, 5):
            got = float(answer({'x': x, 'n': n}))
            assert abs(got - calc(right, {'x': x})) <= 1e-6 * max(1, abs(got)), (small, x, got)
        return mathml(ours), mathml(row)
    got, want = float(answer({'n': n})), calc(right, {})
    assert abs(got - want) <= 1e-6 * max(1, abs(want)), (small, got, want)
    plain = not any(c in small for c in '+-') or re.fullmatch(r'S_\d = \d+', small)
    if not plain:                                       # … = 1.833333
        shown = f'{want:.6f}'.rstrip('0').rstrip('.')
        exact = abs(float(shown) - want) < 1e-12
        row = ('row', row[1] + [('op', '=' if exact else '≈'), ('dec', shown)])
    return mathml(ours), mathml(row)
