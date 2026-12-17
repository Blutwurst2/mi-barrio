// Sammelt alle spanischen Wörter aus den Spielinhalten und prüft das Wörterbuch.
import fs from 'fs'; import vm from 'vm';
const src = ['core.js','font.js','pix.js','art-people.js','art-vec.js','art-bar.js','content.js','texts.js','songs.js','films.js','lexicon.js','lexlib.js','lexsong.js','lexcine.js','lexhome.js','lexvec.js','lexbar.js','learn.js','shop.js','map.js','world.js','library.js','music.js','cine.js','home.js','pet.js','vecinos.js','bar.js','baile.js','movil.js'].filter(f=>fs.existsSync('src/js/'+f)).map(f=>fs.readFileSync('src/js/'+f,'utf8')).join('\n');
const ctx = { console, $: () => null, document:{createElement:()=>({getContext:()=>new Proxy({},{get:(t,k)=>k==='createImageData'?(()=>({data:[]})):k==='getImageData'?(()=>({data:[]})):(()=>{})})})}, window:{}, addEventListener(){}, S:{mem:{},tmp:{}}, Game:{} };
vm.createContext(ctx);
vm.runInContext(src + '\n;S.cart=[];S.bag=[];S.shop={lists:0};S.home=homeState();S.vec=vecState();S.bar=barState();S.mem={};S.settings={};S.stats={};globalThis.__x={Home,Pet,Vec,Bar,ctx:globalThis,FILMS,CINE_SNACKS,Cine,filmTimes,timeES,SONGS,SONG_CARDS,SONG_TABS,PLACES,STREETS,READINGS,TEXT_KINDS,Library,LEVELS,Shop,shopTexts,PRODUCTS,SECTIONS,ROSA_LIST,DELI,kgES,qtyES,Lesson,eurosES,numES,TUTOR_WORDS,TUTOR_SENTS,TUTOR_OK,TUTOR_NO,ACTS,busSign,DIALOGS,SIGNS,PROP_TYPES,BUILDINGS,NPCS,QUESTS,MENU,MAP_DEFS,typeof_lex: typeof LEX!=="undefined"?LEX:null, forms: typeof FORMS!=="undefined"?FORMS:null, lookup: typeof lookupWord!=="undefined"?lookupWord:null, extra: typeof UI_ES!=="undefined"?UI_ES:[]};', ctx);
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
for (const k in X.PROP_TYPES) { const e = X.PROP_TYPES[k].es; if (typeof e === 'string') texts.push(e); }
// Block 4: Supermarkt
texts.push(...X.shopTexts());
for (const id in X.PRODUCTS) { X.ctx.S.tmp.find = id; texts.push(X.Shop.whereES(id)); for (const o of X.Shop.whereOpts()) texts.push(o.t); }
for (const id of X.DELI) for (const g of [100, 200, 250, 500]) { X.ctx.S.tmp.deli = id; X.ctx.S.tmp.g = g; texts.push(X.Shop.deliES(), 'Muy bien, ' + X.PRODUCTS[id].n + '. ¿Cuánto le pongo?'); }
X.Shop.deliOpts().forEach(o => texts.push(o.t)); X.Shop.gramOpts().forEach(o => texts.push(o.t));
for (let d = 0; d < 60; d++) { X.Shop._of = null; const o = X.Shop.offers(d); X.Shop._of = { day: X.ctx.dayNum(), o }; X.Shop.offerSign().lines.forEach(l => texts.push(l[0])); }
for (const n of [1,2,3,4]) { const sg = X.Shop.aisleSign(n); texts.push(sg.title); sg.lines.forEach(l => texts.push(l[0])); }
X.Shop.deliSign().lines.forEach(l => texts.push(l[0])); texts.push(X.Shop.deliSign().title);
texts.push('Apunta', 'Luego te devuelvo el dinero, claro.', 'Necesito', 'Me falta', '¡Uy! Pero si tu bolsa está vacía.', '¡Uy, esto no es lo que te pedí!', 'A ver', 'Aquí tiene.', 'La cesta', 'Mi bolsa', 'La lista de Rosa', 'El tique', 'SUPERMERCADO DEL BARRIO', 'Calle de las Flores', 'Oferta dos por uno', 'Oferta veinte por ciento', 'Bolsa', 'TOTAL', 'Total', 'Pagado con tarjeta', 'Entregado', 'Cambio', '¡Gracias por su visita!', 'Comprar', 'vacía', 'unidad', 'kg', 'Es', 'Son', 'el reloj', 'Ofertas', 'Charcutería · Precios', 'el kilo');
for (const k in X.BUILDINGS) texts.push(X.BUILDINGS[k].es);
X.PLACES.forEach(p => texts.push(p.es, p.short)); X.STREETS.forEach(st => texts.push(st[0])); texts.push('El mapa del barrio', '¿Quién es?', 'Encargo', 'La compra de Rosa', 'Lleva la compra a Rosa.', 'Misión', 'Pagar', 'Recoger', 'Con tarjeta', 'el kilo', 'la unidad', 'dos por uno', 'veinte por ciento menos', 'Compra dos y paga uno.');
for (const k in X.NPCS) { const n=X.NPCS[k]; texts.push(n.role,n.mood,n.place); }
for (const k in X.QUESTS) texts.push(X.QUESTS[k].es);
for (const k in X.MAP_DEFS) { const m=X.MAP_DEFS[k](); texts.push(m.title); (m.areas||[]).forEach(a=>texts.push(a[4])); }
X.MENU.forEach(m=>texts.push(m.es,m.pEs)); (X.extra||[]).forEach(t=>texts.push(t));
// Block 5: Bibliothek
for (const r of X.READINGS) { texts.push(r.title); r.p.flat().forEach(s => texts.push(s[0])); r.q.forEach(q => texts.push(q[0], ...q[2])); }
for (const k in X.TEXT_KINDS) texts.push(X.TEXT_KINDS[k][0]);
{ const L = X.Library, S0 = X.ctx.S; S0.lib = { card: { lvl: 'A1' }, read: {}, prog: {} }; S0.tmp = {};
  for (const lv of X.LEVELS) { S0.lib.card.lvl = lv; texts.push(L.recES()); }
  for (const r of X.READINGS) { S0.lib.read[r.id] = { ok: true, ts: 1 }; texts.push(L.recES(), L.stampsES()); }
  S0.lib.read = {}; texts.push(L.stampsES()); L.carmenOpts().forEach(o => texts.push(o.t)); L.carmenOpts(true).forEach(o => texts.push(o.t)); }
texts.push('Para leer, necesitas el carné de la biblioteca.', 'El carné de biblioteca', 'Solicitud de carné', 'Nombre', 'Dirección', 'Nivel de español', 'Firma', 'Borrar', 'Enviar', 'Carné de biblioteca', 'Carné de lector', 'Nivel', 'Número', 'Sellos', 'LEÍDO', 'Leído', 'Nuevo', 'Los periódicos', 'Libros de nivel', 'Preguntas', '¡Correcto!', 'No es correcto. La respuesta es:', '¡Muy bien!', '¡Casi!', '¡Has conseguido un sello!', 'Ya tienes el sello de este libro.', 'Mis textos', 'Añadir un texto', 'Mis cosas', 'BIBLIOTECA MUNICIPAL', 'PRÉSTAMO', 'MIS TEXTOS');
// Block 5b: Musik
for (const so of X.SONGS) { texts.push(so.title, so.genre); so.p.flat().forEach(l => texts.push(l[0])); so.q.forEach(q => texts.push(q[0], ...q[2])); }
for (const c of X.SONG_CARDS) { texts.push(c.title, c.genre, c.from); c.words.forEach(w => texts.push(w[0])); c.es.forEach(x => texts.push(x[0])); c.notes.forEach(x => texts.push(x[0])); }
for (const so of X.SONGS) (so.info || []).forEach(x => texts.push(x[0]));
X.SONG_TABS.forEach(t => texts.push(t[1]));
texts.push('La música', 'Aprendida', 'Nueva', 'Estribillo', 'APRENDIDA', '¡Canción aprendida!', 'Ya conoces esta canción.', 'Añadir una canción', 'MÚSICA', '¿De qué trata?', 'Datos curiosos', 'Palabras importantes', 'Tu letra', 'Artista', 'Año', 'Estilo', 'Origen', 'Sobre la canción');
// Block 6: Kino
for (const f of X.FILMS) { texts.push(f.title, f.genre); f.es.forEach(x => texts.push(x[0])); f.scenes.forEach(sc => sc.lines.forEach(l => texts.push(l[1]))); f.q.forEach(q => texts.push(q[0], ...q[2])); texts.push(f.alvaro[0]); Object.values(f.cast).forEach(c => texts.push(c.name)); }
{ const C = X.Cine, S0 = X.ctx.S; S0.cine = { buys: 0, card: false, ticket: null, seen: {}, passed: {}, poster: false }; S0.lib = { card: { lvl: 'A1' }, read: {}, prog: {} }; S0.mem = { alvaro: {} }; S0.money = 1000; S0.settings = {}; S0.stats = {}; S0.tmp = {};
  for (const lv of ['A1','A2','B1','B2']) { S0.lib.card.lvl = lv; texts.push(C.recES()); for (const g of ['Comedia','Romántica','Drama','Misterio']) { S0.mem.alvaro.taste = g; texts.push(C.tasteES(), C.tasteES(true)); } }
  for (const f of X.FILMS) { S0.cine.passed[f.id] = { ok: true }; S0.cine.seen[f.id] = 1; texts.push(C.recES(), C.stampsES(), C.tasteES()); for (let ti = 0; ti < 3; ti++) for (let r = 1; r <= 6; r++) { C.pending = { film: f.id, ti, row: r, seat: r + 3 }; texts.push(C.confES()); S0.cine.ticket = { film: f.id, ti, row: r, seat: r + 4 }; texts.push(C.ticketES()); C.first = false; texts.push(C.firstES()); } for (const [h, m] of X.filmTimes(f)) texts.push(X.timeES(h, m)); S0.tmp.ask = f.id; texts.push(C.askES()); for (const o of ['love','ok','meh','hard']) { S0.tmp.op = o; texts.push(C.opES()); } }
  S0.cine.passed = {}; texts.push(C.stampsES()); C.first = true; texts.push(C.firstES()); C.pending = null;
  C.nachoOpts().forEach(o => texts.push(o.t)); C.nachoOpts(true).forEach(o => texts.push(o.t)); S0.cine.ticket = null; C.nachoOpts().forEach(o => texts.push(o.t));
  C.barOpts().forEach(o => texts.push(o.t)); for (const x of X.CINE_SNACKS) { S0.tmp.snack = x.id; texts.push(C.snackES(), x.name); }
  C.alvaroOpts().forEach(o => texts.push(o.t)); C.alvaroOpts(true).forEach(o => texts.push(o.t)); C.opOpts().forEach(o => texts.push(o.t)); }
texts.push('La taquilla', 'Elige una película', 'La sesión', 'Elige tu asiento', 'Pantalla', 'Fila', 'Butaca', 'Libre', 'Ocupada', 'Tu entrada', 'Comprar', 'Vista', 'Nueva', 'Sesiones', 'Tarjeta Cine Avenida', 'Sellos', 'VISTA', 'La videoteca', 'Películas', 'Mis vídeos', 'Texto', 'Añadir un vídeo', 'Todos los subtítulos', '¡Fin! ¿Qué tal la película?', 'Ya tienes el sello de esta película.', 'CINE AVENIDA PRESENTA', 'Fin', 'FIN', 'TAQUILLA', 'BAR', 'POP', 'HOY', 'CARTELERA', 'VÍDEOS', 'SALA', 'CINE AVENIDA', 'LIBROS', 'SEVILLA', 'VÍA', 'Comedia', 'Romántica', 'Drama', 'Misterio', 'de la tarde', 'de la noche');
// Block 7: Wohnung, Möbel, Haustier
texts.push(...X.Home.texts(), ...X.Pet.texts(), 'Paseo', 'Decorar');
// Block 8: Nachbarn
texts.push(...X.Vec.texts());
// Block 9: Bar, Tanz, Móvil
texts.push(...X.Bar.texts(), ...X.Bar.danceTexts(), ...X.Bar.movTexts());
const words = new Map();
for (const t of texts.filter(t => typeof t === 'string').flatMap(expand)) for (const w of t.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g)||[]) { const k=w.toLowerCase(); words.set(k,(words.get(k)||0)+1); }
const list=[...words.keys()].sort();
if (X.lookup) { const miss = list.filter(w=>{ const r=X.lookup(w); return !r || r.unknown; }); const gs = list.filter(w=>{ const r=X.lookup(w); return r && r.guess; }); console.log('Wörter:',list.length,'fehlend:',miss.length,'geraten:',gs.length); console.log(miss.join(' ')); if (gs.length) console.log('geraten (bitte eintragen):', gs.map(w=>w+'→'+X.lookup(w).lemma).join(' ')); }
else { console.log(list.length); console.log(list.join(' ')); }
// FB=1 node tools/words.mjs: zeigt Wörter, die nur über die Plural-/Femininum-Regel gefunden werden (zum Prüfen)
if (process.env.FB && X.lookup) console.log(list.map(w => [w, X.lookup(w)]).filter(([w, r]) => r && !r.unknown && r.lemma !== w && ['Plural', 'weibliche Form', 'weiblich Plural'].includes(r.note)).map(([w, r]) => w + '→' + r.lemma).join(' '));
// DUMP=datei.json node tools/words.mjs: schreibt alle Spieltexte (für den Aussprache-Test tools/g2p-check.mjs)
if (process.env.DUMP) fs.writeFileSync(process.env.DUMP, JSON.stringify([...new Set(texts.filter(t => typeof t === 'string').flatMap(expand).map(t => String(t).trim()).filter(Boolean))], null, 0));
