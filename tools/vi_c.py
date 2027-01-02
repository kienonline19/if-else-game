# Tiếng Việt cho Thế giới 3, Quần Đảo Cấp Số Cộng (màn c1-c10).
from core import vi, par, upto


@vi('c1', 'Những hòn đá tiếp theo', 'tìm bước nhảy',
    story='Hai hòn đá kê chân nhô lên khỏi mặt nước, lần lượt mang số <var>a</var> và <var>b</var>. Mọi bước nhảy trên con đường đều dài bằng nhau.',
    task='Đọc <var>a</var> và <var>b</var>, hai số hạng đầu tiên của một cấp số cộng. In ra hai số hạng tiếp theo.',
    inp='Hai dòng: <var>a</var>, rồi đến <var>b</var>.', out='Hai số nguyên trên một dòng.', lim='−1000 ≤ a, b ≤ 1000',
    hints=['Bước nhảy là <code>d = b - a</code>. Nó có thể âm, hoặc thậm chí bằng 0.',
           ('Mỗi hòn đá tiếp theo cộng thêm bước nhảy một lần nữa.',)],
    notes=['không nhảy chút nào', 'đếm số', 'bắt đầu từ số âm', 'đi xuống qua số 0', 'một cú nhảy xuống khổng lồ', 'đi lên đến số 0'])
def _(a, b):
    d = b - a
    return [b + d, b + 2 * d], f'Bước nhảy là {b} − {par(a)} = {d}. Tiếp theo: {b} + {par(d)} = {b + d}, rồi {b + d} + {par(d)} = {b + 2 * d}.'


@vi('c2', 'Cột hàng rào', 'đếm một cấp số cộng',
    story='Bit dựng một hàng rào dọc theo bãi biển dài <var>L</var> mét. Các cột được đặt ở 0, <var>d</var>, 2d, 3d, … mét, '
          'và luôn có một cột ở ngay điểm cuối.',
    task='Đọc <var>L</var> và <var>d</var>. In ra số cột Bit cần.',
    inp='Hai dòng: <var>L</var>, rồi đến <var>d</var>.', out='Một số nguyên.', lim='0 ≤ L ≤ 10⁹, 1 ≤ d ≤ 10⁹',
    hints=['Các cột ở 0, d, 2d, … đến <var>L</var>: đó là <code>L // d + 1</code> cột. Đừng quên cột ở 0!',
           ('Nếu <var>L</var> không phải bội số của <var>d</var>, cột ở điểm cuối là một cột thêm.',)],
    notes=['chỉ hai cột', 'bãi biển ngắn hơn một bước', 'một bãi biển tí hon', 'mỗi mét một cột', 'một bãi biển dài', 'vừa khít',
           'biển đã che mất cả bãi'])
def _(L, d):
    if L == 0:
        return 1, 'Bãi biển dài 0 mét, nên cột ở 0 cũng chính là cột ở điểm cuối: chỉ cần 1 cột.'
    k = L // d
    if k == 0:
        s = f'Trước mốc {L} m chỉ có cột ở 0.'
    else:
        s = f'Các cột ở 0, {d}, … , {k * d} là {k} + 1 = {k + 1} cột.' if k > 1 else f'Các cột ở 0 và {d} là 2 cột.'
    if L % d:
        return k + 2, s + f' {L} không phải bội số của {d}, nên cột cuối ở {L} là thêm một cột nữa: {k + 2}.'
    return k + 1, s + f' Cột cuối cùng trong số đó nằm ngay điểm cuối, {L}: {k + 1} cột.'


@vi('c3', 'Giữa đoàn diễu hành', 'số hạng thứ n',
    story='<var>n</var> chú rùa diễu hành, mang các số <var>a</var>, a + d, a + 2d, … Chú rùa đánh trống đi ngay chính giữa.',
    task='<var>n</var> là số lẻ, nên có đúng một chú rùa ở giữa. Đọc <var>a</var>, <var>d</var> và <var>n</var>, rồi in ra số của chú rùa ở giữa.',
    inp='Ba dòng: <var>a</var>, <var>d</var>, <var>n</var>.', out='Một số nguyên.',
    lim='−1000 ≤ a, d ≤ 1000, 1 ≤ n ≤ 999, n là số lẻ',
    hints=['Chú rùa ở giữa trong <var>n</var> chú rùa là chú rùa thứ <code>(n + 1) // 2</code>.',
           ('Chú rùa thứ <var>k</var> mang số <code>a + (k - 1) * d</code>.',)],
    notes=['ai cũng mang số 7', 'đoàn diễu hành chỉ có một chú', 'từ −10 đi lên', 'những bước nhảy lớn', 'đếm ngược', 'toàn số âm'])
def _(a, d, n):
    k = (n + 1) // 2
    v = a + (k - 1) * d
    if n == 1:
        return a, f'Đoàn diễu hành chỉ có một chú rùa: chú ấy ở giữa, mang số {a}.'
    return v, f'Với {n} chú rùa, chú ở giữa là chú rùa thứ {k}. Chú ấy mang số {a} + {k - 1} × {par(d)} = {v}.'


@vi('c4', 'Tìm bước nhảy', 'cấp số cộng ngược',
    story='Hòn đá đầu tiên của một con đường mang số <var>a</var>, và hòn đá thứ <var>n</var> mang số <var>b</var>. Mọi bước nhảy đều bằng nhau.',
    task='Đọc <var>a</var>, <var>b</var> và <var>n</var>. In ra độ dài bước nhảy <var>d</var>. Nó luôn là một số nguyên.',
    inp='Ba dòng: <var>a</var>, <var>b</var>, <var>n</var>.', out='Một số nguyên.', lim='−10⁶ ≤ a, b ≤ 10⁶, 2 ≤ n ≤ 1000',
    hints=['Từ hòn đá 1 đến hòn đá <var>n</var> có <var>n − 1</var> bước nhảy, và cộng lại chúng leo được <code>b - a</code>.',
           ('Chia đều quãng leo cho các bước nhảy. Dùng <code>//</code> để in ra một số nguyên, chứ không phải 3.0.',)],
    notes=['không leo chút nào', 'mỗi lần một bước', 'đi qua số 0', 'một cú nhảy khổng lồ', 'chỉ hai hòn đá', 'số âm', 'đi xuống đến 0',
           'đi lên đến 0', 'từ 0 đi xuống'])
def _(a, b, n):
    d = (b - a) // (n - 1)
    return d, f'Từ hòn đá 1 đến hòn đá {n} có {n - 1} bước nhảy, leo được {b} − {par(a)} = {b - a}. Mỗi bước nhảy: {b - a} ÷ {n - 1} = {d}.'


@vi('c5', 'Đếm ngược', 'cấp số cộng đi xuống',
    story='Một lần đếm ngược phóng tên lửa bắt đầu từ <var>a</var> và mỗi giây giảm đi <var>d</var>: a, a − d, a − 2d, … '
          'Nó dừng lại trước khi chạm tới 0 hoặc nhỏ hơn.',
    task='Đọc <var>a</var> và <var>d</var>. In ra có bao nhiêu số được đọc trong lần đếm ngược (tất cả đều lớn hơn 0), và số cuối cùng được đọc.',
    inp='Hai dòng: <var>a</var>, rồi đến <var>d</var>.', out='Hai số nguyên trên một dòng.', lim='1 ≤ a ≤ 10⁹, 1 ≤ d ≤ 10⁹',
    hints=['Ví dụ: a = 10, d = 3 đọc 10, 7, 4, 1. Đó là 4 số, và 4 là 10 ÷ 3 làm tròn lên.',
           ('Đếm trước. Khi đó số cuối cùng là số hạng thứ <var>count</var> của cấp số.', ['# a ÷ d, làm tròn lên'])],
    notes=['chỉ một số', 'một bước lớn', 'một lần đếm ngược dài', 'một tỉ số', 'hai số', 'kết thúc đúng ở 3'])
def _(a, d):
    c = (a + d - 1) // d
    last = a - (c - 1) * d
    seq = [a - i * d for i in range(min(c, 4))]
    shown = ', '.join(map(str, seq)) + ('' if c <= 4 else f', …, {last}')
    return [c, last], f'Lần đếm ngược đọc {shown}. Đó là {c} số, và số cuối cùng là {last}.'


@vi('c6', 'Ghế nhà hát', 'số hạng và tổng',
    story='Nhà hát trên đảo có hình cánh quạt: hàng 1 có <var>a</var> ghế, và mỗi hàng phía sau có nhiều hơn hàng phía trước <var>d</var> ghế. (Nếu <var>d</var> âm thì mỗi hàng có ít ghế hơn hàng phía trước.)',
    task='Đọc <var>a</var>, <var>d</var> và <var>n</var>. In ra số ghế ở hàng <var>n</var>, và tổng số ghế từ hàng 1 đến hàng <var>n</var>.',
    inp='Ba dòng: <var>a</var>, <var>d</var>, <var>n</var>.', out='Hai số nguyên trên một dòng.',
    lim='1 ≤ a ≤ 1000, −1000 ≤ d ≤ 1000, 1 ≤ n ≤ 1000, và hàng nào cũng có ít nhất 1 ghế',
    hints=['Hàng <var>n</var> có <code>a + (n - 1) * d</code> ghế.',
           'Để tính tổng, hãy ghép cặp các hàng như Gauss: (hàng đầu + hàng cuối) × n ÷ 2.',
           ('Nhân trước rồi mới chia, để đáp án luôn là số nguyên:',)],
    notes=['chỉ một hàng', 'mỗi hàng thêm một ghế', 'một nhà hát khổng lồ', 'hai hàng', 'mười hàng', 'mỗi hàng ít ghế hơn', 'giảm dần đến một ghế'])
def _(a, d, n):
    last = a + (n - 1) * d
    tot = (a + last) * n // 2
    if n == 1:
        return [a, a], f'Chỉ có hàng 1, với {a} ghế, nên tổng cũng là {a}.'
    return [last, tot], f'Hàng {n} có {a} + {n - 1} × {par(d)} = {last} ghế. Tổng: ({a} + {last}) × {n} ÷ 2 = {tot}.'


@vi('c7', 'Tháp số lẻ', 'tìm quy luật',
    story='Bit xếp các khối gỗ: hàng trên cùng có 1 khối, hàng tiếp theo có 3, rồi 5, 7, … Mỗi hàng có nhiều hơn hàng phía trên 2 khối.',
    task='Đọc <var>n</var>, số hàng. In ra tổng số khối: 1 + 3 + 5 + … (<var>n</var> số lẻ đầu tiên).',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='0 ≤ n ≤ 10⁹',
    hints=['Tự tính vài tổng đầu tiên: 1, 1 + 3, 1 + 3 + 5, 1 + 3 + 5 + 7. Bạn có thấy quy luật không?',
           ('Chúng là 1, 4, 9, 16: các số chính phương! Một vòng lặp sẽ quá chậm với một tỉ hàng, nhưng dùng quy luật thì có ngay đáp án.',)],
    notes=['hai hàng', 'bốn hàng', 'mười hàng', 'một nghìn hàng', 'một tỉ hàng', 'chưa có tháp nào'])
def _(n):
    if n == 0:
        return 0, 'Không có hàng nào, nên không có khối gỗ nào: 0.'
    if n == 1:
        return 1, 'Chỉ có một hàng với 1 khối: 1 = 1 × 1.'
    terms = ' + '.join(str(2 * i + 1) for i in range(n)) if n <= 4 else f'1 + 3 + 5 + … + {2 * n - 1}'
    return n * n, f'{terms} = {n} × {n} = {n * n}. {n} số lẻ đầu tiên luôn có tổng bằng {n} bình phương.'


@vi('c8', 'Mẹo của Gauss', 'tổng cấp số cộng',
    story='Cậu bé Carl Gauss đã cộng các số từ 1 đến 100 chỉ trong vài giây bằng cách ghép cặp: 1 + 100, 2 + 99, 3 + 98, … '
          'Cặp nào cũng bằng 101!',
    task='Đọc <var>a</var> và <var>b</var> (với a ≤ b). In ra tổng tất cả các số nguyên từ <var>a</var> đến <var>b</var>, tính cả hai đầu.',
    inp='Hai dòng: <var>a</var>, rồi đến <var>b</var>.', out='Một số nguyên.', lim='−10⁹ ≤ a ≤ b ≤ 10⁹',
    hints=['Có <code>b - a + 1</code> số, và mỗi cặp Gauss (đầu + cuối, thứ hai + áp chót, …) đều có tổng bằng <code>a + b</code>.',
           ('Vậy tổng là (a + b) × số lượng ÷ 2. Nhân trước rồi mới chia, để giữ số nguyên:', ['# dùng các cặp của Gauss'])],
    notes=['chỉ một số', 'các số âm triệt tiêu nhau', 'toàn số âm', 'từ 0 đến một tỉ', 'một khoảng khổng lồ', 'hai số', 'các số âm cho đến 0',
           'nhiều số âm hơn số dương', 'chỉ có số 0'])
def _(a, b):
    c = b - a + 1
    s = (a + b) * c // 2
    if c == 1:
        return a, f'Từ {a} đến {a} chỉ có một số: {a}.'
    return s, f'Có {b} − {par(a)} + 1 = {c} số, và mỗi cặp có tổng {a} + {par(b)} = {a + b}. Tổng: {a + b} × {c} ÷ 2 = {s}.'


@vi('c9', 'Chồng cốc', 'cấp số cộng có giới hạn',
    story='Một quán cà phê bãi biển xếp chồng các cốc giấy. Một cốc cao <var>h</var> mm, và mỗi cốc xếp thêm lên chồng làm nó cao thêm <var>e</var> mm.',
    task='Đọc <var>h</var>, <var>e</var> và chiều cao của kệ <var>H</var>. Một chồng k cốc cao h + (k − 1) × e mm. In ra số cốc nhiều nhất '
         'mà chồng cốc vẫn lọt dưới kệ (cao không quá <var>H</var> mm). In ra 0 nếu ngay cả một cốc cũng không lọt.',
    inp='Ba dòng: <var>h</var>, <var>e</var>, <var>H</var>.', out='Một số nguyên.', lim='1 ≤ e ≤ h ≤ 1000, 1 ≤ H ≤ 10⁶',
    hints=['Nếu <var>h</var> &gt; <var>H</var>, ngay cả một cốc cũng không lọt. Nếu không, cốc đầu tiên chiếm <var>h</var> mm, '
           'và còn lại <code>H - h</code> mm.',
           ('Mỗi cốc thêm cần thêm <var>e</var> mm.',)],
    notes=['đúng một cốc', 'gần được hai cốc', 'đúng hai cốc', 'một cái kệ rất cao', 'cốc cao, vành mỏng', 'thiếu một mi-li-mét'])
def _(h, e, H):
    if h > H:
        return 0, f'Một cốc cao {h} mm, hơn {H} mm dưới kệ: 0 cốc.'
    x = (H - h) // e
    return x + 1, (f'Cốc đầu tiên chiếm {h} mm, còn lại {H} − {h} = {H - h} mm. Chỗ đó đủ cho thêm {H - h} // {e} = {x} cốc: '
                   f'tổng cộng {x + 1} cốc (cao {h + x * e} mm).')


@vi('c10', 'Kho báu bội số', 'tổng các bội số',
    story='Cô cướp biển Polly cộng tất cả các bội số của <var>k</var> mà cô tìm được từ 1 đến <var>n</var>: k, 2k, 3k, …',
    task='Đọc <var>n</var> và <var>k</var>. In ra tổng tất cả các bội số của <var>k</var> từ 1 đến <var>n</var> (tính cả hai đầu).',
    inp='Hai dòng: <var>n</var>, rồi đến <var>k</var>.', out='Một số nguyên.', lim='0 ≤ n ≤ 10⁹, 1 ≤ k ≤ 10⁹',
    hints=['Có <code>m = n // k</code> bội số: k, 2k, …, m × k. Tổng của chúng là k × (1 + 2 + … + m).',
           ('Và 1 + 2 + … + m bằng <code>m * (m + 1) // 2</code>.',)],
    notes=['không có bội số nào', 'chỉ một bội số', 'từ 1 đến 100', 'một tỉ số', 'các bội số của 7, số lớn', 'k lớn hơn n', 'n bằng 0'])
def _(n, k):
    m = n // k
    if m == 0:
        return 0, f'{k} lớn hơn {n}, nên không có bội số nào để cộng: 0.'
    if m == 1:
        return k, f'Từ 1 đến {n}, chỉ có chính {k} là bội số của {k}: tổng là {k}.'
    s = k * m * (m + 1) // 2
    shown = ' + '.join(str(k * i) for i in range(1, m + 1)) if m <= 4 else f'{k} + {2 * k} + … + {m * k}'
    return s, f'Có {n} // {k} = {m} bội số: {shown} = {k} × ({upto(m)}) = {k} × {m * (m + 1) // 2} = {s}.'
