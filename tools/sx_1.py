# Ways to solve World 1, Sprout Meadow (see sx.py), from the slowest to the fastest.
from sx import ways

ways('1',
     ('Three separate ifs', 'Ba câu if riêng', 'ok', 'O(1)',
      'Each <code>if</code> is checked on its own, so Python tests all three conditions every time, even after one was already true.',
      'Mỗi câu <code>if</code> được kiểm tra riêng, nên lần nào Python cũng xét cả ba điều kiện, kể cả khi đã có một điều kiện đúng.', '''
n = int(input())
if n > 0:
    print("POSITIVE")
if n < 0:
    print("NEGATIVE")
if n == 0:
    print("ZERO")
'''),
     ('if, elif, else', 'if, elif, else', 'best', 'O(1)',
      'Python stops at the first true condition, and <code>else</code> catches whatever is left: here only 0. Exactly one word is printed.',
      'Python dừng ở điều kiện đúng đầu tiên, còn <code>else</code> nhận phần còn lại: ở đây chỉ có số 0. Luôn in ra đúng một từ.', '''
n = int(input())
if n > 0:
    print("POSITIVE")
elif n < 0:
    print("NEGATIVE")
else:
    print("ZERO")
'''),
     ('The sign as a number', 'Dấu của số, viết thành số', 'best', 'O(1)',
      'True counts as 1 and False as 0, so <code>(n &gt; 0) - (n &lt; 0)</code> is 1, −1 or 0: the sign of n. Index −1 picks the last word of the list.',
      'True được tính là 1 và False là 0, nên <code>(n &gt; 0) - (n &lt; 0)</code> bằng 1, −1 hoặc 0: chính là dấu của n. Chỉ số −1 lấy từ cuối cùng của danh sách.', '''
n = int(input())
sign = (n > 0) - (n < 0)
print(["ZERO", "POSITIVE", "NEGATIVE"][sign])
'''))

ways('a1',
     ('Both ends of every range', 'Kiểm tra cả hai đầu khoảng tuổi', 'ok', 'O(1)',
      'Every price checks both ends of its age range, so each <code>if</code> must be right on its own, and all four are always tested.',
      'Mỗi mức giá kiểm tra cả hai đầu của khoảng tuổi, nên từng câu <code>if</code> phải tự đúng, và lần nào cũng xét đủ bốn câu.', '''
age = int(input())
if age < 5:
    print(0)
if 5 <= age <= 12:
    print(5)
if 13 <= age <= 59:
    print(10)
if age >= 60:
    print(6)
'''),
     ('A price for every age', 'Bảng giá cho từng tuổi', 'ok', 'O(1)',
      'Build a list with one price for each age from 0 to 120, then look the age up. Quick to read, but it makes 121 prices to use just one. Age −1 needs <code>max(age, 0)</code>: in Python, <code>prices[-1]</code> is the last price of the list.',
      'Tạo một danh sách có giá vé cho từng tuổi từ 0 đến 120, rồi tra theo tuổi. Dễ đọc, nhưng phải tạo 121 giá chỉ để dùng một. Tuổi −1 cần <code>max(age, 0)</code>: trong Python, <code>prices[-1]</code> là giá cuối cùng của danh sách.', '''
age = int(input())
prices = [0] * 5 + [5] * 8 + [10] * 47 + [6] * 61
print(prices[max(age, 0)])
'''),
     ('An elif staircase', 'Bậc thang elif', 'best', 'O(1)',
      'Going up from the youngest, each <code>elif</code> already knows the age is above the earlier limits, so it needs only one end.',
      'Đi lên từ tuổi nhỏ nhất, mỗi <code>elif</code> đã biết tuổi lớn hơn các mốc trước, nên chỉ cần kiểm tra một đầu.', '''
age = int(input())
if age < 5:
    print(0)
elif age <= 12:
    print(5)
elif age <= 59:
    print(10)
else:
    print(6)
'''))

ways('a2',
     ('Three full conditions', 'Ba điều kiện đầy đủ', 'ok', 'O(1)',
      'Each case spells out its whole range, like <code>L &lt; s &lt;= L + 10</code>, and all three are checked every time.',
      'Mỗi trường hợp viết đủ cả khoảng, như <code>L &lt; s &lt;= L + 10</code>, và lần nào cũng xét cả ba.', '''
L = int(input())
s = int(input())
if s <= L:
    print("OK")
if L < s <= L + 10:
    print("WARNING")
if s > L + 10:
    print("FINE")
'''),
     ('How far over the limit', 'Vượt quá giới hạn bao nhiêu', 'best', 'O(1)',
      'Work out <code>s - L</code>, how far over the limit the skateboard is, and let an elif chain sort it.',
      'Tính <code>s - L</code>, tức là ván trượt vượt giới hạn bao nhiêu, rồi để chuỗi elif phân loại.', '''
L = int(input())
s = int(input())
over = s - L
if over <= 0:
    print("OK")
elif over <= 10:
    print("WARNING")
else:
    print("FINE")
'''))

ways('2',
     ('Take away 2 again and again', 'Trừ 2 liên tục', 'slow', 'O(n)',
      'Keep taking 2 away until 0 or 1 is left. Fine for small numbers, but 10¹⁸ would need 5·10¹⁷ steps: the judge stops it long before.',
      'Cứ trừ đi 2 cho đến khi còn 0 hoặc 1. Ổn với số nhỏ, nhưng 10¹⁸ cần tới 5·10¹⁷ bước: máy chấm dừng nó lại từ lâu.', '''
n = abs(int(input()))
while n >= 2:
    n = n - 2
if n == 0:
    print("EVEN")
else:
    print("ODD")
'''),
     ('Look at the last digit', 'Nhìn chữ số cuối', 'ok', 'O(digits)',
      'A number is even when its last digit is 0, 2, 4, 6 or 8. <code>str(n)[-1]</code> is that digit, even for a negative number.',
      'Một số là số chẵn khi chữ số cuối là 0, 2, 4, 6 hoặc 8. <code>str(n)[-1]</code> chính là chữ số đó, kể cả với số âm.', '''
n = int(input())
if str(n)[-1] in "02468":
    print("EVEN")
else:
    print("ODD")
'''),
     ('The remainder by 2', 'Số dư khi chia cho 2', 'best', 'O(1)',
      '<code>n % 2</code> is what is left after dividing by 2: 0 for even numbers. One step, however big n is, and −7 % 2 is 1 in Python.',
      '<code>n % 2</code> là phần còn lại khi chia cho 2: bằng 0 với số chẵn. Chỉ một bước dù n lớn đến đâu, và trong Python −7 % 2 bằng 1.', '''
n = int(input())
if n % 2 == 0:
    print("EVEN")
else:
    print("ODD")
'''))

ways('a3',
     ('Distances without abs', 'Tính khoảng cách không dùng abs', 'ok', 'O(1)',
      'Work out each distance to 100 with its own if: subtract the smaller number from the bigger one.',
      'Tính từng khoảng cách tới 100 bằng một câu if riêng: lấy số lớn trừ số nhỏ.', '''
a = int(input())
b = int(input())
if a >= 100:
    da = a - 100
else:
    da = 100 - a
if b >= 100:
    db = b - 100
else:
    db = 100 - b
if da < db:
    print("FIRST")
elif db < da:
    print("SECOND")
else:
    print("TIE")
'''),
     ('Distances with abs', 'Khoảng cách với abs', 'best', 'O(1)',
      '<code>abs(a - 100)</code> is the distance from a to 100, whichever side a is on. Then compare the two distances.',
      '<code>abs(a - 100)</code> là khoảng cách từ a tới 100, dù a ở phía nào. Sau đó so sánh hai khoảng cách.', '''
a = int(input())
b = int(input())
da = abs(a - 100)
db = abs(b - 100)
if da < db:
    print("FIRST")
elif db < da:
    print("SECOND")
else:
    print("TIE")
'''))

ways('a4',
     ('Three separate ifs', 'Ba câu if riêng', 'ok', 'O(1)',
      'Test going up, going down and staying, one <code>if</code> each. All three conditions are checked every time.',
      'Kiểm tra đi lên, đi xuống và đứng yên, mỗi trường hợp một câu <code>if</code>. Lần nào cũng xét cả ba điều kiện.', '''
a = int(input())
b = int(input())
if b > a:
    print("UP", b - a)
if b < a:
    print("DOWN", a - b)
if b == a:
    print("STAY")
'''),
     ('if, elif, else', 'if, elif, else', 'best', 'O(1)',
      'The chain stops at the first true condition, and <code>else</code> is the same floor.',
      'Chuỗi điều kiện dừng ở điều kiện đúng đầu tiên, còn <code>else</code> là cùng một tầng.', '''
a = int(input())
b = int(input())
if b > a:
    print("UP", b - a)
elif b < a:
    print("DOWN", a - b)
else:
    print("STAY")
'''),
     ('Direction and distance', 'Hướng và quãng đường', 'best', 'O(1)',
      '<code>b - a</code> tells both things: its sign is the direction, and <code>abs</code> of it is the number of floors.',
      '<code>b - a</code> cho biết cả hai điều: dấu của nó là hướng đi, còn <code>abs</code> của nó là số tầng.', '''
a = int(input())
b = int(input())
d = b - a
if d == 0:
    print("STAY")
else:
    print("UP" if d > 0 else "DOWN", abs(d))
'''))

ways('a5',
     ('Every month by name', 'Liệt kê từng tháng', 'ok', 'O(1)',
      'List the three months of each season with <code>or</code>. What is left is no month. Easy to check, but long.',
      'Liệt kê ba tháng của mỗi mùa bằng <code>or</code>. Số còn lại không phải là tháng. Dễ kiểm tra nhưng dài.', '''
m = int(input())
if m == 12 or m == 1 or m == 2:
    print("WINTER")
elif m == 3 or m == 4 or m == 5:
    print("SPRING")
elif m == 6 or m == 7 or m == 8:
    print("SUMMER")
elif m == 9 or m == 10 or m == 11:
    print("AUTUMN")
else:
    print("NONE")
'''),
     ('Limits with elif', 'Các mốc với elif', 'best', 'O(1)',
      'First sort out the numbers that are no month. After winter is handled, each season ends at a limit: 5, 8, then the rest.',
      'Trước hết loại những số không phải là tháng. Sau khi xử lý mùa đông, mỗi mùa kết thúc ở một mốc: 5, 8, rồi phần còn lại.', '''
m = int(input())
if m < 1 or m > 12:
    print("NONE")
elif m == 12 or m <= 2:
    print("WINTER")
elif m <= 5:
    print("SPRING")
elif m <= 8:
    print("SUMMER")
else:
    print("AUTUMN")
'''),
     ('Seasons by arithmetic', 'Tính mùa bằng phép toán', 'best', 'O(1)',
      '<code>m % 12</code> turns December into 0, so every season is three months in a row: 0–2, 3–5, 6–8, 9–11. Dividing by 3 gives the season’s number.',
      '<code>m % 12</code> biến tháng 12 thành 0, nên mỗi mùa là ba tháng liên tiếp: 0–2, 3–5, 6–8, 9–11. Chia lấy nguyên cho 3 ra số thứ tự của mùa.', '''
m = int(input())
if 1 <= m <= 12:
    print(["WINTER", "SPRING", "SUMMER", "AUTUMN"][m % 12 // 3])
else:
    print("NONE")
'''))

ways('3',
     ('Count up in steps of b', 'Đếm lên theo bước b', 'slow', 'O(|a| ÷ |b|)',
      'Jump from 0 by |b| until you reach or pass |a|. With a = 10⁹ and b = 1 that is a billion jumps: far too slow.',
      'Nhảy từ 0, mỗi lần |b|, cho đến khi chạm hoặc vượt |a|. Với a = 10⁹ và b = 1 là một tỉ bước nhảy: quá chậm.', '''
a = abs(int(input()))
b = abs(int(input()))
x = 0
while x < a:
    x = x + b
if x == a:
    print("YES")
else:
    print("NO")
'''),
     ('Divide, then multiply back', 'Chia rồi nhân lại', 'ok', 'O(1)',
      '<code>a // b</code> is how many whole times b fits in a. Multiplying back gives a only if nothing was left over.',
      '<code>a // b</code> là số lần b nằm trọn trong a. Nhân ngược lại chỉ ra đúng a khi không còn dư gì.', '''
a = int(input())
b = int(input())
if a // b * b == a:
    print("YES")
else:
    print("NO")
'''),
     ('The remainder', 'Số dư', 'best', 'O(1)',
      '<code>a % b == 0</code> means nothing is left over. One step, and Python’s % works with negative numbers too: −12 % 4 is 0.',
      '<code>a % b == 0</code> nghĩa là không còn dư. Chỉ một bước, và phép % của Python dùng được cả với số âm: −12 % 4 bằng 0.', '''
a = int(input())
b = int(input())
if a % b == 0:
    print("YES")
else:
    print("NO")
'''))

ways('4',
     ('Ranges from both sides', 'Khoảng điểm từ hai phía', 'ok', 'O(1)',
      'Every grade checks its whole range, like <code>80 &lt;= s &lt; 90</code>, so all five ifs are tested every time.',
      'Mỗi điểm chữ kiểm tra cả khoảng của nó, như <code>80 &lt;= s &lt; 90</code>, nên lần nào cũng xét đủ năm câu if.', '''
s = int(input())
if s >= 90:
    print("A")
if 80 <= s < 90:
    print("B")
if 65 <= s < 80:
    print("C")
if 50 <= s < 65:
    print("D")
if s < 50:
    print("F")
'''),
     ('elif from the top', 'elif từ trên xuống', 'best', 'O(1)',
      'Start with the best grade. Each <code>elif</code> already knows the score is below the limits above it.',
      'Bắt đầu từ điểm cao nhất. Mỗi <code>elif</code> đã biết điểm thấp hơn các mốc ở trên.', '''
s = int(input())
if s >= 90:
    print("A")
elif s >= 80:
    print("B")
elif s >= 65:
    print("C")
elif s >= 50:
    print("D")
else:
    print("F")
'''),
     ('A grade for every 5 points', 'Điểm chữ cho mỗi 5 điểm', 'best', 'O(1)',
      'All the limits (50, 65, 80, 90) are multiples of 5, so <code>s // 5</code> puts the score in a box of 5 points. A text of 21 letters holds the grade of each box. A score below 0 is moved up to 0 first, because in Python a negative position counts from the <b>end</b> of the text: <code>grades[-1]</code> is an A!',
      'Mọi mốc (50, 65, 80, 90) đều là bội của 5, nên <code>s // 5</code> xếp điểm vào một ô 5 điểm. Một chuỗi 21 chữ cái chứa điểm chữ của từng ô. Điểm dưới 0 được nâng lên 0 trước, vì trong Python, vị trí âm được đếm từ <b>cuối</b> chuỗi: <code>grades[-1]</code> là điểm A!', '''
s = int(input())
grades = "F" * 10 + "DDDCCCBBAAA"
print(grades[max(0, s) // 5])
'''))

ways('a7',
     ('Try each one in the middle', 'Thử từng số ở giữa', 'ok', 'O(1)',
      'Check whether b is between the other two, then a. If neither is, it must be c.',
      'Kiểm tra b có nằm giữa hai số kia không, rồi đến a. Nếu không phải, đó là c.', '''
a = int(input())
b = int(input())
c = int(input())
if a < b < c or c < b < a:
    print(b)
elif b < a < c or c < a < b:
    print(a)
else:
    print(c)
'''),
     ('Sort them', 'Sắp xếp', 'ok', 'O(1)',
      'Put the three numbers in a list and sort it: the middle number is at index 1.',
      'Cho ba số vào một danh sách rồi sắp xếp: số ở giữa nằm ở chỉ số 1.', '''
a = int(input())
b = int(input())
c = int(input())
print(sorted([a, b, c])[1])
'''),
     ('The total minus the ends', 'Tổng trừ hai đầu', 'best', 'O(1)',
      'Add all three and take away the smallest and the largest: what is left is the middle one. No list, no sorting.',
      'Cộng cả ba số rồi bớt đi số nhỏ nhất và số lớn nhất: phần còn lại là số ở giữa. Không cần danh sách, không cần sắp xếp.', '''
a = int(input())
b = int(input())
c = int(input())
print(a + b + c - min(a, b, c) - max(a, b, c))
'''))

ways('a8',
     ('Check every winning pair', 'Kiểm tra từng cặp thắng', 'ok', 'O(1)',
      'A draw first, then the three ways the first player can win. Everything else is a win for the second player.',
      'Hòa trước, rồi đến ba cách người thứ nhất có thể thắng. Mọi trường hợp còn lại là người thứ hai thắng.', '''
a = int(input())
b = int(input())
if a == b:
    print("DRAW")
elif (a == 1 and b == 3) or (a == 2 and b == 1) or (a == 3 and b == 2):
    print("FIRST")
else:
    print("SECOND")
'''),
     ('The circle of three', 'Vòng tròn ba lựa chọn', 'best', 'O(1)',
      'Rock → paper → scissors → rock is a circle where each one beats the one before it. So <code>(a - b) % 3</code> is 0 for a draw, 1 if the first player wins and 2 if the second wins.',
      'Búa → bao → kéo → búa là một vòng tròn, mỗi lựa chọn thắng lựa chọn đứng trước nó. Vì vậy <code>(a - b) % 3</code> bằng 0 khi hòa, 1 khi người thứ nhất thắng và 2 khi người thứ hai thắng.', '''
a = int(input())
b = int(input())
print(["DRAW", "FIRST", "SECOND"][(a - b) % 3])
'''))

ways('a16',
     ('Column, then row', 'Cột trước, hàng sau', 'ok', 'O(1)',
      'Check whether the column is odd, then whether the row is odd: four cases, two colors.',
      'Kiểm tra cột lẻ hay chẵn, rồi hàng lẻ hay chẵn: bốn trường hợp, hai màu.', '''
c = int(input())
r = int(input())
if c % 2 == 1:
    if r % 2 == 1:
        print("BLACK")
    else:
        print("WHITE")
else:
    if r % 2 == 1:
        print("WHITE")
    else:
        print("BLACK")
'''),
     ('The parity of c + r', 'Tính chẵn lẻ của c + r', 'best', 'O(1)',
      'Every step to a neighbour changes c + r by 1, and the color too. So squares with an even c + r share one color: the color of square (1, 1).',
      'Mỗi bước sang ô bên cạnh làm c + r đổi đi 1, và màu cũng đổi. Vì vậy các ô có c + r chẵn cùng một màu: màu của ô (1, 1).', '''
c = int(input())
r = int(input())
if (c + r) % 2 == 0:
    print("BLACK")
else:
    print("WHITE")
'''))

ways('5',
     ('Take away 10 again and again', 'Trừ 10 liên tục', 'slow', 'O(n)',
      'Keep taking 10 away until less than 10 is left. A number like 10¹⁸ needs 10¹⁷ steps: the judge stops it.',
      'Cứ trừ đi 10 cho đến khi còn nhỏ hơn 10. Một số như 10¹⁸ cần 10¹⁷ bước: máy chấm sẽ dừng nó lại.', '''
n = abs(int(input()))
while n >= 10:
    n = n - 10
print(n)
'''),
     ('The last character', 'Ký tự cuối cùng', 'ok', 'O(digits)',
      'Turn the number into text and print its last character. The minus sign is at the front, so it never gets in the way.',
      'Đổi số thành chuỗi rồi in ký tự cuối cùng. Dấu trừ nằm ở đầu nên không bao giờ gây rắc rối.', '''
n = int(input())
print(str(n)[-1])
'''),
     ('The remainder by 10', 'Số dư khi chia cho 10', 'best', 'O(1)',
      'The last digit is what is left after dividing by 10. Make the number positive first, because −123 % 10 is 7 in Python.',
      'Chữ số cuối là phần dư khi chia cho 10. Hãy đổi thành số dương trước, vì trong Python −123 % 10 bằng 7.', '''
n = int(input())
print(abs(n) % 10)
'''))

ways('a6',
     ('Turn the clock hour by hour', 'Vặn đồng hồ từng giờ', 'ok', 'O(k)',
      'Turn the clock by one hour again and again: forwards, or backwards if k is negative. After 23 comes 0, and before 0 comes 23. Fine here, because k is small.',
      'Vặn đồng hồ từng giờ một: đi tới, hoặc đi lùi nếu k âm. Sau 23 giờ là 0 giờ, và trước 0 giờ là 23 giờ. Ổn ở đây vì k nhỏ.', '''
h = int(input())
k = int(input())
t = h
step = 1 if k > 0 else -1
for i in range(abs(k)):
    t = t + step
    if t == 24:
        t = 0
    if t == -1:
        t = 23
if 5 <= t <= 11:
    print(t, "MORNING")
elif 12 <= t <= 17:
    print(t, "AFTERNOON")
elif 18 <= t <= 21:
    print(t, "EVENING")
else:
    print(t, "NIGHT")
'''),
     ('Clock arithmetic', 'Số học đồng hồ', 'best', 'O(1)',
      '<code>(h + k) % 24</code> jumps straight to the new hour, however big k is. Then an elif chain names the part of the day.',
      '<code>(h + k) % 24</code> nhảy thẳng tới giờ mới, dù k lớn đến đâu. Sau đó chuỗi elif gọi tên buổi trong ngày.', '''
h = int(input())
k = int(input())
t = (h + k) % 24
if 5 <= t <= 11:
    print(t, "MORNING")
elif 12 <= t <= 17:
    print(t, "AFTERNOON")
elif 18 <= t <= 21:
    print(t, "EVENING")
else:
    print(t, "NIGHT")
'''),
     ('A name for every hour', 'Tên cho từng giờ', 'best', 'O(1)',
      'A list of 24 names, one for each hour of the day, then one look-up with the new hour.',
      'Một danh sách 24 tên, mỗi giờ trong ngày một tên, rồi tra một lần với giờ mới.', '''
h = int(input())
k = int(input())
t = (h + k) % 24
parts = ["NIGHT"] * 5 + ["MORNING"] * 7 + ["AFTERNOON"] * 6 + ["EVENING"] * 4 + ["NIGHT"] * 2
print(t, parts[t])
'''))

ways('a11',
     ('Four full conditions', 'Bốn điều kiện đầy đủ', 'ok', 'O(1)',
      'After the roads, each quadrant gets its own condition with both x and y.',
      'Sau các con đường, mỗi góc phần tư có một điều kiện riêng với cả x và y.', '''
x = int(input())
y = int(input())
if x == 0 or y == 0:
    print("AXIS")
elif x > 0 and y > 0:
    print(1)
elif x < 0 and y > 0:
    print(2)
elif x < 0 and y < 0:
    print(3)
else:
    print(4)
'''),
     ('Left or right, then up or down', 'Trái hay phải, rồi lên hay xuống', 'best', 'O(1)',
      'x splits the map into two halves, then y splits each half: at most three questions for any treasure.',
      'x chia bản đồ thành hai nửa, rồi y chia tiếp mỗi nửa: nhiều nhất ba câu hỏi cho mỗi kho báu.', '''
x = int(input())
y = int(input())
if x == 0 or y == 0:
    print("AXIS")
elif x > 0:
    if y > 0:
        print(1)
    else:
        print(4)
else:
    if y > 0:
        print(2)
    else:
        print(3)
'''),
     ('A 2 × 2 table', 'Bảng 2 × 2', 'best', 'O(1)',
      'True and False work as 1 and 0, so <code>x &gt; 0</code> picks a row and <code>y &gt; 0</code> picks a column of a small table of quadrants.',
      'True và False dùng được như 1 và 0, nên <code>x &gt; 0</code> chọn hàng và <code>y &gt; 0</code> chọn cột trong một bảng nhỏ các góc phần tư.', '''
x = int(input())
y = int(input())
if x == 0 or y == 0:
    print("AXIS")
else:
    print([[3, 2], [4, 1]][x > 0][y > 0])
'''))

ways('a12',
     ('Outside first', 'Xét bên ngoài trước', 'ok', 'O(1)',
      'Rule out the outside, then the edge; whatever is left is inside. It needs eight comparisons to say “inside”.',
      'Loại bên ngoài trước, rồi đến mép; còn lại là bên trong. Cần tám phép so sánh mới nói được “bên trong”.', '''
W = int(input())
H = int(input())
x = int(input())
y = int(input())
if x < 0 or x > W or y < 0 or y > H:
    print("OUTSIDE")
elif x == 0 or x == W or y == 0 or y == H:
    print("BORDER")
else:
    print("INSIDE")
'''),
     ('Inside first, with chained comparisons', 'Xét bên trong trước, với so sánh nối tiếp', 'best', 'O(1)',
      '<code>0 &lt; x &lt; W</code> means strictly between. Inside is strictly between on both axes; the border allows the ends too.',
      '<code>0 &lt; x &lt; W</code> nghĩa là nằm hẳn ở giữa. Bên trong là nằm hẳn ở giữa theo cả hai chiều; trên mép thì được chạm cả hai đầu.', '''
W = int(input())
H = int(input())
x = int(input())
y = int(input())
if 0 < x < W and 0 < y < H:
    print("INSIDE")
elif 0 <= x <= W and 0 <= y <= H:
    print("BORDER")
else:
    print("OUTSIDE")
'''))

ways('a9',
     ('All three checks', 'Đủ cả ba phép kiểm tra', 'ok', 'O(1)',
      'Check every pair of sticks against the third one, exactly as the rule says.',
      'Kiểm tra từng cặp que với que còn lại, đúng như quy tắc.', '''
a = int(input())
b = int(input())
c = int(input())
if a + b > c and a + c > b and b + c > a:
    print("YES")
else:
    print("NO")
'''),
     ('Only the longest stick matters', 'Chỉ que dài nhất mới quan trọng', 'best', 'O(1)',
      'Two sticks together always beat a shorter third one, so only the longest stick can break the rule. <code>a + b + c &gt; 2 * longest</code> means the other two together beat it.',
      'Hai que cộng lại luôn dài hơn que thứ ba ngắn hơn, nên chỉ que dài nhất mới có thể phá quy tắc. <code>a + b + c &gt; 2 * dài nhất</code> nghĩa là hai que kia cộng lại dài hơn nó.', '''
a = int(input())
b = int(input())
c = int(input())
if a + b + c > 2 * max(a, b, c):
    print("YES")
else:
    print("NO")
'''))

ways('a10',
     ('Check the rule, then count equal sides', 'Kiểm tra quy tắc, rồi đếm cạnh bằng nhau', 'ok', 'O(1)',
      'First the triangle rule with all three checks, then three equal sides, then any two.',
      'Trước hết là quy tắc tam giác với đủ ba phép kiểm tra, rồi ba cạnh bằng nhau, rồi hai cạnh bất kỳ.', '''
a = int(input())
b = int(input())
c = int(input())
if not (a + b > c and a + c > b and b + c > a):
    print("NONE")
elif a == b == c:
    print("EQUILATERAL")
elif a == b or b == c or a == c:
    print("ISOSCELES")
else:
    print("SCALENE")
'''),
     ('Sort the sides first', 'Sắp xếp các cạnh trước', 'best', 'O(1)',
      'After sorting, x ≤ y ≤ z: one check (<code>x + y &gt; z</code>) tells if it is a triangle, <code>x == z</code> means all are equal, and equal sides sit next to each other.',
      'Sau khi sắp xếp, x ≤ y ≤ z: chỉ một phép kiểm tra (<code>x + y &gt; z</code>) cho biết có phải tam giác không, <code>x == z</code> nghĩa là cả ba bằng nhau, và các cạnh bằng nhau đứng cạnh nhau.', '''
a = int(input())
b = int(input())
c = int(input())
x, y, z = sorted([a, b, c])
if x + y <= z:
    print("NONE")
elif x == z:
    print("EQUILATERAL")
elif x == y or y == z:
    print("ISOSCELES")
else:
    print("SCALENE")
'''))

ways('a13',
     ('Every score on its own', 'Xét từng điểm một', 'ok', 'O(1)',
      'Spell out each score in each rule. It works, but the conditions get long.',
      'Viết ra từng điểm trong mỗi quy tắc. Chạy đúng, nhưng điều kiện dài dòng.', '''
a = int(input())
b = int(input())
c = int(input())
if a >= 90 and b >= 90 and c >= 90:
    print("HONORS")
elif a + b + c >= 150 and a >= 30 and b >= 30 and c >= 30:
    print("PASS")
else:
    print("FAIL")
'''),
     ('The lowest score says a lot', 'Điểm thấp nhất nói lên nhiều điều', 'best', 'O(1)',
      '“Every score is at least 90” is the same as “the lowest score is at least 90”. So work out the total and the lowest score once.',
      '“Mọi điểm đều ít nhất 90” cũng giống như “điểm thấp nhất ít nhất 90”. Vì vậy chỉ cần tính tổng và điểm thấp nhất một lần.', '''
a = int(input())
b = int(input())
c = int(input())
total = a + b + c
low = min(a, b, c)
if low >= 90:
    print("HONORS")
elif total >= 150 and low >= 30:
    print("PASS")
else:
    print("FAIL")
'''))

ways('a18',
     ('Add the coins km by km', 'Cộng tiền từng km', 'ok', 'O(km)',
      'Start at 3 coins and add 2 for every km after the second one. Fine for 100 km, but a loop is more work than needed.',
      'Bắt đầu với 3 đồng rồi cộng 2 cho mỗi km sau km thứ hai. Ổn với 100 km, nhưng vòng lặp tốn công hơn cần thiết.', '''
km = int(input())
hour = int(input())
fare = 3
for i in range(3, km + 1):
    fare = fare + 2
if hour >= 22 or hour < 6:
    fare = fare * 2
print(fare)
'''),
     ('Short or long ride', 'Chuyến ngắn hay dài', 'best', 'O(1)',
      'One if for short rides, one formula for the rest, then double the fare at night.',
      'Một câu if cho chuyến ngắn, một công thức cho phần còn lại, rồi nhân đôi giá vào ban đêm.', '''
km = int(input())
hour = int(input())
if km <= 2:
    fare = 3
else:
    fare = 3 + 2 * (km - 2)
if hour >= 22 or hour < 6:
    fare = fare * 2
print(fare)
'''),
     ('One formula with max', 'Một công thức với max', 'best', 'O(1)',
      '<code>max(0, km - 2)</code> is the number of extra kilometres: 0 for short rides. So one formula covers every ride.',
      '<code>max(0, km - 2)</code> là số km thêm: bằng 0 với chuyến ngắn. Vì vậy một công thức dùng được cho mọi chuyến.', '''
km = int(input())
hour = int(input())
fare = 3 + 2 * max(0, km - 2)
if hour >= 22 or hour < 6:
    fare = fare * 2
print(fare)
'''))

ways('a14',
     ('Compare the dice as they come', 'So sánh xúc xắc theo thứ tự đọc', 'ok', 'O(1)',
      'Equal dice first, then a straight: three different numbers whose biggest and smallest are 2 apart.',
      'Xét các xúc xắc bằng nhau trước, rồi đến sảnh: ba số khác nhau mà số lớn nhất và nhỏ nhất cách nhau 2.', '''
a = int(input())
b = int(input())
c = int(input())
if a == b == c:
    print("TRIPLE")
elif a == b or b == c or a == c:
    print("PAIR")
elif max(a, b, c) - min(a, b, c) == 2:
    print("STRAIGHT")
else:
    print("NOTHING")
'''),
     ('Sort the dice first', 'Sắp xếp xúc xắc trước', 'best', 'O(1)',
      'After sorting, equal dice sit next to each other, and a straight is x, x + 1, x + 2.',
      'Sau khi sắp xếp, các xúc xắc bằng nhau đứng cạnh nhau, và sảnh là x, x + 1, x + 2.', '''
a = int(input())
b = int(input())
c = int(input())
x, y, z = sorted([a, b, c])
if x == z:
    print("TRIPLE")
elif x == y or y == z:
    print("PAIR")
elif y == x + 1 and z == y + 1:
    print("STRAIGHT")
else:
    print("NOTHING")
'''))

ways('a17',
     ('Swap like bubbles', 'Đổi chỗ như bong bóng', 'ok', 'O(1)',
      'Swap neighbours that are in the wrong order: three swaps are enough to sort three numbers.',
      'Đổi chỗ hai số cạnh nhau nếu chúng sai thứ tự: ba lần đổi là đủ để sắp xếp ba số.', '''
a = int(input())
b = int(input())
c = int(input())
if a > b:
    a, b = b, a
if b > c:
    b, c = c, b
if a > b:
    a, b = b, a
print(a, b, c)
'''),
     ('Smallest, largest and the rest', 'Nhỏ nhất, lớn nhất và phần còn lại', 'best', 'O(1)',
      'min and max give the two ends; the total minus both ends is the middle number.',
      'min và max cho hai đầu; tổng trừ đi hai đầu là số ở giữa.', '''
a = int(input())
b = int(input())
c = int(input())
lo = min(a, b, c)
hi = max(a, b, c)
print(lo, a + b + c - lo - hi, hi)
'''),
     ('sorted', 'sorted', 'best', 'O(1)',
      '<code>sorted</code> puts the list in order, and <code>*</code> passes its items to print one by one.',
      '<code>sorted</code> sắp xếp danh sách, còn <code>*</code> đưa từng phần tử của nó cho print.', '''
a = int(input())
b = int(input())
c = int(input())
print(*sorted([a, b, c]))
'''))

ways('a19',
     ('Find the coin lighter than both others', 'Tìm đồng xu nhẹ hơn cả hai đồng kia', 'ok', 'O(1)',
      'The fake coin is lighter than each of the other two. Up to six comparisons.',
      'Đồng xu giả nhẹ hơn từng đồng trong hai đồng kia. Có thể cần tới sáu phép so sánh.', '''
a = int(input())
b = int(input())
c = int(input())
if a == b == c:
    print("NONE")
elif a < b and a < c:
    print(1)
elif b < a and b < c:
    print(2)
else:
    print(3)
'''),
     ('Two equal coins point at the third', 'Hai đồng bằng nhau chỉ ra đồng thứ ba', 'best', 'O(1)',
      'At most one coin is fake, so if two coins weigh the same, they are both real and the other one is the fake.',
      'Nhiều nhất một đồng là giả, nên nếu hai đồng nặng bằng nhau thì cả hai là thật và đồng còn lại là giả.', '''
a = int(input())
b = int(input())
c = int(input())
if a == b == c:
    print("NONE")
elif a == b:
    print(3)
elif a == c:
    print(2)
else:
    print(1)
'''),
     ('The position of the lightest', 'Vị trí của đồng nhẹ nhất', 'best', 'O(1)',
      'The fake coin is the lightest one. <code>index</code> finds its place in the list, and +1 turns 0, 1, 2 into coin numbers.',
      'Đồng giả là đồng nhẹ nhất. <code>index</code> tìm vị trí của nó trong danh sách, và +1 đổi 0, 1, 2 thành số thứ tự đồng xu.', '''
a = int(input())
b = int(input())
c = int(input())
w = [a, b, c]
if a == b == c:
    print("NONE")
else:
    print(w.index(min(w)) + 1)
'''))

ways('a15',
     ('Try both turns', 'Thử cả hai cách xoay', 'ok', 'O(1)',
      'Check the gift as it is, then turned: four comparisons.',
      'Thử món quà để nguyên, rồi xoay: bốn phép so sánh.', '''
a = int(input())
b = int(input())
c = int(input())
d = int(input())
if (a < c and b < d) or (a < d and b < c):
    print("YES")
else:
    print("NO")
'''),
     ('Short side with short side', 'Cạnh ngắn với cạnh ngắn', 'best', 'O(1)',
      'Sort both: the short side goes with the short side and the long with the long. If that does not fit, turning cannot help.',
      'Sắp xếp cả hai: cạnh ngắn đặt với cạnh ngắn, cạnh dài với cạnh dài. Nếu như vậy không vừa thì xoay cũng không giúp được.', '''
a = int(input())
b = int(input())
c = int(input())
d = int(input())
g1, g2 = sorted([a, b])
b1, b2 = sorted([c, d])
if g1 < b1 and g2 < b2:
    print("YES")
else:
    print("NO")
'''))

ways('a20',
     ('Decimal division', 'Chia ra số thập phân', 'ok', 'O(1)',
      '<code>a / b</code> gives a decimal number. It works for these small numbers, but decimals are rounded, so comparing them can go wrong in other puzzles.',
      '<code>a / b</code> cho ra số thập phân. Cách này đúng với những số nhỏ ở đây, nhưng số thập phân bị làm tròn, nên so sánh chúng có thể sai ở bài khác.', '''
a = int(input())
b = int(input())
c = int(input())
d = int(input())
if a / b > c / d:
    print("ANN")
elif a / b < c / d:
    print("BEN")
else:
    print("SAME")
'''),
     ('Cross-multiply', 'Nhân chéo', 'best', 'O(1)',
      'a/b &gt; c/d exactly when a·d &gt; c·b, because b and d are positive. Whole numbers are always exact.',
      'a/b &gt; c/d đúng khi và chỉ khi a·d &gt; c·b, vì b và d là số dương. Số nguyên thì luôn chính xác.', '''
a = int(input())
b = int(input())
c = int(input())
d = int(input())
ann = a * d
ben = c * b
if ann > ben:
    print("ANN")
elif ben > ann:
    print("BEN")
else:
    print("SAME")
'''))

ways('6',
     ('Check 3 and 5 separately', 'Kiểm tra 3 và 5 riêng', 'ok', 'O(1)',
      'Both first, then each one alone. It takes up to five remainders.',
      'Xét cả hai trước, rồi từng số một. Có thể phải tính tới năm phép chia lấy dư.', '''
n = int(input())
if n % 3 == 0 and n % 5 == 0:
    print("FizzBuzz")
elif n % 3 == 0:
    print("Fizz")
elif n % 5 == 0:
    print("Buzz")
else:
    print(n)
'''),
     ('15 first', 'Xét 15 trước', 'best', 'O(1)',
      'A number divisible by 3 and by 5 is divisible by 15, so one remainder checks both.',
      'Một số chia hết cho cả 3 và 5 thì chia hết cho 15, nên một phép chia lấy dư kiểm tra được cả hai.', '''
n = int(input())
if n % 15 == 0:
    print("FizzBuzz")
elif n % 3 == 0:
    print("Fizz")
elif n % 5 == 0:
    print("Buzz")
else:
    print(n)
'''),
     ('Build the word', 'Ghép từ', 'best', 'O(1)',
      'Each rule adds its own part of the word, so FizzBuzz builds itself. No need to think about the order.',
      'Mỗi quy tắc thêm phần của mình vào từ, nên FizzBuzz tự ghép thành. Không cần lo về thứ tự.', '''
n = int(input())
word = ""
if n % 3 == 0:
    word = word + "Fizz"
if n % 5 == 0:
    word = word + "Buzz"
if word == "":
    print(n)
else:
    print(word)
'''))
