"""Unit 08. Data types, algebra and geometry."""
from ex_core import READ, S, like, split_imports

FIXED = 'A fixed number of operations, whatever the numbers are.'
EXACT = ' Fraction reads 0.1 as exactly one tenth. A float cannot hold it exactly, so comparing floats could give the wrong answer.'
PT, SP, CI, BA, TRI = 'x, y', 'x, y, z', 'x, y, r', 'x, y, z, r', 'x1, y1, x2, y2, x3, y3'


def one(xid, topics, title, body, why=FIXED, diff='E', time='O(1)', space='O(1)', **kw):
    S(xid, diff, topics, (title, body, time, space, why), **kw)


# ---------- Records ----------
def cls(name, fields, more=''):
    names = fields.split(', ')
    return f"class {name}:\n    def __init__(self, {fields}):\n" + ''.join(f'        self.{f} = {f}\n' for f in names) + more


def fields_of(var, fields):
    return ', '.join(f'{var}.{f}' for f in fields.split(', '))


REC = 'Making the object and printing it take one step for each field.'


def define(xid, name, var, fields, kind, topics='recd', **kw):
    """Define a type and print its fields: a class, or a dataclass."""
    names = fields.split(', ')
    S(xid, 'E', topics, [
        ('A class with __init__', f'{cls(name, fields)}\n\n{var} = {name}({fields})\nprint({fields_of(var, fields)})\n', 'O(1)', 'O(1)', REC),
        ('A dataclass', f'from dataclasses import dataclass\n\n\n@dataclass                   # writes __init__ from the fields below\nclass {name}:\n'
         + ''.join(f'    {f}: {kind}\n' for f in names) + f'\n\n{var} = {name}({fields})\nprint({fields_of(var, fields)})\n', 'O(1)', 'O(1)', REC)], **kw)


def reads(xid, name, var, fields, line, topics='recd', **kw):
    """The type reads itself from the words of the input."""
    imps, code = split_imports(READ[line].replace('data[', 'words['))
    more = '\n    @classmethod\n    def read(cls, words):    # check the words of the input and make the object from them\n'
    more += ''.join(f'        {ln}\n' for ln in code.strip('\n').split('\n') + ['?rule', f'return cls({fields})'])
    one(xid, topics, 'A class that reads itself', '\n'.join(imps) + '\n\n\n' * bool(imps) + f'{cls(name, fields, more)}\n\n{var} = {name}.read(data)\nprint({fields_of(var, fields)})\n', REC, read='', start=READ[line], **kw)


SHOW = '''def show(v):                 # 2.0 -> 2, but 1.5 -> 1.5
    return str(int(v)) if v == int(v) else str(v)


'''


def writes(xid, name, fields, out, topics='recd', show=True, **kw):
    """The type knows how to write itself."""
    more = f'\n    def __str__(self):       # what print shows\n        return f"{out}"\n'
    one(xid, topics, 'A class with __str__', f"{SHOW if show else ''}{cls(name, fields, more)}\n\nprint({name}({fields}))\n", REC, **kw)


def point(names):
    return '(' + ', '.join('{show(self.' + n + ')}' for n in names.split()) + ')'


define('475', 'Fraction', 'f', 'p, q', 'int', 'recd,frac')
define('476', 'MixedNumber', 'number', 'w, p, q', 'int', 'recd,frac')
define('477', 'Point', 'point', PT, 'float', 'recd,geo')
define('478', 'Point', 'point', SP, 'float', 'recd,geo')
define('479', 'Monomial', 'term', 'a, n', 'int', 'recd,poly')
one('480', 'recd,poly', 'A class with a list', '''
class Polynomial:
    def __init__(self, degree, coefficients):
        self.degree = degree
        self.coefficients = coefficients   # from the highest power down to the constant


poly = Polynomial(n, p)
print(poly.degree, *poly.coefficients)
''', 'Reading and printing take one step for each of the n + 1 coefficients. The list holds them all.', time='O(n)', space='O(n)')
define('481', 'Date', 'day', 'd, m, y', 'int', 'recd,date')
define('482', 'Line', 'line', 'a, b, c', 'float', 'recd,geo')
define('483', 'Circle', 'circle', CI, 'float', 'recd,geo')
one('484', 'geo,math', 'Use the two formulas', 'import math\n\nprint(math.pi * r * r, 2 * math.pi * r)   # the center does not matter\n')
TRIS = [('neg', 'Every coordinate is negative', '-7.5 -3 -12.25 -1 -5.5 -2'), ('max', 'Coordinates at the limits', '1000 1000 -1000 1000 1000 -1000'),
        ('min', 'A very small triangle', '0 0 0.01 0 0 0.02')]


def tri(*xy):
    return [(c, t, i + '\n' + p) for (c, t, i), p in zip(TRIS, xy)]


SIDES = '''a = math.hypot(x2 - x3, y2 - y3)       # the side opposite A
b = math.hypot(x1 - x3, y1 - y3)
c = math.hypot(x1 - x2, y1 - y2)
'''
AREA = 'area = abs((x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1)) / 2\n'
one('485', 'geo,math', 'One formula for each', f'''import math

{AREA}{SIDES}print(area, a + b + c, (x1 + x2 + x3) / 3, (y1 + y2 + y3) / 3)
''', FIXED + ' The cross product of two sides gives twice the area without any root, so it stays accurate for thin triangles.', auto=False, edges=TRIS)

# ---------- Monomials ----------
one('486', 'poly,alg', 'Multiply and add', '''
c = a * b                    # multiply the coefficients
print(c, n + m if c != 0 else 0)    # add the exponents
''')
one('487', 'poly,alg', 'Use the power rule', '''
if n == 0:                   # a constant: its derivative is 0
    print(0, 0)
else:
    print(a * n, n - 1 if a != 0 else 0)
''')
QUOT = '''
if b == 0:
    print("UNDEFINED")
elif a == 0:
    print(0, 0)
else:
    print(a / b, n - m)      # divide the coefficients, subtract the exponents
'''
one('488', 'poly,alg', 'Divide and subtract', QUOT)
one('489', 'poly,alg', 'Apply the power rule k times', '''
for _ in range(k):
    a, n = a * n, n - 1      # once n is 0, a becomes 0 and stays 0
print(a, n if a != 0 else 0)
''', 'k steps, at most 40. The coefficient keeps growing: it can reach 35 digits for n = 30.', time='O(k)')
one('490', 'poly,alg', 'Raise to a power', 'print(a * x ** n)            # x ** 0 is 1, even for x = 0\n', 'Python squares again and again, so xⁿ takes about 2 log₂ n multiplications, at most 10 for n = 30.', time='O(log n)')
MONO = '''class Monomial:
    def __init__(self, a, n):    # a times x to the power n
        self.a = a
        self.n = n if a != 0 else 0

    def {}(self, other):    # the operator {}
        return Monomial({})

    def __str__(self):
        return f"{{self.a}} {{self.n}}"


'''
one('491', 'poly,recd', 'A class with __mul__', MONO.format('__mul__', '*', 'self.a * other.a, self.n + other.n') + 'print(Monomial(a, n) * Monomial(b, m))\n')
one('492', 'poly,recd', 'A class with __truediv__', MONO.format('__truediv__', '/', 'self.a / other.a, self.n - other.n') + 'if b == 0:\n    print("UNDEFINED")\nelse:\n    print(Monomial(a, n) / Monomial(b, m))\n')

# ---------- Polynomials ----------
PSHOW = '''def show(p):                 # print the degree, then the coefficients without zeros in front
    while len(p) > 1 and p[0] == 0:
        p = p[1:]
    print(len(p) - 1, *p)


'''
PSHOWF = PSHOW.replace('*p)', '*map(float, p))')
LINEUP = '''size = max(len(p), len(q))
p = [0] * (size - len(p)) + p          # make both lists equally long, so that equal powers line up
q = [0] * (size - len(q)) + q
'''
ADD = 'n and m are the two degrees. One step for each power. The new list holds max(n, m) + 1 coefficients.'
NM = dict(time='O(n + m)', space='O(n + m)')
one('493', 'poly,alg', 'Subtract power by power', PSHOW + LINEUP + 'show([a - b for a, b in zip(p, q)])\n', ADD, **NM)
one('494', 'poly,alg', 'Add power by power', PSHOW + LINEUP + 'show([a + b for a, b in zip(p, q)])\n', ADD, **NM)
MULT = 'n and m are the two degrees. Each of the n + 1 coefficients of P meets each of the m + 1 coefficients of Q once: at most 441 multiplications. The product has n + m + 1 coefficients.'
one('495', 'poly,alg', 'Multiply every pair of terms', PSHOW + '''product = [0] * (n + m + 1)
for i in range(n + 1):
    for j in range(m + 1):   # powers n - i and m - j give the power n + m - (i + j)
        product[i + j] += p[i] * q[j]
show(product)
''', MULT, diff='M', time='O(n · m)', space='O(n + m)')
DIVIDE = '''def divide(p, q):            # long division: the quotient and the remainder
    rest = [Fraction(c) for c in p]
    quotient = []
    while len(rest) >= len(q):
        f = rest[0] / q[0]                 # the next coefficient of the quotient
        quotient.append(f)
        for i in range(len(q)):
            rest[i] -= f * q[i]
        rest.pop(0)                        # its highest power is gone now
    return quotient or [0], rest or [0]


'''
LONG = 'n and m are the two degrees. Long division takes n − m + 1 rounds, and each one subtracts m + 1 terms: at most 121 steps of this kind for n = 20. Fractions keep every coefficient exact, so a remainder of 0 is really 0.'
DIV = 'if q == [0]:\n    print("UNDEFINED")\nelse:\n    show(divide(p, q)[{}])\n'
one('496', 'poly,alg,frac', 'Long division with fractions', 'from fractions import Fraction\n\n\n' + DIVIDE + PSHOWF + DIV.format(0), LONG, diff='M', time='O(n · m)', space='O(n + m)')
one('497', 'poly,alg,frac', 'Long division with fractions', 'from fractions import Fraction\n\n\n' + DIVIDE + PSHOWF + DIV.format(1), LONG, diff='M', time='O(n · m)', space='O(n + m)')
DERIV = '''def derivative(p):           # the power rule for each term; a constant gives 0
    n = len(p) - 1
    return [p[i] * (n - i) for i in range(n)] or [0]


'''
one('498', 'poly,alg', 'Apply the power rule to each term', PSHOW + DERIV + 'show(derivative(p))\n', 'One multiplication for each of the n terms with x in them. The new list holds n coefficients.', time='O(n)', space='O(n)')
one('499', 'poly,alg', 'Differentiate k times', PSHOW + DERIV + 'for _ in range(k):\n    p = derivative(p)\nshow(p)\n', 'Each of the k rounds goes over at most n terms: at most 210 multiplications in all, because the list gets shorter every time.', time='O(k · n)', space='O(n)')
one('500', 'poly,alg', "Horner's rule", '''
value = 0
for c in p:
    value = value * x + c    # everything so far moves up one power
print(value)
''', "One multiplication and one addition for each of the n + 1 coefficients. Working out every power on its own would take about n²/2 multiplications.", time='O(n)')
PCLASS = '''class Polynomial:
    def __init__(self, coefficients):      # from the highest power down to the constant
        while len(coefficients) > 1 and coefficients[0] == 0:
            coefficients = coefficients[1:]
        self.c = coefficients

{}
    def __str__(self):
        return " ".join(map(str, [len(self.c) - 1] + self.c))


'''
LINE2 = '''        size = max(len(self.c), len(other.c))
        a = [0] * (size - len(self.c)) + self.c      # equally long, so that equal powers line up
        b = [0] * (size - len(other.c)) + other.c
'''
one('501', 'poly,recd', 'A class with __add__', PCLASS.format('    def __add__(self, other):              # the operator +\n' + LINE2 + '        return Polynomial([x + y for x, y in zip(a, b)])\n') + 'print(Polynomial(p) + Polynomial(q))\n', ADD, **NM)
one('502', 'poly,recd', 'A class with __sub__', PCLASS.format('    def __sub__(self, other):              # the operator -\n' + LINE2 + '        return Polynomial([x - y for x, y in zip(a, b)])\n') + 'print(Polynomial(p) - Polynomial(q))\n', ADD, **NM)
one('503', 'poly,recd', 'A class with __mul__', PCLASS.format('''    def __mul__(self, other):              # the operator *
        product = [0] * (len(self.c) + len(other.c) - 1)
        for i, a in enumerate(self.c):
            for j, b in enumerate(other.c):
                product[i + j] += a * b
        return Polynomial(product)
''') + 'print(Polynomial(p) * Polynomial(q))\n', MULT, diff='M', time='O(n · m)', space='O(n + m)')
one('504', 'poly,recd,frac', 'A class with __truediv__', 'from fractions import Fraction\n\n\n' + PCLASS.format('''    def __truediv__(self, other):          # the operator /: long division
        rest = [Fraction(c) for c in self.c]
        quotient = []
        while len(rest) >= len(other.c):
            f = rest[0] / other.c[0]       # the next coefficient of the quotient
            quotient.append(f)
            for i in range(len(other.c)):
                rest[i] -= f * other.c[i]
            rest.pop(0)                    # its highest power is gone now
        return Polynomial(quotient or [0])
''').replace('map(str, [len(self.c) - 1] + self.c)', 'map(str, [len(self.c) - 1] + [float(c) for c in self.c])') + 'if q == [0]:\n    print("UNDEFINED")\nelse:\n    print(Polynomial(p) / Polynomial(q))\n', LONG, diff='M', time='O(n · m)', space='O(n + m)')
one('505', 'poly,alg,bs', "Count roots with Sturm's chain, then halve the interval", '''
from fractions import Fraction


def divide(p, q):            # long division: the quotient and the remainder without zeros in front
    rest = [Fraction(c) for c in p]
    quotient = []
    while len(rest) >= len(q):
        f = rest[0] / q[0]
        quotient.append(f)
        for i in range(len(q)):
            rest[i] -= f * q[i]
        rest.pop(0)
    while rest and rest[0] == 0:
        rest.pop(0)
    return quotient, rest


def value(p, x):             # Horner's rule
    total = 0
    for c in p:
        total = total * x + c
    return total


def changes(x):              # how often the sign changes along the chain at x, skipping zeros
    signs = [v > 0 for v in (value(c, x) for c in chain) if v != 0]
    return sum(1 for a, b in zip(signs, signs[1:]) if a != b)


if p == [0]:
    print("ALL")
elif n == 0:
    print("NONE")
else:
    # Sturm's chain: P, its derivative, and then minus the remainder of each division.
    chain = [p, [p[i] * (n - i) for i in range(n)]]
    while True:
        rest = divide(chain[-2], chain[-1])[1]
        if not rest:
            break
        chain.append([-c for c in rest])
    common = chain[-1]       # what P and its derivative share: it comes from roots that repeat
    chain = [divide(c, common)[0] for c in chain]
    roots = [l] if value(p, l) == 0 else []
    start = changes(l)
    for k in range(1, start - changes(r) + 1):     # start - changes(x) = the number of roots after l, up to x
        low, high = Fraction(l), Fraction(r)
        for _ in range(35):  # halve the interval that holds the k-th of these roots
            middle = (low + high) / 2
            if start - changes(middle) >= k:
                high = middle
            else:
                low = middle
        roots.append(float(high))
    print(*(roots or ["NONE"]))
''', "Sturm's chain has at most n + 1 polynomials of degree at most n, so counting the roots up to a point takes about n²/2 steps. It counts exactly: a root that repeats counts once, and two roots very close together count twice. Each of at most n roots takes h = 35 halvings, which make an interval of length 2,000 shorter than 10⁻⁷.",
    diff='H', time='O(h · n³)', space='O(n²)', auto=False, edges=[
        ('neg', 'The interval lies below zero', '2 1 0 -4\n-5 -1'), ('zero', 'The interval ends at 0', '2 1 3 0\n-5 0'), ('zero', 'The interval starts at 0', '2 1 3 0\n0 5'),
        ('max', 'Seven roots, one of them twice', '8 1 0 -14 0 49 0 -36 0 0\n-1000 1000'), ('one', 'A double root at the start of the interval', '2 1 -2 1\n1 5'),
        ('min', 'Two roots very close together', '8 1 0 0 0 0 0 -98 28 -2\n0 1'), ('neg', 'Only negative roots', '3 1 6 11 6\n-10 0'),
        ('max', 'Roots just outside the interval', '2 1 0 -100\n-9 9'), ('min', 'The smallest and largest coefficients', '8 -100 100 -100 100 -100 100 -100 100 100\n-1000 1000')])

# ---------- Fractions ----------
REDUCE = '''from math import gcd


def reduce(p, q):            # lowest terms, with a positive denominator
    if q < 0:
        p, q = -p, -q
    g = gcd(p, q)
    return p // g, q // g


'''
LOGV = "V is the largest numerator or denominator that comes up. The numbers get multiplied a fixed number of times, and Euclid's algorithm finds the gcd in at most about 5 steps for each digit of V."
LV = dict(time='O(log V)')


def frac(xid, op, p, q, zero=False, topics='frac,nt'):
    """A fraction from the four numbers p, q, u, v: by hand, or with Python's Fraction."""
    body, lib = f'print(*reduce({p}, {q}))\n', f'result = Fraction(p, q) {op} Fraction(u, v)\nprint(result.numerator, result.denominator)\n'
    if zero:
        def wrap(s):
            return 'if u == 0:                   # division by zero\n    print("UNDEFINED")\nelse:\n' + ''.join('    ' + ln + '\n' for ln in s.strip().split('\n'))
        body, lib = wrap(body), wrap(lib)
    S(xid, 'E', topics, [('Use the rule, then reduce', REDUCE + body, 'O(log V)', 'O(1)', LOGV),
                         ("Let Python's Fraction do it", 'from fractions import Fraction\n\n' + lib, 'O(log V)', 'O(1)', 'Fraction works with the same rules and always keeps the result in lowest terms. ' + LOGV)])


one('506', 'frac,nt', 'Divide both by their gcd', REDUCE + 'print(*reduce(p, q))\n', LOGV, **LV)
frac('507', '+', 'p * v + u * q', 'q * v')
frac('508', '-', 'p * v - u * q', 'q * v')
frac('509', '*', 'p * u', 'q * v')
frac('510', '/', 'p * v', 'q * u', zero=True)
one('511', 'frac,nt', 'The gcd must be 1', 'from math import gcd\n\nprint(1 if gcd(p, q) == 1 else 0)   # gcd ignores signs\n', LOGV, **LV)
one('512', 'frac,nt', 'Reduce, then use the lcm', REDUCE + '''p, q = reduce(p, q)
u, v = reduce(u, v)
both = q * v // gcd(q, v)    # the least common multiple of the denominators
print(p * (both // q), u * (both // v), both)
''', LOGV, **LV)
one('513', 'frac,cond', 'Compare the signs', 'print(1 if p * q > 0 else 0)  # both positive or both negative\n')
one('514', 'frac,cond', 'Compare the signs', 'print(1 if p * q < 0 else 0)  # exactly one of them is negative\n')
one('515', 'frac,cond', 'Cross-multiply', '''
if q < 0:                    # make both denominators positive
    p, q = -p, -q
if v < 0:
    u, v = -u, -v
left, right = p * v, u * q
print((left > right) - (left < right))    # True counts as 1 and False as 0
''', FIXED + ' Whole numbers compare exactly; dividing first could round two different fractions to the same float.',
    edges=[('max', 'Almost equal fractions', '999999 1000000 999998 999999')])
FCLASS = '''from math import gcd


class Fraction:
    def __init__(self, p, q):    # keep lowest terms and a positive denominator
        if q < 0:
            p, q = -p, -q
        g = gcd(p, q)
        self.p = p // g
        self.q = q // g

    def {}(self, other):    # the operator {}
        return Fraction({}, {})

    def __str__(self):
        return f"{{self.p}} {{self.q}}"


'''


def fop(xid, method, op, p, q, zero=False):
    line = f'print(Fraction(p, q) {op} Fraction(u, v))\n'
    one(xid, 'frac,recd', f'A class with {method}', FCLASS.format(method, op, p, q) + ('if u == 0:                   # division by zero\n    print("UNDEFINED")\nelse:\n    ' + line if zero else line), LOGV, **LV)


fop('516', '__add__', '+', 'self.p * other.q + other.p * self.q', 'self.q * other.q')
fop('517', '__sub__', '-', 'self.p * other.q - other.p * self.q', 'self.q * other.q')
fop('518', '__mul__', '*', 'self.p * other.p', 'self.q * other.q')
fop('519', '__truediv__', '/', 'self.p * other.q', 'self.q * other.p', zero=True)
one('520', 'frac,nt', 'Add q to the numerator', REDUCE + 'print(*reduce(p + q, q))      # 1 is q/q\n', LOGV, **LV)
one('521', 'frac,nt', 'Subtract q from the numerator', REDUCE + 'print(*reduce(p - q, q))      # 1 is q/q\n', LOGV, **LV)

# ---------- Mixed numbers ----------
like('522', '476')
reads('523', 'MixedNumber', 'number', 'w, p, q', 'Integers w, p, q representing w + p/q.', 'recd,frac')
writes('524', 'MixedNumber', 'w, p, q', '{self.w} {self.p} {self.q}', 'recd,frac', show=False)
MIXED = '''from math import gcd


def mixed(p, q):             # write p/q as a whole part and a proper fraction in lowest terms
    if q < 0:
        p, q = -p, -q
    w, p = divmod(p, q)      # rounds down, so 0 <= p < q also for negative numbers
    g = gcd(p, q)
    return w, p // g, q // g


'''
one('525', 'frac,nt', 'Divide with remainder, then reduce', MIXED + 'print(*mixed(w * q + p, q))\n', LOGV, **LV)
IMPROPER = 'p, q = w1 * q1 + p1, q1      # the first number as one fraction p/q\nu, v = w2 * q2 + p2, q2      # the second one as u/v\n'
MX = 'Go through improper fractions'
one('526', 'frac,nt', MX, MIXED + IMPROPER + 'print(*mixed(p * v + u * q, q * v))\n', LOGV, **LV)
one('527', 'frac,nt', MX, MIXED + IMPROPER + 'print(*mixed(p * v - u * q, q * v))\n', LOGV, **LV)
one('528', 'frac,nt', MX, MIXED + IMPROPER + 'print(*mixed(p * u, q * v))\n', LOGV, **LV)
one('529', 'frac,nt', MX, MIXED + IMPROPER + 'print(*(mixed(p * v, q * u) if u != 0 else ["UNDEFINED"]))\n', LOGV, **LV)
one('530', 'frac,nt,cond', 'Test the two conditions', 'from math import gcd\n\nprint(1 if 0 <= p < q and gcd(p, q) == 1 else 0)\n', LOGV, **LV)
one('531', 'frac,nt', 'Normalize, then use the lcm', MIXED + '''first = mixed(w1 * q1 + p1, q1)
second = mixed(w2 * q2 + p2, q2)
both = first[2] * second[2] // gcd(first[2], second[2])   # the least common multiple
for w, p, q in (first, second):
    print(w, p * (both // q), both)
''', LOGV, **LV)

# ---------- Complex numbers ----------
define('532', 'Complex', 'z', 'a, b', 'float', 'recd,cplx')
reads('533', 'Complex', 'z', 'a, b', 'Decimals a, b for a + bi.', 'recd,cplx')
one('534', 'recd,cplx', 'A class with __str__', cls('Complex', 'a, b', '\n    def __str__(self):       # what print shows\n        return f"{self.a} {self.b}"\n') + '\n\nprint(Complex(a, b))\n', REC)
one('535', 'cplx,alg', 'Add the parts', 'print(a + c, b + d)\n')
one('536', 'cplx,alg', 'Subtract the parts', 'print(a - c, b - d)\n')
one('537', 'cplx,alg', 'Multiply out', 'print(a * c - b * d, a * d + b * c)   # i times i is -1\n')
one('538', 'cplx,alg', 'Multiply by the conjugate', '''
size = c * c + d * d         # (c + di)(c - di)
if size == 0:
    print("UNDEFINED")
else:                        # multiply above and below by c - di
    print((a * c + b * d) / size, (b * c - a * d) / size)
''')
S('539', 'E', 'cplx,alg', [('Multiply n times', '''
x, y = 1, 0                  # the result so far, x + yi
for _ in range(n):
    x, y = x * a - y * b, x * b + y * a
print(x, y)
''', 'O(n)', 'O(1)', 'n multiplications of complex numbers, at most 50. Whole numbers stay exact, up to 58 digits here.'),
    ('Square again and again', '''
x, y = 1, 0                  # the result so far, x + yi
while n > 0:
    if n % 2 == 1:           # this power of two is part of n
        x, y = x * a - y * b, x * b + y * a
    a, b = a * a - b * b, 2 * a * b
    n //= 2
print(x, y)
''', 'O(log n)', 'O(1)', 'One round for each binary digit of n: 6 rounds for n = 50, with at most two multiplications each.')])

# ---------- Points ----------
like('540', '477')
reads('541', 'Point', 'point', PT, 'Decimal coordinates x, y.', 'recd,geo')
writes('542', 'Point', PT, point('x y'), 'recd,geo')
one('543', 'geo,math', "Pythagoras' theorem", 'import math\n\nprint(math.hypot(x1 - x2, y1 - y2))   # the square root of dx * dx + dy * dy\n')
one('544', 'geo,math', 'Use the absolute value', 'print(abs(x1 - x2))\n')
one('545', 'geo,math', 'Use the absolute value', 'print(abs(y1 - y2))\n')
ZERO = FIXED + ' Writing 0 - x instead of -x avoids printing -0.0 for 0.'
RF = 'Change the signs'
one('546', 'geo', RF, 'print(0 - x, 0 - y)\n', ZERO)
one('547', 'geo', RF, 'print(x, 0 - y)\n', ZERO)
one('548', 'geo', RF, 'print(0 - x, y)\n', ZERO)
one('549', 'geo', 'Exchange the coordinates', 'print(y, x)\n')
one('550', 'geo', 'Exchange them and change the signs', 'print(0 - y, 0 - x)\n', ZERO)
QD = 'Test both signs'
one('551', 'geo,cond', QD, 'print(1 if x > 0 and y > 0 else 0)   # points on an axis do not count\n')
one('552', 'geo,cond', QD, 'print(1 if x < 0 and y > 0 else 0)   # points on an axis do not count\n')
one('553', 'geo,cond', QD, 'print(1 if x < 0 and y < 0 else 0)   # points on an axis do not count\n')
one('554', 'geo,cond', QD, 'print(1 if x > 0 and y < 0 else 0)   # points on an axis do not count\n')
like('555', '478')
reads('556', 'Point', 'point', SP, 'Decimal coordinates x, y, z.', 'recd,geo')
writes('557', 'Point', SP, point('x y z'), 'recd,geo')
one('558', 'geo,math', "Pythagoras' theorem in space", 'import math\n\nprint(math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2 + (z1 - z2) ** 2))\n')
one('559', 'geo,math', 'Use the absolute value', 'print(abs(x1 - x2))\n')
one('560', 'geo,math', 'Use the absolute value', 'print(abs(y1 - y2))\n')
one('561', 'geo,math', 'Use the absolute value', 'print(abs(z1 - z2))\n')
one('562', 'geo', RF, 'print(0 - x, 0 - y, 0 - z)\n', ZERO)
one('563', 'geo', RF, 'print(x, y, 0 - z)\n', ZERO)
one('564', 'geo', RF, 'print(x, 0 - y, z)\n', ZERO)
one('565', 'geo', RF, 'print(0 - x, y, z)\n', ZERO)

# ---------- Circles and spheres ----------
like('566', '483')
reads('567', 'Circle', 'circle', CI, 'Decimals x, y, r for center and radius.', 'recd,geo')
writes('568', 'Circle', CI, f"({point('x y')}, {{show(self.r)}})", 'recd,geo')
one('569', 'geo,math', 'Use the formula', 'import math\n\nprint(2 * math.pi * r)        # the center does not matter\n')
one('570', 'geo,math', 'Use the formula', 'import math\n\nprint(math.pi * r * r)        # the center does not matter\n')


def exact(line):
    """Reading code with exact fractions instead of floats, and the usual one for the starter."""
    return {'read': 'from fractions import Fraction\n\n' + READ[line].replace('map(float', 'map(Fraction'), 'start': READ[line], 'real': False}


MEET = '''
if apart == 0 and r1 == r2:
    print("SAME")
elif apart > (r1 + r2) ** 2:
    print("APART")
elif apart < (r1 - r2) ** 2:
    print("INSIDE")
elif apart in ((r1 + r2) ** 2, (r1 - r2) ** 2):
    print("TOUCH")
else:
    print("CROSS")
'''
SQR = FIXED + ' Comparing squares needs no square root.' + EXACT
L2 = 'Decimals x, y, r for center and radius. Line 2 gives the second center and radius in the same order.'
L3 = 'Decimals x, y, z, r for center and radius. Line 2 gives the second center and radius in the same order.'
FLOAT = 'Decimals that a float cannot hold exactly'
one('571', 'geo,cond', 'Compare the distance of the centers with the radii', 'apart = (x1 - x2) ** 2 + (y1 - y2) ** 2     # the square of the distance' + MEET, SQR, diff='M', **exact(L2), edges=[
    ('min', FLOAT, '0 0 0.1\n0.3 0 0.2'), ('max', 'The largest circles, touching', '-1000 0 1000\n1000 0 1000'), ('max', 'The largest circles, far apart', '1000 1000 1000\n-1000 -1000 1000'),
    ('neg', 'Negative coordinates', '-3 -4 2\n-3 -8 2'), ('min', 'The smallest radii', '0 0 0.01\n0.01 0 0.01')])
one('572', 'geo,cond', 'Compare the squares of two distances', 'print(1 if (px - x) ** 2 + (py - y) ** 2 < r ** 2 else 0)\n', SQR, **exact('Decimals x, y, r for center and radius. Line 2 gives the point in 2 dimensions.'), edges=[
    ('min', FLOAT, '0 0 0.5\n0.3 0.4'), ('neg', 'Negative coordinates, on the circle', '-1 -1 5\n-4 -5')])
one('573', 'geo,math', 'Subtract the overlap', '''
import math

d = math.hypot(x1 - x2, y1 - y2)           # the distance between the centers
small, large = sorted([r1, r2])
if d >= r1 + r2:             # no overlap
    print(math.pi * (r1 * r1 + r2 * r2))
elif d <= large - small:     # one disk covers the other
    print(math.pi * large * large)
else:                        # the overlap: a slice of each disk, cut off by the common chord
    a = math.acos((d * d + r1 * r1 - r2 * r2) / (2 * d * r1))     # half the angle of the first slice
    b = math.acos((d * d + r2 * r2 - r1 * r1) / (2 * d * r2))
    overlap = r1 * r1 * (a - math.sin(2 * a) / 2) + r2 * r2 * (b - math.sin(2 * b) / 2)
    print(math.pi * (r1 * r1 + r2 * r2) - overlap)
''', FIXED + ' The overlap is made of two circular segments: a sector minus a triangle, one from each disk.', diff='M', edges=[
    ('max', 'The largest disks, overlapping', '0 0 1000\n1000 0 1000'), ('neg', 'Negative centers', '-3 -4 2\n-3 -6 1.5'), ('min', 'The smallest disks, overlapping', '0 0 0.01\n0.01 0 0.01')])
define('574', 'Sphere', 'sphere', BA, 'float', 'recd,geo')
reads('575', 'Sphere', 'sphere', BA, 'Decimals x, y, z, r for center and radius.', 'recd,geo')
writes('576', 'Sphere', BA, f"({point('x y z')}, {{show(self.r)}})", 'recd,geo')
one('577', 'geo,math', 'Use the formula', 'import math\n\nprint(4 * math.pi * r ** 2)   # the center does not matter\n')
one('578', 'geo,math', 'Use the formula', 'import math\n\nprint(4 / 3 * math.pi * r ** 3)   # the center does not matter\n')
one('579', 'geo,cond', 'Compare the distance of the centers with the radii', 'apart = (x1 - x2) ** 2 + (y1 - y2) ** 2 + (z1 - z2) ** 2     # the square of the distance' + MEET, SQR, diff='M', **exact(L3), edges=[
    ('min', FLOAT, '0 0 0 0.1\n0 0.3 0 0.2'), ('max', 'The largest spheres, touching', '0 0 -1000 1000\n0 0 1000 1000'), ('neg', 'Negative coordinates', '-3 -4 -5 2\n-3 -4 -9 2'),
    ('min', 'The smallest radii', '0 0 0 0.01\n0.01 0 0 0.01')])
one('580', 'geo,cond', 'Compare the squares of two distances', 'print(1 if (px - x) ** 2 + (py - y) ** 2 + (pz - z) ** 2 < r ** 2 else 0)\n', SQR, **exact('Decimals x, y, z, r for center and radius. Line 2 gives the point in 3 dimensions.'), edges=[
    ('min', FLOAT, '0 0 0 0.3\n0.1 0.2 0.2'), ('neg', 'Negative coordinates, on the surface', '-1 -1 -1 3\n-2 -3 -3')])

# ---------- Triangles ----------
T1 = 'Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.'
T2 = T1 + ' Line 2 gives two decimal coordinates for P.'
define('581', 'Triangle', 't', TRI, 'float', 'recd,geo', auto=False, edges=TRIS)
reads('582', 'Triangle', 't', TRI, T1, 'recd,geo', auto=False, edges=TRIS)
writes('583', 'Triangle', TRI, f"({point('x1 y1')}, {point('x2 y2')}, {point('x3 y3')})", 'recd,geo', auto=False, edges=TRIS)
one('584', 'geo,cond', 'The cross product must not be 0', '''
# Twice the area of the triangle, with a sign. It is 0 exactly when the points lie on one line.
cross = (x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1)
print(1 if cross != 0 else 0)
''', FIXED + EXACT, **exact(T1), edges=[('min', FLOAT, '0.1 0.3 0.2 0.6 0.3 0.9'), ('neg', 'Three negative points on a line', '-1 -1 -2 -3 -4 -7')])
one('585', 'geo,math', 'Add the three sides', 'import math\n\n' + SIDES + 'print(a + b + c)\n', auto=False, edges=TRIS)
one('586', 'geo,math', 'Half of the cross product', AREA + 'print(area)\n', FIXED + " It needs no square root, so it stays accurate for thin triangles, where Heron's formula does not.", auto=False, edges=TRIS)
one('587', 'geo,math', 'Average the coordinates', 'print((x1 + x2 + x3) / 3, (y1 + y2 + y3) / 3)\n', auto=False, edges=TRIS)
VERT = 'corners = [(x1, y1), (x2, y2), (x3, y3)]\n'
one('588', 'geo,search', 'Compare the x-coordinates', VERT + 'print(*max(corners, key=lambda p: p[0]))   # max keeps the first of equal values\n', auto=False, edges=TRIS + [('', 'Two vertices share the greatest x-coordinate', '0 0 3 1 3 -4')])
one('589', 'geo,search', 'Compare the y-coordinates', VERT + 'print(*min(corners, key=lambda p: p[1]))   # min keeps the first of equal values\n', auto=False, edges=TRIS + [('', 'Two vertices share the least y-coordinate', '0 5 3 -1 -3 -1')])
one('590', 'geo,math', 'Add three distances', 'import math\n\n' + VERT + 'print(sum(math.hypot(px - x, py - y) for x, y in corners))\n', auto=False, edges=tri('-1 -1', '-1000 -1000', '0.01 0.01'))
one('591', 'geo,cond', 'Look at the sides from the point', '''
def side(ax, ay, bx, by):    # positive if P is on the left of the way from A to B, 0 if it is on the line
    return (bx - ax) * (py - ay) - (by - ay) * (px - ax)


turns = [side(x1, y1, x2, y2), side(x2, y2, x3, y3), side(x3, y3, x1, y1)]
# Inside, P is on the same side of all three. A 0 means that it is on a side or in line with one.
print(1 if min(turns) >= 0 or max(turns) <= 0 else 0)
''', FIXED + EXACT, diff='M', **exact(T2), auto=False, edges=tri('-8 -2', '1000 -999', '0.01 0.01') + [('min', FLOAT + ', on a side', '0 0 0.3 0.9 1 0\n0.1 0.3')])
one('592', 'geo,cond', 'Compare the squares of the sides', '''
a, b, c = sorted([(x1 - x2) ** 2 + (y1 - y2) ** 2,     # the squares of the sides, the longest last
                  (x2 - x3) ** 2 + (y2 - y3) ** 2,
                  (x3 - x1) ** 2 + (y3 - y1) ** 2])
right = a + b == c           # Pythagoras' theorem
if a == c:                   # the shortest and the longest are equal
    print("EQUILATERAL")
elif right and a == b:
    print("RIGHT_ISOSCELES")
elif right:
    print("RIGHT")
elif a == b or b == c:
    print("ISOSCELES")
else:
    print("SCALENE")
''', FIXED + EXACT + ' With exact coordinates, EQUILATERAL never comes up: the height of such a triangle needs √3, which no decimal equals.', diff='M', **exact(T1), auto=False, edges=TRIS + [
    ('min', FLOAT, '0.1 0.1 0.4 0.2 0 0.4'), ('', 'Isosceles, with the equal sides longer than the third', '0 0 1 5 2 0'), ('', 'Isosceles, with the equal sides shorter than the third', '0 0 3 1 6 0')])
