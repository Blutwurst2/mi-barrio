'use strict';
// =====================================================================
// Pixelart: Boden, Figuren, Objekte, Gebäude – alles per Code gezeichnet
// =====================================================================
const OUT = '#2a1d17';
const rgbA = h => hex2rgb(h);
const adjA = (c, f) => f >= 0 ? [c[0] + (255 - c[0]) * f, c[1] + (255 - c[1]) * f, c[2] + (255 - c[2]) * f] : [c[0] * (1 + f), c[1] * (1 + f), c[2] * (1 + f)];
const mixA = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

// ---------- Boden (pro Pixel) ----------
const GC = {
  gap: rgbA('#74695d'), stones: ['#aa9c8b', '#a09383', '#b4a694', '#978b7c'].map(rgbA), zebra: rgbA('#ece9df'),
  slab: rgbA('#ddd3bf'), slabGap: rgbA('#c1b49e'), curbL: rgbA('#efe8d9'), curbD: rgbA('#8c8171'),
  plaza: rgbA('#eadcbf'), plazaLine: rgbA('#cfb892'), terra: rgbA('#c96f45'), terraD: rgbA('#a8552f'),
  grass: rgbA('#78ad4b'), grassD: rgbA('#679b40'), grassL: rgbA('#8cbf59'), grassE: rgbA('#5a8a36'), tuft: rgbA('#5f9339'),
  dirt: rgbA('#d3ae79'), dirtD: rgbA('#c19c68'), dirtL: rgbA('#dfbd8a'), pebble: rgbA('#a78a60'),
  hedge: ['#3d7838', '#346b31', '#4a8a43', '#2e602b'].map(rgbA), hedgeL: rgbA('#5f9f50'), hedgeD: rgbA('#22471f'),
  soil: rgbA('#6e4b33'), soilD: rgbA('#5b3d29'), edging: rgbA('#bfae92'), leaf: rgbA('#4f8a3c'),
  flowers: ['#d8423a', '#e886a8', '#f2c33c', '#f4efe6', '#9a6ad0'].map(rgbA),
  wood: ['#b27a48', '#a87043', '#ba8250', '#ad7646'].map(rgbA), woodGap: rgbA('#6e4526'), woodEnd: rgbA('#7d4f2c'),
  kCream: rgbA('#efe3c8'), kGrout: rgbA('#cfbd9a'), kBlue: rgbA('#2f67a8'), kTerra: rgbA('#c4583a'), kDark: rgbA('#244f82'),
  cap: rgbA('#6b4a3a'), capL: rgbA('#8a6650'), capD: rgbA('#553a2d'),
  plaster: rgbA('#f3e6cc'), plasterD: rgbA('#dfccab'), trim: rgbA('#8a5a36'), trimL: rgbA('#a8744b'),
  azul: rgbA('#2f6aa8'), azulW: rgbA('#f3f5f2'), azulY: rgbA('#efc14a'), azulG: rgbA('#dfe7ec'), base: rgbA('#6b4528'),
  mat: rgbA('#9c3b2e'), matB: rgbA('#d0a43a')
};
const isStreet = ch => ch === 'c' || ch === 'z' || ch === 'Z';
const isGreen = ch => ch === 'g' || ch === 'f' || ch === 'h' || ch === 'd';
const GROUND = {
  c(wx, wy) {
    const rowH = 5, sw = 6, row = Math.floor(wy / rowH), ly = wy - row * rowH;
    const off = Math.floor(hash2(row, 3, 11) * sw), col = Math.floor((wx + off) / sw), lx = wx + off - col * sw;
    if (ly === 0 || lx === 0) return GC.gap;
    let c = GC.stones[Math.floor(hash2(row, col, 5) * 4)];
    if ((lx === 1 || lx === sw - 1) && (ly === 1 || ly === rowH - 1)) return mixA(c, GC.gap, 0.45);
    if (ly === 1) c = adjA(c, 0.12); else if (ly === rowH - 1 || lx === sw - 1) c = adjA(c, -0.08);
    if (hash2(wx, wy, 9) < 0.06) c = adjA(c, -0.07);
    return c;
  },
  z(wx, wy, lx, ly, tx, ty, at) { // Zebrastreifen auf waagrechter Straße
    const base = GROUND.c(wx, wy);
    if (Math.floor(wx / 4) % 2 !== 0) return base;
    if (at(tx, ty - 1) !== 'z' && ly < 2) return base;
    if (at(tx, ty + 1) !== 'z' && ly > 13) return base;
    return hash2(wx, wy, 2) < 0.08 ? adjA(GC.zebra, -0.12) : GC.zebra;
  },
  Z(wx, wy, lx, ly, tx, ty, at) { // auf senkrechter Straße
    const base = GROUND.c(wx, wy);
    if (Math.floor(wy / 4) % 2 !== 0) return base;
    if (at(tx - 1, ty) !== 'Z' && lx < 2) return base;
    if (at(tx + 1, ty) !== 'Z' && lx > 13) return base;
    return hash2(wx, wy, 2) < 0.08 ? adjA(GC.zebra, -0.12) : GC.zebra;
  },
  s(wx, wy, lx, ly, tx, ty, at) {
    if (isStreet(at(tx, ty + 1)) && ly >= 14) return ly === 14 ? GC.curbL : GC.curbD;
    if (isStreet(at(tx + 1, ty)) && lx >= 15) return GC.curbD;
    if (isStreet(at(tx - 1, ty)) && lx <= 0) return GC.curbL;
    const row = Math.floor(wy / 8), sly = wy % 8, off = (row % 2) * 4, col = Math.floor((wx + off) / 8), slx = (wx + off) % 8;
    if (slx === 0 || sly === 0) return GC.slabGap;
    let c = adjA(GC.slab, (hash2(row, col, 7) - 0.5) * 0.08);
    if (sly === 1) c = adjA(c, 0.05);
    if (hash2(wx, wy, 3) < 0.05) c = adjA(c, -0.06);
    return c;
  },
  b(...a) { return GROUND.s(...a); },
  p(wx, wy, lx, ly, tx, ty) {
    if (lx === 0 || ly === 0) return GC.plazaLine;
    const dx = Math.abs(lx - 8), dy = Math.abs(ly - 8);
    let c = GC.plaza;
    if ((tx + ty) % 2 === 0) {
      const d = dx + dy;
      if (d <= 1) c = GC.plaza; else if (d <= 4) c = d === 4 ? GC.terraD : GC.terra;
    } else if (dx <= 1 && dy <= 1 && dx + dy < 2) c = GC.terra;
    if (hash2(wx, wy, 4) < 0.07) c = adjA(c, -0.05);
    return c;
  },
  g(wx, wy, lx, ly, tx, ty, at) {
    if ((!isGreen(at(tx, ty - 1)) && ly === 0) || (!isGreen(at(tx, ty + 1)) && ly === 15) || (!isGreen(at(tx - 1, ty)) && lx === 0) || (!isGreen(at(tx + 1, ty)) && lx === 15)) return GC.grassE;
    const n = hash2(wx, wy, 1);
    if (n > 0.997) return GC.flowers[Math.floor(hash2(wx, wy, 6) * 4)];
    if (hash2(Math.floor(wx / 3), Math.floor(wy / 3), 4) > 0.82 && (wx + wy) % 3 === 0) return GC.tuft;
    if (n < 0.13) return GC.grassD;
    if (n > 0.9) return GC.grassL;
    return GC.grass;
  },
  d(wx, wy, lx, ly, tx, ty, at) {
    const j = hash2(wx, wy, 8) < 0.5 ? 1 : 0;
    if ((at(tx, ty - 1) === 'g' && ly <= j) || (at(tx, ty + 1) === 'g' && ly >= 15 - j) || (at(tx - 1, ty) === 'g' && lx <= j) || (at(tx + 1, ty) === 'g' && lx >= 15 - j)) return GC.grassE;
    const n = hash2(wx, wy, 2);
    if (n > 0.975) return GC.pebble;
    return n < 0.15 ? GC.dirtD : n > 0.88 ? GC.dirtL : GC.dirt;
  },
  h(wx, wy, lx, ly, tx, ty, at) {
    if (at(tx, ty - 1) !== 'h' && ly < 2) return GC.hedgeL;
    if (at(tx, ty + 1) !== 'h' && ly >= 14) return GC.hedgeD;
    const n = hash2(Math.floor(wx / 2), Math.floor(wy / 2), 6);
    return GC.hedge[Math.floor(n * 4)];
  },
  f(wx, wy, lx, ly, tx, ty, at) {
    if ((at(tx, ty - 1) !== 'f' && ly === 0) || (at(tx, ty + 1) !== 'f' && ly === 15) || (at(tx - 1, ty) !== 'f' && lx === 0) || (at(tx + 1, ty) !== 'f' && lx === 15)) return GC.edging;
    const cx = Math.floor(wx / 4), cy = Math.floor(wy / 4), qx = wx % 4, qy = wy % 4;
    const h = hash2(cx, cy, 12);
    if (h > 0.25) {
      if ((qx === 1 || qx === 2) && (qy === 1 || qy === 2)) return GC.flowers[Math.floor(hash2(cx, cy, 13) * 5)];
      if (qy === 3 && (qx === 1 || qx === 2)) return GC.leaf;
    }
    return hash2(wx, wy, 3) < 0.2 ? GC.soilD : GC.soil;
  },
  W(wx, wy) {
    const row = Math.floor(wy / 4), ly = wy % 4, off = Math.floor(hash2(row, 1, 2) * 24), col = Math.floor((wx + off) / 24), lx = (wx + off) % 24;
    if (ly === 0) return GC.woodGap;
    if (lx === 0) return GC.woodEnd;
    let c = GC.wood[Math.floor(hash2(row, col, 3) * 4)];
    if (ly === 1) c = adjA(c, 0.07);
    if (hash2(Math.floor(wx / 3), row, 5) > 0.9 && ly === 2) c = adjA(c, -0.1);
    return c;
  },
  K(wx, wy, lx, ly) {
    if (lx === 0 || ly === 0) return GC.kGrout;
    const fx = Math.min(lx, 16 - lx), fy = Math.min(ly, 16 - ly);
    const dc = Math.sqrt(fx * fx + fy * fy);
    if (dc <= 4.2) return GC.kBlue;
    if (dc <= 5.2) return GC.kCream;
    const dx = Math.abs(lx - 8), dy = Math.abs(ly - 8), d = dx + dy;
    if (d <= 2) return GC.kTerra;
    if (d === 3) return GC.kCream;
    if (d === 6 && dx > 0 && dy > 0) return GC.kDark;
    if ((lx === 8 && fy <= 2) || (ly === 8 && fx <= 2)) return GC.kTerra;
    return GC.kCream;
  },
  '#'(wx, wy, lx, ly, tx, ty, at) {
    const open = ch => ch !== '#' && ch !== 'U' && ch !== 'L';
    if (open(at(tx, ty + 1)) && ly >= 14) return GC.capL;
    if (open(at(tx + 1, ty)) && lx >= 15) return GC.capL;
    if (open(at(tx - 1, ty)) && lx <= 0) return GC.capL;
    if (open(at(tx, ty - 1)) && ly <= 0) return GC.capD;
    return hash2(wx, wy, 7) < 0.1 ? GC.capD : GC.cap;
  },
  U(wx, wy, lx, ly) {
    if (ly <= 1) return GC.plasterD;
    if (ly >= 14) return ly === 14 ? GC.trimL : GC.trim;
    return hash2(wx, wy, 9) < 0.08 ? adjA(GC.plaster, -0.04) : GC.plaster;
  },
  L(wx, wy, lx, ly) {
    if (ly >= 14) return ly === 14 ? adjA(GC.base, 0.2) : GC.base;
    const ax = wx % 7, ay = ly % 7;
    if (ax === 0 || ay === 0) return GC.azulG;
    const dx = Math.abs(ax - 3.5), dy = Math.abs(ay - 3.5);
    if (dx < 1 && dy < 1) return GC.azulY;
    if (dx < 1 || dy < 1) return GC.azulW;
    if (dx > 2 && dy > 2) return GC.azulW;
    return GC.azul;
  },
  D(wx, wy, lx, ly) { // Fußmatte am Ausgang
    if (lx <= 1 || lx >= 14 || ly <= 1 || ly >= 14) return GC.matB;
    return ((lx + ly) % 4 === 0) ? adjA(GC.mat, 0.15) : GC.mat;
  }
};

function paintGround(map) {
  const W = map.w * T, H = map.h * T;
  const { c, g } = mkCanvas(W, H);
  const img = g.createImageData(W, H), d = img.data;
  const at = (tx, ty) => (tx < 0 || ty < 0 || tx >= map.w || ty >= map.h) ? (map.edge || 'h') : map.tiles[ty][tx];
  for (let ty = 0; ty < map.h; ty++) for (let tx = 0; tx < map.w; tx++) {
    const fn = GROUND[at(tx, ty)] || GROUND.s;
    for (let ly = 0; ly < T; ly++) for (let lx = 0; lx < T; lx++) {
      const wx = tx * T + lx, wy = ty * T + ly, col = fn(wx, wy, lx, ly, tx, ty, at), i = (wy * W + wx) * 4;
      d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2]; d[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  return { c, g };
}
const SHADOW = 'rgba(40,24,44,0.22)';
function groundShadowEllipse(g, cx, cy, rx, ry) { ellipse(g, cx, cy, rx, ry, SHADOW); }

// ---------- Figuren ----------
const SKIN = ['#f6d3b3', '#e9b78f', '#c98b5e', '#8d5a3b', '#60402a'];
const HAIR = { black: '#2b1d16', brown: '#5a3a22', chestnut: '#8a5a2b', blond: '#d9b46a', red: '#a8442a', gray: '#b9b6b0', white: '#e6e2da' };

function charFrame(sp, dir, fr) {
  const { c, g } = mkCanvas(16, 24);
  const skin = sp.skin, skD = shade(skin, -0.14), hair = sp.hair, haD = shade(hair, -0.22), haL = shade(hair, 0.22);
  const sh = sp.shirt, shD = shade(sh, -0.18), shL = shade(sh, 0.14), pa = sp.pants || '#3b3f58', paD = shade(pa, -0.22), so = sp.shoes || '#3b2a22';
  const st = sp.style || 'short', eye = '#2a1d17', blink = fr === 3;
  const o = (fr === 1 || fr === 2) ? 1 : 0;
  const stepA = fr === 1, stepB = fr === 2;
  const longish = st === 'long' || st === 'bob';
  // --- Haare hinten ---
  if (dir === 0 && longish) R(g, 3, 4 + o, 10, st === 'long' ? 10 : 7, haD);
  // --- Beine ---
  if (dir === 0 || dir === 2) {
    const lUp = stepA ? 1 : 0, rUp = stepB ? 1 : 0;
    if (sp.dress) {
      R(g, 6, 19 + o, 2, 3 - lUp - o, skin); R(g, 8, 19 + o, 2, 3 - rUp - o, skD);
    } else {
      R(g, 5, 18 + o, 3, 4 - lUp - o, pa); R(g, 8, 18 + o, 3, 4 - rUp - o, pa); R(g, 7, 18 + o, 1, 4 - lUp - o, paD);
    }
    R(g, 5, 22 - lUp, 3, 2, so); R(g, 8, 22 - rUp, 3, 2, so);
  } else {
    const legC = sp.dress ? skin : pa, legD = sp.dress ? skD : paD;
    if (!stepA && !stepB) { R(g, 6, 18 + o, 3, 4 - o, legC); R(g, 5, 22, 4, 2, so); }
    else {
      const fx = stepA ? 4 : 8, bx = stepA ? 8 : 4;
      R(g, bx, 18 + o, 3, 3 - o, legD); R(g, bx + (stepA ? 1 : -1), 21, 3, 2, shade(so, -0.25));
      R(g, fx, 18 + o, 3, 4 - o, legC); R(g, fx - 1, 22, 4, 2, so);
    }
  }
  // --- Körper ---
  if (sp.dress) {
    R(g, 5, 12 + o, 6, 6, sh); R(g, 4, 16 + o, 8, 3, sh); R(g, 4, 18 + o, 8, 1, shD); R(g, 10, 12 + o, 1, 6, shD);
  } else {
    R(g, 5, 12 + o, 6, 6, sh); R(g, 5, 12 + o, 6, 1, shL); R(g, 10, 13 + o, 1, 5, shD);
    R(g, 5, 17 + o, 6, 1, shade(pa, -0.35));
  }
  if (dir === 0 || dir === 2) {
    // Arme
    R(g, 3, 12 + o, 2, 3, sh); R(g, 11, 12 + o, 2, 3, shD);
    R(g, 3, 15 + o, 2, 2, skin); R(g, 11, 15 + o, 2, 2, skD);
    if (dir === 0) { Px(g, 7, 12 + o, skin); Px(g, 8, 12 + o, skD); }
  } else {
    const a = stepA ? -1 : stepB ? 1 : 0;
    R(g, 7, 12 + o, 2, 3, shD); R(g, 7 + a, 15 + o, 2, 2, skin);
  }
  // Schürze
  if (sp.apron) {
    const ap = sp.apron, apD = shade(ap, -0.2);
    if (dir === 0) { R(g, 5, 14 + o, 6, 6, ap); R(g, 10, 14 + o, 1, 6, apD); Px(g, 6, 12 + o, ap); Px(g, 9, 12 + o, ap); Px(g, 6, 13 + o, ap); Px(g, 9, 13 + o, ap); R(g, 6, 16 + o, 3, 1, apD); }
    else if (dir === 2) { R(g, 5, 15 + o, 6, 1, ap); Px(g, 7, 16 + o, ap); Px(g, 8, 16 + o, apD); Px(g, 6, 13 + o, apD); Px(g, 9, 13 + o, apD); Px(g, 7, 14 + o, apD); Px(g, 8, 14 + o, apD); }
    else { R(g, 4, 14 + o, 3, 6, ap); R(g, 5, 13 + o, 1, 1, ap); }
  }
  // --- Kopf ---
  const head = () => { R(g, 5, 2 + o, 6, 1, skin); R(g, 4, 3 + o, 8, 7, skin); R(g, 5, 10 + o, 6, 1, skin); R(g, 7, 11 + o, 2, 1, skD); };
  head();
  if (dir === 0) {
    // Gesicht
    if (blink) { Px(g, 6, 8 + o, eye); Px(g, 9, 8 + o, eye); }
    else { R(g, 6, 7 + o, 1, 2, eye); R(g, 9, 7 + o, 1, 2, eye); }
    Px(g, 5, 9 + o, '#e59a8a'); Px(g, 10, 9 + o, '#e59a8a');
    Px(g, 7, 9 + o, skD); Px(g, 8, 9 + o, skD);
    if (sp.glasses) { R(g, 5, 6 + o, 6, 1, '#3a2c24'); Px(g, 5, 7 + o, '#3a2c24'); Px(g, 10, 7 + o, '#3a2c24'); Px(g, 7, 7 + o, '#3a2c24'); Px(g, 8, 7 + o, '#3a2c24'); }
    if (sp.beard) { R(g, 4, 8 + o, 1, 2, sp.beard); R(g, 11, 8 + o, 1, 2, sp.beard); R(g, 5, 9 + o, 6, 2, sp.beard); Px(g, 7, 9 + o, skD); Px(g, 8, 9 + o, skD); }
    // Haare vorn
    if (st === 'bald') { R(g, 4, 5 + o, 1, 3, hair); R(g, 11, 5 + o, 1, 3, hair); Px(g, 6, 3 + o, shade(skin, 0.25)); }
    else if (st === 'curly') { R(g, 3, 1 + o, 10, 4, hair); R(g, 3, 5 + o, 1, 3, hair); R(g, 12, 5 + o, 1, 3, hair); Px(g, 4, 0 + o, hair); Px(g, 7, 0 + o, hair); Px(g, 10, 0 + o, hair); Px(g, 5, 2 + o, haL); Px(g, 9, 1 + o, haL); Px(g, 4, 5 + o, hair); Px(g, 11, 5 + o, hair); }
    else {
      R(g, 5, 1 + o, 6, 1, hair); R(g, 4, 2 + o, 8, 3, hair); R(g, 4, 5 + o, 1, 2, hair); R(g, 11, 5 + o, 1, 2, hair);
      Px(g, 5, 5 + o, hair); Px(g, 10, 5 + o, hair); Px(g, 6, 2 + o, haL); Px(g, 7, 2 + o, haL);
      if (longish) { R(g, 3, 4 + o, 1, st === 'long' ? 10 : 6, hair); R(g, 12, 4 + o, 1, st === 'long' ? 10 : 6, hair); }
      if (st === 'bun') { R(g, 6, -1 + o, 4, 3, hair); Px(g, 7, -1 + o, haL); }
      if (st === 'pony') { R(g, 7, 0 + o, 2, 1, haD); }
    }
    if (sp.paper) { // Zeitung in den Händen
      R(g, 2, 13 + o, 12, 7, '#efece2'); R(g, 2, 13 + o, 12, 1, '#ffffff'); R(g, 7, 13 + o, 1, 7, '#c9c4b6');
      for (let yy = 15; yy < 20; yy += 2) { R(g, 3, yy + o, 3, 1, '#9e998b'); R(g, 9, yy + o, 4, 1, '#9e998b'); }
      R(g, 3, 14 + o, 3, 1, '#4b4b4b'); R(g, 1, 15 + o, 1, 2, skin); R(g, 14, 15 + o, 1, 2, skin);
    }
  } else if (dir === 2) {
    if (st === 'bald') { R(g, 4, 6 + o, 8, 4, hair); }
    else {
      R(g, 5, 1 + o, 6, 1, hair); R(g, 4, 2 + o, 8, 8, hair); R(g, 5, 10 + o, 6, 1, st === 'short' || st === 'curly' || st === 'pony' || st === 'bun' ? skin : hair);
      Px(g, 6, 3 + o, haL); Px(g, 7, 2 + o, haL); R(g, 4, 9 + o, 8, 1, haD);
      if (st === 'curly') { R(g, 3, 1 + o, 10, 8, hair); Px(g, 5, 2 + o, haL); Px(g, 9, 4 + o, haL); }
      if (st === 'long') R(g, 3, 4 + o, 10, 11, hair);
      if (st === 'bob') R(g, 3, 4 + o, 10, 6, hair);
      if (st === 'bun') { R(g, 6, -1 + o, 4, 3, hair); Px(g, 7, -1 + o, haL); }
      if (st === 'pony') { R(g, 7, 9 + o, 2, 6, haD); Px(g, 7, 9 + o, '#c84b4b'); Px(g, 8, 9 + o, '#c84b4b'); }
    }
    if (sp.beard) { R(g, 4, 8 + o, 1, 2, sp.beard); R(g, 11, 8 + o, 1, 2, sp.beard); }
  } else { // links
    Px(g, 3, 7 + o, skin); Px(g, 3, 8 + o, skD);
    if (blink) Px(g, 5, 8 + o, eye); else R(g, 5, 7 + o, 1, 2, eye);
    Px(g, 5, 9 + o, '#e59a8a');
    if (sp.glasses) { R(g, 4, 6 + o, 3, 1, '#3a2c24'); R(g, 7, 7 + o, 3, 1, '#3a2c24'); Px(g, 4, 7 + o, '#3a2c24'); }
    if (sp.beard) { R(g, 4, 9 + o, 5, 2, sp.beard); R(g, 7, 7 + o, 2, 3, sp.beard); }
    if (st === 'bald') { R(g, 8, 5 + o, 4, 4, hair); Px(g, 6, 3 + o, shade(skin, 0.25)); }
    else {
      R(g, 5, 1 + o, 6, 1, hair); R(g, 4, 2 + o, 8, 3, hair); R(g, 8, 5 + o, 4, 4, hair); Px(g, 4, 5 + o, hair);
      Px(g, 7, 2 + o, haL); Px(g, 8, 2 + o, haL); Px(g, 9, 7 + o, skD);
      if (st === 'curly') { R(g, 3, 1 + o, 10, 4, hair); R(g, 8, 5 + o, 5, 5, hair); Px(g, 6, 2 + o, haL); }
      if (st === 'long') R(g, 9, 4 + o, 4, 10, hair);
      if (st === 'bob') R(g, 9, 4 + o, 4, 6, hair);
      if (st === 'bun') { R(g, 10, 0 + o, 3, 3, hair); Px(g, 11, 0 + o, haL); }
      if (st === 'pony') { R(g, 12, 4 + o, 2, 7, haD); Px(g, 12, 4 + o, '#c84b4b'); }
    }
    if (sp.paper) { R(g, 0, 12 + o, 5, 8, '#efece2'); R(g, 0, 12 + o, 1, 8, '#c9c4b6'); R(g, 5, 15 + o, 1, 2, skin); }
  }
  return outlined(c);
}
// Liefert alle Frames: frames[dir][fr]
function makeCharacter(sp) {
  const frames = [];
  for (let d = 0; d < 3; d++) { frames[d] = []; for (let f = 0; f < 4; f++) frames[d][f] = charFrame(sp, d, f); }
  frames[3] = frames[1].map(flipX);
  frames[1] = frames[1]; // links
  return frames;
}
function portraitURL(sp, scale = 4) {
  const src = charFrame(sp, 0, 0);
  const { c, g } = mkCanvas(18 * scale, 17 * scale);
  g.imageSmoothingEnabled = false;
  g.drawImage(src, 0, 0, 18, 17, 0, 0, 18 * scale, 17 * scale);
  return c.toDataURL();
}
const SHADOW_SPR = (() => { const { c, g } = mkCanvas(14, 5); ellipse(g, 7, 2, 6, 2, 'rgba(30,18,30,0.28)'); return c; })();

// ---------- Objekte ----------
function treeArt(seed, opts = {}) {
  const r = rng(seed);
  const { c, g } = mkCanvas(32, 44);
  const bark = opts.bark || '#6b4428';
  R(g, 14, 27, 4, 16, bark); R(g, 14, 27, 1, 16, shade(bark, 0.2)); R(g, 17, 27, 1, 16, shade(bark, -0.25));
  R(g, 12, 41, 8, 2, bark); Px(g, 11, 42, bark); Px(g, 20, 42, bark);
  const dk = opts.dk || '#2f6a33', md = opts.md || '#3f8a3e', lt = opts.lt || '#5aa94e', hl = opts.hl || '#7cc463';
  disc(g, 16, 17, 13, dk); disc(g, 15, 15, 11, md); disc(g, 13, 12, 7, lt); disc(g, 11, 10, 3, hl);
  for (let i = 0; i < 70; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 12, x = Math.round(16 + Math.cos(a) * d), y = Math.round(17 + Math.sin(a) * d * 0.95);
    const col = y > 20 ? dk : y > 13 ? md : lt;
    R(g, x, y, 2, 1, r() < 0.5 ? shade(col, -0.12) : shade(col, 0.1));
  }
  if (opts.fruit) for (let i = 0; i < 10; i++) {
    const a = r() * Math.PI * 2, d = 3 + r() * 8, x = Math.round(16 + Math.cos(a) * d), y = Math.round(17 + Math.sin(a) * d);
    R(g, x, y, 2, 2, opts.fruit); Px(g, x, y, shade(opts.fruit, 0.4));
  }
  return outlined(c, '#1f2e1c');
}
function bushArt(seed) {
  const r = rng(seed); const { c, g } = mkCanvas(18, 14);
  disc(g, 9, 8, 6, '#2f6a33'); disc(g, 6, 8, 4, '#3f8a3e'); disc(g, 12, 7, 4, '#3f8a3e'); disc(g, 8, 5, 3, '#5aa94e');
  for (let i = 0; i < 6; i++) Px(g, 3 + Math.floor(r() * 12), 3 + Math.floor(r() * 8), r() < 0.5 ? '#e8e2d0' : '#f29ab8');
  return outlined(c, '#1f2e1c');
}
function lampArt() {
  const { c, g } = mkCanvas(14, 46); const d = '#2e3236', l = '#535a61';
  R(g, 6, 14, 2, 28, d); Px(g, 6, 14, l); R(g, 6, 14, 1, 28, l);
  R(g, 4, 41, 6, 2, d); R(g, 3, 43, 8, 3, d); R(g, 3, 43, 8, 1, l);
  R(g, 5, 13, 4, 2, d);
  R(g, 3, 2, 8, 2, d); R(g, 4, 1, 6, 1, d); Px(g, 6, 0, d); Px(g, 7, 0, d);
  R(g, 3, 4, 8, 8, '#ffe7a0'); R(g, 5, 6, 4, 4, '#fff7da'); R(g, 3, 4, 1, 8, d); R(g, 10, 4, 1, 8, d); R(g, 6, 4, 2, 8, 'rgba(46,50,54,0.5)'); R(g, 2, 11, 10, 2, d);
  return outlined(c);
}
function benchArt() {
  const { c, g } = mkCanvas(32, 20); const w = '#a8693c', wl = '#c48552', wd = '#7d4b29', ir = '#34302d';
  R(g, 2, 1, 28, 3, w); R(g, 2, 1, 28, 1, wl); R(g, 2, 5, 28, 3, w); R(g, 2, 5, 28, 1, wl);
  R(g, 3, 0, 2, 11, ir); R(g, 27, 0, 2, 11, ir);
  R(g, 1, 10, 30, 4, wl); R(g, 1, 13, 30, 1, wd); R(g, 1, 10, 30, 1, shade(wl, 0.2));
  R(g, 3, 14, 2, 5, ir); R(g, 27, 14, 2, 5, ir); R(g, 2, 18, 4, 1, ir); R(g, 26, 18, 4, 1, ir);
  return outlined(c);
}
function fountainArt(frame) {
  const { c, g } = mkCanvas(48, 50);
  const st = '#d3c7b1', stL = '#ebe2d0', stD = '#a99a80', wa = '#4f9fd6', waD = '#3a82bd', waL = '#a9dcf5';
  ellipse(g, 24, 37, 22, 12, stD); R(g, 2, 33, 45, 5, stD);
  ellipse(g, 24, 33, 22, 12, st); ellipse(g, 24, 32, 21, 11, stL);
  ellipse(g, 24, 33, 18, 9, wa); ellipse(g, 24, 31, 17, 6, waD); ellipse(g, 24, 33, 17, 7, wa);
  const r = rng(frame * 31 + 7);
  for (let i = 0; i < 9; i++) { const a = r() * Math.PI * 2, d = 6 + r() * 9; R(g, Math.round(24 + Math.cos(a) * d * 1.1), Math.round(33 + Math.sin(a) * d * 0.5), 2, 1, waL); }
  // Säule & obere Schale
  R(g, 21, 15, 6, 18, st); R(g, 21, 15, 2, 18, stL); R(g, 25, 15, 2, 18, stD);
  ellipse(g, 24, 15, 9, 3, stD); ellipse(g, 24, 14, 9, 3, st); ellipse(g, 24, 13, 7, 2, wa);
  R(g, 23, 5, 2, 8, st); Px(g, 23, 5, stL);
  // Wasserstrahlen (animiert)
  const f = frame % 3;
  for (let i = 0; i < 6; i++) {
    const t = ((i + f * 2) % 6) / 6;
    const lx = Math.round(23 - t * 11), rx = Math.round(24 + t * 11), y = Math.round(5 + t * t * 26 - t * 6);
    Px(g, lx, y, waL); Px(g, rx, y, waL);
    if (i % 2 === 0) { Px(g, lx, y + 1, wa); Px(g, rx, y + 1, wa); }
  }
  Px(g, 23, 3 + f % 2, waL); Px(g, 24, 2 + (f + 1) % 2, waL);
  return outlined(c, '#4a3f33');
}
function potArt(flower = '#d8423a') {
  const { c, g } = mkCanvas(14, 17);
  disc(g, 7, 6, 5, '#3f7f3a'); disc(g, 5, 5, 3, '#559c48');
  for (const [x, y] of [[4, 3], [8, 2], [10, 6], [6, 7], [3, 7]]) { R(g, x, y, 2, 2, flower); Px(g, x, y, shade(flower, 0.35)); }
  R(g, 2, 9, 10, 2, '#d27a4b'); R(g, 3, 11, 8, 5, '#c0663c'); R(g, 3, 11, 2, 5, '#d68457'); R(g, 9, 11, 2, 5, '#9e4f2d');
  return outlined(c);
}
function binArt() {
  const { c, g } = mkCanvas(12, 16);
  R(g, 1, 3, 10, 12, '#3f6b4a'); R(g, 1, 3, 3, 12, '#558a61'); R(g, 9, 3, 2, 12, '#2c4d35');
  R(g, 0, 1, 12, 3, '#2c4d35'); R(g, 2, 2, 8, 1, '#1b2e20'); R(g, 1, 8, 10, 1, '#2c4d35');
  return outlined(c);
}
function mailboxArt() {
  const { c, g } = mkCanvas(14, 24);
  R(g, 6, 14, 2, 10, '#3a3d40');
  R(g, 1, 3, 12, 12, '#f2c230'); R(g, 2, 1, 10, 2, '#f2c230'); R(g, 1, 3, 3, 12, '#f7d86b'); R(g, 10, 3, 3, 12, '#c99a1d');
  R(g, 3, 6, 8, 1, '#4a3a12'); R(g, 4, 10, 6, 3, '#e0b024');
  return outlined(c);
}
function busStopArt() {
  const { c, g } = mkCanvas(54, 40);
  R(g, 2, 8, 34, 22, 'rgba(178,214,230,0.75)'); R(g, 2, 8, 34, 2, 'rgba(255,255,255,0.6)');
  for (let i = 0; i < 4; i++) Px(g, 8 + i * 7, 12 + i, 'rgba(255,255,255,0.8)');
  R(g, 1, 4, 37, 4, '#3b5b78'); R(g, 1, 4, 37, 1, '#5a7c9b');
  R(g, 1, 8, 2, 30, '#2e3236'); R(g, 35, 8, 2, 30, '#2e3236');
  R(g, 6, 27, 26, 3, '#c48552'); R(g, 6, 30, 26, 1, '#7d4b29'); R(g, 8, 31, 2, 6, '#34302d'); R(g, 28, 31, 2, 6, '#34302d');
  R(g, 44, 10, 2, 29, '#3a3d40');
  R(g, 36, 1, 18, 11, '#2a62b0'); R(g, 37, 2, 16, 9, '#3d7bd0'); pixText(g, 'BUS', 39, 4, '#ffffff');
  R(g, 40, 15, 10, 7, '#f2efe6'); R(g, 41, 16, 8, 1, '#7a7a7a'); R(g, 41, 18, 6, 1, '#7a7a7a'); R(g, 41, 20, 7, 1, '#7a7a7a');
  return outlined(c);
}
function bikeArt() {
  const { c, g } = mkCanvas(24, 16);
  const ring = (cx, cy) => { for (let a = 0; a < 24; a++) { const t = a / 24 * Math.PI * 2; Px(g, Math.round(cx + Math.cos(t) * 4.5), Math.round(cy + Math.sin(t) * 4.5), '#2b2b2b'); } Px(g, cx, cy, '#777'); };
  ring(5, 10); ring(18, 10);
  const fr = '#c63b32';
  for (let i = 0; i <= 7; i++) { Px(g, 5 + i, 10 - Math.round(i * 0.6), fr); Px(g, 11 + i, 6 + Math.round(i * 0.55), fr); }
  R(g, 8, 6, 8, 1, fr); R(g, 7, 3, 4, 1, '#2b2b2b'); R(g, 9, 4, 1, 3, fr); R(g, 16, 3, 1, 4, '#555'); R(g, 15, 2, 4, 1, '#2b2b2b');
  return outlined(c);
}
function terraceArt() {
  const { c, g } = mkCanvas(34, 42);
  const chair = (x) => { R(g, x, 22, 7, 2, '#4e2f1f'); R(g, x + 1, 18, 5, 1, '#4e2f1f'); R(g, x, 18, 1, 6, '#4e2f1f'); R(g, x + 6, 18, 1, 6, '#4e2f1f'); R(g, x, 24, 1, 6, '#3b2316'); R(g, x + 6, 24, 1, 6, '#3b2316'); R(g, x + 1, 23, 5, 1, '#6d4430'); };
  chair(1); chair(26);
  R(g, 16, 6, 2, 26, '#8a8a8a');
  ellipse(g, 17, 25, 9, 3, '#d9d3c6'); ellipse(g, 17, 24, 9, 3, '#f1ece2');
  R(g, 16, 27, 2, 10, '#3a3a3a'); R(g, 12, 36, 10, 2, '#3a3a3a');
  // Sonnenschirm
  for (let y = 0; y < 11; y++) {
    const w = Math.min(16, 3 + y * 2);
    for (let x = -w; x <= w; x++) {
      const seg = Math.floor((x + 16) / 4) % 2;
      Px(g, 17 + x, 1 + y, seg ? '#c8442f' : '#f3ead8');
    }
  }
  for (let x = -16; x <= 16; x += 2) Px(g, 17 + x, 12, (Math.floor((x + 16) / 4) % 2) ? '#a8341f' : '#d9cfb8');
  R(g, 1, 11, 33, 1, 'rgba(0,0,0,0.15)');
  // Tasse
  R(g, 19, 21, 3, 2, '#ffffff'); Px(g, 22, 21, '#ffffff');
  return outlined(c);
}
function crateArt(fruit = '#f08a24') {
  const { c, g } = mkCanvas(16, 14);
  R(g, 0, 5, 16, 9, '#b98a52'); R(g, 0, 5, 16, 1, '#d2a46b'); R(g, 0, 9, 16, 1, '#8f6738'); R(g, 0, 13, 16, 1, '#8f6738'); R(g, 0, 5, 1, 9, '#8f6738'); R(g, 15, 5, 1, 9, '#8f6738');
  for (let i = 0; i < 6; i++) { const x = 1 + i * 2.4 | 0; R(g, x, 3 + (i % 2), 3, 3, fruit); Px(g, x, 3 + (i % 2), shade(fruit, 0.4)); }
  return outlined(c);
}
function streetSignArt(text) {
  const tw = textW(text), w = tw + 8;
  const { c, g } = mkCanvas(Math.max(w, 10), 30);
  const cx = Math.floor(c.width / 2);
  R(g, cx - 1, 11, 2, 19, '#3a3d40');
  R(g, 0, 0, w, 12, '#1f5ea8'); R(g, 1, 1, w - 2, 10, '#f4f4ef'); R(g, 2, 2, w - 4, 8, '#ffffff');
  pixText(g, text, 4, 4, '#1f5ea8');
  return outlined(c);
}
function catArt(f) {
  const { c, g } = mkCanvas(16, 10);
  const o = '#e08a3c', od = '#b86a2a', ol = '#f3b06a';
  ellipse(g, 8, 6 - (f ? 0 : 0), 6, 3 + (f ? 0 : 0), o); R(g, 3, 5, 10, 1, ol);
  disc(g, 3, 5, 3, o); Px(g, 1, 1 + 1, o); Px(g, 2, 2, o); Px(g, 4, 2, o); Px(g, 5, 1 + 1, o);
  R(g, 2, 5, 2, 1, '#5a3a20'); Px(g, 3, 7, '#f2a0a0');
  for (let x = 6; x < 13; x += 3) Px(g, x, 4, od);
  R(g, 11, 8, 4, 1, od); Px(g, 15, 7 - (f ? 1 : 0), od);
  if (f) R(g, 4, 9, 9, 1, 'rgba(0,0,0,0)');
  return outlined(c);
}
function pigeonArt(f) { // f: 0 stehen, 1 picken, 2/3 fliegen
  const { c, g } = mkCanvas(8, 7);
  const b = '#9aa0a8', d = '#6e747c', n = '#5d8f7a';
  if (f < 2) {
    ellipse(g, 4, 4, 3, 2, b); R(g, 5, 3, 2, 1, d); R(g, 1, 4, 2, 1, d);
    const hy = f === 1 ? 3 : 1; R(g, 1, hy, 2, 2, b); Px(g, 1, hy + 1, n); Px(g, 0, hy + 1, '#d9a08a'); Px(g, 1, hy, '#2a2a2a');
    Px(g, 3, 6, '#d9808a'); Px(g, 5, 6, '#d9808a');
  } else {
    ellipse(g, 4, 4, 3, 1, b); const up = f === 2;
    R(g, 1, up ? 1 : 4, 2, up ? 3 : 2, d); R(g, 5, up ? 1 : 4, 2, up ? 3 : 2, d); Px(g, 0, 3, n);
  }
  return outlined(c, '#3b3d40');
}
function ballArt() { const { c, g } = mkCanvas(7, 7); disc(g, 3, 3, 3, '#f4f4f0'); Px(g, 3, 3, '#333'); Px(g, 1, 2, '#333'); Px(g, 5, 4, '#333'); Px(g, 2, 5, '#333'); return outlined(c, '#3a3a3a'); }

// --- Café-Einrichtung ---
function counterArt(wTiles) {
  const w = wTiles * 16; const { c, g } = mkCanvas(w, 24);
  R(g, 0, 0, w, 7, '#e7e1d6'); R(g, 0, 0, w, 1, '#f8f5ef'); R(g, 0, 6, w, 1, '#b9b1a2');
  for (let i = 0; i < w; i += 5) Px(g, i + (i * 7 % 3), 2 + (i % 3), '#d6cfc1');
  R(g, 0, 7, w, 17, '#8b5532');
  for (let x = 2; x < w - 2; x += 16) { R(g, x, 9, 12, 9, '#7a4a2c'); R(g, x + 1, 10, 10, 7, '#9a6038'); R(g, x + 1, 10, 10, 1, '#ac6f43'); }
  for (let x = 0; x < w; x += 4) R(g, x, 19, 4, 3, (x / 4) % 2 ? '#2f6aa8' : '#f3f5f2');
  R(g, 0, 22, w, 2, '#4b2d1b');
  return outlined(c);
}
function espressoArt() {
  const { c, g } = mkCanvas(26, 20);
  R(g, 1, 4, 24, 14, '#c9ced3'); R(g, 1, 4, 24, 2, '#eef1f3'); R(g, 21, 4, 4, 14, '#9aa1a8'); R(g, 1, 17, 24, 2, '#5a6066');
  R(g, 0, 2, 26, 2, '#3a3d40'); R(g, 3, 0, 4, 2, '#f4f1ea'); R(g, 8, 0, 4, 2, '#f4f1ea'); R(g, 14, 0, 4, 2, '#f4f1ea');
  R(g, 4, 9, 4, 3, '#3a3d40'); R(g, 13, 9, 4, 3, '#3a3d40'); R(g, 5, 12, 2, 2, '#5a6066'); R(g, 14, 12, 2, 2, '#5a6066');
  R(g, 4, 15, 3, 2, '#ffffff'); R(g, 13, 15, 3, 2, '#ffffff');
  Px(g, 20, 7, '#e0463a'); Px(g, 22, 7, '#5fc25f'); R(g, 22, 10, 1, 6, '#9aa1a8');
  R(g, 9, 6, 3, 2, '#c49a3a');
  return outlined(c);
}
function registerArt() {
  const { c, g } = mkCanvas(16, 14);
  R(g, 1, 5, 14, 8, '#cfc6b4'); R(g, 1, 5, 14, 1, '#e6dfd0'); R(g, 0, 12, 16, 2, '#8d8473');
  R(g, 3, 0, 10, 5, '#3a3d40'); R(g, 4, 1, 8, 3, '#7fd18a');
  for (let y = 7; y < 12; y += 2) for (let x = 3; x < 13; x += 2) Px(g, x, y, '#6f6758');
  return outlined(c);
}
function vitrinaArt() {
  const { c, g } = mkCanvas(34, 20);
  R(g, 0, 17, 34, 3, '#5b3a26'); R(g, 1, 2, 32, 15, 'rgba(200,228,240,0.55)'); R(g, 0, 1, 34, 2, '#5b3a26'); R(g, 0, 1, 2, 18, '#5b3a26'); R(g, 32, 1, 2, 18, '#5b3a26');
  R(g, 2, 10, 30, 1, '#ffffff');
  const croiss = (x, y) => { R(g, x, y + 1, 6, 2, '#d99a3a'); Px(g, x - 1, y + 2, '#c4822a'); Px(g, x + 6, y + 2, '#c4822a'); R(g, x + 1, y, 4, 1, '#f0c06a'); };
  croiss(4, 6); croiss(13, 6); croiss(22, 6);
  R(g, 4, 13, 6, 3, '#f3e3c3'); R(g, 4, 13, 6, 1, '#e86a8a');
  disc(g, 17, 14, 2, '#c98a4a'); Px(g, 17, 14, '#f4efe6'); disc(g, 26, 14, 2, '#7a4a2a'); Px(g, 26, 13, '#f4efe6');
  for (let i = 0; i < 3; i++) Px(g, 6 + i * 9, 3 + i, 'rgba(255,255,255,0.9)');
  return outlined(c);
}
function shelfArt() {
  const { c, g } = mkCanvas(48, 26);
  const wd = '#7a4a2c', wl = '#9a6038';
  R(g, 0, 10, 48, 3, wd); R(g, 0, 10, 48, 1, wl); R(g, 0, 23, 48, 3, wd); R(g, 0, 23, 48, 1, wl);
  for (let i = 0; i < 5; i++) { R(g, 2 + i * 5, 5, 4, 5, '#f4f1ea'); R(g, 2 + i * 5, 5, 4, 1, '#ffffff'); Px(g, 6 + i * 5, 6, '#f4f1ea'); }
  R(g, 29, 1, 4, 9, '#2f6b3f'); R(g, 30, 0, 2, 2, '#2f6b3f'); R(g, 35, 3, 4, 7, '#8a4a22'); R(g, 41, 2, 5, 8, '#c9a25a'); R(g, 41, 4, 5, 2, '#7a4a2a');
  R(g, 2, 16, 6, 7, '#c9a25a'); R(g, 3, 15, 4, 1, '#8a6a3a'); R(g, 10, 16, 6, 7, '#c9a25a'); R(g, 11, 15, 4, 1, '#8a6a3a');
  R(g, 19, 17, 10, 6, '#6b3e25'); pixText(g, 'CAFÉ', 20, 18, '#f3e3c3');
  R(g, 32, 15, 3, 8, '#e6dcc8'); R(g, 37, 15, 3, 8, '#e6dcc8'); R(g, 42, 17, 4, 6, '#b8e0f0');
  return outlined(c);
}
function boardArt() { // Kreidetafel „MENÚ"
  const { c, g } = mkCanvas(40, 28);
  R(g, 0, 0, 40, 28, '#8a5a36'); R(g, 0, 0, 40, 1, '#a8744b'); R(g, 2, 2, 36, 24, '#2c3a33');
  pixText(g, 'MENÚ', 11, 5, '#f4f1e8');
  for (let i = 0; i < 3; i++) { const y = 13 + i * 4; R(g, 5, y, 14 + (i * 5) % 9, 1, '#cfd6cf'); R(g, 28, y, 6, 1, '#f2d27a'); }
  Px(g, 34, 22, '#e08a8a');
  return outlined(c);
}
function windowInArt() {
  const { c, g } = mkCanvas(34, 26);
  R(g, 0, 0, 34, 26, '#f4efe6'); R(g, 2, 2, 30, 20, '#9fd0ec'); R(g, 2, 2, 30, 6, '#c7e6f6');
  disc(g, 10, 20, 7, '#3f8a3e'); disc(g, 9, 18, 4, '#5aa94e'); Px(g, 8, 17, '#f08a24'); Px(g, 12, 19, '#f08a24');
  R(g, 20, 12, 12, 10, '#efd49a'); R(g, 22, 14, 3, 4, '#3d5f86'); R(g, 27, 14, 3, 4, '#3d5f86'); R(g, 20, 10, 12, 2, '#c2552f');
  R(g, 16, 2, 2, 20, '#f4efe6'); R(g, 0, 22, 34, 4, '#d9d0c0');
  R(g, 2, 12, 14, 10, 'rgba(255,255,255,0.55)'); R(g, 18, 12, 14, 10, 'rgba(255,255,255,0.55)');
  for (let x = 2; x < 32; x += 3) Px(g, x, 12, '#ffffff');
  return outlined(c, '#6b4a3a');
}
function pictureArt() {
  const { c, g } = mkCanvas(20, 16);
  R(g, 0, 0, 20, 16, '#c9a227'); R(g, 2, 2, 16, 12, '#9fd0ec'); R(g, 2, 9, 16, 5, '#6aa84f'); disc(g, 13, 5, 2, '#f7d76b'); R(g, 4, 7, 5, 3, '#e8e2d6'); R(g, 4, 6, 5, 1, '#c2552f');
  return outlined(c, '#6b4a3a');
}
function cafeTableArt() {
  const { c, g } = mkCanvas(16, 20);
  ellipse(g, 8, 6, 7, 3, '#d9d3c6'); ellipse(g, 8, 5, 7, 3, '#f3eee5'); Px(g, 5, 4, '#ffffff');
  R(g, 7, 8, 2, 9, '#3a3a3a'); R(g, 3, 17, 10, 2, '#3a3a3a');
  return outlined(c);
}
function chairArt() {
  const { c, g } = mkCanvas(12, 20);
  R(g, 1, 1, 10, 2, '#4e2f1f'); R(g, 1, 1, 2, 10, '#4e2f1f'); R(g, 9, 1, 2, 10, '#4e2f1f'); R(g, 3, 4, 6, 1, '#6d4430');
  R(g, 0, 10, 12, 3, '#6d4430'); R(g, 0, 10, 12, 1, '#875840');
  R(g, 1, 13, 1, 6, '#3b2316'); R(g, 10, 13, 1, 6, '#3b2316');
  return outlined(c);
}
function plantArt() {
  const { c, g } = mkCanvas(18, 30);
  const lf = (x, y, w, h, col) => { ellipse(g, x, y, w, h, col); };
  lf(5, 9, 4, 6, '#3f8a3e'); lf(13, 8, 4, 6, '#3f8a3e'); lf(9, 5, 4, 5, '#5aa94e'); lf(4, 15, 4, 3, '#2f6a33'); lf(14, 15, 4, 3, '#2f6a33'); lf(9, 12, 3, 5, '#4a9a46');
  R(g, 8, 6, 1, 14, '#2f6a33');
  R(g, 3, 20, 12, 2, '#e6dcc8'); R(g, 4, 22, 10, 8, '#d8cdb5'); R(g, 4, 22, 3, 8, '#efe6d4'); R(g, 11, 22, 3, 8, '#bfb39a');
  return outlined(c);
}
function fridgeArt() {
  const { c, g } = mkCanvas(16, 30);
  R(g, 0, 0, 16, 30, '#e9ecee'); R(g, 0, 0, 16, 2, '#ffffff'); R(g, 13, 0, 3, 30, '#c3c9ce'); R(g, 0, 12, 16, 1, '#a9b0b6');
  R(g, 2, 14, 10, 13, 'rgba(160,200,220,0.7)'); R(g, 3, 16, 2, 5, '#c8442f'); R(g, 6, 16, 2, 5, '#f2c33c'); R(g, 9, 16, 2, 5, '#3f8a3e'); R(g, 3, 23, 8, 1, '#ffffff');
  R(g, 11, 4, 1, 6, '#7a8086');
  return outlined(c);
}

// ---------- Gebäude ----------
function roofTiles(g, x, y, w, h, col) {
  const dk = shade(col, -0.32), lt = shade(col, 0.16);
  R(g, x, y, w, h, col);
  for (let yy = 2; yy < h - 2; yy += 4) for (let xx = 0; xx < w; xx++) {
    const t = (xx + ((yy / 4) | 0) % 2 * 3) % 6, X = x + xx, Y = y + yy;
    if (t === 0) R(g, X, Y, 1, 4, dk); else if (t <= 2) R(g, X, Y, 1, 2, lt);
    Px(g, X, Y + 3, shade(col, -0.18));
  }
  R(g, x, y, w, 2, shade(col, -0.12)); R(g, x, y, w, 1, lt);
  R(g, x, y + h - 2, w, 2, shade(col, -0.42));
  R(g, x, y, 1, h, dk); R(g, x + w - 1, y, 1, h, dk);
}
function roofSlate(g, x, y, w, h, col) {
  const dk = shade(col, -0.3), lt = shade(col, 0.18);
  R(g, x, y, w, h, col);
  for (let yy = 2; yy < h - 2; yy += 4) for (let xx = 0; xx < w; xx++) {
    const t = (xx + ((yy / 4) | 0) % 2 * 4) % 8, X = x + xx, Y = y + yy;
    if (t === 0) R(g, X, Y, 1, 4, dk); if (t === 1) Px(g, X, Y, lt);
    Px(g, X, Y + 3, dk);
  }
  R(g, x, y, w, 2, lt); R(g, x, y + h - 2, w, 2, shade(col, -0.45));
}
function roofFlat(g, x, y, w, h, col) {
  R(g, x, y, w, h, col); R(g, x, y, w, 2, shade(col, 0.25)); R(g, x, y, 2, h, shade(col, 0.15)); R(g, x + w - 2, y, 2, h, shade(col, -0.15));
  R(g, x + 3, y + 3, w - 6, h - 6, shade(col, -0.06));
  for (let i = 0; i < w * h / 30; i++) Px(g, x + 3 + Math.floor(hash2(i, x, 1) * (w - 6)), y + 3 + Math.floor(hash2(i, y, 2) * (h - 6)), shade(col, -0.14));
  R(g, x, y + h - 2, w, 2, shade(col, -0.35));
}
function wall(g, x, y, w, h, col, zoc) {
  R(g, x, y, w, h, col);
  for (let i = 0; i < w * h / 14; i++) Px(g, x + Math.floor(hash2(i, w, 3) * w), y + Math.floor(hash2(i, h, 4) * h), shade(col, hash2(i, 1, 5) < 0.5 ? -0.05 : 0.04));
  R(g, x, y, w, 3, shade(col, -0.16)); R(g, x, y + 3, w, 1, shade(col, -0.07));
  if (zoc) { R(g, x, y + h - 5, w, 5, zoc); R(g, x, y + h - 5, w, 1, shade(zoc, 0.2)); }
  R(g, x, y, 1, h, shade(col, -0.1)); R(g, x + w - 1, y, 1, h, shade(col, -0.18));
}
function windowSh(g, x, y, shut = '#3f7d5a', flowers = true) {
  R(g, x + 2, y, 10, 14, '#f4efe6'); R(g, x + 3, y + 1, 8, 12, '#3d5f86'); R(g, x + 3, y + 1, 8, 4, '#4f74a0');
  Px(g, x + 4, y + 2, '#a9c8e6'); Px(g, x + 5, y + 3, '#a9c8e6'); R(g, x + 6, y + 1, 2, 12, '#f4efe6'); R(g, x + 3, y + 6, 8, 1, '#f4efe6');
  R(g, x, y, 2, 14, shut); R(g, x + 12, y, 2, 14, shut);
  for (let i = 1; i < 14; i += 2) { Px(g, x, y + i, shade(shut, -0.25)); Px(g, x + 13, y + i, shade(shut, -0.25)); }
  R(g, x + 1, y + 14, 12, 2, '#d9d0c0');
  if (flowers) { R(g, x + 3, y + 12, 8, 2, '#c0663c'); for (const fx of [3, 5, 7, 9]) { Px(g, x + fx, y + 11, '#d8423a'); Px(g, x + fx + 1, y + 11, '#3f8a3e'); } }
}
function windowReja(g, x, y) {
  R(g, x, y, 12, 14, '#f4efe6'); R(g, x + 1, y + 1, 10, 12, '#3d5f86'); Px(g, x + 3, y + 3, '#a9c8e6'); Px(g, x + 4, y + 4, '#a9c8e6');
  for (let i = 1; i < 12; i += 2) R(g, x + i, y, 1, 14, '#2a2a2a');
  R(g, x, y + 1, 12, 1, '#2a2a2a'); R(g, x, y + 12, 12, 1, '#2a2a2a'); R(g, x - 1, y + 14, 14, 2, '#d9d0c0');
}
function balcony(g, x, y, shut = '#3a6ea5') {
  R(g, x + 2, y, 10, 18, '#f4efe6'); R(g, x + 3, y + 1, 8, 16, '#3d5f86'); R(g, x + 6, y + 1, 2, 16, '#f4efe6'); Px(g, x + 4, y + 3, '#a9c8e6');
  R(g, x, y, 2, 18, shut); R(g, x + 12, y, 2, 18, shut);
  R(g, x - 2, y + 18, 18, 2, '#cfc5b3'); R(g, x - 2, y + 20, 18, 1, '#9e9584');
  R(g, x - 2, y + 10, 18, 1, '#2a2a2a'); for (let i = -2; i < 16; i += 2) R(g, x + i, y + 10, 1, 8, '#2a2a2a');
  R(g, x, y + 8, 4, 3, '#c0663c'); Px(g, x, y + 7, '#d8423a'); Px(g, x + 2, y + 7, '#e886a8'); Px(g, x + 1, y + 6, '#3f8a3e');
  R(g, x + 10, y + 8, 4, 3, '#c0663c'); Px(g, x + 11, y + 7, '#f2c33c'); Px(g, x + 13, y + 7, '#d8423a');
}
function doorWood(g, x, y, col = '#7a4a2c', w = 12, h = 22) {
  R(g, x - 2, y - 2, w + 4, h + 2, '#d9d0c0');
  R(g, x, y + 2, w, h - 2, col); R(g, x + 1, y, w - 2, 2, col);
  for (let i = 3; i < w; i += 3) R(g, x + i, y + 2, 1, h - 2, shade(col, -0.2));
  R(g, x, y + 2, 1, h - 2, shade(col, 0.15)); Px(g, x + w - 3, y + h / 2, '#e8c44a');
  R(g, x - 2, y + h, w + 4, 2, '#bfb39e');
}
function doorGlass(g, x, y, w, h) {
  R(g, x - 1, y - 1, w + 2, h + 1, '#5a6066'); R(g, x, y, w, h, '#a8d0e4'); R(g, x, y, w, 3, '#c9e5f2');
  R(g, x + Math.floor(w / 2) - 1, y, 2, h, '#5a6066');
  for (let i = 0; i < 5; i++) Px(g, x + 3 + i, y + 6 + i, '#e6f4fa');
  R(g, x + Math.floor(w / 2) - 3, y + h / 2, 1, 5, '#2a2a2a'); R(g, x + Math.floor(w / 2) + 2, y + h / 2, 1, 5, '#2a2a2a');
}
function awning(g, x, y, w, c1, c2) {
  for (let i = 0; i < w; i++) {
    const col = Math.floor(i / 4) % 2 ? c1 : c2;
    R(g, x + i, y, 1, 6, col); Px(g, x + i, y, shade(col, 0.15));
    if (i % 4 !== 3) Px(g, x + i, y + 6, col);
  }
  R(g, x, y + 8, w, 2, 'rgba(40,24,44,0.18)');
}
function signBoard(g, text, cx, y, bg, fg, bd) {
  const w = textW(text) + 8, x = Math.round(cx - w / 2);
  R(g, x, y, w, 11, bd); R(g, x + 1, y + 1, w - 2, 9, bg); pixText(g, text, x + 4, y + 3, fg);
}
function bigText(g, text, x, y, col, s = 2) { // Pixelschrift vergrößert
  const tw = textW(text); const t = mkCanvas(tw + 2, 10);
  pixText(t.g, text, 1, 3, col);
  g.drawImage(t.c, 0, 0, tw + 2, 10, x, y, (tw + 2) * s, 10 * s);
}

function buildingArt(kind, wT, hT, seed = 1, frame = 0) {
  const W = wT * 16, H = hT * 16;
  const { c, g } = mkCanvas(W, H);
  const r = rng(seed);
  if (kind === 'cafe') {
    roofTiles(g, 0, 0, W, 30, '#c2552f');
    wall(g, 0, 30, W, H - 30, '#f6f1e7', '#c9a15b');
    signBoard(g, 'CAFÉ EL RINCÓN', W / 2, 33, '#2f6b4f', '#f6ead0', '#1f4535');
    awning(g, 4, 46, 52, '#2f6b4f', '#f1e6cf'); awning(g, 84, 46, 40, '#2f6b4f', '#f1e6cf');
    // Schaufenster links
    R(g, 6, 54, 50, 20, '#5a3a26'); R(g, 8, 56, 46, 16, '#9fc9dd'); R(g, 8, 56, 46, 5, '#c3e1ee');
    for (let i = 0; i < 4; i++) { R(g, 12 + i * 11, 66, 5, 4, '#ffffff'); Px(g, 17 + i * 11, 67, '#ffffff'); }
    disc(g, 44, 63, 2, '#d99a3a'); Px(g, 14, 59, '#ffffff'); Px(g, 15, 60, '#ffffff');
    doorWood(g, 66, 56, '#6b3e25', 12, 24);
    windowSh(g, 88, 54, '#2f6b4f', true); windowSh(g, 108, 54, '#2f6b4f', true);
    // Hängelampe
    R(g, 61, 50, 1, 4, '#2e3236'); R(g, 59, 54, 5, 3, '#ffe7a0');
  } else if (kind === 'super') {
    roofFlat(g, 0, 0, W, 22, '#d3cbbd'); R(g, 18, 6, 14, 9, '#b9b3a8'); R(g, 18, 6, 14, 2, '#dcd7ce'); R(g, 120, 8, 8, 6, '#9a948a');
    wall(g, 0, 22, W, H - 22, '#f2efe6', '#8b9198');
    R(g, 0, 24, W, 12, '#2f8f5b'); R(g, 0, 24, W, 1, '#4fb07a'); R(g, 0, 35, W, 1, '#1f6b42');
    signBoard(g, 'SUPERMERCADO', W / 2, 25, '#2f8f5b', '#ffffff', '#2f8f5b');
    const shelf = (x, w) => {
      R(g, x, 42, w, 30, '#5a6066'); R(g, x + 2, 44, w - 4, 26, '#c6e2ee');
      const cols = ['#e0463a', '#f2c33c', '#3f8a3e', '#3d7bd0', '#f08a24', '#e886a8'];
      for (let row = 0; row < 3; row++) { R(g, x + 3, 50 + row * 7, w - 6, 1, '#8b9198'); for (let i = x + 4; i < x + w - 5; i += 3) R(g, i, 46 + row * 7, 2, 4, cols[Math.floor(hash2(i, row, 9) * 6)]); }
      for (let i = 0; i < 4; i++) Px(g, x + 5 + i, 45 + i, 'rgba(255,255,255,0.8)');
    };
    shelf(4, 56); shelf(100, 56);
    doorGlass(g, 66, 48, 28, 32);
    R(g, 62, 44, 36, 3, '#5a6066');
  } else if (kind === 'library') {
    roofSlate(g, 0, 0, W, 26, '#5c6675');
    wall(g, 0, 26, W, H - 26, '#dcc395', null);
    R(g, 0, 26, W, 12, '#c9ad78'); R(g, 0, 37, W, 2, '#a88d5c'); R(g, 0, 26, W, 1, '#ead6ac');
    signBoard(g, 'BIBLIOTECA', W / 2, 27, '#efe2c4', '#5b3a26', '#8a6a3a');
    const col = x => { R(g, x, 39, 8, 33, '#ecdcb6'); R(g, x, 39, 2, 33, '#f7ecd2'); R(g, x + 6, 39, 2, 33, '#c2a877'); R(g, x - 1, 39, 10, 2, '#f7ecd2'); R(g, x - 1, 70, 10, 2, '#c2a877'); };
    [6, 44, 140, 178].forEach(col);
    const archW = x => { R(g, x, 46, 14, 18, '#3d5f86'); disc(g, x + 7, 46, 7, '#3d5f86'); R(g, x - 1, 64, 16, 2, '#efe2c4'); R(g, x + 6, 40, 2, 24, '#efe2c4'); R(g, x, 54, 14, 1, '#efe2c4'); Px(g, x + 3, 48, '#a9c8e6'); Px(g, x + 4, 49, '#a9c8e6'); };
    // Bögen: Fensterrahmen hell
    [20, 158].forEach(x => { disc(g, x + 7, 46, 8, '#efe2c4'); R(g, x - 1, 46, 16, 19, '#efe2c4'); archW(x); });
    [114].forEach(x => { disc(g, x + 7, 46, 8, '#efe2c4'); R(g, x - 1, 46, 16, 19, '#efe2c4'); archW(x); });
    [60].forEach(x => { disc(g, x + 7, 46, 8, '#efe2c4'); R(g, x - 1, 46, 16, 19, '#efe2c4'); archW(x); });
    // Tür (doppelt) mit Bogen
    disc(g, 96, 50, 14, '#efe2c4'); R(g, 82, 50, 28, 24, '#efe2c4');
    disc(g, 96, 52, 12, '#6b3e25'); R(g, 84, 52, 24, 22, '#6b3e25'); R(g, 95, 42, 2, 32, '#4b2a18');
    for (let i = 86; i < 108; i += 4) R(g, i, 54, 1, 20, '#5a321d');
    Px(g, 93, 62, '#e8c44a'); Px(g, 98, 62, '#e8c44a');
    // Stufen
    R(g, 76, 74, 40, 2, '#e9dcc0'); R(g, 72, 76, 48, 2, '#d8c9aa'); R(g, 68, 78, 56, 2, '#c9b996');
  } else if (kind === 'cinema') {
    R(g, 0, 6, W, H - 6, '#9b2d30');
    R(g, 8, 0, W - 16, 8, '#9b2d30'); R(g, 24, 0, W - 48, 3, '#b8403f');
    R(g, 0, 6, W, 2, '#e0b24f'); R(g, 8, 0, W - 16, 1, '#e0b24f');
    for (let x = 4; x < W; x += 12) R(g, x, 10, 2, 18, '#7e2224');
    wall(g, 0, 28, W, H - 28, '#a83336', '#5e1a1c');
    // Leuchtreklame
    R(g, 6, 14, W - 12, 20, '#2a1416'); R(g, 7, 15, W - 14, 18, '#3a1d20');
    bigText(g, 'CINE', W / 2 - 18, 15, '#ffd86a', 2);
    for (let x = 8; x < W - 8; x += 4) { const on = ((x / 4) + frame) % 2 === 0; Px(g, x, 15, on ? '#fff3b0' : '#8a6a2a'); Px(g, x, 32, on ? '#8a6a2a' : '#fff3b0'); }
    // Plakate
    const poster = (x, a, b) => { R(g, x, 40, 18, 26, '#e0b24f'); R(g, x + 2, 42, 14, 22, a); disc(g, x + 9, 49, 3, b); R(g, x + 4, 57, 10, 2, b); R(g, x + 4, 60, 7, 1, b); };
    poster(8, '#1f3a6b', '#f7e08a'); poster(W - 26, '#e8a33a', '#7a2a1a');
    doorGlass(g, 44, 52, 24, 28); R(g, 40, 48, 32, 3, '#e0b24f');
    R(g, 31, 56, 8, 8, '#2a1416'); R(g, 32, 57, 6, 5, '#ffe7a0');
  } else if (kind === 'home') {
    roofTiles(g, 0, 0, W, 28, '#b84d2b');
    wall(g, 0, 28, W, H - 28, '#efd49a', '#b98a4f');
    R(g, 0, 56, W, 2, '#e2c27f'); R(g, 0, 82, W, 2, '#e2c27f');
    for (const x of [10, 49, 88]) balcony(g, x, 33, '#3a6ea5');
    for (const x of [10, 49, 88]) balcony(g, x, 59, '#3a6ea5');
    windowReja(g, 14, 88); windowReja(g, 86, 88);
    doorWood(g, 50, 88, '#3a6ea5', 12, 24);
    R(g, 52, 83, 8, 4, '#f4f4ef'); R(g, 52, 83, 8, 1, '#1f5ea8'); pixText(g, '7', 55, 84, '#1f5ea8');
    R(g, 66, 92, 6, 8, '#9aa0a8'); R(g, 67, 93, 4, 1, '#3a3d40'); R(g, 67, 96, 4, 1, '#3a3d40');
  } else { // Wohnhaus (Deko)
    const walls = ['#f6f1e7', '#efd49a', '#f2c9b6', '#e7dcc4', '#f3e3a8', '#dfe6d2'];
    const shuts = ['#3f7d5a', '#3a6ea5', '#8a4a2c', '#2f6b6b'];
    const wc = walls[Math.floor(r() * walls.length)], sc = shuts[Math.floor(r() * shuts.length)];
    roofTiles(g, 0, 0, W, 28, r() < 0.5 ? '#c2552f' : '#b5502e');
    wall(g, 0, 28, W, H - 28, wc, r() < 0.5 ? '#c9a15b' : '#9e8f7a');
    const n = Math.max(2, Math.floor(W / 30)); const step = W / n;
    const doorI = Math.floor(r() * n);
    for (let i = 0; i < n; i++) {
      const x = Math.round(i * step + step / 2 - 7);
      if (H > 80) { if (r() < 0.5) balcony(g, x, 33, sc); else windowSh(g, x, 35, sc, r() < 0.7); }
      if (i === doorI) doorWood(g, x + 1, H - 24, shade(sc, -0.1), 12, 24);
      else if (r() < 0.5) windowSh(g, x, H - 30, sc, r() < 0.7); else windowReja(g, x + 1, H - 30);
    }
    c._door = Math.floor((doorI * step + step / 2) / 16);
  }
  return c;
}
