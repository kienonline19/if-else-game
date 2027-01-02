# Tiếng Việt cho Thế giới 5, Lâu Đài Logic (màn e11-e20).
from fractions import Fraction
from math import isqrt
from core import vi, par


@vi('e11', 'Các cách gieo xúc xắc', 'đếm các trường hợp',
    story='Bit gieo một viên xúc xắc đỏ và một viên xúc xắc xanh, mỗi viên ra từ 1 đến 6. Đỏ 1 với xanh 2 là một cách khác với đỏ 2 với xanh 1.',
    task='Đọc một số <var>s</var>. In ra có bao nhiêu cách để hai viên xúc xắc ra tổng đúng bằng <var>s</var>.',
    inp='Một số nguyên <var>s</var>.', out='Một số nguyên.', lim='−15 ≤ s ≤ 15',
    hints=['Bạn có thể thử mọi giá trị đỏ từ 1 đến 6 với mọi giá trị xanh từ 1 đến 6, rồi đếm các cặp có tổng bằng <var>s</var>. '
           'Chỉ có 36 cặp thôi!',
           'Hoặc tìm ra quy luật: các tổng từ 2 đến 7 có 1, 2, 3, 4, 5, 6 cách, rồi giảm dần về 1 cách cho tổng 12.',
           ('Hai vòng lặp, vòng này nằm trong vòng kia:',)],
    notes=['hai con một', 'hai con sáu', 'quá nhỏ', 'quá lớn', 'sáu', 'chín', 'số không', 'một tổng âm'])
def _(s):
    pairs = [(r, s - r) for r in range(1, 7) if 1 <= s - r <= 6]
    if not pairs:
        return 0, f'Hai viên xúc xắc luôn ra tổng từ 2 đến 12, nên tổng {s} là không thể: 0 cách.'
    shown = ', '.join(f'{r}+{b}' for r, b in pairs)
    return len(pairs), f'Đỏ + xanh: {shown}. Đó là {len(pairs)} cách.'


@vi('e12', 'Tất trong bóng tối', 'trường hợp xấu nhất',
    story='Tủ quần áo của lâu đài tối om. Ngăn kéo có rất nhiều chiếc tất thuộc <var>k</var> màu khác nhau. Bit cần <var>n</var> chiếc tất cùng màu, '
          'nhưng chẳng nhìn thấy gì cả!',
    task='Đọc <var>k</var> và <var>n</var>. In ra số chiếc tất ít nhất Bit phải lấy ra để <b>chắc chắn</b> có <var>n</var> chiếc cùng một màu.',
    inp='Hai dòng: <var>k</var>, rồi đến <var>n</var>.', out='Một số nguyên.', lim='1 ≤ k, n ≤ 1000',
    hints=['Hãy nghĩ đến lần bốc xui xẻo nhất. Bit có thể lấy ra bao nhiêu chiếc tất mà vẫn CHƯA có <var>n</var> chiếc cùng màu?',
           ('Xui nhất thì Bit lấy được <code>n - 1</code> chiếc của mỗi màu. Khi đó chiếc tất tiếp theo chắc chắn sẽ hoàn thành một bộ.',)],
    notes=['chỉ có một màu', 'chiếc nào cũng được', 'một ngăn kéo khổng lồ', 'mười màu, cần một đôi', 'bốn màu, cần ba chiếc cùng màu'])
def _(k, n):
    if n == 1:
        return 1, 'Một chiếc tất bất kỳ đã là một bộ 1 chiếc: 1 chiếc.'
    if k == 1:
        return n, f'Chỉ có một màu, nên {n} chiếc đầu tiên luôn cùng màu: {n}.'
    w = k * (n - 1)
    return w + 1, (f'Xui nhất thì Bit lấy được {n - 1} chiếc của mỗi màu trong {k} màu: {k} × {n - 1} = {w} chiếc mà vẫn chưa đủ bộ. '
                   f'Chiếc thứ {w + 1} chắc chắn hoàn thành một bộ.')


@vi('e13', 'Thang bộ hay thang máy?', 'so sánh hai kế hoạch',
    story='Bit đang ở tầng <var>x</var> của tòa tháp lâu đài và muốn đến tầng <var>y</var>. Thang máy đang đợi ở tầng <var>z</var>, cửa đóng. (Các tầng dưới 0 nằm trong hầm.)',
    task='Đi bộ mất <var>t1</var> giây cho mỗi tầng. Thang máy đi một tầng mất <var>t2</var> giây, và mở hoặc đóng cửa mất <var>t3</var> giây. '
         'Muốn đi thang máy, thang máy phải chạy đến tầng x, mở cửa, đóng cửa, chạy đến tầng y rồi lại mở cửa. In ra <b>ELEVATOR</b> '
         'nếu đi thang máy không chậm hơn đi bộ, nếu không thì in <b>STAIRS</b>.',
    inp='Sáu dòng: <var>x</var>, <var>y</var>, <var>z</var>, <var>t1</var>, <var>t2</var>, <var>t3</var>.', out='ELEVATOR hoặc STAIRS.',
    lim='−10 ≤ x, y, z ≤ 1000, x ≠ y, 1 ≤ t1, t2, t3 ≤ 1000',
    hints=['Thời gian đi bộ: <code>abs(x - y) * t1</code>.',
           'Thời gian đi thang máy: trước hết nó chạy từ z đến x, rồi từ x đến y, và cửa đóng mở 3 lần (mở, đóng, mở).',
           ('So sánh hai thời gian. Nếu bằng nhau thì chọn thang máy!',)],
    notes=['bằng nhau', 'lại bằng nhau', 'một người đi bộ nhanh', 'một tòa tháp rất cao', 'chỉ một tầng', 'cánh cửa tạo nên khác biệt',
           'đi lên từ hầm', 'đi xuống hầm', 'hai tầng hầm'])
def _(x, y, z, t1, t2, t3):
    walk = abs(x - y) * t1
    lift = (abs(z - x) + abs(x - y)) * t2 + 3 * t3
    s = f'Đi bộ: {abs(x - y)} × {t1} = {walk} giây. Thang máy: ({abs(z - x)} + {abs(x - y)}) × {t2} + 3 × {t3} = {lift} giây.'
    if lift < walk:
        return 'ELEVATOR', s + ' Thang máy nhanh hơn: ELEVATOR.'
    if lift == walk:
        return 'ELEVATOR', s + ' Bằng nhau, và bằng nhau thì chọn thang máy: ELEVATOR.'
    return 'STAIRS', s + ' Đi bộ nhanh hơn: STAIRS.'


@vi('e14', 'Robot về nhà', 'abs() trên hai trục',
    story='Robot dọn dẹp của lâu đài đã đi <var>n</var> bước về phía bắc, <var>s</var> bước về phía nam, <var>e</var> bước về phía đông '
          'và <var>w</var> bước về phía tây, theo một thứ tự nào đó. Giờ nó muốn quay về chỗ xuất phát.',
    task='Đọc <var>n</var>, <var>s</var>, <var>e</var>, <var>w</var>. Nếu robot đã ở nhà, in ra <b>HOME</b>. Nếu không, in ra số bước ít nhất '
         '(bắc, nam, đông hoặc tây) mà nó cần để quay về.',
    inp='Bốn dòng: <var>n</var>, <var>s</var>, <var>e</var>, <var>w</var>.', out='HOME, hoặc một số nguyên.', lim='0 ≤ n, s, e, w ≤ 10⁹',
    hints=['Bắc và nam triệt tiêu nhau, đông và tây cũng vậy. Cuối cùng robot ở cách <code>n - s</code> bước về phía bắc và '
           '<code>e - w</code> bước về phía đông (số âm nghĩa là hướng ngược lại).',
           ('Nó phải gỡ ngược cả hai phần. Dùng <code>abs()</code>, vì số bước âm thì không có nghĩa.',)],
    notes=['chưa từng di chuyển', 'phía bắc và phía tây', 'một chuyến đi rất dài', 'phía nam và phía đông', 'một bước về phía nam'])
def _(n, s, e, w):
    a, b = n - s, e - w
    if a == 0 and b == 0:
        return 'HOME', f'Bắc và nam triệt tiêu nhau ({n} − {s} = 0), đông và tây cũng vậy ({e} − {w} = 0): HOME.'
    parts = []
    if a:
        parts.append(f'{abs(a)} bước về phía {"bắc" if a > 0 else "nam"}')
    if b:
        parts.append(f'{abs(b)} bước về phía {"đông" if b > 0 else "tây"}')
    t = abs(a) + abs(b)
    return t, (f'Bắc trừ nam: {n} − {s} = {a}. Đông trừ tây: {e} − {w} = {b}. Robot đang cách nhà {" và ".join(parts)}: '
               f'cần {t} bước để quay về.')


@vi('e15', 'Những cặp chẵn', 'đếm theo chẵn lẻ',
    story='Phù thủy của lâu đài viết các số từ 1 đến <var>n</var> lên những tấm thẻ. Bit chọn hai tấm thẻ khác nhau, '
          'và phù thủy mỉm cười nếu tổng của chúng là số chẵn.',
    task='Đọc <var>n</var>. In ra có bao nhiêu cặp hai tấm thẻ khác nhau có tổng chẵn. (Cặp 1 và 3 cũng chính là cặp 3 và 1.)',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='0 ≤ n ≤ 10⁹',
    hints=['Tổng là số chẵn khi cả hai số đều chẵn, hoặc cả hai đều lẻ. Một cặp lẫn lộn cho tổng lẻ.',
           'Từ 1 đến <var>n</var> có <code>n // 2</code> số chẵn và <code>(n + 1) // 2</code> số lẻ.',
           ('Từ <var>k</var> tấm thẻ bạn có thể tạo ra <code>k * (k - 1) // 2</code> cặp khác nhau.',)],
    notes=['một tấm thẻ', 'hai tấm thẻ', 'ba tấm thẻ', 'mười tấm thẻ', 'một tỉ tấm thẻ', 'không có tấm thẻ nào'])
def _(n):
    if n == 0:
        return 0, 'Không có tấm thẻ nào, nên không có cặp nào: 0.'
    if n == 1:
        return 0, 'Chỉ có một tấm thẻ thì không có cặp nào cả: 0.'
    e, o = n // 2, (n + 1) // 2
    pe, po = e * (e - 1) // 2, o * (o - 1) // 2
    return pe + po, (f'Có {e} thẻ chẵn và {o} thẻ lẻ. Cặp chẵn: {e} × {e - 1} ÷ 2 = {pe}. Cặp lẻ: {o} × {o - 1} ÷ 2 = {po}. '
                     f'Tổng cộng: {pe + po}.')


@vi('e16', 'Bí ẩn tủ đồ', 'cặp ước số',
    story='Trường học của lâu đài có <var>n</var> tủ đồ, tất cả đều đóng. Học sinh 1 lật mọi tủ, học sinh 2 lật mỗi tủ thứ 2, '
          'học sinh 3 lật mỗi tủ thứ 3, cứ thế cho đến học sinh <var>n</var>. Lật nghĩa là mở một tủ đang đóng và đóng một tủ đang mở.',
    task='Đọc <var>n</var>. In ra có bao nhiêu tủ đang mở lúc cuối.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='0 ≤ n ≤ 10⁹',
    hints=['Tủ 12 được lật bởi các học sinh 1, 2, 3, 4, 6 và 12: mỗi ước số của 12 một lần. Nó chỉ mở lúc cuối nếu được lật một số lẻ lần.',
           'Các ước số đi theo cặp: 12 = 1 × 12 = 2 × 6 = 3 × 4. Nhưng trong 16 = 4 × 4, số 4 không có bạn đồng hành! '
           'Chỉ số chính phương mới có số ước số là số lẻ.',
           ('Vậy hãy đếm các số chính phương 1, 4, 9, 16, … cho đến <var>n</var>.',)],
    notes=['một tủ', 'ba tủ', 'bốn tủ', 'một trăm tủ', 'một tỉ tủ', 'gần một trăm', 'không có tủ nào'])
def _(n):
    if n == 0:
        return 0, 'Không có tủ nào, nên không có tủ nào mở: 0.'
    r = isqrt(n)
    shown = ', '.join(str(i * i) for i in range(1, r + 1)) if r <= 5 else f'1, 4, 9, …, {r * r}'
    return r, (f'Chỉ những tủ mang số chính phương là mở lúc cuối: {shown}. Có {r} số chính phương không vượt quá {n}, '
               f'vì {r} × {r} = {r * r} không lớn hơn {n}, còn {r + 1} × {r + 1} = {(r + 1) ** 2} thì lớn hơn.')


@vi('e17', 'Năm đối xứng', 'tìm kiếm bằng vòng lặp',
    story='Lâu đài tổ chức một bữa tiệc lớn vào mỗi năm đối xứng: năm đọc ngược vẫn như cũ, như năm 2112.',
    task='Đọc một năm có bốn chữ số <var>y</var>. In ra năm đối xứng tiếp theo sau <var>y</var>.',
    inp='Một số nguyên <var>y</var>.', out='Một số nguyên.', lim='1000 ≤ y ≤ 9998',
    hints=['Thử lần lượt các năm y + 1, y + 2, …, và dừng lại ở năm đối xứng đầu tiên.',
           'Một năm có bốn chữ số là đối xứng khi chữ số đầu bằng chữ số cuối <b>và</b> chữ số thứ hai bằng chữ số thứ ba.',
           ('Viết bằng code:',)],
    notes=['năm có bốn chữ số đầu tiên', 'những năm chín mươi', 'ngay sau một bữa tiệc', 'bữa tiệc cuối cùng', 'lại một năm có tiệc',
           'rất gần'])
def _(y):
    z = y + 1
    while str(z) != str(z)[::-1]:
        z += 1
    pre = f'Bản thân {y} là năm đối xứng, nhưng bữa tiệc phải đến sau nó. ' if str(y) == str(y)[::-1] else ''
    return z, pre + f'Đếm tăng dần từ {y + 1}, năm đầu tiên đọc ngược vẫn như cũ là {z}, {z - y} năm sau.'


@vi('e18', 'Ma phương', 'tám tổng',
    story='Một bức tường của lâu đài có một lưới 3 × 3 viên gạch số. Truyền thuyết kể rằng cánh cửa bí mật chỉ mở ra nếu lưới đó là một ma phương.',
    task='Đọc chín số của lưới, theo từng hàng. In ra <b>YES</b> nếu mọi hàng, mọi cột và cả hai đường chéo đều có cùng một tổng. '
         'Nếu không, in ra <b>NO</b>.',
    inp='Chín dòng, mỗi dòng một số, theo từng hàng (code ban đầu cho thấy lưới).', out='YES hoặc NO.', lim='−100 ≤ mỗi số ≤ 100',
    hints=['Có 8 đường cần kiểm tra: 3 hàng, 3 cột và 2 đường chéo. Tính tổng của hàng đầu tiên, rồi so sánh mọi đường khác với nó.',
           ('Lưu tổng mục tiêu, rồi kiểm tra vài đường một lúc bằng <code>and</code>.',)],
    code=['# lưới số là:', '#   a b c', '#   d e f', '#   g h i'],
    notes=['toàn số 5', 'một ma phương nổi tiếng', 'hai viên gạch bị đổi chỗ', 'các hàng khác nhau', 'lại một ma phương', 'các hàng tăng dần',
           'một đường chéo bị sai', 'hàng và đường chéo khớp, cột thì không', 'mọi đường đều có tổng bằng 0', 'toàn số âm', 'toàn số 0',
           'thừa một dấu trừ'])
def _(a, b, c, d, e, f, g, h, i):
    lines = [('hàng 1', a + b + c), ('hàng 2', d + e + f), ('hàng 3', g + h + i), ('cột 1', a + d + g), ('cột 2', b + e + h),
             ('cột 3', c + f + i), ('đường chéo từ góc trên bên trái', a + e + i), ('đường chéo từ góc trên bên phải', c + e + g)]
    s = lines[0][1]
    bad = [(nm, v) for nm, v in lines if v != s]
    if not bad:
        return 'YES', f'Cả 3 hàng, 3 cột và 2 đường chéo đều có tổng {s}: một ma phương. YES!'
    nm, v = bad[0]
    return 'NO', f'Hàng 1 có tổng {s}, nhưng {nm} có tổng {v}: NO.'


@vi('e19', 'Câu đố của Tôn Tử', 'các số dư cùng lúc',
    story='Một câu đố cổ trên cổng lâu đài: “Đếm quân lính của ta theo nhóm ba thì dư <var>a</var>. Theo nhóm năm thì dư <var>b</var>. '
          'Theo nhóm bảy thì dư <var>c</var>. Ta có bao nhiêu quân lính?”',
    task='Đọc <var>a</var>, <var>b</var> và <var>c</var>. In ra số dương nhỏ nhất chia cho 3 dư <var>a</var>, chia cho 5 dư <var>b</var>, '
         'và chia cho 7 dư <var>c</var>.',
    inp='Ba dòng: <var>a</var>, <var>b</var>, <var>c</var>.', out='Một số nguyên.', lim='0 ≤ a &lt; 3, 0 ≤ b &lt; 5, 0 ≤ c &lt; 7',
    hints=['Đáp án không bao giờ lớn hơn 3 × 5 × 7 = 105. Vậy bạn chỉ cần thử 1, 2, 3, … cho đến khi cả ba số dư đều đúng!',
           ('Nối ba phép kiểm tra bằng <code>and</code>:',)],
    notes=['không ai bị dư', 'lần nào cũng thiếu một', 'một bội số của 35', 'đếm tăng dần', 'một đội quân nhỏ', 'một, hai, ba'])
def _(a, b, c):
    if a == b == c == 0:
        return 105, '0 không được tính, vì nó không phải số dương. 105 = 3 × 5 × 7 là số dương nhỏ nhất chia hết cho cả 3, 5 và 7.'
    x = 1
    while not (x % 3 == a and x % 5 == b and x % 7 == c):
        x += 1
    return x, f'{x} % 3 = {a}, {x} % 5 = {b} và {x} % 7 = {c}, và không có số dương nào nhỏ hơn thỏa mãn cả ba.'


@vi('e20', 'Quả cầu pha lê', 'CSC hay CSN?',
    story='Quả cầu pha lê của lâu đài hiện lên ba con số. Nếu chúng là một cấp số cộng hoặc một cấp số nhân, quả cầu có thể đoán trước số tiếp theo.',
    task='Đọc ba số. Nếu chúng tạo thành một cấp số cộng, in ra số hạng tiếp theo của nó. Nếu không, mà chúng tạo thành một cấp số nhân, '
         'in ra số hạng tiếp theo của nó (luôn là số nguyên). Nếu không phải cả hai, in ra <b>NONE</b>. '
         '(Ba số trong đó có số 0 thì không được tính là cấp số nhân.)',
    inp='Ba dòng: <var>a</var>, <var>b</var>, <var>c</var>.', out='Một số nguyên, hoặc NONE.', lim='−10⁶ ≤ a, b, c ≤ 10⁶',
    hints=['Kiểm tra cấp số cộng: <code>b - a == c - b</code>. Khi đó số hạng tiếp theo là <code>c + (c - b)</code>.',
           'Kiểm tra cấp số nhân không cần phân số: <code>b * b == a * c</code>, giống như trong màn Xu hướng các ngôi sao. '
           'Công bội là c ÷ b, nên số hạng tiếp theo là c × c ÷ b. Hãy kiểm tra <var>b</var> khác 0 trước, vì không thể chia cho 0.',
           ('Dùng <code>//</code> cho số hạng của cấp số nhân để nó được in ra dưới dạng số nguyên.',)],
    notes=['cả hai cùng lúc', 'chia đôi', 'giảm xuống 0', 'công bội 1,5', 'nhân đôi', 'không phải cả hai', 'lại không phải cả hai',
           'số tiếp theo nhỏ hơn 0', 'đi qua số 0', 'cấp số cộng âm', 'công bội âm', 'cấp số nhân âm', 'toàn số 0', 'sau số đầu toàn số 0',
           'bắt đầu bằng các số 0'])
def _(a, b, c):
    if b - a == c - b:
        d = c - b
        return c + d, f'{b} − {par(a)} = {d} và {c} − {par(b)} = {d}: một cấp số cộng với bước nhảy {d}. Tiếp theo: {c} + {par(d)} = {c + d}.'
    not_ap = f'Không phải cấp số cộng ({b} − {par(a)} = {b - a}, nhưng {c} − {par(b)} = {c - b})'
    if a * b * c == 0:
        return 'NONE', f'{not_ap}, và vì có số 0 nên cũng không được tính là cấp số nhân: NONE.'
    if b * b == a * c:
        nx = c * c // b
        return nx, (f'{not_ap}. Nhưng {b} × {par(b)} = {a} × {par(c)} = {b * b}: một cấp số nhân với công bội {Fraction(c, b)}. '
                    f'Tiếp theo: {c} × {par(c)} ÷ {par(b)} = {nx}.')
    return 'NONE', f'{not_ap}, và cũng không phải cấp số nhân ({b} × {par(b)} = {b * b}, nhưng {a} × {par(c)} = {a * c}): NONE.'
