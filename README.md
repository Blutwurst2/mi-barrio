# Mi Barrio

Ein kleines Pixel-Spiel zum Spanischlernen (Niveau A1–B2). Man läuft frei durch ein spanisches Viertel, bestellt im Café, lernt die Nachbarn kennen, verabredet sich per Handy in der Bar und kann jedes Wort antippen, um es zu übersetzen und ins Vokabelheft zu speichern.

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

Reines HTML5-Canvas und JavaScript. Alle Grafiken werden im Code gezeichnet. Einzige Fremdbibliothek ist ONNX Runtime für die natürliche Stimme (in `src/vendor/`).

```bash
npm install          # nur für die Stimme im Artefakt (kopiert ort.wasm)
npm run build        # erzeugt docs/ (Offline-Web-App) und dist/artifact/ (Version für Claude)
npm run check-words  # prüft, ob jedes spanische Wort im Wörterbuch steht
npm run voice-pack   # packt die Stimme für das Artefakt nach dist/artifact/voz/ (Python: onnx, numpy)
```

### Natürliche Stimme (offline)

In den Optionen lässt sich einmalig eine neuronale Stimme laden (Piper „es_ES-sharvard-medium“, Spanien, weiblich und männlich). Sie läuft mit ONNX Runtime (WebAssembly) in einem Hintergrund-Worker und liegt danach im Gerätespeicher (IndexedDB). Ohne sie spricht die Stimme des Geräts.

- `src/js/g2p.js` – spanischer Text → Lautschrift, nachgebaut nach espeak-ng (damit kein 18-MB-Zusatzpaket nötig ist). Prüfen: `DUMP=/tmp/t.json node tools/words.mjs && node tools/g2p-check.mjs /tmp/t.json` (braucht das npm-Paket `piper-phonemize`; zuletzt 98 % der Spielsätze exakt gleich).
- `src/js/voz.js` – Laden, Speichern, Worker, Warteschlange; `Voice` in `ui.js` spielt ab und wählt die Stimme je Figur.
- Artefakt: Stimme als eigene Dateien in `voz/` (Gewichte als fp16, ca. 48 MB mit Laufzeit). GitHub Pages: Modell von Hugging Face, Laufzeit von jsDelivr (ca. 84 MB).

- `src/js/` – Spielcode (core, font, art, content, lexicon, world, ui, main), Bibliothek (texts, library), Musikecke (songs, music, lexsong), Kino (films, art-cine, cine, lexcine), Wohnung und Haustier (art-home, home, pet, lexhome), Nachbarn, Wetter und Kiosk (art-vec, vecinos, lexvec), Bar, Musik, Tanz und Handy (art-bar, bar, baile, movil, lexbar) und Stimme (g2p, voz)
- `src/index.html` – Vorlage mit Styles
- `docs/` – fertige Web-App für GitHub Pages (wird von `npm run build` erzeugt)

## Lizenzen

Schrift: [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans), SIL Open Font License 1.1 (`src/fonts/OFL-PixelifySans.txt`).

Stimme: [Piper](https://github.com/rhasspy/piper)-Stimme „sharvard“ ([rhasspy/piper-voices](https://huggingface.co/rhasspy/piper-voices)), trainiert mit dem Sharvard-Korpus (University of Edinburgh, [CC BY 3.0](http://creativecommons.org/licenses/by/3.0/)).

[ONNX Runtime Web](https://github.com/microsoft/onnxruntime) 1.22.0, © Microsoft Corporation, MIT-Lizenz (`src/vendor/LICENSE-onnxruntime.txt`).
