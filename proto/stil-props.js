'use strict';
// ---------- Bäume ----------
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
function planeTree(seed) {
  const P = painter(104, 112), r = rng(seed);
  const barkA = KA('#a89c78'), barkB = KA('#6f7050'), barkC = KA('#cfc6a6');
  for (let y = 44; y < 110; y++) {
    const w = 12 + (y > 100 ? (y - 100) : 0);
    for (let x = 52 - (w >> 1); x < 52 + (w >> 1); x++) {
      const n = vnoise(x, y, 3.5, 7), c = n < 0.38 ? barkB : n > 0.7 ? barkC : barkA;
      P.px(x, y, lit(c, x < 49 ? 0.06 : x > 54 ? -0.28 : 0));
    }
  }
  for (let i = 0; i < 14; i++) { P.px(50 - i, 58 - i, barkA); P.px(50 - i, 59 - i, barkB); P.px(54 + i, 56 - i, barkB); P.px(55 + i, 56 - i, lit(barkB, -0.2)); }
  canopy(P, 52, 44, 49, 40, treePal('#2f4825', '#46663a', '#628544', '#86a65a'), seed, 50, 7, 12);
  return outlineSel(P.done());
}
// ---------- Straßenmöbel ----------
function lanternArt() { // Farola im Stil des 19. Jh.
  const P = painter(16, 52), L = painter(16, 52), ic = KA('#2b2a2e'), il = KA('#55545a'), gl = KA('#e9dfb8');
  P.rect(3, 46, 10, 5, ic); P.rect(3, 46, 10, 1, il); P.rect(3, 46, 1, 5, il);
  P.rect(5, 41, 6, 5, ic); P.rect(5, 41, 1, 5, il);
  P.rect(7, 16, 2, 25, ic); P.rect(7, 16, 1, 25, il);
  P.rect(6, 31, 4, 2, ic); P.px(6, 31, il); P.rect(6, 20, 4, 2, ic); P.px(6, 20, il);
  P.rect(4, 15, 8, 2, ic); P.rect(4, 15, 8, 1, il);
  for (let y = 6; y < 15; y++) { const w = Math.round(10 - (y - 6) * 0.45), x0 = 8 - (w >> 1); P.rect(x0, y, w, 1, gl); L.rect(x0, y, w, 1, KA('#fff1bf')); P.px(x0, y, ic); P.px(x0 + w - 1, y, ic); P.px(8, y, ic); L.clear(x0, y); L.clear(x0 + w - 1, y); L.clear(8, y); }
  for (let x = 4; x < 12; x++) P.px(x, 9, lit(gl, -0.1));
  P.rect(2, 4, 12, 2, ic); P.rect(3, 3, 10, 1, il); P.rect(5, 2, 6, 1, ic); P.rect(7, 0, 2, 2, ic);
  return { c: outlineSel(P.done()), light: L.done() };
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
function tablesArt() { // Bistrotisch mit zwei Stühlen
  const P = painter(34, 24), m = KA('#ece6da'), md = lit(m, -0.2), ic = KA('#2b2a2e'), ch = KA('#7a4d30'), chl = lit(ch, 0.2), cane = KA('#c9a86a');
  const chair = (x, flip) => {
    P.rect(x, 4, 7, 2, ch); P.rect(x, 4, 7, 1, chl);
    for (let y = 6; y < 12; y++) { P.px(x, y, ch); P.px(x + 6, y, ch); for (let i = 1; i < 6; i++) P.px(x + i, y, (i + y) & 1 ? cane : lit(cane, -0.15)); }
    P.rect(x - 1, 12, 9, 2, chl); P.rect(x - 1, 14, 9, 1, ch);
    P.rect(x, 15, 1, 8, ch); P.rect(x + 6, 15, 1, 8, ch); P.rect(x + 3, 15, 1, 7, lit(ch, -0.3));
  };
  chair(1, 0); chair(26, 1);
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
function fruitStand() {
  const P = painter(70, 26), wd = KA('#8a6440'), wl = lit(wd, 0.2), wdd = lit(wd, -0.3);
  const crate = (x, y, hex, kind) => {
    const f = KA(hex), fl = lit(f, 0.32), fd = lit(f, -0.28);
    P.rect(x, y + 4, 16, 8, wd); P.rect(x, y + 4, 16, 1, wl); P.rect(x, y + 8, 16, 1, wdd); P.rect(x, y + 11, 16, 1, wdd);
    for (let i = 0; i < 7; i++) for (let j = 0; j < 2; j++) {
      const fx = x + 1 + i * 2 + (j & 1), fy = y + 1 + j * 2;
      if (kind === 'leaf') { P.rect(fx, fy, 2, 3, f); P.px(fx, fy, fl); }
      else { P.px(fx, fy, fl); P.px(fx + 1, fy, f); P.px(fx, fy + 1, f); P.px(fx + 1, fy + 1, fd); }
    }
  };
  P.rect(2, 12, 66, 2, wl); P.rect(2, 14, 66, 10, wd); P.rect(4, 23, 3, 3, wdd); P.rect(63, 23, 3, 3, wdd);
  crate(2, 0, '#e98a2a'); crate(19, 0, '#e8c53a'); crate(36, 0, '#c33a2a'); crate(53, 0, '#7da23a');
  crate(10, 10, '#6c3b6a'); crate(27, 10, '#6f9a3a', 'leaf'); crate(44, 10, '#e2622a');
  const tag = KA('#f1ece0'); for (const tx of [12, 46]) { P.rect(tx, 17, 7, 4, tag); P.px(tx + 1, 18, KA('#3a3a3a')); P.px(tx + 3, 18, KA('#3a3a3a')); P.px(tx + 4, 19, KA('#3a3a3a')); }
  return outlineSel(P.done());
}
function plantPot(seed, big) {
  const W = big ? 22 : 14, H = big ? 32 : 18, P = painter(W, H), pot = KA('#b8623c');
  const py = H - (big ? 9 : 6);
  canopy(P, W / 2, big ? 11 : 6, big ? 10 : 6, big ? 10 : 5, treePal('#2d4a24', '#3f6a30', '#5a8a3e', '#7aa650'), seed, big ? 12 : 6, 3, big ? 5 : 3.5);
  if (big) for (let y = 18; y < py; y++) P.px(W / 2, y, KA('#6a4a34'));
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
function pigeonArt(f) {
  const P = painter(9, 7), b = KA('#9aa0a6'), d = KA('#6c7279'), n = KA('#5f8f7c'), w = KA('#c9ccd0');
  P.ell(5, 4, 3, 1.6, b); P.rect(5, 3, 3, 1, d); P.rect(6, 4, 2, 1, w); P.rect(7, 4, 2, 1, d);
  const hy = f === 1 ? 4 : 1;
  P.rect(1, hy, 2, 2, b); P.px(2, hy + 1, n); P.px(0, hy + 1, KA('#c99a8a')); P.px(1, hy, KA('#2a2a2a'));
  if (f !== 1) P.px(2, 3, n);
  P.px(4, 6, KA('#d08a8a')); P.px(6, 6, KA('#d08a8a'));
  return outlineSel(P.done());
}
function catArt(f) { // schlafende Katze, eingerollt
  const P = painter(15, 8), o = KA('#d4873c'), od = lit(o, -0.25), ol = lit(o, 0.25);
  P.ell(8, 5, 5.5, 2.6, o); P.rect(5, 3, 6, 1, ol); P.rect(4, 7, 9, 1, od);
  for (let x = 6; x < 12; x += 2) { P.px(x, 4, od); P.px(x + 1, 5, od); }
  P.ell(3, 5, 2.4, 2, o); P.px(1, 2, o); P.px(1, 3, o); P.px(4, 2, o); P.px(4, 3, o); P.px(2, 2 + 1, ol);
  P.px(2, 5, KA('#3a2418')); P.px(4, 5, KA('#3a2418')); P.px(3, 6, KA('#c98a8a'));
  P.rect(5, 8 - 1, 8, 1, od); P.px(13, 6 - f, o); P.px(12, 7, o); P.px(14, 5 - f, od);
  return outlineChar(P.done());
}
// ---------- Brunnen ----------
function fountainArt(fr) {
  const P = painter(74, 66), L = null;
  const st = KA('#cdbb98'), stl = lit(st, 0.18), std = lit(st, -0.22), stdd = lit(st, -0.4), moss = KA('#5d6e34');
  const wa = KA('#3f7f8f'), wad = KA('#2f5f70'), wal = KA('#8cc2c8'), wah = KA('#d4ecea');
  const cx = 37, cy = 40, RX = 33, RY = 17, H = 8;
  // Außenwand (Vorderseite)
  for (let x = cx - RX; x <= cx + RX; x++) {
    const dx = (x - cx) / RX, yTop = cy + Math.round(RY * Math.sqrt(Math.max(0, 1 - dx * dx)));
    for (let y = yTop; y < yTop + H; y++) {
      let c = lit(st, -0.06 - dx * 0.12);
      const seg = Math.floor((Math.asin(Math.max(-1, Math.min(1, dx))) + 1.6) * 4.2);
      const segP = Math.floor((Math.asin(Math.max(-1, Math.min(1, (x + 1 - cx) / RX))) + 1.6) * 4.2);
      if (seg !== segP) c = std;
      if (y === yTop) c = stl; else if (y === yTop + H - 1) c = stdd;
      if (GRIT() > 0.5 && y > yTop + H - 4 && hash2(x, y, 4) < 0.35) c = moss;
      P.px(x, y, c);
    }
  }
  // Rand (Oberseite)
  P.ell(cx, cy, RX, RY, st);
  for (let y = -RY; y <= RY; y++) for (let x = -RX; x <= RX; x++) { const e = (x * x) / (RX * RX) + (y * y) / (RY * RY); if (e <= 1 && e > 0.72) P.px(cx + x, cy + y, y < -2 ? lit(st, 0.12) : y > 6 ? lit(st, -0.06) : st); }
  // Wasser
  const rx = RX - 5, ry = RY - 4;
  for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) {
    const e = (x * x) / (rx * rx) + (y * y) / (ry * ry); if (e > 1) continue;
    let c = y < -ry + 3 ? wad : wa;
    const rp = Math.sin(Math.hypot(x, y * 1.9) * 0.9 - fr * 1.3);
    if (rp > 0.86 && hash2(x, y, fr) < 0.7) c = wal;
    if (e > 0.86 && y > 0) c = lit(wa, 0.1);
    P.px(cx + x, cy + y, c);
  }
  // Innenkante (Schatten der Rückwand)
  for (let x = -rx; x <= rx; x++) { const y = -Math.round(ry * Math.sqrt(1 - (x * x) / (rx * rx))); P.px(cx + x, cy + y, stdd); P.px(cx + x, cy + y + 1, lit(wad, -0.15)); }
  // Säule und obere Schale
  for (let y = cy - 22; y < cy + 2; y++) for (let x = cx - 3; x <= cx + 3; x++) P.px(x, y, x < cx - 1 ? stl : x > cx + 1 ? std : st);
  P.rect(cx - 5, cy - 2, 11, 3, std); P.rect(cx - 5, cy - 2, 11, 1, st);
  const by = cy - 24;
  P.ell(cx, by + 2, 13, 4, std); P.ell(cx, by, 13, 4, st); P.ell(cx, by, 11, 3, wa); for (let x = -10; x <= 10; x++) P.px(cx + x, by - 2, wad);
  P.ell(cx, by + 4, 12, 1, stdd);
  for (let y = by - 12; y < by; y++) P.rect(cx - 1, y, 3, 1, y < by - 10 ? stl : st); P.px(cx - 1, by - 13, stl);
  // Wasserstrahlen (animiert)
  for (let i = 0; i < 7; i++) {
    const t = ((i + fr * 0.7) % 7) / 7;
    for (const s of [-1, 1]) { const x = cx + s * Math.round(2 + t * 11), y = by - 13 + Math.round(t * t * 12 - t * 2); P.px(x, y, wah); if (i % 2) P.px(x, y + 1, wal); }
  }
  for (const s of [-1, 1]) for (let y = by + 3; y < cy - 4; y++) if ((y + fr) % 3) P.px(cx + s * 12, y, wal);
  return outlineSel(P.done());
}
function tilePit(P, x, y) { // Baumscheibe mit Gitter
  const s = KA('#6a4c36'), ir = KA('#3a383c'), rim = KA('#b9aa90');
  for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) {
    let c = (Math.abs(i) === 8 || Math.abs(j) === 8) ? (i === -8 || j === -8 ? lit(rim, 0.1) : lit(rim, -0.2)) : (hash2(x + i, y + j, 4) < 0.3 ? lit(s, -0.15) : s);
    if (Math.abs(i) < 8 && Math.abs(j) < 8 && Math.abs(i) > 2 && (i + j * 3) % 3 === 0) c = ir;
    P.px(x + i, y + j, c);
  }
}
