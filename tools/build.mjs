// Baut dist/artifact/index.html (eine Datei für Claude) und docs/ (GitHub Pages: installierbare Offline-Web-App)
import fs from 'fs'; import path from 'path';
const ORDER = ['core','font','pix','art-ground','art-build','art-props','art-shop','art-lib','art-cine','art-people','art-home','art-vec','art-bar','content','texts','songs','films','lexicon','lexlib','lexsong','lexcine','lexhome','lexvec','lexbar','g2p','voz','world','ui','learn','shop','map','library','music','cine','home','pet','vecinos','bar','baile','movil','main'];
const tpl = fs.readFileSync('src/index.html','utf8');
const font = w => fs.readFileSync(`src/fonts/pixelify-sans-latin-${w}-normal.woff2`).toString('base64');
const digits = w => fs.readFileSync(`src/fonts/mb-digits-${w}.woff2`).toString('base64'); // eindeutige Ziffern (tools/digits.py)
const fonts = [400,700].map(w=>`@font-face{font-family:'Pixelify Sans';src:url(data:font/woff2;base64,${font(w)}) format('woff2');font-weight:${w};font-display:block}\n`+
  `@font-face{font-family:'MB Digits';src:url(data:font/woff2;base64,${digits(w)}) format('woff2');font-weight:${w};font-display:block;unicode-range:U+0030-0039,U+20AC}`).join('\n');
// ONNX Runtime (für die natürliche Stimme) als Text einbetten; '<' maskiert, damit nichts das <script> beendet
const ortSrc = JSON.stringify({ js: fs.readFileSync('src/vendor/ort.wasm.min.mjs', 'utf8'), glue: fs.readFileSync('src/vendor/ort-wasm-simd-threaded.mjs', 'utf8') }).replace(/</g, '\\u003c');
const js = ORDER.map(f=>`// ---- ${f}.js ----\n`+fs.readFileSync(`src/js/${f}.js`,'utf8').replace(/^'use strict';\n/,'').replace('/*ORT*/null', () => ortSrc)).join('\n');
const script = `<script>\n'use strict';\n${js.replace(/<\/script/gi,'<\\/script')}\n</script>`;
const make = pwa => tpl.replace('/*FONTS*/', fonts)
  .replace('<!--PWA-->', pwa ? '<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icon-192.png">\n<link rel="apple-touch-icon" href="icon-192.png">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<script>window.__PWA__=true</script>' : '')
  .replace('<!--SCRIPTS-->', script);
const ver = (js.match(/VERSION = '([^']+)'/)||[])[1]||'0';
fs.mkdirSync('dist/artifact',{recursive:true}); fs.mkdirSync('docs',{recursive:true});
fs.writeFileSync('dist/artifact/index.html', make(false));
fs.writeFileSync('docs/index.html', make(true));
fs.writeFileSync('docs/manifest.webmanifest', JSON.stringify({name:'Mi Barrio',short_name:'Mi Barrio',description:'Spanisch lernen im eigenen Viertel',start_url:'./',scope:'./',display:'fullscreen',orientation:'any',background_color:'#2b1a14',theme_color:'#2b1a14',lang:'de',icons:[{src:'icon-192.png',sizes:'192x192',type:'image/png'},{src:'icon-512.png',sizes:'512x512',type:'image/png'},{src:'icon-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}]},null,1));
const cacheName = 'mi-barrio-' + ver.replace(/[^\w.]+/g,'-') + '-' + Date.now().toString(36);
fs.writeFileSync('docs/sw.js', `// Offline-Cache für Mi Barrio
const C='${cacheName}';const F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));});
`);
for (const s of [192,512]) if (fs.existsSync(`src/icons/icon-${s}.png`)) fs.copyFileSync(`src/icons/icon-${s}.png`, `docs/icon-${s}.png`);
// Stimmdateien fürs Artefakt: dist/artifact/voz/ (Modell aus tools/voice-pack.py, Laufzeit aus node_modules)
fs.mkdirSync('dist/artifact/voz', { recursive: true });
const ortWasm = 'node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.wasm';
if (fs.existsSync(ortWasm)) fs.copyFileSync(ortWasm, 'dist/artifact/voz/ort.wasm'); else console.log('Hinweis: npm install fehlt, voz/ort.wasm nicht kopiert');
if (!fs.existsSync('dist/artifact/voz/sharvard-1.wasm')) console.log('Hinweis: Stimme fehlt, erst python3 tools/voice-pack.py ausführen');
for (const f of ['dist/artifact/index.html','docs/index.html']) console.log(f, (fs.statSync(f).size/1024).toFixed(1)+' KB');
