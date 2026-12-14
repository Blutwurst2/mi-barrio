'use strict';
// =====================================================================
// Requisiten: Bäume, Straßenmöbel, Tiere, Brunnen und Café-Einrichtung
// =====================================================================
function canopy(P, cx, cy, rx, ry, pal, seed, n, rmin, rmax) {
  const r = rng(seed), cl = [];
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()), cr = rmin + r() * (rmax - rmin);
    cl.push([cx + Math.cos(a) * d * (rx - cr * 0.85), cy + Math.sin(a) * d * (ry - cr * 0.85), cr]);
  }
  cl.sort((a, b) => a[1] - b[1]);
  for (const [x0, y0, cr] of cl) {
    const gl = -((x0 - cx) / rx * 0.3 + (y0 - cy) / ry * 0.55);
    const R = Math.ceil(cr) + 1;
    for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) {
      const X = Math.round(x0 + i), Y = Math.round(y0 + j);
      const d = Math.hypot(X - x0, Y - y0) + (hash2(X, Y, seed) - 0.5) * 1.6;
      if (d > cr) continue;
      const l = -((X - x0) * 0.55 + (Y - y0) * 0.85) / cr + gl + (hash2(X, Y, seed + 1) - 0.5) * 0.4;
      P.px(X, Y, l > 0.8 ? pal.hl : l > 0.28 ? pal.l : l > -0.38 ? pal.m : pal.d);
    }
  }
}
function treePal(dk, md, lt, hl) { return { d: KA(dk), m: KA(md), l: KA(lt), hl: KA(hl) }; }
function orangeTree(seed) {
  const P = painter(46, 58), bark = KA('#6a4a34');
  for (let y = 30; y < 56; y++) for (let x = 20; x < 26; x++) P.px(x, y, lit(bark, x === 20 ? 0.15 : x === 25 ? -0.3 : (hash2(x, y, 2) - 0.5) * 0.2));
  P.px(19, 54, bark); P.px(26, 54, lit(bark, -0.3)); P.px(19, 55, bark); P.px(26, 55, lit(bark, -0.3));
  for (let i = 0; i < 6; i++) { P.px(22 - i, 32 - i, bark); P.px(24 + i, 33 - i, lit(bark, -0.15)); }
  canopy(P, 23, 22, 21, 19, treePal('#2a4322', '#3a5c2c', '#507a36', '#6f9844'), seed, 26, 5, 8);
  const r = rng(seed + 9), fr = KA('#e8892a'), frl = KA('#f6b45a'), frd = KA('#b35f1c');
  for (let i = 0; i < 16; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 15, x = Math.round(23 + Math.cos(a) * d * 1.1), y = Math.round(23 + Math.sin(a) * d);
    P.px(x, y, fr); P.px(x + 1, y, frd); P.px(x, y + 1, frd); P.px(x + 1, y + 1, frd); P.px(x, y, frl);
  }
  return outlineSel(P.done());
}
// Platane (groß) bzw. Laubbaum (mittel)
function planeTree(seed, small) {
  const k = small ? 0.66 : 1, W = Math.round(104 * k), H = Math.round(112 * k), cx = W >> 1;
  const P = painter(W, H);
  const barkA = KA('#a89c78'), barkB = KA('#6f7050'), barkC = KA('#cfc6a6');
  const tw = Math.round(12 * k), ty = Math.round(44 * k);
  for (let y = ty; y < H - 2; y++) {
    const w = tw + (y > H - 12 ? (y - (H - 12)) : 0);
    for (let x = cx - (w >> 1); x < cx + (w >> 1); x++) {
      const n = vnoise(x, y, 3.5, 7), c = n < 0.38 ? barkB : n > 0.7 ? barkC : barkA;
      P.px(x, y, lit(c, x < cx - 3 ? 0.06 : x > cx + 2 ? -0.28 : 0));
    }
  }
  const bl = Math.round(14 * k);
  for (let i = 0; i < bl; i++) { P.px(cx - 2 - i, ty + 14 * k - i, barkA); P.px(cx - 2 - i, ty + 15 * k - i, barkB); P.px(cx + 2 + i, ty + 12 * k - i, barkB); P.px(cx + 3 + i, ty + 12 * k - i, lit(barkB, -0.2)); }
  const pal = small ? treePal('#2c4a2a', '#3f6a38', '#5a8a48', '#7eaa5e') : treePal('#2f4825', '#46663a', '#628544', '#86a65a');
  canopy(P, cx, Math.round(44 * k), Math.round(49 * k), Math.round(40 * k), pal, seed, small ? 30 : 50, 7 * k, 12 * k);
  return outlineSel(P.done());
}
function bushArt(seed) {
  const P = painter(26, 20);
  canopy(P, 13, 11, 12, 8, treePal('#2d4a24', '#3f6a30', '#5a8a3e', '#7aa650'), seed, 10, 3.5, 5.5);
  if (seed % 2) { const r = rng(seed), f = KA(['#e886a8', '#f2f0e6', '#d8423a'][seed % 3]); for (let i = 0; i < 7; i++) { const x = 4 + Math.floor(r() * 18), y = 4 + Math.floor(r() * 10); if (P.get(x, y)) { P.px(x, y, f); P.px(x + 1, y, lit(f, -0.15)); } } }
  return outlineSel(P.done());
}
// Lavendel: graugrüner Polster, darüber dünne Stiele mit lila Ähren (ohne Umriss, damit es weich bleibt)
function lavender(seed) {
  const P = painter(18, 16), r = rng(seed), gd = KA('#3f5236'), g1 = KA('#5f7651'), g2 = KA('#80966c'), st = KA('#6e8a5a');
  const fl = KA('#8a68b0'), fll = lit(fl, 0.28), fld = lit(fl, -0.22);
  P.ell(9, 13.5, 7.5, 2.6, gd); P.ell(9, 12.8, 6.5, 2.2, g1);
  for (let i = 0; i < 18; i++) P.px(3 + Math.floor(r() * 12), 11 + Math.floor(r() * 4), r() < 0.5 ? g2 : gd);
  for (let i = 0; i < 9; i++) {
    const x0 = 2 + i * 1.6 + r() * 0.8, top = 2 + Math.floor(r() * 4) + Math.abs(i - 4) * 0.6 | 0, lean = (i - 4) * 0.12;
    for (let y = 11; y >= top; y--) {
      const x = Math.round(x0 + (11 - y) * lean);
      if (y < top + 4) P.px(x, y, y === top ? fll : (y & 1 ? fl : fld)); else P.px(x, y, st);
    }
  }
  return P.done();
}
// ---------- Straßenmöbel ----------
function lanternArt() {
  const P = painter(16, 52), L = painter(16, 52), ic = KA('#2b2a2e'), il = KA('#55545a'), gl = KA('#e9dfb8');
  P.rect(3, 46, 10, 5, ic); P.rect(3, 46, 10, 1, il); P.rect(3, 46, 1, 5, il);
  P.rect(5, 41, 6, 5, ic); P.rect(5, 41, 1, 5, il);
  P.rect(7, 16, 2, 25, ic); P.rect(7, 16, 1, 25, il);
  P.rect(6, 31, 4, 2, ic); P.px(6, 31, il); P.rect(6, 20, 4, 2, ic); P.px(6, 20, il);
  P.rect(4, 15, 8, 2, ic); P.rect(4, 15, 8, 1, il);
  for (let y = 6; y < 15; y++) { const w = Math.round(10 - (y - 6) * 0.45), x0 = 8 - (w >> 1); P.rect(x0, y, w, 1, gl); L.rect(x0, y, w, 1, KA('#fff1bf')); P.px(x0, y, ic); P.px(x0 + w - 1, y, ic); P.px(8, y, ic); L.clear(x0, y); L.clear(x0 + w - 1, y); L.clear(8, y); }
  for (let x = 4; x < 12; x++) P.px(x, 9, lit(gl, -0.1));
  P.rect(2, 4, 12, 2, ic); P.rect(3, 3, 10, 1, il); P.rect(5, 2, 6, 1, ic); P.rect(7, 0, 2, 2, ic);
  const c = outlineSel(P.done()), lc = mkCanvas(18, 54); lc.g.drawImage(L.done(), 1, 1);
  c._light = lc.c; c._glow = { dx: 0, dy: -44, r: 46 };
  return c;
}
function benchArt() {
  const P = painter(36, 22), w = KA('#9a6a42'), wl = lit(w, 0.18), wd = lit(w, -0.25), ic = KA('#2b2a2e'), il = KA('#55545a');
  for (const y of [1, 5]) { P.rect(3, y, 30, 3, w); P.rect(3, y, 30, 1, wl); P.rect(3, y + 2, 30, 1, wd); }
  for (let x = 3; x < 33; x += 7) P.px(x + 3, 2, lit(w, -0.12));
  P.rect(1, 10, 34, 2, wl); P.rect(1, 12, 34, 2, w); P.rect(1, 14, 34, 1, wd);
  for (const x of [3, 31]) { P.rect(x, 0, 2, 21, ic); P.px(x, 0, il); P.px(x, 10, il); P.rect(x - 1, 20, 4, 1, ic); }
  P.px(2, 4, ic); P.px(33, 4, ic); P.px(1, 9, ic); P.px(34, 9, ic);
  return outlineSel(P.done());
}
function bollardArt() {
  const P = painter(5, 12), ic = KA('#2b2a2e'), il = KA('#5a5960'), au = KA('#c9a040');
  P.rect(1, 2, 3, 9, ic); P.rect(1, 2, 1, 9, il); P.rect(0, 10, 5, 2, ic); P.rect(1, 0, 3, 2, au); P.px(1, 0, lit(au, 0.3));
  return outlineSel(P.done());
}
function tablesArt() {
  const P = painter(34, 24), m = KA('#ece6da'), md = lit(m, -0.2), ic = KA('#2b2a2e'), ch = KA('#7a4d30'), chl = lit(ch, 0.2), cane = KA('#c9a86a');
  const chair = x => {
    P.rect(x, 4, 7, 2, ch); P.rect(x, 4, 7, 1, chl);
    for (let y = 6; y < 12; y++) { P.px(x, y, ch); P.px(x + 6, y, ch); for (let i = 1; i < 6; i++) P.px(x + i, y, (i + y) & 1 ? cane : lit(cane, -0.15)); }
    P.rect(x - 1, 12, 9, 2, chl); P.rect(x - 1, 14, 9, 1, ch);
    P.rect(x, 15, 1, 8, ch); P.rect(x + 6, 15, 1, 8, ch); P.rect(x + 3, 15, 1, 7, lit(ch, -0.3));
  };
  chair(1); chair(26);
  P.rect(16, 13, 2, 9, ic); P.rect(13, 22, 8, 1, ic);
  P.ell(17, 11, 7, 3, m); for (let x = 10; x < 25; x++) P.px(x, 14, md); P.ell(17, 10, 6, 2, lit(m, 0.08));
  P.rect(13, 8, 3, 2, KA('#fbf8f2')); P.px(16, 8, KA('#fbf8f2')); P.px(14, 8, KA('#5a3524'));
  P.rect(19, 9, 4, 1, KA('#d9d2c4'));
  return outlineSel(P.done());
}
function chalkArt() {
  const P = painter(14, 20), w = KA('#7a5234'), b = KA('#2f3532'), ch = KA('#e9e6dc');
  P.rect(1, 0, 12, 15, w); P.rect(2, 1, 10, 13, b);
  for (const [y, l] of [[3, 7], [6, 8], [8, 6], [10, 7]]) for (let i = 0; i < l; i++) if (hash2(i, y, 3) > 0.2) P.px(3 + i, y, i === 0 ? KA('#e9c877') : ch);
  P.rect(1, 15, 2, 5, lit(w, -0.2)); P.rect(11, 15, 2, 5, lit(w, -0.3));
  return outlineSel(P.done());
}
function plantPot(seed, big) {
  const W = big ? 22 : 14, H = big ? 32 : 18, P = painter(W, H), pot = KA('#b8623c');
  const py = H - (big ? 9 : 6);
  canopy(P, W / 2, big ? 11 : 6, big ? 10 : 6, big ? 10 : 5, treePal('#2d4a24', '#3f6a30', '#5a8a3e', '#7aa650'), seed, big ? 12 : 6, 3, big ? 5 : 3.5);
  if (big) for (let y = 18; y < py; y++) P.px(W / 2, y, KA('#6a4a34'));
  else { const r = rng(seed), f = KA(['#d8423a', '#e886a8', '#f2c33c'][seed % 3]); for (let i = 0; i < 5; i++) { const x = 3 + Math.floor(r() * 8), y = 2 + Math.floor(r() * 6); if (P.get(x, y)) P.px(x, y, f); } }
  for (let y = py; y < H; y++) { const w = (big ? 14 : 10) - Math.floor((y - py) / 3), x0 = Math.round(W / 2 - w / 2); for (let x = x0; x < x0 + w; x++) P.px(x, y, lit(pot, y === py ? 0.22 : x === x0 ? 0.1 : x >= x0 + w - 2 ? -0.25 : 0)); }
  return outlineSel(P.done());
}
function bikeArt() {
  const P = painter(28, 18), t = KA('#2b2a2e'), fr = KA('#3e6178'), frl = lit(fr, 0.25), s = KA('#6a4a34');
  const ring = (cx, cy) => { for (let a = 0; a < 40; a++) { const q = a / 40 * Math.PI * 2; P.px(cx + Math.round(Math.cos(q) * 5), cy + Math.round(Math.sin(q) * 5), t); } P.px(cx, cy, KA('#9a9a9a')); };
  ring(6, 12); ring(21, 12);
  for (let i = 0; i <= 8; i++) { P.px(6 + i, 12 - Math.round(i * 0.6), fr); P.px(13 + i, 7 + Math.round(i * 0.6), fr); P.px(9 + i, 7, frl); }
  P.rect(12, 4, 1, 4, fr); P.rect(10, 3, 5, 1, s); P.rect(20, 3, 1, 5, t); P.rect(18, 2, 5, 1, t);
  P.rect(20, 6, 6, 4, KA('#a87a48')); P.rect(20, 6, 6, 1, KA('#c99a62'));
  return outlineSel(P.done());
}
function binArt() {
  const P = painter(10, 16), g = KA('#3f5a46'), gl = lit(g, 0.2), gd = lit(g, -0.3), ic = KA('#2b2a2e');
  P.rect(1, 3, 8, 11, g); P.rect(1, 3, 2, 11, gl); P.rect(7, 3, 2, 11, gd); for (let y = 5; y < 13; y += 3) P.rect(1, y, 8, 1, gd);
  P.rect(0, 1, 10, 2, ic); P.rect(1, 0, 8, 1, lit(ic, 0.2)); P.rect(2, 14, 1, 2, ic); P.rect(7, 14, 1, 2, ic);
  return outlineSel(P.done());
}
function mailboxArt() {
  const P = painter(12, 22), y = KA('#e2b53a'), yl = lit(y, 0.25), yd = lit(y, -0.25), ic = KA('#2b2a2e');
  P.rect(1, 2, 10, 11, y); P.ell(6, 2, 5, 2, y); P.rect(1, 2, 2, 11, yl); P.rect(9, 2, 2, 11, yd);
  P.rect(3, 5, 6, 1, ic); P.rect(4, 8, 4, 3, KA('#2f5f98')); P.px(5, 9, KA('#efe9dc')); P.px(6, 9, KA('#efe9dc'));
  P.rect(5, 13, 2, 8, ic); P.rect(3, 20, 6, 2, ic);
  return outlineSel(P.done());
}
function busStopArt() {
  const P = painter(48, 40), L = painter(48, 40), ic = KA('#2b2a2e'), il = KA('#5a5960'), gl = KA('#a8c8d4'), rf = KA('#c9ccd0');
  P.rect(2, 2, 44, 3, rf); P.rect(2, 2, 44, 1, lit(rf, 0.2)); P.rect(2, 4, 44, 1, lit(rf, -0.3));
  for (const x of [3, 44]) P.rect(x, 5, 1, 33, ic);
  for (let y = 6; y < 30; y++) for (let x = 5; x < 43; x++) P.px(x, y, mixC(gl, KA('#e8f2f4'), ((x + y) % 13 < 2) ? 0.6 : 0.15), 0.55);
  // Fahrplan
  P.rect(30, 9, 11, 14, KA('#f4f0e6')); P.rect(30, 9, 11, 2, KA('#2f6aa8')); for (let i = 0; i < 4; i++) P.rect(31, 13 + i * 2, 8 - (i % 2) * 2, 1, KA('#6a6660'));
  L.rect(30, 9, 11, 14, KA('#fff6d8'));
  P.rect(6, 22, 20, 2, KA('#9a6a42')); P.rect(6, 24, 20, 1, lit(KA('#9a6a42'), -0.3)); P.rect(8, 25, 1, 5, ic); P.rect(23, 25, 1, 5, ic);
  // Haltestellenschild
  P.rect(46, 0, 1, 38, ic); P.ell(46, 4, 4, 4, KA('#2f6aa8')); P.ell(46, 4, 3, 3, KA('#f4f0e6')); P.rect(45, 3, 3, 2, KA('#2f6aa8'));
  P.rect(0, 37, 48, 1, il);
  const c = outlineSel(P.done()), lc = mkCanvas(50, 42); lc.g.drawImage(L.done(), 1, 1);
  c._light = lc.c; c._glow = { dx: 12, dy: -26, r: 22 };
  return c;
}
// Straßenschild: ein oder mehrere Keramikschilder (weiß, blauer Rand) an einem Mast
function streetSignArt(texts) {
  texts = [].concat(texts);
  const H = 13, w = Math.max(...texts.map(textW)) + 10, n = texts.length, top = n * (H + 1), P = painter(w, top + 24), ic = KA('#2b2a2e');
  const cx = w >> 1, bl = KA('#2f5f98'), wh = KA('#f1ece0');
  P.rect(cx - 1, top - 2, 2, 24, ic); P.rect(cx - 2, top + 22, 4, 2, ic);
  texts.forEach((t, i) => {
    const y = i * (H + 1);
    P.rect(0, y, w, H, lit(bl, -0.3)); P.rect(1, y + 1, w - 2, H - 2, wh);
    P.rect(2, y + 2, w - 4, 1, bl); P.rect(2, y + H - 3, w - 4, 1, bl); P.rect(2, y + 2, 1, H - 4, bl); P.rect(w - 3, y + 2, 1, H - 4, bl);
  });
  const c = outlineSel(P.done()), g = c.getContext('2d');
  texts.forEach((t, i) => pixText(g, t, (w - textW(t)) >> 1, i * (H + 1) + 4, cHex(bl)));
  return c;
}
function crateArt(hex) {
  const P = painter(16, 13), wd = KA('#8a6440'), wl = lit(wd, 0.2), wdd = lit(wd, -0.3), f = KA(hex), fl = lit(f, 0.32), fd = lit(f, -0.28);
  P.rect(0, 4, 16, 9, wd); P.rect(0, 4, 16, 1, wl); P.rect(0, 8, 16, 1, wdd); P.rect(0, 12, 16, 1, wdd);
  for (let i = 0; i < 7; i++) for (let j = 0; j < 2; j++) { const fx = 1 + i * 2 + (j & 1), fy = 1 + j * 2; P.px(fx, fy, fl); P.px(fx + 1, fy, f); P.px(fx, fy + 1, f); P.px(fx + 1, fy + 1, fd); }
  return outlineSel(P.done());
}
function ballArt() {
  const P = painter(8, 8), w = KA('#f4f2ea'), d = KA('#3a3a3a');
  P.ell(4, 4, 3.5, 3.5, w); P.rect(3, 3, 2, 2, d); P.px(1, 2, d); P.px(6, 5, d); P.px(2, 6, d); P.px(6, 1, d); P.px(2, 1, lit(w, 0.3));
  return outlineSel(P.done());
}
function pigeonArt(f) { // 0 stehen, 1 picken, 2/3 fliegen
  const P = painter(11, 8), b = KA('#9aa0a6'), d = KA('#6c7279'), n = KA('#5f8f7c'), w = KA('#c9ccd0');
  if (f >= 2) {
    P.ell(5, 5, 3, 1.4, b); P.rect(1, 4, 2, 2, b); P.px(1, 4, KA('#2a2a2a')); P.px(0, 5, KA('#c99a8a')); P.px(2, 5, n);
    if (f === 2) { for (let i = 0; i < 4; i++) { P.px(4 + i, 3 - i, d); P.px(5 + i, 3 - i, w); } }
    else { for (let i = 0; i < 4; i++) { P.px(4 + i, 6 + (i >> 1), d); P.px(5 + i, 6 + (i >> 1), w); } }
    P.rect(8, 5, 2, 1, d);
    return outlineSel(P.done());
  }
  P.ell(5, 4, 3, 1.6, b); P.rect(5, 3, 3, 1, d); P.rect(6, 4, 2, 1, w); P.rect(7, 4, 2, 1, d);
  const hy = f === 1 ? 4 : 1;
  P.rect(1, hy, 2, 2, b); P.px(2, hy + 1, n); P.px(0, hy + 1, KA('#c99a8a')); P.px(1, hy, KA('#2a2a2a'));
  if (f !== 1) P.px(2, 3, n);
  P.px(4, 6, KA('#d08a8a')); P.px(6, 6, KA('#d08a8a'));
  return outlineSel(P.done());
}
function catArt(f) { // eingerollt, schlafend; f=2: wach (Kopf hoch)
  const P = painter(15, 10), o = KA('#d4873c'), od = lit(o, -0.25), ol = lit(o, 0.25), y0 = 2;
  P.ell(8, 5 + y0, 5.5, 2.6, o); P.rect(5, 3 + y0, 6, 1, ol); P.rect(4, 7 + y0, 9, 1, od);
  for (let x = 6; x < 12; x += 2) { P.px(x, 4 + y0, od); P.px(x + 1, 5 + y0, od); }
  const hy = f === 2 ? -2 : 0;
  P.ell(3, 5 + y0 + hy, 2.4, 2, o); P.px(1, 2 + y0 + hy, o); P.px(1, 3 + y0 + hy, o); P.px(4, 2 + y0 + hy, o); P.px(4, 3 + y0 + hy, o); P.px(2, 3 + y0 + hy, ol);
  if (f === 2) { P.px(2, 5 + y0 + hy, KA('#3a5a2a')); P.px(4, 5 + y0 + hy, KA('#3a5a2a')); }
  else { P.px(2, 5 + y0, KA('#3a2418')); P.px(4, 5 + y0, KA('#3a2418')); }
  P.px(3, 6 + y0 + hy, KA('#c98a8a'));
  P.rect(5, 7 + y0, 8, 1, od); P.px(13, 6 + y0 - (f & 1), o); P.px(12, 7 + y0, o); P.px(14, 5 + y0 - (f & 1), od);
  return outlineChar(P.done());
}
function fountainArt(fr) {
  const P = painter(74, 66);
  const st = KA('#cdbb98'), stl = lit(st, 0.18), std = lit(st, -0.22), stdd = lit(st, -0.4);
  const wa = KA('#3f7f8f'), wad = KA('#2f5f70'), wal = KA('#8cc2c8'), wah = KA('#d4ecea');
  const cx = 37, cy = 40, RX = 33, RY = 17, H = 8;
  for (let x = cx - RX; x <= cx + RX; x++) {
    const dx = (x - cx) / RX, yTop = cy + Math.round(RY * Math.sqrt(Math.max(0, 1 - dx * dx)));
    for (let y = yTop; y < yTop + H; y++) {
      let c = lit(st, -0.06 - dx * 0.12);
      const seg = Math.floor((Math.asin(Math.max(-1, Math.min(1, dx))) + 1.6) * 4.2);
      const segP = Math.floor((Math.asin(Math.max(-1, Math.min(1, (x + 1 - cx) / RX))) + 1.6) * 4.2);
      if (seg !== segP) c = std;
      if (y === yTop) c = stl; else if (y === yTop + H - 1) c = stdd;
      P.px(x, y, c);
    }
  }
  P.ell(cx, cy, RX, RY, st);
  for (let y = -RY; y <= RY; y++) for (let x = -RX; x <= RX; x++) { const e = (x * x) / (RX * RX) + (y * y) / (RY * RY); if (e <= 1 && e > 0.72) P.px(cx + x, cy + y, y < -2 ? lit(st, 0.12) : y > 6 ? lit(st, -0.06) : st); }
  const rx = RX - 5, ry = RY - 4;
  for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) {
    const e = (x * x) / (rx * rx) + (y * y) / (ry * ry); if (e > 1) continue;
    let c = y < -ry + 3 ? wad : wa;
    const rp = Math.sin(Math.hypot(x, y * 1.9) * 0.9 - fr * 1.3);
    if (rp > 0.86 && hash2(x, y, fr) < 0.7) c = wal;
    if (e > 0.86 && y > 0) c = lit(wa, 0.1);
    P.px(cx + x, cy + y, c);
  }
  // Münzen auf dem Grund
  for (const [mx, my] of [[-14, 4], [-9, 7], [12, 5], [18, 2], [4, 8]]) P.px(cx + mx, cy + my, KA('#d9b24a'));
  for (let x = -rx; x <= rx; x++) { const y = -Math.round(ry * Math.sqrt(1 - (x * x) / (rx * rx))); P.px(cx + x, cy + y, stdd); P.px(cx + x, cy + y + 1, lit(wad, -0.15)); }
  for (let y = cy - 22; y < cy + 2; y++) for (let x = cx - 3; x <= cx + 3; x++) P.px(x, y, x < cx - 1 ? stl : x > cx + 1 ? std : st);
  P.rect(cx - 5, cy - 2, 11, 3, std); P.rect(cx - 5, cy - 2, 11, 1, st);
  const by = cy - 24;
  P.ell(cx, by + 2, 13, 4, std); P.ell(cx, by, 13, 4, st); P.ell(cx, by, 11, 3, wa); for (let x = -10; x <= 10; x++) P.px(cx + x, by - 2, wad);
  P.ell(cx, by + 4, 12, 1, stdd);
  for (let y = by - 12; y < by; y++) P.rect(cx - 1, y, 3, 1, y < by - 10 ? stl : st); P.px(cx - 1, by - 13, stl);
  for (let i = 0; i < 7; i++) {
    const t = ((i + fr * 0.7) % 7) / 7;
    for (const s of [-1, 1]) { const x = cx + s * Math.round(2 + t * 11), y = by - 13 + Math.round(t * t * 12 - t * 2); P.px(x, y, wah); if (i % 2) P.px(x, y + 1, wal); }
  }
  for (const s of [-1, 1]) for (let y = by + 3; y < cy - 4; y++) if ((y + fr) % 3) P.px(cx + s * 12, y, wal);
  return outlineSel(P.done());
}
// ---------- Café-Einrichtung ----------
function counterArt(wTiles) {
  const w = wTiles * 16, P = painter(w, 28);
  const mb = KA('#e9e4da'), wd = KA('#7a4a2c'), wl = lit(wd, 0.16), wdd = lit(wd, -0.3);
  for (let y = 0; y < 7; y++) for (let x = 0; x < w; x++) { let c = lit(mb, (fbm(x, y, 6, 3) - 0.5) * 0.12); if (Math.abs(vnoise(x, y * 2, 5, 9) - 0.5) < 0.03) c = lit(c, -0.12); if (y === 0) c = lit(mb, 0.2); if (y === 6) c = lit(mb, -0.25); P.px(x, y, c); }
  for (let y = 7; y < 28; y++) for (let x = 0; x < w; x++) P.px(x, y, wd);
  for (let x = 2; x < w - 10; x += 16) { P.rect(x, 9, 12, 10, wdd); P.rect(x + 1, 10, 10, 8, wl); P.rect(x + 1, 10, 10, 1, lit(wl, 0.15)); P.rect(x + 2, 11, 8, 6, wd); }
  for (let x = 0; x < w; x += 4) { P.rect(x, 20, 4, 4, ((x / 4) & 1) ? KA('#2f5f98') : KA('#eef0ea')); P.px(x + 1, 21, KA('#e3b13c')); }
  P.rect(0, 24, w, 4, wdd); P.rect(0, 7, w, 1, lit(wd, -0.4));
  return outlineSel(P.done());
}
function espressoArt() {
  const P = painter(28, 22), s = KA('#c9ced3'), sl = lit(s, 0.25), sd = lit(s, -0.3), cu = KA('#b87a3a');
  P.rect(1, 5, 26, 14, s); P.rect(1, 5, 26, 2, sl); P.rect(22, 5, 5, 14, sd); P.rect(1, 18, 26, 2, lit(sd, -0.2));
  P.rect(0, 3, 28, 2, KA('#3a3d40'));
  for (const x of [3, 9, 15]) { P.rect(x, 0, 5, 3, KA('#f4f1ea')); P.rect(x, 0, 5, 1, KA('#ffffff')); }
  P.rect(4, 10, 5, 3, KA('#3a3d40')); P.rect(13, 10, 5, 3, KA('#3a3d40')); P.rect(5, 13, 3, 2, KA('#5a6066')); P.rect(14, 13, 3, 2, KA('#5a6066'));
  P.rect(4, 16, 4, 2, KA('#ffffff')); P.rect(13, 16, 4, 2, KA('#ffffff'));
  P.rect(9, 7, 4, 2, cu); P.px(9, 7, lit(cu, 0.3)); P.px(23, 8, KA('#e0463a')); P.px(25, 8, KA('#5fc25f'));
  return outlineSel(P.done());
}
function registerArt() {
  const P = painter(16, 14);
  P.rect(1, 5, 14, 8, KA('#cfc6b4')); P.rect(1, 5, 14, 1, KA('#e6dfd0')); P.rect(0, 12, 16, 2, KA('#8d8473'));
  P.rect(3, 0, 10, 5, KA('#3a3d40')); P.rect(4, 1, 8, 3, KA('#7fd18a'));
  for (let y = 7; y < 12; y += 2) for (let x = 3; x < 13; x += 2) P.px(x, y, KA('#6f6758'));
  return outlineSel(P.done());
}
function vitrinaArt() {
  const P = painter(34, 20), wd = KA('#5b3a26'), gl = KA('#c8e2ec');
  for (let y = 2; y < 17; y++) for (let x = 1; x < 33; x++) P.px(x, y, gl, 0.45);
  P.rect(0, 17, 34, 3, wd); P.rect(0, 1, 34, 2, wd); P.rect(0, 1, 2, 18, wd); P.rect(32, 1, 2, 18, wd); P.rect(2, 10, 30, 1, KA('#f4f4f0'));
  const croiss = (x, y) => { P.rect(x, y + 1, 6, 2, KA('#d99a3a')); P.px(x - 1, y + 2, KA('#c4822a')); P.px(x + 6, y + 2, KA('#c4822a')); P.rect(x + 1, y, 4, 1, KA('#f0c06a')); };
  croiss(4, 6); croiss(13, 6); croiss(22, 6);
  P.rect(4, 13, 6, 3, KA('#f3e3c3')); P.rect(4, 13, 6, 1, KA('#e86a8a'));
  P.ell(17, 14, 2, 2, KA('#c98a4a')); P.px(17, 14, KA('#f4efe6')); P.ell(26, 14, 2, 2, KA('#7a4a2a')); P.px(26, 13, KA('#f4efe6'));
  for (let i = 0; i < 3; i++) P.px(6 + i * 9, 3 + i, KA('#ffffff'));
  return outlineSel(P.done());
}
function shelfArt() {
  const P = painter(48, 28), wd = KA('#7a4a2c'), wl = lit(wd, 0.2);
  for (const y of [11, 24]) { P.rect(0, y, 48, 3, wd); P.rect(0, y, 48, 1, wl); P.toneRect(0, y + 3, 48, 1, -0.2); }
  for (let i = 0; i < 5; i++) { P.rect(2 + i * 5, 6, 4, 5, KA('#f4f1ea')); P.rect(2 + i * 5, 6, 4, 1, KA('#ffffff')); P.px(6 + i * 5, 7, KA('#f4f1ea')); }
  P.rect(29, 2, 4, 9, KA('#2f6b3f')); P.rect(30, 0, 2, 2, KA('#2f6b3f')); P.rect(35, 4, 4, 7, KA('#8a4a22')); P.rect(41, 3, 5, 8, KA('#c9a25a')); P.rect(41, 5, 5, 2, KA('#7a4a2a'));
  P.rect(2, 17, 6, 7, KA('#c9a25a')); P.rect(3, 16, 4, 1, KA('#8a6a3a')); P.rect(10, 17, 6, 7, KA('#c9a25a')); P.rect(11, 16, 4, 1, KA('#8a6a3a'));
  P.rect(19, 18, 10, 6, KA('#6b3e25')); P.rect(19, 18, 10, 1, lit(KA('#6b3e25'), 0.2)); P.rect(21, 20, 6, 2, KA('#f3e3c3')); // Kaffeedose mit Etikett
  P.rect(32, 16, 3, 8, KA('#e6dcc8')); P.rect(37, 16, 3, 8, KA('#e6dcc8')); P.rect(42, 18, 4, 6, KA('#b8e0f0'));
  return outlineSel(P.done());
}
function boardArt() {
  const P = painter(40, 30), fr = KA('#8a5a36');
  P.rect(0, 0, 40, 30, fr); P.rect(0, 0, 40, 1, lit(fr, 0.25)); P.rect(0, 29, 40, 1, lit(fr, -0.3));
  for (let y = 2; y < 28; y++) for (let x = 2; x < 38; x++) P.px(x, y, lit(KA('#2c3a33'), (fbm(x, y, 5, 2) - 0.5) * 0.14));
  for (let i = 0; i < 4; i++) { const y = 13 + i * 4; P.rect(5, y, 14 + (i * 5) % 9, 1, KA('#cfd6cf')); P.rect(28, y, 6, 1, KA('#f2d27a')); }
  P.px(34, 26, KA('#e08a8a')); P.px(35, 26, KA('#e08a8a'));
  const c = outlineSel(P.done()); pixText(c.getContext('2d'), 'MENÚ', 12, 6, '#f4f1e8');
  return c;
}
function windowInArt() {
  const P = painter(34, 30), fr = KA('#f1eadb');
  P.rect(0, 0, 34, 26, fr);
  for (let y = 2; y < 24; y++) for (let x = 2; x < 32; x++) P.px(x, y, mixC(KA('#a8d4ec'), KA('#d8eef8'), 1 - y / 24));
  // Blick auf die Straße: Haus gegenüber, Orangenbaum
  P.rect(18, 9, 14, 15, KA('#e3c27a')); P.rect(18, 7, 14, 2, KA('#b65a38')); P.rect(21, 12, 3, 5, KA('#3d5f86')); P.rect(27, 12, 3, 5, KA('#3d5f86')); P.rect(20, 12, 1, 5, KA('#4d6b45')); P.rect(24, 12, 1, 5, KA('#4d6b45'));
  canopy(P, 9, 17, 7, 6, treePal('#2a4322', '#3a5c2c', '#507a36', '#6f9844'), 4, 8, 2.5, 4);
  P.px(7, 16, KA('#e8892a')); P.px(11, 18, KA('#e8892a')); P.px(9, 14, KA('#e8892a'));
  P.rect(16, 2, 2, 22, fr); P.rect(2, 12, 30, 1, fr);
  P.rect(0, 24, 34, 3, KA('#d9d0c0')); P.rect(0, 26, 34, 1, KA('#a89e8c'));
  for (let i = 0; i < 6; i++) P.px(4 + i, 4 + i, KA('#ffffff'));
  return outlineSel(P.done());
}
function pictureArt() {
  const P = painter(20, 16);
  P.rect(0, 0, 20, 16, KA('#c9a227')); P.rect(1, 1, 18, 1, KA('#e8c858'));
  P.rect(2, 2, 16, 12, KA('#9fd0ec')); P.rect(2, 9, 16, 5, KA('#6aa84f')); P.ell(13, 5, 2, 2, KA('#f7d76b')); P.rect(4, 7, 5, 3, KA('#e8e2d6')); P.rect(4, 6, 5, 1, KA('#c2552f'));
  return outlineSel(P.done());
}
function cafeTableArt() {
  const P = painter(16, 20), m = KA('#efe9df'), ic = KA('#2b2a2e');
  P.ell(8, 6, 7, 3, lit(m, -0.18)); P.ell(8, 5, 7, 3, m); P.px(5, 4, KA('#ffffff')); P.px(6, 4, KA('#ffffff'));
  P.rect(7, 8, 2, 9, ic); P.rect(3, 17, 10, 2, ic); P.px(3, 17, lit(ic, 0.3));
  return outlineSel(P.done());
}
function chairArt() {
  const P = painter(12, 20), w = KA('#5e3a26'), wl = lit(w, 0.22), cane = KA('#c9a86a');
  P.rect(1, 1, 10, 2, w); P.rect(1, 1, 10, 1, wl); P.rect(1, 1, 2, 10, w); P.rect(9, 1, 2, 10, w);
  for (let y = 3; y < 9; y++) for (let x = 3; x < 9; x++) P.px(x, y, (x + y) & 1 ? cane : lit(cane, -0.15));
  P.rect(0, 10, 12, 3, wl); P.rect(0, 12, 12, 1, w);
  P.rect(1, 13, 1, 6, lit(w, -0.2)); P.rect(10, 13, 1, 6, lit(w, -0.3)); P.rect(5, 13, 1, 5, lit(w, -0.4));
  return outlineSel(P.done());
}
function plantArt() {
  const P = painter(22, 34), pot = KA('#d8cdb5');
  canopy(P, 11, 12, 10, 11, treePal('#2d4a24', '#3f6a30', '#5a8a3e', '#7aa650'), 8, 12, 3, 5);
  for (let y = 18; y < 24; y++) P.px(11, y, KA('#4a3a2a'));
  P.rect(4, 23, 14, 2, lit(pot, 0.2)); P.rect(5, 25, 12, 9, pot); P.rect(5, 25, 3, 9, lit(pot, 0.12)); P.rect(14, 25, 3, 9, lit(pot, -0.2));
  return outlineSel(P.done());
}
function fridgeArt() {
  const P = painter(16, 32), s = KA('#e9ecee');
  P.rect(0, 0, 16, 32, s); P.rect(0, 0, 16, 2, KA('#ffffff')); P.rect(13, 0, 3, 32, lit(s, -0.22)); P.rect(0, 30, 16, 2, lit(s, -0.35));
  for (let y = 4; y < 28; y++) for (let x = 2; x < 12; x++) P.px(x, y, mixC(KA('#9ec4d4'), KA('#d4eaf2'), (x + y) % 9 < 2 ? 0.7 : 0.15));
  for (let r = 0; r < 3; r++) { P.rect(2, 11 + r * 7, 10, 1, KA('#a9b0b6')); for (let i = 0; i < 4; i++) P.rect(3 + i * 2 + (i > 1 ? 1 : 0), 7 + r * 7, 1, 4, KA(['#c8442f', '#f2c33c', '#3f8a3e', '#e8892a'][(i + r) % 4])); }
  P.rect(12, 8, 1, 12, KA('#7a8086'));
  P.rect(2, 1, 10, 2, KA('#c8442f'));
  return outlineSel(P.done());
}
