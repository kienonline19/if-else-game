# Ways to solve World 9, Olympiad Peak, levels i14 to i26 (see sx.py), from the slowest to the fastest.
from sx import ways

ways('i14',
     ('Store everything, then play it', 'Lưu lại tất cả rồi mô phỏng', 'best', 'O(n)',
      'Read all lines into a list of pairs first. Then go through them and note for each yeti when its ride starts: when it arrives, or when the lift is free. The later of the two counts.',
      'Trước hết đọc mọi dòng vào một danh sách các cặp. Sau đó đi qua từng cặp và ghi lại chuyến của mỗi bạn bắt đầu khi nào: khi bạn ấy đến, hoặc khi cáp treo rảnh. Thời điểm muộn hơn được tính.', '''
n = int(input())
yetis = []
for i in range(n):
    arrive, ride = map(int, input().split())
    yetis.append((arrive, ride))
free = 0
waiting = 0
for arrive, ride in yetis:
    start = max(arrive, free)
    waiting = waiting + start - arrive
    free = start + ride
print(waiting, free)
'''),
     ('Read and calculate at once', 'Vừa đọc vừa tính', 'best', 'O(n)',
      'The minute when the lift is free again is all you need to know about the yetis before. So every line can be forgotten right away.',
      'Chỉ cần biết phút mà cáp treo rảnh trở lại, không cần gì thêm về các bạn trước đó. Vì vậy có thể quên ngay từng dòng.', '''
n = int(input())
free = 0
waiting = 0
for i in range(n):
    arrive, ride = map(int, input().split())
    if arrive > free:
        free = arrive
    waiting = waiting + free - arrive
    free = free + ride
print(waiting, free)
'''))

ways('i15',
     ('Three loops', 'Ba vòng lặp', 'slow', 'O(n³)',
      'Try every start and every end, and add up all parts between them again each time. For 500 parts these are 21 million additions.',
      'Thử mọi điểm bắt đầu và mọi điểm kết thúc, và mỗi lần lại cộng mọi phần ở giữa. Với 500 phần thì có 21 triệu phép cộng.', '''
n = int(input())
a = list(map(int, input().split()))
best = a[0]
for start in range(n):
    for end in range(start, n):
        total = 0
        for i in range(start, end + 1):
            total = total + a[i]
        if total > best:
            best = total
print(best)
'''),
     ('Two loops', 'Hai vòng lặp', 'ok', 'O(n²)',
      'If the run gets one part longer, its sum only changes by this one part. So the third loop is not needed.',
      'Khi đường trượt dài thêm một phần, tổng chỉ thay đổi đúng phần đó. Vì vậy không cần vòng lặp thứ ba.', '''
n = int(input())
a = list(map(int, input().split()))
best = a[0]
for start in range(n):
    total = 0
    for end in range(start, n):
        total = total + a[end]
        if total > best:
            best = total
print(best)
'''),
     ('Kadane’s idea', 'Ý tưởng của Kadane', 'best', 'O(n)',
      'The best run that ends here is either this part alone, or this part together with the best run that ended just before. One loop is enough! The programmer Jay Kadane found this in less than a minute.',
      'Đường trượt tốt nhất kết thúc ở đây hoặc chỉ gồm phần này, hoặc là phần này cộng với đường tốt nhất kết thúc ngay trước nó. Chỉ cần một vòng lặp! Lập trình viên Jay Kadane đã nghĩ ra điều này trong chưa đầy một phút.', '''
n = int(input())
a = list(map(int, input().split()))
run = a[0]
best = a[0]
for x in a[1:]:
    run = max(x, run + x)
    best = max(best, run)
print(best)
'''))

ways('i16',
     ('Mark every meter', 'Đánh dấu từng mét', 'ok', 'O(n · m)',
      'A list has one place for each of the m = 1000 meters. Marking a meter twice changes nothing, so doubles take care of themselves.',
      'Danh sách có một chỗ cho mỗi mét trong m = 1000 mét. Đánh dấu một mét hai lần không thay đổi gì, nên chỗ trùng tự được giải quyết.', '''
n = int(input())
dug = [False] * 1001
for i in range(n):
    a, b = map(int, input().split())
    for x in range(a, b + 1):
        dug[x] = True
print(sum(dug))
'''),
     ('Sort the tunnels', 'Sắp xếp các đường hầm', 'best', 'O(n log n)',
      'Go through the tunnels from left to right, and remember the last meter that is dug. Of every tunnel, only the part behind this meter is new. This works for walls of any length.',
      'Đi qua các đường hầm từ trái sang phải, và nhớ mét cuối cùng đã được đào. Ở mỗi đường hầm, chỉ phần nằm sau mét đó là mới. Cách này dùng được cho bức tường dài bao nhiêu cũng được.', '''
n = int(input())
tunnels = []
for i in range(n):
    a, b = map(int, input().split())
    tunnels.append((a, b))
tunnels.sort()
count = 0
last = 0
for a, b in tunnels:
    a = max(a, last + 1)
    if b >= a:
        count = count + b - a + 1
        last = b
print(count)
'''))

ways('i17',
     ('Try every meter of the road', 'Thử từng mét đường', 'slow', 'O(n · m)',
      'Calculate the sum of all ways for every place from the first friend to the last one. If they live a thousand kilometers apart, that is a million places.',
      'Tính tổng các quãng đường cho mọi chỗ từ người bạn đầu tiên đến người cuối cùng. Nếu họ sống cách nhau một nghìn ki-lô-mét thì có một triệu chỗ.', '''
n = int(input())
a = list(map(int, input().split()))
best = None
for hut in range(min(a), max(a) + 1):
    total = 0
    for x in a:
        total = total + abs(x - hut)
    if best is None or total < best:
        best = total
print(best)
'''),
     ('Build at one of the friends', 'Xây ở chỗ một người bạn', 'ok', 'O(n²)',
      'It is never necessary to build between two friends: moving to one of them is at least as good. So try only the n places where somebody lives.',
      'Không bao giờ cần xây ở giữa hai người bạn: dời đến chỗ một trong hai người thì ít nhất cũng tốt bằng. Vì vậy chỉ cần thử n chỗ có người sống.', '''
n = int(input())
a = list(map(int, input().split()))
print(min(sum(abs(x - hut) for x in a) for hut in a))
'''),
     ('The friend in the middle', 'Người bạn ở chính giữa', 'best', 'O(n log n)',
      'As long as more friends live on one side, moving the hut to that side makes the sum smaller. It is smallest where both sides are equal: at the <b>median</b>, the middle of the sorted list.',
      'Chừng nào một bên còn nhiều bạn hơn thì dời ngôi nhà về bên đó làm tổng nhỏ đi. Tổng nhỏ nhất ở nơi hai bên bằng nhau: tại <b>trung vị</b>, số ở chính giữa danh sách đã sắp xếp.', '''
n = int(input())
a = list(map(int, input().split()))
a.sort()
hut = a[n // 2]
total = 0
for x in a:
    total = total + abs(x - hut)
print(total)
'''))

ways('i18',
     ('Count every number again', 'Đếm lại từng số', 'ok', 'O(n²)',
      '<code>a.count(x)</code> goes through the whole list for every number. Going from small to big, a later number only wins if it comes more often.',
      '<code>a.count(x)</code> đi qua cả danh sách cho từng số. Khi đi từ nhỏ đến lớn, số đến sau chỉ thắng nếu xuất hiện nhiều hơn.', '''
n = int(input())
a = list(map(int, input().split()))
a.sort()
best = a[0]
times = 0
for x in a:
    if a.count(x) > times:
        best = x
        times = a.count(x)
print(best, times)
'''),
     ('Sort and count streaks', 'Sắp xếp rồi đếm chuỗi liền nhau', 'best', 'O(n log n)',
      'After sorting, equal numbers stand side by side. So the task becomes Color Streak: find the longest streak. The first one of that length has the smallest number.',
      'Sau khi sắp xếp, các số bằng nhau đứng cạnh nhau. Vậy bài toán trở thành màn Chuỗi màu may mắn: tìm chuỗi dài nhất. Chuỗi đầu tiên có độ dài đó mang số nhỏ nhất.', '''
n = int(input())
a = sorted(map(int, input().split()))
best = a[0]
times = streak = 1
for i in range(1, n):
    if a[i] == a[i - 1]:
        streak = streak + 1
    else:
        streak = 1
    if streak > times:
        times = streak
        best = a[i]
print(best, times)
'''),
     ('A dictionary', 'Từ điển', 'best', 'O(n log n)',
      'The dictionary counts all numbers in one single trip. Only sorting the different numbers takes a little longer, and it makes sure that the smallest one wins a tie.',
      'Từ điển đếm mọi số chỉ trong một lượt. Chỉ việc sắp xếp các số khác nhau là lâu hơn một chút, và nó bảo đảm số nhỏ nhất thắng khi bằng nhau.', '''
n = int(input())
a = list(map(int, input().split()))
count = {}
for x in a:
    count[x] = count.get(x, 0) + 1
best = min(a)
for x in sorted(count):
    if count[x] > count[best]:
        best = x
print(best, count[best])
'''))

ways('i19',
     ('Add up every stretch', 'Cộng từng đoạn', 'slow', 'O(n³)',
      'Look at all stretches of 1 ball, then of 2, 3, … and add up each one from scratch. Many balls are added again and again.',
      'Xem mọi đoạn 1 quả, rồi 2 quả, 3 quả, … và mỗi đoạn lại cộng từ đầu. Rất nhiều quả bị cộng đi cộng lại.', '''
n = int(input())
s = int(input())
a = list(map(int, input().split()))
best = 0
for length in range(1, n + 1):
    for start in range(n - length + 1):
        weight = 0
        for i in range(start, start + length):
            weight = weight + a[i]
        if weight >= s and best == 0:
            best = length
if best == 0:
    print("NONE")
else:
    print(best)
'''),
     ('Start at every ball', 'Bắt đầu ở từng quả', 'ok', 'O(n²)',
      'From every ball, take its neighbors on the right until the weight is enough, then stop with <code>break</code>. Keep the shortest stretch.',
      'Từ mỗi quả, lấy thêm các quả bên phải cho đến khi đủ nặng, rồi dừng bằng <code>break</code>. Giữ lại đoạn ngắn nhất.', '''
n = int(input())
s = int(input())
a = list(map(int, input().split()))
best = n + 1
for start in range(n):
    weight = 0
    for end in range(start, n):
        weight = weight + a[end]
        if weight >= s:
            best = min(best, end - start + 1)
            break
if best > n:
    print("NONE")
else:
    print(best)
'''),
     ('A sliding window', 'Cửa sổ trượt', 'best', 'O(n)',
      'Balls come in at the front, and go out at the back as long as the rest is heavy enough. This works because no ball has a weight below zero: fewer balls always weigh less.',
      'Các quả đi vào ở phía trước, và đi ra ở phía sau chừng nào phần còn lại vẫn đủ nặng. Cách này đúng vì không quả nào nặng dưới 0: ít quả hơn thì luôn nhẹ hơn.', '''
n = int(input())
s = int(input())
a = list(map(int, input().split()))
best = n + 1
start = 0
weight = 0
for end in range(n):
    weight = weight + a[end]
    while weight >= s:
        best = min(best, end - start + 1)
        weight = weight - a[start]
        start = start + 1
if best > n:
    print("NONE")
else:
    print(best)
'''))

ways('i20',
     ('Test every number', 'Kiểm tra từng số', 'slow', 'O(x · log x)',
      'Divide every number by 2, 3 and 5 as long as possible. If 1 is left, it is an ice brick. Here x is the answer, and brick 1000 is 51 200 000.',
      'Chia mỗi số cho 2, 3 và 5 chừng nào còn chia hết. Nếu còn lại 1 thì đó là một viên gạch băng. Ở đây x là đáp án, và viên thứ 1000 là 51 200 000.', '''
n = int(input())
x = 0
count = 0
while count < n:
    x = x + 1
    rest = x
    for p in [2, 3, 5]:
        while rest % p == 0:
            rest = rest // p
    if rest == 1:
        count = count + 1
print(x)
'''),
     ('Always take the smallest brick', 'Luôn lấy viên nhỏ nhất', 'ok', 'O(n log n)',
      'A heap is a box that always hands out its smallest number. Take it out, and put it back times 2, times 3 and times 5. The set <code>seen</code> keeps doubles out, such as 2 × 3 and 3 × 2.',
      'Heap là một chiếc hộp luôn đưa ra số nhỏ nhất của nó. Lấy số đó ra, rồi bỏ lại vào số đó nhân 2, nhân 3 và nhân 5. Set <code>seen</code> chặn các số trùng, ví dụ 2 × 3 và 3 × 2.', '''
from heapq import heappush, heappop
n = int(input())
box = [1]
seen = {1}
for i in range(n):
    x = heappop(box)
    for p in [2, 3, 5]:
        if x * p not in seen:
            seen.add(x * p)
            heappush(box, x * p)
print(x)
'''),
     ('Three pointers', 'Ba con trỏ', 'best', 'O(n)',
      'Every brick is a smaller brick times 2, 3 or 5. Three pointers say which brick is next for each factor. If two products are equal, both pointers move on, so nothing comes twice.',
      'Mỗi viên gạch là một viên nhỏ hơn nhân với 2, 3 hoặc 5. Ba con trỏ cho biết viên nào đến lượt với mỗi thừa số. Nếu hai tích bằng nhau thì cả hai con trỏ đều tiến lên, nên không có số nào lặp lại.', '''
n = int(input())
row = [1]
i2 = i3 = i5 = 0
while len(row) < n:
    x = min(row[i2] * 2, row[i3] * 3, row[i5] * 5)
    row.append(x)
    if x == row[i2] * 2:
        i2 = i2 + 1
    if x == row[i3] * 3:
        i3 = i3 + 1
    if x == row[i5] * 5:
        i5 = i5 + 1
print(row[n - 1])
'''))

ways('i21',
     ('Try all lengths from the longest', 'Thử mọi độ dài từ dài nhất', 'slow', 'O(n · m)',
      'Start with the longest rope m and go down one meter at a time, until there are enough pieces. With a billion meters that takes a billion rounds.',
      'Bắt đầu từ sợi dây dài nhất m và mỗi lần giảm một mét, cho đến khi có đủ đoạn. Với một tỉ mét thì mất một tỉ vòng.', '''
n = int(input())
k = int(input())
a = list(map(int, input().split()))
x = max(a)
while x > 0:
    pieces = 0
    for r in a:
        pieces = pieces + r // x
    if pieces >= k:
        break
    x = x - 1
print(x)
'''),
     ('Halve the search range', 'Chia đôi khoảng tìm kiếm', 'best', 'O(n · log m)',
      'If a length works, every shorter one works, too. So one try in the middle rules out half of all lengths. After 30 tries, one single length is left out of a billion. This is called binary search on the answer.',
      'Nếu một độ dài dùng được thì mọi độ dài ngắn hơn cũng dùng được. Vì vậy mỗi lần thử ở giữa loại bỏ một nửa số độ dài. Sau 30 lần thử, từ một tỉ độ dài chỉ còn lại một. Cách này gọi là tìm kiếm nhị phân trên đáp án.', '''
n = int(input())
k = int(input())
a = list(map(int, input().split()))
low = 0
high = max(a) + 1
while high - low > 1:
    x = (low + high) // 2
    pieces = 0
    for r in a:
        pieces = pieces + r // x
    if pieces >= k:
        low = x
    else:
        high = x
print(low)
'''))

ways('i22',
     ('Test every stretch', 'Kiểm tra từng đoạn', 'slow', 'O(n³)',
      'Take every start and every end, and compare the flags from both sides. For 500 flags there are 125 000 stretches, and comparing a long one takes long.',
      'Lấy mọi điểm đầu và mọi điểm cuối, rồi so các lá cờ từ hai phía. Với 500 lá cờ thì có 125 000 đoạn, và so sánh một đoạn dài thì mất nhiều thời gian.', '''
n = int(input())
a = list(map(int, input().split()))
best = 1
for start in range(n):
    for end in range(start, n):
        same = 0
        for i in range(end - start + 1):
            if a[start + i] == a[end - i]:
                same = same + 1
        if same == end - start + 1 and same > best:
            best = same
print(best)
'''),
     ('Compare with the stretch turned around', 'So với đoạn đảo ngược', 'ok', 'O(n³)',
      '<code>part[::-1]</code> is the stretch read backwards. Python compares both lists by itself, and very quickly. Only look at stretches that are longer than the best one.',
      '<code>part[::-1]</code> là đoạn đọc ngược. Python tự so hai danh sách, và rất nhanh. Chỉ xem những đoạn dài hơn đoạn tốt nhất.', '''
n = int(input())
a = list(map(int, input().split()))
best = 1
for start in range(n):
    for end in range(start + best + 1, n + 1):
        part = a[start:end]
        if part == part[::-1]:
            best = end - start
print(best)
'''),
     ('Grow from the middle', 'Lớn dần từ giữa', 'best', 'O(n²)',
      'There are 2n − 1 possible middles: on a flag, or between two flags. From each of them, go to both sides as long as the flags are equal. Most mirrors end after a few steps.',
      'Có 2n − 1 điểm giữa có thể: trên một lá cờ, hoặc giữa hai lá cờ. Từ mỗi điểm, đi ra hai phía chừng nào các lá cờ còn giống nhau. Phần lớn các tấm gương kết thúc sau vài bước.', '''
n = int(input())
a = list(map(int, input().split()))
best = 1
for middle in range(n):
    for start in [middle, middle + 1]:
        left = middle
        right = start
        while left >= 0 and right < n and a[left] == a[right]:
            left = left - 1
            right = right + 1
        best = max(best, right - left - 1)
print(best)
'''))

ways('i23',
     ('Look at every sign', 'Xem từng tấm biển', 'slow', 'O(n)',
      'Count the ones in the text of every number. That is easy to write, but a billion signs are too many.',
      'Đếm số 1 trong chuỗi của từng số. Viết thì dễ, nhưng một tỉ tấm biển là quá nhiều.', '''
n = int(input())
count = 0
for x in range(1, n + 1):
    count = count + str(x).count("1")
print(count)
'''),
     ('One place at a time', 'Từng hàng một', 'best', 'O(digits)',
      'In the tens place, the 1 comes ten times in every full hundred: that is <code>left * place</code>. The last hundred may be incomplete. If its tens digit is greater than 1, all ten ones are there; if it is exactly 1, only as many as the rest says.',
      'Ở hàng chục, cứ mỗi trăm đầy đủ thì số 1 xuất hiện mười lần: đó là <code>left * place</code>. Trăm cuối cùng có thể chưa đầy đủ. Nếu chữ số hàng chục lớn hơn 1 thì có đủ mười số 1; nếu đúng bằng 1 thì chỉ có theo phần còn lại.', '''
n = int(input())
count = 0
place = 1
while place <= n:
    left = n // (place * 10)
    digit = n // place % 10
    right = n % place
    count = count + left * place
    if digit > 1:
        count = count + place
    elif digit == 1:
        count = count + right + 1
    place = place * 10
print(count)
'''))

ways('i24',
     ('Ask for the highest rocks each time', 'Mỗi lần tìm tảng đá cao nhất', 'ok', 'O(n²)',
      'For every place, search the highest rock on both sides with <code>max</code>. The water rises up to the lower one of the two.',
      'Với mỗi chỗ, tìm tảng đá cao nhất ở hai bên bằng <code>max</code>. Nước dâng đến tảng thấp hơn trong hai tảng đó.', '''
n = int(input())
a = list(map(int, input().split()))
water = 0
for i in range(n):
    left = max(a[:i + 1])
    right = max(a[i:])
    water = water + min(left, right) - a[i]
print(water)
'''),
     ('Two trips, two lists', 'Hai lượt đi, hai danh sách', 'best', 'O(n)',
      'Walk from left to right and write down the highest rock so far. Walk back from the right and do the same. After that, every place knows both walls at once. <code>high</code> starts with a real rock, not with 0, because all rocks can be below sea level.',
      'Đi từ trái sang phải và ghi lại tảng đá cao nhất cho đến nay. Đi ngược từ phải sang và làm như vậy. Sau đó mỗi chỗ biết ngay cả hai bức tường của mình. <code>high</code> bắt đầu bằng một tảng đá thật, không phải bằng 0, vì có thể mọi tảng đá đều nằm dưới mực nước biển.', '''
n = int(input())
a = list(map(int, input().split()))
left = [0] * n
high = a[0]
for i in range(n):
    high = max(high, a[i])
    left[i] = high
water = 0
high = a[-1]
for i in range(n - 1, -1, -1):
    high = max(high, a[i])
    water = water + min(left[i], high) - a[i]
print(water)
'''),
     ('Two walkers', 'Hai người đi từ hai đầu', 'best', 'O(n)',
      'One walker starts on the left, one on the right. The one with the lower wall takes a step, because there the water level is already certain. No extra list is needed.',
      'Một người bắt đầu từ bên trái, một người từ bên phải. Người có bức tường thấp hơn bước tiếp, vì ở đó mực nước đã chắc chắn. Không cần thêm danh sách nào.', '''
n = int(input())
a = list(map(int, input().split()))
i = 0
j = n - 1
left = a[0]
right = a[-1]
water = 0
while i <= j:
    left = max(left, a[i])
    right = max(right, a[j])
    if left < right:
        water = water + left - a[i]
        i = i + 1
    else:
        water = water + right - a[j]
        j = j - 1
print(water)
'''))

ways('i25',
     ('Loops for the big coins', 'Vòng lặp cho các đồng xu lớn', 'slow', 'O(n³)',
      'Try every number of tens, fives and twos. The ones fill up the rest, so that is one way each time. For 10 000 there are 1.7 billion ways to count.',
      'Thử mọi số lượng đồng 10, đồng 5 và đồng 2. Đồng 1 lấp đầy phần còn lại, nên mỗi lần là một cách. Với 10 000 thì phải đếm 1,7 tỉ cách.', '''
n = int(input())
count = 0
for tens in range(0, n + 1, 10):
    for fives in range(0, n - tens + 1, 5):
        for twos in range(0, n - tens - fives + 1, 2):
            count = count + 1
print(count)
'''),
     ('Coin after coin', 'Lần lượt từng loại xu', 'ok', 'O(n)',
      'The list knows the number of ways for every price. A new coin adds the ways of a price that is smaller by exactly this coin. Because one coin comes after the other, 2 + 1 and 1 + 2 are never counted twice. This is called dynamic programming.',
      'Danh sách biết số cách cho mọi giá tiền. Mỗi loại xu mới cộng thêm số cách của giá nhỏ hơn đúng bằng đồng xu đó. Vì xét lần lượt từng loại xu, 2 + 1 và 1 + 2 không bao giờ bị đếm hai lần. Cách này gọi là quy hoạch động.', '''
n = int(input())
ways = [1] + [0] * n
for coin in [1, 2, 5, 10]:
    for x in range(coin, n + 1):
        ways[x] = ways[x] + ways[x - coin]
print(ways[n])
'''),
     ('Only one loop for tens and fives', 'Chỉ lặp đồng 10 và đồng 5', 'best', 'O(n ÷ 5)',
      'An amount r can be paid with ones and twos in r // 2 + 1 ways: no 2, one 2, and so on. And if the fives and tens make 5 × t together, there are t // 2 + 1 ways for them. So one loop over t is enough.',
      'Số tiền r trả bằng đồng 1 và đồng 2 thì có r // 2 + 1 cách: không đồng 2 nào, một đồng 2, và cứ thế. Còn nếu các đồng 5 và 10 cộng lại là 5 × t thì có t // 2 + 1 cách. Vì vậy chỉ cần một vòng lặp theo t.', '''
n = int(input())
count = 0
for t in range(n // 5 + 1):
    rest = n - 5 * t
    count = count + (t // 2 + 1) * (rest // 2 + 1)
print(count)
'''))

ways('i26',
     ('Three loops', 'Ba vòng lặp', 'slow', 'O(n³)',
      'Add up every stretch from its first to its last number. With 1000 numbers there are 167 million additions, so the gate stays shut.',
      'Cộng từng đoạn từ số đầu đến số cuối. Với 1000 số thì có 167 triệu phép cộng, nên cánh cổng vẫn đóng.', '''
n = int(input())
k = int(input())
a = list(map(int, input().split()))
stretches = 0
for start in range(n):
    for end in range(start, n):
        total = 0
        for i in range(start, end + 1):
            total = total + a[i]
        if total % k == 0:
            stretches = stretches + 1
print(stretches)
'''),
     ('Two loops with a running sum', 'Hai vòng lặp với tổng cộng dồn', 'ok', 'O(n²)',
      'From every start, go to the right and keep adding to the same sum. Half a million stretches are just about possible.',
      'Từ mỗi điểm bắt đầu, đi sang phải và cứ cộng tiếp vào cùng một tổng. Nửa triệu đoạn thì vẫn còn kịp.', '''
n = int(input())
k = int(input())
a = list(map(int, input().split()))
stretches = 0
for start in range(n):
    total = 0
    for x in a[start:]:
        total = total + x
        if total % k == 0:
            stretches = stretches + 1
print(stretches)
'''),
     ('Count equal remainders', 'Đếm các số dư bằng nhau', 'best', 'O(n)',
      'The sum of a stretch is the difference of two running sums. It can be divided by k exactly if both have the same remainder. So every new remainder makes a stretch with each equal one before it. The 1 for the remainder 0 at the start stands for the empty beginning.',
      'Tổng của một đoạn là hiệu của hai tổng cộng dồn. Nó chia hết cho k đúng khi hai tổng có cùng số dư. Vì vậy mỗi số dư mới tạo thành một đoạn với từng số dư bằng nó ở phía trước. Số 1 cho số dư 0 lúc đầu là phần khởi đầu còn trống.', '''
n = int(input())
k = int(input())
a = list(map(int, input().split()))
seen = {0: 1}
r = 0
stretches = 0
for x in a:
    r = (r + x) % k
    stretches = stretches + seen.get(r, 0)
    seen[r] = seen.get(r, 0) + 1
print(stretches)
'''))
