'use strict';
// =====================================================================
// Oberfläche: Wörter antippen, Dialoge, Vokabelheft, Optionen, Titel
// =====================================================================
const ICON_SAY = '<svg viewBox="0 0 16 16"><path fill="#2a1d17" d="M2 6h3l4-3v10L5 10H2z"/><path fill="#1f5fa8" d="M11 5h1v1h1v4h-1v1h-1v-1h1V6h-1z"/></svg>';
const ICON_DEL = '<svg viewBox="0 0 16 16"><path fill="#2a1d17" d="M5 2h6v2h3v1H2V4h3zm1 1v1h4V3zM3 6h10l-1 9H4zm2 2v5h1V8zm3 0v5h1V8z"/></svg>';

// ---------- Platzhalter füllen ----------
function greeting() {
  const h = new Date().getHours();
  return h < 13 ? ['buenos días', 'guten Morgen'] : h < 20 ? ['buenas tardes', 'guten Tag'] : ['buenas noches', 'guten Abend'];
}
function fill(str) {
  if (typeof str === 'function') str = str();
  if (!str) return '';
  const sal = greeting();
  const ord = S.tmp && S.tmp.order ? menuItem(S.tmp.order) : null;
  const last = S.mem.marta && S.mem.marta.last ? menuItem(S.mem.marta.last) : null;
  return String(str)
    .replace(/\[(\w*)\|(\w*)\]/g, (m, a, b) => (S.gender === 'f' ? b : a))
    .replace(/\{name\}/g, S.name || '')
    .replace(/\{saludo\}/g, sal[0]).replace(/\{Saludo\}/g, cap(sal[0]))
    .replace(/\{saludoDe\}/g, sal[1]).replace(/\{SaludoDe\}/g, cap(sal[1]))
    .replace(/\{order\}/g, ord ? ord.es : '').replace(/\{orderDeNom\}/g, ord ? ord.deNom : '')
    .replace(/\{price\}/g, ord ? ord.pEs : '').replace(/\{priceDe\}/g, ord ? ord.p : '')
    .replace(/\{last\}/g, last ? last.es : '').replace(/\{lastDeNom\}/g, last ? last.deNom : '')
    .replace(/\{(\w+)\}/g, (m, k) => (S.tmp && S.tmp.v && k in S.tmp.v) ? S.tmp.v[k] : m);
}

// ---------- Text in antippbare Wörter zerlegen ----------
// Jeder Teil wird ein <span class="t">; Wörter zusätzlich class="w"
function wordsHTML(text) {
  const parts = String(text).split(/([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)/);
  let out = '', wi = 0;
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (!p) continue;
    if (i % 2 === 1) out += '<span class="t w" data-i="' + (wi++) + '">' + esc(p) + '</span>';
    else out += '<span class="t">' + esc(p) + '</span>';
  }
  return out;
}
// Ein Container mit Satz-Kontext für die Wortsuche
function setWords(el, text, gloss) {
  el.innerHTML = wordsHTML(text);
  el.dataset.ctx = text;
  el._gloss = gloss || null;
}

// ---------- Sprachausgabe ----------
const Voice = {
  list: [],
  FEM: /(m[oó]nica|paulina|helena|elvira|laura|luc[ií]a|marisol|sabina|conchita|female|mujer|esperanza|dalia|elena|ximena|paloma|irene|triana|abril|vera|lola|sof[ií]a|isabel)/i,
  MAL: /(jorge|diego|pablo|[aá]lvaro|enrique|juan|carlos|male|hombre|ra[uú]l|alonso|arnau|dario|gerardo|tom[aá]s|jos[eé]|antonio)/i,
  init() {
    if (!this.ok()) return;
    const load = () => { try { this.list = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)).sort((x, y) => this.score(y) - this.score(x)); } catch (e) { } };
    load();
    try { speechSynthesis.addEventListener('voiceschanged', load); } catch (e) { try { speechSynthesis.onvoiceschanged = load; } catch (e2) { } }
  },
  ok() { return typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined'; },
  // natürliche Stimmen nach oben, Roboter-/Spaßstimmen nach unten
  score(v) {
    const n = v.name || ''; let s = 0;
    if (/natural|neural|premium|enhanced|mejorad|erweitert|siri/i.test(n)) s += 50;
    if (/online/i.test(n)) s += 35;
    if (/google/i.test(n)) s += 30;
    if (/es[-_]ES/i.test(v.lang)) s += 10; else if (/es[-_](MX|US|419)/i.test(v.lang)) s += 4;
    if (/\b(eddy|flo|grandma|grandpa|oma|opa|abuel[ao]|reed|rocko|sandy|shelley)\b/i.test(n)) s -= 60;
    if (/compact|espeak/i.test(n)) s -= 25;
    return s;
  },
  label(v) { return v.name.replace(/\s*\(.*\)\s*$/, '') + ' · ' + v.lang.replace('_', '-') + (v.localService === false ? ' · online' : ''); },
  pick(female) {
    if (!this.list.length) return null;
    const want = S && S.settings.voice;
    if (want) { const v = this.list.find(x => x.voiceURI === want); if (v) return v; }
    const best = this.list[0], top = this.list.filter(v => this.score(v) >= this.score(best) - 5);
    const other = female ? this.MAL : this.FEM, same = female ? this.FEM : this.MAL;
    return top.find(v => same.test(v.name)) || top.find(v => !other.test(v.name)) || best;
  },
  say(text, opt = {}) {
    if (!S || !S.settings.tts || !this.ok()) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/Ja, ja\.?/g, 'Ja, ja,'));
      const v = this.pick(opt.female);
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'es-ES';
      u.rate = S.settings.rate || 0.9;
      // nur leichte Tonhöhen-Unterschiede: starke Verstellung klingt blechern
      u.pitch = clamp(1 + ((opt.pitch || 1) - 1) * 0.35, 0.85, 1.2);
      speechSynthesis.speak(u);
    } catch (e) { }
  },
  stop() { try { if (this.ok()) speechSynthesis.cancel(); } catch (e) { } }
};

// ---------- Popup: Wort / Objekt ----------
const Pop = {
  el: null, sel: null, cur: null,
  init() {
    this.el = $('#pop');
    document.addEventListener('click', e => {
      const w = e.target.closest('.w');
      if (w && !w.closest('#pop')) { e.stopPropagation(); this.word(w); return; }
      if (!e.target.closest('#pop') && !this.el.hidden && !e.target.closest('.opt')) this.hide();
    }, true);
  },
  place(rect) {
    const el = this.el, app = $('#app').getBoundingClientRect();
    el.hidden = false;
    const pw = el.offsetWidth, ph = el.offsetHeight;
    let x = rect.left + rect.width / 2 - pw / 2, y = rect.top - ph - 12;
    if (y < 10) y = rect.bottom + 12;
    if (y + ph > app.height - 10) y = Math.max(10, app.height - ph - 10);
    x = clamp(x, 10, app.width - pw - 10);
    el.style.left = x + 'px'; el.style.top = y + 'px';
  },
  word(span) {
    if (Dlg.typing) Dlg.finishTyping();
    const box = span.closest('[data-ctx]');
    const ctx = box ? box.dataset.ctx : span.textContent;
    const gloss = box && box._gloss;
    const idx = +span.dataset.i;
    const toks = tokensOf(ctx);
    const word = span.textContent, lw = word.toLowerCase();
    let r = lookupWord(word);
    const isName = S && S.name && lw === S.name.toLowerCase();
    const phrases = phrasesAt(toks, idx);
    const g = gloss && (gloss[lw] || null);
    if (this.sel) this.sel.classList.remove('sel');
    this.sel = span; span.classList.add('sel');
    let h = '<div class="pw"><span class="w0">' + esc(word) + '</span><button class="sb" data-a="say" aria-label="Vorlesen">' + ICON_SAY + '</button><button class="sb x" data-a="x" aria-label="Schließen">✕</button></div>';
    if (isName && r.unknown) h += '<div class="de">Dein Name</div>';
    else if (r.unknown) h += '<div class="de">Noch nicht im Wörterbuch.</div><div class="note">Das Offline-Wörterbuch wächst mit jedem Block.</div>';
    else {
      if (r.lemma !== lw) h += '<div class="lem">Grundform: <b>' + esc(r.lemma) + '</b> · ' + esc(r.pos) + '</div>';
      else h += '<div class="lem">' + esc(r.pos) + '</div>';
      h += '<div class="de">' + esc(g || r.de) + '</div>';
      if (g) h += '<div class="note">Allgemein: ' + esc(r.de) + '</div>';
      if (r.note) h += '<div class="note">' + esc(r.note) + '</div>';
    }
    for (const [p, de] of phrases) h += '<div class="ph"><b>' + esc(p) + '</b> = ' + esc(de) + '</div>';
    const known = !r.unknown;
    if (known || phrases.length) {
      h += '<div class="row">';
      if (known) h += '<button class="btn" data-a="save">+ ' + esc(r.lemma) + '</button>';
      if (phrases.length) h += '<button class="btn sec" data-a="savep">+ ' + esc(phrases[0][0]) + '</button>';
      h += '</div>';
    }
    this.el.innerHTML = h;
    this.cur = { word, r, phrase: phrases[0], ctx };
    this.bind();
    this.place(span.getBoundingClientRect());
    if (S && S.settings.tts) Voice.say(word);
  },
  card(es, de, sx, sy, acts, it) {
    if (this.sel) { this.sel.classList.remove('sel'); this.sel = null; }
    let h = '<div class="pw"><span class="w0" data-ctx="' + esc(es) + '">' + wordsHTML(es) + '</span><button class="sb" data-a="say" aria-label="Vorlesen">' + ICON_SAY + '</button><button class="sb x" data-a="x" aria-label="Schließen">✕</button></div>';
    h += '<div class="de">' + esc(de) + '</div>';
    if (acts && acts.length) h += '<div class="acts">' + acts.map((k, i) => '<button class="opt" data-act="' + k + '"><span class="n">' + (i + 1) + '</span><span>' + esc(ACTS[k].verb) + '<small>' + esc(ACTS[k].de) + '</small></span></button>').join('') + '</div>';
    h += '<div class="row"><button class="btn' + (acts && acts.length ? ' sec' : '') + '" data-a="saveo">+ Ins Vokabelheft</button></div>';
    this.el.innerHTML = h;
    this.cur = { obj: { es, de }, acts: acts && acts.length ? acts : null, it };
    this.el.querySelectorAll('[data-act]').forEach(b => b.onclick = ev => { ev.stopPropagation(); Game.act(it, b.dataset.act); });
    this.bind();
    this.place({ left: sx - 1, top: sy, width: 2, height: 2, bottom: sy + 2 });
    if (S && S.settings.tts) Voice.say(es);
  },
  bind() {
    this.el.querySelectorAll('[data-a]').forEach(b => b.onclick = ev => {
      ev.stopPropagation();
      const a = b.dataset.a, c = this.cur;
      if (a === 'x') this.hide();
      if (a === 'say') Voice.say(c.obj ? c.obj.es : c.word, {}) || (!S.settings.tts && UI.toast('Sprachausgabe ist in den Optionen aus.'));
      if (a === 'save') Vocab.add(c.r.lemma, c.r.de, c.r.pos, c.ctx);
      if (a === 'savep') Vocab.add(c.phrase[0], c.phrase[1], 'Ausdruck', c.ctx);
      if (a === 'saveo') Vocab.add(c.obj.es, c.obj.de, 'Objekt', '');
      if (a.startsWith('save')) { b.disabled = true; b.textContent = '✓ Gespeichert'; }
    });
  },
  num(k) { const c = this.cur; if (!c || !c.acts || !c.acts[k - 1]) return false; Game.act(c.it, c.acts[k - 1]); return true; },
  hide() { this.el.hidden = true; this.cur = null; if (this.sel) { this.sel.classList.remove('sel'); this.sel = null; } }
};

// ---------- Satz-Blase (Aktionen, blockiert das Spiel nicht) ----------
const Say = {
  timer: 0,
  show(es, de, note) {
    const el = $('#say');
    setWords($('#sayEs'), es);
    $('#sayDe').textContent = de || ''; $('#sayDe').hidden = !de;
    $('#sayNote').textContent = note || ''; $('#sayNote').hidden = !note;
    el.hidden = false; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
    Voice.say(es);
    this.arm(note ? 11000 : 7500);
  },
  arm(ms) { clearTimeout(this.timer); this.timer = setTimeout(() => { if (!Pop.el.hidden && Pop.sel && Pop.sel.closest('#say')) { this.arm(3000); return; } this.hide(); }, ms); },
  hide() { clearTimeout(this.timer); $('#say').hidden = true; },
  init() {
    $('#sayX').onclick = () => this.hide();
    $('#saySay').onclick = () => Voice.say($('#sayEs').dataset.ctx || '');
  }
};

// ---------- Vokabelheft ----------
const Vocab = {
  add(es, de, pos, ex) {
    const k = es.toLowerCase();
    const i = S.vocab.findIndex(v => v.k === k);
    if (i >= 0) { UI.toast('„' + es + '" ist schon im Vokabelheft.'); return; }
    S.vocab.unshift({ k, es, de, pos, ex: ex || '', t: Date.now(), box: 0, due: 0 });
    UI.updateHud(); Game.save(); UI.toast('„' + es + '" gespeichert.');
  },
  remove(k) { S.vocab = S.vocab.filter(v => v.k !== k); UI.updateHud(); Game.save(); }
};

// ---------- Dialoge ----------
const Dlg = {
  active: false, def: null, node: null, npc: null, opts: [], typing: false, timer: 0, signKey: null,
  el: null,
  init() {
    this.el = $('#dlg');
    $('#dnext').onclick = () => this.next();
    $('#bClose').onclick = () => this.end();
    $('#bDe').onclick = () => { const on = $('#bDe').getAttribute('aria-pressed') !== 'true'; $('#bDe').setAttribute('aria-pressed', on); $('#dde').hidden = !(on || this.forceDe) || !$('#dde').textContent; };
    $('#bSay').onclick = () => this.speak(true);
    $('#dtext').addEventListener('click', e => { if (!e.target.closest('.w') && this.typing) this.finishTyping(); });
  },
  voice() { const N = this.npc && NPCS[this.npc.id]; return N ? N.voice : { pitch: 1 }; },
  speak(force) { const t = $('#dtext').dataset.ctx; if (t && (force || S.settings.auto)) Voice.say(t, this.voice()); },
  head(name, role, mood, img) {
    $('#dname').textContent = name;
    const dr = $('#drole'), dm = $('#dmood');
    dr.hidden = !role; dm.hidden = !mood;
    if (role) setWords(dr, role);
    if (mood) setWords(dm, mood);
    $('#dpor').hidden = !img; $('#dicon').hidden = !!img;
    if (img) $('#dpor').src = img;
  },
  start(key, npc) {
    Pop.hide(); Game.stopWalking(); Say.hide();
    this.def = DIALOGS[key]; this.npc = npc; this.signKey = null; S.tmp = {}; this.after = null;
    if (npc) {
      const N = NPCS[npc.id];
      this.head(N.name, N.role + ' · ' + N.place, N.mood, Game.portrait('npc:' + npc.id, N.look));
    } else this.head(S.name ? 'Mi Barrio' : 'Mi Barrio', '', '', null);
    $('#dprev').hidden = true;
    this.open();
    this.go(this.def.start());
  },
  sign(key) {
    Pop.hide(); Game.stopWalking();
    const sg = signOf(key); this.def = null; this.npc = null; this.signKey = key; Say.hide();
    this.head(sg.title, '', '', null);
    $('#dprev').hidden = true;
    this.open();
    const es = sg.lines.map(l => l[0]).join('\n'), de = sg.lines.map(l => l[1]).join('\n');
    this.show({ s: es, d: de, end: true }, true);
  },
  open() {
    this.active = true; this.el.hidden = false; $('#hud').hidden = true;
    $('#bDe').setAttribute('aria-pressed', !!S.settings.deAlways);
    UI.refreshControls();
  },
  go(id) {
    if (typeof id === 'function') id = id();
    if (!id) { this.end(); return; }
    const n = this.def.nodes[id];
    if (!n) { this.end(); return; }
    this.node = n;
    if (n.fx) n.fx();
    this.show(n);
  },
  show(n, isSign) {
    const text = fill(n.s), de = fill(n.d), val = x => typeof x === 'function' ? x() : x;
    const tx = $('#dtext');
    setWords(tx, text, n.g);
    tx.style.whiteSpace = isSign ? 'pre-line' : '';
    this.forceDe = !!val(n.showDe);
    const dd = $('#dde');
    dd.textContent = de; dd.hidden = !de || !(this.forceDe || $('#bDe').getAttribute('aria-pressed') === 'true');
    dd.className = val(n.deCls) || '';
    dd.style.whiteSpace = isSign ? 'pre-line' : '';
    $('#dopts').innerHTML = ''; $('#dopts').hidden = true;
    this.opts = typeof n.opts === 'function' ? n.opts() : (n.opts || []);
    this.endNode = !!n.end || (!n.go && !this.opts.length);
    $('#dnext').hidden = true; $('#dhint').textContent = '';
    this.typeOut(tx);
    if (!isSign) this.speak(!!n.speak);
  },
  typeOut(tx) {
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ts = [...tx.querySelectorAll('.t')];
    clearInterval(this.timer);
    if (reduce || !ts.length) { ts.forEach(s => s.classList.add('on')); this.afterType(); return; }
    tx.classList.add('tw'); this.typing = true;
    let i = 0, acc = 0;
    this.timer = setInterval(() => {
      acc += 2.2;
      while (i < ts.length && acc >= 1) { ts[i].classList.add('on'); acc -= Math.max(1, ts[i].textContent.length * 0.5); i++; }
      if (i >= ts.length) this.finishTyping();
    }, 28);
  },
  finishTyping() {
    clearInterval(this.timer);
    const tx = $('#dtext');
    tx.querySelectorAll('.t').forEach(s => s.classList.add('on'));
    tx.classList.remove('tw');
    if (this.typing) { this.typing = false; this.afterType(); }
  },
  afterType() {
    this.typing = false;
    const box = $('#dopts');
    if (this.node && this.node.pay && !this.signKey) { Pay.render(box); return; }
    if (this.opts.length) {
      const showDe = S.settings.deHints && !(this.node && this.node.noHints);
      box.innerHTML = this.opts.map((o, i) => '<button class="opt" data-i="' + i + '"><span class="n">' + (i + 1) + '</span><span>' + esc(fill(o.t)) + (showDe ? '<small>' + esc(fill(o.d)) + '</small>' : '') + '</span></button>').join('');
      box.hidden = false;
      box.querySelectorAll('.opt').forEach(b => b.onclick = () => this.choose(+b.dataset.i));
      $('#dhint').textContent = 'Wähle eine Antwort' + (UI.touch ? '' : ' (1–' + this.opts.length + ')');
    } else {
      $('#dnext').hidden = false;
      $('#dnext').textContent = this.endNode ? 'Fertig ✓' : 'Weiter ▸';
      $('#dhint').textContent = 'Tippe auf ein Wort für die Übersetzung.';
    }
  },
  choose(i) {
    const o = this.opts[i];
    if (!o) return;
    Pop.hide();
    if (o.fx) o.fx();
    this.said(fill(o.t), this.node && this.node.noHints);
    Game.save();
    this.go(o.go);
  },
  // Zeile „Du: …" über dem Dialogtext (plain = nicht antippbar, z. B. deutsche Antworten)
  said(text, plain) {
    const pv = $('#dprev');
    pv.innerHTML = '<b>' + esc(S.name || 'Tú') + ':</b> <span></span>';
    const sp = pv.querySelector('span');
    if (plain) sp.textContent = text; else { setWords(sp, text); sp.querySelectorAll('.t').forEach(s => s.classList.add('on')); }
    pv.hidden = false;
  },
  next() {
    if (!this.active) return;
    if (this.typing) { this.finishTyping(); return; }
    if (Pay.active) { Pay.enter(); return; }
    if (this.opts.length) return;
    if (this.endNode || !this.def) { this.end(); return; }
    this.go(this.node.go);
  },
  end() {
    clearInterval(this.timer); this.typing = false; Pay.active = false;
    this.active = false; this.el.hidden = true; Pop.hide(); Voice.stop();
    if (!Game.title) $('#hud').hidden = false;
    if (this.npc) this.npc.dir = this.npc.dir0;
    this.npc = null;
    Game.save(); UI.updateHud(); UI.refreshControls();
    const after = this.after; this.after = null; if (after) after(); // z. B. Kassenbon nach dem Bezahlen
  },
  num(k) { if (this.active && !this.typing && Pay.active) { Pay.num(k); return; } if (this.active && !this.typing && this.opts.length >= k) this.choose(k - 1); }
};

// ---------- Allgemeine Oberfläche ----------
const UI = {
  touch: false, toastT: 0,
  init() {
    Pop.init(); Dlg.init(); Voice.init(); Say.init();
    $('#bVocab').onclick = () => this.vocabPanel();
    $('#bOpts').onclick = () => this.optionsPanel();
    $('#bBag').onclick = () => Shop.bagPanel();
    $('#cart').onclick = () => Shop.cartPanel();
    $('#panel').addEventListener('click', e => { if (e.target.id === 'panel') this.closePanel(); });
    addEventListener('pointerdown', e => { const t = e.pointerType === 'touch' || e.pointerType === 'pen'; if (t !== this.touch) { this.touch = t; this.refreshControls(); } }, true);
    this.touch = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  },
  toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(this.toastT); this.toastT = setTimeout(() => t.classList.remove('on'), 2200);
  },
  setLocation(es) {
    const el = $('#loc');
    if (el.dataset.ctx === es) return;
    setWords(el, es);
  },
  updateHud() {
    if (!S) return;
    const q = QUESTS[S.quest] || QUESTS.libre;
    const el = $('#quest');
    el.innerHTML = '<span class="qb">Misión</span><span class="qt"></span>' + (q.count ? '<span class="cnt">' + q.count() + '/' + q.total + '</span>' : '');
    setWords(el.querySelector('.qt'), q.es);
    el.title = q.de;
    const due = Srs.dueCount();
    $('#vcount').textContent = due ? String(due) : '';
    $('#bVocab').title = 'Vokabelheft' + (due ? ' · ' + due + ' fällig' : '');
    Money.show(0); Shop.hud();
    if (q.next && q.count && q.count() >= q.total) { S.quest = q.next; Game.questDone('¡Misión cumplida!', q.doneDe || ''); this.updateHud(); }
  },
  refreshControls() { Game.refreshPrompt && Game.refreshPrompt(true); },
  panel(html) { const p = $('#panel'); p.innerHTML = '<div class="sheet" role="dialog">' + html + '</div>'; p.hidden = false; Pop.hide(); Game.stopWalking(); const c = p.querySelector('[data-close]'); if (c) c.onclick = () => this.closePanel(); return p; },
  closePanel() { $('#panel').hidden = true; $('#panel').innerHTML = ''; Trainer.active = false; },
  vocabPanel() {
    const list = S.vocab, due = Srs.dueCount(), sr = S.srs || {};
    const lvl = v => '<span class="lv" title="' + ((v.box || 0) ? 'Stufe ' + v.box + ' von 5' : 'neu') + '">' + [1, 2, 3, 4, 5].map(i => '<i' + (i <= (v.box || 0) ? ' class="on"' : '') + '></i>').join('') + '</span>';
    let h = '<div class="sh"><h2>Vokabelheft</h2><button class="sb" data-close aria-label="Schließen">✕</button></div>';
    if (!list.length) h += '<div class="empty">Noch keine Wörter gespeichert. Tippe im Spiel auf ein spanisches Wort oder ein Objekt und dann auf <b>„+ Ins Vokabelheft"</b>. Gespeicherte Wörter kannst du hier üben.</div>';
    else {
      const nd = Srs.nextDay(), inDays = nd == null ? '' : nd - dayNum() === 1 ? 'morgen' : 'in ' + (nd - dayNum()) + ' Tagen';
      h += '<div class="train"><div><b>' + (due ? due + (due === 1 ? ' Wort ist' : ' Wörter sind') + ' fällig' : 'Alles wiederholt ✓') + '</b><small>' + (due ? 'Eine Runde hat höchstens ' + SRS_ROUND + ' Wörter.' : inDays ? 'Nächste Wiederholung ' + inDays + '.' : '') + (sr.streak ? ' · Lernserie: ' + sr.streak + (sr.streak === 1 ? ' Tag' : ' Tage') : '') + '</small></div>' + (due ? '<button class="btn" data-t="go">Üben ▸</button>' : '<button class="btn sec" data-t="ahead">Trotzdem üben</button>') + '</div>';
      h += '<p class="hint">' + list.length + (list.length === 1 ? ' Eintrag' : ' Einträge') + ' · Die Kästchen zeigen die Stufe (5 = sicher gelernt).</p>';
      h += '<ul class="vl">' + list.map(v => '<li><span class="vt"><b>' + esc(v.es) + '</b> <span class="tag" style="font-size:12px">' + esc(v.pos || '') + '</span>' + lvl(v) + '<span class="vd">' + esc(v.de) + '</span>' + (v.ex ? '<span class="vx">„' + esc(v.ex) + '"</span>' : '') + '</span><button class="sb" data-say="' + esc(v.es) + '" aria-label="Vorlesen">' + ICON_SAY + '</button><button class="sb" data-del="' + esc(v.k) + '" aria-label="Löschen">' + ICON_DEL + '</button></li>').join('') + '</ul>';
    }
    const p = this.panel(h);
    const tg = p.querySelector('[data-t="go"]'), ta = p.querySelector('[data-t="ahead"]');
    if (tg) tg.onclick = () => Trainer.start(false);
    if (ta) ta.onclick = () => Trainer.start(true);
    p.querySelectorAll('[data-say]').forEach(b => b.onclick = () => Voice.say(b.dataset.say));
    p.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { Vocab.remove(b.dataset.del); this.vocabPanel(); });
  },
  optionsPanel(sub) {
    const st = S.settings, inClaude = Store.inClaude();
    const tog = (id, on, label, small, dis) => '<div class="set"><label for="' + id + '">' + label + (small ? '<small>' + small + '</small>' : '') + '</label><input type="checkbox" class="sw" id="' + id + '"' + (on ? ' checked' : '') + (dis ? ' disabled' : '') + '></div>';
    let h = '<div class="sh"><h2>Optionen</h2><button class="sb" data-close aria-label="Schließen">✕</button></div>';
    h += '<h3>Sprache & Hilfen</h3>';
    h += tog('oTts', st.tts, 'Sprachausgabe', Voice.ok() ? 'Spanische Stimme des Geräts' : 'Auf diesem Gerät nicht verfügbar', !Voice.ok());
    h += tog('oAuto', st.auto, 'Sätze automatisch vorlesen', 'Figuren sprechen ihre Sätze laut', !Voice.ok());
    h += '<div class="set"><span>Sprechtempo</span><div class="seg" id="oRate"><button data-r="0.7" aria-pressed="' + (st.rate < 0.8) + '">langsam</button><button data-r="0.9" aria-pressed="' + (st.rate >= 0.8) + '">normal</button></div></div>';
    if (Voice.ok()) {
      const opts = Voice.list.map(v => '<option value="' + esc(v.voiceURI) + '"' + (st.voice === v.voiceURI ? ' selected' : '') + '>' + esc(Voice.label(v)) + '</option>').join('');
      h += '<div class="set"><label for="oVoice">Stimme<small>' + (Voice.list.length ? Voice.list.length + ' spanische Stimmen auf diesem Gerät' : 'Keine spanische Stimme gefunden') + '</small></label><select id="oVoice"><option value="">Automatisch (beste)</option>' + opts + '</select></div>';
      h += '<details class="tip"><summary>Klingt die Stimme roboterhaft?</summary><p>Die Stimme kommt vom Gerät. Natürlichere Stimmen bekommst du so:</p><ul><li><b>Mac / iPhone:</b> Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Spanisch → z. B. „Mónica" oder „Paulina" in der Qualität <i>Premium</i> oder <i>Erweitert</i> laden.</li><li><b>Windows:</b> In Microsoft Edge gibt es „Natural"-Stimmen (online).</li><li><b>Chrome:</b> „Google español" klingt deutlich besser (online).</li><li><b>Android:</b> Einstellungen → Text-in-Sprache → Sprachdaten für Spanisch installieren.</li></ul><p>Danach hier unter „Stimme" auswählen.</p></details>';
    }
    h += tog('oHints', st.deHints, 'Deutsche Hilfe bei Antworten', 'Übersetzung unter jeder Antwortmöglichkeit');
    h += '<h3>Welt</h3>';
    const tod = st.tod || 'auto';
    h += '<div class="set"><label>Tageszeit<small>„Auto" folgt der echten Uhrzeit: abends gehen Laternen und Fenster an.</small></label><div class="seg" id="oTod">' + [['auto', 'Auto'], ['day', 'Tag'], ['dusk', 'Abend'], ['night', 'Nacht']].map(([k, l]) => '<button data-t="' + k + '" aria-pressed="' + (tod === k) + '">' + l + '</button>').join('') + '</div></div>';
    h += tog('oDe', st.deAlways, 'Satzübersetzung immer zeigen', 'Sonst über den Knopf „DE" im Dialog');
    h += '<h3>KI-Modus</h3>';
    h += tog('oAi', false, 'Freie Gespräche mit KI', 'Kommt in Block 9', true);
    h += '<div class="ai">' + (inClaude ? 'Das Spiel ist <b>in Claude geöffnet</b>: Der KI-Modus kann später über dein Claude-Abo laufen, ohne API-Schlüssel.' : 'Offline-Version: Der KI-Modus ist nur verfügbar, wenn das Spiel in Claude geöffnet ist. Alles andere funktioniert ohne Internet.') + '</div>';
    h += '<h3>Spielstand</h3>';
    h += '<p>Gespeichert ' + (Store.ref ? '<b>auf diesem Gerät und in deinem Claude-Konto</b> (geräteübergreifend).' : '<b>auf diesem Gerät</b>.') + ' Mit dem Code überträgst du ihn auf ein anderes Gerät.</p>';
    h += '<div class="row"><button class="btn sec" id="oExp">Exportieren</button><button class="btn sec" id="oImp">Importieren</button><button class="btn red" id="oNew">Neues Spiel</button></div>';
    h += '<div id="oBox"></div>';
    h += '<h3>Steuerung</h3><p class="hint">Bewegen: WASD / Pfeiltasten, auf den Boden tippen oder auf dem Bildschirm ziehen. Sprechen & benutzen: E, Leertaste oder antippen. Antworten: Zahlen 1–6. Jedes spanische Wort ist antippbar.</p>';
    h += '<p class="hint">Mi Barrio · Version ' + esc(VERSION) + '</p>';
    const p = this.panel(h);
    const bindT = (id, key, after) => { const el = p.querySelector('#' + id); if (el) el.onchange = () => { st[key] = el.checked; Game.save(); after && after(); }; };
    bindT('oTts', 'tts'); bindT('oAuto', 'auto'); bindT('oHints', 'deHints'); bindT('oDe', 'deAlways');
    const vs = p.querySelector('#oVoice');
    if (vs) vs.onchange = () => { st.voice = vs.value || ''; Game.save(); Voice.say('Hola, ¿qué tal? Encantada de conocerte.', { female: true }); };
    p.querySelectorAll('#oTod button').forEach(b => b.onclick = () => { st.tod = b.dataset.t; Game.updatePhase(true); Game.save(); p.querySelectorAll('#oTod button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    p.querySelectorAll('#oRate button').forEach(b => b.onclick = () => { st.rate = +b.dataset.r; Game.save(); p.querySelectorAll('#oRate button').forEach(x => x.setAttribute('aria-pressed', x === b)); Voice.say('Hola, ¿qué tal?'); });
    const box = p.querySelector('#oBox');
    p.querySelector('#oExp').onclick = () => {
      const code = Store.encode(Game.snapshot());
      box.innerHTML = '<p class="hint">Dein Spielstand-Code:</p><textarea readonly id="oCode"></textarea><div class="row"><button class="btn" id="oCopy">Kopieren</button>' + ((PWA_BUILD || Store.inClaude()) ? '<button class="btn sec" id="oDl">Als Datei speichern</button>' : '') + '</div>';
      box.querySelector('#oCode').value = code;
      box.querySelector('#oCopy').onclick = async () => { try { await navigator.clipboard.writeText(code); this.toast('Code kopiert.'); } catch (e) { const ta = box.querySelector('#oCode'); ta.focus(); ta.select(); this.toast('Bitte manuell kopieren (markiert).'); } };
      const dl = box.querySelector('#oDl');
      if (dl) dl.onclick = async () => {
        const name = 'mi-barrio-spielstand.txt';
        if (!Store.inClaude()) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([code], { type: 'text/plain' })); a.download = name; a.click(); return; }
        const d = await window.claude.use('downloads').catch(() => null);
        if (!d) { this.toast('Speichern als Datei ist hier nicht möglich – bitte kopieren.'); return; }
        try { await d.save({ filename: name, data: code }); this.toast('Datei gespeichert.'); }
        catch (e) { if (e && e.code !== 'declined') this.toast('Speichern nicht möglich – bitte kopieren.'); }
      };
    };
    p.querySelector('#oImp').onclick = () => {
      box.innerHTML = '<p class="hint">Code einfügen oder Datei wählen:</p><textarea id="oIn" placeholder="MIBARRIO1:…"></textarea><div class="row"><input type="file" id="oFile" accept=".txt,.json,text/plain"><button class="btn" id="oLoad" style="margin-left:auto">Laden</button></div>';
      box.querySelector('#oFile').onchange = async e => { const f = e.target.files[0]; if (f) box.querySelector('#oIn').value = await f.text(); };
      box.querySelector('#oLoad').onclick = () => {
        try { const o = Store.decode(box.querySelector('#oIn').value); if (!o || !o.name) throw 0; this.closePanel(); Game.start(Game.migrate(o)); Game.save(true); this.toast('Spielstand geladen.'); }
        catch (e) { this.toast('Der Code ist ungültig.'); }
      };
    };
    p.querySelector('#oNew').onclick = () => {
      box.innerHTML = '<div class="empty"><b>Wirklich neu beginnen?</b> Dein Fortschritt und dein Vokabelheft werden gelöscht.<div class="row"><button class="btn sec" id="oNo">Abbrechen</button><button class="btn red" id="oYes">Ja, neu beginnen</button></div></div>';
      box.querySelector('#oNo').onclick = () => { box.innerHTML = ''; };
      box.querySelector('#oYes').onclick = async () => { Store.clearLocal(); await Store.clearCloud(); this.closePanel(); Game.toTitle(); };
    };
  }
};
