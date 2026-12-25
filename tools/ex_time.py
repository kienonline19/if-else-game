"""Time every solution of the practice problems in CPython, and check the complexity each one claims:
   node ex_measure.js, then python ex_time.py [--check]      (--check: only the check, no new timing)

It takes the inputs ex_measure.js chose, runs each solution several times on each of them, and adds the fastest time in
milliseconds to ex_meas.json ("py"). Other programs on the computer can only make a run slower, so the fastest one says the
most about the program. Only the program itself is timed, not Python's start-up.
Many processors mix fast and slow cores. The timing looks for the fast ones first, and stays on them.

The check: when the input grows from one size to the next, the steps the page's Python counts and the time CPython takes
must grow about as the claimed O(...) does. Steps do not see the work inside a sort or a slice, but the time does.
A claim with a sum, such as O(V log log V + n), may grow like either part.
"""
import ctypes, io, json, math, multiprocessing, os, re, sys, time
import ex_gen

HERE = os.path.dirname(os.path.abspath(__file__))


def inputs_of(e, m):
    if 'n' not in m:
        return [e['tests'][m['test']]['i']]
    return m.get('inp') or [ex_gen.expand(ex_gen.fill(e['big']['tpl'], n)) for n in m['n']]


class MemFile(io.StringIO):
    """A text file kept in memory, as the page keeps it: the time of the disk says nothing about the program."""

    def __init__(self, files, name, mode):
        if 'r' in mode and name not in files:
            raise FileNotFoundError(2, 'No such file or directory', name)
        super().__init__('' if 'w' in mode else files.get(name, ''))
        if 'a' in mode:
            self.seek(0, 2)
        self.files, self.name, self.keep = files, name, 'r' not in mode or '+' in mode

    def close(self):
        if self.keep and not self.closed:
            self.files[self.name] = self.getvalue()
        super().close()


def once(code, inp):
    old = sys.stdin, sys.stdout, sys.getrecursionlimit()
    sys.stdin, sys.stdout = io.StringIO(inp), io.StringIO()
    files = {}
    space = {'__name__': '__main__', 'open': lambda name, mode='r', *a, **k: MemFile(files, name, mode)}
    try:
        t = time.perf_counter()
        try:
            exec(code, space)
        except SystemExit:
            pass
        return (time.perf_counter() - t) * 1000
    finally:
        sys.stdin, sys.stdout = old[:2]
        sys.setrecursionlimit(old[2])


def job(args):
    e, m = args
    out = []
    ins = [i + '\n' if i and not i.endswith('\n') else i for i in inputs_of(e, m)]
    for j, s in enumerate(e['sols']):
        code, row = compile(s['c'], 'solution.py', 'exec'), []
        for k, inp in enumerate(ins):
            if m['steps'][j][k] is None:      # the judge stops it: too slow to time here too
                row.append(None)
                continue
            # at least 5 runs, and on until 4 in a row bring no better time (at most half a second in all)
            best, total, runs, same = math.inf, 0, 0, 0
            while runs < 3 or ((runs < 5 or same < 4 or total < 12) and total < 500 and runs < 400):
                t = once(code, inp)
                same = same + 1 if t > best * .98 else 0
                best, total, runs = min(best, t), total + t, runs + 1
            row.append(float(f'{best:.3g}'))
        out.append(row)
    return e['id'], out


# ---------- staying on the fast cores ----------
def stay_on(threads):
    """Keep this process, and the ones it starts, on these processor threads."""
    if hasattr(os, 'sched_setaffinity'):
        os.sched_setaffinity(0, threads)
    elif sys.platform == 'win32':
        k = ctypes.WinDLL('kernel32')
        k.GetCurrentProcess.restype = ctypes.c_void_p
        k.SetProcessAffinityMask.argtypes = [ctypes.c_void_p, ctypes.c_size_t]
        k.SetProcessAffinityMask(k.GetCurrentProcess(), sum(1 << t for t in threads))


def fast_threads():
    """Do the same work on every processor thread, and keep those that are about as fast as the fastest."""
    took = {}
    for t in range(os.cpu_count()):
        stay_on([t])
        time.sleep(0.002)
        best = math.inf
        for _ in range(4):
            t0, s = time.perf_counter(), 0
            for i in range(200000):
                s += i * i % 7
            best = min(best, time.perf_counter() - t0)
        took[t] = best
    good = [t for t, v in took.items() if v < 1.25 * min(took.values())]
    stay_on(good)
    return good


def begin(queue):
    stay_on([queue.get()])


# ---------- does the claimed time fit? ----------
def factor(sym, n, square):
    """The size of one name in a claim, when the longest input of the problem has size n."""
    return {'n': n, 'm': n, 'N': n * n, 'P': n, 'y': n, 'h': n, 'L': n, 'p': n, 'q': n, 'r': n, 's': n, 't': n,
            'd': 1, 'V': 1, 'k': 1, 'b': 1, 'g': 1, 'w': 1}.get(sym, 1)


SPECIAL = {'O((n + m) log(n + m))': ['n log n'], 'O(2ⁿ)': None, 'O(n · n!)': None, 'O(n² · n!)': None, 'O(8!)': None,
           'O(8⁶⁴) at worst': None, 'O(chosen exercise)': None, 'O(L + w log w)': ['L', 'L log L'], 'O(L · m)': ['L'],
           'O(N log N) or O(N²)': ['N log N', 'N²'], 'O(log(B / ε))': None}
POW = {'²': 2, '³': 3, '⁴': 4}


def term(t, n, digits):
    v = 1.0
    t = re.sub(r'log log (\w)', lambda m: f'<{math.log2(math.log2(factor(m[1], n, 0) + 1) + 1) + 1}>', t)
    t = re.sub(r'log (\w)', lambda m: f'<{math.log2(factor(m[1], n, 0)) + 1}>', t)
    t = re.sub(r'√(\w)', lambda m: f'<{math.sqrt(factor(m[1], n, 0))}>', t)
    for x, name, p in re.findall(r'<([\d.e+]+)>|([A-Za-z])([²³⁴]?)', t):
        v *= float(x) if x else (digits if name == 'd' and digits else factor(name, n, 0)) ** POW.get(p, 1)
    return v


def growth(claim, a, b, plain):
    """The least and the most a program of this complexity may grow from size a to size b."""
    if claim in SPECIAL:
        terms = SPECIAL[claim]
    else:
        terms = claim[2:-1].split(' + ')
    if terms is None:
        return None
    da, db = (len(str(a)), len(str(b))) if plain else (0, 0)
    g = [term(t, b, db) / term(t, a, da) for t in terms]
    return min(g), max(g)


# Where the numbers rightly do not follow the claim.
KNOWN = {
    '119': 'most numbers have a small divisor: √n tries is the most, not the usual', 'F17': 'the same',
    '236': 'comparing two slices counts as one step', '301': 'the same', '302': 'the same', '364': 'the same', '365': 'the same',
    '267': 'moving the entries over is one step, and so fast that the searches take most of the time', '270': 'the same',
}


def check(ex, meas):
    bad = n = 0
    for e in ex:
        m = meas[e['id']]
        if len(m.get('n', [])) < 2:
            continue
        for j, s in enumerate(e['sols']):
            for what, low in (('steps', 60), ('py', 0.25)):
                row = m[what][j] if what in m else []
                k = max((i for i, v in enumerate(row) if v is not None), default=0)
                if k < 1 or row[k - 1] < low:
                    continue
                g = growth(s['time'], m['n'][k - 1], m['n'][k], e['big'].get('plain'))
                if g is None:
                    continue
                n += 1
                # large lists no longer fit in the processor's cache: the time may grow up to twice as fast as the steps
                real, loose = row[k] / row[k - 1], 1.35 if what == 'steps' else 2.2
                if not g[0] / loose <= real <= g[1] * loose and e['id'] not in KNOWN:
                    bad += 1
                    print(f"{e['id']} {e['t']} / {s['t']}: {s['time']} grows ×{g[0]:.1f}" + (f'–{g[1]:.1f}' if g[1] - g[0] > .1 else '') +
                          f" from n = {m['n'][k - 1]} to {m['n'][k]}, but {'the steps grow' if what == 'steps' else 'the time grows'} ×{real:.1f}  {row}")
    print(f'{n} growth checks, {bad} to look at')
    return bad


if __name__ == '__main__':
    ex = json.load(io.open(os.path.join(HERE, 'ex.json'), encoding='utf-8'))['ex']
    path = os.path.join(HERE, 'ex_meas.json')
    meas = json.load(io.open(path, encoding='utf-8'))
    if '--check' not in sys.argv:
        good = fast_threads()
        cores = good[::2]                        # a fast core often runs two threads: use one of them
        jobs = cores[1:4] or cores               # leave the first core to everything else
        print(f'{len(good)} fast threads of {os.cpu_count()}, timing on {len(jobs)} at once')
        t0, queue = time.time(), multiprocessing.Queue()
        for c in jobs:
            queue.put(c)
        with multiprocessing.Pool(len(jobs), begin, (queue,)) as pool:
            for xid, rows in pool.imap_unordered(job, [(e, meas[e['id']]) for e in ex], 4):
                meas[xid]['py'] = rows
            pool.close()
            pool.join()
        with io.open(path, 'w', encoding='utf-8', newline='\n') as f:
            f.write('{\n' + ',\n'.join(f'{json.dumps(k)}: {json.dumps(v, ensure_ascii=False, separators=(",", ":"))}' for k, v in meas.items()) + '\n}\n')
        print(f'{len(ex)} problems timed in {time.time() - t0:.0f} s')
    sys.exit(1 if check(ex, meas) else 0)
