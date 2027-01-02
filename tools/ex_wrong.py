"""Wrong inputs for the practice problems, and right ones that look odd. ex_gen.py adds them to the tests.

An input that does not follow the Input line and the Limits of a problem must stop the program with an error (see
ex_read.py). Every problem gets inputs of four kinds that break the rules, made from one of its own cases:
   bad    text where a number should be (ex_gen.py makes these)
   out    just past a limit: one too small, one too large, no numbers at all, one more than allowed, a rule that is broken;
          and a 0 and a negative number for every one that must be positive, for a count or a size, too
   miss   nothing at all, or a part is missing
   over   numbers no program should go on with: 31 digits, 1e400 (a float makes inf of it), nan
and one of the kind odd: the same numbers as in the case, written in ways that Python reads, too: +7, 007, .5, 1e2.

wrong_for() makes them for the usual kinds of input. The others are written out in WRONG, by the Input line. A long input is
a recipe, as in ex_gen.py: ⟦i,count,low,high,seed,width,options⟧ or ⟦r,count,text⟧.
"""
import re
from ex_read import CHAIN, PAIRS, PLINE, python

HUGE = '1' + '0' * 30
DIGITS31, FLOAT400, NAN = 'A number with 31 digits', 'A number too large for a float', 'nan, which stands for “not a number”'
NOTHING, LAST = 'No input at all', 'The last number is missing'
LOW, HIGH = 'Just below the smallest allowed value', 'Just above the largest allowed value'
ODD = 'The same numbers, written in unusual ways'


def ranges(text, env):
    """The numeric limits of a Limits line, {name: (low, high, low itself is not allowed)}. env has the values of n and m."""
    out = {}
    for lo, a, names, b, second, c, hi in CHAIN.findall(text):
        try:
            lo, hi = (eval(python(x), {}, env) for x in (lo, hi))
        except NameError:
            continue
        for name in names.split(', ') + [second] * bool(second):
            out[name] = (lo, hi - 1 if c == '<' and not second else hi, a == '<')
    return out


def spots(kind, words):
    """What each word of an input is: [(name in the limits, 'i' for an integer or 'd' for a decimal number)]."""
    def named(names):
        return [(x.rstrip('.'), 'd' if x.endswith('.') else 'i') for x in names.replace('/', ' ').split()]
    if kind.startswith(':'):
        return named(kind[1:])
    if kind == 'n':
        return [('n', 'i')]
    kind, _, more = kind.partition('|')
    if kind.startswith('poly'):
        n = int(words[0])
        out = [('n', 'i')] + [('aⱼ', 'i')] * (n + 1)
        return out + ([('n', 'i')] + [('aⱼ', 'i')] * (len(words) - n - 3) if more == 'q' else named(more))
    t = 'd' if kind.endswith('d') else 'i'
    if kind.startswith('arr'):
        n = int(words[0])
        out = [('n', 'i')] + [('aᵢ', t)] * n
        return out + ([('n', 'i')] + [('aᵢ', t)] * (len(words) - n - 2) if more == '2' else named(more))
    n = int(words[0])
    out = [('n', 'i')] + [('aᵢⱼ', t)] * (n * n) if kind.startswith('sq') else [('m', 'i'), ('n', 'i')] + [('aᵢⱼ', t)] * (n * int(words[1]))
    after = {'': '', '2': None, 'rk': 'k', 'ck': 'k', 'rpq': 'p q', 'cpq': 'p q', 'x': 'x.', 'mode': None, 'code': None}[more]
    return out + ([('aᵢⱼ', t)] * (n * n) if more == '2' else [] if after is None else named(after))


def put(base, change):
    """The case with other words in some places: change = {position: word}, None takes the word out."""
    i, out = -1, []
    for line in base.split('\n'):
        row = []
        for w in line.split():
            i += 1
            w = change.get(i, w)
            if w is not None:
                row.append(w)
        out.append(' '.join(row))
    return '\n'.join(out)


def wrong_for(kind, text, base, seed):
    """[(kind of test, what it checks, input)] for an exercise of a usual kind with this Limits line, from one of its cases."""
    words = base.split()
    what = spots(kind, words)
    env = {name: int(w) for (name, t), w in reversed(list(zip(what, words))) if name in ('n', 'm')}
    lim = ranges(text, env)
    every = lim.get('v') or lim.get('s')
    at = {}
    for i, (name, _) in enumerate(what):
        at.setdefault(name, []).append(i)
    head, _, more = kind.partition('|')
    group = 'one' if head == 'n' or head[0] == ':' else 'poly' if head == 'poly' else 'arr' if head.startswith('arr') else 'mat'
    out = []

    tried = set()                                  # (position, the sign of a wrong number there)

    def add(cat, note, change):
        if cat == 'out' and isinstance(change, dict) and len(change) == 1:
            (i, v), = change.items()
            if re.match(r'-?[\d.]+$', v):
                tried.add((i, (float(v) > 0) - (float(v) < 0)))
        out.append((cat, note, change if isinstance(change, str) else put(base, change)))

    def past(value, t, by):
        return f'{value + by * 0.01:.2f}' if t == 'd' else str(value + by)
    # one step past the limits: the first number of a group goes below, the last one above
    fractions = 'q ≠ 0' in text or 'nonzero' in text and group == 'one' or 'w, p' in text
    groups = {}
    for name in at:
        if not (group != 'one' and name in ('n', 'm')):
            groups.setdefault(lim.get(name, every) or lim[f'∣{name}∣'], []).append(name)
    single = group == 'one' and len(what) == 1
    for (lo, hi, open_) in groups:
        names = groups[(lo, hi, open_)]
        first, last = at[names[0]][0], at[names[-1]][-1]
        entry = names[0].startswith('a') and len(names[0]) > 1
        t = what[first][1]
        size = re.search(r'≤ ∣n∣ ≤', text)
        if size:                                   # 10 ≤ ∣n∣ ≤ 99
            out += [('out', 'One digit too few', str(lo - 1)), ('out', 'One digit too few, below zero', str(1 - lo)), ('out', 'One digit too many', str(hi + 1)), ('out', 'One digit too many, below zero', str(-hi - 1)), ('out', 'Zero', '0')]
            break
        low = '0' if open_ else past(lo, t, -1)
        a, b = (LOW, HIGH) if single else ('A number just below the limits', 'A number just above the limits') if entry else (f'{names[0]} is just below its limits', f'{names[-1]} is just above its limits')
        if fractions and lo == 1 and names[0].startswith('q'):
            a = 'The denominator is 0'
        if open_:
            a = 'The radius is 0'
        add('out', a, {first: low})
        if single and lo > 0:
            add('out', 'A negative number', {0: '-7'})
        if open_:
            add('out', 'A negative radius', {first: '-1'})
        add('out', b, {last: past(hi, t, 1)})
    # a 0 and a negative number, for every one that must be positive
    for name, where in at.items():
        lo, _, open_ = lim.get(name, every) or (-1, 0, 0)
        if lo < 0 or group != 'one' and name in ('n', 'm'):
            continue
        what_ = 'A value' if name[0] == 'a' and len(name) > 1 else 'The radius' if open_ else 'The denominator' if fractions and name in 'qv' else name
        for i in where[:2] if len(where) == 2 else where[:1]:
            says = what_ if i == where[0] else what_.replace('The ', 'The second ') if ' ' in what_ else f'The second {name}'
            if (lo > 0 or open_) and (i, 0) not in tried:
                add('out', 'Zero' if single else f'{says} is 0', {i: '0'})
            if (i, -1) not in tried:
                add('out', 'A negative number' if single else f'{says} is negative', {i: '-3'})
    # rules that are no ranges
    if '(x, n) ≠ (0, 0)' in text:
        add('out', 'x and n are both 0', '0 0')
    if 'Exclude 0⁰' in text:
        add('out', '0 to the power of 0', '0 0 0')
    if 'a and b cannot both be zero' in text:
        add('out', 'a and b are both 0', '0 0 5')
    if 'q ≠ 0' in text:
        add('out', 'The denominator is 0', {at['q'][0]: '0'})
    if 'Both q and v must be nonzero' in text:
        add('out', 'The first denominator is 0', {at['q'][0]: '0'})
        add('out', 'The second denominator is 0', {at['v'][0]: '0'})
    if 'noncollinear' in text:
        rest = base.split('\n')[1:]
        add('out', 'The three vertices lie on one line', '\n'.join(['0 0 1 1 3 3'] + rest))
        add('out', 'Two vertices are the same point', '\n'.join(['2 1 2 1 5 7'] + rest))
    if re.search(r'≤ l [≤<] r ≤', text):
        t = what[at['l'][0]][1]
        add('out', 'l is larger than r', {at['l'][0]: '2.5' if t == 'd' else '3', at['r'][0]: '-1'})
        if 'l < r' in text:
            add('out', 'l and r are equal', {at['l'][0]: '1', at['r'][0]: '1'})
    if '≤ a ≤ b ≤' in text:
        add('out', 'a is larger than b', '5 3')
    if 'ondecreasing' in text:                     # one step down at the end of the (last) array
        i = at['aᵢ'][-1]
        n = '3\n1 5 4' if more == '2' else None
        add('out', 'The numbers are not sorted', '3\n1 2 5\n' + n if n else '3\n1 5 4\n' + ' '.join(words[i + 1:]))
    if 'All entries differ' in text:
        add('out', 'Two equal numbers', {at['aᵢ'][-1]: words[at['aᵢ'][0]]})
    # sizes, and what is missing
    rest = '\n' + ' '.join(words[i] for i in range(len(words)) if i >= len(what) or i > max(at.get('aᵢ', at.get('aᵢⱼ', at.get('aⱼ', [0]))))) if more and more not in '2q' else ''
    add('miss', NOTHING, '')
    if group == 'one':
        if len(words) > 1:
            add('miss', LAST, {len(words) - 1: None})
    elif group == 'arr':
        lo, hi, _ = lim['n']
        same = '\n' + '\n'.join(base.split('\n')[2:]) if more == '2' else rest
        few = {0: 'No numbers: the count is 0', 1: 'One number, but there must be more', 2: 'Two numbers, but there must be more'}
        if lo > 0:
            add('out', few[lo - 1], f'{lo - 1}\n{" ".join("5 8".split()[:lo - 1])}'.rstrip('\n') + same)
        if lo > 1:
            add('out', few[0], '0' + same)
        add('out', 'A negative count', '-1' + same)
        opt = 's' * ('ondecreasing' in text) + 'u' * ('All entries differ' in text)
        add('out', 'One number more than the limits allow', f'{hi + 1}\n⟦i,{hi + 1},0,9,{seed}{",0," + opt if opt else ""}⟧' + same)
        add('miss', 'A number is missing', {at['aᵢ'][-1]: None})
        if more == '2':
            add('out', 'The second array is empty', '\n'.join(base.split('\n')[:2]) + '\n0')
            add('out', 'The second count is negative', '\n'.join(base.split('\n')[:2]) + '\n-1')
            add('miss', 'The second array is missing', '\n'.join(base.split('\n')[:2]))
        elif rest:
            add('miss', LAST, {len(words) - 1: None})
    elif group == 'mat':
        hi = lim['n'][1]
        if head.startswith('sq'):
            lo = lim['n'][0]
            add('out', 'The size is just below its limits', (f'{lo - 1}\n' + '\n'.join(' '.join(['1'] * (lo - 1)) for _ in range((lo - 1) * (2 if more == '2' else 1)))).rstrip('\n') + rest)
            if lo > 1:
                add('out', 'The size is 0', '0' + rest)
            add('out', 'A negative size', '-2' + rest)
            two = 2 if more == '2' else 1
            add('out', 'The size is just above its limits', f'{hi + 1}\n⟦i,{(hi + 1) ** 2 * two},0,9,{seed},{hi + 1}⟧' + rest)
        else:
            add('out', 'A matrix without rows', '0 3' + rest)
            add('out', 'A matrix without columns', '3 0' + rest)
            add('out', 'A negative number of rows', '-2 3' + rest)
            add('out', 'A negative number of columns', '3 -2' + rest)
            add('out', 'One row more than the limits allow', f'{hi + 1} 1\n⟦i,{hi + 1},1,9,{seed},1⟧' + rest)
            add('out', 'One column more than the limits allow', f'1 {hi + 1}\n⟦i,{hi + 1},1,9,{seed}⟧' + rest)
        add('miss', 'A number is missing', {at['aᵢⱼ'][-1]: None})
        if more and more != '2':
            add('miss', 'The last line is missing', '\n'.join(base.split('\n')[:-1]))
        if more == 'mode':
            add('out', 'There is no mode X', {len(words) - 1: 'X'})
        if more == 'code':
            add('out', 'There is no such code', {len(words) - 1: 'LU'})
            add('out', 'A code in small letters', {len(words) - 1: 'mu'})
    else:                                          # a polynomial
        hi = lim['n'][1]
        line2 = '\n' + '\n'.join(base.split('\n')[1:]) if '\n' in base else ''
        add('out', 'A negative degree', '-1' + line2)
        add('out', 'The degree is just above its limits', f'{hi + 1}' + ' 1' * (hi + 2) + line2)
        add('out', 'The leading coefficient is 0', '2 0 3 -1' + line2)
        add('miss', 'A coefficient is missing', '3 1 2 5' if not line2 else '3 1 2 5' + ('' if more != 'q' else '\n1'))
        if line2:
            add('miss', 'Line 2 is missing', base.split('\n')[0])
    # numbers no program should go on with
    value = next(i for i in reversed(range(len(what))) if what[i][0] not in ('n', 'm') or group == 'one')
    if any(t == 'd' for _, t in what):
        value = max(i for i, (_, t) in enumerate(what) if t == 'd')
        out += [('over', FLOAT400, put(base, {value: '1e400'})), ('over', NAN, put(base, {value: 'nan'}))]
    else:
        add('over', DIGITS31, {value: ('-' if seed % 2 and every is None and lim.get(what[value][0], (0,))[0] < 0 else '') + HUGE})
    if group != 'one':
        add('over', 'A size with 31 digits' if group == 'mat' else 'A degree with 31 digits' if group == 'poly' else 'A count with 31 digits', {0: HUGE})
    return out


def odd(kind, base):
    """The same case with its numbers written in other ways that Python reads."""
    words, change, k = base.split(), {}, 0
    for i, (_, t) in enumerate(spots(kind, words)):
        w, minus = words[i].lstrip('-'), '-' if words[i].startswith('-') else ''
        if t == 'i':
            new = minus + '0' + w if minus else ('-0', '+0')[k % 2] if w == '0' else ('+', '00', '+0')[k % 3] + w
        elif '.' in w:
            whole, _, part = w.partition('.')
            new = (minus or '+' * (k % 2)) + (whole if whole != '0' else '') + '.' + part + '0' * (k % 3)
        elif w.endswith('00') and w.strip('0'):
            new = minus + w.rstrip('0') + 'e' + str(len(w) - len(w.rstrip('0')))
        else:
            new = (minus or '+' * (k % 2)) + (w + '.' if k % 3 else w + '.0' if w != '0' else '.0')
        change[i] = new
        k += 1
        if k >= 7:                                 # that is odd enough
            break
    return put(base, change)


# ---------- inputs of other kinds ----------
def dates(tail=''):
    """Dates that do not exist, with the rest of an input behind them."""
    return [('out', note, date + tail) for note, date in (
        ('29 February in a common year', '29 2 2023'), ('29 February in a century year without a leap day', '29 2 1900'), ('31 April', '31 4 2024'),
        ('Day 0', '0 5 2024'), ('A negative day', '-5 5 2024'), ('Month 0', '5 0 2024'), ('A negative month', '5 -5 2024'), ('Month 13', '1 13 2024'),
        ('Year 0', '1 1 0'), ('A negative year', '1 1 -2024'), ('Year 10000', '1 1 10000'))] + [
            ('miss', NOTHING, ''), ('miss', 'The year is missing', '29 2'), ('over', DIGITS31, f'1 1 {HUGE}{tail}')]


def wrong_fields(fields, values):
    """Wrong values for the fields of one record: [(kind, what it checks, {position: value})]."""
    out, at = [], {k: [i for i, f in enumerate(fields) if f[1] == k] for k in ('str', 'int', 'float', 'date', 'time')}
    for i in sorted({(at['str'] or [None])[0], (at['str'] or [None])[-1]} - {None}):
        most = int(fields[i][2])
        out.append(('out', f'{fields[i][0]} has {most + 1} characters', {i: ('Abcdefghi ' * most)[:most] + 'z'}))
    numbers = at['int'] + at['float']
    for i in sorted(numbers):                      # the first number goes just below its limits, all the others just above
        name, kind, lim = fields[i]
        lo, hi = lim.split('..')
        step = 0.01 if kind == 'float' else 1
        low, high = eval(lo.rstrip('<')), eval(hi)
        show = (lambda v: f'{v:.2f}') if kind == 'float' else str
        under = '0' if '<' in lo else show(low - step)
        if i == numbers[0]:
            out.append(('out', f'{name} is just below its limits', {i: under}))
        if i != numbers[0] or len(numbers) == 1:
            out.append(('out', f'{name} is just above its limits', {i: show(high + step)}))
        if (low > 0 or '<' in lo) and (i, under) != (numbers[0], '0'):
            out.append(('out', f'{name} is 0', {i: '0'}))
        if i != numbers[0] or under == '0':
            out.append(('out', f'{name} is negative', {i: '-3'}))
    if at['date']:
        i = at['date'][0]
        out += [('out', 'A date that does not exist', {i: '29 2 2023'}), ('out', 'Month 13', {i: '1 13 2024'}), ('out', 'Month 0', {i: '5 0 2024'}), ('out', 'A negative day', {i: '-5 5 2024'}), ('miss', 'The year is missing', {i: '29 2'})]
    if at['time']:
        i = at['time'][0]
        out += [('out', 'Hour 24', {i: '24:00'}), ('out', 'Minute 60', {i: '12:60'}), ('out', 'A negative hour', {i: '-1:30'}), ('out', 'A negative minute', {i: '12:-5'})]
    if at['int']:
        out.append(('over', DIGITS31, {at['int'][-1]: HUGE}))
    if at['float']:
        out += [('over', FLOAT400, {at['float'][-1]: '1e400'}), ('over', NAN, {at['float'][-1]: 'nan'})]
    k, change = 0, {}
    for i, (_, kind, _) in enumerate(fields):
        if kind in ('int', 'float'):
            change[i] = ('+0', '00')[k % 2] + values[i] if kind == 'int' else '+' + values[i] + ('0' if '.' in values[i] else '.')
            k += 1
    if at['date'] and not change:
        change[at['date'][0]] = ' '.join('0' + v for v in values[at['date'][0]].split())
    if change:
        out.append(('odd', ODD, change))
    return out


def swap(values, change):
    return ';'.join(change.get(i, v) for i, v in enumerate(values))


def wrong_record(fields, base, more=()):
    """Wrong inputs for one record, made from a right one. more: other ones, for a rule between its fields."""
    values = base.split(';')
    return [(c, t, swap(values, ch)) for c, t, ch in wrong_fields(fields, values)] + [
        ('out', 'One field too many', base + ';7'), ('miss', NOTHING, ''), ('miss', 'The last field is missing', ';'.join(values[:-1])), *more]


def wrong_records(fields, base, most, first=0, more=()):
    """The same for a count and that many records: first is the number of fields in front of the count, and base has two."""
    head, *rows = base.split('\n')
    front = ''.join(v + ';' for v in head.split(';')[:first])
    most = eval(str(most))
    values = rows[-1].split(';')
    return [(c, t, '\n'.join([head] + rows[:-1] + [swap(values, ch)])) for c, t, ch in wrong_fields(fields, values)] + [
        ('out', 'A negative count', f'{front}-1'), ('out', 'The count is one too large', '\n'.join([f'{front}{len(rows) + 1}'] + rows)), ('out', 'The count is one too small', '\n'.join([f'{front}{len(rows) - 1}'] + rows)),
        ('out', 'One record more than the limits allow', f'{front}{most + 1}\n⟦r,{most + 1},{rows[0]}\n⟧'), ('miss', NOTHING, ''), ('miss', 'The last field is missing', base.rpartition(';')[0]),
        ('over', 'A count with 31 digits', '\n'.join([front + HUGE] + rows)), *more]


TOO_LONG, NOT_ASCII, TAB = 'One character more than the limits allow', 'A letter that is not ASCII', 'A tab, which is no printable character'
LONGER = '⟦r,142,Red fox⟧Red fox'                       # 142 * 7 + 7 = 1001 characters
FILES = [('out', NOT_ASCII, 'One café\nTwo'), ('out', TAB, 'One\ttwo'), ('out', TOO_LONG, '⟦r,625,A line of text.\n⟧x')]
FRACTION = [('out', 'A negative count', '-1'), ('out', 'The denominator is 0', '2\n1 2\n3 0'), ('out', 'A number just below the limits', '1\n-1000001 3'), ('out', 'A number just above the limits', '1\n1 1000001'),
            ('miss', NOTHING, ''), ('miss', LAST, '2\n1 2\n3'), ('miss', 'The last line is missing', '3\n1 2\n-3 4'), ('over', DIGITS31, f'1\n{HUGE} 7'), ('over', 'A count with 31 digits', f'{HUGE}\n1 2'), ('odd', ODD, '+2\n-01 002\n+3 +04')]
PAIR = [('out', 'A negative count', '-1'), ('out', 'A number just below the limits', '1\n-1000.01 3'), ('out', 'A number just above the limits', '1\n1 1000.01'),
        ('miss', NOTHING, ''), ('miss', LAST, '2\n1 2\n3'), ('over', FLOAT400, '1\n1e400 7'), ('over', NAN, '1\n1 nan'), ('over', 'A count with 31 digits', f'{HUGE}\n1 2'), ('odd', ODD, '+2\n-1.50 002\n+.5 1e2')]

WRONG = {
    'A date in day, month, year order.': dates() + [('odd', ODD, '+05 02 2024')],
    'A date in day, month, year order. Repeat on line 2.': dates('\n1 1 2024') + [('out', 'The second date does not exist', '1 1 2024\n30 2 2024'), ('miss', 'The second date is missing', '1 1 2024'), ('odd', ODD, '05 02 2024\n+7 +3 02023')],
    'A date in day, month, year order. Line 2 gives integer k.': dates('\n5') + [
        ('out', 'k is just below its limits', '1 1 2024\n-1'), ('out', 'k is just above its limits', '1 1 2024\n3652059'), ('miss', 'Line 2 is missing', '1 1 2024'), ('over', 'A number of days with 31 digits', f'1 1 2024\n{HUGE}'), ('odd', ODD, '+05 02 2024\n007')],
    'Integers y, k.': [('out', 'Day 366 of a common year', '2023 366'), ('out', 'Day 367 of a leap year', '2024 367'), ('out', 'Day 366 of a century year without a leap day', '1900 366'), ('out', 'Day 0', '2024 0'), ('out', 'A negative day', '2024 -5'), ('out', 'Year 0', '0 1'), ('out', 'A negative year', '-2024 5'),
                       ('out', 'Year 10000', '10000 1'), ('miss', NOTHING, ''), ('miss', LAST, '2024'), ('over', DIGITS31, f'2024 {HUGE}'), ('odd', ODD, '+2024 060')],
    PLINE + ' Line 2 gives integers l, r.': [
        ('out', 'A negative degree', '-1\n1 5'), ('out', 'The degree is just above its limits', '9 1 0 0 0 0 0 0 0 0 1\n1 5'), ('out', 'The leading coefficient is 0', '2 0 3 -1\n1 5'), ('out', 'A coefficient just below its limits', '1 -101 5\n1 5'), ('out', 'A coefficient just above its limits', '1 5 101\n1 5'),
        ('out', 'l is just below its limits', '1 1 -3\n-1001 5'), ('out', 'r is just above its limits', '1 1 -3\n1 1001'), ('out', 'l is larger than r', '1 1 -3\n5 1'), ('out', 'l and r are equal', '1 1 -3\n3 3'), ('miss', NOTHING, ''), ('miss', 'A coefficient is missing', '3 1 2 5\n1 5'),
        ('miss', 'Line 2 is missing', '1 1 -3'), ('miss', LAST, '1 1 -3\n1'), ('over', DIGITS31, f'1 1 -3\n1 {HUGE}'), ('over', 'A degree with 31 digits', f'{HUGE} 1 -3\n1 5'), ('odd', ODD, '+01 001 -03\n-0 +5')],
    'Two letters a, b.': [('out', 'Digits instead of letters', '1 5'), ('out', 'Small letters', 'c f'), ('out', 'The letters are in the wrong order', 'F C'), ('out', 'Two letters in one word', 'A BC'), ('out', NOT_ASCII, 'A É'),
                          ('miss', NOTHING, ''), ('miss', 'The second letter is missing', 'A'), ('out', 'A word with 1,000 letters', '⟦r,1000,A⟧ Z')],
    'Integer height h followed by the shape and fill codes.': [('out', 'h is just below its limits', '0 C S'), ('out', 'h is negative', '-3 C S'), ('out', 'h is just above its limits', '101 C S'), ('out', 'There is no such shape', '5 X S'), ('out', 'There is no such fill', '5 L X'),
                                                               ('out', 'A code in small letters', '5 c s'), ('miss', NOTHING, ''), ('miss', 'The fill is missing', '5 C'), ('over', DIGITS31, f'{HUGE} C S'), ('odd', ODD, '+04 C H')],
    'Rows m, columns n, then S for solid or H for hollow.': [('out', 'm is just below its limits', '0 5 S'), ('out', 'n is just below its limits', '5 0 S'), ('out', 'm is negative', '-4 5 S'), ('out', 'n is negative', '5 -4 H'), ('out', 'm is just above its limits', '101 5 H'), ('out', 'n is just above its limits', '5 101 H'),
                                                             ('out', 'There is no such fill', '4 5 X'), ('miss', NOTHING, ''), ('miss', 'The fill is missing', '4 5'), ('over', DIGITS31, f'5 {HUGE} S'), ('odd', ODD, '+04 005 H')],
    'A full name on line 1 and two decimal marks on line 2.': [('out', 'A mark just below 0', 'An\n-0.01 5'), ('out', 'The second mark is negative', 'An\n5 -3'), ('out', 'A mark just above 10', 'An\n5 10.01'), ('out', 'A name with 51 characters', '⟦r,10,Anna ⟧Bo\n5 5'), ('miss', NOTHING, ''),
                                                               ('miss', 'The name is missing', '5 7.5'), ('miss', 'A mark is missing', 'An\n5'), ('over', FLOAT400, 'An\n5 1e400'), ('over', NAN, 'An\nnan 5'), ('odd', ODD, 'Mai Anh\n+7.50 .5')],
    'An exercise number on line 1, then its complete input.': [('out', 'Just below the first exercise', '81\n5'), ('out', 'Just above the last exercise', '114\n5'), ('out', 'Exercise number 0', '0\n5'), ('out', 'A negative exercise number', '-85\n12'), ('out', 'A month that does not exist, for exercise 85', '85\n13'), ('out', 'A date that does not exist, for exercise 104', '104\n31 4 2024'),
                                                               ('miss', NOTHING, ''), ('miss', 'The input of the exercise is missing', '85'), ('over', 'An input with 31 digits', f'93\n{HUGE}'), ('over', 'An exercise number with 31 digits', f'{HUGE}\n5'), ('odd', ODD, '+085\n+07')],
    'One line of space-separated integer node values. A dot represents an empty subtree.': [('out', 'A value just below the limits', '-1000001 . .'), ('out', 'A value just above the limits', '1 . 1000001 . .'), ('out', 'One node more than the limits allow', '⟦r,401,1 . ⟧.'),
                                                                                             ('out', 'More words after the end of the tree', '1 . . 2 . .'), ('miss', NOTHING, ''), ('miss', 'The last subtree is missing', '5 3 . . 8 .'), ('over', DIGITS31, f'1 {HUGE} . . .'), ('odd', ODD, '+5 003 . . -01 . .')],
    PAIRS + 'Integers p, q representing p/q.': FRACTION + [('out', 'One fraction more than the limits allow', '10001\n⟦r,10001,1 2\n⟧')],
    'Count n on line 1, followed by n pairs p, q for p/q, one pair per line.': FRACTION + [('out', 'One fraction more than the limits allow', '401\n⟦r,401,1 2\n⟧')],
    PAIRS + 'Decimals a, b for a + bi.': PAIR + [('out', 'One number more than the limits allow', '10001\n⟦r,10001,1 2\n⟧')],
    PAIRS + 'Decimal coordinates x, y.': PAIR + [('out', 'One point more than the limits allow', '10001\n⟦r,10001,1 2\n⟧')],
    'Line 1 gives n. An optional second line gives n distinct integers.': [('out', LOW, '0'), ('out', HIGH, '9'), ('out', 'A negative count', '-3'), ('out', 'Two equal numbers', '3\n1 2 1'), ('out', 'A number just below the limits', '2\n-101 5'), ('out', 'A number just above the limits', '2\n5 101'),
                                                                           ('miss', NOTHING, ''), ('miss', 'A number is missing', '3\n1 2'), ('over', DIGITS31, f'2\n1 {HUGE}'), ('over', 'A count with 31 digits', HUGE), ('odd', ODD, '+3\n007 +1 -02')],
    'One line gives column c and optionally row r. If r is omitted, use row 1.': [('out', 'c is just below its limits', '0'), ('out', 'c is just above its limits', '9'), ('out', 'c is negative', '-3'), ('out', 'r is just below its limits', '3 0'), ('out', 'r is negative', '3 -2'), ('out', 'r is just above its limits', '3 9'),
                                                                                  ('miss', NOTHING, ''), ('over', DIGITS31, f'3 {HUGE}'), ('odd', ODD, '+3 004')],
    'Integers b, n.': [('out', 'A number of bits that no computer here has', '8 5'), ('out', 'One bit too many', '65 5'), ('out', 'b is 0', '0 5'), ('out', 'b is negative', '-32 5'), ('out', 'n is just below its limits', '64 -1'), ('out', 'n is just above its limits', '64 1000000001'), ('miss', NOTHING, ''), ('miss', LAST, '64'), ('over', DIGITS31, f'64 {HUGE}'), ('odd', ODD, '+32 0010')],
    'One integer array A. Next line gives the command, k and integer x except for DEL.': [
        ('out', 'There is no such command', '3\n5 7 9\nMUL 1 2'), ('out', 'A command in small letters', '3\n5 7 9\ndel 1'), ('out', 'k is just below its limits', '3\n5 7 9\nDEL 0'), ('out', 'k is negative', '3\n5 7 9\nDEL -1'), ('out', 'k is just above its limits', '3\n5 7 9\nDEL 4'),
        ('out', 'k is just above its limits, for INS', '3\n5 7 9\nINS 5 1'), ('out', 'x is just above its limits', '3\n5 7 9\nADD 1 1000001'), ('out', 'A number just below the limits', '3\n-1000001 7 9\nDEL 1'), ('out', 'No numbers: the count is 0', '0\nINS 1 5'), ('out', 'A negative count', '-1\nINS 1 5'),
        ('miss', NOTHING, ''), ('miss', 'A number is missing', '3\n5 7\nDEL 1'), ('miss', 'x is missing', '3\n5 7 9\nADD 1'), ('miss', 'The command is missing', '3\n5 7 9'), ('over', DIGITS31, f'3\n5 7 9\nADD 1 {HUGE}'), ('over', 'A count with 31 digits', f'{HUGE}\n5 7 9\nDEL 1'),
        ('odd', ODD, '+3\n+5 007 -09\nADD 02 +4')],
    'One integer matrix A. Next line gives INS or DEL, R or C, integer k, then the new values for INS only.': [
        ('out', 'There is no such command', '2 2\n1 2\n3 4\nADD R 1 5 6'), ('out', 'Neither a row nor a column', '2 2\n1 2\n3 4\nDEL X 1'), ('out', 'k is just below its limits', '2 2\n1 2\n3 4\nDEL R 0'), ('out', 'k is negative', '2 2\n1 2\n3 4\nDEL C -1'), ('out', 'k is just above its limits', '2 3\n1 2 3\n4 5 6\nDEL R 3'),
        ('out', 'k is just above its limits, for INS', '2 2\n1 2\n3 4\nINS C 4 5 6'), ('out', 'One number too many in the new row', '2 2\n1 2\n3 4\nINS R 1 5 6 7'), ('out', 'A number just above the limits', '2 2\n1 2\n3 4\nINS R 1 5 10001'), ('out', 'A matrix without rows', '0 2\nINS R 1 5 6'), ('out', 'A negative number of rows', '-2 2\nDEL R 1'), ('out', 'A negative number of columns', '2 -2\nDEL R 1'),
        ('out', 'One row more than the limits allow', '101 1\n⟦i,101,1,9,7,1⟧\nDEL R 1'), ('miss', NOTHING, ''), ('miss', 'A number is missing in the new row', '2 2\n1 2\n3 4\nINS R 1 5'), ('miss', 'The last line is missing', '2 2\n1 2\n3 4'), ('miss', 'A number is missing', '2 2\n1 2\n3\nDEL R 1'),
        ('over', DIGITS31, f'2 2\n1 2\n3 {HUGE}\nDEL R 1'), ('over', 'A size with 31 digits', f'{HUGE} 2\n1 2\n3 4\nDEL R 1'), ('odd', ODD, '+2 02\n001 +2\n-03 4\nINS R 02 +5 -0')],
    'Integer matrices A and B, each with its own dimensions.': [
        ('out', 'A matrix without rows', '0 2\n2 1\n5\n6'), ('out', 'The second matrix has no columns', '2 1\n5\n6\n1 0'), ('out', 'A negative number of rows', '-2 1\n1 1\n5'), ('out', 'The second matrix has a negative number of columns', '2 1\n5\n6\n1 -2'), ('out', 'One row more than the limits allow', '41 1\n⟦i,41,1,9,7,1⟧\n1 1\n5'), ('out', 'One column more than the limits allow', '1 1\n5\n1 41\n⟦i,41,1,9,7⟧'),
        ('out', 'A number just below the limits', '1 2\n-10001 5\n2 1\n3\n4'), ('out', 'A number just above the limits', '1 2\n1 5\n2 1\n3\n10001'), ('miss', NOTHING, ''), ('miss', 'A number is missing', '2 2\n1 2\n3 4\n2 2\n5 6\n7'), ('miss', 'The second matrix is missing', '2 2\n1 2\n3 4'),
        ('over', DIGITS31, f'1 1\n{HUGE}\n1 1\n2'), ('over', 'A size with 31 digits', f'{HUGE} 1\n5\n1 1\n2'), ('odd', ODD, '+2 02\n001 +2\n-03 4\n2 01\n+5\n-0')],
    'A tag I for integer, R for decimal or T for text on line 1. The value is on line 2.': [
        ('out', 'There is no such tag', 'X\n5'), ('out', 'A tag in a small letter', 'i\n5'), ('out', 'An integer just below the limits', 'I\n-1000001'), ('out', 'An integer just above the limits', 'I\n1000001'), ('out', 'A decimal just below the limits', 'R\n-1000000.01'), ('miss', NOTHING, ''), ('miss', 'The value is missing', 'I'),
        ('over', DIGITS31, f'I\n{HUGE}'), ('over', FLOAT400, 'R\n1e400'), ('over', NAN, 'R\nnan'), ('out', TOO_LONG, 'T\n⟦r,14,Red fox⟧Bus'), ('odd', ODD, 'R\n+1.50')],
    'A text value on one line.': [('out', TAB, 'Red\tfox'), ('out', 'Two lines', 'Red\nfox'), ('miss', NOTHING, ''), ('miss', 'Only blank lines', '\n\n'), ('out', TOO_LONG, '⟦r,7,Red fox⟧Ox')],
    'One ASCII string on a single line.': [('out', TAB, 'ab\tcd'), ('out', 'A space at the start', ' abc'), ('out', NOT_ASCII, 'café'), ('out', 'Two lines', 'ab\ncd'), ('miss', NOTHING, ''), ('miss', 'Only blank lines', '\n\n'), ('out', TOO_LONG, LONGER)],
    'Two ASCII strings on separate lines.': [('out', TAB, 'ab\tcd\nab'), ('out', 'A space at the end', 'abc \nabd'), ('out', NOT_ASCII, 'cafe\ncafé'), ('out', 'Three lines', 'ab\ncd\nef'), ('miss', NOTHING, ''), ('miss', 'The second string is missing', 'abc'), ('out', TOO_LONG, LONGER + '\nab')],
    'One ASCII string on a single line. Line 2 gives integers p, k.': [
        ('out', NOT_ASCII, 'café\n1 2'), ('out', 'p is just below its limits', 'abcde\n0 2'), ('out', 'p is negative', 'abcde\n-2 2'), ('out', 'p is just above its limits', 'abcde\n7 2'), ('out', 'k is just below its limits', 'abcde\n1 -1'), ('out', 'k is just above its limits', 'abcde\n1 1001'),
        ('miss', NOTHING, ''), ('miss', 'Line 2 is missing', 'abcde'), ('miss', LAST, 'abcde\n2'), ('over', DIGITS31, f'abcde\n1 {HUGE}'), ('out', TOO_LONG, LONGER + '\n1 2'), ('odd', ODD, 'abcde\n+2 003')],
    'The entire input is the file content.': FILES,
    'Line 1 contains `MISSING` or `PRESENT`. Only `PRESENT` may be followed by file contents.': [
        ('out', 'There is no such status', 'UNKNOWN\nabc'), ('out', 'The status in small letters', 'present\nabc'), ('out', 'A missing file with contents', 'MISSING\nabc'), ('out', NOT_ASCII, 'PRESENT\ncafé'), ('out', TAB, 'PRESENT\na\tb'), ('miss', NOTHING, ''), ('miss', 'The status is missing', '\nabc'),
        ('out', TOO_LONG, 'PRESENT\n⟦r,625,A line of text.\n⟧x')],
    'A pattern on line 1, then the file text starting on line 2.': [('out', NOT_ASCII, 'é\ncafé'), ('out', TAB, 'a\na\tb'), ('miss', NOTHING, ''), ('miss', 'The pattern is missing', '\nabc'), ('out', 'A pattern with 101 characters', '⟦r,101,a⟧\naaa'), ('out', 'A text of more than 10,000 characters', 'x\n⟦r,637,A line of text. ⟧')],
}
