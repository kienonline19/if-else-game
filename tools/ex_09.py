"""Unit 09. Calendar and structured records."""
from ex_core import S
from ex_08 import SHOW, define, reads
from ex_read import EARLIER, FIELDS, LATER, NEXT, PREVIOUS, record, records
from ex_wrong import wrong_record, wrong_records

# ---------- Dates ----------
FIXED = 'A fixed number of operations, whatever the date is.'
LEAP = '''def leap(y):                 # every 4th year, but not every 100th, except every 400th
    return y % 4 == 0 and y % 100 != 0 or y % 400 == 0


'''
DAYS = LEAP + '''def days(y):                 # the lengths of the 12 months; True counts as 1
    return [31, 28 + leap(y), 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]


'''
NUMBER = DAYS + '''def number(d, m, y):         # count the days from 1 January of year 1
    p = y - 1                # the whole years before; every 4th of them has one more day, and so on
    return 365 * p + p // 4 - p // 100 + p // 400 + sum(days(y)[:m - 1]) + d


'''
BACK = '''def date_of(n):              # the other way round: day number -> date
    y = 1
    while n > 365 + leap(y):
        n -= 365 + leap(y)
        y += 1
    m = 1
    while n > days(y)[m - 1]:
        n -= days(y)[m - 1]
        m += 1
    return n, m, y


'''
BIG = [('min', 'The first date', '1 1 1'), ('max', 'The last date', '31 12 9999'), ('', 'A leap day', '29 2 2024'), ('', 'After a leap day that is left out', '1 3 2100')]
LIB = "Python's datetime module knows the same calendar, for the years 1 to 9999. "
YEARS = 'Going through the years takes one step for each, at most 9,998; the months take at most 11 more.'


def day(xid, topics, sols, diff='E', edges=BIG, **kw):
    S(xid, diff, topics, sols, edges=edges, **kw)


define('593', 'Date', 'day', 'd, m, y', 'int', 'recd,date', edges=BIG)
reads('594', 'Date', 'day', 'd, m, y', 'A date in day, month, year order.', 'recd,date')
day('595', 'date,string', ('Fill with zeros', 'print(f"{d:02d}/{m:02d}/{y:04d}")    # 02d: at least two digits, with zeros in front\n', 'O(1)', 'O(1)', FIXED), real=False)
day('596', 'date,cond', ('Test the three rules', LEAP + 'print(1 if leap(y) else 0)\n', 'O(1)', 'O(1)', FIXED), edges=[('', 'A century year that is no leap year', '2100'), ('', 'A century year that is a leap year', '2400')])
day('597', 'date', [('Add up the months before', DAYS + 'print(sum(days(y)[:m - 1]) + d)\n', 'O(1)', 'O(1)', 'It adds at most 11 month lengths.'),
                    ('Subtract 1 January', 'from datetime import date\n\nprint((date(y, m, d) - date(y, 1, 1)).days + 1)\n', 'O(1)', 'O(1)', LIB + 'Subtracting two dates gives the days between them.')])
ORD = 'It counts the leap years before with three divisions and adds at most 11 month lengths, so it needs no loop over the years.'
day('598', 'date,math', [('Count the years, months and days before', NUMBER + 'print(number(d, m, y))\n', 'O(1)', 'O(1)', ORD),
                         ('Let datetime do it', 'from datetime import date\n\nprint(date(y, m, d).toordinal())\n', 'O(1)', 'O(1)', LIB + 'toordinal() is exactly this day number.')])
day('599', 'date,sim', ('Take off whole months', DAYS + '''m = 1
for length in days(y):
    if k <= length:
        break
    k -= length              # the day is after this month
    m += 1
print(k, m, y)
''', 'O(1)', 'O(1)', 'It takes off at most 11 months.'), edges=[('max', 'The last day of the last year', '9999 365'), ('min', 'The first day of the first year', '1 1'), ('', 'After a leap day that is left out', '2100 60')])
day('600', 'date,sim', [('Take off whole years, then whole months', DAYS + BACK + 'print(*date_of(n))\n', 'O(y)', 'O(1)', 'y is the year. ' + YEARS),
                        ('Let datetime do it', 'from datetime import date\n\nx = date.fromordinal(n)\nprint(x.day, x.month, x.year)\n', 'O(1)', 'O(1)', LIB + 'It first takes off blocks of 400, 100, 4 and 1 years, so it needs no loop over the years.')],
    diff='M', edges=[('', 'A leap day', '738945'), ('', 'After a leap day that is left out', '766702')])
STEP = [('min', 'The first date', '1 1 1'), ('max', 'The last month change', '30 11 9999'), ('', 'Before a leap day that is left out', '28 2 2100')]
day('601', 'date,cond', [('Carry into the next month or year', DAYS + '''d += 1
if d > days(y)[m - 1]:       # past the end of the month
    d, m = 1, m + 1
    if m > 12:               # past the end of the year
        m, y = 1, y + 1
print(d, m, y)
''', 'O(1)', 'O(1)', FIXED), ('Add one day', 'from datetime import date, timedelta\n\nx = date(y, m, d) + timedelta(days=1)\nprint(x.day, x.month, x.year)\n', 'O(1)', 'O(1)', LIB)], read=NEXT, edges=STEP + [('out', 'The last date has no next day', '31 12 9999')])
day('602', 'date,cond', [('Borrow from the month or year before', DAYS + '''d -= 1
if d == 0:                   # before the start of the month
    m -= 1
    if m == 0:               # before the start of the year
        m, y = 12, y - 1
    d = days(y)[m - 1]       # the last day of that month
print(d, m, y)
''', 'O(1)', 'O(1)', FIXED), ('Subtract one day', 'from datetime import date, timedelta\n\nx = date(y, m, d) - timedelta(days=1)\nprint(x.day, x.month, x.year)\n', 'O(1)', 'O(1)', LIB)],
    read=PREVIOUS, edges=[('out', 'The first date has no day before it', '1 1 1'), ('max', 'The last date', '31 12 9999'), ('min', 'The second date', '2 1 1'), ('', 'After a leap day that is left out', '1 3 2100')])
OFF = 'y is the year of the answer. ' + YEARS + ' Moving one day at a time could take 3.6 million steps.'
day('603', 'date,math', [('Go through day numbers', NUMBER + BACK + 'print(*date_of(number(d, m, y) + k))\n', 'O(y)', 'O(1)', OFF),
                         ('Let datetime do it', 'from datetime import date, timedelta\n\nx = date(y, m, d) + timedelta(days=k)\nprint(x.day, x.month, x.year)\n', 'O(1)', 'O(1)', LIB)],
    diff='M', read=LATER, edges=[('out', 'The answer would lie after the last date', '31 12 9999\n1'), ('zero', 'The day offset is zero', '1 1 2024\n0'), ('max', 'One whole cycle of 400 years', '29 2 2000\n146097'), ('', 'Across a leap day that is left out', '1 2 2100\n28')])
day('604', 'date,math', [('Go through day numbers', NUMBER + BACK + 'print(*date_of(number(d, m, y) - k))\n', 'O(y)', 'O(1)', OFF),
                         ('Let datetime do it', 'from datetime import date, timedelta\n\nx = date(y, m, d) - timedelta(days=k)\nprint(x.day, x.month, x.year)\n', 'O(1)', 'O(1)', LIB)],
    diff='M', read=EARLIER, edges=[('out', 'The answer would lie before the first date', '1 1 1\n1'), ('zero', 'The day offset is zero', '1 1 2024\n0'), ('max', 'One whole cycle of 400 years', '29 2 2400\n146097'), ('', 'Across a leap day that is left out', '1 3 2100\n28')])
TWO = [('max', 'The two dates farthest apart', '31 12 9999\n1 1 1'), ('', 'The same day in two years', '29 2 2024\n28 2 2025'), ('', 'Only the day differs', '2 1 2024\n1 1 2024')]
day('605', 'date,math', [('Subtract the day numbers', NUMBER + 'print(abs(number(d1, m1, y1) - number(d2, m2, y2)))\n', 'O(1)', 'O(1)', ORD),
                         ('Subtract two dates', 'from datetime import date\n\nprint(abs((date(y1, m1, d1) - date(y2, m2, d2)).days))\n', 'O(1)', 'O(1)', LIB)], edges=TWO)
day('606', 'date,cond', ('Compare the year first, then the month, then the day', '''
first, second = (y1, m1, d1), (y2, m2, d2)     # Python compares tuples from left to right
print((first > second) - (first < second))    # True counts as 1 and False as 0
''', 'O(1)', 'O(1)', 'At most three comparisons for each of the two signs.'), edges=TWO)
NAMES = '["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]'
day('D01', 'date,math', [('Count the days since a Monday', NUMBER + f'names = {NAMES}\nprint(names[(number(d, m, y) - 1) % 7])   # day 1 was a Monday\n', 'O(1)', 'O(1)', ORD),
                         ('Let datetime do it', f'from datetime import date\n\nnames = {NAMES}\nprint(names[date(y, m, d).weekday()])   # weekday(): 0 is Monday\n', 'O(1)', 'O(1)', LIB)])

# ---------- Records ----------
DATE = '''@dataclass
class Date:
    day: int
    month: int
    year: int

    def __str__(self):
        return f"{self.day} {self.month} {self.year}"


'''
TIME = '''@dataclass
class Time:
    hour: int
    minute: int

    def __str__(self):
        return f"{self.hour:02d}:{self.minute:02d}"


'''
KIND = {'int': 'int', 'str': 'str', 'float': 'float', 'date': 'Date', 'time': 'Time'}
WHY = 'L is the length of the input. Splitting it, storing the fields and printing them take one step for each character.'


def spread(base, one_line=False):
    """The same record laid out differently."""
    out = [('layout', 'One field on each line', base.replace(';', '\n'))]
    if one_line:
        out.append(('layout', 'Everything on one line', base.replace('\n', ';')))
    return out + [('layout', 'Spaces around the fields and blank lines', '\n' + base.replace(';', ' ; ').replace('\n', '\n\n') + '\n')]


def parts(spec):
    """'code:int:1..9 name:str:30 born:date' -> its fields (name, kind, limits), the class body, the arguments that make
    an object from the values the reading code gives, and what to print for the object v."""
    fields = [tuple((f + '::').split(':')[:3]) for f in spec.split()]
    body = ''.join(f'    {n}: {KIND[k]}\n' for n, k, _ in fields)
    args = ', '.join(f'{KIND[k]}(*{n})' if k in ('date', 'time') else n for n, k, _ in fields)
    return fields, body, args, lambda v: ', '.join(f'show({v}.{n})' if k == 'float' else f'{v}.{n}' for n, k, _ in fields)


def helpers(fields, more=''):
    kinds = {k for _, k, _ in fields}
    return (SHOW if 'float' in kinds or more else '') + (DATE if 'date' in kinds else '') + (TIME if 'time' in kinds else '')


def rec(xid, name, var, spec, base, bad, more='', topics='recd', edges=()):
    """One record: spec lists its fields with their limits (see parts). more: a value printed after the fields."""
    fields, body, args, out = parts(spec)
    code = f'''from dataclasses import dataclass


{helpers(fields, more)}@dataclass                   # writes __init__ from the fields below
class {name}:
{body}

{var} = {name}({args})
print({out(var)}{more}, sep=";")
'''
    S(xid, 'E', topics, ('A dataclass with typed fields', code, 'O(L)', 'O(L)', WHY), text=True, read=record(fields), real='float' in {k for _, k, _ in fields} or bool(more),
      bad=[('Text where a number should be', bad[0]), ('Almost a number', bad[1])], wrong=wrong_record(fields, base), edges=list(edges) + spread(base))


N20, N30 = 'Abcdefghij Klmnopqrs', 'Nguyen Thi Minh Khai Ha Noi VN'
assert len(N20) == 20 and len(N30) == 30
rec('607', 'Province', 'p', 'code:int:1..32767 name:str:30 area:float:0<..10**7', '48;Da Nang;1285.4', ['4 8;Da Nang;1285.4', '48;Da Nang;1.285.4'], edges=[('max', 'The longest name and the largest numbers', f'32767;{N30};10000000')])
rec('608', 'Carton', 'c', 'brand:str:20 weight:float:0<..10**6 expiry:date', 'Blue Milk;250;29 2 2024', ['Blue Milk;heavy;29 2 2024', 'Blue Milk;250;29 2 2o24'], topics='recd,date', edges=[('max', 'The longest brand and the largest numbers', f'{N20};1000000;31 12 9999')])
rec('609', 'Ticket', 't', 'title:str:20 price:int:0..2147483647 start:time day:date', 'Blue Sea;90000;12:30;29 2 2024', ['Blue Sea;free;12:30;29 2 2024', 'Blue Sea;90000;12:3x;29 2 2024'], topics='recd,date', edges=[('zero', 'Free ticket', 'Sky;0;00:00;1 1 2024'), ('max', 'The longest title and the largest numbers', f'{N20};2147483647;23:59;31 12 9999')])
rec('610', 'Item', 'item', 'name:str:20 price:int:0..2147483647 stock:int:0..2147483647', 'Hot Tea;20;5', ['Hot Tea;cheap;5', 'Hot Tea;20;5.0'], edges=[('max', 'The longest name and the largest numbers', f'{N20};2147483647;2147483647'), ('zero', 'The smallest numbers', 'A;0;0')])
rec('611', 'Flight', 'f', 'code:str:5 day:date start:time origin:str:20 destination:str:20', 'VN123;29 2 2024;09:15;Ha Noi;Da Nang', ['VN123;29 2 2024;now;Ha Noi;Da Nang', 'VN123;29 2 2024;09:1S;Ha Noi;Da Nang'], topics='recd,date', edges=[('max', 'The longest names', f'VN999;31 12 9999;23:59;{N20};{N20}')])
rec('612', 'Player', 'p', 'code:str:10 name:str:30 born:date', 'P10;Minh Anh;29 2 2000', ['P10;Minh Anh;29 Feb 2000', 'P10;Minh Anh;29 2 2000.0'], topics='recd,date', edges=[('max', 'The longest name', f'ABCDE12345;{N30};31 12 9999')])


def roster(xid, name, group, spec, head, most, base, bad, more='', topics='recd,array', edges=()):
    """A header with a count n (at most `most`), then n records. head: the fields before the count."""
    fields, body, args, out = parts(spec)
    first, names = parts(head)[0], ', '.join(f[0] for f in fields)
    title = ', '.join(f[0] for f in first)
    code = f'''from dataclasses import dataclass


{helpers(fields, more)}@dataclass                   # writes __init__ from the fields below
class {name}:
{body}

{group} = [{name}({args}) for {names} in rows]
print({title}, n, sep=";")
for x in {group}:
    print({out('x')}{more}, sep=";")
'''
    S(xid, 'M', topics, ('A list of records', code, 'O(L)', 'O(L)', WHY + ' The list holds n records.'), text=True, read=records(fields, name.lower(), most, first), real=bool(more),
      bad=[('Text where a number should be', bad[0]), ('Almost a number', bad[1])], wrong=wrong_records(fields, base, most, len(first)), edges=list(edges) + spread(base, True))


roster('613', 'Player', 'team', 'code:str:10 player:str:30 born:date', 'team_id:str:5 name:str:30', 30, 'A1234;Blue Sky;2\nA;An;1 1 1999\nB;Bao;3 2 2002', ['A1234;Blue Sky;two\nA;An;1 1 1999\nB;Bao;3 2 2002', 'A1234;Blue Sky;2\nA;An;1 1 1999\nB;Bao;3 2 200x'],
       topics='recd,date,array', edges=[('zero', 'Empty team', 'T;City;0'), ('max', 'The largest team', f'ZZZZZ;{N30};30\n' + '\n'.join(f'P{i:02d};Player {i};{i % 28 + 1} {i % 12 + 1} {1990 + i}' for i in range(1, 31)))])
rec('614', 'Employee', 'e', 'code:str:5 name:str:30 salary:float:0..10**9', 'E07;Minh An;1234.5', ['E07;Minh An;high', 'E07;Minh An;1234,5'], edges=[('zero', 'Zero salary', 'A;An;0'), ('max', 'The longest name and the largest salary', f'ZZZZZ;{N30};1000000000')])
rec('615', 'Applicant', 'a', 'code:str:5 name:str:30 math:float:0..10 physics:float:0..10 chemistry:float:0..10', 'T1;Mai Anh;7.5;8;9', ['T1;Mai Anh;good;8;9', 'T1;Mai Anh;7.5;8;9.'.replace('9.', '9.5.')], more=', show(a.math + a.physics + a.chemistry)',
    edges=[('zero', 'All zero', 'A;An;0;0;0'), ('', 'Marks with two decimals', 'T2;Giang;3.33;3.33;3.34'), ('max', 'The longest name', f'ZZZZZ;{N30};10;10;10')])
rec('616', 'Thesis', 't', 'code:str:10 title:str:100 student:str:30 supervisor:str:30 year:int:1..9999', 'LV012;River Travel;Mai Anh;Bao Le;2026', ['LV012;River Travel;Mai Anh;Bao Le;soon', 'LV012;River Travel;Mai Anh;Bao Le;2026.0'], edges=[('max', 'The longest title and names', f'ABCDEFGHIJ;{"Very long title " * 6}end.;{N30};{N30};9999')])
rec('617', 'Student', 's', 'name:str:30 math:int:0..10 literature:int:0..10', 'Le Mai;8;9', ['Le Mai;eight;9', 'Le Mai;8;9.5'], more=', show((s.math + s.literature) / 2)', edges=[('zero', 'All zero', 'An;0;0'), ('max', 'The longest name', f'{N30};10;9')])
roster('618', 'Student', 'group', 'student:str:30 math:int:0..10 literature:int:0..10', 'name:str:30', 50, 'K12;2\nAn;0;0\nBao;10;10', ['K12;x\nAn;0;0\nBao;10;10', 'K12;2\nAn;0;0\nBao;10;1O'], more=', show((x.math + x.literature) / 2)',
       edges=[('zero', 'Empty class', 'A;0'), ('max', 'The largest class', f'{N30};50\n' + '\n'.join(f'Student {i};{i % 11};{i * 7 % 11}' for i in range(1, 51)))])
rec('619', 'Account', 'a', 'code:str:5 kind:str:10 customer:str:30 identity:int:1..2147483647 opened:date deposit:float:0..10**12', 'ST123;Fixed;Mai Anh;1234;29 2 2024;22.5', ['ST123;Fixed;Mai Anh;id;29 2 2024;22.5', 'ST123;Fixed;Mai Anh;1234;29 2 2024;22..5'], topics='recd,date',
    edges=[('max', 'The longest names and the largest numbers', f'ZZZZZ;ABCDEFGHIJ;{N30};2147483647;31 12 9999;1000000000000'), ('zero', 'The smallest numbers', 'A;B;C;1;1 1 1;0')])
rec('620', 'Agency', 'a', 'code:str:5 name:str:30 phone:int:1..2147483647 start:date address:str:50 email:str:50', 'DL2;Sun Tours;123456;29 2 2024;Ha Noi;a+b@x.vn', ['DL2;Sun Tours;call us;29 2 2024;Ha Noi;a+b@x.vn', 'DL2;Sun Tours;123-456;29 2 2024;Ha Noi;a+b@x.vn'], topics='recd,date',
    edges=[('max', 'The longest texts and the largest phone number', f'ZZZZZ;{N30};2147483647;31 12 9999;{N30} {N20[:19]};{"a" * 45}@x.vn')])
