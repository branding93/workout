# Feature-Spec: Navigation, Layout & UI-Shell

- **Bereichs-Präfix:** `REQ-NAV`
- **Primäre Dateien:** [index.html](../../index.html), [app.js](../../app.js), [style.css](../../style.css)

---

## 1. Zweck & Scope
Steuert den Wechsel zwischen den 6 Hauptansichten, das responsive Navigationskonzept (Desktop-Rail vs. Mobile-Bottom-Bar + Dropdown-Menü), die disziplinabhängige Farbgebung (Themes), globale KPI-Zähler, den globalen Reset sowie Toast-Rückmeldungen.

---

## 2. Funktionale Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-NAV-01` | **6 Hauptansichten in fester Reihenfolge:** Die App bietet genau 6 Views in der Reihenfolge `viewOrder = ['tkd', 'wc', 'other', 'training', 'timer', 'quiz']` (`#view-tkd`, `#view-wc`, `#view-other`, `#view-training`, `#view-timer`, `#view-quiz`). Initiale Startansicht beim Laden ist `'tkd'`. |
| `REQ-NAV-02` | **Einheitliche Nav-Rail mit zwei Darstellungen:** Eine gemeinsame `<nav class="navRail">` enthält die 6 Buttons `#navTKD`, `#navWC`, `#navOTHER`, `#navTRAIN`, `#navTIMER`, `#navQUIZ` (ohne ID-Dubletten): ab `901 px` Breite als linke sticky Rail (Icon + Label + Kurzhinweis), bis `900 px` Breite als fixierte 6-spaltige Bottom-Tab-Bar mit Safe-Area-Padding und ausgeblendetem Kurzhinweis. |
| `REQ-NAV-03` | **Aufklappbares Header-Menü:** `#navMenuBtn` öffnet/schließt `#navMenuPanel` (über `.hidden` und `aria-expanded`) und zeigt in `#navCurrentLabel` den Namen der aktiven Ansicht (`TKD`, `Wing Chun`, `Kraft`, `Training`, `Timer`, `Quiz`). Die Einträge nutzen `data-menu-view` (`tkd`, `wc`, `other`, `training`, `timer`, `quiz`). Das Panel schließt bei Auswahl eines Eintrags, Klick außerhalb oder Druck auf `Escape`. |
| `REQ-NAV-04` | **Synchronisierter Aktiv-Zustand:** `setNavActive()` markiert synchron den aktiven Rail-Button (`.active`, `aria-current="page"`) und den zugehörigen Dropdown-Eintrag (`.active`, `aria-selected="true"`). |
| `REQ-NAV-05` | **View-Wechsel & Themes:** `showView(name)` aktiviert genau eine `.view`, setzt `data-theme` auf `#appRoot` (`tkd` → `tkd`, `wc` → `wc`, alle übrigen → `neutral`), aktualisiert `#navCurrentLabel` und Badges, ruft bei `'training'` `renderTraining()` und bei `'timer'` `timerUpdate()` auf und scrollt an den Seitenanfang (`window.scrollTo(0, 0)`). |
| `REQ-NAV-06` | **Touch-Swipe & Trackpad-Navigation:** Horizontales Wischen (Single-Touch, Richtungs-Lock nach > 12 px, Auslösung ab `|dx| >= 70 px`, `|dy| <= |dx|`, Dauer `>= 80 ms`) sowie horizontales Trackpad-Scrollen (`|deltaX| >= 70`, `|deltaY| <= 25`, 650 ms Cooldown) blättern schrittweise durch `viewOrder` ohne Wrap-around. Interaktive Ziele (`input`, `textarea`, `select`, `button`, `label`, `.chips`, `.miniBtns`, `.tabs`, `.termWrap`) sowie fokussierte Eingabefelder blockieren den Swipe. |
| `REQ-NAV-07` | **Globale Auswahl-Zähler & KPI-Karte:** `#selectedBadge` (`📋 N aktiv`, mit 260 ms `.pulse`-Animation bei Änderung), `#train-selectedCount` sowie die Übersichtskarte (`#kpi-tkd`, `#kpi-wc`, `#kpi-other`, `#kpi-all`) zeigen live die Anzahl aktiver Übungen. Jede Hyong bzw. Wing-Chun-Form zählt als `1`, sobald mindestens eine Variation aktiv ist. |
| `REQ-NAV-08` | **Globaler Reset (`#resetAllBtn`):** Setzt alle Trainings-Auswahlen (`state`) und den Erledigt-Status (`DONE_KEY`) zurück, rendert alle Listen (und ggf. Training) neu und zeigt den Toast `↺ Alles zurückgesetzt`. Timer-Einstellungen, Quiz-Zustand, Eigeneinschätzungen (`ASSESS_KEY`) und GitHub-Sync-Konfiguration (`GHSYNC_KEY`) bleiben unberührt. |
| `REQ-NAV-09` | **Toast-Benachrichtigungen:** `toast(msg)` zeigt kurzzeitige Statusmeldungen in `#toast` (`role="status"`, `aria-live="polite"`) für 2.200 ms an. |
| `REQ-NAV-10` | **Responsive Layout-Anpassungen:** Zweispaltige Hauptansicht (`.grid`: Content + KPI-Übersicht) kollabiert ab `<= 980 px` auf einspaltig; Header-Actions (inkl. `#ghSyncBtn`, dessen Textlabel ab `<= 520 px` ausgeblendet wird) bleiben kompakt einzeilig; `#view-tkd .tabs` nutzt ab `<= 480 px` ein 2-Spalten-Grid zur Vermeidung von horizontalem Überlauf. |

---

## 3. Wichtige DOM-IDs & State
- **Container & Themes:** `#appRoot` (`data-theme`), `#view-tkd`, `#view-wc`, `#view-other`, `#view-training`, `#view-timer`, `#view-quiz`
- **Navigation:** `#navMenuBtn`, `#navMenuPanel`, `#navCurrentLabel`, `#navTKD`, `#navWC`, `#navOTHER`, `#navTRAIN`, `#navTIMER`, `#navQUIZ`
- **Header & KPIs:** `#selectedBadge`, `#ghSyncBtn`, `#ghSyncDot`, `#resetAllBtn`, `#kpi-tkd`, `#kpi-wc`, `#kpi-other`, `#kpi-all`, `#toast`
- **Persistenz:** Die aktuelle Ansicht wird **nicht** in `localStorage` gespeichert (Start ist stets `tkd`).

---

## 4. Akzeptanzkriterien
- [ ] Beim Laden ist `#view-tkd` aktiv, `data-theme="tkd"` gesetzt und `#navCurrentLabel` zeigt `TKD`.
- [ ] Klick auf jeden Button in `.navRail` und jeden Eintrag in `#navMenuPanel` wechselt zur Ziel-View, aktualisiert `aria-current`/`aria-selected` und scrollt nach oben.
- [ ] Bei Viewport `>= 901 px` erscheint `.navRail` als linke Spalte; bei `<= 900 px` als fixierte Bottom-Tab-Bar ohne verdeckten Seiteninhalt.
- [ ] Horizontales Wischen wechselt zur nächsten/vorherigen View und stoppt an den Rändern (`tkd` bzw. `quiz`); Wischen auf Buttons/Chips/Tabs löst keinen View-Wechsel aus.
- [ ] `Escape` schließt ein geöffnetes `#navMenuPanel`.
- [ ] `#resetAllBtn` setzt alle KPI-Zähler auf `0`, leert Trainingsauswahl & Erledigt-Status und lässt Timer-Werte sowie laufendes Quiz unberührt.

---

## 5. Bekannte Ist-Details / Quirks
- Klicks auf `#navTKD` bis `#navTIMER` rufen `showView()` direkt auf (schließen ein eventuell offenes `#navMenuPanel` nicht automatisch), während `#navQUIZ` und Dropdown-Einträge `navGo()` (inkl. `setMenuOpen(false)`) nutzen.
- In `style.css` fehlt bei `.seg` (Zeile 142) ein Semikolon nach `box-shadow` vor `overflow-x: auto`.
