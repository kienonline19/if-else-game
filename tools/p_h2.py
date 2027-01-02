# World 8, Prime Volcano: number sequences, prime pairs and fast tricks with divisors (levels h14-h26)
from math import isqrt
from core import prob, pl, plus, seq, chain, par
from p_h import N1, divisors, is_prime, factors

AB = 'a = int(input())\nb = int(input())\n'


@prob('h14', 'Numbers in Stone', 'the Fibonacci numbers',
      story='Numbers are carved into the lava rocks: 1, 2, 3, 5, 8, 13, 21, … Each one is the sum of the two before it. People have known these numbers for 800 years: the Fibonacci numbers.',
      task='Read <var>n</var>. If <var>n</var> is one of these numbers, print its place in the row, counted from 1. Otherwise print <b>NO</b>.',
      inp='One integer <var>n</var>.', out='One integer or NO.', lim='−10¹⁸ ≤ n ≤ 10¹⁸',
      hints=['Build the row step by step, but don’t go on forever: as soon as a number is as big as <var>n</var> or bigger, you know the answer.',
             ('Two variables are enough: one number and the next one.', 'x = 1\ny = 2\nplace = 1\nwhile x < n:\n    x, y = y, x + y\n    place = ...\nif ...:\n    print(place)\nelse:\n    print("NO")')],
      code=N1,
      sol='''
n = int(input())
x = 1
y = 2
place = 1
while x < n:
    x, y = y, x + y
    place = place + 1
if x == n:
    print(place)
else:
    print("NO")
''',
      samples=['8', '10'],
      hidden=[('1', 'the first stone'), ('2', 'the second stone'), ('4', 'the first number that is missing'), ('13', 'the sixth stone'), ('12', 'just missed'), ('679891637638612258', 'far down in the row'),
              ('1000000000000000000', 'the biggest number'), ('0', 'before the first stone'), ('-8', 'a negative number'), ('-1', 'minus one')],
      bugs=['n=int(input())\na,b=1,1\np=1\nwhile a<n: a,b=b,a+b; p+=1\nprint(p if a==n else "NO")', 'n=int(input())\na,b=1,2\np=0\nwhile a<n: a,b=b,a+b; p+=1\nprint(p if a==n else "NO")',
            'n=int(input())\na,b=1,2\np=1\nwhile a<n: a,b=b,a+b; p+=1\nprint(p)',
            'n=int(input())\na,b=0,1\np=0\nwhile a<n: a,b=b,a+b; p+=1\nprint(max(p-1,0) if a==n else "NO")',
            'n=abs(int(input()))\na,b=1,2\np=1\nwhile a<n: a,b=b,a+b; p+=1\nprint(p if a==n else "NO")'])
def _(n):
    if n < 1:
        return 'NO', f'The row starts with 1 and only goes up, so {n} is never in it.'
    xs = [1, 2]
    while xs[-1] < n:
        xs.append(xs[-1] + xs[-2])
    if n in xs:
        k = xs.index(n) + 1
        return k, f'The row goes {seq(xs[:k], 7)}, and {n} is at place {k}.' if k > 1 else 'The row starts with 1.'
    return 'NO', f'The row goes {seq(xs[:-1], 6)}, {xs[-1]}, … It jumps over {n}.'


@prob('h15', 'Glowing Numbers', 'primes in a range',
      story='The wall of a dark cave is full of numbers, from <var>a</var> to <var>b</var>. Suddenly some of them start to glow: the prime numbers!',
      task='Read <var>a</var> and <var>b</var>. Print how many numbers from <var>a</var> to <var>b</var> are prime numbers.',
      inp='Two lines: <var>a</var>, then <var>b</var>.', out='One integer.', lim='−20 000 ≤ a ≤ b ≤ 20 000',
      hints=['You know how to check one number, from Prime Detector. Now put this check into a loop over all numbers from <var>a</var> to <var>b</var>.',
             ('A program with two loops is easier to read if the check gets a name of its own: a <b>function</b>.',
              'def is_prime(x):\n    d = 2\n    while d * d <= x:\n        if x % d == 0:\n            return False\n        d = ...\n    return x > 1\n\ncount = 0\nfor x in range(...):\n    if is_prime(x):\n        count = count + 1\nprint(count)')],
      code=AB,
      sol='''
a = int(input())
b = int(input())

def is_prime(x):
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d = d + 1
    return x > 1

count = 0
for x in range(a, b + 1):
    if is_prime(x):
        count = count + 1
print(count)
''',
      samples=['10 20', '24 28'],
      hidden=[('1 1', 'one does not glow'), ('2 2', 'the smallest prime alone'), ('1 10', 'the first ones'), ('90 100', 'only one of them'), ('7 11', 'both ends glow'), ('19985 20000', 'at the end of the wall'), ('1 20000', 'the whole wall'),
              ('-10 10', 'on both sides of 0'), ('-20 -5', 'negative numbers never glow'), ('0 0', 'zero does not glow'),
              ('-20000 20000', 'two long walls')],
      bugs=['a=int(input())\nb=int(input())\np=lambda x:x>1 and all(x%d for d in range(2,int(x**.5)+1))\nprint(sum(1 for x in range(a,b) if p(x)))',
            'a=int(input())\nb=int(input())\np=lambda x:all(x%d for d in range(2,int(x**.5)+1))\nprint(sum(1 for x in range(a,b+1) if p(x)))',
            'a=int(input())\nb=int(input())\nprint(sum(1 for x in range(a,b+1) if x%2 and x>1))',
            'a=int(input())\nb=int(input())\np=lambda x:abs(x)>1 and all(x%d for d in range(2,int(abs(x)**.5)+1))\nprint(sum(1 for x in range(a,b+1) if p(x)))'])
def _(a, b):
    ps = [x for x in range(a, b + 1) if is_prime(x)]
    if not ps:
        return 0, f'No number from {a} to {b} is a prime number.' if a < b else f'{a} is not a prime number.'
    return len(ps), f'{pl(len(ps), "prime number")}: {seq(ps)}.'


@prob('h16', 'Friendly Numbers', 'two sums of divisors',
      story='“We are friends!” say 220 and 284. If you add up all divisors of 220 that are smaller than 220, you get 284. And if you do the same with 284, you get 220!',
      task='Read two different numbers <var>a</var> and <var>b</var>. Print <b>YES</b> if they are friends in this way, or <b>NO</b> if they are not.',
      inp='Two lines: <var>a</var>, then <var>b</var>.', out='YES or NO.', lim='1 ≤ a, b ≤ 10⁵, a ≠ b',
      hints=['You need the sum of the smaller divisors twice, as in Perfect Lava. A function saves you from writing the loop two times.',
             ('Both directions must fit: a to b, and b to a.', 'def divisor_sum(n):\n    total = 0\n    for d in range(1, n):\n        if n % d == 0:\n            total = ...\n    return total\n\nif divisor_sum(a) == b and ...:\n    print("YES")\nelse:\n    print("NO")')],
      code=AB,
      sol='''
a = int(input())
b = int(input())

def divisor_sum(n):
    total = 0
    for d in range(1, n):
        if n % d == 0:
            total = total + d
    return total

if divisor_sum(a) == b and divisor_sum(b) == a:
    print("YES")
else:
    print("NO")
''',
      samples=['220 284', '10 14'],
      hidden=[('284 220', 'the same friends the other way round'), ('1184 1210', 'found by a boy of 16 years'), ('12 16', 'only 12 likes 16'), ('117 100', 'only one of them again'), ('1 2', 'very small numbers'), ('6 28', 'perfect, but no friends'),
              ('63020 76084', 'big friends'), ('99991 1', 'a prime number')],
      bugs=['a=int(input())\nb=int(input())\ns=lambda n:sum(d for d in range(1,n) if n%d==0)\nprint("YES" if s(a)==b else "NO")', 'a=int(input())\nb=int(input())\ns=lambda n:sum(d for d in range(1,n) if n%d==0)\nprint("YES" if s(b)==a else "NO")',
            'a=int(input())\nb=int(input())\ns=lambda n:sum(d for d in range(1,n+1) if n%d==0)\nprint("YES" if s(a)==b and s(b)==a else "NO")',
            'a=int(input())\nb=int(input())\ns=lambda n:sum(d for d in range(1,n) if n%d==0)\nprint("YES" if s(a)==b or s(b)==a else "NO")'])
def _(a, b):
    x, y = sum(divisors(a)[:-1]), sum(divisors(b)[:-1])
    text = f'The smaller divisors of {a} add up to {x}, those of {b} add up to {y}.'
    if x == b and y == a:
        return 'YES', f'{text} Each sum is the other number, so they are friends.'
    if x == b or y == a:
        return 'NO', f'{text} Only one of the two sums fits, and that is not enough.'
    return 'NO', f'{text} That does not fit.'


@prob('h17', 'Twin Volcanoes', 'search until you find it',
      story='Two volcanoes stand right next to each other, like twins. Prime numbers have twins, too: 11 and 13, or 17 and 19. Their difference is just 2.',
      task='Read <var>n</var>. Print the next pair of twin primes in which both numbers are greater than <var>n</var>.',
      inp='One integer <var>n</var>.', out='Two integers.', lim='−1000 ≤ n ≤ 10⁶',
      hints=['Start with <code>p = n + 1</code>, and go on as long as <var>p</var> and <var>p</var> + 2 are not both prime. Negative numbers, 0 and 1 are never prime.',
             ('With a function for the check, the search is very short.', 'p = n + 1\nwhile not (is_prime(p) and ...):\n    p = ...\nprint(p, p + 2)')],
      code=N1,
      sol='''
n = int(input())

def is_prime(x):
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d = d + 1
    return x > 1

p = n + 1
while not (is_prime(p) and is_prime(p + 2)):
    p = p + 1
print(p, p + 2)
''',
      samples=['10', '13'],
      hidden=[('1', 'the first twins'), ('2', 'they come right after it'), ('3', '3 itself does not count'), ('100', 'after a hundred'), ('881', 'a long pause'), ('850349', 'the longest search'), ('1000000', 'after a million'),
              ('0', 'start at zero'), ('-10', 'start below zero'), ('-1000', 'start far below zero')],
      bugs=['n=int(input())\nf=lambda x:x>1 and all(x%d for d in range(2,int(x**.5)+1))\np=n\nwhile not(f(p) and f(p+2)): p+=1\nprint(p,p+2)',
            'n=int(input())\nf=lambda x:x>1 and all(x%d for d in range(2,int(x**.5)+1))\np=n+1\nwhile not f(p): p+=1\nprint(p,p+2)',
            'n=int(input())\nf=lambda x:all(x%d for d in range(2,int(x**.5)))\np=n+1\nwhile not(f(p) and f(p+2)): p+=1\nprint(p,p+2)',
            'n=int(input())\nf=lambda x:abs(x)>1 and all(x%d for d in range(2,int(abs(x)**.5)+1))\np=n+1\nwhile not(f(p) and f(p+2)): p+=1\nprint(p,p+2)'])
def _(n):
    p = n + 1
    while not (is_prime(p) and is_prime(p + 2)):
        p += 1
    near = [x for x in range(n + 1, p) if is_prime(x)]
    text = f'{p} and {p + 2} are both prime, and their difference is 2.'
    if near:
        text += f' {near[-1]} is prime, too, but {near[-1] + 2} is not.'
    return (p, p + 2), text


@prob('h18', 'Super Primes', 'a check in every step',
      story='Ember has found a diamond that stays a diamond, even if a piece breaks off at the right. And then another piece, and another one!',
      task='A prime number is a <b>super prime</b> if you can take away its last digit again and again, and all the numbers are primes, too, down to one digit: 7331, 733, 73, 7. '
           'Read <var>n</var>. Print <b>YES</b> if it is a super prime, or <b>NO</b> if it is not.',
      inp='One integer <var>n</var>.', out='YES or NO.', lim='−10⁸ ≤ n ≤ 10⁸',
      hints=['17 is a prime number, but 1 is not. So 17 is not a super prime.',
             '<code>n // 10</code> takes the last digit away. Check the number in every step, until it is 0. But if <var>n</var> is 0 or negative, the loop does not run at all, and the answer must still be NO! So <code>ok</code> starts with <code>n &gt; 0</code>, not with <code>True</code>.',
             ('One bad number is enough for NO.', 'ok = n > 0\nwhile n > 0:\n    if not is_prime(n):\n        ok = ...\n    n = ...\nif ok:\n    print("YES")\nelse:\n    print("NO")')],
      code=N1,
      sol='''
n = int(input())

def is_prime(x):
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d = d + 1
    return x > 1

ok = n > 0
while n > 0:
    if not is_prime(n):
        ok = False
    n = n // 10
if ok:
    print("YES")
else:
    print("NO")
''',
      samples=['7331', '17'],
      hidden=[('2', 'one digit is enough'), ('1', 'one is not a prime'), ('9', 'one digit, but not a prime'), ('313', 'three digits'), ('27', 'only the 2 is prime'), ('4391', 'only the first digit is wrong'), ('73939133', 'the biggest super prime of all'), ('73939139', 'not quite the biggest'),
              ('99999989', 'a prime that breaks'), ('0', 'zero is not a prime'), ('-7', 'a negative number'),
              ('-7331', 'a super prime with a minus')],
      bugs=['n=int(input())\nf=lambda x:x>1 and all(x%d for d in range(2,int(x**.5)+1))\nprint("YES" if f(n) else "NO")', 'n=int(input())\nf=lambda x:x>1 and all(x%d for d in range(2,int(x**.5)+1))\nprint("YES" if f(n) and f(n//10) or n in (2,3,5,7) else "NO")',
            'n=int(input())\nf=lambda x:x>1 and all(x%d for d in range(2,int(x**.5)+1))\nprint("YES" if all(f(int(c)) for c in str(n)) else "NO")',
            'n=int(input())\nf=lambda x:x>1 and all(x%d for d in range(2,int(x**.5)+1))\nok=True\nwhile n>9:\n    ok=ok and f(n); n//=10\nprint("YES" if ok else "NO")',
            'n=int(input())\nf=lambda x:x>1 and all(x%d for d in range(2,int(x**.5)+1))\nok=True\nwhile n>0:\n    ok=ok and f(n); n//=10\nprint("YES" if ok else "NO")'])
def _(n):
    xs = [n]
    while xs[-1] > 9:
        xs.append(xs[-1] // 10)
    bad = [x for x in xs if not is_prime(x)]
    if not bad:
        return 'YES', f'{", ".join(map(str, xs))}: all of them are prime numbers.' if n > 9 else f'{n} is a prime number, and it has only one digit.'
    x = bad[0]
    why = 'primes are bigger than 1' if x < 2 else f'{x} = {factors(x)[0]} × {x // factors(x)[0]}'
    return 'NO', (f'{n} is a prime number, but {x} is not: {why}.' if x != n else f'{x} is not even a prime number: {why}.')


@prob('h19', 'Goldbach’s Riddle', 'a sum of two primes',
      story='Almost 300 years ago, Christian Goldbach wrote in a letter: every even number greater than 2 is the sum of two prime numbers. Nobody has ever found a mistake, but nobody can prove it either!',
      task='Read an even number <var>n</var>. Print two prime numbers whose sum is <var>n</var>. If there are several pairs, print the one with the smallest first number.',
      inp='One even integer <var>n</var>.', out='Two integers, the smaller one first.', lim='4 ≤ n ≤ 10⁹, n is even',
      hints=['If the first number is <var>p</var>, then the second one must be <var>n</var> − <var>p</var>. So you only have to search for <var>p</var>.',
             ('Try <var>p</var> = 2, 3, 4, … until both numbers are prime.', 'p = 2\nwhile not (is_prime(p) and is_prime(...)):\n    p = p + 1\nprint(p, ...)')],
      code=N1,
      sol='''
n = int(input())

def is_prime(x):
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d = d + 1
    return x > 1

p = 2
while not (is_prime(p) and is_prime(n - p)):
    p = p + 1
print(p, n - p)
''',
      samples=['10', '4'],
      hidden=[('6', 'twice the same prime'), ('8', 'eight'), ('98', 'the first number is quite big'), ('100', 'a hundred'), ('503222', 'the hardest number below a million'), ('413572', 'another hard one'), ('1000000000', 'a billion')],
      bugs=['n=int(input())\nf=lambda x:x>1 and all(x%d for d in range(2,int(x**.5)+1))\np=2\nwhile not f(n-p): p+=1\nprint(p,n-p)',
            'n=int(input())\nf=lambda x:x>1 and all(x%d for d in range(2,int(x**.5)+1))\np=n//2\nwhile not(f(p) and f(n-p)): p-=1\nprint(p,n-p)',
            'n=int(input())\nprint(3,n-3)'])
def _(n):
    p = 2
    while not (is_prime(p) and is_prime(n - p)):
        p += 1
    text = f'{p} and {n - p} are prime numbers, and {p} + {n - p} = {n}.'
    if p > 2:
        q = p - 1
        while not is_prime(q):
            q -= 1
        text += f' A smaller prime does not work: {n} − {q} = {n - q}, for example, is not prime.' if n - q > 1 else f' With the 2 it does not work: {n} − 2 = {n - 2} is not prime.'
    return (p, n - p), text


@prob('h20', 'Nothing but Ones', 'working with remainders',
      story='Ember loves the digit 1 and scratches 1, 11, 111, 1111, … into the wall. “One day I will divide one of your numbers!” says the number <var>n</var>. Is that true?',
      task='Read <var>n</var>. Print how many ones the smallest of these numbers has that you can divide by <var>n</var> without a remainder. If there is no such number, print <b>NEVER</b>.',
      inp='One integer <var>n</var>.', out='One integer or NEVER.', lim='1 ≤ n ≤ 10⁵',
      hints=['111 = 3 × 37, so the answer for 3 is 3. And 111111 = 7 × 15873, so the answer for 7 is 6.',
             'When does it never work? The numbers all end in 1. So they can’t be divided by 2 or by 5.',
             'The numbers get far too long. But you only need the <b>remainder</b>: from the remainder <var>r</var> of one number you get the next one with <code>(r * 10 + 1) % n</code>.',
             ('In code:', 'if n % 2 == 0 or n % 5 == 0:\n    print("NEVER")\nelse:\n    ones = 1\n    r = 1 % n\n    while r != 0:\n        r = ...\n        ones = ones + 1\n    print(ones)')],
      code=N1,
      sol='''
n = int(input())
if n % 2 == 0 or n % 5 == 0:
    print("NEVER")
else:
    ones = 1
    r = 1 % n
    while r != 0:
        r = (r * 10 + 1) % n
        ones = ones + 1
    print(ones)
''',
      samples=['3', '7'],
      hidden=[('1', 'a single 1 is enough'), ('2', 'never even'), ('5', 'never a five at the end'), ('11', 'two ones'), ('9', 'nine ones'), ('41', 'five ones'), ('99999', 'forty-five ones'), ('100000', 'the biggest number'),
              ('99989', 'nearly a hundred thousand ones')],
      bugs=['n=int(input())\nif n%2==0: print("NEVER")\nelse:\n    r=1%n\n    c=1\n    while r and c<100000: r=(r*10+1)%n; c+=1\n    print(c)', 'n=int(input())\nif n%2==0 or n%5==0: print("NEVER")\nelse:\n    r=1\n    c=1\n    while r%n and c<60: r=r*10+1; c+=1\n    print(c if c<50 else "NEVER")',
            'n=int(input())\nif n%2==0 or n%5==0: print("NEVER")\nelse:\n    r=0\n    c=0\n    while True:\n        r=(r*10+1)%n; c+=1\n        if r==0 or c>n: break\n    print(c+1 if n==1 else c)'])
def _(n):
    if n % 2 == 0 or n % 5 == 0:
        return 'NEVER', f'All the numbers end in 1. But a number that you can divide by {n} ends in ' + ('0.' if n % 10 == 0 else 'an even digit.' if n % 2 == 0 else '0 or 5.')
    r, rs = 1 % n, [1 % n]
    while r:
        r = (r * 10 + 1) % n
        rs.append(r)
    c = len(rs)
    if n == 1:
        return 1, 'Every number can be divided by 1, so a single 1 is enough.'
    if c <= 18:
        return c, f'{"1" * c} = {n} × {int("1" * c) // n}, and no shorter number works.'
    return c, f'The remainders of 1, 11, 111, … are {chain(rs, ", ", 6)}. The {c}th one is the first 0.' if c % 10 not in (1, 2, 3) or c % 100 in (11, 12, 13) else f'The remainders of 1, 11, 111, … are {chain(rs, ", ", 6)}. Number {c} is the first 0.'


@prob('h21', 'Crystal Faces', 'the first number that fits',
      story='In the heart of the volcano grow number crystals. A crystal has one shining face for each of its divisors. The crystal 12 has 6 faces: 1, 2, 3, 4, 6 and 12.',
      task='Read <var>k</var>. Print the smallest number whose crystal has at least <var>k</var> faces.',
      inp='One integer <var>k</var>.', out='One integer.', lim='1 ≤ k ≤ 64',
      hints=['Go through the numbers 1, 2, 3, … and count the divisors of each one. Stop at the first number that has enough.',
             ('Count the divisors in pairs, as in Dragon Parade. Trying all numbers up to <var>n</var> takes too long here.',
              'def faces(n):\n    count = 0\n    d = 1\n    while d * d <= n:\n        if n % d == 0:\n            ...\n        d = d + 1\n    return count\n\nn = 1\nwhile faces(n) < k:\n    n = ...\nprint(n)')],
      code='k = int(input())\n',
      sol='''
k = int(input())

def faces(n):
    count = 0
    d = 1
    while d * d <= n:
        if n % d == 0:
            if d * d == n:
                count = count + 1
            else:
                count = count + 2
        d = d + 1
    return count

n = 1
while faces(n) < k:
    n = n + 1
print(n)
''',
      samples=['4', '5'],
      hidden=[('1', 'one face'), ('2', 'two faces'), ('3', 'the square of a prime'), ('7', 'eight faces come before seven'), ('10', 'ten faces'), ('20', 'twenty faces'), ('33', 'more than thirty-two'), ('64', 'the most beautiful crystal')],
      bugs=['k=int(input())\nn=1\nwhile sum(1 for d in range(1,n+1) if n%d==0)!=k: n+=1\nprint(n)',
            'k=int(input())\ndef f(n):\n    c=0;d=1\n    while d*d<=n:\n        if n%d==0: c+=2\n        d+=1\n    return c\nn=1\nwhile f(n)<k: n+=1\nprint(n)',
            'k=int(input())\nn=1\nwhile sum(1 for d in range(1,n+1) if n%d==0)<=k: n+=1\nprint(n)'])
def _(k):
    n = 1
    while len(divisors(n)) < k:
        n += 1
    d = divisors(n)
    if n == 1:
        return 1, 'The crystal 1 has one face, and there is no smaller number.'
    return n, f'{n} has {len(d)} divisors: {seq(d)}. No smaller number has {k} or more.'


@prob('h22', 'The Hidden Square', 'the biggest square inside',
      story='There is a square hidden in every number. In 72 it is big: 72 = 6 × 6 × 2. If you know it, you can even simplify square roots: √72 = 6 × √2.',
      task='Read <var>n</var>. Write it as <var>a</var> × <var>a</var> × <var>b</var> with the biggest possible <var>a</var>. Print <var>a</var> and <var>b</var>.',
      inp='One integer <var>n</var>.', out='Two integers: <var>a</var> and <var>b</var>.', lim='1 ≤ n ≤ 10¹⁰',
      hints=['48 = 2 × 2 × 12, but also 48 = 4 × 4 × 3. The bigger <var>a</var> wins, so the answer is 4 and 3.',
             ('Try all numbers <var>a</var> with <code>a * a &lt;= n</code>, and remember the last one whose square divides <var>n</var>.',
              'best = 1\na = 1\nwhile a * a <= n:\n    if n % ... == 0:\n        best = a\n    a = a + 1\nprint(best, n // ...)')],
      code=N1,
      sol='''
n = int(input())
best = 1
a = 1
while a * a <= n:
    if n % (a * a) == 0:
        best = a
    a = a + 1
print(best, n // (best * best))
''',
      samples=['72', '25'],
      hidden=[('1', 'the smallest number'), ('7', 'only the square 1 fits'), ('48', 'two squares fit, one is bigger'), ('12', 'a small square'), ('500', 'a round number'), ('30', 'three different primes'), ('1000000', 'the square of a thousand'),
              ('9999999967', 'a giant prime number'), ('10000000000', 'a giant square')],
      bugs=['n=int(input())\na=2\nwhile a*a<=n and n%(a*a): a+=1\nif a*a>n: a=1\nprint(a,n//(a*a))', 'n=int(input())\nb=1\na=1\nwhile a*a<n:\n    if n%(a*a)==0: b=a\n    a+=1\nprint(b,n//(b*b))', 'n=int(input())\na=int(n**.5)\nprint(a,n//(a*a))'])
def _(n):
    a = max(x for x in range(1, isqrt(n) + 1) if n % (x * x) == 0)
    b = n // (a * a)
    if a == 1:
        return (1, b), f'No square bigger than 1 divides {n}, so {n} = 1 × 1 × {n}.' if n > 1 else '1 = 1 × 1 × 1.'
    small = [x for x in range(2, a) if n % (x * x) == 0]
    return (a, b), f'{n} = {a} × {a} × {b}, and no bigger square divides {n}.' + (f' The square of {small[-1]} divides it, too, but {small[-1]} is smaller than {a}.' if small else '')


@prob('h23', 'Strangers', 'nothing in common',
      story='Two numbers are strangers if only the 1 divides both of them. 8 and 9 are strangers. 6 and 9 are not: they have the 3 in common.',
      task='Read <var>n</var>. Print how many numbers from 1 to <var>n</var> are strangers to <var>n</var>.',
      inp='One integer <var>n</var>.', out='One integer.', lim='1 ≤ n ≤ 10¹⁰',
      hints=['For 10 these are 1, 3, 7 and 9. For a small <var>n</var> you could check every number with Euclid’s trick from Square Tiles. Ten billion checks are too many!',
             'Think the other way round: who is <b>not</b> a stranger to 10? All even numbers and all multiples of 5, because 2 and 5 are the prime factors of 10.',
             'So take away every second number: 5 are left. Then take away every fifth of the rest: 4 are left. In general, for each prime factor <var>p</var>: <code>count = count - count // p</code>.',
             ('Find the prime factors as in Prime Pieces, but use each of them only once.',
              'count = n\nd = 2\nwhile d * d <= n:\n    if n % d == 0:\n        count = count - count // d\n        while n % d == 0:\n            n = ...\n    d = d + 1\nif n > 1:\n    count = ...\nprint(count)')],
      code=N1,
      sol='''
n = int(input())
count = n
d = 2
while d * d <= n:
    if n % d == 0:
        count = count - count // d
        while n % d == 0:
            n = n // d
    d = d + 1
if n > 1:
    count = count - count // n
print(count)
''',
      samples=['10', '7'],
      hidden=[('1', 'one and one'), ('2', 'the first even number'), ('9', 'the square of 3'), ('36', 'two primes, each of them twice'), ('60', 'three prime factors'), ('9999999967', 'a giant prime number'), ('6469693230', 'ten prime factors'),
              ('10000000000', 'ten billion')],
      bugs=['n=int(input())\nc=n\nd=2\nm=n\nwhile d*d<=m:\n    while m%d==0:\n        c-=c//d; m//=d\n    d+=1\nif m>1: c-=c//m\nprint(c)', 'n=int(input())\nc=n\nd=2\nwhile d*d<=n:\n    if n%d==0:\n        c-=c//d\n        while n%d==0: n//=d\n    d+=1\nprint(c)',
            'n=int(input())\nprint(n-1)'])
def _(n):
    ps = sorted(set(factors(n)))
    c, way = n, [n]
    for p in ps:
        c -= c // p
        way.append(c)
    if n == 1:
        return 1, 'Only the 1 divides both 1 and 1, so the 1 is a stranger to itself.'
    if ps == [n]:
        return c, f'{n} is a prime number, so all {n - 1} smaller numbers are strangers to it.' if n > 2 else 'The only stranger to 2 is 1.'
    if n <= 60:
        from math import gcd
        return c, f'The strangers to {n} are {seq([x for x in range(1, n + 1) if gcd(x, n) == 1])}: {c} numbers.'
    return c, f'The prime numbers {seq(ps)} divide {n}. Take away their multiples, one prime after the other: {chain(way, " → ", 5)}.' if len(ps) > 1 else f'Only the prime {ps[0]} divides {n}, so take away its multiples: {n} − {n // ps[0]} = {c}.'


@prob('h24', 'The Giant Flame', 'fast powers',
      story='Ember practices breathing fire. The flame is 1 meter long at first, and with each breath it gets <var>a</var> times as long. After <var>b</var> breaths it reaches beyond the stars! (If <var>a</var> is negative, the flame turns to the other side with every breath.)',
      task='The length is <var>a</var> × <var>a</var> × … × <var>a</var>, with <var>b</var> factors (and just 1 if <var>b</var> is 0). Read <var>a</var>, <var>b</var> and <var>m</var>. '
           'Print the remainder of this giant number when you divide it by <var>m</var>. '
           'In Python, the remainder is never negative here: <code>-8 % 5</code> is 2.',
      inp='Three lines: <var>a</var>, <var>b</var>, <var>m</var>.', out='One integer.', lim='−10⁹ ≤ a ≤ 10⁹, 0 ≤ b ≤ 10¹⁸, 1 ≤ m ≤ 10⁹',
      hints=['Take the remainder after every multiplication: the result stays correct, and the numbers stay small. But <var>b</var> multiplications are still far too many.',
             'Squaring helps! 3¹⁶ needs only 4 steps: 3 → 3² → 3⁴ → 3⁸ → 3¹⁶. So you can halve <var>b</var> if you square <var>a</var>.',
             ('If <var>b</var> is odd, one factor is left over: put it into the result first.',
              'result = 1 % m\nwhile b > 0:\n    if b % 2 == 1:\n        result = result * a % m\n    a = ...\n    b = ...\nprint(result)')],
      code='a = int(input())\nb = int(input())\nm = int(input())\n',
      sol='''
a = int(input())
b = int(input())
m = int(input())
result = 1 % m
while b > 0:
    if b % 2 == 1:
        result = result * a % m
    a = a * a % m
    b = b // 2
print(result)
''',
      samples=['2 10 1000', '3 4 5'],
      hidden=[('7 0 10', 'no breath at all'), ('7 0 1', 'everything divides by 1'), ('5 1 3', 'one breath'), ('0 5 7', 'no flame'), ('10 9 6', 'a one with nine zeros'), ('2 1000000000000000000 1000000007', 'more breaths than anyone can count'),
              ('999999999 999999999999999999 1000000000', 'giant numbers everywhere'), ('-2 3 5', 'a negative number'),
              ('-3 4 7', 'negative, but an even number of factors'), ('-7 1 7', 'nothing is left over'), ('-5 0 3', 'negative, but no breath'),
              ('-1 999999999999999999 10', 'minus one, again and again'), ('-999999999 999999999999999999 1000000000', 'giant and negative')],
      bugs=['a=int(input())\nb=int(input())\nm=int(input())\nr=1\nwhile b>0:\n    if b%2: r=r*a%m\n    a=a*a%m; b//=2\nprint(r)', 'a=int(input())\nb=int(input())\nm=int(input())\nprint(a*b%m)',
            'a=int(input())\nb=int(input())\nm=int(input())\nprint(int(float(a)**min(b,30))%m)',
            'a=int(input())\nb=int(input())\nm=int(input())\nr=pow(abs(a),b,m)\nprint(-r if a<0 and b%2 else r)',
            'a=abs(int(input()))\nb=int(input())\nm=int(input())\nprint(pow(a,b,m))'])
def _(a, b, m):
    r = pow(a, b, m)
    if m == 1:
        return 0, 'If you divide by 1, the remainder is always 0.'
    if b == 0:
        return r, f'Without any factor the number is 1, and 1 % {m} = {r}.'
    if b == 1:
        return r, f'One factor is just {a}, and {a} % {m} = {r}.'
    if abs(a) < 2 or b < 60 and abs(a) ** b < 10 ** 18:
        x = a ** (b if abs(a) > 1 else 2 - b % 2)  # 0, 1 and −1: only odd or even matters
        return r, f'{" × ".join([str(a)] + [par(a)] * (b - 1)) if b <= 5 else f"{a} × {par(a)} × … × {par(a)}, with {b} factors,"} {"=" if b <= 5 else "is"} {x}, and {x} % {m} = {r}.'
    return r, f'Nobody can write down a number with {b} factors {a}. But with squaring, {b.bit_length()} rounds are enough, and the remainder is {r}.'


@prob('h25', 'Stairs of Stone', 'sums of neighbors',
      story='Ember builds stairs of stones. Every row has exactly 1 stone more than the row before, like 4 + 5 + 6 = 15 stones.',
      task='Read <var>n</var>. Print in how many ways <var>n</var> can be written as a sum of <b>at least two</b> numbers that follow each other. All numbers are at least 1.',
      inp='One integer <var>n</var>.', out='One integer.', lim='1 ≤ n ≤ 10¹⁰',
      hints=['For 15 there are 3 ways: 7 + 8, 4 + 5 + 6 and 1 + 2 + 3 + 4 + 5. For 8 there is none.',
             'Think about the number of rows <var>k</var>. If the first row has <var>x</var> stones, the others have <var>x</var> + 1, <var>x</var> + 2, … So the total is <var>k</var> × <var>x</var> plus 1 + 2 + … + (<var>k</var> − 1).',
             ('Take away 1, then 2, then 3, … What is left must be divisible by <var>k</var>, and bigger than 0.',
              'ways = 0\nk = 2\nrest = n - 1\nwhile rest > 0:\n    if rest % k == 0:\n        ways = ways + 1\n    rest = rest - ...\n    k = ...\nprint(ways)')],
      code=N1,
      sol='''
n = int(input())
ways = 0
k = 2
rest = n - 1
while rest > 0:
    if rest % k == 0:
        ways = ways + 1
    rest = rest - k
    k = k + 1
print(ways)
''',
      samples=['15', '8'],
      hidden=[('1', 'one stone is not a stair'), ('2', 'two stones'), ('3', 'the smallest stair'), ('9', 'two ways'), ('45', 'five ways'), ('1000', 'a thousand stones'), ('1048576', 'a power of 2 never works'), ('6469693230', 'very many ways'), ('10000000000', 'ten billion stones')],
      bugs=['n=int(input())\nw=0\nk=1\nr=n\nwhile r>0:\n    if r%k==0: w+=1\n    r-=k; k+=1\nprint(w)', 'n=int(input())\nw=0\nk=2\nr=n-1\nwhile r>=0:\n    if r%k==0: w+=1\n    r-=k; k+=1\nprint(w)',
            'n=int(input())\nw=0\nfor k in range(2,1000):\n    r=n-k*(k-1)//2\n    if r>0 and r%k==0: w+=1\nprint(w)'])
def _(n):
    ways, k, r = [], 2, n - 1
    while r > 0:
        if r % k == 0:
            ways.append((r // k, k))
        r -= k
        k += 1
    if not ways:
        return 0, f'{n} stone{"s are" if n > 1 else " is"} not enough for a stair.' if n < 3 else f'No stair has exactly {n} stones: it does not work with 2 rows, not with 3, and not with more.'
    show = [' + '.join(str(x + i) for i in range(k)) if k <= 5 else f'{x} + {x + 1} + … + {x + k - 1}' for x, k in ways[:4]]
    return len(ways), f'{n} = {" = ".join(show)}{" and so on" if len(ways) > 4 else ""}: {pl(len(ways), "way")}.'


@prob('h26', 'The Prime Code', 'boss · primes with powers', boss=True,
      story='Boss level! An iron door blocks the way out of the volcano, and a big number glows on it. Only its prime code opens the door.',
      task='Read <var>n</var>. Split it into prime numbers, from the smallest to the biggest, and print them with <b> * </b> between them. A prime that comes several times is written only once, '
           'with <b>^</b> and the number of times: 360 = 2 × 2 × 2 × 3 × 3 × 5 becomes <code>2^3 * 3^2 * 5</code>.',
      inp='One integer <var>n</var>.', out='The prime code, with a space before and after each *.', lim='2 ≤ n ≤ 10¹¹',
      hints=['Start with Prime Pieces. But instead of printing a prime right away, count how often it divides the number.',
             'Collect the parts of the code in a list of texts. At the end, <code>" * ".join(parts)</code> puts them together, with no * too many.',
             ('A power of 1 is not written. And don’t forget the rest at the end!',
              'parts = []\nd = 2\nwhile d * d <= n:\n    power = 0\n    while n % d == 0:\n        n = n // d\n        power = ...\n    if power == 1:\n        parts.append(str(d))\n    elif power > 1:\n        parts.append(str(d) + "^" + ...)\n    d = d + 1\nif n > 1:\n    ...\nprint(" * ".join(parts))')],
      code=N1,
      sol='''
n = int(input())
parts = []
d = 2
while d * d <= n:
    power = 0
    while n % d == 0:
        n = n // d
        power = power + 1
    if power == 1:
        parts.append(str(d))
    elif power > 1:
        parts.append(str(d) + "^" + str(power))
    d = d + 1
if n > 1:
    parts.append(str(n))
print(" * ".join(parts))
''',
      samples=['360', '97'],
      hidden=[('2', 'the smallest number'), ('4', 'only one power'), ('2310', 'no powers at all'), ('1024', 'ten times the 2'), ('18', 'the power comes at the end'), ('50', 'the bigger prime comes twice'), ('99996985729', 'the square of a big prime'), ('99999999977', 'a giant prime number'),
              ('100000000000', 'a hundred billion')],
      bugs=['n=int(input())\nps=[]\nd=2\nwhile d*d<=n:\n    c=0\n    while n%d==0: n//=d; c+=1\n    if c: ps.append(f"{d}^{c}")\n    d+=1\nif n>1: ps.append(str(n))\nprint(" * ".join(ps))',
            'n=int(input())\nps=[]\nd=2\nwhile d*d<=n:\n    while n%d==0: n//=d; ps.append(str(d))\n    d+=1\nif n>1: ps.append(str(n))\nprint(" * ".join(ps))',
            'n=int(input())\nps=[]\nd=2\nwhile d*d<=n:\n    c=0\n    while n%d==0: n//=d; c+=1\n    if c: ps.append(f"{d}^{c}" if c>1 else str(d))\n    d+=1\nprint(" * ".join(ps))'])
def _(n):
    f = factors(n)
    ps = sorted(set(f))
    code = ' * '.join(f'{p}^{f.count(p)}' if f.count(p) > 1 else str(p) for p in ps)
    if len(f) == 1:
        return code, f'{n} is a prime number, so it is its own code.'
    many = [p for p in ps if f.count(p) > 1]
    text = f'{n} = {" × ".join(map(str, f[:9]))}{" × …" if len(f) > 9 else ""}.'
    if not many:
        return code, f'{text} Every prime comes only once.'
    return code, text + ' ' + ', '.join(f'{"The" if i == 0 else "the"} {p} comes {"twice" if f.count(p) == 2 else f"{f.count(p)} times"}' for i, p in enumerate(many)) + '.'
