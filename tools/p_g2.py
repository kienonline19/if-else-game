# World 7, Windmill Valley: number systems, repeated steps and clever shortcuts (levels g14-g26)
from core import prob, pl, plus, seq, chain
from p_g import N1, digits


@prob('g14', 'Lantern Code', 'binary numbers',
      story='At night the mill sends numbers down the valley with a row of lanterns. A lantern that is on means 1, and a dark one means 0.',
      task='The lanterns are worth 1, 2, 4, 8, 16 and so on, from right to left. Those that are on add up to the number. Read <var>n</var>, and print it as a row of 1s and 0s: '
           'its <b>binary number</b>. The row starts with a lantern that is on. Only for 0 it is a single dark one. '
           'A negative number gets a minus sign in front: −5 is −101.',
      inp='One integer <var>n</var>.', out='The binary number.', lim='−10¹⁸ ≤ n ≤ 10¹⁸',
      hints=['5 = 4 + 1, so the lanterns show 101. The last lantern is on only if the number is odd: that is <code>n % 2</code>.',
             'Then <code>n // 2</code> takes this last lantern away. Repeat both until the number is 0.',
             'A negative number would never get to 0, because <code>-1 // 2</code> is -1 again. So work with <code>rest = abs(n)</code>, and put the minus sign in front at the end.',
             ('The digits come from right to left, so put each new digit <b>in front of</b> the text.',
              'rest = abs(n)\ntext = ""\nwhile rest > 0:\n    text = str(rest % 2) + ...\n    rest = ...\nif text == "":\n    text = "0"\nif n < 0:\n    text = ...\nprint(text)')],
      code=N1,
      sol='''
n = int(input())
rest = abs(n)
text = ""
while rest > 0:
    text = str(rest % 2) + text
    rest = rest // 2
if text == "":
    text = "0"
if n < 0:
    text = "-" + text
print(text)
''',
      samples=['5', '8'],
      hidden=[('0', 'one dark lantern'), ('1', 'one bright lantern'), ('2', 'two lanterns'), ('255', 'eight bright lanterns'), ('1024', 'only the first one is on'), ('1000000', 'a million'),
              ('1000000000000000000', 'sixty lanterns'), ('-5', 'a negative number'), ('-1', 'minus one'),
              ('-8', 'negative, only the first one is on'), ('-1000000000000000000', 'the smallest number')],
      bugs=['n=int(input())\nt=""\nwhile n>0:\n    t=t+str(n%2); n//=2\nprint(t or "0")', 'n=int(input())\nt=""\nwhile n>0:\n    t=str(n%2)+t; n//=2\nprint(t)',
            'n=int(input())\nt=""\nwhile n>1:\n    t=str(n%2)+t; n//=2\nprint(t or "0")', 'n=int(input())\nprint(bin(n)[2:])',
            'n=abs(int(input()))\nprint(bin(n)[2:])'])
def _(n):
    if n == 0:
        return '0', 'No lantern is on, so one dark lantern shows the 0.'
    m = abs(n)
    on = [1 << i for i in range(m.bit_length() - 1, -1, -1) if m >> i & 1]
    end = ' The minus sign goes in front.' if n < 0 else ''
    if len(on) == 1:
        return bin(n).replace('0b', ''), f'{m} is the value of a single lantern, so only the first one is on.{end}'
    return bin(n).replace('0b', ''), f'{m} = {plus(on)}. These lanterns are on, and all others are dark.{end}'


@prob('g15', 'Read the Lanterns', 'from binary to decimal',
      story='A message from the next valley! A long row of lanterns shines through the dark. Which number is it?',
      task='Read a row of lanterns, written with the digits 1 (on) and 0 (off). From right to left they are worth 1, 2, 4, 8, 16 and so on. Print the number they show: the sum of all lanterns that are on. '
           'A minus sign in front makes the number negative: −101 is −5.',
      inp='One number that has only the digits 0 and 1, maybe with a minus sign.', out='One integer.', lim='1 to 60 digits',
      hints=['Even here, <code>n % 10</code> is the last digit: 1 or 0. And <code>n // 10</code> takes it away.',
             'Read the row without its minus sign: <code>rest = abs(n)</code>. If <var>n</var> is negative, turn the total into a negative number at the end.',
             ('Every next lantern is worth twice as much as the one before.',
              'rest = abs(n)\nvalue = 1\ntotal = 0\nwhile rest > 0:\n    if rest % 10 == 1:\n        total = ...\n    value = ...\n    rest = rest // 10\nif n < 0:\n    total = ...\nprint(total)')],
      code=N1,
      sol='''
n = int(input())
rest = abs(n)
value = 1
total = 0
while rest > 0:
    if rest % 10 == 1:
        total = total + value
    value = value * 2
    rest = rest // 10
if n < 0:
    total = -total
print(total)
''',
      samples=['101', '1000'],
      hidden=[('0', 'all is dark'), ('1', 'one bright lantern'), ('10', 'not ten, but two'), ('11111111', 'eight bright lanterns'), ('110100', 'some are on, some are off'),
              ('10000000000000000000000000000000', 'more than 32 bits can hold'), ('111111111111111111111111111111111111111111111111111111111111', 'sixty bright lanterns'),
              ('-101', 'a minus sign in front'), ('-1', 'minus one'), ('-10', 'not minus ten, but minus two'),
              ('-11111111', 'negative, eight bright lanterns')],
      bugs=['n=int(input())\nv=t=0\nwhile n>0:\n    if n%10==1: t+=2*v\n    v+=1; n//=10\nprint(t)', 'n=int(input())\nv=2\nt=0\nwhile n>0:\n    if n%10==1: t+=v\n    v*=2; n//=10\nprint(t)',
            'print(sum(int(c)*2**i for i,c in enumerate(input().strip())))',
            'n=int(input())\nv=1\nt=0\nwhile n>0:\n    if n%10==1: t+=v\n    v*=2; n//=10\nprint(t)', 'print(abs(int(input(),2)))'])
def _(n):
    x = int(str(n), 2)
    m = abs(x)
    on = [1 << i for i in range(m.bit_length() - 1, -1, -1) if m >> i & 1]
    if not on:
        return 0, 'No lantern is on, so the number is 0.'
    end = f' With the minus sign that is {x}.' if x < 0 else ''
    if len(on) == 1:
        return x, f'Only one lantern is on, and it is worth {m}.{end}'
    return x, f'The lanterns that are on are worth {plus(on)} = {m}.{end}'


@prob('g16', 'Guess My Number', 'halving again and again',
      story='Moe thinks of a number from 1 to <var>n</var>. Bit guesses, and Moe says “higher”, “lower” or “right”. Bit always tries the number in the middle, so only half of the numbers are left each time.',
      task='Read <var>n</var>. How many guesses does Bit need if it has bad luck every time? The last guess, which is right, counts as well.',
      inp='One integer <var>n</var>.', out='One integer.', lim='1 ≤ n ≤ 10¹⁸',
      hints=['With 7 numbers, Bit tries the 4. If that is wrong, 3 numbers are left. Bit tries the middle one again, and then only 1 number is left. So 3 guesses are always enough.',
             'With 8 numbers there is no exact middle. In the worst case, 4 numbers are left: that is <code>8 // 2</code>.',
             ('Count how often you can halve <var>n</var> until nothing is left.', 'guesses = 0\nwhile n > 0:\n    n = ...\n    guesses = guesses + 1\nprint(guesses)')],
      code=N1,
      sol='''
n = int(input())
guesses = 0
while n > 0:
    n = n // 2
    guesses = guesses + 1
print(guesses)
''',
      samples=['7', '8'],
      hidden=[('1', 'there is only one number'), ('2', 'two numbers'), ('3', 'the middle one first'), ('100', 'the well-known game'), ('1023', 'just before a new guess is needed'), ('1024', 'one number more'),
              ('1000000', 'a million'), ('1000000000000000000', 'a giant range')],
      bugs=['n=int(input())\ng=0\nwhile n>1:\n    n//=2; g+=1\nprint(g)', 'n=int(input())\ng=0\nwhile 2**g<n: g+=1\nprint(g)', 'n=int(input())\nprint(n//2)'])
def _(n):
    xs = [n]
    while xs[-1]:
        xs.append(xs[-1] // 2)
    if n == 1:
        return 1, 'There is only one number, so the first guess is right.'
    return len(xs) - 1, f'After each guess, so many numbers can be left: {chain(xs, " → ", 7)}. That makes {len(xs) - 1} guesses.'


@prob('g17', 'All Different', 'try the next one',
      story='The mills of the valley have house numbers, but Moe has a rule: all digits of a number must be different. The newest mill has the number <var>n</var>. (Across the river, the numbers are negative.)',
      task='Read <var>n</var>. Print the next number after <var>n</var> whose digits are all different. After −3 comes −2, and a minus sign is not a digit.',
      inp='One integer <var>n</var>.', out='One integer.', lim='−10⁵ ≤ n ≤ 10⁵',
      hints=['Simply try them all: <var>n</var> + 1, <var>n</var> + 2, … until a number is good.',
             'How do you check a number? Take its digits one by one, and remember the digits that you have seen in a list. If a digit is in the list already, the number is not good.',
             ('A shorter check: a <code>set</code> keeps every digit only once. If the set is as long as the text, all digits are different.',
              'n = n + 1\nwhile len(set(str(n))) != ...:\n    n = ...\nprint(n)')],
      code=N1,
      sol='''
n = int(input())
n = n + 1
while len(set(str(n))) != len(str(n)):
    n = n + 1
print(n)
''',
      samples=['2013', '99'],
      hidden=[('1', 'one digit is always different'), ('9', 'the first number with two digits'), ('10', 'eleven has twins'), ('987', 'the last one with three digits'), ('2019', 'a long wait'), ('1233', 'the twins are at the end'),
              ('98765', 'the longest search'), ('100000', 'the biggest number'), ('-12', 'minus eleven has twins'), ('-1', 'from below 0 to 0'),
              ('0', 'after zero'), ('-100', 'negative, from three digits to two'), ('-100000', 'the smallest number')],
      bugs=['n=int(input())\nwhile len(set(str(n)))!=len(str(n)): n+=1\nprint(n)', 'n=int(input())+1\nwhile any(a==b for a,b in zip(str(n),str(n)[1:])): n+=1\nprint(n)', 'print(int(input())+1)',
            'n=abs(int(input()))+1\nwhile len(set(str(n)))!=len(str(n)): n+=1\nprint(n)',
            'n=int(input())\nd=1 if n>=0 else -1\nn+=d\nwhile len(set(str(n)))!=len(str(n)): n+=d\nprint(n)'])
def _(n):
    x = n + 1
    while len(set(str(x))) < len(str(x)):
        x += 1
    if x == n + 1:
        return x, f'{x} comes right after {n}, and ' + ('it has only one digit.' if abs(x) < 10 else 'all its digits are different.')
    return x, (f'{n + 1} has a digit twice.' if x == n + 2 else f'Every number from {n + 1} to {x - 1} has some digit more than once.') + f' {x} is the first one with different digits.'


@prob('g18', 'One, Two, Two', 'jumping from group to group',
      story='The wind plays a song with the sails of the mill: 1, 2, 2, 3, 3, 3, 4, 4, 4, 4, … Every number <var>k</var> comes <var>k</var> times, and the song never ends.',
      task='Read <var>n</var>. Print the number that comes at place <var>n</var> of the song.',
      inp='One integer <var>n</var>.', out='One integer.', lim='1 ≤ n ≤ 10¹⁰',
      hints=['You could write down the song until place <var>n</var>. But ten billion numbers would take much too long!',
             'Think in groups: one 1, two 2s, three 3s, … If <var>n</var> does not lie in the first group, take this group away and look at the next one.',
             ('In code:', 'k = 1\nwhile n > k:\n    n = n - k\n    k = ...\nprint(...)')],
      code=N1,
      sol='''
n = int(input())
k = 1
while n > k:
    n = n - k
    k = k + 1
print(k)
''',
      samples=['5', '7'],
      hidden=[('1', 'the first number'), ('2', 'the first 2'), ('3', 'the last 2'), ('6', 'the last 3'), ('55', 'the last 10'), ('56', 'the first 11'), ('1000000', 'a million'), ('10000000000', 'ten billion')],
      bugs=['n=int(input())\nk=1\nwhile n>=k: n-=k; k+=1\nprint(k)', 'n=int(input())\nprint(int((2*n)**0.5))', 'n=int(input())\nk=0\nwhile n>k: n-=k; k+=1\nprint(n)'])
def _(n):
    k, m = 1, n
    while m > k:
        m -= k
        k += 1
    if n == 1:
        return 1, 'The song starts with 1.'
    return k, f'The numbers from 1 to {k - 1} fill the first {pl(k * (k - 1) // 2, "place")}. After them the {k} comes {k} times, up to place {k * (k + 1) // 2}. So the number at place {n} is {k}.' if k != 2 else \
        f'The 1 fills the first place. After it the 2 comes twice, at the places 2 and 3. So the number at place {n} is 2.'


@prob('g19', 'Sweet Round', 'round and round',
      story='It is Moe’s birthday! The kids of the valley stand in a circle, and Moe gives away all his candies.',
      task='The first kid gets 1 candy, the second one 2, the third one 3, and so on. After the last kid Moe goes on with the first one: each gift is 1 bigger than the gift before. '
           'If there are not enough candies left, the next kid gets the rest. Read the number of candies <var>n</var> and of kids <var>k</var>. Print how many candies each kid has at the end.',
      inp='Two lines: <var>n</var>, then <var>k</var>.', out='<var>k</var> integers, in the order of the kids.', lim='0 ≤ n ≤ 10⁹, 1 ≤ k ≤ 10',
      hints=['A list holds the candies of each kid: <code>got = [0] * k</code>. The kids have the places 0 to <var>k</var> − 1.',
             'After place <var>k</var> − 1 comes place 0 again. The remainder <code>% k</code> does that by itself: with 3 kids, the gifts 0, 1, 2, 3, 4 go to the places 0, 1, 2, 0, 1.',
             ('A gift can never be bigger than the rest.',
              'got = [0] * k\ngift = 1\nwhile n > 0:\n    if gift > n:\n        gift = ...\n    got[(gift - 1) % k] ...')],
      code='n = int(input())\nk = int(input())\n',
      sol='''
n = int(input())
k = int(input())
got = [0] * k
i = 0
while n > 0:
    gift = min(i + 1, n)
    got[i % k] = got[i % k] + gift
    n = n - gift
    i = i + 1
print(*got)
''',
      samples=['7 4', '10 3'],
      hidden=[('1 1', 'one candy, one kid'), ('1 5', 'only one kid is lucky'), ('5 1', 'one kid gets everything'), ('6 3', 'nothing is left over'), ('100 7', 'a few rounds'), ('55 10', 'exactly one round'),
              ('1000000000 10', 'a billion candies'), ('0 3', 'no candies at all')],
      bugs=['n=int(input())\nk=int(input())\ng=[0]*k\ni=0\nwhile n>0:\n    x=min(i%k+1,n)\n    g[i%k]+=x; n-=x; i+=1\nprint(*g)',
            'n=int(input())\nk=int(input())\ng=[0]*k\ni=0\nwhile n>i:\n    g[i%k]+=i+1; n-=i+1; i+=1\nprint(*g)',
            'n=int(input())\nk=int(input())\ng=[0]*k\nfor i in range(k):\n    x=min(i+1,n)\n    g[i]+=x; n-=x\nprint(*g)'])
def _(n, k):
    got, i, m, gifts = [0] * k, 0, n, []
    while m > 0:
        x = min(i + 1, m)
        got[i % k] += x
        gifts.append(x)
        m -= x
        i += 1
    if n == 0:
        return got, 'There are no candies, so every kid gets 0.'
    if k == 1:
        return got, f'There is only one kid, and it gets {"the only candy" if n == 1 else f"all {n} candies"}.'
    rest = gifts[-1] < len(gifts)
    text = f'The gifts are {seq(gifts)}' + (' (the last one is only the rest)' if rest else '') if len(gifts) > 1 else 'There is only one gift, with 1 candy'
    if len(gifts) < k:
        return got, f'{text}. Then all candies are gone, and the other kids get nothing.'
    if len(gifts) == k:
        return got, f'{text}. Every kid gets one of them.'
    return got, f'{text}. Kid 1 gets the gifts number 1, {k + 1}{f", {2 * k + 1}" if len(gifts) > 2 * k else ""}{" and so on" if len(gifts) > 3 * k else ""}: {got[0]} candies.'


@prob('g20', 'Happy Numbers', 'going round in circles',
      story='Some numbers make the old mill laugh with joy, and others make it creak. Moe calls them happy numbers and sad numbers.',
      task='Take a number, square each of its digits, and add the squares up: from 19 you get 1 + 81 = 82. Do the same with the result, again and again. If you reach 1, the number is happy. '
           'All others run in a circle forever: they are sad. Read <var>n</var>. Print <b>HAPPY</b> or <b>SAD</b>. (A minus sign is not a digit, so −19 is as happy as 19.)',
      inp='One integer <var>n</var>.', out='HAPPY or SAD.', lim='−10¹⁸ ≤ n ≤ 10¹⁸',
      hints=['19 → 82 → 68 → 100 → 1 is happy. 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4 is sad: from here on, everything comes again.',
             'So stop if the number is 1, or if you have seen it before. Keep all numbers that you have seen in a list. Start with <code>n = abs(n)</code> to get rid of a minus sign.',
             ('The inner loop adds up the squares of the digits.',
              'n = abs(n)\nseen = []\nwhile n != 1 and n not in seen:\n    seen.append(n)\n    total = 0\n    while n > 0:\n        digit = n % 10\n        total = ...\n        n = n // 10\n    n = total\nif n == 1:\n    ...')],
      code=N1,
      sol='''
n = int(input())
n = abs(n)
seen = []
while n != 1 and n not in seen:
    seen.append(n)
    total = 0
    while n > 0:
        digit = n % 10
        total = total + digit * digit
        n = n // 10
    n = total
if n == 1:
    print("HAPPY")
else:
    print("SAD")
''',
      samples=['19', '4'],
      hidden=[('1', 'happy from the start'), ('7', 'one digit can be happy, too'), ('2', 'it joins the circle later'), ('100', 'one step to 1'), ('89', 'inside the circle'), ('986543210', 'different digits, but happy'),
              ('999999999999999999', 'eighteen nines'), ('1000000000000000000', 'the biggest number'), ('0', 'zero stays zero'),
              ('-19', 'negative and happy'), ('-4', 'negative and sad'), ('-1', 'minus one')],
      bugs=['n=int(input())\nfor i in range(50): n=sum(int(c) for c in str(n))\nprint("HAPPY" if n==1 else "SAD")', 'n=int(input())\nprint("HAPPY" if sum(int(c)**2 for c in str(n)) in (1,10,100) else "SAD")',
            'n=int(input())\nwhile n>9: n=sum(int(c)**2 for c in str(n))\nprint("HAPPY" if n==1 else "SAD")',
            'n=int(input())\nseen=[]\nwhile n!=1 and n not in seen:\n    seen.append(n)\n    t=0\n    while n>0:\n        t+=(n%10)**2; n//=10\n    n=t\nprint("HAPPY" if n==1 else "SAD")'])
def _(n):
    xs = [abs(n)]
    m = 'Without the minus sign: ' if n < 0 else ''
    while xs[-1] != 1 and xs[-1] not in xs[:-1]:
        xs.append(sum(d * d for d in digits(xs[-1])))
    if xs[0] == 1:
        return 'HAPPY', f'{m}1 is happy from the start.'
    way = m + (' → '.join(map(str, xs)) if len(xs) < 11 else chain(xs, ' → ', 6))
    if xs[-1] == 1:
        return 'HAPPY', f'{way}. It reaches 1, so {n} is happy.'
    return 'SAD', f'{way}. The {xs[-1]} was there before, so it runs in a circle and never reaches 1.'


@prob('g21', 'Same from Both Sides', 'while with a limit',
      story='The mill pond has a new game: add a number to its mirror image, and do it again with the result. Sooner or later you get a number that reads the same from both sides. Or do you?',
      task='Read <var>n</var>. As long as the number does not read the same from both sides, add its mirror image to it. Print the number of steps and the number at the end. '
           'If it still does not read the same after 30 steps, print <b>NEVER</b>.',
      inp='One integer <var>n</var>.', out='Two integers, or NEVER.', lim='0 ≤ n ≤ 10⁶',
      hints=['59 + 95 = 154, 154 + 451 = 605, 605 + 506 = 1111. That is 3 steps, and 1111 reads the same from both sides.',
             'You can build the mirror image as in Mirror Sum. With text it is shorter: <code>str(n)[::-1]</code> is the number backwards.',
             ('The loop has two reasons to stop.',
              'steps = 0\nwhile str(n) != str(n)[::-1] and steps < 30:\n    n = n + int(...)\n    steps = steps + 1\nif str(n) == str(n)[::-1]:\n    print(steps, n)\nelse:\n    ...')],
      code=N1,
      sol='''
n = int(input())
steps = 0
while str(n) != str(n)[::-1] and steps < 30:
    n = n + int(str(n)[::-1])
    steps = steps + 1
if str(n) == str(n)[::-1]:
    print(steps, n)
else:
    print("NEVER")
''',
      samples=['59', '121'],
      hidden=[('5', 'one digit'), ('10', 'a zero at the front falls away'), ('56', 'one step'), ('86', 'three steps'), ('89', 'a surprisingly long way'), ('196', 'nobody knows if it ever ends'), ('187', 'twenty-three steps'),
              ('1000000', 'a million'), ('0', 'zero looks the same')],
      bugs=['n=int(input())\ns=0\nwhile str(n)!=str(n)[::-1] and s<10:\n    n+=int(str(n)[::-1]); s+=1\nprint(*(s,n) if str(n)==str(n)[::-1] else ["NEVER"])',
            'n=int(input())\ns=0\nwhile True:\n    n+=int(str(n)[::-1]); s+=1\n    if str(n)==str(n)[::-1]: print(s,n); break\n    if s==30: print("NEVER"); break',
            'n=int(input())\nprint(1,n+int(str(n)[::-1]))'])
def _(n):
    xs = [n]
    while str(xs[-1]) != str(xs[-1])[::-1] and len(xs) < 31:
        xs.append(xs[-1] + int(str(xs[-1])[::-1]))
    s, e = len(xs) - 1, xs[-1]
    if str(e) != str(e)[::-1]:
        return 'NEVER', f'{chain(xs, " → ", 5)}. Even after 30 steps it does not read the same from both sides.'
    if s == 0:
        return (0, n), f'{n} already reads the same from both sides, so no step is needed.'
    return (s, e), f'{chain(xs, " → ", 5)}: {pl(s, "step")}, and {e} reads the same from both sides.'


@prob('g22', 'The Lucky Number', 'choosing cleverly',
      story='The new mill needs a number. Moe has a wish: the digits must add up to his lucky number <var>s</var>. And the sign is small, so he wants the smallest number that does it.',
      task='Read <var>s</var>. Print the smallest positive number whose digits add up to <var>s</var>.',
      inp='One integer <var>s</var>.', out='One integer. It can be very long!', lim='1 ≤ s ≤ 1000',
      hints=['A number is small if it has few digits. So every digit should be as big as possible: use as many 9s as you can.',
             'For 20 that is 9 + 9, and 2 is left. Where should the 2 go so that the number is small? At the front: 299.',
             ('Text is good for building such a number.', 'nines = ""\nwhile s > 9:\n    nines = nines + "9"\n    s = ...\nprint(str(s) + nines)')],
      code='s = int(input())\n',
      sol='''
s = int(input())
nines = ""
while s > 9:
    nines = nines + "9"
    s = s - 9
print(str(s) + nines)
''',
      samples=['20', '9'],
      hidden=[('1', 'one digit'), ('10', 'two digits are needed'), ('18', 'two nines'), ('19', 'three digits are needed'), ('45', 'nines only'), ('100', 'twelve digits'), ('1000', 'a very long number')],
      bugs=['s=int(input())\nprint(str(s%9)+"9"*(s//9))', 's=int(input())\nprint("9"*(s//9)+(str(s%9) if s%9 else ""))', 's=int(input())\nt=""\nwhile s>=9: t+="9"; s-=9\nprint(str(s)+t)'])
def _(s):
    k = (s - 1) // 9
    f = s - 9 * k
    if k == 0:
        return s, f'One digit is enough: {s}.'
    x = str(f) + '9' * k
    if f == 9:
        return x, f'{s} = {k + 1} × 9, so {k + 1} nines do it. Fewer digits are not enough.'
    return x, f'{s} = {f} + {" + ".join("9" * k) if k < 4 else f"{k} × 9"}. Fewer digits are not enough, and the smallest digit goes to the front: ' + (f'{x}.' if k < 4 else f'a {f}, and then {k} nines.')


@prob('g23', 'The Magic 6174', 'repeat until you get there',
      story='Moe knows a magic trick with four digits. It works with every number, as long as its digits are not all the same.',
      task='Sort the four digits from big to small, and from small to big, and subtract the smaller number from the bigger one. Repeat this with the result. Sooner or later you always get <b>6174</b>! '
           'Read <var>n</var>. Print how many steps it takes. If a result has fewer than four digits, write zeros in front of it: 999 counts as 0999.',
      inp='One integer <var>n</var>.', out='One integer.', lim='1000 ≤ n ≤ 9999, and the digits are not all the same',
      hints=['From 3524 it goes 5432 − 2345 = 3087, then 8730 − 0378 = 8352, then 8532 − 2358 = 6174. That is 3 steps.',
             '<code>str(n).zfill(4)</code> fills a number up with zeros: 999 becomes <code>"0999"</code>. <code>sorted(...)</code> makes a sorted list of its digits.',
             ('<code>"".join(list)</code> puts the digits together again.',
              'steps = 0\nwhile n != 6174:\n    up = sorted(str(n).zfill(4))\n    small = int("".join(up))\n    big = int("".join(up[::-1]))\n    n = ...\n    steps = ...\nprint(steps)')],
      code=N1,
      sol='''
n = int(input())
steps = 0
while n != 6174:
    up = sorted(str(n).zfill(4))
    small = int("".join(up))
    big = int("".join(up[::-1]))
    n = big - small
    steps = steps + 1
print(steps)
''',
      samples=['3524', '6174'],
      hidden=[('1000', 'the smallest number'), ('9998', 'the biggest number'), ('7641', 'one step'), ('2111', 'three equal digits'), ('5200', 'seven steps, more is never needed'), ('1467', 'the same digits as 6174')],
      bugs=['n=int(input())\ns=0\nwhile n!=6174 and s<20:\n    u=sorted(str(n))\n    n=int("".join(u[::-1]))-int("".join(u)); s+=1\nprint(s)', 'n=int(input())\nprint(0 if n==6174 else 3)',
            'n=int(input())\ns=1\nwhile n!=6174:\n    u=sorted(str(n).zfill(4))\n    n=int("".join(u[::-1]))-int("".join(u)); s+=1\nprint(s)'])
def _(n):
    way = []
    while n != 6174:
        u = ''.join(sorted(str(n).zfill(4)))
        way.append(f'{u[::-1]} − {u} = {str(int(u[::-1]) - int(u)).zfill(4)}')
        n = int(u[::-1]) - int(u)
    if not way:
        return 0, 'It is 6174 already, so no step is needed.'
    return len(way), f'{", ".join(way)}: {pl(len(way), "step")}.'


@prob('g24', 'Numbering the Pages', 'groups instead of single steps',
      story='The mill has a thick guest book, and Moe writes a number on every page: 1, 2, 3, … His pen has just enough ink. Or has it?',
      task='The book has the pages 1 to <var>n</var>. Read <var>n</var>. Print how many digits Moe has to write in total.',
      inp='One integer <var>n</var>.', out='One integer.', lim='0 ≤ n ≤ 10⁹',
      hints=['For 12 pages: the pages 1 to 9 need 1 digit each, and the pages 10, 11 and 12 need 2 digits each. That is 9 + 6 = 15.',
             'Going page by page is too slow for a billion pages. But all pages from 10 to 99 are alike: 90 pages with 2 digits. The next group is 100 to 999.',
             ('Each group starts at 10 times the start of the group before. The last group ends at <var>n</var>.',
              'total = 0\ndigits = 1\nstart = 1\nwhile start <= n:\n    end = min(n, start * 10 - 1)\n    total = total + (end - start + 1) * ...\n    digits = digits + 1\n    start = ...\nprint(total)')],
      code=N1,
      sol='''
n = int(input())
total = 0
digits = 1
start = 1
while start <= n:
    end = min(n, start * 10 - 1)
    total = total + (end - start + 1) * digits
    digits = digits + 1
    start = start * 10
print(total)
''',
      samples=['12', '5'],
      hidden=[('1', 'only one page'), ('9', 'the last page with one digit'), ('10', 'the first page with two digits'), ('99', 'just before three digits'), ('100', 'three digits for the first time'), ('365', 'a page for every day'),
              ('1000000000', 'a billion pages'), ('0', 'no pages')],
      bugs=['n=int(input())\nprint(n*len(str(n)))', 'n=int(input())\nt=0\ns=1\nd=1\nwhile s<n:\n    e=min(n,s*10-1)\n    t+=(e-s+1)*d; d+=1; s*=10\nprint(t)',
            'n=int(input())\nt=0\ns=1\nd=1\nwhile s<=n:\n    e=min(n,s*10)\n    t+=(e-s)*d; d+=1; s*=10\nprint(t)',
            'n=int(input())\nt=n\ns=10\nwhile s<=n:\n    t+=n-s+1; s*=10\nprint(max(t,1))'])
def _(n):
    parts, s, d = [], 1, 1
    while s <= n:
        parts.append((min(n, s * 10 - 1) - s + 1, d))
        s *= 10
        d += 1
    t = sum(c * d for c, d in parts)
    if n == 0:
        return 0, 'A book without pages needs no page numbers: 0 digits.'
    if len(parts) == 1:
        return t, f'All {n} pages have one digit, so it is {n} digits.' if n > 1 else 'There is one page with one digit.'
    show = [f'{c} × {d}' for c, d in parts]
    return t, f'{" + ".join(show[:4])}{f" + … + {show[-1]}" if len(show) > 5 else "".join(" + " + x for x in show[4:])} = {t}. The first number counts pages, the second one the digits on each of them.'


@prob('g25', 'One Digit Too Many', 'try every place',
      story='The painter made the number for the mill one digit too long, and it does not fit on the door. “Then take one digit away,” says Moe, “but the number must stay as big as possible!”',
      task='Read <var>n</var>. Remove exactly one digit, so that the number that is left is as big as possible. The order of the other digits stays the same. Print this number. '
           'A minus sign must stay, and then the number nearest to 0 is the biggest: −152 becomes −12.',
      inp='One integer <var>n</var>.', out='One integer.', lim='10 ≤ n ≤ 10¹⁸ or −10¹⁸ ≤ n ≤ −10',
      hints=['Try every digit: take it away, look at the number that is left, and remember the biggest one.',
             'With numbers: <code>n // 100</code> cuts off the last two digits, and <code>n % 10</code> is the last digit. So <code>n // 100 * 10 + n % 10</code> is <var>n</var> without the digit before the last one.',
             'Work with <code>m = abs(n)</code>. If <var>n</var> is negative, give each number that is left its minus sign <b>before</b> you compare. And do not start with <code>best = 0</code>: numbers below 0 would never win. <code>None</code> means “nothing yet”.',
             ('In general, <code>place</code> is 1, 10, 100, … for the digit that goes.',
              'm = abs(n)\nbest = None\nplace = 1\nwhile place <= m:\n    left = m // (place * 10) * place + ...\n    if n < 0:\n        left = ...\n    if best is None or left > best:\n        best = left\n    place = ...\nprint(best)')],
      code=N1,
      sol='''
n = int(input())
m = abs(n)
best = None
place = 1
while place <= m:
    left = m // (place * 10) * place + m % place
    if n < 0:
        left = -left
    if best is None or left > best:
        best = left
    place = place * 10
print(best)
''',
      samples=['2736', '54321'],
      hidden=[('10', 'two digits'), ('19', 'the first digit must go'), ('231', 'the smallest digit is not always the one to go'), ('1001', 'zeros in the middle'), ('777', 'all digits are the same'), ('998', 'the last digit must go'),
              ('123456789987654321', 'a very long number'), ('1000000000000000000', 'the biggest number'), ('-152', 'negative: nearest to 0'),
              ('-10', 'only a zero is left'), ('-54321', 'negative, from tall to small'), ('-12345', 'negative, from small to tall'),
              ('-777', 'negative, all digits are the same'), ('-1000000000000000000', 'the smallest number')],
      bugs=['s=input().strip()\ni=s.index(min(s))\nprint(int(s[:i]+s[i+1:]))', 'n=int(input())\nprint(max(n//10,n%10**(len(str(n))-1)))', 'n=int(input())\nprint(n//10)',
            'n=int(input())\ns=str(abs(n))\nb=max(int(s[:i]+s[i+1:]) for i in range(len(s)))\nprint(b if n>0 else -b)',
            'n=int(input())\ns=str(abs(n))\nb=0\nfor i in range(len(s)):\n    x=int(s[:i]+s[i+1:])*(1 if n>0 else -1)\n    if x>b: b=x\nprint(b)'])
def _(n):
    s = str(abs(n))
    xs = [int(s[:i] + s[i + 1:]) * (-1 if n < 0 else 1) for i in range(len(s))]
    b = max(xs)
    if len(set(xs)) == 1:
        return b, f'It does not matter which digit goes: {b} is always left.'
    i = xs.index(b)
    name = 'the first digit' if i == 0 else 'the last digit' if i == len(s) - 1 else f'digit number {i + 1}'
    return b, f'Without {name}, the {s[i]}, the number {b} is left. No other digit leaves a bigger number.' if len(s) > 2 else f'Without the {s[i]}, the number {b} is left. Without the other digit it would be {min(xs)}.'


@prob('g26', 'The Endless Ribbon', 'boss · which number, which digit?', boss=True,
      story='Boss level! The wind blows an endless ribbon around the biggest mill. All numbers are written on it without any gaps: 123456789101112131415…',
      task='Read <var>n</var>. Print the digit at place <var>n</var> of the ribbon. The places are counted from 1.',
      inp='One integer <var>n</var>.', out='One digit.', lim='1 ≤ n ≤ 10¹⁸',
      hints=['Place 11 holds a 0: the numbers 1 to 9 fill 9 places, then the 10 fills the places 10 and 11.',
             'You cannot write the whole ribbon, but you can jump over groups, as in Numbering the Pages: 9 numbers with 1 digit, 90 with 2 digits, 900 with 3 digits, …',
             'After the jumps you know how many digits <var>d</var> the numbers have at your place. Count from 0: <code>n - 1</code> places lie before yours. '
             '<code>(n - 1) // d</code> tells you which number it is, and <code>(n - 1) % d</code> which of its digits.',
             ('The jumps in code:', 'd = 1\nstart = 1\nwhile n > 9 * start * d:\n    n = n - 9 * start * d\n    d = ...\n    start = ...\nnumber = start + (n - 1) // d\nprint(str(number)[...])')],
      code=N1,
      sol='''
n = int(input())
d = 1
start = 1
while n > 9 * start * d:
    n = n - 9 * start * d
    d = d + 1
    start = start * 10
number = start + (n - 1) // d
print(str(number)[(n - 1) % d])
''',
      samples=['11', '15'],
      hidden=[('1', 'the very first digit'), ('9', 'the last number with one digit'), ('10', 'the first digit of 10'), ('189', 'the end of 99'), ('190', 'the start of 100'), ('192', 'the end of 100'), ('1000', 'the thousandth digit'),
              ('1000000000', 'a billion'), ('1000000000000000000', 'the longest ribbon')],
      bugs=['n=int(input())\nd=1\ns=1\nwhile n>=9*s*d:\n    n-=9*s*d; d+=1; s*=10\nprint(str(s+(n-1)//d)[(n-1)%d])', 'n=int(input())\nd=1\ns=1\nwhile n>9*s*d:\n    n-=9*s*d; d+=1; s*=10\nprint(str(s+n//d)[n%d])',
            'n=int(input())\nprint(n%10)'])
def _(n):
    m, d, s = n, 1, 1
    while m > 9 * s * d:
        m -= 9 * s * d
        d += 1
        s *= 10
    x = s + (m - 1) // d
    i = (m - 1) % d
    if d == 1:
        return n, f'The first nine places hold the numbers 1 to 9, so place {n} holds the {n}.'
    where = 'first' if i == 0 else 'last' if i == d - 1 else f'{i + 1}{ {2: "nd", 3: "rd"}.get(i + 1, "th") }'
    return str(x)[i], f'The numbers with fewer than {d} digits fill {n - m} places. Place {n} belongs to the number {x}: it is its {where} digit, a{"n" if str(x)[i] == "8" else ""} {str(x)[i]}.'
