# Tiếng Việt cho Thế giới 8, Núi Lửa Nguyên Tố (màn h1-h13). Xem vi() trong core.py.
from math import gcd, isqrt
from core import vi, plus, seq
from p_h import divisors, is_prime, factors


@vi('h1', 'Xếp đá thành hàng', 'ước số',
    story='Chào mừng bạn đến Núi Lửa Nguyên Tố! Trước cửa hang có <var>n</var> hòn đá phát sáng. Chú rồng nhỏ Ember muốn xếp chúng thành các hàng bằng nhau, không thừa hòn nào.',
    task='Có thể xếp thành bao nhiêu hàng? Đọc <var>n</var>. In ra mọi số mà <var>n</var> chia hết cho nó, từ nhỏ đến lớn.',
    inp='Một số nguyên <var>n</var>.', out='Các số, mỗi số trên một dòng.', lim='1 ≤ n ≤ 10⁵',
    hints=['12 hòn đá có thể xếp thành 1, 2, 3, 4, 6 hoặc 12 hàng. 5 hàng thì không được, vì <code>12 % 5</code> bằng 2: thừa hai hòn.',
           ('Hãy thử mọi số từ 1 đến <var>n</var>. Đừng quên chính số <var>n</var>!',)],
    notes=['một hòn đá', 'hai hòn đá', 'xếp thành hình vuông cũng được', 'chỉ một hàng hoặc từng hòn riêng lẻ', 'một trăm hòn đá', 'rất nhiều cách', 'một số lớn chỉ có hai ước', 'số lớn nhất'])
def _(n):
    d = divisors(n)
    if n == 1:
        return d, 'Một hòn đá là một hàng, chỉ có thế thôi.'
    if len(d) == 2:
        return d, f'{n} chỉ chia hết cho 1 và {n}. Số như vậy gọi là số nguyên tố.'
    return d, f'{n} chia hết cho {len(d)} số: {seq(d)}.'


@vi('h2', 'Dung nham hoàn hảo', 'cộng các ước số',
    story='Mỗi số sôi sùng sục trong một nồi dung nham riêng. Ember thả vào đó mọi số nhỏ hơn là ước của nó. Nếu chúng có tổng đúng bằng chính số đó, dung nham phát sáng màu vàng: đó là số hoàn hảo!',
    task='Đọc <var>n</var>. Cộng tất cả các ước <b>nhỏ hơn</b> <var>n</var>. In <b>PERFECT</b> nếu tổng bằng <var>n</var>, <b>RICH</b> nếu tổng lớn hơn, hoặc <b>POOR</b> nếu tổng nhỏ hơn.',
    inp='Một số nguyên <var>n</var>.', out='PERFECT, RICH hoặc POOR.', lim='1 ≤ n ≤ 10⁵',
    hints=['Các ước của 6 nhỏ hơn 6 là 1, 2 và 3. 1 + 2 + 3 = 6, nên 6 là số hoàn hảo.',
           ('Cộng các ước trong một vòng lặp, như trong màn Xếp đá thành hàng. Lần này chính số <var>n</var> không được tính.',)],
    notes=['không có ước nào nhỏ hơn', 'chỉ có ước là 1', 'số tiếp theo phát sáng màu vàng', 'chỉ thiếu đúng 1', 'số lẻ đầu tiên thuộc loại RICH', 'được biết đến hơn 2000 năm nay', 'ngay bên cạnh nó', 'số lớn nhất'])
def _(n):
    d = divisors(n)[:-1]
    s = sum(d)
    if n == 1:
        return 'POOR', 'Số 1 không có ước nào nhỏ hơn nó, nên tổng là 0. Như vậy là nhỏ hơn 1.'
    word = 'PERFECT' if s == n else 'RICH' if s > n else 'POOR'
    return word, (f'{plus(d)} = {s}, ' if len(d) > 1 else 'Chỉ có 1 là ước nhỏ hơn, nên tổng là 1, ') + ('đúng bằng chính số đó.' if s == n else f'lớn hơn {n}.' if s > n else f'nhỏ hơn {n}.')


@vi('h3', 'Gạch vuông', 'ước chung lớn nhất',
    story='Nền hang rồng dài <var>a</var> mét và rộng <var>b</var> mét. Nó sẽ được lát kín bằng những viên gạch vuông cùng cỡ, và không được cắt viên nào.',
    task='Đọc <var>a</var> và <var>b</var>. In ra cạnh của viên gạch lớn nhất dùng được, và số viên gạch cần dùng.',
    inp='Hai dòng: <var>a</var>, rồi đến <var>b</var>.', out='Hai số nguyên: cạnh viên gạch tính bằng mét và số viên gạch.', lim='1 ≤ a, b ≤ 10⁹',
    hints=['Cạnh viên gạch phải là ước của <var>a</var> và của <var>b</var>. Bạn đang tìm <b>ước chung lớn nhất</b>. Thử mọi số thì quá lâu khi các số có mười chữ số.',
           'Ơ-clít có một ý tưởng tuyệt vời: đặt những hình vuông lớn nhất có thể xuống nền. Với 12 × 8: đặt được một hình vuông cạnh 8, còn lại một dải 4 × 8. Vậy hãy tìm viên gạch tốt nhất cho 8 và 4, và cứ thế.',
           ('Thay hai số bằng số nhỏ hơn và số dư, cho đến khi số dư bằng 0.',)],
    notes=['một cái hang tí hon', 'một cái hang hình vuông', 'chiều rộng là một cạnh tốt', 'đổi ngược lại', 'nhiều cỡ gạch dùng được, chỉ một cỡ lớn nhất', 'hai số khổng lồ cạnh nhau', 'Ơ-clít cần nhiều bước ở đây',
           'dài và hẹp', 'những viên gạch khổng lồ'])
def _(a, b):
    g = gcd(a, b)
    if g == 1:
        return (1, a * b), f'{a} và {b} chỉ có ước chung là 1, nên các viên gạch là 1 × 1. Cần {a} × {b} = {a * b} viên.' if a * b > 1 else 'Một viên gạch 1 × 1 lát kín cả nền.'
    if a == b:
        return (g, 1), f'Nền hang là hình vuông, nên một viên gạch {a} × {a} lát kín cả nền.'
    return (g, a // g * (b // g)), f'{g} là số lớn nhất mà cả {a} và {b} đều chia hết. Có {a} ÷ {g} = {a // g} viên theo một chiều và {b} ÷ {g} = {b // g} viên theo chiều kia: {a // g} × {b // g} = {a // g * (b // g)}.'


@vi('h4', 'Những đống đá vuông', 'số chính phương',
    story='Với 1, 4, 9 hoặc 16 hòn đá, bạn xếp được một hình vuông đầy đủ. Ember có những đống gồm <var>a</var>, <var>a</var> + 1, <var>a</var> + 2, … đến <var>b</var> hòn đá: mỗi số một đống.',
    task='Đọc <var>a</var> và <var>b</var>. In ra có bao nhiêu đống xếp được thành hình vuông đầy đủ.',
    inp='Hai dòng: <var>a</var>, rồi đến <var>b</var>.', out='Một số nguyên.', lim='1 ≤ a ≤ b ≤ 10¹⁰',
    hints=['Có thể có đến mười tỉ đống đá, nhiều quá không kiểm tra hết được. Nhưng số hình vuông thì chỉ có ít thôi!',
           ('Vậy hãy đi qua các hình vuông: 1 × 1, 2 × 2, 3 × 3, … cho đến khi chúng lớn hơn <var>b</var>. Đếm những hình vuông ít nhất bằng <var>a</var>.',)],
    notes=['một hòn đá là một hình vuông', 'một đống, và vừa khéo', 'cả hai đầu đều là hình vuông', 'ngay giữa hai hình vuông', 'đống cuối cùng cũng được tính', 'tất cả các đống', 'chỉ có đống cuối cùng', 'những đống lớn'])
def _(a, b):
    lo, hi = isqrt(a - 1) + 1, isqrt(b)
    if a == b and lo == hi:
        return 1, f'Chỉ có một đống, và {a} = {hi} × {hi} là một hình vuông.'
    if hi < lo:
        return 0, f'{hi}² = {hi * hi} thì quá nhỏ, còn {lo}² = {lo * lo} thì quá lớn. Từ {a} đến {b} không có hình vuông nào.'
    return hi - lo + 1, f'Các hình vuông từ {a} đến {b} là {seq([i * i for i in (range(lo, hi + 1) if hi - lo < 12 else [*range(lo, lo + 8), hi])], 6)}: có {hi - lo + 1} hình.' if hi > lo else f'Chỉ có {hi}² = {hi * hi} nằm từ {a} đến {b}.'


@vi('h5', 'Bữa tiệc nhỏ nhất', 'ước số nhỏ nhất',
    story='Ember nướng <var>n</var> chiếc bánh quy dung nham cho một bữa tiệc. Ai cũng phải được số bánh như nhau, và không được thừa chiếc nào. Ember muốn một bữa tiệc nhỏ, nhưng không muốn ăn một mình.',
    task='Đọc <var>n</var>. In ra số rồng ít nhất có thể có ở bữa tiệc (tính cả Ember): số nhỏ nhất lớn hơn 1 mà <var>n</var> chia hết cho nó.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='2 ≤ n ≤ 10¹⁰',
    hints=['Thử 2, 3, 4, 5, … Số đầu tiên mà <var>n</var> chia hết cho nó là đáp án. Nhưng nếu <var>n</var> là một số nguyên tố lớn, bạn sẽ phải thử hàng tỉ số.',
           'Các ước đi theo cặp: nếu 91 chia hết cho 7 thì cũng chia hết cho 91 ÷ 7 = 13. Trong mỗi cặp, số nhỏ hơn không vượt quá căn bậc hai của <var>n</var>.',
           ('Vậy nếu <code>d * d</code> đã lớn hơn <var>n</var> mà vẫn chưa tìm thấy gì, thì chỉ còn chính số <var>n</var>.',)],
    notes=['hai chiếc bánh', 'bình phương của 2', 'bình phương của 7', 'trông giống số nguyên tố mà không phải', 'mười tỉ chiếc bánh', 'một số nguyên tố khổng lồ', 'hai số nguyên tố lớn nhân với nhau'])
def _(n):
    d = factors(n)[0]
    if d == n:
        return n, f'{n} là số nguyên tố: nó chỉ chia hết cho 1 và {n}. Vậy có {n} chú rồng đến, và mỗi chú được một chiếc bánh.'
    return d, (f'{n} không chia hết cho {seq(range(2, d), 5)}, nhưng {n} ÷ {d} = {n // d}.' if d > 2 else f'{n} là số chẵn: {n} ÷ 2 = {n // 2}.') + f' Vậy {d} chú rồng là đủ.'


@vi('h6', 'Ba mạch nước phun', 'bội chung nhỏ nhất',
    story='Vù! Ba mạch nước nóng cùng phun lên một lúc. Mạch thứ nhất cứ <var>a</var> phút lại phun một lần, mạch thứ hai cứ <var>b</var> phút, mạch thứ ba cứ <var>c</var> phút.',
    task='Đọc <var>a</var>, <var>b</var> và <var>c</var>. In ra sau bao nhiêu phút thì cả ba lại cùng phun lên một lúc.',
    inp='Ba dòng: <var>a</var>, <var>b</var>, <var>c</var>.', out='Một số nguyên.', lim='1 ≤ a, b, c ≤ 10⁶',
    hints=['Đáp án là số nhỏ nhất chia hết cho cả <var>a</var>, <var>b</var> và <var>c</var>: <b>bội chung nhỏ nhất</b> của chúng. Với 4 và 6 thì đó là 12, không phải 4 × 6 = 24.',
           'Biết ước chung lớn nhất thì rất dễ: <code>a * b // gcd</code>. Với 4 và 6 thì đó là 24 ÷ 2 = 12.',
           ('Làm hai lần: đầu tiên với <var>a</var> và <var>b</var>, rồi với kết quả và <var>c</var>.',)],
    notes=['phút nào cũng phun', 'không có gì chung', 'mạch chậm nhất quyết định', 'có nhiều điểm chung', 'hai số nào cũng có ước chung, cả ba thì không', 'những khoảng nghỉ dài', 'phải chờ rất lâu'])
def _(a, b, c):
    g = gcd(a, b)
    m = a * b // g
    h = gcd(m, c)
    r = m * c // h
    if a == b == c:
        return a, f'Cả ba có cùng một nhịp, nên cứ {a} phút chúng lại gặp nhau.'
    return r, f'Hai mạch đầu tiên gặp nhau cứ mỗi {a} × {b} ÷ {g} = {m} phút. Cùng với mạch thứ ba thì cứ mỗi {m} × {c} ÷ {h} = {r} phút.'


@vi('h7', 'Lên miệng núi lửa', 'mỗi số tính từ hai số trước',
    story='Một cầu thang đá có <var>n</var> bậc dẫn lên miệng núi lửa. Mỗi lần nhảy, Ember lên 1 bậc hoặc 2 bậc.',
    task='Đọc <var>n</var>. In ra Ember có bao nhiêu cách khác nhau để lên hết cầu thang. Thứ tự các lần nhảy có ý nghĩa: 1 + 2 và 2 + 1 là hai cách khác nhau.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='1 ≤ n ≤ 100',
    hints=['Với 3 bậc có 3 cách: 1 + 1 + 1, 1 + 2 và 2 + 1. Bạn có tìm được 5 cách cho 4 bậc không?',
           'Hãy nghĩ về lần nhảy cuối cùng. Trước đó Ember đứng ở bậc <var>n</var> − 1 hoặc ở bậc <var>n</var> − 2. Vậy chỉ cần cộng số cách lên hai bậc này!',
           ('Chỉ cần hai biến: số cách lên bậc vừa rồi và số cách lên bậc trước nó.',)],
    notes=['một lần nhảy', 'hai bước nhỏ hoặc một bước lớn', 'năm bậc', 'mười bậc', 'hơn một trăm triệu cách', 'nhiều cách hơn 64 bit chứa được'])
def _(n):
    w = [1, 1]
    while len(w) <= n:
        w.append(w[-1] + w[-2])
    if n == 1:
        return 1, 'Chỉ có một cách: nhảy một lần, lên 1 bậc.'
    if n == 2:
        return 2, 'Có hai cách: 1 + 1 hoặc 2.'
    return w[n], f'Có {w[n - 1]} cách lên bậc {n - 1} và {w[n - 2]} cách lên bậc {n - 2}. {w[n - 1]} + {w[n - 2]} = {w[n]}.'


@vi('h8', 'Những số 0 ở cuối', 'đếm thừa số 5',
    story='Ember rất thích các số khổng lồ và tính 1 × 2 × 3 × … × <var>n</var>. Số này dài quá không đọc nổi, nhưng nhìn kìa: nó kết thúc bằng cả một hàng số 0!',
    task='Đọc <var>n</var>. In ra có bao nhiêu số 0 ở cuối của 1 × 2 × 3 × … × <var>n</var>. (Với <var>n</var> = 0, số này chỉ là 1.)',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='0 ≤ n ≤ 10⁹',
    hints=['1 × 2 × … × 10 = 3628800 có 2 số 0 ở cuối. Với một tỉ thì không thể tính ra số này. Hãy nghĩ xem các số 0 từ đâu mà có!',
           'Một số 0 sinh ra từ 2 × 5. Số chẵn thì có rất nhiều, nên chỉ các số 5 mới quan trọng: 5, 10, 15, 20, … mỗi số mang đến một số 5. Đó là <code>n // 5</code>.',
           ('Nhưng 25 = 5 × 5 mang đến hai, còn 125 thì mang đến ba. Vậy hãy cộng thêm <code>n // 25</code>, <code>n // 125</code> và cứ thế.',)],
    notes=['số nhỏ nhất', 'số 0 đầu tiên', 'ngay trước 25', '25 mang đến hai số 0 một lúc', 'ngay trước 125', '125 mang đến ba số 0', 'một nghìn', 'một tỉ',
           'không có số nào để nhân'])
def _(n):
    parts, f = [], 5
    while f <= n:
        parts.append((f, n // f))
        f *= 5
    z = sum(c for _, c in parts)
    if not parts:
        return 0, f'Từ 1 đến {n} không có số nào có thừa số 5, nên không có số 0 nào ở cuối.' if n > 1 else 'Kết quả chỉ là 1.'
    if len(parts) == 1:
        return z, f'{z} số từ 1 đến {n} có thừa số 5, và mỗi số tạo ra một số 0.' if z > 1 else 'Chỉ có số 5 có thừa số 5, và nó tạo ra một số 0.'
    return z, f'{" + ".join(str(c) for _, c in parts[:6])}{" + …" if len(parts) > 6 else ""} = {z}: {parts[0][1]} số có thừa số 5, trong đó {parts[1][1]} số có hai thừa số 5' + (', và cứ thế.' if len(parts) > 2 else '.')


@vi('h9', 'Máy dò số nguyên tố', 'số nguyên tố',
    story='Số nguyên tố là kim cương của núi lửa. Số nguyên tố lớn hơn 1, và chỉ chia hết cho 1 và chính nó. Ember tìm được vài hòn đá có ghi số.',
    task='Đọc <var>n</var> số. In ra có bao nhiêu số là số nguyên tố.',
    inp='Hai dòng: <var>n</var>, rồi đến <var>n</var> số cách nhau bởi dấu cách.', out='Một số nguyên.', lim='1 ≤ n ≤ 10, −10⁹ ≤ mỗi số ≤ 10⁹',
    hints=['2, 3, 5, 7, 11 và 13 là các số nguyên tố. 0, 1 và mọi số âm thì không phải, và 9 cũng không, vì nó chia hết cho 3.',
           'Để kiểm tra một số <var>x</var>, hãy thử chia nó cho 2, 3, 4, … Như trong màn Bữa tiệc nhỏ nhất, bạn có thể dừng ngay khi <code>d * d</code> lớn hơn <var>x</var>.',
           ('Viết bằng code:',)],
    notes=['số nguyên tố chẵn duy nhất', 'số 1 không phải số nguyên tố', 'bình phương của các số nguyên tố', 'một số nguyên tố ba lần', 'trông giống số nguyên tố mà không phải', 'một số nguyên tố khổng lồ và một bình phương khổng lồ',
           'quanh số một trăm', 'số âm không phải số nguyên tố', 'trừ bảy', 'toàn số âm'])
def _(n, *a):
    ps = [x for x in a if is_prime(x)]
    no = [f'{x} = {factors(x)[0]} × {x // factors(x)[0]}' for x in a if x > 1 and not is_prime(x)]
    low = sorted({x for x in a if x < 2})
    if n == 1:
        return len(ps), f'{a[0]} là số nguyên tố.' if ps else f'{a[0]} không phải số nguyên tố: ' + ('số nguyên tố phải lớn hơn 1.' if low else f'{no[0]}.')
    text = f'Các số nguyên tố: {seq(ps)}.' if ps else 'Không có số nào là số nguyên tố.'
    if no:
        text += f' Các số khác chia được, ví dụ {no[0]}.' if len(no) > 1 and ps else f' Nhưng {no[0]}.' if ps else f' Ví dụ, {no[0]}.'
    if low:
        text += f' {seq(low)} không phải số nguyên tố, vì số nguyên tố phải lớn hơn 1.'
    return len(ps), text


@vi('h10', 'Những giỏ kho báu', 'ước chung của cả danh sách',
    story='Ember đã gom được <var>n</var> loại đá quý: hồng ngọc, ngọc mắt mèo, lam ngọc và nhiều loại khác. Chúng được chia vào các giỏ, và mọi giỏ phải giống hệt nhau.',
    task='Đọc số viên đá của từng loại. Hãy chia được càng nhiều giỏ càng tốt, sao cho các giỏ đều như nhau và không thừa viên nào. In ra số giỏ, rồi in số viên mỗi loại trong một giỏ.',
    inp='Hai dòng: <var>n</var>, rồi đến <var>n</var> số cách nhau bởi dấu cách.', out='Đầu tiên là số giỏ, rồi đến <var>n</var> số nguyên.', lim='1 ≤ n ≤ 50, 1 ≤ mỗi số ≤ 10⁹',
    hints=['Số giỏ phải là ước của tất cả các số. Bạn lại đi tìm ước chung lớn nhất, lần này là của cả một danh sách.',
           'Ước chung lớn nhất của ba số: lấy ước chung lớn nhất của hai số đầu, rồi của kết quả này với số thứ ba.',
           ('Vậy hãy đi qua danh sách, và giữ kết quả đến lúc này trong <code>g</code>.',)],
    notes=['chỉ một loại', 'loại nào cũng có số viên như nhau', 'hai số nào cũng có ước chung, cả ba thì không', 'số nhỏ nhất là ước của tất cả', 'hai số khổng lồ cạnh nhau', 'rất nhiều giỏ', 'một kho báu lớn'])
def _(n, *a):
    g = 0
    for x in a:
        g = gcd(g, x)
    if n == 1:
        return (g, 1), f'Chỉ có một loại đá quý, nên mỗi viên trong {g} viên nằm trong một giỏ riêng.' if g > 1 else 'Một viên đá quý nằm trong một giỏ.'
    if g == 1:
        return (g, *a), 'Tất cả các số chỉ có ước chung là 1, nên mọi thứ nằm trong một giỏ.'
    return (g, *[x // g for x in a]), f'{g} là số lớn nhất mà {seq(a)} đều chia hết. Vậy có {g} giỏ, và mỗi giỏ chứa {seq([x // g for x in a])}.'


@vi('h11', 'Rồng diễu hành', 'ước số theo cặp',
    story='<var>n</var> chú rồng diễu hành qua thung lũng thành các hàng bằng nhau. Năm nào các chú cũng muốn xếp theo một cách khác, và Ember tự hỏi như vậy thì được bao nhiêu năm.',
    task='Đọc <var>n</var>. In ra <var>n</var> chia hết cho bao nhiêu số: đó chính là số cách xếp thành các hàng bằng nhau.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='1 ≤ n ≤ 10¹⁰',
    hints=['Thử mọi số đến mười tỉ thì quá lâu. Nhưng các ước đi theo cặp: với 12 thì đó là 1 và 12, 2 và 6, 3 và 4.',
           'Trong mỗi cặp, số nhỏ hơn <var>d</var> thỏa mãn <code>d * d &lt;= n</code>. Vậy chỉ cần thử đến 100 000 số.',
           ('Mỗi lần tìm thấy thì tính 2, trừ khi hai số trong cặp bằng nhau: 16 = 4 × 4.',)],
    notes=['một chú rồng', 'hai chú rồng', 'một số chính phương có nhiều ước', 'một số nguyên tố', 'mười tỉ', 'một số nguyên tố khổng lồ', 'nhiều ước hơn mọi số nhỏ hơn nó', 'một số chính phương khổng lồ'])
def _(n):
    d = divisors(n)
    c = len(d)
    if n == 1:
        return 1, 'Một chú rồng thì chỉ có thể đi một mình.'
    pairs = [f'{x} × {n // x}' for x in d[:(c + 1) // 2]]
    return c, f'{n} = {" = ".join(pairs[:4])}{" và cứ thế" if len(pairs) > 4 else ""}. ' + \
        (f'Đó là {len(pairs)} cặp, nhưng trong {isqrt(n)} × {isqrt(n)} hai số bằng nhau: {2 * len(pairs)} − 1 = {c}.' if c % 2 else f'Đó là {len(pairs)} cặp, mỗi cặp 2 số: {c}.')


@vi('h12', 'Hàng rào ngắn nhất', 'cặp ước số tốt nhất',
    story='Ember nuôi gà lửa, và chúng cần một cái sân mới. Sân phải là hình chữ nhật có diện tích đúng <var>n</var> mét vuông, hai cạnh là số mét tròn. Và hàng rào phải ngắn nhất có thể.',
    task='Đọc <var>n</var>. In ra cạnh ngắn, cạnh dài và độ dài hàng rào của cái sân có hàng rào ngắn nhất.',
    inp='Một số nguyên <var>n</var>.', out='Ba số nguyên.', lim='1 ≤ n ≤ 10¹⁰',
    hints=['Sân 12 mét vuông có thể là 1 × 12, 2 × 6 hoặc 3 × 4. Hàng rào dài 26, 16 và 14 mét. Bạn nhận thấy điều gì?',
           'Hai cạnh càng gần bằng nhau thì hàng rào càng ngắn. Vậy cạnh <var>a</var> <b>lớn nhất</b> thỏa mãn <code>a * a &lt;= n</code> sẽ thắng.',
           ('Đi qua tất cả các cạnh, và nhớ cạnh cuối cùng dùng được.',)],
    notes=['một cái sân tí hon', 'hình vuông là tốt nhất', 'gần như hình vuông', 'dài và hẹp', 'một hình vuông cạnh một nghìn mét', 'hàng rào dài nhất', 'ngay dưới một hình vuông khổng lồ', 'một hình vuông khổng lồ'])
def _(n):
    d = [x for x in divisors(n) if x * x <= n]
    b = d[-1]
    c = n // b
    p = 2 * (b + c)
    if n == 1:
        return (1, 1, 4), 'Sân có kích thước 1 × 1, và hàng rào dài 4 mét.'
    if len(d) == 1:
        return (b, c, p), f'Chỉ có thể là 1 × {n}, và hàng rào dài 2 × (1 + {n}) = {p} mét.'
    return (b, c, p), f'{", ".join(f"{x} × {n // x}" for x in d[-3:])} là {"những cặp cuối cùng" if len(d) > 3 else "những cái sân có thể có"}. ' + \
        (f'Hình vuông là tốt nhất: 4 × {b} = {p} mét.' if b == c else f'Hai cạnh {b} và {c} gần bằng nhau nhất: 2 × ({b} + {c}) = {p} mét.')


@vi('h13', 'Mảnh vỡ nguyên tố', 'phân tích ra thừa số nguyên tố',
    story='Ember phun lửa vào một hòn đá có ghi số, và nó vỡ thành nhiều mảnh. Khi một mảnh là số nguyên tố thì ngay cả lửa rồng cũng không làm nó vỡ được nữa.',
    task='Đọc <var>n</var>. Tách nó thành các số nguyên tố sao cho nhân chúng lại thì được <var>n</var>. In chúng ra từ nhỏ đến lớn. Số nguyên tố nào cần nhiều lần thì in nhiều lần.',
    inp='Một số nguyên <var>n</var>.', out='Các số nguyên tố, theo thứ tự.', lim='2 ≤ n ≤ 10¹⁰',
    hints=['60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5. Luôn tách ra mảnh nhỏ nhất có thể.',
           'Thử <var>d</var> = 2, 3, 4, … Chừng nào số đó còn chia hết cho <var>d</var> thì in <var>d</var> và chia. Vì vậy số như 4 không bao giờ xuất hiện: các số 2 của nó đã được tách ra rồi.',
           ('Nếu <code>d * d</code> lớn hơn phần còn lại thì phần còn lại chính là một số nguyên tố (hoặc là 1).',)],
    notes=['số nguyên tố nhỏ nhất', 'hai lần cùng một số', 'toàn số 2', 'trông giống số nguyên tố mà không phải', 'bình phương của một số nguyên tố', 'mười số nguyên tố đầu tiên', 'một số nguyên tố khổng lồ', 'mười tỉ'])
def _(n):
    f = factors(n)
    if len(f) == 1:
        return f, f'{n} là số nguyên tố, nên nó không vỡ.'
    return f, f'{" × ".join(map(str, f[:10]))}{" × …" if len(f) > 10 else ""} = {n}, và không mảnh nào trong số này còn vỡ được nữa.'
