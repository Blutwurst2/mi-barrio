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
// Jeder Teil wird ein <span class="t">; Wörter zusätzlich class="w"; bekannte Wendungen stehen in <span class="fl">
const WORD_SPLIT = /([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)/;
let PH_TOK = null;
function phraseRanges(words) { // längste Wendungen zuerst, ohne Überlappung
  if (!PH_TOK) PH_TOK = PHRASES.map(([p, de]) => [p.split(' '), p, de]).filter(x => x[0].length > 1).sort((a, b) => b[0].length - a[0].length);
  const used = new Array(words.length).fill(false), out = [];
  for (const [pt, p, de] of PH_TOK) {
    for (let s = 0; s + pt.length <= words.length; s++) {
      let ok = true;
      for (let j = 0; j < pt.length; j++) if (used[s + j] || words[s + j] !== pt[j]) { ok = false; break; }
      if (ok) { out.push([s, s + pt.length - 1, p, de]); for (let j = 0; j < pt.length; j++) used[s + j] = true; }
    }
  }
  return out;
}
function wordsHTML(text) {
  const parts = String(text).split(WORD_SPLIT);
  const words = parts.filter((p, i) => i % 2 === 1).map(w => w.toLowerCase());
  const st = {}, en = {};
  for (const [a, b] of phraseRanges(words)) { st[a] = true; en[b] = true; }
  let out = '', wi = 0;
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (!p) continue;
    if (i % 2 === 1) {
      if (st[wi]) out += '<span class="fl">';
      out += '<span class="t w" data-i="' + wi + '">' + esc(p) + '</span>';
      if (en[wi]) out += '</span>';
      wi++;
    } else out += '<span class="t">' + esc(p) + '</span>';
  }
  return out;
}
// Ein Container mit Satz-Kontext für die Wortsuche (de = deutsche Übersetzung des ganzen Textes, falls bekannt)
function setWords(el, text, gloss, de) {
  el.innerHTML = wordsHTML(text);
  el.dataset.ctx = text;
  el._gloss = gloss || null;
  el._de = de || null;
}
// Sätze eines Textes als Wort-Bereiche [erstes, letztes]
function sentenceRanges(text) {
  const parts = String(text).split(WORD_SPLIT), out = [];
  let wi = 0, start = 0;
  for (let k = 0; k < parts.length; k++) {
    if (k % 2 === 1) { wi++; continue; }
    if (/[.!?…\n]/.test(parts[k]) && wi > start) { out.push([start, wi - 1]); start = wi; }
  }
  if (wi > start) out.push([start, wi - 1]);
  return out;
}
function splitDe(de) { return String(de || '').split(/\n|(?<=[.!?…])\s+(?=[„"(A-ZÄÖÜ0-9])/).map(x => x.trim()).filter(Boolean); }
function shortDe(de) { return String(de).split(/\s[–(]|;/)[0].trim(); }

// ---------- Mehrere Wörter markieren (Maus: ziehen · Touch: lange drücken, dann ziehen) ----------
const Sel = {
  a: null, b: null, box: null, moved: false, touch: false, timer: 0, skip: 0, lastTouch: 0, x: 0, y: 0,
  init() {
    document.addEventListener('mousedown', e => { const w = e.target.closest('.w'); if (!w || e.button !== 0 || w.closest('#pop') || w.closest('button') || Date.now() - this.lastTouch < 800) return; this.begin(w); }, true); // nach Touch kommen nachgeahmte Maus-Ereignisse
    document.addEventListener('mousemove', e => { if (this.a && !this.touch) this.extend(document.elementFromPoint(e.clientX, e.clientY)); });
    document.addEventListener('mouseup', () => { if (this.a && !this.touch) this.finish(); });
    document.addEventListener('touchstart', e => {
      const w = e.target.closest && e.target.closest('.w');
      if (!w || w.closest('#pop') || w.closest('button') || e.touches.length > 1) return;
      const t = e.touches[0]; this.x = t.clientX; this.y = t.clientY;
      clearTimeout(this.timer);
      this.timer = setTimeout(() => { this.begin(w); this.touch = true; this.paint(); try { navigator.vibrate && navigator.vibrate(12); } catch (er) { } }, 430);
    }, { passive: true });
    document.addEventListener('touchmove', e => {
      const t = e.touches[0];
      if (this.a && this.touch) { e.preventDefault(); this.extend(document.elementFromPoint(t.clientX, t.clientY)); }
      else if (Math.hypot(t.clientX - this.x, t.clientY - this.y) > 10) clearTimeout(this.timer);
    }, { passive: false });
    document.addEventListener('touchend', () => { this.lastTouch = Date.now(); clearTimeout(this.timer); if (this.a && this.touch) this.finish(); }, { passive: true });
    document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest('.w')) e.preventDefault(); });
  },
  begin(w) { this.clear(); this.a = this.b = w; this.box = w.closest('[data-ctx]'); this.moved = false; this.touch = false; },
  extend(el) {
    const w = el && el.closest && el.closest('.w');
    if (!w || !this.box || w.closest('[data-ctx]') !== this.box || w === this.b) return;
    this.b = w; this.moved = true; this.paint();
  },
  range() { const i = +this.a.dataset.i, j = +this.b.dataset.i; return [Math.min(i, j), Math.max(i, j)]; },
  paint() { const [i, j] = this.range(); this.box.querySelectorAll('.w').forEach(s => s.classList.toggle('rs', +s.dataset.i >= i && +s.dataset.i <= j)); },
  clear() { document.querySelectorAll('.w.rs').forEach(s => s.classList.remove('rs')); },
  finish() {
    const box = this.box, [i, j] = this.range(), moved = this.moved, touch = this.touch;
    this.a = this.b = null; this.touch = false;
    if (!moved && !touch) { this.clear(); return; } // einfacher Klick: Wort-Popup
    this.skip = Date.now();
    if (!box) return;
    if (!moved) { const s = sentenceRanges(box.dataset.ctx).find(r => r[0] <= i && i <= r[1]) || [i, j]; Pop.range(box, s[0], s[1]); } // nur lange gedrückt: ganzer Satz
    else Pop.range(box, i, j);
  }
};

// ---------- Sprachausgabe ----------
const Voice = {
  list: [],
  FEM: /(m[oó]nica|paulina|helena|elvira|laura|luc[ií]a|marisol|sabina|conchita|female|mujer|esperanza|dalia|elena|ximena|paloma|irene|triana|abril|vera|lola|sof[ií]a|isabel)/i,
  MAL: /(jorge|diego|pablo|[aá]lvaro|enrique|juan|carlos|male|hombre|ra[uú]l|alonso|arnau|dario|gerardo|tom[aá]s|jos[eé]|antonio)/i,
  init() {
    const unlock = () => { if (this.ctx || this.neural()) this.audio(); };
    document.addEventListener('pointerdown', unlock, true); document.addEventListener('keydown', unlock, true);
    if (!this.sys()) return;
    const load = () => { try { this.list = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)).sort((x, y) => this.score(y) - this.score(x)); } catch (e) { } };
    load();
    try { speechSynthesis.addEventListener('voiceschanged', load); } catch (e) { try { speechSynthesis.onvoiceschanged = load; } catch (e2) { } }
  },
  warm() { Neural.check().then(h => { if (h && S && S.settings.engine === 'neural') setTimeout(() => { if (S && S.settings.engine === 'neural' && Neural.state === 'none') Neural.load(); }, 900); }); },
  sys() { return typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined'; },
  // kann überhaupt gesprochen werden? (natürliche Stimme geladen oder Gerätestimme vorhanden)
  ok() { return this.sys() || !!Neural.have; },
  can() { return !!(S && S.settings.tts) && (this.neural() || (this.sys() && this.list.length > 0)); },
  // natürliche Offline-Stimme benutzen?
  neural() { return !!(S && S.settings.engine === 'neural' && Neural.have && Neural.state !== 'error'); },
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
  tok: 0, src: null, ctx: null,
  audio() {
    if (!this.ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; try { this.ctx = new C(); } catch (e) { return null; } }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => { });
    return this.ctx;
  },
  // Stimme einer Figur → Sprecher, Tempo, Tonhöhe (Tonhöhe über die Abspielrate, Tempo wird ausgeglichen)
  params(opt = {}) {
    const fem = opt.female != null ? !!opt.female : opt.pitch == null;
    const k = opt.strong ? 0.55 : 0.45, r = clamp(1 + ((opt.pitch || 1) - 1) * k, 0.86, 1.24);
    const rate = opt.rate || (S && S.settings.rate) || 0.9;
    return { sid: fem ? 1 : 0, r, ls: clamp(0.92 / rate, 0.75, 1.6) * r };
  },
  say(text, opt = {}) {
    if (!S || !S.settings.tts || !this.ok()) return;
    this.speak(text, opt);
  },
  // spricht und meldet sich am Ende: 'end' | 'stop' | 'err'
  speak(text, opt = {}) {
    const t = ++this.tok; this.cut();
    if (this.neural()) return this.speakN(String(text), opt, t).then(r => r === 'err' && t === this.tok ? this.speakS(text, opt, t) : r);
    return this.speakS(text, opt, t);
  },
  // Gerätestimme (Web Speech)
  speakS(text, opt, t) {
    if (!this.sys()) return Promise.resolve('err');
    return new Promise(done => {
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(String(text).replace(/[«»"]/g, '').replace(/Ja, ja\.?/g, 'Ja, ja,'));
        const v = this.pick(opt.female != null ? opt.female : opt.pitch == null);
        if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'es-ES';
        u.rate = opt.rate || S.settings.rate || 0.9;
        // nur leichte Tonhöhen-Unterschiede: starke Verstellung klingt blechern
        u.pitch = opt.strong ? clamp(1 + ((opt.pitch || 1) - 1) * 0.5, 0.75, 1.35) : clamp(1 + ((opt.pitch || 1) - 1) * 0.35, 0.85, 1.2);
        u.onend = () => done(t === this.tok ? 'end' : 'stop');
        u.onerror = e => done(e && (e.error === 'interrupted' || e.error === 'canceled') ? 'stop' : 'err');
        setTimeout(() => { if (t === this.tok) speechSynthesis.speak(u); else done('stop'); }, 40);
      } catch (e) { done('err'); }
    });
  },
  // natürliche Stimme: Stücke nacheinander berechnen und abspielen (das nächste wird schon berechnet)
  async speakN(text, opt, t) {
    const ctx = this.audio(); if (!ctx) return 'err';
    if (Neural.state !== 'ready') { const ok = await Neural.load(); if (!ok) return 'err'; if (t !== this.tok) return 'stop'; }
    const p = this.params(opt), live = () => t === this.tok;
    const parts = Neural.chunks(text); if (!parts.length) return 'end';
    const jobs = parts.map(([ph]) => Neural.synth(ph, p, { live }));
    jobs.forEach(j => j.catch(() => { }));
    try {
      for (let i = 0; i < parts.length; i++) {
        const pcm = await jobs[i]; if (!live()) return 'stop';
        await this.play(ctx, pcm, p.r, t); if (!live()) return 'stop';
        if (i < parts.length - 1) await new Promise(r => setTimeout(r, parts[i][1] * 1000));
      }
      return live() ? 'end' : 'stop';
    } catch (e) { return live() ? 'err' : 'stop'; }
  },
  play(ctx, pcm, rate, t) {
    return new Promise(done => {
      try {
        const b = ctx.createBuffer(1, pcm.length, VOZ.sr); b.copyToChannel ? b.copyToChannel(pcm, 0) : b.getChannelData(0).set(pcm);
        const s = ctx.createBufferSource(); s.buffer = b; s.playbackRate.value = rate; s.connect(ctx.destination);
        const safety = setTimeout(() => fin(), (pcm.length / VOZ.sr / rate) * 1000 + 1500);
        const fin = () => { clearTimeout(safety); if (this.src === s) this.src = null; done(); };
        s.onended = fin; this.src = s; s.start();
        if (t !== this.tok) { try { s.stop(); } catch (e) { } }
      } catch (e) { done(); }
    });
  },
  // nächsten Satz schon berechnen (nur natürliche Stimme)
  prep(text, opt = {}) {
    if (!this.neural() || Neural.state !== 'ready' || !text) return;
    const p = this.params(opt);
    for (const [ph] of Neural.chunks(String(text)).slice(0, 2)) Neural.synth(ph, p, { pre: true }).catch(() => { });
  },
  cut() { try { if (this.sys()) speechSynthesis.cancel(); } catch (e) { } if (this.src) { try { this.src.stop(); } catch (e) { } this.src = null; } },
  stop() { this.tok++; this.cut(); }
};

// ---------- Popup: Wort / Objekt ----------
const Pop = {
  el: null, sel: null, cur: null,
  init() {
    this.el = $('#pop');
    document.addEventListener('click', e => {
      if (Date.now() - Sel.skip < 600) { e.stopPropagation(); e.preventDefault(); return; } // Klick nach dem Markieren
      const tr = e.target.closest('[data-tr]');
      if (tr && !tr.closest('#pop')) { e.stopPropagation(); this.phrase(tr.dataset.tr, tr.dataset.trde || '', tr.getBoundingClientRect(), tr.dataset.trn || ''); return; }
      const w = e.target.closest('.w');
      if (w && !w.closest('#pop') && !w.closest('button')) { e.stopPropagation(); this.word(w); return; } // Wörter auf Knöpfen: Knopf geht vor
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
    const isName = S && S.name && lw === S.name.toLowerCase(), isPet = S && S.pet && S.pet.name && lw === S.pet.name.toLowerCase() && !PET_LIST.some(p => p.name.toLowerCase() === lw);
    const phrases = phrasesAt(toks, idx);
    const g = gloss && (gloss[lw] || null);
    if (this.sel) this.sel.classList.remove('sel');
    this.sel = span; span.classList.add('sel');
    let h = '<div class="pw"><span class="w0">' + esc(word) + '</span><button class="sb" data-a="say" aria-label="Vorlesen">' + ICON_SAY + '</button><button class="sb x" data-a="x" aria-label="Schließen">✕</button></div>';
    if (isName && r.unknown) h += '<div class="de">Dein Name</div>';
    else if (isPet && r.unknown) h += '<div class="de">Der Name deines Tiers</div>';
    else if (r.unknown) h += '<div class="de">Noch nicht im Wörterbuch.</div><div class="own"><input data-own maxlength="60" placeholder="Eigene Übersetzung …" autocomplete="off"><button class="btn" data-a="own">Speichern</button></div><div class="note">Deine Übersetzung kommt direkt ins Vokabelheft. Automatisch übersetzen kann später der KI-Modus (Block 9).</div>';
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
    // ganzen Satz übersetzen (wenn der Text mehr als ein Wort hat)
    const sent = box ? sentenceRanges(ctx).find(s => s[0] <= idx && idx <= s[1]) : null;
    if (sent && sent[1] - sent[0] >= 2) {
      h += '<button class="lnk" data-a="sent">Ganzen Satz übersetzen ▸</button>';
      if (S && (S.stats.selTip || 0) < 4) { h += '<div class="note tip">Tipp: Über mehrere Wörter ziehen – am Handy lange drücken und ziehen – übersetzt Wendungen und Satzteile.</div>'; S.stats.selTip = (S.stats.selTip || 0) + 1; }
    }
    this.el.innerHTML = h;
    this.cur = { word, r, phrase: phrases[0], ctx, box, sent };
    this.bind();
    const own = this.el.querySelector('[data-own]');
    if (own) own.addEventListener('keydown', e => { if (e.key === 'Enter') this.el.querySelector('[data-a="own"]').click(); });
    this.place(span.getBoundingClientRect());
    if (S && S.settings.tts) Voice.say(word);
  },
  // Mehrere Wörter: Wendung → Satz → Wort für Wort
  range(box, i, j) {
    if (Dlg.typing) Dlg.finishTyping();
    if (this.sel) { this.sel.classList.remove('sel'); this.sel = null; }
    const ctx = box.dataset.ctx, de = box._de || box.dataset.de || '';
    const pos = [], re = new RegExp(WORD_SPLIT.source, 'g'); let m;
    while ((m = re.exec(ctx))) pos.push([m.index, m.index + m[0].length]);
    if (!pos[i] || !pos[j]) return;
    let a = pos[i][0], b = pos[j][1];
    while (a > 0 && /[¿¡]/.test(ctx[a - 1])) a--;
    const sents = sentenceRanges(ctx), k = sents.findIndex(s => s[0] <= i && i <= s[1]), k2 = sents.findIndex(s => s[0] <= j && j <= s[1]);
    const whole = k >= 0 && k2 >= 0 && sents[k][0] === i && sents[k2][1] === j;
    if (whole) while (b < ctx.length && /[.!?…]/.test(ctx[b])) b++;
    const es = ctx.slice(a, b).replace(/\s*\n\s*/g, ' ');
    const toks = tokensOf(ctx).slice(i, j + 1);
    let deS = splitDe(de);
    if (deS.length !== sents.length) { const alt = splitDe(de.replace(/\s*\([^)]*\)/g, '')); if (alt.length === sents.length) deS = alt; } // Hinweise in Klammern zählen nicht
    const deFor = (x, y) => de ? (deS.length === sents.length ? deS.slice(x, y + 1).join(' ') : de.replace(/\n/g, ' ')) : '';
    const ph = PHRASES.find(([p]) => p === toks.join(' '));
    let label, main = '', h = '';
    if (ph) { label = 'Redewendung'; main = ph[1]; }
    else if (whole && de) { label = k === k2 ? 'Satz' : 'Sätze'; main = deFor(k, k2); }
    const spans = [...box.querySelectorAll('.w')].filter(s => +s.dataset.i >= i && +s.dataset.i <= j).sort((x, y) => x.dataset.i - y.dataset.i);
    const gl = spans.map(s => { const r = lookupWord(s.textContent); return [s.textContent, r.unknown ? '?' : shortDe(r.de)]; });
    h += '<div class="pw"><span class="w0 rg">' + esc(es) + '</span><button class="sb" data-a="say" aria-label="Vorlesen">' + ICON_SAY + '</button><button class="sb x" data-a="x" aria-label="Schließen">✕</button></div>';
    if (main) h += '<div class="lem">' + label + '</div><div class="de">' + esc(main) + '</div>';
    else {
      h += '<div class="lem">Wort für Wort</div><div class="wl">' + gl.map(([w, d]) => '<span><b>' + esc(w) + '</b> ' + esc(d) + '</span>').join('') + '</div>';
      for (const [, , p, pde] of phraseRanges(toks)) h += '<div class="ph"><b>' + esc(p) + '</b> = ' + esc(pde) + '</div>';
      const sd = k >= 0 ? deFor(k, k2) : '';
      if (sd) h += '<div class="note">Im Satz: ' + esc(sd) + '</div>';
    }
    h += '<div class="row"><button class="btn" data-a="saver">+ Ins Vokabelheft</button></div>';
    this.el.innerHTML = h;
    const save = es.replace(/^[¿¡]+|[.,;:!?…]+$/g, '');
    this.cur = { rng: { es: save, de: main || gl.map(x => x[1]).join(' · '), pos: ph ? 'Ausdruck' : whole ? 'Satz' : 'Ausdruck', ctx }, word: es };
    this.bind();
    const r1 = spans[0].getBoundingClientRect(), r2 = spans[spans.length - 1].getBoundingClientRect();
    const L = Math.min(r1.left, r2.left), T = Math.min(r1.top, r2.top), R = Math.max(r1.right, r2.right), B = Math.max(r1.bottom, r2.bottom);
    spans.forEach(s => s.classList.add('rs'));
    this.place({ left: L, top: T, width: R - L, height: B - T, bottom: B });
    if (S && S.settings.tts) Voice.say(es);
  },
  // Kurze Wendung ohne Satz (z. B. Angebotsmarke „2 x 1")
  phrase(es, de, rect, note) {
    if (this.sel) { this.sel.classList.remove('sel'); this.sel = null; }
    let h = '<div class="pw"><span class="w0 rg">' + esc(es) + '</span><button class="sb" data-a="say" aria-label="Vorlesen">' + ICON_SAY + '</button><button class="sb x" data-a="x" aria-label="Schließen">✕</button></div>';
    h += '<div class="de">' + esc(de) + '</div>' + (note ? '<div class="note">' + esc(note) + '</div>' : '');
    h += '<div class="row"><button class="btn" data-a="saver">+ Ins Vokabelheft</button></div>';
    this.el.innerHTML = h;
    this.cur = { rng: { es, de, pos: 'Ausdruck', ctx: '' }, word: es };
    this.bind();
    this.place(rect);
    if (S && S.settings.tts) Voice.say(es);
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
      if (a === 'saver') Vocab.add(c.rng.es, c.rng.de, c.rng.pos, c.rng.ctx);
      if (a === 'sent') { this.range(c.box, c.sent[0], c.sent[1]); return; }
      if (a === 'own') { // eigene Übersetzung für ein unbekanntes Wort
        const inp = this.el.querySelector('[data-own]'), v = inp && inp.value.trim();
        if (!v) { inp && inp.focus(); return; }
        const lw = c.word.toLowerCase(); S.myLex = S.myLex || {}; S.myLex[lw] = v;
        Vocab.add(lw, v, 'eigene Übersetzung', c.ctx); b.disabled = true; b.textContent = '✓ Gespeichert'; inp.disabled = true; return;
      }
      if (a.startsWith('save')) { b.disabled = true; b.textContent = '✓ Gespeichert'; }
    });
  },
  num(k) { const c = this.cur; if (!c || !c.acts || !c.acts[k - 1]) return false; Game.act(c.it, c.acts[k - 1]); return true; },
  hide() { this.el.hidden = true; this.cur = null; Sel.clear(); if (this.sel) { this.sel.classList.remove('sel'); this.sel = null; } }
};

// ---------- Satz-Blase (Aktionen, blockiert das Spiel nicht) ----------
const Say = {
  timer: 0,
  show(es, de, note) {
    const el = $('#say');
    setWords($('#sayEs'), es, null, de);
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
    setWords(tx, text, n.g, de);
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
    Pop.init(); Sel.init(); Dlg.init(); Voice.init(); Say.init();
    $('#bVocab').onclick = () => this.vocabPanel();
    $('#bOpts').onclick = () => this.optionsPanel();
    $('#bBag').onclick = () => Shop.bagPanel();
    $('#bMap').onclick = () => MapUI.open();
    $('#task').onclick = e => { if (!e.target.closest('.w')) Shop.bagPanel(); };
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
    setWords(el.querySelector('.qt'), q.es, null, q.de);
    el.title = q.de;
    const due = Srs.dueCount();
    $('#vcount').textContent = due ? String(due) : '';
    $('#bVocab').title = 'Vokabelheft' + (due ? ' · ' + due + ' fällig' : '');
    Money.show(0); Shop.hud();
    if (q.next && q.count && q.count() >= q.total) { S.quest = q.next; Game.questDone('¡Misión cumplida!', q.doneDe || ''); this.updateHud(); }
  },
  refreshControls() { Game.refreshPrompt && Game.refreshPrompt(true); },
  panel(html) { const p = $('#panel'); p.innerHTML = '<div class="sheet" role="dialog">' + html + '</div>'; p.hidden = false; Pop.hide(); Game.stopWalking(); const c = p.querySelector('[data-close]'); if (c) c.onclick = () => this.closePanel(); return p; },
  closePanel() { if (typeof FilmPlayer !== 'undefined') { FilmPlayer.halt(); VideoPlayer.halt(); } $('#panel').hidden = true; $('#panel').innerHTML = ''; Trainer.active = false; if (typeof Reader !== 'undefined') Reader.halt(); },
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
  // ---------- natürliche Stimme: laden, wählen, löschen ----------
  vozHTML() {
    const st = S.settings, N = Neural, mb = VOZ.sizeMB();
    let h = '<div class="set vz"><label>Natürliche Stimme<small>';
    if (N.dl) h += 'Wird geladen …</small><span class="vzbar"><i id="vzBar" style="width:' + (N.pct || 0) + '%"></i></span><small id="vzTxt">' + esc(N.ptxt || '') + '</small></label><button class="btn sec" id="vzStop">Abbrechen</button></div>';
    else if (N.have) {
      const stx = N.state === 'ready' ? 'bereit' : N.state === 'loading' ? 'startet …' : N.state === 'error' ? 'Fehler: ' + N.err : 'im Gerätespeicher';
      h += 'Spanien · weiblich und männlich · ' + esc(stx) + '</small></label><div class="seg" id="oEng"><button data-e="neural" aria-pressed="' + (st.engine === 'neural') + '">Natürlich</button><button data-e="system" aria-pressed="' + (st.engine !== 'neural') + '"' + (Voice.sys() ? '' : ' disabled') + '>Gerät</button></div></div>';
      h += '<div class="row"><button class="btn sec" id="vzTry">▶ Hörprobe</button><button class="btn sec" id="vzDel">Stimme löschen</button></div>';
    } else {
      h += 'Klingt viel weniger nach Roboter und läuft danach ohne Internet. Einmalig ca. ' + mb + ' MB, am besten im WLAN.' + (N.err ? '<br><b>' + esc(N.err) + '</b>' : '') + '</small></label><button class="btn" id="vzGet">Laden</button></div>';
    }
    h += '<p class="hint vzc">Stimme „sharvard" (Piper, Sharvard-Korpus der Universität Edinburgh, CC BY 3.0) · ONNX Runtime (MIT)</p>';
    return h;
  },
  vozBind(p) {
    const box = p.querySelector('#oVz'); if (!box) return;
    const st = S.settings, again = () => { if (box.isConnected) { box.innerHTML = this.vozHTML(); this.vozBind(p); const vr = p.querySelector('#oVoiceRow'); if (vr) vr.hidden = Voice.neural(); } };
    if (Neural.have == null) { Neural.check().then(again); return; }
    const g = box.querySelector('#vzGet');
    if (g) g.onclick = () => {
      Neural.err = ''; Neural.pct = 0; Neural.ptxt = '';
      const job = Neural.download((n, t, fin) => {
        Neural.pct = Math.round(n / t * 100); Neural.ptxt = fin ? 'Gespeichert · Stimme startet …' : (n / 1048576).toFixed(0) + ' von ' + (t / 1048576).toFixed(0) + ' MB';
        const b = document.getElementById('vzBar'), x = document.getElementById('vzTxt'); if (b) b.style.width = Neural.pct + '%'; if (x) x.textContent = Neural.ptxt;
      });
      again();
      job.then(ok => { if (ok) { st.engine = 'neural'; Game.save(); this.toast('Natürliche Stimme ist bereit.'); Voice.say('¡Hola! Ahora hablo con una voz más natural.', { female: true }); } again(); })
        .catch(e => { Neural.err = e && e.name === 'AbortError' ? 'Abgebrochen.' : /quota|space/i.test(String(e && (e.name + e.message))) ? 'Nicht genug Speicherplatz auf dem Gerät.' : 'Laden fehlgeschlagen: ' + (e && e.message || e); again(); });
    };
    const c = box.querySelector('#vzStop'); if (c) c.onclick = () => Neural.cancel();
    box.querySelectorAll('#oEng button').forEach(b => b.onclick = () => { st.engine = b.dataset.e; Game.save(); if (st.engine === 'neural') { if (Neural.state === 'error') Neural.state = 'none'; Neural.load().then(again); } again(); Voice.say('Hola, ¿qué tal? Encantada de conocerte.', { female: true }); });
    const tr = box.querySelector('#vzTry'); if (tr) tr.onclick = () => { if (Neural.state === 'error') Neural.state = 'none'; Voice.speak('Hola, buenos días. Me llamo Marta y trabajo en el café de la Calle Mayor.', { female: true }).then(() => Voice.speak('Y yo soy Ernesto. Encantado de conocerte.', { pitch: 0.8 })).then(again); setTimeout(again, 300); };
    const d = box.querySelector('#vzDel'); if (d) d.onclick = async () => { if (d.dataset.sure !== '1') { d.dataset.sure = '1'; d.textContent = 'Wirklich löschen?'; return; } await Neural.remove(); st.engine = 'system'; Game.save(); this.toast('Natürliche Stimme gelöscht.'); again(); };
  },
  optionsPanel(sub) {
    const st = S.settings, inClaude = Store.inClaude();
    const tog = (id, on, label, small, dis) => '<div class="set"><label for="' + id + '">' + label + (small ? '<small>' + small + '</small>' : '') + '</label><input type="checkbox" class="sw" id="' + id + '"' + (on ? ' checked' : '') + (dis ? ' disabled' : '') + '></div>';
    let h = '<div class="sh"><h2>Optionen</h2><button class="sb" data-close aria-label="Schließen">✕</button></div>';
    h += '<h3>Sprache & Hilfen</h3>';
    h += tog('oTts', st.tts, 'Sprachausgabe', Voice.neural() ? 'Natürliche Offline-Stimme' : Voice.sys() ? 'Spanische Stimme des Geräts' : 'Lade unten die natürliche Stimme');
    h += tog('oAuto', st.auto, 'Sätze automatisch vorlesen', 'Figuren sprechen ihre Sätze laut');
    h += '<div class="set"><span>Sprechtempo</span><div class="seg" id="oRate"><button data-r="0.7" aria-pressed="' + (st.rate < 0.8) + '">langsam</button><button data-r="0.9" aria-pressed="' + (st.rate >= 0.8) + '">normal</button></div></div>';
    h += '<div id="oVz">' + this.vozHTML() + '</div>';
    if (Voice.sys()) {
      const opts = Voice.list.map(v => '<option value="' + esc(v.voiceURI) + '"' + (st.voice === v.voiceURI ? ' selected' : '') + '>' + esc(Voice.label(v)) + '</option>').join('');
      h += '<div class="set" id="oVoiceRow"' + (Voice.neural() ? ' hidden' : '') + '><label for="oVoice">Gerätestimme<small>' + (Voice.list.length ? Voice.list.length + ' spanische Stimmen auf diesem Gerät' : 'Keine spanische Stimme gefunden') + '</small></label><select id="oVoice"><option value="">Automatisch (beste)</option>' + opts + '</select></div>';
    }
    h += tog('oHints', st.deHints, 'Deutsche Hilfe bei Antworten', 'Übersetzung unter jeder Antwortmöglichkeit');
    h += '<h3>Welt</h3>';
    const tod = st.tod || 'auto';
    h += '<div class="set"><label>Tageszeit<small>„Auto" folgt der echten Uhrzeit: abends gehen Laternen und Fenster an.</small></label><div class="seg" id="oTod">' + [['auto', 'Auto'], ['day', 'Tag'], ['dusk', 'Abend'], ['night', 'Nacht']].map(([k, l]) => '<button data-t="' + k + '" aria-pressed="' + (tod === k) + '">' + l + '</button>').join('') + '</div></div>';
    h += tog('oMus', st.music !== false, 'Straßenmusik', 'Andrés spielt Gitarre auf der Plaza – je näher, desto lauter');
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
    bindT('oTts', 'tts'); bindT('oAuto', 'auto'); bindT('oHints', 'deHints'); bindT('oDe', 'deAlways'); bindT('oMus', 'music');
    const vs = p.querySelector('#oVoice');
    if (vs) vs.onchange = () => { st.voice = vs.value || ''; Game.save(); Voice.say('Hola, ¿qué tal? Encantada de conocerte.', { female: true }); };
    this.vozBind(p);
    p.querySelectorAll('#oTod button').forEach(b => b.onclick = () => { st.tod = b.dataset.t; Game.updatePhase(true); Vec.planT = 0; Game.save(); p.querySelectorAll('#oTod button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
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
