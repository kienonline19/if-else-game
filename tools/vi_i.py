# Tiếng Việt cho Thế giới 9, Đỉnh Olympic (màn i1-i13). Xem vi() trong core.py.
from math import comb, isqrt
from core import vi, par, seq, chain, power

IN_LIST = 'Hai dòng: <var>n</var>, rồi đến <var>n</var> số cách nhau bằng dấu cách.'


@vi('i1', 'Đoạn dốc dài nhất', 'bộ đếm bắt đầu lại',
    story='Chào mừng bạn đến Đỉnh Olympic! Đường lên đỉnh lúc lên, lúc xuống, rồi lại lên. Huấn luyện viên Yeti đã ghi lại độ cao sau mỗi phút leo núi. (Dưới mực nước biển, độ cao là số âm.)',
    task='Đọc <var>n</var> độ cao. Tìm đoạn liên tiếp dài nhất mà mỗi độ cao đều <b>lớn hơn</b> độ cao ngay trước nó. In ra đoạn đó có bao nhiêu độ cao.',
    inp=IN_LIST, out='Một số nguyên.', lim='1 ≤ n ≤ 100, −9000 ≤ mỗi độ cao ≤ 9000',
    hints=['Bài này giống màn Chuỗi màu may mắn ở Công Viên Đu Quay. So sánh mỗi độ cao với độ cao trước nó: đường vẫn đang lên, hay một đoạn mới bắt đầu?',
           ('Một đoạn mới bắt đầu với độ dài 1. Và đừng quên so sánh với kỷ lục <b>sau mỗi độ cao</b>.',)],
    notes=['chỉ có một độ cao', 'lên suốt cả đường', 'chỗ bằng phẳng không tính là lên', 'đoạn tốt nhất ở cuối', 'đoạn tốt nhất ở đầu', 'lên rồi xuống liên tục', 'một ngày dài',
           'đi lên từ dưới mực nước biển', 'càng lúc càng sâu', 'quanh số 0'])
def _(n, *a):
    best, run = [a[0]], [a[0]]
    for x in a[1:]:
        run = run + [x] if x > run[-1] else [x]
        if len(run) > len(best):
            best = run
    if len(best) == 1:
        return 1, 'Đường không bao giờ đi lên, nên đoạn dài nhất chỉ có 1 độ cao.' if n > 1 else 'Chỉ có một độ cao, nên đoạn này dài 1.'
    return len(best), f'Đoạn dài nhất là {" → ".join(map(str, best[:10]))}: {len(best)} độ cao.'


@vi('i2', 'Nhà buôn pha lê', 'giá thấp nhất cho đến nay',
    story='Ở khu chợ dưới đỉnh núi, giá một viên pha lê mỗi ngày một khác. Có hôm còn được cho không! Huấn luyện viên Yeti muốn mua một viên rồi bán lại vào một ngày <b>sau đó</b>.',
    task='Đọc giá của <var>n</var> ngày. In ra số tiền lãi lớn nhất có thể. Nếu không thể có lãi thì không mua gì cả: in 0.',
    inp=IN_LIST, out='Một số nguyên.', lim='1 ≤ n ≤ 1000, 0 ≤ mỗi giá ≤ 10⁹',
    hints=['Giá cao nhất trừ giá thấp nhất không phải lúc nào cũng đúng: giá cao nhất có thể đến trước!',
           'Hãy tưởng tượng hôm nay bán. Vậy nên mua vào ngày nào? Vào ngày rẻ nhất <b>cho đến nay</b>.',
           ('Vì vậy hãy đi qua các ngày một lần, và nhớ giá thấp nhất cho đến nay.',)],
    notes=['chỉ có một ngày', 'mua rồi bán', 'giá thấp nhất đến quá muộn', 'giá cao nhất đến quá sớm', 'giá lúc nào cũng như nhau', 'viên pha lê cho nhà vua', 'hai tuần',
           'viên pha lê được cho không', 'lúc nào cũng cho không'])
def _(n, *a):
    best, lo, pair = 0, a[0], None
    for x in a:
        lo = min(lo, x)
        if x - lo > best:
            best, pair = x - lo, (lo, x)
    if not pair:
        return 0, 'Giá không bao giờ tăng, nên không mua gì cả: 0.' if n > 1 else 'Chỉ có một ngày thì không có ngày nào sau đó để bán: 0.'
    return best, f'Mua với giá {pair[0]} và sau đó bán với giá {pair[1]}: {pair[1]} − {pair[0]} = {best}. Không có hai ngày nào tốt hơn.'


@vi('i3', 'Trăm trâu trăm cỏ', 'thử mọi trường hợp',
    story='Một câu đố cổ: “Trăm trâu trăm cỏ. Trâu đứng ăn năm, trâu nằm ăn ba, lụ khụ trâu già, ba con một bó. Hỏi có bao nhiêu trâu đứng, trâu nằm, trâu già?”',
    task='Đọc số trâu <var>n</var> và số bó cỏ <var>m</var>. In ra mọi đáp án, mỗi đáp án trên một dòng: số trâu đứng, trâu nằm và trâu già. Bắt đầu từ đáp án có ít trâu đứng nhất. '
         'Loại nào cũng có ít nhất một con, và cỏ được ăn hết. Nếu không có đáp án nào, in <b>NONE</b>.',
    inp='Hai dòng: <var>n</var>, rồi đến <var>m</var>.', out='Mỗi dòng ba số nguyên, hoặc NONE.', lim='1 ≤ n, m ≤ 500',
    hints=['Thử mọi số trâu đứng <var>x</var> và mọi số trâu nằm <var>y</var> bằng hai vòng lặp. Khi đó số trâu già không còn là bí mật nữa: <var>z</var> = <var>n</var> − <var>x</var> − <var>y</var>.',
           'Thêm vòng lặp thứ ba cho <var>z</var> thì vẫn đúng, nhưng quá chậm với 500 con trâu.',
           ('Ba con trâu già chung một bó, nên <var>z</var> phải chia hết cho 3.',)],
    notes=['quá ít trâu', 'một, một và ba', 'còn thừa một ít cỏ', 'nhiều trâu nằm hơn', 'mỗi thứ ba mươi', 'quá nhiều cỏ', 'đàn trâu lớn nhất',
           'chỉ được nếu không có trâu nằm',
           'chỉ được nếu không có trâu già'])
def _(n, m):
    sols = [(x, y, n - x - y) for x in range(1, m // 5 + 1) for y in range(1, m // 3 + 1) if n - x - y > 0 and (n - x - y) % 3 == 0 and 15 * x + 9 * y + n - x - y == 3 * m]
    if not sols:
        return 'NONE', f'Không có cách nào để {n} con trâu ăn vừa hết {m} bó cỏ.' if n > 4 else 'Cần ít nhất 5 con trâu: một con đứng, một con nằm và ba con già.'
    x, y, z = sols[0]
    return '\n'.join(' '.join(map(str, s)) for s in sols), f'Có {len(sols)} đáp án. Đáp án đầu tiên: {x} + {y} + {z} = {n} con trâu ăn 5 × {x} + 3 × {y} + {z} ÷ 3 = {5 * x} + {3 * y} + {z // 3} = {m} bó cỏ.'


@vi('i4', 'Nhát cắt công bằng', 'bên trái và bên phải',
    story='Hai đội leo núi chia nhau một thanh sô-cô-la dài. Trên mỗi miếng có ghi một số: nó đáng giá bao nhiêu. Có những miếng đắng còn có giá trị nhỏ hơn không.',
    task='Thanh sô-cô-la được cắt ở một chỗ sao cho mỗi đội có ít nhất một miếng. Đọc <var>n</var> số. In ra có bao nhiêu chỗ cắt mà phần bên trái và phần bên phải có giá trị bằng nhau.',
    inp=IN_LIST, out='Một số nguyên.', lim='1 ≤ n ≤ 100, −1000 ≤ mỗi số ≤ 1000',
    hints=['Bạn có thể cộng lại cả hai phần cho từng chỗ cắt. Nhưng nếu biết tổng của <b>tất cả</b> các miếng và tổng bên trái, bạn cũng biết luôn tổng bên phải.',
           ('Di chuyển chỗ cắt từ trái sang phải. Mỗi bước thêm một miếng vào phần bên trái. Sau miếng cuối cùng thì không có chỗ cắt nào!',)],
    notes=['một miếng thì không cắt được', 'đúng ở giữa', 'tổng bằng không, nhưng hai phần khác nhau', 'cắt chỗ nào cũng công bằng', 'hai chỗ cắt công bằng', 'sau miếng đầu tiên', 'trước miếng cuối cùng', 'có số không ở giữa'])
def _(n, *a):
    t, c, left = sum(a), [], 0
    for i in range(n - 1):
        left += a[i]
        if 2 * left == t:
            c.append(i + 1)
    if n == 1:
        return 0, 'Một miếng thì không cắt được, nên không có chỗ nào công bằng.'
    if not c:
        return 0, f'Tất cả các miếng cộng lại đáng giá {t}' + (', và không chỗ cắt nào cho hai bên bằng nhau.' if t % 2 == 0 else ', một số lẻ. Không thể chia thành hai phần bằng nhau.')
    return len(c), f'Tất cả các miếng cộng lại đáng giá {t}, nên mỗi phần phải đáng giá {t // 2}. Điều đó đúng sau miếng thứ {seq(c)}: {len(c)} chỗ.'


@vi('i5', 'Sức mạnh nhân đôi', 'thử từng cặp',
    story='Một bức tường băng chắn ngang đường. Hai viên pha lê hợp sức có thể làm nó tan chảy: sức mạnh của chúng là <b>tích</b> của hai số. Huấn luyện viên Yeti mỉm cười: “Hãy để ý những viên pha lê dưới không!”',
    task='Đọc các số của <var>n</var> viên pha lê. In ra tích lớn nhất của hai viên pha lê khác nhau. (Hai viên có thể mang cùng một số.)',
    inp=IN_LIST, out='Một số nguyên.', lim='2 ≤ n ≤ 100, −10⁹ ≤ mỗi số ≤ 10⁹',
    hints=['Tích của hai số âm là số dương! Với −10, −4, 5 và 6 thì tích lớn nhất là (−10) × (−4) = 40.',
           ('Thử từng cặp, như trong màn Cặp đôi xe đạp. Tích đầu tiên là giá trị ban đầu tốt, vì có thể mọi tích đều âm.',)],
    notes=['không có lựa chọn nào khác', 'số không vẫn hơn số âm', 'tất cả đều dưới không', 'số không thắng', 'hai lần cùng một số', 'mỗi viên pha lê chỉ tính một lần', 'sức mạnh khổng lồ', 'một túi đầy pha lê'])
def _(n, *a):
    b = sorted(a)
    p, q = b[0] * b[1], b[-1] * b[-2]
    if n == 2:
        return p, f'Chỉ có một cặp: {par(a[0])} × {par(a[1])} = {p}.'
    x, y, o = (b[0], b[1], (b[-1], b[-2])) if p > q else (b[-1], b[-2], (b[0], b[1]))
    m = max(p, q)
    more = f' Ứng viên còn lại, {par(o[0])} × {par(o[1])} = {o[0] * o[1]}, {"không tốt hơn" if o[0] * o[1] == m else "thì nhỏ hơn"}.' if o[0] < 0 and o[1] < 0 or p > q else ''
    return m, f'{par(x)} × {par(y)} = {m}, và không cặp nào cho kết quả lớn hơn.{more}'


@vi('i6', 'Hai bạn gần nhau nhất', 'sắp xếp sẽ giúp bạn',
    story='Các bạn yeti nhỏ đứng trên sườn núi, mỗi bạn ở một độ cao. Bạn nào có đường đến chỗ bạn mình ngắn nhất?',
    task='Đọc <var>n</var> độ cao. In ra hiệu nhỏ nhất giữa độ cao của hai bạn yeti.',
    inp=IN_LIST, out='Một số nguyên.', lim='2 ≤ n ≤ 1000, −10⁹ ≤ mỗi độ cao ≤ 10⁹',
    hints=['Bạn có thể so sánh mỗi bạn yeti với mọi bạn khác. Với 1000 bạn thì có khoảng 500 000 cặp. Cách đó làm được, nhưng còn có cách hay hơn!',
           ('Sắp xếp các độ cao: <code>a.sort()</code>. Sau đó hai bạn gần nhau nhất luôn đứng ngay cạnh nhau.',)],
    notes=['chỉ có hai bạn yeti', 'có bạn đứng dưới không', 'ở hai phía của số không', 'hai số gần nhau nhất lại đứng xa nhau trong danh sách', 'xa nhau hết mức có thể', 'khoảng cách nào cũng bằng nhau', 'một nhóm đông',
           'bạn ở độ cao 0 có người bạn gần nhất', 'hai bạn ở độ cao 0', 'tất cả đều dưới không'])
def _(n, *a):
    b = sorted(a)
    g, i = min((b[i] - b[i - 1], i) for i in range(1, n))
    if g == 0:
        return 0, f'Hai bạn yeti đứng ở cùng độ cao {b[i]}, nên hiệu bằng 0.'
    return g, f'Sau khi sắp xếp: {seq(b)}. ' + (f'{b[i]} − {par(b[i - 1])} = {g} là khoảng cách nhỏ nhất.' if n > 2 else f'{b[1]} − {par(b[0])} = {g}.')


@vi('i7', 'Tam giác vuông', 'hai vòng lặp thay cho ba',
    story='Lều đứng vững nếu mặt bên của nó là một tam giác vuông, ví dụ với các cạnh 3, 4 và 5: 3 × 3 + 4 × 4 = 5 × 5. Huấn luyện viên Yeti có những chiếc cọc dài 1, 2, 3, … đến <var>n</var>.',
    task='Đọc <var>n</var>. In ra có bao nhiêu tam giác vuông khác nhau với các cạnh nguyên <var>a</var>, <var>b</var> và <var>c</var>: <var>a</var> ≤ <var>b</var>, <var>a</var>² + <var>b</var>² = <var>c</var>², và <var>c</var> không quá <var>n</var>.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='1 ≤ n ≤ 500',
    hints=['Ba vòng lặp cho <var>a</var>, <var>b</var> và <var>c</var> sẽ tìm được mọi tam giác, nhưng với 500 chiếc cọc thì cần hơn 20 triệu vòng. Nếu biết <var>a</var> và <var>b</var> thì <var>c</var> đã được xác định!',
           '<var>c</var> là căn bậc hai của <var>a</var>² + <var>b</var>². Cách tính chính xác: <code>from math import isqrt</code>. Khi đó <code>isqrt(x)</code> là căn bậc hai của <var>x</var>, làm tròn xuống.',
           ('Nếu căn bậc hai đã bị làm tròn thì <var>c</var>² sẽ không khớp.',)],
    notes=['quá ngắn', 'tam giác nhỏ nhất', 'thêm 5, 12 và 13', 'có hai tam giác với cạnh dài nhất là 25', 'một trăm chiếc cọc', 'ngay trước 500', 'tất cả các cọc'])
def _(n):
    t = [(a, b, isqrt(a * a + b * b)) for a in range(1, n + 1) for b in range(a, n + 1) if a * a + b * b <= n * n and isqrt(a * a + b * b) ** 2 == a * a + b * b]
    t.sort(key=lambda x: (x[2], x[0]))
    if not t:
        return 0, 'Tam giác vuông nhỏ nhất với các cạnh nguyên là 3, 4, 5. Những chiếc cọc này quá ngắn cho nó.'
    show = ', '.join('-'.join(map(str, x)) for x in t[:6])
    return len(t), f'{len(t)} tam giác: {show}{" và cứ thế" if len(t) > 6 else ""}.'


@vi('i8', 'Hoa thủy tiên tuyết', 'lũy thừa của các chữ số',
    story='Trên tuyết mọc những bông hoa thủy tiên, loài hoa chỉ yêu chính mình. Có những con số cũng như vậy: 153 có 3 chữ số, và 1³ + 5³ + 3³ = 1 + 125 + 27 = 153.',
    task='Một số có <var>k</var> chữ số là <b>số thủy tiên</b> nếu tổng các lũy thừa bậc <var>k</var> của các chữ số bằng chính số đó. (Tổng này không bao giờ nhỏ hơn 0, nên số âm không bao giờ là số thủy tiên.) Đọc <var>a</var> và <var>b</var>. '
         'In ra mọi số thủy tiên từ <var>a</var> đến <var>b</var>, hoặc <b>NONE</b> nếu không có số nào.',
    inp='Hai dòng: <var>a</var>, rồi đến <var>b</var>.', out='Các số từ nhỏ đến lớn, mỗi số trên một dòng, hoặc NONE.', lim='−10⁴ ≤ a ≤ b ≤ 10⁵, b − a ≤ 10⁴',
    hints=['Kiểm tra từng số từ <var>a</var> đến <var>b</var>. Hãy bỏ qua các số âm: bắt đầu từ <code>max(a, 0)</code>. Với mỗi số, bạn cần biết nó có bao nhiêu chữ số, rồi dùng một vòng lặp đi qua các chữ số.',
           '<code>str(x)</code> đổi số thành chuỗi. <code>len(str(x))</code> là số chữ số, còn <code>for c in str(x):</code> đi qua từng chữ số.',
           ('<code>int(c) ** k</code> là lũy thừa bậc k của chữ số.',)],
    notes=['một chữ số thì luôn đúng', 'đúng một số', 'hai số cạnh nhau', 'cả hai đầu đều là hoa', 'bốn chữ số cần lũy thừa bậc bốn', 'năm chữ số',
           'số 0 cũng yêu chính mình', 'ở hai phía số 0', 'chỉ toàn số âm'])
def _(a, b):
    r = [x for x in range(max(a, 0), b + 1) if sum(int(c) ** len(str(x)) for c in str(x)) == x]
    if not r:
        return 'NONE', f'Không số nào từ {a} đến {b} bằng tổng các lũy thừa của các chữ số của nó.'
    x = r[-1]
    s = str(x)
    if x < 10:
        return r, f'Với một chữ số, lũy thừa bậc một chính là chữ số đó, nên {f"mọi số từ {r[0]} đến {x} đều" if len(r) > 1 else f"số {x}"} đúng.'
    return r, f'{chain([power(c, len(s)) for c in s], " + ", 5)} = {chain([int(c) ** len(s) for c in s], " + ", 5)} = {x}' + (f'. Điều này cũng đúng với {seq(r[:-1])}.' if len(r) > 1 else '.')


@vi('i9', 'Đàn kiến trên cành cây', 'một ý tưởng thông minh',
    story='Đàn kiến bò trên một cành cây phía trên lớp tuyết mềm. Mỗi con bò 1 xăng-ti-mét một giây. Khi hai con gặp nhau, cả hai lập tức quay đầu. Con nào đến đầu cành thì rơi xuống.',
    task='Bạn biết lúc đầu các con kiến ở đâu, nhưng không biết chúng bò về hướng nào. Đọc độ dài <var>m</var> của cành cây, số kiến <var>n</var>, và khoảng cách của chúng đến đầu bên trái. '
         'In ra thời điểm <b>sớm nhất</b> và <b>muộn nhất</b> mà con kiến cuối cùng có thể rơi xuống.',
    inp='Ba dòng: <var>m</var>, rồi <var>n</var>, rồi <var>n</var> khoảng cách cách nhau bằng dấu cách.', out='Hai số nguyên: thời điểm sớm nhất và muộn nhất, tính bằng giây.', lim='1 ≤ m ≤ 10⁶, 1 ≤ n ≤ 100, 0 ≤ mỗi khoảng cách ≤ m',
    hints=['Nghe thì phức tạp kinh khủng, nhưng có một mẹo: khi hai con kiến gặp nhau và cùng quay đầu, trông giống hệt như chúng đã <b>đi xuyên qua nhau</b>. Vì vậy bạn có thể quên các lần gặp nhau đi!',
           'Bây giờ mỗi con kiến bò một mình. Nó cần <var>x</var> giây để đến đầu bên trái, hoặc <var>m</var> − <var>x</var> giây để đến đầu bên phải.',
           ('Sớm nhất: con nào cũng chọn đường ngắn hơn của mình, và con chậm nhất quyết định. Muộn nhất: con nào cũng chọn đường dài hơn.',)],
    notes=['đã ở ngay đầu cành', 'mỗi đầu một con kiến', 'một cành cây tí hon', 'gần chính giữa', 'chưa được sắp xếp', 'một cành cây khổng lồ', 'rất nhiều kiến'])
def _(m, n, *a):
    e, x = max((min(x, m - x), -i) for i, x in enumerate(a))
    x = a[-x]
    l, y = max((max(x, m - x), -i) for i, x in enumerate(a))
    y = a[-y]
    if n == 1:
        return (e, l), f'Con kiến cách đầu bên trái {x} cm và cách đầu bên phải {m - x} cm. Vậy nó cần {e} hoặc {l} giây.' if e != l else f'Con kiến ở đúng chính giữa, nên hướng nào nó cũng cần {e} giây.'
    return (e, l), f'Sớm nhất: con nào cũng chọn đường ngắn hơn. Con kiến ở vị trí {x} rơi cuối cùng, sau {e} giây. Muộn nhất: con kiến ở vị trí {y} chọn đường dài hơn, dài {l} cm.'


@vi('i10', 'Chiếc giường trống đầu tiên', 'tìm kiếm từ số 1',
    story='Các giường trong nhà nghỉ trên núi mang số 1, 2, 3, 4, … và không bao giờ hết. Khi có khách mới, huấn luyện viên Yeti đưa cho khách chiếc giường trống có số nhỏ nhất.',
    task='Đọc số của những chiếc giường đã có người. Chúng không theo thứ tự nào, và có khách ghi số của mình hai lần. Có khách lại ghi nhầm số 0 hoặc số âm: không có chiếc giường nào như vậy. In ra số nhỏ nhất của một chiếc giường còn trống.',
    inp=IN_LIST, out='Một số nguyên.', lim='1 ≤ n ≤ 1000, −10⁹ ≤ mỗi số ≤ 10⁹',
    hints=['Bắt đầu với giường 1. Có người rồi à? Vậy thử giường 2, và cứ thế. <code>x in a</code> cho bạn biết <var>x</var> có trong danh sách hay không.',
           ('Với danh sách dài, một <code>set</code> nhanh hơn nhiều, vì Python tìm thấy số trong đó ngay lập tức.',)],
    notes=['chỉ giường đầu tiên có người', 'một vị khách ở tận xa', 'bốn lần cùng một giường', 'không có chỗ trống nào ở giữa', 'một số rất lớn', 'có số xuất hiện hai lần', 'nhà nghỉ gần đầy',
           'số 0 và số −1 không phải là giường', 'không ai có giường thật', 'xen lẫn các số ghi nhầm'])
def _(n, *a):
    b = 1
    while b in a:
        b += 1
    if b == 1:
        return 1, 'Giường 1 không có trong danh sách, nên nó còn trống.'
    return b, f'{"Giường 1" if b == 2 else "Giường 1 và 2" if b == 3 else f"Các giường từ 1 đến {b - 1}"} đã có người, còn {b} thì không có trong danh sách.'


@vi('i11', 'Sườn dốc Pascal', 'hàng sau từ hàng trước',
    story='Các bạn yeti nhỏ xếp những quả cầu tuyết có ghi số trên sườn dốc. Quả đầu tiên và quả cuối cùng của mỗi hàng là số 1. Mỗi quả còn lại là tổng của hai quả cạnh nhau ở hàng trên.',
    task='Đọc <var>n</var>. In ra <var>n</var> hàng đầu tiên của sườn dốc: 1, rồi 1 1, rồi 1 2 1, rồi 1 3 3 1, và cứ thế.',
    inp='Một số nguyên <var>n</var>.', out='<var>n</var> hàng, các số cách nhau bằng dấu cách. Ở đây các dòng được tính: mỗi hàng phải nằm trên một dòng riêng.', lim='1 ≤ n ≤ 20',
    hints=['Từ hàng 1 3 3 1 bạn có hàng tiếp theo như sau: 1, rồi 1 + 3, 3 + 3, 3 + 1, và lại 1. Vậy là 1 4 6 4 1.',
           'Giữ hàng hiện tại trong một danh sách. Tạo hàng mới từ nó: bắt đầu với <code>[1]</code>, thêm tổng của từng cặp cạnh nhau, rồi thêm số 1 ở cuối.',
           ('<code>print(*row)</code> in danh sách với các dấu cách và không có dấu ngoặc.',)],
    notes=['chỉ có đỉnh', 'tổng đầu tiên', 'số 6 đầu tiên', 'có số hai chữ số', 'sườn dốc dài nhất'])
def _(n):
    rows = [[comb(i, j) for j in range(i + 1)] for i in range(n)]
    text = '\n'.join(' '.join(map(str, r)) for r in rows)
    if n < 3:
        return text, 'Hàng đầu tiên chỉ có một số 1.' if n == 1 else 'Hai đầu luôn là 1, và ở giữa chưa có gì cả.'
    a, b = rows[-2], rows[-1]
    return text, f'Hàng {n} được tạo từ hàng {n - 1}: 1, rồi {", ".join(f"{a[j - 1]} + {a[j]} = {b[j]}" for j in range(1, min(n - 1, 4)))}{" và cứ thế" if n > 5 else ""}, và số 1 ở cuối.'


@vi('i12', 'Vòng tròn yeti', 'đi vòng quanh với %',
    story='<var>n</var> bạn yeti đứng thành vòng tròn và đếm: 1, 2, 3, … Bạn nào đếm đến <var>k</var> thì rời vòng tròn đi pha trà nóng. Bạn tiếp theo lại đếm từ 1. Bạn cuối cùng còn lại sẽ thắng!',
    task='Các bạn yeti mang số từ 1 đến <var>n</var>, và bạn số 1 bắt đầu đếm. Đọc <var>n</var> và <var>k</var>. In ra số của bạn thắng cuộc.',
    inp='Hai dòng: <var>n</var>, rồi đến <var>k</var>.', out='Một số nguyên.', lim='1 ≤ n ≤ 1000, 1 ≤ k ≤ 10⁹',
    hints=['Với 5 và 2, các bạn 2, 4, 1 và 5 lần lượt rời vòng tròn. Bạn số 3 thắng.',
           'Giữ các bạn yeti trong một danh sách. Bạn phải rời đi đứng cách bạn bắt đầu đếm <var>k</var> − 1 chỗ. Nếu đến cuối danh sách thì đi tiếp từ đầu: đó là việc của <code>% len(circle)</code>.',
           ('<code>circle.pop(place)</code> lấy một bạn ra khỏi danh sách. Bạn tiếp theo dồn lên đúng chỗ đó, nên việc đếm lại bắt đầu ngay tại đấy.',)],
    notes=['chỉ có một bạn yeti', 'hai bạn yeti', 'lần lượt từng bạn', 'đếm hơn một vòng', 'một câu đố cổ nổi tiếng', 'mỗi lần đếm một tỉ', 'vòng tròn lớn nhất'])
def _(n, k):
    c, p, out = list(range(1, n + 1)), 0, []
    while len(c) > 1:
        p = (p + k - 1) % len(c)
        out.append(c.pop(p))
    if n == 1:
        return 1, 'Chỉ có một bạn yeti, nên bạn ấy thắng ngay.'
    return c[0], f'{"Bạn rời vòng tròn" if len(out) == 1 else "Các bạn lần lượt rời vòng tròn"}: {seq(out, 9)}. Bạn số {c[0]} là bạn cuối cùng còn lại.'


@vi('i13', 'Xếp hàng theo chiều cao', 'đếm số lần đổi chỗ',
    story='Các bạn yeti nhỏ phải xếp hàng theo chiều cao để chụp ảnh, bạn thấp nhất đứng đầu. Mỗi bước, hai bạn đứng cạnh nhau trong hàng được đổi chỗ cho nhau.',
    task='Đọc chiều cao của <var>n</var> bạn yeti trong hàng. In ra số bước ít nhất để hàng được sắp xếp đúng.',
    inp=IN_LIST, out='Một số nguyên.', lim='1 ≤ n ≤ 100, 1 ≤ mỗi chiều cao ≤ 300',
    hints=['Chỉ đổi chỗ nếu bạn cao hơn đứng trước bạn thấp hơn. Lần đổi chỗ nào như vậy cũng cần, và không cần lần nào khác.',
           'Đi dọc hàng một lần thường là chưa đủ. Hãy lặp lại cho đến khi không ai phải đổi chỗ nữa. Cách sắp xếp này gọi là <b>sắp xếp nổi bọt</b>.',
           ('Đếm từng lần đổi chỗ.',)],
    notes=['một bạn yeti', 'một lần đổi chỗ', 'đúng thứ tự ngược lại', 'ai cũng cao bằng nhau', 'bạn cao nhất phải xuống cuối hàng', 'bạn thấp nhất phải lên đầu hàng', 'có những bạn cao bằng nhau', 'một lớp học'])
def _(n, *a):
    inv = [(a[i], a[j]) for i in range(n) for j in range(i + 1, n) if a[i] > a[j]]
    if not inv:
        return 0, 'Hàng đã đúng thứ tự, nên không ai phải di chuyển.'
    show = ', '.join(f'{x} trước {y}' for x, y in inv[:5])
    return len(inv), f'Mỗi lần đổi chỗ sửa được một cặp sai thứ tự: {show}{" và cứ thế" if len(inv) > 5 else ""}. Vậy cần {len(inv)} bước.'
