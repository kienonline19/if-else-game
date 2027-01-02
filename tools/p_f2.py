# World 6, Carousel Park: shapes, loops in loops, and the first lists (levels f14-f26)
from core import prob, pl, par, plus, seq, decimal

N1 = 'n = int(input())\n'
LIST = 'n = int(input())\na = list(map(int, input().split()))\n'  # n, then n numbers on one line
IN_LIST = 'Two lines: <var>n</var>, then the <var>n</var> numbers with spaces between them.'


@prob('f14', 'Star Flag', 'printing a shape',
      story='The park gets decorated with flags made of stars. Every flag starts with one star, grows, and then shrinks back to one star.',
      task='Read the size <var>n</var>. Print the flag: rows with 1, 2, 3, … up to <var>n</var> stars, and then back down to 1 star.',
      inp='One integer <var>n</var>.', out='The rows of the flag. In this level the lines count: each row must be on its own line.', lim='1 ≤ n ≤ 20',
      hints=['Python can repeat text: <code>"*" * 4</code> is <code>****</code>.',
             'Use two loops, one after the other: the first one grows from 1 to <var>n</var>, the second one shrinks. The longest row must come only once!',
             ('So the second loop starts with one star less.', 'for i in range(1, n + 1):\n    print("*" * i)\nfor i in range(..., 0, -1):\n    print(...)')],
      code=N1,
      sol='''
n = int(input())
for i in range(1, n + 1):
    print("*" * i)
for i in range(n - 1, 0, -1):
    print("*" * i)
''',
      samples=['3', '2'], lines=True,
      hidden=[('1', 'the smallest flag: one star'), ('4', 'an even size'), ('7', 'a bigger flag'), ('20', 'the biggest flag')],
      bugs=['n=int(input())\nfor i in range(1,n+1): print("*"*i)\nfor i in range(n,0,-1): print("*"*i)',
            'n=int(input())\nfor i in range(1,n+1): print("*"*i)', 'n=int(input())\nfor i in range(1,2*n): print("*"*min(i,2*n-i),end=" ")'])
def _(n):
    rows = [*range(1, n + 1), *range(n - 1, 0, -1)]
    if n == 1:
        return '*', 'Size 1 is just one row with one star.'
    return '\n'.join('*' * i for i in rows), f'The rows have {seq(rows, 12)} stars. That is {n} rows growing and {n - 1} shrinking: {2 * n - 1} rows.'


@prob('f15', 'Every Match', 'a loop inside a loop',
      story='<var>n</var> teams play in the park’s mini-golf cup. Every team meets every other team exactly once.',
      task='Read <var>n</var>. Print all matches. Write the match of teams 1 and 2 as <b>1-2</b>, with the smaller number first. '
           'Start with all matches of team 1, then all others of team 2, and so on.',
      inp='One integer <var>n</var>.', out='The matches in this order, each on its own line.', lim='2 ≤ n ≤ 12',
      hints=['You need two loops, one inside the other. The outer loop picks the first team <var>i</var>, the inner loop goes through its opponents <var>j</var>.',
             'The opponents of team <var>i</var> start at <var>i</var> + 1. The matches with smaller numbers were already printed: 2-1 is the same match as 1-2.',
             ('<code>print(i, j, sep="-")</code> prints a dash instead of a space.', 'for i in range(1, n + 1):\n    for j in range(..., n + 1):\n        print(i, j, sep="-")')],
      code=N1,
      sol='''
n = int(input())
for i in range(1, n + 1):
    for j in range(i + 1, n + 1):
        print(i, j, sep="-")
''',
      samples=['3', '4'],
      hidden=[('2', 'just one match'), ('5', 'ten matches'), ('8', 'a normal cup'), ('12', 'the biggest cup')],
      bugs=['n=int(input())\nfor i in range(1,n+1):\n    for j in range(1,n+1): print(i,j,sep="-")',
            'n=int(input())\nfor i in range(1,n+1):\n    for j in range(i,n+1): print(i,j,sep="-")',
            'n=int(input())\nfor i in range(1,n):\n    for j in range(i+1,n): print(i,j,sep="-")',
            'n=int(input())\nfor i in range(1,n+1):\n    for j in range(i+1,n+1): print(i,j)'])
def _(n):
    ans = [f'{i}-{j}' for i in range(1, n + 1) for j in range(i + 1, n + 1)]
    if n == 2:
        return ans, 'Two teams play only one match.'
    return ans, f'Team 1 plays {n - 1} matches, team 2 has {n - 2} new {"one" if n == 3 else "ones"}, and so on: {" + ".join(map(str, range(n - 1, 0, -1)))} = {len(ans)} matches.'


@prob('f16', 'Growing Rows', 'a loop inside a loop',
      story='In the puppet theater, row 1 has one seat, row 2 has two seats, row 3 has three. The seat numbers just go on from row to row.',
      task='Read the number of rows <var>n</var>. Print the seat plan: 1 in the first row, 2 and 3 in the second, 4, 5 and 6 in the third, and so on.',
      inp='One integer <var>n</var>.', out='<var>n</var> rows with spaces between the numbers. The lines count: each row must be on its own line.', lim='1 ≤ n ≤ 13',
      hints=['One variable holds the next seat number. It never starts again: after every seat it grows by 1.',
             '<code>print(seat, end=" ")</code> stays on the same line and prints a space. An empty <code>print()</code> goes to the next line.',
             ('The inner loop prints one row. After it, end the line.',
              'seat = 1\nfor row in range(1, n + 1):\n    for i in range(...):\n        print(seat, end=" ")\n        seat = seat + 1\n    print()')],
      code=N1,
      sol='''
n = int(input())
seat = 1
for row in range(1, n + 1):
    for i in range(row):
        print(seat, end=" ")
        seat = seat + 1
    print()
''',
      samples=['3', '4'], lines=True,
      hidden=[('1', 'one row'), ('2', 'two rows'), ('6', 'the numbers get two digits'), ('13', 'the biggest theater')],
      bugs=['n=int(input())\nfor r in range(1,n+1):\n    print(*range(1,r+1))', 'n=int(input())\ns=1\nfor r in range(1,n+1):\n    for i in range(r):\n        print(s)\n        s+=1',
            'n=int(input())\ns=1\nfor r in range(n):\n    print(*range(s,s+r))\n    s+=r'])
def _(n):
    rows, s = [], 1
    for r in range(1, n + 1):
        rows.append(' '.join(map(str, range(s, s + r))))
        s += r
    if n == 1:
        return '1', 'There is one row with one seat.'
    if n == 2:
        return '\n'.join(rows), 'Row 1 has seat 1. Row 2 has the next two seats: 2 and 3.'
    return '\n'.join(rows), f'Row {n} has {n} seats, from {s - n} to {s - 1}: the rows before it have {" + ".join(map(str, range(1, n))) if n <= 5 else f"1 + 2 + … + {n - 1}"} = {s - n - 1} seats.'


@prob('f17', 'Above Average', 'two trips through a list',
      story='The kids compare how many points they made at the claw machine. Who is better than the average?',
      task='Read <var>n</var> numbers. Their average is their sum divided by <var>n</var>. Print how many of the numbers are <b>greater</b> than the average.',
      inp=IN_LIST, out='One integer.', lim='1 ≤ n ≤ 100, −10⁹ ≤ each number ≤ 10⁹',
      hints=['The second line holds all numbers at once. <code>a = list(map(int, input().split()))</code> puts them into a list, and <code>for x in a:</code> goes through it.',
             'You only know the average after you have seen all numbers. So go through the list twice: first add up, then count.',
             ('Stay with whole numbers! Instead of <code>x &gt; total / n</code> check <code>x * n &gt; total</code>. That is the same, but never rounded.',
              'total = 0\nfor x in a:\n    total = total + x\ncount = 0\nfor x in a:\n    if ...:\n        count = count + 1\nprint(count)')],
      code=LIST,
      sol='''
n = int(input())
a = list(map(int, input().split()))
total = 0
for x in a:
    total = total + x
count = 0
for x in a:
    if x * n > total:
        count = count + 1
print(count)
''',
      samples=['5\n4 8 6 2 10', '3\n5 5 5'],
      hidden=[('1\n7', 'one number is never above its own average'), ('4\n1 2 3 5', 'the average is not a whole number'), ('4\n-6 -1 -3 -2', 'negative numbers'),
              ('2\n1 2', 'one and a half in the middle'), ('6\n100 0 0 0 0 0', 'one number far above the others'), ('6\n0 9 9 9 9 9', 'one number far below the others'),
              ('10\n3 17 8 8 21 14 5 10 9 5', 'exactly on the average does not count')],
      bugs=['n=int(input())\na=list(map(int,input().split()))\nprint(sum(1 for x in a if x*n>=sum(a)))',
            'n=int(input())\na=list(map(int,input().split()))\nm=(max(a)+min(a))/2\nprint(sum(1 for x in a if x>m))'])
def _(n, *a):
    s = sum(a)
    up = [x for x in a if x * n > s]
    avg = decimal(s, n)
    if not up:
        return 0, f'The average is {avg}, and no number is greater than that.'
    return len(up), f'The sum is {s}, and {par(s)} ÷ {n} is {avg}. Greater than that: {seq(up)}. So the answer is {len(up)}.'


@prob('f18', 'Picture Frame', 'a shape with if',
      story='At the photo booth Bit prints picture frames: a border of # signs, and dots inside where the photo will go.',
      task='Read the height <var>h</var> and the width <var>w</var>. Print a frame with <var>h</var> rows and <var>w</var> signs in each row: '
           '<b>#</b> on the border and <b>.</b> (a dot) everywhere inside.',
      inp='Two lines: <var>h</var>, then <var>w</var>.', out='<var>h</var> rows. The lines count: each row must be on its own line.', lim='1 ≤ h, w ≤ 30',
      hints=['A place is on the border if it is in the first row, in the last row, in the first column or in the last column.',
             'Or think in rows: the first and the last row are full of <code>#</code>. Every row between them is <code>#</code>, some dots, <code>#</code>.',
             ('With two loops, one <code>if</code> decides for every place. (<code>end=""</code> prints nothing after the sign.)',
              'for r in range(h):\n    for c in range(w):\n        if r == 0 or r == h - 1 or ...:\n            print("#", end="")\n        else:\n            print(".", end="")\n    print()')],
      code='h = int(input())\nw = int(input())\n',
      sol='''
h = int(input())
w = int(input())
for r in range(h):
    for c in range(w):
        if r == 0 or r == h - 1 or c == 0 or c == w - 1:
            print("#", end="")
        else:
            print(".", end="")
    print()
''',
      samples=['4 6', '3 3'], lines=True,
      hidden=[('1 1', 'the smallest frame'), ('1 5', 'only one row'), ('5 1', 'only one column'), ('2 7', 'no room inside'), ('6 2', 'narrow, no room inside'),
              ('7 20', 'a wide frame'), ('30 30', 'the biggest frame')],
      bugs=['h=int(input())\nw=int(input())\nprint("#"*w)\nfor i in range(h-2): print("#"+"."*(w-2)+"#")\nprint("#"*w)',
            'h=int(input())\nw=int(input())\nfor r in range(h): print("#"*w)', 'h=int(input())\nw=int(input())\nprint("#"*w)\nfor i in range(h-2): print("#"+"."*(w-2)+"#")\nif h>1: print("#"*w)'])
def _(h, w):
    rows = ['#' * w if r in (0, h - 1) else '#' + '.' * (w - 2) + '#' * (w > 1) for r in range(h)]
    inside = max(0, h - 2) * max(0, w - 2)
    if not inside:
        return '\n'.join(rows), f'With {pl(h, "row")} and {pl(w, "column")}, every place is on the border. There is no room for dots.'
    return '\n'.join(rows), f'The first and the last row are full of #. The {pl(h - 2, "row")} between them {"has" if h == 3 else "have"} # at both ends and {pl(w - 2, "dot")} inside.'


@prob('f19', 'Count All the Squares', 'a sum of squares',
      story='On the giant chessboard in the park Bit sees squares everywhere: the small fields, but also bigger squares made of 4, 9 or more fields.',
      task='Read <var>n</var>. Print how many squares <b>of all sizes</b> a board with <var>n</var> × <var>n</var> fields has.',
      inp='One integer <var>n</var>.', out='One integer.', lim='0 ≤ n ≤ 10⁵',
      hints=['Draw a 3 × 3 board. It has 9 small squares, and one 3 × 3 square. But how many 2 × 2 squares?',
             'A 2 × 2 square can slide to 2 places from left to right and to 2 places from top to bottom: 2 × 2 = 4 of them. So 9 + 4 + 1 = 14 in total.',
             ('Do you see the pattern? 3² + 2² + 1².', 'count = 0\nfor k in range(1, n + 1):\n    count = count + ...\nprint(count)')],
      code=N1,
      sol='''
n = int(input())
count = 0
for k in range(1, n + 1):
    count = count + k * k
print(count)
''',
      samples=['2', '3'],
      hidden=[('1', 'a single field'), ('8', 'a real chessboard'), ('4', 'a small board'), ('10', 'ten by ten'), ('100', 'a hundred by a hundred'), ('100000', 'the biggest board'),
              ('0', 'a board without fields')],
      bugs=['n=int(input())\nprint(n*n+1)', 'n=int(input())\nc=0\nfor k in range(1,n): c+=k*k\nprint(c)', 'n=int(input())\nprint(n*n)',
            'n=int(input())\nc=1\nfor k in range(2,n+1): c+=k*k\nprint(c)'])
def _(n):
    s = n * (n + 1) * (2 * n + 1) // 6
    if n == 0:
        return 0, 'A board without fields has no squares at all: 0.'
    if n == 1:
        return 1, 'One field is one square, and there is nothing bigger.'
    if n <= 5:
        return s, ', '.join(f'{(n - k + 1) ** 2} of size {k} × {k}' for k in range(1, n + 1)) + f': {" + ".join(str(k * k) for k in range(n, 0, -1))} = {s}.'
    return s, f'There are {n}² = {n * n} squares of size 1 × 1, {n - 1}² = {(n - 1) ** 2} of size 2 × 2, and so on down to 1 of size {n} × {n}: {s} together.'


@prob('f20', 'Silver Medal', 'the two best so far',
      story='The gold medal goes to the best result of the day. But Bit has to find out who gets silver!',
      task='Read <var>n</var> results. Print the <b>second highest</b> result: the highest one that is smaller than the best. '
           'If there is no such result, because all are equal, print <b>NONE</b>.',
      inp=IN_LIST, out='One integer or NONE.', lim='1 ≤ n ≤ 100, −10⁹ ≤ each result ≤ 10⁹',
      hints=['If the results are 9, 9 and 7, gold is 9 and silver is 7. The second 9 is not silver: it is as good as gold.',
             'First find the highest result. Then go through the list once more, and find the highest of those that are smaller.',
             ('<code>None</code> is a good start value for “nothing found yet”.',
              'gold = max(a)\nsilver = None\nfor x in a:\n    if x < gold:\n        if silver is None or ...:\n            silver = x\nif silver is None:\n    print("NONE")\nelse:\n    print(silver)')],
      code=LIST,
      sol='''
n = int(input())
a = list(map(int, input().split()))
gold = max(a)
silver = None
for x in a:
    if x < gold:
        if silver is None or x > silver:
            silver = x
if silver is None:
    print("NONE")
else:
    print(silver)
''',
      samples=['5\n7 9 9 4 8', '3\n5 5 5'],
      hidden=[('1\n42', 'only one result'), ('2\n1 2', 'two results'), ('4\n10 3 5 1', 'gold comes first'), ('5\n1 2 3 4 5', 'gold comes last'), ('3\n-5 -1 -3', 'all negative'),
              ('4\n0 -7 0 -7', 'zero is the best'), ('6\n8 8 8 8 8 7', 'silver hides at the end'), ('9\n12 45 45 3 44 0 -9 45 44', 'both of them come more than once'),
              ('4\n-3 0 5 -1', 'zero comes second')],
      bugs=['n=int(input())\na=sorted(map(int,input().split()))\nprint(a[-2] if n>1 and a[-2]!=a[-1] else "NONE")',
            'n=int(input())\na=list(map(int,input().split()))\ng=s=0\nfor x in a:\n    if x>g: s=g; g=x\n    elif x>s and x<g: s=x\nprint(s if s else "NONE")',
            'n=int(input())\na=list(map(int,input().split()))\ng=a[0]\ns=None\nfor x in a:\n    if x>g: s=g; g=x\nprint("NONE" if s is None else s)',
            'n=int(input())\ng=s=None\nfor x in map(int,input().split()):\n    if g is None or x>g: s=g; g=x\n    elif x<g and (s is None or x>s): s=x\nprint(s if s else "NONE")'])
def _(n, *a):
    g = max(a)
    rest = [x for x in a if x < g]
    if not rest:
        return 'NONE', f'All results are {g}, so nobody comes second: NONE.' if n > 1 else 'There is only one result, so nobody comes second: NONE.'
    return max(rest), f'The best result is {g}. Smaller than that: {seq(rest)}. The highest of these is {max(rest)}.'


@prob('f21', 'Color Streak', 'a counter that starts over',
      story='The prize wheel stops on a color again and again. Every color has a number. When the same color comes many times in a row, the whole crowd gets excited!',
      task='Read the <var>n</var> colors in the order they came. Print the length of the longest streak: the most times that the same color came in a row.',
      inp=IN_LIST, out='One integer.', lim='1 ≤ n ≤ 100, 0 ≤ each color ≤ 9',
      hints=['Go through the list and compare each color with the one before it. The same? Then the streak grows by 1. Different? Then a new streak starts at 1.',
             'Remember the longest streak so far. Check it after <b>every</b> color, or you will miss a streak at the very end.',
             ('In code:', 'longest = streak = 1\nfor i in range(1, n):\n    if a[i] == a[i - 1]:\n        streak = streak + 1\n    else:\n        streak = ...\n    if streak > longest:\n        longest = streak\nprint(longest)')],
      code=LIST,
      sol='''
n = int(input())
a = list(map(int, input().split()))
longest = streak = 1
for i in range(1, n):
    if a[i] == a[i - 1]:
        streak = streak + 1
    else:
        streak = 1
    if streak > longest:
        longest = streak
print(longest)
''',
      samples=['7\n1 1 2 2 2 1 1', '4\n5 6 7 8'],
      hidden=[('1\n3', 'the wheel turned only once'), ('5\n4 4 4 4 4', 'always the same color'), ('6\n1 2 3 4 4 4', 'the longest streak is at the end'),
              ('6\n9 9 9 1 2 3', 'the longest streak is at the start'), ('8\n1 2 1 2 1 2 1 2', 'two colors taking turns'),
              ('9\n5 5 1 5 5 1 5 5 5', 'the same color in several streaks'), ('20\n3 3 1 1 1 1 2 2 5 5 5 5 5 1 1 7 7 7 7 3', 'a longer game'),
              ('6\n0 0 0 4 4 0', 'zero is a color, too')],
      bugs=['n=int(input())\na=list(map(int,input().split()))\nprint(max(a.count(x) for x in a))',
            'n=int(input())\na=list(map(int,input().split()))\nb=s=1\nfor i in range(1,n):\n    if a[i]==a[i-1]: s+=1\n    else:\n        b=max(b,s)\n        s=1\nprint(b)',
            'n=int(input())\na=list(map(int,input().split()))\nb=s=1\nfor i in range(1,n):\n    if a[i]==a[i-1]: s+=1\n    b=max(b,s)\nprint(b)',
            'n=int(input())\na=list(map(int,input().split()))\nlast=0\nb=s=1\nfor x in a:\n    s=s+1 if x==last else 1\n    b=max(b,s)\n    last=x\nprint(b)'])
def _(n, *a):
    runs, last = [], None
    for x in a:
        if x == last:
            runs[-1][1] += 1
        else:
            runs.append([x, 1])
        last = x
    x, m = max(runs, key=lambda r: r[1])
    if m == 1:
        return 1, 'No color comes twice in a row, so the longest streak is 1.' if n > 1 else 'There is only one color, so the streak has length 1.'
    return m, f'The longest streak is color {x}, {m} times in a row: {" ".join([str(x)] * m) if m <= 6 else f"{x} {x} {x} …"}.'


@prob('f22', 'Roller Coaster Hills', 'looking at both neighbors',
      story='From the top of every hill of the roller coaster you see the whole park. How many hills are there? (Where the height is negative, the track runs through a tunnel.)',
      task='Read the heights at <var>n</var> points of the track, from left to right. A point is the top of a hill if it is higher than the point just before it '
           '<b>and</b> higher than the point just after it. Print the number of hills. The first and the last point have only one neighbor, so they never count.',
      inp=IN_LIST, out='One integer.', lim='1 ≤ n ≤ 100, −1000 ≤ each height ≤ 1000',
      hints=['The point <code>a[i]</code> has the neighbors <code>a[i - 1]</code> and <code>a[i + 1]</code>. In a list, positions start at 0.',
             ('So which positions have two neighbors? Not 0, and not <var>n</var> − 1.',
              'hills = 0\nfor i in range(1, ...):\n    if a[i] > a[i - 1] and ...:\n        hills = hills + 1\nprint(hills)')],
      code=LIST,
      sol='''
n = int(input())
a = list(map(int, input().split()))
hills = 0
for i in range(1, n - 1):
    if a[i] > a[i - 1] and a[i] > a[i + 1]:
        hills = hills + 1
print(hills)
''',
      samples=['7\n1 5 2 4 4 6 3', '4\n1 2 3 4'],
      hidden=[('1\n9', 'only one point'), ('2\n3 7', 'two points'), ('3\n0 1 0', 'the smallest hill'), ('6\n2 5 5 2 7 7', 'flat tops are no hills'),
              ('9\n1 3 1 3 1 3 1 3 1', 'up and down all the time'), ('5\n9 1 1 1 9', 'the high points are at the ends'), ('12\n10 40 35 60 60 80 20 25 5 5 6 0', 'a longer track'),
              ('5\n-5 -2 -4 -1 -3', 'all in the tunnel'), ('3\n-1 0 -1', 'a hill at height 0'), ('6\n-3 4 -4 3 -9 9', 'up and down around 0'),
              ('4\n0 0 0 0', 'flat at height 0')],
      bugs=['n=int(input())\na=list(map(int,input().split()))\nprint(sum(1 for i in range(1,n-1) if a[i]>=a[i-1] and a[i]>=a[i+1]))',
            'n=int(input())\na=list(map(int,input().split()))\nprint(sum(1 for i in range(1,n-1) if a[i]>a[i-1]))',
            'n=int(input())\na=[-1]+list(map(int,input().split()))+[-1]\nprint(sum(1 for i in range(1,n+1) if a[i]>a[i-1] and a[i]>a[i+1]))',
            'n=int(input())\na=[abs(int(x)) for x in input().split()]\nprint(sum(1 for i in range(1,n-1) if a[i]>a[i-1] and a[i]>a[i+1]))'])
def _(n, *a):
    tops = [a[i] for i in range(1, n - 1) if a[i] > a[i - 1] and a[i] > a[i + 1]]
    if n < 3:
        return 0, f'With {pl(n, "point")}, no point has two neighbors: 0 hills.'
    if not tops:
        return 0, 'No point is higher than both of its neighbors, so there are 0 hills.'
    return len(tops), f'Higher than both neighbors: {seq(tops)}. That makes {pl(len(tops), "hill")}.'


@prob('f23', 'Snake Seats', 'rows that turn around',
      story='On the cinema ship, the seat numbers run like a snake: from left to right in the first row, from right to left in the second, then from left to right again.',
      task='Read the number of rows <var>r</var> and the seats in each row <var>s</var>. Print the seat plan. The numbers go from 1 to <var>r</var> × <var>s</var>, '
           'and every second row is printed backwards.',
      inp='Two lines: <var>r</var>, then <var>s</var>.', out='<var>r</var> rows with spaces between the numbers. The lines count: each row must be on its own line.',
      lim='1 ≤ r, s ≤ 12',
      hints=['With 4 seats in a row, row 1 has the numbers 1 to 4, row 2 has 5 to 8. In general, the last number of row <var>i</var> is <code>i * s</code>. And the first one?',
             'Is the row number odd or even? That decides the direction. For the other direction, let the range count down.',
             ('<code>print(x, end=" ")</code> stays on the same line, and <code>print()</code> ends it.',
              'for i in range(1, r + 1):\n    last = i * s\n    first = last - s + 1\n    if i % 2 == 1:\n        for x in range(first, last + 1):\n            print(x, end=" ")\n    else:\n        for x in range(...):\n            print(x, end=" ")\n    print()')],
      code='r = int(input())\ns = int(input())\n',
      sol='''
r = int(input())
s = int(input())
for i in range(1, r + 1):
    last = i * s
    first = last - s + 1
    if i % 2 == 1:
        for x in range(first, last + 1):
            print(x, end=" ")
    else:
        for x in range(last, first - 1, -1):
            print(x, end=" ")
    print()
''',
      samples=['3 4', '2 3'], lines=True,
      hidden=[('1 5', 'only one row'), ('5 1', 'only one seat in a row'), ('4 4', 'as long as wide'), ('1 1', 'one single seat'), ('6 2', 'narrow and long'), ('12 12', 'the biggest ship')],
      bugs=['r=int(input())\ns=int(input())\nfor i in range(r): print(*range(i*s+1,i*s+s+1))', 'r=int(input())\ns=int(input())\nfor i in range(r):\n    x=list(range(i*s+1,i*s+s+1))\n    print(*(x if i%2 else x[::-1]))',
            'r=int(input())\ns=int(input())\nfor i in range(1,r+1):\n    print(*(range(i*s-s+1,i*s+1) if i%2 else range(i*s,i*s-s+1,-1)))'])
def _(r, s):
    rows = []
    for i in range(r):
        x = list(range(i * s + 1, i * s + s + 1))
        rows.append(' '.join(map(str, x if i % 2 == 0 else x[::-1])))
    if r == 1:
        return rows[0], f'There is only one row, so nothing turns around: 1 to {s}.' if s > 1 else 'One row with one seat: just the number 1.'
    return '\n'.join(rows), f'Row 1 runs from 1 to {s}. Row 2 has the numbers {s + 1} to {2 * s}, printed backwards.' + (' Row 3 runs forward again.' if r > 2 else '') if s > 1 else \
        f'Every row has just one seat, so the numbers 1 to {r} stand below each other.'


@prob('f24', 'Coins for the Day', 'the lowest point',
      story='Bit plans a day in the park. Some stops cost coins, and at some stops Bit wins coins. How many coins should Bit bring from home?',
      task='Read the number of stops <var>n</var>, and then what happens at each stop: a positive number means that Bit wins so many coins, a negative number that Bit pays them. '
           'Print the smallest number of coins Bit must have at the start, so that it never has less than 0 coins on the way.',
      inp=IN_LIST, out='One integer.', lim='1 ≤ n ≤ 100, −1000 ≤ each number ≤ 1000',
      hints=['Pretend that Bit starts with 0 coins, and follow the stops one by one. Sometimes Bit has less than nothing. When is it worst?',
             'If the lowest point is −3, then 3 coins from home are just enough. If Bit never falls below 0, it needs no coins at all.',
             ('In code:', 'coins = 0\nlowest = 0\nfor x in a:\n    coins = coins + x\n    if ...:\n        lowest = coins\nprint(...)')],
      code=LIST,
      sol='''
n = int(input())
a = list(map(int, input().split()))
coins = 0
lowest = 0
for x in a:
    coins = coins + x
    if coins < lowest:
        lowest = coins
print(-lowest)
''',
      samples=['4\n5 -8 3 -2', '3\n4 -1 -2'],
      hidden=[('1\n-7', 'one stop that costs 7'), ('1\n7', 'one stop where Bit wins'), ('4\n-1 -2 -3 -4', 'Bit only pays'), ('5\n-5 20 -10 -4 -1', 'the first stop is the hardest'),
              ('5\n10 -4 -3 -2 -9', 'the last stop is the hardest'), ('3\n6 -6 1', 'down to exactly 0'), ('8\n3 -9 4 4 -8 10 -12 2', 'up and down'), ('100\n' + ' '.join(['-1000'] * 100), 'a very expensive day'),
              ('4\n0 -3 0 3', 'some stops are free'), ('2\n0 0', 'everything is free')],
      bugs=['n=int(input())\na=list(map(int,input().split()))\nprint(max(0,-sum(a)))', 'n=int(input())\na=list(map(int,input().split()))\nprint(-sum(x for x in a if x<0))',
            'n=int(input())\na=list(map(int,input().split()))\nc=0\nl=a[0]\nfor x in a:\n    c+=x\n    l=min(l,c)\nprint(-l)', 'n=int(input())\na=list(map(int,input().split()))\nprint(max(0,-min(a)))'])
def _(n, *a):
    c, pts = 0, []
    for x in a:
        c += x
        pts.append(c)
    lo = min(pts)
    if lo >= 0:
        return 0, f'Starting with 0 coins, Bit has {seq(pts)} after the {"stop" if n == 1 else "stops"}. That is never below 0, so no coins are needed.'
    return -lo, f'Starting with 0 coins, Bit would have {seq(pts)} after the {"stop" if n == 1 else "stops"}. The lowest point is {lo}, so Bit needs {pl(-lo, "coin")}.'


@prob('f25', 'Tandem Pairs', 'every pair',
      story='Two kids ride a tandem bike together, and the bike runs best if they weigh exactly <var>s</var> kilos together.',
      task='Read the number of kids <var>n</var>, the perfect weight <var>s</var>, and the weights of the <var>n</var> kids. '
           'Print how many different pairs of kids weigh exactly <var>s</var> together.',
      inp='Three lines: <var>n</var>, then <var>s</var>, then the <var>n</var> weights with spaces between them.', out='One integer.',
      lim='1 ≤ n ≤ 100, 1 ≤ s ≤ 1000, 1 ≤ each weight ≤ 500',
      hints=['Kid 1 with kid 2 is the same pair as kid 2 with kid 1, and nobody rides with themselves. Two kids of the same weight are still two different kids.',
             ('So let the second kid <var>j</var> always come after the first kid <var>i</var>, as in Every Match.',
              'pairs = 0\nfor i in range(n):\n    for j in range(..., n):\n        if ...:\n            pairs = pairs + 1\nprint(pairs)')],
      code='n = int(input())\ns = int(input())\na = list(map(int, input().split()))\n',
      sol='''
n = int(input())
s = int(input())
a = list(map(int, input().split()))
pairs = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] + a[j] == s:
            pairs = pairs + 1
print(pairs)
''',
      samples=['5\n60\n25 35 30 30 35', '4\n100\n20 30 40 50'],
      hidden=[('1\n40\n20', 'one kid alone'), ('2\n70\n30 40', 'two kids, a perfect pair'), ('3\n80\n40 30 20', 'nobody rides with themselves'),
              ('5\n50\n25 25 25 25 25', 'all weigh the same'), ('4\n90\n45 45 44 46', 'two different ways to make 90'),
              ('6\n61\n30 31 30 31 30 31', 'every light one fits every heavy one'), ('12\n75\n40 35 20 55 38 37 36 39 35 40 1 74', 'a longer line')],
      bugs=['n=int(input())\ns=int(input())\na=list(map(int,input().split()))\nprint(sum(1 for i in range(n) for j in range(n) if a[i]+a[j]==s))',
            'n=int(input())\ns=int(input())\na=list(map(int,input().split()))\nprint(sum(1 for i in range(n) for j in range(i,n) if a[i]+a[j]==s))',
            'n=int(input())\ns=int(input())\na=list(map(int,input().split()))\nprint(sum(1 for i in range(n-1) if a[i]+a[i+1]==s))',
            'n=int(input())\ns=int(input())\na=set(map(int,input().split()))\nprint(sum(1 for x in a if s-x in a and x<=s-x))'])
def _(n, s, *a):
    ps = [(a[i], a[j]) for i in range(n) for j in range(i + 1, n) if a[i] + a[j] == s]
    if not ps:
        return 0, f'No two kids weigh exactly {s} kilos together.' if n > 1 else 'One kid alone cannot make a pair.'
    kinds = {}
    for p in ps:
        p = tuple(sorted(p))
        kinds[p] = kinds.get(p, 0) + 1
    return len(ps), f'{", ".join(f"{x} + {y}" + (f" ({c} times)" if c > 1 else "") for (x, y), c in list(kinds.items())[:5])}: {pl(len(ps), "pair")} with the sum {s}.'


@prob('f26', 'The Best Days', 'boss · a window that slides', boss=True,
      story='Boss level! The park director comes in with a long list: the profit of every day. “Which <var>k</var> days in a row were our best ones?”',
      task='Read the number of days <var>n</var>, the length <var>k</var>, and the profit of each day (negative on rainy days). Find the <var>k</var> days <b>in a row</b> '
           'with the biggest total. Print this total and the number of the first of these days. If several stretches are equally good, choose the earliest. Days are numbered from 1.',
      inp='Three lines: <var>n</var>, then <var>k</var>, then the <var>n</var> profits with spaces between them.', out='Two integers: the total and the first day.',
      lim='1 ≤ k ≤ n ≤ 100, −1000 ≤ each profit ≤ 1000',
      hints=['How many stretches are there? With 6 days and <var>k</var> = 3 they start on day 1, 2, 3 or 4. In general, the last one starts on day <var>n</var> − <var>k</var> + 1.',
             'You can add up every stretch with an inner loop. There is a faster way, too: when the window slides one day on, one day leaves it and one new day comes in.',
             ('The first window is the start value, because all totals may be negative.',
              'total = sum(a[:k])\nbest = total\nday = 1\nfor i in range(k, n):\n    total = total + a[i] - ...\n    if ...:\n        best = total\n        day = i - k + 2\nprint(best, day)')],
      code='n = int(input())\nk = int(input())\na = list(map(int, input().split()))\n',
      sol='''
n = int(input())
k = int(input())
a = list(map(int, input().split()))
total = sum(a[:k])
best = total
day = 1
for i in range(k, n):
    total = total + a[i] - a[i - k]
    if total > best:
        best = total
        day = i - k + 2
print(best, day)
''',
      samples=['6\n3\n4 2 7 1 8 3', '4\n2\n-5 -2 -3 -4'],
      hidden=[('1\n1\n-9', 'one single day'), ('5\n5\n1 2 3 4 5', 'the whole season'), ('5\n1\n3 9 -2 9 4', 'the best single day'), ('6\n2\n9 9 1 2 3 4', 'right at the start'),
              ('6\n2\n1 2 3 4 9 9', 'right at the end'), ('7\n3\n5 5 5 5 5 5 5', 'all stretches are equal'), ('8\n4\n-1 -1 -1 -1 -1 -1 -1 -2', 'nothing but rain'),
              ('15\n5\n12 -4 30 8 0 25 -10 14 14 -3 40 -20 6 17 21', 'a longer season')],
      bugs=['n=int(input())\nk=int(input())\na=list(map(int,input().split()))\nb=0\nd=1\nfor i in range(n-k+1):\n    t=sum(a[i:i+k])\n    if t>b: b=t; d=i+1\nprint(b,d)',
            'n=int(input())\nk=int(input())\na=list(map(int,input().split()))\nb=sum(a[:k])\nd=1\nfor i in range(n-k):\n    t=sum(a[i:i+k])\n    if t>b: b=t; d=i+1\nprint(b,d)',
            'n=int(input())\nk=int(input())\na=list(map(int,input().split()))\nb=sum(a[:k])\nd=1\nfor i in range(n-k+1):\n    t=sum(a[i:i+k])\n    if t>=b: b=t; d=i+1\nprint(b,d)',
            'n=int(input())\nk=int(input())\na=list(map(int,input().split()))\nprint(sum(sorted(a)[-k:]),1)'])
def _(n, k, *a):
    ts = [sum(a[i:i + k]) for i in range(n - k + 1)]
    b = max(ts)
    d = ts.index(b)
    if n == k:
        return (b, 1), f'There is only one stretch of {pl(k, "day")}: the whole season, {plus(a)} = {b}.' if n > 1 else f'There is only one day, with {b}.'
    if k == 1:
        return (b, d + 1), f'With k = 1 it is just the best single day: {b} on day {d + 1}.'
    return (b, d + 1), f'The totals of {k} days in a row are {seq(ts)}. The biggest one is {b} = {plus(a[d:d + k])}, and it starts on day {d + 1}.'
