# Which lessons an exercise gets (see refs.py, which runs this file and knows r()).
# A problem takes the first five that fit, so the most special ones stand at the top; "raise" always comes last.

# ---------- famous problems and formulas ----------
r('hanoi', ids='714')
r('queens', ids='716 717')
r('magic', ids='459 468 474')
r('fib', ids='707')
r('iter', ids='715 P07')
r('back', tp='back')
r('maxsub', ids='306 391')
r('matmul', ids='471')
r('inv', ids='472')
r('det', ids='472 473')
r('nest', ids='033 034 036 037 038 039 040 748 749 750')
r('contf', ids='041 751')
r('zeros', ids='066 505')
r('root', ids='037 038 039 107 706')
r('bisect', ids='066 505 706')
r('quad', ids='065 100')
r('linear', ids='064 084')
r('system', ids='098')
r('piece', ids='096')
r('sine', ids='113')
r('cases', ids='110')
r('negexp', ids='108')
r('power', ids='010 108 739')
r('fastpow', ids='010 108 739')

# ---------- sums and series ----------
r('altern', t='alternating|signed', u=[1, 2, 3], no='exponent')
r('apsum', ids='001 077 116 702 730 042 087 089 090 015 744 070 016 071 080')
r('sumsq', ids='002 086 731')
r('teles', ids='006 015 735 744')
r('harm', ids='003 004 005 007 008 070 732 733 734 736 737')
r('taylor', ids='017 018 019 072 073 074 113 710 745 746')
r('fact', t='factorial')
r('gpsum', ids='012 117 741')
r('gp', ids='012 013 014 067 068 069 117 741 742 743')
r('dp', ids='713')
r('memo', ids='707 713')
r('term', ids='011 012 013 014 016 017 018 019 067 068 069 071 072 073 074 080 113 117')
r('mean', ids='115')
r('binsearch', ids='032 042 087 090 267 269 270')

# ---------- number theory ----------
r('perfect', t='perfect number')
r('sieve', ids='119 F17')
r('prime', t='prim(?!e mover)')
r('pow2', ids='075 166')
r('bits', ids='075 166 P04')
r('divisors', t='divisor|perfect number', no='common|largest odd|recursive odd')
r('divis', t='divisor|multiples of (three|seven)|power of 3|powers? of (three|five)', no='common')
r('gcd', t='common divisor|array gcd|array lcm|common multiple')
r('lcm', t='common multiple|array lcm|common denominator|shared denominator')
r('square', ids='032 120 163 185 208 275 360 382')
r('isqrt', ids='032 120 163 185 208 275 360 382 020 021 022 023 024 025 026 027 028 030 031 093')
r('func', u=[4])

# ---------- recursion ----------
r('sortalgo', ids='728')
r('merge', ids='728')
r('digits', t='digit|reversed', u=[10])
r('tree', tp='tree')
r('dll', ids='708')
r('rec', tp='rec')
r('term', ids='710 740 741 742 743 745 746')

# ---------- digits and text ----------
r('palin', t='palindrome|mirror order')
r('text2num', ids='S11 S12 S13 050 056 057')
r('digits', tp='digits', no='^ato|^itoa')
r('neigh', ids='060 061')
r('count', ids='173 378 384 053 054 230 231 232 233 237 238 260 279 381')
r('strcmp', ids='S03 S04')
r('files', tp='file')
r('fileerr', ids='F01 F02 F05')
r('find', ids='S09 F13 236 301 302')
r('str', ids='S01 S02 S05 S08 S09 S10')
r('strmeth', ids='S04 S06 S07 S12 F03 F04 F07 F10')
r('ord', ids='088 S04 S06 S07 S11 S12 S13 F03 F04 F07')
r('words', ids='F01 F02 F07 F08 F09 F10 F13 F18')
r('mean', ids='F18')

# ---------- conditions ----------
r('minmax', ids='082')
r('compare', ids='082 083 099 606')
r('order', ids='096 606')
r('ceildiv', ids='085')
r('divmod', ids='085 105 106 110 P04')

# ---------- fractions, polynomials, complex numbers ----------
r('opover', t='operator')
r('mixed', t='mixed')
r('cmpfrac', ids='515')
r('reduce', ids='475 506 511 512 525 530 531 779 783 785')
r('polymul', t='(monomial|polynomial) product')
r('polydiv', t='(monomial|polynomial) (quotient|remainder)')
r('deriv', t='derivative')
r('horner', ids='490 500 066 505')
r('poly', tp='poly')
r('frac', tp='frac', u=[8], no='reduce|lowest|record|compare|polynomial')
r('gcd', tp='frac', u=[8], no='polynomial|positive|negative|compare')
r('cplx', tp='cplx', no='plane points')
r('fastpow', ids='539')
r('zerodiv', ids='488 492 510 519 529 538')

# ---------- geometry ----------
r('twocirc', ids='571 573 579')
r('heron', ids='485 586')
r('tri', ids='097 485 584 585 592')
r('tricoord', ids='581 582 583 584 586 591 592')
r('sphere', t='sphere|surface area|volume', ids='580')
r('circle', t='circle|circumference|disk', ids='572')
r('line', ids='482')
r('mirror', t='reflection in')
r('abs', t='separation')
r('dist', t='distance|perimeter|interior point|two circle|two sphere', tp='geo')
r('mean', ids='587')
r('minmax', ids='588 589')
r('coords', t='plane|quadrant|point|vertex|-axis|origin|the line|centroid|separation', tp='geo', no='interior|operator|distance')
r('coords', ids='795')

# ---------- dates ----------
r('weekday', ids='D01')
r('cycle', ids='D01')
r('daynum', ids='598 600 603 604 605 599 597 104 D01')
r('leap', ids='101 102 103 104 481 593 594 596 597 598 599 600 601 602')
r('months', ids='101 102 103 104 481 597 599 600 601 602 603 604')
r('time', ids='611')
r('date', tp='date', no='quarter|leap|in a month')

# ---------- references ----------
r('names', ids='P01 P05 P08 P09 P11 S02 780 P03')
r('param', ids='P02 P05 P06 P08 P09 P12')
r('types', ids='P10 782')

# ---------- records, classes and linked lists ----------
r('llist', tp='ll')
r('lledit', t='insert|remove the head', tp='ll')
r('dataclass', c='@dataclass')
r('classm', c='@classmethod')
r('strrepr', c='def __str__|def __repr__')
r('class', c=r'^\s*class ')
r('gen', c=r'\byield\b')
r('accum', ids='787')
r('types', ids='607 610 614 615 616 617')
r('fraction', c=r'\bFraction\(', no='common denominator')

# ---------- matrices ----------
r('walk', ids='398 399 423')
r('turn', t=r'rotate \d+ degrees|reflect across|symmetric|reflections', tp='matrix')
r('diag', t='diagonal|triangle|reflections|traverse|symmetric', tp='matrix')
r('diag', ids='346 459 473')
r('around', t='local|neighbors', tp='matrix')
r('prefix2', ids='449 391')
r('column', t='column', tp='matrix')
r('column', ids='346 347 459 471 P12')
r('rotate', t='rotate (left|right|the border)|shift')
r('newgrid', ids='329 330 394 395 396 397 402 403 404 405 406 423 424 426 427 428 468 469 470 471 474')

# ---------- subarrays and neighbors ----------
r('runs', t=r'\bruns?\b|increasing sums|longest positive|best positive|decreasing subarrays|consecutive zeros')
r('subarr', t='subarray|contiguous|submatrix|overlapping|at least three|best square|target sum|runs')
r('prefix', ids='215 304 391 449')
r('ap', ids='250 091 094 089')
r('neigh', t=r'neighbor|adjacent|local|predecessor|next absolute|wave|sign changes|growing|\bincreasing|\bdecreasing|progression|constant|^row order|^column order', tp='array matrix')

# ---------- sorting ----------
r('closest', ids='175 194 448 F12')
r('partsort', ids='257 258 259 261 262 263 281 282 284 285 290 411 412 416 417 418 419 420 421 425 460 461 466 467 729')
r('merge', t='merge')
r('twoptr', tp='2p', ids='264 265')
r('sortkey', ids='280 281 282 422 464 465 174 235')
r('sort', tp='sort', no='merge|even entries first')
r('sortalgo', ids='127 099 255 256 260 262 263 729')

# ---------- hash tables ----------
r('dict', ids='230 233 304 F10 346')
r('set', t='distinct|exclusive|inclusion|first occurrences|constant')

# ---------- searching ----------
r('where', t='position', no='insert|delete|dereference')
r('first', t=r'^(first|last)\b', tp='array matrix', no='integers|position|below|minimum')
r('first', ids='162 186 F13')
r('search', t='maximum|minimum|largest|smallest|farthest|closest to|record highs|extremes|covering|^symmetric interval|best', tp='array matrix file', no='digit frequency|closest pair')
r('abs', t='absolute|farthest|closest to|symmetric interval|remove negative signs|mean pair|magnitude', no='day number')
r('gmean', t='geometric mean')
r('mean', t='mean|average', no='geometric|student')
r('zerodiv', ids='098 064 084 065 100 211 212 213 326')
r('minmax', t=r'maximum|minimum|largest|smallest|covering|extremes|saddle|sum\b|total', tp='array matrix digits', no='at least|subarray|rectangle|border|target|increasing|sums')
r('anyall', ids='124 240 241 242 243 244 245 246 247 248 249 250 251 252 253 348 349 350 351 352 353 354 355 356 357 358 359 360 361 362 363 364 316 434 451 456 457 458 190 167 725 347 060 061')

# ---------- everything else about arrays and numbers ----------
r('parity', t='even|odd|parit', no='denominators|over|power|factorial|exponent|seven')
r('round', t='nearest integers|round the matrix')
r('logic', ids='083 097 101 551 552 553 554 596 584 513 514 327 341 442 420 421 252 361 124 316 434')
r('interval', t='range|interval|between|below 100|value above|mean above', no='uppercase|diagonal')
r('counting', t=r'\bcount|frequency|rows with the most', tp='array matrix digits file', no='most frequent|frequency table|digit frequency|parity counts|exclusive')
r('counting', ids='125 217 219 220 221 224 239 254')
r('insdel', t='insert|remove|delete|maintain', tp='array matrix mem')
r('slice', ids='266 271 283 286 287 293 301 302 364 365 400 401 S08 S10 394 395 396 397 704 705 718 719 720 722 723 724 725 726 765 P03 P06')
r('compr', t='values|entries|keep|remove|flags|extract|negative|range|colors|only|parity rows|round|absolute', tp='array matrix', no='^(first|last|largest|smallest|next|above) |first$|nearest|positions?$|matrix lines?')
r('enum', t='position|rows with|columns with|rows containing', tp='array matrix', no='dereference')
r('accum', t='sum|product|total', tp='array matrix digits', no='matrix sum|neighbors|matrix product')
r('accum', tp='series', u=[5, 6, 7, 10, 14])

# ---------- the basics ----------
r('reclimit', tp='rec', no='tower|queens|tour|permutations')
r('negmod', ids='043 044 049 050 752 753 758 759 169')
r('draw', tp='draw')
r('nested', ids='109 110 111 112 174 293 294 300 215 495 503')
r('logic', ids='111 112')
r('fstr', ids='109 595 115 130 314 609')
r('join', ids='088 S02 S05 F18 595 111 112 056 057 130 131 313 105 106')
r('none', x='`none`', tp='array matrix ll file')
r('list', ids='105 106 498 499 493 494 495')
r('vars', ids='099 291 392 393 462 463')
r('divmod', ids='029 527')
r('power', ids='040 086 002 013 014 067 068 069 076 168 193 486 488 490 539')
r('bigint', t='factorial|integer power|product|cubes|squares$|fibonacci', no='monomial|polynomial|fraction|complex|mixed|matrix|neighbors|remove')
r('bigint', ids='P04 010 040')
r('for', ids='091 094 088')
r('break', ids='031 093 094 162 143 240 242')
r('while', tp='digits', u=[1, 2, 3, 10], no='read a')
r('while', ids='029 062 063 092 075 076 042 087 090 166 168 193 170 171 173 203')
r('for', tp='series', u=[1, 2, 3])
r('for', ids='009 010 020 021 022 023 024 025 026 027 028 033 034 036 037 038 039 040 041 079 088 109 120 S01')
r('accum', tp='series', u=[1, 2, 3, 4])
r('float', tp='series', u=[1, 2, 3], no='first integers|squares|cubes|factorials$|odd sum')
r('float', ids='033 034 036 037 038 039 040 065 066 098 107 113 130 314 312 543 558 569 570 577 578 484 485 585 586 587 706 748 749 750 S12 F16')
r('infnan', ids='128 312 S12 P10 430 F16')
r('math', c=r'math\.(pi|sqrt|hypot|cos|exp|log)', no='function versions')
r('dict', ids='118')
r('grid', tp='matrix')
r('grid', ids='P11 P12')
r('flat', t='read|write|order the matrix|two ways|global|traverse|even entries first|nearest two', tp='matrix')
r('print', ids='131 313 314 F01 288 289')
r('tuple', ids='099 102 103 174 186 187 293 601 602 603 606 535 536 537 538 546 547 548 549 550 562 563 564 565 588 589 712')
r('stdin', t='read|array|values|positions?|entries|matrix|list', no='recursive|a \\d-digit')
r('list', tp='array recd poly')
r('split', ids='115 099 098 100 S03 S04 P01')
r('if', tp='cond')
r('bigo', ids='127 215 304 306 728 175 010 042 087 090 119 391 449')
r('try', ids='P10 S11 S12 F05 481 593')
r('none', c=r'\bNone\b')
r('nested', tp='matrix')
r('input', u=[1, 2, 3, 4, 13])
r('stdin', u=[5, 6, 7, 8, 9, 10, 11, 12, 14])
r('compare', tp='cond')
r('for', tp='array series', u=[1, 2, 3, 4, 5, 6, 7])
r('strmeth', u=[13])

# ---------- the levels, by hand; "input" is added at the end ----------
LEVELS = '''
1 if compare | a1 if interval testing | a2 compare if testing | 2 parity divmod bigint | a3 abs compare if | a4 if abs print | a5 logic if compare
3 divis divmod negmod | 4 order if testing | a7 logic median minmax | a8 logic if compare | a16 parity divmod chess | 5 digits negmod abs
a6 time if interval | a11 coords if logic | a12 interval logic coords | a9 tri logic compare | a10 tri order logic | a13 minmax logic if
a18 if logic vars | a14 minmax order sort | a17 sort minmax print | a19 compare minmax if | a15 logic compare if | a20 cmpfrac float frac | 6 order divis if
b1 divmod divis print | b2 parity cycle if | b3 parity testing logic | 7 leap logic divis | b4 round digits divmod | 8 ceildiv divmod float
b6 greedy divmod vars | b5 digits divmod vars | 9 ceildiv divis divmod | b7 divmod compare if | 10 divis order logic | b8 cycle divmod testing
b9 divmod cycle testing | b10 divmod ceildiv print | 11 weekday cycle list | b11 divis logic compare | b12 parity divmod vars | b13 palin digits str
b14 digits sort minmax | b15 divmod minmax cycle | b16 prime divis logic | b17 leap while divis | b18 altern parity divmod | b19 cycle divmod negmod
b20 ceildiv cycle weekday | 12 time divmod fstr
13 ap compare if | c1 ap vars print | 14 ap bigint vars | c2 apcount divmod ap | c3 ap mean median | c4 ap linear divmod | 15 mean parity ap negmod
c5 ap apcount divmod | c6 ap apsum divmod | c7 apsum square bigint | 16 sort ap logic | c8 apsum divmod bigint | c9 ap divmod apcount
c10 apsum divis divmod | c11 ap divmod vars | 17 ap divis zerodiv negmod | c12 ap linear divmod | c13 ap minmax abs | c14 ap ceildiv while
c15 apsum while accum | c16 ceildiv divmod testing | c17 apsum ap divmod | c18 parity ap divmod | c19 apsum linear divmod | c20 apsum compare if
18 apsum bigint divmod
19 gp cmpfrac float | d1 gp power pow2 | d2 gp divmod vars | 20 gp power bigint | d3 pow2 gpsum bigint | d4 gp cmpfrac compare | d5 pow2 while gpsum
21 gpsum zerodiv accum | d6 while power divis | d7 while parity pow2 | 22 ap gp logic | d8 gp while bigint | d9 pct while divmod | d10 gp divmod bigint
23 gmean isqrt square | d11 gpsum zerodiv power | d12 pow2 while bits | d14 altern parity gp | d13 cycle power digits | d15 pow2 gp while
d16 gp while compare | d17 pow2 gpsum while | d18 gp while divis | d19 greedy pow2 bits | d20 pow2 while parity | 24 ap gp bigint
e1 parity logic where | e2 chess compare logic | 25 digits divis divmod | e3 chess abs minmax | e4 chess abs logic | e6 median minmax abs
e7 ceildiv divmod bigint | 26 divis divmod testing | e5 chess parity abs | e8 months leap logic | e9 months leap if | e10 digits str divmod
27 apsum divis divmod | e11 cases nested comb | e12 pigeon testing minmax | e14 abs coords vars | e13 compare abs vars | e15 parity comb divmod
28 ap linear zerodiv divis | e16 divisors parity isqrt | e17 palin while digits | e18 magic anyall minmax | 29 divis testing while | e19 crt cycle while
e20 ap gp order | 30 ap gp zerodiv logic
f1 for print | f2 for while print | f3 for while interval | f4 readn accum for | f5 readn counting compare | f6 for logic divis digits
f7 fact accum bigint | f8 readn search where | f9 altern readn parity | f10 search counting readn | f11 accum for bigint sumsq | f12 minmax accum readn
f13 apsum readn set | f14 draw for nested | f15 nested comb fstr | f16 nested print vars | f17 mean counting split float | f18 draw nested logic
f19 sumsq accum bigint | f20 search sort set split | f21 runs neigh split | f22 neigh logic counting split | f23 nested parity for join
f24 prefix minmax split | f25 nested comb dict split | f26 window prefix subarr where split
g1 until while accum break | g2 until compare break | g3 while break logic accum | g4 sim while ceildiv | g5 sim while divmod | g6 digits while str accum
g7 digits palin slice text2num | g8 accum while sumsq ansearch | g9 collatz while parity minmax | g10 digits search str count | g11 digits strmeth text2num
g12 digroot digits nested while | g13 digits slice text2num | g14 bits divmod while str | g15 bits pow2 digits text2num | g16 ansearch pow2 bits while
g17 set digits while loopelse | g18 blocks apsum isqrt while | g19 sim cycle while list | g20 loopcycle digits while set | g21 revadd palin while loopelse
g22 greedy digits divmod str | g23 kaprekar digits sort while | g24 blocks digits while | g25 greedy slice str digits | g26 blocks digits divmod while
h1 divisors divis for bigo | h2 perfect divisors accum | h3 gcd divis while bigo | h4 square isqrt while bigo | h5 prime divisors while | h6 lcm gcd while
h7 fib dp vars bigint | h8 legendre fact divmod | h9 prime func isqrt split | h10 gcd split while | h11 divisors isqrt square | h12 divisors isqrt minmax
h13 factor prime divisors while | h14 fib while vars | h15 sieve prime func counting | h16 amic divisors func | h17 primefun prime func while
h18 prime digits flag func | h19 primefun prime brute func | h20 modlaw loopcycle while loopelse | h21 divisors sieve func while | h22 square divisors isqrt factor
h23 phi gcd factor | h24 fastpow modlaw power bigint | h25 consec apsum divisors | h26 factor prime join power
i1 runs neigh search split | i2 search maxsub bigo split | i3 brute unknowns nested flag | i4 prefix accum split bigo | i5 sort comb minmax split
i6 closest sort abs split | i7 pythag brute isqrt nested | i8 narciss digits power flag | i9 minmax search split testing | i10 set first while split
i11 pascal comb list nested | i12 josephus cycle deque sim | i13 invpairs sortalgo merge nested | i14 sim split minmax for | i15 maxsub subarr prefix split
i16 union interval sort counting | i17 median abs sort split | i18 dict count sort split | i19 window twoptr subarr split | i20 heap merge set while
i21 ansearch bisect bigo split | i22 palsub palin nested subarr | i23 blocks digits divmod bigo | i24 twoptr prefix minmax split | i25 dp brute nested
i26 prefix modlaw dict subarr
'''
