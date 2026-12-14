# Mi Barrio

Ein kleines Pixel-Spiel zum Spanischlernen (Niveau A1–B2). Man läuft frei durch ein spanisches Viertel, bestellt im Café, lernt die Nachbarn kennen und kann jedes Wort antippen, um es zu übersetzen und ins Vokabelheft zu speichern.

**Spielen:** https://blutwurst2.github.io/mi-barrio/ (nach dem Aktivieren von GitHub Pages)

Läuft komplett offline im Browser, auf PC und Handy. Auf dem Handy über „Zum Home-Bildschirm hinzufügen“ als App installierbar. Der Spielstand bleibt auf dem Gerät und lässt sich in den Optionen als Code exportieren.

## Steuerung

| | PC | Handy |
|---|---|---|
| Laufen | WASD / Pfeiltasten oder Klick | Tippen oder ziehen (Joystick) |
| Sprechen / Ansehen | E, Leertaste, Enter | gelber Knopf |
| Antworten | 1–9 oder Klick | Tippen |
| Schließen | Esc | ✕ |

## Entwicklung

Reines HTML5-Canvas und JavaScript ohne Abhängigkeiten. Alle Grafiken werden im Code gezeichnet.

```bash
npm run build        # erzeugt docs/ (Offline-Web-App) und dist/artifact/index.html (Version für Claude)
npm run check-words  # prüft, ob jedes spanische Wort im Wörterbuch steht
```

- `src/js/` – Spielcode (core, font, art, content, lexicon, world, ui, main), Bibliothek (texts, library), Musikecke (songs, music, lexsong) und Kino (films, art-cine, cine, lexcine)
- `src/index.html` – Vorlage mit Styles
- `docs/` – fertige Web-App für GitHub Pages (wird von `npm run build` erzeugt)

## Lizenzen

Schrift: [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans), SIL Open Font License 1.1 (`src/fonts/OFL-PixelifySans.txt`).
