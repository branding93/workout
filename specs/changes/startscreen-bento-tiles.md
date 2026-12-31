# Change-Spec: Startbildschirm mit 6 großen Kacheln (Dojo Bento-Grid)

- **Status:** `Abgeschlossen`
- **Datum:** 2026-12-31
- **Typ:** `Neues Feature` / `Verhaltensänderung`
- **Betroffene Baseline-Specs:** [specs/features/navigation-ui.md](../features/navigation-ui.md)

---

# Teil 1 – Fachliche Änderung (Was & Warum)

> **Freigabe-Basis aus Nutzer- & Produktsicht:** Ohne `#DOM-IDs`, CSS-Klassen, Funktionsnamen, Dateipfade, Storage-Keys oder API-/HTTP-Details formuliert (Rewrite-Test).

## 1. Ziel & Nutzen
Bisher startet die App beim Öffnen immer direkt im Bereich **Taekwondo**. Wer stattdessen sofort ein Wing-Chun-Training planen, den Intervall-Timer starten, die aktuelle Session abhaken oder ein Wissens-Quiz spielen möchte, muss zuerst über die Navigation wechseln.

Ein dedizierter **Startbildschirm** mit **6 großen Kacheln im Bento-Grid-Stil** bietet beim Öffnen der App sofortigen Überblick über alle sechs Bereiche inklusive aktuellem Live-Status und ermöglicht den direkten Einstieg per einem Tipp oder Klick.

## 2. Fachlicher Scope (Was ändert sich für den Nutzer?)
- **Neuer Einstieg beim App-Start:** Beim Öffnen der App erscheint der Startbildschirm im neutralen Farbschema mit 6 großen Kacheln für **TKD**, **Wing Chun**, **Kraft**, **Training**, **Timer** und **Quiz** (in fester Reihenfolge).
- **Dojo Bento-Grid-Darstellung (Variante 1):** Jede Kachel im Glas-Kartenstil zeigt:
  - farblich codiertes Bereichssymbol,
  - Bereichstyp-Kennzeichnung (`Planung`, `Übersicht`, `Intervall`, `10 Fragen`),
  - Bereichstitel mit Navigationspfeil,
  - kurze Inhaltsbeschreibung (auf breiten Bildschirmen),
  - aktuelle Live-Statusanzeige (Anzahl geplanter Übungen pro Disziplin, erledigter Session-Fortschritt, aktuelle Timer-Einstellung bzw. Fragenpool-Größe im Quiz) sowie kurze Stichworte auf breiten Bildschirmen.
- **Direkte Navigation:** Ein Klick oder Tipp auf eine Kachel öffnet sofort die jeweilige Unterseite im zugehörigen Farbschema und springt an den Seitenanfang.
- **Aufgeräumter Startbildschirm ohne Navigationsleiste:** Solange der Startbildschirm geöffnet ist, bleibt die seitliche bzw. untere Navigationsleiste vollständig ausgeblendet; auch die separate Übersichtskarte wird auf dem Startbildschirm nicht zusätzlich neben den Kacheln angezeigt, da die Kacheln den Live-Status bereits selbst darstellen. Erst beim Betreten einer der 6 Unterseiten erscheinen Navigationsleiste und Übersichtskarte wie gewohnt.
- **Rückkehr ausschließlich über das App-Logo:** Von jeder Unterseite aus führt ein Klick oder Tipp auf das App-Logo in der Kopfzeile (Symbol + App-Titel) zurück zum Startbildschirm. Es werden **keine** zusätzlichen Start-Buttons in der Kopfzeile, in der Navigationsleiste oder im Kopfzeilen-Menü ergänzt.
- **Kopfzeilen-Menü & Wischgesten:** Auf dem Startbildschirm zeigt das Kopfzeilen-Menü als aktuellen Ort *„Start“* an und markiert keinen der 6 Bereiche als aktiv; die 6 Bereiche bleiben darüber weiterhin direkt auswählbar. Horizontales Wischen und Trackpad-Blättern sind auf dem Startbildschirm deaktiviert und funktionieren unverändert innerhalb der 6 Unterseiten.

## 3. Nicht-Ziele (Out of Scope)
- Keine Änderung an Inhalt, Funktionen oder Tab-Struktur der 6 Unterseiten (**TKD**, **Wing Chun**, **Kraft**, **Training**, **Timer**, **Quiz**).
- Kein zusätzlicher „Start“-Eintrag in der seitlichen/unteren Navigationsleiste, im Kopfzeilen-Menü oder als eigener Aktions-Button.
- Keine dauerhafte Speicherung der zuletzt geöffneten Ansicht (die App öffnet weiterhin stets frisch auf dem Startbildschirm).
- Keine Änderungen an Trainingsdaten, Quiz-Fragenbanken, Glossar, Eigeneinschätzungen, GitHub-Sync oder Timer-Logik.

## 4. Fachliche Anforderungen (Delta zur Baseline)

| ID | Anforderung | Aktion (`NEU` / `GEÄNDERT` / `ENTFERNT`) |
| --- | --- | --- |
| `REQ-NAV-01` | **Sechs Hauptbereiche in fester Reihenfolge & Startbildschirm:** Die App bietet sechs Hauptbereiche in fester Reihenfolge: **TKD**, **Wing Chun**, **Kraft**, **Training**, **Timer** und **Quiz**. Beim Öffnen der App startet der Nutzer stets auf dem **Startbildschirm**, von dem aus alle sechs Bereiche direkt erreichbar sind. | `GEÄNDERT` |
| `REQ-NAV-02` | **Adaptive Hauptnavigation (nur in Unterseiten):** Innerhalb der sechs Hauptbereiche ist die adaptive Hauptnavigation jederzeit erreichbar – auf größeren Bildschirmen als seitliche Navigationsleiste (Symbol, Titel, Kurzhinweis), auf Mobilgeräten als fixierte untere Tab-Leiste (Symbol, Titel, ohne verdeckten Inhalt). Auf dem **Startbildschirm** ist diese Navigationsleiste vollständig ausgeblendet und beansprucht keinen unteren Abstand. | `GEÄNDERT` |
| `REQ-NAV-05` | **Bereichswechsel & Farbschemata:** Beim Wechsel auf den Startbildschirm oder in einen Hauptbereich wird ausschließlich die gewählte Ansicht angezeigt, die Seite springt an den Anfang und das Farbschema passt sich an (Taekwondo-Schema bei **TKD**, Wing-Chun-Schema bei **Wing Chun**, neutrales Schema auf dem **Startbildschirm** sowie bei allen übrigen Bereichen). Beim Öffnen von **Start**, **Training** oder **Timer** wird der jeweilige Live-Stand unmittelbar aktualisiert. | `GEÄNDERT` |
| `REQ-NAV-06` | **Wisch- und Trackpad-Blättern:** Horizontales Wischen auf Touchscreens sowie horizontales Blättern auf Trackpads wechseln innerhalb der sechs Hauptbereiche schrittweise zum vorherigen oder nächsten Bereich (ohne Sprung vom Ende zurück an den Anfang und ohne Wechsel auf den Startbildschirm). Auf dem **Startbildschirm** lösen horizontale Wisch- und Trackpad-Gesten keinen Ansichts-Wechsel aus. Wischgesten auf Bedienelementen bleiben wie bisher blockiert. | `GEÄNDERT` |
| `REQ-NAV-11` | **Startbildschirm mit 6 Kacheln (Dojo Bento-Grid):** Der Startbildschirm präsentiert die sechs Hauptbereiche in fester Reihenfolge als große, gut antippbare Kacheln im mehrspaltigen Raster (Desktop 3×2, Mobil 2×3 ohne horizontales Überlaufen). Jede Kachel zeigt Symbol mit bereichstypischem Farbakzent, Bereichstyp-Hinweis, Titel, Pfeilindikator sowie den aktuellen Live-Status (geplante Übungen je Disziplin, Session-Fortschritt bei Training, aktuelle Intervall-Einstellung beim Timer, Fragenanzahl beim Quiz). Die separate globale Übersichtskarte wird auf dem Startbildschirm ausgeblendet. | `NEU` |
| `REQ-NAV-12` | **Rückkehr zum Startbildschirm nur über das App-Logo:** Das App-Logo in der Kopfzeile (Symbol und App-Titel) ist als barrierefreie Schaltfläche bedienbar und führt aus jeder Unterseite zurück zum Startbildschirm (schließt dabei auch ein ggf. geöffnetes Kopfzeilen-Menü). Es gibt keinen weiteren Start-Button und keinen zusätzlichen Start-Eintrag in der Navigationsleiste oder im Kopfzeilen-Menü. | `NEU` |

## 5. Fachliche Akzeptanzkriterien (Prüfbar)

- [x] **AK-1 (Startverhalten):** Wenn ich die App öffne, erscheint der **Startbildschirm** im neutralen Farbschema mit 6 großen Kacheln in der Reihenfolge **TKD**, **Wing Chun**, **Kraft**, **Training**, **Timer**, **Quiz**; in der Kopfzeile zeigt das Menü *„Start“*.
- [x] **AK-2 (Ausgeblendete Navigation auf Start):** Wenn der Startbildschirm aktiv ist, ist weder die seitliche Navigationsleiste (Desktop) noch die untere Tab-Leiste (Mobil) sichtbar, und die separate Übersichtskarte wird nicht angezeigt. Auf Mobilgeräten entsteht am unteren Rand kein unnötiger Leerraum.
- [x] **AK-3 (Direkte Kachel-Navigation):** Wenn ich eine der 6 Kacheln anklicke oder antippe, öffnet sich unmittelbar die zugehörige Unterseite am Seitenanfang im passenden Farbschema, die adaptive Navigationsleiste sowie die Übersichtskarte werden eingeblendet und der gewählte Bereich ist aktiv markiert.
- [x] **AK-4 (Rückkehr ausschließlich über App-Logo):** Wenn ich mich in einer beliebigen Unterseite befinde und auf das App-Logo in der Kopfzeile klicke (oder es per Tastatur mit `Enter`/`Leertaste` auslöse), kehre ich sofort zum Startbildschirm zurück; ein eventuell offenes Kopfzeilen-Menü schließt sich dabei. Weder in der Navigationsleiste noch im Kopfzeilen-Menü oder als eigener Aktions-Button existiert ein weiterer „Start“-Eintrag.
- [x] **AK-5 (Live-Status auf Kacheln):** Wenn ich Übungen in **TKD**, **Wing Chun** oder **Kraft** auswähle, Punkte in **Training** abhake, Timer-Werte ändere oder den globalen Reset auslöse, zeigen die Kacheln auf dem Startbildschirm stets den aktuellen Stand (`N aktiv`, `X / Y erledigt` bzw. `Noch kein Plan`, aktuelle Timer-Intervalle/-Modus, Gesamtanzahl der Quiz-Fragen).
- [x] **AK-6 (Responsive Darstellung):** Auf Desktop (`>= 901 px`) ordnen sich die 6 Kacheln in einem ausgewogenen 3×2-Raster über die volle Inhaltsbreite an; auf Mobilgeräten (`<= 900 px` inkl. schmaler Smartphones bis `360 px`) ordnen sie sich sauber im 2×3-Raster ohne abgeschnittene Texte oder horizontales Scrollen an.
- [x] **AK-7 (Wischgesten-Abgrenzung):** Wenn ich auf dem Startbildschirm horizontal wische oder auf dem Trackpad seitlich scrolle, bleibt der Startbildschirm unverändert. Innerhalb der 6 Unterseiten funktioniert das schrittweise Blättern zwischen **TKD** bis **Quiz** unverändert.
- [x] **AK-8 (Unveränderte Kernfunktionen):** Alle bestehenden Funktionen der 6 Unterseiten, das Glossar-Popup, Eigeneinschätzungen, GitHub-Sync, Global-Reset und lokale Persistenz funktionieren unverändert.

---

# Teil 2 – Technischer Umsetzungsplan & Contract (Wie)

> **Engineering-Leitplanken** für Umsetzung, Kompatibilität und spätere Überführung in Teil 2 von `specs/features/navigation-ui.md` sowie `ARCHITECTURE.md`.

## 6. Betroffene Dateien & Technische Kompatibilität

### Betroffene Dateien
- `index.html`
- `style.css`
- `app.js`
- Nach Abschluss (Sync): `specs/features/navigation-ui.md`, `specs/REQUIREMENTS.md`, `ARCHITECTURE.md`, diese Change-Spec (`Status: Abgeschlossen`)
- **Unverändert:** `data.js`, `quiz.js`, alle Dateien unter `/audio`, `/pics`, `/icons`, `/data`

### DOM-IDs & UI-Hooks
- **Bestehende IDs (100 % unverändert):** `#appRoot`, `#navMenuBtn`, `#navMenuPanel`, `#navCurrentLabel`, `#selectedBadge`, `#ghSyncBtn`, `#ghSyncDot`, `#resetAllBtn`, `.navRail`, `#navTKD`…`#navQUIZ`, `#view-tkd`…`#view-quiz`, `#kpi-tkd`…`#kpi-all`, `#toast`, `#glossaryBack`, `#ghSyncBack`.
- **Neue/ergänzte Hooks:**
  - `#appRoot`: erhält zusätzlich das Attribut `data-view="start" | "tkd" | "wc" | "other" | "training" | "timer" | "quiz"` zur gezielten Layout-Steuerung im CSS (`#appRoot[data-view="start"]`).
  - `#brandHomeBtn` (`<button type="button" class="brandBtn" aria-label="Zum Startbildschirm" title="Startbildschirm">`): umschließt `.icon` + `<h1>Martial Repertoire</h1>` innerhalb von `.brand` (das `✨ Heute`-Badge bleibt daneben in `.brand`).
  - `#view-start` (`<section id="view-start" class="view startView" aria-label="Startbildschirm">`): direkt im bestehenden `.grid > .card.mainViewCard > .pad` vor `#view-tkd` platziert; per `#appRoot[data-view="start"]` wird `.mainViewCard` transparent/rahmenlos geschaltet und `#kpiOverviewCard` ausgeblendet.
  - Kacheln innerhalb `#view-start`: 6 `<button type="button" class="startTile startTile--<view>" data-start-view="<tkd|wc|other|training|timer|quiz>">` mit denselben SVG-Icons wie `.navRail`.
  - Live-Status-Spans in den Kacheln: `#start-stat-tkd`, `#start-stat-wc`, `#start-stat-other`, `#start-stat-training`, `#start-stat-timer`, `#start-stat-quiz`.
  - `#kpiOverviewCard`: ID auf der bestehenden rechten Übersichtskarte (`.card` mit `<h2>Übersicht</h2>`), um sie bei `#appRoot[data-view="start"]` sauber per `display: none` auszublenden.

### Ablauf & Logik in `app.js`
1. **Router & Initialisierung:**
   - `viewOrder = ['tkd', 'wc', 'other', 'training', 'timer', 'quiz']` bleibt **unverändert** (6 Hauptbereiche).
   - `allViews = ['start', 'tkd', 'wc', 'other', 'training', 'timer', 'quiz']`.
   - `currentView` startet mit `'start'`; am Ende der Initialisierung wird `showView('start')` statt `showView('tkd')` aufgerufen.
   - `navLabelFor('start')` gibt `'Start'` zurück.
2. **`showView(name)`:**
   - Setzt `currentView = name`, `_root.setAttribute('data-view', name)` und `_root.setAttribute('data-theme', (name === 'tkd') ? 'tkd' : ((name === 'wc') ? 'wc' : 'neutral'))`.
   - Toggelt `.active` über alle `allViews` (`#view-start`, `#view-tkd`, …, `#view-quiz`).
   - Bei `name === 'start'`: ruft `setNavActive(null)` (entfernt `.active` und `aria-current="page"` von allen 6 `.navRail`-Buttons sowie `.active` und `aria-selected="true"` von allen 6 `#navMenuPanel`-Einträgen) und `updateStartTiles()`.
   - Bei den 6 Unterseiten: bisheriges Verhalten (`setNavActive(...)`, `renderTraining()`, `timerUpdate()`).
   - Aktualisiert `#navCurrentLabel`, ruft `setBadge()` auf und scrollt nach oben (`window.scrollTo(0, 0)`).
3. **App-Logo & Kachel-Events:**
   - `#brandHomeBtn` → `click` ruft `navGo('start')` auf (wechselt auf `'start'` und schließt ggf. `#navMenuPanel`).
   - Alle `[data-start-view]`-Kacheln in `#view-start` → `click` ruft `navGo(view)` auf.
4. **Live-Status-Aktualisierung (`updateStartTiles()`):**
   - **TKD / Wing Chun / Kraft:** liest `countSelectedAll()` → `N aktiv` (setzt Klasse `.is-active` wenn `N > 0`).
   - **Training:** liest `collectTrainingItems()` + `getDoneMap()` → zählt aktive Keys und erledigte Keys → `X / Y erledigt` (mit `.is-active`, falls `total > 0`), sonst `Noch kein Plan`.
   - **Timer:** liest aktuelle Eingaben/Konfiguration (`#timer-rounds`, `#timer-workSec`, `#timer-mode-text`) → z. B. `30 × 2s · Signal` bzw. `30 × 2s · Text`.
   - **Quiz:** summiert Fragenanzahl aller Bänke in `window.QUIZ_BANKS` (Fallback `700`) → `<N> Fragen`.
   - Wird aufgerufen in `showView('start')`, `setBadge()` (deckt Planung + `resetAll()` ab) und `timerSave()`.
5. **Swipe- & Trackpad-Guard:**
   - In `canSwipeStart(e)` und im `wheel`-Handler sowie als Schutz in `goNext(dir)`: sofortiger Abbruch (`return`), wenn `currentView === 'start'`.

### Layout & CSS (`style.css`)
- **Ausgeblendete Navigation auf dem Startbildschirm:**
  - `#appRoot[data-view="start"] .navRail { display: none; }` (greift sowohl bei `>= 901 px` als auch bei `<= 900 px`).
  - `#appRoot[data-view="start"] #kpiOverviewCard { display: none; }`
  - Bei `>= 901 px`: `#appRoot[data-view="start"].wrap` überschreibt das `.wrap`-Grid auf einspaltig (`grid-template-columns: minmax(0, 1fr); grid-template-areas: "header" "main";`) und `.grid` auf einspaltig (`grid-template-columns: 1fr;`), sodass die 6 Bento-Kacheln die gesamte Breite nutzen.
  - Bei `<= 900 px`: `#appRoot[data-view="start"].wrap` setzt das untere Padding zurück (`padding-bottom: calc(32px + env(safe-area-inset-bottom));`), da keine fixierte Bottom-Tab-Bar Platz reservieren muss.
- **Dojo Bento-Grid (Variante 1):**
  - `.startGrid`: `display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px;`
  - `@media (max-width: 900px)`: `grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px;` (Subtitle und Kurz-Tags unter `<= 640 px` ausgeblendet für saubere 2×3-Touch-Kacheln ohne Überlauf).
  - `@media (max-width: 340px)`: Fallback auf 1 Spalte für extrem schmale Viewports.
  - Kachel-Optik: Glassmorphism (`rgba(255,255,255,.78)`, `backdrop-filter: blur(14px)`, `border-radius: 22px`, dezenter Corner-Glow je Bereichsfarbe, Hover-Lift mit `@media (prefers-reduced-motion: reduce)`-Respektierung, klarer `:focus-visible`-Ring).
  - Bereichs-Akzentfarben als lokale CSS-Variablen auf `.startTile--tkd` (`#005F78`), `.startTile--wc` (`#9E7D20` / `#F9C301`), `.startTile--other` (`#1e293b`), `.startTile--training` (`#059669`), `.startTile--timer` (`#4f46e5`), `.startTile--quiz` (`#0E4D5C`).
- **App-Logo-Button (`.brandBtn`):**
  - Visuell identisch zum bisherigen `.brand`-Look (`background: transparent; border: 0; padding: 2px 6px 2px 0; text-align: left; cursor: pointer;`), subtiler Hover-Scale am `.icon` und sauberer `:focus-visible`-Rahmen.

### Persistenz, Assets & `file://`-Kompatibilität
- **`localStorage` / Migration:** Keine Änderungen an gespeicherten Datenstrukturen oder Keys; keine Migration erforderlich. Die Startansicht wird bewusst nicht persistiert.
- **Assets & `file://`:** Keine neuen externen Assets oder Netzwerk-Aufrufe (Inline-SVGs wie in `.navRail`). 100 % `file://`-kompatibel.
- **`ARCHITECTURE.md`-Update nötig?** `Ja` – Sektion 3 (`index.html`), Sektion 6 (Komponenten/Startansicht) und Sektion 9 (Menüband/Navigation: ausgeblendet auf Startbildschirm, Rückkehr über App-Logo `#brandHomeBtn`).

## 7. Abnahme & Nachbereitung
- [x] Alle fachlichen Akzeptanzkriterien (`AK-1` bis `AK-8`) geprüft (Desktop `>= 901 px` & Mobile `<= 900 px` / `390 px`, Tastaturbedienung, keine App-Konsolenfehler)
- [x] [specs/features/navigation-ui.md](../features/navigation-ui.md) aktualisiert (fachliches Delta in **Teil 1**, technischer Contract in **Teil 2**)
- [x] `specs/REQUIREMENTS.md` aktualisiert (Übersichtstabelle für `REQ-NAV` um Startbildschirm ergänzt)
- [x] [ARCHITECTURE.md](../../ARCHITECTURE.md) aktualisiert (Sektionen 3, 6 und 9)
- [x] Diese Change-Spec auf `Status: Abgeschlossen` gesetzt
