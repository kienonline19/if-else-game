# World 4, Geometric Galaxy (new levels d11-d20)
from core import prob, pl, chain


@prob('d11', 'Rumor Rocket', 'sum of a GP',
      story='On a space station Bit tells a rumor at minute 0. Every minute, each astronaut who heard it during the last minute tells it to <var>q</var> astronauts who don’t know it yet.',
      task='Read <var>q</var> and <var>n</var>. Print how many astronauts know the rumor after <var>n</var> minutes. Bit counts too!',
      inp='Two lines: <var>q</var>, then <var>n</var>.', out='One integer.', lim='0 ≤ q ≤ 10, 0 ≤ n ≤ 30',
      hints=['Minute 1 brings q new astronauts, minute 2 brings q × q, minute 3 brings q × q × q …',
             ('Keep two numbers: the newest group and the total so far.', 'new = 1\ntotal = 1\nfor minute in range(n):\n    new = new * q\n    total = ...\nprint(total)')],
      code='q = int(input())\nn = int(input())\n',
      sol='''
q = int(input())
n = int(input())
new = 1
total = 1
for minute in range(n):
    new = new * q
    total = total + new
print(total)
''',
      samples=['2 3', '3 2'],
      hidden=[('1 5', 'one friend each'), ('10 1', 'one minute'), ('10 30', 'a very busy station'), ('2 30', 'thirty minutes'),
              ('5 4', 'five friends each'), ('7 0', 'no time yet'), ('0 5', 'nobody passes it on'), ('0 0', 'no time and nobody to tell')],
      bugs=['q=int(input())\nn=int(input())\nprint(q**n)', 'q=int(input())\nn=int(input())\nt=0\nx=1\nfor i in range(n):\n    x*=q\n    t+=x\nprint(t)',
            'q=int(input())\nn=int(input())\nprint(n+1 if q<=1 else (q**(n+1)-1)//(q-1))'])
def _(q, n):
    if n == 0:
        return 1, 'No minutes have passed, so only Bit knows: 1.'
    if q == 0:
        return 1, 'Nobody passes the rumor on, so only Bit knows it: 1.'
    if q == 1:
        return n + 1, f'Every minute just 1 new astronaut hears it: Bit + {n} = {n + 1}.'
    terms = [q ** i for i in range(n + 1)]
    t = sum(terms)
    shown = ' + '.join(map(str, terms)) if n <= 4 else f'1 + {q} + {q * q} + … + {terms[-1]}'
    return t, f'Bit, then the new groups: {shown} = {t}.'


@prob('d12', 'Biggest Power Box', 'powers of 2',
      story='The space shop sells candy boxes with 1, 2, 4, 8, 16, … candies: every power of 2. Bit may take one box with at most <var>n</var> candies.',
      task='Read <var>n</var>. Print the biggest power of 2 that is not more than <var>n</var>.',
      inp='One integer <var>n</var>.', out='One integer.', lim='1 ≤ n ≤ 10¹⁸',
      hints=['Start with <code>p = 1</code> and keep doubling, but only while the doubled box still fits.',
             ('Check before you double: is <code>p * 2</code> still not more than <var>n</var>?', 'p = 1\nwhile p * 2 <= ...:\n    p = p * 2\nprint(p)')],
      code='n = int(input())\n',
      sol='''
n = int(input())
p = 1
while p * 2 <= n:
    p = p * 2
print(p)
''',
      samples=['20', '64'],
      hidden=[('1', 'one candy'), ('2', 'two candies'), ('3', 'three candies'), ('1000000000000000000', 'a quintillion candies'),
              ('1023', 'just below 1024'), ('1025', 'just above 1024')],
      bugs=['n=int(input())\np=1\nwhile p<n:\n    p*=2\nprint(p)', 'n=int(input())\np=1\nwhile p*2<n:\n    p*=2\nprint(p)'])
def _(n):
    p = 1 << (n.bit_length() - 1)
    if p == n:
        return p, f'{n} is itself a power of 2, so the biggest box is {n}.'
    return p, f'{p} is not more than {n}, but the next power, {2 * p}, is too big. So the biggest box is {p}.'


@prob('d13', 'Last Digit of 2ⁿ', 'a repeating pattern',
      story='Bit wants the last digit of 2<sup>n</sup>. But <var>n</var> can be a billion, and 2 ** 1000000000 has about 300 million digits!',
      task='Read <var>n</var> and print the last digit of 2<sup>n</sup>.',
      inp='One integer <var>n</var>.', out='One digit.', lim='0 ≤ n ≤ 10⁹',
      hints=['Write out the first powers of 2: 2, 4, 8, 16, 32, 64, 128, 256, … Look only at the last digits. What do you see?',
             'The last digits go 2, 4, 8, 6, 2, 4, 8, 6, … The pattern repeats every 4 steps, so <code>n % 4</code> tells you where you are in it. Only 2<sup>0</sup> = 1 is different: it stands in front of the pattern.',
             ('Match each remainder to its digit. Careful: a remainder of 0 means the 4th place of the pattern.',
              'r = n % 4\nif n == 0:\n    print(...)\nelif r == 1:\n    print(2)\nelif r == 2:\n    ...')],
      code='n = int(input())\n',
      sol='''
n = int(input())
r = n % 4
if n == 0:
    print(1)
elif r == 1:
    print(2)
elif r == 2:
    print(4)
elif r == 3:
    print(8)
else:
    print(6)
''',
      samples=['5', '4'],
      hidden=[('1', 'the first power'), ('2', 'the second power'), ('3', 'the third power'), ('10', 'two to the tenth'),
              ('1000000000', 'a billion'), ('999999999', 'one less than a billion'), ('0', 'two to the power of 0')],
      bugs=['n=int(input())\nprint([2,4,8,6][n%4])', 'n=int(input())\nprint(2**(n%4)%10)', 'n=int(input())\nprint([6,2,4,8][n%4])'])
def _(n):
    r = n % 4
    d = {1: 2, 2: 4, 3: 8, 0: 6}[r] if n else 1
    if n <= 10:
        return d, f'2 ** {n} = {2 ** n}, which ends in {d}.'
    return d, f'The last digits repeat 2, 4, 8, 6. {n} % 4 = {r}, so we are at place {r if r else 4} of the pattern: {d}.'


@prob('d14', 'Sign of the Star', 'even and odd powers',
      story='A strange star’s energy follows a geometric progression with first term <var>a</var> and ratio <var>q</var>. Both may be negative, and both may be 0!',
      task='Read <var>a</var>, <var>q</var> and <var>n</var>. Term number <var>n</var> is a × q<sup>n−1</sup>. Print <b>POSITIVE</b> if it is positive, <b>NEGATIVE</b> if it is negative, or <b>ZERO</b> if it is 0.',
      inp='Three lines: <var>a</var>, <var>q</var>, <var>n</var>.', out='POSITIVE, NEGATIVE or ZERO.', lim='−1000 ≤ a, q ≤ 1000, 1 ≤ n ≤ 10⁹',
      hints=['When <var>n</var> is a billion, the term is far too big to work out. But you only need its sign!',
             'Multiplying by a positive number keeps the sign. Multiplying by a negative number flips it. From term 1 to term <var>n</var> you multiply by <var>q</var> exactly <code>n - 1</code> times.',
             'If <var>a</var> is 0, every term is 0. If <var>q</var> is 0, every term <b>after the first</b> is 0. Term 1 is always <var>a</var> itself!',
             ('When the zeros are sorted out, start with the sign of <var>a</var>. Flip it if <var>q</var> is negative and the number of flips is odd.',
              'negative = a < 0\nif q < 0 and (n - 1) % 2 == 1:\n    negative = not negative\nif negative:\n    ...')],
      code='a = int(input())\nq = int(input())\nn = int(input())\n',
      sol='''
a = int(input())
q = int(input())
n = int(input())
negative = a < 0
if q < 0 and (n - 1) % 2 == 1:
    negative = not negative
if a == 0 or (q == 0 and n > 1):
    print("ZERO")
elif negative:
    print("NEGATIVE")
else:
    print("POSITIVE")
''',
      samples=['3 -2 4', '-5 2 10'],
      hidden=[('3 -2 5', 'an even number of flips'), ('7 4 1000000000', 'all positive'), ('-1 -1 1000000000', 'flipping a lot'),
              ('-1 -1 999999999', 'flipping an even number of times'), ('2 -3 1', 'the first term'), ('-100 100 1', 'a negative first term'),
              ('0 5 7', 'a is zero'), ('4 0 3', 'q is zero'), ('-6 0 1', 'q is zero, but this is term 1'),
              ('0 -3 2', 'zero times a negative number'), ('-6 0 1000000000', 'zero for a long time')],
      bugs=['a=int(input())\nq=int(input())\nn=int(input())\nprint("NEGATIVE" if q<0 and (n-1)%2==1 else "POSITIVE")',
            'a=int(input())\nq=int(input())\nn=int(input())\nneg=a<0\nif q<0 and n%2==1: neg=not neg\nprint("NEGATIVE" if neg else "POSITIVE")',
            'a=int(input())\nq=int(input())\nn=int(input())\nneg=a<0\nif q<0 and (n-1)%2==1: neg=not neg\nprint("NEGATIVE" if neg else "POSITIVE")',
            'a=int(input())\nq=int(input())\nn=int(input())\nneg=a<0\nif q<0 and (n-1)%2==1: neg=not neg\nprint("ZERO" if a==0 or q==0 else "NEGATIVE" if neg else "POSITIVE")'])
def _(a, q, n):
    def word(neg):
        return 'NEGATIVE' if neg else 'POSITIVE'
    if a == 0:
        return 'ZERO', f'{a} times anything is 0, so every term is 0: ZERO.'
    if n == 1:
        return word(a < 0), f'Term 1 is {a} itself: {word(a < 0)}.'
    if q == 0:
        return 'ZERO', f'The ratio is 0, so every term after the first is 0, and this is term {n}: ZERO.'
    sa = 'negative' if a < 0 else 'positive'
    if q > 0:
        return word(a < 0), f'{a} is {sa}, and multiplying by the positive ratio {q} never changes the sign: {word(a < 0)}.'
    f = n - 1
    if f % 2 == 0:
        return word(a < 0), f'{a} is {sa}. The negative ratio {q} flips the sign {pl(f, "time")}, an even number, so the flips cancel out: {word(a < 0)}.'
    return word(a >= 0), f'{a} is {sa}. The negative ratio {q} flips the sign {pl(f, "time")}, an odd number, so it ends up flipped: {word(a >= 0)}.'


@prob('d15', 'Lily Lake', 'think backwards',
      story='Space lilies on a moon lake double their area every day. On day <var>n</var> they cover the whole lake for the first time.',
      task='Read <var>n</var> and <var>m</var>. Print the day on which the lilies covered exactly 1/<var>m</var> of the lake. <var>m</var> is a power of 2.',
      inp='Two lines: <var>n</var>, then <var>m</var>.', out='One integer.', lim='1 ≤ n ≤ 10⁹, 1 ≤ m ≤ 2³⁰, m is a power of 2, and the answer is at least 1',
      hints=['Go backwards! The day before the lake is full, the lilies cover half of it. Two days before, a quarter …',
             ('Each step back halves the covered part. So count how many halvings turn 1 whole lake into 1/<var>m</var>: halve <var>m</var> until it reaches 1.',
              'day = n\nwhile m > 1:\n    m = m // 2\n    day = ...\nprint(day)')],
      code='n = int(input())\nm = int(input())\n',
      sol='''
n = int(input())
m = int(input())
day = n
while m > 1:
    m = m // 2
    day = day - 1
print(day)
''',
      samples=['30 4', '10 1'],
      hidden=[('30 2', 'half the lake'), ('31 1073741824', 'the very first day'), ('1000000000 8', 'a very slow lake'), ('5 16', 'day one'),
              ('12 64', 'a sixty-fourth')],
      bugs=['n=int(input())\nm=int(input())\nprint(n//m)', 'n=int(input())\nm=int(input())\nprint(n-m//2)'])
def _(n, m):
    if m == 1:
        return n, f'1/1 is the whole lake, which is covered on day {n}.'
    k = m.bit_length() - 1
    return n - k, f'{m} = 2 ** {k}, so 1/{m} of the lake is {pl(k, "halving")} back from the full lake: day {n} − {k} = {n - k}.'


@prob('d16', 'Rocket Race', 'two GPs',
      story='Rocket A starts at height <var>a</var> and doubles its height every minute. Rocket B starts lower, at height <var>b</var>, but triples its height every minute.',
      task='Read <var>a</var> and <var>b</var> (b &lt; a). Print the first minute at which rocket B is strictly higher than rocket A.',
      inp='Two lines: <var>a</var>, then <var>b</var>.', out='One integer.', lim='1 ≤ b &lt; a ≤ 10⁹',
      hints=['Simulate minute by minute: double A, triple B, and count.',
             ('Keep going while B is not higher yet. A tie does not count!', 'minute = 0\nwhile b <= a:\n    a = a * 2\n    b = ...\n    minute = minute + 1\nprint(minute)')],
      code='a = int(input())\nb = int(input())\n',
      sol='''
a = int(input())
b = int(input())
minute = 0
while b <= a:
    a = a * 2
    b = b * 3
    minute = minute + 1
print(minute)
''',
      samples=['10 4', '3 2'],
      hidden=[('2 1', 'tiny rockets'), ('1000000000 1', 'a huge head start'), ('7 6', 'a close race'), ('9 4', 'a tie on the way'), ('100 99', 'neck and neck')],
      bugs=['a=int(input())\nb=int(input())\nm=0\nwhile b<a:\n    a*=2\n    b*=3\n    m+=1\nprint(m)', 'a=int(input())\nb=int(input())\nprint(a//b)'])
def _(a, b):
    m, x, y, rows = 0, a, b, []
    while y <= x:
        x *= 2
        y *= 3
        m += 1
        rows.append((m, x, y))
    if m <= 4:
        s = '; '.join(f'minute {i}: A {p}, B {r}' for i, p, r in rows)
        return m, s + f'. B is higher for the first time at minute {m}.'
    i, p, r = rows[-2]
    return m, f'At minute {i} rocket A is at {p} and B at {r}, not higher yet. At minute {m}: A {x}, B {y}. Now B is higher!'


@prob('d17', 'Bouncing Ball', 'halving and adding',
      story='A super ball is dropped from a height of <var>h</var> metres. After every bounce it rises to half its last height, rounded down (h // 2). When that height is 0, it stops.',
      task='Read <var>h</var>. Print the number of bounces that reach a height of at least 1 metre, and the total distance the ball travels, down and up, until it stops.',
      inp='One integer <var>h</var>.', out='Two integers on one line.', lim='0 ≤ h ≤ 10¹⁸',
      hints=['For h = 10 the ball falls 10, rises 5 and falls 5, rises 2 and falls 2, rises 1 and falls 1. That is 3 bounces and 10 + 2 × (5 + 2 + 1) = 26 metres.',
             ('Each bounce counts twice in the distance: once up and once down.',
              'bounces = 0\ndist = h\nb = h // 2\nwhile b > 0:\n    bounces = bounces + 1\n    dist = dist + ...\n    b = b // 2\nprint(bounces, dist)')],
      code='h = int(input())\n',
      sol='''
h = int(input())
bounces = 0
dist = h
b = h // 2
while b > 0:
    bounces = bounces + 1
    dist = dist + 2 * b
    b = b // 2
print(bounces, dist)
''',
      samples=['10', '1'],
      hidden=[('2', 'two metres'), ('3', 'three metres'), ('100', 'a hundred metres'), ('1024', 'a power of two'), ('1000000000000000000', 'dropped from space'),
              ('0', 'already on the ground')],
      bugs=['h=int(input())\nc=0\nd=h\nb=h//2\nwhile b>0:\n    c+=1\n    d+=b\n    b//=2\nprint(c, d)',
            'h=int(input())\nc=0\nd=0\nb=h\nwhile b>0:\n    c+=1\n    d+=2*b\n    b//=2\nprint(c, d)',
            'h=int(input())\nprint(h.bit_length()-1, 3*h-2*bin(h).count("1"))'])
def _(h):
    if h == 0:
        return [0, 0], 'The ball already lies on the ground, so it does not move at all: 0 bounces and 0 metres.'
    bs, b = [], h // 2
    while b > 0:
        bs.append(b)
        b //= 2
    if not bs:
        return [0, h], f'The ball falls {h} m, and half of {h} rounded down is 0, so it never bounces up: 0 bounces and {h} metres.'
    d = h + 2 * sum(bs)
    shown = ' + '.join(map(str, bs)) if len(bs) <= 4 else f'{bs[0]} + {bs[1]} + … + {bs[-1]}'
    return [len(bs), d], (f'The bounces reach {chain(bs, ", ")}: {pl(len(bs), "bounce")}. '
                          f'Distance: {h} down, then every bounce up and down: {h} + 2 × ({shown}) = {d}.')


@prob('d18', 'Is It in the GP?', 'walk along a GP',
      story='A star map lists the progression <var>a</var>, a × q, a × q × q, … Bit spots a star with the number <var>x</var>. Is it on the list?',
      task='Read <var>a</var>, <var>q</var> and <var>x</var>. If <var>x</var> is a term of the progression, print its position (the first term is position 1). Otherwise print <b>NO</b>.',
      inp='Three lines: <var>a</var>, <var>q</var>, <var>x</var>.', out='A position number, or NO.', lim='1 ≤ a ≤ 1000, 2 ≤ q ≤ 10, −10¹⁸ ≤ x ≤ 10¹⁸',
      hints=['Walk along the progression: start at <var>a</var> and multiply by <var>q</var> until you reach <var>x</var> or jump past it.',
             ('After the loop, check whether you landed exactly on <var>x</var>.', 't = a\npos = 1\nwhile t < x:\n    t = t * q\n    pos = pos + 1\nif t == x:\n    ...\nelse:\n    ...')],
      code='a = int(input())\nq = int(input())\nx = int(input())\n',
      sol='''
a = int(input())
q = int(input())
x = int(input())
t = a
pos = 1
while t < x:
    t = t * q
    pos = pos + 1
if t == x:
    print(pos)
else:
    print("NO")
''',
      samples=['3 2 24', '3 2 20'],
      hidden=[('3 2 3', 'the first term'), ('3 2 2', 'smaller than the first term'), ('1 10 1000000000000000000', 'powers of ten'),
              ('5 3 135', 'times three'), ('5 3 136', 'one more'), ('7 7 49', 'the second term'), ('3 2 0', 'zero is never on the list'),
              ('3 2 -6', 'a negative number')],
      bugs=['a=int(input())\nq=int(input())\nx=int(input())\nt=a\nk=1\nwhile t<x:\n    t*=q\n    k+=1\nprint(k)',
            'a=int(input())\nq=int(input())\nx=int(input())\nprint("NO" if x%a else x//a//q+1)',
            'a=int(input())\nq=int(input())\nx=abs(int(input()))\nt=a\nk=1\nwhile t<x:\n    t*=q\n    k+=1\nprint(k if t==x else "NO")'])
def _(a, q, x):
    st, t = [a], a
    while t < x:
        t *= q
        st.append(t)
    if t == x:
        if len(st) == 1:
            return 1, f'{x} is the first term itself: position 1.'
        return len(st), f'Walking along: {chain(st)}. {x} is term number {len(st)}.'
    if len(st) == 1:
        return 'NO', f'The first term, {a}, is already bigger than {x}, and the terms only grow: NO.'
    return 'NO', f'Walking along: {chain(st)}. We jump from {st[-2]} straight past {x} to {st[-1]}: NO.'


@prob('d19', 'Power Coins', 'greedy with powers of 2',
      story='The galaxy bank uses coins worth 1, 2, 4, 8, 16, … (every power of 2). Bit wants to pay exactly <var>n</var> with as few coins as possible.',
      task='Read <var>n</var> and print the smallest number of coins that add up to exactly <var>n</var>.',
      inp='One integer <var>n</var>.', out='One integer.', lim='0 ≤ n ≤ 10⁹',
      hints=['Be greedy: always pay with the biggest coin that still fits, then do the same with what is left.',
             'A shortcut: <code>n % 2</code> tells you whether a 1-coin is needed. After that, <code>n // 2</code> is the same puzzle with every coin worth double.',
             ('Using the shortcut in a loop:', 'coins = 0\nwhile n > 0:\n    coins = coins + n % 2\n    n = ...\nprint(coins)')],
      code='n = int(input())\n',
      sol='''
n = int(input())
coins = 0
while n > 0:
    coins = coins + n % 2
    n = n // 2
print(coins)
''',
      samples=['13', '8'],
      hidden=[('1', 'one'), ('7', 'seven'), ('1000000000', 'a billion'), ('1023', 'all the small coins'), ('100', 'a hundred'),
              ('0', 'nothing to pay')],
      bugs=['n=int(input())\nprint(n//2 + n%2)', 'n=int(input())\np=1\nwhile p*2<=n:\n    p*=2\nprint(n//p + n%p)',
            'n=int(input())\nc=1\nwhile n>1:\n    c+=n%2\n    n//=2\nprint(c)'])
def _(n):
    parts = [1 << i for i in range(n.bit_length()) if n >> i & 1][::-1]
    if n == 0:
        return 0, 'There is nothing to pay, so no coin is needed: 0.'
    if len(parts) == 1:
        return 1, f'{n} is a power of 2, so a single coin pays it.'
    shown = ' + '.join(map(str, parts)) if len(parts) <= 6 else ' + '.join(map(str, parts[:3])) + ' + … + ' + str(parts[-1])
    return len(parts), f'Biggest coin first, again and again: {n} = {shown}. That is {pl(len(parts), "coin")}.'


@prob('d20', 'Doubling Game', 'think backwards',
      story='In the Doubling Game you start with the number 1. In each move you either add 1 or double the number.',
      task='Read a target <var>n</var>. Print the smallest number of moves that turns 1 into exactly <var>n</var>.',
      inp='One integer <var>n</var>.', out='One integer.', lim='1 ≤ n ≤ 10¹⁸',
      hints=['Play it backwards, from <var>n</var> down to 1! If <var>n</var> is odd, the last move must have been “add 1”, because doubling always makes an even number.',
             'If <var>n</var> is even, undoing a doubling (halving) is the fastest way back down.',
             ('Count the backward steps:', 'moves = 0\nwhile n > 1:\n    if n % 2 == 1:\n        n = n - 1\n    else:\n        n = ...\n    moves = moves + 1\nprint(moves)')],
      code='n = int(input())\n',
      sol='''
n = int(input())
moves = 0
while n > 1:
    if n % 2 == 1:
        n = n - 1
    else:
        n = n // 2
    moves = moves + 1
print(moves)
''',
      samples=['10', '1'],
      hidden=[('2', 'one doubling'), ('3', 'three'), ('7', 'seven'), ('1024', 'only doubling'), ('1023', 'lots of odd numbers'),
              ('1000000000000000000', 'a quintillion')],
      bugs=['n=int(input())\nm=0\nwhile n>1:\n    n//=2\n    m+=1\nprint(m)', 'n=int(input())\nprint(n-1)'])
def _(n):
    if n == 1:
        return 0, 'You start at 1 already: 0 moves.'
    st, m, x = [n], 0, n
    while x > 1:
        x = x - 1 if x % 2 else x // 2
        m += 1
        st.append(x)
    return m, f'Backwards, halving even numbers and taking 1 away from odd ones: {chain(st, " → ", 4)}. That is {pl(m, "move")}.'
