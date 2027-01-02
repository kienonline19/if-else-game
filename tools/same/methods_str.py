# Every method of str (and the ones of int and float) with fitting and wrong arguments: results and texts of errors.
def show(code):
    try: print(code, '->', repr(eval(code)))
    except Exception as e: print(code, '->', type(e).__name__, e)
NAMES = '''upper lower strip lstrip rstrip split rsplit splitlines join replace find rfind index rindex count startswith endswith isdigit isalpha isalnum isspace isupper
islower istitle isidentifier isnumeric isdecimal isascii isprintable title capitalize swapcase casefold center ljust rjust zfill expandtabs partition rpartition format
format_map encode translate removeprefix removesuffix'''.split()
ARGS = ['', '5', '1.5', 'None', '"a"', '["a"]', '("a",)', '"a", 1', '"a", "b"', '"a", None', '"a", 0, 2', '"a", "b", 1', '"a", "b", "c"', 'x=1', '5, "*"', '5, "**"', '5, 5', '-1', '{97: "z"}',
        '{"a": "z"}', '"a", -1', '"a", 1, None', '"a", "b", -1', '"", 1', '""', '"", "b"', 'True', '10**20', '"a", 10**20', '"a", -10**20', '[1]', 'sep="b"', 'maxsplit=1', '"a", maxsplit=1',
        '"a", sep="b"', 'None, 1', 'keepends=True', 'tabsize=2', '"a", "b", count=1', 'b"a"']
for name in NAMES:
    for args in ARGS: show(f'"banana aAb".{name}({args})')
for text in '', ' \t a b\n', '12', '-3', '٣', '²', '½', 'ß', 'Straße', 'ǆ', "they're", 'A1b2', 'x\ty\r\nz', 'İ', 'ab\x00', '😀a', '１２', 'Ⅷ', '_a1', 'class':
    for name in NAMES:
        if name not in ('join', 'replace', 'find', 'rfind', 'index', 'rindex', 'count', 'startswith', 'endswith', 'center', 'ljust', 'rjust', 'zfill', 'partition', 'rpartition', 'format_map', 'translate', 'removeprefix', 'removesuffix'):
            show(f'{text!r}.{name}()')
for name in 'bit_length bit_count to_bytes as_integer_ratio conjugate is_integer'.split():
    for args in '', '1', '2', '2, "big"', '2, "x"', '1, "little"', 'x=1', 'length=2, byteorder="little", signed=True', '"a"', '-1', '0':
        for number in '(300)', '(-5)', '(0)': show(f'{number}.{name}({args})')
for name in 'is_integer as_integer_ratio hex conjugate'.split():
    for args in '', '1', 'x=1':
        for number in '(2.5)', '(-4.0)', '(0.0)', '(-0.1)', '(1e300)', 'float("nan")', 'float("-inf")': show(f'{number}.{name}({args})')
for code in ['int.from_bytes(b"ab")', 'int.from_bytes(b"ab", "big")', 'int.from_bytes(b"ab", "x")', 'int.from_bytes("ab", "big")', 'int.from_bytes([1, 2], "big")', 'int.from_bytes([1, 256], "big")',
             'int.from_bytes(b"\\xff", signed=True)', 'int.from_bytes(5)', 'int.from_bytes()', 'float.fromhex("0x1.8p1")', 'float.fromhex("x")', 'float.fromhex(5)', 'float.fromhex()', 'str.maketrans("ab", "cd")',
             'str.maketrans("ab", "c")', 'str.maketrans({"a": 1})', 'str.maketrans({"ab": 1})', 'str.maketrans("a", "b", "c")', 'str.maketrans("a", "b", 5)', 'str.maketrans(5)', 'str.maketrans()', 'str.maketrans("a", 5)',
             'bytes.fromhex("ab cd")', 'bytes.fromhex("a")', 'bytes.fromhex("xy")', 'bytes.fromhex("ab xy")', 'bytes.fromhex("ab c")', 'bytes.fromhex(5)', 'str.upper(5)', 'str.upper()', 'str.join(",", "ab")']: show(code)
