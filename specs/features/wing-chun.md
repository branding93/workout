# Feature-Spec: Wing Chun (Planung)

- **Bereichs-Präfix:** `REQ-WC`
- **Primäre Dateien:** [index.html](../../index.html), [data.js](../../data.js), [app.js](../../app.js)

---

## 1. Zweck & Scope
Ermöglicht die Trainingsplanung für Wing Chun in `#view-wc` über 6 Unter-Tabs: **Formen**, **Grundlagen**, **Schutztechniken**, **Beine**, **Weiteres** und **Weapon Self Defence**.

---

## 2. Funktionale Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-WC-01` | **6 Unter-Tabs:** `#view-wc` bietet `[data-wc-tab]` für `forms` (Standard aktiv), `grundlagen`, `armhand`, `beine`, `weitere` und `weapon` mit den zugehörigen Panels `#wc-tab-forms` bis `#wc-tab-weapon`. |
| `REQ-WC-02` | **Formen mit Variationen:** Alle 3 Einträge aus `FORMS` (`I` SNT / Siu Nim Tao, `II` CK / Chum Kiu, `III` BT / Biu Tze) werden in `#wc-formList` mit Kürzel (`code`), Level-Badge (`WC_LEVELS`: Basis/Aufbau/Vertiefung), Teilen (`parts`), Kurzbeschreibung (`note`), Status-Pill (`aktiv`/`aus`) und Glossar-Popup-Trigger gerendert. |
| `REQ-WC-03` | **Formen-Variationen & Schnellaktionen:** Pro Form sind die 6 Variationen aus `WC_VARIATIONS` (`normal`, `langsam`, `Struktur`, `Power`, `Mittellinie`, `Timing`) als `.chip` umschaltbar. Drei Schnell-Buttons setzen `Normal` (nur `normal`), `Alle` (alle 6 aktiv) oder `Aus` (alle deaktiviert). |
| `REQ-WC-04` | **5 Technik-Checkbox-Listen:** `wcRenderCheckboxList()` rendert die Daten-Arrays als Checkbox-Listen inkl. Glossar-Popup-Trigger und Kurzbeschreibung: `GRUNDLAGEN` (11 Einträge → `#wc-grundlagenList`), `ARM_HAND` (9 Einträge → `#wc-armhandList`), `BEINE` (3 Einträge → `#wc-beineList`), `WEITERE_HAND` (5 Einträge → `#wc-weitereList`) und `WEAPON` (4 Einträge → `#wc-weaponList`). |
| `REQ-WC-05` | **Sofortige Persistenz & KPI-Update:** Jede Auswahländerung wird direkt in `state.wc` gespeichert (`save()`) und aktualisiert `#selectedBadge`, `#kpi-wc` und `#kpi-all`. Eine Form zählt als `1`, sobald mindestens eine Variation aktiv ist. |

---

## 3. Datenquellen & DOM-IDs
- **Daten (`data.js`):** `FORMS`, `WC_VARIATIONS`, `WC_LEVELS`, `GRUNDLAGEN`, `ARM_HAND`, `BEINE`, `WEITERE_HAND`, `WEAPON`, `WC_MOTIVATION`
- **State (`app.js`):** `state.wc.{forms, grundlagen, armhand, beine, weitere, weapon, note}`
- **DOM-IDs:** `#view-wc`, `#wc-tab-forms`, `#wc-tab-grundlagen`, `#wc-tab-armhand`, `#wc-tab-beine`, `#wc-tab-weitere`, `#wc-tab-weapon`, `#wc-formList`, `#wc-grundlagenList`, `#wc-armhandList`, `#wc-beineList`, `#wc-weitereList`, `#wc-weaponList`

---

## 4. Akzeptanzkriterien
- [ ] Beim Öffnen von `#view-wc` wird `data-theme="wc"` (Gelb/Dunkelgrau-Akzent) aktiv und der Tab `Formen` ist ausgewählt.
- [ ] Alle 6 Tabs schalten sauber zwischen ihren jeweiligen Listen um.
- [ ] Aktivieren einer oder mehrerer Variationen einer Form markiert diese als `aktiv` und zählt genau `1` im `#kpi-wc`.
- [ ] Auswahl in den Checkbox-Tabs überlebt ein Neuladen der Seite und erscheint entsprechend gruppiert in der Ansicht `Training`.
- [ ] Klick auf einen Technikbegriff oder `ⓘ` öffnet das Glossar-Popup mit Wing-Chun-Kontext.
