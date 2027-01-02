# Tiếng Việt cho Thế giới 3, Quần Đảo Cấp Số Cộng (màn c11-c20).
from core import vi, par, upto


@vi('c11', 'Hình vuông que diêm', 'quy luật cấp số cộng',
    story='Bit xếp một hàng hình vuông bằng que diêm. 1 hình vuông cần 4 que, 2 hình vuông cần 7 que, 3 hình vuông cần 10 que: '
          'mỗi hình vuông mới thêm 3 que.',
    task='Đọc số que diêm <var>m</var>. In ra số hình vuông Bit có thể xếp thành một hàng, và số que còn dư.',
    inp='Một số nguyên <var>m</var>.', out='Hai số nguyên trên một dòng.', lim='0 ≤ m ≤ 10⁹',
    hints=['Một hàng <var>k</var> hình vuông dùng <code>3 * k + 1</code> que: một que để bắt đầu, rồi mỗi hình vuông 3 que.',
           ('Với ít hơn 4 que thì không có hình vuông nào. Nếu không, đặt que đầu tiên xuống rồi đếm các nhóm 3 que.',)],
    notes=['không đủ que', 'đúng một hình vuông', 'không có que nào', 'một hình vuông, dư hai que', 'một tỉ que', 'hai hình vuông'])
def _(m):
    if m < 4:
        return [0, m], f'Một hình vuông cần 4 que, nhưng chỉ có {m} que: 0 hình vuông và dư {m} que.'
    k = (m - 1) // 3
    used = 3 * k + 1
    return [k, m - used], (f'{k} hình vuông dùng 3 × {k} + 1 = {used} que, và thêm một hình vuông nữa sẽ cần {used + 3} que. '
                           f'Còn dư: {m} − {used} = {m - used}.')


@vi('c12', 'Hai manh mối', 'tìm a1 và d',
    story='Hai manh mối kho báu nói rằng: “Hòn đá thứ <var>i</var> mang số <var>x</var>” và “Hòn đá thứ <var>j</var> mang số <var>y</var>”. '
          'Các hòn đá tạo thành một cấp số cộng.',
    task='Đọc <var>i</var>, <var>x</var>, <var>j</var>, <var>y</var> (với i &lt; j). In ra số hạng đầu <var>a1</var> và bước nhảy <var>d</var>. '
         'Cả hai đều là số nguyên.',
    inp='Bốn dòng: <var>i</var>, <var>x</var>, <var>j</var>, <var>y</var>.', out='Hai số nguyên trên một dòng: a1 và d.',
    lim='1 ≤ i &lt; j ≤ 1000, −10⁶ ≤ x, y ≤ 10⁶',
    hints=['Từ hòn đá <var>i</var> đến hòn đá <var>j</var> có <code>j - i</code> bước nhảy, và chúng leo được <code>y - x</code>.',
           ('Khi đã biết <var>d</var>, hãy đi lùi từ hòn đá <var>i</var> về hòn đá 1: đó là <code>i - 1</code> bước nhảy lùi.',)],
    notes=['hai hòn đá đầu tiên', 'tất cả giống nhau', 'bắt đầu từ số 0', 'bằng phẳng và ở xa', 'đi xuống', 'hai hòn kề nhau ở rất xa',
           'đi xuống đến 0', 'đi lên đến 0', 'hai manh mối đều âm'])
def _(i, x, j, y):
    d = (y - x) // (j - i)
    a1 = x - (i - 1) * d
    s = f'Đi từ hòn đá {i} đến hòn đá {j} mất {j - i} bước nhảy, leo được {y} − {par(x)} = {y - x}, nên d = {y - x} ÷ {j - i} = {d}.'
    if i == 1:
        return [a1, d], s + f' Hòn đá 1 đã được cho sẵn: a1 = {x}.'
    return [a1, d], s + f' Đi lùi {i - 1} bước nhảy: a1 = {x} − {i - 1} × {par(d)} = {a1}.'


@vi('c13', 'Hòn đá bị mất', 'tìm chỗ trống',
    story='Năm hòn đá tạo thành một cấp số cộng, nhưng một chú cua đã tha mất một trong ba hòn ở giữa. Hòn đầu tiên và hòn cuối cùng vẫn còn đó.',
    task='Đọc bốn hòn đá còn lại, theo thứ tự ban đầu của chúng. In ra số trên hòn đá bị mất.',
    inp='Bốn dòng, mỗi dòng một số, theo thứ tự.', out='Một số nguyên.',
    lim='−10⁶ ≤ mỗi số ≤ 10⁶, và bước nhảy là một số nguyên',
    hints=['Hòn đầu và hòn cuối cách nhau 4 bước nhảy, nên bước nhảy là <code>d = (last - first) // 4</code>.',
           'Đi dọc theo các hòn đá. Chỗ nào khoảng cách giữa hai hòn kề nhau là 2 bước nhảy thay vì 1, thì hòn bị mất nằm ở giữa chỗ đó.',
           ('Kiểm tra từng khoảng cách một:',)],
    notes=['mất hòn thứ tư', 'mất hòn ở giữa', 'tất cả giống nhau', 'đi xuống', 'những hòn đá số âm', 'những bước nhảy lớn', 'mất hòn gần cuối',
           'toàn số âm, đi xuống', 'đi lên qua số 0', 'hòn bị mất mang số 0'])
def _(a, b, c, e):
    d = (e - a) // 4
    s = f'Hòn đầu và hòn cuối cách nhau 4 bước nhảy: d = ({e} − {par(a)}) ÷ 4 = {d}.'
    if d == 0:
        return a, s + f' Vậy hòn nào cũng mang số {a}, kể cả hòn bị mất.'
    for x, y in ((a, b), (b, c), (c, e)):
        if y - x == 2 * d:
            return x + d, s + f' Giữa {x} và {y} khoảng cách là {y - x}, bằng hai bước nhảy, nên hòn bị mất là {x} + {par(d)} = {x + d}.'
    raise AssertionError('no gap found')


@vi('c14', 'Kế hoạch luyện tập', 'số hạng đầu tiên ≥ T',
    story='Huấn luyện viên Rùa chạy <var>a</var> vòng vào ngày 1, và mỗi ngày sau đó chạy thêm <var>d</var> vòng.',
    task='Đọc <var>a</var>, <var>d</var> và mục tiêu <var>T</var>. In ra ngày đầu tiên mà huấn luyện viên Rùa chạy được ít nhất <var>T</var> vòng.',
    inp='Ba dòng: <var>a</var>, <var>d</var>, <var>T</var>.', out='Một số nguyên: số thứ tự của ngày.',
    lim='1 ≤ a ≤ 1000, 1 ≤ d ≤ 1000, 1 ≤ T ≤ 10⁵',
    hints=['Ở đây dùng vòng lặp rất hợp: bắt đầu từ ngày 1 với <var>a</var> vòng, rồi cứ cộng thêm <var>d</var> cho đến khi đạt <var>T</var>.',
           ('Vòng lặp <code>while</code> lặp lại chừng nào điều kiện của nó còn đúng:',)],
    notes=['đạt vừa đúng', 'đạt ngay', 'chậm mà chắc', 'những bước lớn', 'ngày thứ hai', 'đã vượt sẵn'])
def _(a, d, T):
    if a >= T:
        return 1, f'Ngay ngày 1 huấn luyện viên đã chạy {a} vòng, ít nhất là {T}.'
    n = (T - a + d - 1) // d + 1
    return n, (f'Ngày k chạy {a} + (k − 1) × {d} vòng. Ngày {n - 1} chạy {a + (n - 2) * d} vòng, vẫn ít hơn {T}, '
               f'còn ngày {n} chạy {a + (n - 1) * d} vòng, ít nhất là {T}.')


@vi('c15', 'Mục tiêu heo đất', 'tổng cấp số cộng ≥ P',
    story='Bit để dành <var>a</var> xu trong tuần 1, và mỗi tuần để dành nhiều hơn tuần trước <var>d</var> xu.',
    task='Đọc <var>a</var>, <var>d</var> và giá <var>P</var> của một món đồ chơi. In ra tuần đầu tiên mà sau tuần đó, '
         'tổng số tiền để dành của Bit ít nhất là <var>P</var>.',
    inp='Ba dòng: <var>a</var>, <var>d</var>, <var>P</var>.', out='Một số nguyên: số thứ tự của tuần.',
    lim='1 ≤ a ≤ 100, 0 ≤ d ≤ 100, 1 ≤ P ≤ 10⁵',
    hints=['Giữ hai số trong một vòng lặp: số tiền Bit để dành tuần này, và tổng số tiền đến lúc này.',
           ('Mỗi tuần, số tiền để dành tăng thêm <var>d</var>, và tổng tăng thêm số tiền của tuần đó.',)],
    notes=['vừa đủ', 'tuần đầu tiên', 'mỗi tuần một xu', 'tiền để dành tăng dần', 'giàu ngay từ đầu', 'tuần thứ tư'])
def _(a, d, P):
    week, save, total = 1, a, a
    while total < P:
        week += 1
        save += d
        total += save
    if week == 1:
        return 1, f'Sau tuần 1 Bit có {a} xu, đã ít nhất là {P}.'
    prev = total - save
    return week, (f'Sau tuần {week - 1} Bit có {prev} xu, ít hơn {P}. Trong tuần {week} Bit để dành thêm {save} xu: '
                  f'{prev} + {save} = {total}, ít nhất là {P}.')


@vi('c16', 'Ốc sên leo giếng', 'suy nghĩ kỹ',
    story='Một chú ốc sên ở đáy một cái giếng sâu <var>h</var> mét. Mỗi ngày nó leo lên <var>u</var> mét và mỗi đêm lại tụt xuống <var>v</var> mét.',
    task='Đọc <var>h</var>, <var>u</var> và <var>v</var>. In ra ngày mà ốc sên lên tới miệng giếng. Một khi đã lên tới miệng giếng trong ngày, '
         'nó ra ngoài và không bao giờ tụt xuống nữa.',
    inp='Ba dòng: <var>h</var>, <var>u</var>, <var>v</var>.', out='Một số nguyên: số thứ tự của ngày.',
    lim='0 ≤ v &lt; u ≤ 1000, 1 ≤ h ≤ 10⁵',
    hints=['Hãy mô phỏng! Mỗi ngày: leo lên <var>u</var>. Nếu ốc sên đã lên tới miệng giếng thì dừng. Nếu không, ban đêm nó tụt xuống <var>v</var>.',
           ('Cẩn thận thứ tự: kiểm tra miệng giếng ngay sau khi leo, trước khi tụt.',)],
    notes=['ra ngoài ngay ngày đầu', 'ra ngoài vào ngày thứ hai', 'vừa đúng vào ngày thứ hai', 'một cái giếng rất sâu', 'một trăm mét',
           'chậm mà chắc', 'không bao giờ tụt xuống', 'không tụt, vừa đúng ba ngày'])
def _(h, u, v):
    if u >= h:
        return 1, f'Ngày 1 ốc sên leo được {u} mét, đủ cho một cái giếng sâu {h} mét.'
    k = (h - u + (u - v) - 1) // (u - v) + 1
    start = (k - 1) * (u - v)
    return k, (f'Mỗi ngày và đêm trọn vẹn đưa ốc sên lên {u} − {v} = {u - v} m. Ngày {k} bắt đầu ở {start} m, '
               f'và leo {u} m thì tới {start + u} m, ít nhất là {h}: ra ngoài vào ngày {k}.')


@vi('c17', 'Tam giác số', 'tổng 1 + 2 + …',
    story='Bit viết các số 1, 2, 3, … thành một tam giác: hàng 1 là “1”, hàng 2 là “2 3”, hàng 3 là “4 5 6”, hàng 4 là “7 8 9 10”, '
          'cứ thế tiếp tục.',
    task='Đọc số thứ tự hàng <var>n</var>. In ra số đầu tiên và số cuối cùng của hàng đó.',
    inp='Một số nguyên <var>n</var>.', out='Hai số nguyên trên một dòng.', lim='1 ≤ n ≤ 10⁶',
    hints=['Hàng <var>k</var> có <var>k</var> số. Vậy các hàng 1 đến <var>n</var> chứa tổng cộng 1 + 2 + … + n số.',
           ('Số cuối cùng của hàng <var>n</var> chính là tổng đó. Hàng <var>n</var> có <var>n</var> số, '
            'nên đếm lùi lại để tìm số đầu tiên của nó.',)],
    notes=['hàng trên cùng', 'hàng hai', 'hàng mười', 'hàng một nghìn', 'hàng một triệu'])
def _(n):
    last = n * (n + 1) // 2
    first = last - n + 1
    if n == 1:
        return [1, 1], 'Hàng 1 chỉ có số 1, nên nó bắt đầu và kết thúc bằng 1.'
    return [first, last], (f'Các hàng 1 đến {n} chứa {upto(n)} = {last} số, nên hàng {n} kết thúc bằng {last}. '
                           f'Hàng đó có {n} số, nên nó bắt đầu từ {last} − {n} + 1 = {first}.')


@vi('c18', 'Những hòn đá chẵn', 'quy luật chẵn lẻ',
    story='Một con đường có <var>n</var> hòn đá mang các số a, a + d, a + 2d, … Chú ếch chỉ đáp xuống những hòn đá mang số chẵn.',
    task='Đọc <var>a</var>, <var>d</var> và <var>n</var>. In ra có bao nhiêu hòn trong <var>n</var> hòn đá mang số chẵn.',
    inp='Ba dòng: <var>a</var>, <var>d</var>, <var>n</var>.', out='Một số nguyên.', lim='−10⁹ ≤ a, d ≤ 10⁹, 1 ≤ n ≤ 10⁹',
    hints=['Nếu <var>d</var> chẵn, cộng nó vào không bao giờ biến số chẵn thành số lẻ: mọi hòn đá đều giống hòn đầu tiên.',
           'Nếu <var>d</var> lẻ, các hòn đá thay phiên nhau: chẵn, lẻ, chẵn, lẻ, … (hoặc lẻ, chẵn, lẻ, …).',
           ('Khi thay phiên nhau, khoảng một nửa là số chẵn. Khi <var>n</var> lẻ, bên nào được thêm một hòn?',)],
    notes=['toàn số chẵn', 'bắt đầu bằng số lẻ, thay phiên nhau', 'bắt đầu bằng số lẻ, số hòn đá lẻ', 'toàn số 0', 'lẻ mãi mãi',
           'chỉ một hòn đá', 'số âm lẻ', 'toàn số âm chẵn', 'đi xuống, thay phiên nhau', 'số âm, thay phiên nhau', 'bắt đầu từ 0'])
def _(a, d, n):
    if d % 2 == 0:
        if a % 2 == 0:
            return n, f'Bước nhảy {d} là số chẵn, nên hòn nào cũng chẵn, giống hòn đầu tiên ({a}): cả {n} hòn.'
        return 0, f'Bước nhảy {d} là số chẵn, nên hòn nào cũng lẻ, giống hòn đầu tiên ({a}): 0 hòn chẵn.'
    if a % 2 == 0:
        c = (n + 1) // 2
        return c, f'Bước nhảy {d} là số lẻ, nên các hòn đá lần lượt chẵn, lẻ, chẵn, … Các hòn 1, 3, 5, … là số chẵn: {c} trong {n} hòn.'
    c = n // 2
    return c, f'Bước nhảy {d} là số lẻ, nên các hòn đá lần lượt lẻ, chẵn, lẻ, … Các hòn 2, 4, 6, … là số chẵn: {c} trong {n} hòn.'


@vi('c19', 'Hòn đá đầu tiên bí mật', 'tổng cấp số cộng ngược',
    story='Nhà vua của hòn đảo nhớ tổng <var>S</var> của <var>n</var> hòn đá đầu tiên và bước nhảy <var>d</var>, nhưng lại quên mất hòn đá đầu tiên!',
    task='Đọc <var>n</var>, <var>d</var> và <var>S</var>. <var>n</var> số hạng đầu tiên của một cấp số cộng có bước nhảy <var>d</var> '
         'cộng lại bằng <var>S</var>. In ra số hạng đầu tiên. Nó luôn là một số nguyên.',
    inp='Ba dòng: <var>n</var>, <var>d</var>, <var>S</var>.', out='Một số nguyên.',
    lim='1 ≤ n ≤ 1000, −1000 ≤ d ≤ 1000, −10⁹ ≤ S ≤ 10⁹',
    hints=['Không tính số hạng đầu, riêng các bước nhảy cộng thêm 0 + d + 2d + … + (n − 1) × d, tức là <code>d * n * (n - 1) // 2</code>.',
           ('Lấy <var>S</var> trừ đi phần đó. Phần còn lại là <var>n</var> lần số hạng đầu tiên.',)],
    notes=['chỉ một hòn đá', 'không có bước nhảy', 'từ 1 đến 100', 'đi xuống', 'một tổng khổng lồ', 'bắt đầu bằng số âm'])
def _(n, d, S):
    extra = d * n * (n - 1) // 2
    a1 = (S - extra) // n
    if n == 1:
        return S, f'Chỉ có một hòn đá, nên nó chính là cả tổng: {S}.'
    return a1, (f'Các bước nhảy cộng thêm {par(d)} × ({upto(n - 1, 0)}) = {extra}. Phần còn lại, {S} − {par(extra)} = {S - extra}, '
                f'là {n} lần hòn đá đầu tiên: {S - extra} ÷ {n} = {a1}.')


@vi('c20', 'Cuộc đua để dành', 'hai tổng',
    story='Ann để dành <var>a</var> xu vào ngày 1, và mỗi ngày sau đó để dành nhiều hơn <var>d</var> xu. Ben để dành đúng <var>b</var> xu mỗi ngày. Số xu âm nghĩa là lấy bớt tiền ra.',
    task='Đọc <var>a</var>, <var>d</var>, <var>b</var> và <var>n</var>. Sau <var>n</var> ngày, in ra <b>ANN</b> nếu tổng số tiền Ann để dành nhiều hơn, '
         '<b>BEN</b> nếu Ben để dành nhiều hơn, hoặc <b>TIE</b> nếu hai bạn để dành bằng nhau.',
    inp='Bốn dòng: <var>a</var>, <var>d</var>, <var>b</var>, <var>n</var>.', out='ANN, BEN hoặc TIE.',
    lim='−1000 ≤ a, d, b ≤ 1000, 1 ≤ n ≤ 1000',
    hints=['Số tiền để dành của Ann tạo thành một cấp số cộng, nên tổng của Ann là <code>n * (2 * a + (n - 1) * d) // 2</code>.',
           ('Tổng của Ben thì đơn giản hơn nhiều!',)],
    notes=['Ann đều đặn', 'Ben bỏ xa', 'hòa vào ngày 11', 'hòa ngay ngày đầu', 'Ann tăng nhanh', 'Ben nhỉnh hơn một chút',
           'Ann để dành ngày càng ít', 'hòa ở mức 0', 'cả hai đều lấy tiền ra', 'Ben không để dành gì'])
def _(a, d, b, n):
    A = n * (2 * a + (n - 1) * d) // 2
    B = n * b
    last = a + (n - 1) * d
    ann = f'Ann: {a}' if n == 1 else f'Ann: {a} + … + {par(last)} = {n} × ({a} + {par(last)}) ÷ 2 = {A}'
    s = f'{ann}. Ben: {n} × {par(b)} = {B}.'
    if A > B:
        return 'ANN', s + ' Ann có nhiều hơn: ANN.'
    if B > A:
        return 'BEN', s + ' Ben có nhiều hơn: BEN.'
    return 'TIE', s + ' Bằng nhau: TIE.'
