'use strict';
// =====================================================================
// Block 7: Haustier – „Patitas" mit Inés, Adoption, Pflege, Kommandos,
// Mitlaufen (Hund), Versteckspiel „¿Dónde está …?" und Chispa (Remedios)
// =====================================================================
const PET_LIST = [
  { id: 'luna', kind: 'gato', pal: 'gris', g: 'f', name: 'Luna', calm: true,
    es: ['Luna es una gata gris de dos años.', 'Es tranquila y muy cariñosa.', 'Le encanta dormir al sol.'],
    de: ['Luna ist eine graue Katze, zwei Jahre alt.', 'Sie ist ruhig und sehr verschmust.', 'Sie liebt es, in der Sonne zu schlafen.'] },
  { id: 'simba', kind: 'gato', pal: 'naranja', g: 'm', name: 'Simba', calm: false,
    es: ['Simba es un gato naranja de un año.', 'Es muy juguetón y un poco travieso.', 'Le gusta subirse a los muebles.'],
    de: ['Simba ist ein orangefarbener Kater, ein Jahr alt.', 'Er ist sehr verspielt und ein bisschen frech.', 'Er klettert gern auf die Möbel.'] },
  { id: 'toby', kind: 'perro', pal: 'marron', g: 'm', name: 'Toby', calm: false,
    es: ['Toby es un perro marrón y pequeño de tres años.', 'Es simpático y muy obediente.', 'Le encanta pasear y jugar con la pelota.'],
    de: ['Toby ist ein kleiner brauner Hund, drei Jahre alt.', 'Er ist freundlich und sehr gehorsam.', 'Er liebt Spaziergänge und Ballspielen.'] },
  { id: 'nala', kind: 'perro', pal: 'negro', big: true, g: 'f', name: 'Nala', calm: true,
    es: ['Nala es una perra negra y grande de cinco años.', 'Es tranquila y muy fiel.', 'Necesita pasear mucho todos los días.'],
    de: ['Nala ist eine große schwarze Hündin, fünf Jahre alt.', 'Sie ist ruhig und sehr treu.', 'Sie braucht jeden Tag viel Auslauf.'] }
];
// [Schlüssel, spanisch (männlich), deutsch, ab wie vielen gelungenen Kommandos verfügbar]
const PET_CMDS = [['ven', '¡Ven!', 'Komm!', 0], ['sientate', '¡Siéntate!', 'Sitz!', 0], ['tumbate', '¡Túmbate!', 'Platz! (Leg dich hin!)', 3], ['pata', '¡Dame la pata!', 'Gib Pfötchen!', 6], ['quieto', '¡Quieto!', 'Bleib! (Stillhalten)', 9]];
const PET_NAMES = [['Canela', 'Zimt'], ['Copito', 'Flöckchen'], ['Bigotes', 'Schnurrhaare'], ['Rayo', 'Blitz'], ['Churro', 'Churro (Spritzgebäck)'], ['Trufa', 'Trüffel']];
const PREP_ES = { debajo: ['debajo de', 'unter'], detras: ['detrás de', 'hinter'], encima: ['encima de', 'auf'], lado: ['al lado de', 'neben'] };
const WALK_PLACES = ['plaza', 'parque', 'jardin', 'sur'];
const aES = es => es.startsWith('el ') ? 'al ' + es.slice(3) : 'a ' + es;
const deES = es => es.startsWith('el ') ? 'del ' + es.slice(3) : 'de ' + es;
const prepPhrase = (k, f) => { const n = fName(f.id, f.c); return n.startsWith('el ') ? PREP_ES[k][0].replace(/ de$/, ' del') + n.slice(2) : PREP_ES[k][0] + ' ' + n; };
const furnDat = f => { const D = FURN[f.id], s = D.de.replace(/ \(.*\)$/, ''); return s.replace(/^der /, D.g.endsWith('p') ? 'den ' : 'dem ').replace(/^das /, 'dem ').replace(/^die /, D.g.endsWith('p') ? 'den ' : 'der '); };

Object.assign(ACTS, {
  acariciarM: { home: true, verb: 'Acariciar', de: 'Streicheln' },
  jugar: { home: true, verb: 'Jugar', de: 'Spielen' },
  ordenes: { home: true, verb: 'Dar órdenes', de: 'Kommandos üben' },
  escondite: { home: true, verb: 'Jugar al escondite', de: 'Verstecken spielen' },
  pienso: { home: true, verb: 'Poner comida', de: 'Futter in den Napf' },
  aguaM: { home: true, verb: 'Poner agua', de: 'Wasser in den Napf' },
  quedate: { home: true, get verb() { return '¡Quédate en casa!'; }, de: 'Bleib zu Hause! (kommt nicht mit nach draußen)' },
  vamos: { home: true, verb: '¡Vamos de paseo!', de: 'Komm mit! (läuft draußen mit dir)' }
});
for (const [k, , de] of PET_CMDS) ACTS['o_' + k] = { home: true, get verb() { return Pet.cmdES(k); }, de };
for (const k in PREP_ES) ACTS['hd_' + k] = { home: true, get verb() { return Pet.gf ? '¿Está ' + prepPhrase(k, Pet.gf) + '?' : ''; }, get de() { return Pet.gf && S.pet ? 'Ist ' + S.pet.name + ' ' + PREP_ES[k][1] + ' ' + furnDat(Pet.gf) + '?' : ''; } };

const Pet = {
  e: null, ch: null, loc: 'home', trail: [], hiding: null, gf: null, pick: null, stage: null, hold: 0, misses: 0,
  H: 8 * 3600e3,
  // ---------- Zustand ----------
  o: () => S.pet && S.pet.g === 'f' ? 'a' : 'o',
  hungry() { return !!S.pet && Date.now() - S.pet.fed > this.H; },
  thirsty() { return !!S.pet && Date.now() - S.pet.drank > this.H; },
  needDe() {
    if (!S.pet) return '';
    const n = [this.hungry() && 'hat Hunger', this.thirsty() && 'hat Durst'].filter(Boolean);
    return S.pet.name + (n.length ? ' ' + n.join(' und ') : ' ist satt und hat Wasser');
  },
  cmdES(k) { const c = PET_CMDS.find(x => x[0] === k); return k === 'quieto' && S && S.pet && S.pet.g === 'f' ? '¡Quieta!' : c[1]; },
  mk(kind, pal, big) { return { kind: 'pet', frames: petFrames(kind, pal, big), x: 0, y: 0, sy: 0, dir: 0, f: 0, ft: 0, pose: 'sit', path: null, t: 1 + Math.random() * 2, idle: 0 }; },
  ensure() {
    if (!S.pet) { this.e = null; return null; }
    if (!this.e || this.e.id !== S.pet.id + S.pet.pal) { this.e = this.mk(S.pet.kind, S.pet.pal, S.pet.big); this.e.id = S.pet.id + S.pet.pal; this.e.mine = true; }
    return this.e;
  },
  chispa() {
    if (!this.ch) { this.ch = this.mk('perro', 'blanco', false); this.ch.chispa = true; this.ch.home = [15 * T + 8, 31 * T + 12]; this.place(this.ch, ...this.ch.home); this.ch.loc = 'home'; }
    return this.ch;
  },
  place(e, x, y) { e.x = x; e.y = y; e.sy = y; e.path = null; e.pose = 'sit'; e.idle = 0; e.hy = 0; },
  dog() { return S.pet && S.pet.kind === 'perro'; },
  job() { return S.home && S.home.walk && S.home.walk.job; },
  // Wer ist gerade auf dieser Karte zu sehen?
  here() {
    const out = [], id = Game.mapId;
    if (!S) return out;
    const e = this.e;
    if (S.pet && e && ((this.loc === 'home' && id === 'piso') || (this.loc === 'with' && id === 'town') || (this.loc === 'wait' && id === 'town'))) out.push(e);
    if (id === 'town' && S.home) { const c = this.chispa(); if (c.loc !== 'gone') out.push(c); }
    return out;
  },
  // ---------- Kartenwechsel ----------
  onEnter(id, prev) {
    if (!S) return;
    this.hiding = null; this.trail = []; this.hold = 0;
    const p = Game.player, e = this.ensure(), c = this.chispa();
    if (e) { e.hidePos = null; e.cmd = null; }
    if (e) {
      if (id === 'piso') {
        if (this.loc !== 'home' || !e.y || prev === 'town') this.place(e, p.x + 14, p.y - 8);
        this.loc = 'home';
      } else if (id === 'town') {
        if (this.dog() && ((prev === 'piso' && !S.pet.stay) || this.loc === 'wait')) { this.loc = 'with'; if (prev === 'piso') this.place(e, p.x - 12, p.y - 2); }
        else if (this.loc !== 'with') this.loc = 'home';
      } else if (this.loc === 'with') { this.loc = 'wait'; e.pose = 'sit'; e.path = null; if (!S.stats.petWait) { S.stats.petWait = 1; setTimeout(() => UI.toast(S.pet.name + ' wartet draußen vor der Tür auf dich.'), 600); } }
      if (e && this.loc === 'home' && id === 'piso') this.unstick(e);
    }
    // Chispa: bei Remedios, beim Gassigehen mit dir
    const J = this.job();
    if (J && id === 'town') { if (c.loc === 'wait') c.loc = 'with'; else if (c.loc !== 'with') { c.loc = 'with'; this.place(c, p.x - 22, p.y - 2); } }
    else if (J && c.loc === 'with') { c.loc = 'wait'; c.pose = 'sit'; }
    else if (!J) { c.loc = 'home'; this.place(c, ...c.home); }
    this.inject();
  },
  sync() {
    const e = this.e;
    if (e && this.hiding) { this.hiding = null; e.hidePos = null; e.pose = 'sit'; }
    if (e && Game.mapId === 'piso' && this.loc === 'home') this.unstick(e);
    this.inject();
  },
  unstick(e) {
    const M = Game.M, tx = Math.floor(e.x / T), ty = Math.floor((e.y - 2) / T);
    if (tileSolid(M, tx, ty)) { const nf = nearestFree(M, tx, ty); if (nf) this.place(e, nf[0] * T + 8, nf[1] * T + 12); }
    e.path = null;
  },
  // antippbare Tiere in die Karte eintragen
  inject() {
    const M = Game.M; if (!M) return;
    M.inter = M.inter.filter(i => !i.petI);
    for (const e of this.here()) {
      const ch = !!e.chispa;
      M.inter.push({
        petI: true, kind: 'prop', home: 'pet', chispa: ch, ent: e, fw: 1, reach: 1.8,
        get es() { return ch ? 'Chispa' : S.pet.name; }, get de() { return ch ? 'die Hündin von Remedios' : (S.pet.kind === 'perro' ? (S.pet.g === 'f' ? 'deine Hündin' : 'dein Hund') : (S.pet.g === 'f' ? 'deine Katze' : 'dein Kater')) + ' · ' + Pet.needDe(); },
        get verb() { return 'Mirar'; }, get x() { return e.x; }, get y() { return e.y; },
        get tx() { return Math.floor(e.x / T); }, get ty() { return Math.floor((e.y - 2) / T); },
        get rect() { return Pet.hiding && !ch ? null : [e.x - 9, e.y - 16, 18, 17]; }
      });
    }
  },
  // ---------- Bewegung ----------
  update(dt) {
    if (!S || Game.title) return;
    const p = Game.player, id = Game.mapId;
    if (id === 'town') {
      const L = this.trail, last = L[L.length - 1], j = last ? Math.hypot(last[0] - p.x, last[1] - p.y) : 9;
      if (j > 64) this.trail = [[p.x, p.y]];
      else if (j > 3) { L.push([p.x, p.y]); if (L.length > 90) L.shift(); }
    }
    if (this.hold > 0) this.hold -= dt;
    const e = this.e, c = this.ch;
    let n = 0;
    if (e && S.pet) {
      if (this.loc === 'with' && id === 'town') { if (this.hold <= 0 || e.cmd !== 'quieto') this.follow(e, ++n, dt); }
      else if (this.loc === 'home' && id === 'piso' && !this.hiding) this.wander(e, dt);
      this.anim(e, dt);
    }
    if (c && id === 'town') {
      if (c.loc === 'with') this.follow(c, ++n, dt);
      this.anim(c, dt);
      const J = this.job();
      if (J && !J.done) {
        const P = PLACES.find(x => x.id === J.place);
        if (P && Math.hypot(P.go[0] * T + 8 - p.x, P.go[1] * T + 8 - p.y) < 3.5 * T && Math.hypot(c.x - p.x, c.y - p.y) < 50) {
          J.done = true; Game.save();
          for (let i = 0; i < 4; i++) fxAdd(Game.M, 'heart', c.x - 3 + Math.random() * 8, c.y - 12, { vz: 12 + i * 4, vx: (Math.random() - 0.5) * 8, life: 1.4 + i * 0.15, max: 1.6 });
          Say.show('¡Chispa está muy contenta! Ahora volvéis con Remedios.', 'Chispa freut sich riesig! Jetzt geht ihr zurück zu Remedios.');
        }
      }
    }
  },
  anim(e, dt) {
    if (e.pose === 'walk') { e.ft += dt * 8; e.f = Math.floor(e.ft) & 3; } else { e.ft = 0; e.f = 0; }
    if (e.cmdT > 0) { e.cmdT -= dt; if (e.cmdT <= 0) { e.cmd = null; if (e.pose !== 'walk') e.pose = 'sit'; } }
    if (!e.hidePos) e.sy = e.y;
  },
  step(e, tx, ty, sp, dt) {
    const dx = tx - e.x, dy = ty - e.y, d = Math.hypot(dx, dy);
    if (d < 1) return true;
    const s = Math.min(sp * dt, d);
    e.x += dx / d * s; e.y += dy / d * s; e.pose = 'walk'; e.idle = 0;
    e.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 3) : (dy < 0 ? 2 : 0);
    return false;
  },
  follow(e, idx, dt) {
    const p = Game.player, L = this.trail, want = idx * 18;
    let tx = p.x, ty = p.y + 2, acc = 0;
    for (let i = L.length - 1; i > 0; i--) { const sd = Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); acc += sd; if (acc >= want) { tx = L[i - 1][0]; ty = L[i - 1][1]; break; } }
    if (acc < want && L.length) { tx = L[0][0]; ty = L[0][1]; }
    const d = Math.hypot(tx - e.x, ty - e.y);
    if (d > 160) { this.place(e, tx, ty); return; }
    if (Math.hypot(p.x - e.x, p.y - e.y) < idx * 14 || d < 2) { if (e.pose === 'walk') { e.pose = 'stand'; e.idle = 0; } e.idle += dt; if (e.idle > 0.9 && !e.cmd) e.pose = 'sit'; return; }
    this.step(e, tx, ty, Math.min(110, 50 + d * 2.2), dt);
  },
  wander(e, dt) {
    if (e.cmd === 'quieto' && e.cmdT > 0) return;
    if (e.path && e.path.length) {
      const [tx, ty] = e.path[0];
      if (this.step(e, tx, ty, S.pet.kind === 'gato' ? 26 : 34, dt)) { e.path.shift(); if (!e.path.length) { e.path = null; e.pose = e.after || 'sit'; e.after = null; e.t = 2 + Math.random() * 5; if (e.then) { const f = e.then; e.then = null; f(); } } }
      return;
    }
    if (e.cmd) return;
    e.t -= dt;
    if (e.t > 0) return;
    const night = Game.phase === 'night', bed = S.home.furn.find(f => f.id === 'camita'), r = Math.random();
    if ((night || r < 0.12) && bed && Math.random() < 0.6) { this.goTile(e, bed.x, bed.y, 'sleep'); e.t = 12; return; }
    if (r < 0.55) {
      const M = Game.M;
      for (let k = 0; k < 12; k++) {
        const tx = 1 + Math.floor(Math.random() * 22), ty = 4 + Math.floor(Math.random() * 11);
        if (!tileSolid(M, tx, ty) && Math.hypot(tx * T - e.x, ty * T - e.y) < 9 * T) { this.goTile(e, tx, ty, Math.random() < 0.3 ? 'lie' : 'sit'); return; }
      }
    }
    e.pose = night || r > 0.9 ? 'sleep' : r > 0.75 ? 'lie' : 'sit'; e.t = 3 + Math.random() * 6;
  },
  goTile(e, tx, ty, after, then) {
    const M = Game.M, sx = Math.floor(e.x / T), sy = Math.floor((e.y - 2) / T);
    const path = findPath(M, sx, sy, (x, y) => x === tx && y === ty) || (M.solid[ty * M.w + tx] === 0 ? null : findPath(M, sx, sy, (x, y) => Math.abs(x - tx) + Math.abs(y - ty) === 1));
    if (!path) { e.t = 2; if (then) then(); return false; }
    e.path = path.slice(1).map(([x, y]) => [x * T + 8, y * T + 12]); e.after = after; e.then = then || null;
    if (!e.path.length) { e.path = null; e.pose = after || 'sit'; if (then) then(); }
    return true;
  },
  // ---------- Darstellung ----------
  draw(b, e, ox, oy, TI) {
    const F = e.frames;
    let img = e.pose === 'walk' || e.pose === 'stand' ? F.walk[e.dir][e.pose === 'walk' ? e.f : 0] : e.pose === 'lie' ? F.lie[e.dir] : e.pose === 'sleep' ? F.sleep : e.pose === 'paw' ? F.paw : F.sit;
    img = TI(img);
    const X = Math.round(e.x - img.width / 2 - ox), Y = Math.round(e.y - img.height - oy);
    if (!e.hidePos || e.hidePos === 'lado') b.drawImage(SHADOW_SPR, Math.round(e.x - 6 - ox), Math.round(e.y - 3 - oy), 12, 4);
    b.drawImage(img, X, Y);
    if (e.mine && !e.hidePos && (this.hungry() || this.thirsty())) { // Gedankenblase: Napf
      const bx = X + img.width - 2, by = Y - 8 + Math.round(Math.sin(Game.t * 3) * 1);
      b.fillStyle = '#2a1d17'; b.fillRect(bx - 1, by - 1, 9, 8); b.fillStyle = '#fffdf6'; b.fillRect(bx, by, 7, 6); b.fillRect(bx - 2, by + 7, 1, 1);
      b.fillStyle = this.hungry() ? '#c8302a' : '#4aa0d8'; b.fillRect(bx + 1, by + 3, 5, 2); b.fillStyle = this.hungry() ? '#8a5a2a' : '#bfe6f6'; b.fillRect(bx + 2, by + 2, 3, 1);
    }
    if (e.pose === 'sleep') { const z = (Game.t * 0.8) % 1; b.globalAlpha = 1 - z; b.fillStyle = '#fffdf6'; const zx = X + img.width - 3, zy = Math.round(Y - 2 - z * 8); b.fillRect(zx, zy, 3, 1); b.fillRect(zx + 1, zy + 1, 1, 1); b.fillRect(zx, zy + 2, 3, 1); b.globalAlpha = 1; }
  },
  // ---------- Antippen ----------
  card(it) {
    const [sx, sy] = Render.toScreen(it.x, it.y - 18);
    if (it.chispa) { Pop.card('Chispa', 'die Hündin von Remedios' + (this.job() ? ' · ihr seid zusammen unterwegs' : ''), sx, sy, ['acariciarM'], it); return; }
    const acts = ['acariciarM', 'jugar', 'ordenes'];
    if (Game.mapId === 'piso') { acts.push('escondite'); if (this.dog()) acts.push(S.pet.stay ? 'vamos' : 'quedate'); }
    Pop.card(it.es, it.de, sx, sy, acts, it);
  },
  hearts(e, n = 4) { for (let i = 0; i < n; i++) fxAdd(Game.M, 'heart', e.x - 3 + Math.random() * 8, e.y - 14, { vz: 12 + i * 4, vx: (Math.random() - 0.5) * 8, life: 1.4 + i * 0.15, max: 1.6 }); },
  // gibt true zurück, wenn die Aktion hier behandelt wurde
  act(it, key) {
    const P = S.pet, e = this.e, N = P ? P.name : '', o = this.o(), M = Game.M;
    if (key.startsWith('hd_')) { this.guess(it, key.slice(3)); return true; }
    if (key === 'acariciarM') {
      const t = it.chispa ? this.ch : e; if (!t) return true;
      this.hearts(t); t.pose = 'sit'; t.idle = 0;
      if (it.chispa) Say.show('Acaricias a Chispa. ¡Qué perra tan buena!', 'Du streichelst Chispa. Was für ein lieber Hund!');
      else { P.love++; Say.show(P.kind === 'gato' ? 'Acaricias a ' + N + '. ¡Ronronea!' : 'Acaricias a ' + N + '. ¡Mueve la cola!', P.kind === 'gato' ? 'Du streichelst ' + N + '. ' + (P.g === 'f' ? 'Sie' : 'Er') + ' schnurrt!' : 'Du streichelst ' + N + '. ' + (P.g === 'f' ? 'Sie' : 'Er') + ' wedelt mit dem Schwanz!'); }
      Game.save(); return true;
    }
    if (!P || !e) return false;
    if (key === 'jugar') {
      if (this.hungry()) { Say.show(N + ' tiene hambre. Primero, la comida.', N + ' hat Hunger. Zuerst das Futter (in die Näpfe).'); return true; }
      P.love++; this.hearts(e, 3);
      if (Game.mapId === 'piso') { const tx = Math.floor(e.x / T), ty = Math.floor((e.y - 2) / T); for (let k = 0; k < 10; k++) { const nx = tx + Math.floor(Math.random() * 7) - 3, ny = ty + Math.floor(Math.random() * 5) - 2; if (!tileSolid(M, nx, ny)) { this.goTile(e, nx, ny, 'sit'); break; } } }
      Say.show(P.kind === 'gato' ? 'Juegas con ' + N + '. ¡Salta y corre por todo el piso!' : 'Juegas con ' + N + '. ¡Le encanta la pelota!', P.kind === 'gato' ? 'Du spielst mit ' + N + '. ' + (P.g === 'f' ? 'Sie' : 'Er') + ' springt und rennt durch die ganze Wohnung!' : 'Du spielst mit ' + N + '. ' + (P.g === 'f' ? 'Sie' : 'Er') + ' liebt den Ball!');
      Game.save(); return true;
    }
    if (key === 'pienso') {
      const k = P.kind, food = S.home.food[k] || 0;
      if (!this.hungry() && Date.now() - P.fed < 2 * 3600e3) { Say.show(N + ' no tiene hambre ahora.', N + ' hat gerade keinen Hunger.'); return true; }
      if (food <= 0) { Say.show('No tienes comida para ' + (k === 'gato' ? 'gatos' : 'perros') + '. La venden en el supermercado.', 'Du hast kein ' + (k === 'gato' ? 'Katzen' : 'Hunde') + 'futter. Es gibt es im Supermarkt (Abteilung „Mascotas"). Zu Hause räumst du es in den Vorratsschrank – dann ist es hier.'); return true; }
      S.home.food[k] = food - 1; P.fed = Date.now();
      this.toBowl(e, it); Say.show('Le pones comida a ' + N + '. ¡Ñam, ñam!', 'Du gibst ' + N + ' Futter. Mampf, mampf!', 'Noch ' + (food - 1) + ' Portionen im Vorrat.');
      Game.save(); return true;
    }
    if (key === 'aguaM') {
      P.drank = Date.now(); this.toBowl(e, it);
      Say.show('Le pones agua fresca a ' + N + '.', 'Du gibst ' + N + ' frisches Wasser.'); Game.save(); return true;
    }
    if (key === 'ordenes') { this.orders(it); return true; }
    if (key.startsWith('o_')) { this.command(it, key.slice(2)); return true; }
    if (key === 'escondite') { this.hide(); return true; }
    if (key === 'quedate' || key === 'vamos') {
      P.stay = key === 'quedate'; e.pose = 'sit';
      Say.show(P.stay ? N + ' se queda en casa.' : '¡' + N + ' viene contigo!', P.stay ? N + ' bleibt zu Hause.' : N + ' kommt mit dir nach draußen!');
      Game.save(); return true;
    }
    return false;
  },
  toBowl(e, it) { if (Game.mapId !== 'piso' || !it || it.tx == null) return; this.goTile(e, it.tx, it.ty + 1, 'sit', () => { e.dir = 2; }); },
  // ---------- Kommandos ----------
  avail() { const tr = S.pet.train || {}, tot = Object.values(tr).reduce((a, b) => a + b, 0); return PET_CMDS.filter(c => tot >= c[3]).map(c => c[0]); },
  orders(it) {
    const e = this.e; if (!e || Game.blocked()) return;
    const [sx, sy] = Render.toScreen(e.x, e.y - 18), P = S.pet;
    Pop.card(P.name, P.kind === 'gato' ? 'Katzen hören … manchmal. Versuch es trotzdem!' : 'Tippe ein Kommando an und sprich es laut mit. Mit Übung lernt ' + P.name + ' neue Kommandos.', sx, sy, this.avail().map(k => 'o_' + k), it);
  },
  command(it, k) {
    const P = S.pet, e = this.e, N = P.name, o = this.o(), tr = P.train = P.train || {}, n = tr[k] || 0, before = this.avail().length;
    Voice.say(this.cmdES(k));
    const ok = P.kind === 'gato' ? Math.random() < 0.3 : Math.random() < Math.min(0.95, 0.6 + n * 0.08);
    const cmd = this.cmdES(k);
    if (ok) {
      tr[k] = n + 1; P.love++;
      const p = Game.player;
      e.cmd = k; e.cmdT = k === 'quieto' ? 7 : 3.5; e.path = null;
      if (k === 'ven') { e.cmdT = 1.5; if (Game.mapId === 'piso') this.goTile(e, Math.floor(p.x / T) + (p.dir === 1 ? -1 : 1), Math.floor((p.y - 2) / T), 'sit'); else { e.pose = 'sit'; } }
      else e.pose = { sientate: 'sit', tumbate: 'lie', pata: 'paw', quieto: 'sit' }[k];
      if (k === 'pata') { e.dir = 0; } if (k === 'tumbate') e.dir = p.x < e.x ? 1 : 3;
      if (k === 'quieto') this.hold = 7;
      const es = { ven: N + ' viene corriendo.', sientate: N + ' se sienta. ¡Muy bien!', tumbate: N + ' se tumba. ¡Muy bien!', pata: N + ' te da la pata. ¡Qué list' + o + '!', quieto: N + ' se queda quiet' + o + '. ¡Muy bien!' }[k];
      const de = { ven: N + ' kommt angerannt.', sientate: N + ' setzt sich. Sehr gut!', tumbate: N + ' legt sich hin. Sehr gut!', pata: N + ' gibt dir die Pfote. Wie klug!', quieto: N + ' bleibt ganz still. Sehr gut! (Jetzt kannst du kurz weggehen.)' }[k];
      this.hearts(e, 2);
      Say.show((P.kind === 'gato' ? '¡Increíble! ' : '') + es, (P.kind === 'gato' ? 'Unglaublich! ' : '') + de);
    } else if (P.kind === 'gato') {
      const L = [[N + ' te mira… y se va. Los gatos hacen lo que quieren.', N + ' schaut dich an … und geht. Katzen machen, was sie wollen.'], [N + ' bosteza. No le interesa.', N + ' gähnt. Das interessiert ' + (P.g === 'f' ? 'sie' : 'ihn') + ' nicht.'], [N + ' se lava la pata. Te ignora completamente.', N + ' putzt sich die Pfote. ' + (P.g === 'f' ? 'Sie' : 'Er') + ' ignoriert dich völlig.']];
      const [es, de] = L[Math.floor(Math.random() * L.length)]; Say.show(es, de);
    } else Say.show(N + ' te mira y mueve la cola. Todavía no lo entiende bien.', N + ' schaut dich an und wedelt mit dem Schwanz. ' + (P.g === 'f' ? 'Sie' : 'Er') + ' versteht es noch nicht richtig – übe weiter!');
    const now = this.avail();
    if (now.length > before) { const c = PET_CMDS.find(x => x[0] === now[now.length - 1]); setTimeout(() => UI.toast('Neues Kommando: ' + this.cmdES(c[0]) + ' (' + c[2] + ')'), 1500); }
    Game.save();
    clearTimeout(this.ot); this.ot = setTimeout(() => { if (!Game.blocked() && Pop.el.hidden && this.e && Math.hypot(this.e.x - Game.player.x, this.e.y - Game.player.y) < 4 * T) this.orders(it); }, 1700);
  },
  // ---------- Versteckspiel ----------
  spots() {
    const out = [];
    for (const f of S.home.furn) {
      const D = FURN[f.id]; if (D.wall || D.rug || D.solid === false) continue;
      if (D.under) out.push([f, 'debajo']);
      if (D.behind) out.push([f, 'detras']);
      if (D.top && (S.pet.kind === 'gato' || f.id === 'cama')) out.push([f, 'encima']);
      if (this.sideTile(f)) out.push([f, 'lado']);
    }
    return out;
  },
  sideTile(f) {
    const M = Game.M, [fw, fh] = fSize(f.id, f.r), y = f.y + fh - 1;
    for (const x of [f.x - 1, f.x + fw]) if (!tileSolid(M, x, y) && !(x >= 11 && x <= 12 && y >= 13)) return [x, y];
    return null;
  },
  rels(f) {
    const D = FURN[f.id]; if (!D || D.wall || D.rug || D.solid === false) return [];
    return ['debajo', 'detras', 'encima', 'lado'].filter(k => k === 'lado' || (k === 'debajo' && D.under) || (k === 'detras' && D.behind) || (k === 'encima' && D.top));
  },
  hide() {
    const e = this.e, sp = this.spots(); if (!e) return;
    if (!sp.length) { Say.show('No hay muebles para esconderse.', 'Es gibt keine Möbel zum Verstecken. Stell erst ein paar Möbel auf.'); return; }
    const pref = sp.filter(s => s[1] !== 'lado'), pool = pref.length && Math.random() < 0.75 ? pref : sp, [f, rel] = pool[Math.floor(Math.random() * pool.length)];
    $('#fade').classList.add('on'); Game.busy = true; Pop.hide();
    setTimeout(() => {
      this.hiding = { u: f.u, rel }; this.misses = 0;
      const [fw, fh] = fSize(f.id, f.r), by = (f.y + fh) * T, cx = (f.x + fw / 2) * T, ent = Game.M.ents.find(x => x.v === f.u), h = ent ? ent.frames[0].height : 20;
      e.path = null; e.cmd = null; e.hidePos = rel;
      if (rel === 'debajo') { e.x = cx; e.y = by - 2; e.sy = by - 4.5; e.pose = 'lie'; e.dir = 3; }
      else if (rel === 'detras') { e.x = cx + (Math.random() < 0.5 ? -3 : 3); e.y = f.y * T + 9; e.sy = by - 4.5; e.pose = 'sit'; }
      else if (rel === 'encima') { e.x = cx; e.y = by - Math.round(h * (f.id === 'cama' ? 0.45 : 0.86)); e.sy = by + 0.5; e.pose = f.id === 'cama' ? 'sleep' : 'sit'; }
      else { const [x, y] = this.sideTile(f); e.x = x * T + 8; e.y = y * T + 12; e.sy = e.y; e.pose = 'sit'; e.hidePos = 'lado'; }
      this.inject();
      $('#fade').classList.remove('on'); Game.busy = false;
      Say.show('Cuentas hasta diez… ¿Dónde está ' + S.pet.name + '? ¡Búscal' + this.o() + '!', 'Du zählst bis zehn … Wo ist ' + S.pet.name + '? Such ' + (S.pet.g === 'f' ? 'sie' : 'ihn') + '! Tippe auf das Möbelstück, bei dem ' + (S.pet.g === 'f' ? 'sie' : 'er') + ' sich versteckt.');
    }, 900);
  },
  guessActs(it) { const f = Home.furnOf(it); if (!f) return []; this.gf = f; return this.rels(f).map(k => 'hd_' + k); },
  guess(it, rel) {
    const f = Home.furnOf(it) || this.gf, H0 = this.hiding, N = S.pet.name, e = this.e; if (!f || !H0) return;
    const ph = prepPhrase(rel, f), de = PREP_ES[rel][1] + ' ' + furnDat(f);
    if (f.u === H0.u && rel === H0.rel) {
      this.hiding = null; e.hidePos = null; S.pet.found = (S.pet.found || 0) + 1; S.pet.love++;
      const tx = Math.floor(e.x / T), ty = Math.floor((e.y - 2) / T);
      if (tileSolid(Game.M, tx, ty) || rel === 'encima') { const nf = this.sideTile(f) || nearestFree(Game.M, tx, ty); if (nf) this.place(e, nf[0] * T + 8, nf[1] * T + 12); }
      e.pose = 'sit'; e.dir = 0; e.sy = e.y; this.hearts(e, 5); this.inject();
      Say.show('¡Sí! ' + N + ' está ' + ph + '. ¡Te encontré!', 'Ja! ' + N + ' ist ' + de + '. Gefunden!');
      Game.save(); return;
    }
    this.misses++;
    const hf = S.home.furn.find(x => x.u === H0.u), hint = this.misses >= 2 && hf ? ' Pista: está en ' + roomOf(hf.x, hf.y) + '.' : '';
    const hintDe = this.misses >= 2 && hf ? ' Tipp: ' + (S.pet.g === 'f' ? 'Sie' : 'Er') + ' ist ' + { 'el dormitorio': 'im Schlafzimmer', 'el baño': 'im Bad', 'la cocina': 'in der Küche', 'el salón': 'im Wohnzimmer' }[roomOf(hf.x, hf.y)] + '.' : '';
    if (f.u === H0.u) Say.show('¡Casi! No está ' + ph + '…' + hint, 'Fast! ' + N + ' ist nicht ' + de + ' … aber ganz in der Nähe.' + hintDe);
    else Say.show('No, ' + N + ' no está ' + ph + '.' + hint, 'Nein, ' + N + ' ist nicht ' + de + '.' + hintDe);
  },
  // ---------- Adoption (Inés) ----------
  inesOpts() {
    return [
      { t: 'Sí, me gustaría adoptar un animal.', d: 'Ja, ich würde gern ein Tier adoptieren.', go: () => !S.home.keys ? 'noHome' : !S.home.furn.some(f => f.id === 'cuencos') ? 'noBowl' : 'i2' },
      { t: '¿Qué es Patitas?', d: 'Was ist „Patitas"?', go: 'ip' },
      { t: 'Ahora no, gracias. ¡Adiós!', d: 'Jetzt nicht, danke. Tschüss!', go: 'bye' }
    ];
  },
  rec() {
    const t = S.tmp, kind = t.kind || (t.home ? 'perro' : 'gato'), calm = !!t.calm;
    return PET_LIST.find(p => p.kind === kind && p.calm === calm);
  },
  adviceES() { const r = this.rec(); return 'Entonces te recomiendo a ' + r.name + ': ' + (r.kind === 'gato' ? (r.g === 'f' ? 'una gata ' : 'un gato ') : (r.g === 'f' ? 'una perra ' : 'un perro ')) + (r.calm ? 'tranquil' : 'juguet') + (r.calm ? (r.g === 'f' ? 'a' : 'o') : (r.g === 'f' ? 'ona' : 'ón')) + '. Pero mira a todos y elige tú.'; },
  adviceDe() { const r = this.rec(); return 'Dann empfehle ich dir ' + r.name + ': ' + (r.kind === 'gato' ? (r.g === 'f' ? 'eine ' : 'einen ') + (r.calm ? 'ruhige' : 'verspielte') + (r.g === 'f' ? ' Katze' : 'n Kater') : (r.g === 'f' ? 'eine ' + (r.calm ? 'ruhige' : 'verspielte') + ' Hündin' : 'einen ' + (r.calm ? 'ruhigen' : 'verspielten') + ' Hund')) + '. Aber schau dir alle an und entscheide du.'; },
  pic(p) { return cached('petpic:' + p.id, () => { const a = petFrames(p.kind, p.pal, p.big).sit, m = mkCanvas(64, 64); m.g.imageSmoothingEnabled = false; const s = 3; m.g.drawImage(a, Math.round(32 - a.width * s / 2), Math.round(62 - a.height * s), a.width * s, a.height * s); return m.c.toDataURL(); }); },
  profiles() {
    const rec = this.rec();
    let h = libHead('Los animales de Patitas', 'Die Tiere von „Patitas"');
    h += '<p class="hint">Lies die Steckbriefe (Wörter antippen) und wähle ein Tier aus.</p><div class="pets">';
    for (const p of PET_LIST) {
      h += '<div class="petc' + (p === rec ? ' rec' : '') + '"><img alt="" src="' + this.pic(p) + '"><div class="pi"><b>' + libWord(p.name) + '</b>' + (p === rec ? ' <span class="tag">Inés empfiehlt</span>' : '') + p.es.map((s, i) => '<p>' + libWord(s) + '<small>' + esc(p.de[i]) + '</small></p>').join('') + '<button class="btn sm" data-p="' + p.id + '">Elijo a ' + esc(p.name) + ' ▸' + (S.settings.deHints ? '<small>Ich wähle ' + esc(p.name) + '</small>' : '') + '</button></div></div>';
    }
    h += '</div>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
    P.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { this.pick = PET_LIST.find(x => x.id === b.dataset.p); this.pname = this.pick.name; this.stage = 'pick'; UI.closePanel(); this.ines(); });
  },
  ines() { const n = Game.M.npcs.find(x => x.id === 'ines'); Dlg.start('ines', n || null); },
  namePanel() {
    let h = libHead('Un nombre nuevo', 'Ein neuer Name');
    h += '<div class="form"><div class="fl2">' + libWord('¿Cómo se va a llamar?') + '<small>Wie soll ' + (this.pick.g === 'f' ? 'sie' : 'er') + ' heißen?</small></div><input id="pName" maxlength="12" autocomplete="off" value="' + esc(this.pname) + '">';
    h += '<div class="chips">' + PET_NAMES.map(([n, de]) => '<button data-n="' + n + '" title="' + esc(de) + '">' + esc(n) + '<small>' + esc(de) + '</small></button>').join('') + '</div></div><p class="fmsg" id="pMsg"></p><div class="row"><button class="btn" id="pOk">¡Listo! ▸</button></div>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
    const inp = P.querySelector('#pName');
    P.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { inp.value = b.dataset.n; Voice.say(b.dataset.n); });
    P.querySelector('#pOk').onclick = () => {
      const v = inp.value.trim().replace(/\s+/g, ' ').replace(/[<>{}\[\]|]/g, '');
      if (!v) { P.querySelector('#pMsg').textContent = 'Gib bitte einen Namen ein.'; return; }
      this.pname = v.charAt(0).toUpperCase() + v.slice(1); this.stage = 'named'; UI.closePanel(); this.ines();
    };
  },
  adopt() {
    const p = this.pick; if (!p || S.pet) return;
    const now = Date.now();
    S.pet = { id: p.id, kind: p.kind, pal: p.pal, big: !!p.big, g: p.g, name: this.pname || p.name, fed: now, drank: now, love: 0, train: {}, found: 0, adopted: now, stay: false };
    this.pick = null; this.stage = null;
    const e = this.ensure(), pl = Game.player;
    if (p.kind === 'perro') { this.loc = 'with'; this.place(e, pl.x - 12, pl.y + 4); } else { this.loc = 'home'; this.place(e, 13 * T + 8, 9 * T + 12); }
    this.inject(); Game.save(); UI.updateHud();
  },
  afterAdopt() {
    const P = S.pet; if (!P) return;
    UI.toast(P.kind === 'perro' ? P.name + ' geht jetzt mit dir. Zu Hause: Futter und Wasser in die Näpfe!' : 'Inés bringt ' + P.name + ' in deine Wohnung. Futter gibt es im Supermarkt.');
  },
  // ---------- Gassigehen mit Chispa (Remedios) ----------
  startWalk() {
    const W = Home.walkJob(), pl = WALK_PLACES.filter(x => x !== W.lastPlace), place = pl[Math.floor(Math.random() * pl.length)];
    W.job = { place, done: false, t: Date.now() }; W.lastPlace = place;
    const c = this.chispa(); c.loc = 'with'; this.trail = [];
    Dlg.after = () => { UI.toast('Geh mit Chispa ' + { plaza: 'zur Plaza de la Fuente', parque: 'in den Parque de los Niños', jardin: 'in den Jardín de los Vecinos', sur: 'in den Parque del Sur' }[place] + ' – die Karte zeigt den Weg.'); };
    Game.save();
  },
  wp() { const W = S.home && S.home.walk, J = W && W.job; return PLACES.find(p => p.id === ((J && J.place) || (W && W.lastPlace) || 'plaza')); },
  walkES() { return '¡Gracias, {name}! Llévala ' + aES(this.wp().es) + '. Le encanta. Luego volvéis aquí.'; },
  walkDe() { return 'Danke, {name}! Bring sie ' + { plaza: 'zur Plaza de la Fuente', parque: 'in den Parque de los Niños', jardin: 'in den Jardín de los Vecinos', sur: 'in den Parque del Sur' }[this.wp().id] + '. Das liebt sie. Danach kommt ihr wieder hierher.'; },
  walkBack() { const J = this.job(); return J && J.done ? 'w2' : 'w5'; },
  whereOpts() {
    const J = this.job(), others = shuffle(WALK_PLACES.filter(x => x !== J.place)).slice(0, 2), list = shuffle([J.place].concat(others));
    return list.map(id => { const P = PLACES.find(p => p.id === id); return { t: 'Fuimos ' + aES(P.es) + '.', d: 'Wir waren ' + { plaza: 'auf der Plaza de la Fuente', parque: 'im Parque de los Niños', jardin: 'im Jardín de los Vecinos', sur: 'im Parque del Sur' }[id] + '.', go: id === J.place ? 'w3' : 'w4' }; });
  },
  walkOkES() { return '¡Muy bien! A Chispa le encanta ' + this.wp().es + '. Toma, tres euros. ¡Gracias!'; },
  walkOkDe() { return 'Sehr gut! Chispa liebt ' + this.wp().de + '. Hier, drei Euro. Danke!'; },
  walkNoES() { return '¿Seguro? Yo creo que fuisteis ' + aES(this.wp().es) + '. ¡Bueno, no pasa nada! Toma, tres euros.'; },
  walkNoDe() { return 'Sicher? Ich glaube, ihr wart dort: ' + this.wp().de + '. Na ja, macht nichts! Hier, drei Euro.'; },
  walkNotYetES() { return 'Pero todavía no habéis ido ' + aES(this.wp().es) + '. ¡Chispa quiere ir!'; },
  walkNotYetDe() { return 'Aber ihr wart noch nicht dort: ' + this.wp().de + '. Chispa will unbedingt hin!'; },
  walkPay() {
    const W = Home.walkJob(); if (!W.job) return;
    W.job = null; W.n++; W.total = (W.total || 0) + 1; Money.add(300); S.job.earned = (S.job.earned || 0) + 300;
    const c = this.chispa(); c.loc = 'home'; this.place(c, ...c.home); this.hearts(c, 3);
    Game.save(); UI.updateHud();
  },
  // ---------- Für die Wörterbuchprüfung ----------
  texts() {
    const t = [], keepPet = S.pet, keepTmp = S.tmp;
    PET_LIST.forEach(p => t.push(p.name, ...p.es, 'Elijo a ' + p.name + ' ▸'));
    PET_NAMES.forEach(n => t.push(n[0]));
    t.push('Chispa', 'Los animales de Patitas', 'Un nombre nuevo', '¿Cómo se va a llamar?', '¡Listo! ▸', 'No hay muebles para esconderse.', '¡Increíble! ');
    for (const p of PET_LIST.concat([Object.assign({}, PET_LIST[0], { g: 'm' }), Object.assign({}, PET_LIST[2], { g: 'f' })])) {
      S.pet = { name: p.name, g: p.g, kind: p.kind };
      for (const c of PET_CMDS) t.push(this.cmdES(c[0]));
      const N = p.name, o = this.o();
      t.push('Acaricias a ' + N + '. ¡Ronronea!', 'Acaricias a ' + N + '. ¡Mueve la cola!', N + ' tiene hambre. Primero, la comida.', 'Juegas con ' + N + '. ¡Salta y corre por todo el piso!', 'Juegas con ' + N + '. ¡Le encanta la pelota!',
        N + ' no tiene hambre ahora.', 'Le pones comida a ' + N + '. ¡Ñam, ñam!', 'Le pones agua fresca a ' + N + '.', N + ' se queda en casa.', '¡' + N + ' viene contigo!',
        N + ' viene corriendo.', N + ' se sienta. ¡Muy bien!', N + ' se tumba. ¡Muy bien!', N + ' te da la pata. ¡Qué list' + o + '!', N + ' se queda quiet' + o + '. ¡Muy bien!',
        N + ' te mira… y se va. Los gatos hacen lo que quieren.', N + ' bosteza. No le interesa.', N + ' se lava la pata. Te ignora completamente.', N + ' te mira y mueve la cola. Todavía no lo entiende bien.',
        'Cuentas hasta diez… ¿Dónde está ' + N + '? ¡Búscal' + o + '!', '¡Hola, {name}! ¿Qué tal está ' + N + '?', '¡Qué buena elección! ' + N + ' va a estar muy content' + o + ' contigo.', 'No, me gusta el nombre ' + N + '.', '¡Perfecto! Aquí tienes a ' + N + '. Necesita comida, agua y mucho cariño.');
      S.tmp = { kind: p.kind, calm: p.calm, home: 1 }; t.push(this.adviceES());
      for (const id in FURN) for (const c of (FURN[id].cols || FURN[id].motifs || [''])) for (const k in PREP_ES) {
        const f = { id, c }; t.push('¿Está ' + prepPhrase(k, f) + '?', '¡Sí! ' + N + ' está ' + prepPhrase(k, f) + '. ¡Te encontré!', '¡Casi! No está ' + prepPhrase(k, f) + '…', 'No, ' + N + ' no está ' + prepPhrase(k, f) + '.');
      }
    }
    for (const r of ['el dormitorio', 'el baño', 'la cocina', 'el salón']) t.push(' Pista: está en ' + r + '.');
    for (const k of ['gatos', 'perros']) t.push('No tienes comida para ' + k + '. La venden en el supermercado.');
    for (const id of WALK_PLACES) { S.home = S.home || homeState(); const keep = S.home.walk.job; S.home.walk.job = { place: id }; t.push(this.walkES(), this.walkOkES(), this.walkNoES(), this.walkNotYetES()); this.whereOpts().forEach(x => t.push(x.t)); S.home.walk.job = keep; }
    S.pet = keepPet; S.tmp = keepTmp;
    return t;
  }
};

// ---------- Dialog: Inés (Patitas) ----------
const petPick = () => Pet.pick || PET_LIST[0];
DIALOGS.ines = {
  start: () => Pet.stage === 'pick' ? 'a1' : Pet.stage === 'named' ? 'a3' : !S_met('ines') ? 'i0' : S.pet ? 'have' : 'i1',
  nodes: {
    i0: { s: '¡Hola! Soy Inés, de Patitas. Buscamos una familia para estos perros y gatos.', d: 'Hallo! Ich bin Inés von „Patitas". Wir suchen eine Familie für diese Hunde und Katzen. (Inés duzt dich.)', g: { buscamos: 'wir suchen – von „buscar"', familia: 'die Familie', perros: 'die Hunde', gatos: 'die Katzen' }, fx: () => meet('ines'), go: () => S.pet ? 'have' : 'i1' },
    i1: { s: '¿Te interesa adoptar un animal?', d: 'Hast du Interesse, ein Tier zu adoptieren?', g: { interesa: '„¿te interesa …?" = interessiert dich …?', adoptar: 'adoptieren' }, opts: () => Pet.inesOpts() },
    ip: { s: 'Patitas es una asociación. Cuidamos animales sin casa. No se compran: se adoptan, y es gratis.', d: '„Patitas" ist ein Verein. Wir kümmern uns um Tiere ohne Zuhause. Man kauft sie nicht, man adoptiert sie – und es ist kostenlos.', g: { asociación: 'der Verein', cuidamos: 'wir kümmern uns um – von „cuidar"', compran: '„se compran" = man kauft', adoptan: '„se adoptan" = man adoptiert', gratis: 'kostenlos', patitas: 'Pfötchen' }, opts: () => Pet.inesOpts() },
    noHome: { s: 'Para adoptar, primero necesitas una casa. Habla con Remedios, en la Calle de las Flores.', d: 'Um zu adoptieren, brauchst du zuerst ein Zuhause. Sprich mit Remedios in der Calle de las Flores.', end: true },
    noBowl: { s: 'Primero necesitas cuencos en tu piso: uno para la comida y otro para el agua. Los venden en Muebles Sol.', d: 'Zuerst brauchst du Näpfe in deiner Wohnung: einen für das Futter und einen für das Wasser. Es gibt sie bei Muebles Sol – zu Hause stellst du sie mit „Decorar" auf.', g: { cuencos: 'die Näpfe, Schüsseln', venden: 'sie verkaufen – von „vender"' }, end: true },
    i2: { s: '¡Qué bien! Primero, unas preguntas. ¿Pasas mucho tiempo en casa?', d: 'Wie schön! Zuerst ein paar Fragen. Verbringst du viel Zeit zu Hause?', g: { pasas: 'du verbringst – von „pasar"', tiempo: 'die Zeit' }, opts: [{ t: 'Sí, bastante.', d: 'Ja, ziemlich viel.', go: 'i3', fx: () => { S.tmp.home = 1; } }, { t: 'No mucho. Salgo mucho.', d: 'Nicht viel. Ich bin viel unterwegs.', go: 'i3', fx: () => { S.tmp.home = 0; } }] },
    i3: { s: '¿Prefieres un perro o un gato?', d: 'Möchtest du lieber einen Hund oder eine Katze?', g: { prefieres: 'du bevorzugst – von „preferir"' }, opts: [{ t: 'Un perro. Me gusta pasear.', d: 'Einen Hund. Ich gehe gern spazieren.', go: 'i4', fx: () => { S.tmp.kind = 'perro'; } }, { t: 'Un gato. Son muy independientes.', d: 'Eine Katze. Sie sind sehr unabhängig.', go: 'i4', fx: () => { S.tmp.kind = 'gato'; } }, { t: 'No sé. ¡Me gustan los dos!', d: 'Ich weiß nicht. Ich mag beide!', go: 'i4', fx: () => { S.tmp.kind = ''; } }] },
    i4: { s: '¿Y cómo te gustan los animales: tranquilos o juguetones?', d: 'Und wie magst du Tiere: ruhig oder verspielt?', g: { tranquilos: 'ruhig (Plural)', juguetones: 'verspielt (Plural)' }, opts: [{ t: 'Tranquilos, como yo.', d: 'Ruhig, so wie ich.', go: 'i5', fx: () => { S.tmp.calm = 1; } }, { t: 'Juguetones. ¡Me encanta jugar!', d: 'Verspielt. Ich spiele total gern!', go: 'i5', fx: () => { S.tmp.calm = 0; } }] },
    i5: { s: () => Pet.adviceES(), d: () => Pet.adviceDe(), g: { recomiendo: 'ich empfehle – von „recomendar"', elige: 'wähle – Imperativ von „elegir"' }, fx: () => { Dlg.after = () => Pet.profiles(); }, end: true },
    a1: { s: () => '¡Qué buena elección! ' + petPick().name + ' va a estar muy content' + (petPick().g === 'f' ? 'a' : 'o') + ' contigo.', d: () => 'Gute Wahl! ' + petPick().name + ' wird bei dir sehr glücklich sein.', g: { elección: 'die Wahl', contigo: 'mit dir, bei dir' }, go: 'a2' },
    a2: { s: '¿Quieres cambiarle el nombre?', d: 'Möchtest du den Namen ändern?', g: { cambiarle: 'ihm/ihr … ändern – von „cambiar" + le', nombre: 'der Name' }, opts: () => [{ t: 'No, me gusta el nombre ' + petPick().name + '.', d: 'Nein, mir gefällt der Name ' + petPick().name + '.', go: 'a3' }, { t: 'Sí, le voy a poner otro nombre.', d: 'Ja, ich gebe ' + (petPick().g === 'f' ? 'ihr' : 'ihm') + ' einen anderen Namen.', go: null, fx: () => { Dlg.after = () => Pet.namePanel(); } }] },
    a3: { s: () => '¡Perfecto! Aquí tienes a ' + (Pet.pname || petPick().name) + '. Necesita comida, agua y mucho cariño.', d: () => 'Perfekt! Hier ist ' + (Pet.pname || petPick().name) + '. ' + (petPick().g === 'f' ? 'Sie' : 'Er') + ' braucht Futter, Wasser und viel Liebe.', g: { cariño: 'die Zuneigung, Liebe', necesita: 'braucht – von „necesitar"' }, fx: () => Pet.adopt(), go: 'a4' },
    a4: { s: () => S.pet && S.pet.kind === 'perro' ? 'Los perros aprenden órdenes: «¡Ven!» o «¡Siéntate!». Practica un poco cada día.' : 'Los gatos son muy independientes. A veces escuchan… y a veces no. ¡Juega mucho con ' + (S.pet && S.pet.g === 'f' ? 'ella' : 'él') + '!', d: () => S.pet && S.pet.kind === 'perro' ? 'Hunde lernen Kommandos: „Komm!" oder „Sitz!". Übe jeden Tag ein bisschen.' : 'Katzen sind sehr unabhängig. Manchmal hören sie … und manchmal nicht. Spiel viel mit ' + (S.pet && S.pet.g === 'f' ? 'ihr' : 'ihm') + '!', g: { órdenes: 'die Kommandos, Befehle', aprenden: 'sie lernen – von „aprender"', escuchan: 'sie hören (zu) – von „escuchar"' }, fx: () => { Dlg.after = () => Pet.afterAdopt(); }, end: true },
    have: { s: () => '¡Hola, {name}! ¿Qué tal está ' + S.pet.name + '?', d: () => 'Hallo, {name}! Wie geht es ' + S.pet.name + '?', opts: () => [
      { t: '¡Muy bien! Está muy feliz.', d: 'Sehr gut! ' + (S.pet.g === 'f' ? 'Sie' : 'Er') + ' ist sehr glücklich.', go: 'h1' },
      { t: '¿Qué come?', d: 'Was frisst ' + (S.pet.g === 'f' ? 'sie' : 'er') + '?', go: 'h2' },
      { t: '¿Qué órdenes puede aprender?', d: 'Welche Kommandos kann ' + (S.pet.g === 'f' ? 'sie' : 'er') + ' lernen?', go: 'h3' }] },
    h1: { s: '¡Me alegro mucho! Gracias por adoptar.', d: 'Das freut mich sehr! Danke fürs Adoptieren.', g: { alegro: '„me alegro" = es freut mich' }, end: true },
    h2: { s: 'Pienso o comida en lata. Lo venden en el supermercado, en la sección de mascotas. ¡Y siempre agua fresca!', d: 'Trockenfutter oder Dosenfutter. Das gibt es im Supermarkt, in der Abteilung für Haustiere. Und immer frisches Wasser!', g: { pienso: 'das Trockenfutter', lata: 'die Dose', sección: 'die Abteilung', fresca: 'frisch' }, end: true },
    h3: { s: '«¡Ven!», «¡Siéntate!», «¡Túmbate!», «¡Dame la pata!» y «¡Quieto!». Con paciencia, aprende todo.', d: '„Komm!", „Sitz!", „Platz!", „Gib Pfötchen!" und „Bleib!". Mit Geduld lernt das Tier alles.', g: { paciencia: 'die Geduld' }, end: true },
    bye: { s: '¡Hasta pronto!', d: 'Bis bald!', end: true }
  }
};
// Versteckspiel: Antwortknöpfe zusätzlich auf den Möbelkarten
{
  const base = Home.actsOf.bind(Home);
  Home.actsOf = it => Pet.hiding && it.v ? Pet.guessActs(it).concat(base(it)) : base(it);
}
