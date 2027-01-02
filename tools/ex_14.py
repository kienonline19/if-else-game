"""Unit 14. Text files and data processing."""
from ex_05 import ONE as PASS, best, one, prime
from ex_08 import SHOW
from ex_09 import N30, WHY, parts, spread
from ex_core import S
from ex_read import records
from ex_wrong import wrong_records

L = 'L is the number of characters, at most 10,000. '
LONG = {'tpl': 'Start\n⟦r,{n},Red fox-42, jumps over 7 lazy dogs!\n⟧\nThe End', 'max': 260}
TEXT = [('', 'Only punctuation and digits', '?!\n42 - 17.\n;;'), ('', 'Spaces and blank lines inside', 'a  b\n\n\n  c'), ('one', 'A single line break between two letters', 'a\nB')]


def text(xid, topics, sols, diff='E', edges=TEXT, bad=(), big=LONG, **kw):
    S(xid, diff, topics, sols, text=True, real=False, edges=edges, bad=bad, big=big, **kw)


COPY = L + 'It goes through the text a fixed number of times. The text in memory and the file hold L characters each.'
text('F01', 'file,string', [('Read it as a whole', 'print(text or "EMPTY")\n', 'O(L)', 'O(L)', L + 'Reading and printing take one step for each character. The text holds them all.'),
                            ('Read it line by line', '''with open("data.txt", "w") as f:       # first store the input in a file
    f.write(text)

empty = True
with open("data.txt") as f:            # the file closes by itself at the end of the block
    for line in f:                     # each line still has its line break
        print(line, end="")
        empty = False
print("EMPTY" if empty else "")
''', 'O(L)', 'O(L)', L + 'Going through a file line by line keeps only one line in memory at a time, which matters for large files. Here the input is in memory anyway.')])
SOURCE = '''with open("source.txt", "w") as f:     # first store the input in a file
    f.write(text)

'''
text('F02', 'file,string', ('Copy line by line', SOURCE + '''with open("source.txt") as source, open("copy.txt", "w") as copy:
    for line in source:
        copy.write(line)

with open("copy.txt") as f:
    print(f.read() or "EMPTY")
''', 'O(L)', 'O(L)', COPY))
text('F03', 'file,string', ('Read, change, write back', SOURCE.replace('source', 'data') + '''with open("data.txt") as f:
    content = f.read()
with open("data.txt", "w") as f:       # "w" empties the file before writing
    f.write(content.upper())           # upper() changes only letters

with open("data.txt") as f:
    print(f.read() or "EMPTY")
''', 'O(L)', 'O(L)', COPY))
text('F04', 'file,string', ('Convert only what is printed', SOURCE.replace('source', 'data') + '''with open("data.txt") as f:            # opened for reading, so the file cannot change
    print(f.read().upper() or "EMPTY")
''', 'O(L)', 'O(L)', COPY))
text('F05', 'file,cond', ('Look at the status line first', '''if status == "MISSING":
    print("MISSING")
elif content == "":
    print("EMPTY")
else:
    print("DATA")
''', 'O(L)', 'O(L)', L + 'Splitting off the first line takes one step for each character. The three tests take a fixed number of steps.'),
     edges=[('', 'The file contains the word MISSING', 'PRESENT\nMISSING'), ('', 'The file contains the word EMPTY', 'PRESENT\nEMPTY'), ('one', 'One character', 'PRESENT\n.')], big={'tpl': 'PRESENT\n⟦r,{n},Red fox-42, jumps over 7 lazy dogs!\n⟧End', 'max': 260})
one('F06', 'print(*(a or ["EMPTY"]))\n', topics='file,array', title='Read the count, then the entries', space='O(n)', why='Reading and printing take one step for each of the n entries. The list holds them all.')
COUNT = L + 'One step for each character. '
text('F07', 'file,string,count', ('Test every character', '''count = 0
for c in text:
    if "a" <= c <= "z" or "A" <= c <= "Z":
        count += 1
print(count)
''', 'O(L)', 'O(1)', COUNT + 'Besides the text, it keeps only the counter.'))
text('F08', 'file,string,count', ('Count the line breaks', '''# The last line has no line break behind it, so there is one line more than line breaks.
print(text.count("\\n") + 1 if text else 0)
''', 'O(L)', 'O(1)', COUNT + 'Besides the text, it keeps only the counter.'))
text('F09', 'file,string,count', [('Count where words begin', '''count = 0
inside = False               # was the last character a letter?
for c in text:
    letter = "a" <= c <= "z" or "A" <= c <= "Z"
    if letter and not inside:
        count += 1           # a word begins here
    inside = letter
print(count)
''', 'O(L)', 'O(1)', COUNT + 'Besides the text, it keeps only two values.'), ('Use a regular expression', 'import re\n\nprint(len(re.findall("[A-Za-z]+", text)))   # + takes as many letters as it can\n', 'O(L)', 'O(L)', COUNT + 'The list of words holds at most L characters.')],
     edges=TEXT + [('', 'Digits inside a word split it', 'ab1cd 2x')])
text('F10', 'file,string,hash,count', [('Count with a dictionary', '''import re

counts = {}
for word in re.findall("[a-z]+", text.lower()):
    counts[word] = counts.get(word, 0) + 1
for word in sorted(counts):
    print(word, counts[word])
if not counts:
    print("EMPTY")
''', 'O(L + w log w)', 'O(L)', 'L is the number of characters and w the number of different words. Finding the words takes one step for each character, and sorting them about w log₂ w comparisons. The words hold at most L characters.')], diff='M',
     edges=TEXT + [('', 'One word is the start of another', 'cats cat Cats a')])
prime('F11', 'primes = [v for v in a if is_prime(v)]\nprint(*(primes or ["EMPTY"]))\n', topics='file,array,nt', out=True)
one('F12', '''
a.sort()
if n < 2:
    print("NONE")
else:                        # in sorted order, the closest values stand side by side
    gap, i = min((a[i + 1] - a[i], i) for i in range(n - 1))    # for equal gaps, the smaller i wins
    print(a[i], a[i + 1])
''', diff='M', topics='file,array,sort', title='Sort, then compare neighbours', time='O(n log n)', space='O(n)', why="Sorting takes about n log₂ n comparisons, 1.7 million for n = 10⁵; comparing every two entries would take 5 billion. Python's sort may use n/2 extra places.")
text('F13', 'file,string,search', ('Search line by line', '''answer = "NONE"
for number, line in enumerate(lines, 1):       # line numbers start at 1
    place = line.find(pattern)                 # -1 if it is not there; otherwise it counts from 0
    if place >= 0:
        answer = f"{number} {place + 1}"
        break
print(answer)
''', 'O(L · m)', 'O(L)', L + 'm is the length of the pattern, at most 100. At worst, every position is compared with the whole pattern, but usually the first characters already differ, and then it takes about L steps. The list of lines holds L characters.'),
     edges=[('', 'A pattern with a space', 'b c\nb\na b c'), ('', 'The pattern is a whole line', 'fox\nfo\nx\nfox'), ('', 'The match would cross a line break', 'ab\na\nb'), ('max', 'A long pattern that almost matches', 'a' * 99 + 'b\n' + 'a' * 300 + '\n' + 'a' * 100 + 'b')],
     big={'tpl': 'lazy cat\n⟦r,{n},Red fox-42, jumps over 7 lazy dogs!\n⟧A lazy cat', 'max': 260})
one('F14', best('v > 0', '<', miss='"NONE"'), topics='file,array,search', title='Keep the smallest positive entry so far')
one('F15', best('True', '>').replace('True and (best is None or v > best)', 'best is None or v > best').replace('print(-1 if best is None else best)', 'print(best)'), topics='file,array,search', title='Keep the largest so far')
one('F16', 'total = 0\nfor v in a:\n    total += v\nprint(total)\n', topics='file,array,series', title='Add one entry after the other', why=PASS + 'Besides the array, it keeps only the sum.')
S('F17', 'M', 'file,nt', [('Divide by the primes found so far', '''primes = []
v = 2
while len(primes) < n:
    for p in primes:
        if p * p > v:        # a divisor above the root has a partner below it
            primes.append(v)
            break
        if v % p == 0:
            break
    else:                    # the loop ended without break: no smaller prime at all
        primes.append(v)
    v += 1

with open("primes.txt", "w") as f:
    f.write(" ".join(map(str, primes)))
with open("primes.txt") as f:
    print(f.read() or "EMPTY")
''', 'O(P√P)', 'O(n)', 'P is the last prime: 104,729 for n = 10,000. Each number up to P is divided only by primes up to its root, and most numbers fail early. The list holds n primes.'),
    ('Sieve of Eratosthenes', '''top = 15                     # large enough for the first 6 primes
while top < 104730 and top < n * (len(str(n)) * 2.31 + 3):    # a safe limit for the n-th prime
    top *= 2
sieve = [False, False] + [True] * (top - 1)
for d in range(2, int(top ** 0.5) + 1):
    if sieve[d]:             # d is prime: cross out its multiples
        sieve[d * d::d] = [False] * len(range(d * d, top + 1, d))
primes = [v for v in range(top + 1) if sieve[v]][:n]

with open("primes.txt", "w") as f:
    f.write(" ".join(map(str, primes)))
with open("primes.txt") as f:
    print(f.read() or "EMPTY")
''', 'O(P log log P)', 'O(P)', 'P is a limit above the n-th prime, at most 122,880 here. The sieve crosses out about P log log P numbers. It holds P + 1 values.')])
STUDENT, TWO = parts('name:str:30 math:int:0..10 literature:int:0..10')[0], '2\nBao;8;9\nMinh Anh;10;10'
S('F18', 'M', 'file,recd,string', ('Three fields for each student', SHOW + '''for name, math, literature in rows:
    print(name, math, literature, show((math + literature) / 2), sep=";")
if n == 0:
    print("EMPTY")
''', 'O(L)', 'O(L)', WHY), text=True, read=records(STUDENT, 'student', '10**4'), real=True, wrong=wrong_records(STUDENT, TWO, 10 ** 4),
  bad=[('Text where a number should be', '2\nBao;eight;9\nMinh Anh;10;10'), ('Almost a number', '2\nBao;8;9\nMinh Anh;10;1O'), ('Text where the count should be', 'two\nBao;8;9\nMinh Anh;10;10')],
  edges=[('zero', 'Both marks are 0', '1\nAn;0;0'), ('max', 'A longer list with the longest names', '30\n' + '\n'.join(f'Student {i};{i % 11};{i * 7 % 11}' for i in range(1, 30)) + f'\n{N30};10;9')] + spread(TWO, True))
