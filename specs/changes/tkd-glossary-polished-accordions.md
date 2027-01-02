# Change-Spec: TKD-Glossar – Polierte Themen-Accordions (Variante 1)

- **Status:** `Abgeschlossen`
- **Datum:** 2027-01-02
- **Typ:** `Erweiterung`
- **Betroffene Baseline-Specs:** [specs/features/tkd-training.md](../features/tkd-training.md), [specs/REQUIREMENTS.md](../REQUIREMENTS.md)

---

# Teil 1 – Fachliche Änderung (Was & Warum)

> **Freigabe-Basis aus Nutzer- & Produktsicht:** Ohne `#DOM-IDs`, CSS-Klassen, Funktionsnamen, Dateipfade, Storage-Keys oder API-/HTTP-Details formuliert (Rewrite-Test).

## 1. Ziel & Nutzen
Der Glossar-Reiter im Bereich **Taekwondo** dient als schnelles Dojang-Nachschlagewerk für koreanische Kommandos, Personen/Ausrüstung, Zahlen 1–10, Körperzonen, Techniken und Richtungen. Bisher wurden alle Kategorien als einheitlich schlichte Textstapel dargestellt. Mit **Variante 1 (Polierte Themen-Accordions)** wird das Glossar optisch an das moderne Erscheinungsbild der App angeglichen, übersichtlicher strukturiert und inhaltlich passend je Kategorie aufbereitet – bei unverändert kompaktem, zunächst eingeklapptem Grundzustand und bewusstem Verzicht auf eine Suchleiste.

## 2. Fachlicher Scope (Was ändert sich für den Nutzer?)
- **Kopfzeile mit Übersicht & Schnellsteuerung:** Über den Kategorien erscheinen die Gesamtanzahl der Begriffe und Kategorien sowie eine Schaltfläche zum gesammelten Auf- und Zuklappen aller sechs Kategorien.
- **Aufgewertete Kategorie-Köpfe:** Jede der sechs Themenkategorien zeigt ein eigenes thematisches Symbol in Taekwondo-Farbe, den Kategorietitel, einen kurzen thematischen Untertitel, einen Zähler für die enthaltenen Begriffe sowie einen klaren Aufklapp-Pfeil. Geöffnete Kategorien werden optisch dezent hervorgehoben.
- **Initial eingeklappt:** Alle sechs Themenkategorien bleiben beim Öffnen des Glossar-Reiters weiterhin standardmäßig eingeklappt.
- **Kategorie-spezifische Inhaltsdarstellung beim Aufklappen:**
  - **Zahlen (1–10):** Kompaktes Kachel-Raster mit großer Ziffer, koreanischem Zählwort und deutscher Übersetzung sowie dem gemeinsamen Verwendungshinweis.
  - **Körperzonen (Kupso):** Vertikale 3-Stufen-Darstellung (Oben, Mitte, Unten) mit optischem Höhen-Indikator je Zone, Begriff, Übersetzung und Erklärung.
  - **Richtungen & Bewegungsarten:** Kartenraster mit eindeutigem Richtungs-Symbol je Bewegungsart, Begriff, Übersetzung und Erklärung.
  - **Kommandos, Personen & Ausrüstung, Techniken & Disziplinen (sowie weitere Kategorien):** Zweispaltiges (auf schmalen Bildschirmen einspaltiges) Wortkarten-Raster mit farbigem Seitenakzent, hervorgehobenem koreanischem Begriff, Übersetzungs-Badge und ruhiger Beschreibung.
- **Konsistentes Verhalten nach Basics-Schnellaktionen:** Ein Klick auf *Alle* / *Keine* im Reiter **Basics** überschreibt die aufklappbaren Kategorien im TKD-Glossar nicht mehr mit einfachen Listenboxen (Behebung der dokumentierten Ist-Lücke #3).

## 3. Nicht-Ziele (Out of Scope)
- **Keine Live-Suche / kein Filter-Eingabefeld** im TKD-Glossar (explizite Vorgabe).
- **Kein Trainingsauswahl-Status und kein 4-Segment-Eigeneinschätzungsring** im TKD-Glossar (bleibt reines Nachschlagewerk).
- Keine Änderung an den 41 Glossar-Begriffen selbst, am zentralen Detail-Popup, an den übrigen TKD-Reitern oder an Wing Chun / Kraft / Timer / Quiz.

## 4. Fachliche Anforderungen (Delta zur Baseline)

| ID | Anforderung | Aktion (`NEU` / `GEÄNDERT` / `ENTFERNT`) |
| --- | --- | --- |
| `REQ-TKD-07` | **Taekwondo-Glossar als poliertes Nachschlagewerk:** Der Glossar-Reiter zeigt über den Kategorien eine kompakte Kopfzeile mit Gesamtzähler und *Alle aufklappen* / *Alle zuklappen*-Umschalter (ohne Suchfeld) sowie sechs initial eingeklappte Themenkategorien (*Kommandos*, *Training/Personen/Ausrüstung*, *Zahlen 1–10*, *Körperzonen*, *Techniken & Disziplinen*, *Richtungen & Bewegungsarten*) mit eigenem Themen-Symbol, Untertitel, Zähler-Badge und kategoriepassender Darstellung (Zahlen-Kachelgrid, 3-Stufen-Körperzonen mit Höhen-Indikator, Richtungs-Karten mit Richtungspfeil sowie Wortkarten-Raster für die übrigen Kategorien). Das Glossar dient rein zum Nachschlagen ohne Trainingsauswahl. | `GEÄNDERT` |

## 5. Fachliche Akzeptanzkriterien (Prüfbar)
- [x] **AK-1:** Wenn ich den Reiter **Glossar** im Bereich **Taekwondo** öffne, sind alle sechs Themenkategorien initial eingeklappt und es wird kein Suchfeld angezeigt.
- [x] **AK-2:** Jede Kategorie zeigt ein thematisches Symbol, Kategorietitel, kurzen Untertitel, Begriffszahl und Aufklapp-Pfeil; geöffnete Kategorien heben sich optisch in der Taekwondo-Akzentfarbe ab.
- [x] **AK-3:** Wenn ich *Alle aufklappen* aktiviere, öffnen sich alle sechs Kategorien und die Beschriftung wechselt auf *Alle zuklappen*; ein weiterer Klick schließt alle Kategorien wieder. Manuelles Auf-/Zuklappen einzelner Kategorien hält den Zustand des Buttons synchron.
- [x] **AK-4:** Beim Aufklappen zeigen *Zahlen (1–10)* ein kompaktes Zahlen-Kachelgrid, *Körperzonen* eine vertikale 3-Stufen-Darstellung mit Höhen-Indikator, *Richtungen & Bewegungsarten* Karten mit klaren Richtungspfeilen und die übrigen Kategorien ein sauberes Wortkarten-Raster (zweispaltig auf Desktop, einspaltig auf Mobil).
- [x] **AK-5:** Wenn ich im Reiter **Basics** auf *Alle* oder *Keine* klicke und danach zum Reiter **Glossar** wechsle, bleiben alle sechs polierten, aufklappbaren Kategorien unverändert erhalten.

---

# Teil 2 – Technischer Umsetzungsplan & Contract (Wie)

> **Engineering-Leitplanken** für Umsetzung, Kompatibilität und spätere Überführung in Teil 2 der betroffenen `specs/features/*.md`.

## 6. Betroffene Dateien & Technische Kompatibilität
- **Betroffene Dateien:** [app.js](../../app.js), [style.css](../../style.css) (keine Änderungen an [index.html](../../index.html), [data.js](../../data.js) oder [quiz.js](../../quiz.js) erforderlich).
- **DOM-IDs & UI-Hooks:**
  - Bestehender Host `#tkd-glossarList` bleibt unverändert erhalten; alle Kategorien nutzen weiterhin `<details class="miniCard tkdGlossAcc">` (ohne `open`-Attribut beim Initial-Render).
  - Neue interne UI-Hooks innerhalb `#tkd-glossarList`: `.tkdGlossToolbar`, `#tkdGlossToggleAll`, `.tkdGlossAcc`, `.tkdGlossHead`, `.tkdGlossCatIcon`, `.tkdGlossCatMeta`, `.tkdGlossCatTitle`, `.tkdGlossCatSub`, `.tkdGlossCount`, `.tkdGlossChevron`, `.tkdGlossBody`, `.tkdGlossCardGrid`, `.tkdGlossCard`, `.tkdGlossNumGrid`, `.tkdGlossNumTile`, `.tkdGlossZoneList`, `.tkdGlossZoneCard`, `.tkdGlossZoneMeter`, `.tkdGlossDirGrid`, `.tkdGlossDirCard`.
  - Die doppelte, shadowed Funktion `tkdRenderGlossar` innerhalb `tkdRenderBasics` in [app.js](../../app.js) wird entfernt; `tkdRenderBasics` ruft stattdessen `window.tkdRenderGlossar('')` auf (oder belässt `#tkd-glossarList` konsistent über `window.tkdRenderGlossar`).
- **`localStorage` / Migration:** Keine Änderung an gespeicherten Daten oder Storage-Keys.
- **Schnittstellen & Assets:** Keine externen Assets oder Netzwerkaufrufe; alle Kategorie-Icons, Richtungssymbole und Chevrons sind reine Inline-SVGs in [app.js](../../app.js). Volle `file://`-Kompatibilität bleibt gewahrt.
- **`ARCHITECTURE.md`-Update nötig?** Nein (keine Änderung an Ordnerstruktur, Skript-Ladereihenfolge, Datenfluss oder zentralen DOM-IDs).

## 7. Abnahme & Nachbereitung
- [x] Alle fachlichen Akzeptanzkriterien geprüft (Desktop `>= 901 px` & Mobile `<= 900 px`)
- [x] Betroffene [specs/features/tkd-training.md](../features/tkd-training.md) aktualisiert (fachliches Delta in **Teil 1**, technischer Contract in **Teil 2**)
- [x] [specs/REQUIREMENTS.md](../REQUIREMENTS.md) aktualisiert (behobener Quirk #3 entfernt)
- [x] Change-Spec auf `Status: Abgeschlossen` gesetzt
