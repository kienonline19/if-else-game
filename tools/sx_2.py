# Ways to solve World 2, Divisor Desert (see sx.py), from the slowest to the fastest.
from sx import ways

ways('b1',
     ('Hand them out round by round', 'Chia từng vòng', 'ok', 'O(n ÷ k)',
      'Give every driver one date per round while there are enough for a whole round. Fine here, because n is at most 1000.',
      'Mỗi vòng phát cho mỗi tài xế một quả chà là, chừng nào còn đủ cho cả vòng. Ổn ở đây vì n không quá 1000.', '''
n = int(input())
k = int(input())
share = 0
while n >= k:
    n = n - k
    share = share + 1
print(share, n)
'''),
     ('// and %', '// và %', 'best', 'O(1)',
      '<code>n // k</code> is how many whole rounds fit, and <code>n % k</code> is what is left.',
      '<code>n // k</code> là số vòng chia trọn, còn <code>n % k</code> là phần còn lại.', '''
n = int(input())
k = int(input())
print(n // k, n % k)
'''),
     ('divmod', 'divmod', 'best', 'O(1)',
      '<code>divmod(n, k)</code> gives both answers at once, and <code>*</code> prints them on one line.',
      '<code>divmod(n, k)</code> cho cả hai đáp án cùng lúc, và <code>*</code> in chúng trên một dòng.', '''
n = int(input())
k = int(input())
print(*divmod(n, k))
'''))

ways('b2',
     ('Press it p times', 'Bấm p lần', 'slow', 'O(p)',
      'Flip the lamp once for every press. With p = 10⁹ that is a billion flips: the judge stops it.',
      'Mỗi lần bấm thì đảo đèn một lần. Với p = 10⁹ là một tỉ lần đảo: máy chấm sẽ dừng nó lại.', '''
s = int(input())
p = int(input())
for i in range(p):
    s = 1 - s
if s == 1:
    print("ON")
else:
    print("OFF")
'''),
     ('Only odd presses matter', 'Chỉ số lần bấm lẻ mới quan trọng', 'best', 'O(1)',
      'Two presses bring the lamp back to where it was. So only whether p is odd matters.',
      'Bấm hai lần thì đèn trở lại như cũ. Vì vậy chỉ cần biết p lẻ hay chẵn.', '''
s = int(input())
p = int(input())
if p % 2 == 1:
    s = 1 - s
if s == 1:
    print("ON")
else:
    print("OFF")
'''),
     ('Add and take the remainder', 'Cộng rồi lấy số dư', 'best', 'O(1)',
      'Every press adds 1 to the state and % 2 keeps it at 0 or 1, so the final state is <code>(s + p) % 2</code>.',
      'Mỗi lần bấm cộng thêm 1 vào trạng thái, và % 2 giữ nó ở 0 hoặc 1, nên trạng thái cuối là <code>(s + p) % 2</code>.', '''
s = int(input())
p = int(input())
if (s + p) % 2 == 1:
    print("ON")
else:
    print("OFF")
'''))

ways('b3',
     ('Try every cut', 'Thử mọi cách cắt', 'ok', 'O(w)',
      'Try every weight a for the first part and check that both parts are even. At most 99 tries.',
      'Thử mọi khối lượng a cho phần thứ nhất và kiểm tra cả hai phần đều chẵn. Nhiều nhất 99 lần thử.', '''
w = int(input())
found = False
for a in range(1, w):
    if a % 2 == 0 and (w - a) % 2 == 0:
        found = True
if found:
    print("YES")
else:
    print("NO")
'''),
     ('Even, and more than 2', 'Chẵn và lớn hơn 2', 'best', 'O(1)',
      'Two even parts add up to an even total, and the smallest even parts are 2 + 2. So w must be even and bigger than 2.',
      'Hai phần chẵn cộng lại thành tổng chẵn, và hai phần chẵn nhỏ nhất là 2 + 2. Vì vậy w phải chẵn và lớn hơn 2.', '''
w = int(input())
if w % 2 == 0 and w > 2:
    print("YES")
else:
    print("NO")
'''))

ways('7',
     ('From the rarest rule down', 'Từ quy tắc hiếm nhất trở xuống', 'ok', 'O(1)',
      'Check 400 first, then 100, then 4: each elif only meets the years the rules above did not decide.',
      'Xét 400 trước, rồi 100, rồi 4: mỗi elif chỉ gặp những năm mà các quy tắc phía trên chưa quyết định.', '''
y = int(input())
if y % 400 == 0:
    print("YES")
elif y % 100 == 0:
    print("NO")
elif y % 4 == 0:
    print("YES")
else:
    print("NO")
'''),
     ('The whole rule in one condition', 'Cả quy tắc trong một điều kiện', 'best', 'O(1)',
      '<code>and</code>, <code>or</code> and brackets write the rule exactly as it is said.',
      '<code>and</code>, <code>or</code> và dấu ngoặc viết quy tắc đúng như cách nói.', '''
y = int(input())
if (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:
    print("YES")
else:
    print("NO")
'''))

ways('b4',
     ('Walk down to the ten below', 'Lùi xuống số tròn chục bên dưới', 'ok', 'O(10)',
      'Step down until the price ends in 0. Then pick that ten or the next one, whichever is closer.',
      'Lùi dần cho đến khi giá tận cùng bằng 0. Rồi chọn số tròn chục đó hoặc số tiếp theo, số nào gần hơn.', '''
n = int(input())
lo = n
while lo % 10 != 0:
    lo = lo - 1
if n - lo < 5:
    print(lo)
else:
    print(lo + 10)
'''),
     ('Look at the last digit', 'Nhìn chữ số cuối', 'best', 'O(1)',
      '<code>n % 10</code> tells how far the price is above the ten below it: below 5 round down, otherwise round up.',
      '<code>n % 10</code> cho biết giá cách số tròn chục bên dưới bao xa: nhỏ hơn 5 thì làm tròn xuống, còn lại làm tròn lên.', '''
n = int(input())
r = n % 10
if r < 5:
    print(n - r)
else:
    print(n - r + 10)
'''),
     ('Add 5, then cut', 'Cộng 5 rồi cắt', 'best', 'O(1)',
      'Adding 5 pushes every price ending in 5 to 9 into the next ten. Then <code>// 10 * 10</code> goes down to the ten below.',
      'Cộng 5 đẩy mọi giá tận cùng từ 5 đến 9 sang chục tiếp theo. Sau đó <code>// 10 * 10</code> đi xuống số tròn chục bên dưới.', '''
n = int(input())
print((n + 5) // 10 * 10)
'''))

ways('8',
     ('Load the camels one by one', 'Xếp lên từng con lạc đà', 'slow', 'O(n ÷ k)',
      'Fill one camel at a time until nobody is left. With n = 10⁹ and k = 1 that is a billion camels to load.',
      'Xếp đầy từng con lạc đà cho đến khi hết người. Với n = 10⁹ và k = 1 là phải xếp một tỉ con lạc đà.', '''
n = int(input())
k = int(input())
camels = 0
while n > 0:
    n = n - k
    camels = camels + 1
print(camels)
'''),
     ('One more for the leftovers', 'Thêm một con cho người còn lại', 'ok', 'O(1)',
      '<code>n // k</code> camels are full. If anybody is left over, they need one more camel.',
      '<code>n // k</code> con lạc đà chở đầy. Nếu còn người dư, cần thêm một con nữa.', '''
n = int(input())
k = int(input())
if n % k == 0:
    print(n // k)
else:
    print(n // k + 1)
'''),
     ('Round up in one division', 'Làm tròn lên trong một phép chia', 'best', 'O(1)',
      'Adding k − 1 before dividing rounds up: it reaches the next whole number exactly when something is left over.',
      'Cộng thêm k − 1 trước khi chia sẽ làm tròn lên: nó chạm tới số nguyên tiếp theo đúng khi có phần dư.', '''
n = int(input())
k = int(input())
print((n + k - 1) // k)
'''))

ways('b6',
     ('Take one coin at a time', 'Lấy từng đồng một', 'slow', 'O(n)',
      'Take a 5 while you can, then 2s, then 1s, one coin at a time. A billion cents needs 200 million steps.',
      'Lấy đồng 5 khi còn được, rồi đồng 2, rồi đồng 1, mỗi lần một đồng. Một tỉ xu cần tới 200 triệu bước.', '''
n = int(input())
coins = 0
while n >= 5:
    n = n - 5
    coins = coins + 1
while n >= 2:
    n = n - 2
    coins = coins + 1
coins = coins + n
print(coins)
'''),
     ('Count each kind with //', 'Đếm từng loại bằng //', 'best', 'O(1)',
      'As many 5s as fit, then as many 2s as fit in the rest, then 1s for whatever is left.',
      'Lấy nhiều đồng 5 nhất có thể, rồi nhiều đồng 2 nhất có thể với phần còn lại, rồi đồng 1 cho phần cuối.', '''
n = int(input())
fives = n // 5
rest = n % 5
print(fives + rest // 2 + rest % 2)
'''),
     ('A table for what is left', 'Bảng cho phần còn lại', 'best', 'O(1)',
      'After the 5s, 0 to 4 cents are left, and they always need 0, 1, 1, 2 or 2 coins.',
      'Sau các đồng 5, còn lại từ 0 đến 4 xu, và chúng luôn cần 0, 1, 1, 2 hoặc 2 đồng.', '''
n = int(input())
print(n // 5 + [0, 1, 1, 2, 2][n % 5])
'''))

ways('b5',
     ('Reverse the text', 'Đảo ngược chuỗi', 'ok', 'O(digits)',
      '<code>str(abs(n))[::-1]</code> is the number without its sign, written backwards. <code>int</code> drops the zeros in front, and a negative number gets its minus back.',
      '<code>str(abs(n))[::-1]</code> là số đã bỏ dấu, được viết ngược. <code>int</code> bỏ các số 0 ở đầu, còn số âm thì được trả lại dấu trừ.', '''
n = int(input())
back = int(str(abs(n))[::-1])
if n < 0:
    back = -back
print(back)
'''),
     ('Take the digits apart', 'Tách các chữ số', 'best', 'O(1)',
      'Hundreds, tens and ones come from // and %. Put them back in the other order: ones become hundreds. <code>abs</code> keeps the minus sign out of the way until the end.',
      'Hàng trăm, hàng chục và hàng đơn vị lấy ra bằng // và %. Ghép lại theo thứ tự ngược: hàng đơn vị thành hàng trăm. <code>abs</code> gạt dấu trừ sang một bên cho đến cuối.', '''
n = int(input())
m = abs(n)
h = m // 100
t = m // 10 % 10
o = m % 10
back = o * 100 + t * 10 + h
if n < 0:
    back = -back
print(back)
'''))

ways('9',
     ('Walk up one by one', 'Đi lên từng bước một', 'slow', 'O(k)',
      'Try n, n + 1, n + 2, … until one is divisible by k. With a huge k that can take a billion tries.',
      'Thử n, n + 1, n + 2, … cho đến khi gặp số chia hết cho k. Với k rất lớn có thể mất một tỉ lần thử.', '''
n = int(input())
k = int(input())
x = n
while x % k != 0:
    x = x + 1
print(x)
'''),
     ('Fill up what is missing', 'Bù phần còn thiếu', 'ok', 'O(1)',
      'If n is not a multiple of k, it is <code>k - n % k</code> short of the next one.',
      'Nếu n không phải bội của k, nó còn thiếu <code>k - n % k</code> để tới bội tiếp theo.', '''
n = int(input())
k = int(input())
if n % k == 0:
    print(n)
else:
    print(n + k - n % k)
'''),
     ('Round up, then multiply', 'Làm tròn lên rồi nhân', 'best', 'O(1)',
      '<code>(n + k - 1) // k</code> is how many k-steps reach n, rounded up. Times k is the oasis.',
      '<code>(n + k - 1) // k</code> là số bước k để tới n, làm tròn lên. Nhân với k là ra ốc đảo.', '''
n = int(input())
k = int(input())
print((n + k - 1) // k * k)
'''))

ways('b7',
     ('Deal the cards one by one', 'Chia từng lá bài', 'ok', 'O(n)',
      'Card number c (from 0) goes to player <code>c % p + 1</code>. Count the cards that reach player x: at most 1000.',
      'Lá bài số c (đếm từ 0) đến tay người chơi <code>c % p + 1</code>. Đếm số lá đến tay người chơi x: nhiều nhất 1000 lá.', '''
n = int(input())
p = int(input())
x = int(input())
cards = 0
for c in range(n):
    if c % p + 1 == x:
        cards = cards + 1
print(cards)
'''),
     ('Full rounds plus the last one', 'Các vòng đủ cộng vòng cuối', 'best', 'O(1)',
      'Everybody gets <code>n // p</code> cards in the full rounds. The last round gives one more card to the first <code>n % p</code> players.',
      'Mỗi người nhận <code>n // p</code> lá trong các vòng đủ. Vòng cuối cho thêm một lá cho <code>n % p</code> người chơi đầu tiên.', '''
n = int(input())
p = int(input())
x = int(input())
cards = n // p
if x <= n % p:
    cards = cards + 1
print(cards)
'''))

ways('10',
     ('Remainders in every branch', 'Tính số dư ở mọi nhánh', 'ok', 'O(1)',
      'Each branch works out its remainders again, so the same remainder can be computed up to three times.',
      'Mỗi nhánh lại tính số dư của riêng nó, nên cùng một số dư có thể bị tính tới ba lần.', '''
n = int(input())
a = int(input())
b = int(input())
if n % a == 0 and n % b == 0:
    print("BOTH")
elif n % a == 0:
    print("FIRST")
elif n % b == 0:
    print("SECOND")
else:
    print("NONE")
'''),
     ('Save both answers first', 'Lưu hai kết quả trước', 'best', 'O(1)',
      'Work out the two True/False answers once and keep them in variables. Then the four cases just read them.',
      'Tính hai kết quả True/False một lần và giữ trong biến. Sau đó bốn trường hợp chỉ cần đọc chúng.', '''
n = int(input())
a = int(input())
b = int(input())
da = n % a == 0
db = n % b == 0
if da and db:
    print("BOTH")
elif da:
    print("FIRST")
elif db:
    print("SECOND")
else:
    print("NONE")
'''),
     ('Two flags make a number', 'Hai cờ tạo thành một số', 'best', 'O(1)',
      'True is 1 and False is 0, so <code>2 * da + db</code> is 0, 1, 2 or 3: one number for each of the four answers.',
      'True là 1 và False là 0, nên <code>2 * da + db</code> bằng 0, 1, 2 hoặc 3: mỗi đáp án một số.', '''
n = int(input())
a = int(input())
b = int(input())
da = n % a == 0
db = n % b == 0
print(["NONE", "SECOND", "FIRST", "BOTH"][2 * da + db])
'''))

ways('b8',
     ('Hand out every candy', 'Phát từng viên kẹo', 'slow', 'O(n)',
      'Walk around the circle once for each candy. With n = 10⁹ the walk is far too long.',
      'Đi vòng quanh một bước cho mỗi viên kẹo. Với n = 10⁹ thì quãng đường quá dài.', '''
k = int(input())
n = int(input())
kid = 0
for i in range(n):
    kid = kid % k + 1
print(kid)
'''),
     ('Remainder, with 0 meaning the last kid', 'Số dư, 0 nghĩa là bạn cuối', 'ok', 'O(1)',
      'Every k candies the circle starts again, so <code>n % k</code> tells the kid, except that 0 means kid k.',
      'Cứ mỗi k viên kẹo thì vòng tròn bắt đầu lại, nên <code>n % k</code> cho biết bạn nào, chỉ có điều 0 nghĩa là bạn số k.', '''
k = int(input())
n = int(input())
r = n % k
if r == 0:
    print(k)
else:
    print(r)
'''),
     ('Count from 0, then add 1', 'Đếm từ 0 rồi cộng 1', 'best', 'O(1)',
      'Numbering from 0 makes the remainder exact: candy n − 1 goes to kid <code>(n - 1) % k</code>, counting from 0. Add 1 at the end.',
      'Đánh số từ 0 thì số dư khớp hoàn toàn: viên kẹo n − 1 đến tay bạn <code>(n - 1) % k</code>, đếm từ 0. Cuối cùng cộng thêm 1.', '''
k = int(input())
n = int(input())
print((n - 1) % k + 1)
'''))

ways('b9',
     ('Round up, then subtract', 'Làm tròn lên rồi trừ', 'ok', 'O(1)',
      'The carriage is t ÷ s rounded up. The seat is what is left after the full carriages before it.',
      'Toa tàu là t ÷ s làm tròn lên. Số ghế là phần còn lại sau các toa đầy phía trước.', '''
s = int(input())
t = int(input())
car = (t + s - 1) // s
seat = t - (car - 1) * s
print(car, seat)
'''),
     ('Count from 0', 'Đếm từ 0', 'best', 'O(1)',
      'Seat t is seat <code>t - 1</code> when counting from 0, and then // and % give the carriage and the seat directly. Add 1 back to both.',
      'Ghế t là ghế <code>t - 1</code> khi đếm từ 0, và khi đó // và % cho thẳng toa và ghế. Cộng 1 lại cho cả hai.', '''
s = int(input())
t = int(input())
z = t - 1
print(z // s + 1, z % s + 1)
'''))

ways('b10',
     ('Hand out the bars one by one', 'Chia từng thanh một', 'slow', 'O(n)',
      'Give bar i to brother <code>i % 3</code>, like dealing cards. A billion bars is too many to deal one at a time.',
      'Đưa thanh thứ i cho người anh <code>i % 3</code>, như chia bài. Một tỉ thanh thì quá nhiều để chia từng thanh.', '''
n = int(input())
shares = [0, 0, 0]
for i in range(n):
    shares[i % 3] = shares[i % 3] + 1
print(shares[0], shares[1], shares[2])
'''),
     ('Equal shares, then the leftovers', 'Chia đều, rồi chia phần dư', 'ok', 'O(1)',
      'Everybody gets <code>n // 3</code>. The 0, 1 or 2 bars left over go to the oldest brothers.',
      'Mỗi người được <code>n // 3</code>. 0, 1 hoặc 2 thanh còn dư thuộc về những người anh lớn.', '''
n = int(input())
q = n // 3
r = n % 3
if r == 0:
    print(q, q, q)
elif r == 1:
    print(q + 1, q, q)
else:
    print(q + 1, q + 1, q)
'''),
     ('One formula per brother', 'Mỗi người một công thức', 'best', 'O(1)',
      'Brother 1 gets <code>(n + 2) // 3</code>, brother 2 <code>(n + 1) // 3</code> and brother 3 <code>n // 3</code>: the +2 and +1 hand them the leftovers.',
      'Người thứ nhất được <code>(n + 2) // 3</code>, người thứ hai <code>(n + 1) // 3</code> và người thứ ba <code>n // 3</code>: phần +2 và +1 trao cho họ số thanh dư.', '''
n = int(input())
print((n + 2) // 3, (n + 1) // 3, n // 3)
'''))

ways('11',
     ('Count the days one by one', 'Đếm từng ngày', 'slow', 'O(d)',
      'Walk through the week day after day until day d, backwards if d is below 1. A billion days is far too long a walk.',
      'Đi qua các ngày trong tuần, từng ngày một, cho tới ngày d (đi lùi nếu d nhỏ hơn 1). Một tỉ ngày là quãng đường quá dài.', '''
d = int(input())
days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
i = 0
step = 1 if d > 1 else -1
for day in range(abs(d - 1)):
    i = (i + step) % 7
print(days[i])
'''),
     ('An if for every remainder', 'Một câu if cho mỗi số dư', 'ok', 'O(1)',
      'The week repeats every 7 days, so <code>d % 7</code> decides. Seven branches name the seven days.',
      'Tuần lặp lại sau mỗi 7 ngày, nên <code>d % 7</code> quyết định. Bảy nhánh gọi tên bảy ngày.', '''
d = int(input())
r = d % 7
if r == 1:
    print("Monday")
elif r == 2:
    print("Tuesday")
elif r == 3:
    print("Wednesday")
elif r == 4:
    print("Thursday")
elif r == 5:
    print("Friday")
elif r == 6:
    print("Saturday")
else:
    print("Sunday")
'''),
     ('A list of names', 'Danh sách tên ngày', 'best', 'O(1)',
      'Day 1 is Monday, so <code>(d - 1) % 7</code> is the place of the day in the list, counting from 0.',
      'Ngày 1 là thứ Hai, nên <code>(d - 1) % 7</code> là vị trí của ngày trong danh sách, đếm từ 0.', '''
d = int(input())
days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
print(days[(d - 1) % 7])
'''))

ways('b11',
     ('Try every groove', 'Thử mọi rãnh', 'ok', 'O(n + m)',
      'A break between rows gives i whole rows (i · m squares); a break between columns gives j whole columns (j · n squares). Try them all.',
      'Bẻ giữa các hàng cho i hàng trọn vẹn (i · m ô); bẻ giữa các cột cho j cột trọn vẹn (j · n ô). Thử tất cả.', '''
n = int(input())
m = int(input())
k = int(input())
ok = False
for i in range(1, n):
    if i * m == k:
        ok = True
for j in range(1, m):
    if j * n == k:
        ok = True
if ok:
    print("YES")
else:
    print("NO")
'''),
     ('Whole rows or whole columns', 'Trọn hàng hoặc trọn cột', 'best', 'O(1)',
      'A piece of whole rows has a multiple of m squares, and one of whole columns a multiple of n. Since k is smaller than the bar, that is all it takes.',
      'Một mảnh gồm các hàng trọn vẹn có số ô là bội của m, còn mảnh gồm các cột trọn vẹn là bội của n. Vì k nhỏ hơn cả thanh nên chỉ cần vậy.', '''
n = int(input())
m = int(input())
k = int(input())
if k % m == 0 or k % n == 0:
    print("YES")
else:
    print("NO")
'''))

ways('b12',
     ('Make every jump', 'Nhảy từng bước', 'slow', 'O(k)',
      'Jump forward on odd jumps and back on even ones. A billion jumps take far too long.',
      'Nhảy tới ở lần lẻ và lùi lại ở lần chẵn. Một tỉ lần nhảy thì mất quá nhiều thời gian.', '''
a = int(input())
b = int(input())
k = int(input())
pos = 0
for j in range(1, k + 1):
    if j % 2 == 1:
        pos = pos + a
    else:
        pos = pos - b
print(pos)
'''),
     ('Pairs of jumps', 'Từng cặp bước nhảy', 'ok', 'O(1)',
      'Each pair of jumps moves the frog by a − b. Count the pairs, then add one more forward jump if k is odd.',
      'Mỗi cặp bước nhảy đưa ếch đi a − b. Đếm số cặp, rồi thêm một bước nhảy tới nếu k lẻ.', '''
a = int(input())
b = int(input())
k = int(input())
pos = k // 2 * (a - b)
if k % 2 == 1:
    pos = pos + a
print(pos)
'''),
     ('Count the forward and back jumps', 'Đếm số bước tới và lùi', 'best', 'O(1)',
      '<code>(k + 1) // 2</code> jumps go forward and <code>k // 2</code> go back. One formula, no if.',
      '<code>(k + 1) // 2</code> bước nhảy tới và <code>k // 2</code> bước lùi. Một công thức, không cần if.', '''
a = int(input())
b = int(input())
k = int(input())
print((k + 1) // 2 * a - k // 2 * b)
'''))

ways('b13',
     ('A case for each length', 'Mỗi độ dài một trường hợp', 'ok', 'O(1)',
      'A negative number is never a mirror. Handle 1, 2, 3 and 4 digits separately and compare the matching digits with // and %.',
      'Số âm không bao giờ đối xứng. Xét riêng số có 1, 2, 3 và 4 chữ số rồi so các chữ số đối xứng bằng // và %.', '''
n = int(input())
if n < 0:
    ok = False
elif n < 10:
    ok = True
elif n < 100:
    ok = n // 10 == n % 10
elif n < 1000:
    ok = n // 100 == n % 10
else:
    ok = n // 1000 == n % 10 and n // 100 % 10 == n // 10 % 10
if ok:
    print("YES")
else:
    print("NO")
'''),
     ('Build the mirror number', 'Dựng số soi gương', 'best', 'O(digits)',
      'Peel off the last digit again and again and stack it onto a new number. A palindrome equals its mirror. This works for any length, and a negative number never equals its mirror, which stays 0.',
      'Tách chữ số cuối, lần này đến lần khác, rồi xếp vào một số mới. Số đối xứng bằng chính số soi gương của nó. Cách này đúng với mọi độ dài, và số âm không bao giờ bằng số soi gương của nó, vì số đó vẫn là 0.', '''
n = int(input())
m = n
mirror = 0
while m > 0:
    mirror = mirror * 10 + m % 10
    m = m // 10
if mirror == n:
    print("YES")
else:
    print("NO")
'''),
     ('Compare with the reversed text', 'So với chuỗi đảo ngược', 'best', 'O(digits)',
      '<code>str</code> turns the number into text. It reads the same backwards when the text equals the reversed text, <code>s[::-1]</code>. A minus sign ends up at the back, so a negative number never does.',
      '<code>str</code> đổi số thành chuỗi. Số đọc ngược vẫn như cũ khi chuỗi đó bằng chuỗi đảo ngược, <code>s[::-1]</code>. Dấu trừ bị đưa xuống cuối, nên số âm không bao giờ như vậy.', '''
s = str(int(input()))
if s == s[::-1]:
    print("YES")
else:
    print("NO")
'''))

ways('b14',
     ('Biggest, middle, smallest digit', 'Chữ số lớn nhất, giữa, nhỏ nhất', 'ok', 'O(1)',
      'Take the three digits apart, then put the biggest first and the smallest last. For a negative number, turn that around.',
      'Tách ba chữ số, rồi đặt chữ số lớn nhất lên đầu và nhỏ nhất xuống cuối. Với số âm thì làm ngược lại.', '''
n = int(input())
m = abs(n)
a = m // 100
b = m // 10 % 10
c = m % 10
hi = max(a, b, c)
lo = min(a, b, c)
mid = a + b + c - hi - lo
if n > 0:
    print(hi * 100 + mid * 10 + lo)
else:
    print(-(lo * 100 + mid * 10 + hi))
'''),
     ('Sort the digits', 'Sắp xếp các chữ số', 'best', 'O(1)',
      'Turn the number into text with <code>str</code>, sort its digits from biggest to smallest (for a negative number from smallest to biggest) and join them back together.',
      'Đổi số thành chuỗi bằng <code>str</code>, sắp xếp các chữ số từ lớn đến nhỏ (với số âm thì từ nhỏ đến lớn) rồi ghép lại với nhau.', '''
n = int(input())
digits = sorted(str(abs(n)), reverse=n > 0)
best = int("".join(digits))
print(best if n > 0 else -best)
'''))

ways('b15',
     ('Try every first day', 'Thử mọi ngày bắt đầu', 'slow', 'O(7 · n)',
      'Start the year on each of the 7 weekdays and count its days off one by one: 7 million steps for the longest years.',
      'Cho năm bắt đầu vào từng ngày trong 7 ngày của tuần rồi đếm từng ngày nghỉ: 7 triệu bước với những năm dài nhất.', '''
n = int(input())
lo = n
hi = 0
for start in range(7):
    off = 0
    for day in range(n):
        if (start + day) % 7 >= 5:
            off = off + 1
    lo = min(lo, off)
    hi = max(hi, off)
print(lo, hi)
'''),
     ('Whole weeks plus the rest', 'Các tuần trọn vẹn cộng phần dư', 'best', 'O(1)',
      'Every whole week has 2 days off. The r days left over hold at least <code>max(0, r - 5)</code> and at most <code>min(r, 2)</code> more.',
      'Mỗi tuần trọn vẹn có 2 ngày nghỉ. r ngày còn lại có thêm ít nhất <code>max(0, r - 5)</code> và nhiều nhất <code>min(r, 2)</code> ngày nghỉ.', '''
n = int(input())
weeks = n // 7
r = n % 7
print(weeks * 2 + max(0, r - 5), weeks * 2 + min(r, 2))
'''))

ways('b16',
     ('Count every divisor', 'Đếm mọi ước', 'ok', 'O(n)',
      'A prime has exactly two divisors: 1 and itself. Count them all from 1 to n.',
      'Số nguyên tố có đúng hai ước: 1 và chính nó. Đếm tất cả các ước từ 1 đến n.', '''
n = int(input())
count = 0
for d in range(1, n + 1):
    if n % d == 0:
        count = count + 1
if count == 2:
    print("YES")
else:
    print("NO")
'''),
     ('Divisors up to the square root', 'Ước đến căn bậc hai', 'ok', 'O(√n)',
      'If n = a · b, one of a and b is at most √n. So it is enough to try d while <code>d * d &lt;= n</code>.',
      'Nếu n = a · b thì một trong hai số a, b không lớn hơn √n. Vì vậy chỉ cần thử d khi <code>d * d &lt;= n</code>.', '''
n = int(input())
prime = n >= 2
d = 2
while d * d <= n:
    if n % d == 0:
        prime = False
    d = d + 1
if prime:
    print("YES")
else:
    print("NO")
'''),
     ('Only 2, 3, 5 and 7', 'Chỉ cần 2, 3, 5 và 7', 'best', 'O(1)',
      'n is at most 100 and √100 = 10, so any number up to 100 that is not prime has a divisor among 2, 3, 5 and 7.',
      'n không quá 100 và √100 = 10, nên mọi số đến 100 mà không nguyên tố đều có ước là 2, 3, 5 hoặc 7.', '''
n = int(input())
if n < 2:
    print("NO")
elif n in (2, 3, 5, 7):
    print("YES")
elif n % 2 == 0 or n % 3 == 0 or n % 5 == 0 or n % 7 == 0:
    print("NO")
else:
    print("YES")
'''))

ways('b17',
     ('Try the next years', 'Thử những năm tiếp theo', 'ok', 'O(8)',
      'Check y + 1, y + 2, … with the leap year rule. The next leap year is never more than 8 years away.',
      'Kiểm tra y + 1, y + 2, … bằng quy tắc năm nhuận. Năm nhuận tiếp theo không bao giờ xa quá 8 năm.', '''
y = int(input())
c = y + 1
while not ((c % 4 == 0 and c % 100 != 0) or c % 400 == 0):
    c = c + 1
print(c)
'''),
     ('Jump to the next multiple of 4', 'Nhảy tới bội tiếp theo của 4', 'best', 'O(1)',
      'The next multiple of 4 is <code>y + 4 - y % 4</code>. Only a century that 400 does not divide is skipped, by 4 more years.',
      'Bội tiếp theo của 4 là <code>y + 4 - y % 4</code>. Chỉ năm tròn thế kỷ không chia hết cho 400 là bị bỏ qua, thêm 4 năm nữa.', '''
y = int(input())
c = y + 4 - y % 4
if c % 100 == 0 and c % 400 != 0:
    c = c + 4
print(c)
'''))

ways('b18',
     ('Add every number', 'Cộng từng số', 'slow', 'O(n)',
      'Go through 1, 2, …, n and add or subtract each one. A billion numbers are too many.',
      'Đi qua 1, 2, …, n, cộng hoặc trừ từng số. Một tỉ số là quá nhiều.', '''
n = int(input())
total = 0
for i in range(1, n + 1):
    if i % 2 == 0:
        total = total + i
    else:
        total = total - i
print(total)
'''),
     ('Pairs add up to 1', 'Mỗi cặp bằng 1', 'ok', 'O(1)',
      '−1 + 2, −3 + 4, … each pair is 1. There are n // 2 pairs, and an odd n leaves −n at the end.',
      '−1 + 2, −3 + 4, … mỗi cặp bằng 1. Có n // 2 cặp, và nếu n lẻ thì còn −n ở cuối.', '''
n = int(input())
if n % 2 == 0:
    print(n // 2)
else:
    print((n - 1) // 2 - n)
'''),
     ('One formula with the sign', 'Một công thức có dấu', 'best', 'O(1)',
      'The answer is always (n + 1) // 2 in size: positive when n is even, negative when it is odd.',
      'Độ lớn của đáp án luôn là (n + 1) // 2: dương khi n chẵn, âm khi n lẻ.', '''
n = int(input())
sign = 1 if n % 2 == 0 else -1
print(sign * ((n + 1) // 2))
'''))

ways('b19',
     ('Count up until it fits', 'Đếm lên cho đến khi khớp', 'ok', 'O(k)',
      'Try n, n + 1, … until the remainder is r. The remainders repeat every k numbers, so at most k tries: fine for k ≤ 1000.',
      'Thử n, n + 1, … cho đến khi số dư bằng r. Số dư lặp lại sau mỗi k số, nên nhiều nhất k lần thử: ổn với k ≤ 1000.', '''
n = int(input())
k = int(input())
r = int(input())
x = n
while x % k != r:
    x = x + 1
print(x)
'''),
     ('Jump straight there', 'Nhảy thẳng tới nơi', 'best', 'O(1)',
      'n is <code>(r - n % k) % k</code> steps away from the next number with remainder r. The outer % k turns a negative gap into a forward one.',
      'Từ n cần <code>(r - n % k) % k</code> bước để tới số tiếp theo có số dư r. Phép % k bên ngoài biến khoảng cách âm thành bước đi tới.', '''
n = int(input())
k = int(input())
r = int(input())
print(n + (r - n % k) % k)
'''))

ways('b20',
     ('One more day for the leftover pages', 'Thêm một ngày cho trang còn dư', 'ok', 'O(1)',
      'Full days first, plus one day for any pages left over. Then the weekday comes from the day number.',
      'Tính các ngày đọc đủ trước, cộng thêm một ngày nếu còn trang dư. Sau đó thứ trong tuần tính từ số ngày.', '''
n = int(input())
p = int(input())
days = n // p
if n % p != 0:
    days = days + 1
print(days, (days - 1) % 7 + 1)
'''),
     ('Round up in one division', 'Làm tròn lên trong một phép chia', 'best', 'O(1)',
      '<code>(n + p - 1) // p</code> rounds up in one step. Day 1 is Monday, so the weekday is <code>(days - 1) % 7 + 1</code>.',
      '<code>(n + p - 1) // p</code> làm tròn lên chỉ trong một bước. Ngày 1 là thứ Hai, nên thứ là <code>(days - 1) % 7 + 1</code>.', '''
n = int(input())
p = int(input())
days = (n + p - 1) // p
print(days, (days - 1) % 7 + 1)
'''))

ways('12',
     ('Add the zeros by hand', 'Tự thêm số 0', 'ok', 'O(1)',
      'Turn hours and minutes into text and put a "0" in front of numbers below 10.',
      'Đổi giờ và phút thành chuỗi rồi thêm "0" vào trước những số nhỏ hơn 10.', '''
m = int(input()) % 1440
h = m // 60
mm = m % 60
hs = str(h)
if h < 10:
    hs = "0" + hs
ms = str(mm)
if mm < 10:
    ms = "0" + ms
print(hs + ":" + ms)
'''),
     ('An f-string with :02d', 'f-string với :02d', 'best', 'O(1)',
      'A day has 1440 minutes, so <code>% 1440</code> keeps only today. <code>:02d</code> writes a number with at least two digits.',
      'Một ngày có 1440 phút, nên <code>% 1440</code> chỉ giữ lại phần hôm nay. <code>:02d</code> viết một số với ít nhất hai chữ số.', '''
m = int(input()) % 1440
h = m // 60
mm = m % 60
print(f"{h:02d}:{mm:02d}")
'''),
     ('divmod', 'divmod', 'best', 'O(1)',
      '<code>divmod(m, 60)</code> gives the hours and the minutes at once.',
      '<code>divmod(m, 60)</code> cho giờ và phút cùng một lúc.', '''
h, mm = divmod(int(input()) % 1440, 60)
print(f"{h:02d}:{mm:02d}")
'''))
