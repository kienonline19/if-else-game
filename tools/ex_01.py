"""Unit 01. Sums, products and number properties."""
from ex_core import S

FEW = 'It keeps only a few numbers, however large n is.'
LOOP = 'The loop runs once for each term and does a fixed amount of work each time. ' + FEW
FORM = 'A fixed number of operations, whatever n is.'
DIGS = 'The loop runs once for each digit. A number n has about log₁₀ n digits, so at most 19 here.'


def series(xid, code, *more, diff='E', topics='series,math', why=LOOP, title='Add the terms one by one'):
    S(xid, diff, topics, [(title, code, 'O(n)', 'O(1)', why)] + list(more))


series('001', '''
total = 0
for k in range(1, n + 1):
    total += k
print(total)
''', ('Use the formula n(n + 1) / 2', '''
# Pair the first number with the last, the second with the one before the last, and so on.
# Each pair adds up to n + 1, and there are n / 2 pairs.
print(n * (n + 1) // 2)
''', 'O(1)', 'O(1)', FORM))
series('002', '''
total = 0
for k in range(1, n + 1):
    total += k * k
print(total)
''', ('Use the formula n(n + 1)(2n + 1) / 6', '''
print(n * (n + 1) * (2 * n + 1) // 6)
''', 'O(1)', 'O(1)', FORM))
series('003', '''
total = 0
for k in range(1, n + 1):
    total += 1 / k
print(total)
''', why=LOOP + ' This sum has no short formula, so every term has to be added.')
series('004', '''
total = 0
for k in range(1, n + 1):
    total += 1 / (2 * k)
print(total)
''')
series('005', '''
total = 0
for k in range(n + 1):       # k = 0, 1, ..., n: that is n + 1 terms
    total += 1 / (2 * k + 1)
print(total)
''')
series('006', '''
total = 0
for k in range(1, n + 1):
    total += 1 / (k * (k + 1))
print(total)
''', ('Let the terms cancel out', '''
# 1 / (k(k + 1)) = 1/k - 1/(k + 1), so the sum is
# (1 - 1/2) + (1/2 - 1/3) + ... + (1/n - 1/(n + 1)): only 1 - 1/(n + 1) is left.
print(n / (n + 1))
''', 'O(1)', 'O(1)', FORM))
series('007', '''
total = 0
for k in range(1, n + 1):
    total += k / (k + 1)
print(total)
''')
series('008', '''
total = 0
for k in range(n + 1):
    total += (2 * k + 1) / (2 * k + 2)
print(total)
''')
S('009', 'E', 'math', ('Multiply step by step', '''
result = 1                   # 0! = 1: the loop below does nothing when n = 0
for k in range(2, n + 1):
    result *= k
print(result)
''', 'O(n)', 'O(1)', 'n − 1 multiplications. Python integers have no size limit, but a longer number takes longer to multiply: 500! has 1,135 digits.'))
S('010', 'E', 'math', [('Multiply n times', '''
result = 1                   # x to the power 0 is 1
for _ in range(n):
    result *= x
print(result)
''', 'O(n)', 'O(1)', 'n multiplications. It keeps one growing number.'),
('Square and halve', '''
result = 1
base = x
while n > 0:
    if n % 2 == 1:           # an odd exponent: take one factor out
        result *= base
    base *= base             # x, x^2, x^4, x^8, ...
    n //= 2
print(result)
''', 'O(log n)', 'O(1)', 'The exponent is halved each time, so an exponent of 500 needs only 9 rounds of at most two multiplications.')])
S('011', 'E', 'series,math', [('Work out each factorial from the start', '''
total = 0
for k in range(1, n + 1):
    f = 1
    for i in range(2, k + 1):
        f *= i
    total += f
print(total)
''', 'O(n²)', 'O(1)', 'The inner loop runs 0, 1, 2, …, n − 1 times: about n²/2 multiplications in all.'),
('Reuse the factorial before it', '''
total = 0
f = 1
for k in range(1, n + 1):
    f *= k                   # k! = (k - 1)! * k
    total += f
print(total)
''', 'O(n)', 'O(1)', 'One multiplication and one addition for each term.')])
POWS = 'One multiplication gives the next power from the one before, so each of the n terms takes a fixed number of operations. ' + FEW
series('012', '''
total = 0
power = 1
for k in range(1, n + 1):
    power *= x               # x, x^2, x^3, ...
    total += power
print(total)
''', why=POWS, title='Get each power from the one before')
series('013', '''
total = 0
power = 1
for k in range(1, n + 1):
    power *= x * x           # x^2, x^4, x^6, ...
    total += power
print(total)
''', why=POWS, title='Get each power from the one before')
series('014', '''
total = 0
power = x
for k in range(n + 1):
    total += power
    power *= x * x           # x, x^3, x^5, ...
print(total)
''', why=POWS, title='Get each power from the one before')
series('015', '''
total = 0
below = 0
for k in range(1, n + 1):
    below += k               # 1 + 2 + ... + k
    total += 1 / below
print(total)
''', ('Let the terms cancel out', '''
# 1 + 2 + ... + k = k(k + 1) / 2, so each term is 2/k - 2/(k + 1).
# Everything cancels except 2 - 2/(n + 1).
print(2 * n / (n + 1))
''', 'O(1)', 'O(1)', FORM), title='Keep the denominator as a running sum')
series('016', '''
total = 0
power = 1
below = 0
for k in range(1, n + 1):
    power *= x
    below += k               # 1 + 2 + ... + k
    total += power / below
print(total)
''', title='Keep a running power and a running sum', diff='M')
TERM = 'One multiplication and one division turn a term into the next one, so no power or factorial is ever worked out from the start. ' + FEW
series('017', '''
total = 0
term = 1
for k in range(1, n + 1):
    term *= x / k            # x^k / k! from the term before
    total += term
print(total)
''', title='Get each term from the one before', why=TERM, diff='M')
series('018', '''
total = 1
term = 1
for k in range(1, n + 1):
    term *= x * x / ((2 * k - 1) * (2 * k))
    total += term
print(total)
''', title='Get each term from the one before', why=TERM, diff='M')
series('019', '''
total = 1
term = x
for k in range(n + 1):
    total += term
    term *= x * x / ((2 * k + 2) * (2 * k + 3))
print(total)
''', title='Get each term from the one before', why=TERM, diff='M')

ROOT = 'Divisors come in pairs d and n // d, and the smaller one of a pair is at most √n. So about √n divisions find them all: 1,000 for n = 10⁶ instead of a million.'
S('020', 'E', 'nt', [('Try every number', '''
divisors = [d for d in range(1, n + 1) if n % d == 0]
print(*divisors)
''', 'O(n)', 'O(d)', 'It tries all n numbers. The list holds the d divisors; no number up to 10⁶ has more than 240.'),
('Find the divisors in pairs', '''
small, large = [], []
d = 1
while d * d <= n:
    if n % d == 0:
        small.append(d)
        if d != n // d:      # a square has one divisor without a partner
            large.append(n // d)
    d += 1
print(*small, *reversed(large))
''', 'O(√n)', 'O(d)', ROOT + ' The lists hold the d divisors.')])


def divs(xid, init, one, two, out, diff='E', why=ROOT + ' ' + FEW, pre='', num='n'):
    S(xid, diff, 'nt', ('Find the divisors in pairs', f'''
{pre}{init}
d = 1
while d * d <= {num}:
    if {num} % d == 0:
        {one}
        if d != {num} // d:      # do not take the root of a square twice
            {two}
    d += 1
{out}
''', 'O(√n)', 'O(1)', why))


divs('021', 'total = 0', 'total += d', 'total += n // d', 'print(total)')
S('022', 'M', 'nt', [('Find the divisors in pairs', '''
product = 1
d = 1
while d * d <= n:
    if n % d == 0:
        product *= d
        if d != n // d:      # do not take the root of a square twice
            product *= n // d
    d += 1
print(product)
''', 'O(√n)', 'O(1)', ROOT + ' It keeps only a few numbers, but the product can be long: n is a factor of it once for every pair.')])
divs('023', 'count = 0', 'count += 1', 'count += 1', 'print(count)')
S('024', 'E', 'nt', ('Keep the odd divisors', '''
small, large = [], []
d = 1
while d * d <= n:
    if n % d == 0:
        if d % 2 == 1:
            small.append(d)
        other = n // d
        if other != d and other % 2 == 1:
            large.append(other)
    d += 1
print(*small, *reversed(large))
''', 'O(√n)', 'O(d)', ROOT + ' The lists hold the odd ones among the d divisors.'))
S('025', 'E', 'nt', ('Find the divisors in pairs', '''
total = 0
d = 1
while d * d <= n:
    if n % d == 0:
        other = n // d
        if d % 2 == 0:
            total += d
        if other != d and other % 2 == 0:
            total += other
    d += 1
print(total)
''', 'O(√n)', 'O(1)', ROOT + ' ' + FEW))
S('026', 'M', 'nt', ('Divide the twos out first', '''
# The odd divisors of n are exactly the divisors of its odd part.
while n % 2 == 0:
    n //= 2
product = 1
d = 1
while d * d <= n:
    if n % d == 0:
        product *= d
        if d != n // d:
            product *= n // d
    d += 2                   # an odd number has only odd divisors
print(product)
''', 'O(√n)', 'O(1)', 'Dividing the twos out takes at most log₂ n steps. After that, the divisors of the odd part come in pairs, so about √n / 2 tries find them all.'))
S('027', 'E', 'nt', ('Find the divisors in pairs', '''
count = 0
d = 1
while d * d <= n:
    if n % d == 0:
        other = n // d
        if d % 2 == 0:
            count += 1
        if other != d and other % 2 == 0:
            count += 1
    d += 1
print(count)
''', 'O(√n)', 'O(1)', ROOT + ' ' + FEW))
divs('028', 'total = 0', 'total += d', 'total += n // d', 'print(total - n)             # n itself is not a proper divisor')
S('029', 'E', 'nt', ('Divide by 2 until it is odd', '''
while n % 2 == 0:
    n //= 2
print(n)
''', 'O(log n)', 'O(1)', 'Each step halves n, so there are at most log₂ n steps: 19 for n ≤ 10⁶.'))
S('030', 'M', 'nt', ('Add the proper divisors in pairs', '''
total = 1 if n > 1 else 0    # 1 is a proper divisor of every n > 1
d = 2
while d * d <= n:
    if n % d == 0:
        total += d
        if d != n // d:
            total += n // d
    d += 1
print(1 if total == n else 0)
''', 'O(√n)', 'O(1)', 'Divisors come in pairs, and the smaller one of a pair is at most √n. That makes about 31,623 tries for n = 10⁹.'))
S('031', 'E', 'nt', [('Try every divisor up to the root', '''
prime = n > 1
d = 2
while prime and d * d <= n:
    if n % d == 0:
        prime = False
    d += 1
print(1 if prime else 0)
''', 'O(√n)', 'O(1)', 'If n = d · e, one of d and e is at most √n, so trying up to √n is enough: about 31,623 tries for n = 10⁹.'),
('Skip the multiples of 2 and 3', '''
def is_prime(n):
    if n < 4:
        return n > 1
    if n % 2 == 0 or n % 3 == 0:
        return False
    d = 5                    # after that, only 6k - 1 and 6k + 1 can be prime
    while d * d <= n:
        if n % d == 0 or n % (d + 2) == 0:
            return False
        d += 6
    return True


print(1 if is_prime(n) else 0)
''', 'O(√n)', 'O(1)', 'It still goes up to √n, but tries only two numbers out of every six: a third of the work.')])
S('032', 'E', 'nt,math', [('Square the whole root', '''
import math

root = math.isqrt(n)         # the largest integer whose square is at most n
print(1 if root * root == n else 0)
''', 'O(1)', 'O(1)', 'One root, one multiplication and one comparison. <code>math.isqrt</code> works with whole numbers, so there is no rounding error.'),
('Search for the root by halving', '''
low, high = 0, n
while low < high:            # look for the largest root with root * root <= n
    mid = (low + high + 1) // 2
    if mid * mid <= n:
        low = mid
    else:
        high = mid - 1
print(1 if low * low == n else 0)
''', 'O(log n)', 'O(1)', 'Each step halves the range where the root can be: 30 steps for n = 10⁹.')])

INSIDE = 'The innermost root comes first, and each pass of the loop wraps one more root around it: n roots in all. ' + FEW


def nested(xid, code, diff='M', why=INSIDE):
    S(xid, diff, 'series,math', ('Work from the inside out', code, 'O(n)', 'O(1)', why))


nested('033', '''
import math

r = 0
for _ in range(n):
    r = math.sqrt(2 + r)
print(r)
''', diff='E')
nested('034', '''
import math

r = 0
for k in range(1, n + 1):    # the innermost root holds 1, the outermost n
    r = math.sqrt(k + r)
print(r)
''', diff='E')
nested('036', '''
import math

r = 0
f = 1
for k in range(1, n + 1):
    f *= k                   # k!
    r = math.sqrt(f + r)
print(r)
''')
nested('037', '''
r = 0
for k in range(2, n + 1):
    r = (k + r) ** (1 / k)   # the k-th root
print(r)
''')
nested('038', '''
r = 0
for k in range(1, n + 1):
    r = (k + r) ** (1 / (k + 1))
print(r)
''')
nested('039', '''
r = 0
f = 1
for k in range(1, n + 1):
    f *= k
    r = (f + r) ** (1 / (k + 1))
print(r)
''')
nested('040', '''
import math

r = 0
power = 1
for _ in range(n):
    power *= x               # x inside, then x^2, x^3, ...
    r = math.sqrt(power + r)
print(r)
''')
nested('041', '''
r = 1
for _ in range(n):
    r = 1 / (1 + r)
print(r)
''', diff='E', why='The innermost fraction comes first, and each pass of the loop puts one more fraction bar over it: n bars in all. ' + FEW)
S('042', 'M', 'nt,bs,math', [('Search by halving', '''
low, high = 0, 2 * 10 ** 9   # 1 + 2 + ... + high is more than 10^18
while low < high:
    mid = (low + high + 1) // 2
    if mid * (mid + 1) // 2 < n:
        low = mid            # mid still works: try a larger k
    else:
        high = mid - 1
print(low)
''', 'O(log n)', 'O(1)', 'The sum 1 + 2 + … + k is k(k + 1) / 2, so testing one k takes one step. Halving the range takes 31 tests; adding the numbers one by one would take about 1.4 billion steps for n = 10¹⁸.'),
('Solve the inequality', '''
import math

# k(k + 1) / 2 <= n - 1 means (2k + 1)^2 <= 8(n - 1) + 1
print((math.isqrt(8 * (n - 1) + 1) - 1) // 2)
''', 'O(1)', 'O(1)', FORM + ' <code>math.isqrt</code> keeps it exact; a float square root would be wrong for the largest n.')])


def digits(xid, code, *more, diff='E', title='Take the digits off one by one', why=DIGS + ' ' + FEW, space='O(1)'):
    S(xid, diff, 'digits,math', [(title, code, 'O(log n)', space, why)] + list(more))


STR = 'Writing n as text and looking at each digit takes one step per digit, at most 19 here. The text needs that much memory too.'
digits('043', '''
count = 1                    # every number has at least one digit
while n >= 10:
    n //= 10                 # drop the last digit
    count += 1
print(count)
''', ('Measure the text', '''
print(len(str(n)))
''', 'O(log n)', 'O(log n)', STR))
digits('044', '''
total = 0
while n > 0:
    total += n % 10          # the last digit
    n //= 10                 # drop it
print(total)
''', ('Go through the text', '''
print(sum(int(c) for c in str(n)))
''', 'O(log n)', 'O(log n)', STR))
digits('045', '''
product = 1
while n > 0:
    product *= n % 10
    n //= 10
print(product)
''')
digits('046', '''
count = 0
while n > 0:
    if n % 10 % 2 == 1:
        count += 1
    n //= 10
print(count)
''')
digits('047', '''
total = 0
while n > 0:
    digit = n % 10
    if digit % 2 == 0:
        total += digit
    n //= 10
print(total)
''')
digits('048', '''
product = 1                  # an empty product is 1
while n > 0:
    digit = n % 10
    if digit % 2 == 1:
        product *= digit
    n //= 10
print(product)
''')
digits('049', '''
while n >= 10:
    n //= 10
print(n)
''')
digits('050', '''
result = 0
while n > 0:
    result = result * 10 + n % 10
    n //= 10
print(result)
''', ('Turn the text around', '''
print(int(str(n)[::-1]))     # int() drops the leading zeros
''', 'O(log n)', 'O(log n)', STR))
digits('051', '''
best = 0
while n > 0:
    best = max(best, n % 10)
    n //= 10
print(best)
''')
digits('052', '''
best = 9
while n > 0:
    best = min(best, n % 10)
    n //= 10
print(best)
''')
digits('053', '''
best, count = -1, 0
while n > 0:
    digit = n % 10
    if digit > best:         # a new largest digit: start counting again
        best, count = digit, 1
    elif digit == best:
        count += 1
    n //= 10
print(count)
''')
digits('054', '''
best, count = 10, 0
while n > 0:
    digit = n % 10
    if digit < best:         # a new smallest digit: start counting again
        best, count = digit, 1
    elif digit == best:
        count += 1
    n //= 10
print(count)
''')
digits('056', '''
ok = True
while n > 0:
    if n % 10 % 2 == 0:
        ok = False
    n //= 10
print(1 if ok else 0)
''')
digits('057', '''
ok = True
while n > 0:
    if n % 10 % 2 == 1:
        ok = False
    n //= 10
print(1 if ok else 0)
''')
digits('059', '''
rest, backward = n, 0
while rest > 0:
    backward = backward * 10 + rest % 10
    rest //= 10
print(1 if backward == n else 0)
''', ('Compare the text with itself turned around', '''
s = str(n)
print(1 if s == s[::-1] else 0)
''', 'O(log n)', 'O(log n)', STR), title='Build the reversed number')
digits('060', '''
ok = True
right = n % 10
n //= 10
while n > 0:
    digit = n % 10
    if digit >= right:       # each digit must be smaller than the one to its right
        ok = False
    right = digit
    n //= 10
print(1 if ok else 0)
''', title='Compare neighbouring digits')
digits('061', '''
ok = True
right = n % 10
n //= 10
while n > 0:
    digit = n % 10
    if digit <= right:       # each digit must be larger than the one to its right
        ok = False
    right = digit
    n //= 10
print(1 if ok else 0)
''', title='Compare neighbouring digits')
S('062', 'E', 'nt', ("Euclid's algorithm", '''
while b > 0:
    a, b = b, a % b          # gcd(a, b) = gcd(b, a % b)
print(a)
''', 'O(log min(a, b))', 'O(1)', 'After two steps the larger number is less than half of what it was, so at most 45 steps are needed for numbers up to 10⁹.'))
S('063', 'E', 'nt', ('Divide by the greatest common divisor', '''
x, y = a, b
while y > 0:
    x, y = y, x % y
print(a // x * b)            # x is now gcd(a, b)
''', 'O(log min(a, b))', 'O(1)', "Euclid's algorithm takes at most 45 steps for numbers up to 10⁹. The rest is one division and one multiplication."))
S('064', 'E', 'math,cond', ('Check a first', '''
if a != 0:
    print(-b / a)
elif b == 0:
    print("ALL")             # 0x + 0 = 0 holds for every x
else:
    print("NONE")
''', 'O(1)', 'O(1)', 'At most two comparisons and one division.'))
S('065', 'M', 'math,cond', ('Use the discriminant', '''
import math

if a == 0:                   # not a quadratic equation: bx + c = 0
    if b != 0:
        print(-c / b)
    else:
        print("ALL" if c == 0 else "NONE")
else:
    d = b * b - 4 * a * c
    if d < 0:
        print("NONE")
    elif d == 0:
        print(-b / (2 * a))
    else:
        root = math.sqrt(d)
        print(*sorted([(-b - root) / (2 * a), (-b + root) / (2 * a)]))
''', 'O(1)', 'O(1)', 'A few comparisons, one square root and at most two divisions. The roots are sorted because a negative a turns their order around.'),
  edges=[('neg', 'One root, below zero', '1 6 9'), ('neg', 'One root, and a is negative', '-4 4 -1'), ('zero', 'a = 0, b = 0, c < 0', '0 0 -7')])
S('066', 'H', 'math,poly,bs', ('Count roots exactly, then halve the interval', '''
from fractions import Fraction


def trim(p):                 # drop leading zeros
    while p and p[0] == 0:
        p = p[1:]
    return p


def divide(p, q):            # quotient and remainder of polynomials
    p, quotient = p[:], []
    while len(p) >= len(q):
        c = p[0] / q[0]
        quotient.append(c)
        for i in range(len(q)):
            p[i] -= c * q[i]
        p.pop(0)
    return quotient, trim(p)


def derivative(p):
    n = len(p) - 1
    return [c * (n - i) for i, c in enumerate(p[:-1])]


def value(p, x):
    y = 0
    for c in p:
        y = y * x + c
    return y


def changes(chain, x):       # how often the sign changes along the chain at x
    signs = [v > 0 for v in (value(p, x) for p in chain) if v != 0]
    return sum(s != t for s, t in zip(signs, signs[1:]))


p = trim([Fraction(v) for v in (a, b, c, d, e)])
if not p:
    print("ALL")
else:
    g, h = p, derivative(p)  # the common divisor of p and p' holds the repeated roots
    while h:
        g, h = h, divide(g, h)[1]
    p = divide(p, g)[0]      # now every root of p is simple
    chain = [p, derivative(p)]
    while len(chain[-1]) > 1:   # Sturm's chain: minus the remainder each time
        chain.append([-v for v in divide(chain[-2], chain[-1])[1]])
    chain = [q for q in chain if q]
    roots, todo = [], [(Fraction(-16384), Fraction(16384))]
    while todo:              # changes(low) - changes(high) is the number of roots in (low, high]
        low, high = todo.pop()
        count = changes(chain, low) - changes(chain, high)
        if count == 0:
            continue
        if high - low < Fraction(1, 2 ** 26):
            roots.append(float(high))
            continue
        mid = (low + high) / 2
        todo += [(low, mid), (mid, high)]
    print(*sorted(roots) if roots else ["NONE"])
''', 'O(log(B / ε))', 'O(1)', 'All roots lie between −B and B with B = 16,384. Sturm\'s theorem counts the roots in an interval exactly, so each halving keeps only the parts that hold a root: 42 halvings for each of the at most 4 roots to come within ε = 2⁻²⁶. The degree is at most 4, so each count takes a fixed number of operations.'))

ALT = 'The sign flips with each term, so no power of −1 is ever worked out. ' + POWS
series('067', '''
total = 0
term = -1
for k in range(1, n + 1):
    term *= -x               # x, -x^2, x^3, -x^4, ...
    total += term
print(total)
''', title='Flip the sign as you go', why=ALT)
series('068', '''
total = 0
term = 1
for k in range(1, n + 1):
    term *= -x * x           # -x^2, x^4, -x^6, ...
    total += term
print(total)
''', title='Flip the sign as you go', why=ALT)
series('069', '''
total = 0
term = x
for k in range(n + 1):
    total += term
    term *= -x * x           # x, -x^3, x^5, ...
print(total)
''', title='Flip the sign as you go', why=ALT)
series('070', '''
total = 0
below = 0
sign = 1
for k in range(1, n + 1):
    below += k
    total += sign / below
    sign = -sign
print(total)
''', title='Flip the sign as you go')
series('071', '''
total = 0
power = 1
below = 0
for k in range(1, n + 1):
    power *= -x              # -x, x^2, -x^3, ...
    below += k
    total += power / below
print(total)
''', title='Flip the sign as you go', diff='M')
series('072', '''
total = 0
term = 1
for k in range(1, n + 1):
    term *= -x / k
    total += term
print(total)
''', title='Get each term from the one before', why=TERM, diff='M')
series('073', '''
total = -1
term = -1
for k in range(1, n + 1):
    term *= -x * x / ((2 * k - 1) * (2 * k))
    total += term
print(total)
''', title='Get each term from the one before', why=TERM, diff='M')
series('074', '''
total = 1
term = -x
for k in range(n + 1):
    total += term
    term *= -x * x / ((2 * k + 2) * (2 * k + 3))
print(total)
''', title='Get each term from the one before', why=TERM, diff='M')
S('075', 'E', 'nt,bit', [('Halve until it is odd', '''
if n <= 0:
    print(0)
else:
    while n % 2 == 0:
        n //= 2
    print(1 if n == 1 else 0)
''', 'O(log n)', 'O(1)', 'Each step halves n, so at most 30 steps here.'),
('Look at the bits', '''
# A power of 2 has a single 1 bit. Taking 1 away turns that bit into 0 and all the bits below it into 1,
# so n and n - 1 have no 1 bit in common.
print(1 if n > 0 and n & (n - 1) == 0 else 0)
''', 'O(1)', 'O(1)', 'One subtraction, one AND and two comparisons.')])
S('076', 'E', 'nt', [('Divide by 3 while you can', '''
if n <= 0:
    print(0)
else:
    while n % 3 == 0:
        n //= 3
    print(1 if n == 1 else 0)
''', 'O(log n)', 'O(1)', 'Each step makes n three times smaller, so at most 19 steps here.'),
('Divide the largest power', '''
# 3^19 is the largest power of 3 below 2^31. As 3 is prime, only powers of 3 divide it.
print(1 if n > 0 and 3 ** 19 % n == 0 else 0)
''', 'O(1)', 'O(1)', 'One remainder and two comparisons.')])
