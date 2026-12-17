'use strict';
// =====================================================================
// Wörterbuch-Ergänzung für Block 9: Bar, Tapas, Anstoßen, Tanz, Móvil,
// México. Bestehende Einträge bleiben unverändert.
// =====================================================================
(() => {
  const N = 'Name', NS = 'Name (Ort)', Sm = 'Substantiv m', Sf = 'Substantiv f', A = 'Adjektiv', V = 'Verb', D = 'Adverb', I = 'Ausruf', Ab = 'Abkürzung (Chat)';
  const lex = {
    // ---------- Namen und Orte ----------
    valeria: ['Valeria (Vorname)', N], lola: ['Lola (Vorname; Kurzform von „Dolores")', N], farolillo: ['die kleine Laterne, der Lampion – „El Farolillo" = Name der Bar', Sm],
    guadalajara: ['Guadalajara (Großstadt in Mexiko; auch eine Stadt in Spanien)', NS], colombia: ['Kolumbien', 'Name (Land)'], república: ['die Republik – „República Dominicana" = Dominikanische Republik', Sf],
    dominicana: ['dominikanisch – „República Dominicana" = Dominikanische Republik', A], puertorriqueño: ['puerto-ricanisch', A], francisco: ['Franziskus – „San Francisco" = alkoholfreier Fruchtcocktail', N],
    jesús: ['Jesus – „¡Jesús!" = Gesundheit! (nach dem Niesen)', N],
    // ---------- Bar und Getränke ----------
    caña: ['das kleine gezapfte Bier (ca. 0,2 l); auch: das Schilfrohr', Sf], tercio: ['das Drittel; die Bierflasche (ein Drittel Liter)', Sm], mosto: ['der Traubensaft (alkoholfrei)', Sm],
    vermut: ['der Wermut (Aperitif) – „la hora del vermut" = Aperitifzeit am Sonntagmittag', Sm], mojito: ['der Mojito (Cocktail mit Rum, Minze, Limette)', Sm],
    gin: ['der Gin – „gin-tonic" = Gin Tonic', Sm], tonic: ['das Tonic – „gin-tonic" = Gin Tonic', Sm], margarita: ['die Margarita (Cocktail mit Tequila); auch: das Gänseblümchen', Sf],
    tequila: ['der Tequila (mexikanischer Agavenschnaps)', Sm], horchata: ['die Horchata (süßes Getränk aus Erdmandeln in Spanien, aus Reis in Mexiko)', Sf],
    jamaica: ['Jamaika – „agua de jamaica" = Hibiskusgetränk (Mexiko)', 'Name (Land)'], cóctel: ['der Cocktail', Sm], copa: ['das (Stiel-)Glas; der Drink – „ir de copas" = etwas trinken gehen', Sf],
    trago: ['der Schluck; der Drink', Sm], alcohol: ['der Alkohol', Sm], gas: ['das Gas – „agua con gas" = Sprudelwasser', Sm], grifo: ['der Wasserhahn; der Zapfhahn', Sm],
    barril: ['das Fass', Sm], gramola: ['die Musikbox, Jukebox', Sf], altavoz: ['der Lautsprecher', Sm], servilleta: ['die Serviette', Sf], cuenta: ['die Rechnung; auch: er/sie zählt, erzählt', Sf],
    propina: ['das Trinkgeld', Sf], ronda: ['die Runde – „esta ronda la pago yo" = diese Runde zahle ich', Sf], escote: ['der Ausschnitt – „pagar a escote" = zu gleichen Teilen zahlen (Gruppe)', Sm],
    chinchín: ['prost! (beim Anstoßen)', I], salud: ['die Gesundheit – „¡salud!" = prost! / Gesundheit!', Sf], brindis: ['der Trinkspruch, Toast', Sm],
    despedida: ['der Abschied; die Abschiedsfeier', Sf], ambiente: ['die Stimmung, Atmosphäre', Sm], programa: ['das Programm', Sm], compañía: ['die Gesellschaft, Begleitung; die Firma', Sf],
    // ---------- Tapas ----------
    tapa: ['die Tapa (kleiner Happen zum Getränk); auch: der Deckel', Sf], ración: ['die Portion (größerer Teller zum Teilen)', Sf], pincho: ['der Spieß; der Happen auf Brot (Nordspanien)', Sm],
    montadito: ['das belegte Mini-Brötchen', Sm], aceituna: ['die Olive', Sf], croqueta: ['die Krokette', Sf], boquerón: ['die Sardelle – „boquerones en vinagre" = eingelegte Sardellen', Sm],
    vinagre: ['der Essig', Sm], ensaladilla: ['der Salat – „ensaladilla rusa" = russischer Salat (Kartoffeln, Thunfisch, Mayonnaise)', Sf], ruso: ['russisch', A],
    calamar: ['der Tintenfisch – „calamares" = frittierte Tintenfischringe', Sm], pimiento: ['die Paprika – „pimientos de Padrón" = kleine gebratene grüne Paprika', Sm],
    padrón: ['Padrón (Ort in Galicien) – „pimientos de Padrón"', NS], bravo: ['mutig; wild – „patatas bravas" = Kartoffeln mit scharfer Soße', A],
    guacamole: ['die Guacamole (Avocadocreme)', Sm], taco: ['der Taco (gefüllte Maistortilla, Mexiko)', Sm], taquito: ['der kleine Taco', Sm], botana: ['der Snack, die Knabberei (Mexiko; Spanien: „tapa")', Sf],
    cacahuete: ['die Erdnuss (Spanien)', Sm], cacahuate: ['die Erdnuss (Mexiko)', Sm], cantina: ['die Kantine; die Kneipe (Mexiko)', Sf], picar: ['knabbern, eine Kleinigkeit essen; stechen; scharf sein', V],
    // ---------- México / España ----------
    celular: ['das Handy (Lateinamerika; Spanien: „el móvil")', Sm], computadora: ['der Computer (Lateinamerika; Spanien: „el ordenador")', Sf], lentes: ['die Brille (Mexiko; Spanien: „las gafas")', Sm],
    popote: ['der Strohhalm (Mexiko; Spanien: „la pajita")', Sm], pajita: ['der Strohhalm (Spanien)', Sf], jugo: ['der Saft (Lateinamerika; Spanien: „el zumo")', Sm],
    papa: ['die Kartoffel (Lateinamerika, Kanaren); „el papa" = der Papst', Sf], camión: ['der Lastwagen; der Bus (Mexiko)', Sm], departamento: ['die Abteilung; die Wohnung (Mexiko; Spanien: „el piso")', Sm],
    manejar: ['fahren (Auto, Lateinamerika; Spanien: „conducir"); handhaben', V], conducir: ['fahren (Auto)', V], antro: ['die Spelunke; der Club, die Disko (Mexiko, umgangssprachlich)', Sm],
    vaquita: ['die kleine Kuh – „hacer una vaquita" = zusammenlegen (Geld, Mexiko)', Sf], onda: ['die Welle – „¿qué onda?" = was geht? (Mexiko)', Sf],
    ahorita: ['gleich, sofort, jetzt (Mexiko – kann auch „irgendwann später" heißen!)', D], órale: ['los!, okay!, wow! (Mexiko)', I], ándale: ['los!, komm schon!; genau! (Mexiko)', I],
    // ---------- Tanz und Musik ----------
    pareja: ['das Paar; der Partner, die Partnerin – „en pareja" = zu zweit', Sf], raíz: ['die Wurzel', Sf], pegadizo: ['eingängig – „una canción pegadiza" = ein Ohrwurm', A],
    adelante: ['vorwärts, nach vorn; herein!', D], abajo: ['unten, nach unten', D], arriba: ['oben, nach oben', D],
    // ---------- Leute und Leben ----------
    clienta: ['die Kundin', Sf], bisabuela: ['die Urgroßmutter', Sf], boda: ['die Hochzeit', Sf], turno: ['die Schicht; die Reihe – „turnos de noche" = Nachtschichten', Sm],
    broma: ['der Scherz, Witz – „es broma" = war nur Spaß', Sf], duda: ['der Zweifel – „sin duda" = zweifellos', Sf], risa: ['das Lachen – „¡qué risa!" = wie lustig!', Sf],
    ojo: ['das Auge – „mirar a los ojos" = in die Augen schauen', Sm], mejilla: ['die Wange', Sf], maravilla: ['das Wunder – „¡qué maravilla!" = wie wunderbar!', Sf], montón: ['der Haufen – „un montón" = jede Menge', Sm],
    morro: ['die Schnauze – „¡qué morro!" = was für eine Frechheit! (umgangssprachlich)', Sm], tío: ['der Onkel; Kumpel, Typ (umgangssprachlich, Spanien)', Sm],
    formal: ['förmlich; zuverlässig', A], ligero: ['leicht', A], largo: ['lang', A], agotador: ['anstrengend, erschöpfend', A], obligatorio: ['verpflichtend, Pflicht-', A],
    prueba: ['der Test, die Probe; auch: probier! (von „probar")', Sf], nosotros: ['wir; uns', 'Pronomen'], vosotros: ['ihr; euch (Spanien; Lateinamerika: „ustedes")', 'Pronomen'],
    ok: ['okay', I], jaja: ['haha (Lachen im Chat)', I], jajaja: ['hahaha (Lachen im Chat)', I], muac: ['Schmatz! (Kussgeräusch)', I], holaaa: ['hallooo (Chat)', I], siii: ['jaaa (Chat)', I],
    // ---------- Chat-Abkürzungen ----------
    q: ['= que (dass, was)', Ab], xq: ['= porque / ¿por qué? (weil / warum?)', Ab], tb: ['= también (auch)', Ab], bss: ['= besos (Küsschen)', Ab], dnd: ['= dónde (wo)', Ab],
    toy: ['= estoy (ich bin)', Ab], porfa: ['= por favor (bitte)', Ab], finde: ['= fin de semana (Wochenende)', Ab], mñn: ['= mañana (morgen)', Ab], ntp: ['= no te preocupes (keine Sorge)', Ab], tq: ['= te quiero (hab dich lieb)', Ab],
    // ---------- Verben ----------
    brindar: ['anstoßen; anbieten', V], andar: ['gehen, laufen – „¿dónde andas?" = wo steckst du?', V], madrugar: ['früh aufstehen', V], juntar: ['zusammenlegen, sammeln', V],
    componer: ['komponieren; zusammensetzen', V], desconectar: ['abschalten (auch: sich entspannen)', V], entrenar: ['trainieren', V], jubilarse: ['in Rente gehen', V],
    estornudar: ['niesen', V], despedirse: ['sich verabschieden', V], disfrutar: ['genießen', V], surgir: ['entstehen', V], marcar: ['markieren; vorgeben (Rhythmus)', V],
    pillar: ['erwischen (umgangssprachlich)', V], apuntar: ['aufschreiben, notieren; zielen – „apuntarse" = mitmachen', V], cobrar: ['kassieren, verlangen (Geld)', V], partir: ['teilen; abfahren – „a partir de" = ab', V],
    marcha: ['der Marsch; das Nachtleben – „salir de marcha" = ausgehen, feiern', Sf],
    abrazar: ['umarmen', V], avisar: ['Bescheid sagen, benachrichtigen', V], aprobar: ['bestehen (Prüfung); genehmigen', V], lástima: ['das Mitleid – „¡qué lástima!" = wie schade!', Sf],
    mexicano: ['mexikanisch; der Mexikaner', A], picado: ['gehackt; „papel picado" = mexikanische Girlande aus Seidenpapier', A], pedido: ['die Bestellung; Partizip von „pedir" – „te he pedido" = ich habe dich gebeten / bei dir bestellt', Sm],
    acercar: ['näher bringen – „acerca la copa" = halt das Glas näher', V]
  };
  const forms = {
    // Plurale und weibliche Formen
    cañas: ['caña', 'Plural'], tercios: ['tercio', 'Plural'], mostos: ['mosto', 'Plural'], vermuts: ['vermut', 'Plural'], mojitos: ['mojito', 'Plural'], tonics: ['tonic', 'Plural – „gin-tonics"'],
    margaritas: ['margarita', 'Plural'], horchatas: ['horchata', 'Plural'], cócteles: ['cóctel', 'Plural'], copas: ['copa', 'Plural – „ir de copas" = etwas trinken gehen'], rondas: ['ronda', 'Plural'],
    tapas: ['tapa', 'Plural'], raciones: ['ración', 'Plural'], aceitunas: ['aceituna', 'Plural'], croquetas: ['croqueta', 'Plural'], boquerones: ['boquerón', 'Plural'], calamares: ['calamar', 'Plural'],
    pimientos: ['pimiento', 'Plural'], bravas: ['bravo', 'weiblich Plural – „patatas bravas"'], rusa: ['ruso', 'weibliche Form – „ensaladilla rusa"'], tacos: ['taco', 'Plural'], cantinas: ['cantina', 'Plural'],
    farolillos: ['farolillo', 'Plural'], franciscos: ['francisco', 'Plural – „dos San Franciscos" = zwei San Francisco (Cocktail)'], puertorriqueñas: ['puertorriqueño', 'weiblich Plural'],
    raíces: ['raíz', 'Plural'], bodas: ['boda', 'Plural'], turnos: ['turno', 'Plural'], ojos: ['ojo', 'Plural'], pegadiza: ['pegadizo', 'weibliche Form – „canción pegadiza" = Ohrwurm'],
    ligera: ['ligero', 'weibliche Form'], larga: ['largo', 'weibliche Form'], agotadora: ['agotador', 'weibliche Form'], obligatoria: ['obligatorio', 'weibliche Form'], tía: ['tío', 'weibliche Form – Tante; Kumpelin'],
    interesada: ['interesar', 'Partizip, weiblich – interessiert'], hechas: ['hacer', 'Partizip, weiblich Plural – „recién hechas" = frisch gemacht'], buenísimas: ['bueno', 'weiblich Plural, Superlativ – super gut'],
    // Verbformen
    brinda: ['brindar', 'er/sie stößt an'], brindamos: ['brindar', 'wir stoßen an – „¿brindamos?" = stoßen wir an?'], brindemos: ['brindar', 'lasst uns anstoßen! – Subjuntivo'],
    andas: ['andar', 'du gehst – „¿dónde andas?" = wo steckst du?'], madrugo: ['madrugar', 'ich stehe früh auf'], juntamos: ['juntar', 'wir legen zusammen'],
    componiendo: ['componer', 'Gerundium – „estoy componiendo" = ich komponiere gerade'], compuesto: ['componer', 'Partizip – „he compuesto" = ich habe komponiert'],
    desconecto: ['desconectar', 'ich schalte ab'], entreno: ['entrenar', 'ich trainiere; auch: das Training'], jubilo: ['jubilarse', '„me jubilo" = ich gehe in Rente'],
    estornudado: ['estornudar', 'Partizip – „has estornudado" = du hast geniest'], despedido: ['despedirse', 'Partizip – „te has despedido" = du hast dich verabschiedet'],
    despedirte: ['despedirse', 'dich verabschieden – Infinitiv + te'], disfrutarlos: ['disfrutar', 'sie genießen – Infinitiv + los'], disfruta: ['disfrutar', 'genieß! – Imperativ; er/sie genießt'],
    surgió: ['surgir', 'entstand – Indefinido'], marcan: ['marcar', 'sie geben vor (Rhythmus)'], pillado: ['pillar', 'Partizip – „me has pillado" = du hast mich erwischt'],
    apuntarme: ['apuntar', 'mich anmelden, mitmachen – „apuntarse"'], apúntalo: ['apuntar', 'schreib es auf! – Imperativ + lo'], apúntamelo: ['apuntar', 'schreib es mir auf! – Imperativ + me + lo'], apunto: ['apuntar', 'ich schreibe auf'],
    cobras: ['cobrar', 'du kassierst – „¿me cobras?" = kann ich zahlen?'], cobro: ['cobrar', 'ich kassiere'], acerca: ['acercar', 'halt näher! – Imperativ; „acerca de" = über (ein Thema)'],
    avisas: ['avisar', 'du sagst Bescheid – „¿me avisas?" = sagst du mir Bescheid?'], aprobado: ['aprobar', 'Partizip – „he aprobado" = ich habe bestanden'], ríe: ['reír', '„se ríe" = er/sie lacht'],
    mexicana: ['mexicano', 'weibliche Form – mexikanisch; die Mexikanerin'],
    pague: ['pagar', 'Subjuntivo – „deja que pague yo" = lass mich zahlen'], pagamos: ['pagar', 'wir zahlen'], pagan: ['pagar', 'sie zahlen'], pagas: ['pagar', 'du zahlst'],
    damos: ['dar', 'wir geben'], abrazamos: ['abrazar', 'wir umarmen (uns)'], hacéis: ['hacer', 'ihr macht'], queréis: ['querer', 'ihr wollt'], tenéis: ['tener', 'ihr habt – „aquí tenéis" = bitte schön (für euch)'],
    vais: ['ir', 'ihr geht'], será: ['ser', 'wird sein – „otro día será" = dann eben ein andermal'], pierdo: ['perder', 'ich verliere; „me pierdo" = ich verlaufe mich'],
    irte: ['ir', 'gehen – „irte" = (dass) du gehst; „irse" = weggehen'], verme: ['ver', 'mich sehen – „ven a verme" = komm mich besuchen'], cierren: ['cerrar', 'Subjuntivo – „antes de que cierren" = bevor sie schließen'],
    pregúntales: ['preguntar', 'frag sie! – Imperativ + les'], mírame: ['mirar', 'schau mich an! – Imperativ + me'], tómate: ['tomar', 'nimm dir! trink! – Imperativ + te'], pásalo: ['pasar', 'hab Spaß! – „pásalo bien" = viel Spaß'],
    cuéntame: ['contar', 'erzähl mir! – Imperativ + me'], enséñame: ['enseñar', 'bring mir bei! zeig mir! – Imperativ + me'], enseñó: ['enseñar', 'brachte bei – Indefinido'],
    bailamos: ['bailar', 'wir tanzen – „¿bailamos?" = tanzen wir?'], corrido: ['correr', 'Partizip – „he corrido" = ich bin gelaufen; auch: der Corrido (mexikanisches Lied)'],
    debe: ['deber', 'er/sie muss, soll'], decimos: ['decir', 'wir sagen'], descanses: ['descansar', 'Subjuntivo – „que descanses" = schlaf gut, ruh dich aus'],
    esperando: ['esperar', 'Gerundium – „te estoy esperando" = ich warte auf dich'], estaré: ['estar', 'ich werde sein – „allí estaré" = ich werde da sein'], ganado: ['ganar', 'Partizip – gewonnen, verdient'],
    guardo: ['guardar', 'ich bewahre auf, hebe auf'], levanto: ['levantarse', '„me levanto" = ich stehe auf'], llamado: ['llamar', 'Partizip – gerufen, angerufen; „se ha llamado" = hieß'],
    llego: ['llegar', 'ich komme an'], mande: ['mandar', '„¿mande?" = wie bitte? (Mexiko, höflich)'], miras: ['mirar', 'du schaust'], olvidó: ['olvidar', 'vergaß – Indefinido'],
    pasamos: ['pasar', 'wir verbringen – „¡qué bien lo pasamos!" = wie schön wir es hatten!'], quedamos: ['quedar', '„¿quedamos?" = treffen wir uns?; wir bleiben'],
    repetimos: ['repetir', 'wir wiederholen – „¿repetimos?" = machen wir das wieder?'], subo: ['subir', 'ich gehe hoch; ich erhöhe'], tenido: ['tener', 'Partizip – gehabt; „ha tenido un bebé" = hat ein Baby bekommen'],
    tomo: ['tomar', 'ich nehme, trinke'], trae: ['traer', 'er/sie bringt; bring! – Imperativ'], pican: ['picar', 'sie sind scharf; „¿pican?" = sind sie scharf?']
  };
  for (const k in lex) if (!LEX[k]) LEX[k] = lex[k];
  for (const k in forms) if (!FORMS[k] && !LEX[k]) FORMS[k] = forms[k];
  PHRASES.push(
    ['la cuenta', 'die Rechnung'], ['la última', 'der letzte Drink'], ['esta ronda la pago yo', 'diese Runde zahle ich'], ['me toca a mí', 'ich bin dran'], ['te toca a ti', 'du bist dran'],
    ['a medias', 'halbe-halbe'], ['a escote', 'zu gleichen Teilen (Gruppe)'], ['cada uno lo suyo', 'jeder zahlt seins'], ['lo de siempre', 'das Übliche'], ['de tapa', 'als Tapa'],
    ['una caña', 'ein kleines Bier'], ['tinto de verano', 'Rotwein mit Limonade'], ['vino tinto', 'Rotwein'], ['vino blanco', 'Weißwein'], ['cerveza sin', 'alkoholfreies Bier'],
    ['sin alcohol', 'ohne Alkohol'], ['agua con gas', 'Sprudelwasser'], ['agua del grifo', 'Leitungswasser'], ['san francisco', 'San Francisco (alkoholfreier Cocktail)'], ['gin tonic', 'Gin Tonic'],
    ['agua de jamaica', 'Hibiskusgetränk (Mexiko)'], ['patatas bravas', 'Kartoffeln mit scharfer Soße'], ['pimientos de padrón', 'kleine gebratene Paprika'], ['ensaladilla rusa', 'russischer Salat'], ['boquerones en vinagre', 'eingelegte Sardellen'],
    ['por nosotros', 'auf uns!'], ['por ti', 'auf dich!'], ['por la amistad', 'auf die Freundschaft!'], ['feliz cumpleaños', 'alles Gute zum Geburtstag!'], ['mirar a los ojos', 'in die Augen schauen'],
    ['siete años de mala suerte', 'sieben Jahre Pech'], ['salir de marcha', 'ausgehen, feiern'], ['salir de fiesta', 'feiern gehen'], ['ir de copas', 'etwas trinken gehen'], ['ir de tapas', 'Tapas essen gehen'],
    ['irse a la francesa', 'sich französisch verabschieden'], ['a la francesa', 'auf Französisch (ohne Tschüss)'], ['dos besos', 'zwei Küsschen'], ['un abrazo', 'eine Umarmung'], ['dar la mano', 'die Hand geben'],
    ['qué onda', 'was geht? (Mexiko)'], ['qué padre', 'wie cool! (Mexiko)'], ['qué guay', 'wie cool! (Spanien)'], ['qué morro', 'was für eine Frechheit!'], ['me has pillado', 'du hast mich erwischt!'],
    ['es broma', 'nur Spaß'], ['sin duda', 'zweifellos'], ['dónde andas', 'wo steckst du?'], ['en media hora', 'in einer halben Stunde'], ['esta noche', 'heute Abend'],
    ['al final', 'am Ende, letztlich'], ['ya voy', 'ich komme gleich!'], ['otro día será', 'dann eben ein andermal'], ['me das tu número', 'gibst du mir deine Nummer?'], ['ir al antro', 'in die Disko gehen (Mexiko)'],
    ['hacer una vaquita', 'Geld zusammenlegen (Mexiko)'], ['la hora del vermut', 'Aperitifzeit am Sonntagmittag'], ['en directo', 'live'], ['música en directo', 'Livemusik'], ['clase de salsa', 'Salsakurs'],
    ['noche mexicana', 'mexikanischer Abend'], ['a partir de', 'ab'], ['en efectivo', 'bar'], ['con tarjeta', 'mit Karte'], ['pásalo bien', 'viel Spaß'],
    ['que descanses', 'schlaf gut'], ['allí estaré', 'ich werde da sein'], ['qué ilusión', 'wie schön! ich freue mich!'], ['de nada', 'gern geschehen'], ['ahí nos vemos', 'wir sehen uns dort'],
    ['allí nos vemos', 'wir sehen uns dort'], ['otra vez', 'noch einmal'], ['a bailar', 'los, tanzen!'], ['qué ambiente', 'was für eine Stimmung!'], ['en pareja', 'zu zweit, als Paar'],
    ['por la noche', 'nachts, abends'], ['turnos de noche', 'Nachtschichten'], ['recién hechas', 'frisch gemacht'], ['ya me voy', 'ich gehe jetzt'], ['la cuenta, por favor', 'die Rechnung, bitte']
  );
})();
