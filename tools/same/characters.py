# Signs in a program that are not plain letters: in texts nothing may change, and names may be written in any language.
print("Nhập “có”", 'it’s', '‘a’', "“", '”', ["“a”", 1], len('it’s ok'), '“' == '"', '’' == "'")
print("tab	in a text", 'a	b'.split('\t'), len("	"), """a	b
	“c” ‘d’""", f'	{1}	')
print("no-break space", "a b" == 'a b', ascii("a b"), ascii('a​b'), ascii("…–—×÷≥≤≠"))
d = {'“k”': 1, '	': 2}
print(d['“k”'], d['	'], f'“{d["“k”"]}” {"’"}', f"{'“'}{2}”", f'''“{
1}”''', f'{{“{1}”}}', r"“\”", b"a	b", u'“u”', '“' "”" f'’{3}‘')
# “comment” ‘with’ signs × ≥ and a tab	here
if d:	# a tab after the colon
	print("indented with a tab")
	if	d	:	print("tabs	between", "words")
số, tên, đếm, π, naïve, 名前, имя, ª = 5, 'Ân', 3, 3.14, 1, 2, 3, 4
print(số, tên, đếm, π, naïve, 名前, имя, a if 'a' in globals() else '')
tuổi = 12  # typed with ready-made letters
tuổi += 1  # the same name, typed with a letter and separate accents
print(tuổi, tuổi, 'tuổi' == 'tuổi', len('tuổi'), len('tuổi'))
class Hộp:
    def __init__(self, rộng): self.rộng = rộng
    def mở(self, *, cửa=1): return self.rộng * cửa
h = Hộp(rộng=3)
print(h.mở(cửa=2), h.rộng, h.rộng, getattr(h, 'rộng'), Hộp.__name__, sorted(vars(h)))
ﬁn = 7
print(fin, ℯ if 'e' in globals() else 'no e', [x for x in vars() if x.startswith('fi')])
print('xin	chào'.expandtabs(4), 'A B C'.split(), 'a b'.split(' '), ' x　'.strip() == 'x')
