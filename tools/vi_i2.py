# Tiếng Việt cho Thế giới 9, Đỉnh Olympic (màn i14-i26). Xem vi() trong core.py.
from core import vi, plus, seq, chain, power
from vi_i import IN_LIST


@vi('i14', 'Cáp treo trượt tuyết', 'từng bước theo thời gian',
    story='Chiếc cáp treo cũ mỗi lần chỉ kéo được một bạn yeti. Ai đến lúc nó đang bận thì phải xếp hàng chờ. May mà có trà nóng!',
    task='Đọc <var>n</var>, rồi mỗi bạn yeti một dòng, theo thứ tự đến: phút mà bạn ấy <b>đến</b>, và <b>chuyến đi</b> của bạn ấy kéo dài bao nhiêu phút. '
         'In ra <b>tổng</b> số phút chờ của tất cả các bạn, và phút mà chuyến cuối cùng kết thúc.',
    inp='Đầu tiên là <var>n</var>, rồi <var>n</var> dòng, mỗi dòng hai số.', out='Hai số nguyên.', lim='1 ≤ n ≤ 100, 0 ≤ phút đến ≤ 10⁶, 1 ≤ chuyến đi ≤ 1000',
    hints=['Bạn chỉ cần nhớ một điều về cáp treo: phút mà nó <b>rảnh</b> trở lại.',
           ('Bạn yeti nào đến quá sớm thì chờ đến lúc đó. Còn nếu bạn ấy đến muộn hơn thì cáp treo phải chờ!',)],
    notes=['chỉ có một bạn yeti', 'ba người bạn đến cùng lúc', 'một hàng dài', 'không ai phải chờ', 'hai lần vừa kịp lúc', 'rất muộn', 'cả một buổi sáng'])
def _(n, *a):
    free, waits, rides = 0, [], []
    for arrive, ride in zip(a[::2], a[1::2]):
        start = max(free, arrive)
        waits.append(start - arrive)
        free = start + ride
        rides.append(f'{start} → {free}')
    w = sum(waits)
    if n == 1:
        return (w, free), f'Bạn yeti không phải chờ. Chuyến đi kéo dài từ phút {a[0]} đến phút {free}.'
    return (w, free), f'Các chuyến đi: {chain(rides, ", ", 5)}. ' + (f'Các bạn yeti chờ {" + ".join(map(str, waits)) if n <= 8 else chain(waits, " + ", 6)} = {w} phút.' if w else 'Không ai phải chờ.')


@vi('i15', 'Đường trượt tuyệt nhất', 'đoạn tốt nhất',
    story='Mỗi phần của sườn dốc đều có điểm: điểm cộng cho chỗ nhảy và khúc cua, điểm trừ cho băng và đá. Bạn được chọn nơi bắt đầu và nơi kết thúc!',
    task='Đọc điểm của <var>n</var> phần. Hãy chọn một số phần liền nhau, ít nhất một phần. In ra tổng điểm lớn nhất có thể.',
    inp=IN_LIST, out='Một số nguyên.', lim='1 ≤ n ≤ 500, −10⁹ ≤ điểm ≤ 10⁹',
    hints=['Bạn có thể thử mọi điểm bắt đầu và mọi điểm kết thúc. Nhưng có một ý tưởng tuyệt vời chỉ cần một vòng lặp!',
           'Hãy trượt xuống dốc và ở mỗi phần tự hỏi: đi tiếp đường trượt của mình, hay bắt đầu một đường mới ngay tại đây? Chỉ nên đi tiếp nếu đường trượt đến lúc này có nhiều hơn 0 điểm.',
           ('Viết bằng code:',)],
    notes=['bạn buộc phải lấy nó', 'lấy tất cả', 'chỉ một phần là tốt nhất', 'chịu thiệt một chút vẫn đáng', 'số không vẫn hơn điểm trừ', 'những cú nhảy khổng lồ', 'phần cuối không quan trọng', 'một sườn dốc rất dài'])
def _(n, *a):
    best, at, start, run = a[0], (0, 0), 0, a[0]
    for i in range(1, n):
        if run > 0:
            run += a[i]
        else:
            run, start = a[i], i
        if run > best:
            best, at = run, (start, i)
    i, j = at
    if n == 1:
        return best, f'Chỉ có một phần, và bạn phải lấy ít nhất một phần: {best}.'
    if best < 0:
        return best, f'Phần nào cũng bị điểm trừ, nên chỉ lấy phần ít thiệt nhất: {best}.'
    if i == j:
        return best, f'Chỉ riêng phần {i + 1} là đường trượt tốt nhất: {best}. Các phần bên cạnh không giúp thêm được gì.'
    return best, f'Đường trượt tốt nhất đi từ phần {i + 1} đến phần {j + 1}: {plus(a[i:j + 1])} = {best}.'


@vi('i16', 'Đường hầm trong tuyết', 'đánh dấu trong danh sách',
    story='Các bạn yeti đào đường hầm qua một bức tường tuyết dài. Ai cũng đào ở đâu đó, và có những bạn đào đúng chỗ đã có đường hầm rồi!',
    task='Bức tường có các mét từ 1 đến 1000. Đọc <var>n</var>, rồi mỗi đường hầm một dòng: mét đầu tiên <var>a</var> và mét cuối cùng <var>b</var>. In ra cuối cùng có bao nhiêu mét tường đã được đào.',
    inp='Đầu tiên là <var>n</var>, rồi <var>n</var> dòng với <var>a</var> và <var>b</var>.', out='Một số nguyên.', lim='1 ≤ n ≤ 100, 1 ≤ a ≤ b ≤ 1000',
    hints=['Cộng các độ dài lại là chưa đủ: một mét được đào hai lần chỉ tính một lần.',
           'Hãy tạo một danh sách có một chỗ cho mỗi mét. Lúc đầu, tất cả đều là <code>False</code>.',
           ('Mỗi đường hầm đánh dấu các mét của mình. Cuối cùng, bạn đếm các dấu.',)],
    notes=['đường hầm dài một mét', 'cả bức tường', 'đường hầm này nằm trong đường hầm kia', 'sát cạnh nhau', 'chung nhau một mét', 'không theo thứ tự', 'tám đường hầm'])
def _(n, *a):
    spans, parts = sorted(zip(a[::2], a[1::2])), []
    for x, y in spans:
        if parts and x <= parts[-1][1] + 1:
            parts[-1][1] = max(parts[-1][1], y)
        else:
            parts.append([x, y])
    sizes = [y - x + 1 for x, y in parts]
    c, t = sum(sizes), sum(y - x + 1 for x, y in spans)
    show = [f'{x} đến {y}' if x < y else str(x) for x, y in parts]
    text = f'Đã đào: {chain(show, ", ", 5)}. ' + (f'Tất cả là {" + ".join(map(str, sizes))} = {c} mét.' if 1 < len(sizes) <= 7 else f'Tất cả là {c} mét.')
    return c, text + (f' Tổng các độ dài là {t}, nhưng có những mét được đào nhiều hơn một lần.' if t > c else '')


@vi('i17', 'Ngôi nhà gặp mặt', 'người ở chính giữa',
    story='<var>n</var> người bạn sống dọc theo một con đường thẳng. Họ muốn xây một ngôi nhà để tất cả gặp nhau. Không ai muốn đi bộ xa cả!',
    task='Đọc nơi ở của các bạn, tính bằng mét: 0 là chỗ cây thông lớn, số dương ở bên phải cây, số âm ở bên trái. Ngôi nhà có thể đứng ở bất cứ đâu trên đường. In ra <b>tổng</b> nhỏ nhất có thể của mọi quãng đường đến ngôi nhà.',
    inp=IN_LIST, out='Một số nguyên.', lim='1 ≤ n ≤ 100, −10⁶ ≤ mỗi nơi ở ≤ 10⁶',
    hints=['Ngôi nhà ở giữa bạn đầu tiên và bạn cuối cùng? Hay ở vị trí trung bình? Hãy thử với 0, 0 và 100: ngôi nhà ở 0 cho tổng 100, ở 50 cho tổng 150!',
           'Nếu bên phải ngôi nhà có nhiều bạn hơn bên trái thì nên dời nó sang phải. Vậy nó nên đứng ở đâu? Ở nơi hai bên bằng nhau: chỗ của bạn đứng <b>chính giữa hàng</b>.',
           ('Các bạn không đến theo thứ tự, nên hãy sắp xếp trước.',)],
    notes=['một người bạn xây ở nhà mình', 'ở đâu giữa hai bạn cũng được', 'hai bạn sống cùng một chỗ', 'một bạn sống rất xa', 'không theo thứ tự', 'hai nhóm bạn', 'cả làng', 'một trăm bạn dọc cả con đường',
           'ở hai bên cây thông', 'tất cả đều ở bên trái', 'một bạn sống ngay chỗ cây thông', 'xa nhau hết mức có thể'])
def _(n, *a):
    b = sorted(a)
    hut = b[n // 2]
    ways = [abs(x - hut) for x in b]
    if n == 1:
        return 0, 'Ngôi nhà đứng ngay chỗ người bạn đó sống, nên không ai phải đi bộ.'
    if not sum(ways):
        return 0, f'Tất cả đều sống ở {hut}. Nếu ngôi nhà đứng ở đó thì không ai phải đi bộ.'
    where = f'Chỗ tốt nhất là chỗ của bạn ở chính giữa, tại {hut}' if n % 2 else f'Chỗ nào từ {b[n // 2 - 1]} đến {hut} cũng tốt như nhau, ví dụ {hut}' if b[n // 2 - 1] < hut else f'Chỗ tốt nhất là {hut}, ở chính giữa hàng'
    return sum(ways), f'Theo thứ tự, các bạn sống ở {seq(b)}. {where}: {" + ".join(map(str, ways)) if n <= 8 else chain(ways, " + ", 6)} = {sum(ways)}.'


@vi('i18', 'Con số được yêu thích', 'đếm bằng từ điển',
    story='Các bạn yeti chọn một con số cho lá cờ của đội. Ai cũng hô to con số mình yêu thích, còn huấn luyện viên Yeti ghi lại thành danh sách.',
    task='Đọc <var>n</var> số. In ra số xuất hiện <b>nhiều lần nhất</b>, và nó xuất hiện bao nhiêu lần. Nếu có nhiều số xuất hiện nhiều như nhau thì số <b>nhỏ nhất</b> trong đó thắng.',
    inp=IN_LIST, out='Hai số nguyên: con số đó, và số lần nó xuất hiện.', lim='1 ≤ n ≤ 1000, −10⁹ ≤ mỗi số ≤ 10⁹',
    hints=['Bạn có thể đếm từng số với <code>a.count(x)</code>. Danh sách ngắn thì được, nhưng mỗi lần đếm Python lại phải đi qua cả danh sách.',
           'Tốt hơn: một <b>từ điển</b> nhớ xem đến lúc này mỗi số đã xuất hiện bao nhiêu lần: <code>count[x] = count.get(x, 0) + 1</code>.',
           ('Đi qua các số khác nhau từ nhỏ đến lớn. Khi đó số đến sau chỉ thắng nếu nó xuất hiện <b>nhiều hơn</b>.',)],
    notes=['chỉ có một số', 'số nào cũng xuất hiện một lần', 'mọi người đều đồng ý', 'ba số được yêu thích như nhau', 'số không cũng có thể thắng', 'một số rất lớn', 'mười hai bạn yeti', 'số nhỏ hơn đến sau',
           'số âm thì nhỏ hơn', 'hòa nhau ở dưới số 0', 'trừ bốn không phải là bốn'])
def _(n, *a):
    c = max(a.count(x) for x in set(a))
    best = sorted(x for x in set(a) if a.count(x) == c)
    b = best[0]
    if n == 1:
        return (b, 1), f'Chỉ có một số, là {b}.'
    if c == 1:
        return (b, 1), f'Số nào cũng chỉ xuất hiện một lần, nên số nhỏ nhất thắng: {b}.'
    if len(best) > 1:
        return (b, c), f'Các số {seq(best)} đều xuất hiện {c} lần. {b} là số nhỏ nhất trong đó.'
    return (b, c), f'{b} xuất hiện {c} lần. Không số nào khác xuất hiện nhiều như vậy.'


@vi('i19', 'Người tuyết khổng lồ', 'cửa sổ trượt',
    story='Các bạn yeti đắp một người tuyết khổng lồ. Một hàng dài những quả cầu tuyết đang chờ, trên mỗi quả có ghi cân nặng. Các bạn chỉ lăn đi những quả nằm <b>cạnh nhau</b>.',
    task='Đọc <var>n</var>, cân nặng <var>s</var> cần có, và cân nặng của <var>n</var> quả cầu tuyết. In ra số quả ít nhất nằm liền nhau mà cộng lại nặng ít nhất là <var>s</var>. '
         'Nếu tất cả cộng lại vẫn quá nhẹ, in <b>NONE</b>.',
    inp='Ba dòng: <var>n</var>, rồi <var>s</var>, rồi <var>n</var> cân nặng cách nhau bằng dấu cách.', out='Một số nguyên hoặc NONE.', lim='1 ≤ n ≤ 500, 1 ≤ s ≤ 10⁹, 1 ≤ mỗi cân nặng ≤ 10⁹',
    hints=['Bạn có thể bắt đầu ở từng quả và cộng thêm các quả bên phải cho đến khi đủ nặng. Cách này cần hai vòng lặp.',
           'Bây giờ hãy tưởng tượng một <b>cửa sổ</b> trượt dọc theo hàng. Ở phía trước, các quả mới đi vào. Chừng nào cửa sổ còn đủ nặng, bạn được bỏ bớt quả ở phía sau.',
           ('Mỗi quả đi vào một lần và đi ra nhiều nhất một lần. Vì vậy cách này rất nhanh, dù có hai vòng lặp.',)],
    notes=['một quả là vừa đủ', 'một quả thì quá nhẹ', 'cần tất cả các quả', 'quả nào cũng được', 'các quả nặng không nằm cạnh nhau', 'ở cuối thì tốt hơn', 'những quả cầu khổng lồ', 'một hàng rất dài'])
def _(n, s, *a):
    best, at, i, t = n + 1, None, 0, 0
    for j in range(n):
        t += a[j]
        while t >= s:
            if j - i + 1 < best:
                best, at = j - i + 1, i
            t -= a[i]
            i += 1
    if at is None:
        return 'NONE', f'Tất cả các quả cộng lại nặng {sum(a)}, nhỏ hơn {s}.' if n > 1 else f'Quả duy nhất nặng {a[0]}, nhỏ hơn {s}.'
    if best == 1:
        x = a[at]
        return 1, f'Một quả là đủ: {x} ≥ {s}.' if x > s else f'Một quả là đủ: nó nặng đúng {s}.'
    w = a[at:at + best]
    return best, f'{plus(w)} = {sum(w)} là đủ: {best} quả nằm cạnh nhau. Với ít quả liền nhau hơn thì không bao giờ đạt đến {s}.'


@vi('i20', 'Gạch băng', 'số tiếp theo của dãy',
    story='Cung điện băng được xây từ những số chỉ có các thừa số nguyên tố 2, 3 và 5. Dãy gạch bắt đầu bằng 1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, … Không có số 7 và số 14, cũng không có số 11.',
    task='Đọc <var>n</var>. In ra số thứ <var>n</var> của dãy này.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='1 ≤ n ≤ 1000',
    hints=['Để kiểm tra một số, hãy chia nó cho 2 chừng nào còn chia hết, rồi cho 3, rồi cho 5. Nếu còn lại 1 thì số đó thuộc dãy. Nhưng số thứ 1000 lớn hơn 50 triệu: kiểm tra từng số thì quá lâu!',
           'Thay vào đó, hãy tự tạo dãy số! Mọi số trừ số 1 đều là một số nhỏ hơn trong dãy <b>nhân với 2, 3 hoặc 5</b>.',
           ('Với số 2, số 3 và số 5, hãy nhớ xem số nào trong dãy đang đến lượt được nhân. Tích nhỏ nhất trong ba tích sẽ vào dãy.',)],
    notes=['viên gạch đầu tiên', 'sáu số đầu rất dễ', 'mười viên gạch', 'một bức tường nhỏ', 'một trăm viên gạch', 'nửa cung điện', 'cả cung điện'])
def _(n):
    r, a, b, c = [1], 0, 0, 0
    while len(r) < n:
        x = min(r[a] * 2, r[b] * 3, r[c] * 5)
        r.append(x)
        a, b, c = a + (x == r[a] * 2), b + (x == r[b] * 3), c + (x == r[c] * 5)
    x = y = r[-1]
    if n == 1:
        return 1, 'Dãy số bắt đầu bằng 1.'
    f = []
    for p in (2, 3, 5):
        k = 0
        while y % p == 0:
            y //= p
            k += 1
        if k:
            f.append(power(p, k))
    return x, f'Dãy số là {seq(r, 10)}. ' + (f'{x} = {" × ".join(f)} là số thứ {n}.' if len(f) > 1 or not f[0] == str(x) else f'{x} là số thứ {n}.')


@vi('i21', 'Cắt dây', 'đi tìm đáp án',
    story='Mỗi bạn leo núi cần một đoạn dây, và mọi đoạn phải dài bằng nhau. Bạn được cắt dây, nhưng không bao giờ được nối hai đoạn lại. Như vậy nguy hiểm lắm!',
    task='Đọc số sợi dây <var>n</var>, số bạn leo núi <var>k</var>, và độ dài của các sợi dây tính bằng mét. In ra độ dài lớn nhất, là số mét nguyên, để bạn nào cũng có một đoạn. '
         'Nếu ngay cả 1 mét cũng không được, in 0.',
    inp='Ba dòng: <var>n</var>, rồi <var>k</var>, rồi <var>n</var> độ dài cách nhau bằng dấu cách.', out='Một số nguyên.', lim='1 ≤ n ≤ 100, 1 ≤ k ≤ 10⁹, 1 ≤ mỗi độ dài ≤ 10⁹',
    hints=['Với một độ dài <var>x</var> cố định thì dễ: sợi dây dài <var>r</var> cho <code>r // x</code> đoạn. Hãy cộng chúng lại và so sánh với <var>k</var>.',
           'Thử mọi độ dài thì quá lâu: có thể có đến một tỉ. Nhưng nếu 4 mét được thì 3 mét cũng được. Vì vậy bạn có thể tìm như trong màn Đoán số của tôi: luôn thử số ở giữa!',
           ('<var>low</var> luôn được, <var>high</var> luôn không được. Đáp án nằm giữa hai số đó.',)],
    notes=['một sợi dây, một bạn leo núi', 'còn thừa một mẩu dây', 'không cần cắt', 'mỗi đoạn một mét', 'thiếu đúng một đoạn', 'chỉ sợi dài nhất mới đáng kể', 'mười một bạn leo núi', 'một tỉ bạn leo núi', 'những sợi dây khổng lồ'])
def _(n, k, *a):
    lo, hi = 0, max(a) + 1
    while hi - lo > 1:
        x = (lo + hi) // 2
        if sum(r // x for r in a) >= k:
            lo = x
        else:
            hi = x
    add = lambda x: ' + '.join(str(r // x) for r in a) if n <= 7 else chain([r // x for r in a], ' + ', 5)
    if lo == 0:
        return 0, f'Tất cả các sợi dây cộng lại chỉ dài {sum(a)} mét. Như vậy không đủ cho {k} đoạn dài 1 mét.'
    if n == 1:
        return lo, f'{a[0]} // {lo} = {a[0] // lo} đoạn: đủ. Với {lo + 1} mét thì chỉ còn {a[0] // (lo + 1)}.'
    return lo, f'Với {lo} mét thì có {add(lo)} = {sum(r // lo for r in a)} đoạn, đủ cho {k} bạn. Với {lo + 1} mét thì chỉ còn {sum(r // (lo + 1) for r in a)}.'


@vi('i22', 'Những lá cờ soi gương', 'từ giữa ra hai phía',
    story='Một dây cờ dài treo trên sườn núi, trên mỗi lá cờ có một số. Có những đoạn nhìn từ trái và từ phải đều giống nhau, cứ như có một tấm gương ở giữa.',
    task='Đọc các số trên <var>n</var> lá cờ. In ra độ dài của đoạn dài nhất gồm các lá cờ liền nhau mà đọc từ hai phía đều giống nhau.',
    inp=IN_LIST, out='Một số nguyên.', lim='1 ≤ n ≤ 500, −100 ≤ mỗi số ≤ 100',
    hints=['Một lá cờ thì nhìn từ hai phía luôn giống nhau, nên đáp án ít nhất là 1.',
           'Tấm gương nào cũng có điểm giữa. Hãy bắt đầu ở đó, rồi cùng lúc đi một bước sang trái và một bước sang phải, chừng nào hai lá cờ còn giống nhau.',
           ('Cẩn thận: điểm giữa có thể nằm <b>trên</b> một lá cờ (1 2 1) hoặc nằm <b>giữa</b> hai lá cờ (1 2 2 1). Vì vậy hãy thử cả hai.',)],
    notes=['chỉ một lá cờ', 'tấm gương chẵn nhỏ nhất', 'điểm giữa nằm giữa hai lá cờ', 'mọi lá cờ đều giống nhau', 'ở tận cuối', 'cả dây cờ', 'gương lồng trong gương', 'ở giữa dây cờ', 'một dây cờ rất dài',
           'số 0 ở chính giữa', 'dấu trừ cũng được tính', 'số 5 và số −5 khác nhau'])
def _(n, *a):
    best, at = 1, 0
    for m in range(n):
        for s in (m, m + 1):
            i, j = m, s
            while i >= 0 and j < n and a[i] == a[j]:
                i, j = i - 1, j + 1
            if j - i - 1 > best:
                best, at = j - i - 1, i + 1
    if n == 1:
        return 1, 'Một lá cờ thì nhìn từ hai phía luôn giống nhau.'
    if best == 1:
        return 1, 'Ở đây không có hai lá cờ nào soi gương nhau, nên chỉ còn một lá cờ: 1.'
    w = ' '.join(map(str, a[at:at + best]))
    return best, f'Các lá cờ {w if best <= 12 else w[:23] + " …"} đọc từ hai phía đều giống nhau: {best} lá cờ.' + (' Đó là cả dây cờ.' if best == n else '')


@vi('i23', 'Sơn chữ số 1', 'từng hàng một',
    story='Trên đường lên đỉnh có những tấm biển mang số 1, 2, 3, … đến <var>n</var>. Huấn luyện viên Yeti sơn tất cả, và chữ số 1 nào cũng phải có màu vàng. Cần bao nhiêu sơn vàng?',
    task='Đọc <var>n</var>. In ra chữ số 1 được viết bao nhiêu lần nếu bạn viết mọi số từ 1 đến <var>n</var>.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='0 ≤ n ≤ 10⁹',
    hints=['Với 13, chữ số 1 nằm trong 1, 10, 11, 12 và 13. Số 11 có hai chữ số 1, nên đáp án là 6.',
           'Không thể xem từng số trong một tỉ số. Thay vào đó, mỗi lần hãy xem một <b>hàng</b>! Hàng đơn vị là 1 bao nhiêu lần? Cứ mười số thì một lần. Còn hàng chục? Cứ một trăm số thì mười lần: 10 đến 19, 110 đến 119, …',
           'Lấy hàng chục (<var>place</var> = 10) của 2345. Đứng trước nó là 23, nên có 23 trăm đầy đủ, mỗi trăm có 10 chữ số 1 màu vàng. Chữ số ở đó là 4, lớn hơn 1, nên 2310 đến 2319 cũng có đủ: thêm 10 nữa.',
           ('Nếu chính chữ số đó là 1 thì nhóm cuối cùng chưa đầy đủ: nó có <var>right</var> + 1 số.',)],
    notes=['tấm biển đầu tiên', 'mười tấm biển', 'hai chữ số 1 trên một tấm biển', 'mọi số có hai chữ số', 'một trăm tấm biển', 'chỗ nào cũng có số 1', 'có số không ở giữa', 'gần hai mươi nghìn', 'một tỉ tấm biển',
           'không có tấm biển nào'])
def _(n):
    parts, p = [], 1
    while p <= n:
        d = n // p % 10
        parts.append(n // (p * 10) * p + (p if d > 1 else n % p + 1 if d == 1 else 0))
        p *= 10
    names = ['đơn vị', 'chục', 'trăm']
    if n == 0:
        return 0, 'Không có tấm biển nào, nên không có chữ số 1 nào được viết: 0.'
    if n < 10:
        return 1, 'Chỉ có chính số 1 là có chữ số 1.'
    c = sum(parts)
    if len(parts) <= 3:
        return c, 'Chữ số 1 màu vàng ở ' + ', '.join(f'hàng {names[i]}: {x}' for i, x in enumerate(parts)) + f'. Tổng cộng {c}.'
    return c, f'Từng hàng một, từ phải sang trái: {" + ".join(map(str, parts)) if len(parts) <= 10 else chain(parts, " + ", 6)} = {c}.'


@vi('i24', 'Tuyết tan', 'chỗ cao nhất ở hai phía',
    story='Mùa xuân đến, tuyết tan. Nước đọng lại trong những chỗ trũng giữa các tảng đá. Huấn luyện viên Yeti muốn biết: các hồ nước sẽ lớn đến đâu? (Có chỗ nằm dưới mực nước biển, nên độ cao của nó là số âm.)',
    task='Ngọn núi được chia thành <var>n</var> chỗ, mỗi chỗ rộng 1 mét. Đọc độ cao của chúng. In ra có bao nhiêu ô nước đọng lại trên núi. Ở đầu bên trái và đầu bên phải, nước chảy đi mất.',
    inp=IN_LIST, out='Một số nguyên.', lim='1 ≤ n ≤ 100, −10⁶ ≤ mỗi độ cao ≤ 10⁶',
    hints=['Hãy nhìn vào một chỗ duy nhất. Nước ở đó dâng cao đến đâu? Điều đó phụ thuộc vào <b>tảng đá cao nhất bên trái</b> và <b>tảng đá cao nhất bên phải</b>. Tảng thấp hơn trong hai tảng quyết định.',
           ('<code>max(a[:i + 1])</code> là tảng đá cao nhất tính đến chỗ <var>i</var>, còn <code>max(a[i:])</code> là tảng cao nhất kể từ chỗ <var>i</var>.',)],
    notes=['chỉ một tảng đá', 'không có chỗ cho nước', 'một cái hố sâu', 'hai hồ nước ở độ cao khác nhau', 'ngọn núi không có chỗ trũng', 'mặt đất bằng phẳng', 'một hồ nước khổng lồ', 'nhiều hồ nước nhỏ',
           'tất cả đều dưới mực nước biển', 'một cái hố dưới mực nước biển', 'quanh số 0',
           'dưới mực nước biển, tảng đá cao nhất ở bên trái'])
def _(n, *a):
    w = [min(max(a[:i + 1]), max(a[i:])) - a[i] for i in range(n)]
    t = sum(w)
    if n < 3:
        return 0, 'Hồ nước cần có đá ở cả hai bên, nên phải có ít nhất 3 chỗ. Nước chảy đi hết.'
    if not t:
        return 0, 'Không có chỗ trũng nào giữa hai tảng đá cao hơn, nên nước chảy đi hết.'
    at = [(i + 1, x) for i, x in enumerate(w) if x]
    show = [f'chỗ {i}: {x}' for i, x in at]
    return t, f'Nước đọng ở {chain(show, ", ", 6)}.' + (f' Tổng cộng {t}.' if len(at) > 1 else '')


@vi('i25', 'Sô-cô-la nóng', 'xây dần từ số nhỏ',
    story='Trong nhà nghỉ trên đỉnh núi, ai cũng được uống sô-cô-la nóng. Bạn có bao nhiêu đồng xu loại 1, 2, 5 và 10 cũng được. Có bao nhiêu cách trả tiền?',
    task='Đọc giá tiền <var>n</var>. In ra có bao nhiêu cách khác nhau để trả đúng <var>n</var> bằng các đồng xu 1, 2, 5 và 10. <b>Thứ tự</b> của các đồng xu không quan trọng: 2 + 1 và 1 + 2 là cùng một cách.',
    inp='Một số nguyên <var>n</var>.', out='Một số nguyên.', lim='1 ≤ n ≤ 10⁴',
    hints=['Với 5 có 4 cách: 5, hoặc 2 + 2 + 1, hoặc 2 + 1 + 1 + 1, hoặc 1 + 1 + 1 + 1 + 1.',
           'Ba vòng lặp cho đồng 2, đồng 5 và đồng 10 thì được với giá nhỏ, nhưng với 10 000 thì quá lâu. Hãy bắt đầu từ số nhỏ: một danh sách <code>ways</code>, trong đó <code>ways[x]</code> là số cách trả <var>x</var>.',
           'Đầu tiên bạn chỉ được dùng đồng 1: khi đó giá nào cũng có đúng 1 cách. Bây giờ thêm đồng 2: mỗi giá <var>x</var> có thêm các cách của <var>x</var> − 2, kèm một đồng 2 nữa. Rồi đến đồng 5, và đồng 10.',
           ('Có một cách để trả 0: không dùng đồng xu nào.',)],
    notes=['giá nhỏ nhất', 'một đồng hoặc hai đồng', 'chưa dùng được đồng 5', 'hơn mười một chút', 'một cốc đắt tiền', 'gần giá cao nhất', 'sô-cô-la cho tất cả các bạn yeti'])
def _(n):
    steps, w = [], [1] + [0] * n
    for c in (1, 2, 5, 10):
        for x in range(c, n + 1):
            w[x] += w[x - c]
        steps.append(w[n])
    if n <= 6:
        ways = sorted((sorted([5] * f + [2] * t + [1] * (n - 5 * f - 2 * t), reverse=True) for f in range(n // 5 + 1) for t in range((n - 5 * f) // 2 + 1)), reverse=True)
        return w[n], f'{w[n]} cách: ' + ', '.join(' + '.join(map(str, x)) for x in ways) + '.'
    return w[n], f'Chỉ với đồng 1 thì có 1 cách. Thêm đồng 2 thì có {steps[1]}, thêm đồng 5 thì có {steps[2]}, và thêm đồng 10 thì có {steps[3]}.'


@vi('i26', 'Cánh cổng Olympic', 'trùm cuối · số dư bằng nhau',
    story='Trùm cuối! Trên đỉnh cao nhất là Cánh cổng Olympic bằng vàng. Trên cổng có một hàng số dài, và nó chỉ mở cho bậc thầy thật sự về vòng lặp. Huấn luyện viên Yeti thì thầm: “Hãy nghĩ đến số dư!”',
    task='Đọc <var>n</var>, <var>k</var>, và <var>n</var> số. Một đoạn gồm một hoặc nhiều số nằm liền nhau. In ra có bao nhiêu đoạn có tổng chia hết cho <var>k</var>.',
    inp='Ba dòng: <var>n</var>, rồi <var>k</var>, rồi <var>n</var> số cách nhau bằng dấu cách.', out='Một số nguyên.', lim='1 ≤ n ≤ 1000, 1 ≤ k ≤ 10⁹, −10⁹ ≤ mỗi số ≤ 10⁹',
    hints=['Với hai vòng lặp, bạn có thể bắt đầu ở từng số và đi sang phải, vừa đi vừa cộng. Với 1000 số thì có nửa triệu đoạn: cách đó vẫn còn kịp. Thêm vòng lặp thứ ba thì quá nhiều!',
           'Bây giờ là mẹo của bậc thầy. Hãy cộng các số từ đầu, và sau mỗi số thì ghi lại số dư. Với 1 2 3 4 5 và 3, bạn được: 0 (chưa có gì), 1, 0, 0, 1, 0.',
           'Nếu cùng một số dư xuất hiện hai lần thì tổng của các số <b>nằm giữa</b> hai chỗ đó chia hết cho <var>k</var>. Vậy mỗi cặp số dư bằng nhau là một đoạn!',
           ('Với mỗi số dư, hãy đếm xem nó đã xuất hiện bao nhiêu lần. Từ điển rất hợp cho việc này.',)],
    notes=['một số chia hết', 'một số không chia hết', 'số nào cũng chia hết cho 1', 'số không thì luôn chia hết', 'số âm', 'những số khổng lồ', 'tám số', 'cả cánh cổng'])
def _(n, k, *a):
    seen, r, c, rs = {0: 1}, 0, 0, [0]
    for x in a:
        r = (r + x) % k
        c += seen.get(r, 0)
        seen[r] = seen.get(r, 0) + 1
        rs.append(r)
    if n == 1:
        return c, f'{a[0]} chia hết cho {k}, nên đoạn duy nhất này được tính.' if c else f'{a[0]} không chia hết cho {k}: số dư là {a[0] % k}. Vậy không có đoạn nào.'
    text = f'Các số dư của tổng cộng dồn là {seq(rs, 10)}. '
    if not c:
        return 0, text + 'Tất cả đều khác nhau, nên không có đoạn nào.'
    twice = sorted((x for x in seen.items() if x[1] > 1), key=lambda x: (-x[1], x[0]))
    if len(twice) == 1:
        x, m = twice[0]
        return c, text + f'Số dư {x} xuất hiện {m} lần, và mỗi cặp là một đoạn: {c}.'
    return c, text + 'Các cặp số dư bằng nhau: ' + ' + '.join(str(m * (m - 1) // 2) for _, m in sorted(twice)[:10]) + (' + …' if len(twice) > 10 else '') + f' = {c} đoạn.'
