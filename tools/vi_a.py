# Tiếng Việt cho Thế giới 1, Đồng Cỏ Mầm Non (màn a1-a10). Xem vi() trong core.py.
from core import vi, par, pl


@vi('a1', 'Giá vé', 'chuỗi elif',
    story='Rạp chiếu phim của đồng cỏ có một bảng giá ngay cạnh cửa. Các bé nhỏ được vào miễn phí, kể cả em bé chưa chào đời: tuổi của bé nhỏ hơn 0!',
    task='Đọc tuổi của một khách xem phim. Vé giá <b>0</b> xu cho người dưới 5 tuổi, <b>5</b> xu cho tuổi từ 5 đến 12, '
         '<b>10</b> xu cho tuổi từ 13 đến 59, và <b>6</b> xu cho người từ 60 tuổi trở lên. In ra giá vé.',
    inp='Một số nguyên: tuổi.', out='Một số nguyên: giá vé, tính bằng xu.', lim='−1 ≤ tuổi ≤ 120',
    hints=['Kiểm tra các nhóm tuổi từ nhỏ đến lớn. Ngay khi một điều kiện đúng, Python bỏ qua mọi <code>elif</code> bên dưới nó.',
           ('Vì các nhóm được kiểm tra theo thứ tự, phép thử thứ hai chỉ cần <code>age &lt;= 12</code>: ai dưới 5 tuổi thì đã bị bắt ở trên rồi.',
            ['# còn hai nhóm nữa…'])],
    notes=['đúng 5 tuổi', 'đúng 12 tuổi', 'đúng 13 tuổi', 'đúng 59 tuổi', 'đúng 60 tuổi', 'em bé sơ sinh', 'cụ bà', 'em bé chưa chào đời'])
def _(age):
    if age < 5:
        return 0, f'{age} tuổi là dưới 5, nên được vào miễn phí: 0 xu.'
    if age <= 12:
        return 5, f'{age} tuổi nằm trong khoảng 5 đến 12, nên vé giá 5 xu.'
    if age <= 59:
        return 10, f'{age} tuổi nằm trong khoảng 13 đến 59, nên vé giá 10 xu.'
    return 6, f'{age} tuổi là từ 60 trở lên, nên vé giá 6 xu.'


@vi('a2', 'Camera tốc độ', 'so sánh',
    story='Chú rùa Turbo vừa có một chiếc ván trượt gắn tên lửa, và giờ con đường trên đồng cỏ cần một camera bắn tốc độ.',
    task='Đọc tốc độ giới hạn <var>L</var> và tốc độ của một chiếc ván trượt <var>s</var>. In ra <b>OK</b> nếu <var>s</var> không vượt quá giới hạn, '
         '<b>WARNING</b> nếu vượt giới hạn không quá 10, và <b>FINE</b> nếu vượt giới hạn hơn 10. Tốc độ âm nghĩa là ván trượt đang lăn lùi.',
    inp='Hai dòng: <var>L</var>, rồi đến <var>s</var>.', out='OK, WARNING hoặc FINE.', lim='1 ≤ L ≤ 300, −300 ≤ s ≤ 300',
    hints=['Ván trượt vượt giới hạn bao nhiêu? Đó là <code>s - L</code>.',
           ('Kiểm tra trường hợp OK trước. Nếu tốc độ không OK, hãy xem nó vượt quá bao nhiêu.',)],
    notes=['đúng bằng giới hạn', 'vượt đúng 10', 'vượt 11', 'quá nhanh', 'chỉ vượt 1', 'rất chậm', 'đứng yên', 'nhanh, nhưng đi lùi'])
def _(L, s):
    if s <= L:
        return 'OK', f'{s} không vượt quá giới hạn {L}: OK.'
    over = s - L
    if over <= 10:
        return 'WARNING', f'{s} vượt giới hạn {L} là {over}. Không quá 10: WARNING.'
    return 'FINE', f'{s} vượt giới hạn {L} là {over}. Hơn 10: FINE.'


@vi('a3', 'Gần 100 nhất', 'abs()',
    story='Hai người bạn ném túi đậu lên một trục số dài vẽ trên bãi cỏ. Đích nhắm là số 100.',
    task='Đọc hai vị trí túi đậu rơi xuống, <var>a</var> và <var>b</var>. In ra <b>FIRST</b> nếu <var>a</var> gần 100 hơn, '
         '<b>SECOND</b> nếu <var>b</var> gần hơn, và <b>TIE</b> nếu cả hai gần như nhau.',
    inp='Hai dòng: <var>a</var>, rồi đến <var>b</var>.', out='FIRST, SECOND hoặc TIE.', lim='−1000 ≤ a, b ≤ 1000',
    hints=['Khoảng cách từ <var>x</var> đến 100 là <code>abs(x - 100)</code>. Nó không bao giờ âm, dù túi rơi ở phía nào của 100.',
           ('Tính cả hai khoảng cách trước, rồi so sánh chúng.', ['# còn hai trường hợp nữa…'])],
    notes=['trúng hồng tâm', 'cả hai đều xa', 'ở hai phía khác nhau', 'rất sát nhau', 'hai lần trúng hồng tâm', 'cách đều ở hai phía',
           'người thứ nhất thắng', 'bên trái số 0', 'hai số âm', 'rất xa'])
def _(a, b):
    da, db = abs(a - 100), abs(b - 100)
    head = f'{a} cách 100 một khoảng {da}, còn {b} cách 100 một khoảng {db}.'
    if da < db:
        return 'FIRST', head + f' {da} nhỏ hơn: FIRST.'
    if db < da:
        return 'SECOND', head + f' {db} nhỏ hơn: SECOND.'
    return 'TIE', head + ' Gần như nhau: TIE.'


@vi('a4', 'Thang máy kính', 'chuỗi elif',
    story='Bit đi thang máy kính của ngôi nhà trên cây cao nhất đồng cỏ. Các tầng dưới 0 nằm dưới lòng đất.',
    task='Thang máy đang ở tầng <var>a</var>, và có người bấm nút ở tầng <var>b</var>. In ra <b>UP</b> và số tầng phải đi nếu <var>b</var> cao hơn, '
         '<b>DOWN</b> và số tầng nếu nó thấp hơn, hoặc <b>STAY</b> nếu là cùng một tầng.',
    inp='Hai dòng: <var>a</var>, rồi đến <var>b</var>.', out='UP k hoặc DOWN k (một từ, một dấu cách, một số), hoặc STAY.',
    lim='−10 ≤ a, b ≤ 100',
    hints=['Đi lên thì khoảng cách là <code>b - a</code>. Đi xuống thì là <code>a - b</code>. Cả hai đều là số dương.',
           ('<code>print("UP", 5)</code> in ra <code>UP 5</code>, có một dấu cách ở giữa.',)],
    notes=['cùng tầng', 'đi lên từ dưới lòng đất', 'xuống tầng hầm', 'xuống một tầng', 'từ dưới cùng lên trên cùng',
           'dưới lòng đất, đi lên', 'xuống tầng 0', 'lên tầng 0'])
def _(a, b):
    if b > a:
        return f'UP {b - a}', f'Tầng {b} cao hơn tầng {a}: {b} − {par(a)} = {b - a} tầng đi lên.'
    if b < a:
        return f'DOWN {a - b}', f'Tầng {b} thấp hơn tầng {a}: {a} − {par(b)} = {a - b} tầng đi xuống.'
    return 'STAY', f'Thang máy đang ở tầng {a} rồi: STAY.'


@vi('a5', 'Đoán mùa', 'or',
    story='Chiếc đồng hồ hoa trên đồng cỏ cho biết tháng bằng một con số, và lũ ong muốn biết đó là mùa nào. Khi đồng hồ hỏng, nó hiện những số vô nghĩa.',
    task='Đọc một số <var>m</var>. Các tháng đi từ 1 (tháng Một) đến 12 (tháng Mười Hai). In ra <b>WINTER</b> (mùa đông) cho các tháng 12, 1 và 2, '
         '<b>SPRING</b> (mùa xuân) cho tháng 3 đến 5, <b>SUMMER</b> (mùa hè) cho tháng 6 đến 8 và <b>AUTUMN</b> (mùa thu) cho tháng 9 đến 11. '
         'Nếu không có tháng nào mang số này, in ra <b>NONE</b>.',
    inp='Một số nguyên <var>m</var>.', out='WINTER, SPRING, SUMMER, AUTUMN hoặc NONE.', lim='−100 ≤ m ≤ 100',
    hints=['Số nhỏ hơn 1 hoặc lớn hơn 12 không phải là tháng. Hãy bắt nó trước, sau đó chỉ còn những tháng thật.',
           'Mùa đông là trường hợp đặc biệt: đó là tháng 12 <b>hoặc</b> các tháng 1 và 2. Nối hai phần bằng <code>or</code>.',
           ('Xử lý xong mùa đông, các mùa còn lại chỉ là những khoảng đơn giản.',)],
    notes=['tháng Một', 'tháng Hai', 'tháng Ba', 'tháng Năm', 'tháng Sáu', 'tháng Tám', 'tháng Chín', 'tháng Mười Một', 'không có tháng 0',
           'một số âm', 'thừa một tháng', '12 có dấu trừ'])
def _(m):
    if not 1 <= m <= 12:
        return 'NONE', f'Không có tháng {m}, vì các tháng đi từ 1 đến 12: NONE.'
    if m == 12 or m <= 2:
        return 'WINTER', f'Tháng {m} là một trong các tháng 12, 1, 2: WINTER.' + (' Mùa đông vắt qua cả năm mới!' if m == 12 else '')
    if m <= 5:
        return 'SPRING', f'Tháng {m} là một trong các tháng 3, 4, 5: SPRING.'
    if m <= 8:
        return 'SUMMER', f'Tháng {m} là một trong các tháng 6, 7, 8: SUMMER.'
    return 'AUTUMN', f'Tháng {m} là một trong các tháng 9, 10, 11: AUTUMN.'


@vi('a6', 'Buổi nào trong ngày', '% 24',
    story='Đồng hồ báo thức của Bit chỉ biết các giờ từ 0 đến 23. Sau 23 giờ lại là 0 giờ.',
    task='Bây giờ là <var>h</var> giờ. Hãy tính xem <var>k</var> giờ nữa là mấy giờ (nếu <var>k</var> âm thì đó là giờ trước đây), '
         'rồi in ra giờ đó kèm theo buổi trong ngày: '
         '<b>MORNING</b> (buổi sáng) cho 5 đến 11 giờ, <b>AFTERNOON</b> (buổi chiều) cho 12 đến 17 giờ, <b>EVENING</b> (buổi tối) cho 18 đến 21 giờ '
         'và <b>NIGHT</b> (ban đêm) cho 22 đến 4 giờ.',
    inp='Hai dòng: <var>h</var>, rồi đến <var>k</var>.', out='Giờ mới và buổi trong ngày, ví dụ 14 AFTERNOON.',
    lim='0 ≤ h ≤ 23, −100 ≤ k ≤ 100',
    hints=['Cộng thêm có thể vượt qua nửa đêm: 20 + 6 = 26, thật ra là 2 giờ. <code>(h + k) % 24</code> cho đồng hồ quay vòng. Trong Python, cách này đúng cả với số âm: <code>-2 % 24</code> bằng 22.',
           ('NIGHT là phần còn lại, nên có thể đặt nó trong <code>else</code>.',)],
    notes=['nửa đêm', 'đúng 5 giờ', 'đúng giữa trưa', 'đúng 18 giờ', 'đúng 22 giờ', 'tròn hai ngày sau', 'hơn một ngày',
           'không cộng thêm giờ nào', 'lùi về trước nửa đêm', 'một giờ trước', 'đúng một ngày trước', 'hơn hai ngày trước'])
def _(h, k):
    u = h + k
    t = u % 24
    s = f'{h} + {k} = {u}' if k >= 0 else f'{h} − {-k} = {u}'
    s += f' đã qua nửa đêm: {u} % 24 = {t}.' if u >= 24 else f' lùi về trước nửa đêm: {u} % 24 = {t}.' if u < 0 else '.'
    part = 'MORNING' if 5 <= t <= 11 else 'AFTERNOON' if 12 <= t <= 17 else 'EVENING' if 18 <= t <= 21 else 'NIGHT'
    rng = {'MORNING': 'từ 5 đến 11', 'AFTERNOON': 'từ 12 đến 17', 'EVENING': 'từ 18 đến 21', 'NIGHT': 'từ 22 đến 4'}[part]
    return f'{t} {part}', s + f' {t} giờ nằm trong khoảng {rng}: {t} {part}.'


@vi('a7', 'Số ở giữa', 'and · or',
    story='Ba chú thỏ xếp hàng theo chiều cao để chụp ảnh. Ai đứng ở giữa?',
    task='Đọc ba số khác nhau. In ra số ở giữa: không phải số nhỏ nhất, cũng không phải số lớn nhất.',
    inp='Ba dòng, mỗi dòng một số.', out='Số ở giữa.', lim='−1000 ≤ mỗi số ≤ 1000, cả ba số đều khác nhau',
    hints=['<var>b</var> ở giữa khi <code>a &lt; b &lt; c</code> hoặc <code>c &lt; b &lt; a</code>. Python cho phép nối các phép so sánh như vậy!',
           ('Nếu <var>b</var> không ở giữa, hãy thử <var>a</var> theo cách tương tự. Nếu cả hai đều không phải thì đó chắc chắn là <var>c</var>.',)],
    notes=['đã xếp sẵn', 'xếp ngược', 'số ở giữa đứng đầu', 'lại là số ở giữa đứng đầu', 'số 0 ở giữa', 'số âm', 'số ở giữa đứng trước',
           'cả ba đều âm', 'số 0 đứng đầu', 'số 0 đứng cuối'])
def _(a, b, c):
    lo, mid, hi = sorted((a, b, c))
    return mid, f'Xếp từ nhỏ đến lớn, các số là {lo}, {mid}, {hi}. Số ở giữa là {mid}.'


@vi('a8', 'Oẳn tù tì', 'and · or',
    story='Bit và một chú sóc chơi oẳn tù tì, và cả hai cần một chương trình làm trọng tài!',
    task='Mỗi người chơi ra <b>1</b> (búa), <b>2</b> (bao) hoặc <b>3</b> (kéo). Búa thắng kéo, kéo thắng bao, và bao thắng búa. '
         'Đọc lựa chọn của người thứ nhất, rồi của người thứ hai, và in ra <b>FIRST</b>, <b>SECOND</b> hoặc <b>DRAW</b> (hòa).',
    inp='Hai dòng: lựa chọn của người thứ nhất, rồi của người thứ hai.', out='FIRST, SECOND hoặc DRAW.', lim='Mỗi lựa chọn là 1, 2 hoặc 3',
    hints=['Người thứ nhất chỉ có ba cách để thắng: 1 gặp 3, 2 gặp 1, và 3 gặp 2.',
           ('Xử lý trường hợp hòa trước. Sau đó liệt kê ba cặp thắng, nối với nhau bằng <code>or</code>.',)],
    notes=['hòa', 'kéo gặp bao', 'bao gặp búa', 'kéo gặp búa', 'bao gặp kéo', 'hai cái búa', 'hai cái kéo'])
def _(a, b):
    N = {1: 'búa', 2: 'bao', 3: 'kéo'}
    if a == b:
        return 'DRAW', f'Cả hai đều ra {N[a]}: DRAW.'
    if (a, b) in {(1, 3), (2, 1), (3, 2)}:
        return 'FIRST', f'{N[a].capitalize()} của người thứ nhất thắng {N[b]}: FIRST.'
    return 'SECOND', f'{N[b].capitalize()} của người thứ hai thắng {N[a]}: SECOND.'


@vi('a9', 'Que tam giác', 'and',
    story='Bit tìm được ba cái que và muốn dựng một hàng rào tam giác cho lũ bọ rùa.',
    task='Đọc độ dài ba cái que. Chúng chỉ tạo thành tam giác nếu hai que bất kỳ cộng lại dài hơn que còn lại: '
         'a + b &gt; c, a + c &gt; b và b + c &gt; a. In ra <b>YES</b> hoặc <b>NO</b>. '
         'Có thể ai đó đã gõ nhầm một độ dài bằng 0 hoặc nhỏ hơn. Khi đó câu trả lời cũng là <b>NO</b>.',
    inp='Ba dòng, mỗi dòng một độ dài.', out='YES hoặc NO.', lim='−1000 ≤ mỗi số ≤ 1000',
    hints=['Viết ra cả ba phép kiểm tra và nối chúng bằng <code>and</code>. Cả ba đều phải đúng. '
           'Nếu có độ dài bằng 0 hoặc nhỏ hơn thì một trong ba phép kiểm tra tự sai.',
           ('Ba que 1, 2 và 3 KHÔNG tạo thành tam giác: 1 + 2 đúng bằng 3, nên tam giác sẽ bị dẹt.',)],
    notes=['tam giác dẹt', 'cả ba bằng nhau', 'que đầu dài', 'que giữa dài', 'hai que bằng nhau', 'thứ tự lộn xộn', 'thiếu một chút',
           'một độ dài bằng 0', 'một độ dài âm', 'toàn số 0', 'bằng nhau, nhưng là số âm'])
def _(a, b, c):
    lo, mid, hi = sorted((a, b, c))
    if lo <= 0:
        return 'NO', (f'Que nào cũng phải dài hơn 0, nên {lo} không phải là độ dài thật. Các phép kiểm tra nhận ra điều đó: '
                      f'{lo} + {par(mid)} = {lo + mid}, không lớn hơn {hi}. NO.')
    if lo + mid > hi:
        return 'YES', f'Ngay cả hai que ngắn nhất, {lo} + {mid} = {lo + mid}, cũng dài hơn que dài nhất là {hi}. Mọi phép kiểm tra đều đúng: YES.'
    if lo + mid == hi:
        return 'NO', f'Hai que ngắn hơn cộng lại được {lo} + {mid} = {hi}, đúng bằng que dài nhất. Tam giác sẽ bị dẹt: NO.'
    return 'NO', f'Hai que ngắn hơn cộng lại chỉ được {lo} + {mid} = {lo + mid}, ngắn hơn que dài nhất là {hi}. Chúng không chạm được vào nhau: NO.'


@vi('a10', 'Các loại tam giác', 'thứ tự kiểm tra',
    story='Lũ bọ rùa muốn biết Bit đã dựng cho chúng loại tam giác nào.',
    task='Đọc độ dài ba cạnh. Nếu chúng không tạo thành tam giác (xem màn Que tam giác), hoặc nếu có độ dài bằng 0 hay nhỏ hơn, in ra <b>NONE</b>. Nếu có, in ra '
         '<b>EQUILATERAL</b> (đều) nếu cả ba cạnh bằng nhau, <b>ISOSCELES</b> (cân) nếu đúng hai cạnh bằng nhau, '
         'và <b>SCALENE</b> (thường) nếu cả ba cạnh đều khác nhau.',
    inp='Ba dòng, mỗi dòng một độ dài.', out='NONE, EQUILATERAL, ISOSCELES hoặc SCALENE.', lim='−1000 ≤ mỗi số ≤ 1000',
    hints=['Kiểm tra NONE trước! Chỉ tam giác thật mới có loại.',
           'Cả ba bằng nhau: <code>a == b == c</code>. Hai cạnh bằng nhau: <code>a == b or b == c or a == c</code>, '
           'kiểm tra sau trường hợp cả ba bằng nhau.',
           ('Ghép lại theo đúng thứ tự:',)],
    notes=['hai cạnh bằng nhau', 'hai cạnh bằng nhau ở cuối', 'hai cạnh bằng nhau nằm cách nhau', 'dẹt, có hai cạnh bằng nhau',
           'không phải tam giác', 'cả ba khác nhau', 'cao và mảnh', 'bằng nhau, nhưng đều là 0', 'bằng nhau, nhưng là số âm', 'một cạnh bằng 0',
           'một độ dài âm'])
def _(a, b, c):
    lo, mid, hi = sorted((a, b, c))
    if lo <= 0:
        return 'NONE', f'Cạnh nào cũng phải dài hơn 0, nên {lo} không phải là độ dài thật. Không có tam giác: NONE.'
    if lo + mid <= hi:
        return 'NONE', f'Hai cạnh ngắn hơn cộng lại được {lo} + {mid} = {lo + mid}, không lớn hơn {hi}. Không có tam giác: NONE.'
    if a == b == c:
        return 'EQUILATERAL', f'Cả ba cạnh đều bằng {a}: EQUILATERAL.'
    if a == b or b == c or a == c:
        e = a if a in (b, c) else b
        return 'ISOSCELES', f'Đây là một tam giác thật ({lo} + {mid} > {hi}), và có đúng hai cạnh bằng nhau ({e} và {e}): ISOSCELES.'
    return 'SCALENE', f'Đây là một tam giác thật ({lo} + {mid} > {hi}), và cả ba cạnh đều khác nhau: SCALENE.'
