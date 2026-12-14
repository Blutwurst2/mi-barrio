'use strict';
// =====================================================================
// Kino „Cine Avenida": neun eigene Pixel-Kurzfilme (A1 ×2, A2 ×3,
// B1 ×2, B2 ×2). Jede Zeile: [Figur, Spanisch, Deutsch, Aktionen]
// Aktionen: ['in', id, x] · ['out', id, 'l'|'r'] · ['to', id, x] · ['face', id, dir]
//           ['emo', id, '!'|'?'|'♥'|'…'|'♪'] · ['show', item, x] · ['hide', item]
// Positionen in Bildpunkten der Leinwand (320 breit), Blickrichtung 0 vorn, 1 links, 2 hinten, 3 rechts
// =====================================================================
const FILM_PRICE = 450;
const FILMS = [
  {
    id: 'f-pipo', lvl: 'A1', title: '¿Dónde está Pipo?', titleDe: 'Wo ist Pipo?', genre: 'Comedia', genreDe: 'Komödie', col: '#e8a33a', icon: 'perro',
    es: [['Lucas no encuentra a su perro Pipo.', 'Lucas findet seinen Hund Pipo nicht.'], ['¿Dónde puede estar?', 'Wo kann er sein?']],
    cast: {
      lucas: { name: 'Lucas', look: { child: true, skin: SKIN[1], hair: HAIR.chestnut, hairStyle: 'short', top: '#3f8a3e', pants: '#3f62a0' }, voice: { pitch: 1.45 } },
      elena: { name: 'Elena', look: { skin: SKIN[1], hair: HAIR.chestnut, hairStyle: 'bob', top: '#c8442f', pants: '#2f3348' }, voice: { pitch: 1.1, female: true } },
      pipo: { name: 'Pipo', animal: 'perro', voice: { pitch: 1.5 } }
    },
    scenes: [
      { bg: 'salon', cast: [['lucas', 110, 0], ['elena', 210, 1]], lines: [
        ['lucas', '¡Mamá! ¿Dónde está Pipo?', 'Mama! Wo ist Pipo?', [['emo', 'lucas', '?']]],
        ['elena', 'No sé, cariño. ¿Está en tu habitación?', 'Ich weiß nicht, Schatz. Ist er in deinem Zimmer?', [['face', 'elena', 1]]],
        ['lucas', 'No, no está en mi habitación. Y no está debajo del sofá.', 'Nein, er ist nicht in meinem Zimmer. Und er ist nicht unter dem Sofa.', [['face', 'lucas', 3]]],
        ['elena', 'Mmm… ¿Y en la cocina? A Pipo le gusta mucho la cocina.', 'Hmm … Und in der Küche? Pipo mag die Küche sehr.', []]
      ] },
      { bg: 'cocina', cast: [['lucas', 90, 3], ['elena', 190, 1]], items: [['plato', 150]], lines: [
        ['lucas', 'Pipo, ¿estás aquí? ¡Pipo!', 'Pipo, bist du hier? Pipo!', [['to', 'lucas', 120]]],
        ['elena', 'Aquí no está. Pero mira: su comida está en el plato.', 'Hier ist er nicht. Aber schau: Sein Futter ist im Napf.', []],
        ['lucas', '¡Ay, no! Pipo no come. ¡Pipo está triste!', 'Oh nein! Pipo frisst nicht. Pipo ist traurig!', [['emo', 'lucas', '…'], ['face', 'lucas', 0]]],
        ['elena', 'Tranquilo, Lucas. Vamos al parque. Allí hay muchos perros.', 'Keine Sorge, Lucas. Wir gehen in den Park. Dort gibt es viele Hunde.', [['face', 'elena', 1]]]
      ] },
      { bg: 'parque', cast: [['lucas', 70, 3], ['elena', 40, 3]], lines: [
        ['lucas', '¡Mira, mamá! ¡Una pelota roja!', 'Schau, Mama! Ein roter Ball!', [['show', 'pelota', 170], ['to', 'lucas', 130], ['emo', 'lucas', '!']]],
        ['elena', 'Es la pelota de Pipo. Es su pelota favorita.', 'Das ist Pipos Ball. Das ist sein Lieblingsball.', [['to', 'elena', 90]]],
        ['pipo', '¡Guau, guau!', 'Wau, wau!', [['in', 'pipo', 210]]],
        ['lucas', '¡Pipo! ¡Estás aquí! ¡Qué contento estoy!', 'Pipo! Du bist hier! Wie froh ich bin!', [['emo', 'lucas', '♥'], ['to', 'lucas', 175]]],
        ['elena', 'Pipo no está triste. Pipo quiere jugar en el parque.', 'Pipo ist nicht traurig. Pipo will im Park spielen.', []],
        ['lucas', 'Vale, Pipo. ¡Jugamos con la pelota!', 'Okay, Pipo. Wir spielen mit dem Ball!', [['emo', 'pipo', '♪']]]
      ] }
    ],
    q: [
      ['¿Qué animal es Pipo?', 'Was für ein Tier ist Pipo?', ['Un perro.', 'Un gato.', 'Un pájaro.']],
      ['¿Dónde está Pipo al final?', 'Wo ist Pipo am Ende?', ['En el parque.', 'En la cocina.', 'Debajo del sofá.']],
      ['¿De qué color es la pelota?', 'Welche Farbe hat der Ball?', ['Roja.', 'Azul.', 'Verde.']]
    ],
    alvaro: ['«¿Dónde está Pipo?» es corta, pero me encanta el final en el parque.', '„Wo ist Pipo?" ist kurz, aber ich liebe das Ende im Park.']
  },
  {
    id: 'f-cafe', lvl: 'A1', title: 'Un café, por favor', titleDe: 'Einen Kaffee, bitte', genre: 'Comedia', genreDe: 'Komödie', col: '#8a5a3a', icon: 'taza',
    es: [['Sara es nueva en el barrio.', 'Sara ist neu im Viertel.'], ['Por la mañana pide un café… pero ¿qué café?', 'Morgens bestellt sie einen Kaffee … aber welchen?']],
    cast: {
      sara: { name: 'Sara', look: { skin: SKIN[0], hair: HAIR.blond, hairStyle: 'long', top: '#4a74b5', pants: '#3a3a44' }, voice: { pitch: 1.15, female: true } },
      pablo: { name: 'Pablo', look: { skin: SKIN[2], hair: HAIR.black, hairStyle: 'side', top: '#f1ede4', pants: '#2f2f38', apron: '#2f2f38', apronBib: true, moustache: '#2b1f1c' }, voice: { pitch: 0.9 } }
    },
    scenes: [
      { bg: 'cafe', cast: [['pablo', 200, 0], ['sara', 110, 3]], lines: [
        ['pablo', '¡Buenos días! ¿Qué quieres tomar?', 'Guten Morgen! Was möchtest du trinken?', [['face', 'pablo', 1]]],
        ['sara', 'Hola. Un café, por favor.', 'Hallo. Einen Kaffee, bitte.', []],
        ['pablo', '¿Un café solo o un café con leche?', 'Einen Espresso oder einen Milchkaffee?', []],
        ['sara', 'Mmm… ¿Qué es un café solo?', 'Hmm … Was ist ein „café solo"?', [['emo', 'sara', '?']]],
        ['pablo', 'Es un café sin leche. Es pequeño y muy fuerte.', 'Das ist ein Kaffee ohne Milch. Er ist klein und sehr stark.', []],
        ['sara', 'Entonces un café con leche, por favor. Y un cruasán.', 'Dann einen Milchkaffee, bitte. Und ein Croissant.', []],
        ['pablo', 'Muy bien. Un café con leche y un cruasán.', 'Sehr gut. Ein Milchkaffee und ein Croissant.', [['out', 'pablo', 'r']]]
      ] },
      { bg: 'cafe', cast: [['sara', 110, 3]], items: [['taza', 150]], lines: [
        ['pablo', 'Aquí tienes. ¿Eres de aquí?', 'Bitte schön. Bist du von hier?', [['in', 'pablo', 200], ['face', 'pablo', 1]]],
        ['sara', 'No, soy de Alemania. Vivo aquí desde el lunes.', 'Nein, ich komme aus Deutschland. Ich wohne seit Montag hier.', []],
        ['pablo', '¡Bienvenida al barrio! Yo me llamo Pablo.', 'Willkommen im Viertel! Ich heiße Pablo.', [['emo', 'pablo', '!']]],
        ['sara', 'Encantada. Yo soy Sara. ¿Cuánto es?', 'Freut mich. Ich bin Sara. Wie viel macht das?', []],
        ['pablo', 'Son tres euros con veinte.', 'Das macht drei Euro zwanzig.', []],
        ['sara', 'Aquí tienes. ¡Hasta mañana, Pablo!', 'Bitte schön. Bis morgen, Pablo!', [['hide', 'taza'], ['out', 'sara', 'l']]],
        ['pablo', '¡Hasta mañana, Sara!', 'Bis morgen, Sara!', [['emo', 'pablo', '♪']]]
      ] }
    ],
    q: [
      ['¿Qué toma Sara?', 'Was nimmt Sara?', ['Un café con leche y un cruasán.', 'Un café solo.', 'Un té y un bocadillo.']],
      ['¿De dónde es Sara?', 'Woher kommt Sara?', ['De Alemania.', 'De Francia.', 'Del barrio.']],
      ['¿Cuánto paga Sara?', 'Wie viel bezahlt Sara?', ['Tres euros con veinte.', 'Dos euros con cincuenta.', 'Cuatro euros con cincuenta.']]
    ],
    alvaro: ['En «Un café, por favor» aprendí qué es un café solo. ¡Ahora lo pido siempre!', 'Bei „Einen Kaffee, bitte" habe ich gelernt, was ein café solo ist. Jetzt bestelle ich ihn immer!']
  },
  {
    id: 'f-paraguas', lvl: 'A2', title: 'El paraguas rojo', titleDe: 'Der rote Regenschirm', genre: 'Romántica', genreDe: 'Liebesfilm', col: '#c8352c', icon: 'paraguas',
    es: [['Llueve y Irene no tiene paraguas.', 'Es regnet, und Irene hat keinen Regenschirm.'], ['Un desconocido le deja el suyo.', 'Ein Fremder leiht ihr seinen.']],
    cast: {
      irene: { name: 'Irene', look: { skin: SKIN[1], hair: HAIR.black, hairStyle: 'pony', top: '#e8c84a', pants: '#3b3f58' }, voice: { pitch: 1.1, female: true } },
      daniel: { name: 'Daniel', look: { skin: SKIN[0], hair: HAIR.brown, hairStyle: 'short', top: '#3f6a8a', pants: '#3a3a44', glasses: true }, voice: { pitch: 0.95 } }
    },
    scenes: [
      { bg: 'calle', rain: true, cast: [['irene', 120, 0]], lines: [
        ['irene', '¡Qué lluvia! Y hoy no he traído paraguas.', 'Was für ein Regen! Und heute habe ich keinen Regenschirm mitgenommen.', [['emo', 'irene', '…']]],
        ['daniel', 'Perdona, ¿esperas el autobús doce?', 'Entschuldige, wartest du auf den Bus Nummer zwölf?', [['in', 'daniel', 200], ['show', 'paraguas', 200], ['face', 'irene', 3]]],
        ['irene', 'Sí, pero llega tarde. Siempre llega tarde cuando llueve.', 'Ja, aber er hat Verspätung. Er kommt immer zu spät, wenn es regnet.', []],
        ['daniel', 'Toma, coge mi paraguas. Yo vivo aquí al lado.', 'Hier, nimm meinen Regenschirm. Ich wohne gleich nebenan.', [['show', 'paraguas', 140]]],
        ['irene', '¿De verdad? Muchas gracias. Mañana te lo devuelvo. ¿Dónde te encuentro?', 'Wirklich? Vielen Dank. Morgen gebe ich ihn dir zurück. Wo finde ich dich?', [['emo', 'irene', '!']]],
        ['daniel', 'Trabajo en la librería de la plaza. Por las mañanas estoy allí.', 'Ich arbeite in der Buchhandlung am Platz. Vormittags bin ich dort.', [['out', 'daniel', 'r']]]
      ] },
      { bg: 'libreria', cast: [['daniel', 210, 1]], lines: [
        ['irene', '¡Hola! Aquí tienes tu paraguas. Ayer me salvaste.', 'Hallo! Hier ist dein Regenschirm. Gestern hast du mich gerettet.', [['in', 'irene', 130], ['show', 'paraguas', 165]]],
        ['daniel', '¡Ah, eres tú! ¿Llegaste bien a casa?', 'Ah, du bist es! Bist du gut nach Hause gekommen?', [['hide', 'paraguas']]],
        ['irene', 'Sí, llegué seca y contenta. Por cierto, me llamo Irene.', 'Ja, ich bin trocken und froh angekommen. Übrigens, ich heiße Irene.', []],
        ['daniel', 'Yo soy Daniel. Oye, Irene, ¿te gusta el cine?', 'Ich bin Daniel. Sag mal, Irene, magst du Kino?', []],
        ['irene', 'Me encanta. ¿Por qué lo preguntas?', 'Ich liebe es. Warum fragst du?', [['emo', 'irene', '?']]],
        ['daniel', 'Esta noche ponen una película francesa en el Cine Avenida. ¿Quieres venir conmigo?', 'Heute Abend zeigen sie im Cine Avenida einen französischen Film. Möchtest du mitkommen?', []]
      ] },
      { bg: 'noche', rain: true, cast: [['irene', 140, 0], ['daniel', 180, 0]], items: [['paraguasGrande', 160]], lines: [
        ['irene', 'Vaya, otra vez llueve. Y yo sin paraguas…', 'Na so was, es regnet schon wieder. Und ich ohne Regenschirm …', [['face', 'irene', 3]]],
        ['daniel', 'No pasa nada. Hoy he traído uno grande. ¡Cabemos los dos!', 'Kein Problem. Heute habe ich einen großen dabei. Da passen wir beide drunter!', [['face', 'daniel', 1], ['emo', 'irene', '♥'], ['emo', 'daniel', '♥']]]
      ] }
    ],
    q: [
      ['¿Qué problema tiene Irene al principio?', 'Welches Problem hat Irene am Anfang?', ['No tiene paraguas.', 'Ha perdido el autobús.', 'No encuentra su casa.']],
      ['¿Dónde trabaja Daniel?', 'Wo arbeitet Daniel?', ['En la librería de la plaza.', 'En el Cine Avenida.', 'En una estación de tren.']],
      ['¿Adónde van Irene y Daniel por la noche?', 'Wohin gehen Irene und Daniel abends?', ['Al cine.', 'A la librería.', 'A la parada del autobús.']]
    ],
    alvaro: ['«El paraguas rojo» es mi película romántica favorita. ¡Y sale nuestro cine!', '„Der rote Regenschirm" ist mein liebster Liebesfilm. Und unser Kino kommt darin vor!']
  },
  {
    id: 'f-receta', lvl: 'A2', title: 'La receta de la abuela', titleDe: 'Omas Rezept', genre: 'Comedia', genreDe: 'Komödie', col: '#e8c84a', icon: 'sarten',
    es: [['Javi quiere hacer la tortilla de su abuela para un cumpleaños.', 'Javi will Omas Tortilla für einen Geburtstag machen.'], ['Pero cocinar no es tan fácil.', 'Aber Kochen ist gar nicht so leicht.']],
    cast: {
      javi: { name: 'Javi', look: { skin: SKIN[2], hair: HAIR.black, hairStyle: 'curly', top: '#e8742f', pants: '#3f62a0' }, voice: { pitch: 1.0 } },
      noa: { name: 'Noa', look: { skin: SKIN[3], hair: HAIR.black, hairStyle: 'bun', top: '#6a5b88', pants: '#2f3348' }, voice: { pitch: 1.2, female: true } },
      lola: { name: 'Abuela Lola', look: { skin: SKIN[1], hair: HAIR.white, hairStyle: 'curly', top: '#a8463c', skirt: '#4a3b2f', glasses: true }, voice: { pitch: 0.95, female: true } }
    },
    scenes: [
      { bg: 'cocina', cast: [['javi', 150, 0]], items: [['patatas', 120]], lines: [
        ['noa', 'Javi, ¿qué haces con tantas patatas?', 'Javi, was machst du mit so vielen Kartoffeln?', [['in', 'noa', 220], ['face', 'javi', 3]]],
        ['javi', 'Mañana es el cumpleaños de mi madre. Voy a hacer la tortilla de mi abuela.', 'Morgen hat meine Mutter Geburtstag. Ich mache Omas Tortilla.', []],
        ['noa', '¡Qué bien! ¿Tienes la receta?', 'Wie toll! Hast du das Rezept?', []],
        ['javi', 'Sí, aquí está. Primero hay que pelar y cortar las patatas.', 'Ja, hier ist es. Zuerst muss man die Kartoffeln schälen und schneiden.', [['show', 'receta', 170]]],
        ['noa', 'Yo corto la cebolla. ¿La receta lleva cebolla?', 'Ich schneide die Zwiebel. Kommt in das Rezept Zwiebel?', []],
        ['javi', 'Claro. Mi abuela siempre dice: «Sin cebolla no es tortilla».', 'Klar. Meine Oma sagt immer: „Ohne Zwiebel ist es keine Tortilla."', [['emo', 'javi', '♪']]]
      ] },
      { bg: 'cocina', cast: [['javi', 130, 0], ['noa', 200, 1]], items: [['sarten', 165]], lines: [
        ['noa', '¡Javi! ¿Cuánta sal has puesto? ¡Está muy salada!', 'Javi! Wie viel Salz hast du hineingetan? Sie ist sehr salzig!', [['emo', 'noa', '!']]],
        ['javi', '¡Ay, no! La receta dice «una cucharada», y yo he puesto tres.', 'Oh nein! Im Rezept steht „ein Löffel", und ich habe drei genommen.', [['emo', 'javi', '…']]],
        ['noa', 'Tranquilo. Todavía tenemos huevos. La hacemos otra vez.', 'Keine Sorge. Wir haben noch Eier. Wir machen sie noch einmal.', []]
      ] },
      { bg: 'salon', cast: [['lola', 120, 0], ['javi', 200, 1]], items: [['tortilla', 160]], lines: [
        ['lola', 'Mmm… Esta tortilla está buenísima. ¿Quién la ha hecho?', 'Mmm … Diese Tortilla ist superlecker. Wer hat sie gemacht?', [['face', 'lola', 3]]],
        ['javi', 'La he hecho yo, abuela. Bueno, con la ayuda de Noa.', 'Ich habe sie gemacht, Oma. Na ja, mit Noas Hilfe.', [['in', 'noa', 250]]],
        ['lola', 'Pues está mejor que la mía. ¡Pero no se lo digas a nadie!', 'Also, sie ist besser als meine. Aber sag es niemandem!', [['emo', 'lola', '♪']]]
      ] }
    ],
    q: [
      ['¿Por qué hace Javi una tortilla?', 'Warum macht Javi eine Tortilla?', ['Porque es el cumpleaños de su madre.', 'Porque tiene mucha hambre.', 'Porque es su cumpleaños.']],
      ['¿Qué problema tiene la primera tortilla?', 'Welches Problem hat die erste Tortilla?', ['Tiene demasiada sal.', 'No tiene cebolla.', 'No tiene patatas.']],
      ['¿Qué piensa la abuela de la tortilla?', 'Was denkt die Oma über die Tortilla?', ['Que está buenísima.', 'Que está muy salada.', 'Que necesita más cebolla.']]
    ],
    alvaro: ['Después de ver «La receta de la abuela» siempre tengo hambre de tortilla.', 'Nach „Omas Rezept" habe ich immer Hunger auf Tortilla.']
  },
  {
    id: 'f-tren', lvl: 'A2', title: 'El tren de las ocho', titleDe: 'Der Acht-Uhr-Zug', genre: 'Drama', genreDe: 'Drama', col: '#2f5f98', icon: 'tren',
    es: [['Clara pierde el tren a Sevilla.', 'Clara verpasst den Zug nach Sevilla.'], ['En la estación conoce a un señor con una historia bonita.', 'Am Bahnhof lernt sie einen Herrn mit einer schönen Geschichte kennen.']],
    cast: {
      clara: { name: 'Clara', look: { skin: SKIN[0], hair: HAIR.red, hairStyle: 'long', top: '#4e7a5e', pants: '#384a6b' }, voice: { pitch: 1.15, female: true } },
      ramon: { name: 'Don Ramón', look: { skin: SKIN[1], hair: HAIR.white, hairStyle: 'bald', top: '#6a5a44', pants: '#4a3b2f', vest: '#3a3a44', beard: HAIR.white }, voice: { pitch: 0.8 } }
    },
    scenes: [
      { bg: 'estacion', cast: [['ramon', 200, 0]], items: [['maleta', 230]], lines: [
        ['clara', '¡No, no, no! ¡El tren se va!', 'Nein, nein, nein! Der Zug fährt ab!', [['in', 'clara', 130], ['emo', 'clara', '!']]],
        ['ramon', 'Tranquila, señorita. Ese tren ya se ha ido. El próximo sale a las nueve.', 'Ruhig, junge Frau. Der Zug ist schon weg. Der nächste fährt um neun.', [['face', 'ramon', 1], ['face', 'clara', 3]]],
        ['clara', '¡A las nueve! Tengo una entrevista de trabajo en Sevilla a las doce.', 'Um neun! Ich habe um zwölf ein Vorstellungsgespräch in Sevilla.', []],
        ['ramon', 'Pues llegará a tiempo. Siéntese aquí conmigo un momento.', 'Dann kommen Sie rechtzeitig an. Setzen Sie sich einen Moment zu mir.', [['to', 'clara', 160]]],
        ['clara', 'Gracias. ¿Usted también va a Sevilla?', 'Danke. Fahren Sie auch nach Sevilla?', []],
        ['ramon', 'Sí. Hace cincuenta años hice este mismo viaje. Tenía veinte años y una maleta muy vieja.', 'Ja. Vor fünfzig Jahren habe ich genau diese Reise gemacht. Ich war zwanzig und hatte einen sehr alten Koffer.', []],
        ['clara', '¿Y por qué fue a Sevilla?', 'Und warum sind Sie nach Sevilla gefahren?', []],
        ['ramon', 'Para buscar trabajo, como usted. Allí conocí a mi mujer, Rocío. Este año cumplimos cincuenta años juntos.', 'Um Arbeit zu suchen, wie Sie. Dort habe ich meine Frau Rocío kennengelernt. Dieses Jahr sind wir fünfzig Jahre zusammen.', [['emo', 'ramon', '♥']]],
        ['clara', '¡Qué bonito! ¿Y hoy va a verla?', 'Wie schön! Und heute besuchen Sie sie?', []],
        ['ramon', 'Sí, ella me espera en la estación. Siempre me espera.', 'Ja, sie wartet am Bahnhof auf mich. Sie wartet immer auf mich.', []]
      ] },
      { bg: 'estacion', cast: [['clara', 160, 3], ['ramon', 200, 1]], items: [['maleta', 230], ['tren', 0]], lines: [
        ['clara', '¡Mire, ya llega nuestro tren!', 'Schauen Sie, unser Zug kommt schon!', [['face', 'clara', 2], ['emo', 'clara', '!']]],
        ['ramon', '¿Ve? Perder un tren no siempre es malo. A veces conoces a gente interesante.', 'Sehen Sie? Einen Zug zu verpassen ist nicht immer schlecht. Manchmal lernt man interessante Leute kennen.', [['face', 'ramon', 1]]],
        ['clara', 'Tiene razón. ¡Buen viaje, don Ramón!', 'Sie haben recht. Gute Reise, Don Ramón!', [['face', 'clara', 3], ['emo', 'ramon', '♪']]]
      ] }
    ],
    q: [
      ['¿Por qué está nerviosa Clara?', 'Warum ist Clara nervös?', ['Porque ha perdido el tren.', 'Porque ha perdido su maleta.', 'Porque no tiene billete.']],
      ['¿A qué hora sale el próximo tren?', 'Um wie viel Uhr fährt der nächste Zug?', ['A las nueve.', 'A las ocho.', 'A las doce.']],
      ['¿Qué hizo don Ramón en Sevilla hace cincuenta años?', 'Was hat Don Ramón vor fünfzig Jahren in Sevilla gemacht?', ['Buscó trabajo y conoció a su mujer.', 'Estudió en la universidad.', 'Compró una casa.']],
      ['¿Quién espera a don Ramón en Sevilla?', 'Wer wartet in Sevilla auf Don Ramón?', ['Su mujer, Rocío.', 'Su hijo.', 'Clara.']]
    ],
    alvaro: ['«El tren de las ocho» me hace pensar en mis abuelos. Es una película muy tierna.', '„Der Acht-Uhr-Zug" erinnert mich an meine Großeltern. Ein sehr zärtlicher Film.']
  },
  {
    id: 'f-llave', lvl: 'B1', title: 'La llave perdida', titleDe: 'Der verlorene Schlüssel', genre: 'Misterio', genreDe: 'Krimikomödie', col: '#3f8a3e', icon: 'llave',
    es: [['Inés ha perdido la llave de su casa.', 'Inés hat ihren Hausschlüssel verloren.'], ['Su vecino Marcos juega a los detectives… y tiene un sospechoso con plumas.', 'Ihr Nachbar Marcos spielt Detektiv … und hat einen Verdächtigen mit Federn.']],
    cast: {
      ines: { name: 'Inés', look: { skin: SKIN[1], hair: HAIR.brown, hairStyle: 'long', top: '#a8463c', pants: '#2f3348', scarf: '#e3b13c' }, voice: { pitch: 1.1, female: true } },
      marcos: { name: 'Marcos', look: { skin: SKIN[0], hair: HAIR.gray, hairStyle: 'short', top: '#4a5a7a', pants: '#3a3a44', beard: HAIR.gray }, voice: { pitch: 0.85 } },
      capitan: { name: 'Capitán', animal: 'loro', voice: { pitch: 1.4 } }
    },
    scenes: [
      { bg: 'noche', cast: [['ines', 150, 0]], lines: [
        ['ines', 'No puede ser. Tenía la llave en el bolso hace una hora. ¡Estoy segura!', 'Das kann nicht sein. Vor einer Stunde hatte ich den Schlüssel noch in der Tasche. Ich bin mir sicher!', [['emo', 'ines', '?']]],
        ['marcos', 'Buenas noches, Inés. ¿Qué te pasa? Pareces preocupada.', 'Guten Abend, Inés. Was ist los? Du wirkst besorgt.', [['in', 'marcos', 220], ['face', 'ines', 3]]],
        ['ines', 'He perdido la llave de casa. Si no la encuentro, tendré que dormir en la calle.', 'Ich habe meinen Hausschlüssel verloren. Wenn ich ihn nicht finde, muss ich auf der Straße schlafen.', []],
        ['marcos', 'Vamos a pensar como detectives. ¿Dónde estuviste esta tarde?', 'Lass uns wie Detektive denken. Wo warst du heute Nachmittag?', []],
        ['ines', 'Primero fui al mercado, luego tomé un café en tu terraza y después volví a casa.', 'Zuerst war ich auf dem Markt, dann habe ich auf deiner Terrasse einen Kaffee getrunken und danach bin ich nach Hause gegangen.', []],
        ['marcos', 'En mi terraza… Mientras tomabas el café, ¿dejaste el bolso abierto en la mesa?', 'Auf meiner Terrasse … Hast du, während du den Kaffee getrunken hast, deine Tasche offen auf dem Tisch gelassen?', [['emo', 'marcos', '!']]],
        ['ines', 'Puede ser. Hacía calor y estaba leyendo… ¿Por qué lo preguntas?', 'Kann sein. Es war heiß und ich habe gelesen … Warum fragst du?', []]
      ] },
      { bg: 'salon', cast: [['ines', 110, 3], ['marcos', 170, 1], ['capitan', 240, 1]], items: [['jaula', 240]], lines: [
        ['marcos', 'Porque tengo un sospechoso. Te presento a Capitán.', 'Weil ich einen Verdächtigen habe. Darf ich vorstellen: Capitán.', [['face', 'marcos', 3]]],
        ['capitan', '¡Hola, guapa! ¡Hola, guapa!', 'Hallo, Hübsche! Hallo, Hübsche!', [['emo', 'capitan', '♪']]],
        ['ines', '¿Un loro? ¿Me estás diciendo que un loro me ha robado la llave?', 'Ein Papagei? Willst du mir sagen, dass ein Papagei meinen Schlüssel geklaut hat?', [['emo', 'ines', '?']]],
        ['marcos', 'A Capitán le encantan las cosas que brillan. Mira lo que tiene en su jaula…', 'Capitán liebt Dinge, die glänzen. Schau mal, was er in seinem Käfig hat …', [['show', 'llave', 222], ['to', 'marcos', 195]]],
        ['ines', '¡Mi llave! Y también un anillo, dos monedas y… ¿unas gafas?', 'Mein Schlüssel! Und auch ein Ring, zwei Münzen und … eine Brille?', [['emo', 'ines', '!']]],
        ['marcos', '¡Así que ahí estaban mis gafas! Llevo una semana buscándolas.', 'Da war also meine Brille! Ich suche sie seit einer Woche.', [['face', 'marcos', 1]]],
        ['capitan', '¡Misterio resuelto! ¡Misterio resuelto!', 'Rätsel gelöst! Rätsel gelöst!', [['emo', 'capitan', '!']]]
      ] }
    ],
    q: [
      ['¿Qué ha perdido Inés?', 'Was hat Inés verloren?', ['La llave de su casa.', 'Su bolso.', 'Sus gafas.']],
      ['¿Qué hizo Inés en la terraza de Marcos?', 'Was hat Inés auf Marcos\' Terrasse gemacht?', ['Tomó un café y leyó.', 'Compró fruta.', 'Habló con Capitán.']],
      ['¿Quién tenía la llave?', 'Wer hatte den Schlüssel?', ['El loro de Marcos.', 'Un camarero.', 'Una vecina del mercado.']],
      ['¿Qué más encuentra Marcos en la jaula?', 'Was findet Marcos noch im Käfig?', ['Sus gafas.', 'Su cartera.', 'Su móvil.']]
    ],
    alvaro: ['«La llave perdida» es mi comedia favorita. ¡Capitán es el mejor actor del barrio!', '„Der verlorene Schlüssel" ist meine Lieblingskomödie. Capitán ist der beste Schauspieler im Viertel!']
  },
  {
    id: 'f-playa', lvl: 'B1', title: 'Verano en la playa', titleDe: 'Sommer am Strand', genre: 'Drama', genreDe: 'Drama', col: '#2f9aa8', icon: 'sol',
    es: [['Dos amigas de la infancia se encuentran después de doce años.', 'Zwei Freundinnen aus Kindertagen treffen sich nach zwölf Jahren wieder.'], ['Hay cosas que nunca se dijeron.', 'Es gibt Dinge, die sie sich nie gesagt haben.']],
    cast: {
      nuria: { name: 'Nuria', look: { skin: SKIN[2], hair: HAIR.black, hairStyle: 'long', top: '#e886a8', pants: '#efeae0' }, voice: { pitch: 1.15, female: true } },
      bea: { name: 'Bea', look: { skin: SKIN[0], hair: HAIR.blond, hairStyle: 'bob', top: '#2f9aa8', skirt: '#efeae0' }, voice: { pitch: 1.05, female: true } }
    },
    scenes: [
      { bg: 'playa', cast: [['nuria', 110, 3]], lines: [
        ['nuria', '¿Bea? ¿Eres tú? ¡No me lo puedo creer!', 'Bea? Bist du das? Ich kann es nicht glauben!', [['in', 'bea', 200], ['face', 'bea', 1], ['emo', 'nuria', '!']]],
        ['bea', '¡Nuria! ¡Cuánto tiempo! Por lo menos diez años, ¿no?', 'Nuria! Wie lange ist das her! Mindestens zehn Jahre, oder?', [['emo', 'bea', '♥']]],
        ['nuria', 'Doce. La última vez que nos vimos teníamos dieciocho años.', 'Zwölf. Als wir uns das letzte Mal gesehen haben, waren wir achtzehn.', [['to', 'nuria', 140]]],
        ['bea', 'Cuando éramos pequeñas, veníamos a esta playa todos los veranos. ¿Te acuerdas?', 'Als wir klein waren, sind wir jeden Sommer an diesen Strand gekommen. Weißt du noch?', [['face', 'bea', 0]]],
        ['nuria', 'Claro. Hacíamos castillos de arena y comíamos helado de fresa hasta las nueve.', 'Natürlich. Wir haben Sandburgen gebaut und bis neun Uhr Erdbeereis gegessen.', [['show', 'castillo', 70]]],
        ['bea', 'Y una noche prometimos que siempre seríamos amigas…', 'Und eines Nachts haben wir versprochen, dass wir immer Freundinnen bleiben …', [['emo', 'bea', '…']]],
        ['nuria', 'Sí… Y luego te fuiste a Londres y no me escribiste nunca.', 'Ja … Und dann bist du nach London gegangen und hast mir nie geschrieben.', [['face', 'nuria', 0]]],
        ['bea', 'Te escribí muchas cartas, pero nunca las envié. Me daba vergüenza; pensaba que ya no te importaba.', 'Ich habe dir viele Briefe geschrieben, aber nie abgeschickt. Ich habe mich geschämt; ich dachte, ich bin dir nicht mehr wichtig.', [['face', 'bea', 1]]],
        ['nuria', '¿Vergüenza? Yo te esperé todo el verano. Pensaba que estabas enfadada conmigo.', 'Geschämt? Ich habe den ganzen Sommer auf dich gewartet. Ich dachte, du bist sauer auf mich.', [['face', 'nuria', 3]]]
      ] },
      { bg: 'playaTarde', cast: [['nuria', 140, 3], ['bea', 190, 1]], items: [['castillo', 70]], lines: [
        ['bea', 'Qué tontas fuimos, ¿verdad? Perdimos doce años por no hablar.', 'Wie dumm wir waren, oder? Wir haben zwölf Jahre verloren, weil wir nicht geredet haben.', []],
        ['nuria', 'Pues no perdamos ni uno más. ¿Te apetece un helado de fresa?', 'Dann lass uns kein einziges mehr verlieren. Hast du Lust auf ein Erdbeereis?', [['emo', 'nuria', '♪']]],
        ['bea', 'Solo si hacemos un castillo de arena después.', 'Nur wenn wir danach eine Sandburg bauen.', []],
        ['nuria', 'Trato hecho. Ojalá que este verano no se acabe nunca.', 'Abgemacht. Hoffentlich geht dieser Sommer nie zu Ende.', [['emo', 'nuria', '♥'], ['emo', 'bea', '♥']]]
      ] }
    ],
    q: [
      ['¿Cuántos años hace que no se ven Nuria y Bea?', 'Wie viele Jahre haben sich Nuria und Bea nicht gesehen?', ['Doce.', 'Diez.', 'Dieciocho.']],
      ['¿Qué hacían en la playa cuando eran pequeñas?', 'Was haben sie als Kinder am Strand gemacht?', ['Hacían castillos de arena y comían helado.', 'Nadaban hasta Londres.', 'Trabajaban en un bar.']],
      ['¿Por qué Bea nunca envió sus cartas?', 'Warum hat Bea ihre Briefe nie abgeschickt?', ['Porque le daba vergüenza.', 'Porque no tenía dinero.', 'Porque estaba enfadada con Nuria.']]
    ],
    alvaro: ['«Verano en la playa» me hizo llorar un poco. Hay que hablar con los amigos, ¿verdad?', '„Sommer am Strand" hat mich ein bisschen zum Weinen gebracht. Man muss mit seinen Freunden reden, oder?']
  },
  {
    id: 'f-cine', lvl: 'B2', title: 'El último cine', titleDe: 'Das letzte Kino', genre: 'Drama', genreDe: 'Drama', col: '#7a2a2a', icon: 'proyector',
    es: [['Don Fermín va a cerrar su viejo cine.', 'Don Fermín will sein altes Kino schließen.'], ['Su joven vecina Leire tiene un plan para salvarlo.', 'Seine junge Nachbarin Leire hat einen Plan, um es zu retten.']],
    cast: {
      fermin: { name: 'Don Fermín', look: { skin: SKIN[0], hair: HAIR.gray, hairStyle: 'side', top: '#5a4a3a', pants: '#3a3a44', vest: '#7a2a2a', glasses: true }, voice: { pitch: 0.8 } },
      leire: { name: 'Leire', look: { skin: SKIN[1], hair: HAIR.chestnut, hairStyle: 'pony', top: '#2f7a52', pants: '#2f3348' }, voice: { pitch: 1.15, female: true } }
    },
    scenes: [
      { bg: 'sala', cast: [['fermin', 150, 2]], lines: [
        ['fermin', 'Cuarenta y dos años abriendo esta puerta cada tarde, y el domingo la cerraré por última vez.', 'Zweiundvierzig Jahre lang habe ich diese Tür jeden Nachmittag geöffnet, und am Sonntag schließe ich sie zum letzten Mal.', []],
        ['leire', 'Don Fermín, no puede cerrar. Este cine es el corazón del barrio.', 'Don Fermín, Sie können nicht schließen. Dieses Kino ist das Herz des Viertels.', [['in', 'leire', 220], ['face', 'fermin', 3]]],
        ['fermin', 'Ojalá fuera tan sencillo, hija. Anoche vendimos once entradas. Once. Con eso no pago ni la luz.', 'Wenn es nur so einfach wäre, Kind. Gestern Abend haben wir elf Karten verkauft. Elf. Damit bezahle ich nicht einmal den Strom.', []],
        ['leire', 'Porque la gente no sabe que existe. Si hiciéramos algo especial, vendría todo el mundo.', 'Weil die Leute nicht wissen, dass es das gibt. Wenn wir etwas Besonderes machten, käme jeder.', [['emo', 'leire', '!']]],
        ['fermin', '¿Algo especial? Hoy en día la gente prefiere ver películas en el sofá, con el móvil en la mano.', 'Etwas Besonderes? Heutzutage schauen die Leute Filme lieber auf dem Sofa, mit dem Handy in der Hand.', []],
        ['leire', 'No todo el mundo. A mí me encanta ver una película a oscuras, rodeada de desconocidos que ríen y lloran conmigo.', 'Nicht jeder. Ich liebe es, einen Film im Dunkeln zu sehen, umgeben von Fremden, die mit mir lachen und weinen.', [['emo', 'leire', '♥']]]
      ] },
      { bg: 'calle', cast: [['leire', 130, 3], ['fermin', 190, 1]], lines: [
        ['leire', 'He hablado con los vecinos. La panadería nos regala las palomitas y la escuela de música tocará antes de cada sesión.', 'Ich habe mit den Nachbarn gesprochen. Die Bäckerei schenkt uns das Popcorn, und die Musikschule spielt vor jeder Vorstellung.', []],
        ['fermin', '¿Y qué películas vamos a poner, si se puede saber?', 'Und welche Filme zeigen wir, wenn man fragen darf?', [['emo', 'fermin', '?']]],
        ['leire', 'Las que usted elija. Un festival de cine de barrio, con entrada gratis para los niños.', 'Die Sie aussuchen. Ein Kinofestival des Viertels, mit freiem Eintritt für Kinder.', []],
        ['fermin', 'Estás loca… Aunque, pensándolo bien, mi padre hacía algo parecido en los años sesenta.', 'Du bist verrückt … Obwohl, wenn ich es mir recht überlege, hat mein Vater in den Sechzigern etwas Ähnliches gemacht.', [['emo', 'fermin', '…']]]
      ] },
      { bg: 'salaLlena', cast: [['leire', 130, 3], ['fermin', 180, 1]], lines: [
        ['leire', '¿Lo ve? No queda ni una butaca libre.', 'Sehen Sie? Es ist kein einziger Platz mehr frei.', [['emo', 'leire', '!']]],
        ['fermin', 'Si me lo hubieran dicho hace una semana, no me lo habría creído. Gracias, Leire.', 'Hätte man mir das vor einer Woche gesagt, hätte ich es nicht geglaubt. Danke, Leire.', [['emo', 'fermin', '♥']]],
        ['leire', 'Gracias a usted, por no rendirse. ¡Que empiece la función!', 'Ich danke Ihnen, dass Sie nicht aufgegeben haben. Die Vorstellung kann beginnen!', [['face', 'leire', 2], ['face', 'fermin', 2]]]
      ] }
    ],
    q: [
      ['¿Por qué quiere cerrar el cine don Fermín?', 'Warum will Don Fermín das Kino schließen?', ['Porque vende muy pocas entradas.', 'Porque está enfermo.', 'Porque se va a vivir al campo.']],
      ['¿Qué propone Leire?', 'Was schlägt Leire vor?', ['Organizar un festival de cine de barrio.', 'Vender el cine a una empresa.', 'Poner las películas en internet.']],
      ['¿Qué hacía el padre de don Fermín en los años sesenta?', 'Was hat Don Fermíns Vater in den Sechzigern gemacht?', ['Algo parecido a un festival.', 'Vendía palomitas en la calle.', 'Trabajaba en una panadería.']],
      ['¿Cómo termina la película?', 'Wie endet der Film?', ['La sala está llena.', 'El cine cierra para siempre.', 'Leire se va del barrio.']]
    ],
    alvaro: ['«El último cine» me recuerda a nuestro Cine Avenida. Ojalá no cierre nunca.', '„Das letzte Kino" erinnert mich an unser Cine Avenida. Hoffentlich schließt es nie.']
  },
  {
    id: 'f-carta', lvl: 'B2', title: 'La carta sin remitente', titleDe: 'Der Brief ohne Absender', genre: 'Misterio', genreDe: 'Mystery', col: '#6a4f94', icon: 'carta',
    es: [['Un cartero encuentra una carta de hace cuarenta años.', 'Ein Briefträger findet einen vierzig Jahre alten Brief.'], ['¿Llega tarde, o justo a tiempo?', 'Kommt er zu spät – oder gerade rechtzeitig?']],
    cast: {
      mateo: { name: 'Mateo', look: { skin: SKIN[2], hair: HAIR.black, hairStyle: 'short', top: '#e3b13c', pants: '#2f4a7a' }, voice: { pitch: 1.0 } },
      amparo: { name: 'Amparo', look: { skin: SKIN[0], hair: HAIR.white, hairStyle: 'bun', top: '#6a4f94', skirt: '#3a3a4a', scarf: '#c9a24a' }, voice: { pitch: 0.95, female: true } }
    },
    scenes: [
      { bg: 'calle', cast: [['amparo', 190, 0]], lines: [
        ['mateo', 'Disculpe, ¿es usted Amparo Ruiz? Traigo una carta para usted… aunque es un poco rara.', 'Entschuldigen Sie, sind Sie Amparo Ruiz? Ich habe einen Brief für Sie … obwohl er etwas seltsam ist.', [['in', 'mateo', 130], ['show', 'carta', 160], ['face', 'amparo', 1]]],
        ['amparo', '¿Rara? ¿Por qué lo dice?', 'Seltsam? Warum sagen Sie das?', [['emo', 'amparo', '?']]],
        ['mateo', 'Porque el sello es de 1984. La encontramos ayer detrás de un mueble viejo de la oficina de correos.', 'Weil die Briefmarke von 1984 ist. Wir haben ihn gestern hinter einem alten Möbelstück im Postamt gefunden.', []],
        ['amparo', 'Cuarenta años perdida… No tiene remitente, pero esta letra la reconocería en cualquier parte.', 'Vierzig Jahre verschollen … Er hat keinen Absender, aber diese Handschrift würde ich überall erkennen.', [['hide', 'carta'], ['emo', 'amparo', '…']]]
      ] },
      { bg: 'salon', cast: [['amparo', 130, 3], ['mateo', 200, 1]], items: [['carta', 165]], lines: [
        ['amparo', 'Siéntese, por favor. Es de Julián. Fuimos novios cuando yo tenía veintidós años.', 'Setzen Sie sich bitte. Er ist von Julián. Wir waren ein Paar, als ich zweiundzwanzig war.', []],
        ['mateo', '¿Y qué le dice, si no es indiscreción?', 'Und was schreibt er Ihnen, wenn ich fragen darf?', []],
        ['amparo', 'Que me esperaría en la estación el sábado, que quería que nos fuéramos juntos a Buenos Aires.', 'Dass er am Samstag am Bahnhof auf mich warten würde, dass er wollte, dass wir zusammen nach Buenos Aires gehen.', []],
        ['mateo', '¿Y usted no fue porque nunca recibió la carta…?', 'Und Sie sind nicht hingegangen, weil Sie den Brief nie bekommen haben …?', [['emo', 'mateo', '!']]],
        ['amparo', 'Exacto. Pensé que se había marchado sin despedirse. Durante años no quise saber nada de él.', 'Genau. Ich dachte, er sei ohne Abschied fortgegangen. Jahrelang wollte ich nichts von ihm wissen.', [['face', 'amparo', 0]]],
        ['mateo', 'Quizás todavía estemos a tiempo. Hoy en día se encuentra a casi cualquier persona por internet.', 'Vielleicht ist es noch nicht zu spät. Heutzutage findet man fast jeden im Internet.', []]
      ] },
      { bg: 'salon', cast: [['amparo', 130, 3], ['mateo', 200, 1]], lines: [
        ['mateo', 'Lo he encontrado. Julián vive en Buenos Aires… y nunca se casó.', 'Ich habe ihn gefunden. Julián lebt in Buenos Aires … und hat nie geheiratet.', [['emo', 'mateo', '!']]],
        ['amparo', 'Si esa carta hubiera llegado a tiempo, mi vida habría sido muy distinta. Pero no me arrepiento de nada.', 'Wäre dieser Brief rechtzeitig angekommen, wäre mein Leben ganz anders verlaufen. Aber ich bereue nichts.', []],
        ['mateo', 'Entonces, ¿le escribo de su parte?', 'Soll ich ihm dann in Ihrem Namen schreiben?', []],
        ['amparo', 'No, hijo. Esta vez la carta la escribo yo… y la llevas tú a correos en persona, por si acaso.', 'Nein, mein Junge. Diesmal schreibe ich den Brief … und du bringst ihn persönlich zur Post, sicherheitshalber.', [['show', 'carta', 165], ['emo', 'amparo', '♪']]]
      ] }
    ],
    q: [
      ['¿De qué año es el sello de la carta?', 'Aus welchem Jahr ist die Briefmarke?', ['De 1984.', 'De 1994.', 'De 2004.']],
      ['¿Quién escribió la carta?', 'Wer hat den Brief geschrieben?', ['Julián, el antiguo novio de Amparo.', 'Mateo, el cartero.', 'El hermano de Amparo.']],
      ['¿Qué le proponía Julián en la carta?', 'Was hat Julián ihr im Brief vorgeschlagen?', ['Irse juntos a Buenos Aires.', 'Casarse en la estación.', 'Escribirse cartas cada semana.']],
      ['¿Qué decide hacer Amparo al final?', 'Was beschließt Amparo am Ende?', ['Escribir ella una carta a Julián.', 'Olvidar a Julián para siempre.', 'Viajar sola a Buenos Aires.']]
    ],
    alvaro: ['«La carta sin remitente» es la mejor película de la cartelera. ¡Qué final!', '„Der Brief ohne Absender" ist der beste Film im Programm. Was für ein Ende!']
  }
];
const filmById = id => FILMS.find(f => f.id === id) || null;
// Vorstellungen: drei Uhrzeiten pro Film (volle, halbe und Viertelstunden)
const FILM_TIMES = [[[17, 0], [19, 30], [22, 0]], [[16, 30], [19, 0], [21, 45]], [[18, 15], [20, 30], [22, 30]]];
const filmTimes = f => FILM_TIMES[Math.max(0, FILMS.indexOf(f)) % 3];
// Taquilla: Sitzplan 6 Reihen × 10 Plätze, belegte Plätze je Vorstellung fest
const SEAT_ROWS = 6, SEAT_COLS = 10;
function seatTaken(fid, ti, row, seat) { return hash2(row * 13 + seat, Math.max(0, FILMS.findIndex(f => f.id === fid)) * 7 + ti, 77) < 0.38; }
// Bar im Kino (Preise in Cent)
const CINE_SNACKS = [
  { id: 'pequenas', es: 'unas palomitas pequeñas', name: 'Palomitas pequeñas', de: 'kleines Popcorn', c: 250 },
  { id: 'grandes', es: 'unas palomitas grandes', name: 'Palomitas grandes', de: 'großes Popcorn', c: 350 },
  { id: 'refresco', es: 'un refresco', name: 'Refresco', de: 'eine Limo', c: 200 },
  { id: 'agua', es: 'una botella de agua', name: 'Agua', de: 'eine Flasche Wasser', c: 120 }
];
