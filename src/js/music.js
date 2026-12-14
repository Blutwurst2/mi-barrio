'use strict';
// =====================================================================
// Musikecke der Bibliothek: Lieder mitlesen (Zeilen auf Deutsch, Wörter
// antippen, Vorlesen), Infokarten zu bekannten Liedern, eigene Liedtexte
// =====================================================================
const discHTML = (col, big) => '<i class="disc' + (big ? ' big' : '') + '" style="--c:' + esc(col || LEVEL_COL.mis) + '"></i>';
const Music = {
  pending: null,
  async ownSongs() { try { return (await TextDB.all()).filter(t => t.cat === 'song').sort((a, b) => b.ts - a.ts); } catch (e) { return []; } },
  // ---------- Übersicht mit Reitern ----------
  async panel(tab) {
    tab = SONG_TABS.some(t => t[0] === tab) ? tab : (S.lib.mtab || 'barrio');
    if (S.lib.mtab !== tab) { S.lib.mtab = tab; Game.dirty = true; }
    const own = await this.ownSongs();
    let h = libHead('La música', 'Musik');
    h += '<div class="seg wide mtabs">' + SONG_TABS.map(([k, es, de]) => '<button data-t="' + k + '" aria-pressed="' + (k === tab) + '">' + esc(es) + '<small>' + esc(de) + '</small></button>').join('') + '</div>';
    if (tab === 'barrio' || tab === 'trad') {
      h += '<p class="hint">' + (tab === 'barrio' ? 'Lieder von Bands aus dem Viertel – alle Texte mit deutscher Übersetzung jeder Zeile.' : 'Alte Volkslieder und ein berühmtes Gedicht, frei von Urheberrechten – mit deutscher Übersetzung jeder Zeile.') + ' Am Ende gibt es drei Fragen.</p><div class="books">';
      for (const s of SONGS.filter(x => x.src === tab)) h += this.songRow(s);
      h += '</div>';
    } else if (tab === 'famosas') {
      h += '<p class="hint">Bekannte Lieder mit Infos und wichtigen Wörtern. Den Liedtext darf das Spiel nicht mitliefern (Urheberrecht) – du kannst ihn aber selbst einfügen. Er bleibt <b>nur auf diesem Gerät</b>.</p><div class="books">';
      for (const c of SONG_CARDS) {
        const has = own.some(t => t.card === c.id);
        h += '<div class="book">' + discHTML(c.col) + '<div class="bi">' + libWord(c.title, 'bt') + '<small>' + esc(c.artist) + ' · ' + c.year + ' · ' + esc(c.genre) + '</small>' + (has ? '<span class="bst ok">Text ✓</span>' : '') + '</div><button class="btn sec" data-card="' + c.id + '">Ansehen ▸</button></div>';
      }
      h += '</div>';
    } else {
      h += '<p class="hint">Füge Liedtexte ein, die du magst, oder lade eine .txt-Datei. Sie bleiben <b>nur auf diesem Gerät</b>.' + (TextDB.mode === 'mem' ? ' <b>Achtung:</b> Hier kann nichts dauerhaft gespeichert werden.' : '') + '</p>';
      h += '<div class="row"><button class="btn" id="mAdd">＋ Lied hinzufügen</button></div><div class="books">';
      if (!own.length) h += '<div class="empty">Noch keine eigenen Lieder. Tipp: Bei „Famosas" findest du Infos zu bekannten Liedern und kannst den Text direkt dort einfügen.</div>';
      for (const t of own) h += this.ownRow(t);
      h += '</div>';
    }
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
    P.querySelectorAll('.mtabs button').forEach(b => b.onclick = () => this.panel(b.dataset.t));
    P.querySelectorAll('[data-song]').forEach(b => b.onclick = () => Reader.open(this.fromSong(songById(b.dataset.song))));
    P.querySelectorAll('[data-card]').forEach(b => b.onclick = () => this.card(b.dataset.card));
    const add = P.querySelector('#mAdd'); if (add) add.onclick = () => this.addPanel(null);
    this.bindOwn(P, () => this.panel('mias'));
  },
  songRow(s) {
    const lines = s.p.reduce((a, st) => a + st.length, 0), pg = S.lib.prog[s.id], ok = Library.isRead(s.id);
    const st = ok ? '<span class="bst ok">' + libWord('Aprendida') + ' ✓</span>' : pg != null ? '<span class="bst">Seite ' + (pg + 1) + '</span>' : '<span class="bst new">' + libWord('Nueva') + '</span>';
    return '<div class="book">' + discHTML(s.col) + '<div class="bi">' + libWord(s.title, 'bt') + '<small>' + esc(s.titleDe) + ' · ' + esc(s.artist) + '</small><small>' + esc(s.genre) + ' · Niveau ' + s.lvl + ' · ' + lines + ' Zeilen</small>' + st + '</div><button class="btn' + (ok ? ' sec' : '') + '" data-song="' + s.id + '">' + (ok ? 'Nochmal' : pg != null ? 'Weiter ▸' : 'Mitlesen ▸') + '</button></div>';
  },
  ownRow(t) {
    const card = t.card ? cardById(t.card) : null;
    return '<div class="book">' + discHTML(card ? card.col : LEVEL_COL.mis) + '<div class="bi"><span class="bt">' + esc(t.title) + '</span><small>' + (t.artist ? esc(t.artist) + ' · ' : '') + t.words + ' Wörter · ≈ ' + esc(t.lvl) + ' (' + t.known + ' % im Wörterbuch)</small>' + (t.done ? '<span class="bst ok">Gelesen ✓</span>' : t.page ? '<span class="bst">Seite ' + (t.page + 1) + '</span>' : '') + '</div><button class="sb" data-del="' + esc(t.id) + '" aria-label="Löschen">' + ICON_DEL + '</button><button class="btn" data-open="' + esc(t.id) + '">Mitlesen ▸</button></div>';
  },
  // Öffnen und Löschen eigener Lieder (Liste und Karte)
  bindOwn(P, back) {
    P.querySelectorAll('[data-open]').forEach(b => b.onclick = async () => { const rec = await TextDB.get(b.dataset.open); if (rec) Reader.open(MyTexts.toDoc(rec)); });
    P.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
      if (b.dataset.sure) { await TextDB.del(b.dataset.del); back(); return; }
      b.dataset.sure = '1'; b.classList.add('warn'); UI.toast('Nochmal tippen zum Löschen.');
    });
  },
  // ---------- Infokarte zu einem bekannten Lied ----------
  async card(id) {
    const c = cardById(id); if (!c) return;
    const rec = (await this.ownSongs()).find(t => t.card === id);
    let h = libHead(c.title, 'Bekanntes Lied');
    h += '<div class="scard">' + discHTML(c.col, true) + '<dl><dt>Interpret</dt><dd>' + esc(c.artist) + '</dd><dt>Jahr</dt><dd>' + c.year + '</dd><dt>Stil</dt><dd>' + esc(c.genre) + '</dd><dt>Herkunft</dt><dd>' + esc(c.from) + '</dd></dl></div>';
    h += '<h3>Worum geht es?</h3><p>' + esc(c.de) + '</p><h3>Gut zu wissen</h3><p>' + esc(c.note) + '</p>';
    h += '<h3>Wichtige Wörter</h3><p class="hint">Antippen für die Übersetzung und zum Speichern im Vokabelheft.</p><div class="kw">' + c.words.map(([es, de]) => '<span class="kwi">' + libWord(es) + '<small>' + esc(de) + '</small></span>').join('') + '</div>';
    h += '<h3>Dein Liedtext</h3>';
    if (rec) h += '<div class="books">' + this.ownRow(rec) + '</div>';
    else h += '<p class="hint">Den Liedtext darf das Spiel nicht mitliefern (Urheberrecht). Kopiere ihn zum Beispiel von einer Liedtext-Seite und füge ihn hier ein – er bleibt nur auf diesem Gerät. Danach kannst du jedes Wort antippen und dir den Text vorlesen lassen.</p><div class="row"><button class="btn" id="cAdd">＋ Text einfügen</button></div>';
    h += '<div class="row"><button class="btn sec" id="cBack">◀ Zur Liste</button></div>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
    P.querySelector('#cBack').onclick = () => this.panel('famosas');
    const add = P.querySelector('#cAdd'); if (add) add.onclick = () => this.addPanel(c);
    this.bindOwn(P, () => this.card(id));
  },
  // ---------- Eigenes Lied hinzufügen ----------
  addPanel(card) {
    this.pending = null;
    let h = libHead('Añadir una canción', card ? card.title : 'Lied hinzufügen');
    h += '<div class="form"><div class="fl2">Titel</div><input id="sTitle" maxlength="80" autocomplete="off" placeholder="z. B. Si tú me besas">';
    h += '<div class="fl2">Interpret</div><input id="sArtist" maxlength="80" autocomplete="off" placeholder="Wer singt das Lied?">';
    h += '<div class="fl2">Liedtext</div><textarea id="sText" placeholder="Füge hier den spanischen Liedtext ein – eine Zeile pro Liedzeile, Strophen durch eine Leerzeile getrennt."></textarea>';
    h += '<div class="fl2">oder Datei</div><input type="file" id="sFile" accept=".txt,text/plain"><p class="hint" id="sInfo"></p></div>';
    h += '<div class="row"><button class="btn sec" id="sBack">Abbrechen</button><button class="btn" id="sOk">Speichern ▸</button></div>';
    h += '<p class="hint">Der Text bleibt nur auf diesem Gerät. Unbekannte Wörter kannst du beim Mitlesen selbst übersetzen; viele Wörter aus Reggaeton und Salsa (pa\', to\', na\', enamorao …) kennt das Wörterbuch schon.</p>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
    const ti = P.querySelector('#sTitle'), ar = P.querySelector('#sArtist'), ta = P.querySelector('#sText');
    if (card) { ti.value = card.title; ar.value = card.artist; }
    const info = t => { P.querySelector('#sInfo').textContent = t; };
    P.querySelector('#sBack').onclick = () => card ? this.card(card.id) : this.panel('mias');
    P.querySelector('#sFile').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const text = decodeText(await f.arrayBuffer()); if (!text.trim()) throw new Error('leer');
        this.pending = { text, src: 'txt' };
        if (!ti.value.trim()) ti.value = f.name.replace(/\.txt$/i, '').slice(0, 80);
        ta.value = text.length > 4000 ? text.slice(0, 4000) + ' …' : text; ta.readOnly = true;
        info('Geladen: ' + wordCount(text) + ' Wörter.');
      } catch (err) { this.pending = null; info('Die Datei konnte nicht gelesen werden.'); }
    };
    P.querySelector('#sOk').onclick = async () => {
      const text = this.pending ? this.pending.text : ta.value;
      if (wordCount(text) < 3) { info('Bitte füge zuerst einen Liedtext ein oder wähle eine Datei.'); return; }
      const est = MyTexts.estimate(text), title = ti.value.trim() || text.trim().split(/\s+/).slice(0, 4).join(' ');
      const rec = { id: 's' + Date.now().toString(36), cat: 'song', card: card ? card.id : null, title, artist: ar.value.trim(), text, ts: Date.now(), words: wordCount(text), known: est.known, lvl: est.lvl, page: 0, done: false, src: this.pending ? this.pending.src : 'paste' };
      try {
        if (card) for (const old of (await this.ownSongs()).filter(t => t.card === card.id)) await TextDB.del(old.id);
        await TextDB.put(rec);
      } catch (err) { info('Speichern hat nicht geklappt (zu groß?).'); return; }
      this.pending = null;
      Reader.open(this.ownDoc(rec));
    };
  },
  // ---------- Lieder als Lesemodus-Dokument ----------
  fromSong(s) {
    return { id: s.id, title: s.title, titleDe: s.titleDe, lvl: s.lvl, kind: 'cancion', song: true, src: s.src, col: s.col, artist: s.artist, genre: s.genre, paras: s.p.map(st => st.map(([es, de]) => ({ es, de }))), cho: s.cho, q: s.q };
  },
  // eigener Liedtext: Zeilen bleiben Zeilen, Leerzeilen trennen Strophen; Refrain = Strophe, die mehrmals vorkommt
  ownDoc(rec) {
    const stanzas = rec.text.replace(/\r/g, '').split(/\n\s*\n/).map(b => b.split('\n').map(l => l.trim()).filter(Boolean)).filter(a => a.length);
    const paras = stanzas.map(lines => lines.flatMap(l => wordCount(l) > 18 ? l.split(/(?<=[.!?…,;])\s+/).filter(Boolean) : [l]).map(es => ({ es, de: '' })));
    const key = st => st.map(x => x.es.toLowerCase().replace(/[^a-záéíóúüñ]+/g, '')).join('|'), n = {};
    paras.forEach(st => { const k = key(st); n[k] = (n[k] || 0) + 1; });
    const cho = paras.map((st, i) => n[key(st)] > 1 && st.length > 1 ? i : -1).filter(i => i >= 0);
    const card = rec.card ? cardById(rec.card) : null;
    return { id: rec.id, own: true, song: true, col: card ? card.col : LEVEL_COL.mis, title: rec.title, artist: rec.artist, lvl: rec.lvl, paras, cho, page: rec.page || 0 };
  }
};
