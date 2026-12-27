# Ways to solve World 6, Carousel Park, levels f14 to f26 (see sx.py), from the slowest to the fastest.
from sx import ways

ways('f14',
     ('Star by star', 'Từng ngôi sao', 'best', 'O(n²)',
      'The inner loop prints the stars of one row, one after the other. <code>end=""</code> keeps them on the same line, and the empty <code>print()</code> ends the row. <code>min(i, 2 * n - i)</code> goes up to n and down again.',
      'Vòng lặp bên trong in lần lượt từng ngôi sao của một hàng. <code>end=""</code> giữ chúng trên cùng một dòng, và <code>print()</code> trống kết thúc hàng. <code>min(i, 2 * n - i)</code> tăng đến n rồi lại giảm.', '''
n = int(input())
for i in range(1, 2 * n):
    for j in range(min(i, 2 * n - i)):
        print("*", end="")
    print()
'''),
     ('Text times a number', 'Chuỗi nhân với một số', 'best', 'O(n²)',
      '<code>"*" * i</code> is a text of i stars. One loop goes up to n, the other one goes down from n − 1, so the longest row comes only once. About n² stars are printed, and no program can print fewer.',
      '<code>"*" * i</code> là một chuỗi gồm i ngôi sao. Một vòng lặp đi lên đến n, vòng kia đi xuống từ n − 1, nên hàng dài nhất chỉ xuất hiện một lần. Có khoảng n² ngôi sao được in ra, và không chương trình nào in ít hơn được.', '''
n = int(input())
for i in range(1, n + 1):
    print("*" * i)
for i in range(n - 1, 0, -1):
    print("*" * i)
'''))

ways('f15',
     ('All pairs with an if', 'Mọi cặp với if', 'ok', 'O(n²)',
      'Both loops go from 1 to n, and the <code>if</code> lets a pair through only if the first number is smaller. More than half of the rounds are for nothing.',
      'Cả hai vòng lặp đều đi từ 1 đến n, và <code>if</code> chỉ cho qua những cặp có số thứ nhất nhỏ hơn. Hơn một nửa số vòng là vô ích.', '''
n = int(input())
for i in range(1, n + 1):
    for j in range(1, n + 1):
        if i < j:
            print(str(i) + "-" + str(j))
'''),
     ('Start after the first team', 'Bắt đầu ngay sau đội thứ nhất', 'best', 'O(n²)',
      'The second loop starts at i + 1. So every match comes exactly once, and nobody plays against themselves. <code>sep="-"</code> puts the dash between the numbers.',
      'Vòng lặp thứ hai bắt đầu từ i + 1. Vì vậy mỗi trận chỉ xuất hiện đúng một lần, và không đội nào đấu với chính mình. <code>sep="-"</code> đặt dấu gạch vào giữa hai số.', '''
n = int(input())
for i in range(1, n + 1):
    for j in range(i + 1, n + 1):
        print(i, j, sep="-")
'''))

ways('f16',
     ('Calculate the first seat of each row', 'Tính ghế đầu của mỗi hàng', 'best', 'O(n²)',
      'Before row r there are 1 + 2 + … + (r − 1) = r × (r − 1) ÷ 2 seats. So the row starts right after them, and <code>print(*range(…))</code> prints it at once.',
      'Trước hàng r có 1 + 2 + … + (r − 1) = r × (r − 1) ÷ 2 ghế. Vậy hàng này bắt đầu ngay sau đó, và <code>print(*range(…))</code> in cả hàng cùng một lúc.', '''
n = int(input())
for r in range(1, n + 1):
    before = r * (r - 1) // 2
    print(*range(before + 1, before + r + 1))
'''),
     ('A counter that never starts over', 'Bộ đếm không bao giờ quay lại', 'best', 'O(n²)',
      'The variable <code>seat</code> simply goes on counting from row to row. The inner loop only says how many seats the row gets.',
      'Biến <code>seat</code> cứ đếm tiếp từ hàng này sang hàng khác. Vòng lặp bên trong chỉ cho biết hàng đó có bao nhiêu ghế.', '''
n = int(input())
seat = 1
for row in range(1, n + 1):
    for i in range(row):
        print(seat, end=" ")
        seat = seat + 1
    print()
'''))

ways('f17',
     ('A new sum for every number', 'Tính lại tổng cho mỗi số', 'ok', 'O(n²)',
      'If you write <code>sum(a)</code> into the condition, Python adds up the whole list again for every single number. Short to write, but a lot of work.',
      'Nếu viết <code>sum(a)</code> vào điều kiện, Python sẽ cộng lại cả danh sách cho từng số một. Viết thì ngắn, nhưng tốn rất nhiều công.', '''
n = int(input())
a = list(map(int, input().split()))
count = 0
for x in a:
    if x * n > sum(a):
        count = count + 1
print(count)
'''),
     ('First the sum, then compare', 'Tính tổng trước rồi so sánh', 'best', 'O(n)',
      'You only know the average after the last number, so go through the list twice. Instead of dividing, multiply: x is greater than total ÷ n exactly if x × n is greater than total. That stays exact, even for giant numbers.',
      'Chỉ biết trung bình cộng sau số cuối cùng, nên phải đi qua danh sách hai lần. Thay vì chia, hãy nhân: x lớn hơn total ÷ n đúng khi x × n lớn hơn total. Như vậy luôn chính xác, kể cả với số khổng lồ.', '''
n = int(input())
a = list(map(int, input().split()))
total = sum(a)
count = 0
for x in a:
    if x * n > total:
        count = count + 1
print(count)
'''))

ways('f18',
     ('Sign by sign', 'Từng ký hiệu', 'best', 'O(h · w)',
      'Two loops go through all rows and columns. A sign is on the border if it is in the first or last row <b>or</b> in the first or last column.',
      'Hai vòng lặp đi qua mọi hàng và mọi cột. Một ký hiệu nằm ở viền nếu nó ở hàng đầu hoặc hàng cuối, <b>hoặc</b> ở cột đầu hoặc cột cuối.', '''
h = int(input())
w = int(input())
for r in range(h):
    for c in range(w):
        if r == 0 or r == h - 1 or c == 0 or c == w - 1:
            print("#", end="")
        else:
            print(".", end="")
    print()
'''),
     ('Two kinds of rows', 'Hai loại hàng', 'best', 'O(h · w)',
      'The first and the last row are full. All others have a # at both ends and w − 2 dots between them. If the frame is only 1 wide, every row is just one #.',
      'Hàng đầu và hàng cuối thì đầy. Các hàng còn lại có dấu # ở hai đầu và w − 2 dấu chấm ở giữa. Nếu khung chỉ rộng 1 thì hàng nào cũng chỉ là một dấu #.', '''
h = int(input())
w = int(input())
for r in range(h):
    if r == 0 or r == h - 1 or w == 1:
        print("#" * w)
    else:
        print("#" + "." * (w - 2) + "#")
'''))

ways('f19',
     ('Add up the sizes', 'Cộng theo từng cỡ', 'ok', 'O(n)',
      'There is 1 square of size n, there are 4 of size n − 1, 9 of the next size, and so on, up to n × n small ones. Add up all these square numbers.',
      'Có 1 hình vuông cỡ n, 4 hình cỡ n − 1, 9 hình cỡ tiếp theo, và cứ thế, đến n × n hình nhỏ nhất. Cộng tất cả các số chính phương này lại.', '''
n = int(input())
count = 0
for k in range(1, n + 1):
    count = count + k * k
print(count)
'''),
     ('The formula for square numbers', 'Công thức tổng bình phương', 'best', 'O(1)',
      '1 + 4 + 9 + … + n² = n × (n + 1) × (2n + 1) ÷ 6. For a board with 8 × 8 fields that is 8 × 9 × 17 ÷ 6 = 204 squares.',
      '1 + 4 + 9 + … + n² = n × (n + 1) × (2n + 1) ÷ 6. Với bàn cờ 8 × 8 ô thì là 8 × 9 × 17 ÷ 6 = 204 hình vuông.', '''
n = int(input())
print(n * (n + 1) * (2 * n + 1) // 6)
'''))

ways('f20',
     ('Sort without doubles', 'Sắp xếp và bỏ số trùng', 'ok', 'O(n log n)',
      'A <code>set</code> keeps every result only once. Sorted from small to big, the silver one is the second from the end, <code>b[-2]</code>. With only one result left there is no silver.',
      '<code>set</code> chỉ giữ mỗi kết quả một lần. Sau khi sắp xếp từ nhỏ đến lớn, huy chương bạc là số thứ hai từ cuối, <code>b[-2]</code>. Nếu chỉ còn một kết quả thì không có huy chương bạc.', '''
n = int(input())
b = sorted(set(map(int, input().split())))
if len(b) < 2:
    print("NONE")
else:
    print(b[-2])
'''),
     ('Throw out the best, then max', 'Bỏ số lớn nhất rồi dùng max', 'best', 'O(n)',
      'Find the best result, collect all results that are smaller, and take the highest one of these.',
      'Tìm kết quả cao nhất, gom mọi kết quả nhỏ hơn nó, rồi lấy số lớn nhất trong đó.', '''
n = int(input())
a = list(map(int, input().split()))
gold = max(a)
rest = [x for x in a if x < gold]
if rest:
    print(max(rest))
else:
    print("NONE")
'''),
     ('Gold and silver in one loop', 'Vàng và bạc trong một vòng lặp', 'best', 'O(n)',
      'A new best result pushes the old gold down to silver. A result between the two becomes the new silver. One trip through the list is enough.',
      'Kết quả cao nhất mới đẩy huy chương vàng cũ xuống thành bạc. Kết quả nằm giữa hai số đó thành huy chương bạc mới. Chỉ cần đi qua danh sách một lần.', '''
n = int(input())
gold = silver = None
for x in map(int, input().split()):
    if gold is None or x > gold:
        silver = gold
        gold = x
    elif x < gold and (silver is None or x > silver):
        silver = x
if silver is None:
    print("NONE")
else:
    print(silver)
'''))

ways('f21',
     ('Start a new count at every place', 'Đếm lại từ mỗi vị trí', 'ok', 'O(n²)',
      'From every color, go to the right as long as the color stays the same. If all colors are equal, this counts nearly the same streak n times.',
      'Từ mỗi màu, đi sang phải chừng nào màu còn giống nhau. Nếu mọi màu đều giống nhau, cách này đếm gần như cùng một chuỗi đến n lần.', '''
n = int(input())
a = list(map(int, input().split()))
longest = 0
for i in range(n):
    j = i
    while j < n and a[j] == a[i]:
        j = j + 1
    longest = max(longest, j - i)
print(longest)
'''),
     ('One loop with two counters', 'Một vòng lặp với hai bộ đếm', 'best', 'O(n)',
      'Compare every color with the one before it. The streak goes on, or it starts over at 1. The longest streak so far is remembered after every step, so a streak at the very end counts, too.',
      'So mỗi màu với màu ngay trước nó. Chuỗi được kéo dài, hoặc bắt đầu lại từ 1. Sau mỗi bước, chuỗi dài nhất cho đến nay được nhớ lại, nên chuỗi ở tận cuối cũng được tính.', '''
n = int(input())
a = list(map(int, input().split()))
longest = streak = 1
for i in range(1, n):
    if a[i] == a[i - 1]:
        streak = streak + 1
    else:
        streak = 1
    longest = max(longest, streak)
print(longest)
'''))

ways('f22',
     ('Three neighbors at a time', 'Mỗi lần ba điểm cạnh nhau', 'best', 'O(n)',
      '<code>zip(a, a[1:], a[2:])</code> gives every point together with the next two. The middle one is a hill if it is higher than both others.',
      '<code>zip(a, a[1:], a[2:])</code> cho mỗi điểm cùng với hai điểm tiếp theo. Điểm ở giữa là đỉnh dốc nếu nó cao hơn cả hai điểm kia.', '''
n = int(input())
a = list(map(int, input().split()))
hills = 0
for left, middle, right in zip(a, a[1:], a[2:]):
    if left < middle > right:
        hills = hills + 1
print(hills)
'''),
     ('Look left and right', 'Nhìn sang trái và sang phải', 'best', 'O(n)',
      'The loop starts at the second point and ends at the last but one, so <code>a[i - 1]</code> and <code>a[i + 1]</code> always exist. With fewer than 3 points it does not run at all.',
      'Vòng lặp bắt đầu ở điểm thứ hai và kết thúc ở điểm áp chót, nên <code>a[i - 1]</code> và <code>a[i + 1]</code> luôn tồn tại. Nếu có ít hơn 3 điểm thì nó không chạy lần nào.', '''
n = int(input())
a = list(map(int, input().split()))
hills = 0
for i in range(1, n - 1):
    if a[i] > a[i - 1] and a[i] > a[i + 1]:
        hills = hills + 1
print(hills)
'''))

ways('f23',
     ('Turn the row around', 'Đảo ngược hàng', 'best', 'O(r · s)',
      'Make each row as a list. Every second row is turned around with <code>reverse()</code> before it is printed.',
      'Tạo mỗi hàng thành một danh sách. Cứ hai hàng thì một hàng được đảo ngược bằng <code>reverse()</code> trước khi in.', '''
r = int(input())
s = int(input())
for i in range(r):
    row = list(range(i * s + 1, i * s + s + 1))
    if i % 2 == 1:
        row.reverse()
    print(*row)
'''),
     ('Count up or count down', 'Đếm lên hoặc đếm xuống', 'best', 'O(r · s)',
      'The last seat of row i is i × s, and the first one is s − 1 less. In the odd rows the loop goes from the first to the last seat, in the even rows from the last to the first.',
      'Ghế cuối của hàng i là i × s, còn ghế đầu thì nhỏ hơn s − 1. Ở hàng lẻ, vòng lặp đi từ ghế đầu đến ghế cuối, ở hàng chẵn thì từ ghế cuối về ghế đầu.', '''
r = int(input())
s = int(input())
for i in range(1, r + 1):
    last = i * s
    first = last - s + 1
    if i % 2 == 1:
        print(*range(first, last + 1))
    else:
        print(*range(last, first - 1, -1))
'''))

ways('f24',
     ('Try 0 coins, 1 coin, 2 coins, …', 'Thử 0 xu, 1 xu, 2 xu, …', 'slow', 'O(n · x)',
      'Play the whole day with 0 coins, then with 1, then with 2, until Bit never runs out. That is right, but if Bit needs x coins, the day is played x times. On an expensive day that can be 100 000 times.',
      'Chơi cả ngày với 0 xu, rồi 1 xu, rồi 2 xu, cho đến khi Bit không bao giờ hết tiền. Cách này đúng, nhưng nếu Bit cần x xu thì phải chơi cả ngày x lần. Vào một ngày đắt đỏ thì có thể đến 100 000 lần.', '''
n = int(input())
a = list(map(int, input().split()))
start = 0
while True:
    coins = start
    ok = True
    for x in a:
        coins = coins + x
        if coins < 0:
            ok = False
    if ok:
        break
    start = start + 1
print(start)
'''),
     ('Find the lowest point', 'Tìm điểm thấp nhất', 'best', 'O(n)',
      'Start with 0 coins and allow debts. The lowest point of the day shows how much is missing: if it is −5, then 5 coins at the start are just enough. If it never goes below 0, no coins are needed.',
      'Bắt đầu với 0 xu và cho phép nợ. Điểm thấp nhất trong ngày cho biết còn thiếu bao nhiêu: nếu là −5 thì 5 xu lúc đầu là vừa đủ. Nếu không bao giờ xuống dưới 0 thì không cần xu nào.', '''
n = int(input())
a = list(map(int, input().split()))
coins = 0
lowest = 0
for x in a:
    coins = coins + x
    if coins < lowest:
        lowest = coins
print(-lowest)
'''))

ways('f25',
     ('Try every pair', 'Thử từng cặp', 'ok', 'O(n²)',
      'The second kid always comes after the first one in the list. So no pair is counted twice, and nobody is paired with themselves. For 100 kids these are 4950 pairs.',
      'Bạn thứ hai luôn đứng sau bạn thứ nhất trong danh sách. Vì vậy không cặp nào bị đếm hai lần, và không ai ghép với chính mình. Với 100 bạn thì có 4950 cặp.', '''
n = int(input())
s = int(input())
a = list(map(int, input().split()))
pairs = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] + a[j] == s:
            pairs = pairs + 1
print(pairs)
'''),
     ('Remember the kids before', 'Nhớ những bạn đã đi qua', 'best', 'O(n)',
      'A kid of weight x needs a partner of weight s − x. A dictionary knows how many kids of each weight came before, so one look is enough to count all partners.',
      'Bạn nặng x cần một bạn nặng s − x. Một từ điển nhớ xem trước đó có bao nhiêu bạn với mỗi cân nặng, nên chỉ cần tra một lần là đếm được mọi bạn ghép đôi.', '''
n = int(input())
s = int(input())
a = list(map(int, input().split()))
seen = {}
pairs = 0
for x in a:
    pairs = pairs + seen.get(s - x, 0)
    seen[x] = seen.get(x, 0) + 1
print(pairs)
'''))

ways('f26',
     ('Add up every stretch again', 'Cộng lại từng đoạn', 'ok', 'O(n · k)',
      'For every possible first day, add up the next k days with <code>sum</code>. Only a <b>bigger</b> total wins, so the earliest of several equal ones stays.',
      'Với mỗi ngày bắt đầu có thể, cộng k ngày tiếp theo bằng <code>sum</code>. Chỉ tổng <b>lớn hơn</b> mới thắng, nên trong nhiều đoạn bằng nhau thì đoạn sớm nhất được giữ lại.', '''
n = int(input())
k = int(input())
a = list(map(int, input().split()))
best = sum(a[:k])
day = 1
for i in range(1, n - k + 1):
    total = sum(a[i:i + k])
    if total > best:
        best = total
        day = i + 1
print(best, day)
'''),
     ('A sliding window', 'Cửa sổ trượt', 'best', 'O(n)',
      'If the window slides one day to the right, only two days change: the new one comes in, and the oldest one goes out. So every new total costs just one plus and one minus.',
      'Khi cửa sổ trượt sang phải một ngày, chỉ có hai ngày thay đổi: ngày mới đi vào, ngày cũ nhất đi ra. Vì vậy mỗi tổng mới chỉ tốn một phép cộng và một phép trừ.', '''
n = int(input())
k = int(input())
a = list(map(int, input().split()))
total = sum(a[:k])
best = total
day = 1
for i in range(k, n):
    total = total + a[i] - a[i - k]
    if total > best:
        best = total
        day = i - k + 2
print(best, day)
'''))
