'use strict';
// =====================================================================
// Welt: Karten aufbauen, Kollision, Wegfindung, Darstellung mit Tageszeit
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
  const P = paintGround(def);
  M.solid = new Uint8Array(W * H);
  M.trig = new Map();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if ((def.solidTiles || '').includes(def.tiles[y][x])) M.solid[y * W + x] = 1;
  M.ents = []; M.inter = []; M.npcs = []; M.birds = []; M.balls = []; M.fx = [];
  M.glows = []; M.spills = []; M.chimneys = [];
  const setSolid = (x, y, v = 1) => { if (x >= 0 && y >= 0 && x < W && y < H) M.solid[y * W + x] = v; };
  // Ausgänge (Innenräume)
  for (const ex of def.exits || []) { M.trig.set(ex.ty * W + ex.tx, ex.to); setSolid(ex.tx, ex.ty, 0); }
  // Gebäude
  for (const [type, tx, ty, w, h, seed = 1, opts] of def.buildings || []) {
    const B = BUILDINGS[type];
    const art = cached('b:' + type + ':' + tx + ':' + ty, () => buildingArt(B.kind, w, h, seed, Object.assign({}, B.opts || {}, opts || {})));
    const fr0 = art.frames[0], X0 = tx * T, Y0 = (ty + h) * T - fr0.height;
    groundRectShadow(P, (tx + w) * T, ty * T + 30, 5, h * T - 30, 0.2);
    groundRectShadow(P, tx * T + 2, (ty + h) * T, w * T, 2, 0.16);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) setSolid(tx + i, ty + j);
    const e = { kind: 'bld', frames: art.frames, lights: art.lights, fps: B.fps || 0, loop: art.frames.length, x: (tx + w / 2) * T, y: (ty + h) * T, ax: fr0.width / 2, ay: fr0.height, sy: (ty + h - 1) * T + 2, phase: 0 };
    M.ents.push(e);
    for (const l of art.lamps || []) M.glows.push({ x: X0 + l.x, y: Y0 + l.y, r: l.r, k: 'wall' });
    for (const [sx, sw] of art.spills || []) M.spills.push({ x: X0 + sx, w: sw, y: (ty + h) * T });
    for (const c of art.chimneys || []) M.chimneys.push({ x: X0 + c.x, y: Y0 + c.y });
    // Gebäude selbst antippen → Name
    M.inter.push({ kind: 'prop', es: B.es, de: B.de, x: e.x, y: ty * T + h * 8, rect: [tx * T, ty * T, w * T, (h - 1) * T], reach: 0, tapOnly: true });
    for (const dc of art.door) {
      const dx = tx + dc, dy = ty + h - 1;
      if (B.enter) {
        setSolid(dx, dy, 0); M.trig.set(dy * W + dx, B.enter);
        M.inter.push({ kind: 'door', bld: type, es: B.es, de: B.de, verb: 'Entrar', x: dx * T + 8, y: dy * T + 12, rect: [dx * T, (dy - 1) * T, T, 2 * T], reach: 1.4, goal: { tx: dx, ty: dy, exact: true }, to: B.enter });
      } else {
        M.inter.push({ kind: 'sign', bld: type, sign: B.sign, es: 'la puerta', de: 'die Tür', verb: 'Mirar', x: dx * T + 8, y: dy * T + 14, rect: [dx * T, (dy - 1) * T, T, 2 * T], reach: 1.4, goal: { tx: dx, ty: dy + 1, exact: true }, face: 2 });
      }
    }
  }
  // Objekte
  for (const [type, tx, ty, v = 0] of def.props || []) {
    const PT = PROP_TYPES[type];
    const frames = PT.frames ? cached(type, () => Array.from({ length: PT.frames }, (_, f) => PT.art(f))) : [cached(type + ':' + v, () => PT.art(v))];
    const bx = (tx + PT.fw / 2) * T, by = (ty + PT.fh) * T, lift = PT.lift || 0;
    const fr = frames[0];
    const sy = PT.hang ? 1e6 : PT.wall ? -1000 : PT.flat ? -900 : PT.onCounter ? by - 3.5 : by - 4;
    const e = { kind: 'prop', type, frames, fps: PT.fps || 0, loop: PT.loop || frames.length, x: bx, y: by - lift, ax: fr.width / 2, ay: fr.height, sy, phase: (tx * 7 + ty * 3) % 5, fade: !!(PT.fade || PT.hang), hang: !!PT.hang, fa: 1, light: fr._light || null, v };
    M.ents.push(e);
    if (fr._glow) M.glows.push({ x: bx + fr._glow.dx, y: by + fr._glow.dy, r: fr._glow.r, k: type === 'farola' ? 'lantern' : 'soft', gx: bx, gy: by });
    if (PT.sh && !PT.wall && !PT.onCounter) groundShadow(P, bx + 2, by - 2, PT.sh[0], PT.sh[1], 0.24);
    if (PT.solid !== false && !PT.wall && !PT.onCounter) for (let j = 0; j < PT.fh; j++) for (let i = 0; i < PT.fw; i++) setSolid(tx + i, ty + j);
    const rect = PT.fade ? [bx - 8, by - lift - fr.height, 16, fr.height] : [bx - fr.width / 2, by - lift - fr.height, fr.width, fr.height];
    const val = x => typeof x === 'function' ? x(v) : x; // Texte können von der Variante abhängen (Regale)
    const base = { es: val(PT.es), de: val(PT.de), x: bx, y: by - 6, rect, ent: e, type, tx, ty, fw: PT.fw, fh: PT.fh, v, home: val(PT.home) || null };
    if (PT.sign) M.inter.push(Object.assign(base, { kind: 'sign', sign: val(PT.sign), verb: 'Leer', reach: PT.wall || PT.hang ? 4.5 : 1.6, tapAnywhere: true }));
    else M.inter.push(Object.assign(base, { kind: 'prop', verb: PT.verb || (PT.act ? ACTS[PT.act[0]].verb : 'Mirar'), act: PT.act || null, shop: val(PT.shop) || null, lib: val(PT.lib) || null, cine: val(PT.cine) || null, side: !!PT.side, reach: PT.reach || (PT.wall ? 3.5 : PT.fw >= 4 ? 2.6 : 1.5) }));
    if (type === 'fuente') M.fountainEnt = e;
  }
  // Figuren
  for (const id of def.npcs || []) {
    const N = NPCS[id];
    const n = { kind: 'npc', id, frames: cached('npc:' + id, () => makeCharacter(N.look)), dir: N.dir, dir0: N.dir, x: N.tx * T + 8, y: N.ty * T + 12, fr: 0, blinkT: 1 + Math.random() * 3, sit: !!N.sit, child: !!N.look.child };
    n.sy = n.y + (n.sit ? 0.5 : 0); // Sitzende vor ihrem Stuhl zeichnen
    M.ents.push(n); M.npcs.push(n);
    M.inter.push({ kind: 'npc', npc: n, id, es: N.name, verb: 'Hablar', get x() { return n.x; }, get y() { return n.y; }, rect: null, reach: N.reach || 1.7 });
  }
  // Tauben
  M.birdHome = [];
  for (const [tx, ty] of def.pigeons || []) {
    const b = { kind: 'bird', frames: cached('pigeon', () => [0, 1, 2, 3].map(pigeonArt)), hx: tx * T + 8, hy: ty * T + 10, x: tx * T + 8, y: ty * T + 10, z: 0, mode: 'walk', t: Math.random() * 2, dirX: Math.random() < 0.5 ? -1 : 1, vx: 0, vy: 0, fr: 0 };
    b.sy = b.y; M.ents.push(b); M.birds.push(b);
    M.inter.push({ kind: 'prop', es: 'la paloma', de: 'die Taube', verb: ACTS.migas.verb, act: ['migas'], bird: b, get x() { return b.x; }, get y() { return b.y; }, get rect() { return b.mode === 'gone' || b.z > 4 ? null : [b.x - 7, b.y - 12 - b.z, 14, 14]; }, reach: 1.8 });
  }
  // Bälle
  for (const [tx, ty] of def.balls || []) {
    const b = { kind: 'ball', frames: cached('ball', () => [ballArt()]), x: tx * T + 8, y: ty * T + 10, z: 0, vx: 0, vy: 0, vz: 0, hx: tx * T + 8, hy: ty * T + 10 };
    b.sy = b.y; M.ents.push(b); M.balls.push(b);
    M.inter.push({ kind: 'prop', es: 'el balón', de: 'der Ball', verb: ACTS.patada.verb, act: ['patada'], ball: b, get x() { return b.x; }, get y() { return b.y; }, get rect() { return [b.x - 6, b.y - 10 - b.z, 12, 12]; }, reach: 1.5 });
  }
  M.ground = P.done();
  return M;
}

// ---------- Kollision ----------
function tileSolid(M, tx, ty) { return tx < 0 || ty < 0 || tx >= M.w || ty >= M.h || M.solid[ty * M.w + tx] === 1; }
function freeAt(M, x, y, self) {
  const pts = [[x - 5, y - 5], [x + 5, y - 5], [x - 5, y - 1], [x + 5, y - 1]];
  for (const [px, py] of pts) if (tileSolid(M, Math.floor(px / T), Math.floor(py / T))) return false;
  for (const n of M.npcs) {
    if (n === self || n.hide || n.soft || n.seat) continue;
    if (self && Math.abs(n.x - self.x) < 10 && Math.abs(n.y - self.y) < 7) continue; // schon überlappend: wegbewegen erlaubt
    if (Math.abs(n.x - x) < 10 && Math.abs(n.y - y) < 7) return false;
  }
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
  for (const n of M.npcs) if (!n.hide && !n.soft && !n.seat && Math.floor(n.x / T) === tx && Math.floor((n.y - 2) / T) === ty) return true;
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

// ---------- Tageszeit ----------
// day · dusk (Dämmerung) · night – nach echter Uhrzeit oder fest gewählt
function phaseNow(pref) {
  if (pref && pref !== 'auto') return pref;
  const h = new Date().getHours();
  return (h >= 21 || h < 6) ? 'night' : (h >= 19 || h < 8) ? 'dusk' : 'day';
}
const TINT = { dusk: '#d8b4a6', night: '#4f5486' };
const SHADOW_SPR = (() => { const P = painter(14, 5); P.ell(7, 2, 6, 2, KA('#2c2048'), 0.32); return P.done(); })();
const HEART = (() => { const P = painter(5, 4), r = KA('#e0505a'), l = lit(KA('#e0505a'), 0.4); P.rect(0, 0, 2, 2, r); P.rect(3, 0, 2, 2, r); P.rect(1, 1, 3, 2, r); P.px(2, 3, r); P.px(0, 0, l); return P.done(); })();

// ---------- Darstellung ----------
// Die Welt wird in Spielpixeln in einen kleinen Puffer gezeichnet und dann ganzzahlig vergrößert.
const Render = {
  cv: null, g: null, S: 4, camX: 0, camY: 0, vw: 0, vh: 0, dpr: 1, buf: null, bg: null, bw: 0, bh: 0,
  init(cv) { this.cv = cv; this.g = cv.getContext('2d'); this.resize(); },
  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const w = Math.max(1, Math.round(this.cv.clientWidth * dpr)), h = Math.max(1, Math.round(this.cv.clientHeight * dpr));
    if (this.cv.width !== w || this.cv.height !== h) { this.cv.width = w; this.cv.height = h; }
    this.dpr = dpr;
    const short = Math.min(w, h);
    this.S = Math.max(2, Math.floor(short / (T * 12.5)));
    this.vw = w / this.S; this.vh = h / this.S;
    const bw = Math.ceil(this.vw) + 2, bh = Math.ceil(this.vh) + 2;
    if (!this.buf || this.bw !== bw || this.bh !== bh) { const m = mkCanvas(bw, bh); this.buf = m.c; this.bg = m.g; this.bw = bw; this.bh = bh; }
  },
  follow(M, x, y, snap, inset = 0) {
    const W = M.w * T, H = M.h * T;
    const vh = Math.max(T * 4, this.vh - inset * this.dpr / this.S);
    let tx = x - this.vw / 2, ty = y - 12 - vh / 2;
    tx = W <= this.vw ? (W - this.vw) / 2 : clamp(tx, 0, W - this.vw);
    ty = H <= vh ? (H - vh) / 2 : clamp(ty, 0, H - vh);
    if (snap) { this.camX = tx; this.camY = ty; }
    else { this.camX += (tx - this.camX) * 0.14; this.camY += (ty - this.camY) * 0.14; }
    if (Math.abs(tx - this.camX) < 0.05) this.camX = tx;
    if (Math.abs(ty - this.camY) < 0.05) this.camY = ty;
  },
  toScreen(wx, wy) { return [(wx - this.camX) * this.S / this.dpr, (wy - this.camY) * this.S / this.dpr]; },
  toWorld(cx, cy) { return [cx * this.dpr / this.S + this.camX, cy * this.dpr / this.S + this.camY]; },
  draw(M, t, extra, phase) {
    const b = this.bg, bw = this.bw, bh = this.bh;
    const ox = Math.floor(this.camX), oy = Math.floor(this.camY);
    const ph = M.outdoor ? phase : 'day', tint = TINT[ph] || null;
    const TI = img => tint ? tintOf(img, tint, ph) : img;
    b.globalCompositeOperation = 'source-over'; b.globalAlpha = 1; b.imageSmoothingEnabled = false;
    b.fillStyle = M.outdoor ? (ph === 'night' ? '#1c2032' : '#34502a') : '#20150f';
    b.fillRect(0, 0, bw, bh);
    // Boden
    const gsx = Math.max(0, ox), gsy = Math.max(0, oy), gex = Math.min(M.ground.width, ox + bw), gey = Math.min(M.ground.height, oy + bh);
    if (gex > gsx && gey > gsy) b.drawImage(TI(M.ground), gsx, gsy, gex - gsx, gey - gsy, gsx - ox, gsy - oy, gex - gsx, gey - gsy);
    if (extra && extra.marker) {
      const [mx, my] = extra.marker;
      b.globalAlpha = extra.markerA; b.fillStyle = '#fff3c4';
      const X = Math.round(mx - ox), Y = Math.round(my - oy);
      for (let i = -2; i <= 2; i++) { b.fillRect(X + i, Y + i, 1, 1); b.fillRect(X + i, Y - i, 1, 1); }
      b.globalAlpha = 1;
    }
    // Objekte nach Tiefe sortiert
    const list = M.ents.slice();
    const pl = extra && extra.player;
    if (pl) list.push(pl);
    if (extra && extra.pets) for (const a of extra.pets) list.push(a);
    list.sort((a, c) => a.sy - c.sy);
    const L = ox - 140, Rr = ox + bw + 140, Tp = oy - 20, Bt = oy + bh + 130;
    const lightA = ph === 'night' ? 1 : ph === 'dusk' ? 0.55 : 0;
    for (const e of list) {
      if (e.hide || e.x < L || e.x > Rr || e.y < Tp || e.y - (e.ay || 40) > Bt) continue;
      if (e.kind === 'npc' || e.kind === 'player') { this.person(b, e, ox, oy, TI); continue; }
      if (e.kind === 'pet') { Pet.draw(b, e, ox, oy, TI); continue; }
      if (e.kind === 'bird') {
        if (e.mode === 'gone') continue;
        const img = TI(e.frames[e.fr]);
        if (e.z < 2) b.drawImage(SHADOW_SPR, Math.round(e.x - 4 - ox), Math.round(e.y - 2 - oy), 8, 3);
        const X = Math.round(e.x - 5 - ox), Y = Math.round(e.y - 9 - e.z - oy);
        if (e.dirX > 0) { b.save(); b.translate(X + img.width, Y); b.scale(-1, 1); b.drawImage(img, 0, 0); b.restore(); }
        else b.drawImage(img, X, Y);
        continue;
      }
      if (e.kind === 'ball') {
        b.drawImage(SHADOW_SPR, Math.round(e.x - 4 - ox), Math.round(e.y - 2 - oy), 8, 3);
        b.drawImage(TI(e.frames[0]), Math.round(e.x - 5 - ox), Math.round(e.y - 9 - e.z - oy));
        continue;
      }
      let f = 0;
      if (e.fps) f = Math.floor(t * e.fps + (e.phase || 0)) % e.loop;
      if (e.awakeT > 0) f = 2;
      const img = e.frames[f], X = Math.round(e.x - e.ax - ox), Y = Math.round(e.y - e.ay - oy);
      if (e.fade && e.fa < 0.99) b.globalAlpha = e.fa;
      b.drawImage(TI(img), X, Y);
      if (lightA) {
        const li = e.lights ? e.lights[f] : e.light;
        if (li) { b.globalAlpha = lightA * (e.fade ? e.fa : 1); b.drawImage(li, X, Y); }
      }
      b.globalAlpha = 1;
    }
    // Verdeckt ein Regal o. Ä. die Spielfigur, zeichnen wir sie halb durchsichtig darüber
    if (pl && !pl.seat) {
      const px = pl.x - 6, py = pl.y - 30;
      for (let i = list.indexOf(pl) + 1; i < list.length; i++) {
        const e = list[i];
        if ((e.kind !== 'prop' && e.kind !== 'bld') || e.fade) continue;
        const w = e.frames[0].width, h = e.frames[0].height, X = e.x - e.ax, Y = e.y - e.ay;
        if (px < X + w && px + 12 > X && py < Y + h && py + 26 > Y) { b.globalAlpha = 0.42; this.person(b, pl, ox, oy, TI, true); b.globalAlpha = 1; break; }
      }
    }
    this.particles(b, M, ox, oy, t);
    this.lighting(b, M, ph, t, ox, oy);
    if (extra && extra.deco) Deco.draw(b, ox, oy);
    // Markierungen über Figuren (noch nicht kennengelernt)
    for (const n of M.npcs) {
      if (n.hide || NPCS[n.id].extra || (S_met(n.id) && !n.ask)) continue;
      const bob = Math.round(Math.sin(t * 4 + n.x) * 1.2);
      const X = Math.round(n.x - 3 - ox), Y = Math.round(headTop(n) - 13 + bob - oy);
      if (S_met(n.id)) { // blaues „?": braucht Hilfe
        b.fillStyle = '#2a1d17'; b.fillRect(X - 1, Y - 1, 8, 9);
        b.fillStyle = '#7cc4ff'; b.fillRect(X, Y, 6, 7);
        b.fillStyle = '#2a1d17'; b.fillRect(X + 1, Y + 1, 4, 1); b.fillRect(X + 4, Y + 2, 1, 1); b.fillRect(X + 2, Y + 3, 2, 1); b.fillRect(X + 2, Y + 5, 2, 1);
        continue;
      }
      b.fillStyle = '#2a1d17'; b.fillRect(X - 1, Y - 1, 8, 9);
      b.fillStyle = '#ffd34d'; b.fillRect(X, Y, 6, 7);
      b.fillStyle = '#2a1d17'; b.fillRect(X + 2, Y + 1, 2, 3); b.fillRect(X + 2, Y + 5, 2, 1); b.fillRect(X + 2, Y + 8, 2, 1);
    }
    // Hinweis nach einer Wegbeschreibung (gelber, hüpfender Pfeil)
    if (extra && extra.hl) {
      const h = extra.hl, bob = Math.round(Math.abs(Math.sin(t * 5)) * -4);
      const X = Math.round(h.x - 4 - ox), Y = Math.round(h.y - 9 + bob - oy);
      const arrow = (dx, dy, c) => { b.fillStyle = c; b.fillRect(X + 2 + dx, Y + dy, 4, 4); b.fillRect(X + dx, Y + 4 + dy, 8, 1); b.fillRect(X + 1 + dx, Y + 5 + dy, 6, 1); b.fillRect(X + 2 + dx, Y + 6 + dy, 4, 1); b.fillRect(X + 3 + dx, Y + 7 + dy, 2, 1); };
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) arrow(dx, dy, '#2a1d17');
      arrow(0, 0, '#ffd34d');
    }
    // Zielhinweis über dem gewählten Objekt
    if (extra && extra.focus) {
      const fo = extra.focus, bob = Math.round(Math.sin(t * 6) * 1.5);
      let fy = fo.kind === 'npc' ? headTop(fo.npc) - 6 : (fo.rect ? fo.rect[1] - 4 : fo.y - 18);
      if (fo.kind === 'npc' && !S_met(fo.id) && !NPCS[fo.id].extra) fy -= 12;
      const X = Math.round(fo.x - 3 - ox), Y = Math.round(fy + bob - oy);
      b.fillStyle = '#2a1d17'; b.fillRect(X - 1, Y - 1, 8, 2); b.fillRect(X, Y + 1, 6, 1); b.fillRect(X + 1, Y + 2, 4, 1); b.fillRect(X + 2, Y + 3, 2, 1);
      b.fillStyle = '#ffffff'; b.fillRect(X, Y, 6, 1); b.fillRect(X + 1, Y + 1, 4, 1); b.fillRect(X + 2, Y + 2, 2, 1);
    }
    // vergrößert auf den Bildschirm (Kamera mit Bruchteil-Versatz)
    const g = this.g, S = this.S;
    g.imageSmoothingEnabled = false;
    g.drawImage(this.buf, 0, 0, bw, bh, Math.round(-(this.camX - ox) * S), Math.round(-(this.camY - oy) * S), bw * S, bh * S);
  },
  person(b, e, ox, oy, TI, ghost) {
    if (e.seat) { // auf der Bank
      const img = TI(e.frames.sit[e.fr === 3 ? 1 : 0]);
      b.drawImage(img, Math.round(e.seat.x - 9 - ox), Math.round(e.seat.y - oy));
      return;
    }
    if (e.sit) {
      b.drawImage(TI(e.frames.sit[e.fr === 3 ? 1 : 0]), Math.round(e.x - 9 - ox), Math.round(e.y - 24 - oy)); // Tisch davor verdeckt den Schoß
      return;
    }
    if (!ghost) b.drawImage(SHADOW_SPR, Math.round(e.x - 7 - ox), Math.round(e.y - 3 - oy));
    const img = TI(e.frames[e.dir][e.fr]);
    b.drawImage(img, Math.round(e.x - 9 - ox), Math.round(e.y - 33 - oy));
  },
  particles(b, M, ox, oy, t) {
    for (const p of M.fx) {
      const X = Math.round(p.x - ox), Y = Math.round(p.y - p.z - oy), a = Math.max(0, Math.min(1, p.life / p.max * 2));
      b.globalAlpha = a;
      if (p.k === 'heart') b.drawImage(HEART, X - 2, Y - 2);
      else if (p.k === 'smoke') { b.globalAlpha = a * 0.4; b.fillStyle = Game.phase === 'night' ? '#5a5a70' : '#ebe6dc'; const r = 1 + Math.round((1 - p.life / p.max) * 2); b.fillRect(X, Y, r, r); }
      else if (p.k === 'drop') { b.fillStyle = '#cfeef2'; b.fillRect(X, Y, 1, 1); }
      else if (p.k === 'coin') { b.fillStyle = '#e8c04a'; b.fillRect(X, Y, 2, 1); b.fillStyle = '#fff0a0'; b.fillRect(X, Y, 1, 1); }
      else if (p.k === 'crumb') { b.fillStyle = '#d9b47a'; b.fillRect(X, Y, 1, 1); }
      else if (p.k === 'ring') { b.strokeStyle = 'rgba(220,245,248,' + a * 0.8 + ')'; b.lineWidth = 1; b.beginPath(); b.ellipse(X + 0.5, Y + 0.5, p.r, p.r * 0.45, 0, 0, Math.PI * 2); b.stroke(); }
    }
    b.globalAlpha = 1;
  },
  lighting(b, M, ph, t, ox, oy) {
    const bw = this.bw, bh = this.bh;
    if (M.homeLight) { Home.lighting(b, M, ox, oy, bw, bh); return; }
    if (!M.outdoor) { b.globalCompositeOperation = 'soft-light'; b.fillStyle = 'rgba(255,200,130,0.22)'; b.fillRect(0, 0, bw, bh); b.globalCompositeOperation = 'source-over'; return; }
    if (ph === 'day') { b.globalCompositeOperation = 'soft-light'; b.fillStyle = 'rgba(255,220,160,0.18)'; b.fillRect(0, 0, bw, bh); b.globalCompositeOperation = 'source-over'; return; }
    if (ph === 'dusk') { b.globalCompositeOperation = 'soft-light'; b.fillStyle = 'rgba(255,150,80,0.32)'; b.fillRect(0, 0, bw, bh); }
    const k = ph === 'night' ? 1 : 0.5, fl = 0.92 + Math.sin(t * 7.7) * 0.04 + Math.sin(t * 21) * 0.03;
    b.globalCompositeOperation = 'lighter';
    const vis = (x, y, r) => x + r > ox && x - r < ox + bw && y + r > oy && y - r < oy + bh;
    for (const s of M.glows) {
      if (!vis(s.x, s.y, 60)) continue;
      const x = s.x - ox, y = s.y - oy;
      if (s.k === 'lantern') {
        const gx = s.gx - ox, gy = s.gy - oy - 3;
        const gp = b.createRadialGradient(gx, gy, 2, gx, gy, 46); gp.addColorStop(0, 'rgba(255,170,80,' + 0.32 * fl * k + ')'); gp.addColorStop(1, 'rgba(255,170,80,0)');
        b.fillStyle = gp; b.fillRect(gx - 48, gy - 48, 96, 96);
      }
      const gr = b.createRadialGradient(x, y, 1, x, y, s.r); gr.addColorStop(0, 'rgba(255,200,120,' + 0.42 * fl * k + ')'); gr.addColorStop(1, 'rgba(255,180,90,0)');
      b.fillStyle = gr; b.fillRect(x - s.r, y - s.r, s.r * 2, s.r * 2);
    }
    for (const s of M.spills) { // Lichtschein aus Fenstern/Türen: weiche Halbellipse auf dem Gehweg
      if (!vis(s.x + s.w / 2, s.y, s.w)) continue;
      const cx = s.x - ox + s.w / 2, y = s.y - oy - 2, ry = 24, rx = s.w / 2 + 10;
      b.save(); b.translate(cx, y); b.scale(rx / ry, 1);
      const gr = b.createRadialGradient(0, 0, 0, 0, 0, ry);
      gr.addColorStop(0, 'rgba(255,190,100,' + 0.34 * k + ')'); gr.addColorStop(0.55, 'rgba(255,190,100,' + 0.16 * k + ')'); gr.addColorStop(1, 'rgba(255,190,100,0)');
      b.fillStyle = gr; b.fillRect(-ry, 0, ry * 2, ry); b.restore();
    }
    b.globalCompositeOperation = 'source-over';
  }
};
function headTop(n) { return n.seat ? n.seat.y : n.sit ? n.y - 24 : n.y - 33 + (n.child ? 6 : 0); }
function S_met(id) { return !S || !!(S.mem && S.mem[id] && S.mem[id].met); }

// ---------- Tauben ----------
function updateBirds(M, dt, px, py) {
  const feed = M.feed && M.feed.t > 0 ? M.feed : null;
  if (M.feed) M.feed.t -= dt;
  M.birds.forEach((b, i) => {
    b.t -= dt;
    if (b.mode === 'gone') { if (b.t <= 0 && (feed || Math.hypot(px - b.hx, py - b.hy) > 80)) { b.mode = 'land'; b.x = b.hx + (Math.random() - 0.5) * 30; b.y = b.hy; b.z = 60; b.t = 1; } else return; }
    if (b.mode === 'land') { b.z -= 50 * dt; b.fr = 2 + (Math.floor(b.t * 12) & 1); if (b.z <= 0) { b.z = 0; b.mode = 'walk'; b.t = 0.3; } b.sy = b.y + 400; return; }
    const dp = Math.hypot(px - b.x, py - b.y);
    if (!feed && b.mode !== 'fly' && dp < 24) { b.mode = 'fly'; const a = Math.atan2(b.y - py, b.x - px); b.vx = Math.cos(a) * 70; b.vy = Math.sin(a) * 40 - 10; b.dirX = b.vx > 0 ? 1 : -1; }
    if (b.mode === 'fly') {
      b.x += b.vx * dt; b.y += b.vy * dt; b.z += 45 * dt; b.fr = 2 + (Math.floor(b.t * -12) & 1);
      if (b.z > 90) { b.mode = 'gone'; b.t = 6 + Math.random() * 6; }
    } else if (feed) {
      // zum Futter laufen und picken
      const a = i * 2.4, tx = feed.x + Math.cos(a) * (10 + (i % 3) * 5), ty = feed.y + Math.sin(a) * 6;
      const dx = tx - b.x, dy = ty - b.y, d = Math.hypot(dx, dy);
      if (d > 2) { const sp = Math.min(34, d / dt); b.x += dx / d * sp * dt; b.y += dy / d * sp * dt; b.dirX = dx > 0 ? 1 : -1; b.fr = 0; }
      else b.fr = (Math.floor((b.t + i) * 5) & 1);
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
  });
}

// ---------- Ball ----------
function updateBalls(M, dt) {
  for (const b of M.balls) {
    if (!b.vx && !b.vy && !b.z && !b.vz) continue;
    const nx = b.x + b.vx * dt, ny = b.y + b.vy * dt;
    if (tileSolid(M, Math.floor(nx / T), Math.floor((b.y - 2) / T))) b.vx = -b.vx * 0.6; else b.x = nx;
    if (tileSolid(M, Math.floor(b.x / T), Math.floor((ny - 2) / T))) b.vy = -b.vy * 0.6; else b.y = ny;
    b.vz -= 260 * dt; b.z += b.vz * dt;
    if (b.z <= 0) { b.z = 0; b.vz = Math.abs(b.vz) > 30 ? -b.vz * 0.45 : 0; }
    const fr = b.z > 0 ? 0.995 : 0.94;
    b.vx *= Math.pow(fr, dt * 60); b.vy *= Math.pow(fr, dt * 60);
    if (Math.hypot(b.vx, b.vy) < 3 && !b.z) { b.vx = 0; b.vy = 0; }
    b.sy = b.y;
  }
}

// ---------- Effekte ----------
function fxAdd(M, k, x, y, o = {}) { M.fx.push(Object.assign({ k, x, y, z: 0, vx: 0, vy: 0, vz: 0, life: 1, max: 1 }, o)); }
function updateFx(M, dt, view) {
  // Rauch aus den Kaminen (nur sichtbare)
  if (M.outdoor && view) for (const c of M.chimneys) if (c.x > view[0] - 20 && c.x < view[2] + 20 && c.y > view[1] - 30 && c.y < view[3] + 60 && Math.random() < dt * 5) fxAdd(M, 'smoke', c.x + Math.random() * 2, c.y, { vx: 3 + Math.random() * 3, vy: -6 - Math.random() * 3, life: 3, max: 3 });
  for (const p of M.fx) {
    p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.vz || p.z) { p.vz -= (p.g || 0) * dt; p.z += p.vz * dt; if (p.z < 0 && p.g) { p.z = 0; p.vz = 0; p.vx = 0; p.vy = 0; } }
    if (p.k === 'ring') p.r += dt * 10;
  }
  if (M.fx.length) M.fx = M.fx.filter(p => p.life > 0);
}
