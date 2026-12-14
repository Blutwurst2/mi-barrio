'use strict';
// =====================================================================
// Bibliothek: Ausweis, Regale, Lesemodus (Vorlesen, DE pro Satz,
// Schriftgröße), Fragen, Stempel, Geschenk und eigene Texte
// =====================================================================
const LEVELS = ['A1', 'A2', 'B1', 'B2'];
const LEVEL_DE = { A1: 'Einstieg', A2: 'Grundlagen', B1: 'Mittelstufe', B2: 'Fortgeschritten', C1: 'sehr anspruchsvoll' };
const READ_RATES = [[0.7, 'langsam'], [0.9, 'normal'], [1.08, 'schnell']];
function libState() { return { card: null, welcomed: false, read: {}, prog: {}, gift: false, font: 1, rate: 0.9, de: false, mtab: 'barrio', mf: {}, plays: {}, mp3: {}, aspd: 1 }; }
const wordCount = s => (String(s).match(WORD_RE) || []).length;
const readMin = n => Math.max(1, Math.round(n / 70)); // Lernende lesen langsam
const libWord = (t, cls) => Shop.word(t, cls);
const libHead = (es, de, extra) => '<div class="sh"><h2>' + libWord(es) + '</h2>' + (de ? '<span class="tag">' + esc(de) + '</span>' : '') + (extra || '') + '<button class="sb" data-close aria-label="Schließen">✕</button></div>';

const Library = {
  stamps() { return READINGS.filter(r => S.lib.read[r.id] && S.lib.read[r.id].ok).length; },
  questCount() { return (S.lib && S.lib.card ? 1 : 0) + (S.lib && this.stamps() ? 1 : 0); },
  carmen() { const M = World.get('biblio'); return M.npcs.find(n => n.id === 'carmen'); },
  // ---------- Carmen ----------
  carmenStart() {
    const L = S.lib;
    if (!S_met('carmen')) return 'c0';
    if (!L.card) return 'cform';
    if (!L.welcomed) return 'c2';
    if (this.stamps() >= 3 && !L.gift) return 'gift';
    return 'again';
  },
  carmenOpts(more) {
    return [
      { t: '¿Me recomienda un libro?', d: 'Können Sie mir ein Buch empfehlen?', go: 'rec' },
      { t: '¿Cuántos sellos tengo?', d: 'Wie viele Stempel habe ich?', go: 'sellos' },
      { t: '¿Puedo leer mis propios textos?', d: 'Kann ich meine eigenen Texte lesen?', go: 'mis' },
      { t: '¿Tienen también música?', d: 'Haben Sie auch Musik?', go: 'musica' },
      { t: more ? 'No, nada más. ¡Hasta luego!' : 'Nada, gracias. ¡Hasta luego!', d: more ? 'Nein, nichts weiter. Bis später!' : 'Nichts, danke. Bis später!', go: 'bye' }
    ];
  },
  welcome() { S.lib.welcomed = true; S.tmp.v = { nivel: S.lib.card.lvl }; Dlg.after = () => this.cardPanel(); },
  // nächstes ungelesenes Buch, beginnend beim eigenen Niveau
  next(lvl) {
    const i = Math.max(0, LEVELS.indexOf(lvl)), order = LEVELS.slice(i).concat(LEVELS.slice(0, i));
    for (const L of order) { const r = READINGS.find(x => x.lvl === L && !this.isRead(x.id)); if (r) return r; }
    return null;
  },
  isRead(id) { return !!(S.lib.read[id] && S.lib.read[id].ok); },
  recES() {
    const r = this.next(S.lib.card ? S.lib.card.lvl : 'A2'); S.tmp.rec = r ? r.id : null;
    return r ? 'Le recomiendo «' + r.title + '». Está en la estantería del nivel ' + r.lvl + '.' : '¡Ya ha leído todos nuestros libros! Pronto llegan más.';
  },
  recDe() { const r = readingById(S.tmp.rec); return r ? 'Ich empfehle Ihnen „' + r.titleDe + '". Es steht im Regal für Niveau ' + r.lvl + '.' : 'Sie haben schon alle unsere Bücher gelesen! Bald kommen neue.'; },
  stampsES() {
    const n = this.stamps();
    if (!n) return 'Todavía no tiene ningún sello. Lea un libro y conteste las preguntas del final.';
    return (n === 1 ? 'Tiene un sello.' : 'Tiene ' + numES(n) + ' sellos.') + (n < 3 ? ' Con tres sellos hay una sorpresa.' : ' ¡Enhorabuena!');
  },
  stampsDe() {
    const n = this.stamps();
    if (!n) return 'Sie haben noch keinen Stempel. Lesen Sie ein Buch und beantworten Sie die Fragen am Ende.';
    return 'Sie haben ' + (n === 1 ? 'einen Stempel.' : n + ' Stempel.') + (n < 3 ? ' Mit drei Stempeln gibt es eine Überraschung.' : ' Herzlichen Glückwunsch!');
  },
  // Pfeil über dem Regal (nächstes Buch oder bestimmtes Regal)
  point(lvl) {
    const M = Game.M; if (!M) return;
    if (!lvl) { const r = this.next(S.lib.card ? S.lib.card.lvl : 'A2'); lvl = r ? r.lvl : null; }
    const it = lvl && M.inter.find(i => i.lib === lvl);
    if (it) Game.hl = { x: it.x, y: it.rect ? it.rect[1] - 3 : it.y - 20, t: 9 };
  },
  giveGift() {
    if (S.lib.gift) return;
    S.lib.gift = true;
    S.items.push({ id: 'cuentos', es: 'el libro «Cuentos del barrio»', de: 'das Buch „Geschichten aus dem Viertel" – ein Geschenk von Carmen. Es kommt später in deine Wohnung.', ts: Date.now() });
    UI.toast('Geschenk: „Cuentos del barrio" liegt jetzt in deiner Tasche.');
    Game.save();
  },
  needCard() {
    let h = libHead('El carné de biblioteca', 'Bibliotheksausweis');
    h += '<div class="empty"><p>' + libWord('Para leer, necesitas el carné de la biblioteca.') + '</p><p class="hint">Zum Lesen brauchst du einen Bibliotheksausweis. Carmen an der Ausleihe macht ihn dir – kostenlos.</p><div class="row"><button class="btn" data-go>Zu Carmen ▸</button></div></div>';
    const P = UI.panel(h);
    P.querySelector('[data-go]').onclick = () => { UI.closePanel(); const it = Game.M.inter.find(i => i.kind === 'npc' && i.id === 'carmen'); if (it) Game.walkTo(it); };
  },
  // ---------- Formular für den Ausweis ----------
  form() {
    const addrs = ['Calle Mayor, 12', 'Calle de las Flores, 7', 'Plaza de la Fuente, 3'], f = { addr: null, lvl: null, ink: 0 };
    const lab = (es, de) => '<div class="fl2">' + libWord(es) + '<small>' + esc(de) + '</small></div>';
    let h = libHead('Solicitud de carné', 'Antrag');
    h += '<p class="hint">Füll das Formular aus. Tippe auf die spanischen Wörter, wenn du etwas nicht verstehst.</p><div class="form">';
    h += lab('Nombre', 'Name') + '<input id="fName" maxlength="24" autocomplete="off">';
    h += lab('Dirección', 'Adresse') + '<div class="chips" data-k="addr">' + addrs.map(a => '<button data-v="' + esc(a) + '">' + esc(a) + '</button>').join('') + '</div>';
    h += lab('Nivel de español', 'Dein Spanischniveau') + '<div class="chips" data-k="lvl">' + LEVELS.map(l => '<button data-v="' + l + '">' + l + '<small>' + LEVEL_DE[l] + '</small></button>').join('') + '</div>';
    h += lab('Firma', 'Unterschrift – mit Finger oder Maus') + '<div class="sigw"><canvas id="fSig" width="560" height="150"></canvas><button class="lnk" id="fClr">' + 'Borrar' + '</button></div>';
    h += '</div><p class="fmsg" id="fMsg"></p><div class="row"><button class="btn" id="fOk">Enviar ▸</button><span class="hint" style="align-self:center">Abschicken</span></div>';
    h += '<p class="hint">Die Unterschrift wird nicht gespeichert – sie gehört nur zum Spiel.</p>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
    const name = P.querySelector('#fName'); name.value = S.name || '';
    P.querySelectorAll('.chips').forEach(c => c.querySelectorAll('button').forEach(b => b.onclick = () => { f[c.dataset.k] = b.dataset.v; c.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); }));
    // Unterschrift zeichnen
    const cv = P.querySelector('#fSig'), g = cv.getContext('2d');
    g.lineWidth = 4; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#1f3f88';
    let last = null;
    const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
    cv.onpointerdown = e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); last = pt(e); };
    cv.onpointermove = e => { if (!last) return; const p = pt(e); g.beginPath(); g.moveTo(last[0], last[1]); g.lineTo(p[0], p[1]); g.stroke(); f.ink += Math.hypot(p[0] - last[0], p[1] - last[1]); last = p; };
    cv.onpointerup = cv.onpointercancel = () => { last = null; };
    P.querySelector('#fClr').onclick = () => { g.clearRect(0, 0, cv.width, cv.height); f.ink = 0; };
    const msg = t => { P.querySelector('#fMsg').textContent = t; };
    P.querySelector('#fOk').onclick = () => {
      const nm = name.value.trim();
      if (!nm) return msg('Trag bitte deinen Namen ein (Nombre).');
      if (!f.addr) return msg('Wähle deine Adresse (Dirección).');
      if (f.addr !== 'Calle de las Flores, 7') return msg('Hmm … wohnst du wirklich dort? Deine Wohnung ist in der Calle de las Flores, Hausnummer 7.');
      if (!f.lvl) return msg('Wähle dein Spanischniveau (Nivel de español). Du kannst später jedes Regal lesen.');
      if (f.ink < 60) return msg('Unterschreib bitte im Feld „Firma".');
      S.lib.card = { no: String(1000 + Math.floor(Math.random() * 9000)), name: nm, addr: f.addr, lvl: f.lvl, ts: Date.now() };
      Game.save(); UI.closePanel(); UI.updateHud();
      Dlg.start('carmen', this.carmen());
    };
  },
  // ---------- Ausweis mit Stempeln ----------
  cardPanel() {
    const c = S.lib.card; if (!c) return;
    const done = READINGS.filter(r => this.isRead(r.id)).sort((a, b) => S.lib.read[a.id].ts - S.lib.read[b.id].ts);
    let h = libHead('Carné de biblioteca', 'Bibliotheksausweis');
    h += '<div class="carne"><div class="ch"><b>BIBLIOTECA MUNICIPAL</b><span>' + libWord('Carné de lector') + '</span></div><div class="cb"><img alt="" src="' + Game.portrait('me', S.look) + '"><dl>';
    for (const [es, v] of [['Nombre', c.name], ['Dirección', c.addr], ['Nivel', c.lvl], ['Número', c.no]]) h += '<dt>' + libWord(es) + '</dt><dd>' + esc(v) + '</dd>';
    h += '</dl></div><div class="cf"><span class="sig">' + esc(c.name) + '</span><small>' + libWord('Firma') + '</small></div></div>';
    h += '<h3>' + libWord('Sellos') + ' · ' + done.length + '/' + READINGS.length + '</h3><div class="stamps">';
    for (let i = 0; i < READINGS.length; i++) {
      const r = done[i];
      if (r) { const d = new Date(S.lib.read[r.id].ts); h += '<div class="st on" style="--r:' + ((i * 37) % 13 - 6) + 'deg" title="' + esc(r.title) + '"><b>LEÍDO</b><span>' + r.lvl + '</span><small>' + d.getDate() + '/' + (d.getMonth() + 1) + '</small></div>'; }
      else h += '<div class="st' + (i === 2 ? ' gift' : '') + '">' + (i === 2 ? (S.lib.gift ? '✓' : '🎁') : i + 1) + '</div>';
    }
    h += '</div><p class="hint">' + (S.lib.gift ? 'Carmens Geschenk hast du schon bekommen. Lies weiter – jedes Buch gibt einen Stempel.' : 'Lies ein Buch und beantworte die Fragen am Ende: Dafür gibt es einen Stempel. Nach drei Stempeln hat Carmen eine Überraschung für dich.') + '</p>';
    UI.panel(h).querySelector('.sheet').classList.add('libs');
  },
  // ---------- Regal ----------
  shelf(key) {
    if (!S.lib.card) { this.needCard(); return; }
    if (key === 'mis') { MyTexts.panel(); return; }
    if (key === 'musica') { Music.panel(); return; }
    const press = key === 'prensa';
    const list = press ? READINGS.filter(r => r.kind === 'noticia' || r.kind === 'opinion') : READINGS.filter(r => r.lvl === key);
    let h = libHead(press ? 'Los periódicos' : 'Libros de nivel ' + key, press ? 'Zeitungen' : 'Niveau ' + key + ' · ' + LEVEL_DE[key]);
    h += '<p class="hint">' + (press ? 'Zeitungsartikel aus dem Viertel. ' : '') + 'Tippe auf einen Titel für die Übersetzung oder auf „Lesen".</p><div class="books">';
    for (const r of list) h += this.bookRow(r);
    h += '</div>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
    P.querySelectorAll('[data-read]').forEach(b => b.onclick = () => Reader.open(Reader.fromReading(readingById(b.dataset.read))));
  },
  bookRow(r) {
    const n = r.p.flat().reduce((a, s) => a + wordCount(s[0]), 0), pg = S.lib.prog[r.id], read = this.isRead(r.id);
    const st = read ? '<span class="bst ok">' + libWord('Leído') + ' ✓</span>' : pg != null ? '<span class="bst">Seite ' + (pg + 1) + '</span>' : '<span class="bst new">' + libWord('Nuevo') + '</span>';
    return '<div class="book"><i class="spine" style="background:' + LEVEL_COL[r.lvl] + '">' + r.lvl + '</i><div class="bi">' + libWord(r.title, 'bt') + '<small>' + esc(r.titleDe) + ' · ' + libWord(TEXT_KINDS[r.kind][0]) + ' (' + TEXT_KINDS[r.kind][1] + ') · ' + n + ' Wörter · ca. ' + readMin(n) + ' Min.</small>' + st + '</div><button class="btn' + (read ? ' sec' : '') + '" data-read="' + r.id + '">' + (read ? 'Nochmal' : pg != null ? 'Weiter ▸' : 'Lesen ▸') + '</button></div>';
  },
  // Quiz bestanden
  passed(id, score) {
    const was = this.isRead(id);
    S.lib.read[id] = { ok: true, ts: was ? S.lib.read[id].ts : Date.now(), score };
    delete S.lib.prog[id];
    Game.save(); UI.updateHud();
    return !was;
  }
};

// =====================================================================
// Lesemodus
// =====================================================================
const Reader = {
  doc: null, sents: [], pages: [], page: 0, mode: 'read', playing: false, cur: -1, tok: 0, qs: null, qi: 0, ok: 0, keyH: null, abox: false,
  fromReading(r) { return { id: r.id, title: r.title, titleDe: r.titleDe, lvl: r.lvl, kind: r.kind, paras: r.p.map(pa => pa.map(([es, de]) => ({ es, de }))), q: r.q }; },
  open(doc) {
    this.halt();
    this.doc = doc; this.mode = 'read'; this.abox = false; this.sinfo = null;
    if (doc.song) { S.lib.plays[doc.id] = (S.lib.plays[doc.id] || 0) + 1; Game.dirty = true; }
    this.sents = []; doc.paras.forEach((pa, pi) => pa.forEach(s => this.sents.push({ es: s.es, de: s.de || '', pi, who: s.who || '' })));
    this.paginate();
    const saved = doc.own ? doc.page : S.lib.prog[doc.id];
    this.page = clamp(saved || 0, 0, this.pages.length - 1);
    this.cur = -1;
    this.render();
    // eigene Audiodatei zum Lied (IndexedDB) nachladen
    if (doc.song) SongAudio.load(doc.id).then(r => { if (r && this.doc === doc && this.mode === 'read' && !$('#panel').hidden) this.render(); });
    if (!this.keyH) { this.keyH = e => { if (!this.doc || $('#panel').hidden || /INPUT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'ArrowRight') this.go(1); if (e.key === 'ArrowLeft') this.go(-1); }; addEventListener('keydown', this.keyH); }
  },
  // Seiten: ganze Sätze, möglichst ganze Absätze; kleinere Schrift = mehr Text pro Seite
  paginate() {
    if (this.doc && this.doc.song) { this.pages = [[0, this.sents.length - 1]]; return; }
    const budget = [150, 115, 85, 62][S.lib.font] || 115, out = [];
    let start = 0, n = 0;
    for (let i = 0; i < this.sents.length; i++) {
      const w = this.doc.song ? 7 : wordCount(this.sents[i].es), newPara = i > start && this.sents[i].pi !== this.sents[i - 1].pi;
      const paraW = newPara ? this.sents.filter(s => s.pi === this.sents[i].pi).reduce((a, s) => a + (this.doc.song ? 7 : wordCount(s.es)), 0) : 0;
      if (i > start && (n + w > budget || (newPara && n > budget * 0.6 && n + paraW > budget))) { out.push([start, i - 1]); start = i; n = 0; }
      n += w;
    }
    if (start < this.sents.length) out.push([start, this.sents.length - 1]);
    this.pages = out.length ? out : [[0, -1]];
  },
  render() {
    const d = this.doc, [a, b] = this.pages[this.page], last = this.page === this.pages.length - 1, L = S.lib;
    let h = libHead(d.title, d.lvl ? (d.own ? '≈ ' : '') + d.lvl : '');
    if (d.song && (d.artist || d.genre)) h += '<p class="rart">' + discHTML(d.col) + '<span>' + esc([d.artist, d.genre].filter(Boolean).join(' · ')) + (d.titleDe ? '<small>' + esc(d.titleDe) + '</small>' : '') + '</span></p>';
    // Lieder mit eigener Audiodatei: Player statt Vorlesen
    const au = d.song && SongAudio.has(d.id), deOk = !d.own || !!(d.song && d.info);
    h += '<div class="rbar' + (au && SongAudio.sync ? ' syncing' : '') + '">' + (au ? SongAudio.barHTML(d) : '');
    if (Voice.ok() && !au) h += '<button class="btn sec" id="rPlay">' + (this.playing ? '⏸ Pause' : '▶ Vorlesen') + '</button><div class="seg" id="rRate">' + READ_RATES.map(([r, l]) => '<button data-r="' + r + '" aria-pressed="' + (Math.abs(L.rate - r) < 0.01) + '">' + l + '</button>').join('') + '</div>';
    h += '<div class="seg"><button id="rDe" aria-pressed="' + (!!L.de && deOk) + '"' + (deOk ? '' : ' title="Automatische Übersetzung kommt mit dem KI-Modus (Block 9)"') + '>DE</button></div><div class="seg"><button id="rSm" aria-label="Schrift kleiner">A−</button><button id="rLg" aria-label="Schrift größer">A+</button></div>';
    if (d.song) h += '<div class="seg"><button id="rMp3" aria-pressed="' + (this.abox || !!SongAudio.sync) + '" title="Eigene Audiodatei (MP3) und Karaoke-Zeiten">♪ MP3</button></div>';
    h += '</div>';
    if (d.song && (this.abox || SongAudio.sync)) h += SongAudio.boxHTML(d);
    if (d.song && d.info && this.page === 0) h += '<details class="sinfo"' + ((this.sinfo != null ? this.sinfo : !(Library.isRead(d.id) || d.done)) ? ' open' : '') + '><summary>Sobre la canción <small>Über das Lied</small></summary>' + esBlock(d.info, !!L.de) + '</details>';
    h += '<div class="rpage f' + L.font + (L.de && !d.own ? ' de' : '') + (d.song ? ' song' : '') + (d.film ? ' film' : '') + '">';
    let pi = -1;
    for (let i = a; i <= b; i++) {
      const s = this.sents[i];
      if (s.pi !== pi) { if (pi >= 0) h += '</p>'; const cho = d.cho && d.cho.includes(s.pi); h += cho ? '<p class="cho"><span class="chol">' + libWord('Estribillo') + '</span>' : '<p>'; pi = s.pi; }
      if (s.who) h += '<b class="who">' + esc(s.who) + '</b>';
      h += '<span class="sn' + (i === this.cur ? ' cur' : '') + '" data-s="' + i + '" data-ctx="' + esc(s.es) + '" data-de="' + esc(s.de) + '">' + (d.song ? SongAudio.ltHTML(d, i) : '') + wordsHTML(s.es) + '</span>';
      if (L.de && !d.own) h += '<span class="sde">' + esc(s.de) + '</span>';
      h += ' ';
    }
    if (pi >= 0) h += '</p>';
    h += '</div><div class="rnav"><button class="sb" id="rPrev" aria-label="Vorige Seite"' + (this.page ? '' : ' disabled') + '>◀</button><span>Seite ' + (this.page + 1) + ' von ' + this.pages.length + '</span>';
    if (!last) h += '<button class="sb" id="rNext" aria-label="Nächste Seite">▶</button>';
    else if (d.q) h += '<button class="btn" id="rQuiz">Fragen ▸</button>';
    else h += '<button class="btn" id="rDone">Fertig ✓</button>';
    h += '</div>';
    if (this.page === 0 && !d.own && d.song && !(S.stats.songTip > 1)) { h += '<p class="hint">Tippe auf ein Wort für die Übersetzung · lange drücken oder ziehen für Satzteile · „DE" zeigt jede Zeile auf Deutsch · „Vorlesen" liest Zeile für Zeile (singen kann die Stimme leider nicht) · „♪ MP3" spielt deine eigene Aufnahme mit Karaoke.</p>'; S.stats.songTip = (S.stats.songTip || 0) + 1; }
    else if (this.page === 0 && !d.own && !(S.stats.readTip > 2)) { h += '<p class="hint">Tippe auf ein Wort für die Übersetzung · lange drücken oder ziehen für Satzteile · „DE" zeigt jeden Satz auf Deutsch.</p>'; S.stats.readTip = (S.stats.readTip || 0) + 1; }
    if (d.own && this.page === 0) h += '<p class="hint">Unbekannte Wörter: antippen und eine eigene Übersetzung eintragen – sie landet direkt im Vokabelheft.</p>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('reader');
    const on = (id, fn) => { const el = P.querySelector(id); if (el) el.onclick = fn; };
    on('#rPlay', () => this.playing ? this.pause() : this.play());
    P.querySelectorAll('#rRate button').forEach(x => x.onclick = () => { L.rate = +x.dataset.r; Game.save(); P.querySelectorAll('#rRate button').forEach(y => y.setAttribute('aria-pressed', y === x)); if (this.playing) this.speakCur(); });
    on('#rDe', () => {
      if (!deOk) { UI.toast('Automatische Übersetzung kommt mit dem KI-Modus (Block 9).'); return; }
      L.de = !L.de; Game.save(); this.render();
      if (d.own && L.de) UI.toast('Deutsch gibt es hier nur für die Infos – die Liedzeilen übersetzt später der KI-Modus (Block 9).');
    });
    on('#rSm', () => this.font(-1)); on('#rLg', () => this.font(1));
    on('#rPrev', () => this.go(-1)); on('#rNext', () => this.go(1));
    on('#rQuiz', () => this.quiz());
    on('#rDone', () => this.ownDone());
    on('#rMp3', () => { if (SongAudio.sync) return; this.abox = !this.abox; this.render(); });
    P.querySelector('[data-close]').onclick = () => { this.halt(); UI.closePanel(); };
    // Wort antippen hält das Vorlesen bzw. das Lied an (sonst würde die Wortausgabe den Satz abbrechen)
    P.querySelector('.rpage').addEventListener('pointerdown', e => { if (!e.target.closest('.w')) return; if (this.playing) this.pause(); if (SongAudio.playing() && !SongAudio.sync) SongAudio.pause(); });
    const si = P.querySelector('.sinfo'); if (si) si.ontoggle = () => { this.sinfo = si.open; };
    if (d.song) SongAudio.bind(P, d);
    const c = P.querySelector('.sn.cur'); if (c) c.scrollIntoView({ block: 'nearest' });
  },
  go(k) {
    if (this.mode !== 'read') return;
    const p = clamp(this.page + k, 0, this.pages.length - 1); if (p === this.page) return;
    this.page = p; this.saveProg();
    if (this.playing) { this.cur = this.pages[p][0]; this.render(); this.speakCur(); } else { this.cur = -1; this.render(); }
    const pg = $('#panel .sheet'); if (pg) pg.scrollTop = 0;
  },
  font(k) {
    const L = S.lib, f = clamp(L.font + k, 0, 3); if (f === L.font) return;
    const first = this.cur >= 0 ? this.cur : this.pages[this.page][0];
    L.font = f; Game.save(); this.paginate();
    this.page = Math.max(0, this.pages.findIndex(([a, b]) => a <= first && first <= b));
    this.render();
  },
  saveProg() {
    const d = this.doc; if (!d) return;
    if (d.own) { d.page = this.page; MyTexts.progress(d.id, this.page); return; }
    S.lib.prog[d.id] = this.page; Game.dirty = true;
  },
  // ---------- Vorlesen: Satz für Satz mit Markierung ----------
  play() { if (!Voice.ok()) return; const [a, b] = this.pages[this.page]; if (this.cur < a || this.cur > b) this.cur = a; this.playing = true; this.mark(); this.speakCur(); this.btn(); },
  pause() { this.playing = false; this.tok++; Voice.stop(); this.btn(); },
  halt() { if (this.playing) this.pause(); if (typeof SongAudio !== 'undefined') SongAudio.halt(); this.cur = -1; },
  btn() { const b = $('#rPlay'); if (b) b.textContent = this.playing ? '⏸ Pause' : '▶ Vorlesen'; },
  mark() { document.querySelectorAll('#panel .sn').forEach(s => s.classList.toggle('cur', +s.dataset.s === this.cur)); const c = $('#panel .sn.cur'); if (c) c.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); },
  speakCur() {
    const s = this.sents[this.cur]; if (!s || !this.playing) { this.pause(); return; }
    const t = ++this.tok;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(s.es.replace(/[«»"]/g, ''));
      const v = Voice.pick(true); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'es-ES';
      u.rate = S.lib.rate || 0.9;
      u.onend = () => { if (t !== this.tok || !this.playing) return; this.advance(); };
      u.onerror = e => { if (t !== this.tok) return; if (e && (e.error === 'interrupted' || e.error === 'canceled')) return; this.pause(); };
      setTimeout(() => { if (t === this.tok) speechSynthesis.speak(u); }, 60);
    } catch (e) { this.pause(); }
  },
  advance() {
    this.cur++;
    const [, b] = this.pages[this.page];
    if (this.cur >= this.sents.length) { this.playing = false; this.cur = -1; this.mark(); this.btn(); return; }
    if (this.cur > b) { this.page++; this.saveProg(); this.render(); } else this.mark();
    this.speakCur();
  },
  // ---------- Fragen zum Text ----------
  quiz() {
    this.halt(); this.mode = 'quiz'; this.qi = 0; this.ok = 0;
    const r = rng(Date.now() & 0xffff);
    this.qs = this.doc.q.map(([q, de, opts]) => { const o = opts.map((t, i) => ({ t, right: i === 0 })); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return { q, de, o }; });
    this.qShow();
  },
  qShow() {
    const q = this.qs[this.qi], d = this.doc;
    let h = libHead('Preguntas', d.title);
    h += '<p class="hint">Frage ' + (this.qi + 1) + ' von ' + this.qs.length + ' · Tippe auf Wörter für die Übersetzung.</p>';
    h += '<div class="qq" data-ctx="' + esc(q.q) + '" data-de="' + esc(q.de) + '">' + wordsHTML(q.q) + '</div>';
    h += '<div class="qopts">' + q.o.map((o, i) => '<button class="opt" data-i="' + i + '"><span class="n">' + (i + 1) + '</span><span>' + esc(o.t) + '</span></button>').join('') + '</div><div class="qfb" hidden></div>';
    h += '<div class="row"><button class="btn sec" id="qBack">◀ Zum Text</button></div>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('reader');
    P.querySelectorAll('.qopts .opt').forEach(b => b.onclick = () => this.answer(+b.dataset.i));
    P.querySelector('#qBack').onclick = () => { this.mode = 'read'; this.render(); };
    P.querySelector('[data-close]').onclick = () => { this.halt(); UI.closePanel(); };
  },
  answer(i) {
    const q = this.qs[this.qi]; if (q.done) return;
    q.done = true; const right = q.o[i].right; if (right) this.ok++;
    const P = $('#panel');
    P.querySelectorAll('.qopts .opt').forEach(b => { const o = q.o[+b.dataset.i]; b.disabled = true; if (o.right) b.classList.add('right'); else if (+b.dataset.i === i) b.classList.add('wrong'); });
    const fb = P.querySelector('.qfb'), sol = q.o.find(o => o.right).t;
    const es = right ? '¡Correcto!' : 'No es correcto. La respuesta es: ' + sol, de = right ? 'Richtig!' : 'Leider falsch. Die richtige Antwort ist markiert.';
    fb.innerHTML = '<div class="res ' + (right ? 'ok' : 'no') + '" data-ctx="' + esc(es) + '">' + wordsHTML(es) + '</div><small>' + esc(de) + '</small><div class="row"><button class="btn" id="qNext">' + (this.qi < this.qs.length - 1 ? 'Weiter ▸' : 'Ergebnis ▸') + '</button></div>';
    fb.hidden = false;
    fb.querySelector('#qNext').onclick = () => { if (++this.qi < this.qs.length) this.qShow(); else this.result(); };
    if (S.settings.tts) Voice.say(right ? '¡Correcto!' : sol);
  },
  num(k) { if (this.mode !== 'quiz' || $('#panel').hidden) return false; const b = $('#panel .qopts .opt[data-i="' + (k - 1) + '"]'); if (b && !b.disabled) { b.click(); return true; } const n = $('#qNext'); if (n) { n.click(); return true; } return false; },
  result() {
    const d = this.doc, n = this.qs.length, need = Math.ceil(n * 0.66), pass = this.ok >= need;
    this.mode = 'result';
    let fresh = false;
    if (pass) fresh = d.film ? Cine.passed(d.id, this.ok + '/' + n) : Library.passed(d.id, this.ok + '/' + n);
    let h = libHead(pass ? '¡Muy bien!' : '¡Casi!', d.title);
    if (pass && d.film) {
      h += '<div class="bigstamp film' + (fresh ? ' new' : '') + '"><b>VISTA</b><span>' + esc(d.lvl) + '</span></div>';
      const es = fresh ? '¡Has conseguido un sello!' : 'Ya tienes el sello de esta película.';
      h += '<p class="ctr" data-ctx="' + esc(es) + '">' + wordsHTML(es) + '</p><p class="hint ctr">' + this.ok + ' von ' + n + ' Antworten richtig. ' + (fresh ? 'Der Stempel ist auf deiner Kinokarte.' : '') + '</p>';
      if (Cine.stamps() >= 3 && !S.cine.poster) h += '<div class="ai">Drei Stempel! Nacho an der Kasse hat eine Überraschung für dich – sprich mit ihm.</div>';
      h += '<div class="row"><button class="btn" id="zVid">Zur Videothek</button><button class="btn sec" id="zFcard">Kinokarte ansehen</button></div>';
    } else if (pass && d.song) {
      h += '<div class="bigstamp song' + (fresh ? ' new' : '') + '"><b>APRENDIDA</b><span>' + esc(d.lvl) + '</span></div>';
      const es = fresh ? '¡Canción aprendida!' : 'Ya conoces esta canción.';
      h += '<p class="ctr" data-ctx="' + esc(es) + '">' + wordsHTML(es) + '</p><p class="hint ctr">' + this.ok + ' von ' + n + ' Antworten richtig. ' + (fresh ? 'Das Lied steht jetzt als „Aprendida ✓" in der Musikecke.' : '') + '</p>';
      h += '<div class="row"><button class="btn" id="zMusic">Zur Musik</button><button class="btn sec" id="zText">◀ Zum Text</button></div>';
    } else if (pass) {
      h += '<div class="bigstamp' + (fresh ? ' new' : '') + '"><b>LEÍDO</b><span>' + esc(d.lvl) + '</span></div>';
      const es = fresh ? '¡Has conseguido un sello!' : 'Ya tienes el sello de este libro.';
      h += '<p class="ctr" data-ctx="' + esc(es) + '">' + wordsHTML(es) + '</p><p class="hint ctr">' + this.ok + ' von ' + n + ' Antworten richtig. ' + (fresh ? 'Der Stempel ist in deinem Bibliotheksausweis.' : 'Für jedes Buch gibt es einen Stempel.') + '</p>';
      if (Library.stamps() >= 3 && !S.lib.gift) h += '<div class="ai">Drei Stempel! Carmen an der Ausleihe hat eine Überraschung für dich – sprich mit ihr.</div>';
      h += '<div class="row"><button class="btn" id="zShelf">Zum Regal</button><button class="btn sec" id="zCard">Ausweis ansehen</button></div>';
    } else {
      h += '<p>' + this.ok + ' von ' + n + ' Antworten richtig – für den Stempel brauchst du ' + need + '.</p><p class="hint">Lies den Text noch einmal (mit „DE" siehst du jeden Satz auf Deutsch) und versuch es dann erneut.</p>';
      h += '<div class="row"><button class="btn" id="zText">◀ Zum Text</button><button class="btn sec" id="zAgain">Nochmal versuchen</button></div>';
    }
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('reader');
    const on = (id, fn) => { const el = P.querySelector(id); if (el) el.onclick = fn; };
    on('#zShelf', () => Library.shelf(d.lvl));
    on('#zMusic', () => Music.panel(d.src));
    on('#zCard', () => Library.cardPanel());
    on('#zVid', () => Cine.videoteca('pelis'));
    on('#zFcard', () => Cine.cardPanel());
    on('#zText', () => { this.mode = 'read'; this.page = 0; this.render(); });
    on('#zAgain', () => this.quiz());
    if (pass && fresh && S.settings.tts) Voice.say(d.song ? '¡Canción aprendida!' : '¡Has conseguido un sello!');
  },
  async ownDone() { const song = this.doc.song; await MyTexts.finish(this.doc.id); UI.toast('Gelesen ✓'); if (song) Music.panel('mias'); else MyTexts.panel(); }
};

// =====================================================================
// Eigene Texte: nur auf diesem Gerät (IndexedDB, sonst localStorage)
// =====================================================================
const TextDB = {
  db: null, mode: null, mem: {},
  async init() {
    if (this.mode) return;
    try {
      this.db = await new Promise((ok, no) => {
        const rq = indexedDB.open('miBarrio', 3);
        rq.onupgradeneeded = () => { const db = rq.result; for (const n of ['texts', 'audio', 'video']) if (!db.objectStoreNames.contains(n)) db.createObjectStore(n, { keyPath: 'id' }); };
        rq.onsuccess = () => ok(rq.result); rq.onerror = () => no(rq.error);
      });
      this.mode = 'idb';
    } catch (e) {
      try { localStorage.setItem('miBarrio.t', '1'); localStorage.removeItem('miBarrio.t'); this.mode = 'ls'; } catch (e2) { this.mode = 'mem'; }
    }
  },
  tx(fn, rw, store = 'texts') { return new Promise((ok, no) => { const t = this.db.transaction(store, rw ? 'readwrite' : 'readonly'), st = t.objectStore(store), rq = fn(st); t.oncomplete = () => ok(rq && rq.result); t.onerror = () => no(t.error); }); },
  // Audiodateien (MP3) und Zeitmarken: nur in IndexedDB, sonst nur für diese Sitzung
  amem: {},
  async aGet(id) { await this.init(); if (this.mode === 'idb') return this.tx(st => st.get(id), false, 'audio'); return this.amem[id] || null; },
  async aPut(rec) { await this.init(); if (this.mode === 'idb') return this.tx(st => st.put(rec), true, 'audio'); this.amem[rec.id] = rec; },
  async aDel(id) { await this.init(); if (this.mode === 'idb') return this.tx(st => st.delete(id), true, 'audio'); delete this.amem[id]; },
  async aKeys() { await this.init(); if (this.mode === 'idb') return this.tx(st => st.getAllKeys(), false, 'audio'); return Object.keys(this.amem); },
  lsAll() { try { return JSON.parse(localStorage.getItem('miBarrio.texts') || '{}'); } catch (e) { return {}; } },
  async all() { await this.init(); if (this.mode === 'idb') return this.tx(st => st.getAll()); const o = this.mode === 'ls' ? this.lsAll() : this.mem; return Object.values(o); },
  async get(id) { await this.init(); if (this.mode === 'idb') return this.tx(st => st.get(id)); return (this.mode === 'ls' ? this.lsAll() : this.mem)[id] || null; },
  async put(rec) {
    await this.init();
    if (this.mode === 'idb') return this.tx(st => st.put(rec), true);
    if (this.mode === 'ls') { const o = this.lsAll(); o[rec.id] = rec; localStorage.setItem('miBarrio.texts', JSON.stringify(o)); return; }
    this.mem[rec.id] = rec;
  },
  async del(id) {
    await this.init();
    if (this.mode === 'idb') return this.tx(st => st.delete(id), true);
    if (this.mode === 'ls') { const o = this.lsAll(); delete o[id]; localStorage.setItem('miBarrio.texts', JSON.stringify(o)); return; }
    delete this.mem[id];
  }
};
const MyTexts = {
  pending: null,
  // grobe Schätzung: Anteil der Wörter, die das Wörterbuch kennt
  estimate(text) {
    const toks = tokensOf(text).slice(0, 5000); if (!toks.length) return { known: 0, lvl: 'B1' };
    const kn = toks.filter(w => !lookupWord(w).unknown).length / toks.length, k = Math.round(kn * 100);
    return { known: k, lvl: k >= 92 ? 'A2' : k >= 82 ? 'B1' : k >= 70 ? 'B2' : 'C1' };
  },
  toDoc(rec) {
    if (rec.cat === 'song') return Music.ownDoc(rec);
    let blocks = rec.text.replace(/\r/g, '').split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
    if (blocks.length < 2) blocks = rec.text.split(/\n/).map(x => x.trim()).filter(Boolean);
    const paras = blocks.map(b => b.replace(/\s+/g, ' ').split(/(?<=[.!?…])\s+(?=[¿¡«"“—–A-ZÁÉÍÓÚÑ0-9])/).filter(Boolean).map(es => ({ es, de: '' })));
    return { id: rec.id, own: true, title: rec.title, lvl: rec.lvl, paras, page: rec.page || 0 };
  },
  async panel() {
    let list = [];
    try { list = (await TextDB.all()).filter(t => t.cat !== 'song').sort((a, b) => b.ts - a.ts); } catch (e) { }
    let h = libHead('Mis textos', 'Eigene Texte');
    h += '<p class="hint">Füge eigene spanische Texte ein oder lade eine Datei (.txt oder .epub). Sie bleiben <b>nur auf diesem Gerät</b>.' + (TextDB.mode === 'mem' ? ' <b>Achtung:</b> Hier kann nichts dauerhaft gespeichert werden.' : '') + '</p>';
    h += '<div class="row"><button class="btn" id="mAdd">＋ Text hinzufügen</button></div><div class="books">';
    if (!list.length) h += '<div class="empty">Noch keine eigenen Texte.</div>';
    for (const t of list) h += '<div class="book"><i class="spine" style="background:' + LEVEL_COL.mis + '">' + esc(t.lvl) + '</i><div class="bi"><span class="bt">' + esc(t.title) + '</span><small>' + t.words + ' Wörter · ≈ ' + esc(t.lvl) + ' (' + t.known + ' % der Wörter im Wörterbuch) · ' + (t.src === 'epub' ? 'EPUB' : t.src === 'txt' ? 'Textdatei' : 'eingefügt') + '</small>' + (t.done ? '<span class="bst ok">Gelesen ✓</span>' : t.page ? '<span class="bst">Seite ' + (t.page + 1) + '</span>' : '') + '</div><button class="sb" data-del="' + esc(t.id) + '" aria-label="Löschen">' + ICON_DEL + '</button><button class="btn" data-open="' + esc(t.id) + '">Lesen ▸</button></div>';
    h += '</div>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
    P.querySelector('#mAdd').onclick = () => this.addPanel();
    P.querySelectorAll('[data-open]').forEach(b => b.onclick = async () => { const rec = await TextDB.get(b.dataset.open); if (rec) Reader.open(this.toDoc(rec)); });
    P.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
      if (b.dataset.sure) { await TextDB.del(b.dataset.del); this.panel(); return; }
      b.dataset.sure = '1'; b.classList.add('warn'); UI.toast('Nochmal tippen zum Löschen.');
    });
  },
  addPanel() {
    this.pending = null;
    let h = libHead('Añadir un texto', 'Text hinzufügen');
    h += '<div class="form"><div class="fl2">Titel</div><input id="aTitle" maxlength="80" autocomplete="off" placeholder="z. B. Mi canción favorita">';
    h += '<div class="fl2">Text</div><textarea id="aText" placeholder="Füge hier einen spanischen Text ein …"></textarea>';
    h += '<div class="fl2">oder Datei</div><input type="file" id="aFile" accept=".txt,.epub,text/plain,application/epub+zip"><p class="hint" id="aInfo"></p></div>';
    h += '<div class="row"><button class="btn sec" id="aBack">Abbrechen</button><button class="btn" id="aOk">Speichern ▸</button></div>';
    h += '<p class="hint">Unbekannte Wörter kannst du beim Lesen selbst übersetzen. Automatisch übersetzen kann später der KI-Modus (Block 9).</p>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
    const info = t => { P.querySelector('#aInfo').textContent = t; };
    P.querySelector('#aBack').onclick = () => this.panel();
    P.querySelector('#aFile').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      info('Lade „' + f.name + '" …');
      try {
        const r = /\.epub$/i.test(f.name) ? await parseEpub(await f.arrayBuffer()) : { title: '', text: decodeText(await f.arrayBuffer()) };
        if (!r.text.trim()) throw new Error('leer');
        this.pending = { text: r.text, src: /\.epub$/i.test(f.name) ? 'epub' : 'txt' };
        const t = P.querySelector('#aTitle'); if (!t.value.trim()) t.value = (r.title || f.name.replace(/\.(txt|epub)$/i, '')).slice(0, 80);
        const ta = P.querySelector('#aText'); ta.value = r.text.length > 4000 ? r.text.slice(0, 4000) + ' …' : r.text; ta.readOnly = true;
        info('Geladen: ' + wordCount(r.text) + ' Wörter' + (r.text.length > 4000 ? ' (Vorschau gekürzt)' : '') + '.');
      } catch (err) {
        this.pending = null;
        info(err && err.message === 'nostream' ? 'Dieses Gerät kann EPUB-Dateien leider nicht entpacken.' : 'Die Datei konnte nicht gelesen werden.');
      }
    };
    P.querySelector('#aOk').onclick = async () => {
      const text = this.pending ? this.pending.text : P.querySelector('#aText').value;
      if (wordCount(text) < 3) { info('Bitte füge zuerst einen Text ein oder wähle eine Datei.'); return; }
      const est = this.estimate(text), title = P.querySelector('#aTitle').value.trim() || text.trim().split(/\s+/).slice(0, 5).join(' ');
      const rec = { id: 't' + Date.now().toString(36), title, text, ts: Date.now(), words: wordCount(text), known: est.known, lvl: est.lvl, page: 0, done: false, src: this.pending ? this.pending.src : 'paste' };
      try { await TextDB.put(rec); } catch (err) { info('Speichern hat nicht geklappt (zu groß?).'); return; }
      this.pending = null;
      Reader.open(this.toDoc(rec));
    };
  },
  async progress(id, page) { try { const r = await TextDB.get(id); if (r) { r.page = page; await TextDB.put(r); } } catch (e) { } },
  async finish(id) { try { const r = await TextDB.get(id); if (r) { r.done = true; r.page = 0; await TextDB.put(r); } } catch (e) { } }
};
// Textdatei: UTF-8, sonst Windows-1252
function decodeText(buf) {
  const u = new TextDecoder('utf-8').decode(buf);
  return u.includes('\uFFFD') ? new TextDecoder('windows-1252').decode(buf) : u;
}
// ---------- EPUB: ZIP entpacken (DecompressionStream) und Kapitel als Text ----------
async function unzip(buf) {
  const dv = new DataView(buf), u8 = new Uint8Array(buf);
  let e = -1;
  for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 65557); i--) if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; }
  if (e < 0) throw new Error('zip');
  const n = dv.getUint16(e + 10, true), files = {};
  let p = dv.getUint32(e + 16, true);
  for (let k = 0; k < n && dv.getUint32(p, true) === 0x02014b50; k++) {
    const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
    files[new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl))] = { method, csize, off };
    p += 46 + nl + xl + cl;
  }
  return {
    async read(name) {
      const f = files[name]; if (!f) return null;
      const st = f.off + 30 + dv.getUint16(f.off + 26, true) + dv.getUint16(f.off + 28, true), data = u8.subarray(st, st + f.csize);
      if (f.method === 0) return data;
      if (f.method !== 8) throw new Error('method');
      if (typeof DecompressionStream === 'undefined') throw new Error('nostream');
      return new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
    }
  };
}
async function parseEpub(buf) {
  const z = await unzip(buf), dec = new TextDecoder('utf-8');
  const txt = async n => { const b = await z.read(n); return b ? dec.decode(b) : null; };
  const norm = path => { const out = []; for (const s of path.split('/')) { if (s === '..') out.pop(); else if (s && s !== '.') out.push(s); } return out.join('/'); };
  const cont = await txt('META-INF/container.xml'); if (!cont) throw new Error('epub');
  const opfPath = (cont.match(/full-path="([^"]+)"/) || [])[1]; if (!opfPath) throw new Error('epub');
  const opf = new DOMParser().parseFromString(await txt(opfPath) || '', 'application/xml');
  const base = opfPath.includes('/') ? opfPath.slice(0, opfPath.lastIndexOf('/') + 1) : '';
  const tEl = opf.getElementsByTagNameNS('*', 'title')[0], title = tEl ? tEl.textContent.trim() : '';
  const man = {}; for (const it of opf.getElementsByTagNameNS('*', 'item')) man[it.getAttribute('id')] = it.getAttribute('href');
  const spine = [...opf.getElementsByTagNameNS('*', 'itemref')].map(i => man[i.getAttribute('idref')]).filter(Boolean);
  const paras = [], BLOCK = 'p,h1,h2,h3,h4,h5,h6,li,blockquote,div';
  for (const href of spine) {
    const html = await txt(norm(base + decodeURIComponent(href.split('#')[0]))); if (!html) continue;
    const doc = new DOMParser().parseFromString(html, 'text/html');
    doc.querySelectorAll('script,style,nav').forEach(x => x.remove());
    if (!doc.body) continue;
    for (const el of doc.body.querySelectorAll(BLOCK)) {
      if (el.querySelector(BLOCK)) continue; // nur innerste Blöcke
      const t = el.textContent.replace(/\s+/g, ' ').trim();
      if (t) paras.push(t);
    }
  }
  return { title, text: paras.join('\n\n') };
}
// Kleines Bild für Gegenstände in der Tasche
const _itemIcons = {};
function itemIcon(id) {
  if (_itemIcons[id]) return _itemIcons[id];
  if (id === 'poster') { const f = FILMS[2], c0 = filmPoster(f), cv0 = mkCanvas(16, 16); cv0.g.imageSmoothingEnabled = false; cv0.g.drawImage(c0, 3, 0, 10.7, 15); return (_itemIcons[id] = cv0.c.toDataURL()); }
  const P = painter(14, 14), c = KA(id === 'cuentos' ? '#8a3a2e' : '#6a4f94');
  P.rect(2, 1, 10, 12, c); P.rect(2, 1, 2, 12, lit(c, -0.3)); P.rect(11, 2, 1, 10, KA('#f1ece0')); P.rect(5, 4, 5, 1, KA('#e3b13c')); P.rect(5, 6, 4, 1, KA('#e3b13c'));
  const cv = outlineSel(P.done());
  return (_itemIcons[id] = cv.toDataURL());
}
