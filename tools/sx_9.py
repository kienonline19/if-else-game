# Ways to solve World 9, Olympiad Peak, levels i1 to i13 (see sx.py), from the slowest to the fastest.
from sx import ways

ways('i1',
     ('Climb from every place', 'Leo từ mỗi vị trí', 'ok', 'O(n²)',
      'Start at every height and go right as long as the path goes up. If it goes up all the way, nearly the same climb is counted n times.',
      'Bắt đầu ở từng độ cao và đi sang phải chừng nào đường còn lên. Nếu đường lên suốt thì gần như cùng một đoạn được đếm đến n lần.', '''
n = int(input())
a = list(map(int, input().split()))
best = 0
for start in range(n):
    end = start + 1
    while end < n and a[end] > a[end - 1]:
        end = end + 1
    best = max(best, end - start)
print(best)
'''),
     ('One loop, one counter', 'Một vòng lặp, một bộ đếm', 'best', 'O(n)',
      'Every height either makes the climb longer, or it starts a new one with the length 1. Compare with the best after every step, not only when a climb ends: the best climb may be the last one.',
      'Mỗi độ cao hoặc làm đoạn dốc dài thêm, hoặc bắt đầu một đoạn mới với độ dài 1. Hãy so với kỷ lục sau mỗi bước, chứ không chỉ khi một đoạn kết thúc: đoạn tốt nhất có thể là đoạn cuối cùng.', '''
n = int(input())
a = list(map(int, input().split()))
best = climb = 1
for i in range(1, n):
    if a[i] > a[i - 1]:
        climb = climb + 1
    else:
        climb = 1
    if climb > best:
        best = climb
print(best)
'''))

ways('i2',
     ('Try every pair of days', 'Thử mọi cặp ngày', 'ok', 'O(n²)',
      'Choose a day to buy and a later day to sell, and keep the biggest difference. For 1000 days these are about 500 000 pairs.',
      'Chọn một ngày để mua và một ngày sau đó để bán, rồi giữ hiệu lớn nhất. Với 1000 ngày thì có khoảng 500 000 cặp.', '''
n = int(input())
a = list(map(int, input().split()))
profit = 0
for buy in range(n):
    for sell in range(buy + 1, n):
        profit = max(profit, a[sell] - a[buy])
print(profit)
'''),
     ('Remember the lowest price', 'Nhớ giá thấp nhất', 'best', 'O(n)',
      'For every day, only one question matters: what was the lowest price until today? Selling today brings today’s price minus that lowest price. The best of these profits is the answer.',
      'Với mỗi ngày chỉ có một câu hỏi quan trọng: cho đến hôm nay, giá thấp nhất là bao nhiêu? Bán hôm nay thì lãi bằng giá hôm nay trừ giá thấp nhất đó. Số lãi lớn nhất chính là đáp án.', '''
n = int(input())
a = list(map(int, input().split()))
lowest = a[0]
profit = 0
for price in a:
    if price < lowest:
        lowest = price
    if price - lowest > profit:
        profit = price - lowest
print(profit)
'''))

ways('i3',
     ('Three loops', 'Ba vòng lặp', 'slow', 'O(n³)',
      'Try all numbers of standing, lying and old yaks. For 500 yaks these are 125 million combinations: the judge does not wait that long.',
      'Thử mọi số trâu đứng, trâu nằm và trâu già. Với 500 con trâu thì có 125 triệu trường hợp: trình chấm không chờ lâu như vậy.', '''
n = int(input())
m = int(input())
found = False
for x in range(1, n + 1):
    for y in range(1, n + 1):
        for z in range(3, n + 1, 3):
            if x + y + z == n and 5 * x + 3 * y + z // 3 == m:
                print(x, y, z)
                found = True
if not found:
    print("NONE")
'''),
     ('Two loops', 'Hai vòng lặp', 'ok', 'O(m²)',
      'The third number follows from the other two: z = n − x − y. And there can’t be more than m ÷ 5 standing yaks or m ÷ 3 lying ones, or the hay is not enough.',
      'Số thứ ba suy ra từ hai số kia: z = n − x − y. Và không thể có hơn m ÷ 5 con trâu đứng hay m ÷ 3 con trâu nằm, nếu không sẽ thiếu cỏ.', '''
n = int(input())
m = int(input())
found = False
for x in range(1, m // 5 + 1):
    for y in range(1, m // 3 + 1):
        z = n - x - y
        if z > 0 and z % 3 == 0 and 5 * x + 3 * y + z // 3 == m:
            print(x, y, z)
            found = True
if not found:
    print("NONE")
'''),
     ('One loop and a little math', 'Một vòng lặp và một chút toán', 'best', 'O(m)',
      'Three times the hay is 15x + 9y + z = 3m. Take away x + y + z = n, and the old yaks are gone: 14x + 8y = 3m − n. So if x is known, y can be calculated, and z as well.',
      'Ba lần số cỏ là 15x + 9y + z = 3m. Trừ đi x + y + z = n thì trâu già biến mất: 14x + 8y = 3m − n. Vậy biết x thì tính được y, và cả z nữa.', '''
n = int(input())
m = int(input())
found = False
for x in range(1, m // 5 + 1):
    rest = 3 * m - n - 14 * x
    y = rest // 8
    z = n - x - y
    if rest % 8 == 0 and y > 0 and z > 0:
        print(x, y, z)
        found = True
if not found:
    print("NONE")
'''))

ways('i4',
     ('Two sums for every cut', 'Hai tổng cho mỗi chỗ cắt', 'ok', 'O(n²)',
      '<code>a[:i]</code> is the left part, <code>a[i:]</code> the right one. Python adds up both parts again for every cut.',
      '<code>a[:i]</code> là phần bên trái, <code>a[i:]</code> là phần bên phải. Với mỗi chỗ cắt, Python cộng lại cả hai phần từ đầu.', '''
n = int(input())
a = list(map(int, input().split()))
count = 0
for i in range(1, n):
    if sum(a[:i]) == sum(a[i:]):
        count = count + 1
print(count)
'''),
     ('Move the pieces from right to left', 'Chuyển từng miếng sang trái', 'best', 'O(n)',
      'At first all pieces lie on the right. Every step moves one piece to the left side: plus on one side, minus on the other. The last piece must stay, because both teams need at least one.',
      'Lúc đầu mọi miếng đều ở bên phải. Mỗi bước chuyển một miếng sang bên trái: bên này cộng, bên kia trừ. Miếng cuối cùng phải ở lại, vì đội nào cũng cần ít nhất một miếng.', '''
n = int(input())
a = list(map(int, input().split()))
left = 0
right = sum(a)
count = 0
for i in range(n - 1):
    left = left + a[i]
    right = right - a[i]
    if left == right:
        count = count + 1
print(count)
'''))

ways('i5',
     ('Try every pair', 'Thử từng cặp', 'ok', 'O(n²)',
      'The second crystal always comes after the first one, so no crystal is used twice. Start with a real product, not with 0: all products can be negative.',
      'Viên thứ hai luôn đứng sau viên thứ nhất, nên không viên nào được dùng hai lần. Hãy bắt đầu bằng một tích thật, đừng bắt đầu bằng 0: có thể mọi tích đều âm.', '''
n = int(input())
a = list(map(int, input().split()))
best = a[0] * a[1]
for i in range(n):
    for j in range(i + 1, n):
        if a[i] * a[j] > best:
            best = a[i] * a[j]
print(best)
'''),
     ('Sort and look at both ends', 'Sắp xếp rồi xem hai đầu', 'best', 'O(n log n)',
      'Only two pairs can win: the two biggest numbers, or the two smallest ones if they are negative, because minus times minus is plus. After sorting they stand at the two ends.',
      'Chỉ có hai cặp có thể thắng: hai số lớn nhất, hoặc hai số nhỏ nhất nếu chúng âm, vì âm nhân âm là dương. Sau khi sắp xếp, chúng đứng ở hai đầu.', '''
n = int(input())
a = sorted(map(int, input().split()))
print(max(a[0] * a[1], a[-1] * a[-2]))
'''))

ways('i6',
     ('Compare all pairs', 'So sánh mọi cặp', 'ok', 'O(n²)',
      'Calculate the difference of every pair. <code>abs</code> makes it positive, no matter which yeti stands higher.',
      'Tính hiệu của từng cặp. <code>abs</code> làm cho nó dương, dù bạn yeti nào đứng cao hơn.', '''
n = int(input())
a = list(map(int, input().split()))
best = abs(a[0] - a[1])
for i in range(n):
    for j in range(i + 1, n):
        best = min(best, abs(a[i] - a[j]))
print(best)
'''),
     ('Sort, then only neighbors', 'Sắp xếp rồi chỉ so hai số cạnh nhau', 'best', 'O(n log n)',
      'In sorted order, the two closest numbers always stand next to each other: anything between them would be even closer. So n − 1 comparisons are enough.',
      'Khi đã sắp xếp, hai số gần nhau nhất luôn đứng cạnh nhau: số nào nằm giữa chúng thì còn gần hơn nữa. Vì vậy chỉ cần n − 1 lần so sánh.', '''
n = int(input())
a = list(map(int, input().split()))
a.sort()
best = a[1] - a[0]
for i in range(1, n):
    gap = a[i] - a[i - 1]
    if gap < best:
        best = gap
print(best)
'''))

ways('i7',
     ('Three loops', 'Ba vòng lặp', 'slow', 'O(n³)',
      'Try all a ≤ b ≤ c and test a² + b² = c². For n = 500 that makes 21 million rounds.',
      'Thử mọi a ≤ b ≤ c và kiểm tra a² + b² = c². Với n = 500 thì có 21 triệu vòng.', '''
n = int(input())
count = 0
for a in range(1, n + 1):
    for b in range(a, n + 1):
        for c in range(b, n + 1):
            if a * a + b * b == c * c:
                count = count + 1
print(count)
'''),
     ('Two loops and a square root', 'Hai vòng lặp và căn bậc hai', 'ok', 'O(n²)',
      'Two sides decide about the third one. <code>isqrt</code> gives the root without its decimals, and c × c shows if anything was cut off. As soon as c gets too long, <code>break</code> ends the inner loop.',
      'Hai cạnh quyết định cạnh thứ ba. <code>isqrt</code> cho căn bậc hai đã bỏ phần thập phân, và c × c cho biết có gì bị bỏ đi không. Ngay khi c quá dài, <code>break</code> kết thúc vòng lặp bên trong.', '''
from math import isqrt
n = int(input())
count = 0
for a in range(1, n + 1):
    for b in range(a, n + 1):
        s = a * a + b * b
        c = isqrt(s)
        if c > n:
            break
        if c * c == s:
            count = count + 1
print(count)
'''),
     ('A recipe for all triangles', 'Công thức cho mọi tam giác', 'best', 'O(n · log n)',
      'Euclid found it: take u &gt; v without a common divisor, one of them even. Then u² − v², 2uv and u² + v² are the sides of a right triangle, and every other one is a bigger copy. So n // (u² + v²) triangles come from each pair.',
      'Ơ-clít đã tìm ra: lấy u &gt; v không có ước chung, một số chẵn một số lẻ. Khi đó u² − v², 2uv và u² + v² là các cạnh của một tam giác vuông, và mọi tam giác khác là bản phóng to. Vậy mỗi cặp cho n // (u² + v²) tam giác.', '''
from math import gcd
n = int(input())
count = 0
u = 2
while u * u + 1 <= n:
    for v in range(1, u):
        c = u * u + v * v
        if c <= n and (u + v) % 2 == 1 and gcd(u, v) == 1:
            count = count + n // c
    u = u + 1
print(count)
'''))

ways('i8',
     ('Digits as text', 'Chữ số dưới dạng chuỗi', 'ok', 'O((b − a) · digits)',
      'Turn every number into text, so its length and its digits are easy to get. Then add up the powers. The loop starts at <code>max(a, 0)</code>, because the minus sign of a negative number is no digit: <code>int("-")</code> would be an error.',
      'Đổi mỗi số thành chuỗi để dễ lấy độ dài và các chữ số. Sau đó cộng các lũy thừa lại. Vòng lặp bắt đầu từ <code>max(a, 0)</code>, vì dấu trừ của số âm không phải là chữ số: <code>int("-")</code> sẽ báo lỗi.', '''
a = int(input())
b = int(input())
found = False
for x in range(max(a, 0), b + 1):
    text = str(x)
    k = len(text)
    total = 0
    for c in text:
        total = total + int(c) ** k
    if total == x:
        print(x)
        found = True
if not found:
    print("NONE")
'''),
     ('Prepare the powers', 'Chuẩn bị sẵn các lũy thừa', 'best', 'O((b − a) · digits)',
      'There are only ten digits, so calculate their ten powers in advance. They only change when the numbers get one digit longer. After that, every digit costs just one look into the list.',
      'Chỉ có mười chữ số, nên hãy tính sẵn mười lũy thừa của chúng. Chúng chỉ thay đổi khi số dài thêm một chữ số. Sau đó mỗi chữ số chỉ tốn một lần tra danh sách.', '''
a = int(input())
b = int(input())
a = max(a, 0)
k = len(str(a))
power = [d ** k for d in range(10)]
found = False
for x in range(a, b + 1):
    if x >= 10 ** k:
        k = k + 1
        power = [d ** k for d in range(10)]
    total = 0
    rest = x
    while rest > 0:
        total = total + power[rest % 10]
        rest = rest // 10
    if total == x:
        print(x)
        found = True
if not found:
    print("NONE")
'''))

ways('i9',
     ('Two lists of times', 'Hai danh sách thời gian', 'best', 'O(n)',
      'Forget the meetings: it looks as if the ants walk through each other. Write down the shorter way of every ant, and take the biggest one of these. Do the same with the longer ways.',
      'Hãy quên các lần gặp nhau: trông như thể các con kiến đi xuyên qua nhau. Ghi lại đường ngắn hơn của mỗi con kiến và lấy số lớn nhất. Làm như vậy với các đường dài hơn.', '''
m = int(input())
n = int(input())
a = list(map(int, input().split()))
early = max([min(x, m - x) for x in a])
late = max([max(x, m - x) for x in a])
print(early, late)
'''),
     ('Everything in one loop', 'Tất cả trong một vòng lặp', 'best', 'O(n)',
      'Both answers grow while you look at the ants one after the other. No extra lists are needed.',
      'Cả hai đáp án lớn dần khi bạn xem lần lượt từng con kiến. Không cần thêm danh sách nào.', '''
m = int(input())
n = int(input())
a = list(map(int, input().split()))
early = 0
late = 0
for x in a:
    early = max(early, min(x, m - x))
    late = max(late, max(x, m - x))
print(early, late)
'''))

ways('i10',
     ('Search in the list', 'Tìm trong danh sách', 'ok', 'O(n²)',
      'Ask for bed 1, 2, 3, … if it is in the list. Every question makes Python walk through the list from the start.',
      'Lần lượt hỏi giường 1, 2, 3, … có trong danh sách không. Mỗi câu hỏi buộc Python đi lại danh sách từ đầu.', '''
n = int(input())
a = list(map(int, input().split()))
bed = 1
while bed in a:
    bed = bed + 1
print(bed)
'''),
     ('Search in a set', 'Tìm trong set', 'best', 'O(n)',
      'A <code>set</code> finds a number at once, no matter how many numbers it holds. The answer is never greater than n + 1, so there are few questions.',
      '<code>set</code> tìm thấy một số ngay lập tức, dù nó chứa bao nhiêu số. Đáp án không bao giờ lớn hơn n + 1, nên chỉ có ít câu hỏi.', '''
n = int(input())
taken = set(map(int, input().split()))
bed = 1
while bed in taken:
    bed = bed + 1
print(bed)
'''))

ways('i11',
     ('A formula for every ball', 'Công thức cho từng quả cầu', 'ok', 'O(n³)',
      'Mathematicians call the ball at place j of row i “i over j”. <code>comb(i, j)</code> calculates it. For every ball the calculation starts from zero.',
      'Các nhà toán học gọi quả cầu ở vị trí j của hàng i là “tổ hợp chập j của i”. <code>comb(i, j)</code> tính ra nó. Với mỗi quả cầu, phép tính lại bắt đầu từ đầu.', '''
from math import comb
n = int(input())
for i in range(n):
    print(*[comb(i, j) for j in range(i + 1)])
'''),
     ('Each row from the row before', 'Hàng sau từ hàng trước', 'best', 'O(n²)',
      'Every ball needs just one addition, because the row above is still in the list. <code>new</code> must be a list of its own, or you would change the row while you are still reading it.',
      'Mỗi quả cầu chỉ cần một phép cộng, vì hàng trên vẫn còn trong danh sách. <code>new</code> phải là một danh sách riêng, nếu không bạn sẽ thay đổi hàng khi vẫn còn đang đọc nó.', '''
n = int(input())
row = [1]
for i in range(n):
    print(*row)
    new = [1]
    for j in range(1, len(row)):
        new.append(row[j - 1] + row[j])
    new.append(1)
    row = new
'''))

ways('i12',
     ('Count every single number', 'Đếm từng tiếng một', 'slow', 'O(n · k)',
      'Play the game exactly: whoever does not say k moves to the end of the queue. With k = 1 000 000 000 the yetis would count for years.',
      'Chơi đúng như trò chơi: ai chưa đếm đến k thì chuyển xuống cuối hàng. Với k = 1 000 000 000 thì các bạn yeti phải đếm nhiều năm.', '''
from collections import deque
n = int(input())
k = int(input())
circle = deque(range(1, n + 1))
while len(circle) > 1:
    for i in range(k - 1):
        circle.append(circle.popleft())
    circle.popleft()
print(circle[0])
'''),
     ('Jump with %', 'Nhảy với %', 'ok', 'O(n²)',
      'The remainder tells at once where the counting ends, no matter how many times it goes around. Taking a yeti out of the list moves all others behind it one place on: that costs up to n steps.',
      'Số dư cho biết ngay việc đếm dừng ở đâu, dù có đi bao nhiêu vòng. Lấy một bạn ra khỏi danh sách làm mọi bạn phía sau dồn lên một chỗ: tốn đến n bước.', '''
n = int(input())
k = int(input())
circle = list(range(1, n + 1))
place = 0
while len(circle) > 1:
    place = (place + k - 1) % len(circle)
    circle.pop(place)
print(circle[0])
'''),
     ('Think backwards', 'Nghĩ ngược lại', 'best', 'O(n)',
      'With one yeti, the winner stands at place 0. If you know the winner’s place for a circle of size − 1, it moves k places on for a circle with one yeti more. So you only need one number and no list.',
      'Với một bạn yeti, người thắng ở vị trí 0. Nếu biết vị trí người thắng trong vòng tròn có size − 1 bạn, thì khi thêm một bạn, vị trí đó dịch đi k chỗ. Vì vậy chỉ cần một số, không cần danh sách.', '''
n = int(input())
k = int(input())
place = 0
for size in range(2, n + 1):
    place = (place + k) % size
print(place + 1)
'''))

ways('i13',
     ('Really sort: bubble sort', 'Sắp xếp thật: nổi bọt', 'ok', 'O(n²)',
      'Go through the line again and again, swap every wrong pair of neighbors, and count. After n trips, everybody stands in the right place.',
      'Đi dọc hàng nhiều lần, đổi chỗ mọi cặp đứng sai cạnh nhau, và đếm. Sau n lượt, ai cũng đứng đúng chỗ.', '''
n = int(input())
a = list(map(int, input().split()))
swaps = 0
for trip in range(n):
    for i in range(n - 1):
        if a[i] > a[i + 1]:
            a[i], a[i + 1] = a[i + 1], a[i]
            swaps = swaps + 1
print(swaps)
'''),
     ('Count the wrong pairs', 'Đếm các cặp sai thứ tự', 'ok', 'O(n²)',
      'Every swap repairs exactly one pair in which a taller yeti stands somewhere before a smaller one. So just count these pairs, without moving anybody.',
      'Mỗi lần đổi chỗ sửa đúng một cặp mà bạn cao hơn đứng ở đâu đó trước bạn thấp hơn. Vì vậy chỉ cần đếm các cặp này, không ai phải di chuyển.', '''
n = int(input())
a = list(map(int, input().split()))
swaps = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] > a[j]:
            swaps = swaps + 1
print(swaps)
'''),
     ('Count while merging', 'Đếm trong khi trộn', 'best', 'O(n log n)',
      'Split the line into two halves, sort both in the same way, and merge them. If a yeti from the right half comes first, it passes all that are still waiting in the left half: so many swaps at once.',
      'Chia hàng thành hai nửa, sắp xếp mỗi nửa theo cách đó, rồi trộn lại. Nếu một bạn ở nửa phải ra trước, bạn ấy vượt qua mọi bạn còn chờ ở nửa trái: bấy nhiêu lần đổi chỗ cùng một lúc.', '''
def sort(a):
    if len(a) < 2:
        return a, 0
    middle = len(a) // 2
    left, x = sort(a[:middle])
    right, y = sort(a[middle:])
    swaps = x + y
    line = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            line.append(left[i])
            i = i + 1
        else:
            line.append(right[j])
            j = j + 1
            swaps = swaps + len(left) - i
    return line + left[i:] + right[j:], swaps

n = int(input())
a = list(map(int, input().split()))
print(sort(a)[1])
'''))
