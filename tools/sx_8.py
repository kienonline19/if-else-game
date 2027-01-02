# Ways to solve World 8, Prime Volcano, levels h1 to h13 (see sx.py), from the slowest to the fastest.
from sx import ways

ways('h1',
     ('Try every number', 'Thử mọi số', 'ok', 'O(n)',
      'Go from 1 to n and print every number that leaves no remainder. The order is right all by itself.',
      'Đi từ 1 đến n và in mỗi số chia hết không dư. Thứ tự tự nhiên đã đúng.', '''
n = int(input())
for d in range(1, n + 1):
    if n % d == 0:
        print(d)
'''),
     ('Divisors come in pairs', 'Ước số đi theo cặp', 'best', 'O(√n)',
      'If d divides n, then n ÷ d does, too: 12 has the pairs 1 and 12, 2 and 6, 3 and 4. The smaller one of a pair is never greater than √n, so you can stop there. The big partners are found from big to small, so turn their list around.',
      'Nếu n chia hết cho d thì cũng chia hết cho n ÷ d: 12 có các cặp 1 và 12, 2 và 6, 3 và 4. Số nhỏ hơn trong mỗi cặp không bao giờ lớn hơn √n, nên có thể dừng ở đó. Các số lớn được tìm từ lớn đến nhỏ, nên hãy đảo ngược danh sách của chúng.', '''
n = int(input())
small = []
big = []
d = 1
while d * d <= n:
    if n % d == 0:
        small.append(d)
        if d * d != n:
            big.append(n // d)
    d = d + 1
for x in small + big[::-1]:
    print(x)
'''))

ways('h2',
     ('Add up all smaller divisors', 'Cộng mọi ước nhỏ hơn', 'ok', 'O(n)',
      'The loop goes from 1 to n − 1, because n itself does not count. For n = 1 there is no divisor at all: the sum is 0, and that is POOR.',
      'Vòng lặp đi từ 1 đến n − 1, vì chính n không được tính. Với n = 1 thì không có ước nào: tổng là 0, và như vậy là POOR.', '''
n = int(input())
total = 0
for d in range(1, n):
    if n % d == 0:
        total = total + d
if total == n:
    print("PERFECT")
elif total > n:
    print("RICH")
else:
    print("POOR")
'''),
     ('Add the divisors in pairs', 'Cộng ước theo cặp', 'best', 'O(√n)',
      'Every divisor d up to √n brings its partner n ÷ d along. Only if both are the same number, it counts once. In the end, take n itself away again.',
      'Mỗi ước d không quá √n mang theo bạn của nó là n ÷ d. Chỉ khi hai số giống nhau thì tính một lần. Cuối cùng, trừ chính n đi.', '''
n = int(input())
total = 0
d = 1
while d * d <= n:
    if n % d == 0:
        total = total + d
        if d * d != n:
            total = total + n // d
    d = d + 1
total = total - n
if total == n:
    print("PERFECT")
elif total > n:
    print("RICH")
else:
    print("POOR")
'''))

ways('h3',
     ('Try all sides, from big to small', 'Thử mọi cạnh, từ lớn đến nhỏ', 'slow', 'O(min(a, b))',
      'Start with the shorter side of the floor and get smaller, until both sides can be divided. For a floor of a billion steps this takes forever.',
      'Bắt đầu với cạnh ngắn hơn của nền nhà và nhỏ dần, cho đến khi cả hai cạnh đều chia hết. Với nền nhà dài cả tỉ thì mất vô cùng lâu.', '''
a = int(input())
b = int(input())
x = min(a, b)
while a % x != 0 or b % x != 0:
    x = x - 1
print(x, a // x * (b // x))
'''),
     ('Euclid’s trick', 'Mẹo của Ơ-clít', 'best', 'O(log b)',
      'If a number divides a and b, it also divides the remainder a % b. So replace the pair (a, b) by (b, a % b) until the remainder is 0. Two rounds at least halve the numbers, so it takes less than 50 rounds for a billion.',
      'Số nào là ước của a và b thì cũng là ước của số dư a % b. Vì vậy hãy thay cặp (a, b) bằng (b, a % b) cho đến khi số dư bằng 0. Cứ hai vòng thì các số giảm ít nhất một nửa, nên với một tỉ chỉ cần chưa đến 50 vòng.', '''
a = int(input())
b = int(input())
x = a
y = b
while y != 0:
    x, y = y, x % y
print(x, a // x * (b // x))
'''),
     ('Python knows Euclid, too', 'Python cũng biết Ơ-clít', 'best', 'O(log b)',
      '<code>gcd</code> from the module <code>math</code> means greatest common divisor. It does exactly the same as the loop.',
      '<code>gcd</code> trong mô-đun <code>math</code> nghĩa là ước chung lớn nhất. Nó làm đúng như vòng lặp ở trên.', '''
from math import gcd
a = int(input())
b = int(input())
x = gcd(a, b)
print(x, a // x * (b // x))
'''))

ways('h4',
     ('Test every heap', 'Kiểm tra từng đống', 'slow', 'O(b − a)',
      'For every number from a to b, check if its square root is a whole number. Between 1 and ten billion there are far too many numbers.',
      'Với mỗi số từ a đến b, kiểm tra xem căn bậc hai của nó có phải số nguyên không. Từ 1 đến mười tỉ thì có quá nhiều số.', '''
from math import isqrt
a = int(input())
b = int(input())
count = 0
for x in range(a, b + 1):
    if isqrt(x) ** 2 == x:
        count = count + 1
print(count)
'''),
     ('Go through the squares', 'Đi qua các số chính phương', 'ok', 'O(√b)',
      'Turn the question around: don’t test the numbers, make the squares 1, 4, 9, 16, … There are only 100 000 of them up to ten billion.',
      'Đảo ngược câu hỏi: đừng kiểm tra các số, hãy tạo các bình phương 1, 4, 9, 16, … Đến mười tỉ chỉ có 100 000 số như vậy.', '''
a = int(input())
b = int(input())
count = 0
i = 1
while i * i <= b:
    if i * i >= a:
        count = count + 1
    i = i + 1
print(count)
'''),
     ('Two square roots', 'Hai căn bậc hai', 'best', 'O(1)',
      'Up to b there are <code>isqrt(b)</code> squares. Those before a don’t count: there are <code>isqrt(a - 1)</code> of them. Subtract, and you are done.',
      'Đến b có <code>isqrt(b)</code> số chính phương. Những số đứng trước a không được tính: có <code>isqrt(a - 1)</code> số như vậy. Trừ đi là xong.', '''
from math import isqrt
a = int(input())
b = int(input())
print(isqrt(b) - isqrt(a - 1))
'''))

ways('h5',
     ('Try every number up to n', 'Thử mọi số đến n', 'slow', 'O(n)',
      'Go up from 2 until a number divides n. If n is a giant prime number, only n itself does, and the loop goes all the way.',
      'Đi từ 2 trở lên cho đến khi gặp một ước của n. Nếu n là số nguyên tố khổng lồ thì chỉ có chính n, và vòng lặp phải đi hết cả quãng đường.', '''
n = int(input())
d = 2
while n % d != 0:
    d = d + 1
print(d)
'''),
     ('Stop at the square root', 'Dừng ở căn bậc hai', 'best', 'O(√n)',
      'If there is a divisor at all, then its pair has a number that is not greater than √n. So if you find nothing up to there, n is a prime number and the answer is n.',
      'Nếu có ước thì trong cặp của nó có một số không lớn hơn √n. Vì vậy nếu đến đó vẫn không thấy gì thì n là số nguyên tố, và đáp án là n.', '''
n = int(input())
d = 2
while d * d <= n and n % d != 0:
    d = d + 1
if d * d > n:
    print(n)
else:
    print(d)
'''),
     ('Skip the even numbers', 'Bỏ qua số chẵn', 'best', 'O(√n)',
      'If 2 does not divide n, then 4, 6, 8, … don’t either. So check the 2 once, and then only 3, 5, 7, 9, … That is half the work.',
      'Nếu n không chia hết cho 2 thì cũng không chia hết cho 4, 6, 8, … Vì vậy chỉ kiểm tra số 2 một lần, rồi chỉ thử 3, 5, 7, 9, … Công việc giảm một nửa.', '''
n = int(input())
if n % 2 == 0:
    print(2)
else:
    d = 3
    while d * d <= n and n % d != 0:
        d = d + 2
    if d * d > n:
        print(n)
    else:
        print(d)
'''))

ways('h6',
     ('Wait and check the clock', 'Chờ và xem đồng hồ', 'slow', 'O(b · c)',
      'Go from one eruption of the first geyser to the next, until the other two shoot up as well. If the three numbers have nothing in common, that takes b × c rounds.',
      'Đi từ lần phun này đến lần phun tiếp theo của mạch thứ nhất, cho đến khi hai mạch kia cũng phun. Nếu ba số không có gì chung thì phải mất b × c vòng.', '''
a = int(input())
b = int(input())
c = int(input())
t = a
while t % b != 0 or t % c != 0:
    t = t + a
print(t)
'''),
     ('Two geysers first, then the third', 'Hai mạch trước, rồi mạch thứ ba', 'best', 'O(log b + log c)',
      'Two geysers meet every a × b ÷ gcd(a, b) minutes. Treat the two like one single geyser with this time, and let it meet the third one in the same way.',
      'Hai mạch gặp nhau cứ mỗi a × b ÷ gcd(a, b) phút. Hãy coi hai mạch đó như một mạch duy nhất với thời gian này, rồi cho nó gặp mạch thứ ba theo cách tương tự.', '''
def gcd(x, y):
    while y != 0:
        x, y = y, x % y
    return x

a = int(input())
b = int(input())
c = int(input())
m = a * b // gcd(a, b)
print(m * c // gcd(m, c))
'''),
     ('lcm from math', 'lcm trong math', 'best', 'O(log b + log c)',
      'The answer is the least common multiple of the three numbers, and <code>lcm</code> calculates it.',
      'Đáp án là bội chung nhỏ nhất của ba số, và <code>lcm</code> tính ra nó.', '''
from math import lcm
a = int(input())
b = int(input())
c = int(input())
print(lcm(a, b, c))
'''))

ways('h7',
     ('Recursion', 'Đệ quy', 'slow', 'O(2ⁿ)',
      'The last hop is 1 or 2 steps long, so ways(n) = ways(n − 1) + ways(n − 2). That is right, but the function calculates the same numbers again and again. For 100 steps it would need longer than the age of the universe.',
      'Cú nhảy cuối dài 1 hoặc 2 bậc, nên ways(n) = ways(n − 1) + ways(n − 2). Điều này đúng, nhưng hàm cứ tính đi tính lại những số giống nhau. Với 100 bậc thì cần thời gian dài hơn cả tuổi của vũ trụ.', '''
def ways(n):
    if n <= 1:
        return 1
    return ways(n - 1) + ways(n - 2)

print(ways(int(input())))
'''),
     ('Fill a list from below', 'Điền danh sách từ dưới lên', 'ok', 'O(n)',
      'Write the answer for every step into a list, starting at the bottom. Each number is the sum of the two before it, and it is calculated only once.',
      'Ghi đáp án của từng bậc vào một danh sách, bắt đầu từ dưới cùng. Mỗi số là tổng của hai số trước nó, và chỉ được tính một lần.', '''
n = int(input())
ways = [1, 1]
for step in range(2, n + 1):
    ways.append(ways[step - 1] + ways[step - 2])
print(ways[n])
'''),
     ('Two variables are enough', 'Hai biến là đủ', 'best', 'O(n)',
      'Only the last two numbers are needed. Python can change both at once: <code>before, now = now, before + now</code>.',
      'Chỉ cần hai số cuối cùng. Python đổi được cả hai cùng một lúc: <code>before, now = now, before + now</code>.', '''
n = int(input())
before = 1
now = 1
for step in range(2, n + 1):
    before, now = now, before + now
print(now)
'''))

ways('h8',
     ('Look at every multiple of 5', 'Xem từng bội của 5', 'slow', 'O(n)',
      'Every zero needs a 2 and a 5. There are more than enough 2s, so count the 5s: 25 has two of them, 125 has three. For a billion there are 200 million multiples of 5.',
      'Mỗi số 0 cần một số 2 và một số 5. Số 2 thì thừa thãi, nên hãy đếm số 5: 25 có hai, 125 có ba. Đến một tỉ thì có 200 triệu bội của 5.', '''
n = int(input())
zeros = 0
for x in range(5, n + 1, 5):
    while x % 5 == 0:
        zeros = zeros + 1
        x = x // 5
print(zeros)
'''),
     ('Count with powers of 5', 'Đếm bằng lũy thừa của 5', 'best', 'O(log n)',
      'n // 5 numbers have one factor 5, n // 25 of them have a second one, n // 125 a third one. Add these up, until the power is greater than n.',
      'Có n // 5 số có một thừa số 5, trong đó n // 25 số có thừa số 5 thứ hai, n // 125 số có thừa số thứ ba. Cộng lại, cho đến khi lũy thừa lớn hơn n.', '''
n = int(input())
zeros = 0
five = 5
while five <= n:
    zeros = zeros + n // five
    five = five * 5
print(zeros)
'''),
     ('Divide n by 5 again and again', 'Chia n cho 5 nhiều lần', 'best', 'O(log n)',
      'n // 25 is the same as n // 5 // 5. So divide n by 5 in every round, and add up what is left. No extra variable for the power is needed.',
      'n // 25 cũng chính là n // 5 // 5. Vì vậy mỗi vòng chia n cho 5 rồi cộng phần còn lại. Không cần thêm biến cho lũy thừa.', '''
n = int(input())
zeros = 0
while n > 0:
    n = n // 5
    zeros = zeros + n
print(zeros)
'''))

ways('h9',
     ('Try all smaller numbers', 'Thử mọi số nhỏ hơn', 'slow', 'O(n · x)',
      'A prime number has no divisor between 1 and itself. For a prime number near a billion, this loop needs a billion rounds.',
      'Số nguyên tố không có ước nào giữa 1 và chính nó. Với một số nguyên tố gần một tỉ, vòng lặp này cần một tỉ vòng.', '''
n = int(input())
a = list(map(int, input().split()))
count = 0
for x in a:
    d = 2
    while d < x and x % d != 0:
        d = d + 1
    if d == x:
        count = count + 1
print(count)
'''),
     ('Stop at the square root', 'Dừng ở căn bậc hai', 'best', 'O(n · √x)',
      'If nothing divides x up to √x, nothing will later. For a billion these are only 31 623 numbers. Don’t forget: 0, 1 and negative numbers are not prime, although the loop finds no divisor for them.',
      'Nếu đến √x vẫn không có ước nào thì sau đó cũng không có. Với một tỉ thì chỉ cần thử 31 623 số. Đừng quên: 0, 1 và các số âm không phải số nguyên tố, dù vòng lặp không tìm thấy ước nào cho chúng.', '''
n = int(input())
a = list(map(int, input().split()))
count = 0
for x in a:
    d = 2
    while d * d <= x and x % d != 0:
        d = d + 1
    if x > 1 and d * d > x:
        count = count + 1
print(count)
'''),
     ('A function for the check', 'Một hàm để kiểm tra', 'best', 'O(n · √x)',
      'The function answers as soon as it knows the result: <code>return</code> ends it at once. After the 2 it only tries odd numbers, so it is twice as fast.',
      'Hàm trả lời ngay khi biết kết quả: <code>return</code> kết thúc hàm ngay lập tức. Sau số 2, nó chỉ thử số lẻ nên nhanh gấp đôi.', '''
def is_prime(x):
    if x < 2 or x % 2 == 0:
        return x == 2
    for d in range(3, int(x ** 0.5) + 1, 2):
        if x % d == 0:
            return False
    return True

n = int(input())
print(sum(is_prime(int(word)) for word in input().split()))
'''))

ways('h10',
     ('Try all numbers of baskets', 'Thử mọi số giỏ', 'slow', 'O(n · x)',
      'Start with as many baskets as there are gems of the rarest kind, and try one less each time. With a billion gems this is hopeless.',
      'Bắt đầu với số giỏ bằng số viên của loại hiếm nhất, rồi mỗi lần thử bớt một giỏ. Với một tỉ viên ngọc thì vô vọng.', '''
n = int(input())
a = list(map(int, input().split()))
g = min(a)
while any(x % g != 0 for x in a):
    g = g - 1
print(g)
print(*[x // g for x in a])
'''),
     ('Euclid for the whole list', 'Ơ-clít cho cả danh sách', 'best', 'O(n · log x)',
      'The greatest common divisor of three numbers is the one of the first two, together with the third. So go through the list and keep only one number.',
      'Ước chung lớn nhất của ba số chính là ước chung lớn nhất của hai số đầu, rồi kết hợp với số thứ ba. Vì vậy hãy đi qua danh sách và chỉ giữ một số.', '''
n = int(input())
a = list(map(int, input().split()))
g = a[0]
for x in a:
    while x != 0:
        g, x = x, g % x
print(g)
print(*[x // g for x in a])
'''),
     ('gcd with a star', 'gcd với dấu sao', 'best', 'O(n · log x)',
      '<code>gcd</code> takes as many numbers as you like. The star in <code>gcd(*a)</code> hands over the numbers of the list one by one.',
      '<code>gcd</code> nhận bao nhiêu số cũng được. Dấu sao trong <code>gcd(*a)</code> đưa từng số của danh sách vào hàm.', '''
from math import gcd
n = int(input())
a = list(map(int, input().split()))
g = gcd(*a)
print(g)
for x in a:
    print(x // g, end=" ")
'''))

ways('h11',
     ('Try every number', 'Thử mọi số', 'slow', 'O(n)',
      'Count all numbers from 1 to n that divide n. With ten billion dragons the loop never gets to the end.',
      'Đếm mọi số từ 1 đến n là ước của n. Với mười tỉ chú rồng, vòng lặp không bao giờ chạy đến cuối.', '''
n = int(input())
count = 0
for d in range(1, n + 1):
    if n % d == 0:
        count = count + 1
print(count)
'''),
     ('Count in pairs', 'Đếm theo cặp', 'best', 'O(√n)',
      'Every divisor d up to √n has a partner n ÷ d, so it counts twice. Only if n is a square number, the root is its own partner and counts once.',
      'Mỗi ước d không quá √n có một bạn là n ÷ d, nên tính hai lần. Chỉ khi n là số chính phương thì căn bậc hai là bạn của chính nó và chỉ tính một lần.', '''
n = int(input())
count = 0
d = 1
while d * d <= n:
    if n % d == 0:
        if d * d == n:
            count = count + 1
        else:
            count = count + 2
    d = d + 1
print(count)
'''),
     ('Multiply the powers of the primes', 'Nhân theo số mũ của số nguyên tố', 'best', 'O(√n)',
      'Split n into primes: 12 = 2 × 2 × 3. A divisor takes the 2 zero, one or two times, and the 3 zero times or once: 3 × 2 = 6 divisors. The number shrinks while you divide, so the loop often ends early.',
      'Tách n thành các số nguyên tố: 12 = 2 × 2 × 3. Một ước lấy số 2 không, một hoặc hai lần, và số 3 không hoặc một lần: 3 × 2 = 6 ước. Số n nhỏ dần khi chia, nên vòng lặp thường kết thúc sớm.', '''
n = int(input())
count = 1
d = 2
while d * d <= n:
    power = 0
    while n % d == 0:
        n = n // d
        power = power + 1
    count = count * (power + 1)
    d = d + 1
if n > 1:
    count = count * 2
print(count)
'''))

ways('h12',
     ('Try every length', 'Thử mọi độ dài', 'slow', 'O(n)',
      'Calculate the fence for every possible side from 1 to n, and keep the shortest one. That is right, but far too slow for ten billion fields.',
      'Tính hàng rào cho mọi cạnh có thể từ 1 đến n, và giữ lại hàng rào ngắn nhất. Cách này đúng, nhưng quá chậm với mười tỉ ô.', '''
n = int(input())
best = 1
for d in range(1, n + 1):
    if n % d == 0 and d + n // d < best + n // best:
        best = d
print(best, n // best, 2 * (best + n // best))
'''),
     ('The last divisor before the root', 'Ước cuối cùng trước căn bậc hai', 'best', 'O(√n)',
      'The closer both sides are, the shorter is the fence. So go up to √n and remember the last number that divides n.',
      'Hai cạnh càng gần nhau thì hàng rào càng ngắn. Vì vậy hãy đi đến √n và nhớ số cuối cùng là ước của n.', '''
n = int(input())
best = 1
d = 1
while d * d <= n:
    if n % d == 0:
        best = d
    d = d + 1
other = n // best
print(best, other, 2 * (best + other))
'''),
     ('Start at the root and go down', 'Bắt đầu từ căn bậc hai rồi đi xuống', 'best', 'O(√n)',
      'Start right at √n. The first number that divides n is already the answer. For a square number that is the very first one!',
      'Bắt đầu ngay tại √n. Số đầu tiên là ước của n đã là đáp án. Với số chính phương thì đó chính là số đầu tiên!', '''
from math import isqrt
n = int(input())
d = isqrt(n)
while n % d != 0:
    d = d - 1
print(d, n // d, 2 * (d + n // d))
'''))

ways('h13',
     ('Divide until 1 is left', 'Chia cho đến khi còn 1', 'slow', 'O(n)',
      'Divide by 2 as long as possible, then by 3, and so on, until 1 is left. For a giant prime number the loop has to count up to the number itself.',
      'Chia cho 2 chừng nào còn chia hết, rồi cho 3, và cứ thế, cho đến khi còn 1. Với một số nguyên tố khổng lồ, vòng lặp phải đếm đến chính số đó.', '''
n = int(input())
d = 2
while n > 1:
    if n % d == 0:
        print(d)
        n = n // d
    else:
        d = d + 1
'''),
     ('Stop at the root of the rest', 'Dừng ở căn bậc hai của phần còn lại', 'best', 'O(√n)',
      'Once d × d is greater than the rest, the rest can’t be split any more: it is a prime number itself, so print it at the end. The numbers 4, 6, 9, … never divide, because their prime factors are already gone.',
      'Khi d × d lớn hơn phần còn lại thì phần còn lại không tách được nữa: chính nó là số nguyên tố, nên in nó ở cuối. Các số 4, 6, 9, … không bao giờ chia hết, vì các thừa số nguyên tố của chúng đã bị lấy đi rồi.', '''
n = int(input())
d = 2
while d * d <= n:
    while n % d == 0:
        print(d)
        n = n // d
    d = d + 1
if n > 1:
    print(n)
'''))
