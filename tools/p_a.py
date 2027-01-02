# World 1, Sprout Meadow: if / elif / else (new levels a1-a10)
from core import prob, par, pl

I2 = 'a = int(input())\nb = int(input())\n'
I3 = 'a = int(input())\nb = int(input())\nc = int(input())\n'


@prob('a1', 'Ticket Price', 'elif chains',
      story='The meadow cinema has a price board by the door. Little kids get in free, even babies who are not born yet: their age is below 0!',
      task='Read a visitor’s age. A ticket costs <b>0</b> coins for ages under 5, <b>5</b> coins for ages 5 to 12, '
           '<b>10</b> coins for ages 13 to 59, and <b>6</b> coins for ages 60 and up. Print the price.',
      inp='One integer: the age.', out='One integer: the price in coins.', lim='−1 ≤ age ≤ 120',
      hints=['Check the age groups from youngest to oldest. As soon as one condition is true, Python skips every <code>elif</code> below it.',
             ('Because the groups are checked in order, the second test only needs <code>age &lt;= 12</code>: anyone under 5 was already caught.',
              'if age < 5:\n    print(0)\nelif age <= 12:\n    print(5)\n# two more groups to go…')],
      code='age = int(input())\n',
      sol='''
age = int(input())
if age < 5:
    print(0)
elif age <= 12:
    print(5)
elif age <= 59:
    print(10)
else:
    print(6)
''',
      samples=['4', '30'],
      hidden=[('5', 'exactly 5'), ('12', 'exactly 12'), ('13', 'exactly 13'), ('59', 'exactly 59'), ('60', 'exactly 60'),
              ('0', 'a newborn baby'), ('95', 'a great-grandma'), ('-1', 'a baby who is not born yet')],
      bugs=['age=int(input())\nif age<5: print(0)\nelif age<12: print(5)\nelif age<59: print(10)\nelse: print(6)',
            'age=int(input())\nif 0<=age<5: print(0)\nelif age<=12: print(5)\nelif age<=59: print(10)\nelse: print(6)'])
def _(age):
    if age < 5:
        return 0, f'Age {age} is under 5, so the ticket is free: 0 coins.'
    if age <= 12:
        return 5, f'Age {age} is from 5 to 12, so the ticket costs 5 coins.'
    if age <= 59:
        return 10, f'Age {age} is from 13 to 59, so the ticket costs 10 coins.'
    return 6, f'Age {age} is 60 or more, so the ticket costs 6 coins.'


@prob('a2', 'Speed Check', 'comparing',
      story='Turbo the tortoise got a rocket skateboard, and now the meadow road needs a speed camera.',
      task='Read the speed limit <var>L</var> and a skateboard’s speed <var>s</var>. Print <b>OK</b> if <var>s</var> is not above the limit, '
           '<b>WARNING</b> if it is above the limit by 10 or less, and <b>FINE</b> if it is more than 10 above the limit. '
           'A negative speed means that the skateboard rolls backwards.',
      inp='Two lines: <var>L</var>, then <var>s</var>.', out='OK, WARNING or FINE.', lim='1 ≤ L ≤ 300, −300 ≤ s ≤ 300',
      hints=['How far over the limit is the skateboard? That is <code>s - L</code>.',
             ('Check the OK case first. If the speed is not OK, look at how far over it is.',
              'if s <= L:\n    print("OK")\nelif s - L <= 10:\n    ...\nelse:\n    ...')],
      code='L = int(input())\ns = int(input())\n',
      sol='''
L = int(input())
s = int(input())
if s <= L:
    print("OK")
elif s - L <= 10:
    print("WARNING")
else:
    print("FINE")
''',
      samples=['50 45', '50 57'],
      hidden=[('50 50', 'exactly at the limit'), ('50 60', 'exactly 10 over'), ('50 61', '11 over'), ('30 100', 'way too fast'),
              ('80 81', 'just 1 over'), ('100 1', 'very slow'), ('50 0', 'standing still'), ('50 -70', 'fast, but backwards')],
      bugs=['L=int(input())\ns=int(input())\nif s<L: print("OK")\nelif s-L<=10: print("WARNING")\nelse: print("FINE")',
            'L=int(input())\ns=int(input())\nif s<=L: print("OK")\nelif s-L<10: print("WARNING")\nelse: print("FINE")',
            'L=int(input())\ns=abs(int(input()))\nif s<=L: print("OK")\nelif s-L<=10: print("WARNING")\nelse: print("FINE")'])
def _(L, s):
    if s <= L:
        return 'OK', f'{s} is not above the limit {L}: OK.'
    over = s - L
    if over <= 10:
        return 'WARNING', f'{s} is {over} above the limit {L}. That is 10 or less: WARNING.'
    return 'FINE', f'{s} is {over} above the limit {L}. That is more than 10: FINE.'


@prob('a3', 'Closest to 100', 'abs()',
      story='Two friends throw beanbags at a long number line painted on the grass. The target is the number 100.',
      task='Read the two landing spots <var>a</var> and <var>b</var>. Print <b>FIRST</b> if <var>a</var> is closer to 100, '
           '<b>SECOND</b> if <var>b</var> is closer, and <b>TIE</b> if both are equally close.',
      inp='Two lines: <var>a</var>, then <var>b</var>.', out='FIRST, SECOND or TIE.', lim='−1000 ≤ a, b ≤ 1000',
      hints=['The distance from <var>x</var> to 100 is <code>abs(x - 100)</code>. It is never negative, whichever side of 100 you land on.',
             ('Work out both distances first, then compare them.',
              'da = abs(a - 100)\ndb = abs(b - 100)\nif da < db:\n    print("FIRST")\n# two more cases…')],
      code=I2,
      sol='''
a = int(input())
b = int(input())
da = abs(a - 100)
db = abs(b - 100)
if da < db:
    print("FIRST")
elif db < da:
    print("SECOND")
else:
    print("TIE")
''',
      samples=['90 104', '97 103'],
      hidden=[('100 0', 'a bullseye'), ('150 60', 'both far away'), ('110 95', 'different sides'), ('99 102', 'very close'),
              ('100 100', 'two bullseyes'), ('0 200', 'the same distance on both sides'), ('120 70', 'first wins'), ('-50 30', 'left of 0'),
              ('-20 -90', 'two negative numbers'), ('-800 1000', 'very far away')],
      bugs=['a=int(input())\nb=int(input())\nif a>b: print("FIRST")\nelif b>a: print("SECOND")\nelse: print("TIE")',
            'a=int(input())\nb=int(input())\nda=a-100\ndb=b-100\nif da<db: print("FIRST")\nelif db<da: print("SECOND")\nelse: print("TIE")',
            'a=abs(int(input()))\nb=abs(int(input()))\nda=abs(a-100)\ndb=abs(b-100)\nif da<db: print("FIRST")\nelif db<da: print("SECOND")\nelse: print("TIE")'])
def _(a, b):
    da, db = abs(a - 100), abs(b - 100)
    head = f'{a} is {da} away from 100 and {b} is {db} away.'
    if da < db:
        return 'FIRST', head + f' {da} is smaller: FIRST.'
    if db < da:
        return 'SECOND', head + f' {db} is smaller: SECOND.'
    return 'TIE', head + ' Equally close: TIE.'


@prob('a4', 'Glass Elevator', 'elif chains',
      story='Bit rides the glass elevator of the tallest tree house in the meadow. Floors below 0 are underground.',
      task='The elevator is on floor <var>a</var>, and someone presses the button on floor <var>b</var>. Print <b>UP</b> and the number of floors '
           'to travel if <var>b</var> is higher, <b>DOWN</b> and the number of floors if it is lower, or <b>STAY</b> if it is the same floor.',
      inp='Two lines: <var>a</var>, then <var>b</var>.', out='UP k or DOWN k (a word, a space, a number), or STAY.', lim='−10 ≤ a, b ≤ 100',
      hints=['Going up, the distance is <code>b - a</code>. Going down it is <code>a - b</code>. Both are positive numbers.',
             ('<code>print("UP", 5)</code> prints <code>UP 5</code>, with a space in between.',
              'if b > a:\n    print("UP", b - a)\nelif ...:\n    ...\nelse:\n    print("STAY")')],
      code=I2,
      sol='''
a = int(input())
b = int(input())
if b > a:
    print("UP", b - a)
elif b < a:
    print("DOWN", a - b)
else:
    print("STAY")
''',
      samples=['2 7', '6 1'],
      hidden=[('4 4', 'same floor'), ('-2 3', 'from underground'), ('0 -3', 'down to the basement'), ('10 9', 'one floor down'),
              ('-10 100', 'bottom to top'), ('-5 -1', 'underground, going up'), ('5 0', 'down to floor 0'), ('-3 0', 'up to floor 0')],
      bugs=['a=int(input())\nb=int(input())\nif b>a: print("UP", b-a)\nelif b<a: print("DOWN", b-a)\nelse: print("STAY")'])
def _(a, b):
    if b > a:
        return f'UP {b - a}', f'Floor {b} is above floor {a}: {b} − {par(a)} = {b - a} floors up.'
    if b < a:
        return f'DOWN {a - b}', f'Floor {b} is below floor {a}: {a} − {par(b)} = {a - b} floors down.'
    return 'STAY', f'The elevator is already on floor {a}: STAY.'


@prob('a5', 'Season Finder', 'or',
      story='The meadow’s flower clock shows the month as a number, and the bees want to know the season. When the clock is broken, it shows nonsense.',
      task='Read a number <var>m</var>. The months go from 1 (January) to 12 (December). Print <b>WINTER</b> for months 12, 1 and 2, '
           '<b>SPRING</b> for 3 to 5, <b>SUMMER</b> for 6 to 8 and <b>AUTUMN</b> for 9 to 11. If there is no month with this number, print <b>NONE</b>.',
      inp='One integer <var>m</var>.', out='WINTER, SPRING, SUMMER, AUTUMN or NONE.', lim='−100 ≤ m ≤ 100',
      hints=['A number below 1 or above 12 is no month. Catch it first, then only real months are left.',
             'Winter is the odd one out: it is month 12 <b>or</b> months 1 and 2. Join the two parts with <code>or</code>.',
             ('Once winter is handled, the other seasons are simple ranges.',
              'if m < 1 or m > 12:\n    print("NONE")\nelif m == 12 or m <= 2:\n    print("WINTER")\nelif m <= 5:\n    ...')],
      code='m = int(input())\n',
      sol='''
m = int(input())
if m < 1 or m > 12:
    print("NONE")
elif m == 12 or m <= 2:
    print("WINTER")
elif m <= 5:
    print("SPRING")
elif m <= 8:
    print("SUMMER")
else:
    print("AUTUMN")
''',
      samples=['4', '12'],
      hidden=[('1', 'January'), ('2', 'February'), ('3', 'March'), ('5', 'May'), ('6', 'June'), ('8', 'August'),
              ('9', 'September'), ('11', 'November'), ('0', 'there is no month 0'), ('-1', 'a negative number'), ('13', 'one month too many'),
              ('-12', '12 with a minus sign')],
      bugs=['m=int(input())\nif m<=2: print("WINTER")\nelif m<=5: print("SPRING")\nelif m<=8: print("SUMMER")\nelse: print("AUTUMN")',
            'm=int(input())\nif m==12 or m<=2: print("WINTER")\nelif m<=5: print("SPRING")\nelif m<=8: print("SUMMER")\nelse: print("AUTUMN")',
            'm=int(input())\nif m>12: print("NONE")\nelif m==12 or m<=2: print("WINTER")\nelif m<=5: print("SPRING")\nelif m<=8: print("SUMMER")\nelse: print("AUTUMN")'])
def _(m):
    if not 1 <= m <= 12:
        return 'NONE', f'There is no month {m}, because the months go from 1 to 12: NONE.'
    if m == 12 or m <= 2:
        return 'WINTER', f'Month {m} is one of 12, 1, 2: WINTER.' + (' Winter wraps around the new year!' if m == 12 else '')
    if m <= 5:
        return 'SPRING', f'Month {m} is one of 3, 4, 5: SPRING.'
    if m <= 8:
        return 'SUMMER', f'Month {m} is one of 6, 7, 8: SUMMER.'
    return 'AUTUMN', f'Month {m} is one of 9, 10, 11: AUTUMN.'


@prob('a6', 'Time of Day', '% 24',
      story='Bit’s alarm clock only knows the hours 0 to 23. After 23 comes 0 again.',
      task='It is <var>h</var> o’clock now. Work out the hour <var>k</var> hours later (or earlier, if <var>k</var> is negative), then print it followed by the part of the day: '
           '<b>MORNING</b> for hours 5 to 11, <b>AFTERNOON</b> for 12 to 17, <b>EVENING</b> for 18 to 21 and <b>NIGHT</b> for 22 to 4.',
      inp='Two lines: <var>h</var>, then <var>k</var>.', out='The new hour and the part of the day, like 14 AFTERNOON.',
      lim='0 ≤ h ≤ 23, −100 ≤ k ≤ 100',
      hints=['Adding can go past midnight: 20 + 6 = 26, which is really hour 2. <code>(h + k) % 24</code> wraps the clock around. In Python that works below 0, too: <code>-2 % 24</code> is 22.',
             ('NIGHT is whatever is left over, so it can go in the <code>else</code>.',
              't = (h + k) % 24\nif 5 <= t <= 11:\n    print(t, "MORNING")\nelif ...')],
      code='h = int(input())\nk = int(input())\n',
      sol='''
h = int(input())
k = int(input())
t = (h + k) % 24
if 5 <= t <= 11:
    print(t, "MORNING")
elif 12 <= t <= 17:
    print(t, "AFTERNOON")
elif 18 <= t <= 21:
    print(t, "EVENING")
else:
    print(t, "NIGHT")
''',
      samples=['9 5', '20 6'],
      hidden=[('0 0', 'midnight'), ('4 1', 'exactly 5'), ('11 1', 'exactly noon'), ('17 1', 'exactly 18'), ('21 1', 'exactly 22'),
              ('23 48', 'two whole days later'), ('10 30', 'more than a day'), ('3 0', 'no hours added'), ('3 -5', 'back before midnight'),
              ('12 -1', 'one hour earlier'), ('0 -24', 'exactly one day earlier'), ('10 -50', 'more than two days earlier')],
      bugs=['h=int(input())\nk=int(input())\nt=h+k\nif 5<=t<=11: print(t,"MORNING")\nelif 12<=t<=17: print(t,"AFTERNOON")\n'
            'elif 18<=t<=21: print(t,"EVENING")\nelse: print(t,"NIGHT")',
            'h=int(input())\nk=int(input())\nt=h+k\nwhile t>=24: t-=24\nif 5<=t<=11: print(t,"MORNING")\nelif 12<=t<=17: print(t,"AFTERNOON")\nelif 18<=t<=21: print(t,"EVENING")\nelse: print(t,"NIGHT")'])
def _(h, k):
    u = h + k
    t = u % 24
    s = f'{h} + {k} = {u}' if k >= 0 else f'{h} − {-k} = {u}'
    s += f' goes past midnight: {u} % 24 = {t}.' if u >= 24 else f' goes back before midnight: {u} % 24 = {t}.' if u < 0 else '.'
    part = 'MORNING' if 5 <= t <= 11 else 'AFTERNOON' if 12 <= t <= 17 else 'EVENING' if 18 <= t <= 21 else 'NIGHT'
    rng = {'MORNING': 'from 5 to 11', 'AFTERNOON': 'from 12 to 17', 'EVENING': 'from 18 to 21', 'NIGHT': 'from 22 to 4'}[part]
    return f'{t} {part}', s + f' Hour {t} is {rng}: {t} {part}.'


@prob('a7', 'Middle Number', 'and · or',
      story='Three bunnies line up by height for a photo. Who stands in the middle?',
      task='Read three different numbers. Print the one in the middle: not the smallest and not the largest.',
      inp='Three lines with one number each.', out='The middle number.', lim='−1000 ≤ each number ≤ 1000, all three are different',
      hints=['<var>b</var> is in the middle when <code>a &lt; b &lt; c</code> or <code>c &lt; b &lt; a</code>. Python lets you chain comparisons like that!',
             ('If <var>b</var> is not in the middle, test <var>a</var> the same way. If neither is, it must be <var>c</var>.',
              'if a < b < c or c < b < a:\n    print(b)\nelif ...:\n    print(a)\nelse:\n    print(c)')],
      code=I3,
      sol='''
a = int(input())
b = int(input())
c = int(input())
if a < b < c or c < b < a:
    print(b)
elif b < a < c or c < a < b:
    print(a)
else:
    print(c)
''',
      samples=['5 1 9', '10 30 20'],
      hidden=[('1 2 3', 'already sorted'), ('3 2 1', 'backwards'), ('2 3 1', 'middle first'), ('2 1 3', 'middle first again'),
              ('-5 0 5', 'zero in the middle'), ('100 -100 7', 'negative numbers'), ('8 9 1', 'middle at the start'),
              ('-7 -2 -9', 'all three are negative'), ('0 -4 6', 'zero at the start'), ('3 8 0', 'zero at the end')],
      bugs=['a=int(input())\nb=int(input())\nc=int(input())\nif a<b<c: print(b)\nelif b<a<c: print(a)\nelse: print(c)'])
def _(a, b, c):
    lo, mid, hi = sorted((a, b, c))
    return mid, f'From small to big the numbers are {lo}, {mid}, {hi}. The middle one is {mid}.'


@prob('a8', 'Rock, Paper, Scissors', 'and · or',
      story='Bit and a squirrel play rock, paper, scissors, and they need a referee program!',
      task='Each player shows <b>1</b> (rock), <b>2</b> (paper) or <b>3</b> (scissors). Rock beats scissors, scissors beat paper, '
           'and paper beats rock. Read the first player’s choice, then the second’s, and print <b>FIRST</b>, <b>SECOND</b> or <b>DRAW</b>.',
      inp='Two lines: the first player’s choice, then the second’s.', out='FIRST, SECOND or DRAW.', lim='Each choice is 1, 2 or 3',
      hints=['There are only three ways for the first player to win: 1 against 3, 2 against 1, and 3 against 2.',
             ('Handle the draw first. Then list the three winning pairs, joined with <code>or</code>.',
              'if a == b:\n    print("DRAW")\nelif (a == 1 and b == 3) or ...:\n    print("FIRST")\nelse:\n    print("SECOND")')],
      code=I2,
      sol='''
a = int(input())
b = int(input())
if a == b:
    print("DRAW")
elif (a == 1 and b == 3) or (a == 2 and b == 1) or (a == 3 and b == 2):
    print("FIRST")
else:
    print("SECOND")
''',
      samples=['1 3', '1 2'],
      hidden=[('2 2', 'a draw'), ('3 2', 'scissors and paper'), ('2 1', 'paper and rock'), ('3 1', 'scissors and rock'),
              ('2 3', 'paper and scissors'), ('1 1', 'two rocks'), ('3 3', 'two scissors')],
      bugs=['a=int(input())\nb=int(input())\nif a==b: print("DRAW")\nelif a>b: print("FIRST")\nelse: print("SECOND")'])
def _(a, b):
    N = {1: 'rock', 2: 'paper', 3: 'scissors'}
    if a == b:
        return 'DRAW', f'Both show {N[a]}: DRAW.'
    if (a, b) in {(1, 3), (2, 1), (3, 2)}:
        return 'FIRST', f'The first player’s {N[a]} beats {N[b]}: FIRST.'
    return 'SECOND', f'The second player’s {N[b]} beats {N[a]}: SECOND.'


@prob('a9', 'Triangle Sticks', 'and',
      story='Bit found three sticks and wants to build a triangle fence for the ladybugs.',
      task='Read three stick lengths. They make a triangle only if every two sticks together are longer than the third one: '
           'a + b &gt; c, a + c &gt; b and b + c &gt; a. Print <b>YES</b> or <b>NO</b>. '
           'Somebody may have typed a length of 0 or less by mistake. Then the answer is <b>NO</b>, too.',
      inp='Three lines with one length each.', out='YES or NO.', lim='−1000 ≤ each number ≤ 1000',
      hints=['Write down all three checks and join them with <code>and</code>. All three must be true. With a length of 0 or less, one of them fails by itself.',
             ('Sticks 1, 2 and 3 do NOT make a triangle: 1 + 2 is exactly 3, so the triangle would be flat.',
              'if a + b > c and ... and ...:\n    print("YES")\nelse:\n    print("NO")')],
      code=I3,
      sol='''
a = int(input())
b = int(input())
c = int(input())
if a + b > c and a + c > b and b + c > a:
    print("YES")
else:
    print("NO")
''',
      samples=['3 4 5', '1 2 5'],
      hidden=[('1 2 3', 'a flat triangle'), ('5 5 5', 'all equal'), ('10 1 1', 'long first stick'), ('1 10 1', 'long middle stick'),
              ('2 2 3', 'two equal sticks'), ('7 3 5', 'mixed order'), ('100 50 49', 'just too short'), ('0 5 5', 'a length of 0'),
              ('-3 4 5', 'a negative length'), ('0 0 0', 'only zeros'), ('-4 -4 -4', 'equal, but negative')],
      bugs=['a=int(input())\nb=int(input())\nc=int(input())\nprint("YES" if a+b>c else "NO")',
            'a=int(input())\nb=int(input())\nc=int(input())\nprint("YES" if a+b>=c and a+c>=b and b+c>=a else "NO")',
            'a=abs(int(input()))\nb=abs(int(input()))\nc=abs(int(input()))\nprint("YES" if a+b>c and a+c>b and b+c>a else "NO")'])
def _(a, b, c):
    lo, mid, hi = sorted((a, b, c))
    if lo <= 0:
        return 'NO', f'A stick is longer than 0, so {lo} is no real length. The checks notice it: {lo} + {par(mid)} = {lo + mid} is not more than {hi}. NO.'
    if lo + mid > hi:
        return 'YES', f'Even the two shortest sticks, {lo} + {mid} = {lo + mid}, are longer than the longest one, {hi}. Every check passes: YES.'
    if lo + mid == hi:
        return 'NO', f'The two shorter sticks give {lo} + {mid} = {hi}, exactly the longest stick. The triangle would be flat: NO.'
    return 'NO', f'The two shorter sticks give only {lo} + {mid} = {lo + mid}, less than the longest stick, {hi}. They can’t meet: NO.'


@prob('a10', 'Triangle Types', 'order of checks',
      story='The ladybugs want to know what kind of triangle Bit built for them.',
      task='Read three side lengths. If they cannot make a triangle (see Triangle Sticks), or if a length is 0 or less, print <b>NONE</b>. Otherwise print '
           '<b>EQUILATERAL</b> if all three sides are equal, <b>ISOSCELES</b> if exactly two are equal, and <b>SCALENE</b> if all three are different.',
      inp='Three lines with one length each.', out='NONE, EQUILATERAL, ISOSCELES or SCALENE.', lim='−1000 ≤ each number ≤ 1000',
      hints=['Check NONE first! Only a real triangle gets a type.',
             'All equal: <code>a == b == c</code>. Two equal: <code>a == b or b == c or a == c</code>, checked after the all-equal case.',
             ('Put it together in the right order:',
              'if not (a + b > c and a + c > b and b + c > a):\n    print("NONE")\nelif a == b == c:\n    print("EQUILATERAL")\nelif ...:\n    print("ISOSCELES")\nelse:\n    ...')],
      code=I3,
      sol='''
a = int(input())
b = int(input())
c = int(input())
if not (a + b > c and a + c > b and b + c > a):
    print("NONE")
elif a == b == c:
    print("EQUILATERAL")
elif a == b or b == c or a == c:
    print("ISOSCELES")
else:
    print("SCALENE")
''',
      samples=['5 5 5', '3 4 5'],
      hidden=[('5 5 8', 'two equal sides'), ('8 5 5', 'equal sides at the end'), ('5 8 5', 'equal sides apart'),
              ('2 2 4', 'flat, with two equal sides'), ('1 2 10', 'no triangle'), ('6 7 8', 'all different'), ('10 10 1', 'tall and thin'),
              ('0 0 0', 'equal, but all 0'), ('-5 -5 -5', 'equal, but negative'), ('0 7 7', 'one side is 0'), ('-3 4 5', 'a negative length')],
      bugs=['a=int(input())\nb=int(input())\nc=int(input())\nif a==b==c: print("EQUILATERAL")\nelif a==b or b==c or a==c: print("ISOSCELES")\n'
            'elif a+b>c and a+c>b and b+c>a: print("SCALENE")\nelse: print("NONE")',
            'a=abs(int(input()))\nb=abs(int(input()))\nc=abs(int(input()))\nif not (a+b>c and a+c>b and b+c>a): print("NONE")\nelif a==b==c: print("EQUILATERAL")\nelif a==b or b==c or a==c: print("ISOSCELES")\nelse: print("SCALENE")'])
def _(a, b, c):
    lo, mid, hi = sorted((a, b, c))
    if lo <= 0:
        return 'NONE', f'A side is longer than 0, so {lo} is no real length. No triangle: NONE.'
    if lo + mid <= hi:
        return 'NONE', f'The two shorter sides give {lo} + {mid} = {lo + mid}, which is not more than {hi}. No triangle: NONE.'
    if a == b == c:
        return 'EQUILATERAL', f'All three sides are {a}: EQUILATERAL.'
    if a == b or b == c or a == c:
        e = a if a in (b, c) else b
        return 'ISOSCELES', f'It is a real triangle ({lo} + {mid} > {hi}), and exactly two sides are equal ({e} and {e}): ISOSCELES.'
    return 'SCALENE', f'It is a real triangle ({lo} + {mid} > {hi}), and all three sides are different: SCALENE.'
