'use strict';
// =====================================================================
// Inhalte: Karten, Objekte, Figuren, Dialoge
// =====================================================================

// ---------- Objekttypen (Name auf Spanisch + Deutsch) ----------
const PROP_TYPES = {
  naranjo: { art: v => treeArt(11 + v, { fruit: '#f08a24' }), fw: 1, fh: 1, es: 'el naranjo', de: 'der Orangenbaum', sh: [11, 4] },
  arbol: { art: v => treeArt(40 + v, { dk: '#2d5e2e', md: '#3c7a3a', lt: '#58994a', hl: '#79b85f' }), fw: 1, fh: 1, es: 'el árbol', de: 'der Baum', sh: [11, 4] },
  arbusto: { art: v => bushArt(5 + v), fw: 1, fh: 1, es: 'el arbusto', de: 'der Strauch', sh: [7, 2] },
  farola: { art: () => lampArt(), fw: 1, fh: 1, es: 'la farola', de: 'die Straßenlaterne', sh: [4, 2] },
  banco: { art: () => benchArt(), fw: 2, fh: 1, es: 'el banco', de: 'die Bank (zum Sitzen)', sh: [14, 2] },
  fuente: { art: f => fountainArt(f), frames: 3, fps: 6, fw: 3, fh: 3, es: 'la fuente', de: 'der Brunnen', sh: [22, 5] },
  maceta: { art: v => potArt(['#d8423a', '#e886a8', '#f2c33c'][v % 3]), fw: 1, fh: 1, es: 'la maceta', de: 'der Blumentopf', sh: [5, 2] },
  papelera: { art: () => binArt(), fw: 1, fh: 1, es: 'la papelera', de: 'der Mülleimer', sh: [5, 2] },
  buzon: { art: () => mailboxArt(), fw: 1, fh: 1, es: 'el buzón', de: 'der Briefkasten', sh: [5, 2] },
  parada: { art: () => busStopArt(), fw: 3, fh: 1, es: 'la parada de autobús', de: 'die Bushaltestelle', sign: 'parada', sh: [20, 3] },
  bici: { art: () => bikeArt(), fw: 1, fh: 1, es: 'la bicicleta', de: 'das Fahrrad', sh: [10, 2] },
  terraza: { art: () => terraceArt(), fw: 2, fh: 1, es: 'la mesa de la terraza', de: 'der Tisch auf der Terrasse', sh: [14, 3] },
  naranjas: { art: () => crateArt('#f08a24'), fw: 1, fh: 1, es: 'una caja de naranjas', de: 'eine Kiste Orangen', sh: [7, 2] },
  manzanas: { art: () => crateArt('#d8423a'), fw: 1, fh: 1, es: 'una caja de manzanas', de: 'eine Kiste Äpfel', sh: [7, 2] },
  limones: { art: () => crateArt('#f2d43c'), fw: 1, fh: 1, es: 'una caja de limones', de: 'eine Kiste Zitronen', sh: [7, 2] },
  senalMayor: { art: () => streetSignArt('C/ MAYOR'), fw: 1, fh: 1, es: 'la señal de la calle', de: 'das Straßenschild', sign: 'calleMayor', sh: [4, 2] },
  senalFlores: { art: () => streetSignArt('C/ FLORES'), fw: 1, fh: 1, es: 'la señal de la calle', de: 'das Straßenschild', sign: 'calleFlores', sh: [4, 2] },
  gato: { art: f => catArt(f), frames: 2, fps: 1.2, fw: 1, fh: 1, es: 'el gato', de: 'die Katze', solid: false, sh: [6, 2] },
  balon: { art: () => ballArt(), fw: 1, fh: 1, es: 'el balón', de: 'der Ball', solid: false, sh: [3, 1] },
  // Café
  mostrador: { art: () => counterArt(9), fw: 9, fh: 1, es: 'el mostrador', de: 'die Theke' },
  cafetera: { art: () => espressoArt(), fw: 2, fh: 1, lift: 20, solid: false, es: 'la cafetera', de: 'die Kaffeemaschine', onCounter: true },
  caja: { art: () => registerArt(), fw: 1, fh: 1, lift: 20, solid: false, es: 'la caja registradora', de: 'die Kasse', onCounter: true },
  vitrina: { art: () => vitrinaArt(), fw: 2, fh: 1, lift: 20, solid: false, es: 'la vitrina', de: 'die Vitrine', onCounter: true },
  estanteria: { art: () => shelfArt(), fw: 3, fh: 1, wall: true, lift: 2, solid: false, es: 'la estantería', de: 'das Regal' },
  pizarra: { art: () => boardArt(), fw: 3, fh: 1, wall: true, lift: 3, solid: false, es: 'la pizarra', de: 'die Tafel', sign: 'menu' },
  ventana: { art: () => windowInArt(), fw: 2, fh: 1, wall: true, lift: 4, solid: false, es: 'la ventana', de: 'das Fenster' },
  cuadro: { art: () => pictureArt(), fw: 1, fh: 1, wall: true, lift: 13, solid: false, es: 'el cuadro', de: 'das Bild' },
  mesa: { art: () => cafeTableArt(), fw: 1, fh: 1, es: 'la mesa', de: 'der Tisch', sh: [6, 2] },
  silla: { art: () => chairArt(), fw: 1, fh: 1, es: 'la silla', de: 'der Stuhl', sh: [5, 2] },
  planta: { art: () => plantArt(), fw: 1, fh: 1, es: 'la planta', de: 'die Pflanze', sh: [6, 2] },
  nevera: { art: () => fridgeArt(), fw: 1, fh: 1, es: 'la nevera', de: 'der Kühlschrank' }
};

// ---------- Gebäude ----------
// Tür: Kachel (relativ) und was passiert (enter: Zielkarte, sonst Schild-Text)
const BUILDINGS = {
  cafe: { kind: 'cafe', es: 'el Café El Rincón', de: 'das Café El Rincón', door: [4], enter: { map: 'cafe', tx: 6, ty: 9, dir: 2 } },
  super: { kind: 'super', es: 'el supermercado', de: 'der Supermarkt', door: [4, 5], sign: 'super' },
  library: { kind: 'library', es: 'la biblioteca', de: 'die Bibliothek', door: [5, 6], sign: 'biblioteca' },
  cinema: { kind: 'cinema', es: 'el cine', de: 'das Kino', door: [3], sign: 'cine', frames: 2, fps: 2 },
  home: { kind: 'home', es: 'tu casa', de: 'dein Zuhause', door: [3], sign: 'casa' },
  house: { kind: 'house', es: 'una casa', de: 'ein Haus', sign: 'vecinos' }
};

// ---------- Karten ----------
function buildTown() {
  const W = 48, H = 36;
  const m = Array.from({ length: H }, () => Array(W).fill('s'));
  const F = (ch, x, y, w, h) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (m[j] && m[j][i] !== undefined) m[j][i] = ch; };
  F('c', 1, 18, 46, 2); // Calle Mayor
  F('c', 22, 1, 2, 34); // Calle de las Flores
  F('z', 9, 18, 2, 2); F('z', 33, 18, 2, 2); F('Z', 22, 8, 2, 2); F('Z', 22, 26, 2, 2);
  // Parque de los Niños (NW)
  F('g', 1, 7, 10, 9); F('d', 1, 11, 10, 1); F('d', 5, 12, 2, 4); F('f', 2, 8, 3, 2); F('f', 7, 8, 3, 2);
  // Plaza
  F('p', 25, 6, 22, 10);
  // Jardín de los vecinos (SW)
  F('g', 1, 29, 21, 6); F('d', 1, 31, 21, 1); F('d', 9, 29, 2, 2); F('f', 3, 33, 4, 1); F('f', 14, 33, 4, 1); F('f', 2, 29, 3, 1);
  // Parque del Sur (SE)
  F('g', 25, 28, 22, 7); F('d', 25, 31, 22, 1); F('d', 30, 28, 2, 3); F('f', 38, 29, 4, 1); F('f', 33, 33, 6, 1);
  // Ränder
  F('h', 0, 0, W, 1); F('h', 0, H - 1, W, 1); F('h', 0, 0, 1, H); F('h', W - 1, 0, 1, H);
  F('h', 11, 1, 1, 6); F('h', 39, 1, 1, 5); F('h', 36, 21, 2, 3);
  return {
    id: 'town', w: W, h: H, tiles: m, edge: 'h', title: 'Mi barrio', titleDe: 'Mein Viertel', outdoor: true,
    solidTiles: 'hf',
    buildings: [
      ['house', 1, 1, 10, 6, 3], ['house', 12, 1, 9, 6, 8], ['cafe', 13, 10, 8, 5],
      ['library', 27, 1, 12, 5], ['cinema', 40, 1, 7, 5],
      ['home', 2, 21, 7, 7], ['house', 11, 21, 9, 6, 21], ['super', 26, 21, 10, 5], ['house', 38, 21, 9, 6, 17]
    ],
    props: [
      ['fuente', 34, 9],
      ['banco', 28, 13], ['banco', 40, 13], ['banco', 8, 13], ['banco', 12, 32], ['banco', 30, 30], ['banco', 41, 32],
      ['naranjo', 21, 2, 1], ['naranjo', 21, 13, 2], ['naranjo', 25, 3, 3], ['naranjo', 26, 7, 4], ['naranjo', 45, 7, 5], ['naranjo', 26, 14, 6], ['naranjo', 45, 14, 7],
      ['naranjo', 3, 16, 8], ['naranjo', 20, 16, 9],
      ['arbol', 1, 7, 1], ['arbol', 10, 15, 2], ['arbol', 1, 14, 3], ['arbol', 2, 34, 4], ['arbol', 20, 34, 5], ['arbol', 26, 28, 6], ['arbol', 45, 28, 7], ['arbol', 36, 34, 8], ['arbol', 26, 34, 9],
      ['arbusto', 10, 8, 1], ['arbusto', 6, 30, 2], ['arbusto', 17, 30, 3], ['arbusto', 44, 30, 4], ['arbusto', 28, 33, 5], ['arbusto', 1, 9, 6],
      ['farola', 12, 17], ['farola', 28, 17], ['farola', 38, 17], ['farola', 45, 17], ['farola', 29, 7], ['farola', 42, 7], ['farola', 8, 28], ['farola', 37, 27],
      ['maceta', 15, 15, 0], ['maceta', 18, 15, 1], ['maceta', 31, 6, 2], ['maceta', 34, 6, 0], ['maceta', 6, 28, 1], ['maceta', 4, 28, 2],
      ['papelera', 30, 13], ['papelera', 36, 16], ['papelera', 33, 30],
      ['buzon', 24, 16], ['parada', 44, 20], ['bici', 36, 26],
      ['terraza', 13, 15], ['terraza', 19, 15],
      ['naranjas', 27, 26], ['manzanas', 28, 26], ['limones', 34, 26],
      ['senalMayor', 21, 17], ['senalFlores', 24, 20],
      ['gato', 10, 22], ['balon', 8, 12]
    ],
    areas: [
      [25, 6, 22, 10, 'Plaza de la Fuente', 'Brunnenplatz'],
      [1, 7, 10, 9, 'Parque de los Niños', 'Kinderpark'],
      [1, 28, 21, 7, 'Jardín de los Vecinos', 'Garten der Nachbarn'],
      [25, 27, 22, 8, 'Parque del Sur', 'Südpark'],
      [1, 16, 46, 5, 'Calle Mayor', 'Hauptstraße'],
      [20, 1, 6, 34, 'Calle de las Flores', 'Blumenstraße']
    ],
    npcs: ['rosa', 'leo'],
    pigeons: [[31, 12], [32, 13], [30, 14], [33, 14], [32, 12]]
  };
}
function buildCafe() {
  const rows = [
    '##############',
    '#UUUUUUUUUUUU#',
    '#LLLLLLLLLLLL#',
    '#WWWWWWWWWWWW#',
    '#WWWWWWWWWWWW#',
    '#KKKKKKKKKKKK#',
    '#KKKKKKKKKKKK#',
    '#KKKKKKKKKKKK#',
    '#KKKKKKKKKKKK#',
    '#KKKKKKKKKKKK#',
    '######DD######'
  ];
  return {
    id: 'cafe', w: 14, h: 11, tiles: rows.map(r => r.split('')), edge: '#', title: 'Café El Rincón', titleDe: 'Café „Die Ecke"', outdoor: false,
    solidTiles: '#UL',
    exits: [{ tx: 6, ty: 10, to: { map: 'town', tx: 17, ty: 15, dir: 0 } }, { tx: 7, ty: 10, to: { map: 'town', tx: 17, ty: 15, dir: 0 } }],
    buildings: [],
    props: [
      ['mostrador', 1, 4], ['vitrina', 1, 4], ['cafetera', 6, 4], ['caja', 8, 4],
      ['nevera', 9, 3],
      ['estanteria', 1, 2], ['pizarra', 5, 2], ['ventana', 9, 2], ['ventana', 11, 2], ['cuadro', 4, 2],
      ['mesa', 10, 6], ['silla', 9, 6], ['silla', 11, 6], ['mesa', 3, 7], ['silla', 2, 7], ['silla', 4, 7],
      ['mesa', 11, 9], ['silla', 12, 9], ['planta', 12, 3], ['planta', 1, 9], ['mesa', 7, 7], ['silla', 8, 7]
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
    look: { skin: SKIN[1], hair: HAIR.brown, style: 'bun', shirt: '#f1ede4', pants: '#3a3a44', apron: '#2f6b4f' },
    map: 'cafe', tx: 4, ty: 3, dir: 0, reach: 2.7, voice: { pitch: 1.15, female: true }, dlg: 'marta'
  },
  ernesto: {
    name: 'Ernesto', role: 'vecino', roleDe: 'Nachbar', place: 'Café El Rincón', mood: 'tranquilo', moodDe: 'ruhig',
    look: { skin: SKIN[1], hair: HAIR.gray, style: 'bald', shirt: '#9c8a6a', pants: '#5b4a3a', glasses: true, beard: HAIR.gray, paper: true },
    map: 'cafe', tx: 10, ty: 5, dir: 0, reach: 1.9, voice: { pitch: 0.8 }, dlg: 'ernesto'
  },
  rosa: {
    name: 'Rosa', role: 'vecina', roleDe: 'Nachbarin', place: 'Plaza de la Fuente', mood: 'alegre', moodDe: 'fröhlich',
    look: { skin: SKIN[0], hair: HAIR.white, style: 'curly', shirt: '#4a74b5', dress: true, shoes: '#5a3a2a' },
    map: 'town', tx: 30, ty: 12, dir: 0, reach: 1.7, voice: { pitch: 1.0, female: true }, dlg: 'rosa'
  },
  leo: {
    name: 'Leo', role: 'niño', roleDe: 'Kind', place: 'Parque de los Niños', mood: 'con energía', moodDe: 'voller Energie',
    look: { skin: SKIN[2], hair: HAIR.black, style: 'short', shirt: '#e8742f', pants: '#3f62a0' },
    map: 'town', tx: 7, ty: 12, dir: 0, reach: 1.7, voice: { pitch: 1.45 }, dlg: 'leo'
  }
};
const PLAYER_LOOKS = [
  { skin: SKIN[0], hair: HAIR.brown, style: 'short', shirt: '#3d6fb6', pants: '#3b3f58' },
  { skin: SKIN[1], hair: HAIR.black, style: 'long', shirt: '#c8463c', pants: '#2f3348' },
  { skin: SKIN[2], hair: HAIR.black, style: 'curly', shirt: '#e3b23c', pants: '#4a3b2f' },
  { skin: SKIN[0], hair: HAIR.blond, style: 'bob', shirt: '#4e9a5e', pants: '#384a6b' },
  { skin: SKIN[3], hair: HAIR.black, style: 'short', shirt: '#efeae0', pants: '#5b4a3a' },
  { skin: SKIN[1], hair: HAIR.red, style: 'pony', shirt: '#7a5ba8', pants: '#2f3348' }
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

// ---------- Schilder & Texte ----------
const SIGNS = {
  super: { title: 'Supermercado', lines: [['El supermercado está cerrado por reformas.', 'Der Supermarkt ist wegen Umbau geschlossen.'], ['Abrimos pronto. ¡Hasta pronto!', 'Wir öffnen bald. Bis bald!']] },
  biblioteca: { title: 'Biblioteca', lines: [['La biblioteca está cerrada. Abre muy pronto.', 'Die Bibliothek ist geschlossen. Sie öffnet sehr bald.']] },
  cine: { title: 'Cine', lines: [['El cine está cerrado.', 'Das Kino ist geschlossen.'], ['Próximamente: películas en español para todos los niveles.', 'Demnächst: Filme auf Spanisch für alle Niveaus.']] },
  casa: { title: 'Calle de las Flores, 7', lines: [['Tu casa. Todavía no tienes las llaves.', 'Dein Zuhause. Du hast noch keine Schlüssel.']] },
  vecinos: { title: 'Una casa', lines: [['Aquí vive una familia. La puerta está cerrada.', 'Hier wohnt eine Familie. Die Tür ist geschlossen.']] },
  calleMayor: { title: 'Calle Mayor', lines: [['Calle Mayor', 'Hauptstraße']] },
  calleFlores: { title: 'Calle de las Flores', lines: [['Calle de las Flores', 'Blumenstraße']] },
  parada: { title: 'Parada de autobús', lines: [['Línea 3: Centro – Playa.', 'Linie 3: Zentrum – Strand.'], ['El próximo autobús llega en cinco minutos.', 'Der nächste Bus kommt in fünf Minuten.']] },
  menu: { title: 'Menú', lines: MENU.map(m => [cap(m.es) + ': ' + m.p, m.de + ': ' + m.p]) }
};
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

// ---------- Missionen ----------
const QUESTS = {
  cafe: { es: 'Ve al Café El Rincón y pide algo.', de: 'Geh ins Café El Rincón und bestell etwas.' },
  vecinos: { es: 'Conoce a los vecinos del barrio.', de: 'Lerne die Nachbarn im Viertel kennen.', count: () => ['marta', 'ernesto', 'rosa', 'leo'].filter(k => S.mem[k] && S.mem[k].met).length, total: 4 },
  libre: { es: 'Explora el barrio. ¡Pronto abren más lugares!', de: 'Erkunde das Viertel. Bald öffnen weitere Orte!' }
};

// ---------- Dialoge ----------
// Platzhalter: {name}, {saludo}/{Saludo}, [o|a] (Anrede), {order}, {price}, {last}
const DIALOGS = {
  intro: {
    start: () => 'i1',
    nodes: {
      i1: { s: '¡Bienvenid[o|a] a tu nuevo barrio, {name}!', d: 'Willkommen in deinem neuen Viertel, {name}!', go: 'i2' },
      i2: { s: 'Tu casa está en la Calle de las Flores. El Café El Rincón está muy cerca.', d: 'Dein Zuhause ist in der Calle de las Flores. Das Café El Rincón ist ganz in der Nähe.', end: true }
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
      r4: { s: 'El Café El Rincón está al otro lado de la calle, en la esquina. ¡Su café es muy bueno!', d: 'Das Café El Rincón ist auf der anderen Straßenseite, an der Ecke. Der Kaffee dort ist sehr gut!', go: 'r5' },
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
