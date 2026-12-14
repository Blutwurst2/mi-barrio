'use strict';
// =====================================================================
// Supermarkt-Grafik: Produkte (klein), Regale, Kühlregale, Obststände,
// Kasse, Frischetheke, Schilder
// =====================================================================

// ---------- Produkte im Kleinformat ----------
// Breite je Art; gezeichnet wird mit Unterkante auf yb (Regalbrett)
const ITEM_W = { carton: 5, bottle: 4, bottleW: 5, wine: 3, can: 4, canL: 6, jar: 5, bag: 5, bagT: 6, box: 6, biscuit: 7, baguette: 3, loaf: 7, muffin: 5, eggs: 8, yogurt: 7, butter: 6, sack: 7, rolls: 8, pump: 4, tub: 6, pizza: 8, ham: 8, cheese: 7, sausage: 7, york: 7 };
function drawItem(P, k, x, yb, c1, c2) {
  const a = KA(c1), b = c2 ? KA(c2) : lit(a, -0.3), al = lit(a, 0.28), ad = lit(a, -0.28), wh = KA('#f6f4ee'), st = KA('#b9bdc2'), y = yb;
  switch (k) {
    case 'carton': // Tetrapak
      P.rect(x, y - 7, 5, 7, a); P.rect(x + 1, y - 9, 3, 2, lit(a, -0.08)); P.px(x + 2, y - 9, ad); P.rect(x, y - 4, 5, 2, b); P.rect(x, y - 7, 1, 7, al); P.rect(x + 4, y - 7, 1, 7, ad); break;
    case 'bottle': // Ölflasche
      P.rect(x + 1, y - 10, 2, 1, KA('#3a3d40')); P.rect(x + 1, y - 9, 2, 2, a); P.rect(x, y - 7, 4, 7, a); P.rect(x, y - 5, 4, 2, b); P.px(x, y - 7, al); P.rect(x + 3, y - 7, 1, 7, ad); break;
    case 'bottleW': // Wasserflasche
      P.rect(x + 1, y - 10, 3, 1, b); P.rect(x + 1, y - 9, 3, 1, lit(a, 0.1)); for (let j = 8; j >= 1; j--) for (let i = 0; i < 5; i++) P.px(x + i, y - j, i === 0 ? al : i === 4 ? ad : a, 0.9); P.rect(x, y - 5, 5, 2, b); break;
    case 'wine':
      P.rect(x + 1, y - 11, 1, 3, KA('#2a1a1f')); P.rect(x, y - 8, 3, 8, a); P.rect(x, y - 5, 3, 3, b); P.px(x, y - 8, al); break;
    case 'can':
      P.rect(x, y - 6, 4, 6, a); P.rect(x, y - 6, 4, 1, st); P.rect(x, y - 4, 4, 2, b); P.rect(x, y - 5, 1, 5, al); P.rect(x + 3, y - 5, 1, 5, ad); break;
    case 'canL': // flache Dose
      P.rect(x, y - 4, 6, 4, a); P.rect(x, y - 4, 6, 1, st); P.rect(x + 1, y - 3, 3, 2, b); P.rect(x + 5, y - 3, 1, 3, ad); break;
    case 'jar':
      P.rect(x, y - 7, 5, 2, b); P.rect(x, y - 7, 5, 1, lit(b, 0.2)); P.rect(x, y - 5, 5, 5, a); P.rect(x + 1, y - 4, 3, 2, wh); P.px(x, y - 5, al); P.rect(x + 4, y - 5, 1, 5, ad); break;
    case 'bag': // Vakuum-Packung (Reis, Kaffee)
      P.rect(x, y - 8, 5, 8, a); P.rect(x, y - 8, 5, 1, lit(a, -0.12)); P.rect(x, y - 5, 5, 2, b); P.px(x, y - 7, al); P.rect(x + 4, y - 7, 1, 7, ad); break;
    case 'bagT': // Nudelbeutel mit Fenster
      P.rect(x, y - 7, 6, 7, a); P.rect(x + 1, y - 5, 4, 3, b); P.px(x + 2, y - 4, lit(b, 0.3)); P.rect(x, y - 7, 6, 1, lit(a, 0.2)); P.rect(x + 5, y - 6, 1, 6, ad); break;
    case 'box': // Müslischachtel
      P.rect(x, y - 9, 6, 9, a); P.rect(x, y - 9, 6, 1, al); P.ell(x + 3, y - 3, 2, 1, wh); P.rect(x + 1, y - 7, 4, 2, b); P.rect(x + 5, y - 8, 1, 8, ad); break;
    case 'biscuit': // Kekspackung, liegend
      P.rect(x, y - 4, 7, 4, a); P.rect(x, y - 4, 7, 1, al); P.rect(x + 2, y - 3, 3, 2, b); P.px(x + 6, y - 2, ad); P.px(x, y - 1, ad); break;
    case 'baguette': // stehende Stange
      P.rect(x, y - 11, 3, 11, a); P.rect(x, y - 11, 1, 11, al); P.rect(x + 2, y - 11, 1, 11, ad); for (let j = 9; j > 1; j -= 3) P.px(x + 1, y - j, lit(a, 0.4)); P.rect(x, y - 3, 3, 3, KA('#e9dcc0')); break;
    case 'loaf': // Toastbrot im Beutel
      P.rect(x, y - 6, 7, 6, a); P.rect(x + 1, y - 7, 5, 1, a); P.rect(x, y - 6, 7, 1, al); P.rect(x + 2, y - 4, 3, 2, KA('#3d7bd0')); P.rect(x + 6, y - 6, 1, 6, ad); break;
    case 'muffin':
      P.rect(x + 1, y - 3, 3, 3, KA('#e9dcc0')); P.px(x + 2, y - 2, KA('#c9b896')); P.ell(x + 2, y - 4, 2, 1, a); P.px(x + 1, y - 5, al); break;
    case 'eggs': // Eierkarton
      P.rect(x, y - 3, 8, 3, a); P.rect(x, y - 3, 8, 1, lit(a, 0.15)); for (let i = 0; i < 3; i++) { P.rect(x + 1 + i * 2 + (i > 0 ? i - 1 : 0), y - 5, 2, 2, b); P.px(x + 1 + i * 2 + (i > 0 ? i - 1 : 0), y - 5, lit(b, 0.3)); } P.rect(x + 7, y - 3, 1, 3, ad); break;
    case 'yogurt': // Viererpack
      for (let i = 0; i < 2; i++) { P.rect(x + i * 4, y - 5, 3, 5, a); P.rect(x + i * 4, y - 5, 3, 1, b); P.px(x + i * 4, y - 4, al); } P.rect(x, y - 2, 7, 1, b); break;
    case 'butter':
      P.rect(x, y - 3, 6, 3, a); P.rect(x, y - 3, 6, 1, al); P.rect(x + 2, y - 3, 2, 3, b); P.px(x + 5, y - 1, ad); break;
    case 'sack': // Tierfutter-Beutel
      P.rect(x + 1, y - 10, 5, 1, lit(a, -0.1)); P.rect(x, y - 9, 7, 9, a); P.rect(x, y - 9, 1, 9, al); P.rect(x + 6, y - 9, 1, 9, ad);
      P.ell(x + 3, y - 4, 2, 1, b); P.px(x + 2, y - 6, b); P.px(x + 4, y - 6, b); break;
    case 'rolls': // Toilettenpapier
      for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { P.rect(x + i * 4, y - 6 + j * 3, 4, 3, a); P.px(x + 1 + i * 4, y - 5 + j * 3, KA('#d8d8d0')); }
      P.rect(x, y - 4, 8, 1, b); break;
    case 'pump': // Seifenspender
      P.rect(x + 1, y - 9, 2, 1, KA('#f4f4f0')); P.px(x + 3, y - 9, KA('#f4f4f0')); P.rect(x + 1, y - 8, 2, 1, KA('#d8d8d0')); P.rect(x, y - 7, 4, 7, a); P.rect(x, y - 4, 4, 2, wh); P.px(x, y - 7, al); P.rect(x + 3, y - 6, 1, 6, ad); break;
    case 'tub': // Eisbecher
      P.rect(x, y - 4, 6, 4, a); P.rect(x - 0, y - 5, 6, 1, b); P.rect(x + 1, y - 3, 4, 1, b); P.px(x + 5, y - 2, ad); break;
    case 'pizza': // Pizzakarton
      P.rect(x, y - 3, 8, 3, KA('#f4f0e6')); P.ell(x + 4, y - 2, 2, 1, a); P.px(x + 3, y - 2, b); P.px(x + 5, y - 2, b); P.rect(x, y - 3, 8, 1, KA('#ffffff')); break;
    case 'ham': // Schinkenkeule (liegend)
      P.ell(x + 4, y - 3, 4, 2, a); P.rect(x + 7, y - 3, 2, 1, KA('#e9dcc0')); P.ell(x + 3, y - 3, 2, 1, b); P.px(x + 2, y - 5, al); break;
    case 'cheese': // Käselaib
      P.ell(x + 3, y - 3, 3, 2, a); P.rect(x, y - 3, 7, 2, a); P.rect(x, y - 2, 7, 1, ad); P.px(x + 2, y - 4, al); P.px(x + 4, y - 3, b); break;
    case 'sausage':
      for (let i = 0; i < 6; i++) P.px(x + i, y - 2 - (i === 0 || i === 5 ? 0 : 1), a); for (let i = 1; i < 5; i++) P.px(x + i, y - 2, ad); P.px(x + 6, y - 1, KA('#e9dcc0')); P.px(x + 2, y - 3, al); break;
    case 'york':
      P.rect(x, y - 4, 7, 4, a); P.rect(x, y - 4, 7, 1, al); P.rect(x + 6, y - 4, 1, 4, ad); P.rect(x, y - 1, 7, 1, b); break;
    default:
      P.rect(x, y - 6, 5, 6, a);
  }
  return ITEM_W[k] || 5;
}
// Lose Ware in Kisten (Obst & Gemüse) – Fläche w×h ab (x, y) füllen
function fillLoose(P, x, y, w, h, kind, hex) {
  const a = KA(hex), al = lit(a, 0.32), ad = lit(a, -0.3), seed = hex.length * 7 + kind.length;
  if (kind === 'banana') {
    for (let j = 0; j < h; j += 2) for (let i = (j / 2) % 2 ? 1 : 0; i < w - 3; i += 4) { P.rect(x + i, y + j + 1, 4, 1, a); P.px(x + i, y + j, a); P.px(x + i + 3, y + j, ad); P.px(x + i + 1, y + j + 1, al); P.px(x + i + 4, y + j + 1, KA('#5a4a2a')); }
    return;
  }
  if (kind === 'lettuce') {
    for (let i = 0; i < w - 3; i += 5) { P.ell(x + i + 2, y + h - 3, 2.5, 2, a); P.px(x + i + 2, y + h - 4, al); P.px(x + i + 1, y + h - 3, lit(a, 0.15)); P.px(x + i + 4, y + h - 2, ad); }
    return;
  }
  for (let j = 0; j < h - 1; j += 2) for (let i = (j / 2) % 2; i < w - 1; i += 3) {
    const v = hash2(x + i, y + j, seed), c = kind === 'potato' ? lit(a, (v - 0.5) * 0.2) : a;
    P.px(x + i, y + j, kind === 'potato' ? c : al); P.px(x + i + 1, y + j, c); P.px(x + i, y + j + 1, c); P.px(x + i + 1, y + j + 1, ad);
    if (kind === 'tomato' && v < 0.6) P.px(x + i, y + j, KA('#4f7a34'));
  }
}
// Kleines Bild eines Produkts für die Oberfläche (Data-URL, zwischengespeichert)
const _icons = {};
function productIcon(p) {
  if (_icons[p.id]) return _icons[p.id];
  const P = painter(14, 14), [k, c1, c2] = p.ic || ['box', '#999999'];
  if (['fruit', 'tomato', 'potato', 'banana', 'lettuce'].includes(k)) {
    const crate = KA('#8a6440');
    P.rect(0, 8, 14, 6, crate); P.rect(0, 8, 14, 1, lit(crate, 0.2)); P.rect(0, 11, 14, 1, lit(crate, -0.3));
    fillLoose(P, 1, 3, 12, 6, k === 'fruit' ? 'round' : k, c1);
  } else {
    const w = ITEM_W[k] || 5, sc = w <= 4 ? 1 : 1;
    drawItem(P, k, Math.floor((14 - w * sc) / 2), 13, c1, c2);
  }
  const c = outlineSel(P.done());
  return (_icons[p.id] = c.toDataURL());
}

// ---------- Schilder-Hilfen ----------
function bigText(g, s, x, y, col, k = 2) { // Pixelschrift vergrößert
  const t = mkCanvas(textW(s) + 2, 8); pixText(t.g, s, 0, 2, col);
  g.imageSmoothingEnabled = false; g.drawImage(t.c, 0, 0, t.c.width, 8, x, y - 2 * k, t.c.width * k, 8 * k);
}
function centerText(c, s, y, col, w) { pixText(c.getContext('2d'), s, Math.round(((w || c.width) - textW(s)) / 2), y, col); }

// ---------- Regale ----------
// Gondel (3 Kacheln breit): Kopfschild mit Kategorie, drei Böden mit Ware
function shelfItems(sec) { const S0 = SECTIONS[sec]; const ids = typeof S0.items === 'function' ? [] : S0.items; return ids.map(id => PRODUCTS[id]).filter(Boolean); }
function gondolaArt(sec) {
  const W = 48, H = 42, P = painter(W, H);
  const fr = KA('#d9dcdf'), frd = lit(fr, -0.25), back = KA('#c4c8cc'), hd = KA('#2f7a52');
  P.rect(0, 0, W, H, fr); P.rect(2, 7, W - 4, H - 10, back);
  for (let y = 8; y < H - 3; y++) for (let x = 2; x < W - 2; x++) if ((x + y) % 7 === 0) P.px(x, y, lit(back, -0.05));
  P.rect(0, 0, W, 7, hd); P.rect(0, 0, W, 1, lit(hd, 0.25)); P.rect(0, 6, W, 1, lit(hd, -0.3));
  P.rect(0, 7, 2, H - 7, lit(fr, 0.1)); P.rect(W - 2, 7, 2, H - 7, frd);
  const items = shelfItems(sec), n = items.length, lv = n >= 3 ? [0, 1, 2] : n === 2 ? [0, 0, 1] : [0, 0, 0];
  for (let L = 0; L < 3; L++) {
    const yb = 17 + L * 11, p = items[lv[L]];
    if (p) { const [k, c1, c2] = p.ic; const w = ITEM_W[k] || 5; for (let x = 3; x + w <= W - 3; x += w + 1) drawItem(P, k, x, yb, c1, c2); }
    P.rect(2, yb, W - 4, 2, KA('#eef0f2')); P.rect(2, yb + 1, W - 4, 1, frd);
    for (let x = 5; x < W - 6; x += 14) { P.rect(x, yb, 4, 2, KA('#fff6c8')); P.px(x + 1, yb + 1, KA('#c84a3a')); }
  }
  P.rect(0, H - 3, W, 3, lit(fr, -0.4)); P.rect(2, H - 2, W - 4, 1, lit(fr, -0.55));
  const c = outlineSel(P.done());
  centerText(c, SECTIONS[sec].sign || '', 3, '#ffffff');
  return c;
}
// Angebots-Ständer (Paletten mit bunten Kartons und Prozent-Schild)
function promoArt() {
  const W = 48, H = 40, P = painter(W, H), red = KA('#c8442f'), yel = KA('#f2c33c');
  P.rect(0, 0, W, 7, red); P.rect(0, 0, W, 1, lit(red, 0.25)); P.rect(0, 6, W, 1, lit(red, -0.3));
  const cols = ['#3d7bd0', '#e8892a', '#3f8a3e', '#d84a3a', '#f2c33c', '#8a4ab0'];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) {
    const x = 2 + i * 11 + (r % 2) * 2, y = 9 + r * 9, c = KA(cols[(i + r * 2) % cols.length]);
    P.rect(x, y, 10, 8, c); P.rect(x, y, 10, 1, lit(c, 0.25)); P.rect(x + 9, y, 1, 8, lit(c, -0.3)); P.rect(x + 2, y + 3, 6, 2, KA('#f6f4ee'));
  }
  P.rect(0, H - 4, W, 4, KA('#b8945c')); P.rect(0, H - 4, W, 1, KA('#d8b47c'));
  for (let i = 4; i < W; i += 10) P.rect(i, H - 3, 4, 3, KA('#8a6a3a'));
  P.ell(37, 13, 8, 6, yel); P.ell(37, 13, 7, 5, lit(yel, 0.15));
  const c = outlineSel(P.done());
  centerText(c, 'OFERTAS', 3, '#ffffff');
  pixText(c.getContext('2d'), '2X1', 32, 11, cHex(red));
  return c;
}
// Kühlregal mit Glastüren (3 Kacheln), steht an der Rückwand
function coolerArt(sec) {
  const W = 48, H = 46, P = painter(W, H), fr = KA('#eef0f1'), frd = lit(fr, -0.22), hd = KA('#2a5f8a'), gl = KA('#b8dcec');
  P.rect(0, 0, W, H, fr); P.rect(0, 0, W, 8, hd); P.rect(0, 0, W, 1, lit(hd, 0.3)); P.rect(0, 7, W, 1, lit(hd, -0.3));
  P.rect(2, 9, W - 4, H - 14, KA('#7a9cae'));
  const items = shelfItems(sec), n = items.length, lv = n >= 3 ? [0, 1, 2] : n === 2 ? [0, 1, 0] : [0, 0, 0];
  for (let L = 0; L < 3; L++) {
    const yb = 19 + L * 10, p = items[lv[L]];
    if (p) { const [k, c1, c2] = p.ic; const w = ITEM_W[k] || 5; for (let x = 3; x + w <= W - 3; x += w + 1) drawItem(P, k, x, yb, c1, c2); }
    P.rect(2, yb, W - 4, 1, KA('#dfe6ea'));
  }
  for (let y = 9; y < H - 5; y++) for (let x = 2; x < W - 2; x++) P.px(x, y, gl, ((x - y * 0.6 + 60) % 19 < 3) ? 0.45 : 0.16);
  P.rect(23, 9, 2, H - 14, frd); P.rect(20, 18, 1, 10, KA('#8a9096')); P.rect(27, 18, 1, 10, KA('#8a9096'));
  P.rect(0, 9, 2, H - 9, lit(fr, 0.1)); P.rect(W - 2, 9, 2, H - 9, frd);
  P.rect(0, H - 5, W, 5, lit(fr, -0.45)); for (let x = 3; x < W - 3; x += 3) P.rect(x, H - 4, 2, 3, lit(fr, -0.65));
  const c = outlineSel(P.done());
  centerText(c, SECTIONS[sec].sign || '', 3, '#ffffff');
  c._light = (() => { const L2 = painter(W + 2, H + 2); for (let y = 10; y < H - 4; y++) for (let x = 3; x < W - 1; x++) L2.px(x, y, KA('#e8f6ff'), 0.25); return L2.done(); })();
  return c;
}
// Gefriertruhe (niedrig, Glasdeckel)
function freezerArt(sec) {
  const W = 48, H = 26, P = painter(W, H), fr = KA('#eef0f1'), gl = KA('#cfe8f2');
  P.rect(0, 0, W, 12, KA('#9ab8c8'));
  const items = shelfItems(sec);
  for (let r = 0; r < 2; r++) for (let x = 2, i = 0; x < W - 8; i++) { const p = items[(i + r) % Math.max(1, items.length)]; if (!p) break; const [k, c1, c2] = p.ic; x += drawItem(P, k, x + (r ? 2 : 0), 5 + r * 5, c1, c2) + 1; }
  for (let y = 0; y < 12; y++) for (let x = 0; x < W; x++) P.px(x, y, gl, (x + y * 2) % 23 < 4 ? 0.5 : 0.22);
  P.rect(0, 0, W, 1, KA('#ffffff')); P.rect(0, 11, W, 1, KA('#8a9aa4'));
  P.rect(0, 12, W, H - 12, fr); P.rect(0, 14, W, 7, KA('#2a5f8a')); P.rect(0, H - 3, W, 3, lit(fr, -0.45));
  const c = outlineSel(P.done());
  const t = SECTIONS[sec].sign || ''; pixText(c.getContext('2d'), t, c.width - textW(t) - 3, 16, '#ffffff'); // rechts, damit das Gangschild den Text nicht verdeckt
  return c;
}
// Obst- und Gemüsestand: drei schräge Kisten auf einem Holzgestell
function fruitStandArt(sec) {
  const W = 48, H = 28, P = painter(W, H), wd = KA('#9a6a40'), wl = lit(wd, 0.2), wdd = lit(wd, -0.32);
  P.rect(1, 14, W - 2, H - 14, wd); P.rect(1, 14, W - 2, 1, wl);
  for (let x = 3; x < W - 3; x += 15) P.rect(x, 16, 1, H - 17, wdd);
  P.rect(1, H - 2, W - 2, 2, wdd);
  const items = shelfItems(sec);
  for (let i = 0; i < 3; i++) {
    const p = items[i], x = 1 + i * 16;
    P.rect(x, 4, 14, 11, KA('#7a5434'));
    if (p) { const [k, c1] = p.ic; fillLoose(P, x + 1, 1, 12, 9, k === 'fruit' ? 'round' : k, c1); }
    P.rect(x, 10, 14, 5, KA('#a87a4a')); P.rect(x, 10, 14, 1, KA('#c8945a')); P.rect(x, 12, 14, 1, KA('#7a5434'));
    P.rect(x + 4, 16, 7, 5, KA('#fbf8ee')); P.rect(x + 4, 16, 7, 1, KA('#c84a3a'));
    for (let j = 0; j < 3; j++) P.px(x + 5 + j * 2, 18 + (j & 1), KA('#3a3d40'));
  }
  return outlineSel(P.done());
}
// Kasse: Laufband, Kassenbildschirm, Kartenleser
function checkoutArt() {
  const W = 48, H = 34, P = painter(W, H), top = KA('#c9ced3'), belt = KA('#2c2e31'), fr = KA('#f1efe8'), gr = KA('#2f7a52');
  P.rect(0, 10, W, 8, top); P.rect(0, 10, W, 1, lit(top, 0.25));
  P.rect(1, 11, 30, 6, belt); for (let x = 2; x < 31; x += 3) P.px(x, 13, lit(belt, 0.15));
  P.rect(4, 12, 4, 3, KA('#f2c33c')); P.rect(10, 11, 3, 5, KA('#3d7bd0')); P.rect(15, 13, 5, 2, KA('#e8892a'));
  P.rect(31, 11, 1, 6, KA('#e0463a'));
  P.rect(36, 2, 1, 9, KA('#5a6066')); P.rect(33, 0, 10, 6, KA('#3a3d40')); P.rect(34, 1, 8, 4, KA('#8fd8a0')); P.px(35, 2, KA('#dff8e6'));
  P.rect(40, 12, 6, 4, KA('#3a3d40')); P.rect(41, 13, 4, 1, KA('#8fd8a0'));
  P.rect(0, 18, W, H - 18, fr); P.rect(0, 20, W, 4, gr); P.rect(0, 20, W, 1, lit(gr, 0.25));
  P.rect(0, H - 3, W, 3, lit(fr, -0.45)); P.rect(W - 2, 18, 2, H - 18, lit(fr, -0.2));
  return outlineSel(P.done());
}
// Frischetheke mit Glasvitrine: Schinken, Käse, Würste
function deliArt(wT) {
  const W = wT * 16, H = 30, P = painter(W, H), st = KA('#c9ced3'), wd = KA('#6b3e25');
  P.rect(0, 0, W, 3, st); P.rect(0, 0, W, 1, lit(st, 0.3));
  P.rect(0, 3, W, 13, KA('#f4f1ea'));
  const goods = [['ham', '#a8443a', '#f4e8dc'], ['cheese', '#e8c45a', '#f6e8a8'], ['sausage', '#a8302a', '#e8d0b0'], ['york', '#f0a8a0', '#f8e0d8']];
  for (let i = 0, x = 3; x < W - 8; i++) { const [k, c1, c2] = goods[i % goods.length]; x += drawItem(P, k, x, 13, c1, c2) + 3; if (i % 2) { P.rect(x - 4, 12, 3, 2, KA('#fff6c8')); } }
  for (let y = 3; y < 16; y++) for (let x = 0; x < W; x++) P.px(x, y, KA('#d8eef6'), (x + y * 2) % 31 < 4 ? 0.55 : 0.18);
  P.rect(0, 15, W, 1, KA('#8a9aa4'));
  P.rect(0, 16, W, H - 16, wd); P.rect(0, 16, W, 1, lit(wd, 0.25));
  for (let x = 3; x < W - 12; x += 16) { P.rect(x, 18, 12, 9, lit(wd, -0.25)); P.rect(x + 1, 19, 10, 7, lit(wd, 0.12)); }
  P.rect(0, H - 2, W, 2, lit(wd, -0.4));
  return outlineSel(P.done());
}
function scaleArt() {
  const P = painter(14, 12), s = KA('#e9ecee');
  P.rect(1, 4, 12, 8, s); P.rect(1, 4, 12, 1, KA('#ffffff')); P.rect(0, 2, 14, 2, KA('#c9ced3')); P.rect(3, 6, 8, 3, KA('#3a3d40')); P.rect(4, 7, 6, 1, KA('#ff8a5a'));
  return outlineSel(P.done());
}
// Schinken an der Wand
function hamsArt() {
  const P = painter(44, 24), r = KA('#a8443a'), rd = lit(r, -0.3), fat = KA('#f4e8dc'), rope = KA('#c9a86a');
  P.rect(0, 0, 44, 2, KA('#5a6066'));
  for (let i = 0; i < 3; i++) {
    const x = 6 + i * 15;
    P.rect(x, 2, 1, 4, rope); P.rect(x - 1, 6, 3, 3, fat);
    for (let y = 9; y < 23; y++) { const w = Math.round(2 + (y - 9) * 0.45); P.rect(x - w, y, w * 2 + 1, 1, y > 19 ? rd : r); P.px(x - w, y, lit(r, 0.2)); }
    P.rect(x - 3, 13, 2, 5, lit(r, 0.15));
  }
  return outlineSel(P.done());
}
// Preistafel der Theke
function deliBoardArt() {
  const P = painter(40, 22), fr = KA('#6b3e25');
  P.rect(0, 0, 40, 22, fr); P.rect(2, 2, 36, 18, KA('#2c3a33'));
  for (let i = 0; i < 4; i++) { const y = 10 + i * 3; P.rect(4, y, 16 + (i * 3) % 7, 1, KA('#cfd6cf')); P.rect(30, y, 6, 1, KA('#f2d27a')); }
  const c = outlineSel(P.done()); centerText(c, 'PRECIOS', 4, '#f4f1e8');
  return c;
}
// Uhr an der Wand
function clockArt() {
  const P = painter(13, 13), w = KA('#fbfaf5'), rim = KA('#2f7a52');
  P.ell(6, 6, 6, 6, rim); P.ell(6, 6, 5, 5, w);
  for (const [x, y] of [[6, 2], [10, 6], [6, 10], [2, 6]]) P.px(x, y, KA('#3a3d40'));
  P.rect(6, 3, 1, 4, KA('#2a1d17')); P.rect(6, 6, 3, 1, KA('#2a1d17')); P.px(6, 6, KA('#c84a3a'));
  return outlineSel(P.done());
}
// Angebotsplakat
function posterArt() {
  const P = painter(32, 15), y = KA('#f2c33c'), r = KA('#c8442f');
  P.rect(0, 0, 32, 15, y); P.rect(0, 0, 32, 6, r);
  const c = outlineSel(P.done());
  centerText(c, 'OFERTA', 2, '#ffffff'); centerText(c, '2X1', 9, '#c8442f');
  return c;
}
// Stapel Einkaufskörbe
function basketsArt() {
  const P = painter(16, 18), r = KA('#c8442f'), rd = lit(r, -0.3);
  for (let i = 0; i < 4; i++) { const y = 14 - i * 3; P.rect(1, y, 14, 3, i === 3 ? r : rd); P.rect(1, y, 14, 1, lit(r, 0.2)); for (let x = 3; x < 14; x += 3) P.px(x, y + 1, lit(r, -0.45)); }
  P.rect(3, 2, 1, 4, KA('#3a3d40')); P.rect(12, 2, 1, 4, KA('#3a3d40')); P.rect(3, 1, 10, 1, KA('#3a3d40'));
  return outlineSel(P.done());
}
// Hängeschild über dem Gang: „PASILLO" + große Nummer
function aisleSignArt(n) { // einzeilig: „PASILLO" + Nummer im weißen Feld
  const W = 46, H = 14, P = painter(W, H), g = KA('#2f7a52'), rope = KA('#6a6e72');
  P.rect(6, 0, 1, 4, rope); P.rect(W - 7, 0, 1, 4, rope);
  P.rect(0, 4, W, 10, g); P.rect(0, 4, W, 1, lit(g, 0.3)); P.rect(0, 13, W, 1, lit(g, -0.35));
  P.rect(37, 5, 7, 8, KA('#fbfaf5'));
  const c = outlineSel(P.done()), cg = c.getContext('2d');
  pixText(cg, 'PASILLO', 4, 7, '#ffffff');
  const s = String(n); pixText(cg, s, 38 + Math.round((7 - textW(s)) / 2), 7, cHex(g));
  return c;
}
