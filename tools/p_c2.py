# World 3, Arithmetic Archipelago (new levels c11-c20)
from core import prob, par, pl, upto


@prob('c11', 'Matchstick Squares', 'an AP pattern',
      story='Bit builds a row of squares from matchsticks. 1 square takes 4 sticks, 2 squares take 7, 3 squares take 10: each new square adds 3 sticks.',
      task='Read the number of matchsticks <var>m</var>. Print how many squares Bit can build in one row, and how many sticks are left over.',
      inp='One integer <var>m</var>.', out='Two integers on one line.', lim='0 ≤ m ≤ 10⁹',
      hints=['A row of <var>k</var> squares uses <code>3 * k + 1</code> sticks: one stick to start, then 3 per square.',
             ('With fewer than 4 sticks there are no squares at all. Otherwise lay down the first stick and count the 3s.',
              'if m < 4:\n    print(0, m)\nelse:\n    k = (m - 1) // 3\n    print(k, ...)')],
      code='m = int(input())\n',
      sol='''
m = int(input())
if m < 4:
    print(0, m)
else:
    k = (m - 1) // 3
    print(k, m - (3 * k + 1))
''',
      samples=['10', '12'],
      hidden=[('3', 'not enough sticks'), ('4', 'exactly one square'), ('0', 'no sticks'), ('6', 'one square, two spare'),
              ('1000000000', 'a billion sticks'), ('7', 'two squares')],
      bugs=['m=int(input())\nk=m//3\nprint(k, m-3*k)', 'm=int(input())\nk=(m-1)//3\nprint(k, m-(3*k+1))'])
def _(m):
    if m < 4:
        return [0, m], f'One square needs 4 sticks, but there {"is" if m == 1 else "are"} only {m}: 0 squares and {m} left over.'
    k = (m - 1) // 3
    used = 3 * k + 1
    return [k, m - used], f'{pl(k, "square")} use 3 × {k} + 1 = {used} sticks, and one more square would need {used + 3}. Left over: {m} − {used} = {m - used}.'


@prob('c12', 'Two Clues', 'find a1 and d',
      story='Two treasure clues say: “Stone number <var>i</var> shows <var>x</var>” and “Stone number <var>j</var> shows <var>y</var>”. The stones form an arithmetic progression.',
      task='Read <var>i</var>, <var>x</var>, <var>j</var>, <var>y</var> (with i &lt; j). Print the first term <var>a1</var> and the jump <var>d</var>. Both are whole numbers.',
      inp='Four lines: <var>i</var>, <var>x</var>, <var>j</var>, <var>y</var>.', out='Two integers on one line: a1 and d.',
      lim='1 ≤ i &lt; j ≤ 1000, −10⁶ ≤ x, y ≤ 10⁶',
      hints=['From stone <var>i</var> to stone <var>j</var> there are <code>j - i</code> jumps, and they climb <code>y - x</code>.',
             ('Once you know <var>d</var>, walk back from stone <var>i</var> to stone 1: that is <code>i - 1</code> jumps backwards.',
              'd = (y - x) // (j - i)\na1 = x - ...\nprint(a1, d)')],
      code='i = int(input())\nx = int(input())\nj = int(input())\ny = int(input())\n',
      sol='''
i = int(input())
x = int(input())
j = int(input())
y = int(input())
d = (y - x) // (j - i)
print(x - (i - 1) * d, d)
''',
      samples=['3 11 7 23', '2 10 4 4'],
      hidden=[('1 5 2 9', 'the first two stones'), ('5 7 9 7', 'all the same'), ('10 0 20 100', 'from zero'), ('1 -4 1000 -4', 'flat and far'),
              ('4 -1 6 -9', 'going down'), ('100 1000 101 999', 'neighbours far away'), ('2 6 5 0', 'down to 0'), ('3 -6 6 0', 'up to 0'),
              ('4 -5 7 -11', 'two negative clues')],
      bugs=['i=int(input())\nx=int(input())\nj=int(input())\ny=int(input())\nd=(y-x)//(j-i)\nprint(x-i*d, d)'])
def _(i, x, j, y):
    assert (y - x) % (j - i) == 0
    d = (y - x) // (j - i)
    a1 = x - (i - 1) * d
    s = f'{pl(j - i, "jump")} take stone {i} to stone {j}, climbing {y} − {par(x)} = {y - x}, so d = {y - x} ÷ {j - i} = {d}.'
    if i == 1:
        return [a1, d], s + f' Stone 1 is given: a1 = {x}.'
    return [a1, d], s + f' Walking back {pl(i - 1, "jump")}: a1 = {x} − {i - 1} × {par(d)} = {a1}.'


@prob('c13', 'The Lost Stone', 'find the gap',
      story='Five stones formed an arithmetic progression, but a crab ran off with one of the middle three. The first and last stones are still there.',
      task='Read the four stones that are left, in their original order. Print the number on the missing stone.',
      inp='Four lines with one number each, in order.', out='One integer.', lim='−10⁶ ≤ each number ≤ 10⁶, and the jump is a whole number',
      hints=['The first and last stones are 4 jumps apart, so the jump is <code>d = (last - first) // 4</code>.',
             'Walk along the stones. Where the gap between two neighbours is 2 jumps instead of 1, the missing stone was in between.',
             ('Check the gaps one by one:', 'd = (e - a) // 4\nif b - a == 2 * d:\n    print(a + d)\nelif ...:\n    print(b + d)\nelse:\n    print(c + d)')],
      code='a = int(input())\nb = int(input())\nc = int(input())\ne = int(input())\n',
      sol='''
a = int(input())
b = int(input())
c = int(input())
e = int(input())
d = (e - a) // 4
if b - a == 2 * d:
    print(a + d)
elif c - b == 2 * d:
    print(b + d)
else:
    print(c + d)
''',
      samples=['1 5 7 9', '10 15 25 30'],
      hidden=[('2 4 6 10', 'the fourth stone is missing'), ('0 3 9 12', 'the middle stone is missing'), ('7 7 7 7', 'all the same'),
              ('20 10 5 0', 'going down'), ('-8 -4 -2 0', 'negative stones'), ('100 300 400 500', 'big jumps'), ('-3 0 3 9', 'missing near the end'),
              ('-1 -3 -7 -9', 'all negative, going down'), ('-6 -4 0 2', 'up through zero'), ('-2 -1 1 2', 'the missing stone is 0')],
      bugs=['a=int(input())\nb=int(input())\nc=int(input())\ne=int(input())\nprint((b+c)//2)',
            'a=int(input())\nb=int(input())\nc=int(input())\ne=int(input())\nd=(e-a)//4\nprint(a+d if b-a==2*d else c+d)'])
def _(a, b, c, e):
    assert (e - a) % 4 == 0
    d = (e - a) // 4
    s = f'The first and last stones are 4 jumps apart: d = ({e} − {par(a)}) ÷ 4 = {d}.'
    if d == 0:
        return a, s + f' So every stone shows {a}, the missing one too.'
    for x, y in ((a, b), (b, c), (c, e)):
        if y - x == 2 * d:
            return x + d, s + f' Between {x} and {y} the gap is {y - x}, two jumps, so the missing stone is {x} + {par(d)} = {x + d}.'
    raise AssertionError('no gap found')


@prob('c14', 'Training Plan', 'the first term ≥ T',
      story='Coach Turtle runs <var>a</var> laps on day 1 and adds <var>d</var> laps every day after that.',
      task='Read <var>a</var>, <var>d</var> and a target <var>T</var>. Print the first day on which Coach Turtle runs at least <var>T</var> laps.',
      inp='Three lines: <var>a</var>, <var>d</var>, <var>T</var>.', out='One integer: the day number.', lim='1 ≤ a ≤ 1000, 1 ≤ d ≤ 1000, 1 ≤ T ≤ 10⁵',
      hints=['A loop works well here: start at day 1 with <var>a</var> laps, and keep adding <var>d</var> until you reach <var>T</var>.',
             ('A <code>while</code> loop repeats as long as its condition is true:',
              'day = 1\nlaps = a\nwhile laps < T:\n    day = day + 1\n    laps = ...\nprint(day)')],
      code='a = int(input())\nd = int(input())\nT = int(input())\n',
      sol='''
a = int(input())
d = int(input())
T = int(input())
day = 1
laps = a
while laps < T:
    day = day + 1
    laps = laps + d
print(day)
''',
      samples=['5 3 15', '20 5 10'],
      hidden=[('5 3 14', 'reached exactly'), ('5 3 5', 'right away'), ('1 1 100000', 'slow and steady'), ('1 1000 100000', 'big steps'),
              ('7 2 8', 'day two'), ('1000 1 999', 'already more')],
      bugs=['a=int(input())\nd=int(input())\nT=int(input())\nprint((T-a)//d+1)',
            'a=int(input())\nd=int(input())\nT=int(input())\nday=1\nlaps=a\nwhile laps<=T:\n    day+=1\n    laps+=d\nprint(day)'])
def _(a, d, T):
    if a >= T:
        return 1, f'On day 1 the coach already runs {a} laps, which is at least {T}.'
    n = (T - a + d - 1) // d + 1
    return n, f'Day k has {a} + (k − 1) × {d} laps. Day {n - 1} has {a + (n - 2) * d}, still less than {T}, and day {n} has {a + (n - 1) * d}, at least {T}.'


@prob('c15', 'Piggy Bank Goal', 'AP sum ≥ P',
      story='Bit saves <var>a</var> coins in week 1, and every week saves <var>d</var> coins more than the week before.',
      task='Read <var>a</var>, <var>d</var> and the price <var>P</var> of a toy. Print the first week after which Bit’s total savings are at least <var>P</var>.',
      inp='Three lines: <var>a</var>, <var>d</var>, <var>P</var>.', out='One integer: the week number.', lim='1 ≤ a ≤ 100, 0 ≤ d ≤ 100, 1 ≤ P ≤ 10⁵',
      hints=['Keep two numbers in a loop: how much Bit saves this week, and the total so far.',
             ('Each week the savings grow by <var>d</var>, and the total grows by that week’s savings.',
              'week = 1\nsave = a\ntotal = a\nwhile total < P:\n    week = week + 1\n    save = save + d\n    total = ...\nprint(week)')],
      code='a = int(input())\nd = int(input())\nP = int(input())\n',
      sol='''
a = int(input())
d = int(input())
P = int(input())
week = 1
save = a
total = a
while total < P:
    week = week + 1
    save = save + d
    total = total + save
print(week)
''',
      samples=['10 5 60', '10 0 35'],
      hidden=[('10 5 70', 'exactly enough'), ('10 5 10', 'week one'), ('1 0 100000', 'one coin a week'), ('1 1 100000', 'growing savings'),
              ('100 100 99', 'rich from the start'), ('3 2 16', 'week four')],
      bugs=['a=int(input())\nd=int(input())\nP=int(input())\nweek=1\nsave=a\ntotal=a\nwhile total<P:\n    week+=1\n    total+=save\n    save+=d\nprint(week)',
            'a=int(input())\nd=int(input())\nP=int(input())\nweek=1\nsave=a\nwhile save<P:\n    week+=1\n    save+=d\nprint(week)'])
def _(a, d, P):
    week, save, total = 1, a, a
    while total < P:
        week += 1
        save += d
        total += save
    if week == 1:
        return 1, f'After week 1 Bit has {a} coins, already at least {P}.'
    prev = total - save
    return week, f'After week {week - 1} Bit has {prev} coins, less than {P}. In week {week} Bit saves {save} more: {prev} + {save} = {total}, at least {P}.'


@prob('c16', 'Climbing Snail', 'think it through',
      story='A snail at the bottom of a well <var>h</var> metres deep climbs <var>u</var> metres every day and slides back <var>v</var> metres every night.',
      task='Read <var>h</var>, <var>u</var> and <var>v</var>. Print the day on which the snail reaches the top. Once it gets to the top during a day, it is out and never slides back.',
      inp='Three lines: <var>h</var>, <var>u</var>, <var>v</var>.', out='One integer: the day.', lim='0 ≤ v &lt; u ≤ 1000, 1 ≤ h ≤ 10⁵',
      hints=['Simulate it! Each day: climb <var>u</var>. If the snail is at the top, stop. Otherwise it slides down <var>v</var> at night.',
             ('Careful with the order: check for the top right after the climb, before the slide.',
              'pos = 0\nday = 0\nwhile True:\n    day = day + 1\n    pos = pos + u\n    if pos >= h:\n        break\n    pos = ...\nprint(day)')],
      code='h = int(input())\nu = int(input())\nv = int(input())\n',
      sol='''
h = int(input())
u = int(input())
v = int(input())
pos = 0
day = 0
while True:
    day = day + 1
    pos = pos + u
    if pos >= h:
        break
    pos = pos - v
print(day)
''',
      samples=['10 3 2', '5 6 1'],
      hidden=[('3 3 1', 'out on day one'), ('4 3 1', 'out on day two'), ('5 3 1', 'exactly on day two'), ('100000 1000 999', 'a very deep well'),
              ('100 20 10', 'a hundred metres'), ('20 5 4', 'slowly but surely'), ('10 3 0', 'it never slides back'),
              ('9 3 0', 'no slides, exactly three days')],
      bugs=['h=int(input())\nu=int(input())\nv=int(input())\nprint((h+u-v-1)//(u-v))',
            'h=int(input())\nu=int(input())\nv=int(input())\npos=0\nday=0\nwhile pos<h:\n    day+=1\n    pos+=u-v\nprint(day)'])
def _(h, u, v):
    if u >= h:
        return 1, f'On day 1 the snail climbs {u} metres, which is enough for a {h}-metre well.'
    k = (h - u + (u - v) - 1) // (u - v) + 1
    start = (k - 1) * (u - v)
    return k, f'Each full day and night lifts the snail {u} − {v} = {u - v} m. Day {k} starts at {start} m, and climbing {u} m reaches {start + u} m, at least {h}: out on day {k}.'


@prob('c17', 'Number Triangle', 'sums of 1 + 2 + …',
      story='Bit writes the numbers 1, 2, 3, … in a triangle: row 1 is “1”, row 2 is “2 3”, row 3 is “4 5 6”, row 4 is “7 8 9 10”, and so on.',
      task='Read a row number <var>n</var>. Print the first and the last number in that row.',
      inp='One integer <var>n</var>.', out='Two integers on one line.', lim='1 ≤ n ≤ 10⁶',
      hints=['Row <var>k</var> has <var>k</var> numbers. So rows 1 to <var>n</var> hold 1 + 2 + … + n numbers in total.',
             ('The last number in row <var>n</var> is exactly that total. Row <var>n</var> has <var>n</var> numbers, so count back to its first one.',
              'last = n * (n + 1) // 2\nfirst = last - ...\nprint(first, last)')],
      code='n = int(input())\n',
      sol='''
n = int(input())
last = n * (n + 1) // 2
print(last - n + 1, last)
''',
      samples=['3', '4'],
      hidden=[('1', 'the top row'), ('2', 'row two'), ('10', 'row ten'), ('1000', 'row one thousand'), ('1000000', 'row one million')],
      bugs=['n=int(input())\nlast=n*(n+1)//2\nprint(last-n, last)', 'n=int(input())\nprint(n*(n-1)//2, n*(n+1)//2)'])
def _(n):
    last = n * (n + 1) // 2
    first = last - n + 1
    if n == 1:
        return [1, 1], 'Row 1 is just the number 1, so it starts and ends with 1.'
    return [first, last], f'Rows 1 to {n} hold {upto(n)} = {last} numbers, so row {n} ends with {last}. It has {n} numbers, so it starts at {last} − {n} + 1 = {first}.'


@prob('c18', 'Even Stones', 'even and odd patterns',
      story='A path has <var>n</var> stones showing a, a + d, a + 2d, … The frog only lands on stones with even numbers.',
      task='Read <var>a</var>, <var>d</var> and <var>n</var>. Print how many of the <var>n</var> stones show an even number.',
      inp='Three lines: <var>a</var>, <var>d</var>, <var>n</var>.', out='One integer.', lim='−10⁹ ≤ a, d ≤ 10⁹, 1 ≤ n ≤ 10⁹',
      hints=['If <var>d</var> is even, adding it never changes even into odd: all the stones are like the first one.',
             'If <var>d</var> is odd, the stones take turns: even, odd, even, odd, … (or odd, even, odd, …).',
             ('When they take turns, about half are even. Who gets the extra one when <var>n</var> is odd?',
              'if d % 2 == 0:\n    if a % 2 == 0:\n        print(n)\n    else:\n        print(0)\nelif a % 2 == 0:\n    print((n + 1) // 2)\nelse:\n    print(...)')],
      code='a = int(input())\nd = int(input())\nn = int(input())\n',
      sol='''
a = int(input())
d = int(input())
n = int(input())
if d % 2 == 0:
    if a % 2 == 0:
        print(n)
    else:
        print(0)
elif a % 2 == 0:
    print((n + 1) // 2)
else:
    print(n // 2)
''',
      samples=['2 3 5', '1 4 6'],
      hidden=[('4 2 7', 'all even'), ('3 1 4', 'starts odd, taking turns'), ('3 1 5', 'starts odd, an odd count'), ('0 0 1000000000', 'all zeros'),
              ('7 1000000000 1000000000', 'odd forever'), ('10 7 1', 'just one stone'), ('-3 2 4', 'negative and odd'),
              ('-4 -2 5', 'all negative and even'), ('5 -3 6', 'going down, taking turns'), ('-4 -1 3', 'negative, taking turns'),
              ('0 1 3', 'starts at 0')],
      bugs=['a=int(input())\nd=int(input())\nn=int(input())\nprint(n//2)',
            'a=int(input())\nd=int(input())\nn=int(input())\nif d%2==0: print(n if a%2==0 else 0)\nelse: print(n//2)',
            'a=int(input())\nd=int(input())\nn=int(input())\nif d<=0: print(n if a%2==0 else 0)\nelif d%2==0: print(n if a%2==0 else 0)\nelif a%2==0: print((n+1)//2)\nelse: print(n//2)'])
def _(a, d, n):
    if d % 2 == 0:
        if a % 2 == 0:
            return n, f'The jump {d} is even, so every stone stays even, like the first one ({a}): all {n} of them.'
        return 0, f'The jump {d} is even, so every stone stays odd, like the first one ({a}): 0 even stones.'
    if a % 2 == 0:
        c = (n + 1) // 2
        return c, f'The jump {d} is odd, so the stones go even, odd, even, … Stones 1, 3, 5, … are even: {c} of the {n}.'
    c = n // 2
    return c, f'The jump {d} is odd, so the stones go odd, even, odd, … Stones 2, 4, 6, … are even: {c} of the {n}.'


@prob('c19', 'Secret First Stone', 'AP sum backwards',
      story='The island king remembers the sum <var>S</var> of the first <var>n</var> stones and the jump <var>d</var>, but he forgot the first stone!',
      task='Read <var>n</var>, <var>d</var> and <var>S</var>. The first <var>n</var> terms of an arithmetic progression with jump <var>d</var> add up to <var>S</var>. '
           'Print the first term. It is always a whole number.',
      inp='Three lines: <var>n</var>, <var>d</var>, <var>S</var>.', out='One integer.', lim='1 ≤ n ≤ 1000, −1000 ≤ d ≤ 1000, −10⁹ ≤ S ≤ 10⁹',
      hints=['Without the first term, the jumps alone add 0 + d + 2d + … + (n − 1) × d, which is <code>d * n * (n - 1) // 2</code>.',
             ('Take that away from <var>S</var>. What is left is <var>n</var> copies of the first term.',
              'extra = d * n * (n - 1) // 2\na1 = (S - extra) // ...\nprint(a1)')],
      code='n = int(input())\nd = int(input())\nS = int(input())\n',
      sol='''
n = int(input())
d = int(input())
S = int(input())
extra = d * n * (n - 1) // 2
print((S - extra) // n)
''',
      samples=['4 3 26', '3 -2 0'],
      hidden=[('1 5 42', 'just one stone'), ('5 0 35', 'no jumps'), ('100 1 5050', '1 to 100'), ('10 -3 -5', 'going down'),
              ('1000 1000 499500000', 'a giant sum'), ('2 7 -1', 'a negative start')],
      bugs=['n=int(input())\nd=int(input())\nS=int(input())\nprint((S - d*n*(n+1)//2)//n)', 'n=int(input())\nd=int(input())\nS=int(input())\nprint(S//n)'])
def _(n, d, S):
    extra = d * n * (n - 1) // 2
    assert (S - extra) % n == 0
    a1 = (S - extra) // n
    if n == 1:
        return S, f'There is only one stone, so it is the whole sum: {S}.'
    return a1, f'The jumps add {par(d)} × ({upto(n - 1, 0)}) = {extra}. The rest, {S} − {par(extra)} = {S - extra}, is {n} copies of the first stone: {S - extra} ÷ {n} = {a1}.'


@prob('c20', 'Savings Race', 'two sums',
      story='Ann saves <var>a</var> coins on day 1 and <var>d</var> coins more each day after that. Ben saves exactly <var>b</var> coins every single day. A negative number of coins is taken out of the savings.',
      task='Read <var>a</var>, <var>d</var>, <var>b</var> and <var>n</var>. After <var>n</var> days, print <b>ANN</b> if Ann has saved more in total, '
           '<b>BEN</b> if Ben has, or <b>TIE</b> if they saved the same.',
      inp='Four lines: <var>a</var>, <var>d</var>, <var>b</var>, <var>n</var>.', out='ANN, BEN or TIE.', lim='−1000 ≤ a, d, b ≤ 1000, 1 ≤ n ≤ 1000',
      hints=['Ann’s savings form an arithmetic progression, so her total is <code>n * (2 * a + (n - 1) * d) // 2</code>.',
             ('Ben’s total is much simpler!', 'ann = n * (2 * a + (n - 1) * d) // 2\nben = ...\nif ann > ben:\n    print("ANN")\nelif ...')],
      code='a = int(input())\nd = int(input())\nb = int(input())\nn = int(input())\n',
      sol='''
a = int(input())
d = int(input())
b = int(input())
n = int(input())
ann = n * (2 * a + (n - 1) * d) // 2
ben = n * b
if ann > ben:
    print("ANN")
elif ben > ann:
    print("BEN")
else:
    print("TIE")
''',
      samples=['1 2 5 5', '1 1 3 6'],
      hidden=[('10 0 9 3', 'steady Ann'), ('0 1 100 10', 'Ben far ahead'), ('0 1 5 11', 'a tie on day 11'), ('5 5 5 1', 'a tie on day one'),
              ('1000 1000 1000 1000', 'Ann grows fast'), ('3 1 6 5', 'Ben just ahead'), ('10 -3 2 8', 'Ann saves less and less'),
              ('-5 2 0 6', 'a tie at 0'), ('-2 -1 -5 4', 'both take money out'), ('5 -1 0 4', 'Ben saves nothing')],
      bugs=['a=int(input())\nd=int(input())\nb=int(input())\nn=int(input())\nA=a+(n-1)*d\nprint("ANN" if A>b else "BEN" if b>A else "TIE")',
            'a=int(input())\nd=int(input())\nb=int(input())\nn=int(input())\nA=abs(n*(2*a+(n-1)*d)//2)\nB=abs(n*b)\nprint("ANN" if A>B else "BEN" if B>A else "TIE")'])
def _(a, d, b, n):
    A = n * (2 * a + (n - 1) * d) // 2
    B = n * b
    last = a + (n - 1) * d
    ann = f'Ann: {a}' if n == 1 else f'Ann: {a} + … + {par(last)} = {n} × ({a} + {par(last)}) ÷ 2 = {A}'
    s = f'{ann}. Ben: {n} × {par(b)} = {B}.'
    if A > B:
        return 'ANN', s + ' Ann has more: ANN.'
    if B > A:
        return 'BEN', s + ' Ben has more: BEN.'
    return 'TIE', s + ' The same: TIE.'
