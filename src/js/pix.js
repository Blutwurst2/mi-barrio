'use strict';
// =====================================================================
// Grafik-Grundlagen (Stil „Cálido"): Farbton, Licht, Rauschen, Pixel-Maler
// =====================================================================
const GRIT = () => 0.35; // Patina-Stärke (Flecken, Moos)

// ---------- Farbe ----------
function rgb2hsl(c) {
  const r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l];
  const d = mx - mn, s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}
function hsl2rgb(h, s, l) {
  h = (((h % 360) + 360) % 360) / 360;
  if (s <= 0) return [l * 255, l * 255, l * 255];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const f = t => { t = ((t % 1) + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255];
}
const hueTo = (h, target, t) => h + ((((target - h) % 360) + 540) % 360 - 180) * t;
const _kc = {};
// Farbe in die warme Spielpalette ziehen (leichter Farbton-Schub Richtung Ocker)
function KA(hex) {
  return _kc[hex] || (_kc[hex] = (() => { const [h, s, l] = rgb2hsl(hex2rgb(hex)); return hsl2rgb(hueTo(h, 30, 0.04), Math.min(1, s * 1.04), l).map(Math.round); })());
}
function K(hex) { const a = KA(hex); return rgb2hex(a[0], a[1], a[2]); }
const WARM = [255, 238, 196], COOL = [40, 30, 62];
// Hue-Shift: heller → Richtung warmes Licht, dunkler → Richtung kühles Violett
function lit(c, f) {
  if (f >= 0) return [c[0] + (WARM[0] - c[0]) * f, c[1] + (WARM[1] - c[1]) * f, c[2] + (WARM[2] - c[2]) * f];
  f = -f; return [c[0] + (COOL[0] - c[0]) * f, c[1] + (COOL[1] - c[1]) * f, c[2] + (COOL[2] - c[2]) * f];
}
const mixC = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const cHex = c => rgb2hex(c[0], c[1], c[2]);

// ---------- Rauschen ----------
function vnoise(x, y, s, seed) {
  const fx = x / s, fy = y / s, ix = Math.floor(fx), iy = Math.floor(fy), tx = fx - ix, ty = fy - iy;
  const u = tx * tx * (3 - 2 * tx), v = ty * ty * (3 - 2 * ty);
  const a = hash2(ix, iy, seed), b = hash2(ix + 1, iy, seed), c = hash2(ix, iy + 1, seed), d = hash2(ix + 1, iy + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm = (x, y, s, seed) => vnoise(x, y, s, seed) * 0.62 + vnoise(x, y, s / 2.1, seed + 7) * 0.26 + vnoise(x, y, s / 4.3, seed + 13) * 0.12;
// Voronoi-Steine: Zellen-ID, Abstand zur Kante, Lage im Stein
function voro(x, y, cw, chh, seed, rowShift = 0.5) {
  const cy0 = Math.floor(y / chh);
  let b1 = 1e9, b2 = 1e9, id = 0, px = 0, py = 0;
  for (let j = -1; j <= 1; j++) {
    const cy = cy0 + j, off = (cy & 1) ? rowShift * cw : 0, cx0 = Math.floor((x - off) / cw);
    for (let i = -1; i <= 1; i++) {
      const cx = cx0 + i;
      const sx = off + (cx + 0.5 + (hash2(cx, cy, seed) - 0.5) * 0.6) * cw, sy = (cy + 0.5 + (hash2(cx, cy, seed + 1) - 0.5) * 0.5) * chh;
      const dx = (x + 0.5 - sx) / cw, dy = (y + 0.5 - sy) / chh, d = dx * dx + dy * dy;
      if (d < b1) { b2 = b1; b1 = d; id = cx * 7919 + cy * 104729; px = dx; py = dy; } else if (d < b2) b2 = d;
    }
  }
  return { id, edge: Math.sqrt(b2) - Math.sqrt(b1), dx: px, dy: py };
}

// ---------- Pixel-Maler (ImageData) ----------
function painter(w, h) {
  const { c, g } = mkCanvas(w, h), img = g.createImageData(Math.max(1, w | 0), Math.max(1, h | 0)), d = img.data;
  const P = {
    c, g, w, h, d,
    px(x, y, col, a = 1) {
      x |= 0; y |= 0; if (x < 0 || y < 0 || x >= w || y >= h || !col) return;
      const i = (y * w + x) * 4;
      if (a >= 1 || d[i + 3] === 0) { d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2]; d[i + 3] = Math.round(255 * Math.min(1, a)); return; }
      d[i] += (col[0] - d[i]) * a; d[i + 1] += (col[1] - d[i + 1]) * a; d[i + 2] += (col[2] - d[i + 2]) * a;
    },
    rect(x, y, rw, rh, col, a) { for (let yy = y; yy < y + rh; yy++) for (let xx = x; xx < x + rw; xx++) P.px(xx, yy, col, a); },
    get(x, y) { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= w || y >= h) return null; const i = (y * w + x) * 4; return d[i + 3] ? [d[i], d[i + 1], d[i + 2]] : null; },
    tone(x, y, f) { const c0 = P.get(x, y); if (c0) P.px(x, y, lit(c0, f)); },
    toneRect(x, y, rw, rh, f) { for (let yy = y; yy < y + rh; yy++) for (let xx = x; xx < x + rw; xx++) P.tone(xx, yy, f); },
    clear(x, y) { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= w || y >= h) return; d[(y * w + x) * 4 + 3] = 0; },
    ell(cx, cy, rx, ry, col, a) { for (let y = Math.floor(-ry); y <= ry; y++) for (let x = Math.floor(-rx); x <= rx; x++) if ((x * x) / (rx * rx + 0.3) + (y * y) / (ry * ry + 0.3) <= 1) P.px(cx + x, cy + y, col, a); },
    done() { g.putImageData(img, 0, 0); return c; }
  };
  return P;
}
// Sprite aus Zeichen-Raster: rows = Strings, pal = { Zeichen: [r,g,b] }
function layerRows(P, rows, pal, x0 = 0, y0 = 0) {
  rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const ch = r[i]; if (ch !== '.' && ch !== ' ' && pal[ch]) P.px(x0 + i, y0 + j, pal[ch]); } });
}
// Selektiver Umriss: dunkle, farbige Kontur, Leinwand +1px rundum
function outlineSel(src, strength = 1) {
  const w = src.width, h = src.height, sd = src.getContext('2d').getImageData(0, 0, w, h).data;
  const P = painter(w + 2, h + 2), base = KA('#2a1a1f');
  const op = (x, y) => x >= 0 && y >= 0 && x < w && y < h && sd[(y * w + x) * 4 + 3] > 110;
  for (let y = -1; y <= h; y++) for (let x = -1; x <= w; x++) {
    if (op(x, y)) continue;
    let r = 0, g = 0, b = 0, n = 0;
    for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) if (op(x + dx, y + dy)) { const i = ((y + dy) * w + x + dx) * 4; r += sd[i]; g += sd[i + 1]; b += sd[i + 2]; n++; }
    if (!n) continue;
    P.px(x + 1, y + 1, mixC(lit([r / n, g / n, b / n], -0.62), base, 0.42 + 0.3 * (1 - strength)));
  }
  const c = P.done(); c.getContext('2d').drawImage(src, 1, 1);
  return c;
}
// Kräftige dunkle Kontur (Tiere)
function outlineChar(src) {
  const w = src.width, h = src.height, sd = src.getContext('2d').getImageData(0, 0, w, h).data;
  const P = painter(w + 2, h + 2), base = KA('#24161b');
  const op = (x, y) => x >= 0 && y >= 0 && x < w && y < h && sd[(y * w + x) * 4 + 3] > 110;
  for (let y = -1; y <= h; y++) for (let x = -1; x <= w; x++) {
    if (op(x, y)) continue;
    let r = 0, g = 0, b = 0, n = 0;
    for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) if (op(x + dx, y + dy)) { const i = ((y + dy) * w + x + dx) * 4; r += sd[i]; g += sd[i + 1]; b += sd[i + 2]; n++; }
    if (n) P.px(x + 1, y + 1, mixC(lit([r / n, g / n, b / n], -0.7), base, 0.62));
  }
  const c = P.done(); c.getContext('2d').drawImage(src, 1, 1);
  return c;
}
// Nachtversion / getönte Kopie eines Sprites (mit Zwischenspeicher)
const _tintCache = new Map();
function tintOf(src, hex, key) {
  let m = _tintCache.get(key); if (!m) _tintCache.set(key, m = new WeakMap());
  let c = m.get(src); if (c) return c;
  const t = mkCanvas(src.width, src.height); c = t.c; const g = t.g;
  g.drawImage(src, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = hex; g.fillRect(0, 0, c.width, c.height);
  g.globalCompositeOperation = 'destination-in'; g.drawImage(src, 0, 0);
  m.set(src, c); return c;
}
