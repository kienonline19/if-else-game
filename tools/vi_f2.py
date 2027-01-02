# Tiếng Việt cho Thế giới 6, Công Viên Đu Quay (màn f14-f26). Xem vi() trong core.py.
from core import vi, par, plus, seq, decimal

IN_LIST = 'Hai dòng: <var>n</var>, rồi đến <var>n</var> số cách nhau bởi dấu cách.'


@vi('f14', 'Lá cờ ngôi sao', 'in một hình',
    story='Công viên được trang trí bằng những lá cờ làm từ các ngôi sao. Lá cờ nào cũng bắt đầu bằng một ngôi sao, rộng dần ra, rồi lại thu về một ngôi sao.',
    task='Đọc kích thước <var>n</var>. In ra lá cờ: các hàng có 1, 2, 3, … đến <var>n</var> ngôi sao, rồi giảm dần về 1 ngôi sao.',
    inp='Một số nguyên <var>n</var>.', out='Các hàng của lá cờ. Ở màn này các dòng cũng được chấm: mỗi hàng phải nằm trên một dòng riêng.', lim='1 ≤ n ≤ 20',
    hints=['Python biết lặp lại chữ: <code>"*" * 4</code> cho <code>****</code>.',
           'Dùng hai vòng lặp, cái này xong mới đến cái kia: vòng thứ nhất tăng từ 1 đến <var>n</var>, vòng thứ hai giảm dần. Hàng dài nhất chỉ được in một lần!',
           ('Vậy vòng lặp thứ hai bắt đầu với số sao ít hơn một.',)],
    notes=['lá cờ nhỏ nhất: một ngôi sao', 'kích thước chẵn', 'một lá cờ lớn hơn', 'lá cờ lớn nhất'])
def _(n):
    rows = [*range(1, n + 1), *range(n - 1, 0, -1)]
    if n == 1:
        return '*', 'Kích thước 1 thì chỉ có một hàng với một ngôi sao.'
    return '\n'.join('*' * i for i in rows), f'Các hàng có {seq(rows, 12)} ngôi sao. Vậy là {n} hàng tăng dần và {n - 1} hàng giảm dần: {2 * n - 1} hàng.'


@vi('f15', 'Lịch thi đấu', 'vòng lặp trong vòng lặp',
    story='<var>n</var> đội tranh cúp gôn mini của công viên. Hai đội bất kỳ gặp nhau đúng một lần.',
    task='Đọc <var>n</var>. In ra tất cả các trận đấu. Trận giữa đội 1 và đội 2 viết là <b>1-2</b>, số nhỏ đứng trước. '
         'Bắt đầu bằng mọi trận của đội 1, rồi đến các trận còn lại của đội 2, và cứ thế.',
    inp='Một số nguyên <var>n</var>.', out='Các trận đấu theo thứ tự này, mỗi trận trên một dòng.', lim='2 ≤ n ≤ 12',
    hints=['Bạn cần hai vòng lặp, cái này nằm trong cái kia. Vòng ngoài chọn đội thứ nhất <var>i</var>, vòng trong đi qua các đối thủ <var>j</var> của đội đó.',
           'Đối thủ của đội <var>i</var> bắt đầu từ <var>i</var> + 1. Các trận với đội có số nhỏ hơn đã được in rồi: 2-1 cũng chính là trận 1-2.',
           ('<code>print(i, j, sep="-")</code> in dấu gạch thay cho dấu cách.',)],
    notes=['chỉ một trận đấu', 'mười trận đấu', 'một giải đấu bình thường', 'giải đấu lớn nhất'])
def _(n):
    ans = [f'{i}-{j}' for i in range(1, n + 1) for j in range(i + 1, n + 1)]
    if n == 2:
        return ans, 'Hai đội thì chỉ đấu một trận.'
    return ans, f'Đội 1 đấu {n - 1} trận, đội 2 có thêm {n - 2} trận mới, và cứ thế: {" + ".join(map(str, range(n - 1, 0, -1)))} = {len(ans)} trận.'


@vi('f16', 'Những hàng ghế dài dần', 'vòng lặp trong vòng lặp',
    story='Ở nhà hát múa rối, hàng 1 có một ghế, hàng 2 có hai ghế, hàng 3 có ba ghế. Số ghế cứ được đánh tiếp từ hàng này sang hàng khác.',
    task='Đọc số hàng <var>n</var>. In ra sơ đồ ghế: 1 ở hàng thứ nhất, 2 và 3 ở hàng thứ hai, 4, 5 và 6 ở hàng thứ ba, và cứ thế.',
    inp='Một số nguyên <var>n</var>.', out='<var>n</var> hàng, các số cách nhau bởi dấu cách. Các dòng cũng được chấm: mỗi hàng phải nằm trên một dòng riêng.', lim='1 ≤ n ≤ 13',
    hints=['Một biến giữ số của ghế tiếp theo. Nó không bao giờ quay lại từ đầu: sau mỗi ghế, nó tăng thêm 1.',
           '<code>print(seat, end=" ")</code> in xong vẫn ở lại dòng đó và thêm một dấu cách. <code>print()</code> trống thì xuống dòng.',
           ('Vòng lặp trong in một hàng. Sau nó thì xuống dòng.',)],
    notes=['một hàng', 'hai hàng', 'các số bắt đầu có hai chữ số', 'nhà hát lớn nhất'])
def _(n):
    rows, s = [], 1
    for r in range(1, n + 1):
        rows.append(' '.join(map(str, range(s, s + r))))
        s += r
    if n == 1:
        return '1', 'Chỉ có một hàng với một ghế.'
    if n == 2:
        return '\n'.join(rows), 'Hàng 1 có ghế 1. Hàng 2 có hai ghế tiếp theo: 2 và 3.'
    return '\n'.join(rows), f'Hàng {n} có {n} ghế, từ {s - n} đến {s - 1}: các hàng trước nó có {" + ".join(map(str, range(1, n))) if n <= 5 else f"1 + 2 + … + {n - 1}"} = {s - n - 1} ghế.'


@vi('f17', 'Trên trung bình', 'đi qua danh sách hai lần',
    story='Các bạn nhỏ so xem mình được bao nhiêu điểm ở máy gắp thú. Ai giỏi hơn mức trung bình?',
    task='Đọc <var>n</var> số. Trung bình của chúng là tổng chia cho <var>n</var>. In ra có bao nhiêu số <b>lớn hơn</b> trung bình.',
    inp=IN_LIST, out='Một số nguyên.', lim='1 ≤ n ≤ 100, −10⁹ ≤ mỗi số ≤ 10⁹',
    hints=['Dòng thứ hai chứa tất cả các số. <code>a = list(map(int, input().split()))</code> cất chúng vào một danh sách, còn <code>for x in a:</code> đi qua danh sách đó.',
           'Phải xem hết các số rồi mới biết trung bình. Vì vậy hãy đi qua danh sách hai lần: lần đầu cộng lại, lần sau đếm.',
           ('Hãy giữ số nguyên! Thay cho <code>x &gt; total / n</code>, kiểm tra <code>x * n &gt; total</code>. Hai cách như nhau, nhưng cách này không bao giờ bị làm tròn.',)],
    notes=['một số không bao giờ lớn hơn trung bình của chính nó', 'trung bình không phải số nguyên', 'các số âm', 'trung bình là một rưỡi',
           'một số cao hơn hẳn các số khác', 'một số thấp hơn hẳn các số khác', 'đúng bằng trung bình thì không tính'])
def _(n, *a):
    s = sum(a)
    up = [x for x in a if x * n > s]
    avg = decimal(s, n, 'khoảng', 'lớn hơn một chút so với')
    if not up:
        return 0, f'Trung bình là {avg}, và không có số nào lớn hơn nó.'
    return len(up), f'Tổng là {s}, và {par(s)} ÷ {n} là {avg}. Lớn hơn mức đó: {seq(up)}. Vậy đáp án là {len(up)}.'


@vi('f18', 'Khung ảnh', 'in hình với if',
    story='Ở quầy chụp ảnh, Bit in những khung ảnh: viền là các dấu #, còn bên trong là các dấu chấm, chỗ sẽ đặt tấm ảnh.',
    task='Đọc chiều cao <var>h</var> và chiều rộng <var>w</var>. In ra một khung có <var>h</var> hàng, mỗi hàng <var>w</var> ký hiệu: '
         '<b>#</b> ở viền và <b>.</b> (dấu chấm) ở mọi chỗ bên trong.',
    inp='Hai dòng: <var>h</var>, rồi đến <var>w</var>.', out='<var>h</var> hàng. Các dòng cũng được chấm: mỗi hàng phải nằm trên một dòng riêng.', lim='1 ≤ h, w ≤ 30',
    hints=['Một ô nằm trên viền nếu nó ở hàng đầu, hàng cuối, cột đầu hoặc cột cuối.',
           'Hoặc nghĩ theo hàng: hàng đầu và hàng cuối toàn dấu <code>#</code>. Mỗi hàng ở giữa gồm <code>#</code>, vài dấu chấm, rồi <code>#</code>.',
           ('Với hai vòng lặp, một câu <code>if</code> quyết định cho từng ô. (<code>end=""</code> nghĩa là không in thêm gì sau ký hiệu.)',)],
    notes=['khung nhỏ nhất', 'chỉ một hàng', 'chỉ một cột', 'bên trong không còn chỗ', 'hẹp, bên trong không còn chỗ', 'một khung rộng', 'khung lớn nhất'])
def _(h, w):
    rows = ['#' * w if r in (0, h - 1) else '#' + '.' * (w - 2) + '#' * (w > 1) for r in range(h)]
    if h < 3 or w < 3:
        return '\n'.join(rows), f'Với {h} hàng và {w} cột, ô nào cũng nằm trên viền. Không còn chỗ cho dấu chấm.'
    return '\n'.join(rows), f'Hàng đầu và hàng cuối toàn dấu #. Mỗi hàng trong {h - 2} hàng ở giữa có # ở hai đầu và {w - 2} dấu chấm bên trong.'


@vi('f19', 'Đếm hết hình vuông', 'tổng các bình phương',
    story='Trên bàn cờ khổng lồ của công viên, Bit nhìn đâu cũng thấy hình vuông: những ô nhỏ, và cả những hình vuông lớn hơn gồm 4, 9 hay nhiều ô hơn nữa.',
    task='Đọc <var>n</var>. In ra số hình vuông <b>đủ mọi kích thước</b> trên một bàn cờ có <var>n</var> × <var>n</var> ô.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='0 ≤ n ≤ 10⁵',
    hints=['Hãy vẽ bàn cờ 3 × 3. Nó có 9 hình vuông nhỏ và một hình vuông 3 × 3. Nhưng có bao nhiêu hình vuông 2 × 2?',
           'Hình vuông 2 × 2 có thể trượt đến 2 vị trí theo chiều ngang và 2 vị trí theo chiều dọc: 2 × 2 = 4 hình. Vậy tất cả là 9 + 4 + 1 = 14.',
           ('Bạn thấy quy luật chưa? 3² + 2² + 1².',)],
    notes=['chỉ một ô', 'bàn cờ vua thật', 'một bàn cờ nhỏ', 'mười nhân mười', 'một trăm nhân một trăm', 'bàn cờ lớn nhất', 'bàn cờ không có ô nào'])
def _(n):
    s = n * (n + 1) * (2 * n + 1) // 6
    if n == 0:
        return 0, 'Bàn cờ không có ô nào thì không có hình vuông nào: 0.'
    if n == 1:
        return 1, 'Một ô là một hình vuông, và không có hình nào lớn hơn.'
    if n <= 5:
        return s, ', '.join(f'{(n - k + 1) ** 2} hình cỡ {k} × {k}' for k in range(1, n + 1)) + f': {" + ".join(str(k * k) for k in range(n, 0, -1))} = {s}.'
    return s, f'Có {n}² = {n * n} hình cỡ 1 × 1, {n - 1}² = {(n - 1) ** 2} hình cỡ 2 × 2, và cứ thế đến 1 hình cỡ {n} × {n}: tất cả là {s}.'


@vi('f20', 'Huy chương bạc', 'hai giá trị tốt nhất',
    story='Huy chương vàng thuộc về kết quả cao nhất trong ngày. Nhưng Bit phải tìm xem ai được huy chương bạc!',
    task='Đọc <var>n</var> kết quả. In ra kết quả <b>cao thứ hai</b>: kết quả lớn nhất trong số những kết quả nhỏ hơn kết quả cao nhất. '
         'Nếu không có kết quả nào như vậy, vì tất cả bằng nhau, in <b>NONE</b>.',
    inp=IN_LIST, out='Một số nguyên hoặc NONE.', lim='1 ≤ n ≤ 100, −10⁹ ≤ mỗi kết quả ≤ 10⁹',
    hints=['Nếu các kết quả là 9, 9 và 7 thì vàng là 9 và bạc là 7. Số 9 thứ hai không phải bạc: nó cũng cao như vàng.',
           'Đầu tiên tìm kết quả cao nhất. Rồi đi qua danh sách một lần nữa, tìm số lớn nhất trong những số nhỏ hơn nó.',
           ('<code>None</code> là giá trị ban đầu rất hợp cho “chưa tìm thấy gì”.',)],
    notes=['chỉ một kết quả', 'hai kết quả', 'vàng đến trước', 'vàng đến cuối cùng', 'tất cả đều âm', 'số 0 là cao nhất', 'bạc nấp ở cuối', 'cả vàng và bạc đều xuất hiện nhiều lần',
           'số 0 về nhì'])
def _(n, *a):
    g = max(a)
    rest = [x for x in a if x < g]
    if not rest:
        return 'NONE', f'Tất cả các kết quả đều là {g}, nên không ai về nhì: NONE.' if n > 1 else 'Chỉ có một kết quả, nên không ai về nhì: NONE.'
    return max(rest), f'Kết quả cao nhất là {g}. Nhỏ hơn nó có: {seq(rest)}. Số lớn nhất trong đó là {max(rest)}.'


@vi('f21', 'Chuỗi màu may mắn', 'biến đếm quay lại từ đầu',
    story='Vòng quay trúng thưởng cứ quay rồi dừng ở một màu. Mỗi màu có một con số. Khi một màu ra nhiều lần liên tiếp, cả đám đông đều hồi hộp!',
    task='Đọc <var>n</var> màu theo thứ tự xuất hiện. In ra độ dài của chuỗi dài nhất: số lần nhiều nhất mà cùng một màu xuất hiện liên tiếp.',
    inp=IN_LIST, out='Một số nguyên.', lim='1 ≤ n ≤ 100, 0 ≤ mỗi màu ≤ 9',
    hints=['Đi qua danh sách và so sánh mỗi màu với màu ngay trước nó. Giống nhau? Chuỗi dài thêm 1. Khác nhau? Một chuỗi mới bắt đầu từ 1.',
           'Hãy nhớ chuỗi dài nhất đến lúc này. Kiểm tra nó sau <b>mỗi</b> màu, nếu không bạn sẽ bỏ sót một chuỗi nằm ở tận cuối.',
           ('Viết bằng code:',)],
    notes=['vòng quay chỉ quay một lần', 'lúc nào cũng một màu', 'chuỗi dài nhất ở cuối', 'chuỗi dài nhất ở đầu', 'hai màu thay phiên nhau', 'cùng một màu trong nhiều chuỗi',
           'một cuộc chơi dài hơn', 'số 0 cũng là một màu'])
def _(n, *a):
    runs, last = [], None
    for x in a:
        if x == last:
            runs[-1][1] += 1
        else:
            runs.append([x, 1])
        last = x
    x, m = max(runs, key=lambda r: r[1])
    if m == 1:
        return 1, 'Không màu nào ra hai lần liên tiếp, nên chuỗi dài nhất là 1.' if n > 1 else 'Chỉ có một màu, nên chuỗi dài 1.'
    return m, f'Chuỗi dài nhất là màu {x}, {m} lần liên tiếp: {" ".join([str(x)] * m) if m <= 6 else f"{x} {x} {x} …"}.'


@vi('f22', 'Đỉnh dốc tàu lượn', 'nhìn cả hai bên',
    story='Từ đỉnh mỗi con dốc của tàu lượn, bạn nhìn thấy cả công viên. Có bao nhiêu đỉnh dốc? (Chỗ nào độ cao là số âm thì đường ray chạy trong hầm.)',
    task='Đọc độ cao tại <var>n</var> điểm trên đường ray, từ trái sang phải. Một điểm là đỉnh dốc nếu nó cao hơn điểm ngay trước nó <b>và</b> cao hơn điểm ngay sau nó. '
         'In ra số đỉnh dốc. Điểm đầu và điểm cuối chỉ có một điểm bên cạnh, nên không bao giờ được tính.',
    inp=IN_LIST, out='Một số nguyên.', lim='1 ≤ n ≤ 100, −1000 ≤ mỗi độ cao ≤ 1000',
    hints=['Điểm <code>a[i]</code> có hai điểm bên cạnh là <code>a[i - 1]</code> và <code>a[i + 1]</code>. Trong danh sách, vị trí bắt đầu từ 0.',
           ('Vậy những vị trí nào có đủ hai điểm bên cạnh? Không phải 0, và cũng không phải <var>n</var> − 1.',)],
    notes=['chỉ một điểm', 'hai điểm', 'đỉnh dốc nhỏ nhất', 'đỉnh bằng phẳng không phải đỉnh dốc', 'lên xuống liên tục', 'các điểm cao nằm ở hai đầu', 'một đường ray dài hơn',
           'tất cả đều trong hầm', 'đỉnh dốc ở độ cao 0', 'lên xuống quanh số 0', 'bằng phẳng ở độ cao 0'])
def _(n, *a):
    tops = [a[i] for i in range(1, n - 1) if a[i] > a[i - 1] and a[i] > a[i + 1]]
    if n < 3:
        return 0, f'Với {n} điểm thì không điểm nào có đủ hai điểm bên cạnh: 0 đỉnh dốc.'
    if not tops:
        return 0, 'Không điểm nào cao hơn cả hai điểm bên cạnh, nên có 0 đỉnh dốc.'
    return len(tops), f'Cao hơn cả hai điểm bên cạnh có: {seq(tops)}. Vậy là {len(tops)} đỉnh dốc.'


@vi('f23', 'Ghế ngồi hình rắn', 'các hàng quay đầu',
    story='Trên con tàu chiếu phim, số ghế chạy như con rắn: hàng thứ nhất từ trái sang phải, hàng thứ hai từ phải sang trái, rồi lại từ trái sang phải.',
    task='Đọc số hàng <var>r</var> và số ghế trong mỗi hàng <var>s</var>. In ra sơ đồ ghế. Các số chạy từ 1 đến <var>r</var> × <var>s</var>, '
         'và cứ cách một hàng thì hàng tiếp theo được in ngược.',
    inp='Hai dòng: <var>r</var>, rồi đến <var>s</var>.', out='<var>r</var> hàng, các số cách nhau bởi dấu cách. Các dòng cũng được chấm: mỗi hàng phải nằm trên một dòng riêng.',
    lim='1 ≤ r, s ≤ 12',
    hints=['Với 4 ghế mỗi hàng, hàng 1 có các số từ 1 đến 4, hàng 2 có từ 5 đến 8. Nói chung, số cuối cùng của hàng <var>i</var> là <code>i * s</code>. Còn số đầu tiên?',
           'Số thứ tự của hàng là lẻ hay chẵn? Điều đó quyết định chiều đi. Với chiều ngược lại, hãy cho range đếm ngược.',
           ('<code>print(x, end=" ")</code> in xong vẫn ở lại dòng đó, còn <code>print()</code> thì xuống dòng.',)],
    notes=['chỉ một hàng', 'mỗi hàng chỉ một ghế', 'dài bằng rộng', 'một chiếc ghế duy nhất', 'hẹp và dài', 'con tàu lớn nhất'])
def _(r, s):
    rows = []
    for i in range(r):
        x = list(range(i * s + 1, i * s + s + 1))
        rows.append(' '.join(map(str, x if i % 2 == 0 else x[::-1])))
    if r == 1:
        return rows[0], f'Chỉ có một hàng, nên không có gì quay đầu: từ 1 đến {s}.' if s > 1 else 'Một hàng với một ghế: chỉ có số 1.'
    return '\n'.join(rows), f'Hàng 1 chạy từ 1 đến {s}. Hàng 2 có các số từ {s + 1} đến {2 * s}, in ngược.' + (' Hàng 3 lại chạy xuôi.' if r > 2 else '') if s > 1 else \
        f'Mỗi hàng chỉ có một ghế, nên các số từ 1 đến {r} đứng thẳng một cột.'


@vi('f24', 'Tiền mang theo', 'điểm thấp nhất',
    story='Bit lên kế hoạch cho một ngày ở công viên. Có chỗ phải trả xu, có chỗ Bit lại thắng được xu. Bit nên mang theo bao nhiêu xu từ nhà?',
    task='Đọc số điểm dừng <var>n</var>, rồi đọc điều xảy ra ở mỗi điểm: số dương nghĩa là Bit thắng được chừng ấy xu, số âm nghĩa là Bit phải trả chừng ấy xu. '
         'In ra số xu ít nhất Bit phải có lúc đầu, để trên đường đi không lúc nào có ít hơn 0 xu.',
    inp=IN_LIST, out='Một số nguyên.', lim='1 ≤ n ≤ 100, −1000 ≤ mỗi số ≤ 1000',
    hints=['Giả sử Bit bắt đầu với 0 xu, rồi đi theo từng điểm dừng. Có lúc Bit có ít hơn cả không xu nào. Lúc nào là tệ nhất?',
           'Nếu điểm thấp nhất là −3 thì mang 3 xu từ nhà là vừa đủ. Nếu Bit không bao giờ xuống dưới 0 thì không cần mang xu nào.',
           ('Viết bằng code:',)],
    notes=['một điểm dừng tốn 7 xu', 'một điểm dừng thắng xu', 'Bit chỉ toàn trả', 'điểm dừng đầu tiên khó nhất', 'điểm dừng cuối cùng khó nhất', 'xuống đúng 0', 'lên xuống liên tục', 'một ngày rất tốn kém',
           'có điểm dừng miễn phí', 'chỗ nào cũng miễn phí'])
def _(n, *a):
    c, pts = 0, []
    for x in a:
        c += x
        pts.append(c)
    lo = min(pts)
    if lo >= 0:
        return 0, f'Bắt đầu với 0 xu, sau các điểm dừng Bit có {seq(pts)}. Không lúc nào dưới 0, nên không cần mang xu nào.'
    return -lo, f'Bắt đầu với 0 xu, sau các điểm dừng Bit sẽ có {seq(pts)}. Điểm thấp nhất là {lo}, nên Bit cần {-lo} xu.'


@vi('f25', 'Cặp đôi xe đạp', 'mọi cặp',
    story='Hai bạn nhỏ cùng đạp một chiếc xe đạp đôi, và xe chạy tốt nhất khi hai bạn nặng tổng cộng đúng <var>s</var> ki-lô-gam.',
    task='Đọc số bạn nhỏ <var>n</var>, tổng cân nặng lý tưởng <var>s</var>, rồi đọc cân nặng của <var>n</var> bạn. '
         'In ra có bao nhiêu cặp khác nhau nặng tổng cộng đúng <var>s</var>.',
    inp='Ba dòng: <var>n</var>, đến <var>s</var>, rồi đến <var>n</var> cân nặng cách nhau bởi dấu cách.', out='Một số nguyên.',
    lim='1 ≤ n ≤ 100, 1 ≤ s ≤ 1000, 1 ≤ mỗi cân nặng ≤ 500',
    hints=['Bạn 1 với bạn 2 cũng là cặp bạn 2 với bạn 1, và không ai tự đi cặp với chính mình. Hai bạn nặng bằng nhau vẫn là hai bạn khác nhau.',
           ('Vì vậy hãy cho bạn thứ hai <var>j</var> luôn đứng sau bạn thứ nhất <var>i</var>, như trong màn Lịch thi đấu.',)],
    notes=['một bạn lẻ loi', 'hai bạn, vừa khéo thành cặp', 'không ai tự đi cặp với mình', 'tất cả nặng bằng nhau', 'hai cách khác nhau để được 90', 'bạn nhẹ nào cũng hợp với bạn nặng nào',
           'một hàng dài hơn'])
def _(n, s, *a):
    ps = [(a[i], a[j]) for i in range(n) for j in range(i + 1, n) if a[i] + a[j] == s]
    if not ps:
        return 0, f'Không có hai bạn nào nặng tổng cộng đúng {s} ki-lô-gam.' if n > 1 else 'Một bạn thì không thành cặp được.'
    kinds = {}
    for p in ps:
        p = tuple(sorted(p))
        kinds[p] = kinds.get(p, 0) + 1
    return len(ps), f'{", ".join(f"{x} + {y}" + (f" ({c} lần)" if c > 1 else "") for (x, y), c in list(kinds.items())[:5])}: {len(ps)} cặp có tổng {s}.'


@vi('f26', 'Những ngày tuyệt nhất', 'trùm · khung cửa sổ trượt',
    story='Màn trùm! Giám đốc công viên mang vào một danh sách dài: tiền lãi của từng ngày. “<var>k</var> ngày liên tiếp nào là những ngày tốt nhất của chúng ta?”',
    task='Đọc số ngày <var>n</var>, độ dài <var>k</var>, rồi đọc tiền lãi của từng ngày (âm vào những ngày mưa). Tìm <var>k</var> ngày <b>liên tiếp</b> có tổng lớn nhất. '
         'In ra tổng này và số thứ tự của ngày đầu tiên trong đoạn đó. Nếu có nhiều đoạn tốt như nhau, chọn đoạn sớm nhất. Các ngày được đánh số từ 1.',
    inp='Ba dòng: <var>n</var>, đến <var>k</var>, rồi đến <var>n</var> số tiền lãi cách nhau bởi dấu cách.', out='Hai số nguyên: tổng và ngày đầu tiên.',
    lim='1 ≤ k ≤ n ≤ 100, −1000 ≤ mỗi số ≤ 1000',
    hints=['Có bao nhiêu đoạn? Với 6 ngày và <var>k</var> = 3, đoạn bắt đầu ở ngày 1, 2, 3 hoặc 4. Nói chung, đoạn cuối cùng bắt đầu ở ngày <var>n</var> − <var>k</var> + 1.',
           'Bạn có thể cộng từng đoạn bằng một vòng lặp bên trong. Cũng có cách nhanh hơn: khi khung cửa sổ trượt thêm một ngày, một ngày đi ra và một ngày mới đi vào.',
           ('Đoạn đầu tiên là giá trị ban đầu, vì có thể mọi tổng đều âm.',)],
    notes=['chỉ một ngày', 'cả mùa', 'ngày tốt nhất', 'ngay ở đầu', 'ở tận cuối', 'mọi đoạn đều bằng nhau', 'ngày nào cũng mưa', 'một mùa dài hơn'])
def _(n, k, *a):
    ts = [sum(a[i:i + k]) for i in range(n - k + 1)]
    b = max(ts)
    d = ts.index(b)
    if n == k:
        return (b, 1), f'Chỉ có một đoạn {k} ngày: cả mùa, {plus(a)} = {b}.' if n > 1 else f'Chỉ có một ngày, với {b}.'
    if k == 1:
        return (b, d + 1), f'Với k = 1 thì đó chỉ là ngày tốt nhất: {b} ở ngày {d + 1}.'
    return (b, d + 1), f'Các tổng của {k} ngày liên tiếp là {seq(ts)}. Tổng lớn nhất là {b} = {plus(a[d:d + k])}, bắt đầu từ ngày {d + 1}.'
