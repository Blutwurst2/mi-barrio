'use strict';
// =====================================================================
// Wörterbuch Spanisch → Deutsch (offline)
// LEX: Grundform → [Bedeutung, Wortart]   FORMS: Form → [Grundform, Hinweis]
// =====================================================================
const LEX = {
  a: ['zu, nach, an; (vor Personen) –', 'Präposition'], abrir: ['öffnen, aufmachen', 'Verb'], acabar: ['beenden; „acabar de" + Infinitiv = gerade etwas getan haben', 'Verb'],
  adiós: ['tschüss, auf Wiedersehen', 'Ausruf'], agua: ['das Wasser', 'Substantiv f (el agua)'], ah: ['ah', 'Ausruf'], ahora: ['jetzt', 'Adverb'],
  al: ['= a + el: zum, zur, an den', 'Präposition + Artikel'], alegre: ['fröhlich', 'Adjektiv'], alemania: ['Deutschland', 'Name (Land)'],
  algo: ['etwas', 'Pronomen'], alguno: ['irgendein(e), welche', 'Adjektiv/Pronomen'], allí: ['dort', 'Adverb'], aprender: ['lernen', 'Verb'],
  aquí: ['hier', 'Adverb'], arbusto: ['der Strauch, der Busch', 'Substantiv m'], austria: ['Österreich', 'Name (Land)'], autobús: ['der Bus', 'Substantiv m'],
  ay: ['ach, oh (je)', 'Ausruf'], balón: ['der Ball', 'Substantiv m'], banco: ['die Bank (zum Sitzen; auch: Geldinstitut)', 'Substantiv m'],
  barrio: ['das (Stadt-)Viertel', 'Substantiv m'], berlín: ['Berlin', 'Name (Stadt)'], biblioteca: ['die Bibliothek, die Bücherei', 'Substantiv f'],
  bicicleta: ['das Fahrrad', 'Substantiv f'], bien: ['gut', 'Adverb'], bienvenido: ['willkommen', 'Adjektiv'], bonito: ['hübsch, schön', 'Adjektiv'],
  bueno: ['gut; am Satzanfang: „also, …"', 'Adjektiv'], buzón: ['der Briefkasten', 'Substantiv m'], cafetera: ['die Kaffeemaschine', 'Substantiv f'],
  café: ['der Kaffee; das Café', 'Substantiv m'], caja: ['die Kiste, die Schachtel; die Kasse', 'Substantiv f'], calle: ['die Straße', 'Substantiv f'],
  camarero: ['der Kellner', 'Substantiv m'], cansado: ['müde', 'Adjektiv'], casa: ['das Haus; das Zuhause', 'Substantiv f'],
  centro: ['das Zentrum, die Innenstadt', 'Substantiv m'], cerca: ['in der Nähe, nah', 'Adverb'], cerrado: ['geschlossen, zu', 'Adjektiv'],
  cierto: ['sicher, wahr; „por cierto" = übrigens', 'Adjektiv'], cinco: ['fünf', 'Zahl'], cincuenta: ['fünfzig', 'Zahl'], cine: ['das Kino', 'Substantiv m'],
  claro: ['klar, natürlich; hell', 'Adjektiv/Adverb'], con: ['mit', 'Präposition'], conmigo: ['mit mir', 'Pronomen'], conocer: ['kennen; kennenlernen', 'Verb'],
  cortado: ['der Cortado (Espresso mit etwas Milch)', 'Substantiv m'], cosa: ['die Sache, das Ding', 'Substantiv f'], cruasán: ['das Croissant', 'Substantiv m'],
  cuadro: ['das Bild, das Gemälde', 'Substantiv m'], cuarenta: ['vierzig', 'Zahl'], cumplido: ['erfüllt, erledigt', 'Adjektiv'], cómo: ['wie', 'Fragewort'],
  dar: ['geben', 'Verb'], de: ['von, aus; (Besitz) des/der', 'Präposition'], del: ['= de + el: vom, des', 'Präposition + Artikel'],
  desde: ['seit; von … aus', 'Präposition'], despacio: ['langsam', 'Adverb'], dos: ['zwei', 'Zahl'], día: ['der Tag', 'Substantiv m'], dónde: ['wo', 'Fragewort'],
  el: ['der (bestimmter Artikel, männlich)', 'Artikel'], en: ['in, an, auf', 'Präposition'], encantar: ['sehr gefallen; „me encanta" = ich liebe es', 'Verb'],
  encantado: ['erfreut; „encantado/a" = freut mich (beim Kennenlernen)', 'Adjektiv'], energía: ['die Energie', 'Substantiv f'], entonces: ['dann, also', 'Adverb'],
  ernesto: ['Ernesto', 'Name'], ese: ['diese(r) da, jene(r)', 'Pronomen'], español: ['Spanisch; spanisch; der Spanier', 'Substantiv m / Adjektiv'],
  esquina: ['die Ecke (außen, Straßenecke)', 'Substantiv f'], este: ['diese(r)', 'Pronomen'], estantería: ['das Regal', 'Substantiv f'],
  estar: ['sein (Ort, Zustand)', 'Verb'], euro: ['der Euro', 'Substantiv m'], explorar: ['erkunden', 'Verb'], familia: ['die Familie', 'Substantiv f'],
  farola: ['die Straßenlaterne', 'Substantiv f'], favor: ['der Gefallen; „por favor" = bitte', 'Substantiv m'], fin: ['das Ende; „por fin" = endlich', 'Substantiv m'],
  flor: ['die Blume', 'Substantiv f'], fuente: ['der Brunnen; die Quelle', 'Substantiv f'], fútbol: ['der Fußball (Sport)', 'Substantiv m'],
  gato: ['die Katze, der Kater', 'Substantiv m'], genial: ['super, genial', 'Adjektiv'], gente: ['die Leute (im Spanischen Singular!)', 'Substantiv f'],
  gracias: ['danke', 'Ausruf'], gustar: ['gefallen; „me gusta" = ich mag (es)', 'Verb'], haber: ['haben (Hilfsverb); „hay" = es gibt', 'Verb'],
  hablar: ['sprechen', 'Verb'], hacer: ['machen, tun; beim Wetter: „hace buen día" = es ist schönes Wetter', 'Verb'], hasta: ['bis', 'Präposition'],
  hermano: ['der Bruder', 'Substantiv m'], hola: ['hallo', 'Ausruf'], hoy: ['heute', 'Adverb'], humor: ['die Laune; der Humor', 'Substantiv m'],
  interesante: ['interessant', 'Adjektiv'], ir: ['gehen, fahren', 'Verb'], ja: ['ha (Lachen: „ja, ja" = haha)', 'Ausruf'], jardín: ['der Garten', 'Substantiv m'],
  jugar: ['spielen', 'Verb'], la: ['die (bestimmter Artikel, weiblich); sie (Objekt)', 'Artikel/Pronomen'], lado: ['die Seite; „al otro lado" = auf der anderen Seite', 'Substantiv m'],
  las: ['die (bestimmter Artikel, weiblich Plural)', 'Artikel'], le: ['ihm, ihr, Ihnen', 'Pronomen'], leche: ['die Milch', 'Substantiv f'],
  leer: ['lesen', 'Verb'], leo: ['Leo (Name); „leo" = ich lese', 'Name'], les: ['ihnen', 'Pronomen'], limón: ['die Zitrone', 'Substantiv m'],
  llamar: ['rufen; anrufen; „llamarse" = heißen', 'Verb'], llave: ['der Schlüssel', 'Substantiv f'], llegar: ['ankommen', 'Verb'], llover: ['regnen', 'Verb'],
  lluvia: ['der Regen', 'Substantiv f'], lo: ['es, ihn; „lo de siempre" = das Übliche', 'Pronomen'], los: ['die (bestimmter Artikel, männlich Plural)', 'Artikel'],
  luego: ['später, dann; „hasta luego" = bis später', 'Adverb'], lugar: ['der Ort, der Platz', 'Substantiv m'], línea: ['die Linie', 'Substantiv f'],
  maceta: ['der Blumentopf', 'Substantiv f'], madre: ['die Mutter', 'Substantiv f'], manzana: ['der Apfel', 'Substantiv f'],
  marchar: ['gehen, laufen; „¡marchando!" = kommt sofort!', 'Verb'], marta: ['Marta', 'Name'], mayor: ['größer, älter; Haupt-; „Calle Mayor" = Hauptstraße', 'Adjektiv'],
  mañana: ['morgen; der Morgen, der Vormittag', 'Adverb / Substantiv f'], me: ['mich, mir', 'Pronomen'], mejor: ['besser; der/die/das beste', 'Adjektiv'],
  menú: ['die Speisekarte, das Menü', 'Substantiv m'], mesa: ['der Tisch', 'Substantiv f'], mi: ['mein(e)', 'Possessivbegleiter'], minuto: ['die Minute', 'Substantiv m'],
  mirar: ['(an)schauen', 'Verb'], misión: ['die Mission, die Aufgabe', 'Substantiv f'], montaña: ['der Berg', 'Substantiv f'], mostrador: ['die Theke, der Tresen', 'Substantiv m'],
  mucho: ['viel; sehr', 'Adjektiv/Adverb'], muy: ['sehr', 'Adverb'], más: ['mehr', 'Adverb'], mí: ['mir, mich (nach Präposition): „a mí" = mir', 'Pronomen'],
  música: ['die Musik', 'Substantiv f'], nada: ['nichts; „no pasa nada" = kein Problem', 'Pronomen'], naranja: ['die Orange', 'Substantiv f'],
  naranjo: ['der Orangenbaum', 'Substantiv m'], necesitar: ['brauchen', 'Verb'], nevera: ['der Kühlschrank', 'Substantiv f'], nivel: ['das Niveau, die Stufe', 'Substantiv m'],
  niño: ['das Kind, der Junge', 'Substantiv m'], no: ['nein; nicht', 'Adverb'], noche: ['die Nacht, der Abend', 'Substantiv f'], noticia: ['die Nachricht, die Neuigkeit', 'Substantiv f'],
  nuevo: ['neu', 'Adjektiv'], ochenta: ['achtzig', 'Zahl'], otro: ['andere(r); noch ein(e); „otra vez" = noch einmal', 'Adjektiv'], oír: ['hören', 'Verb'],
  pagar: ['bezahlen', 'Verb'], paloma: ['die Taube; auch ein Vorname', 'Substantiv f'], pan: ['das Brot', 'Substantiv m'], papelera: ['der Papierkorb, der Mülleimer', 'Substantiv f'],
  para: ['für; um zu', 'Präposition'], parada: ['die Haltestelle', 'Substantiv f'], parque: ['der Park', 'Substantiv m'],
  pasar: ['passieren; vorbeigehen; „no pasa nada" = kein Problem', 'Verb'], pedir: ['bestellen; bitten um', 'Verb'], película: ['der Film', 'Substantiv f'],
  perdonar: ['verzeihen; „perdona/perdone" = Entschuldigung', 'Verb'], perdón: ['Entschuldigung, Verzeihung', 'Ausruf'], periódico: ['die Zeitung', 'Substantiv m'],
  pero: ['aber', 'Konjunktion'], pizarra: ['die Tafel', 'Substantiv f'], planta: ['die Pflanze', 'Substantiv f'], playa: ['der Strand', 'Substantiv f'],
  plaza: ['der Platz (in der Stadt)', 'Substantiv f'], poco: ['wenig; „un poco" = ein bisschen', 'Adjektiv/Adverb'], poder: ['können', 'Verb'],
  poner: ['setzen, stellen, legen; (in der Bar) bringen', 'Verb'], por: ['durch, für, wegen; „por favor" = bitte', 'Präposition'], precioso: ['wunderschön', 'Adjektiv'],
  problema: ['das Problem (männlich!)', 'Substantiv m'], pronto: ['bald; „hasta pronto" = bis bald', 'Adverb'], próximamente: ['demnächst', 'Adverb'],
  próximo: ['nächste(r)', 'Adjektiv'], puerta: ['die Tür', 'Substantiv f'], pues: ['also, nun ja; denn', 'Konjunktion'],
  que: ['dass; der/die/das (Relativpronomen)', 'Konjunktion/Pronomen'], querer: ['wollen, mögen; lieben', 'Verb'], qué: ['was; im Ausruf: wie („¡qué bien!" = wie schön!)', 'Fragewort'],
  reforma: ['der Umbau, die Renovierung', 'Substantiv f'], registrador: ['registrierend; „caja registradora" = Kasse', 'Adjektiv'], rincón: ['die Ecke (innen), der Winkel', 'Substantiv m'],
  rosa: ['Rosa (Name); „la rosa" = die Rose; „rosa" = rosa', 'Name'], saludar: ['grüßen', 'Verb'], se: ['sich', 'Pronomen'], seguir: ['weitermachen; folgen', 'Verb'],
  sentir: ['fühlen; „lo siento" = es tut mir leid', 'Verb'], ser: ['sein (Eigenschaft, Herkunft, Name, Preis)', 'Verb'], sesenta: ['sechzig', 'Zahl'],
  señal: ['das Schild, das Zeichen', 'Substantiv f'], siempre: ['immer', 'Adverb'], silla: ['der Stuhl', 'Substantiv f'], sin: ['ohne', 'Präposition'],
  solo: ['nur; allein', 'Adverb/Adjektiv'], su: ['sein(e), ihr(e), Ihr(e)', 'Possessivbegleiter'], suiza: ['die Schweiz', 'Name (Land)'],
  supermercado: ['der Supermarkt', 'Substantiv m'], sur: ['der Süden', 'Substantiv m'], sí: ['ja', 'Adverb'], tal: ['solch; „¿qué tal?" = wie geht\'s?', 'Adjektiv/Adverb'],
  también: ['auch', 'Adverb'], tarde: ['der Nachmittag; spät', 'Substantiv f / Adverb'], tarjeta: ['die Karte (z. B. Bankkarte)', 'Substantiv f'], te: ['dich, dir', 'Pronomen'],
  tener: ['haben', 'Verb'], terraza: ['die Terrasse', 'Substantiv f'], ti: ['dich, dir (nach Präposition): „a ti" = dir', 'Pronomen'],
  todavía: ['noch', 'Adverb'], todo: ['alle(s), ganz; „todos los días" = jeden Tag', 'Adjektiv/Pronomen'], tranquilo: ['ruhig, entspannt', 'Adjektiv'],
  tu: ['dein(e)', 'Possessivbegleiter'], té: ['der Tee', 'Substantiv m'], tú: ['du', 'Pronomen'], uf: ['puh', 'Ausruf'], uno: ['ein(e); eins', 'Artikel/Zahl'],
  vale: ['okay, in Ordnung', 'Ausruf'], vecino: ['der Nachbar', 'Substantiv m'], venir: ['kommen', 'Verb'], ventana: ['das Fenster', 'Substantiv f'],
  verdad: ['die Wahrheit; „¿verdad?" = nicht wahr?; „la verdad" = ehrlich gesagt', 'Substantiv f'], verde: ['grün', 'Adjektiv'], vez: ['das Mal; „otra vez" = noch einmal', 'Substantiv f'],
  viena: ['Wien', 'Name (Stadt)'], vitrina: ['die Vitrine', 'Substantiv f'], vivir: ['wohnen, leben', 'Verb'], y: ['und', 'Konjunktion'],
  ya: ['schon; „ya está" = fertig, erledigt', 'Adverb'], yo: ['ich', 'Pronomen'], zumo: ['der Saft', 'Substantiv m'], árbol: ['der Baum', 'Substantiv m'],
  // Block 2: Aktionen, Uhrzeit, Zahlen
  acariciar: ['streicheln', 'Verb'], amargo: ['bitter', 'Adjektiv'], bolardo: ['der Poller', 'Substantiv m'], cada: ['jede(r, s); „cada doce minutos" = alle zwölf Minuten', 'Begleiter'],
  coger: ['nehmen; pflücken (in Spanien)', 'Verb'], comer: ['essen; „dar de comer" = füttern', 'Verb'], cuarto: ['das Viertel; „y cuarto" = Viertel nach, „menos cuarto" = Viertel vor', 'Substantiv m'],
  descubrir: ['entdecken', 'Verb'], deseo: ['der Wunsch', 'Substantiv m'], detrás: ['hinten; „detrás de" = hinter', 'Adverb'], faltar: ['fehlen; „faltan cinco minutos" = noch fünf Minuten', 'Verb'],
  fondo: ['der Grund, der Boden (eines Gefäßes); der Hintergrund', 'Substantiv m'], fuerte: ['stark, kräftig', 'Adjektiv'], lavanda: ['der Lavendel', 'Substantiv f'],
  media: ['halb; „y media" = halb (bei der Uhrzeit)', 'Adjektiv'], menos: ['weniger; bei der Uhrzeit: vor („las dos menos diez" = zehn vor zwei)', 'Adverb'],
  mermelada: ['die Marmelade', 'Substantiv f'], miga: ['der Krümel', 'Substantiv f'], moneda: ['die Münze', 'Substantiv f'], patada: ['der Tritt; „dar una patada" = kicken', 'Substantiv f'],
  puaj: ['igitt, bäh', 'Ausruf'], punto: ['der Punkt; „en punto" = genau (Uhrzeit: „las tres en punto" = Punkt drei)', 'Substantiv m'], ronronear: ['schnurren', 'Verb'],
  sentarse: ['sich setzen', 'Verb (reflexiv)'], servir: ['dienen; „sirve para …" = man kann damit …', 'Verb'], sol: ['die Sonne', 'Substantiv m'], tirar: ['werfen', 'Verb'],
  tranquilidad: ['die Ruhe', 'Substantiv f'], nombre: ['der Name', 'Substantiv m'],
  tres: ['drei', 'Zahl'], cuatro: ['vier', 'Zahl'], seis: ['sechs', 'Zahl'], siete: ['sieben', 'Zahl'], ocho: ['acht', 'Zahl'], nueve: ['neun', 'Zahl'], diez: ['zehn', 'Zahl'],
  once: ['elf', 'Zahl'], doce: ['zwölf', 'Zahl'], trece: ['dreizehn', 'Zahl'], catorce: ['vierzehn', 'Zahl'], quince: ['fünfzehn', 'Zahl'], dieciséis: ['sechzehn', 'Zahl'],
  diecisiete: ['siebzehn', 'Zahl'], dieciocho: ['achtzehn', 'Zahl'], diecinueve: ['neunzehn', 'Zahl'], veinte: ['zwanzig', 'Zahl'], veintiuno: ['einundzwanzig', 'Zahl'],
  veintidós: ['zweiundzwanzig', 'Zahl'], veintitrés: ['dreiundzwanzig', 'Zahl'], veinticuatro: ['vierundzwanzig', 'Zahl'], veinticinco: ['fünfundzwanzig', 'Zahl'],
  veintiséis: ['sechsundzwanzig', 'Zahl'], veintisiete: ['siebenundzwanzig', 'Zahl'], veintiocho: ['achtundzwanzig', 'Zahl'], veintinueve: ['neunundzwanzig', 'Zahl'], treinta: ['dreißig', 'Zahl'],
  // Block 3: Geld, Nachhilfe, Vokabeltest
  cuarenta: ['vierzig', 'Zahl'], cincuenta: ['fünfzig', 'Zahl'], sesenta: ['sechzig', 'Zahl'], setenta: ['siebzig', 'Zahl'], ochenta: ['achtzig', 'Zahl'], noventa: ['neunzig', 'Zahl'],
  cero: ['null', 'Zahl'], cien: ['hundert (genau 100)', 'Zahl'], ciento: ['hundert (in 101–199: „ciento uno" …)', 'Zahl'], doscientos: ['zweihundert', 'Zahl'], trescientos: ['dreihundert', 'Zahl'],
  cuatrocientos: ['vierhundert', 'Zahl'], quinientos: ['fünfhundert', 'Zahl'], seiscientos: ['sechshundert', 'Zahl'], setecientos: ['siebenhundert', 'Zahl'], ochocientos: ['achthundert', 'Zahl'], novecientos: ['neunhundert', 'Zahl'],
  céntimo: ['der Cent', 'Substantiv m'], dinero: ['das Geld', 'Substantiv m'], vuelta: ['das Wechselgeld; auch: die Runde, die Rückkehr', 'Substantiv f'], justo: ['genau, passend; gerecht', 'Adjektiv'], bastante: ['genug; ziemlich', 'Adverb/Adjektiv'],
  premio: ['der Preis, die Belohnung – „con premio" = mit Bonus', 'Substantiv m'], costar: ['kosten; „le cuesta" = es fällt ihm/ihr schwer', 'Verb'], pagar: ['bezahlen', 'Verb'], buscar: ['suchen', 'Verb'],
  abuela: ['die Großmutter, die Oma', 'Substantiv f'], abuelo: ['der Großvater, der Opa', 'Substantiv m'], nieto: ['der Enkel', 'Substantiv m'], padre: ['der Vater', 'Substantiv m'], hija: ['die Tochter', 'Substantiv f'], hijo: ['der Sohn', 'Substantiv m'],
  alemán: ['Deutsch (die Sprache); deutsch', 'Substantiv m / Adjektiv'], colegio: ['die Schule', 'Substantiv m'], deberes: ['die Hausaufgaben', 'Substantiv m Plural'], profe: ['der Lehrer, die Lehrerin (umgangssprachlich)', 'Substantiv m/f'],
  profesor: ['der Lehrer', 'Substantiv m'], libro: ['das Buch', 'Substantiv m'], cuaderno: ['das Heft – „cuaderno de vocabulario" = Vokabelheft', 'Substantiv m'], lápiz: ['der Bleistift', 'Substantiv m'], mochila: ['der Rucksack', 'Substantiv f'],
  pregunta: ['die Frage', 'Substantiv f'], respuesta: ['die Antwort', 'Substantiv f'], palabra: ['das Wort', 'Substantiv f'], vocabulario: ['der Wortschatz, die Vokabeln', 'Substantiv m'], ayuda: ['die Hilfe', 'Substantiv f'],
  ayudar: ['helfen', 'Verb'], estudiar: ['lernen, studieren', 'Verb'], repasar: ['wiederholen, durchgehen (Lernstoff)', 'Verb'], repetir: ['wiederholen', 'Verb'], acertar: ['richtig raten, treffen', 'Verb'], terminar: ['beenden, fertig werden', 'Verb'],
  entender: ['verstehen', 'Verb'], saber: ['wissen; können (gelernt)', 'Verb'], creer: ['glauben', 'Verb'], decir: ['sagen', 'Verb'], escribir: ['schreiben', 'Verb'], trabajar: ['arbeiten', 'Verb'], comprar: ['kaufen', 'Verb'],
  comer: ['essen', 'Verb'], beber: ['trinken', 'Verb'], dormir: ['schlafen', 'Verb'], cerrar: ['schließen, zumachen', 'Verb'], llover: ['regnen', 'Verb'],
  perro: ['der Hund', 'Substantiv m'], caballo: ['das Pferd', 'Substantiv m'], pez: ['der Fisch (lebend)', 'Substantiv m'], vaca: ['die Kuh', 'Substantiv f'], pájaro: ['der Vogel', 'Substantiv m'],
  cama: ['das Bett', 'Substantiv f'], cocina: ['die Küche', 'Substantiv f'], queso: ['der Käse', 'Substantiv m'], huevo: ['das Ei', 'Substantiv m'], tienda: ['der Laden, das Geschäft', 'Substantiv f'], panadería: ['die Bäckerei', 'Substantiv f'],
  año: ['das Jahr', 'Substantiv m'], semana: ['die Woche – „fin de semana" = Wochenende', 'Substantiv f'], hora: ['die Stunde; die Uhrzeit', 'Substantiv f'], tiempo: ['die Zeit; das Wetter', 'Substantiv m'], ayer: ['gestern', 'Adverb'],
  hambre: ['der Hunger – „tengo hambre" = ich habe Hunger', 'Substantiv f (el hambre)'], sed: ['der Durst – „tengo sed" = ich habe Durst', 'Substantiv f'], calor: ['die Hitze, die Wärme – „tengo calor" = mir ist heiß', 'Substantiv m'],
  frío: ['kalt; die Kälte – „tengo frío" = mir ist kalt', 'Adjektiv / Substantiv m'], sueño: ['der Schlaf; der Traum – „tengo sueño" = ich bin müde', 'Substantiv m'], viento: ['der Wind – „hace viento" = es ist windig', 'Substantiv m'],
  grande: ['groß', 'Adjektiv'], pequeño: ['klein', 'Adjektiv'], caliente: ['heiß, warm', 'Adjektiv'], viejo: ['alt', 'Adjektiv'], contento: ['froh, zufrieden', 'Adjektiv'], correcto: ['richtig, korrekt', 'Adjektiv'],
  difícil: ['schwer, schwierig', 'Adjektiv'], amable: ['nett, freundlich', 'Adjektiv'], exacto: ['genau', 'Adjektiv'], alto: ['hoch, groß; laut (Stimme)', 'Adjektiv'], debajo: ['unten – „debajo de" = unter', 'Adverb'],
  lejos: ['weit weg – „lejos de" = weit weg von', 'Adverb'], así: ['so', 'Adverb'], ella: ['sie', 'Pronomen'], eso: ['das (da)', 'Pronomen'], esto: ['das (hier), dies', 'Pronomen'],
  cuándo: ['wann?', 'Fragewort'], cuánto: ['wie viel?', 'Fragewort'], uy: ['oh! huch!', 'Ausruf'], mmm: ['hmm', 'Ausruf'],
  // Block 4: Supermarkt
  aceite: ['das Öl – „aceite de oliva" = Olivenöl', 'Substantiv m'], arroz: ['der Reis', 'Substantiv m'], atún: ['der Thunfisch', 'Substantiv m'],
  balanza: ['die Waage', 'Substantiv f'], barra: ['die Stange – „una barra de pan" = ein Baguette (Stangenbrot)', 'Substantiv f'], bebida: ['das Getränk', 'Substantiv f'],
  bolsa: ['die Tüte, die Tasche; der Beutel', 'Substantiv f'], bote: ['das Glas, die Dose (Behälter)', 'Substantiv m'], botella: ['die Flasche', 'Substantiv f'],
  bromista: ['zu Späßen aufgelegt; der Spaßvogel', 'Adjektiv / Substantiv'], cajero: ['der Kassierer – „la cajera" = die Kassiererin', 'Substantiv m'],
  cambiar: ['(sich) ändern, wechseln', 'Verb'], cambio: ['das Wechselgeld; die Änderung', 'Substantiv m'], cartel: ['das Plakat, das Schild', 'Substantiv m'],
  cereal: ['das Getreide – „los cereales" = Frühstücksflocken (Cornflakes, Müsli)', 'Substantiv m'], cerveza: ['das Bier', 'Substantiv f'], cesta: ['der Korb, der Einkaufskorb', 'Substantiv f'],
  charcutero: ['der Verkäufer an der Wurst- und Käsetheke', 'Substantiv m'], charcutería: ['die Wurst- und Käsetheke; die Metzgerei', 'Substantiv f'], chorizo: ['die Chorizo (Paprikawurst)', 'Substantiv m'],
  comida: ['das Essen – „comida para gatos" = Katzenfutter', 'Substantiv f'], congelador: ['die Tiefkühltruhe, das Gefrierfach', 'Substantiv m'], congelado: ['tiefgekühlt – „los congelados" = Tiefkühlkost', 'Adjektiv'],
  conserva: ['die Konserve', 'Substantiv f'], cuando: ['wenn, als (ohne Akzent: kein Fragewort)', 'Konjunktion'], dejar: ['lassen, dalassen; liegen lassen', 'Verb'],
  derecha: ['die rechte Seite – „a la derecha" = rechts', 'Substantiv f'], desayuno: ['das Frühstück', 'Substantiv m'], despensa: ['die Speisekammer; die Vorräte', 'Substantiv f'],
  devolver: ['zurückgeben', 'Verb'], docena: ['das Dutzend (12 Stück) – „media docena" = 6 Stück', 'Substantiv f'], doler: ['wehtun – „me duele la pierna" = mir tut das Bein weh', 'Verb'],
  empleado: ['der Angestellte, der Mitarbeiter', 'Substantiv m'], encontrar: ['finden', 'Verb'], entrada: ['der Eingang; die Eintrittskarte', 'Substantiv f'],
  entregar: ['übergeben, abgeben', 'Verb'], esperar: ['warten; hoffen', 'Verb'], frito: ['frittiert, gebraten – „tomate frito" = Tomatensoße', 'Adjektiv'],
  fruta: ['das Obst, die Frucht', 'Substantiv f'], galleta: ['der Keks', 'Substantiv f'], gramo: ['das Gramm', 'Substantiv m'], helado: ['das Eis (Speiseeis)', 'Substantiv m'],
  higiénico: ['hygienisch – „papel higiénico" = Toilettenpapier', 'Adjektiv'], hogar: ['das Zuhause, der Haushalt', 'Substantiv m'], jabón: ['die Seife', 'Substantiv m'],
  jamón: ['der Schinken – „jamón serrano" = luftgetrockneter Schinken', 'Substantiv m'], javier: ['Javier', 'Name'], junto: ['zusammen', 'Adjektiv/Adverb'], kg: ['Kilogramm (Abkürzung)', 'Abkürzung'],
  kilo: ['das Kilo', 'Substantiv m'], lata: ['die Dose', 'Substantiv f'], lechuga: ['der (Kopf-)Salat', 'Substantiv f'], legumbre: ['die Hülsenfrucht (Linsen, Bohnen …)', 'Substantiv f'],
  lenteja: ['die Linse (zum Essen)', 'Substantiv f'], limpieza: ['das Putzen; die Putzmittel', 'Substantiv f'], lista: ['die Liste', 'Substantiv f'], litro: ['der Liter', 'Substantiv m'],
  lácteo: ['Milch- – „los lácteos" = Milchprodukte', 'Adjektiv'], magdalena: ['die Magdalena (kleiner spanischer Rührkuchen)', 'Substantiv f'], manchego: ['aus La Mancha – „queso manchego" = Manchego (Schafskäse)', 'Adjektiv'],
  mantequilla: ['die Butter', 'Substantiv f'], mascota: ['das Haustier', 'Substantiv f'], medio: ['halb – „medio kilo" = ein halbes Kilo', 'Adjektiv'],
  molde: ['die Form – „pan de molde" = Toastbrot', 'Substantiv m'], ocupado: ['beschäftigt; besetzt', 'Adjektiv'], oferta: ['das Angebot', 'Substantiv f'], oliva: ['die Olive – „aceite de oliva" = Olivenöl', 'Substantiv f'],
  paco: ['Paco (Kurzform von Francisco)', 'Name'], papel: ['das Papier', 'Substantiv m'], paquete: ['das Paket, die Packung', 'Substantiv m'], pasillo: ['der Gang, der Flur', 'Substantiv m'],
  pasta: ['die Nudeln, die Pasta', 'Substantiv f'], patata: ['die Kartoffel', 'Substantiv f'], perfecto: ['perfekt', 'Adjektiv'], peso: ['das Gewicht – „al peso" = nach Gewicht', 'Substantiv m'],
  pienso: ['das Trockenfutter (für Tiere); auch: ich denke (von „pensar")', 'Substantiv m'], pierna: ['das Bein', 'Substantiv f'], pilar: ['Pilar (Name); „el pilar" = der Pfeiler', 'Name'], pizza: ['die Pizza', 'Substantiv f'],
  plátano: ['die Banane', 'Substantiv m'], precio: ['der Preis', 'Substantiv m'], preguntar: ['fragen', 'Verb'], prisa: ['die Eile – „sin prisa" = ohne Eile', 'Substantiv f'],
  refresco: ['die Limonade, das Erfrischungsgetränk', 'Substantiv m'], reloj: ['die Uhr', 'Substantiv m'], serrano: ['aus den Bergen – „jamón serrano" = Serranoschinken', 'Adjektiv'],
  si: ['wenn, falls; ob (ohne Akzent!) – „¡pero si …!" = aber … doch!', 'Konjunktion'], tabla: ['die Tafel, das Brett', 'Substantiv f'], tarrina: ['der Becher (Eis, Butter)', 'Substantiv f'],
  tarro: ['das (Einmach-)Glas', 'Substantiv m'], tinto: ['rot (beim Wein) – „vino tinto" = Rotwein', 'Adjektiv'], tique: ['der Kassenbon, der Beleg', 'Substantiv m'], tomate: ['die Tomate', 'Substantiv m'],
  total: ['gesamt; die Summe', 'Adjektiv / Substantiv m'], unidad: ['das Stück, die Einheit', 'Substantiv f'], usted: ['Sie (Höflichkeitsform)', 'Pronomen'], vacío: ['leer', 'Adjektiv'],
  vender: ['verkaufen', 'Verb'], ver: ['sehen – „a ver" = mal sehen', 'Verb'], verdura: ['das Gemüse', 'Substantiv f'], vino: ['der Wein', 'Substantiv m'], visita: ['der Besuch', 'Substantiv f'],
  yogur: ['der Joghurt', 'Substantiv m'], york: ['„jamón de York" = Kochschinken', 'Name'], acercar: ['nähern, (heran)halten', 'Verb'], apuntar: ['aufschreiben, notieren', 'Verb'], atender: ['bedienen; sich kümmern um', 'Verb'],
  recoger: ['(ein)sammeln, abholen; wieder an sich nehmen', 'Verb'], encargo: ['der Auftrag, die Besorgung', 'Substantiv m'], llevar: ['bringen, tragen; mitnehmen', 'Verb'], mapa: ['die Karte, der Stadtplan', 'Substantiv m'], quién: ['wer? (Fragewort, mit Akzent)', 'Fragewort']
};
const FORMS = {
  lleva: ['llevar', 'Imperativ (du): bring! – auch: er/sie bringt'],
  acerque: ['acercar', 'halten Sie hin, nähern Sie – Höflichkeitsform (usted), Imperativ'], apunta: ['apuntar', 'Imperativ (du): schreib auf!'], atiende: ['atender', 'er/sie bedient (e → ie)'],
  cambian: ['cambiar', 'sie ändern sich, wechseln – 3. Person Plural'], coja: ['coger', 'nehmen Sie – Höflichkeitsform (usted), Imperativ'], da: ['dar', 'er/sie gibt; Sie geben (usted)'],
  devuelvo: ['devolver', 'ich gebe zurück (o → ue)'], duelen: ['doler', 'sie tun weh (o → ue) – „me duelen las piernas" = mir tun die Beine weh'], encuentras: ['encontrar', 'du findest (o → ue)'],
  entregado: ['entregar', 'Partizip: gegeben (auf dem Kassenbon: der gegebene Betrag)'], esperamos: ['esperar', 'wir warten'], espero: ['esperar', 'ich warte; ich hoffe'],
  están: ['estar', 'sie sind (Ort) – „¿dónde están …?" = wo sind …?'], haz: ['hacer', 'Imperativ (du): mach!'], jamones: ['jamón', 'Plural'],
  mirando: ['mirar', 'Gerundium – „estoy mirando" = ich schaue (gerade)'], necesita: ['necesitar', 'er/sie braucht; Sie brauchen (usted)'], necesitabas: ['necesitar', 'du brauchtest – Imperfekt'],
  necesite: ['necesitar', 'Subjuntivo – „lo que necesite" = was Sie brauchen'], necesito: ['necesitar', 'ich brauche'], pagado: ['pagar', 'Partizip: bezahlt'],
  pedí: ['pedir', 'ich bat (um), ich bestellte – Indefinido'], pone: ['poner', '„¿me pone …?" = geben Sie mir …? (beim Einkaufen)'], pregunto: ['preguntar', 'ich frage'],
  quiere: ['querer', 'er/sie will; Sie möchten (usted)'], tenga: ['tener', 'Subjuntivo – „cuando tenga …" = wenn Sie … haben; „que tenga …" = haben Sie …'],
  tiene: ['tener', 'er/sie hat; Sie haben (usted) – „aquí tiene" = bitte schön'], vende: ['vender', '„se vende" = wird verkauft'], venga: ['venir', 'kommen Sie – Höflichkeitsform (usted), Imperativ'],
  abre: ['abrir', 'er/sie öffnet – 3. Person Singular Präsens'], abren: ['abrir', 'sie öffnen – 3. Person Plural'], abrimos: ['abrir', 'wir öffnen – 1. Person Plural'],
  acabo: ['acabar', '„acabo de …" = ich habe gerade … – 1. Person Singular'], alguna: ['alguno', 'weibliche Form'], aprende: ['aprender', 'Imperativ (du): lerne! / er/sie lernt'],
  bienvenida: ['bienvenido', 'weibliche Form'], bonitas: ['bonito', 'weiblich Plural'], buen: ['bueno', 'Kurzform vor männlichem Substantiv'],
  buenas: ['bueno', 'weiblich Plural – „buenas tardes / noches"'], buenos: ['bueno', 'männlich Plural – „buenos días"'], camarera: ['camarero', 'die Kellnerin (weiblich)'],
  cansada: ['cansado', 'weibliche Form'], cerrada: ['cerrado', 'weibliche Form'], conoce: ['conocer', 'Imperativ (du): lerne kennen! / er/sie kennt'],
  conozco: ['conocer', 'ich kenne – 1. Person Singular (unregelmäßig)'], cumplida: ['cumplido', 'weibliche Form – „¡misión cumplida!" = Mission erfüllt!'],
  días: ['día', 'Plural'], doy: ['dar', 'ich gebe – 1. Person Singular (unregelmäßig)'], encanta: ['encantar', '„me encanta" = ich liebe es / es gefällt mir sehr'],
  encantada: ['encantado', 'weibliche Form – „encantada" = freut mich'], eres: ['ser', 'du bist – 2. Person Singular'], es: ['ser', 'er/sie/es ist – 3. Person Singular'],
  esa: ['ese', 'weibliche Form'], esta: ['este', 'weibliche Form'], estoy: ['estar', 'ich bin – 1. Person Singular'], está: ['estar', 'er/sie/es ist – 3. Person Singular'],
  euros: ['euro', 'Plural'], explora: ['explorar', 'Imperativ (du): erkunde!'], flores: ['flor', 'Plural'],
  gusta: ['gustar', '„me gusta" = ich mag (es) – wörtlich: es gefällt mir'], gustan: ['gustar', '„¿te gustan …?" = magst du …? (bei Plural)'],
  hablo: ['hablar', 'ich spreche – 1. Person Singular'], hace: ['hacer', 'er/sie/es macht; „hace buen día" = es ist schönes Wetter; „desde hace poco" = seit Kurzem'],
  hay: ['haber', 'es gibt'], jugamos: ['jugar', 'wir spielen – 1. Person Plural'], leyendo: ['leer', 'Gerundium: lesend – „estoy leyendo" = ich lese gerade'],
  limones: ['limón', 'Plural'], llama: ['llamar', 'er/sie ruft; „se llama" = heißt'], llaman: ['llamar', 'sie rufen; „se llaman" = (sie) heißen'],
  llamas: ['llamar', 'du rufst; „¿cómo te llamas?" = wie heißt du?'], llamo: ['llamar', 'ich rufe; „me llamo …" = ich heiße …'], llaves: ['llave', 'Plural'],
  llega: ['llegar', 'er/sie/es kommt an – 3. Person Singular'], lugares: ['lugar', 'Plural'], manzanas: ['manzana', 'Plural'],
  marchando: ['marchar', 'Gerundium – „¡marchando!" = kommt sofort! (in der Bar)'], mañanas: ['mañana', 'Plural – „todas las mañanas" = jeden Morgen'],
  minutos: ['minuto', 'Plural'], mira: ['mirar', 'Imperativ (du): schau! / er/sie schaut'], montañas: ['montaña', 'Plural'], mucha: ['mucho', 'weibliche Form'],
  naranjas: ['naranja', 'Plural'], necesitan: ['necesitar', 'sie brauchen – 3. Person Plural'], necesitas: ['necesitar', 'du brauchst – 2. Person Singular'],
  niveles: ['nivel', 'Plural'], niños: ['niño', 'Plural – die Kinder'], noches: ['noche', 'Plural – „buenas noches" = guten Abend / gute Nacht'],
  nueva: ['nuevo', 'weibliche Form'], otra: ['otro', 'weibliche Form'], oye: ['oír', 'Imperativ (du): hör mal! / sag mal!'], palomas: ['paloma', 'Plural'],
  pasa: ['pasar', '„no pasa nada" = kein Problem'], películas: ['película', 'Plural'], perdona: ['perdonar', 'Imperativ (du): entschuldige!'],
  perdone: ['perdonar', 'Imperativ (Sie, höflich): entschuldigen Sie!'], pide: ['pedir', 'Imperativ (du): bestell!'], plantas: ['planta', 'Plural'],
  pongo: ['poner', 'ich stelle hin / bringe – „¿qué te pongo?" = was darf ich dir bringen?'], preciosas: ['precioso', 'weiblich Plural'],
  puedo: ['poder', 'ich kann – 1. Person Singular'], quieres: ['querer', 'du willst / möchtest – 2. Person Singular'], quiero: ['querer', 'ich will / möchte – 1. Person Singular'],
  reformas: ['reforma', 'Plural – „por reformas" = wegen Umbau'], registradora: ['registrador', 'weibliche Form – „caja registradora" = Kasse'],
  saludamos: ['saludar', 'wir grüßen – 1. Person Plural'], siento: ['sentir', 'ich fühle – „lo siento" = es tut mir leid'], sigo: ['seguir', 'ich mache weiter – 1. Person Singular'],
  son: ['ser', 'sie sind – 3. Person Plural; beim Bezahlen: „son …" = das macht …'], soy: ['ser', 'ich bin – 1. Person Singular'],
  tardes: ['tarde', 'Plural – „buenas tardes" = guten Tag / guten Nachmittag'], tengas: ['tener', 'Subjuntivo – „que tengas un buen día" = hab einen schönen Tag'],
  tienes: ['tener', 'du hast – „aquí tienes" = bitte schön (beim Überreichen)'], todas: ['todo', 'weiblich Plural'], todos: ['todo', 'männlich Plural – „todos los días" = jeden Tag'],
  un: ['uno', 'männlich – ein'], una: ['uno', 'weiblich – eine'], va: ['ir', 'er/sie/es geht – „va a llover" = es wird regnen'], vamos: ['ir', 'wir gehen – „¡vamos!" = los geht\'s!'],
  ve: ['ir', 'Imperativ (du): geh!'], vecina: ['vecino', 'die Nachbarin (weiblich)'], vecinos: ['vecino', 'Plural – die Nachbarn'], vengo: ['venir', 'ich komme – 1. Person Singular (unregelmäßig)'],
  vive: ['vivir', 'er/sie wohnt – 3. Person Singular'], vivo: ['vivir', 'ich wohne – 1. Person Singular'],
  amargas: ['amargo', 'weiblich Plural'], das: ['dar', 'du gibst – 2. Person Singular'], descubre: ['descubrir', 'Imperativ (du): entdecke!'], falta: ['faltar', '„falta un minuto" = noch eine Minute'],
  faltan: ['faltar', '„faltan … minutos" = noch … Minuten'], migas: ['miga', 'Plural – „migas de pan" = Brotkrümel'], monedas: ['moneda', 'Plural'], pides: ['pedir', 'du bittest / wünschst – „pedir un deseo" = sich etwas wünschen'],
  ronronea: ['ronronear', 'er/sie/es schnurrt – 3. Person Singular'], sientas: ['sentarse', '„te sientas" = du setzt dich'], sirven: ['servir', '„sirven para …" = man kann damit … (wörtlich: sie dienen zu)'],
  tiras: ['tirar', 'du wirfst – 2. Person Singular'], vienen: ['venir', 'sie kommen – 3. Person Plural (unregelmäßig)'],
  acertado: ['acertar', 'Partizip – „has acertado" = du hast richtig geantwortet'], ayudarle: ['ayudar', 'ihm/ihr helfen – ayudar + le'], ayudo: ['ayudar', 'ich helfe – 1. Person Singular'],
  bebo: ['beber', 'ich trinke – 1. Person Singular'], busca: ['buscar', 'er/sie sucht – 3. Person Singular'], cierra: ['cerrar', 'er/sie/es schließt (e → ie)'], come: ['comer', 'er/sie isst – 3. Person Singular'],
  como: ['comer', 'ich esse – 1. Person Singular; sonst bedeutet „como" = wie / als'], compra: ['comprar', 'er/sie kauft – 3. Person Singular; „la compra" = der Einkauf'], creo: ['creer', 'ich glaube – „creo que no" = ich glaube nicht'],
  cuesta: ['costar', 'es kostet; „le cuesta" = es fällt ihm/ihr schwer (o → ue)'], dice: ['decir', 'er/sie sagt – 3. Person Singular (unregelmäßig)'], duerme: ['dormir', 'er/sie schläft (o → ue)'],
  entiendo: ['entender', 'ich verstehe (e → ie)'], escribiendo: ['escribir', 'Gerundium – „estoy escribiendo" = ich schreibe gerade'], estudiado: ['estudiar', 'Partizip – „hemos estudiado" = wir haben gelernt'],
  estuve: ['estar', 'ich war – Indefinido (Vergangenheit)'], estás: ['estar', 'du bist – „¿cómo estás?" = wie geht es dir?'], ha: ['haber', 'hat (Hilfsverb) – „ha ido bien" = es ist gut gelaufen'],
  has: ['haber', 'du hast (Hilfsverb) – „has acertado" = du hast richtig geantwortet'], hemos: ['haber', 'wir haben (Hilfsverb)'], habla: ['hablar', 'Imperativ (du): sprich! / er/sie spricht'],
  hacemos: ['hacer', 'wir machen – 1. Person Plural'], haces: ['hacer', 'du machst – 2. Person Singular'], ido: ['ir', 'Partizip: gegangen – „ha ido bien" = es ist gut gelaufen'],
  irme: ['ir', '„irme" = (ich) weggehen – „tengo que irme" = ich muss gehen'], juegan: ['jugar', 'sie spielen (u → ue)'], llueve: ['llover', 'es regnet (o → ue)'], paga: ['pagar', 'er/sie bezahlt'],
  pago: ['pagar', 'ich bezahle – 1. Person Singular'], puedes: ['poder', 'du kannst – „¿puedes …?" = kannst du …?'], repasa: ['repasar', 'Imperativ (du): wiederhole!'], sé: ['saber', 'ich weiß – „no lo sé" = ich weiß es nicht'],
  tenemos: ['tener', 'wir haben – 1. Person Plural'], tengo: ['tener', 'ich habe – „tengo que …" = ich muss …'], terminamos: ['terminar', 'wir sind fertig – 1. Person Plural'], trabajo: ['trabajar', 'ich arbeite – 1. Person Singular; auch: die Arbeit'],
  veintiún: ['veintiuno', 'Kurzform vor männlichem Substantiv – „veintiún euros"'], voy: ['ir', 'ich gehe – 1. Person Singular (unregelmäßig)']
};
// Feste Ausdrücke (werden beim Antippen eines enthaltenen Wortes mit angezeigt)
const PHRASES = [
  ['buenos días', 'Guten Morgen / Guten Tag'], ['buenas tardes', 'Guten Tag / Guten Nachmittag'], ['buenas noches', 'Guten Abend / Gute Nacht'],
  ['por favor', 'bitte'], ['por fin', 'endlich'], ['por cierto', 'übrigens'], ['qué tal', 'wie geht\'s?'], ['no pasa nada', 'kein Problem / macht nichts'],
  ['hasta luego', 'bis später'], ['hasta pronto', 'bis bald'], ['lo siento', 'es tut mir leid'], ['aquí tienes', 'bitte schön (beim Überreichen)'],
  ['desde hace poco', 'seit Kurzem'], ['acabo de', 'ich habe gerade (… getan)'], ['un poco', 'ein bisschen'], ['otra vez', 'noch einmal'],
  ['lo de siempre', 'das Übliche'], ['otra cosa', 'etwas anderes'], ['la verdad', 'ehrlich gesagt'], ['verdad que sí', 'nicht wahr? / genau!'],
  ['me llamo', 'ich heiße'], ['te llamas', 'du heißt'], ['se llama', 'er/sie/es heißt'], ['se llaman', 'sie heißen'], ['me gusta', 'ich mag (es)'],
  ['te gustan', 'magst du … (Plural)?'], ['le gustan', 'er/sie mag … (Plural)'], ['me encanta', 'ich liebe (es)'], ['qué bien', 'wie schön!'],
  ['qué interesante', 'wie interessant!'], ['hace un día precioso', 'es ist ein wunderschöner Tag'], ['ya está', 'fertig / erledigt'], ['sin problema', 'kein Problem'],
  ['que tengas un buen día', 'hab einen schönen Tag'], ['al otro lado de', 'auf der anderen Seite von'], ['todos los días', 'jeden Tag'],
  ['todas las mañanas', 'jeden Morgen'], ['va a llover', 'es wird regnen'], ['caja registradora', 'die Kasse'], ['café con leche', 'der Milchkaffee'],
  ['zumo de naranja', 'der Orangensaft'], ['té verde', 'der grüne Tee'], ['parada de autobús', 'die Bushaltestelle'], ['calle mayor', 'die Hauptstraße'],
  ['de buen humor', 'gut gelaunt'], ['por reformas', 'wegen Umbau'], ['de dónde eres', 'woher kommst du?'], ['jugar al fútbol', 'Fußball spielen'],
  ['otro día', 'ein andermal'], ['ja ja', 'haha'], ['qué te pongo', 'was darf ich dir bringen?'], ['cómo te llamas', 'wie heißt du?'],
  ['todos los niveles', 'alle Niveaus'], ['en la esquina', 'an der Ecke'], ['muy bien', 'sehr gut'], ['a mí', 'mir (betont)'], ['con energía', 'voller Energie'],
  ['pides un deseo', 'du wünschst dir etwas'], ['dar de comer', 'füttern'], ['das unas migas', 'du gibst ein paar Krümel'], ['migas de pan', 'Brotkrümel'],
  ['dar una patada', 'kicken, einen Tritt geben'], ['le das una patada', 'du kickst (ihn/es)'], ['qué tranquilidad', 'wie ruhig!'], ['qué fuerte', 'wie kräftig! / krass!'],
  ['le gusta', 'es gefällt ihm/ihr'], ['sirven para', 'man kann damit …'], ['en punto', 'genau, Punkt (Uhrzeit)'], ['y cuarto', 'Viertel nach'], ['y media', 'halb (nach der vollen Stunde)'],
  ['menos cuarto', 'Viertel vor'], ['cada doce minutos', 'alle zwölf Minuten'], ['detrás del', 'hinter dem'], ['cerca de', 'in der Nähe von'], ['te sientas', 'du setzt dich'],
  ['calle del sol', 'Sonnenstraße'], ['calle de las flores', 'Blumenstraße'], ['ahora son', 'jetzt ist es (Uhrzeit)'],
  ['tengo hambre', 'ich habe Hunger'], ['tengo sed', 'ich habe Durst'], ['tengo frío', 'mir ist kalt'], ['tengo calor', 'mir ist heiß'], ['tengo sueño', 'ich bin müde'], ['tengo que', 'ich muss'],
  ['hace frío', 'es ist kalt'], ['hace calor', 'es ist heiß'], ['hace sol', 'die Sonne scheint'], ['hace viento', 'es ist windig'], ['qué hora es', 'wie spät ist es?'], ['cuántos años tienes', 'wie alt bist du?'],
  ['fin de semana', 'das Wochenende'], ['al lado de', 'neben'], ['debajo de', 'unter'], ['lejos de', 'weit weg von'], ['no lo sé', 'ich weiß es nicht'], ['la vuelta', 'das Wechselgeld'],
  ['aquí tienes la vuelta', 'hier ist dein Wechselgeld'], ['con tarjeta', 'mit Karte'], ['claro que sí', 'aber klar!'], ['le cuesta mucho', 'es fällt ihm/ihr schwer'], ['más despacio', 'langsamer'], ['más alto', 'lauter'],
  ['creo que no', 'ich glaube nicht'], ['eso es', 'genau so'], ['qué difícil', 'wie schwer!'], ['por cada', 'für jede(n)'], ['cuaderno de vocabulario', 'das Vokabelheft'], ['ha ido bien', 'es ist gut gelaufen'],
  ['estoy leyendo', 'ich lese gerade'], ['estoy escribiendo', 'ich schreibe gerade'], ['voy a leer', 'ich werde lesen'], ['seis de seis', 'sechs von sechs'], ['con premio', 'mit Bonus'], ['cómo se dice', 'wie sagt man'],
  ['no tienes bastante dinero', 'du hast nicht genug Geld'], ['qué amable', 'wie nett!'],
  // Block 4: Supermarkt
  ['al lado de', 'neben'], ['al lado del', 'neben dem'], ['al fondo', 'ganz hinten'], ['a la derecha', 'rechts'], ['a la entrada', 'am Eingang'], ['a ver', 'mal sehen'],
  ['aquí tiene', 'bitte schön (Sie-Form, beim Überreichen)'], ['qué le pongo', 'was darf es sein? (an der Theke)'], ['me pone', 'geben Sie mir … (beim Einkaufen)'],
  ['algo más', 'sonst noch etwas?'], ['nada más', 'nichts weiter'], ['dos por uno', 'zwei zum Preis von einem (2 x 1)'], ['por ciento', 'Prozent'],
  ['medio kilo', 'ein halbes Kilo (500 g)'], ['un cuarto de kilo', 'ein Viertelkilo (250 g)'], ['media docena', 'ein halbes Dutzend (6 Stück)'], ['una docena', 'ein Dutzend (12 Stück)'],
  ['papel higiénico', 'das Toilettenpapier'], ['aceite de oliva', 'das Olivenöl'], ['tomate frito', 'die Tomatensoße'], ['pan de molde', 'das Toastbrot'],
  ['jamón serrano', 'der Serranoschinken'], ['jamón de york', 'der Kochschinken'], ['queso manchego', 'der Manchego (Schafskäse)'], ['vino tinto', 'der Rotwein'],
  ['comida para gatos', 'das Katzenfutter'], ['eres un sol', 'du bist ein Schatz'], ['la compra', 'der Einkauf'], ['mi compra', 'mein Einkauf'], ['haz la compra', 'erledige den Einkauf'],
  ['que tenga un buen día', 'einen schönen Tag noch (Sie-Form)'], ['sin prisa', 'ohne Eile'], ['al peso', 'nach Gewicht'], ['me duelen', 'mir tun … weh'],
  ['me haces un favor', 'tust du mir einen Gefallen?'], ['lo que necesite', 'was Sie brauchen'], ['se vende', 'wird verkauft'], ['le atiende', 'bedient Sie'],
  ['me falta', 'mir fehlt'], ['estoy mirando', 'ich schaue nur'], ['de nada', 'gern geschehen']
];
// Spanische Texte der Oberfläche (für die Wörterbuchprüfung)
const UI_ES = ['Aprende español en tu barrio', '¡Misión cumplida!', 'Misión', '¿Cómo te llamas?', '¡Vamos!', 'Tu nombre', 'Hola'];

// Endungen regelmäßiger Verben (längste zuerst) → mögliche Infinitiv-Endungen
const VERB_ENDS = [['aríamos', 'ar'], ['ábamos', 'ar'], ['aremos', 'ar'], ['íamos', 'er|ir'], ['ieron', 'er|ir'], ['iendo', 'er|ir'], ['aron', 'ar'], ['aste', 'ar'], ['ando', 'ar'], ['aban', 'ar'], ['abas', 'ar'],
  ['arán', 'ar'], ['arás', 'ar'], ['aría', 'ar'], ['amos', 'ar'], ['iste', 'er|ir'], ['emos', 'er'], ['imos', 'ir'], ['erán', 'er'], ['irán', 'ir'], ['aba', 'ar'], ['ará', 'ar'], ['aré', 'ar'],
  ['erá', 'er'], ['eré', 'er'], ['irá', 'ir'], ['iré', 'ir'], ['ían', 'er|ir'], ['ías', 'er|ir'], ['ía', 'er|ir'], ['ió', 'er|ir'], ['qué', 'car'], ['gué', 'gar'], ['cé', 'zar'], ['é', 'ar'], ['ó', 'ar'], ['í', 'er|ir'],
  ['as', 'ar'], ['an', 'ar'], ['es', 'er|ir|ar'], ['en', 'er|ir|ar'], ['a', 'ar|er|ir'], ['e', 'ar|er|ir'], ['o', 'ar|er|ir']].map(([e, i]) => [e, i.split('|')]);
function lookupWord(word) {
  const k = String(word).toLowerCase();
  let lemma = k, note = '', e = null, guess = false;
  const f = FORMS[k];
  if (f) { lemma = f[0]; note = f[1]; e = LEX[lemma]; }
  else e = LEX[k];
  if (!e) {
    const tries = [];
    if (k.endsWith('es')) tries.push([k.slice(0, -2), 'Plural']);
    if (k.endsWith('s')) tries.push([k.slice(0, -1), 'Plural']);
    if (k.endsWith('as')) tries.push([k.slice(0, -2) + 'o', 'weiblich Plural']);
    if (k.endsWith('a')) tries.push([k.slice(0, -1) + 'o', 'weibliche Form']);
    for (const [l, n] of tries) if (LEX[l]) { lemma = l; note = n; e = LEX[l]; break; }
  }
  // Lied- und Umgangssprache: -ao = -ado, -ío = -ido (enamorao, perdío)
  if (!e) {
    const m = k.match(/^(.{2,})(ao|aos|ío|íos)$/);
    if (m) {
      const full = m[1] + { ao: 'ado', aos: 'ados', ío: 'ido', íos: 'idos' }[m[2]];
      const r = full !== k && lookupWord(full);
      if (r && !r.unknown && r.pos !== 'eigene Übersetzung') return Object.assign(r, { word, note: 'Umgangssprache: „' + k + '" = „' + full + '"' + (r.note ? ' · ' + r.note : '') });
    }
  }
  // Partizip: -ado → -ar, -ido → -er/-ir (auch weiblich und Plural)
  if (!e) {
    const m = k.match(/^(.{2,})(ad|id)(o|a|os|as)$/);
    if (m) for (const inf of m[2] === 'ad' ? ['ar'] : ['er', 'ir']) if (LEX[m[1] + inf]) { lemma = m[1] + inf; e = LEX[lemma]; note = 'Partizip (' + (m[2] === 'ad' ? '-ado' : '-ido') + ') – z. B. „he ' + m[1] + m[2] + 'o"'; guess = true; break; }
  }
  // regelmäßige Verbformen (für eigene Texte und Liedtexte): Endung abschneiden, Infinitiv suchen
  if (!e && typeof S !== 'undefined' && S && S.myLex && S.myLex[k]) return { word, lemma: k, de: S.myLex[k], pos: 'eigene Übersetzung', note: 'Von dir eingetragen' };
  if (!e) for (const [end, infs] of VERB_ENDS) {
    if (!k.endsWith(end) || k.length - end.length < 2) continue;
    const st = k.slice(0, -end.length), inf = infs.map(x => st + x).find(x => LEX[x] && LEX[x][1] === 'Verb');
    if (inf) { lemma = inf; e = LEX[inf]; note = 'vermutlich eine Form von „' + inf + '"'; guess = true; break; }
  }
  if (!e) return { word, unknown: true };
  return { word, lemma, de: e[0], pos: e[1], note, guess };
}
const WORD_RE = /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g;
function tokensOf(text) { return (String(text).match(WORD_RE) || []).map(w => w.toLowerCase()); }
// Ausdrücke, die das Wort an Position idx enthalten
function phrasesAt(tokens, idx) {
  const out = [];
  for (const [p, de] of PHRASES) {
    const pt = p.split(' ');
    for (let s = Math.max(0, idx - pt.length + 1); s <= idx; s++) {
      let ok = true;
      for (let j = 0; j < pt.length; j++) if (tokens[s + j] !== pt[j]) { ok = false; break; }
      if (ok) { out.push([p, de]); break; }
    }
  }
  return out;
}
