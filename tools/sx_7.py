# Ways to solve World 7, Windmill Valley, levels g1 to g13 (see sx.py), from the slowest to the fastest.
from sx import ways

ways('g1',
     ('while True and break', 'while True và break', 'best', 'O(n)',
      'The loop seems to go on forever, but <code>break</code> leaves it as soon as a 0 is read. So the line with <code>input()</code> is needed only once.',
      'Vòng lặp trông như chạy mãi, nhưng <code>break</code> thoát ra ngay khi đọc được số 0. Vì vậy dòng có <code>input()</code> chỉ cần viết một lần.', '''
count = 0
total = 0
while True:
    x = int(input())
    if x == 0:
        break
    count = count + 1
    total = total + x
print(count, total)
'''),
     ('Read ahead', 'Đọc trước một số', 'best', 'O(n)',
      'Read the first number before the loop, and the next one at the end of every round. So the condition always looks at a fresh number, and the 0 is never counted.',
      'Đọc số đầu tiên trước vòng lặp, và đọc số tiếp theo ở cuối mỗi vòng. Vì vậy điều kiện luôn nhìn vào một số mới, và số 0 không bao giờ bị đếm.', '''
count = 0
total = 0
x = int(input())
while x != 0:
    count = count + 1
    total = total + x
    x = int(input())
print(count, total)
'''))

ways('g2',
     ('Leave the loop with break', 'Thoát vòng lặp bằng break', 'best', 'O(n)',
      'Read a guess in every round. The three cases stand in one <code>if</code> chain, and only the right guess leads to <code>break</code>.',
      'Mỗi vòng đọc một lần đoán. Ba trường hợp nằm trong một chuỗi <code>if</code>, và chỉ lần đoán đúng mới dẫn đến <code>break</code>.', '''
secret = int(input())
while True:
    guess = int(input())
    if guess < secret:
        print("HIGHER")
    elif guess > secret:
        print("LOWER")
    else:
        print("OPEN")
        break
'''),
     ('While the guess is wrong', 'Chừng nào còn đoán sai', 'best', 'O(n)',
      'The condition says it in plain words: go on while <code>guess != secret</code>. After the loop, the guess must be right, so print OPEN.',
      'Điều kiện nói rất rõ: đi tiếp chừng nào <code>guess != secret</code>. Sau vòng lặp thì chắc chắn đã đoán đúng, nên in OPEN.', '''
secret = int(input())
guess = int(input())
while guess != secret:
    if secret > guess:
        print("HIGHER")
    else:
        print("LOWER")
    guess = int(input())
print("OPEN")
'''))

ways('g3',
     ('for with break', 'for với break', 'best', 'O(n)',
      'Go through the sacks. The first one that is too heavy for the rest of the cart stops the loop, even if a lighter sack comes later.',
      'Đi qua từng bao. Bao đầu tiên quá nặng so với chỗ còn lại trên xe sẽ dừng vòng lặp, kể cả khi sau đó có bao nhẹ hơn.', '''
m = int(input())
n = int(input())
a = list(map(int, input().split()))
sacks = 0
total = 0
for x in a:
    if total + x > m:
        break
    total = total + x
    sacks = sacks + 1
print(sacks, total)
'''),
     ('while with two conditions', 'while với hai điều kiện', 'best', 'O(n)',
      'Go on while there is another sack <b>and</b> it still fits. The order matters: first check <code>i &lt; n</code>, otherwise <code>a[i]</code> might not exist.',
      'Đi tiếp chừng nào còn bao <b>và</b> bao đó vẫn chất được. Thứ tự rất quan trọng: kiểm tra <code>i &lt; n</code> trước, nếu không thì <code>a[i]</code> có thể không tồn tại.', '''
m = int(input())
n = int(input())
a = list(map(int, input().split()))
i = 0
total = 0
while i < n and total + a[i] <= m:
    total = total + a[i]
    i = i + 1
print(i, total)
'''))

ways('g4',
     ('Minute by minute', 'Từng phút một', 'ok', 'O(d ÷ (a − b))',
      'Let both of them run. Every minute the gap gets a − b meters smaller, until it is gone. First check a &gt; b, or the loop never ends.',
      'Cứ để cả hai chạy. Mỗi phút khoảng cách giảm a − b mét, cho đến khi không còn nữa. Phải kiểm tra a &gt; b trước, nếu không vòng lặp sẽ chạy mãi.', '''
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
'''),
     ('Divide and round up', 'Chia rồi làm tròn lên', 'best', 'O(1)',
      'The answer is d ÷ (a − b), rounded up. <code>//</code> rounds down, so first add a − b − 1: then every rest gives one more minute.',
      'Đáp án là d ÷ (a − b), làm tròn lên. <code>//</code> làm tròn xuống, nên trước đó hãy cộng thêm a − b − 1: khi đó phần dư nào cũng thành thêm một phút.', '''
d = int(input())
a = int(input())
b = int(input())
if a <= b:
    print("NEVER")
else:
    faster = a - b
    print((d + faster - 1) // faster)
'''))

ways('g5',
     ('One swap at a time', 'Mỗi lần đổi một chai', 'slow', 'O(n ÷ k)',
      'Give away k empty bottles, get one full bottle, drink it: now there is one more empty one. With a billion bottles there are up to a billion swaps.',
      'Đưa k vỏ chai, nhận một chai đầy, uống nó: bây giờ lại có thêm một vỏ. Với một tỉ chai thì phải đổi đến cả tỉ lần.', '''
n = int(input())
k = int(input())
total = n
empty = n
while empty >= k:
    empty = empty - k + 1
    total = total + 1
print(total)
'''),
     ('Swap as many as possible', 'Đổi nhiều nhất có thể', 'ok', 'O(log n)',
      'Swap all empty bottles at once: that gives <code>empty // k</code> full ones, and <code>empty % k</code> are left over. The number shrinks very fast, so only a few rounds are needed.',
      'Đổi tất cả vỏ chai cùng một lúc: được <code>empty // k</code> chai đầy, và còn dư <code>empty % k</code> vỏ. Số vỏ giảm rất nhanh, nên chỉ cần vài vòng.', '''
n = int(input())
k = int(input())
total = n
empty = n
while empty >= k:
    new = empty // k
    total = total + new
    empty = empty % k + new
print(total)
'''),
     ('Count the swaps', 'Đếm số lần đổi', 'best', 'O(1)',
      'Every swap costs k empty bottles and gives one back, so it uses up k − 1 of them. At least one empty bottle is always left in the end. So there are (n − 1) // (k − 1) swaps.',
      'Mỗi lần đổi mất k vỏ và nhận lại một, tức là tốn k − 1 vỏ. Cuối cùng luôn còn lại ít nhất một vỏ. Vậy có (n − 1) // (k − 1) lần đổi.', '''
n = int(input())
k = int(input())
if n == 0:
    print(0)
else:
    print(n + (n - 1) // (k - 1))
'''))

ways('g6',
     ('Use the text of the number', 'Dùng chuỗi của số', 'best', 'O(digits)',
      '<code>str(abs(n))</code> turns the number, without a minus sign, into text: its length is the number of digits. Every character becomes a number again with <code>int(c)</code>. The 0 needs no extra case.',
      '<code>str(abs(n))</code> bỏ dấu trừ rồi đổi số thành chuỗi: độ dài của nó là số chữ số. Mỗi ký tự lại thành số nhờ <code>int(c)</code>. Số 0 không cần xử lý riêng.', '''
n = int(input())
text = str(abs(n))
print(len(text), sum(int(c) for c in text))
'''),
     ('Take digits from the end', 'Lấy chữ số từ cuối', 'best', 'O(digits)',
      '<code>n % 10</code> is the last digit, <code>n // 10</code> is the number without it. The loop does not run for 0, but 0 has one digit, so it is a case of its own. <code>abs</code> takes a minus sign away first: below 0, this loop would not run at all.',
      '<code>n % 10</code> là chữ số cuối, <code>n // 10</code> là số còn lại khi bỏ nó đi. Với số 0 thì vòng lặp không chạy, nhưng 0 có một chữ số, nên đó là một trường hợp riêng. <code>abs</code> bỏ dấu trừ trước tiên: với số âm, vòng lặp này sẽ không chạy lần nào.', '''
n = int(input())
n = abs(n)
if n == 0:
    print(1, 0)
else:
    count = 0
    total = 0
    while n > 0:
        count = count + 1
        total = total + n % 10
        n = n // 10
    print(count, total)
'''))

ways('g7',
     ('Turn the text around', 'Đảo ngược chuỗi', 'best', 'O(digits)',
      '<code>[::-1]</code> reads a text backwards. <code>int</code> drops the zeros at the front all by itself. Only a minus sign must not be turned around: take it away with <code>abs</code>, and put it back later.',
      '<code>[::-1]</code> đọc chuỗi từ cuối về đầu. <code>int</code> tự bỏ các số 0 ở đầu. Riêng dấu trừ thì không được đảo: hãy bỏ nó đi bằng <code>abs</code>, rồi đặt lại sau.', '''
n = int(input())
mirror = int(str(abs(n))[::-1])
if n < 0:
    mirror = -mirror
print(n + mirror)
'''),
     ('Build the mirror image', 'Tự tạo số phản chiếu', 'best', 'O(digits)',
      'Take the last digit of n and hang it onto the mirror number: times 10 makes room for it. Keep n itself, because it is needed for the sum. The loop works without a minus sign, and the mirror number gets it back at the end.',
      'Lấy chữ số cuối của n và gắn nó vào số phản chiếu: nhân 10 để tạo chỗ cho nó. Hãy giữ lại chính n, vì còn cần nó để cộng. Vòng lặp làm việc với số không có dấu trừ, và cuối cùng số phản chiếu được trả lại dấu đó.', '''
n = int(input())
rest = abs(n)
mirror = 0
while rest > 0:
    mirror = mirror * 10 + rest % 10
    rest = rest // 10
if n < 0:
    mirror = -mirror
print(n + mirror)
'''))

ways('g8',
     ('Harvest day by day', 'Gặt từng ngày một', 'ok', 'O(∛n)',
      'Add 1, 4, 9, 16, … until there are enough sacks. The harvest grows quickly: for 10¹⁵ sacks about 144 000 days are enough.',
      'Cộng 1, 4, 9, 16, … cho đến khi đủ bao. Số bao tăng rất nhanh: với 10¹⁵ bao thì khoảng 144 000 ngày là đủ.', '''
n = int(input())
day = 0
total = 0
while total < n:
    day = day + 1
    total = total + day * day
print(day)
'''),
     ('Search with a formula', 'Tìm kiếm với công thức', 'best', 'O(log n)',
      'After d days there are d × (d + 1) × (2d + 1) ÷ 6 sacks. First double the number of days until it is enough. Then cut the range in half again and again to find the first day that is enough. <code>low</code> is always too few days, so it starts at −1: even 0 days can be enough.',
      'Sau d ngày có d × (d + 1) × (2d + 1) ÷ 6 bao. Đầu tiên nhân đôi số ngày cho đến khi đủ. Sau đó chia đôi khoảng tìm kiếm liên tục để tìm ngày đầu tiên đủ bao. <code>low</code> luôn là số ngày chưa đủ, nên nó bắt đầu từ −1: có khi 0 ngày đã đủ.', '''
n = int(input())

def sacks(d):
    return d * (d + 1) * (2 * d + 1) // 6

high = 1
while sacks(high) < n:
    high = high * 2
low = -1
while high - low > 1:
    middle = (low + high) // 2
    if sacks(middle) < n:
        low = middle
    else:
        high = middle
print(high)
'''))

ways('g9',
     ('Write down every height', 'Ghi lại mọi độ cao', 'ok', 'O(steps)',
      'Collect all heights in a list. In the end, its length and its maximum give the answer. That is easy to understand, but the list uses memory.',
      'Gom mọi độ cao vào một danh sách. Cuối cùng, độ dài và số lớn nhất của nó cho đáp án. Cách này dễ hiểu, nhưng danh sách tốn bộ nhớ.', '''
n = int(input())
path = [n]
while path[-1] != 1:
    x = path[-1]
    if x % 2 == 0:
        path.append(x // 2)
    else:
        path.append(3 * x + 1)
print(len(path) - 1, max(path))
'''),
     ('Only two extra variables', 'Chỉ thêm hai biến', 'best', 'O(steps)',
      'Count the steps, and remember the highest height so far. The highest one starts with n, because the start counts, too. Nobody knows a formula for the number of steps, so you have to walk the whole way.',
      'Đếm số bước, và nhớ độ cao lớn nhất cho đến nay. Nó bắt đầu bằng n, vì điểm xuất phát cũng được tính. Chưa ai biết công thức cho số bước, nên phải đi hết cả chặng đường.', '''
n = int(input())
steps = 0
highest = n
while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = n * 3 + 1
    steps = steps + 1
    highest = max(highest, n)
print(steps, highest)
'''))

ways('g10',
     ('max and count for text', 'max và count cho chuỗi', 'best', 'O(digits)',
      'Characters can be compared like digits, so <code>max(text)</code> is the biggest digit. <code>count</code> says how many times it occurs. A minus sign comes before all digits in the order of characters, so it is never the biggest.',
      'Các ký tự so sánh được như chữ số, nên <code>max(text)</code> là chữ số lớn nhất. <code>count</code> cho biết nó xuất hiện bao nhiêu lần. Trong thứ tự ký tự, dấu trừ đứng trước mọi chữ số, nên nó không bao giờ là lớn nhất.', '''
n = int(input())
text = str(n)
best = max(text)
print(best, text.count(best))
'''),
     ('Best so far, with a counter', 'Lớn nhất cho đến nay và bộ đếm', 'best', 'O(digits)',
      'Take the digits from the end. A bigger digit starts a new count at 1, an equal one makes it grow. For 0 the loop does not run, so its count is set before. <code>abs</code> takes a minus sign away.',
      'Lấy từng chữ số từ cuối. Chữ số lớn hơn thì bắt đầu đếm lại từ 1, chữ số bằng nhau thì đếm thêm. Với số 0 thì vòng lặp không chạy, nên bộ đếm được đặt sẵn từ trước. <code>abs</code> bỏ dấu trừ đi.', '''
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
'''))

ways('g11',
     ('Replace the digit in the text', 'Thay chữ số trong chuỗi', 'best', 'O(digits)',
      '<code>replace</code> puts nothing in the place of every broken digit. If the text is empty after that, no digit was left. <code>int</code> removes zeros at the front. A minus sign is taken away first and put back at the end.',
      '<code>replace</code> thay mỗi chữ số bị hỏng bằng chuỗi rỗng. Nếu sau đó chuỗi rỗng thì không còn chữ số nào. <code>int</code> bỏ các số 0 ở đầu. Dấu trừ được bỏ đi trước rồi đặt lại ở cuối.', '''
n = int(input())
d = int(input())
text = str(abs(n)).replace(str(d), "")
if text == "":
    print("EMPTY")
elif n < 0:
    print(-int(text))
else:
    print(int(text))
'''),
     ('Put the good digits together', 'Ghép các chữ số còn tốt', 'best', 'O(digits)',
      'Take the digits from the end. Each good one is added at the next free place: ones, tens, hundreds, … The loop checks <code>rest == 0</code> only at the end, so the number 0 gets one round, too.',
      'Lấy từng chữ số từ cuối. Mỗi chữ số tốt được cộng vào hàng còn trống tiếp theo: đơn vị, chục, trăm, … Vòng lặp chỉ kiểm tra <code>rest == 0</code> ở cuối, nên số 0 cũng được một vòng.', '''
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
'''))

ways('g12',
     ('Add the digits with str', 'Cộng chữ số bằng str', 'best', 'O(digits)',
      'One line adds up all digits, and the <code>while</code> loop repeats it. Even a number with 19 digits has a digit sum of at most 171, so there are never more than 3 rounds here. <code>abs</code> takes a minus sign away first.',
      'Một dòng cộng mọi chữ số, và vòng lặp <code>while</code> lặp lại việc đó. Ngay cả số có 19 chữ số cũng chỉ có tổng chữ số nhiều nhất là 171, nên ở đây không bao giờ quá 3 lượt. <code>abs</code> bỏ dấu trừ trước tiên.', '''
n = int(input())
n = abs(n)
rounds = 0
while n > 9:
    n = sum(int(c) for c in str(n))
    rounds = rounds + 1
print(rounds, n)
'''),
     ('A loop inside a loop', 'Vòng lặp trong vòng lặp', 'best', 'O(digits)',
      'The inner loop eats up the number digit by digit and builds the sum. Then the sum becomes the new number, and the outer loop checks if it still has more than one digit.',
      'Vòng lặp bên trong lấy dần từng chữ số của số đó và cộng lại. Sau đó tổng trở thành số mới, và vòng lặp bên ngoài kiểm tra xem nó còn nhiều hơn một chữ số không.', '''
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
'''))

ways('g13',
     ('Cut the text into three parts', 'Cắt chuỗi thành ba phần', 'best', 'O(digits)',
      'The first character, the last one, and everything between them: <code>s[1:-1]</code>. Put them together again in the new order. A number with one digit has no two ends, so it stays as it is. The minus sign is no digit: take it away first, and put it back at the end.',
      'Ký tự đầu, ký tự cuối, và tất cả ở giữa: <code>s[1:-1]</code>. Ghép chúng lại theo thứ tự mới. Số có một chữ số không có hai đầu, nên giữ nguyên. Dấu trừ không phải là chữ số: hãy bỏ nó đi trước, rồi đặt lại ở cuối.', '''
n = int(input())
s = str(abs(n))
if len(s) > 1:
    s = s[-1] + s[1:-1] + s[0]
if n < 0:
    print(-int(s))
else:
    print(int(s))
'''),
     ('Only with arithmetic', 'Chỉ dùng phép tính', 'best', 'O(digits)',
      'The loop finds the value of the first place: 10 000 for 12345. Take both ends away, and add them again at the other place. With one digit, both ends are the same digit: it is taken away twice and added twice. All of this happens without the minus sign.',
      'Vòng lặp tìm giá trị của hàng đầu tiên: 10 000 với số 12345. Trừ hai đầu đi, rồi cộng lại vào hàng kia. Nếu chỉ có một chữ số thì hai đầu là một: nó bị trừ hai lần và được cộng hai lần. Tất cả đều được làm khi đã bỏ dấu trừ.', '''
n = int(input())
m = abs(n)
place = 1
while m // place >= 10:
    place = place * 10
first = m // place
last = m % 10
m = m - first * place - last + last * place + first
if n < 0:
    m = -m
print(m)
'''))
