'use strict';
// =====================================================================
// Szene zusammensetzen, beleuchten, animieren
// =====================================================================
const cv = document.getElementById('cv'), cx = cv.getContext('2d');
const frame = mkCanvas(PW, PH), F = frame.g;
let A = null; // gebaute Grafik der aktuellen Variante

const PEOPLE = {
  player: { skin: '#e9b892', hair: '#5a3a24', hairStyle: 'side', top: '#5e6b3e', jacketOpen: '#ece6da', pants: '#3a4560', shoes: '#e9e4da' },
  waiter: { skin: '#d9a27a', hair: '#2a1d18', hairStyle: 'short', top: '#f1ede4', vest: '#2a2a30', pants: '#2a2a30', apron: '#f4f0e6', moustache: '#2a1d18', tray: true },
  vendor: { skin: '#c98a5e', hair: '#3a2418', hairStyle: 'curly', top: '#b8563a', pants: '#4a4038', apron: '#5d7a4a', apronBib: true },
  oldman: { skin: '#e3b08c', hair: '#c9c4ba', hairStyle: 'bald', top: '#7a5a3e', collar: '#e8e2d4', pants: '#5a5650', glasses: true, moustache: '#d9d4ca', paper: true },
  walker: { skin: '#f0c8a6', hair: '#3a2418', hairStyle: 'pony', top: '#c99a3a', pants: '#3a3f52', shoes: '#5a3a2a', pack: '#7a4a32' }
};

function build() {
  _kc = {}; _night = new Map(); for (const k in _tint) delete _tint[k];
  const ground = paintScene();
  tilePit(ground, 176, 244); tilePit(ground, 368, 244);
  const houses = buildHouses();
  const lan = lanternArt();
  A = {
    ground: ground.done(), houses,
    lantern: lan, orange: [orangeTree(5), orangeTree(9)], plane: planeTree(3), bench: benchArt(), bollard: bollardArt(),
    tables: tablesArt(), chalk: chalkArt(), stand: fruitStand(), pot: [plantPot(4, true), plantPot(6, false)], bike: bikeArt(),
    pigeon: [pigeonArt(0), pigeonArt(1)], cat: [catArt(0), catArt(1)], fountain: [0, 1, 2, 3, 4, 5].map(fountainArt),
    lav: [lavender(1), lavender(2), lavender(3)],
    ...people()
  };
  // Schattenebene (statisch)
  A.shadow = shadowLayer();
}
function people() { // Figuren der gewählten Variante
  const G = ST.fig === '1' ? FIG1 : FIG2, two = (fn, sp) => [fn(sp, 0), fn(sp, 1)];
  return {
    player: two(G.personFront, PEOPLE.player), waiter: two(G.personFront, PEOPLE.waiter), vendor: two(G.personFront, PEOPLE.vendor),
    oldman: two(G.personSit, PEOPLE.oldman), walker: [0, 1, 2, 3].map(f => G.personSide(PEOPLE.walker, f)), dog: [G.dogSide(0), G.dogSide(1)]
  };
}
function lavender(seed) {
  const P = painter(16, 14), r = rng(seed), g1 = KA('#5f7a48'), g2 = KA('#7d9660'), fl = KA('#8e6ab0'), fll = lit(fl, 0.25);
  for (let i = 0; i < 16; i++) { const x = 2 + Math.floor(r() * 12), h = 6 + Math.floor(r() * 6); for (let y = 13; y > 13 - h; y--) P.px(x, y, y < 13 - h + 4 ? (y & 1 ? fl : fll) : (i & 1 ? g1 : g2)); }
  return outlineSel(P.done());
}
// statische Requisiten: [Sprite, x (Mitte), y (Fuß), Schattenbreite]
function props() {
  const L = [];
  const add = (img, x, y, sh, extra) => L.push(Object.assign({ img, x, y, sh }, extra || {}));
  add(A.plane, 52, 318, 40);
  add(A.orange[0], 176, 246, 18); add(A.orange[1], 368, 246, 18);
  for (const [x, y] of [[112, 216], [416, 216], [190, 318], [338, 318]]) add(A.lantern.c, x, y, 0, { lantern: true });
  add(A.bench, 264, 350, 16); add(A.bench, 72, 342, 16);
  for (const x of [12, 52, 92, 304, 344]) add(A.bollard, x, 159, 2);
  for (const x of [56, 176, 336, 456]) add(A.bollard, x, 222, 2);
  add(A.tables, 164, 152, 14); add(A.tables, 254, 152, 14);
  add(A.chalk, 136, 150, 6); add(A.pot[0], 188, 136, 7); add(A.pot[1], 229, 136, 5);
  add(A.stand, 434, 152, 32); add(A.bike, 104, 138, 12);
  add(A.lav[0], 440, 272, 0); add(A.lav[1], 452, 288, 0); add(A.lav[2], 438, 304, 0);
  return L;
}
function shadowLayer() {
  const { c, g } = mkCanvas(PW, PH);
  g.fillStyle = '#000';
  const ell = (x, y, rx, ry) => { g.beginPath(); g.ellipse(Math.round(x), Math.round(y), rx, ry, 0, 0, Math.PI * 2); g.fill(); };
  // Kontaktschatten unter den Fassaden + Markisen
  g.fillRect(0, BASE, PW, 2); g.globalAlpha = 0.5; g.fillRect(0, BASE + 2, PW, 2); g.globalAlpha = 1;
  g.fillRect(138, BASE + 4, 52, 3); g.fillRect(226, BASE + 4, 52, 3); g.fillRect(388, BASE + 3, 88, 4);
  for (const p of props()) {
    if (p.lantern) { for (let i = 0; i < 22; i++) g.fillRect(p.x + i * 0.9, p.y - 1 + i * 0.35, 2, 2); ell(p.x + 1, p.y, 5, 2); continue; }
    if (p.sh) ell(p.x + (p.img === A.plane ? 14 : p.sh > 12 ? 5 : 2), p.y - (p.img === A.plane ? 6 : 1), p.sh + (p.img === A.plane ? 14 : 0), p.img === A.plane ? 15 : Math.max(2, p.sh * 0.35));
  }
  ell(FOUNT.x + 4, FOUNT.y + 10, 36, 12);
  return c;
}
function actors(t) {
  const L = [], fr = Math.floor(t / 160) % 2, bl = (Math.floor(t / 2600) % 7 === 0 && (t % 2600) < 160) ? 1 : 0;
  L.push({ img: A.fountain[Math.floor(t / 140) % 6], x: FOUNT.x, y: FOUNT.y + 26 });
  L.push({ img: A.player[bl], x: 232, y: 266, sh: 6 });
  L.push({ img: A.waiter[(Math.floor(t / 3100) % 5 === 1 && t % 3100 < 160) ? 1 : 0], x: 210, y: 152, sh: 6 });
  L.push({ img: A.vendor[(Math.floor(t / 2900) % 6 === 2 && t % 2900 < 160) ? 1 : 0], x: 386, y: 152, sh: 6 });
  L.push({ img: A.oldman[(Math.floor(t / 3700) % 4 === 3 && t % 3700 < 160) ? 1 : 0], x: 264, y: 351, dy: -5, sh: 0 });
  L.push({ img: A.cat[Math.floor(t / 900) % 2], x: 307, y: 133, sh: 5 });
  // Spaziergängerin mit Hund
  const wx = ((t / 38) % (PW + 80)) - 40, wf = Math.floor(t / 150) % 4;
  L.push({ img: A.walker[wf], x: wx, y: 200, sh: 6 });
  L.push({ img: A.dog[Math.floor(t / 110) % 2], x: wx + 24, y: 203, sh: 6, leash: [wx + 4, 178] });
  // Tauben
  [[226, 330, 0], [300, 336, 700], [312, 326, 1300], [96, 300, 400]].forEach(([x, y, o]) => L.push({ img: A.pigeon[(Math.floor((t + o) / 400) % 3 === 0) ? 1 : 0], x, y, sh: 3 }));
  return L;
}
let smoke = [];
function render(t) {
  F.globalCompositeOperation = 'source-over'; F.globalAlpha = 1;
  F.drawImage(ST.night ? nightOf(A.ground) : A.ground, 0, 0);
  F.globalAlpha = ST.night ? 0.12 : ST.v === 'B' ? 0.36 : 0.26;
  F.drawImage(tinted(A.shadow), 0, 0); F.globalAlpha = 1;
  F.drawImage(ST.night ? nightOf(A.houses.day) : A.houses.day, 0, 0);
  if (ST.night) F.drawImage(A.houses.light, 0, 0);
  const list = props().concat(actors(t)).sort((a, b) => a.y - b.y);
  for (const o of list) {
    if (o.sh && o.img !== A.plane) { F.fillStyle = 'rgba(30,20,40,0.3)'; F.beginPath(); F.ellipse(Math.round(o.x), Math.round(o.y - 1), o.sh, 2, 0, 0, Math.PI * 2); F.fill(); }
    if (o.leash) { F.fillStyle = cHex(KA('#4a3a30')); const [lx, ly] = o.leash; for (let i = 0; i <= 12; i++) { const k = i / 12; F.fillRect(Math.round(lx + (o.x - 6 - lx) * k), Math.round(ly + (o.y - 6 - ly) * k + Math.sin(k * Math.PI) * 3), 1, 1); } }
    F.drawImage(ST.night ? nightOf(o.img) : o.img, Math.round(o.x - o.img.width / 2), Math.round(o.y - o.img.height + (o.dy || 0)));
  }
  // Rauch aus den Kaminen
  if (Math.random() < 0.18) for (const c of A.houses.chimneys) smoke.push({ x: c.x + Math.random() * 2, y: c.y, a: 0, v: 0.15 + Math.random() * 0.1 });
  smoke = smoke.filter(s => (s.a += 0.012) < 1);
  for (const s of smoke) { s.y -= s.v; s.x += 0.12 + s.a * 0.2; F.fillStyle = `rgba(${ST.night ? '90,90,110' : '235,232,226'},${(1 - s.a) * 0.45})`; const r = 1 + Math.round(s.a * 2); F.fillRect(Math.round(s.x), Math.round(s.y), r, r); }
  light(t);
  // hochskalieren
  cx.imageSmoothingEnabled = false;
  cx.drawImage(frame.c, 0, 0, cv.width, cv.height);
}
let _night = new Map();
function nightOf(src) { // Nachtversion eines Sprites (abgedunkelt, bläulich)
  let c = _night.get(src); if (c) return c;
  const m = mkCanvas(src.width, src.height); c = m.c; const g = m.g;
  g.drawImage(src, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = ST.v === 'B' ? '#4c4664' : '#4f5486'; g.fillRect(0, 0, c.width, c.height);
  g.globalCompositeOperation = 'destination-in'; g.drawImage(src, 0, 0);
  _night.set(src, c); return c;
}
const _tint = {};
function tinted(src) { // Schatten in kühlem Violett statt Schwarz
  const k = ST.v + (ST.night ? 'n' : 'd');
  if (_tint[k]) return _tint[k];
  const { c, g } = mkCanvas(PW, PH); g.drawImage(src, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = ST.v === 'B' ? '#2a1c2c' : '#2c2048'; g.fillRect(0, 0, PW, PH);
  return (_tint[k] = c);
}
function lampSpots() {
  const s = A.houses.lamps.map(l => ({ x: l.x, y: l.y, r: l.gooseneck ? 22 : 30, wall: true }));
  for (const p of props()) if (p.lantern) s.push({ x: p.x, y: p.y - 42, r: 46, gx: p.x, gy: p.y });
  return s;
}
function light(t) {
  if (!ST.night) {
    if (ST.v === 'B') {
      F.globalCompositeOperation = 'multiply';
      const gr = F.createLinearGradient(0, 0, PW, PH); gr.addColorStop(0, '#fff6e4'); gr.addColorStop(0.55, '#f0e4cf'); gr.addColorStop(1, '#c9b8a2');
      F.fillStyle = gr; F.fillRect(0, 0, PW, PH);
      const v = F.createRadialGradient(PW * 0.45, PH * 0.45, PH * 0.35, PW * 0.5, PH * 0.5, PW * 0.72); v.addColorStop(0, 'rgba(255,255,255,0)'); v.addColorStop(1, 'rgba(40,28,36,0.5)');
      F.globalCompositeOperation = 'source-over'; F.fillStyle = v; F.fillRect(0, 0, PW, PH);
      F.globalCompositeOperation = 'soft-light'; F.fillStyle = 'rgba(255,190,110,0.14)'; F.fillRect(0, 0, PW, PH);
    } else {
      F.globalCompositeOperation = 'soft-light'; F.fillStyle = 'rgba(255,220,160,0.18)'; F.fillRect(0, 0, PW, PH);
    }
    F.globalCompositeOperation = 'source-over'; return;
  }
  const fl = 0.92 + Math.sin(t / 130) * 0.04 + Math.sin(t / 47) * 0.03;
  F.globalCompositeOperation = 'lighter';
  for (const s of lampSpots()) {
    if (s.gx !== undefined) {
      const gp = F.createRadialGradient(s.gx, s.gy - 4, 2, s.gx, s.gy - 4, 44); gp.addColorStop(0, `rgba(255,170,80,${0.34 * fl})`); gp.addColorStop(1, 'rgba(255,170,80,0)');
      F.fillStyle = gp; F.fillRect(s.gx - 46, s.gy - 50, 92, 92);
      F.drawImage(A.lantern.light, Math.round(s.gx - 8 + 1), Math.round(s.gy - 52 + 1));
    }
    const g = F.createRadialGradient(s.x, s.y, 1, s.x, s.y, s.r); g.addColorStop(0, `rgba(255,200,120,${0.42 * fl})`); g.addColorStop(1, 'rgba(255,180,90,0)');
    F.fillStyle = g; F.fillRect(s.x - s.r, s.y - s.r, s.r * 2, s.r * 2);
  }
  // Licht aus Laden und Café fällt auf den Gehweg
  for (const [x, w] of [[140, 50], [197, 22], [226, 50], [392, 80]]) {
    const g = F.createLinearGradient(0, BASE - 2, 0, BASE + 22); g.addColorStop(0, 'rgba(255,190,100,0.32)'); g.addColorStop(1, 'rgba(255,190,100,0)');
    F.fillStyle = g; F.fillRect(x - 4, BASE - 2, w + 8, 24);
  }
  F.globalCompositeOperation = 'source-over';
}
// ---------- Anzeige ----------
let scale = 3;
function fit() {
  const bar = document.getElementById('bar'), avW = innerWidth - 22, avH = innerHeight - (bar ? bar.offsetHeight : 0) - 20;
  const best = Math.max(1, Math.floor(Math.min(avW / PW, Math.max(avH, 200) / PH)));
  if (!fit.user) scale = best;
  cv.width = PW * scale; cv.height = PH * scale;
  const cssW = fit.user ? PW * scale : Math.min(PW * scale, avW); // auf schmalen Bildschirmen verkleinern
  cv.style.width = cssW + 'px'; cv.style.height = cssW * PH / PW + 'px';
}
function setVar(v) { ST.v = v; build(); syncUI(); }
function setFig(f) { ST.fig = f; Object.assign(A, people()); _night = new Map(); syncUI(); }
function setNight(n) { ST.night = n; syncUI(); }
function syncUI() {
  document.querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === ST.v));
  document.querySelectorAll('[data-n]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.n === '1') === ST.night));
  document.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === ST.fig));
  const d = document.getElementById('desc'); if (d) d.innerHTML = DESCF[ST.fig] + ' Tasten: 1, 2 (Figuren), N (Tag/Abend).';
}
const DESC0 = {
  A: '<b>A · Cálido</b> – warme, klare Farben, deutliche Konturen, freundliches Tageslicht. Näher an Stardew Valley, aber gedeckter.',
  B: '<b>B · Sobrio</b> – gedeckte, erdige Farben, mehr Patina (Moos, Flecken, abgeplatzter Putz), Lichtstimmung mit Vignette. Näher an Graveyard Keeper.'
};
const DESCF = {
  '1': '<b>Figuren 1 · vorherige Fassung</b> – schmalere Köpfe, weiche, farbige Kontur.',
  '2': '<b>Figuren 2 · Stardew-Form</b> – kantige Köpfe mit abgeschrägten Ecken, kräftige dunkle Kontur, klare Linien an Armen und Beinen.'
};
function loop(t) { render(t); requestAnimationFrame(loop); }
(function init() {
  const q = new URLSearchParams(location.search);
  ST.v = q.get('v') || 'A'; ST.night = q.get('n') === '1'; ST.fig = q.get('f') || '2';
  build();
  document.querySelectorAll('[data-v]').forEach(b => b.onclick = () => setVar(b.dataset.v));
  document.querySelectorAll('[data-n]').forEach(b => b.onclick = () => setNight(b.dataset.n === '1'));
  document.querySelectorAll('[data-f]').forEach(b => b.onclick = () => setFig(b.dataset.f));
  const zi = document.getElementById('zin'), zo = document.getElementById('zout');
  if (zi) zi.onclick = () => { fit.user = true; scale = Math.min(6, scale + 1); fit(); };
  if (zo) zo.onclick = () => { fit.user = true; scale = Math.max(1, scale - 1); fit(); };
  addEventListener('resize', fit);
  addEventListener('keydown', e => { if (e.key === 'n' || e.key === 'N') setNight(!ST.night); if (e.key === '1' || e.key === '2') setFig(e.key); });
  if (q.get('sheet')) { sheet(); return; }
  syncUI(); fit();
  requestAnimationFrame(loop);
})();
function sheet() { // Figurenbogen zur Kontrolle
  const imgs = [...A.player, A.waiter[0], A.vendor[0], A.oldman[0], ...A.walker, A.dog[0], A.dog[1], A.cat[0], A.pigeon[0], A.pigeon[1], A.bench, A.tables, A.lantern.c, A.bollard, A.chalk];
  const W = imgs.reduce((s, i) => s + i.width + 4, 4), H = 40;
  cv.width = W * 6; cv.height = H * 6; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.fillStyle = '#7d8c5a'; g.fillRect(0, 0, cv.width, cv.height);
  let x = 4; for (const i of imgs) { g.drawImage(i, x * 6, (H - 2 - i.height) * 6, i.width * 6, i.height * 6); x += i.width + 4; }
}
