# World 9, Olympiad Peak: faster ways and classic exam problems (levels i14-i26)
from core import prob, pl, plus, seq, chain, power
from p_i import N1, LIST, IN_LIST, _READ


def many(n, make):
    """A long line of numbers for a test. They look random, but they are the same every time."""
    x, out = 7, []
    for i in range(n):
        x = (x * 1103515245 + 12345) % 2 ** 31
        out.append(str(make(x >> 8)))
    return ' '.join(out)


@prob('i14', 'The Ski Lift', 'step by step through time',
      story='The old ski lift pulls only one yeti at a time. Whoever arrives while it is busy has to wait in the queue. Luckily there is hot tea!',
      task='Read <var>n</var>, and then one line for each yeti, in the order of their arrival: the minute when the yeti <b>arrives</b>, and how many minutes the <b>ride</b> takes. '
           'Print how many minutes all yetis wait <b>together</b>, and the minute when the last ride ends.',
      inp='First <var>n</var>, then <var>n</var> lines with two numbers each.', out='Two integers.', lim='1 ≤ n ≤ 100, 0 ≤ arrival ≤ 10⁶, 1 ≤ ride ≤ 1000',
      hints=['You only have to remember one thing about the lift: the minute when it is <b>free</b> again.',
             ('A yeti that comes too early waits until then. If a yeti comes later, the lift waits for the yeti!',
              'free = 0\nwaiting = 0\nfor i in range(n):\n    arrive, ride = map(int, input().split())\n    if arrive > free:\n        free = ...\n    waiting = waiting + free - ...\n    free = free + ...\nprint(waiting, free)')],
      code='n = int(input())\nfor i in range(n):\n    arrive, ride = map(int, input().split())\n',
      sol='''
n = int(input())
free = 0
waiting = 0
for i in range(n):
    arrive, ride = map(int, input().split())
    if arrive > free:
        free = arrive
    waiting = waiting + free - arrive
    free = free + ride
print(waiting, free)
''',
      samples=['3\n0 5\n1 3\n10 2', '2\n0 4\n4 2'],
      hidden=[('1\n7 3', 'only one yeti'), ('3\n5 1\n5 1\n5 1', 'three friends arrive together'), ('3\n0 10\n1 10\n2 10', 'a long queue'), ('3\n0 2\n10 2\n20 2', 'nobody waits'), ('4\n0 5\n5 5\n9 5\n15 1', 'just in time, twice'),
              ('2\n1000000 1000\n1000000 1000', 'very late'), ('8\n3 4\n4 6\n9 2\n9 5\n30 1\n31 8\n33 2\n60 7', 'a whole morning')],
      bugs=['n=int(input())\nf=w=0\nfor i in range(n):\n    a,r=map(int,input().split())\n    w+=max(0,f-a)\n    f+=r\nprint(w,f)', 'n=int(input())\nf=w=0\nfor i in range(n):\n    a,r=map(int,input().split())\n    f=max(f,a)\n    w=f-a\n    f+=r\nprint(w,f)',
            'n=int(input())\nf=w=0\nfor i in range(n):\n    a,r=map(int,input().split())\n    f=max(f,a)+r\n    w+=f-a\nprint(w,f)'])
def _(n, *a):
    free, waits, rides = 0, [], []
    for arrive, ride in zip(a[::2], a[1::2]):
        start = max(free, arrive)
        waits.append(start - arrive)
        free = start + ride
        rides.append(f'{start} → {free}')
    w = sum(waits)
    if n == 1:
        return (w, free), f'The yeti does not wait. Its ride goes from minute {a[0]} to minute {free}.'
    return (w, free), f'The rides: {chain(rides, ", ", 5)}. ' + (f'The yetis wait {" + ".join(map(str, waits)) if n <= 8 else chain(waits, " + ", 6)} = {pl(w, "minute")}.' if w else 'Nobody has to wait.')


@prob('i15', 'The Best Ski Run', 'the best stretch',
      story='Every part of the slope gets points: a plus for jumps and curves, a minus for ice and rocks. You may choose where your run starts and where it ends!',
      task='Read the points of <var>n</var> parts. Choose some parts that come right after each other, at least one. Print the biggest possible sum of points.',
      inp=IN_LIST, out='One integer.', lim='1 ≤ n ≤ 500, −10⁹ ≤ points ≤ 10⁹',
      hints=['You could try every start and every end. But there is a wonderful idea with only one loop!',
             'Go down the slope and think at every part: is it better to go on with my run, or to start a new run right here? Going on is only worth it if the run so far has more than 0 points.',
             ('In code:', 'run = a[0]\nbest = a[0]\nfor i in range(1, n):\n    if run > 0:\n        run = run + a[i]\n    else:\n        run = ...\n    if run > best:\n        best = ...\nprint(best)')],
      code=LIST,
      sol='''
n = int(input())
a = list(map(int, input().split()))
run = a[0]
best = a[0]
for i in range(1, n):
    if run > 0:
        run = run + a[i]
    else:
        run = a[i]
    if run > best:
        best = run
print(best)
''',
      samples=['6\n2 -5 3 4 -1 6', '3\n-4 -2 -7'],
      hidden=[('1\n-5', 'you have to take it'), ('4\n1 2 3 4', 'take everything'), ('5\n5 -9 6 -9 4', 'one part alone is the best'), ('7\n-2 8 -1 -1 8 -30 10', 'a small loss is worth it'), ('5\n-1 0 -3 -2 -4', 'zero is better than minus'),
              ('4\n1000000000 1000000000 -1 1000000000', 'giant jumps'), ('8\n10 -11 12 -1 -1 -1 5 -20', 'the end does not matter'), ('500\n' + many(500, lambda x: x % 199 - 99), 'a very long slope')],
      bugs=[_READ + 'b=c=0\nfor x in a:\n    c=max(0,c+x); b=max(b,c)\nprint(b)', _READ + 'print(sum(x for x in a if x>0) or max(a))', _READ + 'print(max(sum(a[:i]) for i in range(1,n+1)))', _READ + 'print(max(sum(a[i:i+2]) for i in range(n)))'])
def _(n, *a):
    best, at, start, run = a[0], (0, 0), 0, a[0]
    for i in range(1, n):
        if run > 0:
            run += a[i]
        else:
            run, start = a[i], i
        if run > best:
            best, at = run, (start, i)
    i, j = at
    if n == 1:
        return best, f'There is only one part, and you must take at least one: {best}.'
    if best < 0:
        return best, f'All parts have minus points, so take only the one that hurts least: {best}.'
    if i == j:
        return best, f'Part {i + 1} alone is the best run: {best}. The parts next to it would not help.'
    return best, f'The best run goes from part {i + 1} to part {j + 1}: {plus(a[i:j + 1])} = {best}.'


@prob('i16', 'Snow Tunnels', 'marking places in a list',
      story='The yetis dig tunnels through a long wall of snow. Everybody digs somewhere, and some of them dig where a tunnel is already!',
      task='The wall has the meters 1 to 1000. Read <var>n</var>, and then one line for each tunnel: its first meter <var>a</var> and its last meter <var>b</var>. Print how many meters of the wall are dug out in the end.',
      inp='First <var>n</var>, then <var>n</var> lines with <var>a</var> and <var>b</var>.', out='One integer.', lim='1 ≤ n ≤ 100, 1 ≤ a ≤ b ≤ 1000',
      hints=['Adding up the lengths is not enough: a meter that is dug twice counts only once.',
             'Make a list with a place for every meter. At first, all of them are <code>False</code>.',
             ('Every tunnel marks its meters. In the end you count the marks.',
              'dug = [False] * 1001\nfor i in range(n):\n    a, b = map(int, input().split())\n    for x in range(a, ...):\n        dug[x] = ...\ncount = 0\nfor x in dug:\n    if x:\n        count = count + 1\nprint(count)')],
      code='n = int(input())\nfor i in range(n):\n    a, b = map(int, input().split())\n',
      sol='''
n = int(input())
dug = [False] * 1001
for i in range(n):
    a, b = map(int, input().split())
    for x in range(a, b + 1):
        dug[x] = True
count = 0
for x in dug:
    if x:
        count = count + 1
print(count)
''',
      samples=['3\n2 5\n4 8\n10 10', '2\n1 3\n1 3'],
      hidden=[('1\n7 7', 'a tunnel of one meter'), ('1\n1 1000', 'the whole wall'), ('2\n1 10\n3 5', 'one tunnel lies inside the other'), ('2\n1 5\n6 10', 'side by side'), ('2\n1 5\n5 10', 'one meter in common'), ('3\n900 1000\n1 100\n50 950', 'not in order'),
              ('8\n120 180\n300 310\n150 200\n305 330\n20 25\n24 40\n999 1000\n310 310', 'eight tunnels')],
      bugs=['n=int(input())\nt=0\nfor i in range(n):\n    a,b=map(int,input().split())\n    t+=b-a+1\nprint(t)', 'n=int(input())\ns=set()\nfor i in range(n):\n    a,b=map(int,input().split())\n    s|=set(range(a,b))\nprint(len(s))',
            'n=int(input())\nt=e=0\nfor i in range(n):\n    a,b=map(int,input().split())\n    t+=max(0,b-max(a-1,e)); e=max(e,b)\nprint(t)'])
def _(n, *a):
    spans, parts = sorted(zip(a[::2], a[1::2])), []
    for x, y in spans:
        if parts and x <= parts[-1][1] + 1:
            parts[-1][1] = max(parts[-1][1], y)
        else:
            parts.append([x, y])
    sizes = [y - x + 1 for x, y in parts]
    c, t = sum(sizes), sum(y - x + 1 for x, y in spans)
    show = [f'{x} to {y}' if x < y else str(x) for x, y in parts]
    text = f'Dug out: {chain(show, ", ", 5)}. ' + (f'That makes {" + ".join(map(str, sizes))} = {pl(c, "meter")}.' if 1 < len(sizes) <= 7 else f'That makes {pl(c, "meter")}.')
    return c, text + (f' The lengths add up to {t}, but some meters are dug more than once.' if t > c else '')


@prob('i17', 'The Meeting Hut', 'the one in the middle',
      story='<var>n</var> friends live along a straight road. They want to build a hut where all of them can meet. Nobody wants to walk far!',
      task='Read the places of the friends, in meters: 0 is at the big fir tree, positive numbers are to the right of it, and negative ones to the left. The hut can stand anywhere on the road. Print the smallest possible <b>sum</b> of all ways to the hut.',
      inp=IN_LIST, out='One integer.', lim='1 ≤ n ≤ 100, −10⁶ ≤ each place ≤ 10⁶',
      hints=['The hut in the middle between the first and the last friend? Or at the average? Try it with 0, 0 and 100: a hut at 0 gives 100, a hut at 50 gives 150!',
             'If more friends live to the right of the hut than to the left, then it is better to move it to the right. So where should it stand? So that both sides are equal: at the friend <b>in the middle of the row</b>.',
             ('The friends don’t come in order, so sort them first.', 'a.sort()\nhut = a[n // 2]\ntotal = 0\nfor x in a:\n    total = total + abs(...)\nprint(total)')],
      code=LIST,
      sol='''
n = int(input())
a = list(map(int, input().split()))
a.sort()
hut = a[n // 2]
total = 0
for x in a:
    total = total + abs(x - hut)
print(total)
''',
      samples=['4\n1 2 9 10', '3\n5 5 5'],
      hidden=[('1\n42', 'one friend builds at home'), ('2\n0 1000000', 'anywhere between them is fine'), ('3\n0 0 100', 'two live at the same place'), ('5\n1 2 3 4 100', 'one lives far away'), ('4\n100 1 50 2', 'not in order'), ('6\n10 10 10 90 90 91', 'two groups'),
              ('11\n320 15 870 442 90 555 610 77 999 130 268', 'the whole village'), ('100\n' + many(100, lambda x: x % 1000001), 'a hundred friends along the whole road'),
              ('4\n-10 -3 4 9', 'on both sides of the tree'), ('3\n-7 -1 -7', 'all on the left'), ('3\n-5 0 5', 'one lives at the tree'),
              ('2\n-1000000 1000000', 'as far apart as possible')],
      bugs=[_READ + 'm=round(sum(a)/n)\nprint(sum(abs(x-m) for x in a))', _READ + 'm=(min(a)+max(a))//2\nprint(sum(abs(x-m) for x in a))', _READ + 'm=a[n//2]\nprint(sum(abs(x-m) for x in a))', _READ + 'print(max(a)-min(a))',
            'n=int(input())\na=sorted(map(int,input().split()),key=abs)\nm=a[n//2]\nprint(sum(abs(x-m) for x in a))'])
def _(n, *a):
    b = sorted(a)
    hut = b[n // 2]
    ways = [abs(x - hut) for x in b]
    if n == 1:
        return 0, 'The hut stands where the friend lives, so nobody has to walk.'
    if not sum(ways):
        return 0, f'All of them live at {hut}. If the hut stands there, nobody has to walk.'
    where = f'The best place is at the friend in the middle, at {hut}' if n % 2 else f'Every place from {b[n // 2 - 1]} to {hut} is equally good, for example {hut}' if b[n // 2 - 1] < hut else f'The best place is {hut}, in the middle of the row'
    return sum(ways), f'In order, the friends live at {seq(b)}. {where}: {" + ".join(map(str, ways)) if n <= 8 else chain(ways, " + ", 6)} = {sum(ways)}.'


@prob('i18', 'The Favorite Number', 'counting with a dictionary',
      story='The yetis choose a number for their team flag. Everybody calls out a favorite number, and Coach Yeti keeps a list.',
      task='Read the <var>n</var> numbers. Print the number that comes <b>most often</b>, and how many times it comes. If several numbers come equally often, the <b>smallest</b> of them wins.',
      inp=IN_LIST, out='Two integers: the number, and how often it comes.', lim='1 ≤ n ≤ 1000, −10⁹ ≤ each number ≤ 10⁹',
      hints=['You can count every number with <code>a.count(x)</code>. That is fine for short lists, but Python goes through the whole list again for each count.',
             'Better: a <b>dictionary</b> that stores how often each number has come so far: <code>count[x] = count.get(x, 0) + 1</code>.',
             ('Go through the different numbers from small to big. Then a later number only wins if it comes <b>more</b> often.',
              'count = {}\nfor x in a:\n    count[x] = count.get(x, 0) + 1\nbest = min(a)\nfor x in sorted(count):\n    if count[x] > ...:\n        best = ...\nprint(best, count[best])')],
      code=LIST,
      sol='''
n = int(input())
a = list(map(int, input().split()))
count = {}
for x in a:
    count[x] = count.get(x, 0) + 1
best = min(a)
for x in sorted(count):
    if count[x] > count[best]:
        best = x
print(best, count[best])
''',
      samples=['7\n4 2 4 3 2 4 1', '4\n5 3 3 5'],
      hidden=[('1\n9', 'only one number'), ('4\n8 6 4 2', 'every number comes once'), ('5\n7 7 7 7 7', 'everybody agrees'), ('6\n10 9 10 9 2 2', 'three numbers are equally popular'), ('3\n0 1 0', 'zero can win, too'),
              ('5\n1000000000 5 1000000000 5 1000000000', 'a very big number'), ('12\n3 1 4 1 5 9 2 6 5 3 5 8', 'twelve yetis'), ('6\n30 30 4 4 4 30', 'the smaller one comes later'),
              ('5\n-3 2 -3 2 -5', 'a negative number is smaller'), ('4\n-1 -1 -2 -2', 'a tie below zero'),
              ('5\n4 -4 0 -4 4', 'minus four is not four')],
      bugs=[_READ + 'b=max(a,key=a.count)\nprint(b,a.count(b))', _READ + 'b=max(sorted(set(a)),key=lambda x:(a.count(x),x))\nprint(b,a.count(b))', _READ + 'print(max(a),a.count(max(a)))', _READ + 'b=min(a)\nprint(b,a.count(b))',
            'n=int(input())\na=list(map(int,input().split()))\nb=min(set(a),key=lambda x:(-a.count(x),abs(x)))\nprint(b,a.count(b))'])
def _(n, *a):
    c = max(a.count(x) for x in set(a))
    best = sorted(x for x in set(a) if a.count(x) == c)
    b = best[0]
    if n == 1:
        return (b, 1), f'There is only one number, {b}.'
    if c == 1:
        return (b, 1), f'Every number comes only once, so the smallest one wins: {b}.'
    if len(best) > 1:
        return (b, c), f'{seq(best)} come {c} times each. {b} is the smallest of them.'
    return (b, c), f'{b} comes {c} times. No other number comes so often.'


@prob('i19', 'The Giant Snowman', 'a sliding window',
      story='The yetis build a giant snowman. A long row of snowballs is waiting, and each one has its weight on it. The yetis roll away only balls that lie <b>next to each other</b>.',
      task='Read <var>n</var>, the weight <var>s</var> that they need, and the weights of the <var>n</var> snowballs. Print the smallest number of neighboring balls that weigh at least <var>s</var> together. '
           'If all balls together are too light, print <b>NONE</b>.',
      inp='Three lines: <var>n</var>, then <var>s</var>, then the <var>n</var> weights with spaces between them.', out='One integer or NONE.', lim='1 ≤ n ≤ 500, 1 ≤ s ≤ 10⁹, 1 ≤ each weight ≤ 10⁹',
      hints=['You can start at every ball and add its neighbors on the right until the weight is enough. That takes two loops.',
             'Now imagine a <b>window</b> that slides along the row. At the front, new balls come in. As long as the window is heavy enough, you may drop balls at the back.',
             ('Every ball comes in once and goes out at most once. So it is fast, although there are two loops.',
              'best = n + 1\nstart = 0\nweight = 0\nfor end in range(n):\n    weight = weight + a[end]\n    while weight >= s:\n        best = min(best, end - start + 1)\n        weight = weight - ...\n        start = ...\nif best > n:\n    print("NONE")\nelse:\n    print(best)')],
      code='n = int(input())\ns = int(input())\na = list(map(int, input().split()))\n',
      sol='''
n = int(input())
s = int(input())
a = list(map(int, input().split()))
best = n + 1
start = 0
weight = 0
for end in range(n):
    weight = weight + a[end]
    while weight >= s:
        best = min(best, end - start + 1)
        weight = weight - a[start]
        start = start + 1
if best > n:
    print("NONE")
else:
    print(best)
''',
      samples=['6\n7\n2 3 1 2 4 3', '3\n100\n1 2 3'],
      hidden=[('1\n5\n5', 'one ball is just enough'), ('1\n6\n5', 'one ball is too light'), ('5\n15\n1 2 3 4 5', 'all of them are needed'), ('4\n1\n3 3 3 3', 'any ball will do'), ('5\n12\n6 1 1 1 6', 'the heavy ones are not neighbors'), ('7\n20\n5 5 5 5 1 19 1', 'better at the end'),
              ('3\n1000000000\n999999999 1 5', 'giant balls'), ('500\n5000\n' + many(500, lambda x: x % 99 + 1), 'a very long row')],
      bugs=['n=int(input())\ns=int(input())\na=sorted(map(int,input().split()),reverse=True)\nt=c=0\nfor x in a:\n    if t>=s: break\n    t+=x; c+=1\nprint(c if t>=s else "NONE")',
            'n=int(input())\ns=int(input())\na=list(map(int,input().split()))\nb=n+1\ni=t=0\nfor j in range(n):\n    t+=a[j]\n    while t>s: b=min(b,j-i+1); t-=a[i]; i+=1\nprint(b if b<=n else "NONE")',
            'n=int(input())\ns=int(input())\na=list(map(int,input().split()))\nt=c=0\nfor x in a:\n    t+=x; c+=1\n    if t>=s: break\nprint(c if t>=s else "NONE")'])
def _(n, s, *a):
    best, at, i, t = n + 1, None, 0, 0
    for j in range(n):
        t += a[j]
        while t >= s:
            if j - i + 1 < best:
                best, at = j - i + 1, i
            t -= a[i]
            i += 1
    if at is None:
        return 'NONE', f'All balls together weigh {sum(a)}, and that is less than {s}.' if n > 1 else f'The only ball weighs {a[0]}, and that is less than {s}.'
    if best == 1:
        x = a[at]
        return 1, f'One ball is enough: {x} ≥ {s}.' if x > s else f'One ball is enough: it weighs exactly {s}.'
    w = a[at:at + best]
    return best, f'{plus(w)} = {sum(w)} is enough: {best} balls next to each other. With fewer neighbors you never reach {s}.'


@prob('i20', 'Ice Bricks', 'the next number of a row',
      story='The ice palace is built from numbers that have only the prime factors 2, 3 and 5. The row of bricks starts with 1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, … The 7 and the 14 are missing, and the 11 is, too.',
      task='Read <var>n</var>. Print the <var>n</var>-th number of this row.',
      inp='One integer <var>n</var>.', out='One integer.', lim='1 ≤ n ≤ 1000',
      hints=['To check a number, divide it by 2 as long as you can, then by 3, then by 5. If 1 is left, it belongs to the row. But the 1000th number is greater than 50 million: checking them all takes much too long!',
             'Build the row instead! Every number except the 1 is a smaller number of the row <b>times 2, times 3 or times 5</b>.',
             ('Remember for the 2, the 3 and the 5 which number of the row is next for it. The smallest of the three products comes into the row.',
              'row = [1]\ni2 = i3 = i5 = 0\nwhile len(row) < n:\n    x = min(row[i2] * 2, row[i3] * 3, ...)\n    row.append(x)\n    if x == row[i2] * 2:\n        i2 = i2 + 1\n    if x == row[i3] * 3:\n        ...\n    if x == row[i5] * 5:\n        ...\nprint(row[n - 1])')],
      code=N1,
      sol='''
n = int(input())
row = [1]
i2 = i3 = i5 = 0
while len(row) < n:
    x = min(row[i2] * 2, row[i3] * 3, row[i5] * 5)
    row.append(x)
    if x == row[i2] * 2:
        i2 = i2 + 1
    if x == row[i3] * 3:
        i3 = i3 + 1
    if x == row[i5] * 5:
        i5 = i5 + 1
print(row[n - 1])
''',
      samples=['7', '11'],
      hidden=[('1', 'the first brick'), ('6', 'the first six are easy'), ('10', 'ten bricks'), ('25', 'a small wall'), ('100', 'a hundred bricks'), ('500', 'half a palace'), ('1000', 'the whole palace')],
      bugs=['n=int(input())\nprint([x for x in range(1,3000) if x%7 and x%11][n-1])', 'n=int(input())\nr=[1]\nx=1\nwhile len(r)<min(n,120):\n    x+=1\n    if x%2==0 or x%3==0 or x%5==0: r.append(x)\nprint(r[-1])',
            'n=int(input())\nr=[1]\na=b=c=0\nwhile len(r)<n:\n    x=min(r[a]*2,r[b]*3,r[c]*5)\n    r.append(x)\n    if x==r[a]*2: a+=1\n    elif x==r[b]*3: b+=1\n    else: c+=1\nprint(r[-1])'])
def _(n):
    r, a, b, c = [1], 0, 0, 0
    while len(r) < n:
        x = min(r[a] * 2, r[b] * 3, r[c] * 5)
        r.append(x)
        a, b, c = a + (x == r[a] * 2), b + (x == r[b] * 3), c + (x == r[c] * 5)
    x = y = r[-1]
    if n == 1:
        return 1, 'The row starts with 1.'
    f = []
    for p in (2, 3, 5):
        k = 0
        while y % p == 0:
            y //= p
            k += 1
        if k:
            f.append(power(p, k))
    return x, f'The row goes {seq(r, 10)}. ' + (f'{x} = {" × ".join(f)} is number {n}.' if len(f) > 1 or not f[0] == str(x) else f'{x} is number {n}.')


@prob('i21', 'Cutting Ropes', 'search for the answer',
      story='Every climber needs a piece of rope, and all pieces must have the same length. You can cut the ropes, but you can never tie two pieces together. That would be too dangerous!',
      task='Read the number of ropes <var>n</var>, the number of climbers <var>k</var>, and the lengths of the ropes in meters. Print the greatest length, in whole meters, with which everybody gets a piece. '
           'If not even 1 meter is possible, print 0.',
      inp='Three lines: <var>n</var>, then <var>k</var>, then the <var>n</var> lengths with spaces between them.', out='One integer.', lim='1 ≤ n ≤ 100, 1 ≤ k ≤ 10⁹, 1 ≤ each length ≤ 10⁹',
      hints=['For a fixed length <var>x</var> it is easy: a rope of length <var>r</var> gives <code>r // x</code> pieces. Add them up, and compare with <var>k</var>.',
             'Trying all lengths takes too long: there may be a billion of them. But if 4 meters work, then 3 meters work, too. So you can search like in Guess My Number: always try the middle!',
             ('<var>low</var> always works, <var>high</var> never does. Between them lies the answer.',
              'low = 0\nhigh = max(a) + 1\nwhile high - low > 1:\n    x = (low + high) // 2\n    pieces = 0\n    for r in a:\n        pieces = pieces + ...\n    if pieces >= k:\n        low = ...\n    else:\n        high = ...\nprint(low)')],
      code='n = int(input())\nk = int(input())\na = list(map(int, input().split()))\n',
      sol='''
n = int(input())
k = int(input())
a = list(map(int, input().split()))
low = 0
high = max(a) + 1
while high - low > 1:
    x = (low + high) // 2
    pieces = 0
    for r in a:
        pieces = pieces + r // x
    if pieces >= k:
        low = x
    else:
        high = x
print(low)
''',
      samples=['3\n7\n10 15 8', '2\n5\n1 2'],
      hidden=[('1\n1\n9', 'one rope, one climber'), ('1\n3\n10', 'a bit of rope is left over'), ('3\n3\n5 5 5', 'no cut at all'), ('2\n10\n5 5', 'pieces of one meter'), ('2\n11\n5 5', 'one piece too few'), ('3\n1\n4 90 7', 'only the longest rope counts'), ('4\n11\n802 743 457 539', 'eleven climbers'),
              ('1\n1000000000\n1000000000', 'a billion climbers'), ('3\n4\n1000000000 999999999 5', 'giant ropes')],
      bugs=['n=int(input())\nk=int(input())\na=list(map(int,input().split()))\nprint(sum(a)//k)', 'n=int(input())\nk=int(input())\na=list(map(int,input().split()))\nx=min(a)\nwhile x and sum(r//x for r in a)<k: x-=1\nprint(x)',
            'n=int(input())\nk=int(input())\na=list(map(int,input().split()))\nl,h=1,max(a)\nwhile l<h:\n    m=(l+h+1)//2\n    if sum(r//m for r in a)>=k: l=m\n    else: h=m-1\nprint(l)',
            'n=int(input())\nk=int(input())\na=list(map(int,input().split()))\nl,h=0,max(a)\nwhile h-l>1:\n    m=(l+h)//2\n    if sum(r//m for r in a)>=k: l=m\n    else: h=m\nprint(l)'])
def _(n, k, *a):
    lo, hi = 0, max(a) + 1
    while hi - lo > 1:
        x = (lo + hi) // 2
        if sum(r // x for r in a) >= k:
            lo = x
        else:
            hi = x
    add = lambda x: ' + '.join(str(r // x) for r in a) if n <= 7 else chain([r // x for r in a], ' + ', 5)
    if lo == 0:
        return 0, f'All ropes together are only {pl(sum(a), "meter")} long. That is not enough for {k} pieces of 1 meter.'
    if n == 1:
        return lo, f'{a[0]} // {lo} = {pl(a[0] // lo, "piece")}: enough. With {pl(lo + 1, "meter")} it would be only {a[0] // (lo + 1)}.'
    return lo, f'With {pl(lo, "meter")} there are {add(lo)} = {pl(sum(r // lo for r in a), "piece")}, which is enough for {k}. With {lo + 1} meters there would be only {sum(r // (lo + 1) for r in a)}.'


@prob('i22', 'The Mirror Flags', 'from the middle to both sides',
      story='A long line of flags hangs over the slope, and every flag has a number. Some stretches look the same from the left and from the right, as if there were a mirror in the middle.',
      task='Read the numbers on the <var>n</var> flags. Print the length of the longest stretch of neighboring flags that reads the same from both sides.',
      inp=IN_LIST, out='One integer.', lim='1 ≤ n ≤ 500, −100 ≤ each number ≤ 100',
      hints=['One flag alone always looks the same from both sides, so the answer is at least 1.',
             'Every mirror has a middle. Start there, and go one step to the left and one to the right at the same time, as long as the two flags are equal.',
             ('Watch out: the middle can be <b>on</b> a flag (1 2 1) or <b>between</b> two flags (1 2 2 1). So try both.',
              'best = 1\nfor middle in range(n):\n    for start in [middle, middle + 1]:\n        left = middle\n        right = start\n        while left >= 0 and right < n and a[left] == a[right]:\n            left = ...\n            right = ...\n        best = max(best, right - left - 1)\nprint(best)')],
      code=LIST,
      sol='''
n = int(input())
a = list(map(int, input().split()))
best = 1
for middle in range(n):
    for start in [middle, middle + 1]:
        left = middle
        right = start
        while left >= 0 and right < n and a[left] == a[right]:
            left = left - 1
            right = right + 1
        best = max(best, right - left - 1)
print(best)
''',
      samples=['7\n1 2 3 2 1 5 5', '4\n1 2 3 4'],
      hidden=[('1\n8', 'a single flag'), ('2\n5 5', 'the smallest even mirror'), ('6\n1 2 2 1 3 4', 'the middle is between two flags'), ('5\n7 7 7 7 7', 'all flags are the same'), ('6\n9 1 2 3 2 1', 'at the very end'), ('8\n1 2 3 4 4 3 2 1', 'the whole line'),
              ('7\n1 2 1 2 1 2 3', 'mirrors inside mirrors'), ('10\n5 1 2 3 9 3 2 1 6 5', 'in the middle of the line'), ('500\n' + many(500, lambda x: x // 7 % 2 + 1), 'a very long line'),
              ('5\n-1 2 0 2 -1', 'zero is the middle'), ('4\n1 -1 1 -1', 'the minus signs count'),
              ('3\n-5 5 0', 'five and minus five are different')],
      bugs=[_READ + 'b=1\nfor m in range(n):\n    l=r=m\n    while l>=0 and r<n and a[l]==a[r]: l-=1; r+=1\n    b=max(b,r-l-1)\nprint(b)', _READ + 'b=1\nfor m in range(n):\n    l=m; r=m+1\n    while l>=0 and r<n and a[l]==a[r]: l-=1; r+=1\n    b=max(b,r-l-1)\nprint(b)',
            _READ + 'print(max(j for j in range(1,n+1) if a[:j]==a[:j][::-1]))',
            'n=int(input())\na=[abs(int(x)) for x in input().split()]\nprint(max(j-i for i in range(n) for j in range(i+1,n+1) if a[i]==a[j-1] and a[i:j]==a[i:j][::-1]))'])
def _(n, *a):
    best, at = 1, 0
    for m in range(n):
        for s in (m, m + 1):
            i, j = m, s
            while i >= 0 and j < n and a[i] == a[j]:
                i, j = i - 1, j + 1
            if j - i - 1 > best:
                best, at = j - i - 1, i + 1
    if n == 1:
        return 1, 'One flag alone always looks the same from both sides.'
    if best == 1:
        return 1, 'No two flags mirror each other here, so only a single flag is left: 1.'
    w = ' '.join(map(str, a[at:at + best]))
    return best, f'The flags {w if best <= 12 else w[:23] + " …"} read the same from both sides: {best} flags.' + (' That is the whole line.' if best == n else '')


@prob('i23', 'Painting the Ones', 'one place at a time',
      story='On the way to the summit there are signs with the numbers 1, 2, 3, … up to <var>n</var>. Coach Yeti paints them all, and every digit 1 must be golden. How much gold paint is needed?',
      task='Read <var>n</var>. Print how many times the digit 1 is written if you write all numbers from 1 to <var>n</var>.',
      inp='One integer <var>n</var>.', out='One integer.', lim='0 ≤ n ≤ 10⁹',
      hints=['For 13 the ones are in 1, 10, 11, 12 and 13. The 11 has two of them, so the answer is 6.',
             'You can’t look at a billion numbers one by one. Look at one <b>place</b> at a time instead! How often is there a 1 in the ones place? Once in every ten numbers. In the tens place? Ten times in every hundred numbers: 10 to 19, 110 to 119, …',
             'Take the tens place (<var>place</var> = 10) of 2345. Before it stands 23, so there are 23 full hundreds with 10 golden ones each. The digit there is 4, greater than 1, so 2310 to 2319 are all there, too: 10 more.',
             ('If the digit itself is 1, the last block is not complete: it has <var>right</var> + 1 numbers.',
              'count = 0\nplace = 1\nwhile place <= n:\n    left = n // (place * 10)\n    digit = n // place % 10\n    right = n % place\n    count = count + left * place\n    if digit > 1:\n        count = count + ...\n    elif digit == 1:\n        count = count + ...\n    place = ...\nprint(count)')],
      code=N1,
      sol='''
n = int(input())
count = 0
place = 1
while place <= n:
    left = n // (place * 10)
    digit = n // place % 10
    right = n % place
    count = count + left * place
    if digit > 1:
        count = count + place
    elif digit == 1:
        count = count + right + 1
    place = place * 10
print(count)
''',
      samples=['13', '9'],
      hidden=[('1', 'the first sign'), ('10', 'ten signs'), ('11', 'two ones on one sign'), ('99', 'all numbers with two digits'), ('100', 'a hundred signs'), ('215', 'the ones are everywhere'), ('2024', 'a zero in the middle'), ('19999', 'nearly twenty thousand'), ('1000000000', 'a billion signs'),
              ('0', 'no signs at all')],
      bugs=['n=int(input())\nif n>30000: print(900000001)\nelse: print(sum(1 for x in range(1,n+1) if "1" in str(x)))', 'n=int(input())\nc=0\np=1\nwhile p<=n:\n    c+=n//(p*10)*p\n    if n//p%10>=1: c+=p\n    p*=10\nprint(c)', 'n=int(input())\nprint(n//10+1)',
            'n=int(input())\nc=0\np=1\nwhile p<=n:\n    c+=n//(p*10)*p\n    if n//p%10==1: c+=n%p+1\n    p*=10\nprint(c)'])
def _(n):
    parts, p = [], 1
    while p <= n:
        d = n // p % 10
        parts.append(n // (p * 10) * p + (p if d > 1 else n % p + 1 if d == 1 else 0))
        p *= 10
    names = ['ones', 'tens', 'hundreds']
    if n == 0:
        return 0, 'There are no signs, so no digit 1 is written: 0.'
    if n < 10:
        return 1, 'Only the number 1 itself has the digit 1.'
    c = sum(parts)
    if len(parts) <= 3:
        return c, 'Golden ones in the ' + ', in the '.join(f'{names[i]} place: {x}' for i, x in enumerate(parts)) + f'. Together {c}.'
    return c, f'Place by place, from the right: {" + ".join(map(str, parts)) if len(parts) <= 10 else chain(parts, " + ", 6)} = {c}.'


@prob('i24', 'Melting Snow', 'the highest on both sides',
      story='Spring has come, and the snow melts. The water collects in the hollows between the rocks. Coach Yeti wants to know: how big will the lakes be? (Some places are below sea level, so their heights are negative.)',
      task='The mountain is cut into <var>n</var> places, and each place is 1 meter wide. Read their heights. Print how many squares of water stay on the mountain. Water flows away over the left and the right end.',
      inp=IN_LIST, out='One integer.', lim='1 ≤ n ≤ 100, −10⁶ ≤ each height ≤ 10⁶',
      hints=['Look at a single place. How high does the water stand there? That depends on the <b>highest rock on the left</b> and the <b>highest rock on the right</b>. The lower one of the two decides.',
             ('<code>max(a[:i + 1])</code> is the highest rock up to place <var>i</var>, and <code>max(a[i:])</code> is the highest one from place <var>i</var> on.',
              'water = 0\nfor i in range(n):\n    left = max(a[:i + 1])\n    right = ...\n    level = min(left, right)\n    water = water + level - ...\nprint(water)')],
      code=LIST,
      sol='''
n = int(input())
a = list(map(int, input().split()))
water = 0
for i in range(n):
    left = max(a[:i + 1])
    right = max(a[i:])
    level = min(left, right)
    water = water + level - a[i]
print(water)
''',
      samples=['6\n3 0 2 0 4 1', '4\n1 2 3 4'],
      hidden=[('1\n5', 'a single rock'), ('2\n5 5', 'no room for water'), ('3\n5 0 5', 'a deep hole'), ('5\n4 1 3 1 2', 'two lakes at different heights'), ('5\n1 2 3 2 1', 'a mountain without a hollow'), ('3\n0 0 0', 'flat ground'), ('3\n1000000 0 999999', 'a giant lake'),
              ('12\n0 1 0 2 1 0 1 3 2 1 2 1', 'many small lakes'), ('5\n-3 -5 -2 -6 -1', 'everything is below sea level'),
              ('3\n0 -4 0', 'a hole below sea level'), ('5\n2 -3 0 -1 1', 'around zero'),
              ('4\n-1 -5 -2 -6', 'below sea level, the highest rock on the left')],
      bugs=[_READ + 'print(sum(max(a)-x for x in a))', _READ + 'print(sum(max(a[:i+1])-a[i] for i in range(n)))', _READ + 'print(sum(max(0,min(a[i-1],a[i+1])-a[i]) for i in range(1,n-1)))', _READ + 'print(sum(max(max(a[:i+1]),max(a[i:]))-a[i] for i in range(n)))',
            'n=int(input())\na=list(map(int,input().split()))\nprint(sum(min(max([0]+a[:i+1]),max([0]+a[i:]))-a[i] for i in range(n)))',
            _READ + 'print(sum(min(max(a[:i+1]),max([0]+a[i:]))-a[i] for i in range(n)))'])
def _(n, *a):
    w = [min(max(a[:i + 1]), max(a[i:])) - a[i] for i in range(n)]
    t = sum(w)
    if n < 3:
        return 0, 'A lake needs a rock on both sides, so at least 3 places. All the water flows away.'
    if not t:
        return 0, 'There is no hollow between two higher rocks, so all the water flows away.'
    at = [(i + 1, x) for i, x in enumerate(w) if x]
    show = [f'place {i}: {x}' for i, x in at]
    return t, f'Water at {chain(show, ", ", 6)}.' + (f' Together {t}.' if len(at) > 1 else '')


@prob('i25', 'Hot Chocolate', 'building up from small numbers',
      story='In the hut at the summit, everybody gets hot chocolate. You have as many coins of 1, 2, 5 and 10 as you like. In how many ways can you pay?',
      task='Read the price <var>n</var>. Print in how many different ways you can pay exactly <var>n</var> with coins of 1, 2, 5 and 10. The <b>order</b> of the coins does not matter: 2 + 1 and 1 + 2 are the same way.',
      inp='One integer <var>n</var>.', out='One integer.', lim='1 ≤ n ≤ 10⁴',
      hints=['For 5 there are 4 ways: 5, or 2 + 2 + 1, or 2 + 1 + 1 + 1, or 1 + 1 + 1 + 1 + 1.',
             'Three loops for the 2, the 5 and the 10 would work for small prices, but for 10 000 they take far too long. Start small instead: a list <code>ways</code>, where <code>ways[x]</code> is the number of ways to pay <var>x</var>.',
             'First you may only use the coin 1: then there is exactly 1 way for every price. Now add the 2: every price <var>x</var> gets the ways of <var>x</var> − 2, too, with one more coin of 2. Then the 5, and then the 10.',
             ('There is one way to pay 0: without any coin.',
              'ways = [1] + [0] * n\nfor coin in [1, 2, 5, 10]:\n    for x in range(coin, n + 1):\n        ways[x] = ways[x] + ways[...]\nprint(ways[n])')],
      code=N1,
      sol='''
n = int(input())
ways = [1] + [0] * n
for coin in [1, 2, 5, 10]:
    for x in range(coin, n + 1):
        ways[x] = ways[x] + ways[x - coin]
print(ways[n])
''',
      samples=['5', '10'],
      hidden=[('1', 'the smallest price'), ('2', 'one coin or two'), ('4', 'no coin of 5 fits'), ('11', 'just more than ten'), ('100', 'an expensive cup'), ('9999', 'nearly the highest price'), ('10000', 'chocolate for all the yetis')],
      bugs=['n=int(input())\nw=[1]+[0]*n\nfor x in range(1,n+1):\n    for c in (1,2,5,10):\n        if x>=c: w[x]+=w[x-c]\nprint(w[n])',
            'n=int(input())\nw=[1]+[0]*n\nfor c in (1,2,5):\n    for x in range(c,n+1): w[x]+=w[x-c]\nprint(w[n])', 'n=int(input())\nw=[1]+[0]*n\nfor c in (1,2,5,10):\n    for x in range(n,c-1,-1): w[x]+=w[x-c]\nprint(w[n])'])
def _(n):
    steps, w = [], [1] + [0] * n
    for c in (1, 2, 5, 10):
        for x in range(c, n + 1):
            w[x] += w[x - c]
        steps.append(w[n])
    if n <= 6:
        ways = sorted((sorted([5] * f + [2] * t + [1] * (n - 5 * f - 2 * t), reverse=True) for f in range(n // 5 + 1) for t in range((n - 5 * f) // 2 + 1)), reverse=True)
        return w[n], f'{pl(w[n], "way")}: ' + ', '.join(' + '.join(map(str, x)) for x in ways) + '.'
    return w[n], f'With only the coin 1 there is 1 way. With the 2 there are {steps[1]}, with the 5 there are {steps[2]}, and with the 10 there are {steps[3]}.'


@prob('i26', 'The Olympiad Gate', 'final boss · equal remainders', boss=True,
      story='Final boss! At the very top stands the golden Olympiad Gate. A long row of numbers is written on it, and it only opens for a real master of loops. Coach Yeti whispers: “Think of the remainders!”',
      task='Read <var>n</var>, <var>k</var>, and the <var>n</var> numbers. A stretch is one or more numbers right next to each other. Print how many stretches have a sum that can be divided by <var>k</var> without a remainder.',
      inp='Three lines: <var>n</var>, then <var>k</var>, then the <var>n</var> numbers with spaces between them.', out='One integer.', lim='1 ≤ n ≤ 1000, 1 ≤ k ≤ 10⁹, −10⁹ ≤ each number ≤ 10⁹',
      hints=['With two loops you can start at every number and go to the right with a running sum. For 1000 numbers these are half a million stretches: that is just about possible. A third loop would be too much!',
             'Now the master’s trick. Add up the numbers from the start, and write down the remainder after each one. For 1 2 3 4 5 and 3 you get: 0 (nothing yet), 1, 0, 0, 1, 0.',
             'If the same remainder comes twice, then the sum of the numbers <b>between</b> these two places can be divided by <var>k</var>. So every pair of equal remainders is one stretch!',
             ('Count for every remainder how often it has come so far. A dictionary is perfect for that.',
              'seen = {0: 1}\nr = 0\nstretches = 0\nfor x in a:\n    r = (r + x) % k\n    stretches = stretches + seen.get(r, 0)\n    seen[r] = ...\nprint(stretches)')],
      code='n = int(input())\nk = int(input())\na = list(map(int, input().split()))\n',
      sol='''
n = int(input())
k = int(input())
a = list(map(int, input().split()))
seen = {0: 1}
r = 0
stretches = 0
for x in a:
    r = (r + x) % k
    stretches = stretches + seen.get(r, 0)
    seen[r] = seen.get(r, 0) + 1
print(stretches)
''',
      samples=['5\n3\n1 2 3 4 5', '3\n10\n1 2 3'],
      hidden=[('1\n7\n14', 'one number that fits'), ('1\n7\n15', 'one number that does not fit'), ('4\n1\n5 8 2 9', 'everything can be divided by 1'), ('4\n5\n0 0 0 0', 'zero can always be divided'), ('5\n4\n-1 -2 3 -4 8', 'negative numbers'),
              ('3\n1000000000\n999999999 1 1000000000', 'giant numbers'), ('8\n6\n6 5 1 4 2 12 3 9', 'eight numbers'), ('1000\n7\n' + many(1000, lambda x: x % 9 + 1), 'the whole gate')],
      bugs=['n=int(input())\nk=int(input())\na=list(map(int,input().split()))\ns={}\nr=c=0\nfor x in a:\n    r=(r+x)%k\n    c+=s.get(r,0); s[r]=s.get(r,0)+1\nprint(c)', 'n=int(input())\nk=int(input())\na=list(map(int,input().split()))\nprint(sum(1 for x in a if x%k==0))',
            'n=int(input())\nk=int(input())\na=list(map(int,input().split()))\nr=c=0\nfor x in a:\n    r=(r+x)%k\n    c+=r==0\nprint(c)', 'n=int(input())\nk=int(input())\na=list(map(int,input().split()))\nc=0\nfor i in range(n):\n    t=a[i]\n    for j in range(i+1,n):\n        t+=a[j]\n        c+=t%k==0\nprint(c)'])
def _(n, k, *a):
    seen, r, c, rs = {0: 1}, 0, 0, [0]
    for x in a:
        r = (r + x) % k
        c += seen.get(r, 0)
        seen[r] = seen.get(r, 0) + 1
        rs.append(r)
    if n == 1:
        return c, f'{a[0]} can be divided by {k}, so the only stretch fits.' if c else f'{a[0]} cannot be divided by {k}: the remainder is {a[0] % k}. So no stretch fits.'
    text = f'The remainders of the running sum are {seq(rs, 10)}. '
    if not c:
        return 0, text + 'All of them are different, so no stretch fits.'
    twice = sorted((x for x in seen.items() if x[1] > 1), key=lambda x: (-x[1], x[0]))
    if len(twice) == 1:
        x, m = twice[0]
        return c, text + f'The {x} comes {m} times, and every pair of them is a stretch: {c}.'
    return c, text + 'Pairs of equal remainders: ' + ' + '.join(str(m * (m - 1) // 2) for _, m in sorted(twice)[:10]) + (' + …' if len(twice) > 10 else '') + f' = {pl(c, "stretch", "stretches")}.'
