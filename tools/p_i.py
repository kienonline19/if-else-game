# World 9, Olympiad Peak: exam problems with loops and lists (levels i1-i13)
from math import comb, isqrt
from core import prob, par, pl, seq, chain, power

N1 = 'n = int(input())\n'
LIST = N1 + 'a = list(map(int, input().split()))\n'
IN_LIST = 'Two lines: <var>n</var>, then the <var>n</var> numbers with spaces between them.'
_READ = 'n=int(input())\na=list(map(int,input().split()))\n'


@prob('i1', 'The Longest Climb', 'a counter that starts over',
      story='Welcome to Olympiad Peak! The path to the top goes up and down and up again. Coach Yeti has written down the height after every minute of the climb. (Below sea level, the heights are negative.)',
      task='Read the <var>n</var> heights. Find the longest stretch in which every height is <b>greater</b> than the one right before it. Print how many heights it has.',
      inp=IN_LIST, out='One integer.', lim='1 ≤ n ≤ 100, −9000 ≤ each height ≤ 9000',
      hints=['This is like Color Streak in Carousel Park. Compare every height with the one before it: does the climb go on, or does a new one start?',
             ('A new climb starts with a length of 1. And don’t forget to compare with the best <b>after every height</b>.',
              'best = climb = 1\nfor i in range(1, n):\n    if a[i] > a[i - 1]:\n        climb = ...\n    else:\n        climb = ...\n    if climb > best:\n        best = climb\nprint(best)')],
      code=LIST,
      sol='''
n = int(input())
a = list(map(int, input().split()))
best = climb = 1
for i in range(1, n):
    if a[i] > a[i - 1]:
        climb = climb + 1
    else:
        climb = 1
    if climb > best:
        best = climb
print(best)
''',
      samples=['8\n1 2 3 2 3 4 5 1', '4\n5 4 3 2'],
      hidden=[('1\n100', 'only one height'), ('5\n10 20 30 40 50', 'up all the way'), ('6\n7 7 7 8 8 9', 'flat pieces are no climb'), ('7\n9 1 8 2 5 6 7', 'the best climb is at the end'), ('7\n1 3 5 7 2 4 6', 'the best climb is at the start'),
              ('6\n1 5 2 6 3 7', 'up and down in turns'), ('15\n120 340 560 200 210 220 230 240 100 90 95 99 104 104 105', 'a long day'),
              ('5\n-50 -20 0 10 5', 'up from below the sea'), ('4\n-1 -2 -3 -4', 'deeper and deeper'), ('6\n-3 -1 -2 0 0 4', 'around zero')],
      bugs=[_READ + 'b=c=1\nfor i in range(1,n):\n    if a[i]>=a[i-1]: c+=1\n    else: c=1\n    b=max(b,c)\nprint(b)', _READ + 'b=c=1\nfor i in range(1,n):\n    if a[i]>a[i-1]: c+=1\n    else:\n        b=max(b,c)\n        c=1\nprint(b)',
            _READ + 'print(1+sum(1 for i in range(1,n) if a[i]>a[i-1]))',
            'n=int(input())\na=[abs(int(x)) for x in input().split()]\nb=c=1\nfor i in range(1,n):\n    c=c+1 if a[i]>a[i-1] else 1\n    b=max(b,c)\nprint(b)'])
def _(n, *a):
    best, run = [a[0]], [a[0]]
    for x in a[1:]:
        run = run + [x] if x > run[-1] else [x]
        if len(run) > len(best):
            best = run
    if len(best) == 1:
        return 1, 'The path never goes up, so the longest climb has just 1 height.' if n > 1 else 'There is only one height, so the climb has the length 1.'
    return len(best), f'The longest climb is {" → ".join(map(str, best[:10]))}: {len(best)} heights.'


@prob('i2', 'The Crystal Trader', 'the lowest so far',
      story='At the market below the summit, the price of a crystal is different every day. Sometimes it is even free! Coach Yeti wants to buy one crystal and sell it on a <b>later</b> day.',
      task='Read the prices of <var>n</var> days. Print the biggest possible profit. If no profit is possible, the coach buys nothing: print 0.',
      inp=IN_LIST, out='One integer.', lim='1 ≤ n ≤ 1000, 0 ≤ each price ≤ 10⁹',
      hints=['The highest price minus the lowest one does not always work: the highest price may come first!',
             'Imagine that the coach sells today. On which day should the crystal have been bought? On the cheapest day <b>so far</b>.',
             ('So go through the days once, and keep the lowest price so far.', 'lowest = a[0]\nprofit = 0\nfor price in a:\n    if price < lowest:\n        lowest = ...\n    if price - lowest > profit:\n        profit = ...\nprint(profit)')],
      code=LIST,
      sol='''
n = int(input())
a = list(map(int, input().split()))
lowest = a[0]
profit = 0
for price in a:
    if price < lowest:
        lowest = price
    if price - lowest > profit:
        profit = price - lowest
print(profit)
''',
      samples=['6\n7 1 5 3 6 4', '4\n9 7 4 1'],
      hidden=[('1\n50', 'only one day'), ('2\n10 25', 'buy and sell'), ('5\n5 9 1 3 2', 'the lowest price comes too late'), ('5\n10 8 1 2 1', 'the highest price comes too early'), ('6\n3 3 3 3 3 3', 'always the same price'),
              ('4\n1 5 8 1000000000', 'a crystal for a king'), ('12\n40 38 45 44 30 36 41 29 33 39 42 28', 'two weeks'),
              ('4\n5 0 3 0', 'a free crystal'), ('3\n0 0 0', 'always free')],
      bugs=[_READ + 'print(max(a)-min(a))', _READ + 'print(max(a[i]-a[0] for i in range(n)))', _READ + 'print(max([0]+[a[i]-a[i-1] for i in range(1,n)]))', _READ + 'print(max(a[a.index(min(a)):])-min(a))',
            'n=int(input())\na=list(map(int,input().split()))\nlo=p=0\nfor x in a:\n    if lo==0 or x<lo: lo=x\n    p=max(p,x-lo)\nprint(p)'])
def _(n, *a):
    best, lo, pair = 0, a[0], None
    for x in a:
        lo = min(lo, x)
        if x - lo > best:
            best, pair = x - lo, (lo, x)
    if not pair:
        return 0, 'The price never goes up, so the coach buys nothing: 0.' if n > 1 else 'With only one day there is no later day to sell: 0.'
    return best, f'Buy for {pair[0]} and sell later for {pair[1]}: {pair[1]} − {pair[0]} = {best}. No other pair of days is better.'


@prob('i3', 'A Hundred Yaks', 'trying all cases',
      story='An old riddle from the mountains: “A hundred yaks, a hundred bundles of hay. A standing yak eats 5 bundles, a lying yak eats 3, and three old yaks share 1 bundle. How many yaks of each kind are there?”',
      task='Read the number of yaks <var>n</var> and of bundles <var>m</var>. Print all solutions, one on each line: the number of standing, lying and old yaks. Start with the fewest standing yaks. '
           'There is at least one yak of each kind, and all the hay gets eaten. If there is no solution, print <b>NONE</b>.',
      inp='Two lines: <var>n</var>, then <var>m</var>.', out='Three integers on each line, or NONE.', lim='1 ≤ n, m ≤ 500',
      hints=['Try all numbers of standing yaks <var>x</var> and of lying yaks <var>y</var> with two loops. Then the number of old yaks is no secret any more: <var>z</var> = <var>n</var> − <var>x</var> − <var>y</var>.',
             'A third loop for <var>z</var> would be correct, but much too slow for 500 yaks.',
             ('Three old yaks share a bundle, so <var>z</var> must be divisible by 3.',
              'found = False\nfor x in range(1, m // 5 + 1):\n    for y in range(1, m // 3 + 1):\n        z = ...\n        if z > 0 and z % 3 == 0 and 5 * x + ... == m:\n            print(x, y, z)\n            found = True\nif not found:\n    ...')],
      code='n = int(input())\nm = int(input())\n',
      sol='''
n = int(input())
m = int(input())
found = False
for x in range(1, m // 5 + 1):
    for y in range(1, m // 3 + 1):
        z = n - x - y
        if z > 0 and z % 3 == 0 and 5 * x + 3 * y + z // 3 == m:
            print(x, y, z)
            found = True
if not found:
    print("NONE")
''',
      samples=['100 100', '10 20'],
      hidden=[('1 1', 'too few yaks'), ('5 9', 'one, one and three'), ('5 10', 'some hay is left over'), ('8 18', 'more lying yaks'), ('30 30', 'thirty of each'), ('100 500', 'far too much hay'), ('500 500', 'the biggest herd'),
              ('4 6', 'only without a lying yak'),
              ('2 8', 'only without old yaks')],
      bugs=['n=int(input())\nm=int(input())\nf=0\nfor x in range(m//5+1):\n    for y in range(m//3+1):\n        z=n-x-y\n        if z>=0 and z%3==0 and 5*x+3*y+z//3==m: print(x,y,z); f=1\nif not f: print("NONE")',
            'n=int(input())\nm=int(input())\nf=0\nfor x in range(1,m//5+1):\n    for y in range(1,m//3+1):\n        z=n-x-y\n        if z>0 and 5*x+3*y+z//3==m: print(x,y,z); f=1\nif not f: print("NONE")',
            'n=int(input())\nm=int(input())\nf=0\nfor x in range(1,m//5+1):\n    for y in range(1,m//3+1):\n        z=n-x-y\n        if z>0 and z%3==0 and 5*x+3*y+z//3==m and not f: print(x,y,z); f=1\nif not f: print("NONE")',
            'n=int(input())\nm=int(input())\nf=0\nfor x in range(1,m//5+1):\n    for y in range(m//3+1):\n        z=n-x-y\n        if z>0 and z%3==0 and 5*x+3*y+z//3==m: print(x,y,z); f=1\nif not f: print("NONE")',
            'n=int(input())\nm=int(input())\nf=0\nfor x in range(1,m//5+1):\n    for y in range(1,m//3+1):\n        z=n-x-y\n        if z>=0 and z%3==0 and 5*x+3*y+z//3==m: print(x,y,z); f=1\nif not f: print("NONE")'])
def _(n, m):
    sols = [(x, y, n - x - y) for x in range(1, m // 5 + 1) for y in range(1, m // 3 + 1) if n - x - y > 0 and (n - x - y) % 3 == 0 and 15 * x + 9 * y + n - x - y == 3 * m]
    if not sols:
        return 'NONE', f'No mix of {n} yaks eats exactly {m} bundles.' if n > 4 else f'You need at least 5 yaks: one standing, one lying and three old ones.'
    x, y, z = sols[0]
    return '\n'.join(' '.join(map(str, s)) for s in sols), f'{pl(len(sols), "solution")}. The first one: {x} + {y} + {z} = {n} yaks eat 5 × {x} + 3 × {y} + {z} ÷ 3 = {5 * x} + {3 * y} + {z // 3} = {m} bundles.'


@prob('i4', 'The Fair Cut', 'left and right',
      story='Two climbing teams share a long bar of chocolate. Every piece has a number on it: how much it is worth. Some bitter pieces are even worth less than nothing.',
      task='The bar is cut at one place, so that both teams get at least one piece. Read the <var>n</var> numbers. Print at how many places the left part and the right part are worth the same.',
      inp=IN_LIST, out='One integer.', lim='1 ≤ n ≤ 100, −1000 ≤ each number ≤ 1000',
      hints=['You could add up both parts again for every cut. But if you know the sum of <b>all</b> pieces and the left sum, then you know the right sum, too.',
             ('Move the cut from left to right. Every step puts one more piece into the left part. After the last piece there is no cut!',
              'total = sum(a)\nleft = 0\ncount = 0\nfor i in range(n - 1):\n    left = left + a[i]\n    if left == ...:\n        count = count + 1\nprint(count)')],
      code=LIST,
      sol='''
n = int(input())
a = list(map(int, input().split()))
total = sum(a)
left = 0
count = 0
for i in range(n - 1):
    left = left + a[i]
    if left == total - left:
        count = count + 1
print(count)
''',
      samples=['5\n1 2 3 3 3', '4\n1 1 1 2'],
      hidden=[('1\n0', 'one piece cannot be cut'), ('2\n5 5', 'right in the middle'), ('2\n5 -5', 'the sum is zero, but the parts are different'), ('4\n0 0 0 0', 'every cut is fair'), ('6\n1 -1 1 -1 1 -1', 'two fair cuts'), ('3\n10 3 7', 'after the first piece'),
              ('4\n3 3 5 11', 'before the last piece'), ('10\n4 -2 7 1 0 0 3 5 -4 6', 'zeros in the middle')],
      bugs=[_READ + 'print(sum(1 for i in range(1,n+1) if sum(a[:i])==sum(a[i:])))', _READ + 'print(sum(1 for i in range(1,n) if sum(a[:i])==sum(a)//2))', _READ + 'print(1 if any(sum(a[:i])==sum(a[i:]) for i in range(1,n)) else 0)',
            _READ + 'print(sum(1 for i in range(0,n) if sum(a[:i])==sum(a[i:])))'])
def _(n, *a):
    t, c, left = sum(a), [], 0
    for i in range(n - 1):
        left += a[i]
        if 2 * left == t:
            c.append(i + 1)
    if n == 1:
        return 0, 'One piece cannot be cut, so there is no fair place.'
    if not c:
        return 0, f'All pieces together are worth {t}' + (', and no cut has the same sum on both sides.' if t % 2 == 0 else ', an odd number. Two equal halves are impossible.')
    return len(c), f'All pieces together are worth {t}, so each part must be worth {t // 2}. That works after {pl(c[0], "piece") if len(c) == 1 else seq(c) + " pieces"}: {pl(len(c), "place")}.'


@prob('i5', 'The Power of Two', 'trying every pair',
      story='A wall of ice blocks the way. Two crystals together can melt it: their power is the <b>product</b> of their numbers. Coach Yeti smiles: “Watch out for the crystals below zero!”',
      task='Read the numbers of <var>n</var> crystals. Print the biggest product of two different crystals. (Two crystals may have the same number.)',
      inp=IN_LIST, out='One integer.', lim='2 ≤ n ≤ 100, −10⁹ ≤ each number ≤ 10⁹',
      hints=['The product of two negative numbers is positive! For −10, −4, 5 and 6 the best product is (−10) × (−4) = 40.',
             ('Try every pair, as in Tandem Pairs. The first product is a good start value, because all products can be negative.',
              'best = a[0] * a[1]\nfor i in range(n):\n    for j in range(..., n):\n        if a[i] * a[j] > best:\n            best = ...\nprint(best)')],
      code=LIST,
      sol='''
n = int(input())
a = list(map(int, input().split()))
best = a[0] * a[1]
for i in range(n):
    for j in range(i + 1, n):
        if a[i] * a[j] > best:
            best = a[i] * a[j]
print(best)
''',
      samples=['5\n-10 -4 5 6 -2', '3\n1 2 3'],
      hidden=[('2\n-3 4', 'there is no choice'), ('2\n0 -5', 'zero is better than a negative number'), ('4\n-1 -2 -3 -4', 'all are below zero'), ('3\n-5 0 3', 'zero wins'), ('5\n7 7 1 2 3', 'twice the same number'), ('3\n9 -1 1', 'one crystal counts only once'),
              ('4\n1000000000 -1000000000 999999999 -999999999', 'giant powers'), ('10\n3 -8 12 5 -11 7 0 -2 9 6', 'a bag full of crystals')],
      bugs=[_READ + 'b=sorted(a)\nprint(b[-1]*b[-2])', _READ + 'b=0\nfor i in range(n):\n    for j in range(i+1,n): b=max(b,a[i]*a[j])\nprint(b)', _READ + 'print(max(x*y for x in a for y in a))',
            _READ + 'print(max(a[i]*a[i+1] for i in range(n-1)))'])
def _(n, *a):
    b = sorted(a)
    p, q = b[0] * b[1], b[-1] * b[-2]
    if n == 2:
        return p, f'There is only one pair: {par(a[0])} × {par(a[1])} = {p}.'
    x, y, o = (b[0], b[1], (b[-1], b[-2])) if p > q else (b[-1], b[-2], (b[0], b[1]))
    m = max(p, q)
    more = f' The other candidate, {par(o[0])} × {par(o[1])} = {o[0] * o[1]}, is {"not better" if o[0] * o[1] == m else "smaller"}.' if o[0] < 0 and o[1] < 0 or p > q else ''
    return m, f'{par(x)} × {par(y)} = {m}, and no other pair gives more.{more}'


@prob('i6', 'Closest Friends', 'sorting helps',
      story='The little yetis stand on the slope, each at its own height. Who has the shortest way to a friend?',
      task='Read the <var>n</var> heights. Print the smallest difference between the heights of two yetis.',
      inp=IN_LIST, out='One integer.', lim='2 ≤ n ≤ 1000, −10⁹ ≤ each height ≤ 10⁹',
      hints=['You can compare every yeti with every other one. For 1000 yetis these are about 500 000 pairs. That works, but it can be done better!',
             ('Sort the heights: <code>a.sort()</code>. After that, the closest friends always stand right next to each other.',
              'a.sort()\nbest = a[1] - a[0]\nfor i in range(1, n):\n    gap = a[i] - ...\n    if ...:\n        best = gap\nprint(best)')],
      code=LIST,
      sol='''
n = int(input())
a = list(map(int, input().split()))
a.sort()
best = a[1] - a[0]
for i in range(1, n):
    gap = a[i] - a[i - 1]
    if gap < best:
        best = gap
print(best)
''',
      samples=['5\n30 5 20 9 26', '3\n7 1 7'],
      hidden=[('2\n1 10', 'only two yetis'), ('4\n-5 3 -8 10', 'some stand below zero'), ('4\n-1 1 5 9', 'on both sides of zero'), ('6\n1 100 50 99 25 75', 'the closest ones stand far apart in the list'), ('2\n-1000000000 1000000000', 'as far apart as possible'),
              ('5\n10 20 30 40 50', 'all gaps are equal'), ('12\n905 120 333 487 702 251 618 44 560 801 399 190', 'a big group'),
              ('4\n0 5 -3 12', 'zero has the closest friend'), ('3\n0 8 0', 'two at height zero'), ('3\n-7 -20 -9', 'all below zero')],
      bugs=[_READ + 'print(min(abs(a[i]-a[i-1]) for i in range(1,n)))', _READ + 'b=sorted(set(a))\nprint(min([b[i]-b[i-1] for i in range(1,len(b))] or [0]))', _READ + 'print(min(abs(x-y) for x in a for y in a))',
            _READ + 'b=sorted(map(abs,a))\nprint(min(b[i]-b[i-1] for i in range(1,n)))'])
def _(n, *a):
    b = sorted(a)
    g, i = min((b[i] - b[i - 1], i) for i in range(1, n))
    if g == 0:
        return 0, f'Two yetis stand at the same height, {b[i]}, so the difference is 0.'
    return g, f'Sorted: {seq(b)}. ' + (f'{b[i]} − {par(b[i - 1])} = {g} is the smallest gap.' if n > 2 else f'{b[1]} − {par(b[0])} = {g}.')


@prob('i7', 'Right Triangles', 'two loops instead of three',
      story='A tent stands well if its side is a right triangle, for example with the sides 3, 4 and 5: 3 × 3 + 4 × 4 = 5 × 5. Coach Yeti has poles of all whole lengths up to <var>n</var>.',
      task='Read <var>n</var>. Print how many different right triangles with whole sides <var>a</var>, <var>b</var> and <var>c</var> there are: <var>a</var> ≤ <var>b</var>, <var>a</var>² + <var>b</var>² = <var>c</var>², and <var>c</var> is at most <var>n</var>.',
      inp='One integer <var>n</var>.', out='One integer.', lim='1 ≤ n ≤ 500',
      hints=['Three loops for <var>a</var>, <var>b</var> and <var>c</var> would find all triangles, but for 500 poles that takes more than 20 million rounds. If you know <var>a</var> and <var>b</var>, then <var>c</var> is already fixed!',
             '<var>c</var> is the square root of <var>a</var>² + <var>b</var>². The exact way: <code>from math import isqrt</code>. Then <code>isqrt(x)</code> is the square root of <var>x</var>, rounded down.',
             ('If the root was rounded, then <var>c</var>² does not fit.',
              'count = 0\nfor a in range(1, n + 1):\n    for b in range(a, n + 1):\n        s = a * a + b * b\n        c = isqrt(s)\n        if c > n:\n            break\n        if ... == s:\n            count = count + 1\nprint(count)')],
      code=N1,
      sol='''
from math import isqrt
n = int(input())
count = 0
for a in range(1, n + 1):
    for b in range(a, n + 1):
        s = a * a + b * b
        c = isqrt(s)
        if c > n:
            break
        if c * c == s:
            count = count + 1
print(count)
''',
      samples=['10', '4'],
      hidden=[('1', 'much too short'), ('5', 'the smallest triangle'), ('13', '5, 12 and 13 is new'), ('25', 'two triangles end in 25'), ('100', 'a hundred poles'), ('499', 'just before 500'), ('500', 'all the poles')],
      bugs=['n=int(input())\nc=0\nfor a in range(1,n+1):\n    for b in range(1,n+1):\n        r=int((a*a+b*b)**.5)\n        if r<=n and r*r==a*a+b*b: c+=1\nprint(c)', 'n=int(input())\nc=0\nfor a in range(1,n+1):\n    for b in range(a,n+1):\n        r=int((a*a+b*b)**.5)\n        if r<n and r*r==a*a+b*b: c+=1\nprint(c)',
            'n=int(input())\nc=0\nfor a in range(1,n+1):\n    for b in range(a,n+1):\n        r=int((a*a+b*b)**.5)\n        if r*r==a*a+b*b: c+=1\nprint(c)', 'n=int(input())\nprint(n//5)'])
def _(n):
    t = [(a, b, isqrt(a * a + b * b)) for a in range(1, n + 1) for b in range(a, n + 1) if a * a + b * b <= n * n and isqrt(a * a + b * b) ** 2 == a * a + b * b]
    t.sort(key=lambda x: (x[2], x[0]))
    if not t:
        return 0, 'The smallest right triangle with whole sides is 3, 4, 5. The poles are too short for it.'
    show = ', '.join('-'.join(map(str, x)) for x in t[:6])
    return len(t), f'{pl(len(t), "triangle")}: {show}{" and so on" if len(t) > 6 else ""}.'


@prob('i8', 'Snow Flowers', 'powers of digits',
      story='In the snow grow flowers called narcissus, and they love only themselves. Some numbers do the same: 153 has 3 digits, and 1³ + 5³ + 3³ = 1 + 125 + 27 = 153.',
      task='A number with <var>k</var> digits is a <b>narcissus number</b> if the sum of the <var>k</var>-th powers of its digits is the number itself. (Such a sum is never below 0, so a negative number never is one.) Read <var>a</var> and <var>b</var>. '
           'Print all narcissus numbers from <var>a</var> to <var>b</var>, or <b>NONE</b> if there are none.',
      inp='Two lines: <var>a</var>, then <var>b</var>.', out='The numbers from small to big, each on its own line, or NONE.', lim='−10⁴ ≤ a ≤ b ≤ 10⁵, b − a ≤ 10⁴',
      hints=['Check every number from <var>a</var> to <var>b</var>. Leave out the negative ones: start at <code>max(a, 0)</code>. For one number you need how many digits it has, and then a loop over its digits.',
             '<code>str(x)</code> turns the number into text. <code>len(str(x))</code> is the number of digits, and <code>for c in str(x):</code> goes through them.',
             ('<code>int(c) ** k</code> is the k-th power of the digit.',
              'found = False\nfor x in range(max(a, 0), b + 1):\n    text = str(x)\n    k = len(text)\n    total = 0\n    for c in text:\n        total = ...\n    if total == x:\n        print(x)\n        found = ...\nif not found:\n    print("NONE")')],
      code='a = int(input())\nb = int(input())\n',
      sol='''
a = int(input())
b = int(input())
found = False
for x in range(max(a, 0), b + 1):
    text = str(x)
    k = len(text)
    total = 0
    for c in text:
        total = total + int(c) ** k
    if total == x:
        print(x)
        found = True
if not found:
    print("NONE")
''',
      samples=['100 999', '10 99'],
      hidden=[('1 9', 'one digit always works'), ('153 153', 'exactly one number'), ('370 371', 'two neighbors'), ('9 153', 'both ends are flowers'), ('1000 10000', 'four digits need fourth powers'), ('90000 100000', 'five digits'),
              ('0 0', 'zero loves itself, too'), ('-5 5', 'on both sides of 0'), ('-30 -10', 'only negative numbers')],
      bugs=['a=int(input())\nb=int(input())\nr=[x for x in range(a,b+1) if sum(int(c)**3 for c in str(x))==x]\nprint(*(r or ["NONE"]))', 'a=int(input())\nb=int(input())\nr=[x for x in range(a,b) if sum(int(c)**len(str(x)) for c in str(x))==x]\nprint(*(r or ["NONE"]))',
            'a=int(input())\nb=int(input())\nr=[x for x in range(a,b+1) if sum(int(c)**len(str(x)) for c in str(x))==x]\nprint(*r)',
            'a=int(input())\nb=int(input())\nr=[x for x in range(a,b+1) if sum(int(c)**len(str(abs(x))) for c in str(abs(x)))==abs(x)]\nprint(*(r or ["NONE"]))',
            'a=int(input())\nb=int(input())\nr=[x for x in range(a,b+1) if sum(int(c)**len(str(x)) for c in str(x))==x]\nprint(*(r or ["NONE"]))'])
def _(a, b):
    r = [x for x in range(max(a, 0), b + 1) if sum(int(c) ** len(str(x)) for c in str(x)) == x]
    if not r:
        return 'NONE', f'No number from {a} to {b} is the sum of the powers of its own digits.'
    x = r[-1]
    s = str(x)
    if x < 10:
        return r, f'With one digit, the first power is the digit itself, so {f"every number from {r[0]} to {x}" if len(r) > 1 else x} works.'
    return r, f'{chain([power(c, len(s)) for c in s], " + ", 5)} = {chain([int(c) ** len(s) for c in s], " + ", 5)} = {x}' + (f'. It works in the same way for {seq(r[:-1])}.' if len(r) > 1 else '.')


@prob('i9', 'Ants on a Branch', 'a clever idea',
      story='Ants walk on a branch over the soft snow. Each one walks 1 centimeter per second. When two ants meet, both turn around at once. When an ant reaches an end of the branch, it falls down.',
      task='You know where the ants are at the start, but not in which direction they walk. Read the length of the branch <var>m</var>, the number of ants <var>n</var>, and their distances from the left end. '
           'Print the <b>earliest</b> and the <b>latest</b> possible time when the last ant falls down.',
      inp='Three lines: <var>m</var>, then <var>n</var>, then the <var>n</var> distances with spaces between them.', out='Two integers: the earliest and the latest time in seconds.', lim='1 ≤ m ≤ 10⁶, 1 ≤ n ≤ 100, 0 ≤ each distance ≤ m',
      hints=['It sounds terribly complicated, but here is the trick: when two ants meet and both turn around, it looks exactly as if they had walked <b>through each other</b>. So you can forget the meetings!',
             'Now every ant walks alone. It needs <var>x</var> seconds to the left end, or <var>m</var> − <var>x</var> seconds to the right end.',
             ('Earliest: every ant takes its shorter way, and the slowest of them decides. Latest: every ant takes its longer way.',
              'early = 0\nlate = 0\nfor x in a:\n    early = max(early, min(x, ...))\n    late = max(late, ...)\nprint(early, late)')],
      code='m = int(input())\nn = int(input())\na = list(map(int, input().split()))\n',
      sol='''
m = int(input())
n = int(input())
a = list(map(int, input().split()))
early = 0
late = 0
for x in a:
    early = max(early, min(x, m - x))
    late = max(late, max(x, m - x))
print(early, late)
''',
      samples=['10\n3\n2 6 7', '10\n1\n5'],
      hidden=[('10\n1\n0', 'at the very end already'), ('10\n2\n0 10', 'one ant at each end'), ('1\n1\n1', 'a tiny branch'), ('20\n2\n9 11', 'close to the middle'), ('100\n4\n98 3 50 97', 'not sorted'), ('1000000\n3\n1 500000 999999', 'a giant branch'),
              ('200\n8\n12 170 33 64 121 99 180 7', 'many ants')],
      bugs=['m=int(input())\nn=int(input())\na=list(map(int,input().split()))\nprint(min(min(x,m-x) for x in a),max(max(x,m-x) for x in a))', 'm=int(input())\nn=int(input())\na=list(map(int,input().split()))\nprint(max(min(x,m-x) for x in a),max(a))',
            'm=int(input())\nn=int(input())\na=list(map(int,input().split()))\nprint(max(min(x,m-x) for x in a),m-min(a))', 'm=int(input())\nn=int(input())\na=list(map(int,input().split()))\nprint(max(min(x,m-x) for x in a),m)'])
def _(m, n, *a):
    e, x = max((min(x, m - x), -i) for i, x in enumerate(a))
    x = a[-x]
    l, y = max((max(x, m - x), -i) for i, x in enumerate(a))
    y = a[-y]
    if n == 1:
        return (e, l), f'The ant is {x} cm from the left end and {m - x} cm from the right end. So it needs {e} or {pl(l, "second")}.' if e != l else f'The ant is exactly in the middle, so it needs {e} seconds in both directions.'
    return (e, l), f'Earliest: every ant takes its shorter way. The ant at {x} is the last one, after {pl(e, "second")}. Latest: the ant at {y} takes its longer way of {l} cm.'


@prob('i10', 'The First Free Bed', 'searching from 1',
      story='The beds in the mountain hut have the numbers 1, 2, 3, 4, … without an end. When a new guest arrives, Coach Yeti gives away the free bed with the smallest number.',
      task='Read the numbers of the beds that are taken. They are in no special order, and some guests have written their number down twice. Others made a mistake and wrote 0 or a negative number: there are no such beds. Print the smallest number of a free bed.',
      inp=IN_LIST, out='One integer.', lim='1 ≤ n ≤ 1000, −10⁹ ≤ each number ≤ 10⁹',
      hints=['Start with bed 1. Is it taken? Then try bed 2, and so on. <code>x in a</code> tells you if <var>x</var> is in the list.',
             ('For a long list a <code>set</code> is much faster, because Python finds a number in it at once.', 'taken = set(a)\nbed = 1\nwhile ...:\n    bed = bed + 1\nprint(bed)')],
      code=LIST,
      sol='''
n = int(input())
a = list(map(int, input().split()))
taken = set(a)
bed = 1
while bed in taken:
    bed = bed + 1
print(bed)
''',
      samples=['6\n3 1 4 2 7 5', '3\n2 3 5'],
      hidden=[('1\n1', 'only the first bed is taken'), ('1\n7', 'one guest far away'), ('4\n1 1 1 1', 'four times the same bed'), ('5\n5 4 3 2 1', 'no gap at all'), ('4\n1000000000 1 3 2', 'a very big number'), ('7\n8 1 2 6 4 2 1', 'some numbers come twice'),
              ('12\n12 3 7 1 9 2 11 5 4 6 10 8', 'the hut is nearly full'), ('4\n-1 0 1 2', 'zero and minus one are no beds'),
              ('3\n-1 -2 0', 'nobody has a real bed'), ('5\n3 -2 1 -1000000000 2', 'mistakes in between')],
      bugs=[_READ + 'a.sort()\nfor i in range(n):\n    if a[i]!=i+1:\n        print(i+1)\n        break\nelse: print(n+1)', _READ + 'print(max(a)+1)', _READ + 'b=min(a)\nwhile b in a: b+=1\nprint(b)',
            _READ + 'b=1\nfor x in a:\n    if x==b: b+=1\nprint(b)',
            'n=int(input())\na=sorted(map(int,input().split()))\nb=1\nfor x in a:\n    if x>b: break\n    b=x+1\nprint(b)',
            'n=int(input())\na=[abs(int(x)) for x in input().split()]\nb=1\nwhile b in a: b+=1\nprint(b)'])
def _(n, *a):
    b = 1
    while b in a:
        b += 1
    if b == 1:
        return 1, 'Bed 1 is not in the list, so it is free.'
    return b, f'{"Bed 1 is" if b == 2 else "The beds 1 and 2 are" if b == 3 else f"The beds 1 to {b - 1} are all"} taken, but {b} is not in the list.'


@prob('i11', 'Pascal’s Slope', 'each row from the row before',
      story='The little yetis put snowballs with numbers on the slope. The first and the last ball of every row is a 1. Every other ball gets the sum of two neighbors in the row above.',
      task='Read <var>n</var>. Print the first <var>n</var> rows of the slope: 1, then 1 1, then 1 2 1, then 1 3 3 1, and so on.',
      inp='One integer <var>n</var>.', out='<var>n</var> rows with spaces between the numbers. The lines count: each row must be on its own line.', lim='1 ≤ n ≤ 20',
      hints=['From the row 1 3 3 1 you get the next one like this: 1, then 1 + 3, 3 + 3, 3 + 1, and 1 again. That makes 1 4 6 4 1.',
             'Keep the current row in a list. Build the new row from it: start with <code>[1]</code>, append the sums of all neighbors, and append a 1 at the end.',
             ('<code>print(*row)</code> prints a list with spaces and without brackets.',
              'row = [1]\nfor i in range(n):\n    print(*row)\n    new = [1]\n    for j in range(1, len(row)):\n        new.append(row[j - 1] + ...)\n    new.append(...)\n    row = new')],
      code=N1,
      sol='''
n = int(input())
row = [1]
for i in range(n):
    print(*row)
    new = [1]
    for j in range(1, len(row)):
        new.append(row[j - 1] + row[j])
    new.append(1)
    row = new
''',
      samples=['4', '2'], lines=True,
      hidden=[('1', 'only the top'), ('3', 'the first sum'), ('5', 'the first six'), ('8', 'numbers with two digits'), ('20', 'the longest slope')],
      bugs=['n=int(input())\nr=[1]\nfor i in range(n+1):\n    print(*r)\n    r=[1]+[r[j-1]+r[j] for j in range(1,len(r))]+[1]', 'n=int(input())\nr=[1]\nfor i in range(n):\n    print(*r)\n    r=[1]+[len(r)]*(len(r)-1)+[1]',
            'n=int(input())\nr=[1]\nfor i in range(n):\n    print(*r,end=" ")\n    r=[1]+[r[j-1]+r[j] for j in range(1,len(r))]+[1]'])
def _(n):
    rows = [[comb(i, j) for j in range(i + 1)] for i in range(n)]
    text = '\n'.join(' '.join(map(str, r)) for r in rows)
    if n < 3:
        return text, 'The first row is just a 1.' if n == 1 else 'Both ends are always 1, and there is nothing between them yet.'
    a, b = rows[-2], rows[-1]
    return text, f'Row {n} comes from row {n - 1}: 1, then {", ".join(f"{a[j - 1]} + {a[j]} = {b[j]}" for j in range(1, min(n - 1, 4)))}{" and so on" if n > 5 else ""}, and a 1 at the end.'


@prob('i12', 'The Circle of Yetis', 'going around with %',
      story='<var>n</var> yetis stand in a circle and count: 1, 2, 3, … Whoever says <var>k</var> leaves the circle and makes hot tea. The next yeti starts to count at 1 again. The last one in the circle wins!',
      task='The yetis have the numbers 1 to <var>n</var>, and yeti 1 starts to count. Read <var>n</var> and <var>k</var>. Print the number of the winner.',
      inp='Two lines: <var>n</var>, then <var>k</var>.', out='One integer.', lim='1 ≤ n ≤ 1000, 1 ≤ k ≤ 10⁹',
      hints=['For 5 and 2, the yetis 2, 4, 1 and 5 leave the circle. Yeti 3 wins.',
             'Keep the yetis in a list. The one who leaves stands <var>k</var> − 1 places after the one who starts to count. If the end of the list is reached, it goes on at the front: that is what <code>% len(circle)</code> does.',
             ('<code>circle.pop(place)</code> takes a yeti out of the list. The next one moves up to its place, so the counting goes on right there.',
              'circle = list(range(1, n + 1))\nplace = 0\nwhile len(circle) > 1:\n    place = (place + ...) % len(circle)\n    circle.pop(place)\nprint(circle[0])')],
      code='n = int(input())\nk = int(input())\n',
      sol='''
n = int(input())
k = int(input())
circle = list(range(1, n + 1))
place = 0
while len(circle) > 1:
    place = (place + k - 1) % len(circle)
    circle.pop(place)
print(circle[0])
''',
      samples=['5 2', '7 3'],
      hidden=[('1 5', 'only one yeti'), ('2 2', 'two yetis'), ('5 1', 'one after the other'), ('3 10', 'more than one time around'), ('41 3', 'a famous old riddle'), ('10 1000000000', 'a billion counts each time'), ('1000 7', 'the biggest circle')],
      bugs=['n=int(input())\nk=int(input())\nc=list(range(1,n+1))\np=0\nwhile len(c)>1:\n    p=(p+k)%len(c)\n    c.pop(p)\nprint(c[0])', 'n=int(input())\nk=int(input())\nc=list(range(1,n+1))\nwhile len(c)>1:\n    c.pop((k-1)%len(c))\nprint(c[0])',
            'n=int(input())\nk=int(input())\nprint((k-1)%n+1)'])
def _(n, k):
    c, p, out = list(range(1, n + 1)), 0, []
    while len(c) > 1:
        p = (p + k - 1) % len(c)
        out.append(c.pop(p))
    if n == 1:
        return 1, 'There is only one yeti, so it wins at once.'
    return c[0], f'{"This yeti leaves" if len(out) == 1 else "They leave in this order"}: {seq(out, 9)}. Yeti {c[0]} is the last one in the circle.'


@prob('i13', 'Line Up by Height', 'counting swaps',
      story='The little yetis have to line up by height for the photo, the smallest one in front. In each step, two neighbors in the line may swap their places.',
      task='Read the heights of <var>n</var> yetis in the line. Print the smallest number of steps until the line is sorted.',
      inp=IN_LIST, out='One integer.', lim='1 ≤ n ≤ 100, 1 ≤ each height ≤ 300',
      hints=['Swap only if the taller yeti stands in front of the smaller one. Every such swap is needed, and no other one.',
             'One trip through the line is often not enough. Repeat it until nobody has to swap any more. This way of sorting is called <b>bubble sort</b>.',
             ('Count each swap.', 'swaps = 0\nfor trip in range(n):\n    for i in range(n - 1):\n        if a[i] > a[i + 1]:\n            a[i], a[i + 1] = ...\n            swaps = swaps + 1\nprint(swaps)')],
      code=LIST,
      sol='''
n = int(input())
a = list(map(int, input().split()))
swaps = 0
for trip in range(n):
    for i in range(n - 1):
        if a[i] > a[i + 1]:
            a[i], a[i + 1] = a[i + 1], a[i]
            swaps = swaps + 1
print(swaps)
''',
      samples=['5\n3 1 2 5 4', '3\n1 2 3'],
      hidden=[('1\n120', 'one yeti'), ('2\n2 1', 'one swap'), ('4\n4 3 2 1', 'exactly the wrong way round'), ('4\n7 7 7 7', 'all have the same height'), ('5\n5 1 2 3 4', 'the tallest must go to the back'), ('5\n2 3 4 5 1', 'the smallest must go to the front'),
              ('6\n3 1 3 1 3 1', 'some are equally tall'), ('12\n150 98 120 101 175 133 90 160 142 110 99 125', 'a school class')],
      bugs=[_READ + 'print(sum(1 for i in range(n-1) if a[i]>a[i+1]))', _READ + 'print(sum(1 for i in range(n) for j in range(i+1,n) if a[i]>=a[j]))', _READ + 'b=sorted(a)\nprint(sum(1 for x,y in zip(a,b) if x!=y))',
            _READ + 's=0\nfor i in range(n-1):\n    if a[i]>a[i+1]: a[i],a[i+1]=a[i+1],a[i]; s+=1\nprint(s)'])
def _(n, *a):
    inv = [(a[i], a[j]) for i in range(n) for j in range(i + 1, n) if a[i] > a[j]]
    if not inv:
        return 0, 'The line is already sorted, so nobody has to move.'
    show = ', '.join(f'{x} before {y}' for x, y in inv[:5])
    return len(inv), f'Each swap repairs one pair in the wrong order: {show}{" and so on" if len(inv) > 5 else ""}. That makes {pl(len(inv), "step")}.'
