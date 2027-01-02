# Tiếng Việt cho Thế giới 1, Đồng Cỏ Mầm Non (màn a11-a20).
from core import vi, par, pl


@vi('a11', 'Góc phần tư kho báu', 'if lồng nhau',
    story='Hai con đường cắt nhau chia bản đồ đồng cỏ thành bốn phần. Hai con đường đó là trục x và trục y.',
    task='Đọc tọa độ <var>x</var> và <var>y</var> của một kho báu. In ra góc phần tư chứa nó: <b>1</b> nếu x &gt; 0 và y &gt; 0, '
         '<b>2</b> nếu x &lt; 0 và y &gt; 0, <b>3</b> nếu x &lt; 0 và y &lt; 0, <b>4</b> nếu x &gt; 0 và y &lt; 0. '
         'Nếu kho báu nằm trên một con đường (x hoặc y bằng 0), in ra <b>AXIS</b>.',
    inp='Hai dòng: <var>x</var>, rồi đến <var>y</var>.', out='1, 2, 3, 4 hoặc AXIS.', lim='−1000 ≤ x, y ≤ 1000',
    hints=['Kiểm tra các con đường trước: <code>if x == 0 or y == 0:</code>. Sau bước đó, không số nào bằng 0 nữa.',
           ('Đặt một <code>if</code> bên trong một <code>if</code> khác cho gọn gàng: trước hết chia theo <var>x</var>, rồi theo <var>y</var>.',)],
    notes=['bên trái và phía trên', 'bên phải và phía dưới', 'trên trục y', 'trên trục x', 'ngay ngã tư', 'gần tâm', 'lại gần tâm'])
def _(x, y):
    if x == 0 and y == 0:
        return 'AXIS', 'x = 0 và y = 0: kho báu nằm ngay ngã tư, trên cả hai con đường: AXIS.'
    if x == 0:
        return 'AXIS', 'x = 0, nên kho báu nằm trên con đường trục y: AXIS.'
    if y == 0:
        return 'AXIS', 'y = 0, nên kho báu nằm trên con đường trục x: AXIS.'
    q = 1 if x > 0 and y > 0 else 2 if x < 0 < y else 3 if x < 0 else 4
    sx = 'dương' if x > 0 else 'âm'
    sy = 'dương' if y > 0 else 'âm'
    return q, f'x = {x} là số {sx} và y = {y} là số {sy}: góc phần tư {q}.'


@vi('a12', 'Luống rau', 'or · and',
    story='Một luống rau hình chữ nhật có hai góc ở (0, 0) và (<var>W</var>, <var>H</var>). Hạt giống đã rơi vào đâu?',
    task='Đọc <var>W</var> và <var>H</var>, rồi đến vị trí <var>x</var> và <var>y</var> của một hạt giống. In ra <b>INSIDE</b> nếu hạt giống '
         'nằm hẳn bên trong luống, <b>BORDER</b> nếu nó nằm đúng trên mép luống, và <b>OUTSIDE</b> trong các trường hợp còn lại.',
    inp='Bốn dòng: <var>W</var>, <var>H</var>, <var>x</var>, <var>y</var>.', out='INSIDE, BORDER hoặc OUTSIDE.',
    lim='1 ≤ W, H ≤ 100, −100 ≤ x, y ≤ 200',
    hints=['Kiểm tra OUTSIDE trước: hạt giống nằm ngoài nếu <code>x &lt; 0 or x &gt; W or y &lt; 0 or y &gt; H</code>.',
           ('Nếu không nằm ngoài, nó nằm trên mép khi <var>x</var> bằng 0 hoặc W, hoặc <var>y</var> bằng 0 hoặc H.',)],
    notes=['ngay bên phải luống', 'một góc', 'mép trên', 'bên trái luống', 'ngay phía trên luống', 'chính giữa', 'ở rất xa',
           'thẳng hàng với mép trái, nhưng quá cao',
           'mép trái',
           'mép dưới',
           'phía dưới luống'])
def _(W, H, x, y):
    if x < 0:
        return 'OUTSIDE', f'x = {x} nhỏ hơn 0, nên hạt giống ở bên trái luống: OUTSIDE.'
    if x > W:
        return 'OUTSIDE', f'x = {x} lớn hơn W = {W}, nên hạt giống ở bên phải luống: OUTSIDE.'
    if y < 0:
        return 'OUTSIDE', f'y = {y} nhỏ hơn 0, nên hạt giống ở phía dưới luống: OUTSIDE.'
    if y > H:
        return 'OUTSIDE', f'y = {y} lớn hơn H = {H}, nên hạt giống ở phía trên luống: OUTSIDE.'
    edges = [s for ok, s in ((x == 0, 'x = 0 (mép trái)'), (x == W, f'x = {W} (mép phải)'),
                             (y == 0, 'y = 0 (mép dưới)'), (y == H, f'y = {H} (mép trên)')) if ok]
    if edges:
        return 'BORDER', f'Hạt giống không nằm ngoài, và {" và ".join(edges)}: BORDER.'
    return 'INSIDE', f'0 < {x} < {W} và 0 < {y} < {H}, nên hạt giống nằm hẳn bên trong: INSIDE.'


@vi('a13', 'Phiếu điểm', 'min() và tổng',
    story='Ở Trường Đồng Cỏ, thầy giáo robot phát phiếu điểm. Quy định của thầy rất nghiêm!',
    task='Đọc ba điểm kiểm tra. In ra <b>HONORS</b> (xuất sắc) nếu mọi điểm đều từ 90 trở lên. Nếu không, in ra <b>PASS</b> (đạt) '
         'nếu tổng điểm ít nhất là 150 và không có điểm nào dưới 30. Mọi trường hợp còn lại in ra <b>FAIL</b> (trượt). '
         'Trả lời sai bị trừ điểm, nên một điểm có thể nhỏ hơn 0.',
    inp='Ba dòng, mỗi dòng một điểm.', out='HONORS, PASS hoặc FAIL.', lim='−100 ≤ mỗi điểm ≤ 100',
    hints=['<code>min(a, b, c)</code> là điểm thấp nhất. Nếu ngay cả điểm thấp nhất cũng từ 90 trở lên, thì mọi điểm đều vậy!',
           ('Kiểm tra HONORS trước, vì học sinh xuất sắc thì cũng đạt.',)],
    notes=['một điểm rất thấp', 'tổng đúng 150', 'tổng 149', 'điểm thấp nhất đúng 30', 'suýt xuất sắc', 'điểm thấp nhất là 29',
           'toàn điểm 90', 'một điểm 0', 'một điểm âm', 'toàn điểm 0', 'toàn điểm âm'])
def _(a, b, c):
    t, lo = a + b + c, min(a, b, c)
    if lo >= 90:
        return 'HONORS', f'Điểm thấp nhất là {lo}, nên mọi điểm đều từ 90 trở lên: HONORS.'
    if lo < 30:
        return 'FAIL', f'Có một điểm, {lo}, dưới 30. Như vậy là FAIL' + (f', dù tổng điểm là {t}.' if t >= 150 else '.')
    if t < 150:
        return 'FAIL', f'Không xuất sắc (có điểm dưới 90), và tổng {a} + {b} + {c} = {t} nhỏ hơn 150: FAIL.'
    return 'PASS', f'Không xuất sắc (có điểm dưới 90), nhưng tổng {a} + {b} + {c} = {t} ít nhất là 150 và không có điểm nào dưới 30: PASS.'


@vi('a14', 'Xúc xắc may mắn', 'max() − min()',
    story='Xúc xắc phép thuật của đồng cỏ có các số từ −6 đến 6. Ba viên có thể tạo thành TRIPLE (bộ ba), PAIR (một đôi) hoặc STRAIGHT (sảnh).',
    task='Đọc giá trị của ba viên xúc xắc. In ra <b>TRIPLE</b> nếu cả ba bằng nhau, <b>PAIR</b> nếu đúng hai viên bằng nhau, '
         '<b>STRAIGHT</b> nếu chúng là ba số liên tiếp theo thứ tự bất kỳ (như 3, 5, 4), và <b>NOTHING</b> trong các trường hợp còn lại.',
    inp='Ba dòng, mỗi dòng một giá trị.', out='TRIPLE, PAIR, STRAIGHT hoặc NOTHING.', lim='−6 ≤ mỗi giá trị ≤ 6',
    hints=['Ba số khác nhau là ba số liên tiếp đúng khi số lớn nhất trừ số nhỏ nhất bằng 2.',
           ('Sau khi kiểm tra TRIPLE và PAIR, ba số chắc chắn khác nhau.',)],
    notes=['sảnh bị xáo trộn', 'sảnh cao', 'sảnh thấp', 'cách nhau hai', 'không liên tiếp', 'một đôi và một số kề bên',
           'một đôi và một số ở xa', 'toàn số chẵn', 'sảnh quanh số 0', 'sảnh toàn số âm', 'một đôi số âm', 'chỉ liên tiếp nếu bỏ dấu trừ',
           'ba số 0'])
def _(a, b, c):
    if a == b == c:
        return 'TRIPLE', f'Cả ba viên đều ra {a}: TRIPLE.'
    if a == b or b == c or a == c:
        v = a if a in (b, c) else b
        return 'PAIR', f'Hai viên ra {v} và viên thứ ba khác: PAIR.'
    lo, mid, hi = sorted((a, b, c))
    if hi - lo == 2:
        return 'STRAIGHT', f'Cả ba khác nhau, và khi sắp xếp lại là {lo}, {mid}, {hi}: ba số liên tiếp. STRAIGHT!'
    return 'NOTHING', (f'Cả ba khác nhau, nhưng khi sắp xếp lại là {lo}, {mid}, {hi}, không phải ba số liên tiếp '
                       f'({hi} − {par(lo)} = {hi - lo}, không phải 2): NOTHING.')


@vi('a15', 'Hộp quà', 'hai cách đặt',
    story='Bit muốn giấu một món quà hình chữ nhật vào trong hộp. Món quà có thể xoay ngang dọc, nhưng phải nằm phẳng.',
    task='Món quà có kích thước <var>a</var> × <var>b</var> và chiếc hộp có kích thước <var>c</var> × <var>d</var>. Món quà vừa hộp nếu cả hai cạnh '
         'của nó đều <b>nhỏ hơn hẳn</b> các cạnh của hộp, khi đặt nguyên (a với c, b với d) hoặc khi xoay lại (a với d, b với c). '
         'In ra <b>YES</b> hoặc <b>NO</b>.',
    inp='Bốn dòng: <var>a</var>, <var>b</var>, <var>c</var>, <var>d</var>.', out='YES hoặc NO.', lim='1 ≤ a, b, c, d ≤ 100',
    hints=['Chỉ có hai cách đặt món quà vào. Kiểm tra mỗi cách bằng <code>and</code>, và nối hai cách bằng <code>or</code>.',
           ('Cho mỗi cách một biến True/False riêng:', ['# món quà được xoay lại'])],
    notes=['vừa khi đặt nguyên', 'cạnh bằng nhau thì không vừa', 'vừa khi xoay lại', 'lại vừa khi xoay lại', 'chỉ xoay mới vừa',
           'quá rộng', 'cách nào cũng quá dài'])
def _(a, b, c, d):
    def fail(x, y, u, v):
        return f'{x} không nhỏ hơn {u}' if x >= u else f'{y} không nhỏ hơn {v}'
    if a < c and b < d:
        return 'YES', f'Đặt nguyên: {a} < {c} và {b} < {d}. Món quà vừa!'
    if a < d and b < c:
        return 'YES', f'Đặt nguyên thì {fail(a, b, c, d)}. Nhưng khi xoay lại: {a} < {d} và {b} < {c}. Món quà vừa!'
    return 'NO', f'Đặt nguyên thì {fail(a, b, c, d)}. Xoay lại thì {fail(a, b, d, c)}. Cách nào cũng không vừa: NO.'


@vi('a16', 'Màu ô cờ', 'chẵn và lẻ',
    story='Lũ sóc chơi trên một bàn cờ khổng lồ, rộng vô tận. Ô (1, 1) của nó có màu đen.',
    task='Cột nào và hàng nào cũng có một số. Bên trái cột 1 là các cột 0, −1, −2, …, và các hàng cũng vậy. Hai ô kề nhau luôn khác màu. '
         'Đọc cột <var>c</var> và hàng <var>r</var> của một ô rồi in ra màu của nó: <b>BLACK</b> (đen) hoặc <b>WHITE</b> (trắng).',
    inp='Hai dòng: <var>c</var>, rồi đến <var>r</var>.', out='BLACK hoặc WHITE.', lim='−100 ≤ c, r ≤ 100',
    hints=['Mỗi bước sang trái, sang phải, lên hay xuống đều làm đổi màu. Điều gì xảy ra với <code>c + r</code> sau một bước?',
           ('Ở ô (1, 1), <code>c + r</code> là số chẵn. Mọi ô có tổng chẵn đều cùng màu với ô đó.',)],
    notes=['chẵn và chẵn', 'ở trên cao', 'xa về bên phải', 'chẵn và lẻ', 'lẻ và lẻ', 'lẻ và chẵn', 'cột 0 và hàng 0', 'bên trái cột 0', 'hai số âm',
           'bên dưới hàng 0'])
def _(c, r):
    s = c + r
    if s % 2 == 0:
        return 'BLACK', f'{c} + {par(r)} = {s} là số chẵn, giống 1 + 1 = 2 của ô đen (1, 1): BLACK.'
    return 'WHITE', f'{c} + {par(r)} = {s} là số lẻ, khác với 1 + 1 = 2 của ô đen (1, 1): WHITE.'


@vi('a17', 'Xếp hàng nào!', 'min() · max()',
    story='Ba chú vịt con phải lạch bạch đi thành hàng, từ số nhỏ nhất đến số lớn nhất.',
    task='Đọc ba số rồi in chúng trên một dòng theo thứ tự từ nhỏ đến lớn, cách nhau bởi dấu cách.',
    inp='Ba dòng, mỗi dòng một số.', out='Ba số theo thứ tự, ví dụ 1 2 3.', lim='−1000 ≤ mỗi số ≤ 1000',
    hints=['<code>min(a, b, c)</code> là số nhỏ nhất và <code>max(a, b, c)</code> là số lớn nhất. Còn lại số nào?',
           ('Số ở giữa bằng tổng trừ đi số nhỏ nhất và số lớn nhất.', ['# còn lại số nào?'])],
    notes=['đã đúng thứ tự', 'ngược thứ tự', 'lộn xộn', 'cả ba giống nhau', 'số âm', 'hai số bằng nhau', 'có số 0', 'toàn số âm', 'số 0 ở giữa',
           'số 0 ở cuối'])
def _(a, b, c):
    lo, hi = min(a, b, c), max(a, b, c)
    mid = a + b + c - lo - hi
    return [lo, mid, hi], f'Số nhỏ nhất là {lo}, số lớn nhất là {hi}, và số còn lại là {mid}: {lo} {mid} {hi}.'


@vi('a18', 'Taxi ốc sên', 'hai bước',
    story='Taxi của đồng cỏ là một chú ốc sên siêu nhanh, và bảng giá được vẽ ngay trên vỏ của nó.',
    task='Một cuốc xe giá <b>3</b> xu cho 2 km đầu tiên, cộng thêm <b>2</b> xu cho mỗi km sau đó. Vào ban đêm (từ 22 giờ trở đi, hoặc trước 6 giờ) '
         'cả cuốc xe được tính gấp đôi. Đọc quãng đường <var>km</var> và giờ <var>hour</var>, rồi in ra tiền cước.',
    inp='Hai dòng: <var>km</var>, rồi đến <var>hour</var>.', out='Một số nguyên: tiền cước.', lim='0 ≤ km ≤ 100, 0 ≤ hour ≤ 23',
    hints=['Làm theo hai bước: trước hết tìm giá ban ngày, rồi nhân đôi nếu là ban đêm.',
           'Với 5 km, bạn trả 3 xu cho 2 km đầu và 2 × 3 = 6 xu cho 3 km còn lại.',
           ('Ban đêm nghĩa là <code>hour &gt;= 22 or hour &lt; 6</code>.', ['# ban đêm?'])],
    notes=['đúng 2 km', '6 giờ là ban ngày', '5 giờ là ban đêm', '22 giờ là ban đêm', '21 giờ là ban ngày', 'nửa đêm', 'một cuốc xe dài',
           'lên xe rồi xuống luôn', 'lên xe rồi xuống luôn, ban đêm'])
def _(km, hour):
    if km <= 2:
        fare, s = 3, f'{km} km nằm trong 2 km đầu tiên: 3 xu.'
    else:
        fare = 3 + 2 * (km - 2)
        s = f'{km} km dài hơn 2 km là {km - 2} km: 3 + 2 × {km - 2} = {fare} xu.'
    if hour >= 22 or hour < 6:
        return fare * 2, s + f' {hour} giờ là ban đêm, nên tính gấp đôi: {fare * 2}.'
    return fare, s + f' {hour} giờ là ban ngày, nên giữ nguyên {fare}.'


@vi('a19', 'Đồng xu giả', 'logic',
    story='Một con quạ ranh mãnh có thể đã tráo một trong ba đồng xu vàng bằng một đồng giả. Đồng xu giả thì nhẹ hơn!',
    task='Đọc cân nặng của các đồng xu 1, 2 và 3. Có nhiều nhất một đồng xu giả, và đồng xu giả nhẹ hơn đồng xu thật. '
         'In ra số thứ tự của đồng xu giả, hoặc <b>NONE</b> nếu cả ba nặng bằng nhau.',
    inp='Ba dòng: cân nặng của các đồng xu 1, 2 và 3.', out='1, 2, 3 hoặc NONE.', lim='1 ≤ mỗi cân nặng ≤ 100',
    hints=['Chỉ có thể có một đồng xu giả. Vì vậy nếu hai đồng xu nặng bằng nhau, cả hai đều là thật!',
           ('Nếu đồng xu 1 và 2 nặng bằng nhau, đồng giả (nếu có) phải là đồng xu 3.',)],
    notes=['đồng xu 1 nhẹ', 'đồng xu 3 nhẹ', 'đồng xu 2 chỉ nhẹ hơn một chút', 'đồng xu 1 rất nhẹ', 'những đồng xu nặng',
           'hôm nay không có quạ'])
def _(a, b, c):
    if a == b == c:
        return 'NONE', f'Cả ba đồng xu đều nặng {a}, nên không có đồng nào là giả.'
    w = [a, b, c]
    f = w.index(min(w)) + 1
    o = [i for i in (1, 2, 3) if i != f]
    return f, f'Đồng xu {o[0]} và {o[1]} đều nặng {w[o[0] - 1]}, nên chúng là thật. Đồng xu {f} chỉ nặng {w[f - 1]}: đó là đồng giả.'


@vi('a20', 'Phân số bánh pizza', 'so sánh không cần số thập phân',
    story='Ann và Ben có hai chiếc bánh pizza cùng cỡ. Ann ăn a/b chiếc bánh của mình, còn Ben ăn c/d chiếc bánh của mình.',
    task='Đọc <var>a</var>, <var>b</var>, <var>c</var>, <var>d</var>. In ra <b>ANN</b> nếu Ann ăn nhiều bánh hơn, <b>BEN</b> nếu Ben ăn nhiều hơn, '
         'hoặc <b>SAME</b> nếu hai bạn ăn bằng nhau.',
    inp='Bốn dòng: <var>a</var>, <var>b</var>, <var>c</var>, <var>d</var>.', out='ANN, BEN hoặc SAME.',
    lim='0 ≤ a ≤ b, 0 ≤ c ≤ d, 1 ≤ b, d ≤ 100',
    hints=['Cắt cả hai chiếc bánh thành <var>b</var> × <var>d</var> miếng bằng nhau. Khi đó Ann ăn <code>a * d</code> miếng, '
           'còn Ben ăn <code>c * b</code> miếng.',
           ('Giờ chỉ cần so sánh hai số nguyên!',)],
    notes=['Ben ăn nhiều hơn', 'suýt soát', 'rất suýt soát', 'mỗi bạn một phần ba', 'nguyên một chiếc bánh', 'những miếng tí hon',
           'mỗi bạn một nửa', 'Ann không ăn gì', 'Ben không ăn gì', 'không ai đói cả'])
def _(a, b, c, d):
    n, A, B = b * d, a * d, c * b
    s = f'Cắt cả hai chiếc bánh thành {b} × {d} = {n} miếng: {a}/{b} = {A}/{n} và {c}/{d} = {B}/{n}.'
    if A > B:
        return 'ANN', s + f' {A} miếng nhiều hơn {B} miếng: ANN.'
    if B > A:
        return 'BEN', s + f' {B} miếng nhiều hơn {A} miếng: BEN.'
    return 'SAME', s + ' Số miếng bằng nhau: SAME.'
