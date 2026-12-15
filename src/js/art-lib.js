'use strict';
// =====================================================================
// Bibliothek: Bücherregale nach Niveau, Lesetische, Leseecke, Theke
// =====================================================================
const LEVEL_COL = { A1: '#4f8f4a', A2: '#2f7a8f', B1: '#c9822a', B2: '#a8443a', mis: '#6a4f94' };
const BOOK_COLS = ['#8a3a2e', '#2f5f6a', '#c9a24a', '#3f6a3a', '#6a4a8a', '#b86a3a', '#2f4a7a', '#e0d6c0', '#7a2a2a', '#4a6a5a', '#9a7a4a', '#3a3a4a'];
// Bücherreihe auf einem Brett (yb = Oberkante des Bretts)
function bookRow(P, x0, x1, yb, seed, sticker, sparse) {
  const r = rng(seed);
  let x = x0;
  while (x < x1 - 1) {
    if (sparse && r() < 0.45) { x += 3 + Math.floor(r() * 4); continue; }
    if (r() < 0.07) { x += 2 + Math.floor(r() * 3); continue; } // Lücke
    const w = 2 + (r() < 0.35 ? 1 : 0), h = 6 + Math.floor(r() * 4), col = KA(BOOK_COLS[Math.floor(r() * BOOK_COLS.length)]);
    if (x + w > x1) break;
    const lean = r() < 0.06 && x + w + 2 < x1;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const xx = x + i + (lean ? Math.floor(j / 3) - 2 : 0);
      if (xx < x0 || xx >= x1) continue;
      P.px(xx, yb - h + j, i === 0 ? lit(col, 0.18) : i === w - 1 ? lit(col, -0.2) : col);
    }
    if (h > 7) P.px(x + (w >> 1), yb - h + 2, lit(col, 0.45)); // Titel auf dem Buchrücken
    if (sticker) P.px(x + (w >> 1), yb - 2, sticker); // Niveau-Aufkleber unten am Rücken
    x += w + (lean ? 2 : 0);
  }
}
// Hohes Regal an der Wand mit farbigem Niveau-Schild oben
function libShelfArt(v) {
  const W = 48, H = 58, P = painter(W, H);
  const wd = KA('#5a3826'), wl = lit(wd, 0.2), wdd = lit(wd, -0.32), back = KA('#3a261c');
  const lc = KA(LEVEL_COL[v] || LEVEL_COL.mis), mis = v === 'mis';
  // Korpus
  P.rect(0, 12, W, H - 12, wd);
  for (let y = 15; y < H - 4; y++) for (let x = 3; x < W - 3; x++) P.px(x, y, lit(back, (hash2(x >> 2, y, 7) - 0.5) * 0.06));
  P.rect(0, 12, 3, H - 12, wl); P.rect(W - 3, 12, 3, H - 12, wdd); P.rect(0, 12, W, 3, wl); P.rect(0, 12, W, 1, lit(wl, 0.15));
  P.rect(0, H - 4, W, 4, wdd); P.rect(0, H - 4, W, 1, wd);
  // Bretter und Bücher
  const boards = [24, 35, 46, H - 4];
  boards.forEach((y, i) => {
    if (i < 3) { P.rect(3, y, W - 6, 2, wl); P.rect(3, y + 2, W - 6, 1, wdd); }
    bookRow(P, 4, W - 4, y, (v.charCodeAt(0) * 31 + (v.charCodeAt(1) || 7)) * 7 + i, mis ? null : lc, mis && i > 0);
  });
  if (mis) { // eigene Texte: Ordner und lose Blätter
    P.rect(6, 41, 9, 5, KA('#f1ece0')); P.rect(6, 41, 9, 1, KA('#ffffff')); P.rect(7, 43, 6, 1, KA('#b9b0a0'));
    P.rect(30, 49, 5, 9, KA('#6a4f94')); P.rect(31, 51, 3, 2, KA('#f1ece0'));
  }
  // Schild
  P.rect(6, 0, W - 12, 11, lit(lc, -0.3)); P.rect(7, 1, W - 14, 9, lc); P.rect(7, 1, W - 14, 1, lit(lc, 0.25));
  P.rect(10, 11, 1, 1, wdd); P.rect(W - 11, 11, 1, 1, wdd);
  const c = outlineSel(P.done()), label = mis ? 'MIS TEXTOS' : v;
  pixText(c.getContext('2d'), label, 1 + Math.round(W / 2 - textW(label) / 2), 4, '#fbf6ea');
  return c;
}
// Langer Lesetisch mit grüner Leselampe und aufgeschlagenem Buch
function readTableArt(v) {
  const P = painter(32, 24), wd = KA('#6b4029'), wl = lit(wd, 0.18), wdd = lit(wd, -0.3);
  P.rect(0, 9, 32, 4, wd); P.rect(0, 9, 32, 1, wl); P.rect(0, 12, 32, 1, wdd);
  for (let x = 0; x < 32; x++) if (Math.abs(vnoise(x, 10, 4, 3) - 0.5) < 0.04) P.px(x, 10, lit(wd, -0.1));
  P.rect(2, 13, 2, 10, wdd); P.rect(28, 13, 2, 10, wdd); P.rect(4, 15, 24, 1, lit(wdd, -0.1));
  // Lampe
  const lx = v ? 22 : 5, gr = KA('#2f6b46');
  P.rect(lx + 2, 6, 1, 4, KA('#c9a24a')); P.rect(lx, 9, 5, 1, KA('#c9a24a'));
  P.rect(lx - 1, 3, 7, 3, gr); P.rect(lx - 1, 3, 7, 1, lit(gr, 0.25)); P.rect(lx - 1, 5, 7, 1, KA('#f6e7a8'));
  // aufgeschlagenes Buch
  const bx = v ? 6 : 15;
  P.rect(bx, 8, 11, 2, KA('#f4efe2')); P.rect(bx + 5, 8, 1, 2, KA('#c9bfa8'));
  for (let i = 0; i < 4; i++) { P.px(bx + 1 + i, 8, KA('#9a9080')); P.px(bx + 7 + i, 8, KA('#9a9080')); }
  P.rect(bx - 1, 10, 13, 1, KA('#8a3a2e'));
  if (!v) { P.rect(25, 7, 4, 2, KA('#2f4a7a')); P.rect(25, 6, 4, 1, KA('#3a6a8a')); } else P.rect(1, 7, 3, 2, KA('#c9a24a'));
  return outlineSel(P.done());
}
// Lesesessel, von vorne
function armchairArt(v) {
  const P = painter(18, 22), c0 = KA(v ? '#3f6a4a' : '#9a3a32'), cl = lit(c0, 0.2), cd = lit(c0, -0.25), wd = KA('#4a2e1e');
  P.rect(3, 0, 12, 11, c0); P.rect(3, 0, 12, 1, cl); P.rect(4, 1, 1, 9, cl);
  for (const x of [6, 9, 12]) { P.px(x, 4, cd); P.px(x, 7, cd); }
  P.rect(0, 6, 4, 11, c0); P.rect(14, 6, 4, 11, cd); P.rect(0, 6, 4, 1, cl); P.rect(14, 6, 4, 1, c0);
  P.rect(3, 11, 12, 4, cl); P.rect(3, 14, 12, 1, c0); P.rect(3, 15, 12, 3, cd);
  P.rect(0, 17, 18, 2, cd); P.rect(1, 19, 2, 3, wd); P.rect(15, 19, 2, 3, wd);
  return outlineSel(P.done());
}
// Stehlampe mit Stoffschirm
function floorLampArt() {
  const P = painter(14, 42), sh = KA('#efe0b8'), sd = lit(sh, -0.2), m = KA('#3a3238');
  for (let y = 0; y < 10; y++) { const w = 8 + Math.round(y * 0.5), x0 = 7 - (w >> 1); P.rect(x0, y, w, 1, y === 0 ? lit(sh, 0.15) : sh); P.px(x0 + w - 1, y, sd); }
  P.rect(2, 10, 11, 1, sd);
  P.rect(6, 11, 2, 27, m); P.rect(6, 11, 1, 27, lit(m, 0.3));
  P.rect(3, 38, 8, 2, m); P.rect(2, 40, 10, 2, lit(m, -0.2));
  return outlineSel(P.done());
}
// Beistelltisch mit Bücherstapel und Tasse
function sideTableArt() {
  const P = painter(16, 18), wd = KA('#6b4029');
  P.ell(8, 9, 7, 2, lit(wd, -0.2)); P.ell(8, 8, 7, 2, wd); P.rect(2, 7, 12, 1, lit(wd, 0.2));
  P.rect(7, 10, 2, 7, lit(wd, -0.3)); P.rect(4, 16, 8, 2, lit(wd, -0.35));
  P.rect(3, 4, 7, 2, KA('#2f5f6a')); P.rect(4, 2, 6, 2, KA('#c9a24a')); P.rect(3, 1, 6, 1, KA('#8a3a2e'));
  P.rect(11, 4, 3, 3, KA('#f4efe2')); P.px(14, 5, KA('#f4efe2')); P.px(12, 4, KA('#6b4029'));
  return outlineSel(P.done());
}
// Zeitungsständer
function newsRackArt() {
  const P = painter(20, 30), wd = KA('#5a3826'), wl = lit(wd, 0.2), pa = KA('#ece7da'), pd = KA('#bdb5a4');
  P.rect(1, 2, 2, 28, wl); P.rect(17, 2, 2, 28, wd);
  for (let r = 0; r < 3; r++) {
    const y = 4 + r * 9;
    P.rect(3, y, 14, 8, pa); P.rect(3, y, 14, 1, KA('#ffffff'));
    P.rect(4, y + 1, 7, 1, KA('#2a2a2e')); P.rect(4, y + 3, 5, 3, pd); for (let i = 0; i < 3; i++) P.rect(10, y + 3 + i, 6, 1, pd);
    P.rect(2, y + 7, 16, 1, wl);
  }
  P.rect(0, 0, 20, 2, wd); P.rect(0, 0, 20, 1, wl);
  return outlineSel(P.done());
}
// Ausleihtheke aus Holz mit Schild
function libDeskArt(wT, label = 'PRÉSTAMO') {
  const w = wT * 16, P = painter(w, 30), wd = KA('#6b4029'), wl = lit(wd, 0.16), wdd = lit(wd, -0.3), top = KA('#8a5a3a');
  for (let y = 0; y < 6; y++) for (let x = 0; x < w; x++) P.px(x, y, y === 0 ? lit(top, 0.22) : y === 5 ? lit(top, -0.3) : lit(top, (vnoise(x, y * 3, 6, 5) - 0.5) * 0.14));
  for (let y = 6; y < 30; y++) for (let x = 0; x < w; x++) P.px(x, y, wd);
  for (let x = 3; x < w - 12; x += 19) { P.rect(x, 9, 15, 15, wdd); P.rect(x + 1, 10, 13, 13, wl); P.rect(x + 2, 11, 11, 11, wd); P.rect(x + 1, 10, 13, 1, lit(wl, 0.15)); }
  P.rect(0, 26, w, 4, wdd); P.rect(0, 6, w, 1, lit(wd, -0.4));
  // Schild „PRÉSTAMO"
  const sw = textW(label) + 8, sx = Math.round(w / 2 - sw / 2);
  P.rect(sx, 11, sw, 10, KA('#efe6cf')); P.rect(sx, 11, sw, 1, KA('#ffffff')); P.rect(sx, 20, sw, 1, KA('#b9a984'));
  const c = outlineSel(P.done());
  pixText(c.getContext('2d'), label, sx + 5, 14, '#5a3826');
  return c;
}
// Computer auf der Theke (von vorn)
function libPcArt() {
  const P = painter(18, 16), s = KA('#d8d2c4'), sd = lit(s, -0.25);
  P.rect(2, 0, 14, 11, s); P.rect(2, 0, 14, 1, lit(s, 0.2)); P.rect(15, 0, 1, 11, sd);
  P.rect(4, 2, 10, 7, KA('#2f4a5a')); P.rect(5, 3, 5, 1, KA('#9fd0dc')); P.rect(5, 5, 7, 1, KA('#6a9aa8')); P.rect(5, 7, 4, 1, KA('#6a9aa8'));
  P.rect(8, 11, 2, 2, sd); P.rect(1, 13, 16, 3, s); P.rect(1, 13, 16, 1, lit(s, 0.15));
  for (let i = 0; i < 7; i++) P.px(2 + i * 2, 14, sd);
  return outlineSel(P.done());
}
// Bücherstapel mit Stempel
function libStackArt() {
  const P = painter(18, 14);
  [['#2f5f6a', 0, 10], ['#c9a24a', 1, 7], ['#8a3a2e', 0, 4]].forEach(([c, dx, y]) => { const k = KA(c); P.rect(dx, y, 11, 3, k); P.rect(dx, y, 11, 1, lit(k, 0.2)); P.rect(dx + 10, y, 1, 3, KA('#f1ece0')); });
  P.rect(13, 9, 4, 4, KA('#3a3a44')); P.rect(14, 5, 2, 4, KA('#7a4a2c')); P.rect(13, 4, 4, 1, KA('#9a6a42')); P.rect(13, 12, 4, 1, KA('#a8443a'));
  return outlineSel(P.done());
}
// Globus auf Holzständer
function globeArt() {
  const P = painter(16, 28), sea = KA('#3f7aa8'), land = KA('#6a9a4a'), wd = KA('#5a3826'), br = KA('#c9a24a');
  for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) {
    if (x * x + y * y > 38) continue;
    const lon = x + y * 0.3;
    let c = (vnoise(lon + 20, y + 10, 4, 12) > 0.55) ? land : sea;
    if (x < -2 && y < -1) c = lit(c, 0.18); else if (x > 3 || y > 4) c = lit(c, -0.22);
    P.px(8 + x, 8 + y, c);
  }
  for (let a = -8; a <= 8; a++) { const t = a / 9; P.px(8 + Math.round(Math.sin(t * 1.5) * 8), 8 + a, br); }
  P.rect(7, 16, 2, 7, wd); P.rect(4, 23, 8, 2, wd); P.rect(2, 25, 12, 2, lit(wd, -0.2)); P.rect(4, 23, 8, 1, lit(wd, 0.2));
  return outlineSel(P.done());
}
// Pinnwand mit Zetteln
function corkBoardArt() {
  const P = painter(30, 24), fr = KA('#7a4a2c'), ck = KA('#c49a62');
  P.rect(0, 0, 30, 24, fr); P.rect(0, 0, 30, 1, lit(fr, 0.25)); P.rect(0, 23, 30, 1, lit(fr, -0.3));
  for (let y = 2; y < 22; y++) for (let x = 2; x < 28; x++) P.px(x, y, lit(ck, (hash2(x, y, 41) - 0.5) * 0.16));
  const note = (x, y, w, h, c, pin) => { P.rect(x, y, w, h, KA(c)); P.rect(x, y, w, 1, lit(KA(c), 0.15)); for (let i = 0; i < h - 3; i += 2) P.rect(x + 1, y + 2 + i, w - 3 + (i % 4 ? 0 : 1), 1, lit(KA(c), -0.35)); P.px(x + (w >> 1), y + 1, KA(pin)); };
  note(3, 3, 11, 10, '#f4f0e4', '#c8442f'); note(16, 4, 9, 8, '#f2d27a', '#2f5f98'); note(5, 14, 8, 7, '#a8d4c4', '#e3b13c'); note(16, 13, 10, 8, '#f4f0e4', '#3f8a3e');
  return outlineSel(P.done());
}
// Musikschrank: Plattenspieler, Plattenkiste und Lautsprecher, vorne das Schild „MÚSICA"
function musicCabArt() {
  const W = 64, H = 40, P = painter(W, H);
  const wd = KA('#6b4029'), wl = lit(wd, 0.18), wdd = lit(wd, -0.3), top = KA('#8a5a3a'), brass = KA('#d9b25a');
  // Korpus
  P.rect(0, 18, W, 4, top); P.rect(0, 18, W, 1, lit(top, 0.22)); P.rect(0, 21, W, 1, lit(top, -0.3));
  P.rect(1, 22, W - 2, 14, wd); P.rect(1, 35, W - 2, 1, wdd);
  for (const x of [3, W - 17]) { P.rect(x, 24, 14, 10, wdd); P.rect(x + 1, 25, 12, 8, wl); P.rect(x + 2, 26, 10, 6, wd); }
  P.px(14, 29, brass); P.px(W - 15, 29, brass);
  P.rect(3, 36, 3, 4, wdd); P.rect(W - 6, 36, 3, 4, wdd);
  // Schild
  const label = 'MÚSICA', sw = textW(label) + 8, sx = Math.round(W / 2 - sw / 2);
  P.rect(sx, 24, sw, 10, KA('#efe6cf')); P.rect(sx, 24, sw, 1, KA('#ffffff')); P.rect(sx, 33, sw, 1, KA('#b9a984'));
  // Plattenspieler
  const tb = KA('#a0703f');
  P.rect(3, 10, 24, 8, tb); P.rect(3, 10, 24, 1, lit(tb, 0.25)); P.rect(3, 15, 24, 3, lit(tb, -0.25));
  P.ell(13, 12, 8, 2, KA('#1d1a1f')); P.ell(13, 12, 6, 1, KA('#34303a')); P.rect(12, 12, 3, 1, KA('#d8443a'));
  P.rect(23, 9, 2, 2, KA('#c8c8cc')); P.rect(21, 11, 2, 1, KA('#c8c8cc')); P.rect(19, 12, 2, 1, KA('#c8c8cc'));
  P.px(6, 16, brass); P.px(9, 16, brass);
  // Plattenkiste mit Hüllen
  [['#c8442f', 3], ['#2f5f98', 5], ['#e3b13c', 7], ['#3f8a3e', 9]].forEach(([c, y]) => { const k = KA(c); P.rect(30, y, 16, 12 - y, k); P.rect(30, y, 16, 1, lit(k, 0.25)); P.px(43, y + 1, lit(k, 0.4)); });
  P.rect(29, 12, 18, 6, wd); P.rect(29, 12, 18, 1, wl); P.rect(32, 14, 12, 2, wdd);
  // Lautsprecher
  const sp = KA('#2e2a30');
  P.rect(50, 4, 11, 14, sp); P.rect(50, 4, 11, 1, lit(sp, 0.3));
  P.ell(55, 8, 2, 2, lit(sp, 0.25)); P.px(55, 8, lit(sp, 0.5));
  P.ell(55, 13, 3, 3, lit(sp, 0.2)); P.ell(55, 13, 1, 1, lit(sp, 0.45));
  const c = outlineSel(P.done());
  pixText(c.getContext('2d'), label, sx + 5, 27, '#5a3826');
  return c;
}
