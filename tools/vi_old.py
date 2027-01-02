# Tiếng Việt cho 30 màn gốc (khóa '1' đến '30'). Bản tiếng Anh của chúng nằm trong src/levels.js.
from fractions import Fraction
from math import isqrt
from core import vi, par, upto, DAYS, DAYS_VI


@vi('1', 'Nhận diện dấu', 'if · elif · else',
    story='Robot Bit canh gác cổng đồng cỏ. Mỗi con số đi vào đều cần được dán nhãn.',
    task='Đọc một số nguyên <var>n</var>. In ra <b>POSITIVE</b> nếu <var>n</var> lớn hơn 0, <b>NEGATIVE</b> nếu nó nhỏ hơn 0, '
         'và <b>ZERO</b> nếu nó đúng bằng 0.',
    inp='Một dòng chứa số nguyên <var>n</var>.', out='Một từ: POSITIVE, NEGATIVE hoặc ZERO.', lim='−10⁹ ≤ n ≤ 10⁹',
    hints=['Bạn cần ba nhánh: <code>if</code>, <code>elif</code> và <code>else</code>.',
           'Nhánh <code>else</code> bắt mọi trường hợp còn lại. Ở đây đó chỉ có thể là 0.',
           ('Hình dạng đầy đủ của một chuỗi if / elif / else:',)],
    code=['# thêm một elif cho số âm', '# và một else cho số 0'],
    notes=['số 0', 'số dương nhỏ nhất', 'trừ một', 'số lớn nhất', 'số nhỏ nhất', 'một số bình thường'])
def _(n):
    if n > 0:
        return 'POSITIVE', f'{n} lớn hơn 0: POSITIVE.'
    if n < 0:
        return 'NEGATIVE', f'{n} nhỏ hơn 0: NEGATIVE.'
    return 'ZERO', 'Số này đúng bằng 0. Nó không lớn hơn cũng không nhỏ hơn 0: ZERO.'


@vi('2', 'Ốc sên số chẵn', 'số dư %',
    story='Chú ốc sên Steven chỉ bước lên những hòn đá mang số chẵn. Hãy giúp chú kiểm tra từng hòn đá.',
    task='Đọc một số nguyên <var>n</var>. In ra <b>EVEN</b> nếu <var>n</var> chia hết cho 2, nếu không thì in <b>ODD</b>.',
    inp='Một số nguyên <var>n</var>.', out='EVEN hoặc ODD.', lim='−10¹⁸ ≤ n ≤ 10¹⁸',
    hints=['<code>n % 2</code> là số dư khi chia <var>n</var> cho 2.',
           'Số 0 có phải số chẵn không? Có! <code>0 % 2</code> bằng 0.',
           ('So sánh số dư với 0:',)],
    code=['# n % 2 là số dư sau khi chia cho 2'],
    notes=['số 0 là số chẵn', 'số lẻ âm', 'số chẵn âm', 'số chẵn khổng lồ', 'số lẻ khổng lồ', 'một', 'trừ một'])
def _(n):
    if n % 2 == 0:
        return 'EVEN', f'{n} % 2 = 0, nên {n} chia hết cho 2, không dư gì: EVEN.' + (' Số 0 được tính là số chẵn!' if n == 0 else '')
    return 'ODD', f'{n} % 2 = 1, nên chia {n} cho 2 còn dư 1: ODD.'


@vi('3', 'Cánh cửa chia hết', 'số dư %',
    story='Cánh cửa này chỉ mở nếu số thứ nhất có thể chia thành các nhóm bằng nhau, mỗi nhóm bằng số thứ hai.',
    task='Đọc hai số nguyên <var>a</var> và <var>b</var>. In ra <b>YES</b> nếu <var>a</var> chia hết cho <var>b</var> (số dư bằng 0), '
         'nếu không thì in <b>NO</b>.',
    inp='Hai dòng: <var>a</var>, rồi đến <var>b</var>.', out='YES hoặc NO.', lim='−10⁹ ≤ a, b ≤ 10⁹ và b ≠ 0',
    hints=['<var>a</var> chia hết cho <var>b</var> khi <code>a % b == 0</code>.',
           'Chú ý thứ tự: <var>a</var> chia cho <var>b</var>, không phải ngược lại. Và 0 chia hết cho mọi số.',
           ('Một <code>if</code> và một <code>else</code> là đủ:',)],
    code=['# YES nếu a chia hết cho b'],
    notes=['0 chia cho một số', 'a nhỏ hơn b', 'số chia âm', 'số âm', 'cả hai đều âm', 'hai số bằng nhau', 'chia cho 1', 'những số khổng lồ',
           'suýt nữa', 'số lẻ âm', 'số nhỏ chia cho số lớn'])
def _(a, b):
    if a % b == 0:
        return 'YES', f'{a} % {par(b)} = 0, vì {a} = {par(b)} × {par(a // b)}: YES.'
    return 'NO', f'{a} % {par(b)} = {a % b}, khác 0, nên {a} không chia hết cho {b}: NO.'


@vi('4', 'Robot chấm điểm', 'chuỗi elif',
    story='Robot của trường biến điểm kiểm tra thành xếp loại, nhưng chương trình của nó vừa rơi xuống vũng nước.',
    task='Đọc điểm <var>s</var>. In ra <b>A</b> nếu s ≥ 90, <b>B</b> nếu s ≥ 80, <b>C</b> nếu s ≥ 65, <b>D</b> nếu s ≥ 50, còn lại in <b>F</b>. '
         'Trả lời sai bị trừ điểm, nên điểm có thể nhỏ hơn 0.',
    inp='Một số nguyên <var>s</var>.', out='Một chữ cái in hoa.', lim='−100 ≤ s ≤ 100',
    hints=['Kiểm tra loại tốt nhất trước. Khi một <code>if</code> đúng, mọi <code>elif</code> bên dưới nó đều bị bỏ qua.',
           'Đúng 90 là loại A. Dùng <code>&gt;=</code> (lớn hơn hoặc bằng), không phải <code>&gt;</code>.',
           ('Bắt đầu với loại tốt nhất rồi đi dần xuống:',)],
    notes=['điểm tuyệt đối', 'đúng 90', 'ngay dưới 90', 'đúng 80', 'ngay dưới 80', 'đúng 65', 'ngay dưới 65', 'đúng 50', 'ngay dưới 50',
           'điểm 0', 'điểm âm', '95 điểm dưới 0'])
def _(s):
    for g, lo, hi in (('A', 90, None), ('B', 80, 90), ('C', 65, 80), ('D', 50, 65)):
        if s >= lo:
            return g, f'{s} ít nhất là {lo}' + (f' nhưng nhỏ hơn {hi}' if hi else '') + f', nên xếp loại {g}.'
    return 'F', f'{s} nhỏ hơn 50, nên xếp loại F.'


@vi('5', 'Chữ số cuối', 'số âm',
    story='Chú chim đưa thư của đồng cỏ chỉ mang được một chữ số. Hãy gửi cho nó chữ số cuối cùng của mỗi số.',
    task='Đọc một số nguyên <var>n</var> và in ra chữ số cuối cùng của nó. Với số âm, hãy dùng chữ số bạn nhìn thấy ở cuối: '
         'chữ số cuối của −123 là 3.',
    inp='Một số nguyên <var>n</var>.', out='Một chữ số từ 0 đến 9.', lim='−10¹⁸ ≤ n ≤ 10¹⁸',
    hints=['<code>n % 10</code> cho chữ số cuối của một số dương.',
           'Trong Python <code>-123 % 10</code> bằng 7, không phải 3! Hãy biến số thành số dương trước bằng <code>abs(n)</code>.',
           ('Biến số thành số dương trước, rồi lấy số dư:',)],
    notes=['số 0', 'bội số âm của 10', 'số âm có một chữ số', 'số có một chữ số', 'số khổng lồ', 'số âm lớn', 'số dương lớn',
           'số âm khổng lồ', 'tận cùng bằng 0'])
def _(n):
    d = abs(n) % 10
    if n < 0:
        return d, f'{n} kết thúc bằng chữ số {d}. (Cẩn thận: trong Python {n} % 10 bằng {n % 10}, nên hãy dùng abs() trước.)'
    return d, f'{n} % 10 = {d}, chính là chữ số cuối.'


@vi('6', 'Cổng FizzBuzz', 'màn trùm · thứ tự rất quan trọng',
    story='Cánh cổng cuối cùng của đồng cỏ nói một thứ ngôn ngữ kỳ lạ. Hãy học các từ của nó để đi qua!',
    task='Đọc một số nguyên <var>n</var>. In ra <b>FizzBuzz</b> nếu nó chia hết cho cả 3 và 5, <b>Fizz</b> nếu chỉ chia hết cho 3, '
         '<b>Buzz</b> nếu chỉ chia hết cho 5. Nếu không, in ra chính số đó.',
    inp='Một số nguyên <var>n</var>.', out='FizzBuzz, Fizz, Buzz hoặc chính số đó.', lim='−10⁹ ≤ n ≤ 10⁹',
    hints=['Thứ tự rất quan trọng! 15 cũng chia hết cho 3, nên hãy kiểm tra “cả hai” trước “chỉ 3”.',
           'Chia hết cho 3 và cho 5 nghĩa là chia hết cho 15. Số 0 chia hết cho mọi số.',
           ('Đặt phép kiểm tra “cả hai” lên trên cùng:',)],
    notes=['Buzz', 'không chia hết cho số nào', 'số 0', 'FizzBuzz âm', 'Fizz âm', 'Buzz âm', 'số âm, không chia hết cho số nào', 'một', 'ba',
           'năm', 'Buzz lớn', 'Fizz lớn', 'FizzBuzz lớn'])
def _(n):
    if n % 15 == 0:
        return 'FizzBuzz', f'{n} chia hết cho 3 và cho 5' + (' (0 chia hết cho mọi số)' if n == 0 else '') + ': FizzBuzz.'
    if n % 3 == 0:
        return 'Fizz', f'{n} chia hết cho 3 nhưng không chia hết cho 5: Fizz.'
    if n % 5 == 0:
        return 'Buzz', f'{n} chia hết cho 5 nhưng không chia hết cho 3: Buzz.'
    return n, f'{n} không chia hết cho 3, cũng không chia hết cho 5, nên in ra chính số đó.'


@vi('7', 'Ốc đảo năm nhuận', 'and · or',
    story='Lịch sa mạc thêm một ngày thưởng, ngày 29 tháng 2, vào các năm nhuận. Những năm nào được thêm ngày đó? Trước năm 1 là các năm 0, −1, −2, …',
    task='Đọc một năm <var>y</var>. In ra <b>YES</b> nếu đó là năm nhuận, nếu không thì in <b>NO</b>. Năm nhuận là năm chia hết cho 4 '
         'nhưng không chia hết cho 100 — hoặc là năm chia hết cho 400.',
    inp='Một số nguyên <var>y</var>.', out='YES hoặc NO.', lim='−10⁹ ≤ y ≤ 10⁹',
    hints=['Nối các điều kiện bằng <code>and</code> và <code>or</code>. Dấu ngoặc giúp ích: <code>(A and B) or C</code>.',
           '1900 chia hết cho 4 và cho 100 nhưng không chia hết cho 400, nên nó KHÔNG phải năm nhuận. 2000 thì có.',
           ('Cả quy tắc gói gọn trong một điều kiện:',)],
    notes=['năm tròn thế kỷ', 'chia hết cho 400', 'lại một năm tròn thế kỷ', 'lại chia hết cho 400', 'một năm rất nhỏ', 'năm 1', 'năm 100',
           'năm 400', 'một năm khổng lồ', 'một năm nhuận khổng lồ', 'một năm lẻ', 'một năm nhuận bình thường', 'năm 0', 'năm nhuận âm',
           'năm ngay trước năm 0', 'năm âm tròn thế kỷ', 'số âm chia hết cho 400'])
def _(y):
    if y % 400 == 0:
        return 'YES', f'{y} chia hết cho 400, nên đó là năm nhuận.'
    if y % 100 == 0:
        return 'NO', f'{y} chia hết cho 100 nhưng không chia hết cho 400, nên đó KHÔNG phải năm nhuận.'
    if y % 4 == 0:
        return 'YES', f'{y} chia hết cho 4 và không chia hết cho 100: năm nhuận.'
    return 'NO', f'{y} không chia hết cho 4 ({y} % 4 = {y % 4}): không phải năm nhuận.'


@vi('8', 'Đoàn lạc đà', 'làm tròn lên',
    story='<var>n</var> lữ khách muốn băng qua sa mạc, và mỗi con lạc đà chở được nhiều nhất <var>k</var> người.',
    task='Đọc <var>n</var> và <var>k</var>. In ra số lạc đà ít nhất có thể chở hết tất cả lữ khách.',
    inp='Hai dòng: <var>n</var>, rồi đến <var>k</var>.', out='Một số nguyên.', lim='0 ≤ n ≤ 10⁹, 1 ≤ k ≤ 10⁹',
    hints=['<code>n // k</code> con lạc đà được chở đầy hoàn toàn. Nếu còn ai dư ra (<code>n % k</code> khác 0) thì bạn cần thêm một con nữa.',
           'Không có lữ khách thì không cần lạc đà!',
           ('Đếm số lạc đà đầy, rồi thêm một con nếu còn ai dư ra:',)],
    notes=['không có lữ khách', 'vừa đầy', 'dư một lữ khách', 'chưa đầy một con lạc đà', 'mỗi con chở một người',
           'đám đông khổng lồ, mỗi con một người', 'một con lạc đà khổng lồ', 'gần đầy', 'số lớn, có người dư', 'một và một'])
def _(n, k):
    q, r = divmod(n, k)
    if n == 0:
        return 0, 'Không có lữ khách nào, nên không cần con lạc đà nào.'
    if r == 0:
        return q, f'{n} lữ khách lấp đầy vừa đúng {q} con lạc đà, mỗi con {k} người.'
    if q == 0:
        return 1, f'Cả {n} lữ khách vừa trên một con lạc đà chở được {k} người.'
    return q + 1, f'{q} con lạc đà đầy chở {q * k} lữ khách, và {r} người còn dư cần thêm một con nữa: {q + 1}.'


@vi('9', 'Ốc đảo kế tiếp', 'bội số',
    story='Cứ mỗi <var>k</var> ki-lô-mét lại có một ốc đảo: ở 0, k, 2k, 3k…, và ở phía bên kia số 0 tại −k, −2k, −3k… Bạn đang ở ki-lô-mét thứ <var>n</var>.',
    task='Đọc <var>n</var> và <var>k</var>. In ra bội số nhỏ nhất của <var>k</var> lớn hơn hoặc bằng <var>n</var>.',
    inp='Hai dòng: <var>n</var>, rồi đến <var>k</var>.', out='Một số nguyên.', lim='−10⁹ ≤ n ≤ 10⁹, 1 ≤ k ≤ 10⁹',
    hints=['Nếu <var>n</var> đã là bội số của <var>k</var>, bạn đang đứng ở một ốc đảo: đáp án là <var>n</var>.',
           'Nếu không, hãy đi thêm <code>k - n % k</code> ki-lô-mét. Trong Python, cách này đúng cả với số âm: '
           '<code>-17 % 5</code> bằng 3, vì −17 lớn hơn −20 đúng 3.',
           ('Hai trường hợp:',)],
    notes=['n bằng 0', 'n bằng 1', 'đã là bội số', 'vừa đi quá', 'k bằng 1', 'số lớn', 'k khổng lồ', 'bằng nhau', 'n nhỏ hơn k', 'làm tròn lên',
           'còn rất xa mới tới bội tiếp theo', 'ở phía số âm', 'số âm đã là bội số', 'ốc đảo kế tiếp ở số 0', 'rất xa ở phía số âm'])
def _(n, k):
    r = n % k
    if r == 0:
        return n, f'{n} % {k} = 0, nên bạn đang đứng ngay ở một ốc đảo.'
    return n + k - r, f'{n} % {k} = {r}, nên hãy đi thêm {k} − {r} = {k - r} ki-lô-mét: {n} + {k - r} = {n + k - r}.'


@vi('10', 'Kiểm tra kép', 'kết hợp điều kiện',
    story='Lính gác sa mạc kiểm tra số của mỗi con lạc đà hai lần: một lần với <var>a</var>, một lần với <var>b</var>.',
    task='Đọc <var>n</var>, <var>a</var> và <var>b</var>. In ra <b>BOTH</b> nếu <var>n</var> chia hết cho cả a và b, <b>FIRST</b> nếu chỉ chia hết cho a, '
         '<b>SECOND</b> nếu chỉ chia hết cho b, và <b>NONE</b> nếu không chia hết cho số nào.',
    inp='Ba dòng: <var>n</var>, <var>a</var>, <var>b</var>.', out='BOTH, FIRST, SECOND hoặc NONE.', lim='−10⁹ ≤ n ≤ 10⁹, 1 ≤ a, b ≤ 10⁹',
    hints=['Kiểm tra BOTH trước. Nếu không, FIRST cũng sẽ bắt luôn các số chia hết cho cả hai.',
           'Lưu kết quả vào biến: <code>da = n % a == 0</code>, rồi dùng <code>if da and db:</code>.',
           ('Lưu cả hai kết quả trước, rồi kiểm tra BOTH trước các trường hợp khác:',)],
    notes=['chỉ số thứ hai', 'không số nào', 'số 0', 'số âm, cả hai', 'số âm, số thứ nhất', 'a bằng b', 'a bằng b, không số nào', 'a bằng 1',
           'b bằng 1', 'số lớn, số thứ nhất', 'chỉ số thứ hai'])
def _(n, a, b):
    da, db = n % a == 0, n % b == 0
    if da and db:
        return 'BOTH', f'{n} chia hết cho {a} và cho {b}: BOTH.'
    if da:
        return 'FIRST', f'{n} chia hết cho {a} nhưng không chia hết cho {b}: FIRST.'
    if db:
        return 'SECOND', f'{n} chia hết cho {b} nhưng không chia hết cho {a}: SECOND.'
    return 'NONE', f'{n} không chia hết cho {a}, cũng không chia hết cho {b}: NONE.'


@vi('11', 'Phù thủy lịch', 'chu kỳ với %',
    story='Ở vương quốc sa mạc, ngày 1 của năm luôn là Thứ Hai. Ngày ngay trước đó là ngày 0, rồi trước nữa là các ngày −1, −2, …',
    task='Đọc số thứ tự ngày <var>d</var>. In ra tên thứ của ngày đó bằng tiếng Anh: Monday (Thứ Hai), Tuesday (Thứ Ba), Wednesday (Thứ Tư), '
         'Thursday (Thứ Năm), Friday (Thứ Sáu), Saturday (Thứ Bảy) hoặc Sunday (Chủ Nhật).',
    inp='Một số nguyên <var>d</var>.', out='Tên thứ bằng tiếng Anh, viết hoa chữ cái đầu.', lim='−10⁹ ≤ d ≤ 10⁹',
    hints=['Tuần lặp lại sau mỗi 7 ngày. Hãy nhìn số dư <code>(d - 1) % 7</code>: 0 nghĩa là Monday, 1 nghĩa là Tuesday…',
           'Viết một chuỗi if/elif có 7 nhánh, hoặc giữ các tên trong một danh sách.',
           ('Một danh sách có thể đặt tên giúp bạn:',)],
    notes=['ngày 2', 'ngày 4', 'ngày 5', 'ngày 6', 'ngày 7', 'tuần sau', 'tuần thứ hai', 'cuối năm', 'một ngày khổng lồ', 'ngày 3',
           'ngay trước ngày 1', 'hai ngày trước ngày 1', 'một tuần trước ngày 1', 'lùi lại rất xa'])
def _(d):
    r = (d - 1) % 7
    return DAYS[r], (f'({d} − 1) % 7 = {r}, và số dư {r} nghĩa là {DAYS[r]} ({DAYS_VI[r]})'
                     + ('' if 1 <= d <= 7 else f', cùng thứ với ngày {r + 1}') + '.')


@vi('12', 'Đồng hồ mặt trời điện tử', 'màn trùm · định dạng',
    story='Đồng hồ mặt trời của sa mạc đếm số phút kể từ nửa đêm của ngày 1, và nó không bao giờ đặt lại! Trước nửa đêm đó, số phút của nó là số âm.',
    task='Đọc <var>m</var>, số phút kể từ nửa đêm. In ra giờ trên đồng hồ 24 giờ theo dạng <b>HH:MM</b>, luôn có hai chữ số cho giờ '
         'và hai chữ số cho phút.',
    inp='Một số nguyên <var>m</var>.', out='Thời gian, ví dụ 07:05 hoặc 23:59.', lim='−10⁹ ≤ m ≤ 10⁹',
    hints=['Một ngày có 1440 phút, nên trước hết hãy dùng <code>m % 1440</code>. Trong Python, cách này đúng cả với số phút âm: <code>-1 % 1440</code> bằng 1439. Khi đó giờ là <code>m // 60</code> và phút là <code>m % 60</code>.',
           'Số có một chữ số cần thêm số 0 ở trước. Dùng <code>if h &lt; 10</code>, hoặc <code>f"{h:02d}"</code>.',
           ('Từng bước một:',)],
    notes=['nửa đêm', 'số phút có một chữ số', 'cuối giờ đầu tiên', 'đúng một giờ', 'mười giờ', 'phút cuối cùng của ngày', 'nửa đêm hôm sau',
           'ngay sau nửa đêm', 'ngày thứ hai', 'số khổng lồ', 'ngay trước giữa trưa', 'một phút trước nửa đêm', 'một giờ trước nửa đêm',
           'một ngày trước đó', 'số âm khổng lồ'])
def _(m):
    t = m % 1440
    h, mm = divmod(t, 60)
    ans = f'{h:02d}:{mm:02d}'
    s = '' if 0 <= m < 1440 else f'{m} % 1440 = {t} phút kể từ đầu ngày. '
    return ans, s + f'{t} phút = {h} giờ {mm} phút, viết là {ans}.'


@vi('13', 'Những hòn đá kê chân', 'cấp số cộng là gì?',
    story='Các hòn đá trên quần đảo được đánh số sao cho mọi bước nhảy đều dài như nhau. Đó là một <b>cấp số cộng</b> (CSC).',
    task='Đọc ba số nguyên <var>a</var>, <var>b</var>, <var>c</var>. In ra <b>YES</b> nếu chúng tạo thành một cấp số cộng theo đúng thứ tự này, '
         'nghĩa là <var>b − a</var> bằng <var>c − b</var>. Nếu không, in ra <b>NO</b>.',
    inp='Ba dòng: <var>a</var>, <var>b</var>, <var>c</var>.', out='YES hoặc NO.', lim='−10⁹ ≤ a, b, c ≤ 10⁹',
    hints=['So sánh hai bước nhảy: <code>b - a == c - b</code>.',
           'Cấp số có thể đi xuống (5, 3, 1) hoặc đứng yên (7, 7, 7). Cả hai đều được tính!',
           ('So sánh hai bước nhảy:',)],
    notes=['đi xuống', 'tất cả bằng nhau', 'thứ tự lộn xộn', 'số âm', 'suýt nữa', 'số khổng lồ', 'số khổng lồ đi xuống', 'số chẵn', 'bắt đầu từ 0',
           'hai số bằng nhau', 'suýt là cấp số cộng'])
def _(a, b, c):
    j1, j2 = b - a, c - b
    if j1 == j2:
        return 'YES', f'Hai bước nhảy bằng nhau: {b} − {par(a)} = {j1} và {c} − {par(b)} = {j2}: YES.'
    return 'NO', f'Hai bước nhảy khác nhau: {b} − {par(a)} = {j1} nhưng {c} − {par(b)} = {j2}: NO.'


@vi('14', 'Hòn đá thứ N', 'công thức cấp số cộng',
    story='Hòn đá đầu tiên mang số <var>a1</var> và mỗi hòn tiếp theo cộng thêm <var>d</var>.',
    task='Đọc <var>a1</var>, <var>d</var> và <var>n</var>. In ra số trên hòn đá thứ <var>n</var>: số hạng thứ n của a1, a1 + d, a1 + 2d, …',
    inp='Ba dòng: <var>a1</var>, <var>d</var>, <var>n</var>.', out='Một số nguyên.', lim='−10⁹ ≤ a1, d ≤ 10⁹, 1 ≤ n ≤ 10⁹',
    hints=['Từ hòn đá 1 đến hòn đá <var>n</var> bạn nhảy <var>n − 1</var> bước.',
           'Vậy đáp án là <code>a1 + (n - 1) * d</code>. Python tự lo những số khổng lồ cho bạn.',
           ('Một dòng là đủ:',)],
    notes=['hòn đá đầu tiên', 'bước nhảy bằng 0', 'bước nhảy âm', 'những số khổng lồ', 'số âm khổng lồ', 'đếm tăng dần', 'bước lớn đi xuống',
           'số tí hon', 'bắt đầu bằng số âm'])
def _(a1, d, n):
    v = a1 + (n - 1) * d
    return v, f'Hòn đá {n} cách hòn đá 1 là {n - 1} bước nhảy: {a1} + {n - 1} × {par(d)} = {v}.'


@vi('15', 'Số ở giữa bị mất', 'tổng chẵn',
    story='Một con sóng đã cuốn trôi hòn đá ở giữa trong ba hòn đá. Hòn đầu tiên mang số <var>a</var>, hòn cuối cùng mang số <var>c</var>.',
    task='Đọc <var>a</var> và <var>c</var>. Nếu có một số nguyên <var>b</var> làm cho <var>a, b, c</var> thành một cấp số cộng, in ra <var>b</var>. '
         'Nếu không, in ra <b>NO</b>.',
    inp='Hai dòng: <var>a</var>, rồi đến <var>c</var>.', out='Một số nguyên, hoặc NO.', lim='−10⁹ ≤ a, c ≤ 10⁹',
    hints=['Số ở giữa của một cấp số cộng là trung bình cộng: <code>(a + c) / 2</code>.',
           'Nó là số nguyên chỉ khi <code>a + c</code> là số chẵn. Dùng <code>//</code> để in ra 3, chứ không phải 3.0.',
           ('Kiểm tra tổng có chẵn không trước khi chia đôi:',)],
    notes=['số 0 ở giữa', 'số âm', 'tổng âm và lẻ', 'toàn số 0', 'bằng nhau', 'bằng nhau và khổng lồ', 'hai số đối nhau khổng lồ',
           'khác dấu, tổng lẻ', 'đi xuống', 'tổng lẻ', 'tổng lẻ lớn'])
def _(a, c):
    s = a + c
    if s % 2 == 0:
        return s // 2, f'{a} + {par(c)} = {s} là số chẵn, nên số ở giữa là {s} ÷ 2 = {s // 2}.'
    half = str(s / 2).replace('.', ',')
    return 'NO', f'{a} + {par(c)} = {s} là số lẻ, nên số ở giữa sẽ là {half}, không phải số nguyên: NO.'


@vi('16', 'Những hòn đá bị xáo trộn', 'thứ tự bất kỳ',
    story='Một cơn bão đã xáo trộn ba hòn đá. Liệu có thể xếp chúng lại theo một thứ tự tạo thành cấp số cộng không?',
    task='Đọc ba số nguyên. In ra <b>YES</b> nếu có thể sắp xếp chúng theo một thứ tự nào đó để tạo thành cấp số cộng, nếu không thì in <b>NO</b>.',
    inp='Ba dòng, mỗi dòng một số nguyên.', out='YES hoặc NO.', lim='−10⁹ ≤ mỗi số ≤ 10⁹',
    hints=['Trong một cấp số cộng 3 số hạng, số ở giữa là trung bình cộng: <code>2 * middle == first + last</code>.',
           'Số nào trong ba số cũng có thể là số ở giữa. Hãy thử cả ba, nối với nhau bằng <code>or</code>.',
           ('Thử lần lượt từng số làm số ở giữa:',)],
    notes=['số ở giữa đứng cuối', 'số chẵn', 'số ở giữa đứng đầu', 'tất cả bằng nhau', 'hai số bằng nhau', 'lại hai số bằng nhau', 'số âm',
           'số 0 ở giữa', 'toàn số 0', 'số khổng lồ', 'suýt nữa', 'đã sắp xếp sẵn', 'khác dấu'])
def _(a, b, c):
    for m, x, y in ((a, b, c), (b, a, c), (c, a, b)):
        if 2 * m == x + y:
            lo, hi = min(x, y), max(x, y)
            return 'YES', f'Đặt {m} vào giữa: {lo}, {m}, {hi} có hai bước nhảy bằng nhau, đều là {m - lo}: YES.'
    return 'NO', f'Không số nào trong {a}, {b}, {c} nằm đúng chính giữa hai số còn lại, nên không thứ tự nào có các bước nhảy bằng nhau: NO.'


@vi('17', 'X có nằm trên đường không?', 'bẫy bước nhảy bằng 0',
    story='Con đường bắt đầu từ <var>a1</var> và mỗi hòn đá cộng thêm <var>d</var>, mãi mãi. Số kho báu <var>x</var> có nằm trên đó không?',
    task='Đọc <var>a1</var>, <var>d</var> và <var>x</var>. Nếu <var>x</var> là một số hạng của a1, a1 + d, a1 + 2d, …, in ra <b>YES</b> '
         'và vị trí <var>k</var> của nó (hòn đá đầu tiên ở vị trí 1). Nếu không, in ra <b>NO</b>.',
    inp='Ba dòng: <var>a1</var>, <var>d</var>, <var>x</var>.', out='YES và k cách nhau một dấu cách, hoặc NO.', lim='−10⁹ ≤ a1, d, x ≤ 10⁹',
    hints=['<var>x</var> nằm trên đường khi <code>x - a1</code> là bội số của <var>d</var> và số bước nhảy <code>(x - a1) // d</code> từ 0 trở lên.',
           'Khi <var>d</var> bằng 0, phép chia sẽ gây lỗi! Hãy cho trường hợp đó một <code>if</code> riêng ở trước.',
           ('Xử lý d = 0 trước:',)],
    notes=['x là hòn đá đầu tiên', 'x nằm trước điểm xuất phát', 'con đường đi xuống', 'nằm sau một con đường đi xuống', 'ở rất xa phía dưới',
           'bước nhảy 0, cùng số', 'bước nhảy 0, khác số', 'bắt đầu bằng số âm', 'nằm sau điểm xuất phát', 'ở rất rất xa',
           'bước nhảy khổng lồ', 'bước nhảy khổng lồ đi xuống', 'nằm giữa hai hòn đá'])
def _(a1, d, x):
    if d == 0:
        if x == a1:
            return 'YES 1', f'Bước nhảy bằng 0, nên hòn đá nào cũng mang số {a1}. Ngay hòn đá đầu tiên đã mang số {x}.'
        return 'NO', f'Bước nhảy bằng 0, nên hòn đá nào cũng mang số {a1}, không bao giờ là {x}: NO.'
    diff = x - a1
    if diff % d == 0 and diff // d >= 0:
        k = diff // d + 1
        return f'YES {k}', f'{x} − {par(a1)} = {diff}, tức là {diff // d} bước nhảy {par(d)}. Vậy {x} là hòn đá thứ {k}.'
    if diff % d != 0:
        return 'NO', f'{x} − {par(a1)} = {diff} không phải bội số của bước nhảy {d}, nên con đường nhảy qua {x}: NO.'
    return 'NO', f'{x} sẽ cần {diff // d} bước nhảy, một số âm: nó nằm phía sau điểm xuất phát, không ở trên đường. NO.'


@vi('18', 'Tổng của con đường', 'màn trùm · số khổng lồ',
    story='Nhà vua của hòn đảo trả một đồng xu cho mỗi con số được viết trên <var>n</var> hòn đá đầu tiên.',
    task='Đọc <var>a1</var>, <var>d</var> và <var>n</var>. In ra a1 + (a1 + d) + … + (a1 + (n − 1)·d), tổng của <var>n</var> số hạng đầu tiên.',
    inp='Ba dòng: <var>a1</var>, <var>d</var>, <var>n</var>.', out='Một số nguyên.', lim='−10⁹ ≤ a1, d ≤ 10⁹, 1 ≤ n ≤ 10⁹',
    hints=['<var>n</var> có thể lên tới một tỉ, nên một vòng lặp là quá chậm. Hãy dùng công thức <code>n * (2 * a1 + (n - 1) * d) // 2</code>.',
           'Dùng <code>// 2</code>, không phải <code>/ 2</code>. Dấu <code>/</code> tạo ra số thập phân, và số thập phân bị mất chữ số '
           'với những giá trị khổng lồ.',
           ('Công thức viết bằng Python:',)],
    notes=['chỉ một hòn đá', 'bước nhảy bằng 0', 'đi xuống', 'khổng lồ', 'âm khổng lồ', 'từ một đến một tỉ', 'toàn số 0', 'đi xuống từ từ',
           'đi qua số 0', 'những bước lớn đi xuống'])
def _(a1, d, n):
    last = a1 + (n - 1) * d
    s = n * (a1 + last) // 2
    return s, f'Số hạng đầu là {a1} và số hạng thứ {n} là {last}. Tổng = {n} × ({a1} + {par(last)}) ÷ 2 = {s}.'


@vi('19', 'Thang sao', 'cấp số nhân là gì?',
    story='Trong thiên hà, mỗi ngôi sao bằng ngôi sao trước nó nhân với cùng một số <var>q</var>. Đó là một <b>cấp số nhân</b> (CSN).',
    task='Đọc ba số nguyên <var>a</var>, <var>b</var>, <var>c</var>. In ra <b>YES</b> nếu chúng tạo thành một cấp số nhân '
         'theo đúng thứ tự này (b ÷ a bằng c ÷ b), nếu không thì in <b>NO</b>. Nếu có số 0 trong đó thì luôn là NO, vì không thể chia cho 0.',
    inp='Ba dòng: <var>a</var>, <var>b</var>, <var>c</var>.', out='YES hoặc NO.', lim='−10⁹ ≤ a, b, c ≤ 10⁹',
    hints=['<code>b / a == c / b</code> có cùng ý nghĩa với <code>b * b == a * c</code>. Dùng phép nhân thì tránh được số thập phân. Nhưng hãy cẩn thận với số 0: 0, 0, 5 không phải cấp số nhân, dù 0 × 0 bằng 0 × 5. Vì vậy hãy kiểm tra <code>b != 0</code> trước.',
           'Công bội có thể là phân số: 4, 6, 9 là cấp số nhân với công bội 1,5. Còn <code>//</code> sẽ làm tròn 3 // 2 xuống thành 1!',
           ('Nhân thay vì chia:',)],
    notes=['đi xuống', 'công bội là phân số', 'suýt nữa, dễ nhầm', 'công bội âm', 'bắt đầu bằng số âm', 'rắc rối về dấu', 'tất cả bằng nhau',
           'gần bằng nhau', 'bằng nhau và khổng lồ', 'công bội lớn', 'suýt có công bội lớn', 'toàn số âm', 'phân số đi xuống',
           'lật qua lật lại', 'bắt đầu bằng các số 0', 'toàn số 0', 'các số 0 ở cuối', 'số đầu tiên là 0'])
def _(a, b, c):
    if a * b * c == 0:
        return 'NO', 'Trong ba số có số 0. Không thể chia cho 0, nên chúng không phải cấp số nhân: NO.'
    if b * b == a * c:
        return 'YES', f'{par(b)} × {par(b)} = {b * b} và {a} × {par(c)} = {a * c} bằng nhau, nên công bội giữ nguyên: YES.'
    return 'NO', f'{par(b)} × {par(b)} = {b * b} nhưng {a} × {par(c)} = {a * c}. Hai số khác nhau, nên công bội thay đổi: NO.'


@vi('20', 'Tên lửa tăng tốc', 'công thức cấp số nhân',
    story='Mỗi lần tăng tốc nhân tốc độ của tên lửa với <var>q</var>. Ở giai đoạn 1, tốc độ là <var>a1</var>.',
    task='Đọc <var>a1</var>, <var>q</var> và <var>n</var>. In ra tốc độ ở giai đoạn <var>n</var>: số hạng thứ n của a1, a1·q, a1·q², …',
    inp='Ba dòng: <var>a1</var>, <var>q</var>, <var>n</var>.', out='Một số nguyên.', lim='−100 ≤ a1, q ≤ 100, 1 ≤ n ≤ 30',
    hints=['Từ giai đoạn 1 đến giai đoạn <var>n</var> có n − 1 lần tăng tốc: <code>a1 * q ** (n - 1)</code>.',
           'Trong Python <code>0 ** 0</code> bằng 1, nên công thức vẫn đúng cả khi q bằng 0.',
           ('Toán tử lũy thừa là <code>**</code>:',)],
    notes=['công bội 0, số hạng đầu', 'công bội 0', 'công bội 1', 'công bội âm', 'toàn số âm', 'khổng lồ', 'âm khổng lồ', 'bắt đầu từ 0',
           '10 mũ 18', 'lũy thừa lớn của số âm', 'lại là số hạng đầu'])
def _(a1, q, n):
    v = a1 * q ** (n - 1)
    if n == 1:
        return v, f'Giai đoạn 1 là lúc xuất phát, trước mọi lần tăng tốc: {a1}.'
    return v, f'Giai đoạn {n} đến sau {n - 1} lần tăng tốc: {a1} × {par(q)} ** {n - 1} = {v}.'


@vi('21', 'Tổng thiên hà', 'bẫy chia cho 0',
    story='Mỗi hành tinh chứa số pha lê gấp <var>q</var> lần hành tinh trước nó. Hãy đếm số pha lê trên <var>n</var> hành tinh đầu tiên.',
    task='Đọc <var>a1</var>, <var>q</var> và <var>n</var>. In ra a1 + a1·q + a1·q² + … + a1·q<sup>n−1</sup>.',
    inp='Ba dòng: <var>a1</var>, <var>q</var>, <var>n</var>.', out='Một số nguyên.', lim='−100 ≤ a1 ≤ 100, −20 ≤ q ≤ 20, 1 ≤ n ≤ 30',
    hints=['Công thức là <code>a1 * (q**n - 1) // (q - 1)</code>, nhưng khi q bằng 1 thì đó là phép chia cho 0! Khi đó mọi số hạng đều bằng a1, '
           'nên tổng là <code>a1 * n</code>.',
           'Dùng <code>//</code> thay vì <code>/</code> để đáp án luôn là một số nguyên chính xác.',
           ('Cho q = 1 một nhánh riêng:',)],
    notes=['công bội 0', 'công bội −1, số số hạng chẵn', 'công bội −1, số số hạng lẻ', 'một số hạng', 'bắt đầu từ 0', 'công bội âm',
           'khổng lồ', 'khổng lồ, công bội âm', 'công bội 1, số âm', 'lũy thừa của 2', 'toàn số 2'])
def _(a1, q, n):
    if q == 1:
        return a1 * n, f'Công bội là 1, nên cả {n} số hạng đều bằng {a1}: {a1} × {n} = {a1 * n}.'
    terms = [a1 * q ** i for i in range(n)]
    s = sum(terms)
    if n <= 5:
        shown = ' + '.join([str(terms[0])] + [par(t) for t in terms[1:]])
    else:
        shown = ' + '.join([str(terms[0])] + [par(t) for t in terms[1:3]]) + ' + … + ' + par(terms[-1])
    return s, f'{shown} = {s}.'


@vi('22', 'CSC hay CSN?', 'hai lá cờ',
    story='Các nhà khoa học vũ trụ bắt được ba tín hiệu. Cấp số cộng, cấp số nhân, cả hai, hay không phải cả hai?',
    task='Đọc ba số nguyên <var>a</var>, <var>b</var>, <var>c</var>. In ra <b>BOTH</b> nếu chúng vừa là cấp số cộng vừa là cấp số nhân, '
         '<b>AP</b> nếu chỉ là cấp số cộng, <b>GP</b> nếu chỉ là cấp số nhân, và <b>NONE</b> trong các trường hợp còn lại. Ba số có số 0 trong đó thì không bao giờ là cấp số nhân.',
    inp='Ba dòng: <var>a</var>, <var>b</var>, <var>c</var>.', out='BOTH, AP, GP hoặc NONE.', lim='−10⁶ ≤ a, b, c ≤ 10⁶',
    hints=['Tính trước hai giá trị True/False: <code>ap = b - a == c - b</code> và <code>gp = b != 0 and b * b == a * c</code>.',
           'Những số nào vừa là cả hai? Thử 5, 5, 5.',
           ('Hai lá cờ True/False, bốn đáp án:',)],
    notes=['dãy hằng', 'dãy hằng âm', 'không phải cả hai', 'công bội là phân số', 'cấp số cộng đi xuống', 'lật qua lật lại',
           'cấp số cộng đi qua 0', 'cấp số nhân nhân 3', 'gần là dãy hằng', 'dãy hằng khổng lồ', 'cấp số nhân chia đôi',
           'cấp số cộng đi xuống', 'không phải cả hai, dễ nhầm', 'toàn số 0', 'số 0 ở giữa', 'bắt đầu bằng các số 0', 'các số 0 ở cuối'])
def _(a, b, c):
    ap = b - a == c - b
    gp = b != 0 and b * b == a * c
    s = (f'Các bước nhảy: {b - a} và {c - b} ({"bằng nhau" if ap else "khác nhau"}). '
         + ('Trong ba số có số 0, nên chúng không phải cấp số nhân.' if a * b * c == 0 else f'Kiểm tra cấp số nhân: {par(b)} × {par(b)} = {b * b}, {a} × {par(c)} = {a * c} ({"bằng nhau" if gp else "khác nhau"}).'))
    ans = 'BOTH' if ap and gp else 'AP' if ap else 'GP' if gp else 'NONE'
    return ans, s + f' Vậy đáp án là {ans}.'


@vi('23', 'Trung bình nhân', 'căn bậc hai',
    story='Một cây cầu vũ trụ cần một tháp ở giữa <var>b</var> sao cho a, b, c là một cấp số nhân. Hai đầu cầu có thể nằm dưới mức 0, nhưng tháp <var>b</var> phải là một số nguyên dương.',
    task='Đọc hai số nguyên <var>a</var> và <var>c</var>. Nếu có một số nguyên dương <var>b</var> làm cho a, b, c thành một cấp số nhân, '
         'in ra <var>b</var>. Nếu không, in ra <b>NO</b>.',
    inp='Hai dòng: <var>a</var>, rồi đến <var>c</var>.', out='Một số nguyên, hoặc NO.', lim='−10⁶ ≤ a, c ≤ 10⁶',
    hints=['Trong cấp số nhân, <code>b * b == a * c</code>, nên <var>b</var> là căn bậc hai của a × c.',
           'Căn bậc hai là số thập phân. Hãy biến nó thành số nguyên bằng <code>int()</code>, rồi kiểm tra xem b × b có thật sự bằng a × c không. '
           '(<code>math.isqrt</code> cũng dùng được.)',
           'Không có số nào nhân với chính nó ra số âm, nên a × c âm thì không có căn bậc hai: <code>math.isqrt(-16)</code> sẽ báo lỗi. '
           'Còn nếu a × c bằng 0 thì <var>b</var> phải bằng 0, mà 0 không phải số dương.',
           ('Dùng <code>math.isqrt</code>, rồi kiểm tra đáp án:',)],
    notes=['toàn số 1', 'số chính phương', 'đảo ngược', 'tích là số chính phương', 'bằng nhau và khổng lồ', 'suýt nữa, khổng lồ', 'bằng nhau',
           'số nhỏ, không có', 'trung bình nhân 18', 'trung bình nhân 10', 'cặp song sinh lớn', 'suýt là số chính phương',
           'trung bình nhân 6', 'hai đầu đều âm', 'khác dấu', 'lại khác dấu', 'một đầu bằng 0', 'hai đầu đều bằng 0', 'số âm, không có căn'])
def _(a, c):
    p = a * c
    if p < 0:
        return 'NO', f'b × b phải bằng {a} × {par(c)} = {p}, nhưng một số nhân với chính nó không bao giờ âm: NO.'
    if p == 0:
        return 'NO', f'b × b phải bằng {a} × {par(c)} = 0, nên b sẽ bằng 0, mà 0 không phải số dương: NO.'
    b = isqrt(p)
    if b * b == p:
        return b, f'b × b phải bằng {a} × {par(c)} = {p}, và {b} × {b} = {p}. Vậy b = {b}.'
    return 'NO', (f'b × b sẽ phải bằng {a} × {par(c)} = {p}, nhưng {b} × {b} = {b * b} thì quá nhỏ '
                  f'còn {b + 1} × {b + 1} = {(b + 1) ** 2} thì quá lớn: NO.')


@vi('24', 'Kế hoạch A hay B', 'màn trùm · CSC gặp CSN',
    story='Kế hoạch A: bắt đầu với <var>a</var> đồng xu và mỗi ngày được thêm <var>d</var> đồng. Kế hoạch B: bắt đầu với <var>b</var> đồng xu '
          'và mỗi ngày nhân với <var>q</var>. Số đồng xu âm nghĩa là đang nợ.',
    task='Đọc <var>a</var>, <var>d</var>, <var>b</var>, <var>q</var>, <var>n</var>. Vào ngày <var>n</var>, kế hoạch A có a + (n − 1)·d đồng xu '
         'và kế hoạch B có b·q<sup>n−1</sup> đồng. In ra <b>A</b> nếu kế hoạch A có nhiều hơn, <b>B</b> nếu kế hoạch B có nhiều hơn, '
         'hoặc <b>TIE</b>.',
    inp='Năm dòng: <var>a</var>, <var>d</var>, <var>b</var>, <var>q</var>, <var>n</var>.', out='A, B hoặc TIE.',
    lim='−10⁹ ≤ a, d, b ≤ 10⁹, 0 ≤ q ≤ 10, 1 ≤ n ≤ 60',
    hints=['Tính cả hai số tiền trước, rồi so sánh chúng bằng if / elif / else. Với số âm, nợ ít hơn nghĩa là có nhiều hơn: −1 lớn hơn −9.',
           'Kế hoạch B có thể tăng lên thành một số có 60 chữ số. Số nguyên trong Python không bao giờ bị tràn, nên không sao cả — '
           'chỉ cần tránh số thập phân.',
           ('Tính cả hai số tiền, rồi so sánh:',)],
    notes=['ngày đầu tiên', 'hòa', 'không có gì thay đổi', 'hòa về sau', 'A dẫn trước vào ngày 10', 'A vẫn dẫn trước', 'B vượt lên',
           'B khổng lồ', 'B bị đứng yên', 'B thắng', 'xuất phát bằng nhau', 'hòa vào ngày 3', 'kế hoạch A mất dần đồng xu',
           'cả hai đều bắt đầu bằng nợ', 'không có đồng xu nào', 'hòa ở mức 0', 'nhân với 0, nhưng ngày 1 thì chưa'])
def _(a, d, b, q, n):
    A = a + (n - 1) * d
    B = b * q ** (n - 1)
    ans = 'A' if A > B else 'B' if B > A else 'TIE'
    end = {'A': 'Kế hoạch A có nhiều hơn: A.', 'B': 'Kế hoạch B có nhiều hơn: B.', 'TIE': 'Hai kế hoạch bằng nhau: TIE.'}[ans]
    return ans, f'Ngày {n}: kế hoạch A có {a} + {n - 1} × {par(d)} = {A} đồng xu và kế hoạch B có {b} × {q} ** {n - 1} = {B} đồng xu. {end}'


@vi('25', 'Kho báu Harshad', 'chữ số với // và %',
    story='Số Harshad là số chia hết cho tổng các chữ số của chính nó. Căn phòng kho báu chỉ mở cửa cho những số đó.',
    task='Đọc <var>n</var>. In ra <b>YES</b> nếu <var>n</var> chia hết cho tổng các chữ số của nó, nếu không thì in <b>NO</b>. '
         'Với số âm, hãy bỏ qua dấu trừ. Không có số nào chia được cho 0, nên câu trả lời cho số 0 là <b>NO</b>.',
    inp='Một số nguyên <var>n</var>.', out='YES hoặc NO.', lim='−999 ≤ n ≤ 999',
    hints=['Lấy chữ số bằng // và %: hàng trăm <code>n // 100</code>, hàng chục <code>n // 10 % 10</code>, hàng đơn vị <code>n % 10</code>.',
           'Với số âm, <code>//</code> và <code>%</code> không cho ra các chữ số bạn nhìn thấy, nên hãy bắt đầu với <code>m = abs(n)</code>. '
           'Và kiểm tra tổng các chữ số khác 0 trước khi chia cho nó.',
           'Với số nhỏ, các chữ số còn thiếu đơn giản là 0, nên cùng một công thức dùng được cho cả 7 và 42.',
           ('Cộng các chữ số lại, rồi kiểm tra chia hết:',)],
    notes=['một chữ số', 'chín', 'mười', 'mười một', 'một trăm', 'lớn nhất', 'gần lớn nhất', 'toàn số 1', 'hai trăm lẻ một', 'hai trăm lẻ hai',
           'mười hai', 'mười ba', 'tổng chữ số bằng 10', 'toàn số 7', 'không chia được cho 0', 'một số âm', 'số âm, không chia hết',
           'một chữ số và dấu trừ', 'nhỏ nhất'])
def _(n):
    if n == 0:
        return 'NO', 'Tổng các chữ số của 0 bằng 0, mà không có số nào chia được cho 0: NO.'
    ds = [int(ch) for ch in str(abs(n))]
    s = sum(ds)
    if -10 < n < 0:
        return 'YES', f'Bỏ qua dấu trừ, tổng các chữ số là {s}, và {n} = {s} × (-1): YES.'
    if len(ds) == 1:
        return 'YES', f'Tổng các chữ số của {n} chính là {n}, và số nào cũng chia hết cho chính nó: YES.'
    expr = ' + '.join(map(str, ds))
    if n % s == 0:
        return 'YES', f'Tổng các chữ số: {expr} = {s}, và {n} = {s} × {par(n // s)}: YES.'
    return 'NO', f'Tổng các chữ số: {expr} = {s}, nhưng {n} % {s} = {n % s}, khác 0: NO.'


@vi('26', 'Bội số trong khoảng', 'đếm không cần vòng lặp',
    story='Lính gác lâu đài đứng trên mỗi bậc thứ <var>k</var> của một cầu thang, bắt đầu từ bậc 0. Nó có 10¹⁸ bậc đi lên và 10¹⁸ bậc đi xuống hầm: −1, −2, −3, …',
    task='Đọc <var>L</var>, <var>R</var> và <var>k</var>. In ra có bao nhiêu số từ <var>L</var> đến <var>R</var> (tính cả hai đầu) chia hết cho <var>k</var>.',
    inp='Ba dòng: <var>L</var>, <var>R</var>, <var>k</var>.', out='Một số nguyên.', lim='−10¹⁸ ≤ L ≤ R ≤ 10¹⁸, 1 ≤ k ≤ 10¹⁸',
    hints=['Từ 1 đến R có đúng <code>R // k</code> bội số của k. Giờ hãy bỏ đi những bội số nhỏ hơn L.',
           '“Nhỏ hơn L” nghĩa là từ 1 đến L − 1. Một vòng lặp qua 10¹⁸ số sẽ không bao giờ chạy xong!',
           'Với số âm cách này vẫn đúng, vì <code>//</code> làm tròn xuống. Hãy đánh số các bội: 0 là bội số 0, k là bội số 1, −k là bội số −1. '
           'Khi đó <code>R // k</code> là số thứ tự của bội cuối cùng không vượt quá R, kể cả khi R âm.',
           ('Số bội số đến R, trừ đi số bội số đến L − 1:',)],
    notes=['chỉ một số, là bội số', 'không có bội số nào', 'tí hon', 'một bội số ở bên trong', 'số nào cũng được tính', 'một nửa số được tính',
           'một số khổng lồ duy nhất', 'chỉ số cuối', 'không có, k lớn', 'L là bội số', 'nằm trong một khoảng trống', 'khoảng vừa phải',
           'k lớn hơn R', 'ở hai phía số 0', 'toàn số âm', 'số âm, không có bội nào', 'số 0 là một bội số', 'cho đến số 0', 'cả cầu thang'])
def _(L, R, k):
    a, b = R // k, (L - 1) // k
    if L < 1:
        return a - b, (f'Đánh số các bội của {k}: 0 là bội số 0, {k} là bội số 1 và {-k} là bội số -1. Bội cuối cùng không vượt quá {R} có số thứ tự {R} // {k} = {a}, '
                       f'còn bội cuối cùng đứng trước {L} có số thứ tự {L - 1} // {k} = {b}. Vậy {a} − {par(b)} = {a - b}.')
    return a - b, f'Từ 1 đến {R} có {R} // {k} = {a} bội số của {k}. Từ 1 đến {L - 1} có {L - 1} // {k} = {b}. Vậy {a} − {b} = {a - b}.'


@vi('27', 'Kim tự tháp đồng xu', 'tổng CSC + số dư',
    story='Một kim tự tháp đồng xu có 1 đồng ở hàng 1, 2 đồng ở hàng 2, … và <var>n</var> đồng ở hàng <var>n</var>. '
          '<var>k</var> tên cướp biển chia đều số đồng xu đó.',
    task='Đọc <var>n</var> và <var>k</var>. Đống xu có 1 + 2 + … + n đồng. Nếu có thể chia đều, in ra <b>YES</b> và phần của mỗi tên cướp biển. '
         'Nếu không, in ra <b>NO</b> và số đồng xu còn dư.',
    inp='Hai dòng: <var>n</var>, rồi đến <var>k</var>.', out='YES s hoặc NO r (một từ, một dấu cách, một số).', lim='0 ≤ n ≤ 10⁹, 1 ≤ k ≤ 10⁹',
    hints=['1 + 2 + … + n là một cấp số cộng: tổng của nó là <code>n * (n + 1) // 2</code>.',
           'Hãy dùng số nguyên, // và %. Một số thập phân không giữ chính xác được cả 18 chữ số.',
           ('Tính đống xu, rồi chia nó:',)],
    notes=['tí hon', 'số cướp biển nhiều hơn số đồng xu', 'một tên cướp biển, đống xu khổng lồ', 'khổng lồ', 'dư nhiều', 'chia vừa đủ',
           'một trăm hàng', 'chia đều', 'đống xu tí hon, nhiều cướp biển', 'gần khổng lồ', '21 đồng xu', 'khổng lồ và dễ nhầm',
           'khổng lồ và lẻ', 'không có đồng xu nào'])
def _(n, k):
    if n == 0:
        return 'YES 0', f'Không có đồng xu nào, nên mỗi tên trong {k} tên cướp biển được 0 đồng và không còn dư gì: YES 0.'
    t = n * (n + 1) // 2
    s = f'{upto(n)} = {t} đồng xu.' if n <= 4 else f'{upto(n)} = {n} × {n + 1} ÷ 2 = {t} đồng xu.'
    if t % k == 0:
        return f'YES {t // k}', s + f' {t} ÷ {k} = {t // k}, vừa chia hết: YES {t // k}.'
    return f'NO {t % k}', s + f' {t} % {k} = {t % k} đồng xu còn dư: NO {t % k}.'


@vi('28', 'Ngày gặp mặt', 'hai cấp số',
    story='Hai hiệp sĩ đi dọc tường thành. Hiệp sĩ A xuất phát ở <var>a</var> và mỗi phút đi <var>d</var> bước; hiệp sĩ B xuất phát ở <var>b</var> '
          'và mỗi phút đi <var>e</var> bước. Số bước âm nghĩa là đi sang trái.',
    task='Ở phút <var>t</var>, A ở vị trí a + t·d và B ở vị trí b + t·e. In ra phút đầu tiên t ≥ 0 mà hai người đứng cùng một chỗ, '
         'hoặc <b>NEVER</b>.',
    inp='Bốn dòng: <var>a</var>, <var>d</var>, <var>b</var>, <var>e</var>.', out='Một số nguyên, hoặc NEVER.', lim='−10⁹ ≤ a, d, b, e ≤ 10⁹',
    hints=['Hai người gặp nhau khi <code>t * (d - e) == b - a</code>. Nếu d bằng e thì họ di chuyển cùng nhau, nên chỉ gặp nhau '
           '(ở phút 0) nếu a bằng b.',
           'Nếu không, t = (b − a) / (d − e) phải là một số nguyên, và không âm.',
           ('Xử lý trường hợp cùng tốc độ trước:',)],
    notes=['cùng điểm xuất phát, cùng tốc độ', 'cùng tốc độ, khác điểm xuất phát', 'gặp nhau ở phút 5', 'không bao giờ gặp đúng',
           'đi về phía nhau', 'gặp nhau ở giữa', 'ở cùng nhau lúc xuất phát', 'B đi đến chỗ A', 'tốc độ khổng lồ', 'nhảy qua nhau',
           'một cuộc rượt đuổi dài', 'song song', 'một chuyến đi dài'])
def _(a, d, b, e):
    if d == e:
        if a == b:
            return 0, f'Cả hai xuất phát ở {a} và mỗi phút đi {d}, nên họ ở cùng nhau ngay từ phút 0.'
        return 'NEVER', f'Cả hai mỗi phút đều đi {d}, nên khoảng cách {b - a} giữa họ không bao giờ thay đổi: NEVER.'
    gap, sp = b - a, d - e
    if gap % sp == 0 and gap // sp >= 0:
        t = gap // sp
        return t, (f'Họ gặp nhau khi t × ({d} − {par(e)}) = {b} − {par(a)}, nên t = {gap} ÷ {par(sp)} = {t}. '
                   f'Ở phút {t}, cả hai đứng ở {a + t * d}.')
    if gap % sp != 0:
        return 'NEVER', f't sẽ là {gap} ÷ {par(sp)}, không phải số nguyên. Họ đi lướt qua nhau giữa hai phút: NEVER.'
    return 'NEVER', f't sẽ là {gap} ÷ {par(sp)} = {gap // sp}, một phút âm. Họ đang đi xa nhau dần: NEVER.'


@vi('29', 'Đóng thùng hàng', 'câu đố',
    story='Nhà máy đồ chơi của lâu đài có những chiếc hộp đựng đúng 3 món đồ chơi và những chiếc hộp đựng đúng 5 món. Hộp nào cũng phải đầy.',
    task='Đọc <var>n</var>. In ra <b>YES</b> nếu có thể đóng gói đúng <var>n</var> món đồ chơi bằng bao nhiêu hộp 3 và hộp 5 cũng được, '
         'nếu không thì in <b>NO</b>. Không ai đóng gói được một số đồ chơi âm, nên khi đó câu trả lời cũng là <b>NO</b>.',
    inp='Một số nguyên <var>n</var>.', out='YES hoặc NO.', lim='−10¹⁸ ≤ n ≤ 10¹⁸',
    hints=['Chỉ cần thử 0, 1 hoặc 2 hộp 5: phần còn lại khi đó phải chia hết cho 3 và không âm. (<code>-3 % 3</code> bằng 0, nên chỉ xét số dư là chưa đủ.)',
           'Hãy thử những số nhỏ trên giấy trước: những số nào trong 0, 1, 2 … 12 có thể đóng gói được?',
           ('Thử 0, 1 hoặc 2 hộp 5:',)],
    notes=['không có đồ chơi', 'một món đồ chơi', 'hai món đồ chơi', 'một hộp 3', 'bốn món đồ chơi', 'một hộp 5', 'hai hộp 3', 'chín',
           'hai hộp 5', 'mười một', 'mười ba', 'khổng lồ', 'khổng lồ trừ một', 'mười bốn', 'chia hết cho 3, nhưng là số âm', 'trừ năm', 'trừ tám',
           'số âm khổng lồ'])
def _(n):
    if n < 0:
        return 'NO', f'Số đồ chơi không bao giờ âm, nên không thể đóng gói {n} món: NO.'
    if n == 0:
        return 'YES', 'Không có đồ chơi thì không cần hộp nào: YES.'
    for f in range(3):
        rest = n - 5 * f
        if rest >= 0 and rest % 3 == 0:
            return 'YES', f'{n} = {f} × 5 + {rest // 3} × 3: YES.'
    s = f'{n} không phải bội số của 3' + (f', và {n} − 5 = {n - 5} cũng không phải' if n >= 5 else '')
    return 'NO', s + f'. Không có cách ghép 3 và 5 nào tạo ra {n}: NO.'


@vi('30', 'Nhà tiên tri dãy số', 'màn trùm cuối',
    story='Nhà tiên tri trên đỉnh ngọn tháp cao nhất hiện ra bốn con số. Hãy gọi tên quy luật của chúng để giành lấy vương miện!',
    task='Đọc bốn số nguyên <var>a</var>, <var>b</var>, <var>c</var>, <var>d</var>. Chúng tạo thành một cấp số cộng nếu b − a = c − b = d − c. '
         'Chúng tạo thành một cấp số nhân nếu có một số <var>q</var> nào đó (có thể là 0 hoặc một phân số) cho b = a·q, c = b·q và d = c·q. '
         'In ra <b>BOTH</b>, <b>AP</b>, <b>GP</b> hoặc <b>NONE</b>.',
    inp='Bốn dòng: <var>a</var>, <var>b</var>, <var>c</var>, <var>d</var>.', out='BOTH, AP, GP hoặc NONE.', lim='−10⁶ ≤ a, b, c, d ≤ 10⁶',
    hints=['Số 0 rất dễ gây bẫy! Nếu a bằng 0, thì b, c và d cũng phải đều bằng 0 mới là cấp số nhân.',
           'Nếu a khác 0 thì công bội là q = b / a. Không dùng số thập phân: <code>a*c == b*b</code> và <code>a*a*d == b*b*b</code>.',
           ('Lại là hai lá cờ, nhưng xử lý các số 0 trước:',)],
    notes=['toàn số 0', 'dãy hằng', 'chia đôi', 'lật qua lật lại', 'công bội 0', 'bất ngờ ở cuối', 'cấp số cộng từ 0', 'không phải cả hai',
           'công bội là phân số', 'công bội là phân số, đi xuống', 'các số 0 rồi đến số 7', 'cấp số cộng đi qua 0', 'gần là dãy hằng',
           'xen kẽ', 'dãy hằng âm', 'dãy hằng khổng lồ', 'cấp số nhân nhân 100', 'đếm số', 'bắt đầu giống cấp số nhân',
           'các số 0 rồi đến cấp số cộng', 'các số 0 rồi đến một số âm', 'cấp số nhân toàn số âm'])
def _(a, b, c, d):
    ap = b - a == c - b == d - c
    if a == 0:
        gp = b == 0 and c == 0 and d == 0
        gs = ('Số hạng đầu là 0, và 0 × q luôn bằng 0, nên muốn là cấp số nhân thì phải toàn số 0'
              + (' (dãy này đúng là như vậy).' if gp else ' (dãy này thì không).'))
    else:
        gp = a * c == b * b and a * a * d == b * b * b
        q = Fraction(b, a)
        if gp:
            gs = f'Mỗi số hạng bằng số hạng trước nó nhân với {q}: một cấp số nhân.'
        elif b * q != c:
            gs = f'Muốn là cấp số nhân thì công bội phải là {b} ÷ {par(a)} = {q}, nhưng {par(b)} × {q} = {b * q}, không phải {c}.'
        else:
            gs = f'Muốn là cấp số nhân thì công bội phải là {q}, nhưng {par(c)} × {q} = {c * q}, không phải {d}.'
    js = f'Các bước nhảy: {b - a}, {c - b}, {d - c} ({"đều bằng nhau" if ap else "không bằng nhau hết"}).'
    ans = 'BOTH' if ap and gp else 'AP' if ap else 'GP' if gp else 'NONE'
    return ans, f'{js} {gs} Vậy đáp án là {ans}.'
