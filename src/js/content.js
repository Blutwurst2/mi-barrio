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
  nevera: { art: () => fridgeArt(), fw: 1, fh: 1, es: 'la nevera', de: 'der Kühlschrank' },
  // Supermarkt (Variante = Regal aus SECTIONS; es/de/shop dürfen Funktionen der Variante sein)
  gondola: { art: v => gondolaArt(v), fw: 3, fh: 1, es: v => SECTIONS[v].es, de: v => SECTIONS[v].de, shop: v => v, verb: 'Comprar', sh: [24, 3] },
  promo: { art: () => promoArt(), fw: 3, fh: 1, es: 'las ofertas', de: 'die Angebote', shop: 'ofertas', verb: 'Comprar', sh: [24, 3] },
  cooler: { art: v => coolerArt(v), fw: 3, fh: 1, es: v => SECTIONS[v].es, de: v => SECTIONS[v].de, shop: v => v, verb: 'Comprar' },
  freezer: { art: v => freezerArt(v), fw: 3, fh: 1, es: 'el congelador', de: 'die Tiefkühltruhe', shop: v => v, verb: 'Comprar' },
  fruitStand: { art: v => fruitStandArt(v), fw: 3, fh: 1, es: v => SECTIONS[v].es, de: v => SECTIONS[v].de, shop: v => v, verb: 'Comprar', sh: [24, 3] },
  checkout: { art: () => checkoutArt(), fw: 3, fh: 1, es: 'la caja', de: 'die Kasse', sh: [24, 3] },
  deli: { art: () => deliArt(6), fw: 6, fh: 1, es: 'la charcutería', de: 'die Frischetheke (Wurst und Käse)' },
  balanza: { art: () => scaleArt(), fw: 1, fh: 1, lift: 27, solid: false, es: 'la balanza', de: 'die Waage', onCounter: true },
  jamones: { art: () => hamsArt(), fw: 3, fh: 1, wall: true, lift: 2, solid: false, es: 'los jamones', de: 'die Schinken' },
  preciosDeli: { art: () => deliBoardArt(), fw: 3, fh: 1, wall: true, lift: 2, solid: false, es: 'la tabla de precios', de: 'die Preistafel', sign: 'charcuteria' },
  reloj: { art: () => clockArt(), fw: 1, fh: 1, wall: true, lift: 2, solid: false, es: 'el reloj', de: 'die Uhr', sign: 'reloj' },
  cartelOfertas: { art: () => posterArt(), fw: 2, fh: 1, wall: true, lift: 2, solid: false, es: 'el cartel de ofertas', de: 'das Angebotsplakat', sign: 'ofertas' },
  pizarraOfertas: { art: () => chalkArt(), fw: 1, fh: 1, es: 'la pizarra de ofertas', de: 'die Angebotstafel', sign: 'ofertas', sh: [6, 2] },
  cestas: { art: () => basketsArt(), fw: 1, fh: 1, es: 'las cestas', de: 'die Einkaufskörbe', sh: [7, 2] },
  pasillo: { art: v => aisleSignArt(v), fw: 1, fh: 1, lift: 30, solid: false, hang: true, es: v => 'el pasillo ' + numES(v), de: v => 'Gang ' + v, sign: v => 'pasillo' + v },
  // Bibliothek
  libShelf: { art: v => libShelfArt(v), fw: 3, fh: 1, wall: true, solid: false, reach: 1.8, es: v => v === 'mis' ? 'mis textos' : 'los libros de nivel ' + v, de: v => v === 'mis' ? 'meine Texte (eigenes Regal)' : 'die Bücher für Niveau ' + v, lib: v => v, verb: 'Leer' },
  mesaLect: { art: v => readTableArt(v), fw: 2, fh: 1, es: 'la mesa de lectura', de: 'der Lesetisch', sh: [16, 3] },
  sillon: { art: v => armchairArt(v), fw: 1, fh: 1, es: 'el sillón', de: 'der Sessel', sh: [9, 2] },
  lampara: { art: () => floorLampArt(), fw: 1, fh: 1, es: 'la lámpara', de: 'die Lampe', sh: [5, 2] },
  mesita: { art: () => sideTableArt(), fw: 1, fh: 1, es: 'la mesita', de: 'das Tischchen', sh: [7, 2] },
  musica: { art: () => musicCabArt(), fw: 4, fh: 1, es: 'la música', de: 'die Musik – Liedtexte zum Mitlesen', lib: 'musica', verb: 'Escuchar', reach: 1.9, sh: [30, 3] },
  revistero: { art: () => newsRackArt(), fw: 1, fh: 1, es: 'los periódicos', de: 'die Zeitungen', lib: 'prensa', verb: 'Leer', sh: [9, 2] },
  mostradorBib: { art: () => libDeskArt(5), fw: 5, fh: 1, es: 'el mostrador de préstamo', de: 'die Ausleihtheke' },
  ordenador: { art: () => libPcArt(), fw: 1, fh: 1, lift: 26, solid: false, onCounter: true, es: 'el ordenador', de: 'der Computer' },
  librosPila: { art: () => libStackArt(), fw: 1, fh: 1, lift: 26, solid: false, onCounter: true, es: 'una pila de libros', de: 'ein Bücherstapel' },
  globo: { art: () => globeArt(), fw: 1, fh: 1, es: 'el globo terráqueo', de: 'der Globus', sh: [6, 2] },
  tablon: { art: () => corkBoardArt(), fw: 2, fh: 1, wall: true, lift: 8, solid: false, es: 'el tablón de anuncios', de: 'die Pinnwand', sign: 'tablonBib' },
  relojBib: { art: () => clockArt(), fw: 1, fh: 1, wall: true, lift: 10, solid: false, es: 'el reloj', de: 'die Uhr', sign: 'reloj' },
  // Kino
  pantalla: { art: () => pantallaArt(), fw: 16, fh: 1, wall: true, lift: 2, solid: false, es: 'la pantalla', de: 'die Leinwand', cine: 'sala', verb: 'Ver la película', reach: 4.5 },
  butacas: { art: () => butacasArt(), fw: 4, fh: 1, es: 'las butacas', de: 'die Kinosessel', cine: 'sala', verb: 'Sentarse', reach: 1.6, sh: [30, 2] },
  taquilla: { art: () => taquillaArt(), fw: 5, fh: 1, es: 'la taquilla', de: 'die Kinokasse', sh: [38, 3] },
  barCine: { art: () => barCineArt(), fw: 6, fh: 1, es: 'el bar', de: 'die Bar (Popcorn und Getränke)', sh: [46, 3] },
  palomera: { art: () => palomeraArt(), fw: 2, fh: 1, lift: 24, solid: false, onCounter: true, es: 'la máquina de palomitas', de: 'die Popcornmaschine' },
  refrescos: { art: () => refrescosArt(), fw: 2, fh: 1, lift: 24, solid: false, onCounter: true, es: 'los refrescos', de: 'die Erfrischungsgetränke' },
  cartelera: { art: () => carteleraArt(), fw: 1, fh: 1, es: 'la cartelera', de: 'das Kinoprogramm', sign: 'cartelera', sh: [7, 2] },
  carteleraIn: { art: () => carteleraInArt(), fw: 4, fh: 1, wall: true, lift: 4, solid: false, es: 'la cartelera', de: 'das Kinoprogramm', sign: 'cartelera' },
  pizarraBar: { art: () => boardArt(), fw: 3, fh: 1, wall: true, lift: 4, solid: false, es: 'la pizarra del bar', de: 'die Preistafel der Bar', sign: 'barCine' },
  posterCine: { art: v => posterCineArt(v), fw: 1, fh: 1, wall: true, lift: 6, solid: false, es: v => 'el cartel de «' + FILMS[v].title + '»', de: v => 'das Plakat zu „' + FILMS[v].titleDe + '"', cine: v => 'poster:' + FILMS[v].id, verb: 'Mirar', reach: 3.5 },
  videoteca: { art: () => videotecaArt(), fw: 3, fh: 1, es: 'la videoteca', de: 'die Videothek – Filme nochmal sehen, eigene Videos', cine: 'videoteca', verb: 'Ver vídeos', reach: 1.8, sh: [24, 3] },
  cordon: { art: () => cordonArt(), fw: 2, fh: 1, es: 'el cordón', de: 'die Absperrkordel', sh: [14, 2] },
  rotuloSala: { art: () => rotuloSalaArt(), fw: 2, fh: 1, lift: 22, solid: false, hang: true, es: 'la sala', de: 'der Kinosaal' },
  aplique: { art: () => apliqueArt(), fw: 1, fh: 1, wall: true, lift: 12, solid: false, es: 'la lámpara', de: 'die Wandlampe' }
};

// ---------- Gebäude ----------
// enter: Zielkarte · sonst Schild-Text an der Tür
const BUILDINGS = {
  cafe: { kind: 'cafe', es: 'el Café El Rincón', de: 'das Café El Rincón', enter: { map: 'cafe', tx: 7, ty: 10, dir: 2 } },
  super: { kind: 'super', es: 'el supermercado', de: 'der Supermarkt', enter: { map: 'super', tx: 9, ty: 14, dir: 2 } },
  library: { kind: 'library', es: 'la biblioteca', de: 'die Bibliothek', enter: { map: 'biblio', tx: 10, ty: 14, dir: 2 } },
  cinema: { kind: 'cinema', es: 'el Cine Avenida', de: 'das Kino „Avenida"', sign: 'cine', fps: 2, enter: { map: 'cine', tx: 9, ty: 14, dir: 2 } },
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
      ['buzon', 33, 9], ['papelera', 35, 9], ['parada', 47, 8], ['cartelera', 37, 8], ['cartelera', 42, 8],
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
// Supermarkt: vier Gänge (Pasillo 1 vorne bis 4 hinten), Frischetheke hinten rechts, Kasse vorne rechts
function buildSuper() {
  const W = 20, H = 16, rows = [];
  for (let y = 0; y < H; y++) {
    let r = '';
    for (let x = 0; x < W; x++) r += (y === 0 || x === 0 || x === W - 1) ? '#' : y <= 2 ? 'V' : y === H - 1 ? (x === 9 || x === 10 ? 'D' : '#') : 'X';
    rows.push(r);
  }
  return {
    id: 'super', w: W, h: H, tiles: rows.map(r => r.split('')), edge: '#', title: 'Supermercado', titleDe: 'Supermarkt', outdoor: false,
    solidTiles: '#V',
    exits: [9, 10].map(tx => ({ tx, ty: H - 1, to: { map: 'town', tx: tx + 19, ty: 31, dir: 0 } })),
    buildings: [],
    props: [
      // Gang 4: Kühlregale, Tiefkühltruhe, Frischetheke
      ['cooler', 1, 3, 'lacteos'], ['cooler', 4, 3, 'bebidas1'], ['cooler', 7, 3, 'bebidas2'], ['freezer', 10, 3, 'congelados'],
      ['reloj', 10, 1], ['cartelOfertas', 11, 1],
      ['deli', 13, 4], ['balanza', 17, 4], ['jamones', 13, 2], ['preciosDeli', 16, 2],
      // Gang 3 und 2: Regale links und rechts vom Mittelgang
      ['gondola', 2, 6, 'despensa1'], ['gondola', 5, 6, 'despensa2'], ['gondola', 11, 6, 'mascotas'], ['gondola', 14, 6, 'hogar'],
      ['gondola', 2, 9, 'pan'], ['gondola', 5, 9, 'huevos'], ['gondola', 11, 9, 'desayuno'], ['promo', 14, 9],
      // Gang 1: Obst und Gemüse · Kasse · Eingang
      ['fruitStand', 2, 12, 'fruta'], ['fruitStand', 5, 12, 'verdura'], ['checkout', 14, 12],
      ['pizarraOfertas', 8, 14], ['cestas', 11, 14], ['planta', 1, 14], ['planta', 18, 14],
      // Hängeschilder über dem Mittelgang
      ['pasillo', 9, 13, 1], ['pasillo', 9, 10, 2], ['pasillo', 9, 7, 3], ['pasillo', 9, 5, 4]
    ],
    areas: [
      [7, 13, 5, 2, 'Entrada', 'Eingang'],
      [1, 3, 12, 3, 'Pasillo 4: lácteos y bebidas', 'Gang 4: Milchprodukte und Getränke'],
      [13, 3, 6, 3, 'Charcutería', 'Frischetheke'],
      [1, 6, 18, 3, 'Pasillo 3: despensa y mascotas', 'Gang 3: Vorräte und Tierbedarf'],
      [1, 9, 18, 3, 'Pasillo 2: pan y desayuno', 'Gang 2: Brot und Frühstück'],
      [1, 12, 9, 3, 'Pasillo 1: fruta y verdura', 'Gang 1: Obst und Gemüse'],
      [10, 12, 9, 3, 'Caja', 'Kasse']
    ],
    npcs: ['pilar', 'javier', 'paco']
  };
}
// Bibliothek: Regale nach Niveau an der Rückwand, Lesetische, Leseecke, Ausleihtheke vorne rechts
function buildBiblio() {
  const W = 22, H = 16, rows = [];
  for (let y = 0; y < H; y++) {
    let r = '';
    for (let x = 0; x < W; x++) r += (y === 0 || x === 0 || x === W - 1) ? '#' : y <= 3 ? 'Y' : y === 4 ? 'Q' : y === H - 1 ? (x === 10 || x === 11 ? 'D' : '#') : (x >= 15 && x <= 20 && y >= 6 && y <= 9) ? 'R' : 'H';
    rows.push(r);
  }
  return {
    id: 'biblio', w: W, h: H, tiles: rows.map(r => r.split('')), edge: '#', title: 'Biblioteca Municipal', titleDe: 'Stadtbibliothek', outdoor: false,
    solidTiles: '#YQ',
    exits: [10, 11].map(tx => ({ tx, ty: H - 1, to: { map: 'town', tx: tx + 19, ty: 8, dir: 0 } })),
    buildings: [],
    props: [
      // Rückwand: Regale A1–B2, Fenster, Pinnwand, Uhr, eigenes Regal
      ['libShelf', 1, 4, 'A1'], ['libShelf', 4, 4, 'A2'], ['libShelf', 7, 4, 'B1'], ['libShelf', 10, 4, 'B2'],
      ['ventana', 13, 3], ['tablon', 15, 3], ['relojBib', 17, 3], ['libShelf', 18, 4, 'mis'],
      // Lesetische
      ['silla', 2, 8], ['mesaLect', 3, 8, 0], ['silla', 5, 8], ['silla', 7, 8], ['mesaLect', 8, 8, 1], ['silla', 10, 8],
      ['silla', 2, 11], ['mesaLect', 3, 11, 1], ['silla', 5, 11], ['silla', 9, 10], ['mesaLect', 8, 11, 0], ['silla', 10, 11],
      ['globo', 13, 7],
      // Leseecke
      ['lampara', 15, 6], ['sillon', 16, 7, 0], ['mesita', 17, 7], ['sillon', 18, 7, 1], ['revistero', 20, 7], ['macetaG', 20, 9, 3],
      // Ausleihe
      ['mostradorBib', 14, 12], ['ordenador', 15, 12], ['librosPila', 17, 12],
      ['planta', 1, 14], ['planta', 20, 14],
      // Musikecke vorne links
      ['musica', 3, 14]
    ],
    areas: [
      [1, 12, 8, 3, 'Rincón de música', 'Musikecke'],
      [15, 5, 6, 5, 'Rincón de lectura', 'Leseecke'],
      [13, 11, 8, 4, 'Préstamo', 'Ausleihe']
    ],
    npcs: ['carmen', 'lucia']
  };
}
// Kino: Saal hinten (Leinwand, Sitzreihen mit Mittelgang), Foyer vorne mit Kasse (links) und Bar (rechts)
function buildCine() {
  const W = 20, H = 16, rows = [];
  for (let y = 0; y < H; y++) {
    let r = '';
    for (let x = 0; x < W; x++) {
      const door = x === 9 || x === 10;
      r += (y === 0 || x === 0 || x === W - 1) ? '#' : y <= 2 ? 'M' : y <= 6 ? 'J' : y <= 8 ? (door ? (y === 7 ? 'J' : 'N') : 'M') : y === H - 1 ? (door ? 'D' : '#') : 'N';
    }
    rows.push(r);
  }
  return {
    id: 'cine', w: W, h: H, tiles: rows.map(r => r.split('')), edge: '#', title: 'Cine Avenida', titleDe: 'Kino „Avenida"', outdoor: false,
    solidTiles: '#M',
    exits: [9, 10].map(tx => ({ tx, ty: H - 1, to: { map: 'town', tx: tx + 30, ty: 8, dir: 0 } })),
    buildings: [],
    props: [
      // Saal: Leinwand, vier Blöcke mit Sesseln, Mittelgang
      ['pantalla', 2, 2],
      ['butacas', 1, 3], ['butacas', 5, 3], ['butacas', 11, 3], ['butacas', 15, 3],
      ['butacas', 1, 5], ['butacas', 5, 5], ['butacas', 11, 5], ['butacas', 15, 5],
      // Trennwand: Programm, Plakate, Lampen, Schild über der Tür
      ['carteleraIn', 1, 8], ['posterCine', 5, 8, 0], ['posterCine', 7, 8, 2], ['aplique', 8, 7], ['rotuloSala', 9, 7], ['aplique', 11, 7],
      ['posterCine', 12, 8, 5], ['posterCine', 14, 8, 7], ['pizarraBar', 15, 8],
      // Foyer: Kasse, Bar, Videothek
      ['taquilla', 1, 11], ['cordon', 6, 12],
      ['barCine', 13, 11], ['palomera', 13, 11], ['refrescos', 16, 11],
      ['videoteca', 1, 14], ['macetaG', 18, 14, 2], ['macetaG', 12, 14, 1]
    ],
    areas: [
      [1, 1, 18, 6, 'Sala', 'Kinosaal'],
      [1, 9, 7, 4, 'Taquilla', 'Kinokasse'],
      [12, 9, 7, 4, 'Bar', 'Bar'],
      [1, 7, 18, 8, 'Vestíbulo', 'Foyer']
    ],
    npcs: ['nacho', 'sole', 'alvaro']
  };
}
const MAP_DEFS = { town: buildTown, cafe: buildCafe, super: buildSuper, biblio: buildBiblio, cine: buildCine };

// ---------- Stadtkarte ----------
// Orte auf dem Stadtplan: Gebäude (über die Tür) oder Bereich (Zielkachel go)
const PLACES = [
  { id: 'cafe', es: 'el Café El Rincón', short: 'Café', de: 'das Café „Die Ecke"', bld: 'cafe', map: 'cafe', kind: 'b' },
  { id: 'super', es: 'el supermercado', short: 'Supermercado', de: 'der Supermarkt', bld: 'super', map: 'super', kind: 'b' },
  { id: 'biblioteca', es: 'la biblioteca', short: 'Biblioteca', de: 'die Bibliothek', bld: 'library', map: 'biblio', kind: 'b' },
  { id: 'cine', es: 'el Cine Avenida', short: 'Cine', de: 'das Kino „Avenida"', bld: 'cinema', map: 'cine', kind: 'b' },
  { id: 'casa', es: 'tu casa', short: 'Tu casa', de: 'dein Zuhause', bld: 'home', kind: 'h', soon: 'Deine Wohnung kommt in Block 7.' },
  { id: 'plaza', es: 'la Plaza de la Fuente', short: 'Plaza', de: 'der Brunnenplatz', go: [38, 21], kind: 'a' },
  { id: 'parque', es: 'el Parque de los Niños', short: 'Parque', de: 'der Kinderpark', go: [10, 17], kind: 'a' },
  { id: 'jardin', es: 'el Jardín de los Vecinos', short: 'Jardín', de: 'der Garten der Nachbarn', go: [11, 39], kind: 'a' },
  { id: 'sur', es: 'el Parque del Sur', short: 'Parque del Sur', de: 'der Südpark', go: [37, 39], kind: 'a' }
];
// Straßennamen: [es, de, x, y (Kacheln, Mitte), senkrecht]
const STREETS = [['Calle Mayor', 'Hauptstraße', 7, 11, false], ['Calle de las Flores', 'Blumenstraße', 9, 34, false], ['Calle del Sol', 'Sonnenstraße', 23, 4, true]];
// Wer wohnt/arbeitet wo (für die Karte)
const PLACE_NPCS = { cafe: ['marta', 'ernesto'], super: ['pilar', 'javier', 'paco'], biblioteca: ['carmen', 'lucia'], cine: ['nacho', 'sole', 'alvaro'] };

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
  },
  pilar: {
    name: 'Pilar', role: 'cajera', roleDe: 'Kassiererin', place: 'Supermercado', mood: 'amable', moodDe: 'freundlich',
    look: { skin: SKIN[1], hair: HAIR.black, hairStyle: 'pony', top: '#2f7a52', pants: '#33363f', glasses: true },
    map: 'super', tx: 17, ty: 12, dir: 0, reach: 2.2, voice: { pitch: 1.05, female: true }, dlg: 'pilar'
  },
  javier: {
    name: 'Javier', role: 'empleado', roleDe: 'Angestellter', place: 'Supermercado', mood: 'ocupado', moodDe: 'beschäftigt',
    look: { skin: SKIN[2], hair: HAIR.chestnut, hairStyle: 'short', top: '#2f7a52', pants: '#3b3f58', beard: '#4a3020' },
    map: 'super', tx: 12, ty: 11, dir: 0, reach: 1.7, voice: { pitch: 0.95 }, dlg: 'javier'
  },
  paco: {
    name: 'Paco', role: 'charcutero', roleDe: 'Verkäufer an der Frischetheke', place: 'Supermercado', mood: 'bromista', moodDe: 'zu Späßen aufgelegt',
    look: { skin: SKIN[0], hair: HAIR.gray, hairStyle: 'bald', top: '#f4f1ea', pants: '#3a3a44', apron: '#e9e2d2', apronBib: true, beard: HAIR.gray },
    map: 'super', tx: 15, ty: 3, dir: 0, reach: 2.6, voice: { pitch: 0.85 }, dlg: 'paco'
  },
  carmen: {
    name: 'Carmen', role: 'bibliotecaria', roleDe: 'Bibliothekarin', place: 'Biblioteca', mood: 'tranquila', moodDe: 'ruhig',
    look: { skin: SKIN[0], hair: HAIR.gray, hairStyle: 'bun', top: '#6a4f7a', skirt: '#3a3a4a', shoes: '#3a2a22', glasses: true, scarf: '#c9a24a' },
    map: 'biblio', tx: 16, ty: 11, dir: 0, reach: 2.4, voice: { pitch: 0.95, female: true }, dlg: 'carmen'
  },
  lucia: {
    name: 'Lucía', role: 'estudiante', roleDe: 'Studentin', place: 'Biblioteca', mood: 'concentrada', moodDe: 'konzentriert',
    look: { skin: SKIN[2], hair: HAIR.black, hairStyle: 'long', top: '#3f6aa8', pants: '#2f3348' },
    map: 'biblio', tx: 9, ty: 10, dir: 0, sit: true, reach: 1.9, voice: { pitch: 1.2, female: true }, dlg: 'lucia'
  },
  nacho: {
    name: 'Nacho', role: 'taquillero', roleDe: 'Kartenverkäufer', place: 'Cine Avenida', mood: 'simpático', moodDe: 'sympathisch',
    look: { skin: SKIN[2], hair: HAIR.black, hairStyle: 'curly', top: '#f1ede4', pants: '#2f2f38', vest: '#8e2430' },
    map: 'cine', tx: 3, ty: 10, dir: 0, reach: 2.3, voice: { pitch: 1.05 }, dlg: 'nacho'
  },
  sole: {
    name: 'Sole', role: 'camarera', roleDe: 'Bedienung an der Bar', place: 'Cine Avenida', mood: 'alegre', moodDe: 'fröhlich',
    look: { skin: SKIN[1], hair: HAIR.red, hairStyle: 'pony', top: '#f1ede4', pants: '#2f2f38', apron: '#8e2430', apronBib: true },
    map: 'cine', tx: 15, ty: 10, dir: 0, reach: 2.3, voice: { pitch: 1.15, female: true }, dlg: 'sole'
  },
  alvaro: {
    name: 'Álvaro', role: 'cinéfilo', roleDe: 'Filmfan', place: 'Cine Avenida', mood: 'entusiasmado', moodDe: 'begeistert',
    look: { skin: SKIN[0], hair: HAIR.brown, hairStyle: 'side', top: '#2f4a7a', pants: '#3a3a44', glasses: true, scarf: '#c8442f' },
    map: 'cine', tx: 12, ty: 9, dir: 2, reach: 1.8, voice: { pitch: 0.95 }, dlg: 'alvaro'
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
  { id: 'cafe', c: 180, es: 'café con leche', de: 'Milchkaffee', deAcc: 'Einen Milchkaffee', deNom: 'Ein Milchkaffee', p: '1,80 €', pEs: 'un euro con ochenta' },
  { id: 'cortado', c: 150, es: 'cortado', de: 'Cortado (Espresso mit etwas Milch)', deAcc: 'Einen Cortado', deNom: 'Ein Cortado', p: '1,50 €', pEs: 'un euro con cincuenta' },
  { id: 'zumo', c: 250, es: 'zumo de naranja', de: 'Orangensaft', deAcc: 'Einen Orangensaft', deNom: 'Ein Orangensaft', p: '2,50 €', pEs: 'dos euros con cincuenta' },
  { id: 'te', c: 160, es: 'té verde', de: 'grüner Tee', deAcc: 'Einen grünen Tee', deNom: 'Ein grüner Tee', p: '1,60 €', pEs: 'un euro con sesenta' },
  { id: 'cruasan', c: 140, es: 'cruasán', de: 'Croissant', deAcc: 'Ein Croissant', deNom: 'Ein Croissant', p: '1,40 €', pEs: 'un euro con cuarenta' }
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
// ---------- Zahlen & Geld auf Spanisch ----------
const TENS_ES = { 30: 'treinta', 40: 'cuarenta', 50: 'cincuenta', 60: 'sesenta', 70: 'setenta', 80: 'ochenta', 90: 'noventa' };
const HUND_ES = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
function numES(n) {
  n = Math.floor(n);
  if (n < 30) return NUM_ES[n];
  if (n < 100) return TENS_ES[n - n % 10] + (n % 10 ? ' y ' + NUM_ES[n % 10] : '');
  if (n === 100) return 'cien';
  if (n < 1000) return HUND_ES[Math.floor(n / 100)] + (n % 100 ? ' ' + numES(n % 100) : '');
  return (n < 2000 ? 'mil' : numES(Math.floor(n / 1000)) + ' mil') + (n % 1000 ? ' ' + numES(n % 1000) : '');
}
// vor männlichem Substantiv: uno → un, veintiuno → veintiún („veintiún euros")
const numM = n => numES(n).replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un');
// Betrag in Cent → „dos euros con cincuenta" (so sagt man es an der Kasse)
function eurosES(c) {
  const e = Math.floor(c / 100), ct = c % 100;
  const eu = e === 1 ? 'un euro' : numM(e) + ' euros';
  if (!ct) return e ? eu : 'cero euros';
  if (!e) return ct === 1 ? 'un céntimo' : numM(ct) + ' céntimos';
  return eu + ' con ' + numES(ct);
}
const fmtEUR = c => (c < 0 ? '−' : '') + (Math.abs(c) / 100).toFixed(2).replace('.', ',') + ' €';
const START_MONEY = 1000;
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
  ofertas: () => Shop.offerSign(),
  charcuteria: () => Shop.deliSign(),
  pasillo1: () => Shop.aisleSign(1), pasillo2: () => Shop.aisleSign(2), pasillo3: () => Shop.aisleSign(3), pasillo4: () => Shop.aisleSign(4),
  reloj: () => { const d = new Date(), h = d.getHours(), m = d.getMinutes(), one = (m < 35 ? h : h + 1) % 12 === 1; return { title: 'El reloj', lines: [[(one ? 'Es ' : 'Son ') + timeES(h, m) + '.', 'Es ist ' + h + ':' + pad2(m) + ' Uhr.']] }; },
  tablonBib: {
    title: 'Tablón de anuncios', lines: [
      ['Biblioteca Municipal. Horario: de lunes a sábado, de nueve de la mañana a nueve de la noche.', 'Stadtbibliothek. Öffnungszeiten: Montag bis Samstag, von neun Uhr morgens bis neun Uhr abends.'],
      ['En la biblioteca hablamos en voz baja, por favor.', 'In der Bibliothek sprechen wir bitte leise.'],
      ['Los libros están ordenados por niveles: A1, A2, B1 y B2.', 'Die Bücher sind nach Niveaus sortiert: A1, A2, B1 und B2.'],
      ['Club de lectura: los jueves a las siete de la tarde. ¡Todos son bienvenidos!', 'Lesekreis: donnerstags um sieben Uhr abends. Alle sind willkommen!'],
      ['¿Has visto a este gato? Es gris y duerme en la Calle de las Flores. ¡No está perdido, solo es muy perezoso!', 'Hast du diese Katze gesehen? Sie ist grau und schläft in der Calle de las Flores. Sie ist nicht verloren, nur sehr faul!']
    ]
  },
  cine: { title: 'Cine Avenida', lines: [['Películas cortas en español para todos los niveles.', 'Kurze Filme auf Spanisch für alle Niveaus.']] },
  cartelera: () => ({ title: 'Cartelera · Cine Avenida', lines: FILMS.map(f => ['«' + f.title + '» (' + f.lvl + '): ' + filmTimes(f).map(([h, m]) => h + ':' + pad2(m)).join(' · '), '„' + f.titleDe + '" – ' + f.genreDe + ', Niveau ' + f.lvl]).concat([['Entrada: ' + fmtEUR(FILM_PRICE), 'Eintritt: ' + fmtEUR(FILM_PRICE)]]) }),
  barCine: () => ({ title: 'Bar del cine', lines: CINE_SNACKS.map(x => [x.name + ': ' + fmtEUR(x.c), cap(x.de) + ': ' + fmtEUR(x.c)]) }),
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
  cosas: { es: 'Descubre cinco cosas en el barrio.', de: 'Entdecke fünf Dinge im Viertel (z. B. Bank, Brunnen, Katze).', count: () => Math.min(ACT_TOTAL, Object.keys(S.acts || {}).length), total: ACT_TOTAL, next: 'deberes', doneDe: 'Du kennst dich jetzt im Viertel aus!' },
  deberes: { es: 'Ayuda a Leo con los deberes de alemán.', de: 'Hilf Leo bei seinen Deutsch-Hausaufgaben (Parque de los Niños).', count: () => Math.min(1, (S.job && S.job.total) || 0), total: 1, next: 'repasa', doneDe: 'Du hast dein erstes Geld verdient!' },
  repasa: { es: 'Repasa palabras en tu cuaderno de vocabulario.', de: 'Speichere Wörter mit „+" und übe sie im Vokabelheft.', count: () => Math.min(1, (S.srs && S.srs.sessions) || 0), total: 1, next: 'compra', doneDe: 'Deine erste Übungsrunde ist geschafft!' },
  compra: { es: 'Haz la compra para Rosa.', de: 'Erledige den Einkauf für Rosa – sie wartet auf der Plaza de la Fuente.', count: () => Math.min(1, (S.shop && S.shop.lists) || 0), total: 1, next: 'biblio', doneDe: 'Rosa ist begeistert!' },
  biblio: { es: 'Saca el carné de la biblioteca y lee un libro.', de: 'Hol dir in der Bibliothek (Calle Mayor) einen Ausweis und lies ein Buch.', count: () => Library.questCount(), total: 2, next: 'cine', doneDe: 'Dein erster Stempel im Bibliotheksausweis!' },
  cine: { es: 'Compra una entrada y mira una película.', de: 'Kauf im Cine Avenida (Calle Mayor) eine Kinokarte und schau dir einen Film an.', count: () => Cine.questCount(), total: 2, next: 'libre', doneDe: 'Dein erster Film im Cine Avenida!' },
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
          { t: 'Sí, por favor.', d: 'Ja, bitte.', go: orderGo, fx: () => { S.tmp.order = S.mem.marta.last; } },
          { t: 'No, hoy quiero otra cosa.', d: 'Nein, heute möchte ich etwas anderes.', go: 'm7b' },
          { t: 'Hoy no quiero nada, gracias.', d: 'Heute möchte ich nichts, danke.', go: 'nada' }
        ]
      },
      again2: { s: '¡Hola otra vez, {name}! ¿Qué te pongo hoy?', d: 'Hallo nochmal, {name}! Was darf ich dir heute bringen?', opts: () => menuOpts() },
      m7b: { s: 'Muy bien. ¿Qué te pongo?', d: 'Sehr gut. Was darf ich dir bringen?', opts: () => menuOpts() },
      served: { s: '¡Marchando un {order}!', d: '{orderDeNom} kommt sofort!', g: { marchando: 'kommt sofort! (Ausdruck in Bars)' }, go: 'pay' },
      // Bezahlen: Preis nur auf Spanisch – passend hinlegen oder mit Wechselgeld
      pay: {
        s: 'Aquí tienes. Son {price}.', d: 'Bitte schön. Das macht … – hör genau hin!', speak: true, pay: true,
        g: { son: 'das macht (beim Bezahlen) – von „ser"' }
      },
      payExact: { s: '¡Justo! Muchas gracias.', d: 'Passt genau ({priceDe})! Vielen Dank.', go: 'bye' },
      payChange: {
        s: 'Gracias. Me das {given}. Aquí tienes la vuelta: {change}.', d: 'Danke. Du gibst mir {givenDe}. Hier ist dein Wechselgeld: {changeDe}.',
        g: { vuelta: 'das Wechselgeld – „aquí tienes la vuelta" = hier ist dein Wechselgeld', das: 'du gibst – von „dar"' }, go: 'bye'
      },
      payShort: {
        s: 'Uy, aquí hay {given}. Faltan {missing}.', d: 'Oh, hier liegen {givenDe}. Es fehlen noch {missingDe}.', speak: true, pay: true,
        g: { faltan: 'es fehlen – von „faltar"' }
      },
      card: { s: 'Claro, sin problema. Ya está. ¡Gracias!', d: 'Klar, kein Problem. Erledigt. Danke!', go: 'bye' },
      nomoney: {
        s: 'Uy, no tienes bastante dinero. No pasa nada. Oye, Rosa busca ayuda para su nieto Leo. ¡Habla con ella!',
        d: 'Oh, du hast nicht genug Geld. Kein Problem. Sag mal, Rosa sucht Hilfe für ihren Enkel Leo. Sprich mit ihr!', end: true
      },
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
    start: () => {
      if (!(S.mem.rosa && S.mem.rosa.met)) return 'r1';
      if (!S.mem.rosa.job) return 'rj';
      const L = Shop.list();
      if (L.state === 'active') return 'rw';
      if (L.state === 'new') return 'rl';
      if (L.state === 'done') return 'rdone';
      return (S.job && S.job.total) ? 'again2' : 'again';
    },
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
      again: { s: '¡Hola, {name}! Las palomas y yo te saludamos.', d: 'Hallo, {name}! Die Tauben und ich grüßen dich.', end: true },
      again2: { s: '¡Hola, {name}! Leo dice que eres muy buen[|a] profe. ¡Gracias!', d: 'Hallo, {name}! Leo sagt, du bist ein[|e] sehr gute[r|] Lehrer[|in]. Danke!', end: true },
      rj: {
        s: '¡Hola, {name}! Oye, mi nieto Leo aprende alemán en el colegio, pero le cuesta mucho. ¿Puedes ayudarle con los deberes? Te pago, claro.',
        d: 'Hallo, {name}! Sag mal, mein Enkel Leo lernt in der Schule Deutsch, aber es fällt ihm schwer. Kannst du ihm bei den Hausaufgaben helfen? Ich bezahle dich natürlich.',
        g: { cuesta: '„le cuesta mucho" = es fällt ihm schwer – von „costar"', ayudarle: 'ihm helfen – ayudar + le' },
        opts: [
          { t: '¡Claro que sí!', d: 'Aber klar!', go: 'rj2', fx: () => { S.mem.rosa.job = true; } },
          { t: 'Ahora no tengo tiempo, lo siento.', d: 'Jetzt habe ich keine Zeit, tut mir leid.', go: 'rj3' }
        ]
      },
      rj2: { s: '¡Qué amable! Leo está en el Parque de los Niños. Te pago un euro por cada respuesta correcta.', d: 'Wie nett! Leo ist im Kinderpark. Ich zahle dir einen Euro für jede richtige Antwort.', end: true },
      rj3: { s: 'Vale, no pasa nada. ¡Otro día!', d: 'Okay, kein Problem. Ein andermal!', end: true },
      // Einkaufsliste (eine pro Tag)
      rl: {
        s: 'Oye, {name}, ¿me haces un favor? Necesito unas cosas del supermercado, pero hoy me duelen las piernas.',
        d: 'Sag mal, {name}, tust du mir einen Gefallen? Ich brauche ein paar Sachen aus dem Supermarkt, aber heute tun mir die Beine weh.',
        g: { duelen: 'tun weh – von „doler" (me duele = mir tut … weh)', haces: 'du machst – „¿me haces un favor?" = tust du mir einen Gefallen?' },
        opts: [
          { t: '¡Claro! ¿Qué necesitas?', d: 'Klar! Was brauchst du?', go: 'rl2', fx: () => Shop.listAccept() },
          { t: 'Hoy no puedo, lo siento.', d: 'Heute kann ich nicht, tut mir leid.', go: 'rl3', fx: () => Shop.listDecline() }
        ]
      },
      rl2: { s: () => 'Apunta: ' + Shop.listES() + '. Luego te devuelvo el dinero, claro.', d: () => 'Schreib auf: ' + Shop.listDe() + '. Das Geld gebe ich dir danach natürlich zurück.', showDe: true, g: { apunta: 'schreib auf – von „apuntar"', devuelvo: '(ich) gebe zurück – von „devolver"' }, go: 'rl4' },
      rl4: { s: '¡Gracias, eres un sol! En el supermercado hay de todo, y Javier te ayuda si no encuentras algo.', d: 'Danke, du bist ein Schatz! Im Supermarkt gibt es alles, und Javier hilft dir, wenn du etwas nicht findest.', g: { sol: 'die Sonne – „eres un sol" = du bist ein Schatz', encuentras: 'du findest – von „encontrar"' }, end: true, fx: () => UI.toast('Rosas Liste liegt in deiner Einkaufstasche (oben rechts).') },
      rl3: { s: 'Vale, no pasa nada. ¡Mañana te pregunto otra vez!', d: 'Okay, kein Problem. Morgen frage ich dich nochmal!', end: true },
      rw: {
        s: '¡Hola, {name}! ¿Tienes mi compra?', d: 'Hallo, {name}! Hast du meinen Einkauf?', g: { compra: 'der Einkauf – „hacer la compra" = einkaufen' },
        opts: [
          { t: 'Sí, aquí tienes.', d: 'Ja, hier, bitte.', go: () => Shop.listGo() },
          { t: '¿Qué necesitabas?', d: 'Was brauchtest du noch mal?', go: 'rlist' },
          { t: 'Todavía no. ¡Ahora voy!', d: 'Noch nicht. Ich gehe gleich!', go: 'rlater' }
        ]
      },
      rlist: { s: () => 'Necesito ' + Shop.listES() + '. ¡Gracias!', d: () => 'Ich brauche ' + Shop.listDe() + '. Danke!', end: true },
      rlater: { s: 'Vale, sin prisa. Las palomas y yo te esperamos aquí.', d: 'Okay, keine Eile. Die Tauben und ich warten hier auf dich.', end: true },
      rbad: { s: () => Shop.listBadES(), d: () => Shop.listBadDe(), g: { pedí: '(ich) bat um – von „pedir"', falta: 'fehlt – von „faltar"' }, end: true },
      rok: { fx: () => Shop.listDeliver(), s: '¡Todo perfecto! Aquí tienes {refund} de la compra y {tip} para ti. ¡Muchas gracias, {name}!', d: 'Alles perfekt! Hier hast du {refundDe} für den Einkauf und {tipDe} für dich. Vielen Dank, {name}!', speak: true, end: true },
      rdone: { s: '¡Gracias otra vez por la compra, {name}! Mañana te doy otra lista, si quieres.', d: 'Nochmal danke für den Einkauf, {name}! Morgen gebe ich dir eine neue Liste, wenn du willst.', end: true }
    }
  },
  // ---------- Supermarkt ----------
  pilar: {
    start: () => Shop.count() ? 'c1' : S_met('pilar') ? 'empty' : 'p0',
    nodes: {
      p0: {
        s: '{Saludo}. Soy Pilar, la cajera. Cuando tenga su compra, venga aquí a la caja.', d: '{SaludoDe}. Ich bin Pilar, die Kassiererin. Wenn Sie Ihren Einkauf haben, kommen Sie hier an die Kasse. (Pilar siezt dich: Im Laden sagt man „usted".)',
        g: { tenga: 'Sie haben – Höflichkeitsform (usted) von „tener"', venga: 'kommen Sie – Höflichkeitsform von „venir"', cuando: 'wenn, sobald' }, fx: () => meet('pilar'), end: true
      },
      empty: { s: 'Hola otra vez. Su cesta está vacía. ¡Coja lo que necesite!', d: 'Hallo nochmal. Ihr Korb ist leer. Nehmen Sie, was Sie brauchen!', g: { coja: 'nehmen Sie – Höflichkeitsform von „coger"', necesite: 'Sie brauchen – von „necesitar"' }, end: true },
      c1: {
        s: () => '{Saludo}. A ver: ' + Shop.cartES() + '. ¿Algo más?', d: () => '{SaludoDe}. Mal sehen: ' + Shop.cartDe() + '. Sonst noch etwas?',
        g: { ver: '„a ver" = mal sehen' }, fx: () => meet('pilar'),
        opts: [
          { t: 'No, nada más, gracias.', d: 'Nein, nichts weiter, danke.', go: 'bolsa' },
          { t: 'Sí, perdone. Me falta algo.', d: 'Ja, Entschuldigung. Mir fehlt noch etwas.', go: 'wait' }
        ]
      },
      wait: { s: 'Vale, sin prisa. Aquí le espero.', d: 'Okay, keine Eile. Ich warte hier auf Sie.', end: true },
      bolsa: {
        s: '¿Quiere una bolsa? Son diez céntimos.', d: 'Möchten Sie eine Tüte? Sie kostet zehn Cent.', g: { quiere: 'möchten Sie – Höflichkeitsform von „querer"', bolsa: 'die Tüte, die Tasche' },
        opts: [
          { t: 'Sí, por favor.', d: 'Ja, bitte.', go: () => Shop.totalGo(), fx: () => { S.tmp.bag = true; } },
          { t: 'No, gracias. Tengo bolsa.', d: 'Nein, danke. Ich habe eine Tasche.', go: () => Shop.totalGo(), fx: () => { S.tmp.bag = false; } }
        ]
      },
      total: { s: 'Son {total}.', d: 'Das macht … – hör genau hin!', speak: true, pay: true, g: { son: 'das macht (beim Bezahlen) – von „ser"' } },
      short: { s: 'Uy, son {total} y no tiene bastante dinero. ¿Quiere dejar algo?', d: 'Oh, das macht {totalDe}, und Sie haben nicht genug Geld. Möchten Sie etwas dalassen? (Öffne den Korb oben rechts und leg etwas zurück.)', g: { dejar: 'lassen, dalassen' }, end: true },
      payExact: { s: '¡Justo! Muchas gracias. Aquí tiene su tique.', d: 'Passt genau ({totalDe})! Vielen Dank. Hier ist Ihr Kassenbon.', g: { tique: 'der Kassenbon' }, fx: () => Shop.paid(), go: 'bye' },
      payChange: {
        s: 'Me da {given}. Aquí tiene el cambio: {change}. Y su tique.', d: 'Sie geben mir {givenDe}. Hier ist Ihr Wechselgeld: {changeDe}. Und Ihr Kassenbon.',
        g: { da: 'Sie geben – Höflichkeitsform von „dar"', cambio: 'das Wechselgeld (auch: „la vuelta")' }, fx: () => Shop.paid(), go: 'bye'
      },
      payShort: { s: 'Aquí hay {given}. Faltan {missing}.', d: 'Hier liegen {givenDe}. Es fehlen noch {missingDe}.', speak: true, pay: true, g: { faltan: 'es fehlen – von „faltar"' } },
      card: { s: 'Claro. Acerque la tarjeta, por favor… Ya está. Aquí tiene su tique.', d: 'Natürlich. Halten Sie bitte die Karte an das Gerät … Erledigt. Hier ist Ihr Kassenbon.', g: { acerque: 'nähern Sie / halten Sie hin – Höflichkeitsform von „acercar"' }, fx: () => Shop.paid(), go: 'bye' },
      bye: { s: 'Gracias a usted. ¡Que tenga un buen día!', d: 'Ich danke Ihnen. Einen schönen Tag noch!', g: { tenga: '„que tenga un buen día" = haben Sie einen schönen Tag' }, end: true }
    }
  },
  javier: {
    start: () => S_met('javier') ? 'j1' : 'j0',
    nodes: {
      j0: { s: '¡Hola! Soy Javier. Trabajo aquí y conozco todos los pasillos. ¿Le puedo ayudar?', d: 'Hallo! Ich bin Javier. Ich arbeite hier und kenne alle Gänge. Kann ich Ihnen helfen?', g: { pasillos: 'die Gänge – von „el pasillo"', le: 'Ihnen (usted)' }, fx: () => meet('javier'), opts: () => Shop.whereOpts() },
      j1: { s: '¡Hola otra vez! ¿Busca algo?', d: 'Hallo nochmal! Suchen Sie etwas?', g: { busca: 'suchen Sie – Höflichkeitsform von „buscar"' }, opts: () => Shop.whereOpts() },
      jw: { s: () => Shop.whereES(), d: () => Shop.whereDe(), fx: () => Shop.point(), g: { lado: '„al lado de" = neben', fondo: '„al fondo" = ganz hinten' }, go: 'j2' },
      j2: { s: '¿Algo más?', d: 'Sonst noch etwas?', opts: () => Shop.whereOpts() },
      jbye: { s: '¡De nada! Si necesita algo, aquí estoy.', d: 'Gern geschehen! Wenn Sie etwas brauchen, ich bin hier.', end: true }
    }
  },
  paco: {
    start: () => S_met('paco') ? 'd1' : 'd0',
    nodes: {
      d0: { s: '¡Buenas! Soy Paco. Aquí tiene el mejor jamón del barrio. Todo se vende al peso.', d: 'Hallo! Ich bin Paco. Hier gibt es den besten Schinken im Viertel. Alles wird nach Gewicht verkauft.', g: { peso: 'das Gewicht – „al peso" = nach Gewicht', buenas: 'kurz für „buenas tardes/días" – Hallo' }, fx: () => meet('paco'), go: 'd1' },
      d1: { s: '¿Qué le pongo?', d: 'Was darf es sein?', g: { pongo: '(ich) lege hin, gebe – „¿Qué le pongo?" = Was darf ich Ihnen geben?' }, opts: () => Shop.deliOpts() },
      d1b: { s: '¿Qué más le pongo?', d: 'Was darf es noch sein?', opts: () => Shop.deliOpts() },
      d2: { s: () => 'Muy bien, ' + PRODUCTS[S.tmp.deli].n + '. ¿Cuánto le pongo?', d: () => 'Sehr gut, ' + PRODUCTS[S.tmp.deli].deN + '. Wie viel darf es sein?', g: { cuánto: 'wie viel' }, opts: () => Shop.gramOpts() },
      d3: {
        s: () => Shop.deliES(), d: () => Shop.deliDe(),
        opts: [
          { t: 'Sí, quiero algo más.', d: 'Ja, ich möchte noch etwas.', go: 'd1b' },
          { t: 'No, nada más. Gracias.', d: 'Nein, nichts weiter. Danke.', go: 'd4' }
        ]
      },
      d4: { s: 'A usted. Lo paga todo junto en la caja.', d: 'Ich danke Ihnen. Sie bezahlen alles zusammen an der Kasse.', g: { junto: 'zusammen' }, end: true },
      dno: { s: 'Vale, ¡hasta luego!', d: 'Okay, bis später!', end: true }
    }
  },
  // ---------- Bibliothek ----------
  carmen: {
    start: () => Library.carmenStart(),
    nodes: {
      c0: {
        s: '{Saludo}. Bienvenid[o|a] a la biblioteca. Soy Carmen, la bibliotecaria. ¿En qué puedo ayudarle?', d: '{SaludoDe}. Willkommen in der Bibliothek. Ich bin Carmen, die Bibliothekarin. Womit kann ich Ihnen helfen? (Carmen siezt dich.)',
        g: { ayudarle: 'Ihnen helfen – ayudar + le (usted)', bibliotecaria: 'die Bibliothekarin' }, fx: () => meet('carmen'),
        opts: [
          { t: 'Quiero leer libros en español.', d: 'Ich möchte Bücher auf Spanisch lesen.', go: 'c1' },
          { t: 'Solo quiero mirar, gracias.', d: 'Ich möchte mich nur umsehen, danke.', go: 'cmirar' }
        ]
      },
      cmirar: { s: 'Claro, mire con calma. Para leer, necesita el carné de la biblioteca. Es gratis.', d: 'Natürlich, schauen Sie in Ruhe. Zum Lesen brauchen Sie einen Bibliotheksausweis. Er ist kostenlos.', g: { mire: 'schauen Sie – Höflichkeitsform von „mirar"', calma: 'die Ruhe – „con calma" = in Ruhe', carné: 'der Ausweis', gratis: 'kostenlos' }, end: true },
      c1: {
        s: '¡Qué bien! Primero necesita el carné de la biblioteca. Es gratis. Solo tiene que rellenar este formulario.', d: 'Wie schön! Zuerst brauchen Sie einen Bibliotheksausweis. Er ist kostenlos. Sie müssen nur dieses Formular ausfüllen.',
        g: { rellenar: 'ausfüllen', formulario: 'das Formular', carné: 'der Ausweis („el carné de biblioteca")', primero: 'zuerst' },
        opts: [
          { t: 'Vale, lo relleno ahora.', d: 'Okay, ich fülle es jetzt aus.', go: null, fx: () => { Dlg.after = () => Library.form(); } },
          { t: 'Ahora no, gracias.', d: 'Jetzt nicht, danke.', go: 'cno' }
        ]
      },
      cform: {
        s: '¡Hola otra vez! ¿Quiere hacer ahora el carné de la biblioteca?', d: 'Hallo nochmal! Möchten Sie jetzt den Bibliotheksausweis machen?', g: { quiere: 'möchten Sie – Höflichkeitsform von „querer"' },
        opts: [
          { t: 'Sí, por favor.', d: 'Ja, bitte.', go: null, fx: () => { Dlg.after = () => Library.form(); } },
          { t: 'Ahora no, gracias.', d: 'Jetzt nicht, danke.', go: 'cno' }
        ]
      },
      cno: { s: 'No pasa nada. Aquí estoy cuando quiera.', d: 'Kein Problem. Ich bin hier, wann immer Sie wollen.', g: { quiera: 'Sie wollen – Höflichkeitsform von „querer"' }, end: true },
      // nach dem Formular
      c2: { s: 'Perfecto, {name}. Aquí tiene su carné.', d: 'Perfekt, {name}. Hier ist Ihr Ausweis.', fx: () => Library.welcome(), go: 'c3' },
      c3: { s: 'Los libros están ordenados por niveles: A1, A2, B1 y B2. Usted puede empezar con el nivel {nivel}.', d: 'Die Bücher sind nach Niveaus sortiert: A1, A2, B1 und B2. Sie können mit Niveau {nivel} anfangen.', g: { ordenados: 'sortiert, geordnet – von „ordenar"', niveles: 'die Niveaus, Stufen – von „el nivel"', empezar: 'anfangen' }, go: 'c4' },
      c4: { s: 'Al final de cada libro hay unas preguntas. Si las contesta bien, le pongo un sello en el carné.', d: 'Am Ende jedes Buches gibt es ein paar Fragen. Wenn Sie sie richtig beantworten, bekommen Sie einen Stempel in Ihren Ausweis.', g: { sello: 'der Stempel', contesta: 'Sie beantworten – von „contestar"', pongo: '(ich) setze, gebe – von „poner"', las: 'sie (die Fragen)' }, go: 'c5' },
      c5: { s: 'Y con tres sellos… ¡hay una sorpresa! Buena lectura.', d: 'Und mit drei Stempeln … gibt es eine Überraschung! Viel Spaß beim Lesen.', g: { sorpresa: 'die Überraschung', lectura: 'das Lesen – „buena lectura" = viel Spaß beim Lesen' }, end: true },
      again: { s: '¡Hola otra vez, {name}! ¿Qué tal la lectura?', d: 'Hallo nochmal, {name}! Wie läuft das Lesen?', opts: () => Library.carmenOpts() },
      rec: { s: () => Library.recES(), d: () => Library.recDe(), fx: () => Library.point(), go: 'more' },
      sellos: { s: () => Library.stampsES(), d: () => Library.stampsDe(), go: 'more' },
      musica: { s: 'Sí. En el rincón de música, al lado de la entrada, hay letras de canciones con traducción. También puede guardar sus canciones favoritas.', d: 'Ja. In der Musikecke neben dem Eingang gibt es Liedtexte mit Übersetzung. Sie können dort auch Ihre Lieblingslieder speichern.', g: { letras: 'die Liedtexte – „la letra" = der Liedtext (auch: der Buchstabe)', rincón: 'die Ecke', entrada: 'der Eingang', favoritas: 'Lieblings- – „canción favorita" = Lieblingslied' }, fx: () => Library.point('musica'), go: 'more' },
      mis: { s: 'Sí, claro. Puede poner sus textos en la estantería «Mis textos», al fondo a la derecha.', d: 'Ja, natürlich. Sie können Ihre Texte in das Regal „Mis textos" stellen, ganz hinten rechts.', g: { fondo: '„al fondo" = ganz hinten', derecha: 'rechts – „a la derecha"' }, fx: () => Library.point('mis'), go: 'more' },
      more: { s: '¿Algo más?', d: 'Sonst noch etwas?', opts: () => Library.carmenOpts(true) },
      bye: { s: 'De nada. ¡Hasta pronto, {name}!', d: 'Gern geschehen. Bis bald, {name}!', end: true },
      gift: { s: '¡{name}! Ya tiene tres sellos en su carné. Esto es para usted: un libro de regalo.', d: '{name}! Sie haben schon drei Stempel in Ihrem Ausweis. Das ist für Sie: ein Buch als Geschenk.', g: { regalo: 'das Geschenk – „de regalo" = als Geschenk', esto: 'das (hier)' }, go: 'gift2' },
      gift2: {
        s: 'Se llama «Cuentos del barrio». Lo he firmado yo. Es para su casa.', d: 'Es heißt „Geschichten aus dem Viertel". Ich habe es signiert. Es ist für Ihre Wohnung.',
        g: { cuentos: 'die Geschichten – von „el cuento"', firmado: 'unterschrieben, signiert – von „firmar"', he: '(ich) habe – „he firmado" = ich habe unterschrieben' }, fx: () => Library.giveGift(),
        opts: [
          { t: '¡Muchísimas gracias, Carmen!', d: 'Tausend Dank, Carmen!', go: 'gift3' },
          { t: '¡Qué ilusión! Gracias.', d: 'Wie schön, ich freue mich! Danke.', go: 'gift3' }
        ]
      },
      gift3: { s: 'A usted. Me encanta ver a gente que lee. ¡Siga así!', d: 'Ich danke Ihnen. Ich sehe so gern Menschen, die lesen. Machen Sie weiter so!', g: { siga: 'machen Sie weiter – Höflichkeitsform von „seguir"', así: 'so' }, end: true }
    }
  },
  lucia: {
    start: () => S_met('lucia') ? 'again' : 'u1',
    nodes: {
      u1: { s: '¡Hola! Perdona, hablo en voz baja porque estamos en la biblioteca.', d: 'Hallo! Entschuldige, ich spreche leise, weil wir in der Bibliothek sind.', g: { voz: 'die Stimme – „en voz baja" = leise', baja: 'leise, niedrig – von „bajo"' }, go: 'u2' },
      u2: {
        s: 'Estudio para un examen de historia. ¿Y tú? ¿Vienes a leer?', d: 'Ich lerne für eine Geschichtsprüfung. Und du? Kommst du zum Lesen?', g: { examen: 'die Prüfung', vienes: 'du kommst – von „venir"' },
        opts: [
          { t: 'Sí, quiero practicar español.', d: 'Ja, ich möchte Spanisch üben.', go: 'u3' },
          { t: 'No sé. Solo miro un poco.', d: 'Ich weiß nicht. Ich schaue mich nur ein bisschen um.', go: 'u3b' }
        ]
      },
      u3: { s: '¡Genial! Habla con Carmen, la bibliotecaria. Te hace el carné en un minuto.', d: 'Super! Sprich mit Carmen, der Bibliothekarin. Sie macht dir den Ausweis in einer Minute.', go: 'u4' },
      u3b: { s: 'Pues mira los libros de A2. ¡Son cortos y muy divertidos!', d: 'Dann schau dir die A2-Bücher an. Sie sind kurz und sehr lustig!', go: 'u4' },
      u4: { s: 'Por cierto, me llamo Lucía. ¿Y tú?', d: 'Übrigens, ich heiße Lucía. Und du?', opts: [{ t: 'Me llamo {name}. Encantad[o|a].', d: 'Ich heiße {name}. Freut mich.', go: 'u5' }] },
      u5: { s: 'Encantada, {name}. ¡Suerte con el español!', d: 'Freut mich, {name}. Viel Glück mit dem Spanisch!', fx: () => meet('lucia'), end: true },
      again: {
        s: '¡Hola, {name}! Sigo con mi examen… ¡Qué difícil es la historia!', d: 'Hallo, {name}! Ich lerne weiter für meine Prüfung … Wie schwer Geschichte ist!', g: { sigo: '(ich) mache weiter – von „seguir"' },
        opts: [
          { t: '¿Te gusta la música?', d: 'Magst du Musik?', go: 'm1' },
          { t: '¡Suerte con el examen!', d: 'Viel Glück bei der Prüfung!', go: 'm0' }
        ]
      },
      m0: { s: '¡Gracias! La voy a necesitar.', d: 'Danke! Das werde ich brauchen.', g: { la: 'sie – hier: „la suerte" (das Glück)' }, end: true },
      m1: { s: '¡Me encanta! Yo también escribo canciones. Una se llama «Canción para Rosa».', d: 'Ich liebe sie! Ich schreibe auch selbst Lieder. Eins heißt „Lied für Rosa".', g: { escribo: '(ich) schreibe – von „escribir"' }, go: 'm2' },
      m2: { s: 'Es sobre Rosa y su marido Antonio. Está en el rincón de música, al lado de la puerta. ¡Escúchala y luego me dices qué te parece!', d: 'Es handelt von Rosa und ihrem Mann Antonio. Es ist in der Musikecke neben der Tür. Hör es dir an und sag mir dann, wie du es findest!', g: { escúchala: 'hör sie dir an – escucha + la (die Canción)', parece: '„qué te parece" = wie findest du es?' }, fx: () => Library.point('musica'), go: 'm3' },
      m3: { s: () => Library.isRead('s-rosa') ? '¿Ya la has escuchado? ¡Qué ilusión! Gracias por aprenderte mi canción.' : 'Allí también hay canciones famosas, ¡y puedes añadir las tuyas!', d: () => Library.isRead('s-rosa') ? 'Du hast es schon gehört? Wie schön! Danke, dass du mein Lied gelernt hast.' : 'Dort gibt es auch berühmte Lieder, und du kannst deine eigenen hinzufügen!', g: { aprenderte: 'dir … beibringen, lernen – „aprenderse algo" = sich etwas aneignen', tuyas: 'deine (eigenen)' }, end: true }
    }
  },
  // ---------- Kino ----------
  nacho: {
    start: () => Cine.nachoStart(),
    nodes: {
      n0: {
        s: '¡Hola! Bienvenid[o|a] al Cine Avenida. Soy Nacho, el taquillero. Aquí ponemos películas cortas en español, para todos los niveles.', d: 'Hallo! Willkommen im Kino Avenida. Ich bin Nacho, der Kartenverkäufer. Hier zeigen wir kurze Filme auf Spanisch, für alle Niveaus. (Nacho duzt dich.)',
        g: { taquillero: 'der Kartenverkäufer – von „la taquilla" (die Kinokasse)', ponemos: 'wir zeigen (Filme) – von „poner"', cortas: 'kurze – von „corto"', niveles: 'die Niveaus' }, fx: () => meet('nacho'), go: 'n1'
      },
      n1: { s: 'Cada entrada cuesta cuatro euros con cincuenta. ¿Qué quieres hacer?', d: 'Jede Kinokarte kostet vier Euro fünfzig. Was möchtest du machen?', g: { entrada: 'die Eintrittskarte, Kinokarte', cuesta: 'kostet – von „costar"', cada: 'jede, jeder' }, opts: () => Cine.nachoOpts() },
      again: { s: '¡Hola otra vez, {name}! ¿Vienes a ver una película?', d: 'Hallo nochmal, {name}! Kommst du einen Film ansehen?', opts: () => Cine.nachoOpts() },
      tk: { s: () => Cine.ticketES(), d: () => Cine.ticketDe(), fx: () => Cine.point('sala'), opts: () => Cine.nachoOpts(true) },
      rec: { s: () => Cine.recES(), d: () => Cine.recDe(), g: { recomiendo: '(ich) empfehle – von „recomendar"', sesión: 'die Vorstellung' }, go: 'more' },
      sellos: { s: () => Cine.stampsES(), d: () => Cine.stampsDe(), g: { sello: 'der Stempel', tarjeta: 'die Karte (hier: Kundenkarte)' }, go: 'more' },
      mis: {
        s: 'Sí, claro. En la videoteca, al lado de la entrada, puedes ver tus propios vídeos con subtítulos. Y las películas que ya has visto, gratis.', d: 'Ja, klar. In der Videothek neben dem Eingang kannst du deine eigenen Videos mit Untertiteln ansehen. Und die Filme, die du schon gesehen hast, kostenlos.',
        g: { videoteca: 'die Videothek', propios: 'eigene – von „propio"', subtítulos: 'die Untertitel', visto: 'gesehen – von „ver"' }, fx: () => Cine.point('videoteca'), go: 'more'
      },
      more: { s: '¿Algo más?', d: 'Sonst noch etwas?', opts: () => Cine.nachoOpts(true) },
      bye: { s: '¡Hasta luego, {name}!', d: 'Bis später, {name}!', end: true },
      // Kauf: Bestätigung, Bezahlen, Karte
      conf: {
        s: () => Cine.confES(), d: () => Cine.confDe(), fx: () => Cine.prepPay(), g: { fila: 'die Reihe', butaca: 'der Kinosessel, der Platz', correcto: 'richtig' },
        opts: [
          { t: 'Sí, perfecto.', d: 'Ja, perfekt.', go: () => S.money >= FILM_PRICE ? 'total' : 'short' },
          { t: 'No, quiero cambiar algo.', d: 'Nein, ich möchte etwas ändern.', go: null, fx: () => { Dlg.after = () => Cine.taquilla(true); } }
        ]
      },
      total: { s: 'Son {total}.', d: 'Das macht … – hör genau hin!', speak: true, pay: true, g: { son: 'das macht (beim Bezahlen) – von „ser"' } },
      short: { s: 'Uy, son {total} y no tienes bastante dinero. ¡Lo siento!', d: 'Oh, das macht {totalDe}, und du hast nicht genug Geld. Tut mir leid! (Bei Leo im Park kannst du Geld verdienen.)', g: { bastante: 'genug' }, fx: () => Cine.cancel(), end: true },
      payExact: { s: '¡Justo! Gracias. Aquí tienes tu entrada.', d: 'Passt genau ({totalDe})! Danke. Hier ist deine Kinokarte.', fx: () => Cine.sold(), go: 'tk1' },
      payChange: { s: 'Me das {given}. Aquí tienes tu cambio: {change}. Y tu entrada.', d: 'Du gibst mir {givenDe}. Hier ist dein Wechselgeld: {changeDe}. Und deine Kinokarte.', g: { das: 'du gibst – von „dar"', cambio: 'das Wechselgeld' }, fx: () => Cine.sold(), go: 'tk1' },
      payShort: { s: 'Aquí hay {given}. Faltan {missing}.', d: 'Hier liegen {givenDe}. Es fehlen noch {missingDe}.', speak: true, pay: true, g: { faltan: 'es fehlen – von „faltar"' } },
      card: { s: 'Vale, con tarjeta… Ya está. Aquí tienes tu entrada.', d: 'Okay, mit Karte … Erledigt. Hier ist deine Kinokarte.', fx: () => Cine.sold(), go: 'tk1' },
      tk1: { s: () => Cine.firstES(), d: () => Cine.firstDe(), g: { regalo: '(ich) schenke – von „regalar"', entiendes: 'du verstehst – von „entender"', pongo: '(ich) setze, gebe – von „poner"' }, go: 'tk2' },
      tk2: { s: '¡Que disfrutes de la película! La sala está al fondo, detrás de la puerta.', d: 'Viel Spaß beim Film! Der Saal ist ganz hinten, hinter der Tür.', g: { disfrutes: '„¡que disfrutes!" = viel Spaß! – von „disfrutar"', fondo: '„al fondo" = ganz hinten', detrás: '„detrás de" = hinter' }, fx: () => Cine.point('sala'), end: true },
      // drei Stempel: Geschenk
      gift: { s: '¡{name}! Ya tienes tres sellos en tu tarjeta. ¡Eres un[|a] auténtic[o|a] cinéfil[o|a]!', d: '{name}! Du hast schon drei Stempel auf deiner Karte. Du bist ein echter Filmfan!', g: { auténtico: 'echt', cinéfilo: 'der Filmfan, Kinoliebhaber' }, go: 'gift2' },
      gift2: {
        s: 'Esto es para ti: un póster de cine de verdad. Es para tu casa.', d: 'Das ist für dich: ein echtes Kinoplakat. Es ist für deine Wohnung.', g: { póster: 'das Poster, Plakat', verdad: '„de verdad" = echt, richtig' }, fx: () => Cine.givePoster(),
        opts: [
          { t: '¡Qué guay! ¡Muchas gracias!', d: 'Wie cool! Vielen Dank!', go: 'gift3' },
          { t: '¡Me encanta! Gracias, Nacho.', d: 'Ich liebe es! Danke, Nacho.', go: 'gift3' }
        ]
      },
      gift3: { s: '¡De nada! Lo puedes colgar en tu salón. ¡Hasta pronto!', d: 'Gern geschehen! Du kannst es in deinem Wohnzimmer aufhängen. Bis bald!', g: { colgar: 'aufhängen', salón: 'das Wohnzimmer' }, end: true }
    }
  },
  sole: {
    start: () => S_met('sole') ? 's1' : 's0',
    nodes: {
      s0: { s: '¡Hola! Soy Sole. Tenemos palomitas, refrescos y agua. ¿Qué te pongo?', d: 'Hallo! Ich bin Sole. Wir haben Popcorn, Limo und Wasser. Was darf es sein?', g: { palomitas: 'das Popcorn', refrescos: 'die Erfrischungsgetränke, Limos', pongo: '„¿Qué te pongo?" = Was darf ich dir geben?' }, fx: () => meet('sole'), opts: () => Cine.barOpts() },
      s1: { s: '¡Hola otra vez! ¿Qué te pongo?', d: 'Hallo nochmal! Was darf es sein?', opts: () => Cine.barOpts() },
      total: { s: 'Son {total}.', d: 'Das macht … – hör genau hin!', speak: true, pay: true },
      short: { s: 'Uy, son {total} y no tienes bastante dinero.', d: 'Oh, das macht {totalDe}, und du hast nicht genug Geld.', end: true },
      payExact: { s: '¡Justo! Gracias.', d: 'Passt genau ({totalDe})! Danke.', fx: () => Cine.snackPaid(), go: 'enjoy' },
      payChange: { s: 'Me das {given}. Tu cambio: {change}.', d: 'Du gibst mir {givenDe}. Dein Wechselgeld: {changeDe}.', fx: () => Cine.snackPaid(), go: 'enjoy' },
      payShort: { s: 'Aquí hay {given}. Faltan {missing}.', d: 'Hier liegen {givenDe}. Es fehlen noch {missingDe}.', speak: true, pay: true },
      card: { s: 'Vale, con tarjeta… Ya está.', d: 'Okay, mit Karte … Erledigt.', fx: () => Cine.snackPaid(), go: 'enjoy' },
      enjoy: { s: () => Cine.snackES(), d: () => Cine.snackDe(), g: { disfrutes: '„¡que disfrutes!" = viel Spaß!' }, end: true },
      s9: { s: 'Vale. Si luego tienes hambre, aquí estoy.', d: 'Okay. Wenn du später Hunger hast, ich bin hier.', end: true }
    }
  },
  alvaro: {
    start: () => Cine.alvaroStart(),
    nodes: {
      a0: { s: '¡Hola! Perdona, ¿tú también vienes al cine? Yo vengo todas las semanas. Me llamo Álvaro.', d: 'Hallo! Entschuldige, kommst du auch ins Kino? Ich komme jede Woche. Ich heiße Álvaro.', g: { semanas: '„todas las semanas" = jede Woche' }, fx: () => meet('alvaro'), go: 'a1' },
      a1: {
        s: 'Me encantan las películas en español. ¿A ti qué películas te gustan?', d: 'Ich liebe Filme auf Spanisch. Welche Filme magst du?',
        opts: [
          { t: 'Me gustan las comedias.', d: 'Ich mag Komödien.', go: 'a2', fx: () => Cine.taste('Comedia') },
          { t: 'Me gustan las películas románticas.', d: 'Ich mag Liebesfilme.', go: 'a2', fx: () => Cine.taste('Romántica') },
          { t: 'Me gustan los dramas.', d: 'Ich mag Dramen.', go: 'a2', fx: () => Cine.taste('Drama') },
          { t: 'Me gustan las películas de misterio.', d: 'Ich mag Krimis und rätselhafte Filme.', go: 'a2', fx: () => Cine.taste('Misterio') }
        ]
      },
      a2: { s: () => Cine.tasteES(), d: () => Cine.tasteDe(), fx: () => Cine.pointFilm(), go: 'a3' },
      a3: { s: 'Un consejo: la primera vez, mira la película con subtítulos en español. Si no entiendes una palabra, tócala.', d: 'Ein Tipp: Schau den Film beim ersten Mal mit spanischen Untertiteln. Wenn du ein Wort nicht verstehst, tippe es an.', g: { consejo: 'der Tipp, der Rat', subtítulos: 'die Untertitel', tócala: 'tippe es an – toca + la (la palabra)' }, end: true },
      again: { s: '¡Hola, {name}! ¿Qué tal? ¿Vas a ver una película hoy?', d: 'Hallo, {name}! Wie geht\'s? Schaust du heute einen Film?', opts: () => Cine.alvaroOpts() },
      ask: { s: () => Cine.askES(), d: () => Cine.askDe(), g: { parecido: '„¿Qué te ha parecido?" = Wie fandest du es?' }, opts: () => Cine.opOpts() },
      op: { s: () => Cine.opES(), d: () => Cine.opDe(), go: 'more' },
      rec: { s: () => Cine.tasteES(true), d: () => Cine.tasteDe(true), fx: () => Cine.pointFilm(), go: 'more' },
      fav: { s: 'Mi favorita es «La carta sin remitente». ¡El final es increíble! Pero es de nivel B2, bastante difícil.', d: 'Mein Lieblingsfilm ist „Der Brief ohne Absender". Das Ende ist unglaublich! Aber er ist Niveau B2, ziemlich schwer.', g: { favorita: 'Lieblings- (hier: Lieblingsfilm)', remitente: 'der Absender', bastante: 'ziemlich' }, go: 'more' },
      more: { s: '¿Algo más?', d: 'Sonst noch etwas?', opts: () => Cine.alvaroOpts(true) },
      bye: { s: '¡Hasta pronto! Nos vemos en el cine.', d: 'Bis bald! Wir sehen uns im Kino.', end: true }
    }
  },
  leo: {
    start: () => !(S.mem.leo && S.mem.leo.met) ? 'l1' : (S.job && S.job.total) ? 'again2' : 'again',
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
      again: { s: '¡Hola, {name}! Uf, tengo deberes de alemán. ¡Qué difícil!', d: 'Hallo, {name}! Puh, ich habe Deutsch-Hausaufgaben. Wie schwer!', opts: () => leoOpts() },
      again2: { s: '¡Hola, {name}! ¿Hacemos los deberes de alemán?', d: 'Hallo, {name}! Machen wir die Deutsch-Hausaufgaben?', opts: () => leoOpts() },
      futbol: { s: 'Hoy no puedo, tengo que hacer los deberes. ¡Otro día!', d: 'Heute kann ich nicht, ich muss Hausaufgaben machen. Ein andermal!', end: true },
      tired: { s: '¡Hoy ya hemos estudiado mucho! Mañana más, ¿vale?', d: 'Heute haben wir schon viel gelernt! Morgen mehr, okay?', end: true },
      li: {
        s: '¡Gracias! Son seis preguntas. Mi abuela Rosa te paga un euro por cada respuesta correcta.', d: 'Danke! Es sind sechs Fragen. Meine Oma Rosa zahlt dir einen Euro für jede richtige Antwort.',
        fx: () => Lesson.start(), go: 'q'
      },
      // Fragen der Nachhilfe-Stunde (Text kommt aus Lesson, learn.js)
      q: { s: () => Lesson.qEs(), d: () => Lesson.qDe(), showDe: () => Lesson.cur().t === 's', deCls: () => Lesson.cur().t === 's' ? 'q' : '', noHints: true, opts: () => Lesson.opts() },
      fb: { s: () => Lesson.fbEs(), d: () => Lesson.fbDe(), showDe: true, go: () => Lesson.done() ? 'fin' : 'q' },
      fin: { fx: () => Lesson.finish(), s: () => Lesson.finEs(), d: () => Lesson.finDe(), end: true }
    }
  }
};
function orderGo() { return S.money >= menuItem(S.tmp.order).c ? 'served' : 'nomoney'; }
function leoOpts() {
  return [
    { t: '¡Vamos! Te ayudo con los deberes.', d: 'Los geht\'s! Ich helfe dir bei den Hausaufgaben.', go: () => Lesson.left() > 0 ? 'li' : 'tired' },
    { t: '¿Jugamos al fútbol?', d: 'Spielen wir Fußball?', go: 'futbol' },
    { t: '¡Hasta luego, Leo!', d: 'Bis später, Leo!', go: null }
  ];
}
function menuOpts() {
  const o = MENU.map(m => ({ t: 'Un ' + m.es + ', por favor.', d: m.deAcc + ', bitte.', go: orderGo, fx: () => { S.tmp.order = m.id; } }));
  o.push({ t: 'Nada, gracias. Solo quiero mirar.', d: 'Nichts, danke. Ich möchte nur schauen.', go: 'nada' });
  return o;
}
function meet(k) { S.mem[k] = S.mem[k] || {}; if (!S.mem[k].met) { S.mem[k].met = true; S.mem[k].since = Date.now(); } }
function ordered() {
  meet('marta');
  if (S.tmp.order) { S.mem.marta.last = S.tmp.order; S.mem.marta.orders = (S.mem.marta.orders || 0) + 1; }
  if (S.quest === 'cafe' && S.tmp.order) { S.quest = 'vecinos'; Game.questDone('¡Misión cumplida!', 'Mission erfüllt!'); }
}

// ---------- Nachhilfe bei Leo: Wörter und Sätze ----------
// Wörter: [spanisch, deutsch, Gruppe] – falsche Antworten kommen bevorzugt aus derselben Gruppe
const TUTOR_WORDS = [
  ['el perro', 'der Hund', 'animal'], ['el gato', 'die Katze', 'animal'], ['el pájaro', 'der Vogel', 'animal'], ['el caballo', 'das Pferd', 'animal'], ['el pez', 'der Fisch', 'animal'], ['la vaca', 'die Kuh', 'animal'],
  ['la cocina', 'die Küche', 'casa'], ['la ventana', 'das Fenster', 'casa'], ['la puerta', 'die Tür', 'casa'], ['la cama', 'das Bett', 'casa'], ['la mesa', 'der Tisch', 'casa'], ['la silla', 'der Stuhl', 'casa'], ['la llave', 'der Schlüssel', 'casa'],
  ['el pan', 'das Brot', 'comida'], ['la leche', 'die Milch', 'comida'], ['el queso', 'der Käse', 'comida'], ['la manzana', 'der Apfel', 'comida'], ['el agua', 'das Wasser', 'comida'], ['el huevo', 'das Ei', 'comida'], ['la naranja', 'die Orange', 'comida'],
  ['la calle', 'die Straße', 'ciudad'], ['la plaza', 'der Platz', 'ciudad'], ['la tienda', 'der Laden', 'ciudad'], ['el parque', 'der Park', 'ciudad'], ['el cine', 'das Kino', 'ciudad'], ['la fuente', 'der Brunnen', 'ciudad'], ['el árbol', 'der Baum', 'ciudad'],
  ['la madre', 'die Mutter', 'familia'], ['el padre', 'der Vater', 'familia'], ['el hermano', 'der Bruder', 'familia'], ['la hermana', 'die Schwester', 'familia'], ['la abuela', 'die Großmutter', 'familia'], ['el abuelo', 'der Großvater', 'familia'], ['el hijo', 'der Sohn', 'familia'], ['la hija', 'die Tochter', 'familia'],
  ['el libro', 'das Buch', 'colegio'], ['el cuaderno', 'das Heft', 'colegio'], ['el lápiz', 'der Bleistift', 'colegio'], ['la mochila', 'der Rucksack', 'colegio'], ['el profesor', 'der Lehrer', 'colegio'], ['la pregunta', 'die Frage', 'colegio'],
  ['el día', 'der Tag', 'tiempo'], ['la semana', 'die Woche', 'tiempo'], ['el año', 'das Jahr', 'tiempo'], ['la noche', 'die Nacht', 'tiempo'], ['hoy', 'heute', 'tiempo'], ['mañana', 'morgen', 'tiempo'], ['ayer', 'gestern', 'tiempo'],
  ['grande', 'groß', 'adj'], ['pequeño', 'klein', 'adj'], ['caliente', 'heiß', 'adj'], ['frío', 'kalt', 'adj'], ['nuevo', 'neu', 'adj'], ['viejo', 'alt', 'adj'], ['bonito', 'schön', 'adj'], ['cansado', 'müde', 'adj'],
  ['comer', 'essen', 'verbo'], ['beber', 'trinken', 'verbo'], ['dormir', 'schlafen', 'verbo'], ['leer', 'lesen', 'verbo'], ['escribir', 'schreiben', 'verbo'], ['hablar', 'sprechen', 'verbo'], ['jugar', 'spielen', 'verbo'], ['comprar', 'kaufen', 'verbo']
];
// Sätze: deutsch → richtiges Spanisch + zwei falsche Antworten (korrektes Spanisch, aber andere Bedeutung)
const TUTOR_SENTS = [
  ['Ich habe Hunger.', 'Tengo hambre.', 'Tengo sed.', 'Tengo frío.'],
  ['Wie spät ist es?', '¿Qué hora es?', '¿Qué día es hoy?', '¿Cuántos años tienes?'],
  ['Er heißt Leo.', 'Se llama Leo.', 'Me llamo Leo.', 'Te llamas Leo.'],
  ['Wo ist die Bibliothek?', '¿Dónde está la biblioteca?', '¿Cuándo abre la biblioteca?', '¿Cómo es la biblioteca?'],
  ['Ich mag Katzen.', 'Me gustan los gatos.', 'Te gustan los gatos.', 'Me gustan los perros.'],
  ['Wir spielen im Park.', 'Jugamos en el parque.', 'Juegan en el parque.', 'Jugamos en la plaza.'],
  ['Meine Schwester ist müde.', 'Mi hermana está cansada.', 'Mi madre está cansada.', 'Mi hermana está contenta.'],
  ['Heute ist es kalt.', 'Hoy hace frío.', 'Hoy hace calor.', 'Mañana hace frío.'],
  ['Ich möchte Wasser, bitte.', 'Quiero agua, por favor.', 'Quiero un zumo, por favor.', 'Bebo agua todos los días.'],
  ['Wie viel kostet das?', '¿Cuánto cuesta?', '¿Qué es esto?', '¿Dónde está?'],
  ['Ich verstehe nicht.', 'No entiendo.', 'No lo sé.', 'No puedo.'],
  ['Kannst du langsamer sprechen?', '¿Puedes hablar más despacio?', '¿Puedes hablar más alto?', '¿Puedes repetir, por favor?'],
  ['Der Hund schläft unter dem Tisch.', 'El perro duerme debajo de la mesa.', 'El gato duerme debajo de la mesa.', 'El perro come debajo de la mesa.'],
  ['Morgen gehe ich ins Kino.', 'Mañana voy al cine.', 'Hoy voy al cine.', 'Mañana voy a la biblioteca.'],
  ['Ich wohne in der Calle de las Flores.', 'Vivo en la Calle de las Flores.', 'Trabajo en la Calle de las Flores.', 'Vive en la Calle de las Flores.'],
  ['Wir haben viele Hausaufgaben.', 'Tenemos muchos deberes.', 'Tengo muchos deberes.', 'No tenemos deberes.'],
  ['Meine Oma macht Marmelade.', 'Mi abuela hace mermelada.', 'Mi abuela compra mermelada.', 'Mi madre hace mermelada.'],
  ['Ich habe zwei Brüder.', 'Tengo dos hermanos.', 'Tengo dos hermanas.', 'Tengo tres hermanos.'],
  ['Das Café ist neben der Bibliothek.', 'El café está al lado de la biblioteca.', 'El café está lejos de la biblioteca.', 'El café está detrás de la biblioteca.'],
  ['Um wie viel Uhr kommt der Bus?', '¿A qué hora llega el autobús?', '¿Dónde para el autobús?', '¿Cuánto cuesta el autobús?'],
  ['Es regnet.', 'Llueve.', 'Hace sol.', 'Hace viento.'],
  ['Ich komme aus Deutschland.', 'Soy de Alemania.', 'Estoy en Alemania.', 'Vivo en Alemania.'],
  ['Ich trinke keinen Kaffee.', 'No bebo café.', 'No como pan.', 'Bebo mucho café.'],
  ['Was machst du am Wochenende?', '¿Qué haces el fin de semana?', '¿Qué haces hoy?', '¿Dónde estás el fin de semana?'],
  ['Ich lese gerade ein Buch.', 'Estoy leyendo un libro.', 'Estoy escribiendo un libro.', 'Voy a leer un libro.'],
  ['Wie alt bist du?', '¿Cuántos años tienes?', '¿Cómo estás?', '¿De dónde eres?'],
  ['Die Bäckerei öffnet um acht.', 'La panadería abre a las ocho.', 'La panadería cierra a las ocho.', 'La panadería abre a las nueve.'],
  ['Mir ist heiß.', 'Tengo calor.', 'Tengo frío.', 'Tengo sueño.'],
  ['Gestern war ich im Park.', 'Ayer estuve en el parque.', 'Mañana voy al parque.', 'Ayer estuve en la plaza.'],
  ['Ich muss gehen.', 'Tengo que irme.', 'Tengo que comer.', 'Quiero irme.']
];
// Rückmeldungen von Leo
const TUTOR_OK = ['¡Correcto!', '¡Exacto!', '¡Muy bien!', '¡Genial, gracias!', '¡Sí, eso es!'];
const TUTOR_NO = ['Mmm, creo que no.', 'Uy, no es correcto.', 'Ay, mi libro dice otra cosa.'];
const TUTOR_DE_OK = { '¡Correcto!': 'Richtig!', '¡Exacto!': 'Genau!', '¡Muy bien!': 'Sehr gut!', '¡Genial, gracias!': 'Super, danke!', '¡Sí, eso es!': 'Ja, so ist es!' };
const TUTOR_DE_NO = { 'Mmm, creo que no.': 'Hmm, ich glaube nicht.', 'Uy, no es correcto.': 'Oh, das ist nicht richtig.', 'Ay, mi libro dice otra cosa.': 'Oh, mein Buch sagt etwas anderes.' };
