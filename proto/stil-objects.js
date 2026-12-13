'use strict';
// =====================================================================
// Gebäude (3/4-Ansicht mit Dach), Requisiten, Bäume
// =====================================================================
const BASE = 128; // Unterkante der Fassaden (Szenen-y)

// ---------- Dach aus Mönch-und-Nonne-Ziegeln ----------
function roofCols(hex) { const b = KA(hex); return { dd: lit(b, -0.42), d: lit(b, -0.2), m: b, l: lit(b, 0.12), hl: lit(b, 0.26) }; }
const vcol = (R, v) => v <= -2.5 ? R.dd : v <= -1 ? R.d : v < 0.5 ? R.m : v < 1.5 ? R.l : R.hl;
function roof(P, x0, x1, ridge, eave, hex, seed, gx) {
  const R = roofCols(hex), grit = GRIT(), lichen = KA('#c9c096'), moss = KA('#5a6a34'), old = KA('#8c5d3e');
  const LX = [-1, 2, 1, 0, -1, -2];
  const tileCol = (x, y, top, segL, dv) => {
    const X = x + gx, c = Math.floor(X / 6), lx = ((X % 6) + 6) % 6;
    const yy = y - top + (c & 1) * 3, seg = Math.floor(yy / segL), ly = ((yy % segL) + segL) % segL;
    let v = LX[lx] + dv;
    if (lx >= 1 && lx <= 4) { if (ly === 0) v -= 1.2; else if (ly === segL - 1 && lx > 1) v += 0.5; }
    let col = vcol(R, v);
    const h = hash2(c, seg, seed);
    if (h < 0.1) col = mixC(col, old, 0.35); else if (h > 0.93) col = lit(col, 0.08);
    const n = fbm(X, y, 10, seed + 4);
    if (n > 0.68) col = lit(col, -0.05 - 0.06 * grit);
    if (hash2(X, y, seed + 2) < 0.025 * grit - 0.008 && lx > 0 && lx < 5) col = lichen;
    if (eave - y < 9 && hash2(X, y, seed + 3) < 0.06 * grit * (1 - (eave - y) / 9)) col = moss;
    return col;
  };
  for (let y = 0; y < eave + 3; y++) for (let x = x0; x < x1; x++) {
    let col;
    if (y < ridge - 2) col = tileCol(x, y, 0, 4, -1.6);
    else if (y < ridge + 2) { // First
      const r = y - (ridge - 2), X = x + gx, sl = ((X % 11) + 11) % 11;
      col = vcol(R, [0, 1.6, 0.4, -1.4][r] + (sl === 0 ? -1.5 : sl === 1 ? 0.5 : 0));
      if (sl === 0 && r === 3 && hash2(X, 1, seed) < 0.6) col = KA('#d8cdb6');
    } else if (y < eave) col = tileCol(x, y, ridge + 2, 6, 0);
    else { // Traufe: Ziegelköpfe
      const X = x + gx, lx = ((X % 6) + 6) % 6, r = y - eave;
      if (lx >= 1 && lx <= 4) col = r === 0 ? R.l : r === 1 ? ((lx === 2 || lx === 3) ? lit(R.dd, -0.3) : R.d) : R.d;
      else col = r === 0 ? R.d : R.dd;
    }
    if (x === x0 || x === x1 - 1) col = lit(col, -0.35);
    P.px(x, y, col);
  }
}
// ---------- Putz ----------
function wallPix(x, y, gx, col, seed, top) {
  const grit = GRIT(); let c = lit(col, (fbm(x + gx, y, 13, seed) - 0.5) * 0.12);
  if (vnoise(x + gx, y / 7, 2.2, seed + 3) > 0.8 - 0.07 * grit && y > top + 4) c = lit(c, -0.04 - 0.05 * grit);
  const db = BASE - y; if (db < 18) c = lit(c, -(18 - db) / 18 * (0.06 + 0.12 * grit));
  if (hash2(x + gx, y, seed + 9) < 0.03) c = lit(c, hash2(x, y, 3) < 0.5 ? -0.05 : 0.04);
  return c;
}
function facade(P, x0, x1, top, hex, seed, gx, opts = {}) {
  const base = KA(hex), grit = GRIT(), brick = KA('#a65a3c'), mortar = KA('#cbbba1');
  const patch = (x, y) => y > top + 14 && y < BASE - 12 && fbm(x + gx, y * 1.3, 15, seed + 5) > (opts.patch || 0.75) - 0.04 * grit;
  for (let y = top; y < BASE; y++) for (let x = x0; x < x1; x++) {
    let c = wallPix(x, y, gx, base, seed, top);
    if (patch(x, y)) {
      const row = Math.floor(y / 3), bx = (x + gx + (row & 1) * 3) % 6;
      c = (y % 3 === 0 || bx === 0) ? mortar : lit(brick, (hash2(Math.floor((x + gx + (row & 1) * 3) / 6), row, 4) - 0.5) * 0.18);
      if (!patch(x - 1, y) || !patch(x, y - 1)) c = lit(c, -0.3);
    } else if (patch(x + 1, y) || patch(x, y + 1)) c = lit(c, 0.12);
    P.px(x, y, c);
  }
  // Ecken / Lisenen
  for (let y = top; y < BASE; y++) { P.tone(x0, y, -0.32); P.tone(x0 + 1, y, 0.08); P.tone(x0 + 2, y, 0.05); P.tone(x1 - 1, y, -0.3); P.tone(x1 - 2, y, -0.1); }
  // Gesims unter der Traufe + Schatten der Traufe
  const cl = lit(base, 0.16), cd = lit(base, -0.2);
  P.rect(x0, top, x1 - x0, 1, lit(base, -0.45)); P.rect(x0, top + 1, x1 - x0, 1, cl); P.rect(x0, top + 2, x1 - x0, 1, lit(base, 0.05)); P.rect(x0, top + 3, x1 - x0, 1, cd);
  for (let i = 0; i < 4; i++) P.toneRect(x0, top + 4 + i, x1 - x0, 1, -0.16 + i * 0.04);
}
function band(P, x0, x1, y, hex) { const b = KA(hex); P.rect(x0, y, x1 - x0, 1, lit(b, 0.18)); P.rect(x0, y + 1, x1 - x0, 1, lit(b, -0.06)); P.toneRect(x0, y + 2, x1 - x0, 1, -0.12); }
function plinth(P, x0, x1, h, hex, seed) {
  const b = KA(hex), grit = GRIT();
  for (let y = BASE - h; y < BASE; y++) for (let x = x0; x < x1; x++) {
    let c = lit(b, (fbm(x, y, 6, seed) - 0.5) * 0.14);
    if (y === BASE - h) c = lit(b, 0.22); else if (y === BASE - h + 1) c = lit(b, -0.12); else if (y === BASE - 1) c = lit(b, -0.2);
    if (hash2(x, y, seed) < 0.03 + 0.04 * grit) c = lit(c, -0.12);
    P.px(x, y, c);
  }
}
// ---------- Glas (bei Nacht beleuchtet: L-Ebene) ----------
function glass(P, L, x, y, w, h, o = {}) {
  const g1 = KA(o.dark || '#2b333d'), g2 = KA(o.dark2 || '#46525c'), refl = KA('#9aa8b0'), lampA = KA('#ffd98a'), lampB = KA('#f0a050');
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    let c = mixC(g1, g2, j / Math.max(1, h - 1));
    const d = (i + j) % 11; if (d === 3 || d === 4) c = mixC(c, refl, 0.32);
    if (o.curtain && (i < 2 || i >= w - 2) && j < h * 0.8) c = mixC(c, KA(o.curtain), 0.55);
    P.px(x + i, y + j, c);
    if (L && !o.unlit) {
      let lc = mixC(lampA, lampB, j / Math.max(1, h - 1));
      if (o.curtain && (i < 2 || i >= w - 2) && j < h * 0.8) lc = lit(lc, -0.25);
      L.px(x + i, y + j, lc);
    }
  }
}
const ironC = () => KA('#2c2a2c'), ironL = () => KA('#5a5658');
function bar(P, L, x, y, w, h, col) { P.rect(x, y, w, h, col); if (L) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) L.clear(x + i, y + j); }
// Fensterladen (offen, seitlich)
function shutter(P, x, y, w, h, hex) {
  const b = KA(hex);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    let c = (i === 0 || i === w - 1 || j === 0 || j === h - 1) ? lit(b, 0.12) : ((j & 1) ? lit(b, -0.22) : b);
    P.px(x + i, y + j, c);
  }
}
// Hohes Balkonfenster mit Läden und Balkon
function balconyWin(P, L, x, y, w, h, o) {
  const wall = P.get(x - 6, y + 4) || [200, 180, 150];
  P.rect(x - 1, y - 3, w + 2, 2, lit(wall, 0.16)); P.rect(x - 1, y - 1, w + 2, 1, lit(wall, -0.2));
  glass(P, L, x, y, w, h, { curtain: o.curtain || '#e8dcc6', unlit: o.unlit });
  const fr = KA(o.frame || '#ece5d6');
  bar(P, L, x, y, w, 1, lit(fr, -0.1)); bar(P, L, x, y, 1, h, fr); bar(P, L, x + w - 1, y, 1, h, lit(fr, -0.15));
  bar(P, L, x + (w >> 1), y, 1, h, fr); bar(P, L, x, y + Math.round(h * 0.3), w, 1, fr);
  P.toneRect(x + 1, y + 1, w - 2, 1, -0.3); P.toneRect(x + 1, y + 1, 1, h - 2, -0.2);
  if (o.shut) { shutter(P, x - 5, y, 4, h, o.shut); shutter(P, x + w + 1, y, 4, h, o.shut); P.toneRect(x - 1, y + 1, 1, h, -0.15); P.toneRect(x + w + 5, y + 1, 1, h, -0.18); }
  if (o.balcony) {
    const sy = y + h, bx = x - 6, bw = w + 12, st = KA('#c9bda6');
    P.rect(bx, sy, bw, 1, lit(st, 0.15)); P.rect(bx, sy + 1, bw, 1, st); P.rect(bx, sy + 2, bw, 1, lit(st, -0.28));
    for (let i = 0; i < 3; i++) P.toneRect(bx + 1, sy + 3 + i, bw - 1, 1, -0.22 + i * 0.07);
    const ic = ironC(), il = ironL(), rt = sy - 9;
    P.rect(bx + 1, rt, bw - 2, 1, il); P.rect(bx + 1, rt + 1, bw - 2, 1, ic); P.rect(bx + 1, sy - 2, bw - 2, 1, ic);
    for (let i = bx + 1; i < bx + bw - 1; i += 2) { P.rect(i, rt + 2, 1, sy - rt - 4, ic); if (L) for (let j = rt + 2; j < sy - 2; j++) L.clear(i, j); }
    for (let i = bx + 3; i < bx + bw - 3; i += 6) { P.px(i, rt + 4, il); P.px(i + 1, rt + 3, ic); P.px(i - 1, rt + 3, ic); }
    if (L) for (let i = bx + 1; i < bx + bw - 1; i++) { L.clear(i, rt); L.clear(i, rt + 1); L.clear(i, sy - 2); }
    if (o.flowers) for (const fx of o.pots || [bx + 2, bx + bw - 7]) flowerPot(P, fx, sy - 1, o.flowers, true);
  }
  if (o.sill) { const st = KA('#cfc3ab'); P.rect(x - 2, y + h, w + 4, 1, lit(st, 0.12)); P.rect(x - 2, y + h + 1, w + 4, 1, lit(st, -0.25)); P.toneRect(x - 1, y + h + 2, w + 2, 2, -0.15); }
}
function flowerPot(P, x, yb, hex, trailing) {
  const pot = KA('#b8623c'), fl = KA(hex), lf = KA('#4f7a34'), lfd = KA('#3a5c28');
  P.rect(x, yb - 3, 5, 3, pot); P.rect(x, yb - 3, 5, 1, lit(pot, 0.2)); P.px(x + 4, yb - 2, lit(pot, -0.25)); P.px(x + 4, yb - 1, lit(pot, -0.25));
  const leaves = [[0, -4], [1, -5], [2, -4], [3, -5], [4, -4], [-1, -4], [5, -3], [1, -6], [3, -6]];
  for (const [i, j] of leaves) P.px(x + i, yb + j, (i + j) & 1 ? lf : lfd);
  for (const [i, j] of [[0, -6], [2, -7], [4, -6], [1, -5], [3, -5], [5, -5], [-1, -5]]) { P.px(x + i, yb + j, fl); }
  P.px(x + 2, yb - 8, lit(fl, 0.3)); P.px(x, yb - 7, lit(fl, 0.25));
  if (trailing) for (let k = 0; k < 4; k++) { P.px(x - 1 + (k & 1) * 6, yb + k, k & 1 ? lf : lfd); if (k === 2) P.px(x - 1, yb + k, fl); }
}
// Erdgeschoss-Fenster mit Gitter (Reja)
function rejaWin(P, L, x, y, w, h, o = {}) {
  const wall = P.get(x - 4, y + 2) || [200, 180, 150];
  P.rect(x - 1, y - 2, w + 2, 2, lit(wall, 0.15));
  glass(P, L, x, y, w, h, { curtain: o.curtain || '#e3d6bd', unlit: o.unlit });
  P.toneRect(x, y, w, 1, -0.3); P.toneRect(x, y, 1, h, -0.2);
  const st = KA('#cfc3ab'); P.rect(x - 2, y + h, w + 4, 1, lit(st, 0.12)); P.rect(x - 2, y + h + 1, w + 4, 1, lit(st, -0.25));
  const ic = ironC(), il = ironL();
  for (let i = x; i < x + w; i += 3) { bar(P, L, i, y - 1, 1, h + 1, ic); P.toneRect(i + 1, y + h + 2, 1, 2, -0.12); }
  bar(P, L, x - 1, y - 1, w + 2, 1, il); bar(P, L, x - 1, y + Math.floor(h / 2), w + 2, 1, ic); bar(P, L, x - 1, y + h - 1, w + 2, 1, ic);
  for (let i = x + 1; i < x + w - 1; i += 3) P.px(i, y - 2, ic);
}
// Rundbogentür
function archDoor(P, x, y, w, h, hex, o = {}) {
  const st = KA(o.stone || '#d4c6aa'), wd = KA(hex), r = w >> 1;
  for (let j = -3; j < h; j++) for (let i = -2; i < w + 2; i++) {
    const cx = i - (w - 1) / 2, cy = j - r;
    const inArchO = j >= r || (cx * cx + cy * cy <= (r + 2.2) * (r + 2.2));
    const inArchI = j >= r || (cx * cx + cy * cy <= (r + 0.3) * (r + 0.3));
    if (!inArchO) continue;
    if (!inArchI || i < 0 || i >= w) { // Gewände
      let c = st; if (i < 0 || (j < r && cx < 0)) c = lit(st, 0.1); else c = lit(st, -0.1);
      if (j < r && Math.abs(Math.atan2(cy, cx) * 4 % 1) < 0.15) c = lit(st, -0.28);
      P.px(x + i, y + j, c); continue;
    }
    let c = wd;
    if (j < r - 1) { c = KA('#2d3238'); if ((i + j) % 6 === 0) c = KA('#5a646c'); if (i === (w >> 1)) c = lit(wd, -0.2); } // Oberlicht
    else if (j === r - 1) c = lit(wd, -0.3);
    else {
      const pi = i - 1, pj = j - r - 1;
      const pw = (w - 3) >> 1, inPanel = (pi >= 0 && pi < pw) || (pi > pw && pi <= pw * 2);
      c = (i === (w >> 1)) ? lit(wd, -0.35) : wd;
      if (inPanel && pj > 0 && ((pj > 1 && pj < 9) || (pj > 11 && pj < h - r - 4))) c = lit(wd, (pj === 2 || pj === 12) ? -0.2 : 0.06);
      if (hash2(i, j, 5) < 0.12) c = lit(c, -0.06);
    }
    P.px(x + i, y + j, c);
  }
  P.px(x + (w >> 1) - 2, y + r + 9, KA('#d9b24a')); P.px(x + (w >> 1) + 1, y + r + 9, KA('#d9b24a'));
  // Stufe
  const sc = KA('#c2b69d'); P.rect(x - 3, y + h, w + 6, 1, lit(sc, 0.15)); P.rect(x - 3, y + h + 1, w + 6, 1, lit(sc, -0.2));
}
function plaque(P, x, y, text, o = {}) { // Azulejo-Schild
  const w = textW(text) + 6, h = 11, bl = KA('#2f5f98'), wh = KA('#f1ece0');
  P.rect(x - 1, y - 1, w + 2, h + 2, lit(bl, -0.35)); P.rect(x, y, w, h, wh); P.rect(x + 1, y + 1, w - 2, 1, bl); P.rect(x + 1, y + h - 2, w - 2, 1, bl); P.rect(x + 1, y + 1, 1, h - 2, bl); P.rect(x + w - 2, y + 1, 1, h - 2, bl);
  for (let i = 0; i < w; i += 6) P.px(x + i, y + (i % 12 ? 1 : h - 2), KA('#e3b13c'));
  return { x: x + 3, y: y + 3, col: cHex(bl), text };
}
function wallLamp(P, L, x, y) {
  const ic = ironC(), gl = KA('#e9dcb0');
  P.rect(x, y + 3, 4, 1, ic); P.px(x + 4, y + 2, ic);
  P.rect(x + 3, y - 1, 5, 1, ic); P.rect(x + 4, y - 2, 3, 1, ic);
  P.rect(x + 3, y, 5, 6, ic); P.rect(x + 4, y + 1, 3, 4, gl); P.rect(x + 4, y + 6, 3, 1, ic);
  if (L) L.rect(x + 4, y + 1, 3, 4, KA('#fff2c0'));
  return { x: x + 5.5, y: y + 3 };
}
function climber(P, x, yb, top, flower, seed) { // Bougainvillea an der Wand
  const r = rng(seed), lf = KA('#466f30'), lfd = KA('#33521f'), lfl = KA('#5f8a3c'), fl = KA(flower), fll = lit(KA(flower), 0.25), fld = lit(KA(flower), -0.25);
  const st = KA('#6b4a32');
  for (let y = yb; y > top + 6; y--) { const sx = x + Math.round(Math.sin(y * 0.25) * 1.2); P.px(sx, y, st); if (y % 5 === 0) P.px(sx + 1, y, lfd); }
  const blobs = [];
  for (let i = 0; i < 26; i++) blobs.push([x + (r() - 0.35) * 26, top + r() * 26, 2 + r() * 2.6]);
  for (let i = 0; i < 7; i++) blobs.push([x + (r() - 0.5) * 6, top + 22 + r() * (yb - top - 26), 1.6 + r() * 1.5]);
  blobs.sort((a, b) => a[1] - b[1]);
  for (const [bx, by, br] of blobs) for (let j = -3; j <= 3; j++) for (let i = -4; i <= 4; i++) {
    if (i * i + j * j > br * br + hash2(i + bx | 0, j + by | 0, 3) * 2) continue;
    const l = -(i * 0.6 + j * 0.8) / br, h = hash2(bx + i | 0, by + j | 0, seed);
    let c = h < 0.45 ? (l > 0.3 ? fll : l < -0.3 ? fld : fl) : (l > 0.3 ? lfl : l < -0.2 ? lfd : lf);
    P.px(bx + i, by + j, c);
  }
}
// ---------- Markise ----------
function awning(P, x, y, w, h, hexA, hexB, L) {
  if (L) for (let j = 0; j < h + 4; j++) for (let i = 0; i < w; i++) L.clear(x + i, y + j);
  const A = KA(hexA), B = KA(hexB);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const stripe = Math.floor(i / 4) & 1; let c = stripe ? A : B;
    c = lit(c, -0.22 + (j / h) * 0.3);
    if (j === 0) c = lit(c, -0.35);
    P.px(x + i, y + j, c);
  }
  // Volant mit Bögen
  for (let i = 0; i < w; i++) {
    const stripe = Math.floor(i / 4) & 1, c0 = stripe ? A : B, li = i % 4;
    P.px(x + i, y + h, lit(c0, 0.18)); P.px(x + i, y + h + 1, c0); P.px(x + i, y + h + 2, lit(c0, -0.08));
    if (li === 1 || li === 2) P.px(x + i, y + h + 3, lit(c0, -0.14));
  }
  P.rect(x, y + h, w, 1, lit(B, 0.25));
}
// =====================================================================
// Die vier Häuser der Probeszene
// =====================================================================
function buildHouses() {
  const P = painter(PW, BASE + 6), L = painter(PW, BASE + 6), signs = [], lamps = [], chimneys = [];
  // ---- Haus 1: dreistöckig, ocker, grüne Läden ----
  roof(P, 0, 128, 7, 30, '#b65a38', 11, 0);
  facade(P, 0, 128, 33, '#d8a964', 21, 0);
  chimneys.push(chimney(P, 92, 10, 22, '#d8a964'));
  band(P, 0, 128, 64, '#d8a964'); band(P, 0, 128, 96, '#d8a964');
  for (const wx of [14, 57, 100]) balconyWin(P, L, wx, 40, 13, 19, { shut: '#4d6b45', sill: true, unlit: wx === 57 });
  for (const wx of [14, 57, 100]) balconyWin(P, L, wx, 70, 13, 22, { shut: '#4d6b45', balcony: true, flowers: wx === 57 ? '#e8e0d0' : '#c8352c', unlit: wx === 100 });
  plinth(P, 0, 128, 9, '#8f6d4f', 5);
  archDoor(P, 20, 102, 15, 24, '#5b3a26');
  rejaWin(P, L, 56, 104, 14, 14, { unlit: true }); rejaWin(P, L, 99, 104, 14, 14);
  lamps.push(wallLamp(P, L, 38, 100));
  signs.push(plaque(P, 76, 84, 'C/ DEL SOL'));
  // ---- Haus 2: Café ----
  roof(P, 128, 288, 22, 56, '#b0563a', 12, 0);
  facade(P, 128, 288, 59, '#e8dbc0', 22, 0, { patch: 0.8 });
  chimneys.push(chimney(P, 152, 26, 20, '#e8dbc0'));
  for (const wx of [150, 202, 254]) balconyWin(P, L, wx, 66, 13, 20, { shut: '#5e4632', balcony: true, flowers: '#c8352c', unlit: wx === 150 });
  band(P, 128, 288, 92, '#e8dbc0');
  // Ladenfront
  const fr = KA('#2f4a3b'), frl = lit(fr, 0.18), frd = lit(fr, -0.3);
  P.rect(136, 96, 144, 30, fr); P.rect(136, 96, 144, 1, frl); P.rect(136, 96, 1, 30, frl); P.rect(279, 96, 1, 30, frd);
  // Schild
  P.rect(160, 97, 96, 9, lit(fr, -0.12)); P.rect(160, 97, 96, 1, frd); P.rect(160, 105, 96, 1, frl);
  signs.push({ x: 208 - (textW('CAFÉ EL RINCÓN') >> 1), y: 99, col: '#e9c877', text: 'CAFÉ EL RINCÓN' });
  for (const [gx, gw] of [[140, 50], [226, 50]]) {
    glass(P, L, gx, 108, gw, 13, { dark: '#3a2a22', dark2: '#57402f' });
    for (let i = gx + 12; i < gx + gw - 4; i += 12) bar(P, L, i, 108, 1, 13, fr);
    P.rect(gx, 121, gw, 4, lit(fr, -0.05)); P.rect(gx + 2, 122, gw - 4, 2, lit(fr, 0.1));
    // Hängelampen im Inneren
    for (let i = gx + 6; i < gx + gw - 3; i += 12) { P.px(i, 109, KA('#2a1d18')); P.px(i, 110, KA('#e6c27a')); L.px(i, 110, KA('#fff4c8')); L.px(i - 1, 110, KA('#ffe29a')); L.px(i + 1, 110, KA('#ffe29a')); }
    // Flaschenregal
    for (let i = gx + 3; i < gx + gw - 3; i += 2) P.px(i, 116, ['#6b8a4a', '#8a3a2a', '#c9a24a', '#40506a'].map(KA)[i % 4]);
  }
  // Tür (doppelt, verglast)
  P.rect(194, 106, 28, 20, frd);
  glass(P, L, 197, 108, 10, 16, { dark: '#3a2a22', dark2: '#57402f' }); glass(P, L, 209, 108, 10, 16, { dark: '#3a2a22', dark2: '#57402f' });
  P.px(206, 117, KA('#d9b24a')); P.px(209, 117, KA('#d9b24a'));
  awning(P, 138, 106, 52, 7, '#3e5e4a', '#e7dcc3', L); awning(P, 226, 106, 52, 7, '#3e5e4a', '#e7dcc3', L);
  plinth(P, 128, 288, 3, '#2f4a3b', 6);
  lamps.push({ x: 186, y: 97, gooseneck: true }, { x: 230, y: 97, gooseneck: true });
  for (const lx of [186, 230]) { const ic = ironC(); P.rect(lx - 1, 92, 1, 4, ic); P.rect(lx - 1, 92, 4, 1, ic); P.rect(lx + 2, 92, 3, 2, ic); L.px(lx + 3, 94, KA('#fff2c0')); }
  climber(P, 284, 124, 60, '#a8327a', 7);
  // ---- Haus 3: schmal, rosé, Dachterrasse ----
  azotea(P, L, 288, 384, 52);
  facade(P, 288, 384, 56, '#cf8f73', 23, 0);
  balconyWin(P, L, 302, 64, 12, 22, { shut: '#3e6178', balcony: true, flowers: '#d8608a', pots: [298, 316] });
  balconyWin(P, L, 348, 66, 12, 18, { shut: '#3e6178', sill: true, unlit: true });
  band(P, 288, 384, 94, '#cf8f73');
  plinth(P, 288, 384, 9, '#7d5a4a', 7);
  archDoor(P, 300, 102, 14, 24, '#3f6352');
  azulejoPanel(P, 322, 104, 14, 14);
  rejaWin(P, L, 346, 104, 14, 13, { curtain: '#d9c9a8' });
  lamps.push(wallLamp(P, L, 337, 99));
  // ---- Haus 4: Frutería ----
  roof(P, 384, 480, 30, 62, '#a9533a', 14, 0);
  facade(P, 384, 480, 65, '#ece5d8', 24, 0, { patch: 0.78 });
  chimneys.push(chimney(P, 452, 34, 18, '#ece5d8'));
  for (const wx of [398, 444]) balconyWin(P, L, wx, 70, 13, 17, { shut: '#6b4a32', sill: true, unlit: wx === 398 });
  band(P, 384, 480, 92, '#ece5d8');
  // Ladenöffnung
  P.rect(392, 102, 80, 24, KA('#2a201c'));
  for (let y = 102; y < 126; y++) for (let x = 392; x < 472; x++) { const v = (y - 102) / 24; P.px(x, y, mixC(KA('#2a201c'), KA('#4a382c'), v)); L.px(x, y, mixC(KA('#ffd38a'), KA('#e7a457'), v), 0.92); }
  for (let x = 396; x < 468; x += 10) { // Kisten im Laden
    const fc = ['#e98a2a', '#e9c43a', '#b8382a', '#6f9a3a'].map(KA)[(x / 10) % 4 | 0];
    P.rect(x, 116, 8, 6, KA('#8a6440')); P.rect(x, 116, 8, 1, KA('#a8804f')); for (let i = 0; i < 4; i++) P.px(x + 1 + i * 2, 115, fc);
    for (let i = 0; i < 8; i++) for (let j = 115; j < 122; j++) { const pc = P.get(x + i, j); if (pc) L.px(x + i, j, lit(pc, 0.25)); }
  }
  const wd = KA('#6b4a32'); P.rect(390, 100, 84, 2, wd); P.rect(390, 100, 2, 26, wd); P.rect(472, 100, 2, 26, wd);
  awning(P, 388, 99, 88, 8, '#a8492f', '#eadfc6', L);
  plinth(P, 384, 480, 3, '#6b4a32', 8);
  signs.push({ x: 432 - (textW('FRUTERÍA') >> 1), y: 92 - 7, col: '#7a3a24', text: 'FRUTERÍA', paint: true });
  const c = P.done();
  const g = c.getContext('2d');
  for (const s of signs) pixText(g, s.text, s.x, s.y, s.col);
  return { day: c, light: L.done(), lamps, chimneys };
}
function chimney(P, x, y, h, hex) {
  const b = KA(hex);
  for (let j = 0; j < h; j++) for (let i = 0; i < 9; i++) { let c = lit(b, i < 2 ? 0.08 : i > 6 ? -0.25 : -0.04); if (hash2(x + i, y + j, 3) < 0.05) c = lit(c, -0.08); P.px(x + i, y + j, c); }
  P.rect(x - 1, y - 3, 11, 3, KA('#9c4f33')); P.rect(x - 1, y - 3, 11, 1, KA('#c26a44')); P.rect(x + 2, y - 2, 5, 1, KA('#2a1d1a'));
  for (let j = 0; j < h; j++) for (let i = 0; i < 3; i++) P.tone(x + 9 + i, y + j + 1 + i, -0.22);
  return { x: x + 4.5, y: y - 3 };
}
function azulejoPanel(P, x, y, w, h) {
  const bl = KA('#2f5f98'), wh = KA('#eef0ea'), ye = KA('#e3b13c');
  P.rect(x - 1, y - 1, w + 2, h + 2, lit(bl, -0.3));
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const ti = i % 7, tj = j % 7, dx = Math.abs(ti - 3), dy = Math.abs(tj - 3);
    let c = wh; if (ti === 0 || tj === 0) c = lit(wh, -0.12); else if (dx + dy === 2) c = bl; else if (dx === 0 && dy === 0) c = ye; else if (dx === 2 && dy === 2) c = bl;
    P.px(x + i, y + j, c);
  }
}
// Dachterrasse mit Brüstung und Wäscheleine
function azotea(P, L, x0, x1, top) {
  const fl = KA('#a9705a'), gr = KA('#b98d74'), wall = KA('#e8ddc8');
  for (let y = 0; y < top; y++) for (let x = x0; x < x1; x++) {
    let c;
    if (y < 8) { c = lit(wall, y < 2 ? 0.12 : y > 5 ? -0.3 : -0.08); }
    else {
      const tx = (x - x0) % 9, ty = (y - 8) % 7;
      c = (tx === 0 || ty === 0) ? gr : lit(fl, (hash2(Math.floor((x - x0) / 9), Math.floor((y - 8) / 7), 5) - 0.5) * 0.18);
      if (y < 12) c = lit(c, -0.25 + (y - 8) * 0.05);
      if (hash2(x, y, 9) < 0.02 * (1 + GRIT())) c = lit(c, -0.15);
    }
    if (x === x0 || x === x1 - 1) c = lit(c, -0.35);
    P.px(x, y, c);
  }
  // Treppenhäuschen
  const sh = KA('#ece3d2');
  for (let y = 4; y < 34; y++) for (let x = x1 - 30; x < x1 - 4; x++) P.px(x, y, lit(sh, y < 10 ? 0.1 : (x > x1 - 8 ? -0.25 : -0.02)));
  P.rect(x1 - 31, 2, 28, 3, KA('#b65a38')); P.rect(x1 - 31, 2, 28, 1, KA('#cf7448'));
  P.rect(x1 - 22, 18, 9, 16, KA('#6b4a32')); P.rect(x1 - 22, 18, 9, 1, KA('#4a3222'));
  for (let i = 0; i < 4; i++) P.toneRect(x1 - 4 + i, 6 + i, 1, 28, -0.2);
  // Brüstung
  for (let y = top - 6; y < top; y++) for (let x = x0; x < x1; x++) P.px(x, y, lit(wall, y === top - 6 ? 0.2 : y === top - 5 ? 0.05 : y === top - 1 ? -0.3 : -0.1));
  // Wäscheleine
  const ic = ironC(); P.rect(x0 + 8, 12, 1, 26, ic); P.rect(x1 - 38, 12, 1, 26, ic);
  for (let x = x0 + 9; x < x1 - 38; x++) P.px(x, 14 + Math.round(Math.sin((x - x0 - 9) / (x1 - x0 - 47) * Math.PI) * 2), KA('#cfc6b4'));
  const cl = [['#e8e4da', 6, 8], ['#6a8fb0', 7, 10], ['#c45a4a', 5, 7], ['#e8d37a', 6, 9]];
  let cx = x0 + 13;
  for (const [col, w, h] of cl) { const c = KA(col); const yy = 15 + Math.round(Math.sin((cx - x0 - 9) / (x1 - x0 - 47) * Math.PI) * 2); P.rect(cx, yy, w, h, c); P.rect(cx, yy, w, 1, lit(c, 0.2)); P.rect(cx + w - 1, yy, 1, h, lit(c, -0.2)); P.toneRect(cx + 1, yy + h, w, 2, -0.25); cx += w + 3; }
  // Topfpflanzen auf der Brüstung
  flowerPot(P, x0 + 4, top - 6, '#c8352c'); flowerPot(P, x0 + 26, top - 6, '#e8e0d0');
}
