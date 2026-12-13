'use strict';
// =====================================================================
// Welt: Karten aufbauen, Kollision, Wegfindung, Darstellung
// =====================================================================
const ArtCache = {};
function cached(key, fn) { return ArtCache[key] || (ArtCache[key] = fn()); }

const World = {
  maps: {},
  get(id) { return this.maps[id] || (this.maps[id] = buildMap(MAP_DEFS[id]())); }
};

function buildMap(def) {
  const M = Object.assign({}, def);
  const W = def.w, H = def.h;
  const { c: ground, g } = paintGround(def);
  M.ground = ground;
  M.solid = new Uint8Array(W * H);
  M.trig = new Map();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if ((def.solidTiles || '').includes(def.tiles[y][x])) M.solid[y * W + x] = 1;
  M.ents = []; M.inter = []; M.npcs = []; M.birds = [];
  const setSolid = (x, y, v = 1) => { if (x >= 0 && y >= 0 && x < W && y < H) M.solid[y * W + x] = v; };
  // Ausgänge (Innenräume)
  for (const ex of def.exits || []) { M.trig.set(ex.ty * W + ex.tx, ex.to); setSolid(ex.tx, ex.ty, 0); }
  // Gebäude
  for (const [type, tx, ty, w, h, seed] of def.buildings || []) {
    const B = BUILDINGS[type];
    const nf = B.frames || 1;
    const frames = [];
    for (let f = 0; f < nf; f++) frames.push(buildingArt(B.kind, w, h, seed || 1, f));
    const doors = B.door || [frames[0]._door != null ? frames[0]._door : Math.floor(w / 2)];
    g.fillStyle = SHADOW; g.fillRect((tx + w) * T, ty * T + 8, 6, h * T - 8);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) setSolid(tx + i, ty + j);
    const e = { kind: 'bld', frames, fps: B.fps || 0, x: (tx + w / 2) * T, y: (ty + h) * T, ax: frames[0].width / 2, ay: frames[0].height, sy: (ty + h - 1) * T + 2 };
    M.ents.push(e);
    // Gebäude selbst antippen → Name
    M.inter.push({ kind: 'prop', es: B.es, de: B.de, x: e.x, y: ty * T + h * 8, rect: [tx * T, ty * T, w * T, (h - 1) * T], reach: 0, tapOnly: true });
    for (const dc of doors) {
      const dx = tx + dc, dy = ty + h - 1;
      if (B.enter) {
        setSolid(dx, dy, 0); M.trig.set(dy * W + dx, B.enter);
        M.inter.push({ kind: 'door', es: B.es, de: B.de, verb: 'Entrar', x: dx * T + 8, y: dy * T + 12, rect: [dx * T, (dy - 1) * T, T, 2 * T], reach: 1.4, goal: { tx: dx, ty: dy, exact: true }, to: B.enter });
      } else {
        M.inter.push({ kind: 'sign', sign: B.sign, es: 'la puerta', de: 'die Tür', verb: 'Mirar', x: dx * T + 8, y: dy * T + 14, rect: [dx * T, (dy - 1) * T, T, 2 * T], reach: 1.4, goal: { tx: dx, ty: dy + 1, exact: true }, face: 2 });
      }
    }
  }
  // Objekte
  for (const [type, tx, ty, v = 0] of def.props || []) {
    const P = PROP_TYPES[type];
    const frames = P.frames ? cached(type, () => Array.from({ length: P.frames }, (_, f) => P.art(f))) : [cached(type + ':' + v, () => P.art(v))];
    const bx = (tx + P.fw / 2) * T, by = (ty + P.fh) * T, lift = P.lift || 0;
    const fr = frames[0];
    const sy = P.wall ? -1000 : P.onCounter ? by - 3.5 : by - 4;
    const e = { kind: 'prop', frames, fps: P.fps || 0, x: bx, y: by - lift, ax: fr.width / 2, ay: fr.height, sy, phase: (tx * 7 + ty * 3) % 5 };
    M.ents.push(e);
    if (P.sh && !P.wall && !P.onCounter) groundShadowEllipse(g, bx + 2, by - 3, P.sh[0], P.sh[1]);
    if (P.solid !== false && !P.wall && !P.onCounter) for (let j = 0; j < P.fh; j++) for (let i = 0; i < P.fw; i++) setSolid(tx + i, ty + j);
    const rect = [bx - fr.width / 2, by - lift - fr.height, fr.width, fr.height];
    if (P.sign) M.inter.push({ kind: 'sign', sign: P.sign, es: P.es, de: P.de, verb: 'Leer', x: bx, y: by - 6, rect, reach: P.wall ? 4.5 : 1.6, tapAnywhere: true });
    else M.inter.push({ kind: 'prop', es: P.es, de: P.de, verb: 'Mirar', x: bx, y: by - 6, rect, reach: P.wall ? 3.5 : 1.5 });
  }
  // Figuren
  for (const id of def.npcs || []) {
    const N = NPCS[id];
    const n = { kind: 'npc', id, frames: cached('npc:' + id, () => makeCharacter(N.look)), dir: N.dir, dir0: N.dir, x: N.tx * T + 8, y: N.ty * T + 12, fr: 0, blinkT: 1 + Math.random() * 3 };
    n.sy = n.y;
    M.ents.push(n); M.npcs.push(n);
    M.inter.push({ kind: 'npc', npc: n, id, es: N.name, verb: 'Hablar', get x() { return n.x; }, get y() { return n.y; }, rect: null, reach: N.reach || 1.7 });
  }
  // Tauben
  for (const [tx, ty] of def.pigeons || []) {
    const b = { kind: 'bird', frames: cached('pigeon', () => [0, 1, 2, 3].map(pigeonArt)), hx: tx * T + 8, hy: ty * T + 10, x: tx * T + 8, y: ty * T + 10, z: 0, mode: 'walk', t: Math.random() * 2, dirX: Math.random() < 0.5 ? -1 : 1, vx: 0, vy: 0, fr: 0 };
    b.sy = b.y; M.ents.push(b); M.birds.push(b);
    M.inter.push({ kind: 'prop', es: 'la paloma', de: 'die Taube', verb: 'Mirar', get x() { return b.x; }, get y() { return b.y; }, get rect() { return b.mode === 'gone' ? null : [b.x - 6, b.y - 10 - b.z, 12, 12]; }, reach: 1.4 });
  }
  return M;
}

// ---------- Kollision ----------
function tileSolid(M, tx, ty) { return tx < 0 || ty < 0 || tx >= M.w || ty >= M.h || M.solid[ty * M.w + tx] === 1; }
function freeAt(M, x, y, self) {
  const pts = [[x - 5, y - 5], [x + 5, y - 5], [x - 5, y - 1], [x + 5, y - 1]];
  for (const [px, py] of pts) if (tileSolid(M, Math.floor(px / T), Math.floor(py / T))) return false;
  for (const n of M.npcs) if (n !== self && Math.abs(n.x - x) < 10 && Math.abs(n.y - y) < 7) return false;
  if (self !== Game.player && Game.player && Game.mapId === M.id && Math.abs(Game.player.x - x) < 10 && Math.abs(Game.player.y - y) < 7) return false;
  return true;
}
function moveEnt(M, e, dx, dy) {
  let moved = false;
  if (dx) {
    if (freeAt(M, e.x + dx, e.y, e)) { e.x += dx; moved = true; }
    else for (let k = 1; k <= 6; k++) { // an Kanten entlanggleiten
      if (freeAt(M, e.x + dx, e.y - k, e) && freeAt(M, e.x, e.y - Math.min(1, k), e)) { e.y -= Math.min(Math.abs(dx), 1); moved = true; break; }
      if (freeAt(M, e.x + dx, e.y + k, e) && freeAt(M, e.x, e.y + Math.min(1, k), e)) { e.y += Math.min(Math.abs(dx), 1); moved = true; break; }
    }
  }
  if (dy) {
    if (freeAt(M, e.x, e.y + dy, e)) { e.y += dy; moved = true; }
    else for (let k = 1; k <= 6; k++) {
      if (freeAt(M, e.x - k, e.y + dy, e) && freeAt(M, e.x - 1, e.y, e)) { e.x -= Math.min(Math.abs(dy), 1); moved = true; break; }
      if (freeAt(M, e.x + k, e.y + dy, e) && freeAt(M, e.x + 1, e.y, e)) { e.x += Math.min(Math.abs(dy), 1); moved = true; break; }
    }
  }
  return moved;
}

// ---------- Wegfindung (Breitensuche auf Kacheln) ----------
function npcTileBlocked(M, tx, ty) {
  for (const n of M.npcs) if (Math.floor(n.x / T) === tx && Math.floor((n.y - 2) / T) === ty) return true;
  return false;
}
function findPath(M, sx, sy, isGoal) {
  const W = M.w, H = M.h, start = sy * W + sx;
  const prev = new Int32Array(W * H).fill(-2);
  prev[start] = -1;
  const q = [start];
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  for (let qi = 0; qi < q.length; qi++) {
    const cur = q[qi], cx = cur % W, cy = (cur / W) | 0;
    if (isGoal(cx, cy)) {
      const path = []; let p = cur;
      while (p !== -1) { path.push([p % W, (p / W) | 0]); p = prev[p]; }
      return path.reverse();
    }
    for (const [dx, dy] of dirs) {
      const nx = cx + dx, ny = cy + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const ni = ny * W + nx;
      if (prev[ni] !== -2 || M.solid[ni] === 1 || npcTileBlocked(M, nx, ny)) continue;
      if (dx && dy && (tileSolid(M, cx + dx, cy) || tileSolid(M, cx, cy + dy))) continue;
      prev[ni] = cur; q.push(ni);
    }
  }
  return null;
}
function nearestFree(M, tx, ty) {
  for (let r = 0; r <= 4; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
    if (!tileSolid(M, tx + dx, ty + dy)) return [tx + dx, ty + dy];
  }
  return null;
}

// ---------- Darstellung ----------
const Render = {
  cv: null, g: null, S: 4, camX: 0, camY: 0, vw: 0, vh: 0, offX: 0, offY: 0, dpr: 1,
  init(cv) { this.cv = cv; this.g = cv.getContext('2d'); this.resize(); },
  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const w = Math.max(1, Math.round(this.cv.clientWidth * dpr)), h = Math.max(1, Math.round(this.cv.clientHeight * dpr));
    if (this.cv.width !== w || this.cv.height !== h) { this.cv.width = w; this.cv.height = h; }
    this.dpr = dpr;
    const short = Math.min(w, h);
    this.S = Math.max(2, Math.floor(short / (T * 10.5)));
    this.vw = w / this.S; this.vh = h / this.S;
  },
  follow(M, x, y, snap, inset = 0) {
    const W = M.w * T, H = M.h * T;
    const vh = Math.max(T * 4, this.vh - inset * this.dpr / this.S);
    let tx = x - this.vw / 2, ty = y - 10 - vh / 2;
    tx = W <= this.vw ? (W - this.vw) / 2 : clamp(tx, 0, W - this.vw);
    ty = H <= vh ? (H - vh) / 2 : clamp(ty, 0, H - vh);
    if (snap) { this.camX = tx; this.camY = ty; }
    else { this.camX += (tx - this.camX) * 0.14; this.camY += (ty - this.camY) * 0.14; }
    if (Math.abs(tx - this.camX) < 0.05) this.camX = tx;
    if (Math.abs(ty - this.camY) < 0.05) this.camY = ty;
  },
  toScreen(wx, wy) { return [(wx - this.camX) * this.S / this.dpr, (wy - this.camY) * this.S / this.dpr]; },
  toWorld(cx, cy) { return [cx * this.dpr / this.S + this.camX, cy * this.dpr / this.S + this.camY]; },
  draw(M, t, extra) {
    const g = this.g, S = this.S, cw = this.cv.width, ch = this.cv.height;
    g.imageSmoothingEnabled = false;
    g.fillStyle = M.outdoor ? '#2f5a2d' : '#3a2a22';
    g.fillRect(0, 0, cw, ch);
    // Boden
    const sx = Math.max(0, Math.floor(this.camX)), sy = Math.max(0, Math.floor(this.camY));
    const ex = Math.min(M.ground.width, Math.ceil(this.camX + this.vw) + 1), ey = Math.min(M.ground.height, Math.ceil(this.camY + this.vh) + 1);
    if (ex > sx && ey > sy) g.drawImage(M.ground, sx, sy, ex - sx, ey - sy, Math.round((sx - this.camX) * S), Math.round((sy - this.camY) * S), (ex - sx) * S, (ey - sy) * S);
    if (extra && extra.marker) {
      const [mx, my] = extra.marker, a = extra.markerA;
      g.globalAlpha = a; g.fillStyle = '#fff3c4';
      const X = Math.round((mx - this.camX) * S), Y = Math.round((my - this.camY) * S);
      for (let i = -2; i <= 2; i++) { g.fillRect(X + i * S, Y + i * S, S, S); g.fillRect(X + i * S, Y - i * S, S, S); }
      g.globalAlpha = 1;
    }
    // Objekte nach Tiefe sortiert
    const list = M.ents.slice();
    if (extra && extra.player) list.push(extra.player);
    list.sort((a, b) => a.sy - b.sy);
    const L = this.camX - 64, Rr = this.camX + this.vw + 64, Tp = this.camY - 32, B = this.camY + this.vh + 96;
    for (const e of list) {
      if (e.x < L - 200 || e.x > Rr + 200 || e.y < Tp || e.y > B + 200) continue;
      let img;
      if (e.kind === 'npc' || e.kind === 'player') {
        img = e.frames[e.dir][e.fr];
        g.drawImage(SHADOW_SPR, Math.round((e.x - 7 - this.camX) * S), Math.round((e.y - 3 - this.camY) * S), 14 * S, 5 * S);
        g.drawImage(img, Math.round((e.x - 9 - this.camX) * S), Math.round((e.y - 25 - this.camY) * S), img.width * S, img.height * S);
        continue;
      }
      if (e.kind === 'bird') {
        if (e.mode === 'gone') continue;
        img = e.frames[e.fr];
        if (e.z < 2) g.drawImage(SHADOW_SPR, Math.round((e.x - 4 - this.camX) * S), Math.round((e.y - 2 - this.camY) * S), 8 * S, 3 * S);
        const fl = e.dirX > 0;
        const X = Math.round((e.x - 4 - this.camX) * S), Y = Math.round((e.y - 7 - e.z - this.camY) * S);
        if (fl) { g.save(); g.translate(X + img.width * S, Y); g.scale(-1, 1); g.drawImage(img, 0, 0, img.width * S, img.height * S); g.restore(); }
        else g.drawImage(img, X, Y, img.width * S, img.height * S);
        continue;
      }
      const f = e.fps ? Math.floor(t * e.fps + (e.phase || 0)) % e.frames.length : 0;
      img = e.frames[f];
      g.drawImage(img, Math.round((e.x - e.ax - this.camX) * S), Math.round((e.y - e.ay - this.camY) * S), img.width * S, img.height * S);
    }
    // Markierungen über Figuren (noch nicht kennengelernt)
    for (const n of M.npcs) {
      if (S_met(n.id)) continue;
      const bob = Math.round(Math.sin(t * 4 + n.x) * 1.2);
      const X = Math.round((n.x - 3 - this.camX) * S), Y = Math.round((n.y - 36 + bob - this.camY) * S);
      g.fillStyle = '#2a1d17'; g.fillRect(X - S, Y - S, 8 * S, 9 * S);
      g.fillStyle = '#ffd34d'; g.fillRect(X, Y, 6 * S, 7 * S);
      g.fillStyle = '#2a1d17'; g.fillRect(X + 2 * S, Y + S, 2 * S, 3 * S); g.fillRect(X + 2 * S, Y + 5 * S, 2 * S, S);
      g.fillStyle = '#2a1d17'; g.fillRect(X + 2 * S, Y + 8 * S, 2 * S, S);
    }
    // Zielhinweis über dem gewählten Objekt
    if (extra && extra.focus) {
      const f = extra.focus, bob = Math.round(Math.sin(t * 6) * 1.5);
      let fy = f.kind === 'npc' ? f.y - 30 : (f.rect ? f.rect[1] - 3 : f.y - 18);
      if (f.kind === 'npc' && !S_met(f.id)) fy -= 12;
      const X = Math.round((f.x - 3 - this.camX) * S), Y = Math.round((fy + bob - this.camY) * S);
      g.fillStyle = '#2a1d17'; g.fillRect(X - S, Y - S, 8 * S, 2 * S); g.fillRect(X, Y + S, 6 * S, S); g.fillRect(X + S, Y + 2 * S, 4 * S, S); g.fillRect(X + 2 * S, Y + 3 * S, 2 * S, S);
      g.fillStyle = '#ffffff'; g.fillRect(X, Y, 6 * S, S); g.fillRect(X + S, Y + S, 4 * S, S); g.fillRect(X + 2 * S, Y + 2 * S, 2 * S, S);
    }
  }
};
function S_met(id) { return !S || !!(S.mem && S.mem[id] && S.mem[id].met); }

// ---------- Tauben ----------
function updateBirds(M, dt, px, py) {
  for (const b of M.birds) {
    b.t -= dt;
    if (b.mode === 'gone') { if (b.t <= 0 && Math.hypot(px - b.hx, py - b.hy) > 80) { b.mode = 'walk'; b.x = b.hx; b.y = b.hy; b.z = 0; b.t = 1; } continue; }
    const dp = Math.hypot(px - b.x, py - b.y);
    if (b.mode !== 'fly' && dp < 26) { b.mode = 'fly'; const a = Math.atan2(b.y - py, b.x - px); b.vx = Math.cos(a) * 70; b.vy = Math.sin(a) * 40 - 10; b.dirX = b.vx > 0 ? 1 : -1; }
    if (b.mode === 'fly') {
      b.x += b.vx * dt; b.y += b.vy * dt; b.z += 45 * dt; b.fr = 2 + (Math.floor(b.t * -12) & 1);
      if (b.z > 90) { b.mode = 'gone'; b.t = 6 + Math.random() * 6; }
    } else if (b.mode === 'walk') {
      if (b.t <= 0) { b.mode = Math.random() < 0.5 ? 'peck' : 'walk'; b.t = 0.6 + Math.random() * 1.6; b.dirX = Math.random() < 0.5 ? -1 : 1; b.vx = b.dirX * (6 + Math.random() * 6); b.vy = (Math.random() - 0.5) * 6; }
      const nx = b.x + b.vx * dt, ny = b.y + b.vy * dt;
      if (Math.hypot(nx - b.hx, ny - b.hy) < 22 && !tileSolid(M, Math.floor(nx / T), Math.floor(ny / T))) { b.x = nx; b.y = ny; } else { b.vx = -b.vx; b.dirX = -b.dirX; }
      b.fr = 0;
    } else if (b.mode === 'peck') {
      b.fr = (Math.floor(b.t * 6) & 1);
      if (b.t <= 0) { b.mode = 'walk'; b.t = 0.5 + Math.random(); }
    }
    b.sy = b.y + (b.mode === 'fly' ? 400 : 0);
  }
}
