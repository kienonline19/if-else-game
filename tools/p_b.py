# World 2, Divisor Desert: % and // (new levels b1-b10)
from core import prob, pl


@prob('b1', 'Sharing Dates', '// and %',
      story='A caravan found <var>n</var> sweet dates, and <var>k</var> camel drivers want equal shares.',
      task='Read <var>n</var> and <var>k</var>. Every driver gets the same number of dates, as many as possible. '
           'Print how many dates each driver gets and how many are left over.',
      inp='Two lines: <var>n</var>, then <var>k</var>.', out='Two integers on one line: the share and the leftover.',
      lim='0 ≤ n ≤ 1000, 1 ≤ k ≤ 100',
      hints=['<code>n // k</code> divides and throws the leftover away. <code>n % k</code> is exactly that leftover.',
             ('One <code>print</code> can show both numbers, with a space between them:', 'print(n // k, ...)')],
      code='n = int(input())\nk = int(input())\n',
      sol='''
n = int(input())
k = int(input())
print(n // k, n % k)
''',
      samples=['17 5', '12 4'],
      hidden=[('3 5', 'more drivers than dates'), ('0 7', 'no dates at all'), ('100 1', 'only one driver'), ('99 10', 'a big leftover'),
              ('7 7', 'one each'), ('1000 3', 'a big pile')],
      bugs=['n=int(input())\nk=int(input())\nprint(n//k)', 'n=int(input())\nk=int(input())\nprint(n/k, n%k)'])
def _(n, k):
    q, r = divmod(n, k)
    return [q, r], f'{n} ÷ {k} = {q} with {r} left over, because {k} × {q} = {k * q} and {n} − {k * q} = {r}.'


@prob('b2', 'Lamp Switch', 'even or odd',
      story='The oasis lamp has one button. Each press flips it: ON becomes OFF, and OFF becomes ON.',
      task='Read the lamp’s starting state <var>s</var> (<b>1</b> means ON, <b>0</b> means OFF) and the number of presses <var>p</var>. '
           'Print <b>ON</b> or <b>OFF</b>: the state after all the presses.',
      inp='Two lines: <var>s</var>, then <var>p</var>.', out='ON or OFF.', lim='s is 0 or 1, 0 ≤ p ≤ 10⁹',
      hints=['Two presses bring the lamp back to where it started. So only one thing matters: is <var>p</var> even or odd?',
             ('An even number of presses changes nothing. An odd number flips the starting state.',
              'if p % 2 == 0:\n    state = s\nelse:\n    state = 1 - s\n# now print ON or OFF')],
      code='s = int(input())\np = int(input())\n',
      sol='''
s = int(input())
p = int(input())
if p % 2 == 1:
    s = 1 - s
if s == 1:
    print("ON")
else:
    print("OFF")
''',
      samples=['0 3', '1 4'],
      hidden=[('0 0', 'no presses, off'), ('1 0', 'no presses, on'), ('1 1', 'one press'), ('0 1000000000', 'a billion presses'),
              ('1 999999999', 'an odd billion'), ('0 2', 'two presses')],
      bugs=['s=int(input())\np=int(input())\nprint("ON" if p%2==1 else "OFF")'])
def _(s, p):
    start = 'ON' if s else 'OFF'
    if p % 2 == 0:
        return start, f'{p} is even, so the presses cancel out in pairs. The lamp stays {start}.'
    end = 'OFF' if s else 'ON'
    return end, f'{p} is odd: the presses cancel out in pairs, and the one left over flips {start} to {end}.'


@prob('b3', 'Watermelon Split', 'even, with a catch',
      story='Two brothers bought a watermelon weighing <var>w</var> kilos. They both love even numbers. (If <var>w</var> is 0, somebody has already eaten it.)',
      task='Read <var>w</var>. Print <b>YES</b> if the watermelon can be cut into two parts that both weigh an even number of kilos '
           '(each part must weigh more than 0). Otherwise print <b>NO</b>.',
      inp='One integer <var>w</var>.', out='YES or NO.', lim='0 ≤ w ≤ 100',
      hints=['Even + even is always even. So an odd <var>w</var> can never work.',
             ('Does every even weight work? Try <var>w</var> = 2: the only split is 1 + 1.',
              'if w % 2 == 0 and w > ...:\n    print("YES")\nelse:\n    print("NO")')],
      code='w = int(input())\n',
      sol='''
w = int(input())
if w % 2 == 0 and w > 2:
    print("YES")
else:
    print("NO")
''',
      samples=['8', '7'],
      hidden=[('2', 'two kilos'), ('4', 'four kilos'), ('1', 'one kilo'), ('100', 'a giant melon'), ('99', 'odd and big'), ('6', 'six kilos'),
              ('0', 'nothing left of the melon')],
      bugs=['w=int(input())\nprint("YES" if w%2==0 else "NO")', 'w=int(input())\nprint("YES" if w%2==0 and w!=2 else "NO")'])
def _(w):
    if w == 0:
        return 'NO', '0 is even, but each part must weigh more than 0, and there is nothing to cut: NO.'
    if w % 2:
        return 'NO', f'{w} is odd, but two even parts always add up to an even number: NO.'
    if w == 2:
        return 'NO', 'The only way to split 2 is 1 + 1, and 1 is odd: NO.'
    return 'YES', f'{w} = 2 + {w - 2}, and both parts are even: YES.'


@prob('b4', 'Round to Tens', '% 10',
      story='The desert market only has coins worth 10, so every price is rounded to the nearest ten. A negative price means that you get money back.',
      task='Read a price <var>n</var> and round it to the nearest multiple of 10. A price ending in 5 is rounded <b>up</b>, '
           'to the bigger number (25 becomes 30, and −25 becomes −20). Print the rounded price.',
      inp='One integer <var>n</var>.', out='One integer.', lim='−10000 ≤ n ≤ 10000',
      hints=['Look at the last digit: <code>n % 10</code>. Below 5 you round down, 5 or more you round up.',
             'In Python, <code>n % 10</code> tells how far <var>n</var> is above the ten below it, even for negative numbers: '
             '<code>-43 % 10</code> is 7, because −43 is 7 above −50. So the same rule works for them!',
             ('Rounding down takes the <code>r</code> away. Rounding up goes on to the next ten.',
              'r = n % 10\nif r < 5:\n    print(n - r)\nelse:\n    print(...)')],
      code='n = int(input())\n',
      sol='''
n = int(input())
r = n % 10
if r < 5:
    print(n - r)
else:
    print(n - r + 10)
''',
      samples=['43', '67'],
      hidden=[('25', 'ends in 5'), ('40', 'already round'), ('0', 'zero'), ('5', 'just five'), ('4', 'just four'),
              ('9995', 'rounds up to 10000'), ('1234', 'a big price'), ('-43', 'a negative price'), ('-67', 'negative, rounded down'),
              ('-25', 'negative, ends in 5'), ('-5', 'up to 0'), ('-40', 'negative and already round')],
      bugs=['n=int(input())\nprint(round(n, -1))', 'n=int(input())\nr=n%10\nprint(n-r if r<=5 else n-r+10)',
            'n=int(input())\nr=abs(n)%10\nprint(n-r if r<5 else n-r+10)', 'n=int(input())\nprint(int((n+5)/10)*10)'])
def _(n):
    r = n % 10
    if r == 0:
        return n, f'{n} already ends in 0, so it stays {n}.'
    if n < 0:
        s = f'{n} lies between {n - r} and {n - r + 10}. It is {r} above {n - r}'
        return (n - r, s + f', which is less than 5: round down to {n - r}.') if r < 5 else (n - r + 10, s + f', which is 5 or more: round up to {n - r + 10}.')
    if r < 5:
        return n - r, f'{n} ends in {r}, which is less than 5: round down to {n - r}.'
    return n - r + 10, f'{n} ends in {r}, which is 5 or more: round up to {n - r + 10}.'


@prob('b5', 'Genie’s Mirror', 'digits with // and %',
      story='A desert genie reads every number backwards. Help Bit speak the genie’s language.',
      task='Read a three-digit number <var>n</var> and print its digits in reverse order, as a number. '
           'Zeros that end up in front disappear: 120 backwards is 21. A minus sign stays in front: −123 becomes −321.',
      inp='One integer <var>n</var>.', out='One integer.', lim='100 ≤ n ≤ 999 or −999 ≤ n ≤ −100',
      hints=['Get the digits: hundreds <code>n // 100</code>, tens <code>n // 10 % 10</code>, ones <code>n % 10</code>.',
             'With a negative number, <code>//</code> and <code>%</code> do something else: <code>-123 % 10</code> is 7 in Python. '
             'So take the digits from <code>abs(n)</code> and put the minus back at the end.',
             ('Build the new number from the digits. The ones digit is now worth hundreds!',
              'm = abs(n)\nh = m // 100\nt = m // 10 % 10\no = m % 10\nback = o * 100 + ...\nif n < 0:\n    back = -back\nprint(back)')],
      code='n = int(input())\n',
      sol='''
n = int(input())
m = abs(n)
h = m // 100
t = m // 10 % 10
o = m % 10
back = o * 100 + t * 10 + h
if n < 0:
    back = -back
print(back)
''',
      samples=['123', '120'],
      hidden=[('100', 'ends with two zeros'), ('999', 'all nines'), ('505', 'the same both ways'), ('907', 'a zero in the middle'),
              ('310', 'ends with a zero'), ('481', 'mixed digits'), ('-123', 'a negative number'), ('-120', 'negative, ends with a zero'),
              ('-505', 'negative, the same both ways'), ('-100', 'negative, two zeros')],
      bugs=['n=int(input())\nprint(str(n)[::-1])', 'n=int(input())\nprint(n%10, n//10%10, n//100)',
            'n=int(input())\nprint(n%10*100 + n//10%10*10 + n//100)', 'n=int(input())\nprint(int(str(abs(n))[::-1]))'])
def _(n):
    m = abs(n)
    h, t, o = m // 100, m // 10 % 10, m % 10
    v = o * 100 + t * 10 + h
    s = f'The digits are {h}, {t}, {o}. Backwards: {o} × 100 + {t} × 10 + {h} = {v}.'
    s += ' The zero in front disappears.' if o == 0 else ''
    return (v, s) if n > 0 else (-v, s + f' The minus sign stays: {-v}.')


@prob('b6', 'Fewest Coins', '// and % step by step',
      story='The oasis shop pays change with coins worth 5, 2 and 1. Camels hate heavy pockets!',
      task='Read an amount <var>n</var>. Print the smallest number of coins (worth 5, 2 or 1) that add up to exactly <var>n</var>.',
      inp='One integer <var>n</var>.', out='One integer: the number of coins.', lim='0 ≤ n ≤ 10⁹',
      hints=['Use as many 5-coins as you can: <code>n // 5</code> of them. What is left, <code>n % 5</code>, is less than 5.',
             ('Pay the rest with 2-coins, and finish with at most one 1-coin.',
              'fives = n // 5\nrest = n % 5\ntwos = rest // 2\nones = ...\nprint(fives + twos + ones)')],
      code='n = int(input())\n',
      sol='''
n = int(input())
fives = n // 5
rest = n % 5
print(fives + rest // 2 + rest % 2)
''',
      samples=['13', '4'],
      hidden=[('0', 'nothing to pay'), ('5', 'one coin'), ('1', 'one cent'), ('9', 'nine'), ('1000000000', 'a billion'),
              ('999999999', 'a billion minus one'), ('7', 'seven')],
      bugs=['n=int(input())\nprint(n//5 + n%5)', 'n=int(input())\nprint(n//5 + n%5//2)'])
def _(n):
    if n == 0:
        return 0, 'There is nothing to pay, so no coins are needed.'
    f, r = divmod(n, 5)
    t, o = divmod(r, 2)
    parts = [f'{c} × {v}' for c, v in ((f, 5), (t, 2), (o, 1)) if c]
    return f + t + o, f'{n} = ' + ' + '.join(parts) + f', which is {pl(f + t + o, "coin")}.'


@prob('b7', 'Card Dealer', '// and % together',
      story='The desert card club deals <var>n</var> cards one at a time: to player 1, player 2, …, player <var>p</var>, then player 1 again, and so on.',
      task='Read <var>n</var>, <var>p</var> and a player number <var>x</var>. Print how many cards player <var>x</var> gets.',
      inp='Three lines: <var>n</var>, <var>p</var>, <var>x</var>.', out='One integer.', lim='0 ≤ n ≤ 1000, 1 ≤ x ≤ p ≤ 50',
      hints=['Every full round gives each player one card, and there are <code>n // p</code> full rounds.',
             'The <code>n % p</code> cards left over go to players 1, 2, 3, … in order. Does player <var>x</var> get one of them?',
             ('Put the two parts together:', 'cards = n // p\nif x <= ...:\n    cards = cards + 1\nprint(cards)')],
      code='n = int(input())\np = int(input())\nx = int(input())\n',
      sol='''
n = int(input())
p = int(input())
x = int(input())
cards = n // p
if x <= n % p:
    cards = cards + 1
print(cards)
''',
      samples=['10 3 1', '10 3 2'],
      hidden=[('10 3 3', 'the last player'), ('12 4 4', 'an even deal'), ('0 5 2', 'no cards'), ('3 5 3', 'fewer cards than players'),
              ('3 5 4', 'too far back for a card'), ('52 4 1', 'a full deck'), ('1000 7 6', 'a big deck')],
      bugs=['n=int(input())\np=int(input())\nx=int(input())\nprint(n//p)',
            'n=int(input())\np=int(input())\nx=int(input())\nprint(n//p + (1 if x < n%p else 0))'])
def _(n, p, x):
    q, r = divmod(n, p)
    s = f'{n} cards = {pl(q, "full round")} of {p} plus {pl(r, "extra card")}.'
    if r == 0:
        return q, s + f' So every player gets {q}.'
    if x <= r:
        return q + 1, s + f' The extras go to players 1 to {r}, so player {x} gets {q} + 1 = {q + 1}.'
    return q, s + f' The extras go to players 1 to {r}, not to player {x}, who gets {q}.'


@prob('b8', 'Candy Circle', 'counting in circles',
      story='<var>k</var> kids sit in a circle, numbered 1 to <var>k</var>. Bit hands out candies one by one: kid 1, kid 2, …, kid k, then kid 1 again.',
      task='Read <var>k</var> and <var>n</var>. Print the number of the kid who gets the <var>n</var>-th candy.',
      inp='Two lines: <var>k</var>, then <var>n</var>.', out='One integer: the kid’s number.', lim='1 ≤ k ≤ 1000, 1 ≤ n ≤ 10⁹',
      hints=['Try <var>k</var> = 3: candies 1, 2, 3 go to kids 1, 2, 3, and candy 4 goes to kid 1 again. What is <code>n % k</code> for each of those?',
             ('<code>n % k</code> almost works. But when it is 0, the candy goes to the last kid, kid <var>k</var>.',
              'r = n % k\nif r == 0:\n    print(...)\nelse:\n    print(r)')],
      code='k = int(input())\nn = int(input())\n',
      sol='''
k = int(input())
n = int(input())
print((n - 1) % k + 1)
''',
      samples=['3 4', '5 10'],
      hidden=[('3 3', 'the last kid'), ('3 1', 'the first candy'), ('1 100', 'only one kid'), ('7 1000000000', 'a billion candies'),
              ('1000 999', 'a big circle'), ('4 9', 'the third round')],
      bugs=['k=int(input())\nn=int(input())\nprint(n%k)'])
def _(k, n):
    r = n % k
    if r == 0:
        return k, f'{n} % {k} = 0: candy {n} is the last one of a full round, so it goes to the last kid, kid {k}.'
    return r, f'{n} % {k} = {r}: after the full rounds, candy {n} is number {r} in its round, so kid {r} gets it.'


@prob('b9', 'Train Seats', 'counting from 1',
      story='The desert express has carriages with <var>s</var> seats each. The seats are numbered 1, 2, 3, … through the whole train.',
      task='Read <var>s</var> and a ticket’s seat number <var>t</var>. Print the carriage number (counting from 1) '
           'and the seat number inside that carriage (also counting from 1).',
      inp='Two lines: <var>s</var>, then <var>t</var>.', out='Two integers on one line: the carriage and the seat.',
      lim='1 ≤ s ≤ 100, 1 ≤ t ≤ 10⁶',
      hints=['If the seats were numbered from 0, the answer would be <code>t // s</code> and <code>t % s</code>. So count from 0 first: use <code>t - 1</code>.',
             ('Then add 1 back to both answers.', 'z = t - 1\ncar = z // s + 1\nseat = ...\nprint(car, seat)')],
      code='s = int(input())\nt = int(input())\n',
      sol='''
s = int(input())
t = int(input())
z = t - 1
print(z // s + 1, z % s + 1)
''',
      samples=['10 23', '10 20'],
      hidden=[('10 1', 'the very first seat'), ('10 10', 'the end of carriage 1'), ('10 11', 'the start of carriage 2'),
              ('1 7', 'one seat per carriage'), ('100 1000000', 'a very long train'), ('6 31', 'the sixth carriage')],
      bugs=['s=int(input())\nt=int(input())\nprint(t//s+1, t%s)'])
def _(s, t):
    c, k = divmod(t - 1, s)
    if c == 0:
        return [1, t], f'Seat {t} is among the first {s} seats, so it is in carriage 1, seat {t}.'
    return [c + 1, k + 1], f'Carriages 1 to {c} hold {c} × {s} = {c * s} seats. Seat {t} comes after them: carriage {c + 1}, seat {t} − {c * s} = {k + 1}.'


@prob('b10', 'Three Brothers', 'fair shares',
      story='Three brothers share <var>n</var> gold bars as fairly as they can. Gold bars can’t be cut!',
      task='Read <var>n</var>. The three shares must differ by at most 1 bar. Print the three shares from biggest to smallest.',
      inp='One integer <var>n</var>.', out='Three integers on one line.', lim='0 ≤ n ≤ 10⁹',
      hints=['Everyone gets at least <code>n // 3</code>. The leftover, <code>n % 3</code>, is 0, 1 or 2 bars.',
             ('Give each leftover bar to a different brother, starting with the first.',
              'q = n // 3\nr = n % 3\nif r == 0:\n    print(q, q, q)\nelif r == 1:\n    print(q + 1, q, q)\nelse:\n    ...')],
      code='n = int(input())\n',
      sol='''
n = int(input())
q = n // 3
r = n % 3
if r == 0:
    print(q, q, q)
elif r == 1:
    print(q + 1, q, q)
else:
    print(q + 1, q + 1, q)
''',
      samples=['10', '9'],
      hidden=[('11', 'two bars left over'), ('0', 'no gold'), ('1', 'one bar'), ('2', 'two bars'), ('1000000000', 'a billion bars'),
              ('100', 'a hundred bars')],
      bugs=['n=int(input())\nq=n//3\nprint(q+n%3, q, q)'])
def _(n):
    q, r = divmod(n, 3)
    sh = [q + 1 if i < r else q for i in range(3)]
    if r == 0:
        return sh, f'{n} = 3 × {q}, so everyone gets {q}.'
    who = 'the first brother' if r == 1 else 'the first two brothers'
    return sh, f'{n} = 3 × {q} + {r}. Everyone gets {q}, and the {pl(r, "leftover bar")} go{"es" if r == 1 else ""} to {who}.'
