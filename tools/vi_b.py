# Tiếng Việt cho Thế giới 2, Sa Mạc Ước Số (màn b1-b10).
from core import vi, par


@vi('b1', 'Chia quả chà là', '// và %',
    story='Một đoàn lữ hành tìm thấy <var>n</var> quả chà là ngọt, và <var>k</var> người dắt lạc đà muốn chia đều cho nhau.',
    task='Đọc <var>n</var> và <var>k</var>. Mỗi người nhận cùng một số quả, càng nhiều càng tốt. In ra số quả mỗi người nhận được '
         'và số quả còn dư.',
    inp='Hai dòng: <var>n</var>, rồi đến <var>k</var>.', out='Hai số nguyên trên một dòng: phần của mỗi người và số quả còn dư.',
    lim='0 ≤ n ≤ 1000, 1 ≤ k ≤ 100',
    hints=['<code>n // k</code> chia rồi bỏ phần dư đi. <code>n % k</code> chính là phần dư đó.',
           ('Một lệnh <code>print</code> có thể in cả hai số, cách nhau một dấu cách:',)],
    notes=['số người nhiều hơn số quả', 'không có quả nào', 'chỉ có một người', 'dư nhiều', 'mỗi người một quả', 'một đống lớn'])
def _(n, k):
    q, r = divmod(n, k)
    return [q, r], f'{n} ÷ {k} = {q} dư {r}, vì {k} × {q} = {k * q} và {n} − {k * q} = {r}.'


@vi('b2', 'Công tắc đèn', 'chẵn hay lẻ',
    story='Chiếc đèn ở ốc đảo có một nút bấm. Mỗi lần bấm sẽ đổi trạng thái: ON (bật) thành OFF (tắt), và OFF thành ON.',
    task='Đọc trạng thái ban đầu <var>s</var> của đèn (<b>1</b> là ON, <b>0</b> là OFF) và số lần bấm <var>p</var>. '
         'In ra <b>ON</b> hoặc <b>OFF</b>: trạng thái sau tất cả các lần bấm.',
    inp='Hai dòng: <var>s</var>, rồi đến <var>p</var>.', out='ON hoặc OFF.', lim='s là 0 hoặc 1, 0 ≤ p ≤ 10⁹',
    hints=['Bấm hai lần thì đèn trở về như lúc đầu. Vậy chỉ có một điều quan trọng: <var>p</var> chẵn hay lẻ?',
           ('Bấm một số chẵn lần thì không có gì thay đổi. Bấm một số lẻ lần thì trạng thái ban đầu bị đảo ngược.',
            ['# giờ in ra ON hoặc OFF'])],
    notes=['không bấm, đèn tắt', 'không bấm, đèn bật', 'bấm một lần', 'bấm một tỉ lần', 'gần một tỉ, số lẻ', 'bấm hai lần'])
def _(s, p):
    start = 'ON' if s else 'OFF'
    if p % 2 == 0:
        return start, f'{p} là số chẵn, nên các lần bấm triệt tiêu nhau theo từng cặp. Đèn vẫn {start}.'
    end = 'OFF' if s else 'ON'
    return end, f'{p} là số lẻ: các lần bấm triệt tiêu nhau theo từng cặp, và lần bấm còn lại đổi {start} thành {end}.'


@vi('b3', 'Chia dưa hấu', 'số chẵn, có bẫy',
    story='Hai anh em mua một quả dưa hấu nặng <var>w</var> ký. Cả hai đều rất thích số chẵn. (Nếu <var>w</var> bằng 0 thì ai đó đã ăn hết quả dưa rồi.)',
    task='Đọc <var>w</var>. In ra <b>YES</b> nếu có thể cắt quả dưa thành hai phần mà mỗi phần đều nặng một số chẵn ký '
         '(mỗi phần phải nặng hơn 0). Nếu không, in ra <b>NO</b>.',
    inp='Một số nguyên <var>w</var>.', out='YES hoặc NO.', lim='0 ≤ w ≤ 100',
    hints=['Chẵn cộng chẵn luôn ra số chẵn. Vậy <var>w</var> lẻ thì không bao giờ được.',
           ('Có phải cân nặng chẵn nào cũng được không? Thử <var>w</var> = 2: cách chia duy nhất là 1 + 1.',)],
    notes=['hai ký', 'bốn ký', 'một ký', 'một quả dưa khổng lồ', 'lẻ và to', 'sáu ký', 'quả dưa đã bị ăn hết'])
def _(w):
    if w == 0:
        return 'NO', '0 là số chẵn, nhưng mỗi phần phải nặng hơn 0, mà chẳng còn gì để cắt: NO.'
    if w % 2:
        return 'NO', f'{w} là số lẻ, nhưng hai phần chẵn cộng lại luôn ra số chẵn: NO.'
    if w == 2:
        return 'NO', 'Cách duy nhất để chia 2 là 1 + 1, mà 1 là số lẻ: NO.'
    return 'YES', f'{w} = 2 + {w - 2}, và cả hai phần đều chẵn: YES.'


@vi('b4', 'Làm tròn hàng chục', '% 10',
    story='Chợ sa mạc chỉ có những đồng xu mệnh giá 10, nên mọi giá tiền đều được làm tròn đến hàng chục gần nhất. Giá âm nghĩa là bạn được trả lại tiền.',
    task='Đọc một giá tiền <var>n</var> và làm tròn nó đến bội số gần nhất của 10. Giá tận cùng bằng 5 thì được làm tròn <b>lên</b>, '
         'tới số lớn hơn (25 thành 30, còn −25 thành −20). In ra giá đã làm tròn.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='−10000 ≤ n ≤ 10000',
    hints=['Nhìn vào chữ số cuối: <code>n % 10</code>. Dưới 5 thì làm tròn xuống, từ 5 trở lên thì làm tròn lên.',
           'Trong Python, <code>n % 10</code> cho biết <var>n</var> cách hàng chục ngay bên dưới nó bao xa, kể cả với số âm: '
           '<code>-43 % 10</code> bằng 7, vì −43 lớn hơn −50 đúng 7. Vậy quy tắc trên cũng đúng với số âm!',
           ('Làm tròn xuống là bớt đi <code>r</code>. Làm tròn lên thì đi tiếp đến hàng chục kế tiếp.',)],
    notes=['tận cùng bằng 5', 'đã tròn sẵn', 'số 0', 'chỉ là 5', 'chỉ là 4', 'làm tròn lên thành 10000', 'một giá lớn', 'một giá âm',
           'số âm, làm tròn xuống', 'số âm, tận cùng bằng 5', 'làm tròn lên thành 0', 'số âm đã tròn sẵn'])
def _(n):
    r = n % 10
    if r == 0:
        return n, f'{n} đã tận cùng bằng 0, nên giữ nguyên {n}.'
    if n < 0:
        s = f'{n} nằm giữa {n - r} và {n - r + 10}. Nó lớn hơn {n - r} đúng {r}'
        return (n - r, s + f', nhỏ hơn 5: làm tròn xuống thành {n - r}.') if r < 5 else (n - r + 10, s + f', từ 5 trở lên: làm tròn lên thành {n - r + 10}.')
    if r < 5:
        return n - r, f'{n} tận cùng bằng {r}, nhỏ hơn 5: làm tròn xuống thành {n - r}.'
    return n - r + 10, f'{n} tận cùng bằng {r}, từ 5 trở lên: làm tròn lên thành {n - r + 10}.'


@vi('b5', 'Gương của thần đèn', 'chữ số với // và %',
    story='Một thần đèn sa mạc đọc mọi con số theo chiều ngược lại. Hãy giúp Bit nói ngôn ngữ của thần đèn.',
    task='Đọc một số có ba chữ số <var>n</var> và in các chữ số của nó theo thứ tự ngược lại, dưới dạng một số. '
         'Các số 0 bị đưa lên đầu sẽ biến mất: 120 viết ngược là 21. Dấu trừ vẫn đứng đầu: −123 thành −321.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='100 ≤ n ≤ 999 hoặc −999 ≤ n ≤ −100',
    hints=['Lấy các chữ số: hàng trăm <code>n // 100</code>, hàng chục <code>n // 10 % 10</code>, hàng đơn vị <code>n % 10</code>.',
           'Với số âm, <code>//</code> và <code>%</code> cho kết quả khác: trong Python, <code>-123 % 10</code> bằng 7. '
           'Vì vậy hãy lấy các chữ số từ <code>abs(n)</code>, rồi trả lại dấu trừ ở cuối.',
           ('Ghép số mới từ các chữ số. Chữ số hàng đơn vị giờ có giá trị hàng trăm!',)],
    notes=['tận cùng bằng hai số 0', 'toàn số 9', 'đọc xuôi ngược như nhau', 'có số 0 ở giữa', 'tận cùng bằng số 0',
           'các chữ số lẫn lộn', 'một số âm', 'số âm, tận cùng bằng số 0', 'số âm, đọc xuôi ngược như nhau', 'số âm, hai số 0'])
def _(n):
    m = abs(n)
    h, t, o = m // 100, m // 10 % 10, m % 10
    v = o * 100 + t * 10 + h
    s = f'Các chữ số là {h}, {t}, {o}. Viết ngược: {o} × 100 + {t} × 10 + {h} = {v}.'
    s += ' Số 0 ở đầu biến mất.' if o == 0 else ''
    return (v, s) if n > 0 else (-v, s + f' Giữ lại dấu trừ: {-v}.')


@vi('b6', 'Ít đồng xu nhất', '// và % từng bước',
    story='Cửa hàng ở ốc đảo trả tiền thối bằng các đồng xu mệnh giá 5, 2 và 1. Lạc đà ghét túi nặng!',
    task='Đọc số tiền <var>n</var>. In ra số đồng xu ít nhất (mệnh giá 5, 2 hoặc 1) cộng lại vừa đúng <var>n</var>.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên: số đồng xu.', lim='0 ≤ n ≤ 10⁹',
    hints=['Dùng càng nhiều đồng 5 càng tốt: <code>n // 5</code> đồng. Phần còn lại, <code>n % 5</code>, nhỏ hơn 5.',
           ('Trả phần còn lại bằng đồng 2, và kết thúc bằng nhiều nhất một đồng 1.',)],
    notes=['không phải trả gì', 'vừa đúng một đồng xu', 'chỉ 1 xu', 'chín', 'một tỉ', 'một tỉ trừ một', 'bảy'])
def _(n):
    if n == 0:
        return 0, 'Không phải trả gì, nên không cần đồng xu nào.'
    f, r = divmod(n, 5)
    t, o = divmod(r, 2)
    parts = [f'{c} × {v}' for c, v in ((f, 5), (t, 2), (o, 1)) if c]
    return f + t + o, f'{n} = ' + ' + '.join(parts) + f', tức là {f + t + o} đồng xu.'


@vi('b7', 'Người chia bài', '// và % cùng nhau',
    story='Câu lạc bộ bài sa mạc chia <var>n</var> lá bài, mỗi lần một lá: cho người chơi 1, người chơi 2, …, người chơi <var>p</var>, '
          'rồi lại đến người chơi 1, cứ thế tiếp tục.',
    task='Đọc <var>n</var>, <var>p</var> và số thứ tự người chơi <var>x</var>. In ra số lá bài mà người chơi <var>x</var> nhận được.',
    inp='Ba dòng: <var>n</var>, <var>p</var>, <var>x</var>.', out='Một số nguyên.', lim='0 ≤ n ≤ 1000, 1 ≤ x ≤ p ≤ 50',
    hints=['Mỗi vòng đầy đủ cho mỗi người chơi một lá, và có <code>n // p</code> vòng đầy đủ.',
           '<code>n % p</code> lá còn dư được chia cho người chơi 1, 2, 3, … theo thứ tự. Người chơi <var>x</var> có nhận được một lá '
           'trong số đó không?',
           ('Ghép hai phần lại với nhau:',)],
    notes=['người chơi cuối cùng', 'chia vừa đều', 'không có lá bài nào', 'ít lá bài hơn số người chơi',
           'ngồi quá xa nên không được thêm lá', 'cả bộ bài', 'một bộ bài lớn'])
def _(n, p, x):
    q, r = divmod(n, p)
    s = f'{n} lá bài = {q} vòng đầy đủ, mỗi vòng {p} lá, cộng thêm {r} lá dư.'
    if r == 0:
        return q, s + f' Vậy mỗi người chơi nhận {q} lá.'
    if x <= r:
        return q + 1, s + f' Các lá dư được chia cho người chơi 1 đến {r}, nên người chơi {x} nhận {q} + 1 = {q + 1} lá.'
    return q, s + f' Các lá dư được chia cho người chơi 1 đến {r}, không đến lượt người chơi {x}, nên người đó nhận {q} lá.'


@vi('b8', 'Vòng tròn kẹo', 'đếm theo vòng tròn',
    story='<var>k</var> bạn nhỏ ngồi thành vòng tròn, được đánh số từ 1 đến <var>k</var>. Bit phát kẹo lần lượt: bạn 1, bạn 2, …, bạn k, '
          'rồi lại đến bạn 1.',
    task='Đọc <var>k</var> và <var>n</var>. In ra số thứ tự của bạn nhận được viên kẹo thứ <var>n</var>.',
    inp='Hai dòng: <var>k</var>, rồi đến <var>n</var>.', out='Một số nguyên: số thứ tự của bạn đó.', lim='1 ≤ k ≤ 1000, 1 ≤ n ≤ 10⁹',
    hints=['Thử với <var>k</var> = 3: kẹo 1, 2, 3 đến tay các bạn 1, 2, 3, và kẹo 4 lại đến tay bạn 1. '
           'Với mỗi viên đó, <code>n % k</code> bằng bao nhiêu?',
           ('<code>n % k</code> gần như đúng. Nhưng khi nó bằng 0, viên kẹo đến tay bạn cuối cùng, bạn <var>k</var>.',)],
    notes=['bạn cuối cùng', 'viên kẹo đầu tiên', 'chỉ có một bạn', 'một tỉ viên kẹo', 'một vòng tròn lớn', 'vòng thứ ba'])
def _(k, n):
    r = n % k
    if r == 0:
        return k, f'{n} % {k} = 0: viên kẹo {n} là viên cuối của một vòng đầy đủ, nên nó đến tay bạn cuối cùng, bạn {k}.'
    return r, f'{n} % {k} = {r}: sau các vòng đầy đủ, viên kẹo {n} là viên thứ {r} trong vòng của nó, nên bạn {r} nhận được.'


@vi('b9', 'Ghế tàu hỏa', 'đếm từ 1',
    story='Tàu tốc hành sa mạc có nhiều toa, mỗi toa <var>s</var> ghế. Các ghế được đánh số 1, 2, 3, … suốt cả đoàn tàu.',
    task='Đọc <var>s</var> và số ghế <var>t</var> ghi trên vé. In ra số toa (đếm từ 1) và số ghế trong toa đó (cũng đếm từ 1).',
    inp='Hai dòng: <var>s</var>, rồi đến <var>t</var>.', out='Hai số nguyên trên một dòng: số toa và số ghế.',
    lim='1 ≤ s ≤ 100, 1 ≤ t ≤ 10⁶',
    hints=['Nếu các ghế được đánh số từ 0, đáp án sẽ là <code>t // s</code> và <code>t % s</code>. Vậy hãy đếm từ 0 trước: '
           'dùng <code>t - 1</code>.',
           ('Rồi cộng lại 1 vào cả hai đáp án.',)],
    notes=['ghế đầu tiên', 'cuối toa 1', 'đầu toa 2', 'mỗi toa một ghế', 'một đoàn tàu rất dài', 'toa thứ sáu'])
def _(s, t):
    c, k = divmod(t - 1, s)
    if c == 0:
        return [1, t], f'Ghế {t} nằm trong {s} ghế đầu tiên, nên nó ở toa 1, ghế {t}.'
    head = f'Toa 1 có {s} ghế.' if c == 1 else f'Các toa 1 đến {c} có {c} × {s} = {c * s} ghế.'
    return [c + 1, k + 1], head + f' Ghế {t} nằm sau đó: toa {c + 1}, ghế {t} − {c * s} = {k + 1}.'


@vi('b10', 'Ba anh em', 'chia công bằng',
    story='Ba anh em chia <var>n</var> thỏi vàng công bằng nhất có thể. Thỏi vàng thì không cắt được!',
    task='Đọc <var>n</var>. Phần của ba người chênh nhau nhiều nhất 1 thỏi. In ra ba phần, từ lớn nhất đến nhỏ nhất.',
    inp='Một số nguyên <var>n</var>.', out='Ba số nguyên trên một dòng.', lim='0 ≤ n ≤ 10⁹',
    hints=['Ai cũng được ít nhất <code>n // 3</code> thỏi. Phần dư, <code>n % 3</code>, là 0, 1 hoặc 2 thỏi.',
           ('Đưa mỗi thỏi dư cho một người khác nhau, bắt đầu từ người thứ nhất.',)],
    notes=['dư hai thỏi', 'không có vàng', 'một thỏi', 'hai thỏi', 'một tỉ thỏi', 'một trăm thỏi'])
def _(n):
    q, r = divmod(n, 3)
    sh = [q + 1 if i < r else q for i in range(3)]
    if r == 0:
        return sh, f'{n} = 3 × {q}, nên mỗi người được {q} thỏi.'
    who = 'người thứ nhất' if r == 1 else 'hai người đầu tiên'
    return sh, f'{n} = 3 × {q} + {r}. Mỗi người được {q} thỏi, và {r} thỏi dư thuộc về {who}.'
