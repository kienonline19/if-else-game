# The References tab: short lessons with links to reliable pages, and which of them belong to which exercise.
#   python refs.py           run every example, match the lessons to the 234 levels and the practice problems, write refs.json
#   python refs.py --show    print which lessons every level and problem gets
#   python refs.py --links   ask every linked page whether it (and the section) still exists; needs the internet
# The lessons are in ref_cards.py. Problems get theirs by the rules below, levels by hand.
import contextlib, io, json, os, re, sys, tempfile
import ref_cards
from ref_cards import CARDS, SITES

HERE = os.path.dirname(os.path.abspath(__file__))
LEAST, MOST = 3, 6          # how many lessons an exercise gets


def run(code):
    'What the example prints, run by the real Python.'
    out = io.StringIO()
    with contextlib.redirect_stdout(out):
        exec(compile(code, 'example', 'exec'), {'__name__': '__main__'})
    return '\n'.join(line.rstrip() for line in out.getvalue().splitlines()).rstrip()


# ---------- practice problems ----------
class P:
    'One problem, with everything a rule may look at.'
    def __init__(self, e):
        self.id, self.u, self.tp = e['id'], e['u'], set(e['tp'])
        self.t = e['t'].lower()
        self.x = (e['text'] + ' ' + e['in'] + ' ' + e['out']).lower()
        self.code = '\n'.join(s['c'] for s in e['sols'])
        self.real = bool(e['real'])


# A rule: the lesson, and when it fits. t: words of the title, x: words of the text, c: words of the solutions' code
# (patterns), tp: any of these topics, u: one of these units, ids: exactly these problems, no: not if the title has this.
# Put the most special lessons first: an exercise takes them from the top.
RULES = []


def r(card, t=None, x=None, c=None, tp=None, u=None, ids=None, no=None):
    RULES.append((card, dict(t=t, x=x, c=c, tp=set((tp or '').split()), u=u, ids=set((ids or '').split()), no=no)))


def fits(p, w):
    if w['no'] and re.search(w['no'], p.t):
        return False
    if w['ids'] and p.id in w['ids']:
        return True
    if w['ids'] and not (w['t'] or w['x'] or w['c'] or w['tp'] or w['u']):
        return False
    if w['u'] and p.u not in w['u']:
        return False
    if w['tp'] and not w['tp'] & p.tp:
        return False
    for k in 'txc':
        if w[k] and not re.search(w[k], getattr(p, {'t': 't', 'x': 'x', 'c': 'code'}[k]), re.M):
            return False
    return bool(w['t'] or w['x'] or w['c'] or w['tp'] or w['u'])


exec(compile(open(os.path.join(HERE, 'ref_rules.py'), encoding='utf-8').read(), 'ref_rules.py', 'exec'))


def for_problem(p):
    got = []
    for card, w in RULES:
        if card not in got and fits(p, w):
            got.append(card)
    return got[:MOST - 1] + ['raise']


# ---------- check, match and write ----------
def main():
    bad = []
    cards = {}
    old = os.getcwd()
    with tempfile.TemporaryDirectory() as tmp:
        os.chdir(tmp)           # the examples about files write there
        try:
            for k, (group, ten, tvi, en, vi, code, links) in CARDS.items():
                code = code.strip('\n')
                try:
                    out = run(code + '\n')
                except BaseException as e:
                    bad.append(f'the example of {k} fails: {e!r}')
                    continue
                if not out or len(out.splitlines()) > 9 or max(map(len, code.splitlines())) > 66:
                    bad.append(f'the example of {k} prints nothing or too much, or has a line that is too long')
                urls = [ref_cards.link(s) for s in links]
                if not 2 <= len(urls) <= 4 or len({u for _, u, _ in urls}) < len(urls) or all(SITES[s][2] == 'vi' for s, _, _ in urls):
                    bad.append(f'{k} needs two to four different links, not only Vietnamese ones')
                if group not in 'pma' or not all((ten, tvi, en, vi)):
                    bad.append(f'{k}: something is missing')
                for s in (en, vi):
                    tags = re.findall(r'</?(\w+)', s)
                    if set(tags) - {'code', 'i', 'b', 'sub', 'sup'} or len(tags) % 2 or re.search(r'&(?!lt;|gt;|amp;)', s):
                        bad.append(f'{k}: odd markup in {s[:40]!r}')
                cards[k] = [group, [ten, tvi], [en, vi], code, out, urls]
        finally:
            os.chdir(old)

    ex = json.load(open(os.path.join(HERE, 'ex.json'), encoding='utf-8'))['ex']
    of = {e['id']: for_problem(P(e)) for e in ex}
    titles = {e['id']: e['t'] for e in ex}
    levels = {}
    for line in LEVELS.strip().splitlines():
        for part in line.split('|'):
            k, *cs = part.split()
            if k in levels:
                bad.append(f'level {k} is listed twice')
            levels[k] = cs + ['input']
    for name, m in (('problem', of), ('level', levels)):
        for k, cs in m.items():
            if not LEAST <= len(cs) <= MOST or len(set(cs)) < len(cs) or any(c not in cards for c in cs):
                bad.append(f'{name} {k} has odd lessons: {" ".join(cs)}')
    used = {c for m in (of, levels) for cs in m.values() for c in cs}
    for c in CARDS:
        if c not in used:
            bad.append(f'nobody uses {c}')
    if '--show' in sys.argv:
        for k, cs in levels.items():
            print('level', k, '|', ' '.join(cs))
        for k, cs in of.items():
            print(k, titles[k], '|', ' '.join(cs))
    for b in bad:
        print('!', b)
    if bad:
        raise SystemExit(f'{len(bad)} problems, refs.json was not written')
    data = {'sites': SITES, 'more': [ref_cards.link(s) for s in ref_cards.MORE], 'cards': cards,
            'levels': {k: ' '.join(v) for k, v in levels.items()}, 'ex': {k: ' '.join(v) for k, v in of.items()}}
    with open(os.path.join(HERE, 'refs.json'), 'w', encoding='utf-8', newline='\n') as f:
        lines = lambda v: '{\n' + ',\n'.join(f'  {json.dumps(a)}: {json.dumps(b, ensure_ascii=False)}' for a, b in v.items()) + '\n}'
        f.write('{\n' + ',\n'.join(f'{json.dumps(k)}: ' + (lines(v) if isinstance(v, dict) else json.dumps(v, ensure_ascii=False)) for k, v in data.items()) + '\n}\n')
    links = {(s, u) for c in cards.values() for s, u, _ in c[5]}
    n = [len(v) for v in list(of.values()) + list(levels.values())]
    print(f'{len(cards)} lessons with {len(links)} different links; {len(levels)} levels and {len(of)} problems get '
          f'{min(n)} to {max(n)} of them, {sum(n) / len(n):.1f} on average')


# ---------- do the linked pages still exist? ----------
def check_links():
    import concurrent.futures, gzip, html, http.client, time, urllib.parse
    links = {}
    for some in [c[6] for c in CARDS.values()] + [ref_cards.MORE]:
        for s in some:
            site, path, title = ref_cards.link(s)
            links[site, path] = title
    bad, seen, took = [], [], {}

    class Site:
        'One connection to a site, which answers one question after the other. (Quicker than a new one for every page.)'
        def __init__(self, s):
            self.at = urllib.parse.urlsplit(SITES[s][1])
            self.con = None

        def get(self, url):
            path = url[len(f'https://{self.at.netloc}'):]
            for again in (True, False):
                try:
                    if not self.con:
                        self.con = http.client.HTTPSConnection(self.at.netloc, timeout=30)
                    self.con.request('GET', path, headers={'User-Agent': 'link-check/1.0', 'Accept-Encoding': 'gzip'})
                    r = self.con.getresponse()
                    body = r.read()
                    break
                except (http.client.HTTPException, OSError):
                    self.con = None         # the site has hung up: once more with a new connection
                    if not again:
                        raise
            if r.getheader('Content-Encoding') == 'gzip':
                body = gzip.decompress(body)
            return r.status, r.getheader('Location'), body.decode('utf-8', 'replace')

    def wiki(site):
        'Wikipedia asks programs to use its interface: 50 titles in one request.'
        at, ps = Site(site), [p for s, p in links if s == site]
        for i in range(0, len(ps), 50):
            q = urllib.parse.urlencode({'action': 'query', 'format': 'json', 'formatversion': 2, 'titles': '|'.join(ps[i:i + 50])})
            d = json.loads(at.get(SITES[site][1].replace('/wiki/', '/w/api.php?') + q)[2])['query']
            for p in d['pages']:
                seen.append((site, p['title']))
                if p.get('missing') or p.get('invalid'):
                    bad.append(f'{site} has no article {p["title"]!r}')

    def pages(site, part=0, parts=1):
        'Every page once. In the Python documentation the section must be there, elsewhere the title must fit.'
        at, by = Site(site), {}
        for (s, p), title in links.items():
            if s == site:
                page, _, anchor = p.partition('#')
                by.setdefault(page, []).append((anchor, title))
        for page, want in list(by.items())[part::parts]:
            url = SITES[site][1] + page
            try:
                status, moved, body = at.get(url)
            except (http.client.HTTPException, OSError) as e:
                bad.append(f'{url}: {e!r}')
                continue
            seen.extend((site, page + a) for a, _ in want)
            if status != 200:
                bad.append(f'{url} answers {status} {moved or ""}')
                continue
            ids = set(re.findall(r'\bid="([^"]+)"', body))
            m = re.search(r'<title[^>]*>(.*?)</title>', body, re.S | re.I)
            head = re.sub(r'\s+', ' ', html.unescape(m.group(1))).strip() if m else ''
            for anchor, title in want:
                if anchor and anchor not in ids:
                    bad.append(f'{url} has no section #{anchor}')
                if site != 'py' and title.lower() not in head.lower():
                    bad.append(f'{url} is called {head!r}, not {title!r}')
            time.sleep(.1)

    def timed(fn, *args):
        t = time.time()
        fn(*args)
        took[args[0]] = max(took.get(args[0], 0), time.time() - t)

    # Real Python answers programs with a security check, so its pages can only be looked at by hand.
    byhand = sum(s == 'rp' for s, _ in links)
    # Math is Fun has the most pages and answers slowly, so three connections share them.
    jobs = [(wiki, 'we'), (wiki, 'wv')] + [(pages, s) for s in SITES if s not in ('we', 'wv', 'rp', 'mf')] + [(pages, 'mf', i, 3) for i in range(3)]
    with concurrent.futures.ThreadPoolExecutor(len(jobs)) as pool:
        for f in [pool.submit(timed, *job) for job in jobs]:
            f.result()
    for b in bad:
        print('!', b)
    print(f'{len(seen)} links checked, {len(bad)} problems; {byhand} pages of Real Python need a look by hand')
    print('seconds:', ', '.join(f'{SITES[s][0]} {t:.0f}' for s, t in sorted(took.items(), key=lambda x: -x[1])))
    raise SystemExit(bool(bad))


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    check_links() if '--links' in sys.argv else main()
