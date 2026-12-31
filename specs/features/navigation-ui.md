# Feature-Spec: Navigation, Layout & UI-Shell

- **Bereichs-Präfix:** `REQ-NAV`
- **Struktur:** Teil 1 (Fachliche Spezifikation / Produkt-Doku) · Teil 2 (Technischer Contract für Entwicklung & KI)

---

# Teil 1 – Fachliche Spezifikation (Was & Warum)

> **Nutzer- und Produktperspektive:** Beschreibt Navigation, Layout-Verhalten, globale Zähler und Rückmeldungen ohne Implementierungsdetails. Technische Contracts, DOM-IDs und Breakpoints stehen in **Teil 2**.

## 1. Zweck & Nutzen
Steuert den Einstieg über den Startbildschirm mit 6 großen Kacheln sowie die Orientierung zwischen den sechs Hauptbereichen der App, passt die Navigation an große und kleine Bildschirme an, färbt jede Disziplin klar erkennbar ein und zeigt jederzeit den Umfang des geplanten Trainings sowie kurze Rückmeldungen zu Aktionen an.

## 2. Fachliche Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-NAV-01` | **Sechs Hauptbereiche in fester Reihenfolge & Startbildschirm:** Die App bietet sechs Hauptbereiche in fester Reihenfolge: **TKD**, **Wing Chun**, **Kraft**, **Training**, **Timer** und **Quiz**. Beim Öffnen der App startet der Nutzer stets auf dem **Startbildschirm**, von dem aus alle sechs Bereiche direkt erreichbar sind. |
| `REQ-NAV-02` | **Adaptive Hauptnavigation (nur in Unterseiten):** Innerhalb der sechs Hauptbereiche ist die adaptive Hauptnavigation jederzeit erreichbar – auf größeren Bildschirmen über eine seitliche Navigationsleiste (mit Symbol, Titel und Kurzhinweis), auf Mobilgeräten über eine fixierte untere Tab-Leiste (mit Symbol und Titel, ohne abgeschnittenen Inhalt). Auf dem **Startbildschirm** ist diese Navigationsleiste vollständig ausgeblendet und beansprucht keinen unteren Abstand. |
| `REQ-NAV-03` | **Aufklappbares Menü in der Kopfzeile:** Zusätzlich zeigt die Kopfzeile den Namen der aktuell aktiven Ansicht (*„Start“* oder den jeweiligen Bereichsnamen) als Menü-Auslöser an. Ein Klick öffnet eine Auswahl der sechs Hauptbereiche; das Menü schließt sich nach Auswahl eines Bereichs, bei Klick außerhalb oder per `Escape`-Taste. |
| `REQ-NAV-04` | **Konsistente Aktiv-Markierung:** Der aktuell geöffnete Hauptbereich ist sowohl in der Hauptnavigation als auch im Kopfzeilen-Menü eindeutig als aktiv hervorgehoben; auf dem Startbildschirm ist keiner der sechs Bereiche als aktiv markiert. |
| `REQ-NAV-05` | **Bereichswechsel & Farbschemata:** Beim Wechsel auf den Startbildschirm oder in einen Bereich wird ausschließlich die gewählte Ansicht angezeigt, die Seite springt an den Anfang und das Farbschema passt sich an (Taekwondo-Farbschema bei **TKD**, Wing-Chun-Farbschema bei **Wing Chun**, neutrales Schema auf dem **Startbildschirm** sowie bei allen übrigen Bereichen). Beim Öffnen von **Start**, **Training** oder **Timer** wird der jeweilige Live-Stand unmittelbar aktualisiert. |
| `REQ-NAV-06` | **Wisch- und Trackpad-Blättern:** Horizontales Wischen auf Touchscreens sowie horizontales Blättern auf Trackpads wechseln innerhalb der sechs Hauptbereiche schrittweise zum vorherigen oder nächsten Bereich (ohne Sprung vom Ende zurück an den Anfang und ohne Wechsel auf den Startbildschirm). Auf dem **Startbildschirm** lösen horizontale Wisch- und Trackpad-Gesten keinen Ansichts-Wechsel aus. Wischgesten auf Bedienelementen (Buttons, Auswahl-Chips, Tabs, Eingabefeldern oder Glossar-Links) lösen keinen Bereichswechsel aus. |
| `REQ-NAV-07` | **Live-Zähler für geplante Übungen:** Kopfzeile, Startbildschirm-Kacheln, Trainingsansicht sowie die globale Übersichtskarte (in der Ansicht **Training**) zeigen jederzeit live die Anzahl aktiv geplanter Übungen insgesamt sowie getrennt nach **TKD**, **Wing Chun** und **Kraft**. Eine Hyong oder Wing-Chun-Form zählt dabei als genau `1` geplante Übung, sobald mindestens eine Variation aktiviert ist. |
| `REQ-NAV-08` | **Globaler Reset des Trainingsplans:** Eine globale Zurücksetzen-Funktion in der Kopfzeile leert sämtliche Übungsauswahlen und den Abhak-Fortschritt der aktuellen Trainingssession und bestätigt dies mit dem Hinweis *„↺ Alles zurückgesetzt“*. Timer-Einstellungen, ein laufendes Quiz, persönliche Eigeneinschätzungen sowie die Cloud-Sync-Konfiguration bleiben davon unberührt. |
| `REQ-NAV-09` | **Kurze Statusmeldungen (Toasts):** Wichtige Nutzeraktionen (z. B. Reset, Kopieren, Timer-Ende, Sync-Rückmeldungen) werden kurzzeitig als unaufdringliche Einblendung bestätigt. |
| `REQ-NAV-10` | **Responsives Layout:** Auf dem **Startbildschirm** sowie in **TKD**, **Wing Chun**, **Kraft**, **Timer** und **Quiz** ist die globale Übersichtskarte ausgeblendet und der Hauptinhalt nutzt die volle verfügbare Inhaltsbreite. In **Training** stehen Hauptinhalt und globale Übersichtskarte auf breiten Bildschirmen nebeneinander und ordnen sich auf schmaleren Bildschirmen untereinander an. Die Aktionsleiste in der Kopfzeile bleibt auch auf schmalen Smartphones einzeilig und bedienbar; schmale Tab-Leisten brechen geordnet um statt horizontal überzulaufen. |
| `REQ-NAV-11` | **Startbildschirm mit 6 Kacheln (Dojo Bento-Grid):** Der Startbildschirm präsentiert die sechs Hauptbereiche in fester Reihenfolge als große, gut antippbare Kacheln im mehrspaltigen Raster (Desktop 3×2, Mobil 2×3 ohne horizontales Überlaufen). Jede Kachel zeigt Symbol mit bereichstypischem Farbakzent, Bereichstyp-Hinweis, Titel, Pfeilindikator sowie den aktuellen Live-Status (geplante Übungen je Disziplin, Session-Fortschritt bei Training, aktuelle Intervall-Einstellung beim Timer, Fragenanzahl beim Quiz). Die separate globale Übersichtskarte wird auf dem Startbildschirm ausgeblendet. |
| `REQ-NAV-12` | **Rückkehr zum Startbildschirm nur über das App-Logo:** Das App-Logo in der Kopfzeile (Symbol und App-Titel) ist als barrierefreie Schaltfläche bedienbar und führt aus jeder Unterseite zurück zum Startbildschirm (schließt dabei auch ein ggf. geöffnetes Kopfzeilen-Menü). Es gibt keinen weiteren Start-Button und keinen zusätzlichen Start-Eintrag in der Navigationsleiste oder im Kopfzeilen-Menü. |

## 3. Fachliche Akzeptanzkriterien
- [ ] **AK-1:** Wenn ich die App neu öffne, sehe ich den **Startbildschirm** im neutralen Farbschema mit 6 großen Kacheln in der Reihenfolge **TKD**, **Wing Chun**, **Kraft**, **Training**, **Timer**, **Quiz**, die Navigationsleiste sowie die separate Übersichtskarte sind ausgeblendet und in der Kopfzeile steht **Start**.
- [ ] **AK-2:** Wenn ich eine Kachel auf dem Startbildschirm auswähle oder über die Hauptnavigation bzw. das Kopfzeilen-Menü einen Bereich wähle, öffnet sich dieser Bereich am Seitenanfang im passenden Farbschema und ist in beiden Menüs als aktiv markiert. Die globale Übersichtskarte erscheint ausschließlich in der Ansicht **Training**.
- [ ] **AK-3:** Wenn ich mich in einer beliebigen Unterseite befinde und auf das App-Logo in der Kopfzeile klicke (oder per Tastatur auslöse), kehre ich zum Startbildschirm zurück und die Navigationsleiste wird wieder ausgeblendet.
- [ ] **AK-4:** Wenn ich innerhalb einer Unterseite auf einem Desktop-Bildschirm arbeite, erscheint die Navigation seitlich links; auf einem Smartphone erscheint sie als fixierte Leiste am unteren Rand, ohne Inhalt zu verdecken.
- [ ] **AK-5:** Wenn ich innerhalb der sechs Hauptbereiche auf freier Fläche horizontal wische, wechselt die Ansicht schrittweise bis zum ersten bzw. letzten Bereich; auf dem Startbildschirm sowie beim Wischen auf Buttons, Chips oder Tabs bleibt die Ansicht unverändert.
- [ ] **AK-6:** Wenn das Kopfzeilen-Menü geöffnet ist und ich `Escape` drücke oder daneben klicke, schließt es sich.
- [ ] **AK-7:** Wenn ich den globalen Reset auslöse, fallen alle Trainings-Zähler (inklusive der Startbildschirm-Kacheln) auf `0` bzw. *„Noch kein Plan“*, Auswahl und Abhak-Fortschritt werden geleert, während Timer-Einstellungen, laufendes Quiz und Eigeneinschätzungen erhalten bleiben.

---

# Teil 2 – Technischer Contract (Wie)

> **Verbindliche technische Leitplanken** für Umsetzung, Wartung und KI-Agenten (siehe auch [ARCHITECTURE.md](../../ARCHITECTURE.md)).

## 4. Betroffene Dateien & Zuständigkeiten
- **Primäre Dateien:** [index.html](../../index.html), [app.js](../../app.js), [style.css](../../style.css)
- **Persistenz:** Die aktuelle Ansicht wird **nicht** in `localStorage` gespeichert (Initialwert beim Start ist stets `'start'`).

## 5. Stabile DOM-IDs & UI-Hooks
- **Container & Themes:** `#appRoot` (`data-view="start" | "tkd" | "wc" | "other" | "training" | "timer" | "quiz"`, `data-theme="tkd" | "wc" | "neutral"`), `.view` (`#view-start`, `#view-tkd`, `#view-wc`, `#view-other`, `#view-training`, `#view-timer`, `#view-quiz`), `.mainViewCard`, `#kpiOverviewCard`
- **Startbildschirm & App-Logo:** `#brandHomeBtn` (`.brandBtn` in `.brand`), `.startGrid` mit 6 `.startTile`-Buttons (`[data-start-view="tkd" | "wc" | "other" | "training" | "timer" | "quiz"]`), Live-Status-Elemente `#start-stat-tkd`, `#start-stat-wc`, `#start-stat-other`, `#start-stat-training`, `#start-stat-timer`, `#start-stat-quiz`
- **Navigation:** `.navRail` mit `#navTKD`, `#navWC`, `#navOTHER`, `#navTRAIN`, `#navTIMER`, `#navQUIZ` (keine ID-Dubletten, kein Start-Eintrag); Header-Dropdown `#navMenuBtn`, `#navMenuPanel` (`.hidden`, `aria-expanded`, 6 Einträge mit `data-menu-view="tkd" | "wc" | "other" | "training" | "timer" | "quiz"`), `#navCurrentLabel`
- **Header, KPIs & Toast:** `#selectedBadge` (`📋 N aktiv`, 260 ms `.pulse`-Animation), `#train-selectedCount`, `#ghSyncBtn`, `#ghSyncDot`, `#resetAllBtn`, `#kpi-tkd`, `#kpi-wc`, `#kpi-other`, `#kpi-all`, `#toast` (`role="status"`, `aria-live="polite"`)

## 6. Technische Details & Schnittstellen
- **View-Reihenfolge & Umschaltung:** `viewOrder = ['tkd', 'wc', 'other', 'training', 'timer', 'quiz']` (Swipe-Reihenfolge) und `allViews = ['start', 'tkd', 'wc', 'other', 'training', 'timer', 'quiz']`. `showView(name)` aktiviert genau eine `.view`, setzt `data-view` und `data-theme`, aktualisiert `#navCurrentLabel` und Badges, ruft bei `'start'` `setNavActive(null)` + `updateStartTiles()`, bei `'training'` `renderTraining()` und bei `'timer'` `timerUpdate()` auf und führt `window.scrollTo(0, 0)` aus.
- **Startbildschirm-Kacheln & App-Logo:** `#brandHomeBtn` ruft `navGo('start')` auf; jede `[data-start-view]`-Kachel ruft `navGo(target)` auf. `updateStartTiles()` aktualisiert alle 6 `#start-stat-*`-Werte (aufgerufen in `showView('start')`, `setBadge()` und `timerSave()`).
- **ARIA- & Aktiv-Synchronisation:** `setNavActive(id)` pflegt synchron `.active` und `aria-current="page"` in `.navRail` sowie `.active` und `aria-selected="true"` in `#navMenuPanel`; bei `id = null` (`start`) werden alle Aktiv-Markierungen entfernt. `updateNavCurrentLabel()` setzt die Labels (`Start`, `TKD`, `Wing Chun`, `Kraft`, `Training`, `Timer`, `Quiz`).
- **Responsive Breakpoints (`style.css`):**
  - `#appRoot:not([data-view="training"])`: blendet `#kpiOverviewCard` aus und setzt `.grid` auf einspaltig (`1fr`), sodass **Start**, **TKD**, **Wing Chun**, **Kraft**, **Timer** und **Quiz** die volle Inhaltsbreite nutzen.
  - `#appRoot[data-view="start"]`: blendet zusätzlich `.navRail` in allen Viewports aus, schaltet `.wrap` (`>= 901 px`) auf einspaltig und reduziert das untere Mobile-Padding (`<= 900 px`). `.startGrid` nutzt 3 Spalten (`>= 901 px`), 2 Spalten (`<= 900 px`, ohne Untertitel/Tags ab `<= 640 px`) und 1 Spalte (`<= 340 px`).
  - `>= 901 px` (Unterseiten): `.navRail` als linke sticky Rail (Icon + Label + Kurzhinweis).
  - `<= 900 px` (Unterseiten): `.navRail` als fixierte 6-spaltige Bottom-Tab-Bar mit Safe-Area-Padding und ausgeblendetem Kurzhinweis.
  - `<= 980 px`: `.grid` (Content + KPI-Übersicht in **Training**) kollabiert auf einspaltig.
  - `<= 520 px`: `#ghSyncBtn` blendet das Textlabel aus, damit die Header-Aktionsleiste einzeilig bleibt.
  - `<= 480 px`: `#view-tkd .tabs` nutzt ein 2-Spalten-Grid.
- **Swipe- & Trackpad-Schwellwerte:** Inaktiv bei `currentView === 'start'` (`canSwipeStart()`, `goNext()`, `wheel`-Listener). Innerhalb `viewOrder`: Single-Touch mit Richtungs-Lock nach `> 12 px`, Auslösung ab `|dx| >= 70 px`, `|dy| <= |dx|`, Dauer `>= 80 ms`; Trackpad ab `|deltaX| >= 70`, `|deltaY| <= 25`, `650 ms` Cooldown; blockiert auf `input`, `textarea`, `select`, `button`, `label`, `.chips`, `.miniBtns`, `.tabs`, `.termWrap` sowie fokussierten Eingabefeldern.
- **Globaler Reset & Toast:** `#resetAllBtn` ruft `resetAll()` auf (setzt `STORAGE_KEY` und `DONE_KEY` zurück; lässt `TIMER_KEY`, `ASSESS_KEY`, `GHSYNC_KEY` und In-Memory-`quizState` unberührt). `toast(msg)` zeigt `#toast` für `2.200 ms`.

## 7. Bekannte technische Ist-Details / Quirks
- Klicks auf `#navTKD` bis `#navTIMER` rufen `showView()` direkt auf (schließen ein eventuell offenes `#navMenuPanel` nicht automatisch), während `#navQUIZ`, `#brandHomeBtn`, Start-Kacheln und Dropdown-Einträge `navGo()` (inkl. `setMenuOpen(false)`) nutzen.
- In [style.css](../../style.css) fehlt bei `.seg` (Zeile 142) ein Semikolon nach `box-shadow` vor `overflow-x: auto`.
