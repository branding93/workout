# Change-Spec: Übersichtskarte auf Planungs-, Timer- & Quiz-Seiten sowie Form-Karten (TKD & Wing Chun) entschlacken

- **Status:** `Abgeschlossen`
- **Datum:** 2026-12-31
- **Typ:** `Verhaltensänderung`
- **Betroffene Baseline-Specs:** [specs/features/navigation-ui.md](../features/navigation-ui.md), [specs/features/tkd-training.md](../features/tkd-training.md), [specs/features/wing-chun.md](../features/wing-chun.md)

---

# Teil 1 – Fachliche Änderung (Was & Warum)

> **Freigabe-Basis aus Nutzer- & Produktsicht:** Ohne `#DOM-IDs`, CSS-Klassen, Funktionsnamen, Dateipfade, Storage-Keys oder API-/HTTP-Details formuliert (Rewrite-Test).

## 1. Ziel & Nutzen
Die Oberfläche soll in den Planungs-, Timer- und Quiz-Bereichen ruhiger, aufgeräumter und fokussierter werden:
1. Die globale Übersichtskarte (*Übersicht* mit Einzelzählern) ist neben dem Kopfzeilen-Zähler und dem neuen Startbildschirm auf **TKD**, **Wing Chun**, **Kraft**, **Timer** und **Quiz** redundant und nimmt Platz ein bzw. verlängert das Scrollen auf Mobilgeräten. Sie soll künftig nur noch in der **Training**-Ansicht erscheinen.
2. In den Formen-Listen von **Taekwondo (Hyongs)** und **Wing Chun (Formen)** sind gewählte Trainingsvariationen bereits unmittelbar an den aktivierten Auswahl-Chips erkennbar. Die zusätzlichen Schnellaktions-Buttons (*Normal*, *Alle*, *Aus*), das Status-Badge (*aktiv* / *aus*) sowie die textliche Auflistung der gewählten Varianten erzeugen visuelle Redundanz und werden entfernt.

## 2. Fachlicher Scope (Was ändert sich für den Nutzer?)
- **Globale Übersichtskarte nur noch in Training:** Auf **TKD**, **Wing Chun**, **Kraft**, **Timer** und **Quiz** (wie bereits auf dem **Startbildschirm**) wird die globale Übersichtskarte (*Übersicht*) vollständig ausgeblendet; der Hauptinhalt nutzt dort auf breiten Bildschirmen die volle Inhaltsbreite. In der Ansicht **Training** bleibt die Übersichtskarte wie gewohnt sichtbar.
- **Taekwondo – Hyongs entschlackt:** Auf jeder Hyong-Karte entfallen:
  - die drei Schnellaktionen (*Normal*, *Alle*, *Aus*),
  - die Status-Markierung (*aktiv* / *aus*),
  - die Hinweiszeile mit den ausgewählten Varianten.
  - Weiterhin sichtbar bleiben Name (mit Detail-Popup & Eigeneinschätzung), Gürtelstufe, Bewegungsanzahl sowie die 6 einzeln umschaltbaren Variations-Chips.
- **Wing Chun – Formen entschlackt:** Auf jeder Wing-Chun-Form-Karte entfallen:
  - die drei Schnellaktionen (*Normal*, *Alle*, *Aus*),
  - die Status-Markierung (*aktiv* / *aus*),
  - der angehängte Hinweis mit den ausgewählten Varianten (die Kurzbeschreibung der Form selbst bleibt erhalten).
  - Weiterhin sichtbar bleiben Name (mit Detail-Popup & Eigeneinschätzung), Kürzel, Schwierigkeitsstufe, Anzahl der Teile/Sätze, Kurzbeschreibung sowie die 6 einzeln umschaltbaren Variations-Chips.

## 3. Nicht-Ziele (Out of Scope)
- Keine Änderung an der Anzeige der globalen Übersichtskarte in **Training**, am Kopfzeilen-Zähler oder an den Live-Zählern der Startbildschirm-Kacheln.
- Keine Änderung an den *Alle*-/*Keine*-Gruppenaktionen im TKD-Einschrittkampf oder in den TKD-Basics (die Änderung betrifft ausschließlich **Hyongs** in TKD und **Formen** in Wing Chun).
- Keine Änderung an Zähllogik (eine Hyong/Form zählt weiterhin genau `1`, sobald mindestens eine Variation aktiviert ist), lokaler Speicherung, Training-Übersicht oder Export.

## 4. Fachliche Anforderungen (Delta zur Baseline)

| ID | Anforderung | Aktion (`NEU` / `GEÄNDERT` / `ENTFERNT`) |
| --- | --- | --- |
| `REQ-NAV-07` | **Live-Zähler für geplante Übungen:** Kopfzeile, Startbildschirm-Kacheln, Trainingsansicht sowie die globale Übersichtskarte (in der Ansicht **Training**) zeigen jederzeit live die Anzahl aktiv geplanter Übungen insgesamt sowie getrennt nach **TKD**, **Wing Chun** und **Kraft**. Eine Hyong oder Wing-Chun-Form zählt dabei als genau `1` geplante Übung, sobald mindestens eine Variation aktiviert ist. | `GEÄNDERT` |
| `REQ-NAV-10` | **Responsives Layout:** Auf dem **Startbildschirm** sowie in **TKD**, **Wing Chun**, **Kraft**, **Timer** und **Quiz** ist die globale Übersichtskarte ausgeblendet und der Hauptinhalt nutzt die volle verfügbare Inhaltsbreite. In **Training** stehen Hauptinhalt und globale Übersichtskarte auf breiten Bildschirmen nebeneinander und ordnen sich auf schmaleren Bildschirmen untereinander an. Die Aktionsleiste in der Kopfzeile bleibt auch auf schmalen Smartphones einzeilig und bedienbar; schmale Tab-Leisten brechen geordnet um statt horizontal überzulaufen. | `GEÄNDERT` |
| `REQ-TKD-02` | **Hyongs mit Überblicksinformationen:** Alle 10 Hyongs (`I` Chon-Ji bis `X` Gwang-Gae) werden übersichtlich dargestellt – jeweils mit Gürtelstufe, Bewegungsanzahl sowie Zugang zum Detail-Popup und zur Eigeneinschätzung (ohne separates *aktiv*/*aus*-Badge und ohne separate Varianten-Hinweiszeile). | `GEÄNDERT` |
| `REQ-TKD-03` | **Hyong-Variationen:** Für jede Hyong lassen sich sechs Trainingsvariationen (*normal*, *Rückwärts*, *gespiegelt*, *front*, *gesprungen*, *Gegenbewegung*) direkt über die Variations-Chips einzeln ein- oder ausschalten; gewählte Variationen sind direkt an den hervorgehobenen Chips erkennbar (ohne zusätzliche *Normal*/*Alle*/*Aus*-Schnellaktionen). | `GEÄNDERT` |
| `REQ-WC-02` | **Formen mit Überblicksinformationen:** Alle drei Wing-Chun-Formen (`I` SNT / Siu Nim Tao, `II` CK / Chum Kiu, `III` BT / Biu Tze) werden mit Kürzel, Schwierigkeitsstufe (*Basis*, *Aufbau*, *Vertiefung*), Anzahl der Sätze/Teile, Kurzbeschreibung sowie Zugang zum Detail-Popup und zur Eigeneinschätzung dargestellt (ohne separates *aktiv*/*aus*-Badge und ohne separate Varianten-Hinweiszeile). | `GEÄNDERT` |
| `REQ-WC-03` | **Formen-Variationen:** Für jede Form lassen sich sechs Trainingsvariationen (*normal*, *langsam*, *Struktur*, *Power*, *Mittellinie*, *Timing*) direkt über die Variations-Chips einzeln ein- oder ausschalten; gewählte Variationen sind direkt an den hervorgehobenen Chips erkennbar (ohne zusätzliche *Normal*/*Alle*/*Aus*-Schnellaktionen). | `GEÄNDERT` |

## 5. Fachliche Akzeptanzkriterien (Prüfbar)

- [x] **AK-1 (Übersichtskarte ausgeblendet):** Wenn ich **TKD**, **Wing Chun**, **Kraft**, **Timer** oder **Quiz** öffne, ist die globale Übersichtskarte (*Übersicht*) weder auf Mobilgeräten unterhalb noch auf Desktop-Bildschirmen neben dem Inhalt sichtbar, und der Hauptinhalt nutzt am Desktop die volle verfügbare Breite.
- [x] **AK-2 (Übersichtskarte in Training sichtbar):** Wenn ich **Training** öffne, bleibt die globale Übersichtskarte sichtbar und zeigt die aktuellen Zähler für TKD, Wing Chun, Kraft und Gesamt.
- [x] **AK-3 (TKD Hyongs entschlackt):** Wenn ich in **TKD** den Reiter **Hyongs** öffne, zeigt jede Hyong Name (inkl. Detail-Popup & Eigeneinschätzung), Gürtelstufe, Bewegungsanzahl und die 6 Variations-Chips – jedoch **keine** *Normal*/*Alle*/*Aus*-Buttons, **kein** *aktiv*/*aus*-Badge und **keine** *Varianten: …*-Zeile.
- [x] **AK-4 (Wing Chun Formen entschlackt):** Wenn ich in **Wing Chun** den Reiter **Formen** öffne, zeigt jede Form Name (inkl. Detail-Popup & Eigeneinschätzung), Kürzel, Stufe, Sätze/Teile, Kurzbeschreibung und die 6 Variations-Chips – jedoch **keine** *Normal*/*Alle*/*Aus*-Buttons, **kein** *aktiv*/*aus*-Badge und **keinen** *Varianten: …*-Zusatz.
- [x] **AK-5 (Auswahl & Zählung unverändert):** Wenn ich bei einer Hyong oder Wing-Chun-Form einen oder mehrere Variations-Chips anklicke, werden diese optisch hervorgehoben, sofort gespeichert, in **Training** gelistet und zählen als genau `1` geplante Übung in Kopfzeile, Startbildschirm und Trainings-Übersicht.
- [x] **AK-6 (Übrige Bereiche unberührt):** *Alle*/*Keine*-Aktionen in TKD Einschrittkampf und TKD Basics sowie alle übrigen Funktionen bleiben unverändert.

---

# Teil 2 – Technischer Umsetzungsplan & Contract (Wie)

> **Engineering-Leitplanken** für Umsetzung, Kompatibilität und spätere Überführung in Teil 2 von `specs/features/navigation-ui.md`, `specs/features/tkd-training.md` und `specs/features/wing-chun.md`.

## 6. Betroffene Dateien & Technische Kompatibilität
- **Betroffene Dateien:**
  - `style.css` – Übersichtskarte (`#kpiOverviewCard`) über `#appRoot:not([data-view="training"])` auf allen Ansichten außer `training` ausblenden (`display: none;`) und `.grid` auf `grid-template-columns: 1fr;` setzen.
  - `app.js` – in `tkdRenderHyongs()` und `wcRenderForms()`:
    - `.pill` für `aktiv`/`aus` entfernen,
    - Varianten-Hinweis (`Varianten: …`) entfernen (in `wcRenderForms()` bleibt `${escapeHtml(f.note)}` als `.desc` erhalten),
    - `.meta` / `.miniBtns` (`Normal`, `Alle`, `Aus`) inkl. zugehöriger `.mini`-Click-Handler entfernen.
  - Nach Abschluss (Sync): `specs/features/navigation-ui.md`, `specs/features/tkd-training.md`, `specs/features/wing-chun.md`, diese Change-Spec (`Status: Abgeschlossen`).
- **Unverändert:** `index.html`, `data.js`, `quiz.js`
- **DOM-IDs & UI-Hooks:**
  - Alle bestehenden DOM-IDs (`#kpiOverviewCard`, `#kpi-tkd`, `#kpi-wc`, `#kpi-other`, `#kpi-all`, `#tkd-hyongList`, `#wc-formList`, `.chip`) bleiben unverändert.
  - Entfallene UI-Hooks in Hyongs/Formen: `[data-act="onlyNormal" | "allOn" | "allOff"]` (`.miniBtns` innerhalb `#tkd-hyongList` und `#wc-formList`).
- **`localStorage` / Migration:** Nicht betroffen; keine Migration erforderlich (`state.tkd.hyongs` und `state.wc.forms` bleiben unverändert).
- **Schnittstellen & Assets:** Keine Änderungen; `file://`-Kompatibilität bleibt vollständig gewahrt.
- **`ARCHITECTURE.md`-Update nötig?** `Nein` (Architektur, Dateien, DOM-IDs und Datenfluss bleiben unverändert).

## 7. Abnahme & Nachbereitung
- [x] Alle fachlichen Akzeptanzkriterien (`AK-1` bis `AK-6`) geprüft (Desktop `>= 901 px` & Mobile `<= 900 px` / `390 px`, keine App-Konsolenfehler)
- [x] [specs/features/navigation-ui.md](../features/navigation-ui.md), [specs/features/tkd-training.md](../features/tkd-training.md) und [specs/features/wing-chun.md](../features/wing-chun.md) aktualisiert (fachliches Delta in **Teil 1**, technischer Contract in **Teil 2**)
- [x] Diese Change-Spec auf `Status: Abgeschlossen` gesetzt
