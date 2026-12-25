"""How the practice problems read their input, and how they refuse a wrong one.

READ says for each Input line of Exercises.md how to read it. The code starts from `data`, the words of the input (or from
`text`, the whole input, for a problem about text). The rule for all problems: an input that does not follow the Input line
and the Limits must stop the program with an error. So the reading code checks what it has read, and the player gets it as
the starter code.

A line that starts with ? is such a check. guard() writes it out, with the numbers of the problem's own Limits line:
   ?x, n                 -> if not (-5 <= x <= 5 and 1 <= n <= 60):
                                raise ValueError("x or n is out of range")
   ?x1=v, y1=v, r        the variables x1 and y1 have the limits the file gives for v
   ?n; len(a) == n | the count is wrong
                         a name with its limits, any other condition, and what the error says
   ?each int a aᵢ        every number of the list a has the limits of aᵢ (int or dec, for decimal numbers)
Decimal numbers are checked one by one: a comparison with nan is never true, but min() and max() can miss one.
"""
import re

DIGITS = '⁰¹²³⁴⁵⁶⁷⁸⁹'
SUP = str.maketrans(DIGITS, '0123456789')
VALUE = rf'−?\d+[{DIGITS}]*(?: − 1)?|[a-z](?: \+ 1)?'
NAME = r'∣?[A-Za-z][ᵢⱼ]*∣?'
CHAIN = re.compile(rf'(?<![\w⁰-⁹])({VALUE}) ([≤<]) ({NAME}(?:, {NAME})*)(?: ([≤<]) ({NAME}))? ([≤<]) ({VALUE})(?![\w⁰-⁹])')


def python(s):
    """A number of the file as Python writes it: −10⁴ -> -10**4."""
    return re.sub(rf'(\d+)([{DIGITS}]+)', lambda m: f'{m[1]}**{m[2].translate(SUP)}', s).replace('−', '-')


def bounds(text):
    """The limits as conditions: {'n': '1 <= {} <= 10**5', 'l, r': '-10**4 <= l <= r <= 10**4'}."""
    out, op = {}, {'≤': '<=', '<': '<'}
    for lo, a, names, b, second, c, hi in CHAIN.findall(text):
        lo, hi = python(lo), python(hi)
        if second:                    # −10⁴ ≤ l ≤ r ≤ 10⁴
            out[f'{names}, {second}'] = f'{lo} {op[a]} {names} {op[b]} {second} {op[c]} {hi}'
            continue
        for name in names.split(', '):
            size = name.startswith('∣')
            out[name.strip('∣')] = f'{lo} {op[a]} ' + ('abs({})' if size else '{}') + f' {op[c]} {hi}'
    m = re.search(rf'count n is between ({VALUE}) and ({VALUE}) inclusive', text)
    if m:
        out['n'] = f'{python(m[1])} <= {{}} <= {python(m[2])}'
    m = re.search(rf'All dimensions are ({VALUE}) to ({VALUE})', text)
    if m:
        out['size'] = f'{python(m[1])} <= {{}} <= {python(m[2])}'
    return out


def limit(lim, name):
    """The limits of a name. The file writes v (or s, for sides) where all the numbers of an input have the same ones."""
    return next(lim[k] for k in (name, 'v', 's') if k in lim)


def one_of(names):
    return names[0] if len(names) == 1 else ', '.join(names[:-1]) + ' or ' + names[-1]


def check(line, lim):
    """A check line without its ?, written out: two lines of Python."""
    line, _, says = (x.strip() for x in line.partition('|'))
    if line.startswith('each '):
        _, kind, var, name = re.match(r'(each) (\w+) (.+) (\S+)$', line).groups()
        says = says or 'a number is out of range'
        if kind == 'dec':
            return f'if not all({limit(lim, name).format("v")} for v in {var}):\n    raise ValueError("{says}")'
        lo, hi = re.match(r'(.+) <= \{\} <= (.+)$', limit(lim, name)).groups()
        test = f'min({var}) < {lo} or max({var}) > {hi}'
        if var in ('a', 'values') and lim.get('n', '').startswith('0 '):       # the list may be empty
            test = f'{var} and ({test})'
        return f'if {test}:\n    raise ValueError("{says}")'
    conds, names = [], []
    for item in (x.strip() for x in line.split(';')):
        if not re.match(r'^\w+(=\w+)?(, \w+(=\w+)?)*$', item):
            conds.append(item)
        elif ', ' in item and item in lim:                         # l, r with l ≤ r
            conds.append(lim[item])
            names += item.split(', ')
        else:
            pairs = [(p.split('=') * 2)[:2] for p in item.split(', ')]
            names += [v for v, _ in pairs]
            same = {limit(lim, k) for _, k in pairs}
            if len(pairs) > 2 and len(same) == 1:                  # three or more variables with the same limits
                each = 't' if 'v' in names else 'v'
                conds.append(f"all({same.pop().format(each)} for {each} in ({', '.join(v for v, _ in pairs)}))")
            else:
                conds += [limit(lim, k).format(v) for v, k in pairs]
    says = says or ('a number' if len(names) > 4 else one_of(names)) + ' is out of range'
    if len(conds) == 1:
        test = conds[0] if ' or ' not in conds[0] else f'({conds[0]})'
    else:
        test = '(' + ' and '.join(f'({c})' if ' or ' in c else c for c in conds) + ')'
    return f'if not {test}:\n    raise ValueError("{says}")'


def guard(code, limits, reading=True):
    """Write out the ? lines of a program, with the limits of a problem. Reading code gets the rule of the Limits line that
    is no range at its end (in a solution, the line ?rule stands for it)."""
    lim, out, any_check = bounds(limits), [], False
    for line in code.split('\n'):
        m = re.match(r'^( *)\?(.+)$', line)
        if not m:
            out.append(line)
            continue
        if m[2] == 'rule':
            out += rule(limits, m[1]).splitlines()
            continue
        any_check = any_check or not m[1]
        out += [m[1] + ln for ln in check(m[2], lim).split('\n')]
    code = '\n'.join(out)
    return code.rstrip('\n') + '\n' + rule(limits) if any_check and reading else code


def rule(limits, indent=''):
    """The check of the rule in a Limits line that is no range, if it has one."""
    return next((f'{indent}if {test}:\n{indent}    raise ValueError("{says}")\n' for key, test, says in RULES if key in limits), '')


# Rules of a Limits line that are not ranges: (words of the line, the condition of a wrong input, what the error says).
RULES = [
    ('(x, n) ≠ (0, 0)', 'x == n == 0', '0 to the power of 0 is not allowed'),
    ('Exclude 0⁰', 'a == b == n == 0', '0 to the power of 0 is not allowed'),
    ('a and b cannot both be zero', 'a == b == 0', 'a and b cannot both be 0'),
    ('Both q and v must be nonzero', 'q == 0 or v == 0', 'a denominator is 0'),
    ('Both arrays are nondecreasing', 'a != sorted(a) or b != sorted(b)', 'an array is not sorted'),
    ('Input is nondecreasing', 'a != sorted(a)', 'the numbers are not sorted'),
    ('All entries differ', 'len(set(a)) != n', 'two numbers are equal'),
    ('noncollinear', '(x2 - x1) * (y3 - y1) == (x3 - x1) * (y2 - y1)', 'the vertices lie on one line'),
]

# ---------- the building blocks ----------
FIT = ' | the count is wrong\n'
SIZE = ' | the size is wrong\n'
INT1 = 'n = int(data[0])\n?n\n'


def arr(kind, more='', names=''):
    """An array: its length n, then n numbers. more reads what comes after it, names are the variables to check."""
    f = 'int' if kind == 'int' else 'float'
    return f'n = int(data[0])\na = list(map({f}, data[1:n + 1]))\n{more}' + (f'?n; {names}\n' if names else '?n; len(a) == n' + FIT) + f'?each {kind} a aᵢ\n'


def mat(kind, more='', names='', square=False, says=''):
    """A matrix: its size, then its rows."""
    f = 'int' if kind == 'int' else 'float'
    at, end = ('1', 'n * n + 1') if square else ('2', 'm * n + 2')
    head = 'n = int(data[0])\n' if square else 'm, n = int(data[0]), int(data[1])\n'
    size, rows = ('n', 'n') if square else ('m, n', 'm')
    test = f'?{size}; {names}{" | " + says if says else ""}\n' if names else f'?{size}; len(nums) == {end[:-4]}' + SIZE
    return f'{head}nums = list(map({f}, data[{at}:{end}]))\n{more}{test}?each {kind} nums aᵢⱼ\na = [nums[i * n:(i + 1) * n] for i in range({rows})]\n'


ARR, ARRF = arr('int'), arr('dec')
MAT, MATF, SQ, SQF = mat('int'), mat('dec'), mat('int', square=True), mat('dec', square=True)
AFTER, AFTER2 = 'k = int(data[m * n + 2])\n', 'p, q = map(int, data[m * n + 2:m * n + 4])\n'
REGION = 'code in ("ALL", "M", "MU", "ML", "A", "AU", "AL")'
HIGH = 'n = int(data[0])\np = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant\n'
LEAD = '; p[0] != 0 or n == 0 | the degree is wrong\n?each int p aⱼ | a coefficient is out of range\n'
POLY = HIGH + '?n; len(p) == n + 1' + LEAD
PAIRS = 'Line 1 gives n. Each of the next n lines has one value. '
PLINE = 'Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀.'
FRACTIONS = INT1 + '''pairs = [(int(data[2 * i + 1]), int(data[2 * i + 2])) for i in range(n)]
if not all(-10**6 <= p <= 10**6 and -10**6 <= q <= 10**6 and q != 0 for p, q in pairs):
    raise ValueError("a fraction is out of range")
'''
POINTS = INT1 + '''pairs = [(float(data[2 * i + 1]), float(data[2 * i + 2])) for i in range(n)]
if not all(-1000 <= v <= 1000 for pair in pairs for v in pair):
    raise ValueError("a number is out of range")
'''
NODATE = '# stops with a ValueError if there is no such date'
DATE1 = f'from datetime import date\n\nd, m, y = map(int, data[:3])\ndate(y, m, d)                {NODATE}\n'
# For exercises whose answer is a date: it must exist, too.
NEXT = '''from datetime import date

d, m, y = map(int, data[:3])
if date(y, m, d) == date.max:   # date() itself stops with a ValueError if there is no such date
    raise ValueError("there is no next day")
'''
PREVIOUS = NEXT.replace('date.max', 'date.min').replace('no next day', 'no day before')
LATER = '''from datetime import date

d, m, y, k = map(int, data[:4])
if not 0 <= k <= (date.max - date(y, m, d)).days:   # date() itself stops if there is no such date
    raise ValueError("k is out of range")
'''
EARLIER = LATER.replace('date.max - date(y, m, d)', 'date(y, m, d) - date.min')
ASCII = 'len({0}) <= 1000 and {0}.isascii() and {0}.isprintable() and {0} == {0}.strip()'
FILE = '''if not (len({0}) <= 10000 and {0}.isascii() and {0}.replace("\\n", "").isprintable()):
    raise ValueError("this is not ASCII text, or it is too long")
'''
LINE1 = f'if not (1 <= {ASCII.format("s")}):\n    raise ValueError("this is not one line of ASCII text")\n'

# ---------- records: fields with ; or a new line between them ----------
FIELDS = 'fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too\n'


def convert(fields, exact=''):
    """Code that turns the fields of one record into numbers, checks them all, and gives a date as [day, month, year] and a
    time as [hour, minute]. fields: (name, kind, limits): the longest length of a text, or low..high for a number (low<..
    if low itself is not allowed). exact: (name, formula) of a field that must follow from the others."""
    number = [(n, k) for n, k, _ in fields if k in ('int', 'float')]
    code = f"{', '.join(n for n, _ in number)} = {', '.join(f'{k}({n})' for n, k in number)}\n" if number else ''
    for n, k, _ in fields:
        code += f'{n} = [int(v) for v in {n}.split()]     # day, month, year\n' if k == 'date' else f'{n} = [int(v) for v in {n}.split(":")]\n' if k == 'time' else ''
    texts = [f'len({n}) <= {most}' for n, k, most in fields if k == 'str']
    ranges = [f"{lo.rstrip('<')} {'<' if '<' in lo else '<='} {n} <= {hi}" for n, k, lim in fields if k in ('int', 'float') for lo, hi in [lim.split('..')]]
    for conds, says in ((texts, 'a text is too long'), (ranges, 'a number is out of range')):
        if conds:
            test = f"not ({' and '.join(conds)})" if len(conds) > 1 else conds[0].replace('<=', '>') if conds is texts else f'not {conds[0]}'
            code += f'if {test}:\n    raise ValueError("{says}")\n'
    if exact:
        code += f'if not abs({exact[0]} - {exact[1]}) < 1e-6:\n    raise ValueError("the {exact[0]} is wrong")\n'
    for i, (n, k) in enumerate((n, k) for n, k, _ in fields if k in ('date', 'time')):
        code += (f'date(*{n}[::-1])' if k == 'date' else f'time(*{n})') + (f'     # stops with a ValueError if there is no such {k}' if i == 0 else '') + '\n'
    return code


def modules(fields):
    names = [k for k in ('date', 'time') if k in {f[1] for f in fields}]
    return f"from datetime import {', '.join(names)}\n\n" if names else ''


def record(fields, exact=''):
    """Reading code for one record."""
    return modules(fields) + FIELDS + f"{', '.join(f[0] for f in fields)} = fields\n" + convert(fields, exact)


def records(fields, what, most, first=(), exact=''):
    """Reading code for a count and that many records, which become tuples in the list `rows`. what: the name of one of
    them. most: the largest count. first: fields in front of the count, all of them texts."""
    k, size, names = len(first), len(fields), ', '.join(f[0] for f in fields)
    head = ''.join(f'{f[0]}, ' for f in first) + 'n = ' + ''.join(f'fields[{i}], ' for i in range(k)) + f'int(fields[{k}])\n'
    fit = ' and '.join([f'len({f[0]}) <= {f[2]}' for f in first] + [f'0 <= n <= {most}', f'len(fields) == {k + 1} + {size} * n'])
    body = f'{names} = fields[{k + 1} + {size} * i:{k + 1 + size} + {size} * i]\n{convert(fields, exact)}rows.append(({names}))'
    return (modules(fields) + FIELDS + head + f'if not ({fit}):\n    raise ValueError("the count{" or line 1" if first else ""} is wrong")\nrows = []\n'
            + f'for i in range(n):           # the next {size} fields belong to one {what}\n' + ''.join(f'    {ln}\n' for ln in body.split('\n')))


# How to read each kind of input: the Input line of Exercises.md -> code.
READ = {
    'One integer n.': INT1,
    'Two integers x, n.': 'x, n = map(int, data[:2])\n?x, n\n',
    'Integers a, b.': 'a, b = map(int, data[:2])\n?a, b\n',
    'Integer coefficients a, b.': 'a, b = map(int, data[:2])\n?a, b\n',
    'Integer coefficients a, b, c.': 'a, b, c = map(int, data[:3])\n?a, b, c\n',
    'Integer coefficients a, b, c, d, e.': 'a, b, c, d, e = map(int, data[:5])\n?a, b, c, d, e\n',
    'One integer array A.': ARR,
    'One decimal array A.': ARRF,
    'A decimal array, possibly empty.': ARRF,
    'A file containing an integer array, possibly empty. Give n on line 1 and the entries on line 2 when n > 0.': ARR,
    'A file containing one integer array. Give n on line 1 and the entries on line 2.': ARR,
    'A file containing one decimal array. Give n on line 1 and the entries on line 2.': ARRF,
    # Text: these start from `text`, the whole input.
    'One ASCII string on a single line.': 's = text.strip("\\n")\n' + LINE1,
    'Two ASCII strings on separate lines.': f'''a, b = [line for line in text.split("\\n") if line]   # skips blank lines
for s in (a, b):
    if not ({ASCII.format("s")}):
        raise ValueError("this is not a line of ASCII text")
''',
    'One ASCII string on a single line. Line 2 gives integers p, k.': f'''lines = [line for line in text.split("\\n") if line]   # skips blank lines
s = lines[0]
p, k = map(int, " ".join(lines[1:]).split())
{LINE1}if not (1 <= p <= len(s) + 1 and 0 <= k <= 1000):
    raise ValueError("p or k is out of range")
''',
    'The entire input is the file content.': f'''text = text.rstrip("\\n")      # without the line break at the very end
{FILE.format("text")}''',
    'Line 1 contains `MISSING` or `PRESENT`. Only `PRESENT` may be followed by file contents.': f'''status, _, content = text.rstrip("\\n").partition("\\n")   # line 1, and all the rest
if status not in ("MISSING", "PRESENT") or status == "MISSING" and content:
    raise ValueError("line 1 does not fit")
{FILE.format("content")}''',
    'A pattern on line 1, then the file text starting on line 2.': f'''pattern, *lines = text.rstrip("\\n").split("\\n")
if not 1 <= len(pattern) <= 100:
    raise ValueError("the pattern is empty or too long")
if not (len(text) <= 10101 and text.isascii() and text.replace("\\n", "").isprintable()):
    raise ValueError("this is not ASCII text, or it is too long")
''',
    'A tag I for integer, R for decimal or T for text on line 1. The value is on line 2.': '''text = text.strip("\\n")
tag, value = text[0], text[2:]             # one character stands between them: a new line or a space
if tag not in ("I", "R", "T") or not 1 <= len(value) <= 100:
    raise ValueError("the tag or the value does not fit")
''',
    'A text value on one line.': '''value = text.strip("\\n")
if not (1 <= len(value) <= 50 and value.isprintable()):
    raise ValueError("this is not one line of text")
''',
    'An integer array, possibly empty. The last line gives integer x.': arr('int', 'x = int(data[n + 1])\n', 'x'),
    'One integer array A. The last line gives integers k, x.': arr('int', 'k, x = map(int, data[n + 1:n + 3])\n', 'k, x'),
    'One integer array A. Next line gives integer d.': arr('int', 'd = int(data[n + 1])\n', 'd'),
    'One integer array A. Next line gives the command, k and integer x except for DEL.': '''n = int(data[0])
a = list(map(int, data[1:n + 1]))
command, k = data[n + 1], int(data[n + 2])
x = int(data[n + 3]) if command != "DEL" else 0
if command not in ("INS", "DEL", "ADD", "SUB"):
    raise ValueError("there is no such command")
?n; 1 <= k <= n + (command == "INS"); x | n, k or x is out of range
?each int a aᵢ
''',
    'One integer matrix A. Next line gives INS or DEL, R or C, integer k, then the new values for INS only.': '''m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
command, axis, k = data[m * n + 2], data[m * n + 3], int(data[m * n + 4])
line = list(map(int, data[m * n + 5:]))    # the new row or column, for INS only
if command not in ("INS", "DEL") or axis not in ("R", "C"):
    raise ValueError("there is no such command")
lines, cells = (m, n) if axis == "R" else (n, m)     # how many rows or columns, and how long each one is
new = command == "INS"
?m, n; 1 <= k <= lines + new; len(line) == cells * new | the size, k or the new line does not fit
?each int nums + line aᵢⱼ
a = [nums[i * n:(i + 1) * n] for i in range(m)]
''',
    'Integers b, n.': 'b, n = map(int, data[:2])\n?b in (16, 32, 64); n | b or n is out of range\n',
    PAIRS + 'Integers p, q representing p/q.': FRACTIONS,
    PAIRS + 'Decimals a, b for a + bi.': POINTS,
    PAIRS + 'Decimal coordinates x, y.': POINTS,
    'An integer array, possibly empty.': ARR,
    'One line of space-separated integer node values. A dot represents an empty subtree.': '''values = [int(w) for w in data if w != "."]
if len(values) > 400 or len(data) != 2 * len(values) + 1:    # one more dot than values
    raise ValueError("this is not one complete tree")
if values and (min(values) < -10**6 or max(values) > 10**6):
    raise ValueError("a value is out of range")
words = iter(data)           # next(words) gives the next word
''',
    'Count n on line 1, followed by n pairs p, q for p/q, one pair per line.': FRACTIONS,
    'Line 1 gives n. An optional second line gives n distinct integers.': INT1 + '''values = list(map(int, data[1:n + 1])) or list(range(1, n + 1))
if len(set(values)) != n or min(values) < -100 or max(values) > 100:
    raise ValueError("a value is missing, repeated or out of range")
''',
    'One line gives column c and optionally row r. If r is omitted, use row 1.': 'c = int(data[0])\nr = int(data[1]) if len(data) > 1 else 1\n?c, r\n',
    'Integers r, c.': 'r, c = map(int, data[:2])\n?r, c\n',
    'One integer matrix A.': MAT,
    'One decimal matrix A.': MATF,
    'One square integer matrix A.': SQ,
    'One square decimal matrix A.': SQF,
    'One decimal matrix A. Next line gives row index k.': mat('dec', AFTER, 'k'),
    'One integer matrix A. Next line gives row index k.': mat('int', AFTER, 'k'),
    'One decimal matrix A. Next line gives column index k.': mat('dec', AFTER, 'k'),
    'One integer matrix A. Next line gives column index k.': mat('int', AFTER, 'k'),
    'One decimal matrix A. Next line gives decimal x.': mat('dec', 'x = float(data[m * n + 2])\n', 'x'),
    'One integer matrix A. Next line gives row indices p, q.': mat('int', AFTER2, 'p, q'),
    'One integer matrix A. Next line gives column indices p, q.': mat('int', AFTER2, 'p, q'),
    'One integer matrix A. Next line gives a mode.': mat('int', 'mode = data[m * n + 2]\n', 'mode in ("B", "I")', says='the size or the mode is wrong'),
    'Integer matrices A and B, each with its own dimensions.': '''

def matrix(data):            # read one matrix; return its rows and what comes after it
    m, n = int(data[0]), int(data[1])
    nums = list(map(int, data[2:m * n + 2]))
    ?m=size, n=size; len(nums) == m * n | the size is wrong
    ?each int nums v
    return [nums[i * n:(i + 1) * n] for i in range(m)], data[m * n + 2:]


a, data = matrix(data)
b, data = matrix(data)
''',
    'One square integer matrix A. Next line gives one region code.': mat('int', 'code = data[n * n + 1]\n', REGION, True, 'n or the code is wrong'),
    'One square decimal matrix A. Next line gives one region code.': mat('dec', 'code = data[n * n + 1]\n', REGION, True, 'n or the code is wrong'),
    'One square integer matrix A. Next line gives an integer k.': mat('int', 'k = int(data[n * n + 1])\n', 'k', True),
    'One square integer matrix A. Next line gives row indices p, q.': mat('int', 'p, q = map(int, data[n * n + 1:n * n + 3])\n', 'p, q', True),
    'One square integer matrix A. Next line gives column indices p, q.': mat('int', 'p, q = map(int, data[n * n + 1:n * n + 3])\n', 'p, q', True),
    'Integer n once, then n rows of A and n rows of B, each with n integers.': '''n = int(data[0])
nums = list(map(int, data[1:2 * n * n + 1]))
?n; len(nums) == 2 * n * n | the size is wrong
?each int nums aᵢⱼ
rows = [nums[i * n:(i + 1) * n] for i in range(2 * n)]
a, b = rows[:n], rows[n:]
''',
    PLINE: POLY,
    PLINE + ' Line 2 gives Q in the same format.': HIGH + '''m = int(data[n + 2])
q = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order
for size, c in ((n, p), (m, q)):
    ?size=n; len(c) == size + 1; c[0] != 0 or size == 0 | a degree is wrong
    ?each int c aⱼ | a coefficient is out of range
''',
    PLINE + ' Line 2 gives integer k.': HIGH + 'k = int(data[n + 2])\n?n, k\nif n > 0 and p[0] == 0:\n    raise ValueError("the leading coefficient is 0")\n?each int p aⱼ | a coefficient is out of range\n',
    PLINE + ' Line 2 gives integer x.': HIGH + 'x = int(data[n + 2])\n?n, x\nif n > 0 and p[0] == 0:\n    raise ValueError("the leading coefficient is 0")\n?each int p aⱼ | a coefficient is out of range\n',
    PLINE + ' Line 2 gives integers l, r.': HIGH + 'l, r = map(int, data[n + 2:n + 4])\n?n; l, r\nif n > 0 and p[0] == 0:\n    raise ValueError("the leading coefficient is 0")\n?each int p aⱼ | a coefficient is out of range\n',
    'Integers p, q representing p/q.': 'p, q = map(int, data[:2])\n?p, q; q != 0\n',
    'Integers w, p, q representing w + p/q.': 'w, p, q = map(int, data[:3])\n?w, p, q\n',
    'Two fractions p/q, u/v as four integers p, q, u, v.': 'p, q, u, v = map(int, data[:4])\n?p, q, u, v\n',
    'Two mixed numbers, one per line. Integers w, p, q representing w + p/q.': 'w1, p1, q1, w2, p2, q2 = map(int, data[:6])\n?w1=w, p1=p, w2=w, p2=p\n?q1=q, q2=q\n',
    'Integers a, n for axⁿ.': 'a, n = map(int, data[:2])\n?a, n\n',
    'Integers a, n for axⁿ. Append an integer k.': 'a, n, k = map(int, data[:3])\n?a, n, k\n',
    'Integers a, n, b, m for axⁿ and bxᵐ.': 'a, n, b, m = map(int, data[:4])\n?a, b\n?n, m\n',
    'Integers a, n, x.': 'a, n, x = map(int, data[:3])\n?a, n, x\n',
    'Integers a, b, n.': 'a, b, n = map(int, data[:3])\n?a, b, n\n',
    'Decimals a, b for a + bi.': 'a, b = map(float, data[:2])\n?a, b\n',
    'Decimals a, b, c, d for a + bi and c + di.': 'a, b, c, d = map(float, data[:4])\n?a, b, c, d\n',
    'Decimals a, b, c for ax + by + c = 0.': 'a, b, c = map(float, data[:3])\n?a, b, c\n',
    'Decimal coordinates x, y.': 'x, y = map(float, data[:2])\n?x, y\n',
    'Decimal coordinates x, y, z.': 'x, y, z = map(float, data[:3])\n?x, y, z\n',
    'Two 2D points on one line. Decimal coordinates x, y. Repeat the coordinates for the second point.': 'x1, y1, x2, y2 = map(float, data[:4])\n?x1, y1, x2, y2\n',
    'Two 3D points on one line. Decimal coordinates x, y, z. Repeat the coordinates for the second point.': 'x1, y1, z1, x2, y2, z2 = map(float, data[:6])\n?x1, y1, z1, x2, y2, z2\n',
    'Decimals x, y, r for center and radius.': 'x, y, r = map(float, data[:3])\n?x, y, r\n',
    'Decimals x, y, r for center and radius. Line 2 gives the second center and radius in the same order.': 'x1, y1, r1, x2, y2, r2 = map(float, data[:6])\n?x1, y1, x2, y2\n?r1=r, r2=r\n',
    'Decimals x, y, r for center and radius. Line 2 gives the point in 2 dimensions.': 'x, y, r, px, py = map(float, data[:5])\n?x, y, px, py\n?r\n',
    'Decimals x, y, z, r for center and radius.': 'x, y, z, r = map(float, data[:4])\n?x, y, z\n?r\n',
    'Decimals x, y, z, r for center and radius. Line 2 gives the second center and radius in the same order.': 'x1, y1, z1, r1, x2, y2, z2, r2 = map(float, data[:8])\n?x1, y1, z1, x2, y2, z2\n?r1=r, r2=r\n',
    'Decimals x, y, z, r for center and radius. Line 2 gives the point in 3 dimensions.': 'x, y, z, r, px, py, pz = map(float, data[:7])\n?x, y, z, px, py, pz\n?r\n',
    'Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.': 'x1, y1, x2, y2, x3, y3 = map(float, data[:6])\n?x1, y1, x2, y2, x3, y3\n',
    'Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C. Line 2 gives two decimal coordinates for P.': 'x1, y1, x2, y2, x3, y3, px, py = map(float, data[:8])\n?x1, y1, x2, y2, x3, y3, px, py\n',
    'Three decimals a, b, c.': 'a, b, c = map(float, data[:3])\n?a, b, c\n',
    'Two decimals a, b.': 'a, b = map(float, data[:2])\n?a, b\n',
    'One decimal x.': 'x = float(data[0])\n?x\n',
    'An integer month m.': 'm = int(data[0])\n?m\n',
    'Integer T.': 'T = int(data[0])\n?T\n',
    'Integer t in thousands.': 't = int(data[0])\n?t\n',
    'Two letters a, b.': '''a, b = data[:2]
if not (len(a) == len(b) == 1 and "A" <= a <= b <= "Z"):
    raise ValueError("a and b must be capital letters, in order")
''',
    'Integers a, b, c, d, e, f.': 'a, b, c, d, e, f = map(int, data[:6])\n?a, b, c, d, e, f\n',
    'Integers m, y for month and year.': 'm, y = map(int, data[:2])\n?m, y\n',
    'A date in day, month, year order.': DATE1,
    'A date in day, month, year order. Repeat on line 2.': f'''from datetime import date

d1, m1, y1, d2, m2, y2 = map(int, data[:6])
date(y1, m1, d1)             {NODATE}
date(y2, m2, d2)
''',
    'Integer year y.': 'y = int(data[0])\n?y\n',
    'Integers y, k.': '''from datetime import date

y, k = map(int, data[:2])
if not 1 <= k <= (date(y, 12, 31) - date(y, 1, 1)).days + 1:   # 365 or 366
    raise ValueError("there is no such day")
''',
    'Decimal x and integer n.': 'x, n = float(data[0]), int(data[1])\n?x, n\n',
    'Integers x, y.': 'x, y = map(int, data[:2])\n?x, y\n',
    'Integer height h followed by the shape and fill codes.': 'h, shape, fill = int(data[0]), data[1], data[2]\n?h; shape in ("C", "L"); fill in ("S", "H") | h or a code is wrong\n',
    'Rows m, columns n, then S for solid or H for hollow.': 'm, n, fill = int(data[0]), int(data[1]), data[2]\n?m, n; fill in ("S", "H") | m, n or the code is wrong\n',
    'A full name on line 1 and two decimal marks on line 2.': '''name = " ".join(data[:-2])      # the name may have several words
math, literature = float(data[-2]), float(data[-1])
if not (1 <= len(name) <= 50 and 0 <= math <= 10 and 0 <= literature <= 10):
    raise ValueError("the name or a mark does not fit")
''',
    'One decimal array A. Next line gives a decimal x.': arr('dec', 'x = float(data[n + 1])\n', 'x'),
    'One decimal array A. Next line gives decimals l, r.': arr('dec', 'l, r = map(float, data[n + 1:n + 3])\n', 'l, r'),
    'One integer array A. Next line gives an integer x.': arr('int', 'x = int(data[n + 1])\n', 'x'),
    'One integer array A. Next line gives integers l, r.': arr('int', 'l, r = map(int, data[n + 1:n + 3])\n', 'l, r'),
    'One integer array A. Next line gives integers k, x.': arr('int', 'k, x = map(int, data[n + 1:n + 3])\n', 'k, x'),
    'One integer array A. Next line gives integer k.': arr('int', 'k = int(data[n + 1])\n', 'k'),
    'One integer array A. Next line gives integer M.': arr('int', 'M = int(data[n + 1])\n', 'M'),
    'Two integer arrays A, B, each with its own length.': '''n = int(data[0])
a = list(map(int, data[1:n + 1]))
m = int(data[n + 1])
b = list(map(int, data[n + 2:n + m + 2]))
?n, m; len(b) == m | a count is wrong
?each int a + b v
''',
    'An exercise number on line 1, then its complete input.': '''number, rest = int(data[0]), data[1:]
if not 82 <= number <= 113:
    raise ValueError("there is no such exercise here")
''',
}
