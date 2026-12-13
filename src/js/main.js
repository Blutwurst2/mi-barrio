'use strict';
// =====================================================================
// Spiel: Zustand, Schleife, Bewegung, Interaktion, Speichern, Titel
// =====================================================================
const PWA_BUILD = !!window.__PWA__;
let S = null; // Spielstand
const SPEED = 74; // Pixel pro Sekunde

const Game = {
  mapId: null, M: null, player: null, path: null, pending: null, focus: null,
  t: 0, last: 0, busy: false, marker: null, markerA: 0, lastTile: -1, dirty: false, saveT: 0, walkT: 0, stuckT: 0,
  ptr: null, joy: null, title: true, titleT: 0, portraits: {},

  newState(name, gender, look) {
    return {
      v: 1, name, gender, look, map: 'town', x: 5 * T + 8, y: 28 * T + 12, dir: 0, mem: {}, tmp: {}, vocab: [], quest: 'cafe', from: null,
      settings: { tts: true, auto: false, rate: 0.9, voice: '', deHints: true, deAlways: false, ai: false }, introDone: false, created: Date.now(), ts: Date.now()
    };
  },
  migrate(o) {
    const d = this.newState(o.name || 'Amigo', o.gender || 'm', o.look || PLAYER_LOOKS[0]);
    const defs = d.settings, s = Object.assign(d, o);
    s.settings = Object.assign(defs, o.settings || {});
    s.mem = s.mem || {}; s.vocab = Array.isArray(s.vocab) ? s.vocab : []; s.tmp = {};
    if (!MAP_DEFS[s.map]) { s.map = 'town'; s.x = 5 * T + 8; s.y = 28 * T + 12; }
    return s;
  },
  snapshot() { if (!S) return null; const o = Object.assign({}, S); delete o.tmp; return o; },
  save(now) {
    if (!S || this.title) return;
    if (this.player) { S.x = Math.round(this.player.x); S.y = Math.round(this.player.y); S.dir = this.player.dir; S.map = this.mapId; }
    S.ts = Date.now();
    const o = this.snapshot();
    Store.saveLocal(o); Store.saveCloud(o);
    if (now) Store.flushCloud();
    this.dirty = false;
  },
  portrait(key, look) { return this.portraits[key] || (this.portraits[key] = portraitURL(look)); },

  start(state) {
    S = this.migrate(state);
    this.title = false;
    $('#title').hidden = true; $('#hud').hidden = false;
    this.player = { kind: 'player', frames: makeCharacter(S.look), dir: S.dir || 0, x: S.x, y: S.y, fr: 0, sy: S.y };
    this.enterMap(S.map, S.x, S.y, S.dir, true);
    UI.updateHud();
    if (!S.introDone) { S.introDone = true; setTimeout(() => { Dlg.start('intro', null); UI.toast(UI.touch ? 'Tippe auf den Boden, um zu laufen.' : 'Laufen: WASD oder Pfeiltasten · Sprechen: E'); }, 350); }
    this.save();
  },
  toTitle() {
    Dlg.active && Dlg.end();
    S = null; this.title = true; this.player = null;
    $('#hud').hidden = true; $('#prompt').hidden = true; $('#act').hidden = true;
    this.enterMap('town', 34 * T, 14 * T, 0, true);
    Title.show(null);
  },
  enterMap(id, x, y, dir, snap) {
    this.mapId = id; this.M = World.get(id);
    if (this.player) { this.player.x = x; this.player.y = y; this.player.dir = dir; this.player.sy = y; }
    this.lastTile = this.tileIndex(x, y);
    this.path = null; this.pending = null;
    Render.follow(this.M, x, y, true);
    this.updateLocation(true);
  },
  tileIndex(x, y) { return Math.floor((y - 2) / T) * (this.M ? this.M.w : 1) + Math.floor(x / T); },
  updateLocation(force) {
    if (!this.player || !this.M) return;
    let es = this.M.title;
    const tx = Math.floor(this.player.x / T), ty = Math.floor((this.player.y - 2) / T);
    for (const a of this.M.areas || []) if (tx >= a[0] && tx < a[0] + a[2] && ty >= a[1] && ty < a[1] + a[3]) { es = a[4]; break; }
    UI.setLocation(es);
  },
  transition(to) {
    if (this.busy) return;
    this.busy = true; this.stopWalking();
    $('#fade').classList.add('on');
    setTimeout(() => {
      this.enterMap(to.map, to.tx * T + 8, to.ty * T + 12, to.dir, true);
      this.save();
      $('#fade').classList.remove('on');
      setTimeout(() => { this.busy = false; }, 150);
    }, 230);
  },
  questDone(es, de) { UI.toast(es + ' ' + de); UI.updateHud(); this.save(); },
  stopWalking() { this.path = null; this.pending = null; },
  blocked() { return this.title || this.busy || Dlg.active || !$('#panel').hidden; },

  // ---------- Interaktion ----------
  interact(it) {
    if (!it) return;
    const p = this.player;
    if (it.kind === 'npc') {
      const n = it.npc;
      const dx = p.x - n.x, dy = p.y - n.y;
      n.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 3) : (dy < 0 ? 2 : 0);
      p.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 3 : 1) : (dy < 0 ? 0 : 2);
      Dlg.start(NPCS[it.id].dlg, n);
    } else if (it.kind === 'door') {
      this.walkTo(it);
    } else if (it.kind === 'sign') {
      if (it.face != null) p.dir = it.face;
      Dlg.sign(it.sign);
    } else if (it.kind === 'prop') {
      const [sx, sy] = Render.toScreen(it.x, it.rect ? it.rect[1] : it.y - 16);
      Pop.card(it.es, it.de, sx, sy);
    }
  },
  inReach(it) {
    const p = this.player;
    if (it.goal && it.goal.exact) return Math.floor(p.x / T) === it.goal.tx && Math.floor((p.y - 2) / T) === it.goal.ty;
    return Math.hypot(it.x - p.x, it.y - (p.y - 4)) / T <= it.reach;
  },
  walkTo(target, wx, wy) {
    const M = this.M, p = this.player;
    const sx = Math.floor(p.x / T), sy = Math.floor((p.y - 2) / T);
    let goal;
    if (target) {
      if (target.goal) goal = (x, y) => x === target.goal.tx && y === target.goal.ty;
      else goal = (x, y) => Math.hypot(x * T + 8 - target.x, y * T + 11 - 4 - target.y) / T <= target.reach - 0.15;
      this.marker = null;
    } else {
      let tx = Math.floor(wx / T), ty = Math.floor(wy / T);
      if (tileSolid(M, tx, ty)) { const nf = nearestFree(M, tx, ty); if (!nf) return; [tx, ty] = nf; }
      goal = (x, y) => x === tx && y === ty;
      this.marker = [tx * T + 8, ty * T + 11]; this.markerA = 1;
    }
    const path = findPath(M, sx, sy, goal);
    if (!path) { UI.toast('Dorthin kommst du nicht.'); return; }
    this.path = path.slice(1).map(([x, y]) => [x * T + 8, y * T + 11]);
    if (!target && this.path.length && wx != null) { const lastP = this.path[this.path.length - 1]; const ok = !tileSolid(M, Math.floor(wx / T), Math.floor(wy / T)); if (ok) { lastP[0] = clamp(wx, lastP[0] - 4, lastP[0] + 4); lastP[1] = clamp(wy, lastP[1] - 3, lastP[1] + 3); } }
    this.pending = target && target.kind !== 'door' ? target : null;
    this.stuckT = 0;
    if (!this.path.length && this.pending) { const it = this.pending; this.pending = null; this.interact(it); }
  },
  pickAt(wx, wy) {
    let best = null, bsy = -1e9;
    for (const it of this.M.inter) {
      let r = it.rect;
      if (it.kind === 'npc') r = [it.x - 8, it.y - 27, 16, 29];
      if (!r) continue;
      if (wx >= r[0] && wx < r[0] + r[2] && wy >= r[1] && wy < r[1] + r[3]) {
        const prio = (it.kind === 'npc' ? 3000 : it.kind === 'door' ? 2000 : it.kind === 'sign' ? 1000 : 0) + (it.tapOnly ? -5000 : 0) + it.y;
        if (prio > bsy) { bsy = prio; best = it; }
      }
    }
    return best;
  },
  tap(cx, cy) {
    if (this.blocked()) return;
    Pop.hide();
    const [wx, wy] = Render.toWorld(cx, cy);
    const it = this.pickAt(wx, wy);
    if (it) {
      if (it.kind === 'prop') { this.interact(it); return; }
      if (it.kind === 'sign' && it.tapAnywhere && Math.hypot(it.x - this.player.x, it.y - this.player.y) < 7 * T) { this.interact(it); return; }
      if (this.inReach(it)) { this.interact(it); return; }
      this.walkTo(it);
      return;
    }
    this.walkTo(null, wx, wy);
  },
  findFocus() {
    const p = this.player; let best = null, bs = 1e9;
    const fx = [0, -1, 0, 1][p.dir], fy = [1, 0, -1, 0][p.dir];
    for (const it of this.M.inter) {
      if (it.tapOnly || (it.kind === 'prop' && it.rect === null)) continue;
      const vx = it.x - p.x, vy = it.y - (p.y - 4), d = Math.hypot(vx, vy) / T;
      if (d > it.reach) continue;
      const dot = (vx * fx + vy * fy) / (Math.hypot(vx, vy) || 1);
      if (it.kind === 'prop' && dot < 0.35) continue;
      if (it.kind === 'sign' && it.tapAnywhere && dot < 0.2) continue;
      const sc = d - dot * 0.9 + (it.kind === 'npc' ? -0.6 : it.kind === 'door' ? -0.3 : it.kind === 'prop' ? 0.7 : 0);
      if (sc < bs) { bs = sc; best = it; }
    }
    return best;
  },
  action() {
    if (this.title) return;
    if (!$('#panel').hidden) return;
    if (Dlg.active) { Dlg.next(); return; }
    if (!Pop.el.hidden) { Pop.hide(); return; }
    if (this.busy) return;
    if (this.focus) this.interact(this.focus);
  },
  refreshPrompt(force) {
    const f = this.blocked() ? null : this.focus;
    const pr = $('#prompt'), act = $('#act');
    const key = f ? (f.verb + '|' + (f.es || '')) : '';
    if (!force && key === this._pk && pr.hidden === (UI.touch || !f)) return;
    this._pk = key;
    if (!f) { pr.hidden = true; act.hidden = true; return; }
    const what = f.kind === 'npc' ? NPCS[f.id].name : f.kind === 'door' ? f.es : f.es;
    if (UI.touch) { pr.hidden = true; act.hidden = false; act.textContent = f.verb; }
    else { act.hidden = true; pr.hidden = false; pr.innerHTML = '<kbd>E</kbd><span>' + esc(f.verb) + '</span><span style="color:var(--muted)">· ' + esc(what) + '</span>'; }
  },

  // ---------- Schleife ----------
  loop(now) {
    const dt = Math.min(0.05, (now - (this.last || now)) / 1000);
    this.last = now; this.t += dt;
    if (this.title) this.updateTitle(dt); else if (this.player) this.update(dt);
    if (this.M) Render.draw(this.M, this.t, this.title ? null : { player: this.player, focus: this.blocked() ? null : this.focus, marker: this.marker, markerA: this.markerA });
    requestAnimationFrame(n => this.loop(n));
  },
  updateTitle(dt) {
    this.titleT += dt;
    const M = this.M, a = this.titleT * 0.05;
    const cx = (M.w * T) / 2 + Math.cos(a) * M.w * T * 0.28, cy = (M.h * T) / 2 + Math.sin(a * 1.3) * M.h * T * 0.22;
    Render.follow(M, cx, cy, false);
    this.animateNPCs(dt);
    updateBirds(M, dt, -999, -999);
  },
  animateNPCs(dt) {
    for (const n of this.M.npcs) {
      n.blinkT -= dt;
      if (n.blinkT < 0) { n.fr = 3; if (n.blinkT < -0.13) { n.fr = 0; n.blinkT = 2 + Math.random() * 3.5; } }
    }
  },
  update(dt) {
    const p = this.player, M = this.M;
    let vx = 0, vy = 0;
    if (!this.blocked()) {
      const ax = Input.axis();
      if (this.joy && this.joy.on) { ax.x = this.joy.vx; ax.y = this.joy.vy; }
      if (ax.x || ax.y) {
        this.stopWalking(); this.marker = null;
        const l = Math.hypot(ax.x, ax.y), m = Math.min(1, l);
        vx = ax.x / l * SPEED * m; vy = ax.y / l * SPEED * m;
      } else if (this.path && this.path.length) {
        const [tx, ty] = this.path[0];
        const dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy);
        if (d < 1.6) { this.path.shift(); if (!this.path.length) { this.path = null; const it = this.pending; this.pending = null; if (it) this.interact(it); } }
        else { const s = Math.min(SPEED, d / dt); vx = dx / d * s; vy = dy / d * s; }
      }
    }
    let moving = false;
    if (vx || vy) {
      const ox = p.x, oy = p.y;
      moveEnt(M, p, vx * dt, 0); moveEnt(M, p, 0, vy * dt);
      moving = Math.hypot(p.x - ox, p.y - oy) > 0.05;
      if (Math.abs(vx) > Math.abs(vy) + 0.01) p.dir = vx < 0 ? 1 : 3; else if (vy) p.dir = vy < 0 ? 2 : 0;
      if (this.path && !moving) { this.stuckT += dt; if (this.stuckT > 0.35) { this.stopWalking(); this.marker = null; } } else this.stuckT = 0;
      this.dirty = true;
    }
    if (moving) { this.walkT += dt * 9; p.fr = [1, 0, 2, 0][Math.floor(this.walkT) % 4]; } else { this.walkT = 0; p.fr = 0; }
    p.sy = p.y;
    if (this.marker) { this.markerA -= dt * 1.2; if (this.markerA <= 0 || !this.path) this.marker = this.path ? this.marker : null; }
    // Türen
    const ti = this.tileIndex(p.x, p.y);
    if (ti !== this.lastTile) {
      this.lastTile = ti;
      const to = M.trig.get(ti);
      if (to) { this.transition(to); }
      this.updateLocation();
    }
    this.animateNPCs(dt);
    updateBirds(M, dt, p.x, p.y);
    this.focus = this.findFocus();
    this.refreshPrompt();
    let fx = p.x, fy = p.y, inset = 0;
    if (Dlg.active) {
      inset = $('#dlg').offsetHeight + 28;
      if (Dlg.npc) { fx = (p.x + Dlg.npc.x) / 2; fy = (p.y + Dlg.npc.y) / 2; }
    }
    Render.follow(M, fx, fy, false, inset);
    this.saveT += dt;
    if (this.saveT > 8) { this.saveT = 0; if (this.dirty) this.save(); }
  },

  // ---------- Zeiger (Maus / Touch) ----------
  bindPointer() {
    const cv = $('#cv'), joy = $('#joy'), knob = joy.firstElementChild;
    cv.addEventListener('pointerdown', e => {
      if (this.title) return;
      cv.setPointerCapture && cv.setPointerCapture(e.pointerId);
      this.ptr = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), touch: e.pointerType !== 'mouse' };
      this.joy = null;
    });
    cv.addEventListener('pointermove', e => {
      const P = this.ptr; if (!P || P.id !== e.pointerId) return;
      const dx = e.clientX - P.x, dy = e.clientY - P.y, d = Math.hypot(dx, dy);
      if (P.touch && !this.blocked() && (this.joy || d > 14)) {
        if (!this.joy) { this.joy = { on: true }; joy.hidden = false; joy.style.left = P.x + 'px'; joy.style.top = P.y + 'px'; this.stopWalking(); Pop.hide(); }
        const m = Math.min(1, d / 46), a = Math.atan2(dy, dx);
        this.joy.vx = d > 6 ? Math.cos(a) * m : 0; this.joy.vy = d > 6 ? Math.sin(a) * m : 0;
        knob.style.transform = 'translate(' + Math.cos(a) * m * 34 + 'px,' + Math.sin(a) * m * 34 + 'px)';
      }
    });
    const up = e => {
      const P = this.ptr; if (!P || P.id !== e.pointerId) return;
      this.ptr = null;
      if (this.joy) { this.joy = null; joy.hidden = true; knob.style.transform = ''; return; }
      const r = cv.getBoundingClientRect();
      if (Math.hypot(e.clientX - P.x, e.clientY - P.y) < 14) this.tap(e.clientX - r.left, e.clientY - r.top);
    };
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', e => { this.ptr = null; this.joy = null; joy.hidden = true; });
    $('#act').addEventListener('click', () => this.action());
  }
};

// ---------- Titel & Figurenerstellung ----------
const Title = {
  saved: null, look: 0, gender: 'm',
  init() {
    $('#tver').textContent = 'Version ' + VERSION;
    $('#bCont').onclick = () => { if (this.saved) Game.start(this.saved); };
    $('#bNew').onclick = () => this.make();
    $('#bBack').onclick = () => { $('#tmake').hidden = true; $('#tmain').hidden = false; };
    $('#segG').querySelectorAll('button').forEach(b => b.onclick = () => { this.gender = b.dataset.g; $('#segG').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    $('#looks').innerHTML = PLAYER_LOOKS.map((l, i) => '<button data-l="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="Aussehen ' + (i + 1) + '"><img alt="" src="' + Game.portrait('look' + i, l) + '"></button>').join('');
    $('#looks').querySelectorAll('button').forEach(b => b.onclick = () => { this.look = +b.dataset.l; $('#looks').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    $('#bStart').onclick = () => this.begin();
    $('#inName').addEventListener('keydown', e => { if (e.key === 'Enter') this.begin(); });
  },
  show(saved) {
    $('#title').hidden = false; $('#tmain').hidden = false; $('#tmake').hidden = true;
    this.setSaved(saved);
  },
  setSaved(saved) {
    this.saved = saved;
    const b = $('#bCont');
    b.disabled = !saved;
    b.textContent = saved ? 'Weiterspielen als ' + saved.name : 'Weiterspielen';
    b.hidden = !saved && !this.loading;
  },
  make() { $('#tmain').hidden = true; $('#tmake').hidden = false; setTimeout(() => $('#inName').focus(), 50); },
  begin() {
    const name = $('#inName').value.trim().replace(/\s+/g, ' ').slice(0, 16);
    if (!name) { UI.toast('Bitte gib einen Namen ein.'); $('#inName').focus(); return; }
    Store.clearLocal();
    Game.start(Game.newState(name, this.gender, PLAYER_LOOKS[this.look]));
    Game.save(true);
  }
};

// ---------- Start ----------
function boot(hot) {
  Input.init(); UI.init(); Title.init();
  Render.init($('#cv'));
  addEventListener('resize', () => Render.resize());
  Input.onAction = () => Game.action();
  Input.onEsc = () => { if (!$('#panel').hidden) UI.closePanel(); else if (!Pop.el.hidden) Pop.hide(); else if (Dlg.active) Dlg.end(); };
  Input.onNum = k => Dlg.num(k);
  Game.bindPointer();
  addEventListener('pagehide', () => Game.save(true));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') Game.save(true); });
  if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(() => (S ? { S: Game.snapshot() } : {}));
  Game.mapId = 'town'; Game.M = World.get('town');
  Render.follow(Game.M, 34 * T, 14 * T, true);
  requestAnimationFrame(n => Game.loop(n));
  if (hot && hot.S) { Game.start(hot.S); return; }
  const local = Store.loadLocal();
  Title.loading = Store.inClaude();
  Title.show(local);
  if (Title.loading) {
    const b = $('#bCont'); if (!local) { b.hidden = false; b.disabled = true; b.textContent = 'Spielstand wird geladen …'; }
    Store.initCloud(6000).then(cloud => {
      Title.loading = false;
      let best = local;
      if (cloud && cloud.name && (!local || (cloud.ts || 0) > (local.ts || 0))) best = cloud;
      if (Game.title) Title.setSaved(best);
    });
  }
  if (PWA_BUILD && 'serviceWorker' in navigator && location.protocol === 'https:') { try { navigator.serviceWorker.register('sw.js').catch(() => { }); } catch (e) { } }
}
if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(boot);
else boot((window.claude && window.claude.hot && window.claude.hot.data) || {});
