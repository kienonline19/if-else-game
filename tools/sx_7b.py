# Ways to solve World 7, Windmill Valley, levels g14 to g26 (see sx.py), from the slowest to the fastest.
from sx import ways

ways('g14',
     ('Halve and collect', 'Chia đôi và gom lại', 'best', 'O(log n)',
      'The remainder by 2 says if the last lantern is on. Halving the number moves on to the next lantern. Each new digit goes to the <b>front</b> of the text, because the lanterns are found from right to left. A minus sign is taken away first and put in front at the end.',
      'Số dư khi chia cho 2 cho biết đèn cuối cùng có sáng không. Chia đôi số thì chuyển sang chiếc đèn tiếp theo. Mỗi chữ số mới đứng ở <b>đầu</b> chuỗi, vì các đèn được tìm từ phải sang trái. Dấu trừ được bỏ đi trước, rồi đặt vào đầu ở bước cuối.', '''
n = int(input())
rest = abs(n)
text = ""
while rest > 0:
    text = str(rest % 2) + text
    rest = rest // 2
if text == "":
    text = "0"
if n < 0:
    text = "-" + text
print(text)
'''),
     ('Python can do it', 'Python làm sẵn', 'best', 'O(log n)',
      '<code>bin(5)</code> gives the text <code>0b101</code>, and <code>bin(-5)</code> gives <code>-0b101</code>. The <code>0b</code> only says that it is a binary number, so replace it with nothing. The minus sign stays where it is.',
      '<code>bin(5)</code> cho chuỗi <code>0b101</code>, còn <code>bin(-5)</code> cho <code>-0b101</code>. Phần <code>0b</code> chỉ cho biết đây là số nhị phân, nên hãy thay nó bằng chuỗi rỗng. Dấu trừ vẫn ở nguyên chỗ.', '''
n = int(input())
print(bin(n).replace("0b", ""))
'''))

ways('g15',
     ('From the right, with values', 'Từ phải sang, với giá trị từng đèn', 'best', 'O(digits)',
      'The value starts at 1 and doubles with every lantern. If the lantern is on, its value is added. The minus sign waits until the end.',
      'Giá trị bắt đầu từ 1 và gấp đôi sau mỗi chiếc đèn. Nếu đèn sáng thì cộng giá trị của nó. Dấu trừ để đến cuối cùng.', '''
n = int(input())
rest = abs(n)
value = 1
total = 0
while rest > 0:
    if rest % 10 == 1:
        total = total + value
    value = value * 2
    rest = rest // 10
if n < 0:
    total = -total
print(total)
'''),
     ('From the left, always doubling', 'Từ trái sang, luôn gấp đôi', 'best', 'O(digits)',
      'Read the row from left to right. With every new lantern, all lanterns before it are worth twice as much: so double the total, and add the new 0 or 1.',
      'Đọc dãy đèn từ trái sang phải. Mỗi khi thêm một đèn, mọi đèn trước đó có giá trị gấp đôi: vậy hãy nhân đôi tổng rồi cộng thêm 0 hoặc 1 mới.', '''
n = int(input())
total = 0
for c in str(abs(n)):
    total = total * 2 + int(c)
if n < 0:
    total = -total
print(total)
'''),
     ('int with a second number', 'int với số thứ hai', 'best', 'O(digits)',
      '<code>int(text, 2)</code> reads a text as a binary number. The 2 says how many different digits this kind of number has. It understands a minus sign, too.',
      '<code>int(text, 2)</code> đọc một chuỗi như số nhị phân. Số 2 cho biết loại số này có bao nhiêu chữ số khác nhau. Nó cũng hiểu cả dấu trừ.', '''
print(int(input(), 2))
'''))

ways('g16',
     ('Halve until nothing is left', 'Chia đôi cho đến hết', 'best', 'O(log n)',
      'Bit always guesses the number in the middle. With bad luck, the bigger half is left: n // 2 numbers. Count how often you can halve until 0 is left. Even for 10¹⁸ these are only 60 guesses.',
      'Bit luôn đoán số ở giữa. Nếu không may, nửa lớn hơn còn lại: n // 2 số. Hãy đếm xem chia đôi được bao nhiêu lần cho đến khi còn 0. Ngay cả với 10¹⁸ cũng chỉ cần 60 lần đoán.', '''
n = int(input())
guesses = 0
while n > 0:
    n = n // 2
    guesses = guesses + 1
print(guesses)
'''),
     ('Count the binary digits', 'Đếm chữ số nhị phân', 'best', 'O(log n)',
      'Halving takes away one digit of the binary number. So the number of guesses is exactly the number of binary digits, and <code>bit_length()</code> knows it.',
      'Mỗi lần chia đôi bỏ đi một chữ số của số nhị phân. Vì vậy số lần đoán đúng bằng số chữ số nhị phân, và <code>bit_length()</code> biết con số đó.', '''
n = int(input())
print(n.bit_length())
'''))

ways('g17',
     ('Compare digits with a list', 'So chữ số bằng danh sách', 'ok', 'O(k)',
      'Try n + 1, n + 2, and so on. For every number, collect the digits you have already seen, and stop at the first one that comes again. Here k is how many numbers you have to try.',
      'Thử n + 1, n + 2, và cứ thế. Với mỗi số, gom những chữ số đã thấy, và dừng lại khi có chữ số lặp lại. Ở đây k là số lượng số phải thử.', '''
n = int(input())
while True:
    n = n + 1
    seen = []
    for c in str(n):
        if c in seen:
            break
        seen.append(c)
    else:
        break
print(n)
'''),
     ('Let a set find the doubles', 'Để set tìm chữ số trùng', 'best', 'O(k)',
      'A <code>set</code> keeps every character only once. If the set is as big as the text is long, then all digits are different. A minus sign stands there only once, so it changes nothing.',
      '<code>set</code> chỉ giữ mỗi ký tự một lần. Nếu số phần tử của set bằng độ dài chuỗi thì mọi chữ số đều khác nhau. Dấu trừ chỉ có một lần, nên không ảnh hưởng gì.', '''
n = int(input()) + 1
while len(set(str(n))) != len(str(n)):
    n = n + 1
print(n)
'''))

ways('g18',
     ('Sing the whole song', 'Hát cả bài hát', 'slow', 'O(n)',
      'Go through the song number by number and count the places. For place ten billion you would sing for a very long time.',
      'Đi qua bài hát từng số một và đếm vị trí. Để đến vị trí mười tỉ, bạn sẽ phải hát rất lâu.', '''
n = int(input())
place = 0
k = 0
while place < n:
    k = k + 1
    for i in range(k):
        place = place + 1
        if place == n:
            print(k)
            break
'''),
     ('Jump from group to group', 'Nhảy từ nhóm này sang nhóm khác', 'ok', 'O(√n)',
      'The number k comes k times. So take away 1, then 2, then 3, … until n lies inside the current group. For ten billion these are only about 141 000 steps.',
      'Số k xuất hiện k lần. Vậy hãy trừ đi 1, rồi 2, rồi 3, … cho đến khi n nằm trong nhóm hiện tại. Với mười tỉ thì chỉ cần khoảng 141 000 bước.', '''
n = int(input())
k = 1
while n > k:
    n = n - k
    k = k + 1
print(k)
'''),
     ('Calculate it with a square root', 'Tính bằng căn bậc hai', 'best', 'O(1)',
      'The first k groups have 1 + 2 + … + k = k × (k + 1) ÷ 2 numbers together. So k is about √(2n). The exact formula uses <code>isqrt</code>, which never makes rounding mistakes.',
      'k nhóm đầu tiên có tất cả 1 + 2 + … + k = k × (k + 1) ÷ 2 số. Vì vậy k gần bằng √(2n). Công thức chính xác dùng <code>isqrt</code>, hàm không bao giờ làm tròn sai.', '''
from math import isqrt
n = int(input())
print((isqrt(8 * n - 7) + 1) // 2)
'''))

ways('g19',
     ('Hand out the candies', 'Phát kẹo thật sự', 'ok', 'O(√n)',
      'Do exactly what Moe does. <code>i % k</code> says whose turn it is, and <code>min</code> takes care of the last gift. The gifts keep growing, so even a billion candies are gone after 45 000 gifts.',
      'Làm đúng như bác Moe. <code>i % k</code> cho biết đến lượt ai, và <code>min</code> lo phần quà cuối cùng. Phần quà cứ lớn dần, nên một tỉ viên kẹo cũng hết sau 45 000 phần.', '''
n = int(input())
k = int(input())
got = [0] * k
i = 0
while n > 0:
    gift = min(i + 1, n)
    got[i % k] = got[i % k] + gift
    n = n - gift
    i = i + 1
print(*got)
'''),
     ('Calculate the gifts of each kid', 'Tính phần quà của từng bạn', 'best', 'O(k)',
      'Find out how many complete gifts there are, using the sum 1 + 2 + … again. Kid i gets the gifts i, i + k, i + 2k, … and their sum has a formula. The rest goes to the next kid.',
      'Tìm xem có bao nhiêu phần quà đầy đủ, lại nhờ tổng 1 + 2 + … Bạn thứ i nhận các phần i, i + k, i + 2k, … và tổng của chúng có công thức. Phần còn dư thuộc về bạn tiếp theo.', '''
from math import isqrt
n = int(input())
k = int(input())
gifts = (isqrt(8 * n + 1) - 1) // 2
rest = n - gifts * (gifts + 1) // 2
rounds = gifts // k
last = gifts % k
got = []
for i in range(k):
    times = rounds
    if i < last:
        times = times + 1
    candies = times * (i + 1) + k * times * (times - 1) // 2
    if i == last:
        candies = candies + rest
    got.append(candies)
print(*got)
'''))

ways('g20',
     ('Remember every number', 'Nhớ mọi số đã gặp', 'ok', 'O(digits)',
      'Write down every number on the way. If one comes a second time, the numbers run in a circle, and 1 is never reached. <code>abs</code> takes a minus sign away at the start.',
      'Ghi lại mọi số trên đường đi. Nếu có số xuất hiện lần thứ hai thì các số chạy vòng tròn, và không bao giờ đến được 1. <code>abs</code> bỏ dấu trừ ngay từ đầu.', '''
n = int(input())
n = abs(n)
seen = []
while n != 1 and n not in seen:
    seen.append(n)
    n = sum(int(c) ** 2 for c in str(n))
if n == 1:
    print("HAPPY")
else:
    print("SAD")
'''),
     ('All big circles go through 4', 'Vòng nào cũng đi qua 4', 'best', 'O(digits)',
      'After the first steps the numbers are small, and all sad ones end up in the same circle: 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4. Only 0 stays 0 forever. So it is enough to wait for 0, 1 or 4.',
      'Sau vài bước đầu, các số đều nhỏ, và mọi số buồn đều rơi vào cùng một vòng tròn: 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4. Chỉ riêng số 0 thì mãi mãi là 0. Vì vậy chỉ cần chờ đến 0, 1 hoặc 4.', '''
n = int(input())
n = abs(n)
while n != 0 and n != 1 and n != 4:
    total = 0
    while n > 0:
        total = total + (n % 10) ** 2
        n = n // 10
    n = total
if n == 1:
    print("HAPPY")
else:
    print("SAD")
'''))

ways('g21',
     ('Mirror images with arithmetic', 'Số phản chiếu bằng phép tính', 'best', 'O(digits)',
      'A function builds the mirror image digit by digit. The number reads the same from both sides exactly if it is equal to its mirror image. There are at most 30 steps.',
      'Một hàm tạo số phản chiếu theo từng chữ số. Số đó đọc từ hai phía như nhau đúng khi nó bằng số phản chiếu của mình. Có nhiều nhất 30 bước.', '''
def mirror(x):
    m = 0
    while x > 0:
        m = m * 10 + x % 10
        x = x // 10
    return m

n = int(input())
steps = 0
while n != mirror(n) and steps < 30:
    n = n + mirror(n)
    steps = steps + 1
if n == mirror(n):
    print(steps, n)
else:
    print("NEVER")
'''),
     ('Mirror images with text', 'Số phản chiếu bằng chuỗi', 'best', 'O(digits)',
      '<code>str(n)[::-1]</code> is the number read backwards. A <code>for</code> loop with 31 rounds checks the start and the result of each of the 30 steps. If no <code>break</code> happens, the <code>else</code> of the loop prints NEVER.',
      '<code>str(n)[::-1]</code> là số đọc ngược. Vòng lặp <code>for</code> với 31 vòng kiểm tra số ban đầu và kết quả của từng bước trong 30 bước. Nếu không gặp <code>break</code>, phần <code>else</code> của vòng lặp in NEVER.', '''
n = int(input())
for steps in range(31):
    back = str(n)[::-1]
    if str(n) == back:
        print(steps, n)
        break
    n = n + int(back)
else:
    print("NEVER")
'''))

ways('g22',
     ('Try all numbers', 'Thử mọi số', 'slow', 'O(10^(s ÷ 9))',
      'Count up from 1 until the digits add up to s. For s = 20 that works, but for s = 1000 the answer has 112 digits. No computer in the world can count that far.',
      'Đếm từ 1 trở lên cho đến khi tổng các chữ số bằng s. Với s = 20 thì được, nhưng với s = 1000 đáp án có 112 chữ số. Không máy tính nào trên đời đếm được đến đó.', '''
s = int(input())
n = 1
while sum(int(c) for c in str(n)) != s:
    n = n + 1
print(n)
'''),
     ('As many nines as possible', 'Càng nhiều số 9 càng tốt', 'ok', 'O(s)',
      'Few digits make a small number, so use the biggest digit, 9, again and again. What is left goes to the front, where it hurts least.',
      'Ít chữ số thì số nhỏ, nên hãy dùng đi dùng lại chữ số lớn nhất là 9. Phần còn lại đứng ở đầu, nơi nó làm số nhỏ nhất.', '''
s = int(input())
nines = ""
while s > 9:
    nines = nines + "9"
    s = s - 9
print(str(s) + nines)
'''),
     ('Divide by 9', 'Chia cho 9', 'best', 'O(s)',
      '<code>s // 9</code> nines fit, and <code>s % 9</code> is left for the front. If nothing is left, the number starts with a 9. A digit for every 9 must be written, so it can’t be faster.',
      'Có <code>s // 9</code> số 9, và <code>s % 9</code> còn lại đứng ở đầu. Nếu không còn gì thì số bắt đầu bằng 9. Mỗi số 9 đều phải được viết ra, nên không thể nhanh hơn.', '''
s = int(input())
first = s % 9
if first > 0:
    print(first, end="")
print("9" * (s // 9))
'''))

ways('g23',
     ('Four digits in a list', 'Bốn chữ số trong danh sách', 'best', 'O(7)',
      'Take the four digits apart with <code>//</code> and <code>%</code>, sort them, and build both numbers. A missing digit is automatically 0. It never takes more than 7 steps.',
      'Tách bốn chữ số bằng <code>//</code> và <code>%</code>, sắp xếp chúng, rồi tạo hai số. Chữ số thiếu tự động là 0. Không bao giờ cần quá 7 bước.', '''
n = int(input())
steps = 0
while n != 6174:
    d = [n // 1000, n // 100 % 10, n // 10 % 10, n % 10]
    d.sort()
    small = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3]
    big = d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0]
    n = big - small
    steps = steps + 1
print(steps)
'''),
     ('Sort the characters', 'Sắp xếp các ký tự', 'best', 'O(7)',
      '<code>zfill(4)</code> fills up with zeros at the front, <code>sorted</code> sorts the characters, and <code>"".join</code> makes a text out of them again. Read backwards, it is the big number.',
      '<code>zfill(4)</code> thêm số 0 vào đầu cho đủ bốn chữ số, <code>sorted</code> sắp xếp các ký tự, và <code>"".join</code> ghép chúng lại thành chuỗi. Đọc ngược chuỗi đó thì được số lớn.', '''
n = int(input())
steps = 0
while n != 6174:
    up = "".join(sorted(str(n).zfill(4)))
    n = int(up[::-1]) - int(up)
    steps = steps + 1
print(steps)
'''))

ways('g24',
     ('Page by page', 'Từng trang một', 'slow', 'O(n)',
      'Add up the length of every page number. For a normal book that is fine, but not for a billion pages.',
      'Cộng độ dài của từng số trang. Với một cuốn sách bình thường thì được, nhưng với một tỉ trang thì không.', '''
n = int(input())
total = 0
for page in range(1, n + 1):
    total = total + len(str(page))
print(total)
'''),
     ('Pages with 1 digit, with 2 digits, …', 'Trang có 1 chữ số, 2 chữ số, …', 'best', 'O(digits)',
      'All pages from 10 to 99 have 2 digits, all from 100 to 999 have 3. So handle a whole group in one step: the number of its pages times the number of digits.',
      'Mọi trang từ 10 đến 99 có 2 chữ số, từ 100 đến 999 có 3. Vì vậy mỗi bước xử lý cả một nhóm: số trang của nhóm nhân với số chữ số.', '''
n = int(input())
total = 0
digits = 1
start = 1
while start <= n:
    end = min(n, start * 10 - 1)
    total = total + (end - start + 1) * digits
    digits = digits + 1
    start = start * 10
print(total)
'''),
     ('Count every place', 'Đếm theo từng hàng', 'best', 'O(digits)',
      'All n pages have a ones digit. All pages from 10 on have a tens digit, too: n − 9 of them. All from 100 on have a hundreds digit, and so on. Add up these counts.',
      'Cả n trang đều có chữ số hàng đơn vị. Mọi trang từ 10 trở đi có thêm chữ số hàng chục: n − 9 trang. Mọi trang từ 100 trở đi có chữ số hàng trăm, và cứ thế. Cộng các số lượng này lại.', '''
n = int(input())
total = 0
start = 1
while start <= n:
    total = total + n - start + 1
    start = start * 10
print(total)
'''))

ways('g25',
     ('Try every digit', 'Thử từng chữ số', 'ok', 'O(digits²)',
      'Leave out the first digit, then the second, and so on. Python builds a new text each time, and <code>max</code> finds the biggest number. With a negative number, every number that is left gets its minus sign back first.',
      'Bỏ chữ số thứ nhất, rồi chữ số thứ hai, và cứ thế. Mỗi lần Python tạo một chuỗi mới, và <code>max</code> tìm số lớn nhất. Với số âm, mỗi số còn lại được trả lại dấu trừ trước.', '''
n = int(input())
s = str(abs(n))
sign = 1
if n < 0:
    sign = -1
print(max(sign * int(s[:i] + s[i + 1:]) for i in range(len(s))))
'''),
     ('The first digit before a bigger one', 'Chữ số đầu tiên đứng trước chữ số lớn hơn', 'best', 'O(digits)',
      'It pays to remove a digit if a bigger one moves up to its place. The first such digit from the left helps most. If the digits only get smaller, remove the last one. For a negative number it is the other way round: the first digit before a <b>smaller</b> one must go.',
      'Nên bỏ một chữ số nếu chữ số lớn hơn dồn lên chỗ của nó. Chữ số đầu tiên như vậy tính từ bên trái có lợi nhất. Nếu các chữ số chỉ nhỏ dần thì bỏ chữ số cuối cùng. Với số âm thì ngược lại: phải bỏ chữ số đầu tiên đứng trước một chữ số <b>nhỏ hơn</b>.', '''
n = int(input())
s = str(abs(n))
i = 0
if n > 0:
    while i < len(s) - 1 and s[i] >= s[i + 1]:
        i = i + 1
    print(int(s[:i] + s[i + 1:]))
else:
    while i < len(s) - 1 and s[i] <= s[i + 1]:
        i = i + 1
    print(-int(s[:i] + s[i + 1:]))
'''))

ways('g26',
     ('Walk along the ribbon', 'Đi dọc dải ruy băng', 'slow', 'O(n)',
      'Go from number to number and take away its digits, until the place lies inside the current number. For place 10¹⁸ that would take many years.',
      'Đi từ số này sang số khác và trừ đi số chữ số của nó, cho đến khi vị trí nằm trong số hiện tại. Với vị trí 10¹⁸ thì phải mất nhiều năm.', '''
n = int(input())
number = 1
while n > len(str(number)):
    n = n - len(str(number))
    number = number + 1
print(str(number)[n - 1])
'''),
     ('Jump over whole groups', 'Nhảy qua cả nhóm', 'best', 'O(digits)',
      'There are 9 numbers with 1 digit, 90 with 2 digits, 900 with 3. Jump over whole groups first. Then a division finds the right number, and the remainder finds the right digit in it.',
      'Có 9 số có 1 chữ số, 90 số có 2 chữ số, 900 số có 3 chữ số. Trước hết hãy nhảy qua cả nhóm. Sau đó một phép chia tìm đúng số cần tìm, và số dư tìm đúng chữ số trong đó.', '''
n = int(input())
d = 1
start = 1
while n > 9 * start * d:
    n = n - 9 * start * d
    d = d + 1
    start = start * 10
number = start + (n - 1) // d
print(str(number)[(n - 1) % d])
'''))
