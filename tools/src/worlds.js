// ===================== Worlds & the level list =====================
const WORLDS = [
  { name: 'Sprout Meadow', sub: 'First steps with if, elif and else', key: 'meadow',
    vi: { name: 'Đồng Cỏ Mầm Non', sub: 'Những bước đầu tiên với if, elif và else' } },
  { name: 'Divisor Desert', sub: 'Remainders with % and whole-number division //', key: 'desert',
    vi: { name: 'Sa Mạc Ước Số', sub: 'Số dư với % và phép chia lấy phần nguyên //' } },
  { name: 'Arithmetic Archipelago', sub: 'Arithmetic progressions: the same jump every time', key: 'sea',
    vi: { name: 'Quần Đảo Cấp Số Cộng', sub: 'Cấp số cộng: lần nào cũng nhảy một bước như nhau' } },
  { name: 'Geometric Galaxy', sub: 'Geometric progressions: the same multiplier every time', key: 'space',
    vi: { name: 'Thiên Hà Cấp Số Nhân', sub: 'Cấp số nhân: lần nào cũng nhân với cùng một số' } },
  { name: 'Logic Castle', sub: 'Puzzles that mix everything', key: 'castle',
    vi: { name: 'Lâu Đài Logic', sub: 'Những câu đố trộn lẫn mọi thứ' } },
];
// The quest map: ORDER lists 26 level keys per world, and IDX holds each level's [English title, Vietnamese title, boss?].
// build.js writes both right above this file. A level's id is its place on the map, 1..130.
// This is all the map needs. The rest of each level (texts, tests, hints) comes in js/data.js, which fills these objects in.
const LEVELS = [];
ORDER.forEach((keys, w) => keys.forEach(k => {
  const [t, vt, boss] = IDX[k];
  LEVELS.push({ k, w, id: LEVELS.length + 1, t, boss, vi: { t: vt } });
}));
const KEY = {};
LEVELS.forEach(L => { KEY[L.k] = L; });
let DATA = false; // true once js/data.js has filled the levels in
function fillLevels(OLDL, OLD_CODE) {
  for (const L of LEVELS) {
    const k = L.k, base = /^\d+$/.test(k) ? OLDL[k - 1] : NEWL[k];
    Object.assign(L, base, { k, w: L.w, id: L.id, tests: TESTS[k] });
    if (OLD_CODE[k]) L.hints = base.hints.concat([OLD_CODE[k]]);
    if (VI[k]) L.vi = VI[k]; // the Vietnamese texts, from gen.js
  }
  DATA = true;
}
