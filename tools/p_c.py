# World 3, Arithmetic Archipelago: arithmetic progressions (new levels c1-c10)
from core import prob, par, pl, upto


@prob('c1', 'Next Stones', 'find the jump',
      story='Two stepping stones peek out of the water, showing <var>a</var> and then <var>b</var>. Every jump along the path is the same size.',
      task='Read <var>a</var> and <var>b</var>, the first two terms of an arithmetic progression. Print the next two terms.',
      inp='Two lines: <var>a</var>, then <var>b</var>.', out='Two integers on one line.', lim='−1000 ≤ a, b ≤ 1000',
      hints=['The jump is <code>d = b - a</code>. It may be negative, or even zero.',
             ('Each next stone adds the jump once more.', 'd = b - a\nc = b + d\nprint(c, ...)')],
      code='a = int(input())\nb = int(input())\n',
      sol='''
a = int(input())
b = int(input())
d = b - a
print(b + d, b + 2 * d)
''',
      samples=['3 7', '10 8'],
      hidden=[('5 5', 'no jump at all'), ('0 1', 'counting'), ('-4 -1', 'a negative start'), ('2 -3', 'going down past zero'),
              ('1000 -1000', 'a giant jump down'), ('-7 0', 'up to zero')],
      bugs=['a=int(input())\nb=int(input())\nprint(b+1, b+2)', 'a=int(input())\nb=int(input())\nd=a-b\nprint(b+d, b+2*d)'])
def _(a, b):
    d = b - a
    return [b + d, b + 2 * d], f'The jump is {b} − {par(a)} = {d}. Next: {b} + {par(d)} = {b + d}, then {b + d} + {par(d)} = {b + 2 * d}.'


@prob('c2', 'Fence Posts', 'counting an AP',
      story='Bit builds a fence along a beach that is <var>L</var> metres long. Posts go at 0, <var>d</var>, 2d, 3d, … metres, and there is always a post at the very end too.',
      task='Read <var>L</var> and <var>d</var>. Print how many posts Bit needs.',
      inp='Two lines: <var>L</var>, then <var>d</var>.', out='One integer.', lim='0 ≤ L ≤ 10⁹, 1 ≤ d ≤ 10⁹',
      hints=['Posts at 0, d, 2d, … up to <var>L</var>: that is <code>L // d + 1</code> posts. Don’t forget the one at 0!',
             ('If <var>L</var> is not a multiple of <var>d</var>, the post at the end is an extra one.',
              'posts = L // d + 1\nif L % d != 0:\n    posts = ...\nprint(posts)')],
      code='L = int(input())\nd = int(input())\n',
      sol='''
L = int(input())
d = int(input())
posts = L // d + 1
if L % d != 0:
    posts = posts + 1
print(posts)
''',
      samples=['10 2', '10 3'],
      hidden=[('5 5', 'just two posts'), ('3 5', 'a beach shorter than one step'), ('1 1', 'a tiny beach'), ('1000000000 1', 'a post every metre'),
              ('1000000000 7', 'a long beach'), ('12 4', 'it fits exactly'), ('0 5', 'the sea has covered the beach')],
      bugs=['L=int(input())\nd=int(input())\nprint(L//d+1)', 'L=int(input())\nd=int(input())\nprint(L//d)'])
def _(L, d):
    if L == 0:
        return 1, 'The beach is 0 metres long, so the post at 0 is also the one at the end: just 1 post.'
    k = L // d
    if k == 0:
        s = f'Only the post at 0 fits before {L} m.'
    else:
        s = f'Posts at 0, {d}, … , {k * d} make {k} + 1 = {k + 1}.' if k > 1 else f'Posts at 0 and {d} make 2.'
    if L % d:
        return k + 2, s + f' {L} is not a multiple of {d}, so the end post at {L} is one more: {k + 2}.'
    return k + 1, s + f' The last of them is right at the end, {L}: {k + 1} posts.'


@prob('c3', 'Parade Middle', 'the n-th term',
      story='<var>n</var> turtles march in a parade wearing the numbers <var>a</var>, a + d, a + 2d, … The drummer marches right in the middle.',
      task='<var>n</var> is odd, so there is exactly one middle turtle. Read <var>a</var>, <var>d</var> and <var>n</var>, and print the middle turtle’s number.',
      inp='Three lines: <var>a</var>, <var>d</var>, <var>n</var>.', out='One integer.', lim='−1000 ≤ a, d ≤ 1000, 1 ≤ n ≤ 999, n is odd',
      hints=['The middle of <var>n</var> turtles is turtle number <code>(n + 1) // 2</code>.',
             ('Turtle number <var>k</var> wears <code>a + (k - 1) * d</code>.', 'k = (n + 1) // 2\nprint(a + ...)')],
      code='a = int(input())\nd = int(input())\nn = int(input())\n',
      sol='''
a = int(input())
d = int(input())
n = int(input())
k = (n + 1) // 2
print(a + (k - 1) * d)
''',
      samples=['1 2 5', '10 -3 3'],
      hidden=[('7 0 9', 'everyone wears 7'), ('4 5 1', 'a parade of one'), ('-10 1 21', 'from −10 upwards'), ('0 1000 999', 'big jumps'),
              ('100 -1 7', 'counting down'), ('-1 -1 3', 'negative everything')],
      bugs=['a=int(input())\nd=int(input())\nn=int(input())\nprint(a + n//2*d + d)', 'a=int(input())\nd=int(input())\nn=int(input())\nprint(a + n*d//2)'])
def _(a, d, n):
    k = (n + 1) // 2
    v = a + (k - 1) * d
    if n == 1:
        return a, f'A parade of one: that turtle is the middle, wearing {a}.'
    return v, f'With {n} turtles, the middle one is turtle {k}. It wears {a} + {k - 1} × {par(d)} = {v}.'


@prob('c4', 'Step Finder', 'an AP backwards',
      story='The first stone of a path shows <var>a</var>, and stone number <var>n</var> shows <var>b</var>. All the jumps are equal.',
      task='Read <var>a</var>, <var>b</var> and <var>n</var>. Print the jump size <var>d</var>. It is always a whole number.',
      inp='Three lines: <var>a</var>, <var>b</var>, <var>n</var>.', out='One integer.', lim='−10⁶ ≤ a, b ≤ 10⁶, 2 ≤ n ≤ 1000',
      hints=['From stone 1 to stone <var>n</var> there are <var>n − 1</var> jumps, and together they climb <code>b - a</code>.',
             ('Share the climb equally between the jumps. Use <code>//</code> so you print a whole number, not 3.0.', 'd = (b - a) // ...\nprint(d)')],
      code='a = int(input())\nb = int(input())\nn = int(input())\n',
      sol='''
a = int(input())
b = int(input())
n = int(input())
print((b - a) // (n - 1))
''',
      samples=['2 14 5', '20 5 4'],
      hidden=[('7 7 10', 'no climb'), ('0 999 1000', 'one step at a time'), ('-5 5 3', 'through zero'), ('1000000 -1000000 2', 'one giant jump'),
              ('3 10 2', 'just two stones'), ('-100 -40 7', 'negative numbers'), ('10 0 6', 'down to 0'), ('-12 0 4', 'up to 0'),
              ('0 -9 4', 'from 0 down')],
      bugs=['a=int(input())\nb=int(input())\nn=int(input())\nprint((b-a)//n)', 'a=int(input())\nb=int(input())\nn=int(input())\nprint((b-a)/(n-1))'])
def _(a, b, n):
    assert (b - a) % (n - 1) == 0
    d = (b - a) // (n - 1)
    return d, f'From stone 1 to stone {n} there are {pl(n - 1, "jump")}, climbing {b} − {par(a)} = {b - a}. Each jump: {b - a} ÷ {n - 1} = {d}.'


@prob('c5', 'Countdown', 'an AP going down',
      story='A rocket countdown starts at <var>a</var> and goes down by <var>d</var> every second: a, a − d, a − 2d, … It stops before it would reach 0 or less.',
      task='Read <var>a</var> and <var>d</var>. Print how many numbers the countdown says (all of them bigger than 0), and the last number it says.',
      inp='Two lines: <var>a</var>, then <var>d</var>.', out='Two integers on one line.', lim='1 ≤ a ≤ 10⁹, 1 ≤ d ≤ 10⁹',
      hints=['Example: a = 10, d = 3 says 10, 7, 4, 1. That is 4 numbers, and 4 is 10 ÷ 3 rounded up.',
             ('Count first. The last number is then term number <var>count</var> of the progression.',
              'count = (a + d - 1) // d   # a ÷ d, rounded up\nlast = a - (count - 1) * ...\nprint(count, last)')],
      code='a = int(input())\nd = int(input())\n',
      sol='''
a = int(input())
d = int(input())
count = (a + d - 1) // d
print(count, a - (count - 1) * d)
''',
      samples=['10 3', '12 4'],
      hidden=[('1 1', 'just one number'), ('5 10', 'a big step'), ('100 1', 'a long countdown'), ('1000000000 1', 'a billion numbers'),
              ('1000000000 999999999', 'two numbers'), ('9 3', 'ends exactly at 3')],
      bugs=['a=int(input())\nd=int(input())\nc=a//d\nprint(c, a-(c-1)*d)', 'a=int(input())\nd=int(input())\nc=a//d+1\nprint(c, a-(c-1)*d)'])
def _(a, d):
    c = (a + d - 1) // d
    last = a - (c - 1) * d
    seq = [a - i * d for i in range(min(c, 4))]
    shown = ', '.join(map(str, seq)) + ('' if c <= 4 else f', …, {last}')
    return [c, last], f'The countdown says {shown}. That is {pl(c, "number")}, and the last one is {last}.'


@prob('c6', 'Theater Seats', 'term and sum',
      story='The island theater is shaped like a fan: row 1 has <var>a</var> seats, and every row behind it has <var>d</var> more seats than the row in front. (If <var>d</var> is negative, every row has fewer seats than the row in front.)',
      task='Read <var>a</var>, <var>d</var> and <var>n</var>. Print the number of seats in row <var>n</var>, and the total number of seats in rows 1 to <var>n</var>.',
      inp='Three lines: <var>a</var>, <var>d</var>, <var>n</var>.', out='Two integers on one line.', lim='1 ≤ a ≤ 1000, −1000 ≤ d ≤ 1000, 1 ≤ n ≤ 1000, and every row has at least 1 seat',
      hints=['Row <var>n</var> has <code>a + (n - 1) * d</code> seats.',
             'For the total, pair the rows up like Gauss: (first row + last row) × n ÷ 2.',
             ('Multiply before you divide, so the answer stays whole:', 'last = ...\ntotal = (a + last) * n // 2\nprint(last, total)')],
      code='a = int(input())\nd = int(input())\nn = int(input())\n',
      sol='''
a = int(input())
d = int(input())
n = int(input())
last = a + (n - 1) * d
print(last, (a + last) * n // 2)
''',
      samples=['10 2 3', '5 0 4'],
      hidden=[('7 3 1', 'only one row'), ('1 1 1000', 'one more seat every row'), ('1000 1000 1000', 'a giant theater'), ('3 5 2', 'two rows'),
              ('20 1 10', 'ten rows'), ('20 -3 5', 'fewer seats in every row'), ('1000 -1 1000', 'down to a single seat')],
      bugs=['a=int(input())\nd=int(input())\nn=int(input())\nlast=a+n*d\nprint(last, (a+last)*n//2)',
            'a=int(input())\nd=int(input())\nn=int(input())\nlast=a+(n-1)*d\nprint(last, a*n)',
            'a=int(input())\nd=abs(int(input()))\nn=int(input())\nlast=a+(n-1)*d\nprint(last, (a+last)*n//2)'])
def _(a, d, n):
    last = a + (n - 1) * d
    tot = (a + last) * n // 2
    if n == 1:
        return [a, a], f'There is only row 1, with {a} seats, so the total is {a} too.'
    return [last, tot], f'Row {n} has {a} + {n - 1} × {par(d)} = {last} seats. Total: ({a} + {last}) × {n} ÷ 2 = {tot}.'


@prob('c7', 'Odd Tower', 'spot the pattern',
      story='Bit stacks blocks: 1 block in the top row, 3 in the next, then 5, 7, … Every row has 2 more blocks than the row above.',
      task='Read <var>n</var>, the number of rows. Print the total number of blocks: 1 + 3 + 5 + … (the first <var>n</var> odd numbers).',
      inp='One integer <var>n</var>.', out='One integer.', lim='0 ≤ n ≤ 10⁹',
      hints=['Work out the first few totals by hand: 1, 1 + 3, 1 + 3 + 5, 1 + 3 + 5 + 7. Do you see a pattern?',
             ('They are 1, 4, 9, 16: square numbers! A loop would be too slow for a billion rows, but the pattern is instant.', 'print(n * ...)')],
      code='n = int(input())\n',
      sol='''
n = int(input())
print(n * n)
''',
      samples=['3', '1'],
      hidden=[('2', 'two rows'), ('4', 'four rows'), ('10', 'ten rows'), ('1000', 'a thousand rows'), ('1000000000', 'a billion rows'),
              ('0', 'no tower at all')],
      bugs=['n=int(input())\nprint(n*(n+1)//2)', 'n=int(input())\nprint(2*n-1)',
            'n=int(input())\nt=1\nx=1\nif n<2000:\n    for i in range(n-1):\n        x+=2\n        t+=x\nelse: t=n*n\nprint(t)'])
def _(n):
    if n == 0:
        return 0, 'No rows, so there are no blocks: 0.'
    if n == 1:
        return 1, 'Just one row with 1 block: 1 = 1 × 1.'
    terms = ' + '.join(str(2 * i + 1) for i in range(n)) if n <= 4 else f'1 + 3 + 5 + … + {2 * n - 1}'
    return n * n, f'{terms} = {n} × {n} = {n * n}. The first {n} odd numbers always add up to {n} squared.'


@prob('c8', 'Gauss’s Trick', 'AP sum',
      story='Young Carl Gauss added up 1 to 100 in seconds by pairing the numbers: 1 + 100, 2 + 99, 3 + 98, … Every pair makes 101!',
      task='Read <var>a</var> and <var>b</var> (with a ≤ b). Print the sum of all whole numbers from <var>a</var> to <var>b</var>, both included.',
      inp='Two lines: <var>a</var>, then <var>b</var>.', out='One integer.', lim='−10⁹ ≤ a ≤ b ≤ 10⁹',
      hints=['There are <code>b - a + 1</code> numbers, and each Gauss pair (first + last, second + second-to-last, …) adds up to <code>a + b</code>.',
             ('So the sum is (a + b) × count ÷ 2. Multiply first, then divide, to stay with whole numbers:',
              'count = b - a + 1\ntotal = ...   # use Gauss’s pairs\nprint(total)')],
      code='a = int(input())\nb = int(input())\n',
      sol='''
a = int(input())
b = int(input())
print((a + b) * (b - a + 1) // 2)
''',
      samples=['1 100', '3 6'],
      hidden=[('5 5', 'a single number'), ('-3 3', 'negatives cancel out'), ('-10 -1', 'all negative'), ('0 1000000000', 'zero to a billion'),
              ('-1000000000 1000000000', 'a giant range'), ('7 8', 'two numbers'), ('-100 0', 'negative numbers up to 0'),
              ('-7 4', 'more negative than positive'), ('0 0', 'only the number 0')],
      bugs=['a=int(input())\nb=int(input())\nprint((a+b)*(b-a)//2)'])
def _(a, b):
    c = b - a + 1
    s = (a + b) * c // 2
    if c == 1:
        return a, f'From {a} to {a} there is just one number: {a}.'
    return s, f'There are {b} − {par(a)} + 1 = {c} numbers, and each pair adds up to {a} + {par(b)} = {a + b}. Sum: {a + b} × {c} ÷ 2 = {s}.'


@prob('c9', 'Stacked Cups', 'AP with a limit',
      story='A beach café stacks paper cups. One cup is <var>h</var> mm tall, and every extra cup on the stack adds <var>e</var> mm.',
      task='Read <var>h</var>, <var>e</var> and the shelf height <var>H</var>. A stack of k cups is h + (k − 1) × e mm tall. Print the biggest number '
           'of cups whose stack fits under the shelf (at most <var>H</var> mm tall). Print 0 if not even one cup fits.',
      inp='Three lines: <var>h</var>, <var>e</var>, <var>H</var>.', out='One integer.', lim='1 ≤ e ≤ h ≤ 1000, 1 ≤ H ≤ 10⁶',
      hints=['If <var>h</var> &gt; <var>H</var>, not even one cup fits. Otherwise the first cup uses <var>h</var> mm, and <code>H - h</code> mm are left.',
             ('Each extra cup needs <var>e</var> more millimetres.', 'if h > H:\n    print(0)\nelse:\n    extra = (H - h) // e\n    print(...)')],
      code='h = int(input())\ne = int(input())\nH = int(input())\n',
      sol='''
h = int(input())
e = int(input())
H = int(input())
if h > H:
    print(0)
else:
    print((H - h) // e + 1)
''',
      samples=['100 10 150', '80 5 50'],
      hidden=[('100 10 100', 'exactly one cup'), ('100 10 109', 'almost two cups'), ('100 10 110', 'exactly two cups'), ('7 7 1000000', 'a very tall shelf'),
              ('1000 1 1000000', 'tall cups, thin rims'), ('50 20 49', 'one millimetre short')],
      bugs=['h=int(input())\ne=int(input())\nH=int(input())\nprint((H-h)//e+1)', 'h=int(input())\ne=int(input())\nH=int(input())\nprint(0 if h>H else H//e)'])
def _(h, e, H):
    if h > H:
        return 0, f'One cup is {h} mm tall, more than the {H} mm under the shelf: 0 cups.'
    x = (H - h) // e
    return x + 1, f'The first cup takes {h} mm, leaving {H} − {h} = {H - h} mm. That fits {H - h} // {e} = {pl(x, "more cup")}: {x + 1} in total ({h + x * e} mm tall).'


@prob('c10', 'Treasure Multiples', 'sum of multiples',
      story='Pirate Polly adds up every multiple of <var>k</var> she can find from 1 to <var>n</var>: k, 2k, 3k, …',
      task='Read <var>n</var> and <var>k</var>. Print the sum of all multiples of <var>k</var> between 1 and <var>n</var> (both included).',
      inp='Two lines: <var>n</var>, then <var>k</var>.', out='One integer.', lim='0 ≤ n ≤ 10⁹, 1 ≤ k ≤ 10⁹',
      hints=['There are <code>m = n // k</code> multiples: k, 2k, …, m × k. Their sum is k × (1 + 2 + … + m).',
             ('And 1 + 2 + … + m is <code>m * (m + 1) // 2</code>.', 'm = n // k\nprint(k * ...)')],
      code='n = int(input())\nk = int(input())\n',
      sol='''
n = int(input())
k = int(input())
m = n // k
print(k * m * (m + 1) // 2)
''',
      samples=['10 3', '20 5'],
      hidden=[('2 5', 'no multiples'), ('5 5', 'just one'), ('100 1', '1 to 100'), ('1000000000 1', 'a billion numbers'),
              ('1000000000 7', 'big sevens'), ('999999999 1000000000', 'k bigger than n'), ('0 5', 'n is zero')],
      bugs=['n=int(input())\nk=int(input())\nm=n//k\nprint(m*(m+1)//2)', 'n=int(input())\nk=int(input())\nprint(sum(range(k, n, k)))'])
def _(n, k):
    m = n // k
    if m == 0:
        return 0, f'{k} is bigger than {n}, so there are no multiples to add: 0.'
    if m == 1:
        return k, f'Only {k} itself is a multiple of {k} up to {n}: the sum is {k}.'
    s = k * m * (m + 1) // 2
    shown = ' + '.join(str(k * i) for i in range(1, m + 1)) if m <= 4 else f'{k} + {2 * k} + … + {m * k}'
    return s, f'There are {n} // {k} = {m} multiples: {shown} = {k} × ({upto(m)}) = {k} × {m * (m + 1) // 2} = {s}.'
