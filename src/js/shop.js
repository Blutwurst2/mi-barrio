'use strict';
// =====================================================================
// Supermarkt: Produkte, Angebote, Korb, Kasse, Kassenbon,
// Einkaufstasche und Rosas Einkaufsliste
// =====================================================================

// ---------- Verpackungen: [Einzahl, Mehrzahl, Geschlecht, ohne Artikel] ----------
const PACKS = {
  barra: ['barra', 'barras', 'f'], paquete: ['paquete', 'paquetes', 'm'], caja: ['caja', 'cajas', 'f'], tarro: ['tarro', 'tarros', 'm'],
  bote: ['bote', 'botes', 'm'], botella: ['botella', 'botellas', 'f'], lata: ['lata', 'latas', 'f'], bolsa: ['bolsa', 'bolsas', 'f'],
  litro: ['litro', 'litros', 'm'], docena: ['docena', 'docenas', 'f'], media: ['media docena', 'medias docenas', 'f', true], tarrina: ['tarrina', 'tarrinas', 'f']
};

// ---------- Produkte ----------
// es: mit Artikel · n: nach „de" · pl: Mehrzahl · c: Preis in Cent (bei w: pro Kilo) · sec: Regal · ic: Bildchen
const PRODUCTS = {
  // Gang 1: Obst & Gemüse (nach Gewicht)
  manzanas: { es: 'las manzanas', n: 'manzanas', pl: true, de: 'die Äpfel', deN: 'Äpfel', w: true, c: 220, sec: 'fruta', ic: ['fruit', '#c8423a'] },
  platanos: { es: 'los plátanos', n: 'plátanos', pl: true, de: 'die Bananen', deN: 'Bananen', w: true, c: 180, sec: 'fruta', ic: ['banana', '#f2cf3c'] },
  naranjas: { es: 'las naranjas', n: 'naranjas', pl: true, de: 'die Orangen', deN: 'Orangen', w: true, c: 160, sec: 'fruta', ic: ['fruit', '#e8892a'] },
  tomates: { es: 'los tomates', n: 'tomates', pl: true, de: 'die Tomaten', deN: 'Tomaten', w: true, c: 240, sec: 'verdura', ic: ['tomato', '#d8402e'] },
  patatas: { es: 'las patatas', n: 'patatas', pl: true, de: 'die Kartoffeln', deN: 'Kartoffeln', w: true, c: 120, sec: 'verdura', ic: ['potato', '#c9a063'] },
  lechuga: { es: 'la lechuga', n: 'lechuga', npl: 'lechugas', g: 'f', de: 'der Salat', deU: ['ein Salatkopf', 'Salatköpfe'], c: 90, sec: 'verdura', ic: ['lettuce', '#6aa84f'] },
  // Gang 2: Brot & Frühstück
  barra: { es: 'el pan', n: 'pan', pack: 'barra', rec: 'Barra de pan', de: 'das Brot', deU: ['ein Baguette', 'Baguettes'], c: 90, sec: 'pan', ic: ['baguette', '#d9a050'] },
  molde: { es: 'el pan de molde', n: 'pan de molde', pack: 'paquete', de: 'das Toastbrot', deU: ['eine Packung Toastbrot', 'Packungen Toastbrot'], c: 150, sec: 'pan', ic: ['loaf', '#e8c88a'] },
  magdalenas: { es: 'las magdalenas', n: 'magdalenas', pl: true, pack: 'paquete', de: 'die Magdalenas', deU: ['eine Packung Magdalenas', 'Packungen Magdalenas'], c: 180, sec: 'pan', ic: ['muffin', '#e0a040'] },
  huevos6: { es: 'los huevos', n: 'huevos', pl: true, pack: 'media', rec: 'Huevos (6)', base: 'huevo', amt: 6, de: 'die Eier', deU: ['6 Eier', 'Packungen mit 6 Eiern'], c: 140, sec: 'huevos', ic: ['eggs', '#cdb995', '#f4ecdc'] },
  huevos12: { es: 'los huevos', n: 'huevos', pl: true, pack: 'docena', rec: 'Huevos (12)', base: 'huevo', amt: 12, de: 'die Eier', deU: ['12 Eier (ein Dutzend)', 'Packungen mit 12 Eiern'], c: 250, sec: 'huevos', ic: ['eggs', '#b9a07a', '#e8c8a0'] },
  galletas: { es: 'las galletas', n: 'galletas', pl: true, pack: 'paquete', de: 'die Kekse', deU: ['eine Packung Kekse', 'Packungen Kekse'], c: 130, sec: 'huevos', ic: ['biscuit', '#c98a3a', '#3d7bd0'] },
  cafe: { es: 'el café', n: 'café', pack: 'paquete', de: 'der Kaffee', deU: ['eine Packung Kaffee', 'Packungen Kaffee'], c: 320, sec: 'desayuno', ic: ['bag', '#5a3a26', '#c94a3a'] },
  cereales: { es: 'los cereales', n: 'cereales', pl: true, pack: 'caja', de: 'die Cornflakes', deU: ['eine Packung Cornflakes', 'Packungen Cornflakes'], c: 240, sec: 'desayuno', ic: ['box', '#e8b830', '#d84a3a'] },
  mermelada: { es: 'la mermelada', n: 'mermelada', pack: 'tarro', de: 'die Marmelade', deU: ['ein Glas Marmelade', 'Gläser Marmelade'], c: 190, sec: 'desayuno', ic: ['jar', '#b83a4a', '#e8e0d0'] },
  // Gang 3: Vorräte, Tierfutter, Haushalt
  arroz: { es: 'el arroz', n: 'arroz', pack: 'paquete', de: 'der Reis', deU: ['eine Packung Reis', 'Packungen Reis'], c: 130, sec: 'despensa1', ic: ['bag', '#f4f1e8', '#d8a030'] },
  pasta: { es: 'la pasta', n: 'pasta', pack: 'paquete', de: 'die Nudeln', deU: ['eine Packung Nudeln', 'Packungen Nudeln'], c: 100, sec: 'despensa1', ic: ['bagT', '#3d7bd0', '#e8d080'] },
  lentejas: { es: 'las lentejas', n: 'lentejas', pl: true, pack: 'bote', de: 'die Linsen', deU: ['ein Glas Linsen', 'Gläser Linsen'], c: 110, sec: 'despensa1', ic: ['jar', '#8a5a2a', '#e8e0d0'] },
  aceite: { es: 'el aceite de oliva', n: 'aceite de oliva', pack: 'botella', de: 'das Olivenöl', deU: ['eine Flasche Olivenöl', 'Flaschen Olivenöl'], c: 650, sec: 'despensa2', ic: ['bottle', '#a8b030', '#2f5a2a'] },
  tomate: { es: 'el tomate frito', n: 'tomate frito', pack: 'bote', de: 'die Tomatensoße', deU: ['ein Glas Tomatensoße', 'Gläser Tomatensoße'], c: 90, sec: 'despensa2', ic: ['jar', '#c8302a', '#f2d040'] },
  atun: { es: 'el atún', n: 'atún', pack: 'lata', de: 'der Thunfisch', deU: ['eine Dose Thunfisch', 'Dosen Thunfisch'], c: 120, sec: 'despensa2', ic: ['canL', '#3d6ab0', '#e8e8e0'] },
  gatoLata: { es: 'la comida para gatos', n: 'comida para gatos', pack: 'lata', de: 'das Katzenfutter', deU: ['eine Dose Katzenfutter', 'Dosen Katzenfutter'], c: 90, sec: 'mascotas', ic: ['canL', '#e8892a', '#5a3a26'] },
  piensoGato: { es: 'el pienso para gatos', n: 'pienso para gatos', pack: 'bolsa', de: 'das Trockenfutter für Katzen', deU: ['ein Beutel Katzen-Trockenfutter', 'Beutel Katzen-Trockenfutter'], c: 390, sec: 'mascotas', ic: ['sack', '#8a4ab0', '#f2c33c'] },
  piensoPerro: { es: 'el pienso para perros', n: 'pienso para perros', pack: 'bolsa', de: 'das Hundefutter', deU: ['ein Beutel Hundefutter', 'Beutel Hundefutter'], c: 450, sec: 'mascotas', ic: ['sack', '#c8442f', '#f4f1e8'] },
  papel: { es: 'el papel higiénico', n: 'papel higiénico', pack: 'paquete', de: 'das Toilettenpapier', deU: ['eine Packung Toilettenpapier', 'Packungen Toilettenpapier'], c: 290, sec: 'hogar', ic: ['rolls', '#f4f4f0', '#7ab0e0'] },
  jabon: { es: 'el jabón', n: 'jabón', pack: 'bote', de: 'die Seife', deU: ['eine Flasche Flüssigseife', 'Flaschen Flüssigseife'], c: 140, sec: 'hogar', ic: ['pump', '#7ac0a0'] },
  // Gang 4: Kühlregal, Getränke, Tiefkühltruhe
  leche: { es: 'la leche', n: 'leche', pack: 'litro', de: 'die Milch', deU: ['ein Liter Milch', 'Liter Milch'], c: 100, sec: 'lacteos', ic: ['carton', '#f4f4f0', '#3d7bd0'] },
  yogures: { es: 'los yogures', n: 'yogures', pl: true, pack: 'paquete', de: 'die Joghurts', deU: ['eine Packung Joghurt (4 Becher)', 'Packungen Joghurt'], c: 160, sec: 'lacteos', ic: ['yogurt', '#f4f4f0', '#e886a8'] },
  mantequilla: { es: 'la mantequilla', n: 'mantequilla', pack: 'paquete', de: 'die Butter', deU: ['ein Stück Butter', 'Stück Butter'], c: 210, sec: 'lacteos', ic: ['butter', '#f2e08a', '#3d7bd0'] },
  agua: { es: 'el agua', n: 'agua', pack: 'botella', de: 'das Wasser', deU: ['eine Flasche Wasser', 'Flaschen Wasser'], c: 60, sec: 'bebidas1', ic: ['bottleW', '#a8d8f0', '#3d7bd0'] },
  zumo: { es: 'el zumo de naranja', n: 'zumo de naranja', pack: 'litro', de: 'der Orangensaft', deU: ['ein Liter Orangensaft', 'Liter Orangensaft'], c: 190, sec: 'bebidas1', ic: ['carton', '#f2a030', '#3f8a3e'] },
  refresco: { es: 'el refresco de limón', n: 'refresco de limón', pack: 'lata', de: 'die Zitronenlimonade', deU: ['eine Dose Zitronenlimonade', 'Dosen Zitronenlimonade'], c: 70, sec: 'bebidas1', ic: ['can', '#f2e040', '#3f8a3e'] },
  cerveza: { es: 'la cerveza', n: 'cerveza', pack: 'lata', de: 'das Bier', deU: ['eine Dose Bier', 'Dosen Bier'], c: 80, sec: 'bebidas2', ic: ['can', '#d8b030', '#c8302a'] },
  vino: { es: 'el vino tinto', n: 'vino tinto', pack: 'botella', de: 'der Rotwein', deU: ['eine Flasche Rotwein', 'Flaschen Rotwein'], c: 450, sec: 'bebidas2', ic: ['wine', '#5a1a2a', '#f4ecd8'] },
  helado: { es: 'el helado', n: 'helado', pack: 'tarrina', de: 'das Eis', deU: ['ein Becher Eis', 'Becher Eis'], c: 290, sec: 'congelados', ic: ['tub', '#f4e0c0', '#8a4a2a'] },
  pizza: { es: 'la pizza', n: 'pizza', npl: 'pizzas', g: 'f', de: 'die Tiefkühlpizza', deU: ['eine Tiefkühlpizza', 'Tiefkühlpizzas'], c: 250, sec: 'congelados', ic: ['pizza', '#e8c060', '#c8302a'] },
  // Frischetheke (nach Gewicht, Preis pro Kilo)
  jamon: { es: 'el jamón serrano', n: 'jamón serrano', de: 'der Serranoschinken', deN: 'Serranoschinken', w: true, deli: true, c: 2400, ic: ['ham', '#a8443a', '#f4e8dc'] },
  queso: { es: 'el queso manchego', n: 'queso manchego', de: 'der Manchego (Schafskäse)', deN: 'Manchego', w: true, deli: true, c: 1600, ic: ['cheese', '#e8c45a', '#f6e8a8'] },
  chorizo: { es: 'el chorizo', n: 'chorizo', de: 'die Chorizo (Paprikawurst)', deN: 'Chorizo', w: true, deli: true, c: 2000, ic: ['sausage', '#a8302a', '#e8d0b0'] },
  york: { es: 'el jamón de York', n: 'jamón de York', de: 'der Kochschinken', deN: 'Kochschinken', w: true, deli: true, c: 1200, ic: ['york', '#f0a8a0', '#f8e0d8'] }
};
for (const id in PRODUCTS) PRODUCTS[id].id = id;
const DELI = ['jamon', 'queso', 'chorizo', 'york'];

// ---------- Regale ----------
const SECTIONS = {
  fruta: { es: 'la fruta', de: 'das Obst', title: 'Fruta', aisle: 1, where: 'a la entrada', whereDe: 'am Eingang', items: ['manzanas', 'platanos', 'naranjas'] },
  verdura: { es: 'la verdura', de: 'das Gemüse', title: 'Verdura', aisle: 1, where: 'a la entrada', whereDe: 'am Eingang', items: ['tomates', 'patatas', 'lechuga'] },
  pan: { es: 'el pan', de: 'das Brot', title: 'Pan', sign: 'PAN', aisle: 2, items: ['barra', 'molde', 'magdalenas'] },
  huevos: { es: 'los huevos', de: 'die Eier', title: 'Huevos y galletas', sign: 'HUEVOS', aisle: 2, items: ['huevos6', 'huevos12', 'galletas'] },
  desayuno: { es: 'el desayuno', de: 'das Frühstück', title: 'Desayuno', sign: 'DESAYUNO', aisle: 2, items: ['cafe', 'cereales', 'mermelada'] },
  ofertas: { es: 'las ofertas', de: 'die Angebote', title: 'Ofertas del día', aisle: 2, items: () => Object.keys(Shop.offers()) },
  despensa1: { es: 'el arroz y la pasta', de: 'Reis und Nudeln', title: 'Arroz, pasta y legumbres', sign: 'ARROZ', aisle: 3, items: ['arroz', 'pasta', 'lentejas'] },
  despensa2: { es: 'las conservas', de: 'die Konserven', title: 'Aceite y conservas', sign: 'CONSERVAS', aisle: 3, items: ['aceite', 'tomate', 'atun'] },
  mascotas: { es: 'la comida para mascotas', de: 'das Tierfutter', title: 'Mascotas', sign: 'MASCOTAS', aisle: 3, items: ['gatoLata', 'piensoGato', 'piensoPerro'] },
  hogar: { es: 'la limpieza', de: 'die Putzmittel', title: 'Hogar y limpieza', sign: 'HOGAR', aisle: 3, items: ['papel', 'jabon'] },
  lacteos: { es: 'los lácteos', de: 'die Milchprodukte', title: 'Lácteos', sign: 'LÁCTEOS', aisle: 4, where: 'en la nevera', whereDe: 'im Kühlregal', items: ['leche', 'yogures', 'mantequilla'] },
  bebidas1: { es: 'las bebidas', de: 'die Getränke', title: 'Agua, zumos y refrescos', sign: 'BEBIDAS', aisle: 4, where: 'en la nevera', whereDe: 'im Kühlregal', items: ['agua', 'zumo', 'refresco'] },
  bebidas2: { es: 'las bebidas', de: 'die Getränke', title: 'Cerveza y vino', sign: 'BEBIDAS', aisle: 4, where: 'en la nevera', whereDe: 'im Kühlregal', items: ['cerveza', 'vino'] },
  congelados: { es: 'los congelados', de: 'die Tiefkühlkost', title: 'Congelados', sign: 'HELADOS', aisle: 4, where: 'en el congelador', whereDe: 'in der Tiefkühltruhe', items: ['helado', 'pizza'] }
};
const AISLES = { 1: ['Fruta y verdura', 'Obst und Gemüse'], 2: ['Pan y desayuno', 'Brot und Frühstück'], 3: ['Despensa y mascotas', 'Vorräte und Tierbedarf'], 4: ['Lácteos y bebidas', 'Milchprodukte und Getränke'] };
// Angebote: nur Packungsware
const OFFER_POOL = ['leche', 'yogures', 'mantequilla', 'galletas', 'magdalenas', 'molde', 'cafe', 'cereales', 'mermelada', 'arroz', 'pasta', 'aceite', 'atun', 'tomate', 'zumo', 'refresco', 'cerveza', 'gatoLata', 'papel', 'helado', 'pizza'];
const BAG_FEE = 10;
// Rosas Einkaufsliste: [Grundware, Menge (Stück, Eier oder Gramm), spanisch, deutsch]
const ROSA_LIST = [
  ['barra', 1, 'una barra de pan', 'ein Baguette'], ['leche', 1, 'un litro de leche', 'einen Liter Milch'], ['leche', 2, 'dos litros de leche', 'zwei Liter Milch'],
  ['huevo', 6, 'seis huevos', 'sechs Eier'], ['huevo', 12, 'una docena de huevos', 'ein Dutzend Eier'],
  ['tomates', 500, 'medio kilo de tomates', 'ein halbes Kilo Tomaten'], ['naranjas', 1000, 'un kilo de naranjas', 'ein Kilo Orangen'],
  ['manzanas', 1000, 'un kilo de manzanas', 'ein Kilo Äpfel'], ['patatas', 2000, 'dos kilos de patatas', 'zwei Kilo Kartoffeln'],
  ['platanos', 500, 'medio kilo de plátanos', 'ein halbes Kilo Bananen'], ['arroz', 1, 'un paquete de arroz', 'eine Packung Reis'],
  ['aceite', 1, 'una botella de aceite de oliva', 'eine Flasche Olivenöl'], ['tomate', 2, 'dos botes de tomate frito', 'zwei Gläser Tomatensoße'],
  ['galletas', 1, 'un paquete de galletas', 'eine Packung Kekse'], ['yogures', 1, 'un paquete de yogures', 'eine Packung Joghurt'],
  ['mantequilla', 1, 'un paquete de mantequilla', 'ein Stück Butter'], ['cafe', 1, 'un paquete de café', 'eine Packung Kaffee'],
  ['queso', 200, 'doscientos gramos de queso manchego', '200 Gramm Manchego'], ['jamon', 100, 'cien gramos de jamón serrano', '100 Gramm Serranoschinken'],
  ['gatoLata', 2, 'dos latas de comida para gatos', 'zwei Dosen Katzenfutter'], ['lechuga', 1, 'una lechuga', 'einen Salatkopf'], ['agua', 2, 'dos botellas de agua', 'zwei Flaschen Wasser']
];

// ---------- Mengen auf Spanisch ----------
// zufällig, aber pro Tag gleich
function seeded(n) { let a = (n * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const numG = (n, g) => g === 'f' ? numES(n).replace(/uno$/, 'una') : numM(n);
function kgES(g) {
  if (g === 250) return 'un cuarto de kilo';
  if (g === 500) return 'medio kilo';
  if (g === 750) return 'tres cuartos de kilo';
  if (g < 1000) return numES(g) + ' gramos';
  const k = Math.floor(g / 1000), r = g % 1000, base = k === 1 ? 'un kilo' : numM(k) + ' kilos';
  return !r ? base : r === 500 ? base + ' y medio' : base + ' y ' + numES(r) + ' gramos';
}
const kgDe = g => g < 1000 ? g + ' g' : String(g / 1000).replace('.', ',') + ' kg';
function qtyES(id, q) {
  const p = PRODUCTS[id];
  if (p.w) return kgES(q) + ' de ' + p.n;
  if (!p.pack) return q === 1 ? (p.g === 'f' ? 'una ' : 'un ') + p.n : numG(q, p.g) + ' ' + p.npl;
  const [s1, s2, g, noArt] = PACKS[p.pack];
  return (q === 1 ? (noArt ? '' : g === 'f' ? 'una ' : 'un ') + s1 : numG(q, g) + ' ' + s2) + ' de ' + p.n;
}
function qtyDe(id, q) {
  const p = PRODUCTS[id];
  if (p.w) return kgDe(q) + ' ' + p.deN;
  return q === 1 ? p.deU[0] : q + ' ' + p.deU[1];
}
// „a, b y c"
function joinES(a) { return a.length <= 1 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1]; }
function joinDe(a) { return a.length <= 1 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' und ' + a[a.length - 1]; }
const delES = es => /^el /.test(es) ? 'del ' + es.slice(3) : 'de ' + es; // „al lado del arroz"
function datDe(de, pl) { // „die Milch" → „der Milch" (neben …)
  const m = /^(der|die|das) (.+)$/.exec(cleanDe(de)); if (!m) return cleanDe(de);
  if (pl) return 'den ' + (/[ns]$/.test(m[2]) ? m[2] : m[2] + 'n');
  return (m[1] === 'die' ? 'der ' : 'dem ') + m[2];
}

// ---------- Laden ----------
const Shop = {
  st() { S.cart = S.cart || []; S.bag = S.bag || []; S.shop = S.shop || { lists: 0, buys: 0, spent: 0 }; return S.shop; },
  count() { return (S && S.cart) ? S.cart.length : 0; },
  // Angebote wechseln jeden Tag: ein „2 x 1" und ein „−20 %"
  offers(day = dayNum()) {
    if (this._of && this._of.day === day) return this._of.o;
    const r = seeded(day * 7 + 3), a = OFFER_POOL[Math.floor(r() * OFFER_POOL.length)];
    let b = a; while (b === a || PRODUCTS[b].c % 50) b = OFFER_POOL[Math.floor(r() * OFFER_POOL.length)]; // −20 % ergibt so glatte 10-Cent-Beträge
    const o = { [a]: '2x1', [b]: '-20' };
    this._of = { day, o };
    return o;
  },
  offerES(o) { return o === '2x1' ? 'dos por uno' : 'veinte por ciento menos'; },
  unitPrice(id) { const p = PRODUCTS[id]; return this.offers()[id] === '-20' ? Math.round(p.c * 0.8 / 10) * 10 : p.c; },
  fullCost(id, q) { const p = PRODUCTS[id]; return p.w ? Math.round(p.c * q / 10000) * 10 : q * p.c; },
  cost(id, q) {
    const p = PRODUCTS[id], o = this.offers()[id];
    if (p.w) return this.fullCost(id, q);
    if (o === '2x1') return Math.ceil(q / 2) * p.c;
    return q * this.unitPrice(id);
  },
  // ---------- Korb ----------
  inCart(id) { const e = (S.cart || []).find(x => x.id === id); return e ? e.q : 0; },
  cartSet(id, q) {
    this.st();
    const e = S.cart.find(x => x.id === id);
    if (q <= 0) S.cart = S.cart.filter(x => x.id !== id);
    else if (e) e.q = q; else S.cart.push({ id, q });
    Game.dirty = true; this.hud();
  },
  cartAdd(id, q) { this.cartSet(id, this.inCart(id) + q); },
  bill(bag) {
    const lines = (S.cart || []).map(({ id, q }) => {
      const p = PRODUCTS[id], full = this.fullCost(id, q), cost = this.cost(id, q);
      return { id, q, name: p.rec || cap(p.n), qty: p.w ? kgDe(q) + ' × ' + fmtEUR(p.c) + '/kg' : q + ' × ' + fmtEUR(p.c), full, cost, disc: full - cost, offer: p.w ? null : this.offers()[id] || null };
    });
    const total = lines.reduce((a, l) => a + l.cost, 0) + (bag ? BAG_FEE : 0);
    return { lines, bag: !!bag, total };
  },
  total() { return this.bill(false).total; },
  cartES() { return joinES((S.cart || []).map(e => qtyES(e.id, e.q))); },
  cartDe() { return joinDe((S.cart || []).map(e => qtyDe(e.id, e.q))); },
  // ---------- Kasse (Dialog mit Pilar) ----------
  totalGo() {
    const t = this.bill(S.tmp.bag).total;
    S.tmp.price = t; S.tmp.usted = true;
    S.tmp.v = Object.assign(S.tmp.v || {}, { total: eurosES(t), totalDe: fmtEUR(t) });
    return S.money >= t ? 'total' : 'short';
  },
  paid() {
    const st = this.st(), r = this.bill(S.tmp.bag);
    r.card = !!S.tmp.card; r.given = r.card ? 0 : (S.tmp.given || r.total); r.t = Date.now();
    for (const l of r.lines) {
      const e = S.bag.find(x => x.id === l.id);
      if (e) { e.q += l.q; e.c += l.cost; } else S.bag.push({ id: l.id, q: l.q, c: l.cost });
    }
    S.cart = []; st.buys = (st.buys || 0) + 1; st.spent = (st.spent || 0) + r.total; st.last = r;
    meet('pilar');
    Dlg.after = () => this.receipt(r);
    this.hud(); Game.save();
  },
  // ---------- Frischetheke (Paco) ----------
  deliOpts() {
    const o = DELI.map(id => { const p = PRODUCTS[id]; return { t: cap(p.n) + ', por favor.', d: cleanDe(p.de) + ', bitte.', go: 'd2', fx: () => { S.tmp.deli = id; } }; });
    o.push({ t: 'Nada, gracias. Solo estoy mirando.', d: 'Nichts, danke. Ich schaue nur.', go: 'dno' });
    return o;
  },
  gramOpts() {
    return [100, 200, 250, 500].map(g => ({ t: '¿Me pone ' + kgES(g) + '?', d: 'Geben Sie mir ' + kgDe(g) + '?', go: 'd3', fx: () => { S.tmp.g = g; this.cartAdd(S.tmp.deli, g); } }));
  },
  deliES() { const id = S.tmp.deli, g = S.tmp.g; return 'Aquí tiene: ' + qtyES(id, g) + '. Son ' + eurosES(this.fullCost(id, g)) + '. ¿Algo más?'; },
  deliDe() { const id = S.tmp.deli, g = S.tmp.g; return 'Bitte schön: ' + qtyDe(id, g) + '. Das macht ' + fmtEUR(this.fullCost(id, g)) + '. Sonst noch etwas? (Bezahlt wird an der Kasse.)'; },
  // ---------- „¿Dónde está …?" (Javier) ----------
  whereOpts() {
    const want = [], L = this.st().list;
    if (L && L.state === 'active') for (const i of L.items) { const it = ROSA_LIST[i]; if (this.have(it[0]) < it[1]) want.push(it[0] === 'huevo' ? 'huevos6' : it[0]); }
    const seen = new Set(), out = [];
    for (const id of want.concat(shuffle(Object.keys(PRODUCTS)))) {
      const p = PRODUCTS[id]; if (seen.has(p.es)) continue; seen.add(p.es); out.push(id); if (out.length === 3) break;
    }
    const o = out.map(id => { const p = PRODUCTS[id]; return { t: '¿Dónde ' + (p.pl ? 'están ' : 'está ') + p.es + '?', d: 'Wo ' + (p.pl ? 'sind ' : 'ist ') + cleanDe(p.de) + '?', go: 'jw', fx: () => { S.tmp.find = id; } }; });
    o.push({ t: 'Nada más, gracias.', d: 'Nichts weiter, danke.', go: 'jbye' });
    return o;
  },
  neighbor(p) { const s = SECTIONS[p.sec], i = s.items.indexOf(p.id), c = s.items.slice(i + 1).concat(s.items.slice(0, i).reverse()); const k = c.find(k => PRODUCTS[k].es !== p.es); return k ? PRODUCTS[k] : null; },
  whereES(id = S.tmp.find) {
    const p = PRODUCTS[id], v = p.pl ? ' están ' : ' está ';
    if (p.deli) return cap(p.es) + v + 'en la charcutería, al fondo a la derecha. Allí le atiende Paco.';
    const s = SECTIONS[p.sec], nb = this.neighbor(p);
    return cap(p.es) + v + 'en el pasillo ' + numES(s.aisle) + (s.where ? ', ' + s.where : '') + (nb ? ', al lado ' + delES(nb.es) : '') + '.';
  },
  whereDe(id = S.tmp.find) {
    const p = PRODUCTS[id], v = p.pl ? ' sind ' : ' ist ', D = cap(cleanDe(p.de));
    if (p.deli) return D + v + 'an der Frischetheke, ganz hinten rechts. Dort bedient Sie Paco.';
    const s = SECTIONS[p.sec], nb = this.neighbor(p);
    return D + v + 'in Gang ' + s.aisle + (s.whereDe ? ', ' + s.whereDe : '') + (nb ? ', neben ' + datDe(nb.de, nb.pl) : '') + '.';
  },
  // Regal kurz markieren, nachdem Javier es erklärt hat
  point(id = S.tmp.find) {
    const p = PRODUCTS[id], M = Game.M; if (!M || !p) return;
    const it = M.inter.find(i => p.deli ? i.type === 'deli' : i.shop === p.sec);
    if (it) Game.hl = { x: it.x, y: it.rect ? it.rect[1] - 3 : it.y - 20, t: 9 };
  },
  // ---------- Einkaufstasche ----------
  have(base) {
    let n = 0;
    for (const e of S.bag || []) { const p = PRODUCTS[e.id]; if (!p || (p.base || e.id) !== base) continue; n += p.w ? e.q : e.q * (p.amt || 1); }
    return n;
  },
  // ---------- Rosas Einkaufsliste ----------
  list() {
    const st = this.st(), t = dayNum();
    let L = st.list;
    if (!L || ((L.state === 'done' || L.state === 'no') && L.day !== t)) {
      const r = seeded(t * 13 + 5), pick = [], bases = new Set();
      const order = ROSA_LIST.map((x, i) => [r(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
      for (const i of order) { const b = ROSA_LIST[i][0]; if (bases.has(b)) continue; bases.add(b); pick.push(i); if (pick.length === 3) break; }
      L = st.list = { day: t, items: pick, state: 'new' };
    }
    return L;
  },
  listItems() { const L = this.st().list; return L ? L.items.map(i => ROSA_LIST[i]) : []; },
  listES() { return joinES(this.listItems().map(x => x[2])); },
  listDe() { return joinDe(this.listItems().map(x => x[3])); },
  listAccept() { const L = this.list(); L.state = 'active'; L.day = dayNum(); Game.save(); this.hud(); },
  listDecline() { const L = this.list(); L.state = 'no'; L.day = dayNum(); },
  missing() { return this.listItems().filter(x => this.have(x[0]) < x[1]); },
  listGo() { return this.missing().length ? 'rbad' : 'rok'; },
  listBadES() {
    const m = this.missing();
    if (!(S.bag || []).length) return '¡Uy! Pero si tu bolsa está vacía. Necesito ' + joinES(m.map(x => x[2])) + '.';
    return '¡Uy, esto no es lo que te pedí! Me falta ' + joinES(m.map(x => x[2])) + '.';
  },
  listBadDe() {
    const m = this.missing();
    if (!(S.bag || []).length) return 'Oh! Deine Tasche ist ja leer. Ich brauche ' + joinDe(m.map(x => x[3])) + '.';
    return 'Oh, das ist nicht das, worum ich dich gebeten habe! Mir fehlt noch: ' + joinDe(m.map(x => x[3])) + '.';
  },
  // Rosa nimmt ihre Sachen, zahlt sie zurück und gibt Trinkgeld
  listDeliver() {
    const st = this.st(), L = st.list;
    let refund = 0;
    for (const [base, need] of this.listItems()) {
      let rest = need;
      for (const e of S.bag) {
        const p = PRODUCTS[e.id]; if (rest <= 0 || (p.base || e.id) !== base) continue;
        const take = p.w ? Math.min(e.q, rest) : Math.min(e.q, Math.ceil(rest / (p.amt || 1))); // angebrochene Packungen nimmt sie ganz
        const part = Math.round(e.c * take / e.q);
        refund += part; e.c -= part; e.q -= take; rest -= p.w ? take : take * (p.amt || 1);
      }
    }
    S.bag = S.bag.filter(e => e.q > 0);
    refund = Math.round(refund / 10) * 10;
    const tip = [200, 250, 300][Math.floor(seeded(dayNum() * 3 + 1)() * 3)];
    Money.add(refund + tip);
    L.state = 'done'; L.day = dayNum(); st.lists = (st.lists || 0) + 1; st.tips = (st.tips || 0) + tip;
    S.tmp.v = Object.assign(S.tmp.v || {}, { refund: eurosES(refund), refundDe: fmtEUR(refund), tip: eurosES(tip), tipDe: fmtEUR(tip) });
    this.hud(); Game.save();
  },
  // ---------- Oberfläche ----------
  hud() {
    if (!S) return;
    const c = $('#cart'), n = this.count(), inShop = Game.mapId === 'super';
    if (c) {
      c.hidden = !(inShop || n);
      c.innerHTML = '<b>La cesta</b> ' + (n ? n + ' · ' + fmtEUR(this.total()) : 'vacía');
    }
    // Auftrag-Streifen unter der Mission
    const tk = $('#task'), L = S.shop && S.shop.list;
    if (tk) {
      if (L && L.state === 'active') {
        const it = this.listItems(), have = it.filter(x => this.have(x[0]) >= x[1]).length, all = have === it.length;
        tk.innerHTML = '<span class="qb">Encargo</span><span class="qt"></span>' + (all ? '' : '<span class="cnt">' + have + '/' + it.length + '</span>');
        setWords(tk.querySelector('.qt'), all ? 'Lleva la compra a Rosa.' : 'La compra de Rosa', null, all ? 'Bring Rosa den Einkauf.' : 'Rosas Einkauf');
        tk.title = all ? 'Bring Rosa den Einkauf (Plaza de la Fuente).' : 'Kauf Rosas Liste im Supermarkt – sie steht in deiner Einkaufstasche.';
        tk.hidden = false;
      } else tk.hidden = true;
    }
    const b = $('#bcount');
    if (b) { const L = S.shop && S.shop.list, act = L && L.state === 'active'; b.textContent = act ? '!' : (S.bag || []).length ? String(S.bag.length) : ''; b.classList.toggle('list', !!act); }
  },
  word(text, cls = '') { return '<span class="' + cls + '" data-ctx="' + esc(text) + '">' + wordsHTML(text) + '</span>'; },
  tagHTML(p) {
    const o = p.w ? null : this.offers()[p.id];
    const unit = p.w ? 'el kilo' : p.pack ? PACKS[p.pack][0] : 'la unidad';
    let h = '<span class="ptag">' + (o === '-20' ? '<s>' + fmtEUR(p.c) + '</s> ' : '') + fmtEUR(p.w ? p.c : this.unitPrice(p.id)) + '<small> / ' + this.word(unit) + '</small></span>';
    if (o) h += this.offerTag(o);
    return h;
  },
  // Angebotsmarke: antippen zeigt die spanische Wendung
  offerTag(o) {
    return o === '2x1' ? '<span class="poff" data-tr="dos por uno" data-trde="zwei zum Preis von einem" data-trn="Compra dos y paga uno. = Kauf zwei, zahl eins.">2 x 1</span>'
      : '<span class="poff" data-tr="veinte por ciento menos" data-trde="20 Prozent billiger" data-trn="„por ciento" = Prozent · „menos" = weniger">−20 %</span>';
  },
  // Regal ansehen und Ware in den Korb legen
  shelf(sec) {
    const s = SECTIONS[sec]; if (!s) return;
    this.st(); this.sec = sec;
    const ids = typeof s.items === 'function' ? s.items() : s.items;
    let h = '<div class="sh"><h2>' + this.word(s.title) + '</h2>' + (s.aisle ? '<span class="tag">' + this.word('Pasillo ' + s.aisle) + '</span>' : '') + '<button class="sb" data-close aria-label="Schließen">✕</button></div>';
    h += '<p class="hint">' + esc(cap(s.de)) + (sec === 'ofertas' ? ' · Heute im Angebot – die Preise gelten an der Kasse.' : ' · Tippe auf + oder −, um etwas in den Korb zu legen.') + '</p><div class="prods">';
    for (const id of ids) {
      const p = PRODUCTS[id], q = this.inCart(id);
      h += '<div class="prod' + (q ? ' on' : '') + '"><img class="pic" alt="" src="' + productIcon(p) + '"><div class="pi">' + this.word(cap(p.es), 'pn') + '<small>' + esc(cleanDe(p.de)) + '</small><div>' + this.tagHTML(p) + '</div></div>';
      if (p.w) h += '<div class="pq"><button class="sb" data-m="' + id + '" aria-label="weniger"' + (q ? '' : ' disabled') + '>−</button><span class="qv">' + (q ? kgDe(q) : '–') + '</span><button class="sb" data-p="' + id + '" aria-label="ein halbes Kilo mehr">+½ kg</button></div>';
      else h += '<div class="pq"><button class="sb" data-m="' + id + '" aria-label="weniger"' + (q ? '' : ' disabled') + '>−</button><span class="qv">' + (q || '–') + '</span><button class="sb" data-p="' + id + '" aria-label="mehr">+</button></div>';
      h += '</div>';
    }
    h += '</div>' + this.cartBar();
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('shop');
    this.bindShop(P, () => this.shelf(sec));
  },
  cartBar() {
    const n = this.count();
    return '<div class="cbar"><span>' + (n ? '<b>' + n + (n === 1 ? ' Produkt' : ' Produkte') + '</b> im Korb · ' + fmtEUR(this.total()) : 'Der Korb ist leer.') + '<small>Geldbeutel: ' + fmtEUR(S.money) + '</small></span><button class="btn sec" data-cart>Korb ▸</button></div>';
  },
  bindShop(P, redraw) {
    P.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const id = b.dataset.p, p = PRODUCTS[id]; if (this.inCart(id) >= (p.w ? 5000 : 9)) { UI.toast('Mehr passt nicht in den Korb.'); return; } this.cartAdd(id, p.w ? 500 : 1); redraw(); });
    P.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const id = b.dataset.m, p = PRODUCTS[id]; this.cartSet(id, this.inCart(id) - (p.w ? (p.deli ? this.inCart(id) : 500) : 1)); redraw(); });
    const c = P.querySelector('[data-cart]'); if (c) c.onclick = () => this.cartPanel();
  },
  cartPanel() {
    this.st();
    const b = this.bill(false);
    let h = '<div class="sh"><h2>' + this.word('La cesta') + '</h2><span class="tag">Korb</span><button class="sb" data-close aria-label="Schließen">✕</button></div>';
    if (!b.lines.length) h += '<div class="empty">Dein Korb ist leer. Tippe im Supermarkt auf ein Regal und lege Produkte in den Korb. Bezahlt wird an der Kasse bei Pilar.</div>';
    else {
      h += '<div class="prods">' + b.lines.map(l => {
        const p = PRODUCTS[l.id];
        return '<div class="prod"><img class="pic" alt="" src="' + productIcon(p) + '"><div class="pi">' + this.word(cap(qtyES(l.id, l.q)), 'pn') + '<small>' + esc(qtyDe(l.id, l.q)) + '</small><div><span class="ptag">' + (l.disc ? '<s>' + fmtEUR(l.full) + '</s> ' : '') + fmtEUR(l.cost) + '</span>' + (l.offer ? this.offerTag(l.offer) : '') + '</div></div>' +
          '<div class="pq"><button class="sb" data-m="' + l.id + '" aria-label="weniger">−</button><button class="sb" data-p="' + l.id + '" aria-label="mehr">+</button></div></div>';
      }).join('') + '</div>';
      const short = b.total > S.money;
      h += '<div class="ctot"><span>' + this.word('Total') + '</span><b>' + fmtEUR(b.total) + '</b></div>';
      h += '<p class="hint">' + (short ? '<b style="color:var(--terra)">Dein Geld reicht nicht (' + fmtEUR(S.money) + ').</b> Leg etwas zurück. ' : 'Geldbeutel: ' + fmtEUR(S.money) + '. ') + 'Bezahlen: an der Kasse bei Pilar (vorne rechts). Mit Tüte kommen 10 Cent dazu.</p>';
      h += '<div class="row"><button class="btn sec" data-clear>Alles zurücklegen</button></div>';
    }
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('shop');
    this.bindShop(P, () => this.cartPanel());
    const cl = P.querySelector('[data-clear]'); if (cl) cl.onclick = () => { S.cart = []; this.hud(); Game.dirty = true; this.cartPanel(); };
  },
  bagPanel() {
    this.st();
    const L = S.shop.list;
    let h = '<div class="sh"><h2>' + this.word('Mi bolsa') + '</h2><span class="tag">Einkaufstasche</span><button class="sb" data-close aria-label="Schließen">✕</button></div>';
    if (L && L.state === 'active') {
      h += '<div class="rlist"><h3>' + this.word('La lista de Rosa') + '</h3><ul>' + this.listItems().map(x => { const ok = this.have(x[0]) >= x[1]; return '<li class="' + (ok ? 'ok' : '') + '"><i>' + (ok ? '✓' : '') + '</i>' + this.word(x[2]) + '<small>' + esc(x[3]) + '</small></li>'; }).join('') + '</ul><p class="hint">' + (this.missing().length ? 'Kauf alles im Supermarkt und bring es Rosa (Plaza de la Fuente).' : 'Alles da! Bring die Sachen zu Rosa auf die Plaza de la Fuente.') + '</p></div>';
    }
    if (!(S.bag || []).length) h += '<div class="empty">Deine Einkaufstasche ist leer. Was du im Supermarkt kaufst, landet hier.</div>';
    else h += '<div class="prods">' + S.bag.map(e => { const p = PRODUCTS[e.id]; return p ? '<div class="prod"><img class="pic" alt="" src="' + productIcon(p) + '"><div class="pi">' + this.word(cap(qtyES(e.id, e.q)), 'pn') + '<small>' + esc(qtyDe(e.id, e.q)) + '</small></div></div>' : ''; }).join('') + '</div><p class="hint">Deine Einkäufe bleiben in der Tasche – bald kommen sie in deine Wohnung (Kühlschrank, Katzenfutter …).</p>';
    if ((S.items || []).length) h += '<h3>' + this.word('Mis cosas') + '</h3><div class="prods">' + S.items.map(it => '<div class="prod"><img class="pic" alt="" src="' + itemIcon(it.id) + '"><div class="pi">' + this.word(cap(it.es), 'pn') + '<small>' + esc(it.de) + '</small></div></div>').join('') + '</div>';
    if (S.shop.last || (S.lib && S.lib.card)) h += '<div class="row">' + (S.shop.last ? '<button class="btn sec" data-rec>Letzter Kassenbon</button>' : '') + (S.lib && S.lib.card ? '<button class="btn sec" data-card>Bibliotheksausweis</button>' : '') + '</div>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('shop');
    const r = P.querySelector('[data-rec]'); if (r) r.onclick = () => this.receipt(S.shop.last);
    const cd = P.querySelector('[data-card]'); if (cd) cd.onclick = () => Library.cardPanel();
  },
  // Kassenbon (alle Wörter antippbar)
  receipt(r) {
    if (!r) return;
    const d = new Date(r.t || Date.now()), ln = (a, b, c, cls = '') => '<div class="rl ' + cls + '">' + this.word(a, 'rn') + '<span class="rq">' + esc(b || '') + '</span><span class="rp">' + esc(c || '') + '</span></div>';
    let h = '<div class="sh"><h2>' + this.word('El tique') + '</h2><span class="tag">Kassenbon</span><button class="sb" data-close aria-label="Schließen">✕</button></div><div class="tique">';
    h += '<div class="rh">' + this.word('SUPERMERCADO DEL BARRIO') + '<br>' + this.word('Calle de las Flores, 9') + '<br>' + pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + '/' + d.getFullYear() + '  ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + '</div>';
    for (const l of r.lines) {
      h += ln(l.name, l.qty, fmtEUR(l.full).replace(' €', ''));
      if (l.disc) h += ln(l.offer === '2x1' ? 'Oferta dos por uno' : 'Oferta veinte por ciento', '', '−' + fmtEUR(l.disc).replace(' €', ''), 'disc');
    }
    if (r.bag) h += ln('Bolsa', '', fmtEUR(BAG_FEE).replace(' €', ''));
    h += ln('TOTAL', '', fmtEUR(r.total), 'tot');
    if (r.card) h += ln('Pagado con tarjeta', '', fmtEUR(r.total));
    else { h += ln('Entregado', '', fmtEUR(r.given)); h += ln('Cambio', '', fmtEUR(r.given - r.total)); }
    h += '<div class="rf">' + this.word('¡Gracias por su visita!') + '</div></div>';
    h += '<p class="hint">Tippe auf ein Wort für die Übersetzung. Den Bon findest du auch in deiner Einkaufstasche.</p><div class="row"><button class="btn" data-ok style="margin-left:auto">Fertig ✓</button></div>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('shop');
    P.querySelector('[data-ok]').onclick = () => UI.closePanel();
  },
  // Spieler will mit vollem Korb hinaus
  blockExit() {
    const p = Game.player, M = Game.M;
    Game.goAfter = null;
    Game.stopWalking(); Game.marker = null;
    p.y = (M.h - 2) * T + 12; p.dir = 2; Game.lastTile = Game.tileIndex(p.x, p.y);
    Say.show('¡Perdone! Primero tiene que pagar en la caja.', 'Entschuldigung! Sie müssen zuerst an der Kasse bezahlen.', 'Pilar ruft dir nach. Bezahle bei ihr – oder leg im Korb alles zurück.');
  },
  // Schilder im Laden
  offerSign() {
    const o = this.offers(), lines = [['Ofertas de hoy:', 'Heutige Angebote:']];
    for (const id in o) { const p = PRODUCTS[id]; lines.push([cap(p.n) + ': ' + (o[id] === '2x1' ? 'dos por uno. Compra dos y paga uno.' : 'veinte por ciento menos. Ahora a ' + eurosES(this.unitPrice(id)) + '.'), cleanDe(p.de) + ': ' + (o[id] === '2x1' ? '2 für 1 – kauf zwei, zahl eins.' : '20 % billiger – jetzt ' + fmtEUR(this.unitPrice(id)) + '.')]); }
    lines.push(['Las ofertas cambian cada día.', 'Die Angebote wechseln jeden Tag.']);
    return { title: 'Ofertas', lines };
  },
  aisleSign(n) {
    const lines = Object.keys(SECTIONS).filter(k => SECTIONS[k].aisle === n && typeof SECTIONS[k].items !== 'function').map(k => {
      const s = SECTIONS[k], ps = s.items.map(id => PRODUCTS[id]).filter((p, i, a) => a.findIndex(x => x.es === p.es) === i);
      return [s.title + ': ' + joinES(ps.map(p => p.es)) + '.', cleanDe(cap(s.de)) + ': ' + joinDe(ps.map(p => cleanDe(p.de))) + '.'];
    });
    return { title: 'Pasillo ' + n + ' · ' + AISLES[n][0], lines };
  },
  deliSign() {
    return { title: 'Charcutería · Precios', lines: DELI.map(id => { const p = PRODUCTS[id]; return [cap(p.n) + ': ' + fmtEUR(p.c) + ' el kilo', cleanDe(p.de) + ': ' + fmtEUR(p.c) + ' pro Kilo']; }).concat([['Se vende al peso: cien gramos, un cuarto, medio kilo…', 'Verkauf nach Gewicht: 100 Gramm, ein Viertelkilo, ein halbes Kilo …']]) };
  }
};
// Alle spanischen Texte des Ladens (für die Wörterbuch-Prüfung)
function shopTexts() {
  const out = [];
  for (const id in PRODUCTS) { const p = PRODUCTS[id]; out.push(p.es, p.n, p.rec || ''); for (const q of p.w ? [100, 200, 250, 500, 1000, 1500, 2000, 2500, 3000] : [1, 2, 3, 4, 5, 6, 7, 8, 9]) out.push(qtyES(id, q)); }
  for (const k in PACKS) out.push(PACKS[k][0], PACKS[k][1]);
  for (const k in SECTIONS) out.push(SECTIONS[k].es, SECTIONS[k].title, SECTIONS[k].where || '');
  for (const n in AISLES) out.push(AISLES[n][0]);
  ROSA_LIST.forEach(x => out.push(x[2]));
  return out;
}
