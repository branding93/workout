# Feature-Spec: Wing Chun (Planung)

- **Bereichs-Präfix:** `REQ-WC`
- **Struktur:** Teil 1 (Fachliche Spezifikation / Produkt-Doku) · Teil 2 (Technischer Contract für Entwicklung & KI)

---

# Teil 1 – Fachliche Spezifikation (Was & Warum)

> **Nutzer- und Produktperspektive:** Beschreibt die Trainingsplanung im Bereich Wing Chun ohne Implementierungsdetails. Technische Contracts, Datenquellen und DOM-IDs stehen in **Teil 2**.

## 1. Zweck & Nutzen
Ermöglicht das gezielte Zusammenstellen einer Wing-Chun-Trainingseinheit über sechs thematische Unterbereiche – von den drei waffenlosen Formen mit Trainingsvariationen bis zu Grundlagen, Schutztechniken, Beintechniken, weiteren Handtechniken und Waffenabwehr.

## 2. Fachliche Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-WC-01` | **Sechs Unterbereiche:** Der Bereich **Wing Chun** gliedert sich in sechs Reiter: **Formen** (beim Öffnen standardmäßig aktiv), **Grundlagen**, **Schutztechniken**, **Beine**, **Weiteres** und **Weapon Self Defence**. |
| `REQ-WC-02` | **Formen mit Überblicksinformationen:** Alle drei Wing-Chun-Formen (`I` SNT / Siu Nim Tao, `II` CK / Chum Kiu, `III` BT / Biu Tze) werden mit Kürzel, Schwierigkeitsstufe (*Basis*, *Aufbau*, *Vertiefung*), Anzahl der Sätze/Teile, Kurzbeschreibung sowie Zugang zum Detail-Popup und zur Eigeneinschätzung dargestellt (ohne separates *aktiv*/*aus*-Badge und ohne separate Varianten-Hinweiszeile). |
| `REQ-WC-03` | **Formen-Variationen:** Für jede Form lassen sich sechs Trainingsvariationen (*normal*, *langsam*, *Struktur*, *Power*, *Mittellinie*, *Timing*) direkt über die Variations-Chips einzeln ein- oder ausschalten; gewählte Variationen sind unmittelbar an den hervorgehobenen Chips erkennbar (ohne zusätzliche *Normal*/*Alle*/*Aus*-Schnellaktionen). |
| `REQ-WC-04` | **Fünf Technik-Checklisten:** In den übrigen fünf Reitern werden die jeweiligen Übungen mit Kurzbeschreibung sowie Zugang zu Detail-Popup und Eigeneinschätzung als einzeln auswählbare Checklisten angeboten: **Grundlagen** (11 Einträge), **Schutztechniken** (9 Einträge), **Beine** (3 Einträge), **Weiteres** (5 Einträge) und **Weapon Self Defence** (4 Einträge). |
| `REQ-WC-05` | **Sofortige Speicherung & Live-Zähler:** Jede Auswahländerung wird unmittelbar gespeichert und aktualisiert sofort den Wing-Chun-Zähler sowie die Gesamtzahl geplanter Übungen. Eine Form zählt als genau `1`, sobald mindestens eine Variation aktiv ist. |

## 3. Fachliche Akzeptanzkriterien
- [ ] **AK-1:** Wenn ich den Bereich **Wing Chun** öffne, wechselt die App ins Wing-Chun-Farbschema und zeigt standardmäßig den Reiter **Formen**.
- [ ] **AK-2:** Wenn ich zwischen allen sechs Reitern wechsle, sehe ich jeweils genau die zugehörige Übungsliste.
- [ ] **AK-3:** Wenn ich bei einer Form eine oder mehrere Variationen über die Chips aktiviere, werden diese Chips hervorgehoben und der Wing-Chun-Zähler steigt um genau `1`.
- [ ] **AK-4:** Wenn ich Übungen in den Checklisten auswähle und die App neu lade, bleibt die Auswahl erhalten und erscheint gruppiert in der Ansicht **Training**.
- [ ] **AK-5:** Wenn ich auf einen Technikbegriff oder dessen Info-Symbol tippe, öffnet sich das Detail-Popup im Wing-Chun-Kontext.

---

# Teil 2 – Technischer Contract (Wie)

> **Verbindliche technische Leitplanken** für Umsetzung, Wartung und KI-Agenten (siehe auch [ARCHITECTURE.md](../../ARCHITECTURE.md)).

## 4. Betroffene Dateien & Datenquellen
- **Primäre Dateien:** [index.html](../../index.html), [data.js](../../data.js), [app.js](../../app.js)
- **Datenquellen (`data.js`):** `FORMS`, `WC_VARIATIONS`, `WC_LEVELS`, `GRUNDLAGEN` (11), `ARM_HAND` (9), `BEINE` (3), `WEITERE_HAND` (5), `WEAPON` (4), `WC_MOTIVATION`
- **State (`app.js`):** `state.wc.{forms, grundlagen, armhand, beine, weitere, weapon, note}`

## 5. Stabile DOM-IDs & UI-Hooks
- **View & Theme:** `#view-wc`, `#appRoot[data-theme="wc"]` (Gelb/Dunkelgrau-Akzent)
- **Tabs:** Trigger `[data-wc-tab]` (`forms`, `grundlagen`, `armhand`, `beine`, `weitere`, `weapon`), Panels `#wc-tab-forms`, `#wc-tab-grundlagen`, `#wc-tab-armhand`, `#wc-tab-beine`, `#wc-tab-weitere`, `#wc-tab-weapon`
- **Listen-Container:** `#wc-formList`, `#wc-grundlagenList`, `#wc-armhandList`, `#wc-beineList`, `#wc-weitereList`, `#wc-weaponList`
- **Interaktive Hooks:** `.chip` (Formen-Variationen)

## 6. Technische Details & Persistenz
- **Form-Metadaten (`FORMS`):** Nutzt die Felder `code`, `parts`, `note` sowie das Mapping `WC_LEVELS`.
- **Listen-Renderer:** `wcRenderCheckboxList()` rendert die 5 Technik-Listen inkl. Glossar-Popup-Trigger (`.js-term` mit 4-Segment-Ring) und Kurzbeschreibung.
- **Persistenz & KPIs:** Änderungen speichern direkt über `save()` in `state.wc` (`martial-repertoire-html-v1`) und aktualisieren `#selectedBadge`, `#kpi-wc` sowie `#kpi-all`.
