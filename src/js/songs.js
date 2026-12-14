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
      note: 'Eine erfundene Salsa-Band aus dem Viertel. Salsa kommt aus der Karibik und aus New York: Trompeten, Klavier, Trommeln – und ein Chor, der den Refrain wiederholt.',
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
      note: 'MC Lunes ist ein erfundener Rapper aus der Calle de las Flores. Im Reggaeton (spanisch: reguetón) hört man viel Umgangssprache aus der Karibik: pa\' = para, to\' = todo, na\' = nada, \'tá = está und -ao/-ío statt -ado/-ido (enamorao = enamorado).',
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
      note: 'Diese Ballade hat Lucía geschrieben – die Studentin aus der Bibliothek. Sie erzählt die Geschichte von Rosa und Antonio. Die ganze Geschichte steht im Regal B2: „Las palomas de Rosa".',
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
      note: 'Ein altes Kinderlied aus Spanien, das man in ganz Lateinamerika kennt. Die Kinder singen es im Kreis; bei „con esta sí, con esta no" zeigt eines auf die anderen. Das Rollenbild darin ist sehr alt – heute gibt es viele neue Varianten.',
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
      note: 'Eines der bekanntesten Kinderlieder Lateinamerikas. Tiergeräusche auf Spanisch: Küken sagen „pío", Hunde „guau", Katzen „miau".',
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
      note: 'Ein Volkslied aus Spanien, das man in Mexiko und auf Festen in ganz Lateinamerika singt. Es feiert den Frühling, die Farben – und die Liebe.',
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
      note: 'Das traditionelle Geburtstagslied in Mexiko. Man singt es oft früh am Morgen als Ständchen, manchmal mit einer Mariachi-Band. „El día de tu santo" ist der Namenstag – heute singt man es meist zum Geburtstag.',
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
      note: 'José Martí (1853–1895) war ein kubanischer Dichter und ist Kubas Nationalheld. Einige dieser Strophen aus seinem Buch „Versos sencillos" singt man im weltberühmten Lied „Guantanamera".',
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
    id: 'c-carnaval', title: 'La vida es un carnaval', artist: 'Celia Cruz', year: 1998, genre: 'Salsa', from: 'Kuba', col: '#c9822a',
    de: 'Ein Mutmach-Lied: Das Leben hat schwere Zeiten, aber statt zu weinen soll man singen und das Leben feiern.',
    note: 'Celia Cruz (1925–2003) aus Havanna nannte man „die Königin des Salsa". Ihr Markenzeichen war der Ruf „¡Azúcar!" (Zucker!).',
    words: [['la vida', 'das Leben'], ['el carnaval', 'der Karneval'], ['llorar', 'weinen'], ['cantar', 'singen'], ['sufrir', 'leiden'], ['la pena', 'der Kummer'], ['bello', 'schön'], ['azúcar', 'Zucker – Celias berühmter Ruf']]
  },
  {
    id: 'c-vivir', title: 'Vivir mi vida', artist: 'Marc Anthony', year: 2013, genre: 'Salsa', from: 'USA (Familie aus Puerto Rico)', col: '#c9822a',
    de: 'Lebensfreude trotz Problemen: lachen, tanzen und den Moment genießen.',
    note: 'Das Lied ist eine Salsa-Version von „C\'est la vie" des algerischen Sängers Khaled.',
    words: [['vivir', 'leben'], ['reír', 'lachen'], ['bailar', 'tanzen'], ['gozar', 'genießen, Spaß haben'], ['el momento', 'der Moment'], ['el problema', 'das Problem'], ['seguir', 'weitermachen']]
  },
  {
    id: 'c-titi', title: 'Tití me preguntó', artist: 'Bad Bunny', year: 2022, genre: 'Reguetón', from: 'Puerto Rico', col: '#6a4f94',
    de: 'Seine Tante fragt ihn, ob er viele Freundinnen hat – er antwortet frech und mit viel Humor.',
    note: '„Tití" sagen Kinder in Puerto Rico liebevoll zur Tante (= la tía). Das Lied ist auf dem Album „Un verano sin ti" (Ein Sommer ohne dich).',
    words: [['tití', 'Tante (Puerto Rico)'], ['la tía', 'die Tante'], ['preguntar', 'fragen'], ['la novia', 'die Freundin'], ['muchas', 'viele'], ['la foto', 'das Foto'], ['el verano', 'der Sommer']]
  },
  {
    id: 'c-bonito', title: 'Me porto bonito', artist: 'Bad Bunny & Chencho Corleone', year: 2022, genre: 'Reguetón', from: 'Puerto Rico', col: '#6a4f94',
    de: 'Ein Flirt-Lied: Er verspricht, sich „schön zu benehmen" – mit viel Augenzwinkern.',
    note: '„Portarse bonito" heißt in der Karibik „sich gut benehmen"; in Spanien sagt man „portarse bien". Auch dieses Lied ist auf „Un verano sin ti".',
    words: [['portarse', 'sich benehmen'], ['me porto', 'ich benehme mich'], ['bonito', 'schön, hübsch'], ['la nena', 'das Mädchen (umgangssprachlich)'], ['bailar', 'tanzen'], ['la noche', 'die Nacht']]
  },
  {
    id: 'c-dtmf', title: 'DtMF', artist: 'Bad Bunny', year: 2025, genre: 'Pop latino', from: 'Puerto Rico', col: '#6a4f94',
    de: 'Ein nostalgisches Lied: Er denkt an schöne Momente mit Menschen, die er liebt, und wünscht sich, er hätte mehr Fotos gemacht.',
    note: 'DtMF ist die Abkürzung für „Debí tirar más fotos" = „Ich hätte mehr Fotos machen sollen" – so heißt auch das Album. „Tirar fotos" sagt man in der Karibik, in Spanien „hacer fotos".',
    words: [['debí', 'ich hätte … sollen (von deber)'], ['tirar fotos', 'Fotos machen (Karibik)'], ['la foto', 'das Foto'], ['el recuerdo', 'die Erinnerung'], ['extrañar', 'vermissen (Lateinamerika)'], ['la familia', 'die Familie'], ['el momento', 'der Moment']]
  },
  {
    id: 'c-despacito', title: 'Despacito', artist: 'Luis Fonsi & Daddy Yankee', year: 2017, genre: 'Reguetón', from: 'Puerto Rico', col: '#2f7a8f',
    de: 'Ein romantisches Lied über das Verliebtsein – alles soll ganz langsam gehen.',
    note: '„Despacito" ist die Verkleinerungsform von „despacio" (langsam). Das Video war jahrelang das meistgesehene auf YouTube.',
    words: [['despacio', 'langsam'], ['despacito', 'ganz langsam'], ['poco a poco', 'nach und nach'], ['el ritmo', 'der Rhythmus'], ['bailar', 'tanzen'], ['el corazón', 'das Herz']]
  },
  {
    id: 'c-gasolina', title: 'Gasolina', artist: 'Daddy Yankee', year: 2004, genre: 'Reguetón', from: 'Puerto Rico', col: '#a8443a',
    de: 'Ein Partylied über eine junge Frau, die das Nachtleben und schnelle Autos liebt.',
    note: 'Mit diesem Lied wurde Reggaeton weltweit bekannt. Typisch ist der „Dembow"-Rhythmus, den man in fast jedem Reggaeton hört.',
    words: [['la gasolina', 'das Benzin'], ['el coche', 'das Auto (Spanien)'], ['el carro', 'das Auto (Lateinamerika)'], ['la noche', 'die Nacht'], ['la discoteca', 'die Disco'], ['gustar', 'gefallen']]
  },
  {
    id: 'c-bailando', title: 'Bailando', artist: 'Enrique Iglesias, Descemer Bueno & Gente de Zona', year: 2014, genre: 'Pop latino', from: 'Spanien / Kuba', col: '#2f7a8f',
    de: 'Ein Liebeslied: Beim Tanzen spürt er, wie sein Herz schneller schlägt.',
    note: 'Enrique Iglesias ist Spanier, Sohn des Sängers Julio Iglesias. Descemer Bueno und die Band Gente de Zona kommen aus Kuba.',
    words: [['bailando', 'tanzend (Gerundium von bailar)'], ['el corazón', 'das Herz'], ['el cuerpo', 'der Körper'], ['la piel', 'die Haut'], ['el ritmo', 'der Rhythmus'], ['la mirada', 'der Blick']]
  }
];
const cardById = id => SONG_CARDS.find(c => c.id === id) || null;
