'use strict';
// ---------- Grundlagen ----------
const T = 16; // Kachelgröße in Pixeln (Pixelart-Einheit)
const VERSION = '0.5b · Block 5b';
const $ = (s, r = document) => r.querySelector(s);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function hash2(x, y, s = 0) {
  let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = h ^ (h >>> 16);
  return (h >>> 0) / 4294967296;
}
function rng(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function mkCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, w | 0); c.height = Math.max(1, h | 0);
  const g = c.getContext('2d');
  g.imageSmoothingEnabled = false;
  return { c, g };
}
// Farben
function hex2rgb(h) { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
function rgb2hex(r, g, b) { return '#' + [r, g, b].map(v => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join(''); }
function shade(h, f) {
  const [r, g, b] = hex2rgb(h);
  if (f >= 0) return rgb2hex(r + (255 - r) * f, g + (255 - g) * f, b + (255 - b) * f);
  return rgb2hex(r * (1 + f), g * (1 + f), b * (1 + f));
}
function mix(a, b, t) { const A = hex2rgb(a), B = hex2rgb(b); return rgb2hex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t); }

// Pixel-Helfer
function R(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function Px(g, x, y, c) { g.fillStyle = c; g.fillRect(x, y, 1, 1); }
function disc(g, cx, cy, r, c) { // scharfer Kreis ohne Kantenglättung
  g.fillStyle = c;
  for (let y = -r; y <= r; y++) { const w = Math.floor(Math.sqrt(r * r - y * y + r * 0.6)); g.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2 + 1, 1); }
}
function ellipse(g, cx, cy, rx, ry, c) {
  g.fillStyle = c;
  for (let y = -ry; y <= ry; y++) { const w = Math.floor(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); g.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2 + 1, 1); }
}
// Umriss um alle deckenden Pixel (gibt neue, um 1px größere Leinwand zurück)
function outlined(src, col = '#2a1d17') {
  const w = src.width, h = src.height;
  const { c, g } = mkCanvas(w + 2, h + 2);
  const sd = src.getContext('2d').getImageData(0, 0, w, h).data;
  const [r, gg, b] = hex2rgb(col);
  const out = g.createImageData(w + 2, h + 2), od = out.data;
  const op = (x, y) => x >= 0 && y >= 0 && x < w && y < h && sd[(y * w + x) * 4 + 3] > 100;
  for (let y = -1; y <= h; y++) for (let x = -1; x <= w; x++) {
    if (op(x, y)) continue;
    if (op(x - 1, y) || op(x + 1, y) || op(x, y - 1) || op(x, y + 1)) {
      const i = ((y + 1) * (w + 2) + (x + 1)) * 4; od[i] = r; od[i + 1] = gg; od[i + 2] = b; od[i + 3] = 255;
    }
  }
  g.putImageData(out, 0, 0);
  g.drawImage(src, 1, 1);
  return c;
}
function flipX(src) { const { c, g } = mkCanvas(src.width, src.height); g.translate(src.width, 0); g.scale(-1, 1); g.drawImage(src, 0, 0); return c; }

// ---------- Eingabe ----------
const Keys = new Set();
const Input = {
  onAction: null, onEsc: null, onNum: null, onMap: null,
  init() {
    addEventListener('keydown', e => {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
      if (e.repeat && (k === 'e' || k === ' ' || k === 'enter')) return;
      Keys.add(k);
      if (k === 'e' || k === ' ' || k === 'enter') this.onAction && this.onAction();
      if (k === 'escape') this.onEsc && this.onEsc();
      if (k === 'm' && !e.ctrlKey && !e.metaKey && !e.altKey) this.onMap && this.onMap();
      if (/^[1-9]$/.test(k)) this.onNum && this.onNum(+k);
    });
    addEventListener('keyup', e => Keys.delete(e.key.toLowerCase()));
    addEventListener('blur', () => Keys.clear());
  },
  axis() {
    let x = 0, y = 0;
    if (Keys.has('arrowleft') || Keys.has('a')) x -= 1;
    if (Keys.has('arrowright') || Keys.has('d')) x += 1;
    if (Keys.has('arrowup') || Keys.has('w')) y -= 1;
    if (Keys.has('arrowdown') || Keys.has('s')) y += 1;
    return { x, y };
  }
};

// ---------- Speichern ----------
// Lokal (offline) über localStorage; zusätzlich in Claude geöffnet: persönlicher Spielstand in der Claude-Datenbank.
const Store = {
  KEY: 'miBarrio.save.v1',
  ref: null, cloudLast: '', busy: false, pending: null, timer: 0,
  loadLocal() { try { const s = localStorage.getItem(this.KEY); return s ? JSON.parse(s) : null; } catch (e) { return null; } },
  saveLocal(o) { try { localStorage.setItem(this.KEY, JSON.stringify(o)); return true; } catch (e) { return false; } },
  clearLocal() { try { localStorage.removeItem(this.KEY); } catch (e) { } },
  inClaude() { return !!(window.claude && typeof window.claude.use === 'function'); },
  // Liefert den Cloud-Spielstand oder null (wartet höchstens ms Millisekunden)
  async initCloud(ms = 5000) {
    if (!this.inClaude()) return null;
    const work = (async () => {
      const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
      if (!db || !user) return null;
      const id = await user.id();
      if (!id) return null;
      this.ref = db.doc('data/users/' + id + '/save');
      const snap = await this.ref.get();
      if (snap.exists) { const d = snap.data(); this.cloudLast = d.json || ''; return d.json ? JSON.parse(d.json) : null; }
      return null;
    })().catch(() => null);
    const to = new Promise(r => setTimeout(() => r(undefined), ms));
    return Promise.race([work, to]);
  },
  saveCloud(o) {
    if (!this.ref) return;
    this.pending = JSON.stringify(o);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.flushCloud(), 3000);
  },
  async flushCloud() {
    if (!this.ref || this.busy || !this.pending || this.pending === this.cloudLast) return;
    this.busy = true;
    const json = this.pending;
    try { await this.ref.set({ json, ts: Date.now() }); this.cloudLast = json; } catch (e) { }
    this.busy = false;
    if (this.pending !== this.cloudLast) { clearTimeout(this.timer); this.timer = setTimeout(() => this.flushCloud(), 4000); }
  },
  async clearCloud() { if (this.ref) { try { await this.ref.delete(); this.cloudLast = ''; this.pending = null; } catch (e) { } } },
  encode(o) { const b = new TextEncoder().encode(JSON.stringify(o)); let s = ''; b.forEach(x => s += String.fromCharCode(x)); return 'MIBARRIO1:' + btoa(s); },
  decode(str) {
    str = String(str).trim();
    if (str.startsWith('{')) return JSON.parse(str);
    const raw = atob(str.replace(/^MIBARRIO1:/, '').replace(/\s+/g, ''));
    const b = Uint8Array.from(raw, ch => ch.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(b));
  }
};
