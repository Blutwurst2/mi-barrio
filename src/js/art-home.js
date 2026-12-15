'use strict';
// =====================================================================
// Wohnung, Möbelhaus „Muebles Sol", Tierhilfe „Patitas": Möbel, Einbauten,
// Haustiere (Katze, Hund) – alles prozedural gezeichnet
// =====================================================================
// Farben der Möbel (Schlüssel = spanisches Farbwort, männlich)
const FCOL = { blanco: '#ece6d8', negro: '#3b3539', gris: '#8c9094', rojo: '#b5413a', azul: '#3f6aa8', verde: '#4f8a4a', amarillo: '#e0b33e', marron: '#7a4a2c', rosa: '#e08aa8', naranja: '#e0782a', madera: '#a8744a' };
const fpal = k => { const c = KA(FCOL[k] || k); return { c, l: lit(c, 0.2), ll: lit(c, 0.34), d: lit(c, -0.22), dd: lit(c, -0.4) }; };
const WOOD = () => fpal('madera');
// gespiegelte Kopie (Ansicht nach links = Ansicht nach rechts gespiegelt)
function mirrorCanvas(src) { const m = mkCanvas(src.width, src.height); m.g.translate(src.width, 0); m.g.scale(-1, 1); m.g.drawImage(src, 0, 0); return m.c; }
// Holzbeine
const legs = (P, xs, y, h, col) => { for (const x of xs) P.rect(x, y, 2, h, col); };

// ---------- Sofa (2 Plätze) ----------
// view: 0 von vorn (schaut nach Süden) · 2 von hinten · 1 nach rechts (Osten) · 3 nach links
function sofaArt(k, view) {
  const p = fpal(k), w = WOOD();
  if (view === 3) return mirrorCanvas(sofaArt(k, 1));
  if (view === 0) {
    const P = painter(32, 24);
    P.rect(3, 0, 26, 11, p.c); P.rect(3, 0, 26, 1, p.ll); P.rect(4, 1, 24, 1, p.l);
    P.rect(15, 2, 2, 8, p.d); for (const x of [8, 23]) { P.px(x, 5, p.d); P.px(x, 6, p.d); }
    P.rect(0, 6, 5, 13, p.c); P.rect(0, 6, 5, 2, p.l); P.rect(27, 6, 5, 13, p.d); P.rect(27, 6, 5, 2, p.c); P.px(0, 6, p.ll);
    P.rect(5, 11, 22, 5, p.l); P.rect(5, 11, 22, 1, p.ll); P.rect(15, 11, 2, 5, p.c); P.rect(5, 15, 22, 1, p.c);
    P.rect(5, 16, 22, 3, p.d); P.rect(0, 19, 32, 2, p.dd);
    legs(P, [2, 28], 21, 3, w.dd);
    return outlineSel(P.done());
  }
  if (view === 2) {
    const P = painter(32, 22);
    P.rect(0, 2, 32, 16, p.d); P.rect(0, 2, 32, 2, p.c); P.rect(1, 2, 30, 1, p.l);
    P.rect(3, 0, 26, 3, p.c); P.rect(3, 0, 26, 1, p.ll);
    for (let x = 4; x < 29; x += 6) P.rect(x, 6, 1, 10, p.dd);
    P.rect(0, 17, 32, 2, p.dd); legs(P, [2, 28], 19, 3, w.dd);
    return outlineSel(P.done());
  }
  const P = painter(18, 36); // seitlich: Lehne links, Sitzfläche nach rechts
  P.rect(0, 0, 6, 30, p.c); P.rect(0, 0, 6, 1, p.ll); P.rect(1, 1, 1, 28, p.l); P.rect(5, 2, 1, 26, p.d);
  P.rect(6, 6, 12, 20, p.l); P.rect(6, 6, 12, 1, p.ll); P.rect(6, 16, 12, 1, p.c); P.rect(17, 6, 1, 20, p.c);
  P.rect(5, 2, 13, 6, p.c); P.rect(5, 2, 13, 1, p.l); P.rect(5, 7, 13, 1, p.d);
  P.rect(0, 25, 18, 4, p.c); P.rect(0, 25, 18, 1, p.l); P.rect(0, 29, 18, 4, p.d);
  legs(P, [1, 15], 33, 3, w.dd);
  return outlineSel(P.done());
}
// ---------- Sessel ----------
function armchairHomeArt(k, view) {
  const p = fpal(k), w = WOOD();
  if (view === 3) return mirrorCanvas(armchairHomeArt(k, 1));
  if (view === 0) {
    const P = painter(18, 22);
    P.rect(3, 0, 12, 11, p.c); P.rect(3, 0, 12, 1, p.ll); P.rect(4, 1, 1, 9, p.l);
    for (const x of [6, 9, 12]) { P.px(x, 4, p.d); P.px(x, 7, p.d); }
    P.rect(0, 6, 4, 11, p.c); P.rect(14, 6, 4, 11, p.d); P.rect(0, 6, 4, 1, p.l); P.rect(14, 6, 4, 1, p.c);
    P.rect(3, 11, 12, 4, p.l); P.rect(3, 14, 12, 1, p.c); P.rect(3, 15, 12, 3, p.d);
    P.rect(0, 17, 18, 2, p.d); legs(P, [1, 15], 19, 3, w.dd);
    return outlineSel(P.done());
  }
  if (view === 2) {
    const P = painter(18, 21);
    P.rect(0, 3, 18, 14, p.d); P.rect(0, 3, 18, 2, p.c); P.rect(3, 0, 12, 4, p.c); P.rect(3, 0, 12, 1, p.ll);
    P.rect(4, 7, 10, 8, lit(p.d, -0.08)); P.rect(0, 16, 18, 2, p.dd); legs(P, [1, 15], 18, 3, w.dd);
    return outlineSel(P.done());
  }
  const P = painter(16, 24);
  P.rect(0, 0, 5, 18, p.c); P.rect(0, 0, 5, 1, p.ll); P.rect(1, 1, 1, 16, p.l);
  P.rect(5, 6, 11, 8, p.l); P.rect(5, 6, 11, 1, p.ll);
  P.rect(4, 3, 12, 4, p.c); P.rect(4, 3, 12, 1, p.l);
  P.rect(0, 13, 16, 3, p.c); P.rect(0, 13, 16, 1, p.l); P.rect(0, 16, 16, 4, p.d);
  legs(P, [1, 13], 20, 3, w.dd);
  return outlineSel(P.done());
}
// ---------- Stuhl ----------
function chairHomeArt(k, view) {
  const p = k === 'madera' ? WOOD() : fpal(k), w = WOOD();
  if (view === 3) return mirrorCanvas(chairHomeArt(k, 1));
  if (view === 0) {
    const P = painter(12, 20);
    P.rect(1, 0, 10, 3, p.c); P.rect(1, 0, 10, 1, p.l); P.rect(1, 0, 2, 10, p.c); P.rect(9, 0, 2, 10, p.d);
    P.rect(4, 4, 4, 1, p.d); P.rect(4, 6, 4, 1, p.d);
    P.rect(0, 10, 12, 3, p.l); P.rect(0, 12, 12, 1, p.c);
    P.rect(1, 13, 1, 6, p.d); P.rect(10, 13, 1, 6, p.dd); P.rect(5, 13, 1, 5, p.dd);
    return outlineSel(P.done());
  }
  if (view === 2) {
    const P = painter(12, 20);
    P.rect(1, 0, 10, 11, p.d); P.rect(1, 0, 10, 2, p.c); P.rect(1, 0, 10, 1, p.l);
    P.rect(0, 10, 12, 3, p.c); P.rect(1, 13, 1, 6, p.d); P.rect(10, 13, 1, 6, p.dd);
    return outlineSel(P.done());
  }
  const P = painter(12, 20);
  P.rect(0, 0, 3, 12, p.c); P.rect(0, 0, 3, 1, p.l); P.rect(0, 10, 12, 3, p.l); P.rect(0, 12, 12, 1, p.c);
  P.rect(0, 13, 1, 6, p.d); P.rect(11, 13, 1, 6, p.dd);
  return outlineSel(P.done());
}
// ---------- Tische ----------
function coffeeTableArt(k) {
  const p = k === 'madera' ? WOOD() : fpal(k), P = painter(32, 14);
  P.rect(0, 2, 32, 5, p.c); P.rect(0, 2, 32, 1, p.ll); P.rect(1, 3, 30, 1, p.l); P.rect(0, 7, 32, 2, p.d);
  P.rect(2, 9, 2, 5, p.dd); P.rect(28, 9, 2, 5, p.dd); P.rect(4, 11, 24, 1, p.d);
  P.rect(5, 0, 7, 2, KA('#c9a24a')); P.rect(5, 0, 7, 1, KA('#e3c26a')); P.rect(22, 1, 4, 2, KA('#f4efe2'));
  return outlineSel(P.done());
}
function tableArt(k) {
  const p = k === 'madera' ? WOOD() : fpal(k), P = painter(32, 22);
  P.rect(0, 2, 32, 8, p.c); P.rect(0, 2, 32, 1, p.ll); P.rect(1, 3, 30, 1, p.l); P.rect(0, 10, 32, 2, p.d);
  P.rect(2, 12, 2, 10, p.dd); P.rect(28, 12, 2, 10, p.dd); P.rect(4, 14, 24, 1, p.d);
  P.ell(16, 4, 4, 1.5, KA('#f4efe2')); P.ell(16, 3, 3, 1, KA('#e8892a')); P.px(15, 2, KA('#f2c94c'));
  return outlineSel(P.done());
}
function deskArt(k) {
  const p = k === 'madera' ? WOOD() : fpal(k), P = painter(32, 26);
  P.rect(0, 8, 32, 4, p.c); P.rect(0, 8, 32, 1, p.ll); P.rect(0, 12, 32, 1, p.d);
  P.rect(0, 13, 12, 13, p.c); P.rect(0, 13, 12, 1, p.d); P.rect(1, 15, 10, 4, p.l); P.rect(1, 20, 10, 4, p.l); P.px(6, 17, p.dd); P.px(6, 22, p.dd);
  P.rect(29, 13, 2, 13, p.dd);
  // Lampe, Heft, Stifte
  P.rect(24, 1, 6, 3, KA('#2f6b46')); P.rect(24, 1, 6, 1, KA('#4f8a5a')); P.rect(26, 4, 1, 4, KA('#c9a24a')); P.rect(24, 7, 5, 1, KA('#c9a24a'));
  P.rect(8, 6, 11, 2, KA('#f4efe2')); P.rect(13, 6, 1, 2, KA('#c9bfa8')); P.rect(8, 5, 11, 1, KA('#3f6aa8'));
  P.rect(3, 4, 2, 4, KA('#c8442f')); P.rect(3, 4, 2, 1, KA('#f2c94c'));
  return outlineSel(P.done());
}
function nightstandArt(k) {
  const p = k === 'madera' ? WOOD() : fpal(k), P = painter(14, 20);
  P.rect(0, 6, 14, 14, p.c); P.rect(0, 6, 14, 1, p.ll); P.rect(1, 8, 12, 4, p.l); P.rect(1, 13, 12, 5, p.l); P.px(7, 10, p.dd); P.px(7, 15, p.dd); P.rect(13, 7, 1, 13, p.d);
  P.rect(3, 2, 5, 4, KA('#e9dcb0')); P.rect(4, 0, 3, 2, KA('#efe0b8')); P.rect(9, 4, 3, 2, KA('#3a3238')); P.px(10, 3, KA('#c8442f'));
  return outlineSel(P.done());
}
// ---------- Bett ----------
// view 0: Kopfteil hinten (2×3) · 1: Kopfteil links (3×2) · 3: Kopfteil rechts
function bedArt(k, view, old) {
  if (view === 3) return mirrorCanvas(bedArt(k, 1, old));
  const p = fpal(k), w = WOOD(), sh = KA('#f1ede4'), shd = lit(sh, -0.15);
  if (view === 0) {
    const P = painter(32, 58);
    if (!old) { P.rect(0, 0, 32, 12, w.c); P.rect(0, 0, 32, 1, w.ll); P.rect(1, 1, 30, 1, w.l); for (let x = 4; x < 30; x += 5) P.rect(x, 3, 1, 8, w.d); }
    const y0 = old ? 8 : 10;
    P.rect(1, y0, 30, 44 - (old ? 2 : 0), old ? KA('#d8ccb2') : sh);
    P.rect(4, y0 + 2, 11, 6, KA('#ffffff')); P.rect(17, y0 + 2, 11, 6, KA('#ffffff')); P.rect(4, y0 + 7, 11, 1, shd); P.rect(17, y0 + 7, 11, 1, shd);
    if (old) { for (let y = y0; y < 52; y += 4) P.rect(1, y, 30, 1, lit(KA('#d8ccb2'), -0.12)); P.rect(1, 50, 30, 4, lit(KA('#d8ccb2'), -0.25)); return outlineSel(P.done()); }
    P.rect(0, 22, 32, 28, p.c); P.rect(0, 22, 32, 2, p.l); P.rect(0, 22, 32, 1, p.ll);
    for (let y = 28; y < 48; y += 6) for (let x = 3; x < 30; x += 6) P.px(x + ((y / 6) & 1) * 3, y, p.d);
    P.rect(0, 46, 32, 6, p.d); P.rect(0, 52, 32, 2, w.d); legs(P, [1, 29], 54, 4, w.dd);
    return outlineSel(P.done());
  }
  const P = painter(48, 42);
  if (!old) { P.rect(0, 0, 6, 34, w.c); P.rect(0, 0, 6, 1, w.ll); P.rect(1, 1, 1, 32, w.l); }
  const x0 = old ? 2 : 6;
  P.rect(x0, 6, 48 - x0, 26, old ? KA('#d8ccb2') : sh); P.rect(x0 + 2, 8, 8, 9, KA('#ffffff')); P.rect(x0 + 2, 18, 8, 9, KA('#ffffff')); P.rect(x0 + 9, 8, 1, 19, shd);
  if (old) { for (let x = x0; x < 48; x += 4) P.rect(x, 6, 1, 26, lit(KA('#d8ccb2'), -0.12)); P.rect(x0, 30, 48 - x0, 4, lit(KA('#d8ccb2'), -0.25)); return outlineSel(P.done()); }
  P.rect(x0 + 13, 6, 48 - x0 - 13, 24, p.c); P.rect(x0 + 13, 6, 2, 24, p.l);
  for (let y = 9; y < 28; y += 6) for (let x = x0 + 17; x < 46; x += 6) P.px(x + ((y / 6) & 1) * 3, y, p.d);
  P.rect(x0, 30, 48 - x0, 6, p.d); P.rect(x0 + 13, 30, 48 - x0 - 13, 1, p.c); P.rect(0, 34, 48, 2, w.d);
  legs(P, [1, 45], 36, 5, w.dd);
  return outlineSel(P.done());
}
// ---------- Schrank, Regal, Fernseher, Lampe, Radio, Pflanze ----------
function wardrobeArt(k) {
  const p = k === 'madera' ? WOOD() : fpal(k), P = painter(32, 44);
  P.rect(0, 0, 32, 3, p.l); P.rect(0, 0, 32, 1, p.ll); P.rect(0, 3, 32, 38, p.c);
  P.rect(2, 5, 13, 33, p.l); P.rect(17, 5, 13, 33, p.l); P.rect(2, 5, 13, 1, p.ll); P.rect(17, 5, 13, 1, p.ll);
  P.rect(15, 3, 2, 38, p.d); P.rect(13, 20, 1, 4, KA('#c9a24a')); P.rect(18, 20, 1, 4, KA('#c9a24a'));
  P.rect(31, 3, 1, 38, p.d); P.rect(0, 40, 32, 2, p.dd); legs(P, [1, 29], 42, 2, p.dd);
  return outlineSel(P.done());
}
function bookcaseArt(k) {
  const p = k === 'madera' ? WOOD() : fpal(k), P = painter(32, 40);
  P.rect(0, 0, 32, 40, p.c); P.rect(0, 0, 32, 2, p.l); P.rect(0, 0, 32, 1, p.ll);
  for (const y of [2, 14, 26]) P.rect(2, y, 28, 11, lit(p.c, -0.35));
  for (const y of [13, 25, 37]) { P.rect(1, y, 30, 2, p.l); }
  const books = ['#8a3a2e', '#2f5f6a', '#c9a24a', '#3f6a3a', '#6a4a8a', '#b86a3a', '#2f4a7a', '#e0d6c0'];
  let i = 0;
  for (const y of [13, 25]) for (let x = 3; x < 28;) { const bw = 2 + (i % 3 === 0 ? 1 : 0), bh = 7 + (i * 5) % 4; if ((i * 7) % 11 === 3 && y === 25) { x += 5; i++; continue; } P.rect(x, y - bh, bw, bh, KA(books[i % books.length])); P.px(x, y - bh, lit(KA(books[i % books.length]), 0.3)); x += bw + (i % 4 === 0 ? 1 : 0); i++; }
  P.rect(5, 30, 6, 7, KA('#c9a24a')); P.rect(6, 31, 4, 4, KA('#9fd0ec')); // Bilderrahmen
  P.rect(20, 32, 5, 5, KA('#d8cdb5')); P.rect(19, 28, 7, 4, KA('#4f7a34')); P.px(22, 27, KA('#6f9a44'));
  P.rect(31, 0, 1, 40, p.d);
  return outlineSel(P.done());
}
function tvArt() {
  const P = painter(32, 30), w = WOOD(), s = KA('#24222a');
  P.rect(3, 0, 26, 16, s); P.rect(4, 1, 24, 13, KA('#2f3a4a')); for (let i = 0; i < 6; i++) P.px(6 + i, 2 + i, KA('#5a6a80'));
  P.rect(14, 16, 4, 2, s);
  P.rect(0, 18, 32, 12, w.c); P.rect(0, 18, 32, 1, w.ll); P.rect(1, 20, 14, 8, w.l); P.rect(17, 20, 14, 8, w.l); P.px(14, 24, w.dd); P.px(17, 24, w.dd); P.rect(0, 28, 32, 2, w.dd);
  P.px(27, 14, KA('#e0463a'));
  return outlineSel(P.done());
}
function floorLampHomeArt(k) {
  const p = fpal(k), P = painter(14, 42), m = KA('#3a3238');
  for (let y = 0; y < 10; y++) { const ww = 8 + Math.round(y * 0.5), x0 = 7 - (ww >> 1); P.rect(x0, y, ww, 1, y === 0 ? p.ll : p.c); P.px(x0 + ww - 1, y, p.d); }
  P.rect(2, 10, 11, 1, p.d); P.rect(6, 11, 2, 27, m); P.rect(6, 11, 1, 27, lit(m, 0.3)); P.rect(3, 38, 8, 2, m); P.rect(2, 40, 10, 2, lit(m, -0.2));
  const c = outlineSel(P.done());
  const L = painter(c.width, c.height); for (let y = 1; y < 12; y++) for (let x = 2; x < 14; x++) if (c.getContext('2d').getImageData(x, y, 1, 1).data[3]) L.px(x, y, KA('#fff2c0'), 0.75);
  c._light = L.done(); c._glow = { dx: 0, dy: -38, r: 46 };
  return c;
}
function radioArt() {
  const P = painter(16, 22), w = WOOD();
  P.rect(0, 10, 16, 12, w.c); P.rect(0, 10, 16, 1, w.ll); P.rect(1, 12, 14, 8, w.l); P.rect(0, 20, 16, 2, w.dd);
  P.rect(2, 2, 12, 8, KA('#c84a3a')); P.rect(2, 2, 12, 1, KA('#e06a5a')); P.rect(3, 4, 5, 5, KA('#e8dcc0')); for (let y = 5; y < 9; y += 2) P.rect(3, y, 5, 1, KA('#b8a888'));
  P.px(10, 5, KA('#f2c94c')); P.px(12, 5, KA('#f2c94c')); P.rect(10, 7, 3, 1, KA('#2a2a2a')); P.rect(12, 0, 1, 2, KA('#8a8a8a'));
  return outlineSel(P.done());
}
function plantHomeArt(v) {
  if (v === 1) { // Kaktus
    const P = painter(14, 24), g = KA('#4f8a4a'), gl = lit(g, 0.2), pot = KA('#c8643a');
    P.rect(5, 2, 5, 14, g); P.rect(5, 2, 1, 14, gl); P.rect(1, 7, 3, 6, g); P.rect(2, 11, 3, 2, g); P.rect(11, 5, 2, 6, g); P.rect(9, 9, 3, 2, g);
    P.px(7, 1, KA('#e886a8')); P.px(6, 1, KA('#f2c0d0')); for (let y = 4; y < 15; y += 3) P.px(8, y, KA('#e8e0c8'));
    P.rect(3, 16, 9, 2, lit(pot, 0.2)); P.rect(4, 18, 7, 6, pot); P.rect(9, 18, 2, 6, lit(pot, -0.2));
    return outlineSel(P.done());
  }
  const P = painter(22, 34), pot = KA(v === 2 ? '#3f6aa8' : '#d8cdb5');
  canopy(P, 11, 12, 10, 11, treePal('#2d4a24', '#3f6a30', '#5a8a3e', '#7aa650'), 8 + v, 12, 3, 5);
  for (let y = 18; y < 24; y++) P.px(11, y, KA('#4a3a2a'));
  P.rect(4, 23, 14, 2, lit(pot, 0.2)); P.rect(5, 25, 12, 9, pot); P.rect(5, 25, 3, 9, lit(pot, 0.12)); P.rect(14, 25, 3, 9, lit(pot, -0.2));
  return outlineSel(P.done());
}
// ---------- Teppich (liegt flach, fw × fh Kacheln) ----------
function rugArt(k, fw, fh) {
  const p = fpal(k), W = fw * 16, H = fh * 16 - 4, P = painter(W, H), cr = KA('#efe6cf');
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const e = Math.min(x, y, W - 1 - x, H - 1 - y);
    let c = e < 2 ? p.d : e === 2 ? cr : e < 5 ? p.d : p.c;
    if (e >= 5) { const d = Math.abs((x % 12) - 6) + Math.abs((y % 10) - 5); if (d === 4) c = p.l; else if (d < 2) c = cr; }
    if ((x === 0 || x === W - 1) && (y & 1)) c = cr;
    P.px(x, y, c);
  }
  return P.done();
}
// ---------- Wandsachen ----------
function paintingHomeArt(v) {
  const P = painter(20, 16), fr = KA(['#c9a227', '#6b4029', '#2a2a2a'][v % 3]);
  P.rect(0, 0, 20, 16, fr); P.rect(1, 1, 18, 1, lit(fr, 0.25));
  if (v === 0) { P.rect(2, 2, 16, 12, KA('#9fd0ec')); P.rect(2, 9, 16, 5, KA('#6aa84f')); P.ell(13, 5, 2, 2, KA('#f7d76b')); P.rect(4, 7, 5, 3, KA('#e8e2d6')); P.rect(4, 6, 5, 1, KA('#c2552f')); }
  else if (v === 1) { P.rect(2, 2, 16, 12, KA('#f1e6cc')); P.rect(8, 9, 4, 5, KA('#3f6aa8')); P.ell(10, 7, 4, 3, KA('#4f8a4a')); for (const [x, y, c] of [[7, 5, '#e0463a'], [12, 5, '#f2c94c'], [10, 4, '#e886a8'], [9, 7, '#e0463a'], [12, 8, '#f4efe6']]) P.px(x, y, KA(c)); }
  else { P.rect(2, 2, 16, 7, KA('#f2b860')); P.rect(2, 9, 16, 5, KA('#2f6fa8')); P.ell(10, 9, 3, 2, KA('#f7d76b')); P.rect(2, 11, 16, 1, KA('#7fb0d8')); P.rect(5, 6, 1, 3, KA('#3a2a2a')); P.rect(4, 6, 3, 1, KA('#f4efe6')); }
  return outlineSel(P.done());
}
function photoArt() {
  const P = painter(14, 12), fr = KA('#f1ece0');
  P.rect(0, 0, 14, 12, fr); P.rect(2, 2, 10, 8, KA('#c8e0ec')); P.rect(2, 7, 10, 3, KA('#8fbf6a'));
  for (const [x, c] of [[3, '#c8442f'], [6, '#3f6aa8'], [9, '#e0b33e']]) { P.rect(x, 5, 2, 3, KA(c)); P.px(x, 4, KA('#e6b48e')); P.px(x + 1, 4, KA('#e6b48e')); }
  return outlineSel(P.done());
}
function mirrorArt() {
  const P = painter(14, 20), fr = KA('#c9a24a');
  P.ell(7, 10, 6.5, 9.5, fr); P.ell(7, 10, 5, 8, KA('#bcd6e0')); for (let i = 0; i < 5; i++) P.px(4 + i, 6 + i, KA('#eef6f8')); P.px(4, 4, lit(fr, 0.3));
  return outlineSel(P.done());
}
function homePosterArt() { // Nachos Kinoplakat
  const P = painter(18, 24);
  P.rect(0, 0, 18, 24, KA('#2a1d2a')); P.rect(1, 1, 16, 22, KA('#8e2430')); P.rect(2, 2, 14, 13, KA('#f2b860')); P.ell(9, 10, 4, 4, KA('#f7d76b')); P.rect(2, 12, 14, 3, KA('#3a2a3a'));
  P.rect(4, 8, 2, 4, KA('#2a1d2a')); P.rect(11, 7, 2, 5, KA('#2a1d2a'));
  const c = outlineSel(P.done()); pixText(c.getContext('2d'), 'CINE', 3, 17, '#f4efe2');
  return c;
}
// ---------- Kleinkram am Boden ----------
function bowlArt() {
  const P = painter(20, 9), m = KA('#c8442f'), b = KA('#3f6aa8');
  P.ell(5, 5, 4.5, 2.5, lit(m, -0.25)); P.ell(5, 4, 4.5, 2, m); P.ell(5, 4, 3, 1.2, KA('#8a5a36')); P.px(4, 3, KA('#a8744a'));
  P.ell(14, 5, 4.5, 2.5, lit(b, -0.25)); P.ell(14, 4, 4.5, 2, b); P.ell(14, 4, 3, 1.2, KA('#bfe0ee')); P.px(13, 3, KA('#ffffff'));
  return outlineSel(P.done());
}
function petBedArt(k) {
  const p = fpal(k), P = painter(18, 12);
  P.ell(9, 7, 8.5, 4.5, p.d); P.ell(9, 6, 8, 4, p.c); P.ell(9, 7, 5.5, 2.5, KA('#efe6cf')); P.ell(9, 6, 8, 4, p.l, 0.0);
  P.rect(2, 4, 14, 1, p.l);
  return outlineSel(P.done());
}
function scratcherArt() {
  const P = painter(16, 34), r = KA('#c9a86a'), wd = KA('#d8cdb5');
  P.rect(0, 29, 16, 5, wd); P.rect(0, 29, 16, 1, lit(wd, 0.2)); P.rect(3, 10, 4, 19, r); for (let y = 11; y < 29; y += 2) P.rect(3, y, 4, 1, lit(r, -0.18));
  P.rect(0, 6, 14, 4, wd); P.rect(0, 6, 14, 1, lit(wd, 0.2)); P.rect(9, 10, 3, 19, r); for (let y = 11; y < 29; y += 2) P.rect(9, y, 3, 1, lit(r, -0.18));
  P.rect(2, 0, 9, 6, KA('#8a5a8a')); P.rect(2, 0, 9, 1, KA('#aa7aaa')); P.px(12, 12, KA('#e0463a')); P.rect(12, 10, 1, 2, KA('#efe6cf'));
  return outlineSel(P.done());
}
function ballToyArt() {
  const P = painter(8, 8), c = KA('#e0463a');
  P.ell(4, 4, 3.5, 3.5, c); P.rect(1, 3, 7, 1, KA('#f2c94c')); P.px(2, 2, lit(c, 0.4));
  return outlineSel(P.done());
}
function moveBoxArt() {
  const P = painter(20, 18), b = KA('#c49a62'), bl = lit(b, 0.18), bd = lit(b, -0.2);
  P.rect(0, 4, 20, 14, b); P.rect(0, 0, 20, 5, bl); P.rect(9, 0, 2, 5, KA('#d9c29a')); P.rect(9, 5, 2, 13, lit(KA('#d9c29a'), -0.1)); P.rect(16, 4, 4, 14, bd);
  P.rect(3, 8, 5, 3, KA('#f1ece0')); P.rect(4, 9, 3, 1, KA('#5a4a3a'));
  return outlineSel(P.done());
}
function coatRackArt() {
  const P = painter(16, 40), w = WOOD();
  P.rect(7, 4, 2, 32, w.c); P.rect(7, 4, 1, 32, w.l); P.rect(3, 36, 10, 2, w.d); P.rect(2, 38, 12, 2, w.dd);
  P.rect(4, 3, 8, 1, w.d); P.rect(3, 2, 2, 2, w.d); P.rect(11, 2, 2, 2, w.d);
  P.rect(1, 5, 5, 14, KA('#3f6aa8')); P.rect(1, 5, 5, 1, KA('#5f8ac8')); P.rect(10, 5, 4, 4, KA('#c8442f')); P.rect(11, 9, 2, 8, KA('#c8442f'));
  return outlineSel(P.done());
}
// ---------- Einbauten ----------
function kitchenArt() { // Arbeitsplatte mit Spüle und Herd (4 Kacheln)
  const P = painter(64, 30), top = KA('#d9d4cc'), cab = KA('#e9e2d4'), cd = lit(cab, -0.2), st = KA('#b9bec4');
  P.rect(0, 6, 64, 5, top); P.rect(0, 6, 64, 1, lit(top, 0.2)); P.rect(0, 10, 64, 1, lit(top, -0.25));
  P.rect(0, 11, 64, 19, cab); for (let x = 0; x < 64; x += 16) { P.rect(x + 1, 13, 14, 14, lit(cab, 0.06)); P.rect(x, 11, 1, 19, cd); P.rect(x + 7, 19, 2, 1, KA('#8a8a8a')); }
  P.rect(0, 28, 64, 2, lit(cab, -0.35));
  P.rect(5, 7, 18, 3, st); P.rect(6, 8, 16, 1, lit(st, -0.3)); P.rect(13, 2, 2, 5, KA('#9aa0a6')); P.rect(13, 2, 5, 1, KA('#9aa0a6')); // Spüle
  P.rect(38, 7, 22, 3, KA('#2a2a2e')); for (const x of [41, 50]) { P.ell(x + 3, 8, 3, 1, KA('#4a4a52')); } // Herd
  P.rect(39, 14, 20, 12, KA('#2f2f36')); P.rect(41, 16, 16, 7, KA('#4a3a2a')); P.rect(40, 13, 18, 1, KA('#c9ced3'));
  P.rect(26, 2, 6, 5, KA('#c8442f')); P.rect(27, 1, 4, 1, KA('#c8442f')); P.px(32, 4, KA('#c8442f')); // Kaffeekanne
  return outlineSel(P.done());
}
function kitchenCabArt() { // Hängeschränke (Vorratsschrank)
  const P = painter(48, 18), c = KA('#e9e2d4'), cd = lit(c, -0.2);
  P.rect(0, 0, 48, 16, c); P.rect(0, 0, 48, 1, lit(c, 0.2)); for (let x = 0; x < 48; x += 16) { P.rect(x + 1, 2, 14, 12, lit(c, 0.05)); P.rect(x, 0, 1, 16, cd); P.rect(x + 7, 11, 2, 1, KA('#8a8a8a')); }
  P.rect(0, 15, 48, 1, lit(c, -0.35)); P.rect(0, 16, 48, 2, KA('#f2e6b0'));
  return outlineSel(P.done());
}
function sinkBathArt() {
  const P = painter(16, 22), w = KA('#f4f4f0');
  P.rect(5, 0, 6, 7, KA('#bcd6e0')); P.rect(4, 0, 8, 1, KA('#c9a24a'));
  P.ell(8, 11, 7, 3, lit(w, -0.15)); P.ell(8, 10, 7, 3, w); P.ell(8, 10, 4.5, 1.6, KA('#cfe0e6')); P.rect(7, 7, 2, 2, KA('#9aa0a6'));
  P.rect(6, 13, 4, 9, lit(w, -0.1)); P.rect(9, 13, 1, 9, lit(w, -0.3));
  return outlineSel(P.done());
}
function toiletArt() {
  const P = painter(14, 22), w = KA('#f4f4f0'), d = lit(w, -0.18);
  P.rect(2, 0, 10, 8, w); P.rect(2, 0, 10, 1, KA('#ffffff')); P.rect(11, 0, 1, 8, d); P.rect(6, 2, 2, 1, KA('#9aa0a6'));
  P.ell(7, 13, 6, 4, d); P.ell(7, 12, 6, 4, w); P.ell(7, 12, 3.5, 2.2, KA('#cfe0e6')); P.rect(4, 16, 6, 6, w); P.rect(9, 16, 1, 6, d);
  return outlineSel(P.done());
}
function showerArt() { // Duschtasse mit Vorhang (2 Kacheln breit)
  const P = painter(32, 40), gl = KA('#cfe8f0'), cu = KA('#7fb0c8');
  P.rect(0, 30, 32, 6, KA('#f4f4f0')); P.rect(0, 30, 32, 1, KA('#ffffff')); P.rect(2, 31, 28, 4, KA('#dde8ea')); P.rect(0, 36, 32, 2, KA('#b9bec4'));
  P.rect(1, 1, 30, 1, KA('#b9bec4'));
  for (let x = 1; x < 14; x++) for (let y = 2; y < 30; y++) P.px(x, y, (x % 3) ? cu : lit(cu, -0.2));
  for (let x = 14; x < 31; x++) for (let y = 2; y < 30; y++) P.px(x, y, gl, 0.25);
  P.rect(24, 3, 3, 2, KA('#9aa0a6')); P.rect(25, 5, 1, 6, KA('#9aa0a6')); for (let i = 0; i < 4; i++) P.px(23 + i * 2, 8 + i * 3, KA('#ffffff'));
  return outlineSel(P.done());
}
// =====================================================================
// Haustiere: Katze und Hund in 4 Richtungen (0 unten · 1 links · 2 oben · 3 rechts),
// Laufen (4 Bilder), Sitzen, Liegen, Schlafen, Pfote geben
// =====================================================================
const PET_PALS = {
  gris: { b: '#9a9aa2', d: '#6a6a74', l: '#dcdce0', e: '#6fae4a', n: '#d08a8a' },
  naranja: { b: '#d4873c', d: '#a8622a', l: '#f2d6a8', e: '#3a8a3a', n: '#d08a8a' },
  marron: { b: '#a8743a', d: '#6a4424', l: '#e6c896', e: '#2a1a14', n: '#2a1a14', col: '#c8303a' },
  negro: { b: '#3a3438', d: '#1f1a1e', l: '#f1ece0', e: '#2a1a14', n: '#1a1416', col: '#3f6aa8' },
  blanco: { b: '#f1ece0', d: '#c49a62', l: '#ffffff', e: '#2a1a14', n: '#2a1a14', col: '#e886a8' }
};
function petPainter(w, h, flip) {
  const P = painter(w, h);
  return { P, R: (x, y, ww, hh, c) => { if (!c) return; for (let i = 0; i < ww; i++) P.rect(flip ? w - 1 - (x + i) : x + i, y, 1, hh, c); }, X: x => flip ? w - 1 - x : x };
}
// Hund: big = größerer Körper und längere Beine
function dogArt(pal, pose, dir, f, big) {
  const C = PET_PALS[pal], b = KA(C.b), d = KA(C.d), l = KA(C.l), e = KA(C.e), n = KA(C.n), col = KA(C.col || '#c8303a');
  const bl = big ? 11 : 8, lh = big ? 5 : 3;
  const walkL = [0, 1, 0, -1][f & 3];
  if (pose === 'walk' && (dir === 1 || dir === 3)) {
    const W = bl + 12, H = 10 + lh, { P, R } = petPainter(W, H, dir === 1);
    const hx = bl + 3;
    R(3, 4, bl + 2, 5, b); R(3, 8, bl + 2, 1, l); R(4, 4, bl, 1, lit(b, 0.15));
    if (pal === 'negro') { R(5, 5, 3, 3, l); }
    R(1, f & 1 ? 1 : 2, 2, 3, b); R(0, f & 1 ? 0 : 1, 1, 2, b);
    R(hx, 0, 7, 6, b); R(hx + 6, 3, 3, 3, l); R(hx + 8, 3, 1, 1, n); R(hx + 4, 2, 1, 1, e);
    R(hx + 1, 0, 2, 5, d); R(hx, 5, 3, 2, col);
    R(4 + walkL, 9, 2, lh, b); R(6 - walkL, 9, 1, lh - 1, d);
    R(bl + 2 - walkL, 9, 2, lh, b); R(bl + walkL, 9, 1, lh - 1, d);
    return outlineChar(P.done());
  }
  if (pose === 'walk' || pose === 'sit' || pose === 'paw') {
    const back = dir === 2 && pose === 'walk', W = 14 + (big ? 2 : 0), H = 13 + lh + (big ? 1 : 0), { P, R } = petPainter(W, H, false), o = big ? 1 : 0;
    const sit = pose !== 'walk';
    R(3 + o, 0, 8, 8, b); R(4 + o, 0, 6, 1, lit(b, 0.15));
    R(1 + o, 1, 3, 6, d); R(10 + o, 1, 3, 6, d);
    if (!back) { R(5 + o, 3, 1, 1, e); R(8 + o, 3, 1, 1, e); R(5 + o, 5, 4, 3, l); R(6 + o, 5, 2, 1, n); }
    R(4 + o, 8, 6, 1, col);
    if (sit) {
      R(3 + o, 9, 8, 5 + (big ? 1 : 0), b); R(5 + o, 9, 4, 4, l);
      R(2 + o, 11, 2, 3 + (big ? 1 : 0), d); R(10 + o, 11, 2, 3 + (big ? 1 : 0), d);
      R(5 + o, 13, 1, lh, b); if (pose !== 'paw') R(8 + o, 13, 1, lh, b);
      else { R(9 + o, 9, 2, 2, b); R(10 + o, 8, 2, 1, l); }
      return outlineChar(P.done());
    }
    R(4 + o, 9, 6, 4 + (big ? 1 : 0), b); if (!back) R(5 + o, 9, 4, 3, l); else { R(6 + o, 5 - (f & 1), 2, 5, b); R(6 + o, 4 - (f & 1), 2, 1, lit(b, 0.2)); }
    const ly = 13 + (big ? 1 : 0), up = [0, 1, 0, 2][f & 3];
    R(4 + o, ly, 2, lh - (up === 1 ? 1 : 0), b); R(8 + o, ly, 2, lh - (up === 2 ? 1 : 0), b);
    return outlineChar(P.done());
  }
  if (pose === 'lie') {
    const W = bl + 14, H = 10, { P, R } = petPainter(W, H, dir === 1);
    R(2, 4, bl + 3, 4, b); R(2, 7, bl + 3, 1, l); R(0, 6, 3, 2, b);
    const hx = bl + 4; R(hx, 1, 7, 6, b); R(hx + 6, 4, 3, 2, l); R(hx + 8, 4, 1, 1, n); R(hx + 4, 3, 1, 1, e); R(hx + 1, 1, 2, 5, d); R(hx, 6, 2, 1, col);
    R(hx + 1, 8, 7, 2, b); R(hx + 6, 8, 2, 1, l);
    return outlineChar(P.done());
  }
  // schlafen: eingerollt
  const P = painter(18, 11);
  P.ell(9, 6, 8, 4, b); P.ell(9, 5, 6, 2.5, lit(b, 0.12)); P.ell(4, 6, 3.5, 3, b); P.rect(2, 4, 3, 4, d); P.rect(4, 7, 2, 1, n);
  P.rect(12, 8, 5, 2, d); if (C.col) P.rect(6, 8, 3, 1, col);
  return outlineChar(P.done());
}
function catArtPet(pal, pose, dir, f) {
  const C = PET_PALS[pal], b = KA(C.b), d = KA(C.d), l = KA(C.l), e = KA(C.e), n = KA(C.n);
  const walkL = [0, 1, 0, -1][f & 3];
  if (pose === 'walk' && (dir === 1 || dir === 3)) {
    const W = 18, H = 12, { P, R } = petPainter(W, H, dir === 1);
    R(4, 5, 9, 4, b); R(4, 8, 9, 1, l); for (const x of [6, 9]) R(x, 5, 1, 3, d);
    R(0, 1 + (f & 1), 1, 3, b); R(1, 3 + (f & 1), 1, 2, b); R(2, 4, 2, 2, b); R(0, 1 + (f & 1), 1, 1, d);
    R(12, 1, 5, 5, b); R(12, 0, 1, 1, b); R(15, 0, 1, 1, b); R(16, 3, 1, 1, l); R(14, 2, 1, 1, e); R(16, 4, 1, 1, n); R(13, 1, 1, 1, d);
    R(5 + walkL, 9, 1, 3, b); R(7 - walkL, 9, 1, 2, d); R(11 - walkL, 9, 1, 3, b); R(10 + walkL, 9, 1, 2, d);
    return outlineChar(P.done());
  }
  if (pose === 'walk' || pose === 'sit' || pose === 'paw') {
    const back = dir === 2 && pose === 'walk', W = 13, H = 15, { P, R } = petPainter(W, H, false);
    R(3, 1, 7, 6, b); R(3, 0, 2, 1, b); R(8, 0, 2, 1, b); R(4, 1, 1, 1, d); R(8, 1, 1, 1, d);
    if (!back) { R(4, 3, 2, 1, e); R(7, 3, 2, 1, e); R(6, 5, 1, 1, n); R(5, 6, 3, 1, l); } else { R(5, 2, 3, 1, d); }
    if (pose !== 'walk') {
      R(3, 7, 7, 6, b); R(5, 8, 3, 4, l); R(2, 10, 2, 3, b); R(9, 10, 2, 3, b);
      R(4, 12, 1, 2, b); if (pose !== 'paw') R(8, 12, 1, 2, b); else { R(9, 8, 1, 2, b); R(10, 7, 1, 1, l); }
      R(10, 11, 2, 1, b); R(11, 9, 1, 2, b); R(11, 8, 1, 1, d);
      return outlineChar(P.done());
    }
    R(4, 7, 5, 4, b); if (!back) R(5, 7, 3, 3, l); else { R(6, 3 - (f & 1), 1, 5, b); R(6, 2 - (f & 1), 1, 1, d); }
    const up = [0, 1, 0, 2][f & 3];
    R(4, 11, 1, 3 - (up === 1 ? 1 : 0), b); R(8, 11, 1, 3 - (up === 2 ? 1 : 0), b);
    for (const x of [4, 8]) R(x, 8, 1, 1, d);
    return outlineChar(P.done());
  }
  if (pose === 'lie') {
    const W = 20, H = 9, { P, R } = petPainter(W, H, dir === 1);
    R(3, 4, 10, 4, b); R(3, 7, 10, 1, l); for (const x of [5, 8, 11]) R(x, 4, 1, 2, d); R(0, 6, 3, 1, b); R(0, 5, 1, 1, d);
    R(13, 1, 5, 5, b); R(13, 0, 1, 1, b); R(16, 0, 1, 1, b); R(15, 2, 1, 1, e); R(17, 4, 1, 1, n); R(14, 7, 5, 1, b);
    return outlineChar(P.done());
  }
  const P = painter(15, 10), y0 = 2;
  P.ell(8, 5 + y0 - 2, 5.5, 2.6, b); P.rect(5, 1 + y0, 6, 1, lit(b, 0.2)); P.rect(4, 5 + y0, 9, 1, d);
  for (let x = 6; x < 12; x += 2) P.px(x, 2 + y0, d);
  P.ell(3, 3 + y0, 2.4, 2, b); P.px(1, 0 + y0, b); P.px(4, 0 + y0, b); P.px(2, 3 + y0, KA('#3a2418')); P.px(4, 3 + y0, KA('#3a2418')); P.px(3, 4 + y0, n);
  P.rect(5, 6 + y0, 8, 1, d);
  return outlineChar(P.done());
}
// Alle Bilder eines Tiers: { walk[dir][f], sit, lie[dir 1/3], sleep, paw }
function petFrames(kind, pal, big) {
  return cached('pet:' + kind + ':' + pal + ':' + (big ? 1 : 0), () => {
    const A = kind === 'gato' ? (po, di, f) => catArtPet(pal, po, di, f) : (po, di, f) => dogArt(pal, po, di, f, big);
    const walk = [0, 1, 2, 3].map(di => [0, 1, 2, 3].map(f => A('walk', di, f)));
    return { walk, sit: A('sit', 0, 0), paw: A('paw', 0, 0), lie: [A('lie', 3, 0), A('lie', 1, 0), A('lie', 3, 0), A('lie', 3, 0)], lieL: A('lie', 1, 0), sleep: A('sleep', 0, 0) };
  });
}
// =====================================================================
// Möbelhaus „Muebles Sol" (Fassade, 8 Kacheln breit) und Stand „Patitas"
// =====================================================================
function mueblesArt(W, H, seed) {
  const P = painter(W, H), L = painter(W, H), signs = [], lamps = [], chimneys = [];
  const pal = { wall: '#e6cfa0', shut: '#2f5f6b', roof: '#b0563a' };
  const nUp = H >= 160 ? 3 : 2, eave = H - 42 - nUp * 30, top = eave + 3;
  roof(P, 0, W, Math.round(eave * 0.24), eave, pal.roof, seed + 11);
  chimneys.push(chimney(P, Math.round(W * 0.72), Math.round(eave * 0.32), Math.round(eave * 0.62), pal.wall));
  facade(P, 0, W, top, pal.wall, seed + 21, 0, { patch: 0.8 });
  const cxs = [24, 64, 104], gy = H - 42;
  for (let k = 0; k < nUp; k++) {
    const fy = gy - (nUp - k) * 30 + 3;
    for (let i = 0; i < 3; i++) balconyWin(P, L, cxs[i] - 6, fy, 13, 20, { shut: pal.shut, balcony: k === nUp - 1 || i !== 1, flowers: ['#c8352c', '#f2c94c', '#e8e0d0'][i], unlit: (i + k) % 3 === 0 });
    band(P, 0, W, gy - (nUp - k - 1) * 30 - 2, pal.wall);
  }
  // Schild mit Sonne
  const sb = KA('#24406a'), sun = KA('#f2c33c');
  P.rect(6, H - 43, W - 12, 11, sb); P.rect(6, H - 43, W - 12, 1, lit(sb, 0.25)); P.rect(6, H - 33, W - 12, 1, lit(sb, -0.35));
  P.ell(17, H - 38, 3, 3, sun); for (const [dx, dy] of [[-5, 0], [5, 0], [0, -4], [0, 4], [-4, -3], [4, -3], [-4, 3], [4, 3]]) P.px(17 + dx, H - 38 + dy, sun);
  signs.push({ x: Math.round(W / 2 - textW('MUEBLES SOL') / 2) + 6, y: H - 41, col: '#f2c94c', text: 'MUEBLES SOL' });
  // Rahmen, Glastür (Kachel 1), großes Schaufenster
  const fr = KA('#2f3a4a');
  P.rect(2, H - 31, W - 4, 29, fr); P.rect(2, H - 31, W - 4, 1, lit(fr, 0.25));
  glass(P, L, 4, H - 28, 10, 22, { dark: '#3a2f2a', dark2: '#5a463a', lampA: '#ffe3a0', lampB: '#f0b060' });
  P.rect(16, H - 31, 17, 29, KA('#24406a')); glass(P, L, 18, H - 28, 13, 26, { dark: '#2f2a28', dark2: '#4a3d34' }); P.rect(24, H - 28, 1, 26, KA('#24406a')); P.rect(22, H - 16, 1, 2, KA('#d9b24a')); P.rect(26, H - 16, 1, 2, KA('#d9b24a'));
  glass(P, L, 36, H - 28, 88, 22, { dark: '#3a2f2a', dark2: '#5a463a', lampA: '#ffe3a0', lampB: '#f0b060' });
  P.rect(36, H - 8, 88, 2, KA('#c9b89a'));
  // Ausstellung im Fenster: Sofa, Stehlampe, Sessel, Pflanze
  const so = fpal('rojo'); P.rect(44, H - 18, 26, 7, so.c); P.rect(44, H - 18, 26, 1, so.l); P.rect(42, H - 15, 3, 6, so.d); P.rect(69, H - 15, 3, 6, so.d); P.rect(45, H - 11, 24, 2, so.l); P.rect(43, H - 9, 28, 1, so.dd);
  P.rect(78, H - 26, 7, 4, KA('#efe0b8')); P.rect(81, H - 22, 1, 13, KA('#3a3238')); P.rect(79, H - 9, 5, 1, KA('#3a3238')); L.rect(78, H - 26, 7, 4, KA('#fff4c8'));
  const ac = fpal('verde'); P.rect(93, H - 19, 10, 8, ac.c); P.rect(93, H - 19, 10, 1, ac.l); P.rect(91, H - 15, 3, 6, ac.d); P.rect(102, H - 15, 3, 6, ac.d); P.rect(92, H - 9, 13, 1, ac.dd);
  P.rect(112, H - 13, 8, 4, KA('#c8643a')); canopy(P, 116, H - 18, 5, 5, treePal('#2d4a24', '#3f6a30', '#5a8a3e', '#7aa650'), 3, 6, 1.5, 2.5);
  awning(P, 34, H - 32, 92, 4, '#e8a82a', '#f4ecd8', L);
  plinth(P, 0, W, 3, '#5a4a3a', 6);
  lamps.push({ x: 24, y: H - 34, r: 24 });
  const c = P.done(); paintSigns(c, signs);
  return { frames: [c], lights: [L.done()], lamps, spills: [[4, 10], [18, 13], [36, 88]], chimneys, door: [1] };
}
// Stand der Tierhilfe: Tisch mit Tuch, Schild „PATITAS · ADOPTA"
function patitasStandArt() {
  const P = painter(48, 40), cl = KA('#3f8a8a'), cll = lit(cl, 0.2), w = WOOD();
  P.rect(2, 0, 2, 24, w.d); P.rect(44, 0, 2, 24, w.d);
  P.rect(0, 2, 48, 12, KA('#f4ecd8')); P.rect(0, 2, 48, 1, KA('#ffffff')); P.rect(0, 13, 48, 1, KA('#c9bfa8'));
  for (let x = 0; x < 48; x += 6) P.rect(x, 0, 3, 2, cl);
  P.rect(0, 22, 48, 3, KA('#d9d4cc')); P.rect(0, 22, 48, 1, KA('#ffffff'));
  P.rect(1, 25, 46, 13, cl); P.rect(1, 25, 46, 1, cll); for (let x = 3; x < 46; x += 4) P.rect(x, 27, 2, 10, cll);
  // Pfotenabdruck auf dem Tuch
  const pw = KA('#f4ecd8'); P.ell(24, 33, 3, 2.4, pw); for (const dx of [-4, -1, 2, 5]) P.px(23 + dx, 29, pw);
  // Flyer, Spendendose
  P.rect(6, 19, 8, 3, KA('#ffffff')); P.rect(7, 20, 6, 1, KA('#3f8a8a')); P.rect(36, 16, 6, 6, KA('#e0b33e')); P.rect(38, 16, 2, 1, KA('#3a2a2a'));
  const c = outlineSel(P.done()); const g = c.getContext('2d');
  pixText(g, 'PATITAS', Math.round(24 - textW('PATITAS') / 2), 3, '#2f6a6a'); pixText(g, 'ADOPTA', Math.round(24 - textW('ADOPTA') / 2), 9, '#c8442f');
  return c;
}
// Gehege mit den Tieren zum Adoptieren (Bild f: 0/1 kleine Bewegung)
function patitasPenArt(f) {
  const P = painter(48, 26), w = WOOD();
  P.rect(0, 10, 48, 14, KA('#cfe0a0')); for (let i = 0; i < 30; i++) P.px((i * 13) % 46 + 1, 11 + (i * 7) % 12, KA('#9fbf6a'));
  const c0 = P.done(), g = c0.getContext('2d');
  const put = (img, x, y) => g.drawImage(img, x, y);
  put(petFrames('gato', 'gris').sleep, 2, 12);
  put(f ? petFrames('gato', 'naranja').sit : petFrames('gato', 'naranja').walk[0][0], 15, 8);
  put(f ? petFrames('perro', 'marron').walk[3][1] : petFrames('perro', 'marron').sit, f ? 24 : 26, f ? 12 : 6);
  put(petFrames('perro', 'negro', true).lie[0], 26, 15);
  const Q = painter(48, 26); Q.g.drawImage(c0, 0, 0);
  const D = Q.g.getImageData(0, 0, 48, 26); Q.d.set(D.data);
  for (let x = 0; x < 48; x += 4) Q.rect(x, 6, 1, 18, w.l);
  Q.rect(0, 6, 48, 1, w.ll); Q.rect(0, 15, 48, 1, w.c); Q.rect(0, 23, 48, 2, w.d);
  return outlineSel(Q.done());
}
// Hocker
function stoolArt(k) {
  const p = k === 'madera' ? WOOD() : fpal(k), w = WOOD(), P = painter(12, 16);
  P.ell(6, 3, 5.5, 2.5, p.c); P.ell(6, 2, 5, 1.6, p.l); P.rect(1, 4, 10, 1, p.d);
  P.rect(2, 5, 1, 11, w.d); P.rect(9, 5, 1, 11, w.dd); P.rect(5, 5, 2, 10, w.c); P.rect(2, 10, 8, 1, w.d);
  return outlineSel(P.done());
}
// Schild an der Wand (Möbelhaus)
function wallLabelArt(text) {
  const w = textW(text) + 8, P = painter(w, 11), b = KA('#24406a');
  P.rect(0, 0, w, 11, b); P.rect(0, 0, w, 1, lit(b, 0.3)); P.rect(0, 10, w, 1, lit(b, -0.3));
  const c = outlineSel(P.done()); pixText(c.getContext('2d'), text, 5, 3, '#f2c94c');
  return c;
}
