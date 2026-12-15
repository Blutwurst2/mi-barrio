'use strict';
// =====================================================================
// Wörterbuch-Ergänzung für Block 7: Wohnung, Möbel, Farben, Haustiere,
// Mietvertrag, Möbelhaus, Gassigehen. Bestehende Einträge bleiben unverändert.
// =====================================================================
(() => {
  const N = 'Name', S0 = 'Substantiv', A = 'Adjektiv', V = 'Verb', D = 'Adverb', I = 'Ausruf';
  const lex = {
    // ---------- Wohnung und Zimmer ----------
    piso: ['die Wohnung; das Stockwerk; der Fußboden', S0], baño: ['das Bad, Badezimmer', S0], dormitorio: ['das Schlafzimmer', S0], comedor: ['das Esszimmer', S0],
    recibidor: ['der Flur, Eingangsbereich (einer Wohnung)', S0], pared: ['die Wand', S0], portal: ['der Hauseingang, die Haustür (eines Wohnhauses)', S0],
    lavabo: ['das Waschbecken', S0], ducha: ['die Dusche', S0], váter: ['die Toilette, das Klo', S0], mudanza: ['der Umzug', S0], domicilio: ['der Wohnsitz – „a domicilio" = nach Hause (geliefert)', S0],
    // ---------- Möbel und Dinge ----------
    sofá: ['das Sofa', S0], sillón: ['der Sessel', S0], alfombra: ['der Teppich', S0], armario: ['der Schrank, Kleiderschrank', S0], estantería: ['das Regal, Bücherregal', S0],
    mesilla: ['das Tischchen – „mesilla de noche" = der Nachttisch', S0], escritorio: ['der Schreibtisch', S0], taburete: ['der Hocker', S0], perchero: ['der Garderobenständer', S0],
    papelera: ['der Papierkorb', S0], espejo: ['der Spiegel', S0], colchón: ['die Matratze', S0], tele: ['der Fernseher (kurz für „televisión")', S0], televisión: ['das Fernsehen; der Fernseher', S0],
    radio: ['das Radio', S0], cactus: ['der Kaktus', S0], cuenco: ['die Schüssel, der Napf', S0], rascador: ['der Kratzbaum', S0], madera: ['das Holz – „de madera" = aus Holz', S0],
    paisaje: ['die Landschaft', S0], ropa: ['die Kleidung', S0], camiseta: ['das T-Shirt', S0], pantalón: ['die Hose („los pantalones" = die Hose)', S0], muebles: ['die Möbel', S0],
    mueble: ['das Möbelstück', S0], pozo: ['der Brunnen (Schacht), Ziehbrunnen', S0],
    // ---------- Farben und Eigenschaften ----------
    amarillo: ['gelb', A], marrón: ['braun', A], cómodo: ['bequem', A], práctico: ['praktisch', A], fresco: ['frisch, kühl', A], necesario: ['nötig, notwendig', A],
    independiente: ['unabhängig, selbstständig', A], juguetón: ['verspielt', A], travieso: ['frech, unartig (liebevoll gemeint)', A], obediente: ['gehorsam', A], fiel: ['treu', A],
    quieto: ['still, ruhig (ohne sich zu bewegen) – „¡Quieto!" = Bleib!', A], listo: ['fertig, bereit; klug, schlau', A], charlatán: ['gesprächig, schwatzhaft', A],
    voluntario: ['freiwillig; „el voluntario / la voluntaria" = der/die Ehrenamtliche', A], completamente: ['völlig, ganz und gar', D], encima: ['oben, darauf – „encima de" = auf, über', D],
    // ---------- Menschen ----------
    vendedor: ['der Verkäufer', S0], inquilino: ['der Mieter', S0], inquilina: ['die Mieterin', S0], doña: ['Frau (respektvolle Anrede vor dem Vornamen)', S0],
    contrato: ['der Vertrag', S0], alquiler: ['die Miete – „contrato de alquiler" = Mietvertrag', S0], asociación: ['der Verein', S0], elección: ['die Wahl', S0],
    entrega: ['die Lieferung, Übergabe', S0], orden: ['der Befehl, das Kommando (Plural: „órdenes"); die Ordnung', S0], escondite: ['das Versteck – „jugar al escondite" = Verstecken spielen', S0],
    paseo: ['der Spaziergang – „¡vamos de paseo!" = wir gehen spazieren!', S0], rodilla: ['das Knie', S0],
    // ---------- Tiere ----------
    pata: ['die Pfote, das Bein (eines Tieres) – „¡dame la pata!" = gib Pfötchen!', S0], cola: ['der Schwanz (eines Tieres); die Warteschlange', S0], bigote: ['der Schnurrbart; „los bigotes" = die Schnurrhaare (Katze)', S0],
    ñam: ['mampf! (Geräusch beim Essen) – „¡ñam, ñam!"', I],
    // ---------- Namen ----------
    remedios: ['Remedios (Vorname; wörtlich „Heilmittel")', N], garcía: ['García (häufiger spanischer Nachname)', N], rafa: ['Rafa (Kurzform von Rafael)', N], chispa: ['Chispa (Hundename; „la chispa" = der Funke)', N],
    luna: ['Luna (Name; „la luna" = der Mond)', N], simba: ['Simba (Tiername)', N], toby: ['Toby (Tiername)', N], nala: ['Nala (Tiername)', N],
    patitas: ['„Patitas" = Pfötchen – Name des Tierschutzvereins', N], canela: ['der Zimt; auch ein Tiername', S0], copito: ['das Flöckchen (von „copo" = Flocke); auch ein Tiername', S0],
    rayo: ['der Blitz, Strahl; auch ein Tiername', S0], churro: ['der Churro (frittiertes Spritzgebäck); auch ein Tiername', S0], trufa: ['der Trüffel; auch ein Tiername', S0],
    // ---------- Verben ----------
    adoptar: ['adoptieren', V], alquilar: ['mieten; vermieten', V], apagar: ['ausschalten', V], decorar: ['einrichten, dekorieren', V], girar: ['drehen', V], cancelar: ['abbrechen, absagen', V],
    construir: ['bauen', V], cuidar: ['pflegen, sich kümmern um', V], esconder: ['verstecken – „esconderse" = sich verstecken', V], ignorar: ['ignorieren, nicht beachten', V],
    interesar: ['interessieren – „¿te interesa?" = interessiert es dich?', V], ladrar: ['bellen', V], pasear: ['spazieren gehen – „sacar a pasear" = Gassi gehen mit', V],
    preocupar: ['Sorgen machen – „preocuparse" = sich Sorgen machen', V], quedarse: ['bleiben', V], saltar: ['springen', V], tumbarse: ['sich hinlegen', V], bostezar: ['gähnen', V],
    alegrar: ['freuen – „me alegro" = es freut mich', V], permitir: ['erlauben', V], ducharse: ['duschen', V], lavarse: ['sich waschen', V], mirarse: ['sich ansehen (im Spiegel)', V]
  };
  const forms = {
    adopta: ['adoptar', 'adoptiert; Imperativ: adoptiere!'], adoptan: ['adoptar', 'sie adoptieren – „se adoptan" = man adoptiert sie'], alegro: ['alegrar', '„me alegro" = es freut mich'],
    alquila: ['alquilar', 'er/sie vermietet'], amarilla: ['amarillo', 'weibliche Form'], amarillas: ['amarillo', 'weiblich Plural'], apagas: ['apagar', 'du schaltest aus'],
    bigotes: ['bigote', 'Plural – die Schnurrhaare'], bosteza: ['bostezar', 'er/sie gähnt'], búscala: ['buscar', 'such sie! – Imperativ + la'], búscalo: ['buscar', 'such ihn! – Imperativ + lo'],
    cambiarle: ['cambiar', 'ihm/ihr … ändern – „cambiarle el nombre" = ihm/ihr den Namen ändern'], cambiarse: ['cambiar', '„cambiarse de ropa" = sich umziehen'],
    cansadísima: ['cansado', 'todmüde – Superlativ, weiblich'], charlatana: ['charlatán', 'weibliche Form'], consigue: ['conseguir', 'hol dir! bekomme! – Imperativ (e → i)'],
    construyó: ['construir', 'er/sie baute – Indefinido'], cuencos: ['cuenco', 'Plural – die Näpfe'], cuidamos: ['cuidar', 'wir kümmern uns um'], dame: ['dar', 'gib mir! – „¡dame la pata!" = gib Pfötchen!'],
    darte: ['dar', 'dir geben'], duele: ['doler', 'tut weh – „me duele la rodilla" = mir tut das Knie weh (o → ue)'], elijo: ['elegir', 'ich wähle (g → j)'], enciendes: ['encender', 'du schaltest ein (e → ie)'],
    esconderse: ['esconder', 'sich verstecken'], estáis: ['estar', 'ihr seid'], fresca: ['fresco', 'weibliche Form'], fuisteis: ['ir', 'ihr gingt, ihr wart (dort) – Indefinido von „ir"'],
    habéis: ['haber', 'ihr habt (Hilfsverb) – „habéis ido" = ihr seid gegangen'], hagas: ['hacer', 'Subjuntivo – „no hagas ruido" = mach keinen Lärm'], iban: ['ir', 'sie gingen (immer wieder) – Imperfekt'],
    ignora: ['ignorar', 'er/sie ignoriert'], independientes: ['independiente', 'Plural'], interesa: ['interesar', 'interessiert – „¿te interesa?" = interessiert es dich?'],
    juguetones: ['juguetón', 'Plural – verspielt'], juguetona: ['juguetón', 'weibliche Form'], ladra: ['ladrar', 'er/sie bellt'], llévala: ['llevar', 'bring sie hin! – Imperativ + la'],
    marrones: ['marrón', 'Plural'], mirarse: ['mirar', 'sich ansehen'], paredes: ['pared', 'Plural'], paseado: ['pasear', 'Partizip: spazieren gegangen'],
    pantalones: ['pantalón', 'Plural – „los pantalones" = die Hose'], permiten: ['permitir', '„se permiten" = sind erlaubt'], piénselo: ['pensar', 'überlegen Sie es sich! – Imperativ (Usted) + lo'],
    ponlo: ['poner', 'stell es hin! – Imperativ + lo'], prefieres: ['preferir', 'du bevorzugst, möchtest lieber (e → ie)'], preocupes: ['preocupar', '„¡no te preocupes!" = keine Sorge!'],
    prácticos: ['práctico', 'Plural'], quieta: ['quieto', 'weibliche Form – „¡Quieta!" = Bleib! (zu einer Hündin)'], quédate: ['quedarse', 'bleib! – Imperativ'],
    salgo: ['salir', 'ich gehe aus, ich gehe hinaus'], salta: ['saltar', 'er/sie springt'], sienta: ['sentarse', '„se sienta" = er/sie setzt sich (e → ie)'], siéntate: ['sentarse', 'setz dich! – beim Hund: Sitz!'],
    subirse: ['subir', 'hinaufklettern – „subirse a los muebles" = auf die Möbel klettern'], toque: ['tocar', 'tippen Sie an! – Imperativ (Usted)'], tumba: ['tumbarse', '„se tumba" = er/sie legt sich hin'],
    túmbate: ['tumbarse', 'leg dich hin! – beim Hund: Platz!'], voluntaria: ['voluntario', 'die Ehrenamtliche'], volvéis: ['volver', 'ihr kommt zurück (o → ue)'], vuelvo: ['volver', 'ich komme zurück (o → ue)'],
    órdenes: ['orden', 'Plural – die Kommandos'], acaricias: ['acariciar', 'du streichelst'], buscamos: ['buscar', 'wir suchen'], compartimos: ['compartir', 'wir teilen'],
    compran: ['comprar', 'sie kaufen – „se compran" = man kauft'], corriendo: ['correr', 'Gerundium – „viene corriendo" = kommt angerannt'], encontré: ['encontrar', 'ich fand – „¡te encontré!" = gefunden!'],
    entregas: ['entrega', 'Plural – die Lieferungen'], escuchan: ['escuchar', 'sie hören (zu)'], firmamos: ['firmar', 'wir unterschreiben'], firmo: ['firmar', 'ich unterschreibe'],
    guardas: ['guardar', 'du räumst weg, du bewahrst auf'], gustaría: ['gustar', '„me gustaría" = ich würde gern, ich hätte gern'], llevamos: ['llevar', 'wir bringen – „se lo llevamos" = wir bringen es Ihnen'],
    llevó: ['llevar', 'er/sie brachte – Indefinido'], llovió: ['llover', 'es regnete – Indefinido'], pones: ['poner', 'du stellst, du legst – „le pones comida" = du gibst ihm/ihr Futter'],
    sacas: ['sacar', 'du holst heraus – „sacar a pasear" = Gassi gehen mit'], saco: ['sacar', 'ich hole heraus – „¿saco a pasear a Chispa?" = soll ich mit Chispa Gassi gehen?'], venden: ['vender', 'sie verkaufen']
  };
  for (const k in lex) if (!LEX[k]) LEX[k] = lex[k];
  for (const k in forms) if (!FORMS[k] && !LEX[k]) FORMS[k] = forms[k];
  PHRASES.push(
    ['contrato de alquiler', 'der Mietvertrag'], ['mesa baja', 'der Couchtisch'], ['lámpara de pie', 'die Stehlampe'], ['mesilla de noche', 'der Nachttisch'], ['cama para mascotas', 'das Tierbett'],
    ['caja de la mudanza', 'der Umzugskarton'], ['alfombra pequeña', 'der kleine Teppich'], ['planta grande', 'die große Pflanze'], ['de madera', 'aus Holz'],
    ['debajo de', 'unter'], ['detrás de', 'hinter'], ['encima de', 'auf, über'], ['al lado de', 'neben'], ['delante de', 'vor'],
    ['dame la pata', 'gib Pfötchen'], ['sacar a pasear', 'Gassi gehen mit'], ['mueve la cola', 'wedelt mit dem Schwanz'], ['jugar al escondite', 'Verstecken spielen'],
    ['me duele', 'mir tut … weh'], ['no te preocupes', 'keine Sorge'], ['llama a mi puerta', 'klopf an meine Tür'], ['hoy mismo', 'noch heute'], ['el mismo día', 'am selben Tag'],
    ['a domicilio', 'nach Hause (geliefert)'], ['con calma', 'in Ruhe'], ['para empezar', 'für den Anfang'], ['me lo llevo', 'ich nehme es'], ['me la llevo', 'ich nehme sie'],
    ['me lo pienso', 'ich überlege es mir'], ['se lo lleva', 'nehmen Sie es mit'], ['qué ilusión', 'wie schön! wie aufregend!'], ['solo estoy mirando', 'ich schaue nur'],
    ['cambiarse de ropa', 'sich umziehen'], ['por todo el piso', 'durch die ganze Wohnung'], ['te encontré', 'gefunden! (ich habe dich gefunden)'], ['me alegro', 'es freut mich'],
    ['hasta diez', 'bis zehn'], ['no pasa nada', 'macht nichts'], ['otro día', 'ein anderes Mal'], ['ya está', 'fertig, erledigt'], ['en lata', 'in der Dose']
  );
})();
