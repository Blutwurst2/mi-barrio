'use strict';
// ---------- Aussprache: spanischer Text → Lautschrift (IPA) ----------
// Die Piper-Stimme wurde mit der Lautschrift von espeak-ng („es") trainiert. Diese Regeln bilden sie nach
// (Betonung, Doppellaute, b/d/g weich zwischen Vokalen, n vor b/p/g …), damit kein 18-MB-Zusatzpaket nötig ist.
// Geprüft mit tools/g2p-check.mjs gegen das Original an allen Sätzen des Spiels.
const G2P = {
  // unbetonte Wörter (im Satz ohne Akzent) und Funktionswörter mit Nebenakzent
  UNSTR: new Set('a al con de del e el en la las le les lo los me mi mis nos o os por que se si sin su sus te tu tus u y cual cuales quien quienes'.split(' ')),
  SEC: new Set('para pero como cuando donde porque sobre hasta desde entre nuestro nuestra nuestros nuestras aunque mientras hacia bajo'.split(' ')),
  // Wörter, die espeak anders ausspricht als die Regeln
  EXC: { méxico: 'mˈɛxiko', ser: 'sˈer', pizza: 'pˈitsa', pizzas: 'pˈitsas' },
  NOSEC: new Set(['cruasán', 'cruasanes']),
  VOW: 'aeiouáéíóúü',
  // ---------- Text vorbereiten: Zahlen, Zeichen, Abkürzungen ----------
  num(n) { return typeof numES === 'function' ? numES(n) : String(n); },
  norm(t) {
    t = String(t || '');
    t = t.replace(/[«»“”"„]/g, '').replace(/[‘’]/g, "'").replace(/…|\.\.\./g, '.').replace(/\s*[·•|]\s*/g, ', ').replace(/\s+[–—-]\s+/g, ', ')
      .replace(/\((\d+)\/(\d+)\)/g, (m, a, b) => this.num(+a) + ' de ' + this.num(+b) + ',').replace(/[()[\]]/g, ', ');
    // Geld: 4,50 € · 12 € · 0,80 €
    t = t.replace(/(\d+)(?:,(\d{1,2}))?\s*€/g, (m, e, c) => typeof eurosES === 'function' ? eurosES(+e * 100 + (c ? +c.padEnd(2, '0') : 0)) : m);
    t = t.replace(/€/g, ' euros');
    // Uhrzeit 17:00 / 19:30
    t = t.replace(/\b(\d{1,2}):(\d{2})\b/g, (m, h, mi) => this.num(+h).replace(/uno$/, 'una') + (+mi ? ' ' + this.num(+mi) : +h === 1 ? ' hora' : ' horas'));
    // Niveaus A1 … C2
    t = t.replace(/\b([ABC])([12])\b/g, (m, l, d) => ({ A: 'a', B: 'be', C: 'ce' })[l] + ' ' + this.num(+d));
    const numM = n => this.num(n).replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un');
    t = t.replace(/\s*\/\s*kg\b/g, ' el kilo').replace(/(\d+)\s*kg\b/g, (m, n) => numM(+n) + (n === '1' ? ' kilo' : ' kilos')).replace(/\bkg\b/g, 'kilos');
    t = t.replace(/(\d+)\s*%/g, (m, n) => this.num(+n) + ' por ciento')
      .replace(/(\d+)\s*g\b/g, (m, n) => this.num(+n) + ' gramos').replace(/(\d+)\s*km\b/g, (m, n) => this.num(+n) + ' kilómetros');
    t = t.replace(/(\d+),(\d+)/g, (m, a, b) => this.num(+a) + ' coma ' + this.num(+b)).replace(/(\d+)\.º/g, (m, n) => this.num(+n)).replace(/\d+/g, m => ' ' + this.num(+m) + ' ');
    const AB = { 'sr.': 'señor', 'sra.': 'señora', 'srta.': 'señorita', 'dr.': 'doctor', 'dra.': 'doctora', 'nº': 'número', 'n.º': 'número', 'etc.': 'etcétera', 'avda.': 'avenida', 'c/': 'calle ', 'ud.': 'usted', 'uds.': 'ustedes' };
    t = t.replace(/(^|[\s,;:¿¡])(sr|sra|srta|dr|dra|etc|avda|ud|uds)\.(?=\s|$)/gi, (m, p, w) => p + AB[w.toLowerCase() + '.']).replace(/\bn\.?º/gi, 'número').replace(/\bc\//gi, 'calle ');
    return t.replace(/\s+/g, ' ').replace(/\s+([,.;:?!])/g, '$1').replace(/([,;:])[,;:\s]+/g, '$1 ').replace(/^[\s,;:]+/, '').trim();
  },
  // ---------- ein Wort → Laute mit Silben ----------
  // Rückgabe: Liste von Einheiten {c:'…'} (Konsonant; B/D/G/N = je nach Umgebung) oder {v:'a', st, w:schwach}
  units(w) {
    const u = [], V = this.VOW, n = w.length, isV = ch => ch && V.includes(ch), front = ch => 'eiéí'.includes(ch || '');
    for (let i = 0; i < n; i++) {
      const ch = w[i], nx = w[i + 1];
      if (isV(ch)) { const acc = 'áéíóú'.includes(ch), base = 'aeiouaeiouu'['aeiouáéíóúü'.indexOf(ch)]; u.push({ v: base, acc, weak: (base === 'i' || base === 'u') && !acc && ch !== 'ü', uml: ch === 'ü', i }); continue; }
      switch (ch) {
        case 'c': if (nx === 'h') { u.push({ c: 'tʃ' }); i++; } else u.push({ c: front(nx) ? 'θ' : 'k' }); break;
        case 'q': u.push({ c: 'k' }); if (nx === 'u') i++; break;
        case 'g': if (front(nx)) u.push({ c: 'x' }); else { u.push({ c: 'G' }); if (nx === 'u' && front(w[i + 2])) i++; } break;
        case 'j': u.push({ c: 'x' }); break;
        case 'ñ': u.push({ c: 'ɲ' }); break;
        case 'h': u.push({ h: 1 }); break;
        case 'b': case 'v': u.push({ c: 'B' }); break;
        case 'd': u.push({ c: i === n - 1 ? 'd' : 'D' }); break;
        case 'l': if (nx === 'l') { u.push({ c: 'ʎ' }); i++; } else u.push({ c: 'l' }); break;
        case 'r': { const pv = w[i - 1]; if (nx === 'r') { u.push({ c: 'r' }); i++; } else u.push({ c: i === 0 || 'nls'.includes(pv) ? 'r' : 'ɾ' }); break; }
        case 'y': if (n === 1) u.push({ v: 'i', weak: true }); else if (isV(nx)) u.push({ c: 'ʝ' }); else u.push({ v: 'i', weak: true, y: 1 }); break;
        case 'x': u.push({ c: 'k' }, { c: 's' }); break;
        case 'z': u.push({ c: 'θ' }); break;
        case 'w': if (isV(w[i - 1]) && !isV(nx)) u.push({ c: 'w' }); else u.push({ v: 'u', weak: true }); break;
        case 'n': u.push({ c: 'N' }); break;
        case 'k': u.push({ c: 'k', kl: 1 }); break;
        case 'm': case 'p': case 't': case 'f': case 's': u.push({ c: ch }); break;
        default: if (/[a-zà-ÿ]/.test(ch)) { const m = { à: 'a', è: 'e', ì: 'i', ò: 'o', ù: 'u', ç: 's', â: 'a', ê: 'e', î: 'i', ô: 'o', û: 'u', ä: 'a', ë: 'e', ï: 'i', ö: 'o' }[ch]; if (m) { u.push({ v: m, weak: m === 'i' || m === 'u', i }); } }
      }
    }
    return u;
  },
  // Silbenkerne bilden: schwach+stark → Gleitlaut, stark+schwach → Doppellaut, stark+stark → zwei Silben
  word(w) {
    if (this.EXC[w]) return { ipa: this.EXC[w] };
    const m = w.length >= 9 && w.match(/^(.{4,})mente$/); // Adverb auf -mente: zwei Hauptakzente
    if (m) { const a = this.word(m[1]), b = this.word('mente'); if (a.seq && b.seq) { b.seq.forEach(x => { if (x.p === 'ɛ') x.p = 'e'; }); return { seq: a.seq.concat(b.seq) }; } }
    const u = this.units(w);
    const nuclei = []; let k = 0;
    while (k < u.length) {
      if (!u[k].v) { k++; continue; }
      let j = k; while (j + 1 < u.length && u[j + 1].v) j++;
      const g = u.slice(k, j + 1), pre = u[k - 1], pre2 = u[k - 2];
      // nach l/r am Wortanfang, nach rr/ll und nach Konsonant+l/r bleibt der Gleitlaut ein Vokal (barrio, biblioteca, luego)
      const liq = pre && (pre.c === 'ʎ' || pre.c === 'r' || ((pre.c === 'l' || pre.c === 'ɾ') && (k === 1 || (pre2 && pre2.c))));
      const clus = liq && k > 1;
      let s = 0;
      while (s < g.length) {
        const a = g[s], b = g[s + 1], c = g[s + 2];
        if (a.weak && b && b.y) { nuclei.push({ v: a, off: b, units: [a, b] }); s += 2; } // muy
        else if (a.weak && b && a.v !== b.v) {
          const nu = { on: a.v === 'i' ? 'j' : 'w', ona: a, v: b, units: [a, b] };
          if (s === 0 && liq) { nu.onv = a.v; nu.split = clus && !this.NOSEC.has(w); }
          if (c && c.weak && !b.weak) { nu.off = c; nu.units.push(c); s += 3; } else s += 2;
          nuclei.push(nu);
        } else if (!a.weak && !a.uml && b && b.weak && !(c && !c.weak && !b.y)) {
          nuclei.push({ v: a, off: b, units: [a, b] }); s += 2;
        } else { nuclei.push({ v: a, units: [a] }); s += 1; }
      }
      k = j + 1;
    }
    // Hauptakzent: Akzentzeichen, sonst vorletzte Silbe (Vokal, n, s am Ende) bzw. letzte
    let p = nuclei.findIndex(x => x.units.some(y => y.acc));
    const written = p >= 0;
    if (p < 0) { const last = w[w.length - 1]; p = nuclei.length < 2 ? 0 : 'aeiouns'.includes(last) ? nuclei.length - 2 : nuclei.length - 1; }
    // Nebenakzente auf jeder zweiten Vokalstelle vom Wortanfang (bis zwei vor dem Hauptakzent)
    const slots = []; nuclei.forEach((nu, i) => { if (nu.split) slots.push([i, 'on']); slots.push([i, 'v']); });
    const P = slots.findIndex(([i, t]) => i === p && t === 'v'), sec = new Set();
    for (let q = 0; q <= P - 2; q += 2) sec.add(slots[q][0] + ':' + slots[q][1]);
    // Lautkette bauen
    const pos = new Map(); nuclei.forEach((nu, i) => nu.units.forEach(x => pos.set(x, i)));
    const seq = [], done = new Set();
    for (const x of u) {
      if (x.h) continue;
      if (x.c) { seq.push({ p: x.c, kl: x.kl }); continue; }
      if (done.has(x)) continue;
      const i = pos.get(x), nu = nuclei[i]; nu.units.forEach(y => done.add(y));
      if (nu.on) { if (sec.has(i + ':on')) seq.push({ m: 'ˌ' }); seq.push({ p: nu.onv || nu.on, glide: !nu.onv }); }
      if (i === p) seq.push({ m: 'ˈ' }); else if (sec.has(i + ':v')) seq.push({ m: 'ˌ' });
      seq.push({ p: nu.v.v, prim: i === p, acc: written });
      if (nu.off) seq.push({ p: nu.off.y && nu.v.v === 'u' ? 'j' : nu.v.acc ? nu.off.v : nu.off.v === 'i' ? 'ɪ' : 'ʊ' });
    }
    // betontes e (ohne Akzentzeichen) vor n + Konsonant → ɛ
    for (let i = 0; i < seq.length; i++) {
      const x = seq[i];
      if (x.prim && !x.acc && x.p === 'e') { const a = seq[i + 1], b = seq[i + 2]; if (a && a.p === 'N' && b && b.p && !this.isVowel(b.p)) x.p = 'ɛ'; }
    }
    return { seq };
  },
  isVowel(p) { return 'aeiouɛ'.includes(p); },
  STOPNEXT: ['t', 'D', 'd', 'N', 'n', 'm', 'G', 'ɡ', 'B', 'b', 'k', 'p', 'tʃ', 'ð'],
  // ---------- Satzteil (zwischen Satzzeichen) ----------
  clause(words, punct) {
    const toks = [];
    words.forEach((w, wi) => {
      const r = this.word(w), last = wi === words.length - 1;
      let mode = 'p';
      if (words.length > 1 && (!last || w === 'y')) mode = this.UNSTR.has(w) ? 'u' : this.SEC.has(w) ? 's' : 'p';
      if (r.ipa) { toks.push({ raw: r.ipa }); return; }
      const seq = r.seq.map(x => ({ ...x }));
      // Akzente je nach Wortart anpassen
      for (const x of seq) if (x.m) {
        if (mode === 'u') x.m = '';
        else if (mode === 's') x.m = x.m === 'ˈ' ? 'ˌ' : '';
      }
      // ɛ nur unter Hauptakzent im Satz
      if (mode !== 'p') for (const x of seq) if (x.p === 'ɛ') x.p = 'e';
      toks.push({ seq, w });
    });
    // Laute über Wortgrenzen hinweg anpassen
    const flat = []; toks.forEach((t, ti) => { if (t.raw) flat.push({ raw: t.raw, ti }); else t.seq.forEach(x => flat.push({ ...x, ti })); });
    const ph = i => { for (let j = i; j < flat.length; j++) if (flat[j].p) return flat[j]; return null; };
    let prev = null; // vorheriger Laut
    const NAS = 'mnɲŋN';
    for (let i = 0; i < flat.length; i++) {
      const x = flat[i];
      if (x.raw) { prev = { p: x.raw.slice(-1) }; continue; }
      if (!x.p) continue;
      if (x.p === 'B' || x.p === 'D' || x.p === 'G') {
        const nx = flat[i + 1], same = nx && nx.ti === x.ti, q = same && nx.p;
        // Verschlusslaut: am Satzteilanfang, nach Nasal, vor Konsonant (obtener, magdalena), am Wortende (club), d vor w (dueño)
        const coda = (x.p !== 'D' && !same) || (q && this.STOPNEXT.includes(q)) || (x.p === 'D' && q === 'w' && nx.glide);
        const stop = !prev || NAS.includes(prev.p) || coda;
        x.p = stop ? { B: 'b', D: 'd', G: 'ɡ' }[x.p] : { B: 'β', D: 'ð', G: 'ɣ' }[x.p];
      } else if (x.p === 'N') {
        const nx = ph(i + 1); const q = nx && nx.p;
        x.p = q === 'B' || q === 'b' || q === 'p' ? 'm' : q === 'G' || q === 'ɡ' || q === 'x' || (q === 'k' && nx.kl && toks[x.ti].w === 'un') ? 'ŋ' : 'n';
      }
      else if (x.p === 'd' && flat[i + 1] && flat[i + 1].ti !== x.ti) { const nx = ph(i + 1); if (nx && (this.isVowel(nx.p) || nx.glide)) x.p = 'ð'; } // usted es → ustˈeð
      prev = x;
    }
    // zusammensetzen
    let s = '', ti = -1;
    for (const x of flat) {
      if (x.ti !== ti) { if (s) s += ' '; ti = x.ti; }
      if (x.raw) s += x.raw; else if (x.m) s += x.m; else if (x.p) s += x.p;
    }
    return s + (punct || '');
  },
  // Text → Liste von Sätzen in Lautschrift (wie Piper: jeder Satz einzeln)
  sentences(text) {
    const t = this.norm(text).toLowerCase(), out = [];
    let cur = '';
    const re = /([a-záéíóúüñàèìòùçâêîôûäëïö]+)|([,;:])|([.?!]+)/g; let m, words = [];
    const flush = (p) => { if (words.length) cur += (cur ? ' ' : '') + this.clause(words, p); words = []; };
    while ((m = re.exec(t))) {
      if (m[1]) { if (/[aeiouyáéíóúü]/.test(m[1])) words.push(m[1]); } // „mmm“ u. ä. nicht vorlesen
      else if (m[2]) flush(m[2]);
      else { flush(m[3][0]); if (cur) out.push(cur); cur = ''; }
    }
    flush(''); if (cur) out.push(cur);
    return out;
  }
};
