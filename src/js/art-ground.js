'use strict';
// =====================================================================
// Boden pro Pixel: Gehweg, Kopfstein, Plaza-Platten, Wiese, Wege, Hecken,
// Beete und Innenböden. Weiche, geschwungene Übergänge zwischen Wiese,
// Erdweg und Plaza.
// =====================================================================
// Kacheln: s Gehweg · c Kopfstein · z/Z Zebrastreifen (waagrechte/senkrechte Straße)
//          p Plaza · g Wiese · d Erdweg · f Blumenbeet · b Beet · h Hecke
//          innen: # Mauer · U Wand · L Fliesensockel · W Fliesenboden · K Holzboden · D Fußmatte
//          Supermarkt: X Fliesenboden · V Wand mit grünem Streifen
//          Bibliothek: Y grüne Wand · Q Holzvertäfelung · H Fischgrätparkett · R Teppich
const SOFT = new Set(['g', 'd', 'p']);
const STREET = new Set(['c', 'z', 'Z']);
let _gc = null;
function groundCols() {
  return _gc || (_gc = {
    cob: ['#9a8f82', '#a59a8b', '#8e8478', '#b2a594', '#968a7a'].map(KA), cobGap: KA('#544a44'), paint: KA('#ebe6da'),
    slab: KA('#cdbfa6'), slabGap: KA('#988a74'), curbTop: KA('#e2d8c4'), curbFace: KA('#8b7f6d'),
    flag: ['#cfb48c', '#c5a880', '#d6bd96', '#bfa27b', '#cbad86'].map(KA), flagGap: KA('#8d7657'),
    ring: ['#8f8578', '#9b9081', '#857b6f'].map(KA),
    grass: KA('#6f963f'), grassD: KA('#5a7f32'), grassDD: KA('#456628'), grassL: KA('#86a94a'), grassH: KA('#a3bf5c'),
    dirt: KA('#b08658'), dirtD: KA('#946f48'), dirtL: KA('#c49a6b'), pebL: KA('#d6c3a0'), pebD: KA('#7a5f46'),
    soil: KA('#5c4030'), soilD: KA('#46301f'), edge: KA('#b9aa90'), edgeD: KA('#857660'),
    moss: KA('#5d6e34'),
    hedge: [KA('#2f4a26'), KA('#3d5e2f'), KA('#4f773a'), KA('#6a9148')], hedgeFace: KA('#2a3f22'), hedgeFaceD: KA('#1f2f1a'),
    flowers: ['#f1ead8', '#f2c94c', '#c9a0d8'].map(KA),
    bed: ['#d8423a', '#e886a8', '#f2c94c', '#f4efe6', '#9a6ad0', '#e98a2a'].map(KA), leaf: KA('#4f7a34'), leafD: KA('#3a5c28'),
    wood: ['#a8774a', '#9c6d43', '#b28152', '#a27248'].map(KA), woodGap: KA('#5e3d26'),
    plaster: KA('#efe2c6'), plasterD: KA('#dccaa6'), trim: KA('#7a4f32'),
    azBlue: KA('#2f5f98'), azWhite: KA('#eef0ea'), azYel: KA('#e3b13c'),
    hyd: [KA('#c4583a'), KA('#efe3c8'), KA('#2f5f98'), KA('#d9c39a')],
    wallDark: KA('#3a2a24'), mat: KA('#8a3a2e'), matB: KA('#d0a43a'),
    sFloor: KA('#e2ddd2'), sGrout: KA('#a9a296'), sWall: KA('#f1efe8'), sGreen: KA('#2f7a52'),
    libWall: KA('#9fae8e'), panel: KA('#6b4029'), parquet: ['#b98a58', '#a97a4a', '#c4955f', '#ae8050'].map(KA),
    rugRed: KA('#8e3a30'), rugBorder: KA('#3a4a6a'), rugGold: KA('#d4a64a'), rugBlue: KA('#2f5f7a'), rugFringe: KA('#efe6cf'),
    cWall: KA('#5e1a26'), cGold: KA('#d9a640'), cWood: KA('#3a1e1a'), cCarpet: KA('#8e2430'), cSala: KA('#2c1c2a')
  });
}

function paintGround(map) {
  const GC = groundCols(), grit = GRIT();
  const W = map.w * T, H = map.h * T;
  const P = painter(W, H);
  const edge = map.edge || 'h';
  const at = (tx, ty) => (tx < 0 || ty < 0 || tx >= map.w || ty >= map.h) ? edge : map.tiles[ty][tx];
  // Kacheln, an denen weiche Materialien aufeinandertreffen
  const mixed = new Uint8Array(map.w * map.h);
  for (let ty = 0; ty < map.h; ty++) for (let tx = 0; tx < map.w; tx++) {
    const m = at(tx, ty); if (!SOFT.has(m)) continue;
    for (let j = -1; j <= 1 && !mixed[ty * map.w + tx]; j++) for (let i = -1; i <= 1; i++) { const n = at(tx + i, ty + j); if (n !== m && SOFT.has(n)) { mixed[ty * map.w + tx] = 1; break; } }
  }
  const mat = (x, y) => {
    const tx = x >> 4, ty = y >> 4, m0 = at(tx, ty);
    if (!SOFT.has(m0) || !mixed[ty * map.w + tx]) return m0;
    const wx = x + (fbm(x, y, 11, 41) - 0.5) * 12, wy = y + (fbm(x, y, 11, 77) - 0.5) * 12;
    const m1 = at(Math.floor(wx / T), Math.floor(wy / T));
    return SOFT.has(m1) ? m1 : m0;
  };
  const M = new Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) M[y * W + x] = mat(x, y);
  const mAt = (x, y) => (x < 0 || y < 0 || x >= W || y >= H) ? edge : M[y * W + x];
  const F = map.fountain;
  const fdist = F ? (x, y) => Math.hypot((x - F.x) * 0.92, (y - F.y) * 1.08) : () => 1e9;

  const cobble = (x, y) => {
    const v = voro(x, y, 7, 5.5, 3, 0.5);
    if (v.edge < 0.16) return GC.cobGap;
    let col = GC.cob[Math.floor(hash2(v.id, 1, 9) * GC.cob.length)];
    const l = -(v.dx * 0.7 + v.dy * 0.9);
    if (l > 0.28) col = lit(col, 0.16); else if (l < -0.3 || v.edge < 0.3) col = lit(col, -0.13);
    if (hash2(x, y, 5) < 0.05) col = lit(col, -0.06);
    return col;
  };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const m = M[y * W + x], tx = x >> 4, ty = y >> 4, lx = x & 15, ly = y & 15;
    let col;
    if (m === 'c' || m === 'z' || m === 'Z') {
      col = cobble(x, y);
      if (m === 'z' || m === 'Z') {
        const along = m === 'z' ? x : y, across = m === 'z' ? ly : lx;
        const sameA = m === 'z' ? at(tx, ty - 1) === 'z' : at(tx - 1, ty) === 'z' || at(tx - 1, ty) === 'Z';
        const sameB = m === 'z' ? at(tx, ty + 1) === 'z' : at(tx + 1, ty) === 'Z';
        const inBand = (sameA || across >= 2) && (sameB || across <= 13);
        if (inBand && (along & 7) < 4 && col !== GC.cobGap) col = mixC(col, GC.paint, 0.82 - (hash2(x, y, 71) < 0.12 ? 0.3 : 0));
      }
    } else if (m === 's') {
      const sb = STREET.has(at(tx, ty + 1)), sa = STREET.has(at(tx, ty - 1)), sr = STREET.has(at(tx + 1, ty)), sl = STREET.has(at(tx - 1, ty));
      if (sb && ly >= 13) col = ly === 13 ? GC.curbTop : lit(GC.curbFace, ly === 15 ? -0.12 : 0);
      else if (sa && ly <= 2) col = ly === 0 ? lit(GC.curbFace, -0.1) : GC.curbTop;
      else if (sr && lx >= 14) col = lx === 14 ? GC.curbTop : GC.curbFace;
      else if (sl && lx <= 1) col = lx === 0 ? lit(GC.curbFace, -0.08) : GC.curbTop;
      else {
        const sx = x & 15, sy = (y + 8) & 15, sid = hash2(x >> 4, (y + 8) >> 4, 7);
        if (sx === 0 || sy === 0) col = GC.slabGap;
        else {
          col = lit(GC.slab, (sid - 0.5) * 0.1);
          if (sy === 1 || sx === 1) col = lit(col, 0.08); else if (sy === 15 || sx === 15) col = lit(col, -0.06);
          if (fbm(x, y, 7, 19) > 0.7 - 0.06 * grit) col = lit(col, -0.04 - 0.05 * grit);
          if (hash2(x, y, 4) < 0.05) col = lit(col, hash2(x, y, 3) < 0.5 ? -0.05 : 0.04);
          if (sid < 0.03 + 0.1 * grit && Math.abs(vnoise(x, y, 9, 88 + (x >> 4)) - 0.5) < 0.022 && fbm(x, y, 5, 3) > 0.45) col = lit(col, -0.22);
        }
      }
    } else if (m === 'p') {
      const fd = fdist(x, y);
      if (fd > 34 && fd < 45) { // Ring aus dunklem Pflaster um den Brunnen
        const a = Math.atan2(y - F.y, x - F.x), seg = Math.floor((a + Math.PI) / (Math.PI * 2) * 40), band = fd < 39.5 ? 0 : 1;
        const se = Math.abs(((a + Math.PI) / (Math.PI * 2) * 40) - seg - 0.5);
        if (Math.abs(fd - 39.5) < 0.6 || se > 0.42 || fd < 35 || fd > 44) col = GC.cobGap;
        else { col = GC.ring[(seg + band) % 3]; if (fd - (band ? 39.5 : 34) < 1.6) col = lit(col, 0.12); }
      } else {
        const v = voro(x, y, 15, 11, 11, 0.45);
        if (v.edge < 0.09) {
          col = GC.flagGap;
          if (hash2(x, y, 12) < 0.18 + 0.4 * grit) col = hash2(x, y, 13) < 0.5 ? GC.moss : GC.grassD;
        } else {
          col = GC.flag[Math.floor(hash2(v.id, 2, 4) * GC.flag.length)];
          const l = -(v.dx * 0.6 + v.dy * 0.8);
          if (v.edge < 0.17) col = l > 0 ? lit(col, 0.1) : lit(col, -0.1);
          if (fbm(x, y, 9, 23) > 0.66) col = lit(col, -0.04 - 0.04 * grit);
          if (hash2(x, y, 21) < 0.035) col = lit(col, hash2(x, y, 22) < 0.5 ? -0.07 : 0.06);
        }
      }
      // Kante zu Gehweg / Straße: Bordstein
      if (at(tx, ty - 1) === 's' && ly === 0) col = GC.edge;
    } else if (m === 'g') {
      const n = fbm(x, y, 18, 5);
      col = n < 0.38 ? GC.grassD : n > 0.64 ? GC.grassL : GC.grass;
      const cx = Math.floor(x / 5), cy = Math.floor(y / 4), hx = Math.floor(hash2(cx, cy, 31) * 5), hy = Math.floor(hash2(cx, cy, 32) * 4);
      const rx = x - cx * 5 - hx, ry = y - cy * 4 - hy, kind = hash2(cx, cy, 33);
      if (kind < 0.55) {
        if ((ry === 0 && (rx === -1 || rx === 1)) || (ry === 1 && rx === 0)) col = lit(col === GC.grassL ? GC.grass : GC.grassD, -0.12);
        else if (ry === -1 && rx === 0 && kind < 0.3) col = GC.grassH;
      } else if (kind < 0.62 && rx === 0 && ry === 0) col = GC.grassH;
      if (hash2(x, y, 34) > 0.9975 - 0.001 * (1 - grit)) col = GC.flowers[Math.floor(hash2(x, y, 35) * 3)];
      const below = mAt(x, y + 1), right = mAt(x + 1, y), left = mAt(x - 1, y), above = mAt(x, y - 1);
      if ((below !== 'g' && below !== 'h' && below !== 'f') || (right !== 'g' && right !== 'h' && right !== 'f') || (left !== 'g' && left !== 'h' && left !== 'f')) col = GC.grassDD;
      else if (above !== 'g' && above !== 'h' && above !== 'f') col = GC.grassH;
    } else if (m === 'd') {
      const n = fbm(x, y, 10, 9);
      col = n < 0.36 ? GC.dirtD : n > 0.66 ? GC.dirtL : GC.dirt;
      const cx = Math.floor(x / 6), cy = Math.floor(y / 5), hx = Math.floor(hash2(cx, cy, 51) * 5), hy = Math.floor(hash2(cx, cy, 52) * 4);
      const rx = x - cx * 6 - hx, ry = y - cy * 5 - hy;
      if (hash2(cx, cy, 53) < 0.3) { if (ry === 0 && (rx === 0 || rx === 1)) col = GC.pebL; else if (ry === 1 && (rx === 0 || rx === 1)) col = GC.pebD; }
      else if (hash2(x, y, 54) < 0.06) col = GC.dirtD;
      if (mAt(x, y - 1) === 'g' && hash2(x, 0, 55) < 0.5) col = GC.grassD;
      else if (mAt(x, y + 1) === 'g' || mAt(x + 1, y) === 'g' || mAt(x - 1, y) === 'g') col = lit(col, -0.12);
    } else if (m === 'b' || m === 'f') {
      const inL = at(tx - 1, ty) === m, inR = at(tx + 1, ty) === m, inU = at(tx, ty - 1) === m, inD = at(tx, ty + 1) === m;
      if ((!inU && ly < 2) || (!inL && lx < 2)) col = ly === 0 || lx === 0 ? GC.edge : lit(GC.edge, 0.1);
      else if ((!inD && ly > 13) || (!inR && lx > 13)) col = (ly === 15 || lx === 15) ? GC.edgeD : GC.edge;
      else {
        col = hash2(x, y, 61) < 0.22 ? GC.soilD : GC.soil;
        if (m === 'f') { // Pflanzenreihen mit Blüten
          const cx = Math.floor(x / 4), cy = Math.floor(y / 4), ox = x - cx * 4, oy = y - cy * 4, h = hash2(cx, cy, 63);
          if (h < 0.85) {
            if ((ox === 1 || ox === 2) && oy >= 1) col = (ox + oy) & 1 ? GC.leaf : GC.leafD;
            if (oy === 0 && (ox === 1 || ox === 2) && h < 0.7) col = GC.bed[Math.floor(hash2(cx, cy, 64 + (tx % 3)) * GC.bed.length)];
            if (oy === 1 && ox === 1 && h < 0.4) col = lit(GC.bed[Math.floor(hash2(cx, cy, 65) * GC.bed.length)], 0.2);
          }
        }
      }
    } else if (m === 'h') {
      // Hecke von oben: Blattbüschel, Licht von oben links, Seitenfläche unten
      const below = at(tx, ty + 1), faceRows = 5;
      const ny = (y & 15);
      if (below !== 'h' && ny >= 16 - faceRows) {
        const k = ny - (16 - faceRows);
        col = k === 0 ? GC.hedge[1] : (hash2(x, y, 81) < 0.25 ? GC.hedgeFaceD : GC.hedgeFace);
        if (k === faceRows - 1) col = lit(GC.hedgeFaceD, -0.2);
      } else {
        const v = voro(x, y, 6, 5, 83, 0.5), l = -(v.dx * 0.7 + v.dy * 0.9) + (fbm(x, y, 9, 84) - 0.5) * 0.8;
        col = v.edge < 0.1 ? GC.hedge[0] : l > 0.35 ? GC.hedge[3] : l > -0.05 ? GC.hedge[2] : GC.hedge[1];
        if (at(tx, ty - 1) !== 'h' && ny <= 1) col = GC.hedge[3];
      }
    } else if (m === 'K') { // Holzdielen
      const row = Math.floor(y / 5), off = Math.floor(hash2(row, 7, 3) * 40), seg = Math.floor((x + off) / 40), sx = (x + off) % 40;
      if (y % 5 === 0) col = GC.woodGap;
      else {
        col = GC.wood[Math.floor(hash2(seg, row, 9) * GC.wood.length)];
        if (sx === 0) col = lit(col, -0.3);
        const gr = vnoise(x * 0.3, y * 3, 3, seg + row);
        if (gr > 0.68) col = lit(col, -0.08); else if (gr < 0.22) col = lit(col, 0.06);
        if (y % 5 === 1) col = lit(col, 0.06);
      }
    } else if (m === 'W') { // hydraulische Fliesen
      const ts = 12, ix = Math.floor(x / ts), iy = Math.floor(y / ts), ox = x - ix * ts, oy = y - iy * ts;
      if (ox === 0 || oy === 0) col = lit(GC.hyd[3], -0.25);
      else {
        const dx = Math.abs(ox - 6), dy = Math.abs(oy - 6), r = dx + dy;
        col = r <= 2 ? GC.hyd[0] : r === 5 || r === 6 ? GC.hyd[2] : (dx === dy && r < 9) ? GC.hyd[0] : GC.hyd[1];
        if ((ox === 1 || oy === 1) && r > 6) col = lit(col, 0.05);
      }
    } else if (m === 'U') { // Putzwand
      const below = at(tx, ty + 1);
      col = lit(GC.plaster, (fbm(x, y, 12, 91) - 0.5) * 0.1);
      if (below !== 'U' && ly >= 14) col = ly === 14 ? GC.trim : lit(GC.trim, -0.2);
      if (at(tx, ty - 1) !== 'U' && ly < 4) col = lit(col, -0.12 + ly * 0.03);
    } else if (m === 'L') { // Fliesensockel (Azulejos)
      const ox = x % 8, oy = (y - ty * T) % 8;
      if (ly >= 14) col = ly === 14 ? lit(GC.trim, 0.1) : lit(GC.trim, -0.3);
      else if (ox === 0 || oy === 0) col = lit(GC.azWhite, -0.15);
      else {
        const dx = Math.abs(ox - 4), dy = Math.abs(oy - 4);
        col = dx + dy === 2 ? GC.azBlue : (dx === 0 && dy === 0) ? GC.azYel : (dx === 3 && dy === 3) ? GC.azBlue : GC.azWhite;
      }
      if (ly === 0) col = lit(GC.trim, 0.15);
    } else if (m === 'X') { // Supermarkt: große helle Fliesen mit leichtem Glanz
      col = lit(GC.sFloor, (hash2(tx, ty, 17) - 0.5) * 0.05 + (fbm(x, y, 10, 23) - 0.5) * 0.05);
      if (lx === 0 || ly === 0) col = GC.sGrout;
      else if (lx === 1 || ly === 1) col = lit(col, 0.07);
      else if (lx === 15 || ly === 15) col = lit(col, -0.04);
      else if (hash2(x, y, 29) < 0.06) col = lit(col, hash2(x, y, 31) < 0.5 ? -0.1 : 0.08);
      if (lx > 2 && ly > 2 && Math.abs(lx - ly - 3) < 2 && hash2(tx, ty, 41) < 0.5) col = lit(col, 0.05); // Spiegelung
    } else if (m === 'V') { // Supermarkt-Wand: weiß, grüner Streifen, Sockel
      const below = at(tx, ty + 1), top = at(tx, ty - 1) !== 'V';
      col = lit(GC.sWall, (fbm(x, y, 14, 93) - 0.5) * 0.05);
      if (top && ly < 3) col = lit(col, -0.1 + ly * 0.03);
      if (!top && ly >= 2 && ly < 6) col = ly === 2 || ly === 5 ? lit(GC.sGreen, -0.2) : GC.sGreen;
      if (below !== 'V' && ly >= 13) col = ly === 13 ? lit(GC.sGrout, 0.1) : lit(GC.sGrout, -0.15);
    } else if (m === 'Y') { // Bibliothek: salbeigrüne Wand mit Stuckleiste oben
      col = lit(GC.libWall, (fbm(x, y, 14, 95) - 0.5) * 0.06);
      if (at(tx, ty - 1) !== 'Y') { if (ly < 2) col = lit(GC.libWall, -0.25); else if (ly < 4) col = ly === 2 ? lit(GC.plaster, 0.05) : GC.plasterD; }
      if (at(tx, ty + 1) !== 'Y' && ly >= 14) col = ly === 14 ? lit(GC.plaster, -0.05) : lit(GC.libWall, -0.2);
    } else if (m === 'Q') { // Holzvertäfelung (Sockel)
      const px = x % 24;
      col = lit(GC.panel, (vnoise(x * 0.4, y * 2, 4, 7) - 0.5) * 0.12);
      if (ly < 2) col = ly === 0 ? lit(GC.panel, 0.25) : lit(GC.panel, -0.3);
      else if (ly >= 14) col = ly === 14 ? lit(GC.panel, -0.15) : lit(GC.panel, -0.4);
      else if (px === 0) col = lit(GC.panel, -0.35);
      else if (px > 2 && px < 22 && ly > 3 && ly < 12) { if (ly === 4 || px === 3) col = lit(col, -0.2); else if (ly === 11 || px === 21) col = lit(col, 0.12); else col = lit(col, 0.05); }
    } else if (m === 'H') { // Parkett im Fischgrätmuster (Chevron)
      const c8 = x >> 3, l8 = x & 7, diag = y + ((c8 & 1) ? 7 - l8 : l8), k = Math.floor(diag / 5);
      col = GC.parquet[Math.floor(hash2(c8, k, 15) * GC.parquet.length)];
      if (l8 === 0) col = lit(col, -0.3);
      else if (diag % 5 === 0) col = lit(col, -0.22);
      else if (diag % 5 === 1) col = lit(col, 0.06);
      else if (vnoise(x * 2, diag, 3, c8) > 0.72) col = lit(col, -0.06);
    } else if (m === 'R') { // Teppich in der Leseecke
      const L0 = at(tx - 1, ty) !== 'R', R0 = at(tx + 1, ty) !== 'R', U0 = at(tx, ty - 1) !== 'R', B0 = at(tx, ty + 1) !== 'R';
      const ex = L0 ? lx : R0 ? 15 - lx : 9, ey = U0 ? ly : B0 ? 15 - ly : 9, e = Math.min(ex, ey);
      if (e < 2 && (L0 || R0) && ex < 2 && (x & 1)) col = GC.rugFringe;
      else if (e < 2 && (L0 || R0) && ex < 2) col = lit(GC.rugFringe, -0.2);
      else if (e < 4) col = GC.rugBorder;
      else if (e === 4) col = GC.rugGold;
      else {
        const d = (Math.abs((x % 12) - 6) + Math.abs((y % 12) - 6));
        col = d === 5 ? GC.rugGold : d < 2 ? GC.rugBlue : GC.rugRed;
        if (hash2(x, y, 77) < 0.08) col = lit(col, -0.08);
      }
    } else if (m === 'M') { // Kino: dunkelrote Wand mit Damastmuster, Goldleiste und Holzsockel
      const wallish = k => k === 'M' || k === '#';
      col = lit(GC.cWall, (fbm(x, y, 12, 97) - 0.5) * 0.08);
      const dx = Math.abs((x % 12) - 6), dy = Math.abs((y % 14) - 7);
      if (dx + dy === 5) col = lit(col, 0.1);
      if (at(tx, ty - 1) !== 'M') { if (ly < 2) col = lit(GC.cWall, -0.35); else if (ly < 4) col = ly === 2 ? lit(GC.cGold, 0.2) : GC.cGold; }
      if (at(tx, ty + 1) !== 'M') { if (ly >= 11) col = ly === 11 ? GC.cGold : ly === 15 ? lit(GC.cWood, -0.3) : lit(GC.cWood, (ly & 1) ? 0.05 : 0); }
      if (!wallish(at(tx - 1, ty)) && lx < 2) col = lx === 0 ? lit(GC.cGold, -0.2) : GC.cGold;
      if (!wallish(at(tx + 1, ty)) && lx > 13) col = lx === 15 ? lit(GC.cGold, -0.3) : GC.cGold;
    } else if (m === 'N') { // Kino-Foyer: roter Teppich mit goldenen Rauten
      const ox = x % 16, oy = y % 16, d = Math.abs(ox - 8) + Math.abs(oy - 8);
      col = d === 6 ? lit(GC.cGold, -0.1) : d < 2 ? GC.cGold : lit(GC.cCarpet, (hash2(x, y, 81) - 0.5) * 0.08 + (d < 6 ? 0.04 : 0));
    } else if (m === 'J') { // Kinosaal: dunkler Teppich mit kleinen Sternen
      const ox = (x + ((y >> 3) & 1) * 4) % 8, oy = y % 8;
      col = lit(GC.cSala, (hash2(x, y, 83) - 0.5) * 0.08);
      if ((ox === 3 && oy === 3) || (ox === 3 && (oy === 2 || oy === 4) && hash2(x >> 3, y >> 3, 5) < 0.5)) col = lit(GC.cGold, -0.25);
      if ((tx === 9 || tx === 10) && (lx === (tx === 9 ? 1 : 14)) && (ly % 8 === 4)) col = KA('#ffe08a'); // Lichter am Mittelgang
    } else if (m === 'E') { // Wohnung: gestrichene Wand (Farbe je Zimmer), Fußleiste unten
      const base = KA(map.wallCol ? map.wallCol(tx, ty) : '#efe2c6'), top = at(tx, ty - 1) !== 'E', bot = at(tx, ty + 1) !== 'E';
      col = lit(base, (fbm(x, y, 14, 99) - 0.5) * 0.06);
      if (top && ly < 3) col = lit(base, -0.3 + ly * 0.09);
      if (bot && ly >= 12) col = ly === 12 ? lit(base, -0.12) : ly === 13 ? KA('#f4efe4') : ly === 15 ? KA('#b9ab92') : KA('#e2d8c4');
    } else if (m === 'O') { // weiße Wandfliesen (Küche, Bad) mit blauer Bordüre
      const top = at(tx, ty - 1) !== 'O', bot = at(tx, ty + 1) !== 'O', ox = x % 8, oy = y % 8;
      col = (ox === 0 || oy === 0) ? KA('#c9cbc6') : lit(KA('#f1f2ee'), (hash2(x >> 3, y >> 3, 61) - 0.5) * 0.05 + (ox === 1 || oy === 1 ? 0.05 : 0));
      if (top && ly < 3) col = lit(KA('#e8e8e2'), -0.3 + ly * 0.09);
      if (!top && !bot && ly >= 6 && ly < 9) col = ly === 7 ? KA('#2f5f98') : KA('#e3b13c');
      if (bot && ly >= 14) col = ly === 14 ? KA('#c9cbc6') : KA('#9a9c98');
    } else if (m === 'G') { // Bad: kleine Mosaikfliesen
      const ox = x % 5, oy = y % 5, k = hash2(x / 5 | 0, y / 5 | 0, 71);
      col = (ox === 0 || oy === 0) ? KA('#b7c2c4') : k < 0.18 ? KA('#7fb0c8') : k < 0.3 ? KA('#a8cfd8') : KA('#e6eeee');
    } else if (m === 'A') { // Bar: Sichtziegel, unten grün-weiße Azulejos mit Holzleiste
      const bot = at(tx, ty + 1) !== 'A', top = at(tx, ty - 1) !== 'A';
      if (bot && ly >= 5) {
        if (ly === 5) col = KA('#5a3020'); else if (ly === 6) col = KA('#7a4a2c'); else if (ly >= 14) col = ly === 14 ? KA('#3e6b4a') : KA('#2a3a2a');
        else { const ox = x % 7, oy = (ly - 7) % 7; col = (ox === 0 || oy === 0) ? KA('#d8d2c0') : (Math.abs(ox - 3.5) + Math.abs(oy - 3.5) < 2.2 ? KA('#3e8a5a') : (ox + oy) % 5 === 0 ? KA('#e8c24a') : KA('#f1ede2')); }
      } else {
        const row = Math.floor(y / 5), off = (row & 1) * 5, bx = Math.floor((x + off) / 10);
        if (y % 5 === 4 || (x + off) % 10 === 9) col = lit(KA('#d4bc98'), (hash2(x, y, 7) - 0.5) * 0.1);
        else { col = lit(KA('#a8563a'), (hash2(bx, row, 13) - 0.5) * 0.24 + (fbm(x, y, 8, 15) - 0.5) * 0.1); if (hash2(x, y, 17) < 0.05) col = lit(col, -0.12); }
        if (top && ly < 3) col = lit(col, -0.35 + ly * 0.1);
      }
    } else if (m === 'C') { // hinter der Theke: Holzrost
      col = (y % 4 === 3) ? KA('#2a1a14') : lit(KA('#6a4428'), (hash2(Math.floor(x / 12), Math.floor(y / 4), 21) - 0.5) * 0.2 + (y % 4 === 0 ? 0.1 : 0));
    } else if (m === 'B') { // Bar: Tonfliesen (Barro)
      const ts = 10, ix = Math.floor((x + (Math.floor(y / ts) & 1) * 5) / ts), iy = Math.floor(y / ts), ox = (x + (iy & 1) * 5) % ts, oy = y % ts;
      if (ox === 0 || oy === 0) col = KA('#8a5a40');
      else { col = lit(KA('#c0704a'), (hash2(ix, iy, 23) - 0.5) * 0.22 + (fbm(x, y, 6, 25) - 0.5) * 0.08); if (ox === 1 || oy === 1) col = lit(col, 0.08); if (hash2(x, y, 27) < 0.04) col = lit(col, -0.15); }
    } else if (m === 'F') { // Tanzfläche: Schachbrett mit Messingrand
      const L0 = at(tx - 1, ty) !== 'F', R0 = at(tx + 1, ty) !== 'F', U0 = at(tx, ty - 1) !== 'F', B0 = at(tx, ty + 1) !== 'F';
      if ((L0 && lx === 0) || (R0 && lx === 15) || (U0 && ly === 0) || (B0 && ly === 15)) col = KA('#d9a840');
      else { const c8 = ((x >> 3) + (y >> 3)) & 1; col = c8 ? lit(KA('#efe4cc'), (hash2(x >> 3, y >> 3, 31) - 0.5) * 0.06) : lit(KA('#2a2230'), (hash2(x >> 3, y >> 3, 33) - 0.5) * 0.1); if ((x & 7) === 1 && (y & 7) === 1) col = lit(col, 0.2); }
    } else if (m === 'D') { // Fußmatte
      col = (lx <= 1 || lx >= 14 || ly <= 1 || ly >= 14) ? GC.matB : (((lx + ly) % 4 === 0) ? lit(GC.mat, 0.15) : GC.mat);
    } else if (m === '#') {
      col = lit(GC.wallDark, (hash2(x, y, 3) - 0.5) * 0.08);
    } else col = GC.slab;
    P.px(x, y, col);
  }
  return P;
}
// Weicher Schatten auf dem Boden (violett getönt)
function groundShadow(P, cx, cy, rx, ry, a = 0.26) {
  const sc = KA('#2c2048');
  for (let y = Math.floor(-ry); y <= ry; y++) for (let x = Math.floor(-rx); x <= rx; x++) {
    const e = (x * x) / (rx * rx + 0.3) + (y * y) / (ry * ry + 0.3); if (e > 1) continue;
    P.px(cx + x, cy + y, sc, a * (e > 0.7 ? 0.6 : 1));
  }
}
function groundRectShadow(P, x, y, w, h, a = 0.22) { const sc = KA('#2c2048'); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P.px(x + i, y + j, sc, a); }
// Baumscheibe mit Gitter
function tilePit(P, x, y) {
  const s = KA('#6a4c36'), ir = KA('#3a383c'), rim = KA('#b9aa90');
  for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) {
    let c = (Math.abs(i) === 8 || Math.abs(j) === 8) ? (i === -8 || j === -8 ? lit(rim, 0.1) : lit(rim, -0.2)) : (hash2(x + i, y + j, 4) < 0.3 ? lit(s, -0.15) : s);
    if (Math.abs(i) < 8 && Math.abs(j) < 8 && Math.abs(i) > 2 && (i + j * 3) % 3 === 0) c = ir;
    P.px(x + i, y + j, c);
  }
}
