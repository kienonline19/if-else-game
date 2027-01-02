# Informatics Exam Practice: sources and tools

The site at the repo root (`index.html`, `css/`, `js/`) is built from this folder: 234 levels in two sections (130 about if-else, 104 about loops), and 752 practice problems made from `Exercises.md`. Until December 2026 it was called If-Else Quest, and the names under which a browser keeps a player's progress still say so. Edit the files here, rebuild, and commit the rebuilt site together with the change. The Pages workflow publishes only `index.html`, `css/` and `js/`, never this folder; `_config.yml` at the repo root keeps this folder and `Exercises.md` out too if Pages builds the site from the branch instead (Settings → Pages → Source).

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
python tools/refs.py
node tools/build.js
```

`gen.py` runs every reference solution in real CPython on every test to get the expected outputs. It checks that:

- every English and Vietnamese explanation reaches the same answer as the reference solution;
- each new level's starter code fails every test;
- every buggy solution listed for a level fails at least one test ("0 weak spots");
- every way to solve a level (`sx_*.py`) that is not marked slow passes every test;
- the solution and those ways stop with an error on every wrong input (see [Tests of the levels](#tests-of-the-levels)).

It then writes `gen.js`, `sols.json` and `solx.json`. `python tools/gen.py --partial` runs the checks without writing anything, also when some levels are not there yet; `--partial f g` does so for the levels whose keys begin with those letters only.

`ex_gen.py` does the same for the practice problems and writes `ex.json` (see [Practice problems](#practice-problems)). It shares the work out among a few processes and takes about ten seconds.

`refs.py` runs the examples of the References tab, chooses the lessons of every exercise and writes `refs.json` (see [References](#references)). It needs `ex.json`.

`build.js` writes `index.html`, `css/style.css`, `css/img/*.webp` and `js/*.js` into the repo root, each linked with `?v=<hash>`, so browsers load new files right after a deploy. It bundles the CodeMirror editor with esbuild (with the packages' licenses on top of `js/codemirror.js`) and minifies every script. Pass a folder to build somewhere else: `node tools/build.js some/folder`. It prints the size of what the first screen loads, of the pictures and of each part loaded later. The scripts share one scope, so it stops when two of them have a function of the same name.

## How the page loads

Only the first screen's scripts are in `index.html`: `boot.js`, `i18n.js`, `levels.js` (the map: titles only), `fx.js`, `ui.js` and `app.js`, all `defer`. `boot.js` loads the rest when it is needed, and at idle time otherwise (`need()`; `build.js` writes the list into it):

| Part | Loaded | Holds |
| --- | --- | --- |
| `data.js`, `loops.js` | when a level of that section opens | the texts, tests and hints of the levels about if-else, and of those about loops |
| `pymini.js` | on Run, Submit or Debug | the Python interpreter, and the debugger's step recorder |
| `codemirror.js`, `editor.js` | when a level opens | the code editor (CodeMirror 6, with autocomplete, hover help and error marks) and the debugger |
| `refs.js` | on the References tab | the lessons with their links, and which exercise gets which |
| `solutions.js`, `solutions2.js` | on the Solutions tab of a level of that section | the ways to solve the levels |
| `ex.js` | when the list of problems opens | the list, the problem page, and how answers are compared |
| `ex-01.js` … `ex-14.js` | when a problem of that unit opens | the unit's texts, formulas, tests, solutions and measurements |

Until the editor arrives, the level shows the code as highlighted text. The page uses the system's own fonts (the UI font, a condensed one for the islands' name plates, and Menlo or Consolas for code), so no font is downloaded and nothing reflows. The pictures of the map are WebP files of 12 to 47 KB (about 650 KB for all 24, but a browser takes only one size of each); those of the second section load when the player comes near them.

## The interpreter

`pymini.js` is a Python 3 interpreter written for the page. It stops a program after 12 million steps or 200,000 characters of output. A step is a line that runs, or an item that a built-in function goes through, so a program gets the same verdict on every device. Run uses it twice for each test case: once for the player's program, and, for an input that is not one of the tests, once for a correct program, to work out the expected output.

Programs run on a second thread (`src/run.js` starts `pymini.js` as a worker), so the page keeps moving during a heavy test, and leaving the page stops the program. A clock is only a safety net there: 40 seconds, and a few more for a single step that never ends. If the browser does not allow workers, as on a page opened from a folder, programs run on the page's own thread with a clock of 10 seconds. The debugger always does.

It covers the language as of Python 3.14:
- functions and lambdas with every kind of argument, and decorators;
- classes with inheritance (also from `str`, `int`, `float`, `list`, `dict` and the other built-in types), metaclasses, descriptors, properties, `__slots__` and the special methods;
- generators, `yield from`, `async`/`await`, async generators and async comprehensions;
- `match`, comprehensions, f-strings (with nested quotes), `try`/`except`/`except*`/`finally` and `with`;
- `global`/`nonlocal`, the walrus operator, big integers, annotations (worked out when asked for);
- type parameters and `type` aliases;
- CPython's texts for errors, with its hints when one stops the program (`Did you mean: 'append'?`).

Its standard library: `math`, `cmath`, `random`, `sys`, `time`, `string`, `re`, `json`, `copy`, `itertools`, `functools`, `operator`, `collections` (and `collections.abc`), `heapq`, `bisect`, `statistics`, `fractions`, `decimal`, `numbers`, `dataclasses`, `enum`, `typing`, `abc`, `datetime`, `calendar`, `textwrap`, `queue`, `contextlib`, `asyncio`, `io`, `pprint`, `keyword`, `types`, `os` and `os.path`.

| File | Holds |
| --- | --- |
| `py1.js` | values, numbers, strings and printing |
| `pymath.js` | `sin`, `exp`, `log`, `**` and the other functions of `math`, worked out with twice the digits of a float and rounded once |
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

## The Enter key and the dividers

Enter works as it does in VS Code with its Python add-ons. `enterPlan` in `src/ac.js` decides what happens:

- Between two brackets, as in `print(|)`, the caret gets a line of its own, 4 spaces further in, and the closing bracket goes to the line after it. The parameters of a function stand 8 spaces in.
- Further on in brackets, the next line starts under the first thing after the bracket, or like the line above when the brackets already cover several lines.
- In a text in triple quotes, the next line starts with the same spaces as this one. The closing quotes go down with the caret, which stays in front of them.
- After a colon the next line starts 4 spaces further in, and after `return`, `break`, `continue`, `pass` or `raise` it goes back to the block around it.

The table at the top of `test_enter.js` has an example of every case.

The panes are resized with two dividers (`initSplit` in `src/ui4.js`). Each one sets one CSS variable, once for each picture of the screen, and `style.css` keeps the panes within their limits. The size is always a whole number of the screen's pixels, and what scrolls is as wide as its pane with or without a scrollbar, so nothing in the panes trembles or jumps on the way. The dock can be dragged down to its tabs. Run, Submit, Debug or a click on a tab opens it again. In a low window, such as a school laptop's, the dock starts with a bigger part of the height, so that a failed test fits in it.

## Tests of the levels

A level's own tests (`p_*.py`) are its examples and hidden tests with a note each: zero, negative numbers, the limits, and what is special about the level.

Every number a level reads is tested as a positive number, as 0 and as a negative one, unless that means nothing there: a month, a weight, a square of the chessboard, the height of a star triangle. Negative numbers matter more in Python than in many other languages. `//` rounds down (`-7 // 2` is `-4`), `%` takes the sign of the number on its right (`-7 % 2` is `1`), `a[-1]` is the last entry, and `range(-3)` is empty. So a level that uses one of them goes below zero, and one of its wrong programs (`bugs`) is often the one that forgot it.

`p_extra.py` adds more to every level:

| Kind | What it tests |
| --- | --- |
| `odd` | the first example written another way: `+05`, `007`, spaces around the numbers |
| `bad` | text, or a decimal number, where a whole number should be |
| `miss` | nothing at all, or no last number |
| `zero` | a zero where every good way to solve the level divides by that number |
| `big` | numbers with up to 31 digits: beyond 64 bits, and too long for a float to keep exactly |

Many levels about loops read a row of numbers. Their wrong inputs have a letter or a decimal number in the row, or no row at all. In a level marked `lines` (a flag, a frame, a triangle of numbers) the judge also looks at where the lines end; everywhere else spaces and line ends do not matter.

On `bad`, `miss` and `zero` the program must stop with an error; it does not matter which. `int(input())`, `//` and `%` do that by themselves, so a plain program passes, and one that hides errors with `try` does not. The level page says so under Limits, and says when a level has giant numbers. A level about something small (a month, a die, a chessboard), or one where a loop up to the limit is a fair way to solve it, has none. Numbers just outside a level's limits are not tested, because beginners would have to write checks before they have learned how.

## Practice problems

The Problems page has the 752 exercises of `Exercises.md` in the file's 14 units. Each problem has a difficulty (easy, medium or hard) and one to four of 34 topics. The list filters by topic, difficulty, status and unit, searches names and numbers, and sorts.

A problem's page shows, in this order:

- the exercise's text (in English in both languages) and its formula, written out term by term: `ex_math.py` has no summation signs, and `ex_tex.py` checks that each formula says the same as the one in the file and turns it into MathML, which the browser draws itself;
- three examples, and how answers are compared (spaces do not matter, unless the problem is about text; decimals may be off by 0.000001 unless the problem says otherwise);
- the edge cases and the wrong inputs, by kind, each with a button that puts it among the test cases of the Try it tab.

The file has 10 to 26 tests for each problem. `ex_gen.py` adds edge cases, where a problem allows them; with those, a problem has 20 to 52 tests (number 118, which asks for 32 functions, has 68):

| Kind | What it tests |
| --- | --- |
| `neg` | negative numbers: only those, one among positive numbers, a negative value to look for |
| `zero` | zeros: only those, and with negative or with positive numbers |
| `max`, `min` | the largest and the smallest values the limits allow |
| `one` | the smallest sizes: one entry, one row |
| `layout` | the same input on one line, on many lines, and with extra spaces and blank lines |
| `odd` | the same numbers written another way: `+7`, `007`, `.5`, `1e2` |
| `long` | the longest input, made in the browser from a recipe |
| `other` | what is special about this problem |
| `bad` | wrong: text where a number should be |
| `out` | wrong: just past a limit, a 0 or a negative number where there cannot be one (a count, a position, a month), or a rule that is broken |
| `miss` | wrong: nothing at all, or a part is missing |
| `over` | wrong: a number with 31 digits, `1e400` (infinite as a float), `nan` |

`ex_gen.py` looks at the signs, too. Every number of an input has to be negative, 0 and positive in some test: in a right one where the limits allow it, and in a wrong one (`out`) where they do not. Otherwise it names the problem and the number. A problem with a few single numbers, such as a, b and c, gets every pair of signs: one negative and one 0, both negative, and so on.

An input that does not follow the Input line and the Limits must stop the program with an error. The code that reads the input checks all of that (`ex_read.py` writes it from the Limits line), and the player gets it as the starter code. In the four problems marked `own` (118, P10, S11 and S12) a part of the checks is the task itself. `ex_wrong.py` makes the wrong inputs.

Every solution names its time and space complexity and says why. `ex_meas.json` holds measurements at three sizes: the steps the page's Python takes (always the same) and the time in CPython. `ex_time.py` checks that both grow as the claimed complexity says. After an accepted submission, the page measures the player's program at the same three sizes and compares it with the fastest solution. On the Solutions tab, which opens once the problem is solved, a button times every solution on the reader's own device.

Progress is kept with the levels', under `x` and the problem's number (`x077`). Problems need no password and have no stars.

## References

Every level and every problem has a References tab: three to six short lessons, each with a small example, what it prints, and two to four links to pages to read more. The tab is open from the start, so no example is the solution of an exercise. A lesson is in both languages; pages in Vietnamese are listed only in the Vietnamese interface, first. The links go to the official Python documentation, Real Python, Math is Fun, Wikipedia (English and Vietnamese), VNOI Wiki, CP-Algorithms, VisuAlgo, MathWorld and the USACO Guide.

- `ref_cards.py` has the lessons: `card(id, group, titles, texts, example, links)`. A link is written `py:tutorial/controlflow.html#if-statements`; `SITES` has the addresses, `TITLES` the pages' titles.
- `ref_rules.py` says which exercise gets which lessons: by hand for the levels, and with rules for the problems (words of the text or the solutions, topics, units, numbers).
- `refs.py` runs every example in CPython, so what a lesson says it prints is what it prints, and writes `refs.json`. `python tools/refs.py --show` lists the lessons of every exercise.
- `npm run check-links` (`python tools/refs.py --links`) asks every page whether it is still there, with that section or title. It takes half a minute and needs the internet. Real Python does not answer programs, so open its pages by hand now and then.

## The look

An adventure at sea, in the style of py.checkio.org but with its own pictures: the start page is a map of floating islands on a low-poly ocean, one for each of the nine worlds and one for the practice problems. The map has two sections, five islands about if-else and below them four about loops. Each of them has a first level that is open from the start and a champion code at its end. When the site opens, a card in front of the map offers the ways to go: the next level of each section, and the practice problems. An island opens its page with its 26 levels. The other pages are flat, pale-blue panels on the water with blue title bars and navy tabs and boxes.

- **Pictures:** `art.js` draws them: it builds each island from small shapes, lights them, and writes the visible faces as an SVG file into `art/`, and with the help of Chrome or Edge the bitmaps the site shows. After changing it, run `npm run art` (or `node art.js isle-sea cloud1` for some of them), look at the files, and rebuild. The site uses no pictures of others.
- **Finding the way:** a dark bar at the left has every place of the site, each sign with its name under it. On phones and in small windows it is at the top: the map and the problems stay in sight, the rest is behind the menu button. Every page has one orange button for what comes next: "Continue" on the card, on an island's page and over the list of problems, Submit on a level. A level has a button to its hints and one back to its island. On a phone, where the puzzle, the code and the tests are under each other, three buttons at the bottom of the screen go to each of them (`#jump`). A gate whose password is won opens with one click; typing it works as before.
- **Colours:** every colour is a CSS variable at the top of `src/style.css`: `:root` for the day, `:root[data-theme=dark]` for the night. Three kinds of places have their own set in both themes: code, the bar and messages (`.dk`, near black), dialogs and the card on the map (`.mcard`, `.hero`, teal), and the boxes beside a page (`.nbox`, `.xcard`, navy). The editor takes its colours from the same variables, so switching themes needs no reload.
- **Themes:** day by default, with a button for the night in the bar and in Settings. Saves from before the islands (without `look: 2`) open in the day theme once.
- **Text** does not lie on the bare water (but for the large names of the map's two sections) and is never half-transparent, and only pictures float: otherwise browsers draw letters less sharply. For the same reason the teal "glass" is not see-through.
- **Movement:** clouds drift over the map only, and the island where the player is moves up and down, both in small steps, a few a second. Smooth animations that never end made the browser draw the whole window for every picture of the screen, which took half a processor core on a page nobody touched. With the system's "reduce motion" setting nothing moves by itself.
- **Sizes:** the map, an island's page and the list of problems follow their own width in letters (container queries in `em`), so a bigger font gets the layout of a smaller window. `drawWays` in `src/ui1.js` draws the dotted routes from where the islands are.

Settings has a font size, from 12px to 20px (15px by default), for the whole page. `src/style.css` is written in px; `build.js` turns those sizes into rem (16px = 1rem), leaving hairlines of 2px or less and media and container queries in px, and the editor's theme in `editor.js` does the same. The setting changes the page's root font size, so everything grows or shrinks together.

## Keeping it quick

What took time was hardly ever a script, but the browser working out where everything goes (a layout), and drawing large areas again. These rules came out of measuring, with a processor slowed down six times:

- A page is written first and measured later, once, in `requestAnimationFrame`. Reading a size or setting a scroll position between two changes makes the browser work out everything twice.
- Pages that are not shown keep their layout (`content-visibility:hidden` in `src/style.css`), so going back to one costs little. The References tab and the groups of the list are worked out when they come near the screen.
- The list of problems makes each row once and only shows, hides or moves it (`xDrawRows` in `src/ex.js`). The address follows the search box 300 ms after the last key.
- The parts loaded at idle time wait until the player has not touched anything for half a second (`quiet` in `src/ui4.js`), so they never get in the way of a scroll or a click.
- The first use of a font size costs a slow computer about 10 ms, a formula up to 35, and a page with a puzzle needs more than twenty new sizes. So the next puzzle is written into the hidden level page ahead, a part of it in every quiet moment (`rehearse` in `src/ui4.js`). The first problem then opens twice as fast.
- Signs such as ↵, ✓ and ★ are drawn (`<symbol>` in `src/body.html`). Few fonts have them, and the browser takes 50 ms to search all of them for one.
- The canvas of the confetti is there only while pieces fly, and nothing else moves all the time but the clouds and one island, in small steps.
- The map shows bitmaps instead of drawings: an island is about a thousand shapes.

## Addresses

Every level has its own link: `#/levels/<its English title>`, such as `#/levels/sign-spotter`, and `/references`, `/solutions` or `/submissions` after it for those tabs (`#/levels/12` works too). The address follows what is on screen: opening a level adds a page to the browser's history, so Back returns to its island, while switching tabs only rewrites the address. A link to a locked level shows its password gate, in front of its island. An island is `#/worlds/<its English name>`, such as `#/worlds/divisor-desert` (or `#/worlds/2`, up to 9), and the map is the plain address.

The practice problems work the same way: `#/problems` is the list, with its filters after a question mark (`#/problems?topic=matrix&level=hard`), and `#/problems/<name>` a problem, such as `#/problems/divisor-sum`. Its number works too (`#/problems/021`). The part after `#` never reaches the server, so GitHub Pages needs no setup for it.

## Checks

From `tools/`, `npm run check` runs them all after a rebuild:

```
node tools/verify.js          # the browser's Python interpreter gives CPython's answer on all 3862 tests of the levels
node tools/test_ac.js         # autocomplete suggestions and what accepting one inserts
node tools/fuzz_ac.js         # autocomplete at every caret position of every program
node tools/test_enter.js      # the Enter key: a table of cases, then at every 8th place of every solution (test_enter.js 1: at every place)
node tools/test_sols.js       # every way to solve every level, in the browser's interpreter, as the judge runs it
node tools/test_debug.js      # the debugger on those ways and on programs that try its parts, against a normal run
node tools/difftest.js        # the interpreter against CPython on tricky programs, on those in same/, and on typing mistakes (needs python on the PATH)
python tools/test_math.py     # the functions of math and ** against results worked out in whole numbers: every digit must be right (a number after it tries other values)
node tools/fuzz_py.js         # every function, method and statement with all kinds of values, about 600,000 calls: none may crash or hang the interpreter
node tools/test_ex.js         # every solution of every practice problem on every test, as the page judges them
node tools/test_refs.js       # the lessons of the References tab: examples, links, both languages, three to six for every exercise
python tools/ex_second.py     # every practice problem worked out a second time, from its text alone: both answers must agree on every test
node tools/test_second.js     # those second answers in the browser's interpreter, judged as the page judges a player
```

The expected outputs of the practice problems come from `Exercises.md` and, for the edge cases, from the site's own solutions, so a mistake in one of those could hide. `ex_second.py` is the guard against that: `ex2_*.py` answer all 752 problems without looking at the solutions, mostly in the simplest way and with exact numbers, and check the format and the limits of each input on their own. `python tools/ex_second.py 5 077` takes only those units or problems.

`npm run check-site` checks the built site in Chrome or Edge, without opening a window (`browser.js` starts it and works its mouse and keyboard). `node tools/test_all.js` opens every level and every problem, takes a correct program, tries its examples and submits it: each of the 986 tasks must show examples and cases to try and must accept the program on all its tests. That takes about three minutes. `node tools/test_site.js` takes four and goes through all the pages as a player does: the map and its islands, gates and passwords, filters, Back and Forward, Run and Submit, typing in the editor, dragging the dividers, wrong input, references, both languages, phone and desktop sizes, small and large fonts, whether every text stands out enough from what is behind it, and whether texts run into each other or are cut off. `node tools/test_site.js judge "phone:"` runs only the checks with one of those words in their name.

## What is where

| Files | What they hold |
| --- | --- |
| `p_a.py` … `p_i2.py` | The levels, but for the 30 original ones, two files per world: `a` to `e` about if-else, `f` to `i` about loops. Each level gives its texts, starter code, reference solution, example and hidden tests, buggy solutions the tests must catch, and a `why()` function that explains each test's answer. |
| `p_old.py`, `p_old_why.py` | Tests, solutions and explanations of the 30 original levels. Their English texts are in `src/levels.js`. |
| `vi_a.py` … `vi_i2.py`, `vi_old.py` | The Vietnamese texts of all levels, each with a Vietnamese `why()`. |
| `sx.py`, `sx_1.py` … `sx_9b.py` | The Solutions tab: two to four ways to solve each level, one file per world (two for each world about loops), from the slowest to the fastest, each with English and Vietnamese titles and explanations, its code, how its work grows (big O) and a speed: `slow`, `ok` or `best`. |
| `ex_01.py` … `ex_14.py` | The practice problems, one file per unit: each problem's difficulty, topics, solutions with their complexity, and its own edge cases. Texts and first tests come from `Exercises.md`. |
| `ex_core.py` | `S()`, which registers a problem, the topics, and how each kind of input is read. |
| `ex_gen.py`, `ex_math.py`, `ex_tex.py` | Reads `Exercises.md`, adds the edge cases, runs every solution in CPython; the formulas, and their translation to MathML. |
| `ex_measure.js`, `ex_time.py`, `ex_meas.json` | The measurements: steps, times, and what they wrote. |
| `ex_pack.js` | Packs the problems for the page: the list, and a part for each unit. |
| `ex_read.py` | The code that reads and checks the input of a problem, made from its Input and Limits lines. |
| `ex_wrong.py` | The wrong inputs of the problems, and right ones written in unusual ways. |
| `ex2_core.py`, `ex2_01.py` … `ex2_09.py` | The second answers of all problems, written from their texts alone, and how they read the input. `ex_second.py` and `test_second.js` use them. |
| `same/` | Programs that must print the same in the browser's interpreter as in CPython: classes of every kind, enums, namespaces, special values of `math`, indices and slices, how numbers, fractions, decimals and objects are written, every method of `Decimal` in five contexts with the flags it sets, 4,000 random calculations with it, every function of `statistics`, every operator with every pair of kinds, divisions and exact sums at the edges of floats, about 1,100 lines that Python accepts or refuses, curly quotes and accented names, `await` and `yield` in every place, and functions and methods called in every wrong way. `difftest.js` runs them. |
| `p_extra.py` | More tests for every level: wrong input, unusual spellings, giant numbers. |
| `ref_cards.py`, `ref_rules.py`, `refs.py` | The References tab: the lessons with their links, which exercise gets which, and the program that runs the examples and checks the links. |
| `art.js`, `art/` | The pictures: the program that draws the islands, the sea and the clouds, and what it drew: SVG files, and the bitmaps the site shows. |
| `browser.js` | A browser without a window, for `test_site.js` and `art.js`. |
| `core.py` | `prob()` and `vi()`, which register a level and its Vietnamese texts, plus small text helpers. |
| `gen.py` | The map order (`ORDER`: 9 worlds of 26 levels) and all the checks above. |
| `dump_old.js` | Copies the original levels' English texts out of `src/levels.js`; `gen.py` runs it. |
| `extract.py` | Prints one level file's English texts compactly, for translating: `python tools/extract.py p_a`. |
| `src/cm.js` | What `build.js` takes from CodeMirror. |
| `src/` | The page: `head.html` and `body.html`, `style.css`, the loader (`boot.js`), the map's sections, islands and names of the levels (`worlds.js`), the screens (`ui1.js`–`ui4.js`, `main.js`), the practice problems (`ex.js`, and `exjudge.js`, which `test_ex.js` uses too), the References tab (`refs.js`), interface texts in both languages (`i18n.js`, `i18n_ex.js`), the thread that runs programs (`run.js`), the editor (`editor.js`, with `ac.js`, which works out the suggestions and what Enter does, and its Vietnamese texts `ac_vi.js`), sound and effects (`fx.js`), the Python interpreter (`py1.js`–`py10.js`, `pymath.js`, `pyend.js`), and the debugger (`pydebug.js` records the steps, `dbg.js` shows them). |

## Changing levels and translations

- To change a level, edit its entry in its `p_*.py` file, or `src/levels.js` and `p_old.py` for an original level, then rebuild. The map holds exactly 26 levels per world, and `gen.py` and `verify.js` check those counts. Which world belongs to which section is in `src/worlds.js` (`SECS`, `WORLDS`).
- A level's Vietnamese entry in `vi_*.py` must match its English one. It needs the same number of hints, with each code hint in the same place, written `(text,)` or `(text, [Vietnamese comments])`. It needs one note per hidden test (not for those of `p_extra.py`) and one Vietnamese comment for each comment in the starter code. `gen.py` names the level and the field when something doesn't match. A level without a Vietnamese entry shows its English texts.
- Program outputs such as YES and NO stay in English in every language, because they are what the programs must print.
- A new level needs tests with negative numbers and with 0, unless they mean nothing there. It gets wrong inputs and unusual spellings by itself. Its giant numbers go into `BIG` in `p_extra.py`, and, if it divides by an input, that number into `ZERO`. It also needs lessons in `LEVELS` in `ref_rules.py`.

## Changing the ways to solve a level

Each level in `sx_*.py` lists its ways with `ways(key, ...)`, from the slowest to the fastest, and the last one must be `best`. A way marked `slow` must print the right answer on every test it finishes, and the judge must stop it on at least one; any other way must pass every test well inside the limits. `gen.py` checks the second rule in CPython, and `test_sols.js` checks both in the browser's interpreter. If a slow way is never stopped, the tests have no big enough case: add one, or mark the way `ok`. Explanations are HTML (`<code>`, `<b>`, `&lt;`). The big O may use only math and the few words that `O_VI` in `sx.py` translates.

## Changing the practice problems

- Texts, limits and the first tests are in `Exercises.md`; difficulty, topics, solutions and more edge cases are in the unit's `ex_*.py`. A solution is `(title, code, time, space, why)`. Leave out the lines that read the input: `ex_gen.py` puts them in front. Explanations are plain text, with `` `code` `` for code.
- `python tools/ex_gen.py` runs everything in CPython and names the problem when a solution stops or gives a wrong answer, when two solutions disagree on an added case, when a wrong input does not stop a solution with an error, when the tests leave out a sign, or when a formula does not say the same as the one in the file. It makes most edge cases from the problem's Limits line.
- After changing a solution or a limit, measure again: `node tools/ex_measure.js 077 078` (or without numbers for all of them, about a minute), then `python tools/ex_time.py`. Do not run anything else meanwhile, or the times come out too long. Then build and run `node tools/test_ex.js 077 078`.
- A new problem needs an entry in both files and a number that is not taken. If its Input line is a new one, say in `ex_read.py` how to read it and in `ex_wrong.py` what a wrong input looks like; cases about its signs are then up to you. A new name of a case needs its Vietnamese version in `EX_NOTES` (`src/i18n_ex.js`); `test_ex.js` lists the ones that have none. It also needs a second answer in one of the `ex2_*.py` files, written from its text without a look at the solutions; `python tools/ex_second.py` names the problems that have none. Then run `python tools/refs.py --show` to see which lessons it gets.

The `p_*.py`, `sx_*.py` and `ex_*.py` files hold the solutions in plain text. The built site only carries them reversed and base64-encoded, so that reading the page's code does not give answers away at a glance.
