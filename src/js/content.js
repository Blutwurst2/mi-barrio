'use strict';
// =====================================================================
// Inhalte: Karten, Objekte, Figuren, Schilder, Aktionen, Dialoge
// =====================================================================

// ---------- Objekttypen (Name auf Spanisch + Deutsch) ----------
// fw/fh Grundfläche in Kacheln · sh Bodenschatten [rx, ry] · act Aktionen (siehe ACTS)
const PROP_TYPES = {
  naranjo: { art: v => orangeTree(11 + v), fw: 1, fh: 1, es: 'el naranjo', de: 'der Orangenbaum', sh: [13, 4], fade: true, act: ['naranja'] },
  platano: { art: v => planeTree(40 + v, false), fw: 1, fh: 1, es: 'el árbol', de: 'der Baum (eine Platane)', sh: [26, 7], fade: true },
  arbol: { art: v => planeTree(60 + v, true), fw: 1, fh: 1, es: 'el árbol', de: 'der Baum', sh: [18, 5], fade: true },
  arbusto: { art: v => bushArt(5 + v), fw: 1, fh: 1, es: 'el arbusto', de: 'der Strauch', sh: [11, 3] },
  lavanda: { art: v => lavender(v), fw: 1, fh: 1, es: 'la lavanda', de: 'der Lavendel', solid: false },
  farola: { art: () => lanternArt(), fw: 1, fh: 1, es: 'la farola', de: 'die Straßenlaterne', sh: [5, 2] },
  banco: { art: () => benchArt(), fw: 2, fh: 1, es: 'el banco', de: 'die Bank (zum Sitzen)', sh: [16, 3], act: ['sentarse'] },
  bolardo: { art: () => bollardArt(), fw: 1, fh: 1, es: 'el bolardo', de: 'der Poller', sh: [3, 1] },
  terraza: { art: () => tablesArt(), fw: 2, fh: 1, es: 'la terraza', de: 'die Terrasse (Tische draußen)', sh: [15, 3] },
  pizarraCalle: { art: () => chalkArt(), fw: 1, fh: 1, es: 'la pizarra', de: 'die Tafel', sign: 'pizarraCafe', sh: [6, 2] },
  maceta: { art: v => plantPot(v, false), fw: 1, fh: 1, es: 'la maceta', de: 'der Blumentopf', sh: [6, 2] },
  macetaG: { art: v => plantPot(v + 3, true), fw: 1, fh: 1, es: 'la planta', de: 'die Pflanze', sh: [8, 3] },
  papelera: { art: () => binArt(), fw: 1, fh: 1, es: 'la papelera', de: 'der Mülleimer', sh: [5, 2] },
  buzon: { art: () => mailboxArt(), fw: 1, fh: 1, es: 'el buzón', de: 'der Briefkasten', sh: [5, 2] },
  parada: { art: () => busStopArt(), fw: 3, fh: 1, es: 'la parada de autobús', de: 'die Bushaltestelle', sign: 'parada', sh: [24, 3] },
  bici: { art: () => bikeArt(), fw: 1, fh: 1, es: 'la bicicleta', de: 'das Fahrrad', sh: [12, 2] },
  naranjas: { art: () => crateArt('#e8892a'), fw: 1, fh: 1, es: 'una caja de naranjas', de: 'eine Kiste Orangen', sh: [8, 2] },
  manzanas: { art: () => crateArt('#c8423a'), fw: 1, fh: 1, es: 'una caja de manzanas', de: 'eine Kiste Äpfel', sh: [8, 2] },
  limones: { art: () => crateArt('#e8cc3c'), fw: 1, fh: 1, es: 'una caja de limones', de: 'eine Kiste Zitronen', sh: [8, 2] },
  senalEsquina: { art: () => streetSignArt(['C/ DEL SOL', 'C/ MAYOR']), fw: 1, fh: 1, es: 'la señal de la calle', de: 'das Straßenschild', sign: 'esquina', sh: [4, 1] },
  senalFlores: { art: () => streetSignArt('C/ FLORES'), fw: 1, fh: 1, es: 'la señal de la calle', de: 'das Straßenschild', sign: 'calleFlores', sh: [4, 1] },
  gato: { art: f => catArt(f), frames: 3, loop: 2, fps: 1.2, fw: 1, fh: 1, es: 'el gato', de: 'die Katze', solid: false, side: true, sh: [7, 2], act: ['acariciar'] },
  fuente: { art: f => fountainArt(f), frames: 6, fps: 8, fw: 4, fh: 3, es: 'la fuente', de: 'der Brunnen', act: ['moneda', 'agua'] },
  // Café
  mostrador: { art: () => counterArt(9), fw: 9, fh: 1, es: 'el mostrador', de: 'die Theke' },
  cafetera: { art: () => espressoArt(), fw: 2, fh: 1, lift: 25, solid: false, es: 'la cafetera', de: 'die Kaffeemaschine', onCounter: true },
  caja: { art: () => registerArt(), fw: 1, fh: 1, lift: 25, solid: false, es: 'la caja registradora', de: 'die Kasse', onCounter: true },
  vitrina: { art: () => vitrinaArt(), fw: 2, fh: 1, lift: 25, solid: false, es: 'la vitrina', de: 'die Vitrine', onCounter: true },
  estanteria: { art: () => shelfArt(), fw: 3, fh: 1, wall: true, lift: 2, solid: false, es: 'la estantería', de: 'das Regal' },
  pizarra: { art: () => boardArt(), fw: 3, fh: 1, wall: true, lift: 2, solid: false, es: 'la pizarra', de: 'die Tafel', sign: 'menu' },
  ventana: { art: () => windowInArt(), fw: 2, fh: 1, wall: true, lift: 2, solid: false, es: 'la ventana', de: 'das Fenster' },
  cuadro: { art: () => pictureArt(), fw: 1, fh: 1, wall: true, lift: 10, solid: false, es: 'el cuadro', de: 'das Bild' },
  mesa: { art: () => cafeTableArt(), fw: 1, fh: 1, es: 'la mesa', de: 'der Tisch', sh: [7, 2] },
  silla: { art: () => chairArt(), fw: 1, fh: 1, es: 'la silla', de: 'der Stuhl', sh: [6, 2] },
  planta: { art: () => plantArt(), fw: 1, fh: 1, es: 'la planta', de: 'die Pflanze', sh: [8, 2] },
  nevera: { art: () => fridgeArt(), fw: 1, fh: 1, es: 'la nevera', de: 'der Kühlschrank' }
};

// ---------- Gebäude ----------
// enter: Zielkarte · sonst Schild-Text an der Tür
const BUILDINGS = {
  cafe: { kind: 'cafe', es: 'el Café El Rincón', de: 'das Café El Rincón', enter: { map: 'cafe', tx: 7, ty: 10, dir: 2 } },
  super: { kind: 'super', es: 'el supermercado', de: 'der Supermarkt', sign: 'super' },
  library: { kind: 'library', es: 'la biblioteca', de: 'die Bibliothek', sign: 'biblioteca' },
  cinema: { kind: 'cinema', es: 'el cine', de: 'das Kino', sign: 'cine', fps: 2 },
  home: { kind: 'house', es: 'tu casa', de: 'dein Zuhause', sign: 'casa', opts: { home: true, doorBay: 1 } },
  house: { kind: 'house', es: 'una casa', de: 'ein Haus', sign: 'vecinos' }
};

// ---------- Karten ----------
// Kacheln: s Gehweg · c Kopfstein · z/Z Zebra · p Plaza · g Wiese · d Weg · f Beet · h Hecke
function buildTown() {
  const W = 52, H = 44;
  const m = Array.from({ length: H }, () => Array(W).fill('s'));
  const F = (ch, x, y, w, h) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (m[j] && m[j][i] !== undefined) m[j][i] = ch; };
  // Straßen
  F('c', 22, 0, 2, 12); F('Z', 22, 8, 2, 2);            // Calle del Sol
  F('c', 0, 10, 52, 2); F('z', 16, 10, 2, 2); F('z', 37, 10, 2, 2); // Calle Mayor
  F('c', 0, 33, 52, 2); F('z', 18, 33, 2, 2); F('z', 37, 33, 2, 2); // Calle de las Flores
  // Parque de los Niños
  F('h', 0, 13, 1, 10); F('g', 1, 13, 20, 9); F('h', 1, 22, 20, 1);
  F('d', 1, 18, 20, 1); F('d', 10, 13, 2, 5); F('f', 2, 14, 4, 2); F('f', 15, 19, 4, 2);
  // Plaza de la Fuente
  F('p', 24, 13, 27, 10); F('h', 51, 13, 1, 10);
  // Gärtchen hinter dem Supermarkt
  F('g', 24, 23, 10, 2);
  // Jardín de los Vecinos und Parque del Sur
  F('g', 1, 36, 50, 7); F('h', 0, 36, 1, 8); F('h', 51, 36, 1, 8); F('h', 0, 43, 52, 1);
  F('d', 1, 39, 50, 1); F('d', 18, 36, 2, 3); F('d', 37, 36, 2, 3);
  F('f', 3, 37, 5, 1); F('f', 26, 41, 6, 1); F('f', 43, 37, 5, 1); F('f', 11, 41, 3, 1);
  return {
    id: 'town', w: W, h: H, tiles: m, edge: 'h', title: 'Mi barrio', titleDe: 'Mein Viertel', outdoor: true,
    solidTiles: 'hf', fountain: { x: 608, y: 277 },
    start: { tx: 18, ty: 31, dir: 0 },
    buildings: [
      ['house', 0, 0, 6, 8, 3, { doorBay: 1, climber: 'l' }], ['house', 6, 0, 6, 8, 8, { doorBay: 0, panel: true }], ['cafe', 12, 0, 10, 8, 1],
      ['library', 24, 0, 12, 8, 1], ['cinema', 36, 0, 8, 8, 1], ['house', 44, 0, 8, 8, 13, { doorBay: 0 }],
      ['house', 0, 23, 7, 8, 21, { doorBay: 1 }], ['house', 7, 23, 7, 8, 4, { doorBay: 0, azotea: true }], ['home', 14, 23, 8, 8, 6],
      ['super', 24, 25, 10, 6, 1], ['house', 34, 23, 8, 8, 17, { doorBay: 2, climber: 'r' }], ['house', 42, 23, 10, 8, 2, { doorBay: 1, panel: true }]
    ],
    props: [
      // Calle Mayor, Nordseite
      ['terraza', 12, 8], ['pizarraCalle', 15, 8], ['terraza', 19, 8], ['macetaG', 21, 8, 1], ['maceta', 14, 8, 0],
      ['bici', 8, 8], ['farola', 4, 9], ['farola', 26, 9], ['farola', 42, 9], ['senalEsquina', 24, 9],
      ['buzon', 33, 9], ['papelera', 35, 9], ['parada', 47, 8],
      // Calle Mayor, Südseite
      ['farola', 8, 12], ['farola', 30, 12], ['farola', 46, 12], ['bolardo', 21, 12], ['bolardo', 24, 12],
      // Parque de los Niños
      ['arbol', 2, 13, 1], ['arbol', 18, 13, 3], ['arbol', 3, 21, 2], ['arbol', 19, 21, 4],
      ['banco', 5, 16], ['banco', 13, 16], ['arbusto', 8, 14, 1], ['arbusto', 1, 20, 2], ['arbusto', 14, 13, 3],
      ['lavanda', 16, 15, 1], ['lavanda', 6, 21, 2], ['lavanda', 12, 21, 3], ['lavanda', 13, 20, 4],
      // Plaza
      ['fuente', 36, 16],
      ['naranjo', 26, 14, 1], ['naranjo', 32, 13, 2], ['naranjo', 43, 13, 3], ['naranjo', 48, 14, 4], ['naranjo', 26, 21, 5], ['naranjo', 48, 21, 6],
      ['banco', 29, 18], ['banco', 44, 18], ['banco', 34, 21], ['banco', 40, 21],
      ['farola', 32, 20], ['farola', 43, 20],
      ['papelera', 28, 20], ['macetaG', 21, 14, 2], ['maceta', 21, 19, 1], ['maceta', 21, 20, 2],
      ['arbusto', 25, 23, 4], ['arbusto', 31, 23, 5], ['lavanda', 28, 24, 5],
      // Calle de las Flores
      ['gato', 20, 31], ['buzon', 13, 31], ['papelera', 7, 31], ['bici', 40, 31],
      ['naranjas', 25, 31], ['manzanas', 26, 31], ['limones', 32, 31], ['senalFlores', 21, 32],
      ['farola', 10, 32], ['farola', 34, 32], ['farola', 46, 32], ['farola', 4, 35], ['farola', 27, 35], ['farola', 44, 35],
      // Gärten im Süden
      ['platano', 5, 42, 1], ['platano', 16, 42, 2], ['platano', 30, 42, 3], ['platano', 46, 42, 4],
      ['arbol', 23, 37, 5], ['arbol', 49, 40, 6],
      ['banco', 9, 37], ['banco', 33, 37], ['banco', 41, 40],
      ['arbusto', 2, 38, 6], ['arbusto', 21, 37, 7], ['arbusto', 26, 37, 8], ['arbusto', 48, 37, 9],
      ['lavanda', 8, 41, 6], ['lavanda', 21, 41, 7], ['lavanda', 35, 41, 8], ['lavanda', 39, 41, 9]
    ],
    balls: [[8, 17]],
    areas: [
      [22, 0, 2, 8, 'Calle del Sol', 'Sonnenstraße'],
      [0, 8, 52, 5, 'Calle Mayor', 'Hauptstraße'],
      [1, 13, 20, 10, 'Parque de los Niños', 'Kinderpark'],
      [21, 13, 3, 18, 'Calle del Sol', 'Sonnenstraße'],
      [24, 13, 27, 10, 'Plaza de la Fuente', 'Brunnenplatz'],
      [0, 31, 52, 5, 'Calle de las Flores', 'Blumenstraße'],
      [1, 36, 22, 7, 'Jardín de los Vecinos', 'Garten der Nachbarn'],
      [23, 36, 28, 7, 'Parque del Sur', 'Südpark']
    ],
    npcs: ['rosa', 'leo'],
    pigeons: [[31, 20], [32, 21], [30, 21], [33, 22], [29, 22]]
  };
}
function buildCafe() {
  const rows = [
    '################',
    '#UUUUUUUUUUUUUU#',
    '#UUUUUUUUUUUUUU#',
    '#LLLLLLLLLLLLLL#',
    '#WWWWWWWWWKKKKK#',
    '#WWWWWWWWWKKKKK#',
    '#KKKKKKKKKKKKKK#',
    '#KKKKKKKKKKKKKK#',
    '#KKKKKKKKKKKKKK#',
    '#KKKKKKKKKKKKKK#',
    '#KKKKKKKKKKKKKK#',
    '#######DD#######'
  ];
  return {
    id: 'cafe', w: 16, h: 12, tiles: rows.map(r => r.split('')), edge: '#', title: 'Café El Rincón', titleDe: 'Café „Die Ecke"', outdoor: false,
    solidTiles: '#UL',
    exits: [7, 8].map(tx => ({ tx, ty: 11, to: { map: 'town', tx: 16, ty: 8, dir: 0 } })),
    buildings: [],
    props: [
      ['mostrador', 1, 5], ['vitrina', 1, 5], ['cafetera', 5, 5], ['caja', 8, 5],
      ['nevera', 10, 4], ['planta', 14, 4],
      ['estanteria', 1, 2], ['pizarra', 4, 2], ['cuadro', 8, 2], ['ventana', 10, 2], ['ventana', 13, 2],
      ['mesa', 3, 8], ['silla', 2, 8], ['silla', 4, 8], ['silla', 12, 7], ['mesa', 12, 8], ['silla', 13, 8],
      ['mesa', 11, 10], ['silla', 10, 10], ['silla', 12, 10], ['mesa', 3, 10], ['silla', 4, 10],
      ['planta', 1, 10], ['planta', 14, 10]
    ],
    areas: [],
    npcs: ['marta', 'ernesto']
  };
}
const MAP_DEFS = { town: buildTown, cafe: buildCafe };

// ---------- Figuren ----------
const NPCS = {
  marta: {
    name: 'Marta', role: 'camarera', roleDe: 'Kellnerin', place: 'Café El Rincón', mood: 'de buen humor', moodDe: 'gut gelaunt',
    look: { skin: SKIN[1], hair: HAIR.brown, hairStyle: 'bun', top: '#f1ede4', pants: '#3a3a44', apron: '#2f6b4f', apronBib: true },
    map: 'cafe', tx: 4, ty: 4, dir: 0, reach: 2.8, voice: { pitch: 1.15, female: true }, dlg: 'marta'
  },
  ernesto: {
    name: 'Ernesto', role: 'vecino', roleDe: 'Nachbar', place: 'Café El Rincón', mood: 'tranquilo', moodDe: 'ruhig',
    look: { skin: SKIN[1], hair: HAIR.gray, hairStyle: 'bald', top: '#9c8a6a', pants: '#5b4a3a', vest: '#6a5a44', glasses: true, beard: HAIR.gray, paper: true },
    map: 'cafe', tx: 12, ty: 7, dir: 0, sit: true, reach: 1.9, voice: { pitch: 0.8 }, dlg: 'ernesto'
  },
  rosa: {
    name: 'Rosa', role: 'vecina', roleDe: 'Nachbarin', place: 'Plaza de la Fuente', mood: 'alegre', moodDe: 'fröhlich',
    look: { skin: SKIN[0], hair: HAIR.white, hairStyle: 'curly', top: '#4a74b5', skirt: '#3f5f8a', shoes: '#5a3a2a' },
    map: 'town', tx: 34, ty: 19, dir: 0, reach: 1.7, voice: { pitch: 1.0, female: true }, dlg: 'rosa'
  },
  leo: {
    name: 'Leo', role: 'niño', roleDe: 'Kind', place: 'Parque de los Niños', mood: 'con energía', moodDe: 'voller Energie',
    look: { child: true, skin: SKIN[2], hair: HAIR.black, hairStyle: 'short', top: '#e8742f', pants: '#3f62a0' },
    map: 'town', tx: 6, ty: 18, dir: 0, reach: 1.7, voice: { pitch: 1.45 }, dlg: 'leo'
  }
};
const PLAYER_LOOKS = [
  { skin: SKIN[0], hair: HAIR.brown, hairStyle: 'short', top: '#5a4a3a', jacketOpen: '#e8e4da', pants: '#3b3f58' },
  { skin: SKIN[1], hair: HAIR.black, hairStyle: 'long', top: '#a8463c', pants: '#2f3348' },
  { skin: SKIN[2], hair: HAIR.black, hairStyle: 'curly', top: '#c99a3c', pants: '#4a3b2f' },
  { skin: SKIN[0], hair: HAIR.blond, hairStyle: 'bob', top: '#4e7a5e', pants: '#384a6b' },
  { skin: SKIN[3], hair: HAIR.black, hairStyle: 'side', top: '#efeae0', collar: '#ffffff', pants: '#5b4a3a' },
  { skin: SKIN[1], hair: HAIR.red, hairStyle: 'pony', top: '#6a5b88', scarf: '#d9a24a', pants: '#2f3348' }
];

// ---------- Café-Karte ----------
const MENU = [
  { id: 'cafe', es: 'café con leche', de: 'Milchkaffee', deAcc: 'Einen Milchkaffee', deNom: 'Ein Milchkaffee', p: '1,80 €', pEs: 'un euro con ochenta' },
  { id: 'cortado', es: 'cortado', de: 'Cortado (Espresso mit etwas Milch)', deAcc: 'Einen Cortado', deNom: 'Ein Cortado', p: '1,50 €', pEs: 'un euro con cincuenta' },
  { id: 'zumo', es: 'zumo de naranja', de: 'Orangensaft', deAcc: 'Einen Orangensaft', deNom: 'Ein Orangensaft', p: '2,50 €', pEs: 'dos euros con cincuenta' },
  { id: 'te', es: 'té verde', de: 'grüner Tee', deAcc: 'Einen grünen Tee', deNom: 'Ein grüner Tee', p: '1,60 €', pEs: 'un euro con sesenta' },
  { id: 'cruasan', es: 'cruasán', de: 'Croissant', deAcc: 'Ein Croissant', deNom: 'Ein Croissant', p: '1,40 €', pEs: 'un euro con cuarenta' }
];
const menuItem = id => MENU.find(m => m.id === id) || MENU[0];

// ---------- Uhrzeit auf Spanisch ----------
const NUM_ES = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
const HOUR_ES = h => { const k = h % 12 || 12; return (k === 1 ? 'la ' : 'las ') + (k === 1 ? 'una' : NUM_ES[k]); };
function timeES(h, m) {
  if (m === 0) return HOUR_ES(h) + ' en punto';
  if (m === 15) return HOUR_ES(h) + ' y cuarto';
  if (m === 30) return HOUR_ES(h) + ' y media';
  if (m === 45) return HOUR_ES(h + 1) + ' menos cuarto';
  if (m < 30) return HOUR_ES(h) + ' y ' + NUM_ES[m];
  if (m < 35) return HOUR_ES(h) + ' y treinta y ' + NUM_ES[m - 30]; // „menos“ erst ab :35
  return HOUR_ES(h + 1) + ' menos ' + NUM_ES[60 - m];
}
const pad2 = n => String(n).padStart(2, '0');
// Bus der Linie 3: alle 12 Minuten (zur vollen Stunde, :12, :24 …)
function busSign(d = new Date()) {
  const h = d.getHours(), m = d.getMinutes(), next = (Math.floor(m / 12) + 1) * 12, nh = h + Math.floor(next / 60), nm = next % 60, wait = next - m;
  const fin = wait === 1 ? 'Falta un minuto.' : 'Faltan ' + NUM_ES[wait] + ' minutos.';
  return {
    title: 'Parada de autobús · Línea 3',
    lines: [
      ['Línea 3: Centro – Playa. Pasa cada doce minutos.', 'Linie 3: Zentrum – Strand. Er fährt alle zwölf Minuten.'],
      ['Ahora son ' + timeES(h, m) + '.', 'Jetzt ist es ' + h + ':' + pad2(m) + ' Uhr.'],
      ['El próximo autobús llega a ' + timeES(nh % 24, nm) + '. ' + fin, 'Der nächste Bus kommt um ' + (nh % 24) + ':' + pad2(nm) + ' Uhr. ' + (wait === 1 ? 'Noch eine Minute.' : 'Noch ' + wait + ' Minuten.')]
    ]
  };
}

// ---------- Schilder & Texte ----------
const SIGNS = {
  super: { title: 'Supermercado', lines: [['El supermercado está cerrado por reformas.', 'Der Supermarkt ist wegen Umbau geschlossen.'], ['Abrimos pronto. ¡Hasta pronto!', 'Wir öffnen bald. Bis bald!']] },
  biblioteca: { title: 'Biblioteca', lines: [['La biblioteca está cerrada. Abre muy pronto.', 'Die Bibliothek ist geschlossen. Sie öffnet sehr bald.']] },
  cine: { title: 'Cine', lines: [['El cine está cerrado.', 'Das Kino ist geschlossen.'], ['Próximamente: películas en español para todos los niveles.', 'Demnächst: Filme auf Spanisch für alle Niveaus.']] },
  casa: { title: 'Calle de las Flores, 7', lines: [['Tu casa. Todavía no tienes las llaves.', 'Dein Zuhause. Du hast noch keine Schlüssel.']] },
  vecinos: { title: 'Una casa', lines: [['Aquí vive una familia. La puerta está cerrada.', 'Hier wohnt eine Familie. Die Tür ist geschlossen.']] },
  esquina: { title: 'Calle del Sol · Calle Mayor', lines: [['Calle del Sol', 'Sonnenstraße'], ['Calle Mayor', 'Hauptstraße']] },
  calleFlores: { title: 'Calle de las Flores', lines: [['Calle de las Flores', 'Blumenstraße']] },
  parada: () => busSign(),
  pizarraCafe: { title: 'Pizarra del café', lines: [['Hoy en el Café El Rincón:', 'Heute im Café El Rincón:']].concat(MENU.map(m => [cap(m.es) + ': ' + m.p, m.de + ': ' + m.p])) },
  menu: { title: 'Menú', lines: MENU.map(m => [cap(m.es) + ': ' + m.p, m.de + ': ' + m.p]) }
};
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
const signOf = k => typeof SIGNS[k] === 'function' ? SIGNS[k]() : SIGNS[k];

// ---------- Aktionen auf der Karte ----------
// verb/de: Knopf · es/d: Satz mit antippbaren Wörtern · note: Zusatzinfo
const ACTS = {
  sentarse: { verb: 'Sentarse', de: 'Hinsetzen', es: 'Te sientas en el banco. ¡Qué tranquilidad!', d: 'Du setzt dich auf die Bank. Wie ruhig es hier ist!' },
  acariciar: { verb: 'Acariciar', de: 'Streicheln', es: 'El gato ronronea. ¡Le gusta!', d: 'Die Katze schnurrt. Das gefällt ihr!' },
  moneda: { verb: 'Tirar una moneda', de: 'Eine Münze werfen', es: 'Tiras una moneda a la fuente y pides un deseo.', d: 'Du wirfst eine Münze in den Brunnen und wünschst dir etwas.' },
  agua: { verb: 'Mirar el agua', de: 'Ins Wasser schauen', es: 'En el fondo de la fuente hay muchas monedas.', d: 'Auf dem Grund des Brunnens liegen viele Münzen.' },
  migas: { verb: 'Dar de comer', de: 'Füttern', es: 'Les das unas migas de pan a las palomas. ¡Vienen todas!', d: 'Du gibst den Tauben ein paar Brotkrümel. Alle kommen!' },
  naranja: { verb: 'Coger una naranja', de: 'Eine Orange pflücken', es: '¡Puaj! Son naranjas amargas. Sirven para hacer mermelada.', d: 'Igitt! Das sind Bitterorangen. Man macht daraus Marmelade.', note: 'Die Orangenbäume in spanischen Straßen tragen fast immer Bitterorangen – roh sind sie viel zu sauer.' },
  patada: { verb: 'Dar una patada', de: 'Kicken', es: 'Le das una patada al balón. ¡Qué fuerte!', d: 'Du kickst den Ball. Ganz schön kräftig!' }
};
const ACT_TOTAL = 5;

// ---------- Missionen ----------
const QUESTS = {
  cafe: { es: 'Ve al Café El Rincón y pide algo.', de: 'Geh ins Café El Rincón und bestell etwas.' },
  vecinos: { es: 'Conoce a los vecinos del barrio.', de: 'Lerne die Nachbarn im Viertel kennen.', count: () => ['marta', 'ernesto', 'rosa', 'leo'].filter(k => S.mem[k] && S.mem[k].met).length, total: 4, next: 'cosas', doneDe: 'Du kennst jetzt alle Nachbarn!' },
  cosas: { es: 'Descubre cinco cosas en el barrio.', de: 'Entdecke fünf Dinge im Viertel (z. B. Bank, Brunnen, Katze).', count: () => Math.min(ACT_TOTAL, Object.keys(S.acts || {}).length), total: ACT_TOTAL, next: 'libre', doneDe: 'Du kennst dich jetzt im Viertel aus!' },
  libre: { es: 'Explora el barrio. ¡Pronto abren más lugares!', de: 'Erkunde das Viertel. Bald öffnen weitere Orte!' }
};

// ---------- Dialoge ----------
// Platzhalter: {name}, {saludo}/{Saludo}, [o|a] (Anrede), {order}, {price}, {last}
const DIALOGS = {
  intro: {
    start: () => 'i1',
    nodes: {
      i1: { s: '¡Bienvenid[o|a] a tu nuevo barrio, {name}!', d: 'Willkommen in deinem neuen Viertel, {name}!', go: 'i2' },
      i2: { s: 'Tu casa está en la Calle de las Flores. El Café El Rincón está en la Calle Mayor, detrás del parque.', d: 'Dein Zuhause ist in der Calle de las Flores. Das Café El Rincón ist in der Calle Mayor, hinter dem Park.', end: true }
    }
  },
  marta: {
    start: () => (S.mem.marta && S.mem.marta.met) ? (S.mem.marta.last ? 'again' : 'again2') : 'm1',
    nodes: {
      m1: {
        s: '¡Hola, {saludo}! ¿Qué tal?', d: 'Hallo, {saludoDe}! Wie geht\'s?',
        opts: [
          { t: '¡Muy bien, gracias! ¿Y tú?', d: 'Sehr gut, danke! Und dir?', go: 'm2a' },
          { t: 'Bien, pero un poco cansad[o|a].', d: 'Gut, aber ein bisschen müde.', go: 'm2b' },
          { t: 'Hola. Perdona, hablo poco español.', d: 'Hallo. Entschuldige, ich spreche wenig Spanisch.', go: 'm2c' }
        ]
      },
      m2a: { s: '¡Muy bien también! Hoy hace un día precioso.', d: 'Auch sehr gut! Heute ist ein wunderschöner Tag.', go: 'm3' },
      m2b: { s: 'Ay, ¡entonces necesitas un café! Ja, ja.', d: 'Oh, dann brauchst du einen Kaffee! Haha.', go: 'm3' },
      m2c: { s: '¡No pasa nada! Hablo despacio, ¿vale?', d: 'Kein Problem! Ich spreche langsam, okay?', go: 'm3' },
      m3: {
        s: 'Oye, no te conozco. ¿Eres nuev[o|a] en el barrio?', d: 'Sag mal, ich kenne dich nicht. Bist du neu im Viertel?',
        g: { oye: 'hör mal / sag mal – von „oír"', conozco: '(ich) kenne – von „conocer"' },
        opts: [
          { t: 'Sí, vivo aquí desde hace poco.', d: 'Ja, ich wohne erst seit Kurzem hier.', go: 'm4' },
          { t: 'Sí, acabo de llegar.', d: 'Ja, ich bin gerade erst angekommen.', go: 'm4' }
        ]
      },
      m4: {
        s: '¡Qué bien! Me llamo Marta. ¿Y tú? ¿Cómo te llamas?', d: 'Wie schön! Ich heiße Marta. Und du? Wie heißt du?',
        opts: [
          { t: 'Me llamo {name}.', d: 'Ich heiße {name}.', go: 'm5' },
          { t: 'Soy {name}. Encantad[o|a].', d: 'Ich bin {name}. Freut mich.', go: 'm5' }
        ]
      },
      m5: {
        s: '¡Encantada, {name}! ¿Y de dónde eres?', d: 'Freut mich, {name}! Und woher kommst du?',
        opts: [
          { t: 'Soy de Alemania.', d: 'Ich komme aus Deutschland.', go: 'm6de', fx: () => { S.from = 'Alemania'; } },
          { t: 'Soy de Austria.', d: 'Ich komme aus Österreich.', go: 'm6at', fx: () => { S.from = 'Austria'; } },
          { t: 'Soy de Suiza.', d: 'Ich komme aus der Schweiz.', go: 'm6ch', fx: () => { S.from = 'Suiza'; } }
        ]
      },
      m6de: { s: '¿De Alemania? ¡Qué interesante! Mi hermano vive en Berlín.', d: 'Aus Deutschland? Wie interessant! Mein Bruder wohnt in Berlin.', go: 'm7', fx: () => meet('marta') },
      m6at: { s: '¡De Austria! Me encanta la música de Viena.', d: 'Aus Österreich! Ich liebe die Musik aus Wien.', go: 'm7', fx: () => meet('marta') },
      m6ch: { s: '¡De Suiza! Las montañas allí son preciosas.', d: 'Aus der Schweiz! Die Berge dort sind wunderschön.', go: 'm7', fx: () => meet('marta') },
      m7: {
        s: 'Bueno, {name}, ¿qué te pongo?', d: 'Also, {name}, was darf ich dir bringen?',
        g: { pongo: '(ich) stelle hin / bringe – von „poner". „¿Qué te pongo?" = Was darf ich dir bringen?' },
        opts: () => menuOpts()
      },
      again: {
        s: '¡Hola otra vez, {name}! ¿Lo de siempre? ¿Un {last}?', d: 'Hallo nochmal, {name}! Das Übliche? {lastDeNom}?',
        g: { siempre: 'immer – „lo de siempre" = das Übliche' },
        opts: [
          { t: 'Sí, por favor.', d: 'Ja, bitte.', go: 'served', fx: () => { S.tmp.order = S.mem.marta.last; } },
          { t: 'No, hoy quiero otra cosa.', d: 'Nein, heute möchte ich etwas anderes.', go: 'm7b' },
          { t: 'Hoy no quiero nada, gracias.', d: 'Heute möchte ich nichts, danke.', go: 'nada' }
        ]
      },
      again2: { s: '¡Hola otra vez, {name}! ¿Qué te pongo hoy?', d: 'Hallo nochmal, {name}! Was darf ich dir heute bringen?', opts: () => menuOpts() },
      m7b: { s: 'Muy bien. ¿Qué te pongo?', d: 'Sehr gut. Was darf ich dir bringen?', opts: () => menuOpts() },
      served: { s: '¡Marchando un {order}!', d: '{orderDeNom} kommt sofort!', g: { marchando: 'kommt sofort! (Ausdruck in Bars)' }, go: 'pay' },
      pay: {
        s: 'Aquí tienes. Son {price}.', d: 'Bitte schön. Das macht {priceDe}.',
        g: { son: 'das macht (beim Bezahlen) – von „ser"' },
        opts: [
          { t: 'Aquí tienes. ¡Gracias!', d: 'Bitte schön. Danke!', go: 'bye' },
          { t: '¿Puedo pagar con tarjeta?', d: 'Kann ich mit Karte zahlen?', go: 'card' }
        ]
      },
      card: { s: 'Claro, sin problema. Ya está. ¡Gracias!', d: 'Klar, kein Problem. Erledigt. Danke!', go: 'bye' },
      bye: { s: '¡Gracias a ti! Que tengas un buen día, {name}.', d: 'Ich danke dir! Hab einen schönen Tag, {name}.', end: true, fx: () => ordered() },
      nada: { s: 'Vale, ¡no pasa nada! Mira el menú en la pizarra.', d: 'Okay, kein Problem! Schau dir die Karte auf der Tafel an.', end: true }
    }
  },
  ernesto: {
    start: () => (S.mem.ernesto && S.mem.ernesto.met) ? 'again' : 'e1',
    nodes: {
      e1: {
        s: '{Saludo}. Perdona, estoy leyendo el periódico.', d: '{SaludoDe}. Entschuldige, ich lese gerade die Zeitung.',
        opts: [
          { t: '¿Hay alguna noticia interesante?', d: 'Gibt es eine interessante Nachricht?', go: 'e2' },
          { t: 'Perdón. ¡Hasta luego!', d: 'Entschuldigung. Bis später!', go: null }
        ]
      },
      e2: {
        s: 'Sí: mañana va a llover. ¡Por fin! Las plantas necesitan agua.', d: 'Ja: Morgen wird es regnen. Endlich! Die Pflanzen brauchen Wasser.',
        opts: [
          { t: '¡Qué bien!', d: 'Wie schön!', go: 'e3' },
          { t: 'Uf, a mí no me gusta la lluvia.', d: 'Puh, ich mag den Regen nicht.', go: 'e3b' }
        ]
      },
      e3: { s: 'Sí, sí. Por cierto, me llamo Ernesto. Vengo aquí todas las mañanas.', d: 'Ja, ja. Übrigens, ich heiße Ernesto. Ich komme jeden Morgen hierher.', go: 'e4' },
      e3b: { s: 'Ja, ja. ¡Pues a mí me encanta! Por cierto, me llamo Ernesto.', d: 'Haha. Also ich liebe ihn! Übrigens, ich heiße Ernesto.', go: 'e4' },
      e4: { s: '¿Y tú? ¿Cómo te llamas?', d: 'Und du? Wie heißt du?', opts: [{ t: 'Encantad[o|a]. Yo soy {name}.', d: 'Freut mich. Ich bin {name}.', go: 'e5' }] },
      e5: { s: 'Encantado, {name}. El café de Marta es el mejor del barrio.', d: 'Freut mich, {name}. Martas Kaffee ist der beste im Viertel.', end: true, fx: () => meet('ernesto') },
      again: { s: '¡Ah, {name}! ¿Qué tal? Yo sigo con mi periódico.', d: 'Ah, {name}! Wie geht\'s? Ich lese weiter meine Zeitung.', g: { sigo: '(ich) mache weiter – von „seguir"' }, end: true }
    }
  },
  rosa: {
    start: () => (S.mem.rosa && S.mem.rosa.met) ? 'again' : 'r1',
    nodes: {
      r1: {
        s: '¡Hola! ¿Te gustan las palomas? Les doy pan todos los días.', d: 'Hallo! Magst du Tauben? Ich gebe ihnen jeden Tag Brot.',
        opts: [
          { t: 'Sí, son muy bonitas.', d: 'Ja, sie sind sehr hübsch.', go: 'r2' },
          { t: 'No mucho, la verdad.', d: 'Nicht so sehr, ehrlich gesagt.', go: 'r3' },
          { t: 'Perdone, ¿dónde está el café?', d: 'Entschuldigen Sie, wo ist das Café?', go: 'r4' }
        ]
      },
      r2: { s: '¡Verdad que sí! Esta se llama Paloma. Y esa también. ¡Todas se llaman Paloma!', d: 'Nicht wahr? Diese heißt Paloma. Und die da auch. Alle heißen Paloma!', go: 'r5' },
      r3: { s: 'Ja, ja. ¡No pasa nada! A mucha gente no le gustan.', d: 'Haha. Kein Problem! Viele Leute mögen sie nicht.', go: 'r5' },
      r4: { s: 'El Café El Rincón está en la Calle Mayor, cerca de la biblioteca. ¡Su café es muy bueno!', d: 'Das Café El Rincón ist in der Calle Mayor, in der Nähe der Bibliothek. Der Kaffee dort ist sehr gut!', go: 'r5' },
      r5: { s: 'Por cierto, me llamo Rosa. ¿Y tú?', d: 'Übrigens, ich heiße Rosa. Und du?', opts: [{ t: 'Me llamo {name}. Encantad[o|a].', d: 'Ich heiße {name}. Freut mich.', go: 'r6' }] },
      r6: { s: 'Encantada, {name}. ¡Hasta pronto!', d: 'Freut mich, {name}. Bis bald!', end: true, fx: () => meet('rosa') },
      again: { s: '¡Hola, {name}! Las palomas y yo te saludamos.', d: 'Hallo, {name}! Die Tauben und ich grüßen dich.', end: true }
    }
  },
  leo: {
    start: () => (S.mem.leo && S.mem.leo.met) ? 'again' : 'l1',
    nodes: {
      l1: {
        s: '¡Hola! ¿Quieres jugar al fútbol conmigo?', d: 'Hallo! Willst du mit mir Fußball spielen?',
        opts: [
          { t: '¡Claro! ¡Vamos!', d: 'Klar! Los geht\'s!', go: 'l2' },
          { t: 'Ahora no, lo siento.', d: 'Jetzt nicht, tut mir leid.', go: 'l3' }
        ]
      },
      l2: { s: '¡Genial! Ay, no… mi madre me llama. ¡Otro día! Me llamo Leo. ¡Adiós!', d: 'Super! Oh nein … meine Mutter ruft mich. Ein andermal! Ich heiße Leo. Tschüss!', end: true, fx: () => meet('leo') },
      l3: { s: 'Vale. Me llamo Leo. ¡Hasta luego!', d: 'Okay. Ich heiße Leo. Bis später!', end: true, fx: () => meet('leo') },
      again: { s: '¡Hola, {name}! ¿Jugamos al fútbol otro día?', d: 'Hallo, {name}! Spielen wir ein andermal Fußball?', end: true }
    }
  }
};
function menuOpts() {
  const o = MENU.map(m => ({ t: (m.id === 'cruasan' ? 'Un ' : 'Un ') + m.es + ', por favor.', d: m.deAcc + ', bitte.', go: 'served', fx: () => { S.tmp.order = m.id; } }));
  o.push({ t: 'Nada, gracias. Solo quiero mirar.', d: 'Nichts, danke. Ich möchte nur schauen.', go: 'nada' });
  return o;
}
function meet(k) { S.mem[k] = S.mem[k] || {}; if (!S.mem[k].met) { S.mem[k].met = true; S.mem[k].since = Date.now(); } }
function ordered() {
  meet('marta');
  if (S.tmp.order) { S.mem.marta.last = S.tmp.order; S.mem.marta.orders = (S.mem.marta.orders || 0) + 1; }
  if (S.quest === 'cafe' && S.tmp.order) { S.quest = 'vecinos'; Game.questDone('¡Misión cumplida!', 'Mission erfüllt!'); }
}
