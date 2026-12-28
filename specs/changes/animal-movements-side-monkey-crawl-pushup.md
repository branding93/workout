# Change-Spec: Zwei neue Animal Movements (Side Monkey Squat Twist & Crawl Position Push-Up)

- **Status:** `Abgeschlossen`
- **Datum:** 2026-12-28
- **Typ:** `Erweiterung`
- **Betroffene Baseline-Specs:** [specs/features/kraft-other.md](../features/kraft-other.md), [specs/features/glossary-audio.md](../features/glossary-audio.md)
- **Betroffene Dateien:** [data.js](../../data.js), [app.js](../../app.js), [specs/features/kraft-other.md](../features/kraft-other.md), [specs/features/glossary-audio.md](../features/glossary-audio.md)

---

## 1. Ziel & Kontext
Der Bereich **Animal Movements** im Tab `Kraft / Ergänzungstraining` (`#view-other` → `#other-tab-animals`) umfasst bisher 8 Grundbewegungen (`Cat`, `Frog`, `Bear`, `Monkey`, `Crab`, `Horse`, `Duck`, `Crocodile`).

Dieser Katalog wird um zwei anspruchsvollere Flow-/Kraft-Übungen erweitert:
1. **Side Monkey Squat Twist** – seitlicher Squat-Übergang über die Hände mit Surfbrett-Rotation im Flow.
2. **Crawl Position Push-Up** – Liegestütz mit seitlicher Knie-Rotation aus der schwebenden Krabbelposition.

Beide Übungen sollen auswählbar, in `localStorage` persistiert, in der `Training`-Übersicht (inkl. KPIs & Export) sichtbar und mit vollständigen 6-teiligen Glossar-Informationen (`addGloss` + `ENTRY_EXTRAS`) abrufbar sein.

## 2. Scope (Was wird geändert?)
- In [data.js](../../data.js) (`OTHER_ANIMALS`): Hinzufügen von 2 neuen Einträgen am Ende der Liste (gesamt: 10 Einträge):
  - `{ t: 'Side Monkey Squat Twist', d: 'Affen-Flow · seitlicher Squat-Sprung & Surf-Rotation', i: '🦍' }`
  - `{ t: 'Crawl Position Push-Up', d: 'Krabbel-Liegestütz · Knie-Rotation & Druckkraft', i: '🦎' }`
- In [app.js](../../app.js):
  - `addGloss()`-Definitionen (`ctx: 'Weiteres'`) für `Side Monkey Squat Twist` und `Crawl Position Push-Up` mit Übersetzung (`t`), Bewegung/Beschreibung (`m`), Zielen (`z`) und Prinzip/Herausforderungen (`p`).
  - `ENTRY_EXTRAS`-Einträge für `Side Monkey Squat Twist` und `Crawl Position Push-Up` mit Häufigen Fehlern (`f`) und Coach-Hinweisen (`c`), abgestimmt auf Beschreibung und Herausforderungen.
- Nach Umsetzung: Synchronisation von [specs/features/kraft-other.md](../features/kraft-other.md) und [specs/features/glossary-audio.md](../features/glossary-audio.md).

### Geplante Glossar-Inhalte im Detail

#### 1) `Side Monkey Squat Twist`
- **1) Übersetzung (`t`):** `Side Monkey Squat Twist (Seitlicher Affen-Squat mit Rotation)`
- **2) Bewegung (`m`):** Aus dem tiefen Squat die Hände seitlich in Bewegungsrichtung aufsetzen, mit den Beinen abdrücken, das Körpergewicht kurz über den Armen abfangen und auf der anderen Seite der Hände wieder im Squat landen. Beim Aufrichten das seitliche Bein nach vorn drehen (ähnlich wie beim Absprung auf ein Surfbrett) und zurück in den Squat springen, danach im Flow zur Gegenseite.
- **3) Ziel (`z`):** Ganzkörper-Flow für Beinkraft, Beinmobilität, Core-Kraft durch Rotation, Oberkörper-/Stützkraft sowie Koordination.
- **4) Prinzip (`p`):** Seitliches Abstützen, Landekontrolle im tiefen Squat und Rotation fordern Knie, Koordination und Ausdauer sofort. Gewicht kontrolliert über den Armen abfangen, weich im Squat landen und erst dann flüssig in den Seitenwechsel gehen.
- **5) Häufige Fehler (`f`):** Hartes, unkontrolliertes Landen im Squat (Knie kippen nach innen); Körpergewicht bleibt auf den Beinen statt kurz über den Armen abgefangen zu werden; hektische Rotation ohne Balance beim Aufrichten; zu hohes Tempo auf Kosten von Knie- und Landekontrolle.
- **6) Coach Hinweise (`c`):** Zuerst langsam die seitliche Gewichtsverlagerung über die Hände und die weiche Landung im tiefen Squat üben, bevor der Surfbrett-Twist dynamisch eingebaut wird. Knie aktiv in Richtung Zehen führen, Rumpf stabil halten und gleichmäßig atmen.

#### 2) `Crawl Position Push-Up`
- **1) Übersetzung (`t`):** `Crawl Position Push-Up (Liegestütz aus der Krabbelposition)`
- **2) Bewegung (`m`):** Start in der Krabbelposition mit gebeugten Beinen, Knien knapp über dem Boden unterhalb der Hüfte und Schultern über den Handgelenken. Die Knie zur Seite drehen, um Platz zu schaffen, die Brust Richtung Boden absenken (Push-up), wieder hochdrücken und in die Ausgangsposition zurückkehren – im Flow zur anderen Seite, später auch mit Vorwärtskrabbeln kombinierbar.
- **3) Ziel (`z`):** Oberkörper- bzw. Druckkraft, Beinstabilität und Core-Stabilität; über die Spannung an den Kniescheiben zusätzlich Knie, Fußgelenke und Quadrizeps.
- **4) Prinzip (`p`):** Hohe isometrische Spannung in den Beinen bei gleichzeitiger Rumpf- und Schulterkontrolle. Knie konstant knapp über dem Boden und Schultern stabil über den Handgelenken halten; im Flow sauber zur Gegenseite wechseln.
- **5) Häufige Fehler (`f`):** Knie berühren den Boden oder steigen zu hoch (Verlust der isometrischen Beinspannung); Schultern weichen hinter die Handgelenke aus; Rumpf sackt beim Absenken ins Hohlkreuz durch; Knie werden nicht weit genug zur Seite gedreht, sodass Platz für den Push-up fehlt.
- **6) Coach Hinweise (`c`):** Knie durchgehend wenige Zentimeter über dem Boden halten und Rumpf aktiv anspannen. Zunächst kontrolliert im Wechsel links/rechts arbeiten; erst wenn Rumpf-, Bein- und Schulterkontrolle stabil sitzen, mit Vorwärtskrabbeln kombinieren.

## 3. Nicht-Ziele (Out of Scope)
- Keine Änderungen an `index.html`, `style.css` oder `quiz.js`.
- Keine neuen Bild- oder Audio-Dateien unter `/pics` oder `/audio` (für die erwarteten Slugs `./pics/side_monkey_squat_twist.png` und `./pics/crawl_position_push_up.png` greift automatisch der Fallback `./pics/default.png` gemäß `REQ-GLO-05`, bis optional eigene Bilder ergänzt werden).
- Keine Umbenennung, Umordnung oder Änderung der bestehenden 8 Animal Movements.
- Keine neuen Quiz-Fragen oder Änderungen an der Timer-/Navigationslogik.

## 4. Anforderungen (Delta zur Baseline)

| ID | Beschreibung | Aktion (`NEU` / `GEÄNDERT` / `ENTFERNT`) |
| --- | --- | --- |
| `REQ-OTH-04` | **Weitere Ergänzungs-Tabs:** `otherRenderList()` rendert `OTHER_BOXEN` (5 Einträge → `#other-boxenList`), `OTHER_SONST` (4 Einträge inkl. `Get-Ups` → `#other-sonstList`), `OTHER_KICKBOXEN` (3 Flows → `#other-kickboxenList`) und `OTHER_ANIMALS` (10 Animal Movements inkl. `Side Monkey Squat Twist` und `Crawl Position Push-Up` → `#other-animalsList`). | `GEÄNDERT` |
| `REQ-OTH-05` | **Individuelle Item-Icons:** Einträge mit optionalem Feld `i` (z. B. Tier-Emojis in `OTHER_ANIMALS`: 🐱, 🐸, 🐻, 🐒, 🦀, 🐴, 🦆, 🐊, 🦍, 🦎) nutzen dieses Icon statt des Tab-Default-Icons. | `GEÄNDERT` |
| `REQ-GLO-03` | **Mehrstufige Inhaltsauflösung (`ensureGlossary`):** Explizite `addGloss()`- und `ENTRY_EXTRAS`-Definitionen umfassen u. a. alle 10 Animal Movements (inkl. `Side Monkey Squat Twist` und `Crawl Position Push-Up`). | `GEÄNDERT` |

## 5. Akzeptanzkriterien (Prüfbar)

- [x] **AK-1:** Wenn im Bereich `Kraft` der Unter-Tab `Animal Movements` (`#other-tab-animals`) geöffnet wird, dann werden alle 10 Übungen inklusive `Side Monkey Squat Twist` (🦍) und `Crawl Position Push-Up` (🦎) mit Kurzbeschreibung und Glossar-Trigger (`ⓘ`) angezeigt.
- [x] **AK-2:** Wenn das Glossar-Popup für `Side Monkey Squat Twist` oder `Crawl Position Push-Up` geöffnet wird, dann sind alle 6 Accordion-Sektionen (`Übersetzung`, `Bewegung`, `Ziel`, `Prinzip`, `Häufige Fehler`, `Coach Hinweise`) mit den fachlichen Inhalten befüllt, `#glossSub` zeigt den Kontext `Kraft`, und `#glossImg` fällt ohne kaputtes Bild-Icon sauber auf `./pics/default.png` zurück (bzw. lädt `./pics/side_monkey_squat_twist.png` / `./pics/crawl_position_push_up.png`, sobald vorhanden).
- [x] **AK-3:** Wenn eine oder beide neuen Übungen ausgewählt werden, dann aktualisieren sich `#kpi-other`, `#kpi-all` und `#selectedBadge` sofort, die Auswahl bleibt nach Neuladen über `localStorage` (`STORAGE_KEY`) erhalten und erscheint in der Ansicht `Training` unter `Kraft` → `Animal Movements` (inkl. Abhak-Checkliste und Clipboard-Export).
- [x] **AK-4:** Wenn bereits ein älterer `localStorage`-Stand (mit nur 8 Animal Movements) vorliegt, dann bleiben alle bestehenden Auswahlen erhalten und die 2 neuen Übungen werden automatisch mit `false` initialisiert, ohne Konsolenfehler.
- [x] **AK-5:** Bestehende DOM-IDs, `file://`-Kompatibilität sowie Darstellung auf Desktop (`>= 901 px`) und Mobile (`<= 900 px`) bleiben unberührt.

## 6. Technische Leitplanken & Kompatibilität
- **DOM-IDs:** Keine neuen IDs; alle bestehenden IDs (`#other-tab-animals`, `#other-animalsList`, `#glossaryBack` etc.) bleiben unverändert.
- **`localStorage` / Migration:** `makeInitialState()` und `mergeBoolMap()` in `safeLoad()` ergänzen neue Keys aus `OTHER_ANIMALS` automatisch abwärtskompatibel mit `false`. Da keine bestehende Übung umbenannt oder entfernt wird, ist keine explizite Migration erforderlich.
- **Assets / Pfade:** Keine neuen Assets im Scope. Automatisch aufgelöste Bildpfade nach `slugifyForPic()`: `./pics/side_monkey_squat_twist.png` und `./pics/crawl_position_push_up.png` (Fallback: `./pics/default.png`).
- **`ARCHITECTURE.md`-Update nötig?** `Nein` (keine Änderungen an Dateistruktur, DOM-IDs, Datenfluss oder Migrationen).

## 7. Abnahme & Nachbereitung
- [x] Alle Akzeptanzkriterien manuell (Desktop & Mobile) bzw. automatisiert geprüft
- [x] [specs/features/kraft-other.md](../features/kraft-other.md) aktualisiert
- [x] [specs/features/glossary-audio.md](../features/glossary-audio.md) aktualisiert
- [x] `specs/REQUIREMENTS.md` geprüft (kein Update nötig, da kein neuer Bereich / Quirk betroffen)
- [x] `ARCHITECTURE.md` geprüft (kein Update nötig)
