# Tiếng Việt cho Thế giới 4, Thiên Hà Cấp Số Nhân (màn d1-d10).
from fractions import Fraction
from core import vi, chain, par


@vi('d1', 'Vi khuẩn vũ trụ', 'nhân đôi',
    story='Một phòng thí nghiệm vũ trụ nuôi những con vi khuẩn phát sáng thân thiện. Mỗi giờ, mỗi con tách làm đôi, nên cả đàn tăng gấp đôi.',
    task='Đàn vi khuẩn bắt đầu với <var>a</var> con. Đọc <var>a</var> và số giờ <var>n</var>, rồi in ra số vi khuẩn sau <var>n</var> giờ.',
    inp='Hai dòng: <var>a</var>, rồi đến <var>n</var>.', out='Một số nguyên.', lim='0 ≤ a ≤ 1000, 0 ≤ n ≤ 60',
    hints=['Sau 1 giờ có a × 2 con, sau 2 giờ có a × 2 × 2 con, sau 3 giờ có a × 2 × 2 × 2 con …',
           ('Nhân với 2 một lần cho mỗi giờ. Dùng vòng lặp, hoặc toán tử lũy thừa: <code>2 ** 3</code> là 2 × 2 × 2 = 8.',)],
    notes=['một giờ', 'mười giờ', 'một đàn khổng lồ', 'ba giờ', 'sáu mươi giờ', 'chưa có con nào', 'chưa có con nào, chưa có giờ nào'])
def _(a, n):
    v = a * 2 ** n
    if a == 0:
        return 0, 'Không có con vi khuẩn nào để tách đôi, nên vẫn là 0.'
    if n == 0:
        return a, f'Chưa có thời gian trôi qua, nên vẫn có {a} con vi khuẩn.'
    if n <= 4:
        return v, f'Mỗi giờ nhân đôi: {chain([a * 2 ** i for i in range(n + 1)])}. Tức là {a} × 2 ** {n} = {v}.'
    return v, f'Nhân đôi {n} lần là nhân với 2 ** {n} = {2 ** n}: {a} × {2 ** n} = {v}.'


@vi('d2', 'Hai ngôi sao tiếp theo', 'tìm công bội',
    story='Hai ngôi sao liền nhau mang các số <var>a</var> và <var>b</var>. Trong chòm sao này, số của mỗi ngôi sao bằng số của ngôi sao trước nó '
          'nhân với cùng một số.',
    task='Đọc <var>a</var> và <var>b</var>, hai số hạng đầu tiên của một cấp số nhân. Công bội là một số nguyên, có thể âm hoặc bằng 0. In ra hai số hạng tiếp theo.',
    inp='Hai dòng: <var>a</var>, rồi đến <var>b</var>.', out='Hai số nguyên trên một dòng.', lim='−10⁶ ≤ a, b ≤ 10⁶, a ≠ 0, và b chia hết cho a',
    hints=['Trong cấp số nhân, lần nào bạn cũng <b>nhân</b> với cùng một số. Số đó là công bội <code>q = b // a</code>.',
           ('Mỗi ngôi sao tiếp theo bằng ngôi sao trước nó nhân với <var>q</var>.',)],
    notes=['lũy thừa của 10', 'nhân đôi', 'một công bội khổng lồ', 'nhân bốn', 'luôn như nhau', 'công bội âm', 'bắt đầu từ số âm', 'toàn số âm',
           'công bội −1', 'công bội 0'])
def _(a, b):
    q = b // a
    c = b * q
    if q == 1:
        return [b, b], f'Công bội là {b} ÷ {par(a)} = 1, nên ngôi sao nào cũng như nhau: {b} và {b}.'
    return [c, c * q], f'Công bội là {b} ÷ {par(a)} = {q}. Tiếp theo: {b} × {par(q)} = {c}, rồi {c} × {par(q)} = {c * q}.'


@vi('d3', 'Hạt gạo trên bàn cờ', 'lũy thừa của 2',
    story='Một truyền thuyết xưa kể rằng: một nhà thông thái xin nhà vua 1 hạt gạo cho ô đầu tiên của bàn cờ, 2 hạt cho ô thứ hai, '
          '4 hạt cho ô thứ ba, cứ mỗi ô lại gấp đôi. Nhà vua bật cười… lúc đầu thôi!',
    task='Đọc số thứ tự ô <var>n</var>. In ra số hạt gạo trên ô <var>n</var>, và tổng số hạt gạo trên các ô từ 1 đến <var>n</var>.',
    inp='Một số nguyên <var>n</var>.', out='Hai số nguyên trên một dòng.', lim='1 ≤ n ≤ 64',
    hints=['Ô <var>n</var> có <code>2 ** (n - 1)</code> hạt gạo. Ô 1 có 2 ** 0 = 1 hạt.',
           'Hãy nhìn các tổng: 1, 1 + 2 = 3, 1 + 2 + 4 = 7, 1 + 2 + 4 + 8 = 15. Mỗi tổng ít hơn ô tiếp theo đúng 1!',
           ('Vậy tổng cũng có đường tắt. Hoặc bạn có thể cộng các ô lại bằng vòng lặp.',)],
    notes=['ô thứ hai', 'ô thứ mười', 'nửa bàn cờ', 'ô cuối cùng', 'ô thứ năm'])
def _(n):
    g, t = 2 ** (n - 1), 2 ** n - 1
    if n == 1:
        return [1, 1], 'Ô 1 có 1 hạt gạo, và đó cũng là toàn bộ tổng cho đến lúc này.'
    if n <= 4:
        return [g, t], f'Ô {n} có 2 ** {n - 1} = {g} hạt gạo. Tổng: {" + ".join(str(2 ** i) for i in range(n))} = {t}.'
    return [g, t], f'Ô {n} có 2 ** {n - 1} = {g} hạt gạo. Tổng: 1 + 2 + 4 + … + {g} = {t}, ít hơn 2 × {g} đúng 1.'


@vi('d4', 'Xu hướng các ngôi sao', 'kiểm tra CSN không cần phân số',
    story='Một kính thiên văn đo ba ngôi sao liền nhau. Chúng có tạo thành một cấp số nhân không? Và cấp số đó đang tăng hay đang giảm?',
    task='Đọc ba số <var>a</var>, <var>b</var>, <var>c</var>. Nếu chúng không phải cấp số nhân, hoặc nếu có số bằng 0, in ra <b>NONE</b>. Nếu phải, in ra '
         '<b>UP</b> nếu các số tăng dần, <b>DOWN</b> nếu chúng giảm dần, <b>SAME</b> nếu tất cả bằng nhau, và <b>ZIGZAG</b> nếu chúng nhảy qua lại giữa số dương và số âm.',
    inp='Ba dòng: <var>a</var>, <var>b</var>, <var>c</var>.', out='NONE, UP, DOWN, SAME hoặc ZIGZAG.', lim='−10⁶ ≤ a, b, c ≤ 10⁶',
    hints=['Ba số là cấp số nhân khi b ÷ a bằng c ÷ b. Công bội có thể là phân số: 4, 6, 9 là cấp số nhân, '
           'vì mỗi số gấp 1,5 lần số trước nó.',
           'Nhân cả hai vế với a × b là phân số biến mất: <code>b * b == a * c</code>. Chỉ toàn số nguyên, nên không lo chuyện làm tròn!',
           'Hai cái bẫy: 0, 0, 5 qua được phép kiểm tra đó, nhưng không có công bội nào biến 0 thành 5. Còn 2, −6, 18 là cấp số nhân với công bội −3, '
           'tức là ZIGZAG: <code>a * b</code> là số âm.',
           ('Sau đó so sánh <var>a</var> và <var>b</var> để tìm hướng.',)],
    notes=['tất cả bằng nhau', 'công bội 1,5', 'giảm theo một phân số', 'cấp số cộng, không phải cấp số nhân', 'gần như bằng nhau',
           'một công bội khổng lồ', 'lại một cấp số cộng', 'công bội âm', 'zigzag nhỏ dần', 'số âm, giảm dần', 'số âm, tăng dần',
           'số âm, tất cả bằng nhau', 'số cuối sai dấu', 'toàn số 0', 'hai số 0 rồi một số khác', 'một số rồi hai số 0',
           'một số âm rồi hai số 0'])
def _(a, b, c):
    if a * b * c == 0:
        return 'NONE', 'Có một số bằng 0, và khi đó đáp án luôn là NONE.'
    if b * b != a * c:
        return 'NONE', f'{b} × {par(b)} = {b * b}, nhưng {a} × {par(c)} = {a * c}. Hai số khác nhau, nên đây không phải cấp số nhân: NONE.'
    r = Fraction(b, a)
    s = f'{b} × {par(b)} = {b * b} và {a} × {par(c)} = {a * c}: bằng nhau, nên đây là cấp số nhân với công bội {r}'
    if r < 0:
        return 'ZIGZAG', s + '. Công bội âm làm đổi dấu ở mỗi bước: ZIGZAG.'
    if b > a:
        return 'UP', s + f'. {b} > {a}, nên nó tăng: UP.'
    if b < a:
        return 'DOWN', s + f'. {b} < {a}, nên nó giảm: DOWN.'
    return 'SAME', s + '. Số nào cũng như nhau: SAME.'


@vi('d5', 'Cúp Thiên Hà', 'chia đôi',
    story='<var>n</var> đội vũ trụ thi đấu một giải cúp loại trực tiếp. Mỗi vòng, các đội bắt cặp, mỗi cặp đấu một trận, và đội thua phải về nhà. '
          'Đội cuối cùng còn lại giành cúp.',
    task='Đọc <var>n</var>. Nó luôn là một lũy thừa của 2: 1, 2, 4, 8, … In ra số vòng đấu và tổng số trận đấu.',
    inp='Một số nguyên <var>n</var>.', out='Hai số nguyên trên một dòng.', lim='1 ≤ n ≤ 2³⁰, n là một lũy thừa của 2',
    hints=['Mỗi vòng làm số đội giảm đi một nửa. Đếm xem phải chia đôi bao nhiêu lần mới còn 1 đội.',
           'Với số trận đấu có một đường tắt thông minh: mỗi trận đưa đúng một đội về nhà, và mọi đội trừ đội vô địch đều về nhà một lần.',
           ('Đếm số vòng bằng một vòng lặp:',)],
    notes=['chỉ có trận chung kết', 'bán kết', 'sáu mươi bốn đội', 'khoảng một nghìn đội', 'khoảng một tỉ đội'])
def _(n):
    if n == 1:
        return [0, 0], 'Chỉ có một đội, nên đội đó giành cúp mà không cần thi đấu: 0 vòng và 0 trận.'
    r = n.bit_length() - 1
    return [r, n - 1], (f'Số đội giảm một nửa sau mỗi vòng: {chain([n >> i for i in range(r + 1)])}. Đó là {r} vòng. '
                        f'Mỗi trận đưa một đội về nhà, và có {n} − 1 = {n - 1} đội phải về: {n - 1} trận.')


@vi('d6', 'Thám tử lũy thừa', 'chia khi còn chia được',
    story='Thám tử Bit kiểm tra xem một số có phải là lũy thừa của <var>q</var> không: 1, q, q × q, q × q × q, …',
    task='Đọc <var>x</var> và <var>q</var>. Nếu <var>x</var> bằng q<sup>m</sup> với một số nguyên m ≥ 0 nào đó, in ra <b>YES</b> và <var>m</var>. '
         'Nếu không, in ra <b>NO</b>.',
    inp='Hai dòng: <var>x</var>, rồi đến <var>q</var>.', out='YES và một số (ví dụ YES 4), hoặc NO.', lim='−10¹⁸ ≤ x ≤ 10¹⁸, 2 ≤ q ≤ 1000',
    hints=['Gỡ ngược các lũy thừa: cứ chia <var>x</var> cho <var>q</var> chừng nào còn chia hết, và đếm số lần chia.',
           'Nếu cuối cùng còn đúng 1, thì <var>x</var> là một lũy thừa của <var>q</var>. Nếu còn lại số khác thì không phải. '
           'Và nhớ rằng: 1 = q ** 0.',
           'Một cái bẫy: 0 chia hết cho mọi số, nên với x = 0, <code>while x % q == 0</code> sẽ không bao giờ dừng. Chỉ lặp tiếp khi <code>x &gt; 1</code>. '
           'Lũy thừa của <var>q</var> không bao giờ bằng 0 và không bao giờ âm.',
           ('Viết bằng code:',)],
    notes=['1 cũng là một lũy thừa', 'chính là q', '2 mũ 10', 'một tỉ tỉ', 'một tỉ tỉ, chia cho 100', 'suýt nữa thì đúng', 'một số lẻ',
           'số 0 không phải lũy thừa', 'một lũy thừa có dấu trừ', 'trừ một'])
def _(x, q):
    if x <= 0:
        return 'NO', f'Các lũy thừa của {q} là 1, {q}, {q * q}, … Không có lũy thừa nào {"bằng 0" if x == 0 else "là số âm"}: NO.'
    if x == 1:
        return 'YES 0', f'1 = {q} ** 0, nên nó là một lũy thừa của {q}: YES 0.'
    m, y, st = 0, x, [x]
    while y % q == 0:
        y //= q
        m += 1
        st.append(y)
    if y == 1:
        return f'YES {m}', f'Chia cho {q} hết lần này đến lần khác: {chain(st)}. Ta đến được 1 sau {m} lần chia, nên {x} = {q} ** {m}.'
    if m == 0:
        return 'NO', f'{x} không chia hết cho {q}, và nó không phải là 1: NO.'
    return 'NO', f'Chia cho {q} hết lần này đến lần khác: {chain(st)}. Đến đây {y} không chia hết cho {q}, và nó không phải là 1: NO.'


@vi('d7', 'Cắt đôi sợi dây', 'chừng nào còn chẵn',
    story='Một sợi dây vũ trụ dài <var>n</var> mét. Chừng nào độ dài của nó còn là số chẵn, Bit cắt nó ra đúng hai nửa và vứt đi một nửa.',
    task='Đọc <var>n</var>. In ra số lần Bit cắt, và độ dài của sợi dây lúc cuối (khi nó là số lẻ).',
    inp='Một số nguyên <var>n</var>.', out='Hai số nguyên trên một dòng.', lim='1 ≤ n ≤ 10¹⁸',
    hints=['Dùng một vòng lặp <code>while</code> chạy tiếp chừng nào <code>n % 2 == 0</code>.',
           ('Mỗi lần qua vòng lặp, cắt đôi sợi dây và đếm thêm một lần cắt.',)],
    notes=['một mét', 'hai mét', 'một lũy thừa của 2', 'một sợi dây khổng lồ', 'chín mươi sáu mét', 'sáu mét'])
def _(n):
    c, y, st = 0, n, [n]
    while y % 2 == 0:
        y //= 2
        c += 1
        st.append(y)
    if c == 0:
        return [0, n], f'{n} đã là số lẻ, nên Bit không cắt lần nào: 0 lần cắt và {n} mét.'
    return [c, y], f'{chain(st)}: đó là {c} lần cắt, và {y} là số lẻ, nên Bit dừng lại.'


@vi('d8', 'Bữa tiệc vi khuẩn', 'lần đầu tiên ≥ T',
    story='Phòng thí nghiệm vũ trụ cần ít nhất <var>T</var> con vi khuẩn phát sáng cho một buổi trình diễn ánh sáng. '
          'Đàn vi khuẩn bắt đầu với <var>a</var> con và cứ mỗi giờ lại tăng gấp đôi.',
    task='Đọc <var>a</var> và <var>T</var>. In ra số giờ ít nhất để đàn vi khuẩn có ít nhất <var>T</var> con.',
    inp='Hai dòng: <var>a</var>, rồi đến <var>T</var>.', out='Một số nguyên.', lim='1 ≤ a ≤ 1000, 0 ≤ T ≤ 10¹⁸',
    hints=['Mô phỏng: chừng nào vi khuẩn còn chưa đủ, nhân đôi chúng và đếm thêm một giờ.',
           ('Nếu đàn vi khuẩn đã đủ lớn, đáp án là 0 giờ.',)],
    notes=['vừa đủ', 'nhiều hơn đúng một con', 'một buổi trình diễn khổng lồ', 'đã đủ sẵn', 'một giờ', 'một lũy thừa của 2',
           'không có buổi trình diễn nào'])
def _(a, T):
    if a >= T:
        return 0, f'Đàn vi khuẩn đã có {a} con, ít nhất là {T}: 0 giờ.'
    h, x, st = 0, a, [a]
    while x < T:
        x *= 2
        h += 1
        st.append(x)
    return h, f'Nhân đôi: {chain(st)}. Sau {h - 1} giờ có {x // 2} con, ít hơn {T}. Sau {h} giờ có {x} con, ít nhất là {T}.'


@vi('d9', 'Vàng của rồng', 'tăng 10%',
    story='Một con rồng vũ trụ gửi <var>m</var> đồng tiền vàng ở một ngân hàng cộng thêm 10% mỗi năm, nhưng chỉ tính bằng đồng nguyên: '
          'mỗi năm ngân hàng cộng thêm m // 10 đồng. Nếu <var>m</var> âm thì con rồng đang nợ ngân hàng, và khoản nợ tăng theo đúng quy tắc đó.',
    task='Đọc <var>m</var> và số năm <var>y</var>. In ra số đồng tiền con rồng có sau <var>y</var> năm.',
    inp='Hai dòng: <var>m</var>, rồi đến <var>y</var>.', out='Một số nguyên.', lim='−10⁶ ≤ m ≤ 10⁶, 0 ≤ y ≤ 100',
    hints=['10% được tính lại mỗi năm, từ số tiền mới. Vì vậy ngân hàng không cộng thêm cùng một số mỗi năm!',
           'Trong Python, <code>//</code> luôn làm tròn xuống, nên với số âm thì càng xa số 0: <code>-5 // 10</code> bằng −1, không phải 0.',
           ('Một vòng lặp sẽ lo việc này, mỗi vòng là một năm.',)],
    notes=['một năm', 'không có thời gian trôi qua', 'một trăm năm', 'tăng rất ít', 'khởi đầu chậm chạp', 'mười năm', 'tài khoản trống rỗng',
           'con rồng đang nợ', 'khoản nợ nhỏ cũng tăng'])
def _(m, y):
    if y == 0:
        return m, f'Không có năm nào trôi qua, nên con rồng vẫn có {m} đồng.'
    if 0 <= m < 10:
        return m, f'{m} // 10 = 0, nên năm này qua năm khác ngân hàng không cộng thêm gì: vẫn là {m} đồng.'
    st, x = [m], m
    for _ in range(y):
        x += x // 10
        st.append(x)
    s = f'Mỗi năm cộng thêm một phần mười, làm tròn xuống: {chain(st)}. Sau {y} năm con rồng '
    return x, s + (f'có {x} đồng.' if x > 0 else f'nợ {-x} đồng: {x}.')


@vi('d10', 'Ngược dòng thời gian', 'gỡ ngược phép nhân',
    story='Một ngôi sao thần kỳ mang một con số, và mỗi đêm nó nhân số đó với <var>q</var>. Vào đêm thứ <var>n</var> nó mang số <var>x</var>. '
          'Vào đêm thứ 1 nó mang số nào?',
    task='Đọc <var>x</var>, <var>q</var> và <var>n</var>: số hạng thứ <var>n</var> của một cấp số nhân có công bội <var>q</var> là <var>x</var>. '
         'In ra số hạng đầu tiên. Nó luôn là một số nguyên.',
    inp='Ba dòng: <var>x</var>, <var>q</var>, <var>n</var>.', out='Một số nguyên.', lim='−10¹⁸ ≤ x ≤ 10¹⁸, −10 ≤ q ≤ 10, q ≠ 0, 1 ≤ n ≤ 60',
    hints=['Từ đêm 1 đến đêm <var>n</var>, ngôi sao được nhân với <var>q</var> đúng <code>n - 1</code> lần.',
           ('Gỡ ngược tất cả các phép nhân đó bằng một phép chia. Dùng <code>//</code> để giữ số nguyên.',)],
    notes=['lùi hẳn về 1', 'lũy thừa của 3', 'lùi một đêm', 'mười một đêm', 'hàng nghìn', 'một số âm', 'công bội âm', 'cả hai đều âm', 'luôn bằng 0',
           'công bội −1'])
def _(x, q, n):
    if n == 1:
        return x, f'Đêm 1 chính là đêm ta đã biết, nên số hạng đầu tiên là chính {x}.'
    p = q ** (n - 1)
    return x // p, (f'Từ đêm 1 đến đêm {n} có {n - 1} đêm nhân với {q}: tổng cộng là × {par(q)} ** {n - 1} = × {par(p)}. '
                    f'Gỡ ngược lại: {x} ÷ {par(p)} = {x // p}.')
