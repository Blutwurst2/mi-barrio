'use strict';
// =====================================================================
// Block 9: Musik in der Bar (eigene, im Code erzeugte Stücke: Salsa,
// Bachata, Rumba, Cumbia), Musikbox und Tanz-Rhythmusspiel
// =====================================================================

const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
const CHORD = { m: [0, 3, 7], M: [0, 4, 7], 7: [0, 4, 7, 10] };
// bpm: Viertel pro Minute · prog: [Grundton (MIDI), Akkord] je Takt · scale: Töne für die Melodie
const MUS_STYLES = {
  salsa: { bpm: 180, prog: [[57, 'm'], [62, 'm'], [52, '7'], [57, 'm']], scale: [69, 71, 72, 74, 76, 77, 80, 81, 83, 84], es: 'Salsa', info: ['La salsa nació en Nueva York en los años sesenta, con raíces cubanas y puertorriqueñas. Se baila en pareja, con pasos rápidos y muchas vueltas.', 'Salsa entstand in den 1960er-Jahren in New York, mit kubanischen und puerto-ricanischen Wurzeln. Man tanzt sie zu zweit, mit schnellen Schritten und vielen Drehungen.'] },
  bachata: { bpm: 128, prog: [[52, 'm'], [57, 'm'], [59, '7'], [52, 'm']], scale: [64, 66, 67, 69, 71, 72, 74, 75, 76, 78], es: 'Bachata', info: ['La bachata es de la República Dominicana. Es muy romántica: cuatro pasos hacia un lado y cuatro hacia el otro.', 'Bachata kommt aus der Dominikanischen Republik. Sie ist sehr romantisch: vier Schritte zur einen Seite und vier zur anderen.'] },
  rumba: { bpm: 112, prog: [[57, 'm'], [55, 'M'], [53, 'M'], [52, 'M']], scale: [64, 65, 68, 69, 71, 72, 74, 76, 77, 80], es: 'Rumba', info: ['La rumba flamenca es de España. La guitarra y las palmas marcan el ritmo. ¡Se baila en todas las fiestas!', 'Die Rumba flamenca kommt aus Spanien. Gitarre und Klatschen geben den Rhythmus vor. Man tanzt sie auf jedem Fest!'] },
  cumbia: { bpm: 96, prog: [[48, 'M'], [55, 'M'], [53, 'M'], [55, 'M']], scale: [67, 69, 71, 72, 74, 76, 77, 79, 81, 83], es: 'Cumbia', info: ['La cumbia viene de Colombia, pero en México es muy popular. Se baila en fiestas y bodas, con pasos pequeños y mucha alegría.', 'Cumbia kommt aus Kolumbien, ist aber in Mexiko sehr beliebt. Man tanzt sie auf Festen und Hochzeiten, mit kleinen Schritten und viel Freude.'] }
};
// Musikbox: erfundene Titel, eigene Melodien (Zufallszahl = Melodie)
const MUS_SONGS = [
  { id: 's1', style: 'salsa', t: 'Salsa del Farolillo', seed: 11 }, { id: 's2', style: 'salsa', t: 'La calle del Sol', seed: 23 },
  { id: 'b1', style: 'bachata', t: 'Bachata de la fuente', seed: 37 }, { id: 'b2', style: 'bachata', t: 'Noches de abril', seed: 41 },
  { id: 'r1', style: 'rumba', t: 'Rumba de la plaza', seed: 53 }, { id: 'r2', style: 'rumba', t: 'Palmas en el barrio', seed: 67 },
  { id: 'c1', style: 'cumbia', t: 'Cumbia de las flores', seed: 71 }, { id: 'c2', style: 'cumbia', t: 'Cumbia del mercado', seed: 89 }
];
const MUS_PRICE = 50, MUS_BARS = 40;

const Mus = {
  cur: null, out: null, noise: null, step: 0, vol: 0,
  now() { return performance.now() / 1000; },
  // Was läuft gerade? Musikbox geht vor, sonst das Abendprogramm
  want() {
    if (!S || !S.bar || Game.mapId !== 'bar' || !Bar.open()) return null;
    const j = S.bar.sess && S.bar.sess.juke;
    if (j && j.until > Date.now() && !Bar.live()) { const sg = MUS_SONGS.find(x => x.id === j.id); if (sg) return { key: 'j:' + sg.id + ':' + j.until, style: sg.style, seed: sg.seed, juke: true, t: sg.t }; }
    const h = Vec.hour();
    let st = null;
    if (Bar.live() || Bar.mexNight()) st = 'cumbia';
    else if (Bar.salsa()) st = 'salsa';
    else if (Bar.fiesta()) st = ['salsa', 'bachata', 'rumba', 'cumbia'][Math.floor(Date.now() / 150000) % 4];
    else if (h >= 20 || h < 6) st = ['rumba', 'bachata'][Math.floor(Date.now() / 180000) % 2];
    if (!st) return null;
    const sd = Math.floor(Date.now() / 150000);
    return { key: 'n:' + st + ':' + sd, style: st, seed: sd * 7 + st.length, live: Bar.live() };
  },
  style() { return this.cur ? this.cur.style : null; },
  beatDur() { return this.cur ? 60 / MUS_STYLES[this.cur.style].bpm : 0.5; },
  beat() { return this.cur ? (this.now() - this.cur.t0) / this.beatDur() : this.now() * 2; },
  start(w) {
    this.cur = Object.assign({}, w, { t0: this.now() + 0.1, step: 0, mel: this.melody(w.style, w.seed) });
  },
  update(dt) {
    const w = this.want();
    if (!w) { if (this.cur) this.cur = null; this.fade(0); return; }
    // neues Stück (während des Tanzens läuft das alte weiter, damit der Takt stimmt)
    if (!this.cur || (this.cur.key !== w.key && !Dance.on)) this.start(w);
    let vol = (Bar.fiesta() || this.cur.live ? 0.13 : this.cur.juke ? 0.11 : 0.08);
    if (Dlg.active) vol *= 0.45;
    if (!$('#panel').hidden) vol *= 0.35;
    if (S.settings.music === false) vol = 0;
    this.fade(vol);
    if (vol <= 0) return;
    const ctx = Voice.audio(); if (!ctx || ctx.state !== 'running') return;
    const C = this.cur, sd = this.beatDur() / 2, now = this.now();
    let s = Math.max(C.step, Math.ceil((now - C.t0) / sd));
    while (C.t0 + s * sd < now + 0.25) {
      const at = ctx.currentTime + (C.t0 + s * sd - now);
      if (at > ctx.currentTime) this.play(ctx, C, s, at, sd);
      s++;
    }
    C.step = s;
  },
  fade(v) {
    if (!this.out && v <= 0) return;
    const ctx = Voice.audio();
    if (!ctx) return;
    if (!this.out) { this.out = ctx.createGain(); this.out.gain.value = 0; this.out.connect(ctx.destination); }
    if (Math.abs(this.vol - v) > 0.001) { this.out.gain.setTargetAtTime(v, ctx.currentTime, 0.25); this.vol = v; }
  },
  // ---------- Klangerzeuger ----------
  noiseBuf(ctx) {
    if (this.noise) return this.noise;
    const b = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return (this.noise = b);
  },
  env(ctx, g, t, a, peak, len) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + len); },
  tone(ctx, t, f, len, type, peak, lp, det) {
    const o = ctx.createOscillator(), g = ctx.createGain(), fl = ctx.createBiquadFilter();
    o.type = type; o.frequency.value = f; if (det) o.detune.value = det;
    fl.type = 'lowpass'; fl.frequency.setValueAtTime(lp, t); fl.frequency.exponentialRampToValueAtTime(Math.max(200, lp * 0.35), t + len);
    this.env(ctx, g, t, 0.006, peak, len);
    o.connect(fl); fl.connect(g); g.connect(this.out); o.start(t); o.stop(t + len + 0.05);
  },
  hit(ctx, t, len, type, freq, q, peak) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = this.noiseBuf(ctx); f.type = type; f.frequency.value = freq; f.Q.value = q || 1;
    this.env(ctx, g, t, 0.002, peak, len);
    s.connect(f); f.connect(g); g.connect(this.out); s.start(t, Math.random() * 0.5); s.stop(t + len + 0.05);
  },
  drum(ctx, t, f0, f1, len, peak) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len * 0.7);
    this.env(ctx, g, t, 0.003, peak, len);
    o.connect(g); g.connect(this.out); o.start(t); o.stop(t + len + 0.05);
  },
  bass(ctx, t, m, len) { this.tone(ctx, t, mtof(m), len, 'triangle', 0.55, 900); this.tone(ctx, t, mtof(m) * 2, len * 0.6, 'sine', 0.12, 1200); },
  pluck(ctx, t, m, len, peak = 0.32, bright = 2600) { this.tone(ctx, t, mtof(m), len, 'triangle', peak, bright); this.tone(ctx, t, mtof(m) * 2.003, len * 0.7, 'sawtooth', peak * 0.18, bright); },
  keys(ctx, t, m, len, peak = 0.2) { this.tone(ctx, t, mtof(m), len, 'square', peak * 0.5, 1800); this.tone(ctx, t, mtof(m), len, 'triangle', peak, 2400); },
  horn(ctx, t, m, len, peak = 0.16) { this.tone(ctx, t, mtof(m), len, 'sawtooth', peak, 2200, -6); this.tone(ctx, t, mtof(m), len, 'sawtooth', peak * 0.7, 2200, 7); },
  accordion(ctx, t, m, len, peak = 0.13) { this.tone(ctx, t, mtof(m), len, 'square', peak, 1600, -8); this.tone(ctx, t, mtof(m), len, 'square', peak * 0.8, 1600, 9); },
  // Melodie: vier Takte, aus Akkordtönen und Nachbartönen, nach der Zufallszahl des Stücks
  melody(style, seed) {
    const st = MUS_STYLES[style], r = seeded(seed * 97 + 5), sc = st.scale, out = [];
    const rhythms = [[0, 2, 3, 5, 6], [0, 3, 4, 6], [1, 2, 4, 6, 7], [0, 2, 4, 5, 6], [0, 3, 6]];
    let idx = 3 + Math.floor(r() * 3);
    for (let b = 0; b < 4; b++) {
      const rh = rhythms[Math.floor(r() * rhythms.length)], [root, ty] = st.prog[b], tones = CHORD[ty].map(x => (root + x) % 12);
      for (const s of rh) {
        idx = clamp(idx + Math.floor(r() * 5) - 2, 0, sc.length - 1);
        if (s % 2 === 0) { let best = idx; for (let k = 0; k < sc.length; k++) if (tones.includes(sc[k] % 12) && Math.abs(k - idx) < Math.abs(best - idx) + (tones.includes(sc[best] % 12) ? 0 : 99)) best = k; idx = best; }
        out.push({ b, s, m: sc[idx], len: s === rh[rh.length - 1] ? 3 : 1 });
      }
    }
    return out;
  },
  play(ctx, C, s, t, sd) {
    const st = MUS_STYLES[C.style], bar = Math.floor(s / 8), i = s % 8, [root, ty] = st.prog[bar % 4], ch = CHORD[ty].map(x => root + x);
    const melOn = (bar % 8) >= 4 || C.live, mel = C.mel.filter(n => n.b === bar % 4 && n.s === i);
    if (C.style === 'salsa') {
      const two = bar % 2 === 0;
      if ((two && (i === 2 || i === 4)) || (!two && (i === 0 || i === 3 || i === 6))) this.hit(ctx, t, 0.06, 'bandpass', 2500, 8, 0.5);
      if (i % 2 === 0) { this.hit(ctx, t, 0.08, 'bandpass', 900, 6, i === 0 ? 0.22 : 0.12); }
      if (i === 3) this.bass(ctx, t, root - 12 + 7, sd * 3);
      if (i === 6) this.bass(ctx, t, root - 12, sd * 2);
      const mont = [0, 2, 1, 2, 0, 2, 1, 2];
      if (i !== 2 && i !== 5) this.keys(ctx, t, ch[mont[i] % ch.length] + 12, sd * 0.9);
      if (melOn) for (const n of mel) this.horn(ctx, t, n.m, sd * n.len);
    } else if (C.style === 'bachata') {
      const arp = [0, 1, 2, 1, 0, 2, 1, 3];
      this.pluck(ctx, t, ch[arp[i] % ch.length] + 12 + (arp[i] === 3 ? 12 : 0), sd * 1.6, 0.26, 3400);
      this.hit(ctx, t, 0.035, 'highpass', 6000, 1, i % 4 === 0 ? 0.22 : 0.1);
      if (i === 6) this.drum(ctx, t, 240, 160, 0.14, 0.35);
      if (i === 7) this.drum(ctx, t, 330, 220, 0.1, 0.25);
      if (i === 0) this.bass(ctx, t, root - 12, sd * 3);
      if (i === 3) this.bass(ctx, t, root - 12 + 7, sd);
      if (i === 4) this.bass(ctx, t, root - 12, sd * 2);
      if (melOn) for (const n of mel) this.pluck(ctx, t, n.m, sd * (n.len + 1), 0.3, 4000);
    } else if (C.style === 'rumba') {
      if (i === 0 || i === 2 || i === 3 || i === 5 || i === 6) ch.concat([ch[0] + 12]).forEach((m, k) => this.pluck(ctx, t + k * 0.012, m, sd * 1.4, i === 0 ? 0.22 : 0.15, 2200));
      if (i === 2 || i === 6) { this.hit(ctx, t, 0.05, 'bandpass', 1400, 3, 0.45); this.hit(ctx, t + 0.012, 0.05, 'bandpass', 1100, 3, 0.3); }
      else if (i % 2) this.hit(ctx, t, 0.03, 'bandpass', 800, 2, 0.08);
      if (i === 0 || i === 4) this.drum(ctx, t, 110, 60, 0.22, 0.6);
      if (i === 2 || i === 6) this.hit(ctx, t, 0.08, 'bandpass', 3000, 1, 0.12);
      if (i === 0) this.bass(ctx, t, root - 12, sd * 3);
      if (melOn) for (const n of mel) this.pluck(ctx, t, n.m, sd * (n.len + 1.5), 0.3, 3200);
    } else {
      // Cumbia: Güiro (lang – kurz), Bass auf 1 und 3, Akkordeon
      this.hit(ctx, t, i % 2 === 0 ? 0.16 : 0.05, 'bandpass', 3200, 2, i % 2 === 0 ? 0.2 : 0.14);
      if (i % 2) { this.hit(ctx, t, 0.06, 'bandpass', 700, 5, 0.14); this.accordion(ctx, t, ch[1] + 12, sd * 0.7, 0.07); this.accordion(ctx, t, ch[2] + 12, sd * 0.7, 0.06); }
      if (i === 2 || i === 6) this.drum(ctx, t, 180, 90, 0.12, 0.3);
      if (i === 0) this.bass(ctx, t, root - 12, sd * 2);
      if (i === 4) this.bass(ctx, t, root - 12 + 7, sd * 2);
      if (i === 7 && bar % 2) this.bass(ctx, t, root - 12 + 4, sd);
      if (melOn) for (const n of mel) { this.accordion(ctx, t, n.m, sd * n.len); if (C.live) this.pluck(ctx, t, n.m - 12, sd * n.len, 0.18); }
    }
  },
  // ---------- Musikbox ----------
  panel() {
    const w = Shop.word.bind(Shop), live = Bar.live(), j = S.bar.sess && S.bar.sess.juke, playing = j && j.until > Date.now() ? MUS_SONGS.find(x => x.id === j.id) : null;
    let h = '<div class="sh"><h2>' + w('La gramola') + '</h2><span class="tag">Musikbox</span><button class="sb" data-close aria-label="Schließen">✕</button></div>';
    if (live) h += '<p class="hint">' + w('Ahora hay música en directo.') + ' (Jetzt gibt es Livemusik – die Musikbox ist aus.)</p>';
    else if (playing) h += '<p class="hint">' + w('Suena: «' + playing.t + '»') + ' (' + MUS_STYLES[playing.style].es + ')</p>';
    h += '<p class="hint">Ein Lied kostet ' + fmtEUR(MUS_PRICE) + '. Danach spielt wieder das Abendprogramm.</p><div class="gram">';
    for (const k in MUS_STYLES) {
      const St = MUS_STYLES[k];
      h += '<div class="gst"><b>' + esc(St.es) + '</b><p>' + w(St.info[0]) + '<small>' + esc(St.info[1]) + '</small></p><div class="row">';
      h += MUS_SONGS.filter(x => x.style === k).map(x => '<button class="btn sec sm" data-song="' + x.id + '"' + (live || S.money < MUS_PRICE ? ' disabled' : '') + '>♪ ' + esc(x.t) + '</button>').join('');
      h += '</div></div>';
    }
    h += '</div><p class="hint">Alle Lieder sind für dieses Spiel erfunden und werden live im Browser erzeugt.</p>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('gramola');
    P.querySelectorAll('[data-song]').forEach(b => b.onclick = () => this.choose(b.dataset.song));
  },
  choose(id) {
    if (S.money < MUS_PRICE) { UI.toast('Du hast keine 50 Cent.'); return; }
    const sg = MUS_SONGS.find(x => x.id === id); if (!sg) return;
    Money.add(-MUS_PRICE); S.bar.songs++;
    const bars = MUS_BARS, dur = bars * 4 * 60 / MUS_STYLES[sg.style].bpm * 1000;
    Bar.sess.juke = { id, until: Date.now() + dur };
    Game.dirty = true; UI.closePanel();
    Voice.audio();
    Say.show('Suena «' + sg.t + '». ¡A bailar!', 'Es läuft „' + sg.t + '" (' + MUS_STYLES[sg.style].es + '). Auf zum Tanzen!', 'Tippe auf die Tanzfläche, um zu tanzen.');
  }
};

// ---------- Tanzen: Schritte auf Spanisch, im Takt drücken ----------
const DANCE_MOVES = {
  adelante: ['¡Paso adelante!', 'Schritt nach vorn!', '↑'], atras: ['¡Paso atrás!', 'Schritt zurück!', '↓'],
  izquierda: ['¡A la izquierda!', 'Nach links!', '←'], derecha: ['¡A la derecha!', 'Nach rechts!', '→'],
  vuelta: ['¡Vuelta!', 'Drehung!', '⟳'], palmas: ['¡Palmas!', 'Klatschen!', '👏']
};
const DANCE_ORDER = ['izquierda', 'adelante', 'atras', 'derecha', 'vuelta', 'palmas'];
const DANCE_POOL = { salsa: ['adelante', 'atras', 'vuelta', 'derecha', 'izquierda'], bachata: ['derecha', 'izquierda', 'vuelta', 'adelante'], rumba: ['palmas', 'vuelta', 'derecha', 'izquierda'], cumbia: ['derecha', 'izquierda', 'adelante', 'atras', 'vuelta'] };
const DANCE_KEYS = { ArrowUp: 'adelante', KeyW: 'adelante', ArrowDown: 'atras', KeyS: 'atras', ArrowLeft: 'izquierda', KeyA: 'izquierda', ArrowRight: 'derecha', KeyD: 'derecha', Space: 'vuelta', KeyV: 'vuelta', KeyP: 'palmas', KeyC: 'palmas' };
const DANCE_LEVELS = [['Fácil', 'Leicht', 4, 4], ['Normal', 'Mittel', 4, 2], ['Difícil', 'Schwer', 2, 2]];
const DANCE_CHEER = { valeria: ['¡Órale!', '¡Eso es!', '¡Qué padre!'], andres: ['¡Eso es!', '¡Olé!', '¡Vamos!'], lola: ['¡Venga!', '¡Olé!', '¡Muy bien!'], gen: ['¡Venga!', '¡Eso es!', '¡Muy bien!'] };
const DANCE_N = 12;
const Dance = {
  on: false, st: null, el: null,
  init() {
    if (this.el) return;
    const el = document.createElement('section'); el.id = 'dance'; el.hidden = true; el.setAttribute('aria-live', 'polite');
    el.innerHTML = '<div class="dhd"><img id="dcp" alt=""><div class="dwho"><b id="dcn"></b><small id="dsty"></small></div><span id="dsc"></span><button class="sb" id="dX" aria-label="Beenden">✕</button></div>' +
      '<div id="dbody"></div>';
    $('#app').appendChild(el); this.el = el;
    $('#dX').onclick = () => this.stop();
    window.addEventListener('keydown', e => {
      if (!this.on) return;
      if (e.code === 'Escape') { this.stop(); e.preventDefault(); e.stopImmediatePropagation(); return; }
      const m = DANCE_KEYS[e.code];
      if (m && this.st && this.st.phase === 'play') { if (!e.repeat) this.press(m); e.preventDefault(); e.stopImmediatePropagation(); return; }
      if ((e.code === 'Enter' || e.code === 'Space') && this.st && this.st.phase !== 'play') { const b = this.el.querySelector('[data-go]'); if (b) b.click(); e.preventDefault(); e.stopImmediatePropagation(); }
      else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyE', 'KeyM'].includes(e.code)) e.stopImmediatePropagation();
    }, true);
  },
  callerInfo(c) {
    if (c && NPCS[c]) return { name: NPCS[c].name, img: Game.portrait('npc:' + c, NPCS[c].look), k: DANCE_CHEER[c] ? c : 'gen' };
    return { name: 'Lola', img: Game.portrait('npc:lola', NPCS.lola.look), k: 'lola' };
  },
  start(o) {
    this.init();
    if (!Mus.style() && !o.style) return;
    const p = Game.player, M = Game.M;
    Pop.hide(); Say.hide(); Game.stopWalking(); Game.marker = null; Game.standUp();
    const st = this.st = { style: o.style || Mus.style(), caller: o.caller || 'lola', partner: o.partner || null, phase: 'intro', lvl: S.bar.dance.lvl != null ? S.bar.dance.lvl : (S.bar.dance.n ? 1 : 0), p0: { x: p.x, y: p.y, dir: p.dir } };
    // Aufstellung auf der Tanzfläche
    p.x = 15 * T + 8; p.y = 9 * T + 12; p.sy = p.y; p.dir = st.partner ? 3 : (st.caller === 'valeria' && Bar.salsa() ? 2 : 0);
    if (st.partner) { const n = st.partner; st.n0 = { x: n.x, y: n.y, dir: n.dir }; n.inDance = true; n.x = 16 * T + 8; n.y = 9 * T + 12; n.sy = n.y; n.dir = 1; n.sit = false; }
    Game.lastTile = Game.tileIndex(p.x, p.y);
    this.on = true; this.el.hidden = false; $('#hud').hidden = true; $('#prompt').hidden = true; $('#act').hidden = true;
    const C = this.callerInfo(st.caller);
    $('#dcp').src = C.img; $('#dcn').textContent = C.name; $('#dsty').textContent = MUS_STYLES[st.style].es; $('#dsc').textContent = '';
    this.intro();
    void M;
  },
  intro() {
    const st = this.st, w = Shop.word.bind(Shop), St = MUS_STYLES[st.style];
    let h = '<p class="dinfo">' + w(St.info[0]) + '<small>' + esc(St.info[1]) + '</small></p>';
    h += '<p class="hint">' + esc(this.callerInfo(st.caller).name) + ' sagt die Schritte auf Spanisch an. Drück den passenden Knopf, wenn das Zeichen die Linie erreicht – im Takt der Musik.' + (UI.touch ? '' : ' Tasten: Pfeile/WASD, Leertaste = Drehung, P = Klatschen.') + '</p>';
    h += '<div class="dmoves">' + DANCE_ORDER.filter(m => DANCE_POOL[st.style].includes(m)).map(m => '<span><b>' + DANCE_MOVES[m][2] + '</b>' + w(DANCE_MOVES[m][0]) + '<small>' + esc(DANCE_MOVES[m][1]) + '</small></span>').join('') + '</div>';
    h += '<div class="row dlv">' + DANCE_LEVELS.map((L, i) => '<button class="btn sm' + (i === st.lvl ? '' : ' sec') + '" data-lv="' + i + '">' + L[0] + '<small>' + L[1] + '</small></button>').join('') + '</div>';
    h += '<div class="row"><button class="btn" data-go="1">¡A bailar! ▸<small>Los geht\'s</small></button></div>';
    this.body(h);
    this.el.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { st.lvl = +b.dataset.lv; S.bar.dance.lvl = st.lvl; this.intro(); });
    this.el.querySelector('[data-go]').onclick = () => this.play();
  },
  body(h) { $('#dbody').innerHTML = h; },
  play() {
    const st = this.st, L = DANCE_LEVELS[st.lvl], pool = DANCE_POOL[st.style], r = seeded(Date.now() % 100000);
    st.phase = 'play'; st.score = 0; st.ok = 0; st.fb = '';
    const b0 = Math.ceil(Mus.beat() / 4) * 4 + 4; // ab dem übernächsten Takt
    st.moves = [];
    let last = null;
    for (let i = 0; i < DANCE_N; i++) { let m; do m = pool[Math.floor(r() * pool.length)]; while (m === last && pool.length > 2); last = m; st.moves.push({ m, tb: b0 + L[3] + i * L[2], st: 'pend' }); }
    st.lead = L[3]; st.end = st.moves[DANCE_N - 1].tb + 2;
    let h = '<div id="dcall"><span class="dc"></span><small class="dcd"></small></div><div class="dlane"><i class="dline"></i><div id="dnotes"></div><i id="dbeat"></i></div><div id="dfb"></div>';
    h += '<div class="dkeys">' + DANCE_ORDER.map(m => '<button class="db" data-mv="' + m + '"' + (pool.includes(m) ? '' : ' disabled') + ' aria-label="' + esc(DANCE_MOVES[m][1]) + '"><b>' + DANCE_MOVES[m][2] + '</b></button>').join('') + '</div>';
    this.body(h);
    this.el.querySelectorAll('[data-mv]').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); this.press(b.dataset.mv); b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 140); }));
    st.callShown = -1;
    $('#dsc').textContent = '0';
  },
  press(m) {
    const st = this.st; if (!st || st.phase !== 'play') return;
    const bd = Mus.beatDur(), b = Mus.beat();
    let best = null;
    for (const x of st.moves) if (x.st === 'pend') { const dt = Math.abs(b - x.tb) * bd; if (dt <= 0.45 && (!best || dt < best.dt)) best = { x, dt }; }
    if (!best) { this.fb('¡Espera al ritmo!', 'Warte auf den Takt!', 'early'); return; }
    const x = best.x;
    if (x.m !== m) { x.st = 'miss'; this.fb('¡Uy! Era «' + DANCE_MOVES[x.m][0].replace(/[¡!]/g, '') + '».', 'Hoppla! Es war „' + DANCE_MOVES[x.m][1] + '".', 'bad'); }
    else if (best.dt <= 0.18) { x.st = 'hit'; st.score += 2; st.ok++; this.fb('¡Perfecto!', 'Perfekt!', 'good'); x.anim = this.now(); }
    else { x.st = 'hit'; st.score += 1; st.ok++; this.fb('¡Bien!', 'Gut!', 'ok'); x.anim = this.now(); }
    $('#dsc').textContent = st.score;
  },
  now() { return Mus.now(); },
  fb(es, de, cls) { const f = $('#dfb'); if (!f) return; f.className = cls || ''; f.innerHTML = Shop.word(es) + '<small>' + esc(de) + '</small>'; },
  update(dt) {
    if (!this.on || !this.st) return;
    const st = this.st, p = Game.player, b = Mus.beat(), bd = Mus.beatDur();
    if (Game.mapId !== 'bar') { this.stop(true); return; }
    // Figuren im Takt
    const bi = Math.floor(b), act = st.phase === 'play' ? st.moves.find(x => Math.abs(b - x.tb) < 0.6 && x.st !== 'miss') : null;
    const base = { x: 15 * T + 8, y: 9 * T + 12 };
    let ox = 0, oy = 0, dir = st.partner ? 3 : p.dir;
    if (act && act.st === 'hit') {
      const f = clamp(1 - Math.abs(b - act.tb) / 0.6, 0, 1);
      if (act.m === 'izquierda') ox = -4 * f; else if (act.m === 'derecha') ox = 4 * f; else if (act.m === 'adelante') oy = -3 * f; else if (act.m === 'atras') oy = 3 * f;
      else if (act.m === 'vuelta') dir = [0, 3, 2, 1][Math.floor((b - act.tb + 0.6) * 6) % 4];
    }
    p.x = base.x + ox; p.y = base.y + oy; p.sy = p.y; p.dir = dir; p.fr = (bi & 1) ? 1 : 2;
    if (act && act.st === 'hit' && act.m === 'palmas') p.fr = 0;
    const n = st.partner;
    if (n) { n.x = 16 * T + 8 + ox; n.y = 9 * T + 12 + oy; n.sy = n.y; n.dir = act && act.st === 'hit' && act.m === 'vuelta' ? (dir + 2) % 4 : 1; n.fr = (bi & 1) ? 2 : 1; }
    if (st.phase !== 'play') return;
    // Ansage und Zeichen auf der Bahn
    const lead = st.lead, nextI = st.moves.findIndex(x => x.tb - lead <= b + 0.01 && x.tb + 0.6 > b);
    if (nextI >= 0 && nextI !== st.callShown) {
      st.callShown = nextI;
      const m = st.moves[nextI].m, C = this.callerInfo(st.caller), cheer = nextI && nextI % 4 === 0 ? DANCE_CHEER[C.k][nextI % 3] + ' ' : '';
      const c = this.el.querySelector('.dc'); if (c) c.innerHTML = Shop.word(cheer + DANCE_MOVES[m][0]);
      const d = this.el.querySelector('.dcd'); if (d) d.textContent = S.settings.deHints ? DANCE_MOVES[m][1] : '';
      if (S.settings.tts && Voice.say && nextI % 2 === 0) Voice.say(DANCE_MOVES[m][0].replace(/[¡!]/g, ''), { rate: 1.1 });
    }
    const notes = $('#dnotes');
    if (notes) {
      let h = '';
      for (const x of st.moves) {
        const rel = (x.tb - b) / (lead + 1); if (rel > 1 || rel < -0.15) continue;
        h += '<span class="dnote ' + x.st + '" style="left:' + (8 + rel * 88).toFixed(1) + '%">' + DANCE_MOVES[x.m][2] + '</span>';
      }
      notes.innerHTML = h;
    }
    const bt = $('#dbeat'); if (bt) bt.className = (b - bi) < 0.18 ? 'on' : '';
    for (const x of st.moves) if (x.st === 'pend' && (b - x.tb) * bd > 0.45) { x.st = 'miss'; this.fb('¡Tarde!', 'Zu spät!', 'bad'); }
    if (b > st.end) this.finish();
    void dt;
  },
  finish() {
    const st = this.st, s = st.score, stars = s >= 20 ? 3 : s >= 14 ? 2 : s >= 8 ? 1 : 0, w = Shop.word.bind(Shop);
    st.phase = 'end';
    const D = S.bar.dance;
    if (stars) D.n++;
    D.best[st.style] = Math.max(D.best[st.style] || 0, stars);
    const sess = Bar.sess, k = st.partner ? st.partner.id : st.caller;
    if (stars && BAR_GUESTS.includes(k)) { sess.danced = sess.danced || {}; if (!sess.danced[k]) { sess.danced[k] = 1; Vec.addPts(k, 1); } }
    Game.dirty = true; UI.updateHud();
    const C = [['¡Hay que practicar un poco más!', 'Da musst du noch ein bisschen üben!'], ['¡Nada mal!', 'Gar nicht schlecht!'], ['¡Qué bien bailas!', 'Wie gut du tanzt!'], ['¡Bailas de maravilla! ¡Eres un[|a] artista!', 'Du tanzt wunderbar! Du bist ein Star!']][stars];
    let h = '<div class="dend"><div class="stars">' + [0, 1, 2].map(i => '<i' + (i < stars ? ' class="on"' : '') + '>★</i>').join('') + '</div><b>' + s + ' / ' + DANCE_N * 2 + '</b>';
    h += '<p>' + w(fill(C[0])) + '<small>' + esc(C[1]) + '</small></p></div>';
    h += '<div class="row"><button class="btn sec" data-again="1">Otra vez<small>Noch mal</small></button><button class="btn" data-go="1">Terminar ✓<small>Fertig</small></button></div>';
    this.body(h);
    this.el.querySelector('[data-again]').onclick = () => this.play();
    this.el.querySelector('[data-go]').onclick = () => this.stop();
    if (stars) for (let i = 0; i < 4; i++) fxAdd(Game.M, 'heart', Game.player.x - 3 + Math.random() * 8, Game.player.y - 26, { vz: 12 + i * 4, vx: (Math.random() - 0.5) * 8, life: 1.4 + i * 0.15, max: 1.6 });
  },
  stop(quiet) {
    if (!this.on) return;
    const st = this.st, p = Game.player;
    this.on = false; this.el.hidden = true;
    if (!Game.title && !Dlg.active) $('#hud').hidden = false;
    if (p) { p.x = 15 * T + 8; p.y = 11 * T + 12; p.sy = p.y; p.dir = 0; p.fr = 0; Game.lastTile = Game.tileIndex(p.x, p.y); }
    if (st && st.partner) { const n = st.partner; n.inDance = false; n.pk = null; if (Game.M) Vec.apply(Game.M, true); }
    this.st = null;
    UI.refreshControls && UI.refreshControls();
    if (!quiet) Game.save();
  }
};

Bar.danceTexts = () => {
  const t = [];
  for (const k in MUS_STYLES) t.push(MUS_STYLES[k].es, MUS_STYLES[k].info[0]);
  for (const s of MUS_SONGS) t.push(s.t, 'Suena «' + s.t + '». ¡A bailar!', 'Suena: «' + s.t + '»');
  for (const k in DANCE_MOVES) { t.push(DANCE_MOVES[k][0], 'Era «' + DANCE_MOVES[k][0].replace(/[¡!]/g, '') + '».'); for (const c in DANCE_CHEER) for (const x of DANCE_CHEER[c]) t.push(x + ' ' + DANCE_MOVES[k][0]); }
  DANCE_LEVELS.forEach(L => t.push(L[0]));
  t.push('La gramola', 'Ahora hay música en directo.', '¡Espera al ritmo!', '¡Perfecto!', '¡Bien!', '¡Tarde!', '¡Uy!', '¡A bailar!', 'Otra vez', 'Terminar', '¡Hay que practicar un poco más!', '¡Nada mal!', '¡Qué bien bailas!', '¡Bailas de maravilla! ¡Eres un artista!', '¡Bailas de maravilla! ¡Eres una artista!');
  return t;
};
