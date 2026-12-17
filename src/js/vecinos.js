'use strict';
// =====================================================================
// Block 8: Vecinos – neue Nachbarn mit Tagesablauf nach der echten Uhr,
// Wetter, Smalltalk mit Gedächtnis, Freundschaft und Duzen, Gefallen,
// Kiosk mit Zeitung, Postkarten, Wegbeschreibung, Libreta de vecinos
// =====================================================================

const VEC_NEW = ['manuel', 'amparo', 'andres', 'julia', 'sergio', 'mia'];
const VEC_FORMAL = { manuel: 1, amparo: 1, julia: 1 }; // siezen dich am Anfang
function vecState() {
  return {
    me: {}, meBy: {}, f: {}, gifts: {}, dir: { ok: 0, day: 0, n: 0 }, favor: { cur: null, n: 0, day: {} },
    post: { n: 0, day: 0, pending: null, got: [] }, news: { n: 0 }, kiosk: { buys: 0 }, run: { n: 0, day: 0 }, coins: { day: 0, n: 0 }, quiz: { best: 0, n: 0 }
  };
}

// ---------- tú oder usted ----------
// In Texten steht ‹Usted-Form|Tú-Form›. Gewählt wird nach der aktuellen Figur.
function tv(s, k, forceTu) {
  if (s == null) return '';
  k = k || Vec.cur;
  const formal = !forceTu && !!(VEC_FORMAL[k] && !(S && S.vec && S.vec.f[k] && S.vec.f[k].tu));
  return String(s).replace(/‹([^|›]*)\|([^›]*)›/g, (m, a, b) => (formal ? a : b));
}
const tvp = (p, k) => [tv(p[0], k), tv(p[1], k)];

// ---------- Figuren ----------
Object.assign(NPCS, {
  manuel: {
    name: 'Manuel', role: 'cartero', roleDe: 'Briefträger', place: 'Calle Mayor', mood: 'madrugador', moodDe: 'Frühaufsteher',
    look: { skin: SKIN[1], hair: HAIR.gray, hairStyle: 'short', top: '#f2c23c', pants: '#2f4f8a', cap: '#2f4f8a', bag: '#9a5a2a', moustache: HAIR.gray },
    map: 'town', tx: 44, ty: 11, dir: 1, reach: 1.8, voice: { pitch: 0.88 }, dlg: 'manuel'
  },
  amparo: {
    name: 'Amparo', role: 'quiosquera', roleDe: 'Kioskbesitzerin', place: 'Plaza de la Fuente', mood: 'curiosa', moodDe: 'neugierig',
    look: { skin: SKIN[1], hair: HAIR.red, hairStyle: 'bob', top: '#c8442f', pants: '#3a3a44', glasses: true, scarf: '#f2c23c' },
    map: 'town', tx: 37, ty: 13, dir: 0, reach: 1.8, voice: { pitch: 1.08, female: true }, dlg: 'amparo'
  },
  andres: {
    name: 'Andrés', role: 'músico', roleDe: 'Straßenmusiker', place: 'Plaza de la Fuente', mood: 'soñador', moodDe: 'verträumt',
    look: { skin: SKIN[2], hair: HAIR.black, hairStyle: 'curly', top: '#6a4a2a', jacketOpen: '#e8e4da', pants: '#2a2a33', beard: HAIR.black },
    map: 'town', tx: 42, ty: 16, dir: 0, reach: 1.9, voice: { pitch: 0.95 }, dlg: 'andres'
  },
  julia: {
    name: 'Julia', role: 'madre de Leo', roleDe: 'Leos Mutter', place: 'Parque de los Niños', mood: 'simpática', moodDe: 'sympathisch',
    look: { skin: SKIN[2], hair: HAIR.black, hairStyle: 'pony', top: '#8e5aa8', pants: '#3b3f58', bag: '#3f8a8a' },
    map: 'town', tx: 13, ty: 16, dir: 0, reach: 2.0, voice: { pitch: 1.1, female: true }, dlg: 'julia'
  },
  sergio: {
    name: 'Sergio', role: 'corredor', roleDe: 'Läufer', place: 'Calle de las Flores', mood: 'con prisa', moodDe: 'in Eile',
    look: { skin: SKIN[1], hair: HAIR.chestnut, hairStyle: 'short', top: '#2fa86a', pants: '#2a2a33', shorts: true, band: '#f4f1ea', shoes: '#e0463a' },
    map: 'town', tx: 1, ty: 39, dir: 3, reach: 1.9, voice: { pitch: 1.0 }, dlg: 'sergio'
  },
  mia: {
    name: 'Mia', role: 'estudiante de Erasmus', roleDe: 'Erasmus-Studentin', place: 'Plaza de la Fuente', mood: 'un poco perdida', moodDe: 'ein bisschen verloren',
    look: { skin: SKIN[0], hair: HAIR.blond, hairStyle: 'long', top: '#5a8ad0', pants: '#3a3f52', pack: '#e0463a' },
    map: 'town', tx: 25, ty: 16, dir: 1, reach: 1.8, voice: { pitch: 1.2, female: true }, dlg: 'mia'
  }
});
Object.assign(PROP_TYPES, {
  kiosco: { art: () => kioskArt(true), fw: 3, fh: 1, es: 'el quiosco', de: 'der Zeitungskiosk', sign: 'kiosco', sh: [26, 3] },
  estuche: { art: () => guitarCaseArt(), fw: 1, fh: 1, solid: false, flat: true, es: 'el estuche de la guitarra', de: 'der Gitarrenkoffer (mit Münzen)' }
});
{
  const base = MAP_DEFS.town;
  MAP_DEFS.town = () => {
    const d = base();
    d.props.push(['kiosco', 34, 13], ['estuche', 42, 17]);
    d.npcs.push('manuel', 'amparo', 'andres', 'julia', 'sergio', 'mia', 'ernesto');
    return d;
  };
}
Object.assign(PLACE_NPCS, { plaza: ['rosa', 'amparo', 'andres', 'mia'], parque: ['leo', 'ines', 'julia'], sur: ['sergio'] });

// ---------- Tagesablauf ----------
// Wege in Kacheln; [x, y, 's', Sekunden, Blickrichtung] = Halt
const VEC_ROUTES = {
  manuel: { v: 30, pts: [[44, 11], [33, 11], [33, 10, 's', 5, 2], [33, 11], [23, 11], [23, 33], [13, 33], [13, 32, 's', 5, 2], [13, 33], [4, 33]] },
  rosa: { v: 22, pts: [[34, 19, 's', 30, 0], [33, 19], [33, 22], [23, 22], [23, 32], [25, 32, 's', 25, 2]] },
  sergio: { v: 52, loop: true, pts: [[1, 39], [49, 39], [49, 34], [1, 34]] }
};
const VEC_PLAN = {
  manuel: h => (h >= 7.5 && h < 13 ? { route: 'manuel' } : h >= 13 && h < 15.5 ? { seat: [9, 37] } : null),
  amparo: h => (Vec.kioskOpen(h) ? { at: [37, 13], dir: 0 } : null),
  andres: h => (((h >= 11 && h < 14) || (h >= 18 && h < 23.5)) && Vec.wx().k !== 'lluvia' ? { at: [42, 16], dir: 0, play: true } : null),
  julia: h => (h >= 15 && h < 20.5 && Vec.wx().k !== 'lluvia' ? { seat: [13, 16] } : null),
  sergio: h => ((h >= 7 && h < 9) || (h >= 18.5 && h < 21.5) ? { route: 'sergio' } : null),
  mia: h => (h >= 8 ? (h >= 13.5 && h < 15 ? { seat: [29, 18] } : { at: [25, 16], dir: 1, lost: true }) : null),
  rosa: h => (Vec.rosaNeeded() ? { home: true } : h >= 9 && h < 11 ? { route: 'rosa' } : (h >= 23 || h < 8) ? null : { home: true }),
  ernesto: (h, map) => { const out = h >= 19 && h < 23; return map === 'town' ? (out ? { seat: [44, 18] } : null) : (out ? null : { home: true }); }
};
// Zeitleiste eines Weges: Gehen und Halten nacheinander (hin und zurück oder im Kreis)
function vecTimeline(R) {
  const pts = R.pts.map(p => ({ x: p[0] * T + 8, y: p[1] * T + 12, stop: p[2] === 's' ? p[3] : 0, dir: p[4] || 0 }));
  const seq = R.loop ? pts.concat([pts[0]]) : pts.concat(pts.slice(0, -1).reverse());
  const tl = [];
  for (let i = 0; i < seq.length - 1; i++) {
    const a = seq[i], b = seq[i + 1];
    if (a.stop) tl.push({ wait: true, a, dur: a.stop, dir: a.dir });
    const d = Math.hypot(b.x - a.x, b.y - a.y);
    if (d > 0) tl.push({ a, b, dur: d / R.v });
  }
  tl.cycle = tl.reduce((s, x) => s + x.dur, 0);
  return tl;
}

// ---------- Wetter ----------
const VEC_WX = {
  sol: ['Hoy hace sol.', 'Heute scheint die Sonne.', 'Mañana va a hacer sol.', 'Morgen scheint die Sonne.'],
  nubes: ['Hoy está nublado.', 'Heute ist es bewölkt.', 'Mañana va a estar nublado.', 'Morgen wird es bewölkt sein.'],
  lluvia: ['Hoy llueve.', 'Heute regnet es.', 'Mañana va a llover.', 'Morgen wird es regnen.'],
  viento: ['Hoy hace viento.', 'Heute ist es windig.', 'Mañana va a hacer viento.', 'Morgen wird es windig.']
};
const VEC_TEMP = { frio: ['Hace frío.', 'Es ist kalt.'], fresco: ['Hace fresco.', 'Es ist kühl.'], bueno: ['Hace buen tiempo.', 'Es ist schönes Wetter.'], calor: ['Hace calor.', 'Es ist heiß.'] };
const VEC_SEASON = { // Wahrscheinlichkeiten [sol, nubes, lluvia, viento] · Temperaturen
  invierno: [[0.35, 0.3, 0.2, 0.15], ['frio', 'frio', 'fresco']], primavera: [[0.4, 0.25, 0.2, 0.15], ['fresco', 'bueno', 'bueno']],
  verano: [[0.7, 0.15, 0.05, 0.1], ['calor', 'calor', 'bueno']], otono: [[0.3, 0.3, 0.25, 0.15], ['fresco', 'fresco', 'bueno']]
};

// ---------- Was du über dich erzählst (feste Antworten) ----------
// [id, du sagst, deutsch, „du"-Form für andere (‹usted|tú›), deutsch im Nebensatz, Reaktion, Reaktion deutsch]
const VEC_ME = {
  from: [
    ['de', 'Soy de Alemania.', 'Ich komme aus Deutschland.', '‹es usted|eres› de Alemania', '‹Sie aus Deutschland kommen|du aus Deutschland kommst›', '¡Alemania! Tengo un sobrino que vive en Berlín.', 'Deutschland! Ich habe einen Neffen, der in Berlin wohnt.'],
    ['at', 'Soy de Austria.', 'Ich komme aus Österreich.', '‹es usted|eres› de Austria', '‹Sie aus Österreich kommen|du aus Österreich kommst›', '¡Austria! Viena tiene que ser preciosa.', 'Österreich! Wien muss wunderschön sein.'],
    ['ch', 'Soy de Suiza.', 'Ich komme aus der Schweiz.', '‹es usted|eres› de Suiza', '‹Sie aus der Schweiz kommen|du aus der Schweiz kommst›', '¡Suiza! Montañas, chocolate y relojes, ¿no?', 'Die Schweiz! Berge, Schokolade und Uhren, oder?'],
    ['otro', 'Soy de otro país.', 'Ich komme aus einem anderen Land.', '‹es usted|eres› de otro país', '‹Sie aus einem anderen Land kommen|du aus einem anderen Land kommst›', 'Pues bienvenid[o|a]. En el barrio hay vecinos de todas partes.', 'Dann willkommen. Im Viertel gibt es Nachbarn von überall.']
  ],
  sib: [
    ['uno', 'Sí, tengo un hermano.', 'Ja, ich habe einen Bruder.', 'tienes un hermano', 'du einen Bruder hast', '¡Qué bien! Los hermanos son importantes.', 'Wie schön! Geschwister sind wichtig.'],
    ['una', 'Sí, tengo una hermana.', 'Ja, ich habe eine Schwester.', 'tienes una hermana', 'du eine Schwester hast', '¡Qué bien! Mis hijas también se quieren mucho.', 'Wie schön! Meine Töchter haben sich auch sehr gern.'],
    ['dos', 'Sí, tengo dos hermanos.', 'Ja, ich habe zwei Geschwister.', 'tienes dos hermanos', 'du zwei Geschwister hast', '¡Una familia grande! Como la mía en Galicia.', 'Eine große Familie! Wie meine in Galicien.'],
    ['no', 'No, soy hij[o|a] únic[o|a].', 'Nein, ich bin Einzelkind.', 'eres hij[o|a] únic[o|a]', 'du Einzelkind bist', 'Bueno, aquí en el barrio ‹tiene|tienes› muchos vecinos. ¡Es casi lo mismo!', 'Na ja, hier im Viertel ‹haben Sie|hast du› viele Nachbarn. Das ist fast dasselbe!']
  ],
  job: [
    ['est', 'Soy estudiante.', 'Ich bin Student[|in].', '‹es usted|eres› estudiante', '‹Sie Student[|in] sind|du Student[|in] bist›', '¡Qué bien! Estudiar es lo más importante.', 'Wie schön! Studieren ist das Wichtigste.'],
    ['ofi', 'Trabajo en una oficina.', 'Ich arbeite in einem Büro.', '‹trabaja usted|trabajas› en una oficina', '‹Sie in einem Büro arbeiten|du in einem Büro arbeitest›', 'Ah, en una oficina. ¡Mucho ordenador y mucho café!', 'Ah, in einem Büro. Viel Computer und viel Kaffee!'],
    ['pro', 'Soy profesor[|a].', 'Ich bin Lehrer[|in].', '‹es usted|eres› profesor[|a]', '‹Sie Lehrer[|in] sind|du Lehrer[|in] bist›', '¡Un trabajo muy bonito, pero difícil!', 'Ein sehr schöner, aber schwieriger Beruf!'],
    ['inf', 'Trabajo con ordenadores.', 'Ich arbeite mit Computern.', '‹trabaja usted|trabajas› con ordenadores', '‹Sie mit Computern arbeiten|du mit Computern arbeitest›', '¡Qué moderno! Yo no entiendo nada de ordenadores.', 'Wie modern! Ich verstehe nichts von Computern.'],
    ['san', 'Trabajo en un hospital.', 'Ich arbeite in einem Krankenhaus.', '‹trabaja usted|trabajas› en un hospital', '‹Sie in einem Krankenhaus arbeiten|du in einem Krankenhaus arbeitest›', 'Uf, un trabajo muy duro. ¡Gracias por cuidar a la gente!', 'Puh, eine sehr harte Arbeit. Danke, dass du dich um die Menschen kümmerst!'],
    ['no', 'Ahora no trabajo.', 'Ich arbeite gerade nicht.', 'ahora no ‹trabaja|trabajas›', '‹Sie gerade nicht arbeiten|du gerade nicht arbeitest›', 'Bueno, así ‹tiene|tienes› tiempo para aprender español.', 'Na ja, so ‹haben Sie|hast du› Zeit, Spanisch zu lernen.']
  ],
  read: [
    ['bar', 'Las noticias del barrio.', 'Die Nachrichten aus dem Viertel.', 'te gustan las noticias del barrio', 'du die Nachrichten aus dem Viertel magst', '¡Como a mí! Por eso escribo la «Noticia del barrio».', 'Wie mir! Deshalb schreibe ich die „Nachricht aus dem Viertel".'],
    ['dep', 'Los deportes.', 'Den Sport.', 'te gustan los deportes', 'du Sport magst', 'Los deportes se venden mucho. Sobre todo los lunes, después del fútbol.', 'Sport verkauft sich gut. Vor allem montags, nach dem Fußball.'],
    ['cul', 'La cultura y el cine.', 'Kultur und Kino.', 'te gustan la cultura y el cine', 'du Kultur und Kino magst', 'Entonces ‹tiene|tienes› que ir al Cine Avenida. ¡Nacho pone películas muy buenas!', 'Dann ‹müssen Sie|musst du› ins Cine Avenida gehen. Nacho zeigt sehr gute Filme!'],
    ['no', 'No leo mucho el periódico.', 'Ich lese nicht viel Zeitung.', 'no lees mucho el periódico', 'du nicht viel Zeitung liest', '¡Ay, ay, ay! Pues yo ‹le|te› vendo uno, y así ‹practica|practicas› español.', 'Oje! Dann verkaufe ich ‹Ihnen|dir› eine, und so ‹üben Sie|übst du› Spanisch.']
  ],
  food: [
    ['pae', 'La paella.', 'Die Paella.', 'tu comida favorita es la paella', 'dein Lieblingsessen Paella ist', '¡La paella! Los domingos, con toda la familia. ¡Qué rica!', 'Paella! Sonntags, mit der ganzen Familie. Lecker!'],
    ['tor', 'La tortilla de patatas.', 'Die Kartoffeltortilla.', 'tu comida favorita es la tortilla de patatas', 'dein Lieblingsessen die Kartoffeltortilla ist', '¿Con cebolla o sin cebolla? Yo, siempre con cebolla.', 'Mit oder ohne Zwiebeln? Ich immer mit Zwiebeln.'],
    ['gaz', 'El gazpacho.', 'Der Gazpacho.', 'tu comida favorita es el gazpacho', 'dein Lieblingsessen Gazpacho ist', '¡En verano no hay nada mejor que un gazpacho bien frío!', 'Im Sommer gibt es nichts Besseres als einen eiskalten Gazpacho!'],
    ['chu', 'Los churros con chocolate.', 'Churros mit Schokolade.', 'te encantan los churros con chocolate', 'du Churros mit Schokolade liebst', '¡Mmm! Para desayunar un domingo, ¡perfecto!', 'Mmh! Zum Frühstück an einem Sonntag – perfekt!']
  ],
  like: [
    ['gen', 'La gente: todo el mundo es muy amable.', 'Die Leute: Alle sind sehr freundlich.', 'lo que más te gusta del barrio es la gente', 'dir an dem Viertel die Leute am besten gefallen', 'Es verdad. Aquí nadie es un desconocido mucho tiempo.', 'Das stimmt. Hier ist niemand lange ein Fremder.'],
    ['vid', 'Que siempre hay vida en la calle.', 'Dass auf der Straße immer etwas los ist.', 'lo que más te gusta del barrio es la vida en la calle', 'dir an dem Viertel das Leben auf der Straße am besten gefällt', 'Sí, aquí la vida se hace en la calle: en la plaza, en las terrazas…', 'Ja, hier spielt sich das Leben auf der Straße ab: auf dem Platz, auf den Terrassen …'],
    ['tra', 'Que es tranquilo y bonito.', 'Dass es ruhig und schön ist.', 'lo que más te gusta del barrio es la tranquilidad', 'dir an dem Viertel die Ruhe am besten gefällt', 'Tranquilo, sí… menos los sábados por la noche. ¡Ja, ja!', 'Ruhig, ja … außer samstagabends. Haha!']
  ],
  kids: [
    ['si', 'Sí, mucho.', 'Ja, sehr.', 'te gustan mucho los niños', 'du Kinder sehr magst', '¡Se nota! Leo ‹le|te› adora.', 'Das merkt man! Leo vergöttert ‹Sie|dich›.'],
    ['poco', 'Sí, pero me cansan un poco.', 'Ja, aber sie strengen mich ein bisschen an.', 'los niños te cansan un poco', 'Kinder dich ein bisschen anstrengen', '¡Ja, ja! A mí también, y son mis hijos.', 'Haha! Mich auch, und es sind meine Kinder.'],
    ['ani', 'Prefiero los animales.', 'Ich mag lieber Tiere.', 'prefieres los animales', 'du lieber Tiere magst', '¡Pues Leo quiere un perro! Pero en casa no hay sitio.', 'Leo will einen Hund! Aber zu Hause ist kein Platz.']
  ],
  wake: [
    ['6', 'A las seis. ¡Soy muy madrugador[|a]!', 'Um sechs. Ich bin Frühaufsteher[|in]!', 'te levantas a las seis', 'du um sechs aufstehst', '¡Como yo! Las mañanas son lo mejor del día.', 'Wie ich! Die Morgen sind das Beste am Tag.'],
    ['8', 'A las ocho, más o menos.', 'Um acht, ungefähr.', 'te levantas a las ocho', 'du um acht aufstehst', 'Una hora muy normal. ¡Qué envidia!', 'Eine ganz normale Uhrzeit. Wie beneidenswert!'],
    ['10', 'Tarde, a las diez.', 'Spät, um zehn.', 'te levantas a las diez', 'du um zehn aufstehst', '¡A las diez! A esa hora yo ya he hecho mil cosas.', 'Um zehn! Um die Zeit habe ich schon tausend Dinge erledigt.']
  ],
  music: [
    ['pop', 'El pop.', 'Pop.', 'te gusta el pop', 'du Pop magst', '¡El pop! Algunas de mis canciones son un poco pop.', 'Pop! Einige meiner Lieder sind ein bisschen poppig.'],
    ['rock', 'El rock.', 'Rock.', 'te gusta el rock', 'du Rock magst', '¡Rock! Con una guitarra eléctrica sería otra cosa, ¿eh?', 'Rock! Mit einer E-Gitarre wäre das was anderes, was?'],
    ['fla', 'El flamenco.', 'Flamenco.', 'te gusta el flamenco', 'du Flamenco magst', '¡Olé! Mi abuelo tocaba flamenco.', 'Olé! Mein Großvater hat Flamenco gespielt.'],
    ['cla', 'La música clásica.', 'Klassische Musik.', 'te gusta la música clásica', 'du klassische Musik magst', 'La clásica es preciosa. Yo estudié un poco de guitarra clásica.', 'Klassik ist wunderschön. Ich habe ein bisschen klassische Gitarre studiert.'],
    ['jazz', 'El jazz.', 'Jazz.', 'te gusta el jazz', 'du Jazz magst', '¡El jazz! Mucha libertad, como en la calle.', 'Jazz! Viel Freiheit, wie auf der Straße.']
  ],
  instr: [
    ['gui', 'Toco la guitarra, pero muy mal.', 'Ich spiele Gitarre, aber sehr schlecht.', 'tocas la guitarra', 'du Gitarre spielst', '¡Seguro que no tan mal! Un día tocamos juntos.', 'Bestimmt nicht so schlecht! Eines Tages spielen wir zusammen.'],
    ['pia', 'Toco el piano.', 'Ich spiele Klavier.', 'tocas el piano', 'du Klavier spielst', '¡El piano! El instrumento más completo.', 'Klavier! Das vielseitigste Instrument.'],
    ['can', 'No, pero canto en la ducha.', 'Nein, aber ich singe unter der Dusche.', 'cantas en la ducha', 'du unter der Dusche singst', '¡Ja, ja! Todos los grandes empezaron en la ducha.', 'Haha! Alle Großen haben unter der Dusche angefangen.'],
    ['no', 'No, no toco ningún instrumento.', 'Nein, ich spiele kein Instrument.', 'no tocas ningún instrumento', 'du kein Instrument spielst', 'Nunca es tarde. ¡Te enseño unos acordes cuando quieras!', 'Es ist nie zu spät. Ich zeige dir ein paar Akkorde, wann immer du willst!']
  ],
  dream: [
    ['esp', 'Hablar español perfectamente.', 'Perfekt Spanisch sprechen.', 'tu sueño es hablar español perfectamente', 'dein Traum ist, perfekt Spanisch zu sprechen', '¡Pues vas por buen camino! Ya hablas muy bien.', 'Dann bist du auf einem guten Weg! Du sprichst schon sehr gut.'],
    ['via', 'Viajar por toda Latinoamérica.', 'Durch ganz Lateinamerika reisen.', 'tu sueño es viajar por Latinoamérica', 'dein Traum ist, durch Lateinamerika zu reisen', '¡Qué bonito! Si vas a Argentina, mándame una postal.', 'Wie schön! Wenn du nach Argentinien fährst, schick mir eine Postkarte.'],
    ['viv', 'Quedarme a vivir en España.', 'In Spanien wohnen bleiben.', 'tu sueño es quedarte a vivir en España', 'dein Traum ist, in Spanien zu bleiben', '¡Ojalá te quedes! El barrio te echaría de menos.', 'Hoffentlich bleibst du! Das Viertel würde dich vermissen.']
  ],
  sport: [
    ['yoga', 'Hago yoga.', 'Ich mache Yoga.', 'haces yoga', 'du Yoga machst', 'El yoga está muy bien. Yo tendría que estirar más.', 'Yoga ist sehr gut. Ich sollte mich mehr dehnen.'],
    ['nad', 'Nado.', 'Ich schwimme.', 'nadas', 'du schwimmst', '¡Nadar es muy completo! Pero yo, en el agua, soy una piedra.', 'Schwimmen ist sehr vielseitig! Aber ich bin im Wasser ein Stein.'],
    ['bici', 'Voy en bici.', 'Ich fahre Rad.', 'vas en bici', 'du Rad fährst', '¡La bici es genial! Y no contamina.', 'Das Fahrrad ist genial! Und es macht keine Abgase.'],
    ['fut', 'Juego al fútbol.', 'Ich spiele Fußball.', 'juegas al fútbol', 'du Fußball spielst', '¡Fútbol! Los domingos jugamos en el Parque del Sur. ¡Vente!', 'Fußball! Sonntags spielen wir im Südpark. Komm mit!'],
    ['no', 'No hago mucho deporte.', 'Ich mache nicht viel Sport.', 'no haces mucho deporte', 'du nicht viel Sport machst', '¡Pues empieza conmigo! Correr es gratis.', 'Dann fang mit mir an! Laufen kostet nichts.']
  ],
  weekend: [
    ['cine', 'Fui al cine.', 'Ich war im Kino.', 'el fin de semana fuiste al cine', 'du am Wochenende im Kino warst', '¿Al Cine Avenida? Yo hace años que no voy.', 'Ins Cine Avenida? Ich war seit Jahren nicht mehr dort.'],
    ['leer', 'Me quedé en casa y leí.', 'Ich bin zu Hause geblieben und habe gelesen.', 'el fin de semana te quedaste en casa', 'du am Wochenende zu Hause geblieben bist', 'Descansar también está bien. Yo no sé estar quieto.', 'Ausruhen ist auch gut. Ich kann nicht still sitzen.'],
    ['ami', 'Quedé con unos amigos.', 'Ich habe mich mit Freunden getroffen.', 'el fin de semana quedaste con unos amigos', 'du dich am Wochenende mit Freunden getroffen hast', '¡Muy bien! Los amigos son lo primero.', 'Sehr gut! Freunde gehen vor.'],
    ['nada', 'Nada especial.', 'Nichts Besonderes.', 'el fin de semana no hiciste nada especial', 'du am Wochenende nichts Besonderes gemacht hast', 'A veces, no hacer nada es lo mejor.', 'Manchmal ist Nichtstun das Beste.']
  ],
  why: [
    ['tra', 'Por mi trabajo.', 'Wegen meiner Arbeit.', 'aprendes español por tu trabajo', 'du wegen deiner Arbeit Spanisch lernst', 'Muy práctico. ¡El español sirve en muchos países!', 'Sehr praktisch. Spanisch hilft in vielen Ländern!'],
    ['via', 'Porque me encanta viajar.', 'Weil ich sehr gern reise.', 'aprendes español porque te encanta viajar', 'du Spanisch lernst, weil du gern reist', '¡Como yo! Hay tantos sitios bonitos en España…', 'Wie ich! Es gibt so viele schöne Orte in Spanien …'],
    ['amo', 'Por amor.', 'Aus Liebe.', 'aprendes español por amor', 'du aus Liebe Spanisch lernst', '¡Oh, qué romántico! Ja, ja.', 'Oh, wie romantisch! Haha.'],
    ['cul', 'Porque me gusta la cultura.', 'Weil mir die Kultur gefällt.', 'aprendes español porque te gusta la cultura', 'du Spanisch lernst, weil dir die Kultur gefällt', 'La cultura, la comida, la música… ¡Te entiendo perfectamente!', 'Die Kultur, das Essen, die Musik … Ich verstehe dich vollkommen!']
  ],
  hard: [
    ['ver', 'Los verbos.', 'Die Verben.', 'para ti lo más difícil son los verbos', 'für dich die Verben am schwierigsten sind', '¡Sí! Tantas formas… ¡y tantos verbos irregulares!', 'Ja! So viele Formen … und so viele unregelmäßige Verben!'],
    ['ser', 'Ser y estar.', 'Ser und estar.', 'para ti lo más difícil es ser y estar', 'für dich ser und estar am schwierigsten sind', 'Uf, sí. En alemán solo hay un verbo: «sein». ¡Qué fácil!', 'Puh, ja. Im Deutschen gibt es nur ein Verb: „sein". Wie einfach!'],
    ['rr', 'Pronunciar la erre.', 'Das gerollte R aussprechen.', 'para ti lo más difícil es pronunciar la erre', 'für dich das gerollte R am schwierigsten ist', 'Perro, carro, arroz… ¡Yo todavía practico cada día!', 'Perro, carro, arroz … Ich übe immer noch jeden Tag!'],
    ['rap', 'Entender a la gente cuando habla rápido.', 'Die Leute verstehen, wenn sie schnell sprechen.', 'para ti lo más difícil es entender a la gente', 'es für dich am schwierigsten ist, die Leute zu verstehen', '¡Exacto! Yo siempre digo: «Perdona, ¿puedes repetir?»', 'Genau! Ich sage immer: „Entschuldige, kannst du das wiederholen?"']
  ]
};

// ---------- Gesprächsthemen (je drei pro Figur) ----------
// ask: deine Frage · ans: Antwort · fact: für die Libreta · qz: Quizfrage · back: Rückfrage · me: was gespeichert wird
const VEC_TOPICS = {
  manuel: [
    { id: 'origen', lvl: 'A1', ask: ['¿De dónde ‹es usted|eres›?', 'Woher ‹kommen Sie|kommst du›?'], ans: ['Soy gallego, de un pueblo cerca del mar. Vine a esta ciudad hace treinta años.', 'Ich bin Galicier, aus einem Dorf in der Nähe des Meeres. Ich bin vor dreißig Jahren in diese Stadt gekommen.'], g: { gallego: 'Galicier; aus Galicien (Nordwestspanien)', vine: 'ich kam – Indefinido von „venir"', hace: '„hace treinta años" = vor dreißig Jahren' }, fact: ['Es de Galicia, en el norte de España.', 'Er kommt aus Galicien, im Norden Spaniens.'], qz: ['¿Quién es de Galicia?', 'Wer kommt aus Galicien?'], back: ['¿Y ‹usted|tú›? ¿De dónde ‹es|eres›?', 'Und ‹Sie|du›? Woher ‹kommen Sie|kommst du›?'], me: 'from' },
    { id: 'familia', lvl: 'A2', ask: ['¿‹Tiene|Tienes› familia aquí?', '‹Haben Sie|Hast du› hier Familie?'], ans: ['Sí, mi mujer y dos hijas. La mayor estudia Medicina y la pequeña todavía va al instituto.', 'Ja, meine Frau und zwei Töchter. Die Ältere studiert Medizin und die Kleine geht noch aufs Gymnasium.'], g: { mayor: '„la mayor" = die Ältere', instituto: 'das Gymnasium, die weiterführende Schule' }, fact: ['Tiene dos hijas. La mayor estudia Medicina.', 'Er hat zwei Töchter. Die Ältere studiert Medizin.'], qz: ['¿Quién tiene dos hijas?', 'Wer hat zwei Töchter?'], back: ['¿Y ‹usted|tú›? ¿‹Tiene|Tienes› hermanos?', 'Und ‹Sie|du›? ‹Haben Sie|Hast du› Geschwister?'], me: 'sib' },
    { id: 'trabajo', lvl: 'B1', ask: ['¿‹Le|Te› gusta ser cartero?', 'Sind ‹Sie|du› gern Briefträger?'], ans: ['Mucho. Camino unos quince kilómetros al día y conozco a todo el mundo. Eso sí, cuando llueve, no me hace tanta gracia.', 'Sehr. Ich laufe etwa fünfzehn Kilometer am Tag und kenne alle. Allerdings: Wenn es regnet, finde ich es nicht so lustig.'], g: { camino: 'ich gehe, ich laufe – von „caminar"', gracia: '„no me hace gracia" = das finde ich nicht lustig' }, fact: ['Camina unos quince kilómetros al día.', 'Er läuft etwa fünfzehn Kilometer am Tag.'], qz: ['¿Quién camina quince kilómetros al día?', 'Wer läuft fünfzehn Kilometer am Tag?'], back: ['¿Y ‹usted|tú›? ¿A qué ‹se dedica|te dedicas›?', 'Und ‹Sie|du›? Was ‹machen Sie|machst du› beruflich?'], me: 'job' }
  ],
  amparo: [
    { id: 'prensa', lvl: 'A1', ask: ['¿‹Lee usted|Lees› el periódico todos los días?', '‹Lesen Sie|Liest du› jeden Tag die Zeitung?'], ans: ['¡Claro! Todos los periódicos, todas las mañanas. Por eso lo sé todo.', 'Natürlich! Alle Zeitungen, jeden Morgen. Deshalb weiß ich alles.'], fact: ['Lee todos los periódicos cada mañana.', 'Sie liest jeden Morgen alle Zeitungen.'], qz: ['¿Quién lee todos los periódicos cada mañana?', 'Wer liest jeden Morgen alle Zeitungen?'], back: ['¿Y a ‹usted|ti› qué noticias ‹le|te› gustan más?', 'Und welche Nachrichten mögen ‹Sie|du› am liebsten?'], me: 'read' },
    { id: 'comida', lvl: 'A2', ask: ['¿Cuál es ‹su|tu› comida favorita?', 'Was ist ‹Ihr|dein› Lieblingsessen?'], ans: ['El cocido de mi madre: garbanzos, carne, verduras… ¡En invierno no hay nada mejor!', 'Der Eintopf meiner Mutter: Kichererbsen, Fleisch, Gemüse … Im Winter gibt es nichts Besseres!'], g: { cocido: 'der Cocido – spanischer Eintopf', garbanzos: 'die Kichererbsen' }, fact: ['Su comida favorita es el cocido de su madre.', 'Ihr Lieblingsessen ist der Eintopf ihrer Mutter.'], qz: ['¿A quién le encanta el cocido?', 'Wer liebt Cocido (Eintopf)?'], back: ['¿Y la ‹suya|tuya›?', 'Und ‹Ihres|deines›?'], me: 'food' },
    { id: 'barrio', lvl: 'B2', ask: ['¿Ha cambiado mucho el barrio?', 'Hat sich das Viertel sehr verändert?'], ans: ['Muchísimo. Antes había una panadería en cada esquina; ahora hay más cafeterías que panaderías. Pero la gente sigue siendo la misma: si alguien necesita algo, los vecinos le ayudan.', 'Sehr. Früher gab es an jeder Ecke eine Bäckerei; heute gibt es mehr Cafés als Bäckereien. Aber die Leute sind dieselben geblieben: Wenn jemand etwas braucht, helfen ihm die Nachbarn.'], g: { había: 'es gab – Imperfecto von „haber"', sigue: '„sigue siendo" = ist immer noch', esquina: 'die Ecke' }, fact: ['Antes había una panadería en cada esquina.', 'Früher gab es an jeder Ecke eine Bäckerei.'], qz: ['¿Quién recuerda una panadería en cada esquina?', 'Wer erinnert sich an eine Bäckerei an jeder Ecke?'], back: ['¿Y a ‹usted|ti› qué es lo que más ‹le|te› gusta del barrio?', 'Und was gefällt ‹Ihnen|dir› am Viertel am besten?'], me: 'like' }
  ],
  julia: [
    { id: 'hijos', lvl: 'A1', ask: ['¿Cuántos años tiene Leo?', 'Wie alt ist Leo?'], ans: ['Ocho. Y Martina, la pequeña, tiene diez meses. ¡Los dos son muy movidos!', 'Acht. Und Martina, die Kleine, ist zehn Monate alt. Die beiden sind sehr lebhaft!'], g: { movidos: 'lebhaft, unruhig (Plural)' }, fact: ['Leo tiene ocho años y Martina, diez meses.', 'Leo ist acht Jahre alt und Martina zehn Monate.'], qz: ['¿Quién tiene una hija de diez meses?', 'Wer hat eine zehn Monate alte Tochter?'], back: ['¿A ‹usted|ti› ‹le|te› gustan los niños?', 'Mögen ‹Sie|du› Kinder?'], me: 'kids' },
    { id: 'trabajo', lvl: 'A2', ask: ['¿En qué ‹trabaja|trabajas›?', 'Als was ‹arbeiten Sie|arbeitest du›?'], ans: ['Soy enfermera en el hospital. Esta semana trabajo por las noches, así que por las tardes estoy un poco cansada.', 'Ich bin Krankenschwester im Krankenhaus. Diese Woche arbeite ich nachts, deshalb bin ich nachmittags ein bisschen müde.'], g: { enfermera: 'die Krankenschwester', así: '„así que" = deshalb, also' }, fact: ['Es enfermera y a veces trabaja por la noche.', 'Sie ist Krankenschwester und arbeitet manchmal nachts.'], qz: ['¿Quién es enfermera?', 'Wer ist Krankenschwester?'], back: ['¿Y ‹usted|tú›? ¿En qué ‹trabaja|trabajas›?', 'Und ‹Sie|du›? Als was ‹arbeiten Sie|arbeitest du›?'], me: 'job' },
    { id: 'mananas', lvl: 'A2', ask: ['¿A qué hora ‹se levanta|te levantas›?', 'Um wie viel Uhr ‹stehen Sie|stehst du› auf?'], ans: ['A las seis y media. Desayuno, preparo a los niños, llevo a Leo al colegio… ¡y a las nueve ya estoy cansada!', 'Um halb sieben. Ich frühstücke, mache die Kinder fertig, bringe Leo zur Schule … und um neun bin ich schon müde!'], g: { levanta: '„se levanta" = steht auf – von „levantarse"' }, fact: ['Se levanta a las seis y media.', 'Sie steht um halb sieben auf.'], qz: ['¿Quién se levanta a las seis y media?', 'Wer steht um halb sieben auf?'], back: ['¿Y ‹usted|tú›?', 'Und ‹Sie|du›?'], me: 'wake' }
  ],
  andres: [
    { id: 'musica', lvl: 'A1', ask: ['¿Qué música te gusta?', 'Welche Musik magst du?'], ans: ['Me gusta todo: el flamenco, el jazz, el pop… Pero sobre todo, la música en la calle.', 'Ich mag alles: Flamenco, Jazz, Pop … Aber vor allem die Musik auf der Straße.'], fact: ['Le gusta el flamenco, el jazz y el pop.', 'Er mag Flamenco, Jazz und Pop.'], qz: ['¿A quién le gusta sobre todo la música en la calle?', 'Wer mag vor allem Musik auf der Straße?'], back: ['¿Y a ti?', 'Und du?'], me: 'music' },
    { id: 'guitarra', lvl: 'A2', ask: ['¿Desde cuándo tocas la guitarra?', 'Seit wann spielst du Gitarre?'], ans: ['Desde los doce años. Mi abuelo me regaló su guitarra vieja. ¡Todavía la tengo!', 'Seit ich zwölf bin. Mein Großvater hat mir seine alte Gitarre geschenkt. Ich habe sie immer noch!'], g: { regaló: 'er schenkte – Indefinido von „regalar"' }, fact: ['Toca la guitarra de su abuelo desde los doce años.', 'Er spielt seit seinem zwölften Lebensjahr die Gitarre seines Großvaters.'], qz: ['¿Quién toca la guitarra de su abuelo?', 'Wer spielt die Gitarre seines Großvaters?'], back: ['¿Tú tocas algún instrumento?', 'Spielst du ein Instrument?'], me: 'instr' },
    { id: 'sueno', lvl: 'B2', ask: ['¿Cuál es tu sueño?', 'Was ist dein Traum?'], ans: ['Grabar un disco con mis canciones. Ojalá algún día alguien lo escuche en la radio y piense: «¡Esto lo tocaba un chico en una plaza!»', 'Ein Album mit meinen Liedern aufnehmen. Hoffentlich hört es eines Tages jemand im Radio und denkt: „Das hat ein Junge auf einem Platz gespielt!"'], g: { grabar: 'aufnehmen (Musik)', disco: 'die Platte, das Album', ojalá: 'hoffentlich – danach Subjuntivo', escuche: 'Subjuntivo von „escuchar"', piense: 'Subjuntivo von „pensar"' }, fact: ['Sueña con grabar un disco.', 'Er träumt davon, ein Album aufzunehmen.'], qz: ['¿Quién sueña con grabar un disco?', 'Wer träumt davon, ein Album aufzunehmen?'], back: ['¿Y el tuyo?', 'Und deiner?'], me: 'dream' }
  ],
  sergio: [
    { id: 'deporte', lvl: 'A1', ask: ['¿Corres todos los días?', 'Läufst du jeden Tag?'], ans: ['¡Dos veces al día! Por la mañana y por la tarde. Correr es mi vida.', 'Zweimal am Tag! Morgens und abends. Laufen ist mein Leben.'], fact: ['Corre dos veces al día.', 'Er läuft zweimal am Tag.'], qz: ['¿Quién corre dos veces al día?', 'Wer läuft zweimal am Tag?'], back: ['¿Y tú? ¿Haces deporte?', 'Und du? Machst du Sport?'], me: 'sport' },
    { id: 'finde', lvl: 'B1', ask: ['¿Qué hiciste el fin de semana?', 'Was hast du am Wochenende gemacht?'], ans: ['Fui a la sierra con unos amigos. Subimos una montaña y comimos en un pueblo. ¡Estuvo genial!', 'Ich war mit Freunden in den Bergen. Wir sind auf einen Berg gestiegen und haben in einem Dorf gegessen. Es war genial!'], g: { hiciste: 'du machtest – Indefinido von „hacer"', fui: 'ich ging / ich war – Indefinido von „ir"', subimos: 'wir stiegen hinauf', estuvo: 'es war – Indefinido von „estar"' }, fact: ['El fin de semana subió una montaña con unos amigos.', 'Am Wochenende ist er mit Freunden auf einen Berg gestiegen.'], qz: ['¿Quién subió una montaña el fin de semana?', 'Wer ist am Wochenende auf einen Berg gestiegen?'], back: ['¿Y tú? ¿Qué hiciste?', 'Und du? Was hast du gemacht?'], me: 'weekend' },
    { id: 'carrera', lvl: 'B1', ask: ['¿Te estás preparando para algo?', 'Bereitest du dich auf etwas vor?'], ans: ['Sí, para la carrera popular del barrio: diez kilómetros. Quiero bajar de cuarenta y cinco minutos. Si quieres, puedes correr conmigo alguna tarde.', 'Ja, auf den Volkslauf im Viertel: zehn Kilometer. Ich will unter fünfundvierzig Minuten bleiben. Wenn du willst, kannst du an einem Abend mit mir laufen.'], g: { carrera: 'das Rennen – „carrera popular" = Volkslauf', bajar: '„bajar de" = unter … bleiben' }, fact: ['Se prepara para una carrera de diez kilómetros.', 'Er bereitet sich auf einen Zehn-Kilometer-Lauf vor.'], qz: ['¿Quién se prepara para una carrera?', 'Wer bereitet sich auf einen Lauf vor?'], opts: [['¡Vale! Un día corro contigo.', 'Okay! Eines Tages laufe ich mit dir.', '¡Genial! Pregúntame cuando me veas correr.', 'Genial! Frag mich, wenn du mich laufen siehst.'], ['Uf, no sé si puedo…', 'Puh, ich weiß nicht, ob ich das schaffe …', '¡Claro que puedes! Empezamos despacio.', 'Klar schaffst du das! Wir fangen langsam an.']] }
  ],
  mia: [
    { id: 'estudios', lvl: 'A1', ask: ['¿Qué estudias?', 'Was studierst du?'], ans: ['Estudio Arquitectura. Aquí hay edificios preciosos, pero… ¡yo solo veo calles que no conozco!', 'Ich studiere Architektur. Hier gibt es wunderschöne Gebäude, aber … ich sehe nur Straßen, die ich nicht kenne!'], g: { edificios: 'die Gebäude' }, fact: ['Estudia Arquitectura.', 'Sie studiert Architektur.'], qz: ['¿Quién estudia Arquitectura?', 'Wer studiert Architektur?'], back: ['¿Y tú? ¿De dónde eres?', 'Und du? Woher kommst du?'], me: 'from', react: { de: ['¡No me digas! ¡Somos paisanos! Pero hablamos en español, ¿eh? Hay que practicar.', 'Was du nicht sagst! Wir sind Landsleute! Aber wir sprechen Spanisch, ja? Wir müssen üben.'] } },
    { id: 'porque', lvl: 'A2', ask: ['¿Por qué estudias en España?', 'Warum studierst du in Spanien?'], ans: ['Porque quería vivir en otro país y aprender otra lengua. ¡Y por el sol, claro!', 'Weil ich in einem anderen Land leben und eine andere Sprache lernen wollte. Und wegen der Sonne natürlich!'], g: { quería: 'ich wollte – Imperfecto von „querer"', lengua: 'die Sprache; die Zunge' }, fact: ['Quería vivir en otro país y aprender otra lengua.', 'Sie wollte in einem anderen Land leben und eine andere Sprache lernen.'], qz: ['¿Quién quería vivir en otro país?', 'Wer wollte in einem anderen Land leben?'], back: ['¿Y tú? ¿Por qué aprendes español?', 'Und du? Warum lernst du Spanisch?'], me: 'why' },
    { id: 'dificil', lvl: 'B1', ask: ['¿Qué es lo más difícil del español para ti?', 'Was ist für dich das Schwierigste am Spanischen?'], ans: ['Para mí, el subjuntivo. ¡Y los españoles hablan tan rápido! A veces solo entiendo la mitad.', 'Für mich der Subjuntivo. Und die Spanier sprechen so schnell! Manchmal verstehe ich nur die Hälfte.'], g: { subjuntivo: 'der Subjuntivo (Möglichkeitsform)', mitad: 'die Hälfte' }, fact: ['Para ella, lo más difícil es el subjuntivo.', 'Für sie ist der Subjuntivo am schwierigsten.'], qz: ['¿Para quién es difícil el subjuntivo?', 'Für wen ist der Subjuntivo schwierig?'], back: ['¿Y para ti?', 'Und für dich?'], me: 'hard' }
  ]
};
// Ältere Bekannte: was die Libreta über sie weiß
const VEC_OLD = {
  marta: [['Trabaja de camarera en el Café El Rincón.', 'Sie arbeitet als Kellnerin im Café El Rincón.']],
  ernesto: [['Lee el periódico todas las mañanas.', 'Er liest jeden Morgen die Zeitung.'], ['Le encanta la lluvia.', 'Er liebt den Regen.']],
  rosa: [['Es la abuela de Leo.', 'Sie ist Leos Großmutter.'], ['Da de comer a las palomas.', 'Sie füttert die Tauben.']],
  leo: [['Aprende alemán en el colegio.', 'Er lernt in der Schule Deutsch.']],
  remedios: [['Es la dueña de tu piso.', 'Sie ist deine Vermieterin.'], ['Tiene una perra: Chispa.', 'Sie hat eine Hündin: Chispa.']],
  ines: [['Es voluntaria en Patitas.', 'Sie ist Ehrenamtliche bei Patitas.']],
  rafa: [['Vende muebles en Muebles Sol.', 'Er verkauft Möbel bei Muebles Sol.']],
  pilar: [['Es cajera en el supermercado.', 'Sie ist Kassiererin im Supermarkt.']],
  javier: [['Trabaja en el supermercado.', 'Er arbeitet im Supermarkt.']],
  paco: [['Trabaja en la charcutería del supermercado.', 'Er arbeitet an der Wursttheke im Supermarkt.']],
  carmen: [['Es la bibliotecaria.', 'Sie ist die Bibliothekarin.']],
  lucia: [['Estudia en la biblioteca.', 'Sie lernt in der Bibliothek.']],
  nacho: [['Vende las entradas del Cine Avenida.', 'Er verkauft die Kinokarten im Cine Avenida.']],
  sole: [['Trabaja en el bar del cine.', 'Sie arbeitet an der Bar im Kino.']],
  alvaro: [['Le encanta el cine.', 'Er liebt das Kino.']]
};

// ---------- Begrüßung mit Erinnerung ----------
// Jede Figur fragt nach etwas, das du erlebt hast. key: wird gemerkt, damit sie nicht immer dasselbe fragt.
const vecWeek = () => Math.floor(dayNum() / 7);
const VEC_RECALL = [
  { id: 'leo', only: 'julia', ok: () => S.job && S.job.total > 0, key: () => 'leo:' + vecWeek(), q: () => ['Leo dice que ‹es usted|eres› [un|una] profe genial. ¡Gracias por ayudarle!', 'Leo sagt, ‹Sie sind|du bist› ein[|e] geniale[r|] Lehrer[|in]. Danke, dass ‹Sie ihm helfen|du ihm hilfst›!'],
    a: [['¡Leo es muy listo!', 'Leo ist sehr klug!'], ['De nada. Es un placer.', 'Gern geschehen. Es ist mir ein Vergnügen.']], r: [['Listo y muy charlatán. ¡Como su abuela Rosa!', 'Klug und sehr gesprächig. Wie seine Oma Rosa!'], ['‹Es usted|Eres› muy amable.', '‹Sie sind|Du bist› sehr freundlich.']] },
  { id: 'film', ok: () => S.cine && S.cine.last && FILMS.some(f => f.id === S.cine.last), key: () => 'film:' + S.cine.last, q: () => { const f = FILMS.find(x => x.id === S.cine.last); return ['‹Le|Te› vi salir del Cine Avenida. ¿‹Le|Te› gustó «' + f.title + '»?', 'Ich habe ‹Sie|dich› aus dem Cine Avenida kommen sehen. Hat ‹Ihnen|dir› „' + f.titleDe + '" gefallen?']; },
    a: [['¡Sí, me gustó mucho!', 'Ja, er hat mir sehr gefallen!'], ['No mucho, la verdad.', 'Nicht so sehr, ehrlich gesagt.']], r: [['¡Entonces la veo yo también!', 'Dann schaue ich ihn mir auch an!'], ['Vaya. Bueno, para gustos, los colores.', 'Na ja. Geschmäcker sind verschieden.']] },
  { id: 'pet', ok: () => !!S.pet, key: () => 'pet:' + vecWeek(), q: () => ['¿Qué tal está ' + S.pet.name + '?', 'Wie geht es ' + S.pet.name + '?'],
    a: () => [['¡Muy bien, gracias!', 'Sehr gut, danke!'], ['Bien, pero hoy está un poco ' + (S.pet.g === 'f' ? 'traviesa' : 'travieso') + '.', 'Gut, aber heute ist ' + (S.pet.g === 'f' ? 'sie' : 'er') + ' ein bisschen frech.']], r: [['¡Me alegro mucho!', 'Das freut mich sehr!'], ['¡Ja, ja! Como todos los animales.', 'Haha! Wie alle Tiere.']] },
  { id: 'sofa', ok: () => S.home && S.home.keys && !S.home.furn.some(f => f.id === 'sofa'), key: () => 'sofa', q: () => ['¿Ya ‹tiene|tienes› sofá en el piso nuevo?', '‹Haben Sie|Hast du› schon ein Sofa in der neuen Wohnung?'],
    a: [['Todavía no.', 'Noch nicht.'], ['Estoy ahorrando para uno.', 'Ich spare für eins.']], r: [['En Muebles Sol hay sofás muy bonitos. ¡‹Pregunte|Pregunta› por Rafa!', 'Bei Muebles Sol gibt es sehr schöne Sofas. ‹Fragen Sie|Frag› nach Rafa!'], ['¡Muy bien! Poco a poco.', 'Sehr gut! Schritt für Schritt.']] },
  { id: 'piso', ok: () => S.home && S.home.keys && S.home.furn.some(f => f.id === 'sofa'), key: () => 'piso', q: () => ['¿Qué tal el piso nuevo?', 'Wie ist die neue Wohnung?'],
    a: [['¡Me encanta!', 'Ich liebe sie!'], ['Bien, pero todavía faltan cosas.', 'Gut, aber es fehlen noch Dinge.']], r: [['¡Qué bien! La Calle de las Flores es muy tranquila.', 'Wie schön! Die Calle de las Flores ist sehr ruhig.'], ['Normal. Al principio siempre faltan cosas.', 'Normal. Am Anfang fehlt immer etwas.']] },
  { id: 'libro', ok: () => S.lib && Object.values(S.lib.read || {}).some(r => r && r.ok), key: () => 'libro:' + vecWeek(), q: () => ['‹Le|Te› he visto en la biblioteca. ¿Qué ‹está|estás› leyendo?', 'Ich habe ‹Sie|dich› in der Bibliothek gesehen. Was ‹lesen Sie|liest du› gerade?'],
    a: [['Un libro en español fácil.', 'Ein Buch in einfachem Spanisch.'], ['Textos cortos, para practicar.', 'Kurze Texte, zum Üben.']], r: [['¡Muy bien! Leer es la mejor manera de aprender.', 'Sehr gut! Lesen ist die beste Art zu lernen.'], ['Poco a poco. Así se aprende.', 'Schritt für Schritt. So lernt man.']] },
  { id: 'chispa', ok: () => S.home && S.home.walk && S.home.walk.total > 0, key: () => 'chispa', q: () => ['‹Le|Te› vi con Chispa, la perra de Remedios. ¡Qué simpática!', 'Ich habe ‹Sie|dich› mit Chispa gesehen, der Hündin von Remedios. Wie süß!'],
    a: [['Sí, a veces la saco a pasear.', 'Ja, manchmal gehe ich mit ihr Gassi.'], ['¡Sí! Es muy buena.', 'Ja! Sie ist sehr lieb.']], r: [['Remedios está muy contenta ‹con usted|contigo›.', 'Remedios ist sehr zufrieden mit ‹Ihnen|dir›.'], ['Buena y muy rápida. ¡Ja, ja!', 'Lieb und sehr schnell. Haha!']] },
  { id: 'job', ok: () => !!(S.vec.me.job), key: () => 'job:' + vecWeek(), q: () => ({ est: ['¿Qué tal los estudios?', 'Wie läuft das Studium?'], ofi: ['¿Qué tal en la oficina?', 'Wie ist es im Büro?'], pro: ['¿Qué tal ‹sus|tus› alumnos?', 'Wie geht es ‹Ihren|deinen› Schülern?'], inf: ['¿Qué tal el trabajo?', 'Wie läuft die Arbeit?'], san: ['¿Mucho trabajo en el hospital?', 'Viel Arbeit im Krankenhaus?'], no: ['¿Ya ‹ha|has› encontrado trabajo?', '‹Haben Sie|Hast du› schon Arbeit gefunden?'] }[S.vec.me.job]),
    a: () => S.vec.me.job === 'no' ? [['Todavía no.', 'Noch nicht.'], ['Estoy buscando.', 'Ich suche.']] : [['Muy bien, gracias.', 'Sehr gut, danke.'], ['Uf, estoy muy cansad[o|a].', 'Puh, ich bin sehr müde.']],
    r: () => S.vec.me.job === 'no' ? [['¡Ánimo! Seguro que pronto ‹encuentra|encuentras› algo.', 'Kopf hoch! Bestimmt ‹finden Sie|findest du› bald etwas.'], ['Si me entero de algo, ‹se|te› lo digo.', 'Wenn ich etwas höre, sage ich es ‹Ihnen|dir›.']] : [['¡Me alegro!', 'Das freut mich!'], ['¡Ánimo! El fin de semana está cerca.', 'Kopf hoch! Das Wochenende ist nah.']] }
];
// Smalltalk über das Wetter oder den Tag
const VEC_DAYR = {
  manuel: ['Muy bien. Hoy hay muchas cartas, pero ninguna mala noticia.', 'Sehr gut. Heute gibt es viele Briefe, aber keine schlechte Nachricht.'],
  amparo: ['Muy bien. Hoy ya he vendido todos los periódicos. ¡Hay muchas noticias!', 'Sehr gut. Heute habe ich schon alle Zeitungen verkauft. Es gibt viele Neuigkeiten!'],
  julia: ['Cansada, como siempre. ¡Pero contenta!', 'Müde, wie immer. Aber zufrieden!'],
  andres: ['¡Genial! Hoy la gente es muy generosa.', 'Super! Heute sind die Leute sehr großzügig.'],
  sergio: ['¡Ya llevo diez kilómetros! ¡Y ahora, cinco más!', 'Ich habe schon zehn Kilometer! Und jetzt noch fünf!'],
  mia: ['Bien… Hoy solo me he perdido una vez. ¡Es un récord!', 'Gut … Heute habe ich mich nur einmal verlaufen. Das ist ein Rekord!']
};
const VEC_HUB = {
  manuel: ['¿Algo más? Tengo que seguir con el reparto.', 'Noch etwas? Ich muss mit dem Austragen weitermachen.'],
  amparo: ['Bueno, ¿y qué más ‹me cuenta|me cuentas›?', 'Na, und was ‹erzählen Sie|erzählst du› sonst?'],
  julia: ['¿Sí? ‹Dígame|Dime›.', 'Ja? ‹Sagen Sie|Sag› mal.'],
  andres: ['¿Te toco otra canción?', 'Soll ich dir noch ein Lied spielen?'],
  sergio: ['¡Rápido, que me enfrío!', 'Schnell, sonst kühle ich aus!'],
  mia: ['¿Qué me cuentas?', 'Was gibt\'s Neues?']
};
const VEC_BYE = {
  manuel: ['¡Hasta mañana! Mañana, más cartas.', 'Bis morgen! Morgen gibt es mehr Briefe.'],
  amparo: ['¡Adiós! Ya ‹sabe|sabes› dónde estoy.', 'Tschüss! ‹Sie wissen|Du weißt› ja, wo ich bin.'],
  julia: ['¡Hasta luego, {name}!', 'Bis später, {name}!'],
  andres: ['¡Hasta luego! ¡Que siga la música!', 'Bis später! Die Musik geht weiter!'],
  sergio: ['¡Me voy! ¡Hasta luego!', 'Ich bin weg! Bis später!'],
  mia: ['¡Chao, {name}! ¡Hasta pronto!', 'Tschau, {name}! Bis bald!']
};
const VEC_TU1 = {
  manuel: ['¡Estupendo! Entonces, para ti soy Manuel, no «el señor cartero». ¡Ja, ja!', 'Prima! Dann bin ich für dich Manuel und nicht „der Herr Briefträger". Haha!'],
  amparo: ['¡Pues claro! Llámame Amparo. Ya eres de la familia del barrio.', 'Na klar! Nenn mich Amparo. Du gehörst jetzt zur Familie des Viertels.'],
  julia: ['¡Por fin! Con tanto «usted» me sentía muy mayor. ¡Ja, ja!', 'Endlich! Bei so viel „Sie" habe ich mich ganz alt gefühlt. Haha!']
};

// ---------- Gefallen ----------
const VEC_PARCELS = [ // [Empfänger, Name auf dem Etikett, Adresse]
  ['rafa', 'Rafael Gómez – Muebles Sol', 'Calle Mayor, 14'], ['carmen', 'Carmen Ruiz – Biblioteca Municipal', 'Calle Mayor, 9'],
  ['marta', 'Marta López – Café El Rincón', 'Calle Mayor, 3'], ['remedios', 'Remedios García', 'Calle de las Flores, 9'],
  ['ines', 'Asociación Patitas (Inés)', 'Parque de los Niños'], ['nacho', 'Ignacio «Nacho» Pérez – Cine Avenida', 'Calle Mayor, 11']
];
const VEC_FAVORS = {
  manuel: { kind: 'paquete', offer: ['¡Pues sí! Llevo un paquete que pesa mucho y voy con prisa. ¿‹Me lo lleva usted|Me lo llevas tú›? La dirección está en la etiqueta.', 'Oh ja! Ich habe ein schweres Paket dabei und bin in Eile. ‹Bringen Sie|Bringst du› es für mich hin? Die Adresse steht auf dem Etikett.'], yes: ['¡Claro! ‹Démelo|Dámelo›.', 'Klar! ‹Geben Sie|Gib› es mir.'], ok: ['¡Mil gracias! ‹Lea|Lee› bien la dirección, ¿eh?', 'Tausend Dank! ‹Lesen Sie|Lies› die Adresse genau, ja?'] },
  amparo: { kind: 'periodico', to: 'ernesto', offer: ['¡Ay, sí! Ernesto no ha venido hoy a por su periódico. ¿Se lo ‹lleva|llevas›? Normalmente está en el Café El Rincón y por la noche, en un banco de la plaza.', 'Ach ja! Ernesto hat heute seine Zeitung nicht abgeholt. ‹Bringen Sie|Bringst du› sie ihm? Normalerweise ist er im Café El Rincón und abends auf einer Bank auf dem Platz.'], yes: ['¡Claro que sí!', 'Aber klar!'], ok: ['¡Qué amable! Aquí ‹tiene|tienes› el periódico de Ernesto.', 'Wie nett! Hier ist Ernestos Zeitung.'] },
  julia: { kind: 'compra', need: [['leche', 1], ['galletas', 1]], offer: ['¡Ay, qué amable! Necesito un litro de leche y un paquete de galletas para la merienda de Leo. ¿Me los ‹podría|podrías› comprar en el súper? Luego ‹se|te› lo pago.', 'Ach, wie nett! Ich brauche einen Liter Milch und eine Packung Kekse für Leos Nachmittagssnack. ‹Könnten Sie|Könntest du› sie mir im Supermarkt kaufen? Ich zahle es ‹Ihnen|dir› dann zurück.'], yes: ['¡Claro! Ahora vuelvo.', 'Klar! Ich bin gleich zurück.'], ok: ['¡Muchas gracias! Aquí ‹le|te› espero.', 'Vielen Dank! Ich warte hier auf ‹Sie|dich›.'], give: ['Aquí ‹tiene|tienes› la leche y las galletas.', 'Hier sind die Milch und die Kekse.'] },
  andres: { kind: 'agua', need: [['agua', 1]], offer: ['¡Uf, sí! Tengo mucha sed de tanto cantar. ¿Me traes una botella de agua? En el quiosco de Amparo o en el súper. Te la pago, claro.', 'Puh, ja! Ich habe vom vielen Singen großen Durst. Bringst du mir eine Flasche Wasser? Am Kiosk von Amparo oder im Supermarkt. Ich bezahle sie dir natürlich.'], yes: ['¡Ahora mismo!', 'Sofort!'], ok: ['¡Eres un sol!', 'Du bist ein Schatz!'], give: ['Aquí tienes tu agua.', 'Hier ist dein Wasser.'] }
};
const VEC_FAVOR_TASK = {
  paquete: () => ['Lleva el paquete.', 'Bring das Paket zur Adresse auf dem Etikett (antippen).'],
  periodico: () => ['Lleva el periódico a Ernesto.', 'Bring Ernesto die Zeitung (Café El Rincón, abends auf der Plaza).'],
  compra: F => (Vec.missing(F).length ? ['Compra leche y galletas para Julia.', 'Kauf im Supermarkt Milch und Kekse für Julia.'] : ['Lleva la compra a Julia.', 'Bring Julia den Einkauf (Kinderpark).']),
  agua: F => (Vec.missing(F).length ? ['Compra agua para Andrés.', 'Kauf Wasser für Andrés (Kiosk oder Supermarkt).'] : ['Lleva el agua a Andrés.', 'Bring Andrés das Wasser (Plaza).'])
};

// ---------- Wegbeschreibung für Mia ----------
// Mia steht auf der Plaza (25,16) und schaut nach Westen zur Calle del Sol. Rechts ist für sie Norden.
const VEC_L1 = { ok: ['Sigue recto hasta la Calle del Sol.', 'Geh geradeaus bis zur Calle del Sol.', 'sigo recto hasta la Calle del Sol'], no: [['Gira a la izquierda y cruza la plaza.', 'Bieg links ab und überquer den Platz.'], ['Vuelve hacia la fuente.', 'Geh zurück zum Brunnen.']] };
const VEC_L2 = { ok: ['Allí, gira a la derecha.', 'Dort biegst du rechts ab.', 'giro a la derecha'], no: [['Allí, gira a la izquierda.', 'Dort biegst du links ab.'], ['Cruza la calle y entra en el parque.', 'Überquer die Straße und geh in den Park.']] };
const VEC_L3 = { ok: ['Sigue recto y cruza la Calle Mayor.', 'Geh geradeaus und überquer die Calle Mayor.', 'sigo recto y cruzo la Calle Mayor'], no: [['Sigue recto hasta la Calle de las Flores.', 'Geh geradeaus bis zur Calle de las Flores.'], ['Entra en el supermercado.', 'Geh in den Supermarkt.']] };
const VEC_DIRS = {
  biblioteca: { es: 'la biblioteca', de: 'zur Bibliothek', bld: 'library', path: [[23, 16], [23, 8], [29, 8], [29, 7]], legs: [VEC_L1, VEC_L2, VEC_L3, { ok: ['La biblioteca está a la derecha, en la esquina.', 'Die Bibliothek ist rechts, an der Ecke.', 'la biblioteca está a la derecha'], no: [['La biblioteca está a la izquierda, en la esquina.', 'Die Bibliothek ist links, an der Ecke.'], ['La biblioteca está enfrente del parque.', 'Die Bibliothek ist gegenüber vom Park.']] }] },
  cafe: { es: 'el Café El Rincón', de: 'zum Café El Rincón', bld: 'cafe', path: [[23, 16], [23, 9], [17, 9], [17, 7]], legs: [VEC_L1, VEC_L2, VEC_L3, { ok: ['El café está a la izquierda, en la esquina.', 'Das Café ist links, an der Ecke.', 'el café está a la izquierda'], no: [['El café está a la derecha, en la esquina.', 'Das Café ist rechts, an der Ecke.'], ['El café está al lado del supermercado.', 'Das Café ist neben dem Supermarkt.']] }] },
  cine: { es: 'el Cine Avenida', de: 'zum Cine Avenida', bld: 'cinema', path: [[25, 11], [39, 11], [39, 8], [39, 7]], legs: [
    { ok: ['Gira a la derecha y sigue recto hasta la Calle Mayor.', 'Bieg rechts ab und geh geradeaus bis zur Calle Mayor.', 'giro a la derecha y sigo recto hasta la Calle Mayor'], no: [['Gira a la izquierda y sigue recto hasta la Calle de las Flores.', 'Bieg links ab und geh geradeaus bis zur Calle de las Flores.'], ['Sigue recto y entra en el parque.', 'Geh geradeaus und dann in den Park.']] },
    { ok: ['En la Calle Mayor, gira a la derecha.', 'In der Calle Mayor biegst du rechts ab.', 'en la Calle Mayor giro a la derecha'], no: [['En la Calle Mayor, gira a la izquierda.', 'In der Calle Mayor biegst du links ab.'], ['Cruza la calle y entra en la biblioteca.', 'Überquer die Straße und geh in die Bibliothek.']] },
    { ok: ['Sigue recto. El cine está a la izquierda, enfrente de la plaza.', 'Geh geradeaus. Das Kino ist links, gegenüber vom Platz.', 'sigo recto y el cine está a la izquierda'], no: [['El cine está a la derecha, al lado de la fuente.', 'Das Kino ist rechts, neben dem Brunnen.'], ['El cine está detrás del supermercado.', 'Das Kino ist hinter dem Supermarkt.']] }] },
  super: { es: 'el supermercado', de: 'zum Supermarkt', bld: 'super', path: [[23, 16], [23, 32], [28, 32], [28, 31], [28, 30]], legs: [VEC_L1,
    { ok: ['Allí, gira a la izquierda y sigue recto hasta la Calle de las Flores.', 'Dort biegst du links ab und gehst geradeaus bis zur Calle de las Flores.', 'giro a la izquierda y sigo recto hasta la Calle de las Flores'], no: [['Allí, gira a la derecha y sigue recto hasta la Calle Mayor.', 'Dort biegst du rechts ab und gehst geradeaus bis zur Calle Mayor.'], ['Cruza la calle y entra en el parque.', 'Überquer die Straße und geh in den Park.']] },
    { ok: ['En la Calle de las Flores, gira a la izquierda. El supermercado está a la izquierda, al lado de la fruta.', 'In der Calle de las Flores biegst du links ab. Der Supermarkt ist links, neben dem Obst.', 'en la Calle de las Flores giro a la izquierda y el supermercado está a la izquierda'], no: [['En la Calle de las Flores, gira a la derecha. El supermercado está enfrente del cine.', 'In der Calle de las Flores biegst du rechts ab. Der Supermarkt ist gegenüber vom Kino.'], ['El supermercado está al lado de la biblioteca.', 'Der Supermarkt ist neben der Bibliothek.']] }] },
  patitas: { es: 'el puesto de Patitas', de: 'zum Stand von Patitas', prop: 'patitas', path: [[19, 16], [19, 15]], legs: [
    { ok: ['Sigue recto, cruza la Calle del Sol y entra en el parque.', 'Geh geradeaus, überquer die Calle del Sol und geh in den Park.', 'sigo recto, cruzo la Calle del Sol y entro en el parque'], no: [['Gira a la derecha y cruza la Calle Mayor.', 'Bieg rechts ab und überquer die Calle Mayor.'], ['Gira a la izquierda y sigue hasta la Calle de las Flores.', 'Bieg links ab und geh bis zur Calle de las Flores.']] },
    { ok: ['El puesto de Patitas está allí mismo, a la derecha.', 'Der Stand von Patitas ist gleich dort, rechts.', 'el puesto está a la derecha'], no: [['Está al final del parque, a la izquierda.', 'Er ist am Ende des Parks, links.'], ['Está dentro de la biblioteca.', 'Er ist in der Bibliothek.']] }] }
};
const VEC_DIR_ORDER = ['biblioteca', 'cafe', 'super', 'cine', 'patitas'];

// ---------- Kiosk und Zeitung ----------
const KIOSK = [
  { id: 'periodico', t: ['El periódico, por favor.', 'Die Zeitung, bitte.'], c: 150, es: 'El periódico', de: 'Die Zeitung' },
  { id: 'agua', t: ['Una botella de agua, por favor.', 'Eine Flasche Wasser, bitte.'], c: 100, es: 'La botella de agua', de: 'Die Flasche Wasser' },
  { id: 'caramelos', t: ['Unos caramelos de fresa.', 'Ein paar Erdbeerbonbons.'], c: 120, es: 'Los caramelos', de: 'Die Bonbons', pl: true }
];
const VEC_NEWS = [
  ['MÚSICA. Esta noche, Andrés toca en la Plaza de la Fuente, desde las seis. ¡No te lo pierdas!', 'MUSIK. Heute Abend spielt Andrés auf der Plaza de la Fuente, ab sechs Uhr. Nicht verpassen!'],
  ['DEPORTE. El domingo es la carrera popular del barrio: diez kilómetros. Sergio, el vecino más rápido, ya se está preparando.', 'SPORT. Am Sonntag ist der Volkslauf im Viertel: zehn Kilometer. Sergio, der schnellste Nachbar, bereitet sich schon vor.'],
  ['ANIMALES. La asociación Patitas busca casa para dos gatos y un perro. Más información en el Parque de los Niños.', 'TIERE. Der Verein Patitas sucht ein Zuhause für zwei Katzen und einen Hund. Mehr Infos im Kinderpark.'],
  ['VECINOS. Rosa da de comer a las palomas de la plaza todos los días. Las palomas, muy contentas.', 'NACHBARN. Rosa füttert jeden Tag die Tauben auf der Plaza. Die Tauben sind sehr zufrieden.'],
  ['UNIVERSIDAD. Muchos estudiantes de Erasmus viven en el barrio. Si ves a alguien perdido, ¡ayúdale!', 'UNIVERSITÄT. Viele Erasmus-Studierende wohnen im Viertel. Wenn du jemanden siehst, der sich verlaufen hat, hilf ihm!'],
  ['COMERCIO. Muebles Sol tiene sofás nuevos. Rafa dice que la entrega a domicilio es gratis.', 'HANDEL. Muebles Sol hat neue Sofas. Rafa sagt, dass die Lieferung nach Hause kostenlos ist.'],
  ['CAFÉ. El Café El Rincón tiene una nueva tarta de chocolate. Según Ernesto, está buenísima.', 'CAFÉ. Das Café El Rincón hat einen neuen Schokoladenkuchen. Laut Ernesto ist er superlecker.'],
  ['CORREOS. Manuel, el cartero, lleva veinticinco años repartiendo cartas en el barrio. ¡Felicidades, Manuel!', 'POST. Manuel, der Briefträger, trägt seit fünfundzwanzig Jahren Briefe im Viertel aus. Glückwunsch, Manuel!'],
  ['BIBLIOTECA. La biblioteca tiene libros nuevos en español fácil. Carmen los recomienda para empezar a leer.', 'BIBLIOTHEK. Die Bibliothek hat neue Bücher in einfachem Spanisch. Carmen empfiehlt sie für den Einstieg ins Lesen.'],
  ['CINE. El Cine Avenida pone películas cortas en español. Nacho dice que son perfectas para aprender.', 'KINO. Das Cine Avenida zeigt kurze Filme auf Spanisch. Nacho sagt, sie sind perfekt zum Lernen.'],
  ['FRUTA. Las naranjas de la Calle de las Flores están muy dulces esta semana.', 'OBST. Die Orangen in der Calle de las Flores sind diese Woche sehr süß.'],
  ['QUIOSCO. El quiosco de la plaza abre todos los días de siete a dos y de cinco a diez.', 'KIOSK. Der Kiosk auf der Plaza hat jeden Tag von sieben bis zwei und von fünf bis zehn geöffnet.']
];
const DIAS_ES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MESES_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

// ---------- Postkarten (eine pro Tag, sobald du Manuel kennst und eine Wohnung hast) ----------
const POSTCARDS = [
  { id: 'mia1', m: 'catedral', from: 'mia', lvl: 'A2', p: [['Querid[o|a] {name}:', 'Liebe[r|] {name},'], ['¡Hola desde Santiago de Compostela!', 'Hallo aus Santiago de Compostela!'], ['Estoy aquí con dos amigas de la universidad.', 'Ich bin mit zwei Freundinnen von der Uni hier.'], ['La catedral es enorme y muy bonita.', 'Die Kathedrale ist riesig und sehr schön.'], ['Llueve mucho, pero no importa: ¡la comida es buenísima!', 'Es regnet viel, aber das macht nichts: Das Essen ist superlecker!'], ['Un abrazo, Mia', 'Eine Umarmung, Mia']] },
  { id: 'leo1', m: 'playa', from: 'leo', lvl: 'A1', p: [['Hola, {name}:', 'Hallo {name},'], ['Estoy en la playa con mi abuela Rosa.', 'Ich bin mit meiner Oma Rosa am Strand.'], ['El agua está fría.', 'Das Wasser ist kalt.'], ['Hago castillos de arena.', 'Ich baue Sandburgen.'], ['¡Mañana vuelvo al cole!', 'Morgen gehe ich wieder in die Schule!'], ['Leo', 'Leo']] },
  { id: 'sergio1', m: 'montana', from: 'sergio', lvl: 'A2', p: [['Hola, {name}:', 'Hallo {name},'], ['Te escribo desde la sierra.', 'Ich schreibe dir aus den Bergen.'], ['Ayer subimos a una montaña de dos mil metros. ¡Qué cansancio!', 'Gestern sind wir auf einen Zweitausender gestiegen. Was für eine Anstrengung!'], ['Pero las vistas son increíbles.', 'Aber die Aussicht ist unglaublich.'], ['El lunes vuelvo a correr por el barrio.', 'Am Montag laufe ich wieder durchs Viertel.'], ['Sergio', 'Sergio']] },
  { id: 'andres1', m: 'playa', from: 'andres', lvl: 'A2', p: [['¡Hola, {name}!', 'Hallo {name}!'], ['Estoy en Valencia.', 'Ich bin in Valencia.'], ['Esta noche toco en un bar al lado de la playa. ¡Estoy un poco nervioso!', 'Heute Abend spiele ich in einer Bar am Strand. Ich bin ein bisschen nervös!'], ['Por la mañana me baño en el mar. El agua está fresquita.', 'Morgens bade ich im Meer. Das Wasser ist schön frisch.'], ['Abrazos, Andrés', 'Umarmungen, Andrés']] },
  { id: 'julia1', m: 'pueblo', from: 'julia', lvl: 'B1', p: [['Hola, {name}:', 'Hallo {name},'], ['Estamos en el pueblo de mis padres, en la sierra de Cádiz.', 'Wir sind im Dorf meiner Eltern, in den Bergen bei Cádiz.'], ['Las casas son blancas y las calles, muy estrechas.', 'Die Häuser sind weiß und die Straßen sehr eng.'], ['Leo juega todo el día con sus primos y Martina duerme muchísimo.', 'Leo spielt den ganzen Tag mit seinen Cousins und Martina schläft sehr viel.'], ['¡Por fin descanso un poco!', 'Endlich ruhe ich mich ein bisschen aus!'], ['Un beso, Julia', 'Ein Kuss, Julia']] },
  { id: 'amparo1', m: 'faro', from: 'amparo', lvl: 'B1', p: [['¡Hola, {name}!', 'Hallo {name}!'], ['Por fin, vacaciones: he cerrado el quiosco una semana y he venido a Galicia a ver el mar.', 'Endlich Urlaub: Ich habe den Kiosk für eine Woche geschlossen und bin nach Galicien gefahren, um das Meer zu sehen.'], ['Cerca del hotel hay un faro muy antiguo.', 'In der Nähe des Hotels gibt es einen sehr alten Leuchtturm.'], ['Aquí no leo ningún periódico… ¡bueno, solo uno al día!', 'Hier lese ich keine Zeitung … na gut, nur eine am Tag!'], ['Saludos, Amparo', 'Grüße, Amparo']] },
  { id: 'mia2', m: 'girasoles', from: 'mia', lvl: 'B1', p: [['¡{name}!', '{name}!'], ['Hemos hecho una ruta en bici por los campos de Córdoba.', 'Wir haben eine Radtour durch die Felder bei Córdoba gemacht.'], ['Había girasoles por todas partes.', 'Überall waren Sonnenblumen.'], ['Salimos muy temprano porque luego hace mucho calor.', 'Wir sind sehr früh losgefahren, weil es später sehr heiß wird.'], ['Mañana visitamos la Mezquita.', 'Morgen besichtigen wir die Mezquita.'], ['¡Te echo de menos en el barrio! Mia', 'Ich vermisse dich im Viertel! Mia']] },
  { id: 'carmen1', m: 'catedral', from: 'carmen', lvl: 'B2', p: [['Estimad[o|a] {name}:', 'Liebe[r|] {name},'], ['Le escribo desde Salamanca, donde estoy en un congreso de bibliotecarios.', 'Ich schreibe Ihnen aus Salamanca, wo ich auf einem Kongress für Bibliothekare bin.'], ['La biblioteca de la universidad es una de las más antiguas de Europa.', 'Die Universitätsbibliothek ist eine der ältesten Europas.'], ['Si algún día viene, no deje de visitarla.', 'Wenn Sie eines Tages herkommen, besuchen Sie sie unbedingt.'], ['Cordialmente, Carmen', 'Herzliche Grüße, Carmen']] }
];
Object.assign(MOTIF_ES, { playa: ['de la playa', 'Strand'], montana: ['de la montaña', 'Berge'], catedral: ['de una catedral', 'Kathedrale'], pueblo: ['de un pueblo', 'Dorf'], faro: ['de un faro', 'Leuchtturm'], girasoles: ['de girasoles', 'Sonnenblumen'] });
Object.assign(FURN, {
  postal: { es: 'postal', g: 'f', de: 'die Postkarte', wall: true, lift: 10, motifs: POST_MOTIFS, art: c => postcardWallArt(c || 'playa') },
  posterAndres: { es: 'póster de Andrés', g: 'm', de: 'das Konzertplakat (Geschenk von Andrés)', wall: true, lift: 4, art: () => andresPosterArt() },
  geranios: { es: 'maceta de geranios', g: 'f', de: 'der Geranientopf (Geschenk von Julia)', art: () => geraniumArt() }
});
const VEC_GIFTS = [ // [Möbel-ID, Bedingung, deutscher Name]
  ['poster', () => S.cine && S.cine.poster, 'Nachos Kinoplakat'],
  ['posterAndres', () => S.vec.gifts.andres, 'Das Plakat von Andrés'],
  ['geranios', () => S.vec.gifts.julia, 'Julias Geranien']
];
SIGNS.kiosco = () => {
  const open = Vec.kioskOpen(Vec.hour());
  return { title: 'Quiosco Amparo', lines: [['Prensa, revistas, agua y caramelos.', 'Zeitungen, Zeitschriften, Wasser und Bonbons.'], ['Horario: de 7:00 a 14:00 y de 17:00 a 22:00.', 'Öffnungszeiten: 7–14 Uhr und 17–22 Uhr.'], open ? ['Ahora: abierto.', 'Jetzt: geöffnet.'] : ['Ahora: cerrado.', 'Jetzt: geschlossen.']] };
};

// ---------- Wann und wo (für Karte und Libreta) ----------
const VEC_WHEN = {
  manuel: ['Por la mañana reparte las cartas. A mediodía descansa en un banco.', 'Morgens (7:30–13 Uhr) trägt er im Viertel die Post aus, mittags (13–15:30 Uhr) ruht er sich auf einer Bank im Süden aus.'],
  amparo: ['El quiosco abre de siete a dos y de cinco a diez.', 'Kiosk auf der Plaza: 7–14 Uhr und 17–22 Uhr.'],
  andres: ['Toca en la plaza de once a dos y desde las seis. Si llueve, no toca.', 'Er spielt auf der Plaza von 11–14 Uhr und ab 18 Uhr. Bei Regen nicht.'],
  julia: ['Viene al parque por la tarde, si no llueve.', 'Nachmittags (15–20:30 Uhr) im Kinderpark, wenn es nicht regnet.'],
  sergio: ['Corre por la mañana temprano y por la tarde.', 'Läuft frühmorgens (7–9 Uhr) und abends (18:30–21:30 Uhr) durch den Süden des Viertels.'],
  mia: ['Casi siempre está en la plaza. A mediodía come en un banco.', 'Meist steht sie ratlos auf der Plaza (8–22 Uhr), mittags (13:30–15 Uhr) isst sie auf einer Bank.'],
  rosa: ['Por la mañana va a la frutería. Por la noche está en casa.', 'Vormittags (9–11 Uhr) geht sie zum Obststand, nachts (23–8 Uhr) ist sie zu Hause.'],
  ernesto: ['Por la noche lee el periódico en un banco de la plaza.', 'Tagsüber im Café El Rincón, abends (19–23 Uhr) auf einer Bank auf der Plaza.']
};
VEC_PLAN.mia = h => (h >= 8 && h < 22 ? (h >= 13.5 && h < 15 ? { seat: [29, 18] } : { at: [25, 16], dir: 1, lost: true }) : null);

// ---------- feste Sätze ----------
const VL = {
  hi0: ['{Saludo}, {name}. ¿Cómo ‹está|estás›?', '{SaludoDe}, {name}. Wie ‹geht es Ihnen|geht es dir›?'],
  hi1: ['¡Hola, {name}! ¿Qué tal?', 'Hallo, {name}! Wie geht\'s?'],
  hi2: ['¡{name}! ¡Qué alegría ‹verle|verte›! ¿Cómo va todo?', '{name}! Wie schön, ‹Sie|dich› zu sehen! Wie läuft alles?'],
  hr0: ['{Saludo}, {name}.', '{SaludoDe}, {name}.'], hr1: ['¡Hola, {name}!', 'Hallo, {name}!'], hr2: ['¡{name}! ¡Qué alegría ‹verle|verte›!', '{name}! Wie schön, ‹Sie|dich› zu sehen!'],
  okYou: ['¡Muy bien! ¿Y ‹usted|tú›?', 'Sehr gut! Und ‹Sie|du›?'],
  tired: ['Un poco cansad[o|a].', 'Ein bisschen müde.'],
  tiredR: ['¡Ánimo! Un café en El Rincón y ‹se queda|te quedas› como nuev[o|a].', 'Kopf hoch! Ein Kaffee im Rincón, und ‹Sie sind|du bist› wie neu.'],
  bye: ['¡Hasta luego!', 'Bis später!'],
  wxQ: ['¿Qué tiempo va a hacer mañana?', 'Wie wird das Wetter morgen?'],
  wxA: ['He oído que ', 'Ich habe gehört: '],
  tuQ: ['¿Nos tuteamos?', 'Wollen wir uns duzen?'],
  tu0: ['Mire, {name}, ya nos conocemos un poco… ¿Nos tuteamos?', 'Hören Sie, {name}, wir kennen uns ja schon ein bisschen … Wollen wir uns duzen?'],
  tuYes: ['¡Claro! ¡Tutéame!', 'Klar! Duz mich ruhig!'],
  tuNo: ['Prefiero el usted, si no le importa.', 'Ich bleibe lieber beim Sie, wenn es Ihnen nichts ausmacht.'],
  tuNoR: ['Claro, como usted quiera. ¡Sin problema!', 'Natürlich, wie Sie wollen. Kein Problem!'],
  favQ: ['¿‹Necesita|Necesitas› ayuda con algo?', '‹Brauchen Sie|Brauchst du› bei etwas Hilfe?'],
  favNo: ['Lo siento, ahora no puedo.', 'Tut mir leid, jetzt kann ich nicht.'],
  favNoR: ['No pasa nada. ¡Otro día!', 'Kein Problem. Ein andermal!'],
  favCancel: ['Lo siento, al final no puedo hacerlo.', 'Tut mir leid, ich schaffe es doch nicht.'],
  favCancelR: ['No pasa nada, de verdad. ¡Gracias de todos modos!', 'Kein Problem, wirklich. Trotzdem danke!'],
  favWait: ['Todavía no lo tengo. ¡Ahora vuelvo!', 'Ich habe es noch nicht. Ich komme gleich wieder!'],
  favWaitR: ['Vale, sin prisa.', 'Okay, keine Eile.'],
  compraOk: ['¡Muchísimas gracias! Aquí ‹tiene|tienes› el dinero de la compra, {refund}, y {tip} por la ayuda.', 'Tausend Dank! Hier ‹haben Sie|hast du› das Geld für den Einkauf, {refundDe}, und {tipDe} für die Hilfe.'],
  giftJulia: ['Y esto es para ‹usted|ti›: una maceta de geranios para ‹su|tu› piso. ¡Son de mi balcón!', 'Und das ist für ‹Sie|dich›: ein Topf Geranien für ‹Ihre|deine› Wohnung. Sie sind von meinem Balkon!'],
  aguaOk: ['¡Ah, por fin! Gracias. Toma, {refund} del agua y {tip} para ti.', 'Ah, endlich! Danke. Hier, {refundDe} für das Wasser und {tipDe} für dich.'],
  coinQ: ['Toma, una moneda. ¡Tocas muy bien!', 'Hier, eine Münze. Du spielst sehr gut!'],
  coinR: ['¡Muchas gracias! La próxima canción es para ti.', 'Vielen Dank! Das nächste Lied ist für dich.'],
  giftAndres: ['Oye, {name}, tengo algo para ti: un póster de mi primer concierto. ¡Para tu piso!', 'Hör mal, {name}, ich habe etwas für dich: ein Plakat von meinem ersten Konzert. Für deine Wohnung!'],
  giftThanks: ['¡Qué bonito! ¡Muchas gracias!', 'Wie schön! Vielen Dank!'],
  newsQ: ['¿Qué hay de nuevo en el barrio?', 'Was gibt es Neues im Viertel?'],
  newsA: ['¡Ay, pues ‹mire|mira›! ', 'Ach, schau mal! '],
  buyQ: ['Quería comprar algo.', 'Ich wollte etwas kaufen.'],
  k0: ['Claro. ¿Qué ‹le|te› doy?', 'Gern. Was darf ich ‹Ihnen|dir› geben?'],
  kNada: ['Nada, gracias.', 'Nichts, danke.'],
  k1: ['Aquí ‹tiene|tienes›. Son {total}.', 'Bitte schön. Das macht … – hör genau hin!'],
  kExact: ['¡Justo! Gracias.', 'Passt genau ({totalDe})! Danke.'],
  kChange: ['‹Me da|Me das› {given}. Aquí ‹tiene|tienes› la vuelta: {change}.', '‹Sie geben|Du gibst› mir {givenDe}. Hier ist das Wechselgeld: {changeDe}.'],
  kShort: ['Aquí hay {given}. Faltan {missing}.', 'Hier liegen {givenDe}. Es fehlen noch {missingDe}.'],
  kCard: ['Lo siento, en el quiosco solo se puede pagar en efectivo.', 'Tut mir leid, am Kiosk kann man nur bar bezahlen.'],
  kNoMoney: ['Uy, no ‹tiene|tienes› bastante dinero. ¡Otro día!', 'Oh, ‹Sie haben|du hast› nicht genug Geld. Ein andermal!'],
  kb_periodico: ['¡Que ‹disfrute|disfrutes› de la lectura!', 'Viel Spaß beim Lesen!'],
  kb_agua: ['¡Bien fresquita! Hoy hace falta.', 'Schön kühl! Heute braucht man das.'],
  kb_caramelos: ['¡Que ‹aproveche|aproveches›! Son mis favoritos.', 'Guten Appetit! Das sind meine Lieblingsbonbons.'],
  run: ['¿Corremos juntos un rato?', 'Laufen wir ein Stück zusammen?'],
  runR: ['¡Vamos! Treinta segundos a mi lado. ¡No te quedes atrás!', 'Los geht\'s! Dreißig Sekunden neben mir. Bleib nicht zurück!'],
  runOk: ['¡Muy bien, {name}! ¡Corres genial! Mañana, otra vez.', 'Sehr gut, {name}! Du läufst super! Morgen wieder.'],
  runFail: ['¡Uf! Te has quedado atrás. ¡Otro día lo intentamos!', 'Puh! Du bist zurückgeblieben. Ein andermal versuchen wir es wieder!'],
  dYes: ['Sí, claro. Mira…', 'Ja, klar. Schau …'],
  dNo: ['Lo siento, no lo sé.', 'Tut mir leid, das weiß ich nicht.'],
  dNoR: ['No pasa nada. Le pregunto a otra persona.', 'Kein Problem. Ich frage jemand anderen.'],
  dq0: ['Vale. ¿Por dónde voy primero?', 'Okay. Wo lang gehe ich zuerst?'],
  dq1: ['¿Y después?', 'Und danach?'],
  dqL: ['¿Y dónde está exactamente?', 'Und wo genau ist es?'],
  dBad: ['Mmm… ¿Seguro? Creo que por ahí no es.', 'Hmm … Sicher? Ich glaube, da lang ist es nicht.'],
  dOk: ['¡Vale! ', 'Okay! '],
  dDone: ['¡Muchas gracias, {name}! ¡Voy ahora mismo!', 'Vielen Dank, {name}! Ich gehe sofort hin!'],
  pk0: ['¡Hola, {name}! ¿Y ese paquete?', 'Hallo, {name}! Und was ist das für ein Paket?'],
  pk0u: ['¡Hola! ¿Y ese paquete?', 'Hallo! Und was ist das für ein Paket?'],
  pkGive: ['Es para ti. Me lo ha dado Manuel, el cartero.', 'Es ist für dich. Manuel, der Briefträger, hat es mir gegeben.'],
  pkThanks: ['¡Ah, mi paquete! ¡Por fin! Muchas gracias. Toma, {tip} por las molestias.', 'Ah, mein Paket! Endlich! Vielen Dank. Hier, {tipDe} für die Mühe.'],
  np0: ['¡Hombre, {name}! ¿Eso es mi periódico?', 'Na so was, {name}! Ist das meine Zeitung?'],
  npGive: ['Sí, te lo traigo de parte de Amparo.', 'Ja, ich bringe sie dir von Amparo.'],
  npThanks: ['¡Qué amable! Hoy no he podido ir al quiosco. Toma, {tip} por las molestias.', 'Wie nett! Heute konnte ich nicht zum Kiosk gehen. Hier, {tipDe} für die Mühe.'],
  exact: ['¡Exacto! ¡Qué buena memoria!', 'Genau! Was für ein gutes Gedächtnis!'],
  notQuite: ['Bueno, en realidad no…', 'Na ja, eigentlich nicht …'],
  knownMe: ['¡Ah, claro! ', 'Ah, klar! '],
  knownBy: ['¡Ah, ya lo sé! ', 'Ah, das weiß ich schon! ']
};
const VEC_WXT = { sol: ['¡Qué buen día hace hoy!', 'Was für ein schöner Tag heute!'], nubes: ['Hoy está un poco nublado, ¿no?', 'Heute ist es ein bisschen bewölkt, oder?'], lluvia: ['¡Qué día! No para de llover.', 'Was für ein Tag! Es hört nicht auf zu regnen.'], viento: ['¡Qué viento hace hoy!', 'Was für ein Wind heute!'] };
const VEC_WXR = { sol: ['¡Sí! Con este sol, todo el mundo está en la calle.', 'Ja! Bei dieser Sonne sind alle draußen.'], nubes: ['Sí, pero por lo menos no llueve.', 'Ja, aber wenigstens regnet es nicht.'], lluvia: ['Pues sí. ¡Pero las plantas están contentas!', 'Allerdings. Aber die Pflanzen freuen sich!'], viento: ['¡Uf, sí! Hoy hay que tener cuidado con el sombrero.', 'Puh, ja! Heute muss man auf seinen Hut aufpassen.'] };
const VEC_LVL = [['Conocid[o|a]', 'Bekanntschaft'], ['Amig[o|a]', 'Freundschaft'], ['Buen[|a] amig[o|a]', 'gute Freundschaft']];

// ---------- Kennenlernen ----------
const VEC_INTRO = {
  manuel: {
    i0: { s: '{Saludo}. ¿‹Es usted|Eres› [el|la] nuev[o|a] vecin[o|a] de la Calle de las Flores?', d: '{SaludoDe}. ‹Sind Sie|Bist du› [der|die] neue Nachbar[|in] aus der Calle de las Flores?', opts: [{ t: 'Sí, soy {name}. Encantad[o|a].', d: 'Ja, ich bin {name}. Freut mich.', go: 'i1' }, { t: 'Sí. ¿Y ‹usted|tú› quién ‹es|eres›?', d: 'Ja. Und wer ‹sind Sie|bist du›?', go: 'i1' }] },
    i1: { s: 'Yo soy Manuel, el cartero del barrio. Si ‹recibe|recibes› cartas o postales, ‹se las|te las› traigo yo.', d: 'Ich bin Manuel, der Briefträger des Viertels. Wenn ‹Sie|du› Briefe oder Postkarten ‹bekommen|bekommst›, bringe ich sie ‹Ihnen|dir›.', g: { cartero: 'der Briefträger', traigo: 'ich bringe – von „traer"', recibe: 'Sie bekommen – von „recibir"' }, fx: () => meet('manuel'), go: 'i2' },
    i2: { s: 'Bueno, ¡sigo con el reparto! Por las mañanas siempre estoy por aquí.', d: 'Gut, ich mache mit dem Austragen weiter! Morgens bin ich immer hier unterwegs.', g: { reparto: 'das Austragen, die Zustellung', sigo: 'ich mache weiter – von „seguir"' }, end: true }
  },
  amparo: {
    i0: { s: '¡{Saludo}! ¿‹Busca|Buscas› algo? ¿El periódico, una revista, unos caramelos…?', d: '{SaludoDe}! ‹Suchen Sie|Suchst du› etwas? Die Zeitung, eine Zeitschrift, ein paar Bonbons …?', opts: [{ t: 'Solo estoy mirando, gracias. Soy {name}.', d: 'Ich schaue nur, danke. Ich bin {name}.', go: 'i1' }, { t: 'Hola. Soy nuev[o|a] en el barrio.', d: 'Hallo. Ich bin neu im Viertel.', go: 'i1' }] },
    i1: { s: '¡Ah, ‹usted es|tú eres› [el|la] nuev[o|a] de la Calle de las Flores! Ya lo sabía. Yo soy Amparo. En este quiosco me entero de todo.', d: 'Ah, ‹Sie sind|du bist› [der|die] Neue aus der Calle de las Flores! Wusste ich\'s doch. Ich bin Amparo. An diesem Kiosk erfahre ich alles.', g: { entero: '„me entero" = ich erfahre (es) – von „enterarse"', sabía: 'ich wusste – Imperfecto von „saber"' }, fx: () => meet('amparo'), go: 'i2' },
    i2: { s: 'Si ‹quiere|quieres› saber algo del barrio, ‹pregúnteme|pregúntame› a mí. ¡Y el periódico, aquí!', d: 'Wenn ‹Sie|du› etwas über das Viertel wissen ‹wollen|willst›, ‹fragen Sie|frag› mich. Und die Zeitung gibt\'s hier!', end: true }
  },
  andres: {
    i0: { s: '¡Hola! ¿Te gusta la música?', d: 'Hallo! Magst du Musik?', opts: [{ t: '¡Sí! Tocas muy bien.', d: 'Ja! Du spielst sehr gut.', go: 'i1a' }, { t: 'Sí. ¿Qué canción es?', d: 'Ja. Welches Lied ist das?', go: 'i1b' }] },
    i1a: { s: '¡Muchas gracias! Me llamo Andrés. ¿Y tú?', d: 'Vielen Dank! Ich heiße Andrés. Und du?', opts: [{ t: 'Me llamo {name}.', d: 'Ich heiße {name}.', go: 'i2' }] },
    i1b: { s: 'Es mía: ¡la he escrito yo! Me llamo Andrés, por cierto. ¿Y tú?', d: 'Es ist von mir: Ich habe es selbst geschrieben! Ich heiße übrigens Andrés. Und du?', g: { mía: 'meine (hier: von mir)', escrito: 'geschrieben – Partizip von „escribir"' }, opts: [{ t: 'Me llamo {name}.', d: 'Ich heiße {name}.', go: 'i2' }] },
    i2: { s: 'Encantado, {name}. Toco aquí casi todos los días: de once a dos y por la tarde, desde las seis. ¡Si no llueve!', d: 'Freut mich, {name}. Ich spiele fast jeden Tag hier: von elf bis zwei und abends ab sechs. Wenn es nicht regnet!', fx: () => meet('andres'), end: true }
  },
  julia: {
    i0: { s: '{Saludo}. Perdone, ¿‹es usted|eres tú› [el|la] profe de alemán de Leo?', d: '{SaludoDe}. Entschuldigung, ‹sind Sie|bist du› [der|die] Deutschlehrer[|in] von Leo?', opts: [{ t: 'Sí, soy yo. Me llamo {name}.', d: 'Ja, das bin ich. Ich heiße {name}.', go: 'i1' }] },
    i0b: { s: '{Saludo}. ‹Es usted|Eres› nuev[o|a] en el barrio, ¿verdad? No ‹le|te› conozco.', d: '{SaludoDe}. ‹Sie sind|Du bist› neu im Viertel, oder? Ich kenne ‹Sie|dich› nicht.', opts: [{ t: 'Sí, me llamo {name}. Vivo en la Calle de las Flores.', d: 'Ja, ich heiße {name}. Ich wohne in der Calle de las Flores.', go: 'i1' }] },
    i1: { s: 'Encantada. Yo soy Julia, la madre de Leo. Vengo al parque todas las tardes con Martina, la pequeña.', d: 'Freut mich. Ich bin Julia, Leos Mutter. Ich komme jeden Nachmittag mit Martina, der Kleinen, in den Park.', fx: () => meet('julia'), end: true }
  },
  sergio: {
    i0: { s: '¡Eh, hola! ¡Perdona, voy corriendo!', d: 'He, hallo! Entschuldige, ich bin am Laufen!', opts: [{ t: '¡Hola! ¿Cómo te llamas?', d: 'Hallo! Wie heißt du?', go: 'i1' }, { t: 'Perdona, ¿tienes un momento?', d: 'Entschuldige, hast du einen Moment?', go: 'i1b' }] },
    i1: { s: '¡Sergio! ¿Y tú?', d: 'Sergio! Und du?', opts: [{ t: 'Me llamo {name}.', d: 'Ich heiße {name}.', go: 'i2' }] },
    i1b: { s: 'Un momento, sí… ¡pero cortito! Me llamo Sergio. ¿Y tú?', d: 'Einen Moment, ja … aber nur kurz! Ich heiße Sergio. Und du?', g: { cortito: 'ganz kurz – Verkleinerungsform von „corto"' }, opts: [{ t: 'Me llamo {name}.', d: 'Ich heiße {name}.', go: 'i2' }] },
    i2: { s: '¡Encantado, {name}! Corro por aquí por la mañana temprano y por la tarde. ¡Hasta luego!', d: 'Freut mich, {name}! Ich laufe hier frühmorgens und abends. Bis später!', g: { temprano: 'früh' }, fx: () => meet('sergio'), end: true }
  },
  mia: {
    i0: { s: 'Perdona… ¿Hablas español? Es que estoy un poco perdida.', d: 'Entschuldige … Sprichst du Spanisch? Ich habe mich nämlich ein bisschen verlaufen.', g: { perdida: 'verloren – „estar perdida" = sich verlaufen haben' }, opts: [{ t: 'Sí, un poco. ¿Te puedo ayudar?', d: 'Ja, ein bisschen. Kann ich dir helfen?', go: 'i1' }, { t: 'Hablo alemán y un poco de español.', d: 'Ich spreche Deutsch und ein bisschen Spanisch.', go: 'i1de' }] },
    i1: { s: '¡Gracias! Me llamo Mia. Soy estudiante de Erasmus y vivo aquí desde hace dos semanas. ¡Todavía no conozco nada!', d: 'Danke! Ich heiße Mia. Ich bin Erasmus-Studentin und wohne seit zwei Wochen hier. Ich kenne noch gar nichts!', go: 'i2' },
    i1de: { s: '¿Alemán? ¡Yo también soy alemana! Pero tenemos que hablar en español, ¿vale? Me llamo Mia.', d: 'Deutsch? Ich bin auch Deutsche! Aber wir müssen Spanisch sprechen, okay? Ich heiße Mia.', go: 'i2' },
    i2: { s: '¿Y tú cómo te llamas?', d: 'Und wie heißt du?', opts: [{ t: 'Me llamo {name}.', d: 'Ich heiße {name}.', go: 'i3' }] },
    i3: { s: 'Encantada, {name}. Si me ves por la plaza, seguro que estoy perdida otra vez. ¡Ja, ja!', d: 'Freut mich, {name}. Wenn du mich auf dem Platz siehst, habe ich mich bestimmt wieder verlaufen. Haha!', fx: () => meet('mia'), end: true }
  }
};

// ---------- Musik von Andrés (Gitarre, andalusische Kadenz) ----------
const VEC_CHORDS = [[110, 164.81, 220, 261.63, 329.63], [98, 146.83, 196, 246.94, 293.66], [87.31, 130.81, 174.61, 220, 261.63], [82.41, 123.47, 164.81, 207.65, 246.94]];
const VEC_PAT = [0, 1, 2, 3, 4, 3, 2, 1];
const vfrac = x => x - Math.floor(x);
const lcFirst = s => s.charAt(0).toLowerCase() + s.slice(1);
function horaES(d = new Date()) {
  const h = d.getHours(), m = d.getMinutes(), t = timeES(h, m), one = t.startsWith('la una');
  const part = h < 6 ? 'de la madrugada' : h < 12 ? 'de la mañana' : h < 14 ? 'del mediodía' : h < 21 ? 'de la tarde' : 'de la noche';
  return [(one ? 'Es ' : 'Son ') + t + ' ' + part + '.', 'Es ist ' + pad2(h) + ':' + pad2(m) + ' Uhr.'];
}

// =====================================================================
// Logik
// =====================================================================
const Vec = {
  cur: null, t: 0, planT: 0, run: null, mus: null, _tl: {}, _wx: {},
  // ---------- Uhr und Wetter ----------
  hour() {
    const d = new Date(), h = d.getHours() + d.getMinutes() / 60, tod = S && S.settings ? S.settings.tod : 'auto';
    if (!tod || tod === 'auto') return h;
    if (tod === 'day') return h >= 8 && h < 19 ? h : 16;
    return tod === 'dusk' ? 20 : 22.5;
  },
  kioskOpen(h) { return (h >= 7 && h < 14) || (h >= 17 && h < 22); },
  rosaNeeded() {
    if (!S || !S.mem) return true;
    const m = S.mem.rosa, L = S.shop && S.shop.list;
    return !(m && m.met && m.job) || ['vecinos', 'deberes', 'compra'].includes(S.quest) || (L && L.state === 'active');
  },
  wx(day = dayNum()) {
    if (this.wxOver) return { k: this.wxOver, temp: 'fresco' };
    if (this._wx[day]) return this._wx[day];
    const m = new Date(day * 86400000).getUTCMonth(), season = m === 11 || m <= 1 ? 'invierno' : m <= 4 ? 'primavera' : m <= 7 ? 'verano' : 'otono';
    const [pr, temps] = VEC_SEASON[season], r = seeded(day * 31 + 7), ks = ['sol', 'nubes', 'lluvia', 'viento'];
    let x = r(), k = 'viento';
    for (let i = 0; i < 4; i++) { if (x < pr[i]) { k = ks[i]; break; } x -= pr[i]; }
    let temp = temps[Math.floor(r() * temps.length)];
    if (k === 'lluvia' && (temp === 'bueno' || temp === 'calor')) temp = 'fresco';
    return (this._wx[day] = { k, temp, season });
  },
  wxSent(tomorrow) {
    const W = this.wx(dayNum() + (tomorrow ? 1 : 0)), a = VEC_WX[W.k];
    return tomorrow ? [a[2], a[3]] : [a[0] + ' ' + VEC_TEMP[W.temp][0], a[1] + ' ' + VEC_TEMP[W.temp][1]];
  },
  wxSay() { if (!S) return; const w = this.wxSent(), h = horaES(); Say.show(w[0] + ' ' + h[0], w[1] + ' ' + h[1]); },
  hudWx() {
    const el = $('#wx'); if (!el) return;
    if (!S || Game.title) { el.hidden = true; return; }
    const W = this.wx(), d = new Date(), hm = pad2(d.getHours()) + ':' + pad2(d.getMinutes()), key = W.k + hm;
    if (el.dataset.k === key && !el.hidden) return;
    el.dataset.k = key; el.hidden = false;
    el.innerHTML = '<img alt="" src="' + vecIcon(W.k) + '"><span>' + hm + '</span>';
    el.title = VEC_WX[W.k][1] + ' ' + VEC_TEMP[W.temp][1] + ' (antippen: auf Spanisch)';
  },
  // ---------- Freundschaft ----------
  f(k) { const F = S.vec.f; return F[k] || (F[k] = { pts: 0, day: 0, tday: 0, topics: [], tu: false, tuNo: 0 }); },
  lvl(k) { const p = this.f(k).pts; return p >= 7 ? 2 : p >= 3 ? 1 : 0; },
  formal(k) { return !!(VEC_FORMAL[k] && !this.f(k).tu); },
  addPts(k, n) {
    const l0 = this.lvl(k); this.f(k).pts += n; Game.dirty = true;
    const l1 = this.lvl(k);
    if (l1 > l0) setTimeout(() => UI.toast(NPCS[k].name + ': ' + (l1 === 2 ? 'gute Freundschaft ♥♥♥' : 'Freundschaft ♥♥')), 400);
  },
  hearts(k) { const l = this.lvl(k); return '<span class="hearts" title="' + VEC_LVL[l][1] + '">' + [0, 1, 2].map(i => '<i' + (i <= l ? ' class="on"' : '') + '></i>').join('') + '</span>'; },
  syncFrom() {
    const m = { Alemania: 'de', Austria: 'at', Suiza: 'ch' }[S.from];
    if (m && !S.vec.me.from) { S.vec.me.from = m; S.vec.meBy.from = 'marta'; }
  },
  // ---------- Tagesablauf ----------
  tl(key) { return this._tl[key] || (this._tl[key] = vecTimeline(VEC_ROUTES[key])); },
  apply(M, force) {
    if (!M || !M.npcs) return;
    const h = this.hour(), now = Date.now();
    for (const n of M.npcs) {
      const P = VEC_PLAN[n.id]; if (!P) continue;
      if (!n.v0) n.v0 = { x: n.x, y: n.y, dir: n.dir0, sit: n.sit, it: M.inter.find(i => i.kind === 'npc' && i.npc === n) };
      if (n.walk || (Dlg.active && Dlg.npc === n) || (this.run && this.run.n === n)) continue;
      if (n.gone && n.gone <= now) n.gone = 0;
      const spec = n.gone ? null : P(h, M.id), key = spec ? JSON.stringify(spec) : '-';
      if (!force && key === n.pk) continue;
      n.pk = key;
      this.place(M, n, spec);
    }
    if (M.id === 'town') {
      const a = M.npcs.find(n => n.id === 'andres'), open = this.kioskOpen(h);
      for (const e of M.ents) {
        if (e.type === 'estuche') this.showProp(M, e, !!(a && !a.hide && a.play));
        else if (e.type === 'kiosco' && e.open !== open) { e.open = open; e.frames = [cached('kiosco:' + open, () => kioskArt(open))]; }
      }
    }
    if (S && S.vec) this.marks(M);
  },
  showProp(M, e, on) {
    e.hide = !on;
    const it = e._it || (e._it = M.inter.find(i => i.ent === e));
    if (!it) return;
    if (on && !M.inter.includes(it)) M.inter.push(it);
    if (!on) M.inter = M.inter.filter(i => i !== it);
  },
  place(M, n, spec) {
    const it = n.v0.it;
    n.route = null; n.seat = null; n.soft = false; n.play = false; n.lost = false; n.moving = false;
    if (n.id === 'andres') n.frames = spec && spec.play ? cached('npc:andres:g', () => guitarFrames(NPCS.andres.look)) : cached('npc:andres', () => makeCharacter(NPCS.andres.look));
    if (!spec) {
      n.hide = true;
      if (it) M.inter = M.inter.filter(i => i !== it);
      if (Game.M === M && Game.pending === it) { Game.stopWalking(); Game.marker = null; }
      return;
    }
    n.hide = false;
    if (it && !M.inter.includes(it)) M.inter.push(it);
    if (spec.home) { n.x = n.v0.x; n.y = n.v0.y; n.sit = n.v0.sit; n.dir = n.dir0 = n.v0.dir; }
    else if (spec.at) { n.x = spec.at[0] * T + 8; n.y = spec.at[1] * T + 12; n.sit = false; n.dir = n.dir0 = spec.dir || 0; }
    else if (spec.seat) { const [tx, ty] = spec.seat; n.sit = false; n.x = (tx + 1) * T; n.y = (ty + 1) * T + 1; n.seat = { x: n.x, y: (ty + 1) * T - 33 }; n.dir = n.dir0 = 0; }
    else if (spec.route) { const tl = this.tl(spec.route); n.route = { tl, t: (Date.now() / 1000) % tl.cycle, v: 1 }; n.soft = true; n.sit = false; this.routeStep(n, 0); }
    n.play = !!spec.play; n.lost = !!spec.lost;
    n.sy = n.y + (n.sit ? 0.5 : 0); n.fr = 0;
  },
  routeStep(n, dt) {
    const R = n.route, tl = R.tl;
    R.t = (R.t + dt * R.v) % tl.cycle;
    let t = R.t;
    for (const s of tl) {
      if (t <= s.dur) {
        if (s.wait) { n.x = s.a.x; n.y = s.a.y; n.dir = s.dir; n.moving = false; }
        else {
          const f = t / s.dur, dx = s.b.x - s.a.x, dy = s.b.y - s.a.y;
          n.x = s.a.x + dx * f; n.y = s.a.y + dy * f; n.moving = true;
          n.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 3) : (dy < 0 ? 2 : 0);
        }
        break;
      }
      t -= s.dur;
    }
    n.dir0 = n.dir; n.sy = n.y;
  },
  // Steht die Spielfigur direkt vor einer gehenden Figur?
  blocked(n) {
    const p = Game.player;
    if (!p || Game.title) return false;
    const fx = [0, -1, 0, 1][n.dir], fy = [1, 0, -1, 0][n.dir], vx = p.x - n.x, vy = p.y - n.y;
    return Math.hypot(vx, vy) < 18 && vx * fx + vy * fy > 2;
  },
  update(dt) {
    this.t += dt;
    const M = Game.M; if (!M) return;
    this.planT -= dt;
    if (this.planT <= 0) { this.planT = 2; this.apply(M); const Tn = World.maps.town; if (Tn && Tn !== M) this.apply(Tn); this.hudWx(); }
    for (const n of M.npcs) {
      if (n.hide) continue;
      const talking = Dlg.active && Dlg.npc === n, aimed = Game.pending && Game.pending.npc === n;
      if (n.walk) {
        const w = n.walk, [tx, ty] = w.pts[w.i], dx = tx - n.x, dy = ty - n.y, d = Math.hypot(dx, dy);
        if (talking || aimed || this.blocked(n)) { if (n.fr !== 3) n.fr = 0; continue; }
        if (d < 1) { w.i++; if (w.i >= w.pts.length) { n.walk = null; n.gone = Date.now() + 120000; n.pk = null; this.place(M, n, null); } continue; }
        const s = Math.min(d, 36 * dt); n.x += dx / d * s; n.y += dy / d * s; n.sy = n.y;
        n.dir = n.dir0 = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 3) : (dy < 0 ? 2 : 0);
        n.wT = (n.wT || 0) + dt * 7; n.fr = WALK[Math.floor(n.wT) % 4];
        continue;
      }
      if (n.route) {
        const pause = talking || aimed || (n.moving && !(this.run && this.run.n === n) && this.blocked(n));
        if (!pause) this.routeStep(n, dt);
        if (!pause && n.moving) { n.wT = (n.wT || 0) + dt * 7 * n.route.v; n.fr = WALK[Math.floor(n.wT) % 4]; }
        else if (n.fr !== 3) n.fr = 0;
        continue;
      }
      if (n.play) { n.dir = 0; if (n.fr !== 3) n.fr = talking ? 0 : (Math.floor(this.t * 5) & 1); }
    }
    if (S && !Game.title) { this.runUpdate(dt); this.music(); }
  },
  onEnter(id, prev) {
    this.apply(Game.M, true);
    if (!S || !S.vec) return;
    if (this.run && id !== 'town') this.runEnd(false);
    if (id === 'piso') {
      this.syncGifts(); this.postCheck(); this.postInject();
      if (S.vec.post.pending) setTimeout(() => UI.toast('Im Flur liegt eine Postkarte für dich.'), 600);
    }
    this.hudWx();
  },
  // „?" über Mia, wenn sie den Weg sucht
  marks(M) { for (const n of M.npcs) n.ask = n.id === 'mia' && !!n.lost && !n.hide && S_met('mia') && this.dirAvail(); },
  // ---------- Musik ----------
  music() {
    const on = S.settings.music !== false && Game.mapId === 'town', a = on && Game.M.npcs.find(n => n.id === 'andres' && !n.hide && n.play);
    let vol = 0;
    if (a) { const d = Math.hypot(Game.player.x - a.x, Game.player.y - a.y) / T; vol = clamp(1 - (d - 2) / 12, 0, 1); if (Dlg.active) vol *= Dlg.npc === a ? 0.3 : 0.5; if (!$('#panel').hidden) vol *= 0.3; }
    const m = this.mus;
    if (vol <= 0.02) { if (m && m.out && m.on) { m.out.gain.setTargetAtTime(0, m.ctx.currentTime, 0.15); m.on = false; } if (m) m.next = 0; return; }
    const ctx = Voice.audio(); if (!ctx || ctx.state !== 'running') return;
    const M = this.mus || (this.mus = { step: 0, next: 0, out: null, ctx });
    if (!M.out) { M.out = ctx.createGain(); M.out.gain.value = 0; M.out.connect(ctx.destination); }
    M.out.gain.setTargetAtTime(vol * 0.1, ctx.currentTime, 0.2); M.on = true;
    if (!M.next || M.next < ctx.currentTime) M.next = ctx.currentTime + 0.05;
    while (M.next < ctx.currentTime + 0.3) { this.pluck(ctx, M, M.next, M.step); M.next += 0.24; M.step++; }
  },
  pluck(ctx, m, t, step) {
    const bar = Math.floor(step / 8) % 4, i = step % 8, f = VEC_CHORDS[bar][VEC_PAT[i]] * (Math.floor(step / 32) % 2 && i === 4 ? 2 : 1);
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), g2 = ctx.createGain(), lp = ctx.createBiquadFilter();
    o.type = 'triangle'; o.frequency.value = f; o2.type = 'sawtooth'; o2.frequency.value = f * 2.003; g2.gain.value = 0.16;
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(2600, t); lp.frequency.exponentialRampToValueAtTime(650, t + 0.45);
    const peak = i === 0 ? 0.9 : 0.5, len = i === 0 ? 1.7 : 0.9;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(m.out);
    o.start(t); o2.start(t); o.stop(t + len + 0.05); o2.stop(t + len + 0.05);
  },
  // ---------- Wetter auf der Karte ----------
  weatherFx(b, M, ph, t, ox, oy, bw, bh) {
    const k = this.wx().k;
    if (k === 'lluvia') {
      b.fillStyle = 'rgba(40,52,78,0.16)'; b.fillRect(0, 0, bw, bh);
      b.fillStyle = ph === 'night' ? 'rgba(170,190,230,0.42)' : 'rgba(215,230,250,0.55)';
      const n = Math.round(bw * bh / 850);
      for (let i = 0; i < n; i++) {
        const r1 = vfrac(Math.sin(i * 12.9898) * 43758.5453), r2 = vfrac(Math.sin(i * 78.233) * 12345.678), sp = 190 + r2 * 80;
        const y = ((r2 * (bh + 30) + t * sp) % (bh + 30)) - 10, x = (((r1 * (bw + 30) - y * 0.22) % (bw + 30)) + bw + 30) % (bw + 30) - 10;
        b.fillRect(Math.round(x), Math.round(y), 1, 4);
      }
      b.fillStyle = 'rgba(220,235,250,0.5)';
      for (let i = 0; i < n / 5; i++) { // Spritzer am Boden
        const r1 = vfrac(Math.sin(i * 3.17 + 1) * 9182.3), r2 = vfrac(Math.sin(i * 5.71 + 2) * 7213.9), ph2 = vfrac(t * 1.7 + r1 * 7);
        if (ph2 < 0.25) b.fillRect(Math.round(r1 * bw) - 1, Math.round(r2 * bh), 3, 1);
      }
    } else if (k === 'nubes') {
      b.fillStyle = 'rgba(30,40,70,0.09)';
      const W = M.w * T + 260;
      for (let i = 0; i < 6; i++) { const cx = ((i * 211 + t * 9) % W) - 130 - ox, cy = (i * 137 + 40) % (M.h * T) - oy; b.beginPath(); b.ellipse(cx, cy, 70 + i * 9, 34 + (i % 3) * 6, 0, 0, Math.PI * 2); b.fill(); }
    } else if (k === 'viento') {
      for (let i = 0; i < 16; i++) {
        const r1 = vfrac(Math.sin(i * 12.9898) * 43758.5453), r2 = vfrac(Math.sin(i * 4.1414) * 2345.678);
        const x = ((r1 * (bw + 40) + t * (80 + r2 * 50)) % (bw + 40)) - 20, y = r2 * bh + Math.sin(t * 3 + i) * 6;
        b.fillStyle = i % 3 === 0 ? '#d98a30' : i % 3 === 1 ? '#6aa84f' : '#b8a040';
        b.fillRect(Math.round(x), Math.round(y), 2, 1); b.fillRect(Math.round(x) + 1, Math.round(y) - 1, 1, 1);
      }
    }
  },
  // ---------- Gespräche ----------
  topic(k, id = S.tmp.tp) { return VEC_TOPICS[k].find(x => x.id === id) || VEC_TOPICS[k][0]; },
  nextTopic(k) { const F = this.f(k); return VEC_TOPICS[k].find(x => !F.topics.includes(x.id)) || null; },
  topicDone(k) {
    const F = this.f(k), tp = this.topic(k);
    if (!F.topics.includes(tp.id)) { F.topics.push(tp.id); F.tday = dayNum(); this.addPts(k, 1); if (tp.id === 'carrera') S.vec.run.ok = true; }
    if (!S.vec.libHint) { S.vec.libHint = 1; setTimeout(() => UI.toast('Notiert in deiner Libreta de vecinos (Stadtkarte).'), 300); }
  },
  topicNext(k) { const tp = this.topic(k); return tp.opts ? null : tp.me ? (S.vec.me[tp.me] ? 'tk' : 'tb') : 'hub'; },
  meEntry(key, val = S.vec.me[key]) { return (VEC_ME[key] || []).find(e => e[0] === val) || null; },
  meSet(key, val, k) { S.vec.me[key] = val; S.vec.meBy[key] = k; Game.dirty = true; },
  react(k) { const tp = this.topic(k), val = S.vec.me[tp.me], e = this.meEntry(tp.me); const r = tp.react && tp.react[val]; return r || (e ? [e[5], e[6]] : ['', '']); },
  known(k) {
    const tp = this.topic(k), e = this.meEntry(tp.me), by = S.vec.meBy[tp.me];
    if (!e) return ['', ''];
    if (!by || by === k) return [VL.knownMe[0] + cap(tv(e[3], k)) + ', ¿verdad?', VL.knownMe[1] + cap(tv(e[4], k)) + ', oder?'];
    return [VL.knownBy[0] + cap(tv(e[3], k)) + ', ¿verdad? Me lo ha contado ' + NPCS[by].name + '.', 'Ah, ich weiß schon, dass ' + e[4] + ', oder? Das hat mir ' + NPCS[by].name + ' erzählt.'];
  },
  recall(k) {
    const V = S.vec, F = this.f(k), t = dayNum();
    if (F.rday === t) return null;
    V.asked = V.asked || {};
    for (const r of VEC_RECALL) {
      if (r.only && r.only !== k) continue;
      try { if (!r.ok()) continue; const key = r.key(); if (V.asked[key]) continue; return r; } catch (e) { continue; }
    }
    return null;
  },
  hiFx(k) {
    const F = this.f(k), t = dayNum(), r = this.recall(k);
    S.tmp.rc = r;
    if (r) { S.vec.asked[r.key()] = t; F.rday = t; }
    if (F.day !== t) { F.day = t; this.addPts(k, 1); }
  },
  hiS(k) {
    const l = this.lvl(k), r = S.tmp.rc;
    if (r) { const q = r.q(), g = VL['hr' + l]; return [g[0] + ' ' + q[0], g[1] + ' ' + q[1]]; }
    return VL['hi' + (l === 0 && !VEC_FORMAL[k] ? 1 : l)];
  },
  hiOpts(k) {
    const r = S.tmp.rc, w = this.wx().k;
    if (r) { const a = typeof r.a === 'function' ? r.a() : r.a; return a.map((x, i) => ({ t: x[0], d: x[1], go: 'rcr', fx: () => { S.tmp.ra = i; } })); }
    return [{ t: VL.okYou[0], d: VL.okYou[1], go: 'day' }, { t: VEC_WXT[w][0], d: VEC_WXT[w][1], go: 'wxr' }, { t: VL.tired[0], d: VL.tired[1], go: 'tired' }];
  },
  rcr() { const r = S.tmp.rc, rr = typeof r.r === 'function' ? r.r() : r.r; return rr[S.tmp.ra || 0]; },
  tuDue(k) { const F = this.f(k); return VEC_FORMAL[k] && !F.tu && F.pts >= 3 && (!F.tuNo || dayNum() - F.tuNo >= 3); },
  tuSet(k) { const F = this.f(k); if (F.tu) return; F.tu = true; Game.dirty = true; setTimeout(() => UI.toast('Ab jetzt duzt ihr euch: „tú" statt „usted".'), 300); UI.updateHud(); },
  afterHi(k) { if (this.tuDue(k)) return 'tu0'; if (k === 'andres' && this.f(k).pts >= 5 && !S.vec.gifts.andres) return 'gift'; return 'hub'; },
  hubOpts(k) {
    const o = [], V = S.vec, F = this.f(k), t = dayNum(), n = Dlg.npc, cur = V.favor.cur;
    if (k === 'amparo') { o.push({ t: VL.buyQ[0], d: VL.buyQ[1], go: 'k0' }, { t: VL.newsQ[0], d: VL.newsQ[1], go: 'nw' }); }
    if (k === 'andres' && V.coins.day !== t && S.money >= 50 && n && n.play) o.push({ t: VL.coinQ[0], d: VL.coinQ[1], go: 'coin', fx: () => this.coin(n) });
    if (k === 'sergio' && this.runAvail(n)) o.push({ t: VL.run[0], d: VL.run[1], go: 'runA' });
    if (cur && cur.from === k) {
      const D = VEC_FAVORS[k];
      if (D.need) o.push(this.missing(cur).length ? { t: VL.favWait[0], d: VL.favWait[1], go: 'fwait' } : { t: D.give[0], d: D.give[1], go: 'fgive', fx: () => this.favorGive(k) });
      o.push({ t: VL.favCancel[0], d: VL.favCancel[1], go: 'fcancel', fx: () => this.favorCancel() });
    } else if (!cur && VEC_FAVORS[k] && V.favor.day[k] !== t) o.push({ t: VL.favQ[0], d: VL.favQ[1], go: 'fo' });
    const tp = this.nextTopic(k);
    if (tp && F.tday !== t) o.push({ t: tp.ask[0], d: tp.ask[1], go: 'tq', fx: () => { S.tmp.tp = tp.id; } });
    if (VEC_FORMAL[k] && !F.tu && F.pts >= 3) o.push({ t: VL.tuQ[0], d: VL.tuQ[1], go: 'tu1', fx: () => this.tuSet(k) });
    o.push({ t: VL.wxQ[0], d: VL.wxQ[1], go: 'wx2' });
    o.length = Math.min(o.length, 5);
    o.push({ t: VL.bye[0], d: VL.bye[1], go: 'bye' });
    return o;
  },
  // ---------- Gefallen ----------
  missing(F) { const D = VEC_FAVORS[F.from]; return (D && D.need || []).filter(([id, q]) => Shop.have(id) < q); },
  favorStart(k) {
    const V = S.vec, D = VEC_FAVORS[k], t = dayNum();
    const F = { kind: D.kind, from: k, to: D.to || k, st: 'go', day: t };
    if (D.kind === 'paquete') { F.p = Math.floor(seeded(t * 7 + V.favor.n * 3 + 1)() * VEC_PARCELS.length); F.to = VEC_PARCELS[F.p][0]; Dlg.after = () => this.favorPanel(); }
    V.favor.cur = F; V.favor.day[k] = t;
    Shop.hud(); Game.save();
  },
  favorDone(k, n = 2) { const V = S.vec; V.favor.cur = null; V.favor.n++; this.addPts(k, n); Shop.hud(); UI.updateHud(); Game.save(); },
  favorCancel() { S.vec.favor.cur = null; Shop.hud(); Game.save(); },
  favorGive(k) {
    const D = VEC_FAVORS[k];
    let refund = 0;
    for (const [id, need] of D.need) {
      let rest = need;
      for (const e of S.bag) {
        const p = PRODUCTS[e.id]; if (rest <= 0 || !p || (p.base || e.id) !== id) continue;
        const take = Math.min(e.q, rest), part = Math.round(e.c * take / e.q);
        refund += part; e.c -= part; e.q -= take; rest -= take;
      }
    }
    S.bag = S.bag.filter(e => e.q > 0);
    refund = Math.round(refund / 10) * 10;
    const tip = k === 'julia' ? 100 : 50;
    Money.add(refund + tip);
    S.tmp.v = Object.assign(S.tmp.v || {}, { refund: eurosES(refund), refundDe: fmtEUR(refund), tip: eurosES(tip), tipDe: fmtEUR(tip) });
    S.tmp.gift = false;
    if (k === 'julia' && !S.vec.gifts.julia) { S.vec.gifts.julia = true; S.tmp.gift = true; this.syncGifts(); }
    this.favorDone(k);
  },
  favorDeliver() {
    const F = S.vec.favor.cur; if (!F) return;
    const tip = F.kind === 'paquete' ? 200 : 100;
    Money.add(tip);
    S.tmp.v = Object.assign(S.tmp.v || {}, { tip: eurosES(tip), tipDe: fmtEUR(tip) });
    this.favorDone(F.from);
  },
  favorTask() { const F = S.vec.favor.cur; if (!F) return null; const r = VEC_FAVOR_TASK[F.kind](F); return [tv(r[0], F.from), r[1]]; },
  // Auftrag ansehen: Paket-Etikett, Einkaufsliste oder Zeitung
  favorPanel() {
    const F = S.vec.favor.cur; if (!F) { Shop.bagPanel(); return; }
    const w = Shop.word.bind(Shop), N = NPCS[F.from], [tes, tde] = this.favorTask();
    let h = '<div class="sh"><h2>' + w('Un favor para ' + N.name) + '</h2><span class="tag">Gefallen</span><button class="sb" data-close aria-label="Schließen">✕</button></div>';
    if (F.kind === 'paquete') {
      const p = VEC_PARCELS[F.p];
      h += '<div class="plabel"><div class="pl1">' + w('DESTINATARIO') + '</div><div class="pl2">' + w(p[1]) + '</div><div class="pl3">' + w(p[2]) + '</div><div class="pl4">' + w('Remitente: Muebles y Envíos García, Sevilla') + '</div><span class="frag">' + w('FRÁGIL') + '</span></div>';
      h += '<p class="hint">Lies das Etikett: An wen geht das Paket? Bring es zu der Person – wenn du mit ihr sprichst, gibst du es ab.</p>';
    } else {
      h += '<div class="rlist"><h3>' + w(tes) + '</h3>';
      const D = VEC_FAVORS[F.from];
      if (D.need) h += '<ul>' + D.need.map(([id, q]) => { const ok = Shop.have(id) >= q, P = PRODUCTS[id]; return '<li class="' + (ok ? 'ok' : '') + '"><i>' + (ok ? '✓' : '') + '</i>' + w(qtyES(id, q)) + '<small>' + esc(qtyDe(id, q)) + '</small></li>'; }).join('') + '</ul>';
      h += '<p class="hint">' + esc(tde) + '</p></div>';
    }
    h += '<div class="row"><button class="btn sec" data-bag>Einkaufstasche</button></div>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('shop');
    P.querySelector('[data-bag]').onclick = () => Shop.bagPanel();
  },
  // Auftrag-Streifen: Laufen mit Sergio oder Gefallen (Rosas Liste hat Vorrang)
  task() {
    if (!S || !S.vec) return;
    const tk = $('#task'); if (!tk) return;
    const L = S.shop && S.shop.list, rosa = L && L.state === 'active';
    let es, de, lab, cnt = '';
    if (this.run) { es = 'Corre con Sergio.'; de = 'Lauf mit Sergio – bleib in seiner Nähe!'; lab = 'Carrera'; cnt = Math.min(30, Math.floor(this.run.t)) + '/30 s'; }
    else if (rosa || !S.vec.favor.cur) return;
    else { [es, de] = this.favorTask(); lab = 'Favor'; }
    tk.innerHTML = '<span class="qb">' + lab + '</span><span class="qt"></span>' + (cnt ? '<span class="cnt">' + cnt + '</span>' : '');
    setWords(tk.querySelector('.qt'), es, null, de); tk.title = de; tk.hidden = false;
  },
  taskClick() {
    const L = S.shop && S.shop.list;
    if (this.run) { Say.show('¡Vamos! ¡No te quedes atrás!', 'Los! Bleib nicht zurück!'); return; }
    if (L && L.state === 'active') { Shop.bagPanel(); return; }
    if (S.vec.favor.cur) { this.favorPanel(); return; }
    Shop.bagPanel();
  },
  // ---------- Andrés: Münze ----------
  coin(n) {
    const V = S.vec, M = Game.M, p = Game.player;
    Money.add(-50); V.coins.day = dayNum(); V.coins.n++; this.addPts('andres', 1);
    const e = M.ents.find(x => x.type === 'estuche'), cx = e ? e.x : n.x, cy = e ? e.y - 4 : n.y + 6, tt = 0.6;
    fxAdd(M, 'coin', p.x, p.y - 18, { vx: (cx - p.x) / tt, vy: (cy - (p.y - 18)) / tt, vz: 40, g: 130, life: tt, max: tt });
  },
  // ---------- Sergio: zusammen laufen ----------
  runAvail(n) { return !!(n && n.route && this.f('sergio').topics.includes('carrera') && S.vec.run.day !== dayNum() && this.wx().k !== 'lluvia' && !this.run); },
  runStart() {
    const n = Game.M.npcs.find(x => x.id === 'sergio' && !x.hide && x.route); if (!n) return;
    this.run = { t: 0, far: 0, n, tick: 0 }; n.route.v = 0.85;
    Shop.hud(); UI.toast('Bleib 30 Sekunden in Sergios Nähe!');
  },
  runUpdate(dt) {
    const R = this.run; if (!R) return;
    if (Game.mapId !== 'town' || R.n.hide || !R.n.route) { this.runEnd(false); return; }
    if (Dlg.active || !$('#panel').hidden) return;
    const d = Math.hypot(Game.player.x - R.n.x, Game.player.y - R.n.y) / T;
    if (d <= 4) { R.t += dt; R.far = 0; } else R.far += dt;
    if (R.far > 3.5) { this.runEnd(false); return; }
    if (R.t >= 30) { this.runEnd(true); return; }
    R.tick -= dt; if (R.tick <= 0) { R.tick = 0.5; this.task(); }
  },
  runEnd(ok) {
    const R = this.run; if (!R) return;
    this.run = null; if (R.n.route) R.n.route.v = 1;
    if (ok) { S.vec.run.n++; S.vec.run.day = dayNum(); this.addPts('sergio', 1); Say.show(fill(VL.runOk[0]), fill(VL.runOk[1])); }
    else Say.show(VL.runFail[0], VL.runFail[1]);
    Shop.hud(); Game.save();
  },
  // ---------- Mia: Wegbeschreibung ----------
  dirAvail() { return S_met('mia') && S.vec.dir.day !== dayNum(); },
  dirTarget() { const id = VEC_DIR_ORDER[S.vec.dir.ok % VEC_DIR_ORDER.length]; return Object.assign({ id }, VEC_DIRS[id]); },
  dirPoint() {
    const D = this.dirTarget(), M = World.get('town');
    const it = D.bld ? M.inter.find(i => i.bld === D.bld && (i.kind === 'door' || i.kind === 'sign')) : M.inter.find(i => i.type === D.prop);
    if (it && Game.mapId === 'town') Game.hl = { x: it.x, y: (it.rect ? it.rect[1] : it.y - 20) - 2, t: 14 };
  },
  dirQ() { const D = this.dirTarget(), i = S.tmp.leg || 0; return i === 0 ? VL.dq0 : i === D.legs.length - 1 ? VL.dqL : VL.dq1; },
  dirOpts() {
    const L = this.dirTarget().legs[S.tmp.leg || 0];
    return shuffle([{ t: L.ok[0], d: L.ok[1], go: 'dok' }].concat(L.no.map(x => ({ t: x[0], d: x[1], go: 'dbad', fx: () => { S.tmp.bad = (S.tmp.bad || 0) + 1; } }))));
  },
  dirOk() { const L = this.dirTarget().legs[S.tmp.leg || 0]; return [VL.dOk[0] + cap(L.ok[2]) + '…', VL.dOk[1] + '(Mia wiederholt:) ' + L.ok[1]]; },
  dirNext() { const D = this.dirTarget(); S.tmp.leg = (S.tmp.leg || 0) + 1; return S.tmp.leg < D.legs.length ? 'dq' : 'ddone'; },
  dirDone() {
    const V = S.vec.dir, D = this.dirTarget(), n = Dlg.npc;
    V.ok++; V.n++; V.day = dayNum(); this.addPts('mia', 1);
    Dlg.after = () => { if (n && !n.hide) { n.walk = { pts: D.path.map(([x, y]) => [x * T + 8, y * T + 12]), i: 0, to: D }; n.soft = true; n.lost = false; n.ask = false; } UI.updateHud(); };
    Game.save();
  },
  // ---------- Kiosk ----------
  kPrep(it) { S.tmp.k = it.id; S.tmp.price = it.c; S.tmp.usted = this.formal('amparo'); S.tmp.tray = []; S.tmp.v = { total: eurosES(it.c), totalDe: fmtEUR(it.c) }; },
  kSold() {
    const id = S.tmp.k, V = S.vec;
    V.kiosk.buys++;
    if (id === 'periodico') { V.news.n++; V.news.day = dayNum(); Dlg.after = () => this.newsPanel(); }
    if (id === 'agua') { S.bag.push({ id: 'agua', q: 1, c: 100 }); Shop.hud(); }
    Game.save();
  },
  news(day = dayNum()) { return VEC_NEWS[((day % VEC_NEWS.length) + VEC_NEWS.length) % VEC_NEWS.length]; },
  dateES(d = new Date()) { return cap(DIAS_ES[d.getDay()]) + ', ' + d.getDate() + ' de ' + MESES_ES[d.getMonth()]; },
  newsPanel() {
    const w = Shop.word.bind(Shop), day = dayNum(), n1 = this.news(day), n2 = this.news(day + 5), t1 = this.wxSent(), t2 = this.wxSent(true);
    const p = (x, cls = '') => '<p class="' + cls + '">' + w(x[0]) + '<small>' + esc(x[1]) + '</small></p>';
    let h = '<div class="sh"><h2>' + w('La Voz del Barrio') + '</h2><span class="tag">Zeitung</span><button class="sb" data-close aria-label="Schließen">✕</button></div>';
    h += '<div class="news"><div class="nh">' + w('LA VOZ DEL BARRIO') + '<small>' + w(this.dateES()) + '</small></div>';
    h += '<h3>' + w('Noticia del día') + '</h3>' + p(n1, 'big') + p(n2);
    h += '<h3>' + w('El tiempo') + '</h3>' + p(t1) + p(t2);
    h += '<h3>' + w('Horarios') + '</h3>' + p(['El quiosco abre de siete a dos y de cinco a diez.', 'Der Kiosk ist von 7 bis 14 und von 17 bis 22 Uhr geöffnet.']) + p(['Andrés toca en la plaza de once a dos y desde las seis.', 'Andrés spielt auf der Plaza von 11 bis 14 Uhr und ab 18 Uhr.']);
    h += '</div><p class="hint">Jeden Tag gibt es neue Nachrichten. Tippe auf Wörter für die Übersetzung.</p>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
  },
  // ---------- Postkarten ----------
  postCheck() {
    const P = S.vec.post, t = dayNum();
    if (P.pending || P.day === t || !S.home.keys || !S_met('manuel')) return;
    const c = POSTCARDS.find(x => !P.got.includes(x.id) && S_met(x.from));
    if (!c) return;
    P.pending = c.id; P.day = t; Game.dirty = true;
  },
  postInject() {
    const M = Game.M; if (!M || M.id !== 'piso' || !S || !S.vec) return;
    M.ents = M.ents.filter(e => !e.vecPost); M.inter = M.inter.filter(i => i.vec !== 'post');
    if (!S.vec.post.pending) return;
    const x = 12 * T + 8, y = 13 * T + 12;
    const e = { kind: 'prop', vecPost: true, type: 'postalF', frames: [cached('postFloor', postOnFloorArt)], fps: 0, x, y, ax: 6, ay: 10, sy: -900, phase: 0 };
    M.ents.push(e);
    M.inter.push({ vec: 'post', kind: 'prop', es: 'una postal', de: 'eine Postkarte – gerade eingeworfen', verb: 'Leer', x, y: y - 4, rect: [x - 8, y - 12, 16, 13], reach: 1.6, tx: 12, ty: 13, fw: 1, ent: e });
  },
  interact(it) {
    if (it.vec === 'post') {
      if (!Game.inReach(it)) { Game.walkTo(it); return; }
      this.postPanel(S.vec.post.pending, true);
    }
  },
  postURL(m) { return cached('pcURL:' + m, () => { const a = postcardFront(m), c = mkCanvas(a.width * 3, a.height * 3); c.g.imageSmoothingEnabled = false; c.g.drawImage(a, 0, 0, a.width * 3, a.height * 3); return c.c.toDataURL(); }); },
  postPanel(id, fresh) {
    const c = POSTCARDS.find(x => x.id === id); if (!c) return;
    if (fresh) {
      const P = S.vec.post; P.pending = null;
      if (!P.got.includes(id)) { P.got.push(id); P.n++; S.home.store.push({ u: Home.uid(), id: 'postal', c: c.m }); }
      this.postInject(); Game.save();
    }
    const w = Shop.word.bind(Shop);
    let h = '<div class="sh"><h2>' + w('Una postal de ' + NPCS[c.from].name) + '</h2><span class="tag">' + c.lvl + '</span><button class="sb" data-close aria-label="Schließen">✕</button></div>';
    h += '<div class="pcard"><img class="pfront" alt="" src="' + this.postURL(c.m) + '"><div class="pback">' + c.p.map(l => '<p>' + w(fill(l[0])) + '<small>' + esc(fill(l[1])) + '</small></p>').join('') + '</div></div>';
    if (fresh) h += '<p class="hint">Die Postkarte liegt jetzt bei deinen Sachen – mit „Decorar" kannst du sie an die Wand hängen. Alle Postkarten findest du auch in der Libreta.</p>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs');
  },
  // ---------- Geschenke in die Wohnung ----------
  syncGifts() {
    if (!S || !S.home) return;
    const H = S.home; H.gifts = H.gifts || {};
    for (const [id, ok, de] of VEC_GIFTS) {
      let yes = false; try { yes = !!ok(); } catch (e) { }
      if (yes && !H.gifts[id]) { H.gifts[id] = true; H.store.push({ u: Home.uid(), id, c: '' }); setTimeout(() => UI.toast(de + ' liegt jetzt bei deinen Sachen (Decorar).'), 900); }
    }
    Game.dirty = true;
  },
  // ---------- Libreta de vecinos ----------
  facts(k) {
    if (VEC_TOPICS[k]) { const F = S.vec.f[k] || { topics: [] }; return VEC_TOPICS[k].filter(x => F.topics.includes(x.id)).map(x => x.fact); }
    return VEC_OLD[k] || [];
  },
  libreta(tab = 'vec') {
    this.libTab = tab;
    const w = Shop.word.bind(Shop), V = S.vec;
    let h = '<div class="sh"><h2>' + w('Libreta de vecinos') + '</h2><span class="tag">Nachbarn</span><button class="sb" data-close aria-label="Schließen">✕</button></div>';
    h += '<div class="ltabs">' + [['vec', 'Vecinos', 'Nachbarn'], ['tu', 'Sobre ti', 'Über dich'], ['post', 'Postales', 'Postkarten'], ['quiz', 'Quiz', 'Quiz']].concat((Vec.xtabs || []).filter(x => !x.show || x.show()).map(x => [x.k, x.es, x.de])).map(([k, es, de]) => '<button data-tab="' + k + '" aria-pressed="' + (tab === k) + '">' + es + '<small>' + de + '</small></button>').join('') + '</div><div class="lbody">';
    if (tab === 'vec') {
      const ids = VEC_NEW.concat(Object.keys(VEC_OLD)).filter(k => S_met(k));
      const left = VEC_NEW.filter(k => !S_met(k)).length;
      if (left) h += '<p class="hint">Noch nicht kennengelernt: ' + left + (left === 1 ? ' neuer Nachbar' : ' neue Nachbarn') + '. Sie sind nur zu bestimmten Uhrzeiten unterwegs – der gelbe „!" zeigt sie an.</p>';
      h += '<div class="lcards">' + ids.map(k => this.card(k)).join('') + '</div>';
    } else if (tab === 'tu') {
      const keys = Object.keys(V.me).filter(key => this.meEntry(key));
      h += '<p class="hint">Was deine Nachbarn über dich wissen. Sie erzählen es sich auch gegenseitig weiter …</p>';
      if (!keys.length) h += '<div class="empty">Noch nichts. Frag deine Nachbarn nach ihrem Leben – dann fragen sie auch dich.</div>';
      else h += '<div class="lme">' + keys.map(key => { const e = this.meEntry(key), by = NPCS[V.meBy[key]] ? NPCS[V.meBy[key]].name : 'Marta'; return '<p>' + w(fill(by + ' sabe que ' + tv(e[3], null, true) + '.')) + '<small>' + esc(fill(by + ' weiß, dass ' + tv(e[4], null, true) + '.')) + '</small></p>'; }).join('') + '</div>';
    } else if (tab === 'post') {
      if (!V.post.got.length) h += '<div class="empty">Noch keine Post. Sobald du Manuel, den Briefträger, kennst und eine Wohnung hast, liegt ab und zu eine Postkarte von deinen Nachbarn im Flur.</div>';
      else h += '<div class="lposts">' + V.post.got.map(id => { const c = POSTCARDS.find(x => x.id === id); return c ? '<button data-post="' + id + '"><img alt="" src="' + this.postURL(c.m) + '"><span>' + esc(NPCS[c.from].name) + '</span></button>' : ''; }).join('') + '</div>';
    } else if (tab === 'quiz') h += this.quizHTML();
    else { const X = (Vec.xtabs || []).find(x => x.k === tab); h += X ? X.html() : ''; }
    h += '</div>';
    const P = UI.panel(h); P.querySelector('.sheet').classList.add('libs', 'libreta');
    const XB = (Vec.xtabs || []).find(x => x.k === tab); if (XB && XB.bind) XB.bind(P);
    P.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => this.libreta(b.dataset.tab));
    P.querySelectorAll('[data-post]').forEach(b => b.onclick = () => this.postPanel(b.dataset.post, false));
    this.quizBind(P);
  },
  card(k) {
    const N = NPCS[k], w = Shop.word.bind(Shop), isNew = VEC_NEW.includes(k), F = S.vec.f[k] || { topics: [] };
    let h = '<div class="lcard"><img alt="" src="' + Game.portrait('npc:' + k, N.look) + '"><div class="li"><div class="ln"><b>' + esc(N.name) + '</b>' + (isNew ? this.hearts(k) : '') + (VEC_FORMAL[k] ? '<span class="tag">' + (F.tu ? 'tú' : 'usted') + '</span>' : '') + '</div>';
    h += '<small>' + esc(N.roleDe + ' · ' + N.place) + '</small>';
    for (const f of this.facts(k)) h += '<p>' + w(f[0]) + '<small>' + esc(f[1]) + '</small></p>';
    if (VEC_WHEN[k]) h += '<p class="when">' + w(VEC_WHEN[k][0]) + '<small>' + esc(VEC_WHEN[k][1]) + '</small></p>';
    if (isNew) { const left = VEC_TOPICS[k].length - F.topics.length; if (left) h += '<small class="more">Noch ' + left + (left === 1 ? ' Gesprächsthema' : ' Gesprächsthemen') + ' (eins pro Tag)</small>'; }
    return h + '</div></div>';
  },
  // ---------- Quiz ----------
  quizPool() { const out = []; for (const k of VEC_NEW) for (const tp of VEC_TOPICS[k]) if ((S.vec.f[k] || { topics: [] }).topics.includes(tp.id)) out.push([k, tp]); return out; },
  quizHTML() {
    const pool = this.quizPool(), Q = this.quiz, Z = S.vec.quiz;
    if (pool.length < 4) return '<div class="empty">Für das Quiz brauchst du mindestens vier Dinge, die du über deine Nachbarn weißt (du hast ' + pool.length + '). Frag sie nach ihrem Leben!</div>';
    if (!Q) return '<p>Wer ist das? Fünf Fragen über deine Nachbarn.' + (Z.best ? ' Bestes Ergebnis: <b>' + Z.best + '/5</b>.' : '') + '</p><div class="row"><button class="btn" data-qz="go">Empezar ▸<small>Anfangen</small></button></div>';
    if (Q.i >= Q.qs.length) return '<div class="qend"><b>' + Q.ok + '/5</b> ' + Shop.word(Q.ok === 5 ? '¡Perfecto!' : Q.ok >= 3 ? '¡Muy bien!' : '¡Casi!') + '</div><div class="row"><button class="btn" data-qz="go">Otra vez ▸<small>Nochmal</small></button></div>';
    const [k, tp] = Q.qs[Q.i], fb = Q.fb;
    let h = '<p class="qq">(' + (Q.i + 1) + '/5) ' + Shop.word(tp.qz[0]) + '<small>' + esc(tp.qz[1]) + '</small></p><div class="qopts">';
    h += Q.opts.map(o => '<button class="opt' + (fb ? (o === k ? ' right' : o === fb.pick ? ' wrong' : '') : '') + '" data-qa="' + o + '"' + (fb ? ' disabled' : '') + '>' + esc(NPCS[o].name) + '</button>').join('') + '</div>';
    if (fb) h += '<p class="' + (fb.pick === k ? 'qok' : 'qbad') + '">' + Shop.word(fb.pick === k ? '¡Correcto!' : 'No. Es ' + NPCS[k].name + '.') + ' ' + Shop.word(tp.fact[0]) + '<small>' + esc(tp.fact[1]) + '</small></p><div class="row"><button class="btn" data-qz="next">Weiter ▸</button></div>';
    return h;
  },
  quizBind(P) {
    P.querySelectorAll('[data-qz]').forEach(b => b.onclick = () => {
      if (b.dataset.qz === 'go') { const pool = shuffle(this.quizPool()).slice(0, 5); while (pool.length < 5) pool.push(pickOne(this.quizPool())); this.quiz = { qs: pool, i: 0, ok: 0, fb: null }; this.quizOpts(); }
      else { this.quiz.i++; this.quiz.fb = null; if (this.quiz.i < 5) this.quizOpts(); else { const Z = S.vec.quiz; Z.n++; Z.best = Math.max(Z.best, this.quiz.ok); Game.save(); } }
      this.libreta('quiz');
    });
    P.querySelectorAll('[data-qa]').forEach(b => b.onclick = () => {
      const Q = this.quiz, k = Q.qs[Q.i][0];
      Q.fb = { pick: b.dataset.qa }; if (b.dataset.qa === k) Q.ok++;
      this.libreta('quiz');
    });
    if (this.libTab !== 'quiz' && this.quiz && this.quiz.i >= 5) this.quiz = null;
  },
  quizOpts() { const Q = this.quiz, k = Q.qs[Q.i][0]; Q.opts = shuffle([k].concat(shuffle(VEC_NEW.filter(x => x !== k)).slice(0, 3))); },
  // ---------- Spielstand ----------
  migrate(o, s) {
    const v = o && typeof o === 'object' ? o : {}, d = Object.assign(vecState(), v);
    for (const k of ['me', 'meBy', 'f', 'gifts', 'asked']) d[k] = Object.assign({}, v[k] || {});
    for (const k of ['dir', 'post', 'news', 'kiosk', 'run', 'coins', 'quiz']) d[k] = Object.assign(vecState()[k], v[k] || {});
    d.favor = Object.assign(vecState().favor, v.favor || {}); d.favor.day = Object.assign({}, (v.favor && v.favor.day) || {});
    if (d.favor.cur && !VEC_FAVORS[d.favor.cur.from]) d.favor.cur = null;
    d.post.got = Array.isArray(d.post.got) ? d.post.got.filter(id => POSTCARDS.some(c => c.id === id)) : [];
    for (const k in d.f) d.f[k] = Object.assign({ pts: 0, day: 0, tday: 0, topics: [], tu: false, tuNo: 0 }, d.f[k]);
    const m = s && { Alemania: 'de', Austria: 'at', Suiza: 'ch' }[s.from];
    if (m && !d.me.from) { d.me.from = m; d.meBy.from = 'marta'; }
    return d;
  }
};

// ---------- Dialoge der neuen Nachbarn ----------
function vecDlg(k) {
  const nodes = Object.assign({}, VEC_INTRO[k], {
    hi: { fx: () => Vec.hiFx(k), s: () => Vec.hiS(k)[0], d: () => Vec.hiS(k)[1], opts: () => Vec.hiOpts(k) },
    rcr: { s: () => Vec.rcr()[0], d: () => Vec.rcr()[1], go: () => Vec.afterHi(k) },
    day: { s: VEC_DAYR[k][0], d: VEC_DAYR[k][1], go: () => Vec.afterHi(k) },
    wxr: { s: () => VEC_WXR[Vec.wx().k][0], d: () => VEC_WXR[Vec.wx().k][1], go: () => Vec.afterHi(k) },
    tired: { s: VL.tiredR[0], d: VL.tiredR[1], go: () => Vec.afterHi(k) },
    hub: { s: VEC_HUB[k][0], d: VEC_HUB[k][1], opts: () => Vec.hubOpts(k) },
    bye: { s: VEC_BYE[k][0], d: VEC_BYE[k][1], end: true },
    wx2: { s: () => VL.wxA[0] + lcFirst(Vec.wxSent(true)[0]), d: () => VL.wxA[1] + Vec.wxSent(true)[1], go: 'hub' },
    // Gesprächsthemen
    tq: {
      s: () => Vec.topic(k).ans[0], d: () => Vec.topic(k).ans[1], get g() { return S && S.tmp && S.tmp.tp ? Vec.topic(k).g : null; },
      fx: () => Vec.topicDone(k), go: () => Vec.topicNext(k),
      opts: () => { const tp = Vec.topic(k); return tp.opts ? tp.opts.map((o, i) => ({ t: o[0], d: o[1], go: 'tor', fx: () => { S.tmp.to = i; } })) : []; }
    },
    tor: { s: () => Vec.topic(k).opts[S.tmp.to || 0][2], d: () => Vec.topic(k).opts[S.tmp.to || 0][3], go: 'hub' },
    tb: {
      s: () => Vec.topic(k).back[0], d: () => Vec.topic(k).back[1],
      opts: () => { const tp = Vec.topic(k); return VEC_ME[tp.me].map(e => ({ t: e[1], d: e[2], go: 'tr', fx: () => Vec.meSet(tp.me, e[0], k) })); }
    },
    tr: { s: () => Vec.react(k)[0], d: () => Vec.react(k)[1], go: 'hub' },
    tk: { s: () => Vec.known(k)[0], d: () => Vec.known(k)[1], opts: [{ t: VL.exact[0], d: VL.exact[1], go: 'tr' }, { t: VL.notQuite[0], d: VL.notQuite[1], go: 'tb' }] },
    // Duzen
    tu0: { s: VL.tu0[0], d: VL.tu0[1], g: { tuteamos: 'wir duzen uns – von „tutearse"', mire: 'schauen Sie / hören Sie – Höflichkeitsform von „mirar"' }, opts: [{ t: VL.tuYes[0], d: VL.tuYes[1], go: 'tu1', fx: () => Vec.tuSet(k) }, { t: VL.tuNo[0], d: VL.tuNo[1], go: 'tuno', fx: () => { Vec.f(k).tuNo = dayNum(); } }] },
    tu1: { s: (VEC_TU1[k] || VL.favNoR)[0], d: (VEC_TU1[k] || VL.favNoR)[1], go: 'hub' },
    tuno: { s: VL.tuNoR[0], d: VL.tuNoR[1], go: 'hub' },
    // Gefallen
    fo: { s: () => (VEC_FAVORS[k] || {}).offer[0], d: () => (VEC_FAVORS[k] || {}).offer[1], opts: () => [{ t: VEC_FAVORS[k].yes[0], d: VEC_FAVORS[k].yes[1], go: 'fy', fx: () => Vec.favorStart(k) }, { t: VL.favNo[0], d: VL.favNo[1], go: 'fn' }] },
    fy: { s: () => VEC_FAVORS[k].ok[0], d: () => VEC_FAVORS[k].ok[1], end: true },
    fn: { s: VL.favNoR[0], d: VL.favNoR[1], go: 'hub' },
    fwait: { s: VL.favWaitR[0], d: VL.favWaitR[1], end: true },
    fcancel: { s: VL.favCancelR[0], d: VL.favCancelR[1], go: 'hub' },
    fgive: { s: () => (k === 'julia' ? VL.compraOk[0] + (S.tmp.gift ? ' ' + VL.giftJulia[0] : '') : VL.aguaOk[0]), d: () => (k === 'julia' ? VL.compraOk[1] + (S.tmp.gift ? ' ' + VL.giftJulia[1] : '') : VL.aguaOk[1]), speak: true, showDe: true, go: 'hub' }
  });
  if (k === 'andres') Object.assign(nodes, {
    coin: { s: VL.coinR[0], d: VL.coinR[1], go: 'hub' },
    gift: { s: VL.giftAndres[0], d: VL.giftAndres[1], fx: () => { S.vec.gifts.andres = true; Vec.syncGifts(); }, opts: [{ t: VL.giftThanks[0], d: VL.giftThanks[1], go: 'hub' }] }
  });
  if (k === 'sergio') nodes.runA = { s: VL.runR[0], d: VL.runR[1], end: true, fx: () => { Dlg.after = () => Vec.runStart(); } };
  if (k === 'amparo') Object.assign(nodes, {
    nw: { s: () => VL.newsA[0] + Vec.news()[0], d: () => VL.newsA[1] + Vec.news()[1], go: 'hub' },
    k0: { s: VL.k0[0], d: VL.k0[1], opts: () => KIOSK.map(it => ({ t: it.t[0], d: it.t[1], fx: () => Vec.kPrep(it), go: () => (S.money >= it.c ? 'k1' : 'kno') })).concat([{ t: VL.kNada[0], d: VL.kNada[1], go: 'hub' }]) },
    k1: { s: VL.k1[0], d: VL.k1[1], speak: true, pay: true, g: { son: 'das macht (beim Bezahlen) – von „ser"' } },
    payExact: { s: VL.kExact[0], d: VL.kExact[1], fx: () => Vec.kSold(), go: 'kb' },
    payChange: { s: VL.kChange[0], d: VL.kChange[1], g: { vuelta: 'das Wechselgeld', da: 'Sie geben – von „dar"', das: 'du gibst – von „dar"' }, fx: () => Vec.kSold(), go: 'kb' },
    payShort: { s: VL.kShort[0], d: VL.kShort[1], speak: true, pay: true, g: { faltan: 'es fehlen – von „faltar"' } },
    card: { s: VL.kCard[0], d: VL.kCard[1], fx: () => { Money.add(S.tmp.price); S.tmp.tray = []; S.tmp.card = false; }, pay: true, g: { efectivo: 'bar – „en efectivo" = in bar' } },
    kb: { s: () => VL['kb_' + S.tmp.k][0], d: () => VL['kb_' + S.tmp.k][1], end: true },
    kno: { s: VL.kNoMoney[0], d: VL.kNoMoney[1], end: true }
  });
  if (k === 'mia') Object.assign(nodes, {
    d0: { fx: () => { S.tmp.leg = 0; Vec.dirPoint(); if (Dlg.npc) Dlg.npc.dir = 1; }, s: () => '¡{name}! ¡Qué suerte! Me he perdido otra vez. ¿Sabes cómo se va ' + aES(Vec.dirTarget().es) + '?', d: () => '{name}! Was für ein Glück! Ich habe mich wieder verlaufen. Weißt du, wie man ' + Vec.dirTarget().de + ' kommt? (Der gelbe Pfeil zeigt dir, wo es ist. Mia schaut nach Westen.)', showDe: true, opts: [{ t: VL.dYes[0], d: VL.dYes[1], go: 'dq' }, { t: VL.dNo[0], d: VL.dNo[1], go: 'dno' }] },
    dq: { s: () => Vec.dirQ()[0], d: () => Vec.dirQ()[1], opts: () => Vec.dirOpts() },
    dbad: { s: VL.dBad[0], d: VL.dBad[1], go: 'dq' },
    dok: { s: () => Vec.dirOk()[0], d: () => Vec.dirOk()[1], go: () => Vec.dirNext() },
    ddone: { s: VL.dDone[0], d: VL.dDone[1], fx: () => Vec.dirDone(), end: true },
    dno: { s: VL.dNoR[0], d: VL.dNoR[1], end: true },
    walk: { s: () => { const n = Dlg.npc, D = n && n.walk && n.walk.to; return '¡Voy ' + aES(D ? D.es : 'la biblioteca') + '! ¡Gracias otra vez!'; }, d: () => { const n = Dlg.npc, D = n && n.walk && n.walk.to; return 'Ich gehe ' + (D ? D.de : 'zur Bibliothek') + '! Nochmal danke!'; }, end: true }
  });
  return {
    start: () => {
      Vec.cur = k; Vec.syncFrom();
      const n = Dlg.npc;
      if (!S_met(k)) return k === 'julia' && !(S.job && S.job.total) ? 'i0b' : 'i0';
      if (k === 'mia' && n && n.walk) return 'walk';
      if (k === 'mia' && n && n.lost && Vec.dirAvail()) return 'd0';
      return 'hi';
    },
    nodes
  };
}
for (const k of VEC_NEW) DIALOGS[k] = vecDlg(k);
// Abgeben bei einer dritten Person (Paket, Zeitung)
DIALOGS.vecDeliver = {
  start: () => (S.vec.favor.cur && S.vec.favor.cur.kind === 'paquete' ? 'p0' : 'n0'),
  nodes: {
    p0: { s: () => (Dlg.npc && S_met(Dlg.npc.id) ? VL.pk0 : VL.pk0u)[0], d: () => (Dlg.npc && S_met(Dlg.npc.id) ? VL.pk0 : VL.pk0u)[1], opts: [{ t: VL.pkGive[0], d: VL.pkGive[1], go: 'p1', fx: () => Vec.favorDeliver() }] },
    p1: { s: VL.pkThanks[0], d: VL.pkThanks[1], g: { molestias: 'die Mühe – „por las molestias" = für die Mühe' }, end: true },
    n0: { s: VL.np0[0], d: VL.np0[1], opts: [{ t: VL.npGive[0], d: VL.npGive[1], go: 'n1', fx: () => Vec.favorDeliver() }] },
    n1: { s: VL.npThanks[0], d: VL.npThanks[1], g: { molestias: 'die Mühe – „por las molestias" = für die Mühe' }, end: true }
  }
};

// ---------- Missionen ----------
QUESTS.mascota.next = 'saludos';
Object.assign(QUESTS, {
  saludos: { es: 'Saluda a tres vecinos nuevos.', de: 'Lerne drei neue Nachbarn kennen: Manuel, Amparo, Andrés, Julia, Sergio oder Mia. Jeder hat einen eigenen Tagesablauf – achte auf die Uhrzeit!', count: () => Math.min(3, VEC_NEW.filter(k => S_met(k)).length), total: 3, next: 'camino', doneDe: 'Das Viertel wird lebendig!' },
  camino: { es: 'Ayuda a Mia a encontrar el camino.', de: 'Mia, die Erasmus-Studentin, verläuft sich oft auf der Plaza de la Fuente. Erklär ihr den Weg.', count: () => Math.min(1, S.vec.dir.ok), total: 1, next: 'favor', doneDe: 'Mia hat es dank dir gefunden!' },
  favor: { es: 'Hazle un favor a un vecino.', de: 'Frag einen Nachbarn, ob er Hilfe braucht – zum Beispiel Julia, Andrés, Amparo oder Manuel.', count: () => Math.min(1, S.vec.favor.n), total: 1, next: 'tutear', doneDe: 'So hilft man sich im Viertel!' },
  tutear: { es: 'Tutéate con un vecino.', de: 'Manuel, Amparo und Julia siezen dich noch. Plaudert öfter miteinander, bis ihr euch duzen könnt („¿Nos tuteamos?").', count: () => (Object.values(S.vec.f).some(f => f.tu) ? 1 : 0), total: 1, next: 'libre', doneDe: '¡Ya os tuteáis! Ihr seid jetzt per Du.' }
});

// ---------- Anschlüsse an bestehende Teile ----------
if (typeof Dlg !== 'undefined' && typeof UI !== 'undefined') {
  // tú/usted in allen Dialogtexten
  const f0 = fill; fill = s => tv(f0(s));
  // neue Nachbarn kennenlernen
  const m0 = meet; meet = k => { const was = S_met(k); m0(k); if (!was && VEC_NEW.includes(k) && !S.vec.libHint) { S.vec.libHint = 1; setTimeout(() => UI.toast('Was du über deine Nachbarn erfährst, steht in der Libreta (Stadtkarte).'), 900); } };
  // Gespräch beginnen: aktuelle Figur merken, Paket oder Zeitung abgeben
  const ds = Dlg.start.bind(Dlg);
  Dlg.start = (key, npc) => {
    Vec.cur = npc ? npc.id : null;
    const F = S && S.vec && S.vec.favor.cur;
    if (npc && F && F.st === 'go' && F.to === npc.id && F.to !== F.from) key = 'vecDeliver';
    ds(key, npc);
  };
  // Wetter über der Stadt
  const rl = Render.lighting.bind(Render);
  Render.lighting = (b, M, ph, t, ox, oy) => { rl(b, M, ph, t, ox, oy); if (M.outdoor) Vec.weatherFx(b, M, ph, t, ox, oy, Render.bw, Render.bh); };
  // Karten: Tagesablauf sofort anwenden
  const wg = World.get;
  World.get = id => { const M = wg(id); if (!M._vec) { M._vec = true; Vec.apply(M, true); } return M; };
  // Wohnung neu aufgebaut → Postkarte wieder hinlegen
  const hr = Home.rebuild.bind(Home);
  Home.rebuild = () => { hr(); Vec.postInject(); };
  // Auftrag-Streifen
  const sh = Shop.hud.bind(Shop);
  Shop.hud = () => { sh(); Vec.task(); };
  const ui = UI.init.bind(UI);
  UI.init = () => {
    ui();
    $('#task').onclick = e => { if (!e.target.closest('.w')) Vec.taskClick(); };
    const w = $('#wx'); if (w) w.onclick = () => Vec.wxSay();
  };
  // Stadtkarte: Ziele, Erklärungen, Libreta-Knopf
  const mt = MapUI.targets.bind(MapUI);
  MapUI.targets = () => {
    const out = mt(), q = S.quest, M = World.get('town'), vis = k => { const n = M.npcs.find(x => x.id === k); return !!(n && !n.hide); };
    if (q === 'saludos') for (const k of VEC_NEW) if (!S_met(k) && vis(k)) out.push(['@' + k, 'Misión']);
    if (q === 'camino' && vis('mia')) out.push(['@mia', 'Misión']);
    if (q === 'favor' && !S.vec.favor.cur) { const k = ['julia', 'andres', 'amparo', 'manuel'].find(x => S_met(x) && vis(x)); if (k) out.push(['@' + k, 'Misión']); }
    if (q === 'tutear') { const k = ['amparo', 'julia', 'manuel'].filter(x => S_met(x) && vis(x)).sort((a, b) => Vec.f(b).pts - Vec.f(a).pts)[0]; if (k) out.push(['@' + k, 'Misión']); }
    const F = S.vec.favor.cur;
    if (F && F.kind === 'periodico') out.push(vis('ernesto') ? ['@ernesto', 'Favor'] : ['cafe', 'Favor']);
    if (F && (F.kind === 'compra' || F.kind === 'agua')) out.push(Vec.missing(F).length ? ['super', 'Favor'] : vis(F.from) ? ['@' + F.from, 'Favor'] : null);
    return out.filter(Boolean);
  };
  const wd = MapUI.whyDe.bind(MapUI);
  MapUI.whyDe = w => (w === 'Favor' ? (Vec.favorTask() || ['', ''])[1] : wd(w));
  const mo = MapUI.open.bind(MapUI);
  MapUI.open = () => {
    mo();
    const sh2 = $('#panel .sh'); if (!sh2 || !S) return;
    const b = document.createElement('button'); b.className = 'btn sec sm lbtn'; b.innerHTML = '<img alt="" src="' + vecIcon('libreta') + '">Libreta<small>Nachbarn</small>';
    b.onclick = () => Vec.libreta(); sh2.insertBefore(b, sh2.querySelector('[data-close]'));
  };
}

// Für die Wörterbuchprüfung: alle festen spanischen Texte dieses Blocks
Vec.texts = () => {
  const t = [], P = a => { if (a && typeof a[0] === 'string') t.push(a[0]); };
  const both = s => { t.push(tv(s, 'manuel'), tv(s, 'mia')); };
  for (const k in VEC_TOPICS) for (const x of VEC_TOPICS[k]) { P(x.ask); P(x.ans); P(x.fact); P(x.qz); P(x.back); (x.opts || []).forEach(o => t.push(o[0], o[2])); if (x.react) Object.values(x.react).forEach(P); }
  t.push('Perdona, está ocupado.');
  for (const k in VEC_ME) for (const e of VEC_ME[k]) { t.push(e[1], e[3], e[5]); for (const n of VEC_NEW) { t.push(VL.knownBy[0] + cap(e[3]) + ', ¿verdad? Me lo ha contado ' + NPCS[n].name + '.', NPCS[n].name + ' sabe que ' + e[3] + '.'); } t.push(VL.knownMe[0] + cap(e[3]) + ', ¿verdad?', 'Marta sabe que ' + e[3] + '.'); }
  for (const k in VEC_OLD) VEC_OLD[k].forEach(P);
  for (const k in VL) both(VL[k][0]);
  for (const k in VEC_WXT) { P(VEC_WXT[k]); P(VEC_WXR[k]); }
  for (const k in VEC_WX) { t.push(VEC_WX[k][0], VEC_WX[k][2], VL.wxA[0] + lcFirst(VEC_WX[k][2])); for (const tp in VEC_TEMP) t.push(VEC_WX[k][0] + ' ' + VEC_TEMP[tp][0]); }
  for (const x of [VEC_DAYR, VEC_HUB, VEC_BYE, VEC_TU1, VEC_WHEN]) for (const k in x) P(x[k]);
  VEC_LVL.forEach(P);
  for (const k in VEC_FAVORS) { const F = VEC_FAVORS[k]; for (const x of [F.offer, F.yes, F.ok, F.give]) if (x) both(x[0]); }
  for (const k in VEC_FAVOR_TASK) { t.push(VEC_FAVOR_TASK[k]({ from: 'julia', kind: k, need: [] })[0]); }
  t.push('Lleva el agua a Andrés.', 'Compra agua para Andrés.', 'Lleva la compra a Julia.', 'Compra leche y galletas para Julia.');
  for (const p of VEC_PARCELS) t.push(p[1], p[2]);
  t.push('DESTINATARIO', 'Remitente: Muebles y Envíos García, Sevilla', 'FRÁGIL', 'Corre con Sergio.', 'Carrera', 'Favor', 'Libreta', 'Libreta de vecinos', 'Vecinos', 'Sobre ti', 'Postales', 'Quiz', 'Empezar', 'Otra vez', '¡Perfecto!', '¡Muy bien!', '¡Casi!', '¡Correcto!', 'La Voz del Barrio', 'LA VOZ DEL BARRIO', 'Noticia del día', 'El tiempo', 'Horarios', 'El quiosco abre de siete a dos y de cinco a diez.', 'Andrés toca en la plaza de once a dos y desde las seis.', '¡Vamos! ¡No te quedes atrás!');
  for (const n of VEC_NEW.concat(Object.keys(VEC_OLD))) t.push('Un favor para ' + NPCS[n].name, 'Una postal de ' + NPCS[n].name, 'No. Es ' + NPCS[n].name + '.');
  for (const id in VEC_DIRS) {
    const D = VEC_DIRS[id];
    t.push('¡{name}! ¡Qué suerte! Me he perdido otra vez. ¿Sabes cómo se va ' + aES(D.es) + '?', '¡Voy ' + aES(D.es) + '! ¡Gracias otra vez!');
    for (const L of D.legs) { t.push(L.ok[0], VL.dOk[0] + cap(L.ok[2]) + '…'); L.no.forEach(P); }
  }
  for (const it of KIOSK) { P(it.t); t.push(it.es); }
  VEC_NEWS.forEach(n => { P(n); t.push(VL.newsA[0] + n[0], VL.newsA[0].replace('mire', 'mira') + n[0]); });
  DIAS_ES.forEach(d => MESES_ES.forEach(m => t.push(cap(d) + ', 1 de ' + m)));
  for (const c of POSTCARDS) c.p.forEach(P);
  for (const k in VEC_INTRO) for (const n of Object.values(VEC_INTRO[k])) { if (typeof n.s === 'string') both(n.s); (n.opts || []).forEach(o => both(o.t)); }
  for (let h = 0; h < 24; h++) for (const m of [0, 5, 10, 15, 20, 25, 30, 33, 35, 40, 45, 50, 55]) t.push(horaES({ getHours: () => h, getMinutes: () => m })[0]);
  // Erinnerungen (mit Beispieldaten)
  const S0 = S, keep = { pet: S0.pet, cine: S0.cine, job: S0.job, home: S0.home, lib: S0.lib, vec: S0.vec };
  S0.pet = { name: 'Luna', g: 'f' }; S0.cine = { last: FILMS[0].id }; S0.job = { total: 1 }; S0.home = Object.assign(homeState(), { keys: true, walk: { total: 1 } }); S0.lib = { read: { a: { ok: true } } }; S0.vec = vecState();
  for (const r of VEC_RECALL) {
    const jobs = r.id === 'job' ? VEC_ME.job.map(e => e[0]) : [null];
    for (const j of jobs) {
      if (j) S0.vec.me.job = j;
      for (const g of ['f', 'm']) { S0.pet.g = g; try { both(r.q()[0]); (typeof r.a === 'function' ? r.a() : r.a).forEach(x => both(x[0])); (typeof r.r === 'function' ? r.r() : r.r).forEach(x => both(x[0])); } catch (e) { } }
      for (const f of FILMS) { S0.cine.last = f.id; try { both(r.q()[0]); } catch (e) { } }
    }
  }
  Object.assign(S0, keep);
  return t;
};
