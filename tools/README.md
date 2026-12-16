# If-Else Quest: sources and tools

The game at the repo root (`index.html`, `css/`, `js/`) is built from this folder. Edit the files here, rebuild, and commit the rebuilt site together with the change. The Pages workflow publishes only `index.html`, `css/` and `js/`, never this folder.

You need Python 3.8 or newer and Node.js.

## Rebuild the site

From the repo root:

```
python tools/gen.py
node tools/build.js
```

`gen.py` runs every reference solution in real CPython on every test to get the expected outputs. It checks that:

- every English and Vietnamese explanation reaches the same answer as the reference solution;
- each new level's starter code fails every test;
- every buggy solution listed for a level fails at least one test ("0 weak spots").

It then writes `gen.js` and `sols.json`. `python tools/gen.py --partial` runs the checks without writing anything.

`build.js` writes `index.html`, `css/style.css` and `js/*.js` into the repo root, each linked with `?v=<hash>`, so browsers load new files right after a deploy. Pass a folder to build somewhere else: `node tools/build.js some/folder`.

## Checks

Run these after `build.js`:

```
node tools/verify.js          # the browser's Python interpreter gives CPython's answer on all 1234 tests
node tools/test_trace.js all  # the step-by-step player can trace every test ("samples" checks only the examples)
node tools/test_ac.js         # autocomplete suggestions
node tools/fuzz_ac.js         # autocomplete at every caret position of every program
node tools/difftest.js        # the interpreter against CPython on tricky programs (needs python on the PATH)
```

## What is where

| Files | What they hold |
| --- | --- |
| `p_a.py` … `p_e2.py` | The 100 new levels, two files per world. Each level gives its texts, starter code, reference solution, example and hidden tests, buggy solutions the tests must catch, and a `why()` function that explains each test's answer. |
| `p_old.py`, `p_old_why.py` | Tests, solutions and explanations of the 30 original levels. Their English texts are in `src/levels.js`. |
| `vi_a.py` … `vi_e2.py`, `vi_old.py` | The Vietnamese texts of all 130 levels, each with a Vietnamese `why()`. |
| `core.py` | `prob()` and `vi()`, which register a level and its Vietnamese texts, plus small text helpers. |
| `gen.py` | The map order (`ORDER`: 5 worlds of 26 levels) and all the checks above. |
| `dump_old.js` | Copies the original levels' English texts out of `src/levels.js`; `gen.py` runs it. |
| `extract.py` | Prints one level file's English texts compactly, for translating: `python tools/extract.py p_a`. |
| `src/` | The page: `head.html` and `body.html`, `style.css`, the screens (`ui1.js`–`ui3.js`), interface texts in both languages (`i18n.js`), the step-by-step player (`player.js`), autocomplete (`ac.js`), sound and effects (`fx.js`), and the Python interpreter (`py1.js`–`py4.js`, `pytrace.js`, `pyend.js`). |

## Changing levels and translations

- To change a level, edit its entry in its `p_*.py` file, or `src/levels.js` and `p_old.py` for an original level, then rebuild. The map holds exactly 26 levels per world, and `gen.py` and `verify.js` check those counts.
- A level's Vietnamese entry in `vi_*.py` must match its English one. It needs the same number of hints, with each code hint in the same place, written `(text,)` or `(text, [Vietnamese comments])`. It needs one note per hidden test and one Vietnamese comment for each comment in the starter code. `gen.py` names the level and the field when something doesn't match. A level without a Vietnamese entry shows its English texts.
- Program outputs such as YES and NO stay in English in every language, because they are what the programs must print.

The `p_*.py` files hold every reference solution in plain text. The built site only carries them reversed and base64-encoded, for the step-by-step player.
