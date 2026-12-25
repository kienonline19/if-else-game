"""Unit 05. One-dimensional arrays."""
from ex_core import REG, S, like

FEW = 'Besides the array, it keeps only a few numbers.'
ONE = 'One pass over the n entries, with a fixed number of operations for each. '
STOP = 'It looks at each entry at most once and stops at the first match. '
NEW = 'The list it builds holds at most n entries.'
DIG = 'One pass over the n entries. Looking at the digits of one takes d steps, where d is its number of digits: at most 7. '

# ---------- helper functions the solutions use ----------
TRIAL = '''
def is_prime(v):
    if v < 2:
        return False
    d = 2
    while d * d <= v:        # a divisor above the root has a partner below it
        if v % d == 0:
            return False
        d += 1
    return True


'''
SIEVE = '''
# Sieve of Eratosthenes: cross out the multiples of each prime, up to the largest entry.
top = max(max(a), 1)
sieve = [False, False] + [True] * (top - 1)
for d in range(2, int(top ** 0.5) + 1):
    if sieve[d]:
        sieve[d * d::d] = [False] * len(range(d * d, top + 1, d))


def is_prime(v):
    return v > 1 and sieve[v]


'''
DIVSUM = '''
def is_perfect(v):
    if v < 2:
        return False
    total = 1                # the divisors come in pairs d and v // d
    d = 2
    while d * d <= v:
        if v % d == 0:
            total += d
            if d != v // d:
                total += v // d
        d += 1
    return total == v


'''
KNOWN = '''
PERFECT = {6, 28, 496, 8128}   # every perfect number up to 10^6


def is_perfect(v):
    return v in PERFECT


'''
SQUARE = '''
import math


def is_square(v):
    return v >= 0 and math.isqrt(v) ** 2 == v


'''
PAL = '''
def is_palindrome(v):
    return v >= 0 and str(v) == str(v)[::-1]


'''


def one(xid, body, diff='E', topics='array', title='Go through the array once', helper='', time='O(n)', space='O(1)', why=ONE + FEW, **kw):
    S(xid, diff, topics, (title, helper + body.lstrip('\n'), time, space, why), **kw)


def prime(xid, body, diff='M', topics='array,nt', out=False, stop=False, **kw):
    more = ' ' + NEW if out else ''
    S(xid, diff, topics, [
        ('Test each entry by trial division', TRIAL + body.lstrip('\n'), 'O(n√V)', 'O(n)' if out else 'O(1)',
         'V is the largest entry. Testing one entry takes at most √V divisions: up to 1,000 for V = 10⁶.' + (' It stops at the first match.' if stop else '') + more),
        ('Find all primes first with a sieve', SIEVE + body.lstrip('\n'), 'O(V log log V + n)', 'O(V)',
         'V is the largest entry. The sieve crosses out about V log log V numbers once: 2.1 million for V = 10⁶. After that, testing an entry takes one look-up. The sieve holds V + 1 values.')], **kw)


def perfect(xid, body, diff='M', topics='array,nt', out=False, **kw):
    more = ' ' + NEW if out else ''
    S(xid, diff, topics, [
        ('Add up the divisors of each entry', DIVSUM + body.lstrip('\n'), 'O(n√V)', 'O(n)' if out else 'O(1)',
         'V is the largest entry. Finding the divisors of one entry in pairs takes at most √V divisions: up to 1,000 for V = 10⁶.' + more),
        ('Know the perfect numbers', KNOWN + body.lstrip('\n'), 'O(n)', 'O(n)' if out else 'O(1)',
         'The next perfect number after 8,128 is 33,550,336, far above the limit. Looking a value up in the set takes one step.' + more)], **kw)


# ---------- bodies that many exercises share ----------
def first(cond, last=False, pos=False, miss='-1'):
    if pos:
        rng = 'range(n - 1, -1, -1)' if last else 'range(n)'
        head, ans = f'for i in {rng}:' + (' ' * 5 + '# from the end' if last else ''), 'i + 1'
        cond = cond.replace('(v)', '(a[i])').replace('v ', 'a[i] ')
    else:
        head, ans = 'for v in reversed(a):        # from the end' if last else 'for v in a:', 'v'
    return f'answer = {miss}\n{head}\n    if {cond}:\n        answer = {ans}\n        break\nprint(answer)\n'


def every(cond, pos=False, miss='"EMPTY"'):
    if pos:
        cond = cond.replace('(v)', '(a[i])').replace('v ', 'a[i] ')
        return f'found = [i + 1 for i in range(n) if {cond}]\nprint(*(found or [{miss}]))\n'
    return f'found = [v for v in a if {cond}]\nprint(*(found or [{miss}]))\n'


def best(cond, op, pos=False, miss='-1'):
    if pos:
        cond = cond.replace('(v)', '(a[i])').replace('v ', 'a[i] ')
        return (f'best = -1\nfor i in range(n):\n    if {cond} and (best == -1 or a[i] {op} a[best]):\n        best = i\n'
                f'print(best + 1 if best >= 0 else {miss})\n')
    return f'best = None\nfor v in a:\n    if {cond} and (best is None or v {op} best):\n        best = v\nprint({miss} if best is None else best)\n'


def count(cond):
    return f'count = 0\nfor v in a:\n    if {cond}:\n        count += 1\nprint(count)\n'


def total(cond):
    return f'total = 0\nfor v in a:\n    if {cond}:\n        total += v\nprint(total)\n'


def exists(cond):
    return f'found = 0\nfor v in a:\n    if {cond}:\n        found = 1\n        break                # one is enough\nprint(found)\n'


SE, CO, SU = 'array,search', 'array,count', 'array,series'
LST = dict(space='O(n)', why=ONE + NEW, topics='array')
LEAD_ODD = 'str(abs(v))[0] in "13579"'
LEAD_EVEN = 'str(abs(v))[0] in "02468"'
ALL_ODD = 'all(c in "13579" for c in str(abs(v)))'

one('122', '''
best = a[0]
for v in a:
    if v > best:
        best = v
print(best)
''', topics=SE, title='Keep the largest so far')
one('123', '''
best = 0
for i in range(1, n):
    if a[i] < a[best]:       # strictly smaller, so the first minimum stays
        best = i
print(best + 1)              # positions start at 1
''', topics=SE, title='Keep the position of the smallest so far')
one('124', exists('v % 2 == 0 and v < 2004'), topics=SE, why=STOP + FEW, title='Stop at the first match')
one('125', '''
PRIMES = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97}

''' + count('v in PRIMES'), topics='array,nt,count', title='Know the 25 primes below 100', why=ONE + 'Looking a value up in a set takes one step.')
one('126', total('v < 0'), topics=SU)
BUILTIN = "Python's sort is a merge sort that also uses the parts that are already in order: about n log₂ n comparisons, 1.7 million for n = 10⁵, and up to n/2 extra places."
one('127', '''
a.sort()
print(*a)
''', topics='array,sort', title='Use the built-in sort', time='O(n log n)', space='O(n)', why=BUILTIN)
one('128', 'print(*a)\n', title='Store the numbers in a list', space='O(n)', why='Reading and printing take one step for each entry. The list holds n numbers.')
like('129', '128')
like('130', '128')
like('131', '128')
one('132', every('v % 2 == 0'), **LST)
one('133', every('v < 0', pos=True), **LST)
like('134', '122')
one('135', first('v > 0'), topics=SE, why=STOP + FEW, title='Stop at the first match')
one('136', first('v % 2 == 0', last=True), topics=SE, why=STOP + 'Starting from the end makes the first match the last one in the array. ' + FEW, title='Search from the end')
like('137', '123')
one('138', first('v % 2 == 0', pos=True), topics=SE, why=STOP + FEW, title='Stop at the first match')
perfect('139', first('is_perfect(v)', last=True, pos=True), topics='array,search,nt')
one('140', best('v > 0', '<'), topics=SE, title='Keep the smallest positive entry so far')
one('141', best('v > 0', '<', pos=True), topics=SE, title='Keep the position of the smallest positive entry')
one('142', '''
best = a[0]
for v in a:
    if v < best:
        best = v
print(best)
''', topics=SE, title='Keep the smallest so far')
one('143', first('v % 2 == 0'), topics=SE, why=STOP + FEW, title='Stop at the first match')
prime('144', first('is_prime(v)'), topics='array,search,nt', stop=True)
perfect('145', first('is_perfect(v)'), topics='array,search,nt')
one('146', first('v < 0'), topics=SE, why=STOP + FEW, title='Stop at the first match')
one('147', first('v > 0', last=True), topics=SE, why=STOP + 'Starting from the end makes the first match the last one in the array. ' + FEW, title='Search from the end')
prime('148', first('is_prime(v)', last=True), topics='array,search,nt', stop=True)
perfect('149', first('is_perfect(v)', last=True), topics='array,search,nt')
one('150', best('v < 0', '>'), topics=SE, title='Keep the largest negative entry so far')
prime('151', best('is_prime(v)', '>').replace('is_prime(v) and (best is None or v > best)', '(best is None or v > best) and is_prime(v)'), topics='array,search,nt')
perfect('152', best('is_perfect(v)', '<'), topics='array,search,nt')
one('153', best('v % 2 == 0', '<'), topics=SE, title='Keep the smallest even entry so far')
one('154', best('v < 0', '<', pos=True), topics=SE, title='Keep the position of the smallest negative entry')
HUND = 'Whole hundredths make ties exact: as floats, 0.5 − 0.3 and 0.3 − 0.1 are not quite equal. '
for xid, op, what in (('155', '>', 'farthest'), ('156', '<', 'closest')):
    one(xid, f'''
x = round(x * 100)           # work in whole hundredths, so that ties are exact
best = 0
for i in range(1, n):
    if abs(round(a[i] * 100) - x) {op} abs(round(a[best] * 100) - x):
        best = i
print(a[best])
''', topics=SE, title=f'Keep the {what} entry so far', why=ONE + HUND + FEW)
one('157', '''
low = high = a[0]
for v in a:
    if v < low:
        low = v
    if v > high:
        high = v
print(low, high)
''', topics=SE, title='Find the smallest and the largest entry')
one('158', '''
x = 0
for v in a:
    if abs(v) > x:
        x = abs(v)
print(x)
''', topics=SE, title='Find the largest distance from 0')
one('159', first('v > 2003'), topics=SE, why=STOP + FEW, title='Stop at the first match')
one('160', first('-1 < v < 0', last=True), topics=SE, why=STOP + 'Starting from the end makes the first match the last one in the array. ' + FEW, title='Search from the end')
one('161', first('l <= v <= r'), topics=SE, why=STOP + FEW, title='Stop at the first match')
one('162', '''
h = [round(v * 100) for v in a]   # whole hundredths, so that the products are exact
answer = -1
for i in range(1, n - 1):
    if h[i] * 100 == h[i - 1] * h[i + 1]:
        answer = i + 1
        break
print(answer)
''', topics=SE, space='O(n)', title='Test each entry between two others', why='One multiplication and one comparison for each entry, stopping at the first match. As floats, 0.1 · 0.3 is not exactly 0.03, so it works in hundredths, in a second list of n numbers.',
    edges=[('', 'A product of decimals', '4\n5 0.1 0.03 0.3'), ('neg', 'Two negative neighbours', '3\n-0.5 1 -2')])
one('163', first('is_square(v)'), topics='array,search,nt', helper=SQUARE, why=STOP + FEW, title='Test each entry with its whole root')
one('164', first('is_palindrome(v)'), topics='array,search,digits', helper=PAL, time='O(n · d)', why=DIG + FEW, title='Compare each number with itself reversed')
one('165', first(LEAD_ODD), topics='array,search,digits', time='O(n · d)', why=DIG + 'The sign is dropped first. ' + FEW, title='Look at the first digit')
one('166', first('v > 0 and v & (v - 1) == 0', miss='0'), topics='array,search,bit', why=STOP + 'A power of two has a single 1 bit, so it has no bit in common with the number before it. ' + FEW, title='Look at the bits')
one('167', best(ALL_ODD, '>', miss='0'), topics='array,search,digits', time='O(n · d)', why=DIG + 'The sign is dropped first. ' + FEW, title='Test the digits, keep the largest',
    edges=[('neg', 'Only negative entries have odd digits only', '4\n-13 -8 -7 20')])
POW = '''
def is_power(v, base):
    while v > 1 and v % base == 0:
        v //= base
    return v == 1


'''
one('168', best('is_power(v, 5)', '>', miss='0'), topics='array,search,nt', helper=POW, time='O(n log V)', title='Divide by 5 while you can',
    why='V is the largest entry. Each division makes a number five times smaller, so testing one takes at most 9 divisions. ' + FEW)
one('169', '''
m = max(a)
print(m + 1 if m % 2 == 1 else m + 2)
''', topics='array,nt', title='Step up from the largest entry', why='One pass finds the largest entry; after that, one test is enough. ' + FEW)
S('170', 'M', 'array,nt', ('Step up from the largest entry', TRIAL + '''
candidate = max(max(a) + 1, 2)
while not is_prime(candidate):
    candidate += 1
print(candidate)
''', 'O(n + g√V)', 'O(1)', 'V is the largest entry and g the distance to the next prime. Below 10⁶ + 3 no gap between primes is longer than 114, and each test takes at most 1,000 divisions.'),
  edges=[('max', 'The largest entry is just above a long gap', '2\n492113 5')])
S('171', 'E', 'array,nt', ("Euclid's algorithm, entry by entry", '''
g = 0                        # gcd(0, v) = v
for v in a:
    v = abs(v)
    while v > 0:
        g, v = v, g % v
print(g)
''', 'O(n + log V)', 'O(1)', 'V is the largest size of an entry. Each step of Euclid\'s algorithm after the first two for an entry makes g smaller, and g can only shrink about log V times in all.'))
S('172', 'M', 'array,nt', ('Take the entries in one by one', '''
import math

result = 1
for v in a:
    if v == 0:
        result = 0           # every multiple of 0 is 0
        break
    v = abs(v)
    result = result // math.gcd(result, v) * v
print(result)
''', 'O(n log V)', 'O(1)', 'One greatest common divisor for each entry, about log V steps each. The result can get long: the numbers from 1 to 1000 have a common multiple of 433 digits, but 100 entries give at most 300.'),
  edges=[('max', 'Large entries without common factors', '6\n997 991 983 977 971 967'), ('neg', 'Two negative numbers', '2\n-4 -6')])
one('173', '''
counts = [0] * 10
for v in a:
    for c in str(abs(v)):
        counts[int(c)] += 1
best = -1
for digit in range(10):
    if counts[digit] > 0 and (best == -1 or counts[digit] < counts[best]):
        best = digit         # a tie keeps the smaller digit
print(best)
''', diff='M', topics='array,digits,count', time='O(n · d)', title='Count each digit', why=DIG + 'Ten counters are enough, whatever n is.')
S('174', 'E', 'array,sort,comb', ('Sort first, then pair up', '''
a.sort()
for i in range(n):
    for j in range(i + 1, n):
        print(a[i], a[j])
''', 'O(n²)', 'O(n)', 'There are n(n − 1)/2 pairs, 19,900 for n = 200, and each is printed once. After sorting, the smaller value of a pair always comes first, and the pairs come out in order.'))
S('175', 'M', 'array,sort', ('Only neighbours can be closest', '''
b = sorted(round(v * 100) for v in a)   # whole hundredths, so that ties are exact
best = 0
for i in range(1, n - 1):
    if b[i + 1] - b[i] < b[best + 1] - b[best]:
        best = i
print(b[best] / 100, b[best + 1] / 100)
''', 'O(n log n)', 'O(n)', 'Sorting takes about n log₂ n comparisons. In sorted order the closest pair stands side by side, so one pass over the n − 1 neighbours is enough, instead of n²/2 pairs. The sorted copy holds n numbers.'))
one('176', every('v < 0'), **LST)
one('177', every('l <= v <= r'), **LST)
one('178', every('l <= v <= r and v % 2 == 0'), **LST)
PAIR = dict(space='O(n)', why=ONE + NEW)
one('179', '''
found = [a[i] for i in range(n - 1) if a[i] > abs(a[i + 1])]
print(*(found or ["EMPTY"]))
''', title='Compare each entry with the next', **PAIR)
one('180', '''
found = [a[i] for i in range(1, n - 1) if abs(a[i - 1]) < a[i] < abs(a[i + 1])]
print(*(found or ["EMPTY"]))
''', title='Compare each entry with both neighbours', **PAIR)
one('181', '''
def even_at(i):              # is there an even entry at index i?
    return 0 <= i < n and a[i] % 2 == 0


found = [a[i] for i in range(n) if even_at(i) and (even_at(i - 1) or even_at(i + 1))]
print(*(found or ["EMPTY"]))
''', title='Look at both neighbours', **PAIR)
one('182', '''
found = []
for i in range(n):
    left = i > 0 and a[i - 1] * a[i] < 0       # a negative product: opposite signs
    right = i < n - 1 and a[i] * a[i + 1] < 0
    if left or right:
        found.append(a[i])
print(*(found or ["EMPTY"]))
''', title='Look at both neighbours', **PAIR)
one('183', '''
top = max(a)
print(*[i + 1 for i in range(n) if a[i] == top])   # never empty
''', topics=SE, title='Find the maximum, then its positions', space='O(n)', why='Two passes over the n entries: one for the maximum, one for its positions. ' + NEW)
prime('184', every('is_prime(v)', pos=True), topics='array,search,nt', out=True)
one('185', every('is_square(v)', pos=True), helper=SQUARE, topics='array,search,nt', title='Test each entry with its whole root', space='O(n)', why=ONE + NEW)
one('186', '''
target = None
for v in a:
    if v < 0:
        target = v           # the first negative value
        break
found = [i + 1 for i in range(n) if a[i] == target]
print(*(found or ["EMPTY"]))
''', topics=SE, title='Find the value, then its positions', space='O(n)', why='Two passes over the n entries: one for the value, one for its positions. ' + NEW)
one('187', '''
target = None
for v in a:
    if v > 0 and (target is None or v < target):
        target = v           # the smallest positive value so far
found = [i + 1 for i in range(n) if a[i] == target]
print(*(found or ["EMPTY"]))
''', topics=SE, title='Find the value, then its positions', space='O(n)', why='Two passes over the n entries: one for the value, one for its positions. ' + NEW)
one('188', '''
target = None
for v in a:
    if v % 2 == 0 and (target is None or v > target):
        target = v           # the largest even value so far
found = [i + 1 for i in range(n) if a[i] == target]
print(*(found or ["EMPTY"]))
''', topics=SE, title='Find the value, then its positions', space='O(n)', why='Two passes over the n entries: one for the value, one for its positions. ' + NEW)
DLST = dict(topics='array,digits', time='O(n · d)', space='O(n)', why=DIG + NEW)
one('189', every(LEAD_ODD), title='Look at the first digit', **DLST)
one('190', every(ALL_ODD), title='Test every digit', **DLST)
PEAK = '''
def is_peak(i):              # larger than every neighbour it has, and it has at least one
    return n > 1 and (i == 0 or a[i - 1] < a[i]) and (i == n - 1 or a[i + 1] < a[i])


'''
VALLEY = '''
def is_valley(i):            # smaller than every neighbour it has, and it has at least one
    return n > 1 and (i == 0 or a[i - 1] > a[i]) and (i == n - 1 or a[i + 1] > a[i])


'''
one('191', '''
found = [a[i] for i in range(n) if is_peak(i)]
print(*(found or ["EMPTY"]))
''', helper=PEAK, title='Compare each entry with its neighbours', **PAIR)
one('192', every(LEAD_EVEN), title='Look at the first digit', **DLST)
one('193', every('is_power(v, 3)', miss='0'), topics='array,nt', helper=POW, time='O(n log V)', space='O(n)', title='Divide by 3 while you can',
    why='V is the largest entry. Each division makes a number three times smaller, so testing one takes at most 13 divisions. ' + NEW)
S('194', 'M', 'array,sort', ('Only neighbours can be closest', '''
a.sort()
gap = min(a[i + 1] - a[i] for i in range(n - 1))
last = None
for i in range(n - 1):
    pair = (a[i], a[i + 1])
    if a[i + 1] - a[i] == gap and pair != last:   # equal pairs stand side by side
        print(*pair)
        last = pair
''', 'O(n log n)', 'O(n)', "Sorting takes about n log₂ n comparisons. In sorted order a closest pair always stands side by side, so two passes over the neighbours find them all. Python's sort may use n/2 extra places."),
  edges=[('neg', 'Several pairs with the same gap', '6\n-5 -3 0 2 4 9'), ('one', 'Equal values more than once', '7\n4 4 4 1 1 9 0')])
like('196', '176')
like('197', '189')
like('198', '183')
like('199', '184')
one('200', '''
total = 0
for v in a:
    total += v
print(total)
''', topics=SU, title='Add the entries one by one', why='n additions. ' + FEW)
one('201', total('v > 0'), topics=SU)
one('202', total(LEAD_ODD), topics='array,digits,series', time='O(n · d)', why=DIG + FEW, title='Look at the first digit')
one('203', total('abs(v) // 10 % 10 == 5'), topics='array,digits,series', title='Take the tens digit out', why=ONE + 'The sign is dropped first, because −59 // 10 is −6 in Python. ' + FEW)
one('204', '''
total = 0
for i in range(1, n):
    if a[i] > a[i - 1]:
        total += a[i]
print(total)
''', topics=SU, title='Compare each entry with the one before')
one('205', '''
total = 0
for i in range(n - 1):
    if a[i] > abs(a[i + 1]):
        total += a[i]
print(total)
''', topics=SU, title='Compare each entry with the next')
one('206', 'print(sum(a[i] for i in range(n) if is_peak(i)))\n', helper=PEAK, topics=SU, title='Compare each entry with its neighbours')
one('207', 'print(sum(a[i] for i in range(n) if is_peak(i) or is_valley(i)))\n', helper=PEAK + VALLEY.lstrip('\n'), topics=SU, title='Compare each entry with its neighbours')
one('208', total('is_square(v)'), helper=SQUARE, topics='array,nt,series', title='Test each entry with its whole root')
one('209', total('is_palindrome(v)'), helper=PAL, topics='array,digits,series', time='O(n · d)', why=DIG + FEW, title='Compare each number with itself reversed')
one('210', total(LEAD_EVEN), topics='array,digits,series', time='O(n · d)', why=DIG + FEW, title='Look at the first digit')
MEAN = 'total = 0\ncount = 0\nfor v in a:\n    if {}:\n        total += v\n        count += 1\nprint(total / count if count > 0 else "NONE")\n'
prime('211', MEAN.format('is_prime(v)'), topics='array,nt,series')
one('212', MEAN.format('v > 0'), topics=SU, title='Keep the sum and the count')
one('213', MEAN.format('v > x'), topics=SU, title='Keep the sum and the count')
S('214', 'M', 'array,math', ('Add logarithms instead of multiplying', '''
import math

total = 0
count = 0
for v in a:
    if v > 0:
        total += math.log(v)  # the log of a product is the sum of the logs
        count += 1
print(math.exp(total / count) if count > 0 else "NONE")
''', 'O(n)', 'O(1)', ONE + 'The product itself could reach 10⁴ to the power 100,000, far too large for a float; the sum of the logarithms stays below a million.'))
S('215', 'M', 'array,sort,prefix', [('Try every pair', '''
total = 0
for i in range(n):
    for j in range(i + 1, n):
        total += abs(a[i] - a[j])
print(total / (n * (n - 1) / 2))
''', 'O(n²)', 'O(1)', 'n(n − 1)/2 pairs: 5 billion for n = 10⁵, which is far too slow.'),
('Sort, then count how often each entry is added', '''
a.sort()
total = 0
for i in range(n):           # a[i] is the larger one of i pairs and the smaller one of n - 1 - i
    total += a[i] * (2 * i - n + 1)
print(total / (n * (n - 1) / 2))
''', 'O(n log n)', 'O(n)', "Sorting takes about n log₂ n comparisons; the pass after it takes n steps. Python's sort may use n/2 extra places.")])
one('216', count('v % 2 == 0'), topics=CO)
one('217', count('v > 0 and v % 7 == 0'), topics=CO)
one('218', count('is_palindrome(v)'), helper=PAL, topics='array,digits,count', time='O(n · d)', why=DIG + FEW, title='Compare each number with itself reversed')
one('219', count('v == x'), topics=CO)
one('220', count('abs(v) % 10 == 5'), topics='array,digits,count')
one('221', '''
evens = 0
for v in a:
    if v % 2 == 0:
        evens += 1
odds = n - evens
print(-1 if evens > odds else 1 if odds > evens else 0)
''', topics=CO, title='Count the evens; the rest are odd')
one('222', 'print(sum(1 for i in range(n) if is_peak(i) or is_valley(i)))\n', helper=PEAK + VALLEY.lstrip('\n'), topics=CO, title='Compare each entry with its neighbours')
prime('223', count('is_prime(v)'), topics='array,nt,count')
perfect('224', count('is_perfect(v)'), topics='array,nt,count')
one('225', '''
best, count = a[0], 0
for v in a:
    if v > best:             # a new maximum: start counting again
        best, count = v, 1
    elif v == best:
        count += 1
print(count)
''', topics=CO, title='Count while you search', why=ONE + 'One pass is enough: the count starts again at each new maximum. ' + FEW)
NEXT = 'count = 0\nfor i in range(n - 1):\n    if {}:\n        count += 1\nprint(count)\n'
one('226', NEXT.format('a[i] % 2 == 0 and a[i + 1] % 2 == 0'), topics=CO, title='Look at each pair of neighbours')
one('227', NEXT.format('a[i] * a[i + 1] < 0'), topics=CO, title='Look at each pair of neighbours', why=ONE + 'The product of two numbers is negative exactly when their signs are opposite. ' + FEW)
one('228', NEXT.format('a[i] * a[i + 1] > 0 and abs(a[i + 1]) > abs(a[i])'), topics=CO, title='Look at each pair of neighbours')
HASH = 'One pass over the n entries; looking a value up in a dictionary or a set takes one step on average. It holds at most n different values.'
one('229', 'print(len(set(a)))\n', topics='array,hash,count', title='Let a set drop the repeats', space='O(n)', why=HASH)
FREQ = '''
counts = {}                  # a dictionary keeps its keys in the order they were added
for v in a:
    counts[v] = counts.get(v, 0) + 1
'''
FQ = dict(topics='array,hash,count', title='Count with a dictionary', space='O(n)', why=HASH)
one('230', FREQ + 'for v, times in counts.items():\n    print(v, times)\n', **FQ)
one('231', FREQ + 'found = [v for v in counts if counts[v] == 1]\nprint(*(found or ["EMPTY"]))\n', **FQ)
one('232', FREQ + 'found = [v for v in counts if counts[v] >= 2]\nprint(*(found or ["EMPTY"]))\n', **FQ)
like('233', '230')
TWO = 'n and m are the lengths of the arrays. Building the sets takes n + m steps on average, and each value is looked up once.'
one('234', 'print(len(set(a) ^ set(b)))    # ^ keeps the values that are in only one of the sets\n', topics='array,hash,count', title='Compare two sets', time='O(n + m)', space='O(n + m)', why=TWO)
one('235', '''
found = sorted(set(a) ^ set(b))   # ^ keeps the values that are in only one of the sets
print(*(found or ["EMPTY"]))
''', topics='array,hash,sort', title='Compare two sets, then sort', time='O((n + m) log(n + m))', space='O(n + m)', why=TWO + ' Sorting the result takes the most time.')
KMP = '''
back = [0] * n               # back[i]: how much of A's start also ends at a[i]
k = 0
for i in range(1, n):
    while k > 0 and a[i] != a[k]:
        k = back[k - 1]
    if a[i] == a[k]:
        k += 1
    back[i] = k

count = 0
k = 0                        # how many entries of A match so far
for v in b:
    while k > 0 and v != a[k]:
        k = back[k - 1]
    if v == a[k]:
        k += 1
    if k == n:
        count += 1
        k = back[k - 1]      # go on: matches may overlap
print({})
'''
MATCH = [('max', 'Every place matches', '3\n4 4 4\n8\n4 4 4 4 4 4 4 4'), ('max', 'Long partial matches', '4\n1 1 1 2\n9\n1 1 1 1 1 2 1 1 1'), ('neg', 'Negative values', '2\n-1 -2\n5\n-1 -1 -2 -1 -2')]
BIGM = {'tpl': '{h}\n⟦i,{h},1,1,1⟧\n{n}\n⟦i,{n},1,1,1⟧', 'max': 1000}


def match(xid, slices, out, diff, big=BIGM):
    S(xid, diff, 'array,string', [
        ('Compare at every place', slices, 'O(n · m)', 'O(n)', 'n and m are the lengths of A and B. There are m − n + 1 places, and comparing one takes up to n steps. Each slice copies n entries.'),
        ('Knuth–Morris–Pratt', KMP.format(out), 'O(n + m)', 'O(n)', 'After a mismatch it falls back to a shorter start of A that still matches, so it never goes back in B. k grows by at most 1 for each entry read, so it can only fall n + m times in all. The table holds n numbers.')],
      edges=MATCH, big=big)


match('236', '''
count = 0
for i in range(m - n + 1):   # nothing to try if A is longer than B
    if b[i:i + n] == a:
        count += 1
print(count)
''', 'count', 'M')
TOPF = FREQ + 'top = max(counts.values())\nprint(*[v for v in counts if counts[v] == top])\n'
one('237', TOPF, **FQ)
like('238', '237')
prime('239', 'print(sum(1 for v in set(a) if is_prime(v)))   # the set drops the repeats\n', topics='array,nt,hash,count')
AN = dict(topics=SE, why=STOP + FEW, title='Stop at the first match')
one('240', exists('v == 0'), **AN)
ANY2 = 'found = 0\nfor i in range(n - 1):\n    if {}:\n        found = 1\n        break\nprint(found)\n'
one('241', ANY2.format('a[i] == 0 and a[i + 1] == 0'), **AN)
one('242', exists('v % 2 == 0'), **AN)
prime('243', exists('is_prime(v)'), topics='array,search,nt', stop=True)
perfect('244', '''
free = 1
for v in a:
    if v > 256 and is_perfect(v):
        free = 0
        break
print(free)
''', topics='array,search,nt')
AL = dict(topics='array', why='It looks at each entry at most once and stops at the first one that breaks the rule. ' + FEW, title='Stop at the first exception')
ALL = 'ok = 1\nfor v in a:\n    if {}:\n        ok = 0\n        break\nprint(ok)\n'
ALL2 = 'ok = 1\nfor i in range(n - 1):\n    if {}:\n        ok = 0\n        break\nprint(ok)              # with one entry there is no pair to break the rule\n'
one('245', ALL.format('v % 2 != 0'), **AL)
one('246', '''
left, right = 0, n - 1
while left < right and a[left] == a[right]:
    left += 1
    right -= 1
print(1 if left >= right else 0)
''', topics='array,2p', title='Walk in from both ends', why='At most n/2 comparisons, stopping at the first difference. ' + FEW)
one('247', ALL2.format('(a[i] + a[i + 1]) % 2 == 0'), **AL)
one('248', ALL2.format('a[i] >= a[i + 1]'), **AL)
one('249', ALL2.format('a[i] <= a[i + 1]'), **AL)
one('250', '''
step = a[1] - a[0] if n > 1 else 0
for i in range(n - 1):
    if a[i + 1] - a[i] != step:
        print(0)
        break
else:                        # the loop went through without a break
    print(1, step)
''', topics='array', why='At most n − 1 subtractions, stopping at the first different step. ' + FEW, title='Compare each step with the first')
one('251', ALL.format('v != a[0]'), **AL)
one('252', '''
ok = 1
for i in range(1, n - 1):
    # up then down, or down then up: the two steps have opposite signs
    if (a[i] - a[i - 1]) * (a[i + 1] - a[i]) >= 0:
        ok = 0
        break
print(ok)
''', **AL)
one('253', 'print(1 if set(a) <= set(b) else 0)   # <= asks whether every value of A is in B\n', topics='array,hash', title='Compare two sets', time='O(n + m)', space='O(n + m)', why=TWO)
one('254', '''
best = a[0]
count = 1                    # the first entry is always a record
for v in a:
    if v > best:
        best = v
        count += 1
print(count)
''', topics=CO, title='Keep the record so far')
MERGE = '''
def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])
    result, i, j = [], 0, 0
    while i < len(left) and j < len(right):   # take the smaller front entry
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    return result + left[i:] + right[j:]


print(*merge_sort(a))
'''
S('255', 'E', 'array,sort', [('Merge sort by hand', MERGE, 'O(n log n)', 'O(n)', 'Halving gives log₂ n levels, and merging the parts of one level takes n steps: 1.7 million steps for n = 10⁵. The merged lists hold up to n numbers at a time.'),
  ('Use the built-in sort', 'a.sort()\nprint(*a)\n', 'O(n log n)', 'O(n)', BUILTIN)])
one('256', 'a.sort(reverse=True)\nprint(*a)\n', topics='array,sort', title='Use the built-in sort', time='O(n log n)', space='O(n)', why=BUILTIN)
SOME = '''
places = [i for i in range(n) if {}]
values = sorted([a[i] for i in places]{})
for i, v in zip(places, values):
    a[i] = v
print(*a)
'''
SORT = 'Picking the entries out and putting them back takes n steps each; sorting them takes the most time. '
srt = dict(topics='array,sort', diff='M', title='Take them out, sort them, put them back', time='O(n log n)', space='O(n)', why=SORT + 'The lists of places and values hold at most n numbers each.')
one('257', SOME.format('a[i] % 2 != 0', ''), **srt)
S('258', 'M', 'array,sort,nt', [('Take them out, sort them, put them back', TRIAL + SOME.format('is_prime(a[i])', '').lstrip('\n'), 'O(n√V + n log n)', 'O(n)', 'V is the largest entry. Testing the entries takes at most √V divisions each; sorting the primes takes about n log₂ n comparisons.'),
  ('The same, with a sieve', SIEVE + SOME.format('is_prime(a[i])', '').lstrip('\n'), 'O(V log log V + n log n)', 'O(V + n)', 'V is the largest entry. The sieve crosses out about V log log V numbers once: 2.1 million for V = 10⁶. After that each test is one look-up, and sorting the primes takes about n log₂ n comparisons.')])
one('259', KNOWN + SOME.format('is_perfect(a[i])', ', reverse=True').lstrip('\n'), **dict(srt, topics='array,sort,nt'))
one('260', 'print(1 if sorted(a) == sorted(b) else 0)\n', topics='array,sort', title='Sort both and compare', time='O(n log n + m log m)', space='O(n + m)', why='n and m are the lengths of the arrays. Two arrays hold the same values equally often exactly when they are equal after sorting. Counting with two dictionaries would take O(n + m) on average.')
one('261', SOME.format('a[i] > 0', ''), **srt)
GROUPS = '''
def sort_where(test, down=False):   # sort only the entries that pass the test, in their own places
    places = [i for i in range(n) if test(a[i])]
    values = sorted([a[i] for i in places], reverse=down)
    for i, v in zip(places, values):
        a[i] = v


'''
one('262', 'sort_where(lambda v: v % 2 == 0)\nsort_where(lambda v: v % 2 != 0)\nprint(*a)\n', helper=GROUPS, **dict(srt, title='Sort each group in its own places'))
one('263', 'sort_where(lambda v: v > 0)\nsort_where(lambda v: v < 0, down=True)\nprint(*a)             # zeros pass neither test, so they stay\n', helper=GROUPS, **dict(srt, title='Sort each group in its own places'))
MG = '''
result = []
i, j = 0, 0
while i < n and j < m:
    if a[i] <= b[j]:         # take the smaller front entry
        result.append(a[i])
        i += 1
    else:
        result.append(b[j])
        j += 1
result += a[i:] + b[j:]      # one of these is empty
'''
MW = 'n and m are the lengths of the arrays. Each comparison moves one entry to the result, so there are at most n + m − 1. Sorting everything again would take O((n + m) log(n + m)). The result holds n + m numbers.'
one('264', MG + 'print(*result)\n', topics='array,2p,sort', title='Take the smaller front entry', time='O(n + m)', space='O(n + m)', why=MW)
one('265', '''
result = []
i, j = n - 1, m - 1          # start from the ends, where the largest entries are
while i >= 0 and j >= 0:
    if a[i] >= b[j]:
        result.append(a[i])
        i -= 1
    else:
        result.append(b[j])
        j -= 1
result += a[:i + 1][::-1] + b[:j + 1][::-1]   # one of these is empty
print(*result)
''', topics='array,2p,sort', title='Take the larger last entry', time='O(n + m)', space='O(n + m)', why=MW)
one('266', '''
a.insert(k - 1, x)           # position k is index k - 1
print(*a)
''', title='Insert at the index', why='Inserting moves every entry from position k on one place to the right: at most n moves. It keeps the same array.')
SORTIN = '''
result = []
for v in a:
    low, high = 0, len(result)
    while low < high:        # find the first place whose entry {} than v
        mid = (low + high) // 2
        if result[mid] {} v:
            low = mid + 1
        else:
            high = mid
    result.insert(low, v)    # the array is in order again
print(*result)
'''
INS = 'Binary search finds each place in at most 12 comparisons, but inserting there moves the entries after it: up to n²/2 moves in all, 4.5 million for n = 3000. The result holds n numbers.'
one('267', SORTIN.format('is smaller', '>='), diff='M', topics='array,sort,bs', title='Binary search for each place', time='O(n²)', space='O(n)', why=INS)
one('268', 'print(*[v % 2 for v in a])   # in Python, -3 % 2 is 1\n', space='O(n)', why=ONE + NEW)
one('269', '''
low, high = 0, n
while low < high:            # find the first place whose entry is larger than x
    mid = (low + high) // 2
    if a[mid] <= x:
        low = mid + 1
    else:
        high = mid
a.insert(low, x)
print(*a)
''', topics='array,bs', title='Binary search for the place', why='Binary search takes at most 17 comparisons for n = 10⁵. Inserting then moves the entries after the place: at most n moves.')
one('270', SORTIN.format('is larger', '<='), diff='M', topics='array,sort,bs', title='Binary search for each place', time='O(n²)', space='O(n)', why=INS)
one('271', 'del a[k - 1]                 # position k is index k - 1\nprint(*(a or ["EMPTY"]))\n', title='Delete at the index', why='Deleting moves every entry after position k one place to the left: at most n − 1 moves.')
one('272', '''
top = max(a)
kept = [v for v in a if v != top]
print(*(kept or ["EMPTY"]))
''', title='Find the maximum, then keep the rest', space='O(n)', why='Two passes over the n entries: one for the maximum, one to copy the others. ' + NEW)


def keep(cond):
    return f'kept = [v for v in a if {cond}]\nprint(*(kept or ["EMPTY"]))\n'


KP = dict(title='Copy the entries to keep', space='O(n)', why=ONE + 'Building a new list takes n steps; deleting the entries one by one from the old list could move n entries each time. ' + NEW)
one('273', keep('v >= 0'), **KP)
one('274', keep('v % 2 != 0'), **KP)
one('275', keep('not is_square(v)'), helper=SQUARE, topics='array,nt', **KP)
one('276', keep('v != x'), **KP)
prime('277', keep('not is_prime(v)'), out=True)
one('278', '''
seen = set()
kept = []
for v in a:
    if v not in seen:
        seen.add(v)
        kept.append(v)
print(*kept)                 # never empty: the first entry always stays
''', topics='array,hash', title='Remember the values seen', space='O(n)', why=HASH)
one('279', FREQ + keep('counts[v] == 1'), topics='array,hash,count', title='Count first, then keep the single ones', space='O(n)', why='Two passes over the n entries; looking a value up in a dictionary takes one step on average. The dictionary and the new list hold at most n values.')
GRP = dict(title='Copy the groups one after the other', space='O(n)', topics='array,sort')
one('280', 'print(*[v for v in a if v == 1], *[v for v in a if v != 1])\n', why='Two passes over the n entries, each keeping the order of its group. The lists hold n numbers together.', **GRP)
one('281', '''
evens = [v for v in a if v % 2 == 0 and v != 0]
zeros = [v for v in a if v == 0]
odds = [v for v in a if v % 2 != 0]
print(*evens, *zeros, *odds)
''', why='Three passes over the n entries, each keeping the order of its group. The lists hold n numbers together.', **GRP)
one('282', 'print(*[v for v in a if v % 3 == 0], *[v for v in a if v % 3 != 0])\n', why='Two passes over the n entries, each keeping the order of its group. The lists hold n numbers together.', **GRP)
SWAP = 'Each swap puts two entries in place, so there are at most n/2 swaps. ' + FEW
one('283', '''
left, right = 0, n - 1
while left < right:
    a[left], a[right] = a[right], a[left]
    left += 1
    right -= 1
print(*a)
''', topics='array,2p', title='Swap from both ends', why=SWAP)
REV = '''
def reverse_where(test):     # swap the entries that pass the test, from both ends
    left, right = 0, n - 1
    while left < right:
        if not test(a[left]):
            left += 1
        elif not test(a[right]):
            right -= 1
        else:
            a[left], a[right] = a[right], a[left]
            left += 1
            right -= 1


'''
RV = dict(topics='array,2p', diff='M', helper=REV, title='Swap from both ends, skipping the others', why='The two positions move towards each other, one step at a time, so at most n steps in all. ' + FEW)
one('284', 'reverse_where(lambda v: v % 2 == 0)\nprint(*a)\n', **RV)
one('285', 'reverse_where(lambda v: v > 0)\nprint(*a)\n', **RV)
ROT = 'Turning by n places changes nothing, so only the remainder of k matters. Copying the two parts takes n steps, and the copy holds n numbers.'
one('286', 'k %= n                       # n places left is a full turn\nprint(*a[k:], *a[:k])\n', title='Cut the array in two', space='O(n)', why=ROT)
one('287', 'k %= n                       # n places right is a full turn\nprint(*a[n - k:], *a[:n - k])\n', title='Cut the array in two', space='O(n)', why=ROT)
one('288', 'print(*[("Y:" if v % 2 == 0 else "W:") + str(v) for v in a])\n', space='O(n)', why=ONE + 'The list holds n short texts.')
one('289', '''
evens = [v for v in a if v % 2 == 0]
odds = [v for v in a if v % 2 != 0]
print(*(evens or ["EMPTY"]))
print(*(odds or ["EMPTY"]))
''', title='One list for each row', space='O(n)', why='Two passes over the n entries. The lists hold n numbers together.')
one('290', 'reverse_where(lambda v: v % 2 == 0)\nreverse_where(lambda v: v % 2 != 0)\nprint(*a)\n', **RV)
one('291', '''
low, high = min(a), max(a)
print(*[high if v == low else low if v == high else v for v in a])
''', title='Find both, then swap', space='O(n)', why='Three passes over the n entries: the minimum, the maximum and the exchange. ' + NEW)
one('292', '''
def nearest(v):
    size = (round(abs(v) * 100) + 50) // 100   # in whole hundredths: 1.5 is 150, and (150 + 50) // 100 is 2
    return -size if v < 0 else size


print(*[nearest(v) for v in a])
''', topics='array,math', title='Round the size, then put the sign back', space='O(n)', why=ONE + "Python's own round() turns 2.5 into 2 and 0.5 into 0, because it rounds halves to the even neighbour. " + NEW,
    edges=[('neg', 'Halves on both sides of zero', '6\n0.5 -0.5 2.5 -2.5 3.5 -0.49'), ('min', 'Just below and above a half', '4\n0.49 0.51 9999.5 -9999.5')])
SUBS = 'There are n(n + 1)/2 subarrays, 5,050 for n = 100'
S('293', 'E', 'array,comb', ('Two loops', '''
for l in range(1, n + 1):
    for r in range(l, n + 1):
        print(l, r)
''', 'O(n²)', 'O(1)', SUBS + ', and it prints every one.'))
S('294', 'E', 'array,comb', ('Two loops', '''
if n < 3:
    print("EMPTY")
for l in range(1, n + 1):
    for r in range(l + 2, n + 1):   # length r - l + 1 is at least 3
        print(l, r)
''', 'O(n²)', 'O(1)', 'There are (n − 2)(n − 1)/2 of them, 4,851 for n = 100, and it prints every one.'))
RUNS = '''
for l in range(n):
    r = l
    while True:
        {}
        if r + 1 == n or a[r + 1] <= a[r]:   # it cannot get longer
            break
        r += 1
'''
S('295', 'E', 'array', ('Stretch each start as far as it goes', RUNS.format('print(l + 1, r + 1)').lstrip('\n'), 'O(n²)', 'O(1)', 'For each start it stops at the first entry that does not increase, so it does one step for each subarray it prints: at most n(n + 1)/2, when the whole array increases.'))
S('296', 'M', 'array', ('Stretch each start as far as it goes', 'top = max(a)' + RUNS.format('if a[r] == top:          # increasing: the maximum can only come last\n            print(l + 1, r + 1)'), 'O(n²)', 'O(1)', 'For each start it stops at the first entry that does not increase: at most n(n + 1)/2 steps. In an increasing subarray the largest entry is the last one, so one comparison is enough.'))
S('297', 'M', 'array,series', ('Add one entry at a time', '''
sums = []
for l in range(n):
    r, total = l, a[l]
    sums.append(total)
    while r + 1 < n and a[r + 1] > a[r]:
        r += 1
        total += a[r]        # one more entry: one more addition
        sums.append(total)
print(*sums)
''', 'O(n²)', 'O(n²)', 'One addition for each subarray, at most n(n + 1)/2, because each sum starts from the one before. The list holds all the sums.'))
S('298', 'M', 'array,comb', ('Count by the length of the run', '''
count = 0
run = 1                      # length of the increasing run that ends here
for i in range(1, n):
    run = run + 1 if a[i] > a[i - 1] else 1
    count += run - 1         # that many subarrays of length 2 or more end here
print(count)
''', 'O(n)', 'O(1)', 'One comparison and two additions for each entry, although there can be over a million subarrays for n = 1500. ' + FEW))
S('299', 'E', 'array', ('Stretch each start as far as it goes', '''
found = False
for l in range(n):
    r = l
    while r < n and a[r] > 0:
        if r > l:
            print(l + 1, r + 1)
            found = True
        r += 1
if not found:
    print("EMPTY")
''', 'O(n²)', 'O(1)', 'For each start it stops at the first entry that is not positive: at most n(n + 1)/2 steps.'))
S('300', 'M', 'array,comb', ('Count by the length of the run', '''
count = 0
run = 0                      # length of the decreasing run that ends here
for i in range(n):
    run = run + 1 if i > 0 and a[i] < a[i - 1] else 1
    count += run             # that many decreasing subarrays end here
print(count)
''', 'O(n)', 'O(1)', 'One comparison and two additions for each entry, although there can be over a million subarrays for n = 1500. ' + FEW))
match('301', '''
print(1 if any(b[i:i + n] == a for i in range(m - n + 1)) else 0)
''', '1 if count > 0 else 0', 'M', big={'tpl': '{h}\n⟦i,{h-},1,1,1⟧ 2\n{n}\n⟦i,{n},1,1,1⟧', 'max': 1000})   # only the last entry of A differs
like('302', '236')
S('303', 'M', 'array', ('Keep the longest run so far', '''
best = 0                     # length of the longest run, and where it starts
start = 0
run = 0
for i in range(n):
    run = run + 1 if a[i] > 0 else 0
    if run > best:           # strictly longer: the leftmost run stays
        best, start = run, i - run + 1
print(*(start + 1, start + best) if best > 0 else ["NONE"])
''', 'O(n)', 'O(1)', ONE + FEW), edges=[('one', 'Two runs of the same length', '7\n1 2 0 3 4 0 5')])
S('304', 'M', 'array,prefix,hash', [('Try every start and end', '''
def search():
    for l in range(n):
        total = 0
        for r in range(l, n):
            total += a[r]
            if total == M:
                return l + 1, r + 1
    return ["NONE"]


print(*search())
''', 'O(n²)', 'O(1)', 'At most n(n + 1)/2 additions: 1.1 million for n = 1500. Each sum starts from the one before.'),
('Look the missing prefix sum up', '''
prefix = [0]                 # prefix[i] = the sum of the first i entries
for v in a:
    prefix.append(prefix[-1] + v)

# A subarray l..r has the sum prefix[r] - prefix[l - 1].
answer = ["NONE"]
nearest = {}                 # prefix sum -> the smallest r seen with it
for l in range(n, 0, -1):    # from the right, so that the smallest l comes last
    nearest[prefix[l]] = l
    if prefix[l - 1] + M in nearest:
        answer = l, nearest[prefix[l - 1] + M]
print(*answer)
''', 'O(n)', 'O(n)', 'One pass for the prefix sums and one with a dictionary, where a look-up takes one step on average. Both hold n numbers.')],
  edges=[('neg', 'A negative target', '5\n3 -4 1 -2 5\n-5'), ('max', 'A target that is out of reach', '3\n1000000 1000000 1000000\n1000000000')])
S('305', 'M', 'array', ('Keep the best run so far', '''
best = 0
answer = ["NONE"]
total = 0                    # sum of the positive run that ends here
for i in range(n):
    if a[i] > 0:
        if total == 0:
            start = i
        total += a[i]
        if total > best:     # strictly larger: the leftmost run stays
            best = total
            answer = start + 1, i + 1
    else:
        total = 0
print(*answer)
''', 'O(n)', 'O(1)', ONE + 'Making a run of positive numbers longer always makes its sum larger, so only whole runs matter. ' + FEW), edges=[('one', 'Two runs with the same sum', '5\n2 3 -1 4 1')])
S('306', 'M', 'array,dp', ("Kadane's algorithm", '''
best = None
total = 0
start = 0
for i in range(n):
    if total < 0:            # a negative sum before a[i] only makes it worse
        total, start = 0, i
    total += a[i]            # the best sum that ends at i
    if best is None or total > best:
        best = total
        answer = start + 1, i + 1
print(*answer)
''', 'O(n)', 'O(1)', 'One pass: the best sum that ends at an entry comes from the best one that ends just before it. Trying every subarray would take n(n + 1)/2 steps. ' + FEW),
  edges=[('one', 'Zeros before the best part', '5\n-1 0 0 5 -9'), ('neg', 'The best sum crosses a negative entry', '5\n4 -1 2 -7 5')])
one('307', every('v % 2 != 0'), **LST)
like('308', '176')
one('309', '''
sums = []
for i in range(n):
    left = a[i - 1] if i > 0 else 0
    right = a[i + 1] if i < n - 1 else 0
    sums.append(left + right)
print(*sums)
''', title='A missing neighbour counts as 0', space='O(n)', why=ONE + NEW)
prime('310', every('is_prime(v)'), out=True)

# The longest input should be the slowest kind. For these, random numbers would end the search or the runs early.
SLOWEST = {
    '149': ('{n}\n⟦i,{n},10000,1000000,143⟧', 100000),           # no perfect number: every entry gets tested
    '151': ('{n}\n⟦i,{n},-1000000,1000000,145,0,s⟧', 100000),    # increasing: every prime is a new largest one
    '160': ('{n}\n⟦d,{n},0,10000,154⟧', 100000),                 # nothing between -1 and 0
    '166': ('{n}\n⟦i,{n},-1000000,0,160⟧', 100000),              # no power of two
    '295': ('{n}\n⟦i,{n},1,1000000,288,0,us⟧', 100),             # 1, 2, 3, ...: every subarray increases
    '296': ('{n}\n⟦i,{n},1,1000000,289,0,us⟧', 100),
    '297': ('{n}\n⟦i,{n},1,1000000,290,0,us⟧', 100),
    '299': ('{n}\n⟦i,{n},1,1000000,292⟧', 100),                  # every entry is positive
}
for xid, (tpl, top) in SLOWEST.items():
    REG[xid]['big'] = {'tpl': tpl, 'max': top}
