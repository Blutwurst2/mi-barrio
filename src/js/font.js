'use strict';
// Kleine Pixelschrift (5 Zeilen hoch) für Schilder in der Spielwelt
const GLYPHS = (() => {
  const g = {
    A: '.##.|#..#|####|#..#|#..#', B: '###.|#..#|###.|#..#|###.', C: '.###|#...|#...|#...|.###', D: '###.|#..#|#..#|#..#|###.',
    E: '####|#...|###.|#...|####', F: '####|#...|###.|#...|#...', G: '.###|#...|#.##|#..#|.###', H: '#..#|#..#|####|#..#|#..#',
    I: '###|.#.|.#.|.#.|###', J: '..##|...#|...#|#..#|.##.', K: '#..#|#.#.|##..|#.#.|#..#', L: '#...|#...|#...|#...|####',
    M: '#...#|##.##|#.#.#|#...#|#...#', N: '#..#|##.#|#.##|#..#|#..#', O: '.##.|#..#|#..#|#..#|.##.', P: '###.|#..#|###.|#...|#...',
    Q: '.##.|#..#|#..#|#.#.|.#.#', R: '###.|#..#|###.|#.#.|#..#', S: '.###|#...|.##.|...#|###.', T: '###|.#.|.#.|.#.|.#.',
    U: '#..#|#..#|#..#|#..#|.##.', V: '#...#|#...#|.#.#.|.#.#.|..#..', W: '#...#|#...#|#.#.#|##.##|#...#', X: '#..#|#..#|.##.|#..#|#..#',
    Y: '#.#|#.#|.#.|.#.|.#.', Z: '####|...#|.##.|#...|####',
    0: '###|#.#|#.#|#.#|###', 1: '.#.|##.|.#.|.#.|###', 2: '###|..#|###|#..|###', 3: '###|..#|.##|..#|###', 4: '#.#|#.#|###|..#|..#',
    5: '###|#..|###|..#|###', 6: '###|#..|###|#.#|###', 7: '###|..#|..#|.#.|.#.', 8: '###|#.#|###|#.#|###', 9: '###|#.#|###|..#|###',
    '.': '.|.|.|.|#', ',': '.|.|.|#|#', '-': '...|...|###|...|...', '!': '#|#|#|.|#', '¡': '#|.|#|#|#', '?': '###|..#|.##|...|.#.',
    '¿': '.#.|...|##.|#..|###', ':': '.|#|.|#|.', '€': '.###|#...|###.|#...|.###', '/': '..#|..#|.#.|#..|#..', "'": '#|#|.|.|.', ' ': '..|..|..|..|..',
    '·': '.|.|#|.|.'
  };
  const out = {};
  for (const k in g) out[k] = g[k].split('|');
  const acc = { 'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U' };
  for (const k in acc) out[k] = { base: acc[k], acc: 'acute' };
  out['Ñ'] = { base: 'N', acc: 'tilde' };
  out['Ü'] = { base: 'U', acc: 'uml' };
  return out;
})();
function glyphOf(ch) { const u = ch.toUpperCase(); return GLYPHS[u] || GLYPHS[' ']; }
function glyphW(ch) { const gl = glyphOf(ch); return (gl.base ? GLYPHS[gl.base] : gl)[0].length; }
function textW(s) { let w = 0; for (const ch of s) w += glyphW(ch) + 1; return Math.max(0, w - 1); }
// Zeichnet Text; y = Oberkante der Großbuchstaben (Akzente ragen 2px darüber)
function pixText(g, s, x, y, col) {
  g.fillStyle = col;
  for (const ch of s) {
    let gl = glyphOf(ch), extra = null;
    if (gl.base) { extra = gl.acc; gl = GLYPHS[gl.base]; }
    const w = gl[0].length;
    gl.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === '#') g.fillRect(x + i, y + j, 1, 1); });
    if (extra === 'acute') { const cx = Math.floor(w / 2); g.fillRect(x + cx, y - 2, 1, 1); g.fillRect(x + cx + 1, y - 3, 1, 1); }
    if (extra === 'tilde') { g.fillRect(x, y - 2, 1, 1); g.fillRect(x + 1, y - 3, 1, 1); g.fillRect(x + 2, y - 2, 1, 1); g.fillRect(x + 3, y - 3, 1, 1); }
    if (extra === 'uml') { g.fillRect(x, y - 2, 1, 1); g.fillRect(x + w - 1, y - 2, 1, 1); }
    x += w + 1;
  }
}
