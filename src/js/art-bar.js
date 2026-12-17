'use strict';
// =====================================================================
// Block 9: Grafik für die Bar „El Farolillo" – Fassade, Theke, Bühne,
// Musikbox, Girlanden, Getränke und Tapas
// =====================================================================

// ---------- Fassade (8 × 8 Kacheln) · closed: Rollläden unten ----------
function barArt(W, H, seed, o = {}) {
  const P = painter(W, H), L = painter(W, H), signs = [], lamps = [], chimneys = [], closed = !!o.closed;
  const pal = { wall: '#e9c98e', shut: '#3e6b4a', roof: '#a94a2c' };
  const nUp = 2, eave = H - 42 - nUp * 30, top = eave + 3;
  roof(P, 0, W, Math.round(eave * 0.24), eave, pal.roof, seed + 11);
  chimneys.push(chimney(P, Math.round(W * 0.3), Math.round(eave * 0.32), Math.round(eave * 0.62), pal.wall));
  facade(P, 0, W, top, pal.wall, seed + 21, 0, { patch: 0.78 });
  const cxs = [22, 64, 106], gy = H - 42;
  for (let k = 0; k < nUp; k++) {
    const fy = gy - (nUp - k) * 30 + 3;
    for (let i = 0; i < 3; i++) balconyWin(P, L, cxs[i] - 6, fy, 13, 20, { shut: pal.shut, balcony: k === nUp - 1 || i === 1, flowers: ['#d8336a', '#f2c94c', '#c8352c'][(i + k) % 3], unlit: (i + k * 2) % 3 === 1 });
    band(P, 0, W, gy - (nUp - k - 1) * 30 - 2, pal.wall);
  }
  // Schild aus Holz mit Goldrand, an beiden Enden ein roter Farolillo
  const wd = KA('#4a2418'), gold = KA('#e2b04a');
  P.rect(4, H - 45, W - 8, 13, lit(wd, -0.25)); P.rect(5, H - 44, W - 10, 11, wd); P.rect(5, H - 44, W - 10, 1, lit(wd, 0.2));
  P.rect(6, H - 43, W - 12, 1, gold); P.rect(6, H - 35, W - 12, 1, lit(gold, -0.2));
  for (const lx of [12, W - 13]) { P.rect(lx, H - 42, 1, 1, KA('#2a1a14')); P.ell(lx, H - 39, 2.4, 2.6, KA('#d8362a')); P.px(lx - 1, H - 40, KA('#ff8a6a')); P.rect(lx - 1, H - 37, 3, 1, KA('#2a1a14')); L.ell(lx, H - 39, 2, 2, KA('#ffb08a')); }
  signs.push({ x: Math.round(W / 2 - textW('EL FAROLILLO') / 2), y: H - 42, col: '#f2c94c', text: 'EL FAROLILLO' });
  // Ladenfront: weinroter Holzrahmen, zwei Fenster, Glastür (Kachel 3)
  const fr = KA('#7a2c24'), frl = lit(fr, 0.2), frd = lit(fr, -0.32);
  P.rect(2, H - 32, W - 4, 30, fr); P.rect(2, H - 32, W - 4, 1, frl); P.rect(2, H - 32, 1, 30, frl); P.rect(W - 3, H - 32, 1, 30, frd);
  const win = (x, w) => {
    P.rect(x - 1, H - 29, w + 2, 22, frd);
    if (closed) { // Rollladen
      for (let y = H - 28; y < H - 8; y++) for (let i = 0; i < w; i++) P.px(x + i, y, (y & 1) ? KA('#8c949a') : KA('#a7aeb2'));
      P.rect(x, H - 28, w, 1, KA('#5e666c'));
      return;
    }
    glass(P, L, x, H - 28, w, 20, { dark: '#4a2a1e', dark2: '#6e3e26', lampA: '#ffd890', lampB: '#f09a50' });
    // Leute drinnen (Silhouetten) und Flaschen
    const r = rng(seed + x);
    for (let i = 4; i < w - 4; i += 9 + Math.floor(r() * 4)) {
      const hx = x + i, hy = H - 20 + Math.floor(r() * 3), sc = KA('#3a2018');
      P.ell(hx, hy, 2.2, 2.4, sc); P.rect(hx - 3, hy + 3, 7, H - 8 - hy - 3, sc);
      for (let yy = hy - 2; yy < H - 8; yy++) for (let xx = hx - 3; xx <= hx + 3; xx++) L.clear(xx, yy);
    }
    for (let i = 2; i < w - 2; i += 3) P.rect(x + i, H - 27, 1, 3, KA(['#3f7a3a', '#b8742a', '#e8e0c8', '#8a2a2a'][(i / 3 | 0) % 4]));
    P.rect(x, H - 24, w, 1, KA('#5a3020'));
  };
  win(6, 36); win(70, 52);
  // Tür
  P.rect(46, H - 31, 20, 29, frd);
  if (closed) { for (let y = H - 30; y < H - 2; y++) for (let i = 0; i < 16; i++) P.px(48 + i, y, (y & 1) ? KA('#8c949a') : KA('#a7aeb2')); P.rect(54, H - 6, 4, 1, KA('#3a3a3a')); }
  else {
    glass(P, L, 48, H - 29, 16, 22, { dark: '#4a2a1e', dark2: '#6e3e26', lampA: '#ffe0a0', lampB: '#f0a050' });
    bar(P, L, 48, H - 18, 16, 1, fr); bar(P, L, 55, H - 29, 2, 22, fr);
    P.px(53, H - 16, gold); P.px(58, H - 16, gold);
    // kleines Schild „abierto": grün
    P.rect(51, H - 27, 10, 5, KA('#2f6a4f')); P.rect(51, H - 27, 10, 1, KA('#5aa07a'));
    for (let i = 52; i < 60; i += 2) P.px(i, H - 25, KA('#e8f0d8'));
  }
  P.rect(46, H - 7, 20, 5, frd); P.rect(47, H - 6, 18, 1, lit(fr, -0.1));
  // Girlande mit Papierlaternen unter dem Schild
  for (let x = 4; x < W - 4; x++) P.px(x, H - 31 + Math.round(Math.sin((x - 4) / (W - 8) * Math.PI * 4) * 0.8 + 0.8), KA('#2a1a14'));
  const lc = ['#d8362a', '#f2c23c', '#3f9a5a', '#f4efe2', '#3f6ac8'];
  for (let i = 0, x = 8; x < W - 6; x += 9, i++) {
    const y = H - 30 + Math.round(Math.sin((x - 4) / (W - 8) * Math.PI * 4) * 0.8 + 0.8), c = KA(lc[i % 5]);
    P.rect(x - 1, y + 1, 3, 4, c); P.px(x - 1, y + 1, lit(c, 0.3)); P.px(x, y, KA('#2a1a14')); P.px(x, y + 5, lit(c, -0.3));
    if (!closed) L.rect(x - 1, y + 1, 3, 4, lit(c, 0.45));
  }
  if (!closed) lamps.push({ x: 30, y: H - 28, r: 22 }, { x: 96, y: H - 28, r: 22 });
  plinth(P, 0, W, 3, '#5a2a1e', 6);
  climber(P, W - 4, H - 4, top + 28, '#c8326a', seed + 7);
  const c = P.done(); paintSigns(c, signs);
  return { frames: [c], lights: [L.done()], lamps, spills: closed ? [] : [[6, 36], [48, 16], [70, 52]], chimneys, door: [3] };
}

// ---------- Theke: Marmorplatte, Holzfront mit Kassetten, Messingstange ----------
function barraArt(wT) {
  const w = wT * 16, P = painter(w, 30);
  const mb = KA('#ddd6c8'), wd = KA('#5a3020'), wl = lit(wd, 0.18), wdd = lit(wd, -0.32), br = KA('#d9a840');
  for (let y = 0; y < 6; y++) for (let x = 0; x < w; x++) { let c = lit(mb, (fbm(x, y, 6, 7) - 0.5) * 0.14); if (Math.abs(vnoise(x, y * 2, 5, 11) - 0.5) < 0.03) c = lit(c, -0.14); if (y === 0) c = lit(c, 0.18); if (y === 5) c = lit(c, -0.25); P.px(x, y, c); }
  P.rect(0, 6, w, 22, wd); P.rect(0, 6, w, 1, wdd);
  for (let x = 3; x < w - 12; x += 16) { P.rect(x, 9, 12, 12, wdd); P.rect(x + 1, 10, 10, 10, wl); P.rect(x + 2, 11, 8, 8, wd); P.rect(x + 2, 11, 8, 1, lit(wd, -0.15)); }
  P.rect(0, 23, w, 1, lit(br, 0.3)); P.rect(0, 24, w, 1, br); P.rect(0, 25, w, 1, lit(br, -0.35));
  for (let x = 8; x < w; x += 24) { P.rect(x, 22, 1, 4, KA('#6a5020')); }
  P.rect(0, 26, w, 4, wdd);
  return outlineSel(P.done());
}
// Zapfhahn mit zwei Hähnen und Abtropfblech
function grifoArt() {
  const P = painter(16, 20), ch = KA('#c9ced3'), chl = lit(ch, 0.3), chd = lit(ch, -0.32);
  P.rect(6, 3, 4, 13, ch); P.rect(6, 3, 1, 13, chl); P.rect(9, 3, 1, 13, chd);
  P.rect(2, 4, 12, 3, ch); P.rect(2, 4, 12, 1, chl); P.rect(2, 6, 12, 1, chd);
  for (const x of [3, 11]) { P.rect(x, 7, 2, 3, chd); P.rect(x - 1, 0, 4, 4, KA('#2a1a1f')); P.rect(x, 0, 2, 1, KA('#d8362a')); }
  P.rect(6, 8, 4, 4, KA('#f2c23c')); P.px(7, 9, KA('#d8362a')); P.px(8, 10, KA('#d8362a'));
  P.rect(1, 16, 14, 3, chd); P.rect(1, 16, 14, 1, ch); for (let x = 2; x < 14; x += 2) P.px(x, 17, KA('#5a6066'));
  return outlineSel(P.done());
}
// Tapas-Vitrine auf der Theke
function vitrinaTapasArt() {
  const P = painter(34, 16), gl = KA('#cfe6ee'), ch = KA('#b9bfc4');
  P.rect(0, 13, 34, 3, ch); P.rect(0, 13, 34, 1, lit(ch, 0.3));
  for (let y = 1; y < 13; y++) for (let x = 1; x < 33; x++) P.px(x, y, mixC(gl, KA('#ffffff'), (x + y) % 13 < 2 ? 0.6 : 0.05), 0.55);
  P.rect(1, 0, 32, 1, ch); P.rect(0, 0, 1, 13, ch); P.rect(33, 0, 1, 13, ch); P.rect(1, 6, 32, 1, lit(ch, 0.2));
  const tray = (x, y, food) => { P.rect(x, y + 3, 7, 1, KA('#f4f1ea')); food(x, y); };
  tray(3, 2, (x, y) => { P.rect(x + 1, y + 1, 5, 2, KA('#f2c94c')); P.rect(x + 1, y + 1, 5, 1, KA('#d9a23a')); });
  tray(12, 2, (x, y) => { for (const i of [0, 2, 4]) { P.rect(x + i, y + 1, 2, 2, KA('#b8743a')); P.px(x + i, y + 1, KA('#d89a5a')); } });
  tray(21, 2, (x, y) => { for (const i of [0, 2, 4]) P.rect(x + i, y, 1, 3, KA('#e8eef0')); P.px(x + 3, y + 1, KA('#6aa84f')); });
  tray(3, 8, (x, y) => { for (const i of [0, 2, 4]) { P.rect(x + i, y + 1, 2, 2, KA('#4f8a34')); P.px(x + i, y + 1, KA('#7ab850')); } });
  tray(12, 8, (x, y) => { P.ell(x + 3, y + 2, 3, 1.4, KA('#efe2c0')); P.px(x + 2, y + 1, KA('#e0463a')); });
  tray(21, 8, (x, y) => { for (const i of [0, 3]) { P.rect(x + i, y + 1, 3, 2, KA('#c84a3a')); P.px(x + i + 1, y + 1, KA('#f0d8b0')); } });
  return outlineSel(P.done());
}
// Flaschenregal an der Rückwand mit Spiegel
function botelleroArt(wT) {
  const w = wT * 16, P = painter(w, 32), wd = KA('#4a2a1c'), wl = lit(wd, 0.2);
  P.rect(0, 0, w, 32, lit(wd, -0.2));
  for (let y = 2; y < 30; y++) for (let x = 2; x < w - 2; x++) P.px(x, y, mixC(KA('#5a6a70'), KA('#9aa8ac'), ((x + y * 2) % 23) / 23 * 0.5 + 0.1));
  const r = rng(77 + wT), cols = ['#3f7a3a', '#b8742a', '#e8e0c8', '#8a2a2a', '#2a4a3a', '#d9b24a', '#6a3a6a', '#c8d8d0'];
  for (const sy of [11, 21, 30]) {
    P.rect(0, sy, w, 2, wl); P.rect(0, sy + 1, w, 1, wd);
    if (sy === 30) break;
    for (let x = 3; x < w - 3; x += 3 + Math.floor(r() * 2)) {
      const c = KA(cols[Math.floor(r() * cols.length)]), h = 6 + Math.floor(r() * 3);
      P.rect(x, sy - h, 2, h, c); P.px(x, sy - h - 1, lit(c, -0.3)); P.px(x, sy - h + 2, lit(c, 0.35)); if (r() < 0.5) P.px(x + 1, sy - 3, KA('#f4efe2'));
    }
  }
  P.rect(0, 0, w, 2, wl);
  return outlineSel(P.done());
}
// Schiefertafel mit Tapas (3 Kacheln)
function pizarraTapasArt() {
  const P = painter(46, 30), w = KA('#6a4428'), b = KA('#2c3330'), chk = KA('#e9e6dc'), yel = KA('#f2c94c');
  P.rect(0, 0, 46, 30, w); P.rect(0, 0, 46, 1, lit(w, 0.25)); P.rect(2, 2, 42, 26, b);
  for (const [y, x0, l, c] of [[10, 4, 16, chk], [14, 4, 20, chk], [18, 4, 14, chk], [22, 4, 18, chk], [10, 26, 14, chk], [14, 26, 12, chk], [18, 26, 15, chk], [22, 26, 10, chk]]) for (let i = 0; i < l; i++) if (hash2(i + x0, y, 5) > 0.22) P.px(x0 + i, y, c);
  for (const [y, x] of [[10, 22], [14, 38], [18, 42], [22, 37]]) { P.px(x, y, yel); P.px(x + 1, y, yel); }
  const c = outlineSel(P.done()), g = c.getContext('2d');
  pixText(g, 'TAPAS', 12, 4, '#f2c94c');
  return c;
}
// Plakate: 0 Salsa (Do), 1 Noche mexicana (Fr), 2 Fiesta (Sa)
function cartelBarArt(v) {
  const P = painter(18, 26), bgs = ['#c8352c', '#2f8a4f', '#5a3a8a'], bg = KA(bgs[v]), fg = KA('#f4ecd8');
  P.rect(0, 0, 18, 26, bg); P.rect(0, 0, 18, 1, lit(bg, 0.3)); P.rect(0, 25, 18, 1, lit(bg, -0.3));
  if (v === 0) { // Tanzpaar
    const s = KA('#2a1a1f'); P.ell(6, 9, 1.6, 1.6, s); P.rect(5, 11, 3, 6, s); P.rect(4, 17, 2, 4, s); P.rect(7, 17, 2, 4, s);
    P.ell(12, 8, 1.6, 1.6, s); P.rect(11, 10, 3, 5, s); P.rect(10, 15, 5, 3, KA('#f2c94c')); P.rect(11, 18, 1, 3, s); P.rect(13, 18, 1, 3, s); P.rect(8, 12, 3, 1, s);
  } else if (v === 1) { // Papel picado und Gitarre
    const pc = ['#e8508a', '#f2c23c', '#3f9ad0', '#f08a3a'];
    for (let i = 0; i < 4; i++) { P.rect(1 + i * 4, 2, 4, 5, KA(pc[i])); P.px(2 + i * 4, 4, bg); P.px(3 + i * 4, 4, bg); }
    P.ell(9, 16, 4, 3.4, KA('#c8843a')); P.ell(9, 16, 1.2, 1.2, KA('#3a2414')); P.rect(9, 7, 1, 8, KA('#6a4428')); P.rect(8, 6, 3, 2, KA('#3a2414'));
  } else { // Discokugel und Noten
    P.ell(9, 10, 4.5, 4.5, KA('#c9ced3')); for (let y = 6; y < 15; y += 2) for (let x = 5; x < 14; x += 2) P.px(x + (y & 2 ? 1 : 0), y, KA('#ffffff'));
    P.rect(9, 0, 1, 5, KA('#2a1a1f')); P.rect(3, 15, 1, 4, fg); P.rect(3, 18, 2, 1, fg); P.rect(14, 14, 1, 4, fg); P.rect(13, 17, 2, 1, fg);
  }
  const c = outlineSel(P.done()), g = c.getContext('2d');
  pixText(g, ['JUE', 'VIE', 'SÁB'][v], 3, 20, '#f4ecd8');
  return c;
}
// Bühne (flach, 6 × 2 Kacheln) mit Mikrofon und Lichtern
function escenarioArt() {
  const P = painter(96, 32), wd = KA('#7a4a2c'), wl = lit(wd, 0.16), wdd = lit(wd, -0.32);
  for (let y = 0; y < 26; y++) for (let x = 0; x < 96; x++) { let c = (y % 5 === 0) ? wdd : lit(wd, (hash2(Math.floor((x + (Math.floor(y / 5) * 13)) / 24), Math.floor(y / 5), 9) - 0.5) * 0.18); if ((x + Math.floor(y / 5) * 13) % 24 === 0) c = lit(c, -0.25); P.px(x, y, c); }
  P.rect(0, 0, 96, 1, wl);
  P.rect(0, 26, 96, 6, wdd); P.rect(0, 26, 96, 1, lit(wdd, 0.2));
  for (let x = 4; x < 96; x += 12) { P.rect(x, 28, 3, 2, KA('#f2c94c')); P.px(x + 1, 28, KA('#fff4c8')); }
  // Mikrofonständer rechts
  const ic = KA('#2b2a2e'); P.rect(78, 4, 1, 16, ic); P.rect(75, 20, 7, 1, ic); P.rect(77, 2, 3, 3, KA('#5a5a60')); P.px(78, 2, KA('#9a9aa0'));
  // Kabel
  for (let x = 79; x < 92; x++) P.px(x, 21 + Math.round(Math.sin(x * 0.6)), ic);
  return P.done();
}
// Lautsprecherbox
function altavozArt() {
  const P = painter(14, 26), b = KA('#2a2628'), bl = lit(b, 0.18);
  P.rect(0, 0, 14, 26, b); P.rect(0, 0, 14, 1, bl); P.rect(0, 0, 1, 26, bl);
  P.ell(7, 7, 3.5, 3.5, KA('#4a4448')); P.ell(7, 7, 1.5, 1.5, KA('#1a1618'));
  P.ell(7, 18, 5, 5, KA('#4a4448')); P.ell(7, 18, 2.4, 2.4, KA('#1a1618')); P.px(6, 17, KA('#6a6468'));
  return outlineSel(P.done());
}
// Musikbox (Gramola), 3 Bilder: Lichter wandern
function gramolaArt(f) {
  const P = painter(18, 32), wd = KA('#7a3a24'), wl = lit(wd, 0.22), ch = KA('#d9d4c8');
  P.rect(1, 8, 16, 24, wd); P.ell(9, 8, 8, 7, wd); P.rect(1, 8, 1, 24, wl); P.rect(16, 8, 1, 24, lit(wd, -0.3));
  const cols = ['#e0463a', '#f2c23c', '#3fae6a', '#3f8ad8', '#c84ad0'];
  for (let i = 0; i < 13; i++) { const a = Math.PI * (i / 12), x = 9 - Math.cos(a) * 7, y = 9 - Math.sin(a) * 6; P.px(x, y, KA(cols[(i + f) % 5])); P.px(x, y + 1, lit(KA(cols[(i + f) % 5]), -0.2)); }
  for (const x of [2, 15]) for (let y = 10; y < 30; y++) P.px(x, y, KA(cols[(Math.floor(y / 3) + f) % 5]));
  P.ell(9, 10, 5, 4, KA('#2a1a1f')); P.ell(9, 10, 4, 3, KA('#3a3040')); P.ell(9, 10, 1, 1, KA('#f2c23c'));
  P.rect(4, 15, 10, 4, ch); for (let x = 5; x < 13; x += 2) P.px(x, 16, KA('#7a7a80')); P.rect(4, 18, 10, 1, KA('#a9a49a'));
  P.rect(4, 21, 10, 8, KA('#3a2a22')); for (let y = 22; y < 29; y += 2) P.rect(5, y, 8, 1, KA('#b9a070'));
  P.rect(0, 30, 18, 2, lit(wd, -0.35));
  return outlineSel(P.done());
}
// Weinfass als Stehtisch
function barrilArt() {
  const P = painter(18, 26), wd = KA('#8a5432'), wl = lit(wd, 0.2), wdd = lit(wd, -0.3), ir = KA('#3a3436');
  P.ell(9, 3, 8.5, 2.6, lit(wd, 0.1)); P.ell(9, 3, 7.5, 1.8, wl);
  for (let y = 5; y < 25; y++) { const bulge = Math.round(Math.sin((y - 5) / 20 * Math.PI) * 1.5); for (let x = 2 - bulge; x < 16 + bulge; x++) P.px(x, y, (x % 4 === 0) ? wdd : (x < 5 ? wl : x > 13 ? wdd : wd)); }
  for (const y of [8, 21]) { const bulge = Math.round(Math.sin((y - 5) / 20 * Math.PI) * 1.5); P.rect(2 - bulge, y, 14 + bulge * 2, 2, ir); P.rect(2 - bulge, y, 14 + bulge * 2, 1, lit(ir, 0.3)); }
  P.rect(0, 2, 18, 3, KA('#6a3e22')); P.rect(0, 2, 18, 1, KA('#a8744a'));
  return outlineSel(P.done());
}
// Terrasse: Fass mit zwei Hockern (2 Kacheln)
function terrazaBarArt() {
  const P = painter(34, 26), wd = KA('#8a5432'), wl = lit(wd, 0.2), wdd = lit(wd, -0.3), ir = KA('#3a3436'), st = KA('#2b2a2e');
  const stool = x => { P.rect(x, 9, 7, 2, KA('#7a2c24')); P.rect(x, 9, 7, 1, KA('#a84a3a')); P.rect(x + 1, 11, 1, 13, st); P.rect(x + 5, 11, 1, 13, st); P.rect(x + 1, 18, 5, 1, st); };
  stool(0); stool(27);
  for (let y = 6; y < 25; y++) for (let x = 10; x < 24; x++) P.px(x, y, (x % 4 === 0) ? wdd : (x < 13 ? wl : x > 21 ? wdd : wd));
  for (const y of [9, 21]) { P.rect(10, y, 14, 2, ir); P.rect(10, y, 14, 1, lit(ir, 0.3)); }
  P.rect(8, 3, 18, 3, KA('#6a3e22')); P.rect(8, 3, 18, 1, KA('#a8744a'));
  // Kerzenglas
  P.rect(16, 0, 3, 3, KA('#f2c94c')); P.px(17, 0, KA('#fff4c8'));
  return outlineSel(P.done());
}
// Girlanden an der Wand: Papierlaternen (Farolillos) und Papel picado
function farolillosArt(wT) {
  const w = wT * 16, P = painter(w, 14), cs = ['#d8362a', '#f2c23c', '#3f9a5a', '#f4efe2', '#3f6ac8'];
  const yAt = x => 2 + Math.round(Math.sin((x % 32) / 32 * Math.PI) * 3);
  for (let x = 0; x < w; x++) P.px(x, yAt(x), KA('#2a1a14'));
  for (let i = 0, x = 5; x < w - 2; x += 8, i++) {
    const y = yAt(x), c = KA(cs[i % 5]);
    P.px(x, y + 1, KA('#2a1a14')); P.ell(x, y + 5, 2.6, 3.2, c); P.px(x - 1, y + 3, lit(c, 0.35)); P.rect(x - 2, y + 5, 5, 1, lit(c, -0.2)); P.rect(x - 1, y + 9, 3, 1, KA('#2a1a14'));
  }
  return P.done();
}
function papelPicadoArt(wT) {
  const w = wT * 16, P = painter(w, 14), cs = ['#e8508a', '#f2a23c', '#f2d23c', '#4fb86a', '#3f9ad0', '#9a5ad0'];
  const yAt = x => 1 + Math.round(Math.sin((x % 48) / 48 * Math.PI) * 2);
  for (let x = 0; x < w; x++) P.px(x, yAt(x), KA('#3a2a24'));
  for (let i = 0, x = 1; x < w - 7; x += 9, i++) {
    const y = yAt(x + 3) + 1, c = KA(cs[i % 6]);
    P.rect(x, y, 8, 8, c); P.rect(x, y, 8, 1, lit(c, 0.25));
    for (const [a, b] of [[2, 3], [5, 3], [3, 5], [4, 5], [2, 6], [5, 6]]) P.clear(x + a, y + b);
    for (let k = 0; k < 8; k += 2) P.clear(x + k, y + 7);
  }
  return P.done();
}

// ---------- Getränke und Tapas (klein, stehen auf Theke oder Fass) ----------
const BAR_GLASS = {
  cana: { g: 'cana', c: '#e8a83a', foam: 1 }, tercio: { g: 'bottle', c: '#6a3a1a' }, clara: { g: 'cana', c: '#f2cf6a', foam: 1 }, sin: { g: 'cana', c: '#e0a040', foam: 1, dot: '#3f9a5a' },
  tinto: { g: 'wine', c: '#7a1a2a' }, blanco: { g: 'wine', c: '#f0e0a0' }, tintoVerano: { g: 'tumbler', c: '#a8283a', lemon: 1, ice: 1 }, vermut: { g: 'tumbler', c: '#7a2a1a', orange: 1, olive: 1 },
  mojito: { g: 'tall', c: '#e8f0d0', mint: 1 }, gintonic: { g: 'balloon', c: '#e8f4f4', lemon: 1 }, mojitoSin: { g: 'tall', c: '#e8f0d0', mint: 1 }, sanfran: { g: 'tall', c: '#f08a3a', cherry: 1 },
  mosto: { g: 'wine', c: '#b8742a' }, refresco: { g: 'tall', c: '#f2e070', bub: 1 }, zumo: { g: 'tall', c: '#f2a23c' }, agua: { g: 'tall', c: '#dcecf0', bub: 1 },
  margarita: { g: 'marg', c: '#d8e8a0' }, jamaica: { g: 'tall', c: '#a8183a', ice: 1 }, horchata: { g: 'tall', c: '#f4eedc' }
};
function drinkArt(id) {
  const D = BAR_GLASS[id] || BAR_GLASS.agua, P = painter(10, 16), gl = KA('#e8f0f2'), liq = KA(D.c), ll = lit(liq, 0.22), ld = lit(liq, -0.25);
  const fillR = (x, y, w, h) => { P.rect(x, y, w, h, liq); P.rect(x, y, 1, h, ll); P.rect(x + w - 1, y, 1, h, ld); };
  if (D.g === 'cana') { P.rect(2, 6, 6, 9, gl); fillR(3, 8, 4, 6); if (D.foam) P.rect(2, 6, 6, 2, KA('#fbf6e8')); if (D.dot) P.px(4, 11, KA(D.dot)); }
  else if (D.g === 'bottle') { P.rect(3, 6, 4, 9, liq); P.rect(4, 2, 2, 4, liq); P.rect(4, 1, 2, 1, KA('#d9b24a')); P.rect(3, 9, 4, 3, KA('#f2e8c8')); P.px(3, 7, ll); }
  else if (D.g === 'wine') { P.ell(5, 7, 3.2, 3, gl); P.rect(2, 7, 7, 2, liq); P.ell(5, 8, 2.6, 1.6, liq); P.rect(5, 10, 1, 4, gl); P.rect(3, 14, 5, 1, gl); }
  else if (D.g === 'tumbler') { P.rect(2, 8, 6, 7, gl); fillR(3, 9, 4, 5); if (D.ice) { P.px(4, 9, KA('#ffffff')); P.px(6, 11, KA('#ffffff')); } if (D.lemon) { P.rect(6, 6, 3, 3, KA('#f2e04a')); P.px(7, 7, KA('#fff8b0')); } if (D.orange) { P.rect(6, 6, 3, 3, KA('#f28a2a')); P.px(7, 7, KA('#ffd0a0')); } if (D.olive) { P.px(3, 7, KA('#5a7a2a')); P.px(3, 6, KA('#3a2a1a')); } }
  else if (D.g === 'tall') { P.rect(2, 3, 6, 12, gl); fillR(3, 5, 4, 9); if (D.mint) { P.px(4, 6, KA('#3f9a3a')); P.px(5, 8, KA('#3f9a3a')); P.px(4, 10, KA('#5ab850')); P.px(6, 4, KA('#8ad04a')); } if (D.cherry) { P.px(6, 3, KA('#d8183a')); P.px(6, 2, KA('#3a6a2a')); } if (D.bub) { P.px(4, 7, KA('#ffffff')); P.px(5, 11, KA('#ffffff')); } if (D.ice) P.px(4, 6, KA('#ffffff')); P.rect(6, 0, 1, 5, KA('#e0463a')); }
  else if (D.g === 'balloon') { P.ell(5, 7, 4, 4, gl); P.ell(5, 8, 3, 2.4, liq); P.px(7, 5, KA('#f2e04a')); P.rect(5, 11, 1, 3, gl); P.rect(3, 14, 5, 1, gl); }
  else if (D.g === 'marg') { for (let y = 5; y < 9; y++) P.rect(1 + (y - 5), y, 9 - (y - 5) * 2, 1, y === 5 ? KA('#ffffff') : liq); P.rect(5, 9, 1, 5, gl); P.rect(3, 14, 5, 1, gl); P.px(8, 4, KA('#7ab850')); }
  return outlineSel(P.done());
}
const BAR_TAPA_ART = {
  tortilla: P => { P.rect(2, 2, 6, 3, KA('#f2c94c')); P.rect(2, 2, 6, 1, KA('#d9a23a')); },
  aceitunas: P => { for (const x of [2, 4, 6, 3, 5]) P.px(x, x & 1 ? 3 : 4, KA('#5a7a2a')); },
  croquetas: P => { for (const x of [2, 5]) { P.rect(x, 3, 3, 2, KA('#b8743a')); P.px(x, 3, KA('#d89a5a')); } },
  boquerones: P => { for (const x of [2, 4, 6]) P.rect(x, 2, 1, 3, KA('#eef2f0')); P.px(5, 3, KA('#6aa84f')); },
  ensaladilla: P => { P.ell(5, 3.5, 3, 1.5, KA('#efe2c0')); P.px(4, 3, KA('#e0463a')); },
  jamon: P => { P.rect(2, 3, 6, 2, KA('#e8c88a')); P.rect(3, 2, 4, 1, KA('#c8384a')); },
  queso: P => { P.rect(2, 3, 3, 2, KA('#f2d870')); P.rect(5, 3, 3, 2, KA('#f2d870')); P.px(2, 3, KA('#c8a040')); },
  patatas: P => { for (const x of [2, 4, 6, 3, 5]) P.px(x, x & 1 ? 3 : 4, KA('#f2d060')); },
  pimientos: P => { for (const x of [2, 4, 6]) { P.rect(x, 3, 1, 2, KA('#3f8a2a')); P.px(x, 2, KA('#7ab850')); } },
  chorizo: P => { for (const x of [2, 5]) { P.rect(x, 3, 2, 2, KA('#a8283a')); P.px(x, 3, KA('#e8a0a0')); } },
  bravas: P => { for (const x of [2, 4, 6]) P.rect(x, 3, 2, 2, KA('#f2c060')); P.px(4, 2, KA('#d8362a')); P.px(6, 2, KA('#f4efe2')); },
  calamares: P => { for (const x of [2, 5]) { P.ell(x + 1, 3.5, 1.4, 1.2, KA('#e8c070')); P.px(x + 1, 3, KA('#fff0d0')); } },
  nachos: P => { for (const x of [2, 5]) { P.px(x, 3, KA('#f2c94c')); P.px(x + 1, 3, KA('#f2c94c')); P.px(x, 4, KA('#d9a23a')); } P.px(4, 2, KA('#5aa03a')); },
  taco: P => { P.rect(2, 3, 6, 2, KA('#f2d070')); P.rect(3, 2, 4, 1, KA('#8a4a2a')); P.px(4, 2, KA('#5aa03a')); }
};
function tapaArt(id) {
  const P = painter(10, 7);
  P.ell(5, 4.5, 4.5, 1.8, KA('#f4f1ea')); P.rect(1, 5, 8, 1, KA('#c9c2b4'));
  (BAR_TAPA_ART[id] || BAR_TAPA_ART.aceitunas)(P);
  return outlineSel(P.done());
}
