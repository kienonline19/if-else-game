# World 5, Logic Castle (new levels e11-e20)
from fractions import Fraction
from math import isqrt
from core import prob, par, pl


@prob('e11', 'Dice Ways', 'count the cases',
      story='Bit rolls a red die and a blue die, each showing 1 to 6. Red 1 with blue 2 is a different way from red 2 with blue 1.',
      task='Read a number <var>s</var>. Print how many ways the two dice can show a total of exactly <var>s</var>.',
      inp='One integer <var>s</var>.', out='One integer.', lim='−15 ≤ s ≤ 15',
      hints=['You could try every red value 1 to 6 with every blue value 1 to 6 and count the pairs that add up to <var>s</var>. That is only 36 pairs!',
             'Or spot the pattern: totals 2 to 7 can be made in 1, 2, 3, 4, 5, 6 ways, and then it goes back down to 1 way for 12.',
             ('Two loops, one inside the other:', 'ways = 0\nfor red in range(1, 7):\n    for blue in range(1, 7):\n        if ...:\n            ways = ways + 1\nprint(ways)')],
      code='s = int(input())\n',
      sol='''
s = int(input())
if 2 <= s <= 7:
    print(s - 1)
elif 8 <= s <= 12:
    print(13 - s)
else:
    print(0)
''',
      samples=['3', '7'],
      hidden=[('2', 'double ones'), ('12', 'double sixes'), ('1', 'too small'), ('13', 'too big'), ('6', 'six'), ('9', 'nine'), ('0', 'zero'),
              ('-7', 'a negative total')],
      bugs=['s=int(input())\nprint(s-1)', 's=int(input())\nprint(min(s-1, 13-s))', 's=abs(int(input()))\nprint(max(0, 6-abs(s-7)))'])
def _(s):
    pairs = [(r, s - r) for r in range(1, 7) if 1 <= s - r <= 6]
    if not pairs:
        return 0, f'Two dice always show a total from 2 to 12, so {s} is impossible: 0 ways.'
    shown = ', '.join(f'{r}+{b}' for r, b in pairs)
    return len(pairs), f'Red + blue: {shown}. That is {pl(len(pairs), "way")}.'


@prob('e12', 'Socks in the Dark', 'the worst case',
      story='The castle wardrobe is pitch dark. Its drawer holds lots of socks in <var>k</var> different colors. Bit needs <var>n</var> socks of the same color, but can’t see a thing!',
      task='Read <var>k</var> and <var>n</var>. Print the smallest number of socks Bit must pull out to be <b>sure</b> to have <var>n</var> socks of one color.',
      inp='Two lines: <var>k</var>, then <var>n</var>.', out='One integer.', lim='1 ≤ k, n ≤ 1000',
      hints=['Think about the unluckiest draw. How many socks can Bit pull out and still NOT have <var>n</var> of one color?',
             ('At worst Bit gets <code>n - 1</code> socks of every color. Then the very next sock must complete a set.', 'worst = k * (n - 1)\nprint(...)')],
      code='k = int(input())\nn = int(input())\n',
      sol='''
k = int(input())
n = int(input())
print(k * (n - 1) + 1)
''',
      samples=['3 2', '2 3'],
      hidden=[('1 5', 'only one color'), ('5 1', 'any sock will do'), ('1000 1000', 'a giant drawer'), ('10 2', 'ten colors, a pair'),
              ('4 3', 'four colors, three of a kind')],
      bugs=['k=int(input())\nn=int(input())\nprint(k*n)', 'k=int(input())\nn=int(input())\nprint(k+1)'])
def _(k, n):
    if n == 1:
        return 1, 'Any single sock already makes a set of 1: 1 sock.'
    if k == 1:
        return n, f'There is only one color, so the first {n} socks always match: {n}.'
    w = k * (n - 1)
    return w + 1, f'At worst Bit gets {n - 1} of each of the {k} colors: {k} × {n - 1} = {w} socks and still no set. Sock number {w + 1} must complete one.'


XYZ = 'x=int(input())\ny=int(input())\nz=int(input())\nt1=int(input())\nt2=int(input())\nt3=int(input())\nwalk=abs(x-y)*t1\n'


@prob('e13', 'Stairs or Elevator?', 'compare two plans',
      story='Bit is on floor <var>x</var> of the castle tower and wants to get to floor <var>y</var>. The elevator waits on floor <var>z</var> with its doors closed. (The floors below 0 are in the cellar.)',
      task='Walking takes <var>t1</var> seconds per floor. The elevator travels one floor in <var>t2</var> seconds, and opening or closing its doors takes <var>t3</var> seconds. '
           'To use it, the elevator rides to floor x, opens, closes, rides to floor y and opens again. Print <b>ELEVATOR</b> if that is not slower than walking, otherwise <b>STAIRS</b>.',
      inp='Six lines: <var>x</var>, <var>y</var>, <var>z</var>, <var>t1</var>, <var>t2</var>, <var>t3</var>.', out='ELEVATOR or STAIRS.',
      lim='−10 ≤ x, y, z ≤ 1000, x ≠ y, 1 ≤ t1, t2, t3 ≤ 1000',
      hints=['Walking time: <code>abs(x - y) * t1</code>.',
             'Elevator time: it first rides from z to x, then from x to y, and the doors move 3 times (open, close, open).',
             ('Compare the two times. A tie goes to the elevator!',
              'walk = abs(x - y) * t1\nlift = (abs(z - x) + abs(x - y)) * t2 + ...\nif lift <= walk:\n    print("ELEVATOR")\nelse:\n    print("STAIRS")')],
      code='x = int(input())\ny = int(input())\nz = int(input())\nt1 = int(input())\nt2 = int(input())\nt3 = int(input())\n',
      sol='''
x = int(input())
y = int(input())
z = int(input())
t1 = int(input())
t2 = int(input())
t3 = int(input())
walk = abs(x - y) * t1
lift = (abs(z - x) + abs(x - y)) * t2 + 3 * t3
if lift <= walk:
    print("ELEVATOR")
else:
    print("STAIRS")
''',
      samples=['5 1 4 4 2 1', '1 6 6 2 1 1'],
      hidden=[('1 3 1 5 2 2', 'a tie'), ('4 1 7 4 1 2', 'another tie'), ('10 1 10 1 1 1', 'a fast walker'), ('1 1000 1000 10 1 100', 'a very tall tower'),
              ('3 2 3 5 4 1', 'just one floor'), ('2 4 2 3 2 1', 'the doors make the difference'), ('-3 2 -10 4 1 1', 'up from the cellar'),
              ('0 -2 5 3 1 1', 'down to the cellar'), ('-1 -4 0 4 2 1', 'two cellar floors')],
      bugs=[XYZ + 'lift=abs(x-y)*t2+3*t3\nprint("ELEVATOR" if lift<=walk else "STAIRS")',
            XYZ + 'lift=(abs(z-x)+abs(x-y))*t2+3*t3\nprint("ELEVATOR" if lift<walk else "STAIRS")',
            XYZ + 'lift=(abs(z-x)+abs(x-y))*t2+2*t3\nprint("ELEVATOR" if lift<=walk else "STAIRS")',
            'x=abs(int(input()))\ny=abs(int(input()))\nz=abs(int(input()))\nt1=int(input())\nt2=int(input())\nt3=int(input())\nprint("ELEVATOR" if (abs(z-x)+abs(x-y))*t2+3*t3<=abs(x-y)*t1 else "STAIRS")'])
def _(x, y, z, t1, t2, t3):
    walk = abs(x - y) * t1
    lift = (abs(z - x) + abs(x - y)) * t2 + 3 * t3
    s = f'Walking: {abs(x - y)} × {t1} = {walk} s. Elevator: ({abs(z - x)} + {abs(x - y)}) × {t2} + 3 × {t3} = {lift} s.'
    if lift < walk:
        return 'ELEVATOR', s + ' The elevator is faster: ELEVATOR.'
    if lift == walk:
        return 'ELEVATOR', s + ' A tie, and a tie goes to the elevator: ELEVATOR.'
    return 'STAIRS', s + ' Walking is faster: STAIRS.'


@prob('e14', 'Robot Homecoming', 'abs() on two axes',
      story='The castle cleaning robot went <var>n</var> steps north, <var>s</var> steps south, <var>e</var> steps east and <var>w</var> steps west, in some order. Now it wants to go back to where it started.',
      task='Read <var>n</var>, <var>s</var>, <var>e</var>, <var>w</var>. If the robot is already home, print <b>HOME</b>. Otherwise print the smallest number of steps (north, south, east or west) it needs to get back.',
      inp='Four lines: <var>n</var>, <var>s</var>, <var>e</var>, <var>w</var>.', out='HOME, or one integer.', lim='0 ≤ n, s, e, w ≤ 10⁹',
      hints=['North and south cancel out, and so do east and west. The robot ends up <code>n - s</code> steps north and <code>e - w</code> steps east (a negative number means the other way).',
             ('It must undo both parts. Use <code>abs()</code>, because a negative number of steps makes no sense.',
              'ns = abs(n - s)\new = abs(e - w)\nif ns + ew == 0:\n    print("HOME")\nelse:\n    print(...)')],
      code='n = int(input())\ns = int(input())\ne = int(input())\nw = int(input())\n',
      sol='''
n = int(input())
s = int(input())
e = int(input())
w = int(input())
ns = abs(n - s)
ew = abs(e - w)
if ns + ew == 0:
    print("HOME")
else:
    print(ns + ew)
''',
      samples=['5 2 3 3', '4 4 1 1'],
      hidden=[('0 0 0 0', 'never moved'), ('10 0 0 10', 'north and west'), ('1000000000 0 0 1000000000', 'a very long walk'),
              ('3 7 2 0', 'south and east'), ('0 1 0 0', 'one step south')],
      bugs=['n=int(input())\ns=int(input())\ne=int(input())\nw=int(input())\nd=abs(n-s+e-w)\nprint("HOME" if d==0 else d)',
            'n=int(input())\ns=int(input())\ne=int(input())\nw=int(input())\nprint(n+s+e+w)'])
def _(n, s, e, w):
    a, b = n - s, e - w
    if a == 0 and b == 0:
        return 'HOME', f'North and south cancel out ({n} − {s} = 0), and so do east and west ({e} − {w} = 0): HOME.'
    parts = []
    if a:
        parts.append(f'{pl(abs(a), "step")} {"north" if a > 0 else "south"}')
    if b:
        parts.append(f'{pl(abs(b), "step")} {"east" if b > 0 else "west"}')
    t = abs(a) + abs(b)
    return t, f'North minus south: {n} − {s} = {a}. East minus west: {e} − {w} = {b}. The robot is {" and ".join(parts)} from home: {pl(t, "step")} back.'


@prob('e15', 'Even Pairs', 'count by parity',
      story='The castle wizard writes the numbers 1 to <var>n</var> on cards. Bit picks two different cards, and the wizard smiles if their sum is even.',
      task='Read <var>n</var>. Print how many pairs of two different cards have an even sum. (The pair 1 and 3 is the same pair as 3 and 1.)',
      inp='One integer <var>n</var>.', out='One integer.', lim='0 ≤ n ≤ 10⁹',
      hints=['A sum is even when both numbers are even, or both are odd. A mixed pair gives an odd sum.',
             'From 1 to <var>n</var> there are <code>n // 2</code> even numbers and <code>(n + 1) // 2</code> odd ones.',
             ('From <var>k</var> cards you can make <code>k * (k - 1) // 2</code> different pairs.', 'ev = n // 2\nod = (n + 1) // 2\nprint(ev * (ev - 1) // 2 + ...)')],
      code='n = int(input())\n',
      sol='''
n = int(input())
ev = n // 2
od = (n + 1) // 2
print(ev * (ev - 1) // 2 + od * (od - 1) // 2)
''',
      samples=['4', '5'],
      hidden=[('1', 'one card'), ('2', 'two cards'), ('3', 'three cards'), ('10', 'ten cards'), ('1000000000', 'a billion cards'), ('0', 'no cards')],
      bugs=['n=int(input())\nprint(n*(n-1)//4)', 'n=int(input())\ne=n//2\no=(n+1)//2\nprint(e*(e-1) + o*(o-1))'])
def _(n):
    if n == 0:
        return 0, 'There are no cards, so there is no pair: 0.'
    if n == 1:
        return 0, 'With only one card there is no pair at all: 0.'
    e, o = n // 2, (n + 1) // 2
    pe, po = e * (e - 1) // 2, o * (o - 1) // 2
    return pe + po, f'There are {e} even and {o} odd cards. Even pairs: {e} × {e - 1} ÷ 2 = {pe}. Odd pairs: {o} × {o - 1} ÷ 2 = {po}. Total: {pe + po}.'


@prob('e16', 'Locker Mystery', 'divisor pairs',
      story='The castle school has <var>n</var> lockers, all closed. Student 1 flips every locker, student 2 flips every 2nd locker, student 3 every 3rd, and so on up to student <var>n</var>. Flipping opens a closed locker and closes an open one.',
      task='Read <var>n</var>. Print how many lockers are open at the end.',
      inp='One integer <var>n</var>.', out='One integer.', lim='0 ≤ n ≤ 10⁹',
      hints=['Locker 12 is flipped by students 1, 2, 3, 4, 6 and 12: once for every divisor of 12. It ends up open only if it is flipped an odd number of times.',
             'Divisors come in pairs: 12 = 1 × 12 = 2 × 6 = 3 × 4. But in 16 = 4 × 4 the 4 has no partner! Only square numbers have an odd number of divisors.',
             ('So count the square numbers 1, 4, 9, 16, … up to <var>n</var>.', 'k = 1\nwhile k * k <= n:\n    k = k + 1\nprint(...)')],
      code='n = int(input())\n',
      sol='''
n = int(input())
k = 1
while k * k <= n:
    k = k + 1
print(k - 1)
''',
      samples=['10', '16'],
      hidden=[('1', 'one locker'), ('3', 'three lockers'), ('4', 'four lockers'), ('100', 'a hundred lockers'), ('1000000000', 'a billion lockers'),
              ('99', 'just under a hundred'), ('0', 'no lockers')],
      bugs=['n=int(input())\nprint(n//2)', 'n=int(input())\nk=1\nwhile k*k<n:\n    k+=1\nprint(k-1)',
            'n=int(input())\nk=2\nwhile k*k<=n:\n    k+=1\nprint(k-1)'])
def _(n):
    if n == 0:
        return 0, 'There are no lockers, so none can be open: 0.'
    r = isqrt(n)
    shown = ', '.join(str(i * i) for i in range(1, r + 1)) if r <= 5 else f'1, 4, 9, …, {r * r}'
    verb = 'is' if r == 1 else 'are'
    return r, (f'Only the square-numbered lockers end up open: {shown}. There {verb} {pl(r, "square number")} up to {n}, '
               f'because {r} × {r} = {r * r} is not more than {n}, but {r + 1} × {r + 1} = {(r + 1) ** 2} is.')


@prob('e17', 'Palindrome Year', 'search with a loop',
      story='The castle throws a grand party in every palindrome year: a year that reads the same backwards, like 2112.',
      task='Read a four-digit year <var>y</var>. Print the next palindrome year after <var>y</var>.',
      inp='One integer <var>y</var>.', out='One integer.', lim='1000 ≤ y ≤ 9998',
      hints=['Try the years y + 1, y + 2, … one by one, and stop at the first palindrome.',
             'A four-digit year is a palindrome when its first digit equals its last digit <b>and</b> its second digit equals its third.',
             ('In code:', 'z = y + 1\nwhile not (z // 1000 == z % 10 and ...):\n    z = z + 1\nprint(z)')],
      code='y = int(input())\n',
      sol='''
y = int(input())
z = y + 1
while not (z // 1000 == z % 10 and z // 100 % 10 == z // 10 % 10):
    z = z + 1
print(z)
''',
      samples=['2024', '2002'],
      hidden=[('1000', 'the first four-digit year'), ('1990', 'the nineties'), ('2112', 'right after a party'), ('9988', 'the last party'),
              ('1221', 'another party year'), ('5554', 'very close')],
      bugs=['y=int(input())\nz=y\nwhile not (z//1000==z%10 and z//100%10==z//10%10):\n    z+=1\nprint(z)',
            'y=int(input())\nz=y+1\nwhile z//1000!=z%10:\n    z+=1\nprint(z)'])
def _(y):
    z = y + 1
    while str(z) != str(z)[::-1]:
        z += 1
    pre = f'{y} is a palindrome itself, but the party must come after it. ' if str(y) == str(y)[::-1] else ''
    return z, pre + f'Counting up from {y + 1}, the first year that reads the same backwards is {z}, {pl(z - y, "year")} later.'


@prob('e18', 'Magic Square', 'eight sums',
      story='A castle wall has a 3 × 3 grid of number tiles. Legend says the secret door opens only if the grid is a magic square.',
      task='Read the nine numbers of the grid, row by row. Print <b>YES</b> if every row, every column and both diagonals have the same sum. Otherwise print <b>NO</b>.',
      inp='Nine lines with one number each, row by row (the starter code shows the grid).', out='YES or NO.', lim='−100 ≤ each number ≤ 100',
      hints=['There are 8 lines to check: 3 rows, 3 columns and 2 diagonals. Work out the first row’s sum, then compare every other line with it.',
             ('Store the target sum, then check the lines a few at a time with <code>and</code>.',
              's = a + b + c\nok = d + e + f == s and g + h + i == s\nok = ok and a + d + g == s and ...\nok = ok and a + e + i == s and ...\nif ok:\n    print("YES")\nelse:\n    print("NO")')],
      code='# the grid is:\n#   a b c\n#   d e f\n#   g h i\na = int(input())\nb = int(input())\nc = int(input())\nd = int(input())\ne = int(input())\n'
           'f = int(input())\ng = int(input())\nh = int(input())\ni = int(input())\n',
      sol='''
a = int(input())
b = int(input())
c = int(input())
d = int(input())
e = int(input())
f = int(input())
g = int(input())
h = int(input())
i = int(input())
s = a + b + c
ok = d + e + f == s and g + h + i == s
ok = ok and a + d + g == s and b + e + h == s and c + f + i == s
ok = ok and a + e + i == s and c + e + g == s
if ok:
    print("YES")
else:
    print("NO")
''',
      samples=['2 7 6 9 5 1 4 3 8', '1 2 3 4 5 6 7 8 9'],
      hidden=[('5 5 5 5 5 5 5 5 5', 'all fives'), ('8 1 6 3 5 7 4 9 2', 'a famous magic square'), ('2 7 6 9 5 1 4 8 3', 'two tiles swapped'),
              ('1 1 1 1 1 1 2 2 2', 'the rows differ'), ('4 9 2 3 5 7 8 1 6', 'another magic square'), ('2 2 2 3 3 3 4 4 4', 'growing rows'),
              ('1 2 3 2 3 1 3 1 2', 'one diagonal is wrong'), ('1 2 3 1 2 3 1 2 3', 'rows and diagonals match, columns do not'),
              ('-3 2 1 4 0 -4 -1 -2 3', 'every line adds up to 0'), ('-8 -1 -6 -3 -5 -7 -4 -9 -2', 'all negative'),
              ('0 0 0 0 0 0 0 0 0', 'all zeros'), ('-2 7 6 9 5 1 4 3 8', 'one minus sign too many')],
      bugs=['a,b,c,d,e,f,g,h,i=[int(input()) for _ in range(9)]\ns=a+b+c\nprint("YES" if d+e+f==s and g+h+i==s and a+d+g==s and b+e+h==s and c+f+i==s else "NO")',
            'a,b,c,d,e,f,g,h,i=[int(input()) for _ in range(9)]\ns=a+b+c\nprint("YES" if d+e+f==s and g+h+i==s and a+e+i==s and c+e+g==s else "NO")',
            'a,b,c,d,e,f,g,h,i=[abs(int(input())) for _ in range(9)]\ns=a+b+c\nprint("YES" if d+e+f==s and g+h+i==s and a+d+g==s and b+e+h==s and c+f+i==s and a+e+i==s and c+e+g==s else "NO")'])
def _(a, b, c, d, e, f, g, h, i):
    lines = [('row 1', a + b + c), ('row 2', d + e + f), ('row 3', g + h + i), ('column 1', a + d + g), ('column 2', b + e + h),
             ('column 3', c + f + i), ('the diagonal from the top left', a + e + i), ('the diagonal from the top right', c + e + g)]
    s = lines[0][1]
    bad = [(nm, v) for nm, v in lines if v != s]
    if not bad:
        return 'YES', f'All 3 rows, 3 columns and 2 diagonals add up to {s}: a magic square. YES!'
    nm, v = bad[0]
    return 'NO', f'Row 1 adds up to {s}, but {nm} adds up to {v}: NO.'


@prob('e19', 'Sun Tzu’s Riddle', 'remainders together',
      story='An ancient riddle on the castle gate: “Count my soldiers in threes, and <var>a</var> are left over. In fives, <var>b</var> are left. In sevens, <var>c</var> are left. How many soldiers do I have?”',
      task='Read <var>a</var>, <var>b</var> and <var>c</var>. Print the smallest positive number that leaves remainder <var>a</var> when divided by 3, <var>b</var> when divided by 5, and <var>c</var> when divided by 7.',
      inp='Three lines: <var>a</var>, <var>b</var>, <var>c</var>.', out='One integer.', lim='0 ≤ a &lt; 3, 0 ≤ b &lt; 5, 0 ≤ c &lt; 7',
      hints=['The answer is never more than 3 × 5 × 7 = 105. So you can simply try 1, 2, 3, … until all three remainders are right!',
             ('Join the three checks with <code>and</code>:', 'x = 1\nwhile not (x % 3 == a and x % 5 == b and ...):\n    x = x + 1\nprint(x)')],
      code='a = int(input())\nb = int(input())\nc = int(input())\n',
      sol='''
a = int(input())
b = int(input())
c = int(input())
x = 1
while not (x % 3 == a and x % 5 == b and x % 7 == c):
    x = x + 1
print(x)
''',
      samples=['2 3 2', '1 1 1'],
      hidden=[('0 0 0', 'nobody left over'), ('2 4 6', 'one short every time'), ('1 0 0', 'a multiple of 35'), ('0 1 2', 'counting up'),
              ('2 0 5', 'a small army'), ('1 2 3', 'one, two, three')],
      bugs=['a=int(input())\nb=int(input())\nc=int(input())\nx=0\nwhile not (x%3==a and x%5==b and x%7==c):\n    x+=1\nprint(x)',
            'a=int(input())\nb=int(input())\nc=int(input())\nx=1\nwhile not (x%3==a or x%5==b or x%7==c):\n    x+=1\nprint(x)'])
def _(a, b, c):
    if a == b == c == 0:
        return 105, '0 does not count, because it is not positive. 105 = 3 × 5 × 7 is the smallest positive number that divides by 3, 5 and 7.'
    x = 1
    while not (x % 3 == a and x % 5 == b and x % 7 == c):
        x += 1
    return x, f'{x} % 3 = {a}, {x} % 5 = {b} and {x} % 7 = {c}, and no smaller positive number works for all three.'


@prob('e20', 'Crystal Ball', 'AP or GP?',
      story='The castle’s crystal ball shows three numbers. If they are an arithmetic or a geometric progression, it can foresee the next one.',
      task='Read three numbers. If they form an arithmetic progression, print its next term. Otherwise, if they form a geometric progression, print its next term (it is always whole). Otherwise print <b>NONE</b>. '
           '(Three numbers with a 0 among them do not count as a geometric progression.)',
      inp='Three lines: <var>a</var>, <var>b</var>, <var>c</var>.', out='One integer, or NONE.', lim='−10⁶ ≤ a, b, c ≤ 10⁶',
      hints=['AP check: <code>b - a == c - b</code>. Then the next term is <code>c + (c - b)</code>.',
             'GP check without fractions: <code>b * b == a * c</code>, just like in Star Trend. The ratio is c ÷ b, so the next term is c × c ÷ b. Check that <var>b</var> is not 0 first, because you cannot divide by 0.',
             ('Use <code>//</code> for the GP term so it prints as a whole number.',
              'if b - a == c - b:\n    print(c + (c - b))\nelif b != 0 and b * b == a * c:\n    print(...)\nelse:\n    print("NONE")')],
      code='a = int(input())\nb = int(input())\nc = int(input())\n',
      sol='''
a = int(input())
b = int(input())
c = int(input())
if b - a == c - b:
    print(c + (c - b))
elif b != 0 and b * b == a * c:
    print(c * c // b)
else:
    print("NONE")
''',
      samples=['2 5 8', '3 6 12'],
      hidden=[('7 7 7', 'both at once'), ('8 4 2', 'halving'), ('9 6 3', 'down to zero'), ('16 24 36', 'a ratio of 1.5'), ('1 2 4', 'doubling'),
              ('1 3 4', 'neither'), ('2 3 5', 'neither again'), ('4 2 0', 'below 0 next'), ('-3 0 3', 'through zero'), ('-7 -5 -3', 'a negative AP'),
              ('-2 4 -8', 'a negative ratio'), ('-1 -2 -4', 'a negative GP'), ('0 0 0', 'all zeros'), ('5 0 0', 'only zeros after the first'),
              ('0 0 4', 'zeros first')],
      bugs=['a=int(input())\nb=int(input())\nc=int(input())\nif b-a==c-b: print(c+(c-b))\nelif b%a==0 and c%b==0 and b//a==c//b: print(c*(c//b))\nelse: print("NONE")',
            'a=int(input())\nb=int(input())\nc=int(input())\nif b-a==c-b: print(c+(c-b))\nelif b*b==a*c: print(c*(b//a))\nelse: print("NONE")',
            'a=int(input())\nb=int(input())\nc=int(input())\nif b-a==c-b: print(c+(c-b))\nelif b*b==a*c: print(c*c//b)\nelse: print("NONE")',
            'a=int(input())\nb=int(input())\nc=int(input())\nif b-a==c-b: print(c+(c-b))\nelif b!=0 and b*b==a*c: print(abs(c*c//b))\nelse: print("NONE")'])
def _(a, b, c):
    if b - a == c - b:
        d = c - b
        return c + d, f'{b} − {par(a)} = {d} and {c} − {par(b)} = {d}: an AP with jump {d}. Next: {c} + {par(d)} = {c + d}.'
    not_ap = f'Not an AP ({b} − {par(a)} = {b - a}, but {c} − {par(b)} = {c - b})'
    if a * b * c == 0:
        return 'NONE', f'{not_ap}, and with a 0 among them they do not count as a GP: NONE.'
    if b * b == a * c:
        assert c * c % b == 0
        nx = c * c // b
        return nx, f'{not_ap}. But {b} × {par(b)} = {a} × {par(c)} = {b * b}: a GP with ratio {Fraction(c, b)}. Next: {c} × {par(c)} ÷ {par(b)} = {nx}.'
    return 'NONE', f'{not_ap}, and not a GP ({b} × {par(b)} = {b * b}, but {a} × {par(c)} = {a * c}): NONE.'
