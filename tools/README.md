# If-Else Quest: sources and tools

The game at the repo root (`index.html`, `css/`, `js/`) is built from this folder. Edit the files here, rebuild, and commit the rebuilt site together with the change. The Pages workflow publishes only `index.html`, `css/` and `js/`, never this folder; `_config.yml` at the repo root keeps this folder out too if Pages builds the site from the branch instead (Settings → Pages → Source).

You need Python 3.8 or newer and Node.js 18 or newer. Install the build tools once (esbuild and the CodeMirror editor packages, into `tools/node_modules`):

```
cd tools
npm ci
```

## Rebuild the site

From the repo root:

```
python tools/gen.py
node tools/build.js
```

`gen.py` runs every reference solution in real CPython on every test to get the expected outputs. It checks that:

- every English and Vietnamese explanation reaches the same answer as the reference solution;
- each new level's starter code fails every test;
- every buggy solution listed for a level fails at least one test ("0 weak spots");
- every way to solve a level (`sx_*.py`) that is not marked slow passes every test.

It then writes `gen.js`, `sols.json` and `solx.json`. `python tools/gen.py --partial` runs the checks without writing anything.

`build.js` writes `index.html`, `css/style.css` and `js/*.js` into the repo root, each linked with `?v=<hash>`, so browsers load new files right after a deploy. It bundles the CodeMirror editor with esbuild (with the packages' licenses on top of `js/codemirror.js`) and minifies every script. Pass a folder to build somewhere else: `node tools/build.js some/folder`. It prints the size of what the first screen loads and of each part loaded later.

## How the page loads

Only the first screen's scripts are in `index.html`: `boot.js`, `i18n.js`, `levels.js` (the map: titles only), `fx.js`, `ui.js` and `app.js`, all `defer`. `boot.js` loads the rest when it is needed, and at idle time otherwise (`need()`; `build.js` writes the list into it):

| Part | Loaded | Holds |
| --- | --- | --- |
| `data.js` | when a level opens | every level's texts, tests and hints |
| `pymini.js` | on Run or Submit | the Python interpreter |
| `codemirror.js`, `editor.js` | when a level opens | the code editor (CodeMirror 6, with autocomplete, hover help and error marks) |
| `solutions.js` | on the Solutions tab | every level's ways to solve it |

Until the editor arrives, the level shows the code as highlighted text. The page uses the system's own fonts (the UI font, and Menlo or Consolas for code), so nothing is downloaded and nothing reflows.

## The interpreter

`pymini.js` is a Python 3 interpreter written for the page. It runs a program right away on the page's own thread, and stops it after 2 seconds or 12 million steps (time limit) or 200,000 characters of output, so an endless loop can't hang the page for long. Run uses it twice for each test case: once for the player's program, and, for an input that is not one of the examples, once for the level's correct program (`SOLS` in `data.js`), to work out the expected output.

It covers the language as of Python 3.14:
- functions and lambdas with every kind of argument, and decorators;
- classes with inheritance, metaclasses, descriptors, properties, `__slots__` and the special methods;
- generators, `yield from`, `async`/`await`, async generators and async comprehensions;
- `match`, comprehensions, f-strings (with nested quotes), `try`/`except`/`except*`/`finally` and `with`;
- `global`/`nonlocal`, the walrus operator, big integers, annotations (worked out when asked for);
- type parameters and `type` aliases.

Its standard library: `math`, `cmath`, `random`, `sys`, `time`, `string`, `re`, `json`, `copy`, `itertools`, `functools`, `operator`, `collections` (and `collections.abc`), `heapq`, `bisect`, `statistics`, `fractions`, `decimal`, `numbers`, `dataclasses`, `enum`, `typing`, `abc`, `datetime`, `calendar`, `textwrap`, `queue`, `contextlib`, `asyncio`, `io`, `pprint`, `keyword`, `types`, `os` and `os.path`.

| File | Holds |
| --- | --- |
| `py1.js` | values, numbers, strings and printing |
| `py2.js` | the tokenizer and the parser |
| `py3.js` | scopes and the evaluator: statements, expressions, calls, generators, classes |
| `py4.js` | formatting (`format()`, f-strings, `%`) and the methods of the built-in types |
| `py5.js` | the built-in types, exceptions and functions |
| `py6.js` | standard input and output, `sys`, `math`, `cmath`, `time`, imports and the public API |
| `py7.js`, `py8.js` | modules written in JavaScript |
| `py9.js`, `py10.js` | modules written in Python itself |

Recursion: Python's default limit of 1,000 nested calls works. A program that raises it with `sys.setrecursionlimit` can go about 1,100 to 1,600 calls deep, depending on the code, before the browser's own stack runs out and the program stops with `RecursionError`. That is why `evalExpr`, `execStmt` and `callFunc` in `py3.js` keep few local variables and run the common cases inline: each JavaScript frame they save is room for more Python calls.

## The look

Dark by default, like a coding-practice site, with a light theme in Settings. Every colour is a CSS variable at the top of `src/style.css` (`:root` for dark, `:root[data-theme=light]` for light), and the code editor takes its colours from the same variables, so switching themes needs no reload.

Settings also has a font size, from 12px to 20px (14px by default), for the whole page. `src/style.css` is written in px; `build.js` turns those sizes into rem (16px = 1rem), leaving hairlines of 2px or less and media queries in px, and the editor's theme in `editor.js` does the same. The setting changes the page's root font size, so everything grows or shrinks together.

## Addresses

Every level has its own link: `#/levels/<its English title>`, such as `#/levels/sign-spotter`, and `/solutions` or `/submissions` after it for those tabs (`#/levels/12` works too). The address follows what is on screen: opening a level adds a page to the browser's history, so Back returns to the list of levels, while switching tabs only rewrites the address. A link to a locked level shows its password gate. The list of levels is the plain address. The part after `#` never reaches the server, so GitHub Pages needs no setup for it.

## Checks

From `tools/`, `npm run check` runs them all after a rebuild:

```
node tools/verify.js          # the browser's Python interpreter gives CPython's answer on all 1235 tests
node tools/test_ac.js         # autocomplete suggestions and what accepting one inserts
node tools/fuzz_ac.js         # autocomplete at every caret position of every program
node tools/test_sols.js       # every way to solve every level, in the browser's interpreter, as the judge runs it
node tools/difftest.js        # the interpreter against CPython on tricky programs (needs python on the PATH)
```

## What is where

| Files | What they hold |
| --- | --- |
| `p_a.py` … `p_e2.py` | The 100 new levels, two files per world. Each level gives its texts, starter code, reference solution, example and hidden tests, buggy solutions the tests must catch, and a `why()` function that explains each test's answer. |
| `p_old.py`, `p_old_why.py` | Tests, solutions and explanations of the 30 original levels. Their English texts are in `src/levels.js`. |
| `vi_a.py` … `vi_e2.py`, `vi_old.py` | The Vietnamese texts of all 130 levels, each with a Vietnamese `why()`. |
| `sx.py`, `sx_1.py` … `sx_5.py` | The Solutions tab: two to four ways to solve each level, one file per world, from the slowest to the fastest, each with English and Vietnamese titles and explanations, its code, how its work grows (big O) and a speed: `slow`, `ok` or `best`. |
| `core.py` | `prob()` and `vi()`, which register a level and its Vietnamese texts, plus small text helpers. |
| `gen.py` | The map order (`ORDER`: 5 worlds of 26 levels) and all the checks above. |
| `dump_old.js` | Copies the original levels' English texts out of `src/levels.js`; `gen.py` runs it. |
| `extract.py` | Prints one level file's English texts compactly, for translating: `python tools/extract.py p_a`. |
| `src/cm.js` | What `build.js` takes from CodeMirror. |
| `src/` | The page: `head.html` and `body.html`, `style.css`, the loader (`boot.js`), the map skeleton (`worlds.js`), the screens (`ui1.js`–`ui4.js`, `main.js`), interface texts in both languages (`i18n.js`), the editor (`editor.js`, with the autocomplete engine `ac.js` and its Vietnamese texts `ac_vi.js`), sound and effects (`fx.js`), and the Python interpreter (`py1.js`–`py10.js`, `pyend.js`). |

## Changing levels and translations

- To change a level, edit its entry in its `p_*.py` file, or `src/levels.js` and `p_old.py` for an original level, then rebuild. The map holds exactly 26 levels per world, and `gen.py` and `verify.js` check those counts.
- A level's Vietnamese entry in `vi_*.py` must match its English one. It needs the same number of hints, with each code hint in the same place, written `(text,)` or `(text, [Vietnamese comments])`. It needs one note per hidden test and one Vietnamese comment for each comment in the starter code. `gen.py` names the level and the field when something doesn't match. A level without a Vietnamese entry shows its English texts.
- Program outputs such as YES and NO stay in English in every language, because they are what the programs must print.

## Changing the ways to solve a level

Each level in `sx_*.py` lists its ways with `ways(key, ...)`, from the slowest to the fastest, and the last one must be `best`. A way marked `slow` must print the right answer on every test it finishes, and the judge must stop it on at least one; any other way must pass every test well inside the limits. `gen.py` checks the second rule in CPython, and `test_sols.js` checks both in the browser's interpreter. If a slow way is never stopped, the tests have no big enough case: add one, or mark the way `ok`. Explanations are HTML (`<code>`, `<b>`, `&lt;`). The big O may use only math and the few words that `O_VI` in `sx.py` translates.

The `p_*.py` and `sx_*.py` files hold the solutions in plain text. The built site only carries them reversed and base64-encoded, so that reading the page's code does not give answers away at a glance.
