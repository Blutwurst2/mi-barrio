'use strict';
// =====================================================================
// Block 7: Deine Wohnung – Schlüssel, Mietvertrag, Möbel, Einrichten,
// Kühlschrank & Co., Möbelhaus „Muebles Sol" mit Rafa
// =====================================================================

// ---------- Farben und Motive ----------
// [männlich, weiblich, deutsch]
const COL_ES = {
  blanco: ['blanco', 'blanca', 'weiß'], negro: ['negro', 'negra', 'schwarz'], gris: ['gris', 'gris', 'grau'], rojo: ['rojo', 'roja', 'rot'],
  azul: ['azul', 'azul', 'blau'], verde: ['verde', 'verde', 'grün'], amarillo: ['amarillo', 'amarilla', 'gelb'], marron: ['marrón', 'marrón', 'braun'],
  rosa: ['rosa', 'rosa', 'rosa'], naranja: ['naranja', 'naranja', 'orange'], madera: ['de madera', 'de madera', 'aus Holz']
};
const MOTIF_ES = { paisaje: ['de un paisaje', 'Landschaft'], flores: ['de flores', 'Blumen'], mar: ['del mar', 'Meer'] };

// ---------- Möbelkatalog ----------
// es: Substantiv ohne Artikel · g: m/f/mp/fp · de: deutsch mit Artikel · p: Preis in Cent (fehlt = nicht zu kaufen)
// cols: Farben · motifs: Motive · rots: erlaubte Drehungen · size(r): [Breite, Tiefe] in Kacheln
const FURN = {
  sofa: { es: 'sofá', g: 'm', de: 'das Sofa', cat: 'salon', p: 3500, cols: ['rojo', 'azul', 'verde', 'gris'], rots: [0, 1, 2, 3], size: r => r & 1 ? [1, 2] : [2, 1], art: (c, r) => sofaArt(c, r), use: ['sentarseH'], seat: true },
  sillon: { es: 'sillón', g: 'm', de: 'der Sessel', cat: 'salon', p: 2200, cols: ['verde', 'amarillo', 'rojo'], rots: [0, 1, 2, 3], art: (c, r) => armchairHomeArt(c, r), use: ['sentarseH'], seat: true },
  mesaBaja: { es: 'mesa baja', g: 'f', de: 'der Couchtisch', cat: 'salon', p: 1200, cols: ['madera', 'blanco', 'negro'], size: () => [2, 1], art: c => coffeeTableArt(c), under: true },
  tele: { es: 'televisión', g: 'f', de: 'der Fernseher', cat: 'salon', p: 4000, size: () => [2, 1], art: () => tvArt(), use: ['tele'], behind: true },
  radio: { es: 'radio', g: 'f', de: 'das Radio', cat: 'salon', p: 800, art: () => radioArt(), use: ['radio'] },
  estanteria: { es: 'estantería', g: 'f', de: 'das Bücherregal', cat: 'salon', p: 2000, cols: ['madera', 'blanco', 'negro'], size: () => [2, 1], art: c => bookcaseArt(c), use: ['leer'], behind: true, top: true },
  lampara: { es: 'lámpara de pie', g: 'f', de: 'die Stehlampe', cat: 'salon', p: 1000, cols: ['blanco', 'amarillo', 'rojo'], art: c => floorLampHomeArt(c), use: ['luz'] },
  alfombra: { es: 'alfombra', g: 'f', de: 'der Teppich', cat: 'salon', p: 1500, cols: ['rojo', 'azul', 'verde', 'amarillo'], rots: [0, 1], size: r => r ? [2, 3] : [3, 2], art: (c, r) => rugArt(c, r ? 2 : 3, r ? 3 : 2), rug: true },
  alfombrita: { es: 'alfombra pequeña', g: 'f', de: 'der kleine Teppich', cat: 'salon', p: 700, cols: ['azul', 'rosa', 'naranja'], rots: [0, 1], size: r => r ? [1, 2] : [2, 1], art: (c, r) => rugArt(c, r ? 1 : 2, r ? 2 : 1), rug: true },
  planta: { es: 'planta', g: 'f', de: 'die Zimmerpflanze', cat: 'salon', p: 500, art: () => plantHomeArt(0), behind: true },
  cactus: { es: 'cactus', g: 'm', de: 'der Kaktus', cat: 'salon', p: 500, art: () => plantHomeArt(1) },
  plantaG: { es: 'planta grande', g: 'f', de: 'die große Pflanze', cat: 'salon', p: 900, art: () => plantPot(5, true), behind: true },
  mesa: { es: 'mesa', g: 'f', de: 'der Tisch', cat: 'comedor', p: 1800, cols: ['madera', 'blanco'], size: () => [2, 1], art: c => tableArt(c), under: true, top: true },
  silla: { es: 'silla', g: 'f', de: 'der Stuhl', cat: 'comedor', p: 600, cols: ['madera', 'rojo', 'azul', 'verde'], rots: [0, 1, 2, 3], art: (c, r) => chairHomeArt(c, r), use: ['sentarseH'], seat: true },
  taburete: { es: 'taburete', g: 'm', de: 'der Hocker', cat: 'comedor', p: 700, cols: ['madera', 'rojo', 'amarillo'], art: c => stoolArt(c), use: ['sentarseH'], seat: true },
  cama: { es: 'cama', g: 'f', de: 'das Bett', cat: 'dormitorio', p: 3800, cols: ['azul', 'rojo', 'verde', 'amarillo', 'rosa'], rots: [0, 1, 3], size: r => r ? [3, 2] : [2, 3], art: (c, r) => bedArt(c, r), use: ['dormir'], under: true, top: true },
  mesilla: { es: 'mesilla de noche', g: 'f', de: 'der Nachttisch', cat: 'dormitorio', p: 900, cols: ['madera', 'blanco'], art: c => nightstandArt(c), use: ['luz'] },
  armario: { es: 'armario', g: 'm', de: 'der Kleiderschrank', cat: 'dormitorio', p: 3000, cols: ['madera', 'blanco', 'negro'], size: () => [2, 1], art: c => wardrobeArt(c), use: ['ropa'], behind: true, top: true },
  escritorio: { es: 'escritorio', g: 'm', de: 'der Schreibtisch', cat: 'dormitorio', p: 2500, cols: ['madera', 'blanco', 'negro'], size: () => [2, 1], art: c => deskArt(c), use: ['estudiar'], under: true },
  perchero: { es: 'perchero', g: 'm', de: 'der Garderobenständer', cat: 'dormitorio', p: 900, art: () => coatRackArt() },
  papelera: { es: 'papelera', g: 'f', de: 'der Papierkorb', cat: 'dormitorio', p: 500, art: () => binArt() },
  cuadro: { es: 'cuadro', g: 'm', de: 'das Bild', cat: 'pared', p: 1200, motifs: ['paisaje', 'flores', 'mar'], wall: true, lift: 8, art: c => paintingHomeArt(['paisaje', 'flores', 'mar'].indexOf(c)) },
  espejo: { es: 'espejo', g: 'm', de: 'der Spiegel', cat: 'pared', p: 900, wall: true, lift: 6, art: () => mirrorArt(), use: ['espejo'] },
  reloj: { es: 'reloj', g: 'm', de: 'die Wanduhr', cat: 'pared', p: 800, wall: true, lift: 10, art: () => clockArt(), use: ['hora'] },
  cuencos: { es: 'cuencos', g: 'mp', de: 'die Näpfe (für Futter und Wasser)', cat: 'mascotas', p: 500, art: () => bowlArt(), solid: false, use: ['pienso', 'aguaM'] },
  camita: { es: 'cama para mascotas', g: 'f', de: 'das Tierbett', cat: 'mascotas', p: 1000, cols: ['rojo', 'azul', 'verde'], art: c => petBedArt(c), solid: false },
  rascador: { es: 'rascador', g: 'm', de: 'der Kratzbaum', cat: 'mascotas', p: 1400, art: () => scratcherArt() },
  pelota: { es: 'pelota', g: 'f', de: 'der Ball (Spielzeug)', cat: 'mascotas', p: 500, art: () => ballToyArt(), solid: false, use: ['jugar'] },
  // nicht zu kaufen: schon da oder geschenkt
  colchon: { es: 'colchón viejo', g: 'm', de: 'die alte Matratze', size: () => [2, 3], art: () => bedArt('azul', 0, true), use: ['dormir'] },
  caja: { es: 'caja de la mudanza', g: 'f', de: 'der Umzugskarton', art: () => moveBoxArt(), use: ['abrir'] },
  foto: { es: 'foto de tu familia', g: 'f', de: 'das Foto deiner Familie', wall: true, lift: 8, art: () => photoArt() },
  poster: { es: 'póster del Cine Avenida', g: 'm', de: 'das Kinoplakat (Geschenk von Nacho)', wall: true, lift: 4, art: () => homePosterArt() }
};
const FCATS = {
  salon: ['El salón', 'Wohnzimmer'], comedor: ['El comedor', 'Esszimmer'], dormitorio: ['El dormitorio', 'Schlafzimmer'],
  pared: ['Para la pared', 'Für die Wand'], mascotas: ['Para tu mascota', 'Für dein Haustier']
};
const fRots = id => FURN[id].rots || [0];
const fSize = (id, r) => (FURN[id].size ? FURN[id].size(r || 0) : [1, 1]);
const fFem = D => D.g[0] === 'f';
const fArt = (D, def = true) => ({ m: def ? 'el' : 'un', f: def ? 'la' : 'una', mp: def ? 'los' : 'unos', fp: def ? 'las' : 'unas' }[D.g]);
const fPron = D => ({ m: 'lo', f: 'la', mp: 'los', fp: 'las' }[D.g]);
const fDem = D => ({ m: 'este', f: 'esta', mp: 'estos', fp: 'estas' }[D.g]);
function fName(id, c, def = true) {
  const D = FURN[id]; let s = fArt(D, def) + ' ' + D.es;
  if (c && COL_ES[c]) s += ' ' + COL_ES[c][fFem(D) ? 1 : 0];
  else if (c && MOTIF_ES[c]) s += ' ' + MOTIF_ES[c][0];
  return s;
}
function fNameDe(id, c) { const D = FURN[id]; return D.de + (c && COL_ES[c] ? ' (' + COL_ES[c][2] + ')' : c && MOTIF_ES[c] ? ' (' + MOTIF_ES[c][1] + ')' : ''); }
const colPhrase = c => c === 'madera' ? 'de madera' : 'en ' + COL_ES[c][0];
// Objekttyp für ein Möbelstück (Farbe, Drehung) – wird bei Bedarf angelegt
function fType(id, c, r, extra) {
  const k = (extra ? 'D:' : 'F:') + id + ':' + (c || '') + ':' + (r || 0);
  if (!PROP_TYPES[k]) {
    const D = FURN[id], [fw, fh] = fSize(id, r);
    PROP_TYPES[k] = Object.assign({
      art: () => D.art(c, r || 0), fw, fh, es: fName(id, c), de: fNameDe(id, c),
      wall: !!D.wall, lift: D.wall ? D.lift : 0, solid: D.rug || D.solid === false ? false : undefined, flat: !!D.rug,
      sh: D.wall || D.rug ? null : [fw * 7 + 1, 2], home: 'f'
    }, extra || {});
  }
  return k;
}
// kleines Bild fürs Menü (Data-URL)
function fIcon(id, c, r = 0) {
  return cached('ficon:' + id + ':' + c + ':' + r, () => {
    const a = FURN[id].art(c, r), s = Math.min(3, Math.floor(56 / Math.max(a.width, a.height)) || 1), m = mkCanvas(56, 56);
    m.g.imageSmoothingEnabled = false; m.g.drawImage(a, Math.round(28 - a.width * s / 2), Math.round(28 - a.height * s / 2), a.width * s, a.height * s);
    return m.c.toDataURL();
  });
}

// ---------- Spielstand ----------
function homeState() {
  return {
    keys: false, signed: false, next: 3, store: [], placed: false, buys: 0, put: 0, slept: 0, off: {}, opened: false,
    furn: [{ u: 1, id: 'colchon', c: '', x: 2, y: 4, r: 0 }, { u: 2, id: 'caja', c: '', x: 14, y: 6, r: 0 }],
    walls: { dorm: '#e9dcc0', salon: '#efe2c6' }, fridge: { nevera: [], congelador: [], despensa: [] }, food: { perro: 0, gato: 0 },
    gifts: {}, walk: { day: 0, n: 0, total: 0, job: null }
  };
}

// ---------- Karte: deine Wohnung (Calle de las Flores, 7, bajo) ----------
const PISO_ENTRY = { map: 'piso', tx: 11, ty: 14, dir: 2 };
const PISO_FIX = [ // feste Einbauten [Typ, x, y]
  ['cocinaH', 18, 4], ['neveraH', 22, 4], ['despensaH', 18, 2], ['ventana', 4, 2], ['ventana', 13, 2], ['ventana', 21, 2],
  ['lavabo', 2, 11], ['vater', 4, 11], ['ducha', 6, 11]
];
const PISO_KEEP = [[11, 13], [12, 13], [11, 14], [12, 14], [9, 6], [9, 7], [9, 12], [9, 13]]; // Eingang und Türen bleiben frei
function buildPiso() {
  const rows = [];
  for (let y = 0; y < 16; y++) {
    let r = '';
    for (let x = 0; x < 24; x++) {
      let ch;
      if (y === 0 || x === 0 || x === 23) ch = '#';
      else if (y === 15) ch = x === 11 || x === 12 ? 'D' : '#';
      else if (x === 9) ch = (y === 6 || y === 7) ? 'H' : (y === 12 || y === 13) ? 'G' : '#';
      else if (x < 9) ch = y <= 3 ? 'E' : y <= 8 ? 'K' : y === 9 ? '#' : y === 10 ? 'O' : 'G';
      else if (x >= 18 && y <= 8) ch = y <= 3 ? 'O' : 'W';
      else ch = y <= 3 ? 'E' : 'H';
      r += ch;
    }
    rows.push(r);
  }
  const H0 = (typeof S !== 'undefined' && S && S.home) || homeState();
  const props = PISO_FIX.map(p => p.slice()).concat(H0.furn.map(f => [fType(f.id, f.c, f.r), f.x, f.y, f.u]));
  return {
    id: 'piso', w: 24, h: 16, tiles: rows.map(r => r.split('')), edge: '#', title: 'Tu piso', titleDe: 'Deine Wohnung', outdoor: false,
    solidTiles: '#EO', wallCol: tx => tx < 9 ? H0.walls.dorm : H0.walls.salon, homeLight: true,
    exits: [11, 12].map(tx => ({ tx, ty: 15, to: { map: 'town', tx: 18, ty: 31, dir: 0 } })),
    buildings: [], props,
    areas: [[10, 13, 4, 2, 'El recibidor', 'Flur'], [1, 1, 8, 8, 'El dormitorio', 'Schlafzimmer'], [1, 9, 8, 6, 'El baño', 'Bad'], [18, 1, 5, 8, 'La cocina', 'Küche'], [9, 1, 14, 14, 'El salón', 'Wohnzimmer']],
    npcs: []
  };
}
// ---------- Karte: Möbelhaus „Muebles Sol" ----------
function buildMuebles() {
  const rows = [];
  for (let y = 0; y < 13; y++) {
    let r = '';
    for (let x = 0; x < 18; x++) r += (y === 0 || x === 0 || x === 17) ? '#' : y === 12 ? (x === 8 || x === 9 ? 'D' : '#') : y <= 3 ? 'E' : 'K';
    rows.push(r);
  }
  const d = (id, c, r, cat) => fType(id, c, r, { home: 'cat:' + cat, verb: 'Ver', reach: 1.9 });
  return {
    id: 'muebles', w: 18, h: 13, tiles: rows.map(r => r.split('')), edge: '#', title: 'Muebles Sol', titleDe: 'Möbelhaus „Muebles Sol"', outdoor: false,
    solidTiles: '#E', wallCol: () => '#f1e4c8',
    exits: [8, 9].map(tx => ({ tx, ty: 12, to: { map: 'town', tx: 45, ty: 8, dir: 0 } })),
    buildings: [],
    props: [
      ['rotuloM', 2, 1, 0], ['rotuloM', 7, 1, 2], ['rotuloM', 12, 1, 1], ['ventana', 5, 2], ['ventana', 10, 2],
      // Salón
      [d('alfombra', 'verde', 0, 'salon'), 1, 5], [d('sofa', 'azul', 0, 'salon'), 1, 4], [d('sillon', 'amarillo', 0, 'salon'), 3, 4], [d('lampara', 'blanco', 0, 'salon'), 4, 4],
      [d('mesaBaja', 'madera', 0, 'salon'), 2, 6], [d('tele', '', 0, 'salon'), 5, 6], [d('estanteria', 'blanco', 0, 'salon'), 5, 4], [d('plantaG', '', 0, 'salon'), 3, 8],
      // Dormitorio
      [d('cama', 'rosa', 0, 'dormitorio'), 7, 4], [d('mesilla', 'blanco', 0, 'dormitorio'), 9, 4], [d('armario', 'madera', 0, 'dormitorio'), 10, 4], [d('escritorio', 'negro', 0, 'dormitorio'), 7, 8],
      // Comedor
      [d('mesa', 'madera', 0, 'comedor'), 13, 5], [d('silla', 'rojo', 0, 'comedor'), 12, 5], [d('silla', 'azul', 0, 'comedor'), 15, 5], [d('taburete', 'amarillo', 0, 'comedor'), 16, 4],
      // Wand
      [d('cuadro', 'paisaje', 0, 'pared'), 13, 2], [d('cuadro', 'mar', 0, 'pared'), 14, 2], [d('espejo', '', 0, 'pared'), 15, 2], [d('reloj', '', 0, 'pared'), 16, 2],
      // Mascotas
      [d('rascador', '', 0, 'mascotas'), 1, 10], [d('camita', 'azul', 0, 'mascotas'), 2, 10], [d('cuencos', '', 0, 'mascotas'), 3, 10], [d('pelota', '', 0, 'mascotas'), 4, 10],
      // Kasse
      ['mostradorM', 11, 9], ['cajaM', 14, 9], ['planta', 16, 11], ['planta', 1, 11]
    ],
    areas: [[1, 4, 5, 6, 'El salón', 'Wohnzimmer'], [6, 4, 5, 6, 'El dormitorio', 'Schlafzimmer'], [11, 4, 6, 4, 'El comedor', 'Esszimmer'], [1, 10, 6, 2, 'Mascotas', 'Tierbedarf'], [11, 8, 6, 3, 'La caja', 'Kasse']],
    npcs: ['rafa']
  };
}

// ---------- Objekte, Gebäude, Figuren, Orte ----------
Object.assign(PROP_TYPES, {
  cocinaH: { art: () => kitchenArt(), fw: 4, fh: 1, es: 'la cocina', de: 'die Küchenzeile (Herd und Spüle)', home: 'fix', act: ['cocinar'], sh: [30, 2] },
  neveraH: { art: () => fridgeArt(), fw: 1, fh: 1, es: 'la nevera', de: 'der Kühlschrank', home: 'fix', act: ['nevera'] },
  despensaH: { art: () => kitchenCabArt(), fw: 3, fh: 1, wall: true, lift: 4, solid: false, es: 'la despensa', de: 'der Vorratsschrank', home: 'fix', act: ['nevera'] },
  lavabo: { art: () => sinkBathArt(), fw: 1, fh: 1, es: 'el lavabo', de: 'das Waschbecken', home: 'fix', act: ['lavarse'] },
  vater: { art: () => toiletArt(), fw: 1, fh: 1, es: 'el váter', de: 'die Toilette', home: 'fix' },
  ducha: { art: () => showerArt(), fw: 2, fh: 1, es: 'la ducha', de: 'die Dusche', home: 'fix', act: ['ducharse'] },
  rotuloM: { art: v => wallLabelArt(['SALÓN', 'COMEDOR', 'DORMITORIO'][v]), fw: 3, fh: 1, wall: true, lift: 14, solid: false, es: v => ['el salón', 'el comedor', 'el dormitorio'][v], de: v => ['das Wohnzimmer', 'das Esszimmer', 'das Schlafzimmer'][v] },
  mostradorM: { art: () => libDeskArt(4, 'CAJA'), fw: 4, fh: 1, es: 'el mostrador', de: 'die Verkaufstheke' },
  cajaM: { art: () => registerArt(), fw: 1, fh: 1, lift: 25, solid: false, onCounter: true, es: 'la caja', de: 'die Kasse' },
  patitas: { art: () => patitasStandArt(), fw: 3, fh: 1, es: 'el puesto de Patitas', de: 'der Stand von „Patitas" (Tierhilfe)', sh: [24, 3] },
  corral: { art: f => patitasPenArt(f), frames: 2, fps: 0.7, fw: 3, fh: 1, es: 'los animales de Patitas', de: 'die Tiere von „Patitas" – sie suchen ein Zuhause', home: 'corral', sh: [24, 3] }
});
BUILDINGS.muebles = { kind: 'muebles', es: 'Muebles Sol', de: 'das Möbelhaus „Muebles Sol"', enter: { map: 'muebles', tx: 8, ty: 11, dir: 2 } };
MAP_DEFS.piso = buildPiso;
MAP_DEFS.muebles = buildMuebles;
{
  const base = MAP_DEFS.town;
  MAP_DEFS.town = () => {
    const d = base();
    const i = d.buildings.findIndex(b => b[0] === 'house' && b[1] === 44 && b[2] === 0);
    if (i >= 0) d.buildings[i] = ['muebles', 44, 0, 8, 8, 13];
    d.props = d.props.filter(p => !(p[0] === 'lavanda' && p[1] === 16 && p[2] === 15));
    d.props.push(['patitas', 15, 14], ['corral', 15, 16], ['lavanda', 12, 15, 1]);
    d.npcs.push('remedios', 'ines');
    return d;
  };
}
Object.assign(NPCS, {
  remedios: {
    name: 'Remedios', role: 'dueña del piso', roleDe: 'Vermieterin', place: 'Calle de las Flores', mood: 'charlatana', moodDe: 'gesprächig',
    look: { skin: SKIN[0], hair: HAIR.gray, hairStyle: 'curly', top: '#8e5a7a', skirt: '#4a3a4a', shoes: '#3a2a22', glasses: true },
    map: 'town', tx: 16, ty: 31, dir: 0, reach: 1.8, voice: { pitch: 1.05, female: true }, dlg: 'remedios'
  },
  rafa: {
    name: 'Rafa', role: 'vendedor', roleDe: 'Verkäufer', place: 'Muebles Sol', mood: 'muy amable', moodDe: 'sehr freundlich',
    look: { skin: SKIN[1], hair: HAIR.black, hairStyle: 'short', top: '#f2c33c', pants: '#3a3a44', beard: HAIR.black },
    map: 'muebles', tx: 13, ty: 8, dir: 0, reach: 2.5, voice: { pitch: 0.9 }, dlg: 'rafa'
  },
  ines: {
    name: 'Inés', role: 'voluntaria', roleDe: 'Ehrenamtliche bei „Patitas"', place: 'Parque de los Niños', mood: 'cariñosa', moodDe: 'herzlich',
    look: { skin: SKIN[2], hair: HAIR.chestnut, hairStyle: 'pony', top: '#3f8a8a', pants: '#3b3f58' },
    map: 'town', tx: 16, ty: 13, dir: 0, reach: 2.4, voice: { pitch: 1.15, female: true }, dlg: 'ines'
  }
});
Object.assign(PLACE_NPCS, { muebles: ['rafa'], casa: ['remedios'], parque: ['leo', 'ines'] });
PLACES.splice(4, 0, { id: 'muebles', es: 'Muebles Sol', short: 'Muebles Sol', de: 'das Möbelhaus „Muebles Sol"', bld: 'muebles', map: 'muebles', kind: 'b' });
{
  const casa = PLACES.find(p => p.id === 'casa');
  casa.map = 'piso';
  Object.defineProperty(casa, 'soon', { get: () => (S && S.home && S.home.keys ? '' : 'Die Schlüssel bekommst du von Remedios vor dem Haus.'), configurable: true });
}
SIGNS.casa = { title: 'Calle de las Flores, 7', lines: [['Tu casa. Todavía no tienes las llaves. Remedios, la dueña, te espera delante de la puerta.', 'Dein Zuhause. Du hast noch keine Schlüssel. Remedios, die Vermieterin, wartet vor der Tür auf dich.']] };

// ---------- Aktionen ----------
Object.assign(ACTS, {
  sentarseH: { home: true, verb: 'Sentarse', de: 'Hinsetzen' },
  dormir: { home: true, verb: 'Acostarse', de: 'Hinlegen (und speichern)' },
  encender: { home: true, verb: 'Encender', de: 'Einschalten' },
  apagar: { home: true, verb: 'Apagar', de: 'Ausschalten' },
  tele: { home: true, verb: 'Ver la tele', de: 'Fernsehen (Filme aus der Videothek)' },
  radio: { home: true, verb: 'Escuchar la radio', de: 'Radio hören (Lieder)' },
  leer: { home: true, verb: 'Leer', de: 'Lesen' },
  estudiar: { home: true, verb: 'Estudiar', de: 'Lernen (Vokabeltest)' },
  ropa: { home: true, verb: 'Cambiarse de ropa', de: 'Sich umziehen' },
  espejo: { home: true, verb: 'Mirarse', de: 'In den Spiegel schauen' },
  hora: { home: true, verb: 'Mirar la hora', de: 'Auf die Uhr schauen' },
  abrir: { home: true, verb: 'Abrir', de: 'Öffnen' },
  nevera: { home: true, verb: 'Abrir', de: 'Öffnen (Einkäufe einräumen)' },
  cocinar: { home: true, verb: 'Cocinar', de: 'Kochen' },
  lavarse: { home: true, verb: 'Lavarse las manos', de: 'Hände waschen' },
  ducharse: { home: true, verb: 'Ducharse', de: 'Duschen' }
});

// ---------- Wohnung: Logik ----------
const Home = {
  h() { return S.home; },
  uid() { return S.home.next++; },
  // Haustür in der Stadt öffnen bzw. (neues Spiel ohne Schlüssel) schließen
  patch(M) {
    if (!M || M.id !== 'town') return;
    const keys = !!(S && S.home && S.home.keys), it = M.inter.find(i => i.bld === 'home' && (i.kind === 'sign' || i.kind === 'door'));
    if (!it) return;
    if (keys && it.kind === 'sign') {
      const dx = it.goal.tx, dy = it.goal.ty - 1, i = dy * M.w + dx;
      M.solid[i] = 0; M.trig.set(i, PISO_ENTRY);
      Object.assign(it, { kind: 'door', verb: 'Entrar', es: 'tu casa', de: 'dein Zuhause', y: dy * T + 12, goal: { tx: dx, ty: dy, exact: true }, to: PISO_ENTRY });
      delete it.sign; delete it.face;
    } else if (!keys && it.kind === 'door') {
      const dx = it.goal.tx, dy = it.goal.ty, i = dy * M.w + dx;
      M.solid[i] = 1; M.trig.delete(i);
      Object.assign(it, { kind: 'sign', sign: 'casa', verb: 'Mirar', es: 'la puerta', de: 'die Tür', y: dy * T + 14, goal: { tx: dx, ty: dy + 1, exact: true }, face: 2 });
      delete it.to;
    }
  },
  rebuild() {
    delete World.maps.piso;
    if (Game.mapId !== 'piso') return;
    const p = Game.player;
    Game.M = World.get('piso');
    const tx = Math.floor(p.x / T), ty = Math.floor((p.y - 2) / T);
    if (tileSolid(Game.M, tx, ty)) { const nf = nearestFree(Game.M, tx, ty); if (nf) { p.x = nf[0] * T + 8; p.y = nf[1] * T + 12; p.sy = p.y; } }
    Game.focus = null; Game.lastTile = Game.tileIndex(p.x, p.y);
    Pet.sync();
  },
  onEnter(id) { this.hudBtn(); if (id !== 'piso' && Deco.on) Deco.stop(); },
  hudBtn() { const b = $('#bDeco'); if (!b) return; if (!b.onclick) b.onclick = () => Deco.start(); b.hidden = !(S && Game.mapId === 'piso') || Deco.on; },
  // ---------- Schlüssel und Mietvertrag ----------
  contract() {
    const f = { addr: null, read: false, ink: 0 }, addrs = ['Calle Mayor, 12', 'Calle de las Flores, 7', 'Plaza de la Fuente, 3'];
    const lab = (es, de) => '<div class="fl2">' + libWord(es) + '<small>' + esc(de) + '</small></div>';
    let h = libHead('Contrato de alquiler', 'Mietvertrag');
    h += '<div class="ctext">' + HOME_CONTRACT.map(([es, de]) => '<p>' + libWord(es) + '<small>' + esc(de) + '</small></p>').join('') + '</div><div class="form">';
    h += lab('Inquilino o inquilina', 'Mieter oder Mieterin (dein Name)') + '<input id="cName" maxlength="24" autocomplete="off">';
    h += lab('Dirección del piso', 'Adresse der Wohnung') + '<div class="chips" data-k="addr">' + addrs.map(a => '<button data-v="' + esc(a) + '">' + esc(a) + '</button>').join('') + '</div>';
    h += lab('He leído el contrato.', 'Ich habe den Vertrag gelesen.') + '<div class="chips" data-k="read"><button data-v="1">' + libWord('Sí') + '</button></div>';
    h += lab('Firma', 'Unterschrift – mit Finger oder Maus') + '<div class="sigw"><canvas id="cSig" width="560" height="150"></canvas><button class="lnk" id="cClr">Borrar</button></div>';
    h += '</div><p class="fmsg" id="cMsg"></p><div class="row"><button class="btn" id="cOk">Firmar ▸</button><span class="hint" style="align-self:center">Unterschreiben</span></div>';
    h += '<p class="hint">Die Unterschrift wird nicht gespeichert – sie gehört nur zum Spiel.</p>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
    const name = P.querySelector('#cName'); name.value = S.name || '';
    P.querySelectorAll('.chips').forEach(c => c.querySelectorAll('button').forEach(b => b.onclick = () => { f[c.dataset.k] = b.dataset.v; c.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); }));
    sigPad(P.querySelector('#cSig'), P.querySelector('#cClr'), f);
    const msg = t => { P.querySelector('#cMsg').textContent = t; };
    P.querySelector('#cOk').onclick = () => {
      if (!name.value.trim()) return msg('Trag bitte deinen Namen ein (Inquilino o inquilina).');
      if (!f.addr) return msg('Wähle die Adresse der Wohnung (Dirección).');
      if (f.addr !== 'Calle de las Flores, 7') return msg('Schau nochmal in den Vertrag: Die Wohnung ist in der Calle de las Flores, Hausnummer 7.');
      if (!f.read) return msg('Bestätige, dass du den Vertrag gelesen hast („He leído el contrato").');
      if (f.ink < 60) return msg('Unterschreib bitte im Feld „Firma".');
      S.home.signed = true; S.home.contract = { name: name.value.trim(), ts: Date.now() };
      Game.save(); UI.closePanel();
      const n = Game.M.npcs.find(x => x.id === 'remedios');
      Dlg.start('remedios', n || null);
    };
  },
  giveKeys() {
    if (S.home.keys) return;
    S.home.keys = true;
    S.items.push({ id: 'llaves', es: 'las llaves de tu piso', de: 'die Schlüssel deiner Wohnung (Calle de las Flores, 7)', ts: Date.now() });
    this.patch(World.get('town'));
    delete ArtCache['mapimg:town'];
    Game.save(); UI.updateHud();
  },
  afterKeys() { const it = Game.M.inter.find(i => i.bld === 'home'); if (it) Game.hl = { x: it.x, y: it.y - 26, t: 9 }; UI.toast('Deine Haustür ist jetzt offen – tippe auf die Tür.'); },
  remOpts() {
    const o = [], W = this.walkJob();
    if (W.job) o.push({ t: 'Ya hemos vuelto.', d: 'Wir sind zurück.', go: () => Pet.walkBack() });
    else o.push({ t: '¿Saco a pasear a Chispa?', d: 'Soll ich mit Chispa Gassi gehen?', go: () => W.n >= 2 ? 'w6' : 'w0' });
    o.push({ t: '¿Se permiten mascotas en el piso?', d: 'Sind Haustiere in der Wohnung erlaubt?', go: 'm1' });
    o.push({ t: '¿Dónde puedo comprar muebles?', d: 'Wo kann ich Möbel kaufen?', go: 'k3b' });
    o.push({ t: 'Nada, gracias. ¡Hasta luego!', d: 'Nichts, danke. Bis später!', go: 'bye' });
    return o;
  },
  walkJob() { const w = S.home.walk; if (w.day !== dayNum()) { w.day = dayNum(); w.n = 0; } return w; },
  // ---------- Möbel benutzen ----------
  furnOf(it) { return it && it.v != null ? S.home.furn.find(f => f.u === it.v) : null; },
  interact(it) {
    const p = Game.player;
    if (Game.pendingAct && !it.home.startsWith('cat:')) { const k = Game.pendingAct; Game.pendingAct = null; Game.doAct(it, k); return; }
    if (it.home.startsWith('cat:')) {
      if (!Game.inReach(it)) { Game.walkTo(it); return; }
      const dx = it.x - p.x, dy = it.y - p.y; p.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 3) : (dy < 0 ? 2 : 0);
      Muebles.catalog(it.home.slice(4)); return;
    }
    if (it.home === 'pet') { Pet.card(it); return; }
    if (it.home === 'corral') { const ii = Game.M.inter.find(i => i.kind === 'npc' && i.id === 'ines'); if (ii) Game.walkTo(ii); return; }
    const [sx, sy] = Render.toScreen(it.x, it.rect ? it.rect[1] : it.y - 16);
    Pop.card(it.es, this.deOf(it), sx, sy, this.actsOf(it), it);
  },
  deOf(it) {
    const f = this.furnOf(it);
    if (f && f.id === 'cuencos' && S.pet) return it.de + ' · ' + Pet.needDe();
    return it.de;
  },
  actsOf(it) {
    const f = this.furnOf(it);
    if (!f) return PROP_TYPES[it.type] && PROP_TYPES[it.type].act || [];
    const D = FURN[f.id];
    if (f.id === 'lampara' || f.id === 'mesilla') return [S.home.off[f.u] ? 'encender' : 'apagar'];
    if (f.id === 'cuencos') return S.pet ? ['pienso', 'aguaM'] : [];
    if (f.id === 'pelota') return S.pet ? ['jugar'] : [];
    if (D.seat && f.r === 2) return [];
    return D.use || [];
  },
  doAct(it, key) {
    const p = Game.player, f = this.furnOf(it), M = Game.M;
    const face = () => { const dx = it.x - p.x, dy = it.y - 6 - p.y; p.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 3) : (dy < 0 ? 2 : 0); };
    S.acts[key] = (S.acts[key] || 0) + 1; Game.dirty = true;
    if (Pet.act(it, key)) return;
    if (key === 'sentarseH') {
      const [fw, fh] = [it.fw || 1, it.fh || 1], cx = (it.tx + fw / 2) * T, by = (it.ty + fh) * T, r = f ? f.r : 0;
      const seatY = FURN[f.id].seat && f.id === 'taburete' ? by - 31 : by - 33;
      p.seat = { x: cx, y: seatY, stand: [p.x, p.y] }; p.x = cx; p.y = r === 2 ? by - 18 : by + 1; p.sy = p.y; p.dir = 0;
      Game.stopWalking(); Game.marker = null;
      Say.show('Te sientas en ' + fName(f.id, f.c) + '. ¡Qué cómodo!', 'Du setzt dich auf ' + FURN[f.id].de.replace(/^(der|die|das) /, m => ({ 'der ': 'den ', 'die ': 'die ', 'das ': 'das ' }[m])) + '. Wie bequem!');
      return;
    }
    face();
    if (key === 'dormir') {
      $('#fade').classList.add('on'); Game.busy = true;
      const h = new Date().getHours(), night = h >= 21 || h < 6;
      setTimeout(() => {
        $('#fade').classList.remove('on'); Game.busy = false; S.home.slept++;
        Game.save(true);
        Say.show(night ? 'Te acuestas y duermes un poco. ¡Buenas noches! (Partida guardada)' : 'Te acuestas y descansas un rato. ¡Qué bien! (Partida guardada)', night ? 'Du legst dich hin und schläfst ein bisschen. Gute Nacht! (Spiel gespeichert)' : 'Du legst dich hin und ruhst dich ein Weilchen aus. Wie schön! (Spiel gespeichert)', f && f.id === 'colchon' ? 'Das alte „colchón" ist ziemlich unbequem – bei Muebles Sol gibt es richtige Betten.' : '');
      }, 1300);
      return;
    }
    if (key === 'encender' || key === 'apagar') {
      if (key === 'encender') delete S.home.off[f.u]; else S.home.off[f.u] = true;
      const n = f.id === 'mesilla' ? 'la lámpara de la mesilla' : fName(f.id, f.c), nd = f.id === 'mesilla' ? 'die Nachttischlampe' : 'die Stehlampe';
      Say.show((key === 'encender' ? 'Enciendes ' : 'Apagas ') + n + '.', 'Du schaltest ' + nd + (key === 'encender' ? ' ein.' : ' aus.'), Game.phase === 'day' ? 'Das Licht siehst du vor allem abends und nachts (echte Uhrzeit).' : '');
      return;
    }
    if (key === 'tele') { Say.hide(); Cine.videoteca(); return; }
    if (key === 'radio') { Say.hide(); Music.panel(); return; }
    if (key === 'leer') { this.bookshelf(); return; }
    if (key === 'estudiar') { if (!S.vocab.length) { Say.show('Tu cuaderno de vocabulario está vacío.', 'Dein Vokabelheft ist leer. Speichere Wörter mit „+", dann kannst du hier üben.'); return; } Trainer.start(true); return; }
    if (key === 'ropa') { this.wardrobe(); return; }
    if (key === 'espejo') { Say.show(fill('Te miras en el espejo. ¡Qué guap[o|a] estás hoy!'), 'Du schaust in den Spiegel. Wie gut du heute aussiehst!'); return; }
    if (key === 'hora') { Dlg.sign('reloj'); return; }
    if (key === 'abrir') {
      if (!S.home.opened) {
        S.home.opened = true; S.home.store.push({ u: this.uid(), id: 'foto', c: '' });
        Say.show('Abres la caja. Dentro hay platos, ropa y una foto de tu familia.', 'Du öffnest den Karton. Darin sind Teller, Kleidung und ein Foto deiner Familie.', 'Das Foto findest du jetzt unter „Decorar" – du kannst es an eine Wand hängen.');
      } else Say.show('La caja está vacía.', 'Der Karton ist leer. Mit „Decorar" kannst du ihn wegräumen.');
      return;
    }
    if (key === 'nevera') { this.fridge(); return; }
    if (key === 'cocinar') { this.cook(); return; }
    if (key === 'lavarse') { Say.show('Te lavas las manos con agua y jabón.', 'Du wäschst dir die Hände mit Wasser und Seife.'); return; }
    if (key === 'ducharse') { Say.show('Te duchas con agua caliente. ¡Qué bien!', 'Du duschst mit warmem Wasser. Wie schön!'); return; }
  },
  // ---------- Bücherregal ----------
  bookshelf() {
    let h = libHead('Tu estantería', 'Dein Bücherregal');
    const books = [];
    if (S.lib && S.lib.gift) books.push(HOME_READING);
    if (books.length) h += books.map(r => Library.bookRow(r).replace('data-read="', 'data-hread="')).join('');
    else h += '<div class="empty"><p>' + libWord('Todavía no tienes libros.') + '</p><p class="hint">Noch keine Bücher. Carmen in der Bibliothek schenkt dir eins, wenn du drei Bücher gelesen hast.</p></div>';
    h += '<div class="row"><button class="btn sec" data-mis>' + libWord('Mis textos') + '</button></div>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
    P.querySelectorAll('[data-hread]').forEach(b => b.onclick = () => Reader.open(Reader.fromReading(HOME_READING)));
    P.querySelector('[data-mis]').onclick = () => MyTexts.panel();
  },
  // ---------- Kleiderschrank ----------
  wardrobe() {
    const tops = ['rojo', 'azul', 'verde', 'amarillo', 'blanco', 'negro', 'rosa', 'naranja'], pants = ['azul', 'negro', 'gris', 'marron', 'blanco'];
    const hexT = { rojo: '#b5413a', azul: '#3f6aa8', verde: '#4f8a4a', amarillo: '#e0b33e', blanco: '#ece6d8', negro: '#3b3539', rosa: '#e08aa8', naranja: '#e0782a' };
    const hexP = { azul: '#384a6b', negro: '#2f2f38', gris: '#6a6e74', marron: '#5b4a3a', blanco: '#d8d2c4' };
    const cur = { t: S.home.top || null, p: S.home.pants || null };
    const pl = c => c === 'marron' ? 'marrones' : c === 'gris' ? 'grises' : c === 'azul' ? 'azules' : COL_ES[c][0] + 's';
    const sent = () => 'Hoy llevo ' + (cur.t ? 'una camiseta ' + COL_ES[cur.t][1] : 'mi ropa de siempre') + (cur.p ? ' y unos pantalones ' + pl(cur.p) : '') + '.';
    const draw = () => {
      let h = libHead('El armario', 'Kleiderschrank');
      h += '<img class="wport" alt="" src="' + portraitURL(S.look, 5) + '">';
      h += '<div class="fl2">' + libWord('La camiseta') + '<small>das T-Shirt</small></div><div class="chips">' + tops.map(c => '<button data-t="' + c + '" aria-pressed="' + (cur.t === c) + '"><i class="swc" style="background:' + hexT[c] + '"></i>' + esc(COL_ES[c][1]) + '</button>').join('') + '</div>';
      h += '<div class="fl2">' + libWord('Los pantalones') + '<small>die Hose</small></div><div class="chips">' + pants.map(c => '<button data-p="' + c + '" aria-pressed="' + (cur.p === c) + '"><i class="swc" style="background:' + hexP[c] + '"></i>' + esc(pl(c)) + '</button>').join('') + '</div>';
      h += '<p class="say1">' + libWord(sent()) + '</p><p class="hint">Achte auf die Endung: „la camiseta roja" (weiblich), „los pantalones rojos" (männlich, Plural).</p>';
      const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
      P.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { cur.t = b.dataset.t; S.home.top = cur.t; S.look = Object.assign({}, S.look, { top: hexT[cur.t] }); delete S.look.jacketOpen; this.reLook(); draw(); Voice.say(sent()); });
      P.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { cur.p = b.dataset.p; S.home.pants = cur.p; S.look = Object.assign({}, S.look, { pants: hexP[cur.p] }); delete S.look.skirt; this.reLook(); draw(); Voice.say(sent()); });
    };
    draw();
  },
  reLook() { Game.player.frames = makeCharacter(S.look); delete Game.portraits.me; Game.save(); },
  // ---------- Kühlschrank, Gefrierfach, Vorratsschrank ----------
  whereOf(id) {
    const P = PRODUCTS[id], s = P.sec;
    if (s === 'congelados') return ['congelador'];
    if (P.deli || ['lacteos', 'huevos'].includes(s) || id === 'lechuga' || id === 'tomates') return ['nevera'];
    if (s === 'fruta' || s === 'bebidas1' || s === 'bebidas2') return ['nevera', 'despensa'];
    if (id === 'huevos6' || id === 'huevos12') return ['nevera', 'despensa'];
    return ['despensa'];
  },
  fridge() {
    const H0 = S.home, L = S.shop && S.shop.list, rosa = L && L.state === 'active';
    const PL = { nevera: ['la nevera', 'Kühlschrank'], congelador: ['el congelador', 'Gefrierfach'], despensa: ['la despensa', 'Vorratsschrank'] };
    let msg = null;
    const draw = () => {
      let h = libHead('La cocina', 'Kühlschrank und Vorratsschrank');
      h += msg ? '<div class="ai" data-ctx="' + esc(msg[0]) + '">' + wordsHTML(msg[0]) + '<small>' + esc(msg[1]) + '</small></div>' : '';
      h += '<h3>' + libWord('En tu bolsa') + '</h3>';
      if (rosa) h += '<p class="hint">Gerade trägst du Rosas Einkauf. Bring ihn erst zu Rosa – danach kannst du deine eigenen Sachen einräumen.</p>';
      else if (!(S.bag || []).length) h += '<p class="hint">Deine Einkaufstasche ist leer. Im Supermarkt kannst du einkaufen.</p>';
      else h += '<p class="hint">Wohin gehört das? Tippe auf den richtigen Ort.</p><div class="prods">' + S.bag.map((e, i) => { const p = PRODUCTS[e.id]; return p ? '<div class="prod"><img class="pic" alt="" src="' + productIcon(p) + '"><div class="pi">' + Shop.word(cap(qtyES(e.id, e.q)), 'pn') + '<small>' + esc(qtyDe(e.id, e.q)) + '</small><div class="pw3">' + Object.keys(PL).map(k => '<button class="btn sec sm" data-i="' + i + '" data-to="' + k + '">' + esc(PL[k][0]) + '</button>').join('') + '</div></div></div>' : ''; }).join('') + '</div>';
      for (const k of Object.keys(PL)) {
        const L2 = H0.fridge[k];
        h += '<h3>' + libWord(cap(PL[k][0])) + ' <small>' + PL[k][1] + '</small></h3>' + (L2.length ? '<p class="inv">' + L2.map(e => Shop.word(qtyES(e.id, e.q))).join(' · ') + '</p>' : '<p class="hint">' + libWord(k === 'despensa' ? 'Está vacía.' : 'Está vacío.') + (k === 'nevera' ? ' ' : '') + '</p>');
      }
      if (H0.food.perro || H0.food.gato) h += '<p class="hint">Tierfutter: ' + (H0.food.perro ? H0.food.perro + ' Portionen für Hunde ' : '') + (H0.food.gato ? H0.food.gato + ' Portionen für Katzen' : '') + '</p>';
      const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
      P.querySelectorAll('[data-to]').forEach(b => b.onclick = () => {
        const e = S.bag[+b.dataset.i]; if (!e) return;
        const ok = this.whereOf(e.id), to = b.dataset.to, n = PRODUCTS[e.id].es;
        if (!ok.includes(to)) {
          msg = ['Mejor en ' + PL[ok[0]][0] + '.', '„' + cap(n) + '" gehört besser in: ' + PL[ok[0]][1] + '.']; Voice.say(msg[0]); draw(); return;
        }
        const L2 = H0.fridge[to], ex = L2.find(x => x.id === e.id);
        if (ex) ex.q += e.q; else L2.push({ id: e.id, q: e.q });
        if (e.id === 'piensoPerro') H0.food.perro += 10 * e.q;
        if (e.id === 'piensoGato') H0.food.gato += 10 * e.q;
        if (e.id === 'gatoLata') H0.food.gato += 2 * e.q;
        S.bag.splice(+b.dataset.i, 1);
        msg = ['Guardas ' + n + ' en ' + PL[to][0] + '.', 'Du räumst ' + PRODUCTS[e.id].de + ' in: ' + PL[to][1] + '.'];
        Voice.say(msg[0]);
        H0.put++; Shop.hud(); UI.updateHud(); Game.save(); draw();
      });
    };
    draw();
  },
  cook() {
    const N = S.home.fridge.nevera, D = S.home.fridge.despensa, has = id => N.concat(D).find(e => e.id === id && e.q > 0);
    const take = id => { for (const L of [N, D]) { const e = L.find(x => x.id === id); if (e) { e.q -= PRODUCTS[id].w ? Math.min(e.q, 250) : 1; if (e.q <= 0) L.splice(L.indexOf(e), 1); return; } } };
    const eggs = has('huevos6') || has('huevos12'), pat = has('patatas');
    if (eggs && pat) { take(eggs.id); take('patatas'); Say.show('Haces una tortilla de patatas. ¡Qué rica!', 'Du machst eine Tortilla mit Kartoffeln. Wie lecker!'); }
    else if (has('pasta') && has('tomate')) { take('pasta'); take('tomate'); Say.show('Cocinas pasta con tomate. ¡Mmm!', 'Du kochst Nudeln mit Tomatensoße. Mmm!'); }
    else if (eggs) { take(eggs.id); Say.show('Te haces unos huevos fritos.', 'Du machst dir Spiegeleier.'); }
    else if (has('cafe')) Say.show('Te preparas un café. ¡Qué bien huele!', 'Du kochst dir einen Kaffee. Wie gut das riecht!');
    else { Say.show('No hay nada para cocinar. La nevera está vacía.', 'Es gibt nichts zum Kochen. Der Kühlschrank ist leer.', 'Kauf im Supermarkt ein und räum die Sachen hier ein. Für eine Tortilla brauchst du Eier und Kartoffeln.'); return; }
    Game.save();
  },
  // ---------- Licht in der Wohnung (echte Uhrzeit) ----------
  lighting(b, M, ox, oy, bw, bh) {
    b.globalCompositeOperation = 'soft-light'; b.fillStyle = 'rgba(255,200,130,0.22)'; b.fillRect(0, 0, bw, bh); b.globalCompositeOperation = 'source-over';
    const ph = Game.phase; if (ph === 'day' || !S) return;
    const k = ph === 'night' ? 1 : 0.55;
    b.fillStyle = 'rgba(18,20,46,' + (0.42 * k) + ')'; b.fillRect(0, 0, bw, bh);
    b.globalCompositeOperation = 'lighter';
    for (const f of S.home.furn) {
      if ((f.id !== 'lampara' && f.id !== 'mesilla') || S.home.off[f.u]) continue;
      const x = (f.x + 0.5) * T - ox, y = (f.y + 1) * T - oy - (f.id === 'lampara' ? 36 : 16), r = f.id === 'lampara' ? 70 : 40;
      const g = b.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, 'rgba(255,200,120,' + 0.45 * k + ')'); g.addColorStop(1, 'rgba(255,180,90,0)');
      b.fillStyle = g; b.fillRect(x - r, y - r, r * 2, r * 2);
    }
    b.globalCompositeOperation = 'source-over';
    for (const e of M.ents) if (e.light && e.v != null && !S.home.off[e.v]) { b.globalAlpha = k; b.drawImage(e.light, Math.round(e.x - e.ax - ox), Math.round(e.y - e.ay - oy)); b.globalAlpha = 1; }
  }
};

// Unterschriftenfeld (Mietvertrag; gleiche Bedienung wie in der Bibliothek)
function sigPad(cv, clr, f) {
  const g = cv.getContext('2d');
  g.lineWidth = 4; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#1f3f88';
  let last = null;
  const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
  cv.onpointerdown = e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); last = pt(e); };
  cv.onpointermove = e => { if (!last) return; const p = pt(e); g.beginPath(); g.moveTo(last[0], last[1]); g.lineTo(p[0], p[1]); g.stroke(); f.ink += Math.hypot(p[0] - last[0], p[1] - last[1]); last = p; };
  cv.onpointerup = cv.onpointercancel = () => { last = null; };
  clr.onclick = () => { g.clearRect(0, 0, cv.width, cv.height); f.ink = 0; };
}
const HOME_CONTRACT = [
  ['Doña Remedios García alquila el piso bajo de la Calle de las Flores, 7.', 'Frau Remedios García vermietet die Erdgeschosswohnung in der Calle de las Flores 7.'],
  ['El piso tiene un salón con cocina, un dormitorio y un baño.', 'Die Wohnung hat ein Wohnzimmer mit Küche, ein Schlafzimmer und ein Bad.'],
  ['El alquiler de este mes ya está pagado.', 'Die Miete für diesen Monat ist schon bezahlt.'],
  ['Se permiten mascotas.', 'Haustiere sind erlaubt.'],
  ['Por favor, no hagas ruido después de las once de la noche.', 'Bitte sei nach elf Uhr abends leise.']
];
// Carmens Geschenk: ein kleines Buch mit Geschichten aus dem Viertel
const HOME_READING = {
  id: 'cuentos', lvl: 'A2', kind: 'cuento', title: 'Cuentos del barrio', titleDe: 'Geschichten aus dem Viertel',
  p: [
    [['Hace muchos años, en la Plaza de la Fuente no había fuente.', 'Vor vielen Jahren gab es auf der Plaza de la Fuente keinen Brunnen.'], ['Había un pozo viejo y un árbol muy grande.', 'Es gab einen alten Brunnenschacht und einen sehr großen Baum.'], ['Los vecinos iban allí todas las mañanas para buscar agua y hablar.', 'Die Nachbarn gingen jeden Morgen dorthin, um Wasser zu holen und zu reden.']],
    [['Un verano no llovió en tres meses.', 'Einen Sommer lang regnete es drei Monate nicht.'], ['El pozo se quedó casi sin agua y todos estaban preocupados.', 'Der Schacht hatte fast kein Wasser mehr, und alle waren besorgt.'], ['Entonces una niña tuvo una idea: «¿Por qué no compartimos el agua entre todos?»', 'Da hatte ein Mädchen eine Idee: „Warum teilen wir das Wasser nicht unter allen auf?"']],
    [['Cada familia llevó solo lo necesario.', 'Jede Familie nahm nur das Nötige mit.'], ['Así, el agua llegó para todos hasta el otoño.', 'So reichte das Wasser für alle bis zum Herbst.'], ['Años después, el barrio construyó la fuente.', 'Jahre später baute das Viertel den Brunnen.'], ['Dicen que la niña se llamaba Rosa.', 'Man sagt, das Mädchen hieß Rosa.']]
  ],
  q: [
    ['¿Qué había antes en la plaza?', 'Was gab es früher auf dem Platz?', ['Un pozo viejo y un árbol.', 'Una fuente nueva.', 'Un supermercado.']],
    ['¿Qué problema tuvo el barrio?', 'Welches Problem hatte das Viertel?', ['No llovió y había poca agua.', 'Hacía mucho frío.', 'No había árboles.']]
  ]
};

// =====================================================================
// Einrichten („Decorar"): Möbel aus dem Lager aufstellen, verschieben, drehen, wegräumen
// =====================================================================
const WALL_COLS = { blanco: '#f1ece0', amarillo: '#f2dfa0', azul: '#c9dcea', verde: '#d2e4c2', rosa: '#f0d2d6', naranja: '#f2cba2' };
const WALL_PL = { blanco: 'blancas', amarillo: 'amarillas', azul: 'azules', verde: 'verdes', rosa: 'rosa', naranja: 'naranja' };
const roomOf = (x, y) => x < 9 ? (y <= 8 ? 'el dormitorio' : 'el baño') : x >= 18 && y <= 8 ? 'la cocina' : 'el salón';
const Deco = {
  on: false, pick: null, sel: null, cam: { x: 0, y: 0 }, msg: null, paint: false, _fg: null,
  start() {
    if (!S || Game.mapId !== 'piso' || Game.blocked()) return;
    Game.standUp(); Game.stopWalking(); Pop.hide(); Say.hide();
    this.on = true; this.pick = null; this.sel = null; this.msg = null; this.paint = false;
    this.cam = { x: Game.player.x, y: Game.player.y - 8 };
    Home.hudBtn(); this.bar(); Game.refreshPrompt(true);
  },
  stop() {
    if (this.pick && this.pick.orig) { S.home.furn.push(this.pick.orig); this.pick = null; Home.rebuild(); }
    this.on = false; this.pick = null; this.sel = null; this.paint = false;
    $('#deco').hidden = true; Home.hudBtn(); Game.save(); Game.refreshPrompt(true); UI.updateHud();
  },
  update(dt) {
    const ax = Input.axis();
    if (ax.x || ax.y) { this.cam.x += ax.x * 150 * dt; this.cam.y += ax.y * 150 * dt; this.clampCam(); }
  },
  clampCam() { const M = Game.M; this.cam.x = clamp(this.cam.x, 0, M.w * T); this.cam.y = clamp(this.cam.y, 0, M.h * T); },
  pan(dx, dy) { this.cam.x -= dx * Render.dpr / Render.S; this.cam.y -= dy * Render.dpr / Render.S; this.clampCam(); },
  inset() { const el = $('#deco'); return el && !el.hidden ? el.offsetHeight + 12 : 0; },
  tap(cx, cy) {
    const [wx, wy] = Render.toWorld(cx, cy), tx = Math.floor(wx / T), ty = Math.floor(wy / T);
    if (this.paint) return;
    if (this.pick) { this.moveTo(tx, ty); return; }
    const f = this.at(tx, ty);
    this.sel = f ? f.u : null; this.msg = null;
    if (f) Voice.say(fName(f.id, f.c));
    this.bar();
  },
  at(tx, ty) { // zuerst Wandsachen, dann Möbel, zuletzt Teppiche
    let best = null, bp = -1;
    for (const f of S.home.furn) {
      const D = FURN[f.id], [fw, fh] = fSize(f.id, f.r);
      const hit = D.wall ? ty >= 1 && ty <= 3 && tx >= f.x && tx < f.x + fw : tx >= f.x && tx < f.x + fw && ty >= f.y - (D.rug ? 0 : 1) && ty < f.y + fh;
      if (!hit) continue;
      const pr = D.wall ? 3 : D.rug ? 1 : 2 + f.y / 100;
      if (pr > bp) { bp = pr; best = f; }
    }
    return best;
  },
  fixGrid() {
    if (this._fg) return this._fg;
    const g = new Uint8Array(24 * 16);
    for (const [t, x, y] of PISO_FIX) { const P = PROP_TYPES[t]; if (P.wall) continue; for (let j = 0; j < P.fh; j++) for (let i = 0; i < P.fw; i++) g[(y + j) * 24 + x + i] = 1; }
    return (this._fg = g);
  },
  wallFix(x) { return PISO_FIX.some(([t, x0]) => PROP_TYPES[t].wall && x >= x0 && x < x0 + PROP_TYPES[t].fw); },
  // true oder ein Grund (deutsch), warum es hier nicht geht
  canPlace(k, u) {
    const D = FURN[k.id], [fw, fh] = fSize(k.id, k.r), others = S.home.furn.filter(f => f.u !== u), def = buildPiso();
    const tile = (x, y) => (def.tiles[y] && def.tiles[y][x]) || '#', floor = (x, y) => 'KHWG'.includes(tile(x, y));
    if (D.wall) {
      for (let i = 0; i < fw; i++) { const x = k.x + i; if (!'EO'.includes(tile(x, 2))) return 'Bilder, Spiegel und Uhren gehören an eine Wand.'; if (this.wallFix(x)) return 'Da ist schon ein Fenster oder ein Schrank.'; }
      for (const f of others) if (FURN[f.id].wall) { const w2 = fSize(f.id, f.r)[0]; if (k.x < f.x + w2 && f.x < k.x + fw) return 'Da hängt schon etwas.'; }
      return true;
    }
    const fix = this.fixGrid();
    for (let j = 0; j < fh; j++) for (let i = 0; i < fw; i++) {
      const x = k.x + i, y = k.y + j;
      if (!floor(x, y)) return 'Da ist eine Wand.';
      if (PISO_KEEP.some(([a, b]) => a === x && b === y)) return x === 9 ? 'Die Tür muss frei bleiben.' : 'Der Eingang muss frei bleiben.';
      if (fix[y * 24 + x]) return 'Da steht schon etwas.';
      for (const f of others) {
        const D2 = FURN[f.id]; if (D2.wall || !!D2.rug !== !!D.rug) continue;
        const [w2, h2] = fSize(f.id, f.r); if (x >= f.x && x < f.x + w2 && y >= f.y && y < f.y + h2) return 'Da steht schon etwas.';
      }
    }
    // Wege: jede freie Bodenkachel vom Eingang aus erreichbar, alles Benutzbare mit freiem Platz daneben
    const g = fix.slice(), all = others.concat([k]);
    for (const f of all) { const D2 = FURN[f.id]; if (D2.wall || D2.rug || D2.solid === false) continue; const [w2, h2] = fSize(f.id, f.r); for (let j = 0; j < h2; j++) for (let i = 0; i < w2; i++) g[(f.y + j) * 24 + f.x + i] = 1; }
    const seen = new Uint8Array(24 * 16), q = [14 * 24 + 11]; seen[q[0]] = 1;
    for (let qi = 0; qi < q.length; qi++) {
      const c = q[qi], cx = c % 24, cy = (c / 24) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = cx + dx, ny = cy + dy, ni = ny * 24 + nx; if (!floor(nx, ny) || seen[ni] || g[ni]) continue; seen[ni] = 1; q.push(ni); }
    }
    for (let y = 1; y < 15; y++) for (let x = 1; x < 23; x++) if (floor(x, y) && !g[y * 24 + x] && !seen[y * 24 + x]) return 'So versperrst du den Weg.';
    const near = (x0, y0, w, h) => { for (let y = y0 - 1; y <= y0 + h; y++) for (let x = x0 - 1; x <= x0 + w; x++) { const side = (x === x0 - 1 || x === x0 + w) !== (y === y0 - 1 || y === y0 + h); if (side && x >= 0 && y >= 0 && seen[y * 24 + x]) return true; } return false; };
    for (const f of all) { const D2 = FURN[f.id]; if (D2.wall || D2.rug || !D2.use || D2.solid === false) continue; const [w2, h2] = fSize(f.id, f.r); if (!near(f.x, f.y, w2, h2)) return f === k ? 'So kommst du nicht mehr heran.' : 'So kommst du an ' + FURN[f.id].de + ' nicht mehr heran.'; }
    for (const [t, x, y] of PISO_FIX) { const P = PROP_TYPES[t]; if (P.wall || !P.act) continue; if (!near(x, y, P.fw, P.fh)) return 'So kommst du an ' + P.de + ' nicht mehr heran.'; }
    return true;
  },
  check() { const k = this.pick, r = this.canPlace(k, k.u); k.ok = r === true; this.msg = k.ok ? null : [r, '', true]; },
  moveTo(tx, ty) {
    const k = this.pick; if (!k) return;
    const D = FURN[k.id], [fw, fh] = fSize(k.id, k.r);
    k.x = clamp(tx - Math.floor((fw - 1) / 2), 1, 23 - fw);
    k.y = D.wall ? 2 : clamp(ty - Math.floor((fh - 1) / 2), 1, 15 - fh);
    this.check(); this.bar();
  },
  take(i) {
    const s = S.home.store[i]; if (!s) return;
    this.pick = { u: s.u, id: s.id, c: s.c, r: fRots(s.id)[0], from: 'store' }; this.sel = null;
    this.moveTo(Math.floor(this.cam.x / T), Math.floor(this.cam.y / T));
    Voice.say(fName(s.id, s.c));
  },
  put() {
    const k = this.pick; if (!k || !k.ok) return;
    if (k.from === 'store') S.home.store = S.home.store.filter(s => s.u !== k.u);
    S.home.furn.push({ u: k.u, id: k.id, c: k.c, x: k.x, y: k.y, r: k.r });
    if (FURN[k.id].p) S.home.placed = true;
    const D = FURN[k.id], es = cap(fName(k.id, k.c)) + (D.g.endsWith('p') ? ' están en ' : ' está en ') + roomOf(k.x, k.y) + '.';
    this.msg = [es, ''];
    this.pick = null; this.sel = null; Home.rebuild(); Voice.say(es); Game.save(); UI.updateHud(); this.bar();
  },
  cancel() { if (this.pick && this.pick.orig) { S.home.furn.push(this.pick.orig); Home.rebuild(); } this.pick = null; this.sel = null; this.msg = null; this.bar(); },
  rot() {
    const k = this.pick || S.home.furn.find(f => f.u === this.sel); if (!k) return;
    const rs = fRots(k.id), r2 = rs[(rs.indexOf(k.r) + 1) % rs.length];
    if (this.pick) { k.r = r2; this.check(); this.bar(); return; }
    const test = Object.assign({}, k, { r: r2 }), ok = this.canPlace(test, k.u);
    if (ok !== true) { this.msg = [ok, '', true]; this.bar(); return; }
    k.r = r2; this.msg = null; Home.rebuild(); Game.save(); this.bar();
  },
  move() {
    const f = S.home.furn.find(x => x.u === this.sel); if (!f) return;
    S.home.furn = S.home.furn.filter(x => x !== f);
    this.pick = Object.assign({}, f, { from: 'furn', orig: f }); this.sel = null;
    Home.rebuild(); this.check(); this.bar();
  },
  stash() {
    const f = S.home.furn.find(x => x.u === this.sel); if (!f) return;
    S.home.furn = S.home.furn.filter(x => x !== f); S.home.store.unshift({ u: f.u, id: f.id, c: f.c });
    this.sel = null; this.msg = ['Guardas ' + fName(f.id, f.c) + '.', 'Du räumst ' + FURN[f.id].de + ' weg (ins Lager).'];
    Home.rebuild(); Game.save(); this.bar();
  },
  setWall(room, c) {
    S.home.walls[room] = WALL_COLS[c]; this._wc = Object.assign(this._wc || {}, { [room]: c });
    const es = 'Las paredes del ' + (room === 'dorm' ? 'dormitorio' : 'salón') + ' son ' + WALL_PL[c] + '.';
    this.msg = [es, '']; Voice.say(es);
    Home.rebuild(); Game.save(); this.bar();
  },
  bar() {
    const el = $('#deco'); if (!el) return;
    if (!this.on) { el.hidden = true; return; }
    const w = (t, cls) => '<span class="' + (cls || '') + '" data-ctx="' + esc(t) + '">' + wordsHTML(t) + '</span>';
    const btn = (a, es, de, dis) => '<button class="btn sm' + (a === 'cancel' || a === 'x' ? ' sec' : '') + '" data-a="' + a + '"' + (dis ? ' disabled' : '') + '>' + esc(es) + (S.settings.deHints ? '<small>' + esc(de) + '</small>' : '') + '</button>';
    let h = '<div class="dh"><b>' + w('Decorar') + '</b><small>Einrichten</small><span class="sp"></span>' + btn('done', 'Listo', 'fertig') + '</div>';
    if (this.msg) h += '<div class="dmsg' + (this.msg[2] ? ' bad' : '') + '">' + (this.msg[2] ? esc(this.msg[0]) : w(this.msg[0])) + (this.msg[1] ? '<small>' + esc(this.msg[1]) + '</small>' : '') + '</div>';
    const row = (id, c, r) => '<div class="drow"><img alt="" src="' + fIcon(id, c, r) + '"><div class="dn">' + w(cap(fName(id, c)), 'pn') + '<small>' + esc(fNameDe(id, c)) + '</small></div></div>';
    if (this.pick) {
      const k = this.pick;
      h += row(k.id, k.c, k.r) + '<div class="dbtns">' + (fRots(k.id).length > 1 ? btn('rot', 'Girar', 'drehen') : '') + btn('put', 'Poner aquí', 'hinstellen', !k.ok) + btn('cancel', 'Cancelar', 'abbrechen') + '</div>';
      h += '<p class="hint">' + (FURN[k.id].wall ? 'Tippe auf die Wand, wo es hängen soll.' : 'Tippe auf den Boden, wo es stehen soll.') + ' Grün = passt. Ziehen verschiebt die Ansicht.</p>';
    } else if (this.sel) {
      const f = S.home.furn.find(x => x.u === this.sel);
      if (f) h += row(f.id, f.c, f.r) + '<div class="dbtns">' + btn('move', 'Mover', 'verschieben') + (fRots(f.id).length > 1 ? btn('rot', 'Girar', 'drehen') : '') + btn('stash', 'Guardar', 'wegräumen') + btn('x', 'Cancelar', 'zurück') + '</div>';
    } else if (this.paint) {
      h += '<div class="dpaint">' + [['dorm', 'Las paredes del dormitorio', 'Schlafzimmer'], ['salon', 'Las paredes del salón', 'Wohnzimmer']].map(([k, es, de]) => '<div class="fl2">' + w(es) + '<small>' + de + '</small></div><div class="chips">' + Object.keys(WALL_COLS).map(c => '<button data-wall="' + k + '" data-c="' + c + '" aria-pressed="' + (S.home.walls[k] === WALL_COLS[c]) + '"><i class="swc" style="background:' + WALL_COLS[c] + '"></i>' + esc(WALL_PL[c]) + '</button>').join('') + '</div>').join('') + '</div><div class="dbtns">' + btn('x', 'Volver', 'zurück') + '</div>';
    } else {
      const st = S.home.store;
      h += '<div class="dlab">' + w('Tus cosas') + ' <small>Lager – tippe, um etwas aufzustellen</small></div>';
      h += st.length ? '<div class="dstore">' + st.map((s, i) => '<button class="ditem" data-take="' + i + '"><img alt="" src="' + fIcon(s.id, s.c) + '"><span>' + esc(cap(fName(s.id, s.c))) + '</span></button>').join('') + '</div>' : '<p class="hint">Dein Lager ist leer. Möbel gibt es bei Muebles Sol (Calle Mayor).</p>';
      h += '<p class="hint">Tippe in der Wohnung auf ein Möbelstück, um es zu verschieben, zu drehen oder wegzuräumen.</p><div class="dbtns">' + btn('paint', 'Pintar las paredes', 'Wände streichen') + '</div>';
    }
    el.innerHTML = h; el.hidden = false;
    el.querySelectorAll('[data-a]').forEach(b => b.onclick = e => {
      e.stopPropagation(); const a = b.dataset.a;
      if (a === 'done') this.stop(); else if (a === 'rot') this.rot(); else if (a === 'put') this.put(); else if (a === 'cancel') this.cancel();
      else if (a === 'move') this.move(); else if (a === 'stash') this.stash(); else if (a === 'paint') { this.paint = true; this.msg = null; this.bar(); }
      else if (a === 'x') { this.sel = null; this.paint = false; this.msg = null; this.bar(); }
    });
    el.querySelectorAll('[data-take]').forEach(b => b.onclick = () => this.take(+b.dataset.take));
    el.querySelectorAll('[data-wall]').forEach(b => b.onclick = () => this.setWall(b.dataset.wall, b.dataset.c));
  },
  // Vorschau beim Aufstellen (grün = passt, rot = geht nicht) und Rahmen ums gewählte Möbelstück
  draw(b, ox, oy) {
    const k = this.pick;
    if (k) {
      const D = FURN[k.id], [fw, fh] = fSize(k.id, k.r), y0 = D.wall ? 1 : k.y, hh = D.wall ? 3 : fh;
      const img = cached('ghost:' + k.id + ':' + k.c + ':' + k.r, () => D.art(k.c, k.r)), bx = (k.x + fw / 2) * T, by = (k.y + fh) * T - (D.wall ? D.lift : 0);
      b.globalAlpha = 0.8; b.drawImage(img, Math.round(bx - img.width / 2 - ox), Math.round(by - img.height - oy)); b.globalAlpha = 1;
      b.fillStyle = k.ok ? 'rgba(90,200,120,0.3)' : 'rgba(230,70,60,0.4)'; b.fillRect(k.x * T - ox, y0 * T - oy, fw * T, hh * T);
      b.strokeStyle = k.ok ? '#2f8a4a' : '#c8302a'; b.lineWidth = 1; b.strokeRect(k.x * T - ox + 0.5, y0 * T - oy + 0.5, fw * T - 1, hh * T - 1);
    }
    const f = this.sel && S.home.furn.find(x => x.u === this.sel);
    if (f) {
      const D = FURN[f.id], [fw, fh] = fSize(f.id, f.r), y0 = D.wall ? 1 : f.y, hh = D.wall ? 3 : fh;
      b.strokeStyle = '#ffd34d'; b.lineWidth = 1; b.setLineDash && b.setLineDash([2, 2]); b.strokeRect(f.x * T - ox + 0.5, y0 * T - oy + 0.5, fw * T - 1, hh * T - 1); b.setLineDash && b.setLineDash([]);
    }
  }
};

// =====================================================================
// Möbelhaus: Katalog je Zimmer, Kaufgespräch mit Rafa (lo/la, Farbe), Lieferung
// =====================================================================
const Muebles = {
  cur: null,
  catalog(cat) {
    const items = Object.keys(FURN).filter(id => FURN[id].cat === cat && FURN[id].p), sel = {};
    items.forEach(id => { sel[id] = (FURN[id].cols || FURN[id].motifs || [''])[0]; });
    const draw = () => {
      let h = '<div class="sh"><h2>' + Shop.word(FCATS[cat][0]) + '</h2><span class="tag">Muebles Sol · ' + FCATS[cat][1] + '</span><button class="sb" data-close aria-label="Schließen">✕</button></div><div class="furns">';
      for (const id of items) {
        const D = FURN[id], c = sel[id], cs = D.cols || D.motifs;
        h += '<div class="fitem"><img class="fpic" alt="" src="' + fIcon(id, c) + '"><div class="fi">' + Shop.word(cap(fName(id, c)), 'pn') + '<small>' + esc(fNameDe(id, c)) + '</small>';
        if (cs) h += '<div class="fcols">' + cs.map(x => '<button data-id="' + id + '" data-c="' + x + '" aria-pressed="' + (x === c) + '"><i class="swc" style="background:' + (FCOL[x] || '#d8cdb5') + '"></i>' + esc(COL_ES[x] ? COL_ES[x][fFem(D) ? 1 : 0] : MOTIF_ES[x][0]) + '</button>').join('') + '</div>';
        h += '</div><div class="fbuy"><span class="ptag">' + fmtEUR(D.p) + '</span><button class="btn sm" data-buy="' + id + '">Comprar' + (S.settings.deHints ? '<small>kaufen</small>' : '') + '</button></div></div>';
      }
      h += '</div><p class="hint">Wähle Farbe oder Motiv und tippe auf „Comprar" – Rafa an der Kasse hilft dir. Er liefert noch heute in deine Wohnung; dort stellst du es mit „Decorar" auf. Im Geldbeutel: ' + fmtEUR(S.money) + '</p>';
      const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
      P.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { sel[b.dataset.id] = b.dataset.c; Voice.say(fName(b.dataset.id, b.dataset.c)); draw(); });
      P.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => this.ask(b.dataset.buy, sel[b.dataset.buy]));
    };
    draw();
  },
  ask(id, c) { this.cur = { id, c }; UI.closePanel(); const n = Game.M.npcs.find(x => x.id === 'rafa'); Dlg.start('rafa', n || null); },
  prep() { const D = FURN[this.cur.id]; S.tmp.usted = true; S.tmp.price = D.p; S.tmp.v = Object.assign(S.tmp.v || {}, { total: eurosES(D.p), totalDe: fmtEUR(D.p) }); Dlg.after = () => { this.cur = null; }; },
  noun() { const k = this.cur, D = FURN[k.id]; return D.es + (k.c && MOTIF_ES[k.c] ? ' ' + MOTIF_ES[k.c][0] : ''); },
  b1ES() { const D = FURN[this.cur.id], pl = D.g.endsWith('p'); return cap(fDem(D)) + ' ' + this.noun() + (pl ? ' cuestan ' : ' cuesta ') + eurosES(D.p) + '. ' + (pl ? 'Son muy prácticos.' : fFem(D) ? '¡Es preciosa!' : '¡Es precioso!'); },
  b1De() { const D = FURN[this.cur.id]; return 'Dieses Stück (' + D.de + ') kostet ' + fmtEUR(D.p) + '. ' + (D.g.endsWith('p') ? 'Sie sind sehr praktisch.' : 'Es ist wunderschön!'); },
  colorQ() { const c = this.cur.c; return !!(c && COL_ES[c]); },
  b1Opts() {
    if (!this.colorQ()) return this.decideOpts();
    const D = FURN[this.cur.id], lo = fPron(D), wr = { lo: 'la', la: 'lo', los: 'las', las: 'los' }[lo], cp = colPhrase(this.cur.c), de = 'Haben Sie das ' + (this.cur.c === 'madera' ? 'aus Holz' : 'in ' + cap(COL_ES[this.cur.c][2])) + '?';
    return shuffle([{ t: '¿' + cap(lo) + ' tiene ' + cp + '?', d: de, go: 'b2' }, { t: '¿' + cap(wr) + ' tiene ' + cp + '?', d: de, go: 'b2fix' }]);
  },
  decideOpts() {
    const D = FURN[this.cur.id], lo = fPron(D);
    return [{ t: 'Sí, me ' + lo + ' llevo.', d: 'Ja, ich nehme ' + (D.g.endsWith('p') ? 'sie' : 'es') + '.', go: () => S.money >= D.p ? 'total' : 'short' }, { t: 'Me lo pienso. Gracias.', d: 'Ich überlege es mir noch. Danke.', go: 'b9' }];
  },
  b2ES(fix) { const D = FURN[this.cur.id], lo = fPron(D); return (fix ? '¿' + cap(fArt(D)) + ' ' + D.es + '? ' : '') + 'Sí, claro, ' + lo + ' tenemos ' + colPhrase(this.cur.c) + '. ¿Se ' + lo + ' lleva?'; },
  b2De(fix) {
    const D = FURN[this.cur.id], lo = fPron(D);
    return (fix ? D.de.replace(/ \(.*\)$/, '') + '? ' : '') + 'Ja, klar, das haben wir. Nehmen Sie es?' + (fix ? ' – Achtung: „' + fArt(D) + ' ' + D.es + '" ist ' + (fFem(D) ? 'weiblich' : 'männlich') + (D.g.endsWith('p') ? ' Plural' : '') + ', darum „' + lo + '". ' + (lo === 'lo' ? 'Weiblich (z. B. „la mesa") wäre „la".' : lo === 'la' ? 'Männlich (z. B. „el sofá") wäre „lo".' : '') : '');
  },
  sentES() { const lo = fPron(FURN[this.cur ? this.cur.id : 'sofa']); return '¡Muchas gracias! Se ' + lo + ' llevamos a casa hoy mismo.'; },
  sold() {
    const k = this.cur; if (!k) return;
    S.home.store.unshift({ u: Home.uid(), id: k.id, c: k.c }); S.home.buys++;
    S.stats.muebles = (S.stats.muebles || 0) + 1;
    Game.save(); UI.updateHud();
    setTimeout(() => UI.toast('Geliefert: ' + cap(fName(k.id, k.c)) + ' – in deiner Wohnung unter „Decorar".'), 400);
  },
  rafaOpts() {
    return [
      { t: '¿Qué me recomienda para un piso pequeño?', d: 'Was empfehlen Sie mir für eine kleine Wohnung?', go: 'r6' },
      { t: '¿Hacen entregas a domicilio?', d: 'Liefern Sie nach Hause?', go: 'r7' },
      { t: 'Solo estoy mirando, gracias.', d: 'Ich schaue nur, danke.', go: 'r8' }
    ];
  }
};

// ---------- Dialoge: Remedios (Vermieterin) und Rafa (Möbelhaus) ----------
Home.signOpts = noRent => [
  { t: 'Vale, lo firmo ahora.', d: 'Okay, ich unterschreibe ihn jetzt.', go: null, fx: () => { Dlg.after = () => Home.contract(); } },
  noRent ? null : { t: '¿Cuánto es el alquiler?', d: 'Wie hoch ist die Miete?', go: 'r3' },
  { t: 'Ahora no, gracias. Luego vuelvo.', d: 'Jetzt nicht, danke. Ich komme später wieder.', go: 'r9' }
].filter(Boolean);
Home.remES = () => S.pet ? '¡Hola, {name}! ¿Qué tal está ' + S.pet.name + '?' : '¡Hola, {name}! ¿Qué tal el piso? ¿Te gusta?';
Home.remDe = () => S.pet ? 'Hallo, {name}! Wie geht es ' + S.pet.name + '?' : 'Hallo, {name}! Wie ist die Wohnung? Gefällt sie dir?';
DIALOGS.remedios = {
  start: () => !S_met('remedios') ? 'r0' : S.home.keys ? 'h0' : S.home.signed ? 'k1' : 'r2b',
  nodes: {
    r0: { s: '¡Hola! Tú eres {name}, ¿verdad? Soy Remedios, la dueña de tu piso. Vivo aquí al lado, con mi perra Chispa.', d: 'Hallo! Du bist {name}, oder? Ich bin Remedios, die Vermieterin deiner Wohnung. Ich wohne gleich nebenan, mit meiner Hündin Chispa. (Remedios duzt dich.)', g: { dueña: 'die Besitzerin – hier: die Vermieterin', perra: 'die Hündin', lado: '„aquí al lado" = gleich nebenan' }, fx: () => meet('remedios'), go: 'r1' },
    r1: { s: 'Bienvenid[o|a] a la Calle de las Flores. Es una calle muy tranquila… menos cuando Chispa ladra.', d: 'Willkommen in der Calle de las Flores. Es ist eine sehr ruhige Straße … außer wenn Chispa bellt.', g: { ladra: 'bellt – von „ladrar"', menos: 'außer; weniger' }, go: 'r2' },
    r2: { s: 'Antes de darte las llaves, tienes que firmar el contrato de alquiler.', d: 'Bevor ich dir die Schlüssel gebe, musst du den Mietvertrag unterschreiben.', g: { llaves: 'die Schlüssel', firmar: 'unterschreiben', contrato: 'der Vertrag', alquiler: 'die Miete – „contrato de alquiler" = Mietvertrag' }, opts: () => Home.signOpts() },
    r2b: { s: '¡Hola otra vez, {name}! ¿Firmamos el contrato de alquiler?', d: 'Hallo nochmal, {name}! Unterschreiben wir den Mietvertrag?', opts: () => Home.signOpts() },
    r3: { s: 'Este mes ya está pagado: es mi regalo de bienvenida. ¡No te preocupes!', d: 'Dieser Monat ist schon bezahlt: Das ist mein Willkommensgeschenk. Keine Sorge!', g: { pagado: 'bezahlt', regalo: 'das Geschenk', bienvenida: 'das Willkommen', preocupes: '„¡no te preocupes!" = keine Sorge!' }, opts: () => Home.signOpts(true) },
    r9: { s: 'Muy bien. Aquí estoy, con Chispa.', d: 'In Ordnung. Ich bin hier, mit Chispa.', end: true },
    k1: { s: '¡Perfecto! Aquí tienes tus llaves. La grande es la del portal y la pequeña, la de tu piso.', d: 'Perfekt! Hier sind deine Schlüssel. Der große ist für die Haustür und der kleine für deine Wohnung.', g: { portal: 'die Haustür, der Hauseingang (eines Wohnhauses)', grande: 'groß', pequeña: 'klein' }, fx: () => Home.giveKeys(), go: 'k2' },
    k2: { s: 'El piso tiene un salón con cocina, un dormitorio y un baño. Todavía está casi vacío: solo hay un colchón viejo y una caja.', d: 'Die Wohnung hat ein Wohnzimmer mit Küche, ein Schlafzimmer und ein Bad. Sie ist noch fast leer: Es gibt nur eine alte Matratze und einen Karton.', g: { colchón: 'die Matratze', vacío: 'leer', caja: 'die Kiste, der Karton', todavía: 'noch' }, go: 'k3' },
    k3: { s: 'Los muebles los puedes comprar en Muebles Sol, en la Calle Mayor, al lado del cine. Rafa, el vendedor, es muy amable.', d: 'Die Möbel kannst du bei Muebles Sol kaufen, in der Calle Mayor, neben dem Kino. Rafa, der Verkäufer, ist sehr freundlich.', g: { muebles: 'die Möbel', vendedor: 'der Verkäufer', amable: 'freundlich' }, opts: [{ t: '¡Muchas gracias, Remedios!', d: 'Vielen Dank, Remedios!', go: 'k4' }, { t: '¡Qué ilusión! ¡Mi primer piso en España!', d: 'Wie schön! Meine erste Wohnung in Spanien!', go: 'k4' }] },
    k4: { s: '¡De nada! Si necesitas algo, llama a mi puerta.', d: 'Gern geschehen! Wenn du etwas brauchst, klopf an meine Tür.', g: { llama: '„llamar a la puerta" = an die Tür klopfen' }, fx: () => { Dlg.after = () => Home.afterKeys(); }, end: true },
    h0: { s: () => Home.remES(), d: () => Home.remDe(), opts: () => Home.remOpts() },
    m1: { s: 'Sí, claro. Un perro o un gato, ¿por qué no? En el Parque de los Niños está Inés, de Patitas. Busca casa para muchos animales.', d: 'Ja, klar. Ein Hund oder eine Katze, warum nicht? Im Kinderpark ist Inés von „Patitas". Sie sucht ein Zuhause für viele Tiere.', g: { permiten: '„se permiten" = sind erlaubt', mascotas: 'die Haustiere' }, opts: () => Home.remOpts() },
    k3b: { s: 'En Muebles Sol, en la Calle Mayor, al lado del cine. Rafa, el vendedor, es muy amable.', d: 'Bei Muebles Sol, in der Calle Mayor, neben dem Kino. Rafa, der Verkäufer, ist sehr freundlich.', opts: () => Home.remOpts() },
    bye: { s: '¡Hasta luego, {name}!', d: 'Bis später, {name}!', end: true },
    w0: { s: '¡Ay, sí, por favor! Hoy me duele la rodilla. Si sacas a Chispa a pasear, te doy tres euros.', d: 'Oh ja, bitte! Heute tut mir das Knie weh. Wenn du mit Chispa Gassi gehst, gebe ich dir drei Euro.', g: { duele: '„me duele" = mir tut weh – von „doler"', rodilla: 'das Knie', sacas: '„sacar a pasear" = Gassi gehen mit' }, opts: [{ t: '¡Claro! ¿Adónde la llevo?', d: 'Klar! Wohin bringe ich sie?', go: 'w1' }, { t: 'Hoy no puedo, lo siento.', d: 'Heute kann ich nicht, tut mir leid.', go: 'bye' }] },
    w1: { s: () => Pet.walkES(), d: () => Pet.walkDe(), fx: () => Pet.startWalk(), g: { llévala: 'bring sie – Imperativ von „llevar" + la', encanta: '„le encanta" = sie liebt es' }, end: true },
    w2: { s: '¡Ya estáis aquí! ¿Adónde fuisteis?', d: 'Da seid ihr ja! Wo wart ihr?', g: { estáis: 'ihr seid – von „estar"', fuisteis: 'ihr gingt – Indefinido von „ir"' }, opts: () => Pet.whereOpts() },
    w3: { s: () => Pet.walkOkES(), d: () => Pet.walkOkDe(), fx: () => Pet.walkPay(), end: true },
    w4: { s: () => Pet.walkNoES(), d: () => Pet.walkNoDe(), fx: () => Pet.walkPay(), end: true },
    w5: { s: () => Pet.walkNotYetES(), d: () => Pet.walkNotYetDe(), end: true },
    w6: { s: 'Hoy Chispa ya ha paseado mucho. ¡Está cansadísima! Vuelve mañana.', d: 'Chispa war heute schon viel unterwegs. Sie ist todmüde! Komm morgen wieder.', g: { cansadísima: 'todmüde – Superlativ von „cansada"' }, opts: () => Home.remOpts() }
  }
};
DIALOGS.rafa = {
  start: () => !S_met('rafa') ? 'r0' : Muebles.cur ? 'b1' : 'r1',
  nodes: {
    r0: { s: '¡Buenas! Bienvenid[o|a] a Muebles Sol. Soy Rafa. Aquí tenemos muebles para toda la casa: para el salón, el dormitorio, el comedor…', d: 'Guten Tag! Willkommen bei Muebles Sol. Ich bin Rafa. Hier gibt es Möbel für die ganze Wohnung: fürs Wohnzimmer, Schlafzimmer, Esszimmer … (Rafa siezt dich.)', g: { muebles: 'die Möbel', salón: 'das Wohnzimmer', dormitorio: 'das Schlafzimmer', comedor: 'das Esszimmer' }, fx: () => meet('rafa'), go: () => Muebles.cur ? 'b1' : 'r2' },
    r1: { s: '¡Hola otra vez! ¿Qué busca hoy?', d: 'Hallo nochmal! Was suchen Sie heute?', opts: () => Muebles.rafaOpts() },
    r2: { s: 'Mire: cada zona de la tienda es una habitación. Toque un mueble y elija el color. Si tiene preguntas, aquí estoy.', d: 'Schauen Sie: Jeder Bereich im Laden ist ein Zimmer. Tippen Sie auf ein Möbelstück und wählen Sie die Farbe. Wenn Sie Fragen haben, ich bin hier.', g: { mire: 'schauen Sie – Höflichkeitsform von „mirar"', toque: 'tippen Sie an – von „tocar"', elija: 'wählen Sie – von „elegir"', habitación: 'das Zimmer' }, opts: () => Muebles.rafaOpts() },
    r6: { s: 'Para empezar: una cama, un sofá y una mesa. ¡Y una lámpara para las noches!', d: 'Für den Anfang: ein Bett, ein Sofa und ein Tisch. Und eine Lampe für die Abende!', g: { empezar: '„para empezar" = für den Anfang' }, opts: () => Muebles.rafaOpts() },
    r7: { s: 'Sí, y la entrega es gratis. Se lo llevamos a casa el mismo día.', d: 'Ja, und die Lieferung ist kostenlos. Wir bringen es Ihnen am selben Tag nach Hause.', g: { entrega: 'die Lieferung', gratis: 'kostenlos', mismo: '„el mismo día" = am selben Tag' }, opts: () => Muebles.rafaOpts() },
    r8: { s: 'Muy bien. Mire con calma.', d: 'Sehr gut. Schauen Sie in Ruhe.', g: { calma: '„con calma" = in Ruhe' }, end: true },
    b1: { s: () => Muebles.b1ES(), d: () => Muebles.b1De(), fx: () => Muebles.prep(), g: { precioso: 'wunderschön', preciosa: 'wunderschön (weiblich)', prácticos: 'praktisch (Plural)' }, opts: () => Muebles.b1Opts() },
    b2: { s: () => Muebles.b2ES(false), d: () => Muebles.b2De(false), g: { lleva: '„¿se lo lleva?" = nehmen Sie es mit?' }, opts: () => Muebles.decideOpts() },
    b2fix: { s: () => Muebles.b2ES(true), d: () => Muebles.b2De(true), showDe: true, opts: () => Muebles.decideOpts() },
    total: { s: 'Son {total}.', d: 'Das macht … – hör genau hin!', speak: true, pay: true, g: { son: 'das macht (beim Bezahlen) – von „ser"' } },
    short: { s: 'Uy, son {total} y no tiene bastante dinero. ¡Otro día!', d: 'Oh, das macht {totalDe}, und Sie haben nicht genug Geld. Ein anderes Mal! (Geld verdienst du bei Leo im Park und mit Chispa, dem Hund von Remedios.)', g: { bastante: 'genug' }, end: true },
    payExact: { s: '¡Justo! Muchas gracias.', d: 'Passt genau ({totalDe})! Vielen Dank.', fx: () => Muebles.sold(), go: 'sent' },
    payChange: { s: 'Me da {given}. Aquí tiene su cambio: {change}.', d: 'Sie geben mir {givenDe}. Hier ist Ihr Wechselgeld: {changeDe}.', g: { da: 'Sie geben – Höflichkeitsform von „dar"', cambio: 'das Wechselgeld' }, fx: () => Muebles.sold(), go: 'sent' },
    payShort: { s: 'Aquí hay {given}. Faltan {missing}.', d: 'Hier liegen {givenDe}. Es fehlen noch {missingDe}.', speak: true, pay: true, g: { faltan: 'es fehlen – von „faltar"' } },
    card: { s: 'Claro, con tarjeta… Ya está.', d: 'Natürlich, mit Karte … Erledigt.', fx: () => Muebles.sold(), go: 'sent' },
    sent: { s: () => Muebles.sentES(), d: 'Vielen Dank! Wir bringen es Ihnen noch heute nach Hause. Du findest es in deiner Wohnung unter „Decorar".', g: { llevamos: 'wir bringen – von „llevar"', mismo: '„hoy mismo" = noch heute' }, end: true },
    b9: { s: 'Claro, piénselo con calma. Aquí estoy.', d: 'Natürlich, überlegen Sie es sich in Ruhe. Ich bin hier.', g: { piénselo: 'überlegen Sie es sich – von „pensar" + lo' }, end: true }
  }
};

// ---------- Missionen ----------
QUESTS.cine.next = 'llaves';
Object.assign(QUESTS, {
  llaves: { es: 'Consigue las llaves de tu piso.', de: 'Hol dir die Schlüssel für deine Wohnung – Remedios wartet vor der Calle de las Flores 7.', count: () => (S.home && S.home.keys ? 1 : 0), total: 1, next: 'mueble', doneDe: 'Deine eigene Wohnung!' },
  mueble: { es: 'Compra un mueble y ponlo en tu piso.', de: 'Kauf bei Muebles Sol (Calle Mayor) ein Möbelstück und stell es zu Hause mit „Decorar" auf.', count: () => (S.home && S.home.placed ? 1 : 0), total: 1, next: 'nevera', doneDe: 'Es wird gemütlich!' },
  nevera: { es: 'Guarda la compra en la nevera.', de: 'Kauf im Supermarkt etwas ein und räum es zu Hause in den Kühlschrank oder den Vorratsschrank.', count: () => (S.home && S.home.put ? 1 : 0), total: 1, next: 'mascota', doneDe: 'Alles ordentlich verstaut!' },
  mascota: { es: 'Adopta una mascota en Patitas.', de: 'Adoptiere bei „Patitas" im Kinderpark ein Tier. Du brauchst Näpfe in deiner Wohnung (Muebles Sol).', count: () => (S.pet ? 1 : 0), total: 1, next: 'libre', doneDe: 'Willkommen in deinem neuen Zuhause, kleines Tier!' }
});
{
  const base = MapUI.targets.bind(MapUI);
  MapUI.targets = () => {
    const out = base(), q = S.quest, H0 = S.home;
    if (q === 'llaves') out.push(['@remedios', 'Misión']);
    if (q === 'mueble') out.push(H0.store.some(s => FURN[s.id].p) ? ['casa', 'Misión'] : ['muebles', 'Misión']);
    if (q === 'nevera') out.push((S.bag || []).length ? ['casa', 'Misión'] : ['super', 'Misión']);
    if (q === 'mascota') out.push(H0.furn.some(f => f.id === 'cuencos') ? ['@ines', 'Misión'] : ['muebles', 'Misión']);
    const W = H0.walk && H0.walk.job;
    if (W) out.push(W.done ? ['@remedios', 'Paseo'] : [W.place, 'Paseo']);
    return out;
  };
  const baseGet = World.get.bind(World);
  World.get = id => { const M = baseGet(id); Home.patch(M); return M; };
}
// Für die Wörterbuchprüfung: alle festen spanischen Texte dieses Blocks
Home.texts = () => {
  const t = [];
  for (const id in FURN) { const D = FURN[id]; t.push(fName(id, ''), fName(id, '', false)); for (const c of (D.cols || D.motifs || [])) t.push(fName(id, c), fName(id, c, false)); }
  for (const k in FCATS) t.push(FCATS[k][0]);
  HOME_CONTRACT.forEach(x => t.push(x[0])); HOME_READING.p.flat().forEach(x => t.push(x[0])); HOME_READING.q.forEach(q => t.push(q[0], ...q[2])); t.push(HOME_READING.title);
  for (const c in COL_ES) t.push(COL_ES[c][0], COL_ES[c][1]);
  for (const c in WALL_PL) t.push('Las paredes del dormitorio son ' + WALL_PL[c] + '.', 'Las paredes del salón son ' + WALL_PL[c] + '.');
  t.push('Decorar', 'Tus cosas', 'Girar', 'Poner aquí', 'Cancelar', 'Mover', 'Guardar', 'Listo', 'Volver', 'Pintar las paredes', 'Las paredes del dormitorio', 'Las paredes del salón', 'Comprar', 'Muebles Sol',
    'Contrato de alquiler', 'Inquilino o inquilina', 'Dirección del piso', 'He leído el contrato.', 'Sí', 'Firma', 'Borrar', 'Firmar', 'Tu estantería', 'Todavía no tienes libros.', 'Mis textos', 'El armario', 'La camiseta', 'Los pantalones',
    'La cocina', 'En tu bolsa', 'La nevera', 'El congelador', 'La despensa', 'Está vacía.', 'Está vacío.', 'la nevera', 'el congelador', 'la despensa', 'la lámpara de la mesilla', 'SALÓN', 'COMEDOR', 'DORMITORIO', 'MUEBLES SOL', 'PATITAS', 'ADOPTA',
    'Te sientas. ¡Qué cómodo!', 'Hoy llevo mi ropa de siempre.', 'el recibidor', 'el dormitorio', 'el baño', 'el salón', 'la cocina');
  for (const c of ['rojo', 'azul', 'verde', 'amarillo', 'blanco', 'negro', 'rosa', 'naranja']) for (const p of ['azul', 'negro', 'gris', 'marron', 'blanco']) t.push('Hoy llevo una camiseta ' + COL_ES[c][1] + ' y unos pantalones ' + (p === 'marron' ? 'marrones' : p === 'gris' ? 'grises' : p === 'azul' ? 'azules' : COL_ES[p][0] + 's') + '.');
  for (const id in FURN) for (const c of (FURN[id].cols || FURN[id].motifs || [''])) { t.push('Te sientas en ' + fName(id, c) + '. ¡Qué cómodo!', 'Enciendes ' + fName(id, c) + '.', 'Apagas ' + fName(id, c) + '.', 'Guardas ' + fName(id, c) + '.'); for (const r of ['el dormitorio', 'el baño', 'la cocina', 'el salón']) t.push(cap(fName(id, c)) + ' está en ' + r + '.', cap(fName(id, c)) + ' están en ' + r + '.'); }
  t.push('Enciendes la lámpara de la mesilla.', 'Apagas la lámpara de la mesilla.');
  for (const id in PRODUCTS) for (const w of ['la nevera', 'el congelador', 'la despensa']) t.push('Guardas ' + PRODUCTS[id].es + ' en ' + w + '.', 'Mejor en ' + w + '.');
  for (const id in FURN) if (FURN[id].p) {
    Muebles.cur = { id, c: (FURN[id].cols || FURN[id].motifs || [''])[0] };
    t.push(Muebles.b1ES(), Muebles.sentES());
    for (const c of (FURN[id].cols || FURN[id].motifs || [''])) { Muebles.cur.c = c; t.push(Muebles.b1ES()); Muebles.b1Opts().forEach(o => t.push(o.t)); if (Muebles.colorQ()) t.push(Muebles.b2ES(false), Muebles.b2ES(true)); }
    Muebles.decideOpts().forEach(o => t.push(o.t));
  }
  Muebles.cur = null;
  return t;
};
