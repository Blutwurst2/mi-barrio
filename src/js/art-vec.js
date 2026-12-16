'use strict';
// =====================================================================
// Block 8: Grafik für die Nachbarn – Kiosk, Gitarre, Postkarten, Wetter
// =====================================================================

// ---------- Zeitungskiosk an der Plaza (3 Kacheln breit) ----------
// open: Klappe oben, Zeitschriften sichtbar · sonst Rollladen unten
function kioskArt(open) {
  const P = painter(48, 46), gr = KA('#2f6a4f'), gl = lit(gr, 0.22), gd = lit(gr, -0.28), cream = KA('#f4ecd8');
  // Dach mit Überstand
  P.rect(0, 2, 48, 5, gd); P.rect(1, 1, 46, 1, gr); P.rect(0, 2, 48, 1, gl); P.rect(3, 0, 42, 1, gd);
  for (let x = 1; x < 47; x += 4) P.px(x, 6, lit(gd, -0.2));
  // Schild
  P.rect(4, 7, 40, 7, cream); P.rect(4, 7, 40, 1, KA('#ffffff')); P.rect(4, 13, 40, 1, KA('#c9bfa8'));
  // Korpus
  P.rect(2, 14, 44, 30, gr); P.rect(2, 14, 2, 30, gl); P.rect(44, 14, 2, 30, gd); P.rect(2, 43, 44, 1, gd);
  if (open) {
    // Klappe als Vordach
    P.rect(6, 14, 36, 2, gl); P.rect(6, 16, 36, 1, gd);
    // Fenster mit Zeitschriften
    P.rect(6, 17, 36, 14, KA('#3a2f2a'));
    const cols = ['#e0463a', '#3f6aa8', '#f2c23c', '#e886a8', '#6aa84f', '#f4efe6', '#c8442f', '#5a8ad0', '#e8a23a'];
    for (let i = 0; i < 9; i++) { const x = 7 + i * 4, y = 18 + (i % 2); P.rect(x, y, 3, 5, KA(cols[i])); P.px(x, y, lit(KA(cols[i]), 0.3)); P.rect(x, y + 3, 3, 1, KA('#f4efe6')); }
    for (let i = 0; i < 8; i++) { const x = 8 + i * 4; P.rect(x, 25, 3, 5, KA(cols[(i + 4) % 9])); P.rect(x, 26, 3, 1, KA('#2a1d17')); }
    // Theke mit Zeitungen
    P.rect(4, 31, 40, 3, KA('#c9a27a')); P.rect(4, 31, 40, 1, KA('#e2c49a'));
    for (let x = 6; x < 42; x += 7) { P.rect(x, 29, 6, 2, KA('#ece7da')); P.rect(x + 1, 29, 3, 1, KA('#8f897c')); }
    // Bonbongläser
    P.ell(38, 28, 2, 2, KA('#bfe0ee')); P.px(38, 28, KA('#e0463a')); P.px(37, 29, KA('#f2c23c'));
  } else {
    // Rollladen
    P.rect(6, 15, 36, 18, KA('#8f9aa0'));
    for (let y = 16; y < 33; y += 2) P.rect(6, y, 36, 1, KA('#6f7a80'));
    P.rect(22, 31, 4, 1, KA('#3a3a3a'));
    P.rect(4, 33, 40, 1, gd);
  }
  // Seitliche Zeitungsständer und Sockel
  P.rect(5, 35, 10, 7, gd); P.rect(33, 35, 10, 7, gd);
  for (const x of [6, 34]) { P.rect(x, 36, 8, 5, KA('#ece7da')); P.rect(x + 1, 37, 6, 1, KA('#2a2a2a')); P.rect(x + 1, 39, 4, 1, KA('#8f897c')); }
  P.rect(17, 35, 14, 8, gd); P.rect(18, 36, 12, 6, lit(gd, 0.1));
  const c = outlineSel(P.done()), g = c.getContext('2d');
  pixText(g, 'PRENSA', Math.round(25 - textW('PRENSA') / 2), 9, '#2f6a4f');
  return c;
}

// ---------- Andrés mit Gitarre (von vorn, 2 Bilder: Anschlag) ----------
function guitarFrames(look) {
  const base = makeCharacter(look);
  const mk = (strum, blink) => {
    const src = base[0][blink ? 3 : 0], { c, g } = mkCanvas(src.width, src.height);
    g.drawImage(src, 0, 0);
    const P = painter(src.width, src.height), wood = KA('#b8743a'), wd = lit(wood, -0.3), wl = lit(wood, 0.2), ink = KA('#2a1a1f');
    // Korpus unten links, Hals nach rechts oben
    P.ell(6, 22, 4.6, 3.6, ink); P.ell(6, 22, 3.8, 2.8, wood); P.ell(5, 21, 1.6, 1, wl); P.ell(7, 22, 1.2, 1.2, KA('#3a2414'));
    for (let k = 0; k < 8; k++) { P.px(10 + k, 20 - Math.round(k * 0.75), ink); P.px(10 + k, 21 - Math.round(k * 0.75), wd); }
    P.rect(16, 13, 2, 2, ink); P.px(16, 13, wl);
    // Hand
    const sk = KA(look.skin), sd = lit(sk, -0.18);
    P.rect(strum ? 7 : 8, strum ? 23 : 21, 2, 2, sk); P.px(strum ? 8 : 9, strum ? 24 : 22, sd);
    P.rect(14, 16, 2, 2, sk);
    g.drawImage(P.done(), 0, 0);
    return c;
  };
  const F = base.map(a => a.slice());
  F.sit = base.sit;
  F[0] = [mk(false), mk(true), mk(false), mk(false, true), mk(true), mk(false)];
  return F;
}
// offener Gitarrenkoffer mit Münzen (am Boden)
function guitarCaseArt() {
  const P = painter(22, 9), cs = KA('#2a2a33'), in_ = KA('#8e2430');
  P.ell(11, 5, 10, 3.6, cs); P.ell(11, 5, 8.5, 2.6, in_); P.ell(4, 5, 2.6, 2.2, cs); P.ell(4, 5, 1.6, 1.4, in_);
  for (const [x, y] of [[9, 4], [12, 5], [14, 4], [10, 6], [16, 5]]) { P.px(x, y, KA('#e8c04a')); P.px(x + 1, y, KA('#b8902a')); }
  return outlineSel(P.done());
}

// ---------- Postkarten ----------
const POST_MOTIFS = ['playa', 'montana', 'catedral', 'pueblo', 'faro', 'girasoles'];
function postScene(P, m, x0, y0, w, h) {
  const X = f => x0 + Math.round(f * w), Y = f => y0 + Math.round(f * h), R = (a, b, c, d, col) => P.rect(X(a), Y(b), Math.max(1, X(c) - X(a)), Math.max(1, Y(d) - Y(b)), KA(col));
  if (m === 'playa') {
    R(0, 0, 1, 0.5, '#8fd0f0'); R(0, 0.5, 1, 0.7, '#2f8fc8'); R(0, 0.62, 1, 0.66, '#bfe6f6'); R(0, 0.7, 1, 1, '#f2d896');
    P.ell(X(0.8), Y(0.2), Math.max(1, w * 0.07), Math.max(1, h * 0.1), KA('#f7d76b'));
    R(0.25, 0.55, 0.27, 0.9, '#6a4a2a'); P.ell(X(0.26), Y(0.55), Math.max(1, w * 0.12), Math.max(1, h * 0.07), KA('#e0463a')); P.px(X(0.26), Y(0.5), KA('#ffffff'));
  } else if (m === 'montana') {
    R(0, 0, 1, 1, '#9fd0ec');
    for (const [cx, hh, col] of [[0.3, 0.75, '#6a7a8a'], [0.68, 0.85, '#5a6a7a']]) for (let j = 0; j < h * hh; j++) { const yy = y0 + h - 1 - j, half = Math.round((h * hh - j) * w / h * 0.6); P.rect(X(cx) - half, yy, half * 2 + 1, 1, KA(col)); if (j > h * hh * 0.72) P.rect(X(cx) - half, yy, half * 2 + 1, 1, KA('#f4f8fa')); }
    R(0, 0.82, 1, 1, '#5a9a4a');
  } else if (m === 'catedral') {
    R(0, 0, 1, 1, '#f2c48a'); R(0, 0.85, 1, 1, '#c9a27a');
    R(0.3, 0.35, 0.7, 0.85, '#d8c49a'); R(0.22, 0.15, 0.34, 0.85, '#cbb68c'); R(0.66, 0.15, 0.78, 0.85, '#cbb68c');
    P.px(X(0.28), Y(0.1), KA('#8a6a4a')); P.px(X(0.72), Y(0.1), KA('#8a6a4a')); R(0.45, 0.55, 0.55, 0.85, '#6a4a3a'); P.ell(X(0.5), Y(0.45), Math.max(1, w * 0.05), Math.max(1, h * 0.06), KA('#3f6aa8'));
  } else if (m === 'pueblo') {
    R(0, 0, 1, 1, '#8fc8ec'); P.ell(X(0.5), Y(1), w * 0.7, h * 0.55, KA('#c9a25a'));
    for (const [a, b] of [[0.2, 0.55], [0.38, 0.45], [0.55, 0.5], [0.7, 0.6], [0.3, 0.7], [0.5, 0.68]]) { R(a, b, a + 0.12, b + 0.12, '#fbf8f2'); R(a, b - 0.04, a + 0.12, b, '#c2552f'); P.px(X(a + 0.04), Y(b + 0.06), KA('#3f6aa8')); }
  } else if (m === 'faro') {
    R(0, 0, 1, 0.6, '#f2b860'); R(0, 0.6, 1, 1, '#2f6fa8'); R(0, 0.66, 1, 0.68, '#7fb0d8');
    P.ell(X(0.2), Y(0.85), w * 0.3, h * 0.25, KA('#6a5a4a'));
    R(0.16, 0.2, 0.26, 0.7, '#fbf8f2'); R(0.16, 0.35, 0.26, 0.42, '#e0463a'); R(0.16, 0.55, 0.26, 0.62, '#e0463a'); R(0.15, 0.14, 0.27, 0.2, '#3a3a3a'); P.px(X(0.21), Y(0.12), KA('#fff3a0'));
  } else {
    R(0, 0, 1, 0.45, '#8fd0f0'); R(0, 0.45, 1, 1, '#4f8a3a');
    for (let i = 0; i < 14; i++) { const a = (i * 0.137) % 1, b = 0.5 + (i * 0.29) % 0.45; P.px(X(a), Y(b), KA('#f2c23c')); P.px(X(a) + 1, Y(b), KA('#e0a020')); P.px(X(a), Y(b) + 1, KA('#6a4a2a')); }
    P.ell(X(0.8), Y(0.18), Math.max(1, w * 0.06), Math.max(1, h * 0.1), KA('#f7d76b'));
  }
}
// Vorderseite groß (für das Lesefenster)
function postcardFront(m) {
  return cached('pcF:' + m, () => {
    const P = painter(60, 40); P.rect(0, 0, 60, 40, KA('#fbf8f2')); postScene(P, m, 2, 2, 56, 36);
    return P.done();
  });
}
// kleine Postkarte an der Wand
function postcardWallArt(m) {
  const P = painter(14, 10); P.rect(0, 0, 14, 10, KA('#fbf8f2')); postScene(P, m, 1, 1, 12, 8);
  return outlineSel(P.done());
}
// Postkarte auf dem Fußboden (frisch eingeworfen)
function postOnFloorArt() {
  const P = painter(10, 7); P.rect(0, 0, 10, 7, KA('#fbf8f2')); P.rect(6, 1, 3, 2, KA('#e0463a')); P.rect(1, 3, 4, 1, KA('#8f897c')); P.rect(1, 5, 5, 1, KA('#8f897c'));
  return outlineSel(P.done());
}
// Konzertplakat von Andrés (Wand)
function andresPosterArt() {
  const P = painter(16, 22);
  P.rect(0, 0, 16, 22, KA('#f2c23c')); P.rect(1, 1, 14, 20, KA('#2a2a44'));
  P.ell(8, 9, 4, 3, KA('#b8743a')); P.ell(8, 9, 1.4, 1.4, KA('#2a1a1f'));
  for (let k = 0; k < 6; k++) P.px(11 + Math.round(k * 0.5), 7 - k, KA('#b8743a'));
  P.rect(2, 3, 2, 1, KA('#f2c23c')); P.rect(12, 14, 2, 1, KA('#e0463a'));
  const c = outlineSel(P.done()); pixText(c.getContext('2d'), 'LIVE', 3, 15, '#f4efe2');
  return c;
}

// Topf mit Geranien (Geschenk von Julia)
function geraniumArt() {
  const P = painter(14, 18), pot = KA('#c2552f'), leaf = KA('#4f8a3a'), ld = lit(leaf, -0.25), red = KA('#e0463a'), rl = lit(red, 0.3);
  P.rect(3, 11, 8, 6, pot); P.rect(2, 10, 10, 2, lit(pot, 0.15)); P.rect(9, 12, 2, 5, lit(pot, -0.25)); P.rect(3, 16, 8, 1, lit(pot, -0.3));
  for (const [x, y, r] of [[4, 8, 2.6], [9, 8, 2.6], [7, 6, 3], [3, 5, 2], [11, 5, 2]]) { P.ell(x, y, r, r * 0.8, ld); P.ell(x, y - 0.5, r - 0.8, r * 0.6, leaf); }
  for (const [x, y] of [[4, 3], [8, 2], [11, 3], [6, 5], [10, 6]]) { P.rect(x - 1, y - 1, 3, 2, red); P.px(x, y - 1, rl); P.px(x, y, KA('#f4d03c')); }
  return outlineSel(P.done());
}

// ---------- kleine Symbole für die Oberfläche (Data-URL) ----------
const _vecIcons = {};
function vecIcon(id) {
  if (_vecIcons[id]) return _vecIcons[id];
  const P = painter(16, 16), ink = KA('#2a1d17');
  const sun = (x, y, r) => { P.ell(x, y, r + 1, r + 1, ink); P.ell(x, y, r, r, KA('#f7c843')); P.px(x - 1, y - 1, KA('#fff0a0')); };
  const cloud = (x, y, col) => { P.ell(x, y + 1, 6, 3, ink); P.ell(x - 2, y, 3.4, 3.2, ink); P.ell(x + 2, y - 1, 3.6, 3.6, ink); P.ell(x, y + 1, 5, 2.2, col); P.ell(x - 2, y, 2.4, 2.2, col); P.ell(x + 2, y - 1, 2.6, 2.6, col); };
  if (id === 'sol') { sun(8, 8, 4); for (const [x, y] of [[8, 1], [8, 14], [1, 8], [14, 8], [3, 3], [13, 3], [3, 13], [13, 13]]) P.px(x, y, KA('#e8a020')); }
  else if (id === 'nubes') { sun(11, 5, 3); cloud(7, 9, KA('#f4f6f8')); }
  else if (id === 'lluvia') { cloud(8, 6, KA('#c8d0d8')); for (const [x, y] of [[4, 11], [7, 13], [10, 11], [13, 13], [6, 15]]) { P.px(x, y, KA('#3f8ad0')); P.px(x, y + 1, KA('#3f8ad0')); } }
  else if (id === 'viento') { for (const [y, l] of [[4, 10], [8, 13], [12, 8]]) { P.rect(1, y, l, 1, ink); P.px(l + 1, y - 1, ink); } P.px(9, 10, KA('#6aa84f')); P.px(10, 10, KA('#4f8a3a')); P.px(12, 3, KA('#d98a30')); }
  else if (id === 'libreta') { P.rect(3, 1, 11, 14, ink); P.rect(4, 2, 9, 12, KA('#c8442f')); P.rect(4, 2, 1, 12, KA('#8e2430')); P.rect(6, 4, 5, 4, KA('#fbf3e2')); P.ell(8.5, 5.4, 1.2, 1.2, KA('#e6b48e')); P.rect(7, 7, 3, 1, KA('#3f6aa8')); P.rect(6, 10, 5, 1, KA('#f2c23c')); }
  else if (id === 'paquete') { P.rect(2, 4, 12, 10, ink); P.rect(3, 5, 10, 8, KA('#c9a27a')); P.rect(3, 5, 10, 1, KA('#e2c49a')); P.rect(7, 5, 2, 8, KA('#8a6a4a')); P.rect(4, 9, 3, 2, KA('#fbf8f2')); }
  else if (id === 'periodico') { P.rect(1, 3, 14, 11, ink); P.rect(2, 4, 12, 9, KA('#ece7da')); P.rect(3, 5, 10, 2, KA('#2a2a2a')); for (let y = 8; y < 12; y += 2) { P.rect(3, y, 4, 1, KA('#8f897c')); P.rect(9, y, 4, 1, KA('#8f897c')); } }
  else if (id === 'postal') { P.rect(1, 3, 14, 10, ink); P.rect(2, 4, 12, 8, KA('#fbf8f2')); postScene(P, 'playa', 2, 4, 7, 8); P.rect(10, 5, 3, 2, KA('#e0463a')); P.rect(10, 8, 3, 1, KA('#8f897c')); P.rect(10, 10, 3, 1, KA('#8f897c')); }
  return (_vecIcons[id] = P.done().toDataURL());
}
