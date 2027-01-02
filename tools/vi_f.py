# Tiếng Việt cho Thế giới 6, Công Viên Đu Quay (màn f1-f13). Xem vi() trong core.py.
from math import factorial
from core import vi, plus, seq, par


@vi('f1', 'Cuộn vé', 'for · range()',
    story='Chào mừng bạn đến Công Viên Đu Quay! Máy in vé ở cổng in ra những tấm vé mang số 1, 2, 3 và cứ thế tiếp tục.',
    task='Đọc <var>n</var>. In ra số của <var>n</var> tấm vé đầu tiên, từ 1 đến <var>n</var>. '
         'Nếu <var>n</var> bằng 0 hoặc là số âm thì máy không in tấm vé nào: hãy in <b>NONE</b>.',
    inp='Một số nguyên <var>n</var>.', out='Các số 1, 2, …, <var>n</var>, mỗi số trên một dòng, hoặc NONE.', lim='−100 ≤ n ≤ 100',
    hints=['Vòng lặp <code>for</code> chạy đi chạy lại các dòng nằm bên trong nó. Trong <code>for i in range(5):</code> biến <code>i</code> lần lượt là '
           '0, 1, 2, 3 và 4: nó bắt đầu từ 0 và dừng <b>trước</b> 5.',
           'Khi <var>n</var> bằng 0 hoặc âm, <code>range(1, n + 1)</code> rỗng: vòng lặp không chạy lần nào, và Python cũng không báo lỗi. Chỉ có NONE là cần một câu <code>if</code>.',
           ('<code>range(a, b)</code> bắt đầu từ <var>a</var> và dừng trước <var>b</var>. Vậy điểm cuối phải là bao nhiêu để <var>n</var> là số cuối cùng?',)],
    notes=['chỉ một tấm vé', 'hai tấm vé', 'mười tấm vé', 'một số lẻ', 'cuộn vé dài nhất', 'không có vé nào', 'một số âm'])
def _(n):
    if n <= 0:
        return 'NONE', f'Máy không thể in {n} tấm vé, nên không có vé nào: NONE.' if n else 'Không ai cần vé, nên không có vé nào được in: NONE.'
    return list(range(1, n + 1)), f'Vé đầu tiên mang số 1, vé cuối cùng mang số {n}: {seq(range(1, n + 1))}.' if n > 1 else 'Chỉ có một tấm vé: vé số 1.'


@vi('f2', 'Đếm ngược phóng tên lửa', 'đếm ngược',
    story='Tàu tên lửa của công viên cất cánh sau một hồi đếm ngược, và hôm nay Bit được cầm micro!',
    task='Đọc <var>n</var>. In ra các số đếm ngược từ <var>n</var> về 1, rồi đến chữ <b>GO</b>. Nếu <var>n</var> bằng 0 hoặc âm thì không có gì để đếm: chỉ in <b>GO</b>.',
    inp='Một số nguyên <var>n</var>.', out='Các số <var>n</var>, …, 2, 1 rồi đến GO, mỗi thứ trên một dòng.', lim='−100 ≤ n ≤ 100',
    hints=['<code>range()</code> cũng biết đếm ngược: <code>range(a, b, -1)</code> bắt đầu từ <var>a</var>, mỗi lần giảm 1 và dừng trước <var>b</var>. Nếu <var>a</var> không lớn hơn <var>b</var> thì nó không cho ra số nào.',
           ('Số cuối cùng là 1, nên vòng lặp phải dừng trước 0. GO chỉ xuất hiện một lần, sau vòng lặp: dòng đó không thụt vào.',)],
    notes=['đếm ngược rất ngắn', 'không có gì để đếm', 'kiểu đếm quen thuộc', 'hai số', 'lần đếm dài nhất', 'dưới 0', 'rất xa dưới 0'])
def _(n):
    if n <= 0:
        return 'GO', 'Không có gì để đếm, nên tên lửa cất cánh ngay: GO.'
    return list(range(n, 0, -1)) + ['GO'], f'{seq(range(n, 0, -1))} rồi đến GO.'


@vi('f3', 'Sơn cabin', 'bước nhảy của range()',
    story='Vòng đu quay được sơn mới. Bác thợ sơn bắt đầu từ một cabin, rồi lần nào cũng nhảy tới trước đúng một số cabin như nhau.',
    task='Bác thợ sơn cabin <var>a</var>, sau đó cứ cách <var>k</var> cabin lại sơn một cabin, và không bao giờ đi quá cabin <var>b</var>. '
         'Đọc <var>a</var>, <var>b</var> và <var>k</var>. In ra số của tất cả các cabin được sơn, theo thứ tự.',
    inp='Ba dòng: <var>a</var>, <var>b</var>, <var>k</var>.', out='Số của các cabin, mỗi số trên một dòng.',
    lim='1 ≤ a ≤ b ≤ 1000, 1 ≤ k ≤ 1000, và không quá 100 cabin được sơn',
    hints=['<code>range()</code> nhận thêm số thứ ba là bước nhảy: <code>range(1, 10, 3)</code> cho 1, 4 và 7. Nó dừng trước 10.',
           ('Chính cabin <var>b</var> cũng có thể được sơn, vậy range phải kết thúc ở đâu?',)],
    notes=['chỉ một cabin', 'ngay bước nhảy đầu tiên đã quá xa', 'dừng đúng ở b', 'dừng trước b', 'cabin nào cũng sơn', 'bước nhảy dài và kết thúc đúng ở b',
           'hai cabin cạnh nhau'])
def _(a, b, k):
    xs = list(range(a, b + 1, k))
    end = f'Bước nhảy tiếp theo sẽ đến {xs[-1] + k}, vượt quá cabin {b}.'
    if len(xs) == 1:
        return xs, f'Chỉ có cabin {a} được sơn. {end}'
    return xs, f'Bắt đầu từ {a}, mỗi lần nhảy {k}: {seq(xs)}. {end}'


@vi('f4', 'Quầy bắp rang', 'cộng dồn',
    story='Penny bán bắp rang cạnh vòng quay ngựa gỗ. Khách trả tiền bằng xu. Ai mang trả hộp rỗng thì được nhận lại xu, nên con số của người đó là số âm.',
    task='Đọc số khách <var>n</var>, rồi đọc <var>n</var> số xu. In ra tổng số xu Penny thu được.',
    inp='Đầu tiên là <var>n</var>, rồi đến <var>n</var> số xu, mỗi số trên một dòng.', out='Một số nguyên.', lim='0 ≤ n ≤ 100, −1000 ≤ mỗi số ≤ 1000',
    hints=['Giữ tổng trong một biến. Trước khi có khách đầu tiên thì tổng bằng 0, và mỗi người khách làm nó thay đổi.',
           ('<code>total = total + x</code> nghĩa là: lấy tổng cũ, cộng thêm x, rồi cất kết quả làm tổng mới.',)],
    notes=['một người khách', 'một ngày không có khách', 'chỉ có một hộp rỗng được trả lại', 'ai cũng được ăn miễn phí', 'toàn hộp rỗng',
           'thu vào rồi trả lại hết', 'một ngày đông khách'])
def _(n, *a):
    if n == 0:
        return 0, 'Không có khách nào, nên tổng vẫn bằng 0.'
    return sum(a), f'{plus(a)} = {sum(a)}.' if n > 1 else f'Chỉ có một người khách, nên tổng là {a[0]}.'


@vi('f5', 'Đủ chiều cao', 'đếm với if',
    story='Trước tàu lượn siêu tốc có một tấm biển: “Bạn phải cao ít nhất chừng này mới được chơi.”',
    task='Đọc chiều cao trên biển <var>h</var>, số bạn nhỏ <var>n</var>, rồi đọc <var>n</var> chiều cao của các bạn. '
         'In ra số bạn được lên tàu. Bạn nào cao đúng bằng <var>h</var> cũng được chơi.',
    inp='Đầu tiên là <var>h</var>, đến <var>n</var>, rồi đến <var>n</var> chiều cao tính bằng xăng-ti-mét, mỗi số trên một dòng.', out='Một số nguyên.',
    lim='50 ≤ h ≤ 200, 1 ≤ n ≤ 100, 50 ≤ mỗi chiều cao ≤ 200',
    hints=['Cho biến đếm bắt đầu từ 0. Xét từng bạn một, và chỉ cộng 1 vào biến đếm khi bạn đó đủ cao.',
           ('Dòng bên trong <code>if</code>, mà <code>if</code> lại nằm trong vòng lặp, thì thụt vào hai lần.',)],
    notes=['một bạn, cao vừa đúng', 'thiếu một xăng-ti-mét', 'tất cả đều được chơi', 'ai cũng cao đúng bằng tấm biển', 'tấm biển cao nhất', 'một hàng dài hơn'])
def _(h, n, *a):
    ok = [x for x in a if x >= h]
    if not ok:
        return 0, f'Bạn nào cũng thấp hơn {h} cm, nên không ai được chơi: 0.'
    if len(ok) == n:
        return n, f'Tất cả đều cao ít nhất {h} cm, nên cả {n} bạn được chơi.' if n > 1 else f'Bạn duy nhất cao {a[0]} cm, không thấp hơn {h}, nên có 1 bạn được chơi.'
    return len(ok), f'Cao ít nhất {h} cm có: {seq(ok)}. Vậy là {len(ok)} bạn.'


@vi('f6', 'Trò chơi Bùm 7', 'if trong vòng lặp',
    story='Các bạn nhỏ xếp hàng chơi trò Bùm 7. Các bạn đếm số, nhưng gặp một vài số thì phải hô BOOM thay cho số đó.',
    task='Các bạn đếm từ <var>a</var> đến <var>b</var>, và có thể bắt đầu từ số âm. Nếu một số chia hết cho 7 hoặc có chữ số cuối là 7, các bạn hô <b>BOOM</b> thay cho số đó. (0 chia hết cho 7, và chữ số cuối của −17 là 7.) '
         'In ra tất cả những gì các bạn hô.',
    inp='Hai dòng: <var>a</var>, rồi đến <var>b</var>.', out='Các số và các chữ BOOM theo thứ tự, mỗi thứ trên một dòng.', lim='−1000 ≤ a ≤ b ≤ 1000, và các bạn hô không quá 100 lần',
    hints=['Một số có hai cách để thành BOOM: <code>x % 7 == 0</code> (chia hết cho 7) hoặc <code>abs(x) % 10 == 7</code> (chữ số cuối là 7). <code>abs()</code> bỏ dấu trừ đi. Bạn cần nó, vì trong Python <code>-3 % 10</code> bằng 7!',
           ('Chỉ cần một chữ <code>or</code> là kiểm tra được cả hai.',)],
    notes=['chỉ có số 7', 'hai tiếng BOOM liền nhau', 'không có tiếng BOOM nào', 'các số bảy mươi mấy', 'từ 1 đến 100', 'đến tận một nghìn', 'một số, không BOOM',
           'quanh số 0', 'dưới 0', 'chỉ có số 0', 'trừ bảy', 'rất xa dưới 0'])
def _(a, b):
    ans = ['BOOM' if x % 7 == 0 or abs(x) % 10 == 7 else x for x in range(a, b + 1)]
    div, end = [x for x in range(a, b + 1) if x % 7 == 0], [x for x in range(a, b + 1) if abs(x) % 10 == 7 and x % 7]
    if not div and not end:
        return ans, f'Từ {a} đến {b} không có số nào chia hết cho 7 hay tận cùng là 7, nên không ai hô BOOM.' if a < b else f'{a} không chia hết cho 7 và cũng không tận cùng là 7.'
    parts = ([f'{seq(div, 4)} chia hết cho 7'] if div else []) + ([f'{seq(end, 4)} tận cùng là 7'] if end else [])
    return ans, f'Có {len(div) + len(end)} số biến thành BOOM: {", còn ".join(parts)}.'


@vi('f7', 'Xếp hàng chụp ảnh', 'nhân dồn',
    story='Chơi xong, <var>n</var> người bạn đứng cạnh nhau để chụp ảnh. Các bạn muốn chụp đủ mọi thứ tự có thể xếp!',
    task='Đọc <var>n</var>. In ra số thứ tự khác nhau mà các bạn có thể đứng: 1 × 2 × 3 × … × <var>n</var>. '
         'Nếu không có ai thì có đúng 1 bức ảnh, một bức ảnh trống.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='0 ≤ n ≤ 50',
    hints=['Ba người bạn: 3 cách chọn người đứng đầu, 2 cách chọn người thứ hai và 1 cách cho người cuối. Vậy có 3 × 2 × 1 = 6 thứ tự.',
           'Cách làm giống như tính tổng, chỉ khác là nhân. Trước vòng lặp, biến phải bằng bao nhiêu để phép nhân đầu tiên không làm sai kết quả?',
           ('Python tính được cả những số khổng lồ xuất hiện ở đây.',)],
    notes=['không có ai', 'một người bạn', 'hai người bạn', 'mười người bạn', 'một số có 19 chữ số', 'quá lớn so với 64 bit', 'nhóm đông nhất'])
def _(n):
    f = factorial(n)
    if n == 0:
        return 1, 'Không có ai, nên chỉ có đúng 1 bức ảnh: bức ảnh trống.'
    if n == 1:
        return 1, 'Một người bạn thì chỉ có 1 cách đứng.'
    return f, f'{" × ".join(map(str, range(1, n + 1))) if n <= 6 else f"1 × 2 × 3 × … × {n}"} = {f}.'


@vi('f8', 'Điểm cao nhất', 'giá trị tốt nhất đến lúc này',
    story='Ở trò ném vòng, ném trúng thì được điểm, ném trượt thì bị trừ điểm. Hôm nay ai giỏi nhất?',
    task='Đọc số người chơi <var>n</var>, rồi đọc <var>n</var> điểm số. In ra điểm cao nhất và số thứ tự của người đạt điểm đó. '
         'Nếu nhiều người cùng có điểm cao nhất, in người đầu tiên trong số họ. Người chơi được đánh số từ 1.',
    inp='Đầu tiên là <var>n</var>, rồi đến <var>n</var> điểm số, mỗi số trên một dòng.', out='Hai số nguyên: điểm cao nhất và số thứ tự của người chơi.',
    lim='1 ≤ n ≤ 100, −1000 ≤ mỗi điểm ≤ 1000',
    hints=['Trong lúc đi qua các điểm, hãy nhớ hai thứ: điểm cao nhất đến lúc này, và đó là của ai. Khi có điểm vượt qua nó, đổi cả hai.',
           'Lúc đầu điểm cao nhất là bao nhiêu? Không phải 0: nếu mọi điểm đều âm thì 0 sẽ thắng, mà chẳng ai được 0 điểm. Hãy bắt đầu bằng người chơi thứ nhất.',
           ('Viết bằng code:',)],
    notes=['chỉ một người chơi', 'ai cũng cùng điểm', 'người cuối giỏi nhất', 'người đầu giỏi nhất', 'xui xẻo quá', 'số 0 là cao nhất', 'một danh sách dài hơn'])
def _(n, *a):
    b = max(a)
    w = a.index(b) + 1
    if n == 1:
        return (b, 1), f'Chỉ có một người chơi, nên {b} là điểm cao nhất.'
    more = f' Có {a.count(b)} người đạt điểm này, và người số {w} là người đầu tiên.' if a.count(b) > 1 else f' Đó là điểm của người số {w}.'
    return (b, w), f'Các điểm là {seq(a)}. Điểm cao nhất là {b}.{more}'


@vi('f9', 'Thuyền rồng đung đưa', 'cộng trừ xen kẽ',
    story='Chiếc thuyền rồng khổng lồ bắt đầu ở chính giữa, tại điểm 0. Nó đu về trước, rồi ra sau, rồi lại về trước. Nó sẽ dừng ở đâu?',
    task='Đọc số lần đu <var>n</var>, rồi đọc <var>n</var> quãng đường. Lần 1 thuyền đi <b>tới trước</b>, lần 2 đi <b>về sau</b>, '
         'lần 3 lại tới trước, và cứ thế. In ra điểm mà thuyền dừng lại.',
    inp='Đầu tiên là <var>n</var>, rồi đến <var>n</var> quãng đường, mỗi số trên một dòng.', out='Một số nguyên. Nó là số âm nếu thuyền dừng ở phía sau điểm giữa.',
    lim='1 ≤ n ≤ 100, 0 ≤ mỗi quãng đường ≤ 1000',
    hints=['Các lần 1, 3, 5, … thì cộng, các lần 2, 4, 6, … thì trừ. Vậy số thứ tự của lần đu quyết định: nó lẻ hay chẵn?',
           ('Hoặc giữ một biến dấu lần lượt là 1, −1, 1, −1, …: sau mỗi lần đu nó đổi dấu.',)],
    notes=['một lần đu', 'dừng ở rất xa phía sau', 'thuyền đứng yên', 'trở về chính giữa', 'lần đu đầu tiên thật dài', 'số lần đu là số lẻ', 'số lần đu là số chẵn'])
def _(n, *a):
    s = [x if i % 2 == 0 else -x for i, x in enumerate(a)]
    if n == 1:
        return a[0], f'Chỉ một lần đu tới trước: thuyền dừng ở {a[0]}.'
    text = ' '.join([str(a[0])] + [f'{"−" if i % 2 else "+"} {x}' for i, x in enumerate(a)][1:]) if n <= 8 else \
        f'{a[0]} − {a[1]} + {a[2]} − … {"−" if n % 2 == 0 else "+"} {a[-1]}'
    return sum(s), f'{text} = {sum(s)}.'


@vi('f10', 'Phá kỷ lục', 'giá trị tốt nhất đến lúc này',
    story='Trò đập búa cho biết bạn đập mạnh đến đâu. (Máy đã rất cũ, nên đôi khi nó hiện số nhỏ hơn 0.) Mỗi khi có người vượt mọi kết quả trước đó, '
          'chuông reo lên và cả đám đông reo hò.',
    task='Đọc số người chơi <var>n</var>, rồi đọc <var>n</var> kết quả theo thứ tự. Kết quả đầu tiên luôn là kỷ lục. Sau đó, một kết quả chỉ là kỷ lục '
         'nếu nó <b>cao hơn mọi kết quả trước nó</b>. In ra số lần chuông reo.',
    inp='Đầu tiên là <var>n</var>, rồi đến <var>n</var> kết quả, mỗi số trên một dòng.', out='Một số nguyên.', lim='1 ≤ n ≤ 100, −1000 ≤ mỗi kết quả ≤ 1000',
    hints=['Bạn không cần xem lại tất cả các kết quả cũ. Chỉ cần nhớ kết quả cao nhất đến lúc này.',
           ('Một kết quả mới cao hơn kết quả cao nhất cũ là một kỷ lục. Hãy đếm nó, và ghi nhớ nó làm kết quả cao nhất mới.',)],
    notes=['chỉ một người chơi', 'lần nào cũng là kỷ lục', 'bằng kỷ lục thì không phải kỷ lục mới', 'các kết quả âm', 'tụt xuống rồi leo lên lại', 'một hàng dài hơn',
           'kết quả cao nhất đến đầu tiên'])
def _(n, *a):
    rec = [a[0]]
    for x in a[1:]:
        if x > rec[-1]:
            rec.append(x)
    if len(rec) == 1:
        return 1, f'Không ai vượt được kết quả đầu tiên, {a[0]}, nên chuông chỉ reo một lần.' if n > 1 else 'Chỉ có một kết quả, mà kết quả đầu tiên luôn là kỷ lục.'
    return len(rec), f'Các kỷ lục là {seq(rec)}: chuông reo {len(rec)} lần.'


@vi('f11', 'Tàu sâu bướm', 'tổng theo quy luật',
    story='Ở tàu sâu bướm, toa 1 có 1 hàng, mỗi hàng 2 ghế; toa 2 có 2 hàng, mỗi hàng 3 ghế; toa 3 có 3 hàng, mỗi hàng 4 ghế, và cứ thế.',
    task='Đọc số toa <var>n</var>. In ra tổng số ghế của cả đoàn tàu: 1 × 2 + 2 × 3 + 3 × 4 + … + <var>n</var> × (<var>n</var> + 1).',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='0 ≤ n ≤ 10⁵',
    hints=['Toa thứ <var>i</var> có <code>i * (i + 1)</code> ghế. Cho <var>i</var> chạy từ 1 đến <var>n</var> và cộng tất cả lại.', ('Viết bằng code:',)],
    notes=['hai toa', 'năm toa', 'mười toa', 'một trăm toa', 'số toa là số lẻ', 'đoàn tàu dài nhất', 'không có toa nào'])
def _(n):
    s = n * (n + 1) * (n + 2) // 3
    if n == 0:
        return 0, 'Đoàn tàu không có toa nào thì không có ghế nào: 0.'
    if n == 1:
        return s, 'Toa 1 có 1 × 2 = 2 ghế, và đó là toa duy nhất.'
    if n <= 4:
        return s, ' + '.join(f'{i} × {i + 1}' for i in range(1, n + 1)) + ' = ' + ' + '.join(str(i * (i + 1)) for i in range(1, n + 1)) + f' = {s}.'
    return s, f'1 × 2 + 2 × 3 + … + {n} × {n + 1} = 2 + 6 + … + {n * (n + 1)} = {s}.'


@vi('f12', 'Giám khảo công bằng', 'nhỏ nhất và lớn nhất trong một vòng lặp',
    story='Trong cuộc thi tài năng, giám khảo nào cũng cho điểm, kể cả điểm âm. Để công bằng, điểm cao nhất và điểm thấp nhất không được tính.',
    task='Đọc số giám khảo <var>n</var>, rồi đọc <var>n</var> điểm số. Bỏ đi một điểm cao nhất và một điểm thấp nhất. In ra tổng các điểm còn lại.',
    inp='Đầu tiên là <var>n</var>, rồi đến <var>n</var> điểm số, mỗi số trên một dòng.', out='Một số nguyên.', lim='3 ≤ n ≤ 100, −1000 ≤ mỗi điểm ≤ 1000',
    hints=['Trong cùng một vòng lặp bạn có thể tìm ba thứ: tổng, điểm nhỏ nhất và điểm lớn nhất. Cuối cùng chỉ cần một phép trừ. Cả ba nên bắt đầu bằng điểm đầu tiên, không phải bằng 0: có thể mọi điểm đều âm.',
           ('Nếu hai giám khảo cùng cho điểm cao nhất thì chỉ bỏ một trong hai. Trừ nó một lần khỏi tổng là vừa đúng.',)],
    notes=['chỉ tính điểm ở giữa', 'giám khảo nào cũng cho điểm như nhau', 'một tiết mục rất tệ', 'có hai điểm thấp nhất', 'từ cao xuống thấp', 'từ thấp lên cao',
           'một ban giám khảo đông người', 'toàn điểm âm', 'có điểm âm, 0 và dương', 'số 0 ở giữa'])
def _(n, *a):
    s, lo, hi = sum(a), min(a), max(a)
    return s - lo - hi, f'Tất cả các điểm cộng lại là {s}. Bỏ điểm thấp nhất ({lo}) và cao nhất ({hi}): {s} − {par(lo)} − {par(hi)} = {s - lo - hi}.'


@vi('f13', 'Ghế trống', 'một tổng thông minh',
    story='Đoàn tàu nhỏ có <var>n</var> ghế, đánh số từ 1 đến <var>n</var>. Ghế nào cũng có người ngồi, chỉ trừ một ghế. Ghế nào còn trống cho Bit?',
    task='Đọc <var>n</var>, rồi đọc số của <var>n</var> − 1 ghế đã có người, theo thứ tự bất kỳ. In ra số của ghế còn trống.',
    inp='Đầu tiên là <var>n</var>, rồi đến <var>n</var> − 1 số ghế khác nhau, mỗi số trên một dòng.', out='Một số nguyên.', lim='1 ≤ n ≤ 100',
    hints=['Bạn có thể tìm từng số ghế trong danh sách, hết số này đến số khác. Nhưng có một mẹo chỉ cần dùng một con số…',
           'Tổng của <b>tất cả</b> các số ghế là bao nhiêu? Còn tổng của những số bạn đọc được là bao nhiêu?',
           ('Hiệu của hai tổng chính là ghế còn thiếu.',)],
    notes=['chỉ có một ghế, và nó trống', 'ghế cuối còn trống', 'ghế đầu còn trống', 'từ lớn đến nhỏ', 'lộn xộn hết cả', 'một đoàn tàu dài hơn'])
def _(n, *a):
    s, t = n * (n + 1) // 2, sum(a)
    if n == 1:
        return 1, 'Đoàn tàu chỉ có ghế 1, và không ai ngồi ở đó.'
    return s - t, f'Các số từ 1 đến {n} có tổng là {s}. Các ghế đã có người có tổng là {t}. {s} − {t} = {s - t}, nên ghế {s - t} còn trống.'
