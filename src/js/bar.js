'use strict';
// =====================================================================
// Block 9: De marcha – Bar „El Farolillo" in der Calle de las Flores:
// Bestellen wie in Spanien (Tapa gratis, Runden, a medias, a escote),
// Freunde treffen, Anstoßen, Valeria aus Mexiko, Cultura-Karten
// =====================================================================

// ---------- Getränke, Raciones, Tapas ----------
// c: Preis in Cent · alc: mit Alkohol · cat: B Bier, V Wein, C Cocktail, S ohne Alkohol · fri: nur zur Noche mexicana (Freitag)
const BAR_DRINKS = {
  cana: { es: 'una caña', pl: 'cañas', de: 'ein kleines Bier vom Fass', c: 200, alc: 1, cat: 'B' },
  tercio: { es: 'un tercio', pl: 'tercios', de: 'eine Flasche Bier (ein Drittelliter)', c: 250, alc: 1, cat: 'B' },
  clara: { es: 'una clara', pl: 'claras', de: 'ein Radler (Bier mit Zitronenlimo)', c: 220, alc: 1, cat: 'B' },
  sin: { es: 'una sin', pl: 'sin', de: 'ein alkoholfreies Bier', c: 200, cat: 'BS' },
  tinto: { es: 'un tinto', pl: 'tintos', de: 'ein Glas Rotwein', c: 250, alc: 1, cat: 'V' },
  blanco: { es: 'un blanco', pl: 'blancos', de: 'ein Glas Weißwein', c: 250, alc: 1, cat: 'V' },
  tintoVerano: { es: 'un tinto de verano', pl: 'tintos de verano', de: 'ein Tinto de verano (Rotwein mit Limo)', c: 250, alc: 1, cat: 'V' },
  vermut: { es: 'un vermut', pl: 'vermuts', de: 'ein Wermut', c: 250, alc: 1, cat: 'V' },
  mojito: { es: 'un mojito', pl: 'mojitos', de: 'ein Mojito', c: 600, alc: 1, cat: 'C' },
  gintonic: { es: 'un gin-tonic', pl: 'gin-tonics', de: 'ein Gin Tonic', c: 700, alc: 1, cat: 'C' },
  margarita: { es: 'una margarita', pl: 'margaritas', de: 'eine Margarita (mexikanischer Cocktail mit Tequila)', c: 650, alc: 1, cat: 'C', fri: true },
  mojitoSin: { es: 'un mojito sin alcohol', pl: 'mojitos sin alcohol', de: 'ein alkoholfreier Mojito', c: 500, cat: 'C' },
  sanfran: { es: 'un San Francisco', pl: 'San Franciscos', de: 'ein San Francisco (alkoholfreier Fruchtcocktail)', c: 450, cat: 'C' },
  mosto: { es: 'un mosto', pl: 'mostos', de: 'ein Traubensaft', c: 180, cat: 'S' },
  refresco: { es: 'un refresco de limón', pl: 'refrescos de limón', de: 'eine Zitronenlimo', c: 200, cat: 'S' },
  zumo: { es: 'un zumo de naranja', pl: 'zumos de naranja', de: 'ein Orangensaft', c: 250, cat: 'S' },
  agua: { es: 'un agua con gas', pl: 'aguas con gas', de: 'ein Sprudelwasser', c: 150, cat: 'S' },
  jamaica: { es: 'un agua de jamaica', pl: 'aguas de jamaica', de: 'ein Agua de jamaica (mexikanischer Hibiskus-Eistee)', c: 250, cat: 'S', fri: true },
  horchata: { es: 'una horchata', pl: 'horchatas', de: 'eine Horchata (süßes Getränk aus Reis oder Erdmandeln)', c: 250, cat: 'S', fri: true }
};
const BAR_RACIONES = {
  bravas: { es: 'una de bravas', de: 'eine Portion Patatas bravas (Kartoffeln mit scharfer Soße)', c: 550 },
  croquetas: { es: 'una de croquetas', de: 'eine Portion Kroketten', c: 650 },
  calamares: { es: 'una de calamares', de: 'eine Portion frittierte Tintenfischringe', c: 800 },
  tortilla: { es: 'una de tortilla', de: 'eine Portion Tortilla (Kartoffelomelett)', c: 450 }
};
const BAR_TAPAS = {
  aceitunas: ['unas aceitunas', 'ein paar Oliven'], tortilla: ['un pincho de tortilla', 'ein Stück Tortilla'],
  croquetas: ['unas croquetas', 'ein paar Kroketten'], patatas: ['unas patatas fritas', 'ein paar Kartoffelchips'],
  ensaladilla: ['un poco de ensaladilla rusa', 'ein bisschen russischer Salat (Kartoffelsalat mit Thunfisch)'], boquerones: ['unos boquerones en vinagre', 'eingelegte Sardellen'],
  pimientos: ['unos pimientos de Padrón. ¡Unos pican y otros no!', 'Padrón-Paprika. Manche sind scharf, manche nicht!'], chorizo: ['un poco de chorizo', 'ein bisschen Chorizo (Paprikawurst)'],
  queso: ['un poco de queso manchego', 'ein bisschen Manchego-Käse'], jamon: ['un montadito de jamón', 'ein Brötchen mit Schinken'],
  nachos: ['unos nachos con guacamole', 'Nachos mit Guacamole'], taco: ['un taquito de pollo', 'ein kleiner Hähnchen-Taco']
};
const BAR_TAPA_ORDER = ['aceitunas', 'tortilla', 'croquetas', 'patatas', 'ensaladilla', 'boquerones', 'pimientos', 'chorizo', 'queso', 'jamon'];
// Was die Freunde trinken: 1. Runde, 2. Runde (ab der 3. Runde: Wasser)
const BAR_LIKES = {
  manuel: ['vermut', 'tinto'], amparo: ['blanco', 'mosto'], andres: ['cana', 'clara'], julia: ['tintoVerano', 'zumo'],
  sergio: ['sin', 'agua'], mia: ['mojito', 'refresco'], valeria: ['margarita', 'jamaica']
};
const BAR_G = { manuel: 'm', amparo: 'f', andres: 'm', julia: 'f', sergio: 'm', mia: 'f', valeria: 'f', lola: 'f' };
const BAR_GUESTS = ['manuel', 'amparo', 'andres', 'julia', 'sergio', 'mia', 'valeria'];
const BAR_GROUP_SPOTS = [{ at: [3, 10], dir: 3 }, { at: [5, 10], dir: 1 }, { at: [4, 11], dir: 2 }];
// Gäste: an der Theke, auf Stühlen, an den Fässern · Fiesta: Tanzpaare
const BAR_SLOTS = [{ at: [1, 7], dir: 2 }, { chair: [1, 11] }, { chair: [2, 11] }, { at: [8, 7], dir: 2 }, { at: [12, 12], dir: 3 }, { at: [14, 12], dir: 1 }, { chair: [6, 11] }, { chair: [7, 11] }, { at: [16, 12], dir: 3 }, { at: [18, 12], dir: 1 }];
const BAR_DANCE_SPOTS = [[12, 7, 3], [13, 7, 1], [17, 7, 3], [18, 7, 1], [12, 10, 3], [13, 10, 1], [17, 10, 3], [18, 10, 1]];
const BAR_CLI = [['Rocío', 'f'], ['Pepe', 'm'], ['Maite', 'f'], ['Toni', 'm'], ['Nuria', 'f'], ['Quique', 'm'], ['Charo', 'f'], ['Dani', 'm'], ['Elena', 'f'], ['Jorge', 'm']];
const ceil10 = c => Math.ceil(c / 10) * 10;
const bpron = k => (BAR_G[k] === 'f' ? 'ella' : 'él');

// ---------- Trinksprüche ----------
const BAR_OCC = {
  gen: { intro: ['¡Venga! ¿Brindamos?', 'Los! Stoßen wir an?'], ok: ['¡Salud!', '¡Chinchín!', '¡Por nosotros!'], no: ['¡Que aproveche!', '¡Jesús!', '¡Buen viaje!'] },
  cumple: { intro: ['¿Sabes qué? ¡Hoy es mi cumpleaños! ¿Brindamos?', 'Weißt du was? Heute ist mein Geburtstag! Stoßen wir an?'], ok: ['¡Feliz cumpleaños! ¡Por ti!'], no: ['¡Que te mejores!', '¡Que aproveche!', '¡Buen viaje!'] },
  exito: { ok: ['¡Enhorabuena! ¡Por ti!'], no: ['¡Lo siento mucho!', '¡Que descanses!', '¡Jesús!'] },
  despedida: { intro: ['La semana que viene me voy unos días a Alemania. ¡Brindemos!', 'Nächste Woche fahre ich ein paar Tage nach Deutschland. Lass uns anstoßen!'], ok: ['¡Por ti! ¡Buen viaje!'], no: ['¡Bienvenida!', '¡Que aproveche!', '¡Feliz cumpleaños!'] }
};
const BAR_NEWS = {
  manuel: ['¡Tengo una noticia! En diciembre me jubilo. ¡Treinta años de cartero!', 'Ich habe Neuigkeiten! Im Dezember gehe ich in Rente. Dreißig Jahre Briefträger!'],
  amparo: ['¡Tengo una noticia! ¡Mi nieta ha tenido un bebé! ¡Soy bisabuela!', 'Ich habe Neuigkeiten! Meine Enkelin hat ein Baby bekommen! Ich bin Urgroßmutter!'],
  andres: ['¡Tengo una noticia! ¡Me han llamado para tocar en un festival!', 'Ich habe Neuigkeiten! Ich soll auf einem Festival spielen!'],
  julia: ['¡Tengo una noticia! ¡Por fin tengo vacaciones la semana que viene!', 'Ich habe Neuigkeiten! Nächste Woche habe ich endlich Urlaub!'],
  sergio: ['¡Tengo una noticia! ¡He ganado la carrera del barrio!', 'Ich habe Neuigkeiten! Ich habe den Lauf im Viertel gewonnen!'],
  mia: ['¡Tengo una noticia! ¡He aprobado el examen de español!', 'Ich habe Neuigkeiten! Ich habe die Spanischprüfung bestanden!'],
  valeria: ['¡Tengo una noticia! ¡Ya tengo veinte alumnos en la clase de salsa!', 'Ich habe Neuigkeiten! Ich habe schon zwanzig Schüler im Salsakurs!']
};
// Warum ein Spruch nicht passt
const BAR_TNO = {
  '¡Que aproveche!': ['¡Ja, ja! «¡Que aproveche!» se dice cuando alguien come. Para brindar no.', 'Haha! „¡Que aproveche!" sagt man, wenn jemand isst (Guten Appetit). Zum Anstoßen nicht.'],
  '¡Jesús!': ['¿«¡Jesús!»? ¡Pero si no he estornudado! ¡Ja, ja!', '„¡Jesús!"? Aber ich habe doch gar nicht geniest! Haha! („¡Jesús!" = Gesundheit!)'],
  '¡Buen viaje!': ['¿«¡Buen viaje!»? ¡Pero si no me voy a ningún sitio!', '„Gute Reise"? Ich fahre doch nirgendwohin!'],
  '¡Que te mejores!': ['¿«¡Que te mejores!»? ¡Pero si no estoy enferm[o|a]!', '„Gute Besserung"? Ich bin doch nicht krank!'],
  '¡Lo siento mucho!': ['¿«Lo siento»? ¡Pero si es una buena noticia!', '„Das tut mir leid"? Aber das ist doch eine gute Nachricht!'],
  '¡Que descanses!': ['¿«¡Que descanses!»? ¡Pero si todavía no me voy a dormir!', '„Schlaf gut"? Ich gehe doch noch nicht schlafen!'],
  '¡Bienvenida!': ['¿«¡Bienvenida!»? ¡Pero si me voy, no llego!', '„Willkommen"? Aber ich fahre doch weg und komme nicht an!'],
  '¡Feliz cumpleaños!': ['¡Pero si hoy no es mi cumpleaños!', 'Aber heute ist doch nicht mein Geburtstag!']
};
// Mexikanisch anstoßen: Valeria ruft, du machst die Bewegung
const BAR_MX_STEPS = [['¡Arriba!', 'Hoch!', 0], ['¡Abajo!', 'Runter!', 1], ['¡Al centro!', 'In die Mitte!', 2], ['¡Y pa\' dentro!', 'Und rein damit!', 3]];
const BAR_MX_MOVES = [['Subo el vaso.', 'Ich hebe das Glas.'], ['Bajo el vaso.', 'Ich senke das Glas.'], ['Juntamos los vasos en el centro.', 'Wir halten die Gläser in der Mitte zusammen.'], ['Bebo un trago.', 'Ich trinke einen Schluck.']];
// Spanien ↔ Mexiko: [España, México, Deutsch]
const BAR_MX = [
  ['vale', 'sale', 'okay'], ['el móvil', 'el celular', 'das Handy'], ['el coche', 'el carro', 'das Auto'], ['el zumo', 'el jugo', 'der Saft'],
  ['la pajita', 'el popote', 'der Strohhalm'], ['¡qué guay!', '¡qué padre!', 'wie cool!'], ['¿qué tal?', '¿qué onda?', 'wie geht\'s?'], ['vosotros', 'ustedes', 'ihr'],
  ['el ordenador', 'la computadora', 'der Computer'], ['conducir', 'manejar', 'Auto fahren'], ['las gafas', 'los lentes', 'die Brille'], ['la patata', 'la papa', 'die Kartoffel'],
  ['el piso', 'el departamento', 'die Wohnung'], ['la tapa', 'la botana', 'der Snack zum Getränk'], ['la discoteca', 'el antro', 'der Club, die Disko'], ['ahora', 'ahorita', 'jetzt, gleich'],
  ['¿perdona?', '¿mande?', 'wie bitte?'], ['el cacahuete', 'el cacahuate', 'die Erdnuss'], ['el autobús', 'el camión', 'der Bus'], ['cada uno', 'cada quien', 'jeder (für sich)']
];

// ---------- Cultura: Spanien und Mexiko ----------
const BAR_CULT = [
  { id: 'tapas', t: ['La tapa', 'Die Tapa'], es: ['En muchos bares de España, con cada bebida te ponen una tapa gratis: unas aceitunas, un poco de tortilla…', 'In vielen Bars in Spanien bekommt man zu jedem Getränk eine Tapa gratis: ein paar Oliven, ein Stück Tortilla …'], mx: ['En México se dice «botana». En algunas cantinas, la botana también es gratis con la bebida.', 'In Mexiko sagt man „botana". In manchen Cantinas gibt es die Botana zum Getränk auch gratis.'], how: 'Bestell bei Lola etwas zu trinken.' },
  { id: 'cena', t: ['Cenar tarde', 'Spät zu Abend essen'], es: ['En España se cena tarde, entre las nueve y las once. Antes, mucha gente toma algo en un bar.', 'In Spanien isst man spät zu Abend, zwischen 21 und 23 Uhr. Vorher trinken viele noch etwas in einer Bar.'], mx: ['En México la comida fuerte es «la comida», entre las dos y las cuatro. La cena es más ligera.', 'In Mexiko ist die Hauptmahlzeit „la comida" zwischen 14 und 16 Uhr. Das Abendessen ist leichter.'], how: 'Bestell eine Ración zum Teilen.' },
  { id: 'salir', t: ['Salir de noche', 'Ausgehen'], es: ['En España se sale tarde: a las diez se cena, a las doce se va a un bar y la discoteca empieza después de la una. Se dice «salir de marcha» o «salir de fiesta».', 'In Spanien geht man spät aus: um 22 Uhr Abendessen, um Mitternacht in eine Bar, die Disko beginnt nach 1 Uhr. Man sagt „salir de marcha" oder „salir de fiesta".'], mx: ['En México se dice «ir al antro» (a la discoteca) o «salir de fiesta». ¡También se sale tarde!', 'In Mexiko sagt man „ir al antro" (in den Club gehen) oder „salir de fiesta". Auch dort geht man spät aus!'], how: 'Sei nach 22 Uhr im Farolillo.' },
  { id: 'saludar', t: ['Dos besos', 'Zwei Küsschen'], es: ['En España, entre amigos, se dan dos besos (primero en la mejilla derecha). Entre chicos, normalmente un abrazo o la mano.', 'In Spanien gibt man sich unter Freunden zwei Küsschen (zuerst auf die rechte Wange). Unter Männern meist eine Umarmung oder die Hand.'], mx: ['En México es solo un beso, en la mejilla derecha. ¡Y los abrazos son muy importantes!', 'In Mexiko gibt es nur ein Küsschen, auf die rechte Wange. Und Umarmungen sind sehr wichtig!'], how: 'Begrüße eine Freundin oder einen Freund in der Bar.' },
  { id: 'rondas', t: ['Pagar rondas', 'Runden bezahlen'], es: ['Entre amigos se pagan rondas: «Esta ronda la pago yo» y la próxima, otra persona. También se paga «a medias» (entre dos) o «a escote» (todos lo mismo).', 'Unter Freunden zahlt man Runden: „Diese Runde zahle ich", die nächste jemand anderes. Oder man teilt: „a medias" (zu zweit halbe-halbe) oder „a escote" (alle gleich viel).'], mx: ['En México es normal que «cada quien pague lo suyo». Para juntar dinero entre todos se hace «una vaquita».', 'In Mexiko zahlt oft „jeder das Seine". Wenn alle zusammenlegen, macht man „una vaquita" (ein Kühlein).'], how: 'Bezahl eine Runde mit Freunden.' },
  { id: 'brindar', t: ['Brindar', 'Anstoßen'], es: ['Al brindar, hay que mirar a los ojos. Si no, dicen que son siete años de mala suerte. ¡Y con agua no se brinda!', 'Beim Anstoßen schaut man sich in die Augen. Sonst, so sagt man, gibt es sieben Jahre Pech. Und mit Wasser stößt man nicht an!'], mx: ['En México se brinda con «¡Salud, dinero y amor!» o con «¡Arriba, abajo, al centro y pa\' dentro!».', 'In Mexiko stößt man mit „Gesundheit, Geld und Liebe!" an – oder mit „Hoch, runter, in die Mitte und rein damit!".'], how: 'Stoß mit jemandem an.' },
  { id: 'francesa', t: ['Irse a la francesa', 'Sich französisch verabschieden'], es: ['«Irse a la francesa» es irse sin decir adiós. En España despedirse lleva tiempo: «Bueno, me voy»… ¡y media hora después todavía estás allí!', '„Irse a la francesa" heißt: gehen, ohne Tschüss zu sagen. In Spanien dauert das Verabschieden: „Also, ich gehe" … und eine halbe Stunde später bist du immer noch da!'], mx: ['En México también se dice así. Y la despedida también es larga: «Ya me voy»… «¡Ándale, la última!».', 'In Mexiko sagt man das auch. Und auch dort dauert der Abschied: „Ich gehe jetzt" … „Komm schon, noch einen letzten!".'], how: 'Verabschiede dich von deinen Freunden – oder eben nicht …' },
  { id: 'propina', t: ['La propina', 'Das Trinkgeld'], es: ['En España la propina no es obligatoria. En un bar se dejan unas monedas o se dice «quédate con la vuelta».', 'In Spanien ist Trinkgeld keine Pflicht. In einer Bar lässt man ein paar Münzen liegen oder sagt „quédate con la vuelta" (stimmt so).'], mx: ['En México la propina es importante: entre el diez y el quince por ciento.', 'In Mexiko ist Trinkgeld wichtig: zehn bis fünfzehn Prozent.'], how: 'Gib Lola Trinkgeld.' },
  { id: 'vosotros', t: ['Vosotros y ustedes', '„Vosotros" und „ustedes"'], es: ['En España, a los amigos se les dice «vosotros»: «¿Qué queréis tomar?».', 'In Spanien sagt man zu mehreren Freunden „vosotros": „Was wollt ihr trinken?"'], mx: ['En México y en toda Latinoamérica se dice «ustedes» a todos: «¿Qué quieren tomar?».', 'In Mexiko und ganz Lateinamerika sagt man zu allen „ustedes": „¿Qué quieren tomar?"'], how: 'Frag zwei Freunde gleichzeitig, was sie trinken wollen.' },
  { id: 'vermut', t: ['La hora del vermut', 'Die Wermut-Stunde'], es: ['Los domingos a mediodía, antes de comer, se toma un vermut con aceitunas y patatas fritas. Se llama «la hora del vermut».', 'Sonntags mittags, vor dem Essen, trinkt man einen Wermut mit Oliven und Chips. Das nennt man „la hora del vermut".'], mx: ['En México, el domingo es el día de la comida familiar. Antes de comer, a veces se toma una botana.', 'In Mexiko ist der Sonntag der Tag des Familienessens. Davor gibt es manchmal eine Botana.'], how: 'Trink einen Wermut – am besten sonntags mittags.' }
];

// ---------- feste Sätze ----------
const BL = {
  closed: ['El Farolillo está cerrado. Abre a las doce del mediodía.', 'Das Farolillo ist geschlossen. Es öffnet um 12 Uhr mittags.', 'Öffnungszeiten: 12–2 Uhr (Freitag und Samstag bis 3 Uhr). Tipp: In den Optionen kannst du die Tageszeit umstellen.'],
  noPay: ['¡Eh! ¡Que te vas sin pagar!', 'He! Du gehst ja, ohne zu bezahlen!', 'Lola ruft dir nach. Sag ihr „¿Me cobras?" (Kann ich zahlen?).'],
  hubS: ['¿Qué te pongo?', 'Was darf\'s sein? (wörtlich: Was stelle ich dir hin?)'],
  hubG: ['¿Qué os pongo?', 'Was darf\'s für euch sein?'],
  hubLim: ['¿Qué te pongo? Ya llevas tres, ¿eh? ¿Qué tal algo sin alcohol?', 'Was darf\'s sein? Du hast schon drei, hm? Wie wäre es mit etwas ohne Alkohol?'],
  gw: ['¡Hola! ¿Qué vais a tomar?', 'Hallo! Was nehmt ihr?'],
  gwOk: ['Un momento, ahora te digo.', 'Moment, ich sag dir gleich Bescheid.'],
  gw2: ['¡Vale! Pregúntales qué quieren y vuelve.', 'Okay! Frag sie, was sie wollen, und komm zurück.'],
  catB: ['Una cerveza.', 'Ein Bier.'], catV: ['Un vino o un vermut.', 'Einen Wein oder einen Wermut.'], catC: ['Un cóctel.', 'Einen Cocktail.'], catS: ['Algo sin alcohol.', 'Etwas ohne Alkohol.'], catR: ['Una ración para picar.', 'Eine Portion zum Knabbern.'],
  siempre: ['Lo de siempre, Lola.', 'Das Übliche, Lola.'], cobrar: ['¿Me cobras?', 'Kann ich zahlen? (wörtlich: Kassierst du bei mir ab?)'], nada: ['Nada, gracias.', 'Nichts, danke.'], other: ['Mejor otra cosa.', 'Lieber etwas anderes.'],
  nadaR: ['¡Vale! Si quieres algo, aquí estoy.', 'Okay! Wenn du etwas willst, ich bin hier.'],
  sB: ['¿Caña, tercio o clara? También tengo cerveza sin alcohol.', 'Caña (kleines Bier vom Fass), Tercio (Flasche) oder Clara (Radler)? Alkoholfreies Bier habe ich auch.'],
  sV: ['Tengo tinto, blanco, tinto de verano y vermut de grifo.', 'Ich habe Rotwein, Weißwein, Tinto de verano und Wermut vom Fass.'],
  sR: ['De raciones tengo bravas, croquetas, calamares y tortilla. Están en la pizarra.', 'An Portionen habe ich Bravas, Kroketten, Calamares und Tortilla. Sie stehen auf der Tafel.'],
  march: ['¡Marchando!', 'Kommt sofort!'],
  p0: ['¿Te lo cobro ya o te lo apunto?', 'Soll ich gleich kassieren oder schreibe ich es dir auf?'],
  payNow: ['Te pago ya.', 'Ich zahle gleich.'], apunta: ['Apúntamelo, por favor.', 'Schreib es mir bitte auf.'],
  apuntaR: ['¡Hecho! Te lo apunto. Me pagas antes de irte, ¿eh?', 'Erledigt! Ich schreibe es auf. Du zahlst, bevor du gehst, ja?'],
  payExact: ['¡Justo! Gracias.', 'Passt genau! Danke.'],
  payChange: ['Gracias. Aquí tienes la vuelta: {change}.', 'Danke. Hier ist dein Wechselgeld: {changeDe}.'],
  payShort: ['Faltan {missing}.', 'Es fehlen {missingDe}.'],
  tipQ: ['Quédate con la vuelta.', 'Stimmt so. (wörtlich: Behalte das Wechselgeld.)'], thanks: ['¡Gracias, Lola!', 'Danke, Lola!'],
  tipR: ['¡Uy, muchas gracias, cariño!', 'Oh, vielen Dank, Schätzchen!'],
  cardNo: ['Lo siento, con tarjeta solo a partir de cinco euros. ¿Me lo das en efectivo?', 'Tut mir leid, mit Karte erst ab fünf Euro. Gibst du es mir bar?'],
  cardOk: ['Vale, con tarjeta. Acerca la tarjeta… ¡Listo!', 'Okay, mit Karte. Halte die Karte hin … Fertig!'],
  afterR: ['¡Que aproveche!', 'Lass es dir schmecken!'], afterT: ['¡Gracias! ¡Hasta la próxima!', 'Danke! Bis zum nächsten Mal!'],
  pg: ['¿Cómo lo hacéis?', 'Wie macht ihr das?'],
  pgMe: ['Esta ronda la pago yo.', 'Diese Runde zahle ich.'], pgMed: ['¿Pagamos a medias?', 'Zahlen wir halbe-halbe?'], pgEsc: ['Pagamos a escote.', 'Wir teilen durch alle.'], pgSuyo: ['Cada uno lo suyo.', 'Jeder zahlt seins.'],
  pgThanks: ['¡Gracias! La próxima la pago yo.', 'Danke! Die nächste zahle ich.'], pgThanksR: ['¡Así me gusta! ¡Que aproveche!', 'So mag ich das! Lasst es euch schmecken!'],
  medR: ['Vale, a medias: {share} cada uno.', 'Okay, halbe-halbe: {shareDe} pro Person.'], escR: ['Vale, a escote: {share} cada uno.', 'Okay, durch alle geteilt: {shareDe} pro Person.'],
  suyoR: ['Vale. Lo tuyo son {share}.', 'Okay. Deins macht {shareDe}.'],
  // Freunde in der Bar
  wishQ: ['¿Qué quieres tomar?', 'Was möchtest du trinken?'], wishQ2: ['¿Qué queréis tomar?', 'Was wollt ihr trinken?'],
  toastQ: ['¡Vamos a brindar!', 'Lass uns anstoßen!'], mxQ: ['¿Cómo se brinda en México?', 'Wie stößt man in Mexiko an?'], mwQ: ['Enséñame palabras de México.', 'Bring mir Wörter aus Mexiko bei.'],
  danceQ: ['¿Bailamos?', 'Tanzen wir?'], weekQ: ['¿Qué tal la semana?', 'Wie war die Woche?'], otraQ: ['¿Otra ronda?', 'Noch eine Runde?'], byeQ: ['Me voy ya, que es tarde.', 'Ich gehe jetzt, es ist spät.'],
  claseQ: ['¿Puedo apuntarme a la clase?', 'Kann ich beim Kurs mitmachen?'],
  eyes: ['Te miro a los ojos.', 'Ich schaue dir in die Augen.'], cups: ['Miro las copas.', 'Ich schaue auf die Gläser.'],
  eyesOk: ['¡Muy bien! En España, si no miras a los ojos al brindar… ¡siete años de mala suerte! ¡Ja, ja!', 'Sehr gut! In Spanien gilt: Wer beim Anstoßen nicht in die Augen schaut … sieben Jahre Pech! Haha!'],
  eyesNo: ['¡No, no! ¡A los ojos! Si no, dicen que son siete años de mala suerte. Venga, otra vez: ¡salud!', 'Nein, nein! In die Augen! Sonst gibt es angeblich sieben Jahre Pech. Los, noch mal: Prost!'],
  toastOk: ['¡Eso! Pero mírame a los ojos, ¿eh?', 'Genau! Aber schau mir in die Augen, ja?'],
  water: ['¿Con agua? ¡Uy, dicen que brindar con agua trae mala suerte! Bueno, da igual. ¡Brindamos igual!', 'Mit Wasser? Oh, man sagt, mit Wasser anstoßen bringt Unglück! Na, egal. Wir stoßen trotzdem an!'],
  noDrink: ['¿Brindar sin nada? ¡Primero pide algo a Lola!', 'Anstoßen ohne etwas? Bestell erst etwas bei Lola!'],
  danceNo: ['¿Sin música? Pon algo en la gramola y bailamos.', 'Ohne Musik? Wirf etwas in die Musikbox, dann tanzen wir.'],
  danceGo: ['¡Vamos! ¡A la pista!', 'Los! Auf die Tanzfläche!'],
  otra1: ['¡Venga, otra! Ve a la barra, que yo guardo el sitio.', 'Klar, noch eine! Geh du zur Theke, ich halte den Platz frei.'],
  otraFood: ['¡Venga! Pero pedimos algo de comer, ¿no? ¿Unas bravas?', 'Klar! Aber wir bestellen etwas zu essen, oder? Ein paar Bravas?'],
  by0: ['¿Ya te vas? ¡Venga, quédate a la última!', 'Du gehst schon? Komm, bleib noch auf einen letzten!'],
  by0b: ['Vale, ya es tarde, sí. ¡Me lo he pasado genial!', 'Okay, es ist wirklich spät. Es war super!'],
  byLast: ['Venga, vale. ¡La última!', 'Na gut. Der letzte!'], byNo: ['No, de verdad, que mañana madrugo.', 'Nein, wirklich, ich muss morgen früh raus.'], byMe2: ['¡Yo también! ¡Hasta pronto!', 'Ich auch! Bis bald!'],
  by1: ['¡Eso! Pide otra, que esta ronda la pago yo.', 'So ist\'s recht! Bestell noch eine, diese Runde zahle ich.'],
  by2: ['¡Un beso, {name}! ¡Hasta pronto!', 'Ein Küsschen, {name}! Bis bald!'],
  byeX: ['¡Hasta luego!', 'Bis später!'], byeXR: ['¡Hasta luego, {name}! ¡Pásalo bien!', 'Bis später, {name}! Viel Spaß!'],
  greet: ['¡{name}! ¡Qué bien verte por aquí!', '{name}! Schön, dich hier zu sehen!'],
  gKiss2: ['Le doy dos besos.', 'Ich gebe zwei Küsschen.'], gKiss1: ['Le doy un beso.', 'Ich gebe ein Küsschen.'], gHug: ['Le doy un abrazo.', 'Ich umarme sie/ihn.'], gHand: ['Le doy la mano.', 'Ich gebe die Hand.'],
  live: ['¡{name}! ¡Qué bien que has venido! Esta noche toco cumbias y rumbas. ¿Bailas?', '{name}! Schön, dass du gekommen bist! Heute Abend spiele ich Cumbias und Rumbas. Tanzt du?'],
  liveYes: ['¡Claro! ¡Vamos!', 'Klar! Los!'], liveNo: ['Luego. Ahora me tomo algo.', 'Später. Jetzt trinke ich erst etwas.'], liveNoR: ['¡Vale! ¡Disfruta!', 'Okay! Viel Spaß!'],
  clase: ['¡Claro! Es muy fácil: yo digo el paso y tú lo haces. ¡Cinco, seis, siete, ocho!', 'Klar! Ganz einfach: Ich sage den Schritt an und du machst ihn. Fünf, sechs, sieben, acht!'],
  mx0: ['En México decimos: «¡Arriba, abajo, al centro y pa\' dentro!». Yo lo digo y tú haces lo mismo con el vaso. ¿List[o|a]?', 'In Mexiko sagen wir: „Hoch, runter, in die Mitte und rein damit!" Ich sage es, und du machst es mit dem Glas nach. Bereit?'],
  mxReady: ['¡List[o|a]!', 'Bereit!'],
  mxBad: ['¡Ja, ja, no! Mira lo que hago yo. ¡Otra vez!', 'Haha, nein! Schau, was ich mache. Noch mal!'],
  mxEnd: ['¡Órale! ¡Qué bien! Y luego decimos: «¡Salud, dinero y amor… y tiempo para disfrutarlos!».', 'Super! Wie toll! Und dann sagen wir: „Gesundheit, Geld und Liebe … und Zeit, sie zu genießen!"'],
  mxDone: ['Ya brindamos a la mexicana, ¿eh? ¡Otro día te enseño más!', 'Wir haben schon auf Mexikanisch angestoßen, oder? Ein andermal zeige ich dir mehr!'],
  num: ['¿Me das tu número?', 'Gibst du mir deine Nummer?'],
  numR: ['¡Claro! Dame tu móvil y te lo apunto. Así quedamos un día en el Farolillo.', 'Klar! Gib mir dein Handy, ich trag sie ein. Dann treffen wir uns mal im Farolillo.'],
  stood: ['Oye, el otro día te estuve esperando en el Farolillo… ¿Qué pasó?', 'Du, neulich habe ich im Farolillo auf dich gewartet … Was war los?'],
  stoodA: ['¡Perdona! Se me olvidó por completo.', 'Entschuldige! Ich habe es total vergessen.'], stoodB: ['Lo siento, me surgió algo.', 'Tut mir leid, mir ist etwas dazwischengekommen.'],
  stoodR: ['No pasa nada. ¡Pero la próxima vez me avisas, ¿eh?!', 'Kein Problem. Aber nächstes Mal sagst du Bescheid, ja?!']
};
// Antworten auf die Begrüßung: [richtig?, es, de]
const BAR_GREET = {
  kiss2: { f: [1, '¡Muac, muac! ¡Qué bien que has venido!', 'Schmatz, schmatz! Schön, dass du gekommen bist!'], mm: [0, '¡Ja, ja! Entre chicos, aquí normalmente nos damos un abrazo o la mano. ¡Pero bueno!', 'Haha! Unter Männern umarmt man sich hier meistens oder gibt sich die Hand. Aber egal!'], mx: [0, '¡Uy, dos! En España son dos besos, pero en México solo uno. ¡No pasa nada!', 'Oh, zwei! In Spanien sind es zwei Küsschen, in Mexiko nur eins. Macht nichts!'] },
  kiss1: { mx: [1, '¡Eso! En México es un beso nada más. ¡Qué onda, {name}!', 'Genau! In Mexiko gibt es nur ein Küsschen. Was geht, {name}!'] },
  hug: { f: [0, '¡Un abrazo! Vale… aunque aquí lo normal son dos besos.', 'Eine Umarmung! Okay … obwohl hier zwei Küsschen normal sind.'], mm: [1, '¡Qué pasa! ¡Qué bien que has venido!', 'Na, was geht! Schön, dass du gekommen bist!'], mx: [1, '¡Un abrazo! En México nos abrazamos mucho. ¡Qué onda, {name}!', 'Eine Umarmung! In Mexiko umarmen wir uns viel. Was geht, {name}!'] },
  hand: { f: [0, '¿La mano? ¡Qué formal! Aquí entre amigos nos damos dos besos.', 'Die Hand? Wie förmlich! Hier geben sich Freunde zwei Küsschen.'], mm: [0, '¿La mano? ¡Qué formal! Venga, un abrazo.', 'Die Hand? Wie förmlich! Komm her, eine Umarmung.'], mx: [0, '¿La mano? ¡Qué formal! En México, un beso o un abrazo.', 'Die Hand? Wie förmlich! In Mexiko ein Küsschen oder eine Umarmung.'] }
};
const BAR_WEEK = {
  manuel: ['Larga. ¡Con tantas cartas, me duelen los pies! Por eso el domingo me tomo mi vermut.', 'Lang. Bei so vielen Briefen tun mir die Füße weh! Deshalb trinke ich sonntags meinen Wermut.'],
  amparo: ['¡Muy movida! He vendido muchísimas revistas. La gente está muy interesada en el barrio.', 'Sehr bewegt! Ich habe sehr viele Zeitschriften verkauft. Die Leute interessieren sich sehr für das Viertel.'],
  andres: ['¡Buena! He compuesto una canción nueva. Se llama «La chica del Farolillo». ¡Ja, ja!', 'Gut! Ich habe ein neues Lied geschrieben. Es heißt „Das Mädchen aus dem Farolillo". Haha!'],
  julia: ['Agotadora, con los turnos de noche. Pero hoy los niños están con su abuela. ¡Noche libre!', 'Anstrengend, mit den Nachtschichten. Aber heute sind die Kinder bei ihrer Oma. Freier Abend!'],
  sergio: ['¡He corrido sesenta kilómetros! Por eso hoy solo bebo agua. ¡Ja, ja!', 'Ich bin sechzig Kilometer gelaufen! Deshalb trinke ich heute nur Wasser. Haha!'],
  mia: ['¡Genial! Ya no me pierdo tanto. Bueno… solo los lunes. ¡Ja, ja!', 'Super! Ich verlaufe mich nicht mehr so oft. Na ja … nur montags. Haha!'],
  valeria: ['¡Bien padre! Tengo muchos alumnos nuevos en la clase de salsa. ¿Cuándo vienes tú?', 'Echt super! Ich habe viele neue Schüler im Salsakurs. Wann kommst du?']
};
const BAR_HUBL = {
  manuel: ['¿Qué tal? Aquí, con mi vermut, como cada domingo.', 'Wie geht\'s? Ich bin hier mit meinem Wermut, wie jeden Sonntag.'],
  valeria: ['¿Qué onda, {name}? ¿Qué hacemos?', 'Was geht, {name}? Was machen wir?'],
  gen: ['¿Qué hacemos?', 'Was machen wir?']
};
// Gäste: ein Satz und zwei Antworten
const BAR_CLI_LINES = [
  ['¡Qué ambiente hay hoy!', 'Was für eine Stimmung heute!', [['¡Sí! Está genial.', 'Ja! Es ist super.', '¡Y luego hay más gente! Esto se llena después de las once.', 'Und später kommen noch mehr Leute! Nach elf ist es hier voll.'], ['Hay mucha gente, ¿no?', 'Viele Leute, oder?', 'Sí. ¡Aquí viene todo el barrio!', 'Ja. Hier kommt das ganze Viertel hin!']]],
  ['¿Vienes mucho por aquí?', 'Kommst du oft hierher?', [['A veces. ¿Y tú?', 'Manchmal. Und du?', '¡Todos los días! Lola ya sabe lo que tomo.', 'Jeden Tag! Lola weiß schon, was ich trinke.'], ['Es la primera vez.', 'Es ist das erste Mal.', '¡Pues bienvenid[o|a]! Prueba las croquetas de Lola. ¡Son las mejores del barrio!', 'Dann willkommen! Probier Lolas Kroketten. Die besten im Viertel!']]],
  ['Perdona, ¿me pasas una servilleta?', 'Entschuldige, gibst du mir eine Serviette?', [['Sí, toma.', 'Ja, hier.', '¡Gracias! Es que estas bravas pican un montón.', 'Danke! Diese Bravas sind nämlich ganz schön scharf.'], ['Claro, aquí tienes.', 'Klar, bitte.', '¡Mil gracias!', 'Tausend Dank!']]],
  ['¡Me encanta esta canción!', 'Ich liebe dieses Lied!', [['¡A mí también!', 'Ich auch!', '¡Pues a bailar!', 'Dann auf zum Tanzen!'], ['¿Cómo se llama?', 'Wie heißt es?', 'No sé… ¡pero es muy pegadiza!', 'Keine Ahnung … aber es ist ein Ohrwurm!']]],
  ['Mañana no trabajo, ¡así que hoy salgo hasta tarde!', 'Morgen arbeite ich nicht, also gehe ich heute lange aus!', [['¡Qué bien!', 'Wie schön!', '¡Sí! Primero aquí y luego, a la discoteca.', 'Ja! Erst hier und dann in die Disko.'], ['¿Hasta qué hora?', 'Bis wann?', '¡Hasta que cierren! ¡Ja, ja!', 'Bis sie zumachen! Haha!']]],
  ['¿Sabes si hoy hay música en directo?', 'Weißt du, ob es heute Livemusik gibt?', [['Creo que los viernes.', 'Ich glaube, freitags.', '¡Ah, sí! Los viernes toca Andrés. ¡Es muy bueno!', 'Ah, ja! Freitags spielt Andrés. Er ist sehr gut!'], ['No lo sé.', 'Ich weiß es nicht.', 'Bueno, siempre está la gramola.', 'Na ja, es gibt immer die Musikbox.']]],
  ['Esta ronda me toca a mí, pero no encuentro la cartera…', 'Diese Runde wäre ich dran, aber ich finde mein Portemonnaie nicht …', [['¡Qué mala suerte!', 'So ein Pech!', '¡Ja, ja! No, es broma. ¡Aquí está!', 'Haha! Nein, war ein Scherz. Hier ist es!'], ['¡Qué morro!', 'Wie dreist!', '¡Ja, ja! ¡Me has pillado!', 'Haha! Du hast mich erwischt!']]],
  ['Las tapas de aquí están buenísimas, ¿verdad?', 'Die Tapas hier sind super lecker, oder?', [['¡Sí! Me encanta la tortilla.', 'Ja! Ich liebe die Tortilla.', 'La tortilla de Lola es con cebolla. ¡Como debe ser!', 'Lolas Tortilla ist mit Zwiebeln. So, wie es sein muss!'], ['Sí, y son gratis.', 'Ja, und sie sind gratis.', '¡Claro! Así es en España. ¡Por eso venimos!', 'Natürlich! So ist das in Spanien. Deshalb kommen wir ja!']]]
];

// ---------- Figuren ----------
Object.assign(NPCS, {
  lola: {
    name: 'Lola', role: 'camarera', roleDe: 'Kellnerin', place: 'El Farolillo', mood: 'alegre', moodDe: 'fröhlich',
    look: { skin: SKIN[1], hair: HAIR.black, hairStyle: 'bun', top: '#f4f1ea', pants: '#2a2a33', apron: '#2a2a33' },
    map: 'bar', tx: 4, ty: 5, dir: 0, reach: 2.7, voice: { pitch: 1.04, female: true }, dlg: 'lola'
  },
  valeria: {
    name: 'Valeria', role: 'profesora de baile', roleDe: 'Tanzlehrerin', place: 'Calle de las Flores', mood: 'muy alegre', moodDe: 'sehr fröhlich',
    look: { skin: SKIN[2], hair: HAIR.black, hairStyle: 'long', top: '#c8327a', dress: true, shoes: '#2a1a1f', bag: '#f2c23c' },
    map: 'town', tx: 36, ty: 32, dir: 2, reach: 1.9, voice: { pitch: 1.12, female: true }, dlg: 'valeria'
  }
});
BAR_CLI.forEach(([name, g], i) => {
  const r = seeded(900 + i * 17), f = g === 'f', pick = a => a[Math.floor(r() * a.length)];
  const look = { skin: SKIN[Math.floor(r() * 4)], hair: pick(f ? [HAIR.black, HAIR.brown, HAIR.chestnut, HAIR.blond, HAIR.red] : [HAIR.black, HAIR.brown, HAIR.chestnut, HAIR.gray]), hairStyle: pick(f ? ['long', 'bob', 'pony', 'bun', 'curly'] : ['short', 'curly', 'side', 'bald']), top: pick(['#3f7ac8', '#c8442f', '#2f8a5a', '#e8b03a', '#7a4aa8', '#e8e4da', '#2a2a33', '#d8608a']), pants: pick(['#2a2a33', '#3a3f58', '#5b4a3a', '#2f4f8a']) };
  if (f && r() < 0.4) look.dress = true;
  if (!f && r() < 0.35) look.beard = look.hair;
  if (r() < 0.2) look.glasses = true;
  NPCS['cli' + i] = { name, role: f ? 'clienta' : 'cliente', roleDe: 'Gast', place: 'El Farolillo', mood: pick(f ? ['contenta', 'charlatana', 'de buen humor'] : ['contento', 'charlatán', 'de buen humor']), moodDe: 'Gast in der Bar', look, map: 'bar', tx: 1, ty: 7, dir: 0, reach: 1.8, voice: { pitch: f ? 1.1 : 0.92, female: f }, dlg: 'cliente', extra: true };
});
VEC_OLD.lola = [['Es la camarera del Farolillo. Con cada bebida pone una tapa.', 'Sie ist die Kellnerin im Farolillo. Zu jedem Getränk gibt es eine Tapa.']];
VEC_WHEN.lola = ['El Farolillo abre de doce a dos. Los viernes y sábados, hasta las tres.', 'Das Farolillo hat von 12 bis 2 Uhr geöffnet, freitags und samstags bis 3 Uhr.'];

// ---------- Requisiten, Gebäude, Karten ----------
Object.assign(PROP_TYPES, {
  barra: { art: () => barraArt(8), fw: 8, fh: 1, es: 'la barra', de: 'die Theke (in einer Bar)' },
  grifo: { art: () => grifoArt(), fw: 1, fh: 1, lift: 26, solid: false, onCounter: true, es: 'el grifo de cerveza', de: 'der Zapfhahn' },
  vitrinaTapas: { art: () => vitrinaTapasArt(), fw: 2, fh: 1, lift: 26, solid: false, onCounter: true, es: 'las tapas', de: 'die Tapas (kleine Häppchen zum Getränk)' },
  cajaBar: { art: () => registerArt(), fw: 1, fh: 1, lift: 27, solid: false, onCounter: true, es: 'la caja registradora', de: 'die Kasse' },
  botellero: { art: () => botelleroArt(5), fw: 5, fh: 1, wall: true, lift: 0, solid: false, es: 'las botellas', de: 'die Flaschen' },
  pizarraTapas: { art: () => pizarraTapasArt(), fw: 3, fh: 1, wall: true, lift: 2, solid: false, es: 'la pizarra', de: 'die Tafel', sign: 'tapasBar' },
  cartelBar: { art: v => cartelBarArt(v), fw: 1, fh: 1, wall: true, lift: -4, solid: false, es: 'el cartel', de: 'das Plakat', sign: 'programaBar' },
  escenario: { art: () => escenarioArt(), fw: 6, fh: 2, flat: true, es: 'el escenario', de: 'die Bühne' },
  altavoz: { art: () => altavozArt(), fw: 1, fh: 1, es: 'el altavoz', de: 'der Lautsprecher', sh: [7, 2] },
  gramola: { art: f => gramolaArt(f), frames: 3, fps: 3, fw: 1, fh: 1, es: 'la gramola', de: 'die Musikbox', act: ['gramola'], sh: [9, 2], reach: 1.7 },
  barril: { art: () => barrilArt(), fw: 1, fh: 1, es: 'el barril', de: 'das Fass (als Stehtisch)', sh: [9, 3] },
  terrazaBar: { art: () => terrazaBarArt(), fw: 2, fh: 1, es: 'la terraza', de: 'die Terrasse (Tische draußen)', sh: [16, 3] },
  pizarraBar: { art: () => chalkArt(), fw: 1, fh: 1, es: 'la pizarra', de: 'die Tafel', sign: 'farolillo', sh: [6, 2] },
  farolillos: { art: () => farolillosArt(8), fw: 8, fh: 1, wall: true, lift: 18, solid: false, es: 'los farolillos', de: 'die Papierlaternen' },
  papelPicado: { art: () => papelPicadoArt(7), fw: 7, fh: 1, wall: true, lift: 18, solid: false, es: 'el papel picado', de: 'das Papel picado (mexikanische Girlande aus Seidenpapier)' }
});
BUILDINGS.bar = { kind: 'bar', es: 'el bar El Farolillo', de: 'die Bar „El Farolillo" (Das Laternchen)', enter: { map: 'bar', tx: 9, ty: 13, dir: 2 } };
function buildBar() {
  const W = 20, H = 15, rows = [];
  for (let y = 0; y < H; y++) {
    let r = '';
    for (let x = 0; x < W; x++) r += (y === 0 || x === 0 || x === W - 1) ? '#' : y <= 3 ? 'A' : (y <= 5 && x <= 8) ? 'C' : y === H - 1 ? (x === 9 || x === 10 ? 'D' : '#') : (x >= 12 && x <= 18 && y >= 7 && y <= 10) ? 'F' : 'B';
    rows.push(r);
  }
  return {
    id: 'bar', w: W, h: H, tiles: rows.map(r => r.split('')), edge: '#', title: 'El Farolillo', titleDe: 'Bar „El Farolillo"', outdoor: false,
    solidTiles: '#AC',
    exits: [9, 10].map(tx => ({ tx, ty: H - 1, to: { map: 'town', tx: 37, ty: 31, dir: 0 } })),
    buildings: [],
    props: [
      // Rückwand: Flaschen, Tafel, Plakate, Laternen
      ['botellero', 1, 2], ['pizarraTapas', 6, 2], ['cartelBar', 10, 2, 0], ['cartelBar', 11, 2, 1], ['cartelBar', 12, 2, 2],
      ['farolillos', 1, 1], ['farolillos', 10, 1], ['papelPicado', 12, 1],
      // Theke
      ['barra', 1, 6], ['grifo', 3, 6], ['vitrinaTapas', 5, 6], ['cajaBar', 8, 6],
      // Musikbox und Bühne
      ['gramola', 11, 4], ['escenario', 13, 4], ['altavoz', 13, 4], ['altavoz', 18, 4],
      // Tische
      ['silla', 1, 11], ['silla', 2, 11], ['mesa', 1, 12], ['mesa', 2, 12],
      ['silla', 6, 11], ['silla', 7, 11], ['mesa', 6, 12], ['mesa', 7, 12],
      ['barril', 4, 10], ['barril', 13, 12], ['barril', 17, 12],
      ['planta', 1, 13], ['planta', 18, 13], ['macetaG', 8, 13, 2]
    ],
    areas: [
      [1, 4, 9, 4, 'La barra', 'Die Theke'],
      [11, 4, 8, 7, 'La pista de baile', 'Die Tanzfläche'],
      [1, 8, 10, 6, 'Las mesas', 'Die Tische']
    ],
    npcs: ['lola', 'cli0', 'cli1', 'cli2', 'cli3', 'cli4', 'cli5', 'cli6', 'cli7', 'cli8', 'cli9'].concat(BAR_GUESTS)
  };
}
MAP_DEFS.bar = buildBar;
{
  const base = MAP_DEFS.town;
  MAP_DEFS.town = () => {
    const d = base();
    const i = d.buildings.findIndex(b => b[0] === 'house' && b[1] === 34 && b[2] === 23);
    if (i >= 0) d.buildings[i] = ['bar', 34, 23, 8, 8, 17];
    d.props = d.props.filter(p => !(p[0] === 'bici' && p[1] === 40 && p[2] === 31));
    d.props.push(['terrazaBar', 34, 31], ['pizarraBar', 36, 31], ['terrazaBar', 39, 31], ['bici', 41, 31]);
    d.npcs.push('valeria');
    return d;
  };
}
PLACES.push({ id: 'bar', es: 'el bar El Farolillo', short: 'El Farolillo', de: 'die Bar „El Farolillo"', bld: 'bar', map: 'bar', kind: 'b' });
Object.assign(PLACE_NPCS, { bar: ['lola', 'valeria'], sur: (PLACE_NPCS.sur || []).concat(['valeria']) });
Object.assign(ACTS, {
  bailar: { verb: 'Bailar', de: 'Tanzen', es: '', d: '', bar: true },
  gramola: { verb: 'Elegir música', de: 'Musik aussuchen', es: '', d: '', bar: true }
});
Object.assign(SIGNS, {
  tapasBar: () => ({
    title: 'Tapas y raciones', lines: [['Con cada bebida, una tapa gratis.', 'Zu jedem Getränk eine Tapa gratis.']]
      .concat(Object.values(BAR_RACIONES).map(r => [cap(r.es.replace('una de ', '')) + ': ' + fmtEUR(r.c), r.de + ': ' + fmtEUR(r.c)]))
      .concat([['Caña: ' + fmtEUR(200) + ' · Vino: ' + fmtEUR(250) + ' · Mojito: ' + fmtEUR(600), 'Kleines Bier: ' + fmtEUR(200) + ' · Wein: ' + fmtEUR(250) + ' · Mojito: ' + fmtEUR(600)], ['Sin alcohol: desde ' + fmtEUR(150), 'Ohne Alkohol: ab ' + fmtEUR(150)]])
  }),
  programaBar: () => ({ title: 'El Farolillo · Programa', lines: [['Horario: de doce a dos. Viernes y sábado, hasta las tres.', 'Geöffnet: 12–2 Uhr, freitags und samstags bis 3 Uhr.'], ['Jueves: clase de salsa con Valeria (de ocho a diez).', 'Donnerstag: Salsakurs mit Valeria (20–22 Uhr).'], ['Viernes: Noche mexicana y música en directo con Andrés.', 'Freitag: Mexikanische Nacht und Livemusik mit Andrés.'], ['Sábado: ¡fiesta!', 'Samstag: Party!'], ['Domingo: la hora del vermut (de doce a tres).', 'Sonntag: Wermut-Stunde (12–15 Uhr).']] }),
  farolillo: () => { const o = Bar.open(); return { title: 'El Farolillo', lines: [[o ? '¡Abierto! Pasa y tómate algo.' : 'Cerrado. Abrimos a las doce.', o ? 'Geöffnet! Komm rein und trink etwas.' : 'Geschlossen. Wir öffnen um 12 Uhr.'], Bar.todayLine(), ['Con cada bebida, una tapa gratis.', 'Zu jedem Getränk eine Tapa gratis.']] }; }
});

// ---------- Valeria: Nachbarin aus Guadalajara ----------
VEC_NEW.push('valeria');
VEC_PLAN.valeria = h => (h >= 10 && h < 13 ? { seat: [33, 37] } : h >= 17 && h < 19.5 ? { at: [36, 32], dir: 2 } : null);
VEC_WHEN.valeria = ['Por la mañana pasea por el Parque del Sur. Por la tarde está en la Calle de las Flores y por la noche, en el Farolillo.', 'Vormittags (10–13 Uhr) im Parque del Sur, nachmittags (17–19:30 Uhr) in der Calle de las Flores, abends (ab 20 Uhr) im Farolillo. Donnerstags gibt sie dort einen Salsakurs.'];
VEC_DAYR.valeria = ['¡Súper bien! Hoy hace un día bien padre.', 'Super gut! Heute ist ein echt toller Tag. („padre" = toll, in Mexiko)'];
VEC_HUB.valeria = ['¿Y qué más? ¡Cuéntame!', 'Und was noch? Erzähl!'];
VEC_BYE.valeria = ['¡Sale, nos vemos! ¡Ándale, ven al Farolillo un día!', 'Okay, wir sehen uns! Komm doch mal ins Farolillo!'];
VEC_INTRO.valeria = {
  i0: { s: '¡Hola! ¿Qué onda? ¿Eres nuev[o|a] en el barrio?', d: 'Hallo! Was geht? Bist du neu im Viertel? („¿Qué onda?" = Was geht? – typisch mexikanisch)', opts: [{ t: '¡Hola! Sí, soy nuev[o|a]. ¿Y tú?', d: 'Hallo! Ja, ich bin neu. Und du?', go: 'i1' }, { t: '¿Qué onda? ¿Qué significa?', d: '„¿Qué onda?" – was bedeutet das?', go: 'i1b' }] },
  i1: { s: 'Yo llevo un año aquí. Me llamo Valeria y soy de Guadalajara, en México. ¿Cómo te llamas?', d: 'Ich bin seit einem Jahr hier. Ich heiße Valeria und komme aus Guadalajara in Mexiko. Wie heißt du?', opts: [{ t: 'Me llamo {name}.', d: 'Ich heiße {name}.', go: 'i2' }] },
  i1b: { s: '¡Ja, ja! En México decimos «¿Qué onda?» en vez de «¿Qué tal?». Soy Valeria, de Guadalajara. ¿Y tú?', d: 'Haha! In Mexiko sagen wir „¿Qué onda?" statt „¿Qué tal?". Ich bin Valeria, aus Guadalajara. Und du?', opts: [{ t: 'Me llamo {name}.', d: 'Ich heiße {name}.', go: 'i2' }] },
  i2: { s: '¡Mucho gusto, {name}! Doy clases de salsa en el Farolillo, el bar de esta calle. Los jueves por la noche. ¡Ven un día!', d: 'Sehr erfreut, {name}! Ich gebe Salsakurse im Farolillo, der Bar in dieser Straße. Donnerstagabends. Komm mal vorbei!', g: { gusto: '„Mucho gusto" = sehr erfreut (in Mexiko häufiger als „encantada")', clases: 'die Kurse, der Unterricht' }, fx: () => meet('valeria'), end: true }
};
VEC_TOPICS.valeria = [
  { id: 'origen', lvl: 'A1', ask: ['¿Cómo es Guadalajara?', 'Wie ist Guadalajara?'], ans: ['¡Es preciosa! Es la ciudad del mariachi y del tequila. Hace sol casi todo el año.', 'Sie ist wunderschön! Es ist die Stadt des Mariachi und des Tequila. Fast das ganze Jahr scheint die Sonne.'], g: { preciosa: 'wunderschön', mariachi: 'der Mariachi – mexikanische Musik mit Trompeten und Gitarren' }, fact: ['Es de Guadalajara, la ciudad del mariachi.', 'Sie kommt aus Guadalajara, der Stadt des Mariachi.'], qz: ['¿Quién es de Guadalajara?', 'Wer kommt aus Guadalajara?'], back: ['¿Y tú? ¿De dónde eres?', 'Und du? Woher kommst du?'], me: 'from' },
  { id: 'baile', lvl: 'A2', ask: ['¿Desde cuándo bailas salsa?', 'Seit wann tanzt du Salsa?'], ans: ['¡Desde niña! En mi casa siempre había música. Mi abuela me enseñó a bailar cumbia en la cocina.', 'Seit ich ein Kind war! Bei uns zu Hause lief immer Musik. Meine Oma hat mir in der Küche Cumbia beigebracht.'], g: { niña: '„desde niña" = seit ich ein Mädchen war', había: 'es gab – Imperfecto von „haber"', enseñó: 'sie brachte bei – Indefinido von „enseñar"' }, fact: ['Su abuela le enseñó a bailar cumbia.', 'Ihre Oma hat ihr Cumbia beigebracht.'], qz: ['¿A quién le enseñó a bailar su abuela?', 'Wem hat die Oma das Tanzen beigebracht?'], back: ['¿Y a ti qué música te gusta?', 'Und welche Musik magst du?'], me: 'music' },
  { id: 'extrana', lvl: 'B1', ask: ['¿Qué es lo que más extrañas de México?', 'Was vermisst du an Mexiko am meisten?'], ans: ['La comida, sin duda. Los tacos de la calle, las tortillas recién hechas… Aquí la tortilla es otra cosa: ¡lleva huevo y patata! Me encanta, pero no es lo mismo.', 'Das Essen, ganz klar. Die Tacos von der Straße, frische Tortillas … Hier ist die Tortilla etwas anderes: mit Ei und Kartoffeln! Ich liebe sie, aber es ist nicht dasselbe.'], g: { extrañas: 'du vermisst – „extrañar" (in Spanien eher „echar de menos")', recién: 'frisch, gerade erst', lleva: 'hat drin – von „llevar"' }, fact: ['Extraña la comida de México, sobre todo los tacos.', 'Sie vermisst das mexikanische Essen, vor allem Tacos.'], qz: ['¿Quién extraña los tacos?', 'Wer vermisst die Tacos?'], back: ['¿Y tú qué comida extrañas?', 'Und welches Essen vermisst du?'], me: 'food' }
];
DIALOGS.valeria = vecDlg('valeria');
VEC_FORMAL.valeria = 0;

// ---------- Zustand ----------
function barState() {
  return { visits: 0, drinks: 0, last: null, dates: 0, toastOk: 0, toasts: 0, mex: 0, rounds: 0, treated: 0, tips: 0, food: 0, dance: { n: 0, best: {} }, songs: 0, cult: {}, mxSeen: [], mxQuiz: { best: 0, n: 0 }, sess: null, date: null, stood: null, mov: { contacts: [], chats: {}, unread: {}, inv: 0, seen: 0 } };
}
function barSess() { return { tab: 0, round: 0, alc: 0, served: false, toasted: false, mine: null, picks: {}, wish: {}, greeted: {}, bye: {}, week: {}, turn: 'me', food: 0, order: null, mx: false, mw: false }; }

const Bar = {
  t: 0, tickT: 0, bld: null, wdOver: null,
  get sess() { if (!S.bar.sess) S.bar.sess = barSess(); return S.bar.sess; },
  // ---------- Uhr und Programm ----------
  // Wochentag der „Barnacht": bis 6 Uhr morgens zählt zum Vortag
  wd() {
    if (this.wdOver != null) return this.wdOver;
    const d = new Date(), tod = S && S.settings ? S.settings.tod : 'auto';
    return (!tod || tod === 'auto') ? new Date(d.getTime() - 6 * 3600000).getDay() : d.getDay();
  },
  night() { return dayNum(new Date(Date.now() - 6 * 3600000)); },
  open(h = Vec.hour()) { const wd = this.wd(); return h >= 12 || h < (wd === 5 || wd === 6 ? 3 : 2); },
  fiesta(h = Vec.hour()) { const wd = this.wd(); return (wd === 5 || wd === 6) && (h >= 22 || h < 3); },
  salsa(h = Vec.hour()) { return this.wd() === 4 && h >= 20 && h < 22; },
  mexNight(h = Vec.hour()) { return this.wd() === 5 && (h >= 21 || h < 3); },
  live(h = Vec.hour()) { return this.wd() === 5 && (h >= 21.5 || h < 1); },
  crowd(h = Vec.hour()) {
    if (!this.open(h)) return 0;
    if (this.fiesta(h)) return 10;
    if (h < 6) return 4;
    if (h < 16) return this.wd() === 0 ? 5 : 2;
    if (h < 20) return 1;
    return h < 22 ? (this.wd() >= 4 ? 5 : 3) : 6;
  },
  todayLine() {
    const wd = this.wd();
    return [['Hoy: la hora del vermut, de doce a tres.', 'Heute: Wermut-Stunde, 12–15 Uhr.'], ['Hoy: tapas y buena música.', 'Heute: Tapas und gute Musik.'], ['Hoy: tapas y buena música.', 'Heute: Tapas und gute Musik.'], ['Hoy: tapas y buena música.', 'Heute: Tapas und gute Musik.'], ['Hoy: clase de salsa con Valeria, a las ocho.', 'Heute: Salsakurs mit Valeria um 20 Uhr.'], ['Hoy: Noche mexicana y música en directo.', 'Heute: Mexikanische Nacht und Livemusik.'], ['Hoy: ¡fiesta!', 'Heute: Party!']][wd];
  },
  // Wer ist gerade in der Bar? (Verabredung geht vor festen Zeiten)
  guestSpec(k, h) {
    if (!S || !S.bar) return null;
    const D = S.bar.date;
    if (D && D.ks.includes(k) && (D.st === 'wait' || D.st === 'here' || (D.st === 'done' && D.stay))) return BAR_GROUP_SPOTS[D.ks.indexOf(k)];
    if (!this.open(h)) return null;
    const wd = this.wd();
    if (k === 'valeria') {
      if (this.salsa(h)) return { at: [15, 7], dir: 0 };
      if (this.mexNight(h)) return { at: [12, 5], dir: 0 };
      return (h >= 20 && h < 23.5) ? { at: [9, 6], dir: 1 } : null;
    }
    if (k === 'andres') return this.live(h) ? { at: [15, 5], dir: 0, play: true } : null;
    if (k === 'manuel') return wd === 0 && h >= 12.5 && h < 14.5 ? { at: [9, 6], dir: 1 } : null;
    if (k === 'mia') return wd === 6 && (h >= 22.5 || h < 2) ? { dance: [14, 10], dir: 3 } : null;
    return null;
  },
  cliSpec(i, h) {
    if (this.fiesta(h) && i >= 4) { const d = BAR_DANCE_SPOTS[i - 4]; return { dance: [d[0], d[1]], dir: d[2] }; }
    return BAR_SLOTS[i];
  },
  isGuest(k) { const D = S.bar.date; return !!(D && D.ks.includes(k) && (D.st === 'here' || D.st === 'wait')); },
  group() {
    const D = S && S.bar && S.bar.date, M = Game.M;
    if (!D || Game.mapId !== 'bar' || !(D.st === 'here' || D.st === 'wait')) return [];
    return D.ks.filter(k => M.npcs.some(n => n.id === k && !n.hide));
  },
  // ---------- Kultur ----------
  unlock(id) {
    if (!S || !S.bar || S.bar.cult[id]) return;
    S.bar.cult[id] = Date.now(); Game.dirty = true;
    const c = BAR_CULT.find(x => x.id === id);
    if (c) setTimeout(() => UI.toast('Neue Cultura-Karte: „' + c.t[0] + '" (Libreta)'), 700);
  },
  // ---------- Bestellen ----------
  drinkOk(id) { const D = BAR_DRINKS[id]; return !D.fri || this.mexNight(); },
  catOpts(cat) {
    const lim = this.sess.alc >= 3;
    const o = Object.keys(BAR_DRINKS).filter(id => BAR_DRINKS[id].cat.includes(cat) && this.drinkOk(id) && !(lim && BAR_DRINKS[id].alc)).map(id => {
      const D = BAR_DRINKS[id];
      return { t: cap(D.es) + ', por favor.', d: cap(D.de) + ', bitte. (' + fmtEUR(D.c) + ')', fx: () => this.pick(id), go: () => this.afterPick() };
    });
    return o.concat([{ t: BL.other[0], d: BL.other[1], go: 'hub' }]);
  },
  racOpts() {
    return Object.keys(BAR_RACIONES).map(id => ({ t: cap(BAR_RACIONES[id].es) + ', por favor.', d: cap(BAR_RACIONES[id].de) + ', bitte. (' + fmtEUR(BAR_RACIONES[id].c) + ')', fx: () => { this.sess.racion = id; }, go: 'serveR' })).concat([{ t: BL.other[0], d: BL.other[1], go: 'hub' }]);
  },
  lolaStart() {
    const g = this.group(), s = this.sess;
    if (g.length && g.some(k => !s.wish[k])) return 'gw';
    return 'hub';
  },
  hubS() { return this.group().length ? BL.hubG : this.sess.alc >= 3 ? BL.hubLim : BL.hubS; },
  hubOpts() {
    const o = [], s = this.sess, g = this.group().length, lim = s.alc >= 3, last = S.bar.last && BAR_DRINKS[S.bar.last];
    s.racion = null; s.siempre = false;
    if (!g && last && S.bar.drinks >= 3 && this.drinkOk(S.bar.last) && !(lim && last.alc)) o.push({ t: BL.siempre[0], d: BL.siempre[1], fx: () => { this.pick(S.bar.last); s.siempre = true; }, go: 'serve' });
    if (!lim) o.push({ t: BL.catB[0], d: BL.catB[1], go: 'cB' }, { t: BL.catV[0], d: BL.catV[1], go: 'cV' }, { t: BL.catC[0], d: BL.catC[1], go: 'cC' });
    o.push({ t: BL.catS[0], d: BL.catS[1], go: 'cS' }, { t: BL.catR[0], d: BL.catR[1], go: 'cR' });
    if (s.tab > 0) o.push({ t: BL.cobrar[0], d: BL.cobrar[1], go: 'cobrar', fx: () => { S.tmp.what = 'tab'; this.price(s.tab); } });
    o.push({ t: BL.nada[0], d: BL.nada[1], go: 'nada' });
    return o;
  },
  pick(id) { const s = this.sess; s.mine = id; s.picks = {}; s.wrongK = null; s.racion = null; },
  afterPick() {
    const s = this.sess, k = this.group().find(x => !s.picks[x]);
    if (k) { S.tmp.fk = k; return 'fw'; }
    return 'serve';
  },
  fwS() { const k = S.tmp.fk; return ['¿Y para ' + NPCS[k].name + '?', 'Und für ' + NPCS[k].name + '?']; },
  fwOpts() {
    const s = this.sess, k = S.tmp.fk, w = s.wish[k] || BAR_LIKES[k][0];
    const pool = shuffle(Object.keys(BAR_DRINKS).filter(id => id !== w && this.drinkOk(id))).slice(0, 2);
    return shuffle([w].concat(pool)).map(id => ({ t: 'Para ' + bpron(k) + ', ' + BAR_DRINKS[id].es + '.', d: 'Für ' + (BAR_G[k] === 'f' ? 'sie' : 'ihn') + ' ' + BAR_DRINKS[id].de + '.', fx: () => { s.picks[k] = id; if (id !== w && !s.wrongK) s.wrongK = k; }, go: () => this.afterPick() }));
  },
  orderES(ids) {
    const cnt = {}, ord = [];
    for (const i of ids) { if (!cnt[i]) ord.push(i); cnt[i] = (cnt[i] || 0) + 1; }
    return cap(joinES(ord.map(i => cnt[i] === 1 ? BAR_DRINKS[i].es : numES(cnt[i]) + ' ' + BAR_DRINKS[i].pl)));
  },
  tapaId() { const s = this.sess; if (this.mexNight()) return ['nachos', 'taco'][(s.round + this.night()) % 2]; return BAR_TAPA_ORDER[(this.night() * 3 + s.round) % BAR_TAPA_ORDER.length]; },
  price(c) { S.tmp.price = c; S.tmp.usted = false; S.tmp.v = Object.assign(S.tmp.v || {}, { total: eurosES(c), totalDe: fmtEUR(c), share: eurosES(c), shareDe: fmtEUR(c) }); },
  serve() {
    const s = this.sess, g = this.group();
    if (s.wrongK) { const k = s.wrongK; s.wrongRight = s.wish[k] || BAR_LIKES[k][0]; s.wrongWas = s.picks[k]; s.picks[k] = s.wrongRight; }
    const ids = [s.mine].concat(g.map(k => s.picks[k]));
    const total = ids.reduce((a, i) => a + BAR_DRINKS[i].c, 0);
    s.order = { ids, total, own: BAR_DRINKS[s.mine].c, kind: 'drink' };
    s.round++; s.served = true; s.toasted = false; s.tapa = this.tapaId(); s.wish = {};
    if (BAR_DRINKS[s.mine].alc) s.alc++;
    S.bar.drinks++; S.bar.last = s.mine; Game.dirty = true;
    this.unlock('tapas');
    if (s.mine === 'vermut' || (this.wd() === 0 && Vec.hour() < 16)) this.unlock('vermut');
    if (g.length) Dlg.said(this.orderES(ids) + ', por favor.');
    this.price(total); this.owe(total);
    this.showItems(ids, s.tapa);
  },
  serveS() {
    const s = this.sess, o = s.order, g = this.group().length, T0 = BAR_TAPAS[s.tapa];
    const what = s.siempre ? 'Lo de siempre: ' + BAR_DRINKS[s.mine].es : (g ? 'Aquí tenéis: ' : 'Aquí tienes: ') + lcFirst(this.orderES(o.ids));
    const whatDe = s.siempre ? 'Das Übliche: ' + BAR_DRINKS[s.mine].de : (g ? 'Bitte schön, für euch: ' : 'Bitte schön: ') + o.ids.map(i => BAR_DRINKS[i].de).join(', ');
    return [BL.march[0] + ' ' + what + '. Y de tapa, ' + T0[0], BL.march[1] + ' ' + whatDe + '. Und als Tapa: ' + T0[1]];
  },
  serveR() {
    const s = this.sess, R = BAR_RACIONES[s.racion], g = this.group();
    s.order = { ids: [], total: R.c, own: ceil10(R.c / (g.length + 1)), kind: 'racion' };
    s.food++; S.bar.food++; Game.dirty = true;
    this.unlock('cena');
    this.price(R.c); this.owe(R.c);
    this.showItems([], s.racion, true);
  },
  // Wer den Dialog vor dem Bezahlen schließt, bekommt die Runde auf die Rechnung
  owe(c) {
    const s = this.sess; s.owe = c;
    const prev = Dlg.after;
    Dlg.after = () => { this.settle(); if (prev) prev(); };
  },
  settle() {
    const s = S.bar && S.bar.sess; if (!s || !s.owe) return;
    s.tab = (s.tab || 0) + s.owe; s.owe = 0; Game.dirty = true;
    UI.toast('Lola schreibt dir das auf die Rechnung („la cuenta"): ' + fmtEUR(s.tab) + '. Vor dem Gehen zahlen!');
  },
  afterServe() { const s = this.sess; return s.wrongK ? 'fwx' : this.group().length ? 'pg' : 'p0'; },
  fwxS() {
    const s = this.sess, k = s.wrongK;
    return ['«¡Eh, {name}! ¡Que yo te he pedido ' + BAR_DRINKS[s.wrongRight].es + '!», dice ' + NPCS[k].name + '. Lola se ríe: «¡No pasa nada! Te lo cambio».', '„He, {name}! Ich hatte doch ' + BAR_DRINKS[s.wrongRight].de + ' bestellt!", ruft ' + NPCS[k].name + '. Lola lacht: „Kein Problem! Ich tausche es dir um."'];
  },
  // ---------- Bezahlen ----------
  groupPayS() {
    const s = this.sess, k = this.group()[0];
    if (s.turn === 'friend' && k) return ['«¡Quiet[o|a], {name}! Esta ronda me toca a mí», dice ' + NPCS[k].name + '.', '„Halt, {name}! Diese Runde bin ich dran", sagt ' + NPCS[k].name + '.'];
    return [(s.order.total === 100 ? 'Es un euro.' : 'Son {total}.') + ' ' + BL.pg[0], 'Das macht {totalDe}. ' + BL.pg[1]];
  },
  groupPayOpts() {
    const s = this.sess, n = this.group().length + 1, tot = s.order.total;
    if (s.turn === 'friend') return [{ t: BL.pgThanks[0], d: BL.pgThanks[1], go: 'pgf', fx: () => { s.turn = 'me'; s.owe = 0; S.bar.treated++; this.unlock('rondas'); this.done(); } }];
    const o = [{ t: BL.pgMe[0], d: BL.pgMe[1], go: 'k1', fx: () => { S.tmp.split = 'all'; S.tmp.what = 'round'; this.price(tot); s.turn = 'friend'; } }];
    if (n === 2) o.push({ t: BL.pgMed[0], d: BL.pgMed[1], go: 'k1', fx: () => { S.tmp.split = 'medias'; S.tmp.what = 'round'; this.price(ceil10(tot / 2)); } });
    if (n >= 3) o.push({ t: BL.pgEsc[0], d: BL.pgEsc[1], go: 'k1', fx: () => { S.tmp.split = 'escote'; S.tmp.what = 'round'; this.price(ceil10(tot / n)); } });
    if (s.order.kind === 'drink') o.push({ t: BL.pgSuyo[0], d: BL.pgSuyo[1], go: 'k1', fx: () => { S.tmp.split = 'suyo'; S.tmp.what = 'round'; this.price(s.order.own); } });
    return o;
  },
  k1S() {
    const sp = S.tmp.split;
    if (sp === 'medias') return BL.medR; if (sp === 'escote') return BL.escR; if (sp === 'suyo') return BL.suyoR;
    return [S.tmp.price === 100 ? 'Es un euro.' : 'Son {total}.', 'Das macht {totalDe}.'];
  },
  paid() {
    const s = this.sess; s.owe = 0;
    if (S.tmp.what === 'tab') s.tab = 0;
    else if (S.tmp.split && S.tmp.split !== 'all') this.unlock('rondas');
    else if (S.tmp.split === 'all') { S.bar.rounds++; this.unlock('rondas'); }
    Game.dirty = true;
    this.done();
  },
  done() { UI.updateHud(); },
  tipOk() { return S.tmp.given && S.tmp.given - S.tmp.price > 0 && S.tmp.given - S.tmp.price <= 200; },
  tip() { const c = S.tmp.given - S.tmp.price; Money.add(-c); S.bar.tips++; this.unlock('propina'); Game.dirty = true; },
  mustPay() { return !!(S && S.bar && S.bar.sess && S.bar.sess.tab > 0); },
  blockExit() {
    const p = Game.player, M = Game.M;
    Game.goAfter = null; Game.stopWalking(); Game.marker = null;
    p.y = (M.h - 2) * T + 12; p.dir = 2; Game.lastTile = Game.tileIndex(p.x, p.y);
    Say.show(BL.noPay[0].replace('¡Eh!', '¡Eh, ' + S.name + '!'), BL.noPay[1], BL.noPay[2]);
  },
  closedBack() {
    const p = Game.player;
    Game.goAfter = null; Game.stopWalking(); Game.marker = null;
    p.x = 37 * T + 8; p.y = 31 * T + 12; p.dir = 0; Game.lastTile = Game.tileIndex(p.x, p.y);
    Say.show(BL.closed[0], BL.closed[1], BL.closed[2]);
  },
  // Getränke und Teller auf Theke oder Fass
  showItems(ids, tapa, racion) {
    const M = World.get('bar'), g = this.group().length, P = Game.player;
    M.ents = M.ents.filter(e => !e.barItem);
    const add = (img, x, y, sy) => M.ents.push({ kind: 'prop', type: 'barItem', barItem: true, frames: [img], fps: 0, loop: 1, x, y, ax: Math.floor(img.width / 2), ay: img.height, sy, phase: 0, fa: 1 });
    const onBarrel = g > 0, cx = onBarrel ? 4 * T + 8 : clamp(Math.round(P.x), 2 * T, 8 * T), y = onBarrel ? 153 : 87, sy = onBarrel ? 11 * T - 3 : 7 * T - 3;
    const n = ids.length;
    ids.forEach((id, i) => add(cached('drink:' + id, () => drinkArt(id)), cx - (n - 1) * 5 + i * 10 - (tapa ? 4 : 0), y, sy + 0.1));
    if (tapa) add(cached('tapa:' + tapa, () => tapaArt(tapa)), cx + (n ? n * 5 : 0) + (racion ? 0 : 2), y + 1, sy + 0.2);
  },
  clearItems() { const M = World.maps.bar; if (M) M.ents = M.ents.filter(e => !e.barItem); },
  // ---------- Freunde in der Bar ----------
  amiStart() {
    const n = Dlg.npc, k = n.id;
    Vec.cur = k;
    if (k === 'andres' && n.play) return 'live';
    if (!this.sess.greeted[k]) return 'g0';
    return 'hub';
  },
  greetOpts(k) {
    const o = [{ t: BL.gKiss2[0], d: BL.gKiss2[1], fx: () => { S.tmp.gr = 'kiss2'; } }];
    if (k === 'valeria') o.push({ t: BL.gKiss1[0], d: BL.gKiss1[1], fx: () => { S.tmp.gr = 'kiss1'; } });
    o.push({ t: BL.gHug[0], d: BL.gHug[1], fx: () => { S.tmp.gr = 'hug'; } }, { t: BL.gHand[0], d: BL.gHand[1], fx: () => { S.tmp.gr = 'hand'; } });
    return shuffle(o).map(x => Object.assign(x, { go: 'g1' }));
  },
  greetR(k) {
    const kind = k === 'valeria' ? 'mx' : (BAR_G[k] === 'm' && S.gender !== 'f') ? 'mm' : 'f', R = BAR_GREET[S.tmp.gr] || BAR_GREET.hug;
    return R[kind] || R.f || R.mx;
  },
  greetFx(k) {
    const s = this.sess, D = S.bar.date;
    s.greeted[k] = true; this.unlock('saludar');
    if (D && D.ks.includes(k) && D.st === 'wait') { D.st = 'here'; }
    if (D && D.ks.includes(k) && !D.counted) { D.counted = true; S.bar.dates++; UI.updateHud(); }
    Game.dirty = true;
  },
  amiHub(k) { return (k === 'manuel' && this.wd() === 0) ? BAR_HUBL.manuel : BAR_HUBL[k === 'valeria' ? 'valeria' : 'gen']; },
  amiOpts(k) {
    const s = this.sess, o = [], g = this.group(), guest = g.includes(k), music = !!(typeof Mus !== 'undefined' && Mus.style());
    if (guest && !s.wish[k]) o.push(g.length > 1 ? { t: BL.wishQ2[0], d: BL.wishQ2[1], go: 'wish' } : { t: BL.wishQ[0], d: BL.wishQ[1], go: 'wish' });
    if (s.served && !s.toasted) o.push({ t: BL.toastQ[0], d: BL.toastQ[1], go: () => this.toastStart(k) });
    if (k === 'valeria' && !s.mx) o.push({ t: BL.mxQ[0], d: BL.mxQ[1], go: () => (s.served ? 'mx0' : 'nodrink') });
    if (k === 'valeria' && !s.mw) o.push({ t: BL.mwQ[0], d: BL.mwQ[1], go: 'mw' });
    if (k === 'valeria' && this.salsa()) o.push({ t: BL.claseQ[0], d: BL.claseQ[1], go: 'clase' });
    else o.push({ t: BL.danceQ[0], d: BL.danceQ[1], go: music ? 'dance' : 'danceNo' });
    if (!s.week[k] && BAR_WEEK[k]) o.push({ t: BL.weekQ[0], d: BL.weekQ[1], go: 'week', fx: () => { s.week[k] = 1; } });
    if (guest && s.served && s.toasted) o.push({ t: BL.otraQ[0], d: BL.otraQ[1], go: 'otra' });
    o.push(guest ? { t: BL.byeQ[0], d: BL.byeQ[1], go: 'by0' } : { t: BL.byeX[0], d: BL.byeX[1], go: 'byeX' });
    return o;
  },
  wishFor(k) { const r = this.sess.round; return r >= 2 ? 'agua' : BAR_LIKES[k][r] && this.drinkOk(BAR_LIKES[k][r]) ? BAR_LIKES[k][r] : (BAR_LIKES[k][r] === 'margarita' ? 'mojito' : BAR_LIKES[k][r] === 'jamaica' ? 'refresco' : 'cana'); },
  wishS(k) {
    const s = this.sess, g = this.group();
    for (const x of g) s.wish[x] = this.wishFor(x);
    if (g.length > 1) this.unlock('vosotros');
    const me = BAR_DRINKS[s.wish[k]], other = g.find(x => x !== k);
    let es = (s.round >= 2 ? 'Yo ya, agua. ¡Que mañana hay que madrugar! ' : '') + 'Para mí, ' + me.es + '.', de = (s.round >= 2 ? 'Ich nehme jetzt Wasser. Morgen muss man früh raus! ' : '') + 'Für mich ' + me.de + '.';
    if (other) { es += ' Y ' + NPCS[other].name + ' quiere ' + BAR_DRINKS[s.wish[other]].es + '.'; de += ' Und ' + NPCS[other].name + ' möchte ' + BAR_DRINKS[s.wish[other]].de + '.'; }
    return [es + ' ¡Pide tú en la barra!', de + ' Bestell du an der Theke!'];
  },
  occ(k) {
    const r = seeded(this.night() * 13 + BAR_GUESTS.indexOf(k) * 7 + 3)();
    if (r < 0.15) return 'cumple';
    if (r < 0.32) return 'exito';
    if (k === 'mia' && r < 0.45) return 'despedida';
    return 'gen';
  },
  toastStart(k) { S.tmp.occ = this.sess.toastN ? 'gen' : this.occ(k); return 'b0'; },
  toastS(k) {
    const o = S.tmp.occ || 'gen', s = this.sess;
    let L = o === 'exito' ? [BAR_NEWS[k][0] + ' ¡Hay que brindar!', BAR_NEWS[k][1] + ' Darauf müssen wir anstoßen!'] : BAR_OCC[o].intro;
    if (s.mine === 'agua') L = [BL.water[0] + ' ' + L[0], BL.water[1] + ' ' + L[1]];
    return L;
  },
  toastOpts(k) {
    const O = BAR_OCC[S.tmp.occ || 'gen'];
    const ok = O.ok.map(t => ({ t, d: 'Trinkspruch', go: 'b1' })), no = O.no.map(t => ({ t, d: 'Trinkspruch', go: 'bx', fx: () => { S.tmp.tno = t; } }));
    return shuffle(ok.slice(0, 2).concat(shuffle(no).slice(0, 2)));
  },
  toastDone(k, eyes) {
    const s = this.sess;
    s.toasted = true; s.toastN = (s.toastN || 0) + 1; S.bar.toasts++;
    if (eyes) S.bar.toastOk++;
    this.unlock('brindar');
    const n = Dlg.npc, M = Game.M;
    if (n) for (let i = 0; i < 3; i++) fxAdd(M, 'heart', n.x - 3 + Math.random() * 8, n.y - 22, { vz: 10 + i * 4, vx: (Math.random() - 0.5) * 8, life: 1.2 + i * 0.15, max: 1.4 });
    if (eyes && (!s.ptT || s.ptT !== k)) { s.ptT = k; Vec.addPts(k, 1); }
    UI.updateHud(); Game.dirty = true;
  },
  mxOpts(i) {
    const st = BAR_MX_STEPS[i];
    return shuffle(BAR_MX_MOVES.map((m, j) => ({ t: m[0], d: m[1], go: j === st[2] ? (i < 3 ? 'mx' + (i + 2) : 'mx5') : 'mxw', fx: () => { S.tmp.mxi = i; } })));
  },
  mxDone() { const s = this.sess; s.mx = true; S.bar.mex++; this.toastDone('valeria', true); this.unlock('brindar'); },
  mwS() {
    const seen = S.bar.mxSeen, fresh = BAR_MX.map((p, i) => i).filter(i => !seen.includes(i)), pick = (fresh.length ? fresh : BAR_MX.map((p, i) => i)).slice(0, 2);
    for (const i of pick) if (!seen.includes(i)) seen.push(i);
    this.sess.mw = true; Game.dirty = true;
    const [a, b] = pick.map(i => BAR_MX[i]);
    return ['Mira: en España dicen «' + a[0] + '» y en México decimos «' + a[1] + '». Y en vez de «' + b[0] + '», decimos «' + b[1] + '». ¡Apúntalo en tu libreta!', 'Schau: In Spanien sagt man „' + a[0] + '", in Mexiko „' + a[1] + '" (' + a[2] + '). Und statt „' + b[0] + '" sagen wir „' + b[1] + '" (' + b[2] + '). (Steht jetzt in deiner Libreta unter „México".)'];
  },
  otraS() { const s = this.sess; s.served = false; s.toasted = false; s.wish = {}; s.ultima = s.ultima || false; return s.round >= 2 && !s.food ? BL.otraFood : BL.otra1; },
  bye(k) {
    const s = this.sess, D = S.bar.date;
    s.bye[k] = true;
    if (D && D.ks.includes(k)) {
      Vec.addPts(k, 2);
      if (D.ks.every(x => s.bye[x])) { D.st = 'done'; D.stay = true; }
      setTimeout(() => Mov.recv(k, 'gracias'), 45000);
    }
    this.unlock('francesa');
    Game.dirty = true;
  },
  // Andrés live, Valerias Kurs, Tanzen mit Freunden
  danceWith(k, style) {
    const n = Dlg.npc;
    Dlg.after = () => Dance.start({ style: style || Mus.style() || 'salsa', caller: k, partner: k === 'valeria' && this.salsa() ? null : n });
  },
  // ---------- Verabredungen ----------
  tick() {
    if (!S || !S.bar) return;
    const D = S.bar.date, now = Date.now(), inBar = Game.mapId === 'bar';
    if (D) {
      if (D.st === 'set' && now >= D.at) {
        D.st = 'wait'; D.arr = now; Game.dirty = true;
        if (inBar) { this.reapply(); UI.toast(this.names(D.ks) + (D.ks.length > 1 ? ' han llegado.' : ' ha llegado.') + ' (am Fass)'); }
        else Mov.recv(D.ks[0], 'llegue');
      }
      if (D.st === 'wait' && inBar && !D.seenHere) { D.seenHere = true; }
      if (D.st === 'wait' && !inBar && !D.late && now - D.arr > 15 * 60000) { D.late = true; Mov.recv(D.ks[0], 'donde'); }
      if (D.st === 'wait' && !inBar && now - D.arr > 40 * 60000) this.stood();
      if ((D.st === 'set' || D.st === 'wait') && D.night !== this.night() && now - D.at > 3600000) this.stood();
    }
    if (this.bld) {
      const op = this.open();
      if (this.bld.open !== op) {
        this.bld.open = op;
        const a = cached('b:bar:' + op, () => buildingArt('bar', 8, 8, 17, { closed: !op }));
        this.bld.frames = a.frames; this.bld.lights = a.lights;
      }
    }
    if (typeof Mov !== 'undefined') Mov.tick();
  },
  names(ks) { return joinES(ks.map(k => NPCS[k].name)); },
  stood() {
    const D = S.bar.date; if (!D) return;
    for (const k of D.ks) { const F = Vec.f(k); F.pts = Math.max(0, F.pts - 1); }
    S.bar.stood = { k: D.ks[0], night: this.night() };
    Mov.recv(D.ks[0], 'plantado');
    S.bar.date = null; Game.dirty = true;
    this.reapply();
  },
  reapply() { const M = World.maps.bar; if (M) { for (const n of M.npcs) n.pk = null; Vec.apply(M, true); } const Tn = World.maps.town; if (Tn) Vec.apply(Tn, true); },
  setDate(ks, at, slot) {
    S.bar.date = { ks, at, st: 'set', night: this.night(), slot, made: Date.now() };
    Game.dirty = true; UI.updateHud();
  },
  // ---------- Ein- und Ausgang ----------
  onEnter(id, prev) {
    if (!S || !S.bar) return;
    if (id === 'bar') {
      if (prev && prev !== 'bar') { S.bar.sess = barSess(); S.bar.visits++; this.clearItems(); }
      const D = S.bar.date, h = Vec.hour();
      if (h >= 22 || h < 6) this.unlock('salir');
      if (this.wd() === 0 && h >= 12 && h < 15) setTimeout(() => UI.toast('Sonntagmittag: Zeit für den Vermut!'), 800);
      if (D && D.st === 'wait') setTimeout(() => UI.toast(this.names(D.ks) + ' ' + (D.ks.length > 1 ? 'warten' : 'wartet') + ' am Fass auf dich.'), 700);
      this.reapply();
    }
  },
  leave() {
    const D = S.bar.date, s = this.sess;
    if (D && D.st === 'here') {
      const gone = D.ks.filter(k => !s.bye[k]);
      if (gone.length) { this.unlock('francesa'); for (const k of gone) setTimeout(() => Mov.recv(k, 'francesa'), 20000); }
      S.bar.date = null;
    } else if (D && D.st === 'done') S.bar.date = null;
    else if (D && D.st === 'wait' && Game.mapId === 'bar') { D.st = 'wait'; }
    if (typeof Dance !== 'undefined' && Dance.on) Dance.stop(true);
    this.clearItems();
    Game.dirty = true;
  },
  // ---------- Aktionen ----------
  doAct(it, key) {
    const p = Game.player;
    if (key === 'gramola') { const dx = it.x - p.x, dy = it.y - p.y; p.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 3) : (dy < 0 ? 2 : 0); Mus.panel(); return; }
    if (key === 'bailar') {
      const st = Mus.style();
      if (!st) { Say.show('Sin música no se puede bailar. ¿Pones algo en la gramola?', 'Ohne Musik kann man nicht tanzen. Wirfst du etwas in die Musikbox?'); return; }
      const g = this.group(), M = Game.M, fr = g.map(k => M.npcs.find(n => n.id === k)).find(Boolean);
      Dance.start({ style: st, caller: this.live() ? 'andres' : this.salsa() ? 'valeria' : fr ? fr.id : 'lola', partner: fr || null });
    }
  },
  // ---------- Bewegung in der Bar ----------
  update(dt) {
    this.t += dt; this.tickT -= dt;
    if (this.tickT <= 0) { this.tickT = 2; this.tick(); }
    const M = Game.M;
    if (Game.mapId === 'bar' && M) {
      const b = typeof Mus !== 'undefined' ? Mus.beat() : this.t * 2;
      for (const n of M.npcs) {
        if (n.hide || !n.dance || (Dlg.active && Dlg.npc === n) || n.inDance) continue;
        const bi = Math.floor(b), ph = (n.x / T + n.y / T) % 2;
        n.dir = [n.dir0, 0, n.dir0, (n.dir0 + 2) % 4][(bi + Math.floor(ph)) % 4] ?? n.dir0;
        n.fr = (bi & 1) ? 1 : 2;
      }
    }
    if (typeof Mus !== 'undefined') Mus.update(dt);
    if (typeof Dance !== 'undefined') Dance.update(dt);
  },
  migrate(o) {
    const v = o && typeof o === 'object' ? o : {}, d = Object.assign(barState(), v);
    d.dance = Object.assign(barState().dance, v.dance || {}); d.dance.best = Object.assign({}, (v.dance && v.dance.best) || {});
    d.cult = Object.assign({}, v.cult || {}); d.mxSeen = Array.isArray(v.mxSeen) ? v.mxSeen.filter(i => BAR_MX[i]) : [];
    d.mxQuiz = Object.assign({ best: 0, n: 0 }, v.mxQuiz || {});
    d.mov = Object.assign(barState().mov, v.mov || {});
    d.mov.contacts = Array.isArray(d.mov.contacts) ? d.mov.contacts.filter(k => BAR_GUESTS.includes(k)) : [];
    d.mov.chats = Object.assign({}, d.mov.chats || {}); d.mov.unread = Object.assign({}, d.mov.unread || {});
    if (d.date && !(Array.isArray(d.date.ks) && d.date.ks.every(k => BAR_GUESTS.includes(k)))) d.date = null;
    if (d.sess && typeof d.sess === 'object') d.sess = Object.assign(barSess(), d.sess); else d.sess = null;
    return d;
  }
};

// ---------- Dialoge ----------
const payNodes = {
  k1: { s: () => Bar.k1S()[0], d: () => Bar.k1S()[1], speak: true, pay: true, g: { son: 'das macht – von „ser"', cada: '„cada uno" = jeder', medias: '„a medias" = halbe-halbe (zu zweit)', escote: '„a escote" = alle zahlen gleich viel' } },
  payExact: { s: BL.payExact[0], d: BL.payExact[1], fx: () => Bar.paid(), go: 'after' },
  payChange: { s: BL.payChange[0], d: BL.payChange[1], g: { vuelta: 'das Wechselgeld' }, fx: () => Bar.paid(), opts: () => (Bar.tipOk() ? [{ t: BL.tipQ[0], d: BL.tipQ[1], go: 'tip', fx: () => Bar.tip() }] : []).concat([{ t: BL.thanks[0], d: BL.thanks[1], go: 'after' }]) },
  payShort: { s: BL.payShort[0], d: BL.payShort[1], speak: true, pay: true, g: { faltan: 'es fehlen – von „faltar"' } },
  card: {
    get pay() { return S.tmp.price < 500; },
    s: () => (S.tmp.price < 500 ? BL.cardNo : BL.cardOk)[0], d: () => (S.tmp.price < 500 ? BL.cardNo : BL.cardOk)[1], g: { efectivo: '„en efectivo" = bar', partir: '„a partir de" = ab' },
    fx: () => { if (S.tmp.price < 500) { Money.add(S.tmp.price); S.tmp.tray = []; S.tmp.card = false; } else Bar.paid(); },
    go: () => (S.tmp.price < 500 ? null : 'after')
  },
  tip: { s: BL.tipR[0], d: BL.tipR[1], g: { cariño: 'Schätzchen – liebevolle Anrede, in Spanien sehr üblich' }, go: 'after' },
  after: { s: () => (S.tmp.what === 'tab' ? BL.afterT : BL.afterR)[0], d: () => (S.tmp.what === 'tab' ? BL.afterT : BL.afterR)[1], end: true }
};
DIALOGS.lola = {
  start: () => { Vec.cur = 'lola'; return S_met('lola') ? Bar.lolaStart() : 'i0'; },
  nodes: Object.assign({
    i0: { s: '¡Hola, guap[o|a]! Bienvenid[o|a] al Farolillo. Soy Lola. ¿Es la primera vez que vienes?', d: 'Hallo, du Hübsche[r]! Willkommen im Farolillo. Ich bin Lola. Bist du zum ersten Mal hier?', g: { guapo: '„guapo/guapa" – hübsch; in Spanien eine freundliche Anrede, auch unter Fremden', guapa: '„guapa" – hübsch; in Spanien eine freundliche Anrede', bienvenido: 'willkommen', bienvenida: 'willkommen' }, opts: [{ t: 'Sí, es la primera vez.', d: 'Ja, zum ersten Mal.', go: 'i1' }, { t: 'Sí. ¡Qué bar tan bonito!', d: 'Ja. Was für eine schöne Bar!', go: 'i1' }] },
    i1: { s: 'Pues mira: aquí, con cada bebida, te pongo una tapa. ¡Gratis! Así se hace en muchos bares de España.', d: 'Also schau: Hier bekommst du zu jedem Getränk eine Tapa. Gratis! So macht man das in vielen Bars in Spanien.', g: { tapa: 'die Tapa – kleines Häppchen zum Getränk', gratis: 'umsonst' }, fx: () => meet('lola'), go: 'hub' },
    hub: { s: () => Bar.hubS()[0], d: () => Bar.hubS()[1], g: { pongo: 'ich stelle hin – von „poner"; „¿Qué te pongo?" = Was darf\'s sein?', os: 'euch' }, opts: () => Bar.hubOpts() },
    gw: { s: BL.gw[0], d: BL.gw[1], g: { vais: 'ihr geht/werdet – von „ir"; „vais a tomar" = ihr werdet nehmen' }, opts: [{ t: BL.gwOk[0], d: BL.gwOk[1], go: 'gw2' }] },
    gw2: { s: BL.gw2[0], d: BL.gw2[1] + ' (Sprich mit deinen Freunden: „¿Qué queréis tomar?")', showDe: true, end: true },
    cB: { s: BL.sB[0], d: BL.sB[1], g: { caña: 'kleines Bier vom Fass (ca. 0,2 l)', tercio: 'Flasche Bier (ein Drittelliter)', clara: 'Radler (Bier mit Zitronenlimo)' }, opts: () => Bar.catOpts('B') },
    cV: { s: BL.sV[0], d: BL.sV[1], g: { tinto: 'Rotwein', blanco: 'Weißwein', grifo: '„de grifo" = vom Fass' }, opts: () => Bar.catOpts('V') },
    cC: { s: () => 'De cócteles tengo mojito y gin-tonic' + (Bar.mexNight() ? ' y, por la Noche mexicana, margarita' : '') + '. Sin alcohol, mojito sin y San Francisco.', d: () => 'An Cocktails habe ich Mojito und Gin Tonic' + (Bar.mexNight() ? ' und zur Mexikanischen Nacht Margarita' : '') + '. Ohne Alkohol: alkoholfreien Mojito und San Francisco.', opts: () => Bar.catOpts('C') },
    cS: { s: () => 'Sin alcohol tengo cerveza sin, mosto, refresco de limón, zumo de naranja y agua con gas' + (Bar.mexNight() ? '. Y hoy, agua de jamaica y horchata' : '') + '.', d: () => 'Ohne Alkohol habe ich alkoholfreies Bier, Traubensaft, Zitronenlimo, Orangensaft und Sprudelwasser' + (Bar.mexNight() ? '. Und heute Agua de jamaica und Horchata' : '') + '.', g: { mosto: 'der Traubensaft', zumo: 'der Saft' }, opts: () => Bar.catOpts('S') },
    cR: { s: BL.sR[0], d: BL.sR[1], g: { raciones: 'Portionen (zum Teilen)', bravas: 'Patatas bravas – Kartoffeln mit scharfer Soße', calamares: 'frittierte Tintenfischringe' }, opts: () => Bar.racOpts() },
    fw: { s: () => Bar.fwS()[0], d: () => Bar.fwS()[1], opts: () => Bar.fwOpts() },
    serve: { fx: () => Bar.serve(), s: () => Bar.serveS()[0], d: () => Bar.serveS()[1], g: { marchando: '„¡Marchando!" = Kommt sofort!', tenéis: 'ihr habt – von „tener"' }, go: () => Bar.afterServe() },
    serveR: { fx: () => Bar.serveR(), s: () => '¡Marchando ' + BAR_RACIONES[Bar.sess.racion].es + '! Para compartir, ¿no?', d: () => 'Kommt sofort: ' + BAR_RACIONES[Bar.sess.racion].de + '! Zum Teilen, oder?', g: { compartir: 'teilen' }, go: () => (Bar.group().length ? 'pg' : 'p0') },
    fwx: { s: () => Bar.fwxS()[0], d: () => Bar.fwxS()[1], showDe: true, go: 'pg' },
    p0: { s: () => (Bar.sess.order.total === 100 ? 'Es un euro.' : 'Son {total}.') + ' ' + BL.p0[0], d: () => 'Das macht {totalDe}. ' + BL.p0[1], g: { cobro: 'ich kassiere – von „cobrar"', apunto: 'ich schreibe auf – von „apuntar"' }, opts: [{ t: BL.payNow[0], d: BL.payNow[1], go: 'k1', fx: () => { S.tmp.split = null; S.tmp.what = 'round'; Bar.price(Bar.sess.order.total); } }, { t: BL.apunta[0], d: BL.apunta[1], go: 'apunta', fx: () => { Bar.sess.tab += Bar.sess.order.total; Bar.sess.owe = 0; Game.dirty = true; } }] },
    apunta: { s: BL.apuntaR[0], d: BL.apuntaR[1], end: true },
    pg: { s: () => Bar.groupPayS()[0], d: () => Bar.groupPayS()[1], g: { quieto: '„¡Quieto!" = Halt! (Stopp!)', quieta: '„¡Quieta!" = Halt! (Stopp!)', toca: '„me toca a mí" = ich bin dran' }, opts: () => Bar.groupPayOpts() },
    pgf: { s: BL.pgThanksR[0], d: BL.pgThanksR[1], end: true },
    cobrar: { s: () => (Bar.sess.tab === 100 ? 'A ver… Es un euro.' : 'A ver… Son {total}.'), d: 'Mal sehen … Das macht {totalDe}.', speak: true, pay: true },
    nada: { s: BL.nadaR[0], d: BL.nadaR[1], end: true }
  }, payNodes)
};
DIALOGS.barAmigo = {
  start: () => Bar.amiStart(),
  nodes: {
    g0: { s: BL.greet[0], d: BL.greet[1], opts: () => Bar.greetOpts(Dlg.npc.id) },
    g1: { fx: () => Bar.greetFx(Dlg.npc.id), s: () => Bar.greetR(Dlg.npc.id)[1], d: () => Bar.greetR(Dlg.npc.id)[2], showDe: () => !Bar.greetR(Dlg.npc.id)[0], go: 'hub' },
    hub: { s: () => Bar.amiHub(Dlg.npc.id)[0], d: () => Bar.amiHub(Dlg.npc.id)[1], opts: () => Bar.amiOpts(Dlg.npc.id) },
    wish: { s: () => Bar.wishS(Dlg.npc.id)[0], d: () => Bar.wishS(Dlg.npc.id)[1], go: 'hub' },
    b0: { s: () => Bar.toastS(Dlg.npc.id)[0], d: () => Bar.toastS(Dlg.npc.id)[1], g: { brindamos: 'stoßen wir an – von „brindar"', brindar: 'anstoßen' }, opts: () => Bar.toastOpts(Dlg.npc.id) },
    bx: { s: () => (BAR_TNO[S.tmp.tno] || BAR_TNO['¡Jesús!'])[0], d: () => (BAR_TNO[S.tmp.tno] || BAR_TNO['¡Jesús!'])[1], showDe: true, opts: () => Bar.toastOpts(Dlg.npc.id) },
    b1: { s: BL.toastOk[0], d: BL.toastOk[1], g: { mírame: 'schau mich an – von „mirar"', ojos: 'die Augen' }, opts: () => shuffle([{ t: BL.eyes[0], d: BL.eyes[1], go: 'b2' }, { t: BL.cups[0], d: BL.cups[1], go: 'b3' }]) },
    b2: { fx: () => Bar.toastDone(Dlg.npc.id, true), s: BL.eyesOk[0], d: BL.eyesOk[1], g: { suerte: 'das Glück – „mala suerte" = Pech' }, go: 'hub' },
    b3: { fx: () => Bar.toastDone(Dlg.npc.id, false), s: BL.eyesNo[0], d: BL.eyesNo[1], showDe: true, go: 'hub' },
    nodrink: { s: BL.noDrink[0], d: BL.noDrink[1], go: 'hub' },
    mx0: { s: BL.mx0[0], d: BL.mx0[1], g: { pa: '„pa\'" = „para" (umgangssprachlich)', dentro: 'drinnen, hinein' }, opts: [{ t: BL.mxReady[0], d: BL.mxReady[1], go: 'mx1' }] },
    mx1: { s: BAR_MX_STEPS[0][0], d: BAR_MX_STEPS[0][1], opts: () => Bar.mxOpts(0) },
    mx2: { s: BAR_MX_STEPS[1][0], d: BAR_MX_STEPS[1][1], opts: () => Bar.mxOpts(1) },
    mx3: { s: BAR_MX_STEPS[2][0], d: BAR_MX_STEPS[2][1], opts: () => Bar.mxOpts(2) },
    mx4: { s: BAR_MX_STEPS[3][0], d: BAR_MX_STEPS[3][1], opts: () => Bar.mxOpts(3) },
    mxw: { s: BL.mxBad[0], d: BL.mxBad[1], go: () => 'mx' + ((S.tmp.mxi || 0) + 1) },
    mx5: { fx: () => Bar.mxDone(), s: BL.mxEnd[0], d: BL.mxEnd[1], g: { órale: '„¡Órale!" – mexikanisch: Super! / Los geht\'s!', disfrutarlos: 'sie genießen – von „disfrutar"' }, showDe: true, go: 'hub' },
    mw: { s: () => Bar.mwS()[0], d: () => Bar.mwS()[1], showDe: true, go: 'hub' },
    clase: { s: BL.clase[0], d: BL.clase[1], fx: () => Bar.danceWith('valeria', 'salsa'), end: true },
    dance: { s: BL.danceGo[0], d: BL.danceGo[1], fx: () => Bar.danceWith(Dlg.npc.id), end: true },
    danceNo: { s: BL.danceNo[0], d: BL.danceNo[1], g: { gramola: 'die Musikbox' }, go: 'hub' },
    week: { s: () => BAR_WEEK[Dlg.npc.id][0], d: () => BAR_WEEK[Dlg.npc.id][1], go: 'hub' },
    otra: { s: () => Bar.otraS()[0], d: () => Bar.otraS()[1], g: { guardo: 'ich halte frei – von „guardar"' }, end: true },
    by0: { s: () => (Bar.sess.ultima ? BL.by0b : BL.by0)[0], d: () => (Bar.sess.ultima ? BL.by0b : BL.by0)[1], g: { última: '„la última" = der letzte Drink', madrugo: 'ich stehe früh auf – von „madrugar"' }, opts: () => (Bar.sess.ultima ? [{ t: BL.byMe2[0], d: BL.byMe2[1], go: 'by2' }] : [{ t: BL.byLast[0], d: BL.byLast[1], go: 'by1', fx: () => { Bar.sess.ultima = true; Bar.sess.turn = 'friend'; Bar.sess.served = false; Bar.sess.wish = {}; } }, { t: BL.byNo[0], d: BL.byNo[1], go: 'by2' }]) },
    by1: { s: BL.by1[0], d: BL.by1[1], end: true },
    by2: { fx: () => Bar.bye(Dlg.npc.id), s: BL.by2[0], d: BL.by2[1], end: true },
    byeX: { s: BL.byeXR[0], d: BL.byeXR[1], end: true },
    live: { s: BL.live[0], d: BL.live[1], opts: [{ t: BL.liveYes[0], d: BL.liveYes[1], go: 'live1' }, { t: BL.liveNo[0], d: BL.liveNo[1], go: 'live2' }] },
    live1: { s: BL.danceGo[0], d: BL.danceGo[1], fx: () => { const n = Dlg.npc; Dlg.after = () => Dance.start({ style: 'cumbia', caller: 'andres', partner: null }); if (n) n.dir = 0; }, end: true },
    live2: { s: BL.liveNoR[0], d: BL.liveNoR[1], end: true }
  }
};
DIALOGS.cliente = {
  start: () => { S.tmp.cl = (BAR_CLI.findIndex((c, i) => 'cli' + i === Dlg.npc.id) + Bar.night()) % BAR_CLI_LINES.length; return 'c0'; },
  nodes: {
    c0: { s: () => BAR_CLI_LINES[S.tmp.cl][0], d: () => BAR_CLI_LINES[S.tmp.cl][1], opts: () => BAR_CLI_LINES[S.tmp.cl][2].map((o, i) => ({ t: o[0], d: o[1], go: 'c1', fx: () => { S.tmp.ci = i; } })) },
    c1: { s: () => BAR_CLI_LINES[S.tmp.cl][2][S.tmp.ci || 0][2], d: () => BAR_CLI_LINES[S.tmp.cl][2][S.tmp.ci || 0][3], g: { pegadiza: 'eingängig – „una canción pegadiza" = ein Ohrwurm', morro: '„¡Qué morro!" = Wie dreist!', pillado: '„me has pillado" = du hast mich erwischt' }, end: true }
  }
};
// Handynummer, versetzt worden
for (const k of BAR_GUESTS) {
  const D = DIALOGS[k], st0 = D.start;
  D.start = () => { const id = st0(); if (id === 'hi' && S.bar && S.bar.stood && S.bar.stood.k === k && S.bar.stood.night !== Bar.night()) return 'stood0'; return id; };
  Object.assign(D.nodes, {
    num: { s: BL.numR[0], d: BL.numR[1], fx: () => Mov.addContact(k), go: 'hub' },
    stood0: { s: BL.stood[0], d: BL.stood[1], g: { esperando: 'wartend – „te estuve esperando" = ich habe auf dich gewartet', pasó: 'es geschah – von „pasar"' }, opts: [{ t: BL.stoodA[0], d: BL.stoodA[1], go: 'stood1' }, { t: BL.stoodB[0], d: BL.stoodB[1], go: 'stood1' }] },
    stood1: { s: BL.stoodR[0], d: BL.stoodR[1], g: { avisas: 'du sagst Bescheid – von „avisar"' }, fx: () => { S.bar.stood = null; Game.dirty = true; }, go: 'hi' }
  });
}
for (const k of BAR_GUESTS) VEC_PLAN[k] = (p0 => (h, map) => { const g = Bar.guestSpec(k, h); return map === 'bar' ? g : (g ? null : (p0 ? p0(h, map) : null)); })(VEC_PLAN[k]);
VEC_PLAN.lola = (h, map) => (map === 'bar' && Bar.open(h) ? { at: [4, 5], dir: 0 } : null);
BAR_CLI.forEach((c, i) => { VEC_PLAN['cli' + i] = (h, map) => (map === 'bar' && Bar.crowd(h) > i ? Bar.cliSpec(i, h) : null); });

// ---------- Missionen ----------
QUESTS.tutear.next = 'bar';
Object.assign(QUESTS, {
  bar: { es: 'Pide algo en el bar El Farolillo.', de: 'In der Calle de las Flores, gleich neben dem Supermarkt, gibt es die Bar „El Farolillo" (12–2 Uhr). Geh hinein und bestell bei Lola etwas zu trinken.', count: () => Math.min(1, S.bar.drinks), total: 1, next: 'quedar', doneDe: '¡Salud! Zu jedem Getränk gab es eine Tapa.' },
  quedar: { es: 'Queda con un amigo en el bar.', de: 'Frag jemanden, mit dem du dich duzt, nach der Handynummer („¿Me das tu número?", ab ♥♥). Dann lad sie oder ihn mit dem Móvil (Handy-Knopf) ins Farolillo ein – und geh hin!', count: () => Math.min(1, S.bar.dates), total: 1, next: 'brindar', doneDe: 'Verabredet und getroffen – wie im echten Leben!' },
  brindar: { es: 'Brinda con un amigo.', de: 'Bestell etwas und stoß mit jemandem an: mit dem passenden Spruch und – ganz wichtig – mit Blick in die Augen!', count: () => Math.min(1, S.bar.toastOk), total: 1, next: 'bailar', doneDe: '¡Salud! Sieben Jahre Glück statt Pech.' },
  bailar: { es: 'Baila en la pista.', de: 'Tanz auf der Tanzfläche im Farolillo. Abends ab 20 Uhr läuft Musik – sonst wirf 50 Cent in die Musikbox.', count: () => Math.min(1, S.bar.dance.n), total: 1, next: 'mexicana', doneDe: '¡Qué bien bailas!' },
  mexicana: { es: 'Brinda a la mexicana con Valeria.', de: 'Valeria aus Guadalajara ist abends ab 20 Uhr oft im Farolillo (freitags ist Noche mexicana). Bestell etwas und frag sie: „¿Cómo se brinda en México?"', count: () => Math.min(1, S.bar.mex), total: 1, next: 'libre', doneDe: '¡Salud, dinero y amor!' }
});

// ---------- Anschlüsse ----------
if (typeof Dlg !== 'undefined' && typeof UI !== 'undefined') {
  // Freunde in der Bar: eigener Dialog
  const ds = Dlg.start.bind(Dlg);
  Dlg.start = (key, npc) => {
    if (npc && Game.mapId === 'bar' && BAR_GUESTS.includes(npc.id) && S_met(npc.id)) key = 'barAmigo';
    ds(key, npc);
  };
  // Ein- und Ausgang: geschlossen, Rechnung offen, ohne Tschüss gegangen
  // (Game steht erst in main.js – dort ruft boot() Bar.hookGame() auf)
  Bar.hookGame = () => {
  const tr = Game.transition.bind(Game);
  Game.transition = to => {
    if (Game.busy) return;
    if (S && S.bar && to.map === 'bar' && Game.mapId !== 'bar' && !Bar.open()) { Bar.closedBack(); return; }
    if (S && S.bar && Game.mapId === 'bar' && to.map !== 'bar') { if (Bar.mustPay()) { Bar.blockExit(); return; } Bar.leave(); }
    tr(to);
  };
  const bl = Game.blocked.bind(Game);
  Game.blocked = () => bl() || (typeof Dance !== 'undefined' && Dance.on);
  const da = Game.doAct.bind(Game);
  Game.doAct = (it, key) => { const A = ACTS[key]; if (A && A.bar) { Bar.doAct(it, key); return; } da(it, key); };
  };
  const vu = Vec.update.bind(Vec);
  Vec.update = dt => { vu(dt); if (S && !Game.title) Bar.update(dt); else if (typeof Mus !== 'undefined') Mus.update(dt); };
  const vo = Vec.onEnter.bind(Vec);
  Vec.onEnter = (id, prev) => { vo(id, prev); Bar.onEnter(id, prev); };
  // Sitzen auf Stühlen, Tanzen
  const vp = Vec.place.bind(Vec);
  Vec.place = (M, n, spec) => {
    const s2 = spec && (spec.chair || spec.dance) ? { at: spec.chair || spec.dance, dir: spec.chair ? 0 : spec.dir || 0 } : spec;
    vp(M, n, s2);
    n.dance = !!(spec && spec.dance); n.inDance = false;
    if (spec && spec.chair) { n.sit = true; n.sy = n.y + 0.5; }
  };
  // Karten: Tanzfläche antippbar, Fassade merken
  const wg = World.get;
  World.get = id => {
    const M = wg(id);
    if (id === 'bar' && !M._bar) {
      M._bar = true;
      M.inter.push({ kind: 'prop', es: 'la pista de baile', de: 'die Tanzfläche', verb: 'Bailar', act: ['bailar'], x: 15.5 * T, y: 9.5 * T, rect: [12 * T, 7 * T, 7 * T, 4 * T], tx: 15, ty: 9, fw: 1, fh: 1, reach: 2.2 });
      for (const e of M.ents) { if (e.type === 'papelPicado') e.mex = 1; if (e.type === 'farolillos' && e.x > 9 * T) e.mex = -1; }
    }
    if (id === 'town' && !M._barB) {
      M._barB = true;
      Bar.bld = M.ents.find(e => e.kind === 'bld' && e.x === 38 * T && e.y === 31 * T) || null;
      if (Bar.bld) Bar.bld.open = true;
    }
    if (id === 'bar') { const mx = Bar.mexNight(); for (const e of M.ents) if (e.mex) e.hide = e.mex > 0 ? !mx : mx; }
    return M;
  };
  // Handynummer im Gespräch
  const ho = Vec.hubOpts.bind(Vec);
  Vec.hubOpts = k => {
    const o = ho(k), F = Vec.f(k);
    if (BAR_GUESTS.includes(k) && Vec.lvl(k) >= 1 && !(VEC_FORMAL[k] && !F.tu) && !S.bar.mov.contacts.includes(k)) o.splice(Math.max(0, o.length - 1), 0, { t: BL.num[0], d: BL.num[1], go: 'num' });
    return o;
  };
  // Stadtkarte: Ziele
  const mt = MapUI.targets.bind(MapUI);
  MapUI.targets = () => {
    const out = mt(), q = S.quest, M = World.get('town'), vis = k => { const n = M.npcs.find(x => x.id === k); return !!(n && !n.hide); };
    if (q === 'bar' || q === 'brindar' || q === 'bailar') out.push(['bar', 'Misión']);
    if (q === 'quedar') {
      if (S.bar.date) out.push(['bar', 'Misión']);
      else if (!S.bar.mov.contacts.length) { const k = BAR_GUESTS.filter(x => S_met(x) && vis(x) && !(VEC_FORMAL[x] && !Vec.f(x).tu)).sort((a, b) => Vec.f(b).pts - Vec.f(a).pts)[0]; if (k) out.push(['@' + k, 'Misión']); }
    }
    if (q === 'mexicana') out.push(!S_met('valeria') && vis('valeria') ? ['@valeria', 'Misión'] : ['bar', 'Misión']);
    if (S.bar.date && q !== 'quedar') out.push(['bar', 'Cita']);
    return out;
  };
  const wd = MapUI.whyDe.bind(MapUI);
  MapUI.whyDe = w => (w === 'Cita' ? 'Deine Verabredung im Farolillo' : wd(w));
}

// Für die Wörterbuchprüfung
Bar.texts = () => {
  const t = [], P = a => { if (a && typeof a[0] === 'string') t.push(a[0]); };
  for (const id in BAR_DRINKS) { const D = BAR_DRINKS[id]; t.push(cap(D.es) + ', por favor.', D.es, 'dos ' + D.pl, 'tres ' + D.pl); for (const g of ['él', 'ella']) t.push('Para ' + g + ', ' + D.es + '.'); }
  for (const id in BAR_RACIONES) t.push(cap(BAR_RACIONES[id].es) + ', por favor.', '¡Marchando ' + BAR_RACIONES[id].es + '! Para compartir, ¿no?', cap(BAR_RACIONES[id].es.replace('una de ', '')));
  for (const id in BAR_TAPAS) t.push('Y de tapa, ' + BAR_TAPAS[id][0]);
  t.push('¡Marchando! Aquí tienes: una caña y un tinto de verano. Lo de siempre: un vermut. Aquí tenéis: dos cañas.', 'Es un euro. Son dos euros. A ver… Son tres euros.');
  for (const k in BAR_OCC) { P(BAR_OCC[k].intro); t.push(...BAR_OCC[k].ok, ...BAR_OCC[k].no); }
  for (const k in BAR_NEWS) t.push(BAR_NEWS[k][0] + ' ¡Hay que brindar!');
  for (const k in BAR_TNO) P(BAR_TNO[k]);
  BAR_MX_STEPS.forEach(P); BAR_MX_MOVES.forEach(P); BAR_MX.forEach(p => t.push(p[0], p[1]));
  for (const c of BAR_CULT) { P(c.t); P(c.es); P(c.mx); }
  for (const k in BL) P(BL[k]);
  for (const k in BAR_GREET) for (const g in BAR_GREET[k]) t.push(BAR_GREET[k][g][1]);
  for (const x of [BAR_WEEK, BAR_HUBL]) for (const k in x) P(x[k]);
  for (const c of BAR_CLI_LINES) { t.push(c[0]); for (const o of c[2]) t.push(o[0], o[2]); }
  for (const k of BAR_GUESTS) { t.push('¿Y para ' + NPCS[k].name + '?', 'Y ' + NPCS[k].name + ' quiere un mojito.', '«¡Eh, {name}! ¡Que yo te he pedido un mojito!», dice ' + NPCS[k].name + '. Lola se ríe: «¡No pasa nada! Te lo cambio».', '«¡Quieto, {name}! Esta ronda me toca a mí», dice ' + NPCS[k].name + '.', '«¡Quieta, {name}! Esta ronda me toca a mí», dice ' + NPCS[k].name + '.'); }
  t.push('Yo ya, agua. ¡Que mañana hay que madrugar! Para mí, un agua con gas. ¡Pide tú en la barra!');
  t.push('Mira: en España dicen «vale» y en México decimos «sale». Y en vez de «el coche», decimos «el carro». ¡Apúntalo en tu libreta!');
  t.push('De cócteles tengo mojito y gin-tonic y, por la Noche mexicana, margarita. Sin alcohol, mojito sin y San Francisco.', 'Sin alcohol tengo cerveza sin, mosto, refresco de limón, zumo de naranja y agua con gas. Y hoy, agua de jamaica y horchata.');
  for (const k in SIGNS) if (['tapasBar', 'programaBar'].includes(k)) { const sg = SIGNS[k](); t.push(sg.title); sg.lines.forEach(P); }
  t.push('El Farolillo', '¡Abierto! Pasa y tómate algo.', 'Cerrado. Abrimos a las doce.', 'Sin música no se puede bailar. ¿Pones algo en la gramola?');
  for (let wd = 0; wd < 7; wd++) { Bar.wdOver = wd; P(Bar.todayLine()); } Bar.wdOver = null;
  for (const k in VEC_INTRO.valeria) { const n = VEC_INTRO.valeria[k]; t.push(n.s); (n.opts || []).forEach(o => t.push(o.t)); }
  for (const x of [VEC_DAYR, VEC_HUB, VEC_BYE, VEC_WHEN]) P(x.valeria);
  P(VEC_WHEN.lola); VEC_OLD.lola.forEach(P);
  for (const i in BAR_CLI) { const N = NPCS['cli' + i]; t.push(N.role, N.mood); }
  t.push('camarera', 'alegre', 'profesora de baile', 'muy alegre', 'la pista de baile', 'Tapas y raciones', 'Tapas', 'Raciones');
  return t;
};
