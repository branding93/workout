# Feature-Spec: Taekwondo (Planung)

- **Bereichs-Präfix:** `REQ-TKD`
- **Struktur:** Teil 1 (Fachliche Spezifikation / Produkt-Doku) · Teil 2 (Technischer Contract für Entwicklung & KI)

---

# Teil 1 – Fachliche Spezifikation (Was & Warum)

> **Nutzer- und Produktperspektive:** Beschreibt die Trainingsplanung im Bereich Taekwondo ohne Implementierungsdetails. Technische Contracts, Datenquellen und DOM-IDs stehen in **Teil 2**.

## 1. Zweck & Nutzen
Ermöglicht das gezielte Zusammenstellen einer Taekwondo-Trainingseinheit über fünf thematische Unterbereiche – von traditionellen Formen (Hyongs) mit Trainingsvariationen über Kombinationen, Einschrittkampf und Grundübungen bis hin zu einem integrierten Fachbegriff-Nachschlagewerk.

## 2. Fachliche Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-TKD-01` | **Fünf Unterbereiche:** Der Bereich **Taekwondo** gliedert sich in fünf Reiter: **Hyongs** (beim Öffnen standardmäßig aktiv), **Kombos**, **Einschrittkampf**, **Basics** und **Glossar**. |
| `REQ-TKD-02` | **Hyongs mit Überblicksinformationen:** Alle 10 Hyongs (`I` Chon-Ji bis `X` Gwang-Gae) werden übersichtlich dargestellt – jeweils mit Gürtelfarbe (nur als farbiger Kreis ohne Textlabel), Bewegungsanzahl sowie Zugang zum Detail-Popup und zur Eigeneinschätzung (ohne separates *aktiv*/*aus*-Badge und ohne separate Varianten-Hinweiszeile). |
| `REQ-TKD-03` | **Hyong-Variationen:** Für jede Hyong lassen sich sechs Trainingsvariationen (*normal*, *Rückwärts*, *gespiegelt*, *front*, *gesprungen*, *Gegenbewegung*) direkt über die Variations-Chips einzeln ein- oder ausschalten; gewählte Variationen sind unmittelbar an den hervorgehobenen Chips erkennbar (ohne zusätzliche *Normal*/*Alle*/*Aus*-Schnellaktionen). |
| `REQ-TKD-04` | **Kombinationen:** Alle sechs Kombinations-Drills lassen sich einzeln als Bestandteil des Trainingsplans an- oder abwählen. |
| `REQ-TKD-05` | **Einschrittkampf (Ilbo):** Der Reiter zeigt zunächst den allgemeinen Einschrittkampf und darunter sechs thematische Obergruppen (*Stufe*, *Angriff*, *Zielhöhe*, *Verteidigung*, *Konter*, *Struktur* mit jeweils drei Unterpunkten). Jede Gruppe lässt sich einzeln oder gesammelt über *Alle* / *Keine* an- und abwählen. |
| `REQ-TKD-06` | **Basics (Grundübungen):** Die Grundübungen sind in fünf Kategorien (*Überblick*, *Kicks*, *Blocks*, *Schläge/Handtechniken*, *Stände*) gruppiert. Jede Kategorie bietet eine Einzelauswahl pro Übung sowie *Alle*- und *Keine*-Aktionen für die gesamte Gruppe. |
| `REQ-TKD-07` | **Taekwondo-Glossar als poliertes Nachschlagewerk:** Der Glossar-Reiter zeigt über den Kategorien eine kompakte Kopfzeile mit Gesamtzähler und *Alle aufklappen* / *Alle zuklappen*-Umschalter (ohne Suchfeld) sowie sechs einklappbare Themenkategorien (*Kommandos*, *Training/Personen/Ausrüstung*, *Zahlen 1–10*, *Körperzonen*, *Techniken & Disziplinen*, *Richtungen & Bewegungsarten*) mit eigenem Themen-Symbol, kurzem Untertitel, Begriffszähler und kategoriepassender Inhaltsdarstellung (kompaktes Zahlen-Kachelgrid, 3-Stufen-Körperzonen mit Höhen-Indikator, Richtungs-Karten mit Richtungspfeil sowie Wortkarten-Raster für die übrigen Kategorien). Die Kategorien sind initial eingeklappt und dienen rein zum Nachschlagen (keine Trainingsauswahl). |
| `REQ-TKD-08` | **Sofortige Speicherung & Live-Zähler:** Jede Auswahländerung in Hyongs, Kombos, Einschrittkampf oder Basics wird unmittelbar gespeichert und aktualisiert sofort den TKD-Zähler sowie die Gesamtzahl geplanter Übungen. Eine Hyong zählt als genau `1`, sobald mindestens eine Variation aktiv ist. |

## 3. Fachliche Akzeptanzkriterien
- [ ] **AK-1:** Wenn ich zwischen den fünf Reitern im Bereich **TKD** wechsle, sehe ich ausschließlich die Inhalte des gewählten Reiters.
- [ ] **AK-2:** Wenn ich bei einer Hyong eine oder mehrere Variationen über die Chips aktiviere, werden diese Chips hervorgehoben und der TKD-Zähler steigt um genau `1` (unabhängig davon, ob eine oder alle sechs Variationen gewählt sind).
- [ ] **AK-3:** Wenn ich *Alle* / *Keine* im Einschrittkampf bzw. in den Basics nutze oder Variations-Chips bei einer Hyong umschalte, aktualisieren sich alle betroffenen Einträge sofort und bleiben nach einem Neuladen erhalten.
- [x] **AK-4:** Wenn ich den Reiter **Glossar** öffne, sind alle sechs Themenkategorien initial eingeklappt (ohne Suchfeld), lassen sich einzeln oder gesammelt über *Alle aufklappen* / *Alle zuklappen* öffnen und zeigen ihre Inhalte kategoriepassend (Zahlen-Grid, Körperzonen-Stufen, Richtungs-Symbole, Wortkarten).
- [ ] **AK-5:** Wenn ich auf einen Fachbegriff oder dessen Info-Symbol tippe, öffnet sich das Detail-Popup mit den passenden Erklärungen.

---

# Teil 2 – Technischer Contract (Wie)

> **Verbindliche technische Leitplanken** für Umsetzung, Wartung und KI-Agenten (siehe auch [ARCHITECTURE.md](../../ARCHITECTURE.md)).

## 4. Betroffene Dateien & Datenquellen
- **Primäre Dateien:** [index.html](../../index.html), [data.js](../../data.js), [app.js](../../app.js), [style.css](../../style.css)
- **Datenquellen (`data.js`):** `HYONGS`, `TKD_VARIATIONS`, `TKD_BELTS`, `COMBOS`, `SPARRING`, `TKD_SPARRING_GROUPS`, `BASICS` (`overview`, `kicks`, `blocks`, `strikes`, `stances`), `TKD_GLOSSAR`, `TKD_MOTIVATION`
- **State (`app.js`):** `state.tkd.{hyongs, combos, sparring, basics, note}`

## 5. Stabile DOM-IDs & UI-Hooks
- **View & Tabs:** `#view-tkd`, Tab-Trigger `[data-tkd-tab]` (`hyongs`, `kombos`, `ilbo`, `basics`, `glossar`), Tab-Panels `#tkd-tab-hyongs`, `#tkd-tab-kombos`, `#tkd-tab-ilbo`, `#tkd-tab-basics`, `#tkd-tab-glossar`
- **Listen-Container:** `#tkd-hyongList`, `#tkd-comboList`, `#tkd-ilboList`, `#tkd-basicsList`, `#tkd-glossarList`
- **Interaktive Hooks:** `.chip` (Hyong-Variationen), `[data-gact]` (Einschrittkampf- & Basics-Gruppenaktionen), `#tkdGlossToggleAll` (TKD-Glossar Alle auf-/zuklappen)

## 6. Technische Details & Persistenz
- **Flache Sparring-Map:** Alle Einschrittkampf-Auswahlen (sowohl allgemeine `SPARRING`-Einträge als auch Unterpunkte aus `TKD_SPARRING_GROUPS`) werden kompatibel als flache Boolean-Map in `state.tkd.sparring` abgelegt.
- **Glossar-Darstellung (`window.tkdRenderGlossar`):** `#tkd-glossarList` rendert eine kompakte Steuerleiste (`.tkdGlossToolbar` mit Gesamtzähler und `#tkdGlossToggleAll`, ohne Suchfeld) sowie die sechs Kategorien aus `TKD_GLOSSAR` (Felder `k`, `u`, `d`) standardmäßig als zugeklappte `<details class="miniCard tkdGlossAcc">`-Accordions (ohne 4-Segment-Eigeneinschätzungsring). Inline-SVGs (`tkdGlossarIconSvg`, `tkdGlossarDirSvg`) und Kategorie-Metadaten (`tkdGlossarMeta`) steuern die vier Inhalts-Layouts (`.tkdGlossNumGrid`, `.tkdGlossZoneList`, `.tkdGlossDirGrid`, `.tkdGlossCardGrid`) vollständig `file://`-kompatibel.
- **Persistenz & KPIs:** Änderungen rufen unmittelbar `save()` auf (`localStorage`-Key `martial-repertoire-html-v1`) und aktualisieren `#selectedBadge`, `#kpi-tkd` sowie `#kpi-all`.

## 7. Bekannte technische Ist-Details / Quirks
- **Basics-Gruppenbuttons:** Ein einzelner Checkbox-Klick in `tkdRenderBasics` aktualisiert nicht sofort den `disabled`-Zustand der Gruppen-Buttons `Alle`/`Keine`.
- **Info-Button-Glyph in Einschrittkampf-Gruppen:** Gruppierte Ilbo-Einträge rendern im Info-Button ein kleines `i` statt `ⓘ`.
