# World 4, Geometric Galaxy: geometric progressions (new levels d1-d10)
from fractions import Fraction
from core import prob, pl, chain, par


@prob('d1', 'Space Bacteria', 'doubling',
      story='A space lab grows friendly glowing bacteria. Every hour each one splits in two, so the colony doubles.',
      task='The colony starts with <var>a</var> bacteria. Read <var>a</var> and the number of hours <var>n</var>, and print how many bacteria there are after <var>n</var> hours.',
      inp='Two lines: <var>a</var>, then <var>n</var>.', out='One integer.', lim='0 ≤ a ≤ 1000, 0 ≤ n ≤ 60',
      hints=['After 1 hour there are a × 2 bacteria, after 2 hours a × 2 × 2, after 3 hours a × 2 × 2 × 2 …',
             ('Multiply by 2 once for every hour. A loop does it, or the power operator: <code>2 ** 3</code> is 2 × 2 × 2 = 8.',
              'x = a\nfor hour in range(n):\n    x = ...\nprint(x)')],
      code='a = int(input())\nn = int(input())\n',
      sol='''
a = int(input())
n = int(input())
x = a
for hour in range(n):
    x = x * 2
print(x)
''',
      samples=['3 4', '5 0'],
      hidden=[('1 1', 'one hour'), ('1 10', 'ten hours'), ('1000 60', 'a huge colony'), ('7 3', 'three hours'), ('1 60', 'sixty hours'),
              ('0 5', 'an empty colony'), ('0 0', 'no bacteria, no time')],
      bugs=['a=int(input())\nn=int(input())\nprint(a*2*n)', 'a=int(input())\nn=int(input())\nprint(a*2**(n-1))',
            'a=int(input())\nn=int(input())\nprint(max(a,1)*2**n)'])
def _(a, n):
    v = a * 2 ** n
    if a == 0:
        return 0, 'There are no bacteria to split, so there are still 0.'
    if n == 0:
        return a, f'No time has passed, so there are still {a} bacteria.'
    if n <= 4:
        return v, f'Doubling every hour: {chain([a * 2 ** i for i in range(n + 1)])}. That is {a} × 2 ** {n} = {v}.'
    return v, f'Doubling {n} times multiplies by 2 ** {n} = {2 ** n}: {a} × {2 ** n} = {v}.'


@prob('d2', 'Next Two Stars', 'find the ratio',
      story='Two stars in a row show the numbers <var>a</var> and <var>b</var>. In this constellation every star shows the number of the star before it, times the same number.',
      task='Read <var>a</var> and <var>b</var>, the first two terms of a geometric progression. The ratio is a whole number, which may be negative or 0. Print the next two terms.',
      inp='Two lines: <var>a</var>, then <var>b</var>.', out='Two integers on one line.', lim='−10⁶ ≤ a, b ≤ 10⁶, a ≠ 0, and b divides evenly by a',
      hints=['In a geometric progression you <b>multiply</b> by the same number every time. That number is the ratio <code>q = b // a</code>.',
             ('Each next star is the one before, times <var>q</var>.', 'q = b // a\nc = b * q\nprint(c, ...)')],
      code='a = int(input())\nb = int(input())\n',
      sol='''
a = int(input())
b = int(input())
q = b // a
c = b * q
print(c, c * q)
''',
      samples=['2 6', '5 5'],
      hidden=[('1 10', 'powers of ten'), ('7 14', 'doubling'), ('1000 1000000', 'a giant ratio'), ('3 12', 'times four'), ('9 9', 'always the same'),
              ('2 -6', 'a negative ratio'), ('-3 6', 'starts below 0'), ('-2 -10', 'all negative'), ('7 -7', 'a ratio of −1'),
              ('5 0', 'a ratio of 0')],
      bugs=['a=int(input())\nb=int(input())\nd=b-a\nprint(b+d, b+2*d)', 'a=int(input())\nb=int(input())\nq=b/a\nprint(b*q, b*q*q)',
            'a=int(input())\nb=int(input())\nq=abs(b//a)\nprint(b*q, b*q*q)'])
def _(a, b):
    q = b // a
    c = b * q
    if q == 1:
        return [b, b], f'The ratio is {b} ÷ {par(a)} = 1, so every star is the same: {b} and {b}.'
    return [c, c * q], f'The ratio is {b} ÷ {par(a)} = {q}. Next: {b} × {par(q)} = {c}, then {c} × {par(q)} = {c * q}.'


@prob('d3', 'Chessboard Rice', 'powers of 2',
      story='An old legend: a wise man asked a king for 1 grain of rice on the first square of a chessboard, 2 on the second, 4 on the third, doubling on every square. The king laughed… at first!',
      task='Read a square number <var>n</var>. Print the number of grains on square <var>n</var>, and the total number of grains on squares 1 to <var>n</var>.',
      inp='One integer <var>n</var>.', out='Two integers on one line.', lim='1 ≤ n ≤ 64',
      hints=['Square <var>n</var> has <code>2 ** (n - 1)</code> grains. Square 1 has 2 ** 0 = 1.',
             'Look at the totals: 1, 1 + 2 = 3, 1 + 2 + 4 = 7, 1 + 2 + 4 + 8 = 15. Each total is one less than the next square!',
             ('So the total has a shortcut too. Or you can add the squares up in a loop.', 'square = 2 ** (n - 1)\ntotal = ...\nprint(square, total)')],
      code='n = int(input())\n',
      sol='''
n = int(input())
grains = 1
total = 1
for square in range(2, n + 1):
    grains = grains * 2
    total = total + grains
print(grains, total)
''',
      samples=['3', '1'],
      hidden=[('2', 'square two'), ('10', 'square ten'), ('32', 'half the board'), ('64', 'the last square'), ('5', 'square five')],
      bugs=['n=int(input())\nprint(2**n, 2**n-1)', 'n=int(input())\nprint(2**(n-1), 2**n)'])
def _(n):
    g, t = 2 ** (n - 1), 2 ** n - 1
    if n == 1:
        return [1, 1], 'Square 1 has 1 grain, and that is the whole total so far.'
    if n <= 4:
        return [g, t], f'Square {n} has 2 ** {n - 1} = {g} grains. Total: {" + ".join(str(2 ** i) for i in range(n))} = {t}.'
    return [g, t], f'Square {n} has 2 ** {n - 1} = {g} grains. Total: 1 + 2 + 4 + … + {g} = {t}, one less than 2 × {g}.'


@prob('d4', 'Star Trend', 'GP check without fractions',
      story='A telescope measures three stars in a row. Do they make a geometric progression? And is it growing or shrinking?',
      task='Read three numbers <var>a</var>, <var>b</var>, <var>c</var>. If they are not a geometric progression, or if one of them is 0, print <b>NONE</b>. '
           'If they are, print <b>UP</b> if the numbers grow, <b>DOWN</b> if they get smaller, <b>SAME</b> if they are all equal, and <b>ZIGZAG</b> if they jump between positive and negative numbers.',
      inp='Three lines: <var>a</var>, <var>b</var>, <var>c</var>.', out='NONE, UP, DOWN, SAME or ZIGZAG.', lim='−10⁶ ≤ a, b, c ≤ 10⁶',
      hints=['Three numbers are a GP when b ÷ a equals c ÷ b. The ratio may be a fraction: 4, 6, 9 is a GP, because each number is 1.5 times the one before.',
             'Multiply both sides by a × b and the fractions disappear: <code>b * b == a * c</code>. Only whole numbers, so no rounding trouble!',
             'Two traps: 0, 0, 5 passes that check, but no ratio turns 0 into 5. And 2, −6, 18 is a GP with ratio −3, which is a ZIGZAG: <code>a * b</code> is negative.',
             ('Then compare <var>a</var> and <var>b</var> to find the direction.',
              'if b == 0 or b * b != a * c:\n    print("NONE")\nelif a * b < 0:\n    print("ZIGZAG")\nelif b > a:\n    print("UP")\nelif ...')],
      code='a = int(input())\nb = int(input())\nc = int(input())\n',
      sol='''
a = int(input())
b = int(input())
c = int(input())
if b == 0 or b * b != a * c:
    print("NONE")
elif a * b < 0:
    print("ZIGZAG")
elif b > a:
    print("UP")
elif b < a:
    print("DOWN")
else:
    print("SAME")
''',
      samples=['2 6 18', '8 4 2'],
      hidden=[('5 5 5', 'all the same'), ('4 6 9', 'a ratio of 1.5'), ('9 6 4', 'shrinking by a fraction'), ('1 2 3', 'an AP, not a GP'),
              ('3 3 4', 'almost the same'), ('1 1000 1000000', 'a giant ratio'), ('2 4 6', 'another AP'), ('2 -6 18', 'a negative ratio'),
              ('-4 2 -1', 'a zigzag that shrinks'), ('-2 -6 -18', 'negative, getting smaller'), ('-18 -6 -2', 'negative, growing'),
              ('-5 -5 -5', 'negative, all the same'), ('2 6 -18', 'the last sign is wrong'), ('0 0 0', 'only zeros'),
              ('0 0 5', 'zeros, then a number'), ('5 0 0', 'a number, then zeros'),
              ('-5 0 0', 'a negative number, then zeros')],
      bugs=['a=int(input())\nb=int(input())\nc=int(input())\nif b%a==0 and c%b==0 and b//a==c//b:\n    print("UP" if b>a else "SAME")\n'
            'elif a%b==0 and b%c==0 and a//b==b//c:\n    print("DOWN")\nelse:\n    print("NONE")',
            'a=int(input())\nb=int(input())\nc=int(input())\nif b*b!=a*c: print("NONE")\nelif b>a: print("UP")\nelse: print("DOWN")',
            'a=int(input())\nb=int(input())\nc=int(input())\nif b*b!=a*c: print("NONE")\nelif a*b<0: print("ZIGZAG")\nelif b>a: print("UP")\nelif b<a: print("DOWN")\nelse: print("SAME")',
            'a=int(input())\nb=int(input())\nc=int(input())\nif b==0 or b*b!=a*c: print("NONE")\nelif b>a: print("UP")\nelif b<a: print("DOWN")\nelse: print("SAME")'])
def _(a, b, c):
    if a * b * c == 0:
        return 'NONE', 'One of the numbers is 0, and then the answer is always NONE.'
    if b * b != a * c:
        return 'NONE', f'{b} × {par(b)} = {b * b}, but {a} × {par(c)} = {a * c}. They are different, so it is not a GP: NONE.'
    r = Fraction(b, a)
    s = f'{b} × {par(b)} = {b * b} and {a} × {par(c)} = {a * c}: the same, so it is a GP with ratio {r}'
    if r < 0:
        return 'ZIGZAG', s + '. A negative ratio changes the sign at every step: ZIGZAG.'
    if b > a:
        return 'UP', s + f'. {b} > {a}, so it grows: UP.'
    if b < a:
        return 'DOWN', s + f'. {b} < {a}, so it gets smaller: DOWN.'
    return 'SAME', s + '. Every number is the same: SAME.'


@prob('d5', 'Galaxy Cup', 'halving',
      story='<var>n</var> space teams play a knockout cup. In every round the teams pair up, each pair plays one match, and the loser goes home. The last team left wins the cup.',
      task='Read <var>n</var>. It is always a power of 2: 1, 2, 4, 8, … Print the number of rounds and the total number of matches played.',
      inp='One integer <var>n</var>.', out='Two integers on one line.', lim='1 ≤ n ≤ 2³⁰, n is a power of 2',
      hints=['Each round halves the number of teams. Count how many halvings it takes to get down to 1 team.',
             'For the matches there is a clever shortcut: every match sends exactly one team home, and every team except the winner goes home once.',
             ('Count the rounds with a loop:', 'rounds = 0\nteams = n\nwhile teams > 1:\n    teams = teams // 2\n    rounds = ...\nprint(rounds, ...)')],
      code='n = int(input())\n',
      sol='''
n = int(input())
rounds = 0
teams = n
while teams > 1:
    teams = teams // 2
    rounds = rounds + 1
print(rounds, n - 1)
''',
      samples=['8', '1'],
      hidden=[('2', 'just a final'), ('4', 'semi-finals'), ('64', 'sixty-four teams'), ('1024', 'a thousand teams'), ('1073741824', 'a billion teams')],
      bugs=['n=int(input())\nr=0\nt=n\nwhile t>1:\n    t//=2\n    r+=1\nprint(r, n//2)', 'n=int(input())\nprint(n//2, n-1)'])
def _(n):
    if n == 1:
        return [0, 0], 'With only one team, it wins the cup without playing: 0 rounds and 0 matches.'
    r = n.bit_length() - 1
    return [r, n - 1], (f'The teams halve every round: {chain([n >> i for i in range(r + 1)])}. That is {pl(r, "round")}. '
                        f'Every match sends one team home, and {n} − 1 = {n - 1} teams go home: {n - 1} matches.')


@prob('d6', 'Power Detective', 'divide while you can',
      story='Detective Bit checks whether a number is a power of <var>q</var>: 1, q, q × q, q × q × q, …',
      task='Read <var>x</var> and <var>q</var>. If <var>x</var> equals q<sup>m</sup> for some whole number m ≥ 0, print <b>YES</b> and <var>m</var>. Otherwise print <b>NO</b>.',
      inp='Two lines: <var>x</var>, then <var>q</var>.', out='YES and a number (like YES 4), or NO.', lim='−10¹⁸ ≤ x ≤ 10¹⁸, 2 ≤ q ≤ 1000',
      hints=['Undo the powers: keep dividing <var>x</var> by <var>q</var> as long as it divides evenly, and count the divisions.',
             'If you end up at exactly 1, <var>x</var> was a power of <var>q</var>. If anything else is left, it was not. And remember: 1 = q ** 0.',
             'A trap: 0 divides evenly by every number, so <code>while x % q == 0</code> would never end for x = 0. Go on only while <code>x &gt; 1</code>. '
             'Powers of <var>q</var> are never 0 and never negative.',
             ('In code:', 'm = 0\nwhile x > 1 and x % q == 0:\n    x = x // q\n    m = m + 1\nif x == 1:\n    print("YES", m)\nelse:\n    ...')],
      code='x = int(input())\nq = int(input())\n',
      sol='''
x = int(input())
q = int(input())
m = 0
while x > 1 and x % q == 0:
    x = x // q
    m = m + 1
if x == 1:
    print("YES", m)
else:
    print("NO")
''',
      samples=['81 3', '12 2'],
      hidden=[('1 5', 'one is a power too'), ('2 2', 'q itself'), ('1024 2', 'two to the tenth'), ('1000000000000000000 10', 'a quintillion'),
              ('1000000000000000000 100', 'a quintillion, by hundreds'), ('99 3', 'almost'), ('7 2', 'an odd number'),
              ('0 3', 'zero is not a power'), ('-8 2', 'a power with a minus'), ('-1 5', 'minus one')],
      bugs=['x=int(input())\nq=int(input())\nm=0\nwhile x%q==0:\n    x//=q\n    m+=1\nprint("YES", m)',
            'x=int(input())\nq=int(input())\nm=1\nwhile x%q==0:\n    x//=q\n    m+=1\nif x==1: print("YES", m)\nelse: print("NO")',
            'x=abs(int(input()))\nq=int(input())\nm=0\nwhile x>1 and x%q==0:\n    x//=q\n    m+=1\nif x==1: print("YES", m)\nelse: print("NO")'])
def _(x, q):
    if x <= 0:
        return 'NO', f'The powers of {q} are 1, {q}, {q * q} and so on. None of them is {"0" if x == 0 else "negative"}: NO.'
    if x == 1:
        return 'YES 0', f'1 = {q} ** 0, so it is a power of {q}: YES 0.'
    m, y, st = 0, x, [x]
    while y % q == 0:
        y //= q
        m += 1
        st.append(y)
    if y == 1:
        return f'YES {m}', f'Dividing by {q} again and again: {chain(st)}. We reach 1 after {pl(m, "division")}, so {x} = {q} ** {m}.'
    if m == 0:
        return 'NO', f'{x} does not divide evenly by {q}, and it is not 1: NO.'
    return 'NO', f'Dividing by {q} again and again: {chain(st)}. Then {y} does not divide by {q}, and it is not 1: NO.'


@prob('d7', 'Halving Rope', 'while it is even',
      story='A space rope is <var>n</var> metres long. As long as its length is even, Bit cuts it exactly in half and throws one half away.',
      task='Read <var>n</var>. Print how many cuts Bit makes, and the length of the rope at the end (when it is odd).',
      inp='One integer <var>n</var>.', out='Two integers on one line.', lim='1 ≤ n ≤ 10¹⁸',
      hints=['Use a <code>while</code> loop that keeps going as long as <code>n % 2 == 0</code>.',
             ('Each time round the loop, halve the rope and count one cut.', 'cuts = 0\nwhile n % 2 == 0:\n    n = n // 2\n    cuts = ...\nprint(cuts, n)')],
      code='n = int(input())\n',
      sol='''
n = int(input())
cuts = 0
while n % 2 == 0:
    n = n // 2
    cuts = cuts + 1
print(cuts, n)
''',
      samples=['24', '7'],
      hidden=[('1', 'one metre'), ('2', 'two metres'), ('1024', 'a power of two'), ('1000000000000000000', 'a giant rope'), ('96', 'ninety-six metres'), ('6', 'six metres')],
      bugs=['n=int(input())\nc=0\nwhile n>1:\n    n//=2\n    c+=1\nprint(c, n)', 'n=int(input())\nc=0\nwhile n%2==0:\n    n//=2\n    c+=1\nprint(c)'])
def _(n):
    c, y, st = 0, n, [n]
    while y % 2 == 0:
        y //= 2
        c += 1
        st.append(y)
    if c == 0:
        return [0, n], f'{n} is already odd, so Bit makes no cuts: 0 cuts and {n} metres.'
    return [c, y], f'{chain(st)}: that is {pl(c, "cut")}, and {y} is odd, so Bit stops.'


@prob('d8', 'Bacteria Party', 'the first time ≥ T',
      story='The space lab needs at least <var>T</var> glowing bacteria for a light show. The colony starts with <var>a</var> bacteria and doubles every hour.',
      task='Read <var>a</var> and <var>T</var>. Print the smallest number of hours after which the colony has at least <var>T</var> bacteria.',
      inp='Two lines: <var>a</var>, then <var>T</var>.', out='One integer.', lim='1 ≤ a ≤ 1000, 0 ≤ T ≤ 10¹⁸',
      hints=['Simulate: while there are not enough bacteria yet, double them and count one more hour.',
             ('If the colony is already big enough, the answer is 0 hours.', 'hours = 0\nwhile a < T:\n    a = a * 2\n    hours = ...\nprint(hours)')],
      code='a = int(input())\nT = int(input())\n',
      sol='''
a = int(input())
T = int(input())
hours = 0
while a < T:
    a = a * 2
    hours = hours + 1
print(hours)
''',
      samples=['3 20', '5 5'],
      hidden=[('3 24', 'exactly enough'), ('3 25', 'one too many'), ('1 1000000000000000000', 'a giant show'), ('1000 1', 'already enough'),
              ('7 8', 'one hour'), ('1 1024', 'a power of two'), ('5 0', 'no light show at all')],
      bugs=['a=int(input())\nT=int(input())\nh=0\nwhile a<=T:\n    a*=2\n    h+=1\nprint(h)', 'a=int(input())\nT=int(input())\nprint(T//a//2)',
            'a=int(input())\nT=int(input())\nprint(((T-1)//a).bit_length())'])
def _(a, T):
    if a >= T:
        return 0, f'The colony already has {a} bacteria, which is at least {T}: 0 hours.'
    h, x, st = 0, a, [a]
    while x < T:
        x *= 2
        h += 1
        st.append(x)
    return h, f'Doubling: {chain(st)}. After {pl(h - 1, "hour")} there are {x // 2}, fewer than {T}. After {pl(h, "hour")} there are {x}, at least {T}.'


@prob('d9', 'Dragon’s Gold', 'growing by 10%',
      story='A space dragon keeps <var>m</var> gold coins in a bank that adds 10% every year, but only in whole coins: each year it adds m // 10 coins. If <var>m</var> is negative, the dragon owes the bank coins, and its debt grows by the same rule.',
      task='Read <var>m</var> and the number of years <var>y</var>. Print how many coins the dragon has after <var>y</var> years.',
      inp='Two lines: <var>m</var>, then <var>y</var>.', out='One integer.', lim='−10⁶ ≤ m ≤ 10⁶, 0 ≤ y ≤ 100',
      hints=['The 10% is worked out again every year, from the new amount. So the bank does not add the same number every year!',
             'In Python, <code>//</code> always rounds down, away from 0 for negative numbers: <code>-5 // 10</code> is −1, not 0.',
             ('A loop handles it, one turn per year.', 'for year in range(y):\n    m = m + ...\nprint(m)')],
      code='m = int(input())\ny = int(input())\n',
      sol='''
m = int(input())
y = int(input())
for year in range(y):
    m = m + m // 10
print(m)
''',
      samples=['100 2', '9 5'],
      hidden=[('1000 1', 'one year'), ('1000 0', 'no time at all'), ('1000000 100', 'a hundred years'), ('10 3', 'tiny growth'),
              ('19 4', 'a slow start'), ('12345 10', 'ten years'), ('0 50', 'an empty bank account'), ('-100 2', 'the dragon is in debt'),
              ('-5 3', 'a small debt grows, too')],
      bugs=['m=int(input())\ny=int(input())\nprint(m + m//10*y)', 'm=int(input())\ny=int(input())\nfor i in range(y):\n    m = m*1.1\nprint(m)',
            'm=int(input())\ny=int(input())\nfor i in range(y):\n    m = m + int(m/10)\nprint(m)'])
def _(m, y):
    if y == 0:
        return m, f'No years pass, so the dragon still has {m} coins.'
    if 0 <= m < 10:
        return m, f'{m} // 10 = 0, so the bank adds nothing, year after year: still {m} coins.'
    st, x = [m], m
    for _ in range(y):
        x += x // 10
        st.append(x)
    s = f'Each year adds a tenth, rounded down: {chain(st)}. After {pl(y, "year")} the dragon '
    return x, s + (f'has {x} coins.' if x > 0 else f'owes {-x} coins: {x}.')


@prob('d10', 'Backwards in Time', 'undo the multiplying',
      story='A magic star shows a number, and every night it multiplies that number by <var>q</var>. On night <var>n</var> it shows <var>x</var>. What did it show on night 1?',
      task='Read <var>x</var>, <var>q</var> and <var>n</var>: term number <var>n</var> of a geometric progression with ratio <var>q</var> is <var>x</var>. Print the first term. It is always a whole number.',
      inp='Three lines: <var>x</var>, <var>q</var>, <var>n</var>.', out='One integer.', lim='−10¹⁸ ≤ x ≤ 10¹⁸, −10 ≤ q ≤ 10, q ≠ 0, 1 ≤ n ≤ 60',
      hints=['From night 1 to night <var>n</var> the star was multiplied by <var>q</var> exactly <code>n - 1</code> times.',
             ('Undo all those multiplications with one division. Use <code>//</code> to keep a whole number.', 'a = x // q ** (...)\nprint(a)')],
      code='x = int(input())\nq = int(input())\nn = int(input())\n',
      sol='''
x = int(input())
q = int(input())
n = int(input())
for night in range(n - 1):
    x = x // q
print(x)
''',
      samples=['96 2 5', '7 10 1'],
      hidden=[('1000000000000000000 10 19', 'all the way back to 1'), ('81 3 5', 'powers of three'), ('6 2 2', 'one night back'),
              ('1024 2 11', 'eleven nights'), ('5000 10 4', 'thousands'), ('-96 2 5', 'a negative number'), ('96 -2 5', 'a negative ratio'),
              ('-96 -2 6', 'both are negative'), ('0 7 12', 'always zero'), ('9 -1 8', 'a ratio of −1')],
      bugs=['x=int(input())\nq=int(input())\nn=int(input())\nprint(x//q**n)', 'x=int(input())\nq=int(input())\nn=int(input())\nprint(x/q**(n-1))',
            'x=int(input())\nq=int(input())\nn=int(input())\nprint(x//abs(q)**(n-1))'])
def _(x, q, n):
    if n == 1:
        return x, f'Night 1 is the night we know, so the first term is {x} itself.'
    p = q ** (n - 1)
    assert x % p == 0
    return x // p, f'From night 1 to night {n} there are {pl(n - 1, "night")} of multiplying by {q}: × {par(q)} ** {n - 1} = × {par(p)} in total. Undo it: {x} ÷ {par(p)} = {x // p}.'
