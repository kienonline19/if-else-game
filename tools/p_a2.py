# World 1, Sprout Meadow (new levels a11-a20)
from core import prob, pl, par

I2 = 'a = int(input())\nb = int(input())\n'
I3 = 'a = int(input())\nb = int(input())\nc = int(input())\n'
I4 = 'a = int(input())\nb = int(input())\nc = int(input())\nd = int(input())\n'


@prob('a11', 'Treasure Quadrant', 'nested if',
      story='Two crossing roads split the meadow map into four parts. The roads are the x-axis and the y-axis.',
      task='Read the coordinates <var>x</var> and <var>y</var> of a treasure. Print its quadrant: <b>1</b> if x &gt; 0 and y &gt; 0, '
           '<b>2</b> if x &lt; 0 and y &gt; 0, <b>3</b> if x &lt; 0 and y &lt; 0, <b>4</b> if x &gt; 0 and y &lt; 0. '
           'If the treasure lies on a road (x or y is 0), print <b>AXIS</b>.',
      inp='Two lines: <var>x</var>, then <var>y</var>.', out='1, 2, 3, 4 or AXIS.', lim='−1000 ≤ x, y ≤ 1000',
      hints=['Check the roads first: <code>if x == 0 or y == 0:</code>. After that, neither number is 0.',
             ('An <code>if</code> inside another <code>if</code> keeps it tidy: first split by <var>x</var>, then by <var>y</var>.',
              'if x == 0 or y == 0:\n    print("AXIS")\nelif x > 0:\n    if y > 0:\n        print(1)\n    else:\n        print(4)\nelse:\n    ...')],
      code='x = int(input())\ny = int(input())\n',
      sol='''
x = int(input())
y = int(input())
if x == 0 or y == 0:
    print("AXIS")
elif x > 0:
    if y > 0:
        print(1)
    else:
        print(4)
else:
    if y > 0:
        print(2)
    else:
        print(3)
''',
      samples=['3 5', '-2 -7'],
      hidden=[('-4 6', 'left and up'), ('8 -1', 'right and down'), ('0 5', 'on the y-axis'), ('7 0', 'on the x-axis'),
              ('0 0', 'the crossroads'), ('-1 1', 'close to the center'), ('1 -1', 'close to the center again')],
      bugs=['x=int(input())\ny=int(input())\nif x>0 and y>0: print(1)\nelif x<0 and y>0: print(2)\nelif x<0 and y<0: print(3)\nelse: print(4)'])
def _(x, y):
    if x == 0 and y == 0:
        return 'AXIS', 'x = 0 and y = 0: the treasure is right at the crossroads, on both roads: AXIS.'
    if x == 0:
        return 'AXIS', 'x = 0, so the treasure lies on the y-axis road: AXIS.'
    if y == 0:
        return 'AXIS', 'y = 0, so the treasure lies on the x-axis road: AXIS.'
    q = 1 if x > 0 and y > 0 else 2 if x < 0 < y else 3 if x < 0 else 4
    sx = 'positive' if x > 0 else 'negative'
    sy = 'positive' if y > 0 else 'negative'
    return q, f'x = {x} is {sx} and y = {y} is {sy}: quadrant {q}.'


@prob('a12', 'Garden Bed', 'or · and',
      story='A rectangular garden bed has corners at (0, 0) and (<var>W</var>, <var>H</var>). Where did the seed land?',
      task='Read <var>W</var> and <var>H</var>, then a seed’s position <var>x</var> and <var>y</var>. Print <b>INSIDE</b> if the seed is '
           'strictly inside the bed, <b>BORDER</b> if it is exactly on its edge, and <b>OUTSIDE</b> otherwise.',
      inp='Four lines: <var>W</var>, <var>H</var>, <var>x</var>, <var>y</var>.', out='INSIDE, BORDER or OUTSIDE.',
      lim='1 ≤ W, H ≤ 100, −100 ≤ x, y ≤ 200',
      hints=['Check OUTSIDE first: the seed is out if <code>x &lt; 0 or x &gt; W or y &lt; 0 or y &gt; H</code>.',
             ('If it is not outside, it is on the border when <var>x</var> is 0 or W, or <var>y</var> is 0 or H.',
              'if x < 0 or x > W or y < 0 or y > H:\n    print("OUTSIDE")\nelif x == 0 or ...:\n    print("BORDER")\nelse:\n    print("INSIDE")')],
      code='W = int(input())\nH = int(input())\nx = int(input())\ny = int(input())\n',
      sol='''
W = int(input())
H = int(input())
x = int(input())
y = int(input())
if x < 0 or x > W or y < 0 or y > H:
    print("OUTSIDE")
elif x == 0 or x == W or y == 0 or y == H:
    print("BORDER")
else:
    print("INSIDE")
''',
      samples=['10 6 3 2', '10 6 10 4'],
      hidden=[('10 6 11 4', 'just right of the bed'), ('10 6 0 0', 'a corner'), ('10 6 5 6', 'the top edge'), ('10 6 -1 3', 'left of the bed'),
              ('10 6 5 7', 'just above the bed'), ('4 4 2 2', 'the center'), ('10 6 12 -3', 'far away'), ('10 6 0 8', 'in line with the left edge, but too high'),
              ('10 6 0 3', 'the left edge'),
              ('10 6 5 0', 'the bottom edge'),
              ('10 6 4 -2', 'below the bed')],
      bugs=['W=int(input())\nH=int(input())\nx=int(input())\ny=int(input())\nif 0<x<W and 0<y<H: print("INSIDE")\n'
            'elif x==0 or x==W or y==0 or y==H: print("BORDER")\nelse: print("OUTSIDE")',
            'W=int(input())\nH=int(input())\nx=int(input())\ny=int(input())\nif x<0 or x>W or y>H: print("OUTSIDE")\nelif x==0 or x==W or y==0 or y==H: print("BORDER")\nelse: print("INSIDE")',
            'W=int(input())\nH=int(input())\nx=int(input())\ny=int(input())\nif x<0 or x>W or y<0 or y>H: print("OUTSIDE")\nelif x==W or y==H or x==y==0: print("BORDER")\nelse: print("INSIDE")'])
def _(W, H, x, y):
    if x < 0:
        return 'OUTSIDE', f'x = {x} is less than 0, so the seed is left of the bed: OUTSIDE.'
    if x > W:
        return 'OUTSIDE', f'x = {x} is more than W = {W}, so the seed is right of the bed: OUTSIDE.'
    if y < 0:
        return 'OUTSIDE', f'y = {y} is less than 0, so the seed is below the bed: OUTSIDE.'
    if y > H:
        return 'OUTSIDE', f'y = {y} is more than H = {H}, so the seed is above the bed: OUTSIDE.'
    edges = [s for ok, s in ((x == 0, 'x = 0 (left edge)'), (x == W, f'x = {W} (right edge)'),
                             (y == 0, 'y = 0 (bottom edge)'), (y == H, f'y = {H} (top edge)')) if ok]
    if edges:
        return 'BORDER', f'The seed is not outside, and {" and ".join(edges)}: BORDER.'
    return 'INSIDE', f'0 < {x} < {W} and 0 < {y} < {H}, so the seed is strictly inside: INSIDE.'


@prob('a13', 'Report Card', 'min() and sums',
      story='At Meadow School the robot teacher hands out report cards. Its rules are strict!',
      task='Read three test scores. Print <b>HONORS</b> if every score is at least 90. Otherwise print <b>PASS</b> if the total is at least 150 '
           'and no score is below 30. In every other case print <b>FAIL</b>. '
           'Wrong answers cost points, so a score can be below 0.',
      inp='Three lines with one score each.', out='HONORS, PASS or FAIL.', lim='−100 ≤ each score ≤ 100',
      hints=['<code>min(a, b, c)</code> is the lowest score. If even the lowest is at least 90, every score is!',
             ('Check HONORS first, because an honors student would also pass.',
              'total = a + b + c\nlow = min(a, b, c)\nif low >= 90:\n    print("HONORS")\nelif ... and ...:\n    print("PASS")\nelse:\n    print("FAIL")')],
      code=I3,
      sol='''
a = int(input())
b = int(input())
c = int(input())
total = a + b + c
low = min(a, b, c)
if low >= 90:
    print("HONORS")
elif total >= 150 and low >= 30:
    print("PASS")
else:
    print("FAIL")
''',
      samples=['70 60 50', '95 92 90'],
      hidden=[('100 100 20', 'one very low score'), ('50 50 50', 'total exactly 150'), ('50 50 49', 'total 149'),
              ('30 60 60', 'lowest exactly 30'), ('90 90 89', 'almost honors'), ('29 100 100', 'lowest 29'), ('90 90 90', 'exactly 90s'),
              ('0 100 100', 'a score of 0'), ('100 -10 100', 'a negative score'), ('0 0 0', 'only zeros'), ('-95 -90 -100', 'all negative')],
      bugs=['a=int(input())\nb=int(input())\nc=int(input())\nif min(a,b,c)>90: print("HONORS")\nelif a+b+c>=150 and min(a,b,c)>=30: print("PASS")\nelse: print("FAIL")',
            'a=int(input())\nb=int(input())\nc=int(input())\nif min(a,b,c)>=90: print("HONORS")\nelif a+b+c>=150: print("PASS")\nelse: print("FAIL")',
            'a=abs(int(input()))\nb=abs(int(input()))\nc=abs(int(input()))\nif min(a,b,c)>=90: print("HONORS")\nelif a+b+c>=150 and min(a,b,c)>=30: print("PASS")\nelse: print("FAIL")'])
def _(a, b, c):
    t, lo = a + b + c, min(a, b, c)
    if lo >= 90:
        return 'HONORS', f'The lowest score is {lo}, so every score is at least 90: HONORS.'
    if lo < 30:
        return 'FAIL', f'One score, {lo}, is below 30. That is a FAIL' + (f', even though the total is {t}.' if t >= 150 else '.')
    if t < 150:
        return 'FAIL', f'Not honors (a score is below 90), and the total {a} + {b} + {c} = {t} is less than 150: FAIL.'
    return 'PASS', f'Not honors (a score is below 90), but the total {a} + {b} + {c} = {t} is at least 150 and no score is below 30: PASS.'


@prob('a14', 'Lucky Dice', 'max() − min()',
      story='The magic dice of the meadow show numbers from −6 to 6. Three of them can make a TRIPLE, a PAIR or a STRAIGHT.',
      task='Read the values of three dice. Print <b>TRIPLE</b> if all three are equal, <b>PAIR</b> if exactly two are equal, '
           '<b>STRAIGHT</b> if they are three numbers in a row in any order (like 3, 5, 4), and <b>NOTHING</b> otherwise.',
      inp='Three lines with one value each.', out='TRIPLE, PAIR, STRAIGHT or NOTHING.', lim='−6 ≤ each value ≤ 6',
      hints=['Three different numbers are in a row exactly when the biggest minus the smallest is 2.',
             ('After the TRIPLE and PAIR checks, the three numbers are all different.',
              'if a == b == c:\n    print("TRIPLE")\nelif a == b or b == c or a == c:\n    print("PAIR")\nelif max(a, b, c) - min(a, b, c) == 2:\n    ...')],
      code=I3,
      sol='''
a = int(input())
b = int(input())
c = int(input())
if a == b == c:
    print("TRIPLE")
elif a == b or b == c or a == c:
    print("PAIR")
elif max(a, b, c) - min(a, b, c) == 2:
    print("STRAIGHT")
else:
    print("NOTHING")
''',
      samples=['4 4 4', '2 6 2'],
      hidden=[('3 5 4', 'a shuffled straight'), ('6 4 5', 'a high straight'), ('1 2 3', 'a low straight'), ('1 3 5', 'gaps of two'),
              ('6 1 2', 'not in a row'), ('5 5 6', 'a pair and a neighbour'), ('1 6 1', 'a pair far apart'), ('2 4 6', 'even numbers'),
              ('0 -1 1', 'a straight around 0'), ('-5 -4 -6', 'a negative straight'), ('-3 3 -3', 'a negative pair'),
              ('2 -3 4', 'in a row only without the minus'), ('0 0 0', 'three zeros')],
      bugs=['a=int(input())\nb=int(input())\nc=int(input())\nif a==b==c: print("TRIPLE")\nelif a==b or b==c or a==c: print("PAIR")\n'
            'elif b-a==1 and c-b==1: print("STRAIGHT")\nelse: print("NOTHING")',
            'a=abs(int(input()))\nb=abs(int(input()))\nc=abs(int(input()))\nif a==b==c: print("TRIPLE")\nelif a==b or b==c or a==c: print("PAIR")\nelif max(a,b,c)-min(a,b,c)==2: print("STRAIGHT")\nelse: print("NOTHING")'])
def _(a, b, c):
    if a == b == c:
        return 'TRIPLE', f'All three dice show {a}: TRIPLE.'
    if a == b or b == c or a == c:
        v = a if a in (b, c) else b
        return 'PAIR', f'Two dice show {v} and the third one is different: PAIR.'
    lo, mid, hi = sorted((a, b, c))
    if hi - lo == 2:
        return 'STRAIGHT', f'All different, and sorted they are {lo}, {mid}, {hi}: three numbers in a row. STRAIGHT!'
    return 'NOTHING', f'All different, but sorted they are {lo}, {mid}, {hi}, not three in a row ({hi} − {par(lo)} = {hi - lo}, not 2): NOTHING.'


@prob('a15', 'Gift Box', 'two ways to fit',
      story='Bit wants to hide a rectangular gift in a box. The gift may be turned around, but it must lie flat.',
      task='The gift is <var>a</var> × <var>b</var> and the box is <var>c</var> × <var>d</var>. The gift fits if both of its sides are '
           '<b>strictly smaller</b> than the box’s sides, either as it is (a with c, b with d) or turned (a with d, b with c). '
           'Print <b>YES</b> or <b>NO</b>.',
      inp='Four lines: <var>a</var>, <var>b</var>, <var>c</var>, <var>d</var>.', out='YES or NO.', lim='1 ≤ a, b, c, d ≤ 100',
      hints=['There are only two ways to put the gift in. Check each way with <code>and</code>, and join the two ways with <code>or</code>.',
             ('Give each way its own True/False variable:',
              'straight = a < c and b < d\nturned = ...   # the gift turned around\nif straight or turned:\n    print("YES")\nelse:\n    print("NO")')],
      code=I4,
      sol='''
a = int(input())
b = int(input())
c = int(input())
d = int(input())
if (a < c and b < d) or (a < d and b < c):
    print("YES")
else:
    print("NO")
''',
      samples=['6 2 3 7', '4 4 3 9'],
      hidden=[('2 3 4 5', 'fits as it is'), ('5 5 5 6', 'equal sides do not fit'), ('1 9 10 2', 'fits when turned'),
              ('3 8 9 4', 'fits when turned again'), ('7 1 6 8', 'only the turn works'), ('10 10 9 20', 'too wide'), ('2 9 8 8', 'too long both ways')],
      bugs=['a=int(input())\nb=int(input())\nc=int(input())\nd=int(input())\nprint("YES" if a<c and b<d else "NO")',
            'a=int(input())\nb=int(input())\nc=int(input())\nd=int(input())\nprint("YES" if (a<=c and b<=d) or (a<=d and b<=c) else "NO")'])
def _(a, b, c, d):
    def fail(x, y, u, v):
        return f'{x} is not less than {u}' if x >= u else f'{y} is not less than {v}'
    if a < c and b < d:
        return 'YES', f'As it is: {a} < {c} and {b} < {d}. The gift fits!'
    if a < d and b < c:
        return 'YES', f'As it is, {fail(a, b, c, d)}. But turned: {a} < {d} and {b} < {c}. The gift fits!'
    return 'NO', f'As it is, {fail(a, b, c, d)}. Turned, {fail(a, b, d, c)}. It does not fit either way: NO.'


@prob('a16', 'Chessboard Colors', 'even and odd',
      story='The squirrels play on a giant chessboard that never ends. Its square (1, 1) is black.',
      task='Every column and every row has a number. Left of column 1 come the columns 0, −1, −2 and so on, and the same goes for the rows. '
           'Neighbouring squares always have different colors. Read the column <var>c</var> and the row <var>r</var> of a square and print its color: '
           '<b>BLACK</b> or <b>WHITE</b>.',
      inp='Two lines: <var>c</var>, then <var>r</var>.', out='BLACK or WHITE.', lim='−100 ≤ c, r ≤ 100',
      hints=['One step left, right, up or down flips the color. What happens to <code>c + r</code> after one step?',
             ('<code>c + r</code> is even on (1, 1). Every square with an even sum has the same color.',
              'if (c + r) % 2 == 0:\n    print(...)\nelse:\n    print(...)')],
      code='c = int(input())\nr = int(input())\n',
      sol='''
c = int(input())
r = int(input())
if (c + r) % 2 == 0:
    print("BLACK")
else:
    print("WHITE")
''',
      samples=['1 1', '2 1'],
      hidden=[('8 8', 'even and even'), ('1 8', 'far up'), ('8 1', 'far to the right'), ('4 5', 'even and odd'), ('3 5', 'odd and odd'),
              ('5 2', 'odd and even'), ('0 0', 'column 0 and row 0'), ('-3 2', 'left of column 0'), ('-5 -7', 'two negative numbers'),
              ('0 -1', 'below row 0')],
      bugs=['c=int(input())\nr=int(input())\nprint("BLACK" if c%2==1 else "WHITE")',
            'c=int(input())\nr=int(input())\nfrom math import fmod\nprint("WHITE" if fmod(c+r,2)==1 else "BLACK")'])
def _(c, r):
    s = c + r
    if s % 2 == 0:
        return 'BLACK', f'{c} + {par(r)} = {s} is even, like 1 + 1 = 2 for the black square (1, 1): BLACK.'
    return 'WHITE', f'{c} + {par(r)} = {s} is odd, unlike 1 + 1 = 2 for the black square (1, 1): WHITE.'


@prob('a17', 'Line Up!', 'min() · max()',
      story='Three ducklings must waddle in a line, from the smallest number to the biggest.',
      task='Read three numbers and print them on one line from smallest to largest, separated by spaces.',
      inp='Three lines with one number each.', out='The three numbers in order, like 1 2 3.', lim='−1000 ≤ each number ≤ 1000',
      hints=['<code>min(a, b, c)</code> is the smallest and <code>max(a, b, c)</code> is the largest. Which one is left over?',
             ('The middle one is the total minus the smallest and the largest.',
              'lo = min(a, b, c)\nhi = max(a, b, c)\nmid = ...   # what is left over?\nprint(lo, mid, hi)')],
      code=I3,
      sol='''
a = int(input())
b = int(input())
c = int(input())
lo = min(a, b, c)
hi = max(a, b, c)
mid = a + b + c - lo - hi
print(lo, mid, hi)
''',
      samples=['3 1 2', '5 5 1'],
      hidden=[('1 2 3', 'already in order'), ('3 2 1', 'backwards'), ('2 3 1', 'mixed up'), ('7 7 7', 'all the same'),
              ('-1 10 -5', 'negative numbers'), ('4 9 4', 'two equal'), ('0 -2 9', 'with a zero'), ('-3 -8 -1', 'all negative'),
              ('5 0 -5', 'zero in the middle'), ('4 -4 0', 'zero at the end')],
      bugs=['a=int(input())\nb=int(input())\nc=int(input())\nprint(min(a,b,c), b, max(a,b,c))'])
def _(a, b, c):
    lo, hi = min(a, b, c), max(a, b, c)
    mid = a + b + c - lo - hi
    return [lo, mid, hi], f'The smallest is {lo}, the largest is {hi}, and the one left over is {mid}: {lo} {mid} {hi}.'


@prob('a18', 'Snail Taxi', 'two steps',
      story='The meadow taxi is a very fast snail, and its price list is painted on its shell.',
      task='A ride costs <b>3</b> coins for the first 2 km, plus <b>2</b> coins for every km after that. At night (hour 22 or later, '
           'or before hour 6) the whole fare is doubled. Read the distance <var>km</var> and the <var>hour</var>, and print the fare.',
      inp='Two lines: <var>km</var>, then <var>hour</var>.', out='One integer: the fare.', lim='0 ≤ km ≤ 100, 0 ≤ hour ≤ 23',
      hints=['Work in two steps: first find the day fare, then double it if it is night.',
             'For 5 km you pay 3 coins for the first 2 km and 2 × 3 = 6 coins for the other 3 km.',
             ('Night time means <code>hour &gt;= 22 or hour &lt; 6</code>.',
              'if km <= 2:\n    fare = 3\nelse:\n    fare = 3 + 2 * (km - 2)\nif ...:   # night time?\n    fare = fare * 2\nprint(fare)')],
      code='km = int(input())\nhour = int(input())\n',
      sol='''
km = int(input())
hour = int(input())
if km <= 2:
    fare = 3
else:
    fare = 3 + 2 * (km - 2)
if hour >= 22 or hour < 6:
    fare = fare * 2
print(fare)
''',
      samples=['5 14', '1 23'],
      hidden=[('2 12', 'exactly 2 km'), ('3 6', 'hour 6 is daytime'), ('3 5', 'hour 5 is night'), ('10 22', 'hour 22 is night'),
              ('10 21', 'hour 21 is daytime'), ('1 0', 'midnight'), ('20 13', 'a long ride'), ('0 12', 'in and out again'),
              ('0 3', 'in and out again, at night')],
      bugs=['km=int(input())\nhour=int(input())\nfare=3+2*(km-2)\nif hour>=22 or hour<6: fare*=2\nprint(fare)',
            'km=int(input())\nhour=int(input())\nfare=3 if km<=2 else 3+2*(km-2)\nif hour>22 or hour<=6: fare*=2\nprint(fare)'])
def _(km, hour):
    if km <= 2:
        fare, s = 3, f'{km} km is within the first 2 km: 3 coins.'
    else:
        fare = 3 + 2 * (km - 2)
        s = f'{km} km is {km - 2} km more than 2: 3 + 2 × {km - 2} = {fare} coins.'
    if hour >= 22 or hour < 6:
        return fare * 2, s + f' Hour {hour} is night, so it doubles: {fare * 2}.'
    return fare, s + f' Hour {hour} is daytime, so it stays {fare}.'


@prob('a19', 'Fake Coin', 'logic',
      story='A sneaky crow may have swapped one of three gold coins for a fake. Fake coins are lighter!',
      task='Read the weights of coins 1, 2 and 3. At most one coin is fake, and a fake coin is lighter than a real one. '
           'Print the number of the fake coin, or <b>NONE</b> if all three weigh the same.',
      inp='Three lines: the weights of coins 1, 2 and 3.', out='1, 2, 3 or NONE.', lim='1 ≤ each weight ≤ 100',
      hints=['Only one coin can be fake. So if two coins weigh the same, both of them are real!',
             ('If coins 1 and 2 weigh the same, the fake one (if there is one) must be coin 3.',
              'if a == b == c:\n    print("NONE")\nelif a == b:\n    print(3)\nelif ...:\n    ...')],
      code=I3,
      sol='''
a = int(input())
b = int(input())
c = int(input())
if a == b == c:
    print("NONE")
elif a == b:
    print(3)
elif a == c:
    print(2)
else:
    print(1)
''',
      samples=['10 10 10', '10 8 10'],
      hidden=[('7 9 9', 'coin 1 is light'), ('5 5 4', 'coin 3 is light'), ('50 49 50', 'coin 2 is just a bit lighter'),
              ('1 2 2', 'a very light coin 1'), ('100 100 99', 'heavy coins'), ('3 3 3', 'no crow today')],
      bugs=['a=int(input())\nb=int(input())\nc=int(input())\nif a==b==c: print("NONE")\nelif a==b: print(3)\nelif b==c: print(1)\nelse: print(1)'])
def _(a, b, c):
    if a == b == c:
        return 'NONE', f'All three coins weigh {a}, so none of them is fake.'
    w = [a, b, c]
    f = w.index(min(w)) + 1
    o = [i for i in (1, 2, 3) if i != f]
    return f, f'Coins {o[0]} and {o[1]} both weigh {w[o[0] - 1]}, so they are real. Coin {f} weighs only {w[f - 1]}: it is the fake.'


@prob('a20', 'Pizza Fractions', 'compare without decimals',
      story='Ann and Ben have two pizzas of the same size. Ann eats a/b of hers and Ben eats c/d of his.',
      task='Read <var>a</var>, <var>b</var>, <var>c</var>, <var>d</var>. Print <b>ANN</b> if Ann ate more pizza, <b>BEN</b> if Ben ate more, '
           'or <b>SAME</b> if they ate the same amount.',
      inp='Four lines: <var>a</var>, <var>b</var>, <var>c</var>, <var>d</var>.', out='ANN, BEN or SAME.',
      lim='0 ≤ a ≤ b, 0 ≤ c ≤ d, 1 ≤ b, d ≤ 100',
      hints=['Cut both pizzas into <var>b</var> × <var>d</var> equal slices. Then Ann eats <code>a * d</code> slices and Ben eats <code>c * b</code> slices.',
             ('Now just compare two whole numbers!', 'ann = a * d\nben = c * b\nif ann > ben:\n    print("ANN")\nelif ...')],
      code=I4,
      sol='''
a = int(input())
b = int(input())
c = int(input())
d = int(input())
ann = a * d
ben = c * b
if ann > ben:
    print("ANN")
elif ben > ann:
    print("BEN")
else:
    print("SAME")
''',
      samples=['1 2 1 3', '2 4 1 2'],
      hidden=[('3 8 1 2', 'Ben ate more'), ('2 3 3 4', 'a close call'), ('5 6 4 5', 'a very close call'), ('3 9 1 3', 'a third each'),
              ('1 1 7 8', 'a whole pizza'), ('1 100 1 99', 'tiny pieces'), ('50 100 1 2', 'half each'), ('0 5 1 9', 'Ann ate nothing'),
              ('1 4 0 2', 'Ben ate nothing'), ('0 3 0 7', 'nobody was hungry')],
      bugs=['a=int(input())\nb=int(input())\nc=int(input())\nd=int(input())\nif a>c: print("ANN")\nelif c>a: print("BEN")\nelse: print("SAME")',
            'a=int(input())\nb=int(input())\nc=int(input())\nd=int(input())\nif a*b>c*d: print("ANN")\nelif c*d>a*b: print("BEN")\nelse: print("SAME")'])
def _(a, b, c, d):
    n, A, B = b * d, a * d, c * b
    s = f'Cut both pizzas into {b} × {d} = {n} slices: {a}/{b} = {A}/{n} and {c}/{d} = {B}/{n}.'
    if A > B:
        return 'ANN', s + f' {A} slices beat {B}: ANN.'
    if B > A:
        return 'BEN', s + f' {B} slices beat {A}: BEN.'
    return 'SAME', s + ' The same number of slices: SAME.'
