# Change-Spec: Glossar-Audio direkt über dem Erklärungsbild positionieren

- **Status:** `Abgeschlossen`
- **Datum:** 2026-12-26
- **Typ:** `Verhaltensänderung`
- **Betroffene Baseline-Specs:** [specs/features/glossary-audio.md](../features/glossary-audio.md)
- **Betroffene Dateien:** [index.html](../../index.html), [style.css](../../style.css), [specs/features/glossary-audio.md](../features/glossary-audio.md), [ARCHITECTURE.md](../../ARCHITECTURE.md)

---

## 1. Ziel & Kontext
Im Glossar-Popup (`#glossaryBack`) wird der optionale MP3-Audio-Player (`#glossAudioWrap` / `#glossAudio`), der u. a. bei den 10 Taekwondo-Hyongs angezeigt wird, derzeit ganz oben im `.modalBody` über den 6 Accordion-Sektionen dargestellt.

Künftig soll der Audio-Player – sofern eine passende Audiodatei vorhanden ist – **nicht mehr oben**, sondern **direkt über dem Erklärungsbild** (`.glossMedia` / `#glossImg`) unterhalb der 6 Accordion-Sektionen erscheinen. Dadurch bleiben die textlichen Erklärungen zuerst im Fokus und Audio + Bild bilden einen zusammenhängenden Medienbereich.

## 2. Scope (Was wird geändert?)
- In `index.html`: Verschieben von `#glossAudioWrap` (inkl. `#glossAudio`) innerhalb von `#glossaryBack .modalBody` von oberhalb `.grid2` an die Position direkt nach `.grid2` und unmittelbar vor `.glossMedia`.
- In `style.css`: Anpassen der vertikalen Abstände von `.glossAudioWrap` (und ggf. des Abstands zum direkt folgenden `.glossMedia`), sodass bei sichtbarem Audio-Player saubere Abstände nach oben (zu `.grid2`) und nach unten (zu `.glossMedia`) bestehen und bei ausgeblendetem Audio-Player kein ungewollter Leerraum entsteht.
- Nach Umsetzung: Synchronisation von `specs/features/glossary-audio.md` und `ARCHITECTURE.md` (Sektion 4).

## 3. Nicht-Ziele (Out of Scope)
- Keine Änderung an der Audio-Auflösungs-, Lade- oder Stopp-Logik in `app.js` (`termAudioUrl()`, `openGlossary()`, `closeGlossary()`).
- Keine Sonderlogik nur für TKD-Hyongs: Das Glossar-Popup bleibt generisch für alle Begriffe, für die eine `./audio/<slug>.mp3` existiert.
- Keine Änderungen an den 6 Accordion-Sektionen, der Bildauflösung (`#glossImg`), `data.js`, `quiz.js` oder `localStorage`.
- Keine neuen oder geänderten Audio-/Bild-Assets.

## 4. Anforderungen (Delta zur Baseline)

| ID | Beschreibung | Aktion (`NEU` / `GEÄNDERT` / `ENTFERNT`) |
| --- | --- | --- |
| `REQ-GLO-06` | **Bedingte Audio-Wiedergabe direkt über dem Bild:** `termAudioUrl(term)` bildet `./audio/<slug>.mp3`. `#glossAudioWrap` liegt im `#glossaryBack .modalBody` unterhalb der 6 Accordion-Sektionen (`.grid2`) und unmittelbar oberhalb von `.glossMedia` (`#glossImg`). Beim Öffnen wird `#glossAudio` zurückgesetzt und `#glossAudioWrap` ausgeblendet. Erst bei `loadedmetadata` wird `#glossAudioWrap` eingeblendet; bei `onerror` bleibt der Audio-Player ausgeblendet. | `GEÄNDERT` |

## 5. Akzeptanzkriterien (Prüfbar)

- [x] **AK-1:** Wenn im Bereich Taekwondo das Glossar-Popup einer Hyong mit vorhandener MP3-Datei geöffnet wird (z. B. `Chon-Ji Hyong` bis `Gwang-Gae Hyong`), dann stehen oben die 6 Accordion-Sektionen (`.grid2`), darunter der Audio-Player (`#glossAudioWrap` / `#glossAudio`) und unmittelbar darunter das Erklärungsbild (`.glossMedia` / `#glossImg`).
- [x] **AK-2:** Wenn das Glossar-Popup eines Begriffs ohne passende `./audio/<slug>.mp3` geöffnet wird, dann bleibt `#glossAudioWrap` ausgeblendet und der Abstand zwischen `.grid2` und `.glossMedia` bleibt ohne zusätzliche Leerräume unverändert.
- [x] **AK-3:** Wenn Audio abgespielt und das Popup per `Esc`, `Schließen`, `OK` oder Backdrop-Klick geschlossen wird, stoppt die Wiedergabe sofort und `#glossAudioWrap` wird wieder ausgeblendet.
- [x] **AK-4:** Die Darstellung (Reihenfolge, Abstände, kein horizontales Überlaufen) ist auf Desktop (`>= 901 px`) und Mobile (`<= 900 px` / `<= 480 px`) sauber.
- [x] **AK-5:** Alle bestehenden DOM-IDs bleiben unverändert, `file://`-Kompatibilität bleibt gewahrt und es treten keine Konsolenfehler auf.

## 6. Technische Leitplanken & Kompatibilität
- **DOM-IDs:** Keine neuen IDs; alle bestehenden IDs (`#glossaryBack`, `#glossAudioWrap`, `#glossAudio`, `#glossImg`, `#glossT`…`#glossC`) bleiben unverändert.
- **`localStorage` / Migration:** Nicht betroffen; keine Migration erforderlich.
- **Assets / Pfade:** Keine Änderungen an `/audio` oder `/pics`; `file://`-Kompatibilität bleibt vollständig erhalten.
- **`ARCHITECTURE.md`-Update nötig?** `Ja` – Sektion `4. Popup-System (#glossaryBack)` auf die neue Reihenfolge (6 Accordion-Sektionen → bedingtes Audio → Bild) aktualisieren.

## 7. Abnahme & Nachbereitung
- [x] Alle Akzeptanzkriterien manuell (Desktop & Mobile) bzw. automatisiert geprüft
- [x] [specs/features/glossary-audio.md](../features/glossary-audio.md) aktualisiert
- [x] `specs/REQUIREMENTS.md` geprüft (kein Update nötig, sofern kein neuer Bereich/Quirk betroffen)
- [x] [ARCHITECTURE.md](../../ARCHITECTURE.md) Sektion 4 aktualisiert
