'use strict';
// =====================================================================
// Kino „Cine Avenida": Requisiten im Kino und Grafik der Kurzfilme
// (Filmszenen 160 × 90 Bildpunkte, Figuren in Originalgröße)
// =====================================================================
const CINE_RED = '#8e2430', CINE_GOLD = '#d9a640';
// ---------- Requisiten im Kino ----------
// Leinwand mit rotem Vorhang an der Rückwand
function pantallaArt() {
  const W = 256, H = 44, P = painter(W, H);
  const red = KA('#9a2430'), redl = lit(red, 0.2), redd = lit(red, -0.35), gold = KA(CINE_GOLD), goldl = lit(gold, 0.3);
  // Leinwand
  for (let y = 8; y < 40; y++) for (let x = 30; x < W - 30; x++) {
    const cx = (x - W / 2) / (W / 2 - 30), cy = (y - 24) / 16;
    P.px(x, y, mixC(KA('#f4f0e6'), KA('#c9c6cf'), Math.min(1, (cx * cx + cy * cy) * 0.45)));
  }
  P.rect(28, 7, W - 56, 1, KA('#2a1a1e')); P.rect(28, 40, W - 56, 2, KA('#2a1a1e')); P.rect(28, 7, 2, 35, KA('#2a1a1e')); P.rect(W - 30, 7, 2, 35, KA('#2a1a1e'));
  // Vorhänge mit Falten
  const curtain = (x0, x1, flip) => {
    for (let y = 4; y < H; y++) for (let x = x0; x < x1; x++) {
      const f = Math.sin((x - x0) * 0.9 + (flip ? 1.3 : 0)), gather = flip ? (x - x0) / (x1 - x0) : 1 - (x - x0) / (x1 - x0);
      let c = f > 0.45 ? redl : f < -0.5 ? redd : red;
      if (y > H - 4) c = lit(c, -0.2);
      if (y > 26 && y < 30 && gather > 0.55) c = (y === 27 || y === 28) ? gold : lit(gold, -0.3); // Raffhalter
      P.px(x, y, c);
    }
  };
  curtain(0, 28, false); curtain(W - 28, W, true);
  // Volant oben
  P.rect(0, 0, W, 5, red); P.rect(0, 0, W, 1, goldl); P.rect(0, 4, W, 1, gold);
  for (let x = 0; x < W; x += 8) { P.ell(x + 4, 5, 4, 2, red); P.px(x + 4, 7, gold); P.px(x + 4, 6, redd); }
  const c = outlineSel(P.done()), t = 'CINE AVENIDA';
  pixText(c.getContext('2d'), t, 1 + Math.round(W / 2 - textW(t) / 2), 22, '#b8b2bc');
  return c;
}
// Reihe mit vier roten Kinosesseln (von hinten)
function butacasArt() {
  const W = 64, H = 22, P = painter(W, H), red = KA('#a8303a'), redl = lit(red, 0.22), redd = lit(red, -0.3), dk = KA('#2a1a20');
  for (let i = 0; i < 4; i++) {
    const x = i * 16;
    P.rect(x + 1, 3, 14, 13, red); P.rect(x + 2, 2, 12, 1, red); P.rect(x + 2, 3, 3, 12, redl); P.rect(x + 12, 3, 2, 13, redd);
    P.rect(x + 3, 2, 10, 1, redl); P.rect(x + 1, 15, 14, 2, redd);
    P.rect(x + 5, 6, 6, 1, lit(red, -0.12)); P.rect(x + 5, 10, 6, 1, lit(red, -0.12));
    P.rect(x, 9, 1, 10, dk); P.rect(x + 15, 9, 1, 10, dk); P.px(x + 7, 4, KA(CINE_GOLD)); P.px(x + 8, 4, KA(CINE_GOLD));
  }
  P.rect(0, 17, W, 5, dk); P.rect(0, 17, W, 1, lit(dk, 0.25));
  return outlineSel(P.done());
}
// Taquilla: Holztheke mit Glasscheibe
function taquillaArt() {
  const W = 80, H = 30, P = painter(W, H), wd = KA('#5a1e24'), wl = lit(wd, 0.2), wdd = lit(wd, -0.35), gold = KA(CINE_GOLD), gl = KA('#cfe4ee');
  // Glas
  for (let y = 0; y < 12; y++) for (let x = 3; x < W - 3; x++) P.px(x, y, gl, 0.28);
  P.rect(2, 0, W - 4, 1, gold); for (const x of [2, 26, 52, W - 3]) P.rect(x, 0, 1, 12, gold);
  P.rect(30, 8, 20, 4, KA('#2a1a1e'), 0.35);
  for (let i = 0; i < 5; i++) P.px(8 + i, 2 + i, KA('#ffffff'), 0.7);
  // Theke
  P.rect(0, 12, W, 3, KA('#e9e1d0')); P.rect(0, 12, W, 1, KA('#ffffff')); P.rect(0, 14, W, 1, KA('#b9ad98'));
  P.rect(0, 15, W, 15, wd); P.rect(0, 15, W, 1, wdd);
  for (let x = 4; x < W - 6; x += 19) { P.rect(x, 17, 15, 10, wdd); P.rect(x + 1, 18, 13, 8, wl); P.rect(x + 2, 19, 11, 6, wd); }
  P.rect(0, 27, W, 3, wdd); P.rect(0, 27, W, 1, gold);
  // Ticketrolle und Kartenleser
  P.rect(60, 9, 6, 3, KA('#f1ece0')); P.rect(60, 9, 6, 1, KA('#e886a8')); P.rect(14, 9, 5, 3, KA('#3a3d40')); P.px(16, 9, KA('#7fd18a'));
  const c = outlineSel(P.done());
  const g = c.getContext('2d'); g.fillStyle = '#2a1014'; g.fillRect(25, 19, 32, 7); pixText(g, 'TAQUILLA', 1 + Math.round(W / 2 - textW('TAQUILLA') / 2), 20, '#ffd86a');
  return c;
}
// Bar-Theke mit Süßigkeitenvitrine
function barCineArt() {
  const W = 96, H = 28, P = painter(W, H), wd = KA('#5a1e24'), wl = lit(wd, 0.2), wdd = lit(wd, -0.35), gold = KA(CINE_GOLD);
  P.rect(0, 0, W, 4, KA('#e9e1d0')); P.rect(0, 0, W, 1, KA('#ffffff')); P.rect(0, 3, W, 1, KA('#b9ad98'));
  P.rect(0, 4, W, 24, wd); P.rect(0, 4, W, 1, wdd);
  // Vitrine mit Süßigkeiten
  P.rect(4, 7, 50, 14, KA('#2a1a1e')); for (let y = 8; y < 20; y++) for (let x = 5; x < 53; x++) P.px(x, y, KA('#cfe4ee'), 0.22);
  const sw = ['#e0463a', '#f2c33c', '#3f8a3e', '#3d7bd0', '#f08a24', '#e886a8', '#9a6ad0'].map(KA);
  for (let row = 0; row < 2; row++) for (let x = 6; x < 51; x += 4) { const c0 = sw[Math.floor(hash2(x, row, 31) * sw.length)]; P.rect(x, 10 + row * 5, 3, 3, c0); P.px(x, 10 + row * 5, lit(c0, 0.35)); }
  P.rect(5, 13, 48, 1, KA('#8a7a6a'));
  P.rect(58, 7, 34, 14, wdd); P.rect(59, 8, 32, 12, wl); P.rect(60, 9, 30, 10, wd);
  P.rect(0, 23, W, 5, wdd); P.rect(0, 23, W, 1, gold);
  const c = outlineSel(P.done());
  pixText(c.getContext('2d'), 'BAR', 1 + 75 - Math.round(textW('BAR') / 2), 12, '#ffd86a');
  return c;
}
// Popcornmaschine (auf der Theke)
function palomeraArt() {
  const W = 26, H = 28, P = painter(W, H), red = KA('#c8303a'), gold = KA(CINE_GOLD);
  P.rect(2, 0, 22, 6, red); P.rect(2, 0, 22, 1, lit(red, 0.25)); P.rect(1, 5, 24, 1, gold);
  for (let y = 6; y < 22; y++) for (let x = 3; x < 23; x++) P.px(x, y, KA('#e8f0f2'), 0.35);
  for (let y = 12; y < 22; y++) for (let x = 3; x < 23; x++) if (hash2(x, y, 5) < 0.85) P.px(x, y, lit(KA('#f6e08a'), (hash2(x, y, 9) - 0.5) * 0.3));
  for (let i = 0; i < 6; i++) P.px(5 + i * 3, 11 - (i & 1), KA('#fff4c0'));
  P.rect(10, 7, 6, 3, KA('#8a8a8a')); P.px(12, 10, KA('#f6e08a'));
  P.rect(2, 6, 1, 16, gold); P.rect(23, 6, 1, 16, gold);
  P.rect(1, 22, 24, 6, red); P.rect(1, 22, 24, 1, lit(red, -0.3));
  const c = outlineSel(P.done());
  pixText(c.getContext('2d'), 'POP', 1 + Math.round(W / 2 - textW('POP') / 2), 2, '#ffe9a0');
  return c;
}
// Getränkezapfanlage (auf der Theke)
function refrescosArt() {
  const W = 30, H = 24, P = painter(W, H), s = KA('#c9ced3'), sd = lit(s, -0.3);
  P.rect(1, 0, 28, 18, s); P.rect(1, 0, 28, 2, lit(s, 0.25)); P.rect(25, 0, 4, 18, sd);
  ['#c8303a', '#f08a24', '#3d7bd0'].forEach((h, i) => { P.rect(3 + i * 8, 4, 6, 7, KA(h)); P.rect(3 + i * 8, 4, 6, 1, lit(KA(h), 0.3)); P.rect(5 + i * 8, 12, 2, 3, KA('#3a3d40')); });
  P.rect(0, 18, 30, 6, sd); P.rect(2, 19, 26, 1, KA('#8d949a'));
  for (let i = 0; i < 3; i++) { P.rect(4 + i * 9, 14, 4, 5, KA('#f4f1ea')); P.rect(4 + i * 9, 14, 4, 1, KA('#e0463a')); }
  return outlineSel(P.done());
}
// Plakatständer vor dem Kino (draußen)
function carteleraArt() {
  const W = 18, H = 34, P = painter(W, H), gold = KA(CINE_GOLD), dk = KA('#2a1a1e');
  P.rect(1, 0, 16, 24, gold); P.rect(2, 1, 14, 22, KA('#1f3a6b'));
  P.rect(3, 2, 12, 4, KA('#c8303a')); P.ell(9, 13, 4, 4, KA('#f7e08a')); P.ell(9, 13, 2, 2, KA('#e8a33a'));
  P.rect(4, 19, 10, 1, KA('#e8e0d0')); P.rect(5, 21, 8, 1, KA('#e8e0d0'));
  P.rect(3, 24, 2, 10, dk); P.rect(13, 24, 2, 10, dk); P.rect(4, 29, 10, 1, dk);
  const c = outlineSel(P.done());
  pixText(c.getContext('2d'), 'HOY', 1 + Math.round(W / 2 - textW('HOY') / 2), 3, '#fff4c0');
  return c;
}
// Programmtafel im Foyer (an der Wand)
function carteleraInArt() {
  const W = 60, H = 30, P = painter(W, H), gold = KA(CINE_GOLD);
  P.rect(0, 0, W, H, gold); P.rect(0, 0, W, 1, lit(gold, 0.3));
  for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) P.px(x, y, lit(KA('#1e1418'), (fbm(x, y, 5, 4) - 0.5) * 0.2));
  for (let i = 0; i < 4; i++) { const y = 12 + i * 4; P.rect(6, y, 24 + (i * 7) % 11, 1, KA('#e8e0d0')); P.rect(44, y, 10, 1, KA('#ffd86a')); }
  const c = outlineSel(P.done());
  pixText(c.getContext('2d'), 'CARTELERA', 1 + Math.round(W / 2 - textW('CARTELERA') / 2), 4, '#ffd86a');
  return c;
}
// Filmplakat an der Wand (v = Index in FILMS)
function posterCineArt(v) {
  const f = FILMS[v % FILMS.length], W = 20, H = 28, P = painter(W, H), gold = KA(CINE_GOLD), col = KA(f.col);
  P.rect(0, 0, W, H, gold); P.rect(0, 0, W, 1, lit(gold, 0.3));
  for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) P.px(x, y, mixC(col, lit(col, -0.45), y / H));
  filmIcon(P, f.icon, 10, 12, 1);
  P.rect(4, 21, 12, 1, KA('#f4efe6')); P.rect(6, 23, 8, 1, KA('#f4efe6'), 0.6);
  return outlineSel(P.done());
}
// Videothek: Regal mit Filmschachteln
function videotecaArt() {
  const W = 48, H = 40, P = painter(W, H), wd = KA('#4a2a1e'), wl = lit(wd, 0.2), wdd = lit(wd, -0.3), back = KA('#2a1a16');
  P.rect(0, 8, W, H - 8, wd);
  for (let y = 11; y < H - 3; y++) for (let x = 3; x < W - 3; x++) P.px(x, y, back);
  P.rect(0, 8, 3, H - 8, wl); P.rect(W - 3, 8, 3, H - 8, wdd); P.rect(0, 8, W, 3, wl);
  const sp = ['#c8303a', '#1f3a6b', '#e8a33a', '#3f8a3e', '#6a4f94', '#2f9aa8', '#e8c84a', '#7a2a2a', '#f1ece0'].map(KA);
  for (const yb of [22, 33]) {
    P.rect(3, yb, W - 6, 2, wl);
    for (let x = 4; x < W - 5; x += 4) { if (hash2(x, yb, 3) < 0.12) continue; const c0 = sp[Math.floor(hash2(x, yb, 7) * sp.length)]; P.rect(x, yb - 9, 3, 9, c0); P.px(x + 1, yb - 7, lit(c0, 0.45)); P.px(x + 1, yb - 3, lit(c0, -0.3)); }
  }
  P.rect(0, H - 3, W, 3, wdd);
  P.rect(4, 0, W - 8, 8, KA('#2a1014')); P.rect(5, 1, W - 10, 6, KA(CINE_RED));
  const c = outlineSel(P.done());
  pixText(c.getContext('2d'), 'VÍDEOS', 1 + Math.round(W / 2 - textW('VÍDEOS') / 2), 2, '#ffd86a');
  return c;
}
// Absperrung mit roter Kordel
function cordonArt() {
  const W = 32, H = 18, P = painter(W, H), br = KA('#d9a640'), red = KA('#b02a36');
  for (const x of [2, 28]) { P.rect(x, 3, 2, 13, br); P.rect(x - 1, 2, 4, 2, lit(br, 0.3)); P.rect(x - 2, 15, 6, 3, lit(br, -0.25)); }
  for (let x = 4; x < 28; x++) { const y = 4 + Math.round(Math.sin((x - 4) / 24 * Math.PI) * 4); P.px(x, y, red); P.px(x, y + 1, lit(red, -0.3)); }
  return outlineSel(P.done());
}
// Hängeschild über der Tür zum Saal
function rotuloSalaArt() {
  const W = 30, H = 10, P = painter(W, H);
  P.rect(0, 0, W, H, KA(CINE_GOLD)); P.rect(1, 1, W - 2, H - 2, KA('#2a1014'));
  const c = outlineSel(P.done());
  pixText(c.getContext('2d'), 'SALA 1', 1 + Math.round(W / 2 - textW('SALA 1') / 2), 3, '#ffd86a');
  return c;
}
// Wandleuchte im Art-déco-Stil
function apliqueArt() {
  const P = painter(12, 14), gold = KA(CINE_GOLD);
  P.rect(5, 0, 2, 4, gold); P.rect(2, 4, 8, 2, gold); P.rect(3, 6, 6, 5, KA('#fff0c0')); P.rect(3, 6, 6, 1, KA('#ffffff')); P.rect(4, 11, 4, 2, gold);
  return outlineSel(P.done());
}

// ---------- Kleine Bildsymbole (Plakate, Gegenstände) ----------
function filmIcon(P, k, cx, cy, s = 1) {
  const R = (x, y, w, h, c) => P.rect(Math.round(cx + x * s), Math.round(cy + y * s), Math.max(1, Math.round(w * s)), Math.max(1, Math.round(h * s)), KA(c));
  const E = (x, y, rx, ry, c) => P.ell(Math.round(cx + x * s), Math.round(cy + y * s), rx * s, ry * s, KA(c));
  if (k === 'perro') { R(-6, -1, 10, 5, '#a8743a'); R(2, -5, 5, 5, '#a8743a'); R(5, -4, 2, 4, '#6a4424'); R(6, -2, 2, 1, '#2a1a14'); R(3, -4, 1, 1, '#2a1a14'); R(-6, 4, 2, 3, '#a8743a'); R(1, 4, 2, 3, '#a8743a'); R(-8, -3, 2, 3, '#a8743a'); }
  else if (k === 'taza') { R(-5, -3, 9, 7, '#f4f1ea'); R(4, -2, 2, 4, '#f4f1ea'); R(-4, -3, 7, 2, '#7a4a2a'); R(-7, 4, 13, 2, '#e8e0d0'); R(-2, -7, 1, 3, '#e8e0d0'); R(1, -8, 1, 3, '#e8e0d0'); }
  else if (k === 'paraguas') { E(0, -1, 7, 5, '#d8352c'); R(-7, -1, 15, 2, '#d8352c'); R(0, 0, 1, 8, '#3a2a22'); R(-2, 7, 3, 1, '#3a2a22'); R(-4, -4, 2, 1, '#f08a7a'); }
  else if (k === 'sarten') { E(-1, 1, 6, 3, '#3a3d40'); E(-1, 0, 5, 2, '#e8c84a'); R(5, 0, 6, 2, '#5a3a2a'); R(-3, -1, 2, 1, '#f6e08a'); }
  else if (k === 'tren') { R(-7, -6, 14, 11, '#2f5f98'); R(-6, -5, 12, 4, '#cfe4ee'); R(-7, 1, 14, 1, '#e3b13c'); E(-4, 6, 2, 2, '#2a2a2e'); E(4, 6, 2, 2, '#2a2a2e'); R(-1, -8, 2, 2, '#f6e08a'); }
  else if (k === 'llave') { E(-4, 0, 3, 3, '#e3b13c'); E(-4, 0, 1, 1, '#3f8a3e'); R(-1, -1, 9, 2, '#e3b13c'); R(5, 1, 1, 2, '#e3b13c'); R(7, 1, 1, 3, '#e3b13c'); R(-6, -2, 1, 1, '#fff4c0'); }
  else if (k === 'sol') { E(0, 0, 4, 4, '#f6d04a'); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; R(Math.round(Math.cos(a) * 6), Math.round(Math.sin(a) * 6), 1, 1, '#f6d04a'); } R(-8, 6, 16, 2, '#2f9aa8'); }
  else if (k === 'proyector') { E(-3, -3, 3, 3, '#cfc6b4'); E(3, -3, 3, 3, '#cfc6b4'); E(-3, -3, 1, 1, '#3a3d40'); E(3, -3, 1, 1, '#3a3d40'); R(-6, 0, 11, 5, '#3a3d40'); R(5, 1, 3, 3, '#5a6066'); R(-4, 5, 2, 3, '#3a3d40'); R(1, 5, 2, 3, '#3a3d40'); }
  else if (k === 'carta') { R(-7, -4, 14, 9, '#f1ece0'); for (let i = 0; i < 7; i++) { R(-7 + i, -4 + Math.floor(i / 1.4), 1, 1, '#c9bfa8'); R(6 - i, -4 + Math.floor(i / 1.4), 1, 1, '#c9bfa8'); } R(3, -3, 3, 3, '#c8303a'); }
}
// Kinoplakat als Bild für Listen und für die Wohnung
function filmPoster(f) {
  return cached('fposter:' + f.id, () => {
    const W = 30, H = 42, P = painter(W, H), gold = KA(CINE_GOLD), col = KA(f.col);
    P.rect(0, 0, W, H, gold); P.rect(0, 0, W, 1, lit(gold, 0.3)); P.rect(0, H - 1, W, 1, lit(gold, -0.3));
    for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) P.px(x, y, mixC(lit(col, 0.1), lit(col, -0.5), y / H));
    for (let i = 0; i < 9; i++) P.px(3 + hash2(i, 1, f.id.length) * (W - 6), 3 + hash2(i, 2, 7) * 12, KA('#fff4c0'), 0.6);
    filmIcon(P, f.icon, 15, 19, 1);
    P.rect(4, 32, W - 8, 1, KA('#f4efe6')); P.rect(7, 34, W - 14, 1, KA('#f4efe6'), 0.6);
    const c = P.done();
    pixText(c.getContext('2d'), f.lvl, 1 + Math.round(W / 2 - textW(f.lvl) / 2), 36, '#fff4c0');
    return c;
  });
}
const posterURL = f => cached('fposterURL:' + f.id, () => filmPoster(f).toDataURL());

// ---------- Filmszenen ----------
const FILM_W = 160, FILM_H = 90, FILM_FY = 80;
const FILM_BG = {
  salon() {
    const P = painter(FILM_W, FILM_H), wall = KA('#e8c9a0');
    for (let y = 0; y < 58; y++) for (let x = 0; x < FILM_W; x++) P.px(x, y, (x % 12 < 6) ? wall : lit(wall, -0.04));
    P.rect(0, 46, FILM_W, 12, KA('#b07a4a')); P.rect(0, 46, FILM_W, 1, lit(KA('#b07a4a'), 0.3));
    floorWood(P, 58);
    // Fenster, Bild, Sofa, Lampe, Teppich
    windowFilm(P, 98, 10, 26, 28, '#9fd0ec');
    P.rect(66, 16, 20, 15, KA('#c9a227')); P.rect(68, 18, 16, 11, KA('#6aa84f')); P.rect(68, 18, 16, 5, KA('#9fd0ec')); P.ell(80, 20, 2, 2, KA('#f7d76b'));
    P.rect(10, 40, 46, 22, KA('#4a74b5')); P.rect(10, 40, 46, 3, lit(KA('#4a74b5'), 0.2)); P.rect(6, 46, 6, 18, KA('#3f62a0')); P.rect(54, 46, 6, 18, KA('#3f62a0')); P.rect(14, 52, 18, 8, lit(KA('#4a74b5'), 0.1)); P.rect(34, 52, 18, 8, lit(KA('#4a74b5'), 0.1));
    P.rect(19, 44, 8, 7, KA('#e8c84a')); P.rect(140, 22, 1, 42, KA('#3a2a22')); P.rect(134, 16, 13, 8, KA('#f1d8a0')); P.rect(136, 62, 9, 2, KA('#3a2a22'));
    P.ell(80, 82, 52, 6, KA('#a8463c')); P.ell(80, 82, 46, 4, KA('#c8603c'));
    return P.done();
  },
  cocina() {
    const P = painter(FILM_W, FILM_H);
    for (let y = 0; y < 60; y++) for (let x = 0; x < FILM_W; x++) { const ox = x % 8, oy = y % 8; P.px(x, y, ox === 0 || oy === 0 ? KA('#c9d2d6') : (ox + oy === 8 ? KA('#6a9ac8') : KA('#eef2f2'))); }
    windowFilm(P, 20, 8, 28, 22, '#9fd0ec');
    // Schränke und Arbeitsplatte
    P.rect(0, 0, FILM_W, 6, KA('#d8c8a8'));
    for (let x = 60; x < 124; x += 16) { P.rect(x, 6, 15, 18, KA('#e8dcc0')); P.rect(x + 11, 13, 2, 4, KA('#8a7a6a')); }
    P.rect(0, 44, FILM_W, 3, KA('#7a5a3a')); P.rect(0, 47, FILM_W, 15, KA('#d8c8a8'));
    for (let x = 2; x < FILM_W; x += 20) { P.rect(x, 49, 18, 11, KA('#c8b898')); P.rect(x + 8, 52, 2, 1, KA('#7a6a5a')); }
    P.rect(70, 40, 22, 4, KA('#3a3d40')); P.ell(76, 42, 3, 1, KA('#5a6066')); P.ell(86, 42, 3, 1, KA('#5a6066'));
    P.rect(132, 16, 22, 46, KA('#e9ecee')); P.rect(132, 16, 22, 2, KA('#ffffff')); P.rect(132, 34, 22, 1, KA('#b9c0c6')); P.rect(150, 22, 1, 8, KA('#7a8086')); P.rect(150, 38, 1, 10, KA('#7a8086'));
    for (let i = 0; i < 3; i++) { P.rect(104 + i * 7, 12, 1, 8 + i * 2, KA('#5a6066')); P.ell(104 + i * 7, 22 + i * 2, 2, 1, KA('#8a9096')); }
    for (let y = 62; y < FILM_H; y++) for (let x = 0; x < FILM_W; x++) { const c0 = ((x >> 3) + (y >> 3)) & 1 ? KA('#d8d0c0') : KA('#a8483c'); P.px(x, y, lit(c0, -(FILM_H - y) * 0.004)); }
    return P.done();
  },
  parque() {
    const P = painter(FILM_W, FILM_H);
    sky(P, 40, '#8fc4e8', '#d4ecf6');
    for (let x = 0; x < FILM_W; x++) { const h = 10 + Math.round(fbm(x, 0, 14, 5) * 14); for (let y = 40 - h; y < 52; y++) P.px(x, y, lit(KA('#3f6a30'), (fbm(x, y, 6, 9) - 0.5) * 0.4)); }
    for (let y = 52; y < FILM_H; y++) for (let x = 0; x < FILM_W; x++) P.px(x, y, lit(KA('#6f963f'), (fbm(x, y, 5, 3) - 0.5) * 0.25));
    for (let y = 70; y < 86; y++) for (let x = 0; x < FILM_W; x++) P.px(x, y, lit(KA('#c49a6b'), (hash2(x, y, 4) - 0.5) * 0.12));
    P.rect(118, 56, 30, 3, KA('#7a4a2c')); P.rect(118, 52, 30, 2, KA('#7a4a2c')); P.rect(120, 59, 2, 6, KA('#3a2a22')); P.rect(144, 59, 2, 6, KA('#3a2a22'));
    P.rect(16, 30, 2, 36, KA('#2b2a2e')); P.rect(13, 26, 8, 5, KA('#2b2a2e')); P.rect(14, 27, 6, 3, KA('#f6e8b0'));
    for (let i = 0; i < 20; i++) P.px(hash2(i, 3, 1) * FILM_W, 60 + hash2(i, 4, 1) * 8, KA(['#f2c94c', '#e886a8', '#f4efe6'][i % 3]));
    return P.done();
  },
  calle() { return streetFilm(false); },
  noche() { return streetFilm(true); },
  cafe() {
    const P = painter(FILM_W, FILM_H);
    for (let y = 0; y < 60; y++) for (let x = 0; x < FILM_W; x++) P.px(x, y, lit(KA('#efe2c6'), (fbm(x, y, 10, 2) - 0.5) * 0.08));
    for (let y = 30; y < 38; y++) for (let x = 0; x < FILM_W; x++) { const ox = x % 8, oy = (y - 30) % 8, dx = Math.abs(ox - 4), dy = Math.abs(oy - 4); P.px(x, y, dx + dy === 2 ? KA('#2f5f98') : KA('#eef0ea')); }
    windowFilm(P, 8, 6, 30, 22, '#9fd0ec');
    P.rect(60, 4, 40, 18, KA('#2c3a33')); P.rect(58, 2, 44, 2, KA('#8a5a36')); for (let i = 0; i < 3; i++) P.rect(64, 9 + i * 4, 20 + i * 4, 1, KA('#cfd6cf'));
    for (const y of [12, 22]) { P.rect(110, y, 46, 2, KA('#7a4a2c')); for (let x = 112; x < 154; x += 5) P.rect(x, y - 7, 3, 7, KA(['#2f6b3f', '#8a4a22', '#c9a25a', '#e8e0d0'][(x >> 2) & 3])); }
    P.rect(90, 46, 70, 4, KA('#e9e4da')); P.rect(90, 50, 70, 14, KA('#7a4a2c')); for (let x = 92; x < 160; x += 4) P.rect(x, 60, 4, 4, ((x >> 2) & 1) ? KA('#2f5f98') : KA('#eef0ea'));
    P.rect(120, 36, 22, 10, KA('#c9ced3')); P.rect(122, 38, 6, 3, KA('#3a3d40')); P.rect(132, 38, 6, 3, KA('#3a3d40'));
    for (let y = 60; y < FILM_H; y++) for (let x = 0; x < FILM_W; x++) { const ts = 10, ox = x % ts, oy = y % ts; P.px(x, y, ox === 0 || oy === 0 ? KA('#a88a6a') : (Math.abs(ox - 5) + Math.abs(oy - 5) < 3 ? KA('#c4583a') : KA('#efe3c8'))); }
    return P.done();
  },
  libreria() {
    const P = painter(FILM_W, FILM_H);
    for (let y = 0; y < 60; y++) for (let x = 0; x < FILM_W; x++) P.px(x, y, lit(KA('#9fae8e'), (fbm(x, y, 12, 6) - 0.5) * 0.08));
    for (const sx of [4, 52]) { P.rect(sx, 4, 44, 56, KA('#5a3826')); for (const yb of [17, 30, 43, 56]) { P.rect(sx + 2, yb, 40, 2, KA('#7a4a2c')); bookRow(P, sx + 3, sx + 41, yb, sx * 3 + yb, null, false); } }
    P.rect(104, 6, 50, 10, KA('#2f5f6a'));
    P.rect(104, 44, 56, 4, KA('#e9e4da')); P.rect(104, 48, 56, 16, KA('#6b4029')); P.rect(140, 36, 8, 8, KA('#3a3d40')); P.rect(141, 37, 6, 5, KA('#7fd18a'));
    P.rect(112, 38, 10, 6, KA('#8a3a2e')); P.rect(113, 37, 8, 1, KA('#f1ece0'));
    floorWood(P, 60);
    const c = P.done(); pixText(c.getContext('2d'), 'LIBROS', 1 + 129 - Math.round(textW('LIBROS') / 2), 9, '#f4efe6');
    return c;
  },
  estacion() {
    const P = painter(FILM_W, FILM_H);
    for (let y = 0; y < 30; y++) for (let x = 0; x < FILM_W; x++) P.px(x, y, lit(KA('#c8b89a'), (fbm(x, y, 9, 8) - 0.5) * 0.1));
    for (let x = 0; x < FILM_W; x += 32) { P.rect(x + 14, 0, 4, 64, KA('#5a5a66')); P.rect(x + 13, 0, 6, 3, KA('#3a3a44')); }
    for (let y = 30; y < 54; y++) for (let x = 0; x < FILM_W; x++) P.px(x, y, mixC(KA('#9fc4dc'), KA('#d8e4e8'), (y - 30) / 24));
    P.rect(0, 54, FILM_W, 4, KA('#6a5a4a')); for (let x = 0; x < FILM_W; x += 6) P.rect(x, 56, 4, 2, KA('#4a3a2a')); P.rect(0, 55, FILM_W, 1, KA('#b9b5ad'));
    for (let y = 58; y < FILM_H; y++) for (let x = 0; x < FILM_W; x++) P.px(x, y, lit(KA('#cdbfa6'), (hash2(x >> 3, y >> 2, 3) - 0.5) * 0.08));
    P.rect(0, 58, FILM_W, 2, KA('#e3b13c'));
    // Bahnhofsuhr und Abfahrtstafel
    P.rect(79, 4, 2, 6, KA('#3a3a44')); P.ell(80, 14, 6, 6, KA('#3a3a44')); P.ell(80, 14, 5, 5, KA('#f4f1ea')); P.rect(80, 10, 1, 4, KA('#2a2a2e')); P.rect(80, 14, 3, 1, KA('#2a2a2e'));
    P.rect(110, 6, 44, 16, KA('#1e2430')); P.rect(110, 6, 44, 1, KA('#5a6066'));
    const c = P.done(), g = c.getContext('2d');
    pixText(g, 'SEVILLA', 113, 8, '#ffd86a'); pixText(g, '9:00', 140, 15, '#ffd86a'); pixText(g, 'VÍA 2', 113, 15, '#e8e0d0');
    return c;
  },
  playa() { return beachFilm(false); },
  playaTarde() { return beachFilm(true); },
  sala() { return salaFilm(false); },
  salaLlena() { return salaFilm(true); }
};
function sky(P, h, top, bot) { for (let y = 0; y < h; y++) for (let x = 0; x < FILM_W; x++) P.px(x, y, mixC(KA(top), KA(bot), y / h)); }
function floorWood(P, y0) {
  for (let y = y0; y < FILM_H; y++) for (let x = 0; x < FILM_W; x++) {
    const row = Math.floor((y - y0) / 4), off = (row * 17) % 30;
    let c = lit(KA('#a8774a'), (hash2(Math.floor((x + off) / 30), row, 5) - 0.5) * 0.14);
    if ((y - y0) % 4 === 0 || (x + off) % 30 === 0) c = lit(c, -0.25);
    P.px(x, y, lit(c, -(FILM_H - y) * 0.004));
  }
}
function windowFilm(P, x, y, w, h, skyHex, night) {
  P.rect(x - 2, y - 2, w + 4, h + 4, KA('#f1eadb'));
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P.px(x + i, y + j, night ? mixC(KA('#1e2a4a'), KA('#3a4a6a'), j / h) : mixC(KA(skyHex), KA('#e4f2f8'), j / h));
  P.rect(x + (w >> 1), y, 1, h, KA('#f1eadb')); P.rect(x, y + (h >> 1), w, 1, KA('#f1eadb'));
  P.rect(x - 5, y - 3, 4, h + 8, KA('#c8603c')); P.rect(x + w + 1, y - 3, 4, h + 8, KA('#c8603c'));
}
function streetFilm(night) {
  const P = painter(FILM_W, FILM_H);
  const facs = [['#e3c27a', 0, 46], ['#d88a5a', 46, 38], ['#efe2c6', 84, 40], ['#c8a0b8', 124, 36]];
  sky(P, 14, night ? '#0e1430' : '#8fc4e8', night ? '#2a2a50' : '#d4ecf6');
  if (night) { P.ell(140, 6, 3, 3, KA('#f4f0d8')); for (let i = 0; i < 12; i++) P.px(hash2(i, 1, 9) * FILM_W, hash2(i, 2, 9) * 12, KA('#f4f0d8'), 0.7); }
  facs.forEach(([hex, x0, w], k) => {
    const base = night ? lit(KA(hex), -0.55) : KA(hex);
    for (let y = 8 + (k & 1) * 4; y < 62; y++) for (let x = x0; x < x0 + w; x++) P.px(x, y, lit(base, (fbm(x, y, 9, k) - 0.5) * 0.08));
    P.rect(x0, 8 + (k & 1) * 4, w, 2, lit(base, -0.25));
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const wx = x0 + 6 + i * (w / 2), wy = 18 + j * 18 + (k & 1) * 2, litW = night && hash2(k, i * 2 + j, 4) < 0.6;
      P.rect(wx, wy, 9, 12, litW ? KA('#ffd88a') : night ? KA('#1e2430') : KA('#3d5f86')); P.rect(wx - 1, wy + 12, 11, 2, night ? lit(KA('#d8d0c0'), -0.5) : KA('#d8d0c0'));
      if (!litW) P.rect(wx + 1, wy + 1, 2, 4, night ? KA('#2a3040') : KA('#8ab4d8'));
    }
  });
  if (night) { // Kino an der Ecke mit Leuchtschrift
    P.rect(124, 46, 36, 16, KA('#3a1014')); P.rect(124, 46, 36, 2, KA(CINE_GOLD));
    for (let x = 126; x < 160; x += 3) P.px(x, 49, KA('#fff3b0'));
  }
  for (let y = 62; y < FILM_H; y++) for (let x = 0; x < FILM_W; x++) { let c = KA('#cdbfa6'); if ((x % 16 === 0) || ((y - 62) % 8 === 0)) c = KA('#988a74'); P.px(x, y, night ? lit(c, -0.5) : c); }
  P.rect(0, 62, FILM_W, 2, night ? lit(KA('#e2d8c4'), -0.5) : KA('#e2d8c4'));
  // Laterne
  P.rect(30, 24, 2, 56, KA('#2b2a2e')); P.rect(27, 20, 8, 5, KA('#2b2a2e')); P.rect(28, 21, 6, 3, night ? KA('#fff0a0') : KA('#f6e8b0'));
  const c = P.done();
  if (night) {
    const g = c.getContext('2d'); pixText(g, 'CINE', 134, 52, '#ffd86a');
    const L = painter(FILM_W, FILM_H); L.ell(31, 40, 22, 30, KA('#fff0a0'), 0.12); L.ell(142, 60, 26, 14, KA('#ffd86a'), 0.1); g.drawImage(L.done(), 0, 0);
  } else { const g = c.getContext('2d'); g.fillStyle = '#2f5f98'; g.fillRect(140, 30, 12, 10); pixText(g, '12', 142, 32, '#ffffff'); g.fillStyle = '#2b2a2e'; g.fillRect(145, 40, 2, 40); }
  return c;
}
function beachFilm(late) {
  const P = painter(FILM_W, FILM_H);
  sky(P, 40, late ? '#e86a4a' : '#7ec0ec', late ? '#f8c878' : '#d8f0fa');
  const sx = late ? 116 : 130, sy = late ? 34 : 10;
  P.ell(sx, sy, 7, 7, KA(late ? '#ffe08a' : '#fff4c0'));
  for (let y = 40; y < 56; y++) for (let x = 0; x < FILM_W; x++) {
    let c = mixC(KA(late ? '#6a4a8a' : '#2f8ab8'), KA(late ? '#c8705a' : '#5ab8d8'), (y - 40) / 16);
    if (hash2(x >> 2, y, 6) < 0.08) c = lit(c, 0.25);
    if (late && Math.abs(x - sx) < 6 - (y - 40) * 0.2 && (y & 1)) c = KA('#ffd88a');
    P.px(x, y, c);
  }
  for (let x = 0; x < FILM_W; x++) { const y = 55 + Math.round(Math.sin(x * 0.2) * 1); P.px(x, y, KA('#f4f8f8')); }
  for (let y = 57; y < FILM_H; y++) for (let x = 0; x < FILM_W; x++) P.px(x, y, lit(KA(late ? '#e0b880' : '#ecd29a'), (fbm(x, y, 4, 5) - 0.5) * 0.18 - (late ? 0.08 : 0)));
  // Sonnenschirm und Handtuch
  P.rect(24, 34, 1, 34, KA('#5a3a2a')); P.ell(24, 34, 16, 6, KA('#e0463a')); P.rect(8, 34, 33, 2, KA('#e0463a')); for (let x = 10; x < 40; x += 8) P.rect(x, 30, 4, 6, KA('#f4efe6'));
  P.rect(30, 70, 22, 6, KA('#3d7bd0')); for (let x = 32; x < 52; x += 4) P.rect(x, 70, 2, 6, KA('#f4efe6'));
  return P.done();
}
function salaFilm(full) {
  const P = painter(FILM_W, FILM_H);
  for (let y = 0; y < FILM_H; y++) for (let x = 0; x < FILM_W; x++) P.px(x, y, lit(KA('#3a1420'), -(y < 50 ? 0 : (y - 50) * 0.006)));
  for (let x = 0; x < FILM_W; x += 10) P.rect(x, 0, 4, 50, KA('#4a1a28'));
  // Leinwand mit Licht
  for (let y = 4; y < 34; y++) for (let x = 34; x < 126; x++) P.px(x, y, mixC(KA('#f4f0e6'), KA('#b8c8d8'), Math.abs(x - 80) / 60));
  P.rect(26, 2, 10, 36, KA('#9a2430')); P.rect(124, 2, 10, 36, KA('#9a2430')); P.rect(26, 0, 108, 3, KA(CINE_GOLD));
  // Sitzreihen (hinter den Figuren)
  for (let r = 0; r < 3; r++) {
    const y = 40 + r * 8;
    for (let x = 4 + (r & 1) * 5; x < FILM_W - 6; x += 10) {
      if (Math.abs(x - 80) < 8) continue; // Mittelgang
      P.rect(x, y, 8, 7, KA('#a8303a')); P.rect(x, y, 8, 1, KA('#c8505a'));
      if (full) { const hx = x + 4, hc = KA(['#2a1a14', '#5a3a22', '#c8a24a', '#e8e0d0', '#8a3a22'][Math.floor(hash2(x, r, 3) * 5)]); P.ell(hx, y - 2, 3, 3, KA('#e8b890')); P.ell(hx, y - 3, 3, 2, hc); }
    }
  }
  for (let y = 66; y < FILM_H; y++) for (let x = 0; x < FILM_W; x++) P.px(x, y, ((x >> 2) + (y >> 2)) % 5 === 0 ? KA('#d9a640') : KA('#2c1c2a'));
  const c = P.done();
  if (!full) pixText(c.getContext('2d'), 'CINE AVENIDA', 1 + 80 - Math.round(textW('CINE AVENIDA') / 2), 16, '#8a8a96');
  else { const L = painter(FILM_W, FILM_H); for (let y = 0; y < 40; y++) for (let x = 0; x < FILM_W; x++) if (Math.abs(x - 80 - (y - 40) * 0.2) < 3 + (40 - y) * 0.6) L.px(x, y, KA('#fff8e0'), 0.05); c.getContext('2d').drawImage(L.done(), 0, 0); }
  return c;
}
// Gegenstände in Filmen (Anker: unten Mitte)
const FILM_ITEMS = {
  plato: { at: 'floor', draw(P, x, y) { P.ell(x, y - 2, 6, 2, KA('#c8303a')); P.ell(x, y - 3, 5, 1, KA('#7a4a2a')); } },
  pelota: { at: 'floor', draw(P, x, y) { P.ell(x, y - 4, 4, 4, KA('#d8352c')); P.px(x - 2, y - 6, KA('#ffffff')); P.rect(x - 4, y - 4, 9, 1, KA('#f4efe6')); } },
  taza: { at: 'table', draw(P, x, y) { P.rect(x - 4, y - 7, 7, 6, KA('#f4f1ea')); P.rect(x + 3, y - 6, 2, 3, KA('#f4f1ea')); P.rect(x - 3, y - 7, 5, 1, KA('#7a4a2a')); P.rect(x - 6, y - 1, 12, 1, KA('#e8e0d0')); } },
  paraguas: { at: 'head', draw(P, x, y) { P.ell(x, y, 13, 6, KA('#d8352c')); P.rect(x - 13, y, 27, 2, lit(KA('#d8352c'), -0.2)); for (let i = -12; i <= 12; i += 6) P.px(x + i, y + 2, KA('#7a1a14')); P.rect(x, y + 2, 1, 16, KA('#3a2a22')); P.rect(x - 6, y - 4, 4, 1, KA('#f08a7a')); } },
  paraguasGrande: { at: 'head', draw(P, x, y) { P.ell(x, y - 2, 26, 8, KA('#2f5f98')); P.rect(x - 26, y - 2, 53, 3, lit(KA('#2f5f98'), -0.2)); for (let i = -24; i <= 24; i += 8) P.px(x + i, y + 1, KA('#1a2f58')); P.rect(x, y + 1, 1, 18, KA('#3a2a22')); P.rect(x - 10, y - 7, 6, 1, KA('#6a9ad8')); } },
  patatas: { at: 'table', draw(P, x, y) { P.ell(x, y - 3, 8, 3, KA('#8a5a2a')); for (let i = 0; i < 6; i++) P.ell(x - 5 + (i % 3) * 5, y - 6 - Math.floor(i / 3) * 3, 2, 2, KA('#c89a5a')); } },
  receta: { at: 'hand', draw(P, x, y) { P.rect(x - 5, y - 8, 10, 8, KA('#f4efe6')); for (let i = 0; i < 3; i++) P.rect(x - 4, y - 6 + i * 2, 7 - i, 1, KA('#8a7a6a')); } },
  sarten: { at: 'table', draw(P, x, y) { P.ell(x, y - 2, 7, 2, KA('#3a3d40')); P.ell(x, y - 3, 6, 1, KA('#e8c84a')); P.rect(x + 7, y - 3, 7, 2, KA('#5a3a2a')); P.px(x - 2, y - 3, KA('#f6e08a')); } },
  tortilla: { at: 'table', draw(P, x, y) { P.ell(x, y - 1, 8, 2, KA('#f4f1ea')); P.ell(x, y - 3, 6, 2, KA('#e8b84a')); P.rect(x - 6, y - 3, 12, 1, KA('#c8902a')); } },
  maleta: { at: 'floor', draw(P, x, y) { P.rect(x - 7, y - 11, 14, 11, KA('#7a4a2a')); P.rect(x - 7, y - 11, 14, 1, lit(KA('#7a4a2a'), 0.3)); P.rect(x - 2, y - 13, 5, 2, KA('#3a2a22')); P.rect(x - 7, y - 6, 14, 1, KA('#c9a24a')); } },
  jaula: { at: 'floor', draw(P, x, y) { P.rect(x, y - 24, 1, 24, KA('#5a5a66')); P.rect(x - 4, y - 1, 9, 1, KA('#5a5a66')); for (let i = -7; i <= 7; i += 2) P.rect(x + i, y - 40 + Math.abs(i) * 0.6, 1, 16 - Math.abs(i) * 0.6, KA(CINE_GOLD)); P.rect(x - 8, y - 25, 17, 2, KA(CINE_GOLD)); P.rect(x - 1, y - 43, 3, 3, KA(CINE_GOLD)); } },
  llave: { at: 'mid', draw(P, x, y, t) { P.ell(x - 3, y, 2, 2, KA('#e3b13c')); P.rect(x - 1, y, 6, 1, KA('#e3b13c')); P.px(x + 3, y + 1, KA('#e3b13c')); P.px(x + 5, y + 1, KA('#e3b13c')); if (((t * 3) | 0) & 1) { P.px(x - 5, y - 3, KA('#fff4c0')); P.px(x + 6, y - 2, KA('#fff4c0')); } } },
  castillo: { at: 'floor', draw(P, x, y) { const s = KA('#d8b878'); P.rect(x - 9, y - 7, 18, 7, s); P.rect(x - 4, y - 13, 8, 6, s); for (const i of [-9, -5, 3, 7]) P.rect(x + i, y - 9, 2, 2, s); P.rect(x - 1, y - 4, 2, 4, lit(s, -0.3)); P.rect(x, y - 18, 1, 5, KA('#5a3a2a')); P.rect(x + 1, y - 18, 4, 2, KA('#e0463a')); } },
  carta: { at: 'hand', draw(P, x, y) { P.rect(x - 6, y - 8, 12, 8, KA('#f1ece0')); for (let i = 0; i < 6; i++) { P.px(x - 6 + i, y - 8 + Math.floor(i * 0.6), KA('#b9ad98')); P.px(x + 5 - i, y - 8 + Math.floor(i * 0.6), KA('#b9ad98')); } P.rect(x + 2, y - 7, 3, 3, KA('#c8303a')); } },
  tren: { at: 'train', draw(P, x, y, t) {
    const off = Math.max(0, 1 - t / 3) * 170, x0 = Math.round(x - 10 + off);
    for (let k = 0; k < 3; k++) {
      const cx = x0 + k * 62; P.rect(cx, 26, 58, 28, KA('#2f5f98')); P.rect(cx, 26, 58, 2, KA('#6a9ad8')); P.rect(cx, 44, 58, 2, KA('#e3b13c'));
      for (let i = 0; i < 4; i++) P.rect(cx + 4 + i * 13, 30, 10, 9, KA('#cfe4ee'));
      P.ell(cx + 10, 55, 3, 2, KA('#2a2a2e')); P.ell(cx + 48, 55, 3, 2, KA('#2a2a2e'));
    }
  } }
};
const FILM_ITEM_Y = { floor: 0, table: -14, hand: -14, head: -36, mid: -30, train: 0 };
// kleiner Tisch unter Gegenständen, die auf dem Tisch stehen
function filmTable(P, x, y) { P.rect(x - 12, y - 14, 24, 3, KA('#8a5a36')); P.rect(x - 12, y - 14, 24, 1, KA('#b07a4a')); P.rect(x - 10, y - 11, 2, 11, KA('#5a3a26')); P.rect(x + 8, y - 11, 2, 11, KA('#5a3a26')); }
// Tiere (Hund Pipo, Papagei Capitán): f = Bildnummer, dir 1 links / 3 rechts
function filmAnimal(kind, f, dir) {
  return cached('fanim:' + kind + ':' + f + ':' + dir, () => {
    const P = painter(20, 16), flip = dir === 1;
    const X = x => flip ? 19 - x : x, R = (x, y, w, h, c) => { for (let i = 0; i < w; i++) P.rect(X(x + i), y, 1, h, KA(c)); };
    if (kind === 'perro') {
      const b = '#a8743a', d = '#6a4424';
      R(3, 7, 11, 5, b); R(12, 3, 6, 6, b); R(16, 5, 3, 2, b); R(18, 5, 1, 1, '#2a1a14'); R(14, 4, 1, 1, '#2a1a14'); R(12, 3, 2, 5, d);
      R(4, 12, 2, 4 - (f & 1), b); R(11, 12, 2, 3 + (f & 1), b); R(3, 7, 11, 1, '#c08a4a');
      R(1, f & 1 ? 4 : 6, 2, 3, b); R(7, 9, 4, 1, '#c8303a');
    } else {
      const g = '#3f9a3e';
      R(7, 4, 6, 8, g); R(9, 1, 5, 4, g); R(13, 2, 2, 2, '#e8c84a'); R(11, 2, 1, 1, '#1a1a1a'); R(7, 6, 3, 5, '#c8303a');
      R(8, 12, 3, 4, '#3d7bd0'); R(9, 12 - (f & 1), 1, 1, g); R(9, 15, 4, 1, '#5a5a66');
    }
    return P.done();
  });
}
// Sprechblasen-Symbole
function filmEmote(P, k, x, y) {
  P.rect(x - 5, y - 6, 11, 8, KA('#ffffff')); P.rect(x - 4, y - 7, 9, 1, KA('#ffffff')); P.rect(x - 4, y + 2, 9, 1, KA('#ffffff')); P.px(x - 1, y + 3, KA('#ffffff'));
  const c = KA(k === '♥' ? '#e0505a' : '#2a2a3a');
  if (k === '!') { P.rect(x, y - 5, 1, 4, c); P.px(x, y, c); }
  else if (k === '?') { P.rect(x - 1, y - 5, 3, 1, c); P.px(x + 2, y - 4, c); P.px(x + 1, y - 3, c); P.px(x, y - 2, c); P.px(x, y, c); }
  else if (k === '♥') { P.rect(x - 3, y - 4, 2, 2, c); P.rect(x + 1, y - 4, 2, 2, c); P.rect(x - 2, y - 3, 4, 2, c); P.px(x - 1, y - 1, c); P.px(x, y - 1, c); P.rect(x - 3, y - 3, 6, 1, c); P.px(x - 1, y, c); P.px(x, y, c); }
  else if (k === '♪') { P.rect(x, y - 5, 1, 5, c); P.rect(x + 1, y - 5, 2, 1, c); P.rect(x - 2, y - 1, 2, 2, c); }
  else { P.px(x - 3, y - 1, c); P.px(x, y - 1, c); P.px(x + 3, y - 1, c); }
}
