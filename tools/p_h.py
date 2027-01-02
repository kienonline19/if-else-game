# World 8, Prime Volcano: divisors and primes (levels h1-h13)
from math import gcd, isqrt
from core import prob, pl, plus, seq

N1 = 'n = int(input())\n'


def divisors(n):
    small = [d for d in range(1, isqrt(n) + 1) if n % d == 0]
    return small + [n // d for d in reversed(small) if d * d != n]


def is_prime(n):
    return n > 1 and all(n % d for d in range(2, isqrt(n) + 1))


def factors(n):
    out, d = [], 2
    while d * d <= n:
        while n % d == 0:
            out.append(d)
            n //= d
        d += 1
    return out + [n] * (n > 1)


@prob('h1', 'Stones in Rows', 'divisors',
      story='Welcome to Prime Volcano! In front of the cave lie <var>n</var> glowing stones. Ember the little dragon wants to lay them in equal rows, with no stone left over.',
      task='How many rows can that be? Read <var>n</var>. Print all numbers that divide <var>n</var> without a remainder, from the smallest to the biggest.',
      inp='One integer <var>n</var>.', out='The numbers, each on its own line.', lim='1 ≤ n ≤ 10⁵',
      hints=['12 stones can lie in 1, 2, 3, 4, 6 or 12 rows. 5 rows do not work, because <code>12 % 5</code> is 2: two stones are left over.',
             ('Try every number from 1 to <var>n</var>. Don’t forget <var>n</var> itself!', 'for d in range(1, ...):\n    if ...:\n        print(d)')],
      code=N1,
      sol='''
n = int(input())
for d in range(1, n + 1):
    if n % d == 0:
        print(d)
''',
      samples=['12', '7'],
      hidden=[('1', 'one stone'), ('2', 'two stones'), ('36', 'also in a square'), ('97', 'only one row or single stones'), ('100', 'a hundred stones'), ('83160', 'very many ways'), ('99991', 'a big number with only two divisors'),
              ('100000', 'the biggest number')],
      bugs=['n=int(input())\nfor d in range(1,n):\n    if n%d==0: print(d)', 'n=int(input())\nfor d in range(2,n+1):\n    if n%d==0: print(d)', 'n=int(input())\nfor d in range(1,n//2):\n    if n%d==0: print(d)\nprint(n)'])
def _(n):
    d = divisors(n)
    if n == 1:
        return d, 'One stone is one row, and that is all.'
    if len(d) == 2:
        return d, f'Only 1 and {n} divide {n}. Such a number is called a prime number.'
    return d, f'{len(d)} numbers divide {n} without a remainder: {seq(d)}.'


@prob('h2', 'Perfect Lava', 'adding up divisors',
      story='Every number bubbles in its own lava pot. Ember throws in all smaller numbers that divide it. If they add up to exactly the number itself, the lava glows gold: the number is perfect!',
      task='Read <var>n</var>. Add up all its divisors that are <b>smaller</b> than <var>n</var>. Print <b>PERFECT</b> if the sum is <var>n</var>, <b>RICH</b> if it is bigger, or <b>POOR</b> if it is smaller.',
      inp='One integer <var>n</var>.', out='PERFECT, RICH or POOR.', lim='1 ≤ n ≤ 10⁵',
      hints=['The divisors of 6 that are smaller than 6 are 1, 2 and 3. 1 + 2 + 3 = 6, so 6 is perfect.',
             ('Add up the divisors in a loop, as in Stones in Rows. This time, <var>n</var> itself does not count.',
              'total = 0\nfor d in range(1, ...):\n    if n % d == 0:\n        total = ...\nif total == n:\n    print("PERFECT")\nelif ...:\n    print("RICH")\nelse:\n    print("POOR")')],
      code=N1,
      sol='''
n = int(input())
total = 0
for d in range(1, n):
    if n % d == 0:
        total = total + d
if total == n:
    print("PERFECT")
elif total > n:
    print("RICH")
else:
    print("POOR")
''',
      samples=['6', '12'],
      hidden=[('1', 'no smaller divisor at all'), ('7', 'only the 1 divides it'), ('28', 'the next one that glows gold'), ('16', 'poor by just 1'), ('945', 'the first odd number that is rich'), ('8128', 'known for more than 2000 years'),
              ('8127', 'right next to it'), ('100000', 'the biggest number')],
      bugs=['n=int(input())\nt=sum(d for d in range(1,n+1) if n%d==0)\nprint("PERFECT" if t==n else "RICH" if t>n else "POOR")', 'n=int(input())\nt=sum(d for d in range(2,n) if n%d==0)\nprint("PERFECT" if t==n else "RICH" if t>n else "POOR")',
            'n=int(input())\nprint("PERFECT" if n in (6,28) else "RICH" if n%2==0 else "POOR")'])
def _(n):
    d = divisors(n)[:-1]
    s = sum(d)
    if n == 1:
        return 'POOR', 'No smaller number divides 1, so the sum is 0. That is less than 1.'
    word = 'PERFECT' if s == n else 'RICH' if s > n else 'POOR'
    return word, (f'{plus(d)} = {s}, ' if len(d) > 1 else 'Only 1 is a smaller divisor, so the sum is 1, ') + ('exactly the number itself.' if s == n else f'more than {n}.' if s > n else f'less than {n}.')


@prob('h3', 'Square Tiles', 'the greatest common divisor',
      story='The floor of the dragon cave is <var>a</var> meters long and <var>b</var> meters wide. It will be covered with square tiles, all of the same size, and no tile may be cut.',
      task='Read <var>a</var> and <var>b</var>. Print the side of the biggest tile that works, and how many tiles are needed.',
      inp='Two lines: <var>a</var>, then <var>b</var>.', out='Two integers: the side in whole meters and the number of tiles.', lim='1 ≤ a, b ≤ 10⁹',
      hints=['The side must divide <var>a</var> and <var>b</var>. You are looking for the <b>greatest common divisor</b>. Trying all numbers takes too long if they have ten digits.',
             'Euclid had a brilliant idea: put the biggest possible squares on the floor. 12 × 8: one square of 8 fits, and a strip of 4 × 8 is left. So look for the best tile for 8 and 4, and so on.',
             ('Replace the two numbers by the smaller one and the remainder, until the remainder is 0.',
              'x = a\ny = b\nwhile y != 0:\n    x, y = y, ...\nprint(x, a // x * ...)')],
      code='a = int(input())\nb = int(input())\n',
      sol='''
a = int(input())
b = int(input())
x = a
y = b
while y != 0:
    x, y = y, x % y
print(x, a // x * (b // x))
''',
      samples=['12 8', '5 7'],
      hidden=[('1 1', 'a tiny cave'), ('10 10', 'a square cave'), ('100 25', 'the width is a good side'), ('25 100', 'the other way round'), ('360 840', 'many tiles fit, one is the biggest'), ('1000000000 999999999', 'giant neighbors'),
              ('701408733 433494437', 'Euclid needs many steps here'), ('1000000000 2', 'long and narrow'),
              ('300000000 200000000', 'giant tiles')],
      bugs=['a=int(input())\nb=int(input())\nm=min(a,b)\nprint(m,(a//m)*(b//m))', 'a=int(input())\nb=int(input())\nx,y=a,b\nwhile y: x,y=y,x%y\nprint(x,a*b//x)',
            'a=int(input())\nb=int(input())\ng=1\nfor d in range(1,1000):\n    if a%d==0 and b%d==0: g=d\nprint(g,(a//g)*(b//g))'])
def _(a, b):
    g = gcd(a, b)
    if g == 1:
        return (1, a * b), f'Only 1 divides both {a} and {b}, so the tiles are 1 × 1. That makes {a} × {b} = {a * b} tiles.' if a * b > 1 else 'One tile of 1 × 1 covers the whole floor.'
    if a == b:
        return (g, 1), f'The floor is a square, so one tile of {a} × {a} covers it.'
    return (g, a // g * (b // g)), f'{g} is the biggest number that divides both {a} and {b}. There {"is" if a == g else "are"} {a} ÷ {g} = {pl(a // g, "tile")} in one direction and {b} ÷ {g} = {b // g} in the other: {a // g} × {b // g} = {a // g * (b // g)}.'


@prob('h4', 'Square Rocks', 'perfect squares',
      story='With 1, 4, 9 or 16 rocks you can build a full square. Ember has heaps with <var>a</var>, <var>a</var> + 1, <var>a</var> + 2, … up to <var>b</var> rocks: one heap for every number.',
      task='Read <var>a</var> and <var>b</var>. Print how many of these heaps can be built into a full square.',
      inp='Two lines: <var>a</var>, then <var>b</var>.', out='One integer.', lim='1 ≤ a ≤ b ≤ 10¹⁰',
      hints=['There can be ten billion heaps, too many to check them all. But there are only a few squares!',
             ('So go through the squares instead: 1 × 1, 2 × 2, 3 × 3, … until they are bigger than <var>b</var>. Count those that are at least <var>a</var>.',
              'count = 0\ni = 1\nwhile i * i <= b:\n    if ...:\n        count = count + 1\n    i = ...\nprint(count)')],
      code='a = int(input())\nb = int(input())\n',
      sol='''
a = int(input())
b = int(input())
count = 0
i = 1
while i * i <= b:
    if i * i >= a:
        count = count + 1
    i = i + 1
print(count)
''',
      samples=['1 10', '5 8'],
      hidden=[('1 1', 'one rock is a square'), ('4 4', 'one heap, and it fits'), ('9 16', 'both ends are squares'), ('10 15', 'just between two squares'), ('26 100', 'the last heap counts'), ('1 10000000000', 'all heaps'),
              ('9999999999 10000000000', 'only the very last one'), ('123456789 987654321', 'big heaps')],
      bugs=['a=int(input())\nb=int(input())\nc=0\ni=1\nwhile i*i<b:\n    if i*i>=a: c+=1\n    i+=1\nprint(c)', 'a=int(input())\nb=int(input())\nprint(int(b**0.5)-int(a**0.5))',
            'a=int(input())\nb=int(input())\nc=0\ni=1\nwhile i*i<=b:\n    if i*i>a: c+=1\n    i+=1\nprint(c)'])
def _(a, b):
    lo, hi = isqrt(a - 1) + 1, isqrt(b)
    if a == b and lo == hi:
        return 1, f'There is only one heap, and {a} = {hi} × {hi} is a square.'
    if hi < lo:
        return 0, f'{hi}² = {hi * hi} is too small and {lo}² = {lo * lo} is too big. There is no square from {a} to {b}.'
    return hi - lo + 1, f'The squares from {a} to {b} are {seq([i * i for i in (range(lo, hi + 1) if hi - lo < 12 else [*range(lo, lo + 8), hi])], 6)}: {hi - lo + 1} of them.' if hi > lo else f'Only {hi}² = {hi * hi} lies from {a} to {b}.'


@prob('h5', 'The Smallest Party', 'the smallest divisor',
      story='Ember has baked <var>n</var> lava cookies for a party. Everyone should get the same number, and no cookie may be left over. Ember wants a small party, but not to eat all alone.',
      task='Read <var>n</var>. Print the smallest possible number of dragons at the party (Ember counts, too): the smallest number bigger than 1 that divides <var>n</var>.',
      inp='One integer <var>n</var>.', out='One integer.', lim='2 ≤ n ≤ 10¹⁰',
      hints=['Try 2, 3, 4, 5, … The first number that divides <var>n</var> is the answer. But if <var>n</var> is a big prime number, you would have to try billions of numbers.',
             'Divisors come in pairs: if 7 divides 91, then so does 91 ÷ 7 = 13. In each pair, the smaller one is at most as big as the square root of <var>n</var>.',
             ('So if <code>d * d</code> is bigger than <var>n</var> and nothing was found, there is only <var>n</var> itself.',
              'd = 2\nwhile d * d <= n and n % d != 0:\n    d = ...\nif d * d > n:\n    print(...)\nelse:\n    print(d)')],
      code=N1,
      sol='''
n = int(input())
d = 2
while d * d <= n and n % d != 0:
    d = d + 1
if d * d > n:
    print(n)
else:
    print(d)
''',
      samples=['15', '13'],
      hidden=[('2', 'two cookies'), ('4', 'the square of 2'), ('49', 'the square of 7'), ('91', 'it only looks like a prime'), ('10000000000', 'ten billion cookies'), ('9999999967', 'a giant prime number'),
              ('9998000099', 'two big primes multiplied')],
      bugs=['n=int(input())\nd=2\nwhile d*d<n and n%d!=0: d+=1\nprint(n if d*d>=n else d)', 'n=int(input())\nfor d in (2,3,5,7):\n    if n%d==0:\n        print(d)\n        break\nelse: print(n)',
            'n=int(input())\nd=2\nwhile n%d!=0 and d<1000: d+=1\nprint(d if n%d==0 else n)'])
def _(n):
    d = factors(n)[0]
    if d == n:
        return n, f'{n} is a prime number: only 1 and {n} divide it. So {n} dragons come, and each gets one cookie.'
    return d, (f'{"The numbers" if d > 3 else "The number"} {seq(range(2, d), 5)} {"do" if d > 3 else "does"} not divide {n}, but {n} ÷ {d} = {n // d}.' if d > 2 else f'{n} is even: {n} ÷ 2 = {n // 2}.') + f' So {d} dragons are enough.'


@prob('h6', 'Three Geysers', 'the least common multiple',
      story='Whoosh! Three geysers shoot up at the same moment. The first one does it every <var>a</var> minutes, the second one every <var>b</var> minutes, the third one every <var>c</var> minutes.',
      task='Read <var>a</var>, <var>b</var> and <var>c</var>. Print after how many minutes all three shoot up together again.',
      inp='Three lines: <var>a</var>, <var>b</var>, <var>c</var>.', out='One integer.', lim='1 ≤ a, b, c ≤ 10⁶',
      hints=['The answer is the smallest number that <var>a</var>, <var>b</var> and <var>c</var> all divide: their <b>least common multiple</b>. For 4 and 6 it is 12, not 4 × 6 = 24.',
             'If you know the greatest common divisor, it is easy: <code>a * b // gcd</code>. For 4 and 6 that is 24 ÷ 2 = 12.',
             ('Do it twice: first for <var>a</var> and <var>b</var>, then for the result and <var>c</var>.',
              'x = a\ny = b\nwhile y != 0:\n    x, y = y, x % y\nm = a * b // x\nx = m\ny = c\nwhile y != 0:\n    ...\nprint(m * c // x)')],
      code='a = int(input())\nb = int(input())\nc = int(input())\n',
      sol='''
a = int(input())
b = int(input())
c = int(input())
x = a
y = b
while y != 0:
    x, y = y, x % y
m = a * b // x
x = m
y = c
while y != 0:
    x, y = y, x % y
print(m * c // x)
''',
      samples=['4 6 10', '5 5 5'],
      hidden=[('1 1 1', 'every minute'), ('2 3 5', 'nothing in common'), ('7 14 28', 'the slowest one decides'), ('12 18 24', 'a lot in common'), ('6 10 15', 'every two share something, all three share nothing'),
              ('1000000 500000 250000', 'long pauses'), ('999983 999979 1000000', 'a very long wait')],
      bugs=['a=int(input())\nb=int(input())\nc=int(input())\nprint(a*b*c)', 'from math import gcd\na=int(input())\nb=int(input())\nc=int(input())\nprint(a*b*c//gcd(gcd(a,b),c))',
            'a=int(input())\nb=int(input())\nc=int(input())\nprint(max(a,b,c))'])
def _(a, b, c):
    g = gcd(a, b)
    m = a * b // g
    h = gcd(m, c)
    r = m * c // h
    if a == b == c:
        return a, f'All three have the same rhythm, so they meet every {a if a > 1 else ""}{" minutes" if a > 1 else "minute"}.'
    return r, f'The first two meet every {a} × {b} ÷ {g} = {m} minutes. Together with the third one it is every {m} × {c} ÷ {h} = {r} minutes.'


@prob('h7', 'Up to the Crater', 'each number from the two before',
      story='A stone stair with <var>n</var> steps leads up to the crater. With every hop, Ember climbs either 1 step or 2 steps.',
      task='Read <var>n</var>. Print in how many different ways Ember can climb the stair. The order of the hops matters: 1 + 2 and 2 + 1 are different ways.',
      inp='One integer <var>n</var>.', out='One integer.', lim='1 ≤ n ≤ 100',
      hints=['For 3 steps there are 3 ways: 1 + 1 + 1, 1 + 2 and 2 + 1. Can you find the 5 ways for 4 steps?',
             'Think about the last hop. Before it, Ember was either on step <var>n</var> − 1 or on step <var>n</var> − 2. So you just have to add up the ways to these two steps!',
             ('Two variables are enough: the number of ways to the last step and to the one before it.', 'before = 1\nnow = 1\nfor step in range(2, n + 1):\n    before, now = now, ...\nprint(now)')],
      code=N1,
      sol='''
n = int(input())
before = 1
now = 1
for step in range(2, n + 1):
    before, now = now, before + now
print(now)
''',
      samples=['3', '4'],
      hidden=[('1', 'one hop'), ('2', 'two small hops or a big one'), ('5', 'five steps'), ('10', 'ten steps'), ('40', 'more than a hundred million ways'), ('100', 'more ways than 64 bits can hold')],
      bugs=['n=int(input())\nprint(n if n<4 else 2*n-3)', 'n=int(input())\nprint(2**(n-1))', 'n=int(input())\na=b=1\nfor i in range(n): a,b=b,a+b\nprint(b)'])
def _(n):
    w = [1, 1]
    while len(w) <= n:
        w.append(w[-1] + w[-2])
    if n == 1:
        return 1, 'There is only one way: one hop of 1 step.'
    if n == 2:
        return 2, 'There are two ways: 1 + 1 or 2.'
    return w[n], f'{w[n - 1]} {"way" if w[n - 1] == 1 else "ways"} lead to step {n - 1} and {w[n - 2]} to step {n - 2}. {w[n - 1]} + {w[n - 2]} = {w[n]}.'


@prob('h8', 'Zeros at the End', 'counting the factor 5',
      story='Ember loves giant numbers and calculates 1 × 2 × 3 × … × <var>n</var>. It is far too long to read, but look: it ends in a whole row of zeros!',
      task='Read <var>n</var>. Print how many zeros are at the end of 1 × 2 × 3 × … × <var>n</var>. (For <var>n</var> = 0 this number is just 1.)',
      inp='One integer <var>n</var>.', out='One integer.', lim='0 ≤ n ≤ 10⁹',
      hints=['1 × 2 × … × 10 = 3628800 has 2 zeros at the end. You cannot calculate this number for a billion. Think about where the zeros come from!',
             'A zero comes from 2 × 5. There are many even numbers, so only the 5s matter: 5, 10, 15, 20, … each bring one. That makes <code>n // 5</code>.',
             ('But 25 = 5 × 5 brings two of them, and 125 even three. So also add <code>n // 25</code>, <code>n // 125</code> and so on.',
              'zeros = 0\nfive = 5\nwhile five <= n:\n    zeros = zeros + ...\n    five = ...\nprint(zeros)')],
      code=N1,
      sol='''
n = int(input())
zeros = 0
five = 5
while five <= n:
    zeros = zeros + n // five
    five = five * 5
print(zeros)
''',
      samples=['10', '4'],
      hidden=[('1', 'the smallest number'), ('5', 'the first zero'), ('24', 'just before 25'), ('25', '25 brings two zeros at once'), ('124', 'just before 125'), ('125', '125 brings three'), ('1000', 'a thousand'), ('1000000000', 'a billion'),
              ('0', 'no numbers to multiply')],
      bugs=['n=int(input())\nprint(n//5)', 'n=int(input())\nprint(n//10*2)', 'n=int(input())\nprint(n//5+n//25)', 'n=int(input())\nz=0\nf=5\nwhile f<n:\n    z+=n//f; f*=5\nprint(z)'])
def _(n):
    parts, f = [], 5
    while f <= n:
        parts.append((f, n // f))
        f *= 5
    z = sum(c for _, c in parts)
    if not parts:
        return 0, f'From 1 to {n} there is no number with the factor 5, so there is no zero at the end.' if n > 1 else 'The result is just 1.'
    if len(parts) == 1:
        return z, f'{z} numbers from 1 to {n} have the factor 5, and each of them makes one zero.' if z > 1 else f'Only the 5 has the factor 5, and it makes one zero.'
    return z, f'{" + ".join(str(c) for _, c in parts[:6])}{" + …" if len(parts) > 6 else ""} = {z}: {parts[0][1]} numbers have the factor 5, {parts[1][1]} of them {"has" if parts[1][1] == 1 else "have"} it twice' + (', and so on.' if len(parts) > 2 else '.')


@prob('h9', 'Prime Detector', 'prime numbers',
      story='Prime numbers are the diamonds of the volcano. A prime number is bigger than 1, and only 1 and the number itself divide it. Ember has found some stones with numbers.',
      task='Read <var>n</var> numbers. Print how many of them are prime numbers.',
      inp='Two lines: <var>n</var>, then the <var>n</var> numbers with spaces between them.', out='One integer.', lim='1 ≤ n ≤ 10, −10⁹ ≤ each number ≤ 10⁹',
      hints=['2, 3, 5, 7, 11 and 13 are prime numbers. 0, 1 and all negative numbers are not, and 9 is not, because 3 divides it.',
             'To check a number <var>x</var>, try to divide it by 2, 3, 4, … As in The Smallest Party, you can stop as soon as <code>d * d</code> is bigger than <var>x</var>.',
             ('In code:', 'count = 0\nfor x in a:\n    d = 2\n    while d * d <= x and x % d != 0:\n        d = d + 1\n    if x > 1 and ...:\n        count = count + 1\nprint(count)')],
      code='n = int(input())\na = list(map(int, input().split()))\n',
      sol='''
n = int(input())
a = list(map(int, input().split()))
count = 0
for x in a:
    d = 2
    while d * d <= x and x % d != 0:
        d = d + 1
    if x > 1 and d * d > x:
        count = count + 1
print(count)
''',
      samples=['5\n2 4 7 9 11', '3\n1 0 6'],
      hidden=[('1\n2', 'the only even prime'), ('1\n1', 'one is not a prime'), ('4\n25 49 121 169', 'squares of primes'), ('3\n17 17 17', 'the same prime three times'), ('6\n51 57 87 91 111 133', 'they only look like primes'),
              ('2\n999999937 999002449', 'a giant prime and a giant square'), ('10\n97 98 99 100 101 102 103 104 105 107', 'around a hundred'),
              ('5\n-7 -3 0 2 -1', 'negative numbers are not prime'), ('1\n-7', 'minus seven'), ('3\n-2 -3 -5', 'all negative')],
      bugs=['n=int(input())\na=list(map(int,input().split()))\nprint(sum(1 for x in a if x>0 and all(x%d for d in range(2,min(x,40000)))))',
            'n=int(input())\na=list(map(int,input().split()))\nc=0\nfor x in a:\n    d=2\n    while d*d<x and x%d!=0: d+=1\n    if x>1 and d*d>=x: c+=1\nprint(c)',
            'n=int(input())\na=list(map(int,input().split()))\nprint(sum(1 for x in a if x>1 and x%2 and x%3 and x%5 and x%7 or x in (2,3,5,7)))',
            'n=int(input())\na=[abs(int(x)) for x in input().split()]\nprint(sum(1 for x in a if x>1 and all(x%d for d in range(2,int(x**.5)+1))))'])
def _(n, *a):
    ps = [x for x in a if is_prime(x)]
    no = [f'{x} = {factors(x)[0]} × {x // factors(x)[0]}' for x in a if x > 1 and not is_prime(x)]
    low = sorted({x for x in a if x < 2})
    if n == 1:
        return len(ps), f'{a[0]} is a prime number.' if ps else f'{a[0]} is not a prime number: ' + ('primes are bigger than 1.' if low else f'{no[0]}.')
    text = f'Prime numbers: {seq(ps)}.' if ps else 'None of them is a prime number.'
    if no:
        text += f' The others can be divided, for example {no[0]}.' if len(no) > 1 and ps else f' But {no[0]}.' if ps else f' For example, {no[0]}.'
    if low:
        text += f' {seq(low)} {"are" if len(low) > 1 else "is"} not prime, because primes are bigger than 1.'
    return len(ps), text


@prob('h10', 'Treasure Baskets', 'a common divisor for a whole list',
      story='Ember has collected <var>n</var> kinds of gems: rubies, opals, sapphires and so on. They go into baskets, and all baskets must hold exactly the same.',
      task='Read how many gems of each kind there are. Fill as many baskets as possible, so that all are equal and no gem is left over. '
           'Print the number of baskets, and then how many gems of each kind lie in one basket.',
      inp='Two lines: <var>n</var>, then the <var>n</var> numbers with spaces between them.', out='First the number of baskets, then <var>n</var> integers.', lim='1 ≤ n ≤ 50, 1 ≤ each number ≤ 10⁹',
      hints=['The number of baskets must divide all the numbers. You are looking for the greatest common divisor again, this time of a whole list.',
             'The greatest common divisor of three numbers: take the one of the first two, and then the one of this result and the third number.',
             ('So go through the list, and keep the result so far in <code>g</code>.',
              'g = a[0]\nfor x in a:\n    y = x\n    while y != 0:\n        g, y = y, ...\nprint(g)\nfor x in a:\n    print(..., end=" ")')],
      code='n = int(input())\na = list(map(int, input().split()))\n',
      sol='''
n = int(input())
a = list(map(int, input().split()))
g = a[0]
for x in a:
    y = x
    while y != 0:
        g, y = y, g % y
print(g)
for x in a:
    print(x // g, end=" ")
''',
      samples=['3\n12 18 30', '2\n7 5'],
      hidden=[('1\n8', 'only one kind'), ('3\n5 5 5', 'the same number of each'), ('3\n6 10 15', 'every two share something, all three share nothing'), ('4\n100 75 50 25', 'the smallest one divides them all'),
              ('2\n1000000000 999999999', 'giant neighbors'), ('5\n1000000000 600000000 400000000 200000000 800000000', 'very many baskets'), ('6\n84 126 210 294 42 1050', 'a big treasure')],
      bugs=['n=int(input())\na=list(map(int,input().split()))\ng=min(a)\nprint(g,*[x//g for x in a])',
            'from math import gcd\nn=int(input())\na=list(map(int,input().split()))\ng=gcd(a[0],a[-1])\nprint(g,*[x//g for x in a])',
            'n=int(input())\na=list(map(int,input().split()))\ng=1\nfor d in range(1,1001):\n    if all(x%d==0 for x in a): g=d\nprint(g,*[x//g for x in a])'])
def _(n, *a):
    g = 0
    for x in a:
        g = gcd(g, x)
    if n == 1:
        return (g, 1), f'There is only one kind of gem, so every one of the {g} gems gets its own basket.' if g > 1 else 'One gem goes into one basket.'
    if g == 1:
        return (g, *a), 'Only 1 divides all of the numbers, so everything goes into one basket.'
    return (g, *[x // g for x in a]), f'{g} is the biggest number that divides {seq(a)}. So there are {g} baskets, and each one holds {seq([x // g for x in a])}.'


@prob('h11', 'Dragon Parade', 'divisors in pairs',
      story='<var>n</var> dragons march through the valley in equal rows. Every year they want to do it in another way, and Ember wonders how many years that will work.',
      task='Read <var>n</var>. Print how many numbers divide <var>n</var> without a remainder: that is the number of ways to march in equal rows.',
      inp='One integer <var>n</var>.', out='One integer.', lim='1 ≤ n ≤ 10¹⁰',
      hints=['Trying all numbers up to ten billion takes too long. But divisors come in pairs: for 12 these are 1 and 12, 2 and 6, 3 and 4.',
             'In each pair, the smaller number <var>d</var> has <code>d * d &lt;= n</code>. So you only have to try up to 100 000 numbers.',
             ('Each find counts 2, except if both numbers of the pair are the same: 16 = 4 × 4.',
              'count = 0\nd = 1\nwhile d * d <= n:\n    if n % d == 0:\n        if d * d == n:\n            count = ...\n        else:\n            count = ...\n    d = d + 1\nprint(count)')],
      code=N1,
      sol='''
n = int(input())
count = 0
d = 1
while d * d <= n:
    if n % d == 0:
        if d * d == n:
            count = count + 1
        else:
            count = count + 2
    d = d + 1
print(count)
''',
      samples=['12', '16'],
      hidden=[('1', 'one dragon'), ('2', 'two dragons'), ('36', 'a square with many divisors'), ('97', 'a prime number'), ('10000000000', 'ten billion'), ('9999999967', 'a giant prime number'),
              ('6983776800', 'more divisors than any smaller number'), ('9999800001', 'a giant square')],
      bugs=['n=int(input())\nc=0\nd=1\nwhile d*d<=n:\n    if n%d==0: c+=2\n    d+=1\nprint(c)', 'n=int(input())\nc=0\nd=1\nwhile d*d<n:\n    if n%d==0: c+=2\n    d+=1\nprint(c)', 'n=int(input())\nc=0\nfor d in range(1,min(n,99999)+1):\n    if n%d==0: c+=1\nprint(c)'])
def _(n):
    d = divisors(n)
    c = len(d)
    if n == 1:
        return 1, 'One dragon can only march alone.'
    pairs = [f'{x} × {n // x}' for x in d[:(c + 1) // 2]]
    half = c % 2 == 1
    return c, f'{n} = {" = ".join(pairs[:4])}{" and so on" if len(pairs) > 4 else ""}. ' + \
        (f'That is {pl(len(pairs), "pair")}' + (f', but in {isqrt(n)} × {isqrt(n)} both numbers are the same: {2 * len(pairs)} − 1 = {c}.' if half else f' with 2 numbers each: {c}.'))


@prob('h12', 'The Shortest Fence', 'the best pair of divisors',
      story='Ember keeps fire hens, and they need a new yard. It must be a rectangle with exactly <var>n</var> square meters, with whole meters on both sides. And the fence should be as short as possible.',
      task='Read <var>n</var>. Print the shorter side, the longer side and the length of the fence for the yard with the shortest fence.',
      inp='One integer <var>n</var>.', out='Three integers.', lim='1 ≤ n ≤ 10¹⁰',
      hints=['A yard with 12 square meters can be 1 × 12, 2 × 6 or 3 × 4. The fences are 26, 16 and 14 meters long. What do you notice?',
             'The closer the two sides are to each other, the shorter is the fence. So the <b>biggest</b> side <var>a</var> with <code>a * a &lt;= n</code> wins.',
             ('Go through all sides, and remember the last one that fits.', 'best = 1\nd = 1\nwhile d * d <= n:\n    if ...:\n        best = d\n    d = d + 1\nprint(best, ..., 2 * (best + ...))')],
      code=N1,
      sol='''
n = int(input())
best = 1
d = 1
while d * d <= n:
    if n % d == 0:
        best = d
    d = d + 1
other = n // best
print(best, other, 2 * (best + other))
''',
      samples=['12', '7'],
      hidden=[('1', 'a tiny yard'), ('16', 'a square is best'), ('24', 'not quite a square'), ('97', 'long and narrow'), ('1000000', 'a square with a thousand meters'), ('9999999967', 'the longest fence'),
              ('9999999999', 'just below a giant square'), ('10000000000', 'a giant square')],
      bugs=['n=int(input())\nd=2\nwhile d*d<=n and n%d: d+=1\nb=d if n%d==0 and d*d<=n else 1\nprint(b,n//b,2*(b+n//b))', 'n=int(input())\nb=1\nd=1\nwhile d*d<n:\n    if n%d==0: b=d\n    d+=1\nprint(b,n//b,2*(b+n//b))',
            'n=int(input())\nb=int(n**0.5)\nprint(b,n//b,2*(b+n//b))'])
def _(n):
    d = [x for x in divisors(n) if x * x <= n]
    b = d[-1]
    c = n // b
    p = 2 * (b + c)
    if n == 1:
        return (1, 1, 4), 'The yard is 1 × 1, and the fence is 4 meters long.'
    if len(d) == 1:
        return (b, c, p), f'Only 1 × {n} is possible, and the fence is 2 × (1 + {n}) = {p} meters long.'
    return (b, c, p), f'{" and ".join(f"{x} × {n // x}" for x in d[-3:])} are {"the last pairs" if len(d) > 3 else "the possible yards"}. ' + \
        (f'The square is the best: 4 × {b} = {p} meters.' if b == c else f'The sides {b} and {c} are the closest to each other: 2 × ({b} + {c}) = {p} meters.')


@prob('h13', 'Prime Pieces', 'splitting into primes',
      story='Ember breathes fire on a stone with a number, and it breaks into pieces. When a piece is a prime number, not even dragon fire can break it any more.',
      task='Read <var>n</var>. Split it into prime numbers that give <var>n</var> when you multiply them. Print them from the smallest to the biggest. A prime that is needed several times is printed several times.',
      inp='One integer <var>n</var>.', out='The prime numbers, in order.', lim='2 ≤ n ≤ 10¹⁰',
      hints=['60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5. Always break off the smallest possible piece.',
             'Try <var>d</var> = 2, 3, 4, … As long as <var>d</var> divides the number, print <var>d</var> and divide. So a number like 4 can never come out: its 2s are gone already.',
             ('If <code>d * d</code> is bigger than what is left, then this rest is a prime number itself (or 1).',
              'd = 2\nwhile d * d <= n:\n    while n % d == 0:\n        print(d)\n        n = ...\n    d = d + 1\nif n > 1:\n    ...')],
      code=N1,
      sol='''
n = int(input())
d = 2
while d * d <= n:
    while n % d == 0:
        print(d)
        n = n // d
    d = d + 1
if n > 1:
    print(n)
''',
      samples=['60', '7'],
      hidden=[('2', 'the smallest prime'), ('4', 'twice the same'), ('1024', 'nothing but 2s'), ('91', 'it only looks like a prime'), ('9409', 'the square of a prime'), ('6469693230', 'the first ten primes'), ('9999999967', 'a giant prime number'),
              ('10000000000', 'ten billion')],
      bugs=['n=int(input())\nd=2\nwhile d*d<=n:\n    if n%d==0:\n        print(d)\n        n//=d\n    d+=1\nif n>1: print(n)', 'n=int(input())\nd=2\nwhile d*d<=n:\n    while n%d==0:\n        print(d)\n        n//=d\n    d+=1',
            'n=int(input())\nd=2\nwhile d*d<n:\n    while n%d==0:\n        print(d)\n        n//=d\n    d+=1\nif n>1: print(n)'])
def _(n):
    f = factors(n)
    if len(f) == 1:
        return f, f'{n} is a prime number, so it does not break.'
    return f, f'{" × ".join(map(str, f[:10]))}{" × …" if len(f) > 10 else ""} = {n}, and none of these pieces can be broken any more.'
