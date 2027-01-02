# Tiếng Việt cho Thế giới 8, Núi Lửa Nguyên Tố (màn h14-h26). Xem vi() trong core.py.
from math import gcd, isqrt
from core import vi, plus, seq, chain, par
from p_h import divisors, is_prime, factors


@vi('h14', 'Dãy số trên đá', 'dãy số Fibonacci',
    story='Trên những tảng đá dung nham có khắc các số: 1, 2, 3, 5, 8, 13, 21, … Mỗi số là tổng của hai số đứng trước nó. Con người đã biết những số này từ 800 năm nay: đó là các số Fibonacci.',
    task='Đọc <var>n</var>. Nếu <var>n</var> là một trong các số này, in ra vị trí của nó trong dãy, đếm từ 1. Nếu không, in <b>NO</b>.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên hoặc NO.', lim='−10¹⁸ ≤ n ≤ 10¹⁸',
    hints=['Hãy tạo dãy số từng bước một, nhưng đừng đi mãi: ngay khi một số bằng hoặc lớn hơn <var>n</var> là bạn biết câu trả lời.',
           ('Chỉ cần hai biến: một số và số tiếp theo của nó.',)],
    notes=['hòn đá đầu tiên', 'hòn đá thứ hai', 'số đầu tiên bị thiếu', 'hòn đá thứ sáu', 'chỉ trượt một chút', 'ở rất xa trong dãy', 'số lớn nhất',
           'trước hòn đá đầu tiên', 'một số âm', 'trừ một'])
def _(n):
    if n < 1:
        return 'NO', f'Dãy số bắt đầu bằng 1 và chỉ tăng lên, nên {n} không bao giờ có trong dãy.'
    xs = [1, 2]
    while xs[-1] < n:
        xs.append(xs[-1] + xs[-2])
    if n in xs:
        k = xs.index(n) + 1
        return k, f'Dãy số là {seq(xs[:k], 7)}, và {n} ở vị trí {k}.' if k > 1 else 'Dãy số bắt đầu bằng 1.'
    return 'NO', f'Dãy số là {seq(xs[:-1], 6)}, {xs[-1]}, … Nó nhảy qua số {n}.'


@vi('h15', 'Những con số phát sáng', 'số nguyên tố trong một khoảng',
    story='Vách của một cái hang tối ghi đầy các số, từ <var>a</var> đến <var>b</var>. Bỗng nhiên có những số phát sáng: các số nguyên tố!',
    task='Đọc <var>a</var> và <var>b</var>. In ra từ <var>a</var> đến <var>b</var> có bao nhiêu số nguyên tố.',
    inp='Hai dòng: <var>a</var>, rồi đến <var>b</var>.', out='Một số nguyên.', lim='−20 000 ≤ a ≤ b ≤ 20 000',
    hints=['Bạn đã biết cách kiểm tra một số, từ màn Máy dò số nguyên tố. Bây giờ hãy đặt phần kiểm tra này vào một vòng lặp đi qua mọi số từ <var>a</var> đến <var>b</var>.',
           ('Chương trình có hai vòng lặp sẽ dễ đọc hơn nếu phần kiểm tra có tên riêng: một <b>hàm</b>.',)],
    notes=['số 1 không phát sáng', 'chỉ có số nguyên tố nhỏ nhất', 'những số đầu tiên', 'chỉ một số trong đó', 'cả hai đầu đều phát sáng', 'ở cuối vách hang', 'cả vách hang',
           'ở hai phía số 0', 'số âm không bao giờ phát sáng', 'số 0 không phát sáng', 'cả hai vách hang'])
def _(a, b):
    ps = [x for x in range(a, b + 1) if is_prime(x)]
    if not ps:
        return 0, f'Từ {a} đến {b} không có số nào là số nguyên tố.' if a < b else f'{a} không phải số nguyên tố.'
    return len(ps), f'{len(ps)} số nguyên tố: {seq(ps)}.'


@vi('h16', 'Hai số bạn bè', 'hai tổng ước số',
    story='“Chúng tớ là bạn!”, 220 và 284 nói. Nếu cộng tất cả các ước của 220 nhỏ hơn 220, bạn được 284. Và nếu làm như vậy với 284, bạn được 220!',
    task='Đọc hai số khác nhau <var>a</var> và <var>b</var>. In <b>YES</b> nếu chúng là bạn theo cách này, hoặc <b>NO</b> nếu không.',
    inp='Hai dòng: <var>a</var>, rồi đến <var>b</var>.', out='YES hoặc NO.', lim='1 ≤ a, b ≤ 10⁵, a ≠ b',
    hints=['Bạn cần tính tổng các ước nhỏ hơn hai lần, như trong màn Dung nham hoàn hảo. Một hàm giúp bạn khỏi phải viết vòng lặp hai lần.',
           ('Cả hai chiều đều phải đúng: từ a đến b, và từ b đến a.',)],
    notes=['cùng đôi bạn đó, đổi thứ tự', 'do một cậu bé 16 tuổi tìm ra', 'chỉ có 12 thích 16', 'lại chỉ có một bên', 'những số rất nhỏ', 'hoàn hảo, nhưng không phải bạn', 'đôi bạn lớn', 'một số nguyên tố'])
def _(a, b):
    x, y = sum(divisors(a)[:-1]), sum(divisors(b)[:-1])
    text = f'Các ước nhỏ hơn {a} của {a} có tổng là {x}, của {b} có tổng là {y}.'
    if x == b and y == a:
        return 'YES', f'{text} Mỗi tổng đúng bằng số kia, nên chúng là bạn.'
    if x == b or y == a:
        return 'NO', f'{text} Chỉ có một trong hai tổng khớp, như vậy là chưa đủ.'
    return 'NO', f'{text} Như vậy là không khớp.'


@vi('h17', 'Núi lửa song sinh', 'tìm cho đến khi thấy',
    story='Hai ngọn núi lửa đứng sát nhau như hai anh em sinh đôi. Số nguyên tố cũng có cặp sinh đôi: 11 và 13, hoặc 17 và 19. Chúng chỉ hơn kém nhau 2.',
    task='Đọc <var>n</var>. In ra cặp số nguyên tố sinh đôi tiếp theo, trong đó cả hai số đều lớn hơn <var>n</var>.',
    inp='Một số nguyên <var>n</var>.', out='Hai số nguyên.', lim='−1000 ≤ n ≤ 10⁶',
    hints=['Bắt đầu với <code>p = n + 1</code>, và đi tiếp chừng nào <var>p</var> và <var>p</var> + 2 chưa cùng là số nguyên tố. Số âm, 0 và 1 không bao giờ là số nguyên tố.',
           ('Có một hàm để kiểm tra thì phần tìm kiếm rất ngắn.',)],
    notes=['cặp sinh đôi đầu tiên', 'chúng đến ngay sau nó', 'chính số 3 thì không tính', 'sau số một trăm', 'phải chờ khá lâu', 'lần tìm lâu nhất', 'sau một triệu',
           'bắt đầu từ số 0', 'bắt đầu từ số âm', 'bắt đầu rất xa dưới 0'])
def _(n):
    p = n + 1
    while not (is_prime(p) and is_prime(p + 2)):
        p += 1
    near = [x for x in range(n + 1, p) if is_prime(x)]
    text = f'{p} và {p + 2} đều là số nguyên tố, và chúng hơn kém nhau 2.'
    if near:
        text += f' {near[-1]} cũng là số nguyên tố, nhưng {near[-1] + 2} thì không.'
    return (p, p + 2), text


@vi('h18', 'Số siêu nguyên tố', 'kiểm tra ở từng bước',
    story='Ember tìm được một viên kim cương vẫn là kim cương ngay cả khi vỡ mất một mảnh ở bên phải. Rồi lại một mảnh nữa, và một mảnh nữa!',
    task='Một số nguyên tố là <b>số siêu nguyên tố</b> nếu bạn bỏ dần từng chữ số cuối cùng mà mọi số nhận được đều là số nguyên tố, cho đến khi còn một chữ số: 7331, 733, 73, 7. '
         'Đọc <var>n</var>. In <b>YES</b> nếu nó là số siêu nguyên tố, hoặc <b>NO</b> nếu không.',
    inp='Một số nguyên <var>n</var>.', out='YES hoặc NO.', lim='−10⁸ ≤ n ≤ 10⁸',
    hints=['17 là số nguyên tố, nhưng 1 thì không. Vậy 17 không phải số siêu nguyên tố.',
           '<code>n // 10</code> bỏ chữ số cuối cùng. Hãy kiểm tra số đó ở từng bước, cho đến khi nó bằng 0. Nhưng nếu <var>n</var> bằng 0 hoặc âm thì vòng lặp không chạy lần nào, mà đáp án vẫn phải là NO! Vì vậy <code>ok</code> bắt đầu bằng <code>n &gt; 0</code>, không phải bằng <code>True</code>.',
           ('Chỉ một số không đạt là đủ để in NO.',)],
    notes=['một chữ số là đủ', 'số 1 không phải số nguyên tố', 'một chữ số, nhưng không phải số nguyên tố', 'ba chữ số', 'chỉ có số 2 là số nguyên tố', 'chỉ sai ở chữ số đầu tiên', 'số siêu nguyên tố lớn nhất',
           'chưa phải số lớn nhất', 'một số nguyên tố bị vỡ', 'số 0 không phải số nguyên tố', 'một số âm', 'số siêu nguyên tố có dấu trừ'])
def _(n):
    xs = [n]
    while xs[-1] > 9:
        xs.append(xs[-1] // 10)
    bad = [x for x in xs if not is_prime(x)]
    if not bad:
        return 'YES', f'{", ".join(map(str, xs))}: tất cả đều là số nguyên tố.' if n > 9 else f'{n} là số nguyên tố, và nó chỉ có một chữ số.'
    x = bad[0]
    why = 'số nguyên tố phải lớn hơn 1' if x < 2 else f'{x} = {factors(x)[0]} × {x // factors(x)[0]}'
    return 'NO', (f'{n} là số nguyên tố, nhưng {x} thì không: {why}.' if x != n else f'Ngay cả {x} cũng không phải số nguyên tố: {why}.')


@vi('h19', 'Câu đố của Goldbach', 'tổng của hai số nguyên tố',
    story='Gần 300 năm trước, Christian Goldbach viết trong một lá thư: mọi số chẵn lớn hơn 2 đều là tổng của hai số nguyên tố. Chưa ai từng tìm thấy chỗ sai, nhưng cũng chưa ai chứng minh được!',
    task='Đọc một số chẵn <var>n</var>. In ra hai số nguyên tố có tổng bằng <var>n</var>. Nếu có nhiều cặp, in cặp có số thứ nhất nhỏ nhất.',
    inp='Một số nguyên chẵn <var>n</var>.', out='Hai số nguyên, số nhỏ hơn đứng trước.', lim='4 ≤ n ≤ 10⁹, n là số chẵn',
    hints=['Nếu số thứ nhất là <var>p</var> thì số thứ hai phải là <var>n</var> − <var>p</var>. Vậy bạn chỉ cần đi tìm <var>p</var>.',
           ('Thử <var>p</var> = 2, 3, 4, … cho đến khi cả hai số đều là số nguyên tố.',)],
    notes=['hai lần cùng một số nguyên tố', 'số tám', 'số thứ nhất khá lớn', 'một trăm', 'số khó nhất dưới một triệu', 'một số khó khác', 'một tỉ'])
def _(n):
    p = 2
    while not (is_prime(p) and is_prime(n - p)):
        p += 1
    text = f'{p} và {n - p} là hai số nguyên tố, và {p} + {n - p} = {n}.'
    if p > 2:
        q = p - 1
        while not is_prime(q):
            q -= 1
        text += f' Số nguyên tố nhỏ hơn thì không được: ví dụ {n} − {q} = {n - q} không phải số nguyên tố.' if n - q > 1 else f' Với số 2 thì không được: {n} − 2 = {n - 2} không phải số nguyên tố.'
    return (p, n - p), text


@vi('h20', 'Toàn số 1', 'làm việc với số dư',
    story='Ember rất thích chữ số 1 và khắc 1, 11, 111, 1111, … lên vách đá. “Một ngày nào đó sẽ có số chia hết cho tôi!”, số <var>n</var> nói. Có đúng thế không?',
    task='Đọc <var>n</var>. In ra số nhỏ nhất trong các số này chia hết cho <var>n</var> có bao nhiêu chữ số 1. Nếu không có số nào như vậy, in <b>NEVER</b>.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên hoặc NEVER.', lim='1 ≤ n ≤ 10⁵',
    hints=['111 = 3 × 37, nên đáp án cho 3 là 3. Còn 111111 = 7 × 15873, nên đáp án cho 7 là 6.',
           'Khi nào thì không bao giờ được? Tất cả các số này đều tận cùng là 1. Vì vậy chúng không chia hết cho 2, cũng không chia hết cho 5.',
           'Các số này trở nên quá dài. Nhưng bạn chỉ cần <b>số dư</b>: từ số dư <var>r</var> của một số, số dư của số tiếp theo là <code>(r * 10 + 1) % n</code>.',
           ('Viết bằng code:',)],
    notes=['chỉ một số 1 là đủ', 'không bao giờ là số chẵn', 'không bao giờ tận cùng là 5', 'hai chữ số 1', 'chín chữ số 1', 'năm chữ số 1', 'bốn mươi lăm chữ số 1', 'số lớn nhất', 'gần một trăm nghìn chữ số 1'])
def _(n):
    if n % 2 == 0 or n % 5 == 0:
        return 'NEVER', f'Tất cả các số này đều tận cùng là 1. Nhưng số chia hết cho {n} thì tận cùng là ' + ('0.' if n % 10 == 0 else 'một chữ số chẵn.' if n % 2 == 0 else '0 hoặc 5.')
    r, rs = 1 % n, [1 % n]
    while r:
        r = (r * 10 + 1) % n
        rs.append(r)
    c = len(rs)
    if n == 1:
        return 1, 'Số nào cũng chia hết cho 1, nên chỉ một số 1 là đủ.'
    if c <= 18:
        return c, f'{"1" * c} = {n} × {int("1" * c) // n}, và không có số nào ngắn hơn.'
    return c, f'Số dư của 1, 11, 111, … là {chain(rs, ", ", 6)}. Số dư thứ {c} là số 0 đầu tiên.'


@vi('h21', 'Những mặt pha lê', 'số đầu tiên thỏa mãn',
    story='Trong lòng núi lửa mọc lên những viên pha lê mang số. Mỗi ước của số đó là một mặt sáng lấp lánh. Viên pha lê 12 có 6 mặt: 1, 2, 3, 4, 6 và 12.',
    task='Đọc <var>k</var>. In ra số nhỏ nhất mà viên pha lê của nó có ít nhất <var>k</var> mặt.',
    inp='Một số nguyên <var>k</var>.', out='Một số nguyên.', lim='1 ≤ k ≤ 64',
    hints=['Đi qua các số 1, 2, 3, … và đếm ước của từng số. Dừng lại ở số đầu tiên có đủ.',
           ('Đếm ước theo cặp, như trong màn Rồng diễu hành. Thử mọi số đến <var>n</var> thì ở đây quá lâu.',)],
    notes=['một mặt', 'hai mặt', 'bình phương của một số nguyên tố', 'tám mặt đến trước bảy mặt', 'mười mặt', 'hai mươi mặt', 'nhiều hơn ba mươi hai', 'viên pha lê đẹp nhất'])
def _(k):
    n = 1
    while len(divisors(n)) < k:
        n += 1
    d = divisors(n)
    if n == 1:
        return 1, 'Viên pha lê 1 có một mặt, và không có số nào nhỏ hơn.'
    return n, f'{n} có {len(d)} ước: {seq(d)}. Không số nào nhỏ hơn có từ {k} ước trở lên.'


@vi('h22', 'Hình vuông ẩn giấu', 'hình vuông lớn nhất bên trong',
    story='Trong mỗi số đều ẩn giấu một hình vuông. Trong 72 thì nó khá lớn: 72 = 6 × 6 × 2. Biết được nó, bạn còn rút gọn được cả căn bậc hai: √72 = 6 × √2.',
    task='Đọc <var>n</var>. Viết nó thành <var>a</var> × <var>a</var> × <var>b</var> với <var>a</var> lớn nhất có thể. In ra <var>a</var> và <var>b</var>.',
    inp='Một số nguyên <var>n</var>.', out='Hai số nguyên: <var>a</var> và <var>b</var>.', lim='1 ≤ n ≤ 10¹⁰',
    hints=['48 = 2 × 2 × 12, nhưng cũng có 48 = 4 × 4 × 3. Số <var>a</var> lớn hơn sẽ thắng, nên đáp án là 4 và 3.',
           ('Thử mọi số <var>a</var> thỏa mãn <code>a * a &lt;= n</code>, và nhớ số cuối cùng mà <var>n</var> chia hết cho bình phương của nó.',)],
    notes=['số nhỏ nhất', 'chỉ hình vuông 1 là vừa', 'hai hình vuông đều vừa, một hình lớn hơn', 'một hình vuông nhỏ', 'một số tròn trăm', 'ba số nguyên tố khác nhau', 'bình phương của một nghìn', 'một số nguyên tố khổng lồ',
           'một hình vuông khổng lồ'])
def _(n):
    a = max(x for x in range(1, isqrt(n) + 1) if n % (x * x) == 0)
    b = n // (a * a)
    if a == 1:
        return (1, b), f'{n} không chia hết cho hình vuông nào lớn hơn 1, nên {n} = 1 × 1 × {n}.' if n > 1 else '1 = 1 × 1 × 1.'
    small = [x for x in range(2, a) if n % (x * x) == 0]
    return (a, b), f'{n} = {a} × {a} × {b}, và {n} không chia hết cho hình vuông nào lớn hơn.' + (f' Nó cũng chia hết cho bình phương của {small[-1]}, nhưng {small[-1]} nhỏ hơn {a}.' if small else '')


@vi('h23', 'Những số xa lạ', 'không có gì chung',
    story='Hai số là xa lạ với nhau nếu chúng chỉ có ước chung là 1. 8 và 9 là hai số xa lạ. 6 và 9 thì không: chúng có chung ước 3.',
    task='Đọc <var>n</var>. In ra từ 1 đến <var>n</var> có bao nhiêu số xa lạ với <var>n</var>.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='1 ≤ n ≤ 10¹⁰',
    hints=['Với 10 thì đó là 1, 3, 7 và 9. Nếu <var>n</var> nhỏ, bạn có thể kiểm tra từng số bằng mẹo của Ơ-clít trong màn Gạch vuông. Nhưng mười tỉ lần kiểm tra thì quá nhiều!',
           'Hãy nghĩ ngược lại: số nào <b>không</b> xa lạ với 10? Mọi số chẵn và mọi bội của 5, vì 2 và 5 là các thừa số nguyên tố của 10.',
           'Vậy bỏ đi một nửa: còn 5 số. Rồi bỏ đi một phần năm của phần còn lại: còn 4 số. Nói chung, với mỗi thừa số nguyên tố <var>p</var>: <code>count = count - count // p</code>.',
           ('Tìm các thừa số nguyên tố như trong màn Mảnh vỡ nguyên tố, nhưng mỗi thừa số chỉ dùng một lần.',)],
    notes=['một với một', 'số chẵn đầu tiên', 'bình phương của 3', 'hai số nguyên tố, mỗi số hai lần', 'ba thừa số nguyên tố', 'một số nguyên tố khổng lồ', 'mười thừa số nguyên tố', 'mười tỉ'])
def _(n):
    ps = sorted(set(factors(n)))
    c, way = n, [n]
    for p in ps:
        c -= c // p
        way.append(c)
    if n == 1:
        return 1, 'Ước chung của 1 và 1 chỉ có 1, nên số 1 xa lạ với chính nó.'
    if ps == [n]:
        return c, f'{n} là số nguyên tố, nên cả {n - 1} số nhỏ hơn đều xa lạ với nó.' if n > 2 else 'Chỉ có số 1 xa lạ với 2.'
    if n <= 60:
        return c, f'Các số xa lạ với {n} là {seq([x for x in range(1, n + 1) if gcd(x, n) == 1])}: {c} số.'
    return c, f'{n} chia hết cho các số nguyên tố {seq(ps)}. Lần lượt bỏ đi các bội của từng số: {chain(way, " → ", 5)}.' if len(ps) > 1 else f'{n} chỉ chia hết cho số nguyên tố {ps[0]}, nên bỏ đi các bội của nó: {n} − {n // ps[0]} = {c}.'


@vi('h24', 'Ngọn lửa khổng lồ', 'lũy thừa nhanh',
    story='Ember tập phun lửa. Lúc đầu ngọn lửa dài 1 mét, và mỗi hơi thở lại làm nó dài gấp <var>a</var> lần. Sau <var>b</var> hơi thở, nó vươn xa hơn cả các vì sao! (Nếu <var>a</var> âm thì mỗi hơi thở, ngọn lửa lại đổi sang phía đối diện.)',
    task='Độ dài là <var>a</var> × <var>a</var> × … × <var>a</var>, với <var>b</var> thừa số (và chỉ là 1 nếu <var>b</var> bằng 0). Đọc <var>a</var>, <var>b</var> và <var>m</var>. '
         'In ra số dư khi chia số khổng lồ này cho <var>m</var>. '
         'Trong Python, số dư ở đây không bao giờ âm: <code>-8 % 5</code> bằng 2.',
    inp='Ba dòng: <var>a</var>, <var>b</var>, <var>m</var>.', out='Một số nguyên.', lim='−10⁹ ≤ a ≤ 10⁹, 0 ≤ b ≤ 10¹⁸, 1 ≤ m ≤ 10⁹',
    hints=['Lấy số dư sau mỗi phép nhân: kết quả vẫn đúng, còn các số thì luôn nhỏ. Nhưng <var>b</var> phép nhân vẫn là quá nhiều.',
           'Bình phương sẽ giúp bạn! 3¹⁶ chỉ cần 4 bước: 3 → 3² → 3⁴ → 3⁸ → 3¹⁶. Vậy bạn có thể chia đôi <var>b</var> nếu bình phương <var>a</var>.',
           ('Nếu <var>b</var> lẻ thì thừa ra một thừa số: hãy nhân nó vào kết quả trước.',)],
    notes=['không có hơi thở nào', 'số nào cũng chia hết cho 1', 'một hơi thở', 'không có ngọn lửa', 'một số 1 và chín số 0', 'nhiều hơi thở đến mức không ai đếm nổi', 'chỗ nào cũng là số khổng lồ',
           'một số âm', 'số âm, nhưng số thừa số là số chẵn', 'không dư gì', 'số âm, nhưng không có hơi thở nào',
           'trừ một, hết lần này đến lần khác', 'số khổng lồ và âm'])
def _(a, b, m):
    r = pow(a, b, m)
    if m == 1:
        return 0, 'Chia cho 1 thì số dư luôn là 0.'
    if b == 0:
        return r, f'Không có thừa số nào thì số đó là 1, và 1 % {m} = {r}.'
    if b == 1:
        return r, f'Một thừa số thì chỉ là {a}, và {a} % {m} = {r}.'
    if abs(a) < 2 or b < 60 and abs(a) ** b < 10 ** 18:
        x = a ** (b if abs(a) > 1 else 2 - b % 2)  # 0, 1 and −1: only odd or even matters
        return r, f'{" × ".join([str(a)] + [par(a)] * (b - 1)) if b <= 5 else f"{a} × {par(a)} × … × {par(a)}, với {b} thừa số,"} {"=" if b <= 5 else "là"} {x}, và {x} % {m} = {r}.'
    return r, f'Không ai viết nổi một số gồm {b} thừa số {a}. Nhưng nhờ bình phương, chỉ cần {b.bit_length()} vòng lặp, và số dư là {r}.'


@vi('h25', 'Cầu thang đá', 'tổng các số liên tiếp',
    story='Ember xếp những chiếc cầu thang bằng đá. Mỗi hàng nhiều hơn hàng trước đúng 1 hòn, ví dụ 4 + 5 + 6 = 15 hòn đá.',
    task='Đọc <var>n</var>. In ra có bao nhiêu cách viết <var>n</var> thành tổng của <b>ít nhất hai</b> số liên tiếp. Mọi số đều ít nhất là 1.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='1 ≤ n ≤ 10¹⁰',
    hints=['Với 15 có 3 cách: 7 + 8, 4 + 5 + 6 và 1 + 2 + 3 + 4 + 5. Với 8 thì không có cách nào.',
           'Hãy nghĩ về số hàng <var>k</var>. Nếu hàng đầu có <var>x</var> hòn thì các hàng sau có <var>x</var> + 1, <var>x</var> + 2, … Vậy tổng là <var>k</var> × <var>x</var> cộng với 1 + 2 + … + (<var>k</var> − 1).',
           ('Bớt đi 1, rồi 2, rồi 3, … Phần còn lại phải chia hết cho <var>k</var> và lớn hơn 0.',)],
    notes=['một hòn đá không phải cầu thang', 'hai hòn đá', 'chiếc cầu thang nhỏ nhất', 'hai cách', 'năm cách', 'một nghìn hòn đá', 'lũy thừa của 2 thì không bao giờ được', 'rất nhiều cách', 'mười tỉ hòn đá'])
def _(n):
    ways, k, r = [], 2, n - 1
    while r > 0:
        if r % k == 0:
            ways.append((r // k, k))
        r -= k
        k += 1
    if not ways:
        return 0, f'{n} hòn đá không đủ để xếp cầu thang.' if n < 3 else f'Không có chiếc cầu thang nào gồm đúng {n} hòn đá: 2 hàng không được, 3 hàng không được, nhiều hơn cũng không.'
    show = [' + '.join(str(x + i) for i in range(k)) if k <= 5 else f'{x} + {x + 1} + … + {x + k - 1}' for x, k in ways[:4]]
    return len(ways), f'{n} = {" = ".join(show)}{" và cứ thế" if len(ways) > 4 else ""}: {len(ways)} cách.'


@vi('h26', 'Mật mã nguyên tố', 'trùm · số nguyên tố với số mũ',
    story='Màn trùm! Một cánh cửa sắt chặn lối ra khỏi núi lửa, trên đó một con số lớn phát sáng. Chỉ mật mã nguyên tố của nó mới mở được cửa.',
    task='Đọc <var>n</var>. Tách nó thành các số nguyên tố, từ nhỏ đến lớn, và in chúng với <b> * </b> ở giữa. Số nguyên tố xuất hiện nhiều lần thì chỉ viết một lần, '
         'kèm theo <b>^</b> và số lần: 360 = 2 × 2 × 2 × 3 × 3 × 5 thành <code>2^3 * 3^2 * 5</code>.',
    inp='Một số nguyên <var>n</var>.', out='Mật mã nguyên tố, trước và sau mỗi dấu * có một dấu cách.', lim='2 ≤ n ≤ 10¹¹',
    hints=['Hãy bắt đầu từ màn Mảnh vỡ nguyên tố. Nhưng thay vì in ngay một số nguyên tố, hãy đếm xem chia được cho nó bao nhiêu lần.',
           'Gom các phần của mật mã vào một danh sách các chuỗi. Cuối cùng, <code>" * ".join(parts)</code> ghép chúng lại mà không thừa dấu * nào.',
           ('Số mũ 1 thì không viết. Và đừng quên phần còn lại ở cuối!',)],
    notes=['số nhỏ nhất', 'chỉ một lũy thừa', 'không có số mũ nào', 'mười lần số 2', 'lũy thừa ở cuối', 'số nguyên tố lớn hơn xuất hiện hai lần', 'bình phương của một số nguyên tố lớn', 'một số nguyên tố khổng lồ', 'một trăm tỉ'])
def _(n):
    f = factors(n)
    ps = sorted(set(f))
    code = ' * '.join(f'{p}^{f.count(p)}' if f.count(p) > 1 else str(p) for p in ps)
    if len(f) == 1:
        return code, f'{n} là số nguyên tố, nên nó chính là mật mã của mình.'
    many = [p for p in ps if f.count(p) > 1]
    text = f'{n} = {" × ".join(map(str, f[:9]))}{" × …" if len(f) > 9 else ""}.'
    if not many:
        return code, f'{text} Số nguyên tố nào cũng chỉ xuất hiện một lần.'
    return code, text + ' ' + ', '.join(f'{"Số" if i == 0 else "số"} {p} xuất hiện {f.count(p)} lần' for i, p in enumerate(many)) + '.'
