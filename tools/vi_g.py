# Tiếng Việt cho Thế giới 7, Thung Lũng Cối Xay Gió (màn g1-g13). Xem vi() trong core.py.
from core import vi, plus, seq, chain, par
from p_g import digits


@vi('g1', 'Đến khi gió ngừng', 'while · đến khi gặp 0',
    story='Chào mừng bạn đến Thung Lũng Cối Xay Gió! Gió còn thổi thì cối còn xay, hết bao lúa này đến bao khác. Không ai biết trước sẽ xay được bao nhiêu bao: đến một lúc nào đó gió cứ thế mà ngừng.',
    task='Đọc cân nặng của các bao lúa, hết bao này đến bao khác, cho đến khi đọc được số <b>0</b>: lúc đó gió đã ngừng. '
         'In ra số bao đã xay và tổng cân nặng của chúng. Số 0 không phải là một bao lúa.',
    inp='Các cân nặng, mỗi số trên một dòng. Số cuối cùng là 0.', out='Hai số nguyên: số bao và tổng cân nặng.', lim='0 đến 100 bao, 1 ≤ mỗi cân nặng ≤ 1000',
    hints=['Vòng lặp <code>for</code> phải biết trước nó chạy bao nhiêu lần. Ở đây thì không ai biết! Vòng lặp <code>while</code> chạy <b>chừng nào</b> điều kiện của nó còn đúng.',
           'Đọc số đầu tiên trước vòng lặp. Bên trong vòng lặp, dùng số đó trước, rồi mới đọc số tiếp theo. Nhờ vậy vòng lặp mới gặp được số 0.',
           ('Viết bằng code:',)],
    notes=['một bao lúa', 'các số tận cùng là 0 không làm gió ngừng', 'mười hai bao nhỏ xíu', 'những bao nặng', 'một ngày lộng gió'])
def _(*a):
    a = a[:-1]
    if not a:
        return (0, 0), 'Số đầu tiên đã là 0: không có gió, không có bao nào, tổng cân nặng cũng là 0.'
    return (len(a), sum(a)), f'Có {len(a)} bao đứng trước số 0, và {plus(a)} = {sum(a)}.' if len(a) > 1 else f'Có một bao đứng trước số 0. Nó nặng {a[0]}.'


@vi('g2', 'Ổ khóa cối xay', 'while · đến khi đúng',
    story='Một con số bí mật mở được cửa cối xay, mà bác thợ xay Moe lại quên mất rồi! May là sau mỗi lần thử sai, ổ khóa lại cho một gợi ý.',
    task='Đọc số bí mật, rồi đọc lần lượt các số bác Moe đoán, cho đến khi bác đoán đúng. Với mỗi lần đoán sai, in <b>HIGHER</b> nếu số bí mật lớn hơn số vừa đoán, '
         'hoặc <b>LOWER</b> nếu nó nhỏ hơn. Khi đoán đúng thì in <b>OPEN</b> và dừng lại.',
    inp='Đầu tiên là số bí mật, rồi đến các số được đoán, mỗi số trên một dòng. Số cuối cùng là số đúng.', out='Mỗi lần đoán một chữ, mỗi chữ trên một dòng.',
    lim='1 đến 100 lần đoán, −1000 ≤ mỗi số ≤ 1000',
    hints=['Vòng lặp chạy chừng nào số được đoán còn khác số bí mật: <code>while guess != secret:</code>',
           ('Bên trong vòng lặp, cho gợi ý rồi đọc số đoán tiếp theo. Quên đọc thì vòng lặp không bao giờ dừng! OPEN nằm sau vòng lặp.',)],
    notes=['lần nào cũng quá lớn', 'lần nào cũng quá nhỏ', 'chỉ lệch có một', 'đoán sai một lần', 'đoán mãi mới ra', 'số bí mật là số âm',
           'số bí mật là 0', 'tất cả đều dưới 0'])
def _(s, *g):
    ans = ['HIGHER' if x < s else 'LOWER' for x in g[:-1]] + ['OPEN']
    if len(g) == 1:
        return ans, f'Đoán lần đầu đã đúng: {s}.'
    say = [f'{x} quá {"nhỏ" if x < s else "lớn"}' for x in g[:-1]]
    return ans, f'{", ".join(say[:4])}{", và cứ thế" if len(say) > 4 else ""}. Cuối cùng, {s} mở được cửa.'


@vi('g3', 'Chất bao lên xe', 'while với hai điều kiện',
    story='Các bao bột đứng thành một hàng cạnh chiếc xe kéo. Bác Moe chất từng bao một, và không bao giờ đổi thứ tự.',
    task='Xe chở được <var>m</var> ki-lô-gam. Bác Moe chất <var>n</var> bao theo thứ tự đã cho và dừng lại ở bao đầu tiên sẽ làm xe quá nặng. '
         'In ra số bao trên xe và tổng cân nặng của chúng.',
    inp='Ba dòng: <var>m</var>, đến <var>n</var>, rồi đến <var>n</var> cân nặng cách nhau bởi dấu cách.', out='Hai số nguyên: số bao đã chất và tổng cân nặng của chúng.',
    lim='0 ≤ m ≤ 10⁵, 1 ≤ n ≤ 100, 1 ≤ mỗi cân nặng ≤ 1000',
    hints=['Có hai lý do để dừng: hết bao, hoặc bao tiếp theo quá nặng. Vậy <code>while</code> cần hai điều kiện nối bằng <code>and</code>.',
           ('<code>i</code> đếm số bao đã chất, còn <code>a[i]</code> là bao tiếp theo. Kiểm tra <code>i &lt; n</code> trước: nếu nó sai, Python không hề nhìn đến <code>a[i]</code>.',)],
    notes=['một bao vừa khít', 'nặng quá một ki-lô-gam', 'bao đầu tiên đã quá nặng', 'một chiếc xe khổng lồ', 'đầy vừa khít, còn lại một bao', 'các bao nhỏ ở cuối phải chờ', 'một hàng dài hơn',
           'chiếc xe hỏng, không chở được gì'])
def _(m, n, *a):
    i = t = 0
    while i < n and t + a[i] <= m:
        t += a[i]
        i += 1
    if i == 0:
        return (0, 0), f'Bao đầu tiên nặng {a[0]} ki-lô-gam. Như vậy là quá {m}, nên không chất được bao nào.'
    load = f'{plus(a[:i])} = {t}' if i > 1 else str(t)
    if i == n:
        return (i, t), f'{f"Cả {n} bao đều vừa" if n > 1 else "Bao duy nhất vừa"}: {load} ki-lô-gam, mà xe chở được {m}.'
    return (i, t), f'{i} bao: {load} ki-lô-gam. Bao tiếp theo nặng {a[i]}, mà {t} + {a[i]} = {t + a[i]} lớn hơn {m}. Vì vậy bác Moe dừng ở đây.'


@vi('g4', 'Thỏ và Rùa', 'while · đuổi kịp',
    story='Như mọi khi, Rùa được xuất phát trước. Bây giờ Thỏ và Rùa cách nhau <var>d</var> mét. Vào chỗ, sẵn sàng, chạy!',
    task='Mỗi phút Thỏ chạy được <var>a</var> mét và Rùa bò được <var>b</var> mét, cùng một hướng. Đọc <var>d</var>, <var>a</var> và <var>b</var>. '
         'In ra sau bao nhiêu phút tròn thì Thỏ đuổi kịp hoặc vượt qua Rùa. Nếu không bao giờ, in <b>NEVER</b>.',
    inp='Ba dòng: <var>d</var>, <var>a</var>, <var>b</var>.', out='Một số nguyên hoặc NEVER.', lim='1 ≤ d ≤ 10⁵, 0 ≤ a, b ≤ 1000',
    hints=['Điều gì xảy ra trong một phút? Khoảng cách thay đổi <code>b - a</code>. Lặp lại điều đó chừng nào khoảng cách còn lớn hơn 0, và đếm số phút.',
           'Nếu Thỏ không nhanh hơn Rùa thì khoảng cách không bao giờ nhỏ đi, và vòng lặp sẽ chạy mãi mãi. Hãy kiểm tra điều đó <b>trước</b> vòng lặp!',
           ('Viết bằng code:',)],
    notes=['cần thêm một phần của phút cuối cùng', 'hôm nay Rùa nhanh hơn', 'một chú Thỏ rất nhanh', 'cả hai đang ngủ', 'một mét, một phút', 'chỉ nhanh hơn một mét', 'vừa kịp'])
def _(d, a, b):
    if a <= b:
        return 'NEVER', f'Mỗi phút Thỏ chạy {a} mét, còn Rùa bò {b} mét. Thỏ không nhanh hơn, nên khoảng cách không bao giờ nhỏ đi.'
    v = a - b
    m = -(-d // v)
    return m, f'Mỗi phút khoảng cách giảm {a} − {b} = {v} mét. Trong {m} phút là {m * v}, đủ cho {d} mét.' + \
        (f' Trong {m - 1} phút thì mới được {(m - 1) * v}.' if m > 1 else '')


@vi('g5', 'Đổi vỏ chai', 'while · đổi lấy thêm',
    story='Xay bột khát nước lắm! Ở quán cạnh cối xay, cứ <var>k</var> vỏ chai thì đổi được một chai nước chanh đầy.',
    task='Bác Moe có <var>n</var> chai đầy. Bác uống hết. Cứ khi nào có <var>k</var> vỏ chai, bác lại đổi lấy một chai đầy rồi uống luôn. '
         'Đọc <var>n</var> và <var>k</var>. In ra tổng số chai bác uống được.',
    inp='Hai dòng: <var>n</var>, rồi đến <var>k</var>.', out='Một số nguyên.', lim='0 ≤ n ≤ 10⁹, 2 ≤ k ≤ 100',
    hints=['Uống xong thì mọi chai đều thành vỏ. Với 10 vỏ chai và <var>k</var> = 3, bác Moe đổi được <code>10 // 3 = 3</code> chai mới, và còn lại <code>10 % 3 = 1</code> vỏ chai.',
           'Các chai mới rồi cũng thành vỏ! Vậy lần sau bác có 1 + 3 = 4 vỏ chai. Lặp lại chừng nào còn ít nhất <var>k</var> vỏ chai.',
           ('Viết bằng code:',)],
    notes=['không có gì để uống', 'không đủ để đổi', 'đổi đúng một lần', 'đổi, rồi lại đổi', 'chỉ một chai', 'một trăm chai', 'một tỉ chai'])
def _(n, k):
    e, rounds = n, [n]
    while e >= k:
        rounds.append(e // k)
        e = e % k + e // k
    if n == 0:
        return 0, 'Không có gì để uống, cũng không có gì để đổi.'
    if len(rounds) == 1:
        return n, f'Bác Moe uống {n} chai. {n} vỏ chai không đủ để đổi: bác cần {k}.'
    return sum(rounds), f'Đầu tiên là {n} chai, rồi nhờ đổi vỏ chai được thêm {", rồi ".join(map(str, rounds[1:4]))}{", và cứ thế" if len(rounds) > 4 else ""}. ' \
        f'Tất cả là: {plus(rounds)} = {sum(rounds)}.'


@vi('g6', 'Thu hoạch chữ số', 'các chữ số của một số',
    story='Mùa thu hoạch đến rồi! Bit hái các chữ số của một số như hái táo: luôn hái chữ số cuối cùng, cho đến khi trên cây không còn chữ số nào.',
    task='Đọc <var>n</var>. In ra số chữ số của nó và tổng các chữ số. (Dấu trừ không phải là chữ số.)',
    inp='Một số nguyên <var>n</var>.', out='Hai số nguyên: số chữ số và tổng của chúng.', lim='−10¹⁸ ≤ n ≤ 10¹⁸',
    hints=['<code>n % 10</code> là chữ số cuối cùng, còn <code>n // 10</code> là số đã bỏ chữ số cuối. Với 4075 thì đó là 5 và 407.',
           'Làm cả hai việc này lặp đi lặp lại, cho đến khi số đó bằng 0. Lúc ấy mọi chữ số đã được hái.',
           'Với số âm, <code>%</code> và <code>//</code> không cho ra các chữ số bạn nhìn thấy: <code>-12 % 10</code> bằng 8. Và <code>n // 10</code> không bao giờ về 0, vì <code>-1 // 10</code> lại bằng -1. Vậy hãy bắt đầu với <code>n = abs(n)</code>, tức là số đã bỏ dấu trừ.',
           ('Có một số đặc biệt: 0 có một chữ số, nhưng vòng lặp sẽ không chạy lần nào.',)],
    notes=['số 0 cũng có một chữ số', 'số 0 ở cuối', 'sáu số 0', 'mọi chữ số trừ số 0', 'mười tám số 9', 'số lớn nhất',
           'dấu trừ không phải là chữ số', 'một chữ số và dấu trừ', 'số âm có số 0', 'số nhỏ nhất'])
def _(n):
    d = digits(n)
    s = 'Dấu trừ không được tính. ' if n < 0 else ''
    if len(d) == 1:
        return (1, d[0]), 'Số 0 được viết bằng một chữ số, và tổng là 0.' if n == 0 else f'{s}{d[0]} chỉ có một chữ số, và đó cũng là tổng.'
    return (len(d), sum(d)), f'{s}{len(d)} chữ số, và {plus(d)} = {sum(d)}.'


@vi('g7', 'Soi gương', 'tạo một số từ các chữ số',
    story='Trên mặt hồ phẳng lặng bên cối xay, số nào cũng nhìn thấy hình phản chiếu của mình: 123 nhìn xuống nước và thấy 321.',
    task='Đọc <var>n</var>. In ra tổng của <var>n</var> và số phản chiếu của nó. Các số 0 ở đầu rơi đi: số phản chiếu của 120 là 021, tức là 21. '
         'Dấu trừ vẫn đứng ở đầu: số phản chiếu của −120 là −21.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='−10¹⁸ ≤ n ≤ 10¹⁸',
    hints=['Lấy các chữ số từ cuối lên, như trong màn Thu hoạch chữ số, rồi tạo một số mới từ chúng.',
           'Muốn đặt chữ số 3 vào sau số 12, hãy tính 12 × 10 + 3 = 123.',
           'Với số âm, hãy tạo số phản chiếu của <code>abs(n)</code>, tức là số đã bỏ dấu trừ. Đến cuối thì đặt dấu trừ trở lại.',
           ('Vòng lặp dùng hết <var>n</var>, nên hãy giữ một bản sao để còn tính tổng.',)],
    notes=['một chữ số là hình phản chiếu của chính nó', 'các số 0 rơi đi', 'tổng thêm một chữ số', 'số 0 ở giữa', 'số lớn nhất', 'soi gương vẫn y nguyên',
           'số 0 soi gương', 'một số âm', 'số âm, và số 0 rơi đi', 'một chữ số và dấu trừ', 'số nhỏ nhất'])
def _(n):
    t = ('-' if n < 0 else '') + str(abs(n))[::-1]
    r = int(t)
    if abs(n) < 10:
        return 2 * n, f'Một chữ số là hình phản chiếu của chính nó: {n} + {par(n)} = {2 * n}.'
    return n + r, f'Số phản chiếu của {n} là {t}' + (f', tức là {r}' if t.strip('-')[0] == '0' else '') + f'. {n} + {par(r)} = {n + r}.'


@vi('g8', 'Mùa gặt lớn dần', 'while · cho đến khi đủ',
    story='Ngày 1 các bác nông dân mang đến 1 bao lúa, ngày 2 mang đến 4 bao, ngày 3 mang đến 9 bao. Ngày thứ <var>i</var> là <var>i</var> × <var>i</var> bao!',
    task='Bác Moe cần ít nhất <var>n</var> bao. Đọc <var>n</var>. In ra sau bao nhiêu ngày thì bác có đủ.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='0 ≤ n ≤ 10¹⁵',
    hints=['Bạn cần hai biến: ngày thứ mấy, và tổng đến lúc này. Mỗi vòng lặp là thêm một ngày.',
           ('Tiếp tục chừng nào tổng còn quá nhỏ. Nếu bác Moe có <b>đúng</b> <var>n</var> bao thì đã đủ rồi.',)],
    notes=['một bao là đủ', 'nhiều hơn ngày 1 mang đến một bao', 'vừa đủ sau hai ngày', 'một nghìn bao', 'đúng một trăm ngày', 'hơn một trăm ngày một chút', 'một núi lúa',
           'không cần bao nào'])
def _(n):
    d = t = 0
    while t < n:
        d += 1
        t += d * d
    if d == 0:
        return 0, 'Bác Moe không cần bao lúa nào, nên chưa đến ngày đầu tiên đã đủ: 0.'
    if d == 1:
        return 1, 'Ngày 1 mang đến 1 bao, và thế là đủ.'
    return d, f'Sau {d} ngày bác Moe có {plus([i * i for i in (range(1, d + 1) if d < 9 else [*range(1, 9), d])], 4)} = {t} bao. ' \
        f'{"Vừa đúng đủ" if t == n else f"Đủ cho {n}"}. Trước đó một ngày mới chỉ có {t - d * d}.'


@vi('g9', 'Hạt mưa đá', 'while với if',
    story='Trong đám mây dông, một hạt mưa đá cứ bay lên rồi lại rơi xuống, lên rồi lại xuống, cho đến khi nó chạm đất.',
    task='Hạt mưa đá bắt đầu ở độ cao <var>n</var>. Ở mỗi bước, độ cao <b>chẵn</b> thì được chia đôi. Độ cao <b>lẻ</b> thì được nhân với 3 rồi cộng thêm 1. Ở độ cao 1 thì hạt mưa đá đã nằm trên mặt đất. '
         'Đọc <var>n</var>. In ra số bước, và độ cao lớn nhất trên đường đi (tính cả lúc bắt đầu).',
    inp='Một số nguyên <var>n</var>.', out='Hai số nguyên: số bước và độ cao lớn nhất.', lim='1 ≤ n ≤ 10⁶',
    hints=['Từ 6, đường đi là 6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1. Đó là 8 bước, và điểm cao nhất là 16.',
           'Vòng lặp chạy chừng nào <var>n</var> còn khác 1. Hãy dùng <code>//</code> để chia đôi: <code>/</code> sẽ tạo ra số thập phân.',
           ('Viết bằng code:',)],
    notes=['xuống một bước', 'chỉ toàn rơi xuống', 'lên trước đã', 'một chuyến bay dài nổi tiếng', 'còn dài hơn nữa', 'một triệu', 'chuyến bay dài nhất dưới một triệu'])
def _(n):
    xs = [n]
    while xs[-1] != 1:
        x = xs[-1]
        xs.append(x // 2 if x % 2 == 0 else x * 3 + 1)
    if n == 1:
        return (0, 1), 'Hạt mưa đá bắt đầu ở độ cao 1. Nó đã nằm trên mặt đất: 0 bước.'
    return (len(xs) - 1, max(xs)), f'{chain(xs, " → ", 9)}: {len(xs) - 1} bước, và điểm cao nhất là {max(xs)}.'


@vi('g10', 'Cối xay cao nhất', 'chữ số · lớn nhất đến lúc này',
    story='Những chiếc cối xay gió trên đồi trông như các chữ số của một số: cái thấp, cái cao. Cái cao nhất cao bao nhiêu, và có mấy cái cao như thế?',
    task='Đọc <var>n</var>. In ra chữ số lớn nhất của nó, và số lần chữ số này xuất hiện trong <var>n</var>. (Dấu trừ không phải là chữ số.)',
    inp='Một số nguyên <var>n</var>.', out='Hai số nguyên: chữ số lớn nhất và số lần nó xuất hiện.', lim='−10¹⁸ ≤ n ≤ 10¹⁸',
    hints=['Lấy từng chữ số từ cuối lên. Nhớ chữ số lớn nhất đến lúc này, và bạn đã gặp nó mấy lần. Hãy bắt đầu với <code>n = abs(n)</code> để dấu trừ không gây phiền.',
           ('Có ba trường hợp: chữ số lớn hơn số lớn nhất (đếm lại từ 1), bằng số lớn nhất (đếm thêm một), hoặc nhỏ hơn (không làm gì). Số 0 cần một câu <code>if</code> riêng.',)],
    notes=['chỉ có số 0', 'một chữ số', 'chữ số lớn nhất ở đầu', 'từ nhỏ đến lớn', 'từ lớn đến nhỏ', 'có ở cả hai phía', 'cái nào cũng cao nhất', 'xen kẽ các số 0',
           'một số âm', 'một chữ số và dấu trừ', 'số âm, xen kẽ các số 0'])
def _(n):
    d = digits(n)
    b, c = max(d), d.count(max(d))
    if abs(n) < 10:
        return (b, 1), f'Chỉ có một chữ số, {b}, và nó xuất hiện một lần.'
    return (b, c), f'Các chữ số là {seq(d)}. Chữ số lớn nhất là {b}, và nó xuất hiện {c} lần.'


@vi('g11', 'Phím hỏng', 'while True và break',
    story='Bác Moe gõ số của các bao lúa bằng một chiếc máy chữ rất cũ. Có một phím bị hỏng, nên chữ số đó không bao giờ hiện trên giấy.',
    task='Đọc <var>n</var> và chữ số <var>d</var> của phím bị hỏng. In ra số còn lại khi bỏ đi mọi chữ số <var>d</var>. '
         'Nếu không còn chữ số nào, in <b>EMPTY</b>. Các số 0 ở đầu rơi đi: 1020 bỏ chữ số 1 là 020, tức là 20. '
         'Dấu trừ vẫn đứng ở đầu, nhưng −0 chính là 0.',
    inp='Hai dòng: <var>n</var>, rồi đến <var>d</var>.', out='Một số nguyên hoặc EMPTY.', lim='−10¹⁸ ≤ n ≤ 10¹⁸, 0 ≤ d ≤ 9',
    hints=['Lấy các chữ số từ cuối lên, rồi ghép những chữ số giữ lại với nhau. Chữ số giữ lại đầu tiên có giá trị 1, chữ số tiếp theo 10, rồi 100, …',
           'Đếm xem còn lại bao nhiêu chữ số. Nếu đếm được 0 thì in EMPTY. (Số 0 cũng có thể là một đáp án đúng!)',
           'Hãy làm việc với <code>rest = abs(n)</code>, tức là số đã bỏ dấu trừ. Nếu <var>n</var> âm thì cuối cùng in <code>-result</code>.',
           ('<code>while True:</code> chạy cho đến khi gặp <code>break</code>. Nhờ vậy vòng lặp xem ít nhất một chữ số, kể cả khi <var>n</var> bằng 0.',)],
    notes=['số 0 ở đầu rơi đi', 'chỉ còn lại các số 0', 'không thiếu gì cả', 'một số 0 không được in', 'số 0 vẫn là số 0', 'một chữ số, đúng phím hỏng', 'không còn số 0 nào', 'một số dài',
           'một số âm', 'chỉ còn lại dấu trừ', 'số âm, và chỉ còn các số 0', 'dấu trừ vẫn còn', 'số âm, không thiếu gì'])
def _(n, d):
    s = str(n).replace(str(d), '')
    if s == str(n):
        return n, f'{n} không có chữ số {d} nào, nên không thiếu gì cả.'
    if s in ('', '-'):
        return 'EMPTY', f'Mọi chữ số của {n} đều là {d}, nên không còn gì: EMPTY.' if abs(n) > 9 else f'Chữ số duy nhất của {n} chính là {d}, nên không còn gì: EMPTY.'
    return int(s), f'{n} bỏ mọi chữ số {d} còn {s}' + (f', tức là số {int(s)}.' if str(int(s)) != s else '.')


@vi('g12', 'Còn một chữ số', 'vòng lặp trong vòng lặp',
    story='Bác Moe có một trò hay: bác cộng các chữ số của một số, rồi cộng các chữ số của kết quả, và cứ thế, cho đến khi chỉ còn một chữ số.',
    task='Đọc <var>n</var>. Cộng các chữ số của nó, rồi làm như vậy với mỗi kết quả, cho đến khi số chỉ còn một chữ số. In ra số lượt cần làm và chữ số cuối cùng. (Nếu có dấu trừ thì bỏ nó đi ngay từ đầu.)',
    inp='Một số nguyên <var>n</var>.', out='Hai số nguyên: số lượt và chữ số còn lại.', lim='−10¹⁸ ≤ n ≤ 10¹⁸',
    hints=['Từ 9875 ta có 9875 → 29 → 11 → 2. Đó là 3 lượt, và còn lại 2. Với −9875 cũng vậy: <code>n = abs(n)</code> bỏ dấu trừ đi.',
           'Vòng lặp ngoài chạy chừng nào số còn hơn một chữ số: <code>while n &gt; 9:</code>. Vòng lặp trong cộng các chữ số, như trong màn Thu hoạch chữ số.',
           ('Sau vòng lặp trong, tổng trở thành số mới.',)],
    notes=['không có gì để cộng', 'một lượt', 'hai lượt', 'ba lượt', 'một số 1 và nhiều số 0', 'đủ mọi chữ số', 'mười tám số 9', 'một số âm',
           'một chữ số và dấu trừ', 'số âm, một lượt'])
def _(n):
    xs = [abs(n)]
    m = 'Bỏ dấu trừ đi: ' if n < 0 else ''
    while xs[-1] > 9:
        xs.append(sum(digits(xs[-1])))
    if xs[0] < 10:
        return (0, xs[0]), f'{m}{xs[0]} đã chỉ có một chữ số, nên không cần lượt nào.'
    return (len(xs) - 1, xs[-1]), f'{m}{" → ".join(map(str, xs))}: {len(xs) - 1} lượt, và còn lại {xs[-1]}.'


@vi('g13', 'Đổi chỗ hai đầu', 'tìm chữ số đầu tiên',
    story='Trên cửa cối xay treo một tấm bảng dài có ghi một số. Hai chú rô-bốt nhỏ đứng ở hai đầu, chỗ chữ số đầu tiên và chữ số cuối cùng. Bây giờ hai chú đổi chỗ cho nhau!',
    task='Đọc <var>n</var>. Đổi chỗ chữ số đầu tiên và chữ số cuối cùng, rồi in ra số mới. Các số 0 ở đầu rơi đi: 120 thành 021, tức là 21. '
         'Dấu trừ vẫn đứng ở đầu: −120 thành −21.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='−10¹⁸ ≤ n ≤ 10¹⁸',
    hints=['Chữ số cuối cùng là <code>n % 10</code>. Để có chữ số đầu tiên, bạn cần giá trị của hàng: với 12345 nó là 10000, và <code>12345 // 10000</code> là 1.',
           'Bắt đầu với <code>place = 1</code>, và nhân nó với 10 chừng nào <code>n // place</code> còn hơn một chữ số.',
           'Hãy làm tất cả với <code>m = abs(n)</code>, tức là số đã bỏ dấu trừ. Nếu <var>n</var> âm thì cuối cùng đặt dấu trừ trở lại.',
           ('Bớt cả hai chữ số khỏi <var>m</var>, rồi đặt chúng vào chỗ mới.',)],
    notes=['chữ số đầu cũng là chữ số cuối', 'hai chữ số, một là số 0', 'hai chữ số', 'sau số 1 toàn số 0', 'các số 0 ở giữa', 'hai chữ số giống nhau', 'một tấm bảng rất dài',
           'không có gì để đổi', 'dấu trừ vẫn đứng ở đầu', 'số âm, và số 0 rơi đi', 'một chữ số và dấu trừ', 'số âm có hai chữ số'])
def _(n):
    s = str(abs(n))
    if len(s) == 1:
        return n, f'Chỉ có một chữ số, vừa là đầu vừa là cuối. {n} vẫn là {n}.'
    t = ('-' if n < 0 else '') + s[-1] + s[1:-1] + s[0]
    return int(t), f'Chữ số đầu là {s[0]}, chữ số cuối là {s[-1]}. Đổi chỗ xong ta được {t}' + (f', tức là {int(t)}.' if s[-1] == '0' else '.')
