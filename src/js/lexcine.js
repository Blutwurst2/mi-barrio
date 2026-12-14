'use strict';
// =====================================================================
// Wörterbuch-Ergänzung für Block 6: Kino, Filme, Kasse, Bar.
// Bestehende Einträge bleiben unverändert.
// =====================================================================
(() => {
  const N = 'Name', S0 = 'Substantiv', A = 'Adjektiv', V = 'Verb', D = 'Adverb';
  const lex = {
    // ---------- Kino ----------
    avenida: ['die Allee, breite Straße – „Cine Avenida" heißt das Kino', S0], bar: ['die Bar, das Café', S0], butaca: ['der Kinosessel, Sitzplatz im Kino', S0],
    cartelera: ['das Kinoprogramm (Aushang mit Filmen und Zeiten)', S0], cinéfilo: ['der Filmfan, Kinoliebhaber', S0], comedia: ['die Komödie', S0], cordón: ['die Kordel, Absperrschnur', S0],
    drama: ['das Drama', S0], festival: ['das Festival', S0], fila: ['die Reihe', S0], función: ['die Vorstellung (Kino, Theater); die Funktion', S0], libre: ['frei', A],
    misterio: ['das Rätsel, Geheimnis – „película de misterio" = rätselhafter Film, Krimi', S0], palomitas: ['das Popcorn', S0], pantalla: ['die Leinwand; der Bildschirm', S0],
    póster: ['das Poster, Plakat', S0], sesión: ['die Vorstellung (im Kino); die Sitzung', S0], subtítulo: ['der Untertitel', S0], taquilla: ['die Kinokasse, der Kartenschalter', S0],
    taquillero: ['der Kartenverkäufer (an der Kinokasse)', S0], vestíbulo: ['das Foyer, die Eingangshalle', S0], videoteca: ['die Videothek', S0], asiento: ['der Sitzplatz', S0],
    vista: ['gesehen (ein Film) – Partizip von „ver", weiblich; auch: die Aussicht', 'Partizip'], simpático: ['sympathisch, nett', A], entusiasmado: ['begeistert', A],
    máquina: ['die Maschine', S0], especial: ['besonders, besondere(r)', A], plan: ['der Plan', S0], empresa: ['die Firma, das Unternehmen', S0], actor: ['der Schauspieler', S0],
    // ---------- Namen in den Filmen ----------
    bea: ['Bea (Kurzform von Beatriz)', N], daniel: ['Daniel', N], elena: ['Elena', N], fermín: ['Fermín', N], inés: ['Inés', N], irene: ['Irene', N], javi: ['Javi (Kurzform von Javier)', N],
    julián: ['Julián', N], leire: ['Leire (baskischer Vorname)', N], lola: ['Lola (Kurzform von Dolores)', N], lucas: ['Lucas', N], marcos: ['Marcos', N], mateo: ['Mateo', N],
    nacho: ['Nacho (Kurzform von Ignacio)', N], noa: ['Noa', N], nuria: ['Nuria', N], pipo: ['Pipo (Name des Hundes)', N], ramón: ['Ramón', N], rocío: ['Rocío', N],
    sole: ['Sole (Kurzform von Soledad)', N], álvaro: ['Álvaro', N], capitán: ['der Kapitän (hier: Name des Papageis)', S0],
    sevilla: ['Sevilla (Stadt in Andalusien)', N], londres: ['London', N], francia: ['Frankreich', N], aires: ['die Lüfte – „Buenos Aires" ist die Hauptstadt Argentiniens', S0],
    // ---------- Wörter aus den Filmen ----------
    acaso: ['vielleicht – „por si acaso" = sicherheitshalber', D], acordarse: ['sich erinnern (o → ue) – „¿te acuerdas?" = weißt du noch?', V], adónde: ['wohin', 'Fragewort'],
    anillo: ['der Ring', S0], anoche: ['gestern Abend, letzte Nacht', D], apetecer: ['Lust haben auf – „¿te apetece …?" = hast du Lust auf …?', V], arena: ['der Sand', S0],
    arrepentirse: ['bereuen (e → ie)', V], auténtico: ['echt', A], azul: ['blau', A], billete: ['die Fahrkarte; der Geldschein', S0], bolso: ['die Handtasche', S0],
    brillar: ['glänzen, leuchten', V], caber: ['(hinein)passen, Platz haben', V], cariño: ['der Schatz, Liebling; die Zuneigung', S0], castillo: ['die Burg – „castillo de arena" = Sandburg', S0],
    cebolla: ['die Zwiebel', S0], colgar: ['aufhängen (o → ue)', V], consejo: ['der Rat, Tipp', S0], cualquier: ['jede(r) beliebige – „en cualquier parte" = überall', A],
    cucharada: ['der Löffel (voll)', S0], decidir: ['entscheiden, beschließen', V], desconocido: ['der/die Fremde; unbekannt', S0], despedirse: ['sich verabschieden (e → i)', V],
    detective: ['der Detektiv', S0], disculpar: ['entschuldigen', V], distinto: ['anders, verschieden', A], elegir: ['wählen, aussuchen (e → i)', V], enfadado: ['verärgert, sauer', A],
    entrevista: ['das Interview – „entrevista de trabajo" = Vorstellungsgespräch', S0], escribirse: ['sich (gegenseitig) schreiben', V], escuela: ['die Schule', S0],
    estación: ['der Bahnhof; die Jahreszeit', S0], francés: ['französisch; der Franzose', A], fresa: ['die Erdbeere', S0], gafas: ['die Brille', S0], guapo: ['hübsch, gutaussehend', A],
    guay: ['cool, toll (Umgangssprache, Spanien)', A], habitación: ['das Zimmer', S0], importar: ['wichtig sein, etwas ausmachen', V], increíble: ['unglaublich', A],
    indiscreción: ['die Indiskretion – „si no es indiscreción" = wenn ich fragen darf', S0], infancia: ['die Kindheit', S0], jaula: ['der Käfig', S0], librería: ['die Buchhandlung', S0],
    loro: ['der Papagei', S0], malo: ['schlecht, böse', A], mercado: ['der Markt', S0], mío: ['mein, meiner – „la mía" = meine', 'Pronomen'], mueble: ['das Möbelstück', S0],
    nadar: ['schwimmen', V], ojalá: ['hoffentlich; wenn doch nur', 'Interjektion'], oscuro: ['dunkel – „a oscuras" = im Dunkeln', A], paraguas: ['der Regenschirm', S0], pelar: ['schälen', V],
    plato: ['der Teller; der Napf', S0], pluma: ['die Feder', S0], preocupado: ['besorgt', A], proponer: ['vorschlagen', V], quizás: ['vielleicht', D], raro: ['seltsam, komisch', A],
    razón: ['der Grund – „tener razón" = recht haben', S0], recomendar: ['empfehlen (e → ie)', V], reconocer: ['erkennen, wiedererkennen', V], reír: ['lachen', V],
    remitente: ['der Absender', S0], rendirse: ['aufgeben, sich ergeben (e → i)', V], resolver: ['lösen (o → ue)', V], robar: ['stehlen, klauen', V], rodear: ['umgeben', V], rojo: ['rot', A],
    sal: ['das Salz', S0], salado: ['salzig', A], salvar: ['retten', V], salón: ['das Wohnzimmer; der Saal', S0], seguro: ['sicher', A], sospechoso: ['der Verdächtige; verdächtig', S0],
    suyo: ['sein, ihr, Ihr (betont) – „el suyo" = seiner, ihrer', 'Pronomen'], tanto: ['so viel; so sehr', D], tierno: ['zärtlich, rührend; zart', A], tonto: ['dumm, albern', A],
    tortilla: ['die Tortilla (spanisches Kartoffelomelett)', S0], traer: ['bringen, mitbringen', V], tren: ['der Zug', S0], triste: ['traurig', A], universidad: ['die Universität', S0],
    vergüenza: ['die Scham – „me da vergüenza" = ich schäme mich', S0], viajar: ['reisen', V], viaje: ['die Reise – „¡buen viaje!" = gute Reise!', S0], vía: ['das Gleis; der Weg', S0],
    oficina: ['das Büro – „oficina de correos" = Postamt', S0], trato: ['die Abmachung; der Umgang – „¡trato hecho!" = abgemacht!', S0], casar: ['verheiraten – „casarse" = heiraten', V], existir: ['existieren, geben', V], llorar: ['weinen', V]
  };
  const forms = {
    abierto: ['abrir', 'offen; Partizip: geöffnet'], acuerdas: ['acordarse', 'du erinnerst dich – „¿te acuerdas?" = weißt du noch? (o → ue)'], apetece: ['apetecer', '„¿te apetece …?" = hast du Lust auf …?'],
    arrepiento: ['arrepentirse', 'ich bereue (e → ie) – „no me arrepiento de nada" = ich bereue nichts'], auténtica: ['auténtico', 'weibliche Form'], brillan: ['brillar', 'sie glänzen'],
    buenísima: ['bueno', 'superlecker, sehr gut – Superlativ auf -ísimo, weiblich'], buscándolas: ['buscar', 'Gerundium + las – „llevo una semana buscándolas" = ich suche sie seit einer Woche'],
    cabemos: ['caber', 'wir passen (darunter) – „¡cabemos los dos!" = wir passen beide drunter!'], cierre: ['cerrar', 'Subjuntivo – „ojalá no cierre" = hoffentlich schließt es nicht'],
    cinéfila: ['cinéfilo', 'weibliche Form'], creído: ['creer', 'Partizip: geglaubt – „no me lo habría creído" = ich hätte es nicht geglaubt'], daba: ['dar', 'Imperfekt – „me daba vergüenza" = ich schämte mich'],
    decide: ['decidir', 'er/sie entscheidet'], dicho: ['decir', 'Partizip: gesagt'], diciendo: ['decir', 'Gerundium – „¿me estás diciendo que …?" = willst du mir sagen, dass …?'],
    digas: ['decir', 'Subjuntivo – „¡no se lo digas a nadie!" = sag es niemandem!'], dijeron: ['decir', 'sie sagten'], disculpe: ['disculpar', 'entschuldigen Sie – Höflichkeitsform (usted), Imperativ'],
    distinta: ['distinto', 'weibliche Form'], elige: ['elegir', 'Imperativ (du): wähle! – auch: er/sie wählt (e → i)'], elija: ['elegir', 'Subjuntivo – „las que usted elija" = die Sie aussuchen'],
    empiece: ['empezar', 'Subjuntivo – „¡que empiece la función!" = die Vorstellung soll beginnen!'], encuentra: ['encontrar', 'er/sie findet (o → ue)'], encuentro: ['encontrar', 'ich finde (o → ue)'],
    enfadada: ['enfadado', 'weibliche Form'], entiende: ['entender', 'er/sie versteht (e → ie) – „se entiende" = man versteht'], entiendes: ['entender', 'du verstehst (e → ie)'],
    estemos: ['estar', 'Subjuntivo – „quizás todavía estemos a tiempo" = vielleicht ist es noch nicht zu spät'], estuviste: ['estar', 'du warst (Indefinido)'], francesa: ['francés', 'weibliche Form'],
    fuera: ['ser', 'Subjuntivo Imperfekt – „ojalá fuera tan sencillo" = wenn es nur so einfach wäre; auch: draußen'], fui: ['ir', 'ich ging; auch: ich war (ser)'], fuimos: ['ser', 'wir waren; auch: wir gingen (ir)'],
    fuiste: ['ir', 'du gingst; auch: du warst (ser)'], fuéramos: ['ir', 'Subjuntivo Imperfekt – „que nos fuéramos juntos" = dass wir zusammen weggehen'], guapa: ['guapo', 'weiblich – „¡hola, guapa!" = hallo, Hübsche!'],
    habría: ['haber', 'Konditional – „habría sido" = wäre gewesen'], hecho: ['hacer', 'Partizip: gemacht – „¡trato hecho!" = abgemacht!'], hiciéramos: ['hacer', 'Subjuntivo Imperfekt – „si hiciéramos algo" = wenn wir etwas machten'],
    hubieran: ['haber', 'Subjuntivo – „si me lo hubieran dicho" = hätte man es mir gesagt'], importaba: ['importar', 'Imperfekt – „ya no te importaba" = ich war dir nicht mehr wichtig'], leyó: ['leer', 'er/sie las'],
    mía: ['mío', 'weiblich – „mejor que la mía" = besser als meine'], mírala: ['mirar', 'Imperativ (du) + la: schau ihn dir an (la película)'], nadaban: ['nadar', 'sie schwammen (Imperfekt)'],
    oscuras: ['oscuro', '„a oscuras" = im Dunkeln'], pensándolo: ['pensar', 'Gerundium + lo – „pensándolo bien" = wenn ich es mir recht überlege'], perdamos: ['perder', 'Subjuntivo – „no perdamos ni uno más" = lass uns kein einziges mehr verlieren'],
    perdimos: ['perder', 'wir verloren'], pido: ['pedir', 'ich bestelle, bitte um (e → i)'], pierde: ['perder', 'er/sie verliert, verpasst (e → ie)'], plumas: ['pluma', 'Plural'],
    preocupada: ['preocupado', 'weibliche Form'], prometimos: ['prometer', 'wir versprachen'], propone: ['proponer', 'er/sie schlägt vor'], proponía: ['proponer', 'er/sie schlug vor (Imperfekt)'],
    quise: ['querer', 'ich wollte (Indefinido)'], rara: ['raro', 'weibliche Form'], recomiendas: ['recomendar', 'du empfiehlst (e → ie)'], reconocería: ['reconocer', 'ich würde erkennen (Konditional)'],
    resuelto: ['resolver', 'Partizip: gelöst – „misterio resuelto" = Rätsel gelöst'], robado: ['robar', 'Partizip: gestohlen'], rodeada: ['rodear', 'Partizip, weiblich: umgeben'], roja: ['rojo', 'weibliche Form'],
    ríen: ['reír', 'sie lachen'], salada: ['salado', 'weibliche Form'], salvarlo: ['salvar', 'es retten – salvar + lo'], salvaste: ['salvar', 'du hast gerettet (Indefinido)'], segura: ['seguro', 'weiblich – „estoy segura" = ich bin sicher'],
    seríamos: ['ser', 'wir wären (Konditional) – „que siempre seríamos amigas" = dass wir immer Freundinnen bleiben'], sesiones: ['sesión', 'Plural'], sido: ['ser', 'Partizip: gewesen'],
    siéntese: ['sentarse', 'setzen Sie sich – Höflichkeitsform (usted), Imperativ'], subtítulos: ['subtítulo', 'Plural'], tantas: ['tanto', 'weiblich Plural: so viele'], tendré: ['tener', 'ich werde haben – „tendré que" = ich werde müssen'],
    tierna: ['tierno', 'weibliche Form'], tontas: ['tonto', 'weiblich Plural'], traigo: ['traer', 'ich bringe'], traído: ['traer', 'Partizip: mitgebracht'], tócala: ['tocar', 'Imperativ (du) + la: tippe es an (la palabra)'],
    vas: ['ir', 'du gehst – „¿vas a ver …?" = wirst du … sehen?'], vendimos: ['vender', 'wir verkauften'], vendría: ['venir', 'er/sie würde kommen (Konditional)'], verla: ['ver', 'sie sehen – ver + la'],
    vimos: ['ver', 'wir sahen'], éramos: ['ser', 'wir waren (Imperfekt)'], dramas: ['drama', 'Plural'], butacas: ['butaca', 'Plural'], comedias: ['comedia', 'Plural'],
    abriendo: ['abrir', 'Gerundium – „cuarenta y dos años abriendo esta puerta" = zweiundvierzig Jahre lang diese Tür öffnend'], acabe: ['acabar', 'Subjuntivo – „que no se acabe nunca" = dass er nie zu Ende geht'],
    aprendí: ['aprender', 'ich lernte, habe gelernt'], buscó: ['buscar', 'er/sie suchte'], casó: ['casar', '„se casó" = er/sie heiratete'], cerraré: ['cerrar', 'ich werde schließen'], coge: ['coger', 'Imperativ (du): nimm!'],
    compró: ['comprar', 'er/sie kaufte'], comíamos: ['comer', 'wir aßen (Imperfekt)'], contarás: ['contar', 'du wirst erzählen – „¡ya me contarás!" = erzähl mir dann davon!'],
    cumplimos: ['cumplir', 'wir werden/feiern – „cumplimos cincuenta años juntos" = wir sind fünfzig Jahre zusammen'], dejaste: ['dejar', 'du hast gelassen (Indefinido)'], disfrutes: ['disfrutar', 'Subjuntivo – „¡que disfrutes!" = viel Spaß!'],
    encantan: ['encantar', '„me encantan" = ich liebe (mehrere Dinge)'], encontrado: ['encontrar', 'Partizip: gefunden'], encontramos: ['encontrar', 'wir fanden; wir finden'], entendido: ['entender', 'Partizip: verstanden'],
    envié: ['enviar', 'ich schickte'], envió: ['enviar', 'er/sie schickte'], escribiste: ['escribir', 'du schriebst'], escribí: ['escribir', 'ich schrieb'], espera: ['esperar', 'er/sie wartet'],
    esperaría: ['esperar', 'er/sie würde warten (Konditional)'], esperas: ['esperar', 'du wartest'], esperé: ['esperar', 'ich wartete'], estabas: ['estar', 'du warst (Imperfekt)'], estudió: ['estudiar', 'er/sie studierte'],
    existe: ['existir', 'es existiert, es gibt'], gustado: ['gustar', 'Partizip – „me ha gustado" = es hat mir gefallen'], hablado: ['hablar', 'Partizip: gesprochen'], habló: ['hablar', 'er/sie sprach'],
    había: ['haber', 'es gab; hatte (Imperfekt) – „se había marchado" = war weggegangen'], hacíamos: ['hacer', 'wir machten (Imperfekt)'], hacían: ['hacer', 'sie machten (Imperfekt)'], llegado: ['llegar', 'Partizip: angekommen'],
    llegará: ['llegar', 'er/sie wird ankommen; Sie werden ankommen'], llegué: ['llegar', 'ich kam an'], llevas: ['llevar', 'du bringst, trägst'], lloran: ['llorar', 'sie weinen'],
    marchado: ['marchar', 'Partizip – „se había marchado" = war fortgegangen'], pareces: ['parecer', 'du wirkst, scheinst'], parecido: ['parecer', 'Partizip – „¿qué te ha parecido?" = wie fandest du es?; auch: ähnlich'],
    pensaba: ['pensar', 'ich/er/sie dachte (Imperfekt)'], perdida: ['perder', 'Partizip weiblich: verloren, verschollen'], ponemos: ['poner', 'wir zeigen (Filme); wir legen, stellen'], ponen: ['poner', 'sie zeigen (einen Film)'],
    presenta: ['presentar', 'präsentiert, zeigt'], presento: ['presentar', 'ich stelle vor – „te presento a …" = darf ich vorstellen: …'], recibió: ['recibir', 'er/sie bekam'], teníamos: ['tener', 'wir hatten (Imperfekt)'],
    tocará: ['tocar', 'wird spielen (Musik)'], toma: ['tomar', 'Imperativ (du): nimm!; auch: er/sie nimmt'], tomabas: ['tomar', 'du nahmst, trankst (Imperfekt)'], tomé: ['tomar', 'ich nahm, trank'], tomó: ['tomar', 'er/sie nahm'],
    trabajaban: ['trabajar', 'sie arbeiteten'], vendía: ['vender', 'er/sie verkaufte (Imperfekt)'], veníamos: ['venir', 'wir kamen (Imperfekt)'], volví: ['volver', 'ich kam zurück']
  };
  for (const k in lex) if (!LEX[k]) LEX[k] = lex[k];
  for (const k in forms) if (!FORMS[k] && !LEX[k]) FORMS[k] = forms[k];
  PHRASES.push(
    ['buenos aires', 'Buenos Aires (Hauptstadt Argentiniens)'], ['a oscuras', 'im Dunkeln'], ['por si acaso', 'sicherheitshalber, für alle Fälle'], ['para gustos los colores', 'über Geschmack lässt sich streiten'],
    ['trato hecho', 'abgemacht!'], ['tiene razón', 'Sie haben recht / er hat recht'], ['que disfrutes', 'viel Spaß!'], ['ya me contarás', 'erzähl mir dann davon!'], ['qué te ha parecido', 'wie fandest du es?'],
    ['castillo de arena', 'die Sandburg'], ['castillos de arena', 'die Sandburgen'], ['entrevista de trabajo', 'das Vorstellungsgespräch'], ['café solo', 'der Espresso (Kaffee ohne Milch)'],
    ['café con leche', 'der Milchkaffee'], ['hoy en día', 'heutzutage'], ['de verdad', 'wirklich; echt'], ['cine avenida', 'das Kino „Avenida"'], ['qué pena', 'wie schade'], ['a tiempo', 'rechtzeitig'],
    ['en persona', 'persönlich'], ['de su parte', 'in Ihrem Namen'], ['misterio resuelto', 'Rätsel gelöst'], ['pensándolo bien', 'wenn ich es mir recht überlege'], ['en cualquier parte', 'überall'],
    ['al principio', 'am Anfang'], ['al final', 'am Ende'], ['buen viaje', 'gute Reise!'], ['por la mañana', 'morgens, am Vormittag'],
    ['por las mañanas', 'vormittags (immer)'], ['aquí al lado', 'gleich nebenan'], ['otra vez', 'noch einmal; schon wieder'], ['de la tarde', 'nachmittags, abends (bis ca. 20 Uhr)'], ['de la noche', 'abends, nachts'],
    ['me da vergüenza', 'ich schäme mich'], ['me daba vergüenza', 'ich habe mich geschämt'], ['te presento a', 'darf ich vorstellen:'],
    ['de nivel', 'auf Niveau'], ['por cada', 'für jeden, für jede'], ['que tenga', 'haben Sie …'], ['ni uno más', 'kein einziges mehr'], ['oficina de correos', 'das Postamt'], ['tener razón', 'recht haben'], ['sin remitente', 'ohne Absender'],
    ['cuánto tiempo', 'wie lange ist das her!'], ['por lo menos', 'mindestens'], ['lleva cebolla', 'kommt Zwiebel hinein'], ['a mí también', 'mir auch'], ['llegar tarde', 'zu spät kommen'], ['llega tarde', 'kommt zu spät, hat Verspätung']
  );
})();
