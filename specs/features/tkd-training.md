# Feature-Spec: Taekwondo (Planung)

- **Bereichs-Präfix:** `REQ-TKD`
- **Primäre Dateien:** [index.html](../../index.html), [data.js](../../data.js), [app.js](../../app.js)

---

## 1. Zweck & Scope
Ermöglicht die Trainingsplanung für Taekwondo in `#view-tkd` über 5 Unter-Tabs: **Hyongs**, **Kombos**, **Einschrittkampf**, **Basics** und **Glossar**.

---

## 2. Funktionale Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-TKD-01` | **5 Unter-Tabs:** `#view-tkd` bietet `[data-tkd-tab]` für `hyongs` (Standard aktiv), `kombos`, `ilbo`, `basics` und `glossar`, die `#tkd-tab-hyongs`, `#tkd-tab-kombos`, `#tkd-tab-ilbo`, `#tkd-tab-basics` und `#tkd-tab-glossar` ein-/ausblenden. |
| `REQ-TKD-02` | **Hyongs mit Variationen:** Alle 10 Einträge aus `HYONGS` (`I` Chon-Ji bis `X` Gwang-Gae) werden in `#tkd-hyongList` dargestellt – inkl. Gürtel-Badge (`TKD_BELTS`), Bewegungsanzahl (`moves`), Status-Pill (`aktiv`/`aus`), Kurzfassung gewählter Variationen und Glossar-Popup-Trigger. |
| `REQ-TKD-03` | **Hyong-Variationen & Schnellaktionen:** Pro Hyong sind die 6 Variationen aus `TKD_VARIATIONS` (`normal`, `Rückwärts`, `gespiegelt`, `front`, `gesprungen`, `Gegenbewegung`) einzeln als `.chip` umschaltbar. Zusätzlich setzen drei Schnell-Buttons (`data-act`): `onlyNormal` (nur `normal` aktiv), `allOn` (alle 6 aktiv), `allOff` (alle aus). |
| `REQ-TKD-04` | **Kombinationen:** Alle Einträge aus `COMBOS` (6 Drills) werden als Checkbox-Liste in `#tkd-comboList` gerendert und in `state.tkd.combos` persistiert. |
| `REQ-TKD-05` | **Einschrittkampf (Ilbo):** `#tkd-ilboList` rendert zuerst nicht-gruppierte `SPARRING`-Einträge (`Einschrittkampf (ilbo daeryeon)`) und darunter die 6 Obergruppen aus `TKD_SPARRING_GROUPS` (`Stufe`, `Angriff`, `Zielhöhe`, `Verteidigung`, `Konter`, `Struktur`; je 3 Unterpunkte). Jede Gruppe bietet `Alle`- und `Keine`-Buttons (`data-gact`). Alle Auswahlen liegen kompatibel in `state.tkd.sparring` als flache Map. |
| `REQ-TKD-06` | **Basics (Grundübungen):** `#tkd-basicsList` rendert die 5 Kategorien aus `BASICS` (`overview`, `kicks`, `blocks`, `strikes`, `stances`) als Gruppenboxen mit Gruppen-Buttons `Alle` / `Keine` und Checkboxen, persistiert in `state.tkd.basics`. |
| `REQ-TKD-07` | **TKD-Glossar-Tab:** `#tkd-glossarList` stellt die 6 Kategorien aus `TKD_GLOSSAR` (`Kommandos`, `Training/Personen/Ausrüstung`, `Zahlen 1–10`, `Körperzonen`, `Techniken & Disziplinen`, `Richtungen & Bewegungsarten`) mit koreanischem Begriff (`k`), Übersetzung (`u`) und Erklärung (`d`) dar – standardmäßig als zugeklappte `<details class="miniCard">`-Accordions. Der Tab dient rein als Nachschlagewerk (keine Trainings-Auswahl). |
| `REQ-TKD-08` | **Sofortige Persistenz & KPI-Update:** Jede Änderung in Hyongs, Kombos, Einschrittkampf oder Basics speichert unmittelbar via `save()` in `localStorage` und aktualisiert `#selectedBadge` sowie `#kpi-tkd`/`#kpi-all`. |

---

## 3. Datenquellen & DOM-IDs
- **Daten (`data.js`):** `HYONGS`, `TKD_VARIATIONS`, `TKD_BELTS`, `COMBOS`, `SPARRING`, `TKD_SPARRING_GROUPS`, `BASICS`, `TKD_GLOSSAR`, `TKD_MOTIVATION`
- **State (`app.js`):** `state.tkd.{hyongs, combos, sparring, basics, note}`
- **DOM-IDs:** `#view-tkd`, `#tkd-tab-hyongs`, `#tkd-tab-kombos`, `#tkd-tab-ilbo`, `#tkd-tab-basics`, `#tkd-tab-glossar`, `#tkd-hyongList`, `#tkd-comboList`, `#tkd-ilboList`, `#tkd-basicsList`, `#tkd-glossarList`

---

## 4. Akzeptanzkriterien
- [ ] Wechsel zwischen allen 5 TKD-Tabs zeigt ausschließlich das zugehörige Tab-Panel an.
- [ ] Aktivieren mindestens einer Variation einer Hyong setzt deren Status-Pill auf `aktiv` und erhöht `#kpi-tkd` genau um `1` (unabhängig davon, ob 1 oder 6 Variationen aktiv sind).
- [ ] Die Schnell-Buttons (`Normal`, `Alle`, `Aus`) auf einer Hyong sowie `Alle`/`Keine` in Einschrittkampf und Basics aktualisieren alle betroffenen Einträge und speichern persistent.
- [ ] Im Tab `Glossar` lassen sich alle 6 Kategorien auf- und zuklappen und zeigen Begriff, Übersetzung und Erklärung.
- [ ] Klick auf einen Fachbegriff / das Info-Icon öffnet das Glossar-Popup mit dem passenden Eintrag.

---

## 5. Bekannte Ist-Details / Quirks
- **Shadowed `tkdRenderGlossar`:** In `app.js` existiert innerhalb des Click-Handlers von `tkdRenderBasics` eine lokale Funktion `tkdRenderGlossar`, die nicht-aufklappbare `<div class="item">`-Boxen statt `<details>`-Accordions rendert. Ein Klick auf `Alle`/`Keine` in TKD Basics ruft diese lokale Funktion auf und überschreibt `#tkd-glossarList`, bis der Glossar-Tab erneut angeklickt wird.
- **Basics-Gruppenbuttons:** Ein einzelner Checkbox-Klick in `tkdRenderBasics` aktualisiert nicht sofort den `disabled`-Zustand der Gruppen-Buttons `Alle`/`Keine`.
- **Info-Button-Glyph in Einschrittkampf-Gruppen:** Gruppierte Ilbo-Einträge rendern im Info-Button ein kleines `i` statt `ⓘ`.
