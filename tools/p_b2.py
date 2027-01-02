# World 2, Divisor Desert (new levels b11-b20)
from core import prob, pl, DAYS, par


@prob('b11', 'Chocolate Break', 'divisibility puzzle',
      story='Bit has a chocolate bar of <var>n</var> rows and <var>m</var> columns of squares, and wants a piece of exactly <var>k</var> squares.',
      task='One break goes straight across the whole bar, along a groove between two rows or between two columns. Read <var>n</var>, '
           '<var>m</var> and <var>k</var>. Print <b>YES</b> if a single break can split off a piece of exactly <var>k</var> squares, otherwise <b>NO</b>.',
      inp='Three lines: <var>n</var> (rows), <var>m</var> (columns), <var>k</var>.', out='YES or NO.', lim='1 ≤ n, m ≤ 100, 1 ≤ k &lt; n × m',
      hints=['Breaking between rows splits off some full rows: a multiple of <var>m</var> squares. Breaking between columns splits off a multiple of <var>n</var>.',
             ('So the answer is YES when <var>k</var> divides evenly by one of them.',
              'if k % m == 0 or ...:\n    print("YES")\nelse:\n    print("NO")')],
      code='n = int(input())\nm = int(input())\nk = int(input())\n',
      sol='''
n = int(input())
m = int(input())
k = int(input())
if k % m == 0 or k % n == 0:
    print("YES")
else:
    print("NO")
''',
      samples=['3 4 8', '3 4 5'],
      hidden=[('3 4 6', 'two columns'), ('3 4 9', 'three columns'), ('2 2 1', 'one square of a tiny bar'), ('2 2 2', 'half a tiny bar'),
              ('5 7 13', 'no way'), ('1 10 7', 'a single row'), ('10 10 99', 'almost the whole bar')],
      bugs=['n=int(input())\nm=int(input())\nk=int(input())\nprint("YES" if k%m==0 else "NO")'])
def _(n, m, k):
    if k % m == 0:
        return 'YES', f'{k} = {pl(k // m, "full row")} of {m} squares, so one break between rows does it: YES.'
    if k % n == 0:
        return 'YES', f'{k} = {pl(k // n, "full column")} of {n} squares, so one break between columns does it: YES.'
    return 'NO', f'Full rows give a multiple of {m} squares and full columns a multiple of {n}. {k} is neither: NO.'


@prob('b12', 'Frog Jumps', 'odd and even jumps',
      story='A desert frog jumps <var>a</var> steps forward, then <var>b</var> steps back, then forward again, and so on.',
      task='The frog starts at 0. Jumps 1, 3, 5, … go forward by <var>a</var>, and jumps 2, 4, 6, … go back by <var>b</var>. '
           'If <var>a</var> or <var>b</var> is negative, those jumps go the other way. '
           'Read <var>a</var>, <var>b</var> and <var>k</var>, and print the frog’s position after <var>k</var> jumps.',
      inp='Three lines: <var>a</var>, <var>b</var>, <var>k</var>.', out='One integer (it may be negative).', lim='−10⁹ ≤ a, b ≤ 10⁹, 0 ≤ k ≤ 10⁹',
      hints=['Count the jumps of each kind. In <var>k</var> jumps there are <code>(k + 1) // 2</code> forward jumps and <code>k // 2</code> backward ones.',
             ('<var>k</var> can be a billion, so add everything up at once instead of jumping one by one:',
              'forward = (k + 1) // 2\nback = k // 2\nprint(forward * a - ...)')],
      code='a = int(input())\nb = int(input())\nk = int(input())\n',
      sol='''
a = int(input())
b = int(input())
k = int(input())
print((k + 1) // 2 * a - k // 2 * b)
''',
      samples=['5 2 3', '1 10 4'],
      hidden=[('3 3 7', 'equal jumps'), ('7 1 1', 'only one jump'), ('7 1 2', 'two jumps'), ('1000000000 1 1000000000', 'giant jumps'),
              ('1 1000000000 999999999', 'giant steps back'), ('4 9 5', 'drifting back'), ('-5 2 3', 'a is negative'), ('5 -2 3', 'b is negative'),
              ('-4 -4 5', 'both are negative'), ('0 7 4', 'a is zero'), ('6 0 3', 'b is zero'), ('6 9 0', 'no jumps at all')],
      bugs=['a=int(input())\nb=int(input())\nk=int(input())\nprint(k//2*a - k//2*b)',
            'a=int(input())\nb=int(input())\nk=int(input())\nprint((k//2+1)*a - k//2*b)',
            'a=int(input())\nb=abs(int(input()))\nk=int(input())\nprint((k+1)//2*a - k//2*b)'])
def _(a, b, k):
    f, bk = (k + 1) // 2, k // 2
    if k == 0:
        return 0, 'Without any jump, the frog stays at 0.'
    return f * a - bk * b, f'In {pl(k, "jump")} the frog goes forward {pl(f, "time")} and back {pl(bk, "time")}: {f} × {par(a)} − {bk} × {par(b)} = {f * a - bk * b}.'


@prob('b13', 'Mirror Numbers', 'digits and elif',
      story='The genie loves numbers that read the same forwards and backwards, like 7, 44, 121 and 2332.',
      task='Read a number <var>n</var> with at most four digits. Print <b>YES</b> if it reads the same backwards, otherwise <b>NO</b>. '
           'The minus sign counts, too: −121 backwards would be 121−, so the answer for a negative number is always <b>NO</b>.',
      inp='One integer <var>n</var>.', out='YES or NO.', lim='−9999 ≤ n ≤ 9999',
      hints=['Handle negative numbers first, then each length on its own: one digit, two digits (below 100), three digits (below 1000) and four digits.',
             'A three-digit number only needs <code>n // 100 == n % 10</code>. The middle digit can be anything! '
             'A four-digit number needs two checks: the outer digits and the inner digits.',
             ('Start like this:',
              'if n < 0:\n    print("NO")\nelif n < 10:\n    print("YES")\nelif n < 100:\n    if n // 10 == n % 10:\n        print("YES")\n    else:\n        print("NO")\nelif n < 1000:\n    ...')],
      code='n = int(input())\n',
      sol='''
n = int(input())
if n < 0:
    ok = False
elif n < 10:
    ok = True
elif n < 100:
    ok = n // 10 == n % 10
elif n < 1000:
    ok = n // 100 == n % 10
else:
    ok = n // 1000 == n % 10 and n // 100 % 10 == n // 10 % 10
if ok:
    print("YES")
else:
    print("NO")
''',
      samples=['121', '123'],
      hidden=[('7', 'one digit'), ('44', 'two equal digits'), ('45', 'two different digits'), ('2332', 'four digits'),
              ('2323', 'four digits, not mirrored'), ('1231', 'the outer digits match, the inner ones do not'), ('1001', 'zeros inside'),
              ('1000', 'ends with zeros'), ('9999', 'all nines'), ('10', 'ten'), ('0', 'zero has one digit'), ('-7', 'one digit and a minus'),
              ('-121', 'a mirror only without the minus'), ('-1231', 'negative, four digits')],
      bugs=['n=int(input())\nprint("YES" if n//100 == n%10 else "NO")',
            'n=int(input())\nif n<10: print("YES")\nelif n<100: print("YES" if n//10==n%10 else "NO")\n'
            'elif n<1000: print("YES" if n//100==n%10 else "NO")\nelse: print("YES" if n//1000==n%10 else "NO")',
            's=str(abs(int(input())))\nprint("YES" if s==s[::-1] else "NO")'])
def _(n):
    s = str(n)
    if n < 0:
        return 'NO', f'{n} backwards would be {s[::-1]}, with the minus sign at the wrong end: NO.'
    if len(s) == 1:
        return 'YES', f'{n} has only one digit, so it reads the same both ways: YES.'
    if s == s[::-1]:
        return 'YES', f'{n} backwards is {s[::-1]}, the same number: YES.'
    return 'NO', f'{n} backwards is {s[::-1]}, a different number: NO.'


@prob('b14', 'Biggest Shuffle', 'digits with min and max',
      story='The genie lets you shuffle the digits of a three-digit number. Make it as big as possible!',
      task='Read a three-digit number <var>n</var>. Print the biggest number you can make from exactly the same three digits. '
           'A minus sign has to stay in front, and then zeros may come first: from −201 you can make −012, which is −12.',
      inp='One integer <var>n</var>.', out='One integer.', lim='100 ≤ n ≤ 999 or −999 ≤ n ≤ −100',
      hints=['Get the three digits with <code>//</code> and <code>%</code>. The biggest digit goes first and the smallest goes last.',
             'For a negative number it is the other way round: −123 is bigger than −321. Use <code>abs(n)</code> to get its digits.',
             ('The middle digit is the sum minus the biggest and the smallest.',
              'm = abs(n)\na = m // 100\nb = m // 10 % 10\nc = m % 10\nhi = max(a, b, c)\nlo = min(a, b, c)\nmid = a + b + c - hi - lo\nif n > 0:\n    print(...)\nelse:\n    print(-(...))')],
      code='n = int(input())\n',
      sol='''
n = int(input())
m = abs(n)
a = m // 100
b = m // 10 % 10
c = m % 10
hi = max(a, b, c)
lo = min(a, b, c)
mid = a + b + c - hi - lo
if n > 0:
    print(hi * 100 + mid * 10 + lo)
else:
    print(-(lo * 100 + mid * 10 + hi))
''',
      samples=['329', '901'],
      hidden=[('100', 'two zeros'), ('999', 'all the same'), ('123', 'counting up'), ('321', 'already the biggest'), ('505', 'a zero in the middle'),
              ('748', 'mixed digits'), ('-321', 'a negative number'), ('-201', 'negative, with a zero'), ('-100', 'negative, two zeros'),
              ('-748', 'negative, mixed digits')],
      bugs=['n=int(input())\na=n//100\nb=n//10%10\nc=n%10\nprint(max(a,b,c)*100 + b*10 + min(a,b,c))',
            's=input().strip()\nm=int("".join(sorted(s.strip("-"), reverse=True)))\nprint(-m if s[0]=="-" else m)',
            'n=int(input())\nprint(int("".join(sorted(str(abs(n)), reverse=True))))'])
def _(n):
    a, b, c = (int(x) for x in str(abs(n)))
    d = sorted([a, b, c], reverse=n > 0)
    v = d[0] * 100 + d[1] * 10 + d[2]
    s = f'The digits are {a}, {b} and {c}. '
    if n < 0:
        return -v, s + f'The closer a negative number is to 0, the bigger it is, so the smallest digit goes first: {d[0]}, {d[1]}, {d[2]}, which makes {-v}.'
    return v, s + f'Biggest first: {d[0]}, {d[1]}, {d[2]}, which makes {v}.'


@prob('b15', 'Mars Weekends', 'smallest and biggest',
      story='A year on Mars has <var>n</var> days. Martians work 5 days, then rest 2 days, again and again. But nobody knows which day of their week the year starts on!',
      task='Read <var>n</var>. Print the smallest and the largest possible number of days off in a Martian year.',
      inp='One integer <var>n</var>.', out='Two integers on one line: the smallest, then the largest.', lim='0 ≤ n ≤ 10⁶',
      hints=['Every full week of 7 days has exactly 2 days off, and there are <code>n // 7</code> full weeks.',
             'The <code>n % 7</code> extra days decide the rest. Best case: they start with the days off. Worst case: they start with the 5 work days.',
             ('For the extra days <code>r = n % 7</code>:',
              'r = n % 7\nweeks = n // 7\nmost = weeks * 2 + min(r, 2)\nleast = weeks * 2 + max(0, r - ...)\nprint(least, most)')],
      code='n = int(input())\n',
      sol='''
n = int(input())
weeks = n // 7
r = n % 7
print(weeks * 2 + max(0, r - 5), weeks * 2 + min(r, 2))
''',
      samples=['14', '2'],
      hidden=[('1', 'a one-day year'), ('6', 'six days'), ('7', 'one week'), ('8', 'one week and a day'), ('13', 'almost two weeks'),
              ('365', 'an Earth-sized year'), ('1000000', 'a long year'), ('0', 'a year without a single day')],
      bugs=['n=int(input())\nprint(n//7*2, n//7*2+2)', 'n=int(input())\nr=n%7\nprint(n//7*2, n//7*2+min(r,2))'])
def _(n):
    w, r = divmod(n, 7)
    lo, hi = w * 2 + max(0, r - 5), w * 2 + min(r, 2)
    s = f'{n} days = {pl(w, "full week")} ({w * 2} days off) + {pl(r, "extra day")}.'
    if r == 0:
        return [lo, hi], s + f' No extra days, so it is always {hi}.'
    return [lo, hi], s + f' At best {min(r, 2)} of the extra days {"is" if min(r, 2) == 1 else "are"} off, at worst {max(0, r - 5)}: from {lo} to {hi}.'


@prob('b16', 'Prime Cactus', 'divisibility detective',
      story='A prime cactus grows only on prime-numbered spots. A prime number is bigger than 1 and divides evenly only by 1 and by itself.',
      task='Read a whole number <var>n</var>. Print <b>YES</b> if <var>n</var> is a prime number, otherwise print <b>NO</b>.',
      inp='One integer <var>n</var>.', out='YES or NO.', lim='−100 ≤ n ≤ 100',
      hints=['A secret: a number up to 100 that is not prime always divides by 2, 3, 5 or 7. (Why? 11 × 11 is already more than 100.)',
             'Careful: 2, 3, 5 and 7 divide by themselves, and they ARE prime. But 1, 0 and the negative numbers are not prime, because a prime number is bigger than 1.',
             ('Put the special cases first:',
              'if n < 2:\n    print("NO")\nelif n in (2, 3, 5, 7):\n    print("YES")\nelif n % 2 == 0 or ...:\n    print("NO")\nelse:\n    print("YES")')],
      code='n = int(input())\n',
      sol='''
n = int(input())
if n < 2:
    print("NO")
elif n in (2, 3, 5, 7):
    print("YES")
elif n % 2 == 0 or n % 3 == 0 or n % 5 == 0 or n % 7 == 0:
    print("NO")
else:
    print("YES")
''',
      samples=['13', '91'],
      hidden=[('1', 'one is not prime'), ('2', 'the only even prime'), ('7', 'seven'), ('49', 'seven times seven'), ('97', 'the biggest prime here'),
              ('100', 'one hundred'), ('77', 'seven times eleven'), ('11', 'eleven'), ('9', 'nine'), ('0', 'zero is not prime'),
              ('-7', 'seven with a minus'), ('-1', 'minus one'), ('-97', 'a negative number')],
      bugs=['n=int(input())\nprint("YES" if n%2!=0 and n%3!=0 and n%5!=0 else "NO")',
            'n=int(input())\nprint("NO" if n%2==0 or n%3==0 or n%5==0 or n%7==0 else "YES")',
            'n=int(input())\nif n==1: print("NO")\nelif n in (2,3,5,7): print("YES")\nelif n%2==0 or n%3==0 or n%5==0 or n%7==0: print("NO")\nelse: print("YES")',
            'n=abs(int(input()))\nc=0\nfor d in range(1,n+1):\n    if n%d==0: c+=1\nprint("YES" if c==2 else "NO")'])
def _(n):
    if n < 2:
        return 'NO', f'{n} is not a prime number: a prime must be bigger than 1.'
    for p in range(2, n):
        if n % p == 0:
            return 'NO', f'{n} = {p} × {n // p}, so it divides by {p}: NO.'
    if n <= 7:
        return 'YES', f'{n} divides evenly only by 1 and {n}: YES.'
    return 'YES', f'{n} does not divide by 2, 3, 5 or 7, so it is prime: YES.'


@prob('b17', 'Next Leap Year', 'steps of 4, with a catch',
      story='The desert festival only happens in leap years. When is the next one? Before year 1 come the years 0, −1, −2 and so on.',
      task='Read a year <var>y</var>. Print the first leap year that comes strictly <b>after</b> <var>y</var>. '
           '(A leap year divides by 4 but not by 100, or it divides by 400.)',
      inp='One integer <var>y</var>.', out='One integer.', lim='−10⁶ ≤ y ≤ 10⁶',
      hints=['First find the next multiple of 4 after <var>y</var>: <code>y + 4 - y % 4</code>.',
             'Most of the time that is the answer. But a year like 1900 divides by 100 and not by 400, so it is skipped: then add 4 more.',
             ('In code:', 'c = y + 4 - y % 4\nif c % 100 == 0 and c % 400 != 0:\n    c = ...\nprint(c)')],
      code='y = int(input())\n',
      sol='''
y = int(input())
c = y + 4 - y % 4
if c % 100 == 0 and c % 400 != 0:
    c = c + 4
print(c)
''',
      samples=['2023', '2024'],
      hidden=[('1896', 'skips 1900'), ('2000', 'right after 2000'), ('1999', 'just before 2000'), ('2096', 'skips 2100'), ('1', 'year 1'),
              ('399', 'just before 400'), ('999999', 'the far future'), ('0', 'right after year 0'), ('-1', 'just before year 0'),
              ('-5', 'a negative year'), ('-101', 'skips −100'), ('-999998', 'the far past')],
      bugs=['y=int(input())\nprint(y + 4 - y%4)', 'y=int(input())\nc=y+4-y%4\nif c%100==0: c+=4\nprint(c)',
            'y=int(input())\nc=int(y/4)*4+4\nif c%100==0 and c%400!=0: c+=4\nprint(c)',
            'y=int(input())\nc=y+4-abs(y)%4\nif c%100==0 and c%400!=0: c+=4\nprint(c)'])
def _(y):
    c = y + 4 - y % 4
    s = f'The next multiple of 4 after {y} is {c}.'
    if c % 100 == 0 and c % 400 != 0:
        return c + 4, s + f' But {c} divides by 100 and not by 400, so it is not a leap year. The next one is {c + 4}.'
    if c % 400 == 0:
        return c, s + ' It divides by 400, so it is a leap year.'
    return c, s + ' It does not divide by 100, so it is a leap year.'


@prob('b18', 'Plus-Minus Chant', 'pairs',
      story='The desert choir chants: “minus 1, plus 2, minus 3, plus 4, …”. Bit keeps the running total.',
      task='Read <var>n</var> and print the value of −1 + 2 − 3 + 4 − … ± <var>n</var>. (Odd numbers are subtracted, even numbers are added. If <var>n</var> is 0, nobody sings and the total is 0.)',
      inp='One integer <var>n</var>.', out='One integer.', lim='0 ≤ n ≤ 10⁹',
      hints=['Group the numbers in pairs: (−1 + 2) + (−3 + 4) + … Every pair adds exactly 1!',
             'If <var>n</var> is even, there are <code>n // 2</code> pairs. If it is odd, there is one lonely <code>−n</code> left at the end.',
             ('A loop would be too slow for a billion numbers. Use the pairs:', 'if n % 2 == 0:\n    print(n // 2)\nelse:\n    print(... - n)')],
      code='n = int(input())\n',
      sol='''
n = int(input())
if n % 2 == 0:
    print(n // 2)
else:
    print((n - 1) // 2 - n)
''',
      samples=['4', '5'],
      hidden=[('1', 'just −1'), ('2', 'one pair'), ('1000000000', 'a billion'), ('999999999', 'an odd billion'), ('10', 'ten'), ('7', 'seven'),
              ('0', 'nobody sings')],
      bugs=['n=int(input())\nprint(n//2)', 'n=int(input())\nprint(n//2 if n%2==0 else (n+1)//2)',
            'n=int(input())\nprint(n//2 if n%2==0 and n>0 else (n-1)//2-n)'])
def _(n):
    if n == 0:
        return 0, 'There is no number to add or subtract, so the total is 0.'
    if n % 2 == 0:
        return n // 2, f'The {n} numbers make {pl(n // 2, "pair")} like (−1 + 2), and each pair adds 1: {n // 2}.'
    p = (n - 1) // 2
    if p == 0:
        return -1, 'There is only −1, so the total is −1.'
    return p - n, f'The first {n - 1} numbers make {pl(p, "pair")} worth 1 each, and −{n} is left alone: {p} − {n} = {p - n}.'


@prob('b19', 'Remainder Riddle', 'search with %',
      story='A sphinx asks: “What is the smallest number, at least <var>n</var>, that leaves remainder <var>r</var> when divided by <var>k</var>?”',
      task='Read <var>n</var>, <var>k</var> and <var>r</var>. Print the smallest whole number <var>x</var> with x ≥ n and x % k == r.',
      inp='Three lines: <var>n</var>, <var>k</var>, <var>r</var>.', out='One integer.', lim='−10⁹ ≤ n ≤ 10⁹, 1 ≤ k ≤ 1000, 0 ≤ r &lt; k',
      hints=['A small loop works: start at <var>n</var> and go up by 1 until the remainder is right. It takes at most <var>k</var> steps!',
             'In Python, a remainder is never negative here: <code>-10 % 7</code> is 4, because −10 is 4 above −14.',
             ('A <code>while</code> loop repeats as long as its condition is true:', 'x = n\nwhile ...:   # wrong remainder?\n    x = x + 1\nprint(x)')],
      code='n = int(input())\nk = int(input())\nr = int(input())\n',
      sol='''
n = int(input())
k = int(input())
r = int(input())
x = n
while x % k != r:
    x = x + 1
print(x)
''',
      samples=['10 7 2', '9 7 2'],
      hidden=[('0 5 0', 'zero works'), ('0 5 4', 'starting from zero'), ('100 10 9', 'nearly a full lap'), ('1000000000 1000 999', 'a big number'),
              ('6 3 1', 'the next one up'), ('5 1 0', 'k is one'), ('-10 7 2', 'a negative start'), ('-5 7 2', 'negative, fits right away'),
              ('-1 4 0', 'up to zero'), ('-1000000000 1000 999', 'a big negative number')],
      bugs=['n=int(input())\nk=int(input())\nr=int(input())\nprint(n + (r - n % k))',
            'n=int(input())\nk=int(input())\nr=int(input())\nx=n+1\nwhile x%k!=r: x+=1\nprint(x)',
            'n=int(input())\nk=int(input())\nr=int(input())\nx=n\nwhile abs(x)%k!=r: x+=1\nprint(x)'])
def _(n, k, r):
    m = n % k
    if m == r:
        return n, f'{n} % {k} = {r} already, so {n} itself is the answer.'
    step = (r - m) % k
    return n + step, f'{n} % {k} = {m}, but we need {r}. Counting up from {n}, the remainder reaches {r} after {pl(step, "step")}: {n + step} % {k} = {r}.'


@prob('b20', 'Bookworm Week', 'rounding up and cycles',
      story='Bit starts a book of <var>n</var> pages on a Monday and reads <var>p</var> pages every day (or fewer on the last day, if that is all that is left).',
      task='Read <var>n</var> and <var>p</var>. Print how many days Bit needs to finish the book, and the weekday of the last day as a number: '
           '1 = Monday, 2 = Tuesday, …, 7 = Sunday.',
      inp='Two lines: <var>n</var>, then <var>p</var>.', out='Two integers on one line: the days and the weekday.', lim='1 ≤ n ≤ 10⁶, 1 ≤ p ≤ 1000',
      hints=['The number of days is <var>n</var> ÷ <var>p</var> rounded up, just like the camels in Camel Caravan.',
             'Day 1 is a Monday and day 8 is a Monday again. Day <var>d</var> is weekday <code>(d - 1) % 7 + 1</code>.',
             ('Two steps:', 'days = n // p\nif n % p != 0:\n    days = days + 1\nwd = ...\nprint(days, wd)')],
      code='n = int(input())\np = int(input())\n',
      sol='''
n = int(input())
p = int(input())
days = n // p
if n % p != 0:
    days = days + 1
print(days, (days - 1) % 7 + 1)
''',
      samples=['100 30', '70 10'],
      hidden=[('5 10', 'a very short book'), ('80 10', 'eight days'), ('1 1', 'one page'), ('1000000 1', 'a page a day'),
              ('140 10', 'exactly two weeks'), ('141 10', 'just over two weeks')],
      bugs=['n=int(input())\np=int(input())\nd=n//p+1\nprint(d, (d-1)%7+1)', 'n=int(input())\np=int(input())\nd=(n+p-1)//p\nprint(d, d%7)'])
def _(n, p):
    d = (n + p - 1) // p
    wd = (d - 1) % 7 + 1
    s = f'{n} ÷ {p} rounded up is {pl(d, "day")}.' if n % p else f'{n} ÷ {p} = {pl(d, "day")} exactly.'
    return [d, wd], s + f' Day {d} is a {DAYS[wd - 1]}: ({d} − 1) % 7 + 1 = {wd}.'
