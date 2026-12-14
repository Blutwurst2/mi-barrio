// Prüft die Ausspracheregeln (src/js/g2p.js) gegen espeak-ng, wie Piper es nutzt.
// Vorher: DUMP=/tmp/texte.json node tools/words.mjs   ·   Aufruf: node tools/g2p-check.mjs /tmp/texte.json [pfad/zu/piper-phonemize]
import fs from 'fs'; import vm from 'vm'; import { createRequire } from 'module';
const [file, ppPath] = process.argv.slice(2);
const require = createRequire(import.meta.url);
const pp = require(ppPath || 'piper-phonemize');
const ctx = {}; vm.createContext(ctx);
const content = fs.readFileSync('src/js/content.js', 'utf8');
const pick = (name) => { const m = content.match(new RegExp('(?:const|function) ' + name + '[\\s\\S]*?\\n(?=(?:const|function|//) )')); return m ? m[0] : ''; };
vm.runInContext(['NUM_ES', 'TENS_ES', 'HUND_ES', 'numES', 'numM', 'eurosES'].map(pick).join('\n') + '\n' + fs.readFileSync('src/js/g2p.js', 'utf8') + '\n;globalThis.G=G2P;', ctx);
const G = ctx.G, texts = JSON.parse(fs.readFileSync(file, 'utf8'));
let ok = 0, bad = 0, wOk = 0, wBad = 0; const diffs = new Map(), ex = [];
for (const t of texts) {
  const n = G.norm(t); if (!n) continue;
  const ref = (pp.phonemizeToString(n, 'es') || []).map(s => s.trim()).filter(Boolean), mine = G.sentences(t);
  const a = ref.join(' | '), b = mine.join(' | ');
  if (a === b) { ok++; } else { bad++; if (ex.length < +(process.env.N || 25)) ex.push([n, a, b]); }
  const aw = a.split(/\s+/), bw = b.split(/\s+/);
  if (aw.length === bw.length) aw.forEach((x, i) => { if (x === bw[i]) wOk++; else { wBad++; const k = x + ' ≠ ' + bw[i]; diffs.set(k, (diffs.get(k) || 0) + 1); } });
  else wBad += Math.max(aw.length, bw.length);
}
console.log(`Sätze gleich: ${ok}/${ok + bad} (${(100 * ok / (ok + bad)).toFixed(1)} %) · Wörter gleich: ${(100 * wOk / (wOk + wBad)).toFixed(2)} %`);
console.log([...diffs].sort((x, y) => y[1] - x[1]).slice(0, +(process.env.D || 60)).map(([k, v]) => v + '× ' + k).join('\n'));
if (process.env.EX) for (const [n, a, b] of ex) console.log('\n' + n + '\n  ref:  ' + a + '\n  mein: ' + b);
