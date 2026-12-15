# Offene Planung

## Als Nächstes: Block 8 – Straßen-NPCs

- Danach: Block 9 KI-Modus.

## Block 7 – Wohnung, Möbel, Haustier – erledigt (0.7)

- **Schlüssel:** Doña Remedios (mit Hündin Chispa) vor der Calle de las Flores 7.
  - Mietvertrag lesen, ausfüllen und unterschreiben, dann Schlüssel. Mission „Consigue las llaves de tu piso.“
  - Begehbare Wohnung: Flur, Wohnzimmer mit offener Küche, Schlafzimmer, Bad; am Anfang nur alte Matratze und Umzugskarton.
  - „Tu casa“ auf der Stadtkarte.
- **Einrichten („Decorar“):** aus dem Lager stellen, drehen, verschieben, zurücklegen; Maus und Finger, Ziehen verschiebt die Ansicht.
  - Regeln: Bilder nur an die Wand, Teppiche unter Möbel, Türen und Wege bleiben frei, jedes benutzbare Möbel erreichbar.
  - Wände in 6 Farben streichen (Wohn- und Schlafzimmer). Geschenke (Filmplakat, Familienfoto) ziehen mit ein.
- **Möbel benutzen:** Kühlschrank (Einkäufe einsortieren, kochen), Schreibtisch (Vokabeltest), Fernseher (Videothek), Radio (Musik), Regal (lesen), Lampen an/aus, Sofa und Stühle, Bett (schlafen und speichern), Kleiderschrank, Spiegel, Dusche. Licht nach echter Uhrzeit.
- **Muebles Sol:** begehbares Möbelhaus mit Verkäufer Rafa; ca. 30 Möbel in 2–4 Farben, 5–40 €.
  - Fragen nach Farbe und Preis („¿Lo tienen en azul?“, lo/la wird korrigiert), bezahlen wie im Café, Lieferung ins Lager.
- **Haustier:** Stand „Patitas“ im Kinderpark mit Inés; sie fragt nach Wünschen, empfiehlt ein Tier, man liest Steckbriefe, wählt und benennt.
  - 4 Tiere: Luna (Katze, ruhig), Simba (Kater, verspielt), Toby (kleiner Hund, verspielt), Nala (große Hündin, ruhig). Kostenlos; Wohnung und Näpfe nötig.
  - Füttern (Futter aus dem Supermarkt), Wasser, streicheln, spielen. Hunger wird nur angezeigt; das Tier stirbt nie.
  - Kommandos ¡Ven! ¡Siéntate! ¡Túmbate! ¡Dame la pata! ¡Quieto! werden nach und nach gelernt; Katzen hören nur manchmal.
  - Hund geht mit (wartet vor Läden), auf Wunsch „¡Quédate en casa!“; Katze bleibt zu Hause.
  - Versteckspiel „¿Dónde está …?“ mit debajo de / detrás de / encima de / al lado de.
- **Gassi-Job:** Chispa ausführen, Ziel nennen („Fuimos al Parque del Sur.“): 3 € pro Runde, höchstens 2 pro Tag.
- **Missionen:** llaves → mueble → nevera → mascota → libre. Ca. 120 neue Wörter.

## Mini-Block 6b – natürliche Offline-Stimme – erledigt (0.6b)

- **Stimme:** Piper „es_ES-sharvard-medium“ (Spanien, eine Datei mit weiblicher und männlicher Stimme).
  - Läuft mit ONNX Runtime (WebAssembly) in einem Hintergrund-Worker; einmal in den Optionen laden, danach offline aus dem Gerätespeicher.
  - Artefakt: ca. 48 MB (Gewichte als fp16 in `voz/`). GitHub Pages: ca. 84 MB von Hugging Face und jsDelivr.
- **Aussprache:** eigene Regeln (`g2p.js`) statt espeak-ng; 98 % der Spielsätze gleich wie beim Original.
  - Zahlen, Preise, Uhrzeiten und Niveaus werden ausgeschrieben.
- **Überall:** Dialoge, Wörter, Vokabeltest, Vorlesen in der Bibliothek, Kino-Figuren.
  - Jede Figur: weiblich/männlich, Tonhöhe und Tempo leicht verschieden; nächster Satz wird vorberechnet.
- **Optionen:** Laden mit Fortschritt und Abbrechen, „Natürlich / Gerät“, Hörprobe, Löschen; Gerätestimme bleibt als Ersatz.

## Block 6 – Kino „Cine Avenida“ – erledigt (0.6)

- **Ort:** Tür in der Calle Mayor und Eintrag auf der Stadtkarte; draußen zwei *carteleras* mit Uhrzeiten.
  - Foyer mit Kasse (Nacho), Bar (Sole), Plakaten, Programm und Videothek; dahinter Sala 1.
  - Mission „Compra una entrada y mira una película.“ (Karte kaufen + Film sehen).
- **Kasse:** Film (Filter nach Niveau), Vorstellung, Reihe und Platz wählen, Nacho bestätigt, 4,50 € bar oder mit Karte.
  - Erste Karte: Kinokarte mit Stempeln. Drei Stempel: Filmplakat als Geschenk (für die Wohnung in Block 7).
- **Bar:** Popcorn klein/groß, Limo, Wasser, bezahlen wie im Café.
- **Álvaro:** fragt nach dem Lieblingsgenre, empfiehlt passende Filme und fragt später, wie dir ein Film gefallen hat.
- **9 Pixel-Kurzfilme:** A1 ×2, A2 ×3, B1 ×2, B2 ×2; 2–3 Szenen, Figuren mit eigener Stimme, jede Zeile mit Übersetzung.
- **Player:** Untertitel ES / ES+DE / aus, Pause, Satz zurück/wiederholen/vor, langsam/normal; Wort antippen hält an.
  - Danach ganzer Text mit Sprechernamen, 3 Fragen, Stempel „VISTA“; Videothek zum Wiedersehen.
- **Mis vídeos:** MP4/WebM mit .srt/.vtt (ES, optional DE) im Gerätespeicher; Untertitel antippbar, Liste zum Springen.

## Zusatz zu Block 5: Musik in der Bibliothek – erledigt (Block 5b)

- Musikecke vorne links in der Bibliothek mit vier Reitern:
  - Del barrio: 3 eigene Lieder.
  - Tradicionales: 4 Volkslieder und Martí.
  - Famosas: 8 Liedkarten ohne Liedtext.
  - Mis canciones: eigene Liedtexte.
- Liedsprache im Wörterbuch: pa', to', na', 'tá, -ao/-ío und regelmäßige Verbformen.
- Nachbesserung (0.5c):
  - Erklärtexte auf Liedkarten und „Sobre la canción" auf Spanisch, Deutsch über „DE".
  - Filter (Niveau bzw. Stil) und Sortierung in jedem Reiter.
  - Eigene MP3 pro Lied (nur auf dem Gerät), Player mit 0,75×/1×, .lrc-Zeiten oder Zeiten selbst setzen (Karaoke).
