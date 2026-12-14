'use strict';
// =====================================================================
// Lernen & Geld: Bezahlen mit Münzen, Nachhilfe bei Leo, Vokabeltest
// =====================================================================
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pickOne = a => a[Math.floor(Math.random() * a.length)];
// Tagesnummer nach Ortszeit (wechselt um Mitternacht)
function dayNum(d = new Date()) { return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
// Deutsche Bedeutung kurz fassen: „die Bank (zum Sitzen; auch …)" → „die Bank"
function cleanDe(de) { return String(de || '').replace(/\s*\([^)]*\)/g, '').split(/[;–]/)[0].replace(/\s+/g, ' ').trim(); }

// ---------- Geld ----------
const DENOMS = [1000, 500, 200, 100, 50, 20, 10];
// Art einer Antwort (Nomen mit Artikel / anderes) – falsche Antworten sollen gleich aussehen
const ART_RE = /^(der|die|das|el|la|los|las) /i;
const sameKind = (a, b) => ART_RE.test(a) === ART_RE.test(b);
function moneyHTML(c, attrs = '') {
  if (c >= 500) return '<span class="bill b' + c + '"' + attrs + '><b>' + (c / 100) + '</b> €</span>';
  return '<span class="coin c' + c + '"' + attrs + '>' + (c >= 100 ? '<b>' + (c / 100) + '</b>€' : '<b>' + c + '</b><small>ct</small>') + '</span>';
}
const Money = {
  // Kontostand ändern und kurz anzeigen
  add(delta) {
    S.money = Math.max(0, (S.money || 0) + delta);
    this.show(delta);
    Game.dirty = true;
  },
  show(delta) {
    const el = $('#money');
    if (!el || !S) return;
    el.textContent = fmtEUR(S.money);
    if (!delta) return;
    const fx = document.createElement('span');
    fx.className = 'mfx ' + (delta > 0 ? 'up' : 'down'); fx.textContent = (delta > 0 ? '+' : '−') + fmtEUR(Math.abs(delta));
    el.appendChild(fx); setTimeout(() => fx.remove(), 1600);
    el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
  }
};

// ---------- Bezahlen im Café und an der Supermarktkasse (läuft im Dialog) ----------
const Pay = {
  active: false, box: null,
  price() { return S.tmp.price != null ? S.tmp.price : menuItem(S.tmp.order).c; },
  sum() { return (S.tmp.tray || []).reduce((a, b) => a + b, 0); },
  render(box) {
    this.active = true; this.box = box; S.tmp.tray = S.tmp.tray || [];
    box.hidden = false;
    $('#dnext').hidden = true;
    $('#dhint').textContent = UI.touch ? 'Tippe auf Münzen und Scheine.' : 'Münzen: Tasten 1–7 · Bezahlen: Enter';
    this.draw();
  },
  draw() {
    const tray = S.tmp.tray, sum = this.sum(), left = S.money - sum;
    let h = '<div class="pay"><div class="tray">' + (tray.length ? tray.map((c, i) => '<button class="mb" data-rm="' + i + '" aria-label="' + fmtEUR(c) + ' zurücknehmen">' + moneyHTML(c) + '</button>').join('') : '<span class="hint">Leg Münzen oder Scheine auf die Theke.</span>') + '</div>';
    h += '<div class="psum">Auf der Theke: <b>' + fmtEUR(sum) + '</b><span class="hint"> · im Geldbeutel: ' + fmtEUR(left) + '</span></div>';
    h += '<div class="purse">' + DENOMS.map((c, i) => '<button class="mb" data-add="' + c + '"' + (c > left ? ' disabled' : '') + ' aria-label="' + fmtEUR(c) + '">' + moneyHTML(c) + (UI.touch ? '' : '<kbd>' + (i + 1) + '</kbd>') + '</button>').join('') + '</div>';
    const hint = d => S.settings.deHints ? '<small>' + d + '</small>' : '';
    h += '<div class="prow"><button class="btn" data-p="pay"' + (sum ? '' : ' disabled') + '>Pagar ✓' + hint('bezahlen') + '</button><button class="btn sec" data-p="back"' + (sum ? '' : ' disabled') + '>Recoger' + hint('zurücknehmen') + '</button><button class="btn sec" data-p="card" style="margin-left:auto">Con tarjeta' + hint('mit Karte') + '</button></div></div>';
    this.box.innerHTML = h;
    this.box.querySelectorAll('[data-add]').forEach(b => b.onclick = () => this.add(+b.dataset.add));
    this.box.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { tray.splice(+b.dataset.rm, 1); this.draw(); });
    this.box.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const a = b.dataset.p; if (a === 'pay') this.submit(); else if (a === 'back') { S.tmp.tray = []; this.draw(); } else this.card(); });
  },
  add(c) {
    if (c > S.money - this.sum()) { UI.toast('So viel Geld hast du nicht.'); return; }
    S.tmp.tray.push(c); S.tmp.tray.sort((a, b) => b - a); this.draw();
  },
  num(k) { if (!this.active) return false; const c = DENOMS[k - 1]; if (c) this.add(c); return true; },
  enter() { if (!this.active) return false; if (this.sum()) this.submit(); return true; },
  submit() {
    const given = this.sum(), price = this.price();
    if (!given) return;
    this.active = false;
    const v = S.tmp.v = Object.assign(S.tmp.v || {}, { given: eurosES(given), givenDe: fmtEUR(given) });
    const here = S.tmp.usted ? 'Aquí tiene.' : 'Aquí tienes.';
    if (given < price) {
      v.missing = eurosES(price - given); v.missingDe = fmtEUR(price - given);
      Dlg.said(here); Dlg.go('payShort'); return;
    }
    Money.add(-price); S.tmp.tray = []; S.tmp.given = given;
    S.stats.pay = (S.stats.pay || 0) + 1;
    if (given === price) { S.stats.payExact = (S.stats.payExact || 0) + 1; Dlg.said(here); Dlg.go('payExact'); return; }
    v.change = eurosES(given - price); v.changeDe = fmtEUR(given - price);
    Dlg.said(here); Dlg.go('payChange');
  },
  card() {
    this.active = false; S.tmp.tray = []; S.tmp.card = true;
    Money.add(-this.price());
    Dlg.said('¿Puedo pagar con tarjeta?'); Dlg.go('card');
  }
};

// ---------- Nachhilfe bei Leo ----------
const JOB_MAX = 3; // Stunden pro Tag
const Lesson = {
  qs: [], i: 0, ok: 0, last: null,
  job() {
    const j = S.job = S.job || { day: 0, n: 0, total: 0, earned: 0, seen: {} };
    if (j.day !== dayNum()) { j.day = dayNum(); j.n = 0; }
    j.seen = j.seen || {};
    return j;
  },
  left() { return JOB_MAX - this.job().n; },
  // am seltensten gefragte zuerst (mit etwas Zufall)
  least(items, key, n) {
    const seen = this.job().seen;
    return shuffle(items).sort((a, b) => (seen[key(a)] || 0) - (seen[key(b)] || 0)).slice(0, n);
  },
  wordQ(es, de, grp) {
    const same = shuffle(TUTOR_WORDS.filter(w => w[2] === grp && w[1] !== de)).map(w => w[1]);
    const other = shuffle(TUTOR_WORDS.filter(w => w[2] !== grp && w[1] !== de)).map(w => w[1]).sort((a, b) => sameKind(b, de) - sameKind(a, de));
    const wrong = [...new Set(same.concat(other))].slice(0, 3);
    const opts = shuffle([de].concat(wrong));
    return { t: 'w', es, de, opts, ans: opts.indexOf(de) };
  },
  sentQ(s) {
    const opts = shuffle([s[1], s[2], s[3]]);
    return { t: 's', de: s[0], es: s[1], opts, ans: opts.indexOf(s[1]), id: TUTOR_SENTS.indexOf(s) };
  },
  start() {
    const seen = this.job().seen;
    const words = this.least(TUTOR_WORDS, w => 'w:' + w[0], 3).map(w => this.wordQ(w[0], w[1], w[2]));
    // bis zu zwei Wörter aus dem eigenen Vokabelheft einmischen
    const own = shuffle((S.vocab || []).filter(v => { const d = cleanDe(v.de); return d && d.length <= 28 && v.es.length <= 28 && !TUTOR_WORDS.some(w => w[0] === v.k); })).slice(0, 2);
    own.forEach((v, i) => { words[i] = this.wordQ(v.es, cleanDe(v.de), ''); words[i].own = true; });
    const sents = this.least(TUTOR_SENTS, s => 's:' + s[1], 3).map(s => this.sentQ(s));
    this.qs = [words[0], sents[0], words[1], sents[1], words[2], sents[2]];
    this.qs.forEach(q => { const k = q.t === 'w' ? 'w:' + q.es : 's:' + q.es; seen[k] = (seen[k] || 0) + 1; });
    this.i = 0; this.ok = 0; this.last = null;
  },
  cur() { return this.qs[this.i] || { t: 'w', es: '', de: '', opts: [] }; },
  qEs() {
    const q = this.cur(), n = '(' + (this.i + 1) + '/6) ';
    return q.t === 'w' ? n + '¿Cómo se dice «' + q.es + '» en alemán?' : n + 'Mira mi cuaderno. ¿Cómo se dice esto en español?';
  },
  qDe() { const q = this.cur(); return q.t === 'w' ? 'Wie sagt man „' + q.es + '" auf Deutsch?' : '„' + q.de + '"'; },
  opts() { return this.cur().opts.map((t, i) => ({ t, d: '', go: 'fb', fx: () => this.answer(i) })); },
  answer(i) {
    const q = this.cur(), right = i === q.ans;
    if (right) this.ok++;
    this.last = { q, right, ok: pickOne(TUTOR_OK), no: pickOne(TUTOR_NO) };
  },
  fbEs() {
    const L = this.last; if (!L) return '';
    if (L.q.t === 'w') return L.right ? L.ok : L.no;
    return L.right ? L.ok + ' «' + L.q.es + '»' : L.no + ' Es así: «' + L.q.es + '»';
  },
  fbDe() {
    const L = this.last; if (!L) return '';
    const pre = (L.right ? '✓ ' + TUTOR_DE_OK[L.ok] : '✗ ' + TUTOR_DE_NO[L.no]) + ' · ';
    return pre + (L.q.t === 'w' ? '„' + L.q.es + '" = ' + L.q.de : '„' + L.q.de + '" = ' + L.q.es);
  },
  done() { this.i++; return this.i >= this.qs.length; },
  pay() { return this.ok * 100 + (this.ok === 6 ? 200 : 0); },
  finish() {
    const j = this.job(), p = this.pay();
    j.n++; j.total++; j.earned = (j.earned || 0) + p;
    if (p) Money.add(p);
    Game.save(); UI.updateHud();
  },
  finEs() {
    const ok = this.ok, p = this.pay();
    if (ok === 6) return '¡Seis de seis! ¡Eres un[|a] profe genial! Mi abuela te paga ' + eurosES(p) + ', con premio. ¡Gracias, {name}!';
    if (!ok) return 'Uy, hoy no ha ido bien. ¡Pero mañana lo hacemos mejor! Gracias, {name}.';
    return '¡Terminamos! Has acertado ' + numES(ok) + ' de seis. Mi abuela te paga ' + eurosES(p) + '. ¡Gracias, {name}!';
  },
  finDe() {
    const ok = this.ok, p = this.pay();
    if (ok === 6) return 'Sechs von sechs! Du bist ein[|e] super Lehrer[|in]! Meine Oma zahlt dir ' + fmtEUR(p) + ', mit Bonus. Danke, {name}!';
    if (!ok) return 'Oh, heute lief es nicht gut. Aber morgen machen wir es besser! Danke, {name}.';
    return 'Fertig! Du hast ' + ok + ' von sechs richtig. Meine Oma zahlt dir ' + fmtEUR(p) + '. Danke, {name}!';
  }
};

// ---------- Vokabeltest mit Wiederholung in Abständen ----------
// Stufe 0 = neu, 1–5 = gelernt; richtig → nächste Stufe, falsch → Stufe 1 (morgen wieder)
const SRS_DAYS = [0, 1, 3, 7, 14, 30];
const SRS_ROUND = 10;
const Srs = {
  due(v) { return (v.due || 0) <= dayNum(); },
  dueList() { return S.vocab.filter(v => this.due(v)); },
  dueCount() { return S ? S.vocab.reduce((n, v) => n + (this.due(v) ? 1 : 0), 0) : 0; },
  tomorrow() { const t = dayNum() + 1; return S.vocab.filter(v => (v.due || 0) === t).length; },
  nextDay() { const f = S.vocab.map(v => v.due || 0).filter(d => d > dayNum()); return f.length ? Math.min(...f) : null; },
  grade(v, right) {
    v.n = (v.n || 0) + 1;
    if (right) { v.ok = (v.ok || 0) + 1; v.box = Math.min(5, (v.box || 0) + 1); }
    else { v.bad = (v.bad || 0) + 1; v.box = 1; }
    v.due = dayNum() + SRS_DAYS[v.box];
  },
  // Antwortmöglichkeiten: aus dem Heft, sonst aus dem Grundwortschatz
  pool() {
    const p = S.vocab.map(v => [v.es, cleanDe(v.de)]).concat(TUTOR_WORDS.map(w => [w[0], w[1]]), Object.values(PROP_TYPES).map(t => [t.es, t.de]), Object.values(PRODUCTS).map(t => [t.es, cleanDe(t.de)]));
    const seen = new Set(), out = [];
    for (const [es, de] of p) { if (typeof es !== 'string' || typeof de !== 'string') continue; const k = es.toLowerCase(); if (!de || seen.has(k)) continue; seen.add(k); out.push([es, de]); }
    return out;
  },
  choices(v, dir) { // dir 'de': deutsche Antworten · 'es': spanische Antworten
    const right = dir === 'de' ? cleanDe(v.de) : v.es;
    const pick = x => dir === 'de' ? x[1] : x[0];
    const pool = shuffle(this.pool().filter(([es, de]) => es.toLowerCase() !== v.k && de !== cleanDe(v.de))).sort((a, b) => sameKind(pick(b), right) - sameKind(pick(a), right));
    const wrong = [];
    for (const [es, de] of pool) { const x = dir === 'de' ? de : es; if (x !== right && !wrong.includes(x)) wrong.push(x); if (wrong.length === 3) break; }
    const opts = shuffle([right].concat(wrong));
    return { opts, ans: opts.indexOf(right) };
  }
};
// Eingabe vergleichen: Akzente und Artikel nachsichtig, sonst genau
function normES(s) { return String(s).toLowerCase().replace(/[¿?¡!.,;:"«»„“'()]/g, ' ').replace(/\s+/g, ' ').trim(); }
function stripAcc(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, ''); }
function checkTyped(input, target) {
  const a = normES(input), t = normES(target);
  if (!a) return { ok: false };
  if (a === t) return { ok: true };
  if (stripAcc(a) === stripAcc(t)) return { ok: true, note: 'Achte auf die Akzente: „' + target + '"' };
  const art = /^(el|la|los|las|un|una|unos|unas) /;
  if (art.test(t) && stripAcc(a) === stripAcc(t.replace(art, ''))) return { ok: true, note: 'Mit Artikel: „' + target + '"' };
  return { ok: false };
}

const Trainer = {
  active: false, list: [], i: 0, first: {}, cur: null, answered: false, res: null,
  start(ahead) {
    let items = Srs.dueList();
    if (!items.length && ahead) items = S.vocab.slice().sort((a, b) => (a.due || 0) - (b.due || 0)); // freiwillig vorziehen
    items = items.sort((a, b) => (a.box || 0) - (b.box || 0) || (a.due || 0) - (b.due || 0)).slice(0, SRS_ROUND);
    if (!items.length) return;
    this.list = items.map(v => ({ v, mode: this.modeFor(v) }));
    this.i = 0; this.first = {}; this.right = 0; this.active = true;
    this.ask();
  },
  modeFor(v, again) {
    if (again) return 'es';
    const b = v.box || 0, canHear = S.settings.tts && Voice.ok() && Voice.list.length;
    return b <= 1 ? 'es' : b === 2 ? 'de' : b === 3 ? (canHear ? 'hear' : 'de') : 'type';
  },
  total() { return Object.keys(this.first).length + this.list.slice(this.i).filter(x => !(x.v.k in this.first)).length; },
  ask() {
    const it = this.list[this.i]; this.cur = it; this.answered = false; this.res = null;
    const v = it.v, m = it.mode, done = Object.keys(this.first).length;
    let h = '<div class="sh"><h2>Üben</h2><span class="tag">' + Math.min(done + 1, this.total()) + ' / ' + this.total() + '</span><button class="sb" data-close aria-label="Schließen">✕</button></div>';
    h += '<div class="bar"><i style="width:' + Math.round(done / this.total() * 100) + '%"></i></div>';
    h += '<div class="card">';
    if (m === 'es') { h += '<div class="lbl">Was bedeutet …?</div><div class="big">' + esc(v.es) + '</div>'; }
    else if (m === 'de') { h += '<div class="lbl">Wie heißt das auf Spanisch?</div><div class="big de">' + esc(cleanDe(v.de)) + '</div>'; }
    else if (m === 'hear') { h += '<div class="lbl">Hör zu: Was bedeutet das Wort?</div><button class="btn hear" data-t="say">▶ Nochmal hören</button>'; }
    else { h += '<div class="lbl">Schreib es auf Spanisch:</div><div class="big de">' + esc(cleanDe(v.de)) + '</div>'; }
    h += '</div>';
    if (m === 'type') {
      h += '<div class="typ"><input type="text" id="tIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="en español …"><button class="btn" data-t="check">Prüfen</button></div>';
      h += '<div class="acc">' + ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü'].map(c => '<button class="sb" data-c="' + c + '">' + c + '</button>').join('') + '<button class="btn sec" data-t="skip" style="margin-left:auto">Weiß ich nicht</button></div>';
    } else {
      const c = Srs.choices(v, m === 'de' ? 'es' : 'de'); it.c = c;
      h += '<div class="topts">' + c.opts.map((o, k) => '<button class="opt" data-k="' + k + '"><span class="n">' + (k + 1) + '</span><span>' + esc(o) + '</span></button>').join('') + '</div>';
    }
    h += '<div class="tfb" id="tFb" hidden></div>';
    const p = UI.panel(h);
    p.querySelector('.sheet').classList.add('trainer');
    p.querySelector('[data-close]').onclick = () => this.close();
    p.querySelectorAll('[data-k]').forEach(b => b.onclick = () => this.pick(+b.dataset.k));
    const say = p.querySelector('[data-t="say"]'); if (say) say.onclick = () => Voice.say(v.es);
    const inp = p.querySelector('#tIn');
    if (inp) {
      setTimeout(() => inp.focus(), 60);
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); this.answered ? this.next() : this.check(); } if (e.key === 'Escape') this.close(); });
      p.querySelector('[data-t="check"]').onclick = () => this.check();
      p.querySelector('[data-t="skip"]').onclick = () => this.result(false, '');
      p.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const s = inp.selectionStart ?? inp.value.length; inp.value = inp.value.slice(0, s) + b.dataset.c + inp.value.slice(inp.selectionEnd ?? s); inp.focus(); inp.setSelectionRange(s + 1, s + 1); });
    }
    if (m === 'hear') setTimeout(() => Voice.say(v.es), 250);
  },
  pick(k) {
    if (this.answered) return;
    const it = this.cur, ok = k === it.c.ans;
    const btns = $('#panel').querySelectorAll('[data-k]');
    btns.forEach((b, j) => { b.disabled = true; if (j === it.c.ans) b.classList.add('right'); else if (j === k) b.classList.add('wrong'); });
    this.result(ok, '');
  },
  check() {
    if (this.answered) return;
    const inp = $('#tIn'), r = checkTyped(inp.value, this.cur.v.es);
    if (!inp.value.trim()) { inp.focus(); return; }
    inp.disabled = true; inp.classList.add(r.ok ? 'right' : 'wrong');
    this.result(r.ok, r.note || '');
  },
  result(ok, note) {
    this.answered = true;
    const it = this.cur, v = it.v;
    if (!(v.k in this.first)) { this.first[v.k] = ok; Srs.grade(v, ok); if (ok) this.right++; }
    if (!ok) this.list.push({ v, mode: this.modeFor(v, true) }); // in dieser Runde nochmal
    const fb = $('#tFb');
    let h = '<div class="res ' + (ok ? 'ok' : 'no') + '">' + (ok ? '✓ Richtig!' : '✗ Leider falsch') + '</div>';
    h += '<div class="sol"><b>' + esc(v.es) + '</b> = ' + esc(cleanDe(v.de)) + '<button class="sb" data-t="say2" aria-label="Vorlesen">' + ICON_SAY + '</button></div>';
    if (note) h += '<div class="hint">' + esc(note) + '</div>';
    if (v.ex) h += '<div class="vx">„' + esc(v.ex) + '"</div>';
    if (!ok) h += '<div class="hint">Kommt in dieser Runde noch einmal.</div>';
    h += '<div class="row"><button class="btn" data-t="next" style="margin-left:auto">Weiter ▸</button></div>';
    fb.innerHTML = h; fb.hidden = false;
    fb.querySelector('[data-t="say2"]').onclick = () => Voice.say(v.es);
    fb.querySelector('[data-t="next"]').onclick = () => this.next();
    const sk = $('#panel').querySelector('[data-t="skip"]'); if (sk) sk.disabled = true;
    const ck = $('#panel').querySelector('[data-t="check"]'); if (ck) ck.disabled = true;
    if (S.settings.tts) Voice.say(v.es);
    Game.save();
  },
  next() {
    if (!this.answered) return;
    this.i++;
    if (this.i >= this.list.length) { this.finish(); return; }
    this.ask();
  },
  finish() {
    this.active = false;
    const n = Object.keys(this.first).length, sr = S.srs, t = dayNum();
    sr.sessions = (sr.sessions || 0) + 1; sr.answers = (sr.answers || 0) + n;
    if (sr.last !== t) { sr.streak = sr.last === t - 1 ? (sr.streak || 0) + 1 : 1; sr.last = t; }
    Game.save(); UI.updateHud();
    const tm = Srs.tomorrow();
    let h = '<div class="sh"><h2>¡Muy bien!</h2><button class="sb" data-close aria-label="Schließen">✕</button></div>';
    h += '<div class="card"><div class="big">' + this.right + ' / ' + n + '</div><div class="lbl">beim ersten Versuch richtig</div></div>';
    h += '<p>Lernserie: <b>' + sr.streak + (sr.streak === 1 ? ' Tag' : ' Tage') + '</b> in Folge.</p>';
    h += '<p class="hint">' + (Srs.dueCount() ? 'Noch ' + Srs.dueCount() + ' Wörter fällig.' : tm ? 'Morgen sind ' + tm + (tm === 1 ? ' Wort' : ' Wörter') + ' fällig.' : 'Alles wiederholt. Neue Wörter speicherst du mit „+".') + '</p>';
    h += '<div class="row"><button class="btn sec" data-t="book">Zum Vokabelheft</button>' + (Srs.dueCount() ? '<button class="btn" data-t="more">Weiter üben</button>' : '<button class="btn" data-t="play">Weiterspielen</button>') + '</div>';
    const p = UI.panel(h);
    p.querySelector('.sheet').classList.add('trainer');
    p.querySelector('[data-t="book"]').onclick = () => UI.vocabPanel();
    const more = p.querySelector('[data-t="more"]'); if (more) more.onclick = () => this.start();
    const play = p.querySelector('[data-t="play"]'); if (play) play.onclick = () => UI.closePanel();
  },
  close() { this.active = false; UI.closePanel(); UI.updateHud(); },
  num(k) {
    if (!this.active || this.answered) return false;
    if ($('#panel').querySelector('[data-k="' + (k - 1) + '"]')) this.pick(k - 1);
    return true;
  },
  enter() { if (!this.active) return false; if (this.answered) this.next(); return true; }
};
