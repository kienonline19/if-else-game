# Tiếng Việt cho Thế giới 7, Thung Lũng Cối Xay Gió (màn g14-g26). Xem vi() trong core.py.
from core import vi, plus, seq, chain
from p_g import digits


@vi('g14', 'Mật mã đèn lồng', 'số nhị phân',
    story='Ban đêm, cối xay gửi các con số xuống thung lũng bằng một dãy đèn lồng. Đèn sáng nghĩa là 1, đèn tắt nghĩa là 0.',
    task='Từ phải sang trái, các đèn lồng có giá trị 1, 2, 4, 8, 16 và cứ thế. Những đèn đang sáng cộng lại thành con số. Đọc <var>n</var>, rồi in nó thành một dãy các chữ số 1 và 0: '
         'đó là <b>số nhị phân</b> của nó. Dãy đèn bắt đầu bằng một đèn sáng. Chỉ riêng số 0 là một đèn tắt duy nhất. '
         'Số âm có thêm dấu trừ ở đầu: −5 là −101.',
    inp='Một số nguyên <var>n</var>.', out='Số nhị phân.', lim='−10¹⁸ ≤ n ≤ 10¹⁸',
    hints=['5 = 4 + 1, nên dãy đèn hiện 101. Đèn cuối cùng chỉ sáng khi số đó lẻ: chính là <code>n % 2</code>.',
           'Sau đó <code>n // 2</code> bỏ đèn cuối cùng này đi. Lặp lại cả hai việc cho đến khi số đó bằng 0.',
           'Số âm sẽ không bao giờ về 0, vì <code>-1 // 2</code> lại bằng -1. Vậy hãy làm việc với <code>rest = abs(n)</code>, rồi cuối cùng đặt dấu trừ vào đầu.',
           ('Các chữ số xuất hiện từ phải sang trái, nên hãy đặt mỗi chữ số mới vào <b>phía trước</b> chuỗi.',)],
    notes=['một đèn tắt', 'một đèn sáng', 'hai đèn', 'tám đèn sáng', 'chỉ đèn đầu tiên sáng', 'một triệu', 'sáu mươi đèn', 'một số âm', 'trừ một',
           'số âm, chỉ đèn đầu tiên sáng', 'số nhỏ nhất'])
def _(n):
    if n == 0:
        return '0', 'Không có đèn nào sáng, nên một đèn tắt thể hiện số 0.'
    m = abs(n)
    on = [1 << i for i in range(m.bit_length() - 1, -1, -1) if m >> i & 1]
    end = ' Dấu trừ đứng ở đầu.' if n < 0 else ''
    if len(on) == 1:
        return bin(n).replace('0b', ''), f'{m} đúng bằng giá trị của một chiếc đèn, nên chỉ có đèn đầu tiên sáng.{end}'
    return bin(n).replace('0b', ''), f'{m} = {plus(on)}. Những đèn này sáng, còn tất cả các đèn khác đều tắt.{end}'


@vi('g15', 'Đọc dãy đèn', 'từ nhị phân sang thập phân',
    story='Có tin nhắn từ thung lũng bên cạnh! Một dãy đèn lồng dài chiếu sáng trong đêm. Đó là số nào?',
    task='Đọc một dãy đèn, viết bằng các chữ số 1 (sáng) và 0 (tắt). Từ phải sang trái chúng có giá trị 1, 2, 4, 8, 16 và cứ thế. In ra con số mà dãy đèn thể hiện: tổng của tất cả các đèn đang sáng. '
         'Nếu phía trước có dấu trừ thì đó là số âm: −101 là −5.',
    inp='Một số chỉ gồm các chữ số 0 và 1, có thể có dấu trừ.', out='Một số nguyên.', lim='1 đến 60 chữ số',
    hints=['Ở đây <code>n % 10</code> vẫn là chữ số cuối cùng: 1 hoặc 0. Còn <code>n // 10</code> thì bỏ nó đi.',
           'Hãy đọc dãy đèn khi đã bỏ dấu trừ: <code>rest = abs(n)</code>. Nếu <var>n</var> âm thì cuối cùng đổi tổng thành số âm.',
           ('Mỗi chiếc đèn tiếp theo có giá trị gấp đôi chiếc trước.',)],
    notes=['tất cả đều tắt', 'một đèn sáng', 'không phải mười, mà là hai', 'tám đèn sáng', 'đèn sáng, đèn tắt', 'nhiều hơn 32 bit chứa được', 'sáu mươi đèn sáng',
           'có dấu trừ ở đầu', 'trừ một', 'không phải trừ mười, mà là trừ hai', 'số âm, tám đèn sáng'])
def _(n):
    x = int(str(n), 2)
    m = abs(x)
    on = [1 << i for i in range(m.bit_length() - 1, -1, -1) if m >> i & 1]
    if not on:
        return 0, 'Không có đèn nào sáng, nên con số là 0.'
    end = f' Thêm dấu trừ thì được {x}.' if x < 0 else ''
    if len(on) == 1:
        return x, f'Chỉ có một đèn sáng, và nó có giá trị {m}.{end}'
    return x, f'Các đèn đang sáng có giá trị {plus(on)} = {m}.{end}'


@vi('g16', 'Đoán số của tôi', 'chia đôi mãi',
    story='Bác Moe nghĩ một số từ 1 đến <var>n</var>. Bit đoán, còn bác Moe nói “lớn hơn”, “nhỏ hơn” hoặc “đúng rồi”. Bit luôn thử số ở chính giữa, nên mỗi lần chỉ còn lại một nửa các số.',
    task='Đọc <var>n</var>. Bit cần bao nhiêu lần đoán nếu lần nào cũng xui xẻo? Lần đoán cuối cùng, lần đoán đúng, cũng được tính.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='1 ≤ n ≤ 10¹⁸',
    hints=['Với 7 số, Bit thử số 4. Nếu sai thì còn 3 số. Bit lại thử số ở giữa, rồi chỉ còn 1 số. Vậy 3 lần đoán luôn luôn đủ.',
           'Với 8 số thì không có số ở chính giữa. Trường hợp tệ nhất là còn lại 4 số: chính là <code>8 // 2</code>.',
           ('Hãy đếm xem có thể chia đôi <var>n</var> bao nhiêu lần cho đến khi không còn gì.',)],
    notes=['chỉ có một số', 'hai số', 'số ở giữa trước', 'trò chơi quen thuộc', 'ngay trước khi cần thêm một lần đoán', 'thêm một số', 'một triệu', 'một khoảng khổng lồ'])
def _(n):
    xs = [n]
    while xs[-1]:
        xs.append(xs[-1] // 2)
    if n == 1:
        return 1, 'Chỉ có một số, nên lần đoán đầu tiên đã đúng.'
    return len(xs) - 1, f'Sau mỗi lần đoán, số lượng số có thể còn lại là: {chain(xs, " → ", 7)}. Vậy là {len(xs) - 1} lần đoán.'


@vi('g17', 'Khác nhau hết', 'thử số tiếp theo',
    story='Các cối xay trong thung lũng đều có số nhà, nhưng bác Moe có một quy tắc: mọi chữ số trong một số phải khác nhau. Cối xay mới nhất mang số <var>n</var>. (Bên kia sông, các số nhà là số âm.)',
    task='Đọc <var>n</var>. In ra số tiếp theo sau <var>n</var> có tất cả các chữ số khác nhau. Sau −3 là −2, và dấu trừ không phải là chữ số.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='−10⁵ ≤ n ≤ 10⁵',
    hints=['Cứ thử hết: <var>n</var> + 1, <var>n</var> + 2, … cho đến khi gặp một số hợp lệ.',
           'Kiểm tra một số thế nào? Lấy từng chữ số một, và ghi các chữ số đã gặp vào một danh sách. Nếu một chữ số đã có trong danh sách thì số đó không hợp lệ.',
           ('Cách kiểm tra ngắn hơn: một <code>set</code> chỉ giữ mỗi chữ số một lần. Nếu nó dài bằng chuỗi thì mọi chữ số đều khác nhau.',)],
    notes=['một chữ số thì luôn khác nhau', 'số đầu tiên có hai chữ số', 'số 11 có hai chữ số giống nhau', 'số cuối cùng có ba chữ số', 'phải chờ khá lâu', 'hai chữ số giống nhau ở cuối',
           'lần tìm lâu nhất', 'số lớn nhất', 'số −11 có hai chữ số giống nhau', 'từ số âm đến số 0', 'sau số 0', 'số âm, từ ba chữ số xuống hai',
           'số nhỏ nhất'])
def _(n):
    x = n + 1
    while len(set(str(x))) < len(str(x)):
        x += 1
    if x == n + 1:
        return x, f'{x} đứng ngay sau {n}, và ' + ('nó chỉ có một chữ số.' if abs(x) < 10 else 'tất cả các chữ số của nó đều khác nhau.')
    return x, (f'{n + 1} có một chữ số xuất hiện hai lần.' if x == n + 2 else f'Mọi số từ {n + 1} đến {x - 1} đều có chữ số xuất hiện hơn một lần.') + f' {x} là số đầu tiên có các chữ số khác nhau.'


@vi('g18', 'Một, hai, hai', 'nhảy từng nhóm',
    story='Gió chơi một bài hát bằng những cánh quạt của cối xay: 1, 2, 2, 3, 3, 3, 4, 4, 4, 4, … Mỗi số <var>k</var> xuất hiện <var>k</var> lần, và bài hát không bao giờ kết thúc.',
    task='Đọc <var>n</var>. In ra số đứng ở vị trí <var>n</var> của bài hát.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='1 ≤ n ≤ 10¹⁰',
    hints=['Bạn có thể viết bài hát ra cho đến vị trí <var>n</var>. Nhưng mười tỉ số thì lâu quá!',
           'Hãy nghĩ theo nhóm: một số 1, hai số 2, ba số 3, … Nếu <var>n</var> không nằm trong nhóm đầu tiên, bỏ nhóm này đi và xét nhóm tiếp theo.',
           ('Viết bằng code:',)],
    notes=['số đầu tiên', 'số 2 đầu tiên', 'số 2 cuối cùng', 'số 3 cuối cùng', 'số 10 cuối cùng', 'số 11 đầu tiên', 'một triệu', 'mười tỉ'])
def _(n):
    k, m = 1, n
    while m > k:
        m -= k
        k += 1
    if n == 1:
        return 1, 'Bài hát bắt đầu bằng số 1.'
    return k, f'Các số từ 1 đến {k - 1} chiếm {k * (k - 1) // 2} vị trí đầu tiên. Sau đó số {k} xuất hiện {k} lần, đến vị trí {k * (k + 1) // 2}. Vậy số ở vị trí {n} là {k}.' if k != 2 else \
        f'Số 1 chiếm vị trí đầu tiên. Sau đó số 2 xuất hiện hai lần, ở vị trí 2 và 3. Vậy số ở vị trí {n} là 2.'


@vi('g19', 'Vòng tròn kẹo ngọt', 'quay vòng',
    story='Hôm nay là sinh nhật bác Moe! Các bạn nhỏ trong thung lũng đứng thành vòng tròn, và bác Moe chia hết số kẹo của mình.',
    task='Bạn thứ nhất được 1 cái kẹo, bạn thứ hai được 2, bạn thứ ba được 3, và cứ thế. Sau bạn cuối cùng, bác Moe lại tiếp tục với bạn thứ nhất: phần quà sau luôn nhiều hơn phần quà trước 1 cái. '
         'Nếu không còn đủ kẹo, bạn tiếp theo nhận hết số còn lại. Đọc số kẹo <var>n</var> và số bạn nhỏ <var>k</var>. In ra cuối cùng mỗi bạn có bao nhiêu cái kẹo.',
    inp='Hai dòng: <var>n</var>, rồi đến <var>k</var>.', out='<var>k</var> số nguyên, theo thứ tự các bạn.', lim='0 ≤ n ≤ 10⁹, 1 ≤ k ≤ 10',
    hints=['Một danh sách giữ số kẹo của từng bạn: <code>got = [0] * k</code>. Các bạn có vị trí từ 0 đến <var>k</var> − 1.',
           'Sau vị trí <var>k</var> − 1 lại đến vị trí 0. Phép chia lấy dư <code>% k</code> tự làm điều đó: với 3 bạn, các phần quà 0, 1, 2, 3, 4 đến các vị trí 0, 1, 2, 0, 1.',
           ('Một phần quà không bao giờ nhiều hơn số kẹo còn lại.',)],
    notes=['một cái kẹo, một bạn', 'chỉ một bạn may mắn', 'một bạn được tất cả', 'chia vừa hết', 'vài vòng', 'đúng một vòng', 'một tỉ cái kẹo',
           'không có cái kẹo nào'])
def _(n, k):
    got, i, m, gifts = [0] * k, 0, n, []
    while m > 0:
        x = min(i + 1, m)
        got[i % k] += x
        gifts.append(x)
        m -= x
        i += 1
    if n == 0:
        return got, 'Không có cái kẹo nào, nên bạn nào cũng được 0 cái.'
    if k == 1:
        return got, f'Chỉ có một bạn, nên bạn ấy được {"cái kẹo duy nhất" if n == 1 else f"cả {n} cái kẹo"}.'
    rest = gifts[-1] < len(gifts)
    text = f'Các phần quà là {seq(gifts)}' + (' (phần cuối chỉ là số còn lại)' if rest else '') if len(gifts) > 1 else 'Chỉ có một phần quà, gồm 1 cái kẹo'
    if len(gifts) < k:
        return got, f'{text}. Thế là hết kẹo, và các bạn còn lại không được gì.'
    if len(gifts) == k:
        return got, f'{text}. Mỗi bạn được một phần.'
    return got, f'{text}. Bạn 1 nhận các phần quà số 1, {k + 1}{f", {2 * k + 1}" if len(gifts) > 2 * k else ""}{" và cứ thế" if len(gifts) > 3 * k else ""}: {got[0]} cái kẹo.'


@vi('g20', 'Số hạnh phúc', 'đi vòng tròn',
    story='Có những số làm chiếc cối xay già cười vui, có những số lại làm nó kêu cọt kẹt. Bác Moe gọi chúng là số hạnh phúc và số buồn.',
    task='Lấy một số, bình phương từng chữ số của nó rồi cộng lại: từ 19 ta được 1 + 81 = 82. Làm như vậy với kết quả, hết lần này đến lần khác. Nếu đến được 1 thì số đó hạnh phúc. '
         'Tất cả các số khác chạy vòng tròn mãi mãi: chúng là số buồn. Đọc <var>n</var>. In <b>HAPPY</b> (hạnh phúc) hoặc <b>SAD</b> (buồn). '
         '(Dấu trừ không phải là chữ số, nên −19 cũng hạnh phúc như 19.)',
    inp='Một số nguyên <var>n</var>.', out='HAPPY hoặc SAD.', lim='−10¹⁸ ≤ n ≤ 10¹⁸',
    hints=['19 → 82 → 68 → 100 → 1 là hạnh phúc. 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4 là buồn: từ đây mọi thứ lặp lại như cũ.',
           'Vậy hãy dừng nếu số đó là 1, hoặc nếu bạn đã gặp nó rồi. Cất tất cả các số đã gặp vào một danh sách. Hãy bắt đầu với <code>n = abs(n)</code> để bỏ dấu trừ.',
           ('Vòng lặp trong cộng bình phương của các chữ số.',)],
    notes=['hạnh phúc ngay từ đầu', 'một chữ số cũng có thể hạnh phúc', 'lát sau mới vào vòng tròn', 'một bước là đến 1', 'nằm sẵn trong vòng tròn', 'các chữ số khác nhau, mà vẫn hạnh phúc', 'mười tám số 9',
           'số lớn nhất', 'số 0 vẫn là số 0', 'số âm mà hạnh phúc', 'số âm và buồn', 'trừ một'])
def _(n):
    xs = [abs(n)]
    m = 'Bỏ dấu trừ đi: ' if n < 0 else ''
    while xs[-1] != 1 and xs[-1] not in xs[:-1]:
        xs.append(sum(d * d for d in digits(xs[-1])))
    if xs[0] == 1:
        return 'HAPPY', f'{m}số 1 hạnh phúc ngay từ đầu.' if m else 'Số 1 hạnh phúc ngay từ đầu.'
    way = m + (' → '.join(map(str, xs)) if len(xs) < 11 else chain(xs, ' → ', 6))
    if xs[-1] == 1:
        return 'HAPPY', f'{way}. Nó đến được 1, nên {n} là số hạnh phúc.'
    return 'SAD', f'{way}. Số {xs[-1]} đã xuất hiện trước đó, nên nó chạy vòng tròn và không bao giờ đến được 1.'


@vi('g21', 'Hai phía như nhau', 'while có giới hạn',
    story='Hồ nước bên cối xay có trò chơi mới: cộng một số với hình phản chiếu của nó, rồi lại làm thế với kết quả. Sớm muộn gì bạn cũng được một số đọc từ hai phía đều như nhau. Có đúng thế không?',
    task='Đọc <var>n</var>. Chừng nào số đó đọc từ hai phía còn khác nhau, cộng thêm số phản chiếu của nó. In ra số bước và số cuối cùng. '
         'Nếu sau 30 bước mà hai phía vẫn khác nhau, in <b>NEVER</b>.',
    inp='Một số nguyên <var>n</var>.', out='Hai số nguyên, hoặc NEVER.', lim='0 ≤ n ≤ 10⁶',
    hints=['59 + 95 = 154, 154 + 451 = 605, 605 + 506 = 1111. Đó là 3 bước, và 1111 đọc từ hai phía đều như nhau.',
           'Bạn có thể tạo số phản chiếu như trong màn Soi gương. Với chuỗi thì ngắn hơn: <code>str(n)[::-1]</code> là số viết ngược lại.',
           ('Vòng lặp có hai lý do để dừng.',)],
    notes=['một chữ số', 'số 0 ở đầu rơi đi', 'một bước', 'ba bước', 'con đường dài đến bất ngờ', 'không ai biết bao giờ mới kết thúc', 'hai mươi ba bước', 'một triệu',
           'số 0 cũng như nhau'])
def _(n):
    xs = [n]
    while str(xs[-1]) != str(xs[-1])[::-1] and len(xs) < 31:
        xs.append(xs[-1] + int(str(xs[-1])[::-1]))
    s, e = len(xs) - 1, xs[-1]
    if str(e) != str(e)[::-1]:
        return 'NEVER', f'{chain(xs, " → ", 5)}. Ngay cả sau 30 bước, đọc từ hai phía vẫn khác nhau.'
    if s == 0:
        return (0, n), f'{n} đọc từ hai phía đã như nhau, nên không cần bước nào.'
    return (s, e), f'{chain(xs, " → ", 5)}: {s} bước, và {e} đọc từ hai phía đều như nhau.'


@vi('g22', 'Con số may mắn', 'chọn thật khéo',
    story='Cối xay mới cần một con số. Bác Moe có một mong muốn: các chữ số phải có tổng bằng số may mắn <var>s</var> của bác. Mà tấm biển lại nhỏ, nên bác muốn số nhỏ nhất làm được điều đó.',
    task='Đọc <var>s</var>. In ra số nguyên dương nhỏ nhất có tổng các chữ số bằng <var>s</var>.',
    inp='Một số nguyên <var>s</var>.', out='Một số nguyên. Nó có thể rất dài!', lim='1 ≤ s ≤ 1000',
    hints=['Số càng ít chữ số thì càng nhỏ. Vậy mỗi chữ số phải lớn hết mức: hãy dùng càng nhiều số 9 càng tốt.',
           'Với 20 ta có 9 + 9, và còn lại 2. Đặt chữ số 2 ở đâu để số nhỏ nhất? Ở đầu: 299.',
           ('Dùng chuỗi để tạo một số như vậy thì rất tiện.',)],
    notes=['một chữ số', 'cần hai chữ số', 'hai số 9', 'cần ba chữ số', 'toàn số 9', 'mười hai chữ số', 'một số rất dài'])
def _(s):
    k = (s - 1) // 9
    f = s - 9 * k
    if k == 0:
        return s, f'Một chữ số là đủ: {s}.'
    x = str(f) + '9' * k
    if f == 9:
        return x, f'{s} = {k + 1} × 9, nên {k + 1} chữ số 9 là vừa. Ít chữ số hơn thì không đủ.'
    return x, f'{s} = {f} + {" + ".join("9" * k) if k < 4 else f"{k} × 9"}. Ít chữ số hơn thì không đủ, và chữ số nhỏ nhất đứng ở đầu: ' + (f'{x}.' if k < 4 else f'một số {f}, rồi đến {k} số 9.')


@vi('g23', 'Số 6174 kỳ diệu', 'lặp lại cho đến khi tới nơi',
    story='Bác Moe biết một trò ảo thuật với bốn chữ số. Số nào cũng làm được, miễn là các chữ số không giống nhau hết.',
    task='Sắp xếp bốn chữ số từ lớn đến nhỏ, rồi từ nhỏ đến lớn, và lấy số lớn trừ số nhỏ. Lặp lại với kết quả. Sớm muộn gì bạn cũng được <b>6174</b>! '
         'Đọc <var>n</var>. In ra số bước cần làm. Nếu kết quả có ít hơn bốn chữ số, viết thêm số 0 ở đầu: 999 được coi là 0999.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='1000 ≤ n ≤ 9999, và các chữ số không giống nhau hết',
    hints=['Từ 3524 ta có 5432 − 2345 = 3087, rồi 8730 − 0378 = 8352, rồi 8532 − 2358 = 6174. Đó là 3 bước.',
           '<code>str(n).zfill(4)</code> thêm các số 0 cho đủ: 999 thành <code>"0999"</code>. <code>sorted(...)</code> tạo một danh sách các chữ số đã sắp xếp.',
           ('<code>"".join(list)</code> ghép các chữ số lại với nhau.',)],
    notes=['số nhỏ nhất', 'số lớn nhất', 'một bước', 'ba chữ số giống nhau', 'bảy bước, không bao giờ cần nhiều hơn', 'cùng các chữ số với 6174'])
def _(n):
    way = []
    while n != 6174:
        u = ''.join(sorted(str(n).zfill(4)))
        way.append(f'{u[::-1]} − {u} = {str(int(u[::-1]) - int(u)).zfill(4)}')
        n = int(u[::-1]) - int(u)
    if not way:
        return 0, 'Nó đã là 6174, nên không cần bước nào.'
    return len(way), f'{", ".join(way)}: {len(way)} bước.'


@vi('g24', 'Đánh số trang', 'tính theo nhóm thay vì từng bước',
    story='Cối xay có một cuốn sổ lưu bút rất dày, và bác Moe viết số lên từng trang: 1, 2, 3, … Bút của bác vừa đủ mực. Hay là không đủ nhỉ?',
    task='Cuốn sổ có các trang từ 1 đến <var>n</var>. Đọc <var>n</var>. In ra tổng số chữ số mà bác Moe phải viết.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='0 ≤ n ≤ 10⁹',
    hints=['Với 12 trang: các trang 1 đến 9 cần 1 chữ số mỗi trang, các trang 10, 11 và 12 cần 2 chữ số mỗi trang. Vậy là 9 + 6 = 15.',
           'Đi từng trang thì quá chậm với một tỉ trang. Nhưng các trang từ 10 đến 99 đều như nhau: 90 trang có 2 chữ số. Nhóm tiếp theo là từ 100 đến 999.',
           ('Mỗi nhóm bắt đầu ở số gấp 10 lần số bắt đầu của nhóm trước. Nhóm cuối cùng kết thúc ở <var>n</var>.',)],
    notes=['chỉ một trang', 'trang cuối cùng có một chữ số', 'trang đầu tiên có hai chữ số', 'ngay trước khi có ba chữ số', 'lần đầu có ba chữ số', 'mỗi ngày trong năm một trang', 'một tỉ trang',
           'không có trang nào'])
def _(n):
    parts, s, d = [], 1, 1
    while s <= n:
        parts.append((min(n, s * 10 - 1) - s + 1, d))
        s *= 10
        d += 1
    t = sum(c * d for c, d in parts)
    if n == 0:
        return 0, 'Cuốn sổ không có trang nào thì không phải viết chữ số nào: 0.'
    if len(parts) == 1:
        return t, f'Cả {n} trang đều có một chữ số, nên có {n} chữ số.' if n > 1 else 'Chỉ có một trang với một chữ số.'
    show = [f'{c} × {d}' for c, d in parts]
    return t, f'{" + ".join(show[:4])}{f" + … + {show[-1]}" if len(show) > 5 else "".join(" + " + x for x in show[4:])} = {t}. Số thứ nhất là số trang, số thứ hai là số chữ số trên mỗi trang đó.'


@vi('g25', 'Thừa một chữ số', 'thử mọi vị trí',
    story='Bác thợ sơn viết số cho cối xay thừa mất một chữ số, nên nó không vừa cánh cửa. “Vậy thì bỏ đi một chữ số,” bác Moe nói, “nhưng con số phải còn lớn hết mức có thể!”',
    task='Đọc <var>n</var>. Bỏ đi đúng một chữ số sao cho số còn lại lớn nhất có thể. Thứ tự các chữ số khác giữ nguyên. In ra số đó. '
         'Dấu trừ phải giữ lại, và khi đó số gần 0 nhất là số lớn nhất: −152 thành −12.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='10 ≤ n ≤ 10¹⁸ hoặc −10¹⁸ ≤ n ≤ −10',
    hints=['Thử từng chữ số: bỏ nó đi, xem số còn lại, và nhớ số lớn nhất.',
           'Tính bằng số: <code>n // 100</code> cắt bỏ hai chữ số cuối, còn <code>n % 10</code> là chữ số cuối cùng. Vậy <code>n // 100 * 10 + n % 10</code> là <var>n</var> khi bỏ chữ số áp chót.',
           'Hãy làm việc với <code>m = abs(n)</code>. Nếu <var>n</var> âm, hãy trả dấu trừ cho mỗi số còn lại <b>trước khi</b> so sánh. Và đừng bắt đầu với <code>best = 0</code>: số âm sẽ không bao giờ thắng. <code>None</code> nghĩa là “chưa có gì”.',
           ('Nói chung, <code>place</code> là 1, 10, 100, … ứng với chữ số bị bỏ.',)],
    notes=['hai chữ số', 'phải bỏ chữ số đầu tiên', 'không phải lúc nào cũng bỏ chữ số nhỏ nhất', 'các số 0 ở giữa', 'mọi chữ số giống nhau', 'phải bỏ chữ số cuối cùng', 'một số rất dài', 'số lớn nhất',
           'số âm: gần 0 nhất', 'chỉ còn lại số 0', 'số âm, từ lớn đến nhỏ', 'số âm, từ nhỏ đến lớn', 'số âm, mọi chữ số giống nhau', 'số nhỏ nhất'])
def _(n):
    s = str(abs(n))
    xs = [int(s[:i] + s[i + 1:]) * (-1 if n < 0 else 1) for i in range(len(s))]
    b = max(xs)
    if len(set(xs)) == 1:
        return b, f'Bỏ chữ số nào cũng vậy: luôn còn lại {b}.'
    i = xs.index(b)
    name = 'đầu tiên' if i == 0 else 'cuối cùng' if i == len(s) - 1 else f'thứ {i + 1}'
    return b, f'Bỏ chữ số {name}, số {s[i]}, thì còn lại {b}. Bỏ chữ số khác không được số nào lớn hơn.' if len(s) > 2 else f'Bỏ số {s[i]} thì còn lại {b}. Bỏ chữ số kia thì chỉ còn {min(xs)}.'


@vi('g26', 'Dải ruy băng vô tận', 'trùm · số nào, chữ số nào?',
    story='Màn trùm! Gió quấn một dải ruy băng vô tận quanh chiếc cối xay lớn nhất. Trên đó viết tất cả các số, liền nhau không có khoảng trống: 123456789101112131415…',
    task='Đọc <var>n</var>. In ra chữ số ở vị trí <var>n</var> của dải ruy băng. Các vị trí được đếm từ 1.',
    inp='Một số nguyên <var>n</var>.', out='Một chữ số.', lim='1 ≤ n ≤ 10¹⁸',
    hints=['Vị trí 11 là số 0: các số 1 đến 9 chiếm 9 vị trí, rồi số 10 chiếm vị trí 10 và 11.',
           'Bạn không thể viết cả dải ruy băng, nhưng có thể nhảy qua từng nhóm, như trong màn Đánh số trang: 9 số có 1 chữ số, 90 số có 2 chữ số, 900 số có 3 chữ số, …',
           'Sau các bước nhảy, bạn biết các số ở vị trí của mình có <var>d</var> chữ số. Hãy đếm từ 0: trước vị trí của bạn có <code>n - 1</code> vị trí. '
           '<code>(n - 1) // d</code> cho biết đó là số nào, còn <code>(n - 1) % d</code> là chữ số nào của nó.',
           ('Các bước nhảy viết bằng code:',)],
    notes=['chữ số đầu tiên', 'số cuối cùng có một chữ số', 'chữ số đầu của số 10', 'cuối số 99', 'đầu số 100', 'cuối số 100', 'chữ số thứ một nghìn', 'một tỉ', 'dải ruy băng dài nhất'])
def _(n):
    m, d, s = n, 1, 1
    while m > 9 * s * d:
        m -= 9 * s * d
        d += 1
        s *= 10
    x = s + (m - 1) // d
    i = (m - 1) % d
    if d == 1:
        return n, f'Chín vị trí đầu tiên là các số 1 đến 9, nên vị trí {n} là số {n}.'
    where = 'đầu tiên' if i == 0 else 'cuối cùng' if i == d - 1 else f'thứ {i + 1}'
    return str(x)[i], f'Các số có ít hơn {d} chữ số chiếm {n - m} vị trí. Vị trí {n} thuộc về số {x}: đó là chữ số {where} của nó, số {str(x)[i]}.'
