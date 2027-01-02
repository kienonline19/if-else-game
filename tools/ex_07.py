"""Unit 07. Square matrices."""
import ex_06
from ex_core import S, like
from ex_06 import A, AROUND, SHOW, SLOTS, best, count, exists, prime, total

FEW = 'Besides the matrix, it keeps only a few numbers.'
CELLS = 'It visits each of the n² cells once, with a fixed number of operations for each. '
STOP = 'It visits each of the n² cells at most once and stops at the first match. '
DIAG = 'Reading the matrix takes n² steps; after that, it visits only the n cells of the diagonal. ' + FEW
HALF = 'It visits only the n(n − 1)/2 cells on that side of the diagonal, 4,950 for n = 100. ' + FEW
SE, CO, SU, SO = 'matrix,search', 'matrix,count', 'matrix,series', 'matrix,sort'


def one(xid, body, diff='E', topics='matrix', title='Go through the cells row by row', helper='', time='O(n²)', space='O(1)', why=CELLS + FEW, **kw):
    S(xid, diff, topics, (title, helper + body.lstrip('\n'), time, space, why), **kw)


def square(xid, other):
    """The same program as an exercise of unit 06, on an n x n matrix: m is n here."""
    from ex_core import REG
    r = REG[other]
    sols = []
    for s in r['sols']:
        why = s['why'].replace('m · n', 'n²').replace('m rows', 'n rows').replace('m references', 'n references').replace('m row numbers', 'n row numbers')
        why = why.replace('sorting m sums takes about m log₂ m', 'sorting n sums takes about n log₂ n').replace('N = n²', 'N = n²')
        code = s['c'].replace('range(m)', 'range(n)').replace('range(m - 1)', 'range(n - 1)').replace(', m))', ', n))').replace('m * n', 'n * n')
        big_o = [s[k].replace('m · n', 'n²').replace('O(m log m + n²)', 'O(n²)').replace('O(m)', 'O(n)') for k in ('time', 'space')]
        sols.append((s['t'], code, big_o[0], big_o[1], why))
    S(xid, r['diff'], ','.join(r['topics']), sols)


square('429', '311')
square('430', '311')
REGION = '''
# How far a cell is from a diagonal: 0 on it, negative above it, positive below it.
def side(i, j):
    return i - j if code[0] == "M" else i + j - (n - 1)


if code == "ALL":
    for row in a:
        print(*row)
else:
    found = []
    for i in range(n):
        for j in range(n):
            s = side(i, j)
            if s == 0 and len(code) == 1 or s < 0 and code[1:] == "U" or s > 0 and code[1:] == "L":
                found.append(a[i][j])
    print(*(found or ["EMPTY"]))
'''
one('431', REGION, diff='M', topics='matrix,cond', title='Measure how far each cell is from the diagonal', space='O(n²)', why=CELLS + 'The list holds at most n(n − 1)/2 entries.',
    edges=[('neg', 'Below the main diagonal', '3\n-1 2 -3\n-4 5 -6\n-7 8 -9\nML'), ('', 'The other diagonal', '3\n1 2 3\n4 5 6\n7 8 9\nA'),
           ('zero', 'Zeros and negative values, code M', '3\n-4 7 0\n3 0 -2\n5 0 -8\nM'), ('zero', 'Zeros and negative values, code ALL', '2\n0 -5\n3 0\nALL'), ('zero', 'Zeros and negative values, code AU', '3\n0 -7 4\n-3 2 5\n6 1 8\nAU')])
like('432', '431')
square('433', '315')
square('434', '316')
square('435', '317')
square('436', '318')
square('437', '319')
ABOVE = 'total = 0\nfor i in range(n):\n    for j in range({}):\n        total += a[i][j]\nprint(total)\n'
one('438', ABOVE.format('i + 1, n'), topics=SU, title='Start each row after the diagonal', why=HALF)
one('439', ABOVE.format('i'), topics=SU, title='Stop each row before the diagonal', why=HALF)
one('440', 'print(sum(a[i][i] for i in range(n)))\n', topics=SU, title='Use one index', time='O(n²)', why=DIAG)
one('441', 'print(sum(a[i][n - 1 - i] for i in range(n)))   # the column goes from n - 1 down to 0\n', topics=SU, title='Use one index', time='O(n²)', why=DIAG)
one('442', '''
total = 0
for i in range(n):
    for j in range(n):
        border = i in (0, n - 1) or j in (0, n - 1)   # a corner still counts once
        if border and a[i][j] % 2 == 0:
            total += a[i][j]
print(total)
''', topics=SU, title='Test each cell for the border')
BESTS = 'print({}((a[i][j] for i in range(n) for j in range({})), default="NONE"))\n'
one('443', BESTS.format('max', 'i + 1, n'), topics=SE, title='Search one side of the diagonal', why=HALF)
one('444', BESTS.format('min', 'i'), topics=SE, title='Search one side of the diagonal', why=HALF)
one('445', 'print(max(a[i][i] for i in range(n)))\n', topics=SE, title='Use one index', time='O(n²)', why=DIAG)
one('446', 'print(max(a[i][n - 1 - i] for i in range(n)))   # the column goes from n - 1 down to 0\n', topics=SE, title='Use one index', time='O(n²)', why=DIAG)
square('447', '377')
one('448', '''
cells = sorted(v for row in a for v in row)
if len(cells) < 2:
    print("NONE")
else:                        # in sorted order, the closest values stand side by side
    gap, i = min((cells[i + 1] - cells[i], i) for i in range(len(cells) - 1))
    print(cells[i], cells[i + 1])
''', diff='M', topics=SO, title='Sort, then compare neighbours', time='O(N log N)', space='O(N)', why='N = n² is the number of cells. Sorting takes about N log₂ N comparisons, 130,000 for N = 10,000; comparing every two cells would take 50 million. The list holds N numbers.')
one('449', '''
# above[i][j] = the sum of the rectangle from the top left corner down to row i, column j
above = [[0] * (n + 1) for _ in range(n + 1)]
for i in range(n):
    for j in range(n):
        above[i + 1][j + 1] = a[i][j] + above[i][j + 1] + above[i + 1][j] - above[i][j]
best = None
for i in range(n - k + 1):
    for j in range(n - k + 1):
        total = above[i + k][j + k] - above[i][j + k] - above[i + k][j] + above[i][j]
        if best is None or total > best:   # strictly larger: the first tied block stays
            best, row, column = total, i + 1, j + 1
print(best, row, column)
''', diff='M', topics='matrix,prefix', title='Sums of rectangles from the corner', space='O(n²)', why='One pass builds the table, and after that each of the (n − k + 1)² blocks takes four look-ups, whatever k is. Adding every block up cell by cell would take up to 6.5 million steps for n = 100. The table holds (n + 1)² numbers.')
one('450', '''
count = 0
for i in range(n):
    for j in range(i):       # each pair once
        if a[i][j] == a[j][i]:
            count += 1
print(count)
''', topics=CO, title='Compare each cell with its reflection', why='n(n − 1)/2 comparisons, one for each pair. ' + FEW)
one('451', 'print(sum(1 for row in a if all(row[j] > row[j + 1] for j in range(n - 1))))\n', topics=CO, title='Compare neighbours in each row', why='At most n − 1 comparisons for each of the n rows. ' + FEW)
square('452', '342')
one('453', 'print(sum(1 for i in range(n) if a[i][i] > 0))\n', topics=CO, title='Use one index', time='O(n²)', why=DIAG)
one('454', 'print(sum(1 for i in range(n) if a[i][n - 1 - i] < 0))   # the column goes from n - 1 down to 0\n', topics=CO, title='Use one index', time='O(n²)', why=DIAG)
one('455', 'print(sum(1 for i in range(n) for j in range(i + 1, n) if a[i][j] % 2 == 0))\n', topics=CO, title='Start each row after the diagonal', why=HALF)
one('456', 'print(1 if all(a[i][i] < a[i + 1][i + 1] for i in range(n - 1)) else 0)\n', title='Compare neighbours on the diagonal', time='O(n²)', why='Reading the matrix takes n² steps; after that, at most n − 1 comparisons, stopping at the first pair out of order. ' + FEW)
one('457', 'print(1 if all(a[i][j] == a[j][i] for i in range(n) for j in range(i)) else 0)\n', title='Compare each cell with its reflection', why='At most n(n − 1)/2 comparisons, stopping at the first difference. ' + FEW)
one('458', '''
# Reflecting across the secondary diagonal sends cell (i, j) to (n - 1 - j, n - 1 - i).
ok = all(a[i][j] == a[n - 1 - j][n - 1 - i] for i in range(n) for j in range(n - 1 - i))
print(1 if ok else 0)
''', diff='M', title='Compare each cell with its reflection', why='At most n(n − 1)/2 comparisons, stopping at the first difference. ' + FEW)
one('459', '''
sums = {sum(row) for row in a}
sums |= {sum(column) for column in zip(*a)}
sums.add(sum(a[i][i] for i in range(n)))
sums.add(sum(a[i][n - 1 - i] for i in range(n)))
print(1 if len(sums) == 1 else 0)
''', topics='matrix,hash,series', title='Put all the sums into a set', space='O(n)', why='The rows and the columns take n² additions each, the diagonals n each. The set holds at most 2n + 2 sums.')
DS = dict(topics=SO, title='Take the diagonal out, sort it, put it back', space='O(n)', why='Sorting the n entries takes about n log₂ n comparisons; printing the n² cells takes the most time. The list holds n numbers.')
one('460', 'values = sorted(a[i][i] for i in range(n))\nfor i in range(n):\n    a[i][i] = values[i]\n' + A, **DS)
one('461', 'values = sorted([a[i][n - 1 - i] for i in range(n)], reverse=True)\nfor i in range(n):\n    a[i][n - 1 - i] = values[i]\n' + A, **DS)
square('462', '392')
square('463', '393')
square('464', '422')
one('465', '''
cells = [v for row in a for v in row]
cells = [v for v in cells if v % 2 == 0] + [v for v in cells if v % 2 != 0]
for i in range(n):
    print(*cells[i * n:(i + 1) * n])
''', topics=SO, title='Copy the evens, then the odds', space='O(n²)', why='Three passes over the n² cells, each keeping the order of its group. The lists hold n² numbers.')
TR = dict(diff='M', topics=SO, title='Take the triangle out, sort it, put it back', time='O(N log N)', space='O(N)', why='N = n(n − 1)/2 is the number of cells in the triangle, at most 4,950. Sorting them takes about N log₂ N comparisons, and printing the matrix takes n² steps. The lists hold N places and N values.')
TRI = 'places = [(i, j) for i in range(n) for j in range({})]\nvalues = sorted([a[i][j] for i, j in places]{})\nfor (i, j), v in zip(places, values):\n    a[i][j] = v\n'
one('466', TRI.format('i + 1, n', '') + A, **TR)
one('467', TRI.format('i', ', reverse=True') + A, **TR)
MAGIC = '''
def odd_square(n):
    """Start in the middle of the top row and go up and right; if that cell is taken, go down instead."""
    a = [[0] * n for _ in range(n)]
    i, j = 0, n // 2
    for v in range(1, n * n + 1):
        a[i][j] = v
        up, right = (i - 1) % n, (j + 1) % n
        if a[up][right]:
            up, right = (i + 1) % n, j
        i, j = up, right
    return a


def magic(n):
    if n % 2 == 1:
        return odd_square(n)
    if n % 4 == 0:
        # Count up row by row, but count down on the diagonals of every 4 x 4 block.
        return [[n * n - (i * n + j) if i % 4 == j % 4 or i % 4 + j % 4 == 3 else i * n + j + 1
                 for j in range(n)] for i in range(n)]
    # n = 4k + 2: four odd squares side by side, then exchange some cells of the upper and lower halves.
    h, k = n // 2, n // 4
    s = odd_square(h)
    a = [[0] * n for _ in range(n)]
    for i in range(h):
        for j in range(h):
            a[i][j] = s[i][j]
            a[i + h][j + h] = s[i][j] + h * h
            a[i][j + h] = s[i][j] + 2 * h * h
            a[i + h][j] = s[i][j] + 3 * h * h
    for i in range(h):
        columns = list(range(k)) + list(range(n - k + 1, n))
        if i == h // 2:      # in the middle row, move one place to the right
            columns = list(range(1, k + 1)) + list(range(n - k + 1, n))
        for j in columns:
            a[i][j], a[i + h][j] = a[i + h][j], a[i][j]
    return a


if n == 2:
    print("NONE")            # the only size without a magic square
else:
    for row in magic(n):
        print(*row)
'''
S('468', 'H', 'matrix,math,sim', ('One method for each kind of n', MAGIC, 'O(n²)', 'O(n²)', 'Each of the n² cells is filled once and moved at most once. The square holds n² numbers.'), check='magic')
B2 = 'for i in range(n):\n    print(*[a[i][j] {} b[i][j] for j in range(n)])\n'
one('469', B2.format('+'), title='Go through both matrices together', space='O(n)', why='One addition for each of the n² cells. It builds one row at a time.')
one('470', B2.format('-'), title='Go through both matrices together', space='O(n)', why='One subtraction for each of the n² cells. It builds one row at a time.')
one('471', '''
columns = list(zip(*b))      # the columns of B
for row in a:
    print(*[sum(x * y for x, y in zip(row, column)) for column in columns])
''', diff='M', topics='matrix,math', title='Rows of A times columns of B', time='O(n³)', space='O(n²)', why='Each of the n² entries of the product takes n multiplications: a million for n = 100. The list of columns holds the n² entries of B again.')
S('472', 'H', 'matrix,math,alg', ('Gauss–Jordan elimination without fractions', '''
# Write the identity matrix next to A. Row operations that turn A into d times the identity
# turn the identity into d times the inverse. All divisions below are exact, so there is no rounding.
rows = [a[i] + [1 if i == j else 0 for j in range(n)] for i in range(n)]
last = 1
singular = False
for c in range(n):
    p = next((i for i in range(c, n) if rows[i][c] != 0), None)
    if p is None:
        singular = True      # no pivot in this column: the determinant is 0
        break
    rows[c], rows[p] = rows[p], rows[c]
    pivot = rows[c][c]
    for i in range(n):
        if i != c:
            f = rows[i][c]
            rows[i] = [(pivot * x - f * y) // last for x, y in zip(rows[i], rows[c])]
    last = pivot
if singular:
    print("NONE")
else:
    for i in range(n):
        print(*[x / rows[i][i] for x in rows[i][n:]])
''', 'O(n³)', 'O(n²)', 'For each of the n columns it changes n − 1 rows of 2n numbers: about 2n³ steps, 31,000 for n = 25. Whole numbers decide exactly whether the matrix is singular, which floats cannot; for n = 25 they grow to about 106 digits, and never beyond 118. The table holds 2n² numbers.'),
  edges=[('one', 'A pivot of 0 that needs a row exchange', '3\n0 0 2\n0 4 0\n5 0 0'), ('max', 'Almost singular', '2\n10000 9999\n9999 9998'), ('', 'Singular, but not at first sight', '3\n1 2 3\n4 5 6\n7 8 9')])
S('473', 'H', 'matrix,math,alg', ("Bareiss' elimination with whole numbers", '''
sign = 1
last = 1
for c in range(n):
    p = next((i for i in range(c, n) if a[i][c] != 0), None)
    if p is None:            # a column without a pivot: the determinant is 0
        sign = last = 0
        break
    if p != c:
        a[c], a[p] = a[p], a[c]
        sign = -sign         # exchanging two rows changes the sign
    for i in range(c + 1, n):
        for j in range(c + 1, n):
            a[i][j] = (a[c][c] * a[i][j] - a[i][c] * a[c][j]) // last   # this division is exact
    last = a[c][c]
print(sign * last)
''', 'O(n³)', 'O(1)', 'About n³/3 steps, 5,200 for n = 25. Dividing by the pivot before keeps every number whole and as small as a determinant can be: about 106 digits for n = 25, and never more than 118. Expanding along a row would take n! steps.'),
  edges=[('one', 'A pivot of 0 that needs a row exchange', '3\n0 0 2\n0 4 0\n5 0 0'), ('max', 'Almost singular', '2\n10000 9999\n9999 9998'), ('', 'Singular, but not at first sight', '3\n1 2 3\n4 5 6\n7 8 9')])
like('474', '468')
