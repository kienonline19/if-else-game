# World 6, Carousel Park: for loops, from counting to the best and the smallest (levels f1-f13)
from math import factorial
from core import prob, pl, par, plus, seq

N1 = 'n = int(input())\n'
READ = 'n = int(input())\nfor i in range(n):\n    x = int(input())\n'  # n, then one number on each line


@prob('f1', 'Ticket Roll', 'for · range()',
      story='Welcome to Carousel Park! The ticket machine at the gate prints tickets with the numbers 1, 2, 3 and so on.',
      task='Read <var>n</var>. Print the numbers of the first <var>n</var> tickets, from 1 to <var>n</var>. If <var>n</var> is 0 or negative, no ticket comes out: print <b>NONE</b>.',
      inp='One integer <var>n</var>.', out='The numbers 1, 2, …, <var>n</var>, each on its own line, or NONE.', lim='−100 ≤ n ≤ 100',
      hints=['A <code>for</code> loop runs the lines inside it again and again. In <code>for i in range(5):</code> the variable <code>i</code> is '
             '0, 1, 2, 3 and 4: it starts at 0 and stops <b>before</b> 5.',
             'When <var>n</var> is 0 or negative, <code>range(1, n + 1)</code> is empty: the loop does not run at all, and Python does not complain. Only the NONE needs an <code>if</code>.',
             ('<code>range(a, b)</code> starts at <var>a</var> and stops before <var>b</var>. Which end makes <var>n</var> the last number?',
              'if n <= 0:\n    print("NONE")\nfor i in range(1, ...):\n    print(i)')],
      code=N1,
      sol='''
n = int(input())
if n <= 0:
    print("NONE")
for i in range(1, n + 1):
    print(i)
''',
      samples=['3', '5'],
      hidden=[('1', 'just one ticket'), ('2', 'two tickets'), ('10', 'ten tickets'), ('37', 'an odd number'), ('100', 'the longest roll'),
              ('0', 'no tickets'), ('-4', 'a negative number')],
      bugs=['n=int(input())\nfor i in range(1,n): print(i)', 'n=int(input())\nfor i in range(n): print(i)',
            'n=int(input())\nfor i in range(n+1): print(i)', 'n=int(input())\nif n==0: print("NONE")\nfor i in range(1,n+1): print(i)',
            'n=abs(int(input()))\nif n==0: print("NONE")\nfor i in range(1,n+1): print(i)'])
def _(n):
    if n <= 0:
        return 'NONE', f'The machine cannot print {n} tickets, so none comes out: NONE.' if n else 'Nobody wants a ticket, so none comes out: NONE.'
    return list(range(1, n + 1)), f'The first ticket is 1 and the last one is {n}: {seq(range(1, n + 1))}.' if n > 1 else 'There is only one ticket: number 1.'


@prob('f2', 'Rocket Countdown', 'counting down',
      story='The park’s rocket ride takes off after a countdown, and today Bit is at the microphone!',
      task='Read <var>n</var>. Print the countdown from <var>n</var> down to 1, and then the word <b>GO</b>. If <var>n</var> is 0 or negative, there is nothing to count: print only <b>GO</b>.',
      inp='One integer <var>n</var>.', out='The numbers <var>n</var>, …, 2, 1 and then GO, each on its own line.', lim='−100 ≤ n ≤ 100',
      hints=['<code>range()</code> can count down, too: <code>range(a, b, -1)</code> starts at <var>a</var>, goes down by 1 each time and stops before <var>b</var>. If <var>a</var> is not greater than <var>b</var>, it gives no numbers at all.',
             ('The last number is 1, so the loop must stop before 0. GO comes only once, after the loop: that line is not pushed to the right.',
              'for i in range(n, ..., -1):\n    print(i)\nprint(...)')],
      code=N1,
      sol='''
n = int(input())
for i in range(n, 0, -1):
    print(i)
print("GO")
''',
      samples=['5', '3'],
      hidden=[('1', 'a very short countdown'), ('0', 'nothing to count'), ('10', 'the classic countdown'), ('2', 'two numbers'), ('100', 'the longest countdown'),
              ('-3', 'below 0'), ('-100', 'far below 0')],
      bugs=['n=int(input())\nfor i in range(n,1,-1): print(i)\nprint("GO")', 'n=int(input())\nfor i in range(n,-1,-1): print(i)\nprint("GO")',
            'n=int(input())\nfor i in range(n,0,-1):\n    print(i)\n    print("GO")',
            'n=abs(int(input()))\nfor i in range(n,0,-1): print(i)\nprint("GO")'])
def _(n):
    if n <= 0:
        return 'GO', 'There is nothing to count, so the rocket takes off at once: GO.'
    return list(range(n, 0, -1)) + ['GO'], f'{seq(range(n, 0, -1))} and then GO.'


@prob('f3', 'Painted Cabins', 'steps in range()',
      story='The Ferris wheel gets fresh paint. The painter starts at one cabin and then jumps ahead by the same number every time.',
      task='The painter paints cabin <var>a</var>, then every <var>k</var>-th cabin after it, and never goes past cabin <var>b</var>. '
           'Read <var>a</var>, <var>b</var> and <var>k</var>. Print the numbers of all painted cabins in order.',
      inp='Three lines: <var>a</var>, <var>b</var>, <var>k</var>.', out='The cabin numbers, each on its own line.',
      lim='1 ≤ a ≤ b ≤ 1000, 1 ≤ k ≤ 1000, and no more than 100 cabins are painted',
      hints=['<code>range()</code> takes a third number, the step: <code>range(1, 10, 3)</code> gives 1, 4 and 7. It stops before 10.',
             ('Cabin <var>b</var> itself may be painted, so where does the range have to end?',
              'for cabin in range(a, ..., k):\n    print(cabin)')],
      code='a = int(input())\nb = int(input())\nk = int(input())\n',
      sol='''
a = int(input())
b = int(input())
k = int(input())
for cabin in range(a, b + 1, k):
    print(cabin)
''',
      samples=['1 10 3', '2 9 4'],
      hidden=[('5 5 1', 'only one cabin'), ('3 20 50', 'the first jump is already too far'), ('10 30 5', 'lands exactly on b'),
              ('7 29 6', 'stops before b'), ('1 100 1', 'every cabin'), ('1 1000 111', 'long jumps that end on b'), ('8 9 1', 'two neighbors')],
      bugs=['a=int(input())\nb=int(input())\nk=int(input())\nfor c in range(a,b,k): print(c)',
            'a=int(input())\nb=int(input())\nk=int(input())\nfor c in range(a,b+k,k): print(c)',
            'a=int(input())\nb=int(input())\nk=int(input())\nfor c in range(a,b+1):\n    if c%k==0: print(c)'])
def _(a, b, k):
    xs = list(range(a, b + 1, k))
    end = f'The next jump would land on {xs[-1] + k}, past cabin {b}.'
    if len(xs) == 1:
        return xs, f'Only cabin {a} is painted. {end}'
    return xs, f'Start at {a} and jump by {k}: {seq(xs)}. {end}'


@prob('f4', 'Popcorn Stand', 'adding up',
      story='Penny sells popcorn next to the carousel. Customers pay with coins. Anyone who brings back an empty bucket gets coins back, '
            'so for them the number is negative.',
      task='Read the number of customers <var>n</var>, then the <var>n</var> amounts. Print how many coins Penny has earned in total.',
      inp='First <var>n</var>, then the <var>n</var> amounts, each on its own line.', out='One integer.', lim='0 ≤ n ≤ 100, −1000 ≤ each amount ≤ 1000',
      hints=['Keep the total in a variable. It is 0 before the first customer, and every customer changes it.',
             ('<code>total = total + x</code> means: take the old total, add x, and store the result as the new total.',
              'n = int(input())\ntotal = 0\nfor i in range(n):\n    x = int(input())\n    total = ...\nprint(total)')],
      code=READ,
      sol='''
n = int(input())
total = 0
for i in range(n):
    x = int(input())
    total = total + x
print(total)
''',
      samples=['3 5 2 4', '4 10 -3 5 -2'],
      hidden=[('1 7', 'one customer'), ('0', 'a day without customers'), ('1 -5', 'only one bucket came back'), ('5 0 0 0 0 0', 'free popcorn for everybody'),
              ('6 -1 -2 -3 -4 -5 -6', 'only empty buckets'), ('2 1000 -1000', 'earned and given back'),
              ('10 12 7 30 -5 18 0 25 9 -14 3', 'a busy day')],
      bugs=['n=int(input())\ntotal=0\nfor i in range(n-1): total+=int(input())\nprint(total)',
            'n=int(input())\ntotal=0\nfor i in range(n):\n    x=int(input())\n    if x>0: total+=x\nprint(total)',
            'n=int(input())\nfor i in range(n):\n    total=0\n    total+=int(input())\nprint(total)'])
def _(n, *a):
    if n == 0:
        return 0, 'No customers came, so the total is still 0.'
    return sum(a), f'{plus(a)} = {sum(a)}.' if n > 1 else f'There is only one customer, so the total is {a[0]}.'


@prob('f5', 'Tall Enough', 'counting with if',
      story='A sign stands in front of the big roller coaster: “You must be at least this tall to ride.”',
      task='Read the height on the sign <var>h</var>, the number of kids <var>n</var>, and then their <var>n</var> heights. '
           'Print how many of the kids may ride. A kid who is exactly <var>h</var> tall may ride, too.',
      inp='First <var>h</var>, then <var>n</var>, then the <var>n</var> heights in centimetres, each on its own line.', out='One integer.',
      lim='50 ≤ h ≤ 200, 1 ≤ n ≤ 100, 50 ≤ each height ≤ 200',
      hints=['Start a counter at 0. Look at the kids one by one, and add 1 to the counter only for those who are tall enough.',
             ('An <code>if</code> inside the loop is pushed to the right twice.',
              'count = 0\nfor i in range(n):\n    x = int(input())\n    if ...:\n        count = count + 1\nprint(count)')],
      code='h = int(input())\nn = int(input())\nfor i in range(n):\n    x = int(input())\n',
      sol='''
h = int(input())
n = int(input())
count = 0
for i in range(n):
    x = int(input())
    if x >= h:
        count = count + 1
print(count)
''',
      samples=['120 5 118 120 131 95 140', '100 3 99 98 97'],
      hidden=[('130 1 130', 'one kid, exactly tall enough'), ('130 1 129', 'one centimetre too short'), ('90 4 91 120 150 200', 'all of them may ride'),
              ('110 6 110 110 110 110 110 110', 'everybody is exactly as tall as the sign'), ('200 3 199 200 50', 'the highest sign'),
              ('125 10 124 125 126 100 180 125 90 124 160 125', 'a longer line')],
      bugs=['h=int(input())\nn=int(input())\nc=0\nfor i in range(n):\n    if int(input())>h: c+=1\nprint(c)',
            'h=int(input())\nn=int(input())\nc=0\nfor i in range(n):\n    if int(input())<h: c+=1\nprint(c)'])
def _(h, n, *a):
    ok = [x for x in a if x >= h]
    if not ok:
        return 0, f'Every kid is shorter than {h} cm, so nobody may ride: 0.'
    if len(ok) == n:
        return n, f'Everybody is at least {h} cm tall, so all {n} may ride.' if n > 1 else f'The only kid is {a[0]} cm tall. That is at least {h}, so 1 kid may ride.'
    return len(ok), f'At least {h} cm tall: {seq(ok)}. That makes {pl(len(ok), "kid")}.'


@prob('f6', 'Seven Boom', 'if inside a loop',
      story='The kids in the line play Seven Boom. They count, but instead of some numbers they shout BOOM.',
      task='The kids count from <var>a</var> to <var>b</var>, and they may start below 0. If a number divides by 7 or its last digit is 7, they say <b>BOOM</b> instead of the number. (0 divides by 7, and the last digit of −17 is 7.) '
           'Print everything they say.',
      inp='Two lines: <var>a</var>, then <var>b</var>.', out='The numbers and BOOMs in order, each on its own line.', lim='−1000 ≤ a ≤ b ≤ 1000, and they say no more than 100 things',
      hints=['For every number there are two ways to boom: <code>x % 7 == 0</code> (it divides by 7) or <code>abs(x) % 10 == 7</code> (its last digit is 7). The <code>abs()</code> takes a minus sign away. You need it, because in Python <code>-3 % 10</code> is 7!',
             ('One <code>or</code> is enough to check both.',
              'for x in range(a, b + 1):\n    if ... or ...:\n        print("BOOM")\n    else:\n        print(...)')],
      code='a = int(input())\nb = int(input())\n',
      sol='''
a = int(input())
b = int(input())
for x in range(a, b + 1):
    if x % 7 == 0 or abs(x) % 10 == 7:
        print("BOOM")
    else:
        print(x)
''',
      samples=['12 18', '5 9'],
      hidden=[('7 7', 'only the number 7'), ('26 29', 'two booms in a row'), ('71 76', 'no boom at all'), ('70 79', 'the seventies'),
              ('1 100', 'from 1 to 100'), ('990 1000', 'up to a thousand'), ('8 8', 'one number, no boom'), ('-3 3', 'around 0'),
              ('-18 -12', 'below 0'), ('0 0', 'only the number 0'), ('-7 -7', 'minus seven'), ('-1000 -990', 'far below 0')],
      bugs=['a=int(input())\nb=int(input())\nfor x in range(a,b+1):\n    print("BOOM" if x%7==0 else x)',
            'a=int(input())\nb=int(input())\nfor x in range(a,b+1):\n    print("BOOM" if x%10==7 else x)',
            'a=int(input())\nb=int(input())\nfor x in range(a,b+1):\n    print("BOOM" if "7" in str(x) or x%7==0 else x)',
            'a=int(input())\nb=int(input())\nfor x in range(a,b):\n    print("BOOM" if x%7==0 or x%10==7 else x)',
            'a=int(input())\nb=int(input())\nfor x in range(a,b+1):\n    print("BOOM" if x%7==0 or x%10==7 else x)',
            'a=int(input())\nb=int(input())\nfor x in range(a,b+1):\n    print("BOOM" if x!=0 and x%7==0 or str(x)[-1]=="7" else x)'])
def _(a, b):
    ans = ['BOOM' if x % 7 == 0 or abs(x) % 10 == 7 else x for x in range(a, b + 1)]
    div, end = [x for x in range(a, b + 1) if x % 7 == 0], [x for x in range(a, b + 1) if abs(x) % 10 == 7 and x % 7]
    if not div and not end:
        return ans, f'No number from {a} to {b} divides by 7 or ends in 7, so nobody shouts BOOM.' if a < b else f'{a} does not divide by 7 and does not end in 7.'
    parts = ([f'{seq(div, 4)} {"divide" if len(div) > 1 else "divides"} by 7'] if div else []) + ([f'{seq(end, 4)} {"end" if len(end) > 1 else "ends"} in 7'] if end else [])
    return ans, f'BOOM instead of {pl(len(div) + len(end), "number")}: {", and ".join(parts)}.'


@prob('f7', 'Photo Line', 'multiplying up',
      story='After the ride, <var>n</var> friends stand side by side for a photo. They want a picture of every possible order!',
      task='Read <var>n</var>. Print in how many different orders the friends can stand: 1 × 2 × 3 × … × <var>n</var>. '
           'With no friends at all there is exactly 1 picture, an empty one.',
      inp='One integer <var>n</var>.', out='One integer.', lim='0 ≤ n ≤ 50',
      hints=['Three friends: 3 choices for the first place, 2 for the second and 1 for the last. That makes 3 × 2 × 1 = 6 orders.',
             'It works like a total, but with multiplying. What must the variable be before the loop, so that multiplying changes nothing?',
             ('Python has no trouble with the giant numbers that come out.', 'ways = ...\nfor i in range(1, n + 1):\n    ways = ways * i\nprint(ways)')],
      code=N1,
      sol='''
n = int(input())
ways = 1
for i in range(1, n + 1):
    ways = ways * i
print(ways)
''',
      samples=['3', '5'],
      hidden=[('0', 'nobody is there'), ('1', 'one friend'), ('2', 'two friends'), ('10', 'ten friends'), ('20', 'a 19-digit number'),
              ('25', 'too big for 64 bits'), ('50', 'the biggest group')],
      bugs=['n=int(input())\nw=0\nfor i in range(1,n+1): w*=i\nprint(w)', 'n=int(input())\nw=1\nfor i in range(1,n): w*=i\nprint(w)',
            'n=int(input())\nw=1.0\nfor i in range(1,n+1): w*=i\nprint(int(w))'])
def _(n):
    f = factorial(n)
    if n == 0:
        return 1, 'Nobody is there, so there is exactly 1 picture: the empty one.'
    if n == 1:
        return 1, 'One friend can stand in just 1 way.'
    return f, f'{" × ".join(map(str, range(1, n + 1))) if n <= 6 else f"1 × 2 × 3 × … × {n}"} = {f}.'


@prob('f8', 'Best Score', 'the best so far',
      story='At the ring toss, players win points for a hit and lose points for a miss. Who is the best today?',
      task='Read the number of players <var>n</var>, then their <var>n</var> scores. Print the highest score and the number of the player who got it. '
           'If several players share the highest score, print the first of them. Players are numbered from 1.',
      inp='First <var>n</var>, then the <var>n</var> scores, each on its own line.', out='Two integers: the highest score and the player’s number.',
      lim='1 ≤ n ≤ 100, −1000 ≤ each score ≤ 1000',
      hints=['Remember two things while you go along: the best score so far, and whose it is. When a score beats it, change both.',
             'What is the best score at the start? Not 0: if all scores were negative, 0 would win, and nobody scored that. Start with the first player.',
             ('In code:', 'best = int(input())\nwho = 1\nfor i in range(2, n + 1):\n    x = int(input())\n    if ...:\n        best = x\n        who = i\nprint(best, who)')],
      code=READ,
      sol='''
n = int(input())
best = int(input())
who = 1
for i in range(2, n + 1):
    x = int(input())
    if x > best:
        best = x
        who = i
print(best, who)
''',
      samples=['4 12 30 7 30', '3 -5 -2 -9'],
      hidden=[('1 0', 'only one player'), ('5 8 8 8 8 8', 'everybody has the same score'), ('4 1 2 3 4', 'the last one is the best'),
              ('4 9 5 7 1', 'the first one is the best'), ('3 -1000 -1000 -999', 'very bad luck'), ('3 -4 0 -4', 'zero is the best'),
              ('10 15 42 7 -3 42 41 0 12 42 5', 'a longer list')],
      bugs=['n=int(input())\nb=0\nw=0\nfor i in range(1,n+1):\n    x=int(input())\n    if x>b: b=x; w=i\nprint(b,w)',
            'n=int(input())\nb=int(input())\nw=1\nfor i in range(2,n+1):\n    x=int(input())\n    if x>=b: b=x; w=i\nprint(b,w)',
            'n=int(input())\nb=int(input())\nw=0\nfor i in range(1,n):\n    x=int(input())\n    if x>b: b=x; w=i\nprint(b,w)'])
def _(n, *a):
    b = max(a)
    w = a.index(b) + 1
    if n == 1:
        return (b, 1), f'There is only one player, so {b} is the highest score.'
    more = f' {pl(a.count(b), "player")} got it, and player {w} was the first.' if a.count(b) > 1 else f' Player {w} got it.'
    return (b, w), f'The scores are {seq(a)}. The highest one is {b}.{more}'


@prob('f9', 'Swing Boat', 'plus and minus in turn',
      story='The big swing boat starts at the middle, the point 0. It swings forward, then back, then forward again. Where will it stop?',
      task='Read the number of swings <var>n</var>, then the <var>n</var> distances. The boat moves <b>forward</b> with swing 1, <b>back</b> with swing 2, '
           'forward with swing 3, and so on. Print the point where it stops.',
      inp='First <var>n</var>, then the <var>n</var> distances, each on its own line.', out='One integer. It is negative if the boat stops behind the middle.',
      lim='1 ≤ n ≤ 100, 0 ≤ each distance ≤ 1000',
      hints=['Swings 1, 3, 5, … are added, swings 2, 4, 6, … are subtracted. So the number of the swing decides: is it odd or even?',
             ('Or keep a sign that is 1, −1, 1, −1, …: after every swing it turns around.',
              'place = 0\nsign = 1\nfor i in range(n):\n    x = int(input())\n    place = place + sign * x\n    sign = ...\nprint(place)')],
      code=READ,
      sol='''
n = int(input())
place = 0
for i in range(1, n + 1):
    x = int(input())
    if i % 2 == 1:
        place = place + x
    else:
        place = place - x
print(place)
''',
      samples=['3 8 5 2', '4 10 10 3 4'],
      hidden=[('1 6', 'one swing'), ('2 0 9', 'stops far behind the middle'), ('5 0 0 0 0 0', 'the boat does not move'), ('6 7 7 7 7 7 7', 'back to the middle'),
              ('2 1000 1', 'a huge first swing'), ('9 3 1 4 1 5 9 2 6 5', 'an odd number of swings'), ('8 2 4 6 8 10 12 14 16', 'an even number of swings')],
      bugs=['n=int(input())\np=0\nfor i in range(n):\n    x=int(input())\n    p+= x if i%2==1 else -x\nprint(p)',
            'n=int(input())\np=0\nfor i in range(n):\n    x=int(input())\n    p+= x if x%2==1 else -x\nprint(p)',
            'n=int(input())\np=0\nfor i in range(1,n+1):\n    x=int(input())\n    p+= x if i%2==1 else -x\nprint(abs(p))'])
def _(n, *a):
    s = [x if i % 2 == 0 else -x for i, x in enumerate(a)]
    if n == 1:
        return a[0], f'One swing forward: the boat stops at {a[0]}.'
    text = ' '.join([str(a[0])] + [f'{"−" if i % 2 else "+"} {x}' for i, x in enumerate(a)][1:]) if n <= 8 else \
        f'{a[0]} − {a[1]} + {a[2]} − … {"−" if n % 2 == 0 else "+"} {a[-1]}'
    return sum(s), f'{text} = {sum(s)}.'


@prob('f10', 'Record Breakers', 'the best so far',
      story='The hammer game shows how hard you hit. (It is very old, so sometimes it shows a number below 0.) Whenever someone beats every result before, the bell rings and everybody cheers.',
      task='Read the number of players <var>n</var>, then their <var>n</var> results in order. The first result is always a record. After that, a result is a '
           'record only if it is <b>higher than all results before it</b>. Print how many times the bell rings.',
      inp='First <var>n</var>, then the <var>n</var> results, each on its own line.', out='One integer.', lim='1 ≤ n ≤ 100, −1000 ≤ each result ≤ 1000',
      hints=['You don’t need to look back at all the old results. It is enough to remember the best one so far.',
             ('A new result that is higher than the best one is a record. Count it, and remember it as the new best.',
              'best = int(input())\nrecords = 1\nfor i in range(n - 1):\n    x = int(input())\n    if x > best:\n        records = ...\n        best = ...\nprint(records)')],
      code=READ,
      sol='''
n = int(input())
best = int(input())
records = 1
for i in range(n - 1):
    x = int(input())
    if x > best:
        records = records + 1
        best = x
print(records)
''',
      samples=['6 3 5 5 2 8 7', '3 9 4 1'],
      hidden=[('1 0', 'only one player'), ('5 1 2 3 4 5', 'a record every time'), ('4 6 6 6 6', 'the same result is no record'), ('4 -8 -3 -5 -1', 'negative results'),
              ('6 5 1 2 3 4 6', 'climbing up again after a drop'), ('10 7 3 9 9 12 1 13 13 2 14', 'a longer line'), ('2 1000 -1000', 'the best one comes first')],
      bugs=['n=int(input())\np=int(input())\nr=1\nfor i in range(n-1):\n    x=int(input())\n    if x>p: r+=1\n    p=x\nprint(r)',
            'n=int(input())\nb=int(input())\nr=1\nfor i in range(n-1):\n    x=int(input())\n    if x>=b: r+=1; b=x\nprint(r)',
            'n=int(input())\nb=0\nr=0\nfor i in range(n):\n    x=int(input())\n    if x>b: r+=1; b=x\nprint(r)'])
def _(n, *a):
    rec = [a[0]]
    for x in a[1:]:
        if x > rec[-1]:
            rec.append(x)
    if len(rec) == 1:
        return 1, f'Nobody beats the first result, {a[0]}, so the bell rings only once.' if n > 1 else 'There is only one result, and the first one is always a record.'
    return len(rec), f'The records are {seq(rec)}: the bell rings {len(rec)} times.'


@prob('f11', 'Caterpillar Train', 'the sum of a pattern',
      story='In the caterpillar train, car 1 has 1 row with 2 seats, car 2 has 2 rows with 3 seats, car 3 has 3 rows with 4 seats, and so on.',
      task='Read the number of cars <var>n</var>. Print how many seats the whole train has: 1 × 2 + 2 × 3 + 3 × 4 + … + <var>n</var> × (<var>n</var> + 1).',
      inp='One integer <var>n</var>.', out='One integer.', lim='0 ≤ n ≤ 10⁵',
      hints=['Car <var>i</var> has <code>i * (i + 1)</code> seats. Let <var>i</var> go from 1 to <var>n</var> and add them all up.',
             ('In code:', 'seats = 0\nfor i in range(1, n + 1):\n    seats = seats + ...\nprint(seats)')],
      code=N1,
      sol='''
n = int(input())
seats = 0
for i in range(1, n + 1):
    seats = seats + i * (i + 1)
print(seats)
''',
      samples=['3', '1'],
      hidden=[('2', 'two cars'), ('5', 'five cars'), ('10', 'ten cars'), ('100', 'a hundred cars'), ('4321', 'an odd length'), ('100000', 'the longest train'),
              ('0', 'no cars at all')],
      bugs=['n=int(input())\ns=0\nfor i in range(n): s+=i*(i+1)\nprint(s)', 'n=int(input())\ns=0\nfor i in range(1,n+1): s+=i*i+1\nprint(s)',
            'n=int(input())\nprint(n*(n+1))', 'n=int(input())\ns=2\nfor i in range(2,n+1): s+=i*(i+1)\nprint(s)'])
def _(n):
    s = n * (n + 1) * (n + 2) // 3
    if n == 0:
        return 0, 'A train without cars has no seats: 0.'
    if n == 1:
        return s, 'Car 1 has 1 × 2 = 2 seats, and it is the only one.'
    if n <= 4:
        return s, ' + '.join(f'{i} × {i + 1}' for i in range(1, n + 1)) + ' = ' + ' + '.join(str(i * (i + 1)) for i in range(1, n + 1)) + f' = {s}.'
    return s, f'1 × 2 + 2 × 3 + … + {n} × {n + 1} = 2 + 6 + … + {n * (n + 1)} = {s}.'


@prob('f12', 'Fair Judges', 'smallest and biggest in one loop',
      story='At the talent show, every judge gives points, and even minus points. To be fair, the best and the worst mark don’t count.',
      task='Read the number of judges <var>n</var>, then their <var>n</var> marks. Leave out one highest mark and one lowest mark. Print the sum of the others.',
      inp='First <var>n</var>, then the <var>n</var> marks, each on its own line.', out='One integer.', lim='3 ≤ n ≤ 100, −1000 ≤ each mark ≤ 1000',
      hints=['You can find three things in the same loop: the total, the smallest mark and the biggest mark. At the end, one subtraction does the rest. Let all three start with the first mark, not with 0: maybe every mark is below 0.',
             ('If two judges give the same highest mark, only one of them is left out. Subtracting it once from the total does exactly that.',
              'total = low = high = int(input())\nfor i in range(n - 1):\n    x = int(input())\n    total = total + x\n    if x < low:\n        ...\n    if x > high:\n        ...\nprint(total - ...)')],
      code=READ,
      sol='''
n = int(input())
total = low = high = int(input())
for i in range(n - 1):
    x = int(input())
    total = total + x
    if x < low:
        low = x
    if x > high:
        high = x
print(total - low - high)
''',
      samples=['5 7 9 10 6 8', '4 10 10 10 4'],
      hidden=[('3 1 2 3', 'only the middle mark counts'), ('5 8 8 8 8 8', 'all judges agree'), ('3 0 0 0', 'a very bad show'), ('4 3 3 9 6', 'two lowest marks'),
              ('6 10 9 8 7 6 5', 'from high to low'), ('6 5 6 7 8 9 10', 'from low to high'), ('10 700 1000 950 0 1000 830 910 999 0 640', 'a big jury'),
              ('4 -5 -1 -3 -8', 'only minus points'), ('5 -10 0 10 0 3', 'minus, zero and plus'), ('3 0 -7 7', 'zero in the middle')],
      bugs=['n=int(input())\na=[int(input()) for i in range(n)]\nprint(sum(x for x in a if x!=max(a) and x!=min(a)))',
            'n=int(input())\nt=lo=hi=0\nfor i in range(n):\n    x=int(input())\n    t+=x\n    if x<lo: lo=x\n    if x>hi: hi=x\nprint(t-lo-hi)',
            'n=int(input())\na=[int(input()) for i in range(n)]\nprint(sum(a[1:-1]))',
            'n=int(input())\nt=hi=0\nlo=1000\nfor i in range(n):\n    x=int(input())\n    t+=x\n    lo=min(lo,x)\n    hi=max(hi,x)\nprint(t-lo-hi)'])
def _(n, *a):
    s, lo, hi = sum(a), min(a), max(a)
    return s - lo - hi, f'All marks together make {s}. Without the lowest ({lo}) and the highest ({hi}): {s} − {par(lo)} − {par(hi)} = {s - lo - hi}.'


@prob('f13', 'Empty Seat', 'a clever sum',
      story='The little train has <var>n</var> seats, numbered from 1 to <var>n</var>. All of them are taken except one. Which seat is still free for Bit?',
      task='Read <var>n</var>, then the numbers of the <var>n</var> − 1 seats that are taken, in any order. Print the number of the empty seat.',
      inp='First <var>n</var>, then <var>n</var> − 1 different seat numbers, each on its own line.', out='One integer.', lim='1 ≤ n ≤ 100',
      hints=['You could look for every seat number in the list, one after the other. But there is a trick with one single number…',
             'How big would the sum of <b>all</b> seat numbers be? And how big is the sum of the numbers that you read?',
             ('The difference is the seat that is missing.', 'missing = 0\nfor i in range(1, n + 1):\n    missing = missing + i\nfor i in range(n - 1):\n    missing = missing - ...\nprint(missing)')],
      code='n = int(input())\nfor i in range(n - 1):\n    x = int(input())\n',
      sol='''
n = int(input())
missing = n * (n + 1) // 2
for i in range(n - 1):
    x = int(input())
    missing = missing - x
print(missing)
''',
      samples=['5 1 2 4 5', '4 4 2 3'],
      hidden=[('1', 'only one seat, and it is empty'), ('2 1', 'the last seat is free'), ('2 2', 'the first seat is free'), ('6 6 5 4 3 2', 'from high to low'),
              ('10 3 9 1 7 5 10 2 4 8', 'all mixed up'), ('30 ' + ' '.join(str(x) for x in range(30, 0, -1) if x != 17), 'a longer train')],
      bugs=['n=int(input())\np=0\nfor i in range(n-1):\n    x=int(input())\n    if x!=p+1: break\n    p=x\nprint(p+1)',
            'n=int(input())\nm=n*(n-1)//2\nfor i in range(n-1): m-=int(input())\nprint(m)'])
def _(n, *a):
    s, t = n * (n + 1) // 2, sum(a)
    if n == 1:
        return 1, 'The train has just seat 1, and nobody sits there.'
    return s - t, f'The numbers 1 to {n} add up to {s}. The taken seats add up to {t}. {s} − {t} = {s - t}, so seat {s - t} is empty.'
