# Tiếng Việt cho Thế giới 2, Sa Mạc Ước Số (màn b11-b20).
from core import vi, par, DAYS_VI


@vi('b11', 'Bẻ thanh sô-cô-la', 'câu đố chia hết',
    story='Bit có một thanh sô-cô-la gồm <var>n</var> hàng và <var>m</var> cột ô vuông, và muốn lấy một miếng có đúng <var>k</var> ô.',
    task='Mỗi lần bẻ đi thẳng qua cả thanh, dọc theo một rãnh giữa hai hàng hoặc giữa hai cột. Đọc <var>n</var>, <var>m</var> và <var>k</var>. '
         'In ra <b>YES</b> nếu chỉ một lần bẻ là tách được một miếng có đúng <var>k</var> ô, nếu không thì in <b>NO</b>.',
    inp='Ba dòng: <var>n</var> (số hàng), <var>m</var> (số cột), <var>k</var>.', out='YES hoặc NO.',
    lim='1 ≤ n, m ≤ 100, 1 ≤ k &lt; n × m',
    hints=['Bẻ giữa hai hàng thì tách ra vài hàng đầy đủ: một bội số của <var>m</var> ô. Bẻ giữa hai cột thì tách ra một bội số của <var>n</var> ô.',
           ('Vậy đáp án là YES khi <var>k</var> chia hết cho một trong hai số đó.',)],
    notes=['hai cột', 'ba cột', 'một ô của thanh tí hon', 'nửa thanh tí hon', 'không có cách nào', 'chỉ một hàng', 'gần như cả thanh'])
def _(n, m, k):
    if k % m == 0:
        return 'YES', f'{k} = {k // m} hàng đầy đủ, mỗi hàng {m} ô, nên một lần bẻ giữa hai hàng là được: YES.'
    if k % n == 0:
        return 'YES', f'{k} = {k // n} cột đầy đủ, mỗi cột {n} ô, nên một lần bẻ giữa hai cột là được: YES.'
    return 'NO', (f'Các hàng đầy đủ cho một bội số của {m} ô, còn các cột đầy đủ cho một bội số của {n} ô. '
                  f'{k} không chia hết cho {m}, cũng không chia hết cho {n}: NO.')


@vi('b12', 'Ếch nhảy', 'lần nhảy lẻ và chẵn',
    story='Một chú ếch sa mạc nhảy tới <var>a</var> bước, rồi lùi lại <var>b</var> bước, rồi lại nhảy tới, cứ thế tiếp tục.',
    task='Chú ếch xuất phát từ 0. Các lần nhảy 1, 3, 5, … đi tới <var>a</var> bước, còn các lần nhảy 2, 4, 6, … lùi lại <var>b</var> bước. '
         'Nếu <var>a</var> hoặc <var>b</var> âm thì những lần nhảy đó đi theo hướng ngược lại. '
         'Đọc <var>a</var>, <var>b</var> và <var>k</var>, rồi in ra vị trí của chú ếch sau <var>k</var> lần nhảy.',
    inp='Ba dòng: <var>a</var>, <var>b</var>, <var>k</var>.', out='Một số nguyên (có thể âm).', lim='−10⁹ ≤ a, b ≤ 10⁹, 0 ≤ k ≤ 10⁹',
    hints=['Đếm số lần nhảy của mỗi loại. Trong <var>k</var> lần nhảy có <code>(k + 1) // 2</code> lần nhảy tới và <code>k // 2</code> lần lùi lại.',
           ('<var>k</var> có thể lên tới một tỉ, nên hãy cộng tất cả lại một lần thay vì nhảy từng bước:',)],
    notes=['nhảy tới và lùi lại bằng nhau', 'chỉ một lần nhảy', 'hai lần nhảy', 'những cú nhảy khổng lồ', 'những bước lùi khổng lồ',
           'trôi dần về phía sau', 'a âm', 'b âm', 'cả hai đều âm', 'a bằng 0', 'b bằng 0', 'không nhảy lần nào'])
def _(a, b, k):
    f, bk = (k + 1) // 2, k // 2
    if k == 0:
        return 0, 'Không nhảy lần nào thì chú ếch vẫn ở số 0.'
    return f * a - bk * b, f'Trong {k} lần nhảy, chú ếch nhảy tới {f} lần và lùi lại {bk} lần: {f} × {par(a)} − {bk} × {par(b)} = {f * a - bk * b}.'


@vi('b13', 'Số đối xứng', 'chữ số và elif',
    story='Thần đèn rất thích những số đọc xuôi hay đọc ngược đều như nhau, như 7, 44, 121 và 2332.',
    task='Đọc một số <var>n</var> có nhiều nhất bốn chữ số. In ra <b>YES</b> nếu đọc ngược nó vẫn như cũ, nếu không thì in <b>NO</b>. '
         'Dấu trừ cũng được tính: −121 đọc ngược sẽ là 121−, nên với số âm câu trả lời luôn là <b>NO</b>.',
    inp='Một số nguyên <var>n</var>.', out='YES hoặc NO.', lim='−9999 ≤ n ≤ 9999',
    hints=['Xử lý số âm trước, rồi xử lý riêng từng độ dài: một chữ số, hai chữ số (dưới 100), ba chữ số (dưới 1000) và bốn chữ số.',
           'Số có ba chữ số chỉ cần <code>n // 100 == n % 10</code>. Chữ số ở giữa là gì cũng được! Số có bốn chữ số cần hai phép kiểm tra: '
           'hai chữ số ngoài và hai chữ số trong.',
           ('Bắt đầu như thế này:',)],
    notes=['một chữ số', 'hai chữ số giống nhau', 'hai chữ số khác nhau', 'bốn chữ số', 'bốn chữ số, không đối xứng',
           'hai chữ số ngoài khớp, hai chữ số trong thì không', 'có số 0 ở trong', 'tận cùng bằng số 0', 'toàn số 9', 'số mười',
           'số 0 có một chữ số', 'một chữ số và dấu trừ', 'chỉ đối xứng nếu bỏ dấu trừ', 'số âm, bốn chữ số'])
def _(n):
    s = str(n)
    if n < 0:
        return 'NO', f'{n} đọc ngược sẽ là {s[::-1]}, dấu trừ bị đưa xuống cuối: NO.'
    if len(s) == 1:
        return 'YES', f'{n} chỉ có một chữ số, nên đọc xuôi hay ngược đều như nhau: YES.'
    if s == s[::-1]:
        return 'YES', f'{n} đọc ngược là {s[::-1]}, vẫn là số đó: YES.'
    return 'NO', f'{n} đọc ngược là {s[::-1]}, một số khác: NO.'


@vi('b14', 'Xáo trộn lớn nhất', 'chữ số với min và max',
    story='Thần đèn cho phép bạn xáo trộn các chữ số của một số có ba chữ số. Hãy làm cho nó lớn nhất có thể!',
    task='Đọc một số có ba chữ số <var>n</var>. In ra số lớn nhất mà bạn có thể tạo ra từ đúng ba chữ số đó. '
         'Dấu trừ phải đứng yên ở đầu, và khi đó số 0 được phép đứng trước: từ −201 bạn tạo được −012, tức là −12.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='100 ≤ n ≤ 999 hoặc −999 ≤ n ≤ −100',
    hints=['Lấy ba chữ số bằng <code>//</code> và <code>%</code>. Chữ số lớn nhất đứng đầu và chữ số nhỏ nhất đứng cuối.',
           'Với số âm thì ngược lại: −123 lớn hơn −321. Dùng <code>abs(n)</code> để lấy các chữ số của nó.',
           ('Chữ số ở giữa bằng tổng trừ đi chữ số lớn nhất và chữ số nhỏ nhất.',)],
    notes=['hai số 0', 'cả ba giống nhau', 'tăng dần', 'đã lớn nhất sẵn', 'có số 0 ở giữa', 'các chữ số lẫn lộn', 'một số âm', 'số âm có số 0',
           'số âm, hai số 0', 'số âm, các chữ số lẫn lộn'])
def _(n):
    a, b, c = (int(x) for x in str(abs(n)))
    d = sorted([a, b, c], reverse=n > 0)
    v = d[0] * 100 + d[1] * 10 + d[2]
    s = f'Các chữ số là {a}, {b} và {c}. '
    if n < 0:
        return -v, s + f'Số âm càng gần 0 thì càng lớn, nên xếp chữ số nhỏ nhất lên đầu: {d[0]}, {d[1]}, {d[2]}, thành {-v}.'
    return v, s + f'Xếp chữ số lớn nhất lên đầu: {d[0]}, {d[1]}, {d[2]}, thành {v}.'


@vi('b15', 'Ngày nghỉ trên sao Hỏa', 'nhỏ nhất và lớn nhất',
    story='Một năm trên sao Hỏa có <var>n</var> ngày. Người sao Hỏa làm việc 5 ngày, rồi nghỉ 2 ngày, cứ lặp đi lặp lại như thế. '
          'Nhưng không ai biết năm mới bắt đầu vào ngày nào trong tuần của họ!',
    task='Đọc <var>n</var>. In ra số ngày nghỉ ít nhất và nhiều nhất có thể có trong một năm sao Hỏa.',
    inp='Một số nguyên <var>n</var>.', out='Hai số nguyên trên một dòng: số nhỏ nhất, rồi đến số lớn nhất.', lim='0 ≤ n ≤ 10⁶',
    hints=['Mỗi tuần đầy đủ 7 ngày có đúng 2 ngày nghỉ, và có <code>n // 7</code> tuần đầy đủ.',
           '<code>n % 7</code> ngày dư quyết định phần còn lại. Trường hợp tốt nhất: chúng bắt đầu bằng các ngày nghỉ. '
           'Trường hợp tệ nhất: chúng bắt đầu bằng 5 ngày làm việc.',
           ('Với số ngày dư <code>r = n % 7</code>:',)],
    notes=['một năm chỉ có một ngày', 'sáu ngày', 'một tuần', 'một tuần và một ngày', 'gần hai tuần', 'một năm dài như trên Trái Đất',
           'một năm rất dài', 'một năm không có ngày nào'])
def _(n):
    w, r = divmod(n, 7)
    lo, hi = w * 2 + max(0, r - 5), w * 2 + min(r, 2)
    s = f'{n} ngày = {w} tuần đầy đủ ({w * 2} ngày nghỉ) + {r} ngày dư.'
    if r == 0:
        return [lo, hi], s + f' Không có ngày dư, nên luôn là {hi}.'
    return [lo, hi], s + f' Tốt nhất thì {min(r, 2)} ngày dư là ngày nghỉ, tệ nhất thì {max(0, r - 5)}: từ {lo} đến {hi}.'


@vi('b16', 'Xương rồng nguyên tố', 'thám tử chia hết',
    story='Cây xương rồng nguyên tố chỉ mọc ở những vị trí mang số nguyên tố. Số nguyên tố là số lớn hơn 1 và chỉ chia hết cho 1 và chính nó.',
    task='Đọc một số nguyên <var>n</var>. In ra <b>YES</b> nếu <var>n</var> là số nguyên tố, nếu không thì in <b>NO</b>.',
    inp='Một số nguyên <var>n</var>.', out='YES hoặc NO.', lim='−100 ≤ n ≤ 100',
    hints=['Một bí mật: một số không quá 100 mà không phải số nguyên tố thì luôn chia hết cho 2, 3, 5 hoặc 7. '
           '(Vì sao? 11 × 11 đã lớn hơn 100 rồi.)',
           'Cẩn thận: 2, 3, 5 và 7 chia hết cho chính chúng, và chúng LÀ số nguyên tố. Còn 1, 0 và các số âm thì không phải, vì số nguyên tố phải lớn hơn 1.',
           ('Đặt các trường hợp đặc biệt lên trước:',)],
    notes=['1 không phải số nguyên tố', 'số nguyên tố chẵn duy nhất', 'số bảy', 'bảy nhân bảy', 'số nguyên tố lớn nhất ở đây', 'một trăm',
           'bảy nhân mười một', 'mười một', 'chín', 'số 0 không phải số nguyên tố', 'số bảy có dấu trừ', 'trừ một', 'một số âm'])
def _(n):
    if n < 2:
        return 'NO', f'{n} không phải số nguyên tố: số nguyên tố phải lớn hơn 1.'
    for p in range(2, n):
        if n % p == 0:
            return 'NO', f'{n} = {p} × {n // p}, nên nó chia hết cho {p}: NO.'
    if n <= 7:
        return 'YES', f'{n} chỉ chia hết cho 1 và {n}: YES.'
    return 'YES', f'{n} không chia hết cho 2, 3, 5 hay 7, nên nó là số nguyên tố: YES.'


@vi('b17', 'Năm nhuận kế tiếp', 'bước nhảy 4, có bẫy',
    story='Lễ hội sa mạc chỉ diễn ra vào năm nhuận. Khi nào thì đến lễ hội tiếp theo? Trước năm 1 là các năm 0, −1, −2, …',
    task='Đọc một năm <var>y</var>. In ra năm nhuận đầu tiên đến hẳn <b>sau</b> <var>y</var>. '
         '(Năm nhuận là năm chia hết cho 4 nhưng không chia hết cho 100, hoặc chia hết cho 400.)',
    inp='Một số nguyên <var>y</var>.', out='Một số nguyên.', lim='−10⁶ ≤ y ≤ 10⁶',
    hints=['Trước hết tìm bội số tiếp theo của 4 sau <var>y</var>: <code>y + 4 - y % 4</code>.',
           'Phần lớn trường hợp đó là đáp án. Nhưng một năm như 1900 chia hết cho 100 mà không chia hết cho 400, nên bị bỏ qua: '
           'khi đó cộng thêm 4 nữa.',
           ('Viết bằng code:',)],
    notes=['bỏ qua năm 1900', 'ngay sau năm 2000', 'ngay trước năm 2000', 'bỏ qua năm 2100', 'năm 1', 'ngay trước năm 400', 'tương lai xa',
           'ngay sau năm 0', 'ngay trước năm 0', 'một năm âm', 'bỏ qua năm −100', 'quá khứ xa'])
def _(y):
    c = y + 4 - y % 4
    s = f'Bội số tiếp theo của 4 sau {y} là {c}.'
    if c % 100 == 0 and c % 400 != 0:
        return c + 4, s + f' Nhưng {c} chia hết cho 100 mà không chia hết cho 400, nên không phải năm nhuận. Năm nhuận kế tiếp là {c + 4}.'
    if c % 400 == 0:
        return c, s + ' Nó chia hết cho 400, nên là năm nhuận.'
    return c, s + ' Nó không chia hết cho 100, nên là năm nhuận.'


@vi('b18', 'Bài đồng ca cộng trừ', 'ghép cặp',
    story='Dàn đồng ca sa mạc hát: “trừ 1, cộng 2, trừ 3, cộng 4, …”. Bit ghi lại tổng sau mỗi câu hát.',
    task='Đọc <var>n</var> và in ra giá trị của −1 + 2 − 3 + 4 − … ± <var>n</var>. (Số lẻ thì bị trừ, số chẵn thì được cộng. Nếu <var>n</var> bằng 0 thì không ai hát và tổng là 0.)',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='0 ≤ n ≤ 10⁹',
    hints=['Ghép các số thành từng cặp: (−1 + 2) + (−3 + 4) + … Mỗi cặp cộng thêm đúng 1!',
           'Nếu <var>n</var> chẵn, có <code>n // 2</code> cặp. Nếu nó lẻ, còn một số <code>−n</code> lẻ loi ở cuối.',
           ('Một vòng lặp sẽ quá chậm với một tỉ số. Hãy dùng các cặp:',)],
    notes=['chỉ có −1', 'một cặp', 'một tỉ', 'gần một tỉ, số lẻ', 'mười', 'bảy', 'không ai hát'])
def _(n):
    if n == 0:
        return 0, 'Không có số nào để cộng hay trừ, nên tổng là 0.'
    if n % 2 == 0:
        return n // 2, f'{n} số tạo thành {n // 2} cặp như (−1 + 2), và mỗi cặp cộng thêm 1: {n // 2}.'
    p = (n - 1) // 2
    if p == 0:
        return -1, 'Chỉ có −1, nên tổng là −1.'
    return p - n, f'{n - 1} số đầu tiên tạo thành {p} cặp, mỗi cặp bằng 1, và −{n} còn lại một mình: {p} − {n} = {p - n}.'


@vi('b19', 'Câu đố số dư', 'tìm kiếm với %',
    story='Một con nhân sư hỏi: “Số nhỏ nhất, không nhỏ hơn <var>n</var>, mà chia cho <var>k</var> dư <var>r</var> là số nào?”',
    task='Đọc <var>n</var>, <var>k</var> và <var>r</var>. In ra số nguyên nhỏ nhất <var>x</var> sao cho x ≥ n và x % k == r.',
    inp='Ba dòng: <var>n</var>, <var>k</var>, <var>r</var>.', out='Một số nguyên.', lim='−10⁹ ≤ n ≤ 10⁹, 1 ≤ k ≤ 1000, 0 ≤ r &lt; k',
    hints=['Một vòng lặp nhỏ là đủ: bắt đầu từ <var>n</var> và tăng dần từng 1 cho đến khi số dư đúng. Nhiều nhất chỉ mất <var>k</var> bước!',
           'Trong Python, số dư ở đây không bao giờ âm: <code>-10 % 7</code> bằng 4, vì −10 lớn hơn −14 đúng 4.',
           ('Vòng lặp <code>while</code> lặp lại chừng nào điều kiện của nó còn đúng:', ['# sai số dư?'])],
    notes=['số 0 thỏa mãn luôn', 'bắt đầu từ số 0', 'gần trọn một vòng', 'một số lớn', 'ngay số kế tiếp', 'k bằng 1', 'bắt đầu từ số âm',
           'số âm thỏa mãn ngay', 'tăng đến số 0', 'một số âm lớn'])
def _(n, k, r):
    m = n % k
    if m == r:
        return n, f'{n} % {k} = {r} rồi, nên chính {n} là đáp án.'
    step = (r - m) % k
    return n + step, f'{n} % {k} = {m}, nhưng ta cần {r}. Đếm tăng dần từ {n}, số dư đạt {r} sau {step} bước: {n + step} % {k} = {r}.'


@vi('b20', 'Tuần lễ mọt sách', 'làm tròn lên và chu kỳ',
    story='Bit bắt đầu đọc một cuốn sách <var>n</var> trang vào một ngày Thứ Hai, và mỗi ngày đọc <var>p</var> trang '
          '(hoặc ít hơn vào ngày cuối, nếu chỉ còn bấy nhiêu).',
    task='Đọc <var>n</var> và <var>p</var>. In ra số ngày Bit cần để đọc xong cuốn sách, và thứ của ngày cuối cùng dưới dạng một số: '
         '1 = Thứ Hai, 2 = Thứ Ba, …, 7 = Chủ Nhật.',
    inp='Hai dòng: <var>n</var>, rồi đến <var>p</var>.', out='Hai số nguyên trên một dòng: số ngày và thứ trong tuần.',
    lim='1 ≤ n ≤ 10⁶, 1 ≤ p ≤ 1000',
    hints=['Số ngày là <var>n</var> ÷ <var>p</var> làm tròn lên, giống như những con lạc đà trong màn Đoàn lạc đà.',
           'Ngày 1 là Thứ Hai và ngày 8 lại là Thứ Hai. Ngày <var>d</var> ứng với thứ <code>(d - 1) % 7 + 1</code>.',
           ('Hai bước:',)],
    notes=['một cuốn sách rất ngắn', 'tám ngày', 'một trang', 'mỗi ngày một trang', 'đúng hai tuần', 'hơn hai tuần một chút'])
def _(n, p):
    d = (n + p - 1) // p
    wd = (d - 1) % 7 + 1
    s = f'{n} ÷ {p} làm tròn lên là {d} ngày.' if n % p else f'{n} ÷ {p} = {d} ngày, vừa tròn.'
    return [d, wd], s + f' Ngày {d} là {DAYS_VI[wd - 1]}: ({d} − 1) % 7 + 1 = {wd}.'
