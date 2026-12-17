'use strict';
// =====================================================================
// Gebäude in 3/4-Ansicht: Mönch-und-Nonne-Dach, Putzfassade, Balkone,
// Rejas, Rundbogentüren, Markisen. Jede Fassade hat eine Lichtebene (L)
// für die beleuchteten Fenster am Abend.
// =====================================================================
let BASE = 128; // Unterkante der aktuell gezeichneten Fassade

function roofCols(hex) { const b = KA(hex); return { dd: lit(b, -0.42), d: lit(b, -0.2), m: b, l: lit(b, 0.12), hl: lit(b, 0.26) }; }
const vcol = (R, v) => v <= -2.5 ? R.dd : v <= -1 ? R.d : v < 0.5 ? R.m : v < 1.5 ? R.l : R.hl;
function roof(P, x0, x1, ridge, eave, hex, seed, gx = 0) {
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
    if (fbm(X, y, 10, seed + 4) > 0.68) col = lit(col, -0.05 - 0.06 * grit);
    if (hash2(X, y, seed + 2) < 0.025 * grit - 0.008 && lx > 0 && lx < 5) col = lichen;
    if (eave - y < 9 && hash2(X, y, seed + 3) < 0.06 * grit * (1 - (eave - y) / 9)) col = moss;
    return col;
  };
  for (let y = 0; y < eave + 3; y++) for (let x = x0; x < x1; x++) {
    let col;
    if (y < ridge - 2) col = tileCol(x, y, 0, 4, -1.6);
    else if (y < ridge + 2) {
      const r = y - (ridge - 2), X = x + gx, sl = ((X % 11) + 11) % 11;
      col = vcol(R, [0, 1.6, 0.4, -1.4][r] + (sl === 0 ? -1.5 : sl === 1 ? 0.5 : 0));
      if (sl === 0 && r === 3 && hash2(X, 1, seed) < 0.6) col = KA('#d8cdb6');
    } else if (y < eave) col = tileCol(x, y, ridge + 2, 6, 0);
    else {
      const X = x + gx, lx = ((X % 6) + 6) % 6, r = y - eave;
      if (lx >= 1 && lx <= 4) col = r === 0 ? R.l : r === 1 ? ((lx === 2 || lx === 3) ? lit(R.dd, -0.3) : R.d) : R.d;
      else col = r === 0 ? R.d : R.dd;
    }
    if (x === x0 || x === x1 - 1) col = lit(col, -0.35);
    P.px(x, y, col);
  }
}
function wallPix(x, y, gx, col, seed, top) {
  const grit = GRIT(); let c = lit(col, (fbm(x + gx, y, 13, seed) - 0.5) * 0.12);
  if (vnoise(x + gx, y / 7, 2.2, seed + 3) > 0.8 - 0.07 * grit && y > top + 4) c = lit(c, -0.04 - 0.05 * grit);
  const db = BASE - y; if (db < 18) c = lit(c, -(18 - db) / 18 * (0.06 + 0.12 * grit));
  if (hash2(x + gx, y, seed + 9) < 0.03) c = lit(c, hash2(x, y, 3) < 0.5 ? -0.05 : 0.04);
  return c;
}
function facade(P, x0, x1, top, hex, seed, gx = 0, opts = {}) {
  const base = KA(hex), grit = GRIT(), brick = KA('#a65a3c'), mortar = KA('#cbbba1');
  const patch = (x, y) => y > top + 14 && y < BASE - 12 && fbm(x + gx, y * 1.3, 15, seed + 5) > (opts.patch || 0.75) - 0.04 * grit;
  for (let y = top; y < BASE; y++) for (let x = x0; x < x1; x++) {
    let c = wallPix(x, y, gx, base, seed, top);
    if (!opts.noPatch && patch(x, y)) {
      const row = Math.floor(y / 3), bx = (x + gx + (row & 1) * 3) % 6;
      c = (y % 3 === 0 || bx === 0) ? mortar : lit(brick, (hash2(Math.floor((x + gx + (row & 1) * 3) / 6), row, 4) - 0.5) * 0.18);
      if (!patch(x - 1, y) || !patch(x, y - 1)) c = lit(c, -0.3);
    } else if (!opts.noPatch && (patch(x + 1, y) || patch(x, y + 1))) c = lit(c, 0.12);
    P.px(x, y, c);
  }
  for (let y = top; y < BASE; y++) { P.tone(x0, y, -0.32); P.tone(x0 + 1, y, 0.08); P.tone(x0 + 2, y, 0.05); P.tone(x1 - 1, y, -0.3); P.tone(x1 - 2, y, -0.1); }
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
function glass(P, L, x, y, w, h, o = {}) {
  const g1 = KA(o.dark || '#2b333d'), g2 = KA(o.dark2 || '#46525c'), refl = KA('#9aa8b0'), lampA = KA(o.lampA || '#ffd98a'), lampB = KA(o.lampB || '#f0a050');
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
function shutter(P, x, y, w, h, hex) {
  const b = KA(hex);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P.px(x + i, y + j, (i === 0 || i === w - 1 || j === 0 || j === h - 1) ? lit(b, 0.12) : ((j & 1) ? lit(b, -0.22) : b));
}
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
    if (o.flowers) for (const fx of o.pots || [bx + 2, bx + bw - 7]) flowerPot(P, fx, sy - 1, o.flowers, true, L);
  }
  if (o.sill) { const st = KA('#cfc3ab'); P.rect(x - 2, y + h, w + 4, 1, lit(st, 0.12)); P.rect(x - 2, y + h + 1, w + 4, 1, lit(st, -0.25)); P.toneRect(x - 1, y + h + 2, w + 2, 2, -0.15); }
}
function flowerPot(P, x, yb, hex, trailing, L) {
  const pot = KA('#b8623c'), fl = KA(hex), lf = KA('#4f7a34'), lfd = KA('#3a5c28');
  const put = (px, py, c) => { P.px(px, py, c); if (L) L.clear(px, py); };
  for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) put(x + i, yb - 3 + j, j === 0 ? lit(pot, 0.2) : (i === 4 ? lit(pot, -0.25) : pot));
  for (const [i, j] of [[0, -4], [1, -5], [2, -4], [3, -5], [4, -4], [-1, -4], [5, -3], [1, -6], [3, -6]]) put(x + i, yb + j, (i + j) & 1 ? lf : lfd);
  for (const [i, j] of [[0, -6], [2, -7], [4, -6], [1, -5], [3, -5], [5, -5], [-1, -5]]) put(x + i, yb + j, fl);
  put(x + 2, yb - 8, lit(fl, 0.3)); put(x, yb - 7, lit(fl, 0.25));
  if (trailing) for (let k = 0; k < 4; k++) { put(x - 1 + (k & 1) * 6, yb + k, k & 1 ? lf : lfd); if (k === 2) put(x - 1, yb + k, fl); }
}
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
function archDoor(P, x, y, w, h, hex, o = {}) {
  const st = KA(o.stone || '#d4c6aa'), wd = KA(hex), r = w >> 1;
  for (let j = -3; j < h; j++) for (let i = -2; i < w + 2; i++) {
    const cx = i - (w - 1) / 2, cy = j - r;
    const inArchO = j >= r || (cx * cx + cy * cy <= (r + 2.2) * (r + 2.2));
    const inArchI = j >= r || (cx * cx + cy * cy <= (r + 0.3) * (r + 0.3));
    if (!inArchO) continue;
    if (!inArchI || i < 0 || i >= w) {
      let c = st; if (i < 0 || (j < r && cx < 0)) c = lit(st, 0.1); else c = lit(st, -0.1);
      if (j < r && Math.abs(Math.atan2(cy, cx) * 4 % 1) < 0.15) c = lit(st, -0.28);
      P.px(x + i, y + j, c); continue;
    }
    let c = wd;
    if (j < r - 1) { c = KA('#2d3238'); if ((i + j) % 6 === 0) c = KA('#5a646c'); if (i === (w >> 1)) c = lit(wd, -0.2); }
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
  const sc = KA('#c2b69d'); P.rect(x - 3, y + h, w + 6, 1, lit(sc, 0.15)); P.rect(x - 3, y + h + 1, w + 6, 1, lit(sc, -0.2));
}
function plaque(P, x, y, text) {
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
  return { x: x + 5.5, y: y + 3, r: 30 };
}
function climber(P, x, yb, top, flower, seed) {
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
    P.px(bx + i, by + j, h < 0.45 ? (l > 0.3 ? fll : l < -0.3 ? fld : fl) : (l > 0.3 ? lfl : l < -0.2 ? lfd : lf));
  }
}
function awning(P, x, y, w, h, hexA, hexB, L) {
  if (L) for (let j = 0; j < h + 4; j++) for (let i = 0; i < w; i++) L.clear(x + i, y + j);
  const A = KA(hexA), B = KA(hexB);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    let c = (Math.floor(i / 4) & 1) ? A : B;
    c = lit(c, -0.22 + (j / h) * 0.3);
    if (j === 0) c = lit(c, -0.35);
    P.px(x + i, y + j, c);
  }
  for (let i = 0; i < w; i++) {
    const c0 = (Math.floor(i / 4) & 1) ? A : B, li = i % 4;
    P.px(x + i, y + h, lit(c0, 0.18)); P.px(x + i, y + h + 1, c0); P.px(x + i, y + h + 2, lit(c0, -0.08));
    if (li === 1 || li === 2) P.px(x + i, y + h + 3, lit(c0, -0.14));
  }
  P.rect(x, y + h, w, 1, lit(B, 0.25));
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
function azotea(P, L, x0, x1, top) {
  const fl = KA('#a9705a'), gr = KA('#b98d74'), wall = KA('#e8ddc8');
  for (let y = 0; y < top; y++) for (let x = x0; x < x1; x++) {
    let c;
    if (y < 8) c = lit(wall, y < 2 ? 0.12 : y > 5 ? -0.3 : -0.08);
    else {
      const tx = (x - x0) % 9, ty = (y - 8) % 7;
      c = (tx === 0 || ty === 0) ? gr : lit(fl, (hash2(Math.floor((x - x0) / 9), Math.floor((y - 8) / 7), 5) - 0.5) * 0.18);
      if (y < 12) c = lit(c, -0.25 + (y - 8) * 0.05);
      if (hash2(x, y, 9) < 0.02 * (1 + GRIT())) c = lit(c, -0.15);
    }
    if (x === x0 || x === x1 - 1) c = lit(c, -0.35);
    P.px(x, y, c);
  }
  const sh = KA('#ece3d2');
  for (let y = 4; y < 34; y++) for (let x = x1 - 30; x < x1 - 4; x++) P.px(x, y, lit(sh, y < 10 ? 0.1 : (x > x1 - 8 ? -0.25 : -0.02)));
  P.rect(x1 - 31, 2, 28, 3, KA('#b65a38')); P.rect(x1 - 31, 2, 28, 1, KA('#cf7448'));
  P.rect(x1 - 22, 18, 9, 16, KA('#6b4a32')); P.rect(x1 - 22, 18, 9, 1, KA('#4a3222'));
  for (let i = 0; i < 4; i++) P.toneRect(x1 - 4 + i, 6 + i, 1, 28, -0.2);
  for (let y = top - 6; y < top; y++) for (let x = x0; x < x1; x++) P.px(x, y, lit(wall, y === top - 6 ? 0.2 : y === top - 5 ? 0.05 : y === top - 1 ? -0.3 : -0.1));
  const ic = ironC(); P.rect(x0 + 8, 12, 1, 26, ic); P.rect(x1 - 38, 12, 1, 26, ic);
  const span = Math.max(8, x1 - x0 - 47);
  for (let x = x0 + 9; x < x1 - 38; x++) P.px(x, 14 + Math.round(Math.sin((x - x0 - 9) / span * Math.PI) * 2), KA('#cfc6b4'));
  let cx = x0 + 13;
  for (const [col, w, h] of [['#e8e4da', 6, 8], ['#6a8fb0', 7, 10], ['#c45a4a', 5, 7], ['#e8d37a', 6, 9]]) {
    if (cx + w > x1 - 40) break;
    const c = KA(col), yy = 15 + Math.round(Math.sin((cx - x0 - 9) / span * Math.PI) * 2);
    P.rect(cx, yy, w, h, c); P.rect(cx, yy, w, 1, lit(c, 0.2)); P.rect(cx + w - 1, yy, 1, h, lit(c, -0.2)); P.toneRect(cx + 1, yy + h, w, 2, -0.25); cx += w + 3;
  }
  flowerPot(P, x0 + 4, top - 6, '#c8352c'); flowerPot(P, x0 + 26, top - 6, '#e8e0d0');
}
function paintSigns(c, signs) { const g = c.getContext('2d'); for (const s of signs) pixText(g, s.text, s.x, s.y, s.col); }

// =====================================================================
// Gebäudetypen
// =====================================================================
const HOUSE_PALS = [
  { wall: '#d8a964', shut: '#4d6b45', roof: '#b65a38', plinth: '#8f6d4f', door: '#5b3a26' },
  { wall: '#e8dbc0', shut: '#5e4632', roof: '#b0563a', plinth: '#7d6a58', door: '#4a3222' },
  { wall: '#cf8f73', shut: '#3e6178', roof: '#a9533a', plinth: '#7d5a4a', door: '#3f6352' },
  { wall: '#ece5d8', shut: '#6b4a32', roof: '#b25838', plinth: '#8a7a66', door: '#6b3e25' },
  { wall: '#e3c27a', shut: '#2f5f6b', roof: '#b65a38', plinth: '#8f6d4f', door: '#3a4a5a' },
  { wall: '#d9b8a0', shut: '#7a3b2e', roof: '#a9533a', plinth: '#7d5a4a', door: '#5b3a26' }
];
// Liefert { frames, lights, lamps, spills, chimneys, door }
function buildingArt(kind, wT, hT, seed = 1, o = {}) {
  const W = wT * T, H = hT * T;
  BASE = H;
  const fn = { cafe: cafeArt, library: libraryArt, cinema: cinemaArt, super: superArt, muebles: (W, H, s) => mueblesArt(W, H, s), bar: (W, H, s, o) => barArt(W, H, s, o) }[kind] || houseArt;
  return fn(W, H, seed, Object.assign({ kind }, o));
}
function houseArt(W, H, seed, o) {
  const P = painter(W, H), L = painter(W, H), r = rng(seed * 31 + 7), signs = [], lamps = [], chimneys = [];
  const pal = o.home ? { wall: '#efd49a', shut: '#3a6ea5', roof: '#b84d2b', plinth: '#8f6d4f', door: '#2f5f98' } : HOUSE_PALS[seed % HOUSE_PALS.length];
  const nUp = H >= 160 ? 3 : H >= 128 ? 2 : 1;
  let top;
  if (o.azotea) { top = H - 30 - nUp * 32 + 22; azotea(P, L, 0, W, top - 4); }
  else {
    const eave = H - 33 - nUp * 32;
    top = eave + 3;
    roof(P, 0, W, Math.round(eave * 0.24), eave, pal.roof, seed + 11);
    if (r() < 0.8) chimneys.push(chimney(P, Math.round(W * (0.2 + r() * 0.6)), Math.round(eave * 0.32), Math.round(eave * 0.62), pal.wall));
  }
  facade(P, 0, W, top, pal.wall, seed + 21, 0, { patch: 0.74 + r() * 0.06 });
  const n = Math.max(2, Math.round(W / 43)), cxs = [];
  for (let i = 0; i < n; i++) cxs.push(Math.round(W * (i + 0.5) / n));
  const di = o.doorBay != null ? Math.min(n - 1, o.doorBay) : Math.floor(r() * n);
  const dc = Math.max(0, Math.min(W / T - 1, Math.round((cxs[di] - 8) / 16)));
  cxs[di] = dc * 16 + 8;
  const gy = H - 30;
  // Obergeschosse
  const flowers = ['#c8352c', '#e8e0d0', '#d8608a', '#f2c94c'];
  for (let k = 0; k < nUp; k++) {
    const fy = gy - (nUp - k) * 31 + 4;
    if (o.azotea && k === 0 && fy < top + 4) continue;
    for (let i = 0; i < n; i++) {
      const bal = (k === nUp - 1) ? r() < 0.8 : r() < 0.45;
      balconyWin(P, L, cxs[i] - 6, fy, 13, bal ? 21 : 19, { shut: pal.shut, balcony: bal, sill: !bal, flowers: bal && r() < 0.7 ? flowers[Math.floor(r() * 4)] : null, unlit: r() < 0.38 });
    }
    band(P, 0, W, gy - (nUp - k - 1) * 31 - 2, pal.wall);
  }
  plinth(P, 0, W, 9, pal.plinth, seed + 5);
  // Erdgeschoss
  for (let i = 0; i < n; i++) {
    if (i === di) { archDoor(P, cxs[i] - 7, H - 26, 15, 24, pal.door); continue; }
    rejaWin(P, L, cxs[i] - 7, H - 24, 14, 14, { unlit: r() < 0.4 });
  }
  if (o.home) {
    const px = cxs[di] - 4; P.rect(px, H - 34, 9, 6, KA('#f4f4ef')); P.rect(px, H - 34, 9, 1, KA('#2f5f98')); P.rect(px, H - 29, 9, 1, KA('#2f5f98'));
    signs.push({ x: px + 3, y: H - 33, col: '#1f4f88', text: '7' });
  }
  const lampSide = cxs[di] + 10 + 9 < W ? cxs[di] + 10 : cxs[di] - 18;
  if (o.lamp !== false) lamps.push(wallLamp(P, L, lampSide, H - 30));
  if (o.plaque) {
    const w = textW(o.plaque) + 6;
    // freie Wandfläche zwischen zwei Fensterachsen im 1. Obergeschoss suchen
    for (let i = 0; i < n - 1; i++) { const gap = cxs[i + 1] - cxs[i] - 26; if (gap >= w + 2) { signs.push(plaque(P, Math.round((cxs[i] + cxs[i + 1]) / 2 - w / 2), gy - 16, o.plaque)); break; } }
  }
  if (o.panel) azulejoPanel(P, Math.round((cxs[0] + cxs[1]) / 2) - 7, H - 25, 14, 14);
  if (o.climber) climber(P, o.climber === 'l' ? 4 : W - 5, H - 4, top + 27, '#a8327a', seed + 7);
  const c = P.done(); paintSigns(c, signs);
  return { frames: [c], lights: [L.done()], lamps, spills: [], chimneys, door: [dc] };
}
function cafeArt(W, H, seed) {
  const gx = 128, P = painter(W, H), L = painter(W, H), signs = [], lamps = [], chimneys = [];
  const X = x => x - gx; // Koordinaten der Stilprobe → lokal
  const dy = H - 128, Y = y => y + dy;
  roof(P, 0, W, Y(22), Y(56), '#b0563a', 12, gx);
  facade(P, 0, W, Y(59), '#e8dbc0', 22, gx, { patch: 0.8 });
  chimneys.push(chimney(P, X(152), Y(26), 20, '#e8dbc0'));
  for (const wx of [150, 202, 254]) balconyWin(P, L, X(wx), Y(66), 13, 20, { shut: '#5e4632', balcony: true, flowers: '#c8352c', unlit: wx === 150 });
  band(P, 0, W, Y(92), '#e8dbc0');
  const fr = KA('#2f4a3b'), frl = lit(fr, 0.18), frd = lit(fr, -0.3);
  P.rect(X(136), Y(96), 144, 30, fr); P.rect(X(136), Y(96), 144, 1, frl); P.rect(X(136), Y(96), 1, 30, frl); P.rect(X(279), Y(96), 1, 30, frd);
  P.rect(X(160), Y(97), 96, 9, lit(fr, -0.12)); P.rect(X(160), Y(97), 96, 1, frd); P.rect(X(160), Y(105), 96, 1, frl);
  signs.push({ x: X(208) - (textW('CAFÉ EL RINCÓN') >> 1), y: Y(99), col: '#e9c877', text: 'CAFÉ EL RINCÓN' });
  for (const [gxx, gw] of [[140, 50], [226, 50]]) {
    const gX = X(gxx);
    glass(P, L, gX, Y(108), gw, 13, { dark: '#3a2a22', dark2: '#57402f' });
    for (let i = gX + 12; i < gX + gw - 4; i += 12) bar(P, L, i, Y(108), 1, 13, fr);
    P.rect(gX, Y(121), gw, 4, lit(fr, -0.05)); P.rect(gX + 2, Y(122), gw - 4, 2, lit(fr, 0.1));
    for (let i = gX + 6; i < gX + gw - 3; i += 12) { P.px(i, Y(109), KA('#2a1d18')); P.px(i, Y(110), KA('#e6c27a')); L.px(i, Y(110), KA('#fff4c8')); L.px(i - 1, Y(110), KA('#ffe29a')); L.px(i + 1, Y(110), KA('#ffe29a')); }
    for (let i = gX + 3; i < gX + gw - 3; i += 2) P.px(i, Y(116), ['#6b8a4a', '#8a3a2a', '#c9a24a', '#40506a'].map(KA)[i % 4]);
  }
  P.rect(X(194), Y(106), 28, 20, frd);
  glass(P, L, X(197), Y(108), 10, 16, { dark: '#3a2a22', dark2: '#57402f' }); glass(P, L, X(209), Y(108), 10, 16, { dark: '#3a2a22', dark2: '#57402f' });
  P.px(X(206), Y(117), KA('#d9b24a')); P.px(X(209), Y(117), KA('#d9b24a'));
  awning(P, X(138), Y(106), 52, 7, '#3e5e4a', '#e7dcc3', L); awning(P, X(226), Y(106), 52, 7, '#3e5e4a', '#e7dcc3', L);
  plinth(P, 0, W, 3, '#2f4a3b', 6);
  lamps.push({ x: X(186) + 3, y: Y(95), r: 22 }, { x: X(230) + 3, y: Y(95), r: 22 });
  for (const lx of [X(186), X(230)]) { const ic = ironC(); P.rect(lx - 1, Y(92), 1, 4, ic); P.rect(lx - 1, Y(92), 4, 1, ic); P.rect(lx + 2, Y(92), 3, 2, ic); L.px(lx + 3, Y(94), KA('#fff2c0')); }
  climber(P, W - 4, H - 4, Y(60), '#a8327a', 7);
  const c = P.done(); paintSigns(c, signs);
  return { frames: [c], lights: [L.done()], lamps, spills: [[X(140), 50], [X(197), 22], [X(226), 50]], chimneys, door: [4, 5] };
}
function libraryArt(W, H, seed) {
  const P = painter(W, H), L = painter(W, H), signs = [], lamps = [];
  const stone = '#dcc7a0', st = KA(stone), stl = lit(st, 0.16), std = lit(st, -0.2), stdd = lit(st, -0.38);
  roof(P, 0, W, 7, 26, '#9a5238', 31);
  // Fassade: Naturstein mit Quaderfugen im Erdgeschoss
  facade(P, 0, W, 29, stone, 33, 0, { noPatch: true });
  const gy = H - 40;
  for (let y = gy; y < H - 6; y++) for (let x = 2; x < W - 2; x++) {
    const row = Math.floor((y - gy) / 7), ox = (x + (row & 1) * 12) % 24;
    if ((y - gy) % 7 === 0) P.px(x, y, std); else if (ox === 0) P.px(x, y, lit(std, 0.06)); else if ((y - gy) % 7 === 1) P.tone(x, y, 0.06);
  }
  // Gesims über dem Erdgeschoss
  P.rect(0, gy - 4, W, 2, stl); P.rect(0, gy - 2, W, 2, std); P.toneRect(0, gy, W, 2, -0.15);
  // Lisenen
  const cols = [4, 44, 140, 180];
  for (const x of cols) {
    for (let y = 33; y < gy - 4; y++) { P.px(x, y, stl); P.px(x + 1, y, stl); P.px(x + 2, y, st); P.px(x + 3, y, st); P.px(x + 4, y, st); P.px(x + 5, y, std); P.px(x + 6, y, std); P.px(x + 7, y, stdd); }
    P.rect(x - 1, 33, 10, 2, stl); P.rect(x - 1, 35, 10, 1, std); P.rect(x - 1, gy - 7, 10, 2, std);
  }
  // Hohe Bogenfenster im Obergeschoss
  const archWin = (x, y, w, h, unlit) => {
    const r = w >> 1;
    for (let j = -2; j < h + 2; j++) for (let i = -2; i < w + 2; i++) { const cx = i - (w - 1) / 2, cy = j - r; if (j < r && cx * cx + cy * cy > (r + 2) * (r + 2)) continue; if (i < 0 || i >= w || j < 0 || j >= h || (j < r && cx * cx + cy * cy > (r + 0.3) * (r + 0.3))) P.px(x + i, y + j, (i < 0 || j < r - 2) ? stl : std); }
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const cx = i - (w - 1) / 2, cy = j - r; if (j < r && cx * cx + cy * cy > (r + 0.3) * (r + 0.3)) continue; P.px(x + i, y + j, mixC(KA('#2b333d'), KA('#46525c'), j / h)); if (!unlit) L.px(x + i, y + j, mixC(KA('#ffe0a0'), KA('#f0b060'), j / h)); if ((i + j) % 11 === 3) P.px(x + i, y + j, KA('#6a7a84')); }
    bar(P, L, x + (w >> 1), y + 1, 1, h - 1, KA('#ece5d6')); bar(P, L, x, y + r + 2, w, 1, KA('#ece5d6')); bar(P, L, x, y + Math.round(h * 0.68), w, 1, KA('#ece5d6'));
    P.rect(x - 3, y + h, w + 6, 2, stl); P.rect(x - 3, y + h + 2, w + 6, 1, stdd);
  };
  for (const x of [20, 62, 116, 158]) archWin(x, 44, 14, 32, x === 158);
  // Mittelachse: Balkon mit Fahnenstange und Uhr
  P.rect(84, 40, 24, 20, KA('#efe2c4')); P.rect(85, 41, 22, 18, lit(st, 0.08));
  P.ell(96, 50, 8, 8, KA('#3a2e28')); P.ell(96, 50, 7, 7, KA('#f4efe2')); P.rect(96, 45, 1, 6, KA('#2a1d1a')); P.rect(96, 50, 4, 1, KA('#2a1d1a'));
  for (let a = 0; a < 12; a++) P.px(96 + Math.round(Math.cos(a / 12 * Math.PI * 2) * 6), 50 + Math.round(Math.sin(a / 12 * Math.PI * 2) * 6), KA('#8a7a66'));
  L.ell(96, 50, 6, 6, KA('#fff1c8'));
  // Schriftband
  P.rect(60, gy - 16, 72, 10, stl); P.rect(60, gy - 16, 72, 1, lit(st, 0.25)); P.rect(60, gy - 7, 72, 1, stdd);
  signs.push({ x: 96 - (textW('BIBLIOTECA') >> 1), y: gy - 14, col: '#5b3a26', text: 'BIBLIOTECA' });
  // Erdgeschoss: Rundbogenfenster mit Gitter, große Tür
  for (const x of [18, 54, 124, 160]) rejaWin(P, L, x, gy + 12, 16, 16, { unlit: x === 18 || x === 160, curtain: '#e9dcbf' });
  const dx = 80 + 2, dW = 28;
  archDoor(P, dx, H - 34, dW, 30, '#5b3a26', { stone: '#e6d6b2' });
  // Tür offen: Blick in den Lesesaal mit Regal
  const ix = dx + 4, iw = dW - 8, iy = H - 19, ih = 15;
  for (let y = iy; y < iy + ih; y++) for (let x = ix; x < ix + iw; x++) { P.px(x, y, y >= iy + ih - 3 ? lit(KA('#b98a58'), (x & 3) ? 0 : -0.2) : mixC(KA('#8f9e7e'), KA('#b8c4a4'), (y - iy) / ih)); L.px(x, y, KA('#fff0c8'), 0.6); }
  P.rect(ix + 2, iy + 1, iw - 4, ih - 4, KA('#5a3826'));
  for (let r = 0; r < 2; r++) for (let x = ix + 3; x < ix + iw - 3; x++) if ((x + r) % 3) P.rect(x, iy + 2 + r * 5, 1, 4, KA(BOOK_COLS[(x * 5 + r * 3) % BOOK_COLS.length]));
  for (const s of [0, 1]) { const x = s ? ix + iw : dx; P.rect(x, iy - 1, 4, ih + 1, KA('#4a2e1e')); P.rect(x + (s ? 0 : 3), iy - 1, 1, ih + 1, KA('#6b4029')); P.px(x + (s ? 1 : 2), iy + 7, KA('#d9b24a')); }
  // Stufen
  for (let i = 0; i < 3; i++) { const y = H - 4 + i - 2; P.rect(dx - 8 - i * 3, y, dW + 16 + i * 6, 1, lit(KA('#cdbd9c'), 0.12 - i * 0.08)); }
  lamps.push(wallLamp(P, L, dx - 14, H - 34), wallLamp(P, L, dx + dW + 4, H - 34));
  plinth(P, 0, dx - 8, 6, '#a8946e', 9); plinth(P, dx + dW + 8, W, 6, '#a8946e', 9);
  const c = P.done(); paintSigns(c, signs);
  return { frames: [c], lights: [L.done()], lamps, spills: [[dx, dW]], chimneys: [], door: [5, 6] };
}
function cinemaArt(W, H, seed) {
  const frames = [], lights = [];
  let lamps = [];
  for (let f = 0; f < 2; f++) {
    BASE = H;
    const P = painter(W, H), L = painter(W, H), signs = [];
    const red = KA('#a83a36'), redl = lit(red, 0.18), redd = lit(red, -0.25), cream = KA('#efe2c4'), gold = KA('#d9a640'), goldl = lit(gold, 0.3);
    // Stufengiebel (Art déco) statt Dach
    const top = 18;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const stepW = y < 6 ? 40 : y < 12 ? 72 : y < top ? 104 : W;
      if (Math.abs(x - W / 2 + 0.5) > stepW / 2) continue;
      let c = lit(red, (fbm(x, y, 12, 41) - 0.5) * 0.1);
      if (x % 16 === 0 && y > top) c = redd;
      P.px(x, y, c);
    }
    for (const [y, w] of [[0, 40], [6, 72], [12, 104], [top, W]]) { P.rect(Math.round(W / 2 - w / 2), y, w, 2, cream); P.rect(Math.round(W / 2 - w / 2), y + 2, w, 1, redd); }
    // Senkrechte Leuchtschrift „CINE"
    const vx = W / 2 - 9, vy = 8;
    P.rect(vx, vy, 18, 60, KA('#2a1416')); P.rect(vx + 1, vy + 1, 16, 58, KA('#3a1d20'));
    'CINE'.split('').forEach((ch, i) => {
      const t = mkCanvas(6, 6); pixText(t.g, ch, 0, 0, '#ffd86a');
      const d = t.g.getImageData(0, 0, 6, 6).data;
      for (let yy = 0; yy < 5; yy++) for (let xx = 0; xx < 5; xx++) if (d[(yy * 6 + xx) * 4 + 3] > 100) { P.rect(vx + 4 + xx * 2, vy + 5 + i * 13 + yy * 2, 2, 2, KA('#ffd86a')); L.rect(vx + 4 + xx * 2, vy + 5 + i * 13 + yy * 2, 2, 2, KA('#fff0a0')); }
    });
    for (let y = vy + 1; y < vy + 59; y += 3) { const on = ((y / 3 | 0) + f) & 1; P.px(vx + 1, y, on ? goldl : gold); P.px(vx + 16, y, on ? gold : goldl); if (on) { L.px(vx + 1, y, KA('#fff3b0')); } else L.px(vx + 16, y, KA('#fff3b0')); }
    // Fenster im Obergeschoss
    for (const x of [10, 28, W - 41, W - 23]) { glass(P, L, x, 34, 13, 22, { unlit: x === 28, curtain: '#c84a4a' }); P.rect(x - 1, 33, 15, 1, cream); P.rect(x - 1, 56, 15, 2, cream); }
    // Vordach mit Glühbirnen
    const my = H - 46;
    P.rect(2, my, W - 4, 12, KA('#2a1416')); P.rect(2, my, W - 4, 1, goldl); P.rect(2, my + 11, W - 4, 1, gold);
    signs.push({ x: Math.round(W / 2 - textW('ESTRENOS') / 2), y: my + 4, col: '#ffe9a0', text: 'ESTRENOS' });
    for (let x = 4; x < W - 4; x += 4) { const on = ((x / 4) + f) & 1; P.px(x, my + 2, on ? KA('#fff3b0') : KA('#8a6a2a')); P.px(x, my + 9, on ? KA('#8a6a2a') : KA('#fff3b0')); if (on) L.px(x, my + 2, KA('#fff7c8')); else L.px(x, my + 9, KA('#fff7c8')); }
    for (let x = 30; x < W - 30; x++) for (let y = my + 3; y < my + 9; y++) L.px(x, y, KA('#6a3a20'), 0.6);
    for (let i = 0; i < 4; i++) P.toneRect(2, my + 12 + i, W - 4, 1, -0.3 + i * 0.07);
    // Plakate und Türen
    const poster = (x, a, b, c2) => { P.rect(x, H - 32, 18, 26, gold); P.rect(x + 2, H - 30, 14, 22, KA(a)); P.ell(x + 9, H - 22, 3, 3, KA(b)); P.rect(x + 4, H - 15, 10, 2, KA(b)); P.rect(x + 4, H - 12, 7, 1, KA(c2)); for (let j = H - 30; j < H - 8; j++) for (let i = x + 2; i < x + 16; i++) { const pc = P.get(i, j); if (pc) L.px(i, j, lit(pc, 0.3)); } };
    poster(6, '#1f3a6b', '#f7e08a', '#e8e0d0'); poster(W - 24, '#e8a33a', '#7a2a1a', '#3a2418');
    P.rect(W / 2 - 22, H - 30, 44, 30, KA('#2a1416'));
    for (const gx2 of [W / 2 - 20, W / 2 + 1]) glass(P, L, gx2, H - 28, 19, 26, { dark: '#3a2a22', dark2: '#5a3a2a', lampA: '#ffe2a0', lampB: '#e9a050' });
    bar(P, L, W / 2 - 1, H - 28, 2, 26, gold);
    // Kassenhäuschen
    P.rect(28, H - 28, 12, 18, KA('#2a1416')); glass(P, L, 29, H - 26, 10, 9, {}); P.rect(28, H - 17, 12, 2, gold);
    plinth(P, 0, W, 4, '#5e1a1c', 3);
    const c = P.done(); paintSigns(c, signs);
    frames.push(c); lights.push(L.done());
    lamps = [{ x: W / 2, y: my + 6, r: 54 }, { x: W / 2, y: 40, r: 40 }];
  }
  return { frames, lights, lamps, spills: [[8, W - 16]], chimneys: [], door: [3, 4] };
}
function superArt(W, H, seed) {
  const P = painter(W, H), L = painter(W, H), signs = [], lamps = [];
  const wall = KA('#efe9dc'), green = KA('#2f7a52'), greenl = lit(green, 0.2), greend = lit(green, -0.3);
  // Flachdach mit Brüstung und Klimageräten
  for (let y = 0; y < 16; y++) for (let x = 0; x < W; x++) {
    let c = lit(KA('#c9c1b2'), (hash2(x >> 2, y >> 2, 5) - 0.5) * 0.08);
    if (y < 3) c = lit(KA('#e8e2d6'), y === 0 ? 0.15 : -0.05); if (y >= 13) c = lit(KA('#8f897e'), -(y - 13) * 0.1);
    P.px(x, y, c);
  }
  for (const ax of [20, W - 44]) { P.rect(ax, 4, 22, 8, KA('#b9b5ad')); P.rect(ax, 4, 22, 1, KA('#dcd8d0')); for (let i = 0; i < 4; i++) P.ell(ax + 6 + i * 4, 8, 1, 1, KA('#6a6660')); }
  facade(P, 0, W, 16, '#efe9dc', 51, 0, { noPatch: true });
  const fy = H - 46;
  for (const x of [12, 44, W - 57, W - 25]) { glass(P, L, x, 26, 13, 16, { unlit: true, curtain: '#e8e0d0' }); P.rect(x - 1, 42, 15, 2, KA('#d8d0c0')); }
  // Werbetafel
  P.rect(0, fy, W, 12, green); P.rect(0, fy, W, 1, greenl); P.rect(0, fy + 11, W, 1, greend);
  signs.push({ x: Math.round(W / 2 - textW('SUPERMERCADO') / 2), y: fy + 4, col: '#ffffff', text: 'SUPERMERCADO' });
  for (let x = W / 2 - textW('SUPERMERCADO') / 2 - 2; x < W / 2 + textW('SUPERMERCADO') / 2 + 2; x++) for (let y = fy + 2; y < fy + 10; y++) L.px(x, y, KA('#a8f0c0'), 0.35);
  // Schaufenster mit Regalen
  const shelf = (x, w) => {
    glass(P, null, x, fy + 16, w, 26, { dark: '#5a6670', dark2: '#7a8a94' });
    const colsP = ['#e0463a', '#f2c33c', '#3f8a3e', '#3d7bd0', '#f08a24', '#e886a8'].map(KA);
    for (let row = 0; row < 3; row++) { P.rect(x + 2, fy + 24 + row * 7, w - 4, 1, KA('#8b9198')); for (let i = x + 3; i < x + w - 4; i += 3) P.rect(i, fy + 20 + row * 7, 2, 4, colsP[Math.floor(hash2(i, row, 9) * 6)]); }
    for (let i = 0; i < 5; i++) P.px(x + 4 + i, fy + 18 + i, KA('#e6f2f8'));
    P.rect(x - 2, fy + 14, w + 4, 2, KA('#5a6066')); P.rect(x - 2, fy + 42, w + 4, 2, KA('#5a6066'));
  };
  shelf(6, 52); shelf(W - 58, 52);
  // Schiebetür (offen: hell erleuchteter Laden dahinter) mit Schild „ABIERTO"
  P.rect(W / 2 - 18, fy + 14, 36, 32, KA('#5a6066'));
  glass(P, null, W / 2 - 16, fy + 16, 15, 30, { dark: '#c8d4d8', dark2: '#e4ecee' }); glass(P, null, W / 2 + 1, fy + 16, 15, 30, { dark: '#c8d4d8', dark2: '#e4ecee' });
  for (let x = W / 2 - 14; x < W / 2 + 14; x += 4) P.rect(x, fy + 30, 3, 4, KA(['#e0463a', '#f2c33c', '#3f8a3e', '#3d7bd0'][(x >> 2) & 3]));
  for (let y = fy + 16; y < fy + 46; y++) for (let x = W / 2 - 16; x < W / 2 + 16; x++) L.px(x, y, KA('#fff4d8'), 0.55);
  P.rect(W / 2 - 1, fy + 16, 2, 30, KA('#3a3d40'));
  P.rect(W / 2 - 13, fy + 20, 26, 9, KA('#fbf8ee')); P.rect(W / 2 - 13, fy + 20, 26, 1, KA('#e8e0c8'));
  signs.push({ x: Math.round(W / 2 - textW('ABIERTO') / 2), y: fy + 23, col: '#2f7a52', text: 'ABIERTO' });
  for (const sx of [6, W - 58]) for (let y = fy + 16; y < fy + 42; y++) for (let x = sx; x < sx + 52; x++) L.px(x, y, KA('#fff0c8'), 0.4);
  plinth(P, 0, W, 3, '#8b9198', 4);
  lamps.push({ x: W / 2, y: fy + 6, r: 20 });
  const c = P.done(); paintSigns(c, signs);
  return { frames: [c], lights: [L.done()], lamps, spills: [[6, 52], [W / 2 - 18, 36], [W - 58, 52]], chimneys: [], door: [4, 5] };
}
