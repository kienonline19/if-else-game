// Pack the practice problems into the scripts the page loads: an index for the list of problems, and one part per unit
// with the texts, tests and solutions. ex.json (from ex_gen.py) holds the problems, ex_meas.json the size of the
// longest input and what was measured. build.js writes the parts; test_ex.js checks them with the page's own code.
const J = x => JSON.stringify(x);
// Reversed and in base64, so that solutions do not show up when someone reads or searches the page's files.
const enc = s => Buffer.from(s, 'utf8').reverse().toString('base64');
const UNITS_VI = ['Tổng, tích và tính chất của số', 'Chương trình cơ bản', 'Điều kiện, vòng lặp và ngày tháng', 'Hàm', 'Mảng một chiều',
  'Ma trận chữ nhật', 'Ma trận vuông', 'Kiểu dữ liệu, đại số và hình học', 'Lịch và bản ghi có cấu trúc', 'Đệ quy, cây và tìm kiếm',
  'Tham chiếu và bộ nhớ trong Python', 'Danh sách liên kết đơn', 'Hàm xử lý chuỗi', 'Tệp văn bản và xử lý dữ liệu'];
const LONG = 2000; // a longer right answer is not stored: the page works it out with a solution

// The code the editor starts with: it reads the input, on one line or many. The page adds a comment under it.
function reading(X) {
  const lines = (X.start || X.read || '').trim().split('\n'), isImport = l => /^(import|from) /.test(l);
  const code = lines.filter(l => !isImport(l)).join('\n').trim();
  return [...new Set(['import sys', ...lines.filter(isImport)])].join('\n') + '\n\n' +
    (X.txt ? 'text = sys.stdin.read()' : 'data = sys.stdin.read().split()') + '\n' + (code ? code + '\n' : '');
}

function body(X, m) {
  const b = { x: X.text, in: X.in, out: X.out, lim: X.lim, rd: reading(X) };
  if (X.math) b.m = X.math;
  if (X.small) b.sm = X.small;
  if (X.real) b.real = X.real;
  if (X.txt) b.txt = 1;
  if (X.check) b.ck = X.check;
  b.t = X.tests.map((t, k) => { // the tests after the first nfile ones were added to the exercise's own
    const row = [t.n, t.i, t.e ? 0 : t.o.length > LONG ? null : t.o, t.c || (k < X.nfile ? '' : 'other')];
    return row[3] ? row : row.slice(0, 3);
  });
  if (X.big && m.N) {
    b.big = X.big.plain ? { plain: 1 } : { tpl: X.big.tpl };
    // For a problem about a single number, the longest input is the hardest number near the largest one allowed.
    if (X.big.plain) b.big.i = m.inp[m.inp.length - 1]; else b.big.n = m.N;
  }
  b.s = enc(J({ list: X.sols.map((s, j) => ({ t: s.t, c: s.c, time: s.time, space: s.space, why: s.why, steps: m.steps[j], py: m.py[j] })), ref: m.ref, n: m.n, inp: m.inp, test: m.test }));
  return b;
}

module.exports = ({ units, topics, ex }, meas) => {
  if (units.length !== UNITS_VI.length) throw new Error('ex_pack.js needs a Vietnamese title for every unit');
  for (const X of ex) if (!meas[X.id] || !meas[X.id].py) throw new Error(`problem ${X.id} is not measured: run node ex_measure.js and python ex_time.py`);
  const row = X => [X.id, X.t, X.u, 'EMH'.indexOf(X.d), X.tp.join(' ')];
  return {
    index: `const EX_UNITS = ${J(units.map((u, i) => [u.title, UNITS_VI[i]]))};\nconst EX_TOPICS = ${J(topics)};\n` +
      `const EX_ROWS = [\n${ex.map(X => J(row(X))).join(',\n')}\n];\n`,
    parts: units.map(u => `EX_BODY[${u.n}] = {\n${ex.filter(X => X.u === u.n).map(X => `${J(X.id)}: ${J(body(X, meas[X.id]))}`).join(',\n')}\n};\n`),
    levels: [0, 1, 2].map(d => ex.filter(X => 'EMH'.indexOf(X.d) === d).length),
  };
};
