# World 5, Logic Castle: mixed logic puzzles (new levels e1-e10)
from core import prob, pl, leap, days_in, MONTHS, par

XY = 'x1 = int(input())\ny1 = int(input())\nx2 = int(input())\ny2 = int(input())\n'
BXY = 'x1=int(input())\ny1=int(input())\nx2=int(input())\ny2=int(input())\n'


@prob('e1', 'Odd One Out', 'even and odd logic',
      story='Four castle guards hold up number shields. Three of the numbers are alike: all even or all odd. One guard is different!',
      task='Read four numbers. Exactly one of them is even while the others are odd, or odd while the others are even. Print its position: 1, 2, 3 or 4.',
      inp='Four lines with one number each.', out='One integer: 1, 2, 3 or 4.', lim='−1000 ≤ each number ≤ 1000',
      hints=['The odd one out is not always the odd number! In 1, 3, 5, 6 it is the even 6.',
             'Count the even numbers first. If there is just one, look for the even number. If there are three, look for the odd one. In Python, <code>-7 % 2</code> is 1, so negative numbers need nothing special. And 0 is even!',
             ('Counting the evens, then searching:',
              'evens = 0\nif a % 2 == 0:\n    evens = evens + 1\n# … the same for b, c and d\nif evens == 1:\n    want = 0   # look for the even one\nelse:\n    want = 1   # look for the odd one\nif a % 2 == want:\n    print(1)\nelif ...')],
      code='a = int(input())\nb = int(input())\nc = int(input())\nd = int(input())\n',
      sol='''
a = int(input())
b = int(input())
c = int(input())
d = int(input())
evens = 0
if a % 2 == 0:
    evens = evens + 1
if b % 2 == 0:
    evens = evens + 1
if c % 2 == 0:
    evens = evens + 1
if d % 2 == 0:
    evens = evens + 1
if evens == 1:
    want = 0
else:
    want = 1
if a % 2 == want:
    print(1)
elif b % 2 == want:
    print(2)
elif c % 2 == want:
    print(3)
else:
    print(4)
''',
      samples=['2 4 7 8', '1 3 5 6'],
      hidden=[('3 2 4 6', 'the first guard is odd'), ('8 1 3 5', 'the first guard is even'), ('5 7 2 9', 'an even number in the middle'),
              ('10 20 30 1', 'a lonely odd number at the end'), ('999 997 995 1000', 'big numbers'), ('4 9 6 8', 'the second guard'),
              ('-2 -4 -7 -8', 'all negative'), ('-1 -3 0 -5', 'zero is even'), ('-6 3 -5 7', 'negative and positive'),
              ('0 0 -1 0', 'one number among zeros')],
      bugs=['a=int(input())\nb=int(input())\nc=int(input())\nd=int(input())\nif a%2==1: print(1)\nelif b%2==1: print(2)\nelif c%2==1: print(3)\nelse: print(4)',
            'xs=[int(input()) for _ in range(4)]\ne=[x for x in xs if x!=0 and x%2==0]\no=[x for x in xs if x%2]\nprint(xs.index(e[0])+1 if len(e)==1 else xs.index(o[0])+1)'])
def _(a, b, c, d):
    xs = [a, b, c, d]
    ev = [x for x in xs if x % 2 == 0]
    if len(ev) == 1:
        p = xs.index(ev[0]) + 1
        return p, f'Only {ev[0]} is even, and the other three are odd. It stands at position {p}.'
    od = [x for x in xs if x % 2]
    p = xs.index(od[0]) + 1
    return p, f'Only {od[0]} is odd, and the other three are even. It stands at position {p}.'


@prob('e2', 'Rook Moves', 'three cases',
      story='The castle rook moves any number of squares in a straight line: along its column or along its row.',
      task='Read the rook’s square (<var>x1</var>, <var>y1</var>) and a target square (<var>x2</var>, <var>y2</var>). Print the smallest number of moves the rook needs to reach the target.',
      inp='Four lines: <var>x1</var>, <var>y1</var>, <var>x2</var>, <var>y2</var>.', out='One integer.', lim='1 ≤ x1, y1, x2, y2 ≤ 8',
      hints=['There are only three possible answers: 0, 1 or 2.',
             ('Already there? 0 moves. Same column or same row? 1 move. Anything else takes 2 moves: one along the row and one along the column.',
              'if x1 == x2 and y1 == y2:\n    print(0)\nelif x1 == x2 or ...:\n    print(1)\nelse:\n    print(2)')],
      code=XY,
      sol='''
x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())
if x1 == x2 and y1 == y2:
    print(0)
elif x1 == x2 or y1 == y2:
    print(1)
else:
    print(2)
''',
      samples=['1 1 1 8', '2 3 5 7'],
      hidden=[('4 4 4 4', 'already there'), ('3 5 8 5', 'the same row'), ('8 8 1 1', 'corner to corner'), ('2 7 2 1', 'the same column'),
              ('5 1 6 2', 'one diagonal step away')],
      bugs=[BXY + 'print(1 if x1==x2 or y1==y2 else 2)'])
def _(x1, y1, x2, y2):
    if x1 == x2 and y1 == y2:
        return 0, 'The rook is already on the target square: 0 moves.'
    if x1 == x2:
        return 1, f'Both squares are in column {x1}, so one straight move does it: 1.'
    if y1 == y2:
        return 1, f'Both squares are in row {y1}, so one straight move does it: 1.'
    return 2, f'A different column and a different row: first move to ({x2}, {y1}), then to ({x2}, {y2}). That is 2 moves.'


@prob('e3', 'King’s Steps', 'max()',
      story='The castle king walks one square at a time, in any of the 8 directions, diagonals too.',
      task='Read the king’s square (<var>x1</var>, <var>y1</var>) and a target square (<var>x2</var>, <var>y2</var>). Print the smallest number of steps the king needs.',
      inp='Four lines: <var>x1</var>, <var>y1</var>, <var>x2</var>, <var>y2</var>.', out='One integer.', lim='1 ≤ x1, y1, x2, y2 ≤ 8',
      hints=['A diagonal step moves the king one column <b>and</b> one row at the same time.',
             'Say the king must go 2 columns and 5 rows. Two diagonal steps handle the 2 columns and 2 of the rows, and 3 straight steps finish the rows: 5 in total.',
             ('So the answer is the bigger of the two distances.', 'dx = abs(x2 - x1)\ndy = abs(y2 - y1)\nprint(...)')],
      code=XY,
      sol='''
x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())
print(max(abs(x2 - x1), abs(y2 - y1)))
''',
      samples=['1 1 3 4', '5 5 5 5'],
      hidden=[('1 1 8 8', 'corner to corner'), ('4 2 4 7', 'straight up'), ('7 3 2 3', 'straight across'), ('2 6 5 1', 'down and to the right'),
              ('8 1 1 2', 'a long way across')],
      bugs=[BXY + 'print(abs(x2-x1)+abs(y2-y1))', BXY + 'print(max(x2-x1, y2-y1))'])
def _(x1, y1, x2, y2):
    dx, dy = abs(x2 - x1), abs(y2 - y1)
    m = max(dx, dy)
    if m == 0:
        return 0, 'The king is already there: 0 steps.'
    if dx == 0 or dy == 0:
        return m, f'The target is {pl(m, "square")} away in a straight line: {pl(m, "step")}.'
    if dx == dy:
        return m, f'{pl(dx, "column")} and {pl(dy, "row")}: {pl(m, "diagonal step")} do both at once.'
    lo = min(dx, dy)
    return m, f'{pl(dx, "column")} and {pl(dy, "row")} to go: {pl(lo, "diagonal step")}, then {m - lo} straight. That is max({dx}, {dy}) = {m}.'


@prob('e4', 'Knight’s Jump', 'and · or with abs()',
      story='The castle knight jumps in an L shape: 2 squares one way and 1 square the other way.',
      task='Read the knight’s square (<var>x1</var>, <var>y1</var>) and a target square (<var>x2</var>, <var>y2</var>). Print <b>YES</b> if the knight can reach the target with exactly one jump, otherwise <b>NO</b>.',
      inp='Four lines: <var>x1</var>, <var>y1</var>, <var>x2</var>, <var>y2</var>.', out='YES or NO.', lim='1 ≤ x1, y1, x2, y2 ≤ 8',
      hints=['Work out how far away the target is, in columns and in rows. Use <code>abs()</code> so that left and right (or up and down) don’t matter.',
             ('A knight’s jump is 1 column and 2 rows, or 2 columns and 1 row.',
              'dx = abs(x2 - x1)\ndy = abs(y2 - y1)\nif (dx == 1 and dy == 2) or ...:\n    print("YES")\nelse:\n    print("NO")')],
      code=XY,
      sol='''
x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())
dx = abs(x2 - x1)
dy = abs(y2 - y1)
if (dx == 1 and dy == 2) or (dx == 2 and dy == 1):
    print("YES")
else:
    print("NO")
''',
      samples=['2 1 3 3', '2 1 4 3'],
      hidden=[('4 4 6 5', 'two right, one up'), ('4 4 2 3', 'two left, one down'), ('4 4 5 2', 'one right, two down'), ('4 4 4 4', 'staying put'),
              ('1 1 3 3', 'a diagonal'), ('1 1 1 4', 'three in a line'), ('8 8 7 6', 'from the corner')],
      bugs=[BXY + 'dx=x2-x1\ndy=y2-y1\nprint("YES" if (dx==1 and dy==2) or (dx==2 and dy==1) else "NO")',
            BXY + 'print("YES" if abs(x2-x1)+abs(y2-y1)==3 else "NO")'])
def _(x1, y1, x2, y2):
    dx, dy = abs(x2 - x1), abs(y2 - y1)
    if {dx, dy} == {1, 2}:
        return 'YES', f'The target is {pl(dx, "column")} and {pl(dy, "row")} away: an L shape. YES.'
    return 'NO', f'The target is {pl(dx, "column")} and {pl(dy, "row")} away, but a jump needs 1 and 2 (in either order): NO.'


@prob('e5', 'Bishop Moves', 'colors and diagonals',
      story='The castle bishop slides diagonally, any number of squares. It can never leave the color it stands on!',
      task='Read the bishop’s square (<var>x1</var>, <var>y1</var>) and a target square (<var>x2</var>, <var>y2</var>). Print the smallest number of moves to reach the target, or <b>NEVER</b> if the bishop can’t get there at all.',
      inp='Four lines: <var>x1</var>, <var>y1</var>, <var>x2</var>, <var>y2</var>.', out='0, 1, 2 or NEVER.', lim='1 ≤ x1, y1, x2, y2 ≤ 8',
      hints=['Two squares have the same color when <code>(x + y) % 2</code> is the same for both (remember Chessboard Colors?). A different color means NEVER.',
             'Two squares are on the same diagonal when the column distance equals the row distance: <code>abs(x2 - x1) == abs(y2 - y1)</code>.',
             ('Any other square of the same color takes exactly 2 moves. Check the cases in the right order:',
              'if x1 == x2 and y1 == y2:\n    print(0)\nelif (x1 + y1) % 2 != (x2 + y2) % 2:\n    print("NEVER")\nelif ...:\n    print(1)\nelse:\n    print(2)')],
      code=XY,
      sol='''
x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())
if x1 == x2 and y1 == y2:
    print(0)
elif (x1 + y1) % 2 != (x2 + y2) % 2:
    print("NEVER")
elif abs(x2 - x1) == abs(y2 - y1):
    print(1)
else:
    print(2)
''',
      samples=['1 1 5 5', '1 1 1 2'],
      hidden=[('3 3 3 3', 'already there'), ('2 1 4 3', 'a short diagonal'), ('1 1 3 1', 'same color, not a diagonal'), ('6 2 2 6', 'the other diagonal'),
              ('8 1 1 2', 'far away, same color'), ('2 2 7 3', 'a two-move trip'), ('4 4 4 5', 'right next door'),
              ('2 7 5 4', 'a diagonal going down'),
              ('1 8 3 8', 'two moves along the top edge')],
      bugs=[BXY + 'if x1==x2 and y1==y2: print(0)\nelif abs(x2-x1)==abs(y2-y1): print(1)\nelse: print(2)',
            BXY + 'if x1==x2 and y1==y2: print(0)\nelif (x1+y1)%2!=(x2+y2)%2: print("NEVER")\nelif x2-x1==y2-y1: print(1)\nelse: print(2)',
            BXY + 'if x1==x2 and y1==y2: print(0)\nelif (x1+y1)%2!=(x2+y2)%2: print("NEVER")\nelif abs(x2-x1)==y2-y1: print(1)\nelse: print(2)'])
def _(x1, y1, x2, y2):
    if (x1, y1) == (x2, y2):
        return 0, 'The bishop is already there: 0 moves.'
    s1, s2 = x1 + y1, x2 + y2
    if s1 % 2 != s2 % 2:
        return 'NEVER', f'{x1} + {y1} = {s1} and {x2} + {y2} = {s2}: one is even and one is odd, so the squares have different colors. NEVER.'
    dx, dy = abs(x2 - x1), abs(y2 - y1)
    if dx == dy:
        return 1, f'The target is {pl(dx, "column")} and {pl(dy, "row")} away: on the same diagonal, so 1 move.'
    kind = 'even' if s1 % 2 == 0 else 'odd'
    return 2, f'Same color ({s1} and {s2} are both {kind}), but {pl(dx, "column")} and {pl(dy, "row")} is not a diagonal: 2 moves.'


@prob('e6', 'Three Friends Meet', 'min() and max()',
      story='Three friends live on the long, straight castle road, at houses <var>x1</var>, <var>x2</var> and <var>x3</var>. They want to meet at one spot on the road. (Left of house 0, the houses have negative numbers.)',
      task='Read the three house positions. Print the smallest possible total distance the three friends must walk to meet at one point.',
      inp='Three lines with one position each.', out='One integer.', lim='−1000 ≤ x1, x2, x3 ≤ 1000',
      hints=['Try meeting at the middle friend’s house. The middle friend walks 0, and the other two walk towards each other.',
             ('Wherever they meet between them, the two outer friends together walk the whole gap between their houses. So the total is…',
              'lo = min(x1, x2, x3)\nhi = max(x1, x2, x3)\nprint(...)')],
      code='x1 = int(input())\nx2 = int(input())\nx3 = int(input())\n',
      sol='''
x1 = int(input())
x2 = int(input())
x3 = int(input())
print(max(x1, x2, x3) - min(x1, x2, x3))
''',
      samples=['7 1 4', '30 20 10'],
      hidden=[('5 5 5', 'all in one house'), ('1 1 1000', 'two at the start'), ('1 1000 500', 'one in the middle'), ('8 9 10', 'next-door neighbours'),
              ('42 7 42', 'two in one house'), ('-5 0 7', 'on both sides of 0'), ('-10 -30 -20', 'all left of 0'), ('0 -4 0', 'two in house 0'),
              ('-1000 1000 1', 'the two ends')],
      bugs=['x1=int(input())\nx2=int(input())\nx3=int(input())\nprint(abs(x2-x1)+abs(x3-x1))',
            'x1=int(input())\nx2=int(input())\nx3=int(input())\nprint((max(x1,x2,x3)-min(x1,x2,x3))//2)',
            'x1=abs(int(input()))\nx2=abs(int(input()))\nx3=abs(int(input()))\nprint(max(x1,x2,x3)-min(x1,x2,x3))'])
def _(x1, x2, x3):
    lo, mid, hi = sorted((x1, x2, x3))
    if lo == hi:
        return 0, 'All three live in the same spot, so nobody walks: 0.'
    return hi - lo, (f'Meet at the middle house, {mid}: {mid} − {par(lo)} = {mid - lo} plus {hi} − {par(mid)} = {hi - mid}, so {hi - lo} in total. '
                     f'The two outer friends can never do better than the gap between them, {hi} − {par(lo)}.')


@prob('e7', 'Courtyard Tiles', 'rounding up twice',
      story='The castle courtyard is <var>n</var> × <var>m</var> metres. It must be covered with square tiles of <var>a</var> × <var>a</var> metres. Tiles may stick out past the edge, but they can’t be cut.',
      task='Read <var>n</var>, <var>m</var> and <var>a</var>. Print the smallest number of tiles needed to cover the whole courtyard.',
      inp='Three lines: <var>n</var>, <var>m</var>, <var>a</var>.', out='One integer.', lim='1 ≤ n, m, a ≤ 10⁹',
      hints=['Count the tiles along each side separately. Along a side of <var>n</var> metres you need n ÷ a tiles, rounded <b>up</b>.',
             ('Rounding up with whole numbers: <code>(n + a - 1) // a</code>. Then multiply the two sides.', 'across = (n + a - 1) // a\nalong = ...\nprint(across * along)')],
      code='n = int(input())\nm = int(input())\na = int(input())\n',
      sol='''
n = int(input())
m = int(input())
a = int(input())
across = (n + a - 1) // a
along = (m + a - 1) // a
print(across * along)
''',
      samples=['6 6 4', '10 4 2'],
      hidden=[('1 1 1', 'one tile'), ('1000000000 1000000000 1', 'a giant courtyard'), ('1 1 1000000000', 'a giant tile'),
              ('7 13 3', 'sticking out on both sides'), ('12 5 6', 'a long, thin courtyard')],
      bugs=['n=int(input())\nm=int(input())\na=int(input())\nprint(n*m//(a*a))', 'n=int(input())\nm=int(input())\na=int(input())\nprint((n*m + a*a - 1)//(a*a))'])
def _(n, m, a):
    x, y = (n + a - 1) // a, (m + a - 1) // a

    def side(L, k):
        return f'{L} ÷ {a} rounded up is {k}' if L % a else f'{L} ÷ {a} = {k}'
    return x * y, f'Along one side: {side(n, x)}. Along the other: {side(m, y)}. Tiles: {x} × {y} = {x * y}.'


@prob('e8', 'Days in a Month', 'elif with leap years',
      story='The castle calendar keeper needs to know how many days each month has.',
      task='Read a month <var>m</var> (1 to 12) and a year <var>y</var>. Print the number of days in that month. February has 29 days in a leap year and 28 otherwise. '
           'April, June, September and November have 30 days, and all the other months have 31.',
      inp='Two lines: <var>m</var>, then <var>y</var>.', out='One integer.', lim='1 ≤ m ≤ 12, 1 ≤ y ≤ 9999',
      hints=['Remember the leap year rule: a year is a leap year if it divides by 4 but not by 100, or if it divides by 400.',
             ('Handle February first, then the 30-day months.',
              'if m == 2:\n    if (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:\n        print(29)\n    else:\n        print(28)\nelif m == 4 or ...:\n    print(30)\nelse:\n    print(31)')],
      code='m = int(input())\ny = int(input())\n',
      sol='''
m = int(input())
y = int(input())
if m == 2:
    if (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:
        print(29)
    else:
        print(28)
elif m == 4 or m == 6 or m == 9 or m == 11:
    print(30)
else:
    print(31)
''',
      samples=['2 2024', '4 2023'],
      hidden=[('2 2023', 'February in a normal year'), ('2 1900', 'a century year'), ('2 2000', 'divisible by 400'), ('1 2023', 'January'),
              ('12 9999', 'December'), ('11 2024', 'November'), ('7 2024', 'July'), ('9 1', 'September of year 1')],
      bugs=['m=int(input())\ny=int(input())\nif m==2: print(28)\nelif m in (4,6,9,11): print(30)\nelse: print(31)',
            'm=int(input())\ny=int(input())\nif m==2: print(29 if y%4==0 else 28)\nelif m in (4,6,9,11): print(30)\nelse: print(31)'])
def _(m, y):
    name = MONTHS[m - 1]
    if m == 2:
        if leap(y):
            why = 'divides by 400' if y % 400 == 0 else 'divides by 4 and not by 100'
            return 29, f'{y} {why}, so it is a leap year: February has 29 days.'
        why = 'divides by 100 but not by 400' if y % 100 == 0 else 'does not divide by 4'
        return 28, f'{y} {why}, so it is not a leap year: February has 28 days.'
    if days_in(m, y) == 30:
        return 30, f'Month {m} is {name}, one of the 30-day months.'
    return 31, f'Month {m} is {name}, which has 31 days.'


@prob('e9', 'Tomorrow’s Date', 'many cases',
      story='The castle herald announces tomorrow’s date every evening. Help Bit write the herald’s script!',
      task='Read today’s date: day <var>d</var>, month <var>m</var> and year <var>y</var>. Print tomorrow’s date in the same form: day, month and year on one line.',
      inp='Three lines: <var>d</var>, <var>m</var>, <var>y</var>.', out='Three integers on one line.', lim='The date is a real date, 1 ≤ y ≤ 9998',
      hints=['First work out how many days this month has, just like in Days in a Month. Call it <var>last</var>.',
             'If today is not the last day, tomorrow is simply <code>d + 1</code>. Otherwise it is day 1 of the next month, and after December comes January of the next year.',
             ('Putting it together:', '# … work out last first …\nif d < last:\n    print(d + 1, m, y)\nelif m < 12:\n    print(1, ...)\nelse:\n    print(...)')],
      code='d = int(input())\nm = int(input())\ny = int(input())\n',
      sol='''
d = int(input())
m = int(input())
y = int(input())
if m == 2:
    if (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:
        last = 29
    else:
        last = 28
elif m == 4 or m == 6 or m == 9 or m == 11:
    last = 30
else:
    last = 31
if d < last:
    print(d + 1, m, y)
elif m < 12:
    print(1, m + 1, y)
else:
    print(1, 1, y + 1)
''',
      samples=['14 3 2024', '31 12 2023'],
      hidden=[('28 2 2023', 'the end of February'), ('28 2 2024', 'February in a leap year'), ('29 2 2024', 'leap day'), ('30 4 2024', 'the end of April'),
              ('30 5 2024', 'May has 31 days'), ('31 1 1900', 'the end of January'), ('28 2 1900', 'not a leap year')],
      bugs=['d=int(input())\nm=int(input())\ny=int(input())\nif m==2: last=28\nelif m in (4,6,9,11): last=30\nelse: last=31\n'
            'if d<last: print(d+1, m, y)\nelif m<12: print(1, m+1, y)\nelse: print(1, 1, y+1)',
            'd=int(input())\nm=int(input())\ny=int(input())\nif d<30: print(d+1, m, y)\nelif m<12: print(1, m+1, y)\nelse: print(1, 1, y+1)'])
def _(d, m, y):
    last = days_in(m, y)
    extra = (' (a leap year)' if leap(y) else ' (not a leap year)') if m == 2 else ''
    if d < last:
        return [d + 1, m, y], f'{MONTHS[m - 1]} {y}{extra} has {last} days, and day {d} is not the last one: tomorrow is {d + 1} {m} {y}.'
    if m < 12:
        return [1, m + 1, y], f'Day {d} is the last day of {MONTHS[m - 1]} {y}{extra}, so tomorrow is the 1st of {MONTHS[m]}: 1 {m + 1} {y}.'
    return [1, 1, y + 1], f'31 December is the last day of the year, so tomorrow is 1 January {y + 1}: 1 1 {y + 1}.'


@prob('e10', 'Lucky Ticket', 'digit sums',
      story='Castle tram tickets have six-digit numbers. A ticket is lucky when the sum of its first three digits equals the sum of its last three digits.',
      task='Read a six-digit ticket number <var>n</var>. Print <b>YES</b> if it is lucky, otherwise <b>NO</b>.',
      inp='One integer <var>n</var>.', out='YES or NO.', lim='100000 ≤ n ≤ 999999',
      hints=['Split the ticket into two halves: <code>n // 1000</code> gives the first three digits, and <code>n % 1000</code> the last three.',
             ('Each half is a three-digit number, and you already know how to add up its digits!',
              'left = n // 1000\nright = n % 1000\ns1 = left // 100 + left // 10 % 10 + left % 10\ns2 = ...\nif s1 == s2:\n    ...')],
      code='n = int(input())\n',
      sol='''
n = int(input())
left = n // 1000
right = n % 1000
s1 = left // 100 + left // 10 % 10 + left % 10
s2 = right // 100 + right // 10 % 10 + right % 10
if s1 == s2:
    print("YES")
else:
    print("NO")
''',
      samples=['123321', '123456'],
      hidden=[('100001', 'zeros in the middle'), ('999999', 'all nines'), ('550109', 'equal sums, different digits'), ('100000', 'almost lucky'),
              ('604263', 'off by one'), ('385916', 'mixed digits')],
      bugs=['n=int(input())\nprint("YES" if n//1000 == n%1000 else "NO")',
            'n=int(input())\nl=n//1000\nr=n%1000\nprint("YES" if l//100+l//10+l%10 == r//100+r//10+r%10 else "NO")'])
def _(n):
    ds = [int(ch) for ch in str(n)]
    s1, s2 = sum(ds[:3]), sum(ds[3:])
    t = f'{ds[0]} + {ds[1]} + {ds[2]} = {s1} and {ds[3]} + {ds[4]} + {ds[5]} = {s2}.'
    if s1 == s2:
        return 'YES', t + ' The same: lucky!'
    return 'NO', t + ' Different: not lucky.'
