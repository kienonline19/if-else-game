# Ways to solve World 3, Arithmetic Archipelago (see sx.py), from the slowest to the fastest.
from sx import ways

ways('13',
     ('Compare the two jumps', 'So sánh hai bước nhảy', 'best', 'O(1)',
      'Work out both jumps, <code>b - a</code> and <code>c - b</code>, and check that they are equal.',
      'Tính cả hai bước nhảy, <code>b - a</code> và <code>c - b</code>, rồi kiểm tra xem chúng có bằng nhau không.', '''
a = int(input())
b = int(input())
c = int(input())
if b - a == c - b:
    print("YES")
else:
    print("NO")
'''),
     ('The middle is the average', 'Số ở giữa là trung bình cộng', 'best', 'O(1)',
      'b − a = c − b is the same as 2b = a + c: the middle stone is exactly halfway between the other two. No division, so nothing gets rounded.',
      'b − a = c − b cũng chính là 2b = a + c: viên đá ở giữa nằm đúng chính giữa hai viên kia. Không có phép chia nên không có gì bị làm tròn.', '''
a = int(input())
b = int(input())
c = int(input())
if 2 * b == a + c:
    print("YES")
else:
    print("NO")
'''))

ways('c1',
     ('Add the jump twice', 'Cộng bước nhảy hai lần', 'best', 'O(1)',
      'The jump is <code>d = b - a</code>. The next stones are one and two jumps after b.',
      'Bước nhảy là <code>d = b - a</code>. Hai viên tiếp theo cách b một và hai bước nhảy.', '''
a = int(input())
b = int(input())
d = b - a
print(b + d, b + 2 * d)
'''),
     ('Straight from a and b', 'Tính thẳng từ a và b', 'best', 'O(1)',
      'Put d = b − a into the formulas: b + d = 2b − a and b + 2d = 3b − 2a.',
      'Thay d = b − a vào công thức: b + d = 2b − a và b + 2d = 3b − 2a.', '''
a = int(input())
b = int(input())
print(2 * b - a, 3 * b - 2 * a)
'''))

ways('14',
     ('Hop stone by stone', 'Nhảy từng viên đá', 'slow', 'O(n)',
      'Start at a1 and add d, n − 1 times. With n = 10⁹ that is a billion additions: the judge stops it.',
      'Bắt đầu từ a1 và cộng d, n − 1 lần. Với n = 10⁹ là một tỉ phép cộng: máy chấm sẽ dừng nó lại.', '''
a1 = int(input())
d = int(input())
n = int(input())
x = a1
for i in range(n - 1):
    x = x + d
print(x)
'''),
     ('The n-th term formula', 'Công thức số hạng thứ n', 'best', 'O(1)',
      'From stone 1 to stone n there are n − 1 jumps of d, so add them all at once: <code>a1 + (n - 1) * d</code>.',
      'Từ viên 1 đến viên n có n − 1 bước nhảy d, nên cộng tất cả cùng lúc: <code>a1 + (n - 1) * d</code>.', '''
a1 = int(input())
d = int(input())
n = int(input())
print(a1 + (n - 1) * d)
'''))

ways('c2',
     ('Walk along the fence', 'Đi dọc hàng rào', 'slow', 'O(L ÷ d)',
      'Put a post at 0, then one every d metres, and the last one at the end. With L = 10⁹ and d = 1 that is a billion posts to place.',
      'Cắm một cọc ở 0, rồi cứ d mét một cọc, và cọc cuối ở điểm cuối. Với L = 10⁹ và d = 1 là phải cắm một tỉ cọc.', '''
L = int(input())
d = int(input())
x = 0
posts = 1
while x < L:
    x = x + d
    posts = posts + 1
print(posts)
'''),
     ('Full gaps, plus a short one', 'Các khoảng đủ, cộng một khoảng ngắn', 'ok', 'O(1)',
      '<code>L // d</code> full gaps need <code>L // d + 1</code> posts. If something is left over, a short last gap needs one more post.',
      '<code>L // d</code> khoảng đủ cần <code>L // d + 1</code> cọc. Nếu còn dư, khoảng cuối ngắn hơn cần thêm một cọc.', '''
L = int(input())
d = int(input())
posts = L // d + 1
if L % d != 0:
    posts = posts + 1
print(posts)
'''),
     ('Gaps rounded up, plus one', 'Số khoảng làm tròn lên, cộng một', 'best', 'O(1)',
      'The fence splits into L ÷ d gaps, rounded up, and a fence always has one more post than gaps: <code>(L + d - 1) // d + 1</code>.',
      'Hàng rào chia thành L ÷ d khoảng, làm tròn lên, và hàng rào luôn có số cọc nhiều hơn số khoảng một: <code>(L + d - 1) // d + 1</code>.', '''
L = int(input())
d = int(input())
print((L + d - 1) // d + 1)
'''))

ways('c3',
     ('List the whole parade', 'Liệt kê cả đoàn diễu hành', 'ok', 'O(n)',
      'Write down every turtle’s number, then take the middle of the list: index <code>n // 2</code>, counting from 0. Fine for 999 turtles.',
      'Ghi lại số của từng chú rùa, rồi lấy phần tử ở giữa danh sách: chỉ số <code>n // 2</code>, đếm từ 0. Ổn với 999 chú rùa.', '''
a = int(input())
d = int(input())
n = int(input())
parade = []
for i in range(n):
    parade.append(a + i * d)
print(parade[n // 2])
'''),
     ('Jump to the middle', 'Nhảy tới chính giữa', 'best', 'O(1)',
      'The middle turtle comes <code>(n - 1) // 2</code> jumps after the first one.',
      'Chú rùa ở giữa đứng sau chú đầu tiên <code>(n - 1) // 2</code> bước nhảy.', '''
a = int(input())
d = int(input())
n = int(input())
print(a + (n - 1) // 2 * d)
'''),
     ('Halfway between the ends', 'Chính giữa hai đầu', 'best', 'O(1)',
      'In an arithmetic progression the middle term is the average of the first and the last. n is odd, so a + last is even and <code>// 2</code> is exact.',
      'Trong cấp số cộng, số hạng ở giữa là trung bình cộng của số đầu và số cuối. n lẻ nên a + last là số chẵn và <code>// 2</code> chia hết.', '''
a = int(input())
d = int(input())
n = int(input())
last = a + (n - 1) * d
print((a + last) // 2)
'''))

ways('c4',
     ('Divide with /', 'Chia bằng /', 'ok', 'O(1)',
      '<code>/</code> gives a decimal number and <code>int</code> turns it back into a whole one. Fine for these small numbers, but decimals lose digits when numbers get huge.',
      '<code>/</code> cho ra số thập phân và <code>int</code> đổi lại thành số nguyên. Ổn với những số nhỏ ở đây, nhưng số thập phân sẽ mất chữ số khi số quá lớn.', '''
a = int(input())
b = int(input())
n = int(input())
print(int((b - a) / (n - 1)))
'''),
     ('Total change ÷ number of jumps', 'Tổng thay đổi ÷ số bước nhảy', 'best', 'O(1)',
      'From the first to the n-th turtle there are n − 1 jumps, and together they cover b − a. <code>//</code> keeps every number whole.',
      'Từ chú rùa đầu đến chú thứ n có n − 1 bước nhảy, và cộng lại chúng đi được b − a. <code>//</code> giữ mọi số là số nguyên.', '''
a = int(input())
b = int(input())
n = int(input())
print((b - a) // (n - 1))
'''))

ways('15',
     ('Try every number in between', 'Thử mọi số ở giữa', 'slow', 'O(|c − a|)',
      'Check each whole number between a and c. When they are two billion apart, that is far too many tries.',
      'Kiểm tra từng số nguyên giữa a và c. Khi chúng cách nhau hai tỉ thì có quá nhiều lần thử.', '''
a = int(input())
c = int(input())
b = min(a, c)
while b <= max(a, c) and b - a != c - b:
    b = b + 1
if b <= max(a, c):
    print(b)
else:
    print("NO")
'''),
     ('Half the distance', 'Một nửa khoảng cách', 'best', 'O(1)',
      'b sits halfway: a plus half of the distance <code>c - a</code>. That only works when the distance is even.',
      'b nằm chính giữa: bằng a cộng một nửa khoảng cách <code>c - a</code>. Chỉ làm được khi khoảng cách là số chẵn.', '''
a = int(input())
c = int(input())
gap = c - a
if gap % 2 == 0:
    print(a + gap // 2)
else:
    print("NO")
'''),
     ('The average', 'Trung bình cộng', 'best', 'O(1)',
      '2b = a + c, so b = (a + c) ÷ 2, which is a whole number exactly when a + c is even.',
      '2b = a + c, nên b = (a + c) ÷ 2, là số nguyên đúng khi a + c là số chẵn.', '''
a = int(input())
c = int(input())
if (a + c) % 2 == 0:
    print((a + c) // 2)
else:
    print("NO")
'''))

ways('c5',
     ('Say every number', 'Đọc từng số', 'slow', 'O(a ÷ d)',
      'Count down and keep the last number said. With a = 10⁹ and d = 1 the countdown is a billion numbers long.',
      'Đếm ngược và nhớ số cuối cùng được đọc. Với a = 10⁹ và d = 1 thì phải đếm ngược một tỉ số.', '''
a = int(input())
d = int(input())
count = 0
x = a
while x > 0:
    count = count + 1
    last = x
    x = x - d
print(count, last)
'''),
     ('Round up, then step back', 'Làm tròn lên, rồi lùi lại', 'ok', 'O(1)',
      'The countdown says a ÷ d numbers, rounded up. The last one is that many jumps minus one below a.',
      'Lần đếm ngược đọc a ÷ d số, làm tròn lên. Số cuối cùng thấp hơn a đúng số bước nhảy đó trừ một.', '''
a = int(input())
d = int(input())
count = (a + d - 1) // d
print(count, a - (count - 1) * d)
'''),
     ('Count from the bottom', 'Đếm từ dưới lên', 'best', 'O(1)',
      'Read backwards, the countdown is last, last + d, …, a, and last is between 1 and d. So a − 1 = (count − 1)·d + (last − 1): <code>//</code> and <code>%</code> of a − 1 give both answers.',
      'Đọc ngược lại, dãy là last, last + d, …, a, với last nằm trong khoảng từ 1 đến d. Vì vậy a − 1 = (count − 1)·d + (last − 1): <code>//</code> và <code>%</code> của a − 1 cho cả hai đáp án.', '''
a = int(input())
d = int(input())
print((a - 1) // d + 1, (a - 1) % d + 1)
'''))

ways('c6',
     ('Add the rows one by one', 'Cộng từng hàng', 'ok', 'O(n)',
      'Walk through the rows, adding each one to the total. Fine for 1000 rows.',
      'Đi qua từng hàng, cộng mỗi hàng vào tổng. Ổn với 1000 hàng.', '''
a = int(input())
d = int(input())
n = int(input())
seats = a
total = 0
for i in range(n):
    total = total + seats
    last = seats
    seats = seats + d
print(last, total)
'''),
     ('First plus last, n times, halved', 'Đầu cộng cuối, nhân n, chia đôi', 'best', 'O(1)',
      'Pair the first row with the last, the second with the second-to-last, and so on: every pair has a + last seats. n rows make n ÷ 2 pairs.',
      'Ghép hàng đầu với hàng cuối, hàng thứ hai với hàng áp chót, và cứ thế: mỗi cặp có a + last ghế. n hàng tạo thành n ÷ 2 cặp.', '''
a = int(input())
d = int(input())
n = int(input())
last = a + (n - 1) * d
print(last, (a + last) * n // 2)
'''))

ways('c7',
     ('Add the odd numbers', 'Cộng các số lẻ', 'slow', 'O(n)',
      'Add 1 + 3 + 5 + … one row at a time. A billion rows is too many.',
      'Cộng 1 + 3 + 5 + … từng hàng một. Một tỉ hàng là quá nhiều.', '''
n = int(input())
total = 0
for i in range(n):
    total = total + 2 * i + 1
print(total)
'''),
     ('The progression sum', 'Tổng cấp số cộng', 'ok', 'O(1)',
      'The rows are a progression from 1 to 2n − 1, so the total is n · (first + last) ÷ 2.',
      'Các hàng là một cấp số cộng từ 1 đến 2n − 1, nên tổng bằng n · (đầu + cuối) ÷ 2.', '''
n = int(input())
print(n * (1 + 2 * n - 1) // 2)
'''),
     ('It is a square!', 'Đó là một hình vuông!', 'best', 'O(1)',
      'A row of 2k − 1 blocks wraps around a (k − 1) × (k − 1) square like an L and makes it k × k. So n rows make an n × n square.',
      'Một hàng 2k − 1 khối ôm quanh hình vuông (k − 1) × (k − 1) như chữ L và biến nó thành k × k. Vì vậy n hàng tạo thành hình vuông n × n.', '''
n = int(input())
print(n * n)
'''))

ways('16',
     ('Try all six orders', 'Thử cả sáu thứ tự', 'ok', 'O(1)',
      'Three stones can be lined up in 6 orders. Check each one for equal jumps.',
      'Ba viên đá có thể xếp theo 6 thứ tự. Kiểm tra từng thứ tự xem các bước nhảy có bằng nhau không.', '''
a = int(input())
b = int(input())
c = int(input())
ok = False
for x, y, z in [(a, b, c), (a, c, b), (b, a, c), (b, c, a), (c, a, b), (c, b, a)]:
    if y - x == z - y:
        ok = True
if ok:
    print("YES")
else:
    print("NO")
'''),
     ('Sort first', 'Sắp xếp trước', 'best', 'O(1)',
      'A progression goes up (or down) step by step, so only the sorted order can work. Sort, then check once.',
      'Cấp số cộng tăng (hoặc giảm) đều từng bước, nên chỉ thứ tự đã sắp xếp mới có thể đúng. Sắp xếp rồi kiểm tra một lần.', '''
a = int(input())
b = int(input())
c = int(input())
x, y, z = sorted([a, b, c])
if y - x == z - y:
    print("YES")
else:
    print("NO")
'''),
     ('One is the average', 'Một số là trung bình cộng', 'best', 'O(1)',
      'Whichever stone goes in the middle must be the average of the other two: 2 × middle = sum of the others.',
      'Viên đá nào đứng giữa thì phải là trung bình cộng của hai viên kia: 2 × số giữa = tổng hai số còn lại.', '''
a = int(input())
b = int(input())
c = int(input())
if 2 * a == b + c or 2 * b == a + c or 2 * c == a + b:
    print("YES")
else:
    print("NO")
'''))

ways('c8',
     ('Add every number', 'Cộng từng số', 'slow', 'O(b − a)',
      'Walk from a to b and add each number. From −10⁹ to 10⁹ that is two billion additions.',
      'Đi từ a đến b và cộng từng số. Từ −10⁹ đến 10⁹ là hai tỉ phép cộng.', '''
a = int(input())
b = int(input())
total = 0
for x in range(a, b + 1):
    total = total + x
print(total)
'''),
     ('sum(range(…))', 'sum(range(…))', 'slow', 'O(b − a)',
      'Shorter to write, but Python still adds the numbers one at a time, so it is just as slow.',
      'Viết ngắn hơn, nhưng Python vẫn cộng từng số một, nên cũng chậm y như vậy.', '''
a = int(input())
b = int(input())
print(sum(range(a, b + 1)))
'''),
     ('Gauss’s pairs', 'Các cặp của Gauss', 'best', 'O(1)',
      'Pair the first number with the last, the second with the second-to-last, and so on: every pair adds up to a + b. There are b − a + 1 numbers, so the sum is (a + b) × count ÷ 2.',
      'Ghép số đầu với số cuối, số thứ hai với số áp chót, và cứ thế: mỗi cặp có tổng a + b. Có b − a + 1 số, nên tổng là (a + b) × số lượng ÷ 2.', '''
a = int(input())
b = int(input())
print((a + b) * (b - a + 1) // 2)
'''))

ways('c9',
     ('Add cups while they fit', 'Thêm cốc khi còn vừa', 'ok', 'O(H ÷ e)',
      'Put cups on the stack while it stays under the shelf. At most a million cups, which the judge can handle.',
      'Chồng thêm cốc khi chồng cốc vẫn thấp hơn kệ. Nhiều nhất một triệu cốc, máy chấm vẫn xử lý được.', '''
h = int(input())
e = int(input())
H = int(input())
cups = 0
height = h
while height <= H:
    cups = cups + 1
    height = height + e
print(cups)
'''),
     ('Solve h + (k − 1)·e ≤ H', 'Giải h + (k − 1)·e ≤ H', 'best', 'O(1)',
      'After the first cup, the room left is H − h, and every extra cup needs e of it: <code>(H - h) // e</code> extra cups.',
      'Sau cốc đầu tiên, khoảng trống còn lại là H − h, và mỗi cốc thêm cần e trong số đó: <code>(H - h) // e</code> cốc thêm.', '''
h = int(input())
e = int(input())
H = int(input())
if h > H:
    print(0)
else:
    print((H - h) // e + 1)
'''),
     ('No if, with max', 'Không cần if, dùng max', 'best', 'O(1)',
      'When even one cup is too tall, <code>(H - h) // e + 1</code> is 0 or less, so <code>max(0, …)</code> gives 0 without an if.',
      'Khi chỉ một cốc đã quá cao, <code>(H - h) // e + 1</code> bằng 0 hoặc nhỏ hơn, nên <code>max(0, …)</code> cho ra 0 mà không cần if.', '''
h = int(input())
e = int(input())
H = int(input())
print(max(0, (H - h) // e + 1))
'''))

ways('c10',
     ('Check every number', 'Kiểm tra từng số', 'slow', 'O(n)',
      'Go through 1 to n and add the ones that k divides. A billion numbers is too many.',
      'Đi qua các số từ 1 đến n và cộng những số chia hết cho k. Một tỉ số là quá nhiều.', '''
n = int(input())
k = int(input())
total = 0
for x in range(1, n + 1):
    if x % k == 0:
        total = total + x
print(total)
'''),
     ('Jump from multiple to multiple', 'Nhảy từ bội này sang bội khác', 'slow', 'O(n ÷ k)',
      'Visit only k, 2k, 3k, … That is much better, but with k = 1 it still visits a billion numbers.',
      'Chỉ ghé k, 2k, 3k, … Tốt hơn nhiều, nhưng với k = 1 vẫn phải ghé một tỉ số.', '''
n = int(input())
k = int(input())
total = 0
for x in range(k, n + 1, k):
    total = total + x
print(total)
'''),
     ('k times a triangle number', 'k nhân một số tam giác', 'best', 'O(1)',
      'The multiples are k·1 + k·2 + … + k·m with m = n // k. Take k out: k × (1 + 2 + … + m) = k × m(m + 1) ÷ 2.',
      'Các bội là k·1 + k·2 + … + k·m với m = n // k. Đặt k ra ngoài: k × (1 + 2 + … + m) = k × m(m + 1) ÷ 2.', '''
n = int(input())
k = int(input())
m = n // k
print(k * m * (m + 1) // 2)
'''))

ways('c11',
     ('Build square after square', 'Xếp từng hình vuông', 'slow', 'O(m)',
      'The first square takes 4 sticks and every next one 3 more. A billion sticks make 333 million squares to build one by one.',
      'Hình vuông đầu cần 4 que, mỗi hình tiếp theo cần thêm 3 que. Một tỉ que tạo ra 333 triệu hình vuông phải xếp từng cái.', '''
m = int(input())
squares = 0
used = 0
need = 4
while used + need <= m:
    used = used + need
    squares = squares + 1
    need = 3
print(squares, m - used)
'''),
     ('3k + 1 sticks for k squares', '3k + 1 que cho k hình vuông', 'best', 'O(1)',
      'k squares in a row need 3k + 1 sticks: one to start, then 3 for each square. So k = (m − 1) // 3, once there are at least 4 sticks.',
      'k hình vuông xếp thành hàng cần 3k + 1 que: một que mở đầu, rồi 3 que cho mỗi hình. Vì vậy k = (m − 1) // 3, khi có ít nhất 4 que.', '''
m = int(input())
if m < 4:
    print(0, m)
else:
    k = (m - 1) // 3
    print(k, m - (3 * k + 1))
'''))

ways('17',
     ('Walk along the path', 'Đi dọc con đường', 'slow', 'O(|x − a1| ÷ |d|)',
      'Step from stone to stone until you reach x or go past it. If the jump is 1 and x is two billion away, the walk is far too long.',
      'Bước từ viên đá này sang viên khác cho đến khi tới x hoặc vượt qua nó. Nếu bước nhảy là 1 và x cách hai tỉ, quãng đường quá dài.', '''
a1 = int(input())
d = int(input())
x = int(input())
pos = a1
k = 1
if d > 0:
    while pos < x:
        pos = pos + d
        k = k + 1
elif d < 0:
    while pos > x:
        pos = pos + d
        k = k + 1
if pos == x:
    print("YES", k)
else:
    print("NO")
'''),
     ('A whole number of jumps', 'Một số nguyên lần nhảy', 'best', 'O(1)',
      'x is on the path when x − a1 is a whole number of jumps that is not negative: then x is stone <code>(x - a1) // d + 1</code>. A jump of 0 needs its own case, because nobody can divide by 0.',
      'x nằm trên đường khi x − a1 bằng một số nguyên không âm lần nhảy: khi đó x là viên đá thứ <code>(x - a1) // d + 1</code>. Bước nhảy 0 cần xét riêng, vì không ai chia được cho 0.', '''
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
'''))

ways('c12',
     ('Walk back to the first stone', 'Lùi về viên đá đầu', 'ok', 'O(i)',
      'Find the jump from the two clues, then step back from stone i to stone 1, one jump at a time. At most 999 steps.',
      'Tìm bước nhảy từ hai manh mối, rồi lùi từ viên i về viên 1, mỗi lần một bước. Nhiều nhất 999 bước.', '''
i = int(input())
x = int(input())
j = int(input())
y = int(input())
d = (y - x) // (j - i)
a1 = x
for step in range(i - 1):
    a1 = a1 - d
print(a1, d)
'''),
     ('Two formulas', 'Hai công thức', 'best', 'O(1)',
      'Between stone i and stone j there are j − i jumps, covering y − x. Then go back i − 1 jumps from x in one go.',
      'Giữa viên i và viên j có j − i bước nhảy, đi được y − x. Sau đó lùi i − 1 bước nhảy từ x trong một lần.', '''
i = int(input())
x = int(input())
j = int(input())
y = int(input())
d = (y - x) // (j - i)
print(x - (i - 1) * d, d)
'''))

ways('c13',
     ('Find the double gap', 'Tìm khoảng cách gấp đôi', 'ok', 'O(1)',
      'The ends are still there, so the jump is (last − first) ÷ 4. The missing stone hides in the one gap that is twice as wide as a jump.',
      'Hai đầu vẫn còn, nên bước nhảy là (cuối − đầu) ÷ 4. Viên đá bị mất nằm trong khoảng cách duy nhất rộng gấp đôi một bước nhảy.', '''
a = int(input())
b = int(input())
c = int(input())
e = int(input())
d = (e - a) // 4
if b - a == 2 * d:
    print(a + d)
elif c - b == 2 * d:
    print(b + d)
else:
    print(c + d)
'''),
     ('The sum trick', 'Mẹo tính tổng', 'best', 'O(1)',
      'All five stones add up to 5 × (first + last) ÷ 2. Take away the four you have, and what is left is the missing one. No ifs at all.',
      'Cả năm viên đá cộng lại bằng 5 × (đầu + cuối) ÷ 2. Trừ đi bốn viên đang có, phần còn lại là viên bị mất. Không cần câu if nào.', '''
a = int(input())
b = int(input())
c = int(input())
e = int(input())
print(5 * (a + e) // 2 - (a + b + c + e))
'''))

ways('c14',
     ('Day by day', 'Từng ngày một', 'ok', 'O(T ÷ d)',
      'Add d laps per day until the target is reached. At most 100 000 days, which is fine.',
      'Mỗi ngày cộng thêm d vòng cho đến khi đạt mục tiêu. Nhiều nhất 100 000 ngày, vẫn ổn.', '''
a = int(input())
d = int(input())
T = int(input())
day = 1
laps = a
while laps < T:
    day = day + 1
    laps = laps + d
print(day)
'''),
     ('Count the missing laps', 'Đếm số vòng còn thiếu', 'best', 'O(1)',
      'Day 1 already has a laps. Each later day adds d, so after day 1 you need (T − a) ÷ d more days, rounded up.',
      'Ngày 1 đã có a vòng. Mỗi ngày sau thêm d vòng, nên sau ngày 1 cần thêm (T − a) ÷ d ngày, làm tròn lên.', '''
a = int(input())
d = int(input())
T = int(input())
if a >= T:
    print(1)
else:
    print((T - a + d - 1) // d + 1)
'''))

ways('c15',
     ('Week by week', 'Từng tuần một', 'ok', 'O(weeks)',
      'Add each week’s savings to the total until it reaches P. At most 100 000 weeks.',
      'Cộng tiền tiết kiệm của mỗi tuần vào tổng cho đến khi đạt P. Nhiều nhất 100 000 tuần.', '''
a = int(input())
d = int(input())
P = int(input())
week = 1
save = a
total = a
while total < P:
    week = week + 1
    save = save + d
    total = total + save
print(week)
'''),
     ('The quadratic formula', 'Công thức nghiệm bậc hai', 'best', 'O(1)',
      'After w weeks the total is a·w + d·w(w − 1) ÷ 2, a quadratic in w. Solve it with the quadratic formula (<code>math.isqrt</code> keeps it whole), then nudge the guess by a week if rounding was off.',
      'Sau w tuần, tổng là a·w + d·w(w − 1) ÷ 2, một biểu thức bậc hai theo w. Giải bằng công thức nghiệm (<code>math.isqrt</code> giữ kết quả là số nguyên), rồi chỉnh lại một tuần nếu làm tròn bị lệch.', '''
import math
a = int(input())
d = int(input())
P = int(input())
total = lambda w: a * w + d * w * (w - 1) // 2
if d == 0:
    w = (P + a - 1) // a
else:
    b = 2 * a - d
    w = max(1, (math.isqrt(b * b + 8 * d * P) - b) // (2 * d))
    while total(w) < P:
        w = w + 1
    while w > 1 and total(w - 1) >= P:
        w = w - 1
print(w)
'''))

ways('c16',
     ('Day by day', 'Từng ngày một', 'ok', 'O(h ÷ (u − v))',
      'Climb, check the top, slide back, and repeat. At most 100 000 days.',
      'Leo lên, kiểm tra đỉnh, trượt xuống, rồi lặp lại. Nhiều nhất 100 000 ngày.', '''
h = int(input())
u = int(input())
v = int(input())
pos = 0
day = 0
while True:
    day = day + 1
    pos = pos + u
    if pos >= h:
        break
    pos = pos - v
print(day)
'''),
     ('Only the last day is different', 'Chỉ ngày cuối là khác', 'best', 'O(1)',
      'Every full day gains u − v. On the last day the snail climbs u and gets out, so before that it only has to reach h − u: (h − u) ÷ (u − v) days, rounded up, plus the last one.',
      'Mỗi ngày trọn vẹn ốc lên được u − v. Ngày cuối ốc leo u và ra khỏi giếng, nên trước đó chỉ cần tới h − u: (h − u) ÷ (u − v) ngày, làm tròn lên, cộng ngày cuối.', '''
h = int(input())
u = int(input())
v = int(input())
if h <= u:
    print(1)
else:
    print((h - u + (u - v) - 1) // (u - v) + 1)
'''))

ways('c17',
     ('Count the numbers row by row', 'Đếm số theo từng hàng', 'ok', 'O(n)',
      'Row r holds r numbers, so add up the rows to find the last number of row n. A million rows is fine.',
      'Hàng r có r số, nên cộng dồn các hàng để tìm số cuối của hàng n. Một triệu hàng vẫn ổn.', '''
n = int(input())
last = 0
for r in range(1, n + 1):
    last = last + r
print(last - n + 1, last)
'''),
     ('Triangle numbers', 'Số tam giác', 'best', 'O(1)',
      'Rows 1 to n hold 1 + 2 + … + n = n(n + 1) ÷ 2 numbers, which is the last number of row n. Row n has n numbers, so it starts n − 1 earlier.',
      'Các hàng từ 1 đến n chứa 1 + 2 + … + n = n(n + 1) ÷ 2 số, đó là số cuối của hàng n. Hàng n có n số, nên nó bắt đầu sớm hơn n − 1.', '''
n = int(input())
last = n * (n + 1) // 2
print(last - n + 1, last)
'''))

ways('c18',
     ('Check every stone', 'Kiểm tra từng viên đá', 'slow', 'O(n)',
      'Look at each of the n stones and count the even ones. A billion stones is too many.',
      'Xem từng viên trong n viên đá và đếm những viên chẵn. Một tỉ viên đá là quá nhiều.', '''
a = int(input())
d = int(input())
n = int(input())
count = 0
x = a
for i in range(n):
    if x % 2 == 0:
        count = count + 1
    x = x + d
print(count)
'''),
     ('Even or odd jumps', 'Bước nhảy chẵn hay lẻ', 'best', 'O(1)',
      'An even jump never changes whether a stone is even, so they are all like a. An odd jump flips it every time, so half of them are even.',
      'Bước nhảy chẵn không bao giờ đổi tính chẵn lẻ, nên mọi viên đều giống a. Bước nhảy lẻ đổi tính chẵn lẻ mỗi lần, nên một nửa số viên là chẵn.', '''
a = int(input())
d = int(input())
n = int(input())
if d % 2 == 0:
    if a % 2 == 0:
        print(n)
    else:
        print(0)
elif a % 2 == 0:
    print((n + 1) // 2)
else:
    print(n // 2)
'''),
     ('Count by position', 'Đếm theo vị trí', 'best', 'O(1)',
      'Stones 1, 3, 5, … are even exactly when a is, and stones 2, 4, 6, … exactly when a + d is, because 2d is always even. There are (n + 1) // 2 odd places and n // 2 even ones, and True counts as 1.',
      'Các viên 1, 3, 5, … chẵn đúng khi a chẵn, còn các viên 2, 4, 6, … chẵn đúng khi a + d chẵn, vì 2d luôn là số chẵn. Có (n + 1) // 2 vị trí lẻ và n // 2 vị trí chẵn, và True được tính là 1.', '''
a = int(input())
d = int(input())
n = int(input())
print((n + 1) // 2 * (a % 2 == 0) + n // 2 * ((a + d) % 2 == 0))
'''))

ways('c19',
     ('Add up the jumps first', 'Cộng các bước nhảy trước', 'ok', 'O(n)',
      'Stone i (from 0) is a + i·d, so the sum is n·a plus all the i·d parts. Add those parts with a loop, take them from S, and share the rest among the n stones.',
      'Viên thứ i (đếm từ 0) là a + i·d, nên tổng bằng n·a cộng tất cả các phần i·d. Cộng các phần đó bằng vòng lặp, trừ khỏi S, rồi chia đều phần còn lại cho n viên.', '''
n = int(input())
d = int(input())
S = int(input())
extra = 0
for i in range(n):
    extra = extra + i * d
print((S - extra) // n)
'''),
     ('Solve the sum formula for a', 'Giải công thức tổng để tìm a', 'best', 'O(1)',
      'The jump parts add up to d × (0 + 1 + … + (n − 1)) = d × n(n − 1) ÷ 2. So a = (S − d·n(n − 1) ÷ 2) ÷ n.',
      'Các phần bước nhảy cộng lại bằng d × (0 + 1 + … + (n − 1)) = d × n(n − 1) ÷ 2. Vì vậy a = (S − d·n(n − 1) ÷ 2) ÷ n.', '''
n = int(input())
d = int(input())
S = int(input())
extra = d * n * (n - 1) // 2
print((S - extra) // n)
'''))

ways('c20',
     ('Day by day', 'Từng ngày một', 'ok', 'O(n)',
      'Add up both savings for each of the n days, then compare. Fine for 1000 days.',
      'Cộng tiền tiết kiệm của cả hai bạn qua từng ngày trong n ngày, rồi so sánh. Ổn với 1000 ngày.', '''
a = int(input())
d = int(input())
b = int(input())
n = int(input())
ann = 0
ben = 0
save = a
for day in range(n):
    ann = ann + save
    save = save + d
    ben = ben + b
if ann > ben:
    print("ANN")
elif ben > ann:
    print("BEN")
else:
    print("TIE")
'''),
     ('Two sum formulas', 'Hai công thức tổng', 'best', 'O(1)',
      'Ann’s total is the progression sum n·(2a + (n − 1)·d) ÷ 2, and Ben’s is n·b.',
      'Tổng của Ann là tổng cấp số cộng n·(2a + (n − 1)·d) ÷ 2, còn của Ben là n·b.', '''
a = int(input())
d = int(input())
b = int(input())
n = int(input())
ann = n * (2 * a + (n - 1) * d) // 2
ben = n * b
if ann > ben:
    print("ANN")
elif ben > ann:
    print("BEN")
else:
    print("TIE")
'''),
     ('Compare the averages', 'So sánh trung bình', 'best', 'O(1)',
      'Both totals are n times an average day: Ann’s average is (2a + (n − 1)·d) ÷ 2 and Ben’s is b. So compare 2a + (n − 1)·d with 2b, and n drops out.',
      'Cả hai tổng đều bằng n nhân với một ngày trung bình: trung bình của Ann là (2a + (n − 1)·d) ÷ 2, của Ben là b. Vì vậy so sánh 2a + (n − 1)·d với 2b, và n bị triệt tiêu.', '''
a = int(input())
d = int(input())
b = int(input())
n = int(input())
ann = 2 * a + (n - 1) * d
ben = 2 * b
if ann > ben:
    print("ANN")
elif ben > ann:
    print("BEN")
else:
    print("TIE")
'''))

ways('18',
     ('Add every term', 'Cộng từng số hạng', 'slow', 'O(n)',
      'Walk along the path and add each stone. A billion stones is too many.',
      'Đi dọc con đường và cộng từng viên đá. Một tỉ viên đá là quá nhiều.', '''
a1 = int(input())
d = int(input())
n = int(input())
total = 0
x = a1
for i in range(n):
    total = total + x
    x = x + d
print(total)
'''),
     ('First plus last', 'Đầu cộng cuối', 'best', 'O(1)',
      'Find the last term, then pair the terms from both ends: each pair adds up to first + last, and there are n ÷ 2 pairs.',
      'Tìm số hạng cuối, rồi ghép các số hạng từ hai đầu: mỗi cặp có tổng đầu + cuối, và có n ÷ 2 cặp.', '''
a1 = int(input())
d = int(input())
n = int(input())
last = a1 + (n - 1) * d
print((a1 + last) * n // 2)
'''),
     ('One formula', 'Một công thức', 'best', 'O(1)',
      'Put last = a1 + (n − 1)·d into the pairing formula: the sum is n·(2·a1 + (n − 1)·d) ÷ 2.',
      'Thay last = a1 + (n − 1)·d vào công thức ghép cặp: tổng là n·(2·a1 + (n − 1)·d) ÷ 2.', '''
a1 = int(input())
d = int(input())
n = int(input())
print(n * (2 * a1 + (n - 1) * d) // 2)
'''))
