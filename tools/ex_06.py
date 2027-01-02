"""Unit 06. Rectangular matrices."""
from ex_core import REG, S, like
from ex_05 import DIVSUM, KNOWN, PAL, SQUARE, TRIAL

FEW = 'Besides the matrix, it keeps only a few numbers.'
CELLS = 'It visits each of the m · n cells once, with a fixed number of operations for each. '
STOP = 'It visits each of the m · n cells at most once and stops at the first match. '
SAME = 'The new matrix holds m · n numbers.'
SIEVE = '''
# Sieve of Eratosthenes: cross out the multiples of each prime, up to the largest entry.
top = max(max(map(max, a)), 1)
sieve = [False, False] + [True] * (top - 1)
for d in range(2, int(top ** 0.5) + 1):
    if sieve[d]:
        sieve[d * d::d] = [False] * len(range(d * d, top + 1, d))


def is_prime(v):
    return v > 1 and sieve[v]


'''
SHOW = 'for row in {}:\n    print(*row)\n'
A = SHOW.format('a')


def one(xid, body, diff='E', topics='matrix', title='Go through the cells row by row', helper='', time='O(m · n)', space='O(1)', why=CELLS + FEW, **kw):
    S(xid, diff, topics, (title, helper + body.lstrip('\n'), time, space, why), **kw)


def prime(xid, body, diff='M', topics='matrix,nt', space='O(1)', more='', **kw):
    S(xid, diff, topics, [
        ('Test each entry by trial division', TRIAL + body.lstrip('\n'), 'O(m · n · √V)', space, 'V is the largest entry. Testing one entry takes at most √V divisions: up to 100 for V = 10⁴.' + more),
        ('Find all primes first with a sieve', SIEVE + body.lstrip('\n'), 'O(V log log V + m · n)', 'O(V)' if space == 'O(1)' else space.replace('O(', 'O(V + '),
         'V is the largest entry. The sieve crosses out about V log log V numbers once: 17,000 for V = 10⁴. After that, testing an entry takes one look-up. The sieve holds V + 1 values.' + more)], **kw)


def perfect(xid, body, diff='M', topics='matrix,nt', space='O(1)', more='', **kw):
    S(xid, diff, topics, [
        ('Add up the divisors of each entry', DIVSUM + body.lstrip('\n'), 'O(m · n · √V)', space, 'V is the largest entry. Finding the divisors of one entry in pairs takes at most √V divisions: up to 100 for V = 10⁴.' + more),
        ('Know the perfect numbers', KNOWN.replace('10^6', '10^4').lstrip('\n') + body.lstrip('\n'), 'O(m · n)', space, 'The next perfect number after 8,128 is 33,550,336, far above the limit. Looking a value up in the set takes one step.' + more)], **kw)


def count(cond):
    return f'count = 0\nfor row in a:\n    for v in row:\n        if {cond}:\n            count += 1\nprint(count)\n'


def total(cond):
    return f'total = 0\nfor row in a:\n    for v in row:\n        if {cond}:\n            total += v\nprint(total)\n'


def exists(cond, yes='1', no='0'):
    return f'def search():\n    for row in a:\n        for v in row:\n            if {cond}:\n                return {yes}     # stop at once\n    return {no}\n\n\nprint(search())\n'


def best(cond, op, miss='"NONE"'):
    return f'best = None\nfor row in a:\n    for v in row:\n        if {cond} and (best is None or v {op} best):\n            best = v\nprint({miss} if best is None else best)\n'


SE, CO, SU, SO = 'matrix,search', 'matrix,count', 'matrix,series', 'matrix,sort'
ST = dict(why=STOP + FEW, title='Stop at the first match')

one('311', A, title='Store the rows in a list', space='O(m · n)', why='Reading and printing take one step for each of the m · n cells. The list of rows holds them all.')
like('312', '311')
like('313', '311')
like('314', '311')
one('315', '''
best = a[0][0]
for row in a:
    for v in row:
        if v > best:
            best = v
print(best)
''', topics=SE, title='Keep the largest so far')
one('316', exists('v % 2 == 0 and v < 2015'), topics=SE, **ST)
prime('317', count('is_prime(v)'), topics='matrix,nt,count')
one('318', total('v < 0'), topics=SU)
one('319', '''
cells = sorted(v for row in a for v in row)
for i in range(m):
    print(*cells[i * n:(i + 1) * n])
''', topics=SO, title='Sort one long list, then cut it into rows', time='O(N log N)', space='O(N)', why='N = m · n is the number of cells. Sorting them takes about N log₂ N comparisons, 130,000 for N = 10,000. The list holds N numbers.')
one('320', total('v > 0'), topics=SU)
one('321', '''
product = 1                  # an empty product is 1
for row in a:
    for v in row:
        if v % 2 != 0:
            product *= v
print(product)
''', topics='matrix,math', why=CELLS + 'The product has no size limit in Python; with 900 entries of four digits it can reach 3,600 digits, and long numbers take longer to multiply.')
ROWK = 'Reading the matrix takes m · n steps; after that, it looks only at row k, one step for each of its n entries. ' + FEW
COLK = 'Reading the matrix takes m · n steps; after that, it looks at only one entry of each of the m rows. ' + FEW
rk = dict(title='Look at row k only', time='O(m · n)', why=ROWK)
ck = dict(title='Look at column k only', time='O(m · n)', why=COLK)
one('322', 'total = 0\nfor v in a[k - 1]:           # row k is index k - 1\n    total += v\nprint(total)\n', topics=SU, **rk)
one('323', 'product = 1\nfor row in a:\n    if row[k - 1] > 0:       # column k is index k - 1\n        product *= row[k - 1]\nprint(product)\n', topics='matrix,math', **ck)
one('324', 'total = 0\nfor v in a[k - 1]:           # row k is index k - 1\n    if v > 0:\n        total += v\nprint(total)\n', topics=SU, **rk)
one('325', 'product = 1\nfor row in a:\n    if row[k - 1] % 2 == 0:  # column k is index k - 1\n        product *= row[k - 1]\nprint(product)\n', topics='matrix,math', **ck)
one('326', 'total = 0\ncount = 0\nfor row in a:\n    for v in row:\n        if v > 0:\n            total += v\n            count += 1\nprint(total / count if count > 0 else "NONE")\n', topics=SU, title='Keep the sum and the count')
EDGE = 'i in (0, m - 1) or j in (0, n - 1)'
one('327', f'''
total = 0
for i in range(m):
    for j in range(n):
        if {EDGE}:   # a corner still counts once
            total += a[i][j]
print(total)
''', topics=SU, title='Test each cell for the border', why=CELLS + 'Going along the four sides alone would take 2(m + n) − 4 steps, but then the corners need care. ' + FEW)
one('328', '''
import math

total = 0
count = 0
for row in a:
    for v in row:
        if v > 0:
            total += math.log(v)   # the log of a product is the sum of the logs
            count += 1
print(math.exp(total / count) if count > 0 else "NONE")
''', diff='M', topics='matrix,math', title='Add logarithms instead of multiplying', why=CELLS + 'The product itself could reach 10⁴ to the power 10,000, far too large for a float; the sum of the logarithms stays below 100,000.')
one('329', 'for row in a:\n    print(*[abs(v) for v in row])\n', space='O(n)', title='Change one row at a time', why=CELLS + 'It builds one row at a time.')
one('330', '''
def nearest(v):
    size = (round(abs(v) * 100) + 50) // 100   # in whole hundredths: 1.5 is 150, and (150 + 50) // 100 is 2
    return -size if v < 0 else size


for row in a:
    print(*[nearest(v) for v in row])
''', topics='matrix,math', space='O(n)', title='Round the size, then put the sign back', why=CELLS + "Python's own round() turns 2.5 into 2, because it rounds halves to the even neighbour. It builds one row at a time.",
    edges=[('neg', 'Halves on both sides of zero', '2 3\n0.5 -0.5 2.5\n-2.5 3.5 -0.49')])
like('331', '322')
one('332', 'total = 0\nfor row in a:\n    if row[k - 1] % 2 != 0:  # column k is index k - 1\n        total += row[k - 1]\nprint(total)\n', topics=SU, **ck)
perfect('333', total('is_perfect(v)'), topics='matrix,nt,series')
one('334', count('v > 0'), topics=CO)
like('335', '317')
one('336', count('v == x'), topics=CO)
one('337', '''
count = 0
for row in a:
    for v in row:
        count += len(str(v))
print(count)
''', topics='matrix,digits,count', time='O(m · n · d)', why='It visits each of the m · n cells once. Writing a number as text takes d steps, where d is its number of digits: at most 5. ' + FEW)
one('338', 'count = 0\nfor v in a[k - 1]:           # row k is index k - 1\n    if v > 0:\n        count += 1\nprint(count)\n', topics=CO, **rk)
one('339', KNOWN.replace('10^6', '10^4').lstrip('\n') + 'count = 0\nfor v in a[k - 1]:           # row k is index k - 1\n    if is_perfect(v):\n        count += 1\nprint(count)\n', topics='matrix,nt,count', title='Know the perfect numbers', time='O(m · n)', why=ROWK + ' Looking a value up in the set takes one step.')
one('340', 'count = 0\nfor row in a:\n    if row[k - 1] < 0:       # column k is index k - 1\n        count += 1\nprint(count)\n', topics=CO, **ck)
one('341', f'''
count = 0
for i in range(m):
    for j in range(n):
        if ({EDGE}) and a[i][j] > 0:
            count += 1
print(count)
''', topics=CO, title='Test each cell for the border')
AROUND = '''
def around(i, j):            # the values of the up to 8 neighbours of a cell
    return [a[x][y] for x in range(max(i - 1, 0), min(i + 2, m))
            for y in range(max(j - 1, 0), min(j + 2, n)) if (x, y) != (i, j)]


'''
EIGHT = 'It visits each of the m · n cells once and compares it with at most 8 neighbours. ' + FEW
one('342', '''
count = 0
for i in range(m):
    for j in range(n):
        near = around(i, j)
        if near and a[i][j] > max(near):   # a single cell has no neighbour
            count += 1
print(count)
''', diff='M', topics=CO, helper=AROUND, title='Compare each cell with its neighbours', why=EIGHT)
EXT = 'near and (a[i][j] > max(near) or a[i][j] < min(near))'
one('343', f'''
count = 0
for i in range(m):
    for j in range(n):
        near = around(i, j)
        if {EXT}:
            count += 1
print(count)
''', diff='M', topics=CO, helper=AROUND, title='Compare each cell with its neighbours', why=EIGHT)
one('344', 'print(len({v for row in a for v in row}))   # a set drops the repeats\n', topics='matrix,hash,count', title='Let a set drop the repeats', space='O(m · n)', why='Adding a value to a set takes one step on average, so m · n steps in all. The set holds at most m · n values.')
one('345', f'''
total = 0
for i in range(m):
    for j in range(n):
        near = around(i, j)
        if {EXT}:
            total += a[i][j]
print(total)
''', diff='M', topics=SU, helper=AROUND, title='Compare each cell with its neighbours', why=EIGHT)
one('346', '''
row_max = [max(row) for row in a]
col_max = [max(col) for col in zip(*a)]    # zip(*a) gives the columns
down, up = {}, {}            # the maximum of each diagonal: j - i stays the same going down, i + j going up
for i in range(m):
    for j in range(n):
        down[j - i] = max(down.get(j - i, a[i][j]), a[i][j])
        up[i + j] = max(up.get(i + j, a[i][j]), a[i][j])
count = 0
for i in range(m):
    for j in range(n):
        if a[i][j] == row_max[i] == col_max[j] == down[j - i] == up[i + j]:
            count += 1
print(count)
''', diff='M', topics='matrix,count,hash', title='Find the maximum of every line first', space='O(m + n)', why='Four maxima cover each cell: its row, its column and its two diagonals. Finding them all takes 4 · m · n steps, and then each cell needs four comparisons. Walking along the lines from every cell would take O(m · n · (m + n)). There are m rows, n columns and 2(m + n − 1) diagonals.')
one('347', '''
row_max = [max(row) for row in a]
col_min = [min(col) for col in zip(*a)]    # zip(*a) gives the columns
count = 0
for i in range(m):
    for j in range(n):
        if a[i][j] == row_max[i] and a[i][j] == col_min[j]:
            count += 1
print(count)
''', diff='M', topics=CO, title='Find each row maximum and column minimum first', space='O(m + n)', why='Finding the row maxima and the column minima takes 2 · m · n steps; then each cell needs two comparisons. The two lists hold m + n numbers.')
one('348', exists('v > 0'), topics=SE, **ST)
perfect('349', exists('is_perfect(v)'), topics='matrix,search,nt')
one('350', exists('v % 2 != 0'), topics=SE, **ST)
one('351', exists('v <= 0', '0', '1'), topics='matrix', title='Look for an exception', why='It visits each of the m · n cells at most once and stops at the first one that is not positive. ' + FEW)
one('352', '''
row = a[k - 1]
print(1 if all(row[j] < row[j + 1] for j in range(n - 1)) else 0)
''', title='Compare neighbours in row k', time='O(m · n)', why='Reading the matrix takes m · n steps; after that, at most n − 1 comparisons, stopping at the first pair out of order. ' + FEW)
one('353', '''
ok = all(a[i][k - 1] > a[i + 1][k - 1] for i in range(m - 1))
print(1 if ok else 0)
''', title='Compare neighbours in column k', time='O(m · n)', why='Reading the matrix takes m · n steps; after that, at most m − 1 comparisons, stopping at the first pair out of order. ' + FEW)
one('354', '''
ok = 1
for i in range(m):
    for j in range(n):
        if j > 0 and a[i][j - 1] <= a[i][j]:   # the cell on the left
            ok = 0
        if i > 0 and a[i - 1][j] <= a[i][j]:   # the cell above
            ok = 0
print(ok)
''', title='Compare each cell with the ones on its left and above', why='At most two comparisons for each of the m · n cells. ' + FEW)
RL = 'The list holds at most m row numbers.'


def rows(cond):
    return f'rows = [i + 1 for i in range(m) if {cond}]\nprint(*(rows or ["EMPTY"]))\n'


RW = dict(topics=SE, title='Test each row', space='O(m)', why='It visits each of the m · n cells at most once: a row is done as soon as the answer for it is known. ' + RL)
one('355', rows('all(v < 0 for v in a[i])'), **RW)
one('356', rows('all(v % 2 == 0 for v in a[i])'), **RW)
prime('357', rows('any(is_prime(v) for v in a[i])'), topics='matrix,search,nt', space='O(m)', more=' ' + RL)
one('358', rows('any(v % 2 == 0 for v in a[i])'), **RW)
one('359', rows('any(v < 0 for v in a[i])'), **RW)
one('360', 'columns = [j + 1 for j in range(n) if any(is_square(row[j]) for row in a)]\nprint(*(columns or ["EMPTY"]))\n', helper=SQUARE, topics='matrix,search,nt', title='Test each column with whole roots', space='O(n)', why='It visits each of the m · n cells at most once: a column is done as soon as a square is found in it. The list holds at most n column numbers.')
one('361', rows('min(a[i]) < 0 < max(a[i]) and 0 in a[i]'), topics=SE, title='Use the minimum and the maximum', space='O(m)', why='Three passes over each row: its minimum, its maximum and the search for 0. That is at most 3 · m · n steps. ' + RL,
    edges=[('zero', 'In two rows, one of the three signs is missing', '3 3\n-1 0 -2\n0 4 0\n6 0 -3')])
one('362', rows('all(a[i][j] > a[i][j + 1] for j in range(n - 1))'), topics='matrix', title='Compare neighbours in each row', space='O(m)', why='At most n − 1 comparisons for each of the m rows. ' + RL)
one('363', 'columns = [j + 1 for j in range(n) if all(a[i][j] < a[i + 1][j] for i in range(m - 1))]\nprint(*(columns or ["EMPTY"]))\n', topics='matrix', title='Compare neighbours in each column', space='O(n)', why='At most m − 1 comparisons for each of the n columns. The list holds at most n column numbers.')
SUBM = '''
def matches(i, j):           # does A fit with its top left corner on cell (i, j) of B?
    return all(b[i + x][j:j + q] == a[x] for x in range(p))


p, q = len(a), len(a[0])
r, s = len(b), len(b[0])
'''
SM = dict(diff='M', topics='matrix,search', helper='', title='Compare at every place', time='O(r · s · p · q)', space='O(q)', why='A is p × q and B is r × s. There are (r − p + 1)(s − q + 1) places, and comparing one takes at most p · q steps: at most 176,400 in all, when A is half as large as B. Most places fail on the first row. Each slice copies q entries.',
          edges=[('zero', 'Only zeros', '1 2\n0 0\n2 3\n0 0 0\n0 0 0'), ('neg', 'The same numbers with other signs', '1 2\n-1 2\n2 2\n1 2\n-1 -2'), ('max', 'Every place matches', '2 2\n5 5\n5 5\n4 5\n5 5 5 5 5\n5 5 5 5 5\n5 5 5 5 5\n5 5 5 5 5'), ('neg', 'Negative values', '1 2\n-1 -10000\n2 3\n-1 -10000 -1\n10000 -1 -10000'), ('one', 'A is wider than B', '1 3\n1 2 3\n3 1\n1\n2\n3'), ('one', 'A is a single cell', '1 1\n0\n2 2\n0 1\n1 0'), ('', 'A differs only in its last cell', '2 2\n1 2\n3 4\n2 2\n1 2\n3 5')],
          big={'tpl': '{h} {h}\n⟦i,{hh},1,1,1,{h}⟧\n{n} {n}\n⟦i,{nn},1,1,1,{n}⟧', 'max': 40})
one('364', SUBM + 'print(1 if any(matches(i, j) for i in range(r - p + 1) for j in range(s - q + 1)) else 0)\n', **SM)
one('365', SUBM + 'print(sum(1 for i in range(r - p + 1) for j in range(s - q + 1) if matches(i, j)))\n', **dict(SM, topics='matrix,count'))
one('366', exists('v % 2 == 0', 'v', '"NONE"'), topics=SE, **ST)
like('367', '315')
one('368', '''
values = sorted({v for row in a for v in row}, reverse=True)   # a set drops the repeats
print(values[1] if len(values) > 1 else "NONE")
''', topics='matrix,hash,sort', title='Sort the different values', time='O(N log N)', space='O(N)', why='N = m · n is the number of cells. Building the set takes N steps on average, and sorting at most N values about N log₂ N comparisons.')
one('369', exists('v > 0', 'v', '"NONE"'), topics=SE, **ST)
one('370', best('v < 0', '>'), topics=SE, title='Keep the largest negative entry so far')
one('371', 'top = max(map(max, a))\nprint(*[i + 1 for i in range(m) if top in a[i]])\n', topics=SE, title='Find the maximum, then the rows with it', space='O(m)', why='Two passes over the m · n cells: one for the maximum, one to look for it in each row. ' + RL)
one('372', 'print(max(a[k - 1]))          # row k is index k - 1\n', topics=SE, **rk)
one('373', 'print(min(row[k - 1] for row in a))   # column k is index k - 1\n', topics=SE, **ck)
prime('374', exists('is_prime(v)', 'v', '"NONE"'), topics='matrix,search,nt')
one('375', best('v % 2 == 0', '>'), topics=SE, title='Keep the largest even entry so far')
one('376', best('v > 0', '<'), topics=SE, title='Keep the smallest positive entry so far')
prime('377', best('is_prime(v)', '>').replace('is_prime(v) and (best is None or v > best)', '(best is None or v > best) and is_prime(v)'), topics='matrix,search,nt')
DIGC = '''
counts = [0] * 10
for row in a:
    for v in row:
        for c in str(abs(v)):
            counts[int(c)] += 1
'''
DG = dict(topics='matrix,digits,count', time='O(m · n · d)', title='Count each digit', why='It visits each of the m · n cells once and looks at its d digits, at most 5. Ten counters are enough, whatever the size of the matrix.')
one('378', DIGC + 'print(counts.index(max(counts)))   # index() finds the first, so the smallest digit\n', **DG)
one('379', '''
low = min(map(min, a))
print(sum(row.count(low) for row in a))
''', topics=CO, title='Find the minimum, then count it', why='Two passes over the m · n cells: one for the minimum, one to count it. ' + FEW)
one('380', '''
evens = [v for row in a for v in row if v % 2 == 0]
print(evens.count(min(evens)) if evens else 0)
''', topics=CO, title='Collect the even entries first', space='O(m · n)', why='Three passes: one over the m · n cells, then one for the minimum of the even entries and one to count it. The list holds at most m · n numbers.')
one('381', '''
counts = {}
for row in a:
    for v in row:
        counts[v] = counts.get(v, 0) + 1
top = max(counts.values())
print(min(v for v in counts if counts[v] == top))
''', topics='matrix,hash,count', title='Count with a dictionary', space='O(m · n)', why='One pass over the m · n cells; a look-up in a dictionary takes one step on average. The dictionary holds at most m · n different values.')
one('382', best('is_square(v)', '>'), topics='matrix,search,nt', helper=SQUARE, title='Test each entry with its whole root')
perfect('383', best('is_perfect(v)', '<'), topics='matrix,search,nt')
one('384', DIGC + 'top = max(counts)\nprint(*[digit for digit in range(10) if counts[digit] == top])\n', **DG)
SCORE = '{}\nbest = {}(score)\nprint(*[{} + 1 for {} in range({}) if score[{}] == best])\n'


def most(xid, what, row=True, low=False, diff='E', topics=SU, title='Score each row, then compare', **kw):
    x, size = ('i', 'm') if row else ('j', 'n')
    one(xid, SCORE.format(f'score = [{what}]', 'min' if low else 'max', x, x, size, x), diff=diff, topics=topics, title=title, space=f'O({size})',
        why='It visits each of the m · n cells once to score the ' + ('rows' if row else 'columns') + f', and then compares {size} scores. The list holds {size} numbers.', **kw)


most('385', 'sum(row) for row in a')
most('386', 'sum(row[j] for row in a) for j in range(n)', row=False, low=True, title='Score each column, then compare')
most('387', 'sum(1 for v in row if v % 2 == 0) for row in a', topics=CO)
prime('388', SCORE.format('score = [sum(1 for v in row if is_prime(v)) for row in a]', 'max', 'i', 'i', 'm', 'i'), topics='matrix,nt,count', space='O(m)', more=' The list of scores holds m numbers.')
perfect('389', SCORE.format('score = [sum(1 for v in row if is_perfect(v)) for row in a]', 'max', 'i', 'i', 'm', 'i'), topics='matrix,nt,count', space='O(m)', more=' The list of scores holds m numbers.')
one('390', SCORE.format('score = [sum(len(str(abs(row[j]))) for row in a) for j in range(n)]', 'max', 'j', 'j', 'n', 'j'), topics='matrix,digits,count', time='O(m · n · d)', space='O(n)', title='Score each column, then compare', why='It visits each of the m · n cells once. Writing a number as text takes d steps, where d is its number of digits: at most 5. The list holds n numbers.')
S('391', 'H', 'matrix,dp,prefix', ('Squeeze the rows between top and bottom into one', '''
best = None                  # (minus the sum, top, left, bottom, right): the smallest one wins
for top in range(m):
    column = [0] * n         # sums of each column from row top down to row bottom
    for bottom in range(top, m):
        row = a[bottom]
        total, left = 0, 0
        found = None
        for j in range(n):   # Kadane's algorithm on the column sums
            column[j] += row[j]
            if total < 0:
                total, left = 0, j
            total += column[j]
            if found is None or total > found:
                found, l, r = total, left, j
        key = (-found, top, l, bottom, r)
        if best is None or key < best:
            best = key
total, top, left, bottom, right = best
print(-total, top + 1, left + 1, bottom + 1, right + 1)
''', 'O(m² · n)', 'O(n)', "There are m(m + 1)/2 pairs of rows, and for each pair Kadane's algorithm finds the best columns in one pass: 505,000 steps for a 100 × 100 matrix. Trying every rectangle would take over 25 million, even with prefix sums. The column sums take n numbers."),
  edges=[('neg', 'The best sum of a matrix without positive entries', '2 2\n-5 -2\n-2 -9'), ('one', 'Several rectangles with the same sum', '2 3\n1 -1 1\n-1 1 -1'), ('one', 'Zeros around the best cell', '3 3\n0 0 0\n0 7 0\n0 0 0')])
MOVE = 'It copies each of the m · n cells once. ' + SAME
one('392', 'a[p - 1], a[q - 1] = a[q - 1], a[p - 1]\n' + A, title='Exchange two rows of the list', why='The exchange itself takes one step: the list only holds references to its rows. Printing the matrix takes m · n steps.')
one('393', '''
for row in a:
    row[p - 1], row[q - 1] = row[q - 1], row[p - 1]
    print(*row)
''', title='Exchange two entries in each row', why='One exchange for each of the m rows. Printing the matrix takes m · n steps. ' + FEW)
SHR = 'Only references to the rows move, m of them. Printing the matrix takes m · n steps.'
one('394', 'a = [a[-1]] + a[:-1]          # the last row comes first\n' + A, title='Cut the list of rows', space='O(m)', why=SHR)
one('395', 'a = a[1:] + [a[0]]           # the first row comes last\n' + A, title='Cut the list of rows', space='O(m)', why=SHR)
one('396', 'for row in a:\n    print(*row[1:], row[0])\n', title='Cut each row', space='O(n)', why=CELLS + 'It copies one row at a time.')
one('397', 'for row in a:\n    print(row[-1], *row[:-1])\n', title='Cut each row', space='O(n)', why=CELLS + 'It copies one row at a time.')
BORDER = '''
# The border cells in clockwise order, from the top left corner.
border = [(0, j) for j in range(n)] + [(i, n - 1) for i in range(1, m)]
if m > 1:
    border += [(m - 1, j) for j in range(n - 2, -1, -1)]
if n > 1:
    border += [(i, 0) for i in range(m - 2, 0, -1)]
'''
BD = dict(diff='M', title='List the border cells in order', space='O(m + n)', why='The border has 2(m + n) − 4 cells, and each moves once. Reading and printing the matrix take m · n steps. The two lists hold the border.')
one('398', BORDER + '''
values = [a[i][j] for i, j in border]
values = [values[-1]] + values[:-1]    # each value goes one place further
for (i, j), v in zip(border, values):
    a[i][j] = v
''' + A, topics='matrix,sim', **BD)
one('399', BORDER + '''
values = [a[i][j] for i, j in border]
values = values[1:] + [values[0]]      # each value goes one place back
for (i, j), v in zip(border, values):
    a[i][j] = v
''' + A, topics='matrix,sim', **BD)
one('400', 'del a[k - 1]                 # row k is index k - 1\nif not a:\n    print("EMPTY")\n' + A, title='Delete one row of the list', why='Deleting moves at most m − 1 references to rows. Printing the rest takes at most m · n steps.')
one('401', '''
if n == 1:
    print("EMPTY")
else:
    for row in a:
        del row[k - 1]       # column k is index k - 1
        print(*row)
''', title='Delete one entry of each row', why='Deleting from a row moves at most n − 1 entries, so at most m · n in all.')
TURN = 'Each of the m · n cells is copied once to its new place. ' + SAME
one('402', '''
# Row i of the result is column i of A, read from the bottom up.
for column in zip(*a[::-1]):
    print(*column)
''', title='Columns become rows', space='O(m · n)', why=TURN)
one('403', 'for row in a[::-1]:\n    print(*row[::-1])\n', title='Turn both orders around', space='O(m + n)', why=CELLS + 'It copies the list of rows and one row at a time.')
one('404', '''
# The last column of A becomes the first row.
for column in list(zip(*a))[::-1]:
    print(*column)
''', title='Columns become rows', space='O(m · n)', why=TURN)
one('405', 'for row in a:\n    print(*row[::-1])\n', title='Turn each row around', space='O(n)', why=CELLS + 'It copies one row at a time.')
one('406', SHOW.format('a[::-1]'), title='Turn the list of rows around', space='O(m)', why=SHR)
SRW = dict(topics=SO, title='Sort one row', time='O(n log n + m · n)', space='O(n)', why="Sorting row k takes about n log₂ n comparisons; printing the matrix takes m · n steps. Python's sort may use n/2 extra places.")
SCL = dict(topics=SO, title='Take the column out, sort it, put it back', time='O(m log m + m · n)', space='O(m)', why='Sorting the m entries of column k takes about m log₂ m comparisons; printing the matrix takes m · n steps. The column holds m numbers.')
one('407', 'a[k - 1].sort()\n' + A, **SRW)
one('408', 'a[k - 1].sort(reverse=True)\n' + A, **SRW)
COLS = '''
column = sorted([row[k - 1] for row in a]{})
for row, v in zip(a, column):
    row[k - 1] = v
'''
one('409', COLS.format('') + A, **SCL)
one('410', COLS.format(', reverse=True') + A, **SCL)
PICK = 'N = m · n is the number of cells. One pass collects the entries, and sorting them takes about N log₂ N comparisons. The list holds at most N numbers.'
pick = dict(topics=SO, title='Collect them, then sort', time='O(N log N)', space='O(N)', why=PICK)
one('411', 'found = sorted([v for row in a for v in row if v % 2 == 0], reverse=True)\nprint(*(found or ["EMPTY"]))\n', **pick)
one('412', TRIAL.lstrip('\n') + 'found = sorted(v for row in a for v in row if is_prime(v))\nprint(*(found or ["EMPTY"]))\n', topics='matrix,sort,nt', title='Collect them, then sort', time='O(N√V + N log N)', space='O(N)', why='N = m · n is the number of cells and V the largest entry. Testing an entry takes at most √V divisions, up to 100; sorting takes about N log₂ N comparisons. The list holds at most N numbers.')
one('413', 'for i in range(m):\n    a[i].sort(reverse=i % 2 == 0)   # index 0 is row 1, an odd row\n' + A, topics=SO, title='Sort each row on its own', time='O(m · n log n)', space='O(n)', why="Sorting one row takes about n log₂ n comparisons, and there are m rows. Python's sort may use n/2 extra places.")
one('414', '''
columns = [sorted(c, reverse=j % 2 == 1) for j, c in enumerate(zip(*a))]   # index 0 is column 1, an odd one
for row in zip(*columns):    # columns become rows again
    print(*row)
''', topics=SO, title='Sort each column on its own', time='O(n · m log m)', space='O(m · n)', why='Sorting one column takes about m log₂ m comparisons, and there are n columns. ' + SAME)
MODE = '''
def cell(t):                 # place t in row order: its row and column
    return t // n, t % n


places = {}
if mode == "B":              # with a buffer
    values = sorted([a[i][j] for i, j in map(cell, places)]{})
    for (i, j), v in zip(map(cell, places), values):
        a[i][j] = v
else:                        # selection sort inside the matrix
    for s in {}:
        i, j = cell(s)
        for t in {}:
            x, y = cell(t)
            if a[x][y] {} a[i][j]:
                a[i][j], a[x][y] = a[x][y], a[i][j]
'''


def mode(xid, test, down, topics=SO):
    t = 'range(m * n)' if not test else f'[t for t in range(m * n) if a[t // n][t % n] {test}]'
    op = '>' if down else '<'
    if not test:
        code = MODE.format(t, ', reverse=True' if down else '', 'places', 'range(s + 1, m * n)', op)
    else:
        code = f'''
def cell(t):                 # place t in row order: its row and column
    return t // n, t % n


def moves(t):                # does the entry at place t take part?
    i, j = cell(t)
    return a[i][j] {test}


def put(places, values):
    for t, v in zip(places, values):
        i, j = cell(t)
        a[i][j] = v


if mode == "B":              # with a buffer
    places = [t for t in range(m * n) if moves(t)]
    put(places, sorted([a[t // n][t % n] for t in places]{', reverse=True' if down else ''}))
else:                        # selection sort inside the matrix, with no list
    for s in range(m * n):
        if moves(s):
            i, j = cell(s)
            for t in range(s + 1, m * n):
                x, y = cell(t)
                if moves(t) and a[x][y] {op} a[i][j]:
                    a[i][j], a[x][y] = a[x][y], a[i][j]
'''
    one(xid, code + A, diff='M', topics=topics, title='A buffer, or swaps in place', time='O(N log N) or O(N²)', space='O(N) or O(1)',
        why='N = m · n is the number of cells. Mode B sorts a list of up to N numbers with about N log₂ N comparisons. Mode I uses no list: it compares each cell with every later one, N(N − 1)/2 comparisons, 404,550 for a 30 × 30 matrix.',
        edges=[('zero', 'Buffer mode, with zeros and negative values', '2 3\n-4 7 0\n0 3 -2\nB')])


mode('415', '', False)
mode('416', '> 0', False)
mode('417', '% 2 == 0', True)
SLOTS = '''
def sort_where(test, down=False):   # sort only the entries that pass the test, in their own places
    places = [(i, j) for i in range(m) for j in range(n) if test(a[i][j])]
    values = sorted([a[i][j] for i, j in places], reverse=down)
    for (i, j), v in zip(places, values):
        a[i][j] = v


'''
SL = dict(diff='M', topics=SO, helper=SLOTS, title='Sort each group in its own places', time='O(N log N)', space='O(N)', why='N = m · n is the number of cells. Picking the entries out and putting them back takes N steps; sorting them takes about N log₂ N comparisons. The lists hold at most N places and values.')
one('418', 'sort_where(lambda v: v < 0)\nsort_where(lambda v: v > 0, down=True)\n' + A, **SL)
one('419', 'sort_where(lambda v: v % 2 == 0)\nsort_where(lambda v: v % 2 != 0, down=True)\n' + A, **SL)
BS = dict(diff='M', topics=SO, title='List the border cells in order, then sort', time='O(b log b + m · n)', space='O(b)', why='The border has b = 2(m + n) − 4 cells, at most 396. Sorting their values takes about b log₂ b comparisons; printing the matrix takes m · n steps.')
one('420', BORDER + '''
values = sorted(a[i][j] for i, j in border)
for (i, j), v in zip(border, values):
    a[i][j] = v
''' + A, **BS)
one('421', BORDER + '''
border = [(i, j) for i, j in border if a[i][j] > 0]   # only the positive ones move
values = sorted(a[i][j] for i, j in border)
for (i, j), v in zip(border, values):
    a[i][j] = v
''' + A, **BS)
one('422', 'a.sort(key=sum)              # equal sums keep their order: the sort is stable\n' + A, topics=SO, title='Sort the rows by their sums', time='O(m log m + m · n)', space='O(m)', why='Each row is added up once, m · n steps in all; sorting m sums takes about m log₂ m comparisons. The sort keeps one sum for each row.')
one('423', '''
values = sorted(v for row in a for v in row)
top, left, bottom, right = 0, 0, m - 1, n - 1
path = []                    # the cells in spiral order
while top <= bottom and left <= right:
    path += [(top, j) for j in range(left, right + 1)]
    path += [(i, right) for i in range(top + 1, bottom + 1)]
    if top < bottom:
        path += [(bottom, j) for j in range(right - 1, left - 1, -1)]
    if left < right:
        path += [(i, left) for i in range(bottom - 1, top, -1)]
    top, left, bottom, right = top + 1, left + 1, bottom - 1, right - 1
for (i, j), v in zip(path, values):
    a[i][j] = v
''' + A, diff='M', topics='matrix,sort,sim', title='Walk around ring by ring', time='O(N log N)', space='O(N)', why='N = m · n is the number of cells. The walk visits each cell once; sorting takes the most time, about N log₂ N comparisons. The lists hold N places and N values.')
one('424', '''
values = sorted(v for row in a for v in row)
for i in range(m):
    row = values[i * n:(i + 1) * n]
    print(*(row if i % 2 == 0 else row[::-1]))   # every second row runs backwards
''', topics=SO, title='Sort, then turn every second row around', time='O(N log N)', space='O(N)', why='N = m · n is the number of cells. Sorting takes about N log₂ N comparisons; cutting and turning the rows takes N steps. The list holds N numbers.')
one('425', 'found = sorted([v for row in a for v in row if v < 0], reverse=True)\nprint(*(found or ["EMPTY"]))\n', **pick)
one('426', 'b = [[abs(v) for v in row] for row in a]\n' + SHOW.format('b'), title='Build the new matrix row by row', space='O(m · n)', why=CELLS + SAME)
one('427', '''
row_max = [max(row) for row in a]
col_max = [max(column) for column in zip(*a)]   # zip(*a) gives the columns
for i in range(m):
    print(*[max(row_max[i], col_max[j]) for j in range(n)])
''', diff='M', title='Find each row and column maximum first', space='O(m + n)', why='Finding the maxima takes 2 · m · n steps; then each cell needs one comparison. Searching a row and a column for every cell would take O(m · n · (m + n)). The two lists hold m + n numbers.')
one('428', '''
for i in range(m):
    print(*[sum(1 for v in around(i, j) if v > 0) for j in range(n)])
''', diff='M', topics='matrix,count', helper=AROUND, title='Look at the neighbours of each cell', space='O(n)', why='It visits each of the m · n cells once and looks at its at most 8 neighbours. It builds one row at a time.')

# The longest input should be the slowest kind. For these, random numbers would end the search early.
REG['357']['big'] = {'tpl': '{n} {n}\n⟦i,{nn},9974,10000,344,{n}⟧', 'max': 100}   # no prime lies between 9,974 and 10,000
# A holds only ones except for its last cell, so every place of B gets compared to the end.
REG['364']['big'] = {'tpl': '{h} {h}\n⟦i,{hh-},1,1,1,{h}⟧ 2\n{n} {n}\n⟦i,{nn},1,1,1,{n}⟧', 'max': 40}
