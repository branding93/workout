# Feature-Spec: Navigation, Layout & UI-Shell

- **Bereichs-Präfix:** `REQ-NAV`
- **Struktur:** Teil 1 (Fachliche Spezifikation / Produkt-Doku) · Teil 2 (Technischer Contract für Entwicklung & KI)

---

# Teil 1 – Fachliche Spezifikation (Was & Warum)

> **Nutzer- und Produktperspektive:** Beschreibt Navigation, Layout-Verhalten, globale Zähler und Rückmeldungen ohne Implementierungsdetails. Technische Contracts, DOM-IDs und Breakpoints stehen in **Teil 2**.

## 1. Zweck & Nutzen
Steuert die Orientierung zwischen den sechs Hauptbereichen der App, passt die Navigation an große und kleine Bildschirme an, färbt jede Disziplin klar erkennbar ein und zeigt jederzeit den Umfang des geplanten Trainings sowie kurze Rückmeldungen zu Aktionen an.

## 2. Fachliche Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-NAV-01` | **Sechs Hauptbereiche in fester Reihenfolge:** Die App besteht aus genau sechs Bereichen in fester Reihenfolge: **TKD**, **Wing Chun**, **Kraft**, **Training**, **Timer** und **Quiz**. Beim Öffnen der App startet der Nutzer stets in der Ansicht **TKD**. |
| `REQ-NAV-02` | **Adaptive Hauptnavigation:** Die sechs Hauptbereiche sind jederzeit direkt erreichbar – auf größeren Bildschirmen über eine seitliche Navigationsleiste (mit Symbol, Titel und Kurzhinweis), auf Mobilgeräten über eine fixierte untere Tab-Leiste (mit Symbol und Titel, ohne abgeschnittenen Inhalt). |
| `REQ-NAV-03` | **Aufklappbares Menü in der Kopfzeile:** Zusätzlich zeigt die Kopfzeile den Namen des aktuell aktiven Bereichs als Menü-Auslöser an. Ein Klick öffnet eine Auswahl aller sechs Bereiche; das Menü schließt sich nach Auswahl eines Bereichs, bei Klick außerhalb oder per `Escape`-Taste. |
| `REQ-NAV-04` | **Konsistente Aktiv-Markierung:** Der aktuell geöffnete Bereich ist sowohl in der Hauptnavigation als auch im Kopfzeilen-Menü eindeutig als aktiv hervorgehoben. |
| `REQ-NAV-05` | **Bereichswechsel & Farbschemata:** Beim Wechsel in einen Bereich wird ausschließlich dieser Bereich angezeigt, die Seite springt an den Anfang und das Farbschema passt sich an (Taekwondo-Farbschema bei **TKD**, Wing-Chun-Farbschema bei **Wing Chun**, neutrales Schema bei allen übrigen Bereichen). Beim Öffnen von **Training** oder **Timer** wird der jeweilige Stand unmittelbar aktualisiert. |
| `REQ-NAV-06` | **Wisch- und Trackpad-Blättern:** Horizontales Wischen auf Touchscreens sowie horizontales Blättern auf Trackpads wechseln schrittweise zum vorherigen oder nächsten Bereich (ohne Sprung vom Ende zurück an den Anfang). Wischgesten auf Bedienelementen (Buttons, Auswahl-Chips, Tabs, Eingabefeldern oder Glossar-Links) lösen keinen Bereichswechsel aus. |
| `REQ-NAV-07` | **Live-Zähler für geplante Übungen:** Kopfzeile, Trainingsansicht und die globale Übersichtskarte zeigen jederzeit live die Anzahl aktiv geplanter Übungen insgesamt sowie getrennt nach **TKD**, **Wing Chun** und **Kraft**. Eine Hyong oder Wing-Chun-Form zählt dabei als genau `1` geplante Übung, sobald mindestens eine Variation aktiviert ist. |
| `REQ-NAV-08` | **Globaler Reset des Trainingsplans:** Eine globale Zurücksetzen-Funktion in der Kopfzeile leert sämtliche Übungsauswahlen und den Abhak-Fortschritt der aktuellen Trainingssession und bestätigt dies mit dem Hinweis *„↺ Alles zurückgesetzt“*. Timer-Einstellungen, ein laufendes Quiz, persönliche Eigeneinschätzungen sowie die Cloud-Sync-Konfiguration bleiben davon unberührt. |
| `REQ-NAV-09` | **Kurze Statusmeldungen (Toasts):** Wichtige Nutzeraktionen (z. B. Reset, Kopieren, Timer-Ende, Sync-Rückmeldungen) werden kurzzeitig als unaufdringliche Einblendung bestätigt. |
| `REQ-NAV-10` | **Responsives Layout:** Auf breiten Bildschirmen stehen Hauptinhalt und globale Übersichtskarte nebeneinander; auf schmaleren Bildschirmen ordnen sie sich untereinander an. Die Aktionsleiste in der Kopfzeile bleibt auch auf schmalen Smartphones einzeilig und bedienbar; schmale Tab-Leisten brechen geordnet um statt horizontal überzulaufen. |

## 3. Fachliche Akzeptanzkriterien
- [ ] **AK-1:** Wenn ich die App neu öffne, sehe ich den Bereich **TKD** im Taekwondo-Farbschema und in der Kopfzeile steht **TKD**.
- [ ] **AK-2:** Wenn ich über die Hauptnavigation oder das Kopfzeilen-Menü einen anderen Bereich wähle, öffnet sich dieser Bereich am Seitenanfang und ist in beiden Menüs als aktiv markiert.
- [ ] **AK-3:** Wenn ich die App auf einem Desktop-Bildschirm nutze, erscheint die Navigation seitlich links; auf einem Smartphone erscheint sie als fixierte Leiste am unteren Rand, ohne Inhalt zu verdecken.
- [ ] **AK-4:** Wenn ich auf freier Fläche horizontal wische, wechselt die Ansicht schrittweise bis zum ersten bzw. letzten Bereich; beim Wischen auf Buttons, Chips oder Tabs bleibt die Ansicht unverändert.
- [ ] **AK-5:** Wenn das Kopfzeilen-Menü geöffnet ist und ich `Escape` drücke oder daneben klicke, schließt es sich.
- [ ] **AK-6:** Wenn ich den globalen Reset auslöse, fallen alle Trainings-Zähler auf `0`, Auswahl und Abhak-Fortschritt werden geleert, während Timer-Einstellungen, laufendes Quiz und Eigeneinschätzungen erhalten bleiben.

---

# Teil 2 – Technischer Contract (Wie)

> **Verbindliche technische Leitplanken** für Umsetzung, Wartung und KI-Agenten (siehe auch [ARCHITECTURE.md](../../ARCHITECTURE.md)).

## 4. Betroffene Dateien & Zuständigkeiten
- **Primäre Dateien:** [index.html](../../index.html), [app.js](../../app.js), [style.css](../../style.css)
- **Persistenz:** Die aktuelle Ansicht wird **nicht** in `localStorage` gespeichert (Initialwert beim Start ist stets `'tkd'`).

## 5. Stabile DOM-IDs & UI-Hooks
- **Container & Themes:** `#appRoot` (`data-theme="tkd" | "wc" | "neutral"`), `.view` (`#view-tkd`, `#view-wc`, `#view-other`, `#view-training`, `#view-timer`, `#view-quiz`)
- **Navigation:** `.navRail` mit `#navTKD`, `#navWC`, `#navOTHER`, `#navTRAIN`, `#navTIMER`, `#navQUIZ` (keine ID-Dubletten); Header-Dropdown `#navMenuBtn`, `#navMenuPanel` (`.hidden`, `aria-expanded`, Einträge mit `data-menu-view="tkd" | "wc" | "other" | "training" | "timer" | "quiz"`), `#navCurrentLabel`
- **Header, KPIs & Toast:** `#selectedBadge` (`📋 N aktiv`, 260 ms `.pulse`-Animation), `#train-selectedCount`, `#ghSyncBtn`, `#ghSyncDot`, `#resetAllBtn`, `#kpi-tkd`, `#kpi-wc`, `#kpi-other`, `#kpi-all`, `#toast` (`role="status"`, `aria-live="polite"`)

## 6. Technische Details & Schnittstellen
- **View-Reihenfolge & Umschaltung:** `viewOrder = ['tkd', 'wc', 'other', 'training', 'timer', 'quiz']`. `showView(name)` aktiviert genau eine `.view`, setzt `data-theme`, aktualisiert `#navCurrentLabel` und Badges, ruft bei `'training'` `renderTraining()` und bei `'timer'` `timerUpdate()` auf und führt `window.scrollTo(0, 0)` aus.
- **ARIA- & Aktiv-Synchronisation:** `setNavActive()` pflegt synchron `.active` und `aria-current="page"` in `.navRail` sowie `.active` und `aria-selected="true"` in `#navMenuPanel`. `updateNavCurrentLabel()` setzt die Labels (`TKD`, `Wing Chun`, `Kraft`, `Training`, `Timer`, `Quiz`).
- **Responsive Breakpoints (`style.css`):**
  - `>= 901 px`: `.navRail` als linke sticky Rail (Icon + Label + Kurzhinweis).
  - `<= 900 px`: `.navRail` als fixierte 6-spaltige Bottom-Tab-Bar mit Safe-Area-Padding und ausgeblendetem Kurzhinweis.
  - `<= 980 px`: `.grid` (Content + KPI-Übersicht) kollabiert auf einspaltig.
  - `<= 520 px`: `#ghSyncBtn` blendet das Textlabel aus, damit die Header-Aktionsleiste einzeilig bleibt.
  - `<= 480 px`: `#view-tkd .tabs` nutzt ein 2-Spalten-Grid.
- **Swipe- & Trackpad-Schwellwerte:** Single-Touch mit Richtungs-Lock nach `> 12 px`, Auslösung ab `|dx| >= 70 px`, `|dy| <= |dx|`, Dauer `>= 80 ms`; Trackpad ab `|deltaX| >= 70`, `|deltaY| <= 25`, `650 ms` Cooldown; blockiert auf `input`, `textarea`, `select`, `button`, `label`, `.chips`, `.miniBtns`, `.tabs`, `.termWrap` sowie fokussierten Eingabefeldern.
- **Globaler Reset & Toast:** `#resetAllBtn` ruft `resetAll()` auf (setzt `STORAGE_KEY` und `DONE_KEY` zurück; lässt `TIMER_KEY`, `ASSESS_KEY`, `GHSYNC_KEY` und In-Memory-`quizState` unberührt). `toast(msg)` zeigt `#toast` für `2.200 ms`.

## 7. Bekannte technische Ist-Details / Quirks
- Klicks auf `#navTKD` bis `#navTIMER` rufen `showView()` direkt auf (schließen ein eventuell offenes `#navMenuPanel` nicht automatisch), während `#navQUIZ` und Dropdown-Einträge `navGo()` (inkl. `setMenuOpen(false)`) nutzen.
- In [style.css](../../style.css) fehlt bei `.seg` (Zeile 142) ein Semikolon nach `box-shadow` vor `overflow-x: auto`.
