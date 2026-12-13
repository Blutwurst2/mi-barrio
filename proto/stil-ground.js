'use strict';
// ---------- Karte der Probeszene (30 × 22 Kacheln) ----------
// s Gehweg · c Kopfstein · p Plaza-Platten · g Wiese · d Erdweg · b Beet
const SCENE = [
  'ssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssss',
  'cccccccccccccccccccccccccccccc',
  'cccccccccccccccccccccccccccccc',
  'cccccccccccccccccccccccccccccc',
  'ssssssssssssssssssssssssssssss',
  'gggggggppppppppppppppppppppggg',
  'ggggggggpppppppppppppppppppggg',
  'ggggggggpppppppppppppppppppbbg',
  'gggggggggppppppppppppppppppbbg',
  'gggggggggppppppppppppppppppbbg',
  'ggggggggggppppppppppppppppgggg',
  'ggggggggggppppppppppppppppgggg',
  'gggggggggggpppppppppppppppgggg'
];
const SOFT = new Set(['g', 'd', 'p']);
const FOUNT = { x: 264, y: 292 };

function groundCols() {
  return {
    cob: ['#9a8f82', '#a59a8b', '#8e8478', '#b2a594', '#968a7a'].map(KA), cobGap: KA('#544a44'),
    slab: KA('#cdbfa6'), slabGap: KA('#988a74'), curbTop: KA('#e2d8c4'), curbFace: KA('#8b7f6d'),
    flag: ['#cfb48c', '#c5a880', '#d6bd96', '#bfa27b', '#cbad86'].map(KA), flagGap: KA('#8d7657'),
    ring: ['#8f8578', '#9b9081', '#857b6f'].map(KA),
    grass: KA('#6f963f'), grassD: KA('#5a7f32'), grassDD: KA('#456628'), grassL: KA('#86a94a'), grassH: KA('#a3bf5c'),
    dirt: KA('#b08658'), dirtD: KA('#946f48'), dirtL: KA('#c49a6b'), pebL: KA('#d6c3a0'), pebD: KA('#7a5f46'),
    soil: KA('#5c4030'), soilD: KA('#46301f'), edge: KA('#b9aa90'), edgeD: KA('#857660'),
    moss: KA('#5d6e34'), mossD: KA('#47572a'), crack: KA('#6f604e'),
    flowers: ['#f1ead8', '#f2c94c', '#c9a0d8'].map(KA)
  };
}

function paintScene() {
  const GC = groundCols(), grit = GRIT();
  const P = painter(PW, PH);
  const at = (tx, ty) => (tx < 0 || ty < 0 || tx >= SW || ty >= SH) ? 'g' : SCENE[ty][tx];
  const mat = (x, y) => {
    const tx = x >> 4, ty = y >> 4, m0 = at(tx, ty);
    if (!SOFT.has(m0)) return m0;
    if (m0 === 'g' || m0 === 'd') { // geschwungener Trampelpfad
      const t = (y - 222) / 132, px = 118 - 80 * t + Math.sin(t * 3.2) * 14 + (fbm(x, y, 8, 5) - 0.5) * 8;
      if (y > 218 && Math.abs(x - px) < 7 + 2 * Math.sin(y * 0.11)) return 'd';
      if (m0 === 'd') return 'g';
    }
    const wx = x + (fbm(x, y, 11, 41) - 0.5) * 12, wy = y + (fbm(x, y, 11, 77) - 0.5) * 12;
    const m1 = at(Math.floor(wx / T), Math.floor(wy / T));
    return SOFT.has(m1) ? m1 : m0;
  };
  // Material pro Pixel vorberechnen (für Kanten)
  const M = new Array(PW * PH);
  for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) M[y * PW + x] = mat(x, y);
  const mAt = (x, y) => (x < 0 || y < 0 || x >= PW || y >= PH) ? 'g' : M[y * PW + x];
  const fdist = (x, y) => Math.hypot((x - FOUNT.x) * 0.92, (y - FOUNT.y) * 1.08);

  for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) {
    const m = M[y * PW + x], tx = x >> 4, ty = y >> 4, lx = x & 15, ly = y & 15;
    let col;
    if (m === 'c') {
      const v = voro(x, y, 7, 5.5, 3, 0.5);
      if (v.edge < 0.16) col = GC.cobGap;
      else {
        col = GC.cob[Math.floor(hash2(v.id, 1, 9) * GC.cob.length)];
        const l = -(v.dx * 0.7 + v.dy * 0.9);
        if (l > 0.28) col = lit(col, 0.16); else if (l < -0.3 || v.edge < 0.3) col = lit(col, -0.13);
        if (hash2(x, y, 5) < 0.05) col = lit(col, -0.06);
        if (grit > 0.5 && v.edge < 0.26 && hash2(x, y, 6) < 0.25) col = GC.moss;
      }
    } else if (m === 's') {
      const streetBelow = at(tx, ty + 1) === 'c', streetAbove = at(tx, ty - 1) === 'c';
      if (streetBelow && ly >= 13) col = ly === 13 ? GC.curbTop : lit(GC.curbFace, ly === 15 ? -0.12 : 0);
      else if (streetAbove && ly <= 2) col = ly === 0 ? lit(GC.curbFace, -0.1) : GC.curbTop;
      else {
        const sx = x & 15, sy = (y + 8) & 15, sid = hash2(x >> 4, (y + 8) >> 4, 7);
        if (sx === 0 || sy === 0) col = GC.slabGap;
        else {
          col = lit(GC.slab, (sid - 0.5) * 0.1);
          if (sy === 1 || sx === 1) col = lit(col, 0.08); else if (sy === 15 || sx === 15) col = lit(col, -0.06);
          const n = fbm(x, y, 7, 19);
          if (n > 0.7 - 0.06 * grit) col = lit(col, -0.04 - 0.05 * grit);
          if (hash2(x, y, 4) < 0.05) col = lit(col, hash2(x, y, 3) < 0.5 ? -0.05 : 0.04);
          if (sid < 0.03 + 0.1 * grit && Math.abs(vnoise(x, y, 9, 88 + (x >> 4)) - 0.5) < 0.022 && fbm(x, y, 5, 3) > 0.45) col = lit(col, -0.22);
        }
      }
    } else if (m === 'p') {
      const fd = fdist(x, y);
      if (fd > 34 && fd < 45) { // Ring aus dunklem Pflaster um den Brunnen
        const a = Math.atan2(y - FOUNT.y, x - FOUNT.x), seg = Math.floor((a + Math.PI) / (Math.PI * 2) * 40), band = fd < 39.5 ? 0 : 1;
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
          const n = fbm(x, y, 9, 23);
          if (n > 0.66) col = lit(col, -0.04 - 0.04 * grit);
          if (hash2(x, y, 21) < 0.035) col = lit(col, hash2(x, y, 22) < 0.5 ? -0.07 : 0.06);
        }
      }
    } else if (m === 'g') {
      const n = fbm(x, y, 18, 5);
      col = n < 0.38 ? GC.grassD : n > 0.64 ? GC.grassL : GC.grass;
      // Grasbüschel auf versetztem Raster
      const cx = Math.floor(x / 5), cy = Math.floor(y / 4), hx = Math.floor(hash2(cx, cy, 31) * 5), hy = Math.floor(hash2(cx, cy, 32) * 4);
      const rx = x - cx * 5 - hx, ry = y - cy * 4 - hy, kind = hash2(cx, cy, 33);
      if (kind < 0.55) {
        if ((ry === 0 && (rx === -1 || rx === 1)) || (ry === 1 && rx === 0)) col = lit(col === GC.grassL ? GC.grass : GC.grassD, -0.12);
        else if (ry === -1 && rx === 0 && kind < 0.3) col = GC.grassH;
      } else if (kind < 0.62 && rx === 0 && ry === 0) col = GC.grassH;
      if (hash2(x, y, 34) > 0.9975 - 0.001 * (1 - grit)) col = GC.flowers[Math.floor(hash2(x, y, 35) * 3)];
      // dunkle Kante zu anderem Untergrund
      const below = mAt(x, y + 1), right = mAt(x + 1, y), left = mAt(x - 1, y), above = mAt(x, y - 1);
      if (below !== 'g' || right !== 'g' || left !== 'g') col = GC.grassDD;
      else if (above !== 'g') col = GC.grassH;
    } else if (m === 'd') {
      const n = fbm(x, y, 10, 9);
      col = n < 0.36 ? GC.dirtD : n > 0.66 ? GC.dirtL : GC.dirt;
      const cx = Math.floor(x / 6), cy = Math.floor(y / 5), hx = Math.floor(hash2(cx, cy, 51) * 5), hy = Math.floor(hash2(cx, cy, 52) * 4);
      const rx = x - cx * 6 - hx, ry = y - cy * 5 - hy;
      if (hash2(cx, cy, 53) < 0.3) { if (ry === 0 && (rx === 0 || rx === 1)) col = GC.pebL; else if (ry === 1 && (rx === 0 || rx === 1)) col = GC.pebD; }
      else if (hash2(x, y, 54) < 0.06) col = GC.dirtD;
      // Gras wächst über den Rand
      if (mAt(x, y - 1) === 'g' && hash2(x, 0, 55) < 0.5) col = GC.grassD;
      else if (mAt(x, y + 1) === 'g' || mAt(x + 1, y) === 'g' || mAt(x - 1, y) === 'g') col = lit(col, -0.12);
    } else if (m === 'b') {
      const inL = at(tx - 1, ty) === 'b', inR = at(tx + 1, ty) === 'b', inU = at(tx, ty - 1) === 'b', inD = at(tx, ty + 1) === 'b';
      if ((!inU && ly < 2) || (!inL && lx < 2)) col = ly === 0 || lx === 0 ? GC.edge : lit(GC.edge, 0.1);
      else if ((!inD && ly > 13) || (!inR && lx > 13)) col = (ly === 15 || lx === 15) ? GC.edgeD : GC.edge;
      else col = hash2(x, y, 61) < 0.22 ? GC.soilD : GC.soil;
    } else col = GC.slab;
    P.px(x, y, col);
  }
  return P;
}
