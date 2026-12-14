'use strict';
// =====================================================================
// Musikecke der Bibliothek: Lieder mitlesen (Zeilen auf Deutsch, Wörter
// antippen, Vorlesen), Infokarten zu bekannten Liedern, eigene Liedtexte,
// Sortieren/Filtern und eigene Audiodateien (MP3) mit Karaoke-Zeiten
// =====================================================================
const discHTML = (col, big) => '<i class="disc' + (big ? ' big' : '') + '" style="--c:' + esc(col || LEVEL_COL.mis) + '"></i>';
// Spanische Erklärsätze zum Antippen, auf Wunsch mit Deutsch darunter
const esBlock = (pairs, de) => '<div class="esb' + (de ? ' de' : '') + '">' + pairs.map(([es, d]) => '<span class="sn" data-ctx="' + esc(es) + '" data-de="' + esc(d) + '">' + wordsHTML(es) + '</span>' + (de ? '<span class="sde">' + esc(d) + '</span>' : '')).join(' ') + '</div>';
const esHead = (es, de) => '<h3>' + libWord(es) + (S.lib.de ? ' <small class="hde">' + esc(de) + '</small>' : '') + '</h3>';
const MUSIC_LVLS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const MUSIC_SORTS = {
  std: [['lvl', 'Niveau ↑'], ['lvld', 'Niveau ↓'], ['plays', 'Meistgehört'], ['new', 'Neue zuerst'], ['az', 'A–Z']],
  famosas: [['year', 'Jahr: neueste'], ['yearu', 'Jahr: älteste'], ['artist', 'Interpret A–Z'], ['az', 'Titel A–Z'], ['plays', 'Meistgehört']],
  mias: [['ts', 'Zuletzt hinzugefügt'], ['lvl', 'Niveau ↑'], ['lvld', 'Niveau ↓'], ['plays', 'Meistgehört'], ['az', 'A–Z']]
};
const azKey = s => String(s || '').replace(/^[¿¡«"'\s]+/, '');
const azCmp = (a, b) => azKey(a).localeCompare(azKey(b), 'es', { sensitivity: 'base' });
const lvlIdx = l => { const i = MUSIC_LVLS.indexOf(l); return i < 0 ? 9 : i; };
const playsOf = id => (id && S.lib.plays[id]) || 0;

const Music = {
  pending: null,
  async ownSongs() { try { return (await TextDB.all()).filter(t => t.cat === 'song').sort((a, b) => b.ts - a.ts); } catch (e) { return []; } },
  filt(tab) { const sorts = MUSIC_SORTS[tab] || MUSIC_SORTS.std, f = S.lib.mf[tab] || {}; return { f: f.f || '', s: sorts.some(x => x[0] === f.s) ? f.s : sorts[0][0] }; },
  // ---------- Übersicht mit Reitern ----------
  async panel(tab) {
    tab = SONG_TABS.some(t => t[0] === tab) ? tab : (S.lib.mtab || 'barrio');
    if (S.lib.mtab !== tab) { S.lib.mtab = tab; Game.dirty = true; }
    const own = await this.ownSongs(), F = this.filt(tab), sorts = MUSIC_SORTS[tab] || MUSIC_SORTS.std;
    let h = libHead('La música', 'Musik');
    h += '<div class="seg wide mtabs">' + SONG_TABS.map(([k, es, de]) => '<button data-t="' + k + '" aria-pressed="' + (k === tab) + '">' + esc(es) + '<small>' + esc(de) + '</small></button>').join('') + '</div>';
    // Filter (Niveau bzw. Stil) und Sortierung
    let items, keys, avail;
    if (tab === 'famosas') {
      keys = [...new Set(SONG_CARDS.map(c => c.genre))]; avail = keys;
      items = SONG_CARDS.map(c => ({ c, rec: own.find(t => t.card === c.id) || null }));
      if (F.f) items = items.filter(x => x.c.genre === F.f);
    } else {
      const all = tab === 'mias' ? own : SONGS.filter(x => x.src === tab);
      avail = [...new Set(all.map(x => x.lvl))];
      keys = tab === 'mias' ? MUSIC_LVLS.filter(l => l !== 'C1' || avail.includes('C1')) : LEVELS;
      items = F.f ? all.filter(x => x.lvl === F.f) : all.slice();
    }
    if (F.f && !keys.includes(F.f)) { F.f = ''; return this.setFilt(tab, { f: '' }); }
    h += '<div class="mbar"><div class="seg mf">' + ['', ...keys].map(k => '<button data-f="' + esc(k) + '" aria-pressed="' + (k === F.f) + '"' + (k && !avail.includes(k) ? ' disabled' : '') + '>' + (k ? esc(k) : 'Alle') + '</button>').join('') + '</div>';
    h += '<label class="msort"><span>Sortieren</span><select id="mSort">' + sorts.map(([k, l]) => '<option value="' + k + '"' + (k === F.s ? ' selected' : '') + '>' + esc(l) + '</option>').join('') + '</select></label></div>';
    this.sort(tab, items, F.s);
    if (tab === 'barrio' || tab === 'trad') {
      h += '<p class="hint">' + (tab === 'barrio' ? 'Lieder von Bands aus dem Viertel – alle Texte mit deutscher Übersetzung jeder Zeile.' : 'Alte Volkslieder und ein berühmtes Gedicht, frei von Urheberrechten – mit deutscher Übersetzung jeder Zeile.') + ' Am Ende gibt es drei Fragen.</p><div class="books">';
      for (const s of items) h += this.songRow(s);
      if (!items.length) h += '<div class="empty">Keine Lieder für diesen Filter.</div>';
      h += '</div>';
    } else if (tab === 'famosas') {
      h += '<p class="hint">Bekannte Lieder mit Infos und wichtigen Wörtern. Den Liedtext darf das Spiel nicht mitliefern (Urheberrecht) – du kannst ihn aber selbst einfügen. Er bleibt <b>nur auf diesem Gerät</b>.</p><div class="books">';
      for (const { c, rec } of items) {
        const pl = rec ? playsOf(rec.id) : 0;
        h += '<div class="book">' + discHTML(c.col) + '<div class="bi">' + libWord(c.title, 'bt') + '<small>' + esc(c.artist) + ' · ' + c.year + ' · ' + esc(c.genre) + (pl ? ' · ' + pl + '× gehört' : '') + '</small>' + (rec ? '<span class="bst ok">Text ✓</span>' : '') + (rec && S.lib.mp3[rec.id] ? ' <span class="bst mp3">♪ MP3</span>' : '') + '</div><button class="btn sec" data-card="' + c.id + '">Ansehen ▸</button></div>';
      }
      if (!items.length) h += '<div class="empty">Keine Lieder für diesen Filter.</div>';
      h += '</div>';
    } else {
      h += '<p class="hint">Füge Liedtexte ein, die du magst, oder lade eine .txt- oder .lrc-Datei. Sie bleiben <b>nur auf diesem Gerät</b>.' + (TextDB.mode === 'mem' ? ' <b>Achtung:</b> Hier kann nichts dauerhaft gespeichert werden.' : '') + '</p>';
      h += '<div class="row"><button class="btn" id="mAdd">＋ Lied hinzufügen</button></div><div class="books">';
      if (!own.length) h += '<div class="empty">Noch keine eigenen Lieder. Tipp: Bei „Famosas" findest du Infos zu bekannten Liedern und kannst den Text direkt dort einfügen.</div>';
      else if (!items.length) h += '<div class="empty">Keine Lieder für diesen Filter.</div>';
      for (const t of items) h += this.ownRow(t);
      h += '</div>';
    }
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
    P.querySelectorAll('.mtabs button').forEach(b => b.onclick = () => this.panel(b.dataset.t));
    P.querySelectorAll('.mf button').forEach(b => b.onclick = () => this.setFilt(tab, { f: b.dataset.f }));
    P.querySelector('#mSort').onchange = e => this.setFilt(tab, { s: e.target.value });
    P.querySelectorAll('[data-song]').forEach(b => b.onclick = () => Reader.open(this.fromSong(songById(b.dataset.song))));
    P.querySelectorAll('[data-card]').forEach(b => b.onclick = () => this.card(b.dataset.card));
    const add = P.querySelector('#mAdd'); if (add) add.onclick = () => this.addPanel(null);
    this.bindOwn(P, () => this.panel('mias'));
  },
  setFilt(tab, o) { S.lib.mf[tab] = Object.assign(this.filt(tab), o); Game.dirty = true; return this.panel(tab); },
  sort(tab, a, s) {
    const lv = x => lvlIdx(x.lvl), title = x => (x.c ? x.c.title : x.title), pl = x => x.c ? playsOf(x.c.id) + playsOf(x.rec && x.rec.id) : playsOf(x.id);
    const by = {
      lvl: (x, y) => lv(x) - lv(y) || azCmp(title(x), title(y)),
      lvld: (x, y) => lv(y) - lv(x) || azCmp(title(x), title(y)),
      plays: (x, y) => pl(y) - pl(x) || (x.c ? y.c.year - x.c.year : lv(x) - lv(y)) || azCmp(title(x), title(y)),
      new: (x, y) => (Library.isRead(x.id) - Library.isRead(y.id)) || lv(x) - lv(y) || azCmp(title(x), title(y)),
      az: (x, y) => azCmp(title(x), title(y)),
      ts: (x, y) => (y.ts || 0) - (x.ts || 0),
      year: (x, y) => y.c.year - x.c.year || azCmp(title(x), title(y)),
      yearu: (x, y) => x.c.year - y.c.year || azCmp(title(x), title(y)),
      artist: (x, y) => azCmp(x.c.artist, y.c.artist) || x.c.year - y.c.year
    };
    return a.sort(by[s] || by.lvl);
  },
  songRow(s) {
    const lines = s.p.reduce((a, st) => a + st.length, 0), pg = S.lib.prog[s.id], ok = Library.isRead(s.id), pl = playsOf(s.id);
    const st = ok ? '<span class="bst ok">' + libWord('Aprendida') + ' ✓</span>' : pg != null ? '<span class="bst">Seite ' + (pg + 1) + '</span>' : '<span class="bst new">' + libWord('Nueva') + '</span>';
    return '<div class="book">' + discHTML(s.col) + '<div class="bi">' + libWord(s.title, 'bt') + '<small>' + esc(s.titleDe) + ' · ' + esc(s.artist) + '</small><small>' + esc(s.genre) + ' · Niveau ' + s.lvl + ' · ' + lines + ' Zeilen' + (pl ? ' · ' + pl + '× gehört' : '') + '</small>' + st + (S.lib.mp3[s.id] ? ' <span class="bst mp3">♪ MP3</span>' : '') + '</div><button class="btn' + (ok ? ' sec' : '') + '" data-song="' + s.id + '">' + (ok ? 'Nochmal' : pg != null ? 'Weiter ▸' : 'Mitlesen ▸') + '</button></div>';
  },
  ownRow(t) {
    const card = t.card ? cardById(t.card) : null, pl = playsOf(t.id);
    return '<div class="book">' + discHTML(card ? card.col : LEVEL_COL.mis) + '<div class="bi"><span class="bt">' + esc(t.title) + '</span><small>' + (t.artist ? esc(t.artist) + ' · ' : '') + t.words + ' Wörter · ≈ ' + esc(t.lvl) + ' (' + t.known + ' % im Wörterbuch)' + (pl ? ' · ' + pl + '× gehört' : '') + '</small>' + (t.done ? '<span class="bst ok">Gelesen ✓</span>' : t.page ? '<span class="bst">Seite ' + (t.page + 1) + '</span>' : '') + (S.lib.mp3[t.id] ? ' <span class="bst mp3">♪ MP3</span>' : '') + '</div><button class="sb" data-del="' + esc(t.id) + '" aria-label="Löschen">' + ICON_DEL + '</button><button class="btn" data-open="' + esc(t.id) + '">Mitlesen ▸</button></div>';
  },
  // Öffnen und Löschen eigener Lieder (Liste und Karte)
  bindOwn(P, back) {
    P.querySelectorAll('[data-open]').forEach(b => b.onclick = async () => { const rec = await TextDB.get(b.dataset.open); if (rec) Reader.open(MyTexts.toDoc(rec)); });
    P.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
      if (b.dataset.sure) { await TextDB.del(b.dataset.del); await SongAudio.drop(b.dataset.del); back(); return; }
      b.dataset.sure = '1'; b.classList.add('warn'); UI.toast('Nochmal tippen zum Löschen.');
    });
  },
  // ---------- Infokarte zu einem bekannten Lied (Spanisch, Deutsch auf Wunsch) ----------
  async card(id) {
    const c = cardById(id); if (!c) return;
    const rec = (await this.ownSongs()).find(t => t.card === id), de = !!S.lib.de;
    if (this._cardShown !== id) { S.lib.plays[id] = playsOf(id) + 1; Game.dirty = true; this._cardShown = id; }
    let h = libHead(c.title, 'Bekanntes Lied', '<div class="seg"><button id="cDe" aria-pressed="' + de + '" title="Deutsche Übersetzung zeigen">DE</button></div>');
    h += '<div class="scard">' + discHTML(c.col, true) + '<dl>';
    for (const [k, v, w] of [['Artista', c.artist], ['Año', c.year], ['Estilo', c.genre, 1], ['Origen', c.from, 1]]) h += '<dt>' + libWord(k) + '</dt><dd>' + (w ? libWord(v) : esc(v)) + '</dd>';
    h += '</dl></div>';
    h += esHead('¿De qué trata?', 'Worum geht es?') + esBlock(c.es, de);
    h += esHead('Datos curiosos', 'Gut zu wissen') + esBlock(c.notes, de);
    h += esHead('Palabras importantes', 'Wichtige Wörter') + '<p class="hint">Antippen für die Übersetzung und zum Speichern im Vokabelheft. „DE" oben zeigt alle Sätze auf Deutsch.</p><div class="kw">' + c.words.map(([es, d]) => '<span class="kwi">' + libWord(es) + '<small>' + esc(d) + '</small></span>').join('') + '</div>';
    h += esHead('Tu letra', 'Dein Liedtext');
    if (rec) h += '<div class="books">' + this.ownRow(rec) + '</div>';
    else h += '<p class="hint">Den Liedtext darf das Spiel nicht mitliefern (Urheberrecht). Kopiere ihn zum Beispiel von einer Liedtext-Seite und füge ihn hier ein (oder lade eine .txt- bzw. .lrc-Datei) – er bleibt nur auf diesem Gerät. Danach kannst du jedes Wort antippen, dir den Text vorlesen lassen und eine eigene MP3 dazu abspielen.</p><div class="row"><button class="btn" id="cAdd">＋ Text einfügen</button></div>';
    h += '<div class="row"><button class="btn sec" id="cBack">◀ Zur Liste</button></div>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
    P.querySelector('#cDe').onclick = () => { S.lib.de = !S.lib.de; Game.dirty = true; const y = P.querySelector('.sheet').scrollTop; this.card(id).then(() => { const s = $('#panel .sheet'); if (s) s.scrollTop = y; }); };
    P.querySelector('#cBack').onclick = () => { this._cardShown = null; this.panel('famosas'); };
    P.querySelector('[data-close]').onclick = () => { this._cardShown = null; UI.closePanel(); };
    const add = P.querySelector('#cAdd'); if (add) add.onclick = () => this.addPanel(c);
    this.bindOwn(P, () => this.card(id));
  },
  // ---------- Eigenes Lied hinzufügen (.txt oder .lrc mit Zeitmarken) ----------
  addPanel(card) {
    this.pending = null;
    let h = libHead('Añadir una canción', card ? card.title : 'Lied hinzufügen');
    h += '<div class="form"><div class="fl2">Titel</div><input id="sTitle" maxlength="80" autocomplete="off" placeholder="z. B. Si tú me besas">';
    h += '<div class="fl2">Interpret</div><input id="sArtist" maxlength="80" autocomplete="off" placeholder="Wer singt das Lied?">';
    h += '<div class="fl2">Liedtext</div><textarea id="sText" placeholder="Füge hier den spanischen Liedtext ein – eine Zeile pro Liedzeile, Strophen durch eine Leerzeile getrennt."></textarea>';
    h += '<div class="fl2">oder Datei</div><input type="file" id="sFile" accept=".txt,.lrc,text/plain"><p class="hint" id="sInfo"></p></div>';
    h += '<div class="row"><button class="btn sec" id="sBack">Abbrechen</button><button class="btn" id="sOk">Speichern ▸</button></div>';
    h += '<p class="hint">Der Text bleibt nur auf diesem Gerät. Eine .lrc-Datei enthält zusätzlich die Zeiten jeder Zeile – mit einer MP3 (im Lesemodus über „♪ MP3") leuchten die Zeilen dann mit. Viele Wörter aus Reggaeton und Salsa (pa\', to\', na\', enamorao …) kennt das Wörterbuch schon.</p>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
    const ti = P.querySelector('#sTitle'), ar = P.querySelector('#sArtist'), ta = P.querySelector('#sText');
    if (card) { ti.value = card.title; ar.value = card.artist; }
    const info = t => { P.querySelector('#sInfo').textContent = t; };
    P.querySelector('#sBack').onclick = () => card ? this.card(card.id) : this.panel('mias');
    P.querySelector('#sFile').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try {
        let text = decodeText(await f.arrayBuffer()), lrc = null;
        if (/\.lrc$/i.test(f.name) || isLRC(text)) {
          const L = parseLRC(text); if (!L.lines.some(x => x.text)) throw new Error('leer');
          lrc = L.lines; text = lrcText(L.lines);
          if (!ti.value.trim() && L.meta.ti) ti.value = L.meta.ti.slice(0, 80);
          if (!ar.value.trim() && L.meta.ar) ar.value = L.meta.ar.slice(0, 80);
        }
        if (!text.trim()) throw new Error('leer');
        this.pending = { text, src: lrc ? 'lrc' : 'txt', lrc };
        if (!ti.value.trim()) ti.value = f.name.replace(/\.(txt|lrc)$/i, '').slice(0, 80);
        ta.value = text.length > 4000 ? text.slice(0, 4000) + ' …' : text; ta.readOnly = true;
        info('Geladen: ' + wordCount(text) + ' Wörter' + (lrc ? ', mit Zeiten für ' + lrc.filter(x => x.text).length + ' Zeilen' : '') + '.');
      } catch (err) { this.pending = null; info('Die Datei konnte nicht gelesen werden.'); }
    };
    P.querySelector('#sOk').onclick = async () => {
      const text = this.pending ? this.pending.text : ta.value;
      if (wordCount(text) < 3) { info('Bitte füge zuerst einen Liedtext ein oder wähle eine Datei.'); return; }
      const est = MyTexts.estimate(text), title = ti.value.trim() || text.trim().split(/\s+/).slice(0, 4).join(' ');
      const rec = { id: 's' + Date.now().toString(36), cat: 'song', card: card ? card.id : null, title, artist: ar.value.trim(), text, ts: Date.now(), words: wordCount(text), known: est.known, lvl: est.lvl, page: 0, done: false, src: this.pending ? this.pending.src : 'paste' };
      const lrc = this.pending && this.pending.lrc;
      try {
        // Text zu einer Liedkarte ersetzen: eine schon angehängte MP3 wandert mit
        let keep = null;
        if (card) for (const old of (await this.ownSongs()).filter(t => t.card === card.id)) { const a = await TextDB.aGet(old.id).catch(() => null); if (a && a.blob) keep = a; await TextDB.del(old.id); await SongAudio.drop(old.id); }
        await TextDB.put(rec);
        const times = lrc ? mapTimes(this.ownDoc(rec), lrc).times : null;
        if (keep || times) await SongAudio.store({ id: rec.id, blob: keep ? keep.blob : null, name: keep ? keep.name : '', type: keep ? keep.type : '', size: keep ? keep.size : 0, ts: Date.now(), times });
      } catch (err) { info('Speichern hat nicht geklappt (zu groß?).'); return; }
      this.pending = null;
      Reader.open(this.ownDoc(rec));
    };
  },
  // ---------- Lieder als Lesemodus-Dokument ----------
  fromSong(s) {
    return { id: s.id, title: s.title, titleDe: s.titleDe, lvl: s.lvl, kind: 'cancion', song: true, src: s.src, col: s.col, artist: s.artist, genre: s.genre, info: s.info, paras: s.p.map(st => st.map(([es, de]) => ({ es, de }))), cho: s.cho, q: s.q };
  },
  // eigener Liedtext: Zeilen bleiben Zeilen, Leerzeilen trennen Strophen; Refrain = Strophe, die mehrmals vorkommt
  ownDoc(rec) {
    const stanzas = rec.text.replace(/\r/g, '').split(/\n\s*\n/).map(b => b.split('\n').map(l => l.trim()).filter(Boolean)).filter(a => a.length);
    const paras = stanzas.map(lines => lines.flatMap(l => wordCount(l) > 18 ? l.split(/(?<=[.!?…,;])\s+/).filter(Boolean) : [l]).map(es => ({ es, de: '' })));
    const key = st => st.map(x => x.es.toLowerCase().replace(/[^a-záéíóúüñ]+/g, '')).join('|'), n = {};
    paras.forEach(st => { const k = key(st); n[k] = (n[k] || 0) + 1; });
    const cho = paras.map((st, i) => n[key(st)] > 1 && st.length > 1 ? i : -1).filter(i => i >= 0);
    const card = rec.card ? cardById(rec.card) : null;
    return { id: rec.id, own: true, song: true, col: card ? card.col : LEVEL_COL.mis, title: rec.title, artist: rec.artist, genre: card ? card.genre : '', info: card ? card.es : null, lvl: rec.lvl, paras, cho, page: rec.page || 0 };
  }
};

// =====================================================================
// LRC-Dateien: [mm:ss.xx]Zeile – mehrere Zeitmarken pro Zeile, [offset:],
// Wortzeiten <mm:ss.xx> werden entfernt
// =====================================================================
const LRC_TS = /^\[(\d{1,3}):(\d{1,2}(?:[.:]\d{1,3})?)\]/;
const isLRC = text => (text.match(/^\s*\[\d{1,3}:\d{1,2}(?:[.:]\d{1,3})?\]/gm) || []).length >= 3;
function parseLRC(text) {
  const out = [], meta = {}; let off = 0;
  for (const raw of String(text).replace(/\r/g, '').split('\n')) {
    const line = raw.trim(); if (!line) continue;
    const m = line.match(/^\[([a-z]{2,8}):([^\]]*)\]$/i);
    if (m && !/^\d/.test(m[1])) { const k = m[1].toLowerCase(); if (k === 'offset') off = (parseInt(m[2], 10) || 0) / 1000; else meta[k] = m[2].trim(); continue; }
    const ts = []; let rest = line, mm;
    while ((mm = rest.match(LRC_TS))) { ts.push(+mm[1] * 60 + parseFloat(mm[2].replace(':', '.'))); rest = rest.slice(mm[0].length).trim(); }
    if (!ts.length) continue;
    rest = rest.replace(/<\d{1,3}:\d{1,2}(?:[.:]\d{1,3})?>/g, '').replace(/\s+/g, ' ').trim();
    for (const t of ts) out.push({ t, text: rest });
  }
  // positiver Offset = Text erscheint früher
  for (const x of out) x.t = Math.max(0, x.t - off);
  out.sort((a, b) => a.t - b.t);
  return { lines: out, meta };
}
// Text aus einer LRC-Datei: leere Zeitmarken oder lange Pausen trennen Strophen
function lrcText(lines) {
  const gaps = []; for (let i = 1; i < lines.length; i++) if (lines[i].text && lines[i - 1].text) gaps.push(lines[i].t - lines[i - 1].t);
  gaps.sort((a, b) => a - b);
  const med = gaps.length ? gaps[gaps.length >> 1] : 4, lim = Math.max(6, med * 2), out = [];
  let prev = null;
  for (const x of lines) {
    if (!x.text) { if (out.length && out[out.length - 1] !== '') out.push(''); prev = null; continue; }
    if (prev != null && x.t - prev > lim && out.length && out[out.length - 1] !== '') out.push('');
    out.push(x.text); prev = x.t;
  }
  return out.join('\n').trim();
}
// Zeiten den Zeilen des Lesemodus zuordnen (der Reihe nach, unscharf verglichen)
const normToks = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
function lineSim(a, b) {
  if (!a.length || !b.length) return 0;
  const sb = new Set(b); let n = 0; for (const w of a) if (sb.has(w)) n++;
  const dice = 2 * n / (a.length + b.length), cont = Math.min(a.length, b.length) >= 3 ? n / a.length : 0;
  return Math.max(dice, cont * 0.9);
}
function mapTimes(doc, lrc) {
  const sents = doc.paras.flat(), L = lrc.filter(x => x.text), T = L.map(x => normToks(x.text)), times = sents.map(() => null);
  let j = 0, hit = 0;
  sents.forEach((s, i) => {
    const a = normToks(s.es); if (!a.length) return;
    let best = -1, bs = 0;
    for (let k = Math.max(0, j - 1); k < Math.min(L.length, j + 8); k++) { const sc = lineSim(a, T[k]) - (k < j ? 0.15 : 0) - (k - j) * 0.01; if (sc > bs) { bs = sc; best = k; } }
    if (best >= j && bs >= 0.5) { times[i] = L[best].t; j = best + 1; hit++; }
  });
  // passt kaum etwas, aber die Zeilenzahl stimmt: der Reihe nach zuordnen
  if (hit < sents.length * 0.5 && L.length === sents.length) { L.forEach((x, i) => { times[i] = x.t; }); hit = L.length; }
  return { times, hit, n: sents.length };
}
const ICON_PLAY = '<svg viewBox="0 0 16 16"><path fill="#2a1d17" d="M4 2h2v1h2v1h2v1h2v1h2v4h-2v1h-2v1H8v1H6v1H4z"/></svg>';
const ICON_PAUSE = '<svg viewBox="0 0 16 16"><path fill="#2a1d17" d="M3 2h4v12H3zm6 0h4v12H9z"/></svg>';
const fmtTime = t => { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
const fmtSize = b => (b / 1048576).toFixed(1).replace('.', ',') + ' MB';

// =====================================================================
// Eigene Audiodatei zu einem Lied: bleibt in IndexedDB auf dem Gerät.
// Datensatz: { id: Lied-ID, blob, name, type, size, ts, times: [Sekunden|null pro Zeile] }
// =====================================================================
const SongAudio = {
  el: null, id: null, rec: null, url: null, raf: 0, sync: null, drag: false, lastCur: -2,
  audio() {
    if (this.el) return this.el;
    const a = this.el = new Audio(); a.preload = 'auto';
    a.addEventListener('loadedmetadata', () => { this.rate(); this.ui(); });
    a.addEventListener('play', () => { this.rate(); this.loop(); this.ui(); });
    a.addEventListener('pause', () => this.ui());
    a.addEventListener('ended', () => { this.ui(); if (this.sync) this.endSync(true); });
    a.addEventListener('timeupdate', () => { if (!this.raf) this.ui(); });
    a.addEventListener('error', () => { if (this.url && a.src) UI.toast('Diese Datei kann der Browser leider nicht abspielen.'); });
    return a;
  },
  rate() { const a = this.el; if (a) { a.defaultPlaybackRate = a.playbackRate = S.lib.aspd || 1; } },
  has(id) { return this.id === id && !!(this.rec && this.rec.blob); },
  times(id) { return this.id === id && this.rec && Array.isArray(this.rec.times) ? this.rec.times : null; },
  playing() { return !!(this.el && this.url && !this.el.paused); },
  async load(id) {
    if (this.id === id) return this.rec;
    this.unload(); this.id = id;
    let r = null; try { r = await TextDB.aGet(id); } catch (e) { }
    if (this.id !== id) return null;
    this.rec = r || null;
    if (r && r.blob) { this.url = URL.createObjectURL(r.blob); this.audio().src = this.url; }
    this.mark(id, !!(r && r.blob));
    return this.rec;
  },
  unload() {
    this.endSync(false, false); this.pause();
    if (this.el) { this.el.removeAttribute('src'); try { this.el.load(); } catch (e) { } }
    if (this.url) URL.revokeObjectURL(this.url);
    this.url = null; this.rec = null; this.id = null;
  },
  mark(id, on) { if (!!S.lib.mp3[id] === on) return; if (on) S.lib.mp3[id] = 1; else delete S.lib.mp3[id]; Game.dirty = true; },
  async store(rec) {
    await TextDB.aPut(rec); this.mark(rec.id, !!rec.blob);
    if (this.id !== rec.id) return;
    if (this.rec && rec.blob && this.rec.blob === rec.blob) { this.rec = rec; return; } // nur Zeiten geändert: weiterspielen
    this.id = null; await this.load(rec.id);
  },
  async drop(id) { try { await TextDB.aDel(id); } catch (e) { } this.mark(id, false); if (this.id === id) this.unload(); },
  async attach(id, file) {
    if (!file) return false;
    if (!/^audio\//.test(file.type) && !/\.(mp3|m4a|aac|ogg|oga|opus|wav|flac|webm)$/i.test(file.name)) { UI.toast('Bitte eine Audiodatei wählen (z. B. MP3).'); return false; }
    let old = null; try { old = await TextDB.aGet(id); } catch (e) { }
    const type = file.type || 'audio/mpeg';
    try { await this.store({ id, blob: new Blob([file], { type }), name: file.name, type, size: file.size, ts: Date.now(), times: old && old.times || null }); }
    catch (e) { UI.toast('Speichern hat nicht geklappt (zu wenig Platz?).'); return false; }
    if (this.audio().canPlayType(type) === '') UI.toast('Achtung: Dieses Format spielt der Browser vielleicht nicht ab.');
    return true;
  },
  async setTimes(id, times) {
    let r = this.id === id ? this.rec : null; if (!r) try { r = await TextDB.aGet(id); } catch (e) { }
    await this.store(Object.assign({ id, blob: null, name: '', type: '', size: 0 }, r || {}, { times, ts: Date.now() }));
  },
  async removeAudio(id) {
    const t = this.times(id);
    if (t && t.some(x => x != null)) await this.store({ id, blob: null, name: '', type: '', size: 0, ts: Date.now(), times: t });
    else await this.drop(id);
  },
  // ---------- Abspielen ----------
  toggle() { const a = this.el; if (!a || !this.url) return; if (a.paused) { Voice.stop(); a.play().catch(() => UI.toast('Abspielen nicht möglich.')); } else a.pause(); },
  pause() { if (this.el && !this.el.paused) this.el.pause(); },
  halt() { this.endSync(false, false); this.pause(); },
  seek(t, play) { const a = this.el; if (!a || !this.url) return; try { a.currentTime = Math.max(0, t); } catch (e) { } if (play && a.paused) this.toggle(); this.ui(); },
  loop() {
    if (this.raf) return;
    const step = () => { this.raf = 0; this.ui(); if (this.playing()) this.raf = requestAnimationFrame(step); };
    this.raf = requestAnimationFrame(step);
  },
  // Zeiten mit Lücken: dazwischen gleichmäßig verteilen (nur fürs Mitleuchten)
  eff(times) {
    const t = times.slice();
    for (let i = 0; i < t.length; i++) {
      if (t[i] != null) continue;
      let a = i - 1; while (a >= 0 && t[a] == null) a--;
      let b = i + 1; while (b < t.length && times[b] == null) b++;
      if (a >= 0 && b < t.length) t[i] = t[a] + (times[b] - t[a]) * (i - a) / (b - a);
    }
    return t;
  },
  curLine(tm, now) { let c = -1; for (let i = 0; i < tm.length; i++) if (tm[i] != null && tm[i] <= now + 0.12) c = i; return c; },
  // Anzeige: Knopf, Schieber, Zeit und mitleuchtende Zeile
  ui() {
    const a = this.el, d = Reader.doc; if (!a || !d || d.id !== this.id || $('#panel').hidden) return;
    const pb = $('#aPlay'); if (!pb) return;
    const st = a.paused ? 'p' : 'q'; if (pb.dataset.st !== st) { pb.dataset.st = st; pb.innerHTML = a.paused ? ICON_PLAY : ICON_PAUSE; pb.setAttribute('aria-label', a.paused ? 'Abspielen' : 'Pause'); }
    const dur = isFinite(a.duration) ? a.duration : 0, pos = $('#aPos'), tl = $('#aTime');
    if (pos && !this.drag) { pos.max = dur || 1; pos.value = a.currentTime; }
    if (tl) tl.textContent = fmtTime(a.currentTime) + ' / ' + fmtTime(dur);
    if (this.sync) return;
    const tm = this.times(d.id);
    if (tm && Reader.mode === 'read') {
      const c = this.curLine(this.eff(tm), a.currentTime);
      if (c !== this.lastCur && (!a.paused || c >= 0)) { this.lastCur = c; Reader.cur = c; Reader.mark(); }
    }
  },
  // ---------- HTML für den Lesemodus ----------
  barHTML(d) {
    if (!this.has(d.id)) return '';
    return '<div class="abar"><button class="sb ap" id="aPlay" aria-label="Abspielen" data-st="p">' + ICON_PLAY + '</button><input type="range" id="aPos" min="0" max="1" step="0.1" value="0" aria-label="Position im Lied"><span id="aTime">0:00 / 0:00</span><div class="seg" id="aSpd">' + [[0.75, '0,75×'], [1, '1×']].map(([v, l]) => '<button data-v="' + v + '" aria-pressed="' + ((S.lib.aspd || 1) === v) + '">' + l + '</button>').join('') + '</div></div>'
      + (this.sync ? '<div class="syncbar"><button class="btn" id="sTap">Zeile ▸</button><span id="sCnt">' + Math.min(this.sync.k + 1, this.sync.times.length) + ' / ' + this.sync.times.length + '</span><button class="btn sec" id="sUndo" aria-label="Eine Zeile zurück">↶</button><button class="btn sec" id="sEnd">Fertig ✓</button><button class="btn sec" id="sStop">Abbrechen</button></div>' : '');
  },
  ltHTML(d, i) {
    if (this.sync || !this.has(d.id)) return '';
    const tm = this.times(d.id); if (!tm || tm[i] == null) return '';
    return '<button class="lt" data-t="' + tm[i].toFixed(2) + '" aria-label="Ab hier abspielen">' + fmtTime(tm[i]) + '</button>';
  },
  boxHTML(d) {
    const has = this.has(d.id), tm = this.times(d.id), n = Reader.sents.length, k = tm ? tm.filter(x => x != null).length : 0;
    let h = '<div class="abox">';
    if (this.sync) return h + '<p><b>⏱ Zeiten setzen</b></p><p class="hint">Das Lied läuft. Tippe auf „Zeile ▸" (oder die Leertaste), sobald die <b>umrandete</b> Zeile beginnt. „↶" geht eine Zeile zurück, „Fertig" speichert.</p></div>';
    if (!has) {
      h += '<p class="hint">Hast du dieses Lied als Audiodatei (z. B. MP3)? Füge sie hinzu – sie bleibt <b>nur auf diesem Gerät</b>. Dann läuft das Lied hier mit, und die Zeilen leuchten im Takt auf (Karaoke).</p>';
      if (tm && k) h += '<p class="hint">Zeiten für ' + k + ' von ' + n + ' Zeilen sind schon gespeichert.</p>';
    } else {
      h += '<p><b>♪ ' + esc(this.rec.name || 'Audiodatei') + '</b> <span class="hint">· ' + fmtSize(this.rec.size || 0) + '</span></p>';
      h += '<p class="hint">' + (k ? 'Zeiten für ' + k + ' von ' + n + ' Zeilen – die Zeilen leuchten beim Abspielen mit. Die kleinen Zeiten vor den Zeilen springen an diese Stelle.' : 'Noch keine Zeiten: Lade eine passende .lrc-Datei oder setze die Zeiten selbst, indem du beim Hören bei jeder Zeile tippst.') + '</p>';
    }
    if (TextDB.mode && TextDB.mode !== 'idb') h += '<p class="hint"><b>Achtung:</b> Auf diesem Gerät bleibt die Datei nur, bis das Spiel geschlossen wird.</p>';
    h += '<div class="row">';
    h += '<label class="btn' + (has ? ' sec' : '') + ' fbtn">' + (has ? 'Andere Datei' : '♪ MP3 wählen') + '<input type="file" id="aFile" accept="audio/*,.mp3,.m4a,.ogg,.wav"></label>';
    h += '<label class="btn sec fbtn">.lrc laden<input type="file" id="aLrc" accept=".lrc,text/plain"></label>';
    if (has) h += '<button class="btn sec" id="aSync">⏱ Zeiten selbst setzen</button>';
    if (k) h += '<button class="btn sec" id="aClr">Zeiten löschen</button>';
    if (has) h += '<button class="btn sec" id="aDel">MP3 entfernen</button>';
    return h + '</div></div>';
  },
  // ---------- Bedienung im Lesemodus ----------
  bind(P, d) {
    const on = (id, fn) => { const el = P.querySelector(id); if (el) el.onclick = fn; };
    const re = () => { if (Reader.doc === d && Reader.mode === 'read') Reader.render(); };
    on('#aPlay', () => this.toggle());
    const pos = P.querySelector('#aPos');
    if (pos) {
      pos.oninput = () => { this.drag = true; const tl = $('#aTime'); if (tl && this.el) tl.textContent = fmtTime(+pos.value) + ' / ' + fmtTime(this.el.duration); };
      pos.onchange = () => { this.drag = false; this.seek(+pos.value); };
      pos.onpointerup = () => { if (this.drag) { this.drag = false; this.seek(+pos.value); } };
    }
    P.querySelectorAll('#aSpd button').forEach(b => b.onclick = () => { S.lib.aspd = +b.dataset.v; Game.dirty = true; this.rate(); P.querySelectorAll('#aSpd button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    P.querySelectorAll('.lt').forEach(b => b.onclick = e => { e.stopPropagation(); this.seek(+b.dataset.t, true); });
    const f = P.querySelector('#aFile');
    if (f) f.onchange = async () => { const file = f.files[0]; if (file && await this.attach(d.id, file)) { UI.toast('♪ Audiodatei gespeichert.'); re(); } };
    const l = P.querySelector('#aLrc');
    if (l) l.onchange = async () => {
      const file = l.files[0]; if (!file) return;
      try {
        const L = parseLRC(decodeText(await file.arrayBuffer())); if (!L.lines.some(x => x.text)) throw new Error('leer');
        const m = mapTimes(d, L.lines); if (!m.hit) { UI.toast('Die Zeilen der .lrc-Datei passen nicht zu diesem Liedtext.'); return; }
        await this.setTimes(d.id, m.times); UI.toast('Zeiten für ' + m.hit + ' von ' + m.n + ' Zeilen übernommen.'); re();
      } catch (e) { UI.toast('Die .lrc-Datei konnte nicht gelesen werden.'); }
    };
    on('#aSync', () => this.startSync(d));
    on('#aClr', async () => { await this.setTimes(d.id, null); if (!this.has(d.id)) await this.drop(d.id); UI.toast('Zeiten gelöscht.'); re(); });
    on('#aDel', async e => {
      const b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = '1'; b.classList.add('warn'); UI.toast('Nochmal tippen zum Entfernen.'); return; }
      await this.removeAudio(d.id); UI.toast('Audiodatei entfernt.'); re();
    });
    // Zeiten setzen
    on('#sTap', e => { e.currentTarget.blur(); this.tap(); });
    on('#sUndo', e => { e.currentTarget.blur(); this.undo(); });
    on('#sEnd', () => this.endSync(true));
    on('#sStop', () => { this.endSync(false); this.pause(); re(); });
    if (this.sync) this.paintSync();
    this.lastCur = -2; this.ui();
  },
  // ---------- Zeiten selbst setzen: bei jeder Zeile einmal tippen ----------
  startSync(d) {
    if (!this.has(d.id)) return;
    Voice.stop();
    this.sync = { d, k: 0, times: Reader.sents.map(() => null) };
    if (!this.keyH) {
      this.keyH = e => {
        if (!this.sync || $('#panel').hidden || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
        if (e.key === ' ' || e.code === 'Space') { e.preventDefault(); if (!e.repeat) this.tap(); }
        else if (e.key === 'Backspace') { e.preventDefault(); this.undo(); }
      };
      addEventListener('keydown', this.keyH);
    }
    Reader.cur = -1; Reader.render();
    this.seek(0, true);
  },
  tap() {
    const s = this.sync; if (!s || !this.el) return;
    if (s.k >= s.times.length) return;
    if (this.el.paused) this.toggle();
    s.times[s.k] = Math.max(0, this.el.currentTime - 0.15); s.k++;
    if (s.k >= s.times.length) { this.endSync(true); return; }
    this.paintSync();
  },
  undo() {
    const s = this.sync; if (!s || !s.k) return;
    s.k--; s.times[s.k] = null;
    this.seek(s.k ? s.times[s.k - 1] : 0, true);
    this.paintSync();
  },
  paintSync() {
    const s = this.sync; if (!s) return;
    Reader.cur = s.k - 1;
    document.querySelectorAll('#panel .rpage .sn').forEach(x => { const i = +x.dataset.s; x.classList.toggle('cur', i === s.k - 1); x.classList.toggle('nx', i === s.k); });
    const c = $('#sCnt'); if (c) c.textContent = Math.min(s.k + 1, s.times.length) + ' / ' + s.times.length;
    const nx = $('#panel .sn.nx'); if (nx) nx.scrollIntoView({ block: 'center', behavior: 'smooth' });
  },
  async endSync(save, redraw = true) {
    const s = this.sync; if (!s) return;
    this.sync = null;
    if (save && s.k) { await this.setTimes(s.d.id, s.times); UI.toast('Zeiten für ' + s.k + ' von ' + s.times.length + ' Zeilen gespeichert ✓'); }
    if (redraw && Reader.doc === s.d && Reader.mode === 'read' && !$('#panel').hidden) Reader.render();
  }
};
