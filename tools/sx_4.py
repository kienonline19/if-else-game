# Ways to solve World 4, Geometric Galaxy (see sx.py), from the slowest to the fastest.
from sx import ways

ways('19',
     ('Compare the fractions', 'So sánh hai phân số', 'ok', 'O(log n)',
      'Write both ratios as fractions in lowest terms: divide the top and the bottom by their gcd, and keep the bottom positive. Two fractions are equal exactly when their lowest terms match. A 0 must be ruled out first: nothing can be divided by 0.',
      'Viết cả hai tỉ số thành phân số tối giản: chia tử và mẫu cho ước chung lớn nhất của chúng, và giữ mẫu dương. Hai phân số bằng nhau đúng khi dạng tối giản của chúng giống nhau. Phải loại số 0 trước: không thể chia cho 0.', '''
import math
a = int(input())
b = int(input())
c = int(input())

def ratio(top, bottom):
    g = math.gcd(top, bottom)
    if bottom < 0:
        g = -g
    return (top // g, bottom // g)

if a != 0 and b != 0 and c != 0 and ratio(b, a) == ratio(c, b):
    print("YES")
else:
    print("NO")
'''),
     ('Cross-multiply', 'Nhân chéo', 'best', 'O(1)',
      'Multiply both sides of b ÷ a = c ÷ b by a·b and it becomes b·b = a·c. Only whole numbers, so nothing is rounded. If b is not 0, then b·b = a·c is not 0 either, so <code>b != 0</code> is enough to rule out all zeros.',
      'Nhân cả hai vế của b ÷ a = c ÷ b với a·b, ta được b·b = a·c. Chỉ có số nguyên nên không có gì bị làm tròn. Nếu b khác 0 thì b·b = a·c cũng khác 0, nên chỉ cần <code>b != 0</code> là loại được mọi số 0.', '''
a = int(input())
b = int(input())
c = int(input())
if b != 0 and b * b == a * c:
    print("YES")
else:
    print("NO")
'''))

ways('d1',
     ('Double every hour', 'Nhân đôi mỗi giờ', 'ok', 'O(n)',
      'Double the colony once for each hour. At most 60 hours, so it is quick.',
      'Nhân đôi đàn vi khuẩn một lần cho mỗi giờ. Nhiều nhất 60 giờ nên rất nhanh.', '''
a = int(input())
n = int(input())
x = a
for hour in range(n):
    x = x * 2
print(x)
'''),
     ('A power of 2', 'Lũy thừa của 2', 'best', 'O(1)',
      'Doubling n times is multiplying by 2ⁿ: <code>a * 2 ** n</code>.',
      'Nhân đôi n lần chính là nhân với 2ⁿ: <code>a * 2 ** n</code>.', '''
a = int(input())
n = int(input())
print(a * 2 ** n)
'''),
     ('Shift the bits', 'Dịch bit', 'best', 'O(1)',
      'In binary, doubling adds a 0 at the end, just as ×10 does in decimal. <code>a &lt;&lt; n</code> adds n zeros at once.',
      'Trong hệ nhị phân, nhân đôi thêm một số 0 vào cuối, giống như ×10 trong hệ thập phân. <code>a &lt;&lt; n</code> thêm n số 0 cùng lúc.', '''
a = int(input())
n = int(input())
print(a << n)
'''))

ways('d2',
     ('Find the ratio first', 'Tìm công bội trước', 'best', 'O(1)',
      'The ratio is <code>q = b // a</code>. Each next star is the one before it times q.',
      'Công bội là <code>q = b // a</code>. Mỗi ngôi sao tiếp theo bằng ngôi sao trước nhân q.', '''
a = int(input())
b = int(input())
q = b // a
c = b * q
print(c, c * q)
'''),
     ('Straight from a and b', 'Tính thẳng từ a và b', 'best', 'O(1)',
      'In a geometric progression each term squared is its two neighbours multiplied: b·b = a·c. So c = b·b ÷ a. In the same way the star after it is c·b ÷ a. Only a is ever divided by, so b may be 0.',
      'Trong cấp số nhân, bình phương mỗi số hạng bằng tích hai số hạng kề nó: b·b = a·c. Vì vậy c = b·b ÷ a. Tương tự, số tiếp theo nữa là c·b ÷ a. Ta chỉ chia cho a, nên b có thể bằng 0.', '''
a = int(input())
b = int(input())
c = b * b // a
print(c, c * b // a)
'''))

ways('20',
     ('Multiply stage by stage', 'Nhân qua từng chặng', 'ok', 'O(n)',
      'Start at a1 and multiply by q, n − 1 times. At most 29 multiplications.',
      'Bắt đầu từ a1 và nhân với q, n − 1 lần. Nhiều nhất 29 phép nhân.', '''
a1 = int(input())
q = int(input())
n = int(input())
x = a1
for stage in range(n - 1):
    x = x * q
print(x)
'''),
     ('The n-th term formula', 'Công thức số hạng thứ n', 'best', 'O(1)',
      'n − 1 multiplications by q are one multiplication by qⁿ⁻¹: <code>a1 * q ** (n - 1)</code>.',
      'n − 1 lần nhân với q là một lần nhân với qⁿ⁻¹: <code>a1 * q ** (n - 1)</code>.', '''
a1 = int(input())
q = int(input())
n = int(input())
print(a1 * q ** (n - 1))
'''))

ways('d3',
     ('Square by square', 'Từng ô một', 'ok', 'O(n)',
      'Double the grains on each square and add them to the total. 64 squares is quick.',
      'Nhân đôi số hạt trên mỗi ô và cộng vào tổng. 64 ô thì rất nhanh.', '''
n = int(input())
grains = 1
total = 1
for square in range(2, n + 1):
    grains = grains * 2
    total = total + grains
print(grains, total)
'''),
     ('Powers of 2', 'Lũy thừa của 2', 'best', 'O(1)',
      'Square n has 2ⁿ⁻¹ grains. The total 1 + 2 + 4 + … + 2ⁿ⁻¹ is one less than 2ⁿ: in binary it is n ones, and adding 1 makes 1 followed by n zeros.',
      'Ô thứ n có 2ⁿ⁻¹ hạt. Tổng 1 + 2 + 4 + … + 2ⁿ⁻¹ nhỏ hơn 2ⁿ đúng 1: trong hệ nhị phân đó là n chữ số 1, và cộng thêm 1 thành 1 theo sau là n số 0.', '''
n = int(input())
print(2 ** (n - 1), 2 ** n - 1)
'''))

ways('d4',
     ('Spell out every case', 'Viết đủ từng trường hợp', 'ok', 'O(1)',
      'Write the full condition for each answer. It works, but the progression check is repeated.',
      'Viết đầy đủ điều kiện cho từng đáp án. Chạy đúng, nhưng phép kiểm tra cấp số bị lặp lại.', '''
a = int(input())
b = int(input())
c = int(input())
if a == b == c and a != 0:
    print("SAME")
elif b * b == a * c and a * b < 0:
    print("ZIGZAG")
elif b * b == a * c and a * b > 0 and a < b:
    print("UP")
elif b * b == a * c and a * b > 0 and a > b:
    print("DOWN")
else:
    print("NONE")
'''),
     ('NONE first, then the first jump', 'Loại NONE trước, rồi xét bước đầu', 'best', 'O(1)',
      'Rule out NONE first, then the zigzag. What is left has a positive ratio, the same at every step, so the first step tells the whole trend.',
      'Loại trường hợp NONE trước, rồi đến zigzag. Những gì còn lại có công bội dương và như nhau ở mọi bước, nên bước đầu tiên cho biết cả xu hướng.', '''
a = int(input())
b = int(input())
c = int(input())
if b == 0 or b * b != a * c:
    print("NONE")
elif a * b < 0:
    print("ZIGZAG")
elif b > a:
    print("UP")
elif b < a:
    print("DOWN")
else:
    print("SAME")
'''))

ways('d5',
     ('Play every match', 'Đấu từng trận', 'slow', 'O(n)',
      'Count every match of every round. With 2³⁰ teams that is about a billion matches: the judge stops it.',
      'Đếm từng trận của từng vòng. Với 2³⁰ đội là khoảng một tỉ trận: máy chấm sẽ dừng nó lại.', '''
n = int(input())
rounds = 0
matches = 0
teams = n
while teams > 1:
    for game in range(teams // 2):
        matches = matches + 1
    teams = teams // 2
    rounds = rounds + 1
print(rounds, matches)
'''),
     ('Halve the teams, count the losers', 'Chia đôi số đội, đếm đội thua', 'ok', 'O(log n)',
      'Halve the teams until one is left to count the rounds. Every match knocks out one team, and everybody but the champion is knocked out: n − 1 matches.',
      'Chia đôi số đội cho đến khi còn một đội để đếm số vòng. Mỗi trận loại đúng một đội, và mọi đội trừ nhà vô địch đều bị loại: n − 1 trận.', '''
n = int(input())
rounds = 0
teams = n
while teams > 1:
    teams = teams // 2
    rounds = rounds + 1
print(rounds, n - 1)
'''),
     ('Count the binary digits', 'Đếm chữ số nhị phân', 'best', 'O(1)',
      'n = 2ʳ is a 1 followed by r zeros in binary, so <code>n.bit_length() - 1</code> is the number of rounds.',
      'n = 2ʳ là số 1 theo sau là r số 0 trong hệ nhị phân, nên <code>n.bit_length() - 1</code> là số vòng.', '''
n = int(input())
print(n.bit_length() - 1, n - 1)
'''))

ways('21',
     ('Add term by term', 'Cộng từng số hạng', 'ok', 'O(n)',
      'Build each term from the one before and add it up. At most 30 terms.',
      'Tạo mỗi số hạng từ số hạng trước rồi cộng dồn. Nhiều nhất 30 số hạng.', '''
a1 = int(input())
q = int(input())
n = int(input())
total = 0
term = a1
for i in range(n):
    total = total + term
    term = term * q
print(total)
'''),
     ('The geometric sum formula', 'Công thức tổng cấp số nhân', 'best', 'O(1)',
      'Multiply the sum S by q and take S away: nearly everything cancels, leaving S·(q − 1) = a1·(qⁿ − 1). So S = a1·(qⁿ − 1) ÷ (q − 1), except for q = 1, where all n terms are a1.',
      'Nhân tổng S với q rồi trừ đi S: gần như mọi thứ triệt tiêu, còn lại S·(q − 1) = a1·(qⁿ − 1). Vì vậy S = a1·(qⁿ − 1) ÷ (q − 1), trừ khi q = 1, khi đó cả n số hạng đều bằng a1.', '''
a1 = int(input())
q = int(input())
n = int(input())
if q == 1:
    print(a1 * n)
else:
    print(a1 * (q ** n - 1) // (q - 1))
'''))

ways('d6',
     ('Multiply up from 1', 'Nhân dần từ 1', 'best', 'O(log x)',
      'Build q⁰, q¹, q², … until the power reaches x. q is at least 2, so even 10¹⁸ takes at most 60 steps.',
      'Tạo dần q⁰, q¹, q², … cho đến khi lũy thừa chạm tới x. q ít nhất là 2, nên kể cả 10¹⁸ cũng chỉ cần nhiều nhất 60 bước.', '''
x = int(input())
q = int(input())
p = 1
m = 0
while p < x:
    p = p * q
    m = m + 1
if p == x:
    print("YES", m)
else:
    print("NO")
'''),
     ('Divide down to 1', 'Chia dần về 1', 'best', 'O(log x)',
      'Divide x by q while it divides evenly. x is a power of q exactly when 1 is all that is left, and the number of divisions is m. <code>x &gt; 1</code> keeps x = 0 from looping forever, because 0 divides evenly by everything.',
      'Chia x cho q khi còn chia hết. x là lũy thừa của q đúng khi chỉ còn lại 1, và số lần chia chính là m. <code>x &gt; 1</code> giúp x = 0 không lặp mãi mãi, vì 0 chia hết cho mọi số.', '''
x = int(input())
q = int(input())
m = 0
while x > 1 and x % q == 0:
    x = x // q
    m = m + 1
if x == 1:
    print("YES", m)
else:
    print("NO")
'''))

ways('d7',
     ('Cut while it is even', 'Cắt khi còn chẵn', 'best', 'O(log n)',
      'Cut the rope in half while its length is even. 10¹⁸ is less than 2⁶⁰, so there are at most 59 cuts.',
      'Cắt đôi sợi dây khi độ dài còn chẵn. 10¹⁸ nhỏ hơn 2⁶⁰, nên có nhiều nhất 59 lần cắt.', '''
n = int(input())
cuts = 0
while n % 2 == 0:
    n = n // 2
    cuts = cuts + 1
print(cuts, n)
'''),
     ('The lowest 1 bit', 'Bit 1 thấp nhất', 'best', 'O(1)',
      '<code>n &amp; -n</code> keeps only the last 1 of n in binary: the biggest power of 2 that divides n. Its number of zeros is the number of cuts.',
      '<code>n &amp; -n</code> chỉ giữ lại chữ số 1 cuối cùng của n trong hệ nhị phân: lũy thừa của 2 lớn nhất mà n chia hết. Số chữ số 0 của nó là số lần cắt.', '''
n = int(input())
low = n & -n
print(low.bit_length() - 1, n // low)
'''))

ways('22',
     ('Four full conditions', 'Bốn điều kiện đầy đủ', 'ok', 'O(1)',
      'Each branch checks the progressions again. It works, but the same checks run up to three times. <code>b != 0</code> is needed because 0 · 0 = 0 · 5, although 0, 0, 5 is no GP.',
      'Mỗi nhánh lại kiểm tra các cấp số. Chạy đúng, nhưng cùng một phép kiểm tra có thể chạy tới ba lần. Cần có <code>b != 0</code> vì 0 · 0 = 0 · 5, dù 0, 0, 5 không phải cấp số nhân.', '''
a = int(input())
b = int(input())
c = int(input())
if b - a == c - b and b != 0 and b * b == a * c:
    print("BOTH")
elif b - a == c - b:
    print("AP")
elif b != 0 and b * b == a * c:
    print("GP")
else:
    print("NONE")
'''),
     ('Two flags', 'Hai cờ', 'best', 'O(1)',
      'Work out both answers once, keep them in variables, and let the branches read them.',
      'Tính cả hai kết quả một lần, giữ trong biến, rồi để các nhánh đọc chúng.', '''
a = int(input())
b = int(input())
c = int(input())
ap = b - a == c - b
gp = b != 0 and b * b == a * c
if ap and gp:
    print("BOTH")
elif ap:
    print("AP")
elif gp:
    print("GP")
else:
    print("NONE")
'''),
     ('Flags as a number', 'Cờ thành một số', 'best', 'O(1)',
      'True is 1 and False is 0, so <code>2 * ap + gp</code> is 0, 1, 2 or 3: one place in a list for each answer.',
      'True là 1 và False là 0, nên <code>2 * ap + gp</code> bằng 0, 1, 2 hoặc 3: mỗi đáp án một vị trí trong danh sách.', '''
a = int(input())
b = int(input())
c = int(input())
ap = b - a == c - b
gp = b != 0 and b * b == a * c
print(["NONE", "GP", "AP", "BOTH"][2 * ap + gp])
'''))

ways('d8',
     ('Double hour by hour', 'Nhân đôi từng giờ', 'best', 'O(log T)',
      'Double the colony until it reaches T. T is at most 10¹⁸, so at most 60 doublings.',
      'Nhân đôi đàn vi khuẩn cho đến khi đạt T. T không quá 10¹⁸, nên nhiều nhất 60 lần nhân đôi.', '''
a = int(input())
T = int(input())
hours = 0
while a < T:
    a = a * 2
    hours = hours + 1
print(hours)
'''),
     ('Count binary digits', 'Đếm chữ số nhị phân', 'best', 'O(1)',
      'a·2ʰ ≥ T means 2ʰ is bigger than (T − 1) // a, and the smallest such power has as many zeros as (T − 1) // a has binary digits. <code>max</code> keeps T − 1 from going below 0 when T is 0.',
      'a·2ʰ ≥ T nghĩa là 2ʰ lớn hơn (T − 1) // a, và lũy thừa nhỏ nhất như vậy có số chữ số 0 bằng số chữ số nhị phân của (T − 1) // a. <code>max</code> giữ cho T − 1 không nhỏ hơn 0 khi T bằng 0.', '''
a = int(input())
T = int(input())
print((max(0, T - 1) // a).bit_length())
'''))

ways('d9',
     ('Year by year', 'Từng năm một', 'best', 'O(y)',
      'Each year adds a tenth, rounded down. The rounding happens every year, so go year by year: 100 years is quick.',
      'Mỗi năm thêm một phần mười, làm tròn xuống. Việc làm tròn diễn ra mỗi năm, nên tính từng năm: 100 năm vẫn rất nhanh.', '''
m = int(input())
y = int(input())
for year in range(y):
    m = m + m // 10
print(m)
'''),
     ('Times 11, divided by 10', 'Nhân 11, chia 10', 'best', 'O(y)',
      'm + m // 10 is the same as 11·m // 10, because the 10·m part divides by 10 exactly.',
      'm + m // 10 cũng bằng 11·m // 10, vì phần 10·m chia hết cho 10.', '''
m = int(input())
y = int(input())
for year in range(y):
    m = m * 11 // 10
print(m)
'''))

ways('d10',
     ('Divide night by night', 'Chia qua từng đêm', 'ok', 'O(n)',
      'Go back one term at a time by dividing by q, n − 1 times. At most 59 divisions.',
      'Lùi lại từng số hạng bằng cách chia cho q, n − 1 lần. Nhiều nhất 59 phép chia.', '''
x = int(input())
q = int(input())
n = int(input())
for night in range(n - 1):
    x = x // q
print(x)
'''),
     ('One division by a power', 'Một phép chia cho lũy thừa', 'best', 'O(1)',
      'x = a1·qⁿ⁻¹, so a1 = x ÷ qⁿ⁻¹ in one go.',
      'x = a1·qⁿ⁻¹, nên a1 = x ÷ qⁿ⁻¹ chỉ trong một lần.', '''
x = int(input())
q = int(input())
n = int(input())
print(x // q ** (n - 1))
'''))

ways('23',
     ('Try every b', 'Thử mọi b', 'ok', 'O(√(a·c))',
      'b·b must equal a·c. Try b = 1, 2, 3, … until b·b reaches a·c (for a product of 0 or less, b stops at 1 and does not fit): up to a million tries, which the judge can handle.',
      'b·b phải bằng a·c. Thử b = 1, 2, 3, … cho đến khi b·b chạm tới a·c (nếu tích bằng 0 hoặc âm, b dừng ở 1 và không khớp): tới một triệu lần thử, máy chấm vẫn xử lý được.', '''
a = int(input())
c = int(input())
p = a * c
b = 1
while b * b < p:
    b = b + 1
if b * b == p:
    print(b)
else:
    print("NO")
'''),
     ('Decimal square root', 'Căn bậc hai thập phân', 'ok', 'O(1)',
      '<code>math.sqrt</code> gives a decimal number that can be a tiny bit off, so round it and check with whole numbers. Negative numbers have no root, so sort them out first.',
      '<code>math.sqrt</code> cho ra số thập phân có thể lệch một chút, nên làm tròn rồi kiểm tra lại bằng số nguyên. Số âm không có căn bậc hai, nên hãy loại chúng trước.', '''
import math
a = int(input())
c = int(input())
p = a * c
if p <= 0:
    print("NO")
else:
    b = round(math.sqrt(p))
    if b * b == p:
        print(b)
    else:
        print("NO")
'''),
     ('Whole square root', 'Căn bậc hai nguyên', 'best', 'O(1)',
      '<code>math.isqrt</code> works only with whole numbers, so it is always exact. a·c is a perfect square when isqrt squared gives it back. A product of 0 or less never gives a positive b.',
      '<code>math.isqrt</code> chỉ dùng số nguyên nên luôn chính xác. a·c là số chính phương khi bình phương của isqrt bằng lại nó. Tích bằng 0 hoặc âm thì không bao giờ cho b dương.', '''
import math
a = int(input())
c = int(input())
p = a * c
if p <= 0:
    print("NO")
else:
    b = math.isqrt(p)
    if b * b == p:
        print(b)
    else:
        print("NO")
'''))

ways('d11',
     ('Minute by minute', 'Từng phút một', 'ok', 'O(n)',
      'Each minute q times as many new astronauts hear it. Add them up for n minutes.',
      'Mỗi phút số phi hành gia mới nghe tin gấp q lần. Cộng dồn qua n phút.', '''
q = int(input())
n = int(input())
new = 1
total = 1
for minute in range(n):
    new = new * q
    total = total + new
print(total)
'''),
     ('The geometric sum formula', 'Công thức tổng cấp số nhân', 'best', 'O(1)',
      '1 + q + q² + … + qⁿ has n + 1 terms and adds up to (qⁿ⁺¹ − 1) ÷ (q − 1). With q = 1 only one new astronaut hears it each minute.',
      '1 + q + q² + … + qⁿ có n + 1 số hạng và có tổng (qⁿ⁺¹ − 1) ÷ (q − 1). Với q = 1 thì mỗi phút chỉ có một phi hành gia mới nghe tin.', '''
q = int(input())
n = int(input())
if q == 1:
    print(n + 1)
else:
    print((q ** (n + 1) - 1) // (q - 1))
'''))

ways('d12',
     ('Double while it fits', 'Nhân đôi khi còn vừa', 'best', 'O(log n)',
      'Keep doubling while the next power still fits. At most 59 steps.',
      'Cứ nhân đôi khi lũy thừa tiếp theo vẫn còn vừa. Nhiều nhất 59 bước.', '''
n = int(input())
p = 1
while p * 2 <= n:
    p = p * 2
print(p)
'''),
     ('Keep only the top bit', 'Chỉ giữ bit cao nhất', 'best', 'O(1)',
      'If n has L binary digits, 2ᴸ⁻¹ ≤ n &lt; 2ᴸ. So the answer is a 1 followed by L − 1 zeros.',
      'Nếu n có L chữ số nhị phân thì 2ᴸ⁻¹ ≤ n &lt; 2ᴸ. Vì vậy đáp án là số 1 theo sau là L − 1 số 0.', '''
n = int(input())
print(2 ** (n.bit_length() - 1))
'''))

ways('d14',
     ('Multiply the signs one by one', 'Nhân từng dấu một', 'slow', 'O(n)',
      'Only signs matter, so multiply 1, 0 or −1 instead of the real numbers: <code>(a &gt; 0) - (a &lt; 0)</code> is the sign of a. Still one step per term: with n = 10⁹ the judge stops it.',
      'Chỉ dấu là quan trọng, nên nhân 1, 0 hoặc −1 thay cho các số thật: <code>(a &gt; 0) - (a &lt; 0)</code> là dấu của a. Vẫn mỗi số hạng một bước: với n = 10⁹ máy chấm sẽ dừng nó lại.', '''
a = int(input())
q = int(input())
n = int(input())
s = (a > 0) - (a < 0)
step = (q > 0) - (q < 0)
for i in range(n - 1):
    s = s * step
if s > 0:
    print("POSITIVE")
elif s < 0:
    print("NEGATIVE")
else:
    print("ZERO")
'''),
     ('Odd or even number of flips', 'Số lần đổi dấu chẵn hay lẻ', 'best', 'O(1)',
      'Sort out the zeros first. A negative ratio flips the sign at every jump, so only whether the n − 1 jumps are odd in number matters.',
      'Trước hết xử lý các số 0. Công bội âm làm đổi dấu ở mỗi bước nhảy, nên chỉ cần biết n − 1 bước nhảy là số lẻ hay chẵn.', '''
a = int(input())
q = int(input())
n = int(input())
negative = a < 0
if q < 0 and (n - 1) % 2 == 1:
    negative = not negative
if a == 0 or (q == 0 and n > 1):
    print("ZERO")
elif negative:
    print("NEGATIVE")
else:
    print("POSITIVE")
'''),
     ('Count the minus signs', 'Đếm dấu trừ', 'best', 'O(1)',
      'The term is a times q, n − 1 times. a gives one minus sign if it is negative, and q gives n − 1 of them if it is. An odd count means negative, unless a 0 makes the whole product 0.',
      'Số hạng là a nhân với q, n − 1 lần. a cho một dấu trừ nếu nó âm, còn q cho n − 1 dấu trừ nếu nó âm. Số dấu trừ lẻ nghĩa là âm, trừ khi có số 0 làm cả tích bằng 0.', '''
a = int(input())
q = int(input())
n = int(input())
minus = (a < 0) + (q < 0) * (n - 1)
if a == 0 or (q == 0 and n > 1):
    print("ZERO")
elif minus % 2 == 1:
    print("NEGATIVE")
else:
    print("POSITIVE")
'''))

ways('d13',
     ('Double, keep the last digit', 'Nhân đôi, giữ chữ số cuối', 'slow', 'O(n)',
      'Only the last digit matters, so double and keep <code>% 10</code> each time. Still n steps: a billion is too many.',
      'Chỉ chữ số cuối là quan trọng, nên mỗi lần nhân đôi chỉ giữ <code>% 10</code>. Vẫn là n bước: một tỉ bước là quá nhiều.', '''
n = int(input())
d = 1
for i in range(n):
    d = d * 2 % 10
print(d)
'''),
     ('pow with a third number', 'pow với số thứ ba', 'ok', 'O(log n)',
      '<code>pow(2, n, 10)</code> works out 2ⁿ % 10 by squaring again and again: about 30 steps for n = 10⁹.',
      '<code>pow(2, n, 10)</code> tính 2ⁿ % 10 bằng cách bình phương liên tục: khoảng 30 bước với n = 10⁹.', '''
n = int(input())
print(pow(2, n, 10))
'''),
     ('The 2, 4, 8, 6 cycle', 'Chu kỳ 2, 4, 8, 6', 'best', 'O(1)',
      'The last digits of 2, 4, 8, 16, 32, … go 2, 4, 8, 6 and then repeat. So <code>n % 4</code> decides. Only n = 0 is special, because 2⁰ = 1.',
      'Chữ số cuối của 2, 4, 8, 16, 32, … là 2, 4, 8, 6 rồi lặp lại. Vì vậy <code>n % 4</code> quyết định. Chỉ n = 0 là đặc biệt, vì 2⁰ = 1.', '''
n = int(input())
r = n % 4
if n == 0:
    print(1)
elif r == 1:
    print(2)
elif r == 2:
    print(4)
elif r == 3:
    print(8)
else:
    print(6)
'''),
     ('The cycle in a list', 'Chu kỳ trong danh sách', 'best', 'O(1)',
      'Put the cycle in a list, starting with the digit for <code>n % 4 == 0</code>. The power 2⁰ = 1 is not in the cycle.',
      'Đặt chu kỳ vào một danh sách, bắt đầu bằng chữ số ứng với <code>n % 4 == 0</code>. Lũy thừa 2⁰ = 1 không nằm trong chu kỳ.', '''
n = int(input())
print([6, 2, 4, 8][n % 4] if n > 0 else 1)
'''))

ways('d15',
     ('Halve back day by day', 'Chia đôi lùi từng ngày', 'best', 'O(log m)',
      'Each day back, the lilies cover half as much. Halve m until it is 1, stepping back a day each time.',
      'Mỗi ngày lùi lại, hoa súng phủ chỉ còn một nửa. Chia đôi m cho đến khi bằng 1, mỗi lần lùi một ngày.', '''
n = int(input())
m = int(input())
day = n
while m > 1:
    m = m // 2
    day = day - 1
print(day)
'''),
     ('Count the binary zeros', 'Đếm số 0 nhị phân', 'best', 'O(1)',
      'm = 2ᵏ, and k is the number of zeros after the 1 in binary: <code>m.bit_length() - 1</code>. Go back k days from day n.',
      'm = 2ᵏ, và k là số chữ số 0 sau số 1 trong hệ nhị phân: <code>m.bit_length() - 1</code>. Lùi k ngày từ ngày n.', '''
n = int(input())
m = int(input())
print(n - (m.bit_length() - 1))
'''))

ways('d16',
     ('Formulas for each minute', 'Công thức cho từng phút', 'ok', 'O(t²)',
      'Check minute t with the formulas a·2ᵗ and b·3ᵗ. It works, but it builds both powers from scratch every minute.',
      'Kiểm tra phút t bằng công thức a·2ᵗ và b·3ᵗ. Chạy đúng, nhưng mỗi phút lại tính cả hai lũy thừa từ đầu.', '''
a = int(input())
b = int(input())
t = 0
while b * 3 ** t <= a * 2 ** t:
    t = t + 1
print(t)
'''),
     ('Minute by minute', 'Từng phút một', 'best', 'O(t)',
      'Update both heights with one multiplication each. B gains 1.5 times on A every minute, so even a = 10⁹ and b = 1 take only 52 minutes.',
      'Cập nhật độ cao của cả hai tên lửa, mỗi tên lửa một phép nhân. Mỗi phút B tăng nhanh gấp 1,5 lần A, nên kể cả a = 10⁹ và b = 1 cũng chỉ mất 52 phút.', '''
a = int(input())
b = int(input())
minute = 0
while b <= a:
    a = a * 2
    b = b * 3
    minute = minute + 1
print(minute)
'''))

ways('d17',
     ('Bounce by bounce', 'Từng lần nảy', 'best', 'O(log h)',
      'Halve the height after each bounce and add the way up and down. At most 59 bounces.',
      'Chia đôi độ cao sau mỗi lần nảy và cộng quãng đường lên và xuống. Nhiều nhất 59 lần nảy.', '''
h = int(input())
bounces = 0
dist = h
b = h // 2
while b > 0:
    bounces = bounces + 1
    dist = dist + 2 * b
    b = b // 2
print(bounces, dist)
'''),
     ('Binary digits and ones', 'Chữ số nhị phân và các số 1', 'best', 'O(1)',
      'Halving drops the last binary digit, so there are bit_length − 1 bounces (for h = 0, <code>max</code> turns −1 into 0). And h//2 + h//4 + … = h − (the number of 1s in binary h), so the distance is 3h − 2 × ones.',
      'Chia đôi làm mất chữ số nhị phân cuối, nên có bit_length − 1 lần nảy (với h = 0, <code>max</code> đổi −1 thành 0). Và h//2 + h//4 + … = h − (số chữ số 1 của h trong hệ nhị phân), nên quãng đường là 3h − 2 × số chữ số 1.', '''
h = int(input())
ones = bin(h).count("1")
print(max(0, h.bit_length() - 1), 3 * h - 2 * ones)
'''))

ways('d18',
     ('Multiply up from a', 'Nhân dần từ a', 'best', 'O(log x)',
      'Build the progression from a until it reaches x or goes past it. q is at least 2, so at most 60 steps.',
      'Tạo cấp số từ a cho đến khi chạm tới x hoặc vượt qua nó. q ít nhất là 2, nên nhiều nhất 60 bước.', '''
a = int(input())
q = int(input())
x = int(input())
t = a
pos = 1
while t < x:
    t = t * q
    pos = pos + 1
if t == x:
    print(pos)
else:
    print("NO")
'''),
     ('Divide x down to a', 'Chia x dần về a', 'best', 'O(log x)',
      'Walk backwards: divide x by q while it is bigger than a and divides evenly. x is in the progression if you land exactly on a.',
      'Đi ngược lại: chia x cho q khi nó còn lớn hơn a và còn chia hết. x thuộc cấp số nếu dừng lại đúng ở a.', '''
a = int(input())
q = int(input())
x = int(input())
pos = 1
while x > a and x % q == 0:
    x = x // q
    pos = pos + 1
if x == a:
    print(pos)
else:
    print("NO")
'''))

ways('d19',
     ('Biggest coin first', 'Đồng lớn nhất trước', 'ok', 'O(log² n)',
      'Take the biggest power of 2 that fits, again and again. Finding each coin takes up to 30 doublings.',
      'Lấy lũy thừa của 2 lớn nhất còn vừa, lặp lại nhiều lần. Tìm mỗi đồng xu cần tới 30 lần nhân đôi.', '''
n = int(input())
coins = 0
while n > 0:
    p = 1
    while p * 2 <= n:
        p = p * 2
    n = n - p
    coins = coins + 1
print(coins)
'''),
     ('Read the binary digits', 'Đọc các chữ số nhị phân', 'best', 'O(log n)',
      'Each binary digit of n is one coin or none, so the fewest coins are the 1s of n in binary. <code>n % 2</code> reads the last digit and <code>n // 2</code> removes it.',
      'Mỗi chữ số nhị phân của n là một đồng xu hoặc không, nên số xu ít nhất là số chữ số 1 của n trong hệ nhị phân. <code>n % 2</code> đọc chữ số cuối và <code>n // 2</code> bỏ nó đi.', '''
n = int(input())
coins = 0
while n > 0:
    coins = coins + n % 2
    n = n // 2
print(coins)
'''),
     ('Count the 1s', 'Đếm các số 1', 'best', 'O(log n)',
      '<code>bin(n)</code> writes n in binary, and <code>count("1")</code> counts the coins.',
      '<code>bin(n)</code> viết n trong hệ nhị phân, và <code>count("1")</code> đếm số đồng xu.', '''
n = int(input())
print(bin(n).count("1"))
'''))

ways('d20',
     ('Work backwards', 'Đi ngược lại', 'best', 'O(log n)',
      'Go from n back to 1: halve when it is even, take 1 away when it is odd. Halving is always the bigger step, so this never wastes a move.',
      'Đi từ n về 1: chia đôi khi chẵn, bớt 1 khi lẻ. Chia đôi luôn là bước lớn hơn, nên cách này không bao giờ phí một bước nào.', '''
n = int(input())
moves = 0
while n > 1:
    if n % 2 == 1:
        n = n - 1
    else:
        n = n // 2
    moves = moves + 1
print(moves)
'''),
     ('Read it in binary', 'Đọc trong hệ nhị phân', 'best', 'O(log n)',
      'In binary, ×2 adds a 0 at the end and +1 turns that 0 into a 1. Building n from 1 takes one doubling for each digit after the first, and one +1 for each 1 after the first.',
      'Trong hệ nhị phân, ×2 thêm số 0 vào cuối và +1 biến số 0 đó thành 1. Để dựng n từ 1 cần một lần nhân đôi cho mỗi chữ số sau chữ số đầu, và một lần +1 cho mỗi chữ số 1 sau chữ số đầu.', '''
n = int(input())
b = bin(n)[2:]
print(len(b) - 1 + b.count("1") - 1)
'''))

ways('24',
     ('Day by day', 'Từng ngày một', 'ok', 'O(n)',
      'Grow both plans one day at a time: add d to Plan A and multiply Plan B by q. At most 59 days.',
      'Cho hai kế hoạch tăng từng ngày: cộng d vào Kế hoạch A và nhân Kế hoạch B với q. Nhiều nhất 59 ngày.', '''
a = int(input())
d = int(input())
b = int(input())
q = int(input())
n = int(input())
A = a
B = b
for day in range(n - 1):
    A = A + d
    B = B * q
if A > B:
    print("A")
elif B > A:
    print("B")
else:
    print("TIE")
'''),
     ('The two term formulas', 'Hai công thức số hạng', 'best', 'O(1)',
      'Plan A is an arithmetic progression and Plan B a geometric one, so day n is one formula each.',
      'Kế hoạch A là cấp số cộng còn Kế hoạch B là cấp số nhân, nên ngày thứ n chỉ cần một công thức cho mỗi kế hoạch.', '''
a = int(input())
d = int(input())
b = int(input())
q = int(input())
n = int(input())
A = a + (n - 1) * d
B = b * q ** (n - 1)
if A > B:
    print("A")
elif B > A:
    print("B")
else:
    print("TIE")
'''))
