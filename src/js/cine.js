'use strict';
// =====================================================================
// Kino „Cine Avenida": Kasse (Nacho), Bar (Sole), Álvaro, Film-Player,
// Kinokarte mit Stempeln, Videothek mit eigenen Videos (+ .srt/.vtt)
// =====================================================================
function cineState() { return { buys: 0, card: false, ticket: null, seen: {}, passed: {}, poster: false, snack: null, sub: 'es', spd: 1, lf: 'all', vtab: 'pelis', last: null }; }
const GENRE_ES = { Comedia: 'una comedia', Romántica: 'una película romántica', Drama: 'un drama', Misterio: 'una película de misterio' };
const GENRE_DE = { Comedia: 'eine Komödie', Romántica: 'ein Liebesfilm', Drama: 'ein Drama', Misterio: 'ein rätselhafter Krimi' };
const ICON_PREV = '<svg viewBox="0 0 16 16"><path fill="#2a1d17" d="M2 2h2v12H2zm12 0v12h-2v-1h-2v-1H8v-1H6V9H5V7h1V6h2V5h2V4h2V3h2z"/></svg>';
const ICON_NEXT = '<svg viewBox="0 0 16 16"><path fill="#2a1d17" d="M12 2h2v12h-2zM2 2v12h2v-1h2v-1h2v-1h2V9h1V7h-1V6H8V5H6V4H4V3H2z"/></svg>';
const ICON_REP = '<svg viewBox="0 0 16 16"><path fill="#2a1d17" d="M6 1h2v2h3v1h1v1h1v2h1v4h-1v2h-1v1h-1v1H5v-1H4v-1H3v-2h2v1h1v1h4v-1h1v-1h1V7h-1V6h-1V5H8v2H6V6H5V5H4V4h1V3h1z"/></svg>';
const dayPartES = h => h < 20 ? 'de la tarde' : 'de la noche';
const hhmm = (h, m) => h + ':' + pad2(m);
const filmLines = f => f.scenes.reduce((a, sc) => a + sc.lines.length, 0);
const filmSecs = f => f.scenes.reduce((a, sc) => a + sc.lines.reduce((b, l) => b + 1.6 + l[1].length * 0.065, 0), 0) + 6;

const Cine = {
  pending: null, sel: null, first: false,
  isPassed(id) { return !!(S.cine.passed[id] && S.cine.passed[id].ok); },
  isSeen(id) { return !!S.cine.seen[id]; },
  stamps() { return FILMS.filter(f => this.isPassed(f.id)).length; },
  questCount() { const c = S.cine || {}; return (c.buys ? 1 : 0) + (Object.keys(c.seen || {}).length ? 1 : 0); },
  myLvl() { return (S.lib && S.lib.card && S.lib.card.lvl) || 'A2'; },
  npcIt(id) { return Game.M && Game.M.inter.find(i => i.kind === 'npc' && i.id === id); },
  mem(k) { return (S.mem[k] = S.mem[k] || {}); },
  // nächster Film, beginnend beim eigenen Niveau (erst Ungesehenes, dann ohne Stempel)
  next(lvl, pick) {
    const i = Math.max(0, LEVELS.indexOf(lvl)), order = LEVELS.slice(i).concat(LEVELS.slice(0, i));
    for (const test of [f => !this.isSeen(f.id), f => !this.isPassed(f.id)]) for (const L of order) { const f = FILMS.find(x => x.lvl === L && test(x) && (!pick || pick(x))); if (f) return f; }
    return null;
  },
  // ---------- Nacho ----------
  nachoStart() {
    if (!S_met('nacho')) return 'n0';
    if (this.pending) return 'conf';
    if (this.stamps() >= 3 && !S.cine.poster) return 'gift';
    if (S.cine.ticket) return 'tk';
    return 'again';
  },
  nachoOpts(more) {
    const has = !!S.cine.ticket;
    return [
      { t: has ? 'Otra entrada, por favor.' : 'Una entrada, por favor.', d: has ? 'Noch eine Karte, bitte.' : 'Eine Karte, bitte.', go: null, fx: () => { Dlg.after = () => this.taquilla(); } },
      { t: '¿Qué me recomiendas?', d: 'Was empfiehlst du mir?', go: 'rec' },
      { t: '¿Cuántos sellos tengo?', d: 'Wie viele Stempel habe ich?', go: 'sellos' },
      { t: '¿Puedo ver mis propios vídeos?', d: 'Kann ich meine eigenen Videos ansehen?', go: 'mis' },
      { t: more ? 'No, nada más. ¡Hasta luego!' : 'Nada, gracias. ¡Hasta luego!', d: more ? 'Nein, nichts weiter. Bis später!' : 'Nichts, danke. Bis später!', go: 'bye' }
    ];
  },
  recES() {
    const f = this.next(this.myLvl()); S.tmp.rec = f && f.id;
    if (!f) return '¡Ya has visto todas nuestras películas! Pronto llegan más.';
    const [h, m] = filmTimes(f)[0];
    return 'Te recomiendo «' + f.title + '». Es ' + GENRE_ES[f.genre] + ' de nivel ' + f.lvl + '. La primera sesión es a ' + timeES(h, m) + '.';
  },
  recDe() {
    const f = filmById(S.tmp.rec); if (!f) return 'Du hast schon alle unsere Filme gesehen! Bald kommen neue.';
    const [h, m] = filmTimes(f)[0];
    return 'Ich empfehle dir „' + f.titleDe + '". Das ist ' + GENRE_DE[f.genre] + ' auf Niveau ' + f.lvl + '. Die erste Vorstellung ist um ' + hhmm(h, m) + ' Uhr.';
  },
  stampsES() {
    const n = this.stamps();
    if (!n) return 'Todavía no tienes ningún sello. Mira una película y contesta las preguntas del final.';
    return (n === 1 ? 'Tienes un sello.' : 'Tienes ' + numES(n) + ' sellos.') + (n < 3 ? ' Con tres sellos hay un regalo.' : ' ¡Enhorabuena!');
  },
  stampsDe() {
    const n = this.stamps();
    if (!n) return 'Du hast noch keinen Stempel. Schau einen Film und beantworte die Fragen am Ende.';
    return 'Du hast ' + (n === 1 ? 'einen Stempel.' : n + ' Stempel.') + (n < 3 ? ' Mit drei Stempeln gibt es ein Geschenk.' : ' Herzlichen Glückwunsch!');
  },
  ticketES() {
    const t = S.cine.ticket, f = t && filmById(t.film); if (!f) return '¿Qué quieres hacer?';
    const [h, m] = filmTimes(f)[t.ti];
    return 'Ya tienes una entrada para «' + f.title + '», a ' + timeES(h, m) + ', fila ' + numES(t.row) + ', butaca ' + numES(t.seat) + '. La sala está al fondo.';
  },
  ticketDe() {
    const t = S.cine.ticket, f = t && filmById(t.film); if (!f) return 'Was möchtest du machen?';
    const [h, m] = filmTimes(f)[t.ti];
    return 'Du hast schon eine Karte für „' + f.titleDe + '", um ' + hhmm(h, m) + ' Uhr, Reihe ' + t.row + ', Platz ' + t.seat + '. Der Saal ist ganz hinten.';
  },
  confES() {
    const p = this.pending, f = p && filmById(p.film); if (!f) return '¿Qué película quieres ver?';
    const [h, m] = filmTimes(f)[p.ti];
    return 'Muy bien: una entrada para «' + f.title + '», hoy a ' + timeES(h, m) + ' ' + dayPartES(h) + ', fila ' + numES(p.row) + ', butaca ' + numES(p.seat) + '. ¿Es correcto?';
  },
  confDe() {
    const p = this.pending, f = p && filmById(p.film); if (!f) return 'Welchen Film möchtest du sehen?';
    const [h, m] = filmTimes(f)[p.ti];
    return 'Sehr gut: eine Karte für „' + f.titleDe + '", heute um ' + hhmm(h, m) + ' Uhr, Reihe ' + p.row + ', Platz ' + p.seat + '. Ist das richtig?';
  },
  prepPay() {
    S.tmp.price = FILM_PRICE; S.tmp.usted = false;
    S.tmp.v = Object.assign(S.tmp.v || {}, { total: eurosES(FILM_PRICE), totalDe: fmtEUR(FILM_PRICE) });
  },
  cancel() { this.pending = null; },
  sold() {
    const p = this.pending; this.pending = null; if (!p) return;
    const c = S.cine;
    c.ticket = { film: p.film, ti: p.ti, row: p.row, seat: p.seat, t: Date.now() };
    c.buys = (c.buys || 0) + 1;
    this.first = !c.card; c.card = true;
    meet('nacho'); UI.updateHud(); Game.save();
  },
  firstES() {
    const t = S.cine.ticket;
    if (this.first) return 'Y como es tu primera vez, te regalo la tarjeta del Cine Avenida. Por cada película que entiendes, te pongo un sello.';
    return t ? 'Es la fila ' + numES(t.row) + ', butaca ' + numES(t.seat) + '.' : '¡Gracias!';
  },
  firstDe() {
    const t = S.cine.ticket;
    if (this.first) return 'Und weil du zum ersten Mal hier bist, schenke ich dir die Karte vom Cine Avenida. Für jeden Film, den du verstehst (Fragen am Ende), bekommst du einen Stempel.';
    return t ? 'Das ist Reihe ' + t.row + ', Platz ' + t.seat + '.' : 'Danke!';
  },
  givePoster() {
    if (S.cine.poster) return;
    S.cine.poster = true;
    S.items.push({ id: 'poster', es: 'el póster del Cine Avenida', de: 'ein echtes Kinoplakat – ein Geschenk von Nacho. Es kommt später in deine Wohnung.', ts: Date.now() });
    UI.toast('Geschenk: Das Kinoplakat liegt jetzt in deiner Tasche.');
    Game.save();
  },
  // Pfeil über einem Ort im Kino
  point(key) {
    const M = Game.M; if (!M) return;
    const it = key === 'sala' ? M.inter.find(i => i.type === 'rotuloSala') : M.inter.find(i => i.cine === key);
    if (it) Game.hl = { x: it.x, y: it.rect ? it.rect[1] - 3 : it.y - 20, t: 9 };
  },
  pointFilm() { if (S.tmp.rec) this.point('poster:' + S.tmp.rec); },
  // ---------- Sole (Bar) ----------
  barOpts() {
    return CINE_SNACKS.map(x => ({ t: cap(x.es) + ', por favor.', d: cap(x.de) + ', bitte.', go: () => this.snackGo(x.id) })).concat([{ t: 'Nada, gracias.', d: 'Nichts, danke.', go: 's9' }]);
  },
  snackGo(id) {
    const x = CINE_SNACKS.find(s => s.id === id);
    S.tmp.snack = id; S.tmp.price = x.c; S.tmp.usted = false;
    S.tmp.v = Object.assign(S.tmp.v || {}, { total: eurosES(x.c), totalDe: fmtEUR(x.c) });
    return S.money >= x.c ? 'total' : 'short';
  },
  snackPaid() { S.cine.snack = S.tmp.snack; S.stats.snacks = (S.stats.snacks || 0) + 1; meet('sole'); Game.save(); },
  snackES() { return /^(pequenas|grandes)$/.test(S.tmp.snack) ? 'Aquí tienes tus palomitas. ¡Que disfrutes de la película!' : 'Aquí tienes. ¡Que disfrutes de la película!'; },
  snackDe() { return /^(pequenas|grandes)$/.test(S.tmp.snack) ? 'Hier ist dein Popcorn. Viel Spaß beim Film!' : 'Bitte schön. Viel Spaß beim Film!'; },
  // ---------- Álvaro (Filmfan mit Gedächtnis) ----------
  alvaroStart() {
    if (!S_met('alvaro')) return 'a0';
    const op = this.mem('alvaro').op || {};
    const ids = Object.keys(S.cine.seen).filter(id => !op[id] && filmById(id));
    const id = ids.includes(S.cine.last) ? S.cine.last : ids[0];
    if (id) { S.tmp.ask = id; return 'ask'; }
    return 'again';
  },
  alvaroOpts(more) {
    return [
      { t: '¿Qué película me recomiendas?', d: 'Welchen Film empfiehlst du mir?', go: 'rec' },
      { t: '¿Cuál es tu película favorita?', d: 'Was ist dein Lieblingsfilm?', go: 'fav' },
      { t: more ? 'No, nada más. ¡Hasta luego, Álvaro!' : '¡Hasta luego, Álvaro!', d: more ? 'Nein, nichts weiter. Bis später, Álvaro!' : 'Bis später, Álvaro!', go: 'bye' }
    ];
  },
  taste(g) { this.mem('alvaro').taste = g; Game.dirty = true; },
  tasteFilm() {
    const g = this.mem('alvaro').taste, lvl = this.myLvl();
    return this.next(lvl, g ? f => f.genre === g : null) || this.next(lvl);
  },
  tasteES(again) {
    const f = this.tasteFilm(); S.tmp.rec = f && f.id;
    if (!f) return 'Ya has visto todas las películas de la cartelera. ¡Qué bien!';
    return (again ? 'Mmm… ' : '¡Qué bien! Entonces ') + 'te recomiendo «' + f.title + '». Es ' + GENRE_ES[f.genre] + ' de nivel ' + f.lvl + '. ¡Ya me contarás!';
  },
  tasteDe(again) {
    const f = filmById(S.tmp.rec);
    if (!f) return 'Du hast schon alle Filme im Programm gesehen. Wie schön!';
    return (again ? 'Hmm … ' : 'Wie schön! Dann ') + 'empfehle ich dir „' + f.titleDe + '". Das ist ' + GENRE_DE[f.genre] + ' auf Niveau ' + f.lvl + '. Erzähl mir dann davon!';
  },
  askES() { const f = filmById(S.tmp.ask); return '¡{name}! Ya has visto «' + (f ? f.title : '') + '». ¿Qué te ha parecido?'; },
  askDe() { const f = filmById(S.tmp.ask); return '{name}! Du hast „' + (f ? f.titleDe : '') + '" schon gesehen. Wie fandest du ihn?'; },
  opOpts() {
    return [['love', '¡Me ha encantado!', 'Ich fand ihn toll!'], ['ok', 'Está bien.', 'Er ist ganz gut.'], ['meh', 'No me ha gustado mucho.', 'Er hat mir nicht so gefallen.'], ['hard', 'No la he entendido muy bien.', 'Ich habe ihn nicht so gut verstanden.']]
      .map(([k, t, d]) => ({ t, d, go: 'op', fx: () => { const m = this.mem('alvaro'); m.op = m.op || {}; m.op[S.tmp.ask] = k; S.tmp.op = k; Game.dirty = true; } }));
  },
  opES() {
    const f = filmById(S.tmp.ask), k = S.tmp.op; if (!f) return '¡Vale!';
    if (k === 'love') return '¡A mí también! ' + f.alvaro[0];
    if (k === 'ok') return 'Sí, está bien. ' + f.alvaro[0];
    if (k === 'meh') return 'Vaya, qué pena. Bueno, ¡para gustos, los colores!';
    return 'No pasa nada. Mírala otra vez en la videoteca, con subtítulos en alemán. La segunda vez se entiende mucho mejor.';
  },
  opDe() {
    const f = filmById(S.tmp.ask), k = S.tmp.op; if (!f) return 'Okay!';
    if (k === 'love') return 'Mir auch! ' + f.alvaro[1];
    if (k === 'ok') return 'Ja, er ist ganz gut. ' + f.alvaro[1];
    if (k === 'meh') return 'Ach, schade. Na ja, über Geschmack lässt sich streiten!';
    return 'Kein Problem. Schau ihn dir in der Videothek nochmal an, mit deutschen Untertiteln. Beim zweiten Mal versteht man viel mehr.';
  },
  // ---------- Dinge im Kino antippen ----------
  prop(key) {
    if (key === 'sala') {
      const t = S.cine.ticket, f = t && filmById(t.film);
      if (!f) { Say.show('Primero necesitas una entrada. Nacho la vende en la taquilla.', 'Zuerst brauchst du eine Kinokarte. Nacho verkauft sie an der Kasse im Foyer.'); return; }
      FilmPlayer.open(f, false); return;
    }
    if (key === 'videoteca') { this.videoteca(); return; }
    if (key.startsWith('poster:')) { this.filmCard(key.slice(7)); return; }
  },
  statusHTML(f) {
    return this.isPassed(f.id) ? '<span class="bst ok">' + libWord('Vista') + ' ✓</span>' : this.isSeen(f.id) ? '<span class="bst">Gesehen – Fragen offen</span>' : '<span class="bst new">' + libWord('Nueva') + '</span>';
  },
  infoSmall(f) { return esc(f.titleDe) + ' · ' + libWord(f.genre) + ' (' + esc(f.genreDe) + ') · ' + filmLines(f) + ' Sätze · ca. ' + Math.max(1, Math.round(filmSecs(f) / 60)) + ' Min.'; },
  filmRow(f, btns, on) { return '<div class="book film' + (on ? ' on' : '') + '" data-f="' + f.id + '"><img class="fpost" alt="" src="' + posterURL(f) + '"><div class="bi">' + libWord(f.title, 'bt') + '<small>' + this.infoSmall(f) + '</small>' + this.statusHTML(f) + '</div>' + btns + '</div>'; },
  // Plakat an der Wand: Infos zum Film
  filmCard(id) {
    const f = filmById(id); if (!f) return;
    let h = libHead(f.title, f.lvl);
    h += '<div class="fcard"><img class="fpost big" alt="" src="' + posterURL(f) + '"><div>' + esBlock(f.es, !!S.lib.de) + '<p class="hint">' + this.infoSmall(f) + '</p>' + this.statusHTML(f) + '</div></div>';
    h += '<h3>' + libWord('Sesiones') + '</h3><p>' + filmTimes(f).map(([hh, mm]) => '<span class="tag">' + hhmm(hh, mm) + '</span>').join(' ') + ' · ' + fmtEUR(FILM_PRICE) + '</p>';
    h += '<div class="row"><button class="btn" id="fcBuy">Karte bei Nacho ▸</button>' + (this.isSeen(f.id) ? '<button class="btn sec" id="fcSee">Nochmal ansehen</button>' : '') + '<button class="btn sec" id="fcDe">DE</button></div>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
    P.querySelector('#fcBuy').onclick = () => { UI.closePanel(); const it = this.npcIt('nacho'); if (it) Game.walkTo(it); };
    const see = P.querySelector('#fcSee'); if (see) see.onclick = () => FilmPlayer.open(f, true);
    P.querySelector('#fcDe').onclick = () => { S.lib.de = !S.lib.de; Game.save(); this.filmCard(id); };
  },
  // ---------- Kasse: Film, Vorstellung, Platz ----------
  taquilla(keep) {
    if (!keep || !this.sel) this.sel = { film: null, ti: null, row: null, seat: null };
    const s = this.sel, c = S.cine, lf = c.lf || 'all';
    let h = libHead('La taquilla', 'Kinokasse');
    h += '<p class="hint">Wähle Film, Vorstellung und Platz. Eine Karte kostet ' + fmtEUR(FILM_PRICE) + ' · im Geldbeutel: ' + fmtEUR(S.money) + '.</p>';
    h += '<div class="mbar"><div class="seg mf">' + [['all', 'Alle']].concat(LEVELS.map(l => [l, l])).map(([k, l]) => '<button data-lf="' + k + '" aria-pressed="' + (lf === k) + '">' + l + '</button>').join('') + '</div></div>';
    h += '<h3>' + libWord('Elige una película') + '</h3><div class="books">';
    for (const f of FILMS) if (lf === 'all' || f.lvl === lf || f.id === s.film) h += this.filmRow(f, '<button class="btn' + (s.film === f.id ? '' : ' sec') + '" data-pick="' + f.id + '">' + (s.film === f.id ? '✓' : 'Wählen') + '</button>', s.film === f.id);
    h += '</div>';
    const f = filmById(s.film);
    if (f) {
      h += '<h3 id="tSes">' + libWord('La sesión') + ' <small>' + esc(f.title) + '</small></h3><div class="times">' + filmTimes(f).map(([hh, mm], i) => '<button class="btn' + (s.ti === i ? '' : ' sec') + '" data-ti="' + i + '"><b>' + hhmm(hh, mm) + '</b><small>' + esc(timeES(hh, mm)) + '</small></button>').join('') + '</div>';
    }
    if (f && s.ti != null) {
      h += '<h3 id="tSeat">' + libWord('Elige tu asiento') + '</h3><div class="seats"><div class="scr">' + libWord('Pantalla') + '</div>';
      for (let r = 1; r <= SEAT_ROWS; r++) {
        h += '<div class="srow"><span class="rl">' + libWord('Fila') + ' ' + r + '</span>';
        for (let n = 1; n <= SEAT_COLS; n++) {
          const occ = seatTaken(f.id, s.ti, r, n), on = s.row === r && s.seat === n;
          h += (n === 6 ? '<i class="aisle"></i>' : '') + '<button class="st' + (occ ? ' occ' : '') + (on ? ' on' : '') + '" data-r="' + r + '" data-n="' + n + '"' + (occ ? ' disabled' : '') + ' aria-label="Reihe ' + r + ', Platz ' + n + (occ ? ' (besetzt)' : '') + '">' + n + '</button>';
        }
        h += '</div>';
      }
      h += '<div class="slg"><span><i class="st"></i>' + libWord('Libre') + '</span><span><i class="st occ"></i>' + libWord('Ocupada') + '</span><span><i class="st on"></i>Dein Platz</span></div></div>';
    }
    if (f && s.ti != null && s.row) {
      const [hh, mm] = filmTimes(f)[s.ti];
      h += '<div class="tsum" id="tSum"><b>' + libWord('Tu entrada') + '</b><span>«' + esc(f.title) + '» · ' + hhmm(hh, mm) + ' · ' + libWord('Fila') + ' ' + s.row + ', ' + libWord('Butaca') + ' ' + s.seat + ' · ' + fmtEUR(FILM_PRICE) + '</span><button class="btn" id="tBuy">Comprar ▸</button></div>';
    }
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs', 'taq');
    P.querySelectorAll('[data-lf]').forEach(b => b.onclick = () => { c.lf = b.dataset.lf; Game.dirty = true; this.taquilla(true); });
    P.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { if (s.film !== b.dataset.pick) Object.assign(s, { film: b.dataset.pick, ti: null, row: null, seat: null }); this.taquilla(true); this.scrollTo('#tSes'); });
    P.querySelectorAll('[data-ti]').forEach(b => b.onclick = () => { s.ti = +b.dataset.ti; s.row = s.seat = null; this.taquilla(true); this.scrollTo('#tSeat'); });
    P.querySelectorAll('.seats button.st').forEach(b => b.onclick = () => { s.row = +b.dataset.r; s.seat = +b.dataset.n; this.taquilla(true); this.scrollTo('#tSum'); });
    const buy = P.querySelector('#tBuy');
    if (buy) buy.onclick = () => {
      this.pending = Object.assign({}, s);
      UI.closePanel();
      const it = this.npcIt('nacho');
      if (it) { Game.interact(it); } else { this.pending = null; UI.toast('Nacho ist an der Kasse im Kino.'); }
    };
  },
  scrollTo(sel) { const el = $('#panel ' + sel); if (el) el.scrollIntoView({ block: 'nearest' }); },
  // ---------- nach dem Film ----------
  finished(f, free) {
    const c = S.cine;
    c.seen[f.id] = (c.seen[f.id] || 0) + 1; c.last = f.id;
    if (!free && c.ticket && c.ticket.film === f.id) c.ticket = null;
    c.snack = null;
    UI.updateHud(); Game.save();
  },
  passed(id, score) {
    const was = this.isPassed(id);
    S.cine.passed[id] = { ok: true, ts: was ? S.cine.passed[id].ts : Date.now(), score };
    Game.save(); UI.updateHud();
    return !was;
  },
  doc(f) {
    return { id: f.id, title: f.title, titleDe: f.titleDe, lvl: f.lvl, kind: 'film', film: true, paras: f.scenes.map(sc => sc.lines.map(l => ({ es: l[1], de: l[2], who: f.cast[l[0]].name }))), q: f.q };
  },
  transcript(f) { FilmPlayer.halt(); Reader.open(this.doc(f)); },
  // ---------- Kinokarte mit Stempeln ----------
  cardPanel() {
    let h = libHead('Tarjeta Cine Avenida', 'Kinokarte');
    if (!S.cine.card) h += '<p class="hint">Die Karte bekommst du mit deiner ersten Kinokarte bei Nacho.</p>';
    h += '<p>' + libWord('Sellos') + ': <b>' + this.stamps() + ' / ' + FILMS.length + '</b></p><div class="fstamps">';
    for (const f of FILMS) h += '<div class="fst' + (this.isPassed(f.id) ? ' ok' : '') + '"><img alt="" src="' + posterURL(f) + '">' + (this.isPassed(f.id) ? '<b>VISTA</b>' : '') + '<small>' + esc(f.title) + '</small></div>';
    h += '</div><p class="hint">Einen Stempel gibt es, wenn du nach dem Film die Fragen richtig beantwortest.' + (S.cine.poster ? ' Nachos Geschenk hast du schon bekommen.' : ' Mit drei Stempeln hat Nacho ein Geschenk für dich.') + '</p>';
    UI.panel(h).querySelector('.sheet').classList.add('libs');
  },
  // ---------- Videothek ----------
  async videoteca(tab) {
    const c = S.cine, tk = this.vtok = (this.vtok || 0) + 1; if (tab) c.vtab = tab; tab = c.vtab || 'pelis';
    let h = libHead('La videoteca', 'Videothek', '<button class="btn sec" id="vCard" style="margin-left:auto">Kinokarte</button>');
    h += '<div class="seg wide mtabs">' + [['pelis', 'Películas', 'Filme nochmal sehen'], ['mis', 'Mis vídeos', 'eigene Videos']].map(([k, es, de]) => '<button data-t="' + k + '" aria-pressed="' + (k === tab) + '">' + esc(es) + '<small>' + esc(de) + '</small></button>').join('') + '</div>';
    if (tab === 'pelis') {
      h += '<p class="hint">Filme, die du schon gesehen hast, kannst du hier kostenlos nochmal ansehen – auch mit deutschen Untertiteln.</p><div class="books">';
      for (const f of FILMS) {
        const seen = this.isSeen(f.id) || this.isPassed(f.id);
        h += this.filmRow(f, seen ? '<div class="col"><button class="btn" data-see="' + f.id + '">Ver ▸</button><button class="btn sec" data-txt="' + f.id + '">Texto</button></div>' : '<button class="btn sec" disabled title="Zuerst mit Kinokarte im Saal ansehen">Erst im Saal</button>');
      }
      h += '</div>';
    } else {
      const list = await VideoDB.all();
      h += '<p class="hint">Eigene Videos (MP4/WebM) mit spanischen Untertiteln (.srt oder .vtt). Sie bleiben nur auf diesem Gerät.' + (TextDB.mode === 'idb' ? '' : ' Achtung: Dein Browser speichert hier nichts dauerhaft – die Videos verschwinden beim Schließen.') + '</p>';
      h += '<div class="row"><button class="btn" id="vAdd">Añadir un vídeo ＋</button></div>';
      if (!list.length) h += '<div class="empty">Noch keine eigenen Videos. Tipp: Viele Videos gibt es mit Untertiteldatei (.srt). Achte darauf, dass du das Video verwenden darfst.</div>';
      h += '<div class="books">' + list.map(v => '<div class="book"><i class="spine" style="background:#6a4f94">▶</i><div class="bi"><b class="bt">' + esc(v.title) + '</b><small>' + fmtSize(v.size || 0) + ' · ' + (v.subs && v.subs.length ? v.subs.length + ' Untertitel' : 'ohne Untertitel') + (v.subsDe && v.subsDe.length ? ' · DE ✓' : '') + '</small></div><div class="col"><button class="btn" data-play="' + esc(v.id) + '">Ver ▸</button><button class="btn sec" data-del="' + esc(v.id) + '" aria-label="Löschen">✕</button></div></div>').join('') + '</div>';
    }
    if (tk !== this.vtok) return;
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
    P.querySelector('#vCard').onclick = () => this.cardPanel();
    P.querySelectorAll('.mtabs button').forEach(b => b.onclick = () => this.videoteca(b.dataset.t));
    P.querySelectorAll('[data-see]').forEach(b => b.onclick = () => FilmPlayer.open(filmById(b.dataset.see), true));
    P.querySelectorAll('[data-txt]').forEach(b => b.onclick = () => this.transcript(filmById(b.dataset.txt)));
    const add = P.querySelector('#vAdd'); if (add) add.onclick = () => this.addVideo();
    P.querySelectorAll('[data-play]').forEach(b => b.onclick = async () => { const v = await VideoDB.get(b.dataset.play); if (v) VideoPlayer.open(v); });
    P.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!confirm('Dieses Video löschen?')) return; await VideoDB.del(b.dataset.del); this.videoteca('mis'); });
  },
  addVideo(rec) {
    const st = { file: null, subs: rec ? rec.subs : null, subsDe: rec ? rec.subsDe : null, sName: '', dName: '' };
    const draw = () => {
      let h = libHead(rec ? 'Untertitel ändern' : 'Añadir un vídeo', rec ? esc(rec.title) : 'Eigenes Video');
      if (!rec) h += '<label class="fbtn btn">Video wählen (MP4, WebM)<input type="file" id="avV" accept="video/*,.mp4,.webm,.m4v,.mov"></label><p class="hint" id="avVi">' + (st.file ? esc(st.file.name) + ' · ' + fmtSize(st.file.size) : 'Noch kein Video gewählt.') + '</p>';
      h += '<label class="fbtn btn sec">Spanische Untertitel (.srt / .vtt)<input type="file" id="avS" accept=".srt,.vtt,text/vtt,application/x-subrip,text/plain"></label><p class="hint">' + (st.subs ? st.subs.length + ' Untertitel' + (st.sName ? ' aus ' + esc(st.sName) : '') + ' ✓' : 'Ohne Untertitel kannst du das Video nur ansehen.') + '</p>';
      h += '<label class="fbtn btn sec">Deutsche Untertitel (optional)<input type="file" id="avD" accept=".srt,.vtt,text/vtt,application/x-subrip,text/plain"></label><p class="hint">' + (st.subsDe ? st.subsDe.length + ' Untertitel' + (st.dName ? ' aus ' + esc(st.dName) : '') + ' ✓' : 'Mit deutscher Datei zeigt „ES+DE" beide Zeilen.') + '</p>';
      if (!rec) h += '<label class="vfl">Titel<input type="text" id="avT" maxlength="80" value="' + esc(st.title || '') + '"></label>';
      h += '<div class="row"><button class="btn" id="avOk"' + ((rec || st.file) ? '' : ' disabled') + '>Speichern</button><button class="btn sec" id="avNo">Abbrechen</button></div>';
      const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
      const rd = (id, fn) => { const el = P.querySelector(id); if (el) el.onchange = () => { const fl = el.files[0]; if (fl) fn(fl); }; };
      rd('#avV', fl => {
        const probe = document.createElement('video');
        if (fl.type && !probe.canPlayType(fl.type)) UI.toast('Dieses Videoformat kann dein Browser vielleicht nicht abspielen. Am sichersten: MP4 (H.264) oder WebM.');
        st.file = fl; st.title = st.title || fl.name.replace(/\.[^.]+$/, '').replace(/[_.]+/g, ' '); draw();
      });
      const sub = key => fl => fl.text().then(t => { const cues = parseSubs(t); if (!cues.length) { UI.toast('In dieser Datei wurden keine Untertitel gefunden (.srt oder .vtt?).'); return; } st[key] = cues; st[key === 'subs' ? 'sName' : 'dName'] = fl.name; if (!rec && key === 'subs' && !st.title) st.title = fl.name.replace(/\.[^.]+$/, ''); draw(); });
      rd('#avS', sub('subs')); rd('#avD', sub('subsDe'));
      const ti = P.querySelector('#avT'); if (ti) ti.oninput = () => { st.title = ti.value; };
      P.querySelector('#avNo').onclick = () => this.videoteca('mis');
      P.querySelector('#avOk').onclick = async () => {
        try {
          if (rec) { rec.subs = st.subs; rec.subsDe = st.subsDe; await VideoDB.put(rec); UI.toast('Untertitel gespeichert ✓'); VideoPlayer.open(rec); return; }
          const v = { id: 'v' + Date.now().toString(36), title: (st.title || 'Mi vídeo').trim().slice(0, 80) || 'Mi vídeo', blob: st.file, type: st.file.type, size: st.file.size, subs: st.subs || [], subsDe: st.subsDe || [], ts: Date.now() };
          await VideoDB.put(v); UI.toast('Video gespeichert ✓'); this.videoteca('mis');
        } catch (e) { UI.toast('Speichern hat nicht geklappt – vielleicht ist das Video zu groß für den Speicher des Browsers.'); }
      };
    };
    draw();
  }
};

// =====================================================================
// Untertitel: .srt und .vtt → [{ a, b, t }] (Sekunden)
// =====================================================================
function parseSubs(text) {
  const out = [], T = s => { const m = s.trim().match(/(?:(\d+):)?(\d{1,2}):(\d{1,2})(?:[.,](\d{1,3}))?/); return m ? (+(m[1] || 0)) * 3600 + (+m[2]) * 60 + (+m[3]) + (m[4] ? +(m[4].padEnd(3, '0')) / 1000 : 0) : null; };
  const blocks = String(text).replace(/^﻿/, '').replace(/\r\n?/g, '\n').split(/\n\s*\n/);
  for (const b of blocks) {
    const ls = b.split('\n'), k = ls.findIndex(l => l.includes('-->'));
    if (k < 0) continue;
    const [x, y] = ls[k].split('-->'), a = T(x), e = T(y);
    if (a == null || e == null) continue;
    const t = ls.slice(k + 1).join(' ').replace(/<[^>]*>/g, '').replace(/\{\\[^}]*\}/g, '').replace(/\s+/g, ' ').trim();
    if (t) out.push({ a, b: Math.max(e, a + 0.3), t });
  }
  return out.sort((p, q) => p.a - q.a);
}
// eigene Videos: IndexedDB (Speicher „video"), sonst nur für diese Sitzung
const VideoDB = {
  mem: {},
  async all() { await TextDB.init(); const l = TextDB.mode === 'idb' ? await TextDB.tx(st => st.getAll(), false, 'video') : Object.values(this.mem); return (l || []).sort((a, b) => b.ts - a.ts); },
  async get(id) { await TextDB.init(); return TextDB.mode === 'idb' ? TextDB.tx(st => st.get(id), false, 'video') : this.mem[id] || null; },
  async put(v) { await TextDB.init(); if (TextDB.mode === 'idb') return TextDB.tx(st => st.put(v), true, 'video'); this.mem[v.id] = v; },
  async del(id) { await TextDB.init(); if (TextDB.mode === 'idb') return TextDB.tx(st => st.delete(id), true, 'video'); delete this.mem[id]; }
};
// Untertitel-Zeile mit antippbaren Wörtern
function subHTML(es, de, mode, who) {
  if (mode === 'off') return '<span class="soff">Untertitel aus</span>';
  if (!es) return '';
  return (who ? '<b class="who">' + esc(who) + '</b>' : '') + '<span class="sn" data-ctx="' + esc(es) + '" data-de="' + esc(de || '') + '">' + wordsHTML(es) + '</span>' + (mode === 'esde' && de ? '<span class="sde">' + esc(de) + '</span>' : '');
}
const subSegHTML = mode => '<div class="seg" id="fSubM" title="Untertitel">' + [['es', 'ES'], ['esde', 'ES+DE'], ['off', 'Aus']].map(([k, l]) => '<button data-m="' + k + '" aria-pressed="' + (mode === k) + '">' + l + '</button>').join('') + '</div>';

// =====================================================================
// Film-Player: Pixel-Kurzfilme mit Stimmen und Untertiteln
// =====================================================================
const FilmPlayer = {
  f: null, free: false, cv: null, g: null, raf: 0, tok: 0, keyH: null,
  lines: [], li: 0, si: -1, actors: {}, items: {}, phase: 'title', pt: 0, now: 0, sceneT: 0,
  playing: false, done: false, lineDone: false, gap: 0, speakT: 0, safety: 0, finished: false,
  open(f, free) {
    this.halt();
    this.f = f; this.free = !!free; this.done = false; this.finished = false;
    this.lines = []; f.scenes.forEach((sc, si) => sc.lines.forEach(l => this.lines.push({ si, who: l[0], es: l[1], de: l[2], act: l[3] || [] })));
    const c = S.cine;
    let h = libHead(f.title, f.lvl + ' · ' + f.genreDe);
    h += '<div class="film"><div class="fscr"><canvas class="fcv" width="' + FILM_W + '" height="' + FILM_H + '"></canvas></div><div class="fsub" id="fSub"></div>';
    h += '<div class="fctl" id="fCtl"><button class="sb ap" id="fPrev" aria-label="Voriger Satz">' + ICON_PREV + '</button><button class="sb ap" id="fRep" aria-label="Satz wiederholen">' + ICON_REP + '</button><button class="sb ap big" id="fPlay" aria-label="Pause">' + ICON_PAUSE + '</button><button class="sb ap" id="fNext" aria-label="Nächster Satz">' + ICON_NEXT + '</button><span class="fpos" id="fPos"></span>';
    h += '<div class="seg" id="fSpd">' + [[0.8, 'Langsam'], [1, 'Normal']].map(([v, l]) => '<button data-s="' + v + '" aria-pressed="' + (Math.abs((c.spd || 1) - v) < 0.01) + '">' + l + '</button>').join('') + '</div>' + subSegHTML(c.sub || 'es') + '</div>';
    if (!(S.stats.filmTip > 1)) { h += '<p class="hint">Tippe auf ein Wort: Der Film hält an und du siehst die Übersetzung · lange drücken für Satzteile · ' + (UI.touch ? '' : 'Leertaste = Pause · ←/→ = Satz zurück/vor · R = wiederholen · ') + 'Am Ende: ganzer Text und Fragen.</p>'; S.stats.filmTip = (S.stats.filmTip || 0) + 1; }
    h += '</div>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('reader', 'filmp');
    this.cv = P.querySelector('.fcv'); this.g = this.cv.getContext('2d'); this.g.imageSmoothingEnabled = false;
    this.L1 = painter(FILM_W, FILM_H); this.L2 = painter(FILM_W, FILM_H);
    this.bind(P);
    this.li = 0; this.si = -1; this.phase = 'title'; this.pt = 0; this.playing = true; this.now = performance.now();
    this.ui();
    const loop = t => { if (!this.f) return; const dt = Math.min(0.1, (t - this.now) / 1000); this.now = t; this.step(dt); this.draw(); this.raf = requestAnimationFrame(loop); };
    this.raf = requestAnimationFrame(loop);
    if (!this.keyH) { this.keyH = e => this.key(e); addEventListener('keydown', this.keyH); }
  },
  bind(P) {
    const on = (id, fn) => { const el = P.querySelector(id); if (el) el.onclick = fn; };
    on('#fPlay', () => this.playing ? this.pause() : this.resume());
    on('#fRep', () => this.jump(this.li));
    on('#fPrev', () => this.jump(Math.max(0, this.li - 1)));
    on('#fNext', () => this.jump(Math.min(this.lines.length - 1, this.li + 1)));
    P.querySelectorAll('#fSpd button').forEach(b => b.onclick = () => { S.cine.spd = +b.dataset.s; Game.dirty = true; P.querySelectorAll('#fSpd button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    P.querySelectorAll('#fSubM button').forEach(b => b.onclick = () => { S.cine.sub = b.dataset.m; Game.dirty = true; P.querySelectorAll('#fSubM button').forEach(x => x.setAttribute('aria-pressed', x === b)); this.subs(); });
    P.querySelector('#fSub').addEventListener('pointerdown', e => { if (e.target.closest('.w') && this.playing) this.pause(); });
    P.querySelector('[data-close]').onclick = () => { this.halt(); UI.closePanel(); };
    this.cv.onclick = () => { if (this.done) return; this.playing ? this.pause() : this.resume(); };
  },
  key(e) {
    if (!this.f || $('#panel').hidden || !$('#panel .filmp') || /INPUT|TEXTAREA/.test(e.target.tagName) || this.done) return;
    if (e.key === ' ') { e.preventDefault(); this.playing ? this.pause() : this.resume(); }
    else if (e.key === 'ArrowLeft') this.jump(Math.max(0, this.li - 1));
    else if (e.key === 'ArrowRight') this.jump(Math.min(this.lines.length - 1, this.li + 1));
    else if (e.key === 'r' || e.key === 'R') this.jump(this.li);
  },
  halt() {
    if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0;
    this.tok++; this.playing = false; Voice.stop();
    this.f = null;
  },
  pause() { if (!this.playing) return; this.playing = false; this.tok++; Voice.stop(); this.ui(); },
  resume() { if (this.playing || this.done) return; this.playing = true; if (this.phase === 'line') this.startLine(this.li, true); this.ui(); },
  // Szene aufbauen; Aktionen früherer Zeilen sofort anwenden
  enterScene(si, upTo) {
    const sc = this.f.scenes[si]; this.si = si; this.sceneT = 0;
    this.actors = {}; this.items = {};
    for (const [id, x, dir] of sc.cast || []) this.actors[id] = { id, x: x / 2, tx: x / 2, dir, vis: true, walkT: 0, emo: null, emoT: 0, faceAfter: null, outAfter: false };
    for (const [k, x] of sc.items || []) this.items[k] = { x: x / 2, t0: 0 };
    for (let i = 0; i < upTo; i++) if (this.lines[i].si === si) this.apply(this.lines[i].act, true);
  },
  actor(id) { return this.actors[id] || (this.actors[id] = { id, x: 0, tx: 0, dir: 0, vis: false, walkT: 0, emo: null, emoT: 0 }); },
  apply(acts, instant) {
    for (const [k, id, v] of acts) {
      if (k === 'in') { const a = this.actor(id), x = v / 2; if (!a.vis) { a.x = instant ? x : (x < FILM_W / 2 ? -12 : FILM_W + 12); a.vis = true; } a.tx = x; a.outAfter = false; if (instant) a.x = x; else a.dir = a.tx < a.x ? 1 : 3; }
      else if (k === 'out') { const a = this.actor(id); a.tx = v === 'l' ? -16 : FILM_W + 16; a.outAfter = true; if (instant) { a.x = a.tx; a.vis = false; } else a.dir = v === 'l' ? 1 : 3; }
      else if (k === 'to') { const a = this.actor(id); a.tx = v / 2; if (instant) a.x = a.tx; else if (Math.abs(a.tx - a.x) > 1) a.dir = a.tx < a.x ? 1 : 3; }
      else if (k === 'face') { const a = this.actor(id); if (!instant && Math.abs(a.tx - a.x) > 1) a.faceAfter = v; else a.dir = v; }
      else if (k === 'emo') { if (!instant) { const a = this.actor(id); a.emo = v; a.emoT = 2.2; } }
      else if (k === 'show') this.items[id] = { x: v / 2, t0: instant ? -9 : this.sceneT };
      else if (k === 'hide') delete this.items[id];
    }
  },
  jump(i) {
    if (!this.f || this.done) return;
    this.tok++; Voice.stop();
    this.li = i; this.enterScene(this.lines[i].si, i);
    this.phase = 'line'; this.playing = true;
    this.startLine(i);
    this.ui();
  },
  // eine Zeile: Aktionen, dann sprechen (Stimme der Figur) oder Lesezeit
  startLine(i, again) {
    const l = this.lines[i]; this.li = i; this.pt = 0; this.lineDone = false; this.gap = 0;
    if (!again) this.apply(l.act, false);
    const spd = S.cine.spd || 1, est = (1.1 + l.es.length * 0.062) / spd;
    const t = ++this.tok, cast = this.f.cast[l.who], vo = cast.voice || {};
    this.speakT = 0;
    if (S.settings.tts && Voice.ok()) {
      this.safety = est * 2.2 + 2.5;
      setTimeout(() => {
        if (t !== this.tok || !this.playing) return;
        try {
          speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(l.es.replace(/[«»"]/g, ''));
          const v = Voice.pick(!!vo.female); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'es-ES';
          u.rate = (S.settings.rate || 0.9) * (spd < 1 ? 0.82 : 1);
          u.pitch = clamp(1 + ((vo.pitch || 1) - 1) * 0.5, 0.75, 1.35);
          u.onend = () => { if (t === this.tok) this.lineDone = true; };
          u.onerror = e => { if (t !== this.tok) return; if (e && (e.error === 'interrupted' || e.error === 'canceled')) return; this.safety = this.pt + est; };
          speechSynthesis.speak(u);
        } catch (e) { this.safety = this.pt + est; }
      }, 280);
    } else this.safety = est + 0.6;
    this.subs(); this.ui();
  },
  step(dt) {
    if (!this.f) return;
    // Figuren bewegen sich auch während der Pause zu Ende
    for (const a of Object.values(this.actors)) {
      if (a.emoT > 0 && this.playing) { a.emoT -= dt; if (a.emoT <= 0) a.emo = null; }
      const d = a.tx - a.x;
      if (Math.abs(d) > 0.5) { const s = Math.sign(d) * Math.min(Math.abs(d), 42 * dt); a.x += s; a.walkT += dt; a.dir = d < 0 ? 1 : 3; }
      else if (a.walkT || a.faceAfter != null || a.outAfter) { a.x = a.tx; a.walkT = 0; if (a.faceAfter != null) { a.dir = a.faceAfter; a.faceAfter = null; } if (a.outAfter) { a.vis = false; a.outAfter = false; } }
    }
    if (!this.playing) return;
    this.sceneT += dt; this.pt += dt;
    if (this.phase === 'title') { if (this.pt > 3) { this.enterScene(this.lines[0].si, 0); this.phase = 'fadein'; this.pt = 0; } return; }
    if (this.phase === 'fadein') { if (this.pt > 0.5) { this.phase = 'line'; this.startLine(this.li); } return; }
    if (this.phase === 'fadeout') { if (this.pt > 0.5) { this.li++; this.enterScene(this.lines[this.li].si, this.li); this.phase = 'fadein'; this.pt = 0; } return; }
    if (this.phase === 'fin') { if (this.pt > 2.4 && !this.finished) this.end(); return; }
    if (this.phase === 'line') {
      if (this.lineDone || this.pt > this.safety) {
        this.gap += dt;
        if (this.gap > 0.55 / (S.cine.spd || 1)) {
          const n = this.li + 1;
          if (n >= this.lines.length) { this.phase = 'fin'; this.pt = 0; this.subs(); this.ui(); return; }
          if (this.lines[n].si !== this.si) { this.phase = 'fadeout'; this.pt = 0; this.tok++; return; }
          this.startLine(n);
        }
      }
    }
  },
  draw() {
    const g = this.g, f = this.f; if (!g || !f) return;
    g.fillStyle = '#000'; g.fillRect(0, 0, FILM_W, FILM_H);
    if (this.phase === 'title') { this.card(['CINE AVENIDA PRESENTA', f.title.replace(/[«»]/g, ''), f.lvl + ' · ' + f.genre]); return; }
    const sc = f.scenes[this.si]; if (!sc) return;
    g.drawImage(cached('fbg:' + sc.bg, () => (FILM_BG[sc.bg] || FILM_BG.salon)()), 0, 0);
    const FY = FILM_FY, L1 = this.L1, L2 = this.L2;
    L1.d.fill(0); L2.d.fill(0);
    for (const [k, it] of Object.entries(this.items)) {
      const I = FILM_ITEMS[k]; if (!I) continue;
      const y = FY + (FILM_ITEM_Y[I.at] || 0);
      if (I.at === 'table') filmTable(L1, Math.round(it.x), FY);
      I.draw(L1, Math.round(it.x), y, this.sceneT - it.t0);
    }
    g.drawImage(L1.done(), 0, 0);
    const cur = this.phase === 'line' ? this.lines[this.li] : null;
    const list = Object.values(this.actors).filter(a => a.vis).sort((a, b) => a.x - b.x);
    for (const a of list) {
      const cast = f.cast[a.id]; if (!cast) continue;
      const walking = Math.abs(a.tx - a.x) > 0.5, talk = cur && cur.who === a.id && !this.lineDone && this.playing;
      if (cast.animal) {
        const fr = walking ? ((a.walkT * 8) | 0) & 1 : (talk ? ((this.pt * 5) | 0) & 1 : ((this.sceneT * 1.5) | 0) & 1);
        const img = filmAnimal(cast.animal, fr, a.dir === 1 ? 1 : 3), y = cast.animal === 'loro' ? FY - 25 - img.height : FY - img.height + 1;
        g.drawImage(img, Math.round(a.x - img.width / 2), y);
        if (a.emo) filmEmote(L2, a.emo, Math.round(a.x), y - 4);
        continue;
      }
      const frames = cached('fc:' + f.id + ':' + a.id, () => makeCharacter(cast.look));
      const fr = walking ? WALK[((a.walkT * 8) | 0) % WALK.length] : (((this.sceneT + a.x * 0.13) % 4) > 3.85 ? 3 : 0);
      const img = frames[a.dir][fr] || frames[a.dir][0], bob = talk && ((this.pt * 6) | 0) % 2 ? -1 : 0;
      const x = Math.round(a.x - img.width / 2), y = FY - img.height + 1 + bob;
      g.drawImage(img, x, y);
      if (a.emo) filmEmote(L2, a.emo, Math.round(a.x), y - 3);
      else if (talk) { L2.px(Math.round(a.x), y - 4, KA('#ffffff')); L2.px(Math.round(a.x) - 1, y - 5, KA('#ffffff')); L2.px(Math.round(a.x) + 1, y - 5, KA('#ffffff')); }
    }
    g.drawImage(L2.done(), 0, 0);
    if (sc.rain) {
      g.fillStyle = 'rgba(20,30,70,0.2)'; g.fillRect(0, 0, FILM_W, FILM_H);
      g.fillStyle = 'rgba(200,220,255,0.55)';
      for (let i = 0; i < 70; i++) { const sp = 90 + hash2(i, 1, 3) * 50, x = (hash2(i, 2, 3) * (FILM_W + 30) - this.sceneT * sp * 0.25 + 400) % (FILM_W + 30), y = (hash2(i, 3, 3) * FILM_H + this.sceneT * sp) % FILM_H; g.fillRect(Math.round(x), Math.round(y), 1, 3); }
    }
    // Ein- und Ausblenden, Ende
    let fade = 0;
    if (this.phase === 'fadein') fade = 1 - this.pt / 0.5; else if (this.phase === 'fadeout') fade = this.pt / 0.5; else if (this.phase === 'fin') fade = Math.min(1, this.pt / 0.8);
    if (fade > 0) { g.fillStyle = 'rgba(0,0,0,' + clamp(fade, 0, 1) + ')'; g.fillRect(0, 0, FILM_W, FILM_H); }
    if (this.phase === 'fin' && this.pt > 0.8) { const k = 2, w = textW('FIN') * k; bigText(g, 'FIN', Math.round(FILM_W / 2 - w / 2), 36, '#f4efe6', k); }
    if (!this.playing && !this.done && this.phase !== 'fin') { g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, 0, FILM_W, FILM_H); g.fillStyle = '#f4efe6'; g.fillRect(72, 36, 6, 18); g.fillRect(82, 36, 6, 18); }
  },
  card(rows) {
    const g = this.g;
    rows.forEach((t, i) => { const s = t.toUpperCase(), w = textW(s); pixText(g, s, Math.round(FILM_W / 2 - w / 2), [26, 42, 58][i], ['#d9a640', '#f4efe6', '#9a9aa8'][i]); });
  },
  subs() {
    const el = $('#fSub'); if (!el) return;
    const l = this.phase === 'line' || this.phase === 'fadeout' ? this.lines[this.li] : null, mode = S.cine.sub || 'es';
    el.innerHTML = l ? subHTML(l.es, l.de, mode, this.f.cast[l.who].name) : this.phase === 'fin' ? '<span class="soff">Fin</span>' : '';
  },
  ui() {
    const b = $('#fPlay'); if (b) { const st = this.playing ? 'p' : 's'; if (b.dataset.st !== st) { b.dataset.st = st; b.innerHTML = this.playing ? ICON_PAUSE : ICON_PLAY; b.setAttribute('aria-label', this.playing ? 'Pause' : 'Weiter'); } }
    const p = $('#fPos'); if (p) p.textContent = (this.phase === 'title' ? 0 : this.li + 1) + ' / ' + this.lines.length;
  },
  end() {
    this.finished = true; this.done = true; this.playing = false; Voice.stop();
    const f = this.f; Cine.finished(f, this.free);
    const passed = Cine.isPassed(f.id), ctl = $('#fCtl'); if (!ctl) return;
    ctl.outerHTML = '<div class="fend"><p data-ctx="¡Fin! ¿Qué tal la película?">' + wordsHTML('¡Fin! ¿Qué tal la película?') + '</p><p class="hint">' + (passed ? 'Den Stempel für diesen Film hast du schon.' : 'Lies den ganzen Text und beantworte ' + f.q.length + ' Fragen – dann bekommst du einen Stempel auf deine Kinokarte.') + '</p><div class="row"><button class="btn" id="fTxt">Text und Fragen ▸</button><button class="btn sec" id="fAgain">Nochmal ansehen</button></div></div>';
    $('#fTxt').onclick = () => Cine.transcript(f);
    $('#fAgain').onclick = () => FilmPlayer.open(f, true);
    if (!this.free && Cine.questCount() >= 2) UI.updateHud();
  }
};

// =====================================================================
// Eigene Videos mit antippbaren Untertiteln
// =====================================================================
const VideoPlayer = {
  v: null, el: null, url: null, raf: 0, cur: -1, keyH: null,
  open(v) {
    this.halt();
    this.v = v; this.cur = -1;
    const c = S.cine, has = v.subs && v.subs.length;
    let h = libHead(v.title, 'Mein Video');
    h += '<div class="film"><div class="fscr vid"><video playsinline controls preload="metadata"></video></div><div class="fsub" id="vSub">' + (has ? '' : '<span class="soff">Keine Untertitel</span>') + '</div>';
    h += '<div class="fctl"><button class="sb ap" id="vPrev" aria-label="Voriger Satz">' + ICON_PREV + '</button><button class="sb ap" id="vRep" aria-label="Satz wiederholen">' + ICON_REP + '</button><button class="sb ap" id="vNext" aria-label="Nächster Satz">' + ICON_NEXT + '</button>';
    h += '<div class="seg" id="vSpd">' + [[0.75, '0,75×'], [1, '1×']].map(([r, l]) => '<button data-s="' + r + '" aria-pressed="' + (Math.abs((c.vspd || 1) - r) < 0.01) + '">' + l + '</button>').join('') + '</div>' + subSegHTML(c.sub || 'es') + '<button class="btn sec" id="vEdit">Untertitel…</button></div>';
    if (has) h += '<details class="sinfo"><summary>' + libWord('Todos los subtítulos') + ' <small>' + v.subs.length + ' Zeilen · antippen zum Springen</small></summary><ol class="cues">' + v.subs.map((q, i) => '<li data-i="' + i + '"><span class="ct">' + fmtTime(q.a) + '</span>' + esc(q.t) + '</li>').join('') + '</ol></details>';
    h += '</div>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('reader', 'filmp');
    const el = this.el = P.querySelector('video');
    try { this.url = URL.createObjectURL(v.blob); el.src = this.url; } catch (e) { UI.toast('Das Video konnte nicht geladen werden.'); }
    el.playbackRate = c.vspd || 1;
    el.onerror = () => UI.toast('Dein Browser kann dieses Video nicht abspielen (Format?).');
    const on = (id, fn) => { const b = P.querySelector(id); if (b) b.onclick = fn; };
    on('#vPrev', () => this.seekCue(Math.max(0, this.idxAt(el.currentTime - 0.3, true) - (this.cur >= 0 && el.currentTime - v.subs[this.cur].a < 1 ? 1 : 0))));
    on('#vRep', () => this.seekCue(Math.max(0, this.cur >= 0 ? this.cur : this.idxAt(el.currentTime, true))));
    on('#vNext', () => this.seekCue(Math.min((v.subs || []).length - 1, this.idxAt(el.currentTime, true) + 1)));
    on('#vEdit', () => { this.halt(); Cine.addVideo(v); });
    P.querySelectorAll('#vSpd button').forEach(b => b.onclick = () => { c.vspd = +b.dataset.s; el.playbackRate = c.vspd; Game.dirty = true; P.querySelectorAll('#vSpd button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    P.querySelectorAll('#fSubM button').forEach(b => b.onclick = () => { c.sub = b.dataset.m; Game.dirty = true; P.querySelectorAll('#fSubM button').forEach(x => x.setAttribute('aria-pressed', x === b)); this.cur = -2; this.tick(); });
    P.querySelectorAll('.cues li').forEach(li => li.onclick = () => { this.seekCue(+li.dataset.i); el.play().catch(() => { }); });
    P.querySelector('#vSub').addEventListener('pointerdown', e => { if (e.target.closest('.w') && !el.paused) el.pause(); });
    P.querySelector('[data-close]').onclick = () => { this.halt(); UI.closePanel(); };
    const loop = () => { if (!this.v) return; this.tick(); this.raf = requestAnimationFrame(loop); };
    this.raf = requestAnimationFrame(loop);
    if (!this.keyH) { this.keyH = e => { if (!this.v || !this.el || $('#panel').hidden || /INPUT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === ' ') { e.preventDefault(); this.el.paused ? this.el.play().catch(() => { }) : this.el.pause(); } }; addEventListener('keydown', this.keyH); }
  },
  idxAt(t, prev) { const s = (this.v && this.v.subs) || []; let k = -1; for (let i = 0; i < s.length; i++) { if (s[i].a <= t + 0.05) k = i; else break; } if (!prev && k >= 0 && t > s[k].b) return -1; return k; },
  seekCue(i) { const q = this.v.subs && this.v.subs[i]; if (!q || !this.el) return; this.el.currentTime = q.a + 0.01; this.cur = -2; this.tick(); },
  tick() {
    const v = this.v, el = this.el; if (!v || !el || !(v.subs && v.subs.length)) return;
    const i = this.idxAt(el.currentTime, false);
    if (i === this.cur) return;
    this.cur = i;
    const q = v.subs[i], box = $('#vSub'); if (!box) return;
    let de = '';
    if (q && v.subsDe && v.subsDe.length) { const mid = (q.a + q.b) / 2, d = v.subsDe.find(x => x.a <= mid && x.b >= mid) || v.subsDe.find(x => x.a < q.b && x.b > q.a); de = d ? d.t : ''; }
    box.innerHTML = q ? subHTML(q.t, de, S.cine.sub || 'es', '') : '';
    document.querySelectorAll('#panel .cues li').forEach(li => li.classList.toggle('cur', +li.dataset.i === i));
  },
  halt() {
    if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0;
    if (this.el) { try { this.el.pause(); this.el.removeAttribute('src'); this.el.load(); } catch (e) { } }
    if (this.url) { try { URL.revokeObjectURL(this.url); } catch (e) { } }
    this.el = null; this.url = null; this.v = null;
  }
};
