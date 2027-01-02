"""Unit 03. Conditions, loops and dates."""
import ex_01
from ex_core import S, like
from ex_read import NEXT, PREVIOUS

FEW = 'It keeps only a few numbers.'
FIX = 'The same small number of steps for every input. '

S('082', 'E', 'cond', ('Keep the largest so far', '''
best = a
if b > best:
    best = b
if c > best:
    best = c
print(best)
''', 'O(1)', 'O(1)', 'Exactly two comparisons. ' + FEW))
S('083', 'E', 'cond', ('Test both signs', '''
if (a > 0 and b > 0) or (a < 0 and b < 0):
    print(1)
else:                        # zero is neither positive nor negative
    print(0)
''', 'O(1)', 'O(1)', 'At most four comparisons. ' + FEW))
like('084', '064')
S('085', 'E', 'cond', ('Divide by 3, rounding up', '''
# Months 1, 2, 3 give 1; months 4, 5, 6 give 2; and so on.
print((m + 2) // 3)
''', 'O(1)', 'O(1)', 'One addition and one division.'))
S('086', 'E', 'series,math', [('Add the terms one by one', '''
total = 0
for k in range(1, n + 1):
    total += k ** 3
print(total)
''', 'O(n)', 'O(1)', 'n cubes and n additions. ' + FEW),
('Square the sum of 1 to n', '''
# 1^3 + 2^3 + ... + n^3 = (1 + 2 + ... + n)^2
s = n * (n + 1) // 2
print(s * s)
''', 'O(1)', 'O(1)', FIX + FEW)])
S('087', 'M', 'series,bs,math', [('Search by halving', '''
low, high = 1, 2 * 10 ** 9   # 1 + 2 + ... + high is more than 10^18
while low < high:
    mid = (low + high) // 2
    if mid * (mid + 1) // 2 > T:
        high = mid           # mid is enough: try a smaller n
    else:
        low = mid + 1
print(low)
''', 'O(log T)', 'O(1)', 'The sum 1 + 2 + … + n is n(n + 1) / 2, so testing one n takes one step. Halving the range takes 31 tests; adding numbers until the sum passes T would take about 1.4 billion steps for T = 10¹⁸.'),
('Solve the inequality', '''
import math

# The largest k with k(k + 1) / 2 <= T satisfies (2k + 1)^2 <= 8T + 1. One more passes T.
print((math.isqrt(8 * T + 1) - 1) // 2 + 1)
''', 'O(1)', 'O(1)', FIX + '<code>math.isqrt</code> keeps it exact; a float square root would be wrong for the largest T.')])
S('088', 'E', 'string', ('Go through the letter codes', '''
letters = ""
for code in range(ord(a), ord(b) + 1):
    letters += chr(code)
print(letters)
''', 'O(1)', 'O(1)', 'At most 26 letters, so at most 26 passes of the loop.'), bad=(),
  edges=[('max', 'The two ends of the alphabet', 'A Z'), ('one', 'The last two letters', 'Y Z')])
S('089', 'E', 'series,math', ('Square the count', '''
# There are n // 2 odd numbers below n, and the first k odd numbers add up to k * k:
# 1, 1 + 3 = 4, 1 + 3 + 5 = 9, ...
k = n // 2
print(k * k)
''', 'O(1)', 'O(1)', 'One division and one multiplication. A loop would need 500 million additions for n = 10⁹.'))
like('090', '042')
S('091', 'E', 'sim', ('Count up in twos', '''
odd = list(range(1, n, 2))
if odd:
    print(*odd)
else:
    print("EMPTY")
''', 'O(n)', 'O(n)', 'The list has n // 2 numbers.'))
like('092', '062')
S('093', 'E', 'nt', ('Try every divisor up to the root', '''
prime = n > 1                # negative numbers, 0 and 1 are not prime
d = 2
while prime and d * d <= n:
    if n % d == 0:
        prime = False
    d += 1
print(1 if prime else 0)
''', 'O(√n)', 'O(1)', 'If n = d · e, one of d and e is at most √n, so trying up to √n is enough: about 31,623 tries for n = 10⁹. ' + FEW),
  edges=[('max', 'The largest prime allowed', '999999937')])
S('094', 'E', 'sim', ('Skip the excluded numbers', '''
odd = [k for k in range(1, n, 2) if k not in (5, 7, 93)]
if odd:
    print(*odd)
else:
    print("EMPTY")
''', 'O(n)', 'O(n)', 'It goes through the n // 2 odd numbers below n, with three comparisons for each.'))
S('095', 'E', 'cond', ('Check each number', '''
if a < 0:
    a = -a
if b < 0:
    b = -b
if c < 0:
    c = -c
print(a, b, c)
''', 'O(1)', 'O(1)', 'Exactly three comparisons. <code>abs(a)</code> does the same.'))
S('096', 'E', 'math,cond', ('Pick the formula with if', '''
if x >= 5:
    y = 2 * x * x + 5 * x + 9
else:
    y = -2 * x * x + 4 * x - 9
print(y)
''', 'O(1)', 'O(1)', 'One comparison and a few operations.'))
S('097', 'M', 'geo,cond', ('Sort the sides, then test', '''
# Work with whole hundredths: 0.1 + 0.2 == 0.3 is False for floats, but 10 + 20 == 30 is True.
x, y, z = sorted(round(v * 100) for v in (a, b, c))
right = x * x + y * y == z * z
if x <= 0 or x + y <= z:
    print("INVALID")
elif x == z:
    print("EQUILATERAL")
elif right and x == y:
    print("RIGHT_ISOSCELES")
elif right:
    print("RIGHT")
elif x == y or y == z:
    print("ISOSCELES")
else:
    print("SCALENE")
''', 'O(1)', 'O(1)', 'Sorting three numbers takes at most three comparisons, and after sorting each property needs one test: only the longest side can break the triangle rule or lie opposite a right angle.'),
  edges=[('min', 'A tiny right triangle', '0.03 0.04 0.05'), ('one', 'Sides that only just form a triangle', '1 1 1.99'), ('one', 'Sides that only just fail', '1 1 2')])
S('098', 'M', 'math,cond', ("Cramer's rule", '''
D = a * e - b * d
Dx = c * e - b * f
Dy = a * f - c * d
if D != 0:
    print(Dx / D, Dy / D)
elif Dx != 0 or Dy != 0:
    print("NONE")            # parallel lines
elif a == b == d == e == 0 and (c != 0 or f != 0):
    print("NONE")            # 0 = c with c not 0
else:
    print("MANY")
''', 'O(1)', 'O(1)', 'Six multiplications and three subtractions, then a few comparisons. The determinants are whole numbers, so testing them against 0 is exact.'),
  edges=[('neg', 'Parallel lines, with negative numbers', '1 -1 5 1 -1 3'), ('zero', 'Signs: 0 0 − 0 0 0', '0 0 -4 0 0 0')])
S('099', 'E', 'sort,cond', ('Swap neighbours that are out of order', '''
if a > b:
    t = a
    a = b
    b = t
if b > c:
    t = b
    b = c
    c = t                    # c is now the largest
if a > b:
    t = a
    a = b
    b = t
print(a, b, c)
''', 'O(1)', 'O(1)', 'Three comparisons and at most three swaps, with one extra variable, t.'))
like('100', '065')

LEAP = '''
def is_leap(y):
    return y % 4 == 0 and y % 100 != 0 or y % 400 == 0


def days_in(m, y):
    if m == 2:
        return 29 if is_leap(y) else 28
    return 30 if m in (4, 6, 9, 11) else 31


'''
S('101', 'E', 'date,cond', ('Treat February on its own', '''
leap = y % 4 == 0 and y % 100 != 0 or y % 400 == 0
if m == 2:
    print(29 if leap else 28)
elif m in (4, 6, 9, 11):
    print(30)
else:
    print(31)
''', 'O(1)', 'O(1)', 'A few remainders and comparisons.'),
  edges=[('', 'A century that is not a leap year', '2 1700'), ('', 'A century that is one', '2 1600'), ('', 'February in year 4', '2 4')])
S('102', 'E', 'date,cond', ('Go to the next day, month or year', LEAP + '''
if d < days_in(m, y):
    d += 1
elif m < 12:
    d, m = 1, m + 1
else:
    d, m, y = 1, 1, y + 1
print(d, m, y)
''', 'O(1)', 'O(1)', 'At most two steps: the day changes, and sometimes the month and the year.'),
  read=NEXT, edges=[('out', 'The last date has no next day', '31 12 9999'), ('max', 'The last date that has a next day', '30 12 9999'), ('', 'End of February in the year 2000', '28 2 2000'), ('', 'Leap day', '29 2 2024')])
S('103', 'E', 'date,cond', ('Go to the previous day, month or year', LEAP + '''
if d > 1:
    d -= 1
elif m > 1:
    m -= 1
    d = days_in(m, y)
else:
    d, m, y = 31, 12, y - 1
print(d, m, y)
''', 'O(1)', 'O(1)', 'At most two steps: the day changes, and sometimes the month and the year.'),
  read=PREVIOUS, edges=[('out', 'The first date has no day before it', '1 1 1'), ('max', 'The last date', '31 12 9999'), ('', 'The day after February in 1900', '1 3 1900'), ('', 'The day after February in 2000', '1 3 2000')])
S('104', 'E', 'date', ('Add the days of the earlier months', '''
days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
if y % 4 == 0 and y % 100 != 0 or y % 400 == 0:
    days[1] = 29
print(sum(days[:m - 1]) + d)
''', 'O(1)', 'O(1)', 'It adds at most 11 months.'),
  edges=[('max', 'The last date', '31 12 9999'), ('', 'March 1 in a century that is not a leap year', '1 3 1900')])

NAMES = '''
SMALL = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve",
         "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"]
TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"]

words = []
if n < 0:
    words.append("minus")
    n = -n
'''
S('105', 'E', 'string,digits', ('Look the words up in lists', NAMES + '''
if n < 20:
    words.append(SMALL[n])
else:
    words.append(TENS[n // 10])
    if n % 10 > 0:
        words.append(SMALL[n % 10])
print(*words)
''', 'O(1)', 'O(1)', 'At most three words, each found by its position in a list.'))
S('106', 'M', 'string,digits', ('Look the words up in lists', NAMES + '''
words += [SMALL[n // 100], "hundred"]
n %= 100
if n >= 20:
    words.append(TENS[n // 10])
    n %= 10
if n > 0:
    words.append(SMALL[n])
print(*words)
''', 'O(1)', 'O(1)', 'At most five words, each found by its position in a list.'))
S('107', 'E', 'math,cond', ('Move the sign outside the root', '''
if x < 0 and n % 2 == 0:
    print("NONE")
elif x < 0:
    print(-((-x) ** (1 / n)))   # an odd root of -x, with the sign put back
else:
    print(x ** (1 / n))
''', 'O(1)', 'O(1)', 'At most two comparisons and one power. In Python, a negative number to a fractional power gives a complex number, so the root is taken of a positive one.'))
S('108', 'E', 'math,cond', ('Rule out 0 first', '''
if x == 0 and y <= 0:
    print("UNDEFINED")
elif y >= 0:
    print(x ** y)
else:
    print(1 / x ** -y)
''', 'O(log ∣y∣)', 'O(1)', 'Python works out x ** y by squaring, which takes about 2 log₂ ∣y∣ multiplications: at most 14 here.'))
S('109', 'E', 'sim', ('One line for each number', '''
for k in range(a, b + 1):
    print(*[k * i for i in range(1, 11)])
''', 'O(b − a)', 'O(1)', 'Ten products for each of the b − a + 1 numbers.'))
S('110', 'M', 'comb,sim', ('Choose two counts, work out the third', '''
for ones in range(t + 1):
    for twos in range((t - ones) // 2 + 1):
        rest = t - ones - 2 * twos
        if rest % 5 == 0:
            print(ones, twos, rest // 5)
''', 'O(t²)', 'O(1)', 'About t²/4 pairs of counts, 10,201 for t = 200, and one test for each. A third loop for the 5,000 đồng notes would make about 140,000 tests. Going through the counts in order gives lexicographic order.'))
S('111', 'M', 'draw', ('Decide cell by cell', '''
for i in range(1, h + 1):    # row i has 2i - 1 stars for C, i stars for L
    if shape == "C":
        width, first, last = 2 * h - 1, h - i, h + i - 2
    else:
        width, first, last = h, 0, i - 1
    row = ""
    for j in range(width):
        if fill == "S" or i == h:
            star = first <= j <= last
        else:                # hollow: only the two sides
            star = j == first or j == last
        row += "*" if star else "."
    print(row)
''', 'O(h²)', 'O(h)', 'h rows of at most 2h − 1 cells, and one or two comparisons for each cell. It holds one row at a time.'),
  edges=[('max', 'The tallest solid triangle', '100 C S'), ('max', 'The tallest hollow right triangle', '100 L H')])
S('112', 'E', 'draw', ('Decide cell by cell', '''
for i in range(m):
    row = ""
    for j in range(n):
        edge = i == 0 or i == m - 1 or j == 0 or j == n - 1
        row += "*" if fill == "S" or edge else "."
    print(row)
''', 'O(m · n)', 'O(n)', 'A few comparisons for each of the m · n cells. It holds one row at a time.'),
  edges=[('max', 'The largest hollow rectangle', '100 100 H'), ('one', 'A single column', '5 1 H')])
S('113', 'H', 'math,series', ('Bring x near 0, then add the series', '''
PI = 3.141592653589793
x -= round(x / (2 * PI)) * 2 * PI   # sin repeats every 2 pi: now -pi <= x <= pi
total = 0
term = x                     # x - x^3 / 3! + x^5 / 5! - ...
k = 1
while abs(term) > 1e-12:
    total += term
    term *= -x * x / ((2 * k) * (2 * k + 1))
    k += 1
print(total)
''', 'O(1)', 'O(1)', 'Once x lies between −π and π, the terms shrink quickly: at most 12 of them are larger than 10⁻¹². Without that first step, sin 1000 would need more than 1,000 terms, and their huge values would ruin the result.'), tol=1e-5)
