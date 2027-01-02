# World 7, Windmill Valley: while loops go on until it is done, and the digits of a number (levels g1-g13)
from core import prob, pl, plus, seq, chain, par

N1 = 'n = int(input())\n'


def digits(n):
    return [int(c) for c in str(abs(n))]


@prob('g1', 'Until the Wind Stops', 'while · until 0',
      story='Welcome to Windmill Valley! While the wind blows, the mill grinds one sack of grain after the other. Nobody knows how many it will be: at some point the wind just stops.',
      task='Read the weights of the sacks, one after the other, until you read a <b>0</b>: then the wind has stopped. '
           'Print how many sacks were ground and their total weight. The 0 is not a sack.',
      inp='The weights, each on its own line. The last number is 0.', out='Two integers: the number of sacks and the total weight.',
      lim='0 to 100 sacks, 1 ≤ each weight ≤ 1000',
      hints=['A <code>for</code> loop must know how often it will run. Here nobody knows! A <code>while</code> loop runs <b>as long as</b> its condition is true.',
             'Read the first number before the loop. Inside the loop, use the number first, and then read the next one. That is how the loop can meet the 0.',
             ('In code:', 'count = 0\ntotal = 0\nx = int(input())\nwhile x != 0:\n    count = count + 1\n    total = ...\n    x = int(input())\nprint(count, total)')],
      code='x = int(input())\n',
      sol='''
count = 0
total = 0
x = int(input())
while x != 0:
    count = count + 1
    total = total + x
    x = int(input())
print(count, total)
''',
      samples=['5 3 8 0', '0'],
      hidden=[('7 0', 'one sack'), ('10 100 1000 0', 'numbers that end in 0 do not stop the wind'), ('1 1 1 1 1 1 1 1 1 1 1 1 0', 'a dozen tiny sacks'),
              ('1000 1000 1000 1000 1000 0', 'heavy sacks'), ('42 17 8 99 3 250 61 0', 'a windy day')],
      bugs=['x=1\nc=t=0\nwhile x!=0:\n    x=int(input())\n    c+=1\n    t+=x\nprint(c,t)', 'x=int(input())\nc=t=0\nwhile x%10!=0:\n    c+=1\n    t+=x\n    x=int(input())\nprint(c,t)',
            'x=int(input())\nprint(1,x)'])
def _(*a):
    a = a[:-1]
    if not a:
        return (0, 0), 'The very first number is 0: no wind, no sacks, no weight.'
    return (len(a), sum(a)), f'{pl(len(a), "sack")} come before the 0, and {plus(a)} = {sum(a)}.' if len(a) > 1 else f'One sack comes before the 0. It weighs {a[0]}.'


@prob('g2', 'The Mill’s Lock', 'while · until it is right',
      story='A secret number opens the door of the mill, and Miller Moe has forgotten it! Luckily, the lock gives a hint after every wrong try.',
      task='Read the secret number, and then Moe’s guesses, one after the other, until he gets it right. For a wrong guess print <b>HIGHER</b> if the secret number is bigger '
           'than the guess, or <b>LOWER</b> if it is smaller. For the right guess print <b>OPEN</b> and stop.',
      inp='First the secret number, then the guesses, each on its own line. The last guess is right.', out='One word for each guess, each on its own line.',
      lim='1 to 100 guesses, −1000 ≤ each number ≤ 1000',
      hints=['The loop goes on as long as the guess is not the secret number: <code>while guess != secret:</code>',
             ('Inside the loop, give the hint and read the next guess. Forget to read it, and the loop never ends! OPEN comes after the loop.',
              'secret = int(input())\nguess = int(input())\nwhile guess != secret:\n    if ...:\n        print("HIGHER")\n    else:\n        print("LOWER")\n    guess = int(input())\nprint("OPEN")')],
      code='secret = int(input())\nguess = int(input())\n',
      sol='''
secret = int(input())
guess = int(input())
while guess != secret:
    if secret > guess:
        print("HIGHER")
    else:
        print("LOWER")
    guess = int(input())
print("OPEN")
''',
      samples=['42 50 20 42', '7 7'],
      hidden=[('1 1000 500 2 1', 'always too big'), ('1000 1 999 1000', 'always too small'), ('500 499 501 499 501 500', 'just next to it'), ('9 10 9', 'one wrong try'),
              ('64 50 75 62 69 65 63 64', 'a long search'), ('-5 5 -10 -4 -5', 'a negative secret'), ('0 -1 1 0', 'the secret is 0'),
              ('-20 -3 -30 -20', 'all below 0')],
      bugs=['s=int(input())\ng=int(input())\nwhile g!=s:\n    print("LOWER" if s>g else "HIGHER")\n    g=int(input())\nprint("OPEN")',
            's=int(input())\ng=int(input())\nif g<s: print("HIGHER")\nelif g>s: print("LOWER")\nprint("OPEN")',
            's=int(input())\ng=int(input())\nwhile g!=s:\n    print("HIGHER" if abs(s)>abs(g) else "LOWER")\n    g=int(input())\nprint("OPEN")'])
def _(s, *g):
    ans = ['HIGHER' if x < s else 'LOWER' for x in g[:-1]] + ['OPEN']
    if len(g) == 1:
        return ans, f'The first guess is already right: {s}.'
    say = [f'{x} is too {"small" if x < s else "big"}' for x in g[:-1]]
    return ans, f'{", ".join(say[:4])}{", and so on" if len(say) > 4 else ""}. At last, {s} opens the door.'


@prob('g3', 'Loading Sacks', 'while with two conditions',
      story='The sacks of flour stand in a row next to the cart. Moe loads them one after the other, and he never changes the order.',
      task='The cart can carry <var>m</var> kilos. Moe loads the <var>n</var> sacks in the given order and stops at the first sack that would make the cart too heavy. '
           'Print how many sacks are on the cart and how much they weigh together.',
      inp='Three lines: <var>m</var>, then <var>n</var>, then the <var>n</var> weights with spaces between them.', out='Two integers: the number of loaded sacks and their total weight.',
      lim='0 ≤ m ≤ 10⁵, 1 ≤ n ≤ 100, 1 ≤ each weight ≤ 1000',
      hints=['There are two reasons to stop: there is no sack left, or the next sack is too heavy. So the <code>while</code> needs two conditions with <code>and</code>.',
             ('<code>i</code> counts the loaded sacks, and <code>a[i]</code> is the next one. Check <code>i &lt; n</code> first: if it is false, Python does not even look at <code>a[i]</code>.',
              'i = 0\ntotal = 0\nwhile i < n and ...:\n    total = total + a[i]\n    i = i + 1\nprint(i, total)')],
      code='m = int(input())\nn = int(input())\na = list(map(int, input().split()))\n',
      sol='''
m = int(input())
n = int(input())
a = list(map(int, input().split()))
i = 0
total = 0
while i < n and total + a[i] <= m:
    total = total + a[i]
    i = i + 1
print(i, total)
''',
      samples=['100\n5\n40 30 50 10 5', '60\n3\n20 20 20'],
      hidden=[('10\n1\n10', 'one sack that just fits'), ('10\n1\n11', 'one kilo too much'), ('50\n4\n60 1 1 1', 'the first sack is already too heavy'), ('100000\n3\n1 2 3', 'an enormous cart'),
              ('20\n5\n5 5 5 5 5', 'exactly full, with one sack left'), ('30\n6\n10 10 11 10 1 1', 'the small sacks at the back must wait'),
              ('500\n10\n120 80 45 90 60 30 75 20 10 5', 'a longer row'), ('0\n2\n5 3', 'a broken cart that can carry nothing')],
      bugs=['m=int(input())\nn=int(input())\na=list(map(int,input().split()))\nt=c=0\nfor x in a:\n    if t+x<=m: t+=x; c+=1\nprint(c,t)',
            'm=int(input())\nn=int(input())\na=list(map(int,input().split()))\ni=t=0\nwhile i<n and t+a[i]<m:\n    t+=a[i]; i+=1\nprint(i,t)',
            'm=int(input())\nn=int(input())\na=list(map(int,input().split()))\ni=t=0\nwhile t+a[i]<=m:\n    t+=a[i]; i+=1\nprint(i,t)',
            'm=int(input())\nn=int(input())\na=list(map(int,input().split()))\ni=t=0\nwhile i<n and t<m:\n    t+=a[i]; i+=1\nprint(i,t)'])
def _(m, n, *a):
    i = t = 0
    while i < n and t + a[i] <= m:
        t += a[i]
        i += 1
    if i == 0:
        return (0, 0), f'The very first sack weighs {a[0]} kilos. That is more than {m}, so nothing gets loaded.'
    load = f'{plus(a[:i])} = {t}' if i > 1 else f'the first sack weighs {t}'
    if i == n:
        return (i, t), f'{"All " + str(n) + " sacks fit" if n > 1 else "The only sack fits"}: {load} kilos, and the cart can carry {m}.'
    return (i, t), f'{pl(i, "sack")}: {load} kilos. The next sack weighs {a[i]}, and {t} + {a[i]} = {t + a[i]} is more than {m}. So Moe stops here.'


@prob('g4', 'Hare and Tortoise', 'while · catching up',
      story='The tortoise got a head start, as always. Now <var>d</var> meters lie between the hare and the tortoise. Ready, steady, go!',
      task='Every minute the hare runs <var>a</var> meters and the tortoise walks <var>b</var> meters, both in the same direction. Read <var>d</var>, <var>a</var> and <var>b</var>. '
           'Print after how many whole minutes the hare has reached the tortoise or passed it. If that never happens, print <b>NEVER</b>.',
      inp='Three lines: <var>d</var>, <var>a</var>, <var>b</var>.', out='One integer or NEVER.', lim='1 ≤ d ≤ 10⁵, 0 ≤ a, b ≤ 1000',
      hints=['What happens in one minute? The gap changes by <code>b - a</code>. Repeat that as long as the gap is bigger than 0, and count the minutes.',
             'If the hare is not faster than the tortoise, the gap never gets smaller, and the loop would run forever. Check that <b>before</b> the loop!',
             ('In code:', 'if a <= b:\n    print("NEVER")\nelse:\n    minutes = 0\n    while d > 0:\n        d = ...\n        minutes = minutes + 1\n    print(minutes)')],
      code='d = int(input())\na = int(input())\nb = int(input())\n',
      sol='''
d = int(input())
a = int(input())
b = int(input())
if a <= b:
    print("NEVER")
else:
    minutes = 0
    while d > 0:
        d = d - a + b
        minutes = minutes + 1
    print(minutes)
''',
      samples=['100 30 10', '50 10 10'],
      hidden=[('10 4 1', 'it takes a part of the last minute, too'), ('100 5 9', 'the tortoise is faster today'), ('7 1000 0', 'a very fast hare'), ('5 0 0', 'both are asleep'), ('1 1 0', 'one meter, one minute'),
              ('99999 1000 999', 'only one meter faster'), ('60 25 5', 'just reached')],
      bugs=['d=int(input())\na=int(input())\nb=int(input())\nprint(d//(a-b) if a>b else "NEVER")', 'd=int(input())\na=int(input())\nb=int(input())\nprint(d//(a-b)+1 if a>b else "NEVER")',
            'd=int(input())\na=int(input())\nb=int(input())\nif a<b: print("NEVER")\nelse: print(-(-d//(a-b)) if a>b else 0)'])
def _(d, a, b):
    if a <= b:
        return 'NEVER', f'The hare runs {a} meters a minute, the tortoise {b}. The hare is not faster, so the gap never gets smaller.'
    v = a - b
    m = -(-d // v)
    return m, f'Every minute the gap gets {a} − {b} = {pl(v, "meter")} smaller. In {pl(m, "minute")} that is {m * v}, enough for {pl(d, "meter")}.' + \
        (f' In {pl(m - 1, "minute")} it is only {(m - 1) * v}.' if m > 1 else '')


@prob('g5', 'Lemonade Bottles', 'while · swapping',
      story='Grinding flour makes you thirsty! In the mill shop you get one full bottle of lemonade for <var>k</var> empty ones.',
      task='Moe has <var>n</var> full bottles. He drinks them. Whenever he has <var>k</var> empty bottles, he swaps them for one full bottle and drinks that one, too. '
           'Read <var>n</var> and <var>k</var>. Print how many bottles he can drink in total.',
      inp='Two lines: <var>n</var>, then <var>k</var>.', out='One integer.', lim='0 ≤ n ≤ 10⁹, 2 ≤ k ≤ 100',
      hints=['After drinking, all bottles are empty. With 10 empty bottles and <var>k</var> = 3 Moe gets <code>10 // 3 = 3</code> new ones, and <code>10 % 3 = 1</code> empty bottle stays.',
             'The new bottles get empty, too! So next time he has 1 + 3 = 4 empty bottles. Repeat this as long as there are at least <var>k</var> of them.',
             ('In code:', 'total = n\nempty = n\nwhile empty >= k:\n    new = empty // k\n    total = total + new\n    empty = ...\nprint(total)')],
      code='n = int(input())\nk = int(input())\n',
      sol='''
n = int(input())
k = int(input())
total = n
empty = n
while empty >= k:
    new = empty // k
    total = total + new
    empty = empty % k + new
print(total)
''',
      samples=['10 3', '5 4'],
      hidden=[('0 5', 'nothing to drink'), ('2 3', 'not enough to swap'), ('3 3', 'exactly one swap'), ('9 3', 'swap, and swap again'), ('1 2', 'a single bottle'), ('100 10', 'a hundred bottles'),
              ('1000000000 2', 'a billion bottles')],
      bugs=['n=int(input())\nk=int(input())\nprint(n+n//k)', 'n=int(input())\nk=int(input())\nt=n\nwhile n>=k:\n    n=n//k\n    t+=n\nprint(t)', 'n=int(input())\nk=int(input())\nprint(n+n//(k-1))'])
def _(n, k):
    e, rounds = n, [n]
    while e >= k:
        rounds.append(e // k)
        e = e % k + e // k
    if n == 0:
        return 0, 'There is nothing to drink and nothing to swap.'
    if len(rounds) == 1:
        return n, f'Moe drinks {pl(n, "bottle")}. {pl(n, "empty bottle")} {"is" if n == 1 else "are"} not enough for a swap: he needs {k}.'
    return sum(rounds), f'First {pl(n, "bottle")}, then for the empty ones {", then ".join(map(str, rounds[1:4]))}{", and so on" if len(rounds) > 4 else ""}. ' \
        f'Together: {plus(rounds)} = {sum(rounds)}.'


@prob('g6', 'Digit Harvest', 'the digits of a number',
      story='Harvest time! Bit picks the digits of a number like apples: always the last one, until no digit is left on the tree.',
      task='Read <var>n</var>. Print how many digits it has, and the sum of its digits. (A minus sign is not a digit.)',
      inp='One integer <var>n</var>.', out='Two integers: the number of digits and their sum.', lim='−10¹⁸ ≤ n ≤ 10¹⁸',
      hints=['<code>n % 10</code> is the last digit, and <code>n // 10</code> is the number without its last digit. For 4075 that is 5 and 407.',
             'Do both again and again, until the number is 0. Then all digits are harvested.',
             'For a negative number, <code>%</code> and <code>//</code> do not give the digits that you see: <code>-12 % 10</code> is 8. And <code>n // 10</code> never gets to 0, because <code>-1 // 10</code> is -1 again. So start with <code>n = abs(n)</code>, the number without its minus sign.',
             ('One number is special: 0 has one digit, but the loop would not even start.',
              'n = abs(n)\nif n == 0:\n    print(1, 0)\nelse:\n    count = 0\n    total = 0\n    while n > 0:\n        digit = n % 10\n        count = count + 1\n        total = ...\n        n = ...\n    print(count, total)')],
      code=N1,
      sol='''
n = int(input())
n = abs(n)
if n == 0:
    print(1, 0)
else:
    count = 0
    total = 0
    while n > 0:
        digit = n % 10
        count = count + 1
        total = total + digit
        n = n // 10
    print(count, total)
''',
      samples=['4075', '9'],
      hidden=[('0', 'zero has a digit, too'), ('10', 'a zero at the end'), ('1000000', 'six zeros'), ('123456789', 'all digits but zero'), ('999999999999999999', 'eighteen nines'),
              ('1000000000000000000', 'the biggest number'), ('-4075', 'the minus sign is not a digit'), ('-9', 'one digit and a minus'),
              ('-10', 'negative, with a zero'), ('-1000000000000000000', 'the smallest number')],
      bugs=['n=int(input())\nc=t=0\nwhile n>0:\n    c+=1; t+=n%10; n//=10\nprint(c,t)', 'n=int(input())\nc=t=0\nwhile n>9:\n    c+=1; t+=n%10; n//=10\nprint(c+1,t)',
            'n=int(input())\nc=t=0\nwhile n%10>0:\n    c+=1; t+=n%10; n//=10\nprint(c,t)',
            'n=input().strip()\nprint(len(n),sum(int(c) for c in n if c!="-"))'])
def _(n):
    d = digits(n)
    s = 'The minus sign does not count. ' if n < 0 else ''
    if len(d) == 1:
        return (1, d[0]), 'We write 0 with one digit, and the sum is 0.' if n == 0 else f'{s}{d[0]} is just one digit, and that is also the sum.'
    return (len(d), sum(d)), f'{s}{len(d)} digits, and {plus(d)} = {sum(d)}.'


@prob('g7', 'Mirror Sum', 'building a number from digits',
      story='In the quiet mill pond, every number sees its mirror image: 123 looks into the water and sees 321.',
      task='Read <var>n</var>. Print the sum of <var>n</var> and its mirror image. Zeros at the front fall away: the mirror image of 120 is 021, and that is just 21. '
           'A minus sign stays in front: the mirror image of −120 is −21.',
      inp='One integer <var>n</var>.', out='One integer.', lim='−10¹⁸ ≤ n ≤ 10¹⁸',
      hints=['Take the digits from the end, as in Digit Harvest, and build a new number from them.',
             'To put the digit 3 behind the number 12, calculate 12 × 10 + 3 = 123.',
             'For a negative number, build the mirror image of <code>abs(n)</code>, the number without its minus sign. Put the minus sign back at the end.',
             ('The loop uses up <var>n</var>, so keep a copy of it for the sum.',
              'rest = abs(n)\nmirror = 0\nwhile rest > 0:\n    mirror = mirror * 10 + ...\n    rest = ...\nif n < 0:\n    mirror = ...\nprint(n + mirror)')],
      code=N1,
      sol='''
n = int(input())
rest = abs(n)
mirror = 0
while rest > 0:
    mirror = mirror * 10 + rest % 10
    rest = rest // 10
if n < 0:
    mirror = -mirror
print(n + mirror)
''',
      samples=['123', '120'],
      hidden=[('7', 'one digit is its own mirror image'), ('100', 'zeros fall away'), ('55', 'the sum gets a digit more'), ('908', 'a zero in the middle'), ('1000000000000000000', 'the biggest number'),
              ('123456789987654321', 'the same in the mirror'), ('0', 'zero in the mirror'), ('-123', 'a negative number'),
              ('-120', 'negative, and a zero falls away'), ('-7', 'one digit and a minus'), ('-1000000000000000000', 'the smallest number')],
      bugs=['n=int(input())\nm=0\nwhile n>0:\n    m=m*10+n%10; n//=10\nprint(n+m)', 'n=int(input())\nprint(n+n)', 'n=int(input())\nr=n\nm=0\nwhile r>9:\n    m=m*10+r%10; r//=10\nprint(n+m)',
            'n=int(input())\nprint(n+int(str(abs(n))[::-1]))', 'n=int(input())\nr=n\nm=0\nwhile r>0:\n    m=m*10+r%10; r//=10\nprint(n+m)'])
def _(n):
    t = ('-' if n < 0 else '') + str(abs(n))[::-1]
    r = int(t)
    if abs(n) < 10:
        return 2 * n, f'One digit is its own mirror image: {n} + {par(n)} = {2 * n}.'
    return n + r, f'The mirror image of {n} is {t}' + (f', and that is {r}' if t.strip('-')[0] == '0' else '') + f'. {n} + {par(r)} = {n + r}.'


@prob('g8', 'Growing Harvest', 'while · until it is enough',
      story='On day 1 the farmers bring 1 sack of grain, on day 2 they bring 4, on day 3 they bring 9. On day <var>i</var> it is <var>i</var> × <var>i</var> sacks!',
      task='Moe needs at least <var>n</var> sacks. Read <var>n</var>. Print after how many days he has enough.',
      inp='One integer <var>n</var>.', out='One integer.', lim='0 ≤ n ≤ 10¹⁵',
      hints=['You need two variables: the day, and the total so far. Each round of the loop is one more day.',
             ('Go on as long as the total is too small. If Moe has <b>exactly</b> <var>n</var> sacks, that is enough.',
              'day = 0\ntotal = 0\nwhile ...:\n    day = day + 1\n    total = total + day * day\nprint(day)')],
      code=N1,
      sol='''
n = int(input())
day = 0
total = 0
while total < n:
    day = day + 1
    total = total + day * day
print(day)
''',
      samples=['14', '15'],
      hidden=[('1', 'one sack is enough'), ('2', 'one more than day 1 brings'), ('5', 'exactly enough after two days'), ('1000', 'a thousand sacks'), ('338350', 'exactly a hundred days'), ('338351', 'just over a hundred days'),
              ('1000000000000000', 'a mountain of grain'), ('0', 'no grain needed')],
      bugs=['n=int(input())\nd=t=0\nwhile t<=n:\n    d+=1; t+=d*d\nprint(d)', 'n=int(input())\nd=0\nwhile d*d<n: d+=1\nprint(d)', 'n=int(input())\nd=t=0\nwhile t<n:\n    t+=d*d; d+=1\nprint(d)',
            'n=int(input())\nd=t=1\nwhile t<n:\n    d+=1; t+=d*d\nprint(d)'])
def _(n):
    d = t = 0
    while t < n:
        d += 1
        t += d * d
    if d == 0:
        return 0, 'Moe needs no grain, so he has enough before the first day: 0.'
    if d == 1:
        return 1, 'Day 1 brings 1 sack, and that is enough.'
    return d, f'After {pl(d, "day")} Moe has {plus([i * i for i in (range(1, d + 1) if d < 9 else [*range(1, 9), d])], 4)} = {t} sacks. ' \
        f'{"That is exactly enough" if t == n else f"That is enough for {n}"}. One day earlier there {"was" if d == 2 else "were"} only {t - d * d}.'


@prob('g9', 'Hailstones', 'while with if',
      story='In a storm cloud, a hailstone goes up and down, up and down, until it falls to the ground.',
      task='A hailstone starts at height <var>n</var>. In each step an <b>even</b> height is halved. An <b>odd</b> height is multiplied by 3, and then 1 is added. At height 1 the hailstone lies on the ground. '
           'Read <var>n</var>. Print the number of steps, and the highest height on the way (the start counts, too).',
      inp='One integer <var>n</var>.', out='Two integers: the number of steps and the highest height.', lim='1 ≤ n ≤ 10⁶',
      hints=['From 6 the way is 6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1. That is 8 steps, and the highest point is 16.',
             'The loop goes on as long as <var>n</var> is not 1. Use <code>//</code> to halve the number: <code>/</code> would make a decimal number.',
             ('In code:', 'steps = 0\nhighest = n\nwhile n != 1:\n    if n % 2 == 0:\n        n = n // 2\n    else:\n        n = ...\n    steps = steps + 1\n    if n > highest:\n        ...\nprint(steps, highest)')],
      code=N1,
      sol='''
n = int(input())
steps = 0
highest = n
while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = n * 3 + 1
    steps = steps + 1
    if n > highest:
        highest = n
print(steps, highest)
''',
      samples=['6', '1'],
      hidden=[('2', 'one step down'), ('64', 'it only falls'), ('3', 'up first'), ('27', 'a famous long flight'), ('97', 'even longer'), ('1000000', 'a million'), ('837799', 'the longest flight below a million')],
      bugs=['n=int(input())\ns=0\nh=n\nwhile n!=1:\n    if n%2==0: n//=2\n    if n%2==1: n=n*3+1\n    s+=1\n    h=max(h,n)\n    if s>999: break\nprint(s,h)',
            'n=int(input())\ns=h=0\nwhile n!=1:\n    n=n//2 if n%2==0 else n*3+1\n    s+=1\n    h=max(h,n)\nprint(s,h)',
            'n=int(input())\ns=1\nh=n\nwhile n!=1:\n    n=n//2 if n%2==0 else n*3+1\n    s+=1\n    h=max(h,n)\nprint(s,h)'])
def _(n):
    xs = [n]
    while xs[-1] != 1:
        x = xs[-1]
        xs.append(x // 2 if x % 2 == 0 else x * 3 + 1)
    if n == 1:
        return (0, 1), 'The hailstone starts at height 1. It is on the ground already: 0 steps.'
    return (len(xs) - 1, max(xs)), f'{chain(xs, " → ", 9)}: {pl(len(xs) - 1, "step")}, and the highest point is {max(xs)}.'


@prob('g10', 'The Tallest Mills', 'digits · best so far',
      story='The windmills on the hill look like the digits of a number: some are small, some are tall. How tall are the tallest, and how many of them are there?',
      task='Read <var>n</var>. Print its biggest digit, and how many times this digit occurs in <var>n</var>. (A minus sign is not a digit.)',
      inp='One integer <var>n</var>.', out='Two integers: the biggest digit and how often it occurs.', lim='−10¹⁸ ≤ n ≤ 10¹⁸',
      hints=['Take the digits from the end, one by one. Remember the biggest digit so far, and how often you have seen it. Start with <code>n = abs(n)</code>, so that a minus sign does not get in the way.',
             ('Three things can happen: the digit is bigger than the best (start to count again at 1), it is equal to the best (count one more), or it is smaller (do nothing). The number 0 needs its own <code>if</code>.',
              'n = abs(n)\nbest = 0\ncount = 0\nif n == 0:\n    count = 1\nwhile ...:\n    digit = n % 10\n    if digit > best:\n        best = digit\n        count = 1\n    elif digit == best:\n        count = ...\n    n = n // 10\nprint(best, count)')],
      code=N1,
      sol='''
n = int(input())
n = abs(n)
best = 0
count = 0
if n == 0:
    count = 1
while n > 0:
    digit = n % 10
    if digit > best:
        best = digit
        count = 1
    elif digit == best:
        count = count + 1
    n = n // 10
print(best, count)
''',
      samples=['37717', '1000'],
      hidden=[('0', 'only a zero'), ('9', 'one digit'), ('10', 'the tallest is at the front'), ('123456789', 'from small to tall'), ('987654321', 'from tall to small'),
              ('22122', 'counted from both sides'), ('999999999999999999', 'all of them are the tallest'), ('505050', 'zeros in between'),
              ('-37717', 'a negative number'), ('-9', 'one digit and a minus'), ('-505050', 'negative, with zeros in between')],
      bugs=['n=int(input())\nb=c=0\nwhile n>0:\n    d=n%10\n    if d>b: b=d; c=1\n    elif d==b: c+=1\n    n//=10\nprint(b,c)',
            'n=int(input())\nb=0\nc=1 if n==0 else 0\nwhile n>0:\n    d=n%10\n    if d>=b: b=d; c+=1\n    n//=10\nprint(b,c)',
            'n=int(input())\nb=0\nc=1\nwhile n>0:\n    d=n%10\n    if d>b: b=d; c=1\n    n//=10\nprint(b,c)',
            'n=int(input())\nb=0\nc=1 if n==0 else 0\nwhile n>0:\n    d=n%10\n    if d>b: b=d; c=1\n    elif d==b: c+=1\n    n//=10\nprint(b,c)'])
def _(n):
    d = digits(n)
    b, c = max(d), d.count(max(d))
    if abs(n) < 10:
        return (b, 1), f'There is only one digit, {b}, and it occurs once.'
    return (b, c), f'The digits are {seq(d)}. The biggest one is {b}, and it occurs {"once" if c == 1 else f"{c} times"}.'


@prob('g11', 'The Broken Key', 'while True and break',
      story='Moe types the numbers of his sacks on a very old typewriter. One key is broken, so this digit never appears on the paper.',
      task='Read <var>n</var> and the digit <var>d</var> of the broken key. Print the number that is left when you leave out every digit <var>d</var>. '
           'If no digit is left at all, print <b>EMPTY</b>. Zeros at the front fall away: 1020 without its 1 is 020, and that is 20. '
           'A minus sign stays in front, but −0 is just 0.',
      inp='Two lines: <var>n</var>, then <var>d</var>.', out='One integer or EMPTY.', lim='−10¹⁸ ≤ n ≤ 10¹⁸, 0 ≤ d ≤ 9',
      hints=['Take the digits from the end, and put the good ones together again. The first good digit has the value 1, the next one 10, then 100, …',
             'Count how many digits are left. If the count is 0, print EMPTY. (The number 0 can also be a correct answer!)',
             'Work with <code>rest = abs(n)</code>, the number without its minus sign. If <var>n</var> is negative, print <code>-result</code> at the end.',
             ('<code>while True:</code> runs until a <code>break</code>. So the loop looks at least at one digit, even if <var>n</var> is 0.',
              'rest = abs(n)\nresult = 0\nplace = 1\nleft = 0\nwhile True:\n    digit = rest % 10\n    if digit != d:\n        result = result + digit * place\n        place = ...\n        left = left + 1\n    rest = rest // 10\n    if rest == 0:\n        break')],
      code='n = int(input())\nd = int(input())\n',
      sol='''
n = int(input())
d = int(input())
rest = abs(n)
result = 0
place = 1
left = 0
while True:
    digit = rest % 10
    if digit != d:
        result = result + digit * place
        place = place * 10
        left = left + 1
    rest = rest // 10
    if rest == 0:
        break
if left == 0:
    print("EMPTY")
elif n < 0:
    print(-result)
else:
    print(result)
''',
      samples=['1727 7', '555 5'],
      hidden=[('1020 1', 'a zero at the front falls away'), ('100 1', 'only zeros are left'), ('123 9', 'nothing is missing'), ('0 0', 'a zero that is not printed'), ('0 5', 'zero stays zero'), ('8 8', 'one digit, broken'),
              ('9090909 0', 'no zeros at all'), ('123456789123456789 5', 'a long number'), ('-1727 7', 'a negative number'),
              ('-55 5', 'only the minus sign is left'), ('-100 1', 'negative, and only zeros are left'), ('-1020 1', 'the minus sign stays'),
              ('-8 3', 'negative, nothing is missing')],
      bugs=['n=input().strip()\nd=input().strip()\ns=n.replace(d,"")\nprint(s if s else "EMPTY")', 'n=int(input())\nd=int(input())\nr=0\np=1\nwhile n>0:\n    x=n%10\n    if x!=d: r+=x*p; p*=10\n    n//=10\nprint(r if r else "EMPTY")',
            'n=int(input())\nd=int(input())\nr=0\nwhile n>0:\n    x=n%10\n    if x!=d: r=r*10+x\n    n//=10\nprint(r if r else "EMPTY")',
            'n=int(input())\nd=int(input())\ns=str(abs(n)).replace(str(d),"")\nprint(int(s) if s else "EMPTY")',
            'n=input().strip()\nd=input().strip()\ns=n.replace(d,"")\nprint(int(s) if s else "EMPTY")'])
def _(n, d):
    s = str(n).replace(str(d), '')
    if s == str(n):
        return n, f'{n} has no {d} in it, so nothing is missing.'
    if s in ('', '-'):
        return 'EMPTY', f'{"Every digit" if abs(n) > 9 else "The only digit"} of {n} is {"an" if d == 8 else "a"} {d}, so nothing is left: EMPTY.'
    return int(s), f'{n} without every {d} is {s}' + (f', and that is the number {int(s)}.' if str(int(s)) != s else '.')


@prob('g12', 'Down to One Digit', 'a loop inside a loop',
      story='Moe has a trick: he adds up the digits of a number, then the digits of the result, and so on, until only one digit is left.',
      task='Read <var>n</var>. Add up its digits, and do the same with every result, until the number has only one digit. Print how many rounds that takes, and the digit at the end. (Leave out a minus sign right at the start.)',
      inp='One integer <var>n</var>.', out='Two integers: the number of rounds and the last digit.', lim='−10¹⁸ ≤ n ≤ 10¹⁸',
      hints=['From 9875 it goes 9875 → 29 → 11 → 2. That is 3 rounds, and 2 is left. From −9875 it is the same: <code>n = abs(n)</code> takes the minus sign away.',
             'The outer loop goes on as long as the number has more than one digit: <code>while n &gt; 9:</code>. The inner loop adds up the digits, as in Digit Harvest.',
             ('After the inner loop, the sum becomes the new number.', 'n = abs(n)\nrounds = 0\nwhile n > 9:\n    total = 0\n    while n > 0:\n        total = total + n % 10\n        n = n // 10\n    n = ...\n    rounds = rounds + 1\nprint(rounds, n)')],
      code=N1,
      sol='''
n = int(input())
n = abs(n)
rounds = 0
while n > 9:
    total = 0
    while n > 0:
        total = total + n % 10
        n = n // 10
    n = total
    rounds = rounds + 1
print(rounds, n)
''',
      samples=['9875', '7'],
      hidden=[('0', 'nothing to add'), ('10', 'one round'), ('99', 'two rounds'), ('199', 'three rounds'), ('100000000', 'a one and many zeros'), ('123456789', 'all the digits'), ('999999999999999999', 'eighteen nines'),
              ('-9875', 'a negative number'), ('-7', 'one digit and a minus'), ('-10', 'negative, one round')],
      bugs=['n=int(input())\nprint(1 if n>9 else 0,sum(map(int,str(n))))', 'n=int(input())\nprint(1,n%9)', 'n=int(input())\nr=0\nwhile n>=9:\n    n=sum(map(int,str(n)))\n    r+=1\n    if r>50: break\nprint(r,n)',
            'n=int(input())\nr=0\nwhile n>9:\n    n=sum(map(int,str(n)))\n    r+=1\nprint(r,n)'])
def _(n):
    xs = [abs(n)]
    m = 'Without the minus sign: ' if n < 0 else ''
    while xs[-1] > 9:
        xs.append(sum(digits(xs[-1])))
    if xs[0] < 10:
        return (0, xs[0]), f'{m}{xs[0]} has only one digit already, so no round is needed.'
    return (len(xs) - 1, xs[-1]), f'{m}{" → ".join(map(str, xs))}: {pl(len(xs) - 1, "round")}, and {xs[-1]} is left.'


@prob('g13', 'Swap the Ends', 'finding the first digit',
      story='A long board with a number hangs over the door of the mill. Two little robots stand at its ends, at the first and the last digit. Now they change places!',
      task='Read <var>n</var>. Swap its first and its last digit, and print the new number. Zeros at the front fall away: 120 becomes 021, and that is 21. '
           'A minus sign stays in front: −120 becomes −21.',
      inp='One integer <var>n</var>.', out='One integer.', lim='−10¹⁸ ≤ n ≤ 10¹⁸',
      hints=['The last digit is <code>n % 10</code>. For the first digit you need the value of its place: for 12345 it is 10000, and <code>12345 // 10000</code> is 1.',
             'Start with <code>place = 1</code>, and multiply it by 10 as long as <code>n // place</code> still has more than one digit.',
             'Do all of this with <code>m = abs(n)</code>, the number without its minus sign. If <var>n</var> is negative, put the minus sign back at the end.',
             ('Take both digits away from <var>m</var>, and put them back at their new places.',
              'm = abs(n)\nplace = 1\nwhile m // place >= 10:\n    place = place * 10\nfirst = m // place\nlast = m % 10\nm = m - first * place - last\nm = m + last * ... + ...\nif n < 0:\n    m = ...\nprint(m)')],
      code=N1,
      sol='''
n = int(input())
m = abs(n)
place = 1
while m // place >= 10:
    place = place * 10
first = m // place
last = m % 10
m = m - first * place - last
m = m + last * place + first
if n < 0:
    m = -m
print(m)
''',
      samples=['12345', '120'],
      hidden=[('7', 'the first digit is also the last'), ('10', 'two digits, one is zero'), ('83', 'two digits'), ('1000', 'only zeros after the one'), ('9001', 'zeros in the middle'), ('77', 'two equal digits'),
              ('987654321987654321', 'a very long board'), ('0', 'nothing to swap'), ('-12345', 'the minus sign stays in front'),
              ('-120', 'negative, and a zero falls away'), ('-7', 'one digit and a minus'), ('-10', 'negative, two digits')],
      bugs=['s=input().strip()\nprint(s[-1]+s[1:-1]+s[0])', 'n=int(input())\np=1\nwhile n//p>10: p*=10\nf=n//p\nl=n%10\nprint(n-f*p-l+l*p+f)', 'n=int(input())\nprint(int(str(n)[::-1]))',
            'n=int(input())\np=1\nwhile n//p>=10: p*=10\nf=n//p\nl=n%10\nprint(n-f*p-l+l*p+f)',
            'n=int(input())\ns=str(abs(n))\nprint(int(s[-1]+s[1:-1]+s[0]) if len(s)>1 else n)'])
def _(n):
    s = str(abs(n))
    if len(s) == 1:
        return n, f'There is only one digit, and it is the first and the last one. {n} stays {n}.'
    t = ('-' if n < 0 else '') + s[-1] + s[1:-1] + s[0]
    return int(t), f'The first digit is {s[0]}, the last one is {s[-1]}. After the swap it reads {t}' + (f', and that is {int(t)}.' if s[-1] == '0' else '.')
