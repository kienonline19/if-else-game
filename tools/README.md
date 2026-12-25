# If-Else Quest: sources and tools

The game at the repo root (`index.html`, `css/`, `js/`) is built from this folder: 130 levels, and 752 practice problems made from `Exercises.md`. Edit the files here, rebuild, and commit the rebuilt site together with the change. The Pages workflow publishes only `index.html`, `css/` and `js/`, never this folder; `_config.yml` at the repo root keeps this folder and `Exercises.md` out too if Pages builds the site from the branch instead (Settings → Pages → Source).

You need Python 3.8 or newer and Node.js 18 or newer. Install the build tools once (esbuild and the CodeMirror editor packages, into `tools/node_modules`):

```
cd tools
npm ci
```

## Rebuild the site

From the repo root:

```
python tools/gen.py
python tools/ex_gen.py
node tools/build.js
```

`gen.py` runs every reference solution in real CPython on every test to get the expected outputs. It checks that:

- every English and Vietnamese explanation reaches the same answer as the reference solution;
- each new level's starter code fails every test;
- every buggy solution listed for a level fails at least one test ("0 weak spots");
- every way to solve a level (`sx_*.py`) that is not marked slow passes every test.

It then writes `gen.js`, `sols.json` and `solx.json`. `python tools/gen.py --partial` runs the checks without writing anything.

`ex_gen.py` does the same for the practice problems and writes `ex.json` (see [Practice problems](#practice-problems)).

`build.js` writes `index.html`, `css/style.css` and `js/*.js` into the repo root, each linked with `?v=<hash>`, so browsers load new files right after a deploy. It bundles the CodeMirror editor with esbuild (with the packages' licenses on top of `js/codemirror.js`) and minifies every script. Pass a folder to build somewhere else: `node tools/build.js some/folder`. It prints the size of what the first screen loads and of each part loaded later.

## How the page loads

Only the first screen's scripts are in `index.html`: `boot.js`, `i18n.js`, `levels.js` (the map: titles only), `fx.js`, `ui.js` and `app.js`, all `defer`. `boot.js` loads the rest when it is needed, and at idle time otherwise (`need()`; `build.js` writes the list into it):

| Part | Loaded | Holds |
| --- | --- | --- |
| `data.js` | when a level opens | every level's texts, tests and hints |
| `pymini.js` | on Run, Submit or Debug | the Python interpreter, and the debugger's step recorder |
| `codemirror.js`, `editor.js` | when a level opens | the code editor (CodeMirror 6, with autocomplete, hover help and error marks) and the debugger |
| `solutions.js` | on the Solutions tab of a level | every level's ways to solve it |
| `ex.js` | when the list of problems opens | the list, the problem page, and how answers are compared |
| `ex-01.js` … `ex-14.js` | when a problem of that unit opens | the unit's texts, formulas, tests, solutions and measurements |

Until the editor arrives, the level shows the code as highlighted text. The page uses the system's own fonts (the UI font, and Menlo or Consolas for code), so nothing is downloaded and nothing reflows.

## The interpreter

`pymini.js` is a Python 3 interpreter written for the page. It stops a program after 12 million steps or 200,000 characters of output. A step is a line that runs, or an item that a built-in function goes through, so a program gets the same verdict on every device. Run uses it twice for each test case: once for the player's program, and, for an input that is not one of the tests, once for a correct program, to work out the expected output.

Programs run on a second thread (`src/run.js` starts `pymini.js` as a worker), so the page keeps moving during a heavy test, and leaving the page stops the program. A clock is only a safety net there: 40 seconds, and a few more for a single step that never ends. If the browser does not allow workers, as on a page opened from a folder, programs run on the page's own thread with a clock of 10 seconds. The debugger always does.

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
| `pyend.js` | the end of the file, and the worker's side |

Recursion: Python's default limit of 1,000 nested calls works. A program that raises it with `sys.setrecursionlimit` can go about 1,100 to 1,600 calls deep, depending on the code, before the browser's own stack runs out and the program stops with `RecursionError`. That is why `evalExpr`, `execStmt` and `callFunc` in `py3.js` keep few local variables and run the common cases inline: each JavaScript frame they save is room for more Python calls. A worker has only half the page's stack, so a program that runs out of it there runs again on the page's own thread.

## The debugger

**Debug** (next to Run) goes through the program one step at a time on the chosen test case, the way the Thonny editor's debugger does:

- The line Python is on is yellow. A box over the code shows the expression being worked out, one part at a time: `int(input())`, then `int('3')`, then `3`. Lines an `if` or a loop skipped fade out.
- Each call of a function written in the program opens a window under the line that called it, with the function's own lines, box and variables. The window closes when the function gives back its value, and the caller's box shows that value. In recursion, the window shows the deepest call, with the calls on the way to it above: click one to see where it is.
- The Debug tab under the editor shows the main program's variables (the ones that just changed light up, with their old value; lists, dicts and objects open to show their items), the input lines read so far and the output printed so far.
- **Step over** (↓) goes on to the next line, running any function the line calls in one go. **Step into** (→) takes the smallest steps, into each part of an expression and into the functions it calls. **Step out** (↑) runs on until the function gives back its value. **Resume** (F8) runs on to the next breakpoint, or to the end. **Back** (←) undoes the last move, **Restart** goes to the first step and **Stop** ends debugging.
- A click on a line number puts a breakpoint there (a red dot), or takes it away; so does F9 in the editor. Each level keeps its breakpoints.
- The code can't be edited while debugging: the steps are of the code as it was. Run, Submit, Reset and changing level end debugging.

`src/pydebug.js` records the steps. `debug(code, input)` runs the program once in the same interpreter, with its own versions of `evalExpr`, `execStmt` and `callFunc` swapped in for that run, and keeps up to 20,000 steps. Each step holds everything the screen shows at that moment, sharing whatever did not change with the step before, so going forwards or back is only a matter of showing another step. The parser gives every expression its place in the code for the box. Library code, lambdas, generators and the inside of comprehensions run without steps of their own, and values are shown without running any of the program's own code (an object of one of its classes shows as `<Name object>`). `src/dbg.js` is the page side: the buttons, the keys, the box, the windows and the Debug tab. The editor's part (breakpoints, the marks and the read-only lock) is in `src/editor.js`.

## Practice problems

The Problems page has the 752 exercises of `Exercises.md` in the file's 14 units. Each problem has a difficulty (easy, medium or hard) and one to four of 34 topics. The list filters by topic, difficulty, status and unit, searches names and numbers, and sorts.

A problem's page shows, in this order:

- the exercise's text (in English in both languages) and its formula, written out term by term: `ex_math.py` has no summation signs, and `ex_tex.py` checks that each formula says the same as the one in the file and turns it into MathML, which the browser draws itself;
- three examples, and how answers are compared (spaces do not matter, unless the problem is about text; decimals may be off by 0.000001 unless the problem says otherwise);
- the edge cases, by kind, each with a button that puts it among the test cases of the Try it tab.

`ex_gen.py` adds edge cases to the file's own tests, where a problem allows them:

| Kind | What it tests |
| --- | --- |
| `neg` | negative numbers |
| `max`, `min` | the largest and the smallest values the limits allow |
| `one` | the smallest sizes: one entry, one row |
| `layout` | the same input on one line, on many lines, and with extra spaces and blank lines |
| `bad` | text where a number should be: the program must stop with a `ValueError` |
| `long` | the longest input, made in the browser from a recipe |
| `other` | what is special about this problem |

Every solution names its time and space complexity and says why. `ex_meas.json` holds measurements at three sizes: the steps the page's Python takes (always the same) and the time in CPython. `ex_time.py` checks that both grow as the claimed complexity says. After an accepted submission, the page measures the player's program at the same three sizes and compares it with the fastest solution. On the Solutions tab, which opens once the problem is solved, a button times every solution on the reader's own device.

Progress is kept with the levels', under `x` and the problem's number (`x077`). Problems need no password and have no stars.

## The look

Dark by default, like a coding-practice site, with a light theme in Settings. Every colour is a CSS variable at the top of `src/style.css` (`:root` for dark, `:root[data-theme=light]` for light), and the code editor takes its colours from the same variables, so switching themes needs no reload.

Settings also has a font size, from 12px to 20px (14px by default), for the whole page. `src/style.css` is written in px; `build.js` turns those sizes into rem (16px = 1rem), leaving hairlines of 2px or less and media queries in px, and the editor's theme in `editor.js` does the same. The setting changes the page's root font size, so everything grows or shrinks together.

## Addresses

Every level has its own link: `#/levels/<its English title>`, such as `#/levels/sign-spotter`, and `/solutions` or `/submissions` after it for those tabs (`#/levels/12` works too). The address follows what is on screen: opening a level adds a page to the browser's history, so Back returns to the list of levels, while switching tabs only rewrites the address. A link to a locked level shows its password gate. The list of levels is the plain address.

The practice problems work the same way: `#/problems` is the list, with its filters after a question mark (`#/problems?topic=matrix&level=hard`), and `#/problems/<name>` a problem, such as `#/problems/divisor-sum`. Its number works too (`#/problems/021`). The part after `#` never reaches the server, so GitHub Pages needs no setup for it.

## Checks

From `tools/`, `npm run check` runs them all after a rebuild:

```
node tools/verify.js          # the browser's Python interpreter gives CPython's answer on all 1235 tests
node tools/test_ac.js         # autocomplete suggestions and what accepting one inserts
node tools/fuzz_ac.js         # autocomplete at every caret position of every program
node tools/test_sols.js       # every way to solve every level, in the browser's interpreter, as the judge runs it
node tools/test_debug.js      # the debugger on those ways and on programs that try its parts, against a normal run
node tools/difftest.js        # the interpreter against CPython on tricky programs (needs python on the PATH)
node tools/test_ex.js         # every solution of every practice problem on every test, as the page judges them
```

`npm run check-site` (`node tools/test_site.js`) checks the built site in Chrome or Edge, without opening a window. It goes through the pages as a player does: filters, Back and Forward, Run and Submit, both languages, phone and desktop sizes, small and large fonts. `node tools/test_site.js judge` runs only the checks with that word in their name.

## What is where

| Files | What they hold |
| --- | --- |
| `p_a.py` … `p_e2.py` | The 100 new levels, two files per world. Each level gives its texts, starter code, reference solution, example and hidden tests, buggy solutions the tests must catch, and a `why()` function that explains each test's answer. |
| `p_old.py`, `p_old_why.py` | Tests, solutions and explanations of the 30 original levels. Their English texts are in `src/levels.js`. |
| `vi_a.py` … `vi_e2.py`, `vi_old.py` | The Vietnamese texts of all 130 levels, each with a Vietnamese `why()`. |
| `sx.py`, `sx_1.py` … `sx_5.py` | The Solutions tab: two to four ways to solve each level, one file per world, from the slowest to the fastest, each with English and Vietnamese titles and explanations, its code, how its work grows (big O) and a speed: `slow`, `ok` or `best`. |
| `ex_01.py` … `ex_14.py` | The practice problems, one file per unit: each problem's difficulty, topics, solutions with their complexity, and its own edge cases. Texts and first tests come from `Exercises.md`. |
| `ex_core.py` | `S()`, which registers a problem, the topics, and how each kind of input is read. |
| `ex_gen.py`, `ex_math.py`, `ex_tex.py` | Reads `Exercises.md`, adds the edge cases, runs every solution in CPython; the formulas, and their translation to MathML. |
| `ex_measure.js`, `ex_time.py`, `ex_meas.json` | The measurements: steps, times, and what they wrote. |
| `ex_pack.js` | Packs the problems for the page: the list, and a part for each unit. |
| `core.py` | `prob()` and `vi()`, which register a level and its Vietnamese texts, plus small text helpers. |
| `gen.py` | The map order (`ORDER`: 5 worlds of 26 levels) and all the checks above. |
| `dump_old.js` | Copies the original levels' English texts out of `src/levels.js`; `gen.py` runs it. |
| `extract.py` | Prints one level file's English texts compactly, for translating: `python tools/extract.py p_a`. |
| `src/cm.js` | What `build.js` takes from CodeMirror. |
| `src/` | The page: `head.html` and `body.html`, `style.css`, the loader (`boot.js`), the map skeleton (`worlds.js`), the screens (`ui1.js`–`ui4.js`, `main.js`), the practice problems (`ex.js`, and `exjudge.js`, which `test_ex.js` uses too), interface texts in both languages (`i18n.js`, `i18n_ex.js`), the thread that runs programs (`run.js`), the editor (`editor.js`, with the autocomplete engine `ac.js` and its Vietnamese texts `ac_vi.js`), sound and effects (`fx.js`), the Python interpreter (`py1.js`–`py10.js`, `pyend.js`), and the debugger (`pydebug.js` records the steps, `dbg.js` shows them). |

## Changing levels and translations

- To change a level, edit its entry in its `p_*.py` file, or `src/levels.js` and `p_old.py` for an original level, then rebuild. The map holds exactly 26 levels per world, and `gen.py` and `verify.js` check those counts.
- A level's Vietnamese entry in `vi_*.py` must match its English one. It needs the same number of hints, with each code hint in the same place, written `(text,)` or `(text, [Vietnamese comments])`. It needs one note per hidden test and one Vietnamese comment for each comment in the starter code. `gen.py` names the level and the field when something doesn't match. A level without a Vietnamese entry shows its English texts.
- Program outputs such as YES and NO stay in English in every language, because they are what the programs must print.

## Changing the ways to solve a level

Each level in `sx_*.py` lists its ways with `ways(key, ...)`, from the slowest to the fastest, and the last one must be `best`. A way marked `slow` must print the right answer on every test it finishes, and the judge must stop it on at least one; any other way must pass every test well inside the limits. `gen.py` checks the second rule in CPython, and `test_sols.js` checks both in the browser's interpreter. If a slow way is never stopped, the tests have no big enough case: add one, or mark the way `ok`. Explanations are HTML (`<code>`, `<b>`, `&lt;`). The big O may use only math and the few words that `O_VI` in `sx.py` translates.

## Changing the practice problems

- Texts, limits and the first tests are in `Exercises.md`; difficulty, topics, solutions and more edge cases are in the unit's `ex_*.py`. A solution is `(title, code, time, space, why)`. Leave out the lines that read the input: `ex_gen.py` puts them in front. Explanations are plain text, with `` `code` `` for code.
- `python tools/ex_gen.py` runs everything in CPython and names the problem when a solution stops or gives a wrong answer, when two solutions disagree on an added case, when text for a number does not end in a `ValueError`, or when a formula does not say the same as the one in the file. It makes most edge cases from the problem's Limits line.
- After changing a solution or a limit, measure again: `node tools/ex_measure.js 077 078` (or without numbers for all of them, about a minute), then `python tools/ex_time.py`. Do not run anything else meanwhile, or the times come out too long. Then build and run `node tools/test_ex.js 077 078`.
- A new problem needs an entry in both files and a number that is not taken.

The `p_*.py`, `sx_*.py` and `ex_*.py` files hold the solutions in plain text. The built site only carries them reversed and base64-encoded, so that reading the page's code does not give answers away at a glance.
