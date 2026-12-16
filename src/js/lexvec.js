'use strict';
// =====================================================================
// Wörterbuch-Ergänzung für Block 8: Nachbarn, Wetter, Smalltalk, Kiosk,
// Postkarten, Wegbeschreibung. Bestehende Einträge bleiben unverändert.
// =====================================================================
(() => {
  const N = 'Name', NS = 'Name (Stadt)', Sm = 'Substantiv m', Sf = 'Substantiv f', A = 'Adjektiv', V = 'Verb', D = 'Adverb', I = 'Ausruf';
  const lex = {
    // ---------- Namen und Orte ----------
    manuel: ['Manuel (Vorname)', N], andrés: ['Andrés (Vorname; „Andreas")', N], sergio: ['Sergio (Vorname)', N], mia: ['Mia (Vorname)', N],
    martina: ['Martina (Vorname)', N], ignacio: ['Ignacio (Vorname; Kurzform „Nacho")', N], rafael: ['Rafael (Vorname; Kurzform „Rafa")', N],
    gómez: ['Gómez (Nachname)', N], lópez: ['López (Nachname)', N], pérez: ['Pérez (Nachname)', N], erasmus: ['Erasmus (Austauschprogramm für Studierende)', N],
    galicia: ['Galicien (Region im Nordwesten Spaniens)', 'Name (Region)'], argentina: ['Argentinien', 'Name (Land)'], europa: ['Europa', N],
    santiago: ['Santiago – „Santiago de Compostela" (Stadt in Galicien)', NS], compostela: ['Compostela – „Santiago de Compostela" (Stadt in Galicien)', NS],
    cádiz: ['Cádiz (Stadt in Andalusien)', NS], córdoba: ['Córdoba (Stadt in Andalusien)', NS], valencia: ['Valencia (Stadt am Mittelmeer)', NS], salamanca: ['Salamanca (Universitätsstadt)', NS],
    sein: ['„sein" (deutsches Verb) = ser / estar', 'Fremdwort'],
    // ---------- Menschen und Berufe ----------
    corredor: ['der Läufer', Sm], quiosquera: ['die Kioskbesitzerin', Sf], quiosquero: ['der Kioskbesitzer', Sm], enfermera: ['die Krankenschwester', Sf], enfermero: ['der Krankenpfleger', Sm],
    alumno: ['der Schüler', Sm], alumna: ['die Schülerin', Sf], profesor: ['der Lehrer', Sm], paisano: ['der Landsmann', Sm], destinatario: ['der Empfänger', Sm],
    remitente: ['der Absender', Sm], madrugador: ['frühaufstehend; der Frühaufsteher', A], soñador: ['verträumt; der Träumer', A],
    // ---------- Viertel, Post, Kiosk ----------
    quiosco: ['der Kiosk', Sm], prensa: ['die Presse, die Zeitungen', Sf], revista: ['die Zeitschrift', Sf], caramelo: ['das Bonbon', Sm], postal: ['die Postkarte', Sf],
    reparto: ['das Austragen, die Zustellung', Sm], etiqueta: ['das Etikett, der Aufkleber', Sf], envío: ['der Versand, die Sendung', Sm], frágil: ['zerbrechlich', A],
    efectivo: ['wirksam; „en efectivo" = bar (Geld)', A], molestia: ['die Mühe, Unannehmlichkeit – „por las molestias" = für die Mühe', Sf], comercio: ['der Handel; das Geschäft', Sm],
    cafetería: ['das Café, die Cafeteria', Sf], frutería: ['der Obstladen, Obststand', Sf], hospital: ['das Krankenhaus', Sm], hotel: ['das Hotel', Sm], instituto: ['das Gymnasium, die weiterführende Schule; das Institut', Sm],
    cole: ['die Schule (kurz für „colegio")', Sm], balcón: ['der Balkon', Sm], geranio: ['die Geranie', Sm], libreta: ['das Notizbuch, Heft', Sf], quiz: ['das Quiz', Sm],
    congreso: ['der Kongress', Sm], catedral: ['die Kathedrale', Sf], mezquita: ['die Moschee – „la Mezquita" = die Moschee-Kathedrale von Córdoba', Sf], faro: ['der Leuchtturm', Sm],
    girasol: ['die Sonnenblume', Sm], ruta: ['die Route, Tour', Sf], metro: ['der Meter; die U-Bahn', Sm], kilómetro: ['der Kilometer', Sm], sitio: ['der Ort, Platz', Sm],
    camino: ['der Weg – „por buen camino" = auf einem guten Weg; auch: ich gehe (von „caminar")', Sm], recto: ['gerade – „sigue recto" = geh geradeaus', A],
    izquierda: ['die linke Seite – „a la izquierda" = links', Sf], enfrente: ['gegenüber – „enfrente de" = gegenüber von', D], dentro: ['drinnen – „dentro de" = in, innerhalb', D],
    hacia: ['in Richtung, zu … hin', 'Präposition'],
    // ---------- Musik, Sport, Freizeit ----------
    guitarra: ['die Gitarre', Sf], estuche: ['das Etui – „el estuche de la guitarra" = der Gitarrenkoffer', Sm], acorde: ['der Akkord', Sm], instrumento: ['das Instrument', Sm],
    flamenco: ['der Flamenco', Sm], jazz: ['der Jazz', Sm], rock: ['der Rock (Musik)', Sm], eléctrico: ['elektrisch – „guitarra eléctrica" = E-Gitarre', A], clásico: ['klassisch', A],
    deporte: ['der Sport', Sm], carrera: ['das Rennen, der Lauf – „carrera popular" = Volkslauf; auch: das Studium', Sf], yoga: ['das Yoga', Sm], bici: ['das Rad (kurz für „bicicleta")', Sf],
    récord: ['der Rekord', Sm], cansancio: ['die Müdigkeit, Anstrengung', Sm], sombrero: ['der Hut', Sm],
    // ---------- Essen ----------
    carne: ['das Fleisch', Sf], chocolate: ['die Schokolade', Sm], cocido: ['der Cocido (Eintopf mit Kichererbsen)', Sm], garbanzo: ['die Kichererbse', Sm],
    gazpacho: ['der Gazpacho (kalte Gemüsesuppe)', Sm], tarta: ['die Torte, der Kuchen', Sf], merienda: ['der Nachmittagssnack, die Vesper', Sf],
    // ---------- Lernen und Sprache ----------
    arquitectura: ['die Architektur', Sf], medicina: ['die Medizin', Sf], cultura: ['die Kultur', Sf], lengua: ['die Sprache; die Zunge', Sf], verbo: ['das Verb', Sm],
    subjuntivo: ['der Subjuntivo (Möglichkeitsform)', Sm], irregular: ['unregelmäßig', A], erre: ['das R (Buchstabe), das gerollte R', Sf], forma: ['die Form; die Art', Sf],
    memoria: ['das Gedächtnis; die Erinnerung', Sf],
    // ---------- Zeit, Wetter ----------
    madrugada: ['der frühe Morgen (nach Mitternacht) – „de la madrugada" = nachts, frühmorgens', Sf], mediodía: ['der Mittag – „a mediodía" = mittags', Sm],
    rato: ['die Weile – „un rato" = ein Weilchen', Sm], nublado: ['bewölkt', A], martes: ['der Dienstag', Sm], miércoles: ['der Mittwoch', Sm],
    febrero: ['der Februar', Sm], abril: ['der April', Sm], mayo: ['der Mai', Sm], junio: ['der Juni', Sm], agosto: ['der August', Sm], septiembre: ['der September', Sm],
    octubre: ['der Oktober', Sm], noviembre: ['der November', Sm], diciembre: ['der Dezember', Sm],
    // ---------- Eigenschaften und Sonstiges ----------
    estupendo: ['prima, toll', A], generoso: ['großzügig', A], moderno: ['modern', A], normal: ['normal', A], único: ['einzig – „hijo único" = Einzelkind', A],
    gallego: ['galicisch; der Galicier', A], estimado: ['geschätzt; im Brief: „Estimado/a …" = Liebe(r) …, Sehr geehrte(r) …', A], completo: ['vollständig, komplett; vielseitig', A],
    conocido: ['bekannt; der/die Bekannte', A], movido: ['lebhaft, unruhig', A], tuyo: ['deiner, deine, deins', 'Pronomen'], mal: ['schlecht', D],
    normalmente: ['normalerweise', D], exactamente: ['genau', D], perfectamente: ['perfekt, vollkommen', D], cordialmente: ['herzlich (Briefschluss)', D],
    libertad: ['die Freiheit', Sf], realidad: ['die Wirklichkeit – „en realidad" = eigentlich', Sf], manera: ['die Art, Weise', Sf], modo: ['die Art, Weise – „de todos modos" = trotzdem', Sm],
    envidia: ['der Neid – „¡qué envidia!" = wie beneidenswert!', Sf], gracia: ['der Witz; die Anmut – „no me hace gracia" = das finde ich nicht lustig', Sf], cuidado: ['die Vorsicht – „tener cuidado" = aufpassen', Sm],
    felicidades: ['herzlichen Glückwunsch!', I], chao: ['tschau', I], eh: ['he, ne? (Nachfrage)', I], oh: ['oh', I], olé: ['olé! bravo!', I],
    // ---------- Verben ----------
    adorar: ['vergöttern, sehr lieben', V], ahorrar: ['sparen', V], aprovechar: ['nutzen, genießen – „¡que aproveche!" = guten Appetit!', V], caminar: ['gehen, laufen, wandern', V],
    cansar: ['müde machen, anstrengen', V], contaminar: ['verschmutzen – „no contamina" = macht keine Abgase', V], cruzar: ['überqueren', V],
    dedicarse: ['sich widmen – „¿a qué te dedicas?" = was machst du beruflich?', V], descansar: ['sich ausruhen', V], enfriarse: ['auskühlen, kalt werden', V],
    estirar: ['dehnen, strecken', V], grabar: ['aufnehmen (Musik, Video)', V], intentar: ['versuchen', V], pronunciar: ['aussprechen', V], repartir: ['verteilen, austragen', V],
    tutearse: ['sich duzen', V], visitar: ['besuchen, besichtigen', V], regalar: ['schenken', V], mandar: ['schicken; befehlen', V]
  };
  const forms = {
    // Formen neuer Wörter
    adora: ['adorar', 'er/sie vergöttert – „Leo le adora" = Leo vergöttert Sie'], ahorrando: ['ahorrar', 'Gerundium – „estoy ahorrando" = ich spare gerade'],
    aproveche: ['aprovechar', 'Subjuntivo – „¡que aproveche!" = guten Appetit! (Sie)'], aproveches: ['aprovechar', 'Subjuntivo – „¡que aproveches!" = guten Appetit! (du)'],
    camina: ['caminar', 'er/sie läuft, geht'], cansan: ['cansar', 'sie strengen an – „me cansan" = sie strengen mich an'], contamina: ['contaminar', 'verschmutzt'],
    cruza: ['cruzar', 'überquer! – Imperativ; er/sie überquert'], cruzo: ['cruzar', 'ich überquere'], dedica: ['dedicarse', '„¿a qué se dedica?" = was machen Sie beruflich?'],
    dedicas: ['dedicarse', '„¿a qué te dedicas?" = was machst du beruflich?'], descansa: ['descansar', 'er/sie ruht sich aus'], descanso: ['descansar', 'ich ruhe mich aus; auch: die Pause, Erholung'],
    enfrío: ['enfriarse', '„me enfrío" = ich kühle aus'], intentamos: ['intentar', 'wir versuchen'], reparte: ['repartir', 'er/sie trägt aus, verteilt'],
    repartiendo: ['repartir', 'Gerundium – „lleva veinticinco años repartiendo" = trägt seit fünfundzwanzig Jahren aus'], regaló: ['regalar', 'er/sie schenkte – Indefinido'],
    tuteamos: ['tutearse', '„¿nos tuteamos?" = wollen wir uns duzen?'], tutéame: ['tutearse', 'duz mich! – Imperativ + me'], tutéate: ['tutearse', 'duz dich (mit …)! – Imperativ'],
    visitamos: ['visitar', 'wir besuchen, besichtigen'], visitarla: ['visitar', 'sie besuchen, besichtigen'], mándame: ['mandar', 'schick mir! – Imperativ + me'],
    madrugadora: ['madrugador', 'weibliche Form – die Frühaufsteherin'], profesora: ['profesor', 'weibliche Form – die Lehrerin'], alemana: ['alemán', 'weibliche Form – Deutsche; deutsch'],
    algún: ['alguno', 'Kurzform vor männlichem Substantiv – „algún día" = eines Tages'], cortito: ['corto', 'ganz kurz – Verkleinerungsform'], fresquita: ['fresco', 'schön kühl, schön frisch – Verkleinerungsform, weiblich'],
    muchísimo: ['mucho', 'sehr viel – Superlativ'], girasoles: ['girasol', 'Plural – die Sonnenblumen'],
    // unregelmäßige und zusammengesetzte Formen bekannter Verben
    digo: ['decir', 'ich sage'], dime: ['decir', 'sag mir! – Imperativ + me'], dígame: ['decir', 'sagen Sie (mir)! – Imperativ (Usted) + me'],
    dámelo: ['dar', 'gib es mir! – Imperativ + me + lo'], démelo: ['dar', 'geben Sie es mir! – Imperativ (Usted) + me + lo'], dado: ['dar', 'Partizip: gegeben – „me lo ha dado" = hat es mir gegeben'],
    hago: ['hacer', 'ich mache'], hacerlo: ['hacer', 'es machen, es tun'], hazle: ['hacer', 'mach ihm/ihr! – „hazle un favor" = tu ihm/ihr einen Gefallen'], hiciste: ['hacer', 'du machtest – Indefinido'],
    veo: ['ver', 'ich sehe'], ves: ['ver', 'du siehst'], veas: ['ver', 'Subjuntivo – „cuando me veas" = wenn du mich siehst'], verle: ['ver', 'Sie sehen (höflich) – „¡qué alegría verle!"'], verte: ['ver', 'dich sehen'],
    vine: ['venir', 'ich kam – Indefinido'], vente: ['venir', 'komm mit! – Imperativ + te'], venido: ['venir', 'Partizip – „no ha venido" = ist nicht gekommen'],
    somos: ['ser', 'wir sind'], siendo: ['ser', 'Gerundium – „sigue siendo" = ist immer noch'], tendría: ['tener', '„tendría que" = ich sollte, ich müsste – Konditional'],
    podrías: ['poder', 'du könntest – Konditional'], podido: ['poder', 'Partizip – „no he podido" = ich konnte nicht'], pierdas: ['perder', 'Subjuntivo – „¡no te lo pierdas!" = verpass es nicht!'],
    prefiero: ['preferir', 'ich bevorzuge, ich möchte lieber'], quieras: ['querer', 'Subjuntivo – „cuando quieras" = wann immer du willst'], piense: ['pensar', 'Subjuntivo von „pensar"'],
    pregúntame: ['preguntar', 'frag mich! – Imperativ + me'], pregúnteme: ['preguntar', 'fragen Sie mich! – Imperativ (Usted) + me'], ayúdale: ['ayudar', 'hilf ihm/ihr! – Imperativ + le'],
    llámame: ['llamar', 'nenn mich! ruf mich an! – Imperativ + me'], oído: ['oír', 'Partizip: gehört – „he oído que" = ich habe gehört, dass'], escrito: ['escribir', 'Partizip: geschrieben'],
    comimos: ['comer', 'wir aßen – Indefinido'], quedarme: ['quedarse', '(ich) bleiben – „quedarme a vivir" = wohnen bleiben'], quedarte: ['quedarse', '(du) bleiben'],
    aprendes: ['aprender', 'du lernst'], buscando: ['buscar', 'Gerundium – suchend'], buscas: ['buscar', 'du suchst'], cantas: ['cantar', 'du singst'], canto: ['cantar', 'ich singe'],
    conocemos: ['conocer', 'wir kennen'], contado: ['contar', 'Partizip: erzählt – „me lo ha contado" = hat es mir erzählt'], corremos: ['correr', 'wir laufen'], corres: ['correr', 'du läufst'], corro: ['correr', 'ich laufe'],
    deje: ['dejar', '„no deje de …" = versäumen Sie nicht, zu …'], disfrute: ['disfrutar', 'Subjuntivo – „¡que disfrute!" = viel Spaß! (Sie)'], disfrutes: ['disfrutar', 'Subjuntivo – „¡que disfrutes!" = viel Spaß! (du)'],
    echaría: ['echar', '„echar de menos" = vermissen – Konditional: würde vermissen'], echo: ['echar', '„te echo de menos" = ich vermisse dich'], empezamos: ['empezar', 'wir fangen an'],
    entra: ['entrar', 'geh hinein! – Imperativ; er/sie geht hinein'], entro: ['entrar', 'ich gehe hinein'], escuche: ['escuchar', 'Subjuntivo von „escuchar"'], estudié: ['estudiar', 'ich studierte – Indefinido'],
    gira: ['girar', 'bieg ab! – Imperativ; er/sie biegt ab'], giro: ['girar', 'ich biege ab'], gustó: ['gustar', 'gefiel – „¿te gustó?" = hat es dir gefallen?'], hablas: ['hablar', 'du sprichst'],
    importa: ['importar', '„no importa" = das macht nichts; „si no le importa" = wenn es Ihnen nichts ausmacht'], levantas: ['levantar', '„te levantas" = du stehst auf'], leí: ['leer', 'ich las – Indefinido'],
    nado: ['nadar', 'ich schwimme'], practica: ['practicar', 'er/sie übt; übe!'], practicas: ['practicar', 'du übst'], practico: ['practicar', 'ich übe'],
    preparando: ['preparar', 'Gerundium – „me estoy preparando" = ich bereite mich vor'], preparo: ['preparar', 'ich bereite vor – „preparo a los niños" = ich mache die Kinder fertig'],
    quedado: ['quedarse', 'Partizip – „te has quedado atrás" = du bist zurückgeblieben'], quedas: ['quedarse', '„te quedas" = du bleibst'], quedaste: ['quedarse', 'du bliebst – Indefinido'],
    quedes: ['quedarse', 'Subjuntivo – „¡no te quedes atrás!" = bleib nicht zurück!'], quedé: ['quedar', '„quedé con amigos" = ich habe mich mit Freunden getroffen'],
    recibe: ['recibir', 'Sie bekommen; er/sie bekommt'], recibes: ['recibir', 'du bekommst'], sabes: ['saber', 'du weißt'], salimos: ['salir', 'wir gingen los; wir gehen los'],
    sentía: ['sentir', '„me sentía" = ich fühlte mich – Imperfecto'], subimos: ['subir', 'wir stiegen hinauf; wir steigen hinauf'], subió: ['subir', 'er/sie stieg hinauf – Indefinido'],
    tocamos: ['tocar', 'wir spielen (Musik)'], tocas: ['tocar', 'du spielst (ein Instrument)'], toco: ['tocar', 'ich spiele (ein Instrument)'], trabajas: ['trabajar', 'du arbeitest'],
    traes: ['traer', 'du bringst – „¿me traes …?" = bringst du mir …?'], vendido: ['vender', 'Partizip: verkauft'], vendo: ['vender', 'ich verkaufe'], viven: ['vivir', 'sie wohnen, leben']
  };
  for (const k in lex) if (!LEX[k]) LEX[k] = lex[k];
  for (const k in forms) if (!FORMS[k] && !LEX[k]) FORMS[k] = forms[k];
  PHRASES.push(
    ['nos tuteamos', 'wollen wir uns duzen?'], ['por las molestias', 'für die Mühe'], ['en efectivo', 'bar (bezahlen)'], ['la vuelta', 'das Wechselgeld'], ['de parte de', 'von, im Auftrag von'],
    ['sigue recto', 'geh geradeaus'], ['a la derecha', 'rechts'], ['a la izquierda', 'links'], ['echar de menos', 'vermissen'], ['te echo de menos', 'ich vermisse dich'],
    ['no te lo pierdas', 'verpass es nicht'], ['que aproveche', 'guten Appetit'], ['que aproveches', 'guten Appetit'], ['qué envidia', 'wie beneidenswert'], ['carrera popular', 'der Volkslauf'],
    ['hijo único', 'das Einzelkind'], ['hija única', 'das Einzelkind'], ['guitarra eléctrica', 'die E-Gitarre'], ['de todos modos', 'trotzdem'], ['en realidad', 'eigentlich'],
    ['me lo ha contado', 'das hat mir … erzählt'], ['he oído que', 'ich habe gehört, dass'], ['a qué te dedicas', 'was machst du beruflich?'], ['a qué se dedica', 'was machen Sie beruflich?'],
    ['un rato', 'ein Weilchen'], ['qué tiempo va a hacer', 'wie wird das Wetter?'], ['hace viento', 'es ist windig'], ['hace frío', 'es ist kalt'], ['hace calor', 'es ist heiß'],
    ['hace fresco', 'es ist kühl'], ['hace sol', 'die Sonne scheint'], ['está nublado', 'es ist bewölkt'], ['buen tiempo', 'schönes Wetter'], ['va a llover', 'es wird regnen'],
    ['no para de llover', 'es hört nicht auf zu regnen'], ['eres un sol', 'du bist ein Schatz'], ['me he perdido', 'ich habe mich verlaufen'], ['estoy perdida', 'ich habe mich verlaufen'],
    ['cómo se va', 'wie kommt man'], ['ahora mismo', 'sofort, gerade jetzt'], ['allí mismo', 'gleich dort'], ['por fin', 'endlich'], ['ya lo sé', 'ich weiß es schon'],
    ['por cierto', 'übrigens'], ['me entero', 'ich erfahre es'], ['sin prisa', 'ohne Eile'], ['desde las seis', 'ab sechs Uhr'], ['santiago de compostela', 'Santiago de Compostela'],
    ['la voz del barrio', '„Die Stimme des Viertels" (Zeitung)'], ['noticia del día', 'die Nachricht des Tages'], ['por buen camino', 'auf einem guten Weg'], ['nunca es tarde', 'es ist nie zu spät'],
    ['dos veces al día', 'zweimal am Tag'], ['de la madrugada', 'nachts, frühmorgens'], ['del mediodía', 'mittags'], ['a mediodía', 'mittags'], ['no me hace gracia', 'das finde ich nicht lustig'],
    ['tener cuidado', 'aufpassen'], ['hay que', 'man muss'], ['con prisa', 'in Eile'], ['de todas partes', 'von überall'], ['para gustos, los colores', 'Geschmäcker sind verschieden'],
    ['me alegro mucho', 'das freut mich sehr'], ['qué alegría', 'wie schön'], ['un abrazo', 'eine Umarmung (Briefschluss)'], ['un beso', 'ein Kuss (Briefschluss)'],
    ['por todas partes', 'überall'], ['está ocupado', 'ist besetzt'], ['mucho gusto', 'sehr erfreut'], ['bajar de', 'unter … bleiben'], ['sigue siendo', 'ist immer noch']
  );
})();
