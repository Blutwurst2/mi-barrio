'use strict';
// =====================================================================
// Block 9: Móvil – Chat mit Freunden (vorgegebene Antworten, Abkürzungen),
// Verabredungen im Farolillo · Libreta: Cultura und España/México
// (keine Telefonnummern im Spiel – nur Namen)
// =====================================================================

// Nachrichten der Freunde: [es, de] · {name} = Spielername, [o|a] = Geschlecht
const MOV_MSG = {
  hola: { gen: ['¡Hola! Ya tienes mi número 😊', 'Hallo! Jetzt hast du meine Nummer 😊'], mia: ['Holaaa! Ya tienes mi número 😊 bss', 'Hallooo! Jetzt hast du meine Nummer 😊 Küsschen'], valeria: ['¡Qué onda! Ya tienes mi celular 😉', 'Was geht! Jetzt hast du meine Handynummer 😉 („celular" = Handy in Mexiko)'] },
  ok: { manuel: ['¡Estupendo! Allí nos vemos.', 'Prima! Dann sehen wir uns dort.'], amparo: ['¡Ay, qué ilusión! Allí estaré.', 'Ach, wie schön! Ich werde da sein.'], andres: ['¡Vale, tí[o|a]! Allí nos vemos 🎸', 'Okay! Wir sehen uns dort 🎸 („tío/tía" = Kumpel, umgangssprachlich)'], julia: ['¡Genial! Así desconecto un poco 😊', 'Super! Dann schalte ich mal ein bisschen ab 😊'], sergio: ['¡Ok! Pero yo agua, ¿eh? 💪', 'Okay! Aber ich trinke Wasser, ja? 💪'], mia: ['Siii!! Q guay 😍 Voy!', 'Jaaa!! Wie cool 😍 Ich komme! („q" = que)'], valeria: ['¡Órale, sale! Ahí nos vemos 🙌', 'Super, okay! Wir sehen uns dort 🙌 („sale" = okay, in Mexiko)'] },
  llegue: { gen: ['Ya estoy en el Farolillo. ¡Te espero!', 'Ich bin schon im Farolillo. Ich warte auf dich!'], mia: ['Ya toy aquí!! 🙋', 'Bin schon da!! 🙋 („toy" = estoy)'], valeria: ['Ya llegué al Farolillo 😉', 'Bin im Farolillo angekommen 😉 (Mexiko: „ya llegué", Spanien eher „ya he llegado")'] },
  donde: { gen: ['¿Dónde estás? 🤔', 'Wo bist du? 🤔'], mia: ['Dnd estás?? 🤔', 'Wo bist du?? 🤔 („dnd" = dónde)'], valeria: ['¿Dónde andas? 😅', 'Wo steckst du? 😅'] },
  plantado: { gen: ['Bueno, me voy a casa. Otro día será 😕', 'Na gut, ich gehe nach Hause. Dann eben ein andermal 😕'], mia: ['Me voy… 😢', 'Ich gehe … 😢'], valeria: ['Bueno, ya me voy. ¡Otro día!', 'Na gut, ich gehe jetzt. Ein andermal!'] },
  francesa: { gen: ['¡Oye! ¡Te has ido a la francesa! 😂 Ni te has despedido.', 'He! Du hast dich französisch verabschiedet! 😂 Nicht mal Tschüss gesagt.'], valeria: ['¡Te fuiste sin despedirte! 😂 Bueno, ¡nos vemos!', 'Du bist gegangen, ohne Tschüss zu sagen! 😂 Na gut, bis dann!'] },
  gracias: { gen: ['¡Qué bien lo pasamos! A ver si repetimos 😘', 'Das war so schön! Das sollten wir wiederholen 😘'], mia: ['Q bien lo pasamos!! Repetimos? 😘', 'War das schön!! Wiederholen wir das? 😘'], valeria: ['¡Qué padre estuvo! Hay que repetir 🙌', 'Das war echt toll! Müssen wir wiederholen 🙌'], manuel: ['Muy buena tarde, {name}. ¡Gracias por la compañía!', 'Ein sehr schöner Nachmittag, {name}. Danke für die Gesellschaft!'] },
  qtal: { manuel: ['Muy bien, cansado de tanto andar. ¿Y tú?', 'Sehr gut, müde vom vielen Laufen. Und du?'], amparo: ['¡Muy bien! Tengo una noticia del barrio… ¡pero te la cuento en persona! Ja, ja.', 'Sehr gut! Ich habe Neuigkeiten aus dem Viertel … aber die erzähle ich dir persönlich! Haha.'], andres: ['Bien, tí[o|a]. Componiendo canciones 🎶', 'Gut. Ich schreibe Lieder 🎶'], julia: ['Cansada, pero bien. Los niños ya duermen 😴', 'Müde, aber gut. Die Kinder schlafen schon 😴'], sergio: ['¡Genial! Hoy he corrido quince kilómetros 💪', 'Super! Heute bin ich fünfzehn Kilometer gelaufen 💪'], mia: ['Bien!! Hoy no me he perdido 😂', 'Gut!! Heute habe ich mich nicht verlaufen 😂'], valeria: ['¡Bien padre! ¿Y tú qué onda?', 'Echt gut! Und bei dir, was geht?'] },
  jaja: { gen: ['jajaja 😂', 'hahaha 😂'], valeria: ['jajaja ¡qué risa!', 'hahaha, wie lustig!'] },
  cancel: { gen: ['¡Vaya! Bueno, otro día 😉', 'Schade! Na gut, ein andermal 😉'], valeria: ['¡Ay, qué lástima! Otro día, ¿sale?', 'Ach, wie schade! Ein andermal, okay?'] },
  yavoy: { gen: ['¡Vale! Te espero 😊', 'Okay! Ich warte auf dich 😊'], valeria: ['Sale, aquí te espero', 'Okay, ich warte hier auf dich'] },
  inv: { gen: ['¿Quedamos en el Farolillo? ¿Te vienes ahora? 🍻', 'Treffen wir uns im Farolillo? Kommst du jetzt? 🍻'], mia: ['Vamos al Farolillo?? Tb viene gente de mi clase 🍻', 'Gehen wir ins Farolillo?? Leute aus meinem Kurs kommen auch 🍻 („tb" = también)'], valeria: ['¿Qué onda? ¿Vamos al Farolillo ahorita? 🍹', 'Was geht? Gehen wir gleich ins Farolillo? 🍹 („ahorita" = gleich, in Mexiko)'] },
  okVoy: { gen: ['¡Genial! Nos vemos allí 😊', 'Super! Wir sehen uns dort 😊'] },
  noHoy: { gen: ['¡Vaya! Otro día 😉', 'Schade! Ein andermal 😉'] },
  cerrado: { gen: ['Pero a esa hora el Farolillo está cerrado 😅', 'Aber um diese Zeit ist das Farolillo zu 😅'] },
  alli: { andres: ['¡Pero si los viernes toco en el Farolillo! Ven a verme 🎸', 'Aber freitags spiele ich doch im Farolillo! Komm vorbei 🎸'], valeria: ['¡Los jueves doy la clase de salsa en el Farolillo! Ven y bailamos 💃', 'Donnerstags gebe ich doch den Salsakurs im Farolillo! Komm, dann tanzen wir 💃'] },
  ya: { gen: ['¡Pero si ya hemos quedado! 😄', 'Aber wir sind doch schon verabredet! 😄'] }
};
// Absagen mit Grund
const MOV_BUSY = {
  madruga: ['Uf, no puedo, que mañana me levanto a las seis. ¿Otro día a mediodía?', 'Puh, ich kann nicht, ich stehe morgen um sechs auf. Ein andermal mittags?'],
  quiosco: ['Ahora estoy en el quiosco, cariño. ¿Más tarde?', 'Ich bin jetzt am Kiosk, Schätzchen. Später?'],
  tarde: ['¡Uy, a esas horas yo ya estoy en la cama!', 'Oh, um diese Zeit liege ich schon im Bett!'],
  toco: ['Ahora estoy tocando en la plaza. ¿Después?', 'Ich spiele gerade auf der Plaza. Danach?'],
  noche: ['No puedo, esta semana trabajo por las noches 😩 Bss', 'Ich kann nicht, diese Woche arbeite ich nachts 😩 Küsschen („bss" = besos)'],
  ninos: ['Estoy en el parque con los niños. ¿Otro día?', 'Ich bin mit den Kindern im Park. Ein andermal?'],
  correr: ['Ahora salgo a correr 🏃 ¿Luego?', 'Ich gehe gleich laufen 🏃 Später?'],
  entreno: ['Hoy no, xq mañana entreno temprano. ¡Otro día! 💪', 'Heute nicht, weil ich morgen früh trainiere. Ein andermal! 💪 („xq" = porque)'],
  clase: ['Toy en clase 😅 Luego, ¿vale?', 'Bin im Unterricht 😅 Später, okay?'],
  ocupada: ['Ahorita estoy ocupada. ¿Más tarde?', 'Gerade bin ich beschäftigt. Später?']
};
function movBusy(k, th, wd) {
  if (k === 'manuel') return th >= 21.5 || th < 6 ? 'madruga' : null;
  if (k === 'amparo') return Vec.kioskOpen(th) ? 'quiosco' : th >= 23 || th < 6 ? 'tarde' : null;
  if (k === 'andres') return wd === 5 && (th >= 21 || th < 1) ? 'alli' : ((th >= 11 && th < 14) || (th >= 18 && th < 23.5)) && Vec.wx().k !== 'lluvia' ? 'toco' : null;
  if (k === 'julia') return th >= 21 || th < 6 ? 'noche' : th >= 15 && th < 20.5 ? 'ninos' : null;
  if (k === 'sergio') return th >= 18.5 && th < 21.5 ? 'correr' : th >= 23 || th < 6 ? 'entreno' : null;
  if (k === 'mia') return wd >= 1 && wd <= 5 && th >= 12 && th < 14 ? 'clase' : null;
  if (k === 'valeria') return wd === 4 && th >= 19.5 && th < 22 ? 'alli' : th >= 10 && th < 13 ? 'ocupada' : null;
  return null;
}
// Abkürzungen im Chat
const MOV_ABBR = [['q', 'que', 'dass, was'], ['xq', 'porque / ¿por qué?', 'weil / warum?'], ['tb', 'también', 'auch'], ['bss', 'besos', 'Küsschen'], ['dnd', 'dónde', 'wo'], ['toy', 'estoy', 'ich bin'], ['porfa', 'por favor', 'bitte'], ['finde', 'fin de semana', 'Wochenende'], ['mñn', 'mañana', 'morgen'], ['ntp', 'no te preocupes', 'keine Sorge'], ['tq', 'te quiero', 'hab dich lieb'], ['jaja', '(risa)', 'haha']];
const MOV_ME = {
  ahora: ['¿Quedamos ahora en el Farolillo?', 'Treffen wir uns jetzt im Farolillo?'],
  media: ['¿Quedamos en media hora en el Farolillo?', 'Treffen wir uns in einer halben Stunde im Farolillo?'],
  noche: ['¿Quedamos esta noche a las diez en el Farolillo?', 'Treffen wir uns heute Abend um zehn im Farolillo?'],
  gAhora: ['¿Quedamos todos ahora en el Farolillo?', 'Treffen wir uns alle jetzt im Farolillo?'],
  gMedia: ['¿Quedamos todos en media hora en el Farolillo?', 'Treffen wir uns alle in einer halben Stunde im Farolillo?'],
  gNoche: ['¿Quedamos todos esta noche a las diez en el Farolillo?', 'Treffen wir uns alle heute Abend um zehn im Farolillo?'],
  qtal: ['¿Qué tal?', 'Wie geht\'s?'], jaja: ['jaja', 'haha'],
  yavoy: ['¡Ya voy!', 'Ich komme gleich!'], cancel: ['Lo siento, al final no puedo.', 'Tut mir leid, ich kann doch nicht.'],
  si: ['¡Vale! Voy ahora.', 'Okay! Ich komme jetzt.'], no: ['Hoy no puedo, lo siento.', 'Heute kann ich nicht, tut mir leid.']
};

const Mov = {
  cur: null, typing: {}, el: null,
  st() { return S.bar.mov; },
  init() {
    const hb = $('.hb'); if (!hb || $('#bMovil')) return;
    const b = document.createElement('button');
    b.id = 'bMovil'; b.className = 'ib'; b.hidden = true; b.title = 'Móvil (Handy)'; b.setAttribute('aria-label', 'Móvil (Handy)');
    b.innerHTML = '<svg viewBox="0 0 16 16"><path fill="#2a1d17" d="M4 1h8v1h1v12h-1v1H4v-1H3V2h1z"/><path fill="#3a7ac8" d="M4 3h8v9H4z"/><path fill="#8ec4f0" d="M5 4h3v1H5zm0 2h5v1H5z"/><path fill="#f2c23c" d="M7 13h2v1H7z"/><path fill="#f4f1ea" d="M6 8h4v2H6z"/></svg><span id="mcount" class="badge"></span>';
    b.onclick = () => this.open();
    hb.insertBefore(b, $('#bMap'));
  },
  hud() {
    const b = $('#bMovil'); if (!b) return;
    if (!S || !S.bar) { b.hidden = true; return; }
    const M = this.st(); b.hidden = !M.contacts.length;
    const n = Object.values(M.unread).reduce((a, x) => a + x, 0);
    $('#mcount').textContent = n ? String(n) : '';
  },
  addContact(k) {
    const M = this.st(); if (M.contacts.includes(k)) return;
    M.contacts.push(k); Game.dirty = true;
    setTimeout(() => { UI.toast(NPCS[k].name + ' ist jetzt in deinem Móvil (Knopf oben rechts).'); this.recv(k, 'hola'); }, 600);
    this.hud();
  },
  msgOf(k, key) { const m = MOV_MSG[key] || MOV_MSG.jaja; return m[k] || m.gen || Object.values(m)[0]; },
  push(chat, w, es, de, who) {
    const M = this.st(), L = M.chats[chat] || (M.chats[chat] = []);
    L.push({ w, es, de, who: who || null, t: Date.now() });
    if (L.length > 40) L.splice(0, L.length - 40);
    if (w !== 'me' && !(this.cur === chat && this.isOpen())) M.unread[chat] = (M.unread[chat] || 0) + 1;
    Game.dirty = true; this.hud();
    if (this.isOpen()) this.render();
  },
  fillK(s, k) { const c = Vec.cur; Vec.cur = k; const r = fill(s); Vec.cur = c; return r; },
  recv(k, key, chat) {
    if (!S || !S.bar) return;
    const m = key && MOV_BUSY[key] && !MOV_MSG[key] ? MOV_BUSY[key] : this.msgOf(k, key);
    this.push(chat || k, 'them', this.fillK(m[0], k), this.fillK(m[1], k), chat ? k : null);
    if (!this.isOpen() && key !== 'hola') UI.toast('📱 ' + NPCS[k].name + ': „' + this.fillK(m[0], k) + '"');
  },
  isOpen() { const p = $('#panel'); return !p.hidden && !!p.querySelector('.movil'); },
  open(chat) { this.cur = chat || null; this.render(); },
  // ---------- Ansichten ----------
  render() {
    const M = this.st(), w = Shop.word.bind(Shop), chat = this.cur;
    let h = '<div class="sh"><h2>' + w('Móvil') + '</h2><span class="tag">Handy</span><button class="sb mabc" data-abc aria-label="Abkürzungen" title="Chat-Abkürzungen">Abk.</button><button class="sb" data-close aria-label="Schließen">✕</button></div>';
    if (this.abc) {
      h += '<div class="mabcs"><p class="hint">So schreibt man in Chats (WhatsApp &amp; Co.):</p><table>' + MOV_ABBR.map(a => '<tr><td><b>' + w(a[0]) + '</b></td><td>' + w(a[1]) + '</td><td><small>' + esc(a[2]) + '</small></td></tr>').join('') + '</table></div>';
    } else if (!chat) {
      const list = M.contacts.slice();
      if (list.length >= 2) list.push('grupo');
      h += '<div class="mlist">' + list.map(k => {
        const L = M.chats[k] || [], last = L[L.length - 1], u = M.unread[k] || 0, grp = k === 'grupo';
        const img = grp ? Game.portrait('npc:' + M.contacts[0], NPCS[M.contacts[0]].look) : Game.portrait('npc:' + k, NPCS[k].look);
        return '<button class="mchat" data-chat="' + k + '"><img alt="" src="' + img + '"' + (grp ? ' class="grp"' : '') + '><span class="mi"><b>' + esc(grp ? 'Los del barrio' : NPCS[k].name) + '</b><small>' + esc(last ? (last.w === 'me' ? 'Tú: ' : '') + last.es : 'Noch keine Nachrichten') + '</small></span>' + (u ? '<span class="badge">' + u + '</span>' : '') + '</button>';
      }).join('') + '</div>';
      const D = S.bar.date;
      if (D) h += '<p class="hint mdate">Verabredung: ' + esc(Bar.names(D.ks)) + ' · ' + esc({ set: 'kommt ' + this.when(D), wait: 'wartet im Farolillo', here: 'im Farolillo', done: 'im Farolillo' }[D.st] || '') + '</p>';
      h += '<p class="hint">Nummern bekommst du im Gespräch: „¿Me das tu número?" (ab ♥♥ und per Du).</p>';
    } else {
      const grp = chat === 'grupo', L = M.chats[chat] || [];
      M.unread[chat] = 0;
      h += '<div class="mhead"><button class="sb" data-back aria-label="Zurück">‹</button><b>' + esc(grp ? 'Los del barrio' : NPCS[chat].name) + '</b>' + (grp ? '<small>' + esc(M.contacts.map(k => NPCS[k].name).join(', ')) + '</small>' : '') + '</div>';
      h += '<div class="mmsgs">' + L.map(m => '<div class="bub ' + (m.w === 'me' ? 'b-me' : 'b-them') + '">' + (m.who ? '<i>' + esc(NPCS[m.who].name) + '</i>' : '') + '<p>' + w(m.es) + '</p>' + (S.settings.deHints ? '<small>' + esc(m.de) + '</small>' : '') + '</div>').join('') + (this.typing[chat] ? '<div class="bub b-them typing"><p>escribiendo…</p></div>' : '') + '</div>';
      h += '<div class="mpre">' + this.presets(chat).map((p, i) => '<button class="opt" data-pre="' + i + '"><span>' + esc(p.t[0]) + (S.settings.deHints ? '<small>' + esc(p.t[1]) + '</small>' : '') + '</span></button>').join('') + '</div>';
    }
    const P = UI.panel(h), sh = P.querySelector('.sheet'); sh.classList.add('movil');
    P.querySelectorAll('[data-chat]').forEach(b => b.onclick = () => { this.cur = b.dataset.chat; this.render(); });
    const bk = P.querySelector('[data-back]'); if (bk) bk.onclick = () => { this.cur = null; this.render(); };
    P.querySelector('[data-abc]').onclick = () => { this.abc = !this.abc; this.render(); };
    const pre = chat && !this.abc ? this.presets(chat) : [];
    P.querySelectorAll('[data-pre]').forEach(b => b.onclick = () => this.send(chat, pre[+b.dataset.pre]));
    const box = P.querySelector('.mmsgs'); if (box) box.scrollTop = box.scrollHeight;
    this.hud();
  },
  when(D) { const m = Math.max(0, Math.round((D.at - Date.now()) / 60000)); return m <= 1 ? 'gleich' : 'in ' + m + ' Minuten'; },
  // ---------- Vorgaben ----------
  presets(chat) {
    const D = S.bar.date, o = [], grp = chat === 'grupo', M = this.st(), L = M.chats[chat] || [], last = L[L.length - 1];
    if (this.typing[chat]) return [];
    if (!grp && M.inv === dayNum() && M.invK === chat && !D && last && last.w === 'them' && last.inv) return [{ t: MOV_ME.si, a: 'si' }, { t: MOV_ME.no, a: 'no' }];
    if (D && (D.st === 'set' || D.st === 'wait') && (grp ? D.ks.length > 1 : D.ks.includes(chat))) o.push({ t: MOV_ME.yavoy, a: 'yavoy' }, { t: MOV_ME.cancel, a: 'cancel' });
    else if (!D) {
      const h = Vec.hour(), tod = S.settings.tod, real = new Date().getHours() + new Date().getMinutes() / 60;
      o.push({ t: grp ? MOV_ME.gAhora : MOV_ME.ahora, a: 'ahora' }, { t: grp ? MOV_ME.gMedia : MOV_ME.media, a: 'media' });
      if ((!tod || tod === 'auto') && real < 21.5 && h >= 6) o.push({ t: grp ? MOV_ME.gNoche : MOV_ME.noche, a: 'noche' });
    }
    if (!grp) o.push({ t: MOV_ME.qtal, a: 'qtal' });
    o.push({ t: MOV_ME.jaja, a: 'jaja' });
    return o;
  },
  send(chat, p) {
    if (!p || this.typing[chat]) return;
    const grp = chat === 'grupo', M = this.st();
    this.push(chat, 'me', p.t[0], p.t[1]);
    const ks = grp ? M.contacts.slice() : [chat];
    const reply = (k, key, delay) => { this.typing[chat] = true; this.render(); setTimeout(() => { this.typing[chat] = false; this.recv(k, key, grp ? chat : null); if (this.isOpen() && this.cur === chat) this.render(); }, delay); };
    if (p.a === 'qtal') { reply(chat, 'qtal', 1500); return; }
    if (p.a === 'jaja') { reply(grp ? pickOne(ks) : chat, 'jaja', 1100); return; }
    if (p.a === 'yavoy') { const D = S.bar.date; reply(D ? D.ks[0] : chat, 'yavoy', 1200); return; }
    if (p.a === 'cancel') { const D = S.bar.date; if (D) { S.bar.date = null; Bar.reapply(); } reply(D ? D.ks[0] : chat, 'cancel', 1400); return; }
    if (p.a === 'si') { M.invK = null; Bar.setDate([chat], Date.now() + 60000, 'ahora'); reply(chat, 'okVoy', 1200); return; }
    if (p.a === 'no') { M.invK = null; reply(chat, 'noHoy', 1200); return; }
    // Einladung
    if (S.bar.date) { reply(ks[0], 'ya', 1200); return; }
    const h = Vec.hour(), wd = Bar.wd(), now = new Date();
    const th = p.a === 'ahora' ? h : p.a === 'media' ? (h + 0.5) % 24 : 22;
    const delay = p.a === 'ahora' ? 60000 : p.a === 'media' ? 30 * 60000 : Math.max(60000, new Date(now.getFullYear(), now.getMonth(), now.getDate(), 22, 0).getTime() - now.getTime());
    if (!Bar.open(th)) { reply(ks[0], 'cerrado', 1500); return; }
    const yes = [], no = [];
    for (const k of ks) { const b = movBusy(k, th, wd); (b ? no : yes).push([k, b]); }
    const ok = yes.slice(0, grp ? 2 : 1).map(x => x[0]);
    let t = 1300;
    if (grp) { for (const [k, b] of no.slice(0, 2)) { reply(k, b, t); t += 1500; } }
    else if (no.length) { reply(chat, no[0][1], t); return; }
    if (ok.length) {
      Bar.setDate(ok, Date.now() + delay, p.a);
      for (const k of ok) { reply(k, 'ok', t); t += 1400; }
    }
  },
  // Freunde schreiben selbst: abends eine Einladung
  tick() {
    if (!S || !S.bar || Game.title) return;
    const M = this.st(), h = Vec.hour(), d = dayNum();
    if (M.inv === d || S.bar.date || Dlg.active || !$('#panel').hidden || h < 18 || h >= 21 || !Bar.open()) return;
    const k = M.contacts.filter(x => Vec.lvl(x) >= 2 && !movBusy(x, h, Bar.wd()))[0];
    if (!k) return;
    M.inv = d; M.invK = k;
    const m = this.msgOf(k, 'inv');
    this.push(k, 'them', this.fillK(m[0], k), this.fillK(m[1], k));
    const L = M.chats[k]; L[L.length - 1].inv = true;
    UI.toast('📱 ' + NPCS[k].name + ': „' + m[0] + '"');
  },
  texts() {
    const t = [];
    for (const key in MOV_MSG) for (const k in MOV_MSG[key]) t.push(MOV_MSG[key][k][0]);
    for (const k in MOV_BUSY) t.push(MOV_BUSY[k][0]);
    for (const k in MOV_ME) t.push(MOV_ME[k][0]);
    MOV_ABBR.forEach(a => t.push(a[0], a[1]));
    t.push('Móvil', 'Los del barrio', 'escribiendo…', 'Tú');
    return t;
  }
};

// ---------- Libreta: Cultura und España/México ----------
const BarLib = {
  q: null,
  cult() {
    const w = Shop.word.bind(Shop), C = S.bar.cult, got = BAR_CULT.filter(c => C[c.id]).length;
    let h = '<p class="hint">Ausgehen in Spanien – und wie es in Mexiko ist. Neue Karten bekommst du im Farolillo (' + got + '/' + BAR_CULT.length + ').</p><div class="ccards">';
    for (const c of BAR_CULT) {
      if (!C[c.id]) { h += '<div class="ccard off"><b>???</b><small>' + esc(c.how) + '</small></div>'; continue; }
      h += '<div class="ccard"><b>' + w(c.t[0]) + '</b><small class="ct">' + esc(c.t[1]) + '</small><p><span class="flag es">ES</span>' + w(c.es[0]) + '<small>' + esc(c.es[1]) + '</small></p><p><span class="flag mx">MX</span>' + w(c.mx[0]) + '<small>' + esc(c.mx[1]) + '</small></p></div>';
    }
    return h + '</div>';
  },
  mx() {
    const w = Shop.word.bind(Shop), seen = S.bar.mxSeen, Q = this.q, Z = S.bar.mxQuiz;
    let h = '';
    if (!seen.length) return '<div class="empty">Noch keine Wörter. Frag Valeria im Farolillo: „Enséñame palabras de México."</div>';
    if (Q && Q.i < Q.qs.length) {
      const [i, dirMx] = Q.qs[Q.i], p = BAR_MX[i], fb = Q.fb, ans = dirMx ? p[1] : p[0];
      h += '<p class="qq">(' + (Q.i + 1) + '/' + Q.qs.length + ') ' + w(dirMx ? '¿Cómo se dice «' + p[0] + '» en México?' : '¿Cómo se dice «' + p[1] + '» en España?') + '<small>' + esc(p[2]) + '</small></p><div class="qopts">';
      h += Q.opts.map(o => '<button class="opt' + (fb ? (o === ans ? ' right' : o === fb ? ' wrong' : '') : '') + '" data-mq="' + esc(o) + '"' + (fb ? ' disabled' : '') + '>' + esc(o) + '</button>').join('') + '</div>';
      if (fb) h += '<p class="' + (fb === ans ? 'qok' : 'qbad') + '">' + w(fb === ans ? '¡Correcto!' : 'No. Es «' + ans + '».') + '</p><div class="row"><button class="btn" data-mqn>Weiter ▸</button></div>';
      return h;
    }
    if (Q) h += '<div class="qend"><b>' + Q.ok + '/' + Q.qs.length + '</b> ' + w(Q.ok === Q.qs.length ? '¡Perfecto!' : Q.ok >= 3 ? '¡Muy bien!' : '¡Casi!') + '</div>';
    h += '<table class="mxt"><tr><th>España</th><th>México</th><th></th></tr>' + seen.map(i => '<tr><td>' + w(BAR_MX[i][0]) + '</td><td>' + w(BAR_MX[i][1]) + '</td><td><small>' + esc(BAR_MX[i][2]) + '</small></td></tr>').join('') + '</table>';
    h += seen.length >= 4 ? '<div class="row"><button class="btn" data-mqs>¿España o México? ▸<small>Quiz (5 Fragen)' + (Z.best ? ' · bestes: ' + Z.best + '/5' : '') + '</small></button></div>' : '<p class="hint">Ab vier Wörtern gibt es ein Quiz. Valeria bringt dir jeden Abend zwei neue bei.</p>';
    return h;
  },
  bind(P) {
    P.querySelectorAll('[data-mqs]').forEach(b => b.onclick = () => {
      const seen = shuffle(S.bar.mxSeen).slice(0, 5);
      this.q = { qs: seen.map(i => [i, Math.random() < 0.6]), i: 0, ok: 0, fb: null }; this.opts(); Vec.libreta('mx');
    });
    P.querySelectorAll('[data-mq]').forEach(b => b.onclick = () => { const Q = this.q, [i, m] = Q.qs[Q.i], ans = m ? BAR_MX[i][1] : BAR_MX[i][0]; Q.fb = b.dataset.mq; if (Q.fb === ans) Q.ok++; Vec.libreta('mx'); });
    P.querySelectorAll('[data-mqn]').forEach(b => b.onclick = () => { const Q = this.q; Q.i++; Q.fb = null; if (Q.i < Q.qs.length) this.opts(); else { const Z = S.bar.mxQuiz; Z.n++; Z.best = Math.max(Z.best, Q.ok); Game.save(); } Vec.libreta('mx'); });
  },
  opts() { const Q = this.q, [i, m] = Q.qs[Q.i], col = m ? 1 : 0, others = shuffle(BAR_MX.filter((p, j) => j !== i)).slice(0, 2).map(p => p[col]); Q.opts = shuffle([BAR_MX[i][col]].concat(others)); }
};
Vec.xtabs = (Vec.xtabs || []).concat([
  { k: 'cult', es: 'Cultura', de: 'Kultur', html: () => BarLib.cult() },
  { k: 'mx', es: 'México', de: 'Mexiko', html: () => BarLib.mx(), bind: P => BarLib.bind(P) }
]);

if (typeof UI !== 'undefined') {
  const ui = UI.init.bind(UI);
  UI.init = () => { ui(); Mov.init(); };
  const uh = UI.updateHud.bind(UI);
  UI.updateHud = () => { uh(); Mov.hud(); };
}
Bar.movTexts = () => {
  const t = Mov.texts();
  for (const p of BAR_MX) for (const x of [p[0], p[1]]) t.push('¿Cómo se dice «' + x + '» en México?', '¿Cómo se dice «' + x + '» en España?', 'No. Es «' + x + '».');
  t.push('España', 'México', 'Cultura', '¡Correcto!', '¡Perfecto!', '¡Muy bien!', '¡Casi!', '¿España o México?');
  return t;
};
