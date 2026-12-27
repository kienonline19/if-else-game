// ===================== Worlds & the level list =====================
// The map has two sections: the islands about if-else and, after them, the islands about loops. The first level of a section is
// open from the start, and its last one gives a champion code. part, more: the scripts with the texts and tests of its levels, and
// with the ways to solve them (see build.js). first, last and n (its first and last level, and how many) are worked out below.
const SECS = [
  { name: 'If-else', part: 'data', more: 'solutions', vi: { name: 'If-else' } },
  { name: 'Loops', part: 'loops', more: 'solutions2', vi: { name: 'Vòng lặp' } },
];
const WORLDS = [
  { name: 'Sprout Meadow', sub: 'First steps with if, elif and else', key: 'meadow', sec: 0,
    vi: { name: 'Đồng Cỏ Mầm Non', sub: 'Những bước đầu tiên với if, elif và else' } },
  { name: 'Divisor Desert', sub: 'Remainders with % and whole-number division //', key: 'desert', sec: 0,
    vi: { name: 'Sa Mạc Ước Số', sub: 'Số dư với % và phép chia lấy phần nguyên //' } },
  { name: 'Arithmetic Archipelago', sub: 'Arithmetic progressions: the same jump every time', key: 'sea', sec: 0,
    vi: { name: 'Quần Đảo Cấp Số Cộng', sub: 'Cấp số cộng: lần nào cũng nhảy một bước như nhau' } },
  { name: 'Geometric Galaxy', sub: 'Geometric progressions: the same multiplier every time', key: 'space', sec: 0,
    vi: { name: 'Thiên Hà Cấp Số Nhân', sub: 'Cấp số nhân: lần nào cũng nhân với cùng một số' } },
  { name: 'Logic Castle', sub: 'Puzzles that mix everything', key: 'castle', sec: 0,
    vi: { name: 'Lâu Đài Logic', sub: 'Những câu đố trộn lẫn mọi thứ' } },
  { name: 'Carousel Park', sub: 'for loops: count, add up and repeat', key: 'park', sec: 1,
    vi: { name: 'Công Viên Đu Quay', sub: 'Vòng lặp for: đếm, cộng dồn và lặp lại' } },
  { name: 'Windmill Valley', sub: 'while loops: go on until it is done, digit by digit', key: 'mill', sec: 1,
    vi: { name: 'Thung Lũng Cối Xay Gió', sub: 'Vòng lặp while: làm tiếp cho đến khi xong, từng chữ số một' } },
  { name: 'Prime Volcano', sub: 'Loops that find divisors, primes and hidden patterns', key: 'volcano', sec: 1,
    vi: { name: 'Núi Lửa Nguyên Tố', sub: 'Dùng vòng lặp để tìm ước số, số nguyên tố và những quy luật ẩn' } },
  { name: 'Olympiad Peak', sub: 'Exam problems: find an idea that is fast enough', key: 'peak', sec: 1,
    vi: { name: 'Đỉnh Olympic', sub: 'Bài thi thật sự: hãy tìm một ý tưởng đủ nhanh' } },
];
// The quest map: ORDER lists 26 level keys per world, and IDX holds each level's [English title, Vietnamese title, boss?].
// build.js writes both right above this file. A level's id is its place on the map, 1..234, and sec its section.
// This is all the map needs. The rest of each level (texts, tests, hints) comes in js/data.js and js/loops.js, which fill these
// objects in, and put into SOLS a correct program for each. SOLX gets the ways to solve it from js/solutions.js and js/solutions2.js.
const LEVELS = [], SOLS = {}, SOLX = {};
ORDER.forEach((keys, w) => keys.forEach(k => {
  const [t, vt, boss] = IDX[k];
  LEVELS.push({ k, w, sec: WORLDS[w].sec, id: LEVELS.length + 1, t, boss, vi: { t: vt } });
}));
SECS.forEach((s, i) => { const ids = LEVELS.filter(L => L.sec === i).map(L => L.id); s.n = ids.length; s.first = ids[0]; s.last = ids[ids.length - 1]; });
const KEY = Object.create(null);
LEVELS.forEach(L => { KEY[L.k] = L; });
// Fill in the levels that TESTS has tests for. Of the 30 oldest levels (keys '1'..'30') the English texts are in OLDL, and OLD_CODE
// has one more hint for each; the others come from gen.js, as do all Vietnamese texts.
function fillLevels(TESTS, NEWL, VI, OLDL, OLD_CODE = {}) {
  for (const L of LEVELS) {
    const k = L.k, base = /^\d+$/.test(k) ? OLDL && OLDL[k - 1] : NEWL[k];
    if (!TESTS[k] || !base) continue;
    Object.assign(L, base, { k, w: L.w, id: L.id, tests: TESTS[k] });
    if (OLD_CODE[k]) L.hints = base.hints.concat([OLD_CODE[k]]);
    if (VI[k]) L.vi = VI[k];
  }
}
// The script a level is in, and whether it is here already.
const partOf = L => SECS[L.sec].part, isHere = L => !!L.x || !!L.tests;
// The last word of a level's address (see ui4.js), from its English title.
const slugOf = L => L.t.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const SLUG = Object.create(null);
LEVELS.forEach(L => { SLUG[slugOf(L)] = L; });
// A level opens right away (see boot.js, which could not know yet which script it is in): fetch it.
if (typeof EARLY !== 'undefined' && EARLY) { const L = KEY[EARLY] || SLUG[EARLY] || LEVELS[EARLY - 1]; if (L) prefetch(partOf(L)); }
