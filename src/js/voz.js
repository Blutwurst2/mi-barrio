'use strict';
// =====================================================================
// Natürliche Offline-Stimme: Piper-Stimme „sharvard" (Spanien, weiblich + männlich)
// läuft mit ONNX Runtime (WebAssembly) in einem Hintergrund-Worker. Einmal laden, dann im Gerätespeicher.
// =====================================================================
const ORT_SRC = /*ORT*/null; // tools/build.mjs setzt { js, glue } aus src/vendor/ ein
const VOZ = {
  // Artefakt: Stimme als eigene Dateien (Gewichte halbiert auf fp16, siehe tools/voice-pack.py)
  pack: { graph: 677700, weights: 19003456, bytes: 38684612, parts: [['voz/sharvard-1.wasm', 19342332], ['voz/sharvard-2.wasm', 19342332]], ort: ['voz/ort.wasm', 11210254] },
  // GitHub Pages: Original von Hugging Face, Laufzeit von jsDelivr
  hf: { model: [['https://huggingface.co/rhasspy/piper-voices/resolve/v1.0.0/es/es_ES/sharvard/medium/es_ES-sharvard-medium.onnx', 'https://huggingface.co/rhasspy/piper-voices/resolve/main/es/es_ES/sharvard/medium/es_ES-sharvard-medium.onnx'], 76700000], ort: ['https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/ort-wasm-simd-threaded.wasm', 11210254] },
  sr: 22050,
  // Lautzeichen → Nummer (Position im Text), aus es_ES-sharvard-medium.onnx.json
  IDS: "_^$ !'(),-.:;?abcdefhijklmnopqrstuvwxyzæçðøħŋœǀǁǂǃɐɑɒɓɔɕɖɗɘəɚɛɜɞɟɠɡɢɣɤɥɦɧɨɪɫɬɭɮɯɰɱɲɳɴɵɶɸɹɺɻɽɾʀʁʂʃʄʈʉʊʋʌʍʎʏʐʑʒʔʕʘʙʛʜʝʟʡʢʲˈˌːˑ˞βθχᵻⱱ0123456789̧̪̯̩̃ʰˤε↓#\"↑̺̻",
  mode() { return typeof PWA_BUILD !== 'undefined' && PWA_BUILD ? 'hf' : 'pack'; },
  sizeMB() { const m = this.mode() === 'hf' ? this.hf.model[1] + this.hf.ort[1] : this.pack.parts.reduce((a, p) => a + p[1], 0) + this.pack.ort[1]; return Math.round(m / 1048576); }
};
// Code für den Hintergrund-Worker (als Text, wird zu einer blob:-Adresse)
const VOZ_WORKER = `
let ort = null, sess = null;
const T16 = (() => { const t = new Float32Array(65536); for (let h = 0; h < 65536; h++) { const s = h & 0x8000 ? -1 : 1, e = (h >> 10) & 31, f = h & 1023; t[h] = e === 0 ? s * f * 5.960464477539063e-8 : e === 31 ? (f ? NaN : s * Infinity) : s * Math.pow(2, e - 15) * (1 + f / 1024); } return t; })();
const blobUrl = (data, type) => URL.createObjectURL(new Blob([data], { type }));
self.onmessage = async (ev) => {
  const d = ev.data;
  try {
    if (d.t === 'init') {
      ort = await import(blobUrl(d.js, 'text/javascript'));
      ort.env.wasm.numThreads = 1; ort.env.wasm.proxy = false;
      ort.env.wasm.wasmPaths = { mjs: blobUrl(d.glue, 'text/javascript'), wasm: blobUrl(d.wasm, 'application/wasm') };
      const o = { executionProviders: ['wasm'], graphOptimizationLevel: 'all' };
      if (d.kind === 'pack') {
        const g = new Uint8Array(d.model, 0, d.graph), h = new Uint16Array(d.model, d.graph, d.weights), f = new Float32Array(d.weights);
        for (let i = 0; i < h.length; i++) f[i] = T16[h[i]];
        o.externalData = [{ path: 'w', data: new Uint8Array(f.buffer) }];
        sess = await ort.InferenceSession.create(g, o);
      } else sess = await ort.InferenceSession.create(new Uint8Array(d.model), o);
      postMessage({ t: 'ready' });
    } else if (d.t === 'syn') {
      const n = d.ids.length, I = (a) => BigInt64Array.from(a, BigInt);
      const feed = { input: new ort.Tensor('int64', I(d.ids), [1, n]), input_lengths: new ort.Tensor('int64', I([n]), [1]), scales: new ort.Tensor('float32', Float32Array.from([d.ns, d.ls, d.nw]), [3]) };
      if (sess.inputNames.includes('sid')) feed.sid = new ort.Tensor('int64', I([d.sid]), [1]);
      const out = await sess.run(feed), pcm = out[sess.outputNames[0]].data.slice();
      postMessage({ t: 'pcm', id: d.id, pcm }, [pcm.buffer]);
    }
  } catch (e) { postMessage({ t: 'err', id: d.id, m: String(e && e.message || e) }); }
};`;
const Neural = {
  state: 'none', // none | loading | ready | error
  have: null,     // Stimme im Gerätespeicher?
  err: '', w: null, q: [], busy: null, seq: 0, cache: new Map(), dl: null, loading: null,
  // ---------- Speicher ----------
  async db(fn, rw) { await TextDB.init(); if (TextDB.mode !== 'idb') throw new Error('Kein Gerätespeicher (IndexedDB) verfügbar.'); return TextDB.tx(fn, rw, 'voice'); },
  async check() {
    try { const k = await this.db(st => st.getAllKeys()); this.have = k.includes('model') && k.includes('ort'); } catch (e) { this.have = false; }
    return this.have;
  },
  // ---------- Laden aus dem Netz (einmalig) ----------
  async fetchBlob(url, signal, onp) {
    const r = await fetch(url, { signal, cache: 'no-store' });
    if (!r.ok) throw new Error('HTTP ' + r.status + ' bei ' + url.split('/').pop());
    if (!r.body || !r.body.getReader) { const b = await r.blob(); onp(b.size); return b; }
    const rd = r.body.getReader(), parts = []; let got = 0;
    for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; onp(got); }
    return new Blob(parts);
  },
  // .wasm-Behälter: Kopf überspringen, Nutzdaten (Custom Section „mibarrio.voz") zurückgeben
  async unwrap(b) {
    const u = new Uint8Array(await b.slice(0, 64).arrayBuffer());
    if (u[0] !== 0 || u[1] !== 0x61 || u[2] !== 0x73 || u[3] !== 0x6d) throw new Error('Stimmdatei beschädigt');
    let p = 9, n = 0, s = 0, x; do { x = u[p++]; n |= (x & 127) << s; s += 7; } while (x & 128);
    const nl = u[p++]; p += nl; return b.slice(p);
  },
  async download(onp) {
    if (this.dl) return this.dl.p;
    const ac = typeof AbortController !== 'undefined' ? new AbortController() : null, sig = ac && ac.signal;
    const run = async () => {
      try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { }); } catch (e) { }
      const hf = VOZ.mode() === 'hf', list = hf ? [VOZ.hf.ort, VOZ.hf.model] : [VOZ.pack.ort, ...VOZ.pack.parts];
      const total = list.reduce((a, f) => a + f[1], 0); let base = 0; const got = [];
      for (const [src, size] of list) {
        let b = null, last = null;
        for (const url of [].concat(src)) { try { b = await this.fetchBlob(url, sig, n => onp && onp(Math.min(total, base + n), total)); break; } catch (e) { if (e && e.name === 'AbortError') throw e; last = e; } } // Ersatzadresse versuchen
        if (!b) throw last;
        if (b.size < size * 0.9) throw new Error('Datei unvollständig: ' + [].concat(src)[0].split('/').pop());
        got.push(b); base += b.size;
      }
      const ort = got[0];
      let model;
      if (hf) { model = { id: 'model', kind: 'onnx', data: got[1] }; }
      else { const parts = []; for (const b of got.slice(1)) parts.push(await this.unwrap(b)); const data = new Blob(parts); if (data.size !== VOZ.pack.bytes) throw new Error('Stimmdatei hat die falsche Größe'); model = { id: 'model', kind: 'pack', graph: VOZ.pack.graph, weights: VOZ.pack.weights, data }; }
      if (onp) onp(total, total, true); // fertig geladen, jetzt speichern und starten
      await this.db(st => st.put({ id: 'ort', data: ort }), true);
      await this.db(st => st.put(model), true);
      this.have = true; this.state = 'none';
      return this.load();
    };
    this.dl = { ac, p: run().finally(() => { this.dl = null; }) };
    return this.dl.p;
  },
  cancel() { if (this.dl && this.dl.ac) this.dl.ac.abort(); },
  async remove() {
    this.halt(); try { await this.db(st => st.delete('model'), true); await this.db(st => st.delete('ort'), true); } catch (e) { }
    this.have = false; this.state = 'none'; this.cache.clear();
  },
  halt() { if (this.w) try { this.w.terminate(); } catch (e) { } this.w = null; this.q.forEach(j => j.no(new Error('stop'))); this.q = []; if (this.busy) this.busy.no(new Error('stop')); this.busy = null; this.loading = null; },
  // ---------- Worker starten ----------
  load() {
    if (this.state === 'ready') return Promise.resolve(true);
    if (this.loading) return this.loading;
    this.state = 'loading';
    this.loading = (async () => {
      try {
        if (!ORT_SRC) throw new Error('Laufzeit fehlt in diesem Build');
        const [o, m] = [await this.db(st => st.get('ort')), await this.db(st => st.get('model'))];
        if (!o || !m) { this.have = false; throw new Error('Stimme nicht im Gerätespeicher'); }
        const wasm = await o.data.arrayBuffer(), model = await m.data.arrayBuffer();
        const w = new Worker(URL.createObjectURL(new Blob([VOZ_WORKER], { type: 'text/javascript' })), { type: 'module' });
        await new Promise((ok, no) => {
          const to = setTimeout(() => no(new Error('Zeitüberschreitung beim Start')), 90000);
          w.onmessage = e => { clearTimeout(to); if (e.data.t === 'ready') ok(); else no(new Error(e.data.m || 'Start fehlgeschlagen')); };
          w.onerror = e => { clearTimeout(to); no(new Error(e.message || 'Worker-Fehler')); };
          w.postMessage({ t: 'init', js: ORT_SRC.js, glue: ORT_SRC.glue, wasm, kind: m.kind, model, graph: m.graph, weights: m.weights }, [wasm, model]);
        });
        w.onmessage = e => this.onMsg(e.data); w.onerror = () => { this.fail('Worker-Fehler'); };
        this.w = w; this.state = 'ready'; this.err = ''; this.pump();
        return true;
      } catch (e) { this.fail(e.message); return false; } finally { this.loading = null; }
    })();
    return this.loading;
  },
  fail(m) { this.err = m || 'Fehler'; this.state = 'error'; this.halt(); },
  // ---------- Warteschlange: ein Satz nach dem anderen ----------
  ids(ph) { const I = VOZ.IDS, out = [1, 0]; for (const c of ph) { const k = I.indexOf(c); if (k >= 0) out.push(k, 0); } out.push(2); return out; },
  synth(ph, p, job) {
    const key = ph + '|' + p.sid + '|' + p.ls.toFixed(2);
    if (this.cache.has(key)) { const v = this.cache.get(key); this.cache.delete(key); this.cache.set(key, v); return Promise.resolve(v); }
    return new Promise((ok, no) => {
      const j = { id: ++this.seq, key, ph, p, ok, no, live: (job && job.live) || (() => true), pre: !!(job && job.pre) };
      // Vorlesen geht vor Vorberechnen
      if (j.pre) this.q.push(j); else { const i = this.q.findIndex(x => x.pre); i < 0 ? this.q.push(j) : this.q.splice(i, 0, j); }
      this.pump();
    });
  },
  pump() {
    if (this.busy || !this.w || this.state !== 'ready') return;
    while (this.q.length && !this.q[0].live()) this.q.shift().no(new Error('stop'));
    const j = this.q.shift(); if (!j) return;
    if (this.cache.has(j.key)) { j.ok(this.cache.get(j.key)); return this.pump(); }
    this.busy = j;
    this.w.postMessage({ t: 'syn', id: j.id, ids: this.ids(j.ph), sid: j.p.sid, ls: j.p.ls, ns: 0.667, nw: 0.8 });
  },
  onMsg(d) {
    const j = this.busy; if (!j || d.id !== j.id) return;
    this.busy = null;
    if (d.t === 'pcm') {
      const a = d.pcm; let mx = 0.01; for (let i = 0; i < a.length; i++) { const v = Math.abs(a[i]); if (v > mx) mx = v; }
      const g = 0.85 / mx; for (let i = 0; i < a.length; i++) a[i] *= g;
      this.cache.set(j.key, a); while (this.cache.size > 48) this.cache.delete(this.cache.keys().next().value);
      j.ok(a);
    } else j.no(new Error(d.m || 'Synthese fehlgeschlagen'));
    this.pump();
  },
  // ---------- Text in Stücke teilen (Sätze; lange Sätze an Kommas) ----------
  chunks(text) {
    const out = [];
    for (const s of G2P.sentences(text)) {
      if (s.length < 90) { out.push([s, 0.24]); continue; }
      const parts = s.split(/(?<=[,;:]) /); let cur = '';
      for (const p of parts) { if (cur && cur.length + p.length > 70) { out.push([cur, 0.06]); cur = p; } else cur = cur ? cur + ' ' + p : p; }
      if (cur) out.push([cur, 0.24]);
    }
    return out;
  }
};
