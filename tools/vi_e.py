# Tiếng Việt cho Thế giới 5, Lâu Đài Logic (màn e1-e10).
from core import vi, leap, days_in, par


@vi('e1', 'Người khác biệt', 'logic chẵn lẻ',
    story='Bốn lính gác lâu đài giơ những tấm khiên có ghi số. Ba số giống nhau ở một điểm: đều chẵn hoặc đều lẻ. Có một lính gác khác biệt!',
    task='Đọc bốn số. Có đúng một số là số chẵn trong khi các số khác lẻ, hoặc là số lẻ trong khi các số khác chẵn. '
         'In ra vị trí của nó: 1, 2, 3 hoặc 4.',
    inp='Bốn dòng, mỗi dòng một số.', out='Một số nguyên: 1, 2, 3 hoặc 4.', lim='−1000 ≤ mỗi số ≤ 1000',
    hints=['Số khác biệt không phải lúc nào cũng là số lẻ! Trong 1, 3, 5, 6, đó là số chẵn 6.',
           'Đếm số lượng số chẵn trước. Nếu chỉ có một, hãy tìm số chẵn. Nếu có ba, hãy tìm số lẻ. Trong Python, <code>-7 % 2</code> bằng 1, nên số âm không cần xử lý gì đặc biệt. Và 0 là số chẵn!',
           ('Đếm số chẵn, rồi tìm kiếm:', ['# … tương tự với b, c và d', '# tìm số chẵn', '# tìm số lẻ'])],
    notes=['lính gác đầu tiên mang số lẻ', 'lính gác đầu tiên mang số chẵn', 'một số chẵn ở giữa', 'một số lẻ lẻ loi ở cuối',
           'những số lớn', 'lính gác thứ hai', 'toàn số âm', 'số 0 là số chẵn', 'có âm có dương', 'một số giữa các số 0'])
def _(a, b, c, d):
    xs = [a, b, c, d]
    ev = [x for x in xs if x % 2 == 0]
    if len(ev) == 1:
        p = xs.index(ev[0]) + 1
        return p, f'Chỉ có {ev[0]} là số chẵn, còn ba số kia đều lẻ. Nó đứng ở vị trí {p}.'
    od = [x for x in xs if x % 2]
    p = xs.index(od[0]) + 1
    return p, f'Chỉ có {od[0]} là số lẻ, còn ba số kia đều chẵn. Nó đứng ở vị trí {p}.'


@vi('e2', 'Nước đi của quân xe', 'ba trường hợp',
    story='Quân xe của lâu đài đi bao nhiêu ô cũng được theo một đường thẳng: dọc theo cột hoặc dọc theo hàng của nó.',
    task='Đọc ô của quân xe (<var>x1</var>, <var>y1</var>) và một ô đích (<var>x2</var>, <var>y2</var>). '
         'In ra số nước đi ít nhất để quân xe đến được ô đích.',
    inp='Bốn dòng: <var>x1</var>, <var>y1</var>, <var>x2</var>, <var>y2</var>.', out='Một số nguyên.', lim='1 ≤ x1, y1, x2, y2 ≤ 8',
    hints=['Chỉ có ba đáp án có thể xảy ra: 0, 1 hoặc 2.',
           ('Đã ở đó rồi? 0 nước. Cùng cột hoặc cùng hàng? 1 nước. Mọi trường hợp khác cần 2 nước: một nước theo hàng và một nước theo cột.',)],
    notes=['đã ở đó rồi', 'cùng hàng', 'từ góc này sang góc kia', 'cùng cột', 'cách một bước chéo'])
def _(x1, y1, x2, y2):
    if x1 == x2 and y1 == y2:
        return 0, 'Quân xe đã ở ngay ô đích: 0 nước.'
    if x1 == x2:
        return 1, f'Cả hai ô đều ở cột {x1}, nên chỉ cần một nước đi thẳng: 1.'
    if y1 == y2:
        return 1, f'Cả hai ô đều ở hàng {y1}, nên chỉ cần một nước đi thẳng: 1.'
    return 2, f'Khác cột và khác hàng: trước hết đi đến ({x2}, {y1}), rồi đến ({x2}, {y2}). Đó là 2 nước.'


@vi('e3', 'Bước đi của quân vua', 'max()',
    story='Quân vua của lâu đài mỗi lần đi một ô, theo bất kỳ hướng nào trong 8 hướng, kể cả đường chéo.',
    task='Đọc ô của quân vua (<var>x1</var>, <var>y1</var>) và một ô đích (<var>x2</var>, <var>y2</var>). In ra số bước ít nhất mà quân vua cần.',
    inp='Bốn dòng: <var>x1</var>, <var>y1</var>, <var>x2</var>, <var>y2</var>.', out='Một số nguyên.', lim='1 ≤ x1, y1, x2, y2 ≤ 8',
    hints=['Một bước chéo đưa quân vua đi một cột <b>và</b> một hàng cùng một lúc.',
           'Giả sử quân vua phải đi 2 cột và 5 hàng. Hai bước chéo lo được 2 cột và 2 hàng, rồi 3 bước thẳng đi nốt số hàng còn lại: '
           'tổng cộng 5 bước.',
           ('Vậy đáp án là khoảng cách lớn hơn trong hai khoảng cách.',)],
    notes=['từ góc này sang góc kia', 'đi thẳng lên', 'đi thẳng ngang', 'xuống dưới và sang phải', 'một quãng đường ngang dài'])
def _(x1, y1, x2, y2):
    dx, dy = abs(x2 - x1), abs(y2 - y1)
    m = max(dx, dy)
    if m == 0:
        return 0, 'Quân vua đã ở đó rồi: 0 bước.'
    if dx == 0 or dy == 0:
        return m, f'Ô đích cách {m} ô theo một đường thẳng: {m} bước.'
    if dx == dy:
        return m, f'{dx} cột và {dy} hàng: {m} bước chéo đi được cả hai cùng lúc.'
    lo = min(dx, dy)
    return m, f'Còn {dx} cột và {dy} hàng phải đi: {lo} bước chéo, rồi {m - lo} bước thẳng. Tức là max({dx}, {dy}) = {m}.'


@vi('e4', 'Bước nhảy của quân mã', 'and · or với abs()',
    story='Quân mã của lâu đài nhảy theo hình chữ L: 2 ô theo một hướng và 1 ô theo hướng kia.',
    task='Đọc ô của quân mã (<var>x1</var>, <var>y1</var>) và một ô đích (<var>x2</var>, <var>y2</var>). In ra <b>YES</b> nếu quân mã có thể '
         'đến ô đích chỉ với đúng một bước nhảy, nếu không thì in <b>NO</b>.',
    inp='Bốn dòng: <var>x1</var>, <var>y1</var>, <var>x2</var>, <var>y2</var>.', out='YES hoặc NO.', lim='1 ≤ x1, y1, x2, y2 ≤ 8',
    hints=['Tính xem ô đích cách bao xa, theo cột và theo hàng. Dùng <code>abs()</code> để trái hay phải (lên hay xuống) đều như nhau.',
           ('Một bước nhảy của quân mã là 1 cột và 2 hàng, hoặc 2 cột và 1 hàng.',)],
    notes=['sang phải hai, lên một', 'sang trái hai, xuống một', 'sang phải một, xuống hai', 'đứng yên', 'một đường chéo', 'ba ô thẳng hàng',
           'từ góc bàn cờ'])
def _(x1, y1, x2, y2):
    dx, dy = abs(x2 - x1), abs(y2 - y1)
    if {dx, dy} == {1, 2}:
        return 'YES', f'Ô đích cách {dx} cột và {dy} hàng: một hình chữ L. YES.'
    return 'NO', f'Ô đích cách {dx} cột và {dy} hàng, nhưng một bước nhảy cần 1 và 2 (theo thứ tự nào cũng được): NO.'


@vi('e5', 'Nước đi của quân tượng', 'màu ô và đường chéo',
    story='Quân tượng của lâu đài trượt theo đường chéo, bao nhiêu ô cũng được. Nó không bao giờ rời khỏi màu ô mà nó đang đứng!',
    task='Đọc ô của quân tượng (<var>x1</var>, <var>y1</var>) và một ô đích (<var>x2</var>, <var>y2</var>). In ra số nước đi ít nhất để đến ô đích, '
         'hoặc <b>NEVER</b> nếu quân tượng không bao giờ đến được đó.',
    inp='Bốn dòng: <var>x1</var>, <var>y1</var>, <var>x2</var>, <var>y2</var>.', out='0, 1, 2 hoặc NEVER.', lim='1 ≤ x1, y1, x2, y2 ≤ 8',
    hints=['Hai ô cùng màu khi <code>(x + y) % 2</code> của chúng như nhau (bạn còn nhớ màn Màu ô cờ chứ?). Khác màu nghĩa là NEVER.',
           'Hai ô nằm trên cùng một đường chéo khi khoảng cách theo cột bằng khoảng cách theo hàng: <code>abs(x2 - x1) == abs(y2 - y1)</code>.',
           ('Mọi ô cùng màu khác cần đúng 2 nước. Kiểm tra các trường hợp theo đúng thứ tự:',)],
    notes=['đã ở đó rồi', 'một đường chéo ngắn', 'cùng màu, không cùng đường chéo', 'đường chéo còn lại', 'ở xa, cùng màu',
           'một chuyến đi hai nước', 'ngay ô bên cạnh',
           'một đường chéo đi xuống',
           'hai nước dọc theo mép trên'])
def _(x1, y1, x2, y2):
    if (x1, y1) == (x2, y2):
        return 0, 'Quân tượng đã ở đó rồi: 0 nước.'
    s1, s2 = x1 + y1, x2 + y2
    if s1 % 2 != s2 % 2:
        return 'NEVER', f'{x1} + {y1} = {s1} và {x2} + {y2} = {s2}: một số chẵn và một số lẻ, nên hai ô khác màu. NEVER.'
    dx, dy = abs(x2 - x1), abs(y2 - y1)
    if dx == dy:
        return 1, f'Ô đích cách {dx} cột và {dy} hàng: cùng một đường chéo, nên 1 nước.'
    kind = 'chẵn' if s1 % 2 == 0 else 'lẻ'
    return 2, f'Cùng màu ({s1} và {s2} đều là số {kind}), nhưng {dx} cột và {dy} hàng thì không phải đường chéo: 2 nước.'


@vi('e6', 'Ba người bạn gặp nhau', 'min() và max()',
    story='Ba người bạn sống trên con đường thẳng dài của lâu đài, ở các nhà số <var>x1</var>, <var>x2</var> và <var>x3</var>. '
          'Họ muốn gặp nhau ở một điểm trên đường. (Bên trái nhà số 0, các nhà mang số âm.)',
    task='Đọc vị trí ba ngôi nhà. In ra tổng quãng đường nhỏ nhất mà ba người bạn phải đi để gặp nhau tại một điểm.',
    inp='Ba dòng, mỗi dòng một vị trí.', out='Một số nguyên.', lim='−1000 ≤ x1, x2, x3 ≤ 1000',
    hints=['Thử gặp nhau ở nhà của người bạn ở giữa. Người bạn ở giữa đi 0, còn hai người kia đi về phía nhau.',
           ('Dù gặp nhau ở đâu giữa hai người, hai người bạn ở ngoài cùng nhau đi hết cả khoảng cách giữa hai nhà của họ. Vậy tổng là…',)],
    notes=['cả ba ở một nhà', 'hai người ở đầu đường', 'một người ở giữa', 'hàng xóm sát vách', 'hai người ở một nhà', 'ở hai phía số 0',
           'đều ở bên trái số 0', 'hai người ở nhà số 0', 'hai đầu đường'])
def _(x1, x2, x3):
    lo, mid, hi = sorted((x1, x2, x3))
    if lo == hi:
        return 0, 'Cả ba sống ở cùng một chỗ, nên không ai phải đi: 0.'
    return hi - lo, (f'Gặp nhau ở nhà giữa, {mid}: {mid} − {par(lo)} = {mid - lo} cộng {hi} − {par(mid)} = {hi - mid}, tổng cộng là {hi - lo}. '
                     f'Hai người bạn ở ngoài không bao giờ đi ít hơn khoảng cách giữa họ, {hi} − {par(lo)}.')


@vi('e7', 'Lát gạch sân', 'làm tròn lên hai lần',
    story='Sân lâu đài rộng <var>n</var> × <var>m</var> mét. Nó phải được lát bằng những viên gạch vuông <var>a</var> × <var>a</var> mét. '
          'Gạch có thể chìa ra ngoài mép sân, nhưng không được cắt.',
    task='Đọc <var>n</var>, <var>m</var> và <var>a</var>. In ra số viên gạch ít nhất cần để lát kín cả sân.',
    inp='Ba dòng: <var>n</var>, <var>m</var>, <var>a</var>.', out='Một số nguyên.', lim='1 ≤ n, m, a ≤ 10⁹',
    hints=['Đếm riêng số gạch dọc theo mỗi cạnh. Dọc theo một cạnh dài <var>n</var> mét, bạn cần n ÷ a viên, làm tròn <b>lên</b>.',
           ('Làm tròn lên với số nguyên: <code>(n + a - 1) // a</code>. Rồi nhân hai cạnh với nhau.',)],
    notes=['một viên gạch', 'một cái sân khổng lồ', 'một viên gạch khổng lồ', 'chìa ra ở cả hai bên', 'một cái sân dài và hẹp'])
def _(n, m, a):
    x, y = (n + a - 1) // a, (m + a - 1) // a

    def side(L, k):
        return f'{L} ÷ {a} làm tròn lên là {k}' if L % a else f'{L} ÷ {a} = {k}'
    return x * y, f'Dọc theo một cạnh: {side(n, x)}. Dọc theo cạnh kia: {side(m, y)}. Số gạch: {x} × {y} = {x * y}.'


@vi('e8', 'Số ngày trong tháng', 'elif với năm nhuận',
    story='Người giữ lịch của lâu đài cần biết mỗi tháng có bao nhiêu ngày.',
    task='Đọc tháng <var>m</var> (1 đến 12) và năm <var>y</var>. In ra số ngày trong tháng đó. Tháng 2 có 29 ngày vào năm nhuận '
         'và 28 ngày vào các năm khác. Các tháng 4, 6, 9 và 11 có 30 ngày, và tất cả các tháng còn lại có 31 ngày.',
    inp='Hai dòng: <var>m</var>, rồi đến <var>y</var>.', out='Một số nguyên.', lim='1 ≤ m ≤ 12, 1 ≤ y ≤ 9999',
    hints=['Nhớ lại quy tắc năm nhuận: một năm là năm nhuận nếu nó chia hết cho 4 nhưng không chia hết cho 100, '
           'hoặc nếu nó chia hết cho 400.',
           ('Xử lý tháng 2 trước, rồi đến các tháng có 30 ngày.',)],
    notes=['tháng 2 của một năm thường', 'một năm tròn thế kỷ', 'chia hết cho 400', 'tháng 1', 'tháng 12', 'tháng 11', 'tháng 7',
           'tháng 9 của năm 1'])
def _(m, y):
    if m == 2:
        if leap(y):
            why = 'chia hết cho 400' if y % 400 == 0 else 'chia hết cho 4 và không chia hết cho 100'
            return 29, f'Năm {y} {why}, nên đó là năm nhuận: tháng 2 có 29 ngày.'
        why = 'chia hết cho 100 nhưng không chia hết cho 400' if y % 100 == 0 else 'không chia hết cho 4'
        return 28, f'Năm {y} {why}, nên đó không phải năm nhuận: tháng 2 có 28 ngày.'
    if days_in(m, y) == 30:
        return 30, f'Tháng {m} là một trong các tháng có 30 ngày.'
    return 31, f'Tháng {m} có 31 ngày.'


@vi('e9', 'Ngày mai là ngày nào', 'nhiều trường hợp',
    story='Mỗi tối, người truyền tin của lâu đài thông báo ngày của hôm sau. Hãy giúp Bit viết lời cho người truyền tin!',
    task='Đọc ngày hôm nay: ngày <var>d</var>, tháng <var>m</var> và năm <var>y</var>. In ra ngày mai theo cùng dạng: '
         'ngày, tháng và năm trên một dòng.',
    inp='Ba dòng: <var>d</var>, <var>m</var>, <var>y</var>.', out='Ba số nguyên trên một dòng.',
    lim='Ngày đã cho là một ngày có thật, 1 ≤ y ≤ 9998',
    hints=['Trước hết tính xem tháng này có bao nhiêu ngày, giống như trong màn Số ngày trong tháng. Gọi số đó là <var>last</var>.',
           'Nếu hôm nay không phải ngày cuối tháng, ngày mai đơn giản là <code>d + 1</code>. Nếu là ngày cuối, ngày mai là ngày 1 '
           'của tháng sau, và sau tháng 12 là tháng 1 của năm sau.',
           ('Ghép lại với nhau:', ['# … tính last trước …'])],
    notes=['cuối tháng 2', 'tháng 2 của năm nhuận', 'ngày nhuận', 'cuối tháng 4', 'tháng 5 có 31 ngày', 'cuối tháng 1',
           'không phải năm nhuận'])
def _(d, m, y):
    last = days_in(m, y)
    extra = (' (năm nhuận)' if leap(y) else ' (không phải năm nhuận)') if m == 2 else ''
    if d < last:
        return [d + 1, m, y], f'Tháng {m} năm {y}{extra} có {last} ngày, và ngày {d} không phải ngày cuối: ngày mai là {d + 1} {m} {y}.'
    if m < 12:
        return [1, m + 1, y], f'Ngày {d} là ngày cuối của tháng {m} năm {y}{extra}, nên ngày mai là ngày 1 tháng {m + 1}: 1 {m + 1} {y}.'
    return [1, 1, y + 1], f'Ngày 31 tháng 12 là ngày cuối cùng của năm, nên ngày mai là ngày 1 tháng 1 năm {y + 1}: 1 1 {y + 1}.'


@vi('e10', 'Vé may mắn', 'tổng các chữ số',
    story='Vé xe điện của lâu đài có số gồm sáu chữ số. Một tấm vé là may mắn khi tổng ba chữ số đầu bằng tổng ba chữ số cuối.',
    task='Đọc số vé <var>n</var> có sáu chữ số. In ra <b>YES</b> nếu vé may mắn, nếu không thì in <b>NO</b>.',
    inp='Một số nguyên <var>n</var>.', out='YES hoặc NO.', lim='100000 ≤ n ≤ 999999',
    hints=['Chia tấm vé thành hai nửa: <code>n // 1000</code> cho ba chữ số đầu, và <code>n % 1000</code> cho ba chữ số cuối.',
           ('Mỗi nửa là một số có ba chữ số, và bạn đã biết cách cộng các chữ số của nó rồi!',)],
    notes=['các số 0 ở giữa', 'toàn số 9', 'tổng bằng nhau, chữ số khác nhau', 'suýt may mắn', 'lệch một', 'các chữ số lẫn lộn'])
def _(n):
    ds = [int(ch) for ch in str(n)]
    s1, s2 = sum(ds[:3]), sum(ds[3:])
    t = f'{ds[0]} + {ds[1]} + {ds[2]} = {s1} và {ds[3]} + {ds[4]} + {ds[5]} = {s2}.'
    if s1 == s2:
        return 'YES', t + ' Bằng nhau: vé may mắn!'
    return 'NO', t + ' Khác nhau: không may mắn.'
