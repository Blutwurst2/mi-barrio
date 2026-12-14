// Sammelt alle spanischen Wörter aus den Spielinhalten und prüft das Wörterbuch.
import fs from 'fs'; import vm from 'vm';
const src = ['core.js','font.js','pix.js','art-people.js','content.js','lexicon.js','learn.js'].filter(f=>fs.existsSync('src/js/'+f)).map(f=>fs.readFileSync('src/js/'+f,'utf8')).join('\n');
const ctx = { console, document:{createElement:()=>({getContext:()=>new Proxy({},{get:(t,k)=>k==='createImageData'?(()=>({data:[]})):k==='getImageData'?(()=>({data:[]})):(()=>{})})})}, window:{}, addEventListener(){}, S:{mem:{},tmp:{}}, Game:{} };
vm.createContext(ctx);
vm.runInContext(src + '\n;globalThis.__x={Lesson,eurosES,numES,TUTOR_WORDS,TUTOR_SENTS,TUTOR_OK,TUTOR_NO,ACTS,busSign,DIALOGS,SIGNS,PROP_TYPES,BUILDINGS,NPCS,QUESTS,MENU,MAP_DEFS,typeof_lex: typeof LEX!=="undefined"?LEX:null, forms: typeof FORMS!=="undefined"?FORMS:null, lookup: typeof lookupWord!=="undefined"?lookupWord:null, extra: typeof UI_ES!=="undefined"?UI_ES:[]};', ctx);
const X = ctx.__x; const texts = [];
const expand = s => { let out=[s]; out = out.flatMap(t=>[t.replace(/\[(\w*)\|(\w*)\]/g,'$1'), t.replace(/\[(\w*)\|(\w*)\]/g,'$2')]);
  out = out.flatMap(t=>t.includes('{saludo}')||t.includes('{Saludo}')?['buenos días','buenas tardes','buenas noches'].map(x=>t.replace(/\{[sS]aludo\}/g,x)):[t]);
  out = out.flatMap(t=>/\{(order|last)\}/.test(t)?X.MENU.map(m=>t.replace(/\{(order|last)\}/g,m.es)):[t]);
  out = out.flatMap(t=>/\{price\}/.test(t)?X.MENU.map(m=>t.replace(/\{price\}/g,m.pEs)):[t]);
  return out.map(t=>t.replace(/\{\w+\}/g,'')); };
const call = f => { try { return typeof f === 'function' ? f() : f; } catch (e) { return null; } };
for (const k in X.DIALOGS) for (const n of Object.values(X.DIALOGS[k].nodes)) { const t = call(n.s); if (t) texts.push(t); const o = call(n.opts) || []; o.forEach(x=>texts.push(x.t)); }
// Block 3: Geldbeträge, Nachhilfe-Texte, Bezahlen
for (let c = 0; c <= 3000; c += 10) texts.push(X.eurosES(c));
for (let n = 0; n < 1000; n++) texts.push(X.numES(n));
X.TUTOR_WORDS.forEach(w => texts.push(w[0])); X.TUTOR_SENTS.forEach(s => texts.push(s[1], s[2], s[3])); texts.push(...X.TUTOR_OK, ...X.TUTOR_NO, 'Aquí tienes.', '¿Puedo pagar con tarjeta?');
{ const L = X.Lesson; L.qs = [{ t: 'w', es: 'el perro', de: 'der Hund', opts: [] }, { t: 's', es: 'Tengo hambre.', de: 'Ich habe Hunger.', opts: [] }];
  for (const i of [0, 1]) { L.i = i; texts.push(L.qEs()); for (const r of [true, false]) { L.last = { q: L.qs[i], right: r, ok: X.TUTOR_OK[0], no: X.TUTOR_NO[0] }; texts.push(L.fbEs()); } }
  for (let ok = 0; ok <= 6; ok++) { L.ok = ok; texts.push(L.finEs()); } }
for (const k in X.SIGNS) { const sg = typeof X.SIGNS[k]==='function' ? X.SIGNS[k]() : X.SIGNS[k]; texts.push(sg.title); sg.lines.forEach(l=>texts.push(l[0])); }
for (let h=0; h<24; h++) for (let m=0; m<60; m++) { const sg = X.busSign({getHours:()=>h,getMinutes:()=>m}); sg.lines.forEach(l=>texts.push(l[0])); }
for (const k in X.ACTS) texts.push(X.ACTS[k].verb, X.ACTS[k].es);
for (const k in X.PROP_TYPES) texts.push(X.PROP_TYPES[k].es);
for (const k in X.BUILDINGS) texts.push(X.BUILDINGS[k].es);
for (const k in X.NPCS) { const n=X.NPCS[k]; texts.push(n.role,n.mood,n.place); }
for (const k in X.QUESTS) texts.push(X.QUESTS[k].es);
for (const k in X.MAP_DEFS) { const m=X.MAP_DEFS[k](); texts.push(m.title); (m.areas||[]).forEach(a=>texts.push(a[4])); }
X.MENU.forEach(m=>texts.push(m.es,m.pEs)); (X.extra||[]).forEach(t=>texts.push(t));
const words = new Map();
for (const t of texts.flatMap(expand)) for (const w of t.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g)||[]) { const k=w.toLowerCase(); words.set(k,(words.get(k)||0)+1); }
const list=[...words.keys()].sort();
if (X.lookup) { const miss = list.filter(w=>{ const r=X.lookup(w); return !r || r.unknown; }); console.log('Wörter:',list.length,'fehlend:',miss.length); console.log(miss.join(' ')); }
else { console.log(list.length); console.log(list.join(' ')); }
