# Ways to solve World 5, Logic Castle (see sx.py), from the slowest to the fastest.
from sx import ways

ways('e1',
     ('Count the evens', 'Đếm số chẵn', 'ok', 'O(1)',
      'Count how many numbers are even. If only one is, look for the even one; otherwise look for the odd one.',
      'Đếm xem có bao nhiêu số chẵn. Nếu chỉ có một số chẵn thì tìm số chẵn đó; nếu không thì tìm số lẻ.', '''
a = int(input())
b = int(input())
c = int(input())
d = int(input())
evens = 0
if a % 2 == 0:
    evens = evens + 1
if b % 2 == 0:
    evens = evens + 1
if c % 2 == 0:
    evens = evens + 1
if d % 2 == 0:
    evens = evens + 1
if evens == 1:
    want = 0
else:
    want = 1
if a % 2 == want:
    print(1)
elif b % 2 == want:
    print(2)
elif c % 2 == want:
    print(3)
else:
    print(4)
'''),
     ('A list of remainders', 'Danh sách số dư', 'best', 'O(1)',
      'Turn the numbers into their remainders by 2. The odd one out is the remainder that appears only once: <code>count</code> finds which one, and <code>index</code> finds where it is.',
      'Đổi các số thành số dư khi chia cho 2. Số khác biệt là số dư chỉ xuất hiện một lần: <code>count</code> cho biết đó là số dư nào, còn <code>index</code> cho biết nó ở đâu.', '''
p = [int(input()) % 2 for i in range(4)]
if p.count(0) == 1:
    print(p.index(0) + 1)
else:
    print(p.index(1) + 1)
'''))

ways('e2',
     ('Three cases', 'Ba trường hợp', 'best', 'O(1)',
      'A rook slides along a row or a column. The same square takes 0 moves, the same row or column 1, and any other square 2: go to the target’s column first, then along it.',
      'Xe trượt theo hàng hoặc cột. Cùng ô thì cần 0 nước, cùng hàng hoặc cùng cột cần 1, còn ô khác cần 2: đi sang cột của ô đích trước, rồi đi dọc cột đó.', '''
x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())
if x1 == x2 and y1 == y2:
    print(0)
elif x1 == x2 or y1 == y2:
    print(1)
else:
    print(2)
'''),
     ('One move per different coordinate', 'Mỗi tọa độ khác nhau một nước', 'best', 'O(1)',
      'Each coordinate that differs costs exactly one move. True counts as 1, so just add the two differences up.',
      'Mỗi tọa độ khác nhau tốn đúng một nước đi. True được tính là 1, nên chỉ cần cộng hai sự khác nhau lại.', '''
x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())
print((x1 != x2) + (y1 != y2))
'''))

ways('25',
     ('Digits from the text', 'Chữ số từ chuỗi', 'ok', 'O(digits)',
      'Turn n, without its sign, into text and add up its characters as numbers.',
      'Đổi n (bỏ dấu) thành chuỗi rồi cộng các ký tự của nó như những con số.', '''
n = int(input())
s = sum(int(ch) for ch in str(abs(n)))
if s != 0 and n % s == 0:
    print("YES")
else:
    print("NO")
'''),
     ('Peel off the digits', 'Tách dần các chữ số', 'best', 'O(digits)',
      '<code>% 10</code> reads the last digit and <code>// 10</code> removes it. Repeat until nothing is left: this works for numbers of any length.',
      '<code>% 10</code> đọc chữ số cuối và <code>// 10</code> bỏ nó đi. Lặp lại cho đến khi không còn gì: cách này dùng được cho số có độ dài bất kỳ.', '''
n = int(input())
s = 0
m = abs(n)
while m > 0:
    s = s + m % 10
    m = m // 10
if s != 0 and n % s == 0:
    print("YES")
else:
    print("NO")
'''),
     ('Three digits with // and %', 'Ba chữ số với // và %', 'best', 'O(1)',
      'n has at most three digits, so take out the hundreds, the tens and the ones directly. <code>s != 0</code> comes first: it keeps Python from dividing by 0.',
      'n có nhiều nhất ba chữ số, nên lấy trực tiếp hàng trăm, hàng chục và hàng đơn vị. <code>s != 0</code> đứng trước: nhờ vậy Python không phải chia cho 0.', '''
n = int(input())
m = abs(n)
s = m // 100 + m // 10 % 10 + m % 10
if s != 0 and n % s == 0:
    print("YES")
else:
    print("NO")
'''))

ways('e3',
     ('Walk it step by step', 'Đi từng bước', 'ok', 'O(8)',
      'Move the king one step at a time towards the target, diagonally while both coordinates differ. At most 7 steps on a chessboard.',
      'Đưa vua đi từng bước về phía ô đích, đi chéo khi cả hai tọa độ còn khác nhau. Nhiều nhất 7 bước trên bàn cờ.', '''
x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())
steps = 0
while x1 != x2 or y1 != y2:
    if x1 < x2:
        x1 = x1 + 1
    elif x1 > x2:
        x1 = x1 - 1
    if y1 < y2:
        y1 = y1 + 1
    elif y1 > y2:
        y1 = y1 - 1
    steps = steps + 1
print(steps)
'''),
     ('The bigger distance', 'Khoảng cách lớn hơn', 'best', 'O(1)',
      'A diagonal step fixes both directions at once, so the king needs as many steps as the bigger of the two distances.',
      'Một bước chéo sửa cả hai hướng cùng lúc, nên vua cần số bước bằng khoảng cách lớn hơn trong hai khoảng cách.', '''
x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())
print(max(abs(x2 - x1), abs(y2 - y1)))
'''))

ways('e4',
     ('List all 8 jumps', 'Liệt kê cả 8 bước nhảy', 'ok', 'O(1)',
      'A knight has 8 possible jumps. Try each one from (x1, y1) and see whether it lands on the target.',
      'Mã có 8 bước nhảy có thể. Thử từng bước từ (x1, y1) và xem nó có rơi đúng ô đích không.', '''
x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())
ok = False
for dx, dy in [(1, 2), (2, 1), (-1, 2), (-2, 1), (1, -2), (2, -1), (-1, -2), (-2, -1)]:
    if x1 + dx == x2 and y1 + dy == y2:
        ok = True
if ok:
    print("YES")
else:
    print("NO")
'''),
     ('One and two', 'Một và hai', 'best', 'O(1)',
      'Look at the distances only: one of them must be 1 and the other 2.',
      'Chỉ cần xét các khoảng cách: một khoảng phải bằng 1 và khoảng kia bằng 2.', '''
x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())
dx = abs(x2 - x1)
dy = abs(y2 - y1)
if (dx == 1 and dy == 2) or (dx == 2 and dy == 1):
    print("YES")
else:
    print("NO")
'''),
     ('Pythagoras', 'Pytago', 'best', 'O(1)',
      'A knight jump is always √5 long: 1² + 2² = 5. No other pair of whole distances has dx² + dy² = 5, so that one check is enough.',
      'Một bước nhảy của mã luôn dài √5: 1² + 2² = 5. Không có cặp khoảng cách nguyên nào khác có dx² + dy² = 5, nên chỉ cần kiểm tra điều đó.', '''
x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())
dx = x2 - x1
dy = y2 - y1
if dx * dx + dy * dy == 5:
    print("YES")
else:
    print("NO")
'''))

ways('e6',
     ('Try every meeting point', 'Thử mọi điểm gặp', 'ok', 'O(2000)',
      'Work out the total walk for every point from −1000 to 1000 and keep the smallest. About 2000 tries is quick.',
      'Tính tổng quãng đường đi bộ cho mọi điểm từ −1000 đến 1000 và giữ lại tổng nhỏ nhất. Khoảng 2000 lần thử thì rất nhanh.', '''
x1 = int(input())
x2 = int(input())
x3 = int(input())
best = abs(x1 + 1000) + abs(x2 + 1000) + abs(x3 + 1000)
for p in range(-999, 1001):
    walk = abs(x1 - p) + abs(x2 - p) + abs(x3 - p)
    if walk < best:
        best = walk
print(best)
'''),
     ('Meet at the middle house', 'Gặp ở nhà ở giữa', 'best', 'O(1)',
      'Meeting at the middle friend’s house, the other two walk in from the ends: (hi − mid) + (mid − lo). No point is better, because the two outer friends have to cover the whole gap between them anyway.',
      'Gặp ở nhà của bạn ở giữa, hai bạn kia đi vào từ hai đầu: (hi − mid) + (mid − lo). Không có điểm nào tốt hơn, vì dù sao hai bạn ở ngoài cũng phải đi hết khoảng cách giữa họ.', '''
x1 = int(input())
x2 = int(input())
x3 = int(input())
lo, mid, hi = sorted([x1, x2, x3])
print((hi - mid) + (mid - lo))
'''),
     ('Just the spread', 'Chỉ cần độ trải', 'best', 'O(1)',
      '(hi − mid) + (mid − lo) is simply hi − lo: the biggest position minus the smallest.',
      '(hi − mid) + (mid − lo) chính là hi − lo: vị trí lớn nhất trừ vị trí nhỏ nhất.', '''
x1 = int(input())
x2 = int(input())
x3 = int(input())
print(max(x1, x2, x3) - min(x1, x2, x3))
'''))

ways('e7',
     ('Lay tile after tile', 'Lát từng viên gạch', 'slow', 'O(n ÷ a + m ÷ a)',
      'Count the tiles along each side by laying them one by one. With a 10⁹ by 10⁹ courtyard and 1 × 1 tiles that is far too many.',
      'Đếm số viên gạch dọc mỗi cạnh bằng cách lát từng viên. Với sân 10⁹ × 10⁹ và gạch 1 × 1 thì quá nhiều.', '''
n = int(input())
m = int(input())
a = int(input())
across = 0
x = 0
while x < n:
    x = x + a
    across = across + 1
along = 0
y = 0
while y < m:
    y = y + a
    along = along + 1
print(across * along)
'''),
     ('Full tiles plus a cut one', 'Gạch nguyên cộng một viên cắt', 'ok', 'O(1)',
      'Along each side, <code>n // a</code> tiles fit whole, and any leftover needs one more (cut) tile.',
      'Dọc mỗi cạnh, <code>n // a</code> viên vừa trọn, và phần thừa cần thêm một viên (cắt bớt).', '''
n = int(input())
m = int(input())
a = int(input())
across = n // a
if n % a != 0:
    across = across + 1
along = m // a
if m % a != 0:
    along = along + 1
print(across * along)
'''),
     ('Round up in one division', 'Làm tròn lên trong một phép chia', 'best', 'O(1)',
      '<code>(n + a - 1) // a</code> is n ÷ a rounded up. Do it for both sides and multiply.',
      '<code>(n + a - 1) // a</code> là n ÷ a làm tròn lên. Làm vậy cho cả hai cạnh rồi nhân lại.', '''
n = int(input())
m = int(input())
a = int(input())
across = (n + a - 1) // a
along = (m + a - 1) // a
print(across * along)
'''))

ways('26',
     ('Check every number', 'Kiểm tra từng số', 'slow', 'O(R − L)',
      'Walk from L to R and count the numbers that k divides. Up to 10¹⁸ numbers: hopeless.',
      'Đi từ L đến R và đếm những số chia hết cho k. Có thể tới 10¹⁸ số: vô vọng.', '''
L = int(input())
R = int(input())
k = int(input())
count = 0
for x in range(L, R + 1):
    if x % k == 0:
        count = count + 1
print(count)
'''),
     ('Jump from multiple to multiple', 'Nhảy từ bội này sang bội khác', 'slow', 'O((R − L) ÷ k)',
      'Start at the first multiple of k from L and jump by k. Better, but with k = 1 it still visits every number.',
      'Bắt đầu từ bội đầu tiên của k tính từ L và nhảy mỗi lần k. Tốt hơn, nhưng với k = 1 vẫn phải ghé mọi số.', '''
L = int(input())
R = int(input())
k = int(input())
first = (L + k - 1) // k * k
count = 0
for x in range(first, R + 1, k):
    count = count + 1
print(count)
'''),
     ('Up to R minus below L', 'Đến R trừ dưới L', 'best', 'O(1)',
      'Number the multiples of k: 0 is number 0, k is number 1, −k is number −1. <code>R // k</code> is the number of the last one up to R, and <code>(L - 1) // k</code> the number of the last one before L. The difference is the answer, also below 0, because // rounds down.',
      'Đánh số các bội của k: 0 là bội số 0, k là bội số 1, −k là bội số −1. <code>R // k</code> là số thứ tự của bội cuối cùng không vượt quá R, còn <code>(L - 1) // k</code> là của bội cuối cùng đứng trước L. Hiệu của chúng là đáp án, kể cả với số âm, vì // làm tròn xuống.', '''
L = int(input())
R = int(input())
k = int(input())
print(R // k - (L - 1) // k)
'''))

ways('e5',
     ('Search for a middle square', 'Tìm ô trung gian', 'ok', 'O(64)',
      'After 0 and 1 move, try all 64 squares as a stop on the way: one that shares a diagonal with both squares makes 2 moves.',
      'Sau trường hợp 0 và 1 nước, thử cả 64 ô làm điểm dừng giữa đường: ô nào cùng đường chéo với cả hai ô thì cần 2 nước.', '''
x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())
if x1 == x2 and y1 == y2:
    print(0)
elif abs(x2 - x1) == abs(y2 - y1):
    print(1)
else:
    found = False
    for x in range(1, 9):
        for y in range(1, 9):
            if abs(x - x1) == abs(y - y1) and abs(x - x2) == abs(y - y2):
                found = True
    if found:
        print(2)
    else:
        print("NEVER")
'''),
     ('Colors of the squares', 'Màu của các ô', 'best', 'O(1)',
      'A bishop never leaves its color, and the color of a square is the parity of x + y. Any two squares of the same color are at most 2 moves apart: their diagonals cross on the board.',
      'Tượng không bao giờ rời khỏi màu của nó, và màu của một ô là tính chẵn lẻ của x + y. Hai ô cùng màu bất kỳ cách nhau nhiều nhất 2 nước: các đường chéo của chúng cắt nhau trên bàn cờ.', '''
x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())
if x1 == x2 and y1 == y2:
    print(0)
elif (x1 + y1) % 2 != (x2 + y2) % 2:
    print("NEVER")
elif abs(x2 - x1) == abs(y2 - y1):
    print(1)
else:
    print(2)
'''))

ways('e8',
     ('An if for each kind of month', 'Một câu if cho mỗi loại tháng', 'ok', 'O(1)',
      'February with the leap year rule, then the four 30-day months, then everything else.',
      'Tháng Hai với quy tắc năm nhuận, rồi bốn tháng có 30 ngày, rồi tất cả các tháng còn lại.', '''
m = int(input())
y = int(input())
if m == 2:
    if (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:
        print(29)
    else:
        print(28)
elif m == 4 or m == 6 or m == 9 or m == 11:
    print(30)
else:
    print(31)
'''),
     ('A list of month lengths', 'Danh sách độ dài các tháng', 'best', 'O(1)',
      'Keep the twelve lengths in a list and only fix February in a leap year.',
      'Giữ mười hai độ dài trong một danh sách và chỉ sửa tháng Hai vào năm nhuận.', '''
m = int(input())
y = int(input())
days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
leap = (y % 4 == 0 and y % 100 != 0) or y % 400 == 0
if m == 2 and leap:
    print(29)
else:
    print(days[m - 1])
'''))

ways('e9',
     ('Find the month length with ifs', 'Tìm độ dài tháng bằng if', 'ok', 'O(1)',
      'Work out how long this month is, then decide: the next day, the first of next month, or New Year.',
      'Tính tháng này dài bao nhiêu ngày, rồi quyết định: ngày tiếp theo, ngày đầu tháng sau, hay năm mới.', '''
d = int(input())
m = int(input())
y = int(input())
if m == 2:
    if (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:
        last = 29
    else:
        last = 28
elif m == 4 or m == 6 or m == 9 or m == 11:
    last = 30
else:
    last = 31
if d < last:
    print(d + 1, m, y)
elif m < 12:
    print(1, m + 1, y)
else:
    print(1, 1, y + 1)
'''),
     ('A list of month lengths', 'Danh sách độ dài các tháng', 'best', 'O(1)',
      'Look the month length up in a list (with February fixed in a leap year), then roll over the day, the month and the year.',
      'Tra độ dài tháng trong một danh sách (sửa tháng Hai vào năm nhuận), rồi chuyển sang ngày, tháng và năm tiếp theo.', '''
d = int(input())
m = int(input())
y = int(input())
days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
if (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:
    days[1] = 29
d = d + 1
if d > days[m - 1]:
    d = 1
    m = m + 1
if m > 12:
    m = 1
    y = y + 1
print(d, m, y)
'''))

ways('e10',
     ('Digits from the text', 'Chữ số từ chuỗi', 'ok', 'O(1)',
      'Turn the ticket into text: the first three characters are the left half and the last three the right half.',
      'Đổi số vé thành chuỗi: ba ký tự đầu là nửa trái và ba ký tự cuối là nửa phải.', '''
s = str(int(input()))
left = int(s[0]) + int(s[1]) + int(s[2])
right = int(s[3]) + int(s[4]) + int(s[5])
if left == right:
    print("YES")
else:
    print("NO")
'''),
     ('Split the number with // and %', 'Tách số bằng // và %', 'best', 'O(1)',
      '<code>n // 1000</code> is the left half and <code>n % 1000</code> the right half. Then add up the three digits of each.',
      '<code>n // 1000</code> là nửa trái và <code>n % 1000</code> là nửa phải. Sau đó cộng ba chữ số của mỗi nửa.', '''
n = int(input())
left = n // 1000
right = n % 1000
s1 = left // 100 + left // 10 % 10 + left % 10
s2 = right // 100 + right // 10 % 10 + right % 10
if s1 == s2:
    print("YES")
else:
    print("NO")
'''))

ways('27',
     ('Add the rows one by one', 'Cộng từng hàng', 'slow', 'O(n)',
      'Add 1 + 2 + … + n with a loop. A billion rows is too many.',
      'Cộng 1 + 2 + … + n bằng vòng lặp. Một tỉ hàng là quá nhiều.', '''
n = int(input())
k = int(input())
t = 0
for row in range(1, n + 1):
    t = t + row
if t % k == 0:
    print("YES", t // k)
else:
    print("NO", t % k)
'''),
     ('A triangle number', 'Số tam giác', 'best', 'O(1)',
      'Two copies of the pyramid fit together into an n × (n + 1) rectangle, so one pyramid has n(n + 1) ÷ 2 coins. Then // and % share them out.',
      'Hai kim tự tháp ghép lại thành một hình chữ nhật n × (n + 1), nên một kim tự tháp có n(n + 1) ÷ 2 đồng xu. Sau đó // và % chia chúng ra.', '''
n = int(input())
k = int(input())
t = n * (n + 1) // 2
if t % k == 0:
    print("YES", t // k)
else:
    print("NO", t % k)
'''))

ways('e11',
     ('Try all 36 throws', 'Thử cả 36 cách gieo', 'ok', 'O(36)',
      'Go through every pair of faces and count the ones that add up to s.',
      'Đi qua mọi cặp mặt xúc xắc và đếm những cặp có tổng bằng s.', '''
s = int(input())
ways = 0
for a in range(1, 7):
    for b in range(1, 7):
        if a + b == s:
            ways = ways + 1
print(ways)
'''),
     ('Up to 7, then down', 'Tăng đến 7, rồi giảm', 'best', 'O(1)',
      'Totals 2 to 7 have 1 to 6 ways, and 8 to 12 go back down to 1. Anything else is impossible.',
      'Các tổng từ 2 đến 7 có từ 1 đến 6 cách, còn từ 8 đến 12 giảm dần về 1. Tổng khác thì không thể có.', '''
s = int(input())
if 2 <= s <= 7:
    print(s - 1)
elif 8 <= s <= 12:
    print(13 - s)
else:
    print(0)
'''),
     ('A tent shape', 'Hình cái lều', 'best', 'O(1)',
      'The counts 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 form a tent around 7. <code>6 - abs(s - 7)</code> draws the tent and <code>max(0, …)</code> cuts off its sides.',
      'Các số 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 tạo thành hình cái lều quanh số 7. <code>6 - abs(s - 7)</code> vẽ cái lều và <code>max(0, …)</code> cắt bỏ hai bên.', '''
s = int(input())
print(max(0, 6 - abs(s - 7)))
'''))

ways('e12',
     ('Imagine the unluckiest pulls', 'Tưởng tượng lần rút xui nhất', 'ok', 'O(k)',
      'With the worst luck, every color gets n − 1 socks and none reaches n. Count those socks color by color; the very next sock must complete a color.',
      'Xui nhất là mỗi màu được n − 1 chiếc và chưa màu nào đủ n. Đếm số tất đó theo từng màu; chiếc tiếp theo chắc chắn làm đủ một màu.', '''
k = int(input())
n = int(input())
pulled = 0
for color in range(k):
    pulled = pulled + (n - 1)
print(pulled + 1)
'''),
     ('The pigeonhole principle', 'Nguyên lý Dirichlet', 'best', 'O(1)',
      'k colors with n − 1 socks each make k·(n − 1) socks without n of a kind. One more sock always does it: k·(n − 1) + 1.',
      'k màu, mỗi màu n − 1 chiếc, tạo thành k·(n − 1) chiếc mà chưa có n chiếc cùng màu. Thêm một chiếc nữa là chắc chắn đủ: k·(n − 1) + 1.', '''
k = int(input())
n = int(input())
print(k * (n - 1) + 1)
'''))

ways('e14',
     ('Walk back step by step', 'Đi về từng bước', 'slow', 'O(steps)',
      'Undo the trip one step at a time and count. With a billion steps north and a billion west, that is two billion steps.',
      'Đi ngược lại từng bước một và đếm. Với một tỉ bước về phía bắc và một tỉ bước về phía tây, đó là hai tỉ bước.', '''
n = int(input())
s = int(input())
e = int(input())
w = int(input())
y = n - s
x = e - w
steps = 0
while y != 0:
    y = y - 1 if y > 0 else y + 1
    steps = steps + 1
while x != 0:
    x = x - 1 if x > 0 else x + 1
    steps = steps + 1
if steps == 0:
    print("HOME")
else:
    print(steps)
'''),
     ('The Manhattan distance', 'Khoảng cách Manhattan', 'best', 'O(1)',
      'North and south cancel out, and so do east and west. What is left is |n − s| steps one way and |e − w| the other.',
      'Bắc và nam triệt tiêu nhau, đông và tây cũng vậy. Còn lại |n − s| bước theo một hướng và |e − w| bước theo hướng kia.', '''
n = int(input())
s = int(input())
e = int(input())
w = int(input())
ns = abs(n - s)
ew = abs(e - w)
if ns + ew == 0:
    print("HOME")
else:
    print(ns + ew)
'''))

ways('e13',
     ('Add up every second', 'Cộng từng giây', 'ok', 'O(floors)',
      'Add the seconds floor by floor, in the order they happen. At most a few thousand additions.',
      'Cộng số giây qua từng tầng, theo đúng thứ tự diễn ra. Nhiều nhất vài nghìn phép cộng.', '''
x = int(input())
y = int(input())
z = int(input())
t1 = int(input())
t2 = int(input())
t3 = int(input())
walk = 0
for floor in range(abs(x - y)):
    walk = walk + t1
lift = 0
for floor in range(abs(z - x)):
    lift = lift + t2
lift = lift + t3 + t3
for floor in range(abs(x - y)):
    lift = lift + t2
lift = lift + t3
if lift <= walk:
    print("ELEVATOR")
else:
    print("STAIRS")
'''),
     ('Two formulas', 'Hai công thức', 'best', 'O(1)',
      'Multiply instead: |x − y| floors on foot; |z − x| + |x − y| floors by elevator, plus the doors moving 3 times (open, close, open).',
      'Dùng phép nhân thay vào đó: |x − y| tầng đi bộ; |z − x| + |x − y| tầng bằng thang máy, cộng 3 lần cửa chuyển động (mở, đóng, mở).', '''
x = int(input())
y = int(input())
z = int(input())
t1 = int(input())
t2 = int(input())
t3 = int(input())
walk = abs(x - y) * t1
lift = (abs(z - x) + abs(x - y)) * t2 + 3 * t3
if lift <= walk:
    print("ELEVATOR")
else:
    print("STAIRS")
'''))

ways('e15',
     ('Check every pair', 'Kiểm tra từng cặp', 'slow', 'O(n²)',
      'Try every pair of cards. With a billion cards that is about 5·10¹⁷ pairs.',
      'Thử mọi cặp thẻ. Với một tỉ thẻ là khoảng 5·10¹⁷ cặp.', '''
n = int(input())
pairs = 0
for i in range(1, n + 1):
    for j in range(i + 1, n + 1):
        if (i + j) % 2 == 0:
            pairs = pairs + 1
print(pairs)
'''),
     ('Count partners for each card', 'Đếm bạn ghép cho mỗi thẻ', 'slow', 'O(n)',
      'Card i pairs with i + 2, i + 4, … up to n: <code>(n - i) // 2</code> cards. Much faster, but still a billion steps.',
      'Thẻ i ghép được với i + 2, i + 4, … đến n: <code>(n - i) // 2</code> thẻ. Nhanh hơn nhiều, nhưng vẫn là một tỉ bước.', '''
n = int(input())
pairs = 0
for i in range(1, n + 1):
    pairs = pairs + (n - i) // 2
print(pairs)
'''),
     ('Evens with evens, odds with odds', 'Chẵn với chẵn, lẻ với lẻ', 'best', 'O(1)',
      'An even sum needs two evens or two odds. There are n // 2 even cards and (n + 1) // 2 odd ones, and a group of g cards makes g(g − 1) ÷ 2 pairs.',
      'Tổng chẵn cần hai số chẵn hoặc hai số lẻ. Có n // 2 thẻ chẵn và (n + 1) // 2 thẻ lẻ, và một nhóm g thẻ tạo ra g(g − 1) ÷ 2 cặp.', '''
n = int(input())
ev = n // 2
od = (n + 1) // 2
print(ev * (ev - 1) // 2 + od * (od - 1) // 2)
'''))

ways('28',
     ('Watch minute by minute', 'Theo dõi từng phút', 'slow', 'O(|b − a|)',
      'Close the gap minute by minute while it keeps shrinking. If they start two billion apart and get 1 closer each minute, that is two billion minutes.',
      'Thu hẹp khoảng cách từng phút khi nó còn đang giảm. Nếu ban đầu cách nhau hai tỉ và mỗi phút gần thêm 1, đó là hai tỉ phút.', '''
a = int(input())
d = int(input())
b = int(input())
e = int(input())
gap = b - a
change = e - d
t = 0
while gap != 0 and gap * change < 0 and abs(gap) >= abs(change):
    gap = gap + change
    t = t + 1
if gap == 0:
    print(t)
else:
    print("NEVER")
'''),
     ('Gap ÷ closing speed', 'Khoảng cách ÷ tốc độ tiến lại gần', 'best', 'O(1)',
      'They meet when a + t·d = b + t·e, that is t = (b − a) ÷ (d − e). It must be a whole number that is not negative. Equal speeds need their own case: they meet at once or never.',
      'Hai bạn gặp nhau khi a + t·d = b + t·e, tức là t = (b − a) ÷ (d − e). t phải là số nguyên không âm. Hai tốc độ bằng nhau cần xét riêng: gặp ngay lập tức hoặc không bao giờ.', '''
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
'''))

ways('e16',
     ('Count the divisors of every locker', 'Đếm ước của từng tủ', 'slow', 'O(n·√n)',
      'Locker i is switched once for each of its divisors, so it ends open when it has an odd number of them. Counting divisors for a billion lockers takes far too long.',
      'Tủ i được bật tắt một lần cho mỗi ước của nó, nên cuối cùng nó mở khi số ước là số lẻ. Đếm ước cho một tỉ tủ thì mất quá nhiều thời gian.', '''
n = int(input())
count = 0
for locker in range(1, n + 1):
    divisors = 0
    d = 1
    while d * d <= locker:
        if locker % d == 0:
            divisors = divisors + (1 if d * d == locker else 2)
        d = d + 1
    if divisors % 2 == 1:
        count = count + 1
print(count)
'''),
     ('Count the perfect squares', 'Đếm số chính phương', 'ok', 'O(√n)',
      'Divisors come in pairs d and i ÷ d, except when d·d = i. So only perfect squares are left open. Count the squares k·k ≤ n: about 31 623 for n = 10⁹.',
      'Các ước đi theo cặp d và i ÷ d, trừ khi d·d = i. Vì vậy chỉ các số chính phương còn mở. Đếm các số k·k ≤ n: khoảng 31 623 số với n = 10⁹.', '''
n = int(input())
k = 1
while k * k <= n:
    k = k + 1
print(k - 1)
'''),
     ('The whole square root', 'Căn bậc hai nguyên', 'best', 'O(1)',
      'The squares 1, 4, 9, … up to n are k² for k = 1 … √n, so their number is the whole square root of n.',
      'Các số chính phương 1, 4, 9, … đến n là k² với k = 1 … √n, nên số lượng của chúng là căn bậc hai nguyên của n.', '''
import math
n = int(input())
print(math.isqrt(n))
'''))

ways('e17',
     ('Try the next years', 'Thử những năm tiếp theo', 'ok', 'O(110)',
      'Check y + 1, y + 2, … until a year reads the same backwards. Palindrome years are never more than 110 years apart.',
      'Kiểm tra y + 1, y + 2, … cho đến khi gặp năm đọc ngược vẫn như cũ. Các năm đối xứng không bao giờ cách nhau quá 110 năm.', '''
y = int(input())
z = y + 1
while not (z // 1000 == z % 10 and z // 100 % 10 == z // 10 % 10):
    z = z + 1
print(z)
'''),
     ('Build it from the first two digits', 'Dựng từ hai chữ số đầu', 'best', 'O(1)',
      'A four-digit palindrome is decided by its first two digits: ab gives abba. Try the year’s own first two digits, and if that palindrome is not after y, the next pair.',
      'Một số đối xứng bốn chữ số được quyết định bởi hai chữ số đầu: ab cho ra abba. Thử hai chữ số đầu của chính năm đó, và nếu số đối xứng tạo ra không sau y thì dùng cặp tiếp theo.', '''
y = int(input())
ab = y // 100
p = ab * 100 + ab % 10 * 10 + ab // 10
if p <= y:
    ab = ab + 1
    p = ab * 100 + ab % 10 * 10 + ab // 10
print(p)
'''))

ways('e18',
     ('Eight sums by hand', 'Tám tổng viết tay', 'best', 'O(1)',
      'Compare the 3 rows, 3 columns and 2 diagonals with the first row’s sum.',
      'So sánh 3 hàng, 3 cột và 2 đường chéo với tổng của hàng đầu tiên.', '''
a = int(input())
b = int(input())
c = int(input())
d = int(input())
e = int(input())
f = int(input())
g = int(input())
h = int(input())
i = int(input())
s = a + b + c
ok = d + e + f == s and g + h + i == s
ok = ok and a + d + g == s and b + e + h == s and c + f + i == s
ok = ok and a + e + i == s and c + e + g == s
if ok:
    print("YES")
else:
    print("NO")
'''),
     ('A list of lines', 'Danh sách các đường', 'best', 'O(1)',
      'Number the cells 0 to 8 and list the 8 lines as triples of cell numbers. All the sums are equal when the smallest one equals the biggest.',
      'Đánh số các ô từ 0 đến 8 và liệt kê 8 đường thành các bộ ba số ô. Mọi tổng đều bằng nhau khi tổng nhỏ nhất bằng tổng lớn nhất.', '''
g = [int(input()) for i in range(9)]
lines = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]
sums = [g[x] + g[y] + g[z] for x, y, z in lines]
if min(sums) == max(sums):
    print("YES")
else:
    print("NO")
'''))

ways('29',
     ('Try every number of 5-boxes', 'Thử mọi số hộp 5', 'slow', 'O(n)',
      'For each number of 5-boxes, check whether 3-boxes can pack the rest. Right, but for 10¹⁸ toys that is 2·10¹⁷ tries.',
      'Với mỗi số hộp 5, kiểm tra xem hộp 3 có xếp được phần còn lại không. Đúng, nhưng với 10¹⁸ đồ chơi là 2·10¹⁷ lần thử.', '''
n = int(input())
ok = False
for fives in range(n // 5 + 1):
    if (n - 5 * fives) % 3 == 0:
        ok = True
if ok:
    print("YES")
else:
    print("NO")
'''),
     ('At most two 5-boxes', 'Nhiều nhất hai hộp 5', 'ok', 'O(1)',
      'Three 5-boxes hold 15 toys, the same as five 3-boxes. So you never need more than two 5-boxes: try 0, 1 and 2. What is left must not be negative.',
      'Ba hộp 5 chứa 15 đồ chơi, bằng năm hộp 3. Vì vậy không bao giờ cần quá hai hộp 5: thử 0, 1 và 2. Phần còn lại không được âm.', '''
n = int(input())
if (n >= 0 and n % 3 == 0) or (n >= 5 and (n - 5) % 3 == 0) or (n >= 10 and (n - 10) % 3 == 0):
    print("YES")
else:
    print("NO")
'''),
     ('Only four numbers fail', 'Chỉ bốn số không được', 'best', 'O(1)',
      '8, 9 and 10 all work, and adding 3-boxes reaches every bigger number from them. From 0 to 7, only 1, 2, 4 and 7 fail, and a negative number always does. (7 = 3 × 5 − 3 − 5 is the biggest number that 3 and 5 cannot make.)',
      '8, 9 và 10 đều được, và thêm hộp 3 từ đó sẽ tới mọi số lớn hơn. Từ 0 đến 7, chỉ có 1, 2, 4 và 7 là không được, còn số âm thì luôn không được. (7 = 3 × 5 − 3 − 5 là số lớn nhất mà 3 và 5 không tạo được.)', '''
n = int(input())
if n < 0 or n in (1, 2, 4, 7):
    print("NO")
else:
    print("YES")
'''))

ways('e19',
     ('Count up from 1', 'Đếm lên từ 1', 'ok', 'O(105)',
      'Try 1, 2, 3, … until all three remainders fit. The pattern of remainders repeats every 3 × 5 × 7 = 105 numbers, so 105 tries at most.',
      'Thử 1, 2, 3, … cho đến khi cả ba số dư khớp. Mẫu số dư lặp lại sau mỗi 3 × 5 × 7 = 105 số, nên nhiều nhất 105 lần thử.', '''
a = int(input())
b = int(input())
c = int(input())
x = 1
while not (x % 3 == a and x % 5 == b and x % 7 == c):
    x = x + 1
print(x)
'''),
     ('Jump by 7', 'Nhảy mỗi lần 7', 'ok', 'O(15)',
      'Start at the smallest positive number with remainder c by 7, and jump by 7 so that remainder stays right. At most 15 jumps.',
      'Bắt đầu từ số dương nhỏ nhất có số dư c khi chia cho 7, rồi nhảy mỗi lần 7 để số dư đó luôn đúng. Nhiều nhất 15 lần nhảy.', '''
a = int(input())
b = int(input())
c = int(input())
x = c if c > 0 else 7
while x % 3 != a or x % 5 != b:
    x = x + 7
print(x)
'''),
     ('Sun Tzu’s own formula', 'Công thức của chính Tôn Tử', 'best', 'O(1)',
      '70 leaves remainder 1 when divided by 3 but 0 for 5 and 7; 21 does the same for 5, and 15 for 7. So 70a + 21b + 15c has all three remainders right, and <code>% 105</code> makes it as small as possible. This is the Chinese remainder theorem.',
      '70 chia 3 dư 1 nhưng chia hết cho 5 và 7; 21 làm điều tương tự với 5, và 15 với 7. Vì vậy 70a + 21b + 15c có đủ ba số dư đúng, và <code>% 105</code> làm nó nhỏ nhất có thể. Đây là định lý số dư Trung Hoa.', '''
a = int(input())
b = int(input())
c = int(input())
x = (70 * a + 21 * b + 15 * c) % 105
if x == 0:
    x = 105
print(x)
'''))

ways('e20',
     ('AP first, then GP', 'Cấp số cộng trước, rồi cấp số nhân', 'best', 'O(1)',
      'An AP has equal jumps, and the next term adds the jump once more. A GP has b·b = a·c, and the next term is c × ratio = c·c ÷ b. <code>b != 0</code> keeps Python from dividing by 0.',
      'Cấp số cộng có các bước nhảy bằng nhau, và số hạng tiếp theo cộng thêm bước nhảy đó. Cấp số nhân có b·b = a·c, và số hạng tiếp theo là c × công bội = c·c ÷ b. <code>b != 0</code> giúp Python không phải chia cho 0.', '''
a = int(input())
b = int(input())
c = int(input())
if b - a == c - b:
    print(c + (c - b))
elif b != 0 and b * b == a * c:
    print(c * c // b)
else:
    print("NONE")
'''),
     ('The middle rule', 'Quy tắc số ở giữa', 'best', 'O(1)',
      'Every term is the average (AP) or the geometric mean (GP) of its two neighbours. So the next term e comes from the last two: 2c = b + e gives e = 2c − b, and c·c = b·e gives e = c·c ÷ b.',
      'Mỗi số hạng là trung bình cộng (cấp số cộng) hoặc trung bình nhân (cấp số nhân) của hai số kề nó. Vì vậy số tiếp theo e suy ra từ hai số cuối: 2c = b + e cho e = 2c − b, và c·c = b·e cho e = c·c ÷ b.', '''
a = int(input())
b = int(input())
c = int(input())
if 2 * b == a + c:
    print(2 * c - b)
elif b != 0 and b * b == a * c:
    print(c * c // b)
else:
    print("NONE")
'''))

ways('30',
     ('Multiply by the ratio b/a', 'Nhân với công bội b/a', 'best', 'O(1)',
      'If a is 0, every later term is 0 × q = 0. Otherwise the ratio is the fraction b/a, so c = b·b ÷ a and d = c·b ÷ a. Multiply out the divisions to stay with whole numbers: a·c = b·b and a·d = b·c.',
      'Nếu a bằng 0 thì mọi số hạng sau đều là 0 × q = 0. Nếu không, công bội là phân số b/a, nên c = b·b ÷ a và d = c·b ÷ a. Nhân bỏ phép chia để chỉ dùng số nguyên: a·c = b·b và a·d = b·c.', '''
a = int(input())
b = int(input())
c = int(input())
d = int(input())
ap = b - a == c - b == d - c
if a == 0:
    gp = b == 0 and c == 0 and d == 0
else:
    gp = a * c == b * b and a * d == b * c
if ap and gp:
    print("BOTH")
elif ap:
    print("AP")
elif gp:
    print("GP")
else:
    print("NONE")
'''),
     ('Powers of the ratio', 'Lũy thừa của công bội', 'best', 'O(1)',
      'With q = b/a, the terms are a, a·q, a·q², a·q³. Multiplying out gives a·c = b² and a²·d = b³: two checks with whole numbers only.',
      'Với q = b/a, các số hạng là a, a·q, a·q², a·q³. Nhân bỏ mẫu ta được a·c = b² và a²·d = b³: hai phép kiểm tra chỉ với số nguyên.', '''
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
'''))
