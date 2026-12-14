'use strict';
// =====================================================================
// Lesetexte der Bibliothek (alle eigens geschrieben)
// p: Absätze → Sätze [spanisch, deutsch] · q: [Frage, Frage deutsch, [richtige Antwort, falsch, falsch]]
// =====================================================================
const TEXT_KINDS = {
  cuento: ['Cuento', 'Geschichte'], nota: ['Nota', 'Notiz'], receta: ['Receta', 'Rezept'], noticia: ['Noticia', 'Zeitungsmeldung'],
  carta: ['Carta', 'Brief'], diario: ['Diario', 'Tagebuch'], opinion: ['Opinión', 'Meinungsartikel']
};
const READINGS = [
  // ---------------- A1 ----------------
  {
    id: 'a1-gato', lvl: 'A1', kind: 'cuento', title: 'El gato perezoso', titleDe: 'Der faule Kater',
    p: [
      [['En la Calle de las Flores vive un gato gris.', 'In der Calle de las Flores wohnt ein grauer Kater.'], ['Se llama Lunes.', 'Er heißt Lunes (Montag).'], ['No tiene casa, pero tiene muchos amigos.', 'Er hat kein Zuhause, aber er hat viele Freunde.']],
      [['Por la mañana, Lunes duerme al sol.', 'Morgens schläft Lunes in der Sonne.'], ['Duerme mucho.', 'Er schläft viel.'], ['A las once, Rosa le da un poco de leche.', 'Um elf gibt Rosa ihm ein bisschen Milch.'], ['Por la tarde, Leo juega con él en la calle.', 'Nachmittags spielt Leo mit ihm auf der Straße.'], ['Pero Lunes no corre.', 'Aber Lunes rennt nicht.'], ['Solo mira la pelota.', 'Er schaut nur den Ball an.']],
      [['Por la noche, Lunes come pescado en la puerta del supermercado.', 'Abends frisst Lunes Fisch an der Tür des Supermarkts.'], ['Paco siempre tiene algo para él.', 'Paco hat immer etwas für ihn.'], ['Después, Lunes vuelve a la Calle de las Flores y duerme otra vez.', 'Danach geht Lunes zurück in die Calle de las Flores und schläft wieder.'], ['Es el gato más perezoso del barrio.', 'Er ist der faulste Kater im Viertel.'], ['¡Y el más feliz!', 'Und der glücklichste!']]
    ],
    q: [
      ['¿De qué color es Lunes?', 'Welche Farbe hat Lunes?', ['Gris.', 'Negro.', 'Blanco.']],
      ['¿Quién le da leche?', 'Wer gibt ihm Milch?', ['Rosa.', 'Leo.', 'Paco.']],
      ['¿Qué hace Lunes cuando Leo juega con él?', 'Was macht Lunes, wenn Leo mit ihm spielt?', ['Mira la pelota.', 'Corre mucho.', 'Come pescado.']]
    ]
  },
  {
    id: 'a1-marta', lvl: 'A1', kind: 'cuento', title: 'Un día con Marta', titleDe: 'Ein Tag mit Marta',
    p: [
      [['Marta es camarera.', 'Marta ist Kellnerin.'], ['Trabaja en el Café El Rincón, en la Calle Mayor.', 'Sie arbeitet im Café El Rincón in der Calle Mayor.'], ['Se levanta a las seis de la mañana.', 'Sie steht um sechs Uhr morgens auf.'], ['Abre el café a las siete.', 'Sie öffnet das Café um sieben.']],
      [['Por la mañana hay mucha gente.', 'Morgens sind viele Leute da.'], ['Todos quieren un café con leche y un cruasán.', 'Alle wollen einen Milchkaffee und ein Croissant.'], ['Ernesto viene todos los días y lee el periódico.', 'Ernesto kommt jeden Tag und liest die Zeitung.'], ['Siempre pide un cortado.', 'Er bestellt immer einen Cortado.']],
      [['A las tres, Marta come en casa.', 'Um drei isst Marta zu Hause.'], ['Por la tarde, el café está tranquilo.', 'Nachmittags ist es im Café ruhig.'], ['Marta habla con los clientes y limpia las mesas.', 'Marta spricht mit den Gästen und putzt die Tische.'], ['Cierra a las ocho.', 'Sie schließt um acht.'], ['Está cansada, pero contenta.', 'Sie ist müde, aber zufrieden.'], ['Le gusta mucho su trabajo.', 'Ihre Arbeit gefällt ihr sehr.']]
    ],
    q: [
      ['¿Dónde trabaja Marta?', 'Wo arbeitet Marta?', ['En el Café El Rincón.', 'En el supermercado.', 'En la biblioteca.']],
      ['¿A qué hora abre el café?', 'Um wie viel Uhr öffnet das Café?', ['A las siete.', 'A las seis.', 'A las ocho.']],
      ['¿Qué pide Ernesto?', 'Was bestellt Ernesto?', ['Un cortado.', 'Un café con leche.', 'Un zumo de naranja.']]
    ]
  },
  {
    id: 'a1-nota', lvl: 'A1', kind: 'nota', title: 'Una nota para Leo', titleDe: 'Ein Zettel für Leo',
    p: [
      [['Hola, Leo:', 'Hallo Leo,'], ['Hoy trabajo hasta las siete.', 'Heute arbeite ich bis sieben.'], ['En la nevera hay leche, queso y tomates.', 'Im Kühlschrank sind Milch, Käse und Tomaten.'], ['El pan está en la mesa de la cocina.', 'Das Brot liegt auf dem Küchentisch.']],
      [['Por favor, haz los deberes de alemán.', 'Bitte mach die Deutsch-Hausaufgaben.'], ['Luego puedes jugar en el parque, pero vuelve a casa a las seis.', 'Danach kannst du im Park spielen, aber komm um sechs nach Hause.'], ['Tu abuela Rosa viene a las seis y media.', 'Deine Oma Rosa kommt um halb sieben.'], ['Ella hace la cena.', 'Sie macht das Abendessen.']],
      [['Y una cosa más: ¡el gato no come jamón!', 'Und noch etwas: Der Kater frisst keinen Schinken!'], ['Un beso muy grande.', 'Einen ganz dicken Kuss.'], ['Mamá', 'Mama']]
    ],
    q: [
      ['¿Hasta qué hora trabaja la madre de Leo?', 'Bis wann arbeitet Leos Mutter?', ['Hasta las siete.', 'Hasta las seis.', 'Hasta las seis y media.']],
      ['¿Dónde está el pan?', 'Wo ist das Brot?', ['En la mesa de la cocina.', 'En la nevera.', 'En el parque.']],
      ['¿Quién hace la cena?', 'Wer macht das Abendessen?', ['La abuela Rosa.', 'Leo.', 'La madre de Leo.']]
    ]
  },
  // ---------------- A2 ----------------
  {
    id: 'a2-partido', lvl: 'A2', kind: 'cuento', title: 'El partido de Leo', titleDe: 'Leos Fußballspiel',
    p: [
      [['El sábado por la mañana, Leo se despertó muy temprano.', 'Am Samstagmorgen wachte Leo sehr früh auf.'], ['Estaba nervioso porque a las diez tenía un partido de fútbol en el Parque de los Niños.', 'Er war nervös, weil er um zehn ein Fußballspiel im Kinderpark hatte.'], ['Desayunó rápido, cogió su balón y salió de casa.', 'Er frühstückte schnell, nahm seinen Ball und ging aus dem Haus.']],
      [['En el parque ya estaban sus amigos, pero faltaba Hugo, el portero.', 'Im Park waren schon seine Freunde, aber Hugo, der Torwart, fehlte.'], ['«¿Y ahora qué hacemos?», preguntó Sara.', '„Und was machen wir jetzt?", fragte Sara.'], ['Nadie quería jugar en la portería.', 'Niemand wollte ins Tor.'], ['Entonces Leo dijo: «Yo juego de portero».', 'Da sagte Leo: „Ich spiele Torwart."']],
      [['El partido fue difícil.', 'Das Spiel war schwierig.'], ['Los otros niños eran mayores y corrían mucho.', 'Die anderen Kinder waren älter und rannten viel.'], ['Pero Leo paró todos los balones, ¡incluso un penalti!', 'Aber Leo hielt alle Bälle, sogar einen Elfmeter!'], ['Al final ganaron dos a uno.', 'Am Ende gewannen sie zwei zu eins.']],
      [['Por la tarde, Leo le contó todo a su abuela Rosa en la plaza.', 'Am Nachmittag erzählte Leo seiner Oma Rosa auf der Plaza alles.'], ['«¡Qué orgullosa estoy de ti!», dijo ella.', '„Wie stolz ich auf dich bin!", sagte sie.'], ['Y las palomas, como siempre, comieron pan para celebrarlo.', 'Und die Tauben fraßen wie immer Brot, um es zu feiern.']]
    ],
    q: [
      ['¿A qué hora era el partido?', 'Um wie viel Uhr war das Spiel?', ['A las diez.', 'A las once.', 'Por la tarde.']],
      ['¿Por qué jugó Leo de portero?', 'Warum spielte Leo Torwart?', ['Porque faltaba Hugo.', 'Porque no sabe correr.', 'Porque Sara no quería jugar.']],
      ['¿Cómo terminó el partido?', 'Wie ging das Spiel aus?', ['Ganaron dos a uno.', 'Perdieron dos a uno.', 'Nadie ganó.']],
      ['¿A quién le contó Leo el partido?', 'Wem erzählte Leo von dem Spiel?', ['A su abuela.', 'A su madre.', 'A Hugo.']]
    ]
  },
  {
    id: 'a2-mermelada', lvl: 'A2', kind: 'receta', title: 'La mermelada de naranja de Rosa', titleDe: 'Rosas Orangenmarmelade',
    p: [
      [['En las calles de nuestro barrio hay muchos naranjos.', 'In den Straßen unseres Viertels gibt es viele Orangenbäume.'], ['Sus naranjas son muy bonitas, pero amargas: no se pueden comer crudas.', 'Ihre Orangen sind sehr hübsch, aber bitter: Man kann sie nicht roh essen.'], ['Sin embargo, con ellas se hace una mermelada riquísima.', 'Doch man macht daraus eine köstliche Marmelade.'], ['Esta es la receta de Rosa.', 'Das ist Rosas Rezept.']],
      [['Ingredientes: un kilo de naranjas amargas, un limón, un kilo de azúcar y un litro de agua.', 'Zutaten: ein Kilo Bitterorangen, eine Zitrone, ein Kilo Zucker und ein Liter Wasser.']],
      [['Primero, lava bien las naranjas.', 'Zuerst wasch die Orangen gut.'], ['Después, córtalas por la mitad y quita las semillas.', 'Danach schneide sie in der Mitte durch und nimm die Kerne heraus.'], ['Guarda las semillas en un trapo pequeño, porque ayudan a la mermelada a espesar.', 'Leg die Kerne in ein kleines Tuch, denn sie helfen der Marmelade, fest zu werden.'], ['Corta la piel en tiras muy finas.', 'Schneide die Schale in sehr feine Streifen.']],
      [['Pon las naranjas, el agua y el trapo con las semillas en una olla grande.', 'Gib die Orangen, das Wasser und das Tuch mit den Kernen in einen großen Topf.'], ['Cocina todo a fuego lento durante una hora.', 'Koche alles eine Stunde lang bei schwacher Hitze.'], ['Luego añade el azúcar y el zumo del limón.', 'Dann gib den Zucker und den Saft der Zitrone dazu.'], ['Cocina otros cuarenta minutos y remueve de vez en cuando.', 'Koche weitere vierzig Minuten und rühre ab und zu um.']],
      [['Al final, pon la mermelada en tarros limpios.', 'Zum Schluss füll die Marmelade in saubere Gläser.'], ['Rosa dice: «El secreto es tener paciencia… ¡y hablar con las palomas mientras cocinas!»', 'Rosa sagt: „Das Geheimnis ist Geduld … und mit den Tauben zu reden, während man kocht!"']]
    ],
    q: [
      ['¿Cómo son las naranjas del barrio?', 'Wie sind die Orangen im Viertel?', ['Amargas.', 'Muy dulces.', 'Pequeñas y verdes.']],
      ['¿Para qué sirven las semillas?', 'Wofür sind die Kerne gut?', ['Ayudan a la mermelada a espesar.', 'Dan color a la mermelada.', 'Son para las palomas.']],
      ['¿Cuándo se añade el azúcar?', 'Wann kommt der Zucker dazu?', ['Después de una hora.', 'Al principio.', 'Al final, en los tarros.']],
      ['Según Rosa, ¿cuál es el secreto?', 'Was ist laut Rosa das Geheimnis?', ['Tener paciencia.', 'Usar mucho azúcar.', 'Cocinar muy rápido.']]
    ]
  },
  {
    id: 'a2-fiesta', lvl: 'A2', kind: 'noticia', title: '¡Fiesta en la Plaza de la Fuente!', titleDe: 'Fest auf der Plaza de la Fuente!',
    p: [
      [['El próximo sábado, el barrio celebra su fiesta de verano en la Plaza de la Fuente.', 'Am kommenden Samstag feiert das Viertel sein Sommerfest auf der Plaza de la Fuente.'], ['La fiesta empieza a las cinco de la tarde y termina a medianoche.', 'Das Fest beginnt um fünf Uhr nachmittags und endet um Mitternacht.'], ['La entrada es gratis.', 'Der Eintritt ist frei.']],
      [['Por la tarde hay juegos para los niños en el Parque de los Niños y un concurso de dibujo.', 'Am Nachmittag gibt es Spiele für die Kinder im Kinderpark und einen Malwettbewerb.'], ['El tema de este año es «Mi barrio».', 'Das Thema dieses Jahr ist „Mein Viertel".'], ['A las ocho, el Café El Rincón prepara una paella gigante para todos los vecinos.', 'Um acht macht das Café El Rincón eine riesige Paella für alle Nachbarn.'], ['«Necesitamos ayuda para cortar las verduras», dice Marta, la camarera.', '„Wir brauchen Hilfe beim Gemüseschneiden", sagt Marta, die Kellnerin.']],
      [['Después de la cena hay música en directo y baile.', 'Nach dem Abendessen gibt es Livemusik und Tanz.'], ['Toca un grupo de jóvenes del barrio.', 'Es spielt eine Band junger Leute aus dem Viertel.'], ['La biblioteca también participa: Carmen, la bibliotecaria, va a leer cuentos para los niños a las seis.', 'Auch die Bibliothek macht mit: Carmen, die Bibliothekarin, liest um sechs Uhr Geschichten für die Kinder vor.']],
      [['Los organizadores piden a los vecinos traer su propio vaso para no usar plástico.', 'Die Veranstalter bitten die Nachbarn, ihr eigenes Glas mitzubringen, damit kein Plastik benutzt wird.'], ['Si llueve, la fiesta se celebra el domingo.', 'Wenn es regnet, findet das Fest am Sonntag statt.']]
    ],
    q: [
      ['¿Cuándo es la fiesta?', 'Wann ist das Fest?', ['El sábado.', 'El domingo.', 'El viernes.']],
      ['¿Quién prepara la paella?', 'Wer macht die Paella?', ['El Café El Rincón.', 'La biblioteca.', 'El supermercado.']],
      ['¿Qué hace Carmen en la fiesta?', 'Was macht Carmen beim Fest?', ['Lee cuentos para los niños.', 'Toca música.', 'Corta las verduras.']],
      ['¿Qué deben traer los vecinos?', 'Was sollen die Nachbarn mitbringen?', ['Su propio vaso.', 'Un dibujo.', 'Comida para todos.']]
    ]
  },
  {
    id: 'a2-carta', lvl: 'A2', kind: 'carta', title: 'Una carta para Berlín', titleDe: 'Ein Brief nach Berlin',
    p: [
      [['Querido Pablo:', 'Lieber Pablo,'], ['¿Qué tal estás?', 'Wie geht es dir?'], ['¿Hace mucho frío en Berlín?', 'Ist es sehr kalt in Berlin?'], ['Aquí ya hace calor y la gente pasa las tardes en la plaza.', 'Hier ist es schon warm, und die Leute verbringen die Nachmittage auf dem Platz.']],
      [['Te escribo porque tengo una noticia: ¡el café va muy bien!', 'Ich schreibe dir, weil ich eine Neuigkeit habe: Das Café läuft sehr gut!'], ['Desde enero vienen más clientes, y ahora también tenemos zumo de naranja natural.', 'Seit Januar kommen mehr Gäste, und jetzt haben wir auch frisch gepressten Orangensaft.'], ['Ernesto sigue viniendo todas las mañanas con su periódico.', 'Ernesto kommt weiterhin jeden Morgen mit seiner Zeitung.'], ['Dice que mi café es el mejor del barrio, pero creo que solo quiere un cruasán gratis.', 'Er sagt, mein Kaffee ist der beste im Viertel, aber ich glaube, er will nur ein Croissant umsonst.']],
      [['La semana pasada conocí a una persona nueva en el barrio.', 'Letzte Woche habe ich eine neue Person im Viertel kennengelernt.'], ['Es de un país donde se habla alemán y está aprendiendo español.', 'Sie kommt aus einem Land, in dem man Deutsch spricht, und lernt gerade Spanisch.'], ['Habla un poco despacio, pero aprende muy rápido.', 'Sie spricht ein bisschen langsam, aber sie lernt sehr schnell.'], ['¡Me recuerda a ti cuando llegaste a Alemania!', 'Sie erinnert mich an dich, als du nach Deutschland gekommen bist!']],
      [['¿Cuándo vienes de vacaciones?', 'Wann kommst du in den Ferien?'], ['Mamá pregunta por ti todos los días.', 'Mama fragt jeden Tag nach dir.'], ['Escríbeme pronto.', 'Schreib mir bald.'], ['Un abrazo muy fuerte.', 'Eine ganz feste Umarmung.'], ['Marta', 'Marta']]
    ],
    q: [
      ['¿Dónde vive Pablo?', 'Wo wohnt Pablo?', ['En Berlín.', 'En el barrio.', 'En Austria.']],
      ['¿Qué hay de nuevo en el café?', 'Was gibt es Neues im Café?', ['Zumo de naranja natural.', 'Una camarera nueva.', 'Periódicos gratis.']],
      ['Según Marta, ¿qué quiere Ernesto?', 'Was will Ernesto laut Marta?', ['Un cruasán gratis.', 'Un periódico nuevo.', 'Ir a Berlín.']],
      ['¿Cómo aprende español la persona nueva?', 'Wie lernt die neue Person Spanisch?', ['Muy rápido.', 'Muy despacio.', 'Con un libro.']]
    ]
  },
  // ---------------- B1 ----------------
  {
    id: 'b1-ernesto', lvl: 'B1', kind: 'cuento', title: 'Cuarenta años de periódicos', titleDe: 'Vierzig Jahre Zeitungen',
    p: [
      [['Ernesto llegó al barrio en 1984, cuando tenía treinta años y todavía tenía pelo.', 'Ernesto kam 1984 ins Viertel, als er dreißig Jahre alt war und noch Haare hatte.'], ['Trabajaba en una imprenta de la Calle de las Flores, justo donde hoy está el supermercado.', 'Er arbeitete in einer Druckerei in der Calle de las Flores, genau dort, wo heute der Supermarkt ist.'], ['Cada mañana, antes de entrar a trabajar, se tomaba un café en El Rincón y leía el periódico.', 'Jeden Morgen, bevor er zur Arbeit ging, trank er einen Kaffee im El Rincón und las die Zeitung.']],
      [['En aquella época, el café era de don Tomás, un señor muy serio que nunca sonreía.', 'Damals gehörte das Café Don Tomás, einem sehr ernsten Herrn, der nie lächelte.'], ['«Pero hacía el mejor café de la ciudad», recuerda Ernesto.', '„Aber er machte den besten Kaffee der Stadt", erinnert sich Ernesto.'], ['Cuando don Tomás se jubiló, su sobrina Marta se quedó con el negocio.', 'Als Don Tomás in Rente ging, übernahm seine Nichte Marta das Geschäft.'], ['Ernesto siguió viniendo, y Marta le guardaba siempre la misma mesa, la que está junto a la ventana.', 'Ernesto kam weiterhin, und Marta hielt ihm immer denselben Tisch frei, den am Fenster.']],
      [['En cuarenta años, Ernesto ha visto muchos cambios.', 'In vierzig Jahren hat Ernesto viele Veränderungen gesehen.'], ['Cerraron la imprenta, abrieron el cine y plantaron los naranjos de la plaza.', 'Die Druckerei wurde geschlossen, das Kino eröffnet und die Orangenbäume auf dem Platz gepflanzt.'], ['Los periódicos también han cambiado: ahora son más finos y tienen más fotos.', 'Auch die Zeitungen haben sich verändert: Jetzt sind sie dünner und haben mehr Fotos.'], ['Su nieta le dice que puede leer las noticias en el móvil, pero él no quiere.', 'Seine Enkelin sagt ihm, dass er die Nachrichten auf dem Handy lesen kann, aber er will nicht.']],
      [['«El papel tiene olor, hace ruido y se puede doblar», explica.', '„Papier hat einen Geruch, es raschelt und man kann es falten", erklärt er.'], ['«Además, con el móvil nadie te pregunta qué noticia estás leyendo.»', '„Außerdem fragt dich beim Handy niemand, welche Nachricht du gerade liest."'], ['Para Ernesto, el periódico no es solo información: es una excusa para hablar con los vecinos.', 'Für Ernesto ist die Zeitung nicht nur Information: Sie ist ein Vorwand, um mit den Nachbarn zu reden.'], ['Y en este barrio, eso es lo más importante.', 'Und in diesem Viertel ist das das Wichtigste.']]
    ],
    q: [
      ['¿Dónde trabajaba Ernesto?', 'Wo arbeitete Ernesto?', ['En una imprenta.', 'En el cine.', 'En el Café El Rincón.']],
      ['¿Quién era don Tomás?', 'Wer war Don Tomás?', ['El antiguo dueño del café.', 'El abuelo de Ernesto.', 'Un periodista.']],
      ['¿Por qué no lee Ernesto las noticias en el móvil?', 'Warum liest Ernesto die Nachrichten nicht auf dem Handy?', ['Prefiere el papel y hablar con la gente.', 'No tiene móvil.', 'Su nieta no le deja.']],
      ['Para Ernesto, ¿qué es el periódico?', 'Was ist die Zeitung für Ernesto?', ['Una excusa para hablar con los vecinos.', 'Solo información.', 'Su trabajo.']]
    ]
  },
  {
    id: 'b1-centenario', lvl: 'B1', kind: 'noticia', title: 'La biblioteca del barrio cumple cien años', titleDe: 'Die Bibliothek des Viertels wird hundert',
    p: [
      [['La Biblioteca Municipal de nuestro barrio celebra este mes su centenario.', 'Die Stadtbibliothek unseres Viertels feiert diesen Monat ihr hundertjähriges Bestehen.'], ['Se inauguró en 1925 en una pequeña sala del antiguo ayuntamiento, con apenas trescientos libros.', 'Sie wurde 1925 in einem kleinen Saal des alten Rathauses eröffnet, mit kaum dreihundert Büchern.'], ['Hoy ocupa un edificio de piedra en la Calle Mayor y tiene más de veinte mil.', 'Heute ist sie in einem Steingebäude in der Calle Mayor und hat mehr als zwanzigtausend.']],
      [['Durante estos cien años, la biblioteca ha cerrado solo dos veces.', 'In diesen hundert Jahren war die Bibliothek nur zweimal geschlossen.'], ['La primera, durante la guerra; la segunda, en 1998, cuando una tormenta rompió el tejado.', 'Das erste Mal während des Krieges; das zweite Mal 1998, als ein Sturm das Dach beschädigte.'], ['Ese año, los vecinos organizaron una cadena humana para sacar los libros del edificio.', 'In jenem Jahr bildeten die Nachbarn eine Menschenkette, um die Bücher aus dem Gebäude zu holen.'], ['«Nadie se fue a casa hasta que el último libro estuvo seco», recuerda Carmen Ruiz, bibliotecaria desde hace veintidós años.', '„Niemand ging nach Hause, bis das letzte Buch trocken war", erinnert sich Carmen Ruiz, seit zweiundzwanzig Jahren Bibliothekarin.']],
      [['Hoy la biblioteca ofrece mucho más que libros.', 'Heute bietet die Bibliothek viel mehr als Bücher.'], ['Hay un club de lectura los jueves, clases de informática para mayores y una sección de libros por niveles para personas que aprenden español.', 'Es gibt donnerstags einen Lesekreis, Computerkurse für Senioren und eine Abteilung mit Büchern nach Niveaus für Menschen, die Spanisch lernen.'], ['«Cada vez vienen más extranjeros», explica Carmen.', '„Es kommen immer mehr Menschen aus dem Ausland", erklärt Carmen.'], ['«Muchos llegan sin conocer a nadie y aquí encuentran un lugar tranquilo y gente con quien hablar.»', '„Viele kommen an, ohne jemanden zu kennen, und finden hier einen ruhigen Ort und Menschen zum Reden."']],
      [['Para celebrar el aniversario, la biblioteca prepara una exposición de fotos antiguas del barrio.', 'Zum Jubiläum bereitet die Bibliothek eine Ausstellung mit alten Fotos des Viertels vor.'], ['Los vecinos que tengan fotos de su familia pueden llevarlas a la biblioteca antes del día quince.', 'Nachbarn, die Fotos ihrer Familie haben, können sie bis zum Fünfzehnten in die Bibliothek bringen.']]
    ],
    q: [
      ['¿Cuántos libros tenía la biblioteca al principio?', 'Wie viele Bücher hatte die Bibliothek am Anfang?', ['Unos trescientos.', 'Más de veinte mil.', 'Cien.']],
      ['¿Qué pasó en 1998?', 'Was passierte 1998?', ['Una tormenta rompió el tejado.', 'Hubo una guerra.', 'Se abrió el club de lectura.']],
      ['¿Qué hicieron los vecinos ese año?', 'Was machten die Nachbarn in jenem Jahr?', ['Sacaron los libros del edificio.', 'Compraron libros nuevos.', 'Cerraron la biblioteca.']],
      ['¿Qué pueden llevar los vecinos a la biblioteca?', 'Was können die Nachbarn in die Bibliothek bringen?', ['Fotos antiguas.', 'Libros viejos.', 'Comida para la fiesta.']]
    ]
  },
  {
    id: 'b1-diario', lvl: 'B1', kind: 'diario', title: 'Mis primeras semanas en el barrio', titleDe: 'Meine ersten Wochen im Viertel',
    p: [
      [['Lunes, 3 de marzo.', 'Montag, 3. März.'], ['Hace dos semanas que vivo en este barrio y por fin tengo tiempo para escribir.', 'Ich wohne seit zwei Wochen in diesem Viertel und habe endlich Zeit zum Schreiben.'], ['Al principio todo me parecía extraño: las calles estrechas, el ruido de las terrazas por la noche, las cenas a las diez.', 'Am Anfang kam mir alles seltsam vor: die engen Straßen, der Lärm der Terrassen in der Nacht, das Abendessen um zehn.'], ['Ahora empiezo a acostumbrarme.', 'Jetzt gewöhne ich mich langsam daran.']],
      [['El primer día cometí un error muy gracioso.', 'Am ersten Tag habe ich einen sehr lustigen Fehler gemacht.'], ['Vi los naranjos de la plaza llenos de fruta y pensé: «¡Qué suerte, naranjas gratis!»', 'Ich sah die Orangenbäume auf dem Platz voller Früchte und dachte: „Was für ein Glück, Orangen umsonst!"'], ['Cogí una y me la comí delante de todo el mundo.', 'Ich pflückte eine und aß sie vor allen Leuten.'], ['Era tan amarga que hice una cara horrible, y una señora mayor empezó a reírse.', 'Sie war so bitter, dass ich ein schreckliches Gesicht machte, und eine ältere Dame fing an zu lachen.'], ['Así conocí a Rosa.', 'So habe ich Rosa kennengelernt.']],
      [['Rosa me explicó que esas naranjas solo sirven para hacer mermelada.', 'Rosa erklärte mir, dass man aus diesen Orangen nur Marmelade machen kann.'], ['Después me invitó a un café y me presentó a medio barrio.', 'Danach lud sie mich auf einen Kaffee ein und stellte mich dem halben Viertel vor.'], ['Aquí todo el mundo se saluda por la calle, aunque no se conozca bien.', 'Hier grüßen sich alle auf der Straße, auch wenn sie sich nicht gut kennen.'], ['En mi ciudad anterior no conocía ni a mis vecinos de escalera.', 'In meiner früheren Stadt kannte ich nicht einmal meine Nachbarn im Treppenhaus.']],
      [['Todavía me cuesta entender a la gente cuando habla rápido, sobre todo a Paco, el de la charcutería.', 'Es fällt mir noch schwer, die Leute zu verstehen, wenn sie schnell sprechen, vor allem Paco von der Frischetheke.'], ['Pero cada día entiendo un poco más.', 'Aber jeden Tag verstehe ich ein bisschen mehr.'], ['Mañana voy a hacerme el carné de la biblioteca: dicen que allí hay libros fáciles para practicar.', 'Morgen hole ich mir einen Bibliotheksausweis: Man sagt, dort gibt es einfache Bücher zum Üben.']]
    ],
    q: [
      ['¿Cuánto tiempo hace que vive en el barrio?', 'Wie lange wohnt sie schon im Viertel?', ['Dos semanas.', 'Dos meses.', 'Un año.']],
      ['¿Qué error cometió el primer día?', 'Welchen Fehler machte sie am ersten Tag?', ['Se comió una naranja amarga.', 'Se perdió en el barrio.', 'Llegó tarde a la cena.']],
      ['¿Cómo conoció a Rosa?', 'Wie lernte sie Rosa kennen?', ['Rosa se rió de su cara.', 'En la biblioteca.', 'En el supermercado.']],
      ['¿Qué le cuesta todavía?', 'Was fällt ihr noch schwer?', ['Entender a la gente que habla rápido.', 'Saludar a los vecinos.', 'Cenar a las diez.']]
    ]
  },
  // ---------------- B2 ----------------
  {
    id: 'b2-paco', lvl: 'B2', kind: 'cuento', title: 'El secreto de Paco', titleDe: 'Pacos Geheimnis',
    p: [
      [['Todo el barrio conoce a Paco, el charcutero del supermercado.', 'Das ganze Viertel kennt Paco von der Frischetheke im Supermarkt.'], ['Corta el jamón tan fino que, según dicen, se puede leer el periódico a través de las lonchas.', 'Er schneidet den Schinken so dünn, dass man, wie es heißt, durch die Scheiben Zeitung lesen kann.'], ['Lo que casi nadie sabe es que, antes de dedicarse a los embutidos, Paco quiso ser músico.', 'Was kaum jemand weiß: Bevor er sich der Wurst widmete, wollte Paco Musiker werden.']],
      [['De joven tocaba la trompeta en una orquesta que recorría los pueblos en verano.', 'Als junger Mann spielte er Trompete in einem Orchester, das im Sommer durch die Dörfer zog.'], ['Dormían en furgonetas, comían donde podían y tocaban hasta el amanecer en las fiestas de cada pueblo.', 'Sie schliefen in Kleinbussen, aßen, wo sie konnten, und spielten auf den Festen jedes Dorfes bis zum Morgengrauen.'], ['«Fueron los mejores años de mi vida», confiesa, «aunque nunca tuve un duro en el bolsillo».', '„Es waren die besten Jahre meines Lebens", gesteht er, „auch wenn ich nie einen Pfennig in der Tasche hatte."']],
      [['Todo cambió cuando su padre enfermó y alguien tuvo que hacerse cargo de la tienda familiar.', 'Alles änderte sich, als sein Vater krank wurde und jemand den Familienladen übernehmen musste.'], ['Paco tenía veinticuatro años y no sabía distinguir un chorizo de un salchichón.', 'Paco war vierundzwanzig und konnte eine Chorizo nicht von einer Salami unterscheiden.'], ['Si su padre no se hubiera puesto enfermo, probablemente seguiría tocando por los pueblos.', 'Wäre sein Vater nicht krank geworden, würde er wahrscheinlich immer noch durch die Dörfer ziehen und spielen.'], ['Sin embargo, le sorprendió descubrir que el oficio tenía algo de música: el ritmo del cuchillo, el silencio de los clientes que esperan, la conversación que va y viene.', 'Doch zu seiner Überraschung entdeckte er, dass der Beruf etwas von Musik hatte: der Rhythmus des Messers, die Stille der wartenden Kunden, das Gespräch, das hin und her geht.']],
      [['Cuando, años después, la tienda tuvo que cerrar, el supermercado le ofreció un puesto detrás del mostrador.', 'Als der Laden Jahre später schließen musste, bot ihm der Supermarkt eine Stelle hinter der Theke an.'], ['Aceptó con una condición: poder seguir eligiendo él mismo los jamones.', 'Er nahm unter einer Bedingung an: dass er die Schinken weiterhin selbst aussuchen durfte.']],
      [['La trompeta no ha desaparecido del todo.', 'Die Trompete ist nicht ganz verschwunden.'], ['Cada año, en la fiesta de la Plaza de la Fuente, Paco se sube al escenario con los músicos jóvenes del barrio y toca un pasodoble.', 'Jedes Jahr beim Fest auf der Plaza de la Fuente steigt Paco mit den jungen Musikern aus dem Viertel auf die Bühne und spielt einen Pasodoble.'], ['Quien lo haya escuchado sabe que no ha perdido el talento.', 'Wer ihn gehört hat, weiß, dass er sein Talent nicht verloren hat.'], ['Y quien le pregunte si echa de menos aquella vida recibirá siempre la misma respuesta, acompañada de una loncha de regalo: «Mira, la vida es como el jamón: lo bueno necesita tiempo».', 'Und wer ihn fragt, ob er dieses Leben vermisst, bekommt immer dieselbe Antwort, dazu eine Scheibe gratis: „Schau, das Leben ist wie Schinken: Das Gute braucht Zeit."']]
    ],
    q: [
      ['¿Qué quería ser Paco de joven?', 'Was wollte Paco als junger Mann werden?', ['Músico.', 'Charcutero.', 'Periodista.']],
      ['¿Por qué empezó a trabajar en la tienda familiar?', 'Warum fing er an, im Familienladen zu arbeiten?', ['Porque su padre enfermó.', 'Porque no tenía dinero.', 'Porque la orquesta ya no existía.']],
      ['¿Qué condición puso Paco al supermercado?', 'Welche Bedingung stellte Paco dem Supermarkt?', ['Elegir él mismo los jamones.', 'Tocar la trompeta en el trabajo.', 'Trabajar solo por las mañanas.']],
      ['¿Cuándo toca Paco todavía la trompeta?', 'Wann spielt Paco noch Trompete?', ['En la fiesta de la Plaza de la Fuente.', 'Todos los domingos en el supermercado.', 'Nunca.']]
    ]
  },
  {
    id: 'b2-opinion', lvl: 'B2', kind: 'opinion', title: '¿Para qué sirve hoy una biblioteca?', titleDe: 'Wozu ist eine Bibliothek heute gut?',
    p: [
      [['Cada cierto tiempo alguien pregunta, con más o menos buena intención, si las bibliotecas tienen sentido en la era de internet.', 'Immer wieder fragt jemand, mit mehr oder weniger guter Absicht, ob Bibliotheken im Zeitalter des Internets noch Sinn haben.'], ['Al fin y al cabo, cualquiera puede descargar un libro en segundos desde el sofá de su casa.', 'Schließlich kann jeder in Sekunden ein Buch vom Sofa aus herunterladen.'], ['¿Por qué mantener, entonces, edificios llenos de papel que cuestan dinero público?', 'Warum also Gebäude voller Papier unterhalten, die öffentliches Geld kosten?']],
      [['Quien plantea esta pregunta probablemente no ha pisado una biblioteca en años.', 'Wer diese Frage stellt, hat wahrscheinlich seit Jahren keine Bibliothek mehr betreten.'], ['Si lo hiciera, descubriría que los libros son solo una parte de lo que ocurre allí.', 'Täte er es, würde er entdecken, dass die Bücher nur ein Teil dessen sind, was dort geschieht.'], ['Una tarde cualquiera, en la biblioteca de nuestro barrio, un estudiante prepara sus exámenes porque en su casa no hay silencio, un jubilado aprende a enviar fotos a sus nietos y una mujer recién llegada lee su primer libro en español.', 'An einem ganz normalen Nachmittag lernt in der Bibliothek unseres Viertels ein Student für seine Prüfungen, weil es bei ihm zu Hause nie still ist, ein Rentner lernt, seinen Enkeln Fotos zu schicken, und eine gerade angekommene Frau liest ihr erstes Buch auf Spanisch.'], ['Ninguno de ellos paga nada, y nadie les pide que consuman.', 'Keiner von ihnen bezahlt etwas, und niemand verlangt von ihnen, etwas zu konsumieren.']],
      [['Ahí está, precisamente, el valor de una biblioteca: es uno de los pocos lugares donde se puede estar sin tener que comprar.', 'Genau darin liegt der Wert einer Bibliothek: Sie ist einer der wenigen Orte, an denen man sein kann, ohne etwas kaufen zu müssen.'], ['En unas ciudades cada vez más caras, donde casi todos los espacios están pensados para gastar, eso no es poca cosa.', 'In immer teureren Städten, in denen fast alle Räume zum Geldausgeben gedacht sind, ist das keine Kleinigkeit.']],
      [['Es cierto que las bibliotecas deben adaptarse.', 'Es stimmt, dass Bibliotheken sich anpassen müssen.'], ['Hacen falta más ordenadores, horarios más amplios y actividades que atraigan a los jóvenes.', 'Es braucht mehr Computer, längere Öffnungszeiten und Angebote, die junge Leute anziehen.'], ['Pero sería un error medir su éxito solo por el número de libros prestados.', 'Aber es wäre ein Fehler, ihren Erfolg nur an der Zahl der ausgeliehenen Bücher zu messen.'], ['Una biblioteca también se mide por las conversaciones que provoca, por las amistades que nacen entre sus estanterías y por las personas que, gracias a ella, dejan de sentirse solas.', 'Eine Bibliothek misst sich auch an den Gesprächen, die sie anregt, an den Freundschaften, die zwischen ihren Regalen entstehen, und an den Menschen, die sich dank ihr nicht mehr allein fühlen.']],
      [['Así que la próxima vez que alguien pregunte para qué sirve una biblioteca, la respuesta es sencilla: vaya y compruébelo usted mismo.', 'Wenn also das nächste Mal jemand fragt, wozu eine Bibliothek gut ist, ist die Antwort einfach: Gehen Sie hin und überzeugen Sie sich selbst.']]
    ],
    q: [
      ['Según el autor, ¿quién pregunta si las bibliotecas tienen sentido?', 'Wer fragt laut dem Autor, ob Bibliotheken Sinn haben?', ['Personas que no van a bibliotecas.', 'Los bibliotecarios.', 'Los estudiantes.']],
      ['¿Cuál es el valor principal de una biblioteca, según el texto?', 'Was ist laut Text der wichtigste Wert einer Bibliothek?', ['Se puede estar allí sin comprar nada.', 'Tiene libros muy baratos.', 'Tiene internet rápido.']],
      ['¿Qué deben mejorar las bibliotecas?', 'Was müssen Bibliotheken verbessern?', ['Más ordenadores y horarios más amplios.', 'Menos actividades para jóvenes.', 'Precios más bajos.']],
      ['¿Qué recomienda el autor al final?', 'Was empfiehlt der Autor am Ende?', ['Ir a una biblioteca y verlo.', 'Descargar libros en casa.', 'Escribir al periódico.']]
    ]
  },
  {
    id: 'b2-rosa', lvl: 'B2', kind: 'cuento', title: 'Las palomas de Rosa', titleDe: 'Rosas Tauben',
    p: [
      [['Rosa llegó al barrio en el invierno de 1962, con diecinueve años, una maleta de cartón y la dirección de una prima lejana escrita en un papel.', 'Rosa kam im Winter 1962 ins Viertel, mit neunzehn Jahren, einem Pappkoffer und der Adresse einer entfernten Cousine auf einem Zettel.'], ['Venía de un pueblo tan pequeño que, según ella, «hasta las gallinas sabían cómo te llamabas».', 'Sie kam aus einem so kleinen Dorf, dass dort, wie sie sagt, „sogar die Hühner wussten, wie man hieß".'], ['La ciudad le pareció enorme, ruidosa y un poco hostil.', 'Die Stadt kam ihr riesig, laut und ein bisschen feindselig vor.']],
      [['Encontró trabajo en un taller de costura de la Calle del Sol, donde pasaba diez horas diarias cosiendo vestidos que nunca podría permitirse.', 'Sie fand Arbeit in einer Nähwerkstatt in der Calle del Sol, wo sie jeden Tag zehn Stunden lang Kleider nähte, die sie sich nie würde leisten können.'], ['A la hora de comer, salía a la plaza con un bocadillo y se sentaba siempre en el mismo banco, frente a la fuente.', 'In der Mittagspause ging sie mit einem belegten Brötchen auf den Platz und setzte sich immer auf dieselbe Bank, gegenüber dem Brunnen.'], ['Allí conoció a Antonio, un cartero tímido que les dejaba migas de pan a las palomas.', 'Dort lernte sie Antonio kennen, einen schüchternen Briefträger, der den Tauben Brotkrümel hinstreute.']],
      [['Al principio solo se saludaban con la cabeza.', 'Anfangs grüßten sie sich nur mit einem Nicken.'], ['Luego empezaron a compartir el banco y, poco a poco, también el bocadillo.', 'Dann begannen sie, sich die Bank zu teilen, und nach und nach auch das Brötchen.'], ['Se casaron dos años después, y durante casi cincuenta años no hubo un solo día en que no dieran de comer juntos a las palomas.', 'Zwei Jahre später heirateten sie, und fast fünfzig Jahre lang gab es keinen einzigen Tag, an dem sie die Tauben nicht zusammen fütterten.']],
      [['Cuando Antonio murió, Rosa dejó de ir a la plaza.', 'Als Antonio starb, ging Rosa nicht mehr auf den Platz.'], ['Le dolía demasiado ver el banco vacío.', 'Es tat ihr zu weh, die leere Bank zu sehen.'], ['Fue su nieto Leo, que entonces tenía cuatro años, quien la convenció de volver: quería ver «los pájaros del abuelo».', 'Es war ihr Enkel Leo, damals vier Jahre alt, der sie überredete zurückzukommen: Er wollte „Opas Vögel" sehen.']],
      [['Desde entonces, Rosa vuelve cada mañana con una bolsa de pan duro.', 'Seitdem kommt Rosa jeden Morgen mit einer Tüte altem Brot.'], ['Dice que las palomas no son las mismas, claro, pero que se parecen mucho a las de antes.', 'Sie sagt, die Tauben seien natürlich nicht dieselben, aber sie ähnelten denen von früher sehr.'], ['Y a quien le pregunta por qué todas se llaman Paloma, le responde con una sonrisa: «Porque así no tengo que aprenderme ningún nombre nuevo… y porque Antonio las llamaba así».', 'Und wer sie fragt, warum alle Paloma heißen, dem antwortet sie lächelnd: „Weil ich mir so keinen neuen Namen merken muss … und weil Antonio sie so nannte."']]
    ],
    q: [
      ['¿Cómo llegó Rosa a la ciudad?', 'Wie kam Rosa in die Stadt?', ['Sola, con una maleta y una dirección.', 'Con su marido Antonio.', 'Con toda su familia.']],
      ['¿Dónde trabajaba Rosa?', 'Wo arbeitete Rosa?', ['En un taller de costura.', 'En correos.', 'En el café de la plaza.']],
      ['¿Quién era Antonio?', 'Wer war Antonio?', ['Un cartero tímido.', 'El dueño del taller.', 'Un primo lejano.']],
      ['¿Por qué volvió Rosa a la plaza?', 'Warum kam Rosa wieder auf den Platz?', ['Leo quería ver los pájaros del abuelo.', 'Necesitaba trabajo.', 'Las palomas tenían hambre.']]
    ]
  }
];
const readingById = id => READINGS.find(r => r.id === id) || null;
