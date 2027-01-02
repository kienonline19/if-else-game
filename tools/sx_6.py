# Ways to solve World 6, Carousel Park, levels f1 to f13 (see sx.py), from the slowest to the fastest.
from sx import ways

ways('f1',
     ('Counting with while', 'Đếm bằng while', 'best', 'O(n)',
      'The variable <code>i</code> starts at 1. The loop prints it and makes it 1 bigger, as long as it is not greater than n. If you forget the last line, the loop never ends! When n is 0 or negative, the loop does not run at all.',
      'Biến <code>i</code> bắt đầu từ 1. Vòng lặp in nó ra rồi tăng nó thêm 1, chừng nào nó chưa lớn hơn n. Nếu quên dòng cuối cùng, vòng lặp sẽ chạy mãi! Khi n bằng 0 hoặc âm, vòng lặp không chạy lần nào.', '''
n = int(input())
if n <= 0:
    print("NONE")
i = 1
while i <= n:
    print(i)
    i = i + 1
'''),
     ('for with range', 'for với range', 'best', 'O(n)',
      'A <code>for</code> loop does the counting for you. <code>range(1, n + 1)</code> gives 1, 2, …, n: the second number itself is no longer part of it. When n is 0 or negative, the range is empty.',
      'Vòng lặp <code>for</code> đếm giúp bạn. <code>range(1, n + 1)</code> cho ra 1, 2, …, n: chính số thứ hai thì không còn được tính. Khi n bằng 0 hoặc âm, dãy số này rỗng.', '''
n = int(input())
if n <= 0:
    print("NONE")
for i in range(1, n + 1):
    print(i)
'''))

ways('f2',
     ('while goes down', 'while đi xuống', 'best', 'O(n)',
      'Print n and take away 1, until it reaches 0. For n = 0 or a negative n the loop does not run at all, and only GO is printed. (With <code>while n != 0</code> a negative n would count down forever!)',
      'In n rồi bớt đi 1, cho đến khi nó bằng 0. Với n = 0 hoặc n âm, vòng lặp không chạy lần nào, và chỉ in GO. (Nếu viết <code>while n != 0</code> thì số n âm sẽ bị đếm ngược mãi mãi!)', '''
n = int(input())
while n > 0:
    print(n)
    n = n - 1
print("GO")
'''),
     ('range with the step −1', 'range với bước −1', 'best', 'O(n)',
      '<code>range(n, 0, -1)</code> counts backwards and stops before the 0. The GO comes after the loop, so it is not indented.',
      '<code>range(n, 0, -1)</code> đếm ngược và dừng trước số 0. GO đến sau vòng lặp, nên dòng đó không thụt vào.', '''
n = int(input())
for i in range(n, 0, -1):
    print(i)
print("GO")
'''))

ways('f3',
     ('Look at every cabin', 'Xem từng cabin', 'ok', 'O(b − a)',
      'Go from a to b, and check for each cabin if its distance from a divides by k. That is right, but it also stops at all the cabins that nobody paints.',
      'Đi từ a đến b, và với mỗi cabin thì kiểm tra xem khoảng cách đến a có chia hết cho k không. Cách này đúng, nhưng nó dừng lại ở cả những cabin không được sơn.', '''
a = int(input())
b = int(input())
k = int(input())
for cabin in range(a, b + 1):
    if (cabin - a) % k == 0:
        print(cabin)
'''),
     ('Jump with the step k', 'Nhảy với bước k', 'best', 'O((b − a) ÷ k)',
      'The third number of <code>range</code> is the step. So the loop jumps right from one painted cabin to the next.',
      'Số thứ ba của <code>range</code> là bước nhảy. Vì vậy vòng lặp nhảy thẳng từ cabin được sơn này đến cabin được sơn tiếp theo.', '''
a = int(input())
b = int(input())
k = int(input())
for cabin in range(a, b + 1, k):
    print(cabin)
'''))

ways('f4',
     ('Store all amounts first', 'Lưu mọi số tiền trước', 'best', 'O(n)',
      'Read all numbers into a list, and let <code>sum</code> add them up. It is short, but the computer has to remember every number.',
      'Đọc mọi số vào một danh sách rồi để <code>sum</code> cộng lại. Cách này ngắn gọn, nhưng máy tính phải nhớ tất cả các số.', '''
n = int(input())
a = [int(input()) for i in range(n)]
print(sum(a))
'''),
     ('Add up while reading', 'Vừa đọc vừa cộng', 'best', 'O(n)',
      'One variable is enough: <code>total</code> starts at 0, and every number is added as soon as it is read.',
      'Chỉ cần một biến: <code>total</code> bắt đầu từ 0, và mỗi số được cộng vào ngay khi vừa đọc.', '''
n = int(input())
total = 0
for i in range(n):
    x = int(input())
    total = total + x
print(total)
'''))

ways('f5',
     ('A counter', 'Một bộ đếm', 'best', 'O(n)',
      'Read one height after the other. If the kid is tall enough, the counter goes up by 1. The word <code>&gt;=</code> matters: exactly h is tall enough.',
      'Đọc lần lượt từng chiều cao. Nếu bạn nhỏ đủ cao thì bộ đếm tăng thêm 1. Dấu <code>&gt;=</code> rất quan trọng: cao đúng bằng h là đủ.', '''
h = int(input())
n = int(input())
count = 0
for i in range(n):
    x = int(input())
    if x >= h:
        count = count + 1
print(count)
'''),
     ('Add up True and False', 'Cộng True và False', 'best', 'O(n)',
      'For Python, <code>True</code> is worth 1 and <code>False</code> 0. So <code>sum</code> can count how often a comparison is true.',
      'Với Python, <code>True</code> có giá trị 1 và <code>False</code> là 0. Vì vậy <code>sum</code> đếm được phép so sánh đúng bao nhiêu lần.', '''
h = int(input())
n = int(input())
print(sum(int(input()) >= h for i in range(n)))
'''))

ways('f6',
     ('Look at the text of the number', 'Nhìn số như một chuỗi', 'best', 'O(b − a)',
      '<code>str(x)[-1]</code> is the last character of the number. If it is a 7, or if x divides by 7, it is a BOOM. A minus sign stands at the front, so it does not get in the way.',
      '<code>str(x)[-1]</code> là ký tự cuối cùng của số. Nếu đó là 7, hoặc nếu x chia hết cho 7, thì là BOOM. Dấu trừ đứng ở đầu, nên không gây phiền gì.', '''
a = int(input())
b = int(input())
for x in range(a, b + 1):
    if x % 7 == 0 or str(x)[-1] == "7":
        print("BOOM")
    else:
        print(x)
'''),
     ('Two remainders', 'Hai số dư', 'best', 'O(b − a)',
      '<code>abs(x) % 10</code> is the last digit, also below 0: without <code>abs</code>, −3 would be a BOOM, because <code>-3 % 10</code> is 7. Join both conditions with <code>or</code>: one of them is enough, and 7 itself still says BOOM only once.',
      '<code>abs(x) % 10</code> là chữ số cuối cùng, kể cả với số âm: nếu thiếu <code>abs</code>, −3 sẽ thành BOOM, vì <code>-3 % 10</code> bằng 7. Nối hai điều kiện bằng <code>or</code>: chỉ cần một điều kiện đúng, và chính số 7 cũng chỉ hô BOOM một lần.', '''
a = int(input())
b = int(input())
for x in range(a, b + 1):
    if x % 7 == 0 or abs(x) % 10 == 7:
        print("BOOM")
    else:
        print(x)
'''))

ways('f7',
     ('A function that calls itself', 'Hàm tự gọi chính mình', 'best', 'O(n)',
      'For the first place in the picture there are n friends to choose from. After that, n − 1 friends are left: the same question again, just smaller. This is called <b>recursion</b>.',
      'Ở vị trí đầu tiên trong ảnh có n người để chọn. Sau đó còn lại n − 1 người: vẫn câu hỏi đó, chỉ nhỏ hơn. Cách này gọi là <b>đệ quy</b>.', '''
def orders(n):
    if n == 0:
        return 1
    return n * orders(n - 1)

print(orders(int(input())))
'''),
     ('Multiply in a loop', 'Nhân trong vòng lặp', 'best', 'O(n)',
      'Start with 1, not with 0, because 0 times anything stays 0. Then multiply by 1, 2, …, n. For n = 0 the loop does nothing, and the 1 stays: exactly right.',
      'Bắt đầu từ 1 chứ không phải 0, vì 0 nhân với gì cũng bằng 0. Rồi nhân với 1, 2, …, n. Với n = 0, vòng lặp không làm gì và số 1 vẫn còn đó: đúng như đề bài.', '''
n = int(input())
ways = 1
for i in range(1, n + 1):
    ways = ways * i
print(ways)
'''))

ways('f8',
     ('A list, max and index', 'Danh sách, max và index', 'best', 'O(n)',
      '<code>max</code> finds the highest score, and <code>index</code> finds the first place where it stands. Places start at 0, players at 1, so add 1.',
      '<code>max</code> tìm điểm cao nhất, còn <code>index</code> tìm vị trí đầu tiên của nó. Vị trí bắt đầu từ 0, người chơi từ 1, nên phải cộng 1.', '''
n = int(input())
a = [int(input()) for i in range(n)]
best = max(a)
print(best, a.index(best) + 1)
'''),
     ('Remember the best and who got it', 'Nhớ điểm cao nhất và người đạt', 'best', 'O(n)',
      'The first player leads at the start. Every later player only takes the lead with a <b>higher</b> score, so the first of several equal ones stays. Starting with 0 instead would be wrong if all scores are negative.',
      'Lúc đầu, người thứ nhất dẫn đầu. Những người sau chỉ vượt lên nếu có điểm <b>cao hơn</b>, nên trong nhiều người bằng điểm thì người đầu tiên được giữ lại. Nếu bắt đầu từ 0 thì sẽ sai khi mọi điểm đều âm.', '''
n = int(input())
best = int(input())
who = 1
for i in range(2, n + 1):
    x = int(input())
    if x > best:
        best = x
        who = i
print(best, who)
'''))

ways('f9',
     ('Two sums', 'Hai tổng', 'best', 'O(n)',
      '<code>a[::2]</code> takes every second number, starting with the first: all swings forward. <code>a[1::2]</code> takes the others: all swings back.',
      '<code>a[::2]</code> lấy cách một số một lần, bắt đầu từ số đầu tiên: mọi lần đung đưa về phía trước. <code>a[1::2]</code> lấy những số còn lại: mọi lần về phía sau.', '''
n = int(input())
a = [int(input()) for i in range(n)]
print(sum(a[::2]) - sum(a[1::2]))
'''),
     ('A sign that flips', 'Dấu đổi qua đổi lại', 'best', 'O(n)',
      'The variable <code>sign</code> is 1 for forward and −1 for back. After every swing it changes into the other one, without any <code>if</code>.',
      'Biến <code>sign</code> là 1 khi đi về phía trước và −1 khi về phía sau. Sau mỗi lần đung đưa, nó đổi sang giá trị kia mà không cần <code>if</code>.', '''
n = int(input())
place = 0
sign = 1
for i in range(n):
    place = place + sign * int(input())
    sign = -sign
print(place)
'''))

ways('f10',
     ('Compare with all before', 'So với mọi kết quả trước đó', 'ok', 'O(n²)',
      'For every result, look for the best one before it. That works, but it searches through the same numbers again and again.',
      'Với mỗi kết quả, tìm kết quả cao nhất đứng trước nó. Cách này đúng, nhưng cứ phải tìm lại trong cùng những số đó.', '''
n = int(input())
a = [int(input()) for i in range(n)]
records = 1
for i in range(1, n):
    if a[i] > max(a[:i]):
        records = records + 1
print(records)
'''),
     ('Remember the record', 'Nhớ kỷ lục', 'best', 'O(n)',
      'The record so far is all you need to know about the past. A higher result rings the bell and becomes the new record.',
      'Chỉ cần nhớ kỷ lục cho đến nay là đủ. Kết quả nào cao hơn thì làm chuông reo và trở thành kỷ lục mới.', '''
n = int(input())
best = int(input())
records = 1
for i in range(n - 1):
    x = int(input())
    if x > best:
        records = records + 1
        best = x
print(records)
'''))

ways('f11',
     ('Car by car', 'Từng toa một', 'ok', 'O(n)',
      'Car number i has i × (i + 1) seats. Add them all up in a loop.',
      'Toa số i có i × (i + 1) chỗ ngồi. Cộng tất cả lại trong một vòng lặp.', '''
n = int(input())
seats = 0
for i in range(1, n + 1):
    seats = seats + i * (i + 1)
print(seats)
'''),
     ('A formula', 'Một công thức', 'best', 'O(1)',
      'Three trains together are n × (n + 1) × (n + 2) seats. Check it: for 3 cars there are 2 + 6 + 12 = 20 seats, and 3 × 4 × 5 = 60 is three times as much. So no loop is needed.',
      'Ba đoàn tàu cộng lại có n × (n + 1) × (n + 2) chỗ ngồi. Thử xem: với 3 toa có 2 + 6 + 12 = 20 chỗ, và 3 × 4 × 5 = 60 gấp đúng ba lần. Vậy là không cần vòng lặp.', '''
n = int(input())
print(n * (n + 1) * (n + 2) // 3)
'''))

ways('f12',
     ('Sort, then cut off both ends', 'Sắp xếp rồi bỏ hai đầu', 'ok', 'O(n log n)',
      'In a sorted list the lowest mark is the first and the highest one the last. <code>a[1:-1]</code> is everything between them.',
      'Trong danh sách đã sắp xếp, điểm thấp nhất đứng đầu và điểm cao nhất đứng cuối. <code>a[1:-1]</code> là tất cả những số ở giữa.', '''
n = int(input())
a = [int(input()) for i in range(n)]
a.sort()
print(sum(a[1:-1]))
'''),
     ('sum, min and max', 'sum, min và max', 'best', 'O(n)',
      'Add up everything, and take away one lowest and one highest mark. If several judges gave the highest mark, only one of them is taken away: just as it should be.',
      'Cộng tất cả, rồi trừ đi một điểm thấp nhất và một điểm cao nhất. Nếu nhiều giám khảo cùng cho điểm cao nhất thì chỉ một điểm bị trừ: đúng như đề bài.', '''
n = int(input())
a = [int(input()) for i in range(n)]
print(sum(a) - min(a) - max(a))
'''),
     ('Everything in one loop', 'Tất cả trong một vòng lặp', 'best', 'O(n)',
      'Keep the sum, the lowest and the highest mark while reading. Then no list is needed. All three start with the first mark.',
      'Vừa đọc vừa giữ tổng, điểm thấp nhất và điểm cao nhất. Như vậy không cần danh sách. Cả ba đều bắt đầu bằng điểm đầu tiên.', '''
n = int(input())
total = low = high = int(input())
for i in range(n - 1):
    x = int(input())
    total = total + x
    if x < low:
        low = x
    if x > high:
        high = x
print(total - low - high)
'''))

ways('f13',
     ('Search for every seat', 'Tìm từng ghế', 'ok', 'O(n²)',
      'Go through the seats 1 to n, and look for each one in the list. The one that is not there is empty. Every search may go through the whole list.',
      'Đi qua các ghế từ 1 đến n, và tìm từng ghế trong danh sách. Ghế nào không có trong đó là ghế trống. Mỗi lần tìm có thể phải đi hết cả danh sách.', '''
n = int(input())
taken = [int(input()) for i in range(n - 1)]
for seat in range(1, n + 1):
    if seat not in taken:
        print(seat)
'''),
     ('The difference of two sums', 'Hiệu của hai tổng', 'best', 'O(n)',
      'All seats together make 1 + 2 + … + n = n × (n + 1) ÷ 2. Take away the taken seats, and only the number of the empty one is left. No list, no search!',
      'Tất cả các ghế cộng lại là 1 + 2 + … + n = n × (n + 1) ÷ 2. Trừ đi số của những ghế đã có người thì chỉ còn lại số của ghế trống. Không cần danh sách, cũng không cần tìm!', '''
n = int(input())
missing = n * (n + 1) // 2
for i in range(n - 1):
    missing = missing - int(input())
print(missing)
'''))
