# Ways to solve World 8, Prime Volcano, levels h14 to h26 (see sx.py), from the slowest to the fastest.
from sx import ways

ways('h14',
     ('Write down the row', 'Viết ra dãy số', 'ok', 'O(log n)',
      'Collect the row in a list, until its last number is at least n. If the last number is n, the length of the list is its place. The numbers grow so fast that even 10¹⁸ needs only 87 of them.',
      'Gom dãy số vào một danh sách, cho đến khi số cuối cùng ít nhất bằng n. Nếu số cuối là n thì độ dài danh sách chính là vị trí của nó. Các số tăng rất nhanh, nên ngay cả 10¹⁸ cũng chỉ cần 87 số.', '''
n = int(input())
row = [1, 2]
while row[-1] < n:
    row.append(row[-1] + row[-2])
if n in row:
    print(row.index(n) + 1)
else:
    print("NO")
'''),
     ('Two variables', 'Hai biến', 'best', 'O(log n)',
      'Only the current number and the next one are needed. In every round, both move one place on. When the current number has reached n or jumped over it, the search is over.',
      'Chỉ cần số hiện tại và số tiếp theo. Mỗi vòng, cả hai tiến thêm một vị trí. Khi số hiện tại đạt đến n hoặc nhảy qua n thì việc tìm kiếm kết thúc.', '''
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
'''))

ways('h15',
     ('Check every number', 'Kiểm tra từng số', 'ok', 'O((b − a) · √b)',
      'A function checks a single number, and the loop asks it for every number from a to b. The function stops at the square root.',
      'Một hàm kiểm tra từng số một, và vòng lặp hỏi nó về mỗi số từ a đến b. Hàm dừng lại ở căn bậc hai.', '''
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
'''),
     ('The sieve of Eratosthenes', 'Sàng Eratosthenes', 'best', 'O(b · log log b)',
      'Write down all numbers up to b and cross out: from 4 on every second one, from 9 on every third one, … What is left is prime. This trick is more than 2000 years old, and nothing is divided at all!',
      'Viết ra mọi số đến b rồi gạch bỏ: từ 4 trở đi cứ hai số gạch một, từ 9 trở đi cứ ba số gạch một, … Những số còn lại là số nguyên tố. Mẹo này đã hơn 2000 năm tuổi, và không cần phép chia nào!', '''
a = int(input())
b = int(input())
prime = [True] * (b + 1)
d = 2
while d * d <= b:
    if prime[d]:
        for x in range(d * d, b + 1, d):
            prime[x] = False
    d = d + 1
count = 0
for x in range(max(a, 2), b + 1):
    if prime[x]:
        count = count + 1
print(count)
'''))

ways('h16',
     ('Add up all smaller divisors', 'Cộng mọi ước nhỏ hơn', 'ok', 'O(a + b)',
      'The function tries every smaller number. Both sums must fit: if a leads to b, b does not have to lead back to a.',
      'Hàm thử mọi số nhỏ hơn. Cả hai tổng đều phải khớp: nếu từ a đến được b thì chưa chắc từ b quay lại được a.', '''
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
'''),
     ('Add the divisors in pairs', 'Cộng ước theo cặp', 'best', 'O(√a + √b)',
      'Go only up to the square root, and add every divisor together with its partner. Taking away n in the end leaves the smaller ones.',
      'Chỉ đi đến căn bậc hai, và cộng mỗi ước cùng với bạn của nó. Cuối cùng trừ n đi thì còn lại các ước nhỏ hơn.', '''
a = int(input())
b = int(input())

def divisor_sum(n):
    total = 0
    d = 1
    while d * d <= n:
        if n % d == 0:
            total = total + d
            if d * d != n:
                total = total + n // d
        d = d + 1
    return total - n

if divisor_sum(a) == b and divisor_sum(b) == a:
    print("YES")
else:
    print("NO")
'''))

ways('h17',
     ('Go up one by one', 'Đi lên từng số một', 'ok', 'O(k · √n)',
      'Check p and p + 2 for p = n + 1, n + 2, … Here k is how many numbers you have to try. Python only checks the second number if the first one is prime.',
      'Kiểm tra p và p + 2 với p = n + 1, n + 2, … Ở đây k là số lượng số phải thử. Python chỉ kiểm tra số thứ hai nếu số thứ nhất là số nguyên tố.', '''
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
'''),
     ('Only around multiples of 6', 'Chỉ quanh các bội của 6', 'best', 'O(k · √n)',
      'Between the twins stands an even number, and it must also be a multiple of 3, because one of three numbers in a row always is. So, except for 3 and 5, all twins stand around a multiple of 6. You can jump in steps of 6!',
      'Giữa hai số sinh đôi là một số chẵn, và nó cũng phải là bội của 3, vì trong ba số liên tiếp luôn có một bội của 3. Vậy trừ 3 và 5, mọi cặp sinh đôi đều đứng quanh một bội của 6. Bạn có thể nhảy từng bước 6!', '''
n = int(input())

def is_prime(x):
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d = d + 1
    return x > 1

if n < 3:
    print(3, 5)
else:
    middle = (n + 7) // 6 * 6
    while not (is_prime(middle - 1) and is_prime(middle + 1)):
        middle = middle + 6
    print(middle - 1, middle + 1)
'''))

ways('h18',
     ('Try every divisor', 'Thử mọi ước số', 'slow', 'O(n)',
      'Check every shorter number, but look for divisors all the way up to the number. A super prime with 8 digits needs 74 million rounds. For 0 and negative numbers the loop does not run, so <code>ok</code> starts with <code>n &gt; 0</code>.',
      'Kiểm tra từng số ngắn hơn, nhưng tìm ước đến tận chính số đó. Một số siêu nguyên tố có 8 chữ số cần 74 triệu vòng. Với 0 và số âm, vòng lặp không chạy, nên <code>ok</code> bắt đầu bằng <code>n &gt; 0</code>.', '''
n = int(input())
ok = n > 0
while n > 0:
    d = 2
    while d < n and n % d != 0:
        d = d + 1
    if d != n:
        ok = False
    n = n // 10
if ok:
    print("YES")
else:
    print("NO")
'''),
     ('Stop at the square root', 'Dừng ở căn bậc hai', 'best', 'O(√n)',
      'The function <code>is_prime</code> stops at the square root. The numbers get ten times smaller in every step, so nearly all the work is in the first check. <code>ok</code> starts with <code>n &gt; 0</code>, because 0 and negative numbers are never prime.',
      'Hàm <code>is_prime</code> dừng ở căn bậc hai. Mỗi bước số nhỏ đi mười lần, nên gần như toàn bộ công việc nằm ở lần kiểm tra đầu tiên. <code>ok</code> bắt đầu bằng <code>n &gt; 0</code>, vì 0 và số âm không bao giờ là số nguyên tố.', '''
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
'''),
     ('Start with the first digit', 'Bắt đầu từ chữ số đầu tiên', 'best', 'O(√n)',
      'Check the short numbers first: 7, 73, 733, 7331. Most numbers fail right at the start, and <code>all</code> stops at the first one that is not prime. <code>n &gt; 0</code> comes first, because a minus sign alone is not a number.',
      'Kiểm tra số ngắn trước: 7, 73, 733, 7331. Phần lớn các số bị loại ngay từ đầu, và <code>all</code> dừng lại ở số đầu tiên không phải số nguyên tố. <code>n &gt; 0</code> đứng trước, vì riêng dấu trừ thì không phải là một số.', '''
def is_prime(x):
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d = d + 1
    return x > 1

n = int(input())
s = str(n)
if n > 0 and all(is_prime(int(s[:i])) for i in range(1, len(s) + 1)):
    print("YES")
else:
    print("NO")
'''))

ways('h19',
     ('Look for divisors up to the end', 'Tìm ước đến tận cuối', 'slow', 'O(n)',
      'Search for p from 2 on, but check the primes with a loop up to the number itself. For a billion, the second number alone takes a billion rounds.',
      'Tìm p từ 2 trở lên, nhưng kiểm tra số nguyên tố bằng vòng lặp chạy đến chính số đó. Với một tỉ thì riêng số thứ hai đã mất một tỉ vòng.', '''
n = int(input())

def is_prime(x):
    d = 2
    while d < x and x % d != 0:
        d = d + 1
    return d == x

p = 2
while not (is_prime(p) and is_prime(n - p)):
    p = p + 1
print(p, n - p)
'''),
     ('Stop at the square root', 'Dừng ở căn bậc hai', 'best', 'O(k · √n)',
      'The second number is n − p, so only p is unknown. Here k is how many numbers you try: luckily, one of the two primes is always very small. Up to a million, it is never greater than 523.',
      'Số thứ hai là n − p, nên chỉ có p là chưa biết. Ở đây k là số lượng số phải thử: may mắn là một trong hai số nguyên tố luôn rất nhỏ. Với n đến một triệu, nó không bao giờ lớn hơn 523.', '''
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
'''))

ways('h20',
     ('Give up after n rounds', 'Bỏ cuộc sau n vòng', 'ok', 'O(n)',
      'There are only n different remainders. So after n rounds they repeat, and if no 0 has come until then, it never will.',
      'Chỉ có n số dư khác nhau. Vì vậy sau n vòng chúng sẽ lặp lại, và nếu đến lúc đó chưa có số 0 thì sẽ không bao giờ có.', '''
n = int(input())
r = 0
for ones in range(1, n + 1):
    r = (r * 10 + 1) % n
    if r == 0:
        print(ones)
        break
else:
    print("NEVER")
'''),
     ('First check 2 and 5', 'Kiểm tra 2 và 5 trước', 'best', 'O(n)',
      'A number that ends in 1 can’t be divided by 2 or by 5. For all other n there is always an answer. Keep only the remainder: then the numbers stay small, even if the real one has 99 988 digits.',
      'Số tận cùng là 1 không thể chia hết cho 2 hay cho 5. Với mọi n khác thì luôn có đáp án. Chỉ giữ lại số dư: khi đó các số luôn nhỏ, dù số thật có đến 99 988 chữ số.', '''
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
'''))

ways('h21',
     ('Try all divisors of all numbers', 'Thử mọi ước của mọi số', 'slow', 'O(n²)',
      'Count the divisors of 1, 2, 3, … with a loop up to the number itself. For 64 faces the answer is 7560, and that makes 28 million rounds.',
      'Đếm ước của 1, 2, 3, … bằng vòng lặp chạy đến chính số đó. Với 64 mặt thì đáp án là 7560, và như vậy mất 28 triệu vòng.', '''
k = int(input())
n = 0
faces = 0
while faces < k:
    n = n + 1
    faces = 0
    for d in range(1, n + 1):
        if n % d == 0:
            faces = faces + 1
print(n)
'''),
     ('Count in pairs', 'Đếm theo cặp', 'ok', 'O(n · √n)',
      'The function stops at the square root and counts every divisor together with its partner. Here n is the answer, the number at which the search ends.',
      'Hàm dừng ở căn bậc hai và đếm mỗi ước cùng với bạn của nó. Ở đây n là đáp án, số mà việc tìm kiếm kết thúc.', '''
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
'''),
     ('Let the divisors do the counting', 'Để các ước tự đếm', 'best', 'O(n · log n)',
      'Turn it around, like in a sieve: the 1 gives a face to every number, the 2 to every second one, the 3 to every third one, … Nothing is divided. If no number has enough faces yet, double the list.',
      'Làm ngược lại, giống như cái sàng: số 1 cho mọi số một mặt, số 2 cho cứ mỗi hai số một mặt, số 3 cho cứ mỗi ba số, … Không cần phép chia nào. Nếu chưa có số nào đủ mặt thì tăng gấp đôi danh sách.', '''
k = int(input())
size = 100
faces = [0]
while max(faces) < k:
    size = size * 2
    faces = [0] * size
    for d in range(1, size):
        for x in range(d, size, d):
            faces[x] = faces[x] + 1
n = 1
while faces[n] < k:
    n = n + 1
print(n)
'''))

ways('h22',
     ('Try all sides up to the root', 'Thử mọi cạnh đến căn bậc hai', 'ok', 'O(√n)',
      'Go through all a with a × a ≤ n. The last one whose square divides n is the biggest. For ten billion these are 100 000 rounds.',
      'Đi qua mọi a thỏa mãn a × a ≤ n. Số cuối cùng có bình phương là ước của n chính là số lớn nhất. Với mười tỉ thì có 100 000 vòng.', '''
n = int(input())
best = 1
a = 1
while a * a <= n:
    if n % (a * a) == 0:
        best = a
    a = a + 1
print(best, n // (best * best))
'''),
     ('Take the number apart', 'Tách nhỏ con số', 'best', 'O(∛n)',
      'Take out every factor d: in pairs it goes into a, a single one goes into b. You can stop as soon as d × d × d is greater than the rest. Then the rest has at most two prime factors, and it is either a square or it has no square inside at all. For ten billion these are only about 2000 rounds.',
      'Lấy ra từng thừa số d: đi thành cặp thì vào a, lẻ một mình thì vào b. Có thể dừng ngay khi d × d × d lớn hơn phần còn lại. Khi đó phần còn lại có nhiều nhất hai thừa số nguyên tố, và nó hoặc là số chính phương, hoặc không chứa hình vuông nào. Với mười tỉ thì chỉ cần khoảng 2000 vòng.', '''
from math import isqrt
n = int(input())
a = 1
b = 1
d = 2
while d * d * d <= n:
    while n % (d * d) == 0:
        a = a * d
        n = n // (d * d)
    if n % d == 0:
        b = b * d
        n = n // d
    d = d + 1
root = isqrt(n)
if root * root == n:
    print(a * root, b)
else:
    print(a, b * n)
'''))

ways('h23',
     ('Ask every number', 'Hỏi từng số', 'slow', 'O(n · log n)',
      'Two numbers are strangers if their greatest common divisor is 1. Checking all numbers from 1 to n works for small n, but not for ten billion.',
      'Hai số xa lạ với nhau nếu ước chung lớn nhất của chúng là 1. Kiểm tra mọi số từ 1 đến n thì được với n nhỏ, nhưng không được với mười tỉ.', '''
from math import gcd
n = int(input())
count = 0
for x in range(1, n + 1):
    if gcd(x, n) == 1:
        count = count + 1
print(count)
'''),
     ('Take away the multiples of each prime', 'Bỏ đi bội của từng số nguyên tố', 'best', 'O(√n)',
      'If p is a prime factor of n, every p-th number has something in common with n. So <code>count // p</code> numbers must go. Do that once for every different prime factor. The mathematician Euler found this rule more than 250 years ago.',
      'Nếu p là một thừa số nguyên tố của n thì cứ p số lại có một số có điểm chung với n. Vì vậy <code>count // p</code> số phải bị bỏ đi. Làm như vậy một lần cho mỗi thừa số nguyên tố khác nhau. Nhà toán học Euler đã tìm ra quy tắc này hơn 250 năm trước.', '''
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
'''))

ways('h24',
     ('Multiply b times', 'Nhân b lần', 'slow', 'O(b)',
      'Take the remainder after every multiplication, so the number stays small. But with b = 10¹⁸ there are as many rounds as nobody can wait for.',
      'Lấy số dư sau mỗi phép nhân để số luôn nhỏ. Nhưng với b = 10¹⁸ thì có nhiều vòng đến mức không ai chờ nổi.', '''
a = int(input())
b = int(input())
m = int(input())
result = 1 % m
for i in range(b):
    result = result * a % m
print(result)
'''),
     ('Square and halve', 'Bình phương và chia đôi', 'best', 'O(log b)',
      'aᵇ is the same as (a × a) with half as many factors. If b is odd, one factor a goes into the result first. After every round b is halved, so 60 rounds are enough for 10¹⁸.',
      'aᵇ bằng (a × a) với một nửa số thừa số. Nếu b lẻ thì một thừa số a vào kết quả trước. Sau mỗi vòng b giảm một nửa, nên 60 vòng là đủ cho 10¹⁸.', '''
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
'''),
     ('pow with three numbers', 'pow với ba số', 'best', 'O(log b)',
      'Python has this trick built in: <code>pow(a, b, m)</code>. Computers use it every day to send secret messages over the internet.',
      'Python có sẵn mẹo này: <code>pow(a, b, m)</code>. Hằng ngày máy tính dùng nó để gửi tin nhắn bí mật qua internet.', '''
a = int(input())
b = int(input())
m = int(input())
print(pow(a, b, m))
'''))

ways('h25',
     ('Build every stair', 'Xếp từng chiếc cầu thang', 'slow', 'O(n)',
      'Start with every number, and add the next numbers until the sum is big enough. If it is exactly n, one more way is found. For ten billion stones there are far too many starts.',
      'Bắt đầu từ mỗi số, và cộng các số tiếp theo cho đến khi tổng đủ lớn. Nếu đúng bằng n thì tìm được thêm một cách. Với mười tỉ hòn đá thì có quá nhiều chỗ bắt đầu.', '''
n = int(input())
ways = 0
first = 1
last = 1
total = 1
while first * 2 < n:
    if total < n:
        last = last + 1
        total = total + last
    else:
        if total == n:
            ways = ways + 1
        total = total - first
        first = first + 1
print(ways)
'''),
     ('Go through the number of rows', 'Đi qua số hàng', 'ok', 'O(√n)',
      'With k rows, take away 1 + 2 + … + (k − 1) stones first. The rest must be the same for all rows, so it has to divide by k. After about √(2n) rows nothing is left.',
      'Với k hàng, trước hết bỏ đi 1 + 2 + … + (k − 1) hòn đá. Phần còn lại phải chia đều cho các hàng, nên phải chia hết cho k. Sau khoảng √(2n) hàng thì không còn gì.', '''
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
'''),
     ('Count the odd divisors', 'Đếm các ước lẻ', 'best', 'O(√n)',
      'A surprise: there are exactly as many ways as n has odd divisors, apart from the 1. For 15 these are 3, 5 and 15: three ways. So take out all factors 2 and count the divisors of the rest. That is why a power of 2 never works.',
      'Một điều bất ngờ: số cách đúng bằng số ước lẻ của n, trừ số 1. Với 15 thì đó là 3, 5 và 15: ba cách. Vì vậy hãy bỏ hết thừa số 2 rồi đếm ước của phần còn lại. Đó là lý do lũy thừa của 2 không bao giờ được.', '''
n = int(input())
while n % 2 == 0:
    n = n // 2
count = 0
d = 1
while d * d <= n:
    if n % d == 0:
        if d * d == n:
            count = count + 1
        else:
            count = count + 2
    d = d + 2
print(count - 1)
'''))

ways('h26',
     ('Without a stop at the root', 'Không dừng ở căn bậc hai', 'slow', 'O(n)',
      'Divide until 1 is left. The code is right, but if n is a giant prime number, d has to climb all the way up to it.',
      'Chia cho đến khi còn 1. Code này đúng, nhưng nếu n là số nguyên tố khổng lồ thì d phải leo lên tận số đó.', '''
n = int(input())
parts = []
d = 2
while n > 1:
    power = 0
    while n % d == 0:
        n = n // d
        power = power + 1
    if power == 1:
        parts.append(str(d))
    elif power > 1:
        parts.append(str(d) + "^" + str(power))
    d = d + 1
print(" * ".join(parts))
'''),
     ('Stop at the root of the rest', 'Dừng ở căn bậc hai của phần còn lại', 'best', 'O(√n)',
      'As in Prime Pieces: if d × d is greater than the rest, the rest is a prime number and comes at the end. The list <code>parts</code> collects the pieces, and <code>join</code> puts the stars only <b>between</b> them.',
      'Như trong màn Mảnh vỡ nguyên tố: nếu d × d lớn hơn phần còn lại thì phần còn lại là số nguyên tố và đứng cuối. Danh sách <code>parts</code> gom các mảnh, và <code>join</code> chỉ đặt dấu sao vào <b>giữa</b> chúng.', '''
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
'''))
