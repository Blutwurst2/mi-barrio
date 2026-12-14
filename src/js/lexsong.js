'use strict';
// =====================================================================
// Wörterbuch-Ergänzung für Block 5b: Lieder, Liedsprache (Reggaeton, Salsa,
// Pop) und Umgangssprache aus der Karibik. Bestehende Einträge bleiben.
// Apostrophe zählen nicht zum Wort: „pa'" → pa, „to'" → to, „'tá" → tá.
// =====================================================================
(() => {
  const lex = {
    nos: ['uns', 'Pronomen'],
    // ---------- Liedsprache: Verkürzungen ----------
    pa: ['für, nach, um zu – Kurzform von „para" (gesungen: pa\')', 'Präposition'],
    pal: ['für den – „pa\'l" = para el', 'Präposition'],
    l: ['el – in „pa\'l" = para el', 'Artikel'],
    p: ['para – in „p\'acá" = para acá (hierher), „p\'allá" = para allá (dorthin)', 'Präposition'],
    to: ['alles, ganz – Kurzform von „todo" (gesungen: to\')', 'Pronomen'],
    toa: ['ganze – Kurzform von „toda" (to\'a)', 'Pronomen'],
    tos: ['alle – Kurzform von „todos" (to\'s)', 'Pronomen'],
    na: ['nichts – Kurzform von „nada" (na\')', 'Pronomen'], ná: ['nichts – Kurzform von „nada"', 'Pronomen'],
    tá: ['ist – Kurzform von „está" (\'tá)', 'Verb'], ta: ['ist – Kurzform von „está" (\'ta)', 'Verb'],
    tás: ['bist – Kurzform von „estás" (\'tás)', 'Verb'], toy: ['bin – Kurzform von „estoy" (\'toy)', 'Verb'],
    tamos: ['sind – Kurzform von „estamos" (\'tamos)', 'Verb'], tán: ['sind – Kurzform von „están" (\'tán)', 'Verb'],
    ere: ['bist – Kurzform von „eres" (Karibik: „tú ere\'")', 'Verb'], vamo: ['lass uns, gehen wir – Kurzform von „vamos"', 'Verb'],
    // ---------- Karibik, Reggaeton, Salsa ----------
    dale: ['los geht\'s!, auf geht\'s! – wörtlich „gib ihm"', 'Ausruf'], wepa: ['juhu! (Puerto Rico)', 'Ausruf'], azúcar: ['der Zucker – „¡Azúcar!" war der Ruf von Celia Cruz', 'Substantiv m'],
    perreo: ['der Perreo – typischer Reggaeton-Tanz', 'Substantiv m'], perrear: ['Perreo tanzen', 'Verb'], dembow: ['Dembow – Grundrhythmus des Reggaeton', 'Substantiv m'],
    janguear: ['abhängen, ausgehen (Puerto Rico, von engl. „hang out")', 'Verb'], jangueo: ['das Ausgehen, Abhängen (Puerto Rico)', 'Substantiv m'],
    corillo: ['die Clique, die Freunde (Puerto Rico)', 'Substantiv m'], pana: ['der Kumpel (Karibik)', 'Substantiv m/f'], parce: ['Kumpel (Kolumbien)', 'Substantiv m'], parcero: ['der Kumpel (Kolumbien)', 'Substantiv m'],
    jevo: ['der Freund, fester Freund (Puerto Rico)', 'Substantiv m'], jeva: ['die Freundin (Puerto Rico)', 'Substantiv f'],
    chamaco: ['der Junge (Mexiko, Karibik)', 'Substantiv m'], chamaca: ['das Mädchen (Mexiko, Karibik)', 'Substantiv f'],
    guagua: ['der Bus (Karibik, Kanaren); das Baby (Chile, Peru)', 'Substantiv f'], chévere: ['toll, super (Karibik)', 'Adjektiv'], bacano: ['toll, cool (Kolumbien)', 'Adjektiv'],
    bichote: ['der Boss (Puerto Rico, Slang)', 'Substantiv m'], tití: ['Tante – liebevoll (Puerto Rico)', 'Substantiv f'],
    mami: ['Mami; in Liedern Kosewort für eine Frau', 'Substantiv f'], papi: ['Papi; in Liedern Kosewort für einen Mann', 'Substantiv m'], mamacita: ['Kosewort: Hübsche (Lied-Slang)', 'Substantiv f'],
    baby: ['Baby, Schatz (englisch)', 'Anglizismus'], bebé: ['das Baby; Schatz (Kosewort)', 'Substantiv m'], nena: ['das Mädchen, die Kleine (umgangssprachlich, auch Kosewort)', 'Substantiv f'], nene: ['der Kleine, der Junge (umgangssprachlich)', 'Substantiv m'],
    flow: ['der Flow (englisch) – Stil und Rhythmus beim Rappen', 'Anglizismus'], party: ['die Party (englisch)', 'Anglizismus'], mc: ['MC – „Master of Ceremonies", Rapper', 'Abkürzung'],
    rumba: ['die Party; die Rumba (Tanz)', 'Substantiv f'], salsa: ['die Salsa (Musik und Tanz); die Soße', 'Substantiv f'], reguetón: ['der Reggaeton (Musikstil)', 'Substantiv m'],
    balada: ['die Ballade', 'Substantiv f'], bolero: ['der Bolero (langsames Liebeslied)', 'Substantiv m'], cumbia: ['die Cumbia (Musikstil aus Kolumbien)', 'Substantiv f'], bachata: ['die Bachata (Musikstil aus der Dominikanischen Republik)', 'Substantiv f'],
    pista: ['die Tanzfläche; die Spur', 'Substantiv f'], discoteca: ['die Disco', 'Substantiv f'], carro: ['das Auto (Lateinamerika); der Wagen', 'Substantiv m'], coche: ['das Auto (Spanien)', 'Substantiv m'],
    gasolina: ['das Benzin', 'Substantiv f'], carnaval: ['der Karneval', 'Substantiv m'], dtmf: ['DtMF – Abkürzung für „Debí tirar más fotos" (Bad Bunny)', 'Abkürzung'],
    // ---------- Musik ----------
    cantar: ['singen', 'Verb'], bailar: ['tanzen', 'Verb'], canción: ['das Lied', 'Substantiv f'], cantante: ['der Sänger, die Sängerin', 'Substantiv m/f'],
    estribillo: ['der Refrain', 'Substantiv m'], letra: ['der Buchstabe; der Liedtext – „la letra de una canción"', 'Substantiv f'], verso: ['der Vers', 'Substantiv m'],
    ritmo: ['der Rhythmus', 'Substantiv m'], tambor: ['die Trommel', 'Substantiv m'], poema: ['das Gedicht', 'Substantiv m'], poeta: ['der Dichter, die Dichterin', 'Substantiv m/f'],
    infantil: ['Kinder-, kindlich – „canción infantil" = Kinderlied', 'Adjektiv'], popular: ['beliebt; volkstümlich – „canción popular" = Volkslied', 'Adjektiv'],
    tradicional: ['traditionell – „canción tradicional" = Volkslied', 'Adjektiv'], famoso: ['berühmt', 'Adjektiv'], favorito: ['Lieblings- – „mi canción favorita" = mein Lieblingslied', 'Adjektiv'],
    traducción: ['die Übersetzung', 'Substantiv f'], mañanitas: ['das Morgenständchen – mexikanisches Geburtstagslied (wörtlich: Morgenstündchen)', 'Substantiv f'],
    // ---------- Liebe und Gefühle ----------
    amor: ['die Liebe', 'Substantiv m'], amar: ['lieben', 'Verb'], besar: ['küssen', 'Verb'], beso: ['der Kuss', 'Substantiv m'], corazón: ['das Herz', 'Substantiv m'], alma: ['die Seele (el alma)', 'Substantiv f'],
    enamorado: ['verliebt', 'Adjektiv'], enamorarse: ['sich verlieben', 'Verb'], novia: ['die (feste) Freundin; die Braut', 'Substantiv f'], novio: ['der (feste) Freund; der Bräutigam', 'Substantiv m'],
    llorar: ['weinen', 'Verb'], reír: ['lachen', 'Verb'], sufrir: ['leiden', 'Verb'], gozar: ['genießen, Spaß haben', 'Verb'], extrañar: ['vermissen (Lateinamerika); sich wundern', 'Verb'],
    olvidar: ['vergessen', 'Verb'], soñar: ['träumen', 'Verb'], mentir: ['lügen', 'Verb'], mentira: ['die Lüge', 'Substantiv f'], prometer: ['versprechen', 'Verb'], perder: ['verlieren', 'Verb'],
    pena: ['der Kummer, das Leid – „qué pena" = wie schade', 'Substantiv f'], dolor: ['der Schmerz', 'Substantiv m'], lágrima: ['die Träne', 'Substantiv f'], soledad: ['die Einsamkeit', 'Substantiv f'],
    recuerdo: ['die Erinnerung; das Andenken (auch: ich erinnere mich)', 'Substantiv m'], momento: ['der Moment', 'Substantiv m'], mirada: ['der Blick', 'Substantiv f'],
    loco: ['verrückt', 'Adjektiv'], locura: ['der Wahnsinn, die Verrücktheit', 'Substantiv f'], bello: ['schön (gehoben)', 'Adjektiv'], lindo: ['hübsch, schön (v. a. Lateinamerika)', 'Adjektiv'],
    sincero: ['aufrichtig, ehrlich', 'Adjektiv'], cruel: ['grausam; der Grausame', 'Adjektiv'], franco: ['offen, ehrlich – „mano franca" = offene Hand', 'Adjektiv'], igual: ['gleich', 'Adjektiv'],
    contigo: ['mit dir', 'Pronomen'], portarse: ['sich benehmen', 'Verb'],
    // ---------- Körper ----------
    cuerpo: ['der Körper', 'Substantiv m'], piel: ['die Haut', 'Substantiv f'], labio: ['die Lippe', 'Substantiv m'], cintura: ['die Taille', 'Substantiv f'], cadera: ['die Hüfte', 'Substantiv f'],
    mano: ['die Hand (la mano)', 'Substantiv f'], pie: ['der Fuß', 'Substantiv m'], ala: ['der Flügel (el ala, las alas)', 'Substantiv f'],
    // ---------- Natur ----------
    luna: ['der Mond', 'Substantiv f'], cielo: ['der Himmel', 'Substantiv m'], estrella: ['der Stern', 'Substantiv f'], luz: ['das Licht', 'Substantiv f'], fuego: ['das Feuer', 'Substantiv m'],
    mar: ['das Meer', 'Substantiv m'], tierra: ['die Erde; das Land', 'Substantiv f'], sierra: ['das Gebirge; die Säge', 'Substantiv f'], monte: ['der Berg; der Wald, das Buschland', 'Substantiv m'],
    arroyo: ['der Bach', 'Substantiv m'], campo: ['das Feld; das Land (nicht Stadt)', 'Substantiv m'], palma: ['die Palme; die Handfläche', 'Substantiv f'], primavera: ['der Frühling', 'Substantiv f'],
    otoño: ['der Herbst', 'Substantiv m'], nieve: ['der Schnee', 'Substantiv f'], norte: ['der Norden', 'Substantiv m'], arco: ['der Bogen – „el arco iris" = der Regenbogen', 'Substantiv m'],
    iris: ['die Iris – „el arco iris" = der Regenbogen', 'Substantiv m'], cardo: ['die Distel', 'Substantiv m'], ortiga: ['die Brennnessel', 'Substantiv f'], suelo: ['der Boden', 'Substantiv m'],
    trigo: ['der Weizen', 'Substantiv m'], maíz: ['der Mais', 'Substantiv m'], melón: ['die Melone', 'Substantiv m'], trozo: ['das Stück', 'Substantiv m'], abrigo: ['der Mantel; Schutz, Wärme – „prestar abrigo" = wärmen, schützen', 'Substantiv m'],
    amparo: ['der Schutz, die Zuflucht', 'Substantiv m'], carmín: ['das Karminrot (kräftiges Rot)', 'Substantiv m'], julio: ['der Juli', 'Substantiv m'],
    // ---------- Tiere ----------
    gallo: ['der Hahn', 'Substantiv m'], pollo: ['das Hähnchen; das Küken', 'Substantiv m'], ruiseñor: ['die Nachtigall', 'Substantiv m'], ciervo: ['der Hirsch', 'Substantiv m'],
    pío: ['piep (so piepen Küken)', 'Ausruf'], pí: ['piep (so piepen Küken)', 'Ausruf'], quiri: ['kiki… – „quiquiriquí" = kikeriki (Hahn)', 'Ausruf'], guau: ['wau! (Hund) – auch: „wow!"', 'Ausruf'], miau: ['miau (Katze)', 'Ausruf'],
    // ---------- Menschen ----------
    hombre: ['der Mann; der Mensch', 'Substantiv m'], señorita: ['das Fräulein, die junge Frau', 'Substantiv f'], rey: ['der König', 'Substantiv m'], tía: ['die Tante', 'Substantiv f'],
    santo: ['heilig; der/die Heilige – „el día de tu santo" = dein Namenstag', 'Substantiv m'], san: ['Sankt, heilig (vor Namen)', 'Adjektiv'], turista: ['der Tourist, die Touristin', 'Substantiv m/f'],
    pobre: ['arm; der/die Arme', 'Adjektiv'], david: ['David', 'Name'], nicolás: ['Nikolaus – „San Nicolás" (Ortsname im Lied)', 'Name'], madrid: ['Madrid', 'Name (Stadt)'],
    // ---------- weitere Wörter aus den Liedern ----------
    afuera: ['draußen, nach draußen (v. a. Lateinamerika)', 'Adverb'], atrás: ['hinten, zurück – „quedarse atrás" = zurückbleiben', 'Adverb'], bajito: ['ganz leise; ziemlich klein (von „bajo")', 'Adverb'],
    despacito: ['ganz langsam – Verkleinerung von „despacio"', 'Adverb'], callado: ['still, schweigsam – von „callar"', 'Adjektiv'], entero: ['ganz, vollständig – „el mundo entero" = die ganze Welt', 'Adjektiv'],
    encendido: ['an, eingeschaltet; leuchtend', 'Adjektiv'], herido: ['verletzt, verwundet', 'Adjektiv'], acurrucado: ['zusammengekuschelt', 'Adjektiv'], gran: ['groß(artig) – Kurzform von „grande" vor Nomen', 'Adjektiv'],
    tercero: ['dritte(r) – „el tercero" = der dritte Stock', 'Zahl'], súper: ['der Supermarkt (Kurzform); super', 'Substantiv m'], gusto: ['der Geschmack; das Vergnügen – „con gusto" = gern', 'Substantiv m'],
    placer: ['das Vergnügen, die Freude', 'Substantiv m'], paso: ['der Schritt – „paso a paso" = Schritt für Schritt', 'Substantiv m'], saludo: ['der Gruß', 'Substantiv m'], bautismo: ['die Taufe – „la pila del bautismo" = das Taufbecken', 'Substantiv m'],
    // ---------- Verben ----------
    acostar: ['ins Bett bringen – „acostarse" = ins Bett gehen', 'Verb'], acostarse: ['ins Bett gehen', 'Verb'], anochecer: ['Nacht werden, dunkel werden', 'Verb'], arrancar: ['herausreißen; starten', 'Verb'],
    bajar: ['hinuntergehen, runterkommen; senken', 'Verb'], bordar: ['sticken', 'Verb'], casar: ['verheiraten – „casarse" = heiraten', 'Verb'], casarse: ['heiraten', 'Verb'], complacer: ['erfreuen, gefallen (gehoben)', 'Verb'],
    completar: ['ergänzen, vervollständigen', 'Verb'], crecer: ['wachsen', 'Verb'], cultivar: ['anbauen, pflegen (Pflanzen)', 'Verb'], despertar: ['wecken – „despertarse" = aufwachen', 'Verb'],
    encender: ['anzünden, einschalten', 'Verb'], enseñar: ['zeigen; beibringen, unterrichten', 'Verb'], felicitar: ['gratulieren', 'Verb'], levantar: ['heben – „levantarse" = aufstehen', 'Verb'],
    lucir: ['leuchten, glänzen; zur Schau tragen', 'Verb'], meter: ['hineinstecken – „meterse" = hineingehen; (Mond) untergehen', 'Verb'], mover: ['bewegen', 'Verb'], oler: ['riechen', 'Verb'],
    pintar: ['malen, anmalen', 'Verb'], prestar: ['leihen', 'Verb'], significar: ['bedeuten', 'Verb'], sonar: ['klingen, ertönen; klingeln', 'Verb'], vestir: ['anziehen, kleiden – „vestirse" = sich anziehen', 'Verb'],
    volar: ['fliegen', 'Verb'], soltar: ['loslassen', 'Verb'], vacilar: ['Spaß haben, herumalbern (Karibik); zögern', 'Verb']
  };
  const forms = {
    estas: ['este', 'diese (weiblich Plural)'], canciones: ['canción', 'Plural'], ruiseñores: ['ruiseñor', 'Plural'], amores: ['amor', 'Plural'], labios: ['labio', 'Plural'], besos: ['beso', 'Plural'],
    pajarillos: ['pájaro', 'die Vöglein – Verkleinerung von „pájaros"'], pajaritos: ['pájaro', 'die Vögelchen – Verkleinerung von „pájaros"'],
    pollitos: ['pollo', 'die Küken – Verkleinerung von „pollos"'], polluelos: ['pollo', 'die Küken (Jungvögel)'], acurrucaditos: ['acurrucado', 'eng angekuschelt – Verkleinerung von „acurrucados"'],
    aprendida: ['aprender', 'gelernt (weiblich) – Partizip: „canción aprendida" = gelerntes Lied'], enamorao: ['enamorado', 'Liedsprache: „enamorao" = „enamorado"'],
    encendío: ['encendido', 'Liedsprache: „encendío" = „encendido"'], vivío: ['vivir', 'gelebt, erlebt – Liedsprache: „vivío" = „vivido"'],
    // Verbformen
    canta: ['cantar', '(er/sie) singt; sing! (du)'], cantaba: ['cantar', '(er/sie) sang – Imperfekt'], cantamos: ['cantar', 'wir singen'], cantan: ['cantar', 'sie singen'], cantaron: ['cantar', 'sie sangen – Indefinido'],
    baila: ['bailar', '(er/sie) tanzt; tanz! (du)'], bailando: ['bailar', 'tanzend – Gerundium'], bailo: ['bailar', 'ich tanze'], bailas: ['bailar', 'du tanzt'],
    besas: ['besar', 'du küsst – „si tú me besas" = wenn du mich küsst'], bésame: ['besar', 'küss mich! – Imperativ + „me"'], amo: ['amar', 'ich liebe – „te amo" = ich liebe dich'],
    extraño: ['extrañar', 'ich vermisse – auch Adjektiv: seltsam'], enamoré: ['enamorarse', 'ich habe mich verliebt – „me enamoré"'], porto: ['portarse', 'ich benehme mich – „me porto"'],
    acuesta: ['acostar', '(er/sie) geht ins Bett – „se acuesta", von acostarse'], amaneciendo: ['amanecer', 'Gerundium – „ya viene amaneciendo" = es wird schon hell'],
    amaneció: ['amanecer', 'es ist Tag geworden – Indefinido'], anocheció: ['anochecer', 'es ist Nacht geworden – Indefinido'], arranca: ['arrancar', '(er/sie) reißt heraus'],
    bajé: ['bajar', 'ich ging hinunter – Indefinido'], caso: ['casar', 'ich heirate („me caso", von casarse) – als Nomen: „el caso" = der Fall'], cierran: ['cerrar', 'sie schließen'],
    comen: ['comer', 'sie essen'], compartieron: ['compartir', 'sie teilten – Indefinido'], complace: ['complacer', '(es) gefällt, erfreut'], completa: ['completar', 'ergänze! – Imperativ (du); auch Adjektiv: vollständig'],
    conoces: ['conocer', 'du kennst'], crece: ['crecer', '(er/sie/es) wächst'], cultiva: ['cultivar', '(er/sie) pflegt, baut an'], cultivo: ['cultivar', 'ich pflege, baue an'],
    debí: ['deber', 'ich hätte … sollen – Indefinido: „debí tirar más fotos"'], despierta: ['despertar', 'wach auf! (du); (er/sie) wacht auf'], dices: ['decir', 'du sagst'],
    dio: ['dar', '(er/sie/es) gab – Indefinido'], duermen: ['dormir', 'sie schlafen'], durmió: ['dormir', '(er/sie) schlief – „se durmió" = schlief ein'],
    encienden: ['encender', 'sie gehen an – „se encienden"; sie zünden an'], enseño: ['enseñar', 'ich zeige, ich bringe bei'], escúchala: ['escuchar', 'hör sie dir an – Imperativ + „la"'],
    felicitarte: ['felicitar', 'dir gratulieren – felicitar + te'], hicimos: ['hacer', 'wir machten – Indefinido'], huele: ['oler', '(es) riecht – „huele a café" = es riecht nach Kaffee'],
    irse: ['ir', 'weggehen – „irse a casa" = nach Hause gehen'], leen: ['leer', 'sie lesen'], levántate: ['levantar', 'steh auf! – von levantarse'], llevo: ['llevar', 'ich trage – „llevo una semana …" = seit einer Woche bin ich …'],
    metió: ['meter', 'steckte – „la luna se metió" = der Mond ist untergegangen'], morirme: ['morir', 'sterben – „antes de morirme" = bevor ich sterbe'], mueve: ['mover', 'beweg dich! (du); (er/sie) bewegt – „mueve el pie" = wippt mit dem Fuß'],
    nacieron: ['nacer', 'sie wurden geboren – Indefinido'], naciste: ['nacer', 'du wurdest geboren – Indefinido'], parece: ['parecer', '(es) scheint – „¿qué te parece?" = wie findest du es?'],
    pedimos: ['pedir', 'wir bitten, bestellen'], pintando: ['pintar', 'malend – Gerundium'], presta: ['prestar', '(sie) leiht, gibt – „prestar abrigo" = Wärme geben'],
    queda: ['quedar', '(er/sie) bleibt – „se queda"'], quedan: ['quedar', 'sie bleiben – „se quedan"'], sale: ['salir', '(er/sie) geht hinaus, kommt heraus'],
    saludarte: ['saludar', 'dich grüßen'], sepa: ['saber', '(er/sie) kann, weiß – Subjuntivo: „que sepa coser" = die nähen kann'], significa: ['significar', '(es) bedeutet'],
    sonríe: ['sonreír', '(er/sie) lächelt'], suena: ['sonar', '(es) klingt, läuft (Musik)'], tira: ['tirar', '(er/sie) zieht, wirft – „tirar de la mano" = an der Hand ziehen'],
    vemos: ['ver', 'wir sehen'], ven: ['ver', 'sie sehen – aber auch: „¡ven!" = komm! (von venir)'], venimos: ['venir', 'wir kommen'], visten: ['vestir', 'sie kleiden sich – „se visten"'],
    vuelven: ['volver', 'sie kehren zurück – „vuelven a volar" = sie fliegen wieder']
  };
  for (const k in lex) if (!LEX[k]) LEX[k] = lex[k];
  for (const k in forms) if (!FORMS[k] && !LEX[k]) FORMS[k] = forms[k];
  PHRASES.push(
    ['pa l', 'für den – „pa\'l" = para el'], ['to el barrio', 'das ganze Viertel'], ['to el mundo', 'alle Welt, alle'], ['es pa gozar', 'ist zum Genießen da'],
    ['arco iris', 'der Regenbogen'], ['paso a paso', 'Schritt für Schritt'], ['no hace falta', 'man braucht nicht, es ist nicht nötig'], ['huele a', 'es riecht nach'],
    ['a solas', 'allein'], ['de más', 'zu viel, übrig'], ['da de comer', 'füttert'], ['dar de comer', 'füttern'], ['mi bien', 'mein Schatz (altmodisch)'], ['con gusto', 'gern'],
    ['pila del bautismo', 'das Taufbecken'], ['tirar fotos', 'Fotos machen (Karibik)'], ['le tira de la mano', 'zieht sie an der Hand'], ['qué te parece', 'wie findest du es?'],
    ['mi suerte echar', 'mein Schicksal teilen (gehoben, Wortstellung umgedreht)'], ['echar mis versos', 'meine Verse hinausschicken'], ['mano franca', 'die offene Hand – Zeichen der Ehrlichkeit'],
    ['en julio como en enero', 'im Juli wie im Januar – das ganze Jahr'], ['cara cara cara', 'gack, gack, gack – so gackert die Henne'], ['quiri quiri quiri', 'kikeriki – so kräht der Hahn'],
    ['pío pío pío', 'piep, piep, piep – so piepen die Küken'], ['con esta sí', 'mit dieser ja'], ['me quiero casar', 'ich möchte heiraten'], ['me caso yo', 'heirate ich'],
    ['para de bailar', 'hört auf zu tanzen'], ['no sé qué hacer', 'ich weiß nicht, was ich tun soll'], ['sin ti', 'ohne dich'], ['me das la mano', 'gibst du mir die Hand'],
    ['te lo enseño yo', 'zeige ich es dir'], ['pedimos perdón', 'wir bitten um Verzeihung'], ['qué bien', 'wie schön!'], ['lo hemos vivío', 'haben wir es erlebt („vivío" = vivido)'],
    ['de siempre', 'gewohnt, wie immer'], ['viejos amigos', 'alte Freunde'], ['vuelven a volar', 'fliegen wieder'], ['desde el cielo', 'vom Himmel aus'], ['los pájaros del abuelo', 'Opas Vögel'],
    ['por ser', 'weil … ist'], ['día de tu santo', 'dein Namenstag'], ['ya viene amaneciendo', 'es wird schon hell'], ['se metió', 'ist untergegangen; ist hineingegangen'], ['de mañana', 'früh am Morgen'],
    ['para ir a jugar', 'um spielen zu gehen'], ['hasta el otro día', 'bis zum nächsten Tag'], ['presta abrigo', 'gibt Schutz, hält warm'], ['tienen hambre', 'sie haben Hunger'], ['tienen frío', 'ihnen ist kalt'],
    ['se visten', 'kleiden sich'], ['me gustan a mí', 'gefallen mir'], ['por eso', 'deshalb'], ['antes de', 'bevor'], ['me complace', 'gefällt mir'], ['más que', 'mehr als'],
    ['se va', 'geht weg; (die Sonne) geht unter'], ['de color', 'bunt, farbig'], ['se encienden', 'gehen an'], ['irse a casa', 'nach Hause gehen'], ['se queda', 'bleibt'], ['se queda atrás', 'bleibt zurück'],
    ['que siga la fiesta', 'die Party soll weitergehen!'], ['que siga la música', 'die Musik soll weitergehen!'], ['nunca se acuesta', 'geht nie ins Bett'], ['sin pensar en', 'ohne an … zu denken'],
    ['no se ha ido', 'ist nicht weggegangen'], ['llevo una semana', 'seit einer Woche … ich'], ['el mundo entero', 'die ganze Welt'], ['me porto bonito', 'ich benehme mich gut (Karibik)'],
    ['portarse bonito', 'sich gut benehmen (Karibik)'], ['debí tirar más fotos', 'ich hätte mehr Fotos machen sollen'], ['la vida es un carnaval', 'das Leben ist ein Karneval'],
    ['vivir mi vida', 'mein Leben leben'], ['si tú me besas', 'wenn du mich küsst'], ['te quiero', 'ich liebe dich, ich hab dich lieb'], ['te amo', 'ich liebe dich'], ['te extraño', 'ich vermisse dich'],
    ['qué bonita', 'wie schön!'], ['qué linda', 'wie hübsch!'], ['no hay que', 'man muss nicht'], ['un melón de más', 'eine Melone zu viel']
  );
  // Erklärtexte der Musikecke (Liedinfos und Liedkarten)
  const lex2 = {
    ado: ['Endung -ado (Partizip, z. B. „enamorado")', 'Endung'], ao: ['Endung -ao = -ado (Karibik, Reggaeton)', 'Endung'],
    c: ['c\' = das (Französisch, „c\'est")', 'Französisch'], est: ['ist (Französisch)', 'Französisch'], vie: ['das Leben (Französisch)', 'Französisch'],
    alegría: ['die Freude', 'Substantiv f'], animal: ['das Tier', 'Substantiv m'], argelino: ['algerisch; der Algerier', 'Adjektiv'], artista: ['der Künstler, die Künstlerin; der/die Interpret(in)', 'Substantiv m/f'],
    banda: ['die Band, die Musikgruppe', 'Substantiv f'], caribe: ['die Karibik; karibisch', 'Substantiv m'], cariñoso: ['zärtlich, liebevoll', 'Adjektiv'], chico: ['der Junge; klein', 'Substantiv m'], chica: ['das Mädchen, die junge Frau', 'Substantiv f'],
    concierto: ['das Konzert', 'Substantiv m'], coro: ['der Chor', 'Substantiv m'], cubano: ['kubanisch; der Kubaner', 'Adjektiv'], cumpleaños: ['der Geburtstag', 'Substantiv m'], curioso: ['kurios, interessant; neugierig', 'Adjektiv'],
    dato: ['die Angabe, die Information; „datos curiosos" = interessante Fakten', 'Substantiv m'], círculo: ['der Kreis', 'Substantiv m'], disco: ['das Album; die Schallplatte', 'Substantiv m'], disfrutar: ['genießen', 'Verb'],
    ejemplo: ['das Beispiel; „por ejemplo" = zum Beispiel', 'Substantiv m'], estilo: ['der Stil', 'Substantiv m'], gritar: ['schreien, rufen', 'Verb'], guantanamera: ['Frau aus Guantánamo – berühmtes kubanisches Lied', 'Substantiv f'],
    héroe: ['der Held', 'Substantiv m'], idea: ['die Idee; die Vorstellung', 'Substantiv f'], latino: ['lateinamerikanisch; Latino', 'Adjektiv'], ligar: ['flirten (umgangssprachlich)', 'Verb'],
    mariachi: ['der Mariachi (mexikanischer Musiker in Tracht)', 'Substantiv m'], nacional: ['national; „héroe nacional" = Nationalheld', 'Adjektiv'], nostálgico: ['nostalgisch, wehmütig', 'Adjektiv'], origen: ['die Herkunft, der Ursprung', 'Substantiv m'],
    piano: ['das Klavier', 'Substantiv m'], pollito: ['das Küken', 'Substantiv m'], pop: ['der Pop, die Popmusik', 'Substantiv m'], puerto: ['der Hafen; „Puerto Rico" = Karibikinsel', 'Substantiv m'], rapero: ['der Rapper', 'Substantiv m'],
    reina: ['die Königin', 'Substantiv f'], romántico: ['romantisch', 'Adjektiv'], señalar: ['zeigen (auf)', 'Verb'], típico: ['typisch', 'Adjektiv'], tratar: ['behandeln; „tratar de" = handeln von', 'Verb'],
    versión: ['die Version, die Fassung', 'Substantiv f'], vídeo: ['das Video', 'Substantiv m'], zona: ['die Zone, die Gegend', 'Substantiv f'], ánimo: ['der Mut, die Stimmung; „dar ánimo" = Mut machen', 'Substantiv m'],
    estados: ['die Staaten; „Estados Unidos" = die USA', 'Substantiv m Pl'], unidos: ['vereinigt; „Estados Unidos" = die USA', 'Adjektiv Pl'],
    cuba: ['Kuba', 'Name (Land)'], españa: ['Spanien', 'Name (Land)'], méxico: ['Mexiko', 'Name (Land)'], latinoamérica: ['Lateinamerika', 'Name'], habana: ['Havanna („La Habana"), Hauptstadt Kubas', 'Name (Stadt)'], youtube: ['YouTube (Videoplattform)', 'Name'],
    anthony: ['Anthony (Name)', 'Name'], bad: ['schlecht, böse (Englisch) – „Bad Bunny"', 'Name'], bunny: ['Häschen (Englisch) – „Bad Bunny" = böses Häschen', 'Name'], celia: ['Celia (Name)', 'Name'], cruz: ['das Kreuz; Cruz (Nachname)', 'Name'],
    chencho: ['Chencho (Spitzname)', 'Name'], corleone: ['Corleone (Künstlername)', 'Name'], descemer: ['Descemer (Name)', 'Name'], enrique: ['Enrique (Name)', 'Name'], iglesias: ['Iglesias (Nachname); „iglesias" = Kirchen', 'Name'],
    khaled: ['Khaled (Name)', 'Name'], marc: ['Marc (Name)', 'Name'], josé: ['José (Name)', 'Name'], martí: ['Martí (Nachname)', 'Name']
  };
  const forms2 = {
    debió: ['deber', 'er/sie musste; „debió + Infinitiv" = hätte … sollen'], escribió: ['escribir', 'er/sie schrieb'], hablan: ['hablar', 'sie sprechen; man spricht'], llamaban: ['llamar', 'sie nannten'],
    nació: ['nacer', 'er/sie wurde geboren'], promete: ['prometer', 'er/sie verspricht'], terminan: ['terminar', 'sie enden'], vivió: ['vivir', 'er/sie lebte'], hizo: ['hacer', 'er/sie machte; „se hizo famoso" = wurde berühmt'],
    versiones: ['versión', 'Plural'], gritaba: ['gritar', 'er/sie rief (immer wieder)'], señala: ['señalar', 'er/sie zeigt (auf)'], repite: ['repetir', 'er/sie wiederholt'], siente: ['sentir', 'er/sie fühlt, spürt'], trata: ['tratar', '„¿De qué trata?" = Worum geht es?']
  };
  for (const k in lex2) if (!LEX[k]) LEX[k] = lex2[k];
  for (const k in forms2) if (!FORMS[k] && !LEX[k]) FORMS[k] = forms2[k];
  PHRASES.push(
    ['por ejemplo', 'zum Beispiel'], ['en lugar de', 'statt, anstelle von'], ['dar ánimo', 'Mut machen'], ['de qué trata', 'worum geht es'], ['datos curiosos', 'interessante Fakten, gut zu wissen'],
    ['estados unidos', 'die USA'], ['puerto rico', 'Puerto Rico (Karibikinsel)'], ['la habana', 'Havanna'], ['se hizo famoso', 'wurde berühmt'], ['héroe nacional', 'Nationalheld'], ['pop latino', 'Latin Pop'],
    ['c est la vie', 'so ist das Leben (Französisch)'], ['bad bunny', 'Bad Bunny (Künstlername: „böses Häschen")'], ['sobre la canción', 'über das Lied'], ['tu letra', 'dein Liedtext'], ['palabras importantes', 'wichtige Wörter']
  );
})();
