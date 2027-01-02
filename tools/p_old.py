# Generates expected outputs for every level by running reference solutions in real CPython.
# Also checks that typical buggy solutions fail at least one test (so edge cases are covered).
import io, sys, json, contextlib

L = {}
def lvl(i, sol, samples, hidden, bugs=()):
    L[i] = dict(sol=sol.strip('\n') + '\n', samples=samples, hidden=hidden, bugs=bugs)

lvl(1, '''
n = int(input())
if n > 0:
    print("POSITIVE")
elif n < 0:
    print("NEGATIVE")
else:
    print("ZERO")
''', ['5', '-3'], [('0', 'zero'), ('1', 'smallest positive'), ('-1', 'minus one'), ('1000000000', 'biggest number'),
     ('-1000000000', 'smallest number'), ('42', 'ordinary number')],
    ['n=int(input())\nprint("POSITIVE" if n > 0 else "NEGATIVE")'])

lvl(2, '''
n = int(input())
if n % 2 == 0:
    print("EVEN")
else:
    print("ODD")
''', ['4', '7'], [('0', 'zero is even'), ('-7', 'negative odd'), ('-4', 'negative even'),
     ('1000000000000000000', 'huge even'), ('999999999999999999', 'huge odd'), ('1', 'one'), ('-1', 'minus one')])

lvl(3, '''
a = int(input())
b = int(input())
if a % b == 0:
    print("YES")
else:
    print("NO")
''', ['12 4', '7 3'], [('0 5', 'zero divided by something'), ('3 7', 'a smaller than b'), ('9 -3', 'negative divisor'),
     ('-9 3', 'negative number'), ('-10 -5', 'both negative'), ('5 5', 'equal numbers'), ('1000000000 1', 'divide by one'),
     ('1000000000 -1000000000', 'giant numbers'), ('999999999 1000000000', 'almost'), ('-7 2', 'negative odd'),
     ('17 1000000000', 'small by big')],
    ['a=int(input())\nb=int(input())\nprint("YES" if b % a == 0 else "NO")'])

lvl(4, '''
s = int(input())
if s >= 90:
    print("A")
elif s >= 80:
    print("B")
elif s >= 65:
    print("C")
elif s >= 50:
    print("D")
else:
    print("F")
''', ['95', '72'], [('100', 'perfect score'), ('90', 'exactly 90'), ('89', 'just below 90'), ('80', 'exactly 80'),
     ('79', 'just below 80'), ('65', 'exactly 65'), ('64', 'just below 65'), ('50', 'exactly 50'),
     ('49', 'just below 50'), ('0', 'zero'), ('-5', 'a negative score'), ('-95', '95 points below zero')],
    ['s=int(input())\nif s > 90: print("A")\nelif s > 80: print("B")\nelif s > 65: print("C")\nelif s > 50: print("D")\nelse: print("F")',
     's=abs(int(input()))\nif s >= 90: print("A")\nelif s >= 80: print("B")\nelif s >= 65: print("C")\nelif s >= 50: print("D")\nelse: print("F")'])

lvl(5, '''
n = int(input())
print(abs(n) % 10)
''', ['1234', '-56'], [('0', 'zero'), ('-10', 'negative multiple of 10'), ('-7', 'negative single digit'),
     ('7', 'single digit'), ('1000000000000000000', 'huge'), ('-987654321', 'big negative'),
     ('987654321', 'big positive'), ('-1000000000000000000', 'huge negative'), ('20', 'ends with 0')],
    ['print(int(input()) % 10)'])

lvl(6, '''
n = int(input())
if n % 15 == 0:
    print("FizzBuzz")
elif n % 3 == 0:
    print("Fizz")
elif n % 5 == 0:
    print("Buzz")
else:
    print(n)
''', ['9', '15'], [('10', 'Buzz'), ('7', 'neither'), ('0', 'zero'), ('-15', 'negative FizzBuzz'),
     ('-9', 'negative Fizz'), ('-10', 'negative Buzz'), ('-7', 'negative, neither'), ('1', 'one'), ('3', 'three'),
     ('5', 'five'), ('1000000000', 'big Buzz'), ('999999999', 'big Fizz'), ('999999990', 'big FizzBuzz')],
    ['n=int(input())\nif n%3==0: print("Fizz")\nelif n%5==0: print("Buzz")\nelif n%15==0: print("FizzBuzz")\nelse: print(n)'])

lvl(7, '''
y = int(input())
if (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:
    print("YES")
else:
    print("NO")
''', ['2024', '2023'], [('1900', 'century year'), ('2000', 'divisible by 400'), ('2100', 'another century'),
     ('2400', 'divisible by 400 again'), ('4', 'tiny year'), ('1', 'year 1'), ('100', 'year 100'), ('400', 'year 400'),
     ('1000000000', 'huge year'), ('999999996', 'huge leap year'), ('2019', 'odd year'), ('1996', 'normal leap year'), ('0', 'year 0'),
                        ('-4', 'a negative leap year'), ('-1', 'the year before year 0'), ('-100', 'a negative century'),
                        ('-400', 'negative, divisible by 400')],
    ['y=int(input())\nprint("YES" if y % 4 == 0 else "NO")',
     'y=int(input())\nprint("YES" if y % 4 == 0 and y % 100 != 0 else "NO")',
     'y=int(input())\nprint("YES" if y > 0 and (y % 4 == 0 and y % 100 != 0 or y % 400 == 0) else "NO")'])

lvl(8, '''
n = int(input())
k = int(input())
if n % k == 0:
    print(n // k)
else:
    print(n // k + 1)
''', ['10 3', '12 4'], [('0 5', 'no travelers'), ('5 5', 'exactly full'), ('6 5', 'one extra traveler'),
     ('3 10', 'fewer than one camel'), ('7 1', 'one per camel'), ('1000000000 1', 'huge crowd, one each'),
     ('1000000000 1000000000', 'one giant camel'), ('999999999 1000000000', 'almost full'),
     ('1000000000 3', 'big with leftovers'), ('1 1', 'one and one')],
    ['n=int(input())\nk=int(input())\nprint(n // k + 1)', 'n=int(input())\nk=int(input())\nprint(n // k)'])

lvl(9, '''
n = int(input())
k = int(input())
if n % k == 0:
    print(n)
else:
    print(n + k - n % k)
''', ['17 5', '20 5'], [('0 7', 'n is zero'), ('1 7', 'n is one'), ('7 7', 'already a multiple'), ('8 7', 'just past'),
     ('13 1', 'k is one'), ('1000000000 7', 'big'), ('999999999 1000000000', 'huge k'),
     ('1000000000 1000000000', 'equal'), ('5 10', 'n smaller than k'), ('123456789 1000', 'round up'),
     ('1 1000000000', 'far from the next multiple'), ('-17 5', 'on the negative side'), ('-20 5', 'negative, already a multiple'),
                        ('-3 7', 'the next oasis is at 0'), ('-1000000000 999999999', 'far on the negative side')],
    ['n=int(input())\nk=int(input())\nprint((n // k + 1) * k)', 'n=int(input())\nk=int(input())\nr=abs(n)%k\nprint(n if r==0 else n+k-r)',
     'n=int(input())\nk=int(input())\nprint(int((n+k-1)/k)*k)'])

lvl(10, '''
n = int(input())
a = int(input())
b = int(input())
if n % a == 0 and n % b == 0:
    print("BOTH")
elif n % a == 0:
    print("FIRST")
elif n % b == 0:
    print("SECOND")
else:
    print("NONE")
''', ['12 3 4', '9 3 4'], [('8 3 4', 'second only'), ('7 3 4', 'none'), ('0 7 9', 'zero'),
     ('-12 3 4', 'negative, both'), ('-9 3 4', 'negative, first'), ('10 5 5', 'a equals b'),
     ('11 5 5', 'a equals b, none'), ('5 1 2', 'a is one'), ('6 2 1', 'b is one'),
     ('1000000000 1000000000 7', 'big, first'), ('7 1000000000 7', 'second only')],
    ['n=int(input())\na=int(input())\nb=int(input())\nif n%a==0: print("FIRST")\nelif n%b==0: print("SECOND")\nelif n%a==0 and n%b==0: print("BOTH")\nelse: print("NONE")'])

lvl(11, '''
d = int(input())
days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
print(days[(d - 1) % 7])
''', ['1', '10'], [('2', 'day two'), ('4', 'day four'), ('5', 'day five'), ('6', 'day six'), ('7', 'day seven'),
     ('8', 'next week'), ('14', 'second week'), ('365', 'end of the year'), ('1000000000', 'huge day'), ('3', 'day three'),
                   ('0', 'the day before day 1'), ('-1', 'two days before day 1'), ('-6', 'one week before day 1'),
                   ('-1000000000', 'a huge step back')],
    ['d=int(input())\ndays=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]\nprint(days[d % 7])',
     'd=int(input())\ndays=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]\nprint(days[abs(d - 1) % 7])'])

lvl(12, '''
m = int(input()) % 1440
h = m // 60
mm = m % 60
print(f"{h:02d}:{mm:02d}")
''', ['754', '65'], [('0', 'midnight'), ('5', 'single-digit minutes'), ('59', 'end of the first hour'),
     ('60', 'exactly one hour'), ('600', 'ten o\'clock'), ('1439', 'last minute of the day'), ('1440', 'next midnight'),
     ('1441', 'just after midnight'), ('3000', 'second day'), ('1000000000', 'huge'), ('719', 'just before noon'),
                     ('-1', 'one minute before midnight'), ('-60', 'one hour before midnight'), ('-1440', 'one day earlier'),
                     ('-1000000000', 'huge and negative')],
    ['m=int(input())%1440\nprint(str(m//60)+":"+str(m%60))', 'm=int(input())\nprint(f"{m//60:02d}:{m%60:02d}")',
     'm=int(input())\nh=int(m/60)%24\nprint(f"{h:02d}:{m%60:02d}")', 'm=abs(int(input()))%1440\nprint(f"{m//60:02d}:{m%60:02d}")'])

lvl(13, '''
a = int(input())
b = int(input())
c = int(input())
if b - a == c - b:
    print("YES")
else:
    print("NO")
''', ['1 3 5', '1 2 4'], [('5 3 1', 'going down'), ('7 7 7', 'all equal'), ('1 3 2', 'mixed order'),
     ('-1 -3 -5', 'negatives'), ('0 0 1', 'almost'), ('-1000000000 0 1000000000', 'giant'),
     ('1000000000 0 -1000000000', 'giant going down'), ('2 4 6', 'even numbers'), ('0 5 10', 'from zero'),
     ('3 3 4', 'two equal'), ('-5 0 4', 'almost an AP')],
    ['a=int(input())\nb=int(input())\nc=int(input())\nprint("YES" if a < b < c and b-a == c-b else "NO")'])

lvl(14, '''
a1 = int(input())
d = int(input())
n = int(input())
print(a1 + (n - 1) * d)
''', ['2 3 4', '10 -2 3'], [('5 7 1', 'first stone'), ('8 0 1000', 'step is zero'), ('-3 -3 5', 'negative step'),
     ('1000000000 1000000000 1000000000', 'giant numbers'), ('-1000000000 -1000000000 1000000000', 'giant negative'),
     ('0 1 1000000000', 'counting up'), ('7 -1000000000 2', 'big step down'), ('1 1 1', 'tiny'), ('-5 2 3', 'negative start')],
    ['a=int(input())\nd=int(input())\nn=int(input())\nprint(a + n * d)'])

lvl(15, '''
a = int(input())
c = int(input())
if (a + c) % 2 == 0:
    print((a + c) // 2)
else:
    print("NO")
''', ['1 5', '1 4'], [('-3 3', 'zero in the middle'), ('-3 -7', 'negatives'), ('-4 -7', 'odd negative sum'),
     ('0 0', 'zeros'), ('7 7', 'equal'), ('1000000000 1000000000', 'giant equal'), ('-1000000000 1000000000', 'giant opposites'),
     ('2 -3', 'mixed signs, odd'), ('10 2', 'going down'), ('-1 0', 'odd sum'), ('999999999 1000000000', 'big odd sum')],
    ['a=int(input())\nc=int(input())\nprint((a + c) / 2 if (a + c) % 2 == 0 else "NO")'])

lvl(16, '''
a = int(input())
b = int(input())
c = int(input())
if 2 * a == b + c or 2 * b == a + c or 2 * c == a + b:
    print("YES")
else:
    print("NO")
''', ['5 1 3', '1 2 4'], [('1 3 2', 'middle at the end'), ('2 6 4', 'even numbers'), ('4 1 7', 'middle first'),
     ('7 7 7', 'all equal'), ('1 1 2', 'two equal'), ('2 1 1', 'two equal again'), ('-1 -5 -3', 'negatives'),
     ('10 -10 0', 'zero in the middle'), ('0 0 0', 'zeros'), ('1000000000 -1000000000 0', 'giant'),
     ('7 7 8', 'almost'), ('1 2 3', 'already sorted'), ('-3 9 3', 'mixed signs')],
    ['a=int(input())\nb=int(input())\nc=int(input())\nprint("YES" if 2*b == a + c else "NO")'])

lvl(17, '''
a1 = int(input())
d = int(input())
x = int(input())
if d == 0:
    if x == a1:
        print("YES 1")
    else:
        print("NO")
else:
    diff = x - a1
    if diff % d == 0 and diff // d >= 0:
        print("YES", diff // d + 1)
    else:
        print("NO")
''', ['2 3 11', '2 3 12'], [('2 3 2', 'x is the first stone'), ('2 3 -1', 'x is before the start'),
     ('10 -2 4', 'path going down'), ('10 -2 12', 'behind a downward path'), ('10 -2 -100', 'far down'),
     ('5 0 5', 'step zero, same number'), ('5 0 6', 'step zero, different number'), ('-5 5 0', 'negative start'),
     ('0 7 -7', 'behind the start'), ('1 1 1000000000', 'very far away'), ('-1000000000 1000000000 1000000000', 'giant step'),
     ('1000000000 -1000000000 -1000000000', 'giant step down'), ('3 5 4', 'between two stones')],
    ['a=int(input())\nd=int(input())\nx=int(input())\nif (x-a) % d == 0: print("YES", (x-a)//d + 1)\nelse: print("NO")',
     'a=int(input())\nd=int(input())\nx=int(input())\nif d == 0:\n    print("YES 1" if x == a else "NO")\nelif (x-a) % d == 0: print("YES", (x-a)//d + 1)\nelse: print("NO")'])

lvl(18, '''
a1 = int(input())
d = int(input())
n = int(input())
print(n * (2 * a1 + (n - 1) * d) // 2)
''', ['1 1 100', '2 3 4'], [('7 2 1', 'only one stone'), ('5 0 7', 'step zero'), ('10 -3 5', 'going down'),
     ('1000000000 1000000000 1000000000', 'gigantic'), ('-1000000000 -1000000000 1000000000', 'gigantic negative'),
     ('1 1 1000000000', 'one to a billion'), ('0 0 1000000000', 'all zeros'), ('1000000000 -1 1000000000', 'slowly down'),
     ('-5 2 6', 'crossing zero'), ('3 -1000000000 999999999', 'big steps down')],
    ['a=int(input())\nd=int(input())\nn=int(input())\nprint(int(n * (2 * a + (n - 1) * d) / 2))'])

lvl(19, '''
a = int(input())
b = int(input())
c = int(input())
if b != 0 and b * b == a * c:
    print("YES")
else:
    print("NO")
''', ['1 2 4', '2 4 6'], [('4 2 1', 'going down'), ('4 6 9', 'ratio is a fraction'), ('2 3 5', 'tricky almost'),
     ('1 -2 4', 'negative ratio'), ('-1 2 -4', 'negative start'), ('1 2 -4', 'sign trouble'), ('3 3 3', 'all equal'),
     ('5 5 6', 'almost equal'), ('1000000000 1000000000 1000000000', 'giant equal'), ('1 1000 1000000', 'big ratio'),
     ('1 1000 999999', 'almost big ratio'), ('-2 -4 -8', 'all negative'), ('9 6 4', 'fraction going down'),
     ('-3 3 -3', 'flip flop'), ('0 0 5', 'zeros first'), ('0 0 0', 'all zeros'), ('-3 0 0', 'zeros at the end'), ('0 3 9', 'zero at the start')],
    ['a=int(input())\nb=int(input())\nc=int(input())\nprint("YES" if b // a == c // b else "NO")',
     'a=int(input())\nb=int(input())\nc=int(input())\nprint("YES" if b*b==a*c else "NO")'])

lvl(20, '''
a1 = int(input())
q = int(input())
n = int(input())
print(a1 * q ** (n - 1))
''', ['3 2 5', '5 -1 4'], [('7 0 1', 'ratio zero, first term'), ('7 0 2', 'ratio zero'), ('9 1 30', 'ratio one'),
     ('2 -2 5', 'negative ratio'), ('-3 -3 4', 'all negative'), ('100 100 30', 'gigantic'),
     ('-100 -100 30', 'gigantic negative'), ('0 5 10', 'starts at zero'), ('1 10 19', 'ten to the 18th'),
     ('-1 2 30', 'negative big power'), ('4 -1 1', 'first term again')],
    ['a=int(input())\nq=int(input())\nn=int(input())\nprint(a * q ** n)'])

lvl(21, '''
a1 = int(input())
q = int(input())
n = int(input())
if q == 1:
    print(a1 * n)
else:
    print(a1 * (q ** n - 1) // (q - 1))
''', ['5 2 3', '3 1 4'], [('4 0 5', 'ratio zero'), ('6 -1 4', 'ratio -1, even count'), ('6 -1 5', 'ratio -1, odd count'),
     ('9 5 1', 'one term'), ('0 7 10', 'starts at zero'), ('3 -2 4', 'negative ratio'), ('100 20 30', 'gigantic'),
     ('-100 -20 29', 'gigantic, negative ratio'), ('-7 1 30', 'ratio one, negative'), ('1 2 30', 'powers of two'),
     ('2 10 18', 'all twos')],
    ['a=int(input())\nq=int(input())\nn=int(input())\nprint(a * (q ** n - 1) // (q - 1))',
     'a=int(input())\nq=int(input())\nn=int(input())\nprint(a * n if q == 1 else int(a * (q ** n - 1) / (q - 1)))'])

lvl(22, '''
a = int(input())
b = int(input())
c = int(input())
ap = b - a == c - b
gp = b != 0 and b * b == a * c
if ap and gp:
    print("BOTH")
elif ap:
    print("AP")
elif gp:
    print("GP")
else:
    print("NONE")
''', ['1 2 3', '1 2 4'], [('2 2 2', 'constant'), ('-3 -3 -3', 'negative constant'), ('1 2 5', 'neither'),
     ('4 6 9', 'fraction ratio'), ('9 6 3', 'AP going down'), ('2 -2 2', 'flip flop'), ('-1 1 3', 'AP through zero'),
     ('1 3 9', 'GP times 3'), ('5 5 6', 'almost constant'), ('1000000 1000000 1000000', 'giant constant'),
     ('4 2 1', 'GP halving'), ('1 -1 -3', 'AP going down'), ('2 3 5', 'tricky neither'), ('0 0 0', 'all zeros'), ('-2 0 2', 'zero in the middle'),
                          ('0 0 -5', 'zeros first'), ('4 0 0', 'zeros at the end')],
    ['a=int(input())\nb=int(input())\nc=int(input())\nif b-a == c-b: print("AP")\nelif b*b == a*c: print("GP")\nelse: print("NONE")',
     'a=int(input())\nb=int(input())\nc=int(input())\nap=b-a==c-b\ngp=b*b==a*c\nprint("BOTH" if ap and gp else "AP" if ap else "GP" if gp else "NONE")'])

lvl(23, '''
import math
a = int(input())
c = int(input())
p = a * c
if p <= 0:
    print("NO")
else:
    b = math.isqrt(p)
    if b * b == p:
        print(b)
    else:
        print("NO")
''', ['2 8', '2 3'], [('1 1', 'ones'), ('1 4', 'perfect square'), ('4 1', 'reversed'), ('3 12', 'product is a square'),
     ('1000000 1000000', 'giant equal'), ('999999 1000000', 'giant almost'), ('7 7', 'equal'), ('1 2', 'small no'),
     ('12 27', 'mean 18'), ('5 20', 'mean 10'), ('999983 999983', 'big twins'), ('1 999999', 'almost a square'),
     ('2 18', 'mean 6'), ('-2 -8', 'two negative ends'), ('-2 8', 'different signs'), ('9 -4', 'different signs again'), ('0 5', 'one end is 0'),
                      ('0 0', 'both ends are 0'), ('-3 -5', 'negative, no square')],
    ['a=int(input())\nc=int(input())\nprint(int((a*c) ** 0.5))',
     'import math\na=int(input())\nc=int(input())\nb=math.isqrt(abs(a*c))\nprint(b if b*b==abs(a*c) else "NO")',
     'import math\na=int(input())\nc=int(input())\nif a*c<0: print("NO")\nelse:\n    b=math.isqrt(a*c)\n    print(b if b*b==a*c else "NO")'])

lvl(24, '''
a = int(input())
d = int(input())
b = int(input())
q = int(input())
n = int(input())
A = a + (n - 1) * d
B = b * q ** (n - 1)
if A > B:
    print("A")
elif B > A:
    print("B")
else:
    print("TIE")
''', ['5 3 1 2 4', '1 1 1 2 3'], [('5 3 1 2 1', 'first day'), ('1 1 1 2 2', 'tie'), ('10 0 10 1 50', 'nothing changes'),
     ('7 3 2 2 4', 'tie later'), ('1000000000 1000000000 1 10 10', 'A leads on day 10'),
     ('1000000000 1000000000 1 10 11', 'A still leads'), ('1000000000 1000000000 1 10 12', 'B overtakes'),
     ('1 0 1 10 60', 'gigantic B'), ('1000000000 1000000000 1000000000 1 60', 'B is stuck'), ('3 2 1 3 3', 'B wins'),
     ('100 50 100 1 1', 'equal start'), ('2 1 1 2 3', 'tie on day 3'), ('10 -2 1 2 4', 'Plan A loses coins'),
                                  ('-5 2 -1 3 3', 'both start with a debt'), ('0 0 0 5 10', 'no coins at all'), ('-4 1 6 0 5', 'a tie at 0'),
                                  ('7 1 9 0 1', 'times 0, but not yet on day 1')],
    ['a=int(input())\nd=int(input())\nb=int(input())\nq=int(input())\nn=int(input())\nA=a+n*d\nB=b*q**n\nprint("A" if A>B else "B" if B>A else "TIE")',
     'a=int(input())\nd=int(input())\nb=int(input())\nq=int(input())\nn=int(input())\nA=abs(a+(n-1)*d)\nB=abs(b*q**(n-1))\nprint("A" if A>B else "B" if B>A else "TIE")'])

lvl(25, '''
n = int(input())
m = abs(n)
s = m // 100 + m // 10 % 10 + m % 10
if s != 0 and n % s == 0:
    print("YES")
else:
    print("NO")
''', ['18', '19'], [('1', 'single digit'), ('9', 'nine'), ('10', 'ten'), ('11', 'eleven'), ('100', 'one hundred'),
     ('999', 'biggest'), ('998', 'almost biggest'), ('111', 'all ones'), ('201', 'two-oh-one'), ('202', 'two-oh-two'),
     ('12', 'twelve'), ('13', 'thirteen'), ('550', 'digit sum 10'), ('777', 'sevens'), ('0', 'nothing divides by 0'), ('-18', 'a negative number'),
                    ('-19', 'negative, not divisible'), ('-7', 'one digit and a minus'), ('-999', 'the smallest')],
    ['n=int(input())\ns=n//10+n%10\nprint("YES" if n % s == 0 else "NO")',
     'n=int(input())\ns=n//100+n//10%10+n%10\nprint("YES" if s!=0 and n%s==0 else "NO")',
     'n=int(input())\ns=sum(int(c) for c in str(abs(n)))\nprint("YES" if s==0 or n%s==0 else "NO")'])

lvl(26, '''
L = int(input())
R = int(input())
k = int(input())
print(R // k - (L - 1) // k)
''', ['1 10 3', '6 12 3'], [('3 3 3', 'single number, a multiple'), ('4 5 3', 'no multiples'), ('1 1 1', 'tiny'),
     ('7 11 3', 'one inside'), ('1 1000000000000000000 1', 'everything counts'), ('1 1000000000000000000 2', 'half of everything'),
     ('1000000000000000000 1000000000000000000 1000000000000000000', 'giant single'),
     ('999999999999999999 1000000000000000000 1000000000000000000', 'only the end'), ('5 9 10', 'none, k is big'),
     ('10 10 5', 'L is a multiple'), ('11 14 5', 'in a gap'), ('123456789 987654321 1000', 'medium range'),
     ('1 999999999999999999 1000000000000000000', 'k bigger than R'), ('-10 10 3', 'on both sides of 0'), ('-7 -5 2', 'all negative'),
                            ('-5 -1 6', 'negative, none inside'), ('0 0 5', 'zero is a multiple'), ('-9 0 3', 'up to 0'),
                            ('-1000000000000000000 1000000000000000000 7', 'the whole staircase')],
    ['L=int(input())\nR=int(input())\nk=int(input())\nprint((R - L) // k + 1)',
     'L=int(input())\nR=int(input())\nk=int(input())\nprint(R // k - L // k)',
     'L=int(input())\nR=int(input())\nk=int(input())\nt=lambda a: a//k if a>=0 else -(-a//k)\nprint(t(R)-t(L-1))'])

lvl(27, '''
n = int(input())
k = int(input())
t = n * (n + 1) // 2
if t % k == 0:
    print("YES", t // k)
else:
    print("NO", t % k)
''', ['4 5', '4 3'], [('1 1', 'tiny'), ('3 7', 'more pirates than coins'), ('1000000000 1', 'one pirate, giant pile'),
     ('1000000000 1000000000', 'giant'), ('1000000000 7', 'big leftover'), ('2 3', 'exact'), ('100 101', 'one hundred rows'),
     ('99 2', 'even split'), ('5 1000000000', 'tiny pile, many pirates'), ('999999999 1000000000', 'almost giant'),
     ('6 7', '21 coins'), ('999999998 1000000000', 'tricky giant'), ('999999997 3', 'odd giant'), ('0 5', 'no coins at all')],
    ['n=int(input())\nk=int(input())\nt=n*(n+1)/2\nprint("YES", int(t//k)) if t % k == 0 else print("NO", int(t % k))',
     'n=int(input())\nk=int(input())\nt=n*(n+1)//2\nif t and t%k==0: print("YES", t//k)\nelse: print("NO", t%k)'])

lvl(28, '''
a = int(input())
d = int(input())
b = int(input())
e = int(input())
if d == e:
    if a == b:
        print(0)
    else:
        print("NEVER")
else:
    gap = b - a
    speed = d - e
    if gap % speed == 0 and gap // speed >= 0:
        print(gap // speed)
    else:
        print("NEVER")
''', ['0 2 10 1', '0 1 10 2'], [('5 3 5 3', 'same start, same speed'), ('5 3 6 3', 'same speed, different start'),
     ('0 3 10 1', 'meet at 5'), ('0 3 9 1', 'never exactly'), ('10 -2 0 3', 'moving toward each other'),
     ('-5 1 5 -1', 'meet in the middle'), ('7 0 7 5', 'together at the start'), ('7 0 12 -5', 'B walks to A'),
     ('1000000000 -1000000000 -1000000000 1000000000', 'giant speeds'), ('0 1000000000 1 0', 'jumps over'),
     ('0 1 1000000000 0', 'a long chase'), ('3 2 1 2', 'parallel'), ('-1000000000 1 1000000000 -1', 'long walk')],
    ['a=int(input())\nd=int(input())\nb=int(input())\ne=int(input())\nif (b-a) % (d-e) == 0: print((b-a)//(d-e))\nelse: print("NEVER")',
     'a=int(input())\nd=int(input())\nb=int(input())\ne=int(input())\nif d == e: print(0 if a == b else "NEVER")\nelif (b-a) % (d-e) == 0: print((b-a)//(d-e))\nelse: print("NEVER")'])

lvl(29, '''
n = int(input())
if (n >= 0 and n % 3 == 0) or (n >= 5 and (n - 5) % 3 == 0) or (n >= 10 and (n - 10) % 3 == 0):
    print("YES")
else:
    print("NO")
''', ['8', '7'], [('0', 'no toys'), ('1', 'one toy'), ('2', 'two toys'), ('3', 'one box of 3'), ('4', 'four toys'),
     ('5', 'one box of 5'), ('6', 'two boxes of 3'), ('9', 'nine'), ('10', 'two boxes of 5'), ('11', 'eleven'),
     ('13', 'thirteen'), ('1000000000000000000', 'huge'), ('999999999999999999', 'huge minus one'), ('14', 'fourteen'),
                  ('-3', 'divisible by 3, but negative'), ('-5', 'minus five'), ('-8', 'minus eight'), ('-1000000000000000000', 'huge and negative')],
    ['n=int(input())\nprint("YES" if n % 3 == 0 or n % 5 == 0 else "NO")',
     'n=int(input())\nprint("YES" if n % 3 == 0 or n % 5 == 0 or n % 8 == 0 else "NO")', 'n=int(input())\nprint("NO" if n in (1,2,4,7) else "YES")',
     'n=int(input())\nprint("YES" if n%3==0 or n>=5 and (n-5)%3==0 or n>=10 and (n-10)%3==0 else "NO")'])

lvl(30, '''
a = int(input())
b = int(input())
c = int(input())
d = int(input())
ap = b - a == c - b == d - c
if a == 0:
    gp = b == 0 and c == 0 and d == 0
else:
    gp = a * c == b * b and a * a * d == b * b * b
if ap and gp:
    print("BOTH")
elif ap:
    print("AP")
elif gp:
    print("GP")
else:
    print("NONE")
''', ['2 4 6 8', '3 6 12 24'], [('0 0 0 0', 'all zeros'), ('5 5 5 5', 'constant'), ('8 4 2 1', 'halving'),
     ('1 -2 4 -8', 'flip flop'), ('5 0 0 0', 'ratio zero'), ('0 0 0 5', 'late surprise'), ('0 5 10 15', 'AP from zero'),
     ('1 2 4 7', 'neither'), ('8 12 18 27', 'fraction ratio'), ('27 18 12 8', 'fraction ratio going down'),
     ('5 0 0 7', 'zeros then seven'), ('4 2 0 -2', 'AP through zero'), ('1 1 1 2', 'almost constant'),
     ('1 -1 1 -1', 'alternating'), ('-3 -3 -3 -3', 'negative constant'), ('1000000 1000000 1000000 1000000', 'giant constant'),
     ('1 100 10000 1000000', 'GP times 100'), ('0 1 2 3', 'counting'), ('2 4 8 14', 'starts like a GP'), ('0 0 5 10', 'zeros then AP'),
     ('0 0 0 -5', 'zeros, then a negative number'), ('-2 -6 -18 -54', 'negative GP')],
    ['a=int(input())\nb=int(input())\nc=int(input())\nd=int(input())\nap=b-a==c-b==d-c\ngp=b*b==a*c and c*c==b*d\nprint("BOTH" if ap and gp else "AP" if ap else "GP" if gp else "NONE")'])
