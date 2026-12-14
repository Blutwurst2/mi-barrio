# Offene Planung

## Als Nächstes: Block 7 – Wohnung, Möbel, Haustier

- Danach: Block 8 Straßen-NPCs, Block 9 KI-Modus.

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
