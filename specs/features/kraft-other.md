# Feature-Spec: Kraft & Ergänzungstraining

- **Bereichs-Präfix:** `REQ-OTH`
- **Primäre Dateien:** [index.html](../../index.html), [data.js](../../data.js), [app.js](../../app.js)

---

## 1. Zweck & Scope
Ermöglicht die Planung des Kraft- und Ergänzungstrainings in `#view-other` über 5 Unter-Tabs: **Krafttraining**, **Boxen/Drills**, **Sonstiges**, **Kickboxen** und **Animal Movements**.

---

## 2. Funktionale Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-OTH-01` | **5 Unter-Tabs:** `#view-other` bietet `[data-other-tab]` für `kraft` (Standard aktiv), `boxen`, `sonst`, `kickboxen` und `animals` mit den Panels `#other-tab-kraft` bis `#other-tab-animals`. |
| `REQ-OTH-02` | **Gruppiertes Krafttraining:** Jeder Eintrag in `OTHER_KRAFT` (12 Übungen) trägt ein optionales Feld `g` für den Körperbereich (`Oberkörper – Druck`, `Oberkörper – Zug & Griff`, `Core / Rumpf`, `Beine`). `otherRenderList()` fügt beim Wechsel von `it.g` eine visuelle Zwischenüberschrift (`.listGroupTitle`) ein. |
| `REQ-OTH-03` | **Flache Auswahl-Map trotz Gruppierung:** Der Auswahlstatus aller Kraftübungen bleibt eine flache Map in `state.other.kraft` mit dem Übungsnamen (`it.t`) als Schlüssel (keine Verschachtelung nach `g`). |
| `REQ-OTH-04` | **Weitere Ergänzungs-Tabs:** `otherRenderList()` rendert `OTHER_BOXEN` (5 Einträge → `#other-boxenList`), `OTHER_SONST` (4 Einträge inkl. `Get-Ups` → `#other-sonstList`), `OTHER_KICKBOXEN` (3 Flows → `#other-kickboxenList`) und `OTHER_ANIMALS` (10 Animal Movements inkl. `Side Monkey Squat Twist` und `Crawl Position Push-Up` → `#other-animalsList`). |
| `REQ-OTH-05` | **Individuelle Item-Icons:** Einträge mit optionalem Feld `i` (z. B. Tier-Emojis in `OTHER_ANIMALS`: 🐱, 🐸, 🐻, 🐒, 🦀, 🐴, 🦆, 🐊, 🦍, 🦎) nutzen dieses Icon statt des Tab-Default-Icons. |
| `REQ-OTH-06` | **Glossar-Integration & Persistenz:** Alle Einträge bieten einen Glossar-Popup-Trigger (Kontext wird im Modal als `Kraft` angezeigt) und speichern Auswahländerungen unmittelbar in `state.other` mit Live-Update von `#kpi-other`, `#kpi-all` und `#selectedBadge`. |

---

## 3. Datenquellen & DOM-IDs
- **Daten (`data.js`):** `OTHER_KRAFT`, `OTHER_BOXEN`, `OTHER_SONST`, `OTHER_KICKBOXEN`, `OTHER_ANIMALS`, `OTHER_MOTIVATION`
- **State (`app.js`):** `state.other.{kraft, boxen, sonstiges, kickboxen, animals, note}`
- **Migrationen (Details siehe [persistence.md](./persistence.md)):**
  - `'Klimmzüge (optional)'` → `'Klimmzüge'`
  - `'Pistol Squat'` → `'Kniebeuge'`
- **DOM-IDs:** `#view-other`, `#other-tab-kraft`, `#other-tab-boxen`, `#other-tab-sonst`, `#other-tab-kickboxen`, `#other-tab-animals`, `#other-kraftList`, `#other-boxenList`, `#other-sonstList`, `#other-kickboxenList`, `#other-animalsList`

---

## 4. Akzeptanzkriterien
- [ ] Im Tab `Krafttraining` erscheinen die 4 Gruppenüberschriften (`Oberkörper – Druck`, `Oberkörper – Zug & Griff`, `Core / Rumpf`, `Beine`) über den jeweiligen Übungen.
- [ ] Im Tab `Animal Movements` zeigt jede Übung ihr eigenes Tier-Emoji (`it.i`).
- [ ] Ausgewählte Übungen aus allen 5 Tabs zählen korrekt in `#kpi-other` und erscheinen in der Ansicht `Training` unter ihren jeweiligen Unterkategorien.
- [ ] Klick auf `Kniebeuge` oder `Get-Ups` öffnet das Glossar-Popup inkl. strukturierter Variantenliste; Klick auf Animal Movements lädt das entsprechende Tier-Bild aus `./pics/` (bzw. fällt auf `./pics/default.png` zurück, falls noch kein spezifisches Bild hinterlegt ist).
