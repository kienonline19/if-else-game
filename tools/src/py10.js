
// ===================== More standard modules written in Python: datetime and asyncio =====================
PY_SRC.datetime = String.raw`
import time as _time
import math as _math

MINYEAR = 1
MAXYEAR = 9999
_DAYS_IN_MONTH = [-1, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
_DAYS_BEFORE_MONTH = [-1]
_dbm = 0
for _dim in _DAYS_IN_MONTH[1:]:
    _DAYS_BEFORE_MONTH.append(_dbm)
    _dbm += _dim
del _dbm, _dim
_MONTHNAMES = [None, 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
_FULLMONTHS = [None, 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
_DAYNAMES = [None, 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
_FULLDAYS = [None, 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
_MAXORDINAL = 3652059

def _format_arg(fmt):
    if not isinstance(fmt, str):
        raise TypeError(f'__format__() argument 1 must be str, not {"None" if fmt is None else type(fmt).__name__}')
    return fmt

def _is_leap(year):
    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)

def _days_before_year(year):
    y = year - 1
    return y * 365 + y // 4 - y // 100 + y // 400

def _days_in_month(year, month):
    if month == 2 and _is_leap(year):
        return 29
    return _DAYS_IN_MONTH[month]

def _days_before_month(year, month):
    return _DAYS_BEFORE_MONTH[month] + (month > 2 and _is_leap(year))

def _ymd2ord(year, month, day):
    return _days_before_year(year) + _days_before_month(year, month) + day

_DI400Y = _days_before_year(401)
_DI100Y = _days_before_year(101)
_DI4Y = _days_before_year(5)

def _ord2ymd(n):
    n -= 1
    n400, n = divmod(n, _DI400Y)
    year = n400 * 400 + 1
    n100, n = divmod(n, _DI100Y)
    n4, n = divmod(n, _DI4Y)
    n1, n = divmod(n, 365)
    year += n100 * 100 + n4 * 4 + n1
    if n1 == 4 or n100 == 4:
        return year - 1, 12, 31
    leapyear = n1 == 3 and (n4 != 24 or n100 == 3)
    month = (n + 50) >> 5
    preceding = _DAYS_BEFORE_MONTH[month] + (month > 2 and leapyear)
    if preceding > n:
        month -= 1
        preceding -= _DAYS_IN_MONTH[month] + (month == 2 and leapyear)
    n -= preceding
    return year, month, n + 1

def _check_int(value):
    if isinstance(value, float):
        raise TypeError("'float' object cannot be interpreted as an integer")
    if not isinstance(value, int):
        raise TypeError(f"'{type(value).__name__}' object cannot be interpreted as an integer")
    return value

def _check_date_fields(year, month, day):
    year = _check_int(year)
    month = _check_int(month)
    day = _check_int(day)
    if not MINYEAR <= year <= MAXYEAR:
        raise ValueError(f'year must be in {MINYEAR}..{MAXYEAR}, not {year}')
    if not 1 <= month <= 12:
        raise ValueError(f'month must be in 1..12, not {month}')
    dim = _days_in_month(year, month)
    if not 1 <= day <= dim:
        raise ValueError(f'day {day} must be in range 1..{dim} for month {month} in year {year}')
    return year, month, day

def _check_time_fields(hour, minute, second, microsecond):
    for name, v, hi in (('hour', hour, 23), ('minute', minute, 59), ('second', second, 59), ('microsecond', microsecond, 999999)):
        _check_int(v)
        if not 0 <= v <= hi:
            raise ValueError(f'{name} must be in 0..{hi}, not {v}')

def _strftime(fmt, y, mo, d, h, mi, s, us, wd, yd, tz=None):
    out = []
    i = 0
    n = len(fmt)
    while i < n:
        c = fmt[i]
        if c != '%' or i + 1 >= n:
            out.append(c)
            i += 1
            continue
        k = fmt[i + 1]
        i += 2
        if k == 'Y': out.append(f'{y:04d}')
        elif k == 'y': out.append(f'{y % 100:02d}')
        elif k == 'm': out.append(f'{mo:02d}')
        elif k == 'd': out.append(f'{d:02d}')
        elif k == 'e': out.append(f'{d:2d}')
        elif k == 'H': out.append(f'{h:02d}')
        elif k == 'I': out.append(f'{(h % 12) or 12:02d}')
        elif k == 'M': out.append(f'{mi:02d}')
        elif k == 'S': out.append(f'{s:02d}')
        elif k == 'f': out.append(f'{us:06d}')
        elif k == 'p': out.append('AM' if h < 12 else 'PM')
        elif k == 'a': out.append(_DAYNAMES[wd + 1])
        elif k == 'A': out.append(_FULLDAYS[wd + 1])
        elif k == 'w': out.append(str((wd + 1) % 7))
        elif k == 'u': out.append(str(wd + 1))
        elif k == 'b' or k == 'h': out.append(_MONTHNAMES[mo])
        elif k == 'B': out.append(_FULLMONTHS[mo])
        elif k == 'j': out.append(f'{yd:03d}')
        elif k == 'U': out.append(f'{(yd + 6 - (wd + 1) % 7) // 7:02d}')
        elif k == 'W': out.append(f'{(yd + 6 - wd) // 7:02d}')
        elif k == 'c': out.append(f'{_DAYNAMES[wd + 1]} {_MONTHNAMES[mo]} {d:2d} {h:02d}:{mi:02d}:{s:02d} {y:04d}')
        elif k == 'x' or k == 'D': out.append(f'{mo:02d}/{d:02d}/{y % 100:02d}')
        elif k == 'X' or k == 'T': out.append(f'{h:02d}:{mi:02d}:{s:02d}')
        elif k == 'F': out.append(f'{y:04d}-{mo:02d}-{d:02d}')
        elif k == 'R': out.append(f'{h:02d}:{mi:02d}')
        elif k == 'n': out.append('\n')
        elif k == 't': out.append('\t')
        elif k == 'z': out.append('' if tz is None else tz._fmt(''))
        elif k == 'Z': out.append('' if tz is None else tz.tzname(None))
        elif k == '%': out.append('%')
        else: out.append('%' + k)
    return ''.join(out)


class timedelta:
    __slots__ = ('_days', '_seconds', '_microseconds')

    def __new__(cls, days=0, seconds=0, microseconds=0, milliseconds=0, minutes=0, hours=0, weeks=0):
        parts = (days, seconds, microseconds, milliseconds, minutes, hours, weeks)
        for v in parts:
            if not isinstance(v, (int, float)):
                raise TypeError(f'unsupported type for timedelta days component: {type(v).__name__}')
        if all(isinstance(v, int) for v in parts):
            us = (((weeks * 7 + days) * 24 + hours) * 60 + minutes) * 60 + seconds
            us = us * 1000000 + milliseconds * 1000 + microseconds
        else:
            from fractions import Fraction
            total = (Fraction(weeks) * 7 + Fraction(days)) * 86400 + Fraction(hours) * 3600 + Fraction(minutes) * 60 + Fraction(seconds)
            us = round(total * 1000000 + Fraction(milliseconds) * 1000 + Fraction(microseconds))
        d, rem = divmod(us, 86400 * 1000000)
        s, u = divmod(rem, 1000000)
        if abs(d) > 999999999:
            raise OverflowError(f'days={d}; must have magnitude <= 999999999')
        self = object.__new__(cls)
        self._days = d
        self._seconds = s
        self._microseconds = u
        return self

    @property
    def days(self):
        return self._days

    @property
    def seconds(self):
        return self._seconds

    @property
    def microseconds(self):
        return self._microseconds

    def _to_us(self):
        return (self._days * 86400 + self._seconds) * 1000000 + self._microseconds

    def total_seconds(self):
        return self._to_us() / 10 ** 6

    def __repr__(self):
        args = []
        if self._days:
            args.append(f'days={self._days}')
        if self._seconds:
            args.append(f'seconds={self._seconds}')
        if self._microseconds:
            args.append(f'microseconds={self._microseconds}')
        if not args:
            args.append('0')
        return f"datetime.timedelta({', '.join(args)})"

    def __str__(self):
        mm, ss = divmod(self._seconds, 60)
        hh, mm = divmod(mm, 60)
        s = f'{hh}:{mm:02d}:{ss:02d}'
        if self._days:
            s = f"{self._days} day{'s' if abs(self._days) != 1 else ''}, " + s
        if self._microseconds:
            s = s + f'.{self._microseconds:06d}'
        return s

    def __add__(self, other):
        if isinstance(other, timedelta):
            return timedelta(microseconds=self._to_us() + other._to_us())
        return NotImplemented

    __radd__ = __add__

    def __sub__(self, other):
        if isinstance(other, timedelta):
            return timedelta(microseconds=self._to_us() - other._to_us())
        return NotImplemented

    def __rsub__(self, other):
        if isinstance(other, timedelta):
            return -self + other
        return NotImplemented

    def __neg__(self):
        return timedelta(microseconds=-self._to_us())

    def __pos__(self):
        return self

    def __abs__(self):
        return -self if self._days < 0 else self

    def __mul__(self, other):
        if isinstance(other, int):
            return timedelta(microseconds=self._to_us() * other)
        if isinstance(other, float):
            from fractions import Fraction
            return timedelta(microseconds=round(Fraction(self._to_us()) * Fraction(other)))
        return NotImplemented

    __rmul__ = __mul__

    def __floordiv__(self, other):
        if isinstance(other, timedelta):
            return self._to_us() // other._to_us()
        if isinstance(other, int):
            return timedelta(microseconds=self._to_us() // other)
        return NotImplemented

    def __truediv__(self, other):
        if isinstance(other, timedelta):
            return self._to_us() / other._to_us()
        if isinstance(other, (int, float)):
            from fractions import Fraction
            return timedelta(microseconds=round(Fraction(self._to_us()) / Fraction(other)))
        return NotImplemented

    def __mod__(self, other):
        if isinstance(other, timedelta):
            return timedelta(microseconds=self._to_us() % other._to_us())
        return NotImplemented

    def __divmod__(self, other):
        if isinstance(other, timedelta):
            q, r = divmod(self._to_us(), other._to_us())
            return q, timedelta(microseconds=r)
        return NotImplemented

    def __eq__(self, other):
        return self._to_us() == other._to_us() if isinstance(other, timedelta) else NotImplemented

    def __lt__(self, other):
        return self._to_us() < other._to_us() if isinstance(other, timedelta) else NotImplemented

    def __le__(self, other):
        return self._to_us() <= other._to_us() if isinstance(other, timedelta) else NotImplemented

    def __gt__(self, other):
        return self._to_us() > other._to_us() if isinstance(other, timedelta) else NotImplemented

    def __ge__(self, other):
        return self._to_us() >= other._to_us() if isinstance(other, timedelta) else NotImplemented

    def __hash__(self):
        return hash((self._days, self._seconds, self._microseconds))

    def __bool__(self):
        return self._days != 0 or self._seconds != 0 or self._microseconds != 0

timedelta.min = timedelta(-999999999)
timedelta.max = timedelta(days=999999999, hours=23, minutes=59, seconds=59, microseconds=999999)
timedelta.resolution = timedelta(microseconds=1)


class tzinfo:
    def tzname(self, dt):
        raise NotImplementedError('tzinfo subclass must override tzname()')

    def utcoffset(self, dt):
        raise NotImplementedError('tzinfo subclass must override utcoffset()')

    def dst(self, dt):
        return None


class timezone(tzinfo):
    def __init__(self, offset, name=None):
        if not isinstance(offset, timedelta):
            raise TypeError('offset must be a timedelta')
        self._offset = offset
        self._name = name

    def utcoffset(self, dt):
        return self._offset

    def tzname(self, dt):
        if self._name is not None:
            return self._name
        if not self._offset:
            return 'UTC'
        return 'UTC' + self._fmt(':')

    def _fmt(self, sep):
        us = self._offset._to_us()
        sign = '-' if us < 0 else '+'
        us = abs(us)
        hh, rem = divmod(us, 3600 * 1000000)
        mm, rem = divmod(rem, 60 * 1000000)
        ss, rem = divmod(rem, 1000000)
        s = f'{sign}{hh:02d}{sep}{mm:02d}'
        if ss or rem:
            s += f'{sep}{ss:02d}'
        if rem:
            s += f'.{rem:06d}'
        return s

    def __repr__(self):
        if self._offset == timedelta(0) and self._name is None:
            return 'datetime.timezone.utc'
        if self._name is None:
            return f'datetime.timezone({self._offset!r})'
        return f'datetime.timezone({self._offset!r}, {self._name!r})'

    def __str__(self):
        return self.tzname(None)

    def __eq__(self, other):
        return isinstance(other, timezone) and self._offset == other._offset

    def __hash__(self):
        return hash(self._offset)

timezone.utc = timezone(timedelta(0))
UTC = timezone.utc


def _isoweek1monday(year):
    firstday = _ymd2ord(year, 1, 1)
    firstweekday = (firstday + 6) % 7
    week1monday = firstday - firstweekday
    if firstweekday > 3:
        week1monday += 7
    return week1monday


class IsoCalendarDate(tuple):
    def __new__(cls, year, week, weekday):
        return super().__new__(cls, (year, week, weekday))

    @property
    def year(self):
        return self[0]

    @property
    def week(self):
        return self[1]

    @property
    def weekday(self):
        return self[2]

    def __repr__(self):
        return f'IsoCalendarDate(year={self[0]}, week={self[1]}, weekday={self[2]})'


class date:
    __slots__ = ('_year', '_month', '_day')

    def __new__(cls, year, month=None, day=None):
        year, month, day = _check_date_fields(year, month, day)
        self = object.__new__(cls)
        self._year = year
        self._month = month
        self._day = day
        return self

    @classmethod
    def fromtimestamp(cls, t):
        y, m, d, hh, mm, ss, weekday, jday, dst = _time.localtime(t)
        return cls(y, m, d)

    @classmethod
    def today(cls):
        return cls.fromtimestamp(_time.time())

    @classmethod
    def fromordinal(cls, n):
        y, m, d = _ord2ymd(n)
        return cls(y, m, d)

    @classmethod
    def fromisoformat(cls, date_string):
        if not isinstance(date_string, str):
            raise TypeError('fromisoformat: argument must be str')
        s = date_string
        try:
            if len(s) == 10 and s[4] == '-' and s[7] == '-':
                return cls(int(s[0:4]), int(s[5:7]), int(s[8:10]))
            if len(s) == 8 and s.isdigit():
                return cls(int(s[0:4]), int(s[4:6]), int(s[6:8]))
        except ValueError:
            pass
        raise ValueError(f'Invalid isoformat string: {date_string!r}')

    @classmethod
    def fromisocalendar(cls, year, week, day):
        return cls.fromordinal(_isoweek1monday(year) + (week - 1) * 7 + day - 1)

    @property
    def year(self):
        return self._year

    @property
    def month(self):
        return self._month

    @property
    def day(self):
        return self._day

    def __repr__(self):
        return f'datetime.{self.__class__.__qualname__}({self._year}, {self._month}, {self._day})'

    def isoformat(self):
        return f'{self._year:04d}-{self._month:02d}-{self._day:02d}'

    def __str__(self):
        return self.isoformat()

    def ctime(self):
        return f'{_DAYNAMES[self.isoweekday()]} {_MONTHNAMES[self._month]} {self._day:2d} 00:00:00 {self._year:04d}'

    def _yday(self):
        return self.toordinal() - _ymd2ord(self._year, 1, 1) + 1

    def strftime(self, format):
        return _strftime(format, self._year, self._month, self._day, 0, 0, 0, 0, self.weekday(), self._yday())

    def __format__(self, fmt):
        return self.strftime(_format_arg(fmt)) if fmt != '' else str(self)

    def timetuple(self):
        return (self._year, self._month, self._day, 0, 0, 0, self.weekday(), self._yday(), -1)

    def toordinal(self):
        return _ymd2ord(self._year, self._month, self._day)

    def replace(self, year=None, month=None, day=None):
        return type(self)(self._year if year is None else year, self._month if month is None else month, self._day if day is None else day)

    def weekday(self):
        return (self.toordinal() + 6) % 7

    def isoweekday(self):
        return self.toordinal() % 7 or 7

    def isocalendar(self):
        year = self._year
        week1monday = _isoweek1monday(year)
        today = self.toordinal()
        week, day = divmod(today - week1monday, 7)
        if week < 0:
            year -= 1
            week1monday = _isoweek1monday(year)
            week, day = divmod(today - week1monday, 7)
        elif week >= 52 and today >= _isoweek1monday(year + 1):
            year += 1
            week = 0
        return IsoCalendarDate(year, week + 1, day + 1)

    def _key(self):
        return (self._year, self._month, self._day)

    def __eq__(self, other):
        if isinstance(other, date) and not isinstance(other, datetime) and not isinstance(self, datetime):
            return self._key() == other._key()
        return NotImplemented

    def __lt__(self, other):
        if isinstance(other, date) and not isinstance(other, datetime):
            return self._key() < other._key()
        return NotImplemented

    def __le__(self, other):
        if isinstance(other, date) and not isinstance(other, datetime):
            return self._key() <= other._key()
        return NotImplemented

    def __gt__(self, other):
        if isinstance(other, date) and not isinstance(other, datetime):
            return self._key() > other._key()
        return NotImplemented

    def __ge__(self, other):
        if isinstance(other, date) and not isinstance(other, datetime):
            return self._key() >= other._key()
        return NotImplemented

    def __hash__(self):
        return hash(self._key())

    def __add__(self, other):
        if isinstance(other, timedelta):
            o = self.toordinal() + other.days
            if 0 < o <= _MAXORDINAL:
                return type(self).fromordinal(o)
            raise OverflowError('date value out of range')
        return NotImplemented

    __radd__ = __add__

    def __sub__(self, other):
        if isinstance(other, timedelta):
            return self + timedelta(-other.days)
        if isinstance(other, date) and not isinstance(other, datetime):
            return timedelta(self.toordinal() - other.toordinal())
        return NotImplemented

date.min = date(1, 1, 1)
date.max = date(9999, 12, 31)
date.resolution = timedelta(days=1)


class time:
    __slots__ = ('_hour', '_minute', '_second', '_microsecond', '_tzinfo')

    def __new__(cls, hour=0, minute=0, second=0, microsecond=0, tzinfo=None, *, fold=0):
        _check_time_fields(hour, minute, second, microsecond)
        self = object.__new__(cls)
        self._hour = hour
        self._minute = minute
        self._second = second
        self._microsecond = microsecond
        self._tzinfo = tzinfo
        return self

    hour = property(lambda self: self._hour)
    minute = property(lambda self: self._minute)
    second = property(lambda self: self._second)
    microsecond = property(lambda self: self._microsecond)
    tzinfo = property(lambda self: self._tzinfo)

    @classmethod
    def fromisoformat(cls, s):
        try:
            parts = s.split(':')
            h = int(parts[0])
            m = int(parts[1]) if len(parts) > 1 else 0
            sec = parts[2] if len(parts) > 2 else '0'
            us = 0
            if '.' in sec:
                sec, frac = sec.split('.')
                us = int((frac + '000000')[:6])
            return cls(h, m, int(sec), us)
        except (ValueError, IndexError):
            raise ValueError(f'Invalid isoformat string: {s!r}') from None

    def isoformat(self, timespec='auto'):
        s = f'{self._hour:02d}:{self._minute:02d}'
        if timespec == 'hours':
            s = f'{self._hour:02d}'
        elif timespec != 'minutes':
            s += f':{self._second:02d}'
            if (timespec == 'auto' and self._microsecond) or timespec == 'microseconds':
                s += f'.{self._microsecond:06d}'
            elif timespec == 'milliseconds':
                s += f'.{self._microsecond // 1000:03d}'
        if self._tzinfo is not None:
            s += self._tzinfo._fmt(':')
        return s

    def __str__(self):
        return self.isoformat()

    def strftime(self, format):
        return _strftime(format, 1900, 1, 1, self._hour, self._minute, self._second, self._microsecond, 0, 1, self._tzinfo)

    def __format__(self, fmt):
        return self.strftime(_format_arg(fmt)) if fmt != '' else str(self)

    def __repr__(self):
        if self._microsecond:
            s = f'{self._hour}, {self._minute}, {self._second}, {self._microsecond}'
        elif self._second:
            s = f'{self._hour}, {self._minute}, {self._second}'
        else:
            s = f'{self._hour}, {self._minute}'
        if self._tzinfo is not None:
            s += f', tzinfo={self._tzinfo!r}'
        return f'datetime.{self.__class__.__qualname__}({s})'

    def _key(self):
        return (self._hour, self._minute, self._second, self._microsecond)

    def __eq__(self, other):
        return self._key() == other._key() if isinstance(other, time) else NotImplemented

    def __lt__(self, other):
        return self._key() < other._key() if isinstance(other, time) else NotImplemented

    def __le__(self, other):
        return self._key() <= other._key() if isinstance(other, time) else NotImplemented

    def __gt__(self, other):
        return self._key() > other._key() if isinstance(other, time) else NotImplemented

    def __ge__(self, other):
        return self._key() >= other._key() if isinstance(other, time) else NotImplemented

    def __hash__(self):
        return hash(self._key())

    def replace(self, hour=None, minute=None, second=None, microsecond=None, tzinfo=True):
        return type(self)(self._hour if hour is None else hour, self._minute if minute is None else minute,
                          self._second if second is None else second, self._microsecond if microsecond is None else microsecond,
                          self._tzinfo if tzinfo is True else tzinfo)

time.min = time(0, 0, 0)
time.max = time(23, 59, 59, 999999)
time.resolution = timedelta(microseconds=1)


class datetime(date):
    __slots__ = ('_hour', '_minute', '_second', '_microsecond', '_tzinfo')

    def __new__(cls, year, month=None, day=None, hour=0, minute=0, second=0, microsecond=0, tzinfo=None, *, fold=0):
        self = date.__new__(cls, year, month, day)
        _check_time_fields(hour, minute, second, microsecond)
        self._hour = hour
        self._minute = minute
        self._second = second
        self._microsecond = microsecond
        self._tzinfo = tzinfo
        return self

    hour = property(lambda self: self._hour)
    minute = property(lambda self: self._minute)
    second = property(lambda self: self._second)
    microsecond = property(lambda self: self._microsecond)
    tzinfo = property(lambda self: self._tzinfo)

    @classmethod
    def fromtimestamp(cls, t, tz=None):
        frac, whole = _math.modf(t)
        us = round(frac * 1e6)
        if tz is None:
            y, m, d, hh, mm, ss, weekday, jday, dst = _time.localtime(whole)
            return cls(y, m, d, hh, mm, ss, us)
        y, m, d, hh, mm, ss, weekday, jday, dst = _time.gmtime(whole)
        return cls(y, m, d, hh, mm, ss, us, tz) + tz.utcoffset(None)

    @classmethod
    def utcfromtimestamp(cls, t):
        frac, whole = _math.modf(t)
        y, m, d, hh, mm, ss, weekday, jday, dst = _time.gmtime(whole)
        return cls(y, m, d, hh, mm, ss, round(frac * 1e6))

    @classmethod
    def now(cls, tz=None):
        return cls.fromtimestamp(_time.time(), tz)

    @classmethod
    def today(cls):
        return cls.fromtimestamp(_time.time())

    @classmethod
    def utcnow(cls):
        return cls.utcfromtimestamp(_time.time())

    @classmethod
    def combine(cls, date, time, tzinfo=True):
        if tzinfo is True:
            tzinfo = time.tzinfo
        return cls(date.year, date.month, date.day, time.hour, time.minute, time.second, time.microsecond, tzinfo)

    @classmethod
    def fromisoformat(cls, s):
        if not isinstance(s, str):
            raise TypeError('fromisoformat: argument must be str')
        try:
            d = date.fromisoformat(s[:10])
            rest = s[11:]
            tz = None
            if rest.endswith('Z'):
                tz = timezone.utc
                rest = rest[:-1]
            for sign in '+-':
                k = rest.find(sign)
                if k > 0:
                    off = rest[k + 1:].replace(':', '')
                    delta = timedelta(hours=int(off[:2]), minutes=int(off[2:4] or 0))
                    tz = timezone(delta if sign == '+' else -delta)
                    rest = rest[:k]
            t = time.fromisoformat(rest) if rest else time()
            return cls.combine(d, t, tz)
        except (ValueError, IndexError):
            raise ValueError(f'Invalid isoformat string: {s!r}') from None

    @classmethod
    def strptime(cls, date_string, format):
        vals = {'Y': 1900, 'm': 1, 'd': 1, 'H': 0, 'M': 0, 'S': 0, 'f': 0}
        pm = None
        i = 0
        j = 0
        s = date_string
        bad = ValueError(f'time data {date_string!r} does not match format {format!r}')
        while i < len(format):
            c = format[i]
            if c == '%' and i + 1 < len(format):
                k = format[i + 1]
                i += 2
                if k in 'YmdHMSyfIj':
                    width = {'Y': 4, 'f': 6, 'j': 3}.get(k, 2)
                    start = j
                    while j < len(s) and j - start < width and s[j].isdigit():
                        j += 1
                    if j == start:
                        raise bad
                    num = int(s[start:j])
                    if k == 'y':
                        vals['Y'] = num + (2000 if num < 69 else 1900)
                    elif k == 'I':
                        vals['H'] = num
                    elif k == 'f':
                        vals['f'] = int((s[start:j] + '000000')[:6])
                    else:
                        vals[k] = num
                elif k in 'bBaA':
                    names = {'b': _MONTHNAMES, 'B': _FULLMONTHS, 'a': _DAYNAMES, 'A': _FULLDAYS}[k]
                    for idx, nm in enumerate(names):
                        if nm and s[j:j + len(nm)].lower() == nm.lower():
                            if k in 'bB':
                                vals['m'] = idx
                            j += len(nm)
                            break
                    else:
                        raise bad
                elif k == 'p':
                    pm = s[j:j + 2].upper() == 'PM'
                    j += 2
                elif k == '%':
                    if s[j:j + 1] != '%':
                        raise bad
                    j += 1
                else:
                    raise bad
            else:
                if j >= len(s) or s[j] != c:
                    raise bad
                i += 1
                j += 1
        if j != len(s):
            raise ValueError(f'unconverted data remains: {s[j:]}')
        if pm is not None:
            vals['H'] = vals['H'] % 12 + (12 if pm else 0)
        return cls(vals['Y'], vals['m'], vals['d'], vals['H'], vals['M'], vals['S'], vals['f'])

    def date(self):
        return date(self._year, self._month, self._day)

    def time(self):
        return time(self._hour, self._minute, self._second, self._microsecond)

    def timetz(self):
        return time(self._hour, self._minute, self._second, self._microsecond, self._tzinfo)

    def utcoffset(self):
        return None if self._tzinfo is None else self._tzinfo.utcoffset(self)

    def tzname(self):
        return None if self._tzinfo is None else self._tzinfo.tzname(self)

    def timestamp(self):
        if self._tzinfo is None:
            return (self - datetime(1970, 1, 1)).total_seconds()
        return (self - _EPOCH).total_seconds()

    def astimezone(self, tz=None):
        if tz is None:
            return self
        base = self if self._tzinfo is None else (self - self.utcoffset()).replace(tzinfo=None)
        return (base + tz.utcoffset(None)).replace(tzinfo=tz)

    def replace(self, year=None, month=None, day=None, hour=None, minute=None, second=None, microsecond=None, tzinfo=True, *, fold=None):
        return type(self)(self._year if year is None else year, self._month if month is None else month,
                          self._day if day is None else day, self._hour if hour is None else hour,
                          self._minute if minute is None else minute, self._second if second is None else second,
                          self._microsecond if microsecond is None else microsecond, self._tzinfo if tzinfo is True else tzinfo)

    def isoformat(self, sep='T', timespec='auto'):
        return f'{self._year:04d}-{self._month:02d}-{self._day:02d}{sep}' + time(self._hour, self._minute, self._second, self._microsecond, self._tzinfo).isoformat(timespec)

    def __str__(self):
        return self.isoformat(sep=' ')

    def ctime(self):
        return f'{_DAYNAMES[self.isoweekday()]} {_MONTHNAMES[self._month]} {self._day:2d} {self._hour:02d}:{self._minute:02d}:{self._second:02d} {self._year:04d}'

    def strftime(self, format):
        return _strftime(format, self._year, self._month, self._day, self._hour, self._minute, self._second, self._microsecond,
                         self.weekday(), self._yday(), self._tzinfo)

    def timetuple(self):
        return (self._year, self._month, self._day, self._hour, self._minute, self._second, self.weekday(), self._yday(), -1)

    def __repr__(self):
        L = [self._year, self._month, self._day, self._hour, self._minute, self._second, self._microsecond]
        if L[-1] == 0:
            del L[-1]
        if L[-1] == 0:
            del L[-1]
        s = ', '.join(map(str, L))
        if self._tzinfo is not None:
            s += f', tzinfo={self._tzinfo!r}'
        return f'datetime.{self.__class__.__qualname__}({s})'

    def _us(self):
        us = ((self.toordinal() * 24 + self._hour) * 60 + self._minute) * 60 + self._second
        us = us * 1000000 + self._microsecond
        if self._tzinfo is not None:
            us -= self._tzinfo.utcoffset(self)._to_us()
        return us

    def _pair(self, other):
        if (self._tzinfo is None) != (other._tzinfo is None):
            raise TypeError("can't compare offset-naive and offset-aware datetimes")
        return self._us(), other._us()

    def __eq__(self, other):
        if isinstance(other, datetime):
            if (self._tzinfo is None) != (other._tzinfo is None):
                return False
            a, b = self._pair(other)
            return a == b
        if isinstance(other, date):
            return False
        return NotImplemented

    def __lt__(self, other):
        if isinstance(other, datetime):
            a, b = self._pair(other)
            return a < b
        if isinstance(other, date):
            raise TypeError("can't compare datetime.datetime to datetime.date")
        return NotImplemented

    def __le__(self, other):
        if isinstance(other, datetime):
            a, b = self._pair(other)
            return a <= b
        return NotImplemented

    def __gt__(self, other):
        if isinstance(other, datetime):
            a, b = self._pair(other)
            return a > b
        return NotImplemented

    def __ge__(self, other):
        if isinstance(other, datetime):
            a, b = self._pair(other)
            return a >= b
        return NotImplemented

    def __hash__(self):
        return hash(self._us())

    def __add__(self, other):
        if not isinstance(other, timedelta):
            return NotImplemented
        us = ((self.toordinal() * 24 + self._hour) * 60 + self._minute) * 60 + self._second
        us = us * 1000000 + self._microsecond + other._to_us()
        days, rem = divmod(us, 86400 * 1000000)
        if not 0 < days <= _MAXORDINAL:
            raise OverflowError('date value out of range')
        y, m, d = _ord2ymd(days)
        secs, usec = divmod(rem, 1000000)
        hh, rem2 = divmod(secs, 3600)
        mm, ss = divmod(rem2, 60)
        return type(self)(y, m, d, hh, mm, ss, usec, self._tzinfo)

    __radd__ = __add__

    def __sub__(self, other):
        if isinstance(other, timedelta):
            return self + -other
        if isinstance(other, datetime):
            a, b = self._pair(other)
            return timedelta(microseconds=a - b)
        return NotImplemented

datetime.min = datetime(1, 1, 1)
datetime.max = datetime(9999, 12, 31, 23, 59, 59, 999999)
datetime.resolution = timedelta(microseconds=1)
_EPOCH = datetime(1970, 1, 1, tzinfo=timezone.utc)
`;
PY_SRC.asyncio = String.raw`
# A small event loop: tasks take turns, and sleeping moves a virtual clock, so programs never really wait.
import heapq as _heapq
from collections import deque as _deque

class CancelledError(BaseException):
    pass

class InvalidStateError(Exception):
    pass

TimeoutError = TimeoutError

class _Suspend:
    __slots__ = ('what',)

    def __init__(self, what=None):
        self.what = what

    def __await__(self):
        return (yield self.what)

_loop = None
_task_count = 0

def iscoroutine(obj):
    return type(obj).__name__ == 'coroutine'

def iscoroutinefunction(func):
    return getattr(func, '_is_coroutine', False)

class Future:
    def __init__(self):
        self._done = False
        self._result = None
        self._exc = None
        self._cancelled = False
        self._callbacks = []
        self._waiters = []

    def done(self):
        return self._done

    def cancelled(self):
        return self._cancelled

    def result(self):
        if self._cancelled:
            raise self._exc
        if not self._done:
            raise InvalidStateError('Result is not set.')
        if self._exc is not None:
            raise self._exc
        return self._result

    def exception(self):
        if not self._done:
            raise InvalidStateError('Exception is not set.')
        return self._exc

    def set_result(self, value):
        if self._done:
            raise InvalidStateError('invalid state')
        self._result = value
        self._finish()

    def set_exception(self, exc):
        if self._done:
            raise InvalidStateError('invalid state')
        self._exc = exc() if isinstance(exc, type) else exc
        self._finish()

    def _finish(self):
        self._done = True
        for t in self._waiters:
            _loop._ready.append(t)
        self._waiters = []
        for cb in self._callbacks:
            cb(self)

    def add_done_callback(self, fn):
        if self._done:
            fn(self)
        else:
            self._callbacks.append(fn)

    def cancel(self, msg=None):
        if self._done:
            return False
        self._cancelled = True
        self._exc = CancelledError() if msg is None else CancelledError(msg)
        self._finish()
        return True

    def __await__(self):
        if not self._done:
            yield ('wait', self)
        return self.result()

class Task(Future):
    def __init__(self, coro, *, name=None):
        global _task_count
        super().__init__()
        _task_count += 1
        self._coro = coro
        self._name = name or f'Task-{_task_count}'
        self._cancel_pending = False
        get_event_loop()._ready.append(self)

    def get_name(self):
        return self._name

    def set_name(self, name):
        self._name = name

    def get_coro(self):
        return self._coro

    def cancel(self, msg=None):
        if self._done:
            return False
        self._cancel_pending = True
        if self not in _loop._ready:
            _loop._ready.append(self)
        return True

    def __repr__(self):
        return f"<Task {'finished' if self._done else 'pending'} name={self._name!r}>"

    def _step(self):
        try:
            if self._cancel_pending:
                self._cancel_pending = False
                what = self._coro.throw(CancelledError())
            else:
                what = self._coro.send(None)
        except StopIteration as e:
            self._result = e.value
            self._finish()
            return
        except CancelledError as e:
            self._cancelled = True
            self._exc = e
            self._finish()
            return
        except BaseException as e:
            self._exc = e
            self._finish()
            return
        if isinstance(what, tuple) and what and what[0] == 'sleep':
            _loop._sleep(self, what[1])
        elif isinstance(what, tuple) and what and what[0] == 'wait':
            if what[1]._done:
                _loop._ready.append(self)
            else:
                what[1]._waiters.append(self)
        else:
            _loop._ready.append(self)

class _Loop:
    def __init__(self):
        self._ready = _deque()
        self._timers = []
        self._now = 0.0
        self._seq = 0
        self._running = False

    def time(self):
        return self._now

    def _sleep(self, task, delay):
        self._seq += 1
        _heapq.heappush(self._timers, (self._now + max(0, delay), self._seq, task))

    def create_task(self, coro, *, name=None):
        return Task(coro, name=name)

    def create_future(self):
        return Future()

    def run_until_complete(self, aw):
        main = ensure_future(aw)
        self._running = True
        try:
            while not main._done:
                if not self._ready:
                    if not self._timers:
                        raise RuntimeError('Event loop stopped before Future completed.')
                    t, _, task = _heapq.heappop(self._timers)
                    self._now = max(self._now, t)
                    self._ready.append(task)
                    while self._timers and self._timers[0][0] <= self._now:
                        self._ready.append(_heapq.heappop(self._timers)[2])
                task = self._ready.popleft()
                if not task._done:
                    task._step()
        finally:
            self._running = False
        return main.result()

    def is_running(self):
        return self._running

    def close(self):
        pass

def get_event_loop():
    global _loop
    if _loop is None:
        _loop = _Loop()
    return _loop

get_running_loop = get_event_loop
new_event_loop = _Loop

def set_event_loop(loop):
    global _loop
    _loop = loop

def run(main, *, debug=None, loop_factory=None):
    global _loop
    if not iscoroutine(main):
        raise ValueError(f'a coroutine was expected, got {main!r}')
    saved = _loop
    _loop = _Loop()
    try:
        return _loop.run_until_complete(main)
    finally:
        _loop = saved

def ensure_future(coro_or_future, *, loop=None):
    aw = coro_or_future
    if isinstance(aw, Future):
        return aw
    get_event_loop()
    if iscoroutine(aw):
        return Task(aw)
    async def _wrap():
        return await aw
    return Task(_wrap())

def create_task(coro, *, name=None, context=None):
    return Task(coro, name=name)

async def sleep(delay, result=None):
    if delay <= 0:
        await _Suspend()
    else:
        await _Suspend(('sleep', delay))
    return result

async def gather(*aws, return_exceptions=False):
    tasks = [ensure_future(a) for a in aws]
    results = []
    for t in tasks:
        try:
            results.append(await t)
        except BaseException as e:
            if return_exceptions and not isinstance(e, CancelledError):
                results.append(e)
            else:
                raise
    return results

async def wait_for(fut, timeout):
    t = ensure_future(fut)
    if timeout is None:
        return await t
    end = _loop._now + timeout
    while not t._done:
        if _loop._now >= end:
            t.cancel()
            raise TimeoutError()
        await sleep(min(0.001, end - _loop._now))
    return t.result()

FIRST_COMPLETED = 'FIRST_COMPLETED'
FIRST_EXCEPTION = 'FIRST_EXCEPTION'
ALL_COMPLETED = 'ALL_COMPLETED'

async def wait(fs, *, timeout=None, return_when=ALL_COMPLETED):
    tasks = {ensure_future(a) for a in fs}
    while True:
        done = {t for t in tasks if t._done}
        if return_when == FIRST_COMPLETED and done:
            break
        if return_when == FIRST_EXCEPTION and any(t._exc is not None for t in done):
            break
        if len(done) == len(tasks):
            break
        await sleep(0)
    return done, tasks - done

def as_completed(fs, *, timeout=None):
    pending = [ensure_future(a) for a in fs]
    async def _next():
        while True:
            for t in pending:
                if t._done:
                    pending.remove(t)
                    return t.result()
            await sleep(0)
    return [_next() for _ in range(len(pending))]

async def to_thread(func, /, *args, **kwargs):
    return func(*args, **kwargs)

class Event:
    def __init__(self):
        self._flag = False

    def is_set(self):
        return self._flag

    def set(self):
        self._flag = True

    def clear(self):
        self._flag = False

    async def wait(self):
        while not self._flag:
            await sleep(0)
        return True

class Lock:
    def __init__(self):
        self._locked = False

    def locked(self):
        return self._locked

    async def acquire(self):
        while self._locked:
            await sleep(0)
        self._locked = True
        return True

    def release(self):
        if not self._locked:
            raise RuntimeError('Lock is not acquired.')
        self._locked = False

    async def __aenter__(self):
        await self.acquire()

    async def __aexit__(self, *exc):
        self.release()

class Semaphore:
    def __init__(self, value=1):
        if value < 0:
            raise ValueError('Semaphore initial value must be >= 0')
        self._value = value

    def locked(self):
        return self._value == 0

    async def acquire(self):
        while self._value <= 0:
            await sleep(0)
        self._value -= 1
        return True

    def release(self):
        self._value += 1

    async def __aenter__(self):
        await self.acquire()

    async def __aexit__(self, *exc):
        self.release()

BoundedSemaphore = Semaphore

class QueueEmpty(Exception):
    pass

class QueueFull(Exception):
    pass

class Queue:
    def __init__(self, maxsize=0):
        self._maxsize = maxsize
        self._q = _deque()
        self._unfinished = 0

    def qsize(self):
        return len(self._q)

    @property
    def maxsize(self):
        return self._maxsize

    def empty(self):
        return not self._q

    def full(self):
        return 0 < self._maxsize <= len(self._q)

    def _put(self, item):
        self._q.append(item)

    def _get(self):
        return self._q.popleft()

    async def put(self, item):
        while self.full():
            await sleep(0)
        self.put_nowait(item)

    def put_nowait(self, item):
        if self.full():
            raise QueueFull
        self._put(item)
        self._unfinished += 1

    async def get(self):
        while self.empty():
            await sleep(0)
        return self.get_nowait()

    def get_nowait(self):
        if self.empty():
            raise QueueEmpty
        return self._get()

    def task_done(self):
        if self._unfinished <= 0:
            raise ValueError('task_done() called too many times')
        self._unfinished -= 1

    async def join(self):
        while self._unfinished:
            await sleep(0)

class PriorityQueue(Queue):
    def __init__(self, maxsize=0):
        super().__init__(maxsize)
        self._q = []

    def _put(self, item):
        _heapq.heappush(self._q, item)

    def _get(self):
        return _heapq.heappop(self._q)

class LifoQueue(Queue):
    def __init__(self, maxsize=0):
        super().__init__(maxsize)
        self._q = []

    def _get(self):
        return self._q.pop()

class TaskGroup:
    def __init__(self):
        self._tasks = []

    async def __aenter__(self):
        return self

    def create_task(self, coro, *, name=None):
        t = Task(coro, name=name)
        self._tasks.append(t)
        return t

    async def __aexit__(self, et, exc, tb):
        errors = []
        for t in self._tasks:
            try:
                await t
            except Exception as e:
                errors.append(e)
        if errors:
            raise ExceptionGroup('unhandled errors in a TaskGroup', errors)
        return False
`;
