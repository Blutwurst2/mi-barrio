'use strict';
// =====================================================================
// Musik in der Bibliothek
// SONGS: vollständige Liedtexte mit Zeilenübersetzung – nur eigene Lieder
//        (erfundene Bands aus dem Viertel) und gemeinfreie Volkslieder/Gedichte.
// SONG_CARDS: Infokarten zu bekannten Liedern – ohne Liedtext (Urheberrecht);
//        den Text fügt man selbst ein, er bleibt nur auf dem Gerät.
// p: Strophen → Zeilen [spanisch, deutsch] · cho: Strophen, die Refrain sind
// =====================================================================
const SONG_TABS = [
  ['barrio', 'Del barrio', 'Bands aus dem Viertel'],
  ['trad', 'Tradicionales', 'Volkslieder & Gedichte'],
  ['famosas', 'Famosas', 'Bekannte Lieder'],
  ['mias', 'Mis canciones', 'Deine Liedtexte']
];
const SONGS = (() => {
  const plazaCho = [
    ['¡Ay, qué bonita es la vida en mi barrio!', 'Ach, wie schön ist das Leben in meinem Viertel!'],
    ['No hace falta dinero, no hace falta horario.', 'Man braucht kein Geld, man braucht keinen Zeitplan.'],
    ['Un café con los vecinos, un saludo, un abrazo,', 'Ein Kaffee mit den Nachbarn, ein Gruß, eine Umarmung,'],
    ['¡y la plaza baila conmigo paso a paso!', 'und die Plaza tanzt mit mir, Schritt für Schritt!']
  ];
  const barrioCho = [
    ['To\' el barrio en la plaza, to\' el mundo a bailar,', 'Das ganze Viertel auf der Plaza, alle Welt zum Tanzen,'],
    ['pa\' la fuente, pa\' la calle, nadie se quiere acostar.', 'zum Brunnen, auf die Straße – niemand will ins Bett.'],
    ['Mueve, mueve, que la noche es pa\' gozar,', 'Beweg dich, beweg dich, die Nacht ist zum Genießen da,'],
    ['¡to\' el barrio, to\' el barrio, nadie para de bailar!', 'das ganze Viertel, das ganze Viertel – niemand hört auf zu tanzen!']
  ];
  const rosaCho = [
    ['Hay amores que no se van,', 'Es gibt Lieben, die nicht vergehen,'],
    ['que se quedan en un banco, en un trozo de pan,', 'die auf einer Bank bleiben, in einem Stück Brot,'],
    ['hay amores que vuelven a volar', 'es gibt Lieben, die wieder fliegen,'],
    ['cada mañana sobre la fuente de la plaza.', 'jeden Morgen über dem Brunnen auf der Plaza.']
  ];
  const coloresCho = [
    ['Y por eso los grandes amores de muchos colores me gustan a mí,', 'Und darum gefallen mir die großen Lieben in vielen Farben,'],
    ['y por eso los grandes amores de muchos colores me gustan a mí.', 'und darum gefallen mir die großen Lieben in vielen Farben.']
  ];
  return [
    // ---------------- Bands aus dem Viertel (eigene Lieder) ----------------
    {
      id: 's-plaza', src: 'barrio', lvl: 'A2', title: 'Sábado en la plaza', titleDe: 'Samstag auf der Plaza', artist: 'Orquesta La Fuente', genre: 'Salsa', col: '#c9822a',
      info: [['La Orquesta La Fuente es una banda del barrio.', 'Das Orquesta La Fuente ist eine Band aus dem Viertel.'], ['Toca salsa: música del Caribe con trompetas, piano y tambores.', 'Sie spielt Salsa: Musik aus der Karibik mit Trompeten, Klavier und Trommeln.'], ['En la salsa, un coro repite el estribillo.', 'Im Salsa wiederholt ein Chor den Refrain.']],
      p: [
        [['El sábado en la plaza, la tarde huele a café,', 'Am Samstag auf der Plaza riecht der Nachmittag nach Kaffee,'], ['Marta canta en la barra, Ernesto mueve el pie.', 'Marta singt an der Theke, Ernesto wippt mit dem Fuß.'], ['Las palomas en la fuente, los niños con el balón,', 'Die Tauben am Brunnen, die Kinder mit dem Ball,'], ['y todo el barrio canta la misma canción.', 'und das ganze Viertel singt dasselbe Lied.']],
        plazaCho,
        [['Rosa da pan a las palomas, Leo corre detrás,', 'Rosa gibt den Tauben Brot, Leo rennt hinterher,'], ['Paco sale del súper con un melón de más.', 'Paco kommt aus dem Supermarkt mit einer Melone zu viel.'], ['Carmen lee en un banco, Lucía toca el tambor,', 'Carmen liest auf einer Bank, Lucía spielt die Trommel,'], ['y el sol se va despacio, pintando todo de color.', 'und die Sonne geht langsam unter und malt alles bunt an.']],
        plazaCho,
        [['Y cuando llega la noche y se encienden las farolas,', 'Und wenn die Nacht kommt und die Laternen angehen,'], ['nadie quiere irse a casa, nadie se queda a solas.', 'will niemand nach Hause gehen, niemand bleibt allein.'], ['¡Que siga la música, que siga la fiesta,', 'Die Musik soll weitergehen, die Party soll weitergehen,'], ['que mi barrio no duerme y nunca se acuesta!', 'denn mein Viertel schläft nicht und geht nie ins Bett!']]
      ],
      cho: [1, 3],
      q: [
        ['¿Dónde canta Marta?', 'Wo singt Marta?', ['En la barra.', 'En la fuente.', 'En el supermercado.']],
        ['Completa: «Un café con los…, un saludo, un abrazo».', 'Ergänze die Zeile aus dem Refrain.', ['vecinos', 'turistas', 'perros']],
        ['¿Qué pasa cuando llega la noche?', 'Was passiert, wenn die Nacht kommt?', ['Nadie quiere irse a casa.', 'Todos se van a dormir.', 'Cierran la plaza.']]
      ]
    },
    {
      id: 's-barrio', src: 'barrio', lvl: 'B1', title: 'To\' el barrio', titleDe: 'Das ganze Viertel', artist: 'MC Lunes', genre: 'Reguetón', col: '#6a4f94',
      info: [['MC Lunes es un rapero de la Calle de las Flores.', 'MC Lunes ist ein Rapper aus der Calle de las Flores.'], ['En el reguetón se habla como en la calle.', 'Im Reggaeton spricht man wie auf der Straße.'], ['«Pa\'» es «para», «to\'» es «todo» y «na\'» es «nada».', '„Pa\'" ist „para", „to\'" ist „todo" und „na\'" ist „nada".'], ['Muchas palabras terminan en «-ao» en lugar de «-ado», por ejemplo «enamorao».', 'Viele Wörter enden auf „-ao" statt „-ado", zum Beispiel „enamorao".']],
      p: [
        [['¡Dale! MC Lunes, desde la Calle de las Flores pa\'l mundo entero.', 'Los geht\'s! MC Lunes, aus der Calle de las Flores für die ganze Welt.']],
        [['Es viernes por la noche y el barrio \'tá encendío,', 'Es ist Freitagnacht und das Viertel ist in Fahrt (wörtlich: angezündet),'], ['la luna sobre la fuente, el calor no se ha ido.', 'der Mond über dem Brunnen, die Hitze ist noch nicht weg.'], ['Bajé del tercero sin pensar en na\',', 'Ich bin aus dem dritten Stock runter, ohne an irgendwas zu denken,'], ['porque cuando suena el ritmo, nadie se queda atrás.', 'denn wenn der Rhythmus läuft, bleibt niemand zurück.']],
        barrioCho,
        [['Tú \'tás en la esquina, yo te miro y tú a mí,', 'Du stehst an der Ecke, ich schaue dich an und du mich,'], ['llevo una semana enamorao, no sé qué hacer sin ti.', 'ich bin seit einer Woche verliebt, ich weiß nicht, was ich ohne dich machen soll.'], ['No tengo carro ni dinero, solo tengo este flow,', 'Ich habe weder Auto noch Geld, ich habe nur diesen Flow,'], ['pero si me das la mano, el barrio te lo enseño yo.', 'aber wenn du mir die Hand gibst, zeige ich dir das Viertel.']],
        barrioCho,
        [['Y si mañana Rosa dice que hicimos mucho ruido,', 'Und wenn Rosa morgen sagt, dass wir viel Lärm gemacht haben,'], ['le pedimos perdón… ¡pero qué bien lo hemos vivío!', 'bitten wir sie um Verzeihung … aber was für eine schöne Zeit wir hatten!']]
      ],
      cho: [2, 4],
      q: [
        ['¿Qué día es en la canción?', 'Welcher Tag ist im Lied?', ['El viernes.', 'El sábado.', 'El domingo.']],
        ['¿Qué significa «to\' el barrio»?', 'Was bedeutet „to\' el barrio"?', ['Todo el barrio.', 'Toda la noche.', 'Tu barrio.']],
        ['¿Qué tiene el cantante?', 'Was hat der Sänger?', ['Solo su flow.', 'Un carro y mucho dinero.', 'Una casa en la playa.']]
      ]
    },
    {
      id: 's-rosa', src: 'barrio', lvl: 'B1', title: 'Canción para Rosa', titleDe: 'Lied für Rosa', artist: 'Lucía Ríos', genre: 'Balada', col: '#2f7a8f',
      info: [['Lucía, la estudiante de la biblioteca, escribió esta balada.', 'Lucía, die Studentin aus der Bibliothek, hat diese Ballade geschrieben.'], ['Cuenta la historia de Rosa y Antonio.', 'Sie erzählt die Geschichte von Rosa und Antonio.'], ['La historia completa está en la estantería B2: «Las palomas de Rosa».', 'Die ganze Geschichte steht im Regal B2: „Las palomas de Rosa".']],
      p: [
        [['Cada mañana, en el banco de siempre,', 'Jeden Morgen, auf der gewohnten Bank,'], ['Rosa da de comer a las palomas,', 'füttert Rosa die Tauben,'], ['les habla bajito, como a viejos amigos,', 'sie spricht leise mit ihnen wie mit alten Freunden,'], ['y todas se llaman igual: Paloma.', 'und alle heißen gleich: Paloma.']],
        rosaCho,
        [['Antonio era cartero, tímido y callado,', 'Antonio war Briefträger, schüchtern und still,'], ['les dejaba a las palomas migas en el suelo.', 'er streute den Tauben Krümel auf den Boden.'], ['Un día compartieron el banco y el bocadillo,', 'Eines Tages teilten sie sich die Bank und das Brötchen,'], ['y hoy Antonio la mira desde el cielo.', 'und heute schaut Antonio vom Himmel auf sie herab.']],
        rosaCho,
        [['Leo le tira de la mano: «¡Abuela, mira, los pájaros del abuelo!»', 'Leo zieht sie an der Hand: „Oma, schau, Opas Vögel!"'], ['Y Rosa sonríe, porque sabe que no está sola.', 'Und Rosa lächelt, weil sie weiß, dass sie nicht allein ist.']],
        rosaCho
      ],
      cho: [1, 3, 5],
      q: [
        ['¿Cómo se llaman todas las palomas?', 'Wie heißen alle Tauben?', ['Paloma.', 'Rosa.', 'Lunes.']],
        ['¿Qué era Antonio?', 'Was war Antonio von Beruf?', ['Cartero.', 'Camarero.', 'Bibliotecario.']],
        ['Completa: «Hay amores que no se…».', 'Ergänze die erste Zeile des Refrains.', ['van', 'comen', 'leen']]
      ]
    },
    // ---------------- Volkslieder und Gedichte (gemeinfrei) ----------------
    {
      id: 't-arroz', src: 'trad', lvl: 'A1', title: 'Arroz con leche', titleDe: 'Milchreis', artist: 'Tradicional', genre: 'Canción infantil', col: '#4f8f4a',
      info: [['Es una canción infantil muy antigua de España.', 'Es ist ein sehr altes Kinderlied aus Spanien.'], ['Los niños la cantan en un círculo.', 'Die Kinder singen es im Kreis.'], ['Con «con esta sí, con esta no», un niño señala a otro.', 'Bei „con esta sí, con esta no" zeigt ein Kind auf ein anderes.'], ['La idea de la mujer en la canción es muy antigua; hoy hay muchas versiones nuevas.', 'Das Frauenbild im Lied ist sehr alt; heute gibt es viele neue Versionen.']],
      p: [
        [['Arroz con leche, me quiero casar', 'Milchreis, ich möchte heiraten'], ['con una señorita de San Nicolás,', 'ein Fräulein aus San Nicolás,'], ['que sepa coser, que sepa bordar,', 'das nähen kann, das sticken kann,'], ['que sepa abrir la puerta para ir a jugar.', 'das die Tür aufmachen kann, um spielen zu gehen.']],
        [['Con esta sí, con esta no,', 'Mit dieser ja, mit dieser nein,'], ['con esta señorita me caso yo.', 'dieses Fräulein heirate ich.']]
      ],
      cho: [1],
      q: [
        ['¿De dónde es la señorita?', 'Woher ist das Fräulein?', ['De San Nicolás.', 'De Madrid.', 'Del barrio.']],
        ['¿Qué tiene que saber hacer?', 'Was soll sie können?', ['Coser y bordar.', 'Cocinar y cantar.', 'Leer y escribir.']],
        ['Completa: «Arroz con…, me quiero casar».', 'Ergänze die erste Zeile.', ['leche', 'pollo', 'tomate']]
      ]
    },
    {
      id: 't-pollitos', src: 'trad', lvl: 'A1', title: 'Los pollitos dicen', titleDe: 'Die Küken sagen', artist: 'Tradicional', genre: 'Canción infantil', col: '#4f8f4a',
      info: [['Es una de las canciones infantiles más famosas de Latinoamérica.', 'Es ist eines der bekanntesten Kinderlieder Lateinamerikas.'], ['En español, los animales también hablan: el pollito dice «pío», el perro dice «guau» y el gato dice «miau».', 'Auf Spanisch „sprechen" Tiere auch: Das Küken sagt „pío", der Hund „guau" und die Katze „miau".']],
      p: [
        [['Los pollitos dicen «pío, pío, pío»', 'Die Küken sagen „piep, piep, piep",'], ['cuando tienen hambre, cuando tienen frío.', 'wenn sie Hunger haben, wenn ihnen kalt ist.']],
        [['La gallina busca el maíz y el trigo,', 'Die Henne sucht den Mais und den Weizen,'], ['les da la comida y les presta abrigo.', 'sie gibt ihnen Futter und hält sie warm.']],
        [['Bajo sus dos alas, acurrucaditos,', 'Unter ihren beiden Flügeln, eng angekuschelt,'], ['duermen los pollitos hasta el otro día.', 'schlafen die Küken bis zum nächsten Tag.']]
      ],
      cho: [],
      q: [
        ['¿Qué dicen los pollitos?', 'Was sagen die Küken?', ['«Pío, pío, pío».', '«Miau, miau».', '«Guau, guau».']],
        ['¿Cuándo lo dicen?', 'Wann sagen sie es?', ['Cuando tienen hambre o frío.', 'Cuando están contentos.', 'Cuando ven el sol.']],
        ['¿Dónde duermen los pollitos?', 'Wo schlafen die Küken?', ['Bajo las alas de la gallina.', 'En un árbol.', 'En la cocina.']]
      ]
    },
    {
      id: 't-colores', src: 'trad', lvl: 'A2', title: 'De colores', titleDe: 'In bunten Farben', artist: 'Tradicional', genre: 'Canción popular', col: '#2f7a8f',
      info: [['Es una canción popular de España.', 'Es ist ein Volkslied aus Spanien.'], ['Hoy se canta mucho en México y en fiestas de toda Latinoamérica.', 'Heute singt man es viel in Mexiko und auf Festen in ganz Lateinamerika.'], ['Celebra la primavera, los colores y el amor.', 'Es feiert den Frühling, die Farben und die Liebe.']],
      p: [
        [['De colores, de colores se visten los campos en la primavera,', 'In Farben, in bunten Farben kleiden sich die Felder im Frühling,'], ['de colores, de colores son los pajaritos que vienen de afuera,', 'bunt, ganz bunt sind die Vögelchen, die von draußen kommen,'], ['de colores, de colores es el arco iris que vemos lucir.', 'bunt, ganz bunt ist der Regenbogen, den wir leuchten sehen.']],
        coloresCho,
        [['Canta el gallo, canta el gallo con el quiri, quiri, quiri, quiri, quiri,', 'Der Hahn kräht, der Hahn kräht mit Kikeriki,'], ['la gallina, la gallina con el cara, cara, cara, cara, cara,', 'die Henne, die Henne mit Gack-gack-gack,'], ['los polluelos, los polluelos con el pío, pío, pío, pío, pí.', 'die Küken, die Küken mit Piep-piep-piep.']],
        coloresCho
      ],
      cho: [1, 3],
      q: [
        ['¿Cuándo se visten de colores los campos?', 'Wann werden die Felder bunt?', ['En la primavera.', 'En el invierno.', 'En el otoño.']],
        ['Completa: «Canta el… con el quiri, quiri, quiri».', 'Ergänze die Zeile.', ['gallo', 'perro', 'gato']],
        ['¿Qué vemos lucir de colores?', 'Was sehen wir in bunten Farben leuchten?', ['El arco iris.', 'La luna.', 'El mar.']]
      ]
    },
    {
      id: 't-mananitas', src: 'trad', lvl: 'B1', title: 'Las mañanitas', titleDe: 'Das Morgenständchen', artist: 'Tradicional (México)', genre: 'Canción popular', col: '#c9822a',
      info: [['Es la canción de cumpleaños de México.', 'Es ist das Geburtstagslied Mexikos.'], ['Muchas veces se canta muy temprano por la mañana, a veces con mariachis.', 'Oft singt man es ganz früh am Morgen, manchmal mit Mariachis.'], ['«El día de tu santo» es el día de tu nombre.', '„El día de tu santo" ist dein Namenstag.']],
      p: [
        [['Estas son las mañanitas que cantaba el rey David,', 'Das ist das Morgenständchen, das König David sang,'], ['hoy por ser día de tu santo te las cantamos a ti.', 'weil heute dein Namenstag ist, singen wir es für dich.']],
        [['Despierta, mi bien, despierta, mira que ya amaneció,', 'Wach auf, mein Schatz, wach auf, sieh doch, es ist schon Tag geworden,'], ['ya los pajarillos cantan, la luna ya se metió.', 'die Vöglein singen schon, der Mond ist schon untergegangen.']],
        [['Qué linda está la mañana en que vengo a saludarte,', 'Wie schön ist der Morgen, an dem ich komme, um dich zu grüßen,'], ['venimos todos con gusto y placer a felicitarte.', 'wir kommen alle gern und mit Freude, um dir zu gratulieren.']],
        [['El día en que tú naciste nacieron todas las flores,', 'An dem Tag, an dem du geboren wurdest, wurden alle Blumen geboren,'], ['y en la pila del bautismo cantaron los ruiseñores.', 'und am Taufbecken sangen die Nachtigallen.']],
        [['Ya viene amaneciendo, ya la luz del día nos dio,', 'Es wird schon hell, das Tageslicht hat uns schon erreicht,'], ['levántate de mañana, mira que ya amaneció.', 'steh früh auf, sieh doch, es ist schon Tag geworden.']]
      ],
      cho: [1],
      q: [
        ['¿Quién cantaba las mañanitas?', 'Wer sang das Morgenständchen?', ['El rey David.', 'Los ruiseñores.', 'La luna.']],
        ['¿Qué hacen los pajarillos?', 'Was machen die Vöglein?', ['Cantan.', 'Duermen.', 'Comen.']],
        ['Completa: «Despierta, mi bien, despierta, mira que ya…».', 'Ergänze die Zeile.', ['amaneció', 'anocheció', 'se durmió']]
      ]
    },
    {
      id: 't-marti', src: 'trad', lvl: 'B2', title: 'Versos sencillos', titleDe: 'Einfache Verse (Auswahl)', artist: 'José Martí (1891)', genre: 'Poema', col: '#a8443a',
      info: [['José Martí fue un poeta cubano. Vivió de 1853 a 1895.', 'José Martí war ein kubanischer Dichter. Er lebte von 1853 bis 1895.'], ['Hoy es el héroe nacional de Cuba.', 'Heute ist er Kubas Nationalheld.'], ['Algunos de estos versos se cantan en la famosa canción «Guantanamera».', 'Einige dieser Verse singt man im berühmten Lied „Guantanamera".']],
      p: [
        [['Yo soy un hombre sincero', 'Ich bin ein aufrichtiger Mensch'], ['de donde crece la palma,', 'von dort, wo die Palme wächst,'], ['y antes de morirme quiero', 'und bevor ich sterbe, möchte ich'], ['echar mis versos del alma.', 'meine Verse aus der Seele hinausschicken.']],
        [['Mi verso es de un verde claro', 'Mein Vers ist von hellem Grün'], ['y de un carmín encendido:', 'und von leuchtendem Karminrot:'], ['mi verso es un ciervo herido', 'mein Vers ist ein verwundeter Hirsch,'], ['que busca en el monte amparo.', 'der im Bergwald Schutz sucht.']],
        [['Cultivo una rosa blanca', 'Ich pflege eine weiße Rose'], ['en julio como en enero,', 'im Juli wie im Januar,'], ['para el amigo sincero', 'für den aufrichtigen Freund,'], ['que me da su mano franca.', 'der mir offen seine Hand reicht.']],
        [['Y para el cruel que me arranca', 'Und für den Grausamen, der mir'], ['el corazón con que vivo,', 'das Herz herausreißt, mit dem ich lebe,'], ['cardo ni ortiga cultivo:', 'pflanze ich weder Distel noch Brennnessel:'], ['cultivo la rosa blanca.', 'ich pflege die weiße Rose.']],
        [['Con los pobres de la tierra', 'Mit den Armen dieser Erde'], ['quiero yo mi suerte echar:', 'will ich mein Schicksal teilen:'], ['el arroyo de la sierra', 'der Bach im Gebirge'], ['me complace más que el mar.', 'gefällt mir mehr als das Meer.']]
      ],
      cho: [],
      q: [
        ['¿De dónde es el poeta?', 'Woher ist der Dichter?', ['De donde crece la palma.', 'De una ciudad del norte.', 'De donde hay mucha nieve.']],
        ['¿Qué cultiva el poeta, también para el cruel?', 'Was pflegt der Dichter – auch für den Grausamen?', ['Una rosa blanca.', 'Cardos y ortigas.', 'Palmas verdes.']],
        ['¿Qué le gusta más que el mar?', 'Was gefällt ihm mehr als das Meer?', ['El arroyo de la sierra.', 'La gran ciudad.', 'El ciervo herido.']]
      ]
    }
  ];
})();
const songById = id => SONGS.find(s => s.id === id) || null;

// Bekannte Lieder: nur Infos und Einzelwörter, kein Liedtext
const SONG_CARDS = [
  {
    id: 'c-carnaval', title: 'La vida es un carnaval', artist: 'Celia Cruz', year: 1998, genre: 'Salsa', from: 'Cuba', col: '#c9822a',
    es: [['Es una canción para dar ánimo.', 'Es ist ein Lied, das Mut macht.'], ['La vida a veces es difícil, pero en lugar de llorar, la canción dice que es mejor cantar y celebrar.', 'Das Leben ist manchmal schwer, aber statt zu weinen, sagt das Lied, ist es besser zu singen und zu feiern.']],
    notes: [['Celia Cruz nació en La Habana, Cuba, en 1925 y murió en 2003.', 'Celia Cruz wurde 1925 in Havanna (Kuba) geboren und starb 2003.'], ['La llamaban «la Reina de la Salsa».', 'Man nannte sie „die Königin des Salsa".'], ['En sus conciertos siempre gritaba: «¡Azúcar!»', 'In ihren Konzerten rief sie immer: „Zucker!"']],
    words: [['la vida', 'das Leben'], ['el carnaval', 'der Karneval'], ['llorar', 'weinen'], ['cantar', 'singen'], ['sufrir', 'leiden'], ['la pena', 'der Kummer'], ['bello', 'schön'], ['azúcar', 'Zucker – Celias berühmter Ruf']]
  },
  {
    id: 'c-vivir', title: 'Vivir mi vida', artist: 'Marc Anthony', year: 2013, genre: 'Salsa', from: 'Estados Unidos (familia de Puerto Rico)', col: '#c9822a',
    es: [['Es una canción sobre la alegría de vivir.', 'Es ist ein Lied über die Lebensfreude.'], ['Aunque hay problemas, el cantante quiere reír, bailar y disfrutar del momento.', 'Obwohl es Probleme gibt, will der Sänger lachen, tanzen und den Moment genießen.']],
    notes: [['Marc Anthony nació en Nueva York y su familia es de Puerto Rico.', 'Marc Anthony wurde in New York geboren, seine Familie stammt aus Puerto Rico.'], ['La canción es una versión en salsa de «C\'est la vie», del cantante argelino Khaled.', 'Das Lied ist eine Salsa-Version von „C\'est la vie" des algerischen Sängers Khaled.']],
    words: [['vivir', 'leben'], ['reír', 'lachen'], ['bailar', 'tanzen'], ['gozar', 'genießen, Spaß haben'], ['el momento', 'der Moment'], ['el problema', 'das Problem'], ['seguir', 'weitermachen']]
  },
  {
    id: 'c-titi', title: 'Tití me preguntó', artist: 'Bad Bunny', year: 2022, genre: 'Reguetón', from: 'Puerto Rico', col: '#6a4f94',
    es: [['Su tía le pregunta si tiene muchas novias.', 'Seine Tante fragt ihn, ob er viele Freundinnen hat.'], ['Él contesta con mucho humor.', 'Er antwortet mit viel Humor.']],
    notes: [['En Puerto Rico, los niños llaman «tití» a su tía.', 'In Puerto Rico nennen Kinder ihre Tante „tití".'], ['La canción está en el disco «Un verano sin ti».', 'Das Lied ist auf dem Album „Un verano sin ti" (Ein Sommer ohne dich).']],
    words: [['tití', 'Tante (Puerto Rico)'], ['la tía', 'die Tante'], ['preguntar', 'fragen'], ['la novia', 'die Freundin'], ['muchas', 'viele'], ['la foto', 'das Foto'], ['el verano', 'der Sommer']]
  },
  {
    id: 'c-bonito', title: 'Me porto bonito', artist: 'Bad Bunny & Chencho Corleone', year: 2022, genre: 'Reguetón', from: 'Puerto Rico', col: '#6a4f94',
    es: [['Es una canción para ligar.', 'Es ist ein Lied zum Flirten.'], ['El cantante promete portarse bien… pero con mucho humor.', 'Der Sänger verspricht, sich gut zu benehmen … aber mit viel Augenzwinkern.']],
    notes: [['En el Caribe, «portarse bonito» significa «portarse bien».', 'In der Karibik bedeutet „portarse bonito" „sich gut benehmen".'], ['Bad Bunny canta con Chencho Corleone, también de Puerto Rico.', 'Bad Bunny singt mit Chencho Corleone, der auch aus Puerto Rico kommt.'], ['La canción también está en el disco «Un verano sin ti».', 'Auch dieses Lied ist auf dem Album „Un verano sin ti".']],
    words: [['portarse', 'sich benehmen'], ['me porto', 'ich benehme mich'], ['bonito', 'schön, hübsch'], ['la nena', 'das Mädchen (umgangssprachlich)'], ['bailar', 'tanzen'], ['la noche', 'die Nacht']]
  },
  {
    id: 'c-dtmf', title: 'DtMF', artist: 'Bad Bunny', year: 2025, genre: 'Pop latino', from: 'Puerto Rico', col: '#6a4f94',
    es: [['Es una canción nostálgica.', 'Es ist ein nostalgisches Lied.'], ['El cantante recuerda momentos bonitos con su familia y sus amigos, y piensa que debió tirar más fotos.', 'Der Sänger erinnert sich an schöne Momente mit Familie und Freunden und denkt, er hätte mehr Fotos machen sollen.']],
    notes: [['«DtMF» significa «Debí tirar más fotos». Así se llama también el disco.', '„DtMF" bedeutet „Ich hätte mehr Fotos machen sollen". So heißt auch das Album.'], ['En el Caribe se dice «tirar fotos»; en España, «hacer fotos».', 'In der Karibik sagt man „tirar fotos", in Spanien „hacer fotos".']],
    words: [['debí', 'ich hätte … sollen (von deber)'], ['tirar fotos', 'Fotos machen (Karibik)'], ['la foto', 'das Foto'], ['el recuerdo', 'die Erinnerung'], ['extrañar', 'vermissen (Lateinamerika)'], ['la familia', 'die Familie'], ['el momento', 'der Moment']]
  },
  {
    id: 'c-despacito', title: 'Despacito', artist: 'Luis Fonsi & Daddy Yankee', year: 2017, genre: 'Reguetón', from: 'Puerto Rico', col: '#2f7a8f',
    es: [['Es una canción romántica.', 'Es ist ein romantisches Lied.'], ['Todo tiene que pasar muy despacio, poco a poco.', 'Alles soll ganz langsam gehen, nach und nach.']],
    notes: [['«Despacito» viene de «despacio»: es más pequeño y más cariñoso.', '„Despacito" kommt von „despacio": Es ist eine Verkleinerung und klingt zärtlicher.'], ['Durante años fue el vídeo más visto de YouTube.', 'Jahrelang war es das meistgesehene Video auf YouTube.']],
    words: [['despacio', 'langsam'], ['despacito', 'ganz langsam'], ['poco a poco', 'nach und nach'], ['el ritmo', 'der Rhythmus'], ['bailar', 'tanzen'], ['el corazón', 'das Herz']]
  },
  {
    id: 'c-gasolina', title: 'Gasolina', artist: 'Daddy Yankee', year: 2004, genre: 'Reguetón', from: 'Puerto Rico', col: '#a8443a',
    es: [['Es una canción de fiesta.', 'Es ist ein Partylied.'], ['Habla de una chica a la que le gustan los coches rápidos y salir por la noche.', 'Es geht um ein Mädchen, das schnelle Autos und das Nachtleben liebt.']],
    notes: [['Con esta canción, el reguetón se hizo famoso en todo el mundo.', 'Mit diesem Lied wurde Reggaeton auf der ganzen Welt bekannt.'], ['Su ritmo típico se llama «dembow».', 'Sein typischer Rhythmus heißt „Dembow".']],
    words: [['la gasolina', 'das Benzin'], ['el coche', 'das Auto (Spanien)'], ['el carro', 'das Auto (Lateinamerika)'], ['la noche', 'die Nacht'], ['la discoteca', 'die Disco'], ['gustar', 'gefallen']]
  },
  {
    id: 'c-bailando', title: 'Bailando', artist: 'Enrique Iglesias, Descemer Bueno & Gente de Zona', year: 2014, genre: 'Pop latino', from: 'España / Cuba', col: '#2f7a8f',
    es: [['Es una canción de amor.', 'Es ist ein Liebeslied.'], ['Cuando baila con ella, el cantante siente que su corazón va más rápido.', 'Wenn er mit ihr tanzt, spürt der Sänger, wie sein Herz schneller schlägt.']],
    notes: [['Enrique Iglesias es español; su padre es el cantante Julio Iglesias.', 'Enrique Iglesias ist Spanier; sein Vater ist der Sänger Julio Iglesias.'], ['Descemer Bueno y el grupo Gente de Zona son de Cuba.', 'Descemer Bueno und die Gruppe Gente de Zona kommen aus Kuba.']],
    words: [['bailando', 'tanzend (Gerundium von bailar)'], ['el corazón', 'das Herz'], ['el cuerpo', 'der Körper'], ['la piel', 'die Haut'], ['el ritmo', 'der Rhythmus'], ['la mirada', 'der Blick']]
  }
];
const cardById = id => SONG_CARDS.find(c => c.id === id) || null;
