'use strict';
// =====================================================================
// Spiel: Zustand, Schleife, Bewegung, Interaktion, Speichern, Titel
// =====================================================================
const PWA_BUILD = !!window.__PWA__;
let S = null; // Spielstand
const SPEED = 74; // Pixel pro Sekunde
const START = { tx: 18, ty: 31, dir: 0 }; // vor deiner Haustür

const Game = {
  mapId: null, M: null, player: null, path: null, pending: null, focus: null, hl: null,
  t: 0, last: 0, busy: false, marker: null, markerA: 0, lastTile: -1, dirty: false, saveT: 0, walkT: 0, stuckT: 0,
  ptr: null, joy: null, title: true, titleT: 0, portraits: {}, phase: 'day', phaseT: 0, pendingAct: null,

  newState(name, gender, look) {
    return {
      v: 9, name, gender, look, map: 'town', x: START.tx * T + 8, y: START.ty * T + 12, dir: START.dir, mem: {}, tmp: {}, vocab: [], quest: 'cafe', from: null, acts: {},
      money: START_MONEY, job: { day: 0, n: 0, total: 0, earned: 0, seen: {} }, srs: { sessions: 0, answers: 0, streak: 0, last: -1 }, stats: {},
      cart: [], bag: [], shop: { lists: 0, buys: 0, spent: 0 }, lib: libState(), items: [], home: homeState(), pet: null, vec: vecState(), bar: barState(),
      settings: { tts: true, auto: false, rate: 0.9, voice: '', engine: 'system', deHints: true, deAlways: false, ai: false, tod: 'auto', music: true }, introDone: false, created: Date.now(), ts: Date.now()
    };
  },
  migrate(o) {
    const d = this.newState(o.name || 'Amigo', o.gender || 'm', o.look || PLAYER_LOOKS[0]);
    const defs = d.settings, s = Object.assign(d, o);
    s.settings = Object.assign(defs, o.settings || {});
    s.mem = s.mem || {}; s.vocab = Array.isArray(s.vocab) ? s.vocab : []; s.tmp = {}; s.acts = s.acts || {};
    // Block 2: neue Karte – Position aus älteren Spielständen zurücksetzen
    if (!MAP_DEFS[s.map] || (o.v || 1) < 2) { s.map = 'town'; s.x = START.tx * T + 8; s.y = START.ty * T + 12; s.dir = START.dir; }
    // Block 3: Geld, Nachhilfe, Vokabeltest
    if (typeof s.money !== 'number' || !isFinite(s.money)) s.money = START_MONEY;
    s.job = Object.assign({ day: 0, n: 0, total: 0, earned: 0, seen: {} }, s.job || {});
    s.srs = Object.assign({ sessions: 0, answers: 0, streak: 0, last: -1 }, s.srs || {});
    s.stats = s.stats || {};
    for (const v of s.vocab) { v.box = v.box || 0; v.due = v.due || 0; }
    if ((o.v || 1) < 3 && s.quest === 'libre') s.quest = 'deberes';
    // Block 4: Supermarkt, Einkaufstasche, Rosas Liste
    s.cart = Array.isArray(s.cart) ? s.cart.filter(e => PRODUCTS[e.id]) : [];
    s.bag = Array.isArray(s.bag) ? s.bag.filter(e => PRODUCTS[e.id]) : [];
    s.shop = Object.assign({ lists: 0, buys: 0, spent: 0 }, s.shop || {});
    if ((o.v || 1) < 4 && s.quest === 'libre') s.quest = 'compra';
    // Block 5: Bibliothek (Ausweis, Gelesenes, Stempel, Geschenk)
    s.lib = Object.assign(libState(), s.lib || {});
    s.items = Array.isArray(s.items) ? s.items : [];
    s.myLex = s.myLex && typeof s.myLex === 'object' ? s.myLex : {};
    if ((o.v || 1) < 5 && s.quest === 'libre') s.quest = 'biblio';
    // Block 6: Kino (Kinokarte, gesehene Filme, Stempel)
    s.cine = Object.assign(cineState(), s.cine || {});
    if ((o.v || 1) < 6 && s.quest === 'libre') s.quest = 'cine';
    // Block 7: Wohnung, Möbel, Haustier
    const h0 = homeState(), oh = s.home && typeof s.home === 'object' ? s.home : {};
    s.home = Object.assign(h0, oh);
    for (const k of ['walk', 'fridge', 'food', 'walls', 'off', 'gifts']) s.home[k] = Object.assign(homeState()[k], oh[k] || {});
    s.home.furn = Array.isArray(oh.furn) ? oh.furn.filter(f => FURN[f.id]) : h0.furn;
    s.home.store = Array.isArray(oh.store) ? oh.store.filter(f => FURN[f.id]) : [];
    s.pet = s.pet && s.pet.name && PET_LIST.some(p => p.id === s.pet.id) ? s.pet : null;
    if (s.map === 'piso' && !s.home.keys) { s.map = 'town'; s.x = START.tx * T + 8; s.y = START.ty * T + 12; s.dir = START.dir; }
    if ((o.v || 1) < 7 && s.quest === 'libre') s.quest = 'llaves';
    // Block 8: Nachbarn (Freundschaft, Gefallen, Postkarten)
    s.vec = Vec.migrate(o.vec, s);
    if ((o.v || 1) < 8 && s.quest === 'libre') s.quest = 'saludos';
    // Block 9: Bar, Móvil, Tanz
    s.bar = Bar.migrate(o.bar);
    if ((o.v || 1) < 9 && s.quest === 'libre') s.quest = 'bar';
    s.v = 9;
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
    this.player = { kind: 'player', frames: makeCharacter(S.look), dir: S.dir || 0, x: S.x, y: S.y, fr: 0, sy: S.y, seat: null };
    this.updatePhase(true);
    this.enterMap(S.map, S.x, S.y, S.dir, true);
    UI.updateHud();
    Voice.warm(); // natürliche Stimme im Hintergrund starten, falls geladen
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
    const prev = this.mapId;
    this.mapId = id; this.M = World.get(id);
    if (this.player) { this.player.x = x; this.player.y = y; this.player.dir = dir; this.player.sy = y; this.player.seat = null; }
    this.lastTile = this.tileIndex(x, y);
    this.path = null; this.pending = null; this.hl = null;
    Render.follow(this.M, x, y, true);
    this.updateLocation(true);
    if (S) { Shop.hud(); Home.onEnter(id); Pet.onEnter(id, prev); }
    Vec.onEnter(id, prev);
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
      if (this.goAfter) { const g = this.goAfter; this.goAfter = null; if (to.map === 'town') setTimeout(() => { if (!this.blocked()) this.mapGo(g); }, 260); }
    }, 230);
  },
  questDone(es, de) { UI.toast(es + ' ' + de); UI.updateHud(); this.save(); },
  stopWalking() { this.path = null; this.pending = null; },
  // Von der Stadtkarte aus loslaufen (drinnen erst zum Ausgang)
  mapGo(id) {
    const M = this.M, p = this.player;
    if (!id || !p) return;
    if (this.mapId !== 'town') {
      const P = PLACES.find(x => x.map === this.mapId);
      if (P && P.id === id) { UI.toast('Du bist schon hier.'); return; }
      if (this.mapId === 'super' && Shop.count()) { Shop.blockExit(); return; }
      let best = null;
      for (const ti of M.trig.keys()) { const tx = ti % M.w, ty = Math.floor(ti / M.w), d = Math.hypot(tx * T + 8 - p.x, ty * T + 8 - p.y); if (!best || d < best.d) best = { tx, ty, d }; }
      if (!best) return;
      this.goAfter = id;
      this.walkTo(null, best.tx * T + 8, best.ty * T + 10);
      return;
    }
    if (id[0] === '@') { const it = M.inter.find(i => i.kind === 'npc' && i.id === id.slice(1)); if (it) this.walkTo(it); return; }
    const P = PLACES.find(x => x.id === id); if (!P) return;
    const door = P.bld && M.inter.find(i => i.bld === P.bld);
    if (door) this.walkTo(door); else if (P.go) this.walkTo(null, P.go[0] * T + 8, P.go[1] * T + 8);
  },
  blocked() { return this.title || this.busy || Dlg.active || !$('#panel').hidden || Deco.on; },

  // ---------- Interaktion ----------
  interact(it) {
    if (!it) return;
    if (it.vec) { Vec.interact(it); return; }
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
      if (it.home) { Home.interact(it); return; } // Wohnung, Möbelhaus, Tiere
      if (it.shop || it.lib || it.cine) { // Regal: hingehen, dann Ware bzw. Bücher ansehen (Kino: Leinwand, Sessel, Videothek, Plakate)
        if (!this.inReach(it)) { this.walkTo(it); return; }
        const dx = it.x - p.x, dy = it.y - p.y; p.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 3) : (dy < 0 ? 2 : 0);
        if (it.cine) Cine.prop(it.cine); else if (it.lib) Library.shelf(it.lib); else Shop.shelf(it.shop);
        return;
      }
      if (this.pendingAct) { const k = this.pendingAct; this.pendingAct = null; this.doAct(it, k); return; }
      const [sx, sy] = Render.toScreen(it.x, it.rect ? it.rect[1] : it.y - 16);
      Pop.card(it.es, it.de, sx, sy, it.act, it);
    }
  },
  // ---------- Aktionen auf der Karte ----------
  act(it, key) {
    Pop.hide();
    const p = this.player, beside = !it.side || (Math.floor((p.y - 2) / T) === it.ty && Math.abs(Math.floor(p.x / T) - it.tx) === 1);
    if (this.inReach(it) && beside) { this.doAct(it, key); return; }
    this.pendingAct = key; this.walkTo(it);
  },
  doAct(it, key) {
    const p = this.player, M = this.M, A = ACTS[key];
    if (!A) return;
    if (A.home) { Home.doAct(it, key); return; }
    const face = (x, y) => { const dx = x - p.x, dy = y - p.y; p.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 3) : (dy < 0 ? 2 : 0); };
    if (key === 'sentarse') {
      const by = (it.ty + 1) * T, cx = (it.tx + 1) * T;
      if (M.npcs.some(n => !n.hide && n.seat && Math.abs(n.seat.x - cx) < 4 && Math.abs(n.seat.y - (by - 33)) < 4)) { Say.show('Perdona, está ocupado.', 'Entschuldigung, hier sitzt schon jemand.'); return; }
      p.seat = { x: cx, y: by - 33, stand: [cx, by + 11] }; p.x = cx; p.y = by + 1; p.sy = p.y; p.dir = 0; this.stopWalking(); this.marker = null;
    } else if (key === 'acariciar') {
      face(it.x, it.y); it.ent.awakeT = 3.2;
      for (let i = 0; i < 4; i++) fxAdd(M, 'heart', it.x - 3 + Math.random() * 8, it.y - 10, { vz: 12 + i * 4, vx: (Math.random() - 0.5) * 8, life: 1.4 + i * 0.15, max: 1.6 });
    } else if (key === 'moneda' || key === 'agua') {
      const f = M.fountain || { x: it.x, y: it.y - 20 }; face(f.x, f.y);
      if (key === 'moneda') {
        if (S.money < 10) { Say.show('No tienes monedas.', 'Du hast keine Münzen.'); return; }
        Money.add(-10);
        const tt = 0.7;
        fxAdd(M, 'coin', p.x, p.y - 18, { vx: (f.x - p.x) / tt, vy: (f.y - (p.y - 18)) / tt, vz: 50, g: 140, life: tt, max: tt });
        setTimeout(() => { for (let i = 0; i < 8; i++) fxAdd(M, 'drop', f.x, f.y, { vx: (Math.random() - 0.5) * 30, vy: (Math.random() - 0.5) * 12, vz: 30 + Math.random() * 25, g: 120, life: 0.6, max: 0.6 }); fxAdd(M, 'ring', f.x, f.y, { r: 2, life: 1.2, max: 1.2 }); }, tt * 1000);
      } else fxAdd(M, 'ring', f.x - 6, f.y + 3, { r: 2, life: 1.4, max: 1.4 });
    } else if (key === 'migas') {
      const fx = p.x + [0, -14, 0, 14][p.dir], fy = p.y + [10, 0, -8, 0][p.dir];
      M.feed = { x: fx, y: fy, t: 9 };
      for (let i = 0; i < 10; i++) fxAdd(M, 'crumb', p.x, p.y - 14, { vx: (fx - p.x) * 1.6 + (Math.random() - 0.5) * 30, vy: (fy - p.y) * 1.6 + (Math.random() - 0.5) * 16, vz: 20, g: 90, life: 9, max: 9 });
      for (const b of M.birds) if (b.mode === 'gone') b.t = Math.random() * 1.2;
    } else if (key === 'naranja') {
      face(it.x, it.y - 10);
    } else if (key === 'patada') {
      const b = it.ball, a = Math.atan2(b.y - p.y, b.x - p.x);
      face(b.x, b.y); b.vx = Math.cos(a) * 160; b.vy = Math.sin(a) * 120; b.vz = 70;
    }
    S.acts[key] = (S.acts[key] || 0) + 1;
    Say.show(A.es, A.d, A.note);
    UI.updateHud(); this.dirty = true;
  },
  standUp() {
    const p = this.player; if (!p || !p.seat) return;
    p.x = p.seat.stand[0]; p.y = p.seat.stand[1]; p.sy = p.y; p.seat = null;
  },
  updatePhase(force) {
    const ph = phaseNow(S ? S.settings.tod : 'auto');
    if (ph !== this.phase || force) this.phase = ph;
  },
  inReach(it) {
    const p = this.player;
    if (it.goal && it.goal.exact) return Math.floor(p.x / T) === it.goal.tx && Math.floor((p.y - 2) / T) === it.goal.ty;
    return Math.hypot(it.x - p.x, it.y - (p.y - 4)) / T <= it.reach;
  },
  walkTo(target, wx, wy) {
    const M = this.M, p = this.player;
    this.standUp();
    const sx = Math.floor(p.x / T), sy = Math.floor((p.y - 2) / T);
    let goal;
    let fallback = null;
    if (target) {
      if (target.goal) goal = (x, y) => x === target.goal.tx && y === target.goal.ty;
      else if (target.side) { // kleine Dinge (Katze): seitlich daneben stellen, nicht davor
        goal = (x, y) => y === target.ty && Math.abs(x - target.tx) === 1;
        fallback = (x, y) => Math.hypot(x * T + 8 - target.x, y * T + 11 - 4 - target.y) / T <= target.reach - 0.15;
      }
      else goal = (x, y) => Math.hypot(x * T + 8 - target.x, y * T + 11 - 4 - target.y) / T <= target.reach - 0.15;
      this.marker = null;
    } else {
      let tx = Math.floor(wx / T), ty = Math.floor(wy / T);
      if (tileSolid(M, tx, ty)) { const nf = nearestFree(M, tx, ty); if (!nf) return; [tx, ty] = nf; }
      goal = (x, y) => x === tx && y === ty;
      this.marker = [tx * T + 8, ty * T + 11]; this.markerA = 1;
    }
    let path = findPath(M, sx, sy, goal);
    if (!path && fallback) path = findPath(M, sx, sy, fallback);
    if (!path) { this.pendingAct = null; UI.toast('Dorthin kommst du nicht.'); return; }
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
      if (it.kind === 'npc') { const n = it.npc, top = headTop(n); r = [it.x - 8, top, 16, it.y - top + 1]; }
      if (!r) continue;
      if (wx >= r[0] && wx < r[0] + r[2] && wy >= r[1] && wy < r[1] + r[3]) {
        const prio = (it.kind === 'npc' ? 3000 : it.kind === 'door' ? 2000 : it.kind === 'sign' ? 1000 : 0) + (it.tapOnly ? -5000 : 0) + it.y;
        if (prio > bsy) { bsy = prio; best = it; }
      }
    }
    return best;
  },
  tap(cx, cy) {
    if (Deco.on && !this.title && !Dlg.active && $('#panel').hidden) { Deco.tap(cx, cy); return; }
    if (this.blocked()) return;
    Pop.hide();
    const [wx, wy] = Render.toWorld(cx, cy);
    const it = this.pickAt(wx, wy);
    this.pendingAct = null;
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
    if (this.title || Deco.on) return;
    if (!$('#panel').hidden) { Trainer.enter(); return; }
    if (Dlg.active) { Dlg.next(); return; }
    if (!Pop.el.hidden) { if (Pop.cur && Pop.cur.acts && Pop.cur.it) { this.act(Pop.cur.it, Pop.cur.acts[0]); return; } Pop.hide(); return; }
    if (this.busy) return;
    if (this.focus) {
      const f = this.focus;
      if (f.act && f.kind === 'prop' && f.act.length === 1 && this.inReach(f)) { this.doAct(f, f.act[0]); return; }
      this.interact(f);
    }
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
    this.phaseT -= dt; if (this.phaseT <= 0) { this.phaseT = 5; this.updatePhase(); }
    if (this.M) Render.draw(this.M, this.t, this.title ? null : { player: this.player, focus: this.blocked() ? null : this.focus, marker: this.marker, markerA: this.markerA, hl: this.hl, pets: S ? Pet.here() : null, deco: Deco.on }, this.phase);
    requestAnimationFrame(n => this.loop(n));
  },
  updateTitle(dt) {
    this.titleT += dt;
    const M = this.M, a = this.titleT * 0.05;
    const cx = (M.w * T) / 2 + Math.cos(a) * M.w * T * 0.28, cy = (M.h * T) / 2 + Math.sin(a * 1.3) * M.h * T * 0.22;
    Render.follow(M, cx, cy, false);
    this.animateNPCs(dt);
    updateBirds(M, dt, -999, -999);
    updateFx(M, dt, this.viewRect());
  },
  viewRect() { return [Render.camX, Render.camY, Render.camX + Render.vw, Render.camY + Render.vh]; },
  animateNPCs(dt) {
    for (const e of this.M.ents) if (e.awakeT > 0) e.awakeT -= dt;
    const p = this.player;
    for (const e of this.M.ents) if (e.fade) { // Baumkronen und Hängeschilder durchsichtig, wenn man dahinter/darunter steht
      const behind = p && !this.title && (e.hang ? Math.abs(p.x - e.x) < e.ax + 5 && p.y > e.y - e.ay && p.y - 28 < e.y
        : p.y < e.y - 2 && p.y > e.y - e.ay + 12 && Math.abs(p.x - e.x) < e.ax - 4);
      e.fa += ((behind ? (e.hang ? 0.3 : 0.45) : 1) - e.fa) * Math.min(1, dt * 8);
    }
    for (const n of this.M.npcs) {
      n.blinkT -= dt;
      if (n.blinkT < 0) { n.fr = 3; if (n.blinkT < -0.13) { n.fr = 0; n.blinkT = 2 + Math.random() * 3.5; } }
    }
    Vec.update(dt);
  },
  update(dt) {
    const p = this.player, M = this.M;
    let vx = 0, vy = 0;
    if (!this.blocked()) {
      const ax = Input.axis();
      if (this.joy && this.joy.on) { ax.x = this.joy.vx; ax.y = this.joy.vy; }
      if (ax.x || ax.y) {
        this.stopWalking(); this.marker = null; this.pendingAct = null; this.standUp();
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
    if (moving) { this.walkT += dt * 9; p.fr = WALK[Math.floor(this.walkT) % 4]; }
    else { this.walkT = 0; p.blinkT = (p.blinkT || 3) - dt; p.fr = p.blinkT < 0 ? 3 : 0; if (p.blinkT < -0.13) p.blinkT = 2.5 + Math.random() * 3; }
    p.sy = p.y;
    if (this.marker) { this.markerA -= dt * 1.2; if (this.markerA <= 0 || !this.path) this.marker = this.path ? this.marker : null; }
    // Türen
    const ti = this.tileIndex(p.x, p.y);
    if (ti !== this.lastTile) {
      this.lastTile = ti;
      const to = M.trig.get(ti);
      if (to) { if (this.mapId === 'super' && Shop.count()) Shop.blockExit(); else this.transition(to); }
      this.updateLocation();
    }
    this.animateNPCs(dt);
    Pet.update(dt);
    updateBirds(M, dt, p.x, p.y);
    updateBalls(M, dt);
    updateFx(M, dt, this.viewRect());
    if (this.hl && (this.hl.t -= dt) <= 0) this.hl = null;
    this.focus = this.findFocus();
    this.refreshPrompt();
    let fx = p.x, fy = p.y, inset = 0;
    if (Dlg.active) {
      inset = $('#dlg').offsetHeight + 28;
      if (Dlg.npc) { fx = (p.x + Dlg.npc.x) / 2; fy = (p.y + Dlg.npc.y) / 2; }
    }
    if (Deco.on) { Deco.update(dt); Render.follow(M, Deco.cam.x, Deco.cam.y, false, Deco.inset()); }
    else Render.follow(M, fx, fy, false, inset);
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
      if (Deco.on) { if (P.pan || d > 10) { Deco.pan(e.clientX - (P.lx != null ? P.lx : P.x), e.clientY - (P.ly != null ? P.ly : P.y)); P.pan = true; P.lx = e.clientX; P.ly = e.clientY; } return; }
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
      if (P.pan) return;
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
    const prev = () => { const v = $('#inName').value.trim(); $('#namePrev').textContent = v ? '¡Hola, ' + v + '!' : ''; };
    $('#inName').addEventListener('input', prev); prev();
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
  if (typeof Bar !== 'undefined' && Bar.hookGame) Bar.hookGame();
  Input.init(); UI.init(); Title.init();
  Render.init($('#cv'));
  addEventListener('resize', () => Render.resize());
  Input.onAction = () => Game.action();
  Input.onMap = () => { if (!S || Game.title || Dlg.active || Trainer.active) return; if (!$('#panel').hidden) { if ($('#panel .mapsheet')) UI.closePanel(); return; } MapUI.open(); };
  Input.onEsc = () => { if (!$('#panel').hidden) UI.closePanel(); else if (!Pop.el.hidden) Pop.hide(); else if (Dlg.active) Dlg.end(); else Say.hide(); };
  Input.onNum = k => { if (!$('#panel').hidden) { if (!Reader.num(k)) Trainer.num(k); return; } if (!Pop.el.hidden && Pop.num(k)) return; Dlg.num(k); };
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
