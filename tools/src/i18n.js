
// ===================== Languages: English and Vietnamese =====================
// t(key, ...args) gives the text for the chosen language. A text is a string, or a function of the arguments.
// Texts marked HTML are inserted as HTML: callers escape the values they pass in.
const LANGS = { en: 'English', vi: 'Tiếng Việt' };
let LANG = 'en';
const pickLang = () => { try { return /^vi\b/i.test(navigator.language || '') ? 'vi' : 'en'; } catch (e) { return 'en'; } };
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const andList = (xs, and) => xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} ${and} ${xs[xs.length - 1]}`;

const TX = {};
TX.en = {
  // header
  brandAria: 'Back to all levels', starsTitle: 'Stars collected', map: 'Levels', mapAria: 'All levels',
  book: 'Passwords', bookAria: 'Passwords book', help: 'Help', helpAria: 'How to play', settings: 'Settings',
  soundOff: 'Turn sound off', soundOn: 'Turn sound on', soundIsOn: 'Sound is on', soundIsOff: 'Sound is off',
  langAria: (cur, other) => `Language: ${cur}. Switch to ${other}`,
  // quest map
  champTitle: 'You are an If-Else Champion!',
  champText: (n, s, max) => `All ${n} puzzles solved with ${s} of ${max} stars. Replay any level to try for more stars.`,
  helloTitle: 'Hi, I’m Bit! Ready for a quest?',
  helloText: n => `${n} coding puzzles wait across five worlds. Write a Python program, pass every test, and you win the password that opens the next level.`,
  progTitle: (done, nl) => done < 10 ? 'Nice start, coder!' : done < nl / 2 ? 'You’re on a roll!' : done < nl - 10 ? 'Past halfway. Amazing!' : 'Almost a champion!',
  nextUp: (id, title, open) => `Next up is Level ${id}, “${title}”.` + (open ? ' Your program is waiting.' : ' Type its password at the gate to go in.'),
  progText: (done, n) => `${done} of ${n} solved`,
  contReplay: 'Replay Level 1', contStart: 'Start Level 1', contGo: id => `Continue: Level ${id}`, contGate: id => `Open Gate ${id}`,
  havePw: 'I have a password', jumpAria: 'Jump to a world', worldN: n => `World ${n}`, solvedOf: (a, b) => `${a} / ${b} solved`,
  stoneAria: (id, title, state) => `Level ${id}: ${title}, ${state}`,
  stStars: n => `${n} of 3 stars`, stOpen: 'open', stHavePw: 'locked, you have the password', stLocked: 'locked',
  hereTag: 'You are here', bossTag: 'Boss',
  // level page
  backMap: 'All levels', prevLevel: 'Previous level', nextLevel: 'Next level',
  levelChip: (w, id, n) => `World ${w} · Level ${id} of ${n}`, bossChip: 'Boss level', solvedChip: s => `Solved · ${s} of 3 stars`,
  yourTask: 'Your task', input: 'Input', output: 'Output', limits: 'Limits', examples: 'Examples',
  exInput: k => `Example ${k} · input`, whyQ: 'Why?',
  moreTests: n => `Submit also runs <b>${n} more tests</b>. If one fails, the judge shows you its input, the right answer, and why.`, // HTML
  stuck: 'Stuck?', hintCode: 'Show a code hint', hintMore: 'Another hint', hintFirst: 'Show a hint', exampleN: k => `Example ${k}`,
  // editor and panels
  reset: 'Reset', resetTitle: 'Go back to the starter code', run: 'Run', runTitle: 'Run on the test cases (Ctrl+Enter)',
  submit: 'Submit', submitTitle: 'Check against every test (Ctrl+Shift+Enter)', codeAria: 'Your Python program', indent: 'Indent',
  inputSmall: 'what your program reads', stdinAria: 'Input of the chosen test case',
  pressRun: 'Press Run to check your program on these test cases.',
  casesAria: 'Test cases', caseN: k => `Case ${k}`, addCase: 'Add a test case', delCase: k => `Remove Case ${k}`, resetCases: 'Put the examples back',
  expOut: 'Expected output', yourOut: 'Your output', runDone: 'Finished', ms: ms => `${ms} ms`,
  expRun: 'Press Run: Bit works out the right answer for this input.',
  expBad: 'Bit’s program can’t work out an answer for this input. Check that it follows the Input rules and the Limits on the Puzzle tab.',
  caseStale: 'This input changed. Press Run to try it.', caseSkipped: 'Not run: an earlier case was too slow.',
  allCasesPass: n => `Every case passed. Now press <b>Submit</b> to check all ${n} tests!`, // HTML
  starterBack: 'Starter code is back. Changed your mind? Press Ctrl+Z to undo.',
  printedNothing: '(Your program printed nothing.)',
  inputLeft: n => `Note: ${plural(n, 'line', 'lines')} of input ${n === 1 ? 'was' : 'were'} never read.`,
  // errors (tips are HTML)
  promptTip: 'Use <code>input()</code> with empty brackets. A message like <code>input("Enter n")</code> gets printed, and the judge counts it as part of your answer.',
  errTips: {
    EOFError: 'Each <code>input()</code> reads one line. Did you call it more times than the input has lines?',
    ZeroDivisionError: 'Dividing (or using <code>%</code>) by zero is impossible. Check for zero with an <code>if</code> first.',
    ValueError: '<code>int()</code> needs a whole number like <code>42</code>. Put one number on each line of the input.',
    NameError: 'Check the spelling. Python cares about capital letters: <code>Print</code> is not <code>print</code>. And a variable must get a value before you use it.',
    SyntaxError: 'Look for a missing <code>:</code> after <code>if</code>/<code>elif</code>/<code>else</code>/<code>while</code>, a missing bracket, or <code>=</code> where you meant <code>==</code>. Blanks like <code>...</code> from a hint must be filled in.',
    IndentationError: 'Lines inside an <code>if</code> or a loop are pushed right by 4 spaces, and lines in the same block must line up exactly.',
    TypeError: 'You may be mixing text and numbers. Did you forget <code>int()</code> around <code>input()</code>?',
    OverflowError: 'That number is too big for a decimal number. With giant numbers, use <code>//</code> instead of <code>/</code>.',
    MemoryError: 'That number is far too gigantic to build. Look for a shortcut, like a pattern that repeats, instead of working out the whole number.',
    RecursionError: 'A function called itself too many times in a row (more than about 1,000 calls deep). Check that it stops, or use a loop instead.',
    IndexError: 'You asked for a position that doesn’t exist in the list or text.',
  },
  tooSlow: 'Too slow!', tooSlowMsg: 'Your program ran for more than 2 seconds.',
  tooSlowTip: 'Is there a loop that never stops? Check that the loop’s condition becomes false at some point. With giant numbers, a formula is much faster than counting one by one.',
  tooMuch: 'Too much output!', tooMuchMsg: 'Your program printed far too much.', tooMuchTip: 'Is a <code>print()</code> stuck inside a loop that never ends?',
  errTitle: (type, line) => `${type}${line ? ` on line ${line}` : ''}:`,
  // judge
  testN: k => `Test ${k}`, solvedAgain: 'Solved! You can submit again any time.', ready: 'Ready when you are!',
  judgeNote: n => `Submit runs your program on all ${n} tests (the double circles are the examples). If a test fails, you will see its input, the right answer, what your program printed, and why. Pass every test to win the password!`,
  checking: 'Checking your program…', checkingOthers: 'Checking the other tests…',
  dotPassed: name => `${name}: passed`, dotFailed: name => `${name}: failed`, dotSkipped: name => `${name}: skipped`,
  skipText: n => ` ${n === 1 ? '1 test was' : `${n} tests were`} skipped, because your program was too slow.`,
  noPass: 'No test passed yet.', passedOf: (p, n) => `Passed ${p} of ${n} tests. `,
  failedList: bad => bad.length === 1 ? `Test ${bad[0]} failed.` : bad.length <= 5 ? `Tests ${andList(bad, 'and')} failed.` : `${bad.length} tests failed.`,
  clickCircle: ' Click any circle to look at that test.',
  soClose: ['Not yet. Keep going!', 'So close! Try again.', 'Bugs happen to every coder!', 'Let’s squash that bug!'],
  findBug: 'Let’s find that bug together!', typo: 'Oops, a typo somewhere!', cantRead: 'Python can’t read your program',
  noTestsRan: 'No tests ran yet. Fix this line, then press Submit again.',
  diffRight: 'Right answer', diffMine: 'Your program printed', nothing: '(nothing)',
  dNothing: 'Your program printed nothing for this input. Check that every path through your <code>if</code> / <code>elif</code> / <code>else</code> ends with a <code>print()</code>.',
  dCase: exp => `So close! The letters must match exactly, capitals too: print <code>${exp}</code>.`,
  dFloat: (o, e) => `You printed <code>${o}</code>, but the answer is the whole number <code>${e}</code>. The <code>/</code> sign always makes a decimal number. Use <code>//</code> for whole-number division.`,
  dExtra: 'The right answer is in there, but with extra words or numbers around it. Print only what the task asks for.',
  dTooMany: (o, e) => `You printed ${o} values, but the right answer has only ${e}. Print only what the task asks for, and check whether a <code>print()</code> runs more often than it should.`,
  dTooFew: (e, o) => `The right answer has ${e} values, but you printed only ${o}. Did you forget to print ${e - o === 1 ? 'one of them' : 'some of them'}?`,
  dValue: (x, i, y) => `You printed <code>${x}</code>${i ? ` as value ${i}` : ''}, but the right answer is <code>${y}</code>.`,
  dByHand: ' Work through your program by hand with this input, line by line, to see where it goes a different way.',
  dOffByOne: ' That is off by one! Check <code>&lt;</code> versus <code>&lt;=</code> (or <code>&gt;</code> versus <code>&gt;=</code>), and whether you start counting at 0 or at 1.',
  dSign: ' The size is right, but the sign is wrong.',
  dDecimal: ' Decimal numbers come from <code>/</code>. Whole-number division is <code>//</code>.',
  dBranch: ' Your program took the wrong branch for this input. Follow your <code>if</code> conditions by hand with these numbers.',
  whyRight: o => `Why is the right answer ${o}?`, whyRightLong: 'Why is that the right answer?',
  checks: n => `checks: ${n}`, tPassed: n => `${n} passed`, tWrong: n => `${n} failed: wrong answer`,
  tSlow: n => `${n}: too slow`, tMuch: n => `${n}: too much output`, tCrash: n => `${n}: your program crashed`,
  allPassed: n => `All ${n} tests passed!`,
  accepted: n => `<b>Accepted!</b> Your program is right on all ${n} tests. Click any circle to look at a test.`, // HTML
  // win dialog, champion
  copy: 'Copy', copied: 'Copied!', selectCopy: 'Select it and copy', copyCode: 'Copy the code', champ: 'If-Else Champion',
  champLine: (n, s, max) => `solved all ${n} quests and collected <b>${s} of ${max}</b> stars`, // HTML
  beatOracle: 'You beat the Sequence Oracle!', bossDefeated: 'Boss defeated!',
  winTitles: ['Level complete!', 'You did it!', 'Brilliant coding!', 'Super solve!'],
  perfect: 'Perfect: right on the first try!', fixedAll: 'Great work, you fixed every bug!', neverGaveUp: 'You never gave up. That’s what real coders do!',
  allTestsPassed: n => ` All <b>${n}</b> tests passed.`, replayKeeps: ' (Replays keep your best stars.)', // HTML
  champCode: 'Your champion code', pwForWorld: (n, name) => `Password for World ${n}: ${name}`, pwNext: 'Password for the next level',
  remember: 'Remember it, or find it later in the Passwords book.', goLevel: id => `Go to Level ${id}`, openGate: id => `Open Gate ${id}`,
  openNextGate: 'Open the next gate', levelDone: 'Level complete!',
  moreToChamp: n => `<b>${plural(n, 'more level', 'more levels')}</b> to solve before you become an If-Else Champion.`, // HTML
  // gates and passwords
  pwOther: (a, b) => `That password opens Gate ${a}, not Gate ${b}. Let’s go there!`, alreadyOpen: 'That gate is already open. In you go!',
  gateClick: id => `Click! Gate ${id} is open.`, gateIsOpen: id => `Gate ${id} is open!`, typeFirst: 'Type the password first.',
  champNoGate: 'That’s the champion code! It proves you finished the whole quest, but it doesn’t open a gate.',
  wrongPw: 'Wrong password. Check the spelling and try again!', gateLocked: id => `Gate ${id} is locked`, gateLockedAny: 'This gate is locked',
  gateHavePw: (prev, title) => `You won this password by solving Level ${prev}. Type it in to open <b>${title}</b>! (It is also in your Passwords book.)`, // HTML
  gateNeedSolve: (prev, title) => `Solve Level ${prev}, “${title}”, to win the password for this gate. Already know it? Type it below.`, // HTML
  enterPw: 'Enter a password', enterPwText: 'Type any password you have won. It opens the gate it belongs to.',
  pwLook: 'Passwords look like <b>WORD-WORD-00</b>. Capital letters don’t matter.', // HTML
  unlock: 'Unlock', password: 'Password', close: 'Close',
  bookTitle: 'Passwords book', bookNote: 'Every password you win is written down here, so you never get stuck outside a gate.',
  havePwQ: 'Have a password?', worldRow: (n, name) => `World ${n} · ${name}`, gateRow: (id, title) => `Gate ${id} · ${title}`,
  champRow: 'Champion code', notWon: 'not won yet',
  // settings, reset, toast
  settingsTitle: 'Settings', language: 'Language', sound: 'Sound', on: 'On', off: 'Off', howToPlay: 'How to play',
  theme: 'Theme', dark: 'Dark', light: 'Light', fontSize: 'Font size', fsDefault: 'default',
  fontSizeNote: 'Makes everything in the game bigger or smaller: text, buttons and code.',
  startOver: 'Start over', startOverText: 'Erase all stars, passwords and code saved on this device. Your language, theme, font size and sound choices stay.',
  progressNow: (solved, stars, codes) => `Saved now: ${plural(solved, 'level', 'levels')} solved, ${plural(stars, 'star', 'stars')}, code for ${plural(codes, 'level', 'levels')}.`,
  nothingSaved: 'Nothing is saved yet.', resetBtn: 'Reset progress', sureTitle: 'Erase everything?',
  sureText: 'All stars, passwords and saved code on this device will be gone. Right after, you get a few seconds to undo.',
  cancel: 'Cancel', yesErase: 'Yes, erase everything', erased: 'All progress was erased.', undo: 'Undo', restored: 'Your progress is back.',
  // autocomplete
  acHint: 'Tab or Enter: use it · ↑ ↓: choose · Esc: close', acList: 'Suggestions',
};

TX.vi = {
  brandAria: 'Về danh sách màn', starsTitle: 'Số sao đã có', map: 'Các màn', mapAria: 'Tất cả các màn',
  book: 'Mật khẩu', bookAria: 'Sổ mật khẩu', help: 'Trợ giúp', helpAria: 'Cách chơi', settings: 'Cài đặt',
  soundOff: 'Tắt âm thanh', soundOn: 'Bật âm thanh', soundIsOn: 'Âm thanh đang bật', soundIsOff: 'Âm thanh đang tắt',
  langAria: (cur, other) => `Ngôn ngữ: ${cur}. Chuyển sang ${other}`,
  champTitle: 'Bạn là Nhà vô địch If-Else!',
  champText: (n, s, max) => `Bạn đã giải cả ${n} câu đố, được ${s}/${max} sao. Hãy chơi lại màn bất kỳ để lấy thêm sao.`,
  helloTitle: 'Chào bạn, mình là Bit! Cùng lên đường nhé?',
  helloText: n => `${n} câu đố lập trình đang chờ bạn ở năm thế giới. Hãy viết chương trình Python, vượt qua mọi test, và bạn sẽ nhận được mật khẩu mở màn tiếp theo.`,
  progTitle: (done, nl) => done < 10 ? 'Khởi đầu tốt lắm!' : done < nl / 2 ? 'Bạn đang vào guồng rồi!' : done < nl - 10 ? 'Đã qua nửa chặng. Tuyệt vời!' : 'Sắp thành nhà vô địch rồi!',
  nextUp: (id, title, open) => `Tiếp theo là Màn ${id}, “${title}”.` + (open ? ' Chương trình của bạn đang chờ.' : ' Hãy nhập mật khẩu ở cổng để vào.'),
  progText: (done, n) => `Đã giải ${done}/${n}`,
  contReplay: 'Chơi lại Màn 1', contStart: 'Bắt đầu Màn 1', contGo: id => `Chơi tiếp: Màn ${id}`, contGate: id => `Mở Cổng ${id}`,
  havePw: 'Mình có mật khẩu', jumpAria: 'Đến một thế giới', worldN: n => `Thế giới ${n}`, solvedOf: (a, b) => `Đã giải ${a}/${b}`,
  stoneAria: (id, title, state) => `Màn ${id}: ${title}, ${state}`,
  stStars: n => `${n}/3 sao`, stOpen: 'đang mở', stHavePw: 'đang khóa, bạn đã có mật khẩu', stLocked: 'đang khóa',
  hereTag: 'Bạn ở đây', bossTag: 'Trùm',
  backMap: 'Tất cả các màn', prevLevel: 'Màn trước', nextLevel: 'Màn sau',
  levelChip: (w, id, n) => `Thế giới ${w} · Màn ${id}/${n}`, bossChip: 'Màn trùm', solvedChip: s => `Đã giải · ${s}/3 sao`,
  yourTask: 'Nhiệm vụ', input: 'Đầu vào', output: 'Đầu ra', limits: 'Giới hạn', examples: 'Ví dụ',
  exInput: k => `Ví dụ ${k} · đầu vào`, whyQ: 'Vì sao?',
  moreTests: n => `Khi bạn nộp bài, máy chấm còn chạy thêm <b>${n} test khác</b>. Nếu một test sai, máy chấm cho bạn xem đầu vào của nó, đáp án đúng và lý do.`,
  stuck: 'Bí rồi à?', hintCode: 'Xem gợi ý code', hintMore: 'Thêm một gợi ý', hintFirst: 'Xem gợi ý', exampleN: k => `Ví dụ ${k}`,
  reset: 'Đặt lại', resetTitle: 'Quay về code ban đầu', run: 'Chạy', runTitle: 'Chạy với các ca thử (Ctrl+Enter)',
  submit: 'Nộp bài', submitTitle: 'Chấm với mọi test (Ctrl+Shift+Enter)', codeAria: 'Chương trình Python của bạn', indent: 'Thụt lề',
  inputSmall: 'dữ liệu chương trình đọc vào', stdinAria: 'Đầu vào của ca thử đang chọn',
  pressRun: 'Bấm Chạy để kiểm tra chương trình của bạn với các ca thử này.',
  casesAria: 'Các ca thử', caseN: k => `Ca ${k}`, addCase: 'Thêm một ca thử', delCase: k => `Xóa Ca ${k}`, resetCases: 'Đưa các ví dụ trở lại',
  expOut: 'Đầu ra đúng', yourOut: 'Đầu ra của bạn', runDone: 'Đã chạy xong',
  expRun: 'Bấm Chạy: Bit sẽ tính đáp án đúng cho đầu vào này.',
  expBad: 'Chương trình của Bit không tính được đáp án cho đầu vào này. Hãy xem nó có theo đúng mục Đầu vào và Giới hạn ở thẻ Đề bài không.',
  caseStale: 'Đầu vào này vừa thay đổi. Bấm Chạy để thử nó.', caseSkipped: 'Chưa chạy: một ca thử trước đó chạy quá chậm.',
  allCasesPass: n => `Mọi ca thử đều đúng. Giờ hãy bấm <b>Nộp bài</b> để chấm với cả ${n} test!`,
  starterBack: 'Code ban đầu đã quay lại. Đổi ý à? Bấm Ctrl+Z để hoàn tác.',
  printedNothing: '(Chương trình của bạn không in ra gì.)',
  inputLeft: n => `Lưu ý: còn ${n} dòng đầu vào chưa được đọc.`,
  promptTip: 'Hãy dùng <code>input()</code> với cặp ngoặc rỗng. Lời nhắn như <code>input("Nhập n")</code> sẽ bị in ra, và máy chấm tính nó là một phần đáp án của bạn.',
  errTips: {
    EOFError: 'Mỗi lệnh <code>input()</code> đọc một dòng. Có phải bạn gọi nó nhiều lần hơn số dòng của đầu vào?',
    ZeroDivisionError: 'Không thể chia (hay dùng <code>%</code>) cho 0. Hãy dùng <code>if</code> để kiểm tra số 0 trước.',
    ValueError: '<code>int()</code> cần một số nguyên như <code>42</code>. Mỗi dòng của đầu vào chỉ ghi một số.',
    NameError: 'Hãy kiểm tra chính tả. Python phân biệt chữ hoa với chữ thường: <code>Print</code> khác <code>print</code>. Và một biến phải có giá trị trước khi được dùng.',
    SyntaxError: 'Hãy tìm xem có thiếu dấu <code>:</code> sau <code>if</code>/<code>elif</code>/<code>else</code>/<code>while</code>, thiếu dấu ngoặc, hay viết <code>=</code> ở chỗ cần <code>==</code> không. Những chỗ trống <code>...</code> trong gợi ý phải được điền vào.',
    IndentationError: 'Các dòng bên trong <code>if</code> hay vòng lặp phải lùi vào 4 dấu cách, và các dòng trong cùng một khối phải thẳng hàng.',
    TypeError: 'Có thể bạn đang trộn chữ với số. Bạn có quên <code>int()</code> quanh <code>input()</code> không?',
    OverflowError: 'Số này quá lớn đối với số thập phân. Với số khổng lồ, hãy dùng <code>//</code> thay cho <code>/</code>.',
    MemoryError: 'Số này khổng lồ quá, không thể tạo ra được. Hãy tìm một lối tắt, như một quy luật lặp lại, thay vì tính cả con số.',
    RecursionError: 'Một hàm gọi lại chính nó quá nhiều lần liên tiếp (sâu hơn khoảng 1.000 lần). Hãy kiểm tra điều kiện dừng, hoặc dùng vòng lặp thay thế.',
    IndexError: 'Bạn hỏi đến một vị trí không có trong danh sách hay chuỗi.',
  },
  tooSlow: 'Chậm quá!', tooSlowMsg: 'Chương trình của bạn chạy quá 2 giây.',
  tooSlowTip: 'Có vòng lặp nào không bao giờ dừng không? Hãy kiểm tra xem điều kiện của vòng lặp có lúc nào trở thành False không. Với số khổng lồ, một công thức nhanh hơn nhiều so với đếm từng số.',
  tooMuch: 'In ra quá nhiều!', tooMuchMsg: 'Chương trình của bạn in ra quá nhiều.', tooMuchTip: 'Có lệnh <code>print()</code> nào bị kẹt trong một vòng lặp không bao giờ dừng không?',
  errTitle: (type, line) => `${type}${line ? ` ở dòng ${line}` : ''}:`,
  testN: k => `Test ${k}`, solvedAgain: 'Đã giải! Bạn có thể nộp lại bất cứ lúc nào.', ready: 'Mình sẵn sàng rồi, chờ bạn đấy!',
  judgeNote: n => `Nộp bài sẽ chạy chương trình của bạn với cả ${n} test (vòng tròn viền đôi là các ví dụ). Nếu một test sai, bạn sẽ thấy đầu vào của nó, đáp án đúng, những gì chương trình của bạn in ra, và lý do. Vượt qua mọi test để nhận mật khẩu!`,
  checking: 'Đang chấm chương trình của bạn…', checkingOthers: 'Đang chấm các test còn lại…',
  dotPassed: name => `${name}: đúng`, dotFailed: name => `${name}: sai`, dotSkipped: name => `${name}: bỏ qua`,
  skipText: n => ` Đã bỏ qua ${n} test vì chương trình của bạn chạy quá chậm.`,
  noPass: 'Chưa qua test nào.', passedOf: (p, n) => `Đúng ${p}/${n} test. `,
  failedList: bad => bad.length === 1 ? `Test ${bad[0]} sai.` : bad.length <= 5 ? `Các test ${andList(bad, 'và')} sai.` : `Có ${bad.length} test sai.`,
  clickCircle: ' Bấm vào một vòng tròn để xem test đó.',
  soClose: ['Chưa đúng. Cố lên nào!', 'Gần được rồi! Thử lại nhé.', 'Lập trình viên nào cũng gặp lỗi!', 'Cùng diệt con bọ này nào!'],
  findBug: 'Cùng nhau tìm lỗi nào!', typo: 'Ối, có chỗ gõ nhầm rồi!', cantRead: 'Python không đọc được chương trình của bạn',
  noTestsRan: 'Chưa có test nào được chạy. Hãy sửa dòng này rồi bấm Nộp bài lại.',
  diffRight: 'Đáp án đúng', diffMine: 'Chương trình của bạn in ra', nothing: '(không có gì)',
  dNothing: 'Chương trình của bạn không in ra gì với đầu vào này. Hãy kiểm tra xem mọi nhánh của <code>if</code> / <code>elif</code> / <code>else</code> đều kết thúc bằng một lệnh <code>print()</code> chưa.',
  dCase: exp => `Gần đúng rồi! Các chữ phải khớp chính xác, cả chữ hoa: hãy in <code>${exp}</code>.`,
  dFloat: (o, e) => `Bạn in ra <code>${o}</code>, nhưng đáp án là số nguyên <code>${e}</code>. Dấu <code>/</code> luôn cho ra số thập phân. Hãy dùng <code>//</code> để chia lấy phần nguyên.`,
  dExtra: 'Đáp án đúng có trong đó, nhưng bị kèm thêm chữ hoặc số khác. Chỉ in đúng những gì đề bài yêu cầu thôi.',
  dTooMany: (o, e) => `Bạn in ra ${o} giá trị, nhưng đáp án đúng chỉ có ${e}. Chỉ in đúng những gì đề bài yêu cầu, và xem có lệnh <code>print()</code> nào chạy nhiều lần hơn cần thiết không.`,
  dTooFew: (e, o) => `Đáp án đúng có ${e} giá trị, nhưng bạn chỉ in ra ${o}. Có phải bạn quên in ${e - o === 1 ? 'một giá trị' : 'vài giá trị'}?`,
  dValue: (x, i, y) => `Bạn in ra <code>${x}</code>${i ? ` ở giá trị thứ ${i}` : ''}, nhưng đáp án đúng là <code>${y}</code>.`,
  dByHand: ' Hãy tự chạy chương trình bằng tay với đầu vào này, từng dòng một, để xem nó rẽ khác đi ở chỗ nào.',
  dOffByOne: ' Lệch đúng 1 đơn vị! Hãy xem lại <code>&lt;</code> với <code>&lt;=</code> (hoặc <code>&gt;</code> với <code>&gt;=</code>), và việc bắt đầu đếm từ 0 hay từ 1.',
  dSign: ' Độ lớn đúng rồi, nhưng sai dấu.',
  dDecimal: ' Số thập phân sinh ra từ dấu <code>/</code>. Phép chia lấy phần nguyên là <code>//</code>.',
  dBranch: ' Chương trình của bạn đi nhầm nhánh với đầu vào này. Hãy dò lại các điều kiện <code>if</code> bằng tay với những số này.',
  whyRight: o => `Vì sao đáp án đúng là ${o}?`, whyRightLong: 'Vì sao đó là đáp án đúng?',
  checks: n => `kiểm tra: ${n}`, tPassed: n => `${n}: đúng`, tWrong: n => `${n}: sai đáp án`,
  tSlow: n => `${n}: chạy quá chậm`, tMuch: n => `${n}: in ra quá nhiều`, tCrash: n => `${n}: chương trình bị lỗi khi chạy`,
  allPassed: n => `Đúng cả ${n} test!`,
  accepted: n => `<b>Chính xác!</b> Chương trình của bạn đúng cả ${n} test. Bấm vào một vòng tròn để xem lại test.`,
  copy: 'Chép', copied: 'Đã chép!', selectCopy: 'Hãy bôi đen rồi chép', copyCode: 'Chép code', champ: 'Nhà vô địch If-Else',
  champLine: (n, s, max) => `đã giải cả ${n} thử thách và thu được <b>${s}/${max}</b> sao`,
  beatOracle: 'Bạn đã đánh bại Nhà Tiên Tri Dãy Số!', bossDefeated: 'Đã hạ gục trùm!',
  winTitles: ['Hoàn thành màn!', 'Bạn làm được rồi!', 'Code đỉnh quá!', 'Giải siêu đẳng!'],
  perfect: 'Hoàn hảo: đúng ngay lần đầu!', fixedAll: 'Giỏi lắm, bạn đã sửa hết lỗi!', neverGaveUp: 'Bạn không bỏ cuộc. Lập trình viên thật thụ là như thế!',
  allTestsPassed: n => ` Đúng cả <b>${n}</b> test.`, replayKeeps: ' (Chơi lại vẫn giữ số sao cao nhất của bạn.)',
  champCode: 'Mã nhà vô địch của bạn', pwForWorld: (n, name) => `Mật khẩu vào Thế giới ${n}: ${name}`, pwNext: 'Mật khẩu cho màn tiếp theo',
  remember: 'Hãy nhớ nó, hoặc xem lại sau trong Sổ mật khẩu.', goLevel: id => `Đến Màn ${id}`, openGate: id => `Mở Cổng ${id}`,
  openNextGate: 'Mở cổng tiếp theo', levelDone: 'Hoàn thành màn!',
  moreToChamp: n => `Còn <b>${n} màn</b> nữa là bạn thành Nhà vô địch If-Else.`,
  pwOther: (a, b) => `Mật khẩu này mở Cổng ${a}, không phải Cổng ${b}. Mình đến đó nhé!`, alreadyOpen: 'Cổng này mở sẵn rồi. Vào thôi!',
  gateClick: id => `Cạch! Cổng ${id} đã mở.`, gateIsOpen: id => `Cổng ${id} đã mở!`, typeFirst: 'Hãy nhập mật khẩu trước đã.',
  champNoGate: 'Đây là mã nhà vô địch! Nó chứng tỏ bạn đã đi hết hành trình, nhưng nó không mở cổng nào cả.',
  wrongPw: 'Sai mật khẩu. Hãy kiểm tra chính tả rồi thử lại nhé!', gateLocked: id => `Cổng ${id} đang khóa`, gateLockedAny: 'Cổng này đang khóa',
  gateHavePw: (prev, title) => `Bạn đã nhận được mật khẩu này khi giải Màn ${prev}. Nhập vào để mở <b>${title}</b>! (Nó cũng có trong Sổ mật khẩu.)`,
  gateNeedSolve: (prev, title) => `Hãy giải Màn ${prev}, “${title}”, để nhận mật khẩu của cổng này. Biết rồi à? Nhập vào bên dưới.`,
  enterPw: 'Nhập mật khẩu', enterPwText: 'Nhập một mật khẩu bạn đã nhận được. Nó sẽ mở đúng cổng của nó.',
  pwLook: 'Mật khẩu có dạng <b>WORD-WORD-00</b>. Viết hoa hay viết thường đều được.',
  unlock: 'Mở khóa', password: 'Mật khẩu', close: 'Đóng',
  bookTitle: 'Sổ mật khẩu', bookNote: 'Mọi mật khẩu bạn nhận được đều được ghi ở đây, nên bạn không bao giờ bị kẹt ngoài cổng.',
  havePwQ: 'Bạn có mật khẩu?', worldRow: (n, name) => `Thế giới ${n} · ${name}`, gateRow: (id, title) => `Cổng ${id} · ${title}`,
  champRow: 'Mã nhà vô địch', notWon: 'chưa có',
  settingsTitle: 'Cài đặt', language: 'Ngôn ngữ', sound: 'Âm thanh', on: 'Bật', off: 'Tắt', howToPlay: 'Cách chơi',
  theme: 'Giao diện', dark: 'Tối', light: 'Sáng', fontSize: 'Cỡ chữ', fsDefault: 'mặc định',
  fontSizeNote: 'Phóng to hay thu nhỏ mọi thứ trong trò chơi: chữ, nút bấm và code.',
  startOver: 'Chơi lại từ đầu', startOverText: 'Xóa hết sao, mật khẩu và code đã lưu trên thiết bị này. Lựa chọn ngôn ngữ, giao diện, cỡ chữ và âm thanh vẫn được giữ.',
  progressNow: (solved, stars, codes) => `Đang lưu: đã giải ${solved} màn, ${stars} sao, code của ${codes} màn.`,
  nothingSaved: 'Chưa có gì được lưu.', resetBtn: 'Xóa tiến trình', sureTitle: 'Xóa hết thật à?',
  sureText: 'Toàn bộ sao, mật khẩu và code đã lưu trên thiết bị này sẽ mất. Ngay sau đó, bạn có vài giây để hoàn tác.',
  cancel: 'Hủy', yesErase: 'Đúng, xóa hết', erased: 'Đã xóa toàn bộ tiến trình.', undo: 'Hoàn tác', restored: 'Tiến trình của bạn đã trở lại.',
  acHint: 'Tab hoặc Enter: dùng · ↑ ↓: chọn · Esc: đóng', acList: 'Gợi ý',
};

// The level workspace: tabs, the dock, submissions, solutions, re-attempt, keyboard shortcuts.
Object.assign(TX.en, {
  gateWaiting: (id, title) => `Level ${id}, <b>${title}</b>, is waiting for you.`,
  paneTabs: 'Level', dockTabs: 'Run and result', tabDesc: 'Puzzle', tabSols: 'Solutions', tabSubs: 'Submissions', tabRun: 'Try it', tabJudge: 'Result',
  resizeX: 'Resize the puzzle and the code', resizeY: 'Resize the editor and the dock below it', resizeTip: 'Drag to resize · double-click to reset',
  shortcuts: 'Keyboard shortcuts', edFail: 'The code editor did not load. Check the connection, then open the level again.',
  loading: 'Loading…', loadFail: 'This part did not load. Check the connection and try again.',
  subsTitle: 'Your submissions',
  subsNote: (n, stars) => `${plural(n, 'submission', 'submissions')} saved on this device${stars ? ` · best: ${stars} ★` : ''}. Click one to see its code.`,
  subsEmpty: 'Nothing yet. Every time you press <b>Submit</b>, your program and its result are saved here, so you can look back or bring an old version back.',
  vAc: 'Accepted', vWa: 'Wrong answer', vRe: 'Crashed', vTle: 'Too slow', vOle: 'Too much output', vCe: 'Can’t read it',
  testsOf: (p, n) => `${p}/${n} tests`, justNow: 'just now', loadCode: 'Open in the editor',
  loadedSub: 'That submission is in the editor now. Ctrl+Z brings back what was there.',
  retry: 'Re-attempt', retryTitle: 'Try this level again from the start?',
  retryText: 'The editor goes back to the starter code, the hints close and the judge starts fresh. Your stars, submissions and password stay. Solve it again in fewer tries to earn more stars.',
  retryYes: 'Start again', retryOut: 'Fresh start: the starter code is back. Your old code is in Submissions.', retryToast: 'Fresh start! Your best stars are kept.',
  solsTitle: 'Ways to solve it',
  solsNote: n => `${plural(n, 'way', 'ways')}, from the slowest to the fastest. Each one passes every test, unless it says it is too slow.`,
  solsLocked: 'The solutions open when you solve this level.',
  solsLockedText: 'Solve it first: the hints on the Puzzle tab help a lot, and Run shows the right answer for any input you try.',
  peekWin: 'Solved after a peek at the solutions, so it counts 1 star.',
  speed_slow: 'slow', speed_ok: 'good', speed_best: 'best',
  solSlow: 'Right answers, but too slow for the biggest tests: the judge stops it.', solPass: n => `Passes all ${n} tests.`,
  trySol: 'Try it in the editor', loadedSol: n => `Way ${n} is in the editor. Press Run or Submit to test it. Ctrl+Z brings your code back.`,
  keysTitle: 'Keyboard shortcuts', keysNote: 'The editor uses the same keys as VS Code.',
  kRun: 'Run on the test cases', kSubmit: 'Submit to the judge', kSuggest: 'Show suggestions', kAccept: 'Use the chosen suggestion',
  kComment: 'Turn lines into comments and back', kMove: 'Move the line up or down', kCopyLine: 'Copy the line up or down', kDelLine: 'Delete the line',
  kNextMatch: 'Also select the next copy of the word (more cursors)', kAllMatches: 'Select every copy of the word', kCursor: 'Add a cursor',
  kIndent: 'Indent or unindent the lines', kFind: 'Find, or find and replace', kGoto: 'Go to a line', kUndo: 'Undo, redo',
  kBracket: 'Jump to the matching bracket', kSelLine: 'Select the line', kLeave: 'Leave the editor with the keyboard',
});
Object.assign(TX.vi, {
  gateWaiting: (id, title) => `Màn ${id}, <b>${title}</b>, đang chờ bạn.`,
  paneTabs: 'Màn chơi', dockTabs: 'Chạy và kết quả', tabDesc: 'Đề bài', tabSols: 'Lời giải', tabSubs: 'Bài đã nộp', tabRun: 'Chạy thử', tabJudge: 'Kết quả',
  resizeX: 'Đổi cỡ khung đề bài và khung code', resizeY: 'Đổi cỡ trình soạn thảo và khung bên dưới', resizeTip: 'Kéo để đổi cỡ · nhấp đúp để trở lại như cũ',
  shortcuts: 'Phím tắt', edFail: 'Trình soạn thảo chưa tải được. Hãy kiểm tra mạng rồi mở lại màn này.',
  loading: 'Đang tải…', loadFail: 'Phần này chưa tải được. Hãy kiểm tra mạng rồi thử lại.',
  subsTitle: 'Các bài bạn đã nộp',
  subsNote: (n, stars) => `Đã lưu ${n} lần nộp trên thiết bị này${stars ? ` · tốt nhất: ${stars} ★` : ''}. Bấm vào một lần nộp để xem code.`,
  subsEmpty: 'Chưa có gì. Mỗi lần bạn bấm <b>Nộp bài</b>, chương trình và kết quả sẽ được lưu ở đây, để bạn xem lại hoặc lấy lại một phiên bản cũ.',
  vAc: 'Đúng hết', vWa: 'Sai đáp án', vRe: 'Bị lỗi', vTle: 'Quá chậm', vOle: 'In quá nhiều', vCe: 'Không đọc được',
  testsOf: (p, n) => `${p}/${n} test`, justNow: 'vừa xong', loadCode: 'Mở trong trình soạn thảo',
  loadedSub: 'Bài nộp đó đã ở trong trình soạn thảo. Ctrl+Z sẽ đưa code trước đó trở lại.',
  retry: 'Làm lại', retryTitle: 'Làm lại màn này từ đầu?',
  retryText: 'Trình soạn thảo trở về code ban đầu, các gợi ý được đóng lại và máy chấm bắt đầu lại. Sao, các bài đã nộp và mật khẩu vẫn được giữ. Giải lại với ít lần nộp hơn là bạn có thể giành thêm sao.',
  retryYes: 'Bắt đầu lại', retryOut: 'Bắt đầu lại: code ban đầu đã trở về. Code cũ của bạn nằm trong thẻ Bài đã nộp.', retryToast: 'Bắt đầu lại nào! Số sao tốt nhất vẫn được giữ.',
  solsTitle: 'Các cách giải',
  solsNote: n => `${n} cách, từ chậm nhất đến nhanh nhất. Cách nào cũng qua mọi test, trừ khi có ghi là quá chậm.`,
  solsLocked: 'Lời giải sẽ mở khi bạn giải xong màn này.',
  solsLockedText: 'Hãy tự giải trước: các gợi ý ở thẻ Đề bài giúp bạn nhiều đấy, và nút Chạy cho bạn xem đáp án đúng với mọi đầu vào bạn thử.',
  peekWin: 'Đã giải sau khi xem trước lời giải, nên được tính 1 sao.',
  speed_slow: 'chậm', speed_ok: 'tốt', speed_best: 'tốt nhất',
  solSlow: 'Đáp án đúng, nhưng quá chậm với các test lớn nhất: máy chấm sẽ dừng nó lại.', solPass: n => `Qua cả ${n} test.`,
  trySol: 'Thử trong trình soạn thảo', loadedSol: n => `Cách ${n} đã ở trong trình soạn thảo. Bấm Chạy hoặc Nộp bài để thử. Ctrl+Z sẽ đưa code của bạn trở lại.`,
  keysTitle: 'Phím tắt', keysNote: 'Trình soạn thảo dùng phím giống VS Code.',
  kRun: 'Chạy với các ca thử', kSubmit: 'Nộp bài cho máy chấm', kSuggest: 'Hiện gợi ý', kAccept: 'Dùng gợi ý đang chọn',
  kComment: 'Biến dòng thành chú thích và ngược lại', kMove: 'Chuyển dòng lên hoặc xuống', kCopyLine: 'Chép dòng lên hoặc xuống', kDelLine: 'Xóa dòng',
  kNextMatch: 'Chọn thêm chỗ giống từ này (thêm con trỏ)', kAllMatches: 'Chọn mọi chỗ giống từ này', kCursor: 'Thêm một con trỏ',
  kIndent: 'Thụt lề hoặc bỏ thụt lề', kFind: 'Tìm, hoặc tìm và thay', kGoto: 'Đến một dòng', kUndo: 'Hoàn tác, làm lại',
  kBracket: 'Nhảy tới dấu ngoặc khớp', kSelLine: 'Chọn cả dòng', kLeave: 'Rời trình soạn thảo bằng bàn phím',
});

function t(key, ...args) {
  let v = TX[LANG][key];
  if (v === undefined) v = TX.en[key];
  if (v === undefined) return key;
  return typeof v === 'function' ? v(...args) : v;
}
// A level's text in the chosen language. L.vi holds the Vietnamese version of each field.
const lt = (L, f) => (LANG === 'vi' && L.vi && L.vi[f] != null ? L.vi[f] : L[f]);
const testWhy = tc => (LANG === 'vi' && tc.yv ? tc.yv : tc.y) || '';
const testNote = tc => (LANG === 'vi' && tc.nv ? tc.nv : tc.n) || '';
const wname = W => (LANG === 'vi' && W.vi ? W.vi.name : W.name);
const wsub = W => (LANG === 'vi' && W.vi ? W.vi.sub : W.sub);
// Static page text: data-t sets the text, data-th the HTML, data-ta="attr:key;attr:key" attributes.
function applyStatic(root = document) {
  for (const el of root.querySelectorAll('[data-t]')) el.textContent = t(el.dataset.t);
  for (const el of root.querySelectorAll('[data-th]')) el.innerHTML = t(el.dataset.th);
  for (const el of root.querySelectorAll('[data-ta]')) for (const pair of el.dataset.ta.split(';')) {
    const [attr, key] = pair.split(':');
    el.setAttribute(attr, t(key));
  }
}

// ===================== How to play (one page per language) =====================
const CHEAT = {
  en: ['# read one number per line\nn = int(input())\na = int(input())\n\n# decide\nif n > 0:\n    print("POSITIVE")\nelif n == 0:\n    print("ZERO")\nelse:\n    print("NEGATIVE")',
    '# maths\n7 // 2   # 3  whole division\n7 % 2    # 1  remainder\n2 ** 10  # 1024  power\nabs(-5)  # 5\n\n# divisible?\nif a % 3 == 0 and a % 5 != 0:\n    print("Fizz")\nprint(a, n)  # prints both, a space between',
    '# repeat while something is true\nsteps = 0\nwhile n > 1:\n    n = n // 2\n    steps += 1\n\n# repeat for i = 1, 2, ..., n\ntotal = 0\nfor i in range(1, n + 1):\n    total += i',
    '# handy tools\nmax(a, b, c)    # the biggest\nmin(a, b)       # the smallest\na, b = b, a     # swap two values\n1 <= d <= 31  # d is from 1 to 31\nf"{m:02d}"      # 7 becomes 07\nprint(f"{h}:{m:02d}")  # 9:05'],
  vi: ['# đọc mỗi dòng một số\nn = int(input())\na = int(input())\n\n# chọn nhánh\nif n > 0:\n    print("POSITIVE")\nelif n == 0:\n    print("ZERO")\nelse:\n    print("NEGATIVE")',
    '# toán\n7 // 2   # 3  chia lấy phần nguyên\n7 % 2    # 1  số dư\n2 ** 10  # 1024  lũy thừa\nabs(-5)  # 5\n\n# có chia hết không?\nif a % 3 == 0 and a % 5 != 0:\n    print("Fizz")\nprint(a, n)  # in cả hai, cách nhau một dấu cách',
    '# lặp khi điều kiện còn đúng\nsteps = 0\nwhile n > 1:\n    n = n // 2\n    steps += 1\n\n# lặp với i = 1, 2, ..., n\ntotal = 0\nfor i in range(1, n + 1):\n    total += i',
    '# công cụ tiện lợi\nmax(a, b, c)    # số lớn nhất\nmin(a, b)       # số nhỏ nhất\na, b = b, a     # đổi chỗ hai giá trị\n1 <= d <= 31  # d nằm từ 1 đến 31\nf"{m:02d}"      # 7 thành 07\nprint(f"{h}:{m:02d}")  # 9:05'],
};
const HELP = {
  en: {
    title: 'How to play',
    steps: ['<b>Pick a level</b> from the list (the row marked <b>You are here</b> is your next one) and read the story and the task.',
      '<b>Write a Python program.</b> It reads numbers with <code>input()</code> and prints the answer with <code>print()</code>, just like in a programming contest.',
      '<b>Run</b> tries your program on the test cases under the editor: the examples, and any input you type in or add with <b>+</b>. Each case shows the expected output next to yours. <b>Submit</b> checks it against every test: the examples, plus more tests with other numbers, like zero, negative numbers or giant numbers.',
      '<b>A test failed?</b> The judge shows you its input, the right answer, what your program printed, what is different, and why the right answer is right. Click any numbered circle to look at that test.',
      '<b>Stuck?</b> Open the hints one by one. The last hint is a code hint: a piece of the program with blanks (<code>...</code>) for you to fill in.',
      '<b>Pass every test</b> to win the password for the next level, then type it at the next gate. Your passwords are kept in the Passwords book.',
      '<b>Stars:</b> 3 if your first submission passes, 2 if you need up to 3 submissions, otherwise 1.',
      '<b>Solutions and Submissions:</b> once you solve a level, its <b>Solutions</b> tab shows several ways to solve it, from the slowest to the fastest. <b>Submissions</b> keeps every program you submitted: open one to read it or bring it back. <b>Re-attempt</b> starts a level fresh, to win more stars.',
      '<b>Settings</b> switch the language between English and Tiếng Việt and the theme between dark and light, make the font bigger or smaller, turn the sound on or off, and let you start over.'],
    judgeH: 'How the judge checks you',
    judge: 'It feeds your program the test input and compares what you print with the right answer. Extra spaces don’t matter, but letters must match exactly: <code>YES</code> is not <code>Yes</code>, and <code>7.0</code> is not <code>7</code>. Don’t print messages like <code>input("Enter a number")</code>: the judge reads them as part of your answer.',
    cheatH: 'Python cheat sheet', sugH: 'Suggestions',
    sug: 'As you type, the editor suggests Python words that fit: <code>print</code>, <code>if</code>, <code>int(input())</code>, the names in your program, and after a dot things like <code>.split()</code> or <code>math.sqrt</code>. Press <code>↑</code> <code>↓</code> to choose, <code>Tab</code> or <code>Enter</code> to use one, and <code>Esc</code> to close the list. <code>Ctrl + Space</code> opens it any time. On a tablet or phone, tap a suggestion.',
    keysH: 'Keyboard',
    keys: 'The editor works like VS Code: brackets and quotes close themselves, and mistakes are underlined as you type. <code>Ctrl + Enter</code> Run · <code>Ctrl + Shift + Enter</code> Submit · <code>Ctrl + Space</code> suggestions · <code>Ctrl + /</code> comment a line · <code>Tab</code> indent. The keyboard button above the editor lists every shortcut. Press <code>Esc</code> then <code>Tab</code> to leave the editor.',
  },
  vi: {
    title: 'Cách chơi',
    steps: ['<b>Chọn một màn</b> trong danh sách (dòng có chữ <b>Bạn ở đây</b> là màn tiếp theo của bạn), rồi đọc câu chuyện và nhiệm vụ.',
      '<b>Viết một chương trình Python.</b> Chương trình đọc số bằng <code>input()</code> và in đáp án bằng <code>print()</code>, giống hệt một kỳ thi lập trình.',
      '<b>Chạy</b> thử chương trình với các ca thử bên dưới trình soạn thảo: các ví dụ, và mọi đầu vào bạn gõ hay thêm bằng nút <b>+</b>. Mỗi ca thử cho thấy đầu ra đúng ngay cạnh đầu ra của bạn. <b>Nộp bài</b> sẽ chấm nó với mọi test: các ví dụ, cùng nhiều test khác với những số khác, như số 0, số âm hay số khổng lồ.',
      '<b>Một test bị sai?</b> Máy chấm cho bạn xem đầu vào, đáp án đúng, những gì chương trình của bạn in ra, chỗ khác nhau, và vì sao đáp án đúng là đúng. Bấm vào vòng tròn có số để xem test đó.',
      '<b>Bí rồi?</b> Mở từng gợi ý một. Gợi ý cuối cùng là gợi ý code: một đoạn chương trình có chỗ trống (<code>...</code>) để bạn điền vào.',
      '<b>Vượt qua mọi test</b> để nhận mật khẩu của màn tiếp theo, rồi nhập nó ở cổng kế tiếp. Các mật khẩu được ghi trong Sổ mật khẩu.',
      '<b>Sao:</b> 3 sao nếu lần nộp đầu tiên đã đúng, 2 sao nếu cần tối đa 3 lần nộp, còn lại là 1 sao.',
      '<b>Lời giải và Bài đã nộp:</b> khi bạn giải xong một màn, thẻ <b>Lời giải</b> cho thấy nhiều cách giải, từ chậm nhất đến nhanh nhất. Thẻ <b>Bài đã nộp</b> giữ mọi chương trình bạn đã nộp: mở một bài để đọc lại hoặc lấy nó trở lại. Nút <b>Làm lại</b> cho bạn chơi lại một màn từ đầu để giành thêm sao.',
      '<b>Cài đặt</b> giúp bạn đổi ngôn ngữ giữa English và Tiếng Việt, đổi giao diện tối hoặc sáng, phóng to hay thu nhỏ chữ, bật hoặc tắt âm thanh, và chơi lại từ đầu.'],
    judgeH: 'Máy chấm kiểm tra bạn thế nào',
    judge: 'Máy chấm đưa đầu vào của test cho chương trình của bạn, rồi so những gì bạn in ra với đáp án đúng. Dấu cách thừa không sao, nhưng chữ phải khớp chính xác: <code>YES</code> khác <code>Yes</code>, và <code>7.0</code> khác <code>7</code>. Đừng in lời nhắn như <code>input("Nhập một số")</code>: máy chấm sẽ coi đó là một phần đáp án của bạn.',
    cheatH: 'Sổ tay Python', sugH: 'Gợi ý khi gõ',
    sug: 'Khi bạn gõ, trình soạn thảo gợi ý những từ Python phù hợp: <code>print</code>, <code>if</code>, <code>int(input())</code>, các tên trong chương trình của bạn, và sau dấu chấm là những thứ như <code>.split()</code> hay <code>math.sqrt</code>. Bấm <code>↑</code> <code>↓</code> để chọn, <code>Tab</code> hoặc <code>Enter</code> để dùng, và <code>Esc</code> để đóng danh sách. <code>Ctrl + Space</code> mở danh sách bất cứ lúc nào. Trên máy tính bảng hay điện thoại, hãy chạm vào gợi ý.',
    keysH: 'Bàn phím',
    keys: 'Trình soạn thảo dùng giống VS Code: dấu ngoặc và dấu nháy tự đóng, lỗi được gạch chân ngay khi bạn gõ. <code>Ctrl + Enter</code> Chạy · <code>Ctrl + Shift + Enter</code> Nộp bài · <code>Ctrl + Space</code> gợi ý · <code>Ctrl + /</code> biến dòng thành chú thích · <code>Tab</code> thụt lề. Nút bàn phím phía trên trình soạn thảo liệt kê mọi phím tắt. Bấm <code>Esc</code> rồi <code>Tab</code> để rời trình soạn thảo.',
  },
};
function helpHTML() {
  const h = HELP[LANG];
  return `<button class="x" data-close aria-label="${esc(t('close'))}"><svg class="i"><use href="#i-close"/></svg></button>` +
    `<h2 id="mTitle">${h.title}</h2><ol>${h.steps.map(s => `<li>${s}</li>`).join('')}</ol>` +
    `<h3>${h.judgeH}</h3><p>${h.judge}</p><h3>${h.cheatH}</h3><div class="cheat">${CHEAT[LANG].map(c => `<pre>${highlight(c)}</pre>`).join('')}</div>` +
    `<h3>${h.sugH}</h3><p>${h.sug}</p><h3>${h.keysH}</h3><p>${h.keys}</p>`;
}
