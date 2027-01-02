# Tiếng Việt cho Thế giới 4, Thiên Hà Cấp Số Nhân (màn d11-d20).
from core import vi, chain


@vi('d11', 'Tin đồn tên lửa', 'tổng cấp số nhân',
    story='Trên một trạm vũ trụ, Bit kể một tin đồn vào phút thứ 0. Mỗi phút, mỗi phi hành gia vừa nghe tin đồn trong phút trước '
          'lại kể cho <var>q</var> phi hành gia chưa biết.',
    task='Đọc <var>q</var> và <var>n</var>. In ra số phi hành gia biết tin đồn sau <var>n</var> phút. Tính cả Bit nữa!',
    inp='Hai dòng: <var>q</var>, rồi đến <var>n</var>.', out='Một số nguyên.', lim='0 ≤ q ≤ 10, 0 ≤ n ≤ 30',
    hints=['Phút 1 có thêm q phi hành gia mới, phút 2 có thêm q × q, phút 3 có thêm q × q × q …',
           ('Giữ hai số: nhóm mới nhất và tổng đến lúc này.',)],
    notes=['mỗi người kể cho một bạn', 'một phút', 'một trạm vũ trụ rất đông đúc', 'ba mươi phút', 'mỗi người kể cho năm bạn',
           'chưa có thời gian trôi qua', 'không ai kể lại', 'chưa có thời gian, cũng không kể cho ai'])
def _(q, n):
    if n == 0:
        return 1, 'Chưa có phút nào trôi qua, nên chỉ mình Bit biết: 1.'
    if q == 0:
        return 1, 'Không ai kể lại tin đồn, nên chỉ mình Bit biết: 1.'
    if q == 1:
        return n + 1, f'Mỗi phút chỉ có 1 phi hành gia mới nghe được: Bit + {n} = {n + 1}.'
    terms = [q ** i for i in range(n + 1)]
    t = sum(terms)
    shown = ' + '.join(map(str, terms)) if n <= 4 else f'1 + {q} + {q * q} + … + {terms[-1]}'
    return t, f'Bit, rồi đến các nhóm mới: {shown} = {t}.'


@vi('d12', 'Hộp lũy thừa lớn nhất', 'lũy thừa của 2',
    story='Cửa hàng vũ trụ bán những hộp kẹo có 1, 2, 4, 8, 16, … viên: mọi lũy thừa của 2. Bit được lấy một hộp có nhiều nhất <var>n</var> viên kẹo.',
    task='Đọc <var>n</var>. In ra lũy thừa lớn nhất của 2 không vượt quá <var>n</var>.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='1 ≤ n ≤ 10¹⁸',
    hints=['Bắt đầu với <code>p = 1</code> và cứ nhân đôi, nhưng chỉ khi hộp nhân đôi vẫn còn vừa.',
           ('Kiểm tra trước khi nhân đôi: <code>p * 2</code> có còn không vượt quá <var>n</var> không?',)],
    notes=['một viên kẹo', 'hai viên kẹo', 'ba viên kẹo', 'một tỉ tỉ viên kẹo', 'ngay dưới 1024', 'ngay trên 1024'])
def _(n):
    p = 1 << (n.bit_length() - 1)
    if p == n:
        return p, f'Chính {n} là một lũy thừa của 2, nên hộp lớn nhất là {n}.'
    return p, f'{p} không vượt quá {n}, nhưng lũy thừa tiếp theo, {2 * p}, thì quá lớn. Vậy hộp lớn nhất là {p}.'


@vi('d13', 'Chữ số cuối của 2ⁿ', 'quy luật lặp lại',
    story='Bit muốn biết chữ số cuối cùng của 2<sup>n</sup>. Nhưng <var>n</var> có thể lên tới một tỉ, và 2 ** 1000000000 có khoảng 300 triệu chữ số!',
    task='Đọc <var>n</var> và in ra chữ số cuối cùng của 2<sup>n</sup>.',
    inp='Một số nguyên <var>n</var>.', out='Một chữ số.', lim='0 ≤ n ≤ 10⁹',
    hints=['Viết ra các lũy thừa đầu tiên của 2: 2, 4, 8, 16, 32, 64, 128, 256, … Chỉ nhìn vào chữ số cuối cùng. Bạn thấy gì?',
           'Các chữ số cuối lần lượt là 2, 4, 8, 6, 2, 4, 8, 6, … Quy luật lặp lại sau mỗi 4 bước, nên <code>n % 4</code> cho biết '
           'bạn đang ở đâu trong quy luật. Chỉ có 2<sup>0</sup> = 1 là khác: nó đứng trước quy luật.',
           ('Ghép mỗi số dư với chữ số của nó. Cẩn thận: số dư 0 nghĩa là vị trí thứ 4 của quy luật.',)],
    notes=['lũy thừa thứ nhất', 'lũy thừa thứ hai', 'lũy thừa thứ ba', '2 mũ 10', 'một tỉ', 'một tỉ trừ một', '2 mũ 0'])
def _(n):
    r = n % 4
    d = {1: 2, 2: 4, 3: 8, 0: 6}[r] if n else 1
    if n <= 10:
        return d, f'2 ** {n} = {2 ** n}, có chữ số cuối là {d}.'
    return d, f'Các chữ số cuối lặp lại 2, 4, 8, 6. {n} % 4 = {r}, nên ta đang ở vị trí {r if r else 4} của quy luật: {d}.'


@vi('d14', 'Dấu của ngôi sao', 'lũy thừa chẵn và lẻ',
    story='Năng lượng của một ngôi sao kỳ lạ tuân theo một cấp số nhân có số hạng đầu <var>a</var> và công bội <var>q</var>. Cả hai đều có thể âm, và cả hai đều có thể bằng 0!',
    task='Đọc <var>a</var>, <var>q</var> và <var>n</var>. Số hạng thứ <var>n</var> là a × q<sup>n−1</sup>. In ra <b>POSITIVE</b> nếu nó dương, '
         '<b>NEGATIVE</b> nếu nó âm, hoặc <b>ZERO</b> nếu nó bằng 0.',
    inp='Ba dòng: <var>a</var>, <var>q</var>, <var>n</var>.', out='POSITIVE, NEGATIVE hoặc ZERO.',
    lim='−1000 ≤ a, q ≤ 1000, 1 ≤ n ≤ 10⁹',
    hints=['Khi <var>n</var> là một tỉ, số hạng đó quá lớn để tính ra. Nhưng bạn chỉ cần biết dấu của nó!',
           'Nhân với một số dương thì giữ nguyên dấu. Nhân với một số âm thì đổi dấu. Từ số hạng 1 đến số hạng <var>n</var>, '
           'bạn nhân với <var>q</var> đúng <code>n - 1</code> lần.',
           'Nếu <var>a</var> bằng 0 thì mọi số hạng đều bằng 0. Nếu <var>q</var> bằng 0 thì mọi số hạng <b>sau số hạng đầu</b> đều bằng 0. '
           'Số hạng 1 luôn là chính <var>a</var>!',
           ('Khi đã xử lý xong các số 0, hãy bắt đầu từ dấu của <var>a</var>. Đổi dấu nếu <var>q</var> âm và số lần đổi dấu là số lẻ.',)],
    notes=['số lần đổi dấu là số chẵn', 'toàn số dương', 'đổi dấu rất nhiều lần', 'đổi dấu một số chẵn lần', 'số hạng đầu tiên',
           'số hạng đầu tiên âm', 'a bằng 0', 'q bằng 0', 'q bằng 0, nhưng đây là số hạng 1', '0 nhân với số âm', 'bằng 0 rất lâu'])
def _(a, q, n):
    def word(neg):
        return 'NEGATIVE' if neg else 'POSITIVE'
    if a == 0:
        return 'ZERO', f'{a} nhân với số nào cũng bằng 0, nên mọi số hạng đều bằng 0: ZERO.'
    if n == 1:
        return word(a < 0), f'Số hạng 1 chính là {a}: {word(a < 0)}.'
    if q == 0:
        return 'ZERO', f'Công bội bằng 0, nên mọi số hạng sau số hạng đầu đều bằng 0, và đây là số hạng {n}: ZERO.'
    sa = 'âm' if a < 0 else 'dương'
    if q > 0:
        return word(a < 0), f'{a} là số {sa}, và nhân với công bội dương {q} không bao giờ làm đổi dấu: {word(a < 0)}.'
    f = n - 1
    if f % 2 == 0:
        return word(a < 0), f'{a} là số {sa}. Công bội âm {q} đổi dấu {f} lần, một số chẵn, nên các lần đổi dấu triệt tiêu nhau: {word(a < 0)}.'
    return word(a >= 0), f'{a} là số {sa}. Công bội âm {q} đổi dấu {f} lần, một số lẻ, nên cuối cùng dấu bị đổi: {word(a >= 0)}.'


@vi('d15', 'Hồ hoa súng', 'suy nghĩ ngược',
    story='Những bông súng vũ trụ trên một hồ nước ở mặt trăng mỗi ngày lại phủ rộng gấp đôi. Vào ngày thứ <var>n</var>, '
          'lần đầu tiên chúng phủ kín cả hồ.',
    task='Đọc <var>n</var> và <var>m</var>. In ra ngày mà hoa súng phủ đúng 1/<var>m</var> mặt hồ. <var>m</var> là một lũy thừa của 2.',
    inp='Hai dòng: <var>n</var>, rồi đến <var>m</var>.', out='Một số nguyên.',
    lim='1 ≤ n ≤ 10⁹, 1 ≤ m ≤ 2³⁰, m là một lũy thừa của 2, và đáp án ít nhất là 1',
    hints=['Hãy đi ngược lại! Một ngày trước khi hồ được phủ kín, hoa súng phủ một nửa hồ. Hai ngày trước, chúng phủ một phần tư …',
           ('Mỗi bước lùi lại làm phần được phủ giảm một nửa. Vậy hãy đếm xem phải chia đôi bao nhiêu lần để cả hồ thành '
            '1/<var>m</var>: chia đôi <var>m</var> cho đến khi còn 1.',)],
    notes=['một nửa hồ', 'ngay ngày đầu tiên', 'một cái hồ phủ rất chậm', 'ngày thứ nhất', 'một phần sáu mươi tư'])
def _(n, m):
    if m == 1:
        return n, f'1/1 là cả hồ, và hồ được phủ kín vào ngày {n}.'
    k = m.bit_length() - 1
    return n - k, f'{m} = 2 ** {k}, nên 1/{m} mặt hồ cách lúc hồ được phủ kín {k} lần chia đôi: ngày {n} − {k} = {n - k}.'


@vi('d16', 'Cuộc đua tên lửa', 'hai cấp số nhân',
    story='Tên lửa A xuất phát ở độ cao <var>a</var> và mỗi phút độ cao của nó tăng gấp đôi. Tên lửa B xuất phát thấp hơn, ở độ cao <var>b</var>, '
          'nhưng mỗi phút độ cao của nó tăng gấp ba.',
    task='Đọc <var>a</var> và <var>b</var> (b &lt; a). In ra phút đầu tiên mà tên lửa B cao hẳn hơn tên lửa A.',
    inp='Hai dòng: <var>a</var>, rồi đến <var>b</var>.', out='Một số nguyên.', lim='1 ≤ b &lt; a ≤ 10⁹',
    hints=['Mô phỏng từng phút: nhân đôi A, nhân ba B, và đếm.',
           ('Cứ tiếp tục chừng nào B còn chưa cao hơn. Bằng nhau thì không tính!',)],
    notes=['những tên lửa tí hon', 'xuất phát trước rất xa', 'một cuộc đua sát nút', 'có lúc bằng nhau', 'ngang ngửa'])
def _(a, b):
    m, x, y, rows = 0, a, b, []
    while y <= x:
        x *= 2
        y *= 3
        m += 1
        rows.append((m, x, y))
    if m <= 4:
        s = '; '.join(f'phút {i}: A {p}, B {r}' for i, p, r in rows)
        return m, s[0].upper() + s[1:] + f'. Lần đầu tiên B cao hơn là ở phút {m}.'
    i, p, r = rows[-2]
    return m, f'Ở phút {i}, tên lửa A ở độ cao {p} còn B ở {r}, vẫn chưa cao hơn. Ở phút {m}: A {x}, B {y}. Giờ thì B cao hơn!'


@vi('d17', 'Quả bóng nảy', 'chia đôi và cộng dồn',
    story='Một quả bóng siêu nảy được thả từ độ cao <var>h</var> mét. Sau mỗi lần nảy, nó lên tới một nửa độ cao lần trước, làm tròn xuống (h // 2). '
          'Khi độ cao đó bằng 0, nó dừng lại.',
    task='Đọc <var>h</var>. In ra số lần nảy đạt độ cao ít nhất 1 mét, và tổng quãng đường quả bóng đi được, cả lên lẫn xuống, '
         'cho đến khi dừng lại.',
    inp='Một số nguyên <var>h</var>.', out='Hai số nguyên trên một dòng.', lim='0 ≤ h ≤ 10¹⁸',
    hints=['Với h = 10, quả bóng rơi 10, nảy lên 5 rồi rơi 5, nảy lên 2 rồi rơi 2, nảy lên 1 rồi rơi 1. '
           'Đó là 3 lần nảy và 10 + 2 × (5 + 2 + 1) = 26 mét.',
           ('Mỗi lần nảy được tính hai lần vào quãng đường: một lần lên và một lần xuống.',)],
    notes=['hai mét', 'ba mét', 'một trăm mét', 'một lũy thừa của 2', 'thả từ ngoài vũ trụ', 'đã nằm trên mặt đất'])
def _(h):
    if h == 0:
        return [0, 0], 'Quả bóng đã nằm trên mặt đất, nên nó không chuyển động chút nào: 0 lần nảy và 0 mét.'
    bs, b = [], h // 2
    while b > 0:
        bs.append(b)
        b //= 2
    if not bs:
        return [0, h], f'Quả bóng rơi {h} m, và một nửa của {h} làm tròn xuống là 0, nên nó không nảy lên lần nào: 0 lần nảy và {h} mét.'
    d = h + 2 * sum(bs)
    shown = ' + '.join(map(str, bs)) if len(bs) <= 4 else f'{bs[0]} + {bs[1]} + … + {bs[-1]}'
    return [len(bs), d], (f'Các lần nảy đạt độ cao {chain(bs, ", ")}: {len(bs)} lần nảy. '
                          f'Quãng đường: rơi {h}, rồi mỗi lần nảy đi lên và đi xuống: {h} + 2 × ({shown}) = {d}.')


@vi('d18', 'Có trong cấp số nhân không?', 'đi dọc cấp số nhân',
    story='Một tấm bản đồ sao liệt kê cấp số <var>a</var>, a × q, a × q × q, … Bit phát hiện một ngôi sao mang số <var>x</var>. '
          'Nó có trong danh sách không?',
    task='Đọc <var>a</var>, <var>q</var> và <var>x</var>. Nếu <var>x</var> là một số hạng của cấp số, in ra vị trí của nó '
         '(số hạng đầu tiên ở vị trí 1). Nếu không, in ra <b>NO</b>.',
    inp='Ba dòng: <var>a</var>, <var>q</var>, <var>x</var>.', out='Một số chỉ vị trí, hoặc NO.', lim='1 ≤ a ≤ 1000, 2 ≤ q ≤ 10, −10¹⁸ ≤ x ≤ 10¹⁸',
    hints=['Đi dọc theo cấp số: bắt đầu từ <var>a</var> và nhân với <var>q</var> cho đến khi đạt tới <var>x</var> hoặc nhảy vượt qua nó.',
           ('Sau vòng lặp, kiểm tra xem bạn có đáp đúng vào <var>x</var> không.',)],
    notes=['số hạng đầu tiên', 'nhỏ hơn số hạng đầu tiên', 'lũy thừa của 10', 'nhân ba', 'thừa một', 'số hạng thứ hai',
           'số 0 không bao giờ có trong danh sách', 'một số âm'])
def _(a, q, x):
    st, t = [a], a
    while t < x:
        t *= q
        st.append(t)
    if t == x:
        if len(st) == 1:
            return 1, f'{x} chính là số hạng đầu tiên: vị trí 1.'
        return len(st), f'Đi dọc theo cấp số: {chain(st)}. {x} là số hạng thứ {len(st)}.'
    if len(st) == 1:
        return 'NO', f'Số hạng đầu tiên, {a}, đã lớn hơn {x}, và các số hạng chỉ tăng lên: NO.'
    return 'NO', f'Đi dọc theo cấp số: {chain(st)}. Ta nhảy từ {st[-2]} vượt qua {x} đến thẳng {st[-1]}: NO.'


@vi('d19', 'Đồng xu lũy thừa', 'tham lam với lũy thừa của 2',
    story='Ngân hàng thiên hà dùng các đồng xu mệnh giá 1, 2, 4, 8, 16, … (mọi lũy thừa của 2). Bit muốn trả đúng <var>n</var> '
          'với ít đồng xu nhất có thể.',
    task='Đọc <var>n</var> và in ra số đồng xu ít nhất cộng lại vừa đúng <var>n</var>.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='0 ≤ n ≤ 10⁹',
    hints=['Hãy tham lam: luôn trả bằng đồng xu lớn nhất còn vừa, rồi làm tương tự với phần còn lại.',
           'Một đường tắt: <code>n % 2</code> cho biết có cần một đồng 1 hay không. Sau đó, <code>n // 2</code> là cùng câu đố đó '
           'nhưng mọi đồng xu đều có giá trị gấp đôi.',
           ('Dùng đường tắt trong một vòng lặp:',)],
    notes=['một', 'bảy', 'một tỉ', 'đủ mọi đồng xu nhỏ', 'một trăm', 'không phải trả gì'])
def _(n):
    parts = [1 << i for i in range(n.bit_length()) if n >> i & 1][::-1]
    if n == 0:
        return 0, 'Không phải trả gì cả, nên không cần đồng xu nào: 0.'
    if len(parts) == 1:
        return 1, f'{n} là một lũy thừa của 2, nên chỉ cần một đồng xu là trả được.'
    shown = ' + '.join(map(str, parts)) if len(parts) <= 6 else ' + '.join(map(str, parts[:3])) + ' + … + ' + str(parts[-1])
    return len(parts), f'Lần nào cũng chọn đồng xu lớn nhất trước: {n} = {shown}. Đó là {len(parts)} đồng xu.'


@vi('d20', 'Trò chơi nhân đôi', 'suy nghĩ ngược',
    story='Trong Trò chơi nhân đôi, bạn bắt đầu với số 1. Mỗi lượt, bạn cộng thêm 1 hoặc nhân đôi số đó.',
    task='Đọc số đích <var>n</var>. In ra số lượt ít nhất để biến 1 thành đúng <var>n</var>.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='1 ≤ n ≤ 10¹⁸',
    hints=['Hãy chơi ngược lại, từ <var>n</var> xuống 1! Nếu <var>n</var> lẻ, lượt cuối cùng chắc chắn là “cộng 1”, vì nhân đôi luôn ra số chẵn.',
           'Nếu <var>n</var> chẵn, gỡ ngược một lần nhân đôi (chia đôi) là cách nhanh nhất để đi xuống.',
           ('Đếm số bước đi ngược:',)],
    notes=['một lần nhân đôi', 'ba', 'bảy', 'chỉ toàn nhân đôi', 'rất nhiều số lẻ', 'một tỉ tỉ'])
def _(n):
    if n == 1:
        return 0, 'Bạn đã bắt đầu ở 1 rồi: 0 lượt.'
    st, m, x = [n], 0, n
    while x > 1:
        x = x - 1 if x % 2 else x // 2
        m += 1
        st.append(x)
    return m, f'Đi ngược lại, chia đôi các số chẵn và bớt 1 ở các số lẻ: {chain(st, " → ", 4)}. Đó là {m} lượt.'
